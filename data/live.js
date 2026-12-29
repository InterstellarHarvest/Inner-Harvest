// What moves in each picture. The effects themselves, with their settings, are in js/live.js.
//
// The key is the picture's path under sprites/scene/, without .png, so a picture moves the same way
// wherever it is shown: as a place, in a cutscene or as a test result. Places are in scene pixels (240x266).
// Test results without a picture of their own use a name (`live: 'name'` in the test's `fx`).
//
// Any layer can also have:
//   requires   a rule like the ones in data/cases.js; the layer shows only while it holds
//   cue        waits for a story step with `cue: 'name'` (or `cueAfter`, once the step's words are out)
//   until      stops at that cue
//
// Some pictures stay still on purpose, because stillness is the clue or the mood: Case 1's empty pipe and
// closed leaf pores, Case 2's empty bump, the checklists, and the pale threads at Case 5's deepest root.
// Never let an effect give a test's answer away before the test is done.

const DROP = [[116, 145, 39], [116, 96, 13], [118, 62, 19], [124, 22, 34]];                          // the eyedropper and its drop keep their light
const dip = (depth, at) => ({ kind: 'dip', depth, at, spare: DROP });
const LIME_GOLD = ['#ffd21f', '#f0b010', '#ffe25a'];
const DRAWER = [{ kind: 'lamp', x: 58, y: 22, r: 96, amount: 0.26 }, { kind: 'steam', x: 187, y: 27, h: 26, color: '#b8a888', max: 0.55 }];
const ROOF = [{ kind: 'birds', y: 19, from: 76, to: 246, every: 27, first: 25.5, count: 5, color: '#24122e', sky: [79, 0, 240, 60] }, { kind: 'lamp', x: 41, y: 40, r: 44, amount: 0.24 }];
const DUST = { kind: 'motes', area: [24, 14, 222, 176], count: 34, color: '#ffeabf', vy: 4, vx: 2, drift: 4, max: 0.8 };
const LOBBY = [{ kind: 'lamp', x: 120, y: 33, r: 112, amount: 0.15 }];
const NIGHT_VAN = { kind: 'lamp', x: 122, y: 11, r: 84, amount: 0.13 };
const SHOOTS = [{ kind: 'lamp', x: 226, y: 20, r: 150, amount: 0.34 }];
const SUGAR = { kind: 'belt', rows: [200, 209], clear: 55, speed: 17, items: [[12, 33], [62, 82], [107, 128], [155, 174], [202, 222]], rings: [[3, 5], [47, 50], [93, 96], [142, 147], [190, 193], [235, 238]], plain: 'sprites/scene/ch4/leaf.png' };
const HEALTHY = { kind: 'bubbles', boxes: [[138, 0, 161, 228], [191, 0, 214, 228]], count: 9, speed: 30 };             // only the healthy pipes
const SLOW_AIR = { kind: 'bubbles', across: true, boxes: [[0, 170, 240, 186]], count: 6, speed: 11, color: '#a8e8d0', max: 0.7 };
const GERMS = [[116, 7, 28, 18], [98, 14, 28, 24], [3, 51, 41, 42], [90, 99, 37, 27], [80, 113, 25, 14], [11, 145, 47, 37], [87, 181, 39, 23]];
const CORN_DRIPS = { kind: 'drips', every: 3.6, color: '#a9cdf0', points: [[132, 35, 74], [79, 82, 100], [156, 114, 134], [52, 171, 182], [19, 208, 222], [203, 158, 176]] };
const SUGAR_DRIPS = { kind: 'drips', every: 2.6, color: '#5f8ff0', points: [[93, 166, 204], [105, 152, 204], [87, 31, 88], [112, 51, 64], [208, 34, 50], [194, 97, 118], [177, 28, 84]] };
// The rug: the slips nearest you first, then away from you, off the rug and under the desk.
const RUG_ROWS = [[21, 234, 199, 23], [32, 202, 177, 20], [43, 174, 155, 17], [51, 150, 139, 15], [58, 130, 125, 14], [64, 113, 112, 12], [70, 98, 99, 11], [75, 86, 89, 10], [84, 69, 74, 8], [84, 62, 74, 7], [84, 55, 74, 7], [84, 50, 74, 5], [84, 43, 74, 7]];

// The hidden case: the lights of the twelve translators (yours is the last), and the round the drop makes from knot to knot.
const TEAL = '#16c9b0';
const HOOKS = [114, 169].flatMap(y => [34, 69, 103, 138, 172, 207].map(x => [x, y]));
const DROP_ART = { kind: 'carry', picture: 'sprites/object/ch6/drop.png', color: '#4f9ff0' };
const ROUND = [[120, 68], [153, 79], [179, 100], [185, 133], [177, 165], [152, 184], [120, 192], [87, 184], [62, 165], [51, 133], [60, 100], [86, 79]];
const FROND = { kind: 'unroll', mask: 'frond', patch: 'frond_air', also: 'canopy_puddle', x: 68, flat: 142, tint: '#9a6a42' };
// Dot's pencil: Z, E, L, ', K, E, T, H in single strokes, each letter from its own left edge.
const LETTERS = [[0, [[[0, 0], [9, 0], [0, 13], [9, 13]]]], [14, [[[0, 0], [0, 13], [8, 13]], [[8, 0], [0, 0]], [[0, 6], [6, 6]]]], [27, [[[0, 0], [0, 13], [8, 13]]]], [38, [[[1, 0], [0, 4]]]],
  [43, [[[0, 0], [0, 13]], [[8, 0], [0, 7], [8, 13]]]], [56, [[[0, 0], [0, 13], [8, 13]], [[8, 0], [0, 0]], [[0, 6], [6, 6]]]], [68, [[[0, 0], [10, 0]], [[5, 0], [5, 13]]]], [83, [[[0, 0], [0, 13]], [[9, 0], [9, 13]], [[0, 7], [9, 6]]]]];
const NAME = LETTERS.flatMap(([left, lines], i) => lines.map(line => line.map(([x, y]) => [74 + left + x, 180 + y + [0, 1, 0, 0, 1, 0, 0, 1][i]])));

// The old loudspeaker's horn, which shakes when Husk shouts.
const HORN = [[[151, 88], [172, 92], [188, 105], [198, 125], [198, 148], [190, 164], [176, 176], [158, 182], [140, 180], [124, 170], [111, 152], [106, 130], [112, 108], [128, 94]]];

// The orientation television: its glass, and the small light on the tape machine under it.
const TELLY = { box: [39, 14, 201, 136], light: [132, 182, 12, 8], edge: [[92, 14], [149, 14], [173, 16], [184, 18], [191, 21], [195, 24], [197, 31], [199, 40], [200, 52], [201, 72], [200, 100], [197, 122], [193, 127], [187, 132], [174, 134], [147, 136], [92, 136], [66, 134], [51, 132], [45, 127], [42, 122], [40, 100], [39, 78], [39, 53], [41, 39], [44, 29], [46, 24], [50, 21], [58, 18], [70, 16]] };

const IH_LIVE_FX = {
  // ── Prologue ──
  'prologue/training_screen': [
    Object.assign({ kind: 'telly', until: 'play' }, TELLY),
    { kind: 'tape', box: [42, 15, 198, 136], edge: [[50, 17], [120, 15], [188, 17], [196, 26], [198, 75], [195, 126], [187, 133], [120, 135], [52, 133], [44, 126], [41, 75], [43, 26]], cue: 'play' },
    Object.assign({ kind: 'telly', warm: true, cue: 'play' }, TELLY),
  ],
  'prologue/loading_dock': [
    { kind: 'lamp', x: 120, y: 26, r: 74, amount: 0.16 },
    { kind: 'dip', depth: 0.62, at: 0.75, hold: 3, cue: 'charge' },
    { kind: 'pulse', mask: 'dock_coils', color: '#c86420', min: 0, max: 0.55, period: 2.8, until: 'charge' },
    { kind: 'turn', x: 210, y: 73, r: 8, twitch: 22 }, { kind: 'turn', x: 212, y: 99, r: 8, twitch: 16 },
    { kind: 'pulse', mask: 'dock_coils', color: '#ffb060', min: 0.6, max: 1, period: 0.22, cue: 'charge' },
    { kind: 'turn', x: 210, y: 73, r: 8, twitch: 30, push: 80, cue: 'charge' }, { kind: 'turn', x: 212, y: 99, r: 8, twitch: 30, push: 100, cue: 'charge' },
  ],
  'prologue/water_drop': [
    { kind: 'ripple', mask: 'drop_water', amp: 1.7, wave: 10, speed: 1.3 },
    { kind: 'bubbles', boxes: [[6, 222, 56, 262], [196, 6, 234, 60], [176, 216, 232, 262], [70, 4, 150, 34]], count: 3, speed: 9, color: '#9fe8e4' },
    { kind: 'dip', depth: 0.4, at: 0.5, hold: 2.2 },
  ],
  'prologue/eyedropper': [{ kind: 'lamp', x: 186, y: 60, r: 46, amount: 0.24 }],
  'prologue/lobby': LOBBY,
  'prologue/lobby_one_can': LOBBY,
  'prologue/roots': [{ kind: 'ripple', mask: 'gerald_water', amp: 1.4, wave: 12, speed: 0.8 }],          // no bubbles: no air is the clue
  'prologue/leaf': [
    { kind: 'glow', x: 104, y: 8, r: 150, color: '#ffe070', min: 0.02, max: 0.24, period: 8 },
    { kind: 'motes', area: [0, 30, 210, 224], count: 34, color: '#fff2a8', vy: -5, drift: 5, max: 0.85 },
  ],
  'prologue/front_desk_phone': [{ kind: 'rattle', on: 0.5, off: 1.7, shapes: [
    [[58, 84], [58, 58], [68, 47], [110, 34], [152, 28], [174, 36], [179, 48], [178, 66], [142, 68], [139, 54], [98, 58], [98, 78], [66, 86]],
    [[49, 34], [68, 34], [68, 54], [49, 54]], [[179, 37], [195, 37], [195, 54], [179, 54]]] }],

  // ── Case 1, tomato ──
  'ch1/van': [{ kind: 'pulse', mask: 'greenhouse_panes', color: '#a86a10', min: 0, max: 0.6, period: 5 }],
  'ch1/greenhouse': [DUST],
  'ch1/weeks_later': [DUST],
  'ch1/eyedropper': [dip(0.62)],
  'ch1/stem': [HEALTHY],
  'ch1/water_pipe': [{ kind: 'shine', mask: 'pipe_threads', color: '#d8c890', dx: 1, dy: 1.6, gap: 150, width: 44, speed: 30, max: 0.50 }],
  'ch1/roots': [{ kind: 'pulse', mask: 'root_threads', color: '#a05ad0', min: 0, max: 0.4, period: 3.6 }, { kind: 'shine', mask: 'root_threads', color: '#d8a0ff', dx: 1, dy: -0.6, gap: 130, width: 34, speed: 34, max: 0.60 }],
  'ch1/report': [{ kind: 'lamp', x: 122, y: 11, r: 100, amount: 0.2 }],
  'ch1/drawer': DRAWER,
  // Test results
  'ch1/stem_dye_right': [HEALTHY, { kind: 'shine', mask: 'dye_stem_right', color: '#a8ccff', dx: 0, dy: -1, gap: 58, width: 26, speed: 62, max: 0.46 }],
  'ch1/stem_dye_left': [HEALTHY, { kind: 'shine', mask: 'dye_stem_left', color: '#a8ccff', dx: 0, dy: -1, gap: 64, width: 22, speed: 12, max: 0.34 }],
  'ch1/water_pipe_dye': [{ kind: 'ripple', box: [23, 163, 207, 178], amp: 3.4, wave: 60, speed: 2.2 }, { kind: 'shimmer', mask: 'dye_pipe', color: '#a8ccff', max: 0.6, size: 10, speed: 1.6 }],
  'ch1/water_pipe_stained': [{ kind: 'pulse', mask: 'pipe_threads', color: '#a040ff', min: 0, max: 0.6, period: 2.4 }, { kind: 'shine', mask: 'pipe_threads', color: '#f0c8ff', dx: 1, dy: 1.6, gap: 120, width: 34, speed: 52, max: 0.70 }],
  'ch1/roots_dye': [{ kind: 'shine', mask: 'dye_tomato_root', color: '#cfe4ff', dx: 1, dy: -0.62, gap: 66, width: 26, speed: 50, max: 0.34 }],
  stain_behind: [HEALTHY, { kind: 'glow', x: 60, y: 118, r: 58, color: '#b05cff', min: 0.25, max: 0.7, period: 3, box: [40, 0, 80, 231] }],

  // ── Case 2, soybeans ──
  'ch2/stairs': [{ kind: 'lamp', x: 64, y: 36, r: 84, amount: 0.3, dropout: 6.5 }],
  'ch2/report': [{ kind: 'lamp', x: 119, y: 29, r: 84, amount: 0.3, dropout: 6.5 }],
  'ch2/roof': ROOF,
  'ch2/weeks_later': ROOF,
  'ch2/eyedropper': [dip(0.62)],
  'ch2/leaf': [
    { kind: 'glow', x: 104, y: 2, r: 150, color: '#fff0a0', min: 0, max: 0.2, period: 7 },
    { kind: 'motes', area: [4, 26, 216, 214], count: 36, color: '#ffffff', vy: 6, drift: 4, max: 0.9 },
    { kind: 'bubbles', boxes: [[224, 18, 234, 218]], count: 8, speed: 24 },
  ],
  'ch2/roots': [{ kind: 'swim', mask: 'germs', patch: 'germs_soil', boxes: GERMS, amp: 2.2, speed: 1.3 }],
  // Test results
  'ch2/roots_swab': [{ kind: 'swim', mask: 'germs', patch: 'germs_soil_swab', boxes: GERMS, amp: 3, speed: 2.3 }, { kind: 'pulse', mask: 'germs', color: '#a02820', min: 0, max: 0.5, period: 1.4 }],
  'ch2/bump_stain': [{ kind: 'pulse', mask: 'bump_green', color: '#1c8a3c', min: 0, max: 0.5, period: 3 }, { kind: 'shimmer', mask: 'bump_green', color: '#a8ffb8', max: 0.7, size: 4, tall: 2, speed: 2.4 }],
  stain_nothing: [{ kind: 'fallout', area: [16, 0, 226, 204], color: '#2a9a4c', count: 170, secs: 4.4 }],

  // ── Case 3, carnations ──
  'ch3/shop': [{ kind: 'mist', color: '#a8e4ee', count: 6, max: 0.2, life: 5.5, size: 13, paths: [[167, 206, 40, 12], [165, 224, -38, 18], [168, 218, 26, 26]] }, { kind: 'lamp', x: 120, y: 26, r: 74, amount: 0.14 }],
  'ch3/cold_room': [
    { kind: 'turn', x: 73, y: 18, r: 15, spin: 0.55 },
    { kind: 'lamp', x: 119, y: 38, r: 96, amount: 0.26, color: '#bfe4ff', dropout: 9 },
    { kind: 'shimmer', mask: 'cold_floor', color: '#e8f6ff', max: 0.8, size: 4, speed: 2 },
  ],
  'ch3/eyedropper': [dip(0.6)],
  'ch3/petal': [{ kind: 'motes', requires: { clueFound: 'ethylene' }, area: [0, 0, 200, 110], count: 60, color: '#ffe08a', vx: -9, vy: -13, drift: 5, max: 1 }],     // you can't see the gas until the sniffer has found it
  'ch3/nucleus': [{ kind: 'pulse', mask: 'gene_row', color: '#b02020', min: 0, max: 0.36, period: 5 }],
  'ch3/stem': [{ kind: 'bubbles', boxes: [[32, 0, 60, 192], [106, 0, 134, 204], [180, 0, 208, 218]], count: 8, speed: 26 }],
  'ch3/van_night': [NIGHT_VAN, { kind: 'glow', x: 120.5, y: 106, r: 30, color: '#5fdc6a', min: 0.1, max: 0.62, period: 2.6 }],
  'ch3/van_night_dark': [NIGHT_VAN],
  'ch3/van_night_amber': [NIGHT_VAN, { kind: 'glow', x: 120.5, y: 106, r: 40, color: '#ffb52e', min: 0.3, max: 0.85, period: 2.6, rise: 0.8 }],
  'ch3/moss': [{ kind: 'pulse', mask: 'moss_roots', color: '#b87420', min: 0, max: 0.8, period: 4.4 }, { kind: 'glow', x: 134, y: 142, r: 46, color: '#ffb040', min: 0, max: 0.3, period: 4.4 }],
  'ch3/weeks_later': [{ kind: 'motes', area: [96, 30, 238, 246], count: 40, color: '#fff0c4', vy: 4, vx: -3, drift: 4, max: 0.9 }],
  // Test results
  'ch3/nucleus_read': [{ kind: 'pulse', mask: 'gene_row', color: '#c02810', min: 0, max: 0.4, period: 1.6 }],

  // ── Case 4, corn ──
  'ch4/track': [
    { kind: 'stars', points: [[86, 12], [118, 17], [202, 22]], sky: '#0a1535' },
    { kind: 'blink', x: 170, y: 33, w: 2, h: 3, color: '#ff4030', dark: '#3a1a22', r: 12 },
    { kind: 'lamp', x: 188, y: 158, r: 56, amount: 0.5 },
    { kind: 'sway', box: [0, 58, 40, 266], amp: 2.4, period: 4.6 }, { kind: 'sway', box: [204, 58, 240, 266], amp: 2.4, period: 4.9, phase: 1.3 },
  ],
  'ch4/field': [                                                                                          // the sick plants stay still
    { kind: 'stars', points: [[108, 3], [147, 3], [54, 5], [136, 5], [162, 6], [116, 7], [144, 10], [98, 11], [171, 11], [169, 13], [54, 14], [124, 14], [110, 15], [132, 18], [145, 20]], sky: '#0a1535' },
    { kind: 'blink', x: 75, y: 2, w: 2, h: 3, color: '#ff4030', dark: '#3a1a22', r: 12 },
    { kind: 'sway', box: [0, 0, 44, 266], amp: 2.6, period: 4.6 }, { kind: 'sway', box: [88, 26, 180, 104], amp: 2.2, period: 4.1, phase: 1 }, { kind: 'sway', box: [180, 0, 240, 66], amp: 2.2, period: 4.9, phase: 2 },
    { kind: 'lamp', x: 200, y: 106, r: 128, amount: 0.38 },
  ],
  'ch4/eyedropper': [{ kind: 'lamp', x: 186, y: 123, r: 40, amount: 0.3 }, dip(0.62)],
  'ch4/leaf': [SUGAR, SLOW_AIR],
  'ch4/roots': [CORN_DRIPS, { kind: 'ripple', box: [155, 184, 217, 206], amp: 2, wave: 3.4, speed: 2.6, until: 'quiet' }],     // Rhizo stirs, until the radio stops
  'ch4/join': [SUGAR_DRIPS, { kind: 'bubbles', boxes: [[7, 0, 17, 214]], count: 8, speed: 30, color: '#ffffff' }, { kind: 'shine', mask: 'join_stream', color: '#ffffff', dx: 1, dy: 0.12, gap: 38, width: 16, speed: 26, max: 0.56 }],
  'ch4/shoots': SHOOTS,
  'ch4/shoots_blue': SHOOTS,
  'ch4/report': [
    { kind: 'stars', sky: '#0c1c4c', points: [[143, 1], [157, 2], [168, 2], [199, 2], [214, 2], [227, 3], [87, 4], [190, 4], [120, 5], [129, 5], [179, 5], [140, 6], [184, 8], [206, 9], [104, 11], [157, 12], [178, 12], [128, 13], [231, 13], [149, 14], [171, 15], [209, 15], [185, 18], [234, 18], [123, 19], [176, 19], [153, 20], [192, 20], [232, 21], [134, 22], [211, 23], [130, 24], [157, 24], [181, 25], [140, 26], [222, 26], [20, 27], [8, 28], [29, 28]] },
    { kind: 'blink', x: 132, y: 78, w: 3, h: 2, color: '#ff4030', dark: '#4a1428', r: 13 },
  ],
  'ch4/front_door': [{ kind: 'second', x: 214, y: 86, r: 17, color: '#b0281c' }],
  'ch4/next_summer': [
    { kind: 'clouds', clouds: 'summer_clouds', patch: 'summer_air', speed: 2.2 },
    { kind: 'sway', box: [0, 0, 44, 266], amp: 2.6, period: 4.2 }, { kind: 'sway', box: [88, 28, 180, 104], amp: 2.4, period: 3.8, phase: 1 }, { kind: 'sway', box: [180, 0, 240, 62], amp: 2.4, period: 4.5, phase: 2 },
    { kind: 'sway', box: [44, 104, 188, 204], amp: 2, period: 3.6, phase: 0.6 },
  ],
  'ch4/drawer': DRAWER.map(l => Object.assign({ until: 'lights_out' }, l)).concat({ kind: 'out', cue: 'lights_out' }),
  // Test results
  'ch4/leaf_dye': [SUGAR, { kind: 'ripple', box: [0, 176, 240, 186], amp: 3, wave: 50, speed: 2.4 }, { kind: 'shine', mask: 'dye_corn_leaf', color: '#bcd8ff', dx: 1, dy: 0, gap: 70, width: 30, speed: 64, max: 0.45 }],
  'ch4/leaf_tag': [Object.assign({ gold: { item: 2, box: [104, 186, 143, 224], r: 22 } }, SUGAR), SLOW_AIR],
  'ch4/roots_dye': [{ kind: 'shine', mask: 'dye_corn_root', color: '#cfe4ff', dx: 1, dy: -0.5, gap: 70, width: 28, speed: 52, max: 0.41 }, CORN_DRIPS],
  'ch4/roots_tag': [{ kind: 'spark', path: [[239, 28], [152, 80], [115, 95], [113, 100], [113, 114]], speed: 74, rest: 1.6, color: '#fff0a0' }, CORN_DRIPS],
  'ch4/join_tag': [{ kind: 'glow', x: 120, y: 142, r: 40, color: '#ffa020', min: 0, max: 0.6, period: 1.8 }, { kind: 'glint', points: [[113, 137]], every: 1.8 }, SUGAR_DRIPS],
  'ch4/join_dye': [{ kind: 'shine', mask: 'dye_join', color: '#cfe4ff', dx: 1, dy: 0.35, gap: 62, width: 26, speed: 56, max: 0.33 }, Object.assign({}, SUGAR_DRIPS, { color: '#2f62d0' })],

  // ── Case 5, oak ──
  'ch5/arrival': [{ kind: 'ripple', mask: 'square_paving', box: [0, 98, 240, 152], amp: 1.3, wave: 2.4, speed: 5 }, { kind: 'leaves', small: true, area: [40, 70, 210, 148], every: 1.5, colors: LIME_GOLD }],
  'ch5/plaza': [{ kind: 'leaves', area: [18, 56, 120, 244], every: 5, colors: LIME_GOLD }, { kind: 'glint', points: [[159, 133]], every: 5.5 }],
  'ch5/eyedropper': [dip(0.12)],                                                                          // ten in the morning: nobody notices
  'ch5/front_desk': [{ kind: 'lamp', x: 200, y: 30, r: 88, amount: 0.22 }],
  'ch5/rug': [{ kind: 'deal', patch: 'rug_bare', rows: RUG_ROWS, each: 0.5, upto: 1, cue: 'first_row', until: 'more_rows' }, { kind: 'deal', patch: 'rug_bare', rows: RUG_ROWS, each: 0.5, from: 1, cue: 'more_rows' }],
  'ch5/next_spring': [{ kind: 'clouds', clouds: 'spring_clouds', patch: 'spring_air', speed: 2.2 }, { kind: 'sway', box: [22, 62, 110, 116], mask: 'oak_leaves', patch: 'oak_leaves_air', amp: 2.6, period: 4.2, top: true }, { kind: 'steam', x: 166, y: 176, h: 26, color: '#ffffff', max: 0.8 }],

  // ── The hidden case ──
  // Still on purpose: the checklist, the dry moss, the brown fronds and the roots. They look dead, and that is the case.
  'ch6/dock_night': [
    { kind: 'steam', x: 172, y: 185, h: 24, color: '#8c94c4', max: 0.5, until: 'click' },
    { kind: 'lights', points: HOOKS, color: TEAL, until: 'blink' },
    { kind: 'lights', points: HOOKS, color: TEAL, blinks: 3, cue: 'blink', until: 'out' },
    { kind: 'lights', points: HOOKS, color: TEAL, off: 0.28, cue: 'out' },
  ],
  'ch6/dock': [{ kind: 'lights', points: HOOKS, color: TEAL, on: 0.42, cue: 'on' }],
  'ch6/office': [{ kind: 'motes', area: [34, 66, 66, 204], count: 16, color: '#ffe0a8', vy: 3, vx: 1, drift: 3, max: 0.8 }, { kind: 'glint', points: [[91, 78], [148, 78], [104, 171]], every: 5 }],
  'ch6/eyedropper': [dip(0.62)],
  'ch6/canopy': [
    Object.assign({ shut: true, requires: { not: { nodeVisited: 'cut_arrive_canopy.quiet' } }, until: 'frond' }, FROND),
    Object.assign({ secs: 2.6, cue: 'frond' }, FROND),
    Object.assign({ secs: 2.2, back: true, cue: 'roll' }, FROND),
    { kind: 'ripple', mask: 'canopy_puddle', amp: 1.5, wave: 1.6, speed: 2, requires: { nodeVisited: 'cut_arrive_canopy.quiet' }, until: 'roll' },
    { kind: 'shine', mask: 'frond', color: '#e8ffb0', dx: -0.55, dy: 1, gap: 260, width: 34, speed: 62, max: 0.42, requires: { nodeVisited: 'cut_arrive_canopy.quiet' }, until: 'roll' },
  ],
  'ch6/roots': [{ kind: 'glow', x: 180, y: 74, r: 26, color: '#4f9ff0', min: 0, max: 0.4, period: 4.8, box: [160, 54, 204, 92], requires: { nodeVisited: 'cut_arrive_network.start' } }],     // the drop going by, once you've met it
  'ch6/network': [
    Object.assign({ path: ROUND, hold: 0.7, go: 0.6, size: 24, until: 'hold' }, DROP_ART),
    { kind: 'pulse', mask: 'net_threads', color: TEAL, tint: 0.9, min: 0.12, max: 0.26, period: 1.2, rise: 0.15, cue: 'answer' },
    Object.assign({ path: [[120, 131]], hold: 1, go: 0.9, size: 48, cue: 'hold' }, DROP_ART),
  ],
  drop_followed: [Object.assign({ path: ROUND, hold: 0.2, go: 0.35, size: 24 }, DROP_ART)],
  dye_passed_on: [
    { kind: 'ripple', mask: 'canopy_puddle', amp: 1.5, wave: 1.6, speed: 2 },
    { kind: 'dye', mask: 'frond', pool: 'canopy_puddle', color: '#3b8cff', from: 26, to: 211, secs: 3.4, rest: 2.2 },
  ],
  dye_stays: [Object.assign({ path: ROUND, hold: 0.7, go: 0.6, size: 24 }, DROP_ART), { kind: 'dye', mask: 'net_threads', color: '#3b8cff', at: [138, 24], r: 9, secs: 1.6 }],
  'ch6/can': [
    { kind: 'motes', area: [4, 58, 58, 128], count: 12, color: '#ffc080', vy: 3, vx: 1, drift: 3, max: 0.6 },
    { kind: 'shine', mask: 'can_stream', color: '#ffffff', dx: 0.25, dy: 1, gap: 15, width: 8, speed: 60, max: 0.7 },
    { kind: 'grow', patch: 'one_frond', at: [119, 91], r: 24, secs: 1.1, cue: 'one' },
  ],
  'ch6/waking': [
    { kind: 'uncover', patch: 'moss_dry', at: [120, 88], r: 100, secs: 2.8, cue: 'unroll' },
    { kind: 'motes', area: [4, 58, 58, 128], count: 12, color: '#ffc080', vy: 3, vx: 1, drift: 3, max: 0.6 },
    { kind: 'drips', every: 3.4, color: '#c8d4e8', points: [[93, 50, 66]] },
    { kind: 'shimmer', mask: 'moss_drops', color: '#ffffff', max: 0.8, size: 2, speed: 1.4, until: 'answer' },
    { kind: 'pulse', mask: 'moss_awake', color: TEAL, tint: 0.9, min: 0.12, max: 0.3, period: 3, rise: 1.2, cue: 'answer' },
    { kind: 'glow', x: 116, y: 100, r: 110, color: TEAL, min: 0.1, max: 0.2, period: 3, rise: 1.2, cue: 'answer' },
  ],
  'ch6/shed': [
    { kind: 'stars', sky: '#04112c', points: [[120, 1], [131, 1], [152, 1], [91, 3], [104, 3], [111, 2], [138, 2], [196, 2], [78, 5], [115, 5], [142, 5], [182, 4], [100, 7], [108, 7], [128, 6], [162, 6], [145, 9], [156, 9], [89, 11], [120, 11], [137, 10], [195, 10], [56, 13], [81, 12], [170, 21], [71, 26], [57, 33], [191, 32], [76, 40]] },
    { kind: 'blink', x: 124, y: 15, w: 3, h: 3, color: '#ff7a40', dark: '#4a2424', r: 10 },
    { kind: 'sway', box: [0, 0, 60, 78], mask: 'shed_corn_left', patch: 'shed_air_left', amp: 2.2, period: 4.6 },
    { kind: 'sway', box: [196, 10, 240, 78], mask: 'shed_corn_right', patch: 'shed_air_right', amp: 2, period: 4.9, phase: 1.3 },
    { kind: 'lamp', x: 43, y: 172, r: 90, amount: 0.34 },
    { kind: 'rattle', on: 1.5, off: 60, shapes: HORN, cue: 'loud' },
  ],
  'ch6/front_desk': [
    { kind: 'lamp', x: 198, y: 45, r: 110, amount: 0.2 },
    { kind: 'stars', sky: '#211a30', points: [[136, 5], [157, 2], [162, 3], [151, 5]] }, { kind: 'stars', sky: '#201e58', points: [[137, 18], [134, 21], [154, 20]] },
  ],
  'ch6/slip': [{ kind: 'ink', strokes: NAME, color: '#43261f', speed: 62, cue: 'write' }],
  'ch6/station_hayes': [
    { kind: 'stars', sky: '#050512', points: [[72, 10], [165, 12], [35, 16], [28, 28], [78, 33], [13, 50], [222, 77], [11, 87], [206, 104], [225, 130], [169, 133], [138, 165]] },
    { kind: 'pulse', mask: 'ship_windows', color: '#0c6a66', min: 0, max: 0.9, period: 5 },
    { kind: 'glow', x: 61, y: 102, r: 34, color: '#2fd8c8', min: 0.06, max: 0.34, period: 5 },
    { kind: 'lamp', x: 54, y: 180, r: 30, amount: 0.3 },
  ],
};
