const LOCALE = { cs: 'cs-CZ', en: 'en-GB', ru: 'ru-RU', es: 'es-ES' };

export function formatDate(iso, lang) {
  const d = new Date(`${iso.slice(0, 10)}T12:00:00`);
  return Number.isNaN(d.getTime()) ? iso : d.toLocaleDateString(LOCALE[lang] || LOCALE.cs, { day: 'numeric', month: 'long', year: 'numeric' });
}
