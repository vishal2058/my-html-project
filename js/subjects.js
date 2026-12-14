// Subjects shown to students. "key" must match the subject saved with each PDF.
const S = 'fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"';
export const ICONS = {
  atom: `<svg viewBox="0 0 24 24" ${S}><ellipse cx="12" cy="12" rx="10" ry="4"/><ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(60 12 12)"/><ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(120 12 12)"/><circle cx="12" cy="12" r="1.6" fill="currentColor"/></svg>`,
  flask: `<svg viewBox="0 0 24 24" ${S}><path d="M9 3h6M10 3v6L4.6 18.4A1.8 1.8 0 0 0 6.2 21h11.6a1.8 1.8 0 0 0 1.6-2.6L14 9V3"/><path d="M6.8 15h10.4"/><circle cx="10" cy="17.6" r=".9" fill="currentColor"/><circle cx="13.6" cy="18.4" r=".7" fill="currentColor"/></svg>`,
  book: `<svg viewBox="0 0 24 24" ${S}><path d="M2 5.5c3.3-1.2 6.7-1 10 1 3.3-2 6.7-2.2 10-1v13c-3.3-1.2-6.7-1-10 1-3.3-2-6.7-2.2-10-1z"/><path d="M12 6.5v13M5 9h4M5 12h4M15 9h4M15 12h4"/></svg>`,
  people: `<svg viewBox="0 0 24 24" ${S}><circle cx="12" cy="8" r="3"/><circle cx="5" cy="9.5" r="2.3"/><circle cx="19" cy="9.5" r="2.3"/><path d="M6.5 20a5.5 5.5 0 0 1 11 0"/><path d="M1.5 18.5a4 4 0 0 1 5.6-3.6M22.5 18.5a4 4 0 0 0-5.6-3.6"/></svg>`,
  files: `<svg viewBox="0 0 24 24" ${S}><path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5M9 13h6M9 17h4"/></svg>`
};
export const SUBJECTS = [
  { key: "math", name: "Mathematics", sub: "Algebra · Geometry", icon: ICONS.atom },
  { key: "science", name: "Science", sub: "Physics · Chemistry · Biology", icon: ICONS.flask },
  { key: "english", name: "English", sub: "Kumarbharati", icon: ICONS.book },
  { key: "marathi", name: "Marathi", sub: "Aksharbharati", glyph: "अ" },
  { key: "hindi", name: "Hindi", sub: "Lokbharati", glyph: "अ" },
  { key: "sst", name: "Social Science", sub: "History · Geography · Civics · Economics", icon: ICONS.people }
];
export function subjectInfo(key) {
  const s = SUBJECTS.find(x => x.key === key);
  if (s) return { ...s, cls: "s-" + s.key };
  const name = key ? key.charAt(0).toUpperCase() + key.slice(1) : "Other";
  return { key, name, sub: "Study material", icon: ICONS.files, cls: "s-other" };
}
export const esc = v => String(v ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
export const LOGO = `<svg viewBox="0 0 64 58" aria-hidden="true"><defs><linearGradient id="lg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff"/><stop offset=".55" stop-color="#bfe3ff"/><stop offset="1" stop-color="#1e9bff"/></linearGradient></defs><path d="M32 2 6 12.5 32 23l26-10.5z" fill="#fff"/><path d="M16 17v6c4.5 4 27.5 4 32 0v-6l-16 6.5z" fill="#dbe9ff"/><path d="M54 13.5v10" stroke="#ffd60a" stroke-width="2.4" stroke-linecap="round"/><path d="M4 56 14 26l18 19 18-19 10 30H48.5l-4.6-14.5L32 54 20.1 41.5 15.5 56z" fill="url(#lg)"/></svg>`;
