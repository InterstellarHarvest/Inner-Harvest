// Start from an empty profile and play through visible controls. Each row is
// one location, each word a source followed by a sequence of replies.
async () => {
  const routes = [
    ['gerald.leaves.lower gerald.lamp.window gerald.pot.labels',
     'root_cell.wrong.air root_sniffer.gap', 'leaf_cell.thirsty.water'],
    ['tomato.leaves.around ines.often.damp ines.dye ines.different.last_year',
     'stem_dye.left', 'pipe_stain.threads',
     'rhizo.stranger.climbed root_sniffer.gap', 'garda.why.shut'],
    ['beans.leaves.compare beans.corner.seedling eda.before.added eda.used.sanitizer eda.sampler',
     'old_leaf.pale.sent leaf_sampler.sap', 'root_hair.calling.answered root_hair.bump baci.from.worked root_swab.root',
     'bump_stain.middle'],
    ['carnations.one.rest carnations.corner.petals ines.different.how ines.crates.why room.dial.ask',
     'petula.resign.told petula.upset.good.still petal_tracer.flat petal_sniffer.ethylene',
     'eileen.switching.told.stopped eileen.memo.everyone nucleus_reader.row', 'stan.water.harm'],
    ['corn.leaves.normal corn.lantern.edges husk.patch.last_year.quick husk.dry.borrow husk.new.plow field_probe.deep',
     'sue.send.there.tag leaf_dye.pipe leaf_tag.sugar', 'rhizo.waiting.called.got_here.anyone root_dye.tip root_tag.spark',
     'nick.fungus.after join_tag.white'],
    ['oak.branch.tip oak.acorns.squirrel halloway.tried.nails halloway.sun.borrow plaza_probe.dirt',
     'vayne.green.location.rest leaf_sampler.cell', 'clora.job.with_what.glove chloro_light.floor',
     'rusty.opening.unlock.show rusty.always.sky.sour root_sampler.iron root_sampler.acid.ceiling'],
    ['case.behind.follow translator.inside.when halloway.which.done_up.roof halloway.moss.water halloway.plaza.under len.paint.dye len.gerald.finger len.downstairs.bucket',
     'lettuce.we.moss lettuce.why.back.little canopy_probe.fronds canopy_sniffer.shut.green canopy_dye.water',
     'turnip.job.what_to.bottom', 'peas.job.in_what peas.gerald.fourth network_dye.follow']
  ];
  const q = sel => [...document.querySelectorAll(sel)].find(e => !e.closest('.hidden, [inert]') && e.getClientRects().length && getComputedStyle(e).visibility === 'visible');
  const save = () => JSON.parse(localStorage.inner_harvest_save);
  const pause = () => new Promise(resolve => setTimeout(resolve, 5));
  async function until(selector) {
    const deadline = performance.now() + 30000;
    while (performance.now() < deadline) {
      await pause();
      if (q('#teach-got')) { q('#teach-got').click(); continue; }
      if (q('#dialogue-text') && document.querySelector('#dialogue-after').hidden) {
        q('#info-area').click(); continue;
      }
      if (q(selector)) return q(selector);
      if (!q('#action-area') && q('.dialogue-option')) {
        const options = [...document.querySelectorAll('.dialogue-option')].filter(e => !e.closest('[inert]'));
        (options.filter(e => !e.classList.contains('asked')).pop() || options.at(-1)).click();
      }
    }
    throw Error(selector + ' unavailable at ' + save().caseId + '/' + save().currentLocation + ' ' + document.body.innerText.slice(0, 500));
  }
  async function press(act, arg) {
    const el = await until('[data-act="' + act + '"]' + (arg == null ? '' : '[data-arg="' + arg + '"]'));
    el.dispatchEvent(new MouseEvent('click', {bubbles:true, detail:1}));
  }
  await press('start');
  for (const [i, route] of routes.entries()) {
    const c = IH_DATA.cases[i];
    for (const [j, line] of route.entries()) {
      const loc = c.locations[j];
      if (j === 1) await press('enter');
      else if (j > 1) {
        if (!loc.parent) {
          await until('#action-area');
          await press('map');
          await press('area', loc.id);
        }
        await press('location', loc.id);
      }
      if (j) await until('#game:has(#map-btn:not(.off)) #action-area');
      for (const path of line.split(' ')) {
        const [source, ...steps] = path.split('.');
        await press(loc.sources[source].tool ? 'tool' : 'source', source);
        for (const step of steps) await press('goto', step);
        await press('notes');
      }
      if (loc.id === 'pipe') {
        await press('location', 'stem');
        await until('#game:has(#map-btn:not(.off)) #action-area');
        await press('source', 'stem_cell');
        await press('goto', 'wall');
        await press('goto', 'late');
        await press('notes');
      }
      console.log('Visited', c.id, loc.id);
    }
    await until('#action-area');
    const missing = c.clues.filter(x => !save().caseState.cluesFound.includes(x.id));
    if (missing.length) throw Error('Missing ' + missing.map(x => x.id));
    await press('diagnose');
    for (const board of [c.chain, c.cure].filter(Boolean)) {
      for (const [index, slot] of board.slots.entries()) {
        await press('card', slot.accept[0]);
        await press('slot', index);
      }
      await press('submit');
    }
    await press('complete');
    if (c.ranksUp !== false) await press('next');
    if (i >= 5) {
      await until('[data-act="title"]');
      if (save().totalScore !== (i === 5 ? 970 : 1165)) throw Error('Wrong score ' + save().totalScore);
      if (i === 5) document.querySelector('[data-act=title]').click();
    }
  }
  return save().results.map(r => r.score);
}
