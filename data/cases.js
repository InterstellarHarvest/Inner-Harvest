// Inner Harvest cases and game-wide settings. No logic in here.
//
// Story text follows the scripts for the prologue, Cases 1 to 5 and the hidden case.
// A scene written as { label, note, color, name? } has no art yet, and is drawn by the engine as a
// labeled box. To use real art, replace it with a path such as
// 'sprites/scene/prologue/lobby.png' (240x266 pixels). A character with no `sprites` gets a labeled
// portrait box; give them sprites: { sheet: 'sprites/npc/len.png' }.
//
// A sheet is either one 96x96 portrait, or the 384x288 layout from HHH: nine talking frames
// in the left three columns and the resting portrait at the top right. No frame list is
// needed; the engine reads the layout from the picture's size.

// Plant maps are pictures. `paths` are only the clickable areas, and `lit` is the
// picture laid on top while an area is pointed at or chosen. Coordinates are 476x556.
const GERALD_LEAF = {
  lit: 'sprites/map/gerald_leaf_lit.png', label: [18, 76], line: '104,158 40,84', pin: [186, 196],
  paths: ['M248 132L256 110L268 96L302 58L304 58L308 70L316 98L316 128L312 138L308 146L304 152L274 188L272 190L270 190L256 166L248 150Z', 'M102 158L104 156L120 150L126 148L152 144L184 144L192 146L208 152L218 158L234 174L240 190L240 226L236 228L166 196L102 160Z', 'M292 210L294 200L302 186L310 178L320 170L328 164L340 158L356 152L366 150L396 150L416 156L422 158L422 160L362 210L346 218L294 242L292 240Z', 'M98 252L104 244L118 230L134 222L142 220L152 218L180 218L188 220L200 226L210 236L216 246L218 254L218 266L214 266L168 264L98 254Z', 'M318 268L322 254L324 250L330 242L332 240L338 236L348 230L356 228L378 228L402 236L408 240L418 248L424 256L424 258L358 270L320 270Z', 'M132 318L134 314L138 308L152 294L156 292L170 286L190 286L204 292L208 294L212 298L220 308L222 312L222 316L194 322L184 322L132 320Z', 'M306 316L310 308L320 298L326 294L330 292L338 290L354 290L362 292L374 298L386 310L390 316L390 318L340 322L306 322Z'],
};
const GERALD_ROOT = {
  lit: 'sprites/map/gerald_root_lit.png', label: [18, 410], line: '166,444 74,410', pin: [376, 424],
  paths: ['M158 420L160 416L178 396L264 372L272 372L364 396L376 420L376 428L352 474L342 488L306 514L276 526L264 528L262 528L204 504L170 460L158 422Z'],
};

const TOMATO_LEAF = {
  lit: 'sprites/map/tomato_leaf_lit.png', label: [18, 76], line: '108,136 40,84', pin: [366, 176],
  paths: ['M106 226L110 208L120 194L148 172L170 170L172 170L212 172L234 180L236 182L240 188L254 218L254 226L206 250L198 250L106 232Z', 'M286 218L300 186L302 182L310 176L328 168L332 168L384 172L412 192L414 194L424 206L428 222L428 226L342 248L334 248L286 228Z', 'M286 132L300 92L302 88L314 80L324 76L330 76L382 86L400 102L412 118L420 138L418 140L350 152L348 152L286 140Z', 'M108 138L120 108L154 84L204 76L210 76L228 82L236 92L254 130L254 138L210 164L206 166L198 166L108 142Z'],
};
const TOMATO_STEM = {
  lit: 'sprites/map/tomato_stem_lit.png', label: [336, 306], line: '284,300 330,300', pin: [271, 290],
  paths: ['M258 88H284V256H296V368H246V256H258Z'],
};
const TOMATO_ROOT = {
  lit: 'sprites/map/tomato_root_lit.png', label: [18, 410], line: '166,418 74,406', pin: [376, 424],
  paths: ['M158 420L160 416L178 396L264 372L272 372L364 396L376 420L376 428L352 474L342 488L306 514L276 526L264 528L262 528L204 504L170 460L158 422Z'],
};

const BEAN_LEAF = {
  lit: 'sprites/map/bean_leaf_lit.png', label: [18, 76], line: '112,138 40,84', pin: [394, 232],
  paths: ['M200 88L204 84L264 56L272 56L332 84L336 88L336 94L334 98L330 104L312 122L304 126L298 128L238 128L232 126L224 122L206 104L202 98L200 94Z', 'M124 208L120 204L102 142L102 136L106 132L166 88L172 88L176 90L188 102L194 110L196 114L198 120L198 138L196 144L186 172L180 184L164 200L152 206L144 208Z', 'M430 138L434 142L434 148L418 210L414 214L394 214L386 212L376 208L370 204L358 192L354 186L352 182L340 150L338 144L338 126L340 120L344 112L350 104L360 94L364 92L370 92Z', 'M100 238L100 228L104 224L110 220L124 214L132 212L156 212L170 218L178 224L206 246L220 260L222 264L224 270L224 286L222 296L220 300L216 304L144 304L140 300Z', 'M394 310L320 310L316 306L314 302L312 292L312 276L314 270L316 266L330 252L358 230L366 224L380 218L404 218L412 220L426 226L432 230L436 234L436 244L398 306Z'],
};
const BEAN_ROOT = {
  lit: 'sprites/map/bean_root_lit.png', label: [18, 410], line: '146,414 74,406', pin: [376, 424],
  paths: ['M376 402L394 420L392 440L382 466L360 494L356 498L288 526L266 530L248 524L180 492L176 488L154 460L144 432L142 412L146 408L160 396L264 368L272 368Z'],
};

const CARNATION_PETAL = {
  lit: 'sprites/map/carnation_petal_lit.png', label: [18, 76], line: '146,104 74,84', pin: [350, 104],
  paths: ['M138 108L168 82L180 74L208 62L224 56L256 58L272 64L296 76L308 84L328 98L334 108L332 112L326 120L304 142L294 150L278 158L272 160L248 166L218 166L202 162L188 158L182 156L174 152L166 146L162 142L142 120Z'],
};
const CARNATION_STEM = {
  lit: 'sprites/map/carnation_stem_lit.png', label: [18, 326], line: '228,344 74,330', pin: [268, 344],
  paths: ['M102 258L132 176L204 164L266 162L272 162L336 184L368 230L368 324L246 366L244 488L238 494L230 500L228 366L110 306Z'],
};

// Case 2's odd moment, from the light coming back on. It plays in the root bump, or before the ending if missed.
const HEARD_YOU = {
  amber: { text: 'Then it comes back on, in a color you haven’t seen it use before.\nAmber.', next: 'heard', auto: 2200 },
  heard: { text: [['translator_amber', 'We heard you.']], signal: 'slow', glow: 'We', next: 'baci', auto: 3600 },
  baci: {
    text: [['baci', '(muffled) You HEARD me?\nI’ve been introducing myself since SPRING!'], ['', 'Nobody answers him.'], ['baci', '...That wasn’t the bean, was it.\nThat wasn’t clover, either.']],
    options: [{ label: 'No. I don’t think so.', goto: 'not_me' }, { label: 'I don’t know what that was.', goto: 'not_me' }],
  },
  not_me: {
    setsFlag: 'heard_you',
    text: [['baci', 'It wasn’t talking to me.'], ['', 'The amber light goes out.'],
           ['dot', '(writing) “We heard you.”\nEmpty room, nobody in.\nThat’ll be an echo. Beans are chatty.']],
    options: [{ label: 'An echo of WHO?', goto: 'who' }, { label: 'It said “we.”', goto: 'we' }],
  },
  who: { text: [['dot', 'That’s the trouble with echoes.']], exitLabel: 'Carry on.' },
  we:  { text: [['dot', 'It does that.']], exitLabel: 'Carry on.' },
};

const CORN_LEAF = {
  lit: 'sprites/map/corn_leaf_lit.png', label: [18, 76], line: '142,130 40,84', pin: [340, 200],
  paths: ['M110 350L112 344L120 328L126 318L132 310L150 292L156 288L160 286L172 282L190 282L198 284L210 290L216 294L224 300L232 308L232 326L110 352Z', 'M250 224L252 220L262 208L266 204L278 194L286 188L296 182L306 178L312 176L320 174L342 174L350 176L356 178L360 180L366 184L382 200L386 206L392 218L394 224L394 226L250 240Z', 'M98 262L100 256L104 246L108 238L116 226L126 216L138 208L150 204L174 204L182 206L188 208L192 210L202 216L212 224L218 230L226 240L232 248L232 266L98 266Z', 'M230 106L232 92L234 82L236 74L240 60L242 56L340 108L346 112L354 118L356 120L358 124L250 180L234 156L232 150L230 138Z', 'M250 284L252 280L258 274L268 266L278 260L282 258L288 256L296 254L320 254L332 258L340 262L346 266L362 282L368 290L378 310L384 328L384 332L250 300Z', 'M114 152L124 142L132 136L144 130L150 128L172 128L182 132L194 140L208 154L216 164L222 172L226 178L232 188L232 206L114 154Z'],
};
const CORN_ROOT = {
  lit: 'sprites/map/corn_root_lit.png', label: [18, 410], line: '118,426 74,408', pin: [376, 444],
  paths: ['M112 418L124 402L234 372L248 372L354 404L362 412L370 434L362 454L346 474L334 488L320 500L308 508L288 518L238 532L220 530L162 498L122 456Z'],
};
const OAK_LEAF = {
  lit: 'sprites/map/oak_leaf_lit.png', label: [18, 76], line: '64,71 152,91', pin: [240, 200],
  paths: ['M222 58L244 58L256 66L256 70L274 70L282 74L290 86L290 96L308 96L314 102L342 104L354 122L364 122L376 132L376 156L382 160L386 172L400 176L408 188L408 206L404 214L394 220L392 234L380 244L328 244L316 236L314 230L290 230L280 216L270 228L256 230L234 226L226 232L208 232L194 222L184 230L174 230L168 240L160 244L124 242L120 246L102 246L90 236L88 228L80 228L72 220L70 180L82 166L96 164L98 148L112 136L112 122L116 114L128 106L142 104L154 92L178 94L188 80L204 78L210 66Z'],
};
const OAK_ROOT = {
  lit: 'sprites/map/oak_root_lit.png', label: [18, 446], line: '108,434 74,440', pin: [238, 502],
  paths: ['M58 404L66 396L74 390L128 368L196 350L284 350L344 370L404 392L412 398L418 404L402 426L384 442L250 514L246 516L230 516L226 514L132 464L68 422Z'],
};
const MOSS_TOP = {
  lit: 'sprites/map/moss_leaf_lit.png', label: [18, 76], line: '118,128 40,84', pin: [248, 176],
  paths: ['M88 157L118 128L150 104L183 90L207 84L219 68L249 58L267 72L279 88L285 105L306 98L343 114L385 136L384 160L370 190L335 212H150L115 204L88 172Z'],
};
const MOSS_ROOT = {
  lit: 'sprites/map/moss_root_lit.png', label: [340, 546], line: '314,517 336,538', pin: [239, 340],
  paths: ['M160 212H314V290L340 293L400 288V340L394 402L390 452L370 470L316 518L250 508L205 512L160 502L120 480L100 520L80 516L66 458L56 402L66 310L110 294L160 290Z'],
};
const CH6 = {
  dock: 'sprites/scene/ch6/dock.png',
  dock_night: 'sprites/scene/ch6/dock_night.png',
  office: 'sprites/scene/ch6/office.png',
  eyedropper: 'sprites/scene/ch6/eyedropper.png',
  canopy: 'sprites/scene/ch6/canopy.png',
  roots: 'sprites/scene/ch6/roots.png',
  network: 'sprites/scene/ch6/network.png',
  can: 'sprites/scene/ch6/can.png',
  waking: 'sprites/scene/ch6/waking.png',
  checklist: 'sprites/scene/ch6/checklist.png',
  shed: 'sprites/scene/ch6/shed.png',
  front_desk: 'sprites/scene/ch6/front_desk.png',
  slip: 'sprites/scene/ch6/slip.png',
  station_hayes: 'sprites/scene/ch6/station_hayes.png',
};
const MOSS_ASK = [
  { label: 'We haven’t gone anywhere.', goto: 'moved' },
  { label: 'Why did we get in the van?', goto: 'habit' },
  { label: 'What’s wrong with it?', goto: 'wrong' },
  { label: 'What did the SAA tell us?', goto: 'saa' },
  { label: 'Get the machine.', goto: 'machine' },
];
// One more line for the form, from what the player wrote at the cornfield.
const MOSS_MORE = [
  { label: 'Add “Sorry I called you a thief.”', goto: 'thief', requires: { remembered: { visitor: 'thief' } } },
  { label: 'Add “There are biscuits.”', goto: 'guest', requires: { remembered: { visitor: 'guest' } } },
  { label: 'Add “Do come in.”', goto: 'not_yet', requires: { remembered: { visitor: 'not_yet' } } },
  { label: 'Now tell the ones who sent you.', goto: 'shout', requires: { remembered: { visitor: undefined } } },
];
// The translator's small light at the deepest root, and in the lobby at night. The pictures are
// painted without it; the glow is drawn live (see `livingBg` in js/effects.js).
const suitLight = (color, max) => ({ livingBg: { period: 5, rise: 1.4, glow: { color, x: 48.5, y: 49, size: 52, min: max * 0.7, max }, relight: { size: 60, min: 0.5, max: 0.95, filter: 'brightness(1.9) saturate(1.2)' } } });
// Lime, washing out of the concrete above the roots.
const OAK_DRIPS = { drips: { color: '#efe2cd', every: 3.4, points: [[40, 58, 92], [149, 60, 85]] } };
// Questions that stay on offer until the player moves on.
const OAK_ASK = [
  { label: 'What did we tell ourselves?', goto: 'told' },
  { label: 'What did the SAA tell us?', goto: 'saa' },
  { label: 'Why is our plaza so far away?', goto: 'far' },
  { label: 'Get the machine.', goto: '__exit__' },
];
const CORN_ASK = [
  { label: 'Whose ears?', goto: 'ears' },
  { label: 'Who’s the farmer?', goto: 'farmer' },
  { label: 'What did the SAA tell him?', goto: 'saa' },
  { label: 'Have we got a brick?', goto: 'brick' },
  { label: 'Get the machine.', goto: '__exit__' },
];
const NICK_CALL = [
  { label: 'No. She was calling Rhizo.', goto: 'rhizo' },
  { label: 'You never checked who it was for.', goto: 'check' },
];
const FLORIST_ASK = [
  { label: 'Who’s the florist?', goto: 'florist' },
  { label: 'What did the SAA tell her?', goto: 'saa' },
  { label: 'Is she still on hold?', goto: 'hold' },
  { label: 'Get the machine.', goto: '__exit__' },
];
const DRIVE_ASK = [
  { label: 'Whose roof?', goto: 'whose' },
  { label: 'How pale?', goto: 'pale' },
  { label: 'How big is this roof?', goto: 'roof' },
  { label: 'Get the machine.', goto: '__exit__' },
];
const STAIRS_ASK = [
  { label: 'What did we tell her?', goto: 'told' },
  { label: 'The map only shows three floors.', goto: 'floors' },
  { label: 'What happened in 2041?', goto: 'farm' },
  { label: 'Keep climbing.', goto: 'swab' },
];

const IH_DATA = {
  meta: {
    defaultPlayerName: 'Avon',             // {name} in any text becomes the player's name
    badgeSheet: 'sprites/ui/badges.png',   // one row of square badges, lowest rank first
    ranks: [
      { name: 'Probationary Produce', color: '#8a9c96', line: 'Everyone starts as a cabbage.' },
      { name: 'Stem Cellist',         color: '#6fc3a8', line: 'It’s a cello made of celery. Please don’t eat it. The last one did.' },
      { name: 'Root Canal Inspector', color: '#35c9a0', line: 'No teeth are involved.\nThe Director had to check.' },
      { name: 'Undercover Clover',    color: '#7fd66a', line: 'You’re undercover now.\nWear the badge where people can see it.' },
      { name: 'Head of Lettuce',      color: '#c6de6a', line: 'You’re management. You get the tie.\nThe lettuce keeps the desk.' },
      { name: 'Supreme Bean',         color: '#f3e29a', line: 'There’s nothing above this.\nWe ran out of vegetables.' },
    ],
    // How far a character's mood must drop before they are annoyed, then shut you out (null = never), and how
    // far each rude remark in a row takes it down. The remarks are in data/manners.js.
    tempers: {
      patient:      { annoyAt: 3, lockAt: 5, drops: [1, 2, 2] },
      professional: { annoyAt: 2, lockAt: 4, drops: [1, 1, 2] },
      prickly:      { annoyAt: 1, lockAt: 3, drops: [1, 2] },
      stressed:     { annoyAt: 2, lockAt: 4, drops: [1, 1, 2] },
      stoic:        { annoyAt: 4, lockAt: null, drops: [1, 3] },
      curious:      { annoyAt: 3, lockAt: null, drops: [1, 2] },
    },
    // The voice behind the one-use hint call, the diagnosis board and the "?" cards.
    handler: { who: 'dot', callLabel: 'Call Dot for a hint', icon: '📡' },
    // Test tools. Where each one works is set per location (see `tool` under sources).
    // `icon` is a 96x96 picture. Art for one tool no case uses yet is also in sprites/tool.
    tools: {
      sniffer: { name: 'Gas sniffer', icon: 'sprites/tool/gas_sniffer.png', locked: 'You don\u2019t have this one yet.' },
      dye:     { name: 'Dye',         icon: 'sprites/tool/dye.png', locked: 'It would work here, but you don\u2019t have any. Someone who grows flowers might.',
                 nudge: 'We\u2019ll be following the water in there. Ask around about where it goes. Someone up here may have just the thing.' },
      swab:    { name: 'Swab',        icon: 'sprites/tool/swab.png', locked: 'Dot hasn\u2019t handed this one over yet.' },
      sampler: { name: 'Sampler',     icon: 'sprites/tool/sampler.png', locked: 'You don\u2019t have this one yet. Someone who makes soy milk might.',
                 nudge: 'Eda\u2019s got something for testing soy milk. It isn\u2019t fussy about what it tests.' },
      tracer:  { name: 'Signal tracer', icon: 'sprites/tool/signal_tracer.png', locked: 'It needs something that\u2019s holding still. That petal isn\u2019t.' },
      reader:  { name: 'Gene reader', icon: 'sprites/tool/gene_reader.png', locked: 'Dot hasn\u2019t handed this one over yet.' },
      probe:   { name: 'Soil probe', icon: 'sprites/tool/soil_probe.png', locked: 'You don\u2019t have this one yet. Husk\u2019s grandmother did.',
                 nudge: 'Husk has a probe.\nAsk if the soil\u2019s dry, and then ask nicely.' },
      light:   { name: 'Light meter', icon: 'sprites/tool/light_meter.png', locked: 'You don\u2019t have this one yet. Halloway does.',
                 nudge: 'We\u2019ll want to measure the light in there.\nThe Director\u2019s got a meter.\nAsk her about the sun.' },
      tag:     { name: 'Molecule tag', icon: 'sprites/tool/molecule_tag.png', locked: 'Dot hasn\u2019t handed this one over yet.' },
      stain:   { name: 'Stain',       icon: 'sprites/tool/stain.png', locked: 'Dot hasn\u2019t handed this one over yet.' },
    },
    // Tips shown the first time each thing matters.
    teaches: {
      start:     { target: '#action-grid', note: 'Everything you can look into here is a button.' },
      firstClue: { target: '#speaker-bar .back-link', note: 'Each clue card is saved in your <b>Field Notes</b>. Open them here anytime.' },
      hintCall:  { target: '.comms-btn', note: 'Stuck? You can <b>call Dot for a hint</b> once per case, and once more if you\u2019re choosing a cure.' },
      map:       { target: '#map-btn', note: 'You\u2019re inside. Open the <b>map</b> to see the whole plant, pick a place and travel there.' },
      tools:     { target: '#tool-tray', note: 'Your <b>test tools</b> sit under the scene. Each place shows only the ones that make sense there.' },
      manners:   { target: '#speaker-bar .speaker-name', note: 'Everybody has a <b>temper</b>, and some are shorter than others. Annoyed people keep the useful things to themselves. Keep pushing and they stop talking. An <b>apology</b> usually works.' },
      board:     { target: '#board-slots', note: '<b>Drag</b> clue cards into the gaps, or tap a card and then tap a gap. A <b>?</b> is a clue you haven\u2019t found. You can submit as soon as every gap is full.' },
      cure:      { target: '#board-slots', note: 'This case needs a <b>cure</b>, too. Put a treatment in each gap. Your clues can tell you which ones will work, and your <b>Field Notes</b> are still open. Right first time earns a bonus. A wrong try costs nothing else.' },
    },
    ending: { title: 'Lettuce Rejoice', note: 'Five cases, all closed. The Bureau has run out of plants.' },
    caseCount: 5,                          // numbered cases planned, for "Case 1 of 5"
    laterStops: [],          // map stops of cases not written yet; take one out when its case is added
  },

  // Everyone who speaks. `portrait` is the label on their placeholder box. `voice` (plant, fungus
  // or bacteria) shows their lines as leaf, mushroom or germ letters first, then translates them.
  // `light` is the color of the signs and the TRANSLATING label for a slow signal, green if left out.
  // `pulse` is the color a cell glows while it talks; pick one that contrasts with its portrait.
  cast: {
    you:       { name: 'Dr. {name}', role: 'You', sprites: { sheet: 'sprites/npc/avon.png' } },
    dot:       { name: 'Dot', role: 'Your operator', sprites: { sheet: 'sprites/npc/dot.png' } },
    halloway:  { name: 'Director Halloway', role: 'Runs the Bureau', portrait: 'Halloway', sprites: { sheet: 'sprites/npc/halloway.png' } },
    len:       { name: 'Len', role: 'Front desk', sprites: { sheet: 'sprites/npc/len.png' } },
    ines:      { name: 'Ines Marlow', role: 'Tomato grower', sprites: { sheet: 'sprites/npc/ines.png' } },
    root_cell: { name: 'Root cell', role: 'In \u201cGerald\u201d the plant', voice: 'plant', pulse: '#ffb454', sprites: { sheet: 'sprites/npc/root_cell.png' } },
    leaf_cell: { name: 'Leaf cell', role: 'In \u201cGerald\u201d the plant', voice: 'plant', pulse: '#ff7ab8', sprites: { sheet: 'sprites/npc/leaf_cell.png' } },
    stem_cell: { name: 'Stem cell', role: 'Tomato stem', voice: 'plant', pulse: '#59c8ff', sprites: { sheet: 'sprites/npc/stem_cell.png' } },
    garda:     { name: 'Garda', role: 'Leaf pore guard cell', voice: 'plant', pulse: '#ff6b4a', sprites: { sheet: 'sprites/npc/garda.png' } },
    rhizo:     { name: 'Rhizo', role: 'Friendly root fungus', voice: 'fungus', pulse: '#ffe08a', sprites: { sheet: 'sprites/npc/rhizo.png' } },
    eda:       { name: 'Eda Mamet', role: 'Rooftop bean grower', sprites: { sheet: 'sprites/npc/eda.png' } },
    old_leaf:  { name: 'Leaf cell', role: 'Bottom leaf of a bean', voice: 'plant', pulse: '#ff9ad0', sprites: { sheet: 'sprites/npc/old_leaf.png' } },
    root_hair: { name: 'Root hair', role: 'The bean\u2019s caller', voice: 'plant', pulse: '#ffb454', sprites: { sheet: 'sprites/npc/root_hair.png' } },
    baci:      { name: 'Baci', role: 'Clover\u2019s bacterium', voice: 'bacteria', pulse: '#7fe0ff', sprites: { sheet: 'sprites/npc/baci.png' } },
    ines_florist: { name: 'Ines Marlow', role: 'Tomato grower, now a florist', sprites: { sheet: 'sprites/npc/ines_florist.png' } },
    petula:    { name: 'Petula', role: 'Petal cell, resigned', voice: 'plant', pulse: '#59c8ff', sprites: { sheet: 'sprites/npc/petula.png' } },
    stan:      { name: 'Stan', role: 'Stem cell', voice: 'plant', pulse: '#ff9ad0', sprites: { sheet: 'sprites/npc/stan.png' } },
    eileen:    { name: 'Eileen', role: 'Switches', voice: 'plant', pulse: '#ff6b4a', sprites: { sheet: 'sprites/npc/eileen.png' } },
    husk:      { name: 'Kernel Husk', role: 'Corn farmer', sprites: { sheet: 'sprites/npc/husk.png' } },
    sue:       { name: 'Sue Crose', role: 'Leaf cell, sugar dispatch', voice: 'plant', pulse: '#ff9ad0', sprites: { sheet: 'sprites/npc/sue.png' } },
    nick:      { name: 'Nick Sapp', role: 'Houseguest', voice: 'plant', pulse: '#59c8ff', sprites: { sheet: 'sprites/npc/nick.png' } },
    vayne:     { name: 'Vayne Glory', role: 'Leaf vein cell, still green', voice: 'plant', pulse: '#ff7ab8', sprites: { sheet: 'sprites/npc/vayne.png' } },
    clora:     { name: 'Clora', role: 'Chloroplast, catcher', voice: 'plant', pulse: '#59c8ff', sprites: { sheet: 'sprites/npc/clora.png' } },
    rusty:     { name: 'Rusty Ferris', role: 'Root cell, locksmith', voice: 'plant', pulse: '#59c8ff', sprites: { sheet: 'sprites/npc/rusty.png' } },
    radio:     { name: 'The radio', role: 'GROWING THINGS', sprites: { sheet: 'sprites/npc/radio.png' } },
    translator:{ name: 'Translator', role: 'No speaker found', sprites: { sheet: 'sprites/npc/translator.png' } },
    translator_amber: { name: 'Translator', role: 'No speaker found', light: '#f6ad13', sprites: { sheet: 'sprites/npc/translator_amber.png' } },
    // Three parts of one living thing. They are the only ones in the game who say “we.”
    lettuce:   { name: 'Lettuce', role: 'Canopy', voice: 'plant', pulse: '#ff7ab8', sprites: { sheet: 'sprites/npc/lettuce.png' } },
    turnip:    { name: 'Turnip', role: 'Roots', voice: 'plant', pulse: '#59c8ff', sprites: { sheet: 'sprites/npc/turnip.png' } },
    peas:      { name: 'Peas', role: 'Network', voice: 'plant', pulse: '#ffb454', sprites: { sheet: 'sprites/npc/peas.png' } },
    unsure:    { name: 'Leaf? Lid? Lettuce?', role: 'Translator isn’t sure', voice: 'plant', pulse: '#ff7ab8', sprites: { sheet: 'sprites/npc/lettuce.png' } },
    chorus:    { name: 'Every translator', role: 'In the building', voice: 'plant', light: '#22b8d6', sprites: { sheet: 'sprites/npc/translator_teal.png' } },
    hq:        { name: 'Station Hayes', role: 'Incoming message', sprites: { sheet: 'sprites/object/ch6/station_hayes.png' } },
    translator_teal: { name: 'Translator', role: 'No speaker found', light: '#22b8d6', sprites: { sheet: 'sprites/npc/translator_teal.png' } },
  },

  // ── Cases, in play order ──
  //   clues:     { id, text, bonus?, nudge?, extra?: { requires, text } }
  //              text says only what was seen or heard, never what it means
  //              clues without `bonus` show as "?" on the board until found, but the player can
  //              submit without them; nudge is what Dot says when that "?" is clicked
  //   intro, ending, epilogue: names of cutscenes: before the case, after the right
  //              diagnosis, and after the "what you learned" screen
  //   stop: { place, after }: the case's stop on the delivery map: its name, and how things turned
  //              out there. `drive` is the cutscene on the way to it, and `home` the one for the
  //              drive back when there is no newer case. With homeFirst: true it plays before the
  //              epilogue instead, for an epilogue that happens back at the Bureau
  //   hidden: true   comes after the numbered cases, and nothing mentions it. The final screen goes dark, the
  //              cutscene named by `stinger` plays, and the case begins. It has no stop on the delivery map
  //   final: { title, note, line }   its own words for the final screen; line is what Dot says there
  //   toolWords: { tool: { locked?, nudge? } }   its own words for a tool, in place of the ones in `tools`
  //   beforeEnding: { cutscene, unlessFlag }: a cutscene the story can't do without. If the player
  //              solves the case without hearing it, it plays just before the ending
  //   chain:     { intro, wrongOrder, slots: [{ label, accept: [clue ids], otherwise, wrong: { clueId: reply } }] }
  //              the diagnosis board, with three or four gaps. A reply is Dot's line about that card, or a list of
  //              { requires, text } where the first that applies is used
  //   cure:      { intro, wrongOrder, cards: [{ id, text }], slots, hint? }   a second board once the diagnosis is right. Its
  //              slots work like the chain's, but take treatment cards. A gap right first time is worth bonus points, and a
  //              wrong one costs none. Every wrong card needs a reason the player could have found.
  //              hint is what Dot says if she is called at this point
  //   cutscenes: { name: { speaker, nodes, place? } }   the same nodes as sources, below. place is what the path
  //              over the scene says, for one that happens somewhere else; a single step can have its own
  //   locations: { id, label, scene, scale, info, sources, map?, parent?, subtitle?, requires?, lockHint?,
  //                outside?, enter?, deeper?, arrive?, leaveGuard?, livingBg?, ambientFx?, starWindow? }
  //              scale      size shown on the strip, as a power of ten in meters (0 = 1 meter, -2 = 1 centimeter)
  //              parent     makes it a sub-area, listed under its parent on the map once visited
  //              outside    the normal-size scene; the map button does not work there
  //              enter      { to, x, y, label, requires?, warn?, cutscene? }  how you get inside
  //                         You shrink once per case. It stays shut until every needed clue and every
  //                         tool given at the outside location is found; Dot uses their `nudge` lines.
  //              deeper     { to, x, y, label }                x and y are percent of the scene
  //              arrive     cutscene played the first time you get there
  //              leaveGuard { source, unlessFlag, requires?, atOnce? }  plays before you may leave.
  //                         With atOnce it doesn't wait for that: it plays here as soon as `requires` is met
  //   sources:   { type, who | speaker, label, tool?, temper?, startMood?, requires?, bye?, nodes }
  //              type is conversation, examination, terminal, archive or tape (an old recording)
  //              tool puts it in the tool tray instead of the button grid
  //              nodes begin at `start`. On a return visit a character opens with `again`, or with
  //              `done` once every question on offer has been heard to the end
  //   nodes:     { text, options? | follow? | next? | exitLabel?, revealsClue?, givesTool?, setsFlag?, moodShift?,
  //                locksSource?, fx?, glow?, signal?, scene?, move?, scale?, auto?, glitch?, steady?, blink?, unlit?, remember?, countsAs?, type?, teach?,
  //                sceneFx?, sceneFxAfter?, cue?, cueAfter?, windup? }
  //              cue tells the moving parts of the picture (data/live.js) that something happens; cueAfter does it once
  //              the words are out, and '-name' takes a cue back. windup: { cue, ms } plays it in the old picture
  //              first, before the change to this step's `scene`. move: 'slow' turns one picture into the next over a few seconds
  //              text is a string, or a list of [who, line] pairs; who '' is a stage direction
  //              A BEAT in speech or narration is a new line (\n), which also pauses the typing:
  //                'Bureau, we grow tomatoes.\nOh.\nYOU grow tomatoes.'
  //              EMPHASIS is capitals on the one word that carries it, and rarely.
  //              options: { label, goto, requires? }; goto '__exit__' ends the talk
  //              follow: options offered first, ahead of the start node's options
  //              CLUE DEPTH: put a clue at least two choices in, so asking once is not enough.
  //              For a test, picking the tool is the first choice and where to aim is the second.
  //              BUTTON WORDS: `next` shows a "Continue" button unless exitLabel gives it better words.
  //                Someone just spoke to you: answer them in your own words ('And you are?').
  //                You are about to do something: say what ('Walk up to the machine.').
  //                Nobody is waiting on you (a tape, time passing, a scene you only watch): Continue.
  //                A reply must fit the next line, and must not sound like a choice that changes things.
  //              a node with no options, next or exitLabel offers the start node's options again
  //              fx: { color, label, wash?, picture?, rise?, across?, labelHigh?, gauge?, needle?, count?, live? } plays over the scene. With a picture, a version of the
  //              scene showing the result rises into view. rise: [from, to] limits that
  //              to where the change is, in % down the scene, so it doesn't rush by (the label hides everything below 76;
  //              labelHigh: true moves the label to the top). across: 'right' or 'left' brings it in that way instead. With a gauge, a dial
  //              appears and its needle swings to that level, 0 (empty) to 1 (full); gaugeFrom: 0.5 starts it halfway, and gaugeEnd: 'tremble' or 'bend' is
  //              what the needle does when it gets there. With a needle, a
  //              compass appears and points that way, in degrees: 0 is right, 90 is up. With a count, a
  //              counter runs up to that number. With none of these, the
  //              scene gets a wash of color; wash: false shows only the label
  //              scene/move/scale change the picture: move is cut, wobble, shrink or grow
  //              signal: 'slow' puts a long silence and one big vine before the first line
  //              glitch: once typed, the text breaks up and this many characters of static follow it
  //              steady: letters up to the end of this phrase never change; the damage grows after it
  //              unlit: the picture beside the text is dark, and lights up at the next step without this
  //              blink: the picture beside the text goes dark and comes back this many times
  //              remember: { name: value } is kept in the save for later cases, which read it with
  //              requires: { remembered: { name: value } }
  //              countsAs: 'source.step' marks another step as heard too, so it isn't offered as new
  //              auto: go to `next` by itself after this many milliseconds
  // The effect settings are described in js/effects.js, the requires rules in js/engine.js.
  cases: [
    // ════════════════════════════════════════════════════════════════
    {
      id: 'prologue',
      tag: 'Prologue',
      name: 'The Office Plant',
      stop: { place: 'The Bureau', after: '“Gerald” is growing new roots. One person waters him. It is not the Director.' },
      ranksUp: false,
      intro: 'orientation', ending: 'ending', epilogue: 'phone',
      beforeEnding: { cutscene: 'missed_can', unlessFlag: 'heard_we' },   // for a player who solves it without talking to the root cell
      clues: [
        { id: 'droop',      text: '“Gerald” is drooping, and his lower leaves are yellow.', nudge: 'Look at the patient.\nProperly.\nAll the way down.' },
        { id: 'cans',       text: 'Four different people water “Gerald.” Each has their own can.', nudge: 'Everyone in that lobby is very proud of something. Look behind the pot.' },
        { id: 'roots_weak', text: 'A root cell says it can’t breathe. It needs air to work.', nudge: 'Somebody in the roots would like a word.' },
        { id: 'no_oxygen',  text: 'Water fills the gaps in the soil. The sniffer finds almost no oxygen.', nudge: 'You’ve got a sniffer.\nSniff something. Down by the roots.' },
        { id: 'leaf_limp',  text: 'The leaf cells are limp. They say hardly any water comes up.', nudge: 'You’ve got a map. Try upstairs.' },
        { id: 'dim',        text: 'The lobby is dim. “Gerald” gets light from one lamp.', bonus: true,
          extra: { requires: { nodeVisited: 'leaf_cell.light' }, text: '“Gerald” was healthy in this light for years.' } },
      ],
      cutscenes: {
        orientation: {
          speaker: 'Orientation tape', sprites: { icon: 'sprites/object/prologue/tape.png' }, place: 'The Bureau › Training room',
          nodes: {
            start: {
              scene: 'sprites/scene/prologue/training_screen.png', unlit: true,   // the TV is off, and so is its light on the room
              text: [['', 'Your first day at the Cellular Investigation Bureau.\nThe ad said “Small positions available.”\nYou took it to mean part-time.'],
                     ['', 'The Bureau looks into sick plants. Nobody has mentioned how FAR into them.'],
                     ['', 'So far they’ve given you a folding chair, a dark room and a tape marked “WATCH FIRST.”']],
              next: 'press', exitLabel: 'Play the tape.',
            },
            press: { unlit: true, cue: 'play', text: 'You press PLAY.\nThe television thinks about it.', next: 'tape', auto: 2000 },
            tape: {
              type: 'tape', glitch: 40, steady: 'We just liked the word.',
              text: 'WELCOME TO THE CELLULAR INVESTIGATION BUREAU.\n\nWe are not a government bureau.\nWe just liked the word.\n\nToday you will be made very small. This is completely— completely— complete',
              next: 'form',
            },
            form: {
              scene: 'sprites/scene/prologue/safety_form.png',
              text: [['', 'TAPE ENDS. A safety form slides in, with a coffee ring over the middle.'],
                     ['', '“I understand that while shrunk I must never, under any circumstances, (coffee ring). Sign here.”']],
              options: [
                { label: 'What’s under the coffee ring?', goto: 'ring' },
                { label: 'What happened to the last trainee?', goto: 'trainee' },
                { label: 'Sign it.', goto: 'sign' },
              ],
            },
            ring:    { text: [['dot', 'Nobody knows.\nWe’ve been photocopying that one for nine years.']], options: [{ label: 'What happened to the last trainee?', goto: 'trainee' }, { label: 'Sign it.', goto: 'sign' }] },
            trainee: { text: [['dot', 'Fine now.']], options: [{ label: 'What’s under the coffee ring?', goto: 'ring' }, { label: 'Sign it.', goto: 'sign' }] },
            sign:    { text: [['dot', 'Good. Most people read it first.\nSlows everything down.']], next: 'dot', exitLabel: 'And you are?' },
            dot:     { text: [['dot', 'I’m Dot.\nI run the machine.\nYou go in, I stay out here and keep an eye on you.\nUsually the left one.\nYour first patient’s in the lobby.']], exitLabel: 'Go to the lobby.' },
          },
        },
        dock: {
          speaker: 'Loading dock', sprites: { icon: 'sprites/object/prologue/loading_dock.png' },
          nodes: {
            start: {
              scene: 'sprites/scene/prologue/loading_dock.png',
              text: [['', 'The machine fills an old dock. Two memos are taped to it.'],
                     ['', '“We don’t know why the translator works.\nPlease stop asking the moss.”'],
                     ['', '“Side effects may include a mild rash and referring to yourself as ‘we.’ We are looking into it.”']],
              next: 'pallet', exitLabel: 'Walk up to the machine.',
            },
            pallet: {
              text: [['dot', 'Stand on the pallet.\nBetween the crates.\nElbows in.']],
              options: [
                { label: 'Is there a setting for people?', goto: 'people' },
                { label: 'How long does it last?', goto: 'long' },
                { label: 'There’s moss in this translator?', goto: 'moss' },
                { label: 'Elbows in.', goto: 'drop' },
              ],
            },
            people: { text: [['dot', 'There’s “Cabbage, large.”\nYou’ll be fine.']], next: 'pallet_again', exitLabel: 'Cabbage. Right.' },
            long:   { text: [['dot', 'A few hours.\nSo don’t move in.']], next: 'pallet_again', exitLabel: 'I wasn’t planning to.' },
            moss:   { text: [['dot', 'There’s moss in most things, if you wait.']], next: 'pallet_again', exitLabel: 'I’ll stop asking.' },
            pallet_again: {
              text: [['dot', 'Ready?']],
              options: [
                { label: 'Is there a setting for people?', goto: 'people' },
                { label: 'How long does it last?', goto: 'long' },
                { label: 'There’s moss in this translator?', goto: 'moss' },
                { label: 'Elbows in.', goto: 'drop' },
              ],
            },
            drop: {
              scene: 'sprites/scene/prologue/water_drop.png', move: 'shrink', scale: -3, windup: { cue: 'charge', ms: 1900 },   // the coils light up and the lights dip
              text: [['', 'The lights dim across the building. You’re floating in a drop of water. A giant eye looks in.'],
                     ['dot', 'There you are. Hold on to something.'],
                     ['', 'You look around.\nIt’s a drop of water.'],
                     ['dot', 'There’s nothing to hold on to.']],
              next: 'dropper', exitLabel: 'Hold on to nothing.',
            },
            dropper: {
              scene: 'sprites/scene/prologue/eyedropper.png', move: 'wobble',
              text: 'The eyedropper lifts you up, carries you to the lobby, and lets go over the soil in “Gerald’s” pot. You sink past grains the size of houses.',
              exitLabel: 'Sink.',
            },
          },
        },
        arrive_roots: {
          speaker: 'Roots', sprites: { icon: 'sprites/object/prologue/roots.png' },
          nodes: {
            start: {
              text: [['', 'You stop at a forest of pale threads. Fine root hairs stretch into the soil, and every gap between the grains is full of still water. Some root tips are brown.'],
                     ['dot', 'You’re at the root hairs.\nThat’s the drinking end.\nThere’s a map on your left now, if you’d like to know where you are.\nI always do.'],
                     ['dot', 'And that’s the Gas sniffer.\nBig button.\nPoint it at a gap in the soil.\nIt tells you what’s in the air, if there is any.']],
              givesTool: 'sniffer', exitLabel: 'Look around.',
            },
          },
        },
        fourth_can: {
          who: 'root_cell',
          nodes: {
            start: {
              glow: 'We', setsFlag: 'heard_we', countsAs: 'root_cell.long',
              text: [['root_cell', 'It’s been like this since the fourth can.\nWe remember the fourth can.'],
                     ['you', 'Dot?\nIt’s one cell. It just said “we.”'],
                     ['dot', 'It does that.'],
                     ['', 'A pen scratches. Dot is writing it down, with the time.']],
              exitLabel: 'Carry on.',
            },
          },
        },
        // The same moment for a player who never spoke to the root cell. It plays just before the ending.
        missed_can: {
          who: 'root_cell',
          nodes: {
            start: {
              scene: 'sprites/scene/prologue/roots.png', scale: -4,
              glow: 'We', setsFlag: 'heard_we',
              text: [['', 'On your way out, one of the root cells speaks up.'],
                     ['root_cell', 'It’s been like this since the fourth can.\nWe remember the fourth can.'],
                     ['you', 'Dot?\nIt’s one cell. It just said “we.”'],
                     ['dot', 'It does that.'],
                     ['', 'A pen scratches. Dot is writing it down, with the time.']],
              exitLabel: 'Carry on.',
            },
          },
        },
        ending: {
          speaker: 'The lobby', sprites: { icon: 'sprites/object/prologue/lobby.png' },
          nodes: {
            start: {
              scene: 'sprites/scene/prologue/lobby.png', move: 'grow', scale: 0,
              text: [['', 'You ride a droplet off the edge of a leaf. You’re standing in the lobby, damp.'],
                     ['you', 'Everyone’s been watering him.\nAll FOUR of you.'],
                     ['', 'Len and the Director look at each other.'],
                     ['len', 'YOU water him?'],
                     ['halloway', 'I water him beautifully.']],
              next: 'sign', exitLabel: 'That’s the trouble.',
            },
            sign: {
              scene: 'sprites/scene/prologue/lobby_one_can.png',
              text: [['', 'Three cans go in a cupboard. Dot tips out the saucer and tapes up a sign: ONE PERSON. WHEN DRY. NOT YOU, DIRECTOR.'],
                     ['dot', 'He’s lost some roots. Give him a few weeks to grow new ones.\nYou passed, by the way.']],
              options: [
                { label: 'Was there a chance I wouldn’t?', goto: 'chance' },
                { label: 'Who else was applying?', goto: 'who' },
              ],
            },
            chance: { text: [['dot', 'There was a chance you’d be a cabbage.']], exitLabel: 'What did we learn?' },
            who:    { text: [['dot', 'Gerald.']], exitLabel: 'What did we learn?' },
          },
        },
        phone: {
          speaker: 'The phone', sprites: { icon: 'sprites/object/prologue/phone.png' },
          nodes: {
            start: {
              scene: 'sprites/scene/prologue/front_desk_phone.png',
              text: [['', 'The phone rings. Len answers it.'], ['len', 'Bureau, we grow tomatoes.\nOh.\nYOU grow tomatoes.']],
              exitLabel: 'Take the case.',
            },
          },
        },
      },
      locations: [
        {
          id: 'lobby', label: 'Lobby', outside: true, scale: 0,
          scene: 'sprites/scene/prologue/lobby.png',
          info: 'The plant at normal size, and the people who love him too much.',
          map: { box: [330, 14, 130, 34] },
          enter: {
            to: 'root', x: 50, y: 66, label: '“Gerald”: go inside', button: 'Shrink device', cutscene: 'dock',
            requires: { nodeVisited: 'gerald.start' }, warn: 'Say hello to the patient first. It’s only polite.',
          },
          sources: {
            gerald: {
              type: 'examination', speaker: '“Gerald”', sprites: { icon: 'sprites/object/prologue/gerald.png' }, label: 'Look at “Gerald”',
              nodes: {
                start: {
                  text: '“Gerald” is a peace lily in a very large pot. His leaves hang straight down.',
                  options: [{ label: 'Look closer at the leaves.', goto: 'leaves' }, { label: 'Check the lamp.', goto: 'lamp' }, { label: 'Look behind the pot.', goto: 'pot' }],
                },
                leaves: { text: 'Limp, every one. The top ones are still green.', follow: [{ label: 'Lift them and look underneath.', goto: 'lower' }] },
                lower:  { text: 'The lower and inner leaves have gone yellow. Below them, the soil is dark and shiny.', revealsClue: 'droop' },
                lamp:   { text: 'One lamp.\nIt buzzes.', follow: [{ label: 'Look for a window.', goto: 'window' }] },
                window: { text: 'There isn’t one. The lamp is all he gets, and it flickers when someone uses the microwave.', revealsClue: 'dim' },
                pot:    { text: 'Watering cans, lined up neatly. More than one plant needs.', follow: [{ label: 'Read the labels on the cans.', goto: 'labels' }] },
                labels: { text: 'Four cans. The labels say LEN, ACCOUNTING, NIGHT SHIFT and, in gold paint, DIRECTOR.', revealsClue: 'cans' },
              },
            },
            len: {
              type: 'conversation', who: 'len', label: 'Talk to Len', temper: 'patient',
              nodes: {
                again: { text: 'Any news?\nI’ve been watching him.\nHe hasn’t moved.' },
                done:  { text: 'That’s all I’ve got, doctor. I’ll just stand here and worry.' },
                start: {
                  text: 'You’re the new doctor!\nPlease help him.\nI do everything I can.\nI water him every Monday, and when he droops I give him a little extra.',
                  options: [
                    { label: 'Does anyone else water him?', goto: 'anyone' },
                    { label: 'Have you thought about watering him less?', goto: 'less' },
                    { label: 'What does the Bureau do, exactly?', goto: 'bureau' },
                  ],
                },
                anyone: { text: 'Here? No.\nIf I didn’t remember, nobody would.' },
                less:   { text: '(hurt) Less?\nHe’s drooping. That’s how they ASK.', moodShift: -1 },
                bureau: { text: 'We go inside plants and ask them what’s wrong.\nIf the phone rings and it’s the SAA, we grow tomatoes.' },
              },
            },
            halloway: {
              type: 'conversation', who: 'halloway', label: 'Talk to Halloway', temper: 'patient',
              nodes: {
                again: { text: 'Back already?\nSplendid.\nAsk me anything.' },
                done:  { text: 'That’s everything I know about plants.\nIt’s quite a lot, considering.' },
                start: {
                  text: 'Dr. {name}!\nWelcome to the finest plant interior agency on Earth.\nThere may be only one.\nWe’ve stopped checking.',
                  options: [
                    { label: 'What happened to Gerald?', goto: 'gerald' },
                    { label: 'How does the shrinking machine work?', goto: 'machine' },
                    { label: 'And the translator?', goto: 'translator' },
                  ],
                },
                gerald:  { text: 'A mystery.\nI water him myself, every Wednesday. Leadership is about the small things.' },
                machine: { text: [['halloway', 'Beautifully!\nWe built it to mail cabbages.\nShrink a truckload, post it in an envelope.\nRevolutionary.'],
                                  ['dot', 'Then they grew back.\nIn the envelopes.'],
                                  ['halloway', 'We learned a great deal about envelopes.']] },
                translator: { text: [['halloway', 'Our proudest invention.'], ['dot', 'We found it in a field.'], ['halloway', 'Our proudest finding.']] },
              },
            },
          },
        },
        {
          id: 'root', label: 'Roots', scale: -4, arrive: 'arrive_roots', map: GERALD_ROOT,
          scene: 'sprites/scene/prologue/roots.png',
          info: 'Fine hairs pull water in from the soil. Roots are alive, so they need air as well.',
          leaveGuard: { source: 'fourth_can', unlessFlag: 'heard_we', requires: { nodeVisited: 'root_cell.start' } },
          sources: {
            root_cell: {
              type: 'conversation', who: 'root_cell', label: 'Talk to a root cell', temper: 'patient',
              nodes: {
                again: { text: 'Oh. You again.\nForgive me if I don’t wave.' },
                done:  { text: 'That’s all I have the breath for.\nSorry.' },
                start: {
                  text: 'Oh. A visitor.\nSorry. I’d get up, but I haven’t the strength.',
                  options: [
                    { label: 'What’s wrong?', goto: 'wrong' },
                    { label: 'But you’re surrounded by water. Can’t you drink?', goto: 'drink' },
                    { label: 'How long has it been like this?', goto: 'long' },
                  ],
                },
                wrong: { text: 'I can’t breathe.', follow: [{ label: 'Roots need to breathe?', goto: 'air' }] },
                air:   { text: 'Of course I do.\nI need air to make energy, and I need energy to work.\nThe water never drains long enough for the air to come back.', revealsClue: 'roots_weak' },
                drink: { text: 'Have you ever tried to drink while holding your breath for a month?', follow: [{ label: 'Why are you holding your breath?', goto: 'air' }] },
                long: {
                  text: [['root_cell', 'Since the fourth can.\nWe remember the fourth can.'],
                         ['you', 'Dot?\nIt’s one cell. It just said “we.”'],
                         ['dot', 'It does that.'],
                         ['', 'A pen scratches. Dot is writing it down, with the time.']],
                  glow: 'We', setsFlag: 'heard_we',
                },
              },
            },
            root_sniffer: {
              type: 'examination', tool: 'sniffer', speaker: 'Gas sniffer',
              bye: 'Put it away.',
              nodes: {
                start: { text: 'The sniffer blinks, ready. Where do you point it?',
                  options: [{ label: 'At a brown root tip.', goto: 'tip' }, { label: 'At a gap in the soil.', goto: 'gap' }] },
                tip: { text: [['', 'It puffs at the root and shows nothing at all.'], ['dot', 'It sniffs AIR.\nThat’s a root.']] },
                gap: { text: 'The gap is full of water. The sniffer puffs, and the needle barely moves.', revealsClue: 'no_oxygen',
                  fx: { color: '#59c8e8', label: 'Oxygen gauge: nearly empty', gauge: 0.06 } },
              },
            },
          },
        },
        {
          id: 'leaf', label: 'Leaf', scale: -5, map: GERALD_LEAF,
          scene: 'sprites/scene/prologue/leaf.png',
          info: 'Leaves make the plant’s food from light. They stay firm only when enough water reaches them.',
          sources: {
            leaf_cell: {
              type: 'conversation', who: 'leaf_cell', label: 'Talk to a leaf cell', temper: 'patient',
              nodes: {
                again: { text: 'Was that rain?\nNo.\nIt’s you.' },
                done:  { text: 'I’ve told you everything. Do send some water, if you find any.' },
                start: {
                  text: 'Is it raining?\nPlease say it’s raining.',
                  options: [
                    { label: 'You’re thirsty?', goto: 'thirsty' },
                    { label: 'Is it the light in here?', goto: 'light' },
                    { label: 'There’s plenty of water in the soil.', goto: 'plenty' },
                  ],
                },
                thirsty: { text: 'I’m empty.\nI used to be round.', follow: [{ label: 'What happened to your water?', goto: 'water' }] },
                water:   { text: 'It used to come up all day long. Hardly any comes up now, so I’ve gone limp.', revealsClue: 'leaf_limp' },
                light:   { text: 'The lamp?\nIt’s gloomy, but I’ve lived with it for years.\nLight was never the trouble.' },
                plenty:  { text: 'Then somebody downstairs has stopped sending it.' },
              },
            },
            leaf_sniffer: {
              type: 'examination', tool: 'sniffer', speaker: 'Gas sniffer',
              nodes: { start: { text: [['', 'The needle swings right up. There is plenty of air in here.'], ['dot', 'Fine up there, then. Try the other end of him.']],
                fx: { color: '#59c8e8', label: 'Oxygen gauge: full', gauge: 1 }, exitLabel: 'Put it away.' } },
            },
          },
        },
      ],
      mapLabel: 'Plant map: “Gerald”', mapImage: 'sprites/map/gerald.png',
      hints: {
        low:  'He looks thirsty. Go and see if the soil agrees.',
        mid:  'Roots need more than water. Try the sniffer down there.',
        full: 'Too much of something kind.\nCount the cans.',
      },
      chain: {
        intro: 'Three gaps. What started it, what that did, and what we saw in the lobby. Put them in order and I’ll sound surprised.',
        wrongOrder: 'All true. Now tell it from the beginning.',
        slots: [
          { label: 'What started it', accept: ['cans'], otherwise: 'That’s part of it, but it isn’t the start. What came before?',
            wrong: { leaf_limp: 'Thirsty is how it ends. What happened first?', dim: 'Same lamp for years. Something else changed.' } },
          { label: 'What that did', accept: ['no_oxygen', 'roots_weak'], otherwise: 'That doesn’t join the two ends up. What went wrong in the soil?',
            wrong: { leaf_limp: 'That’s the thirst. What stopped the water coming up?', dim: 'Same lamp for years. Something else changed.' } },
          { label: 'What we see', accept: ['droop'], otherwise: 'True, but what did we see from the lobby?',
            wrong: { leaf_limp: 'True, but nobody in the lobby can see a leaf cell. What did you notice first?' } },
        ],
      },
      explanation: {
        title: 'Drowning in Kindness',
        body: 'Roots need oxygen as well as water. When soil stays soaked, the air is pushed out and the fine roots are damaged. They can’t take up water, so the plant wilts while standing in it. That’s why a droopy plant isn’t always a thirsty one.',
        funFact: 'Rice can stand in water for months. It grows air channels from its leaves down to its roots, like snorkels.',
      },
    },

    // ════════════════════════════════════════════════════════════════
    {
      id: 'tomato',
      tag: 'Case 1',
      name: 'The Thirsty Tomato',
      stop: { place: 'Greenhouse', after: 'One tomato lost, forty saved. The soil is new. Ines has told her neighbor twice.' },
      intro: 'van', ending: 'ending', epilogue: 'report',
      startTools: ['sniffer'],
      clues: [
        { id: 'one_sided', text: 'The left side is yellow and limp. The right side looks almost normal.', nudge: 'Look at the plant.\nThe WHOLE plant.\nFrom out here.' },
        { id: 'waters',    text: 'Ines waters every morning, even when the soil is still damp.', nudge: 'Ask Ines about her routine.\nNicely.' },
        { id: 'dye_stops', text: 'On the sick side, the Dye stops partway up the stem.', nudge: 'Follow the water. You’ll need something that shows up in it.' },
        { id: 'oxygen_ok', text: 'Down by the roots, the sniffer finds plenty of oxygen.', nudge: 'You’ve still got the sniffer.\nTry it down by the roots.' },
        { id: 'stranger',  text: 'Rhizo saw a stranger wake in the soil, slip into a root, and climb.', nudge: 'Somebody down in the roots keeps an eye on who comes and goes.' },
        { id: 'blocked',   text: 'Threads and amber plugs fill the water pipe. The threads glow in the Stain.', nudge: 'The water stops somewhere.\nGet into the pipe and see what’s in there.' },
        { id: 'pores',     text: 'Every leaf pore on the sick side is shut.', nudge: 'Nobody’s asked the leaves yet. There’s always somebody on duty up there.' },
        { id: 'old_soil',  text: 'The pot and soil are from last year. That tomato drooped too.', bonus: true },
        { id: 'plugs',     text: 'A stem cell pushed plugs into the pipe to wall something in.', bonus: true },
      ],
      cutscenes: {
        drive: {
          speaker: 'The van', sprites: { icon: 'sprites/object/ch1/van.png' },
          nodes: {
            start: {
              text: [['', 'An old delivery van. The map in the glove box is older. On the side, CABBAGES BY POST is painted over, badly.'],
                     ['dot', 'Tomato grower.\nOne plant’s failing and she’s got forty more in the same greenhouse.\nThe SAA told her six weeks.']],
              options: [
                { label: 'And us?', goto: 'us' },
                { label: 'Are we allowed to compete with the SAA?', goto: 'saa' },
              ],
            },
            us:  { text: [['dot', 'We told her twenty minutes.\nNobody else has called.']], options: [{ label: 'Are we allowed to compete with the SAA?', goto: 'saa' }, { label: 'Get the machine.', goto: '__exit__' }] },
            saa: { text: [['dot', 'We grow tomatoes, remember.\nToday it’s nearly true.']], options: [{ label: 'And what did we tell her?', goto: 'us' }, { label: 'Get the machine.', goto: '__exit__' }] },
          },
        },
        van: {
          speaker: 'The van', sprites: { icon: 'sprites/object/ch1/van.png' },
          nodes: { start: { scene: 'sprites/scene/ch1/van.png', text: 'The van stops outside a long glass greenhouse. The hand brake is a brick.', exitLabel: 'Go in.' } },
        },
        dropper: {
          speaker: 'Eyedropper', sprites: { icon: 'sprites/object/ch1/eyedropper.png' },
          nodes: {
            start: {
              scene: 'sprites/scene/ch1/eyedropper.png', move: 'shrink', scale: -3,
              text: [['', 'The lights dim. The dropper comes down.'], ['dot', 'Elbows in.']],
              exitLabel: 'Slip into the cut.',
            },
          },
        },
        arrive_pipe: {
          speaker: 'Water pipe', sprites: { icon: 'sprites/object/ch1/water_pipe.png' },
          nodes: {
            start: {
              text: [['', 'A huge tunnel with ringed walls. Pale threads cross it like cobwebs, with round amber plugs wedged between them.'],
                     ['dot', 'I’ve put the Stain on your belt. It lights up fungus.\nAnd sleeves, so aim away.']],
              givesTool: 'stain', exitLabel: 'Look around.',
            },
          },
        },
        ending: {
          speaker: 'The greenhouse', sprites: { icon: 'sprites/object/ch1/greenhouse.png' },
          nodes: {
            start: {
              scene: 'sprites/scene/ch1/water_pipe.png',
              text: [['dot', 'So it isn’t overwatering.\nThe other forty get just as much, and this one’s only failing on one side.'],
                     ['dot', 'It’s a fungus. Fusarium.\nIt was asleep in the old soil. It got in at the roots and grew up the pipe until the water couldn’t get past.'],
                     ['dot', 'I’d already written “overwatered” on the report.\nIn PEN.']],
              next: 'home', exitLabel: 'Let’s go and tell Ines.',
            },
            home: {
              scene: 'sprites/scene/ch1/greenhouse.png', move: 'grow', scale: 0,
              text: [['', 'You ride a droplet off a leaf on the healthy side and land in the greenhouse at full size.'],
                     ['you', 'It wasn’t the watering.\nA fungus was living in the old soil.\nIt got into the roots and blocked the pipes.'],
                     ['ines', 'So it wasn’t me.']],
              options: [
                { label: 'You watered it just fine.', goto: 'not_you' },
                { label: 'The old soil carried it. Now you know.', goto: 'soil', requires: { clueFound: 'old_soil' } },
              ],
            },
            not_you: { text: [['ines', 'I’m telling my neighbor.\nI’m telling him TWICE.']], next: 'save', exitLabel: 'About this plant...' },
            soil:    { text: [['ines', '...That’s fair.\nNew soil.\nI’ll sell more carnations.']], next: 'save', exitLabel: 'About this plant...' },
            save: {
              text: [['ines', 'Can you save it?'],
                     ['you', 'Not this one.\nOnce the fungus is in the pipes, there’s no cure.\nBut you can save the other forty.']],
              next: 'list', exitLabel: 'Write Ines a list.',
            },
            list: {
              scene: 'sprites/scene/ch1/checklist.png',
              type: 'terminal',
              text: 'TO SAVE THE OTHER FORTY\n\n[ ] Take out the sick plant and its soil.\n[ ] Clean the pot and tools.\n[ ] Start again with fresh soil and a variety bred to resist this fungus.',
              next: 'later',
            },
            later: {
              scene: 'sprites/scene/ch1/weeks_later.png',
              text: 'A few weeks later, a young tomato stands in the same spot, with a label: RESISTANT. SO AM I. INES.',
              exitLabel: 'What did we learn?',
            },
          },
        },
        report: {
          speaker: 'The report', sprites: { icon: 'sprites/object/ch1/report.png' },
          nodes: {
            start: {
              scene: 'sprites/scene/ch1/report.png',
              text: 'The van, at dusk. A form on a clipboard: ANYTHING UNUSUAL?\nA very small box.',
              options: [{ label: 'Leave it blank.', goto: 'blank' }, { label: 'Write “It said hello.”', goto: 'hello' }],
            },
            blank: { text: [['dot', 'You missed a box.\nI’ll put the hello in. The form does ask.']], next: 'drawer', exitLabel: 'Good night, Dot.' },
            hello: { text: [['dot', 'Good.\nMost people leave that box empty.\nI’ll file it with the others.']], next: 'drawer', exitLabel: 'Good night, Dot.' },
            drawer: {
              scene: 'sprites/scene/ch1/drawer.png',
              text: 'Back at the Bureau, after you’ve gone. Dot opens a drawer labeled ODD THINGS, MISC. It’s full of paper slips, years of them, in date order. She adds one more, closes the drawer, and goes to put the kettle on.',
              exitLabel: 'Continue',
            },
          },
        },
      },
      locations: [
        {
          id: 'greenhouse', label: 'Greenhouse', outside: true, scale: 0,
          scene: 'sprites/scene/ch1/greenhouse.png',
          info: 'The plant at normal size, with Ines and forty healthy tomatoes.',
          map: { box: [330, 14, 130, 34] },
          enter: {
            to: 'stem', x: 51, y: 61, label: 'Tomato: go inside', button: 'Shrink device', cutscene: 'dropper',
            requires: { nodeVisited: 'ines.start' }, warn: 'It’s HER tomato.\nAsk first.',
          },
          sources: {
            tomato: {
              type: 'examination', speaker: 'The tomato', sprites: { icon: 'sprites/object/ch1/tomato.png' }, label: 'Look at the tomato',
              nodes: {
                start: {
                  text: 'It droops in its clay pot. A side shoot has just been pruned.',
                  options: [{ label: 'Look at the leaves.', goto: 'leaves' }, { label: 'Check the soil.', goto: 'soil' }, { label: 'Look at the cut.', goto: 'cut' }],
                },
                leaves: { text: 'Yellow and limp.\nSome of them, anyway.', follow: [{ label: 'Compare the two sides.', goto: 'around' }] },
                around: { text: 'The left side is yellow and limp. The right side still looks almost normal.', revealsClue: 'one_sided' },
                soil: { text: [['', 'Damp, dark, and crumbly. The pot has a drain hole.'], ['dot', 'Droopy.\nYellow.\nWet soil.\nWell, that was quick.']] },
                cut:  { text: [['', 'A fresh, wet cut where the side shoot was.'], ['dot', 'That’s a front door.']] },
              },
            },
            ines: {
              type: 'conversation', who: 'ines', label: 'Talk to Ines', temper: 'prickly',
              nodes: {
                again: { text: 'Well? Have you found something, or is it more questions?' },
                done:  { text: 'That’s all I can tell you. The rest is up to the plant.' },
                start: {
                  text: 'If you’re going to say I water too much, there’s a line.\nMy neighbor’s at the front of it.',
                  options: [
                    { label: 'How often do you water?', goto: 'often' },
                    { label: 'You are watering too much.', goto: 'rude' },
                    { label: 'Can I see where the water goes?', goto: 'dye', requires: { moodIsNot: 'annoyed' } },
                    { label: 'Can I see where the water goes?', goto: 'refuse', requires: { not: { moodIsNot: 'annoyed' } } },
                    { label: 'Is anything different about this plant?', goto: 'different' },
                  ],
                },
                often: { text: 'Every morning.\nSame as the other forty, and look at THEM.', follow: [{ label: 'Even when the soil is still damp?', goto: 'damp' }] },
                damp:  { text: 'It’s meant to be damp. I check it with my thumb every morning, and I’ve never had one float away.', revealsClue: 'waters' },
                rude:  { text: 'You’ve been here ONE minute.', moodShift: -1 },
                refuse: { text: 'You’re the expert.\nYOU tell me where it goes.', options: [{ label: 'Please. I’d like to be sure before I say anything else.', goto: 'dye' }, { label: 'Never mind.', goto: '__exit__' }] },
                dye: {
                  text: [['ines', 'Take my blue dye.\nI use it on white carnations.\nStand them in it overnight and they come up blue.\nPays the heating bill.'],
                         ['', 'Dot shrinks a drop of it to match.']],
                  givesTool: 'dye', moodShift: 1,
                },
                different: { text: 'Same seed, same water. The pot’s from last year, soil and all.\nGood soil costs money.', follow: [{ label: 'What grew in it last year?', goto: 'last_year' }] },
                last_year: { text: 'A tomato.\nIt... also did this.\nOh, I don’t like that.', revealsClue: 'old_soil' },
              },
            },
          },
        },
        {
          id: 'stem', label: 'Stem', scale: -4, map: TOMATO_STEM,
          scene: 'sprites/scene/ch1/stem.png',
          info: 'Bundles of water pipes run up from the roots. Sugar comes down beside them.',
          deeper: { to: 'pipe', x: 25, y: 54, label: 'Go deeper: water pipe', button: 'Go deeper' },
          sources: {
            stem_cell: {
              type: 'conversation', who: 'stem_cell', label: 'Talk to a stem cell', temper: 'patient',
              nodes: {
                again: { text: 'Still here? Mind the pipe.' },
                done:  { text: 'I’ve nothing else for you just now. I’ve a pipe to mind.' },
                start: {
                  text: 'Mind the pipe. It’s not at its best.\nI’M not at my best.',
                  options: [
                    { label: 'What’s happening to the water?', goto: 'water' },
                    { label: 'Are you all right?', goto: 'busy', requires: { not: { clueFound: 'blocked' } } },
                    { label: 'You were trying to stop it.', goto: 'wall', requires: { clueFound: 'blocked' } },
                    { label: 'Did the roots drown?', goto: 'drown' },
                  ],
                },
                water: { text: 'It used to roar past.\nNow it dribbles.\nOnly on this side, mind you. The far side is smug about it.' },
                busy:  { text: 'I’m busy. I’ve been pushing plugs into the pipe all week.\nDon’t ask me why.\nGo and look.' },
                wall:  { text: 'Something was climbing.\nI tried to wall it in.', follow: [{ label: 'Did it work?', goto: 'late' }] },
                late:  { text: 'I think I was too late, and now I’m in the way as well.', revealsClue: 'plugs' },
                drown: { text: 'Not that I’ve heard.\nAsk downstairs.' },
              },
            },
            stem_dye: {
              type: 'examination', tool: 'dye', speaker: 'Dye',
              bye: 'Put it away.',
              nodes: {
                start: { text: 'One blue drop, ready to go. Which pipe gets it?',
                  options: [{ label: 'A bright pipe on the right.', goto: 'right' }, { label: 'A dull pipe on the left.', goto: 'left' }] },
                right: { text: [['', 'Blue rushes up the pipe and out of sight.'], ['dot', 'That’s what it’s meant to look like.']],
                  fx: { color: '#3b8cff', label: 'Dye: rises up the right side', picture: 'sprites/scene/ch1/stem_dye_right.png', rise: [76, 0] } },
                left: {
                  text: [['', 'The blue climbs, slows, and stops.'],
                         ['dot', 'It got partway and quit.\nGo deeper, if you want to see where. Use the dial on your suit.\nGently.\nThe last trainee was not gentle.']],
                  revealsClue: 'dye_stops', fx: { color: '#3b8cff', label: 'Dye: climbs the left side, then stops', picture: 'sprites/scene/ch1/stem_dye_left.png', rise: [76, 40] } },
              },
            },
            stem_stain: {
              type: 'examination', tool: 'stain', speaker: 'Stain',
              nodes: { start: { text: [['', 'A faint purple glow, somewhere behind the pipe wall. Nothing clear from out here.'], ['dot', 'Get inside the pipe with it.']],
                fx: { color: '#b05cff', label: 'Stain: a faint glow inside the pipe', live: 'stain_behind' }, exitLabel: 'Put it away.' } },
            },
          },
        },
        {
          id: 'pipe', parent: 'stem', label: 'Water pipe', scale: -5, arrive: 'arrive_pipe',
          requires: { clueFound: 'dye_stops' }, lockHint: 'There are a lot of pipes. Find out where the water stops first, then I’ll let you near the dial.',
          scene: 'sprites/scene/ch1/water_pipe.png',
          info: 'A water pipe is made of cells that died and left their walls behind. It carries water, but it has no voice.',
          leaveGuard: { source: 'past', unlessFlag: 'heard_hello', requires: { clueFound: 'blocked' }, note: 'The translator’s light blinks. Something past the blockage.' },
          sources: {
            threads: {
              type: 'examination', speaker: 'The threads', sprites: { icon: 'sprites/object/ch1/threads.png' }, label: 'Examine the threads',
              nodes: { start: { text: [['', 'The translator flickers.'], ['translator', '(chewing)'], ['dot', 'It’s not a talker, that one.']], exitLabel: 'Step back.' } },
            },
            past: {
              type: 'examination', speaker: 'Past the blockage', sprites: { icon: 'sprites/object/ch1/water_pipe.png' }, label: 'Look past the blockage', requires: { clueFound: 'blocked' },
              nodes: {
                start: {
                  scene: 'sprites/scene/ch1/empty_pipe.png',
                  text: [['', 'You squeeze between two plugs. Beyond them the pipe is empty and dark.\nNo threads. No cells.\nThe translator’s little light goes out.'],
                         ['dot', 'Nothing alive up there. You’ll get no signal at all.']],
                  next: 'hello', auto: 3000,
                },
                hello: {
                  text: [['translator', 'Hello.']], signal: 'slow',
                  options: [{ label: 'Dot? Who was that?', goto: 'who' }, { label: '...Hello?', goto: 'who' }],
                },
                who: {
                  setsFlag: 'heard_hello',
                  text: [['', 'There’s no answer.\nThe light goes out again.'],
                         ['dot', '(writing) No idea. “Hello.”\nEmpty pipe, nobody home. Noted.\nIt does come out with things. Shall we get on?']],
                  exitLabel: 'Squeeze back.',
                },
              },
            },
            pipe_stain: {
              type: 'examination', tool: 'stain', speaker: 'Stain',
              bye: 'Put it away.',
              nodes: {
                start: { text: 'The Stain is loaded. Where do you aim?',
                  options: [{ label: 'At the round amber plugs.', goto: 'plugs' }, { label: 'At the pale threads.', goto: 'threads' }, { label: 'At your sleeve.', goto: 'sleeve' }] },
                plugs:   { text: [['', 'The plugs stay amber.'], ['dot', 'No glow.\nWhatever they are, they’re not fungus.']], fx: { color: '#e0a030', label: 'Stain: the plugs stay amber' } },
                threads: { text: 'The threads blaze purple, all the way down toward the roots. The round plugs between them stay amber.', revealsClue: 'blocked',
                  fx: { color: '#b05cff', label: 'Stain: threads glow purple, plugs stay amber', picture: 'sprites/scene/ch1/water_pipe_stained.png' } },
                sleeve:  { text: [['', 'Your sleeve glows faintly purple.'], ['dot', 'I DID say.']], fx: { color: '#b05cff', label: 'Stain: your sleeve, glowing' } },
              },
            },
            pipe_dye: {
              type: 'examination', tool: 'dye', speaker: 'Dye',
              nodes: { start: { text: [['', 'The blue pools against the plugs and goes no further.'], ['dot', 'You knew that already.']],
                fx: { color: '#3b8cff', label: 'Dye: pools against the plugs', picture: 'sprites/scene/ch1/water_pipe_dye.png', rise: [76, 63] }, exitLabel: 'Put it away.' } },
            },
          },
        },
        {
          id: 'root', label: 'Roots', scale: -4, map: TOMATO_ROOT,
          scene: 'sprites/scene/ch1/roots.png',
          info: 'Fine hairs pull water in from the soil, among countless microbes. Some of them are good company.',
          sources: {
            rhizo: {
              type: 'conversation', who: 'rhizo', label: 'Talk to Rhizo', temper: 'prickly',
              nodes: {
                again: { text: 'You again, small one.\nI am still trading.' },
                done:  { text: 'You have had all my answers. Go gently.\nThat is manners too.' },
                start: {
                  text: 'Slowly, small one.\nI am old, and I am in the middle of a trade.',
                  options: [
                    { label: 'What are you trading?', goto: 'trade' },
                    { label: 'Are you what’s hurting this plant?', goto: 'accuse' },
                    { label: 'Has anyone else come through here?', goto: 'stranger' },
                  ],
                },
                trade:  { text: 'Minerals, for sugar. I give, the root gives.\nThat is manners.' },
                accuse: { text: 'I have fed this root since it was a hair. (The threads tighten.)\nAsk again, politely.', moodShift: -1 },
                stranger: { text: 'A stranger.\nNo cousin of mine.\nIt did not trade.', follow: [{ label: 'Where did it come from?', goto: 'climbed' }] },
                climbed:  { text: 'It was asleep in this soil before the root arrived. It slipped in where a new side root was breaking through.\nThen it climbed.', revealsClue: 'stranger' },
              },
            },
            root_sniffer: {
              type: 'examination', tool: 'sniffer', speaker: 'Gas sniffer',
              bye: 'Put it away.',
              nodes: {
                start: { text: 'The sniffer blinks, ready. Where do you point it?',
                  options: [{ label: 'At the violet threads.', goto: 'threads' }, { label: 'At a gap in the soil.', goto: 'gap' }] },
                threads: { text: [['rhizo', 'I beg your pardon.'], ['dot', 'Not at people.']] },
                gap: { text: [['', 'The needle climbs nearly to the top.'], ['dot', 'Plenty of oxygen.\nI’ll write that down.']], revealsClue: 'oxygen_ok',
                  fx: { color: '#59c8e8', label: 'Oxygen gauge: nearly full', gauge: 0.9 } },
              },
            },
            root_dye: {
              type: 'examination', tool: 'dye', speaker: 'Dye',
              nodes: { start: { text: [['', 'The blue slides into the root hairs and away upward. The roots are drinking.'], ['dot', 'In it goes.\nTry higher up.']],
                fx: { color: '#3b8cff', label: 'Dye: goes in and up', picture: 'sprites/scene/ch1/roots_dye.png', rise: [76, 2] }, exitLabel: 'Put it away.' } },
            },
          },
        },
        {
          id: 'leaf', label: 'Leaf', scale: -5, map: TOMATO_LEAF,
          scene: 'sprites/scene/ch1/leaf.png',
          info: 'Leaves make food from light. Tiny pores underneath let air in and water out.',
          sources: {
            garda: {
              type: 'conversation', who: 'garda', label: 'Talk to Garda', temper: 'patient',
              nodes: {
                again: { text: 'Back again?\nPore’s still closed.' },
                done:  { text: 'That’s my full statement.\nMove along.' },
                start: {
                  text: 'Pore’s closed.\nNo air in, no water out.\nI don’t make the rules.\nI AM the rules.',
                  options: [
                    { label: 'Why did you close it?', goto: 'why' },
                    { label: 'Doesn’t the plant need air?', goto: 'air' },
                    { label: 'Is it like this on the other side?', goto: 'other' },
                  ],
                },
                why:   { text: 'Standard procedure.', follow: [{ label: 'Procedure for what?', goto: 'shut' }] },
                shut:  { text: 'Water leaves through me.\nThat’s what pulls the next lot up.\nWhen nothing’s coming, I shut.\nSo does every pore on this side.', revealsClue: 'pores' },
                air:   { text: 'It does. No air, no sugar.\nSo I’d like this fixed before lunch.' },
                other: { text: 'The other side is open for business.\nI hear about it CONSTANTLY.' },
              },
            },
            leaf_sniffer: {
              type: 'examination', tool: 'sniffer', speaker: 'Gas sniffer',
              nodes: { start: { text: [['', 'The needle settles in the middle. Nothing strange in the air.'], ['dot', 'That tells us it’s a leaf.']],
                fx: { color: '#59c8e8', label: 'Oxygen gauge: ordinary', gauge: 0.5 }, exitLabel: 'Put it away.' } },
            },
          },
        },
      ],
      mapLabel: 'Plant map: tomato', mapImage: 'sprites/map/tomato.png',
      hints: {
        low:  'It’s a big plant from in there. Start with the roots, then see how the water’s getting on.',
        mid:  'One side’s fine and one side isn’t. Follow the water and see where it quits.',
        full: 'You’ve got everything you need. Start at the bottom and follow it up.\nRoots, pipe, leaves.',
      },
      chain: {
        intro: 'Three gaps again. What started it, what that did, and what Ines saw from the greenhouse.',
        wrongOrder: 'All true. Now tell it from the beginning.',
        slots: [
          { label: 'What started it', accept: ['stranger'], otherwise: 'That’s true, but it isn’t the start. What came before?',
            wrong: {
              waters: [
                { requires: { clueFound: 'dye_stops' }, text: 'Then why did the dye stop halfway?\nLook again.' },
                { requires: { clueFound: 'oxygen_ok' }, text: 'Then why is there so much oxygen by the roots?\nLook again.' },
                { text: 'The other forty get the same.\nWhy are THEY standing up?' },
              ],
              blocked: 'And how did that get into a pipe?\nAsk around by the roots.',
              old_soil: 'Two tomatoes, same soil. So what was IN it?\nAsk around by the roots.',
              oxygen_ok: 'That sounds like good news to me. What went wrong?',
            } },
          { label: 'What that did', accept: ['blocked'], otherwise: 'That doesn’t join the two ends up. What’s happening between the roots and the leaves?',
            wrong: {
              waters: 'That’s what Ines did. What happened inside the plant?',
              stranger: 'That’s how it got in. Where did it go, and what did it do there?',
              dye_stops: 'That’s where the water stops. What did you find in the way?',
              plugs: 'That’s half of what’s in there. What’s between the plugs?',
            } },
          { label: 'What Ines sees', accept: ['one_sided'], otherwise: 'True, but Ines can’t see that from the greenhouse. What made her call us?',
            wrong: {
              waters: 'That’s what Ines DOES. What did she see?',
              pores: 'True, but Ines can’t see a pore. What made her call us?',
            } },
        ],
      },
      explanation: {
        title: 'Fusarium Wilt',
        body: 'The fungus enters through the roots and grows in the pipes that carry water. The leaves wilt because water can’t reach them, even in damp soil. Wilting on one side is a strong clue. Plants can plug infected pipes to trap an invader, and resistant tomatoes do this well enough to protect themselves.',
        funFact: 'This fungus can wait in the soil for up to ten years without a tomato.',
      },
    },

    // ════════════════════════════════════════════════════════════════
    {
      id: 'beans',
      tag: 'Case 2',
      name: 'Bean There, Done Nothing',
      stop: { place: 'Rooftop', after: 'The beans are green to the ground. The clover got its own planter.' },
      intro: 'stairs', ending: 'ending', epilogue: 'report',
      beforeEnding: { cutscene: 'missed_echo', unlessFlag: 'heard_you' },   // for a player who solves it without testing the root bump
      clues: [
        { id: 'pale',       text: 'The bottom leaves are pale yellow. The new leaves on top are still green.', nudge: 'Look at the beans.\nBottom to top.' },
        { id: 'sanitizer',  text: 'Eda scrubbed the planter with sanitizer, then put the old soil back.', nudge: 'Ask Eda what she’s used on those planters.\nThen ask again.' },
        { id: 'clover',     text: 'The planter’s soil grew clover for six years. These are its first beans.', nudge: 'Something grew in that soil before the beans did.\nAsk Eda.' },
        { id: 'low_n',      text: 'The Sampler finds very little nitrogen in the bottom leaf.', nudge: 'Eda’s got something for testing soy milk. It isn’t fussy about what it tests.' },
        { id: 'crowd',      text: 'The Swab comes up crowded with live bacteria from the bean’s root.', nudge: 'You’ve got a Swab. Try it where the root meets the soil.' },
        { id: 'no_answer',  text: 'The root hair has called for a partner all summer. It has heard no answer it knows.', nudge: 'Somebody down there has been on the phone all summer.' },
        { id: 'clovers',    text: 'Baci and his neighbors all came with the clover. None of them has ever worked with a bean.', nudge: 'There’s a very friendly one by the roots. Ask where he’s from.' },
        { id: 'empty_bump', text: 'The Stain finds no bacteria inside the root bump. Its walls are white.', nudge: 'There’s a bump on that root.\nSee who’s in.' },
        { id: 'seedling',   text: 'A clover seedling in the same soil is deep green. Its roots have pink bumps.', bonus: true },
        { id: 'sent_up',    text: 'A bottom-leaf cell is sending its nitrogen up to the new leaves.', bonus: true },
      ],
      cutscenes: {
        drive: {
          speaker: 'The van', sprites: { icon: 'sprites/object/ch1/van.png' },
          nodes: {
            start: {
              text: [['', 'The van starts on the third try. A cabbage rolls out from under your seat.'],
                     ['dot', 'Beans.\nNot kitten toe beans.\nThe edible kind of bean.\nSoybean.'],
                     ['dot', 'Up on the roof.\nThey’ve gone pale.']],
              options: DRIVE_ASK,
            },
            whose: { text: [['dot', 'Eda Mamet’s. She grows them for her tofu counter.\nIt’s called Soy What.']], options: DRIVE_ASK },
            pale:  { text: [['dot', 'She held one up to the phone.\nI told her I couldn’t see it.\nShe held it closer.']], options: DRIVE_ASK },
            roof:  { text: [['dot', 'Big enough for beans.\nTen floors up.\nI’m told there’s a lift.']], options: DRIVE_ASK },
          },
        },
        stairs: {
          speaker: 'The stairs', sprites: { icon: 'sprites/object/ch2/stairs.png' },
          nodes: {
            start: {
              scene: 'sprites/scene/ch2/stairs.png',
              text: [['', 'A stairwell in a very old tower. A sign on the lift says OUT OF ORDER SINCE 2041. Dot is on the landing with a flask. You are carrying the machine.'],
                     ['dot', 'The SAA told her eight weeks.\nTen floors. Lift with your knees.']],
              options: STAIRS_ASK,
            },
            told:   { text: [['dot', '“Shortly.”\nThat was before I saw the stairs.']], options: STAIRS_ASK },
            floors: { text: [['dot', 'The map’s never had to climb them.']], options: STAIRS_ASK },
            farm:   { text: [['dot', 'This was the first farm of its kind. Ten floors of crops, no soil, no sky.\nThen it all died in a month. There’s a plaque.']], options: STAIRS_ASK },
            swab:   { text: [['dot', 'Here’s the Swab.\nIt counts what’s alive.\nDon’t lick it.']], givesTool: 'swab', exitLabel: 'I wasn’t going to.' },
          },
        },
        dropper: {
          speaker: 'Eyedropper', sprites: { icon: 'sprites/object/ch2/eyedropper.png' },
          nodes: {
            start: {
              scene: 'sprites/scene/ch2/eyedropper.png', move: 'shrink', scale: -3,
              text: [['', 'The machine stands between two planters. The lights dim across the building, including some that haven’t worked since 2041.'],
                     ['', 'The eyedropper comes down and sets your water drop on the underside of a pale leaf, next to an open pore.'],
                     ['dot', 'Elbows in. It’s like posting a letter.']],
              exitLabel: 'Post yourself.',
            },
          },
        },
        arrive_leaf: {
          speaker: 'Leaf', sprites: { icon: 'sprites/object/ch2/leaf.png' },
          nodes: {
            start: {
              text: [['', 'Rows of tall green cells, most of them washed out to a weak yellow. Bright light pours through the roof of the leaf.'],
                     ['dot', 'Bottom leaf.\nOldest one on the plant.\nMind your manners.']],
              exitLabel: 'Look around.',
            },
          },
        },
        arrive_roots: {
          speaker: 'Roots', sprites: { icon: 'sprites/object/ch2/roots.png' },
          nodes: {
            start: {
              text: [['', 'Long root hairs reach out into dark soil, every one of them straight. Between the grains, thousands of little rod-shaped bacteria mill about like guests at a party where nobody has been introduced. On the root behind them is one round, pale bump.'],
                     ['dot', 'Busy down there.\nTry the Swab.']],
              exitLabel: 'Join the party.',
            },
          },
        },
        arrive_bump: {
          speaker: 'Root bump', sprites: { icon: 'sprites/object/ch2/bump.png' },
          nodes: {
            start: {
              text: [['', 'A round white room, swept and ready. The shelves are stacked with starch. Through a thin patch in the wall you can see a crowd of bacteria outside, and one of them is waving.'],
                     ['dot', 'I’ve put the Stain on your belt.\nDifferent bottle.\nThis one lights up bacteria.\nAnd sleeves.']],
              givesTool: 'stain', exitLabel: 'Look around.',
            },
          },
        },
        // The odd moment for a player who never tested the root bump. It plays just before the ending.
        missed_echo: {
          speaker: 'The empty room', sprites: { icon: 'sprites/object/ch2/bump.png' },
          nodes: {
            start: {
              scene: 'sprites/scene/ch2/bump.png', scale: -5,
              text: 'Before you go, you look in on the pale bump on the root. It’s a round white room, ready for a guest, and nobody is in it.\nEven the crowd outside has gone quiet. The translator’s little light goes out.',
              next: 'amber', auto: 2600,
            },
            ...HEARD_YOU,
          },
        },
        ending: {
          speaker: 'The beans', sprites: { icon: 'sprites/object/ch2/beans.png' },
          nodes: {
            start: {
              scene: 'sprites/scene/ch2/roots.png', scale: -4,
              text: [['', 'By the roots. Baci has been listening.'],
                     ['dot', 'So it isn’t 2041 again.\nThe bacteria are fine.\nThere are millions of them.'],
                     ['dot', 'They’re just clover’s.\nA clover calls one way and a bean calls another.\nNobody down there knows bean, so nobody moved in, and nobody made it any food.'],
                     ['dot', 'I’d written “2041 AGAIN” on the report.\nIn PENCIL. I’m learning.']],
              next: 'me', exitLabel: 'Turn to Baci.',
            },
            me: {
              text: [['baci', 'So it’s me.']],
              options: [{ label: 'It isn’t you. You’re very good at clover.', goto: 'good' }, { label: 'It isn’t anyone. You’re just not a match.', goto: 'match' }],
            },
            good:  { text: [['baci', 'I AM very good at clover.']], next: 'corner', exitLabel: 'There’s a clover seedling in the corner, you know.' },
            match: { text: [['baci', 'I’ve been saying good morning to it for MONTHS.'], ['root_hair', 'That was “good morning”?\nThat’s rather sweet.']], next: 'corner', exitLabel: 'There’s a clover seedling in the corner, you know.' },
            corner: { text: [['baci', 'There’s a WHAT?'], ['', 'He is already gone.']], next: 'roof', exitLabel: 'Let’s go and tell Eda.' },
            roof: {
              scene: 'sprites/scene/ch2/roof.png', move: 'grow', scale: 0,
              text: [['', 'You ride a droplet off the leaf and land on the roof at full size.'],
                     ['eda', 'Is it the sanitizer?\nIt’s the sanitizer.\nI’ve done a 2041.'],
                     ['you', 'Your soil is full of bacteria, and they’re healthy.\nBut they’re clover’s.\nBeans need a different kind.'],
                     ['eda', 'There are KINDS?']],
              options: [{ label: 'It was probably in the other half of the book.', goto: 'book' }, { label: 'Almost anyone would have thought the same.', goto: 'anyone' }],
            },
            book:   { text: [['eda', 'I KNEW something was in there.']], next: 'save', exitLabel: 'About these beans...' },
            anyone: { text: [['eda', 'Thank you. I’d like that on a plaque.']], next: 'save', exitLabel: 'About these beans...' },
            save:   { text: [['eda', 'Can you save them?'], ['you', 'Yes.\nThis time, yes.']], next: 'list', exitLabel: 'Write Eda a list.' },
            list: {
              scene: 'sprites/scene/ch2/checklist.png',
              type: 'terminal',
              text: 'TO FEED A BEAN\n\n[ ] Give these plants some nitrogen fertilizer now.\n[ ] Next time, coat the seeds with soybean bacteria before planting.\n[ ] Give the clover its own planter. Its staff are already trained.',
              next: 'later',
            },
            later: {
              scene: 'sprites/scene/ch2/weeks_later.png',
              text: 'Seven weeks later. The old beans are green to the ground. Eda has pulled up one plant from her new sowing to show you the root, covered in fat pink bumps. In the next planter is a very happy patch of clover, with a tiny sign: BACI (PROBABLY).',
              exitLabel: 'What did we learn?',
            },
          },
        },
        report: {
          speaker: 'The report', sprites: { icon: 'sprites/object/ch2/report.png' },
          nodes: {
            start: {
              scene: 'sprites/scene/ch2/report.png',
              text: 'Bottom of the stairs, evening. The form again: ANYTHING UNUSUAL?\nThe box is bigger than last time. Someone has extended it with a ruler.',
              options: [{ label: 'Write “It said, ‘We heard you.’”', goto: 'heard' }, { label: 'Write “An echo.”', goto: 'echo' }],
            },
            heard: { text: [['dot', 'Good. Spelled right and everything.']], next: 'drawer', exitLabel: 'Good night, Dot.' },
            echo:  { text: [['dot', 'An echo of what, though? The form will want to know.\nI’ll put the words in.']], next: 'drawer', exitLabel: 'Good night, Dot.' },
            drawer: {
              scene: 'sprites/scene/ch1/drawer.png',
              text: 'Back at the Bureau, after you’ve gone. Dot opens the drawer labeled ODD THINGS, MISC. and files the new slip behind the last one. “Hello.” “We heard you.” She checks that the dates are in order. They are. She goes to put the kettle on.',
              exitLabel: 'Continue',
            },
          },
        },
      },
      locations: [
        {
          id: 'roof', label: 'Roof', outside: true, scale: 0,
          scene: 'sprites/scene/ch2/roof.png',
          info: 'The beans at normal size, ten floors up, with Eda and a plaque.',
          map: { box: [330, 14, 130, 34] },
          enter: {
            to: 'leaf', x: 50, y: 60, label: 'Soybeans: go inside', button: 'Shrink device', cutscene: 'dropper',
            requires: { nodeVisited: 'eda.start' }, warn: 'Ask her first.\nShe’s standing right there.',
          },
          sources: {
            beans: {
              type: 'examination', speaker: 'The soybeans', sprites: { icon: 'sprites/object/ch2/beans.png' }, label: 'Look at the beans',
              nodes: {
                start: {
                  text: 'Soybeans, knee high.\nThey ought to be waist high by now.',
                  options: [{ label: 'Look at the leaves.', goto: 'leaves' }, { label: 'Check the soil.', goto: 'soil' }, { label: 'Look at the little plant in the corner.', goto: 'corner' }],
                },
                leaves:  { text: 'Pale.\nSome of them are nearly yellow.', follow: [{ label: 'Compare the top and the bottom.', goto: 'compare' }] },
                compare: { text: 'The oldest leaves, at the bottom, are pale yellow. The new ones at the top are still green.', revealsClue: 'pale' },
                soil:    { text: [['', 'Dark, crumbly and just damp enough. It drains well.'], ['dot', 'Not drowning, then.\nI’d have put money on drowning.']] },
                corner:  { text: 'A clover seedling has come up by itself. It is the greenest thing on the roof.', follow: [{ label: 'Ease it out and look at the roots.', goto: 'seedling' }] },
                seedling: { text: 'Small pink bumps, all along them.\nYou tuck it back in.', revealsClue: 'seedling' },
              },
            },
            eda: {
              type: 'conversation', who: 'eda', label: 'Talk to Eda', temper: 'prickly',
              nodes: {
                again: { text: 'Any news? Good news?\nAny news that’s NEARLY good?' },
                done:  { text: 'That’s all I know. The rest was in the other half of the book.' },
                start: {
                  text: 'You’re the Bureau!\nWonderful!\nI’ve done everything right.\nI’ve done everything right TWICE.',
                  options: [
                    { label: 'What grew here before the beans?', goto: 'before' },
                    { label: 'Have you used anything on the planters?', goto: 'used' },
                    { label: 'Did you forget to feed them?', goto: 'rude' },
                    { label: 'Can I find out what they’re short of?', goto: 'sampler', requires: { moodIsNot: 'annoyed' } },
                    { label: 'Can I find out what they’re short of?', goto: 'refuse', requires: { not: { moodIsNot: 'annoyed' } } },
                  ],
                },
                before: { text: 'Clover!\nSix years of it.\nLovely stuff.\nI cut it every week, and a man with rabbits takes it all away.', follow: [{ label: 'Did you add anything when you changed to beans?', goto: 'added' }] },
                added:  { text: 'No need!\nBeans like bacteria in the soil, and clover leaves plenty.\nI read half a book about it.', revealsClue: 'clover' },
                used:   { text: 'Nothing!\nWell.\nSanitizer.', follow: [{ label: 'Sanitizer?', goto: 'sanitizer' }] },
                sanitizer: {
                  text: [['eda', 'On THIS building?\nYou can’t be too careful.\nI took the soil out, scrubbed the planter, and put the soil back.'],
                         ['dot', 'Sanitizer. In the 2041 building.\nWell, that was quick.']],
                  revealsClue: 'sanitizer',
                },
                rude:   { text: 'Forget?\nI say good night to them INDIVIDUALLY.', moodShift: -1 },
                refuse: { text: 'I’m sure you have your own.', options: [{ label: 'Please. I’d like to get this right.', goto: 'sampler' }, { label: 'Never mind.', goto: '__exit__' }] },
                sampler: {
                  text: [['eda', 'Oh! Borrow my Sampler.\nI use it on my soy milk, to check the protein.\nIt looks for nitrogen, because protein is full of it.'],
                         ['', 'Dot shrinks it to match.']],
                  givesTool: 'sampler', moodShift: 1,
                },
              },
            },
            plaque: {
              type: 'examination', speaker: 'The plaque', sprites: { icon: 'sprites/object/ch2/plaque.png' }, label: 'Read the plaque',
              nodes: {
                start: {
                  text: [['', 'Polished brass. Somebody cares about it.'],
                         ['', '“THE FARM THAT FEEDS THE CITY, 2041.\nTHE PUMPS WORKED. THE LIGHTS WORKED.\nTHE BACTERIA DIED, AND THE CROPS WENT AFTER THEM.\nNOBODY HAD ASKED THEM HOW THEY WERE.”']],
                  options: [{ label: 'Read the smaller plaque underneath.', goto: 'small' }],
                },
                small: {
                  text: '“THIS PLAQUE IS A GIFT OF THE CELLULAR INVESTIGATION BUREAU.\nNEXT TIME, WE’LL ASK.”',
                  follow: [{ label: 'That’s us?', goto: 'us' }, { label: 'It took them long enough.', goto: 'long' }],
                },
                us:   { text: [['dot', 'That’s where we started. The founder read about this place and said that next time, somebody should go in and ask.\nPeople said nobody would fit.\nThe founder said, “Not yet.”']],
                  follow: [{ label: 'It took them long enough.', goto: 'long' }] },
                long: { text: [['dot', 'About three hundred years.\nAnd a cabbage.']], follow: [{ label: 'That’s us?', goto: 'us' }] },
              },
            },
            roof_swab: {
              type: 'examination', tool: 'swab', speaker: 'Swab',
              bye: 'Put it away.',
              nodes: {
                start: { text: 'The Swab’s counter blinks at zero. Where do you try it?',
                  options: [{ label: 'On the planter wall.', goto: 'wall' }, { label: 'On the top of the soil.', goto: 'top' }] },
                wall: { text: [['', 'The counter stays at zero.'], ['dot', 'Clean as a whistle.\nShe does scrub.']], fx: { color: '#e9a58e', label: 'Swab: nothing alive', count: 0 } },
                top:  { text: [['', 'A few clicks, then nothing.'], ['dot', 'It’s baked dry up there.\nI wouldn’t live in it either.']], fx: { color: '#e9a58e', label: 'Swab: hardly anyone', count: 3 } },
              },
            },
          },
        },
        {
          id: 'leaf', label: 'Leaf', scale: -4, arrive: 'arrive_leaf', map: BEAN_LEAF,
          scene: 'sprites/scene/ch2/leaf.png',
          info: 'Leaves turn light into sugar. They need nitrogen to build the green machinery that does it.',
          sources: {
            old_leaf: {
              type: 'conversation', who: 'old_leaf', label: 'Talk to a leaf cell', temper: 'patient',
              nodes: {
                again: { text: 'Oh, good, company.\nSit anywhere.\nI’m see-through.' },
                done:  { text: 'That’s all I have, dear.\nI gave the rest away.' },
                start: {
                  text: 'Don’t mind me, dear.\nI’m only fading.',
                  options: [
                    { label: 'Why are you so pale?', goto: 'pale' },
                    { label: 'Are you getting enough water?', goto: 'water' },
                    { label: 'Is there enough light up here?', goto: 'light' },
                    { label: 'Who’s supposed to feed you?', goto: 'feed' },
                  ],
                },
                pale:  { text: 'There isn’t enough to go round.\nThe new leaves are still growing, and they need it more.', follow: [{ label: 'So what did you do?', goto: 'sent' }] },
                sent:  { text: 'I sent mine up to them. Nitrogen’s no use to me at my age.\nI was a very good green, you know.', revealsClue: 'sent_up' },
                water: { text: 'Plenty, thank you. It comes up all day.\nIt just comes up EMPTY.' },
                light: { text: 'It’s a roof, dear.\nThere’s nothing BUT light.' },
                feed:  { text: 'Somebody in the roots was arranging it.\nThere was talk of a partner.\nEveryone was very excited.\nThat was in spring.' },
              },
            },
            leaf_sampler: {
              type: 'examination', tool: 'sampler', speaker: 'Sampler',
              bye: 'Put it away.',
              nodes: {
                start: { text: 'The Sampler hums. What do you give it?',
                  options: [{ label: 'The water.', goto: 'water' }, { label: 'The cell sap.', goto: 'sap' }] },
                water: { text: [['', 'Clean, cool and plenty of it.'], ['dot', 'Not thirsty.\nThat makes a change.']], fx: { color: '#59c8e8', label: 'Sampler: plenty of clean water' } },
                sap:   { text: [['', 'The nitrogen needle twitches once and lies down.'], ['dot', 'I’ve seen more nitrogen in a biscuit.']], revealsClue: 'low_n',
                  fx: { color: '#e0c050', label: 'Nitrogen gauge: nearly empty', gauge: 0.05 } },
              },
            },
          },
        },
        {
          id: 'root', label: 'Roots', scale: -4, arrive: 'arrive_roots', map: BEAN_ROOT,
          scene: 'sprites/scene/ch2/roots.png',
          info: 'Root hairs take in water and minerals. Some plants also use them to call for help.',
          deeper: { to: 'bump', x: 67, y: 44, label: 'Go deeper: root bump', button: 'Go deeper' },
          sources: {
            root_hair: {
              type: 'conversation', who: 'root_hair', label: 'Talk to a root hair', temper: 'patient',
              nodes: {
                again: { text: 'You have reached the bean.\nOh.\nIt’s you.' },
                done:  { text: 'I have nothing further. Please keep the line clear.' },
                start: {
                  text: [['root_hair', 'You have reached the bean. If you are a bacterium, please stay on the line.'], ['you', 'I’m a doctor.'], ['root_hair', 'Then please get off the line.']],
                  options: [
                    { label: 'Who are you calling?', goto: 'calling' },
                    { label: 'What happens when one answers?', goto: 'curl' },
                    { label: 'What does a partner do?', goto: 'partner' },
                    { label: 'What’s that bump behind you?', goto: 'bump' },
                    { label: 'There’s a bacterium right in front of you.', goto: 'small_one' },
                  ],
                },
                calling:  { text: 'A partner.\nI let a scent out into the soil.\nThe right bacterium knows it, and answers.', follow: [{ label: 'Has anyone answered?', goto: 'answered' }] },
                answered: { text: 'I have called all summer. There is a great deal of chatter out there.\nNone of it is for me.', revealsClue: 'no_answer' },
                curl:     { text: 'I curl round it and bring it in. I have practiced.\nI am extremely good at curling.' },
                partner:  { text: 'I give it sugar.\nIt makes me nitrogen, out of AIR.\nI have tried it myself. I just sat there with my mouth open.' },
                bump:     { text: 'That is the partner’s room. I went ahead and had it built.\nI may have been hasty.' },
                small_one: { text: 'The small one?\nIt is very friendly.\nEvery morning it hands me a card in a language I can’t read.' },
              },
            },
            baci: {
              type: 'conversation', who: 'baci', label: 'Talk to Baci', temper: 'prickly',
              nodes: {
                again: { text: 'Baci! Nitrogen! Pl—\nOh, it’s YOU.' },
                done:  { text: 'That’s me, top to bottom.\nIt’s not a long way.' },
                start: {
                  text: 'Baci! Nitrogen! Pleasure!\nAre you a clover?',
                  options: [
                    { label: 'What do you do, Baci?', goto: 'job' },
                    { label: 'Where did you come from?', goto: 'from' },
                    { label: 'Can’t you smell the bean calling?', goto: 'smell' },
                    { label: 'Have you tried talking to it?', goto: 'tried' },
                    { label: 'Are you what’s hurting this plant?', goto: 'accuse' },
                  ],
                },
                job:    { text: 'I turn air into plant food!\nAir’s mostly nitrogen, and hardly anybody can eat it.\nI’m not one to brag.\nI’m one to brag a BIT.', follow: [{ label: 'Then why is this bean hungry?', goto: 'hungry' }] },
                hungry: { text: 'Is it?\nI can’t do it out here.\nI need to be asked in, and I need a room.\nNobody’s asked me in.' },
                from:   { text: 'The clover!\nBest years of my life.\nMe and the lads all came with the clover.', follow: [{ label: 'Has anyone here ever worked with a bean?', goto: 'worked' }] },
                worked: {
                  text: [['baci', '(shouting) HAS ANYBODY HERE EVER WORKED WITH A BEAN?'], ['', 'Silence, from several million bacteria. Somewhere at the back, one of them coughs.'], ['baci', 'That’s a no.']],
                  revealsClue: 'clovers',
                },
                smell:  { text: 'That’s CALLING? I thought it was somebody’s lunch.\nWhen a clover calls, I light up end to end. This one’s only a nice smell.' },
                tried:  { text: 'Every day! I say it the proper way.\n“Good morning, clover.”', follow: [{ label: 'It isn’t a clover.', goto: 'green' }] },
                green:  { text: 'It’s GREEN.' },
                accuse: { text: 'I’ve been out here since spring being NICE.', moodShift: -1 },
              },
            },
            root_swab: {
              type: 'examination', tool: 'swab', speaker: 'Swab',
              bye: 'Put it away.',
              nodes: {
                start: { text: 'The counter is back at zero. Who goes first?',
                  options: [{ label: 'Swab Baci.', goto: 'baci' }, { label: 'Swab the root.', goto: 'root' }] },
                baci: { text: [['baci', 'Ooh! Is this for a badge?'], ['dot', 'That’s one.']], fx: { color: '#e9a58e', label: 'Swab: one, and very pleased about it', count: 1 } },
                root: { text: [['', 'The counter whirs, rattles, and runs out of numbers.'], ['dot', 'Well, SOMEBODY’S alive.']], revealsClue: 'crowd',
                  fx: { color: '#e9a58e', label: 'Swab: more than it can count', count: 99999, picture: 'sprites/scene/ch2/roots_swab.png' } },
              },
            },
            root_sampler: {
              type: 'examination', tool: 'sampler', speaker: 'Sampler',
              nodes: { start: { text: [['', 'The needle barely lifts in the soil water.'], ['dot', 'Not much in the cupboard down here either.']],
                fx: { color: '#e0c050', label: 'Nitrogen gauge: very low', gauge: 0.1 }, exitLabel: 'Put it away.' } },
            },
          },
        },
        {
          id: 'bump', parent: 'root', label: 'Root bump', scale: -5, arrive: 'arrive_bump',
          requires: { nodeVisited: ['baci.start', 'root_hair.bump'] }, lockHint: 'You can’t just walk into somebody’s bump.\nAsk around first.',
          scene: 'sprites/scene/ch2/bump.png',
          info: 'This is a nodule, a room a root builds for its partner bacteria. A working one is pink or red inside.',
          leaveGuard: { source: 'listen', unlessFlag: 'heard_you', requires: { clueFound: 'empty_bump' }, note: 'The translator’s light flickers.' },
          sources: {
            room: {
              type: 'examination', speaker: 'The room', sprites: { icon: 'sprites/object/ch2/bump.png' }, label: 'Look around the room',
              nodes: {
                start: {
                  text: 'Everything has been laid out for a guest.\nNothing has been touched.',
                  options: [{ label: 'Check the shelves.', goto: 'shelves' }, { label: 'Look through the thin wall.', goto: 'wall' }],
                },
                shelves: { text: 'Starch, floor to ceiling, stacked by size.' },
                wall:    { text: [['baci', '(muffled) IS IT NICE IN THERE?']], follow: [{ label: 'Can you get in?', goto: 'door' }] },
                door:    { text: [['baci', '(muffled) THERE’S NO DOOR.\nI’VE LOOKED.']] },
              },
            },
            listen: {
              type: 'examination', speaker: 'The empty room', sprites: { icon: 'sprites/object/ch2/bump.png' }, label: 'Listen to the empty room',
              requires: { clueFound: 'empty_bump', not: { flagSet: 'heard_you' } },
              nodes: {
                start: { text: 'The room is quiet. Even the crowd outside has stopped.\nThe translator’s little light goes out.', next: 'amber', auto: 2600 },
                ...HEARD_YOU,
              },
            },
            bump_stain: {
              type: 'examination', tool: 'stain', speaker: 'Stain',
              bye: 'Put it away.',
              nodes: {
                start: { text: 'The new bottle is loaded. Where do you aim?',
                  options: [{ label: 'At the thin wall.', goto: 'wall' }, { label: 'At the middle of the room.', goto: 'middle' }, { label: 'At your sleeve.', goto: 'sleeve' }] },
                wall:   { text: [['', 'Green light blazes on the far side, where the crowd is. It stops dead at the wall.'], ['dot', 'That’s outside.\nWhat about in?']], fx: { color: '#5fe07a', label: 'Stain: green outside, nothing inside', picture: 'sprites/scene/ch2/bump_stain.png' } },
                middle: { text: [['', 'The Stain drifts down over everything. Nothing lights up. The walls stay white.'], ['dot', 'Nobody home.']], revealsClue: 'empty_bump', fx: { color: '#e8e4d8', label: 'Stain: nothing lights up', live: 'stain_nothing' } },
                sleeve: { text: [['', 'Your sleeve glows green.'], ['dot', 'Every time.']], fx: { color: '#5fe07a', label: 'Stain: your sleeve, glowing' } },
              },
            },
          },
        },
      ],
      mapLabel: 'Plant map: soybean', mapImage: 'sprites/map/bean.png',
      hints: {
        low:  'It’s hungry, I’d say. Find out what it’s short of, then find out who was meant to bring it.',
        mid:  'There’s a crowd by those roots and an empty room behind them.\nTalk to both sides.',
        full: 'You’ve got everything you need. Start with the crowd, then the root, then the leaves.',
      },
      chain: {
        intro: 'Three gaps. What started it, what that did, and what Eda saw from the roof. You know how this goes.',
        wrongOrder: 'All true. Now tell it from the beginning.',
        slots: [
          { label: 'What started it', accept: ['clovers'], otherwise: 'That’s true, but it isn’t the start. What came before?',
            wrong: {
              sanitizer: [
                { requires: { clueFound: 'crowd' }, text: 'Then who’s that crowd on your Swab?\nLook again.' },
                { text: 'She scrubbed the planter. Go down and count what’s still alive.' },
              ],
              clover: 'And what did the clover leave behind?\nAsk around by the roots.',
              crowd: 'A crowd sounds like good news. Go and ask one of them what it does.',
              no_answer: 'True. So who’s out there not answering?',
              empty_bump: 'And why did nobody move in?',
              low_n: 'Hungry is how it ends. What happened first?',
            } },
          { label: 'What that did', accept: ['no_answer', 'empty_bump'], otherwise: 'That doesn’t join the two ends up. What went wrong down at the root?',
            wrong: {
              sanitizer: 'That’s what Eda did. What happened down at the root?',
              clovers: 'That’s who’s out there. What did that mean for the bean?',
              low_n: 'That’s the hunger. What went wrong with the plan to feed it?',
            } },
          { label: 'What Eda sees', accept: ['pale'], otherwise: 'True, but Eda can’t see that from the roof. What made her call us?',
            wrong: {
              low_n: 'True, but Eda can’t see nitrogen. What made her call us?',
              seedling: 'That’s the one plant up there with nothing wrong with it.',
            } },
        ],
      },
      explanation: {
        title: 'Wrong Number',
        body: 'Beans can’t use the nitrogen in air, so they team up with bacteria that can. The root sends out chemical signals, and only the right kind of bacteria responds. Clover’s partners and soybean’s partners are different, so soil full of one can still leave the other hungry. Without partners, a soybean usually grows no nodules at all. The empty one here is borrowed from clover and alfalfa, which do sometimes build a room before anyone moves in.',
        funFact: 'Working nodules are pink because of a protein related to the one that makes your blood red.',
      },
    },

    // ════════════════════════════════════════════════════════════════
    // CASE 3 — THE CARNATION RESIGNATION
    // ════════════════════════════════════════════════════════════════
    {
      id: 'carnations',
      tag: 'Case 3',
      name: 'The Carnation Resignation',
      stop: { place: 'Florist', after: 'The buds opened. The tomatoes have moved out. The neighbor was wrong, and has been told.' },
      intro: 'shop', ending: 'ending', epilogue: 'night',
      startTools: ['sniffer'],
      clues: [
        { id: 'folded',   text: 'Every open carnation in the room has folded its petals inward, days early.', nudge: 'Look at the carnations.\nThen look at the REST of them.' },
        { id: 'dyed',     text: 'The carnations stood in Ines’s blue dye overnight. Her neighbor blames the dye.', nudge: 'Ask Ines what she’s done to them.\nThen ask how.' },
        { id: 'tomatoes', text: 'Crates of Ines’s ripening tomatoes share the closed cold room with the carnations.', nudge: 'There’s more than flowers in that cold room.\nAsk Ines what and why.' },
        { id: 'from_air', text: 'The Signal tracer points out of the flower, at the air in the room.', nudge: 'That petal won’t hold still while she’s upset.\nSay something nice.' },
        { id: 'ethylene', text: 'The sniffer finds a great deal of ethylene gas drifting into the petal.', nudge: 'Your sniffer’s got two dials.\nTry the one I never use.' },
        { id: 'stem_ok',  text: 'The stem is healthy, and blue water still runs up it without a break.', nudge: 'Nobody’s asked the stem how it’s getting on with all that blue.' },
        { id: 'genes',    text: 'A whole row of “time to go” genes is switched on in the petal cell.', nudge: 'You’ve got a Gene reader.\nPoint it at whatever’s lit.' },
        { id: 'fruit',    text: 'Eileen says ripening fruit gives off the same signal that tells a flower to fold.', nudge: 'Whoever’s on those switches got a memo.\nAsk what it says at the top.' },
        { id: 'white',    text: 'The white carnations were never dyed, and they have folded too.', bonus: true },
        { id: 'dial',     text: 'Ines turned the cold room up, because cold spoils the taste of tomatoes.', bonus: true },
        { id: 'stops',    text: 'Eileen says that if the memos stopped coming in, she would stop switching.', bonus: true },
      ],
      cutscenes: {
        drive: {
          speaker: 'The van', sprites: { icon: 'sprites/object/ch1/van.png' },
          nodes: {
            start: {
              text: [['', 'The van starts on the second try. Dot looks at it with suspicion.'],
                     ['dot', 'Florist.\nSome carnations have given up.\nAll of them.\nSame day.']],
              options: FLORIST_ASK,
            },
            florist: {
              text: [['dot', 'Ines Marlow.\nYou know Ines.\nTomatoes.\nShe’s opened a flower shop.\nIt’s called Bloom Service.']],
              options: [{ label: 'What happened to the tomatoes?', goto: 'tomatoes' }].concat(FLORIST_ASK),
            },
            tomatoes: { text: [['dot', 'Nothing.\nThat’s the thing about saving forty tomato plants.\nYou get a LOT of tomatoes.']], options: FLORIST_ASK },
            saa:      { text: [['dot', 'Ten weeks.\nCut flowers last two.']], options: FLORIST_ASK },
            hold:     { text: [['dot', 'Since yesterday.\nThere’s no hold music, so Len hums.']], options: FLORIST_ASK },
          },
        },
        shop: {
          speaker: 'Bloom Service', sprites: { icon: 'sprites/object/ch3/shop.png' },
          nodes: {
            start: {
              scene: 'sprites/scene/ch3/shop.png',
              text: [['', 'A small shop with a striped awning. Dot takes the hand brake with her, because it’s a brick. At the back of the shop is a thick steel door marked COLD ROOM.'],
                     ['dot', 'I’ll prop that open with the brick.\nI don’t trust a door that shuts by itself.'],
                     ['you', 'Won’t the van roll away?'],
                     ['dot', 'It’s flat here.']],
              exitLabel: 'Go in.',
            },
          },
        },
        dropper: {
          speaker: 'Eyedropper', sprites: { icon: 'sprites/object/ch3/eyedropper.png' },
          nodes: {
            start: {
              scene: 'sprites/scene/ch3/eyedropper.png', move: 'shrink', scale: -3,
              text: [['', 'The machine hums between the buckets. The lights dim all the way down the street.'],
                     ['', 'The eyedropper comes down and sets your water drop on the frilly edge of a blue petal, which is slowly rolling shut.'],
                     ['dot', 'Elbows in.\nQuick as you like.']],
              exitLabel: 'Get in before it closes.',
            },
          },
        },
        arrive_petal: {
          speaker: 'Petal', sprites: { icon: 'sprites/object/ch3/petal.png' },
          nodes: {
            start: {
              text: [['', 'A wide hall of rounded cells, with veins of bright blue between them. Some cells still stand plump. Others have started to sag. The whole floor is tilting, very slowly, like a ship.'],
                     ['dot', 'The floor’s moving.\nThat’ll be the curl.\nWalk uphill.']],
              exitLabel: 'Walk uphill.',
            },
          },
        },
        arrive_stem: {
          speaker: 'Stem', sprites: { icon: 'sprites/object/ch3/stem.png' },
          nodes: {
            start: {
              text: [['', 'Tall, clear pipes with blue water streaming up them. The green cells beside them are plump and neat. Far below, the stem stops at one clean, slanting cut, and under that is only bucket.'],
                     ['dot', 'Mind the bottom.\nThere isn’t one.']],
              exitLabel: 'Look around.',
            },
          },
        },
        arrive_nucleus: {
          speaker: 'Nucleus', sprites: { icon: 'sprites/object/ch3/nucleus.png' },
          nodes: {
            start: {
              text: [['', 'A round, dim hall. Long threads are wound on spools from floor to ceiling, and nearly all of them are dark. One row glows red. A small, lumpy shape is working its way along it, and with every step another light comes on.'],
                     ['dot', 'I’ve put the Gene reader on your belt.\nIt lights up whatever’s switched on.\nIt doesn’t do sleeves.\nI checked.']],
              givesTool: 'reader', exitLabel: 'Look around.',
            },
          },
        },
        ending: {
          speaker: 'The carnations', sprites: { icon: 'sprites/object/ch3/carnations.png' },
          nodes: {
            start: {
              scene: 'sprites/scene/ch3/petal.png', scale: -4,
              text: [['', 'In the petal. The floor has nearly rolled shut. Petula has been listening.'],
                     ['dot', 'So it isn’t the dye.\nThe dye goes up the stem, and the stem’s having a lovely week.'],
                     ['dot', 'It’s the tomatoes.\nThey’re ripening, and ripening tomatoes give off ethylene.\nTo a tomato that means “hurry up.”\nTo a carnation it means “time to go.”']],
              next: 'memo',
              exitLabel: 'And the door was shut.',
            },
            memo: {
              text: [['dot', 'Shut the door on that, and the whole room gets the memo at once.'],
                     ['dot', 'I’d written “the dye” on the report.\nIn CHALK.\nI’m getting good at this.']],
              next: 'because', exitLabel: 'Turn to Petula.',
            },
            because: {
              text: [['petula', 'I resigned because of a TOMATO?']],
              options: [{ label: 'It was a very convincing tomato.', goto: 'convincing' }, { label: 'You weren’t to know.', goto: 'know' }],
            },
            convincing: { text: [['petula', 'It wasn’t even ADDRESSED to me.']], next: 'job', exitLabel: 'I’m sorry, Petula.' },
            know:       { text: [['petula', 'I never asked who it was from.\nOne really ought to ask.']], next: 'job', exitLabel: 'You can ask me.' },
            job: {
              text: [['petula', 'May I have my job back?'],
                     ['you', 'I’m sorry.\nOnce a petal has gone this far, it can’t open again.'],
                     ['petula', '...I see.\nWas it a good blue?']],
              options: [{ label: 'It was the best blue in the room.', goto: 'blue' }, { label: 'Everyone who came in looked at you first.', goto: 'first' }],
            },
            blue:  { text: [['petula', 'Then I retire.\nThat’s DIFFERENT.']], next: 'buds', exitLabel: 'Congratulations.' },
            first: { text: [['petula', 'Well.\nThat’s the whole job.']], next: 'buds', exitLabel: 'Goodbye, Petula.' },
            buds:  { text: [['petula', 'Tell the buds to check who it’s from.']], next: 'room', exitLabel: 'I’ll tell them.' },
            room: {
              scene: 'sprites/scene/ch3/cold_room.png', move: 'grow', scale: 0,
              text: [['', 'You ride a droplet off the edge of the petal and land in the cold room at full size.'],
                     ['ines_florist', 'Is it the dye?'],
                     ['you', 'It isn’t the dye.'],
                     ['ines_florist', 'HA!\nWhere’s my phone?']],
              next: 'yours', exitLabel: 'It’s the tomatoes.',
            },
            yours: {
              text: [['ines_florist', '...Not MY tomatoes.\nThose are the GOOD ones.'],
                     ['', 'Dot holds the sniffer up to the top crate. The ethylene needle goes round to the end and bends.'],
                     ['dot', 'Very good ones.'],
                     ['you', 'There’s nothing wrong with them.\nThey’re ripening, and ripe tomatoes give off a gas.\nIt tells flowers to fold.']],
              options: [
                { label: 'You saved forty tomatoes. They didn’t mean any harm.', goto: 'harm' },
                { label: 'The cold would have slowed it down.', goto: 'cold', requires: { clueFound: 'dial' } },
              ],
            },
            harm: { text: [['ines_florist', 'After everything I DID for them.']], next: 'save', exitLabel: 'About these flowers...' },
            cold: { text: [['ines_florist', 'So I turned it up for the tomatoes...\n...and the tomatoes turned on the flowers.']], next: 'save', exitLabel: 'About these flowers...' },
            save: {
              text: [['ines_florist', 'Can you save them?'],
                     ['you', 'Not the ones that have folded.\nBut the buds are still shut.\nGet the tomatoes out today, and they’ll open.'],
                     ['', 'Ines is already carrying a crate.']],
              next: 'list', exitLabel: 'Write Ines a list.',
            },
            list: {
              scene: 'sprites/scene/ch3/checklist.png',
              type: 'terminal',
              text: 'TO KEEP A CARNATION\n\n[ ] Move the tomatoes out. Never store ripening fruit with flowers.\n[ ] Air the room, then turn it back down to nearly freezing.\n[ ] Take out the folded flowers. They give off ethylene too.\n[ ] Treat new carnations with an ethylene blocker before storing them.',
              next: 'later',
            },
            later: {
              scene: 'sprites/scene/ch3/weeks_later.png',
              text: 'Two weeks later. The cold room is full of blue carnations, wide open. One bunch is boxed up for a wedding. The tomatoes have a table of their own by the front window, under a sign: NO ADMITTANCE TO FLOWERS. THEY KNOW WHAT THEY DID.',
              exitLabel: 'What did we learn?',
            },
          },
        },
        // The odd moment. It takes the place of the usual report scene.
        night: {
          speaker: 'The van', sprites: { icon: 'sprites/object/ch1/van.png' },
          nodes: {
            start: {
              scene: 'sprites/scene/ch3/van_night.png',
              text: 'The van, after dark, halfway up a hill. The translator sits on the dashboard with its little green light on.\nThe form is on your knee: ANYTHING UNUSUAL?\nThe box now takes up most of the page.',
              options: [{ label: 'Write “No.”', goto: 'no' }, { label: 'Write “A petal asked for her job back.”', goto: 'petal' }],
            },
            no:    { text: [['dot', 'Nothing?\nThat’ll be a first.']], next: 'out', exitLabel: 'Put the pen down.' },
            petal: { text: [['dot', 'That’s not unusual.\nThat’s Thursday.']], next: 'out', exitLabel: 'Put the pen down.' },
            out:   { scene: 'sprites/scene/ch3/van_night_dark.png', text: 'The translator’s light goes out.', next: 'amber', auto: 2400 },
            amber: { scene: 'sprites/scene/ch3/van_night_amber.png', text: 'Then it comes back on.\nAmber.', next: 'guess', auto: 2200 },
            guess: { text: [['translator_amber', 'are [TRANSLATOR: farming? raising? growing?]']], signal: 'slow', glitch: 5, steady: 'are [TRANSLATOR:', next: 'settle', auto: 3400 },
            settle: { text: [['', 'The words flicker, and settle.'], ['translator_amber', 'are growing things.']], next: 'stall', auto: 3600 },
            stall: {
              text: 'The van stalls.\nThat part isn’t unusual.',
              options: [{ label: 'Is there a plant in here?', goto: 'plant' }, { label: 'Dot, was that you?', goto: 'was_you' }],
            },
            plant:   { text: [['', 'Dot looks under the seat.'], ['dot', 'No.\nI gave the cabbage to Len.\nHe’s named it.']], next: 'only_us', exitLabel: 'Then who was it?' },
            was_you: { text: [['dot', 'I’d have said “is.”']], next: 'only_us', exitLabel: 'Then who was it?' },
            only_us: {
              text: [['you', 'Every other time, I was inside a plant.\nThis time it’s only us.\nUs and the translator.'],
                     ['dot', '...Loose wire, I expect.']],
              next: 'open', exitLabel: 'Open it up.',
            },
            open: {
              scene: 'sprites/scene/ch3/moss.png',
              text: [['', 'She puts on her glasses, turns the translator over and unscrews the back.\nThere are no wires.\nIt is packed to the corners with damp green moss. Under the moss, pale threads run down into every part of the case.'],
                     ['you', 'Are those roots?'],
                     ['dot', 'Looks like it.'],
                     ['you', 'Moss doesn’t have roots.'],
                     ['dot', 'Well, I’m not telling it.']],
              next: 'radio', exitLabel: 'We should report this.',
            },
            radio: {
              text: [['', 'The amber light goes out. The green one comes back. Dot reports it over the van’s radio. The radio crackles.'],
                     ['halloway', 'Dr. {name}!\nDot says our translator is talking to itself.\nI know EXACTLY what this is.\nIt’s the SAA.\nIt’s a PRANK.'],
                     ['dot', 'They’d have to know we’ve got one.'],
                     ['halloway', '...\nSay nothing.\nWe grow tomatoes.']],
              options: [{ label: 'It sounded like the middle of a sentence.', goto: 'middle' }, { label: 'What if it isn’t a prank?', goto: 'prank' }],
            },
            middle: { text: [['', 'Dot is writing.'], ['dot', 'Small “a.”\nI’ll put it down the way it came.']], next: 'screw', exitLabel: 'Close it up.' },
            prank:  { text: [['', 'Dot is writing.'], ['dot', 'Then there’s a box for that.']], next: 'screw', exitLabel: 'Close it up.' },
            screw:  { text: 'Dot screws the back on again.\nShe leaves one screw loose, so it can breathe.', next: 'drawer', exitLabel: 'Good night, Dot.' },
            drawer: {
              scene: 'sprites/scene/ch1/drawer.png',
              text: 'Back at the Bureau, after you’ve gone. Dot opens the drawer labeled ODD THINGS, MISC. and files the new slip behind the last one.\n“Hello.” “We heard you.” “are growing things.”\nShe turns the new slip over, in case the capital letter is on the back. It isn’t. She goes to put the kettle on.',
              exitLabel: 'Continue',
            },
          },
        },
      },
      locations: [
        {
          id: 'cold_room', label: 'Cold room', outside: true, scale: 0,
          scene: 'sprites/scene/ch3/cold_room.png',
          info: 'The carnations at normal size, with Ines and a great many tomatoes.',
          map: { box: [330, 14, 130, 34] },
          enter: {
            to: 'petal', x: 50, y: 60, label: 'Carnation: go inside', button: 'Shrink device', cutscene: 'dropper',
            requires: { nodeVisited: 'ines.start' }, warn: 'They’re her flowers.\nWhat’s left of them.\nAsk first.',
          },
          sources: {
            carnations: {
              type: 'examination', speaker: 'The carnations', sprites: { icon: 'sprites/object/ch3/carnations.png' }, label: 'Look at the carnations',
              nodes: {
                start: {
                  text: 'Bucket after bucket of blue carnations.\nIt’s like walking in on a room full of people who have just stopped talking.',
                  options: [{ label: 'Look closely at one.', goto: 'one' }, { label: 'Look at the water.', goto: 'water' }, { label: 'Look at the bucket in the corner.', goto: 'corner' }],
                },
                one:    { text: 'The petals have curled in over the middle, soft at the edges.', follow: [{ label: 'Check the rest of the buckets.', goto: 'rest' }] },
                rest:   { text: 'Every open flower has done the same.\nThe label says they were cut four days ago and should last two weeks.\nOnly the tight green buds look well.', revealsClue: 'folded' },
                water:  { text: [['', 'Clean, plenty of it, and very blue.'], ['dot', 'Blue water.\nBlue flowers.\nDead flowers.\nWell, that was quick.']] },
                corner: { text: 'White carnations, in plain water.\nA tag says NOT DYED YET.', follow: [{ label: 'Look at their petals.', goto: 'petals' }] },
                petals: { text: 'Folded, every one.', revealsClue: 'white' },
              },
            },
            ines: {
              type: 'conversation', who: 'ines_florist', label: 'Talk to Ines', temper: 'prickly',
              nodes: {
                again: { text: 'Well?\nIs it something, or is it my neighbor being right?' },
                done:  { text: 'That’s the lot.\nAsk the flowers.\nThey’re not talking to ME.' },
                start: {
                  text: [['', 'Ines has swapped her straw hat and overalls for a hat trimmed with flowers and a green florist’s apron. There’s a carnation behind her ear. It has folded too.'],
                         ['ines_florist', 'Before you say it, it’s NOT the watering.\nThey’re in BUCKETS.']],
                  options: [
                    { label: 'When did they fold?', goto: 'when' },
                    { label: 'Have you done anything different to them?', goto: 'different' },
                    { label: 'It’s the dye, isn’t it?', goto: 'accuse' },
                    { label: 'What’s in the crates?', goto: 'crates', requires: { moodIsNot: 'annoyed' } },
                    { label: 'What’s in the crates?', goto: 'refuse', requires: { not: { moodIsNot: 'annoyed' } } },
                  ],
                },
                when:      { text: 'Yesterday.\nI shut the door on a room full of flowers.\nI opened it on a room full of fists.' },
                different: { text: 'No.\nI dyed them.\nI always dye them.', follow: [{ label: 'How do you dye them?', goto: 'how' }] },
                how:       { text: 'They stand in it overnight and drink it up.\nI’ve done it for years.\nMy neighbor says it’s the dye.\nMy neighbor says a LOT of things.', revealsClue: 'dyed' },
                accuse:    { text: 'You’ve been talking to my NEIGHBOR.', moodShift: -1 },
                refuse:    { text: 'They’re TOMATOES.\nYou’ve met.', options: [{ label: 'Please. I’d like to know about everything in the room.', goto: 'crates' }, { label: 'Never mind.', goto: '__exit__' }] },
                crates:    { text: 'Tomatoes!\nThe other forty have gone mad.\nYou should be very proud.', follow: [{ label: 'Why are they in here?', goto: 'why' }] },
                why:       { text: 'Where else would I put them?\nIt’s cool, it’s dark, and the door shuts tight.\nThey came in at the weekend and they’re redder every time I look.', revealsClue: 'tomatoes' },
              },
            },
            room: {
              type: 'examination', speaker: 'The cold room', sprites: { icon: 'sprites/object/ch3/crates.png' }, label: 'Look around the room',
              nodes: {
                start: {
                  text: 'Steel shelves and buckets of blue carnations, hundreds of them, every flower shut. Crates are stacked to the ceiling along the back wall. A dial glows by the door.\nIt’s cool in here, but nobody needs a coat.',
                  options: [{ label: 'Look at the crates.', goto: 'crates' }, { label: 'Look at the door.', goto: 'door' }, { label: 'Look at the dial.', goto: 'dial' }],
                },
                crates: { text: 'Tomatoes, floor to ceiling, going red.\nSomeone has written THE OTHER FORTY on the side, with a heart.' },
                door:   { text: 'Thick steel, with a rubber seal all the way around. When it’s shut, not even a draft gets out.\nToday there’s a brick in it.' },
                dial:   { text: 'It has a pen mark near freezing, labeled FLOWERS.\nThe needle is well above it.', follow: [{ label: 'Ask Ines about the dial.', goto: 'ask' }] },
                ask:    { text: [['ines_florist', 'Cold ruins a tomato.\nYou might as well eat the crate.\nSo I turned it up a bit.']], revealsClue: 'dial' },
              },
            },
            room_sniffer: {
              type: 'examination', tool: 'sniffer', speaker: 'Gas sniffer',
              bye: 'Put it away.',
              nodes: {
                start: { text: 'The sniffer wheezes and warms up. What do you give it?',
                  options: [{ label: 'Sniff the air.', goto: 'air' }, { label: 'Sniff the blue water.', goto: 'water' }] },
                air:   { text: [['', 'The oxygen needle settles in the middle.'], ['dot', 'Breathable.\nThat’s all I ask of a room.']], fx: { color: '#59c8e8', label: 'Oxygen dial: normal', gauge: 0.5 } },
                water: { text: [['', 'It puffs, gurgles and shows nothing.'], ['dot', 'Air.\nIt sniffs AIR.']], fx: { color: '#3b8cff', label: 'Sniffer: wet' } },
              },
            },
          },
        },
        {
          id: 'petal', label: 'Petal', scale: -4, arrive: 'arrive_petal', map: CARNATION_PETAL,
          scene: 'sprites/scene/ch3/petal.png',
          info: 'Petals are there to be noticed. When a flower’s work is done, signals tell the petals to stop.',
          deeper: { to: 'nucleus', x: 67, y: 44, label: 'Go deeper: nucleus', button: 'Go deeper' },
          sources: {
            petula: {
              type: 'conversation', who: 'petula', label: 'Talk to Petula', temper: 'patient',
              nodes: {
                again: { text: 'I’m still resigned.\nI’m only here for my coat.' },
                done:  { text: 'It’s all in my handover notes.\nThere’s one page.\nIt says “Be blue.”' },
                start: {
                  text: [['petula', 'I’m closed.\nI have resigned.\nWith immediate effect.'], ['you', 'Resigned from what?'], ['petula', 'From being a PETAL.']],
                  options: [
                    { label: 'Why did you resign?', goto: 'resign' },
                    { label: 'Is the blue dye hurting you?', goto: 'blue' },
                    { label: 'Couldn’t you just open again?', goto: 'reopen' },
                    { label: 'You seem upset.', goto: 'upset' },
                  ],
                },
                resign: { text: 'I was told to.\nIt said TIME TO GO, so I’m going.\nI’m not one to make a scene.', follow: [{ label: 'Who told you?', goto: 'told' }] },
                told:   { text: 'It wasn’t signed.\nIt came in, I read it, and I folded.\nOne doesn’t ASK.' },
                blue:   { text: 'The blue?\nI LOVE the blue.\nI was going to be at a WEDDING.' },
                reopen: { text: 'I have CLEARED my DESK.', moodShift: -1 },
                upset:  { text: [['petula', 'I am NOT upset.'], ['', 'The floor shakes.'], ['petula', 'I had ten more days.']], follow: [{ label: 'You were very good at this.', goto: 'good' }] },
                good: {
                  text: [['petula', '...Was I?\nNobody’s said.'],
                         ['', 'The floor stops shaking.'],
                         ['petula', 'Go on, then.\nYou may look at where it came in.']],
                  moodShift: 1, next: 'still', exitLabel: 'Thank you, Petula.',
                },
                still: {
                  text: [['dot', 'She’s holding still.\nGood.\nThis is the Signal tracer.\nIt won’t tell you who sent a thing, or why.\nOnly which way it came from.']],
                  givesTool: 'tracer',
                },
              },
            },
            petal_tracer: {
              type: 'examination', tool: 'tracer', speaker: 'Signal tracer',
              bye: 'Put it away.',
              nodes: {
                start: { text: 'The needle swings about, looking for something to point at. How do you hold it?',
                  options: [{ label: 'Hold it against the vein from the stem.', goto: 'vein' }, { label: 'Hold it flat and let it settle.', goto: 'flat' }] },
                vein: { text: [['', 'The needle shivers, then swings away.'], ['dot', 'It didn’t care for that.']], fx: { color: '#3b8cff', label: 'Tracer: not from the stem', needle: 150 } },
                flat: {
                  text: [['', 'The needle swings past the stem and past the petal next door. It stops, pointing straight out through the skin of the petal.'],
                         ['dot', 'There’s nothing out there.\nIt’s just air.']],
                  revealsClue: 'from_air', fx: { color: '#f3c969', label: 'Tracer: out through the skin, at the air', needle: 75 },
                  next: 'second', exitLabel: 'Just air?',
                },
                second: {
                  text: [['dot', 'Hang on.\nYour sniffer’s got a second dial.\nIt says ETHYLENE.\nI always thought that was the last owner.']],
                },
              },
            },
            petal_sniffer: {
              type: 'examination', tool: 'sniffer', speaker: 'Gas sniffer',
              bye: 'Put it away.',
              nodes: {
                start: { text: 'The sniffer hums. Which dial do you turn?',
                  options: [{ label: 'Turn the OXYGEN dial.', goto: 'oxygen' }, { label: 'Turn the ETHYLENE dial.', goto: 'ethylene', requires: { clueFound: 'from_air' } }] },
                oxygen: { text: [['', 'The needle settles in the middle.'], ['dot', 'Air’s fine.\nWell, the oxygen is.']], fx: { color: '#59c8e8', label: 'Oxygen dial: normal', gauge: 0.5 } },
                ethylene: {
                  text: [['', 'The needle climbs to the end and stays there, trembling.'],
                         ['dot', 'Not the last owner, then.\nIt’s a gas.\nYou can’t see it.\nA flower makes a little when it gets old.\nThat isn’t a little.']],
                  revealsClue: 'ethylene', fx: { color: '#ff7a5a', label: 'Ethylene dial: all the way up', gauge: 1, gaugeEnd: 'tremble' },
                },
              },
            },
          },
        },
        {
          id: 'nucleus', parent: 'petal', label: 'Nucleus', scale: -5, arrive: 'arrive_nucleus',
          requires: { nodeVisited: 'petula.told' }, lockHint: 'That’s her private office.\nAsk her who told her to go first.',
          scene: 'sprites/scene/ch3/nucleus.png',
          info: 'The nucleus keeps the cell’s instructions, called genes. Most stay switched off until a signal calls for them.',
          sources: {
            eileen: {
              type: 'conversation', who: 'eileen', label: 'Talk to Eileen', temper: 'professional',
              nodes: {
                again: { text: 'Mind the threads.\nThat’s somebody’s whole carnation.' },
                done:  { text: 'If you want anything else, put it in a memo.' },
                start: {
                  text: 'Eileen.\nSwitches.\nIf it’s about the noise, I’m nearly done.',
                  options: [
                    { label: 'What are you switching on?', goto: 'switching' },
                    { label: 'Can you switch them off again?', goto: 'off' },
                    { label: 'What does the memo say at the top?', goto: 'memo', requires: { clueFound: 'ethylene' } },
                    { label: 'You’re killing this flower.', goto: 'accuse' },
                  ],
                },
                switching: { text: 'TIME TO GO.\nIt’s a long row.\nThere’s curling, there’s softening, there’s wilting.\nThere’s a LOT of wilting.', follow: [{ label: 'Who told you to?', goto: 'told' }] },
                told:      { text: 'I got the memo.\nI don’t read them.\nI file them.', follow: [{ label: 'What if the memos stopped?', goto: 'stopped' }] },
                stopped:   { text: 'Then so would I.\nWhat’s on stays on.\nBut I don’t start a new row without a memo.\nI’m not a MONSTER.', revealsClue: 'stops' },
                off:       { text: [['eileen', 'Off?'], ['', 'She looks at the switch for the first time.'], ['eileen', 'It doesn’t have an off.']] },
                memo:      { text: 'ETHYLENE.\nThey all do.\nEveryone gets that one.', follow: [{ label: 'Everyone?', goto: 'everyone' }] },
                everyone:  { text: 'Flowers get it, and it means FOLD.\nFruit gets it, and it means RIPEN.\nThen the fruit sends out more of it.\nTerrible gossip, fruit.', revealsClue: 'fruit' },
                accuse:    { text: 'I am FILING.', moodShift: -1 },
              },
            },
            nucleus_reader: {
              type: 'examination', tool: 'reader', speaker: 'Gene reader',
              bye: 'Put it away.',
              nodes: {
                start: { text: 'The Gene reader clicks, ready. Where do you aim?',
                  options: [{ label: 'Aim at a dark spool.', goto: 'dark' }, { label: 'Aim at the glowing row.', goto: 'row' }, { label: 'Aim at Eileen.', goto: 'eileen' }] },
                dark:   { text: [['', 'Nothing lights up. The label says HOW TO GROW A ROOT.'], ['dot', 'Every cell gets the full set.\nMost of it never comes up.']], fx: { color: '#8a7fa8', label: 'Gene reader: switched off' } },
                row: {
                  text: [['', 'Red lights run all the way down it: CURL. SOFTEN. WILT.\nThe last one says MAKE MORE ETHYLENE.'], ['dot', 'So it passes it on.\nLike a chain letter.']],
                  revealsClue: 'genes', fx: { color: '#ff4a3a', label: 'Gene reader: the whole row is on', picture: 'sprites/scene/ch3/nucleus_read.png', across: 'right' },
                },
                eileen: { text: [['', 'Nothing.'], ['eileen', 'I’m not a gene.\nI’m STAFF.']], fx: { color: '#e8d890', label: 'Gene reader: not a gene' } },
              },
            },
          },
        },
        {
          id: 'stem', label: 'Stem', scale: -4, arrive: 'arrive_stem', map: CARNATION_STEM,
          scene: 'sprites/scene/ch3/stem.png',
          info: 'A cut stem keeps drinking. Water runs up the same pipes it used when there were roots.',
          sources: {
            stan: {
              type: 'conversation', who: 'stan', label: 'Talk to Stan', temper: 'patient',
              nodes: {
                again: { text: 'Still standing!' },
                done:  { text: 'That’s all I know.\nIf you see the roots, tell them I’m fine.' },
                start: {
                  text: 'Afternoon!\nStan.\nI stand.\nAll good down here!',
                  options: [
                    { label: 'How’s the water?', goto: 'water' },
                    { label: 'Did you tell the petals to fold?', goto: 'fold' },
                    { label: 'What have you heard from the petals?', goto: 'petals' },
                    { label: 'What have you heard from the roots?', goto: 'roots' },
                  ],
                },
                water:  { text: 'Lovely!\nBit blue.\nI don’t ask.', follow: [{ label: 'Is the blue doing you any harm?', goto: 'harm' }] },
                harm:   { text: 'Look at me!\nStraight as a ruler.\nIt comes up blue, it goes on up blue, and it’s never once stopped.', revealsClue: 'stem_ok' },
                fold:   { text: 'Me?\nI hold things UP.\nIt’s the whole job.' },
                petals: { text: 'I asked how they were.\nThey sent me a form.' },
                roots:  { text: 'Funny you should ask.\nThere was a sort of a SNIP.\nThen it went very quiet.', follow: [{ label: 'Stan, about the roots...', goto: 'about' }] },
                about:  { text: [['dot', '(quietly) Leave him be.'], ['stan', 'What about them?'], ['you', 'They’re very proud of you.'], ['stan', 'Oh!\nOh, that’s NICE.']] },
              },
            },
            stem_tracer: {
              type: 'examination', tool: 'tracer', speaker: 'Signal tracer',
              nodes: { start: { text: [['', 'The needle points straight up, toward the flower.'], ['dot', 'Up.\nThat’s all it’s got to say.']],
                fx: { color: '#f3c969', label: 'Tracer: up, toward the flower', needle: 90 }, exitLabel: 'Put it away.' } },
            },
          },
        },
      ],
      mapLabel: 'Plant map: carnation', mapImage: 'sprites/map/carnation.png',
      hints: {
        low:  'Somebody told those petals to go.\nFind out which way the message came in.',
        mid:  'Flowers don’t all quit on the same day by accident.\nWhat does everyone in that room have in common?',
        full: 'You’ve got everything you need.\nStart with the room, then the petal, then the door.',
      },
      chain: {
        intro: 'Three gaps.\nWhat started it, what that did, and what Ines saw when she opened the door.\nI’ve got a fresh form.',
        wrongOrder: 'All true.\nNow tell it from the beginning.',
        slots: [
          { label: 'What started it', accept: ['tomatoes'], otherwise: 'That’s true, but it isn’t the start.\nWhat came before?',
            wrong: {
              dyed: [
                { requires: { clueFound: 'white' }, text: 'Then what happened to the white ones?\nLook again.' },
                { requires: { clueFound: 'from_air' }, text: 'Dye comes up the stem.\nWhich way did your tracer point?' },
                { requires: { clueFound: 'stem_ok' }, text: 'Stan’s been full of it for days.\nHow did he look to you?' },
                { text: 'Go in and see how the flower’s taking it.' },
              ],
              dial: 'That made it worse.\nBut who was she turning it up FOR?',
              fruit: 'Does it, now.\nAnd where would a flower meet a ripe fruit?',
              ethylene: 'Right.\nAnd what’s letting it off?',
              from_air: 'The air, yes.\nWhat’s in the room, putting something in it?',
              genes: 'Somebody had to send that memo.',
              stem_ok: 'That sounds like good news to me.\nWhat went wrong?',
            } },
          { label: 'What that did', accept: ['ethylene', 'genes'], otherwise: 'That doesn’t join the two ends up.\nWhat went on inside the petal?',
            wrong: {
              tomatoes: 'That’s what’s in the room.\nWhat did the flower get from it?',
              dyed: 'That’s what Ines did.\nWhat happened in the petal?',
              from_air: 'That’s which way it came.\nWHAT came?',
              fruit: 'That’s fruit.\nWhat did you find in the flower?',
            } },
          { label: 'What Ines sees', accept: ['folded'], otherwise: 'True, but that isn’t why she rang.\nWhat did she see when she opened the door?',
            wrong: {
              ethylene: 'True, but Ines can’t see that from the door.\nWhat made her call us?',
              genes: 'True, but Ines can’t see that from the door.\nWhat made her call us?',
              white: 'True, and there’s only one bucket of those.\nWhat about the rest of the room?',
            } },
        ],
      },
      cure: {
        intro: 'That holds together.\nNow, what do we DO about it?\nTwo gaps, and I’ve only got the one pen.',
        wrongOrder: 'Right two.\nWrong way around.',
        hint: 'It’s in the air, and it’s coming off something.\nDeal with the something.\nThen deal with the air.',
        cards: [
          { id: 'water',  text: 'Swap the blue water for plain water.' },
          { id: 'air',    text: 'Air the room, then turn it back down to nearly freezing.' },
          { id: 'ripen',  text: 'Warm the tomatoes up, so they finish ripening sooner.' },
          { id: 'move',   text: 'Move the tomatoes out of the cold room.' },
          { id: 'reopen', text: 'Give the folded flowers a long drink, until they open again.' },
          { id: 'seal',   text: 'Keep the door shut tight, so nothing else gets in.' },
        ],
        slots: [
          { label: 'Stop the cause', accept: ['move'], otherwise: 'That doesn’t stop it.\nWhat’s letting the gas off?',
            wrong: {
              water: 'The stem’s having a lovely week on that water.\nWhat’s wrong with the AIR?',
              ripen: 'Ripening’s what lets the gas off.\nYou’d get the lot at once.',
              seal: 'It’s already in.\nIt came in crates.',
              air: 'And tomorrow it’s back again.\nWhat’s letting it off?',
              reopen: 'That’s for the flowers.\nWhat about the thing that did it?',
            } },
          { label: 'Look after the rest of the flowers', accept: ['air'], otherwise: 'That won’t help the ones that are still shut.\nWhat’s hanging about in that room?',
            wrong: {
              water: 'There’s a bucket in plain water already.\nThat lot folded, too.',
              reopen: 'That row of switches hasn’t got an “off.”\nThink about the buds.',
              seal: 'With all that gas still inside?\nLet it OUT.',
              ripen: 'That’s for the tomatoes.\nWe’re on flowers.',
              move: 'That stops any more of it.\nWhat about what’s already in there?',
            } },
        ],
      },
      explanation: {
        title: 'Passing Gas',
        body: 'Plants use a gas called ethylene as a signal. In ripening fruit it means “ripen,” and the fruit then gives off even more. In a carnation it switches on the genes that age the petals, so they curl inward and wilt. Growers call this “sleepiness.” In a closed room, a few crates of ripe fruit can reach every flower at once. Keeping flowers very cold, and keeping fruit out, slows it down.',
        funFact: 'Carnations in homes with gas lamps often closed within hours. In 1908, two scientists worked out why: there was ethylene in the gas.',
      },
    },

    // ════════════════════════════════════════════════════════════════
    // CASE 4 — AN EAR FOR TROUBLE
    // ════════════════════════════════════════════════════════════════
    {
      id: 'corn',
      tag: 'Case 4',
      name: 'An Ear for Trouble',
      stop: { place: 'Cornfield', after: 'The thieves are gone and the rest of the corn is standing up. The beans are keeping watch. The radio is still talking.' },
      intro: 'track', ending: 'ending', epilogue: 'report',
      beforeEnding: { cutscene: 'may_we', unlessFlag: 'heard_may' },   // for a player who solves it without going back to the roots
      startTools: ['dye'],
      clues: [
        { id: 'rolled',     text: 'The corn is knee high in August. Its leaves are rolled up tight, even at night.', nudge: 'Look at the corn.\nThen ask yourself what time it is.' },
        { id: 'tomatoes',   text: 'Tomatoes wilted and died in this same patch last year.', nudge: 'Something was in that patch before the corn.\nAsk Husk.\nQuietly.' },
        { id: 'plow',       text: 'Husk bought a secondhand plow this spring. It still had another field’s dirt on it.', nudge: 'Something came to this farm that wasn’t here last year.\nAsk Husk what’s new.\nThen ask how new.',
          extra: { requires: { nodeVisited: 'nick.moved' }, text: 'Nick grew up in another field. One day his dirt went for a ride.' } },
        { id: 'wet',        text: 'The Soil probe finds plenty of water around the roots.', nudge: 'Husk has a probe.\nAsk if the soil’s dry, and then ask nicely.' },
        { id: 'clear',      text: 'Blue Dye runs through the leaf’s water pipes without a stop. The pipes are clear.', nudge: 'You’ve still got Ines’s Dye.\nTry it in the leaf.' },
        { id: 'no_sugar',   text: 'Sue sends sugar down to the roots every day. The roots say it never arrives.', nudge: 'There’s somebody in that leaf with a complaint.\nLet her make it.' },
        { id: 'turns_off',  text: 'Most of the Dye turns off halfway along the root, into a pale lump.', nudge: 'Water goes in at the root and doesn’t come out at the leaf.\nPut some color in it.' },
        { id: 'overheard',  text: 'The corn called for Rhizo. Dusty seeds in the soil heard it first, and sprouted.', nudge: 'There’s an old friend waiting by the roots.\nAsk what for.' },
        { id: 'tagged',     text: 'The tagged sugar from the leaf has ended up inside Nick.', nudge: 'Tag one in the leaf.\nThen go and see who’s got it.' },
        { id: 'purple',     text: 'The bottom leaves have purple edges.', bonus: true },
        { id: 'flowers',    text: 'Nick is looking forward to flowering, and then to dropping thousands of seeds.', bonus: true },
        { id: 'beans',      text: 'Rhizo says the seeds wake up for beans, too, but can’t get into a bean’s roots.', bonus: true },
      ],
      cutscenes: {
        drive: {
          speaker: 'The van', sprites: { icon: 'sprites/object/ch1/van.png' },
          nodes: {
            start: {
              text: [['', 'The next morning. The van isn’t on the hill where you left it. It’s back outside the florist’s.'],
                     ['you', 'Did we leave the brick in Ines’s door?'],
                     ['dot', 'We left the brick in Ines’s door.']],
              next: 'corn', exitLabel: 'Where to now?',
            },
            corn: {
              text: [['', 'By the time the houses run out, it’s getting dark.'],
                     ['dot', 'Corn.\nIt’s wilting.\nThe farmer whispered the whole call.\nSaid it was on account of the ears.']],
              options: CORN_ASK,
            },
            ears:    { text: [['dot', 'I did ask.\nHe said, “Exactly.”']], options: CORN_ASK },
            farmer:  { text: [['dot', 'Kernel Husk.']], options: [{ label: 'He’s a colonel?', goto: 'colonel' }].concat(CORN_ASK) },
            colonel: { text: [['dot', 'No.\nIt’s his name.\nWith a K.\nHis mother grew corn too.']], options: CORN_ASK },
            saa:     { text: [['dot', '“Speak up.”\nSo he hung up.']], options: CORN_ASK },
            brick:   { text: [['dot', 'We’ve got TWO bricks.\nI’ve learned.']], options: CORN_ASK },
          },
        },
        track: {
          speaker: 'The cornfield', sprites: { icon: 'sprites/object/ch4/shed.png' },
          nodes: {
            start: {
              scene: 'sprites/scene/ch4/track.png',
              text: [['', 'The end of a long dirt track. Corn stands on both sides, black against the last of the light. There is one farmhouse, one shed with a tall mast, and nobody else for miles. From the shed comes a warm, cheerful voice.'],
                     ['radio', '...and that’s the wheat.\nTurning now to corn.\nCorn is growing.']],
              next: 'lantern', exitLabel: 'Walk toward the voice.',
            },
            lantern: {
              text: [['', 'A lantern swings toward you between the rows. The man holding it has a finger to his lips.'],
                     ['dot', '(whispering) Why are we whispering?'],
                     ['husk', '(whispering) EARS.']],
              exitLabel: 'Follow the lantern.',
            },
          },
        },
        dropper: {
          speaker: 'Eyedropper', sprites: { icon: 'sprites/object/ch4/eyedropper.png' },
          nodes: {
            start: {
              scene: 'sprites/scene/ch4/eyedropper.png', move: 'shrink', scale: -3,
              text: [['', 'The machine hums between the rows. The lantern dims. So does the farmhouse. The radio slows to a growl, then picks itself up again.'],
                     ['', 'The eyedropper comes down and sets your water drop on the lip of a rolled-up leaf. From here it’s a long green slide into the dark.'],
                     ['dot', 'Elbows in.\nI’d normally say mind the step.\nThere isn’t one.']],
              exitLabel: 'Let go.',
            },
          },
        },
        arrive_leaf: {
          speaker: 'Leaf', sprites: { icon: 'sprites/object/ch4/leaf.png' },
          nodes: {
            start: {
              text: [['', 'You slide to a stop inside the leaf. Rings of plump green cells are packed around long, clear pipes, like petals around a drain. It ought to be roomy. But the whole leaf has rolled itself up, and the ceiling is touching the floor.'],
                     ['dot', '(whispering) You can talk in there.\nHe says the LEAVES are fine.']],
              exitLabel: 'Look around.',
            },
          },
        },
        arrive_roots: {
          speaker: 'Roots', sprites: { icon: 'sprites/object/ch4/roots.png' },
          nodes: {
            start: {
              text: [['', 'Thick pale roots run through dark, wet soil. The water shines on every grain. Down here the radio is only a hum, but you can feel it in the ground. Violet threads sit neatly folded at one side, like someone in a waiting room. Halfway along the root is a pale lump that doesn’t match anything.'],
                     ['dot', 'Plenty of water.\nPlenty of root.\nSo what’s it waiting for?']],
              exitLabel: 'Look around.',
            },
          },
        },
        arrive_join: {
          speaker: 'The join', sprites: { icon: 'sprites/object/ch4/join.png' },
          nodes: {
            start: {
              text: [['', 'You squeeze in between two cells that used to be neighbors. Something pale and thick has pushed through the wall of the root and grown straight into its pipes. On one side is the corn, thin and dry. On the other is a round white room, dripping wet and stacked to the roof with sugar. Somebody has put up a shelf.'],
                     ['dot', 'Well, SOMEBODY’S comfortable.']],
              exitLabel: 'Look around.',
            },
          },
        },
        // The odd moment. It plays at the roots as soon as the player has both clues it needs.
        may_we: {
          speaker: 'The translator', sprites: { icon: 'sprites/npc/translator_amber.png' },
          nodes: {
            start: {
              scene: 'sprites/scene/ch4/roots.png', scale: -4, cue: 'quiet',
              text: 'Rhizo’s threads go still. It takes a moment to notice why.\nThe hum in the ground has stopped.\nUp in the shed, for the first time in sixty years, the radio has nothing to say.',
              next: 'out', auto: 3200,
            },
            out:   { text: 'The translator’s light goes out.', next: 'amber', auto: 2400 },
            amber: { text: 'Then it comes back on.\nAmber.', next: 'blink', auto: 2200 },
            blink: { text: 'It blinks three times.', blink: 3, next: 'may', auto: 3200 },
            may:   { text: [['translator_amber', 'May we']], signal: 'slow', next: 'who', auto: 3600 },
            who: {
              text: [['', 'And that’s all.'],
                     ['rhizo', '...Was that you, small one?'],
                     ['you', 'No.'],
                     ['nick', '(muffled, through the wall) Wasn’t me!\nI’d never ASK!']],
              options: [{ label: 'May you WHAT?', goto: 'what' }, { label: 'Is it another thief?', goto: 'thief' }],
            },
            what:  { text: [['', 'Nobody answers.'], ['rhizo', 'It did not finish.\nPerhaps it is waiting to hear if it may.']], next: 'manners', exitLabel: 'Then who was it?' },
            thief: { text: [['rhizo', 'No.\nA thief does not ask.\nThat one asked.']], next: 'manners', exitLabel: 'Then who was it?' },
            manners: {
              setsFlag: 'heard_may', cueAfter: '-quiet',
              text: [['rhizo', 'I have been in the ground a long time.\nWhoever that was has better manners than most of it.'],
                     ['', 'The amber light goes out. The hum comes back, in the middle of a sentence about barley.'],
                     ['dot', '(writing) “May we.”\nNo question mark.\nThree blinks.\nI counted.']],
              options: [{ label: 'The radio stopped, too.', goto: 'radio' }, { label: 'It’s asking for something.', goto: 'asking' }],
            },
            radio:  { text: [['dot', 'Loose wire, I expect.']], exitLabel: 'Carry on.' },
            asking: { text: [['dot', 'Aren’t they all.']], exitLabel: 'Carry on.' },
          },
        },
        ending: {
          speaker: 'The roots', sprites: { icon: 'sprites/object/ch4/roots.png' },
          nodes: {
            start: {
              scene: 'sprites/scene/ch4/roots.png', scale: -4,
              text: [['', 'At the roots. Rhizo is on one side of the wall and Nick is on the other. Both have been listening.'],
                     ['dot', 'So it isn’t the tomato wilt.\nThat only wants tomatoes.'],
                     ['dot', 'It’s a weed.\nWITCHWEED.\nIt grows on other plants’ roots, underground, where nobody looks.']],
              next: 'heard', exitLabel: 'And it was listening.',
            },
            heard: {
              text: [['dot', 'It came in as seed, in the dirt on that plow.\nThe corn called for Rhizo, and the witchweed heard.\nIt woke up, plugged itself in, and helped itself.'],
                     ['dot', 'I left the report blank this time.\nFirst one I’ve got right.']],
              next: 'nick', exitLabel: 'Look through the wall.',
            },
            nick: {
              text: [['nick', 'So she WASN’T calling me.']],
              options: [{ label: 'And you are?', goto: 'meet', requires: { not: { nodeVisited: 'nick.start' } } }].concat(NICK_CALL),
            },
            meet:  { text: [['nick', 'Nick Sapp!\nI’m a houseguest!\nMind the wall.\nI came through it.']], options: NICK_CALL },
            rhizo: { text: [['nick', 'But I came so QUICKLY.']], next: 'nine', exitLabel: 'You did.' },
            check: { text: [['nick', 'I heard “find me.”\nI didn’t hear a NAME.']], next: 'nine', exitLabel: 'She didn’t say one.' },
            nine: {
              text: [['nick', 'I waited nine years in that dirt.\nNot a sound.\nThen somebody called.\nA seed my size packs light, you know.\nOnce I wake up, I’ve got a few days to find a root.\nThat’s all the lunch I’ve got.']],
              next: 'asked', exitLabel: 'So you took hers.',
            },
            asked: {
              text: [['rhizo', 'You might have asked.'],
                     ['nick', 'Would she have said yes?'],
                     ['rhizo', 'No.'],
                     ['', 'A long pause.'],
                     ['rhizo', 'But you would have ASKED.']],
              next: 'let_go', exitLabel: 'Nick, can you let go of the root?',
            },
            let_go: {
              text: [['nick', 'I don’t think I can.\nI don’t know which bit is me any more.']],
              options: [{ label: 'I’m sorry, Nick.', goto: 'sorry' }, { label: 'You really did bring a straw.', goto: 'straw' }],
            },
            sorry: { text: [['nick', 'Don’t be.\nBest three weeks of my life.\nRunning WATER.']], next: 'field', exitLabel: 'Goodbye, Nick.' },
            straw: { text: [['nick', 'I THOUGHT somebody would notice.']], next: 'field', exitLabel: 'Goodbye, Nick.' },
            field: {
              scene: 'sprites/scene/ch4/shoots.png', move: 'grow', scale: 0,
              text: [['', 'You ride a droplet out of the leaf and land in the field at full size. Dot has dug up one small plant. A cluster of thick white shoots is stuck to its roots.']],
              next: 'blue', exitLabel: 'Look closer.',
            },
            blue: {
              scene: 'sprites/scene/ch4/shoots_blue.png', move: 'slow',
              text: [['', 'As the lantern light falls on them, they slowly turn blue.'],
                     ['husk', '(whispering) Is that the dye?'],
                     ['you', 'It isn’t the dye.'],
                     ['dot', 'It really isn’t.\nThey do that in air.\nInes is going to be unbearable.']],
              next: 'witchweed', exitLabel: 'Show Husk the roots.',
            },
            witchweed: {
              text: [['you', 'It’s witchweed.\nIts seeds were in the soil.\nThey heard your corn calling, and they plugged into its roots.'],
                     ['husk', 'They HEARD it?']],
              next: 'fifty', exitLabel: 'They heard it.',
            },
            fifty: {
              text: [['husk', 'Fifty years I’ve whispered.\nMy mother whispered.\nFifty years they’ve laughed at me in town.'],
                     ['', 'And then, out loud, for the first time in his life:'],
                     ['husk', 'AND IT WAS THE CORN THAT WAS LOUD?'],
                     ['', 'Somewhere across the field, an owl leaves.']],
              options: [
                { label: 'You were right that something was listening.', goto: 'right' },
                { label: 'The seeds came in on your plow.', goto: 'plow', requires: { clueFound: 'plow' } },
                { label: 'It was short of minerals. That’s why it called so loudly.', goto: 'minerals', requires: { clueFound: 'purple' } },
              ],
            },
            right:    { text: [['husk', '(whispering again) I’d like that in writing.']], next: 'save', exitLabel: 'About this corn...' },
            plow:     { text: [['husk', '...It wasn’t free dirt.']], next: 'save', exitLabel: 'About this corn...' },
            minerals: { text: [['husk', 'It could have asked ME.\nI was standing right HERE.']], next: 'save', exitLabel: 'About this corn...' },
            save: {
              text: [['husk', 'Can you save it?'],
                     ['you', 'Not this patch.\nThey can’t be unplugged.\nBut they haven’t flowered yet, so they haven’t dropped any new seeds.\nStop them here, and you keep the rest of the field.']],
              next: 'list', exitLabel: 'Write Husk a list.',
            },
            list: {
              scene: 'sprites/scene/ch4/checklist.png',
              type: 'terminal',
              text: 'TO GET RID OF A HOUSEGUEST\n\n[ ] Report it. Let the inspectors clear the patch before anything flowers.\n[ ] Keep the soil here. Clean every boot, tire and secondhand plow.\n[ ] Grow soybeans here for the next few years. They wake the seeds, but the seeds can’t plug in.\n[ ] Feed the soil, so the next corn doesn’t have to shout.',
              next: 'report_it', exitLabel: 'Hand it to Husk.',
            },
            report_it: { text: [['husk', 'Report it to WHO?'], ['dot', 'The SAA, I’m afraid.\nYou’ll have to speak up.']], next: 'later' },
            later: {
              scene: 'sprites/scene/ch4/next_summer.png',
              text: [['', 'The next summer. Where the sick patch was, there are soybeans, waist high and very green. A sign says SUPPLIED BY SOY WHAT. Beyond them the corn stands over everybody’s heads. Husk is walking between the rows, talking in a perfectly normal voice. Behind his back, he is holding a finger to his lips.'],
                     ['radio', 'Beans are growing.\nCorn is growing.']],
              exitLabel: 'What did we learn?',
            },
          },
        },
        report: {
          speaker: 'The report', sprites: { icon: 'sprites/object/ch1/report.png' },
          nodes: {
            start: {
              scene: 'sprites/scene/ch4/report.png',
              text: [['', 'Back at the van, that same night. The engine is off. The form is on the hood: ANYTHING UNUSUAL? The box has its own page now. Across the dark field, the radio is signing off.'],
                     ['radio', 'That’s all the news from the ground.\nWherever you are, thank you for listening.\nThis has been GROWING THINGS.']],
              next: 'stars', exitLabel: 'Look over at the shed.',
            },
            stars: {
              text: 'You look at the shed.\nThen at the dish on its back.\nThen, for quite a long time, at the stars.',
              options: [{ label: 'Dot, what did the translator say in the van?', goto: 'said' }, { label: 'Dot, how far does a radio go?', goto: 'far' }],
            },
            said: { text: [['dot', '“Are growing things.”\nWhy?']], next: 'line', exitLabel: '...No reason.' },
            far:  { text: [['dot', 'Until something stops it, I should think.\nWhy?']], next: 'line', exitLabel: '...No reason.' },
            line: {
              text: [['dot', 'There’s a new line on the form.\n“In your opinion, was it a THIEF or a GUEST?”\nThe Director put it in this morning.\nShe’s been reading my slips.']],
              options: [{ label: 'Write “Thief.”', goto: 'thief' }, { label: 'Write “Guest.”', goto: 'guest' }, { label: 'Write “It hasn’t come in yet.”', goto: 'not_yet' }],
            },
            thief:   { remember: { visitor: 'thief' }, text: [['dot', '(writing) Thief.\nIt’s got a funny way of going about it.']], next: 'lobby', exitLabel: 'Put the pen down.' },
            guest:   { remember: { visitor: 'guest' }, text: [['dot', '(writing) Guest.\nI’ll see if we’ve got biscuits.']], next: 'lobby', exitLabel: 'Put the pen down.' },
            not_yet: { remember: { visitor: 'not_yet' }, text: [['dot', '(writing) That’s true.\nIt’s still on the step.']], next: 'lobby', exitLabel: 'Put the pen down.' },
            lobby: {
              scene: 'sprites/scene/ch4/front_door.png',
              text: [['', 'Back at the Bureau. It’s nearly midnight, and every light in the lobby is on. Halloway is up a stepladder with a tape measure, measuring the front door.'],
                     ['halloway', 'Dr. {name}!\nIt wasn’t a prank.\nI telephoned the SAA and SHOUTED at them.']],
              next: 'they_said', exitLabel: 'What did they say?',
            },
            they_said: { text: [['halloway', 'They said, “Who is this?”']], next: 'she_said', exitLabel: 'What did you say?' },
            she_said: {
              text: [['halloway', 'I said, “We grow tomatoes.”\nAnd I hung up.'],
                     ['', 'She lowers the tape measure.'],
                     ['halloway', 'So it’s not them.\nIt’s INVADERS.']],
              next: 'outside', exitLabel: 'Invaders from where?',
            },
            outside: {
              text: [['halloway', 'OUTSIDE.'],
                     ['dot', 'Outside what?'],
                     ['halloway', 'The BUILDING, Dot!\nIt says hello.\nIt says it HEARD us.\nNow it wants to know if it MAY.']],
              options: [{ label: 'That’s quite polite, for an invader.', goto: 'polite' }, { label: 'What if we just said yes?', goto: 'yes' }],
            },
            polite: { text: [['halloway', 'That’s how they get IN.']], next: 'lock', exitLabel: 'So what do we do?' },
            yes:    { text: [['halloway', 'Yes to WHAT?\nNobody signs a thing until they’ve read the end of it.']], next: 'lock', exitLabel: 'So what do we do?' },
            lock: {
              text: [['halloway', 'We need a bigger lock.\nOn EVERY door.'],
                     ['dot', 'The loading dock hasn’t got a door.'],
                     ['halloway', 'Then get it a door!\nAnd put a lock on it!']],
              next: 'drawer', exitLabel: 'Good night, Director.',
            },
            drawer: {
              scene: 'sprites/scene/ch4/drawer.png',
              text: 'Later, after you’ve gone. Dot has been given the first of the new locks. It’s the size of a loaf of bread.\nShe opens the drawer labeled ODD THINGS, MISC. and files the new slip behind the last one.\n“Hello.” “We heard you.” “are growing things.” “May we”\nShe tries the lock on the drawer. It doesn’t fit. She uses it to prop the drawer open, and goes to put the kettle on.',
              exitLabel: 'Continue',
            },
          },
        },
      },
      locations: [
        {
          id: 'field', label: 'Field', outside: true, scale: 0,
          scene: 'sprites/scene/ch4/field.png',
          info: 'The corn at normal size, with Husk, a lantern and a great many ears.',
          map: { box: [330, 14, 130, 34] },
          enter: {
            to: 'leaf', x: 50, y: 60, label: 'Corn: go inside', button: 'Shrink device', cutscene: 'dropper',
            requires: { nodeVisited: 'husk.start' }, warn: 'Ask him first.\nQuietly.',
          },
          sources: {
            corn: {
              type: 'examination', speaker: 'The corn', sprites: { icon: 'sprites/object/ch4/corn.png' }, label: 'Look at the corn',
              nodes: {
                start: {
                  text: 'Everything outside the patch is over your head.\nEverything inside it looks like it’s trying not to be noticed.',
                  options: [{ label: 'Look at the leaves.', goto: 'leaves' }, { label: 'Hold the lantern near the ground.', goto: 'lantern' }, { label: 'Look for bugs, bites or spots.', goto: 'bugs' }],
                },
                leaves:  { text: 'They are curled up lengthwise, like rolled umbrellas.', follow: [{ label: 'Is that normal?', goto: 'normal' }] },
                normal:  { text: [['dot', '(whispering) Corn rolls up when it’s thirsty.\nMostly at noon.\nBy night it ought to let go.']], revealsClue: 'rolled' },
                lantern: { text: 'The lowest leaves aren’t only green.\nSomething has colored them.', follow: [{ label: 'Look at the edges.', goto: 'edges' }] },
                edges:   { text: [['', 'Purple, from the tip inward, as if they’d been dipped in ink.'], ['dot', 'That’s pretty.\nIt’s never good when it’s pretty.']], revealsClue: 'purple' },
                bugs:    { text: [['', 'Nothing. Not a hole, not a spot, not a single thing out of place.'], ['dot', 'Whatever it is, it isn’t up here.']] },
              },
            },
            husk: {
              type: 'conversation', who: 'husk', label: 'Talk to Husk', temper: 'prickly',
              nodes: {
                again: { text: 'Anything?\nJust nod.' },
                done:  { text: 'That’s all I know.\nAnd now THEY know it too.' },
                start: {
                  text: [['', 'A big man with a small voice. He has a corn husk tucked in his hatband, and felt slippers on over his boots.'],
                         ['husk', '(whispering) Evening.\nMind what you say.\nThey’re ALL ears.']],
                  options: [
                    { label: 'What happened to this patch?', goto: 'patch' },
                    { label: 'Is the soil dry?', goto: 'dry' },
                    { label: 'Is anything new on the farm this year?', goto: 'new' },
                    { label: 'CAN YOU SPEAK UP?', goto: 'loud' },
                    { label: 'Why do you whisper?', goto: 'whisper' },
                  ],
                },
                patch: { text: 'Came up fine.\nThen it stopped.\nThen it curled.\nI water it, and it curls HARDER.', follow: [{ label: 'What grew here last year?', goto: 'last_year' }] },
                last_year: { text: 'Tomatoes.\nJust in this patch.\nThey wilted and died, the lot of them.\nI took it personally.', next: 'quick', exitLabel: 'I’m sorry for your loss.' },
                quick:     { text: [['dot', 'Wilting.\nIn a patch where tomatoes wilted.\nWell, that was quick.']], revealsClue: 'tomatoes' },
                dry: {
                  text: 'That’s just it.\nIt’s DAMP.\nI’ve got a Soil probe.\nIt was my grandmother’s.',
                  follow: [
                    { label: 'May I borrow it?', goto: 'borrow', requires: { moodIsNot: 'annoyed' } },
                    { label: 'May I borrow it?', goto: 'refuse', requires: { not: { moodIsNot: 'annoyed' } } },
                  ],
                },
                borrow:  { text: [['husk', 'You asked nicely.\nMost don’t.'], ['', 'Dot shrinks it to match.']], givesTool: 'probe' },
                refuse:  { text: 'It’s a QUIET probe.', options: [{ label: 'Please. I’ll be quiet with it.', goto: 'quiet' }, { label: 'Never mind.', goto: '__exit__' }] },
                quiet:   { text: [['', 'He hands it over.\nDot shrinks it to match.']], givesTool: 'probe', moodShift: 1 },
                new:     { text: 'No.\nWell.\nA plow.', follow: [{ label: 'A new plow?', goto: 'plow' }] },
                plow:    { text: 'New to ME.\nCame from a fellow who’d given up farming.\nStill had his field stuck to it.\nI thought, free dirt.', revealsClue: 'plow' },
                loud:    { text: [['', 'Every leaf in the field seems to turn.'], ['husk', '(whispering) Now they KNOW.']], moodShift: -1 },
                whisper: { text: 'My mother whispered.\nHer mother whispered.\nYou don’t raise a thing with that many ears and tell it your BUSINESS.', follow: [{ label: 'Has it ever told anyone?', goto: 'told' }] },
                told:    { text: 'Not that I’ve heard.' },
              },
            },
            radio: {
              type: 'examination', speaker: 'The radio', sprites: { icon: 'sprites/npc/radio.png' }, label: 'Listen to the radio', bye: 'Leave it talking.',
              nodes: {
                start: {
                  text: [['', 'The voice comes from a loudspeaker on the shed. It has not taken a breath since you arrived.'],
                         ['radio', 'You’re listening to GROWING THINGS.\nBeans are growing.\nBarley is growing.\nTomatoes are growing, and good for them.']],
                  options: [{ label: 'Who is that?', goto: 'who' }, { label: 'You whisper, but you leave THAT on?', goto: 'that' }, { label: 'Is the dish meant to point that way?', goto: 'dish' }],
                },
                who:     { text: [['husk', 'Nobody.\nIt’s a machine.\nMy grandfather built it to read out the crop reports.\nIt’s gone all night, every night, for sixty years.']], follow: [{ label: 'Who listens to it?', goto: 'listens' }] },
                listens: { text: [['husk', 'Nobody’s ever written in.']] },
                that:    { text: [['husk', 'That’s not ME talking.']] },
                dish: {
                  text: [['', 'At the top of the mast, a big dish is tipped right over on its back, facing the stars.'],
                         ['husk', 'Storm did that, before I was born.\nIt used to point at town.\nNow it points straight up.']],
                  follow: [{ label: 'What’s up there?', goto: 'up' }],
                },
                up:      { text: [['husk', 'Nothing.\nLovely clear signal, though.']] },
              },
            },
            field_probe: {
              type: 'examination', tool: 'probe', speaker: 'Soil probe',
              bye: 'Put it away.',
              nodes: {
                start: { text: 'It has one long spike and three needles: WATER, SALT and HEAT. Where do you push it in?',
                  options: [{ label: 'Push it into the track.', goto: 'track' }, { label: 'Push it in deep, next to a sick plant.', goto: 'deep' }, { label: 'Push it into the fence post.', goto: 'post' }] },
                track: { text: [['', 'The needle barely moves.'], ['dot', 'Dry as a biscuit.\nBut nobody’s planted the road.']], fx: { color: '#c9a36a', label: 'WATER needle: nearly empty', gauge: 0.06 } },
                deep: {
                  text: [['', 'The WATER needle swings up past halfway and stays there. SALT stays at nothing. HEAT says it’s a warm night.'],
                         ['dot', 'So there’s a drink down there.\nIt isn’t getting it.']],
                  revealsClue: 'wet', fx: { color: '#59c8e8', label: 'WATER needle: past halfway', gauge: 0.68 },
                },
                post: { text: [['husk', '(whispering) That’s a post.']], fx: { color: '#c9a36a', label: 'WATER needle: it’s a post', gauge: 0 } },
              },
            },
            field_dye: {
              type: 'examination', tool: 'dye', speaker: 'Dye',
              bye: 'Put it away.',
              nodes: {
                start: { text: 'A label is tied to the bottle: “IT WASN’T THE DYE. Love, Ines.”', options: [{ label: 'Pour some on the soil.', goto: 'soil' }] },
                soil:  { text: [['dot', 'Now it’s blue dirt.\nTry it on the inside.']], fx: { color: '#3b8cff', label: 'Dye: blue dirt' } },
              },
            },
          },
        },
        {
          id: 'leaf', label: 'Leaf', scale: -4, arrive: 'arrive_leaf', map: CORN_LEAF,
          scene: 'sprites/scene/ch4/leaf.png',
          info: 'Corn leaves make sugar from light and send it down to the roots. When water runs short, the leaf rolls up to lose less of it.',
          sources: {
            sue: {
              type: 'conversation', who: 'sue', label: 'Talk to Sue', temper: 'professional',
              nodes: {
                again: { text: 'Is it about the parcel?\nIt’s always about the parcel.' },
                done:  { text: 'That’s all I’ve got on file.\nPlease rate your experience.' },
                start: {
                  text: 'Sugar dispatch, Sue Crose speaking.\nIf it’s about a missing parcel, join the queue.',
                  options: [
                    { label: 'What do you send?', goto: 'send' },
                    { label: 'Why is the leaf rolled up?', goto: 'rolled' },
                    { label: 'Is something stuck in the pipes?', goto: 'pipes' },
                    { label: 'Maybe you forgot to send it.', goto: 'forgot' },
                  ],
                },
                send:   { text: 'Sugar.\nI make it all day, and I send it down to the roots.\nIt’s first class.', follow: [{ label: 'And it gets there?', goto: 'there' }] },
                there:  { text: 'It LEAVES here.\nI have the receipts.\nThen the roots write back and say, “What sugar?”\nEvery day!', revealsClue: 'no_sugar', next: 'tag', exitLabel: 'I’ll look into it.' },
                tag:    { text: [['dot', 'I’ve got something for that.\nMolecule tag.\nYou clip it on one bit of sugar, and it lights up wherever the sugar goes.\nLike a luggage label.\nBut it works.']], givesTool: 'tag' },
                rolled: { text: 'No water.\nI put in for some.\nThey sent me a DRIP.' },
                pipes:  { text: 'In MY pipes?\nLook at them.\nYou could eat your lunch off them.\nIf there were any lunch.' },
                forgot: { text: 'I have forgotten NOTHING.\nI have it in TRIPLICATE.', moodShift: -1 },
              },
            },
            leaf_dye: {
              type: 'examination', tool: 'dye', speaker: 'Dye',
              bye: 'Put it away.',
              nodes: {
                start: { text: 'One drop is plenty in here. Where do you put it?', options: [{ label: 'Put a drop in the pipe.', goto: 'pipe' }, { label: 'Put a drop on Sue.', goto: 'sue' }] },
                pipe: {
                  text: [['', 'A thin blue thread runs the whole length of the leaf, end to end, and never once stops. The walls are smooth and bare.'],
                         ['dot', 'No plugs.\nNo threads.\nIt’s just not very MUCH.']],
                  revealsClue: 'clear', fx: { color: '#3b8cff', label: 'Dye: runs all the way through', picture: 'sprites/scene/ch4/leaf_dye.png', across: 'right' },
                },
                sue: { text: [['sue', 'That is going in the COMPLAINT.']], fx: { color: '#3b8cff', label: 'Dye: on Sue' } },
              },
            },
            leaf_tag: {
              resultStep: 'sugar',
              type: 'examination', tool: 'tag', speaker: 'Molecule tag',
              bye: 'Put it away.',
              nodes: {
                start: { text: 'The Molecule tag clicks, ready. What do you clip it to?', options: [{ label: 'Clip it to a water drop.', goto: 'drop' }, { label: 'Clip it to a sugar.', goto: 'sugar' }] },
                drop: { text: [['', 'The drop evaporates.\nThe tag falls on the floor.'], ['dot', 'Something that’s going DOWN, maybe.']], fx: { color: '#59c8e8', label: 'Tag: on the floor' } },
                sugar: {
                  text: [['', 'It snaps shut and glows gold. Sue stamps it. The sugar drops into the down pipe and is gone.'],
                         ['sue', 'First class!\nYou SAW me!'],
                         ['dot', 'Off it goes.\nLet’s see where it turns up.']],
                  setsFlag: 'sugar_tagged', fx: { color: '#f3c969', label: 'Tag: one sugar, on its way down', picture: 'sprites/scene/ch4/leaf_tag.png', labelHigh: true },
                },
              },
            },
          },
        },
        {
          id: 'root', label: 'Roots', scale: -4, arrive: 'arrive_roots', map: CORN_ROOT,
          scene: 'sprites/scene/ch4/roots.png',
          info: 'Roots take in water and minerals. When corn needs help finding minerals, its roots let out a signal to call a friendly fungus.',
          deeper: { to: 'join', x: 50, y: 52, label: 'Go deeper: the join', button: 'Go deeper' },
          leaveGuard: { source: 'may_we', unlessFlag: 'heard_may', requires: { clueFound: ['overheard', 'tagged'] }, atOnce: true },
          sources: {
            rhizo: {
              type: 'conversation', who: 'rhizo', label: 'Talk to Rhizo', temper: 'prickly',
              nodes: {
                again: { text: 'Still waiting.\nIt is no trouble.\nIt is a GREAT deal of trouble.' },
                done:  { text: 'I have said it all, small one.\nSome of it twice.' },
                start: {
                  text: [['rhizo', 'Small one.\nYou are a long way from the tomatoes.'], ['you', 'So are you.'], ['rhizo', 'I travel light.']],
                  options: [
                    { label: 'What are you doing here?', goto: 'waiting' },
                    { label: 'Is this the stranger from the greenhouse?', goto: 'stranger' },
                    { label: 'Did you take the corn’s sugar?', goto: 'accuse' },
                    { label: 'Can’t you just go in?', goto: 'go_in' },
                  ],
                },
                waiting:  { text: 'Waiting.\nI was CALLED.', follow: [{ label: 'Who called you?', goto: 'called' }] },
                called:   { text: 'The corn.\nShe was short of minerals, so she called.\n“Come and find me.”\nI set out at once.\nI am not quick.', follow: [{ label: 'And when you got here?', goto: 'got_here' }] },
                got_here: { text: 'There was somebody in my place.\nThere are seeds in this soil, small as dust.\nI had passed them, and they were asleep.\nThen she called again, LOUDER.\nThey were nearer.', revealsClue: 'overheard', follow: [{ label: 'Do they wake up for anyone else?', goto: 'anyone' }] },
                anyone:   { text: 'For beans.\nBeans call, and up they jump.\nBut they do not fit a bean’s door.\nThey knock, and they knock, and they run out of lunch.', revealsClue: 'beans' },
                stranger: { text: 'No.\nThat one cares only for tomatoes.\nIt is asleep over there.\nIt has not so much as looked at the corn.' },
                accuse:   { text: [['rhizo', 'I TRADE.'], ['', 'The threads fold themselves tighter.'], ['rhizo', 'I have not been offered so much as a chair.']], moodShift: -1 },
                go_in:    { text: 'One waits to be let in.\nShe is busy being robbed.' },
              },
            },
            root_dye: {
              type: 'examination', tool: 'dye', speaker: 'Dye',
              bye: 'Put it away.',
              nodes: {
                start: { text: 'The Dye is ready. Where do you put it?', options: [{ label: 'Put a drop in at the root tip.', goto: 'tip' }, { label: 'Put a drop on Rhizo.', goto: 'rhizo' }] },
                tip: {
                  text: [['', 'Blue slides into the root and sets off toward the stem. Halfway there, most of it swerves. It pours sideways into the pale lump, and only a thin blue thread carries on up.'],
                         ['dot', 'That’s not a leak.\nLeaks don’t have a FAVORITE.']],
                  revealsClue: 'turns_off', fx: { color: '#3b8cff', label: 'Dye: most of it turns off into the lump', picture: 'sprites/scene/ch4/roots_dye.png', rise: [78, 2] },
                },
                rhizo: { text: [['rhizo', 'I am violet.\nI have ALWAYS been violet.']], fx: { color: '#3b8cff', label: 'Dye: on Rhizo' } },
              },
            },
            root_probe: {
              type: 'examination', tool: 'probe', speaker: 'Soil probe',
              nodes: { start: { text: [['', 'The WATER needle swings up, exactly as it did from above.'], ['dot', 'Still wet.\nStill not the problem.']],
                fx: { color: '#59c8e8', label: 'WATER needle: past halfway', gauge: 0.68 }, exitLabel: 'Put it away.' } },
            },
            root_tag: {
              resultStep: 'spark',
              type: 'examination', tool: 'tag', speaker: 'Molecule tag',
              bye: 'Put it away.',
              nodes: {
                start: { text: 'The reader on the Molecule tag hums, looking for its other half.', options: [
                  { label: 'Watch the root.', goto: 'spark', requires: { flagSet: 'sugar_tagged' } },
                  { label: 'Watch the root.', goto: 'nothing', requires: { not: { flagSet: 'sugar_tagged' } } }] },
                spark: { text: [['', 'A gold spark comes down the root, reaches the pale lump, turns left and vanishes.'], ['dot', 'That’s our parcel.\nThat’s not our ADDRESS.']],
                  fx: { color: '#f3c969', label: 'Tag: turned left at the lump', picture: 'sprites/scene/ch4/roots_tag.png', across: 'left' } },
                nothing: { text: [['dot', 'It’s got nothing to look for.\nGo up to the leaf and tag something first.']], fx: { color: '#8a9c96', label: 'Tag: no signal' } },
              },
            },
          },
        },
        {
          id: 'join', parent: 'root', label: 'The join', scale: -5, arrive: 'arrive_join',
          requires: { clueFound: 'turns_off' }, lockHint: 'That’s one lump on a very long root.\nShow me something’s going on in there first.',
          scene: 'sprites/scene/ch4/join.png',
          info: 'Something from outside has joined its own pipes to the root’s. Water going up and sugar coming down can both turn off here.',
          sources: {
            nick: {
              type: 'conversation', who: 'nick', label: 'Talk to Nick', temper: 'patient',
              nodes: {
                again: { text: 'Back so soon?\nHave some water.\nIt isn’t mine.' },
                done:  { text: 'Stay as long as you like!\nI’m going to.' },
                start: {
                  text: 'Come in, come in!\nNick Sapp.\nMind the wall.\nI came through it.',
                  options: [
                    { label: 'Do you live here?', goto: 'live' },
                    { label: 'Whose sugar is that?', goto: 'sugar' },
                    { label: 'Are you a fungus?', goto: 'fungus' },
                    { label: 'Did you ask before you came in?', goto: 'ask' },
                    { label: 'You’re a thief.', goto: 'accuse' },
                  ],
                },
                live:    { text: 'I’m a houseguest!\nLovely place.\nRunning water.', follow: [{ label: 'Who invited you?', goto: 'invited' }] },
                invited: { text: 'SHE did!\n“Come and find me,” she said.\nSo I did.\nI was only next door.', follow: [{ label: 'She wasn’t talking to you.', goto: 'not_you' }, { label: 'Have you always been next door?', goto: 'moved' }] },
                moved:   { text: 'Oh, no.\nI’m from another field altogether.\nNine years I was asleep in that dirt.\nThen the dirt went for a RIDE.\nVery bumpy.\nI slept through most of it.' },
                not_you: { text: 'She didn’t SAY.\nShe said it to the whole soil.' },
                sugar:   { text: 'That?\nIt keeps turning up.\nFirst class, too.' },
                fungus:  { text: 'A FUNGUS?\nI’m a PLANT!\nI’ll have leaves, when I get up there.\nI’ll have FLOWERS.\nRed ones!', follow: [{ label: 'And after the flowers?', goto: 'after' }] },
                after:   { text: 'SEEDS!\nThousands and thousands, small as dust.\nThere’ll be a Nick for everybody!', revealsClue: 'flowers' },
                ask:     { text: [['', 'He has honestly never thought about it.'], ['nick', 'Was I meant to ask?']] },
                accuse:  { text: 'I am a GUEST.\nI brought a STRAW.', moodShift: -1 },
              },
            },
            join_tag: {
              type: 'examination', tool: 'tag', speaker: 'Molecule tag',
              bye: 'Put it away.',
              nodes: {
                start: { text: 'The reader hums. Which way do you hold it?', options: [
                  { label: 'Hold it up to the corn’s side.', goto: 'corn', requires: { flagSet: 'sugar_tagged' } },
                  { label: 'Hold it up to the white room.', goto: 'white', requires: { flagSet: 'sugar_tagged' } },
                  { label: 'Hold it up.', goto: 'nothing', requires: { not: { flagSet: 'sugar_tagged' } } }] },
                corn:    { text: 'Dark.\nOne empty sugar wrapper drifts past.', fx: { color: '#8a9c96', label: 'Tag: no signal' } },
                white: {
                  text: [['', 'A gold light is shining from the middle of the pile. It’s your tag. It still has Sue’s stamp on it.'], ['nick', 'Ooh, is that one yours?']],
                  revealsClue: 'tagged', fx: { color: '#f3c969', label: 'Tag: found, in the middle of the pile', picture: 'sprites/scene/ch4/join_tag.png' },
                },
                nothing: { text: [['dot', 'It’s got nothing to look for.\nGo up to the leaf and tag something first.']], fx: { color: '#8a9c96', label: 'Tag: no signal' } },
              },
            },
            join_dye: {
              type: 'examination', tool: 'dye', speaker: 'Dye',
              nodes: { start: { text: [['', 'The blue pours through the hole in the root and into Nick’s room without slowing down.'], ['nick', 'Blue!\nI’ve never had BLUE.']],
                fx: { color: '#3b8cff', label: 'Dye: straight into the white room', picture: 'sprites/scene/ch4/join_dye.png', across: 'right' }, exitLabel: 'Put it away.' } },
            },
          },
        },
      ],
      mapLabel: 'Plant map: corn', mapImage: 'sprites/map/corn.png',
      hints: {
        low:  'It’s thirsty, and it’s standing in a drink.\nFollow the water and see where it goes.',
        mid:  'Things keep leaving and not arriving.\nWater going up, sugar going down.\nWhere would they meet?',
        full: 'You’ve got everything you need.\nStart in the soil, then the root, then the leaves.',
      },
      chain: {
        intro: 'FOUR gaps, this time.\nYou can say it out loud.\nI’ll write quietly.',
        wrongOrder: 'All true.\nNow tell it from the beginning.',
        slots: [
          { label: 'How trouble got in', accept: ['plow'], otherwise: 'That’s true, but it isn’t the start.\nHow did trouble get into this field at all?',
            wrong: {
              tomatoes: [
                { requires: { clueFound: 'clear' }, text: 'That wilt fills a pipe with threads.\nWhat did you see in those pipes?' },
                { requires: { clueFound: 'overheard' }, text: 'Rhizo’s met that one.\nAsk again who it cares for.' },
                { text: 'Then there’ll be something in the pipes.\nGo and look.' },
              ],
              overheard: 'That’s how they woke up.\nHow did they come to be in Husk’s dirt?',
              purple: 'Being hungry isn’t a way IN.\nWhat’s new on this farm?',
              turns_off: 'That’s where it’s going.\nWho brought that lump here?',
              tagged: 'That’s where it’s going.\nHow did Nick get into this field?\nAsk him.',
              no_sugar: 'That’s a complaint.\nI want to know how trouble got in.',
              wet: 'That sounds like good news to me.\nWhat went wrong?',
            } },
          { label: 'What set it off', accept: ['overheard'], otherwise: 'That’s true, but it isn’t what set it off.\nAsk around by the roots.',
            wrong: {
              tomatoes: [
                { requires: { clueFound: 'clear' }, text: 'The wilt fills a pipe with threads.\nWhat did you see in those pipes?' },
                { requires: { clueFound: 'overheard' }, text: 'Rhizo’s met that one.\nAsk again who it cares for.' },
                { text: 'Then there’ll be something in the pipes.\nGo and look.' },
              ],
              plow: 'Free dirt.\nIt sat there quietly for months.\nWhat woke it up?',
              purple: 'So it was short of something.\nWhat does a root do about that?',
              wet: 'That sounds like good news to me.\nWhat went wrong?',
              turns_off: 'That’s where it’s going.\nHow did that lump come to be there?',
              tagged: 'That’s where it’s going.\nHow did that lump come to be there?',
              no_sugar: 'That’s a complaint.\nI want to know who it’s ABOUT.',
            } },
          { label: 'What that did', accept: ['turns_off', 'tagged'], otherwise: 'That doesn’t join the two ends up.\nWhat went on inside that root?',
            wrong: {
              tomatoes: 'That’s last year.\nWhat’s happening down there tonight?',
              overheard: 'That’s how they woke up.\nWhat did they do next?',
              plow: 'That’s how they got here.\nWhat did they do to the ROOT?',
              no_sugar: 'She’s sure it left.\nYou can find out where it went.',
              clear: 'So nothing’s in the way.\nThen where does the water go?',
              wet: 'Outside the root, yes.\nWhat happens once it’s in?',
            } },
          { label: 'What Husk sees', accept: ['rolled'], otherwise: 'True, but Husk can’t see that from the track.\nWhat made him call us?',
            wrong: {
              purple: 'True, but that isn’t why he rang.\nWhat’s the whole patch doing?',
              wet: 'He told us that himself.\nBut what worried him?',
            } },
        ],
      },
      cure: {
        intro: '(whispering) That’s the one.\nNow, what do we tell him to DO?\nTwo gaps.',
        wrongOrder: 'Right two.\nWrong way around.\nThis year first, then next year.',
        hint: 'That lump’s a plant, and it means to flower.\nDon’t let it.\nThen think who’s still asleep in that dirt, and what wakes them.',
        cards: [
          { id: 'wilt',    text: 'Treat the whole field for tomato wilt.' },
          { id: 'plow_up', text: 'Plow the patch into the rest of the field, to break the roots up.' },
          { id: 'clear',   text: 'Clear the sick patch before anything in it can flower.' },
          { id: 'starve',  text: 'Stop feeding the soil, so there’s less to steal.' },
          { id: 'beans',   text: 'Plant soybeans there. They wake the seeds too, but the seeds can’t plug in.' },
          { id: 'corn',    text: 'Plant more corn there, twice as thick, to crowd them out.' },
        ],
        slots: [
          { label: 'This year: stop it spreading', accept: ['clear'], otherwise: 'That won’t hold it.\nWhat does a weed do, once it’s up?',
            wrong: {
              wilt: 'It isn’t the wilt.\nWe’ve just BEEN through this.',
              plow_up: 'That’s how they got here.\nYou’d be giving the whole field free dirt.',
              starve: 'She was short already.\nThat’s why she was SHOUTING.',
              beans: 'Good beans.\nBut that lump’s still down there, getting ready to flower.',
              corn: 'That’s not a crowd.\nThat’s a BUFFET.',
            } },
          { label: 'Next year: use up the seeds', accept: ['beans'], otherwise: 'There are more of them asleep in that dirt.\nWhat happens when somebody calls?',
            wrong: {
              wilt: 'It isn’t the wilt.\nIt wasn’t the wilt a minute ago, either.',
              plow_up: 'That doesn’t use them up.\nThat hands them ROUND.',
              clear: 'That sees to the ones that woke up.\nWhat about the ones still asleep?',
              starve: 'Hungry corn calls LOUDER.\nAsk Rhizo.',
              corn: 'More corn, more calling.\nMore lumps.',
            } },
        ],
      },
      explanation: {
        title: 'Wiretap Root',
        body: 'Many plants, corn included, send chemical signals into the soil to attract friendly fungi, which trade minerals for sugar. Witchweed seeds can lie asleep for ten years or more, waiting for the same signals. When they sense them, they sprout, grow into the root and join their own pipes to it. The crop is robbed of water and food underground, so it can wilt in damp soil weeks before the weed can be seen.',
        funFact: 'When witchweed first turned up in American corn in the 1950s, experts looked for a disease and found nothing. A graduate student from India spotted the weed on the roots, because they had seen it at home. To clear it out, crews pumped ethylene into the soil, the same gas that folded Ines’s carnations. The seeds woke up, found nothing to eat, and died.',
      },
    },
    // ════════════════════════════════════════════════════════════════
    // CASE 5 — THE OAK'S ON US
    // ════════════════════════════════════════════════════════════════
    {
      id: 'oak',
      tag: 'Case 5',
      name: 'The Oak’s on Us',
      stop: { place: 'Plaza', after: 'The concrete is gone and the oak is green again. There’s one round dip in the grass. People walk around it.' },
      intro: 'arrival', ending: 'ending', epilogue: 'slips',
      homeFirst: true,          // the epilogue happens at the Bureau, so the van drives there before it
      beforeEnding: { cutscene: 'visit', unlessFlag: 'heard_visit' },   // for a player who solves it without going back to the roots
      startTools: ['probe'],
      clues: [
        { id: 'yellow',     text: 'The oak’s leaves are yellow with green veins. The newest leaves are the yellowest.', nudge: 'Look at the tree.\nThen look at the very end of a branch.' },
        { id: 'nails',      text: 'Halloway says the tree wants iron. She has buried a bucket of nails around it every spring for ten years.', nudge: 'The Director’s tried something already.\nShe always has.\nAsk what.' },
        { id: 'damp',       text: 'The Soil probe finds water around the roots, and hardly any salt.', nudge: 'You’ve got Husk’s probe.\nThere’s one patch of dirt in this whole plaza.' },
        { id: 'leaf_iron',  text: 'The Sampler finds almost no iron in the yellow part of the leaf.', nudge: 'Dip the Sampler in something yellow.' },
        { id: 'light',      text: 'Bright light reaches the chloroplast. Most of it goes straight out through the floor.', nudge: 'Measure it going in.\nThen measure it going out.' },
        { id: 'no_needle',  text: 'Clora has everything she needs to make chlorophyll except iron.', nudge: 'Somebody in that leaf wants a glove.\nAsk what it’s made with.' },
        { id: 'soil_iron',  text: 'The Sampler finds plenty of iron in the soil around the roots.', nudge: 'The Sampler’s got two dials.\nRead the first one by the roots.' },
        { id: 'alkaline',   text: 'The soil is strongly alkaline, and most of all right under the concrete.', nudge: 'The Sampler’s got two dials.\nRead the second one, and then try it higher up.' },
        { id: 'locked_out', text: 'Rusty is surrounded by iron and can’t pick up any of it. The soil uses up his acid.', nudge: 'There’s a locksmith down there.\nAsk to watch him work.' },
        { id: 'seedlings',  text: 'The oak’s own seedlings, out on the grass, are green.', bonus: true },
        { id: 'leftovers',  text: 'The vein gets the first iron that comes up. Vayne says there’s none left to pass on.', bonus: true },
        { id: 'sour',       text: 'Rusty says the iron came loose easily when the soil was sour.', bonus: true },
      ],
      cutscenes: {
        drive: {
          speaker: 'The van', sprites: { icon: 'sprites/object/ch1/van.png' },
          nodes: {
            start: {
              text: [['', 'The next morning. The van smells faintly of corn. Both bricks are still in it.'],
                     ['you', 'Where to?'],
                     ['dot', 'Back to work.\nWe’ve had a call about a tree.']],
              next: 'us', exitLabel: 'Who from?',
            },
            us:    { text: [['dot', 'Us.\nIt’s OUR tree.\nThe Founder’s Oak, down at the plaza.\nIt’s gone yellow.']], options: OAK_ASK },
            told:  { text: [['dot', '“Shortly.”']], options: OAK_ASK },
            saa:   { text: [['dot', 'We didn’t ask.\nWe’d only have to hang up on them.']], options: OAK_ASK },
            far:   { text: [['dot', 'That’s where the field was.']], options: [{ label: 'What field?', goto: 'field' }].concat(OAK_ASK) },
            field: { text: [['dot', 'THE field.\nWhere I found the moss.']], options: OAK_ASK },
          },
        },
        arrival: {
          speaker: 'The plaza', sprites: { icon: 'sprites/object/ch5/plaza.png' },
          nodes: {
            start: {
              scene: 'sprites/scene/ch5/arrival.png',
              text: [['', 'The road stops at a wide circle of smooth, pale concrete, so bright in the morning sun that it hurts to look at. A sign says FOUNDER’S SQUARE.'],
                     ['', 'In the exact middle, in a hole hardly bigger than a doormat, stands one enormous oak. It is the color of a lemon. Somebody has wrapped a chain around the trunk, with a padlock on it the size of a loaf of bread.']],
              next: 'halloway', exitLabel: 'Walk out to the tree.',
            },
            halloway: {
              text: [['', 'Director Halloway is standing next to it with her arms out, in case anyone tries anything.'],
                     ['halloway', 'You took your TIME.\nI rang at nine.\nI was told “Shortly.”']],
              next: 'len', exitLabel: 'Who told you that?',
            },
            len: { text: [['halloway', 'I did.\nLen was at lunch.']], exitLabel: 'Look at the patient.' },
          },
        },
        dropper: {
          speaker: 'Eyedropper', sprites: { icon: 'sprites/object/ch5/eyedropper.png' },
          nodes: {
            start: {
              scene: 'sprites/scene/ch5/eyedropper.png', move: 'shrink', scale: -3,
              text: [['', 'The machine hums in the middle of all that concrete. The lights dim. It’s ten in the morning, so nobody notices.'],
                     ['', 'Dot climbs Halloway’s stepladder with the eyedropper and finds a yellow leaf with a neat round bite out of the edge. A caterpillar has been. It didn’t finish.'],
                     ['halloway', 'Tell it I’m not ANGRY.\nI’m CONCERNED.'],
                     ['dot', 'Elbows in.\nMind the crumbs.']],
              exitLabel: 'Go in through the bite.',
            },
          },
        },
        arrive_leaf: {
          speaker: 'Leaf', sprites: { icon: 'sprites/object/ch5/leaf.png' },
          nodes: {
            start: {
              text: [['', 'A great hall of cells, pale yellow and nearly see-through, like a greenhouse with nobody in it. Sunlight pours in from above and doesn’t seem to land on anything. Straight through the middle runs one thick vein, bright green, like a hedge in a snowfield.']],
              next: 'sampler', exitLabel: 'Check your belt.',
            },
            sampler: {
              givesTool: 'sampler',
              text: [['dot', 'I’ve put the Sampler on your belt.\nEda’s lent it to us, so it smells of soy milk.'],
                     ['dot', 'It’s got two more dials around the back.\nOne finds IRON, and the other finds ACID.\nDon’t mix them up.\nI’ve got a lunchbox with no bottom.']],
              exitLabel: 'Look around.',
            },
          },
        },
        arrive_chloroplast: {
          speaker: 'Chloroplast', sprites: { icon: 'sprites/object/ch5/chloroplast.png' },
          nodes: {
            start: {
              text: [['', 'You squeeze through two thin skins into a long, oval room. It should be as green as a pool table. It looks as if somebody took the paint off.'],
                     ['', 'Flat round discs are stacked in little piles, like the last few plates in a cupboard. Between them the sunlight falls straight through the floor and out the other side.'],
                     ['dot', 'Watch your feet.\nI can see your feet from here.\nI shouldn’t be able to.']],
              exitLabel: 'Look around.',
            },
          },
        },
        arrive_roots: {
          speaker: 'Roots', sprites: { icon: 'sprites/object/ch5/roots.png' },
          nodes: {
            start: {
              text: [['', 'It’s dark, and it has a ceiling. A flat gray slab runs overhead as far as you can see, and something chalky is dripping off it.'],
                     ['', 'Thick brown roots push through soil the color of rust. All around them stand Halloway’s nails, enormous and orange, leaning at every angle like the masts of sunken ships.'],
                     ['dot', 'So that’s where the nails went.']],
              exitLabel: 'Look around.',
            },
          },
        },
        // The odd moment. It plays at the roots as soon as the player has both clues it needs.
        visit: {
          speaker: 'The roots', sprites: { icon: 'sprites/object/ch5/roots.png' },
          nodes: {
            start: {
              scene: 'sprites/scene/ch5/roots.png', scale: -4, sceneFx: { ambientFx: OAK_DRIPS },
              text: [['', 'Rusty stops tapping.'], ['rusty', 'There they go again.']],
              next: 'who', exitLabel: 'There WHO go again?',
            },
            who: { text: [['rusty', 'Next door.\nDownstairs.']], next: 'down', exitLabel: 'Follow the root down.' },
            down: {
              scene: 'sprites/scene/ch5/deep_roots.png', move: 'wobble', sceneFx: suitLight('#4fae5c', 0.28),
              text: [['', 'You follow the root down, past the last of the nails, to the deepest tip of the whole tree. The soil is different here. It’s dark and smooth, and it curves up on every side, like the bottom of a bowl.'],
                     ['', 'Pale threads are growing out of it. There are hundreds of them, twisted together in threes, and every one leans toward the oak. They stop just short of the root. You could slide a sheet of paper into the gap, if you had one your size.']],
              next: 'nobody', exitLabel: 'Rhizo?',
            },
            nobody: { text: 'Nobody answers.\nThese threads aren’t violet.', next: 'out', auto: 2600 },
            out:    { sceneFx: {}, text: 'The translator’s light goes out.', next: 'teal', auto: 2400 },
            teal: {
              sceneFx: suitLight('#16c9b0', 0.6),
              text: 'Then it comes back on.\nIt isn’t amber this time.\nIt’s teal.', next: 'visit', auto: 2600,
            },
            visit:  { text: [['translator_teal', 'visit?']], signal: 'slow', next: 'all', auto: 3600 },
            all: {
              text: 'And that’s all.\nNothing comes any closer.',
              options: [{ label: 'Hold very still.', goto: 'still' }, { label: 'They aren’t touching the root.', goto: 'gap' }],
            },
            still: { text: 'So do they.', options: [{ label: 'They aren’t touching the root.', goto: 'gap' }] },
            gap: {
              text: [['dot', 'How close are they?'], ['you', 'A hair.'], ['dot', '(writing) Could have.\nDidn’t.']],
              next: 'before', exitLabel: 'Look at how they’re twisted.',
            },
            before: {
              text: [['you', 'Dot, I’ve seen these before.\nThey’re inside the translator.'],
                     ['dot', 'That’d be the moss.\nIt’s where I dug it up.\nI must have left a bit behind.']],
              next: 'upstairs', exitLabel: 'Rusty, how long have they been here?',
            },
            upstairs: {
              text: [['rusty', '(from upstairs) They were here before the sky went hard.\nQuiet, mostly.\nThey say their piece, and then they start again.\nI stopped listening years ago.']],
              next: 'door', exitLabel: 'Did they ever take anything?',
            },
            door: {
              sceneFxAfter: suitLight('#4fae5c', 0.28),
              text: [['rusty', 'Never so much as tried the DOOR.'],
                     ['', 'The teal light goes out. The green one comes back.']],
              next: 'end', exitLabel: 'Did you get that, Dot?',
            },
            end: {
              setsFlag: 'heard_visit',
              text: [['dot', '(writing) “visit.”\nWith a question mark.\nSo it DOES have an end.']],
              options: [{ label: 'An end to what?', goto: 'what' }, { label: 'Can I see the other slips?', goto: 'others' }],
            },
            what:   { text: [['dot', 'I don’t know.\nI only do the slips.']], options: [{ label: 'Can I see the other slips?', goto: 'others' }, { label: 'Carry on.', goto: '__exit__' }] },
            others: { text: [['dot', 'Nobody’s ever asked.\nTree first.']], exitLabel: 'Tree first.' },
          },
        },
        ending: {
          speaker: 'The roots', sprites: { icon: 'sprites/object/ch5/roots.png' },
          nodes: {
            start: {
              scene: 'sprites/scene/ch5/roots.png', scale: -4, sceneFx: { ambientFx: OAK_DRIPS },
              text: [['', 'At the roots. Rusty has stopped work to listen.'],
                     ['dot', 'So it isn’t short of iron.\nThere’s enough down there to build a second tree.'],
                     ['dot', 'It’s the CONCRETE.\nThere’s lime in it.\nEvery time it rains, a bit washes out and soaks into the ground.']],
              next: 'years', exitLabel: 'For ten years.',
            },
            years: {
              text: [['dot', 'Ten years of that, and the soil’s turned alkaline.\nIt’s locked up all the iron.\nNo iron, no chlorophyll.\nNo chlorophyll, no green.'],
                     ['dot', 'I’d already written “US” on the report.\nIn PEN.\nThat was meant to be the customer’s name.\nI put it in the wrong box.']],
              next: 'key', exitLabel: 'Tell Rusty.',
            },
            key: {
              text: [['rusty', 'So it isn’t my key.']],
              options: [{ label: 'There was never anything wrong with your key.', goto: 'never' }, { label: 'Somebody put a bigger lock on.', goto: 'bigger' }],
            },
            never:  { text: [['rusty', 'Ten YEARS I’ve been apologizing to that key.']], next: 'sky', exitLabel: 'What if we took the concrete away?' },
            bigger: { text: [['rusty', 'WHO did?'], ['you', 'I’ll have a word with her.']], next: 'sky', exitLabel: 'What if we took the concrete away?' },
            sky:    { text: [['', 'He looks up at the slab for a long time.'], ['rusty', 'You’d move the SKY?']], next: 'plaza', exitLabel: 'Somebody has to ask her first.' },
            plaza: {
              scene: 'sprites/scene/ch5/plaza.png', move: 'grow', scale: 0,
              text: [['', 'You ride a droplet off the end of a yellow leaf and land on the plaza at full size. Halloway is holding the padlock, for comfort.'],
                     ['halloway', 'Is it the invaders?']],
              next: 'in_it', exitLabel: 'It’s the plaza.',
            },
            in_it: { text: [['halloway', 'They’re in the PLAZA?']], next: 'is_it', exitLabel: 'No. It IS the plaza.' },
            is_it: {
              text: [['you', 'The concrete changed the soil.\nThe iron’s all still there, but it’s locked up, and the roots can’t open it.'],
                     ['halloway', 'Locked.'],
                     ['', 'A long pause.'],
                     ['halloway', 'I ASKED for bigger locks.'],
                     ['dot', 'You got one.\nTen years ago.']],
              options: [
                { label: 'You were right about the iron.', goto: 'right' },
                { label: 'You were only trying to look after it.', goto: 'trying' },
                { label: 'Its seedlings are out on the grass. They’re green.', goto: 'children', requires: { clueFound: 'seedlings' } },
              ],
            },
            right:    { text: [['halloway', 'I WAS?'], ['you', 'It does want iron.\nIt just can’t eat a nail.']], next: 'save', exitLabel: 'About this plaza...' },
            trying:   { text: [['halloway', 'I looked after it as HARD as I could.']], next: 'save', exitLabel: 'About this plaza...' },
            children: { text: [['halloway', 'It’s had CHILDREN?\nNobody TELLS me anything.']], next: 'save', exitLabel: 'About this plaza...' },
            save: {
              text: [['halloway', 'Can we save it?'],
                     ['you', 'Yes.\nBut the plaza has to go.'],
                     ['halloway', 'It won an AWARD.'],
                     ['dot', 'From us.']],
              next: 'hammer', exitLabel: 'Give her a minute.',
            },
            hammer: {
              text: [['', 'Halloway looks at the plaque. She looks at the plaza, all the way around. Then she looks up at the tree, and takes the key to the padlock from around her neck.'],
                     ['halloway', '(quietly) Somebody get me a hammer.']],
              next: 'list', exitLabel: 'Write her a list.',
            },
            list: {
              scene: 'sprites/scene/ch5/checklist.png',
              type: 'terminal',
              text: 'TO UNLOCK AN OAK\n\n[ ] Lift the concrete off the roots. Go gently, and take every last crumb away.\n[ ] Work sulfur into the soil. It slowly turns to acid.\n[ ] In early spring, feed it the kind of iron that stays unlocked.\n[ ] Test the soil every year. This takes a while.\n[ ] No more nails.',
              next: 'bucket', exitLabel: 'Hand it to Halloway.',
            },
            bucket: { text: [['halloway', 'What do I do with the bucket?'], ['dot', 'Put it under the drip in the lobby.']], next: 'later' },
            later: {
              scene: 'sprites/scene/ch5/next_spring.png',
              text: [['', 'The next spring. The concrete is gone. There’s young grass all the way to the road, and the oak is covered in new leaves, soft and very green.'],
                     ['', 'A picnic is going on underneath it. Ines has brought tomatoes. Eda has brought tofu. Husk has brought nothing, and is whispering to nobody in particular that it’s a lovely spot. Len has wheeled “Gerald” down in a cabbage crate.']],
              next: 'plaque', exitLabel: 'Sit down with them.',
            },
            plaque: {
              text: [['', 'Halloway pulls a sheet off a new plaque: THIS TREE WAS SAVED BY THE BUREAU. FROM THE BUREAU.'],
                     ['', 'In the middle of the new grass is one round dip, about as big as a bath. Everybody has put their blanket somewhere else. Nobody could tell you why.']],
              exitLabel: 'What did we learn?',
            },
          },
        },
        home: {
          speaker: 'The van', sprites: { icon: 'sprites/object/ch1/van.png' },
          nodes: {
            start: {
              text: [['', 'Sunset. The van goes back the way it came. Behind it, very small, somebody is hitting a plaza with a hammer.'],
                     ['dot', 'I asked if she wanted a lift.\nShe said, “SHORTLY.”']],
              exitLabel: 'Home, then.',
            },
          },
        },
        slips: {
          speaker: 'The lobby', sprites: { icon: 'sprites/object/prologue/lobby.png' },
          nodes: {
            start: {
              scene: 'sprites/scene/ch5/front_desk.png',
              text: [['', 'Back at the Bureau, that same evening. The lobby is empty except for “Gerald” and his one can.'],
                     ['', 'The form is on the front desk: ANYTHING UNUSUAL? The box is the whole form now. Somebody has changed ANYTHING to EVERYTHING.']],
              options: [{ label: 'Write “It asked a question.”', goto: 'question' }, { label: 'Write “It could have, and it didn’t.”', goto: 'could' }],
            },
            question: { text: [['dot', '(reading it over your shoulder) It did.\nAnd nobody wrote down an answer.\nThere isn’t a box for that.']], next: 'tips', exitLabel: 'Dot, can I see those other slips now?' },
            could:    { text: [['dot', '(reading it over your shoulder) That’s what I put.']], next: 'tips', exitLabel: 'Dot, can I see those other slips now?' },
            tips: {
              text: [['', 'She fetches the drawer labeled ODD THINGS, MISC. The enormous padlock is still propping it open. The padlock slides, the drawer tips, and ten years of paper goes all over the lobby floor.'],
                     ['dot', '...\nThose were in DATE ORDER.']],
              next: 'piles', exitLabel: 'Help her pick them up.',
            },
            piles: {
              text: 'She gets down on her knees and starts putting them back. Things that a leaf said go in one pile. Things that a fungus said go in another.',
              options: [{ label: 'What’s that big pile?', goto: 'pile' }, { label: 'That’s a lot of slips.', goto: 'lot' }],
            },
            pile: { text: [['dot', 'That’s “Nobody.”\nThings that got said when nobody was there.']], options: [{ label: 'That’s a lot of slips.', goto: 'lot' }, { label: 'Can you lay them out?', goto: 'rug' }] },
            lot:  { text: [['dot', 'That’s only “Nobody.”\nYou should see “Cabbages.”']], options: [{ label: 'Who’s “Nobody”?', goto: 'pile', requires: { not: { nodeVisited: 'cut_slips.pile' } } }, { label: 'Can you lay them out?', goto: 'rug' }] },
            rug: {
              scene: 'sprites/scene/ch5/rug.png', cue: 'first_row',
              text: [['', 'She lays the “Nobody” pile out by date, on Len’s good rug. The rug is five slips wide.'],
                     ['', '“Hello.”\n“We heard you.”\n“are growing things.”\n“May we”\n“visit?”']],
              next: 'rows',
            },
            rows: {
              cue: 'more_rows',
              text: [['', 'She starts a new row.'],
                     ['', '“Hello.”\n“We heard you.”\n“are growing things.”\n“May we”\n“visit?”'],
                     ['', 'And another.\nAnd another.\nThe rows run off the end of the rug, across the lobby, and under the front desk.'],
                     ['dot', '...\nWell.\nThat’s tidy.']],
              options: [{ label: 'Dot, it’s ONE message.', goto: 'one' }, { label: 'You never noticed?', goto: 'noticed' }],
            },
            one:     { text: [['dot', 'I’ve been filing it as three hundred.']], next: 'aloud', exitLabel: 'Read one row out loud.' },
            noticed: { text: [['dot', 'I write them down.\nI don’t READ them.']], next: 'aloud', exitLabel: 'Read one row out loud.' },
            aloud: {
              text: [['you', '“Hello.\nWe heard you are growing things.\nMay we visit?”'],
                     ['', 'It’s the first time anybody has said it out loud, all in one go. The lobby is very quiet.']],
              next: 'oldest', exitLabel: 'What’s the oldest one?',
            },
            oldest: {
              text: [['', 'Dot crawls back to the top of the rug and puts her glasses on.'],
                     ['dot', '“Hello.”\n“Said by: Cabbage.”\nThat’s crossed out.\n“Said by: Nobody.”'],
                     ['', 'She turns it over.'],
                     ['dot', 'It’s the day I found the moss.\nI’d put a crate of cabbages down in that hole, while I had my sandwich.']],
              next: 'warm', exitLabel: 'The hole that was still warm.',
            },
            warm: {
              text: [['dot', 'That’s the one.'],
                     ['you', 'Dot.\nWhat comes down in the middle of a field, makes a round hole, and is still warm when you find it?']],
              next: 'badgers', exitLabel: 'Wait.',
            },
            badgers: {
              text: [['', 'Dot looks at the slips. She looks at the ceiling. She goes on looking at the ceiling for some time.'],
                     ['dot', '...\nNot badgers.']],
              next: 'drawer', exitLabel: 'Not badgers.',
            },
            drawer: {
              text: [['', 'Halloway comes in with concrete dust in her hair and a hammer over her shoulder.'],
                     ['halloway', 'Why is there a DRAWER on my floor?']],
              next: 'reads', exitLabel: 'Point at the rug.',
            },
            reads: {
              text: [['', 'Nobody answers. She reads the first row. Her lips move. She reads the second row, to check.'],
                     ['halloway', 'It wants to VISIT.']],
              options: [{ label: 'It isn’t from Earth, Director.', goto: 'alien' }, { label: 'It’s been asking for ten years.', goto: 'ten' }],
            },
            ten:   { text: [['halloway', 'TEN YEARS?\nNobody told me we had a WAITING LIST!']], next: 'alien', exitLabel: 'It isn’t from Earth, Director.' },
            alien: {
              text: [['halloway', 'You mean an ALIEN?'], ['', 'She pats your arm.'], ['halloway', 'Dr. {name}.\nAliens don’t say MAY WE.']],
              next: 'customer', exitLabel: 'Then who is it?',
            },
            customer: { text: [['halloway', 'It’s heard about us.\nIt likes our work.\nIt would like to come and see us.\nIt’s not an invader, Dot.\nIt’s a CUSTOMER!']], next: 'locks', exitLabel: 'A customer.' },
            locks: {
              text: [['halloway', 'Take the locks off!\nTake them ALL off!'], ['dot', 'There are only two.\nOne’s on a tree.']],
              options: [
                { label: 'What have you got there, Dot?', goto: 'thief', requires: { remembered: { visitor: 'thief' } } },
                { label: 'What have you got there, Dot?', goto: 'guest', requires: { remembered: { visitor: 'guest' } } },
                { label: 'What have you got there, Dot?', goto: 'not_yet', requires: { remembered: { visitor: 'not_yet' } } },
                { label: 'Shouldn’t somebody answer it?', goto: 'answer', requires: { remembered: { visitor: undefined } } },
              ],
            },
            thief: {
              text: [['', 'Dot has found the form from the cornfield.'], ['dot', 'You put “Thief.”\nI’ve still got the pen, if you want it.']],
              options: [{ label: 'Leave it.', goto: 'leave' }, { label: 'Cross it out and write “Guest.”', goto: 'cross' }],
            },
            leave:   { text: [['dot', 'Fair enough.\nIt’s your form.']], next: 'answer', exitLabel: 'Shouldn’t somebody answer it?' },
            cross:   { remember: { visitor: 'guest' }, text: [['dot', 'I did get biscuits.\nJust in case.']], next: 'answer', exitLabel: 'Shouldn’t somebody answer it?' },
            guest:   { text: [['', 'Dot has found the form from the cornfield.'], ['dot', 'You put “Guest.”\nI did get biscuits.\nThey’ve gone a bit soft.']], next: 'answer', exitLabel: 'Shouldn’t somebody answer it?' },
            not_yet: { text: [['', 'Dot has found the form from the cornfield.'], ['dot', 'You put “It hasn’t come in yet.”\nIt still hasn’t.\nIt’s still asking.']], next: 'answer', exitLabel: 'Shouldn’t somebody answer it?' },
            answer:  { text: [['halloway', 'Naturally!\nIn WRITING.\nDot, take this down.\n“Dear Customer.\nWe grow tomatoes.”']], next: 'where', exitLabel: 'Is that all?' },
            where: {
              text: [['dot', 'Where do I send it?'],
                     ['', 'Nobody says anything.\nDot turns over the very last slip, in case there’s an address on the back.\nThere isn’t.'],
                     ['dot', 'I’ll put it in the tray.']],
              next: 'bean', exitLabel: 'In the tray, then.',
            },
            bean: {
              text: [['halloway', 'Well!\nThat’s five cases, and every one of them solved.\nYou’re to be made SUPREME BEAN, Dr. {name}.\nThere’s nothing after that.\nI checked.']],
              next: 'pending', exitLabel: 'Good night, everyone.',
            },
            pending: {
              scene: 'sprites/scene/ch4/drawer.png',
              cueAfter: 'lights_out', text: 'Later, after you’ve gone. The slips are back in their drawer, in date order. The letter is in a tray marked PENDING. Dot turns off the lights and goes to put the kettle on.',
              next: 'trophy',
            },
            trophy: {
              scene: 'sprites/scene/ch5/trophy_case.png',
              sceneFx: { ambientFx: { motes: { color: '#d8b48a', count: 16, speed: 5, drift: 5, size: 1.2, opacity: 0.55, twinkle: 0.9, area: [14, 22, 62, 58] } } },
              text: 'Upstairs, in the Director’s trophy case, a brown, shaggy clump of something sits on a velvet cushion. The sign says PROPRIETARY. DO NOT WATER. Nobody has looked at it in years.',
              next: 'dark',
            },
            dark: {
              scene: 'sprites/scene/ch5/dark_lobby.png',
              sceneFx: { livingBg: {
                period: 4.6, rise: 2.2,
                glow: { color: '#0fcfa4', x: 50, y: 61.7, size: 46, min: 0.3, max: 0.68 },
                relight: { size: 62, min: 0.45, max: 1, filter: 'brightness(2.5) saturate(1.15)' },
              } },
              text: 'Down in the dark lobby, your translator is on the hook by the front desk. Nobody has put it away yet. The little light is still on.\nIt’s teal.',
              exitLabel: 'Continue',
            },
          },
        },
      },
      locations: [
        {
          id: 'plaza', label: 'Plaza', outside: true, scale: 0,
          scene: 'sprites/scene/ch5/plaza.png',
          info: 'The oak at normal size, with Halloway, a padlock and a great deal of concrete.',
          map: { box: [330, 14, 130, 34] },
          enter: {
            to: 'leaf', x: 26, y: 35, label: 'Oak: go inside', button: 'Shrink device', cutscene: 'dropper',
            requires: { nodeVisited: 'halloway.start' }, warn: 'Talk to the customer first.\nI know.\nBut she’s the customer.',
          },
          sources: {
            oak: {
              type: 'examination', speaker: 'The oak', sprites: { icon: 'sprites/object/ch5/twig.png' }, label: 'Look at the oak',
              nodes: {
                start: {
                  text: 'Eighty feet of tree, and none of it looks well.\nIt’s still August.\nNothing else for miles has turned.',
                  options: [{ label: 'Pull down a branch.', goto: 'branch' }, { label: 'Look at the trunk.', goto: 'trunk' }, { label: 'Look for acorns.', goto: 'acorns' }],
                },
                branch: { text: 'The leaves aren’t yellow all over.\nThe veins are still green, every one, like a map where only the rivers are left.', follow: [{ label: 'Follow the branch out to the tip.', goto: 'tip' }] },
                tip:    { text: [['', 'The leaves get younger as you go, and yellower. The very last ones are nearly white.'], ['dot', 'That’s the wrong way around.\nIt’s usually the old ones that go first.']], revealsClue: 'yellow' },
                trunk:  { text: 'Under the chain is a small wooden sign: PLANTED BY THE FOUNDER.\nThe date is behind the padlock.', follow: [{ label: 'Is the chain hurting it?', goto: 'chain' }] },
                chain:  { text: [['dot', 'It only went on last night.\nThe yellow’s been coming for years.']] },
                acorns: { text: 'There aren’t any on the concrete.\nSomebody sweeps.\nBut a squirrel is sitting at the far edge, looking pleased with itself.', follow: [{ label: 'Walk over to the squirrel.', goto: 'squirrel' }] },
                squirrel: {
                  text: [['', 'It leaves. Where it was sitting, a row of little oaks has come up in the grass. You could hide a cat behind the tallest. Every leaf is as green as paint.'],
                         ['dot', 'Those are its own acorns.\nSomebody forgot where they put them.']],
                  revealsClue: 'seedlings',
                },
              },
            },
            halloway: {
              type: 'conversation', who: 'halloway', label: 'Talk to Halloway', temper: 'prickly',
              nodes: {
                again: { text: 'Is it cured?\nIt still LOOKS yellow.' },
                done:  { text: 'I’ve told you all I know, and some things I don’t.' },
                start: {
                  text: [['', 'She has not slept. She is holding a clipboard with nothing on it.'],
                         ['halloway', 'Dr. {name}.\nThe INVADERS have been at our tree.']],
                  options: [
                    { label: 'How long has it been yellow?', goto: 'long' },
                    { label: 'What have you tried?', goto: 'tried' },
                    { label: 'Does it get enough sun?', goto: 'sun' },
                    { label: 'Why is it chained up?', goto: 'chained' },
                    { label: 'What’s all this concrete for?', goto: 'concrete' },
                    { label: 'It’s a bit bare, isn’t it?', goto: 'bare' },
                  ],
                },
                long:     { text: 'Ten years.\nA bit more every summer.', follow: [{ label: 'You think they’ve been invading for ten years?', goto: 'thorough' }] },
                thorough: { text: 'They’re very THOROUGH.' },
                tried:    { text: 'IRON.\nWhen a tree goes yellow, it wants iron.\nMy grandmother knew that.', follow: [{ label: 'What sort of iron?', goto: 'nails' }] },
                nails:    { text: 'NAILS.\nA whole bucket, every spring, buried all the way around.\nTen buckets!', revealsClue: 'nails', follow: [{ label: 'Did it help?', goto: 'help' }] },
                help:     { text: 'It got YELLOWER.\nSo obviously we need more nails.' },
                sun: {
                  text: 'It gets ALL the sun.\nI had Len bring the Light meter from the lobby to prove it.',
                  follow: [
                    { label: 'May I borrow it?', goto: 'borrow', requires: { moodIsNot: 'annoyed' } },
                    { label: 'May I borrow it?', goto: 'refuse', requires: { not: { moodIsNot: 'annoyed' } } },
                  ],
                },
                borrow:   { text: [['halloway', 'Of course.\nSign here, here and here.'], ['', 'There’s nothing on the clipboard. You sign it three times.']], givesTool: 'light' },
                refuse:   { text: 'That is a MANAGEMENT meter.', options: [{ label: 'I’ll manage with it.', goto: 'manage' }, { label: 'Never mind.', goto: '__exit__' }] },
                manage:   { text: [['', 'She hands it over.']], givesTool: 'light', moodShift: 1 },
                chained:  { text: 'So they can’t take it.', follow: [{ label: 'It’s eighty feet tall.', goto: 'bag' }] },
                bag:      { text: 'They might have a big BAG.' },
                concrete: { text: 'SECURITY.\nSomething valuable was found here.\nSo I covered it over, and I put up a plaque to say so.' },
                bare:     { text: 'This plaza won an AWARD.', moodShift: -1, follow: [{ label: 'Who from?', goto: 'award' }] },
                award:    { text: 'From US.' },
              },
            },
            plaque: {
              type: 'examination', speaker: 'The plaque', sprites: { icon: 'sprites/object/ch5/plaque.png' }, label: 'Read the plaque',
              nodes: {
                start: {
                  text: '“ON THIS SPOT, THE BUREAU FOUND ITS UNUSUAL MOSS.”',
                  options: [{ label: 'Read the small print.', goto: 'small' }, { label: 'What was here before the plaza?', goto: 'before' }, { label: 'Where’s the moss now?', goto: 'moss' }],
                },
                small:   { text: '“PROPRIETARY.\nPLEASE DO NOT LOOK FOR MORE.”' },
                before:  { text: [['dot', 'Grass.\nThe tree.\nAnd one hole.']], follow: [{ label: 'What sort of hole?', goto: 'hole' }] },
                hole:    { text: [['dot', 'Round.\nAbout as big as a bath.\nStill warm.']], follow: [{ label: 'What makes a warm hole?', goto: 'warm' }] },
                warm:    { text: [['dot', 'The Director said badgers.']], follow: [{ label: 'WARM badgers?', goto: 'badgers' }] },
                badgers: { text: [['dot', 'That’s what I put on the slip.']] },
                moss:    { text: [['dot', 'There’s a bit in every translator.\nThe rest’s in the Director’s trophy case.\nNobody’s allowed to touch it.']] },
              },
            },
            plaza_probe: {
              type: 'examination', tool: 'probe', speaker: 'Soil probe',
              bye: 'Put it away.',
              nodes: {
                start: {
                  text: 'It’s on your belt, with a label tied to it: “ON LOAN FROM K. HUSK. PLEASE DON’T RAISE YOUR VOICE NEAR IT.” Where do you push it in?',
                  options: [{ label: 'Push it into the concrete.', goto: 'concrete' }, { label: 'Push it into the dirt by the trunk.', goto: 'dirt' }, { label: 'Push it into Halloway’s coffee.', goto: 'coffee' }],
                },
                concrete: { text: [['', 'Tink.'], ['dot', 'That’s concrete.']], fx: { color: '#c9a36a', label: 'WATER needle: tink', gauge: 0 } },
                dirt: {
                  text: [['', 'The WATER needle settles just past halfway. SALT hardly moves. HEAT says it’s a nice day.'],
                         ['dot', 'It’s not thirsty and it’s not salty.\nI’ve had worse lunches.']],
                  revealsClue: 'damp', fx: { color: '#59c8e8', label: 'WATER needle: just past halfway', gauge: 0.57 },
                },
                coffee: { text: [['', 'HEAT barely moves.'], ['halloway', 'I KNEW it.']], fx: { color: '#c9a36a', label: 'HEAT needle: barely moves', gauge: 0.08 } },
              },
            },
            plaza_light: {
              type: 'examination', tool: 'light', speaker: 'Light meter',
              bye: 'Put it away.',
              nodes: {
                start:    { text: 'It’s heavy, and it has BUREAU LOBBY scratched on the back. Where do you point it?', options: [{ label: 'Point it at the sky.', goto: 'sky' }, { label: 'Point it at Halloway.', goto: 'halloway' }] },
                sky:      { text: [['', 'The needle goes all the way around and stays there.'], ['halloway', 'You see?\nALL the sun.']], fx: { color: '#f3c969', label: 'Light meter: all the way around', gauge: 1 } },
                halloway: { text: [['dot', 'Normal brightness.']], fx: { color: '#f3c969', label: 'Light meter: normal', gauge: 0.5 } },
              },
            },
          },
        },
        {
          id: 'leaf', label: 'Leaf', scale: -4, arrive: 'arrive_leaf', map: OAK_LEAF,
          scene: 'sprites/scene/ch5/leaf.png',
          livingBg: { period: 8, glow: { color: '#fff0a0', x: 60, y: 8, size: 70, min: 0, max: 0.3 }, relight: { size: 90, min: 0, max: 0.8, filter: 'brightness(1.16)' } },   // sunlight, coming and going
          ambientFx: { flow: { color: '#e8fbff', count: 9, speed: 15, rows: [[139, 151], [161, 173]] } },   // water in the vein
          info: 'Leaves turn light into sugar. Veins bring in water and minerals from the roots, and the cells right beside a vein are served first.',
          deeper: { to: 'chloroplast', x: 73, y: 27, label: 'Go deeper: a chloroplast', button: 'Go deeper' },
          sources: {
            vayne: {
              type: 'conversation', who: 'vayne', label: 'Talk to Vayne', temper: 'prickly',
              nodes: {
                again: { text: 'Back for another look?\nNaturally.' },
                done:  { text: 'That’s all of me there is.\nI know.\nI’m sorry, too.' },
                start: {
                  text: 'Oh, GOOD.\nAn audience.\nVayne Glory.\nDo get my left side.\nThey’re both my left side.',
                  options: [
                    { label: 'You’re very green.', goto: 'green' },
                    { label: 'Is the pipe blocked?', goto: 'pipe' },
                    { label: 'Why are the newest leaves the worst?', goto: 'newest' },
                    { label: 'Have you thought about yellow?', goto: 'yellow' },
                  ],
                },
                green:    { text: 'I AM.\nSomebody has to be.\nLook at this place.\nIt’s LEMON.', follow: [{ label: 'Why are you green when nobody else is?', goto: 'location' }] },
                location: { text: 'Location, darling.\nThe iron comes up the pipe, and I live next to the pipe.\nI take what I need for my LOOK, and I pass on the rest.', follow: [{ label: 'How much is the rest?', goto: 'rest' }] },
                rest:     { text: '...There hasn’t been any rest.\nNot since spring.\nThere’s barely enough for my look.', revealsClue: 'leftovers' },
                pipe:     { text: 'The pipe is FLAWLESS.\nThe water comes up beautifully.\nIt’s just that there’s nothing IN it.' },
                newest:   { text: 'The old leaves got their iron in spring, when there was some.\nThey’re keeping it.\nNobody LENDS in this business.' },
                yellow:   { text: [['', 'A terrible silence.'], ['vayne', 'I have thought about it at NIGHT.']], moodShift: -1 },
              },
            },
            leaf_sampler: {
              type: 'examination', tool: 'sampler', speaker: 'Sampler',
              bye: 'Put it away.',
              nodes: {
                start: { text: 'You set it to IRON. What do you dip it in?', options: [{ label: 'Dip it in the vein.', goto: 'vein' }, { label: 'Dip it in a yellow cell.', goto: 'cell' }, { label: 'Dip it in Vayne.', goto: 'vayne' }] },
                vein:  { text: [['', 'The IRON needle gives one small twitch.'], ['dot', 'That’s not a reading.\nThat’s a hiccup.']], fx: { color: '#d8743a', label: 'IRON needle: one small twitch', gauge: 0.08 } },
                cell: {
                  text: [['', 'The IRON needle doesn’t move. You tap the glass. It doesn’t move again.'], ['dot', 'I’ve seen more iron in a sandwich.']],
                  revealsClue: 'leaf_iron', fx: { color: '#d8743a', label: 'IRON needle: doesn’t move', gauge: 0 },
                },
                vayne: { text: [['vayne', 'I am a PORTRAIT.\nI am not a PUDDLE.']], fx: { color: '#d8743a', label: 'Sampler: refused' } },
              },
            },
            leaf_light: {
              type: 'examination', tool: 'light', speaker: 'Light meter',
              bye: 'Put it away.',
              nodes: {
                start: { text: 'It’s bright enough in here to read the small print on the back. There isn’t any.', options: [{ label: 'Hold it up.', goto: 'up' }] },
                up:    { text: [['', 'The needle swings nearly to the end.'], ['dot', 'Bright as a shop window.\nSo who’s minding the shop?\nGo and see one of the green bits.\nWhat used to be the green bits.']], fx: { color: '#f3c969', label: 'Light meter: nearly to the end', gauge: 0.93 } },
              },
            },
          },
        },
        {
          id: 'chloroplast', parent: 'leaf', label: 'Chloroplast', scale: -5, arrive: 'arrive_chloroplast',
          requires: { clueFound: 'leaf_iron' }, lockHint: 'Don’t go in yet.\nFind out what that cell’s run out of first.',
          scene: 'sprites/scene/ch5/chloroplast.png',
          livingBg: { period: 7, glow: { color: '#ffd75a', x: 55, y: 6, size: 80, min: 0.02, max: 0.3 }, relight: { size: 100, min: 0, max: 1, filter: 'brightness(1.22)' } },
          ambientFx: { motes: { color: '#fffbe0', count: 30, speed: -46, drift: 4, size: 1.7, opacity: 0.95, twinkle: 0.6, area: [0, 0, 100, 84] } },   // light, falling out through the floor
          info: 'Chloroplasts are where a leaf catches light. They catch it with a green substance called chlorophyll.',
          sources: {
            clora: {
              type: 'conversation', who: 'clora', label: 'Talk to Clora', temper: 'professional',
              nodes: {
                again: { text: 'Bottom of the ninth.\nStill no glove.' },
                done:  { text: 'That’s the whole lineup, champ.\nIt’s me.' },
                start: {
                  text: [['', 'The voice comes from the whole room.'],
                         ['clora', 'TIME OUT!\nThere’s somebody on my plate.'],
                         ['you', 'Where are you?'],
                         ['clora', 'You’re standing in me, champ.\nIt’s fine.\nWipe your feet.']],
                  options: [
                    { label: 'What do you do here?', goto: 'job' },
                    { label: 'Is there enough light?', goto: 'enough' },
                    { label: 'Have you always lived in a leaf?', goto: 'family' },
                    { label: 'Maybe you just dropped it.', goto: 'dropped' },
                  ],
                },
                job:       { text: 'I’m a CATCHER.\nThe sun throws light, I catch it, I turn it into sugar.\nThat’s the job.\nThat’s the whole job.', follow: [{ label: 'So why aren’t you catching any?', goto: 'with_what' }] },
                with_what: { text: 'With WHAT?\nI haven’t got a GLOVE!\nThe sun’s been pitching at me since five this morning, and it all goes straight through!', follow: [{ label: 'What’s your glove?', goto: 'glove' }] },
                glove:     { text: 'Chlorophyll.\nThe green stuff.\nI’ve got the pattern.\nI’ve got the magnesium.\nI’ve got the thread.\nI just can’t sew it up without iron.', revealsClue: 'no_needle', follow: [{ label: 'So the glove is made of iron?', goto: 'needle' }] },
                needle:    { text: 'Nope.\nThere’s no iron in it at all.\nIron’s the NEEDLE.\nNo needle, no stitches.\nNo stitches, no glove.' },
                enough:    { text: 'ENOUGH?\nChamp, I’ve got a SUNBURN.' },
                family:    { text: 'My family used to be bacteria.\nOne of them came to stay with a cell.\nJust for the night.\nThat was a billion years ago.', follow: [{ label: 'That’s a very long visit.', goto: 'cooking' }] },
                cooking:   { text: 'Best houseguest anybody ever had.\nShe did all the COOKING.' },
                dropped:   { text: [['clora', 'I have NEVER dropped a ball.'], ['', 'She thinks about it.'], ['clora', 'I’ve never HAD a ball.']], moodShift: -1 },
              },
            },
            chloro_light: {
              type: 'examination', tool: 'light', speaker: 'Light meter',
              bye: 'Put it away.',
              nodes: {
                start: { text: 'The light comes from everywhere at once. Which way do you hold it?', options: [{ label: 'Hold it up to the ceiling.', goto: 'ceiling' }, { label: 'Hold it down at the floor.', goto: 'floor' }, { label: 'Hold it up to Clora.', goto: 'clora' }] },
                ceiling: { text: [['', 'The needle swings nearly to the end.'], ['dot', 'Plenty coming in.\nNow see what’s left when she’s done with it.']], fx: { color: '#f3c969', label: 'Light meter: nearly to the end', gauge: 0.93 } },
                floor: {
                  text: [['', 'The needle swings nearly to the end again.'], ['dot', 'In at the top and out at the bottom.\nThat’s not a leaf.\nThat’s a WINDOW.']],
                  revealsClue: 'light', fx: { color: '#f3c969', label: 'Light meter: nearly to the end, again', gauge: 0.88 },
                },
                clora: { text: [['clora', 'Does it say MVP?'], ['you', 'It says “Bright.”'], ['clora', 'I’ll TAKE it.']], fx: { color: '#f3c969', label: 'Light meter: “Bright”', gauge: 0.75 } },
              },
            },
            chloro_sampler: {
              type: 'examination', tool: 'sampler', speaker: 'Sampler',
              bye: 'Put it away.',
              nodes: {
                start: { text: 'There’s a neat pile of parts in the corner, all ready to be sewn together.', options: [{ label: 'Try the pile of parts.', goto: 'parts' }] },
                parts: { text: [['', 'The IRON needle lies flat on its back.'], ['clora', 'Tell me about it.']], fx: { color: '#d8743a', label: 'IRON needle: flat on its back', gauge: 0 } },
              },
            },
          },
        },
        {
          id: 'root', label: 'Roots', scale: -4, arrive: 'arrive_roots', map: OAK_ROOT,
          scene: 'sprites/scene/ch5/roots.png',
          ambientFx: OAK_DRIPS,   // lime, washing out of the concrete
          info: 'Roots can only take up iron that has dissolved in water. Oak roots let out acid to help loosen it from the soil.',
          leaveGuard: { source: 'visit', unlessFlag: 'heard_visit', requires: { clueFound: ['locked_out', 'alkaline'] }, atOnce: true },
          sources: {
            rusty: {
              type: 'conversation', who: 'rusty', label: 'Talk to Rusty', temper: 'prickly',
              nodes: {
                again: { text: 'Mind the masts.\nI’m still on the same lock.' },
                done:  { text: 'That’s all I’ve got.\nUnless you’ve brought a key.' },
                start: {
                  text: [['', 'He is bent over a grain of soil with his ear against it.'],
                         ['rusty', 'Shh.\nI nearly had it.'],
                         ['', 'He listens.'],
                         ['rusty', 'I didn’t.\nRusty Ferris, locksmith.']],
                  options: [
                    { label: 'What are you opening?', goto: 'opening' },
                    { label: 'Would more iron help?', goto: 'more' },
                    { label: 'Was it always like this?', goto: 'always' },
                    { label: 'Have you tried pushing?', goto: 'pushing' },
                  ],
                },
                opening: { text: 'IRON.\nIt’s in every grain down here.\nI’m up to my neck in it.\nAnd it’s all LOCKED.', follow: [{ label: 'How do you unlock iron?', goto: 'unlock' }] },
                unlock:  { text: 'Acid.\nI make my own.\nOne drop, and click, it comes loose, and up the pipe it goes.\nMy family’s never met a lock it couldn’t open.', follow: [{ label: 'Show me.', goto: 'show' }] },
                show: {
                  text: [['', 'He squeezes out one careful drop. It lands on the soil, fizzes, and is gone. The grain hasn’t noticed.'],
                         ['rusty', 'See that?\nThe soil DRINKS it.\nTen years I’ve been at this lock.']],
                  revealsClue: 'locked_out',
                },
                more:     { text: 'MORE?\nSome maniac sends me a bucket of it every SPRING!', follow: [{ label: 'That’s the Director.', goto: 'director' }] },
                director: { text: 'Tell her I’ve got plenty of locks.\nI’m short of KEYS.' },
                always:   { text: 'No.\nIt used to be lovely and sour down here.\nThen the sky went hard.', follow: [{ label: 'The sky went hard?', goto: 'sky' }] },
                sky:      { text: 'All in one day.\nIt’s been dripping on me ever since.', follow: [{ label: 'What was it like when it was sour?', goto: 'sour' }] },
                sour:     { text: 'EASY.\nOne drop, and every lock in the street fell open.\nI can’t sour a whole tree’s worth of dirt by myself.\nI’ve only got the one bottle.', revealsClue: 'sour' },
                pushing:  { text: [['', 'He puts his tools down, one at a time.'], ['rusty', 'Have I tried PUSHING.']], moodShift: -1 },
              },
            },
            root_sampler: {
              type: 'examination', tool: 'sampler', speaker: 'Sampler',
              bye: 'Put it away.',
              nodes: {
                start: { text: 'Two dials, IRON and ACID, and a faint smell of soy milk. What do you do?', options: [{ label: 'Read the IRON dial.', goto: 'iron' }, { label: 'Read the ACID dial.', goto: 'acid' }, { label: 'Test a nail.', goto: 'nail' }] },
                iron: {
                  text: [['', 'The needle goes all the way around, hits the end, and hums.'], ['dot', 'There’s more iron down there than there is in the van.\nThe van’s mostly paint.']],
                  revealsClue: 'soil_iron', fx: { color: '#d8743a', label: 'IRON needle: hits the end', gauge: 1, gaugeEnd: 'tremble' },
                },
                acid: {
                  text: 'You wait for the needle to go up.\nIt goes down.\nIt passes the middle and keeps going, to the end marked ALKALINE.',
                  fx: { color: '#9a8ae0', label: 'ACID needle: down to ALKALINE', gauge: 0.12, gaugeFrom: 0.6 },
                  follow: [{ label: 'Try it higher up, by the ceiling.', goto: 'ceiling' }],
                },
                ceiling: {
                  text: [['', 'It goes further. There’s no more dial, so it bends.'], ['dot', 'That’s not dirt.\nThat’s practically SOAP.']],
                  revealsClue: 'alkaline', fx: { color: '#9a8ae0', label: 'ACID needle: off the end of ALKALINE', gauge: 0, gaugeFrom: 0.12, gaugeEnd: 'bend' },
                },
                nail: { text: [['', 'It’s iron.'], ['dot', 'Well, that’s the tool working.']], fx: { color: '#d8743a', label: 'IRON needle: yes', gauge: 1 } },
              },
            },
            root_probe: {
              type: 'examination', tool: 'probe', speaker: 'Soil probe',
              nodes: { start: { text: [['', 'The WATER needle settles just past halfway, exactly as it did from above.'], ['dot', 'Still damp.\nStill not that.']],
                fx: { color: '#59c8e8', label: 'WATER needle: just past halfway', gauge: 0.57 }, exitLabel: 'Put it away.' } },
            },
            root_light: {
              type: 'examination', tool: 'light', speaker: 'Light meter',
              nodes: { start: { text: [['', 'Nothing. The needle doesn’t even try.'], ['dot', 'It’s underground.\nIt’s doing its best.']],
                fx: { color: '#f3c969', label: 'Light meter: nothing', gauge: 0 }, exitLabel: 'Put it away.' } },
            },
          },
        },
      ],
      mapLabel: 'Plant map: oak', mapImage: 'sprites/map/oak.png',
      hints: {
        low:  'The Director says it wants iron.\nShe might be half right.\nFind out which half.',
        mid:  'Something’s missing at the top of that tree.\nGo to the bottom and see if it’s missing there.',
        full: 'You’ve got everything you need.\nStart in the soil, then the root, then the leaves.',
      },
      chain: {
        intro: 'Four gaps, from the ground up.\nShe’ll read this one herself.\nUse short words.',
        wrongOrder: 'All true.\nNow tell it from the ground up.',
        slots: [
          { label: 'What started it', accept: ['alkaline'], otherwise: 'That’s true, but it isn’t the start.\nWhat came before?',
            wrong: {
              nails: [
                { requires: { clueFound: 'soil_iron' }, text: 'You’ve had the Sampler down there.\nDid that soil look short of iron to you?' },
                { text: 'That’s what the Director says.\nWhat does the SOIL say?' },
              ],
              leaf_iron: 'That’s up in the leaf.\nGo down to where the iron comes from.',
              no_needle: 'That’s up in the leaf.\nGo down to where the iron comes from.',
              soil_iron: 'That sounds like good news.\nSo why isn’t it going anywhere?',
              locked_out: 'That’s him stuck.\nWhat’s using up his acid?',
              light: 'She’d catch it if she could.\nWhat came before that?',
              seedlings: 'Same family, different address.\nWhat’s different about the address?',
              damp: 'So it isn’t either of those.\nWhat else can be wrong with dirt?',
            } },
          { label: 'What that did in the roots', accept: ['locked_out'], otherwise: 'That’s not what went wrong at the bottom.\nWho’s down there, and what’s his trouble?',
            wrong: {
              nails: 'That’s what the Director did.\nI’m asking what the soil did.',
              soil_iron: 'It’s there, yes.\nIs anybody getting any?',
              alkaline: 'That’s how it began.\nWho did it make trouble for?',
              leaf_iron: 'That’s the top of the tree.\nWhat happened at the bottom, first?',
              no_needle: 'That’s the top of the tree.\nWhat happened at the bottom, first?',
              leftovers: 'That’s the top of the tree.\nWhat happened at the bottom, first?',
              light: 'It’s dark down there.\nWhat’s the trouble with the ROOTS?',
              damp: 'So he isn’t thirsty.\nWhat IS he?',
            } },
          { label: 'What that did in the leaves', accept: ['leaf_iron', 'no_needle'], otherwise: 'That doesn’t join the two ends up.\nWhat did the leaves go without?',
            wrong: {
              nails: 'Those never left the ground.\nThat’s rather the point.',
              soil_iron: 'That’s the soil.\nHow much of it got upstairs?',
              alkaline: 'That’s the soil.\nWhat did the leaves go without?',
              locked_out: 'That’s him, down at the bottom.\nWhat didn’t arrive at the top?',
              light: 'Nearly.\nWhat does she need before she can catch it?',
              leftovers: 'The vein got a taste.\nWho got nothing?',
            } },
          { label: 'What Halloway sees', accept: ['yellow'], otherwise: 'True, but she can’t see that from the plaza.\nWhat made her ring us?\nRing herself.',
            wrong: {
              seedlings: 'Those are fine.\nIt’s the big one she rang about.',
              nails: 'That’s what she did about it.\nWhat did she see first?',
            } },
        ],
      },
      cure: {
        intro: 'That’s it, from the ground up.\nNow, what do we tell her to DO?\nShe’s not going to like one of them.',
        wrongOrder: 'Right two.\nWrong way around.\nStop it first, then put it right.',
        hint: 'Look UP.\nThat slab’s been dripping on him for ten years.\nThen think what Rusty makes one drop at a time, and give the man a hand.',
        cards: [
          { id: 'nails',    text: 'Bury twice as many nails, and bigger ones.' },
          { id: 'sulfur',   text: 'Work sulfur into the soil. It slowly turns to acid.' },
          { id: 'water',    text: 'Water the roots every day, right through the summer.' },
          { id: 'lime',     text: 'Spread garden lime around the trunk, to sweeten the soil.' },
          { id: 'concrete', text: 'Lift the concrete off the roots and take every crumb away.' },
          { id: 'prune',    text: 'Cut off the yellow branches, so the rest get more light.' },
        ],
        slots: [
          { label: 'Stop the cause', accept: ['concrete'], otherwise: 'That doesn’t stop it.\nWhat’s been dripping on Rusty for ten years?',
            wrong: {
              nails: 'He’s up to his neck in it.\nHe wants a key, not another lock.',
              water: 'It was damp when you got there.\nAnd every drop comes past that slab.',
              lime: 'That’s what’s dripping off the ceiling.\nShe’s been doing it for ten years by accident.',
              prune: 'There’s light to spare.\nIt’s going out through the FLOOR.',
              sulfur: 'And next time it rains?\nLook UP.',
            } },
          { label: 'Put the soil right', accept: ['sulfur'], otherwise: 'That won’t put the soil right.\nWhich way did your ACID needle go?',
            wrong: {
              nails: 'That soil’s full of iron.\nNone of it’s coming undone.',
              water: 'Water isn’t what it’s short of.\nWhich way did your ACID needle go?',
              lime: 'That needle’s already bent.\nYou’d have it off.',
              prune: 'That’s the leaves.\nWe’re on dirt.',
              concrete: 'That stops any more getting in.\nWhat about ten years of it that’s there now?',
            } },
        ],
      },
      explanation: {
        title: 'Irony',
        body: 'Plants need iron to make chlorophyll, the green substance that catches light. Most soils have plenty of iron, but roots can only take it up once it dissolves. In alkaline soil it stays locked in solid form, and the soil uses up the acid that roots release to loosen it. The new leaves then come in yellow between green veins, even with iron all around the roots. A plant can move nitrogen out of its old leaves, but it can’t move iron. That’s why Eda’s beans went pale from the bottom, and the oak from the tips. Lime washing out of concrete is one way for soil to turn alkaline.',
        funFact: 'Clora’s family story is true. Chloroplasts come from a bacterium that ended up inside another cell more than a billion years ago, and stayed.',
      },
    },
    // ════════════════════════════════════════════════════════════════
    // CASE 6 OF 5 — MOSS UNUSUAL (hidden: see `hidden` above)
    // ════════════════════════════════════════════════════════════════
    {
      id: 'moss',
      tag: 'Case 6',
      name: 'Moss Unusual',
      hidden: true, stinger: 'lights_out',
      ranksUp: false,
      intro: 'dock', ending: 'ending', epilogue: 'last_slip',
      beforeEnding: { cutscene: 'names', unlessFlag: 'heard_names' },   // for a player who solves it without going back to the network
      final: {
        title: 'Let Us Turn Up', note: 'Six cases out of five. Somebody finally answered the door.',
        line: 'There’s no badge for this one.\nThe Director’s made you one out of a biscuit.',
      },
      startTools: ['probe'],
      toolWords: {
        dye: { locked: 'It would work here, but you don’t have any. Somebody’s been painting with it.', nudge: 'We’ll be following the water in there.\nThat banner’s very blue.\nAsk Len what he painted it with.' },
      },
      clues: [
        { id: 'dark',      text: 'Every translator in the Bureau went dark on Tuesday night. The moss inside them is brown.', nudge: 'I brought yours upstairs.\nHave a look inside it, and ask me when.' },
        { id: 'sign',      text: 'The sign has said DO NOT WATER for ten years, and nobody has.', nudge: 'She’s very proud of that sign.\nAsk her about the moss.' },
        { id: 'roof',      text: 'The roof leaked over the trophy case for ten years. Halloway had it mended on Monday.', nudge: 'The Director’s had the place done.\nAsk her for the list.' },
        { id: 'hammer',    text: 'Halloway finished breaking up the plaza on Tuesday. She swept up pale threads from under it.', nudge: 'She’s got concrete in her hair again.\nAsk how it went.' },
        { id: 'rolled',    text: 'The canopy rolled up when the water stopped. The frond your drop landed on opened at once.', nudge: 'Somebody up top’s awake.\nAsk why the rest aren’t.' },
        { id: 'no_water',  text: 'The Soil probe finds no water anywhere in the canopy, except the drop you came in.', nudge: 'You’ve got Husk’s probe.\nTry it somewhere you haven’t dripped.' },
        { id: 'breathing', text: 'The rolled-up fronds aren’t breathing at all. The wet one is.', nudge: 'Sniff one that’s shut.\nThen sniff one that isn’t.' },
        { id: 'drinks',    text: 'The roots run down the wall to the translators’ hooks. Every night they gave each translator a drink.', nudge: 'Those roots go a long way down.\nAsk what’s at the bottom.' },
        { id: 'in_water',  text: 'Peas carries every message in water. With no water, Peas can’t carry anything.', nudge: 'There’s a third one.\nAsk what they carry, and what they carry it IN.' },
        { id: 'one_drop',  text: 'The three are passing around the one drop you brought. None of them has kept it.', nudge: 'You turned that drop blue.\nFollow it.' },
        { id: 'stain',     text: 'An old water stain runs from the ceiling, down the back of the trophy case and through the floor.', bonus: true },
        { id: 'three',     text: '“We” is three living things: a canopy, some roots and a network. Moss has no true roots.', bonus: true },
        { id: 'fourth',    text: '“We remember the fourth can” was Peas talking.', bonus: true },
        { id: 'bucket',    text: 'Len kept the bucket from under the lobby drip. It’s full of rainwater.', bonus: true },
        { id: 'rule',      text: '“Gerald” is doing well on one person and one can, and only when he’s dry.', bonus: true },
        { id: 'little',    text: 'Lettuce says a little water at a time is plenty. Too much, and they can’t breathe.', bonus: true },
      ],
      cutscenes: {
        // Plays by itself, after the final screen of Case 5 has gone dark.
        lights_out: {
          speaker: 'The loading dock', sprites: { icon: 'sprites/object/prologue/loading_dock.png' }, place: 'The Bureau › Loading dock',
          nodes: {
            start: {
              scene: CH6.dock_night, scale: 0,
              text: 'Tuesday night, three in the morning. Twelve translators hang on twelve hooks, and every little light is teal.',
              next: 'blink', auto: 3000,
            },
            blink:  { cue: 'blink', text: 'They blink three times, all together.', next: 'out', auto: 2600 },
            out:    { cue: 'out', text: 'Then they go out, one by one, down the whole length of the dock.', next: 'yours', auto: 4200 },
            yours:  { text: 'Yours is last.', next: 'kettle', auto: 2400 },
            kettle: { cue: 'click', text: 'Somewhere in the dark, a kettle clicks off.', next: 'dot', auto: 2400 },
            dot:    { text: [['dot', '...\nWell.\nThat’s a first.']], exitLabel: 'Continue' },
          },
        },
        drive: {
          speaker: 'The van', sprites: { icon: 'sprites/object/ch1/van.png' },
          nodes: {
            start: {
              text: [['', 'The next morning. The engine starts. The van rolls forward about a foot, and stops.'], ['dot', 'We’re here.']],
              options: MOSS_ASK,
            },
            moved: { text: [['dot', 'It’s us again.\nI’ve put it in the right box this time.']], options: MOSS_ASK },
            habit: { text: [['dot', 'Habit.']], options: MOSS_ASK },
            wrong: { text: [['dot', 'The translators have gone quiet.\nAll of them, all at once.\nI can hear myself think.\nI don’t care for it.']], options: MOSS_ASK },
            saa:   { text: [['dot', 'They rang US, for once.\nLen’s dealing with it.']], options: MOSS_ASK },
            machine: { text: [['dot', 'You’re leaning on it.']], exitLabel: 'Get out of the van.' },
          },
        },
        dock: {
          speaker: 'The loading dock', sprites: { icon: 'sprites/object/prologue/loading_dock.png' }, place: 'The Bureau › Loading dock',
          nodes: {
            start: {
              scene: CH6.dock,
              text: [['', 'The dock, in daylight. Twelve hooks, twelve translators, no lights. Dot has the back off yours. The moss inside has gone brown. She pokes it with a pencil, and it crunches.'],
                     ['dot', 'I’ve changed the battery.']],
              next: 'battery', exitLabel: 'Has it got a battery?',
            },
            battery: { text: [['dot', 'It has now.']], next: 'thread', exitLabel: 'Look closer.' },
            thread: {
              text: 'One pale thread, as fine as a hair, runs out of the hole where Dot left a screw loose. It goes up the hook and into the wall. So does one from every other translator. They meet above the hooks, twist together in threes, and climb the bricks like ivy.',
              options: [{ label: 'You left that screw out so it could breathe.', goto: 'screw' }, { label: 'How long has that been there?', goto: 'dust' }],
            },
            screw: { text: [['dot', 'I did.\nI didn’t think it’d go OUT.']], options: [{ label: 'How long has that been there?', goto: 'dust' }, { label: 'Where does it go?', goto: 'up' }] },
            dust:  { text: [['dot', 'I dust around it.']], options: [{ label: 'You left that screw out so it could breathe.', goto: 'screw' }, { label: 'Where does it go?', goto: 'up' }] },
            up: {
              text: [['dot', 'Up.'], ['', 'You follow the threads up the back stairs, along the landing and through the wall of the Director’s office. They go into the back of a glass case.']],
              exitLabel: 'Look at the patient.',
            },
          },
        },
        dropper: {
          speaker: 'Eyedropper', sprites: { icon: 'sprites/object/ch6/eyedropper.png' },
          nodes: {
            start: {
              text: [['', 'The machine hums. The lights dim. Dot comes up the stairs with the eyedropper, and Halloway throws both arms across the case.'],
                     ['halloway', 'The sign says DO NOT WATER!'],
                     ['dot', 'It isn’t water.\nIt’s Dr. {name}.\nThere’s just a bit of water around the edges.']],
              next: 'one', exitLabel: 'Only a very small bit.',
            },
            one: {
              text: [['', 'A very long pause. Halloway puts one hand over her eyes and moves over.'], ['halloway', 'ONE drop.'], ['dot', 'Elbows in.\nMind the velvet.']],
              next: 'falls', exitLabel: 'Tuck your elbows in.',
            },
            falls: {
              scene: CH6.eyedropper, move: 'shrink', scale: -3,
              text: 'The drop falls. It lands on the very top of the clump and sits there for a moment, like a marble. Then it soaks in.',
              exitLabel: 'Soak in.',
            },
          },
        },
        arrive_canopy: {
          speaker: 'Canopy', sprites: { icon: 'sprites/object/ch6/canopy.png' },
          nodes: {
            start: {
              text: 'From outside it was moss. From in here it’s a forest of glass. Hundreds of tall, clear fronds stand in every direction, each rolled up as tight as an umbrella and brown with dust. Nothing moves. Nothing hums. Your translator is dark.',
              next: 'frond', exitLabel: 'Look at the frond you landed on.',
            },
            frond: {
              cue: 'frond',
              text: 'It twitches. It unrolls. It’s green, and light runs down it like a lamp being carried through a house. On your suit, one small light comes on.\nTeal.',
              next: 'quiet', exitLabel: 'Dot, are you seeing this?',
            },
            quiet: {
              givesTool: 'sniffer',
              text: [['dot', 'I’ve got ONE light.\nIt’s yours.\nI’ll be quiet.'], ['', 'She is quiet for about a second.'], ['dot', 'I’ve put the Gas sniffer on your belt.\nIt’s good for finding out who’s breathing.']],
              exitLabel: 'Look around.',
            },
          },
        },
        arrive_roots: {
          speaker: 'Roots', sprites: { icon: 'sprites/object/ch6/roots.png' },
          nodes: {
            start: {
              text: [['', 'There’s no water to ride down on, so you climb. Thick, pale roots grip the velvet like fingers. They’ve gone right through the cushion, through the shelf and into the wall, along the edge of the brown stain. Far below, where the wall goes dark, you can just make out twelve hooks.'],
                     ['dot', 'I know that wall.\nI’m STANDING by that wall.']],
              exitLabel: 'Look around.',
            },
          },
        },
        arrive_network: {
          speaker: 'Network', sprites: { icon: 'sprites/object/ch6/network.png' },
          nodes: {
            start: {
              text: [['', 'A web, in every direction. Thousands of threads twist together in threes, from the leaves down to the roots and back again, and every one of them is dark.'],
                     ['', 'In among them hangs a single drop of water, slightly blue. One thread hands it to the next, and that one hands it to the next.'],
                     ['dot', 'That’s your drop.\nThat’s the one you came in.']],
              exitLabel: 'Look around.',
            },
          },
        },
        // The odd moment. It plays in the network as soon as the player has both clues it needs.
        names: {
          speaker: 'The network', sprites: { icon: 'sprites/object/ch6/network.png' }, place: 'Director’s office › Roots › Network',
          nodes: {
            start: {
              scene: CH6.network, scale: -5,
              text: [['dot', 'Before you go any further, I need names.\nFor the report.\nI can’t just put “moss.”']],
              next: 'one', exitLabel: 'Could you say your names for us? One at a time?',
            },
            one: {
              cue: 'hold',
              text: [['', 'The blue drop stops in the middle of the room. Three voices answer, in order, like people signing for a parcel.'],
                     ['lettuce', 'Lettuce.'], ['turnip', 'Turnip.'], ['peas', 'Peas.']],
              next: 'shopping', exitLabel: 'Did you get that, Dot?',
            },
            shopping: {
              text: [['dot', '(writing) Lettuce.\nTurnip.\nPeas.\n...\nThat’s not a report.\nThat’s my SHOPPING.']],
              options: [{ label: 'Read it back, Dot.', goto: 'read' }, { label: 'Say it faster, Dot.', goto: 'read' }],
            },
            read: {
              text: [['dot', 'Lettuce, turnip, peas.\nLettuce turnip peas.'], ['', 'The pen stops.'], ['dot', '...\nLet us turn up, please.']],
              next: 'lit', auto: 2200,
            },
            lit: { cue: 'answer', text: 'Every thread in the room lights up teal, all at once.', next: 'ask', auto: 2400 },
            ask: {
              cue: '-answer', setsFlag: 'heard_names',
              text: [['', 'Then it goes dark again.'], ['peas', 'We did ASK.']],
              options: [{ label: 'How long have you been asking?', goto: 'long' }, { label: 'Dot, are you writing this down?', goto: 'drawer' }],
            },
            long: { text: [['lettuce', 'Oh, only about ten'], ['turnip', '(from downstairs) YEARS.'], ['peas', 'But there’s no hurry.']], options: [{ label: 'Dot, are you writing this down?', goto: 'drawer' }] },
            drawer: { cue: '-hold', text: [['dot', 'I’m going to need a different drawer.']], exitLabel: 'So are we.' },
          },
        },
        ending: {
          speaker: 'The moss', sprites: { icon: 'sprites/object/ch6/moss_dry.png', later: { step: 'cut_ending.waking', icon: 'sprites/object/ch6/moss.png' } },
          nodes: {
            start: {
              scene: CH6.network, scale: -5,
              text: [['', 'In the network. The blue drop is on its way past again.'],
                     ['dot', 'So nobody broke it, and it isn’t dead.\nIt’s DRY.'],
                     ['dot', 'It’s been living off a hole in the roof for ten years.\nNobody knew.\nThen the Director had the hole mended, to be nice to a visitor.']],
              next: 'built', exitLabel: 'So the water stopped.',
            },
            built: {
              text: [['dot', 'So it did what it’s built to do.\nIt rolled up to wait.\nAnd the translators went out, because it was the only one giving THEM a drink.'],
                     ['dot', 'I’ve left a gap at the bottom of the report.\nI think there’s more.']],
              next: 'only', exitLabel: 'We’re going to get you some water.',
            },
            only: {
              text: [['peas', 'Only if you’re having some.']], next: 'drop', exitLabel: 'How do I get out of here?',
            },
            drop: {
              cue: 'hold',
              text: [['', 'There’s no wet leaf to ride out on. There’s only the one drop. It comes to Peas, and Peas doesn’t pass it on. A thread holds it out to you.'],
                     ['lettuce', '(from upstairs) You’ll need it to get'], ['turnip', '(from downstairs) HOME.']],
              options: [{ label: 'I can’t take that. It’s all you’ve got.', goto: 'minding' }, { label: 'I’ll be quick.', goto: 'hurry' }],
            },
            minding: { text: [['peas', 'It was yours, dear.\nWe were only minding it.']], next: 'ride', exitLabel: 'Take the drop.' },
            hurry:   { text: [['peas', 'There’s no hurry.\nThere never is.']], next: 'ride', exitLabel: 'Take the drop.' },
            ride: {
              scene: CH6.canopy, move: 'wobble', scale: -4,
              text: 'You ride the drop up through the canopy.', next: 'rolls', auto: 1800,
            },
            rolls: { cue: 'roll', text: 'Behind you, the one green frond rolls itself up again, neatly, from the tip. On your suit, the teal light goes out.', next: 'office' },
            office: {
              scene: CH6.office, move: 'grow', scale: 0,
              text: [['', 'You’re standing in the office at full size, slightly blue. Halloway takes her hand off her eyes.'],
                     ['halloway', 'Well?\nWill it be ready for the CUSTOMER?']],
              next: 'where', exitLabel: 'Director, that IS the customer.',
            },
            where: { text: [['', 'She looks behind you.'], ['halloway', 'Where?']], next: 'waiting', exitLabel: 'In the trophy case.' },
            waiting: {
              text: [['', 'Halloway looks at the trophy case for a very long time.'], ['halloway', 'How long have they been WAITING?'], ['dot', 'Ten years.'], ['halloway', 'We gave them a SIGN.']],
              next: 'leak', exitLabel: 'They were living on the leak.',
            },
            leak: {
              text: [['you', 'When you had the roof mended, the water stopped.'], ['halloway', 'I had it mended for THEM.']],
              options: [{ label: 'You didn’t know.', goto: 'know' }, { label: 'It’s only thirsty. You can still give it a drink.', goto: 'cant' }],
            },
            know: { text: [['halloway', 'I had the CARPET done.']], options: [{ label: 'It’s only thirsty. You can still give it a drink.', goto: 'cant' }] },
            cant: { text: [['halloway', 'I can’t.\nI’ll do it WRONG.\nI always do it as hard as I can.']], next: 'screwdriver', exitLabel: 'Look at Dot.' },
            screwdriver: {
              text: [['', 'Nobody says anything. Then Dot takes out her screwdriver, unscrews the sign and lays it face down on the shelf.'],
                     ['dot', 'It’s dry, Director.'], ['halloway', '(quietly) ...\nWhen dry.']],
              next: 'len',
            },
            len: {
              text: [['', 'She turns around. Len is in the doorway with his watering can. He has been there for some time.'],
                     ['len', 'It’s rainwater.\nI kept the bucket.'], ['halloway', 'One person.\nThat’s the rule.\nNot me.']],
              next: 'can',
            },
            can: {
              text: [['', 'Len holds out the can. He looks at it, and at her. Then he moves his hand along the handle, to make room.'], ['len', 'It’s quite a big can.']],
              next: 'pour',
            },
            pour:    { scene: CH6.can, text: 'They pour it together. It’s only a trickle. Halloway doesn’t breathe.', next: 'nothing', auto: 2600 },
            nothing: { text: 'Nothing happens.', next: 'frond', auto: 3200 },
            frond:   { cue: 'one', text: 'One frond unrolls.', next: 'waking', auto: 1800 },
            waking: {
              scene: CH6.waking, move: 'slow', cue: 'unroll',
              text: 'Then the one next to it. Then all of them, from the top down, as fast as people standing up to clap. The brown goes green. Under the velvet, something pale stretches out and takes hold of the wall.',
              next: 'lights',
            },
            lights: { place: 'The Bureau › Loading dock', scene: CH6.dock, cue: 'on', text: 'Down in the dock, a light comes on. Then the next one.\nAll twelve.', next: 'chorus', auto: 6000 },
            chorus: { place: 'The Bureau › Loading dock', text: [['chorus', 'Hello.\nWe heard you are growing things.\nMay we visit?']], next: 'look' },
            look: {
              scene: CH6.waking,
              text: 'It’s the first time they’ve got to the end without stopping. Nobody in the room says a word. Then, very slowly, everybody looks at you.',
              next: 'list', exitLabel: 'Write a list, to be safe.',
            },
            list: {
              scene: CH6.checklist, type: 'terminal',
              text: 'TO WAKE A GUEST\n\n[ ] Give it rainwater, a little at a time.\n[ ] Keep it damp. Don’t drown it.\n[ ] Keep it out of hot sun, and off velvet.\n[ ] One person. When dry.\n[ ] Say hello back.',
              next: 'form', exitLabel: 'Do the last one first.',
            },
            // ── The answer ──
            form: {
              scene: CH6.waking,
              text: [['', 'Dot has the form. Under ANYTHING UNUSUAL? there’s a new box, ruled in pencil, not quite straight. It says ANSWER.'], ['dot', 'There wasn’t a box for that.\nSo I made one.']],
              options: [{ label: 'Write “Yes.”', goto: 'yes' }, { label: 'Write “Yes, please.”', goto: 'please' }, { label: 'Write “Yes. Sorry about the wait.”', goto: 'sorry' }],
            },
            yes:    { text: [['dot', 'That’s the shortest one I’ve ever had.']], options: MOSS_MORE },
            please: { text: [['dot', 'Manners.\nThey’ll like that.']], options: MOSS_MORE },
            sorry:  { text: [['dot', 'Ten years.\nI’d want that in, too.']], options: MOSS_MORE },
            thief:   { text: [['peas', 'That’s quite all right.\nWe’ve been called MOSS.']], next: 'shout', exitLabel: 'Now tell the ones who sent you.' },
            guest:   { text: [['dot', 'They’ve gone soft.'], ['turnip', 'We LIKE soft.']], next: 'shout', exitLabel: 'Now tell the ones who sent you.' },
            not_yet: { text: [['dot', '(crossing something out) That’s that form finished.']], next: 'shout', exitLabel: 'Now tell the ones who sent you.' },
            shout:   { text: [['peas', 'Oh, we can’t SHOUT that far.\nWe only hear them when they’re close.\nYou’d have to tell them the way you always do.']], next: 'program', exitLabel: 'We’ve never told them anything.' },
            program: { text: [['lettuce', 'Beans are growing.'], ['turnip', 'Barley is growing.'], ['peas', 'Tomatoes are growing, and good for them.\nIt’s our FAVORITE.']], next: 'husk', exitLabel: 'Dot, have you got Husk’s number?' },
            husk: {
              text: [['', 'Dot is already dialing.'], ['husk', '(whispering) Hello?'], ['dot', 'It’s the Bureau.\nSomebody’s written in.'], ['', 'A long silence at the other end.'], ['husk', 'To the RADIO?']],
              next: 'shed', exitLabel: 'To the radio.',
            },
            shed: {
              place: 'Cornfield', scene: CH6.shed,
              text: [['', 'The cornfield, that evening. Husk has tied a telephone to the old loudspeaker machine with his scarf, in a very careful knot. Above it the big dish still lies on its back, facing the stars.'],
                     ['radio', 'Beans are growing.\nCorn is growing.\nWe have a caller.']],
              options: [{ label: '“Yes.”', goto: 'loud' }, { label: '“Yes. You may.”', goto: 'loud' }, { label: '“Hello. We heard you, too. Yes.”', goto: 'loud' }],
            },
            loud:  { place: 'Cornfield', cue: 'loud', text: [['husk', '(as loud as he can) THEY SAID YES!']], next: 'five' },
            five:  { place: 'Cornfield', text: 'Five seconds go by.', next: 'five_more', auto: 5000 },
            five_more: { scene: CH6.waking, text: 'Then five more. Back in the Director’s office, everybody is standing around the moss with their coats on.', next: 'teal', auto: 5000 },
            teal:  { cue: 'answer', text: 'It turns the brightest teal you’ve ever seen.', next: 'answered', auto: 2600 },
            answered: { signal: 'slow', text: [['translator_teal', 'You ANSWERED.']], next: 'knocked' },
            knocked: {
              text: [['translator_teal', 'We knocked here first.\nNobody came.\nWe thought, [TRANSLATOR: out? asleep? shy?].'],
                     ['translator_teal', 'So we are at the other door.\nThey opened it.\nThey are being very [TRANSLATOR: kind? careful? loud?].'],
                     ['halloway', 'What OTHER door?']],
              next: 'phone',
            },
            phone: {
              place: 'The Bureau › Lobby', scene: 'sprites/scene/prologue/front_desk_phone.png',
              text: [['', 'Downstairs, the phone rings. Len goes to answer it.'], ['len', 'Bureau, we grow tomatoes.'], ['', 'He listens. He goes on listening. He puts his hand over the phone.'],
                     ['len', 'It’s the SAA.\nThere’s a ship parked at one of their stations.\nIt isn’t one of ours.\nThey want to know if anybody knows anything about plants that TALK.'],
                     ['chorus', 'Hello, Len.']],
              next: 'trophy',
            },
            trophy: {
              place: 'The Bureau › Lobby',
              text: [['', 'Len looks at Halloway. Halloway looks at the phone. It’s the best trophy anybody has ever offered her. She looks up at the ceiling, where the case is, and the velvet, and the back of the sign.'],
                     ['halloway', 'Tell them we grow tomatoes.'], ['len', 'We grow tomatoes.'], ['', 'He hangs up.']],
              options: [{ label: 'You could have told them.', goto: 'shelf' }, { label: 'They’ll be the ones who met them first.', goto: 'first' }],
            },
            shelf: { place: 'The Bureau › Lobby', text: [['halloway', 'They’d only put it on a SHELF.']], next: 'listen', exitLabel: 'Go back upstairs with her.' },
            first: { place: 'The Bureau › Lobby', text: [['halloway', 'They came HERE first.\nWe were just slow to the door.']], next: 'listen', exitLabel: 'Go back upstairs with her.' },
            listen: {
              scene: CH6.waking,
              text: [['', 'She bends down until her nose is nearly in the moss.'],
                     ['halloway', 'Now, listen.\nIf anything of yours ever goes yellow, you ask for the SAA.\nThey’re SLOW.\nThey’ll put you on HOLD.\nBut they do turn up.'],
                     ['halloway', 'And don’t tell them I said so.'], ['peas', 'We’ll say you grow tomatoes.']],
              next: 'missed', exitLabel: 'So we’ve missed our visitors.',
            },
            missed: { text: [['lettuce', 'Missed them?'], ['turnip', 'We’re HERE.'], ['peas', 'You said yes.']], exitLabel: 'So we did.' },
          },
        },
        last_slip: {
          speaker: 'The lobby', sprites: { icon: 'sprites/object/prologue/lobby.png' }, place: 'The Bureau › Lobby',
          nodes: {
            start: {
              scene: CH6.front_desk, scale: 0,
              text: [['', 'Late. The lobby. The moss sits on the front desk beside “Gerald,” under the one lamp, in a cabbage crate with the lid off. There’s a plate of soft biscuits.'],
                     ['', 'The sign from “Gerald’s” pot has been moved so that they can share it. It still says ONE PERSON. WHEN DRY. NOT YOU, DIRECTOR. Somebody has crossed out NOT YOU.']],
              next: 'tray',
            },
            tray: { text: 'Dot takes the letter out of the tray marked PENDING and puts it in a tray marked ANSWERED. She has just made the tray. Then she opens the drawer labeled ODD THINGS, MISC., and takes out the oldest slip of all.', next: 'slip' },
            slip: {
              scene: CH6.slip,
              text: [['dot', '“Hello.”\n“Said by: Cabbage.”\nCrossed out.\n“Said by: Nobody.”'], ['', 'She looks at it for a while.'], ['dot', 'I’ve got three hundred of these that say “Nobody.”\nThat isn’t right, is it?']],
              next: 'calling', exitLabel: 'No.',
            },
            calling: {
              text: [['', 'She crosses out “Nobody,” very neatly. She licks the end of her pencil, and looks up at your translator on its hook.'], ['dot', 'Who shall I say is calling?'], ['', 'The light turns teal. It takes its time.']],
              next: 'name',
            },
            name: { signal: 'slow', cueAfter: 'write', text: [['translator_teal', '[TRANSLATOR APPROXIMATION: Zel’keth].']], next: 'kettle' },
            kettle: {
              text: 'Dot writes it down. She puts the slip back in the drawer, on top, and goes to put the kettle on. She gets out more cups than usual.',
              next: 'hayes',
            },
            hayes: { place: 'Station Hayes', scene: CH6.station_hayes, text: 'Three days later. Station Hayes. A strange, beautiful ship is docked at the end of a long bridge, its windows full of soft light.', next: 'alpha' },
            alpha: {
              place: 'Station Hayes',
              type: 'terminal',
              text: [['hq', 'PRIORITY ALPHA\n\nFROM: SAA HEADQUARTERS\nTO: DR. NOVA\n\nTHEIR CROP IS FAILING.\nTHEY ASKED FOR US BY NAME.\nWE DON’T KNOW WHY.']],
              exitLabel: 'Continue',
            },
          },
        },
      },
      locations: [
        {
          id: 'office', label: 'Director’s office', outside: true, scale: 0,
          scene: CH6.office,
          info: 'The trophy case at normal size, with Halloway in front of it.',
          map: { box: [288, 14, 176, 34] },
          enter: {
            to: 'canopy', x: 49, y: 52, label: 'Moss: go inside', button: 'Shrink device', cutscene: 'dropper',
            requires: { nodeVisited: 'halloway.start' }, warn: 'She’s in front of it for a reason.\nFind out what it is.',
          },
          sources: {
            case: {
              type: 'examination', speaker: 'The trophy case', sprites: { icon: 'sprites/object/ch6/trophy_case.png' }, label: 'Look at the trophy case',
              nodes: {
                start: {
                  text: 'New carpet, clean windows, fresh paint. A trophy case fills one wall. In the middle of it, on a velvet cushion, sits the clump. The sign says PROPRIETARY. DO NOT WATER. The lock has been taken off, by order.',
                  options: [{ label: 'Look at the moss.', goto: 'moss' }, { label: 'Read the other trophies.', goto: 'trophies' }, { label: 'Look behind the cushion.', goto: 'behind' }],
                },
                moss:     { text: 'Brown all over, about the size of a cabbage, and curled up as tight as a fist.', follow: [{ label: 'Touch it.', goto: 'touch' }] },
                touch:    { text: [['', 'It crunches.'], ['dot', 'I’ve had toast like that.']] },
                trophies: { text: [['', 'BEST PLAZA. BEST BUREAU. BEST SPEECH AT THE AWARDS FOR BEST PLAZA.'], ['dot', 'That was a long evening.']] },
                behind:   { text: 'A brown stain runs down the back of the case. It has rings in it, like a tree.', follow: [{ label: 'Follow the stain both ways.', goto: 'follow' }] },
                follow: {
                  text: [['', 'Upward, it ends at a fresh white patch in the ceiling. Downward, it goes through a crack in the floor, right above the lobby.'], ['dot', 'So that’s where the drip was from.']],
                  revealsClue: 'stain',
                },
              },
            },
            translator: {
              type: 'examination', speaker: 'Your translator', sprites: { icon: 'sprites/object/ch6/translator_dry.png' }, label: 'Look at your translator',
              nodes: {
                start: {
                  text: 'It’s very light. You hadn’t noticed it used to weigh something.',
                  options: [{ label: 'Look inside.', goto: 'inside' }, { label: 'Say hello to it.', goto: 'hello' }, { label: 'What’s the light for?', goto: 'light' }],
                },
                inside: { text: 'The moss has shrunk away from the sides. The threads under it are as brittle as cotton candy.', follow: [{ label: 'When did it stop, Dot?', goto: 'when' }] },
                when: {
                  text: [['dot', 'Tuesday night.\nThree in the morning.\nThree blinks, and then all of them went out.\nI’d only come down for a biscuit.']],
                  revealsClue: 'dark',
                },
                hello: { text: [['', 'Nothing.'], ['dot', 'It’s usually the other way around.']] },
                light: { text: [['dot', 'I always thought it meant it was ON.']] },
              },
            },
            halloway: {
              type: 'conversation', who: 'halloway', label: 'Talk to Halloway', temper: 'prickly',
              nodes: {
                again: { text: 'Is it ready?\nDon’t lean on the CARPET.' },
                done:  { text: 'I’ve told you everything.\nNow stand up straight.\nThe CUSTOMER might be watching.' },
                start: {
                  text: [['', 'She is standing in front of the trophy case in her best jacket. It has been ironed so hard that it shines.'],
                         ['halloway', 'Dr. {name}!\nDon’t crease anything.\nThe CUSTOMER could be here any minute.']],
                  options: [
                    { label: 'Which customer?', goto: 'which' },
                    { label: 'What’s wrong with the moss?', goto: 'moss' },
                    { label: 'How’s the plaza?', goto: 'plaza' },
                    { label: 'Maybe it’s just dead.', goto: 'dead' },
                  ],
                },
                which:  { text: 'The one who WROTE to us.\nThree hundred times!\nWe’ve had the whole place DONE.', follow: [{ label: 'What did you have done?', goto: 'done_up' }] },
                done_up: { text: 'The carpet.\nThe windows.\nThe ROOF.', follow: [{ label: 'What was wrong with the roof?', goto: 'roof' }] },
                roof:   { text: 'It LEAKED.\nTen years, all down the back of my awards!\nI had it mended on Monday.\nYou can’t have a customer DRIPPED on.', revealsClue: 'roof' },
                moss:   { text: 'NOTHING’S wrong with it.\nIt’s always that color.', follow: [{ label: 'When did somebody last water it?', goto: 'water' }] },
                water:  { text: 'WATER it?\nRead the SIGN.\nIt’s been up ten years, and nobody’s spilled a DROP.', revealsClue: 'sign', follow: [{ label: 'Why mustn’t anybody water it?', goto: 'fern' }] },
                fern:   { text: [['', 'She polishes the sign with her sleeve. It was already clean.'], ['halloway', 'I had a fern, once.\nI looked after it as hard as I COULD.\nAfter that I had a sign made.']] },
                plaza:  { text: 'GONE!\nI finished on Tuesday.\nI did it all myself.\nLen held the flask.', follow: [{ label: 'What was underneath?', goto: 'under' }] },
                under:  { text: 'Dirt.\nAnd a lot of pale STRING.\nI swept up as much as I could.', revealsClue: 'hammer' },
                dead:   { text: [['', 'She goes the color of the ceiling.'], ['halloway', 'It can’t be dead.\nIt’s PROPRIETARY.']], moodShift: -1, follow: [{ label: 'Can we talk about it?', goto: 'liberty' }] },
                liberty: { text: 'I’m not at liberty to discuss whether it’s DEAD.\nI’m at liberty to discuss the CARPET.' },
              },
            },
            len: {
              type: 'conversation', who: 'len', label: 'Talk to Len', temper: 'patient',
              nodes: {
                again: { text: 'Is it straight?\nIt feels straight from up here.' },
                done:  { text: 'I’ll be up here if you want me.\nI haven’t worked out how to let go.' },
                start: {
                  text: [['', 'He’s up a ladder, holding one corner of a banner in very blue paint: WELCOME, VALUED CUSTO.'],
                         ['len', 'Morning, doctor.\nDo you like it?\nThe rest of “CUSTOMER” is around the corner.']],
                  options: [
                    { label: 'What did you paint it with?', goto: 'paint' },
                    { label: 'How’s Gerald?', goto: 'gerald' },
                    { label: 'Is anything different downstairs?', goto: 'downstairs' },
                    { label: 'Has anybody rung?', goto: 'rung' },
                  ],
                },
                paint:   { text: 'That blue stuff Ines sends.\nI thought there’d be more left.', follow: [{ label: 'Can I have what’s left?', goto: 'dye' }] },
                dye:     { text: [['len', 'Mind your sleeves.'], ['', 'He holds up a sleeve. It’s very blue.']], givesTool: 'dye' },
                gerald:  { text: 'Four new leaves!\nOne person, one can, only when he’s dry.\nIt’s the hardest thing I’ve ever done.', follow: [{ label: 'How do you know when he’s dry?', goto: 'finger' }] },
                finger:  { text: 'I put a finger in the soil, and I ask.', revealsClue: 'rule' },
                downstairs: { text: 'The drip’s stopped.\nI’d got used to it.', follow: [{ label: 'What did you do with the bucket?', goto: 'bucket' }] },
                bucket:  { text: 'I’ve still got it.\nIt’s FULL.\nLovely clean rain, that was.\nIt seemed a waste to tip it out.', revealsClue: 'bucket' },
                rung:    { text: 'The SAA, twice.\nThey wanted to know if we’d seen anything unusual.\nI said tomatoes.' },
              },
            },
            office_probe: {
              type: 'examination', tool: 'probe', speaker: 'Soil probe', bye: 'Put it away.',
              nodes: {
                start:   { text: 'Husk hasn’t asked for it back. The label still says not to raise your voice near it. Where do you point it?', options: [{ label: 'Push it into the cushion.', goto: 'cushion' }, { label: 'Hold it up to the white patch in the ceiling.', goto: 'patch' }] },
                cushion: { text: [['halloway', 'That’s VELVET.']], fx: { color: '#59c8e8', label: 'Soil probe: refused', wash: false } },
                patch:   { text: [['', 'The WATER needle doesn’t move.'], ['dot', 'Dry as a bone.\nThey did a lovely job.']], fx: { color: '#59c8e8', label: 'WATER needle: doesn’t move', gauge: 0 } },
              },
            },
            office_dye: {
              type: 'examination', tool: 'dye', speaker: 'Dye', bye: 'Put it away.',
              nodes: {
                start: { text: 'There’s about a spoonful left.', options: [{ label: 'Pour it on the moss.', goto: 'pour' }] },
                pour:  { text: [['halloway', '(without turning around) Can you READ, Dr. {name}?']], fx: { color: '#3b8cff', label: 'Dye: refused', wash: false } },
              },
            },
          },
        },
        {
          id: 'canopy', label: 'Canopy', scale: -4, arrive: 'arrive_canopy', map: MOSS_TOP,
          scene: CH6.canopy,
          info: 'The leaves of a moss have no roots to rely on. They take in water straight through their skin, and lose it the same way.',
          sources: {
            lettuce: {
              type: 'conversation', who: 'lettuce', label: 'Talk to the green frond', temper: 'patient',
              nodes: {
                again: { text: 'You came BACK!\nPeople do say “shortly.”' },
                done:  { text: 'That’s everything!\nDo say hello downstairs.' },
                start: {
                  text: [['unsure', 'Oh, it’s YOU!\nWe know those boots!'], ['', 'The translator coughs. It hasn’t been used since Tuesday. The name on the screen flickers, and settles on “Lettuce.”']],
                  options: [
                    { label: 'Is your name Lettuce?', goto: 'name' },
                    { label: 'Why do you say “we”?', goto: 'we' },
                    { label: 'Why are you all rolled up?', goto: 'why' },
                    { label: 'You all look dead.', goto: 'dead' },
                  ],
                },
                name: { text: 'Is it?\nYour machine seems very sure.' },
                we: {
                  text: [['lettuce', 'Well, there are three of us.\nWe’re the top, and that’s the'], ['turnip', '(from downstairs) BOTTOM.'], ['peas', '(very faintly) And we’re the bit in the middle.\nHello.']],
                  follow: [{ label: 'I thought you were moss.', goto: 'moss' }],
                },
                moss: { text: [['lettuce', 'What’s moss?'], ['you', 'It’s small and green, and it hasn’t got any roots.'], ['turnip', '(from downstairs) Hasn’t got any WHAT?']], revealsClue: 'three' },
                why:  { text: 'It’s what you do when the water stops.\nRoll up, switch off, and wait.', follow: [{ label: 'What happens when the water comes back?', goto: 'back' }, { label: 'How long can you wait?', goto: 'wait' }] },
                back: { text: 'We unroll!\nYou landed on us, and look, we were up before you’d found your feet.', revealsClue: 'rolled', follow: [{ label: 'How much water do you need?', goto: 'little' }] },
                little: { text: 'Oh, just a LITTLE!\nThen a little more.\nIf it all comes at once, we can’t breathe, and then we have to be polite about it.', revealsClue: 'little' },
                wait: { text: 'Oh, AGES.\nHow do you think we got here?' },
                dead: { text: [['', 'The one green frond droops slightly.'], ['lettuce', 'We look RESTED.']], moodShift: -1 },
              },
            },
            canopy_probe: {
              type: 'examination', tool: 'probe', speaker: 'Soil probe', bye: 'Put it away.',
              nodes: {
                start:  { text: 'There’s no soil. There’s only velvet, a long way down. Where do you push it in?', options: [{ label: 'Push it in between the rolled-up fronds.', goto: 'fronds' }, { label: 'Push it into your own drop.', goto: 'drop' }] },
                fronds: { text: [['', 'The WATER needle lies flat. You move the probe and try again. It lies flat over there, too.'], ['dot', 'I’ve had damper crackers.']], revealsClue: 'no_water', fx: { color: '#59c8e8', label: 'WATER needle: flat', gauge: 0 } },
                drop:   { text: [['', 'The WATER needle jumps up and hits the end.'], ['dot', 'That’s you.\nYou’re the wettest thing in there.']], fx: { color: '#59c8e8', label: 'WATER needle: hits the end', gauge: 1 } },
              },
            },
            canopy_sniffer: {
              type: 'examination', tool: 'sniffer', speaker: 'Gas sniffer', bye: 'Put it away.',
              nodes: {
                start: { text: 'It’s set to find out who’s breathing.', options: [{ label: 'Hold it up to a rolled-up frond.', goto: 'shut' }, { label: 'Hold it up to your boots.', goto: 'boots' }] },
                shut:  { text: [['', 'Nothing. Not a puff.'], ['dot', 'It’s not breathing.\nThat’s not usually good news.']], fx: { color: '#e0b040', label: 'Sniffer: nothing', gauge: 0 }, follow: [{ label: 'Now try the green one.', goto: 'green' }] },
                green: { text: [['', 'The needle swings right around.'], ['dot', 'That one’s breathing for ALL of them.']], revealsClue: 'breathing', fx: { color: '#e0b040', label: 'Sniffer: right around', gauge: 0.95 } },
                boots: { text: [['', 'It finds something.'], ['dot', 'I won’t write that one down.']], fx: { color: '#e0b040', label: 'Sniffer: something', gauge: 0.6 } },
              },
            },
            canopy_dye: {
              resultStep: 'water',
              type: 'examination', tool: 'dye', speaker: 'Dye', bye: 'Put it away.',
              nodes: {
                start:  { text: 'About a spoonful, and most of that is on the outside of the bottle.', options: [{ label: 'Put a drop in the water you came in.', goto: 'water' }, { label: 'Put a drop on your sleeve.', goto: 'sleeve' }] },
                water:  { text: [['', 'The water turns blue. Then it slides off the frond, down the stem and out of sight, as if somebody had been waiting for it.'], ['dot', 'Somebody’s passing that along.\nI’d like to know who to.']], fx: { color: '#3b8cff', label: 'Dye: down the stem, and gone', live: 'dye_passed_on', labelHigh: true } },
                sleeve: { text: [['dot', 'Now you match Len.']], fx: { color: '#3b8cff', label: 'Dye: on you', wash: false } },
              },
            },
          },
        },
        {
          id: 'root', label: 'Roots', scale: -4, arrive: 'arrive_roots', map: MOSS_ROOT,
          scene: CH6.roots,
          info: 'Real mosses have no true roots, only fine threads that hold on. These are thicker than that, and they go a long way.',
          deeper: { to: 'network', x: 74, y: 28, label: 'Go deeper: the network', button: 'Go deeper' },
          sources: {
            turnip: {
              type: 'conversation', who: 'turnip', label: 'Talk to the biggest root', temper: 'patient',
              nodes: {
                again: { text: 'Still here.\nIt’s what we do.' },
                done:  { text: 'That’s all.\nMind the velvet.' },
                start: {
                  text: [['', 'A voice like a cupboard being moved.'], ['turnip', 'Mind the'], ['lettuce', '(from upstairs) STEP!'], ['turnip', 'We were going to say “velvet.”']],
                  options: [
                    { label: 'What do you do down here?', goto: 'job' },
                    { label: 'Where did you get the water?', goto: 'water' },
                    { label: 'What about your threads under the oak?', goto: 'oak' },
                    { label: 'What’s this blue drop?', goto: 'blue', requires: { nodeVisited: 'canopy_dye.water' } },
                    { label: 'Couldn’t you go and look for water?', goto: 'go' },
                  ],
                },
                job:    { text: 'Hold on.', follow: [{ label: 'What to?', goto: 'what_to' }] },
                what_to: { text: 'Cushion.\nShelf.\nTen years of wall.', follow: [{ label: 'What’s at the bottom of the wall?', goto: 'bottom' }] },
                bottom: { text: [['turnip', 'Your talking boxes.\nYou hang them up at night, and they’re PARCHED.\nSo we give them all a drink.\nSomebody had to.'], ['dot', '...\nI thought they just liked a rest.']], revealsClue: 'drinks' },
                water:  { text: 'From up there.\nDrip, drip, drip, all down the back.\nWe thought it was YOU.\nWe thought, what kind people.', follow: [{ label: 'It was a hole in the roof.', goto: 'hole' }, { label: 'When did it stop?', goto: 'monday' }] },
                hole:   { text: '...\nIt was a very kind HOLE.' },
                monday: { text: 'Monday.\nWe thought you’d got busy.' },
                oak:    { text: 'Somebody took the sky off.\nThen somebody swept.\nThen it RAINED.\nThey say it’s lovely.' },
                blue:   { text: [['', 'A blue drop rolls out of the dark, sits beside Turnip for a moment, and rolls away again.'], ['turnip', 'It comes around.\nWe have a look at it, and we send it on.']] },
                go:     { text: 'We’re ROOTS.\nWe don’t GO.\nWe’re what everybody else comes BACK to.', moodShift: -1 },
              },
            },
            root_probe: {
              type: 'examination', tool: 'probe', speaker: 'Soil probe', bye: 'Put it away.',
              nodes: {
                start: { text: 'The brown stain runs down the wall beside the roots.', options: [{ label: 'Push it into the stain.', goto: 'stain' }] },
                stain: { text: [['', 'The WATER needle doesn’t move.'], ['dot', 'There’s where the water was.\nIt isn’t there now.']], fx: { color: '#59c8e8', label: 'WATER needle: doesn’t move', gauge: 0 } },
              },
            },
            root_sniffer: {
              type: 'examination', tool: 'sniffer', speaker: 'Gas sniffer', bye: 'Put it away.',
              nodes: {
                start:  { text: 'It’s quiet down here. You could hear a root breathe.', options: [{ label: 'Hold it up to Turnip.', goto: 'turnip' }] },
                turnip: { text: [['', 'One small, slow puff.'], ['turnip', 'Do you MIND?']], fx: { color: '#e0b040', label: 'Sniffer: one small puff', gauge: 0.14 } },
              },
            },
          },
        },
        {
          id: 'network', parent: 'root', label: 'Network', scale: -5, arrive: 'arrive_network',
          requires: { nodeVisited: 'canopy_dye.water' }, lockHint: 'There’s a third one in there somewhere.\nPut some Dye in at the top, and see who’s got it.',
          scene: CH6.network,
          info: 'Fine threads that join the canopy to the roots. Everything the two of them share goes through here.',
          leaveGuard: { source: 'names', unlessFlag: 'heard_names', requires: { clueFound: ['drinks', 'in_water'] }, atOnce: true },
          sources: {
            peas: {
              type: 'conversation', who: 'peas', label: 'Talk to the faint voice', temper: 'curious',
              nodes: {
                again: { text: 'Do sit down again.\nIt’s Turnip’s turn now.' },
                done:  { text: 'That’s all we know, dear.\nDo take a cushion.\nWe only have the one.' },
                start: {
                  text: [['', 'The voice is so faint that the leaf letters are half gone before the words appear.'], ['peas', 'Do come in.\nDo sit down.\nWe’d offer you a drink, but'], ['', 'The drop goes past.'], ['peas', 'it’s Lettuce’s turn.']],
                  options: [
                    { label: 'What do you do?', goto: 'job' },
                    { label: 'So you’re the voice in the translator?', goto: 'voice' },
                    { label: 'Why doesn’t one of you drink that?', goto: 'drink' },
                    { label: 'Why didn’t you SAY you were thirsty?', goto: 'thirsty' },
                    { label: 'Was that you, inside Gerald?', goto: 'gerald' },
                    { label: 'Couldn’t you have said something else, just once?', goto: 'speech' },
                  ],
                },
                job:   { text: 'We carry things.\nSugar down, minerals up, and messages both ways.\n“More of this, please.”\n“Less of that.”\n“There’s somebody at the door.”', follow: [{ label: 'What do you carry them in?', goto: 'in_what' }] },
                in_what: {
                  text: [['peas', 'Water.\nEverything goes by water.\nIf there isn’t any water, then there aren’t any'], ['', 'Peas stops.'], ['lettuce', '(from upstairs) WORDS!'], ['peas', 'Thank you, dear.']],
                  revealsClue: 'in_water',
                },
                voice: {
                  text: [['peas', 'Oh, no.\nWe’re the EAR.\nYour leaves and your roots have such a lot to say.\nWe only listen, and pass it on.'], ['dot', 'There’s a memo on the machine that says nobody knows how it works.']],
                  follow: [{ label: 'It works because it LISTENS.', goto: 'listens' }],
                },
                listens: { text: [['', 'A pen starts to write, and stops.'], ['dot', '...\nThat’s more than most of us do.']] },
                drink:   { text: 'Turnip says Lettuce needs it.\nLettuce says Turnip needs it.', follow: [{ label: 'What about you?', goto: 'you' }] },
                you:     { text: 'Oh, we couldn’t POSSIBLY.' },
                thirsty: { text: 'We did wonder.\nBut one doesn’t like to ask for a drink before one’s been asked IN.', follow: [{ label: 'You’ve been here ten years.', goto: 'delivery' }] },
                delivery: { text: 'On a shelf.\nThat isn’t a visit.\nThat’s a DELIVERY.' },
                gerald:  { text: 'We’re so sorry.\nThe root said “fourth can,” and it just slipped out.', follow: [{ label: '“We remember the fourth can.”', goto: 'fourth' }] },
                fourth:  { text: [['peas', 'We could HEAR them, you see.\nEvery day, from upstairs.\nHe had FOUR.'], ['turnip', '(from downstairs) We had a SIGN.']], revealsClue: 'fourth' },
                speech:  { text: 'We only brought the one speech.\nWe PRACTICED it.', moodShift: -1 },
              },
            },
            network_dye: {
              type: 'examination', tool: 'dye', speaker: 'Dye', bye: 'Put it away.',
              nodes: {
                start:  { text: 'The bottle’s nearly empty, and the drop in here is already blue. What do you do?', options: [{ label: 'Follow the blue drop.', goto: 'follow' }, { label: 'Put some on a dry thread.', goto: 'dry' }] },
                follow: {
                  text: [['', 'Up to Lettuce. Down to Turnip. Back to Peas, and up again. You follow it around four times. It never gets any smaller.'], ['dot', 'Nobody’s having it.'], ['you', 'They’re all saving it for each other.']],
                  revealsClue: 'one_drop', fx: { color: '#3b8cff', label: 'Dye: around, and around again', live: 'drop_followed' },
                },
                dry: { text: 'It sits there. It has nothing to go anywhere in.', fx: { color: '#3b8cff', label: 'Dye: stays put', live: 'dye_stays' } },
              },
            },
            network_probe: {
              type: 'examination', tool: 'probe', speaker: 'Soil probe', bye: 'Put it away.',
              nodes: {
                start:  { text: 'The threads hum very slightly when you get close.', options: [{ label: 'Touch it to a thread.', goto: 'thread' }] },
                thread: { text: [['', 'The WATER needle lies flat until the drop goes past. Then it jumps, and lies down again.'], ['dot', 'Don’t hold them up.\nIt’s somebody’s turn.']], fx: { color: '#59c8e8', label: 'WATER needle: jumps, and lies down', gauge: 0, gaugeFrom: 1 } },
              },
            },
          },
        },
      ],
      mapLabel: 'Plant map: moss', mapImage: 'sprites/map/moss.png',
      hints: {
        low:  'Everybody got ready for a visitor last week.\nFind out what got done.',
        mid:  'Something’s been looking after that moss for ten years.\nIt wasn’t any of us.',
        full: 'You’ve got all of it.\nStart on Monday, and stop at three in the morning.',
      },
      chain: {
        intro: 'Four gaps.\nIt took two things to do this.\nI’ll be READING this one.',
        wrongOrder: 'All true.\nNow tell it from the ceiling down.',
        slots: [
          { label: 'What changed', accept: ['roof', 'stain'], otherwise: 'That’s true, but it isn’t the start.\nWhat was different by Tuesday?',
            wrong: {
              hammer: [
                { requires: { nodeVisited: 'turnip.oak' }, text: 'Turnip told you how they’re getting on under that tree.\nDid that sound like a complaint?' },
                { text: 'It was a Tuesday, I’ll give you that.\nHas anybody down there mentioned a hammer?' },
              ],
              sign: 'That sign’s been up ten years.\nWhat’s new since Monday?',
              no_water: 'It wasn’t always.\nWhere did the water use to come from?',
              rolled: 'Something made it do that.\nWhat stopped first?',
              breathing: 'One of them is.\nWhat did that one get that the others didn’t?',
              one_drop: 'That’s them being nice about it.\nBeing nice about WHAT?',
            } },
          { label: 'Why nobody stepped in', accept: ['sign'], otherwise: 'That’s not why nobody helped.\nThere’s a whole building of people out there.\nWhat stopped them?',
            wrong: {
              roof: 'That’s what changed.\nWhy didn’t anybody fetch a can?',
              stain: 'That’s where the water used to come from.\nWhy didn’t anybody fetch a can?',
              hammer: 'She was busy, yes.\nThe rest of us weren’t.\nWhat stopped US?',
              no_water: 'That’s what was wrong.\nWhy did nobody put it right?',
              one_drop: 'They were too polite to ask.\nBut what were WE told?',
            } },
          { label: 'What that did', accept: ['no_water', 'rolled', 'in_water'], otherwise: 'That doesn’t join the two ends up.\nWhat happened in between?',
            wrong: {
              sign: 'That’s what we did.\nI’m asking what happened to THEM.',
              breathing: 'They stop that on purpose.\nWhat makes them do it?',
              drinks: 'That’s the good bit.\nWhat put a stop to it?',
              one_drop: 'That’s what they’re doing about it.\nWhat are they short of?',
            } },
          { label: 'What Dot saw', accept: ['dark'], otherwise: 'True, but I couldn’t have seen that from the dock.',
            wrong: {
              rolled: 'I was downstairs.\nWhat did I see from the dock?',
              breathing: 'I was getting a biscuit, not sniffing the moss.\nWhat went out?',
            } },
        ],
      },
      cure: {
        intro: 'That’s it, from the ceiling down.\nNow, what do we do for them?\nDon’t tell the Director yet.',
        wrongOrder: 'Right two.\nWrong boxes.',
        hint: 'You’ve looked after a plant for us before.\nHe’s downstairs, and he’s got four new leaves.\nDo what we do for him.',
        cards: [
          { id: 'everyone', text: 'Everybody in the Bureau, with a can each.' },
          { id: 'hole',     text: 'A hole in the roof, back where it was.' },
          { id: 'sun',      text: 'A hot, sunny windowsill.' },
          { id: 'one',      text: 'One person, with one can.' },
          { id: 'rain',     text: 'The rainwater in Len’s bucket.' },
          { id: 'nobody',   text: 'Nobody. It says so on the sign.' },
        ],
        slots: [
          { label: 'What it needs', accept: ['rain'], otherwise: 'That’s not a thing you can give it.\nWhat’s it short of?',
            wrong: {
              hole: 'And when it doesn’t rain?\nWe can do better than a hole.',
              sun: 'It’s as dry as toast already.\nYou’d only be browning it.',
            } },
          { label: 'Who looks after it', accept: ['one'], otherwise: 'That’s not a who.\nHow did we get Gerald right, in the end?',
            wrong: {
              everyone: 'We tried that on Gerald.\nHe had FOUR cans, and he nearly drowned.',
              nobody: 'That’s how we got here.',
            } },
        ],
      },
      explanation: {
        title: 'Dry Humor',
        body: 'Most plants die if they dry out completely. Many mosses don’t. When the water goes, they curl up, shut down almost everything, and wait. When it comes back, their leaves can open within a minute. Their cells start working again within minutes, and are back to normal in about a day. Real mosses have no true roots. They drink straight through their leaves.',
        funFact: 'One kind of moss was left dry for about 20 years, and grew again after it was watered. The Bureau’s moss isn’t a moss, and has asked us to point that out.',
      },
    },
  ],
};
