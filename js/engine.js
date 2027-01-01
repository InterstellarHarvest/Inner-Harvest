// Inner Harvest game engine.
// Reads the cases in data/cases.js and draws everything into index.html.
// Based on the Hunger, Harvest, & History engine (commit de81fad).

(function () {
  'use strict';

  const FX = window.IH_FX;
  FX.setGate(rule => !!CASE && meetsRequirements(rule));     // for effects that wait for a clue
  const META = IH_DATA.meta;
  const CASES = IH_DATA.cases;

  // All three games share browser storage on the same GitHub Pages address,
  // so these names must stay different from the ones SSS and HHH use.
  const SAVE_KEY = 'inner_harvest_save';
  const DEV_KEY  = 'inner_harvest_dev';

  const $ = id => document.getElementById(id);
  const game          = $('game');
  const menuBar       = $('menu-bar');
  const menuRank      = $('menu-rank');
  const menuCase      = $('menu-case');
  const mapBtn        = $('map-btn');
  const mapView       = $('map-view');
  const areaInfo      = $('area-info');
  const board         = $('board');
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
  const FIELD_NOTES_ICON = '<img class="fn-icon" src="sprites/ui/icon_field_notes.png" alt="">';
  const notesLink = '<button class="back-link" data-act="notes">← ' + FIELD_NOTES_ICON + ' Field Notes</button>';

  // ── State and saving ────────────────────────────────────────────
  function defaultCaseState() {
    return {
      cluesFound: [],           // clue ids, in the order found
      nodesVisited: {},         // source id → dialogue step ids seen
      flags: [],                // set by dialogue steps (setsFlag)
      sourceStates: {},         // source id → { mood, locked, cooled, wasLocked }: see `Tempers`
      textProgress: {},         // "source.step" → letters typed so far, -1 = fully read
      hintUsed: false,
      hintText: '',
      wrongGuesses: 0,
      tools: [],                // test tools the player owns
      placesSeen: [],           // location ids, so deeper places stay on the map
      slots: [],                // clue id in each gap of the diagnosis board
      slotsLocked: [],          // gaps already answered correctly
      slotsMissed: [],          // gaps answered wrong at least once; each costs points only once
      causeFound: false,        // the diagnosis is right, and the cure is still to be chosen (only cases with a `cure`)
      cureSlots: [], cureLocked: [], cureMissed: [],   // the same three lists for the cure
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
      results: [],              // { caseId, score, wrongGuesses, lines } per solved case
      totalScore: 0,
      tipsSeen: [],             // tutorial tips already shown
      remembered: {},           // answers a later case may bring up (a step's `remember`)
      rank: 0
    };
  }

  let STATE = defaultState();
  let CASE = null;              // the active case, prepared by buildCase()

  function decodeSave(raw) {
    const record = x => x && typeof x === 'object' && !Array.isArray(x);
    const list = x => Array.isArray(x) ? x : [];
    const unique = x => [...new Set(list(x))];
    const count = x => Number.isSafeInteger(x) && x >= 0 ? x : 0;
    const strings = x => unique(x).filter(v => typeof v === 'string');
    const known = id => caseIndex(id) >= 0;
    if (!record(raw) || !known(raw.caseId) || !record(raw.caseState) ||
        !Array.isArray(raw.completed) || (raw.version != null && raw.version !== 1)) return null;
    const data = buildCase(CASES[caseIndex(raw.caseId)]);
    const s = defaultState(), cs = s.caseState, old = raw.caseState;
    s.revision = count(raw.revision);
    s.caseId = data.id;
    if (typeof raw.playerName === 'string' && VALID_NAME.test(raw.playerName)) s.playerName = raw.playerName.slice(0, 20);
    s.currentLocation = data.locations.some(l => l.id === raw.currentLocation) ? raw.currentLocation : null;
    s.completed = unique(raw.completed).filter(known);
    s.rank = Math.min(count(raw.rank), META.ranks.length - 1);
    s.tipsSeen = strings(raw.tipsSeen);
    if (record(raw.remembered)) s.remembered = raw.remembered;
    for (const r of list(raw.results)) {
      if (record(r) && known(r.caseId) && !s.results.some(v => v.caseId === r.caseId)) {
        const lines = list(r.lines).filter(line => Array.isArray(line) &&
          typeof line[0] === 'string' && Number.isSafeInteger(line[1]));
        s.results.push({ caseId: r.caseId, score: count(r.score), wrongGuesses: count(r.wrongGuesses), lines });
        s.totalScore += count(r.score);
      }
    }
    cs.flags = strings(old.flags);
    cs.placesSeen = unique(old.placesSeen).filter(id => data.locations.some(l => l.id === id));
    cs.cluesFound = unique(old.cluesFound).filter(id => data.clues.some(c => c.id === id));
    cs.tools = [...new Set([...data.startTools || [], ...strings(old.tools).filter(id => Object.hasOwn(META.tools, id))])];
    cs.hintUsed = old.hintUsed === true;
    cs.hintText = typeof old.hintText === 'string' ? old.hintText : '';
    cs.wrongGuesses = count(old.wrongGuesses);
    cs.diagnosed = old.diagnosed === true && s.results.some(r => r.caseId === data.id);
    for (const [id, src] of Object.entries(data.sources)) {
      const st = old.sourceStates?.[id] || {};
      cs.sourceStates[id] = { mood: Number.isFinite(st.mood) ? st.mood : src.startMood || 0,
        locked: !!st.locked, cooled: !!st.cooled, wasLocked: !!st.wasLocked };
      cs.nodesVisited[id] = strings(old.nodesVisited?.[id]).filter(k => Object.hasOwn(src.nodes, k));
      for (const step of cs.nodesVisited[id]) {
        const k = id + '.' + step, n = old.textProgress?.[k];
        if (Number.isSafeInteger(n) && n >= -1) cs.textProgress[k] = n;
        const tool = src.nodes[step].givesTool;
        if (tool && !cs.tools.includes(tool)) cs.tools.push(tool);
      }
    }
    function restore(part, cards, placed, locked, missed) {
      const used = new Set();
      const valid = i => Number.isInteger(i) && i >= 0 && i < part.slots.length;
      cs[placed] = list(old[placed]).slice(0, part.slots.length).map(id => {
        if (!cards.includes(id) || used.has(id)) return null;
        used.add(id);
        return id;
      });
      cs[locked] = unique(old[locked]).filter(i => valid(i) && part.slots[i].accept.includes(cs[placed][i]));
      cs[missed] = unique(old[missed]).filter(valid);
    }
    restore(data.chain, cs.cluesFound, 'slots', 'slotsLocked', 'slotsMissed');
    cs.causeFound = !!data.cure && old.causeFound === true && data.chain.slots.every((slot, i) => slot.accept.includes(cs.slots[i]));
    if (cs.causeFound) restore(data.cure, data.cure.cards.map(c => c.id), 'cureSlots', 'cureLocked', 'cureMissed');
    return s;
  }
  function saveNotice(message) {
    $('save-status').textContent = message;
  }
  let storage;
  function saveState() { storage.save(STATE); }
  function loadState() { return storage.load(); }
  function bestScore() { return storage.best(); }
  function saveBestScore(score) { storage.record(score); }
  function checkpoint() {
    if (activeSource && activeNode && !moving && typing) saveTextProgress();
  }
  window.addEventListener('pagehide', checkpoint);
  document.addEventListener('visibilitychange', () => { if (document.hidden) checkpoint(); });

  // ── Cases ───────────────────────────────────────────────────────
  const caseIndex = id => CASES.findIndex(c => c.id === id);

  // Prepare a case for play: gather the sources of every location and the cutscenes into
  // one map, and note which clues each source can give.
  // Joins what a character says when you are rude (data/manners.js) to the rest of their steps: `rude1`, `rude2`
  // and so on for new remarks, then `annoyed`, `locked` and `sorry`. Each remark lowers their mood by the next of
  // their temper's `drops`, and leads to a worse one.
  function addManners(caseId, id, src) {
    const m = ((window.IH_MANNERS || {})[caseId] || {})[id];
    if (!m) { console.error('Case ' + caseId + ': no manners for "' + id + '"'); return src; }
    const drops = temperOf(src).drops, nodes = Object.assign({}, src.nodes), steps = [];
    if (typeof m.rude === 'string') steps.push(m.rude);
    else {
      const [label, text, at] = m.rude, options = nodes.start.options.slice();
      options.splice(at, 0, { label: label, goto: 'rude1' });
      nodes.start = Object.assign({}, nodes.start, { options: options });
      nodes.rude1 = { text: text };
      steps.push('rude1');
    }
    m.more.forEach(([label, text], i) => { nodes['rude' + (i + 2)] = { text: text, label: label }; steps.push('rude' + (i + 2)); });
    if (steps.length !== drops.length) console.error('Case ' + caseId + ': "' + id + '" needs ' + drops.length + ' rude remarks');
    steps.forEach((step, i) => {
      const next = steps[i + 1];
      nodes[step] = Object.assign({}, nodes[step], { moodShift: -drops[i] },
        next && { follow: [{ label: nodes[next].label, goto: next }].concat(nodes[step].follow || []) });
    });
    nodes.annoyed = { text: m.annoyed };
    if (m.shut) nodes.locked = { text: m.shut };
    nodes.sorry = { text: m.sorry[1], forgives: true };
    return Object.assign({}, src, { nodes: nodes, rudeSteps: steps, apology: m.sorry[0] });
  }

  function buildCase(data) {
    const sources = {}, clues = {}, clueSource = {};
    data.clues.forEach(c => { clues[c.id] = c; });
    const add = (id, plain, more) => {
      const src = plain.type === 'conversation' ? addManners(data.id, id, plain) : plain;
      if (sources[id]) console.error('Case ' + data.id + ': two sources are called "' + id + '"');
      const given = [];
      Object.values(src.nodes).forEach(n => {
        if (!n.revealsClue) return;
        if (!clues[n.revealsClue]) { console.error('Case ' + data.id + ': unknown clue "' + n.revealsClue + '" in source "' + id + '"'); return; }
        if (!given.includes(n.revealsClue)) given.push(n.revealsClue);
        clueSource[n.revealsClue] = clueSource[n.revealsClue] || id;
      });
      // A test shows its tool's picture unless it brings its own.
      const icon = src.tool && META.tools[src.tool].icon;
      sources[id] = Object.assign(icon ? { sprites: { icon: icon } } : {}, src, { id: id, clueIds: given }, more);
    };
    data.locations.forEach(loc => Object.keys(loc.sources || {}).forEach(id => add(id, loc.sources[id], { locationId: loc.id })));
    Object.keys(data.cutscenes || {}).forEach(id => add('cut_' + id, data.cutscenes[id], { type: 'cutscene' }));
    return Object.assign({}, data, {
      sources: sources, clueById: clues, clueSource: clueSource,
      requiredClues: data.clues.filter(c => !c.bonus).map(c => c.id)
    });
  }

  const locationById    = id => CASE.locations.find(l => l.id === id);
  const currentLocation = () => locationById(STATE.currentLocation) || CASE.locations[0];
  const allRequiredFound = () => CASE.requiredClues.every(id => STATE.caseState.cluesFound.includes(id));
  const hasFlag = f => STATE.caseState.flags.includes(f);
  function setFlag(f) { if (!hasFlag(f)) { STATE.caseState.flags.push(f); saveState(); } }

  // Open a case. resume keeps its saved progress; hold leaves the first screen to the caller.
  function enterCase(id, opts) {
    const o = opts || {}, data = CASES[caseIndex(id)];
    CASE = buildCase(data);
    STATE.caseId = id;
    STATE.caseState = o.resume ? Object.assign(defaultCaseState(), STATE.caseState) : defaultCaseState();
    if (!o.resume) STATE.caseState.tools = (CASE.startTools || []).slice();
    if (!o.resume || !locationById(STATE.currentLocation)) STATE.currentLocation = CASE.locations[0].id;
    const cs = STATE.caseState;
    Object.keys(CASE.sources).forEach(key => {
      if (!cs.sourceStates[key]) cs.sourceStates[key] = { mood: CASE.sources[key].startMood || 0, locked: false };
      if (!cs.nodesVisited[key]) cs.nodesVisited[key] = [];
    });
    activeSource = activeNode = cutsceneDone = null;
    moving = false;
    notesScroll = 0;
    mapPick = pickedCard = boardReply = wanted = null;
    mapFromBoard = firstClueTeach = sceneBorrowed = false;
    endDrag();
    Teach.reset();
    hideHint();
    resumePrompt.classList.add('hidden');
    saveState();
    if (o.hold) return;
    $('location-name').textContent = CASE.name;
    $('location-subtitle').textContent = '';
    FX.scaleTo(currentLocation().scale);
    if (CASE.intro && !hasFlag('intro_seen')) {
      playCutscene('cut_' + CASE.intro, () => { setFlag('intro_seen'); beginInvestigation(); });
    } else { showLocation(); arriveAt(currentLocation()); }
  }

  // ── Screens ─────────────────────────────────────────────────────
  // TITLE, CUTSCENE, INVESTIGATING, DIALOGUE, MAP, DIAGNOSING, SOLVED, RANK_UP, VICTORY
  let screen = 'TITLE';
  let moving = false;           // a scene transition is playing; clicks on the world wait
  const canAct = () => !moving && ['INVESTIGATING', 'DIALOGUE', 'MAP'].includes(screen);

  function setScreen(name) {
    if (name !== 'DIAGNOSING') { pickedCard = null; endDrag(); }
    screen = name;
    fitViewport();
    const overlay = name === 'TITLE' || name === 'VICTORY';
    menuBar.style.display = overlay ? 'none' : 'flex';
    $('content').inert = overlay || !!modal;              // Tab must not reach the Map button behind the title
    // Always at hand while you're free to act, as in SSS and HHH; long talks scroll above them.
    actionArea.style.display = name === 'INVESTIGATING' || name === 'DIALOGUE' ? 'block' : 'none';
    titleScreen.classList.toggle('hidden', name !== 'TITLE');
    if (name !== 'TITLE') LADYBUG.stop();
    hideCredits();
    victoryScreen.classList.toggle('hidden', name !== 'VICTORY');
    mapView.classList.toggle('hidden', name !== 'MAP');
    areaInfo.classList.toggle('hidden', name !== 'MAP');
    board.classList.toggle('hidden', name !== 'DIAGNOSING');
    // A key press must not go to a button on a screen that has closed, such as Begin.
    if (document.activeElement && document.activeElement.closest('.overlay.hidden')) document.activeElement.blur();
    if (overlay) { FX.stopAll(); hideHint(); closeCaseMenu(); }
    else {
      FX.stopBackdrop();
      if (name !== 'RANK_UP') rankHeld = false;
      drawMenuRank();
      menuCase.textContent = caseTag(STATE.caseId);
      updateScene();
    }
  }
  // What a test tool says about itself; a case can have its own words for one (`toolWords`).
  const toolOf = id => Object.assign({}, META.tools[id], (CASE.toolWords || {})[id]);
  const caseTag = id => { const c = CASES[caseIndex(id)]; return (c.tag || c.name) + (/^Case/.test(c.tag || '') ? ' of ' + META.caseCount : ''); };

  // Clear whatever the right-hand panel was doing before drawing something new in it.
  let renderGen = 0;            // delayed dialogue steps check this before touching the panel
  function leavePanel() {
    saveTextProgress();
    cancelAdvance();
    renderGen++;
    stopTalkAnim();
    stopTypewriter();
    hideTestEffect();
    if (sceneBorrowed && !moving) showLocation();
    activeSource = activeNode = null;
    headerFor = null;
    speakerBar.innerHTML = '';
    closeRoute();
  }
  function renderInfo(html) {
    infoArea.innerHTML = html;
    infoArea.classList.remove('fade-in');
    void infoArea.offsetWidth;
    infoArea.classList.add('fade-in');
    infoArea.scrollTop = 0;
    updateMore();
  }
  // A small arrow over the action buttons while there is more to scroll down to.
  function updateMore() {
    const over = infoArea.scrollHeight - infoArea.clientHeight - infoArea.scrollTop;
    $('more-below').hidden = over < 12 || !!infoArea.querySelector('.typewriter-cursor');
  }
  infoArea.addEventListener('scroll', updateMore);
  new ResizeObserver(updateMore).observe(infoArea);
  function shake() {
    game.classList.remove('shake'); void game.offsetWidth; game.classList.add('shake');
    game.addEventListener('animationend', () => game.classList.remove('shake'), { once: true });
  }

  // ── Portraits ───────────────────────────────────────────────────
  // sprites: { sheet: 'sprites/npc/x.png' } or { icon: 'sprites/ui/y.png' }; with neither,
  // a labeled placeholder box shows.
  // A sheet's last frame is the resting portrait and the frames before it are the talking loop.
  // The layout is HHH's: nine talking frames in the left three columns of a 384x288 sheet and
  // the resting portrait at the top right. A single 96x96 picture is a portrait that rests only.
  const FRAME = 96;
  function sheetFrames(img) {
    const cols = Math.max(1, Math.floor(img.naturalWidth / FRAME)), rows = Math.floor(img.naturalHeight / FRAME) || 1, frames = [];
    const cell = (c, r) => ({ x: c * FRAME, y: r * FRAME, w: FRAME, h: FRAME });
    for (let r = 0; r < rows; r++) for (let c = 0; c < cols - 1; c++) frames.push(cell(c, r));
    return frames.concat(cell(cols - 1, 0));
  }
  const sheetCache = {};
  function loadSheet(src) {
    if (!sheetCache[src]) {
      sheetCache[src] = new Promise((resolve, reject) => {
        const img = new Image();
        img.onload = () => resolve({ img: img, frames: sheetFrames(img) });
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

  // Who is speaking: someone in the cast, or the thing being looked at (a source).
  const castName = who => fillName((IH_DATA.cast[who] || { name: who }).name);
  function ownerOf(who, src) {
    const c = IH_DATA.cast[who];
    if (c) return Object.assign({ isPerson: true }, c, { name: castName(who) });
    const later = src.sprites && src.sprites.later;       // { step, icon }: the picture changes once that step has been seen
    return { name: src.speaker, role: src.label || '', sprites: later && meetsRequirements({ nodeVisited: later.step }) ? { icon: later.icon } : src.sprites, portrait: src.portrait };
  }
  const ownerLabel = o => fillName(o.portrait || o.name || o.speaker || (o.who && (IH_DATA.cast[o.who].portrait || IH_DATA.cast[o.who].name)) || '?');
  const hueOf = str => Array.from(str).reduce((h, ch) => (h * 31 + ch.charCodeAt(0)) % 360, 7);   // a steady color per name

  function iconHtml(source) {
    const owner = source.who && !source.sprites ? Object.assign({}, source, { sprites: IH_DATA.cast[source.who].sprites }) : source;
    const s = owner.sprites || {};
    if (s.sheet) return '<canvas class="action-icon-canvas" data-sheet="' + escHtml(s.sheet) + '" width="96" height="96"></canvas>';
    if (s.icon) return '<img class="action-icon-img" src="' + escHtml(s.icon) + '" alt="">';
    const name = ownerLabel(owner);
    return '<span class="icon-box" style="--hue:' + hueOf(name) + '">' + escHtml(name.replace(/^The /, '').replace(/[“”]/g, '').slice(0, 2).toUpperCase()) + '</span>';
  }
  function portraitHtml(owner) {
    const s = owner.sprites || {};
    return '<div class="speaker-portrait' + (owner.voice ? ' cell' : '') + '"' + (owner.pulse ? ' style="--pulse:' + escHtml(owner.pulse) + '"' : '') + '>' +
      (s.sheet ? '<canvas id="portrait-canvas" data-sheet="' + escHtml(s.sheet) + '" width="96" height="96"></canvas>'
       : s.icon ? '<img src="' + escHtml(s.icon) + '" alt="">'
       : '<div class="portrait-box" style="--hue:' + hueOf(ownerLabel(owner)) + '"><small>' + (owner.role && owner.isPerson ? 'npc portrait' : 'picture') + '</small>' + escHtml(ownerLabel(owner)) + '</div>') + '</div>';
  }
  function drawSheets(root) {
    root.querySelectorAll('canvas[data-sheet]').forEach(cv => {
      loadSheet(cv.dataset.sheet).then(d => drawFrame(cv.getContext('2d'), d.img, d.frames[d.frames.length - 1])).catch(() => {});
    });
  }

  let talkRAF = null, talkRest = null, talkGen = 0;
  function startTalkAnim(owner) {
    stopTalkAnim();
    const box = speakerBar.querySelector('.speaker-portrait');
    if (box) box.classList.add('talking');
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
    speakerBar.querySelectorAll('.talking').forEach(b => b.classList.remove('talking'));
    if (talkRAF) { cancelAnimationFrame(talkRAF); talkRAF = null; }
    if (talkRest) { talkRest(); talkRest = null; }
  }

  let headerFor = null;         // who the header shows now, so it is redrawn only on a change
  function showSpeaker(who, src, key) {
    const owner = ownerOf(who, src), own = key && (!who || who === src.who), mood = own ? moodHtml(key) : '', id = owner.name + '|' + mood;
    if (headerFor === id) return;
    headerFor = id;
    speakerBar.innerHTML =
      '<div class="speaker-header">' + portraitHtml(owner) +
        '<div class="speaker-info">' +
          '<div class="speaker-name">' + escHtml(owner.name) + mood + '</div>' +
          '<div class="speaker-role">' + escHtml(owner.role) + '</div>' +
        '</div>' + (screen === 'CUTSCENE' ? '' : notesLink) +
      '</div>';
    drawSheets(speakerBar);
  }

  // ── Typed-out text ──────────────────────────────────────────────
  // Text is a list of lines, { who, text }. `who` is a name in IH_DATA.cast, or '' for a
  // stage direction. The portrait follows whoever is speaking.
  let typing = null;            // { timer, step, tick, finish } while text is typing
  let typedCount = 0, typedAll = true;

  function stopTypewriter() {
    if (typing) { clearInterval(typing.timer); typing = null; }
  }
  function pauseTypewriter() { if (typing) { clearInterval(typing.timer); typing.timer = null; } }
  function resumeTypewriter() { if (typing && !typing.timer) typing.timer = setInterval(typing.tick, typing.step); }
  function skipTypewriter() { if (typing) typing.finish(); }
  function startTyping(step, tick, finish) {
    typing = { timer: null, step, tick, finish };
    if (!modal) resumeTypewriter();
  }

  // Automatic dialogue beats keep their remaining delay while a modal is open.
  let advance = null;
  function cancelAdvance() {
    if (advance) clearTimeout(advance.timer);
    advance = null;
  }
  function runAdvance() {
    if (!advance || modal) return;
    advance.start = performance.now();
    advance.timer = setTimeout(() => {
      const next = advance.next;
      advance = null;
      next();
    }, advance.left);
  }

  const fillName = str => str.replace(/\{name\}/g, STATE.playerName);
  function linesOf(src, node) {
    const list = typeof node.text === 'string' ? [[src.who || '', node.text]] : node.text;
    return list.map(l => ({ who: l[0], text: fillName(l[1]) }));
  }

  // Broken-tape text, after the glitch SSS and HHH use on place names when you travel.
  const JUNK = '#@%?!~^<>{}|*', STATIC = '▓█▒░▄▀■' + JUNK;
  const junkChar = set => set[Math.floor(Math.random() * set.length)];
  // Now and then a letter turns to junk; `from` is the first letter that may break.
  const breakUp = (chars, chance, from) => chars.map((ch, i) => i >= from && /\S/.test(ch) && Math.random() < chance(i) ? junkChar(JUNK) : ch);
  // Keeps the finished text flickering, with a tail of static, until the panel moves on.
  // Letters before `from` never change, and the damage gets worse toward the end.
  function startGlitch(target, text, tail, from) {
    const p = target.lastElementChild, chars = Array.from(text), gen = renderGen;
    const draw = () => {
      p.innerHTML = escHtml(breakUp(chars, i => 0.12 * (i - from) / (chars.length - from), from).join('')) + '<span class="tape-static" aria-hidden="true">' +
        Array.from({ length: tail }, () => '<i>' + escHtml(junkChar(STATIC)) + '</i>').join('') + '</span>';
    };
    draw();
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const timer = setInterval(() => { if (gen === renderGen) draw(); else clearInterval(timer); }, 110);
  }

  function typeLines(target, lines, startAt, glow, onLine, onDone, breakFrom = 0, muddled = false) {
    stopTypewriter();
    const letters = lines.map(l => Array.from(l.text)), total = letters.reduce((n, l) => n + l.length, 0);
    const named = new Set(lines.map(l => l.who).filter(Boolean)).size > 1;
    const tape = target.classList.contains('tape-text');
    // Plant and fungus voices: the whole line grows in as signs, waits, then turns into words.
    const voice = lines.map(l => (IH_DATA.cast[l.who] || {}).voice);
    const stuck = letters.map((l, i) => muddled && voice[i] ? muddledLetters(l) : null);       // letters that never turn into words
    const beats = tape || !target.classList.contains('terminal-text');
    let beat = 0, grown = 0, wait = 0;                            // signs showing on the current line; ticks left to wait
    const lineHtml = (i, n) => {
      const who = lines[i].who, said = letters[i].slice(0, n);
      let body = escHtml((tape && !typedAll ? breakUp(said, () => 0.12, Math.max(n - 8, breakFrom)) : said).join(''));
      if (voice[i] && n !== undefined && !typedAll) body = signLine(letters[i], n, grown, voice[i], stuck[i]);
      else if (stuck[i]) body = signLine(letters[i], letters[i].length, letters[i].length, voice[i], stuck[i]);
      else if (glow) body = body.replace(new RegExp('\\b' + glow + '\\b'), '<span class="glow-word">$&</span>');
      return '<p' + (who ? '' : ' class="scene-line"') + '>' + (named && who ? '<b class="line-name">' + escHtml(castName(who)) + ':</b> ' : '') + body;
    };
    const spot = () => {                                // the line being typed, and how much of it is done
      let i = 0, left = typedCount;
      while (i < lines.length - 1 && left >= letters[i].length) left -= letters[i++].length;
      return [i, left];
    };
    let shown = -1;
    const draw = () => {
      const [i, left] = spot();
      target.innerHTML = lines.slice(0, i).map((l, k) => lineHtml(k) + '</p>').join('') +
        lineHtml(i, left) + (typedAll ? '' : voice[i] ? '<span class="typewriter-cursor" hidden></span>' : '<span class="typewriter-cursor"></span>') + '</p>';
      if (i !== shown) { shown = i; onLine(lines[i].who); }
      translating(!typedAll && !!voice[i]);
      infoArea.scrollTop = infoArea.scrollHeight;
    };
    const finish = () => { stopTypewriter(); typedAll = true; typedCount = total; draw(); infoArea.scrollTop = 0; onDone(); };
    if (startAt === -1) { finish(); return; }
    typedCount = Math.min(startAt || 0, total);
    typedAll = false;
    grown = spot()[1] ? Infinity : 0;                   // coming back mid-line: it is already in signs
    draw();
    startTyping(28, () => {
      const [i, left] = spot();
      if (voice[i] && !left && typedCount < total) {
        if (grown < letters[i].length) { grown += Math.max(1, Math.ceil(letters[i].length / 24)); wait = 14; draw(); return; }
        if (wait-- > 0) return;
      }
      if (typedCount >= total) { finish(); return; }
      if (beat > 0) { beat--; return; }
      if (beats && letters[i][left] === '\n' && left) beat = 13;       // a new line is a beat: hold for a moment
      typedCount++;
      if (spot()[0] !== i) grown = 0;
      draw();
    }, finish);
  }

  // Suit translator: every letter is a small drawn sign with five parts, worth 1, 2, 4, 8 and
  // 16. The parts that show add up to the letter's place in the alphabet, so the same word
  // always looks the same. Drawn as runs of pixels, [x, y, width], on a 9 by 14 grid.
  const leaf = (side, y) => [[1, 1], [2, 0], [3, 0], [2, 1], [3, -1], [4, -1]].map(([a, b]) => [4 + side * a, y + b, 1]);
  const SIGNS = {
    // A vine. Parts: its leaves, from the top down.
    plant: {
      base: [4, 4, 5, 5, 4, 4, 3, 3, 4, 4, 5, 4].map((x, y) => [x, y + 1, 1]),
      parts: [leaf(1, 2), leaf(-1, 4), leaf(1, 6), leaf(-1, 8), leaf(1, 10)]
    },
    // A mushroom on a thread that runs on into the next letter. Parts: a wide cap, a second
    // mushroom, then the left, middle and right threads below.
    fungus: {
      base: [[3, 3, 1], [3, 4, 1], [3, 5, 1], [3, 6, 1], [3, 7, 1], [-1, 8, 11]],
      caps: [[2, 1, 3], [1, 2, 5]],
      parts: [[], [[7, 6, 1], [7, 7, 1]],
        [[1, 9, 1], [0, 10, 1], [1, 11, 1], [0, 12, 1]],
        [[4, 9, 1], [4, 10, 1], [3, 11, 1], [5, 11, 1], [3, 12, 1], [5, 12, 1], [5, 13, 1]],
        [[7, 9, 1], [8, 10, 1], [7, 11, 1], [8, 12, 1]]],
      partCaps: [[[1, 0, 5], [0, 1, 7], [0, 2, 7]], [[6, 5, 3], [7, 4, 1]]]
    },
    // A pill-shaped germ swimming left, its wavy tail behind it. Parts: hairs on top, hairs below,
    // a pale stripe, a second tail, and a small friend overhead.
    bacteria: {
      base: [[1, 5, 4], [0, 6, 6], [0, 7, 6], [0, 8, 6], [1, 9, 4], [6, 7, 1], [7, 6, 1], [8, 7, 1]],
      caps: [[1, 6, 1]],
      parts: [[[0, 4, 1], [2, 4, 1], [5, 4, 1]], [[0, 10, 1], [3, 10, 1], [5, 10, 1]], [],
        [[5, 9, 1], [6, 10, 1], [7, 9, 1], [8, 10, 1]], [[5, 1, 3], [4, 2, 4], [5, 3, 3], [8, 2, 1]]],
      partCaps: [[], [], [[3, 5, 1], [3, 6, 1], [3, 7, 1], [3, 8, 1], [3, 9, 1]], [], []]
    }
  };
  // These letters do not decompose under NFD. Use one leaf sign per letter.
  const signFallback = { Æ: 'A', Ð: 'D', Ø: 'O', Þ: 'T', Œ: 'O' };
  const signs = {};             // drawn once, then reused
  function sign(ch, voice) {
    const key = voice + ch;
    if (signs[key]) return signs[key];
    const letter = ch.normalize('NFD').toUpperCase()[0];
    const n = (signFallback[letter] || letter).charCodeAt(0) - 64, look = SIGNS[voice];
    if (!(n >= 1 && n <= 26)) return signs[key] = '<span class="sign"></span>';
    const path = (base, parts, cls) => {
      const runs = (parts || []).reduce((all, part, i) => n >> i & 1 ? all.concat(part) : all, base || []);
      return runs.length ? '<path class="' + cls + '" d="' + runs.map(([x, y, w]) => 'M' + x + ' ' + y + 'h' + w + 'v1h-' + w + 'z').join('') + '"/>' : '';
    };
    return signs[key] = '<svg class="sign ' + voice + '" viewBox="0 0 9 14" aria-hidden="true">' +
      path(look.base, look.parts, 'line') + path(look.caps, look.partCaps, 'cap') + '</svg>';
  }
  // A line whose first `done` letters are words and whose next ones, up to `grown`, are signs.
  // Each sign is as wide as a letter, so nothing moves when it turns into one.
  function signLine(chars, done, grown, voice, stuck) {
    let html = '<span class="sign-word">';
    chars.forEach((ch, i) => {
      if (/\s/.test(ch)) html += '</span>' + ch + '<span class="sign-word">';
      else html += i < done && !(stuck && stuck.has(i)) ? escHtml(ch) : i < grown ? sign(ch, voice) : '<span class="sign"></span>';
    });
    return html + '</span>';
  }
  function translating(on, color) {
    const label = infoArea.querySelector('.translating-label');
    if (on && !label) infoArea.insertAdjacentHTML('afterbegin', '<div class="translating-label on"><span class="dot"></span> TRANSLATING</div>');
    if (on && color) infoArea.querySelector('.translating-label').style.setProperty('--accent', color);
    else if (!on && label) label.remove();
  }
  // Something that isn't a cell: one big vine draws itself after a long silence, then speaks.
  function slowSignal(target, text, color, onDone) {
    translating(true, color);
    target.innerHTML = '<div class="sign-row"></div>';
    if (color) target.firstChild.style.setProperty('--accent', color);
    typedAll = false; typedCount = 0;
    const row = target.firstChild, finish = () => { stopTypewriter(); translating(false); onDone(); };
    let ticks = 0;
    startTyping(1100, () => {
      if (++ticks === 2) row.innerHTML = sign(text[0], 'plant');
      else if (ticks > 2) finish();
    }, finish);
  }

  // ── Dialogue ────────────────────────────────────────────────────
  let activeSource = null, activeNode = null;
  let cutsceneDone = null;      // runs when the cutscene now playing ends
  let sceneBorrowed = false;    // a dialogue step is showing its own scene
  let firstClueTeach = false;   // the first clue was just found; explain Field Notes once typing ends

  function saveTextProgress() {
    if (!activeSource || !activeNode) return;
    STATE.caseState.textProgress[activeSource + '.' + activeNode] = typedAll ? -1 : typedCount;
    saveState();
  }

  // ── Tempers ─────────────────────────────────────────────────────
  // As in SSS and HHH, rude remarks lower a character's mood. Annoyed, they hold on to their clues and tools until you
  // apologize. Pushed further, they stop talking, and won't hear an apology until you have looked into something else.
  const temperOf = src => META.tempers[src.temper] || META.tempers.patient;
  const isTalk = key => !!key && CASE.sources[key].type === 'conversation';
  const isRude = node => !!node && node.moodShift < 0;
  let wanted = null;            // the choice an annoyed character just turned down: { label, goto }
  function moodOf(key) {
    const src = CASE.sources[key], mood = STATE.caseState.sourceStates[key].mood;
    const t = temperOf(src);
    if (t.lockAt !== null && mood <= -t.lockAt) return 'angry';
    if (mood <= -t.annoyAt) return 'annoyed';
    return mood >= 2 ? 'friendly' : 'neutral';
  }
  function moodHtml(key) {
    if (CASE.sources[key].type !== 'conversation') return '';
    const mood = moodOf(key);
    return mood === 'neutral' ? '' : '<span class="mood-dot ' + mood + '" title="' + mood + '"></span>' +
      (mood === 'friendly' ? '' : '<span class="mood-word ' + mood + '">' + (mood === 'angry' ? 'Not talking' : 'Annoyed') + '</span>');
  }
  function forgive(key) { Object.assign(STATE.caseState.sourceStates[key], { mood: 0, locked: false, cooled: false }); }
  // A choice was picked. Someone annoyed won't give up a clue or a tool they haven't already given.
  function choose(id) {
    const key = activeSource, from = activeNode;
    if (!isTalk(key)) { renderNode(key, id); return; }
    const src = CASE.sources[key], node = src.nodes[id];
    if (from === 'refuse') forgive(key);             // the only way on from there is to ask nicely
    if (node && (node.revealsClue || node.givesTool) && moodOf(key) === 'annoyed' && !STATE.caseState.nodesVisited[key].includes(id)) {
      const asked = nodeOptions(src, src.nodes[from]).find(o => o.goto === id);
      wanted = { label: asked ? asked.label : 'Go on.', goto: id };
      renderNode(key, 'annoyed');
      return;
    }
    if (id !== 'sorry') wanted = null;
    renderNode(key, id);
  }
  // The choices while somebody is cross with you, or has just been apologized to. Null when the usual ones apply.
  function moodOptions(src, node) {
    const st = STATE.caseState.sourceStates[src.id], seen = STATE.caseState.nodesVisited[src.id];
    const n = src.nodes, sorry = { label: src.apology, goto: 'sorry' }, leave = label => ({ label: label, goto: '__exit__' });
    if (st.locked) return node === n.locked && st.cooled ? [sorry, leave('Not yet.')] : [leave('Step away.')];
    if (isRude(node) && st.mood < 0) return [sorry].concat(node.follow || [], leave('Leave it there.'));
    if (node === n.annoyed) {
      const worse = src.rudeSteps.find(s => !seen.includes(s)), push = worse && n[worse].label ? [{ label: n[worse].label, goto: worse }] : [];
      if (wanted) return [sorry].concat(push, leave('Never mind.'));
      return [sorry].concat(push, n.start.options.filter(o => !isRude(n[o.goto])), leave(src.bye || 'That’s all for now.'));
    }
    if (node === n.sorry && wanted) return [wanted].concat(n.start.options.filter(o => o.goto !== wanted.goto), leave(src.bye || 'That’s all for now.'));
    return null;
  }
  // One line under the words when somebody's feelings have changed.
  function moodNote(key, node, before) {
    const after = STATE.caseState.sourceStates[key], mood = moodOf(key), cast = castName(CASE.sources[key].who);
    const name = / (cell|hair)$/.test(cast) ? 'The ' + cast.toLowerCase() : cast;
    const say = (cls, text) => '<div class="mood-note ' + cls + '">' + escHtml(text) + '</div>';
    if (after.mood < before) {
      return mood === 'angry' ? say('angry', name + ' has stopped talking to you. Look into something else, then come back and apologize.') :
        mood === 'annoyed' ? say('annoyed', name + ' is annoyed, and won’t be doing you any favors.') : say('annoyed', name + ' noticed that.');
    }
    if (node.forgives) return say('calm', name + ' is speaking to you again.');
    return isMuddled(key, node) ? say('annoyed', 'Some of that didn’t translate. It may have been rude.') : '';
  }
  // An annoyed cell mumbles: some of its words stay in signs, like Zel'keth's failing translator in SSS. Never a
  // clue, a story moment, or the lines about the quarrel itself.
  const isMuddled = (key, node) => isTalk(key) && moodOf(key) === 'annoyed' && !!(IH_DATA.cast[CASE.sources[key].who] || {}).voice &&
    !isRude(node) && !['annoyed', 'locked', 'sorry', 'refuse', 'again', 'done'].some(n => CASE.sources[key].nodes[n] === node) &&
    !node.revealsClue && !node.givesTool && !node.glow && !node.setsFlag && !node.signal;
  // About a third of the longer words, always the same ones. Returns the places of their letters.
  function muddledLetters(chars) {
    const stuck = new Set();
    chars.join('').replace(/\S+/g, (word, at) => {
      const start = Array.from(chars.join('').slice(0, at)).length, letters = Array.from(word);
      if (letters.length > 3 && letters.reduce((n, c) => n + c.charCodeAt(0), start) % 3 === 0) letters.forEach((c, i) => stuck.add(start + i));
    });
    return stuck;
  }

  // requires: every rule listed must pass.
  //   clueFound: 'id' or ['id', 'id'] (all of them)     anyClueFound: ['id', 'id']
  //   nodeVisited: 'source.step' or a list of them     flagSet: 'flag'     moodIsNot: 'annoyed' (the current speaker)
  //   remembered: { name: value }    an answer kept from an earlier case; undefined means never given
  //   not: { ...rules }              passes when those rules do not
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
      nodeVisited: v => [].concat(v).every(step => { const [s, n] = step.split('.'); return (cs.nodesVisited[s] || []).includes(n); }),
      flagSet: hasFlag,
      remembered: v => Object.keys(v).every(name => STATE.remembered[name] === v[name]),
      moodIsNot: v => !activeSource || moodOf(activeSource) !== v,
      not: v => !meetsRequirements(v)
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
      if (node.moodShift) st.mood += node.moodShift;
      if (isRude(node) && moodOf(key) === 'angry') { st.locked = st.wasLocked = true; st.cooled = false; }
    }
    if (node.forgives) forgive(key);
    if (node.revealsClue && CASE.clueById[node.revealsClue] && !cs.cluesFound.includes(node.revealsClue)) {
      if (!cs.cluesFound.length) firstClueTeach = true;
      cs.cluesFound.push(node.revealsClue);
    }
    if (node.givesTool && !cs.tools.includes(node.givesTool)) {
      cs.tools.push(node.givesTool);
      showHint('New tool', '<b>' + escHtml(META.tools[node.givesTool].name) + '</b> is yours. It shows up wherever it works.');
    }
    if (node.countsAs) {
      const [s, n] = node.countsAs.split('.');
      if (!cs.nodesVisited[s].includes(n)) cs.nodesVisited[s].push(n);
    }
    if (node.locksSource !== undefined) st.locked = node.locksSource;
    if (node.setsFlag) setFlag(node.setsFlag);
    if (node.remember) Object.assign(STATE.remembered, node.remember);
    saveState();
  }

  const sourceDone = src => src.clueIds.length > 0 && src.clueIds.every(id => STATE.caseState.cluesFound.includes(id));

  // Where a talk opens: someone who shut you out stays `locked`, and someone you have met
  // greets you with `again`, or `done` when there is nothing new to ask.
  function openingNode(src) {
    const n = src.nodes;
    if (n.locked && STATE.caseState.sourceStates[src.id].locked) return 'locked';
    if (n.annoyed && moodOf(src.id) === 'annoyed') return 'annoyed';
    if (!STATE.caseState.nodesVisited[src.id].includes('start')) return 'start';
    if (n.done && n.start.options.every(o => isRude(n[o.goto]) || !meetsRequirements(o.requires) || explored(src, o.goto))) return 'done';
    return n.again ? 'again' : 'start';
  }

  function enterSource(key) {
    if (!canAct()) return;
    const src = CASE.sources[key];
    if (screen === 'INVESTIGATING' && !activeSource) notesScroll = infoArea.scrollTop;
    leavePanel();
    hideHint();
    cutsceneDone = null;
    wanted = null;
    // Looking into anything else gives the others time to calm down.
    Object.entries(STATE.caseState.sourceStates).forEach(([other, st]) => { if (other !== key && st.locked) st.cooled = true; });
    setScreen('DIALOGUE');
    activeSource = key;                 // mood rules look at the current speaker
    renderNode(key, openingNode(src));
  }

  // Play a source with everything else out of reach; onDone runs when it ends.
  function playCutscene(key, onDone) {
    leavePanel();
    setScreen('CUTSCENE');
    cutsceneDone = onDone;
    renderNode(key, 'start');
  }

  // A talk or cutscene has ended.
  function endDialogue() {
    const done = cutsceneDone;
    cutsceneDone = null;
    if (done) done(); else showFieldNotes();
  }

  // A choice is used up once everything it leads to has been heard, not just its first reply.
  function explored(src, nodeId, path) {
    const node = src.nodes[nodeId], been = path || [];
    if (!node || been.includes(nodeId)) return true;
    // In a cutscene the listed choices sit side by side or lead onward; they aren't under this one.
    const talk = src.type !== 'cutscene', under = node.follow || (talk && node.options) || (talk && node.next && [{ goto: node.next }]) || [];
    return STATE.caseState.nodesVisited[src.id].includes(nodeId) &&
      under.every(o => isRude(src.nodes[o.goto]) || !meetsRequirements(o.requires) || explored(src, o.goto, been.concat(nodeId)));
  }

  function nodeOptions(src, node) {
    const cross = src.type === 'conversation' && moodOptions(src, node);
    if (cross) return cross;
    const list = usualOptions(src, node);
    // While they are annoyed, an apology is always on offer.
    return isTalk(src.id) && moodOf(src.id) === 'annoyed' && node !== src.nodes.refuse && !node.next ? [{ label: src.apology, goto: 'sorry' }].concat(list) : list;
  }
  function usualOptions(src, node) {
    const start = src.nodes.start, talk = src.type !== 'cutscene';
    if (node.next) return node.auto ? [] : [{ label: node.exitLabel || 'Continue', goto: node.next }];
    if (node.exitLabel) return [{ label: node.exitLabel, goto: '__exit__' }];
    if (node.options && !(talk && node === start)) return node.options;
    const seen = STATE.caseState.nodesVisited[src.id], follow = node.follow || [];
    // After a follow-up question, only the start questions not asked yet stay on offer.
    const list = ((talk && start.options) || []).filter(o => !follow.length || !seen.includes(o.goto));
    return follow.concat(list.filter(o => src.nodes[o.goto] !== node)).concat(list.some(o => o.goto === '__exit__') ? [] :
      [{ label: src.bye || (src.type === 'conversation' ? 'That’s all for now.' : 'Step back.'), goto: '__exit__' }]);
  }

  function renderNode(key, nodeId) {
    const src = CASE.sources[key], node = src.nodes[nodeId];
    if (!node) { console.error('Case ' + CASE.id + ': no step "' + nodeId + '" in source "' + key + '"'); endDialogue(); return; }
    saveTextProgress();
    cancelAdvance();
    renderGen++;
    stopTalkAnim(); stopTypewriter(); hideTestEffect();
    if (nodeId !== 'start') hideHint();
    activeSource = key; activeNode = nodeId;
    typedAll = false; typedCount = 0;
    if (node.scene) {
      // This step has its own picture: hold the words until the move is over.
      const gen = renderGen, scale = node.scale === undefined ? null : node.scale;
      sceneBorrowed = true; moving = true;
      renderInfo(''); speakerBar.innerHTML = ''; headerFor = null;
      updateScene();
      if (scale !== null) setTimeout(() => { if (gen === renderGen) FX.scaleTo(scale, FX.MOVE_MS[node.move || 'cut']); }, node.windup ? node.windup.ms : 0);
      const go = () => FX.moveTo(node.scene, node.move || 'cut', Object.assign({ cue: node.cue }, spotOf(currentLocation())), () => {
        moving = false;
        if (gen !== renderGen) return;
        if (node.sceneFx) FX.setSceneFx(node.sceneFx);
        showNode(key, nodeId, src, node);
      });
      // Something happens in the old picture first, such as the machine starting up.
      if (node.windup && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        FX.cue(node.windup.cue);
        setTimeout(() => { if (gen === renderGen) go(); }, node.windup.ms);
      } else go();
    } else {
      if (node.cue) FX.cue(node.cue);
      if (node.sceneFx) { sceneBorrowed = true; FX.setSceneFx(node.sceneFx); }   // back to the location's own effects afterwards
      showNode(key, nodeId, src, node);
    }
  }

  function showNode(key, nodeId, src, node) {
    const lines = linesOf(src, node), pathKey = key + '.' + nodeId;
    const read = STATE.caseState.textProgress[pathKey];
    const before = STATE.caseState.sourceStates[key].mood;
    applyNodeEffects(key, nodeId, node);
    const feelings = isTalk(key) ? moodNote(key, node, before) : '', firstSlight = STATE.caseState.sourceStates[key].mood < before;
    showSpeaker(lines[0].who || src.who, src, key);
    updateScene();

    const clue = node.revealsClue && CASE.clueById[node.revealsClue];
    const options = nodeOptions(src, node).filter(o => meetsRequirements(o.requires));
    const after = (clue ? '<div class="clue-extract"><div class="clue-extract-label">Clue Card</div>' + escHtml(clue.text) + '</div>' : '') +
      feelings + optionsHtml(options, id => id !== '__exit__' && id !== 'sorry' && explored(src, id));
    renderInfo('<div class="dialogue-text ' + ({ terminal: 'terminal-text', tape: 'terminal-text tape-text' }[node.type || src.type] || 'info-body') + '" id="dialogue-text"></div>' +
      '<div id="dialogue-after" hidden>' + after + '</div>');
    updateActionButtons();
    if (node.fx) showTestEffect(node.fx);
    const picture = speakerBar.querySelector('.speaker-portrait');
    if (picture) { picture.classList.toggle('unlit', !!node.unlit); picture.classList.toggle('blinking', !!node.blink); picture.style.setProperty('--blinks', node.blink || 0); }

    const target = $('dialogue-text'), gen = renderGen;
    // A broken tape stays word-perfect up to the end of the `steady` phrase.
    const last = lines[lines.length - 1].text;
    const breakFrom = node.steady ? Array.from(last.slice(0, last.indexOf(node.steady) + node.steady.length)).length : 0;
    const done = () => {
      stopTalkAnim();
      if (node.cueAfter) FX.cue(node.cueAfter);
      if (node.sceneFxAfter) { sceneBorrowed = true; FX.setSceneFx(node.sceneFxAfter); }   // once the words are out
      if (node.glitch) startGlitch(target, last, node.glitch, breakFrom);
      $('dialogue-after').hidden = false;
      updateMore();
      focusFirstOption();
      STATE.caseState.textProgress[pathKey] = -1;
      saveState();
      if (node.auto) {
        advance = { left: node.auto, next: () => renderNode(key, node.next) };
        runAdvance();
      }
      if (node.teach) Teach.request(node.teach);
      if (firstSlight) Teach.request(META.teaches.manners);
      if (firstClueTeach) { firstClueTeach = false; Teach.request(META.teaches.firstClue); }
    };
    const speak = () => typeLines(target, lines, read, node.glow, who => {
      if (who) showSpeaker(who, src, key);
      if (who && !typedAll) startTalkAnim(ownerOf(who, src)); else stopTalkAnim();
    }, done, breakFrom, isMuddled(key, node));
    if (node.signal === 'slow' && !read) slowSignal(target, lines[0].text, (IH_DATA.cast[lines[0].who] || {}).light, speak);
    else if (entering) onEntered = () => { if (gen === renderGen) speak(); };      // no words while the screen is still black
    else speak();
  }

  // A choice is dimmed once it and everything under it has been seen.
  function optionsHtml(options, asked) {
    return '<div class="dialogue-options">' + options.map(o =>
      '<button class="dialogue-option' + (asked && asked(o.goto) ? ' asked' : '') + '" data-act="' + (o.goto === '__exit__' ? 'end-talk' : 'goto') +
      '" data-arg="' + escHtml(o.goto) + '">' + escHtml(o.label) + '</button>'
    ).join('') + '</div>';
  }

  // ── The scene: hotspots, tools and the path ─────────────────────
  // Where to zoom when you shrink from this location.
  const spotOf = loc => loc.enter || loc.deeper || {};
  // Whether the way in from here is open yet. A closed one is dimmed, and a click says why.
  const wayOpen = loc => loc.enter ? meetsRequirements(loc.enter.requires) && !neededOutside() : meetsRequirements(locationById(loc.deeper.to).requires);

  // You shrink once per case, so nothing the case can't do without may be left behind: the
  // needed clues and the tools that people out there hand you. Returns what Dot says about
  // the first one still missing, or '' when you're ready to go in.
  const outsideSources = () => Object.values(CASE.sources).filter(s => locationById(s.locationId) && locationById(s.locationId).outside);
  function neededOutside() {
    const cs = STATE.caseState, list = outsideSources();
    const clue = CASE.requiredClues.find(id => !cs.cluesFound.includes(id) && list.some(s => s.clueIds.includes(id)));
    if (clue) return CASE.clueById[clue].nudge;
    const tool = list.flatMap(s => Object.values(s.nodes)).map(n => n.givesTool).find(t => t && !cs.tools.includes(t));
    return tool ? toolOf(tool).nudge : '';
  }
  // Dimmed while the way in is shut, plain once it opens, gold once every clue out here is found.
  const wayClass = loc => !wayOpen(loc) ? ' not-yet' : loc.enter && !extrasOutside() ? ' ready' : '';
  // Is there any clue still to find? Ones skipped outside don't count once you can't go back.
  const cluesLeft = () => Object.values(CASE.sources).some(s => (currentLocation().outside || !outsideSources().includes(s) || !!neededOutside()) && s.clueIds.some(id => !STATE.caseState.cluesFound.includes(id)));
  const extrasOutside = () => outsideSources().some(s => s.clueIds.some(id => !STATE.caseState.cluesFound.includes(id)));

  function updateScene() {
    if (!CASE) return;
    const loc = currentLocation(), live = canAct() && screen !== 'MAP' && !sceneBorrowed, parent = loc.parent && locationById(loc.parent);
    const outside = CASE.locations.find(l => l.outside), at = activeSource && CASE.sources[activeSource];
    const elsewhere = at && ((at.nodes[activeNode] || {}).place || at.place);
    if (ROUTE.isOpen()) $('location-path').textContent = 'On the road';
    else if (elsewhere) $('location-path').textContent = elsewhere;
    else $('location-path').innerHTML = [loc.outside ? null : outside, parent, loc].filter(Boolean)
      .map((l, i, all) => i < all.length - 1 ? '<span>' + escHtml(l.label) + ' › </span>' : escHtml(l.label)).join('');
    mapBtn.classList.toggle('off', !!loc.outside || !canUseMap());
    mapBtn.textContent = screen === 'MAP' ? 'Close map' : 'Map';
    const spot = loc.enter || loc.deeper;
    $('scene-spots').innerHTML = live && spot ? '<button class="scene-spot' + wayClass(loc) + '" data-act="' + (loc.enter ? 'enter' : 'location') + '" data-arg="' + escHtml(spot.to) +
      '" style="left:' + spot.x + '%;top:' + spot.y + '%"><span>' + escHtml(spot.label) + '</span></button>' : '';
    $('tool-tray').innerHTML = live ? toolTray(loc) : '';
  }

  const toolSources = loc => Object.values(CASE.sources).filter(s => s.tool && s.locationId === loc.id);
  const visited = s => STATE.caseState.nodesVisited[s.id].length > 0;
  function testDone(s) {
    if (s.clueIds.length) return sourceDone(s);
    const seen = STATE.caseState.nodesVisited[s.id];
    return s.resultStep ? seen.includes(s.resultStep) : seen.some(id => s.nodes[id].fx);
  }
  function toolTray(loc) {
    const list = toolSources(loc);
    if (!list.length) return '';
    return list.map(s => {
      const owned = STATE.caseState.tools.includes(s.tool);
      return '<button class="tool-btn' + (owned ? '' : ' not-yet') + '" data-act="tool" data-arg="' + escHtml(s.id) + '">' +
        (META.tools[s.tool].icon ? '<img src="' + escHtml(META.tools[s.tool].icon) + '" alt="">' : '') +
        '<span>' + escHtml(META.tools[s.tool].name) + '</span>' + (testDone(s) ? '<span class="check" aria-label="Completed">✓</span>' : visited(s) ? '<span aria-label="Examined">•</span>' : '') + '</button>';
    }).join('');
  }
  function useTool(key) {
    if (!canAct()) return;
    const src = CASE.sources[key], tool = toolOf(src.tool);
    if (!STATE.caseState.tools.includes(src.tool)) { showHint(escHtml(tool.name), escHtml(tool.locked)); return; }
    enterSource(key);
  }
  // A test shows its own picture of the result, a gauge, a compass or a counter (any can go over a picture), or else a color wash, and a line saying what happens.
  function showTestEffect(fx) {
    hideTestEffect();
    const el = $('scene-test'), key = fx.live || FX.liveKey(fx.picture), moves = FX.hasLive(key), dial = fx.gauge !== undefined || fx.needle !== undefined;
    el.style.setProperty('--fx', fx.color);
    el.innerHTML = (fx.picture ? '<img src="' + escHtml(fx.picture) + '" alt="">' : !dial && fx.count === undefined && !fx.live && fx.wash !== false ? '<i></i>' : '') +
      (moves ? '<canvas class="live" width="240" height="266"></canvas>' : '') +
      (dial ? '<canvas width="36" height="36"></canvas>' : fx.count !== undefined ? '<div class="counter"></div>' : '') + '<b' + (fx.labelHigh ? ' class="high"' : '') + '>' + escHtml(fx.label) + '</b>';
    if (fx.rise) ['--rise-from', '--rise-to'].forEach((v, i) => el.firstChild.style.setProperty(v, fx.rise[i] + '%'));
    if (fx.across) { el.firstChild.className = 'across'; el.firstChild.style.setProperty(fx.across === 'right' ? '--right-from' : '--left-from', '100%'); }
    el.classList.add('on');
    if (moves) resultLive = FX.playResult(el.querySelector('canvas.live'), fx.picture, fx.live, fx.live ? 0 : 1600);
    if (fx.gauge !== undefined) FX.swingGauge(el.querySelector('canvas:not(.live)'), fx.gauge, fx.gaugeFrom, fx.gaugeEnd);
    if (fx.needle !== undefined) FX.swingNeedle(el.querySelector('canvas:not(.live)'), fx.needle);
    if (fx.count !== undefined) FX.runCounter(el.querySelector('.counter'), fx.count);
  }
  let resultLive = null;
  function hideTestEffect() { $('scene-test').classList.remove('on'); if (resultLive) resultLive.stop(); resultLive = null; $('scene-test').querySelectorAll('canvas.live').forEach(c => c.remove()); }

  // ── Action buttons ──────────────────────────────────────────────
  function updateActionButtons() {
    const cs = STATE.caseState, loc = currentLocation();
    const extra = (act, arg, icon, label, cls = '') => '<button class="action-btn' + cls + '" data-act="' + act + '" data-arg="' + escHtml(arg) + '"><span>' + icon + '</span> ' + escHtml(label) + '</button>';
    actionGrid.innerHTML = Object.values(CASE.sources).filter(s => s.locationId === loc.id && !s.tool && meetsRequirements(s.requires)).map(s => {
      const status = cs.sourceStates[s.id].locked ? 'locked' : sourceDone(s) ? 'found' : visited(s) ? 'visited' : '';
      const mark = status === 'found' ? '<span class="check">✓</span>' : status === 'visited' ? '<span class="check visited-icon">•</span>' :
        status === 'locked' ? '<span class="check locked-icon">✕</span>' : '';
      return '<button class="action-btn ' + status + '" data-act="source" data-arg="' + escHtml(s.id) + '">' + iconHtml(s) + ' ' + escHtml(s.label) + mark + '</button>';
    }).join('') +
      (loc.enter ? extra('enter', loc.enter.to, '▼', loc.enter.button, wayClass(loc)) : '') +
      (loc.deeper ? extra('location', loc.deeper.to, '▼', loc.deeper.button, wayClass(loc)) : '') +
      (loc.parent ? extra('location', loc.parent, '▲', 'Back out') : '');
    drawSheets(actionGrid);
    // Same three looks as the way in: dimmed until there are enough cards to fill the gaps, gold once
    // every clue is found. Dimmed, it still opens the board.
    diagnoseBtn.textContent = curing() ? 'Choose the cure' : 'Build the diagnosis';
    diagnoseBtn.classList.toggle('not-yet', STATE.caseState.cluesFound.length < CASE.chain.slots.length);
    diagnoseBtn.classList.toggle('ready', curing() || (allRequiredFound() && !cluesLeft()));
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
  const dotSays = text => showHint('Dot', escHtml(text));

  // ── Moving around ───────────────────────────────────────────────
  // Something may still have to happen before you leave a place. Runs `go` afterwards.
  function guardDue() {
    const g = currentLocation().leaveGuard;
    return g && !hasFlag(g.unlessFlag) && meetsRequirements(g.requires) ? g : null;
  }
  function beforeLeaving(go) {
    const g = guardDue();
    if (!g) { go(); return; }
    if (g.note) showHint('Wait', escHtml(g.note));
    playCutscene(CASE.sources[g.source] ? g.source : 'cut_' + g.source, go);
  }

  // Going back to normal size waits for the diagnosis, unless something needed is still out there.
  const stayInside = loc => !!loc.outside && !neededOutside();

  function goToLocation(id) {
    // Once the diagnosis board is open, the player stays where they are.
    if (!canAct() || id === STATE.currentLocation) return;
    const loc = locationById(id);
    if (stayInside(loc)) { dotSays(curing() ? 'We know what’s wrong. Choose the cure and I’ll bring you back up.' : 'You’re staying small until we know what’s wrong. Build the diagnosis and I’ll bring you back up.'); return; }
    if (!meetsRequirements(loc.requires)) { dotSays(loc.lockHint || 'You need to find out more before this opens.'); return; }
    beforeLeaving(() => {
      const from = currentLocation();
      const mode = from.outside || loc.parent === from.id ? 'shrink' : loc.outside || from.parent === loc.id ? 'grow' : 'wobble';
      travel(loc, mode);
    });
  }

  function enterPlant() {
    if (!canAct()) return;
    const e = currentLocation().enter;
    if (!meetsRequirements(e.requires)) { dotSays(e.warn); return; }
    const needed = neededOutside();
    if (needed) { dotSays(needed); return; }
    if (extrasOutside() && !hasFlag('last_look')) {
      setFlag('last_look');
      dotSays('Once you’re small, you stay small until it’s solved. Have a last look around if you like, or press it again.');
      return;
    }
    const go = () => travel(locationById(e.to), 'shrink');
    hideHint();
    if (e.cutscene && !hasFlag('entered_once')) playCutscene('cut_' + e.cutscene, () => { setFlag('entered_once'); go(); });
    else go();
  }

  // Quick, like fast travel: the picture and the scale strip move together, then you're there.
  function travel(loc, mode) {
    const from = currentLocation(), height = l => ((l.map || (l.parent && locationById(l.parent).map) || {}).pin || [0, 0])[1];
    hideHint();
    moving = true;                       // set first, so leavePanel keeps the picture on screen
    leavePanel();
    STATE.currentLocation = loc.id;
    saveState();
    setScreen('INVESTIGATING');
    renderNotes(); updateActionButtons();
    FX.scaleTo(loc.scale, FX.MOVE_MS[mode]);
    FX.moveTo(loc.scene, mode, Object.assign({ up: height(loc) < height(from) }, mode === 'shrink' ? spotOf(from) : spotOf(loc)), () => {
      moving = false;
      showLocation();
      arriveAt(loc);
    });
  }

  // The first visit to some places starts with a short scene.
  function arriveAt(loc) {
    if (!STATE.caseState.placesSeen.includes(loc.id)) { STATE.caseState.placesSeen.push(loc.id); saveState(); }
    if (loc.arrive && !hasFlag('arrived_' + loc.id)) {
      playCutscene('cut_' + loc.arrive, () => { setFlag('arrived_' + loc.id); showFieldNotes(); });
    } else showFieldNotes();
  }

  function showLocation() {
    const loc = currentLocation();
    sceneBorrowed = false;
    $('location-name').textContent = CASE.name;
    $('location-subtitle').textContent = loc.subtitle || CASE.subtitle || loc.label;
    sceneWrap.style.background = CASE.backdrop || '';
    FX.showLocation(loc);
    FX.scaleTo(loc.scale);
  }

  // ── Plant map ───────────────────────────────────────────────────
  let mapPick = null, mapFromBoard = false;     // closing the map goes back to the board if it was open
  const canUseMap = () => canAct() || (screen === 'DIAGNOSING' && !moving);

  function toggleMap() {
    if (screen === 'MAP') { closeMap(); return; }
    if (!canUseMap()) return;
    if (currentLocation().outside) { showHint('Locked', '🔒 The map only works once you’re inside the plant.'); return; }
    mapFromBoard = screen === 'DIAGNOSING';
    leavePanel();
    mapPick = pickedCard = null;
    setScreen('MAP');
    renderNotes();
    drawMap();
  }
  function closeMap() { mapPick = null; if (mapFromBoard) showBoard(); else showFieldNotes(); }
  function pickArea(id) {
    mapPick = mapPick === id ? null : id;
    drawMap();
    if (byKeyboard) { const el = mapView.querySelector('[data-arg="' + id + '"]'); if (el) el.focus(); }
  }

  function drawMap() {
    const here = currentLocation(), home = here.parent ? locationById(here.parent) : here;
    const area = (loc, inner) => '<g class="map-area' + (mapPick === loc.id ? ' on' : '') + '" data-act="area" data-arg="' + escHtml(loc.id) +
      '" tabindex="0" role="button" aria-label="' + escHtml(loc.label) + '">' + inner + '</g>';
    const shapes = paths => paths.map(d => '<path class="shape" d="' + d + '"/>').join('');
    let svg = '';
    const picture = (src, cls) => '<image' + (cls ? ' class="' + cls + '"' : '') + ' href="' + escHtml(src) + '" width="476" height="556"/>';
    if (CASE.mapImage) svg += picture(CASE.mapImage);
    else for (let i = 0; i < 560; i += 28) svg += '<path d="M' + i + ' 0V556M0 ' + i + 'H476" stroke="#123846" fill="none"/>';
    svg += '<text class="map-title" x="14" y="26">' + escHtml(CASE.mapLabel) + (CASE.mapImage ? '' : ' (placeholder)') + '</text>';
    if (CASE.mapSoil) svg += '<path d="' + CASE.mapSoil + '" stroke="#59d9ff" stroke-dasharray="6 6"/>';
    CASE.locations.filter(l => l.map).forEach(loc => {
      const m = loc.map;
      if (m.box) {
        const [x, y, w, h] = m.box;
        svg += area(loc, '<rect class="shape" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '"/><text x="' + (x + w / 2) + '" y="' + (y + 24) + '" text-anchor="middle">' + escHtml(loc.label) + '</text>');
        return;
      }
      const [x, y] = m.label;
      svg += area(loc, (m.lit ? picture(m.lit, 'lit') + '<g class="hit">' + shapes(m.paths) + '</g>' : shapes(m.paths)) + '<polyline points="' + m.line + '"/><text x="' + x + '" y="' + y + '">' + escHtml(loc.label) + '</text>');
      // Deeper places are listed under their area once you have been there.
      CASE.locations.filter(l => l.parent === loc.id && STATE.caseState.placesSeen.includes(l.id)).forEach((sub, i) => {
        svg += area(sub, '<rect x="' + x + '" y="' + (y + 6 + i * 28) + '" width="140" height="28" fill="transparent"/><text class="sub" x="' + x + '" y="' + (y + 27 + i * 28) + '">└ ' + escHtml(sub.label) + '</text>');
      });
    });
    const [px, py] = home.map.pin;
    svg += '<g class="map-you"><path d="M' + px + ' ' + py + 'l-10 -18h20z" fill="#f3c969"/><rect x="' + (px - 57) + '" y="' + (py - 42) + '" width="114" height="24" fill="#f3c969"/>' +
      '<text x="' + px + '" y="' + (py - 24) + '" text-anchor="middle">You are here</text></g>';
    mapView.innerHTML = '<svg viewBox="0 0 476 556">' + svg + '</svg>';

    const loc = mapPick && locationById(mapPick);
    areaInfo.classList.toggle('open', !!loc);
    areaInfo.innerHTML = loc
      ? '<div class="info-header">' + escHtml(loc.label) + '</div><button id="area-close" data-act="area" data-arg="' + escHtml(loc.id) + '" aria-label="Close">x</button>' +
        '<p>' + escHtml(loc.info) + '</p>' + (loc.id === here.id ? '<p class="here">You are here.</p>'
          : '<button class="retro-btn accent' + (stayInside(loc) ? ' not-yet' : '') + '" data-act="location" data-arg="' + escHtml(loc.id) + '">Travel →</button>')
      : 'Click a place on the map to see what it is.';
  }

  // ── Field Notes ─────────────────────────────────────────────────
  function beginInvestigation() {
    showLocation();
    showFieldNotes();
    setTimeout(() => { if (screen === 'INVESTIGATING') Teach.request(META.teaches.start); }, 700);
  }

  let notesScroll = 0;
  function showFieldNotes() {
    leavePanel();
    cutsceneDone = null;
    if (sceneBorrowed) showLocation();
    const due = guardDue();
    if (due && due.atOnce) { beforeLeaving(showFieldNotes); return; }
    setScreen('INVESTIGATING');
    renderNotes();
    updateActionButtons();
    if (!currentLocation().outside) Teach.request(META.teaches.map);
    if (toolSources(currentLocation()).length) Teach.request(META.teaches.tools);
    if (infoArea.querySelector('.comms-btn:not(.used)')) Teach.request(META.teaches.hintCall);
    Teach.flushPending();
  }

  function renderNotes() {
    const cs = STATE.caseState, hintReady = CASE.hints && cs.cluesFound.length > 0;
    let html = '<div class="info-header cyan">' +
      (hintReady && screen !== 'MAP' ? '<button class="comms-btn' + (cs.hintUsed ? ' used" disabled' : '"') + ' data-act="hint">' + META.handler.icon + ' ' + escHtml(META.handler.callLabel) + '</button>' : '') +
      FIELD_NOTES_ICON + ' Field Notes</div>';
    if (!cs.cluesFound.length) html += '<div class="info-body"><p>No clues yet. Start investigating!</p></div>';
    cs.cluesFound.slice().reverse().forEach(id => {
      const clue = CASE.clueById[id];
      if (!clue) return;
      html += '<div class="field-note"><span class="field-note-icon">' + iconHtml(CASE.sources[CASE.clueSource[id]] || {}) + '</span>' +
        '<span class="field-note-text">' + clueHtml(clue) + '</span></div>';
    });
    if (cs.hintText) html += '<div class="field-note hint-note"><span class="field-note-icon">' + META.handler.icon + '</span>' +
      '<span class="field-note-text"><b>' + escHtml(castName(META.handler.who)) + ':</b> ' + escHtml(cs.hintText) + '</span></div>';
    renderInfo(html);
    infoArea.scrollTop = notesScroll;
    drawSheets(infoArea);
  }
  const clueHtml = clue => escHtml(clue.text) +
    (clue.extra && meetsRequirements(clue.extra.requires) ? '<span class="field-note-extra">' + escHtml(clue.extra.text) + '</span>' : '');

  // One hint per case, matched to how much the player has found, and one more for choosing the cure.
  function callForHint() {
    if (moving || screen !== 'INVESTIGATING' || modal) return;
    const cs = STATE.caseState;
    if (cs.hintUsed) return;
    const need = CASE.requiredClues.length, have = CASE.requiredClues.filter(id => cs.cluesFound.includes(id)).length;
    cs.hintUsed = true;
    cs.hintText = curing() ? CASE.cure.hint : have >= need ? CASE.hints.full : have >= Math.ceil(need / 2) ? CASE.hints.mid : CASE.hints.low;
    saveState();
    leavePanel();
    const who = META.handler.who;
    showSpeaker(who, {}, null);
    renderInfo('<div class="info-body dialogue-text" id="dialogue-text"></div><div id="dialogue-after" hidden>' +
      optionsHtml([{ label: 'Back to Field Notes', goto: '__exit__' }]) + '</div>');
    startTalkAnim(ownerOf(who, {}));
    typeLines($('dialogue-text'), [{ who: who, text: cs.hintText }], 0, null, () => {}, () => { stopTalkAnim(); $('dialogue-after').hidden = false; updateMore(); focusFirstOption(); });
  }

  // ── Diagnosis board ─────────────────────────────────────────────
  // Clue cards on the right go into the gaps on the left, by dragging, or by picking a
  // card and then a gap. Right cards stay put after a wrong answer; the others slide back.
  let pickedCard = null, boardReply = null;

  function clickDiagnose() {
    if (!canAct()) return;
    beforeLeaving(() => { boardReply = null; showBoard(); Teach.request(META.teaches.board); });
  }

  // Some cases have a second board once the diagnosis is right: choosing the cure. It works the same way, with
  // treatments in place of clues. Everything below asks boardNow() which of the two is up.
  const curing = () => !!CASE.cure && STATE.caseState.causeFound;
  function boardNow() {
    const cs = STATE.caseState;
    return curing() ? { part: CASE.cure, cards: CASE.cure.cards, placed: cs.cureSlots, locked: cs.cureLocked, missed: cs.cureMissed } :
      { part: CASE.chain, cards: cs.cluesFound.map(id => CASE.clueById[id]).filter(Boolean), placed: cs.slots, locked: cs.slotsLocked, missed: cs.slotsMissed };
  }
  const cardById = id => curing() ? CASE.cure.cards.find(c => c.id === id) : CASE.clueById[id];

  function showBoard() {
    if (screen !== 'DIAGNOSING') { leavePanel(); setScreen('DIAGNOSING'); }
    const cs = STATE.caseState, b = boardNow(), cure = curing(), scroll = infoArea.querySelector('.clue-card') ? infoArea.scrollTop : 0;
    board.classList.toggle('placing', !!pickedCard);
    board.classList.toggle('board-cure', cure);
    board.classList.toggle('board-four', b.part.slots.length > 3);
    // While choosing the cure, the finished diagnosis stays in view.
    $('board-slots').innerHTML = (cure ? '<div class="slot-label">Your diagnosis</div><div class="board-solved">' + cs.slots.map(id => '<p>✓ ' + escHtml(CASE.clueById[id].text) + '</p>').join('') + '</div>' : '') +
      b.part.slots.map((s, i) => {
        const id = b.placed[i], locked = b.locked.includes(i);
        return '<div class="slot-label">' + escHtml(s.label) + '</div>' +
          '<button class="slot' + (locked ? ' locked' : id ? ' filled' : '') + '" data-act="slot" data-arg="' + i + '"' + (id && !locked ? ' data-card="' + escHtml(id) + '"' : '') + '>' +
          (id ? (locked ? '✓ ' : '') + escHtml(cardById(id).text) : cure ? 'Put a treatment here' : 'Put a clue card here') + '</button>';
      }).join('<div class="slot-arrow">▼</div>');
    const wrong = boardReply && boardReply.wrong;
    $('board-dot').className = wrong ? 'wrong' : boardReply && boardReply.right ? 'right' : '';
    const cost = !wrong ? '' : cure ? (boardReply.lost ? 'No bonus for that one' : '') : boardReply.lost ? '−' + boardReply.lost + ' points' : 'No more points lost';
    $('board-dot').innerHTML = portraitHtml(ownerOf(META.handler.who, {})) + '<p>' + escHtml(boardReply ? boardReply.text : b.part.intro) +
      (cost ? ' <span class="score-penalty' + (boardReply.lost && !cure ? '' : ' none') + '">' + cost + '</span>' : '') + '</p>';
    drawSheets($('board-dot'));

    const missing = cure ? [] : CASE.requiredClues.filter(id => !cs.cluesFound.includes(id)), full = b.part.slots.every((s, i) => b.placed[i]);
    renderInfo('<button class="back-link" data-act="notes">← ' + FIELD_NOTES_ICON + ' Field Notes</button>' +
      '<div class="info-header cyan">' + (cure ? 'Treatments' : 'Clue cards') + '</div>' +
      b.cards.filter(c => !b.placed.includes(c.id)).map(c =>
        '<button class="clue-card' + (pickedCard === c.id ? ' picked' : '') + '" data-act="card" data-arg="' + escHtml(c.id) + '" data-card="' + escHtml(c.id) + '">' + (cure ? escHtml(c.text) : clueHtml(c)) + '</button>').join('') +
      missing.map(id => '<button class="clue-card unknown" data-act="unknown" data-arg="' + escHtml(id) + '"><b>?</b>Not found yet</button>').join('') +
      '<div class="board-foot"><span class="board-need">' + (full ? '' : 'Fill ' + ['', 'the', 'both', 'all three', 'all four'][b.part.slots.length] + ' gaps') + '</span>' +
      '<button id="submit-btn" class="retro-btn accent' + (!full ? ' disabled" disabled' : '"') + ' data-act="submit">Submit</button></div>');
    infoArea.classList.remove('fade-in');
    infoArea.scrollTop = scroll;
  }

  function pickCard(id) { pickedCard = pickedCard === id ? null : id; showBoard(); }
  function placeCard(id, i) {
    const b = boardNow();
    if (b.locked.includes(i)) return;
    const from = b.placed.indexOf(id);
    if (from >= 0) b.placed[from] = null;
    b.placed[i] = id;
    pickedCard = null;
    saveState();
    showBoard();
  }
  function clickSlot(arg) {
    const i = +arg;
    if (pickedCard) placeCard(pickedCard, i);
    else if (boardNow().placed[i]) removeCard(i);
  }
  function removeCard(i) {
    const b = boardNow();
    if (b.locked.includes(i)) return;
    b.placed[i] = null;
    saveState();
    showBoard();
  }
  function askAboutUnknown(id) {
    boardReply = { text: CASE.clueById[id].nudge || 'Something you haven’t found yet.' };
    showBoard();
  }

  const MISS_COST = 20;         // points lost the first time a gap is wrong
  const CURE_POINTS = 15;       // points for each gap of the cure that is right first time

  // A reply to a wrong card is one line, or a list where the first entry whose `requires` pass is used,
  // so Dot only points at evidence the player has already seen.
  const replyText = reply => Array.isArray(reply) ? reply.find(r => !r.requires || meetsRequirements(r.requires)).text : reply;

  function submitBoard() {
    const b = boardNow(), slots = b.part.slots;
    if (!slots.every((s, i) => b.placed[i])) return;
    const bad = slots.map((s, i) => i).filter(i => !slots[i].accept.includes(b.placed[i]));
    slots.forEach((s, i) => { if (!bad.includes(i) && !b.locked.includes(i)) b.locked.push(i); });
    pickedCard = null;
    if (!bad.length) {
      if (CASE.cure && !curing()) startCure(); else solveCase();
      return;
    }
    // Dot answers the first wrong card that has its own reply, then a right set in the wrong order.
    const own = bad.find(i => (slots[i].wrong || {})[b.placed[i]]);
    const allBelong = slots.every(s => s.accept.some(id => b.placed.includes(id)));
    const newlyMissed = bad.filter(i => !b.missed.includes(i));
    b.missed.push(...newlyMissed);
    boardReply = { wrong: true, lost: newlyMissed.length * MISS_COST, text: allBelong && curing() ? b.part.wrongOrder : own !== undefined ? replyText(slots[own].wrong[b.placed[own]]) : allBelong ? b.part.wrongOrder : slots[bad[0]].otherwise };
    STATE.caseState.wrongGuesses++;
    bad.forEach(i => { b.placed[i] = null; });
    saveState();
    showBoard();
    shake();
  }
  // The diagnosis is right. Dot can be called once more, for the cure.
  function startCure() {
    Object.assign(STATE.caseState, { causeFound: true, hintUsed: false, hintText: '' });
    boardReply = { right: true, text: CASE.cure.intro };
    saveState();
    updateActionButtons();
    showBoard();
    Teach.request(META.teaches.cure);
  }

  // Dragging. A press that doesn't move is an ordinary click.
  let drag = null, justDragged = false;
  function dragPoint(e) {       // the game is scaled to the window; convert to its own space
    const g = game.getBoundingClientRect(), s = g.width / game.offsetWidth || 1;
    return { x: (e.clientX - g.left) / s, y: (e.clientY - g.top) / s };
  }
  function slotAt(e) {
    const el = document.elementFromPoint(e.clientX, e.clientY), slot = el && el.closest('.slot');
    return slot && !slot.classList.contains('locked') ? slot : null;
  }
  function endDrag() {
    if (!drag) return;
    if (drag.ghost) drag.ghost.remove();
    drag.el.classList.remove('dragging');
    board.querySelectorAll('.slot.over').forEach(s => s.classList.remove('over'));
    drag = null;
  }
  game.addEventListener('pointerdown', e => {
    const el = e.target.closest('[data-card]');
    if (screen !== 'DIAGNOSING' || !el || e.button) return;
    drag = { el: el, id: el.dataset.card, x: e.clientX, y: e.clientY, ghost: null, pointer: e.pointerId };
  });
  document.addEventListener('pointermove', e => {
    if (!drag || e.pointerId !== drag.pointer) return;
    if (!drag.ghost) {
      if (Math.hypot(e.clientX - drag.x, e.clientY - drag.y) < 7) return;
      drag.ghost = document.createElement('div');
      drag.ghost.className = 'clue-card drag-ghost';
      drag.ghost.textContent = cardById(drag.id).text;
      game.appendChild(drag.ghost);
      drag.el.classList.add('dragging');
    }
    const p = dragPoint(e), over = slotAt(e);
    drag.ghost.style.left = p.x + 'px'; drag.ghost.style.top = p.y + 'px';
    board.querySelectorAll('.slot').forEach(s => s.classList.toggle('over', s === over));
  });
  document.addEventListener('pointerup', e => {
    if (!drag || e.pointerId !== drag.pointer) return;
    const d = drag, slot = d.ghost && slotAt(e);
    endDrag();
    if (!d.ghost) return;
    justDragged = true; setTimeout(() => { justDragged = false; }, 0);
    if (slot) placeCard(d.id, +slot.dataset.arg);
    else if (d.el.classList.contains('slot')) removeCard(+d.el.dataset.arg);
  });
  document.addEventListener('pointercancel', endDrag);

  // ── Solving, scoring and moving on ──────────────────────────────
  const CLUE_POINTS = 25, EXTRA_POINTS = 5, CALM_POINTS = 10;
  // Each line of the score as [what for, points], shown on the solved screen.
  function scoreLines() {
    const cs = STATE.caseState, missed = cs.slotsMissed.length, cured = cs.cureLocked.filter(i => !cs.cureMissed.includes(i)).length;
    const found = list => list.filter(c => cs.cluesFound.includes(c.id)).length;
    const needed = CASE.clues.filter(c => !c.bonus), extras = CASE.clues.filter(c => c.bonus);
    const people = Object.keys(CASE.sources).filter(k => CASE.sources[k].type === 'conversation');
    const calm = people.every(k => !['annoyed', 'angry'].includes(moodOf(k)));
    const thrownOut = people.some(k => cs.sourceStates[k].wasLocked);      // an apology doesn't win these points back
    return [
      ['Case solved', 100],
      missed && ['Gaps you got wrong: ' + missed, -missed * MISS_COST],
      CASE.cure && ['Cure, right first time: ' + cured + ' of ' + CASE.cure.slots.length, cured * CURE_POINTS],
      ['Main clues: ' + found(needed) + ' of ' + needed.length, found(needed) === needed.length ? CLUE_POINTS : 0],
      extras.length && ['Extra clues: ' + found(extras) + ' of ' + extras.length, found(extras) * EXTRA_POINTS],
      thrownOut ? ['Somebody stopped talking to you', 0] : [calm ? 'Nobody left annoyed' : 'Somebody left annoyed', calm ? CALM_POINTS : 0],
    ].filter(Boolean);
  }
  const bestPossible = c => 100 + CLUE_POINTS + CALM_POINTS + (c.cure ? CURE_POINTS * c.cure.slots.length : 0) + EXTRA_POINTS * c.clues.filter(x => x.bonus).length;
  const caseScore = () => scoreLines().reduce((sum, line) => sum + line[1], 0);

  function solveCase() {
    const cs = STATE.caseState, score = caseScore();
    cs.diagnosed = true;
    // Replaying a case replaces its old score.
    const old = STATE.results.find(r => r.caseId === CASE.id);
    if (old) { STATE.totalScore -= old.score; STATE.results.splice(STATE.results.indexOf(old), 1); }
    STATE.results.push({ caseId: CASE.id, score: score, wrongGuesses: cs.wrongGuesses, lines: scoreLines() });
    STATE.totalScore += score;
    saveState();
    playEnding();
  }
  function playEnding() {
    STATE.currentLocation = CASE.locations.find(l => l.outside).id;
    $('location-subtitle').textContent = currentLocation().label;
    saveState();
    if (!CASE.ending || hasFlag('ending_seen')) {
      // Back from a reload: the plant as the ending left it, not as it was.
      const last = CASE.ending && Object.values(CASE.cutscenes[CASE.ending].nodes).filter(n => n.scene).pop();
      if (last) FX.showLocation({ scene: last.scene });
      showSolved();
      return;
    }
    const first = CASE.beforeEnding;
    if (first && !hasFlag(first.unlessFlag)) { playCutscene('cut_' + first.cutscene, playEnding); return; }
    playCutscene('cut_' + CASE.ending, () => { setFlag('ending_seen'); showSolved(); });
  }

  // A case promotes the player only the first time it is completed.
  const willRankUp = () => CASE.ranksUp !== false && !STATE.completed.includes(CASE.id) && STATE.rank < META.ranks.length - 1;

  function showSolved() {
    const ex = CASE.explanation;
    sceneBorrowed = false;               // keep the ending's last picture up
    leavePanel();
    setScreen('SOLVED');
    renderInfo(
      '<div class="info-header green">✓ Case Solved!</div>' +
      '<div class="score-line"><b id="tally">0</b> of ' + bestPossible(CASE) + ' points<span>Total ' + STATE.totalScore + '</span></div>' +
      '<div class="score-lines">' + scoreLines().map(([label, points]) => '<div' + (points ? '' : ' class="none"') + '><span>' + escHtml(label) + '</span><b>' +
        (points > 0 ? '+' : points < 0 ? '−' : '') + Math.abs(points) + '</b></div>').join('') + '</div>' +
      '<div class="info-body"><p class="explanation-title">' + escHtml(ex.title) + '</p><p>' + paragraphs(ex.body) + '</p></div>' +
      (ex.funFact ? '<div class="fun-fact-box"><div class="fun-fact-label">✨ Fun Fact</div>' + escHtml(ex.funFact) + '</div>' : '') +
      '<button class="retro-btn green" data-act="complete">Continue →</button>');
    tallyScore();
  }

  // The score adds up one line at a time. A click or a key finishes it at once, and players
  // who turn motion off see it finished.
  const TALLY_MS = 600;
  let finishTally = null;
  function tallyScore() {
    const rows = Array.from(infoArea.querySelectorAll('.score-lines div')), points = scoreLines().map(l => l[1]), gen = renderGen;
    let sum = 0, i = 0, timer = null;
    const step = () => {
      if (gen !== renderGen || !$('tally')) { finishTally = null; return; }
      rows[i].classList.add('in');
      sum += points[i];
      $('tally').textContent = sum;
      if (++i < rows.length) timer = setTimeout(step, TALLY_MS); else finishTally = null;
    };
    finishTally = () => { while (finishTally) { clearTimeout(timer); step(); } clearTimeout(timer); };
    timer = setTimeout(step, TALLY_MS);
    if (calm()) finishTally();
  }
  const calm = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function finishCase() {
    const epilogue = () => { if (CASE.epilogue) playCutscene('cut_' + CASE.epilogue, completeCase); else completeCase(); };
    if (CASE.homeFirst) driveHome(CASE.cutscenes[CASE.epilogue].nodes.start.scene, epilogue); else epilogue();
  }
  function completeCase() {
    sceneBorrowed = false;
    const up = willRankUp();          // read before the case is marked complete
    if (!STATE.completed.includes(CASE.id)) STATE.completed.push(CASE.id);
    if (up) STATE.rank++;
    saveState();
    if (up) showRankUp(); else goToNextCase();
  }

  // ── The road between cases ──────────────────────────────────────
  // The scene side becomes the van's delivery map (js/route.js) and the next case's `drive`
  // cutscene plays on the right while the van is moving. Stop 0 is the Bureau.
  const ROUTE = window.IH_ROUTE, ROAD_SCALE = 3;
  const spotsEl = $('route-spots'), cardEl = $('route-card');
  let cardFor = null;
  function closeRoute() { ROUTE.hide(); closePlace(); spotsEl.innerHTML = ''; }
  // Places already visited can be pointed at (they light up) and clicked (a card about them
  // opens; the same click, the x or Escape closes it), like the areas on a plant map.
  function addPlaceButtons(from) {
    spotsEl.innerHTML = CASES.filter((c, i) => !c.hidden && i <= from).map((c, i) => { const b = ROUTE.box(i);
      return '<button data-act="place" data-arg="' + i + '" style="left:' + b.left + 'px;top:' + b.top + 'px;width:' + b.width + 'px;height:' + b.height + 'px" aria-label="' + escHtml(c.stop.place) + '"></button>'; }).join('');
  }
  ['pointerover', 'focusin'].forEach(e => spotsEl.addEventListener(e, ev => { const b = ev.target.closest('button'); if (b) ROUTE.lit(+b.dataset.arg); }));
  ['pointerout', 'focusout'].forEach(e => spotsEl.addEventListener(e, () => ROUTE.lit(cardFor)));
  function closePlace() { cardFor = null; cardEl.hidden = true; ROUTE.lit(null); }
  function openPlace(arg) {
    const i = +arg;
    if (cardFor === i) { closePlace(); return; }
    const c = CASES[i], r = STATE.results.find(x => x.caseId === c.id), below = ROUTE.box(i).top < 230;
    cardFor = i;
    ROUTE.lit(i);
    cardEl.className = below ? 'low' : '';
    cardEl.innerHTML = '<button class="card-x" data-act="place-close" aria-label="Close">x</button><div class="card-case">' + escHtml(c.tag) + '</div><div class="card-name">' + escHtml(c.name) + '</div>' +
      '<p>' + escHtml(c.stop.after) + '</p>' + (r && r.lines ? '<div class="card-lines">' + r.lines.map(l => '<div><span>' + escHtml(l[0]) + '</span><b>' + (l[1] > 0 ? '+' : l[1] < 0 ? '−' : '') + Math.abs(l[1]) + '</b></div>').join('') +
      '<div class="sum"><span>Score</span><b>' + r.score + '</b></div></div>' : '');
    cardEl.hidden = false;
  }
  // Every stop on the map. Cases that aren't written yet show as a scrambled name and a "?".
  function routePlaces(from, to) {
    return CASES.filter(c => !c.hidden).map(c => c.stop.place).concat(META.laterStops).map((name, i) => {
      const known = i <= from || i === to || from === to;       // going nowhere: every case is behind you
      return { name: known ? name : scramble(name, i), known: known, done: i <= from || from === to };
    });
  }
  // Zoom out to the map, then drive and talk. scene is what the van arrives at. When from and to are the
  // same stop, the van only rolls forward a little and the place is drawn with its lights off.
  function takeTheRoad(from, to, tag, cutscene, ms, scene, onDone) {
    const map = ROUTE.prepare({ from: from, to: to, places: routePlaces(from, to), tag: tag, ms: ms });
    leavePanel();
    setScreen('CUTSCENE');
    $('location-path').textContent = 'On the road';
    renderInfo('');
    moving = true;
    const gen = renderGen;
    FX.scaleTo(ROAD_SCALE, FX.MOVE_MS.grow);
    FX.moveToCanvas(map, 'grow', ROUTE.spot(from), () => {
      moving = false;
      if (gen !== renderGen) return;
      playCutscene(cutscene, () => {
        const here = renderGen;
        renderInfo('');
        speakerBar.innerHTML = '';
        ROUTE.whenThere(() => {
          if (here !== renderGen) return;
          FX.scaleTo(0, FX.MOVE_MS.shrink);
          FX.moveTo(scene, 'shrink', Object.assign({ from: map }, ROUTE.spot(to)), () => { if (here === renderGen) onDone(); });
          closeRoute();
        });
      });
      ROUTE.show();
      addPlaceButtons(from === to ? CASES.length : from);
      $('location-path').textContent = 'On the road';
    });
  }
  const firstScene = c => c.cutscenes[c.intro].nodes.start.scene;

  const driveHome = (scene, onDone) => takeTheRoad(caseIndex(CASE.id), 0, ['No more deliveries', 'Going home'], 'cut_home', 7000, scene, onDone);

  // After the newest case there is nowhere to go yet, so the van drives home (that case's `home`
  // cutscene) and the final screen follows. With `homeFirst` it has already driven home.
  function goToNextCase() {
    const at = caseIndex(CASE.id), next = CASES[at + 1];
    if (!next || next.hidden) {
      if (!CASE.cutscenes.home || CASE.homeFirst) showVictory();
      else driveHome(firstScene(CASES[0]), showVictory);
      return;
    }
    enterCase(next.id, { hold: true });
    $('location-name').textContent = CASE.name;
    $('location-subtitle').textContent = '';
    takeTheRoad(at, at + 1, [caseTag(next.id), next.name], 'cut_drive', 9000, firstScene(next), () => enterCase(next.id));
  }

  // ── The hidden case ─────────────────────────────────────────────
  // A case with `hidden: true` comes after the numbered ones and nothing in the game mentions it. The final
  // screen shows as if the game were over, and then goes dark. The case's `stinger` cutscene plays,
  // the case counter goes one too far, and the van sets off. The way back to the title leads there too,
  // so nobody can walk past it.
  const FALSE_END_MS = 9000;
  let falseEnd = null;
  function hiddenNext() {
    const next = CASES[caseIndex(STATE.caseId) + 1];
    return next && next.hidden && !STATE.completed.includes(next.id) ? next : null;
  }
  function lightsOut() {
    clearTimeout(falseEnd); falseEnd = null;
    if (screen !== 'VICTORY' || victoryScreen.classList.contains('going-dark')) return;
    victoryScreen.classList.add('going-dark');
    setTimeout(() => {
      victoryScreen.classList.remove('going-dark');
      const was = caseTag(STATE.caseId), extra = hiddenNext();
      enterCase(extra.id, { hold: true });
      playCutscene('cut_' + extra.stinger, () => {
        renderInfo(''); speakerBar.innerHTML = '';
        sceneBorrowed = false;             // stay on the dark dock until the map comes up
        countTooFar(was, () => takeTheRoad(0, 0, [caseTag(extra.id), extra.name], 'cut_drive', 1200, firstScene(extra), () => enterCase(extra.id)));
      });
      menuCase.textContent = was;
      $('location-name').textContent = 'One week later';
      $('location-subtitle').textContent = '';
    }, calm() ? 0 : 1600);
  }
  // 5 of 5 flickers and comes back as 6 of 5.
  function countTooFar(was, onDone) {
    const now = caseTag(STATE.caseId), gen = renderGen, broken = calm() ? [] : [scramble(was, 1), was, scramble(was, 2), scramble(now, 3)];
    menuCase.classList.add('glitch');
    broken.concat(now).forEach((t, i) => setTimeout(() => { if (gen === renderGen) menuCase.textContent = t; if (gen === renderGen && t === now) $('location-name').textContent = CASE.name; }, 700 + i * 240));
    setTimeout(() => { menuCase.classList.remove('glitch'); if (gen === renderGen) onDone(); }, 700 + broken.length * 240 + 1500);
  }

  // ── Ranks ───────────────────────────────────────────────────────
  // The badge sheet is one row of square badges, lowest rank first.
  const badgeStyle = (rank, px) => 'width:' + px + 'px;height:' + px + 'px;background-image:url(' + META.badgeSheet + ');background-size:' +
    (px * META.ranks.length) + 'px ' + px + 'px;background-position:' + (-px * rank) + 'px 0';

  // Ranks not reached in this run are never named or shown clearly: a few gray blocks and steady gibberish.
  // While the rank-up screen is still building up to the new rank, that one counts as not reached (`rankHeld`).
  let rankHeld = false;
  const LOCKED_BLOCKS = 8;      // a locked badge is this many blocks wide
  const shownRank = () => STATE.rank - (rankHeld ? 1 : 0);
  const badge = (i, px) => i <= shownRank() ? '<div class="hb-sprite badge" style="' + badgeStyle(i, px) + '"></div>'
    : '<canvas class="hb-sprite badge locked" data-rank="' + i + '" width="' + LOCKED_BLOCKS + '" height="' + LOCKED_BLOCKS + '" style="width:' + px + 'px;height:' + px + 'px"></canvas>';
  // Fills in the locked badges inside an element, once they are on the page.
  function paintLockedBadges(root) {
    const img = new Image();
    img.onload = () => root.querySelectorAll('.badge.locked').forEach(c => {
      const ctx = c.getContext('2d'), cell = img.naturalHeight;
      ctx.imageSmoothingQuality = 'high';
      ctx.clearRect(0, 0, c.width, c.height);
      ctx.drawImage(img, c.dataset.rank * cell, 0, cell, cell, 0, 0, c.width, c.height);
    });
    img.src = META.badgeSheet;
  }
  function drawMenuRank() {
    const rank = META.ranks[shownRank()];
    menuRank.textContent = rank.name;
    menuRank.style.color = rank.color;
  }

  function drawBadgeRow(row) {
    row.innerHTML = META.ranks.map((r, i) => {
      const locked = i > shownRank();
      return '<div class="badge-slot' + (locked ? '' : i < STATE.rank ? ' earned' : ' newest') + '" title="' + (locked ? 'Not earned yet' : escHtml(r.name)) + '">' + badge(i, 48) + '</div>';
    }).join('');
    paintLockedBadges(row);
  }
  function showRankUp() {
    leavePanel();
    rankHeld = true;
    setScreen('RANK_UP');
    const rank = META.ranks[STATE.rank];
    renderInfo('<div class="rank-up">' +
      '<div class="rank-up-title">Rank Up!</div>' +
      '<canvas id="rankup-badge" class="badge-pixelate-canvas" width="512" height="512"></canvas>' +
      '<div class="rank-reveal"><div class="rank-up-name" style="color:' + rank.color + '">' + escHtml(rank.name) + '</div>' +
      '<div class="rank-up-line"><span>Dot:</span> ' + escHtml(rank.line) + '</div></div><div class="badge-row"></div>' +
      '<div class="rank-up-score">Score: ' + STATE.totalScore + '</div>' +
      '<button class="retro-btn accent" data-act="next">Continue →</button></div>');
    drawBadgeRow(infoArea.querySelector('.badge-row'));
    const canvas = $('rankup-badge'), img = new Image(), gen = renderGen;
    img.onload = () => pixelateBadge(canvas, img, STATE.rank - 1, STATE.rank);
    img.src = META.badgeSheet;
    setTimeout(() => {
      const el = gen === renderGen && infoArea.querySelector('.rank-up');
      if (!el) return;
      rankHeld = false;
      el.classList.add('shown');
      drawBadgeRow(el.querySelector('.badge-row'));
      drawMenuRank();
      if (helpOpen()) drawLadder();
    }, 2600);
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
    const rank = META.ranks[STATE.rank], end = CASES[caseIndex(STATE.caseId)].final || META.ending;
    clearTimeout(falseEnd);
    falseEnd = hiddenNext() ? setTimeout(lightsOut, FALSE_END_MS) : null;
    victoryScreen.innerHTML =
      '<canvas class="backdrop" width="960" height="640"></canvas>' +
      '<div class="victory-title">' + escHtml(end.title) + '</div>' +
      '<div class="victory-note">' + escHtml(end.note) + '</div>' +
      '<div class="hb-sprite" style="' + badgeStyle(STATE.rank, 128) + '"></div>' +
      '<div class="victory-rank" style="color:' + rank.color + '">' + escHtml(STATE.playerName) + ' — ' + escHtml(rank.name) + '</div>' +
      '<div class="rank-up-line"><span>Dot:</span> ' + escHtml(end.line || rank.line) + '</div>' +
      '<div class="final-table">' + CASES.map(c => {
        const r = STATE.results.find(x => x.caseId === c.id);
        return r ? '<div><span>' + escHtml(c.tag) + '</span><span>' + escHtml(c.name) + '</span><b>' + r.score + (r.wrongGuesses ? '' : ' (clean)') + '</b></div>' : '';
      }).join('') + '<div class="sum"><span></span><span>Total score</span><b>' + STATE.totalScore + '</b></div>' +
      '<div class="best"><span></span><span>Best</span><b>' + bestScore() + '</b></div></div>' +
      '<button class="retro-btn accent" data-act="title">Return to Title</button>';
    FX.startBackdrop(victoryScreen.querySelector('.backdrop'));
  }

  // ── Title, new game and resume ──────────────────────────────────
  // The accented letters are the ones every font in the game has.
  const VALID_NAME = /^[A-Za-zÀ-ÖØ-öø-ÿŒœ][A-Za-zÀ-ÖØ-öø-ÿŒœ .'’\-]*$/;
  const typedName = () => nameInput.value.normalize('NFC').trim();     // é as one letter, however it was typed

  function savedName() {
    const s = loadState();
    return s && s.playerName !== META.defaultPlayerName && VALID_NAME.test(s.playerName) ? s.playerName : '';
  }
  function hasProgress(s) {
    return !!s && (s.completed.length > 0 || s.caseState.diagnosed || caseIndex(s.caseId) > 0 ||
      Object.values(s.caseState.nodesVisited).some(v => v.length > 0));
  }

  // Clicking the ladybug puts the credits on the big panel. They go away by themselves, or at another click.
  const CREDITS_MS = 12000;
  let creditsTimer = null;
  function hideCredits() { clearTimeout(creditsTimer); titleScreen.classList.remove('credits'); }
  function toggleCredits() {
    if (titleScreen.classList.contains('credits')) { hideCredits(); return; }
    titleScreen.classList.add('credits');
    creditsTimer = setTimeout(hideCredits, CREDITS_MS);
  }

  // The lamp comes on, then the machine's panels. The class goes again afterwards, so nothing replays by itself.
  let wakeTimer = null;
  function wakeMenu() {
    clearTimeout(wakeTimer);
    titleScreen.classList.remove('waking');
    if (calm()) return;
    void titleScreen.offsetWidth;              // so it starts from the beginning if it was still playing
    titleScreen.classList.add('waking');
    wakeTimer = setTimeout(() => titleScreen.classList.remove('waking'), 2100);
  }
  // A click meanwhile only ends the animation; it doesn't also press what is under it.
  window.addEventListener('click', e => {
    if (screen !== 'TITLE' || !titleScreen.classList.contains('waking')) return;
    e.preventDefault();
    e.stopPropagation();
    clearTimeout(wakeTimer);
    titleScreen.classList.remove('waking');
  }, true);

  function showTitle() {
    setScreen('TITLE');
    FX.stopBackdrop();                         // the painted room covers it
    LADYBUG.start();
    wakeMenu();
    nameInput.value = '';
    nameInput.placeholder = savedName() || META.defaultPlayerName;
    showCaseKeys();
    const saved = loadState();
    if (hasProgress(saved)) showResumePrompt(saved);
  }

  // The opening poster, once per page load. Any key or click fades it out into the painted room, and only then
  // does the menu appear on the machine, with the resume question if there is a save.
  function showPoster() {
    const poster = $('poster'), img = $('poster-img'), painting = $('title-painting');
    let ready = false, leaving = false;
    setScreen('TITLE');
    FX.startBackdrop($('title-backdrop'));
    titleScreen.classList.add('postered');
    function finish() {
      window.removeEventListener('keydown', onKey, true);
      titleScreen.classList.remove('postered', 'arriving');
      poster.classList.remove('leaving');
      if (screen === 'TITLE') showTitle();     // not if IH.jumpToCase has started a case meanwhile
    }
    // On a slow connection the poster stays until the room behind it has loaded, 5 seconds at most.
    function dismiss() {
      if (!ready || leaving) return;
      leaving = true;
      if (painting.complete) { leave(); return; }
      $('poster-prompt').textContent = 'Shrinking...';
      Promise.race([painting.decode().catch(() => {}), new Promise(r => setTimeout(r, 5000))]).then(leave);
    }
    function leave() {
      poster.classList.add('leaving');
      titleScreen.classList.add('arriving');   // the room fades in as the poster fades out
      LADYBUG.start();
      setTimeout(finish, 600);
    }
    function onKey(e) {
      if (screen !== 'TITLE') { finish(); return; }
      if (e.ctrlKey || e.metaKey || e.altKey || /^(Shift|Control|Alt|Meta|CapsLock|F\d+)$/.test(e.key)) return;
      e.preventDefault();
      e.stopPropagation();                     // the key only closes the poster
      dismiss();
    }
    window.addEventListener('keydown', onKey, true);
    poster.addEventListener('click', dismiss);
    // A missing picture must never block the game.
    img.decode().then(() => { ready = true; poster.classList.add('ready'); },
      () => { if (!leaving) { leaving = true; finish(); } });
  }

  // On the way into the game: the machine's panels switch off, the lamp goes out, and the room breaks up into blocks
  // (enterGame in js/effects.js). `go` starts or resumes the game behind the black. Any click or key after the first
  // half second ends it. Players who turn motion off go straight in.
  let entering = null, onEntered = null, enteredAt = 0;      // entering jumps to the end
  function leaveMenu(go) {
    if (entering) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { go(); return; }
    clearTimeout(wakeTimer);
    titleScreen.classList.remove('waking');
    titleScreen.classList.add('closing');
    enteredAt = performance.now();
    new Image().src = 'sprites/scene/prologue/training_screen.png';      // on its way before it is needed
    const lampOff = c => {                                               // the same shade as title-lamp-off in js/lamp.js
      c.save(); c.globalCompositeOperation = 'multiply'; c.translate(180, 72); c.scale(178, 122);
      const g = c.createRadialGradient(0, 0, 0, 0, 0, 1);
      [[0, '#434d46'], [0.42, '#4f5a52'], [0.74, '#a9b1a8'], [1, '#ffffff']].forEach(([at, color]) => g.addColorStop(at, color));
      c.fillStyle = g; c.fillRect(-1, -1, 2, 2); c.restore();
    };
    entering = FX.enterGame({ picture: $('title-painting'), bug: $('title-ladybug'), lampOff }, go,
      () => screen === 'VICTORY' || ($('scene-img').classList.contains('loaded') && !moving) || ROUTE.isOpen(), () => {
        entering = null;
        fitViewport();
        titleScreen.classList.remove('closing');
        const next = onEntered;
        onEntered = null;
        if (next) next();
      });
  }
  ['click', 'keydown'].forEach(type => window.addEventListener(type, e => {
    if (!entering) return;
    e.preventDefault();
    e.stopPropagation();
    if (performance.now() - enteredAt > 500 && !e.repeat) entering();
  }, true));

  function startGame() {
    // Starting replaces the save, so never while playing or while the resume question is up.
    if (screen !== 'TITLE' || !resumePrompt.classList.contains('hidden')) return;
    const typed = typedName();
    if (typed && !VALID_NAME.test(typed)) {
      nameInput.value = '';
      nameInput.placeholder = 'Letters only, please';
      nameInput.classList.add('invalid');
      nameInput.focus();
      setTimeout(() => nameInput.classList.remove('invalid'), 2000);
      return;
    }
    const name = typed || savedName() || META.defaultPlayerName;
    leaveMenu(() => {
      STATE = defaultState();
      STATE.playerName = name;
      Teach.reset();
      enterCase(CASES[0].id);
    });
  }

  function showResumePrompt(saved) {
    // Finished means Resume leads to a final screen. That includes the false one, so nothing hints at the hidden case.
    const next = CASES[caseIndex(saved.caseId) + 1], over = saved.completed.includes(saved.caseId) && (!next || next.hidden);
    // Laid over the machine's two panels, in place of the name box and the notice (css/style.css).
    resumePrompt.innerHTML = '<div class="resume-btns"><button class="retro-btn accent" data-act="resume">Resume</button>' +
      '<button class="retro-btn" data-act="start-over">Start Over</button></div>' +
      '<div class="resume-panel"><h2>' + (over ? 'Case Closed' : 'Case In Progress') + '</h2>' +
      '<p><b>' + escHtml(saved.playerName) + '</b></p>' +
      '<p>' + escHtml(caseTag(saved.caseId)) + ' · Score: ' + saved.totalScore + '</p></div>';
    resumePrompt.classList.remove('hidden');
  }

  function resumeGame() {
    const saved = loadState();
    if (!saved) { resumePrompt.classList.add('hidden'); showTitle(); return; }
    STATE = saved;
    resumePrompt.classList.add('hidden');
    // Left on the way to a case: go back to the end of the one before, so the talk on the road isn't lost.
    const here = CASES[caseIndex(STATE.caseId)], before = CASES[caseIndex(STATE.caseId) - 1], cs = STATE.caseState;
    if (before && STATE.completed.includes(before.id) && !cs.diagnosed && !cs.flags.includes('intro_seen') && !(cs.nodesVisited['cut_' + here.intro] || []).length) {
      STATE.caseId = before.id;
      STATE.caseState = Object.assign(defaultCaseState(), { diagnosed: true });
    }
    const next = CASES[caseIndex(STATE.caseId) + 1];
    if (!STATE.caseState.diagnosed) enterCase(STATE.caseId, { resume: true });
    else if (!STATE.completed.includes(STATE.caseId)) {
      // Solved but not continued: the score is already counted, so just show it again.
      enterCase(STATE.caseId, { resume: true, hold: true });
      showLocation(); playEnding();
    } else if (next && !next.hidden) {
      enterCase(STATE.caseId, { resume: true, hold: true });
      showLocation(); goToNextCase();
    } else showVictory();
  }

  // The old save stays until the player really begins a new run.
  function startOver() { resumePrompt.classList.add('hidden'); nameInput.focus(); }

  function returnToTitle() {
    if (screen !== 'VICTORY') return;
    if (hiddenNext()) { lightsOut(); return; }
    const name = STATE.playerName;
    STATE = defaultState();
    STATE.playerName = name;
    saveState();
    showTitle();
  }

  // ── Case menu and developer mode ────────────────────────────────
  // Developer mode makes every case in the menu clickable. To switch it on, type "god" in
  // the name box and click the title icon (the leaf badge) 10 times; one more click switches it off.
  // While it is on, the badge glows and the title's small panel has a key for every case.
  let devMode = (function () { try { return localStorage.getItem(DEV_KEY) === '1'; } catch (e) { return false; } })();
  // Another tab saved while this one sits on the title screen: offer that save instead of the old one.
  function refreshTitle() {
    if (screen !== 'TITLE' || entering) return false;
    const saved = loadState();
    if (titleScreen.classList.contains('postered')) return true;     // showTitle asks once the poster is gone
    nameInput.placeholder = savedName() || META.defaultPlayerName;
    if (hasProgress(saved)) showResumePrompt(saved); else resumePrompt.classList.add('hidden');
    return true;
  }
  function useSlot() {
    storage?.close();
    saveNotice('');
    storage = window.IH_SAVES(devMode ? 'inner_harvest_dev_save' : SAVE_KEY, decodeSave, saveNotice, refreshTitle);
    window.IH = devMode ? { jumpToCase } : {};
  }
  let devClicks = 0, devTimer = null;
  function setDevMode(on) {
    devMode = on;
    useSlot();
    resumePrompt.classList.add('hidden');
    const saved = loadState();
    if (hasProgress(saved)) showResumePrompt(saved);
    nameInput.placeholder = savedName() || META.defaultPlayerName;
    try { localStorage.setItem(DEV_KEY, on ? '1' : '0'); } catch (e) {}
    showCaseKeys();
  }
  function showCaseKeys() {
    titleScreen.classList.toggle('dev', devMode);
    $('title-keys').innerHTML = !devMode ? '' : '<b>All-access parsley</b><div>' + CASES.map((c, i) =>
      '<button data-act="title-jump" data-arg="' + escHtml(c.id) + '" aria-label="' + escHtml(c.name) + '">' + (i || 'P') + '</button>' +
      '<span>' + escHtml(c.name) + '</span>').join('') + '<i>Pick a case, any case.</i></div>';
  }
  titleIcon.addEventListener('click', () => {
    if (devMode) { setDevMode(false); return; }
    clearTimeout(devTimer);
    devTimer = setTimeout(() => { devClicks = 0; }, 4000);
    if (++devClicks < 10) return;
    devClicks = 0;
    if (nameInput.value.toLowerCase().includes('god')) { setDevMode(true); nameInput.value = ''; }
  });

  // Names of cases and ranks not reached yet show as steady gibberish.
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
      if (c.hidden && locked) return '';
      const result = STATE.results.find(r => r.caseId === c.id);
      return '<div class="level-option' + (i === here ? ' current' : '') + (locked ? ' locked' : '') + (done ? ' done' : '') + (devMode ? ' dev-click' : '') + '"' +
        (devMode ? ' data-act="jump" data-arg="' + escHtml(c.id) + '"' : '') + '>' +
        '<span class="level-option-num">' + i + '</span>' +
        '<span class="level-option-name' + (locked ? ' scrambled' : '') + '">' + escHtml(locked ? scramble(c.name, i) : c.name) + '</span>' +
        (locked ? '<span class="level-option-lock">🔒 LOCKED</span>' : '<span class="level-option-score">' + (done && result ? result.score + ' pts' : '—') + '</span>') + '</div>';
    }).join('');
    caseMenu.style.display = 'block';
  }
  function closeCaseMenu() { caseMenu.style.display = 'none'; }
  const caseMenuOpen = () => caseMenu.style.display === 'block';
  function jumpToCase(id) {
    if (!devMode || modal || caseIndex(id) < 0) return;
    closeCaseMenu();
    leavePanel();
    enterCase(id);
  }
  // From the title: a saved game carries on with its name and results, as it does in the case menu.
  function jumpFromTitle(id) {
    const typed = typedName(), saved = loadState();
    STATE = Object.assign(defaultState(), hasProgress(saved) ? saved : { playerName: savedName() || META.defaultPlayerName });
    if (VALID_NAME.test(typed)) STATE.playerName = typed;
    jumpToCase(id);
  }

  // ── Handbook ────────────────────────────────────────────────────
  function drawLadder() {
    const ladder = $('hb-rank-ladder'), top = shownRank();
    ladder.innerHTML = META.ranks.map((r, i) =>
      '<div class="hb-rank' + (i === top ? ' current' : i > top ? ' unknown' : '') + '">' + badge(i, 64) +
      '<div class="hb-rank-name">' + escHtml(i > top ? scramble(r.name, i) : r.name) + '</div></div>').join('<div class="hb-rank-arrow">→</div>');
    paintLockedBadges(ladder);
  }
  let modal = null, restoreFocus = null;
  function beginModal(layer, button) {
    restoreFocus = document.activeElement;
    modal = layer;
    menuBar.inert = $('content').inert = true;
    pauseTypewriter();
    if (advance && advance.timer) {
      clearTimeout(advance.timer);
      advance.left = Math.max(0, advance.left - (performance.now() - advance.start));
      advance.timer = null;
    }
    button.focus({ preventScroll: true });
  }
  function endModal() {
    modal = null;
    menuBar.inert = false;
    $('content').inert = screen === 'TITLE' || screen === 'VICTORY';
    if (restoreFocus?.isConnected) restoreFocus.focus({ preventScroll: true });
    restoreFocus = null;
    resumeTypewriter();
    runAdvance();
  }
  function openHelp() {
    if (modal) return;
    drawLadder();
    helpOverlay.classList.remove('help-hidden');
    beginModal(helpOverlay, $('help-close'));
  }
  function closeHelp() {
    helpOverlay.classList.add('help-hidden');
    endModal();
    Teach.flushPending();
  }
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
    let queue = [], active = false, target = null;
    const visible = el => !!el && el.offsetParent !== null;

    function position(el) {
      // The game is scaled to the window, so convert back to its own space.
      const g = game.getBoundingClientRect(), s = g.width / game.offsetWidth || 1, r = el.getBoundingClientRect(), pad = 2;
      const top = (r.top - g.top) / s - pad, left = (r.left - g.left) / s - pad, w = r.width / s + pad * 2, h = r.height / s + pad * 2;
      const x0 = Math.max(0, left), y0 = Math.max(0, top);
      spot.style.left = x0 + 'px'; spot.style.top = y0 + 'px';
      spot.style.width = Math.min(960, left + w) - x0 + 'px'; spot.style.height = Math.min(640, top + h) - y0 + 'px';
      const cw = 290, ch = card.offsetHeight, gap = 12, m = 10;
      const spots = [[top + h + gap, left + w / 2 - cw / 2], [top - ch - gap, left + w / 2 - cw / 2],
                     [top + h / 2 - ch / 2, left + w + gap], [top + h / 2 - ch / 2, left - cw - gap]];
      const best = spots.find(([t, l]) => t >= m && t + ch <= game.offsetHeight - m && l >= m && l + cw <= game.offsetWidth - m) || spots[0];
      card.style.top = Math.max(m, Math.min(best[0], game.offsetHeight - ch - m)) + 'px';
      card.style.left = Math.max(m, Math.min(best[1], game.offsetWidth - cw - m)) + 'px';
    }
    function flushPending() {
      if (active || modal) return;
      const i = queue.findIndex(t => visible(document.querySelector(t.target)));
      if (i < 0) return;
      const t = queue.splice(i, 1)[0];
      STATE.tipsSeen.push(t.note); saveState();
      active = true;
      $('teach-note').innerHTML = t.note;
      layer.classList.remove('teach-hidden');
      target = document.querySelector(t.target);
      position(target);
      beginModal(layer, $('teach-got'));
    }
    function request(t) {
      if (!t || STATE.tipsSeen.includes(t.note) || queue.some(q => q.note === t.note)) return;
      queue.push(t);
      flushPending();
    }
    function dismiss() { active = false; layer.classList.add('teach-hidden'); endModal(); flushPending(); }
    function reset() { queue = []; active = false; layer.classList.add('teach-hidden'); }
    return { request, flushPending, dismiss, reset, reposition: () => { if (active && target?.isConnected) position(target); }, isActive: () => active };
  })();

  // ── Input ───────────────────────────────────────────────────────
  // Any element with data-act runs the matching action, with data-arg passed in.
  const ACTIONS = {
    'start': startGame, 'resume': () => leaveMenu(resumeGame), 'start-over': startOver, 'title': returnToTitle,
    'notes': () => { if (!moving) showFieldNotes(); }, 'source': enterSource, 'end-talk': endDialogue,
    'goto': choose, 'hint': callForHint, 'hide-hint': hideHint,
    'map': toggleMap, 'area': pickArea, 'location': goToLocation, 'enter': enterPlant, 'tool': useTool,
    'diagnose': clickDiagnose, 'card': pickCard, 'slot': clickSlot, 'unknown': askAboutUnknown, 'submit': submitBoard,
    'place': openPlace, 'place-close': closePlace, 'complete': finishCase, 'next': goToNextCase,
    'menu': () => caseMenuOpen() ? closeCaseMenu() : openCaseMenu(), 'jump': jumpToCase, 'title-jump': jumpFromTitle, 'credits': toggleCredits,
    'help': openHelp, 'help-close': closeHelp, 'help-tab': showHelpTab, 'teach-got': Teach.dismiss,
    'more': () => infoArea.scrollBy({ top: infoArea.clientHeight * 0.7, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' })
  };
  let byKeyboard = false;       // after keyboard use, focus moves to the first reply
  function focusFirstOption() {
    const first = byKeyboard && infoArea.querySelector('.dialogue-option');
    if (first && !Teach.isActive()) first.focus({ preventScroll: true });
  }

  game.addEventListener('click', e => {
    if (justDragged || e.target.closest('[inert], .overlay.hidden') || (modal && !modal.contains(e.target))) return;
    if (finishTally) finishTally();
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
      else if (cardFor !== null) closePlace();
      else if (screen === 'MAP') closeMap();
      else closeCaseMenu();
    } else if (modal) {
      if (e.key === 'Tab') {
        const buttons = [...modal.querySelectorAll('button')].filter(b => !b.disabled && b.offsetWidth);
        const index = buttons.indexOf(document.activeElement);
        e.preventDefault();
        buttons[(index + (e.shiftKey ? -1 : 1) + buttons.length) % buttons.length].focus();
      }
    } else if (e.key === 'Enter' && e.target === nameInput) startGame();
    else if ((e.key === 'Enter' || e.key === ' ') && e.target.closest('.map-area')) {
      e.preventDefault();
      byKeyboard = true;
      pickArea(e.target.closest('.map-area').dataset.arg);
    }
    else if ((e.key === 'Enter' || e.key === ' ') && finishTally) finishTally();
    else if ((e.key === 'Enter' || e.key === ' ') && typing && !helpOpen() && !Teach.isActive()) {
      e.preventDefault();       // while text types, Enter or Space finishes it
      byKeyboard = true;
      skipTypewriter();
    }
  });

  function fitViewport() {
    const root = $('scale-root');
    const stack = window.innerHeight > window.innerWidth * 1.3 &&
      !entering && screen !== 'TITLE' && screen !== 'VICTORY';
    root.classList.toggle('stacked', stack);
    const scale = Math.min(window.innerWidth / game.offsetWidth, window.innerHeight / game.offsetHeight);
    root.style.visibility = 'visible';
    root.style.transform = 'translate(-50%, -50%) scale(' + scale + ')';
    Teach.reposition();
  }
  window.addEventListener('resize', fitViewport);

  useSlot();

  fitViewport();
  // Placeholder scenes and the scale strip are drawn as pictures, so their fonts must be ready.
  const fonts = document.fonts ? Promise.all(['20px "Press Start 2P"', '20px VT323'].map(f => document.fonts.load(f))) : Promise.resolve();
  fonts.catch(() => {}).then(showPoster);
})();
