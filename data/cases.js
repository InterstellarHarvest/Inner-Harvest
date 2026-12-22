// Inner Harvest cases and game-wide settings. No logic in here.
//
// ALL WORDING, NAMES AND ART BELOW ARE PLACEHOLDERS. They exist so the engine
// can be played from start to finish while the real story and cases are written.

// ── Portrait sheets ──
// Frame positions for each sheet in art/npc, kept here so the game also works when
// index.html is opened straight from a folder. Same layout as the frame lists in HHH:
// the talking frames in order, then the resting portrait LAST.
const sheetRow = count => Array.from({ length: count }, (_, i) => ({ frame: { x: i * 96, y: 0, w: 96, h: 96 } }));
const IH_FRAMES = {
  'art/npc/placeholder_caretaker.png': sheetRow(5),
  'art/npc/placeholder_leaf_cell.png': sheetRow(5),
  'art/npc/placeholder_handler.png':   sheetRow(5),
};

const IH_DATA = {
  meta: {
    accent: '#35c9a0',                     // travel flash; the rest of the palette is in css/style.css
    defaultPlayerName: 'Agent',
    badgeSheet: 'art/ui/placeholder_badges.png',   // one row of square badges, lowest rank first
    ranks: [
      { name: 'Rank One',   color: '#8a9c96' },
      { name: 'Rank Two',   color: '#6fc3a8' },
      { name: 'Rank Three', color: '#35c9a0' },
      { name: 'Rank Four',  color: '#7fd66a' },
      { name: 'Rank Five',  color: '#c6de6a' },
      { name: 'Rank Six',   color: '#f3e29a' },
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
    // The voice behind the one-use hint call.
    handler: {
      name: 'Handler', role: 'Remote support', callLabel: 'Call for a hint', icon: '📡',
      sprites: { sheet: 'art/npc/placeholder_handler.png' },
    },
    // Tips shown the first time each thing matters.
    teaches: {
      start:     { target: '#action-grid', note: 'Everything you can look into here is a button.' },
      firstClue: { target: '#speaker-bar .back-link', note: 'Each clue is saved in your <b>Field Notes</b>. Open them here anytime.' },
      hintCall:  { target: '.comms-btn', note: 'Stuck? You can <b>call for a hint</b> once per case.' },
    },
    ending: { title: 'All Cases Closed' },
  },

  // ── Cases, in play order ──
  //   clues:     { id, text, bonus? }   bonus clues are never needed for the diagnosis
  //   locations: { id, label, scene, sources, requires?, lockHint?, anchorPoint?, subtitle?,
  //                sceneHealed?, livingBg?, ambientFx?, starWindow? }
  //              anchorPoint marks the one place the diagnosis can be made (leave out for anywhere)
  //   sources:   { type, speaker, label, temper?, startMood?, icon | sprites, revisit?, nodes }
  //              type is conversation, examination, terminal or archive
  //   nodes:     { text, options? | exitLabel?, revealsClue?, signalText?, moodShift?, locksSource?,
  //                setsFlag?, bonusInsight?, type?, teach? }
  //              options: { label, goto, requires? }, and goto '__exit__' returns to Field Notes
  // The effect settings are described in js/effects.js, the requires rules in js/engine.js.
  cases: [
    {
      id: 'placeholder',
      name: 'Placeholder Case',
      briefing: 'PLACEHOLDER BRIEFING. A potted plant is wilting and nobody knows why.\n\nTalk to the caretaker, look inside the plant, and work out the cause.',
      ranksUp: true,
      resolve: { label: 'Diagnose the Plant' },
      clues: [
        { id: 'watered_daily', text: 'The caretaker waters the plant every day, even when the soil is still wet.' },
        { id: 'leaf_thirsty',  text: 'The leaf cells are limp. Almost no water is reaching them.' },
        { id: 'soil_no_air',   text: 'The soil around the roots is full of water and has almost no oxygen.' },
        { id: 'roots_brown',   text: 'The root tips are brown and soft. They have stopped taking up water.' },
        { id: 'no_drain_hole', text: 'The pot has no drain hole, so extra water has nowhere to go.', bonus: true },
      ],
      locations: [
        {
          id: 'greenhouse', label: 'Greenhouse', anchorPoint: true,
          scene: 'art/scene/placeholder_greenhouse.png',
          sceneHealed: 'art/scene/placeholder_greenhouse_healthy.png',
          ambientFx: {
            shaft: { color: '#cfe8dc', x: 25, y: 10, size: 70, opacity: 0.18 },
            motes: { color: '#e6fff4', count: 14, speed: 9, drift: 6, size: 1.4, opacity: 0.5, twinkle: 0.6 },
          },
          sources: {
            caretaker: {
              type: 'conversation', speaker: 'Caretaker', label: 'Talk to the Caretaker', temper: 'prickly',
              sprites: { sheet: 'art/npc/placeholder_caretaker.png' }, revisit: 'again',
              nodes: {
                start: {
                  text: "It looked fine last week. Now look at it. I don't understand, I take good care of this plant.",
                  options: [
                    { label: 'How do you look after it?', goto: 'care' },
                    { label: 'You must have done something wrong.', goto: 'rude' },
                  ],
                },
                rude: {
                  text: 'Excuse me? I have kept plants for twenty years.',
                  moodShift: -1,
                  options: [
                    { label: 'Sorry. How do you look after it?', goto: 'care' },
                    { label: 'Leave.', goto: '__exit__' },
                  ],
                },
                care: {
                  text: 'I water it every single morning. The soil is usually still wet, but I like to be sure.\n\nIf you want to see inside, go ahead.',
                  revealsClue: 'watered_daily', exitLabel: 'Thank you.',
                },
                again: {
                  text: 'Any news about my plant?',
                  options: [
                    { label: 'The roots may have too much water.', goto: 'connect', requires: { clueFound: 'soil_no_air' } },
                    { label: 'Not yet.', goto: '__exit__' },
                  ],
                },
                connect: {
                  text: 'Too much? I never thought a plant could have too much water.',
                  bonusInsight: true, moodShift: 2, exitLabel: "I'll keep looking.",
                },
              },
            },
            pot: {
              type: 'examination', speaker: 'The Plant', label: 'Examine the Plant',
              sprites: { icon: 'art/ui/placeholder_plant.png' },
              nodes: {
                start: {
                  text: 'The leaves hang down, but the soil is dark and shiny with water.',
                  options: [
                    { label: 'Look under the pot.', goto: 'under' },
                    { label: 'Step back.', goto: '__exit__' },
                  ],
                },
                under: { text: 'The bottom of the pot is solid. There is no drain hole.', revealsClue: 'no_drain_hole', exitLabel: 'Step back.' },
              },
            },
          },
        },
        {
          id: 'leaf', label: 'Leaf', scene: 'art/scene/placeholder_leaf.png',
          requires: { clueFound: 'watered_daily' }, lockHint: 'Talk to the caretaker before you go inside.',
          livingBg: {
            period: 5, bMin: 0, bMax: 0,
            glow: { color: '#7fd6b4', x: 50, y: 50, size: 45, max: 0.28, phaseOffset: 0 },
            shimmer: { color: '#bfeedd', count: 16, speed: 16, colX: 50, colW: 80, top: 5, bottom: 95, size: 1.6, max: 0.5, blur: 6, wobble: 7 },
          },
          sources: {
            leaf_cell: {
              type: 'conversation', speaker: 'Leaf Cell', label: 'Talk to a Leaf Cell', temper: 'stressed',
              sprites: { sheet: 'art/npc/placeholder_leaf_cell.png' },
              nodes: {
                // signalText types out first, then the suit translator fades it into text.
                start: {
                  signalText: '~ o ~ | ~ ~ o | o ~',
                  text: 'Water? Did you bring water? We have been waiting for days.',
                  options: [
                    { label: 'Is none coming up from the roots?', goto: 'thirsty' },
                    { label: 'Leave.', goto: '__exit__' },
                  ],
                },
                thirsty: {
                  signalText: 'o | ~ ~ | o o ~ |',
                  text: 'Hardly a drop. We cannot stay firm without it, so the whole leaf is hanging down.',
                  revealsClue: 'leaf_thirsty', exitLabel: "I'll find out why.",
                },
              },
            },
          },
        },
        {
          id: 'root', label: 'Root', scene: 'art/scene/placeholder_root.png',
          requires: { clueFound: 'watered_daily' }, lockHint: 'Talk to the caretaker before you go inside.',
          ambientFx: { water: { amplitude: 2, wavelength: 14, speed: 1.6, glintColor: '#cfeee4', glintSpeed: 1, glintOpacity: 0.12, mask: 'art/scene/placeholder_root.mask.png' } },
          sources: {
            soil_probe: {
              type: 'terminal', speaker: 'Soil Reading', label: 'Read the Soil',
              sprites: { icon: 'art/ui/placeholder_probe.png' },
              nodes: {
                start: { text: 'SOIL READING\n\nWATER    98%   very high\nOXYGEN    2%   very low\nSALT     normal', revealsClue: 'soil_no_air', exitLabel: 'Close the reading.' },
              },
            },
            root_tip: {
              type: 'examination', speaker: 'Root Tip', label: 'Examine a Root Tip',
              sprites: { icon: 'art/ui/placeholder_root.png' },
              nodes: {
                start: { text: 'A healthy root tip is pale and firm. This one is brown, and it gives way when you touch it.', revealsClue: 'roots_brown', exitLabel: 'Step back.' },
              },
            },
            growth_log: {
              type: 'archive', speaker: 'Growth Log', label: 'Read the Growth Log',
              sprites: { icon: 'art/ui/placeholder_log.png' },
              nodes: {
                start: { text: 'New root growth stopped nine days ago. The leaves began to droop two days later.', exitLabel: 'Close the log.' },
              },
            },
          },
        },
      ],
      hints: {
        low:  'Start with the caretaker, then go inside and compare the top of the plant with the bottom.',
        mid:  'The leaves are thirsty, but is the soil dry? Check around the roots.',
        full: 'You have all you need. Ask yourself why roots sitting in water would stop drinking.',
      },
      diagnoses: [
        { label: 'Too much water: the roots ran out of air and stopped drinking.', isCorrect: true },
        { label: 'Too little water: the soil dried out and the roots had nothing to drink.', hint: 'The soil reading showed 98% water. The soil is not dry.' },
        { label: 'Too much salt: it pulled water out of the roots and into the soil.', hint: 'The soil reading showed a normal amount of salt.' },
      ],
      explanation: {
        title: 'Drowning in Water',
        body: 'Roots need oxygen to stay alive. When every gap in the soil fills with water, the air is pushed out. The roots weaken and stop taking up water, so the leaves wilt even though the soil is soaked.',
        funFact: 'Rice can grow in flooded fields because its stems and roots have air channels that carry oxygen down.',
      },
    },
  ],
};
