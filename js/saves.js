// Browser storage for one game slot. Compare the exact snapshot, including legacy
// saves without revisions, before every write. Never adopt a different tab's
// snapshot as our own baseline until it has actually been loaded.
// `refresh` handles another tab's save without a conflict, and says whether it did:
// on the title screen there is nothing to lose, so the newer save is simply loaded.
window.IH_SAVES = function (key, decode, warn, refresh) {
  const backup = key + '_backup';
  let baseline, blocked = false, recovered = false, pendingBest = 0;
  const unavailable = 'Saving unavailable. Keep this tab open. The next save will retry.';
  function conflict() {
    blocked = true;
    warn('Save changed in another tab. Saving paused here. Reload to use the latest save.');
  }
  function read(raw) {
    try { return raw && decode(JSON.parse(raw)); } catch (_) { return null; }
  }
  function load() {
    try {
      baseline = localStorage.getItem(key);
      const current = read(baseline);
      recovered = !!baseline && !current;
      if (!recovered) return current;
      const previous = read(localStorage.getItem(backup));
      warn(previous ? 'Save damaged. Recovered the previous save.' : 'Save unreadable. Begin will start a new game.');
      return previous;
    } catch (_) { warn(unavailable); return null; }
  }
  function changed(e) {
    if ((e.key === key || e.key === null) && baseline !== undefined) {
      try { if (localStorage.getItem(key) !== baseline && !refresh()) conflict(); }
      catch (_) { warn(unavailable); }
    }
  }
  window.addEventListener('storage', changed);
  function best() {
    try { return Math.max(pendingBest, parseInt(localStorage.getItem(key.replace(/_save$/, '_best')), 10) || 0); }
    catch (_) { warn(unavailable); return pendingBest; }
  }
  function record(score) {
    pendingBest = Math.max(score, pendingBest);
    try {
      const bestKey = key.replace(/_save$/, '_best');
      if (pendingBest > (parseInt(localStorage.getItem(bestKey), 10) || 0)) localStorage.setItem(bestKey, pendingBest);
      pendingBest = 0;
    } catch (_) { warn(unavailable); }
  }
  function save(state) {
    if (blocked) return;
    try {
      const current = localStorage.getItem(key);
      if (current !== (baseline ?? null)) return conflict();
      const raw = JSON.stringify({ ...state, version: 1, revision: (state.revision || 0) + 1 });
      if (current && !recovered) {
        try { localStorage.setItem(backup, current); } catch (_) { /* prioritize the primary save */ }
      }
      if (localStorage.getItem(key) !== current) return conflict();
      localStorage.setItem(key, raw);
      baseline = raw;
      state.revision = (state.revision || 0) + 1;
      recovered = false;
      warn('');
      if (pendingBest) record(pendingBest);
    } catch (_) { warn(unavailable); }
  }
  return { load, save, best, record, close: () => window.removeEventListener('storage', changed) };
};
