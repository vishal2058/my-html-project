// Subjects and classes. A PDF's "subject" is one of these keys (or any custom key the admin types).
const S = 'fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"';
export const ICONS = {
  atom: `<svg viewBox="0 0 24 24" ${S}><ellipse cx="12" cy="12" rx="10" ry="4"/><ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(60 12 12)"/><ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(120 12 12)"/><circle cx="12" cy="12" r="1.6" fill="currentColor"/></svg>`,
  flask: `<svg viewBox="0 0 24 24" ${S}><path d="M9 3h6M10 3v6L4.6 18.4A1.8 1.8 0 0 0 6.2 21h11.6a1.8 1.8 0 0 0 1.6-2.6L14 9V3"/><path d="M6.8 15h10.4"/><circle cx="10" cy="17.6" r=".9" fill="currentColor"/><circle cx="13.6" cy="18.4" r=".7" fill="currentColor"/></svg>`,
  book: `<svg viewBox="0 0 24 24" ${S}><path d="M2 5.5c3.3-1.2 6.7-1 10 1 3.3-2 6.7-2.2 10-1v13c-3.3-1.2-6.7-1-10 1-3.3-2-6.7-2.2-10-1z"/><path d="M12 6.5v13M5 9h4M5 12h4M15 9h4M15 12h4"/></svg>`,
  people: `<svg viewBox="0 0 24 24" ${S}><circle cx="12" cy="8" r="3"/><circle cx="5" cy="9.5" r="2.3"/><circle cx="19" cy="9.5" r="2.3"/><path d="M6.5 20a5.5 5.5 0 0 1 11 0"/><path d="M1.5 18.5a4 4 0 0 1 5.6-3.6M22.5 18.5a4 4 0 0 0-5.6-3.6"/></svg>`,
  files: `<svg viewBox="0 0 24 24" ${S}><path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5M9 13h6M9 17h4"/></svg>`,
  bolt: `<svg viewBox="0 0 24 24" ${S}><path d="M13 2 4 14h7l-1 8 9-12h-7z"/></svg>`,
  leaf: `<svg viewBox="0 0 24 24" ${S}><path d="M5 19c0-9 6-14 15-15-1 9-6 15-15 15z"/><path d="M5 19 13 11"/></svg>`,
  globe: `<svg viewBox="0 0 24 24" ${S}><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3.5 3 14.5 0 18M12 3c-3 3.5-3 14.5 0 18"/></svg>`,
  scroll: `<svg viewBox="0 0 24 24" ${S}><path d="M7 4h11a2 2 0 0 1 2 2v1h-4M7 4a2 2 0 0 0-2 2v12a2 2 0 0 1-2-2v-1h2M7 4a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h10a2 2 0 0 0 2-2V7"/><path d="M11 9h5M11 13h5"/></svg>`,
  coin: `<svg viewBox="0 0 24 24" ${S}><circle cx="12" cy="12" r="9"/><path d="M9 8h6M9 11h6M11 8c3 0 3 6 0 6H9l5 4"/></svg>`,
  chart: `<svg viewBox="0 0 24 24" ${S}><path d="M3 21h18M6 17V10M11 17V5M16 17v-8M21 17v-4"/></svg>`,
  code: `<svg viewBox="0 0 24 24" ${S}><path d="m8 7-5 5 5 5M16 7l5 5-5 5M14 4l-4 16"/></svg>`
};
const sub = (key, name, c, c2, icon, more = "", glyph = "") => ({ key, name, c, c2, icon, sub: more, glyph });
// Shown for Class 10 always (matches the banner)
export const SUBJECTS = [
  sub("math", "Mathematics", "#8b5cf6", "#4c1d95", ICONS.atom, "Algebra · Geometry"),
  sub("science", "Science", "#ff8a1f", "#9a3412", ICONS.flask, "Physics · Chemistry · Biology"),
  sub("english", "English", "#2f8bff", "#1e3a8a", ICONS.book, "Kumarbharati"),
  sub("marathi", "Marathi", "#22d36b", "#14532d", "", "Aksharbharati", "अ"),
  sub("hindi", "Hindi", "#e040fb", "#701a75", "", "Lokbharati", "अ"),
  sub("sst", "Social Science", "#ffb020", "#78350f", ICONS.people, "History · Geography · Civics · Economics")
];
// Extra subjects the admin can pick for other classes
export const MORE_SUBJECTS = [
  sub("physics", "Physics", "#22c3ee", "#155e75", ICONS.bolt),
  sub("chemistry", "Chemistry", "#f43f5e", "#881337", ICONS.flask),
  sub("biology", "Biology", "#4ade80", "#166534", ICONS.leaf),
  sub("evs", "EVS", "#84cc16", "#365314", ICONS.leaf, "Environmental Studies"),
  sub("history", "History", "#f59e0b", "#78350f", ICONS.scroll),
  sub("geography", "Geography", "#14b8a6", "#134e4a", ICONS.globe),
  sub("economics", "Economics", "#eab308", "#713f12", ICONS.chart),
  sub("accountancy", "Accountancy", "#6366f1", "#312e81", ICONS.coin, "Book-keeping & Accountancy"),
  sub("commerce", "Commerce", "#0ea5e9", "#0c4a6e", ICONS.chart, "OC · SP"),
  sub("computer", "Computer Science", "#a855f7", "#581c87", ICONS.code, "IT · Computer"),
  sub("sanskrit", "Sanskrit", "#fb923c", "#7c2d12", "", "", "ॐ"),
  sub("languages", "Languages", "#38bdf8", "#0c4a6e", ICONS.book)
];
const ALL = [...SUBJECTS, ...MORE_SUBJECTS];
export const ALL_SUBJECTS = ALL;
export const CLASSES = ["1", "2", "3", "4", "5", "6", "7", "8", "9", "10", "11", "12"];
export const className = c => /^\d+$/.test(c) ? "Class " + c : c;

export function subjectInfo(key) {
  const s = ALL.find(x => x.key === key) ||
    sub(key, key ? key.replace(/[-_]+/g, " ").replace(/\b\w/g, m => m.toUpperCase()) : "Other", "#38bdf8", "#0c4a6e", ICONS.files, "Study material");
  return { ...s, sub: s.sub || "Study material", st: `--c:${s.c};--c2:${s.c2}` };
}
export const slug = t => String(t).toLowerCase().trim().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
export const esc = v => String(v ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
