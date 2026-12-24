// Spells typed and effects fired before Extras has loaded are kept here and
// played back once it is ready.
let queue = [];
const onKey = (e) => {
  if (!/^(INPUT|TEXTAREA)$/.test(e.target?.tagName) && !e.ctrlKey && !e.metaKey && !e.altKey) queue.push(new KeyboardEvent('keydown', { key: e.key, code: e.code }));
};
const onFx = (e) => queue.push(new CustomEvent('af-fx', { detail: e.detail }));

window.addEventListener('keydown', onKey);
window.addEventListener('af-fx', onFx);

export function replayEarly() {
  window.removeEventListener('keydown', onKey);
  window.removeEventListener('af-fx', onFx);
  const events = queue;
  queue = [];
  events.forEach((e) => window.dispatchEvent(e));
}
