// Inner Harvest game engine.
// Reads the cases in data/cases.js and draws everything into index.html.
// Based on the Hunger, Harvest, & History engine (commit de81fad).

(function () {
  'use strict';

  const FX = window.IH_FX;
  const META = IH_DATA.meta;
  const CASES = IH_DATA.cases;

  // All three games share browser storage on the same GitHub Pages address,
  // so these names must stay different from the ones SSS and HHH use.
  const SAVE_KEY = 'inner_harvest_save';
  const BEST_KEY = 'inner_harvest_best';
  const DEV_KEY  = 'inner_harvest_dev';

  const $ = id => document.getElementById(id);
  const game          = $('game');
  const menuBar       = $('menu-bar');
  const menuRank      = $('menu-rank');
  const menuCase      = $('menu-case');
  const locationBar   = $('location-banner');
  const sceneWrap     = $('scene-wrap');
  const speakerBar    = $('speaker-bar');
  const infoArea      = $('info-area');
  const actionArea    = $('action-area');
  const actionGrid    = $('action-grid');
  const diagnoseBtn   = $('diagnose-btn');
  const titleScreen   = $('title-screen');
  const titleIcon     = $('title-icon');
  const victoryScreen = $('victory-screen');
  const resumePrompt  = $('resume-prompt');
  const nameInput     = $('name-input');
  const caseMenu      = $('level-select');
  const helpOverlay   = $('help-overlay');

  function escHtml(str) {
    const d = document.createElement('div');
    d.textContent = str == null ? '' : str;
    return d.innerHTML.replace(/"/g, '&quot;');
  }
  const paragraphs = str => escHtml(str).replace(/\n/g, '<br>');
  const FIELD_NOTES_ICON = '<img class="fn-icon" src="art/ui/icon_field_notes.png" alt="">';
  const notesLink = '<button class="back-link" data-act="notes">← ' + FIELD_NOTES_ICON + ' Field Notes</button>';

  // ── State and saving ────────────────────────────────────────────
  function defaultCaseState() {
    return {
      cluesFound: [],           // clue ids, in the order found
      nodesVisited: {},         // source id → dialogue step ids seen
      flags: [],                // set by dialogue steps (setsFlag)
      sourceStates: {},         // source id → { mood, locked }
      textProgress: {},         // "source.step" → letters typed so far, -1 = fully read
      bonusInsights: 0,
      hintUsed: false,
      hintText: '',
      wrongGuesses: 0,
      diagnosisOrder: [],       // shuffled once per attempt, so reloads keep the order
      eliminatedDiagnoses: [],
      diagnosed: false
    };
  }
  function defaultState() {
    return {
      playerName: META.defaultPlayerName,
      caseId: CASES[0].id,
      currentLocation: null,
      caseState: defaultCaseState(),
      completed: [],            // ids of cases finished through to "Continue"
      results: [],              // { caseId, score, wrongGuesses } per solved case
      totalScore: 0,
      rank: 0,
      unlockTeachShown: false
    };
  }

  let STATE = defaultState();
  let CASE = null;              // the active case, prepared by buildCase()

  function saveState() {
    try { localStorage.setItem(SAVE_KEY, JSON.stringify(STATE)); } catch (e) {}
  }
  // A save whose case no longer exists is ignored.
  function loadState() {
    try {
      const saved = JSON.parse(localStorage.getItem(SAVE_KEY));
      if (saved && caseIndex(saved.caseId) >= 0) return saved;
    } catch (e) {}
    return null;
  }
  function bestScore() {
    try { return parseInt(localStorage.getItem(BEST_KEY), 10) || 0; } catch (e) { return 0; }
  }
  function saveBestScore(score) {
    try { if (score > bestScore()) localStorage.setItem(BEST_KEY, score); } catch (e) {}
  }

  // ── Cases ───────────────────────────────────────────────────────
  const caseIndex = id => CASES.findIndex(c => c.id === id);

  // Prepare a case for play: gather the sources of every location into one map,
  // and note which clues each source can give.
  function buildCase(data) {
    const sources = {}, clues = {}, clueSource = {};
    data.clues.forEach(c => { clues[c.id] = c; });
    data.locations.forEach(loc => {
      Object.keys(loc.sources || {}).forEach(id => {
        const given = [];
        Object.values(loc.sources[id].nodes).forEach(n => {
          if (!n.revealsClue) return;
          if (!clues[n.revealsClue]) { console.error('Case ' + data.id + ': unknown clue "' + n.revealsClue + '" in source "' + id + '"'); return; }
          if (!given.includes(n.revealsClue)) given.push(n.revealsClue);
          clueSource[n.revealsClue] = clueSource[n.revealsClue] || id;
        });
        sources[id] = Object.assign({}, loc.sources[id], { id: id, locationId: loc.id, clueIds: given });
      });
    });
    return Object.assign({}, data, {
      sources: sources, clueById: clues, clueSource: clueSource,
      requiredClues: data.clues.filter(c => !c.bonus).map(c => c.id),
      resolve: Object.assign({ label: 'Diagnose', nag: 'You need more evidence', prompt: "What's the Problem?", confirm: 'Confirm Diagnosis' }, data.resolve)
    });
  }

  const currentLocation = () => CASE.locations.find(l => l.id === STATE.currentLocation) || CASE.locations[0];
  const anchorLocation  = () => CASE.locations.find(l => l.anchorPoint) || null;
  const atAnchor        = () => { const a = anchorLocation(); return !a || a.id === STATE.currentLocation; };
  const allRequiredFound = () => CASE.requiredClues.every(id => STATE.caseState.cluesFound.includes(id));

  // Open a case. resume keeps its saved progress; hold leaves the first screen to the caller.
  function enterCase(id, opts) {
    const o = opts || {}, data = CASES[caseIndex(id)];
    CASE = buildCase(data);
    STATE.caseId = id;
    STATE.caseState = o.resume ? Object.assign(defaultCaseState(), STATE.caseState) : defaultCaseState();
    if (!o.resume || !CASE.locations.some(l => l.id === STATE.currentLocation)) STATE.currentLocation = CASE.locations[0].id;
    const cs = STATE.caseState;
    Object.keys(CASE.sources).forEach(key => {
      if (!cs.sourceStates[key]) cs.sourceStates[key] = { mood: CASE.sources[key].startMood || 0, locked: false };
      if (!cs.nodesVisited[key]) cs.nodesVisited[key] = [];
    });
    activeSource = activeNode = null;
    notesScroll = 0;
    everLocked.clear(); hinted.clear(); hideHint();
    resumePrompt.classList.add('hidden');
    saveState();
    if (!o.hold) showBriefing();
  }

  // ── Screens ─────────────────────────────────────────────────────
  // TITLE, BRIEFING, INVESTIGATING, DIALOGUE, DIAGNOSING, SOLVED, TRAVEL, RANK_UP, VICTORY
  let screen = 'TITLE';

  function setScreen(name) {
    screen = name;
    const overlay = name === 'TITLE' || name === 'VICTORY';
    menuBar.style.display = overlay ? 'none' : 'flex';
    actionArea.style.display = (name === 'INVESTIGATING' || name === 'DIALOGUE') ? 'block' : 'none';
    titleScreen.classList.toggle('hidden', name !== 'TITLE');
    victoryScreen.classList.toggle('hidden', name !== 'VICTORY');
    if (overlay) { FX.stopAll(); hideHint(); closeCaseMenu(); }
    else {
      FX.stopBackdrop();
      menuRank.textContent = META.ranks[STATE.rank].name;
      menuRank.style.color = META.ranks[STATE.rank].color;
      menuCase.textContent = caseCounter(STATE.caseId);
    }
  }
  const caseCounter = id => 'Case ' + (caseIndex(id) + 1) + ' of ' + CASES.length;

  // Clear whatever the right-hand panel was doing before drawing something new in it.
  let renderGen = 0;            // delayed dialogue steps check this before touching the panel
  function leavePanel() {
    saveTextProgress();
    renderGen++;
    stopTalkAnim();
    stopTypewriter();
    activeSource = activeNode = null;
    speakerBar.innerHTML = '';
  }
  function renderInfo(html) {
    infoArea.innerHTML = html;
    infoArea.classList.remove('fade-in');
    void infoArea.offsetWidth;
    infoArea.classList.add('fade-in');
    infoArea.scrollTop = 0;
  }
  function shake() {
    game.classList.remove('shake'); void game.offsetWidth; game.classList.add('shake');
    game.addEventListener('animationend', () => game.classList.remove('shake'), { once: true });
  }

  // ── Portraits ───────────────────────────────────────────────────
  // sprites: { sheet: 'art/npc/x.png' } or { icon: 'art/ui/y.png' }; with neither, the emoji shows.
  // A sheet's last frame is the resting portrait and the frames before it are the talking loop.
  const sheetCache = {};
  function loadSheet(src) {
    if (!sheetCache[src]) {
      sheetCache[src] = new Promise((resolve, reject) => {
        const frames = IH_FRAMES[src];
        if (!frames) { reject(new Error('No frame list for ' + src + ' in IH_FRAMES')); return; }
        const img = new Image();
        img.onload = () => resolve({ img: img, frames: frames.map(f => f.frame) });
        img.onerror = () => reject(new Error('Could not load ' + src));
        img.src = src;
      });
      sheetCache[src].catch(e => { console.error(e.message); delete sheetCache[src]; });
    }
    return sheetCache[src];
  }

  function drawFrame(ctx, img, f) {
    ctx.imageSmoothingEnabled = false;
    ctx.clearRect(0, 0, 96, 96);
    const scale = Math.min(96 / f.w, 96 / f.h);   // fit without stretching, top-aligned
    ctx.drawImage(img, f.x, f.y, f.w, f.h, (96 - f.w * scale) / 2, 0, f.w * scale, f.h * scale);
  }

  function iconHtml(owner) {
    const s = owner.sprites || {};
    if (s.sheet) return '<canvas class="action-icon-canvas" data-sheet="' + escHtml(s.sheet) + '" width="96" height="96"></canvas>';
    if (s.icon) return '<img class="action-icon-img" src="' + escHtml(s.icon) + '" alt="">';
    return '<span>' + escHtml(owner.icon || '•') + '</span>';
  }
  function portraitHtml(owner) {
    const s = owner.sprites || {};
    return '<div class="speaker-portrait">' +
      (s.sheet ? '<canvas id="portrait-canvas" data-sheet="' + escHtml(s.sheet) + '" width="96" height="96"></canvas>'
       : s.icon ? '<img src="' + escHtml(s.icon) + '" alt="">'
       : '<div class="portrait-fallback">' + escHtml(owner.icon || '•') + '</div>') + '</div>';
  }
  function drawSheets(root) {
    root.querySelectorAll('canvas[data-sheet]').forEach(cv => {
      loadSheet(cv.dataset.sheet).then(d => drawFrame(cv.getContext('2d'), d.img, d.frames[d.frames.length - 1])).catch(() => {});
    });
  }

  let talkRAF = null, talkRest = null, talkGen = 0;
  function startTalkAnim(owner) {
    stopTalkAnim();
    const canvas = $('portrait-canvas'), sheet = owner.sprites && owner.sprites.sheet;
    if (!canvas || !sheet) return;
    const gen = talkGen;
    loadSheet(sheet).then(d => {
      if (gen !== talkGen) return;       // the conversation moved on while loading
      const ctx = canvas.getContext('2d'), rest = d.frames[d.frames.length - 1], talk = d.frames.slice(0, -1);
      talkRest = () => drawFrame(ctx, d.img, rest);
      if (!talk.length) return;
      const PAUSE = 500, STEP = 1500 / talk.length, t0 = performance.now();
      (function tick(now) {
        const at = Math.max(0, now - t0) % (PAUSE + STEP * talk.length);
        drawFrame(ctx, d.img, at < PAUSE ? rest : talk[Math.min(talk.length - 1, Math.floor((at - PAUSE) / STEP))]);
        talkRAF = requestAnimationFrame(tick);
      })(t0);
    }).catch(() => {});
  }
  function stopTalkAnim() {
    talkGen++;
    if (talkRAF) { cancelAnimationFrame(talkRAF); talkRAF = null; }
    if (talkRest) { talkRest(); talkRest = null; }
  }

  function renderSpeaker(owner, name, role, moodHtml) {
    speakerBar.innerHTML =
      '<div class="speaker-header">' + portraitHtml(owner) +
        '<div class="speaker-info">' +
          '<div class="speaker-name">' + escHtml(name) + (moodHtml || '') + '</div>' +
          '<div class="speaker-role">' + escHtml(role) + '</div>' +
        '</div>' + notesLink +
      '</div>';
    drawSheets(speakerBar);
  }

  // ── Typed-out text ──────────────────────────────────────────────
  let typing = null;            // { timer, tick, finish } while text is typing
  let typedCount = 0, typedAll = true;

  function stopTypewriter() {
    if (typing) { clearInterval(typing.timer); typing = null; }
  }
  function pauseTypewriter() { if (typing) { clearInterval(typing.timer); typing.timer = null; } }
  function resumeTypewriter() { if (typing && !typing.timer) typing.timer = setInterval(typing.tick, 33); }
  function skipTypewriter() { if (typing) typing.finish(); }

  function typeText(target, text, startAt, onDone) {
    stopTypewriter();
    const chars = Array.from(text), span = document.createElement('span'), cursor = document.createElement('span');
    cursor.className = 'typewriter-cursor';
    target.replaceChildren(span, cursor);
    typedCount = Math.min(startAt || 0, chars.length);
    typedAll = false;
    span.textContent = chars.slice(0, typedCount).join('');
    const finish = () => {
      stopTypewriter();
      typedAll = true;
      target.textContent = text;
      onDone();
    };
    const tick = () => {
      if (typedCount < chars.length) span.textContent += chars[typedCount++];
      else finish();
    };
    typing = { timer: setInterval(tick, 33), tick: tick, finish: finish };
  }

  // ── Dialogue ────────────────────────────────────────────────────
  let activeSource = null, activeNode = null;
  let firstClueTeach = false;   // the first clue was just found; explain Field Notes once typing ends

  function saveTextProgress() {
    if (!activeSource || !activeNode) return;
    STATE.caseState.textProgress[activeSource + '.' + activeNode] = typedAll ? -1 : typedCount;
    saveState();
  }

  function moodOf(key) {
    const src = CASE.sources[key], mood = STATE.caseState.sourceStates[key].mood;
    const t = META.tempers[src.temper] || META.tempers.patient;
    if (t.lockAt !== null && mood <= -t.lockAt) return 'angry';
    if (mood <= -t.annoyAt) return 'annoyed';
    return mood >= 2 ? 'friendly' : 'neutral';
  }
  function moodHtml(key) {
    if (CASE.sources[key].type !== 'conversation') return '';
    const mood = moodOf(key);
    return mood === 'neutral' ? '' : '<span class="mood-dot ' + mood + '" title="' + mood + '"></span>';
  }

  // requires: every rule listed must pass.
  //   clueFound: 'id' or ['id', 'id'] (all of them)     anyClueFound: ['id', 'id']
  //   nodeVisited: 'source.step'     flagSet: 'flag'     moodIsNot: 'annoyed' (the current speaker)
  // A rule the engine doesn't know, or a clue that doesn't exist, is reported and stays locked.
  function meetsRequirements(requires) {
    const cs = STATE.caseState;
    const clue = id => {
      if (!CASE.clueById[id]) console.error('Case ' + CASE.id + ': rule asks for unknown clue "' + id + '"');
      return cs.cluesFound.includes(id);
    };
    const rules = {
      clueFound: v => [].concat(v).every(clue),
      anyClueFound: v => v.some(clue),
      nodeVisited: v => { const [s, n] = v.split('.'); return (cs.nodesVisited[s] || []).includes(n); },
      flagSet: v => cs.flags.includes(v),
      moodIsNot: v => !activeSource || moodOf(activeSource) !== v
    };
    return Object.keys(requires || {}).every(k => {
      if (rules[k]) return rules[k](requires[k]);
      console.error('Case ' + CASE.id + ': unknown rule "' + k + '"');
      return false;
    });
  }

  function applyNodeEffects(key, nodeId, node) {
    const cs = STATE.caseState, st = cs.sourceStates[key];
    if (!cs.nodesVisited[key].includes(nodeId)) {
      cs.nodesVisited[key].push(nodeId);
      if (node.bonusInsight) cs.bonusInsights++;
      if (node.moodShift) st.mood += node.moodShift;
    }
    if (node.revealsClue && CASE.clueById[node.revealsClue] && !cs.cluesFound.includes(node.revealsClue)) {
      if (!cs.cluesFound.length) firstClueTeach = true;
      cs.cluesFound.push(node.revealsClue);
    }
    if (node.locksSource !== undefined) st.locked = node.locksSource;
    if (node.setsFlag && !cs.flags.includes(node.setsFlag)) cs.flags.push(node.setsFlag);
    saveState();
  }

  const sourceDone = src => src.clueIds.length > 0 && src.clueIds.every(id => STATE.caseState.cluesFound.includes(id));

  function enterSource(key) {
    const src = CASE.sources[key];
    if (screen === 'INVESTIGATING' && !activeSource) notesScroll = infoArea.scrollTop;
    leavePanel();
    setScreen('DIALOGUE');
    renderSpeaker(src, src.speaker, src.label, moodHtml(key));
    // A source that shut you out opens on its "locked" step; one with nothing left to
    // give can open on a "revisit" step instead of repeating its introduction.
    const start = STATE.caseState.sourceStates[key].locked && src.nodes.locked ? 'locked'
      : src.revisit && sourceDone(src) ? src.revisit : 'start';
    renderNode(key, start);
  }

  function renderNode(key, nodeId) {
    const src = CASE.sources[key], node = src.nodes[nodeId];
    if (!node) { console.error('Case ' + CASE.id + ': no step "' + nodeId + '" in source "' + key + '"'); showFieldNotes(); return; }
    saveTextProgress();
    renderGen++;
    stopTalkAnim(); stopTypewriter();
    activeSource = key; activeNode = nodeId;
    applyNodeEffects(key, nodeId, node);
    const nameEl = speakerBar.querySelector('.speaker-name');
    if (nameEl) nameEl.innerHTML = escHtml(src.speaker) + moodHtml(key);

    const options = node.options ? node.options.filter(o => meetsRequirements(o.requires))
      : [{ label: node.exitLabel || 'Back', goto: '__exit__' }];
    const clue = node.revealsClue && CASE.clueById[node.revealsClue];
    const after =
      (clue ? '<div class="clue-extract"><div class="clue-extract-label">Clue Discovered</div>' + escHtml(clue.text) + '</div>' : '') +
      optionsHtml(options);
    const type = node.type || src.type;
    const cls = type === 'terminal' ? 'terminal-text' : type === 'examination' ? 'info-body prose-text' : 'info-body';
    const read = STATE.caseState.textProgress[key + '.' + nodeId];

    renderInfo('<div class="' + cls + '"><p id="dialogue-text"></p></div><div id="dialogue-after" hidden>' + after + '</div>');
    updateActionButtons();
    const target = $('dialogue-text'), gen = renderGen;
    if (node.signalText) showTranslatingLabel();

    const done = () => {
      stopTalkAnim();
      $('dialogue-after').hidden = false;
      focusFirstOption();
      STATE.caseState.textProgress[key + '.' + nodeId] = -1;
      saveState();
      if (node.teach) Teach.request(node.teach);
      if (firstClueTeach) { firstClueTeach = false; Teach.request(META.teaches.firstClue); }
    };

    if (read === -1) { typedAll = true; target.textContent = node.text; done(); return; }
    startTalkAnim(src);
    if (!node.signalText) { typeText(target, node.text, read, done); return; }

    // Suit translator: the plant signal types out, pauses, then fades into speech.
    target.classList.add('signal-script');
    typeText(target, node.signalText, 0, () => {
      setTimeout(() => {
        if (gen !== renderGen) return;
        target.style.opacity = '0';
        setTimeout(() => {
          if (gen !== renderGen) return;
          target.classList.remove('signal-script');
          target.textContent = node.text;
          target.style.opacity = '1';
          done();
        }, 520);
      }, 600);
    });
  }

  function optionsHtml(options) {
    return '<div class="dialogue-options">' + options.map(o =>
      '<button class="dialogue-option" data-act="' + (o.goto === '__exit__' ? 'notes' : 'goto') + '" data-arg="' + escHtml(o.goto) + '">' + escHtml(o.label) + '</button>'
    ).join('') + '</div>';
  }
  function showTranslatingLabel() {
    infoArea.insertAdjacentHTML('afterbegin', '<div class="translating-label on"><span class="dot"></span> TRANSLATING</div>');
  }

  // ── Action buttons and locations ────────────────────────────────
  function updateActionButtons() {
    const cs = STATE.caseState;
    actionGrid.innerHTML = Object.values(CASE.sources).filter(s => s.locationId === currentLocation().id).map(s => {
      const status = sourceDone(s) ? 'found' : cs.sourceStates[s.id].locked ? 'locked' : cs.nodesVisited[s.id].length ? 'visited' : '';
      const mark = status === 'found' ? '<span class="check">✓</span>' : status === 'visited' ? '<span class="check visited-icon">•</span>' : '';
      return '<button class="action-btn ' + status + '" data-act="source" data-arg="' + escHtml(s.id) + '">' + iconHtml(s) + ' ' + escHtml(s.label) + mark + '</button>';
    }).join('');
    drawSheets(actionGrid);
    updateDiagnoseButton();
  }

  function updateDiagnoseButton() {
    const ready = allRequiredFound();
    if (!nagTimer) diagnoseBtn.textContent = CASE.resolve.label;
    diagnoseBtn.style.display = CASE.resolve.hideOffAnchor && !atAnchor() ? 'none' : '';
    diagnoseBtn.classList.toggle('pulse', ready);
    diagnoseBtn.classList.toggle('ready', ready && atAnchor());
  }

  const everLocked = new Set(), hinted = new Set();   // announce only a real locked → open change
  function updateLocationBar() {
    let opened = null;
    locationBar.innerHTML = CASE.locations.map(loc => {
      const open = meetsRequirements(loc.requires);
      if (!open) everLocked.add(loc.id);
      else if (everLocked.has(loc.id) && !hinted.has(loc.id)) { hinted.add(loc.id); opened = loc; }
      const cls = loc.id === STATE.currentLocation ? 'active' : open ? 'available' : 'locked';
      return '<button class="location-btn ' + cls + '" data-act="location" data-arg="' + escHtml(loc.id) + '" title="' +
        escHtml(open ? loc.label : lockReason(loc)) + '">' + (open ? '' : '<span class="lock-ic">🔒</span> ') + escHtml(loc.label) + '</button>';
    }).join('');
    if (opened) announceLocation(opened);
  }
  const lockReason = loc => loc.lockHint || 'You need to find out more before this opens.';

  function announceLocation(loc) {
    if (!STATE.unlockTeachShown) {
      STATE.unlockTeachShown = true; saveState();
      Teach.request({ target: '#location-banner', note: 'A new location just opened: <b>' + escHtml(loc.label) + '</b>. Click it in the bar above the scene to go there.' });
    } else showHint('New Location', '🔓 <b>' + escHtml(loc.label) + '</b> is open.');
  }

  let hintTimer = null;
  function showHint(title, html) {
    const el = $('scene-hint');
    el.innerHTML = '<span class="hint-key">' + title + '</span><br>' + html;
    el.classList.add('show');
    clearTimeout(hintTimer);
    hintTimer = setTimeout(hideHint, 4500);
  }
  function hideHint() { clearTimeout(hintTimer); $('scene-hint').classList.remove('show'); }

  function goToLocation(id) {
    // Once the diagnosis screen is open, the player stays where they are.
    if (screen !== 'INVESTIGATING' && screen !== 'DIALOGUE') return;
    const loc = CASE.locations.find(l => l.id === id);
    if (!meetsRequirements(loc.requires)) { showHint('Locked', '🔒 <b>' + escHtml(loc.label) + '</b>: ' + escHtml(lockReason(loc))); return; }
    if (id === STATE.currentLocation) return;
    hideHint();
    STATE.currentLocation = id;
    saveState();
    showLocation();
    showFieldNotes();
  }

  function showLocation() {
    const loc = currentLocation();
    FX.cancelSceneFade();
    $('location-name').textContent = CASE.name;
    $('location-subtitle').textContent = loc.subtitle || CASE.subtitle || loc.label;
    sceneWrap.style.background = CASE.backdrop || '';
    FX.showLocation(loc);
  }

  // ── Briefing and Field Notes ────────────────────────────────────
  function showBriefing() {
    leavePanel();
    setScreen('BRIEFING');
    locationBar.innerHTML = '';
    showLocation();
    renderInfo(
      '<div class="info-header cyan">' + escHtml(CASE.briefingTitle || 'Incoming Case') + '</div>' +
      '<div class="info-body"><p>' + paragraphs(CASE.briefing) + '</p></div>' +
      '<button class="retro-btn accent" data-act="begin">Begin Investigation →</button>');
  }

  function beginInvestigation() {
    showFieldNotes();
    setTimeout(() => { if (screen === 'INVESTIGATING') Teach.request(META.teaches.start); }, 1400);
  }

  let notesScroll = 0;
  function showFieldNotes() {
    leavePanel();
    setScreen('INVESTIGATING');
    const cs = STATE.caseState, hintReady = CASE.hints && cs.cluesFound.length > 0;
    let html = '<div class="info-header cyan">' +
      (hintReady ? '<button class="comms-btn' + (cs.hintUsed ? ' used" disabled' : '"') + ' data-act="hint">📡 ' + escHtml(META.handler.callLabel) + '</button>' : '') +
      FIELD_NOTES_ICON + ' Field Notes</div>';
    if (!cs.cluesFound.length) html += '<div class="info-body"><p>No clues yet. Start investigating!</p></div>';
    cs.cluesFound.slice().reverse().forEach(id => {
      const clue = CASE.clueById[id];
      if (!clue) return;
      html += '<div class="field-note"><span class="field-note-icon">' + iconHtml(CASE.sources[CASE.clueSource[id]] || {}) + '</span>' +
        '<span class="field-note-text">' + escHtml(clue.text) + '</span></div>';
    });
    if (cs.hintText) html += '<div class="field-note hint-note"><span class="field-note-icon">📡</span>' +
      '<span class="field-note-text"><b>' + escHtml(META.handler.name) + ':</b> ' + escHtml(cs.hintText) + '</span></div>';
    renderInfo(html);
    infoArea.scrollTop = notesScroll;
    drawSheets(infoArea);
    updateActionButtons();
    updateLocationBar();
    if (hintReady && !cs.hintUsed) Teach.request(META.teaches.hintCall);
    Teach.flushPending();
  }

  // One hint per case, matched to how much the player has found.
  function callForHint() {
    const cs = STATE.caseState;
    if (cs.hintUsed) return;
    const need = CASE.requiredClues.length, have = CASE.requiredClues.filter(id => cs.cluesFound.includes(id)).length;
    cs.hintUsed = true;
    cs.hintText = have >= need ? CASE.hints.full : have >= Math.ceil(need / 2) ? CASE.hints.mid : CASE.hints.low;
    saveState();
    leavePanel();
    renderSpeaker(META.handler, META.handler.name, META.handler.role);
    renderInfo('<div class="info-body"><p id="dialogue-text"></p></div><div id="dialogue-after" hidden>' +
      optionsHtml([{ label: 'Back to Field Notes', goto: '__exit__' }]) + '</div>');
    startTalkAnim(META.handler);
    typeText($('dialogue-text'), cs.hintText, 0, () => { stopTalkAnim(); $('dialogue-after').hidden = false; focusFirstOption(); });
  }

  // ── Diagnosis ───────────────────────────────────────────────────
  let nagTimer = null, picked = -1;

  function clickDiagnose() {
    if (!allRequiredFound()) {
      if (nagTimer) return;
      diagnoseBtn.textContent = CASE.resolve.nag;
      diagnoseBtn.classList.add('nag');
      shake();
      nagTimer = setTimeout(() => {
        nagTimer = null;
        diagnoseBtn.classList.remove('nag');
        updateDiagnoseButton();
      }, 1800);
      return;
    }
    if (atAnchor()) { showDiagnosis(); return; }
    leavePanel();
    setScreen('INVESTIGATING');
    renderInfo(notesLink +
      '<div class="info-header accent">Not From Here</div>' +
      '<div class="info-body"><p>You have what you need. Go back to <b>' + escHtml(anchorLocation().label) + '</b> to make the diagnosis.</p></div>');
  }

  function diagnosisOrder() {
    const cs = STATE.caseState, n = CASE.diagnoses.length, saved = cs.diagnosisOrder;
    if (saved.length === n && saved.slice().sort((a, b) => a - b).every((v, i) => v === i)) return saved;
    const order = Array.from({ length: n }, (_, i) => i);
    for (let i = n - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [order[i], order[j]] = [order[j], order[i]];
    }
    cs.diagnosisOrder = order;
    saveState();
    return order;
  }

  // wrongIdx is the answer the player just got wrong: its hint and penalty show above
  // the choices, and it stays struck out.
  function showDiagnosis(wrongIdx) {
    leavePanel();
    setScreen('DIAGNOSING');
    picked = -1;
    const out = STATE.caseState.eliminatedDiagnoses;
    renderInfo('<button class="back-link" data-act="notes">← Back</button>' +
      '<div class="info-header cyan">' + escHtml(CASE.resolve.prompt) + '</div>' +
      (wrongIdx === undefined ? '' : '<div class="hint-box">' + escHtml(CASE.diagnoses[wrongIdx].hint) + '</div><div class="score-line score-penalty">−20 points</div>') +
      diagnosisOrder().map(i => '<button class="diagnosis-option' + (out.includes(i) ? ' eliminated" disabled' : '"') +
        ' data-act="pick" data-arg="' + i + '">' + escHtml(CASE.diagnoses[i].label) + '</button>').join('') +
      '<button id="confirm-btn" class="retro-btn accent disabled" data-act="confirm" disabled>' + escHtml(CASE.resolve.confirm) + '</button>');
    if (wrongIdx !== undefined) shake();
  }
  function pickDiagnosis(idx) {
    picked = +idx;
    infoArea.querySelectorAll('.diagnosis-option').forEach(o => o.classList.toggle('selected', +o.dataset.arg === picked));
    $('confirm-btn').classList.remove('disabled');
    $('confirm-btn').disabled = false;
  }
  function confirmDiagnosis() {
    if (picked < 0) return;
    if (CASE.diagnoses[picked].isCorrect) { solveCase(); return; }
    const cs = STATE.caseState, wrong = picked;
    cs.wrongGuesses++;
    cs.eliminatedDiagnoses.push(wrong);
    saveState();
    showDiagnosis(wrong);
  }

  // ── Solving, scoring and moving on ──────────────────────────────
  function caseScore() {
    const cs = STATE.caseState;
    let score = 100 - cs.wrongGuesses * 20 + cs.bonusInsights * 5;
    if (allRequiredFound()) score += 25;
    const people = Object.keys(CASE.sources).filter(k => CASE.sources[k].type === 'conversation');
    if (people.every(k => !['annoyed', 'angry'].includes(moodOf(k)))) score += 10;
    return Math.max(score, 20);
  }

  function solveCase() {
    const cs = STATE.caseState, score = caseScore();
    cs.diagnosed = true;
    // Replaying a case replaces its old score.
    const old = STATE.results.find(r => r.caseId === CASE.id);
    if (old) { STATE.totalScore -= old.score; STATE.results.splice(STATE.results.indexOf(old), 1); }
    STATE.results.push({ caseId: CASE.id, score: score, wrongGuesses: cs.wrongGuesses });
    STATE.totalScore += score;
    saveState();
    showSolved();
  }

  // A case promotes the player only the first time it is completed.
  const willRankUp = () => CASE.ranksUp !== false && !STATE.completed.includes(CASE.id) && STATE.rank < META.ranks.length - 1;

  function showSolved() {
    leavePanel();
    setScreen('SOLVED');
    const loc = currentLocation(), ex = CASE.explanation;
    if (loc.sceneHealed) FX.fadeSceneTo(loc.sceneHealed);
    renderInfo(
      '<div class="info-header green">✓ Case Solved!</div>' +
      '<div class="score-line">+' + STATE.results.find(r => r.caseId === CASE.id).score + ' points</div>' +
      '<div class="info-body"><p class="explanation-title">' + escHtml(ex.title) + '</p><p>' + paragraphs(ex.body) + '</p></div>' +
      '<div class="fun-fact-box"><div class="fun-fact-label">✨ Fun Fact</div>' + escHtml(ex.funFact) + '</div>' +
      '<button class="retro-btn green" data-act="complete">Continue →</button>');
  }

  function completeCase() {
    const up = willRankUp();          // read before the case is marked complete
    if (!STATE.completed.includes(CASE.id)) STATE.completed.push(CASE.id);
    if (up) STATE.rank++;
    saveState();
    if (up) showRankUp(); else goToNextCase();
  }

  function goToNextCase() {
    const next = CASES[caseIndex(CASE.id) + 1];
    if (!next) { showVictory(); return; }
    leavePanel();
    setScreen('TRAVEL');
    renderInfo('<div class="info-header accent">Next Case</div><div class="info-body"><p>On the way to <b>' + escHtml(next.name) + '</b>.</p></div>');
    FX.playFlash(META.accent, () => { if (screen === 'TRAVEL') enterCase(next.id); });
  }

  // ── Ranks ───────────────────────────────────────────────────────
  // The badge sheet is one row of square badges, lowest rank first.
  const badgeStyle = (rank, px) => 'width:' + px + 'px;height:' + px + 'px;background-image:url(' + META.badgeSheet + ');background-size:' +
    (px * META.ranks.length) + 'px ' + px + 'px;background-position:' + (-px * rank) + 'px 0';

  function showRankUp() {
    leavePanel();
    setScreen('RANK_UP');
    renderInfo('<div class="rank-up">' +
      '<div class="rank-up-title">Rank Up!</div>' +
      '<canvas id="rankup-badge" class="badge-pixelate-canvas" width="512" height="512"></canvas>' +
      '<div class="rank-up-name">' + escHtml(META.ranks[STATE.rank].name) + '</div>' +
      '<div class="rank-up-score">Score: ' + STATE.totalScore + '</div>' +
      '<button class="retro-btn accent" data-act="next">Continue →</button></div>');
    const canvas = $('rankup-badge'), img = new Image();
    img.onload = () => pixelateBadge(canvas, img, STATE.rank - 1, STATE.rank);
    img.src = META.badgeSheet;
  }

  // The old badge breaks into bigger and bigger pixels, then the new one resolves.
  function pixelateBadge(canvas, img, from, to) {
    const ctx = canvas.getContext('2d'), cell = img.naturalHeight, tmp = document.createElement('canvas');
    tmp.width = tmp.height = 512;
    const tctx = tmp.getContext('2d');
    ctx.imageSmoothingEnabled = tctx.imageSmoothingEnabled = false;
    const draw = (rank, res) => {
      tctx.clearRect(0, 0, 512, 512);
      tctx.drawImage(img, rank * cell, 0, cell, cell, 0, 0, res, res);
      ctx.clearRect(0, 0, 512, 512);
      ctx.drawImage(tmp, 0, 0, res, res, 0, 0, 512, 512);
    };
    const steps = [256, 128, 64, 32, 16, 8].map(r => [from, r]).concat([8, 16, 32, 64, 128, 256, 512].map(r => [to, r]));
    draw(from, 512);
    setTimeout(function tick() {
      draw.apply(null, steps.shift());
      if (steps.length) setTimeout(tick, 100);
    }, 1250);
  }

  function showVictory() {
    leavePanel();
    setScreen('VICTORY');
    saveBestScore(STATE.totalScore);
    const rank = META.ranks[STATE.rank];
    victoryScreen.innerHTML =
      '<canvas class="backdrop" width="960" height="640"></canvas>' +
      '<div class="victory-title">' + escHtml(META.ending.title) + '</div>' +
      '<div class="hb-sprite" style="' + badgeStyle(STATE.rank, 96) + '"></div>' +
      '<div class="victory-rank" style="color:' + rank.color + '">' + escHtml(STATE.playerName) + ' — ' + escHtml(rank.name) + '</div>' +
      '<div class="victory-score">Total Score: ' + STATE.totalScore + '</div>' +
      '<div class="victory-breakdown">' + CASES.map(c => {
        const r = STATE.results.find(x => x.caseId === c.id);
        return r ? '<div class="victory-case-line">' + escHtml(c.name) + ' — ' + r.score + ' pts (' + (r.wrongGuesses ? r.wrongGuesses + ' wrong' : 'clean') + ')</div>' : '';
      }).join('') + '</div>' +
      '<div class="victory-best">Best: ' + bestScore() + '</div>' +
      '<button class="retro-btn accent" data-act="title">Return to Title</button>';
    FX.startBackdrop(victoryScreen.querySelector('.backdrop'));
  }

  // ── Title, new game and resume ──────────────────────────────────
  const VALID_NAME = /^[A-Za-z][A-Za-z .'\-]*$/;

  function savedName() {
    const s = loadState();
    return s && s.playerName !== META.defaultPlayerName && VALID_NAME.test(s.playerName) ? s.playerName : '';
  }
  function hasProgress(s) {
    return !!s && (s.completed.length > 0 || s.caseState.diagnosed || caseIndex(s.caseId) > 0 ||
      Object.values(s.caseState.nodesVisited).some(v => v.length > 0));
  }

  function showTitle() {
    setScreen('TITLE');
    FX.startBackdrop($('title-backdrop'));
    nameInput.value = '';
    nameInput.placeholder = savedName() || META.defaultPlayerName;
    titleIcon.classList.toggle('dev', devMode);
    const saved = loadState();
    if (hasProgress(saved)) showResumePrompt(saved);
  }

  function startGame() {
    const typed = nameInput.value.trim();
    if (typed && !VALID_NAME.test(typed)) {
      nameInput.value = '';
      nameInput.placeholder = 'Letters only, please';
      nameInput.classList.add('invalid');
      nameInput.focus();
      setTimeout(() => nameInput.classList.remove('invalid'), 2000);
      return;
    }
    const name = typed || savedName() || META.defaultPlayerName;
    STATE = defaultState();
    STATE.playerName = name;
    Teach.reset();
    enterCase(CASES[0].id);
  }

  function showResumePrompt(saved) {
    resumePrompt.innerHTML = '<div class="resume-panel"><h2>Case In Progress</h2>' +
      '<p><b>' + escHtml(saved.playerName) + '</b> — ' + caseCounter(saved.caseId) + '</p>' +
      '<p>Score: ' + saved.totalScore + '</p>' +
      '<div class="resume-btns"><button class="retro-btn accent" data-act="resume">Resume</button>' +
      '<button class="retro-btn" data-act="start-over">Start Over</button></div></div>';
    resumePrompt.classList.remove('hidden');
  }

  function resumeGame() {
    STATE = Object.assign(defaultState(), loadState());
    resumePrompt.classList.add('hidden');
    const next = CASES[caseIndex(STATE.caseId) + 1];
    if (!STATE.caseState.diagnosed) enterCase(STATE.caseId, { resume: true });
    else if (!STATE.completed.includes(STATE.caseId)) {
      // Solved but not continued: the score is already counted, so just show it again.
      enterCase(STATE.caseId, { resume: true, hold: true });
      showLocation(); updateLocationBar(); showSolved();
    } else if (next) enterCase(next.id);
    else showVictory();
  }

  // The old save stays until the player really begins a new run.
  function startOver() { resumePrompt.classList.add('hidden'); nameInput.focus(); }

  function returnToTitle() {
    const name = STATE.playerName;
    STATE = defaultState();
    STATE.playerName = name;
    saveState();
    showTitle();
  }

  // ── Case menu and developer mode ────────────────────────────────
  // Developer mode makes every case in the menu clickable. To switch it on, type "god" in
  // the name box and click the title icon 10 times; one more click switches it off.
  let devMode = (function () { try { return localStorage.getItem(DEV_KEY) === '1'; } catch (e) { return false; } })();
  let devClicks = 0, devTimer = null;
  function setDevMode(on) {
    devMode = on;
    try { localStorage.setItem(DEV_KEY, on ? '1' : '0'); } catch (e) {}
    titleIcon.classList.toggle('dev', on);
  }
  titleIcon.addEventListener('click', () => {
    if (devMode) { setDevMode(false); return; }
    clearTimeout(devTimer);
    devTimer = setTimeout(() => { devClicks = 0; }, 4000);
    if (++devClicks < 10) return;
    devClicks = 0;
    if (nameInput.value.toLowerCase().includes('god')) { setDevMode(true); nameInput.value = ''; }
  });

  // Names of cases not reached yet show as steady gibberish.
  function scramble(str, seed) {
    const glyphs = 'ABCDEFGHJKLMNPQRSTUVWXYZ0123456789#@%&$*?/<>=+';
    let r = ((seed + 1) * 2654435761) >>> 0;
    return Array.from(str, ch => {
      if (ch === ' ') return ch;
      r = (r * 1664525 + 1013904223) >>> 0;
      return glyphs[r % glyphs.length];
    }).join('');
  }
  function openCaseMenu() {
    const here = caseIndex(STATE.caseId);
    caseMenu.innerHTML = CASES.map((c, i) => {
      const done = STATE.completed.includes(c.id), locked = !devMode && !done && i > here;
      const result = STATE.results.find(r => r.caseId === c.id);
      return '<div class="level-option' + (i === here ? ' current' : '') + (locked ? ' locked' : '') + (done ? ' done' : '') + (devMode ? ' dev-click' : '') + '"' +
        (devMode ? ' data-act="jump" data-arg="' + escHtml(c.id) + '"' : '') + '>' +
        '<span class="level-option-num">' + (i + 1) + '</span>' +
        '<span class="level-option-name' + (locked ? ' scrambled' : '') + '">' + escHtml(locked ? scramble(c.name, i) : c.name) + '</span>' +
        (locked ? '<span class="level-option-lock">🔒 LOCKED</span>' : '<span class="level-option-score">' + (done && result ? result.score + ' pts' : '—') + '</span>') + '</div>';
    }).join('');
    caseMenu.style.display = 'block';
  }
  function closeCaseMenu() { caseMenu.style.display = 'none'; }
  const caseMenuOpen = () => caseMenu.style.display === 'block';
  function jumpToCase(id) { closeCaseMenu(); leavePanel(); enterCase(id); }

  // ── Handbook ────────────────────────────────────────────────────
  function openHelp() {
    $('hb-rank-ladder').innerHTML = META.ranks.map((r, i) =>
      '<div class="hb-rank' + (i === STATE.rank ? ' current' : '') + '"><div class="hb-sprite badge" style="' + badgeStyle(i, 64) + '"></div>' +
      '<div class="hb-rank-name">' + escHtml(r.name) + '</div></div>').join('<div class="hb-rank-arrow">→</div>');
    helpOverlay.classList.remove('help-hidden');
    pauseTypewriter();
  }
  function closeHelp() { helpOverlay.classList.add('help-hidden'); resumeTypewriter(); }
  const helpOpen = () => !helpOverlay.classList.contains('help-hidden');
  function showHelpTab(name) {
    document.querySelectorAll('.help-tab').forEach(t => t.classList.toggle('active', t.dataset.arg === name));
    document.querySelectorAll('.help-tab-panel').forEach(p => p.classList.toggle('active', p.dataset.panel === name));
  }

  // ── Tutorial tips ───────────────────────────────────────────────
  // A tip { target: css selector, note: html } dims the screen around its target the first
  // time it matters. If the target isn't on screen yet, the tip waits for it.
  const Teach = (function () {
    const layer = $('teach-layer'), spot = $('teach-spotlight'), card = $('teach-card');
    const fired = new Set();
    let queue = [], active = false;
    const visible = el => !!el && el.offsetParent !== null;

    function position(el) {
      // The game is scaled to the window, so convert back to its own 960×640 space.
      const g = game.getBoundingClientRect(), s = g.width / 960 || 1, r = el.getBoundingClientRect(), pad = 2;
      const top = (r.top - g.top) / s - pad, left = (r.left - g.left) / s - pad, w = r.width / s + pad * 2, h = r.height / s + pad * 2;
      const x0 = Math.max(0, left), y0 = Math.max(0, top);
      spot.style.left = x0 + 'px'; spot.style.top = y0 + 'px';
      spot.style.width = Math.min(960, left + w) - x0 + 'px'; spot.style.height = Math.min(640, top + h) - y0 + 'px';
      const cw = 290, ch = card.offsetHeight, gap = 12, m = 10;
      const spots = [[top + h + gap, left + w / 2 - cw / 2], [top - ch - gap, left + w / 2 - cw / 2],
                     [top + h / 2 - ch / 2, left + w + gap], [top + h / 2 - ch / 2, left - cw - gap]];
      const best = spots.find(([t, l]) => t >= m && t + ch <= 640 - m && l >= m && l + cw <= 960 - m) || spots[0];
      card.style.top = Math.max(m, Math.min(best[0], 640 - ch - m)) + 'px';
      card.style.left = Math.max(m, Math.min(best[1], 960 - cw - m)) + 'px';
    }
    function flushPending() {
      if (active) return;
      const i = queue.findIndex(t => visible(document.querySelector(t.target)));
      if (i < 0) return;
      const t = queue.splice(i, 1)[0];
      fired.add(t.note);
      active = true;
      $('teach-note').innerHTML = t.note;
      layer.classList.remove('teach-hidden');
      position(document.querySelector(t.target));
      $('teach-got').focus({ preventScroll: true });
    }
    function request(t) {
      if (!t || fired.has(t.note) || queue.some(q => q.note === t.note)) return;
      queue.push(t);
      flushPending();
    }
    function dismiss() { active = false; layer.classList.add('teach-hidden'); flushPending(); }
    function reset() { fired.clear(); queue = []; active = false; layer.classList.add('teach-hidden'); }
    return { request, flushPending, dismiss, reset, isActive: () => active };
  })();

  // ── Input ───────────────────────────────────────────────────────
  // Any element with data-act runs the matching action, with data-arg passed in.
  const ACTIONS = {
    'start': startGame, 'resume': resumeGame, 'start-over': startOver, 'title': returnToTitle,
    'begin': beginInvestigation, 'notes': showFieldNotes, 'source': enterSource,
    'goto': id => renderNode(activeSource, id), 'location': goToLocation, 'hint': callForHint,
    'diagnose': clickDiagnose, 'pick': pickDiagnosis, 'confirm': confirmDiagnosis,
    'complete': completeCase, 'next': goToNextCase, 'hide-hint': hideHint,
    'menu': () => caseMenuOpen() ? closeCaseMenu() : openCaseMenu(), 'jump': jumpToCase,
    'help': openHelp, 'help-close': closeHelp, 'help-tab': showHelpTab, 'teach-got': Teach.dismiss
  };
  let byKeyboard = false;       // after keyboard use, focus moves to the first reply
  function focusFirstOption() {
    const first = byKeyboard && infoArea.querySelector('.dialogue-option');
    if (first && !Teach.isActive()) first.focus({ preventScroll: true });
  }

  game.addEventListener('click', e => {
    byKeyboard = e.detail === 0;
    const el = e.target.closest('[data-act]');
    if (caseMenuOpen() && !e.target.closest('#level-select, #menu-case')) closeCaseMenu();
    if (el) ACTIONS[el.dataset.act](el.dataset.arg);
    else if (e.target === helpOverlay) closeHelp();
    else if (infoArea.contains(e.target)) skipTypewriter();
  });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') {
      if (helpOpen()) closeHelp();
      else if (Teach.isActive()) Teach.dismiss();
      else closeCaseMenu();
    } else if (e.key === 'Enter' && e.target === nameInput) startGame();
    else if ((e.key === 'Enter' || e.key === ' ') && typing && !helpOpen() && !Teach.isActive()) {
      e.preventDefault();       // while text types, Enter or Space finishes it
      byKeyboard = true;
      skipTypewriter();
    }
  });

  function fitViewport() {
    $('scale-root').style.transform = 'scale(' + Math.min(window.innerWidth / 960, window.innerHeight / 640) + ')';
  }
  window.addEventListener('resize', fitViewport);

  window.IH = { jumpToCase: jumpToCase };   // for testing from the browser console

  fitViewport();
  showTitle();
})();
