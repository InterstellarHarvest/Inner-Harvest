// Load the shipped engine in a DOM-free sandbox. Replace only rendering, storage
// and the boot sequence. No debugging entry points are needed in the game.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const path = require('node:path');
const read = name => fs.readFileSync(path.join(__dirname, '..', name), 'utf8');
const noop = () => {};
const context = vm.createContext({
  assert, console: { log: console.log, error: assert.fail },
  document: { getElementById: () => ({addEventListener: noop}), addEventListener: noop },
  ResizeObserver: class { observe() {} }, addEventListener: noop, IH_FX: {setGate: noop}
});
context.window = context;
for (const file of ['data/cases.js', 'data/manners.js']) vm.runInContext(read(file), context);
const engine = read('js/engine.js');
const boot = engine.lastIndexOf('  useSlot();');
assert.ok(boot > engine.indexOf('function fitViewport'));
vm.runInContext(engine.slice(0, boot) + '(' + exercise.toString() + ')();})();', context);

function exercise() {
  storage = { save() {} };
  showBoard = shake = playEnding = updateActionButtons = showHint = Teach.request = () => {};
  function roundTrip() {
    const restored = decodeSave(JSON.parse(JSON.stringify(STATE)));
    assert.equal(restored.totalScore, STATE.totalScore);
    assert.equal(restored.caseState.diagnosed, STATE.caseState.diagnosed);
    assert.equal(restored.caseState.causeFound, STATE.caseState.causeFound);
    for (const key of ['slots', 'slotsLocked', 'slotsMissed', 'cureSlots', 'cureLocked', 'cureMissed']) {
      assert.deepEqual(restored.caseState[key], STATE.caseState[key]);
    }
  }
  let sources = 0, steps = 0, wins = 0, misses = 0, tools = 0;
  function fresh(data) {
    STATE = defaultState();
    STATE.caseId = data.id;
    STATE = decodeSave(STATE);
    STATE.caseState.cluesFound = data.clues.map(c => c.id);
    return STATE.caseState;
  }
  function product(slots) {
    return slots.reduce((rows, slot) => rows.flatMap(row => slot.accept.map(id => row.concat(id))), [[]]);
  }
  for (const data of CASES) {
    CASE = buildCase(data);
    const cs = fresh(data);
    for (const c of data.clues) assert.ok(CASE.clueSource[c.id], c.id);
    for (const [id, src] of Object.entries(CASE.sources)) {
      sources++;
      const reached = new Set();
      function walk(k) {
        if (k === '__exit__' || reached.has(k)) return;
        reached.add(k);
        const n = src.nodes[k];
        assert.ok(n, id + '.' + k);
        if (n.next) walk(n.next);
        for (const o of [...n.options || [], ...n.follow || []]) walk(o.goto);
      }
      walk('start');
      for (const [key, n] of Object.entries(src.nodes)) {
        steps++;
        assert.ok(reached.has(key) || ['again','done','sorry','locked','annoyed'].includes(key), id + '.' + key);
        if (Array.isArray(n.text)) for (const [who] of n.text) if (who) assert.ok(IH_DATA.cast[who], who);
        if (n.countsAs) {
          const [other, step] = n.countsAs.split('.');
          assert.ok(CASE.sources[other].nodes[step]);
        }
        if (n.givesTool) assert.ok(META.tools[n.givesTool]);
      }
      if (src.tool) {
        tools++;
        assert.ok(META.tools[src.tool]);
        const available = new Set([...(data.startTools || []), ...Object.values(CASE.sources)
          .flatMap(s => Object.values(s.nodes).map(n => n.givesTool))]);
        assert.ok(available.has(src.tool));
        cs.cluesFound = [];
        cs.nodesVisited[id] = ['start'];
        if (src.nodes.start.options) assert.ok(!testDone(src), id);
        if (src.resultStep) {
          cs.nodesVisited[id] = Object.keys(src.nodes).filter(k => k !== src.resultStep);
          assert.ok(!testDone(src));
          cs.nodesVisited[id].push(src.resultStep);
          assert.ok(testDone(src), id);
        }
      }
      if (src.type === 'conversation') {
        const st = cs.sourceStates[id];
        for (const step of src.rudeSteps) applyNodeEffects(id, step, src.nodes[step]);
        assert.equal(st.locked, temperOf(src).lockAt !== null);
        const was = st.wasLocked;
        applyNodeEffects(id, 'sorry', src.nodes.sorry);
        assert.ok(!st.locked && !st.mood && st.wasLocked === was);
      }
    }
    for (const answer of product(data.chain.slots)) {
      for (const cure of data.cure ? product(data.cure.slots) : [[]]) {
        const state = fresh(data);
        state.slots = answer.slice();
        submitBoard();
        roundTrip();
        if (data.cure) {
          assert.ok(state.causeFound);
          state.cureSlots = cure.slice();
          submitBoard();
        }
        roundTrip();
        assert.ok(state.diagnosed);
        assert.equal(STATE.totalScore, bestPossible(data));
        solveCase();
        assert.equal(STATE.totalScore, bestPossible(data));
        wins++;
      }
    }
    for (const part of [data.chain, data.cure].filter(Boolean)) {
      const cards = (part.cards || data.clues).map(c => c.id);
      for (const [i, slot] of part.slots.entries()) {
        for (const id of slot.accept) assert.ok(cards.includes(id));
        for (const id of cards.filter(id => !slot.accept.includes(id))) {
          const state = fresh(data);
          state.causeFound = part === data.cure;
          const board = boardNow();
          const choice = part.slots.map(s => s.accept[0]);
          const other = choice.indexOf(id);
          if (other >= 0) choice[other] = choice[i];
          choice[i] = id;
          for (let attempt = 0; attempt < 2; attempt++) {
            board.placed.splice(0, board.placed.length, ...choice);
            submitBoard();
            assert.ok(!state.diagnosed && board.missed.includes(i) && !board.placed[i]);
            assert.equal(boardReply.lost, attempt ? 0 : board.missed.length * 20);
            assert.ok(boardReply.text);
            assert.equal(board.locked.length + board.missed.length, choice.length);
          }
          misses++;
        }
      }
    }
  }
  solveCase();
  const damaged = JSON.parse(JSON.stringify(STATE));
  const result = damaged.results[0];
  result.lines.push(null, ['bad', 'text'], {});
  assert.deepEqual(decodeSave(damaged).results, STATE.results);
  assert.equal(decodeSave({caseId: 'tomato'}), null);
  moving = true;
  STATE.caseState.hintUsed = false;
  screen = 'INVESTIGATING';
  callForHint();
  assert.equal(STATE.caseState.hintUsed, false);
  console.log({sources, steps, tools, wins, misses});
}
