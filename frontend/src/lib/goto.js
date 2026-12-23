// Scroll to a section, waiting for its (lazy) page to mount if need be
export function goTo(id, tries = 40) {
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  else if (tries > 0) setTimeout(() => goTo(id, tries - 1), 80);
}
