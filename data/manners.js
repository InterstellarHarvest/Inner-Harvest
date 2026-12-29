// Inner Harvest: rudeness. What each character says when you push them, as in SSS and HHH.
//
// One entry per character in every case, under the names used in data/cases.js. The engine joins them
// to the character's own steps when a case opens (see `addManners` in js/engine.js).
//
//   rude:    the first rude remark. Either the name of a step cases.js already has, or
//            [button, comeback, place], a new choice put at that place in the opening list (0 = first)
//   more:    [button, comeback] pairs, each offered after the one before it
//   annoyed: said when they are annoyed and you come back, or ask for a clue or a tool
//   shut:    said when they have stopped talking to you (not needed for tempers that never do)
//   sorry:   [your apology, their answer]
//
// A comeback is a string, or a list of [who, line] pairs as in cases.js.
// How far each remark lowers their mood is set by `drops` in `tempers` (data/cases.js). A temper that shuts
// you out needs as many remarks as it has drops: prickly people take two, patient and professional ones three.
// Never put a clue, or a hint at the answer, in here. Nobody should have to be rude to solve a case.
window.IH_MANNERS = {
  prologue: {
    len: {
      rude: 'less',
      more: [['Is this your first plant?', 'He’s my first ANYTHING.\nThey don’t let me hold the stapler.'],
             ['Maybe he’s drooping to get away from you.', [['', 'Len looks at “Gerald.” “Gerald” droops a little more.'], ['len', 'I’m going to go and stand over THERE.']]]],
      annoyed: 'I’d rather not say.\nI’d only get it WRONG.',
      shut: 'I’m on my break.\nI don’t get breaks.\nI’m having one ANYWAY.',
      sorry: ['I’m sorry, Len. He’s in good hands.', 'Do you think so?\nI’ve been reading to him.\nHe likes the phone book.'],
    },
    halloway: {
      rude: ['Is this a real job?', 'It has a PLAQUE.', 2],
      more: [['Who put you in charge?', 'I did.\nIt was a very close vote.'],
             ['I’ve seen better-run compost.', 'That compost had a BUDGET.\nGood day, Dr. {name}.']],
      annoyed: 'I’m extremely busy, Dr. {name}.\nI have a chair to sit in.',
      shut: 'My office hours are over.\nThey were at four.\nIt was a good minute.',
      sorry: ['I’m sorry, Director. It’s a very nice plaque.', 'It IS.\nI wrote it myself.\nYou’re forgiven, in writing.'],
    },
    root_cell: {
      rude: ['You look terrible.', 'Thank you.\nI’ve been working on it all month.', 2],
      more: [['Have you tried not being so limp?', 'I’ve tried nothing ELSE.'],
             ['I’ve met livelier gravel.', 'Then go and talk to the GRAVEL.']],
      annoyed: 'I haven’t much left in me.\nI’m choosing who gets it.',
      shut: 'The gravel says hello.',
      sorry: ['I’m sorry. You’re doing well, considering.', 'I’m not.\nBut it’s nice to be lied to.'],
    },
    leaf_cell: {
      rude: ['You’re a bit of a wet blanket.', 'I WISH.', 1],
      more: [['Other leaves manage.', 'WHICH other leaves?\nGive me names.'],
             ['You’re basically salad.', 'I would be DREADFUL salad.\nGood day.']],
      annoyed: 'I was saving my strength.\nFor somebody NICER.',
      shut: 'This leaf is closed.\nPlease droop quietly.',
      sorry: ['I’m sorry. That was dry of me.', 'It was.\nI’ve had drier.\nThis month, mostly.'],
    },
  },

  tomato: {
    ines: {
      rude: 'rude',
      more: [['I could be here two and still be right.', 'Then you can be right OUTSIDE.']],
      annoyed: 'I told my neighbor things, once.\nNow LOOK.',
      shut: [['', 'She is watering a tomato and looking straight at you.'], ['ines', 'I can’t hear you.\nI’m WATERING.']],
      sorry: ['I’m sorry. You know these plants. I don’t.', 'No, you don’t.\nBut you SAID so, and that’s more than my neighbor’s ever managed.'],
    },
    stem_cell: {
      rude: ['Isn’t this your job?', 'It’s one of NINE.', 2],
      more: [['I could do better with a drinking straw.', 'Then go and stand in a STRAW.'],
             ['You had one pipe.', 'And I was MINDING it.\nUntil you came along.']],
      annoyed: 'I’d love to help.\nI’d also love to be a cactus.',
      shut: 'Can’t talk.\nPIPING.',
      sorry: ['I’m sorry. It’s a lovely pipe.', 'It was, once.\nMind it anyway.'],
    },
    rhizo: {
      rude: 'accuse',
      more: [['That’s what a guilty fungus would say.', 'My family has been polite for four hundred million YEARS.\nI am stopping.']],
      annoyed: 'I give. You give.\nYou have given me a HEADACHE.\nI have not got a head.',
      shut: [['', 'The threads have closed like a curtain.'], ['rhizo', 'No trade today.']],
      sorry: ['Forgive me. I forgot my manners.', 'Then I will lend you some of mine.\nThat is also a trade.'],
    },
    garda: {
      rude: ['You’re just a hole with a job.', 'I’m HALF of a hole with a job.', 1],
      more: [['Can I speak to the other half?', 'She says no.'],
             ['I’ll just squeeze past.', 'Doctor.\nStep AWAY from the pore.']],
      annoyed: 'I’m going to need to see some ID.\nI’m going to need it to be POLITE.',
      shut: 'You’re on the list.\nIt isn’t the GOOD list.',
      sorry: ['I’m sorry, officer.', 'Nobody’s ever called me OFFICER.\nAs you were.'],
    },
  },

  beans: {
    eda: {
      rude: 'rude',
      more: [['Maybe they’re tired of hearing from you.', [['', 'She looks along the planters, one bean at a time.'], ['eda', 'They have never SAID so.']]]],
      annoyed: 'I’m sure it’s all in the book.\nIn the half I DIDN’T read.',
      shut: 'I’m not speaking to you.\nI’m speaking to the beans.\nABOUT you.',
      sorry: ['I’m sorry. What do you say to them at night?', '“Good night, Beatrice.”\nThat one’s Beatrice.\nAll right. Ask away.'],
    },
    old_leaf: {
      rude: ['You’ve let yourself go.', 'I have, dear.\nIt’s the best part.', 1],
      more: [['What’s the point of you, then?', 'I keep the stem COMPANY.'],
             ['You’re nearly compost.', 'NEARLY?\nI’ll have you know I’m right on time.']],
      annoyed: 'I’d tell you, dear, but I’m only an old leaf.\nWhat would I KNOW?',
      shut: 'I’m having a little lie-down, dear.\nUntil you’re nicer, or I fall off.',
      sorry: ['I’m sorry. You’re a very fine green.', 'Oh, I’m not.\nBut say it again, dear.\nSLOWLY.'],
    },
    root_hair: {
      rude: ['Maybe nobody wants to talk to you.', 'Your opinion is important to us.\nPlease HOLD it.', 3],
      more: [['You’re a hair with a phone.', 'I AM the phone.'],
             ['Wrong number, obviously.', 'This call may be recorded for training purposes.\nYOURS.']],
      annoyed: 'All of our root hairs are busy.\nYou are number nine million in the queue.',
      shut: 'Beep.\nBeep.\nBeep.',
      sorry: ['I’m sorry. I’ll stay on the line.', 'Thank you for your patience.\nYou’re through to the root hair.\nHello.'],
    },
    baci: {
      rude: 'accuse',
      more: [['Nice isn’t doing much good.', 'Lads?\nLADS.\nThis one’s being HORRIBLE.']],
      annoyed: 'I had a whole answer ready.\nIt had a SONG in it.',
      shut: [['', 'Several million bacteria have turned their backs. It’s hard to tell which side that is.'], ['baci', 'Hmph.']],
      sorry: ['I’m sorry, Baci. It was a pleasure.', 'It WAS, wasn’t it?\nPleasure!\nNitrogen!\nBaci!'],
    },
  },

  carnations: {
    ines: {
      rude: 'accuse',
      more: [['Your neighbor makes some good points.', 'Then go and ask my neighbor’s FLOWERS.\nThey’re plastic.']],
      annoyed: 'I’ve got a room full of fists.\nDon’t tempt me to join in.',
      shut: [['', 'She has put a bucket between you.'], ['ines_florist', 'Shop’s SHUT.']],
      sorry: ['I’m sorry. I’m on your side, not your neighbor’s.', 'Say that again.\nLOUDER.\nToward the fence.'],
    },
    petula: {
      rude: 'reopen',
      more: [['It’s only a flower.', 'It was only my whole LIFE.'],
             ['Somebody’s being a bit dramatic.', [['', 'Everything shakes.'], ['petula', 'I am being EXACTLY as dramatic as I was GROWN to be.']]]],
      annoyed: 'I’ve LEFT.\nI don’t have to answer things.',
      shut: 'Petula isn’t here.\nThis is her COAT.',
      sorry: ['I’m sorry. You didn’t deserve that.', '...No.\nI didn’t.\nI shall put you down as a REFERENCE.'],
    },
    eileen: {
      rude: 'accuse',
      more: [['Can’t you just stop?', 'Can’t you just put that in WRITING?'],
             ['A light switch could do your job.', [['', 'She stands up. She has never stood up before.'], ['eileen', 'I TRAINED that light switch.']]]],
      annoyed: 'That’s not my department.\nIt IS my department.\nIt’s not YOURS.',
      shut: [['', 'There is a small sign on the desk. It says OUT TO LUNCH. She is sitting behind it.'], ['eileen', 'Can’t you READ?']],
      sorry: ['I’m sorry. I’ll put it in a memo.', 'Apology received.\nI’m filing it under “A.”\nIt’s the only one in there.'],
    },
    stan: {
      rude: ['Is standing all you do?', 'And I’ve never once SAT!', 2],
      more: [['A stick could do that.', 'I KNOW a stick.\nHe’s very good.'],
             ['You’re not even a very tall one.', [['', 'Stan stays perfectly upright. It takes him a moment.'], ['stan', 'I’m going to go and stand over here.\nIt’s the same place.']]]],
      annoyed: 'Still standing.\nI’m not sure I’m standing for THIS.',
      shut: 'I’ve got my back to you.\nI’m ROUND.\nYou’ll have to take my word for it.',
      sorry: ['I’m sorry, Stan. Nobody stands like you.', 'Oh!\nOh, that’s put the STARCH back in me.'],
    },
  },

  corn: {
    husk: {
      rude: 'loud',
      more: [['THEY’RE ONLY PLANTS!', [['', 'The whole field stops rustling.'], ['husk', '(whispering) You’ll have to go.\nI’ve got to LIVE here.']]]],
      annoyed: '(whispering) I’ve got nothing to say to you.\nAnd I’m saying it QUIETLY.',
      shut: [['', 'He holds up a small card. It says SHH.']],
      sorry: ['(whispering) I’m sorry.', '(whispering) They heard that.\nThey’re NODDING.\nGo on.'],
    },
    sue: {
      rude: 'forgot',
      more: [['Do you have a manager?', 'I have a STEM.\nGood luck.'],
             ['I’ve had faster sugar from a rock.', 'Rock candy is a DIFFERENT DEPARTMENT.\nGoodbye.']],
      annoyed: 'Your question has been noted.\nIt has been noted in PENCIL.',
      shut: 'You’ve reached sugar dispatch.\nWe are open to everybody.\nExcept YOU.',
      sorry: ['I’m sorry. Five stars.', 'FIVE?\nI’ve never had five.\nI’m having it framed.'],
    },
    rhizo: {
      rude: 'accuse',
      more: [['You could bring your own chair.', 'I am a FUNGUS.\nChairs come to ME.']],
      annoyed: 'I came a long way to be insulted.\nI could have had that at HOME.',
      shut: [['', 'The threads have folded themselves into a very small, very tight parcel.'], ['rhizo', 'No.']],
      sorry: ['I’m sorry. Please, have a seat.', 'There is no seat.\nBut you OFFERED.\nThat is manners.'],
    },
    nick: {
      rude: 'accuse',
      more: [['Guests go home, Nick.', 'Do they?\nNobody’s ever SAID.'],
             ['Have you tried getting a job?', 'I’m a GUEST.\nIt’s full time.\nNow, if you’ll excuse me, I’m being entertained.']],
      annoyed: 'And I was going to offer you some water.\nSome of HERS.',
      shut: 'Nobody’s home.\nIt isn’t my home.\nSo that’s TRUE.',
      sorry: ['I’m sorry. You’re a very good guest.', 'See, THAT’S hospitality!\nHave some sugar.\nIt isn’t mine.'],
    },
  },

  oak: {
    halloway: {
      rude: 'bare',
      more: [['Did anybody else enter?', 'They were all INVITED.\nI may have forgotten to post it.\nThis meeting is OVER.']],
      annoyed: 'I don’t discuss security with people who are rude about PAVING.',
      shut: [['', 'She writes your name on the empty clipboard and underlines it.'], ['halloway', 'You’re a SUSPECT now.']],
      sorry: ['I’m sorry, Director. It’s a very nice award.', 'It’s an EXCELLENT award.\nThe judges were in tears.\nI was the judges.'],
    },
    vayne: {
      rude: 'yellow',
      more: [['It’d bring out your eyes.', 'I haven’t GOT eyes, darling.\nI have ANGLES.\nOut.']],
      annoyed: 'No questions.\nNo photographs.\nWell.\nONE photograph.',
      shut: 'Vayne Glory is not receiving visitors.\nVayne Glory is in the VEIN.',
      sorry: ['I’m sorry. Green is your color.', 'It’s my ONLY color, darling.\nBut go on.\nKeep going.'],
    },
    clora: {
      rude: 'dropped',
      more: [['My grandmother catches better than you.', 'Has she got a GLOVE?\nThen it’s not a fair comparison, champ!'],
             ['Maybe it’s time to retire.', 'That’s strike THREE, champ.\nYou’re OUT!']],
      annoyed: 'That’s two strikes, champ.\nI’d watch the next one.',
      shut: 'You’re BENCHED, champ.\nGo and sit on something.',
      sorry: ['I’m sorry, coach.', 'Shake it off, champ.\nEverybody has a bad inning.\nYou’re back IN.'],
    },
    rusty: {
      rude: 'pushing',
      more: [['It says PULL on the other side.', [['', 'He goes around to look. He is gone for some time.'], ['rusty', 'It does NOT.\nOut.']]]],
      annoyed: 'I open locks.\nThat doesn’t mean I have to open UP.',
      shut: 'This conversation is LOCKED.\nI’d give it ten years.',
      sorry: ['I’m sorry. I’d be no good at this.', 'No, you wouldn’t.\nIt takes ten years just to be BAD at it.\nWhat do you want to know?'],
    },
  },

  moss: {
    halloway: {
      rude: 'dead',
      more: [['I’ve seen livelier carpet.', 'That carpet is BRAND NEW.\nIt hasn’t had TIME to be lively.\nGood day, Dr. {name}.']],
      annoyed: 'I’m saving my voice for the CUSTOMER.',
      shut: [['', 'She has put a velvet rope in front of herself.'], ['halloway', 'Customers ONLY.']],
      sorry: ['I’m sorry, Director. It’s a wonderful carpet.', 'It’s called “Oatmeal Thunder.”\nThank you for NOTICING.'],
    },
    len: {
      rude: ['Your banner’s crooked.', 'Is it the banner, or is it ME?', 1],
      more: [['You’ve spelled “customer” wrong.', 'I’ve only spelled HALF of it.'],
             ['Shall I take the ladder away?', 'Please don’t.\nI’d have to LIVE up here.\nI think I’d like to be alone now.']],
      annoyed: 'I’m concentrating.\nOn not crying on the PAINT.',
      shut: [['', 'He turns to face the wall. On a ladder, this takes some time.']],
      sorry: ['I’m sorry, Len. It’s a lovely banner.', 'I’m proudest of the W.\nDon’t tell the other letters.'],
    },
    lettuce: {
      rude: 'dead',
      more: [['You’d go nicely with some dressing.', 'We’re already DRESSED.\nIt’s velvet.'],
             ['Would it kill you to stand up straight?', [['lettuce', 'It MIGHT.'], ['turnip', '(from downstairs) We HEARD that.']]]],
      annoyed: 'We’re not cross.\nWe’re just going to curl up for a bit.\nAt YOU.',
      shut: 'We’re rolled up.\nIt’s nothing personal.\nIt’s a LITTLE personal.',
      sorry: ['I’m sorry. You look very well rested.', 'THANK you.\nTen years, and nobody’s noticed.'],
    },
    turnip: {
      rude: 'go',
      more: [['So you just sit there.', 'We HOLD there.'],
             ['You’ve got the charm of a doorstop.', 'We LIKE doorstops.\nThey stay where they’re put.\nUnlike SOME.']],
      annoyed: 'Hm.\n...\nHM.',
      shut: [['', 'A voice like a cupboard being closed.'], ['turnip', 'No.']],
      sorry: ['I’m sorry. You’ve held on very well.', 'Ten years.\nWe haven’t dropped a wall YET.'],
    },
    peas: {
      rude: 'speech',
      more: [['It wasn’t even a very good speech.', 'Oh.\nWe thought the middle was rather strong.\nWe ARE the middle.']],
      annoyed: 'We’re not annoyed, dear.\nWe’ve simply stopped passing things ON.',
      sorry: ['I’m sorry. It was a lovely speech.', 'There.\nThat wasn’t so hard.\nDo sit down again.'],
    },
  },
};
