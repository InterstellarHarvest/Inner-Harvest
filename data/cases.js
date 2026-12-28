// Inner Harvest cases and game-wide settings. No logic in here.
//
// Story text follows the script draft for the prologue and Case 1.
// All of the art is in. A scene written as { label, note, color } is drawn by the
// engine as a labeled box. To use real art, replace it with a path such as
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
    // How far a character's mood must drop before they are annoyed, then shut you out (null = never).
    tempers: {
      patient:      { annoyAt: 3, lockAt: 5 },
      professional: { annoyAt: 2, lockAt: 4 },
      prickly:      { annoyAt: 1, lockAt: 3 },
      stressed:     { annoyAt: 2, lockAt: 4 },
      stoic:        { annoyAt: 4, lockAt: null },
      curious:      { annoyAt: 3, lockAt: null },
    },
    // The voice behind the one-use hint call, the diagnosis board and the "?" cards.
    handler: { who: 'dot', callLabel: 'Call Dot for a hint', icon: '📡' },
    // Test tools. Where each one works is set per location (see `tool` under sources).
    // `icon` is a 96x96 picture. Art for seven tools no case uses yet is also in sprites/tool.
    tools: {
      sniffer: { name: 'Gas sniffer', icon: 'sprites/tool/gas_sniffer.png', locked: 'You don\u2019t have this one yet.' },
      dye:     { name: 'Dye',         icon: 'sprites/tool/dye.png', locked: 'It would work here, but you don\u2019t have any. Someone who grows flowers might.',
                 nudge: 'We\u2019ll be following the water in there. Ask around about where it goes. Someone up here may have just the thing.' },
      stain:   { name: 'Stain',       icon: 'sprites/tool/stain.png', locked: 'Dot hasn\u2019t handed this one over yet.' },
    },
    // Tips shown the first time each thing matters.
    teaches: {
      start:     { target: '#action-grid', note: 'Everything you can look into here is a button.' },
      firstClue: { target: '#speaker-bar .back-link', note: 'Each clue card is saved in your <b>Field Notes</b>. Open them here anytime.' },
      hintCall:  { target: '.comms-btn', note: 'Stuck? You can <b>call Dot for a hint</b> once per case.' },
      map:       { target: '#map-btn', note: 'You\u2019re inside. Open the <b>map</b> to see the whole plant, pick a place and travel there.' },
      tools:     { target: '#tool-tray', note: 'Your <b>test tools</b> sit under the scene. Each place shows only the ones that make sense there.' },
      board:     { target: '#board-slots', note: '<b>Drag</b> clue cards into the gaps, or tap a card and then tap a gap. A <b>?</b> is a clue you haven\u2019t found. You can submit as soon as all three gaps are full.' },
    },
    ending: { title: 'Lettuce Rejoice', note: 'You’ve finished the test build. More cases are germinating.' },
    caseCount: 5,                          // numbered cases planned, for "Case 1 of 5"
    laterStops: ['Rooftop', 'Florist', 'Cornfield', 'Plaza'],   // map stops of cases not written yet; take one out when its case is added
  },

  // Everyone who speaks. `portrait` is the label on their placeholder box. `voice` (plant or
  // fungus) shows their lines as leaf or spore letters first, then translates them.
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
    translator:{ name: 'Translator', role: 'No speaker found', sprites: { sheet: 'sprites/npc/translator.png' } },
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
  //              drive back when there is no newer case
  //   cutscenes: { name: { speaker, nodes } }   the same nodes as sources, below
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
  //              leaveGuard { source, unlessFlag, requires? }  plays before you may leave
  //   sources:   { type, who | speaker, label, tool?, temper?, startMood?, requires?, bye?, nodes }
  //              type is conversation, examination, terminal, archive or tape (an old recording)
  //              tool puts it in the tool tray instead of the button grid
  //              nodes begin at `start`. On a return visit a character opens with `again`, or with
  //              `done` once every question on offer has been heard to the end
  //   nodes:     { text, options? | follow? | next? | exitLabel?, revealsClue?, givesTool?, setsFlag?, moodShift?,
  //                locksSource?, fx?, glow?, signal?, scene?, move?, scale?, auto?, glitch?, steady?, countsAs?, type?, teach? }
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
  //              fx: { color, label, picture?, rise?, gauge? } plays over the scene. With a picture, a version of the
  //              scene showing the result rises into view. rise: [from, to] limits that
  //              to where the change is, in % down the scene, so it doesn't rush by (the label hides everything below 76). With a gauge, a dial
  //              appears and its needle swings to that level, 0 (empty) to 1 (full). With neither, the
  //              scene gets a wash of color
  //              scene/move/scale change the picture: move is cut, wobble, shrink or grow
  //              signal: 'slow' puts a long silence and one big vine before the first line
  //              glitch: once typed, the text breaks up and this many characters of static follow it
  //              steady: letters up to the end of this phrase never change; the damage grows after it
  //              countsAs: 'source.step' marks another step as heard too, so it isn't offered as new
  //              auto: go to `next` by itself after this many milliseconds
  // The effect settings are described in js/effects.js, the requires rules in js/engine.js.
  cases: [
    // ════════════════════════════════════════════════════════════════
    {
      id: 'prologue',
      tag: 'Prologue',
      name: 'The Office Plant',
      stop: { place: 'The Bureau', after: 'Gerald is growing new roots. One person waters him. It is not the Director.' },
      ranksUp: false,
      intro: 'orientation', ending: 'ending', epilogue: 'phone',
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
          speaker: 'Orientation tape', sprites: { icon: 'sprites/object/prologue/tape.png' },
          nodes: {
            start: {
              scene: 'sprites/scene/prologue/training_screen.png', type: 'tape', glitch: 40, steady: 'We just liked the word.',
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
            dot:     { text: [['dot', 'I’m Dot. I run the machine. You go in, I stay out here and keep an eye on you.\nUsually the left one.\nYour first patient’s in the lobby.']], exitLabel: 'Go to the lobby.' },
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
              text: [['dot', 'Stand on the pallet. Between the crates. Elbows in.']],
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
              scene: 'sprites/scene/prologue/water_drop.png', move: 'shrink', scale: -3,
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
                     ['dot', 'You’re at the root hairs. That’s the drinking end. There’s a map on your left now, if you’d like to know where you are. I always do.'],
                     ['dot', 'And that’s the Gas sniffer. Big button. Point it at a gap in the soil. It tells you what’s in the air, if there is any.']],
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
                again: { text: 'Any news? I’ve been watching him. He hasn’t moved.' },
                done:  { text: 'That’s all I’ve got, doctor. I’ll just stand here and worry.' },
                start: {
                  text: 'You’re the new doctor! Please help him. I do everything I can. I water him every Monday, and when he droops I give him a little extra.',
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
                again: { text: 'Back already? Splendid. Ask me anything.' },
                done:  { text: 'That’s everything I know about plants.\nIt’s quite a lot, considering.' },
                start: {
                  text: 'Dr. {name}! Welcome to the finest plant interior agency on Earth.\nThere may be only one.\nWe’ve stopped checking.',
                  options: [
                    { label: 'What happened to Gerald?', goto: 'gerald' },
                    { label: 'How does the shrinking machine work?', goto: 'machine' },
                    { label: 'And the translator?', goto: 'translator' },
                  ],
                },
                gerald:  { text: 'A mystery.\nI water him myself, every Wednesday. Leadership is about the small things.' },
                machine: { text: [['halloway', 'Beautifully! We built it to mail cabbages. Shrink a truckload, post it in an envelope.\nRevolutionary.'],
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
                air:   { text: 'Of course I do. I need air to make energy, and I need energy to work. The water never drains long enough for the air to come back.', revealsClue: 'roots_weak' },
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
                light:   { text: 'The lamp? It’s gloomy, but I’ve lived with it for years. Light was never the trouble.' },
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
                     ['dot', 'Tomato grower. One plant’s failing and she’s got forty more in the same greenhouse. The SAA told her six weeks.']],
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
        home: {
          speaker: 'The van', sprites: { icon: 'sprites/object/ch1/van.png' },
          nodes: {
            start: {
              text: [['', 'The next morning. The van wouldn’t start last night, so you both took the bus. You’ve come back for it.'],
                     ['dot', 'It only needed a rest.\nSo did the brick.']],
              next: 'list', exitLabel: 'Where to now?',
            },
            list: { text: [['dot', 'Home. A woman rang about some beans on a roof.\nShe’s on hold.']], exitLabel: 'Home, then.' },
          },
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
                     ['you', 'It wasn’t the watering. A fungus was living in the old soil. It got into the roots and blocked the pipes.'],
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
            hello: { text: [['dot', 'Good. Most people leave that box empty. I’ll file it with the others.']], next: 'drawer', exitLabel: 'Good night, Dot.' },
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
                soil: { text: [['', 'Damp, dark, and crumbly. The pot has a drain hole.'], ['dot', 'Droopy. Yellow. Wet soil.\nWell, that was quick.']] },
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
                  text: [['ines', 'Take my blue dye. I use it on white carnations. Stand them in it overnight and they come up blue.\nPays the heating bill.'],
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
                fx: { color: '#b05cff', label: 'Stain: a faint glow inside the pipe' }, exitLabel: 'Put it away.' } },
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
                  text: 'Pore’s closed. No water in, no water out. I don’t make the rules.\nI AM the rules.',
                  options: [
                    { label: 'Why did you close it?', goto: 'why' },
                    { label: 'Doesn’t the plant need air?', goto: 'air' },
                    { label: 'Is it like this on the other side?', goto: 'other' },
                  ],
                },
                why:   { text: 'Standard procedure.', follow: [{ label: 'Procedure for what?', goto: 'shut' }] },
                shut:  { text: 'Water leaves through me. When nothing’s coming up, I shut. So does every pore on this side.', revealsClue: 'pores' },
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
  ],
};
