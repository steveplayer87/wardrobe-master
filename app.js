/* =========================================================
   Wardrobe Master — app.js
   Vanilla JS, no build step. State persists to localStorage.
   SEED_ITEMS comes from seed-items.js (loaded before this file).
   ========================================================= */

/* ---------------------------- Icons ---------------------------- */
const ICONS = {
  home: `<svg viewBox="0 0 24 24" fill="none"><path d="M4 11.5 12 4l8 7.5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/><path d="M6 10v9a1 1 0 0 0 1 1h3v-5h4v5h3a1 1 0 0 0 1-1v-9" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/></svg>`,
  history: `<svg viewBox="0 0 24 24" fill="none"><rect x="4" y="5.5" width="16" height="14.5" rx="3" stroke="currentColor" stroke-width="1.8"/><path d="M4 9.5h16" stroke="currentColor" stroke-width="1.8"/><path d="M8 3.5v3M16 3.5v3" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>`,
  jump: `<svg viewBox="0 0 24 24" fill="none"><rect x="4" y="5.5" width="16" height="14.5" rx="3" stroke="currentColor" stroke-width="1.8"/><path d="M4 9.5h16" stroke="currentColor" stroke-width="1.8"/><path d="M8 3.5v3M16 3.5v3" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/><path d="M9.5 15.5 12 13l2.5 2.5" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
  wardrobe: `<svg viewBox="0 0 24 24" fill="none"><rect x="4.5" y="3.5" width="15" height="17" rx="2" stroke="currentColor" stroke-width="1.8"/><path d="M12 3.5v17" stroke="currentColor" stroke-width="1.8"/><path d="M9.3 12v1.3M14.7 12v1.3" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>`,
  inspire: `<svg viewBox="0 0 24 24" fill="none"><path d="M12 3.5a5.5 5.5 0 0 1 3.2 10c-.6.4-1 1.1-1 1.9v.6H9.8v-.6c0-.8-.4-1.5-1-1.9a5.5 5.5 0 0 1 3.2-10Z" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/><path d="M9.8 19h4.4M10.3 21h3.4" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>`,
  more: `<svg viewBox="0 0 24 24" fill="none"><circle cx="5" cy="12" r="1.8" fill="currentColor"/><circle cx="12" cy="12" r="1.8" fill="currentColor"/><circle cx="19" cy="12" r="1.8" fill="currentColor"/></svg>`,
  plus: `<svg viewBox="0 0 24 24" fill="none"><path d="M12 5v14M5 12h14" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"/></svg>`,
  share: `<svg viewBox="0 0 24 24" fill="none"><path d="M12 15V4M8 8l4-4 4 4" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/><path d="M5 12v6.5A1.5 1.5 0 0 0 6.5 20h11a1.5 1.5 0 0 0 1.5-1.5V12" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/></svg>`,
  trash: `<svg viewBox="0 0 24 24" fill="none"><path d="M5 7h14M10 4h4l1 3H9l1-3ZM8 10v7M12 10v7M16 10v7" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/><path d="M6.5 7 7.2 19a1.5 1.5 0 0 0 1.5 1.4h6.6a1.5 1.5 0 0 0 1.5-1.4L17.5 7" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/></svg>`,
  washBoost: `<svg viewBox="0 0 24 24" fill="none"><path d="M12 3.5c1.5 2.2 3.8 4.6 3.8 7.4A3.8 3.8 0 1 1 8.2 11c0-2.8 2.3-5.2 3.8-7.5Z" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/><path d="m18.5 3.5.6 1.5 1.5.6-1.5.6-.6 1.5-.6-1.5-1.5-.6 1.5-.6.6-1.5ZM19.5 11l.4 1 .9.4-.9.4-.4 1-.4-1-.9-.4.9-.4.4-1Z" stroke="currentColor" stroke-width="1.2" stroke-linejoin="round"/></svg>`,
  filter: `<svg viewBox="0 0 24 24" fill="none"><path d="M4 6h16M4 12h16M4 18h16" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/><circle cx="9" cy="6" r="2" fill="var(--color-surface)" stroke="currentColor" stroke-width="1.6"/><circle cx="16" cy="12" r="2" fill="var(--color-surface)" stroke="currentColor" stroke-width="1.6"/><circle cx="10" cy="18" r="2" fill="var(--color-surface)" stroke="currentColor" stroke-width="1.6"/></svg>`,
  search: `<svg viewBox="0 0 24 24" fill="none"><circle cx="10.5" cy="10.5" r="6.5" stroke="currentColor" stroke-width="1.7"/><path d="M19 19 15.2 15.2" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/></svg>`,
  top: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M20.38 3.46 16 2a4 4 0 0 1-8 0L3.62 3.46a2 2 0 0 0-1.34 2.23l.58 3.47a1 1 0 0 0 .99.84H6v10c0 1.1.9 2 2 2h8a2 2 0 0 0 2-2V10h2.15a1 1 0 0 0 .99-.84l.58-3.47a2 2 0 0 0-1.34-2.23z"/></svg>`,
  inner: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M7 3 4 8v12a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8l-3-5H7z"/><path d="M9 3v4a3 3 0 0 0 6 0V3"/></svg>`,
  thermal: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M20.38 3.46 16 2a4 4 0 0 1-8 0L3.62 3.46a2 2 0 0 0-1.34 2.23l.58 3.47a1 1 0 0 0 .99.84H6v10c0 1.1.9 2 2 2h8a2 2 0 0 0 2-2V10h2.15a1 1 0 0 0 .99-.84l.58-3.47a2 2 0 0 0-1.34-2.23z"/><path d="M12 11v6M9.5 13.5l5 0"/></svg>`,
  bottom: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M6 3.5h12l1 6.5-1.8 11a1 1 0 0 1-1 .8h-2a1 1 0 0 1-1-.8L12 12l-1.2 9a1 1 0 0 1-1 .8H7.8a1 1 0 0 1-1-.8L5 10l1-6.5Z"/><path d="M6 7.5h12"/></svg>`,
  outer: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M20.4 4.5 16 3a4 4 0 0 0-8 0L3.6 4.5A2 2 0 0 0 2 6.5V10c0 .6.4 1 1 1h2v9a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-9h2c.6 0 1-.4 1-1V6.5a2 2 0 0 0-1.6-2z"/><path d="M12 7v15"/><path d="M8 3v4.5l4 2.5 4-2.5V3"/></svg>`,
  shoes: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3.5 16.5v-3.8c0-.7.5-1.3 1.2-1.4 1.6-.3 3-.2 4.3-2.5.4-.7 1.3-.9 1.9-.3 1.4 1.4 3.4 2.5 6.4 3 1.9.3 3.2 1.6 3.2 3.3v1.7a1.5 1.5 0 0 1-1.5 1.5H5a1.5 1.5 0 0 1-1.5-1.5Z"/><path d="M3.5 15.5h17"/><path d="M11.5 10.5l1.2-1.2M13.8 11.7l1-1.3"/></svg>`,
  hat: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M5.5 14c0-4.5 2.8-8 6.5-8s6.5 3.5 6.5 8"/><path d="M12 6v5.8"/><path d="M3 15.2c2.8-2 6-2.7 9-2.7s6.2.7 9 2.7c.4.3.2.9-.3 1.2-2.4 1.3-5.4 2.1-8.7 2.1s-6.3-.8-8.7-2.1c-.5-.3-.7-.9-.3-1.2Z"/><circle cx="12" cy="5.5" r="0.8" fill="currentColor"/></svg>`,
  accessory: `<svg viewBox="0 0 24 24" fill="none"><circle cx="12" cy="8" r="4" stroke="currentColor" stroke-width="1.6"/><path d="M12 12v8.5M9.5 20.5h5" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>`,
  pajamaTop: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 7l8-3 8 3v4a2 2 0 0 1-2 2h-1v7H7v-7H6a2 2 0 0 1-2-2V7z"/><path d="M12 4v16"/><path d="M9 10h6"/></svg>`,
  pajamaBottom: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M6 3h12l1 7-2 11h-3l-2-8-2 8H7L5 10l1-7z"/><path d="M6 7h12"/></svg>`,
  custom: `<svg viewBox="0 0 24 24" fill="none"><path d="M11 3.5H6a2.5 2.5 0 0 0-2.5 2.5v5c0 .6.2 1.1.6 1.5l8 8a2 2 0 0 0 2.8 0l5-5a2 2 0 0 0 0-2.8l-8-8c-.4-.4-.9-.6-1.5-.6Z" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/><circle cx="8" cy="8" r="1.3" fill="currentColor"/></svg>`,
  retired: `<svg viewBox="0 0 24 24" fill="none"><rect x="4" y="7" width="16" height="13" rx="2" stroke="currentColor" stroke-width="1.6"/><path d="M4 7l2.5-3.5h11L20 7" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/><path d="M9.5 11.5h5" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>`,
  rack: `<svg viewBox="0 0 24 24" fill="none"><path d="M4 20h16" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/><path d="M12 4.5a1.6 1.6 0 1 1 1.3 2.5L12 8.2 4 13.5" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/><path d="M12 8.2l8 5.3" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>`,
  basket: `<svg viewBox="0 0 24 24" fill="none"><path d="M4.5 10h15l-1.4 8.4a1.5 1.5 0 0 1-1.5 1.3H7.4a1.5 1.5 0 0 1-1.5-1.3L4.5 10Z" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/><path d="M3.5 10h17M8 10 9.5 5M16 10 14.5 5M12 13v5" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>`,
  camera: `<svg viewBox="0 0 24 24" fill="none"><path d="M4 8.5A1.5 1.5 0 0 1 5.5 7h2l1-2h7l1 2h2A1.5 1.5 0 0 1 20 8.5v9A1.5 1.5 0 0 1 18.5 19h-13A1.5 1.5 0 0 1 4 17.5v-9Z" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/><circle cx="12" cy="12.5" r="3.2" stroke="currentColor" stroke-width="1.6"/></svg>`,
  download: `<svg viewBox="0 0 24 24" fill="none"><path d="M12 15V3" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/><path d="m7 10 5 5 5-5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
  undo: `<svg viewBox="0 0 24 24" fill="none"><path d="M9 7 4 12l5 5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/><path d="M5 12h8a6 6 0 0 1 6 6" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>`,
  redo: `<svg viewBox="0 0 24 24" fill="none"><path d="m15 7 5 5-5 5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/><path d="M19 12h-8a6 6 0 0 0-6 6" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>`,
  shopping: `<svg viewBox="0 0 24 24" fill="none"><path d="M6 8.5h12l1 11H5l1-11Z" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/><path d="M9 9V6.5a3 3 0 0 1 6 0V9" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>`,
  link: `<svg viewBox="0 0 24 24" fill="none"><path d="M10 13.5a4 4 0 0 0 5.7.1l2.1-2.1a4 4 0 0 0-5.7-5.7l-1.2 1.2" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/><path d="M14 10.5a4 4 0 0 0-5.7-.1l-2.1 2.1a4 4 0 0 0 5.7 5.7l1.2-1.2" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>`,
  edit: `<svg viewBox="0 0 24 24" fill="none"><path d="M14.5 4.5 19.5 9.5 8.5 20.5H3.5v-5Z" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/></svg>`,
  close: `<svg viewBox="0 0 24 24" fill="none"><path d="m6 6 12 12M18 6 6 18" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>`,
  towel: `<svg viewBox="0 0 24 24" fill="none"><path d="M6 3.5h12a1 1 0 0 1 1 1V17H5V4.5a1 1 0 0 1 1-1Z" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/><path d="M7 17v3M11 17v3.5M13 17v3M17 17v3" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>`,
  sheets: `<svg viewBox="0 0 24 24" fill="none"><rect x="3" y="7.5" width="18" height="11" rx="3" stroke="currentColor" stroke-width="1.6"/><path d="M3 12.5h18" stroke="currentColor" stroke-width="1.4"/><path d="M7.5 7.5V6a1 1 0 0 1 1-1h7a1 1 0 0 1 1 1v1.5" stroke="currentColor" stroke-width="1.4"/></svg>`,
  toothbrush: `<svg viewBox="0 0 24 24" fill="none"><rect x="10.5" y="9" width="3" height="12" rx="1.5" stroke="currentColor" stroke-width="1.6"/><rect x="9" y="4" width="6" height="6" rx="2" stroke="currentColor" stroke-width="1.6"/><path d="M10 4V2M12 4V1.5M14 4V2" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/></svg>`,
  razor: `<svg viewBox="0 0 24 24" fill="none"><rect x="5" y="4" width="14" height="5" rx="1.5" stroke="currentColor" stroke-width="1.6"/><path d="M8 6.5h8" stroke="currentColor" stroke-width="1.2"/><path d="M12 9v11" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/><path d="M8.5 20h7" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>`,
  scissors: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="6" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><line x1="20" y1="4" x2="8.12" y2="15.88"/><line x1="14.47" y1="14.48" x2="20" y2="20"/><line x1="8.12" y1="8.12" x2="12" y2="12"/></svg>`,
  wind: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M17.7 7.7a2.5 2.5 0 1 1 1.8 4.3H2"/><path d="M9.6 4.6A2 2 0 1 1 11 8H2"/><path d="M12.6 19.4A2 2 0 1 0 14 16H2"/></svg>`,
  sparkles: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z"/><path d="M5 3v4M19 17v4M3 5h4M17 19h4"/></svg>`,
  layers: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/></svg>`,
  flip: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="m16 3 4 4-4 4"/><path d="M20 7H4"/><path d="m8 21-4-4 4-4"/><path d="M4 17h16"/></svg>`,
  wand: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="m15 4-2 4 4-2Z"/><path d="m20 9-4 2 2 4Z"/><path d="M17.8 11.8 3 21"/><path d="m7 4 1 2 2 1-2 1-1 2-1-2-2-1 2-1Z"/></svg>`,
  palette: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="13.5" cy="6.5" r=".5" fill="currentColor"/><circle cx="17.5" cy="10.5" r=".5" fill="currentColor"/><circle cx="8.5" cy="7.5" r=".5" fill="currentColor"/><circle cx="6.5" cy="12.5" r=".5" fill="currentColor"/><path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2z"/></svg>`,
  sandbox: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="m15 4-2 4 4-2Z"/><path d="m20 9-4 2 2 4Z"/><path d="M17.8 11.8 3 21"/><circle cx="7" cy="7" r="2.5"/><rect x="13.5" y="13.5" width="7" height="7" rx="1.5"/></svg>`,
  invert: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="m7 10 5-6 5 6"/><path d="M12 4v16"/><path d="m17 14-5 6-5-6"/></svg>`,
  copy: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>`,
  trash: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/></svg>`,
  back: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="m15 18-6-6 6-6"/></svg>`,
  cloud: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z"/></svg>`,
  mapPin: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>`,
  sun: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/></svg>`,
  moon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg>`,
  rain: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242"/><path d="M16 14v6M8 14v6M12 16v6"/></svg>`,
  heavyRain: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242"/><path d="m9.2 22 3-7M9 13l-3 7M17 13l-3 7"/></svg>`,
  cloudSun: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2v2M4.93 4.93l1.41 1.41M20 12h2M19.07 4.93l-1.41 1.41M15.947 12.65a4 4 0 0 0-5.925-4.128"/><path d="M13 22H7a5 5 0 1 1 4.9-6H13a3 3 0 0 1 0 6Z"/></svg>`,
  cloudRain: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242"/><path d="M16 14v6M8 14v6M12 16v6"/></svg>`,
  cloudLightning: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M6 16.326A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 .5 8.973"/><path d="m13 12-3 5h4l-3 5"/></svg>`,
  refresh: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"/><path d="M21 3v5h-5"/><path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"/><path d="M8 16H3v5"/></svg>`,
  check: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>`,
  chevronRight: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m9 18 6-6-6-6"/></svg>`,
};
const FIGURE_ICONS = {
  hat: `<svg viewBox="0 0 50 48" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M11.5 29c0-9.5 5.8-17 13.5-17s13.5 7.5 13.5 17" fill="currentColor" fill-opacity=".12"/><path d="M25 12v12.5" opacity=".7"/><path d="M5.5 31c6.2-4.2 13-5.6 19.5-5.6s13.3 1.4 19.5 5.6c.8.6.4 1.9-.6 2.5-5.2 2.9-11.6 4.5-18.9 4.5S11.3 36.4 6.1 33.5c-1-.6-1.4-1.9-.6-2.5Z" fill="currentColor" fill-opacity=".16"/><circle cx="25" cy="11.2" r="1.6" fill="currentColor" fill-opacity=".75"/></svg>`,
  top: `<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M17.5 6 8.5 9.8 3 19.2l7 3.6 2-3.3V41.5h24V19.5l2 3.3 7-3.6-5.5-9.4L30.5 6c-1.2 3-3.6 4.6-6.5 4.6S18.7 9 17.5 6Z" fill="currentColor" fill-opacity=".12"/><path d="M17.5 6c1 4.4 3.4 6.8 6.5 6.8S29.5 10.4 30.5 6" opacity=".75"/><path d="M12 37h24M10 22.8l2-3.3M38 22.8l-2-3.3" opacity=".6"/></svg>`,
  bottom: `<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M12.5 5h23l3 37.5h-11L24 18.5l-3.5 24h-11Z" fill="currentColor" fill-opacity=".12"/><path d="M12.9 10.5h22.2M24 10.5v8" opacity=".75"/><path d="M15.5 14.5c1.6 0 3 .6 4 1.6M32.5 14.5c-1.6 0-3 .6-4 1.6" opacity=".6"/><circle cx="24" cy="12.6" r=".9" fill="currentColor" stroke="none" opacity=".7"/></svg>`,
  shoes: `<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M6.5 33.5v-8.2c0-1.5 1.1-2.8 2.6-3 3.4-.6 6.4-.4 9.2-5.4.8-1.5 2.7-1.9 4-.6 3 3 7.3 5.4 13.8 6.4 4.1.7 6.9 3.4 6.9 7.1v3.7a3.2 3.2 0 0 1-3.2 3.2H9.7a3.2 3.2 0 0 1-3.2-3.2Z" fill="currentColor" fill-opacity=".13"/><path d="M6.5 31.2h36.5" opacity=".75"/><path d="M23.5 20.5l2.4-2.4M28.2 23.2l2.1-2.6M13 24.5c1.4 1.8 3.2 3.2 5.4 4" opacity=".65"/></svg>`
};
function applyStaticIcons() {
  document.querySelectorAll('[data-icon]').forEach(el => {
    const name = el.getAttribute('data-icon');
    const figIcon = el.closest && el.closest('#figureBoard, #simFigureBoard') ? FIGURE_ICONS[name] : null;
    if (figIcon) el.innerHTML = figIcon;
    else if (ICONS[name]) el.innerHTML = ICONS[name];
  });
  document.querySelectorAll('.modal-close, .modal-close-btn').forEach(el => {
    if (!el.querySelector('svg') || el.textContent.trim() === '✕') {
      el.innerHTML = ICONS.close;
    }
  });
}

/* ---------------------------- Constants ---------------------------- */
const STORAGE_KEY = 'wardrobeAppState_v2';
const COLOR_FAMILIES = [
  { id: 'black', name: '黑色', hex: '#222222' },
  { id: 'white', name: '白色', hex: '#FFFFFF' },
  { id: 'gray', name: '灰色', hex: '#9E9E9E' },
  { id: 'blue', name: '藍色', hex: '#2563EB' },
  { id: 'green', name: '綠色', hex: '#16A34A' },
  { id: 'yellow', name: '黃色', hex: '#EAB308' },
  { id: 'red', name: '紅色', hex: '#DC2626' },
  { id: 'pink', name: '粉色', hex: '#EC4899' },
  { id: 'purple', name: '紫色', hex: '#9333EA' },
  { id: 'orange', name: '橘色', hex: '#EA580C' },
  { id: 'brown', name: '棕色', hex: '#78350F' },
  { id: 'beige', name: '米/杏色', hex: '#F5EBE0' },
  { id: 'multicolor', name: '多色', hex: 'linear-gradient(135deg, #FF595E 0%, #FFCA3A 33%, #8AC926 66%, #1982C4 100%)' },
];

const TEN_COLORS = [
  { name: '黑', hex: '#26262A' },
  { name: '白', hex: '#F4F1EA' },
  { name: '灰', hex: '#9A9DA1' },
  { name: '藏青', hex: '#2F3B58' },
  { name: '藍', hex: '#3F6CB0' },
  { name: '灰牛仔', hex: '#6E8197' },
  { name: '米', hex: '#D8CBB4' },
  { name: '棕', hex: '#6B4A35' },
  { name: '綠', hex: '#4F7F5F' },
  { name: '紅', hex: '#B3392F' },
  { name: '粉紅', hex: '#E7B0B8' },
  { name: '黃', hex: '#E0B84F' },
  { name: '橘', hex: '#D9783B' },
  { name: '紫', hex: '#7A5C9A' },
  { name: '多色', hex: 'linear-gradient(135deg, #FF595E 0%, #FFCA3A 33%, #8AC926 66%, #1982C4 100%)' }
];

function getColorHexByName(name) {
  if (!name) return '';
  const match = TEN_COLORS.find(c => c.name === name || c.name === name.replace(/色$/, ''));
  if (match) return match.hex;
  const legacy = COMMON_COLOR_PRESETS.find(c => c.name === name || c.name.includes(name));
  return legacy ? legacy.hex : '';
}

const COMMON_COLOR_PRESETS = [
  { name: '黑色', hex: '#1C1C1E', family: '黑色' },
  { name: '白色', hex: '#FFFFFF', family: '白色' },
  { name: '深灰', hex: '#4B5563', family: '灰色' },
  { name: '淺灰', hex: '#D1D5DB', family: '灰色' },
  { name: '深藍', hex: '#1E3A8A', family: '藍色' },
  { name: '淺藍', hex: '#60A5FA', family: '藍色' },
  { name: '軍綠', hex: '#3F6212', family: '綠色' },
  { name: '淺綠', hex: '#86EFAC', family: '綠色' },
  { name: '深紅', hex: '#991B1B', family: '紅色' },
  { name: '紅色', hex: '#EF4444', family: '紅色' },
  { name: '粉紅', hex: '#F472B6', family: '粉色' },
  { name: '黃色', hex: '#FACC15', family: '黃色' },
  { name: '橘色', hex: '#FB923C', family: '橘色' },
  { name: '紫色', hex: '#A855F7', family: '紫色' },
  { name: '卡其/棕', hex: '#A16207', family: '棕色' },
  { name: '米杏', hex: '#F5EBE0', family: '米/杏色' },
];

function hexToHsl(hex) {
  let c = hex.replace('#', '');
  if (c.length === 3) c = c.split('').map(x => x + x).join('');
  const num = parseInt(c, 16);
  const r = (num >> 16) / 255;
  const g = ((num >> 8) & 255) / 255;
  const b = (num & 255) / 255;
  const max = Math.max(r, g, b), min = Math.min(r, g, b);
  let h, s, l = (max + min) / 2;
  if (max === min) {
    h = s = 0;
  } else {
    const d = max - min;
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
    switch (max) {
      case r: h = (g - b) / d + (g < b ? 6 : 0); break;
      case g: h = (b - r) / d + 2; break;
      case b: h = (r - g) / d + 4; break;
    }
    h *= 60;
  }
  return { h, s: s * 100, l: l * 100 };
}

function rgbToHex(col) {
  if (!col) return '';
  if (col.startsWith('#')) return col.toLowerCase();
  const match = col.match(/^rgba?\((\d+),\s*(\d+),\s*(\d+)/);
  if (!match) return col.toLowerCase();
  const r = Number(match[1]).toString(16).padStart(2, '0');
  const g = Number(match[2]).toString(16).padStart(2, '0');
  const b = Number(match[3]).toString(16).padStart(2, '0');
  return `#${r}${g}${b}`.toLowerCase();
}

function classifyColorFamily(hex) {
  if (!hex || typeof hex !== 'string') return '其他';
  const clean = hex.trim().toLowerCase();
  const match = COMMON_COLOR_PRESETS.find(p => p.hex.toLowerCase() === clean);
  if (match) return match.family;
  try {
    const { h, s, l } = hexToHsl(clean);
    if (l >= 90 && s <= 40) return '白色';
    if (l <= 18 || (l <= 26 && s <= 22)) return '黑色';
    if (l >= 88 && s <= 30) return '白色';
    if (s <= 12) return '灰色';
    if (h >= 25 && h <= 50 && s >= 15 && s <= 55 && l >= 72) return '米/杏色';
    if ((h >= 345 && h <= 360) || (h >= 0 && h < 14)) {
      if (l >= 70 && s >= 30) return '粉色';
      if (l < 45 && s < 50) return '棕色';
      return '紅色';
    }
    if (h >= 14 && h < 42) {
      if (l < 52 && s < 65) return '棕色';
      return '橘色';
    }
    if (h >= 42 && h < 68) {
      if (l < 40) return '棕色';
      return '黃色';
    }
    if (h >= 68 && h < 165) return '綠色';
    if (h >= 165 && h < 260) return '藍色';
    if (h >= 260 && h < 315) return '紫色';
    if (h >= 315 && h < 345) return '粉色';
    return '其他';
  } catch (_) {
    return '其他';
  }
}
const FIXED_CATEGORIES = ['top', 'bottom', 'outer', 'shoes', 'hat', 'accessory', 'pajamaTop', 'pajamaBottom', 'sportPants'];
const CATEGORY_LABEL = { top: '上衣', bottom: '褲子', outer: '外套', shoes: '鞋子', hat: '帽子', accessory: '配件', inner: '內衣', thermal: '保暖衣', pajamaTop: '睡衣', pajamaBottom: '睡褲', sportPants: '運動褲' };
const ASPECT_RATIOS = { '1:1': 1, '3:4': 0.75, '2:3': 2/3 };
const ASPECT_LABELS = { '1:1': '方形', '3:4': '直式', '2:3': '窄長' };
function getCategoryAspectKey(category) {
  return (state.profile.categoryAspect && state.profile.categoryAspect[category]) || (category === 'bottom' ? '3:4' : '1:1');
}
function getCategoryAspectRatio(category) {
  return ASPECT_RATIOS[getCategoryAspectKey(category)] || 1;
}
const MAIN_SLOTS = ['top', 'bottom', 'shoes'];
const EXTRA_SLOTS = ['outer', 'hat', 'accessory'];
const UNDERWEAR_SLOTS = ['inner', 'thermal'];
const PAJAMA_SLOTS = ['pajamaTop', 'pajamaBottom'];
const ALL_SLOTS = MAIN_SLOTS.concat(EXTRA_SLOTS).concat(UNDERWEAR_SLOTS).concat(PAJAMA_SLOTS);
const HOME_SLOT_RATIOS = { hat: 2.2, top: 1.08, bottom: 0.78, shoes: 1.45 };
const OUTFIT_SHORTS_RATIO = 1.15;
const OUTFIT_LAYOUT_DEFAULTS = {
  hat: { scale: 100, x: 0, y: 0 },
  top: { scale: 100, x: 0, y: 0 },
  bottom: { scale: 100, x: 0, y: 0 },
  shoes: { scale: 100, x: 0, y: 0 },
};
function normalizeOutfitLayout(layout) {
  const result = {};
  Object.keys(OUTFIT_LAYOUT_DEFAULTS).forEach(slot => {
    const raw = layout?.[slot] || {};
    result[slot] = {
      scale: Math.min(130, Math.max(70, Number(raw.scale) || OUTFIT_LAYOUT_DEFAULTS[slot].scale)),
      x: Math.min(28, Math.max(-28, Number(raw.x) || 0)),
      y: Math.min(28, Math.max(-28, Number(raw.y) || 0)),
    };
  });
  return result;
}
const CONSUMABLE_DEFS = [
  { id: 'towelA', name: '浴巾 A', cycleDays: 7, icon: 'towel' },
  { id: 'towelB', name: '浴巾 B', cycleDays: 7, icon: 'towel' },
  { id: 'sheets', name: '洗床單枕頭套/棉被', cycleDays: 14, icon: 'sheets' },
  { id: 'toothbrush', name: '換電動牙刷頭', cycleDays: 180, icon: 'toothbrush' },
  { id: 'razor', name: '換刮鬍刀片', cycleDays: 120, icon: 'razor' },
];
const LENGTH_TAGS = ['長', '短'];
const CONSUMABLE_IMAGES = {
  towelA: 'assets/c-towel-a.jpg',
  towelB: 'assets/c-towel-b.jpg',
  sheets: 'assets/c-sheets.jpg',
  toothbrush: 'assets/c-toothbrush.jpg',
  razor: 'assets/c-razor.jpg',
};
function consumableImage(c) {
  if (!c) return '';
  if (c.id === 'towelA' && (!c.image || c.image === 'assets/c-towel.jpg')) return 'assets/c-towel-a.jpg';
  if (c.id === 'towelB' && (!c.image || c.image === 'assets/c-towel.jpg')) return 'assets/c-towel-b.jpg';
  return c.image || CONSUMABLE_IMAGES[c.id] || '';
}

/* ---------------------------- Category helpers ---------------------------- */
function allCategoryIds() { return FIXED_CATEGORIES.concat(state.customCategories.map(c => c.id)); }
function categoryLabel(id) {
  if (CATEGORY_LABEL[id]) return CATEGORY_LABEL[id];
  const c = state.customCategories.find(x => x.id === id);
  return c ? c.label : id;
}
function categoryIcon(id) {
  if (id === 'all') return ICONS.layers || ICONS.custom;
  if (id === 'retired') return ICONS.retired || ICONS.custom;
  return ICONS[id] || ICONS.custom;
}
function isShortsItem(item) {
  if (!item || item.category !== 'bottom') return false;
  const tags = Array.isArray(item.tags) ? item.tags : [];
  const name = item.name || '';
  return tags.includes('短') || name.includes('短褲') || name.includes('短');
}

/* ---------------------------- Utilities ---------------------------- */
function uid() { return Date.now().toString(36) + Math.random().toString(36).slice(2, 8); }
function todayStr(now = new Date()) {
  // 方案 B：以凌晨 02:00 作為作息換日切分點（凌晨 2 點前均視為前一天生活日）
  const d = new Date(now.getTime() - 2 * 3600000);
  return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
}
function daysBetween(a, b) {
  const d1 = new Date(a + 'T00:00:00');
  const d2 = new Date(b + 'T00:00:00');
  return Math.round((d2 - d1) / 86400000);
}
function addDays(dateStr, n) {
  const d = new Date(dateStr + 'T00:00:00');
  d.setDate(d.getDate() + n);
  return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
}
function fmtDate(input) {
  if (input === null || input === undefined || input === '') return '';
  if (input instanceof Date) {
    if (Number.isNaN(input.getTime())) return '';
    return `${input.getFullYear()}/${String(input.getMonth() + 1).padStart(2, '0')}/${String(input.getDate()).padStart(2, '0')}`;
  }
  if (typeof input === 'number' && Number.isFinite(input)) {
    const d = new Date(input);
    return Number.isNaN(d.getTime()) ? '' : fmtDate(d);
  }
  const s = String(input).trim();
  const m = s.match(/^(\d{4})[-/](\d{1,2})[-/](\d{1,2})(?:$|T|\s)/);
  if (m) {
    return `${m[1]}/${m[2].padStart(2, '0')}/${m[3].padStart(2, '0')}`;
  }
  const parsed = new Date(s);
  if (!Number.isNaN(parsed.getTime())) return fmtDate(parsed);
  return s.replace(/-/g, '/');
}
function fmtDateTime(input) {
  if (input === null || input === undefined || input === '') return '';
  const d = input instanceof Date ? input : new Date(input);
  if (Number.isNaN(d.getTime())) return fmtDate(input);
  return `${d.getFullYear()}/${String(d.getMonth() + 1).padStart(2, '0')}/${String(d.getDate()).padStart(2, '0')} ${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`;
}
function fmtHeaderDate() {
  const d = new Date();
  const weekday = ['星期日','星期一','星期二','星期三','星期四','星期五','星期六'][d.getDay()];
  return `${fmtDate(d)}・${weekday}`;
}
function escapeHtml(s) {
  return String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
}
function toast(msg) {
  const el = document.getElementById('toast');
  el.textContent = msg;
  el.classList.add('is-shown');
  clearTimeout(toast._t);
  toast._t = setTimeout(() => el.classList.remove('is-shown'), 2200);
}

/* ---------------------------- Image compression ---------------------------- */
function readFileAsImage(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = e => {
      const img = new Image();
      img.onload = () => resolve(img);
      img.onerror = reject;
      img.src = e.target.result;
    };
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}
/* Remove a plain near-white photo background, but NEVER eat the garment.
   - samples the real border colour; only acts if the border is uniformly near-white
   - floods only through pixels within a tight distance of that colour (no 230+ catch-all)
   - refuses to cross visible edges (local step limit), so outlines/shadows/seams stay as walls
   - fails safe: if too much (or too little) would be removed, the image is left untouched */
function knockoutWhiteCanvas(canvas) {
  try {
    const w = canvas.width, h = canvas.height;
    if (!w || !h) return;
    const ctx = canvas.getContext('2d');
    const imgData = ctx.getImageData(0, 0, w, h);
    const d = imgData.data;
    // 1. border sample
    const bs = [];
    const pushPx = (x, y) => { const i = (y * w + x) * 4; if (d[i + 3] >= 20) bs.push([d[i], d[i + 1], d[i + 2]]); };
    const stepX = Math.max(1, Math.floor(w / 40)), stepY = Math.max(1, Math.floor(h / 40));
    for (let x = 0; x < w; x += stepX) { pushPx(x, 0); pushPx(x, h - 1); }
    for (let y = 0; y < h; y += stepY) { pushPx(0, y); pushPx(w - 1, y); }
    if (bs.length < 8) return;                       // already transparent border -> nothing to do
    const med = c => bs.map(p => p[c]).sort((a, b) => a - b)[bs.length >> 1];
    const bg = [med(0), med(1), med(2)];
    if (bg[0] < 235 || bg[1] < 235 || bg[2] < 235) return;       // not a white-ish background
    const uniform = bs.filter(p => Math.max(Math.abs(p[0] - bg[0]), Math.abs(p[1] - bg[1]), Math.abs(p[2] - bg[2])) <= 8).length / bs.length;
    if (uniform < 0.9) return;                       // busy border: not a clean studio background
    // 2. guarded flood fill
    const TOL = 7, STEP = 5;
    const near = i => d[i + 3] < 20 || (Math.abs(d[i] - bg[0]) <= TOL && Math.abs(d[i + 1] - bg[1]) <= TOL && Math.abs(d[i + 2] - bg[2]) <= TOL);
    const smooth = (i, j) => Math.abs(d[i] - d[j]) <= STEP && Math.abs(d[i + 1] - d[j + 1]) <= STEP && Math.abs(d[i + 2] - d[j + 2]) <= STEP;
    const seen = new Uint8Array(w * h), q = new Int32Array(w * h);
    let qh = 0, qt = 0;
    const seed = p => { if (!seen[p] && near(p * 4)) { seen[p] = 1; q[qt++] = p; } };
    for (let x = 0; x < w; x++) { seed(x); seed((h - 1) * w + x); }
    for (let y = 0; y < h; y++) { seed(y * w); seed(y * w + w - 1); }
    const tryN = (p, n) => { if (!seen[n] && near(n * 4) && smooth(p * 4, n * 4)) { seen[n] = 1; q[qt++] = n; } };
    while (qh < qt) {
      const p = q[qh++], x = p % w, y = (p / w) | 0;
      if (x > 0) tryN(p, p - 1);
      if (x < w - 1) tryN(p, p + 1);
      if (y > 0) tryN(p, p - w);
      if (y < h - 1) tryN(p, p + w);
    }
    // 3. safety guard: a real cut-out keeps a sensible garment; otherwise leave the photo alone
    const cleared = qt / (w * h);
    if (cleared < 0.03 || cleared > 0.80) return;
    // 4. apply + soften the 1px rim so no white halo remains
    for (let i = 0; i < w * h; i++) if (seen[i]) d[i * 4 + 3] = 0;
    for (let y = 1; y < h - 1; y++) for (let x = 1; x < w - 1; x++) {
      const p = y * w + x;
      if (seen[p]) continue;
      if (seen[p - 1] || seen[p + 1] || seen[p - w] || seen[p + w]) {
        const i = p * 4;
        const dist = Math.max(Math.abs(d[i] - bg[0]), Math.abs(d[i + 1] - bg[1]), Math.abs(d[i + 2] - bg[2]));
        if (dist < 40) d[i + 3] = Math.round(d[i + 3] * Math.min(1, Math.max(0.35, dist / 40)));
      }
    }
    ctx.putImageData(imgData, 0, 0);
  } catch (e) {}
}

async function compressImageFile(file, maxDim = 640) {
  const img = await readFileAsImage(file);
  let { width, height } = img;
  if (width > height) {
    if (width > maxDim) { height = Math.round(height * maxDim / width); width = maxDim; }
  } else {
    if (height > maxDim) { width = Math.round(width * maxDim / height); height = maxDim; }
  }
  const canvas = document.createElement('canvas');
  canvas.width = width; canvas.height = height;
  const ctx = canvas.getContext('2d');
  ctx.clearRect(0, 0, width, height);
  ctx.drawImage(img, 0, 0, width, height);
  knockoutWhiteCanvas(canvas);
  return canvas.toDataURL('image/png');
}

/* ---------------------------- Photo adjust (crop/zoom/pan to a target ratio) ---------------------------- */
let photoAdjust = null; // { scale, x, y, baseScale, iw, ih, frameW, frameH, isPng, onApply }
function openPhotoAdjust(imgSrc, category, onApply) {
  const sourceSheet = document.querySelector('.modal-sheet.is-active')?.id;
  if (sourceSheet && sourceSheet !== 'modal-photo-adjust') modalReturnTo = sourceSheet;
  const ratio = getCategoryAspectRatio(category); // width / height
  const frame = document.getElementById('photoAdjustFrame');
  const frameW = Math.min(280, Math.max(220, (frame.parentElement?.clientWidth || 320) - 12));
  const frameH = Math.round(frameW / ratio);
  frame.style.width = frameW + 'px';
  frame.style.height = frameH + 'px';
  const isPng = imgSrc.startsWith('data:image/png') || imgSrc.startsWith('data:image/webp') || /\.(png|webp)$/i.test(imgSrc);
  frame.style.backgroundColor = 'transparent';
  const img = document.getElementById('photoAdjustImg');
  photoAdjust = { scale: 1, x: 0, y: 0, frameW, frameH, minScale: 0.5, maxScale: 2.5, isPng, onApply };
  img.onload = () => {
    const iw = img.naturalWidth, ih = img.naturalHeight;
    photoAdjust.iw = iw; photoAdjust.ih = ih;
    photoAdjust.baseScale = Math.max(frameW / iw, frameH / ih);
    photoAdjust.x = (frameW - iw * photoAdjust.baseScale) / 2;
    photoAdjust.y = (frameH - ih * photoAdjust.baseScale) / 2;
    applyPhotoAdjustTransform();
  };
  img.src = imgSrc;
  const slider = document.getElementById('photoZoomSlider');
  slider.min = 50;
  slider.max = 250;
  slider.value = 100;
  openModal('modal-photo-adjust');
}
function clampPhotoPosition(s) {
  const totalScale = s.baseScale * s.scale;
  const w = s.iw * totalScale, h = s.ih * totalScale;
  const centeredX = (s.frameW - w) / 2;
  const centeredY = (s.frameH - h) / 2;
  const minX = w >= s.frameW ? s.frameW - w : centeredX;
  const maxX = w >= s.frameW ? 0 : centeredX;
  const minY = h >= s.frameH ? s.frameH - h : centeredY;
  const maxY = h >= s.frameH ? 0 : centeredY;
  s.x = Math.min(maxX, Math.max(minX, s.x));
  s.y = Math.min(maxY, Math.max(minY, s.y));
}
function applyPhotoAdjustTransform() {
  const s = photoAdjust;
  if (!s || !s.iw) return;
  const img = document.getElementById('photoAdjustImg');
  const totalScale = s.baseScale * s.scale;
  const w = s.iw * totalScale, h = s.ih * totalScale;
  clampPhotoPosition(s);
  img.style.width = w + 'px';
  img.style.height = h + 'px';
  img.style.transform = `translate3d(${s.x}px, ${s.y}px, 0)`;
}
function setPhotoScale(nextScale, focusX, focusY) {
  const s = photoAdjust;
  if (!s || !s.iw) return;
  const oldTotal = s.baseScale * s.scale;
  const fx = focusX ?? s.frameW / 2;
  const fy = focusY ?? s.frameH / 2;
  const contentX = (fx - s.x) / oldTotal;
  const contentY = (fy - s.y) / oldTotal;
  s.scale = Math.min(s.maxScale, Math.max(s.minScale, nextScale));
  const newTotal = s.baseScale * s.scale;
  s.x = fx - contentX * newTotal;
  s.y = fy - contentY * newTotal;
  applyPhotoAdjustTransform();
  document.getElementById('photoZoomSlider').value = Math.round(s.scale * 100);
}
function wirePhotoAdjust() {
  const frame = document.getElementById('photoAdjustFrame');
  const pointers = new Map();
  let dragStart = null;
  let pinchStart = null;
  const pointFromEvent = e => { const rect = frame.getBoundingClientRect(); return { x: e.clientX - rect.left, y: e.clientY - rect.top }; };
  const distance = () => {
    const [a, b] = [...pointers.values()];
    return Math.hypot(a.x - b.x, a.y - b.y);
  };
  const midpoint = () => {
    const [a, b] = [...pointers.values()];
    return { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 };
  };
  frame.addEventListener('pointerdown', e => {
    if (!photoAdjust) return;
    pointers.set(e.pointerId, pointFromEvent(e));
    frame.setPointerCapture(e.pointerId);
    if (pointers.size === 1) dragStart = { x: e.clientX, y: e.clientY, ox: photoAdjust.x, oy: photoAdjust.y };
    if (pointers.size === 2) pinchStart = { distance: distance(), scale: photoAdjust.scale, midpoint: midpoint() };
  });
  frame.addEventListener('pointermove', e => {
    if (!photoAdjust || !pointers.has(e.pointerId)) return;
    pointers.set(e.pointerId, pointFromEvent(e));
    if (pointers.size >= 2 && pinchStart) {
      const ratio = distance() / Math.max(1, pinchStart.distance);
      const point = midpoint();
      setPhotoScale(pinchStart.scale * ratio, point.x, point.y);
      return;
    }
    if (pointers.size === 1 && dragStart) {
      photoAdjust.x = dragStart.ox + (e.clientX - dragStart.x);
      photoAdjust.y = dragStart.oy + (e.clientY - dragStart.y);
      applyPhotoAdjustTransform();
    }
  });
  const endPointer = e => {
    pointers.delete(e.pointerId);
    if (pointers.size < 2) pinchStart = null;
    if (pointers.size === 0) dragStart = null;
  };
  frame.addEventListener('pointerup', endPointer);
  frame.addEventListener('pointercancel', endPointer);
  frame.addEventListener('pointerleave', e => { if (e.buttons === 0) endPointer(e); });
  document.getElementById('photoZoomSlider').addEventListener('input', e => {
    if (!photoAdjust) return;
    setPhotoScale(Number(e.target.value) / 100);
  });
  document.getElementById('btnPhotoAdjustApply').addEventListener('click', () => {
    const s = photoAdjust;
    if (!s || !s.iw) { toast('照片還沒載入完成，請稍候再按套用'); return; }
    const outW = 640, outH = Math.round(outW / (s.frameW / s.frameH));
    const scaleOut = outW / s.frameW;
    const totalScale = s.baseScale * s.scale;
    const canvas = document.createElement('canvas');
    canvas.width = outW; canvas.height = outH;
    ctx.clearRect(0, 0, outW, outH);
    const img = document.getElementById('photoAdjustImg');
    ctx.drawImage(img, s.x * scaleOut, s.y * scaleOut, s.iw * totalScale * scaleOut, s.ih * totalScale * scaleOut);
    knockoutWhiteCanvas(canvas);
    let dataUrl;
    try {
      dataUrl = canvas.toDataURL('image/png');
    } catch (err) {
      toast('照片儲存失敗，請重新選取照片');
      return;
    }
    const cb = s.onApply;
    photoAdjust = null;
    if (cb) cb(dataUrl);
    requestAnimationFrame(() => closeModal());
  });
}

/* ---------------------------- AI Clothing Gen & Selective Color Tuner ---------------------------- */
function syncPhotoTunerBtnVisibility() {
  const btn = document.getElementById('btnOpenColorTuner');
  if (btn) btn.style.display = pendingPhoto ? 'inline-flex' : 'none';
}

let currentAiGenResultUrl = null;

function openAiClothGenModal() {
  const modal = document.getElementById('modal-ai-clothing-gen');
  if (!modal) return;
  const promptInput = document.getElementById('aiGenPrompt');
  const catInput = document.getElementById('aiGenCategory');
  const viewInput = document.getElementById('aiGenView');
  const previewWrap = document.getElementById('aiGenPreviewWrap');
  const resultImg = document.getElementById('aiGenResultImg');
  const applyBtn = document.getElementById('btnApplyAiClothGen');
  const chipWrap = document.getElementById('aiGenNameChipWrap');
  const chipBtn = document.getElementById('btnAiGenUseNameChip');
  const progressStatus = document.getElementById('aiGenProgressStatus');
  const transBox = document.getElementById('aiGenTranslationBox');
  const runBtn = document.getElementById('btnRunAiClothGen');

  // 清空上次提示詞與進度歷程，確保每次開啟皆乾淨
  if (promptInput) promptInput.value = '';
  if (progressStatus) {
    progressStatus.textContent = '';
    progressStatus.classList.add('is-hidden');
  }
  if (transBox) transBox.classList.add('is-hidden');
  const btnAiText = document.getElementById('btnAiGenText');
  const btnAiDots = document.getElementById('btnAiGenDots');
  if (runBtn) {
    runBtn.disabled = false;
    if (btnAiText) btnAiText.textContent = '開始生成並自動去背';
    if (btnAiDots) btnAiDots.textContent = '';
  }

  const itemName = (document.getElementById('fieldName')?.value || '').trim();
  if (chipWrap && chipBtn) {
    if (itemName) {
      chipBtn.textContent = itemName;
      chipWrap.style.display = 'flex';
    } else {
      chipWrap.style.display = 'none';
    }
  }

  const currentCat = pendingCategory || 'top';
  if (catInput) catInput.value = currentCat;
  document.querySelectorAll('#aiGenCatChips .btn-ai-cat').forEach(b => {
    b.classList.toggle('is-active', b.dataset.cat === currentCat);
  });
  if (viewInput) viewInput.value = 'front';

  if (previewWrap) previewWrap.classList.add('is-hidden');
  if (resultImg) resultImg.src = '';
  if (applyBtn) applyBtn.classList.add('is-hidden');
  currentAiGenResultUrl = null;

  openModal('modal-ai-clothing-gen');
}

function processCutoutAndNormalize(base64Data, category) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      try {
        const iw = img.naturalWidth || 1024;
        const ih = img.naturalHeight || 1024;
        const c1 = document.createElement('canvas');
        c1.width = iw;
        c1.height = ih;
        const ctx1 = c1.getContext('2d');
        ctx1.drawImage(img, 0, 0);

        const imgData = ctx1.getImageData(0, 0, iw, ih);
        const data = imgData.data;

        // 1. 取四角像素平均值做為基準背景色（純白棚拍 #FFFFFF 或 中性灰底 #9EA8B6）
        const corners = [
          0,
          (iw - 1) * 4,
          ((ih - 1) * iw) * 4,
          ((ih - 1) * iw + (iw - 1)) * 4
        ];
        let bgR = 0, bgG = 0, bgB = 0;
        corners.forEach(idx => {
          bgR += data[idx];
          bgG += data[idx + 1];
          bgB += data[idx + 2];
        });
        bgR /= 4; bgG /= 4; bgB /= 4;

        // 2. 邊緣連通泛洪（BFS Edge-Connected Flood Fill）
        // 若為白色或極淺色衣物，底圖會自動採用中性對比灰底 (bgR < 220)；
        // 唯有真正從外圍連通的背景才清除，白色衣物內部布料絕不誤刪掏空！
        const visited = new Uint8Array(iw * ih);
        const queue = new Int32Array(iw * ih);
        let qHead = 0, qTail = 0;

        const isSlateBg = bgR < 220;
        const isBgPixel = (r, g, b) => {
          if (isSlateBg) {
            // 中性灰底模式：任何高亮白色衣物布料 (RGB皆大於222) 絕對不可判定為背景！
            if (r > 222 && g > 222 && b > 222) return false;
            return Math.hypot(r - bgR, g - bgG, b - bgB) < 55;
          }
          return Math.hypot(r - bgR, g - bgG, b - bgB) < 22;
        };

        const lum = (pIdx) => {
          const b = pIdx * 4;
          return 0.299 * data[b] + 0.587 * data[b + 1] + 0.114 * data[b + 2];
        };
        const isBorderSeam = (x, y) => {
          if (x <= 1 || x >= iw - 2 || y <= 1 || y >= ih - 2) return false;
          const idx = y * iw + x;
          const cL = lum(idx);
          const rL = lum(idx + 1);
          const bL = lum(idx + iw);
          return Math.abs(cL - rL) > 8.5 || Math.abs(cL - bL) > 8.5;
        };

        const canTraverse = (curIdx, nextIdx, nx, ny) => {
          if (visited[nextIdx]) return false;
          const np = nextIdx * 4;
          const nr = data[np], ng = data[np + 1], nb = data[np + 2];
          if (isSlateBg) {
            if (nr > 222 && ng > 222 && nb > 222) return false; // 白衣硬邊界阻斷
            const cp = curIdx * 4;
            const cr = data[cp], cg = data[cp + 1], cb = data[cp + 2];
            return Math.hypot(nr - cr, ng - cg, nb - cb) < 22;
          }
          return isBgPixel(nr, ng, nb) && !isBorderSeam(nx, ny);
        };

        // 將四個外邊緣上的背景像素加入 BFS 隊列
        for (let x = 0; x < iw; x++) {
          const topIdx = x;
          const topPixel = topIdx * 4;
          if (isBgPixel(data[topPixel], data[topPixel + 1], data[topPixel + 2])) {
            visited[topIdx] = 1;
            queue[qTail++] = topIdx;
          }
          const botIdx = (ih - 1) * iw + x;
          const botPixel = botIdx * 4;
          if (isBgPixel(data[botPixel], data[botPixel + 1], data[botPixel + 2])) {
            visited[botIdx] = 1;
            queue[qTail++] = botIdx;
          }
        }
        for (let y = 0; y < ih; y++) {
          const leftIdx = y * iw;
          const leftPixel = leftIdx * 4;
          if (!visited[leftIdx] && isBgPixel(data[leftPixel], data[leftPixel + 1], data[leftPixel + 2])) {
            visited[leftIdx] = 1;
            queue[qTail++] = leftIdx;
          }
          const rightIdx = y * iw + (iw - 1);
          const rightPixel = rightIdx * 4;
          if (!visited[rightIdx] && isBgPixel(data[rightPixel], data[rightPixel + 1], data[rightPixel + 2])) {
            visited[rightIdx] = 1;
            queue[qTail++] = rightIdx;
          }
        }

        // BFS 泛洪擴散（遇到縫線/白衣輪廓硬屏障時停止）
        while (qHead < qTail) {
          const cur = queue[qHead++];
          const cx = cur % iw;
          const cy = Math.floor(cur / iw);

          if (cx > 0) {
            const left = cur - 1;
            if (canTraverse(cur, left, cx - 1, cy)) {
              visited[left] = 1;
              queue[qTail++] = left;
            }
          }
          if (cx < iw - 1) {
            const right = cur + 1;
            if (canTraverse(cur, right, cx + 1, cy)) {
              visited[right] = 1;
              queue[qTail++] = right;
            }
          }
          if (cy > 0) {
            const top = cur - iw;
            if (canTraverse(cur, top, cx, cy - 1)) {
              visited[top] = 1;
              queue[qTail++] = top;
            }
          }
          if (cy < ih - 1) {
            const bot = cur + iw;
            if (canTraverse(cur, bot, cx, cy + 1)) {
              visited[bot] = 1;
              queue[qTail++] = bot;
            }
          }
        }

        // 3. 背景像素設為完全透明，白色衣服本體保持完整不透明
        let minX = iw, minY = ih, maxX = 0, maxY = 0;
        for (let pIdx = 0; pIdx < iw * ih; pIdx++) {
          const byteIdx = pIdx * 4;
          if (visited[pIdx]) {
            data[byteIdx + 3] = 0;
          } else {
            const px = pIdx % iw;
            const py = Math.floor(pIdx / iw);
            if (px < minX) minX = px;
            if (px > maxX) maxX = px;
            if (py < minY) minY = py;
            if (py > maxY) maxY = py;
          }
        }
        ctx1.putImageData(imgData, 0, 0);

        if (maxX <= minX || maxY <= minY) {
          resolve(c1.toDataURL('image/png'));
          return;
        }

        const bboxW = maxX - minX + 1;
        const bboxH = maxY - minY + 1;

        // 4. 緊湊尺寸規格化並保留 4% 均勻呼吸留白
        const padX = Math.round(bboxW * 0.04);
        const padY = Math.round(bboxH * 0.04);
        const cropX = Math.max(0, minX - padX);
        const cropY = Math.max(0, minY - padY);
        const cropW = Math.min(iw - cropX, bboxW + padX * 2);
        const cropH = Math.min(ih - cropY, bboxH + padY * 2);

        const c2 = document.createElement('canvas');
        c2.width = cropW;
        c2.height = cropH;
        const ctx2 = c2.getContext('2d');
        ctx2.imageSmoothingEnabled = true;
        ctx2.imageSmoothingQuality = 'high';
        ctx2.drawImage(c1, cropX, cropY, cropW, cropH, 0, 0, cropW, cropH);

        resolve(c2.toDataURL('image/png'));
      } catch (err) {
        reject(err);
      }
    };
    img.onerror = () => reject(new Error('圖片載入失敗'));
    img.src = base64Data;
  });
}

async function runAiClothGen() {
  const promptInput = document.getElementById('aiGenPrompt');
  const catInput = document.getElementById('aiGenCategory');
  const viewInput = document.getElementById('aiGenView');
  const runBtn = document.getElementById('btnRunAiClothGen');
  const previewWrap = document.getElementById('aiGenPreviewWrap');
  const resultImg = document.getElementById('aiGenResultImg');
  const applyBtn = document.getElementById('btnApplyAiClothGen');
  const progressStatus = document.getElementById('aiGenProgressStatus');
  const transBox = document.getElementById('aiGenTranslationBox');
  const transOrig = document.getElementById('aiGenTransOriginal');
  const transRes = document.getElementById('aiGenTransResult');
  const transEng = document.getElementById('aiGenTransEngine');

  const userPrompt = (promptInput?.value || '').trim();
  const category = catInput?.value || 'top';
  const view = viewInput?.value || 'front';

  if (!userPrompt) {
    toast('請輸入單品外觀描述');
    return;
  }

  runBtn.disabled = true;

  // 動態跳動點點動畫（嚴格置於按鈕內部，固定寬度容器防寬度抖動）
  let dotCount = 1;
  let currentStageText = 'AI 語義解析與轉譯中';
  const btnAiText = document.getElementById('btnAiGenText');
  const btnAiDots = document.getElementById('btnAiGenDots');

  const updateDotsDisplay = () => {
    dotCount = (dotCount % 3) + 1;
    const dots = '.'.repeat(dotCount);
    if (btnAiText) btnAiText.textContent = currentStageText;
    if (btnAiDots) btnAiDots.textContent = dots;
  };
  updateDotsDisplay();
  const dotTimer = setInterval(updateDotsDisplay, 380);

  if (progressStatus) progressStatus.classList.add('is-hidden');
  if (transBox) transBox.classList.add('is-hidden');

  try {
    let imgBase64 = null;
    let respData = null;

    currentStageText = '雲端電商平鋪生圖運算中';
    updateDotsDisplay();

    // 呼叫 Cloudflare Worker 雲端端點
    try {
      const resp = await fetch(`${CLOUDFLARE_WORKER_URL}/api/generate-clothing-image`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt: userPrompt, category, view })
      });
      if (resp.ok) {
        respData = await resp.json();
        if (respData.success && respData.image) {
          imgBase64 = respData.image;
        }
      } else {
        const errJson = await resp.json().catch(() => ({}));
        console.warn('Worker gen error:', errJson);
        throw new Error(errJson.detail || `HTTP ${resp.status}`);
      }
    } catch (e) {
      console.warn('Worker call failed:', e);
      throw e;
    }

    if (!imgBase64) {
      throw new Error('雲端生圖服務未回傳圖片，請稍候重試');
    }

    currentStageText = '智慧去背與尺寸校準中';
    updateDotsDisplay();

    const cutUrl = await processCutoutAndNormalize(imgBase64, category);
    currentAiGenResultUrl = cutUrl;

    if (resultImg) resultImg.src = cutUrl;
    if (previewWrap) previewWrap.classList.remove('is-hidden');
    if (applyBtn) applyBtn.classList.remove('is-hidden');

    if (transBox && respData) {
      if (transOrig) transOrig.textContent = userPrompt;
      if (transRes) transRes.textContent = respData.translatedPrompt || '(無需轉譯)';
      if (transEng) transEng.textContent = respData.translationSource || 'Cloudflare AI';
      transBox.classList.remove('is-hidden');
    }

    toast('已完成生成、去背與尺寸規格化');
  } catch (err) {
    const errMsg = err?.message || String(err);
    // 自動報錯並複製到剪貼簿
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(`AI生圖失敗：${errMsg}`).catch(() => {});
    }
    toast(`生成出錯：${errMsg}（已複製錯誤至剪貼簿）`);
  } finally {
    clearInterval(dotTimer);
    runBtn.disabled = false;
    if (btnAiDots) btnAiDots.textContent = '';
    if (currentAiGenResultUrl) {
      if (btnAiText) btnAiText.textContent = '重新生成';
    } else {
      if (btnAiText) btnAiText.textContent = '開始生成並自動去背';
    }
  }
}

function applyAiClothGenResult() {
  if (!currentAiGenResultUrl) return;
  pendingPhoto = currentAiGenResultUrl;
  const wrap = document.getElementById('photoPreviewWrap');
  if (wrap) {
    wrap.setAttribute('style', `background-color:transparent;background-image:url('${pendingPhoto}')`);
    wrap.classList.add('has-photo');
    wrap.innerHTML = '';
  }
  formDirty = true;
  syncPhotoTunerBtnVisibility();
  closeModal();
  toast('已套用 AI 生成單品照片');
}

/* ---------------------------- Selective HSB Color Tuner ---------------------------- */
let tunerOriginalData = null;
let tunerTargetHsb = null;

function rgbToHsb(r, g, b) {
  r /= 255; g /= 255; b /= 255;
  const max = Math.max(r, g, b), min = Math.min(r, g, b);
  const d = max - min;
  let h = 0;
  if (d > 0) {
    if (max === r) h = ((g - b) / d) % 6;
    else if (max === g) h = (b - r) / d + 2;
    else h = (r - g) / d + 4;
    h = Math.round(h * 60);
    if (h < 0) h += 360;
  }
  const s = max === 0 ? 0 : Math.round((d / max) * 100);
  const brightness = Math.round(max * 100);
  return { h, s, b: brightness };
}

function hsbToRgb(h, s, b) {
  h = ((h % 360) + 360) % 360;
  s /= 100;
  b /= 100;
  const k = (n) => (n + h / 60) % 6;
  const f = (n) => b * (1 - s * Math.max(0, Math.min(k(n), 4 - k(n), 1)));
  return [Math.round(f(5) * 255), Math.round(f(1) * 255), Math.round(f(3) * 255)];
}

let colorTunerHistory = [];
let colorTunerHistoryIndex = -1;

function updateColorTunerUndoRedoBtns() {
  const uBtn = document.getElementById('colorTunerUndoBtn');
  const rBtn = document.getElementById('colorTunerRedoBtn');
  if (uBtn) uBtn.disabled = colorTunerHistoryIndex <= 0;
  if (rBtn) rBtn.disabled = colorTunerHistoryIndex < 0 || colorTunerHistoryIndex >= colorTunerHistory.length - 1;
}

function pushColorTunerState() {
  const h = document.getElementById('colorTunerHue')?.value || '0';
  const s = document.getElementById('colorTunerSat')?.value || '0';
  const b = document.getElementById('colorTunerBright')?.value || '0';
  const t = document.getElementById('colorTunerTolerance')?.value || '35';
  const stateObj = { h, s, b, t, target: tunerTargetHsb ? { ...tunerTargetHsb } : null };

  if (colorTunerHistoryIndex < colorTunerHistory.length - 1) {
    colorTunerHistory = colorTunerHistory.slice(0, colorTunerHistoryIndex + 1);
  }
  colorTunerHistory.push(stateObj);
  colorTunerHistoryIndex = colorTunerHistory.length - 1;
  updateColorTunerUndoRedoBtns();
}

function restoreColorTunerState(idx) {
  if (idx < 0 || idx >= colorTunerHistory.length) return;
  colorTunerHistoryIndex = idx;
  const item = colorTunerHistory[idx];
  tunerTargetHsb = item.target ? { ...item.target } : null;

  const swatch = document.getElementById('colorTunerTargetSwatch');
  const txt = document.getElementById('colorTunerTargetHsbText');
  if (tunerTargetHsb) {
    if (swatch) swatch.style.background = `rgb(${tunerTargetHsb.r},${tunerTargetHsb.g},${tunerTargetHsb.b})`;
    if (txt) txt.textContent = `H: ${tunerTargetHsb.h}°, S: ${tunerTargetHsb.s}%, B: ${tunerTargetHsb.b}%`;
  } else {
    if (swatch) swatch.style.background = '#ccc';
    if (txt) txt.textContent = '點擊上方調色預覽吸取衣服顏色';
  }

  const hInput = document.getElementById('colorTunerHue');
  const sInput = document.getElementById('colorTunerSat');
  const bInput = document.getElementById('colorTunerBright');
  const tInput = document.getElementById('colorTunerTolerance');
  if (hInput) hInput.value = item.h;
  if (sInput) sInput.value = item.s;
  if (bInput) bInput.value = item.b;
  if (tInput) tInput.value = item.t;
  updateColorTunerSliderLabels();
  applyHsbTuning();
  updateColorTunerUndoRedoBtns();
}

function openColorTunerModal() {
  if (!pendingPhoto) {
    toast('目前尚無照片可調色');
    return;
  }
  const canvas = document.getElementById('colorTunerCanvas');
  const beforeCanvas = document.getElementById('colorTunerBeforeCanvas');
  const outlineCanvas = document.getElementById('colorTunerOutlineCanvas');
  if (!canvas) return;

  const img = new Image();
  img.crossOrigin = 'anonymous';
  img.onload = () => {
    const w = img.naturalWidth || 600;
    const h = img.naturalHeight || 600;
    canvas.width = w; canvas.height = h;
    if (beforeCanvas) { beforeCanvas.width = w; beforeCanvas.height = h; }
    if (outlineCanvas) { outlineCanvas.width = w; outlineCanvas.height = h; }

    const ctx = canvas.getContext('2d');
    ctx.clearRect(0, 0, w, h);
    ctx.drawImage(img, 0, 0);
    tunerOriginalData = ctx.getImageData(0, 0, w, h);
    tunerTargetHsb = null;

    if (beforeCanvas) {
      const bCtx = beforeCanvas.getContext('2d');
      bCtx.clearRect(0, 0, w, h);
      bCtx.drawImage(img, 0, 0);
    }
    if (outlineCanvas) {
      const oCtx = outlineCanvas.getContext('2d');
      oCtx.clearRect(0, 0, w, h);
    }

    const swatch = document.getElementById('colorTunerTargetSwatch');
    const txt = document.getElementById('colorTunerTargetHsbText');
    if (swatch) swatch.style.background = '#ccc';
    if (txt) txt.textContent = '點擊上方調色預覽吸取衣服顏色';

    const hInput = document.getElementById('colorTunerHue');
    const sInput = document.getElementById('colorTunerSat');
    const bInput = document.getElementById('colorTunerBright');
    const tInput = document.getElementById('colorTunerTolerance');
    if (hInput) hInput.value = '0';
    if (sInput) sInput.value = '0';
    if (bInput) bInput.value = '0';
    if (tInput) tInput.value = '35';
    updateColorTunerSliderLabels();

    colorTunerHistory = [{ h: '0', s: '0', b: '0', t: '35', target: null }];
    colorTunerHistoryIndex = 0;
    updateColorTunerUndoRedoBtns();

    openModal('modal-color-tuner');
  };
  img.src = pendingPhoto;
}

function updateColorTunerSliderLabels() {
  const h = document.getElementById('colorTunerHue')?.value || 0;
  const s = document.getElementById('colorTunerSat')?.value || 0;
  const b = document.getElementById('colorTunerBright')?.value || 0;
  const t = document.getElementById('colorTunerTolerance')?.value || 35;

  const hLbl = document.getElementById('colorTunerHueVal');
  const sLbl = document.getElementById('colorTunerSatVal');
  const bLbl = document.getElementById('colorTunerBrightVal');
  const tLbl = document.getElementById('colorTunerToleranceVal');

  if (hLbl) hLbl.textContent = `${h > 0 ? '+' : ''}${h}°`;
  if (sLbl) sLbl.textContent = `${s > 0 ? '+' : ''}${s}%`;
  if (bLbl) bLbl.textContent = `${b > 0 ? '+' : ''}${b}%`;
  if (tLbl) tLbl.textContent = `${t}`;
}

function renderColorTunerDashedOutline(mask, w, h) {
  const outlineCanvas = document.getElementById('colorTunerOutlineCanvas');
  if (!outlineCanvas) return;
  const oCtx = outlineCanvas.getContext('2d');
  oCtx.clearRect(0, 0, w, h);
  if (!mask) return;

  const edgeData = oCtx.createImageData(w, h);
  const dst = edgeData.data;

  // 尋找遮罩邊界：該點為 1 且四周有為 0 的點
  for (let y = 1; y < h - 1; y++) {
    for (let x = 1; x < w - 1; x++) {
      const idx = y * w + x;
      if (mask[idx]) {
        if (!mask[idx - 1] || !mask[idx + 1] || !mask[idx - w] || !mask[idx + w]) {
          // 以黑虛線節奏標記邊界
          if ((Math.floor((x + y) / 5) % 2) === 0) {
            const b = idx * 4;
            dst[b] = 0; dst[b + 1] = 0; dst[b + 2] = 0; dst[b + 3] = 230;
          }
        }
      }
    }
  }
  oCtx.putImageData(edgeData, 0, 0);
}

function applyHsbTuning() {
  const canvas = document.getElementById('colorTunerCanvas');
  if (!canvas || !tunerOriginalData || !tunerTargetHsb) return;
  const ctx = canvas.getContext('2d');
  const dHue = Number(document.getElementById('colorTunerHue')?.value || 0);
  const dSat = Number(document.getElementById('colorTunerSat')?.value || 0);
  const dBrt = Number(document.getElementById('colorTunerBright')?.value || 0);
  const tol = Number(document.getElementById('colorTunerTolerance')?.value || 35);

  const w = tunerOriginalData.width;
  const h = tunerOriginalData.height;
  const imgData = ctx.createImageData(w, h);
  const src = tunerOriginalData.data;
  const dst = imgData.data;
  const len = src.length;
  const mask = new Uint8Array(w * h);

  const targetH = tunerTargetHsb.h;
  const targetS = tunerTargetHsb.s;
  const isNeutral = targetS < 14;

  for (let i = 0; i < len; i += 4) {
    const a = src[i + 3];
    dst[i + 3] = a;
    if (a < 15) {
      dst[i] = src[i]; dst[i + 1] = src[i + 1]; dst[i + 2] = src[i + 2];
      continue;
    }
    const r = src[i], g = src[i + 1], b = src[i + 2];
    const hsb = rgbToHsb(r, g, b);

    let inMask = false;
    if (isNeutral) {
      const dr = r - tunerTargetHsb.r, dg = g - tunerTargetHsb.g, db = b - tunerTargetHsb.b;
      inMask = Math.hypot(dr, dg, db) <= (tol * 2.2);
    } else {
      let dh = Math.abs(hsb.h - targetH);
      if (dh > 180) dh = 360 - dh;
      const angleTol = Math.max(16, tol * 1.1);
      inMask = (dh <= angleTol) && (hsb.s >= 10);
    }

    const pIdx = i / 4;
    if (inMask) {
      mask[pIdx] = 1;
      // 完整色相 0~360 旋轉，飽和度與明度平滑伸縮
      const newH = ((hsb.h + dHue) % 360 + 360) % 360;
      const newS = Math.max(0, Math.min(100, Math.round(hsb.s * (1 + dSat / 100))));
      const newB = Math.max(0, Math.min(100, Math.round(hsb.b * (1 + dBrt / 100))));
      const [nr, ng, nb] = hsbToRgb(newH, newS, newB);
      dst[i] = nr; dst[i + 1] = ng; dst[i + 2] = nb;
    } else {
      dst[i] = r; dst[i + 1] = g; dst[i + 2] = b;
    }
  }

  ctx.putImageData(imgData, 0, 0);
  renderColorTunerDashedOutline(mask, w, h);
}

function resetColorTuner() {
  const canvas = document.getElementById('colorTunerCanvas');
  const outlineCanvas = document.getElementById('colorTunerOutlineCanvas');
  if (!canvas || !tunerOriginalData) return;
  const ctx = canvas.getContext('2d');
  ctx.putImageData(tunerOriginalData, 0, 0);
  if (outlineCanvas) {
    outlineCanvas.getContext('2d').clearRect(0, 0, outlineCanvas.width, outlineCanvas.height);
  }
  const hInput = document.getElementById('colorTunerHue');
  const sInput = document.getElementById('colorTunerSat');
  const bInput = document.getElementById('colorTunerBright');
  const tInput = document.getElementById('colorTunerTolerance');
  if (hInput) hInput.value = '0';
  if (sInput) sInput.value = '0';
  if (bInput) bInput.value = '0';
  if (tInput) tInput.value = '35';
  updateColorTunerSliderLabels();
  pushColorTunerState();
}

function saveColorTunerResult() {
  const canvas = document.getElementById('colorTunerCanvas');
  if (!canvas) return;
  pendingPhoto = canvas.toDataURL('image/png');
  const wrap = document.getElementById('photoPreviewWrap');
  if (wrap) {
    wrap.setAttribute('style', `background-color:transparent;background-image:url('${pendingPhoto}')`);
    wrap.classList.add('has-photo');
    wrap.innerHTML = '';
  }
  formDirty = true;
  syncPhotoTunerBtnVisibility();
  closeModal();
  saveState({ action: '單品照片調色' });
  toast('已儲存調色設定');
}

/* ---------------------------- State ---------------------------- */
function defaultState() {
  return {
    profile: {
      name: '',
      avatar: '',
      weather: { city: '中壢', area: '中壢區', latitude: 24.9537, longitude: 121.2257, timezone: 'Asia/Taipei', current: null, updatedAt: 0, tempOffset: 0, tempUnit: 'C', tempDropThreshold: 4, alertEnabled: true, forecast: null, forecastStatus: '' },
      outfitLayout: normalizeOutfitLayout(OUTFIT_LAYOUT_DEFAULTS),
      washThresholds: { top: 1, bottom: 3, outer: 5, shoes: 8, hat: 8, accessory: 8, pajama: 14 },
      categoryAspect: { top: '1:1', bottom: '3:4', outer: '1:1', shoes: '1:1', hat: '1:1', accessory: '1:1' },
    },
    items: JSON.parse(JSON.stringify(typeof SEED_ITEMS !== 'undefined' ? SEED_ITEMS : [])),
    customCategories: [],
    today: { date: todayStr(), top: null, bottom: null, shoes: null, outer: null, hat: null, accessory: null, inner: null, thermal: null, pajamaTop: null, pajamaBottom: null, weather: null },
    ootdHistory: [],
    weatherHistory: {},
    consumables: CONSUMABLE_DEFS.map(c => ({ id: c.id, name: c.name, cycleDays: c.cycleDays, icon: c.icon, startDate: todayStr(), history: [] })),
    activeTowel: 'towelA',
    activePajama: null, // { id: itemId, startDate: dateStr }
    pajamaHistory: [], // [{ id: itemId, startDate: str, endDate: str }]
    activeSportPants: null, // { id: itemId, startDate: dateStr }
    sportPantsHistory: [], // [{ id: itemId, startDate: str, endDate: str }]
    laundry: { lastWashDate: todayStr(), cycleDays: 2, snoozedUntil: null, history: [] },
    syncMeta: { consumables: { laundry: 0, sheets: 0, toothbrush: 0, razor: 0 } },
    wishlist: [],
    styleGallery: [],
    haircuts: [],
    skincare: [],
    geminiApiKey: '',
    drafts: { addItem: null, wishlist: null },
    sandboxItems: [],
    deletedItemIds: [],
    deletedKeys: [],
  };
}
const IDB_NAME = 'wardrobe_db';
const IDB_STORE = 'app_state';
const IDB_KEY = 'wardrobeAppState_v2';
let idbInstancePromise = null;

function getIDB() {
  if (idbInstancePromise) return idbInstancePromise;
  idbInstancePromise = new Promise(resolve => {
    if (!('indexedDB' in window)) { resolve(null); return; }
    try {
      const req = indexedDB.open(IDB_NAME, 1);
      req.onupgradeneeded = e => {
        const db = e.target.result;
        if (!db.objectStoreNames.contains(IDB_STORE)) {
          db.createObjectStore(IDB_STORE);
        }
      };
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => { console.warn('IndexedDB open failed', req.error); resolve(null); };
    } catch (e) {
      console.warn('IndexedDB error', e);
      resolve(null);
    }
  });
  return idbInstancePromise;
}

async function idbGet(key) {
  try {
    const db = await getIDB();
    if (!db) return null;
    return new Promise(resolve => {
      const tx = db.transaction(IDB_STORE, 'readonly');
      const store = tx.objectStore(IDB_STORE);
      const req = store.get(key);
      req.onsuccess = () => resolve(req.result ?? null);
      req.onerror = () => resolve(null);
    });
  } catch (e) {
    return null;
  }
}

async function idbSet(key, val) {
  try {
    const db = await getIDB();
    if (!db) return false;
    return new Promise(resolve => {
      const tx = db.transaction(IDB_STORE, 'readwrite');
      const store = tx.objectStore(IDB_STORE);
      const req = store.put(val, key);
      req.onsuccess = () => resolve(true);
      req.onerror = e => { console.warn('idbSet failed', e); resolve(false); };
    });
  } catch (e) {
    return false;
  }
}

/* ============================================================
   WASH CARE TIERS & PRESET MATERIAL ANALYSIS (TOPS ONLY)
   ============================================================ */
const WASH_CARE_TIERS = {
  daily_cotton: {
    id: 'daily_cotton',
    title: '洗衣袋冷水機洗・自然陰乾',
    desc: '一般純棉、素面衛衣或 Polo 較為耐洗，建議裝入洗衣袋並以 30°C 以下冷水柔洗，能減少領口變形與布面起毛球；避免高溫烘乾縮水。',
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 6h18l-1.8 11a2 2 0 0 1-2 1.7H6.8a2 2 0 0 1-2-1.7L3 6Z"/><path d="M4.2 10.5c1.6-1.1 3.2-1.1 4.8 0s3.2 1.1 4.8 0 3.2-1.1 4.8 0"/><circle cx="12" cy="14.5" r="0.8" fill="currentColor" stroke="none"/></svg>`
  },
  printed_graphic: {
    id: 'printed_graphic',
    title: '反面入袋・防印花龜裂洗',
    desc: '衣物帶有膠印或大面積圖案，洗前請翻至反面裝入細網洗衣袋，以冷水輕柔機洗並避免浸泡過久；嚴禁高溫烘乾與漂白，以防印花龜裂或沾黏。',
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2.8 4.5 6v5.2c0 5 3.2 8.7 7.5 10 4.3-1.3 7.5-5 7.5-10V6L12 2.8Z"/><path d="M8.8 12.2c1.1-.8 2.1-.8 3.2 0s2.1.8 3.2 0"/></svg>`
  },
  crisp_shirt: {
    id: 'crisp_shirt',
    title: '扣鈕裝袋・低轉速防皺洗',
    desc: '襯衫平織與輕薄混紡布料易產生折痕與領片拉扯。洗前請扣好鈕扣裝入洗衣袋，選用冷水柔洗及低轉速短時間脫水；洗後趁微濕抖平吊掛陰乾。',
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M20.38 3.46 16 2a4 4 0 0 1-8 0L3.62 3.46a2 2 0 0 0-1.34 2.23l.58 3.47a1 1 0 0 0 .99.84H6v10c0 1.1.9 2 2 2h8a2 2 0 0 0 2-2V10h2.15a1 1 0 0 0 .99-.84l.58-3.47a2 2 0 0 0-1.34-2.23z"/><path d="M12 6.5v15"/></svg>`
  },
  knit_sweater: {
    id: 'knit_sweater',
    title: '冷水手洗／羊毛模式・平鋪陰乾',
    desc: '針織與毛線織物吸水後極易因垂墜拉長變形。建議以 30°C 以下冷水搭配中性洗劑輕壓手洗（或裝細網袋選柔洗模式），切勿擰乾，用毛巾壓乾後平鋪陰乾。',
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 10.5h18l-1.5 7.2a2 2 0 0 1-2 1.6H6.5a2 2 0 0 1-2-1.6L3 10.5Z"/><path d="M7.5 10.5V7a1.5 1.5 0 0 1 3 0v3.5M10.5 6.5V4.8a1.5 1.5 0 0 1 3 0v5.7M13.5 7.5a1.5 1.5 0 0 1 3 0v3"/></svg>`
  },
  delicate_natural: {
    id: 'delicate_natural',
    title: '柔細手洗・平放低溫陰乾',
    desc: '蠶絲、亞麻或精細混紡材質對摩擦與高溫極為敏感。建議冷水單獨輕柔手洗，使用中性手洗精且不浸泡搓揉，洗後陰涼平放風乾並避免日曬。',
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2.6c3.2 4.3 5.5 7.4 5.5 10.7a5.5 5.5 0 1 1-11 0c0-3.3 2.3-6.4 5.5-10.7Z"/><path d="M9.6 14.5a2.6 2.6 0 0 0 2.4 2.3"/></svg>`
  }
};

// Direct image-verified material & care tier mapping for existing wardrobe tops (inspected front & back).
const PRESET_TOP_CARE_MAP = {
  'seed-001': { careTier: 'crisp_shirt', material: '聚酯混紡／襯衫布' },
  'seed-003': { careTier: 'printed_graphic', material: '純棉（印花）' },
  'seed-004': { careTier: 'knit_sweater', material: '針織混紡' },
  'seed-005': { careTier: 'printed_graphic', material: '厚棉（胸前印花）' },
  'seed-006': { careTier: 'daily_cotton', material: '純棉' },
  'seed-008': { careTier: 'crisp_shirt', material: '皺摺輕薄混紡' },
  'seed-009': { careTier: 'printed_graphic', material: '純棉（雙面印花）' },
  'seed-011': { careTier: 'crisp_shirt', material: '棉質襯衫布' },
  'seed-012': { careTier: 'daily_cotton', material: '純棉（厚磅）' },
  'seed-014': { careTier: 'printed_graphic', material: '純棉（雙面印花）' },
  'seed-015': { careTier: 'printed_graphic', material: '機能混紡（雙面印花）' },
  'seed-018': { careTier: 'daily_cotton', material: '棉質衛衣布' },
  'seed-019': { careTier: 'knit_sweater', material: '針織毛線' },
  'seed-025': { careTier: 'printed_graphic', material: '純棉（印花）' },
  'seed-026': { careTier: 'daily_cotton', material: '棉質珠地布' },
  'seed-029': { careTier: 'printed_graphic', material: '棉質衛衣（印花）' },
  'seed-031': { careTier: 'crisp_shirt', material: '滑面聚酯混紡' },
  'seed-032': { careTier: 'crisp_shirt', material: '聚酯混紡襯衫布' },
  'seed-033': { careTier: 'crisp_shirt', material: '輕薄混紡襯衫布' },
  'seed-034': { careTier: 'crisp_shirt', material: '棉質襯衫布' },
  'seed-035': { careTier: 'knit_sweater', material: '粗針織棉' },
  'seed-038': { careTier: 'knit_sweater', material: '針織棉混紡' },
  'seed-041': { careTier: 'crisp_shirt', material: '棉質襯衫布' },
  'seed-042': { careTier: 'crisp_shirt', material: '斜紋平織混紡' },
  'seed-043': { careTier: 'crisp_shirt', material: '斜紋平織混紡' },
  'seed-048': { careTier: 'knit_sweater', material: '針織毛衣' },
  'seed-051': { careTier: 'printed_graphic', material: '棉質衛衣（印花）' },
  'seed-053': { careTier: 'daily_cotton', material: '純棉毛圈衛衣' },
  'seed-054': { careTier: 'printed_graphic', material: '棉質衛衣（印花）' },
  'seed-056': { careTier: 'crisp_shirt', material: '混紡襯衫布' },
  'seed-058': { careTier: 'crisp_shirt', material: '棉質襯衫布' },
  'seed-059': { careTier: 'daily_cotton', material: '棉／AIRism 機能混紡' },
  'seed-060': { careTier: 'crisp_shirt', material: '滑面混紡襯衫布' },
  'seed-061': { careTier: 'crisp_shirt', material: '滑面聚酯混紡' },
  'seed-064': { careTier: 'knit_sweater', material: '針織棉' },
  'seed-065': { careTier: 'daily_cotton', material: '棉質衛衣' },
  'seed-074': { careTier: 'printed_graphic', material: '純棉（印花）' },
  'seed-076': { careTier: 'printed_graphic', material: '純棉（雙面印花）' },
  'seed-077': { careTier: 'crisp_shirt', material: '棉質襯衫布' },
  'seed-083': { careTier: 'printed_graphic', material: '純棉（印花）' },
  'seed-084': { careTier: 'daily_cotton', material: '純棉' },
  'seed-087': { careTier: 'knit_sweater', material: '針織羊毛混紡' },
  'seed-093': { careTier: 'printed_graphic', material: '棉質衛衣（印花）' },
  'seed-095': { careTier: 'printed_graphic', material: '棉質衛衣（印花）' },
  'seed-096': { careTier: 'printed_graphic', material: '純棉（雙面印花）' },
  'seed-106': { careTier: 'crisp_shirt', material: '人造絲／花襯衫布' },
  'seed-107': { careTier: 'daily_cotton', material: '純棉' },
  'seed-109': { careTier: 'daily_cotton', material: '純棉毛圈衛衣' },
  'seed-110': { careTier: 'printed_graphic', material: '棉質衛衣（印花）' },
  'seed-111': { careTier: 'printed_graphic', material: '棉質衛衣（印花）' },
  'muavgvgcrezqq1': { careTier: 'printed_graphic', material: '純棉（印花）' },
  'muay504zyjpnw4': { careTier: 'printed_graphic', material: '純棉（雙面印花）' },
  'mv6ftr1vsr62uj': { careTier: 'crisp_shirt', material: '棉質平織襯衫布' },
  'mvixt1qlwq0nfz': { careTier: 'printed_graphic', material: '純棉（雙面印花）' },
  'mvj2pgn0lrit51': { careTier: 'crisp_shirt', material: '棉質襯衫布' },
  'mvp9pkkgndffhd': { careTier: 'printed_graphic', material: '棉質衛衣（印花）' },
  'mvqxdlozoz5i62': { careTier: 'daily_cotton', material: '純棉' },
  'mvrr5g2qb2obkb': { careTier: 'printed_graphic', material: '棉質衛衣（印花）' },
  'mvxj8zf8cfy5zy': { careTier: 'daily_cotton', material: '純棉' },
  'mw7lvah3pl5kt1': { careTier: 'daily_cotton', material: '純棉' },
  'mwisn1dc6d2suh': { careTier: 'printed_graphic', material: '棉質衛衣（雙面印花）' },
  'mwipvxwfpnwx1w': { careTier: 'printed_graphic', material: '棉質衛衣（雙面印花）' }
};

function inferTopCareTier(item) {
  if (!item || item.category !== 'top') return null;
  const mat = String(item.material || '');
  const name = String(item.name || '');
  const tags = Array.isArray(item.tags) ? item.tags.join(' ') : '';
  const combined = `${mat} ${name} ${tags}`;

  if (mat.includes('蠶絲') || mat.includes('絲質') || mat.includes('亞麻') || mat.includes('天絲') || mat.includes('莫代爾')) {
    return 'delicate_natural';
  }
  if (mat.includes('羊毛') || mat.includes('針織') || /毛衣|針織/.test(combined)) {
    return 'knit_sweater';
  }
  if (/印花|圖案|雙面/.test(mat) || /印花|社服|情侶衣|卡通|kaws|keith|ac\/dc|膽大黨|大力水手|滑板|屁孩/i.test(combined)) {
    return 'printed_graphic';
  }
  if (/襯衫|古巴襯|罩衫/.test(combined)) {
    return 'crisp_shirt';
  }
  if (item.imageBack) {
    return 'printed_graphic';
  }
  return 'daily_cotton';
}

function resolveTopCareGuide(item) {
  if (!item || item.category !== 'top') return null;
  const preset = PRESET_TOP_CARE_MAP[item.id];
  const tierId = (item.careTier && WASH_CARE_TIERS[item.careTier])
    ? item.careTier
    : (preset?.careTier && !item.materialEditedByUser ? preset.careTier : inferTopCareTier(item));
  return WASH_CARE_TIERS[tierId] || WASH_CARE_TIERS.daily_cotton;
}

async function analyzeTopGarmentCareFromImage(item) {
  if (!item || item.category !== 'top' || !item.image || PRESET_TOP_CARE_MAP[item.id]) return;
  const apiKey = state.geminiApiKey || localStorage.getItem('gemini_api_key');
  if (!apiKey) return;
  try {
    let base64Data = '';
    let mimeType = 'image/png';
    if (String(item.image).startsWith('data:')) {
      const m = String(item.image).match(/^data:(image\/[a-zA-Z0-9.+-]+);base64,([\s\S]+)$/);
      if (!m) return;
      mimeType = m[1];
      base64Data = m[2];
    } else {
      const imgRes = await fetch(item.image);
      if (!imgRes.ok) return;
      const blob = await imgRes.blob();
      mimeType = blob.type || 'image/png';
      base64Data = await new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => resolve(String(reader.result || '').split(',')[1] || '');
        reader.onerror = reject;
        reader.readAsDataURL(blob);
      });
    }
    if (!base64Data) return;
    const promptText = `請分析這張上衣圖片的布料材質與工藝特徵，並嚴格回傳純 JSON（不要 markdown）：{"material":"繁體中文簡短材質名稱，如 純棉、棉質衛衣（印花）、聚酯混紡襯衫布、針織毛線、亞麻 等","careTier":"從以下5個固定值擇一：daily_cotton / printed_graphic / crisp_shirt / knit_sweater / delicate_natural"}。判斷原則：有明顯膠印圖案選 printed_graphic；針織或毛衣選 knit_sweater；襯衫或罩衫選 crisp_shirt；絲麻精細布料選 delicate_natural；其餘一般棉T或素面衛衣選 daily_cotton。`;
    const resp = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${encodeURIComponent(apiKey)}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        contents: [{
          parts: [
            { text: promptText },
            { inline_data: { mime_type: mimeType, data: base64Data } }
          ]
        }]
      })
    });
    if (!resp.ok) return;
    const data = await resp.json();
    const rawText = data?.candidates?.[0]?.content?.parts?.[0]?.text || '';
    const jsonMatch = rawText.match(/\{[\s\S]*\}/);
    if (!jsonMatch) return;
    const parsed = JSON.parse(jsonMatch[0]);
    const target = findItem(item.id);
    if (!target) return;
    let changed = false;
    if (parsed.careTier && WASH_CARE_TIERS[parsed.careTier] && !target.careTier) {
      target.careTier = parsed.careTier;
      changed = true;
    }
    if (parsed.material && typeof parsed.material === 'string' && !target.material) {
      target.material = parsed.material.trim();
      changed = true;
    }
    if (changed) {
      saveState({ skipHistory: true });
      const detailModal = document.getElementById('modal-item');
      if (detailModal?.classList.contains('is-active') && detailModal.dataset.itemId === target.id) {
        openItemDetail(target.id);
      }
    }
  } catch (_) {}
}

function hydrateState(rawObj) {
  const base = defaultState();
  if (!rawObj) return base;
  const parsed = typeof rawObj === 'string' ? JSON.parse(rawObj) : rawObj;
  const profile = Object.assign({}, base.profile, parsed.profile || {});
  profile.washThresholds = Object.assign({}, base.profile.washThresholds, (parsed.profile && parsed.profile.washThresholds) || {});
  profile.categoryAspect = Object.assign({}, base.profile.categoryAspect, (parsed.profile && parsed.profile.categoryAspect) || {});
  profile.weather = Object.assign({}, base.profile.weather, (parsed.profile && parsed.profile.weather) || {});
  profile.outfitLayout = normalizeOutfitLayout((parsed.profile && parsed.profile.outfitLayout) || base.profile.outfitLayout);
  delete profile.cardImageScale;
  profile.avatar = typeof profile.avatar === 'string' ? profile.avatar : '';
  const normalizedItems = (Array.isArray(parsed.items) ? parsed.items : []).map(i => {
    if (!i.colorFamily) {
      if (i.color) {
        i.colorFamily = classifyColorFamily(i.colorHex || '') || i.color;
      } else {
        const found = COLOR_FAMILIES.find(f => i.name && (i.name.includes(f.name) || i.name.includes(f.name.replace('色', ''))));
        if (found) {
          i.color = found.name;
          i.colorFamily = found.name;
          i.colorHex = found.hex;
        }
      }
    }
    const isKaws = (i.name && i.name.toLowerCase().includes('kaws')) || i.id === 'mwisn1dc6d2suh';
    if (isKaws && !i.collab) {
      i.collab = {
        name: 'KAWS UNIVERSE',
        brand: 'Uniqlo',
        url: 'https://www.uniqlo.com/tw/public/uqtw/special-feature/ut/kaws-universe/index.html',
        image: 'https://image.uniqlo.com/UQ/ST3/jp/imagesother/UT/lineup/26fw/kaws/26fw_KAWSUNIVERSE_GL_750_750.jpg',
        subtitle: 'UNIQLO UT 聯名特輯',
        desc: '以「We are better together」為主題，KAWS 特別創作全新地球、月亮與太陽角色。'
      };
    }
    if (i.category === 'top') {
      const preset = PRESET_TOP_CARE_MAP[i.id];
      if (preset) {
        if (!i.material) i.material = preset.material;
        if (!i.careTier && !i.materialEditedByUser) i.careTier = preset.careTier;
      } else if (!i.careTier) {
        i.careTier = inferTopCareTier(i);
      }
    }
    return i;
  });
  return {
    ...base,
    ...parsed,
    profile,
    items: normalizedItems,
    customCategories: Array.isArray(parsed.customCategories) ? parsed.customCategories : [],
    today: Object.assign({}, base.today, parsed.today || {}),
    ootdHistory: Array.isArray(parsed.ootdHistory) ? parsed.ootdHistory : [],
    weatherHistory: (parsed.weatherHistory && typeof parsed.weatherHistory === 'object' && !Array.isArray(parsed.weatherHistory)) ? parsed.weatherHistory : {},
    consumables: Array.isArray(parsed.consumables) && parsed.consumables.length ? parsed.consumables : base.consumables,
    activeTowel: parsed.activeTowel === 'towelB' ? 'towelB' : 'towelA',
    laundry: Object.assign({}, base.laundry, parsed.laundry || {}),
    syncMeta: {
      consumables: Object.assign({}, base.syncMeta.consumables, parsed.syncMeta?.consumables || {})
    },
    wishlist: Array.isArray(parsed.wishlist) ? parsed.wishlist : [],
    styleGallery: Array.isArray(parsed.styleGallery) ? parsed.styleGallery : [],
    haircuts: Array.isArray(parsed.haircuts) ? parsed.haircuts : [],
    skincare: Array.isArray(parsed.skincare) ? parsed.skincare : [],
    geminiApiKey: typeof parsed.geminiApiKey === 'string' ? parsed.geminiApiKey : (localStorage.getItem('gemini_api_key') || ''),
    drafts: Object.assign({}, base.drafts, parsed.drafts || {}),
    sandboxItems: Array.isArray(parsed.sandboxItems) ? parsed.sandboxItems : [],
    sandboxes: Array.isArray(parsed.sandboxes) ? parsed.sandboxes : base.sandboxes,
    deletedItemIds: Array.isArray(parsed.deletedItemIds) ? parsed.deletedItemIds : [],
    deletedKeys: Array.isArray(parsed.deletedKeys) ? parsed.deletedKeys : [],
  };
}

let state = loadState();
window.state = state; // exposed for easy debugging via Safari/Chrome devtools console

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return defaultState();
    return hydrateState(raw);
  } catch (e) {
    console.error('讀取資料失敗，改用預設狀態', e);
    return defaultState();
  }
}

async function loadStateAsync() {
  try {
    const idbData = await idbGet(IDB_KEY);
    if (idbData) {
      const hydrated = hydrateState(idbData);
      Object.keys(state).forEach(k => delete state[k]);
      Object.assign(state, hydrated);
      normalizeLoadedState();
      return;
    }
    // Migration from localStorage if IndexedDB is fresh
    const rawLocal = localStorage.getItem(STORAGE_KEY);
    if (rawLocal) {
      const hydrated = hydrateState(rawLocal);
      Object.keys(state).forEach(k => delete state[k]);
      Object.assign(state, hydrated);
      normalizeLoadedState();
      await idbSet(IDB_KEY, state);
      console.log('Successfully migrated wardrobe state from localStorage to IndexedDB');
    }
  } catch (err) {
    console.error('loadStateAsync failed', err);
  }
}

function normalizeLoadedState() {
  state.items.forEach(item => {
    item.washHistory = Array.isArray(item.washHistory) ? item.washHistory : [];
    item.lastWashedDate = item.lastWashedDate || null;
    item.extraWash = !!item.extraWash;
    if (item.status === 'dirty' && !item.basketAt) item.basketAt = item.lastWornDate || todayStr();
    if (item.status === 'resting' && !item.restingSince) item.restingSince = item.lastWornDate || todayStr();
    if (item.status !== 'dirty') item.basketAt = item.basketAt || null;
    if (item.status !== 'resting') item.restingSince = item.restingSince || null;
  });
  state.wishlist = Array.isArray(state.wishlist) ? state.wishlist : [];
  state.styleGallery = (Array.isArray(state.styleGallery) ? state.styleGallery : [])
    .filter(photo => photo && typeof photo.image === 'string' && photo.image)
    .map(photo => ({ id: photo.id || uid(), image: photo.image, createdAt: photo.createdAt || Date.now() }));
  state.profile = state.profile || {};
  delete state.profile.cardImageScale;
  state.profile.avatar = typeof state.profile.avatar === 'string' ? state.profile.avatar : '';
  state.profile.weather = Object.assign({ city: '中壢', area: '中壢區', latitude: 24.9537, longitude: 121.2257, timezone: 'Asia/Taipei', current: null, updatedAt: 0, tempOffset: 0, tempUnit: 'C', tempDropThreshold: 4, alertEnabled: true, forecast: null, forecastStatus: '' }, state.profile.weather || {});
  if (!state.profile.weather.city || state.profile.weather.latitude == null || state.profile.weather.longitude == null) {
    state.profile.weather.city = '中壢';
    state.profile.weather.area = state.profile.weather.area || '中壢區';
    state.profile.weather.latitude = 24.9537;
    state.profile.weather.longitude = 121.2257;
    state.profile.weather.timezone = state.profile.weather.timezone || 'Asia/Taipei';
  }
  state.profile.outfitLayout = normalizeOutfitLayout(state.profile.outfitLayout);
  state.laundry = Object.assign({ lastWashDate: todayStr(), cycleDays: 2, snoozedUntil: null, history: [] }, state.laundry || {});
  state.laundry.history = Array.isArray(state.laundry.history) ? state.laundry.history : [];
  state.consumables = Array.isArray(state.consumables) ? state.consumables : [];
  state.consumables.forEach(c => {
    c.history = Array.isArray(c.history) ? c.history : [];
    c.laundryPending = !!c.laundryPending;
    c.laundryAt = c.laundryAt || null;
    if (c.id === 'sheets') c.name = '洗床單枕頭套/棉被';
    if (c.id === 'toothbrush') c.name = '換電動牙刷頭';
    if (c.id === 'razor') c.name = '換刮鬍刀片';
    if (c.id === 'towelA' && (!c.image || c.image === 'assets/c-towel.jpg')) c.image = 'assets/c-towel-a.jpg';
    if (c.id === 'towelB' && (!c.image || c.image === 'assets/c-towel.jpg')) c.image = 'assets/c-towel-b.jpg';
  });
  state.drafts = Object.assign({ addItem: null, wishlist: null }, state.drafts || {});
  if (!Array.isArray(state.sandboxes) || state.sandboxes.length === 0) {
    state.sandboxes = [
      {
        id: 'sb_default',
        name: '沙盒 1',
        items: Array.isArray(state.sandboxItems) ? state.sandboxItems : []
      }
    ];
  }
  if (!state.currentSandboxId || !state.sandboxes.some(s => s.id === state.currentSandboxId)) {
    state.currentSandboxId = state.sandboxes[0]?.id || 'sb_default';
  }
  if (!state.activePajama || typeof state.activePajama !== 'object') {
    state.activePajama = null;
  }
  state.pajamaHistory = Array.isArray(state.pajamaHistory) ? state.pajamaHistory : [];
  if (!state.activeSportPants || typeof state.activeSportPants !== 'object') {
    state.activeSportPants = null;
  }
  state.sportPantsHistory = Array.isArray(state.sportPantsHistory) ? state.sportPantsHistory : [];
  if (!state.weatherHistory || typeof state.weatherHistory !== 'object' || Array.isArray(state.weatherHistory)) {
    state.weatherHistory = {};
  }
  if (state.today && state.today.weather === undefined) {
    state.today.weather = null;
  }
}
normalizeLoadedState();

function getCurrentSandbox() {
  if (!Array.isArray(state.sandboxes) || state.sandboxes.length === 0) {
    state.sandboxes = [{ id: 'sb_default', name: '沙盒 1', items: [] }];
    state.currentSandboxId = 'sb_default';
  }
  let sb = state.sandboxes.find(s => s.id === state.currentSandboxId);
  if (!sb) {
    sb = state.sandboxes[0];
    state.currentSandboxId = sb.id;
  }
  if (!Array.isArray(sb.items)) sb.items = [];
  return sb;
}

const HISTORY_LIMIT = 40;
let historyReady = false;
let historySnapshot = null;
let undoStack = [];
let redoStack = [];
let undoViews = [];
let redoViews = [];
let undoLabels = [];
let redoLabels = [];
let lastHistoryAt = 0;
let lastChangedView = 'home';
let activeView = 'home';
let applyingHistory = false;
function cloneState(value) { return JSON.parse(JSON.stringify(value)); }
function stateSignature(value) { return JSON.stringify(value); }

function inferActionLabel(before, after) {
  if (!before || !after) return '資料變更';
  const bItems = before.items || [];
  const aItems = after.items || [];
  if (aItems.length > bItems.length) {
    const added = aItems.find(it => !bItems.some(b => b.id === it.id)) || aItems[aItems.length - 1];
    return added ? `新增單品「${added.name}」` : '新增單品';
  }
  if (aItems.length < bItems.length) {
    const diff = bItems.find(it => !aItems.some(a => a.id === it.id));
    return diff ? `刪除單品「${diff.name}」` : '刪除單品';
  }
  // Check profile name change
  if (before.profile?.name !== after.profile?.name) {
    return `改名「${after.profile?.name || '無'}」`;
  }
  // Item specific diffs
  for (let i = 0; i < aItems.length; i++) {
    const a = aItems[i];
    const b = bItems.find(it => it.id === a.id);
    if (!b) continue;
    if (a.name !== b.name) {
      return `改名「${a.name}」`;
    }
    if (a.image !== b.image) {
      return `更換「${a.name}」照片`;
    }
    if (a.status !== b.status) {
      const statusMap = { clean: '乾淨', resting: '暫存衣架', dirty: '洗衣籃', retired: '典藏' };
      return `「${a.name}」移至${statusMap[a.status] || a.status}`;
    }
    if (a.price !== b.price) {
      return `修改「${a.name}」價格`;
    }
    if (a.color !== b.color || a.colorHex !== b.colorHex) {
      return `修改「${a.name}」顏色`;
    }
    if (a.category !== b.category) {
      return `修改「${a.name}」分類為${categoryLabel(a.category)}`;
    }
    if (a.brand !== b.brand) {
      return `修改「${a.name}」品牌為「${a.brand || '無'}」`;
    }
    if (a.material !== b.material) {
      return `修改「${a.name}」材質`;
    }
    if (a.notes !== b.notes) return `修改「${a.name}」備註`;
    if ((a.washThresholdOverride ?? null) !== (b.washThresholdOverride ?? null)) return `修改「${a.name}」清洗門檻`;
  }
  // Detect tag additions or removals
  const bTags = new Set(bItems.flatMap(i => i.tags || []));
  const aTags = new Set(aItems.flatMap(i => i.tags || []));
  for (const t of aTags) {
    if (!bTags.has(t)) return `新增標籤「${t}」`;
  }
  for (const t of bTags) {
    if (!aTags.has(t)) return `刪除標籤「${t}」`;
  }
  // Detect brand changes
  const bBrands = new Set(bItems.map(i => i.brand).filter(Boolean));
  const aBrands = new Set(aItems.map(i => i.brand).filter(Boolean));
  for (const b of aBrands) {
    if (!bBrands.has(b)) return `新增品牌「${b}」`;
  }
  for (const b of bBrands) {
    if (!aBrands.has(b)) return `刪除品牌「${b}」`;
  }
  const bDirty = bItems.filter(it => it.status === 'dirty').length;
  const aDirty = aItems.filter(it => it.status === 'dirty').length;
  if (aDirty > bDirty) return '單品送洗';
  const bRest = bItems.filter(it => it.status === 'resting').length;
  const aRest = aItems.filter(it => it.status === 'resting').length;
  if (aRest > bRest) return '移至暫存衣架';
  const bRet = bItems.filter(it => it.status === 'retired').length;
  const aRet = aItems.filter(it => it.status === 'retired').length;
  if (aRet > bRet) return '移入典藏';
  if (bRet > aRet) return '恢復自典藏';
  if (JSON.stringify(before.today) !== JSON.stringify(after.today)) {
    const changedSlot = ALL_SLOTS.find(s => before.today[s] !== after.today[s]);
    if (changedSlot) {
      const it = after.today[changedSlot] ? findItem(after.today[changedSlot]) : null;
      return it ? `換上「${it.name}」` : `清除今日${categoryLabel(changedSlot)}`;
    }
    return '更換今日穿搭';
  }
  return '資料修改';
}

function updateHistoryControls() {
  const undo = document.getElementById('btnUndo');
  const redo = document.getElementById('btnRedo');
  if (undo) undo.disabled = undoStack.length === 0;
  if (redo) redo.disabled = redoStack.length === 0;

  const undoDesc = document.getElementById('undoActionDesc');
  const redoDesc = document.getElementById('redoActionDesc');
  if (undoDesc) {
    const lastLabel = undoLabels[undoLabels.length - 1];
    undoDesc.textContent = undoStack.length ? `復原${lastLabel || '上一個變更'}` : '無可復原操作';
  }
  if (redoDesc) {
    const lastLabel = redoLabels[redoLabels.length - 1];
    redoDesc.textContent = redoStack.length ? `重做${lastLabel || '已復原變更'}` : '無可重做操作';
  }
}

function pushHistory(before, actionLabel) {
  const now = Date.now();
  const label = actionLabel || inferActionLabel(before, state) || '變更';
  if (now - lastHistoryAt > 650 || !undoStack.length) {
    undoStack.push(cloneState(before));
    undoViews.push(lastChangedView);
    undoLabels.push(label);
    if (undoStack.length > HISTORY_LIMIT) {
      undoStack.shift();
      undoViews.shift();
      undoLabels.shift();
    }
  } else if (undoLabels.length) {
    undoLabels[undoLabels.length - 1] = label;
  }
  lastHistoryAt = now;
  redoStack = [];
  redoViews = [];
  redoLabels = [];
}

let dbSaveTimer = null;
let dbSavePending = false;
async function persistStateToDB() {
  if (dbSavePending) return;
  dbSavePending = true;
  try {
    const snapshot = cloneState(state);
    await idbSet(IDB_KEY, snapshot);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(snapshot));
    } catch (quotaErr) {
      // Ignored: IndexedDB is our primary persistent store with gigabytes of quota
    }
  } catch (e) {
    console.error('IndexedDB save failed', e);
  } finally {
    dbSavePending = false;
  }
}

function getConsumableSyncValues(source) {
  const find = id => source?.consumables?.find(c => c.id === id);
  const dateOf = item => item?.startDate || item?.history?.[0]?.date || null;
  return {
    laundry: source?.laundry?.lastWashDate || null,
    sheets: dateOf(find('sheets')),
    toothbrush: dateOf(find('toothbrush')),
    razor: dateOf(find('razor')),
  };
}

function saveState(options = {}) {
  if (!options.skipSyncTimestampUpdate) {
    state.syncMeta = state.syncMeta || { consumables: {} };
    state.syncMeta.consumables = state.syncMeta.consumables || {};
    const before = getConsumableSyncValues(historySnapshot || {});
    const after = getConsumableSyncValues(state);
    for (const key of Object.keys(after)) {
      if (before[key] !== after[key]) state.syncMeta.consumables[key] = Date.now();
      else if (!Number.isFinite(Number(state.syncMeta.consumables[key]))) state.syncMeta.consumables[key] = 0;
    }
  }
  const next = cloneState(state);
  const stateChanged = !historySnapshot || stateSignature(historySnapshot) !== stateSignature(next);
  if (historyReady && !applyingHistory && !options.skipHistory) {
    if (stateChanged) pushHistory(historySnapshot, options.action);
  }
  historySnapshot = next;
  if (stateChanged) scheduleAutoCloudSync();
  updateHistoryControls();

  clearTimeout(dbSaveTimer);
  dbSaveTimer = setTimeout(persistStateToDB, 150);
}

function replaceStateFromSnapshot(snapshot) {
  Object.keys(state).forEach(key => delete state[key]);
  Object.assign(state, cloneState(snapshot));
}

function syncHomeThemeColor(isHome, isNight) {
  const themeMeta = document.querySelector('meta[name="theme-color"]');
  // opaque status bar: its colour is the page colour behind it. Day colour only for now (night comes later).
  let color = '#A9CBF8';
  if (activeView === 'wardrobe' && uiWardrobeCat === 'retired') color = '#D8B45B';
  if (themeMeta) themeMeta.setAttribute('content', color);
  document.documentElement.style.setProperty('background-color', color, 'important');
}

function activateView(view) {
  activeView = view;
  document.querySelectorAll('.tab-btn').forEach(b => b.classList.toggle('is-active', b.dataset.view === view));
  document.querySelectorAll('.view').forEach(v => v.classList.toggle('is-active', v.id === 'view-' + view));
  const app = document.getElementById('app');
  const isHome = view === 'home';
  app.classList.toggle('is-home-view', isHome);
  const current = state.profile.weather?.current;
  const isNight = current && current.is_day != null ? Number(current.is_day) === 0 : (new Date().getHours() >= 18 || new Date().getHours() < 6);
  document.documentElement.classList.toggle('home-page', isHome);
  document.documentElement.classList.toggle('night-page', isHome && isNight);
  document.body.classList.toggle('home-page', isHome);
  document.body.classList.toggle('night-page', isHome && isNight);
  const isRetired = view === 'wardrobe' && uiWardrobeCat === 'retired';
  document.getElementById('mainScroll').classList.toggle('is-retired-scroll', isRetired);
  app.classList.toggle('is-retired-view', isRetired);
  syncHomeThemeColor(isHome, isNight);

  window.scrollTo(0, 0);
  document.body.scrollTop = 0;
  document.documentElement.scrollTop = 0;
  document.getElementById('mainScroll').scrollTop = 0;
  syncHomeRackExpansion();
  if (view === 'history') {
    renderHistory();
  } else if (view === 'wardrobe') {
    renderWardrobe();
  } else if (view === 'more') {
    renderHairstyleSection();
    renderSkincareSection();
    renderConsumables();
  } else if (view === 'home') {
    renderHome();
  } else if (view === 'inspiration') {
    renderWishlist();
    setupInspirationCarousel();
  }
}

function restoreHistoryView(view) {
  if (view && document.getElementById('view-' + view)) {
    forceCloseModal({ skipPersist: true });
    activateView(view);
  }
}

function undoState() {
  if (!undoStack.length) return;
  const target = undoStack.pop();
  const targetView = undoViews.pop() || activeView;
  const label = undoLabels.pop() || '變更';
  redoStack.push(cloneState(state));
  redoViews.push(activeView);
  redoLabels.push(label);
  applyingHistory = true;
  replaceStateFromSnapshot(target);
  saveState({ skipHistory: true });
  applyingHistory = false;
  renderAll();
  renderAvatar();
  updateHistoryControls();
  restoreHistoryView(targetView);
  toast(`已還原${label}`);
}

function redoState() {
  if (!redoStack.length) return;
  const target = redoStack.pop();
  const targetView = redoViews.pop() || activeView;
  const label = redoLabels.pop() || '變更';
  undoStack.push(cloneState(state));
  undoViews.push(activeView);
  undoLabels.push(label);
  applyingHistory = true;
  replaceStateFromSnapshot(target);
  saveState({ skipHistory: true });
  applyingHistory = false;
  renderAll();
  renderAvatar();
  updateHistoryControls();
  restoreHistoryView(targetView);
  toast(`已重做${label}`);
}

function ensureNewDay() {
  if (state.today.date === todayStr()) return;
  const hadAny = ALL_SLOTS.some(s => state.today[s]);
  if (state.today.weather && state.today.date) {
    state.weatherHistory = state.weatherHistory || {};
    state.weatherHistory[state.today.date] = state.today.weather;
  }
  if (hadAny) state.ootdHistory.push({ ...state.today });
  state.items.forEach(it => { it.wornToday = false; });
  const fresh = { date: todayStr(), weather: null };
  ALL_SLOTS.forEach(s => { fresh[s] = null; });
  state.today = fresh;
  saveState();
}

/* ---------------------------- Wear / laundry logic ---------------------------- */
function findItem(id) { return state.items.find(i => i.id === id); }
function isPreCutoffDirtyToday(item, now = new Date()) {
  return !!item && item.status === 'dirty' && item.forceBasketToday !== todayStr() && (item.lastWornDate === todayStr() || item.wornToday) && now.getHours() < 20;
}
function getThreshold(category) {
  const t = state.profile.washThresholds || {};
  const v = t[category];
  if (v === null || v === 0) return Infinity; // 0 or null: never mark dirty from wear count alone
  return v ?? 5;
}
function getItemWornDates(item) {
  if (!item) return [];
  const dates = new Set();
  if (Array.isArray(item.wearHistory)) {
    item.wearHistory.forEach(d => { if (typeof d === 'string' && d) dates.add(d); });
  }
  (state.ootdHistory || []).forEach(e => {
    if (!e || !e.date) return;
    for (const slot of ALL_SLOTS) {
      if (e[slot] === item.id) {
        dates.add(e.date);
        break;
      }
    }
  });
  if (state.today && state.today.date) {
    for (const slot of ALL_SLOTS) {
      if (state.today[slot] === item.id) {
        dates.add(state.today.date);
        break;
      }
    }
  }
  const lastWash = item.lastWashedDate || '';
  return Array.from(dates).filter(d => !lastWash || d > lastWash).sort().reverse();
}

function getItemDaysWorn(item) {
  if (!item) return 0;
  const wornDates = getItemWornDates(item);
  return Math.max(wornDates.length, item.wearCount || 0, (item.status === 'dirty' || item.status === 'resting') ? 1 : 0);
}

function computeStatusAfterWear(item) {
  if ((item.wearCount || 0) <= 0) return 'clean';
  const override = item.washThresholdOverride;
  if (override !== null && override !== undefined && Number.isFinite(Number(override)) && Number(override) > 0) {
    return item.wearCount >= Number(override) ? 'dirty' : 'resting';
  }
  const threshold = getThreshold(item.category);
  if (item.category === 'top' || item.category === 'bottom' || item.category === 'pajamaTop' || item.category === 'pajamaBottom') {
    return item.wearCount >= threshold ? 'dirty' : 'resting';
  }
  // outer/shoes/hat/accessory: no "resting" holding stage — clean until the
  // threshold is hit, then straight to dirty. They never populate the temp rack.
  return item.wearCount >= threshold ? 'dirty' : 'clean';
}
function applyWear(itemId) {
  const item = findItem(itemId);
  if (!item || item.wornToday) return;
  const previousStatus = item.status;
  item.forceBasketToday = null;
  item.wearCount = (item.wearCount || 0) + 1;
  item.totalWearCount = (item.totalWearCount || 0) + 1;
  item.lastWornDate = todayStr();
  item.wornToday = true;
  item.wearHistory = item.wearHistory || [];
  item.wearHistory.unshift(todayStr());
  item.status = computeStatusAfterWear(item);
  if (item.status === 'resting' && previousStatus !== 'resting') item.restingSince = todayStr();
  if (item.status === 'dirty' && previousStatus !== 'dirty') item.basketAt = todayStr();
  if (item.status !== 'resting') item.restingSince = null;
}
function revertWear(itemId) {
  const item = findItem(itemId);
  if (!item || !item.wornToday) return;
  item.wearCount = Math.max(0, (item.wearCount || 0) - 1);
  item.totalWearCount = Math.max(0, (item.totalWearCount || 0) - 1);
  item.wornToday = false;
  if (item.wearHistory && item.wearHistory[0] === todayStr()) item.wearHistory.shift();
  item.status = computeStatusAfterWear(item);
  if (item.status === 'resting' && !item.restingSince) item.restingSince = item.lastWornDate || todayStr();
  if (item.status !== 'dirty') item.basketAt = null;
  if (item.status !== 'resting') item.restingSince = null;
}
function setTodaySlot(slot, itemId) {
  const prev = state.today[slot];
  if (prev === itemId) return;
  if (prev) revertWear(prev);
  state.today[slot] = itemId;
  if (itemId) applyWear(itemId);
  saveState();
  renderHome();
  renderWardrobe();
  renderHistory();
}
function recordLaundryEvent(date = todayStr(), options = {}) {
  state.laundry = state.laundry || { lastWashDate: date, cycleDays: 2, snoozedUntil: null, history: [] };
  state.laundry.history = Array.isArray(state.laundry.history) ? state.laundry.history : [];
  const boostedIds = Array.from(new Set(
    (options.boostedItemIds || (options.extraWash && options.itemId ? [options.itemId] : [])).filter(Boolean)
  ));
  const consumableIds = Array.from(new Set((options.consumableIds || []).filter(Boolean)));
  const index = state.laundry.history.findIndex(entry => (typeof entry === 'string' ? entry : entry?.date) === date);
  if (index < 0) {
    if (!boostedIds.length && !consumableIds.length) { state.laundry.history.unshift(date); return; }
    const entry = { date };
    if (boostedIds.length) entry.extraWashItemIds = boostedIds;
    if (consumableIds.length) entry.laundryConsumableIds = consumableIds;
    state.laundry.history.unshift(entry);
    return;
  }
  if (!boostedIds.length && !consumableIds.length) return;
  const existing = state.laundry.history[index];
  const entry = typeof existing === 'string' ? { date: existing } : (existing || { date });
  if (boostedIds.length) entry.extraWashItemIds = Array.from(new Set([...(entry.extraWashItemIds || []), ...boostedIds]));
  if (consumableIds.length) entry.laundryConsumableIds = Array.from(new Set([...(entry.laundryConsumableIds || []), ...consumableIds]));
  state.laundry.history[index] = entry;
}
function laundryHistoryDates() {
  return new Set((state.laundry?.history || []).map(entry => typeof entry === 'string' ? entry : entry?.date).filter(Boolean));
}
function laundryExtraWashDates() {
  return new Set((state.laundry?.history || [])
    .filter(entry => typeof entry !== 'string' && Array.isArray(entry?.extraWashItemIds) && entry.extraWashItemIds.length)
    .map(entry => entry.date).filter(Boolean));
}
function syncLatestLaundryDate() {
  state.laundry = state.laundry || { lastWashDate: todayStr(), cycleDays: 2, snoozedUntil: null, history: [] };
  const dates = (state.laundry?.history || [])
    .map(e => typeof e === 'string' ? e : e?.date)
    .filter(Boolean)
    .sort();
  if (dates.length) {
    state.laundry.lastWashDate = dates[dates.length - 1];
  }
}
function recordItemWash(item, date = todayStr()) {
  if (!item) return;
  const extraWash = !!item.extraWash;
  item.washHistory = item.washHistory || [];
  item.washHistory.unshift({ date, basketAt: item.basketAt || null, extraWash });
  recordLaundryEvent(date, { itemId: item.id, extraWash });
  item.lastWashedDate = date;
  item.wearCount = 0;
  item.status = 'clean';
  item.basketAt = null;
  item.restingSince = null;
  item.wornToday = false;
  item.extraWash = false;
}
function markItemClean(itemId) {
  const item = findItem(itemId);
  if (!item) return;
  recordItemWash(item);
  saveState();
  renderAll();
  toast(`${item.name} 已記錄清洗日期`);
}
function sendToBasketNow(itemId) {
  const item = findItem(itemId);
  if (!item) return;
  if (item.status !== 'dirty') item.basketAt = todayStr();
  item.status = 'dirty';
  item.forceBasketToday = todayStr();
  item.restingSince = null;
  saveState();
  renderAll();
  renderNotifications();
  toast(`${item.name} 已丟進洗衣籃`);
}
function sendToTempRackNow(itemId) {
  const item = findItem(itemId);
  if (!item) return;
  item.status = 'resting';
  item.restingSince = todayStr();
  item.basketAt = null;
  saveState({ action: `將「${item.name}」移至暫存衣架` });
  renderAll();
  toast(`已將「${item.name}」移至暫存衣架`);
}
function toggleExtraWash(itemId) {
  const item = findItem(itemId);
  if (!item || !['resting', 'dirty'].includes(item.status)) return;
  item.extraWash = !item.extraWash;
  saveState();
  renderAll();
  const activeModal = document.querySelector('.modal-sheet.is-active')?.id;
  if (activeModal === 'modal-laundry') openLaundryModal();
  if (activeModal === 'modal-rack-overview') openRackOverview();
  toast(item.extraWash ? `${item.name} 已標記加強清洗` : `${item.name} 已取消加強清洗`);
}
function wearOnceMore(itemId) {
  // "再穿一次": don't wash it yet — temporarily un-flag dirty so it's
  // selectable in the try-on picker again. wearCount is untouched, so the
  // next actual wear will very likely push it straight back to dirty.
  const item = findItem(itemId);
  if (!item) return;
  item.status = 'resting';
  item.forceBasketToday = null;
  item.restingSince = todayStr();
  item.basketAt = null;
  saveState();
  renderAll();
  toast(`${item.name} 可以再穿一次`);
}
function retireItem(itemId) {
  const item = findItem(itemId);
  if (!item) return;
  item.status = 'retired';
  saveState();
  renderAll();
  toast(`${item.name} 已移入典藏`);
}
function restoreItem(itemId) {
  const item = findItem(itemId);
  if (!item) return;
  item.status = 'clean';
  saveState();
  renderAll();
  toast(`${item.name} 已回到衣櫥`);
}
function deleteItemPermanently(itemId) {
  state.items = state.items.filter(i => i.id !== itemId);
  state.deletedItemIds = state.deletedItemIds || [];
  if (!state.deletedItemIds.includes(itemId)) {
    state.deletedItemIds.push(itemId);
    if (state.deletedItemIds.length > 500) state.deletedItemIds = state.deletedItemIds.slice(-500);
  }
  try { localStorage.setItem('wm_pending_delete_v1', '1'); } catch (_) {}
  clearNewItemId(itemId);
  ALL_SLOTS.forEach(s => { if (state.today[s] === itemId) state.today[s] = null; });
  if (state.activePajama?.id === itemId) state.activePajama = null;
  if (state.activeSportPants?.id === itemId) state.activeSportPants = null;
  saveState({ action: '永久刪除單品' });
  renderAll();
  scheduleAutoCloudSync(300);
}
function importSeedItems() {
  if (typeof SEED_ITEMS === 'undefined' || !Array.isArray(SEED_ITEMS) || !SEED_ITEMS.length) {
    toast('找不到舊衣物清單資料，請確認網頁有完整載入（可以試著重新整理一次）');
    return;
  }
  const byId = new Map(state.items.map(i => [i.id, i]));
  let added = 0, pricePatched = 0;
  SEED_ITEMS.forEach(seed => {
    const existing = byId.get(seed.id);
    if (!existing) {
      state.items.push(JSON.parse(JSON.stringify(seed)));
      added++;
    } else if ((existing.price === null || existing.price === undefined) && seed.price != null) {
      // narrow, safe backfill: only touches items that are STILL missing a price
      // (an earlier import bug dropped prices) — never overwrites a price you've
      // since set yourself.
      existing.price = seed.price;
      pricePatched++;
    }
  });
  saveState();
  renderAll();
  const parts = [];
  if (added) parts.push(`已匯入 ${added} 件舊衣物`);
  if (pricePatched) parts.push(`補上 ${pricePatched} 件的價格`);
  toast(parts.length ? parts.join('，') : '這些衣物已經在衣櫥裡了');
}

/* ---------------------------- Consumables logic ---------------------------- */
function daysUsed(c) { return Math.max(0, daysBetween(c.startDate, todayStr())); }
function isOverdue(c) { return c.cycleDays !== null && c.cycleDays > 0 && daysUsed(c) >= c.cycleDays; }
function isTowelId(id) { return id === 'towelA' || id === 'towelB'; }
function isLaundryConsumable(c) { return !!c && (isTowelId(c.id) || c.id === 'sheets'); }
function getPendingLaundryConsumables() {
  return (state.consumables || []).filter(c => isLaundryConsumable(c) && c.laundryPending);
}
function sendConsumableToLaundry(id) {
  const c = state.consumables.find(x => x.id === id);
  if (!c || !isLaundryConsumable(c) || c.laundryPending) return;
  c.laundryPending = true;
  c.laundryAt = todayStr();
  if (isTowelId(id) && state.activeTowel === id) {
    const otherId = id === 'towelA' ? 'towelB' : 'towelA';
    const other = state.consumables.find(x => x.id === otherId);
    state.activeTowel = otherId;
    if (other) other.startDate = todayStr();
  }
  saveState();
  renderAll();
  const currentSheet = document.querySelector('.modal-sheet.is-active:not(.is-behind)') || document.querySelector('.modal-sheet.is-active');
  if (currentSheet?.id === 'modal-rack-overview') {
    openRackOverview();
  } else {
    closeModal();
  }
  toast(`${c.name} 已放入洗衣籃，等待清洗中`);
}
function handleConsumableReset(id) {
  const c = state.consumables.find(x => x.id === id);
  if (!c) return;
  if (isTowelId(id)) {
    const isActive = state.activeTowel === id;
    if (isActive) {
      c.history.unshift({ date: c.startDate });
      const other = id === 'towelA' ? 'towelB' : 'towelA';
      state.activeTowel = other;
      const otherC = state.consumables.find(x => x.id === other);
      otherC.startDate = todayStr();
      toast(`${c.name} 已丟進洗衣籃，換 ${otherC.name} 開始使用`);
    } else {
      state.activeTowel = id;
      c.startDate = todayStr();
      toast(`已切換為使用 ${c.name}`);
    }
  } else {
    c.history.unshift({ date: c.startDate });
    c.startDate = todayStr();
    toast(`${c.name} 已重新計算週期`);
  }
  saveState();
  renderConsumables();
  renderWishlist();
  renderNotifications();
}

/* ---------------------------- Laundry day (whole-basket cadence) ---------------------------- */
function nextWashDate() {
  const natural = addDays(state.laundry.lastWashDate, state.laundry.cycleDays);
  if (state.laundry.snoozedUntil && state.laundry.snoozedUntil > natural) return state.laundry.snoozedUntil;
  return natural;
}
function isLaundryDueToday() { return nextWashDate() <= todayStr(); }
function completeConsumableLaundry(c, date = todayStr()) {
  if (!c) return;
  c.history = Array.isArray(c.history) ? c.history : [];
  c.history.unshift({ date: c.laundryAt || date, washedDate: date, status: 'washed' });
  c.lastWashedDate = date;
  c.startDate = date;
  c.laundryPending = false;
  c.laundryAt = null;
}
async function syncLaundryDiaryTag(date, washed = true) {
  const key = 'wm_pending_laundry_diary_tags_v1';
  const pending = (() => { try { return JSON.parse(localStorage.getItem(key) || '[]'); } catch (_) { return []; } })();
  const event = { date, washed: !!washed };
  if (!navigator.onLine) {
    const next = pending.filter(item => item.date !== date);
    next.push(event);
    localStorage.setItem(key, JSON.stringify(next));
    return false;
  }
  try {
    const response = await fetch(`${CLOUDFLARE_WORKER_URL}/api/laundry-diary-sync`, {
      method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(event)
    });
    const result = await response.json();
    if (!response.ok || !result.success) throw new Error(result.error || `HTTP ${response.status}`);
    localStorage.setItem(key, JSON.stringify(pending.filter(item => item.date !== date)));
    return true;
  } catch (error) {
    const next = pending.filter(item => item.date !== date);
    next.push(event);
    localStorage.setItem(key, JSON.stringify(next));
    console.warn('洗衣日記同步失敗，已保留待重試：', error);
    return false;
  }
}

async function retryPendingLaundryDiaryTags() {
  const key = 'wm_pending_laundry_diary_tags_v1';
  if (!navigator.onLine) return;
  let pending = [];
  try { pending = JSON.parse(localStorage.getItem(key) || '[]'); } catch (_) {}
  for (const event of pending) {
    const ok = await syncLaundryDiaryTag(event.date, event.washed);
    if (!ok) break;
  }
}

function completeLaundryDone(targetDate = todayStr()) {
  const dirtyItems = state.items.filter(item => item.status === 'dirty' && !isPreCutoffDirtyToday(item));
  const pendingConsumables = getPendingLaundryConsumables();
  dirtyItems.forEach(item => recordItemWash(item, targetDate));
  pendingConsumables.forEach(c => completeConsumableLaundry(c, targetDate));
  recordLaundryEvent(targetDate, {
    boostedItemIds: dirtyItems.filter(i => i.extraWash).map(i => i.id),
    consumableIds: pendingConsumables.map(c => c.id)
  });
  if (!state.laundry.lastWashDate || targetDate >= state.laundry.lastWashDate) {
    state.laundry.lastWashDate = targetDate;
  }
  state.laundry.snoozedUntil = null;
  syncLatestLaundryDate();
  saveState();
  renderAll();
  syncLaundryDiaryTag(targetDate, true).then(ok => {
    if (ok) toast(`Notion 已同步 ${formatDayWithWeekday(targetDate)} 日記與生活標籤`);
  });
  toast(`已記錄 ${formatDayWithWeekday(targetDate)} 洗衣服完成`);
}
function markLaundryDone(targetDate = todayStr()) {
  const boostedItems = state.items.filter(item => item.status === 'dirty' && !isPreCutoffDirtyToday(item) && item.extraWash);
  if (boostedItems.length) {
    const names = boostedItems.slice(0, 8).map(item => item.name).join('、');
    const suffix = boostedItems.length > 8 ? ` 等 ${boostedItems.length} 件` : '';
    openConfirm('確認洗好了嗎？', `以下單品已標記「加強清洗」：${names}${suffix}。確認後會把加強清洗註記寫入單品歷史與洗衣歷史（日期：${formatDayWithWeekday(targetDate)}）。`, [
      { label: '先不要', kind: 'secondary', returnTo: 'modal-laundry' },
      { label: '確認洗好了', kind: 'primary', onClick: () => completeLaundryDone(targetDate) },
    ]);
    return false;
  }
  completeLaundryDone(targetDate);
  return true;
}
function postponeLaundry() {
  // postpone relative to *today* when overdue, not from a stale past date —
  // otherwise "postpone one day" from a week-overdue date doesn't actually
  // push the reminder past today at all.
  const base = nextWashDate() > todayStr() ? nextWashDate() : todayStr();
  state.laundry.snoozedUntil = addDays(base, 1);
  saveState();
  renderNotifications();
  toast('已延後一天洗衣');
}

/* ---------------------------- Notifications (derived) ---------------------------- */
function getNotifications() {
  const list = [];
  const dirtyItems = state.items.filter(i => i.status === 'dirty' && !isPreCutoffDirtyToday(i));
  // Laundry is a basket-level task. Do not create one stale notification per
  // item; the single laundry reminder always opens the basket where the user
  // can mark the load done or postpone it.
  state.consumables.forEach(c => {
    if (c.laundryPending) return;
    if (isTowelId(c.id) && state.activeTowel !== c.id) return; // standby towel: no reminder
    if (isOverdue(c)) list.push({ type: 'consumable', id: c.id, text: `${c.name} 已經用了 ${daysUsed(c)} 天，該更換了`, icon: c.icon });
  });
  const weather = state.profile.weather || {};
  const currentTemp = Number(weather.current?.temperature_2m);
  const tomorrowMin = Number(weather.forecast?.tomorrowMin);
  const threshold = Math.max(1, Number(weather.tempDropThreshold) || 4);
  const drop = currentTemp - tomorrowMin;
  if (weather.alertEnabled !== false && weather.forecast?.tomorrowMin != null && Number.isFinite(currentTemp) && Number.isFinite(tomorrowMin) && drop >= threshold) {
    const dTom = new Date();
    dTom.setDate(dTom.getDate() + 1);
    const tomWeek = ['日', '一', '二', '三', '四', '五', '六'][dTom.getDay()];
    list.push({ type: 'weather', id: 'weather-drop', icon: 'cloud', text: `${weatherAreaLabel(weather)} 明天（${tomWeek}）明顯降溫，預報低溫 ${tomorrowMin}°C（較目前低 ${Math.round(drop)}°C）`, currentTemp, tomorrowMin, drop: Math.round(drop), location: weatherAreaLabel(weather), weatherCode: weather.current?.weather_code });
  }
  const pendingConsumables = getPendingLaundryConsumables();
  const laundrySnoozed = !!state.laundry?.snoozedUntil && state.laundry.snoozedUntil > todayStr();
  const washedToday = state.laundry?.lastWashDate === todayStr() || laundryHistoryDates().has(todayStr());
  if (!laundrySnoozed && !washedToday && (dirtyItems.length || isLaundryDueToday() || pendingConsumables.length)) {
    list.push({ type: 'laundry', id: 'laundry', text: '今天該洗衣服了', icon: 'basket' });
  }
  return list;
}

/* ============================================================
   RENDER
   ============================================================ */
function renderAll() {
  ensureNewDay();
  renderHeader();
  renderHome();
  renderHistory();
  renderWardrobe();
  renderConsumables();
  renderHairstyleSection();
  renderNotifications();
  renderWishlist();
  renderAvatar();
  if (document.getElementById('modal-rack-overview')?.classList.contains('is-active')) {
    openRackOverview();
  }
  if (document.getElementById('modal-laundry')?.classList.contains('is-active')) {
    renderLaundryOverview();
  }
}

function renderHeader() {
  document.getElementById('headerDate').textContent = fmtHeaderDate();
  document.getElementById('headerGreeting').textContent = state.profile.name ? `哈囉，${state.profile.name}` : '哈囉';
  const current = state.profile.weather?.current;
  const isNight = current && current.is_day != null ? Number(current.is_day) === 0 : (new Date().getHours() >= 18 || new Date().getHours() < 6);
  const app = document.getElementById('app');
  app.classList.toggle('is-night-view', isNight);
  document.documentElement.classList.toggle('night-page', isNight && document.documentElement.classList.contains('home-page'));
  document.body.classList.toggle('night-page', isNight && document.body.classList.contains('home-page'));
  syncHomeThemeColor(activeView === 'home', isNight);
  const sceneSky = document.getElementById('sceneSky');
  const weatherCode = Number(current?.weather_code);
  const rainCodes = [51, 53, 55, 56, 57, 61, 63, 65, 66, 67, 80, 81, 82, 95, 96, 99];
  const snowCodes = [71, 73, 75, 77, 85, 86];
  const cloudyCodes = [2, 3, 45, 48];
  const isRain = rainCodes.includes(weatherCode);
  const isSnow = snowCodes.includes(weatherCode);
  const isCloudy = cloudyCodes.includes(weatherCode);
  sceneSky?.classList.toggle('is-night', isNight);
  sceneSky?.classList.toggle('is-rain', isRain);
  sceneSky?.classList.toggle('is-snow', isSnow);
  sceneSky?.classList.toggle('is-cloudy', isCloudy);
  sceneSky?.classList.toggle('is-clear', !isRain && !isSnow && !isCloudy);
  renderWeather();
}

function itemPhotoStyle(item) {
  return item.image ? `background-image:url('${item.image}');background-repeat:no-repeat;background-position:center;background-size:contain;background-color:transparent;` : 'background-color:transparent;';
}

const transparentCleanCache = new Map();
function cleanTransparentImage(imgUrl, callback) {
  if (callback) callback(imgUrl, false);
}

const trimBoundsCache = new Map();
function getImageTrimBounds(imgUrl, callback) {
  if (!imgUrl) return;
  if (trimBoundsCache.has(imgUrl)) {
    callback(trimBoundsCache.get(imgUrl));
    return;
  }
  const img = new Image();
  img.crossOrigin = 'anonymous';
  img.onload = () => {
    try {
      const cvs = document.createElement('canvas');
      const w = 100, h = Math.round(100 * (img.naturalHeight / img.naturalWidth || 1));
      cvs.width = w; cvs.height = h;
      const ctx = cvs.getContext('2d');
      ctx.drawImage(img, 0, 0, w, h);
      const data = ctx.getImageData(0, 0, w, h).data;
      let minX = w, maxX = 0, minY = h, maxY = 0;
      let found = false;
      for (let y = 0; y < h; y++) {
        for (let x = 0; x < w; x++) {
          const idx = (y * w + x) * 4;
          const a = data[idx + 3];
          const r = data[idx], g = data[idx+1], b = data[idx+2];
          if (a > 25 && !(r > 246 && g > 246 && b > 246)) {
            found = true;
            if (x < minX) minX = x;
            if (x > maxX) maxX = x;
            if (y < minY) minY = y;
            if (y > maxY) maxY = y;
          }
        }
      }
      if (found && ((maxX - minX + 1) / w < 0.3 || (maxY - minY + 1) / h < 0.3)) {
        // content looks suspiciously tiny: probably a white garment. Fall back to alpha-only bounds.
        minX = w; maxX = 0; minY = h; maxY = 0;
        for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
          if (data[(y * w + x) * 4 + 3] > 25) {
            if (x < minX) minX = x; if (x > maxX) maxX = x;
            if (y < minY) minY = y; if (y > maxY) maxY = y;
          }
        }
      }
      if (found) {
        const bounds = {
          padTop: minY / h,
          padBottom: (h - 1 - maxY) / h,
          contentWidth: (maxX - minX + 1) / w,
          contentHeight: (maxY - minY + 1) / h
        };
        trimBoundsCache.set(imgUrl, bounds);
        callback(bounds);
      }
    } catch(e) {
      // ignore cross-origin security errors gracefully
    }
  };
  img.src = imgUrl;
}
// Shared item-card presentation primitives. Keep context-specific actions in the
// caller; these helpers only render safe, consistent identity/photo markup.
function itemPhotoMarkup(item) {
  if (!item.image) return thumbInner(item);
  let backThumbHtml = '';
  if (item.imageBack) {
    backThumbHtml = `<span class="item-photo-back-thumb"><img src="${escapeHtml(item.imageBack)}" alt="" loading="lazy" decoding="async"></span>`;
  }
  return `<img class="item-photo-image" src="${escapeHtml(item.image)}" alt="" loading="eager" decoding="async">${backThumbHtml}`;
}
function itemCardBrandMarkup(item, size = 'tiny') {
  return `<p class="item-brand${item.brand ? '' : ' is-empty'}">${item.brand ? `${brandIconMarkup(item, size)}<span>${escapeHtml(item.brand)}</span>` : '&nbsp;'}</p>`;
}
function itemCardNameMarkup(name) {
  return `<p class="item-name">${escapeHtml(name || '')}</p>`;
}
function calendarPhotoStyle(item) {
  const pos = item?.category === 'bottom' ? 'center top' : 'center bottom';
  return item?.image ? `background-image:url('${item.image}');background-repeat:no-repeat;background-position:${pos};background-size:contain;background-color:transparent;` : 'background-color:transparent;';
}
function thumbInner(item) {
  return item.image ? '' : (categoryIcon(item.category) || '');
}

const SIMPLE_ICONS_SLUGS_URL = 'https://raw.githubusercontent.com/simple-icons/simple-icons/develop/slugs.md';
const SIMPLE_ICONS_CDN_URL = 'https://cdn.simpleicons.org/';
const BRAND_NAME_ALIASES = {
  '優衣庫': 'Uniqlo', 'ユニクロ': 'Uniqlo', '極優': 'GU', '無印良品': 'Muji', '耐吉': 'Nike', '愛迪達': 'Adidas',
  '匡威': 'Converse', '新百倫': 'New Balance', '彪馬': 'Puma', '北面': 'The North Face',
  '迪卡儂': 'Decathlon', '古馳': 'Gucci', '香奈兒': 'Chanel', '路易威登': 'Louis Vuitton',
};
const LOCAL_BRANDS = [
  ["lativ", "lativ", "lativ.com.tw"],
  ["NET", "net,net服飾", "net-fashion.com"],
  ["GU", "gu,極優", "gu-global.com"],
  ["UNIQLO", "uniqlo,優衣庫,ユニクロ", "uniqlo.com"],
  ["MUJI 無印良品", "muji,無印良品,無印", "muji.com"],
  ["Hang Ten", "hangten,hang ten", "hangten.com.tw"],
  ["Life8", "life8,life 8", "life8.com.tw"],
  ["GIORDANO 佐丹奴", "giordano,佐丹奴", "giordano.com"],
  ["PAZZO", "pazzo", "pazzo.com.tw"],
  ["SPAO", "spao", "spao.com"],
  ["iROO", "iroo", "iroo.com.tw"],
  ["OB 嚴選", "ob,ob嚴選,嚴選", "obdesign.com.tw"],
  ["Gap", "gap,蓋璞", "gap.com"],
  ["ZARA", "zara", "zara.com"],
  ["H&M", "h&m,hm,hennes", "hm.com"],
  ["COS", "cos", "cos.com"],
  ["A.P.C.", "apc,a.p.c", "apc.fr"],
  ["Levi's", "levis,levi's,李維斯", "levi.com"],
  ["Lee", "lee", "lee.com"],
  ["Wrangler", "wrangler,威格", "wrangler.com"],
  ["Dickies", "dickies", "dickies.com"],
  ["Carhartt", "carhartt,卡哈特", "carhartt.com"],
  ["Stüssy", "stussy,斯圖西", "stussy.com"],
  ["A BATHING APE", "bape,a bathing ape,猿人頭", "bape.com"],
  ["Champion", "champion,冠軍", "champion.com"],
  ["FILA", "fila,斐樂", "fila.com"],
  ["Kappa", "kappa", "kappa.com"],
  ["Lacoste", "lacoste,鱷魚", "lacoste.com"],
  ["Polo Ralph Lauren", "polo,ralph lauren,拉夫勞倫", "ralphlauren.com"],
  ["Tommy Hilfiger", "tommy,湯米", "tommy.com"],
  ["Calvin Klein", "ck,calvin klein", "calvinklein.com"],
  ["Nautica", "nautica", "nautica.com"],
  ["Columbia", "columbia,哥倫比亞", "columbia.com"],
  ["Jack Wolfskin", "jack wolfskin,飛狼", "jack-wolfskin.com"],
  ["Arc'teryx", "arcteryx,始祖鳥", "arcteryx.com"],
  ["Patagonia", "patagonia,巴塔哥尼亞", "patagonia.com"],
  ["The North Face", "north face,tnf,北面", "thenorthface.com"],
  ["montbell", "montbell,mont-bell", "montbell.jp"],
  ["DESCENTE", "descente,迪桑特", "descente.com"],
  ["Mizuno", "mizuno,美津濃", "mizuno.com"],
  ["ASICS", "asics,亞瑟士", "asics.com"],
  ["Onitsuka Tiger", "onitsuka tiger,鬼塚虎", "onitsukatiger.com"],
  ["Skechers", "skechers,斯凱奇", "skechers.com"],
  ["Crocs", "crocs,卡駱馳", "crocs.com"],
  ["Vans", "vans,范斯", "vans.com"],
  ["Converse", "converse,匡威", "converse.com"],
  ["New Balance", "nb,new balance,紐巴倫,新百倫", "newbalance.com"],
  ["Nike", "nike,耐吉", "nike.com"],
  ["adidas", "adidas,愛迪達", "adidas.com"],
  ["PUMA", "puma,彪馬", "puma.com"],
  ["Reebok", "reebok,銳跑", "reebok.com"],
  ["Under Armour", "ua,under armour,安德瑪", "underarmour.com"],
  ["Timberland", "timberland,踢不爛", "timberland.com"],
  ["Dr. Martens", "dr martens,馬汀", "drmartens.com"],
  ["Birkenstock", "birkenstock,勃肯", "birkenstock.com"],
  ["BEAMS", "beams", "beams.co.jp"],
  ["UNITED ARROWS", "united arrows,綠標", "united-arrows.co.jp"],
  ["PORTER", "porter,吉田", "yoshidakaban.com"],
  ["DECATHLON 迪卡儂", "decathlon,迪卡儂", "decathlon.com.tw"],
];
const BRAND_FAVICON_URL = domain => `https://www.google.com/s2/favicons?domain=${encodeURIComponent(domain)}&sz=128`;
function normalizeBrandText(s) { return String(s || '').toLowerCase().replace(/[\s\-_.'’·&]/g, ''); }
function findLocalBrandMatches(query) {
  const q = normalizeBrandText(query);
  if (!q) return [];
  return LOCAL_BRANDS.map(([name, aliases, domain]) => {
    const names = [name, ...aliases.split(',')].map(normalizeBrandText);
    const score = Math.min(...names.map(n => n === q ? 0 : n.startsWith(q) ? 1 : n.includes(q) ? 2 : q.includes(n) && n.length > 1 ? 3 : 99));
    return { name, slug: domain, iconUrl: BRAND_FAVICON_URL(domain), score, local: true };
  }).filter(m => m.score < 99).sort((x, y) => x.score - y.score).slice(0, 6);
}
let brandIconCatalog = null;
let brandIconCatalogPromise = null;
let pendingBrandIcon = null;
let pendingBrandName = '';
function brandIconMarkup(item, size = 'tiny') {
  if (!item?.brandIcon) return '';
  return `<span class="brand-icon brand-icon-${size}"><img src="${escapeHtml(item.brandIcon)}" alt="" loading="lazy"></span>`;
}
function parseBrandSlugCatalog(markdown) {
  return String(markdown || '').split('\n').map(line => {
    const match = line.match(/^\|\s*([^|]+?)\s*\|\s*`([^`]+)`\s*\|/);
    return match ? { name: match[1].trim().replace(/`/g, ''), slug: match[2].trim() } : null;
  }).filter(Boolean);
}
async function loadBrandIconCatalog() {
  if (brandIconCatalog) return brandIconCatalog;
  if (!brandIconCatalogPromise) brandIconCatalogPromise = fetch(SIMPLE_ICONS_SLUGS_URL).then(r => { if (!r.ok) throw new Error('brand catalog failed'); return r.text(); }).then(parseBrandSlugCatalog).then(list => { brandIconCatalog = list; return list; });
  return brandIconCatalogPromise;
}
function brandSearchTerms(query) {
  const q = String(query || '').trim();
  const alias = BRAND_NAME_ALIASES[q] || '';
  return Array.from(new Set([q, alias, q.toLowerCase()].filter(Boolean)));
}
function findBrandIconMatches(query, catalog) {
  const terms = brandSearchTerms(query).map(t => t.toLowerCase());
  return catalog.map(entry => {
    const name = entry.name.toLowerCase();
    const score = Math.min(...terms.map(term => name === term ? 0 : name.startsWith(term) ? 1 : name.includes(term) ? 2 : 99));
    return { ...entry, score };
  }).filter(entry => entry.score < 99).sort((a, b) => a.score - b.score || a.name.localeCompare(b.name)).slice(0, 8);
}
function renderBrandSelectedPreview() {
  const preview = document.getElementById('brandSelectedPreview');
  if (preview) { preview.classList.add('is-hidden'); preview.innerHTML = ''; }
  const iconWrap = document.getElementById('brandInlineIcon');
  const shell = document.getElementById('brandInputShell');
  const clear = document.getElementById('btnClearBrand');
  const input = document.getElementById('fieldBrand');
  const hasIcon = !!pendingBrandIcon;
  if (iconWrap) {
    iconWrap.innerHTML = hasIcon ? brandIconMarkup({ brandIcon: pendingBrandIcon }, 'medium') : '';
    iconWrap.classList.toggle('is-hidden', !hasIcon);
  }
  if (shell) shell.classList.toggle('has-brand-icon', hasIcon);
  if (clear) clear.hidden = !(input?.value || pendingBrandName || pendingBrandIcon);
}

async function searchBrandIcons() {
  const input = document.getElementById('fieldBrand');
  const results = document.getElementById('brandSearchResults');
  const status = document.getElementById('brandSearchStatus');
  const query = input?.value.trim();
  if (!results || !status || !query) { if (status) status.textContent = '請先輸入品牌名稱。'; return; }
  results.innerHTML = '<p class="settings-helper">搜尋品牌圖示中…</p>';
  status.textContent = '正在從網路尋找品牌圖示…';
  try {
    let simple = [];
    try { simple = findBrandIconMatches(query, await loadBrandIconCatalog()).map(m => ({ ...m, iconUrl: `${SIMPLE_ICONS_CDN_URL}${encodeURIComponent(m.slug)}` })); } catch (e) {}
    const local = findLocalBrandMatches(query);
    const seen = new Set(local.map(m => normalizeBrandText(m.name)));
    const matches = local.concat(simple.filter(m => !seen.has(normalizeBrandText(m.name)))).slice(0, 10);
    results.innerHTML = matches.length ? matches.map((match, index) => `<button type="button" class="brand-search-result" data-brand-index="${index}"><span class="brand-icon brand-icon-small"><img src="${escapeHtml(match.iconUrl)}" alt="" loading="lazy"></span><span><b>${escapeHtml(match.name)}</b><small>${escapeHtml(match.slug)}</small></span></button>`).join('') : '<p class="settings-helper">找不到相符圖示，仍可保存品牌文字。</p>';
    results._matches = matches;
    status.textContent = matches.length ? `找到 ${matches.length} 個相符品牌，點選一個即可套用。` : '沒有相符圖示；品牌名稱仍會正常保存。';
  } catch (error) {
    results.innerHTML = '<p class="settings-helper">品牌圖示搜尋暫時無法連線，仍可保存品牌文字。</p>';
    status.textContent = '搜尋失敗，請稍後再試。品牌欄位仍可正常保存。';
  }
}
function syncBrandForm(brand, brandIcon) {
  const input = document.getElementById('fieldBrand');
  const results = document.getElementById('brandSearchResults');
  const status = document.getElementById('brandSearchStatus');
  if (input) input.value = brand || '';
  pendingBrandName = brand || '';
  pendingBrandIcon = brandIcon || null;
  if (results) { results.innerHTML = ''; results._matches = []; }
  if (status) status.textContent = brandIcon ? '已載入這件單品的品牌圖示。' : '輸入品牌名稱後搜尋官方風格圖示。';
  renderBrandSelectedPreview();
}

function renderEstablishedBrandChips() {
  const wrap = document.getElementById('brandEstablishedWrap');
  const chips = document.getElementById('brandEstablishedChips');
  if (!wrap || !chips) return;
  const brandMap = new Map();
  state.items.forEach(it => {
    const b = (it.brand || '').trim();
    if (b && !brandMap.has(b.toLowerCase())) {
      brandMap.set(b.toLowerCase(), { brand: b, brandIcon: it.brandIcon });
    }
  });
  const list = Array.from(brandMap.values());
  if (list.length > 0) {
    wrap.hidden = false;
    chips.innerHTML = list.map(b => `
      <button type="button" class="brand-chip" data-brand="${escapeHtml(b.brand)}">
        ${b.brandIcon ? brandIconMarkup(b, 'tiny') : ''}
        <span>${escapeHtml(b.brand)}</span>
      </button>
    `).join('');
    chips.querySelectorAll('.brand-chip').forEach(btn => {
      btn.addEventListener('click', () => {
        const brandName = btn.dataset.brand;
        const found = list.find(x => x.brand === brandName);
        document.getElementById('fieldBrand').value = brandName;
        pendingBrandName = brandName;
        pendingBrandIcon = found?.brandIcon || null;
        formDirty = true;
        renderBrandSelectedPreview();
      });
    });
  } else {
    wrap.hidden = true;
  }
}

function renderAvatar() {
  const img = document.getElementById('avatarImage');
  const fallback = document.getElementById('avatarFallback');
  const btn = document.getElementById('btnSettings');
  const src = state.profile.avatar || '';
  if (img && fallback && btn) {
    img.hidden = !src;
    fallback.hidden = !!src;
    fallback.style.display = src ? 'none' : '';
    img.style.display = src ? 'block' : 'none';
    btn.classList.toggle('has-avatar', !!src);
    btn.setAttribute('aria-label', src ? '設定（已使用自訂頭像）' : '設定');
    if (src) img.src = src;
  }
  const sImg = document.getElementById('settingsAvatarImg');
  const sFallback = document.getElementById('settingsAvatarFallback');
  if (sImg && sFallback) {
    sImg.hidden = !src;
    sFallback.hidden = !!src;
    sFallback.style.display = src ? 'none' : '';
    sImg.style.display = src ? 'block' : 'none';
    if (src) sImg.src = src;
  }
  const clear = document.getElementById('btnClearAvatar');
  if (clear) clear.classList.toggle('is-hidden', !src);
}
const WEATHER_LABELS = {
  0: ['晴朗', ''], 1: ['大致晴朗', ''], 2: ['局部多雲', ''], 3: ['陰天', ''],
  45: ['霧', ''], 48: ['霧', ''], 51: ['細雨', ''], 53: ['細雨', ''], 55: ['細雨', ''],
  56: ['冰雨', ''], 57: ['冰雨', ''], 61: ['小雨', ''], 63: ['中雨', ''], 65: ['大雨', ''],
  66: ['冰雨', ''], 67: ['冰雨', ''], 71: ['小雪', ''], 73: ['中雪', ''], 75: ['大雪', ''],
  77: ['雪粒', ''], 80: ['陣雨', ''], 81: ['陣雨', ''], 82: ['大陣雨', ''],
  85: ['陣雪', ''], 86: ['大陣雪', ''], 95: ['雷雨', ''], 96: ['雷雨', ''], 99: ['雷雨', ''],
};
function weatherText(code, isNight) {
  return WEATHER_LABELS[Number(code)] || ['天氣', ''];
}
function weatherSvgIcon(code, isNight = false) {
  const c = Number(code);
  const stroke = 'stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" fill="none"';
  if ([95, 96, 99].includes(c)) {
    return `<svg viewBox="0 0 24 24" ${stroke}><path d="M17.5 17a4.5 4.5 0 0 0 .5-9A6 6 0 0 0 6.2 7a4 4 0 0 0 .3 8"/><path d="M13 12l-2 4h3l-2 5"/></svg>`;
  }
  if ([71, 73, 75, 77, 85, 86].includes(c)) {
    return `<svg viewBox="0 0 24 24" ${stroke}><path d="M17.5 16a4.5 4.5 0 0 0 .5-9A6 6 0 0 0 6.2 6a4 4 0 0 0 .3 8"/><path d="M8 19h.01M12 19h.01M16 19h.01M10 22h.01M14 22h.01"/></svg>`;
  }
  if ([51, 53, 55, 56, 57, 61, 63, 65, 66, 67, 80, 81, 82].includes(c)) {
    return `<svg viewBox="0 0 24 24" ${stroke}><path d="M17.5 15a4.5 4.5 0 0 0 .5-9A6 6 0 0 0 6.2 5a4 4 0 0 0 .3 8"/><path d="M8 18v3M12 17v4M16 18v3"/></svg>`;
  }
  if ([45, 48].includes(c)) {
    return `<svg viewBox="0 0 24 24" ${stroke}><path d="M4 10h16M3 14h18M5 18h14"/><path d="M7 10a5 5 0 0 1 10 0"/></svg>`;
  }
  if ([2, 3].includes(c)) {
    return `<svg viewBox="0 0 24 24" ${stroke}><path d="M17.5 19H7a4.5 4.5 0 0 1-.4-9A6 6 0 0 1 18 8.5a3.5 3.5 0 0 1-.5 10.5Z"/></svg>`;
  }
  if (c === 1) {
    return isNight
      ? `<svg viewBox="0 0 24 24" ${stroke}><path d="M13 4a6 6 0 0 0 7 7 6.5 6.5 0 0 1-1.6 4.2"/><path d="M16.5 19H7a4 4 0 0 1-.4-8A5.5 5.5 0 0 1 17 9.5a3.5 3.5 0 0 1-.5 9.5Z"/></svg>`
      : `<svg viewBox="0 0 24 24" ${stroke}><path d="M12 3v1.5M5.6 5.6l1.1 1.1M18.4 5.6l-1.1 1.1"/><path d="M9 11a3.5 3.5 0 0 1 6.6-1.5"/><path d="M17 19H7.5a4 4 0 0 1-.4-8 5.2 5.2 0 0 1 10.1-1A3.3 3.3 0 0 1 17 19Z"/></svg>`;
  }
  return isNight
    ? `<svg viewBox="0 0 24 24" ${stroke}><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8Z"/></svg>`
    : `<svg viewBox="0 0 24 24" ${stroke}><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/></svg>`;
}
function formatDisplayTemp(celsius) {
  if (celsius === null || celsius === undefined || celsius === '' || !Number.isFinite(Number(celsius))) return '';
  const offset = Number(state.profile.weather?.tempOffset || 0);
  const adjustedC = Number(celsius) + offset;
  if (state.profile.weather?.tempUnit === 'F') {
    const f = Math.round(adjustedC * 9 / 5 + 32);
    return `${f}°F`;
  }
  return `${Math.round(adjustedC)}°`;
}
function formatTempDelta(todayCelsius, yesterdayCelsius) {
  if (!Number.isFinite(Number(todayCelsius)) || !Number.isFinite(Number(yesterdayCelsius))) {
    return { text: '尚無昨日同時段資料', tone: 'neutral', diff: null };
  }
  const tDisp = Math.round((Number(todayCelsius) + Number(state.profile.weather?.tempOffset || 0)) * (state.profile.weather?.tempUnit === 'F' ? 9 / 5 : 1));
  const yDisp = Math.round((Number(yesterdayCelsius) + Number(state.profile.weather?.tempOffset || 0)) * (state.profile.weather?.tempUnit === 'F' ? 9 / 5 : 1));
  const diff = tDisp - yDisp;
  const unitSuffix = state.profile.weather?.tempUnit === 'F' ? '°F' : '°';
  if (diff > 0) return { text: `較昨日此時 +${diff}${unitSuffix}（更暖）`, tone: 'warmer', diff };
  if (diff < 0) return { text: `較昨日此時 ${diff}${unitSuffix}（較涼）`, tone: 'cooler', diff };
  return { text: `與昨日此時持平（0${unitSuffix}）`, tone: 'neutral', diff: 0 };
}
function formatTempRange(minC, maxC) {
  const minStr = formatDisplayTemp(minC);
  const maxStr = formatDisplayTemp(maxC);
  if (!minStr && !maxStr) return '—';
  if (minStr && maxStr) return `${minStr} – ${maxStr}`;
  return minStr || maxStr;
}
function weatherAreaLabel(weather) {
  const raw = weather?.area || String(weather?.city || '').split(' · ')[0] || '';
  return raw || '桃園市中壢區';
}
function renderWeather() {
  const el = document.getElementById('sceneWeather');
  const sumEl = document.getElementById('settingsWeatherSummary');
  const w = state.profile.weather || {};
  const area = weatherAreaLabel(w);
  if (!w.city || !w.current) {
    const fallback = w.city ? `${area}・天氣更新中` : '設定地區後顯示天氣';
    if (el) el.textContent = fallback;
    if (sumEl) sumEl.textContent = fallback;
    return;
  }
  const isNight = w.current.is_day != null ? Number(w.current.is_day) === 0 : (new Date().getHours() >= 18 || new Date().getHours() < 6);
  const [fallbackLabel] = weatherText(w.current.weather_code, isNight);
  const label = w.current.weather_label || fallbackLabel;
  const temp = formatDisplayTemp(w.current.temperature_2m);
  const text = `${area}・${label}${temp ? ` ${temp}` : ''}`;
  if (el) {
    el.innerHTML = `<span class="scene-weather-icon" aria-hidden="true">${weatherSvgIcon(w.current.weather_code, isNight)}</span><span>${escapeHtml(text)}</span>`;
  }
  if (sumEl) sumEl.textContent = text;
  updateWeatherPreview();
}
function syncWeatherSettings() {
  const input = document.getElementById('weatherCityInput');
  const status = document.getElementById('weatherStatus');
  const offsetInput = document.getElementById('weatherTempOffset');
  const offsetValue = document.getElementById('weatherTempOffsetValue');
  const btnUnitC = document.getElementById('btnTempUnitC');
  const btnUnitF = document.getElementById('btnTempUnitF');
  const alertEnabled = document.getElementById('weatherAlertEnabled');
  const dropThreshold = document.getElementById('weatherDropThreshold');
  const forecastStatus = document.getElementById('weatherForecastStatus');
  const w = state.profile.weather || {};
  if (alertEnabled) alertEnabled.checked = w.alertEnabled !== false;
  if (dropThreshold) dropThreshold.value = String([2, 3, 4, 5, 6, 8].includes(Number(w.tempDropThreshold)) ? Number(w.tempDropThreshold) : 4);
  if (forecastStatus) forecastStatus.textContent = w.forecastStatus === 'missing-key' ? '尚未啟用：需要把授權碼設為 Cloudflare Worker Secret。' : w.forecastStatus === 'unavailable' ? '目前無法取得預報，請確認授權碼與網路後重試。' : (w.forecast?.tomorrowMin != null ? `已連線中央氣象署・明日預報低溫 ${w.forecast.tomorrowMin}°C` : '等待中央氣象署預報連線。');
  if (input) input.value = w.city || '';
  if (status) {
    const area = weatherAreaLabel(w);
    status.textContent = w.city && w.current
      ? `目前地點：${area}・上次更新 ${fmtDateTime(w.updatedAt || Date.now())}`
      : (w.city ? `目前地點：${area}・等待天氣資料` : '選擇城市或使用 GPS 定位後，景觀窗會顯示目前天氣。');
  }
  if (offsetInput && offsetValue) {
    const off = Number(w.tempOffset || 0);
    offsetInput.value = String(off);
    offsetValue.textContent = (off > 0 ? `+${off}` : `${off}`) + '°C';
  }
  if (btnUnitC && btnUnitF) {
    const isF = w.tempUnit === 'F';
    btnUnitC.classList.toggle('is-active', !isF);
    btnUnitF.classList.toggle('is-active', isF);
  }
  updateWeatherPreview();
}
const CITY_SEARCH_ALIASES = { '台北': 'Taipei', '臺北': 'Taipei', '中壢': 'Zhongli', '桃園': 'Taoyuan', '台中': 'Taichung', '臺中': 'Taichung', '台南': 'Tainan', '臺南': 'Tainan', '高雄': 'Kaohsiung', '新竹': 'Hsinchu', '基隆': 'Keelung', '香港': 'Hong Kong', '澳門': 'Macau' };
async function searchWeatherCities() {
  const input = document.getElementById('weatherCityInput');
  const results = document.getElementById('weatherSearchResults');
  const q = input?.value.trim();
  if (!results || !q || q.length < 2) { if (results) results.innerHTML = '<p class="settings-helper">請輸入至少兩個字再搜尋。</p>'; return; }
  results.innerHTML = '<p class="settings-helper">搜尋城市中…</p>';
  try {
    const terms = [q, CITY_SEARCH_ALIASES[q]].filter(Boolean);
    let locations = [];
    for (const term of terms) {
      const url = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(term)}&count=6&language=zh&format=json`;
      const response = await fetch(url);
      if (!response.ok) continue;
      const data = await response.json();
      locations = Array.isArray(data.results) ? data.results : [];
      if (locations.length) break;
    }
    results.innerHTML = locations.length ? locations.map((loc, i) => `<button type="button" class="weather-result" data-weather-index="${i}"><b>${escapeHtml(loc.name)}</b><span>${escapeHtml([loc.admin2 || loc.admin1, loc.country].filter(Boolean).join(' · '))}</span></button>`).join('') : '<p class="settings-helper">找不到這個城市，請換個名稱試試。</p>';
    results._locations = locations;
  } catch (e) {
    results.innerHTML = '<p class="settings-helper">城市搜尋暫時失敗，請確認網路後再試。</p>';
  }
}
async function selectWeatherLocation(location) {
  if (!location) return;
  const area = [location.admin1 || location.admin2, location.name].filter(Boolean).join('');
  const city = location.name;
  state.profile.weather = Object.assign(state.profile.weather || {}, {
    city,
    area: area || city,
    latitude: location.latitude,
    longitude: location.longitude,
    timezone: location.timezone || 'auto',
    current: null,
    detailCache: null,
    updatedAt: 0,
  });
  saveState({ action: `設定天氣城市為「${area || city}」` });
  syncWeatherSettings();
  renderHeader();
  await refreshWeather(true);
  updateWeatherPreview();
  toast(`已選擇「${area || city}」`);
}

let currentPreviewSceneIndex = 0;
const WEATHER_PREVIEW_SCENES = [
  { id: 'real', name: '即時真實天氣', isReal: true },
  { id: 'clear_day', name: '晴天・白天', label: '晴天', code: 0, is_day: 1, temp: 26, isNight: false, isRain: false, isCloudy: false, isClear: true },
  { id: 'clear_night', name: '晴天・夜晚', label: '晴朗夜晚', code: 0, is_day: 0, temp: 20, isNight: true, isRain: false, isCloudy: false, isClear: true },
  { id: 'cloudy_day', name: '陰天・白天', label: '陰天', code: 3, is_day: 1, temp: 22, isNight: false, isRain: false, isCloudy: true, isClear: false },
  { id: 'cloudy_night', name: '陰天・夜晚', label: '陰天夜晚', code: 3, is_day: 0, temp: 19, isNight: true, isRain: false, isCloudy: true, isClear: false },
  { id: 'rain_day', name: '雨天・白天', label: '小雨', code: 61, is_day: 1, temp: 21, isNight: false, isRain: true, isCloudy: true, isClear: false },
  { id: 'rain_night', name: '雨天・夜晚', label: '雨夜', code: 61, is_day: 0, temp: 18, isNight: true, isRain: true, isCloudy: true, isClear: false },
  { id: 'heavy_day', name: '大雨・白天', label: '大雨', code: 65, is_day: 1, temp: 19, isNight: false, isRain: true, isCloudy: true, isClear: false },
  { id: 'heavy_night', name: '大雨・夜晚', label: '大雨夜晚', code: 65, is_day: 0, temp: 17, isNight: true, isRain: true, isCloudy: true, isClear: false },
  { id: 'sun_shower', name: '晴時多雲偶陣雨', label: '晴時多雲偶陣雨', code: 80, is_day: 1, temp: 24, isNight: false, isRain: true, isCloudy: true, isClear: false },
];

function updateWeatherPreview() {
  const scene = WEATHER_PREVIEW_SCENES[currentPreviewSceneIndex];
  if (!scene) return;
  const sky = document.getElementById('weatherPreviewSky');
  const locEl = document.getElementById('weatherPreviewLocation');
  const weatherEl = document.getElementById('weatherPreviewWeather');
  const badgeEl = document.getElementById('weatherPreviewBadge');
  const btnApply = document.getElementById('btnApplyPreviewScene');
  const btnReset = document.getElementById('btnResetRealWeather');

  const w = state.profile.weather || {};
  const area = weatherAreaLabel(w);
  if (locEl) locEl.textContent = area;

  let isNight = false;
  let isRain = false;
  let isCloudy = false;
  let isClear = true;
  let weatherTextStr = '';
  let tempStr = '';

  if (scene.isReal) {
    const cur = w.current;
    if (cur) {
      isNight = cur.is_day != null ? Number(cur.is_day) === 0 : (new Date().getHours() >= 18 || new Date().getHours() < 6);
      const code = Number(cur.weather_code);
      const rainCodes = [51, 53, 55, 56, 57, 61, 63, 65, 66, 67, 80, 81, 82, 95, 96, 99];
      const cloudyCodes = [2, 3, 45, 48];
      isRain = rainCodes.includes(code);
      isCloudy = cloudyCodes.includes(code);
      isClear = !isRain && !isCloudy;
      const [label, symbol] = weatherText(code, isNight);
      weatherTextStr = `${label}`;
      tempStr = formatDisplayTemp(cur.temperature_2m);
    } else {
      weatherTextStr = '正在載入氣象…';
      tempStr = '';
    }
  } else {
    isNight = !!scene.isNight;
    isRain = !!scene.isRain;
    isCloudy = !!scene.isCloudy;
    isClear = !!scene.isClear;
    weatherTextStr = scene.label;
    tempStr = formatDisplayTemp(scene.temp);
  }

  if (weatherEl) {
    weatherEl.textContent = `${weatherTextStr} ${tempStr}`.trim();
  }
  if (badgeEl) {
    const iconSvg = scene.isReal ? ICONS.refresh : scene.isNight ? ICONS.moon : scene.isRain ? ICONS.rain : scene.isCloudy ? ICONS.cloud : ICONS.sun;
    badgeEl.innerHTML = `<span class="icon-inline">${iconSvg}</span><span>${escapeHtml(scene.name)}</span>`;
  }

  if (sky) {
    sky.classList.toggle('is-night', isNight);
    sky.classList.toggle('is-rain', isRain);
    sky.classList.toggle('is-cloudy', isCloudy);
    sky.classList.toggle('is-clear', isClear);
  }

  const dotsContainer = document.getElementById('weatherPreviewDots');
  if (dotsContainer) {
    dotsContainer.innerHTML = WEATHER_PREVIEW_SCENES.map((s, i) =>
      `<span class="weather-dot ${i === currentPreviewSceneIndex ? 'is-active' : ''}" data-index="${i}" title="${escapeHtml(s.name)}"></span>`
    ).join('');
    dotsContainer.querySelectorAll('.weather-dot').forEach(dot => {
      dot.addEventListener('click', () => {
        currentPreviewSceneIndex = Number(dot.dataset.index);
        updateWeatherPreview();
      });
    });
  }

  const isCurrentActive = scene.isReal ? !state.weatherSimulation : state.weatherSimulation === scene.id;
  if (btnApply) {
    if (isCurrentActive) {
      btnApply.innerHTML = `<span class="icon-inline">${ICONS.check}</span> 目前首頁已套用此場景`;
      btnApply.classList.add('is-active-btn');
    } else {
      btnApply.textContent = scene.isReal ? '套用即時真實天氣至首頁' : `套用「${scene.name}」至主頁`;
      btnApply.classList.remove('is-active-btn');
    }
  }
  if (btnReset) {
    btnReset.classList.toggle('is-hidden', !state.weatherSimulation);
  }
}
function getCwaCounty(weather = state.profile.weather || {}) {
  const raw = `${weather.area || ''} ${weather.city || ''}`.toLowerCase();
  const map = [
    ['桃園市', ['桃園', 'taoyuan', 'zhongli', '中壢']], ['臺北市', ['臺北', '台北', 'taipei']],
    ['新北市', ['新北', 'new taipei']], ['臺中市', ['臺中', '台中', 'taichung']],
    ['臺南市', ['臺南', '台南', 'tainan']], ['高雄市', ['高雄', 'kaohsiung']],
    ['新竹市', ['新竹市', 'hsinchu city']], ['新竹縣', ['新竹縣', 'hsinchu county']],
    ['基隆市', ['基隆', 'keelung']], ['宜蘭縣', ['宜蘭', 'yilan']], ['花蓮縣', ['花蓮', 'hualien']],
    ['臺東縣', ['臺東', '台東', 'taitung']], ['苗栗縣', ['苗栗', 'miaoli']], ['彰化縣', ['彰化', 'changhua']],
    ['南投縣', ['南投', 'nantou']], ['雲林縣', ['雲林', 'yunlin']], ['嘉義市', ['嘉義市', 'chiayi city']],
    ['嘉義縣', ['嘉義縣', 'chiayi county']], ['屏東縣', ['屏東', 'pingtung']], ['澎湖縣', ['澎湖', 'penghu']],
    ['金門縣', ['金門', 'kinmen']], ['連江縣', ['連江', 'lienchiang']]
  ];
  return map.find(([, aliases]) => aliases.some(alias => raw.includes(alias)))?.[0] || '桃園市';
}
function getCwaTown(weather = state.profile.weather || {}) {
  const area = String(weather.area || weather.city || '').replace(/^台/, '臺').trim();
  const match = area.match(/([^\s市縣]{1,4}[區鄉鎮市])$/);
  if (match) return match[1];
  const city = String(weather.city || '').replace(/^台/, '臺').trim();
  if (/[區鄉鎮]$/.test(city)) return city;
  if (area.includes('中壢') || city.includes('中壢') || city.toLowerCase().includes('zhongli')) return '中壢區';
  return '';
}
function recordDailyWeatherHistory(dateStr, summary) {
  if (!dateStr || !summary) return;
  const minVal = Number(summary.min);
  const maxVal = Number(summary.max);
  if (!Number.isFinite(minVal) && !Number.isFinite(maxVal)) return;
  const entry = {
    min: Number.isFinite(minVal) ? Math.round(minVal * 10) / 10 : Math.round(maxVal * 10) / 10,
    max: Number.isFinite(maxVal) ? Math.round(maxVal * 10) / 10 : Math.round(minVal * 10) / 10,
    code: Number.isFinite(Number(summary.code)) ? Number(summary.code) : 0,
    label: summary.label || '',
    area: summary.area || ''
  };
  state.weatherHistory = state.weatherHistory && typeof state.weatherHistory === 'object' ? state.weatherHistory : {};
  const existing = state.weatherHistory[dateStr];
  if (existing && Number.isFinite(Number(existing.min)) && Number.isFinite(Number(existing.max))) {
    entry.min = Math.min(Number(existing.min), entry.min);
    entry.max = Math.max(Number(existing.max), entry.max);
  }
  state.weatherHistory[dateStr] = entry;
  // 僅保留最近 730 天紀錄，維持儲存空間精簡
  const keys = Object.keys(state.weatherHistory).sort();
  if (keys.length > 730) {
    keys.slice(0, keys.length - 730).forEach(k => delete state.weatherHistory[k]);
  }
  if (dateStr === todayStr() && state.today) {
    state.today.weather = entry;
  }
}
async function refreshWeatherForecast(force = false) {
  const w = state.profile.weather || {};
  if (!w.city || !w.current) return;
  if (!force && w.forecast?.fetchedAt && Date.now() - Number(w.forecast.fetchedAt) < 30 * 60 * 1000) return;
  try {
    const county = getCwaCounty(w);
    const response = await fetch(`${CLOUDFLARE_WORKER_URL}/api/weather-forecast?county=${encodeURIComponent(county)}`, { cache: 'no-store' });
    if (response.status === 503) {
      w.forecastStatus = 'missing-key';
      syncWeatherSettings();
      return;
    }
    if (!response.ok) throw new Error('CWA forecast unavailable');
    const result = await response.json();
    if (!result.success) throw new Error(result.error || 'CWA forecast unavailable');
    w.forecast = result;
    w.forecastStatus = 'ready';
    renderNotifications();
    syncWeatherSettings();
  } catch (error) {
    w.forecastStatus = 'unavailable';
    syncWeatherSettings();
  }
}

let uiWeatherDetailDay = 'today';

async function refreshWeather(force = false) {
  if (state.weatherSimulation && !force) {
    renderWeather();
    return;
  }
  if (force && state.weatherSimulation) {
    state.weatherSimulation = null;
  }
  const w = state.profile.weather || {};
  if (w.latitude == null || w.longitude == null) { syncWeatherSettings(); renderWeather(); return; }
  const hasDetail = w.detailCache && Array.isArray(w.detailCache.todayHours) && w.detailCache.todayHours.length === 24;
  if (!force && w.current && hasDetail && Date.now() - Number(w.updatedAt || 0) < 30 * 60 * 1000) {
    renderWeather();
    refreshWeatherForecast(false);
    return;
  }
  const status = document.getElementById('weatherStatus');
  if (status) status.textContent = `${w.city}・正在更新天氣…`;

  const applyWeatherPayload = async (currentObj, detailObj, timezoneVal) => {
    const area = weatherAreaLabel(w);
    state.profile.weather = {
      ...w,
      timezone: timezoneVal || w.timezone || 'Asia/Taipei',
      current: currentObj,
      detailCache: detailObj,
      updatedAt: Date.now()
    };
    const today = todayStr();
    const todayMin = Number.isFinite(Number(detailObj?.todayMin)) ? Number(detailObj.todayMin) : Number(currentObj?.temperature_2m);
    const todayMax = Number.isFinite(Number(detailObj?.todayMax)) ? Number(detailObj.todayMax) : Number(currentObj?.temperature_2m);
    if (Number.isFinite(todayMin) && Number.isFinite(todayMax)) {
      recordDailyWeatherHistory(today, {
        min: todayMin,
        max: todayMax,
        code: currentObj?.weather_code,
        label: currentObj?.weather_label || weatherText(currentObj?.weather_code, currentObj?.is_day === 0)[0],
        area
      });
    }
    if (detailObj?.yesterdayDate && Number.isFinite(Number(detailObj.yesterdayMin)) && Number.isFinite(Number(detailObj.yesterdayMax))) {
      const yHours = detailObj.yesterdayHours || [];
      const noonSlot = yHours[12] || yHours.find(h => h && h.temp != null);
      recordDailyWeatherHistory(detailObj.yesterdayDate, {
        min: detailObj.yesterdayMin,
        max: detailObj.yesterdayMax,
        code: noonSlot?.code ?? currentObj?.weather_code,
        label: noonSlot?.label || '',
        area
      });
    }
    saveState({ skipHistory: true });
    renderHeader();
    syncWeatherSettings();
    if (document.getElementById('modal-weather-detail')?.classList.contains('is-active')) {
      renderWeatherDetailModal();
    }
    await refreshWeatherForecast(force);
  };

  try {
    // 1. 優先透過 Cloudflare Worker 呼叫中央氣象署 CWA API（O-A0001-001 實測 + F-D0047-089 鄉鎮預報 + 昨日對比）
    const county = getCwaCounty(w);
    const town = getCwaTown(w);
    const cwaParams = new URLSearchParams({
      county,
      town,
      lat: String(w.latitude),
      lon: String(w.longitude)
    });
    const cwaRes = await fetch(`${CLOUDFLARE_WORKER_URL}/api/weather-detail?${cwaParams}`, { cache: 'no-store' });
    if (cwaRes.ok) {
      const cwaData = await cwaRes.json();
      if (cwaData && cwaData.success && cwaData.current) {
        if (!cwaData.dailyTrend || !cwaData.dailyTrend.times?.length) {
          try {
            const trendRes = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${encodeURIComponent(w.latitude)}&longitude=${encodeURIComponent(w.longitude)}&daily=temperature_2m_max,temperature_2m_min,weather_code&past_days=14&forecast_days=7&timezone=auto`);
            if (trendRes.ok) {
              const trendData = await trendRes.json();
              if (trendData?.daily?.time) {
                cwaData.dailyTrend = {
                  times: trendData.daily.time || [],
                  maxs: trendData.daily.temperature_2m_max || [],
                  mins: trendData.daily.temperature_2m_min || [],
                  codes: trendData.daily.weather_code || []
                };
              }
            }
          } catch (_) {}
        }
        await applyWeatherPayload(cwaData.current, cwaData, 'Asia/Taipei');
        return;
      }
    }
  } catch (_) {}

  // 2. 備援：若 Worker 尚未部署 /api/weather-detail 或為海外地點，改以 Open-Meteo（含過去兩週 14 天與逐時歷史）補齊
  try {
    const params = new URLSearchParams({
      latitude: String(w.latitude),
      longitude: String(w.longitude),
      current: 'temperature_2m,weather_code,is_day,relative_humidity_2m',
      hourly: 'temperature_2m,weather_code,is_day',
      daily: 'temperature_2m_max,temperature_2m_min,weather_code',
      past_days: '14',
      forecast_days: '7',
      timezone: 'auto'
    });
    const response = await fetch(`https://api.open-meteo.com/v1/forecast?${params}`);
    if (!response.ok) throw new Error('forecast failed');
    const data = await response.json();
    const todayDate = todayStr();
    const yDateObj = new Date(`${todayDate}T12:00:00`);
    yDateObj.setDate(yDateObj.getDate() - 1);
    const yesterdayDate = `${yDateObj.getFullYear()}-${String(yDateObj.getMonth() + 1).padStart(2, '0')}-${String(yDateObj.getDate()).padStart(2, '0')}`;
    const dbDateObj = new Date(`${yesterdayDate}T12:00:00`);
    dbDateObj.setDate(dbDateObj.getDate() - 1);
    const dayBeforeDate = `${dbDateObj.getFullYear()}-${String(dbDateObj.getMonth() + 1).padStart(2, '0')}-${String(dbDateObj.getDate()).padStart(2, '0')}`;
    const currentHour = new Date().getHours();

    const times = data.hourly?.time || [];
    const temps = data.hourly?.temperature_2m || [];
    const codes = data.hourly?.weather_code || [];
    const isDays = data.hourly?.is_day || [];
    const extractDayHours = targetDate => {
      const list = [];
      for (let h = 0; h < 24; h++) {
        const prefix = `${targetDate}T${String(h).padStart(2, '0')}:`;
        const idx = times.findIndex(t => String(t).startsWith(prefix));
        const tempVal = idx >= 0 && Number.isFinite(Number(temps[idx])) ? Math.round(Number(temps[idx]) * 10) / 10 : null;
        const codeVal = idx >= 0 && Number.isFinite(Number(codes[idx])) ? Number(codes[idx]) : 0;
        const dayFlag = idx >= 0 && isDays[idx] != null ? Number(isDays[idx]) : (h >= 6 && h < 18 ? 1 : 0);
        list.push({
          hour: h,
          time: `${String(h).padStart(2, '0')}:00`,
          temp: tempVal,
          code: codeVal,
          label: weatherText(codeVal, dayFlag === 0)[0],
          isDay: dayFlag,
          actual: targetDate === yesterdayDate || targetDate === dayBeforeDate || h <= currentHour,
          pop: null
        });
      }
      return list;
    };
    const todayHours = extractDayHours(todayDate);
    const yesterdayHours = extractDayHours(yesterdayDate);
    const dayBeforeHours = extractDayHours(dayBeforeDate);
    const dailyTimes = data.daily?.time || [];
    const tIdx = dailyTimes.indexOf(todayDate);
    const yIdx = dailyTimes.indexOf(yesterdayDate);
    const todayMin = tIdx >= 0 ? data.daily.temperature_2m_min?.[tIdx] : null;
    const todayMax = tIdx >= 0 ? data.daily.temperature_2m_max?.[tIdx] : null;
    const yesterdayMin = yIdx >= 0 ? data.daily.temperature_2m_min?.[yIdx] : null;
    const yesterdayMax = yIdx >= 0 ? data.daily.temperature_2m_max?.[yIdx] : null;

    await applyWeatherPayload(
      data.current || null,
      {
        source: 'Open-Meteo（即時）',
        todayDate,
        yesterdayDate,
        dayBeforeDate,
        currentHour,
        todayMin,
        todayMax,
        yesterdayMin,
        yesterdayMax,
        yesterdaySameHour: yesterdayHours[currentHour]?.temp != null ? yesterdayHours[currentHour] : null,
        todayHours,
        yesterdayHours,
        dayBeforeHours,
        humidity: data.current?.relative_humidity_2m ?? null,
        dailyTrend: {
          times: dailyTimes,
          maxs: data.daily?.temperature_2m_max || [],
          mins: data.daily?.temperature_2m_min || [],
          codes: data.daily?.weather_code || []
        },
        fetchedAt: Date.now()
      },
      data.timezone || 'auto'
    );
  } catch (e) {
    if (status) status.textContent = `${w.city}・天氣暫時無法更新，稍後可再試。`;
    renderWeather();
  }
}

function renderWeatherDetailModal() {
  const w = state.profile.weather || {};
  const area = weatherAreaLabel(w);
  const detail = w.detailCache || {};
  const current = w.current;
  const nowHour = new Date().getHours();
  const curIsNight = current?.is_day != null ? Number(current.is_day) === 0 : (nowHour >= 18 || nowHour < 6);
  const curTemp = current?.temperature_2m;
  const curCode = current?.weather_code ?? 0;
  const curLabel = current?.weather_label || weatherText(curCode, curIsNight)[0];

  const locEl = document.getElementById('wdLocationName');
  const metaEl = document.getElementById('wdMetaText');
  if (locEl) locEl.textContent = area;
  if (metaEl) {
    const srcText = detail.source === 'CWA'
      ? `中央氣象署${detail.stationName ? `（${detail.stationName}站）` : ''}`
      : (detail.source || '氣象資料');
    const timeText = w.updatedAt ? fmtDateTime(w.updatedAt) : '';
    metaEl.textContent = timeText ? `${srcText}・${timeText} 更新` : srcText;
  }

  const targetHour = Number.isFinite(Number(detail.currentHour)) ? Number(detail.currentHour) : nowHour;
  const yHours = Array.isArray(detail.yesterdayHours) ? detail.yesterdayHours : [];
  const ySame = detail.yesterdaySameHour || yHours[targetHour] || null;

  const yIconEl = document.getElementById('wdYesterdayIcon');
  const yTempEl = document.getElementById('wdYesterdayTemp');
  const yLabelEl = document.getElementById('wdYesterdayLabel');
  if (ySame && ySame.temp != null) {
    if (yIconEl) yIconEl.innerHTML = weatherSvgIcon(ySame.code, ySame.isDay === 0);
    if (yTempEl) yTempEl.textContent = formatDisplayTemp(ySame.temp) || '—';
    if (yLabelEl) yLabelEl.textContent = ySame.label || weatherText(ySame.code, ySame.isDay === 0)[0];
  } else {
    if (yIconEl) yIconEl.innerHTML = weatherSvgIcon(2, false);
    if (yTempEl) yTempEl.textContent = '—';
    if (yLabelEl) yLabelEl.textContent = '昨日資料同步中';
  }

  const tTempEl = document.getElementById('wdTodayTemp');
  const tIconEl = document.getElementById('wdTodayIcon');
  const tLabelEl = document.getElementById('wdTodayLabel');
  const deltaEl = document.getElementById('wdDeltaPill');
  const humEl = document.getElementById('wdTodayHumidity');
  if (tTempEl) tTempEl.textContent = formatDisplayTemp(curTemp) || '—';
  if (tIconEl) tIconEl.innerHTML = weatherSvgIcon(curCode, curIsNight);
  if (tLabelEl) tLabelEl.textContent = curLabel || '—';
  if (deltaEl) {
    const delta = formatTempDelta(curTemp, ySame?.temp);
    deltaEl.textContent = delta.text;
    deltaEl.classList.remove('is-warmer', 'is-cooler');
    if (delta.tone === 'warmer') deltaEl.classList.add('is-warmer');
    else if (delta.tone === 'cooler') deltaEl.classList.add('is-cooler');
  }
  if (humEl) {
    const hVal = detail.humidity ?? current?.relative_humidity_2m ?? current?.humidity;
    humEl.textContent = hVal != null ? `濕度 ${Math.round(Number(hVal))}%` : '濕度適中';
  }

  const tRangeEl = document.getElementById('wdTodayRange');
  const yRangeEl = document.getElementById('wdYesterdayRange');
  if (tRangeEl) tRangeEl.textContent = formatTempRange(detail.todayMin, detail.todayMax) || '—';
  if (yRangeEl) yRangeEl.textContent = formatTempRange(detail.yesterdayMin, detail.yesterdayMax) || '—';

  // 雙排逐時氣象列表（向左可滑動接續昨天 vs 前天）
  renderWeatherHourlyDualStrip(detail, nowHour);

  // 過去兩週與未來趨勢折線圖
  renderWeatherTrendChart(detail.dailyTrend);
  ensureDailyTrendLoaded();
}

function renderWeatherHourlyDualStrip(detail, nowHour) {
  const strip = document.getElementById('wdHourlyStrip');
  if (!strip) return;
  const todayList = Array.isArray(detail.todayHours) ? detail.todayHours : [];
  const yesterdayList = Array.isArray(detail.yesterdayHours) ? detail.yesterdayHours : [];
  const dayBeforeList = Array.isArray(detail.dayBeforeHours) ? detail.dayBeforeHours : [];

  if (!todayList.length && !yesterdayList.length) {
    strip.innerHTML = '<p class="settings-helper" style="margin:12px auto;">尚無逐時氣象資料，請稍後再更新。</p>';
    return;
  }

  const cardsHtml = [];

  // 1. 昨天 vs 前天（置於左側，往左滑動即可回溯）
  if (yesterdayList.length) {
    yesterdayList.forEach(ySlot => {
      const h = Number(ySlot.hour);
      const dbSlot = dayBeforeList[h] || null;
      const topTemp = ySlot.temp != null ? formatDisplayTemp(ySlot.temp) : '—';
      const btmTemp = dbSlot && dbSlot.temp != null ? formatDisplayTemp(dbSlot.temp) : '—';
      cardsHtml.push(`
        <div class="wd-hourly-dual-col" data-wd-day="yesterday" data-wd-hour="${h}">
          <span class="wd-dual-day-badge">昨天</span>
          <span class="wd-dual-time">${String(h).padStart(2, '0')}:00</span>
          <div class="wd-dual-row-today" title="昨天 ${h}:00">
            <span class="wd-hour-icon">${weatherSvgIcon(ySlot.code, ySlot.isDay === 0)}</span>
            <span class="wd-hour-temp">${escapeHtml(topTemp)}</span>
          </div>
          <div class="wd-dual-row-yesterday" title="前天 ${h}:00 對比">
            <span class="wd-hour-icon" style="transform:scale(0.85);">${weatherSvgIcon(dbSlot?.code ?? 2, dbSlot?.isDay === 0)}</span>
            <span class="wd-hour-temp">${escapeHtml(btmTemp)}</span>
          </div>
        </div>
      `);
    });
  }

  // 2. 今天 vs 昨天（置於右側，上排今日，下排昨日）
  if (todayList.length) {
    todayList.forEach(tSlot => {
      const h = Number(tSlot.hour);
      const isHighlight = h === nowHour;
      const ySlot = yesterdayList[h] || null;
      const topTemp = tSlot.temp != null ? formatDisplayTemp(tSlot.temp) : '—';
      const btmTemp = ySlot && ySlot.temp != null ? formatDisplayTemp(ySlot.temp) : '—';
      const timeLabel = isHighlight ? '現在' : `${String(h).padStart(2, '0')}:00`;
      cardsHtml.push(`
        <div class="wd-hourly-dual-col ${isHighlight ? 'is-highlight' : ''}" data-wd-day="today" data-wd-hour="${h}">
          <span class="wd-dual-day-badge" style="${isHighlight ? 'background:rgba(58,136,233,0.22);color:#1d4ed8;' : ''}">今天</span>
          <span class="wd-dual-time">${escapeHtml(timeLabel)}</span>
          <div class="wd-dual-row-today" title="今日 ${h}:00">
            <span class="wd-hour-icon">${weatherSvgIcon(tSlot.code, tSlot.isDay === 0)}</span>
            <span class="wd-hour-temp">${escapeHtml(topTemp)}</span>
          </div>
          <div class="wd-dual-row-yesterday" title="昨日 ${h}:00 對比">
            <span class="wd-hour-icon" style="transform:scale(0.85);">${weatherSvgIcon(ySlot?.code ?? 2, ySlot?.isDay === 0)}</span>
            <span class="wd-hour-temp">${escapeHtml(btmTemp)}</span>
          </div>
        </div>
      `);
    });
  }

  strip.innerHTML = cardsHtml.join('');

  requestAnimationFrame(() => {
    const target = strip.querySelector(`.wd-hourly-dual-col[data-wd-day="today"][data-wd-hour="${nowHour}"]`);
    if (target && typeof target.scrollIntoView === 'function') {
      target.scrollIntoView({ inline: 'center', block: 'nearest', behavior: 'auto' });
    }
  });
}

function renderWeatherTrendChart(trend) {
  const container = document.getElementById('wdTrendChartScroll');
  if (!container) return;
  if (!trend || !Array.isArray(trend.times) || !trend.times.length) {
    container.innerHTML = '<p class="settings-helper" style="padding:16px 8px;margin:0;">氣溫走勢資料載入中…</p>';
    return;
  }

  const times = trend.times;
  const rawMaxs = Array.isArray(trend.maxs) ? trend.maxs : [];
  const rawMins = Array.isArray(trend.mins) ? trend.mins : [];
  const validMaxs = rawMaxs.map(Number).filter(Number.isFinite);
  const validMins = rawMins.map(Number).filter(Number.isFinite);
  const fallbackMax = validMaxs.length ? validMaxs[validMaxs.length - 1] : 24;
  const fallbackMin = validMins.length ? validMins[validMins.length - 1] : 18;
  const maxs = times.map((_, idx) => Number.isFinite(Number(rawMaxs[idx])) ? Math.round(Number(rawMaxs[idx])) : Math.round(fallbackMax));
  const mins = times.map((_, idx) => Number.isFinite(Number(rawMins[idx])) ? Math.round(Number(rawMins[idx])) : Math.round(fallbackMin));
  const codes = Array.isArray(trend.codes) ? trend.codes : [];
  const count = times.length;
  const todayIndex = times.indexOf(todayStr());

  const colW = 54;
  const totalW = Math.max(count * colW, 300);
  const chartH = 212;
  const padTop = 44;
  const padBtm = 36;
  const plotH = chartH - padTop - padBtm;

  const allVals = [...maxs, ...mins];
  const absMax = Math.max(...allVals) + 2;
  const absMin = Math.min(...allVals) - 2;
  const range = Math.max(1, absMax - absMin);

  const getY = val => Math.round(padTop + (absMax - val) / range * plotH);
  const getX = idx => Math.round(idx * colW + colW / 2);

  const maxPoints = maxs.map((val, idx) => ({ x: getX(idx), y: getY(val), val }));
  const minPoints = mins.map((val, idx) => ({ x: getX(idx), y: getY(val), val }));

  const maxPathD = maxPoints.map((p, idx) => `${idx === 0 ? 'M' : 'L'} ${p.x} ${p.y}`).join(' ');
  const minPathD = minPoints.map((p, idx) => `${idx === 0 ? 'M' : 'L'} ${p.x} ${p.y}`).join(' ');

  let iconsHtml = '';
  let labelsHtml = '';

  for (let i = 0; i < count; i++) {
    const x = getX(i);
    const dateStr = String(times[i] || '');
    const isToday = i === todayIndex;
    const parts = dateStr.split(/[-/]/);
    const displayDate = isToday
      ? '今天'
      : (parts.length >= 3 ? `${parts[1].padStart(2, '0')}/${parts[2].padStart(2, '0')}` : dateStr);

    const curCode = codes[i] ?? 0;
    const iconSvg = weatherSvgIcon(curCode, false).replace('<svg ', '<svg width="20" height="20" ');
    iconsHtml += `
      <g transform="translate(${x - 10}, 6)" color="#475569">
        ${iconSvg}
      </g>
    `;

    labelsHtml += `
      <text x="${x}" y="${chartH - 10}" text-anchor="middle" font-size="10.5" font-weight="${isToday ? '800' : '600'}" fill="${isToday ? '#2563eb' : '#64748b'}">${displayDate}</text>
    `;
  }

  const svgHtml = `
    <svg width="${totalW}" height="${chartH}" viewBox="0 0 ${totalW} ${chartH}" style="display:block;min-width:${totalW}px;">
      ${todayIndex >= 0 ? `<rect x="${todayIndex * colW + 4}" y="2" width="${colW - 8}" height="${chartH - 4}" rx="12" fill="rgba(58,136,233,0.08)" />` : ''}
      <path d="${maxPathD}" fill="none" stroke="#f97316" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" />
      <path d="${minPathD}" fill="none" stroke="#3b82f6" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" />
      ${maxPoints.map(p => `
        <circle cx="${p.x}" cy="${p.y}" r="3.5" fill="#f97316" stroke="#fff" stroke-width="1.5" />
        <text x="${p.x}" y="${p.y - 8}" text-anchor="middle" font-size="11" font-weight="750" fill="#c2410c">${p.val}°</text>
      `).join('')}
      ${minPoints.map(p => `
        <circle cx="${p.x}" cy="${p.y}" r="3.5" fill="#3b82f6" stroke="#fff" stroke-width="1.5" />
        <text x="${p.x}" y="${p.y + 15}" text-anchor="middle" font-size="11" font-weight="750" fill="#1d4ed8">${p.val}°</text>
      `).join('')}
      ${iconsHtml}
      ${labelsHtml}
    </svg>
  `;

  container.innerHTML = svgHtml;

  const centerTodayScroll = () => {
    if (todayIndex >= 0 && container.clientWidth > 0) {
      const scrollPos = Math.max(0, todayIndex * colW - (container.clientWidth / 2) + (colW / 2));
      container.scrollLeft = scrollPos;
    }
  };
  requestAnimationFrame(centerTodayScroll);
  setTimeout(centerTodayScroll, 60);
}

let isFetchingDailyTrend = false;
async function ensureDailyTrendLoaded() {
  const w = state.profile?.weather;
  if (!w || !w.latitude || !w.longitude || isFetchingDailyTrend) return;
  const detail = w.detailCache || {};
  if (detail.dailyTrend && Array.isArray(detail.dailyTrend.times) && detail.dailyTrend.times.length) {
    return;
  }
  isFetchingDailyTrend = true;
  try {
    const res = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${encodeURIComponent(w.latitude)}&longitude=${encodeURIComponent(w.longitude)}&daily=temperature_2m_max,temperature_2m_min,weather_code&past_days=14&forecast_days=7&timezone=auto`);
    if (res.ok) {
      const data = await res.json();
      if (data?.daily?.time) {
        detail.dailyTrend = {
          times: data.daily.time || [],
          maxs: data.daily.temperature_2m_max || [],
          mins: data.daily.temperature_2m_min || [],
          codes: data.daily.weather_code || []
        };
        w.detailCache = detail;
        saveState({ skipHistory: true });
        renderWeatherTrendChart(detail.dailyTrend);
      }
    }
  } catch (_) {}
  finally {
    isFetchingDailyTrend = false;
  }
}

async function refreshCurrentLocationAndWeather() {
  let canAutoGeo = false;
  if (navigator.geolocation && navigator.permissions && typeof navigator.permissions.query === 'function') {
    try {
      const perm = await navigator.permissions.query({ name: 'geolocation' });
      canAutoGeo = perm?.state === 'granted';
    } catch (_) {
      canAutoGeo = false;
    }
  }
  if (canAutoGeo && navigator.geolocation) {
    navigator.geolocation.getCurrentPosition(
      async (pos) => {
        const lat = pos.coords.latitude;
        const lon = pos.coords.longitude;
        let cityName = state.profile.weather?.city || '目前位置';
        let areaLabel = state.profile.weather?.area || '';
        try {
          const res = await fetch(`https://nominatim.openstreetmap.org/reverse?lat=${lat}&lon=${lon}&format=json&accept-language=zh-TW`, {
            headers: { 'User-Agent': 'WardrobeMasterApp/1.0' }
          });
          if (res.ok) {
            const data = await res.json();
            const addr = data.address || {};
            const city = addr.city || addr.county || addr.state || '';
            const town = addr.town || addr.suburb || addr.district || '';
            if (city || town) {
              areaLabel = `${city}${town}`;
              cityName = town || city || '目前位置';
            }
          }
        } catch (_) {}
        if (!areaLabel) areaLabel = cityName;
        state.profile.weather = Object.assign(state.profile.weather || {}, {
          city: cityName,
          area: areaLabel,
          latitude: lat,
          longitude: lon
        });
        saveState({ skipHistory: true });
        await refreshWeather(false);
      },
      () => {
        refreshWeather(false);
      },
      { timeout: 8000, maximumAge: 600000 }
    );
  } else {
    refreshWeather(false);
  }
}

function openWeatherDetailModal() {
  const w = state.profile.weather || {};
  if (!w.city || w.latitude == null || w.longitude == null) {
    syncWeatherSettings();
    openModal('modal-weather-settings');
    return;
  }
  uiWeatherDetailDay = 'today';
  renderWeatherDetailModal();
  openModal('modal-weather-detail');
  refreshWeather(false);
}

function syncHomeRackExpansion() {
  const main = document.getElementById('mainScroll');
  const app = document.getElementById('app');
  if (!main || !app) return;
  const isHome = document.getElementById('view-home')?.classList.contains('is-active');
  app.classList.toggle('home-racks-expanded', !!isHome && main.scrollTop > 28);
}
/* Home: push the rack row down so that, at rest, only its title row peeks out above the tab bar. */
function layoutHomePeek() {
  const main = document.getElementById('mainScroll');
  const view = document.getElementById('view-home');
  const tab = document.querySelector('.tab-bar');
  const scene = view && view.querySelector('.scene-card');
  const row = view && view.querySelector('.rack-row');
  const card = row && row.querySelector('.rack-card');
  const head = card && card.querySelector('.rack-card-head');
  if (!main || !view || !tab || !scene || !head || !view.classList.contains('is-active')) return;
  const tabH = tab.offsetHeight;
  if (tabH) document.documentElement.style.setProperty('--tab-h', tabH + 'px');
  const padTop = parseFloat(getComputedStyle(card).paddingTop) || 12;
  const blank = parseFloat(getComputedStyle(head).marginBottom) || 0; // empty band under the title row
  const SAFETY = 28;                                  // item names start this far BEHIND the tab bar at rest
  const visible = padTop + head.offsetHeight + Math.max(0, blank - SAFETY);
  const rowMarginTop = parseFloat(getComputedStyle(row).marginTop) || 0;
  const rackTop = main.clientHeight - tabH - visible;
  scene.style.minHeight = Math.max(0, Math.round(rackTop - rowMarginTop)) + 'px';
}
function renderHome() {
  syncHomeRackExpansion();
  requestAnimationFrame(layoutHomePeek);
  setTimeout(layoutHomePeek, 300);
  ['hat', 'top', 'bottom', 'shoes'].forEach(slot => {
    const btn = document.querySelector(`.figure-slot[data-slot="${slot}"]`);
    if (!btn) return;
    const thumb = btn.querySelector('.figure-thumb');
    const itemId = state.today[slot];
    const item = itemId ? findItem(itemId) : null;
    const layout = (state.profile.outfitLayout && state.profile.outfitLayout[slot]) || OUTFIT_LAYOUT_DEFAULTS[slot];
    const isShorts = slot === 'bottom' && isShortsItem(item);
    const ratio = isShorts ? OUTFIT_SHORTS_RATIO : (HOME_SLOT_RATIOS[slot] || getCategoryAspectRatio(slot));
    if (item) {
      btn.classList.remove('is-transparent-slot');
      btn.classList.add('is-filled');
      btn.classList.toggle('has-photo', !!item.image);
      btn.classList.toggle('is-shorts', isShorts);
      const pos = (slot === 'top' || slot === 'hat') ? 'center bottom' : 'center top';
      const cleanImg = transparentCleanCache.get(item.image) || item.image;
      const bgStyle = cleanImg
        ? `background-image:url('${cleanImg}');background-repeat:no-repeat;background-position:${pos};background-size:contain;background-color:transparent;aspect-ratio:${ratio};`
        : `aspect-ratio:${ratio};background-color:transparent;`;
      thumb.setAttribute('style', bgStyle);
      thumb.style.transform = `translate(${layout.x}%, ${layout.y}%) scale(${layout.scale / 100})`;
      thumb.style.transformOrigin = 'center center';
      thumb.innerHTML = thumbInner(item);
      btn.setAttribute('aria-label', item.name);


      if (item.image && (slot === 'top' || slot === 'bottom')) {
        getImageTrimBounds(item.image, bounds => {
          let extraY = 0;
          if (slot === 'top' && bounds.padBottom > 0.02) {
            extraY = Math.round(bounds.padBottom * 30);
          } else if (slot === 'bottom' && bounds.padTop > 0.02) {
            extraY = -Math.round(bounds.padTop * 30);
          }
          const baseScale = layout.scale / 100;
          thumb.style.transform = `translate(${layout.x}%, calc(${layout.y}% + ${extraY}px)) scale(${baseScale})`;
        });
      }
    } else {
      btn.classList.remove('is-filled', 'has-photo');
      if (slot === 'hat') {
        btn.classList.add('is-transparent-slot');
        thumb.setAttribute('style', `aspect-ratio:${ratio};background-color:transparent;`);
        thumb.style.transform = `translate(${layout.x}%, ${layout.y}%) scale(${layout.scale / 100})`;
        thumb.innerHTML = '';
      } else {
        btn.classList.remove('is-transparent-slot');
        thumb.setAttribute('style', `aspect-ratio:${ratio};background-color:transparent;`);
        thumb.style.transform = `translate(${layout.x}%, ${layout.y}%) scale(${layout.scale / 100})`;
        thumb.innerHTML = FIGURE_ICONS[slot] || ICONS[slot] || '';
      }
      btn.setAttribute('aria-label', btn.getAttribute('data-label'));
    }
  });

  const boardScale = Math.min(140, Math.max(70, Number(state.profile?.figureBoardScale) || 100));
  document.documentElement.style.setProperty('--figure-board-scale', (boardScale / 100).toFixed(2));

  const boardEl = document.getElementById('figureBoard');
  if (boardEl) {
    let maxRatio = 0.82;
    const equipped = ['top', 'bottom', 'shoes', 'hat'].map(s => state.today[s] ? findItem(state.today[s]) : null).filter(Boolean);
    const hasPhotoItem = equipped.some(it => !!it.image);
    if (hasPhotoItem) {
      equipped.forEach(it => {
        if (it.image && trimBoundsCache.has(it.image)) {
          const b = trimBoundsCache.get(it.image);
          if (b && b.contentWidth) {
            maxRatio = Math.max(maxRatio, b.contentWidth);
          }
        }
      });
      const snugW = Math.round(Math.min(142, Math.max(116, 134 * maxRatio + 12)));
      boardEl.style.setProperty('--figure-board-width', snugW + 'px');
    } else {
      boardEl.style.removeProperty('--figure-board-width');
    }
  }

  const outerItem = state.today.outer ? findItem(state.today.outer) : null;
  const accItem = state.today.accessory ? findItem(state.today.accessory) : null;
  const hintParts = [];
  if (outerItem) hintParts.push(`外套：${outerItem.name}`);
  if (accItem) hintParts.push(`配件：${accItem.name}`);
  const extrasButton = document.getElementById('figureExtrasLink');
  if (extrasButton) {
    const extrasLabel = hintParts.length ? hintParts.join('、') : '選擇外套或配件';
    extrasButton.setAttribute('aria-label', extrasLabel);
    extrasButton.title = extrasLabel;
  }
  const outerBadge = document.getElementById('extrasOuterBadge');
  if (outerBadge) {
    outerBadge.hidden = !state.today.outer;
  }

  const rack = state.items.filter(i => i.status === 'resting' || isPreCutoffDirtyToday(i));
  // 睡衣與睡褲在暫存衣架中自動排在最下面
  rack.sort((a, b) => {
    const isPajamaA = ['pajamaTop', 'pajamaBottom'].includes(a.category) || (a.tags || []).some(t => t.includes('睡衣') || t.includes('睡褲')) || a.name.includes('睡衣') || a.name.includes('睡褲');
    const isPajamaB = ['pajamaTop', 'pajamaBottom'].includes(b.category) || (b.tags || []).some(t => t.includes('睡衣') || t.includes('睡褲')) || b.name.includes('睡衣') || b.name.includes('睡褲');
    if (isPajamaA && !isPajamaB) return 1;
    if (!isPajamaA && isPajamaB) return -1;
    return 0;
  });
  const basket = state.items.filter(i => i.status === 'dirty' && !isPreCutoffDirtyToday(i));
  const pendingConsumables = getPendingLaundryConsumables();
  const towel = state.consumables.find(c => c.id === state.activeTowel && !c.laundryPending) || state.consumables.find(c => isTowelId(c.id) && !c.laundryPending);
  const towelDays = towel ? daysUsed(towel) : 0;
  renderChipList('tempRackList', 'tempRackEmpty', rack, { pinActiveTowel: true, pinActivePajama: true, pinActiveSportPants: true });
  renderChipList('basketList', 'basketEmpty', basket, { pendingConsumables, isLaundry: true });
  const daysSinceWash = Math.max(0, daysBetween(state.laundry.lastWashDate, todayStr()));
  const totalBasketCount = basket.length + pendingConsumables.length;
  document.getElementById('basketTitle').textContent = `洗衣籃・${daysSinceWash}天`;
  const basketBadge = document.getElementById('basketBadge');
  if (basketBadge) {
    basketBadge.textContent = totalBasketCount > 0 ? String(totalBasketCount) : '';
    basketBadge.style.display = totalBasketCount > 0 ? 'inline-flex' : 'none';
  }
  const rackCount = rack.length;
  const rackTitle = document.getElementById('rackTitle') || document.querySelector('#card-rack .rack-title');
  if (rackTitle) rackTitle.textContent = '暫存衣架';
  const rackBadge = document.getElementById('rackBadge');
  if (rackBadge) {
    rackBadge.textContent = rackCount > 0 ? String(rackCount) : '';
    rackBadge.style.display = rackCount > 0 ? 'inline-flex' : 'none';
  }
}
function renderChipList(listId, emptyId, items, opts) {
  const list = document.getElementById(listId);
  const empty = document.getElementById(emptyId);
  list.innerHTML = '';

  if (opts && opts.pinActiveTowel) {
    const towel = state.consumables.find(c => c.id === state.activeTowel);
    if (towel) {
      const chip = document.createElement('button');
      chip.className = 'rack-chip is-pinned';
      chip.type = 'button';
      const towelImg = consumableImage(towel);
      const thumbHtml = towelImg ? `<img src="${towelImg}" alt="" style="width:100%;height:100%;object-fit:cover;border-radius:inherit">` : (ICONS[towel.icon] || '');
      chip.innerHTML = `<span class="rack-chip-thumb">${thumbHtml}</span><span class="rack-chip-text">${escapeHtml(towel.name)}・已用 ${daysUsed(towel)} 天</span>`;
      chip.addEventListener('click', e => { e.stopPropagation(); openConsumableDetail(towel.id); });
      list.appendChild(chip);
    }
  }

  if (opts && opts.pinActivePajama && state.activePajama) {
    const pajamaItem = findItem(state.activePajama.id);
    if (pajamaItem) {
      const pDays = daysBetween(state.activePajama.startDate, todayStr()) + 1;
      const chip = document.createElement('button');
      chip.className = 'rack-chip is-pinned';
      chip.type = 'button';
      const thumb = pajamaItem.image
        ? `<img class="rack-chip-thumb" src="${pajamaItem.image}" alt="">`
        : `<span class="rack-chip-thumb">${ICONS.pajamaTop || categoryIcon(pajamaItem.category)}</span>`;
      chip.innerHTML = `${thumb}<span class="rack-chip-text">${escapeHtml(pajamaItem.name)}・睡衣已穿 ${pDays} 天</span>`;
      chip.addEventListener('click', e => { e.stopPropagation(); openPajamaDetail('pajama'); });
      list.appendChild(chip);
    }
  }

  if (opts && opts.pinActiveSportPants && state.activeSportPants) {
    const spItem = findItem(state.activeSportPants.id);
    if (spItem) {
      const spDays = daysBetween(state.activeSportPants.startDate, todayStr()) + 1;
      const chip = document.createElement('button');
      chip.className = 'rack-chip is-pinned';
      chip.type = 'button';
      const thumb = spItem.image
        ? `<img class="rack-chip-thumb" src="${spItem.image}" alt="">`
        : `<span class="rack-chip-thumb">${categoryIcon('bottom')}</span>`;
      chip.innerHTML = `${thumb}<span class="rack-chip-text">${escapeHtml(spItem.name)}・運動褲已穿 ${spDays} 天</span>`;
      chip.addEventListener('click', e => { e.stopPropagation(); openPajamaDetail('sportPants'); });
      list.appendChild(chip);
    }
  }

  if (opts && Array.isArray(opts.pendingConsumables)) {
    opts.pendingConsumables.forEach(c => {
      const chip = document.createElement('button');
      chip.className = 'rack-chip rack-chip-consumable';
      chip.type = 'button';
      const cImg = consumableImage(c);
      const thumbHtml = cImg ? `<img src="${cImg}" alt="" style="width:100%;height:100%;object-fit:cover;border-radius:inherit">` : (ICONS[c.icon] || '');
      chip.innerHTML = `<span class="rack-chip-thumb">${thumbHtml}</span><span class="rack-chip-text">${escapeHtml(c.name)}・等待清洗中</span>`;
      chip.addEventListener('click', e => { e.stopPropagation(); openConsumableDetail(c.id); });
      list.appendChild(chip);
    });
  }

  if (!items.length && !list.children.length) {
    empty.hidden = false;
    empty.style.display = 'block';
    return;
  }
  empty.hidden = true;
  empty.style.display = 'none';
  items.forEach(item => {
    const chip = document.createElement('button');
    chip.className = 'rack-chip';
    chip.type = 'button';
    const thumb = item.image
      ? `<img class="rack-chip-thumb" src="${item.image}" alt="">`
      : `<span class="rack-chip-thumb">${categoryIcon(item.category)}</span>`;
    
    let textHtml = '';
    if (opts && opts.isLaundry) {
      const daysWorn = getItemDaysWorn(item);
      textHtml = `${escapeHtml(item.name)}・已穿 ${daysWorn} 天`;
    } else {
      textHtml = `${escapeHtml(item.name)}（${item.wearCount || 0}次）`;
    }
    chip.innerHTML = `${thumb}<span class="rack-chip-text">${textHtml}</span>`;
    chip.addEventListener('click', e => { e.stopPropagation(); openItemDetail(item.id); });
    list.appendChild(chip);
  });
}
function openRackOverview() {
  const grid = document.getElementById('rackOverviewGrid');
  const empty = document.getElementById('rackOverviewEmpty');
  grid.innerHTML = '';

  const towel = state.consumables.find(c => c.id === state.activeTowel && !c.laundryPending) || state.consumables.find(c => isTowelId(c.id) && !c.laundryPending);
  const towelDays = towel ? daysUsed(towel) : 0;
  const titleEl = document.querySelector('#modal-rack-overview .modal-head h2');
  if (titleEl) titleEl.textContent = '暫存衣架';

  const pinnedWrap = document.getElementById('rackOverviewPinnedTowel');
  if (pinnedWrap) {
    pinnedWrap.innerHTML = '';
    const hasTowel = Boolean(towel);
    const hasPajama = Boolean(state.activePajama && findItem(state.activePajama.id));
    const hasSportPants = Boolean(state.activeSportPants && findItem(state.activeSportPants.id));

    if (hasTowel || hasPajama || hasSportPants) {
      pinnedWrap.hidden = false;
      const pinnedContainer = document.createElement('div');
      pinnedContainer.className = 'rack-pinned-group';
      pinnedContainer.style.cssText = 'margin:12px 16px 4px;display:flex;flex-direction:column;gap:8px;';

      if (hasTowel) {
        const chip = document.createElement('div');
        chip.className = 'rack-pinned-towel-card';
        chip.style.cssText = 'padding:12px 14px;border-radius:14px;background:var(--card-bg, #fff);border:1px solid var(--border,#e2e8f0);display:flex;align-items:center;gap:12px;cursor:pointer;box-shadow:0 1px 3px rgba(0,0,0,0.04);';
        const towelImg = consumableImage(towel);
        const thumbHtml = towelImg ? `<img src="${towelImg}" alt="" style="width:38px;height:38px;object-fit:cover;border-radius:10px;">` : `<span style="width:38px;height:38px;border-radius:10px;background:var(--subtle-bg,#f1f5f9);display:flex;align-items:center;justify-content:center;">${ICONS[towel.icon] || ''}</span>`;
        chip.innerHTML = `${thumbHtml}<div style="flex:1"><div style="font-weight:600;font-size:14px;color:var(--text-main,#0f172a);">${escapeHtml(towel.name)}</div><div style="font-size:12px;color:var(--text-muted,#64748b);">浴巾已使用 ${daysUsed(towel)} 天・置頂使用中</div></div>`;
        chip.addEventListener('click', () => {
          modalReturnTo = 'modal-rack-overview';
          openConsumableDetail(towel.id);
        });
        pinnedContainer.appendChild(chip);
      }

      if (hasPajama) {
        const pajama = findItem(state.activePajama.id);
        const pDays = daysBetween(state.activePajama.startDate, todayStr()) + 1;
        const cycle = state.profile.washThresholds?.pajama || 14;
        const pajamaChip = document.createElement('div');
        pajamaChip.className = 'rack-pinned-pajama-card';
        pajamaChip.style.cssText = 'padding:12px 14px;border-radius:14px;background:var(--card-bg, #fff);border:1px solid var(--border,#e2e8f0);display:flex;align-items:center;justify-content:space-between;gap:12px;cursor:pointer;box-shadow:0 1px 3px rgba(0,0,0,0.04);';
        const pThumb = pajama.image
          ? `<img src="${pajama.image}" alt="" style="width:38px;height:38px;object-fit:cover;border-radius:10px;">`
          : `<span style="width:38px;height:38px;border-radius:10px;background:var(--subtle-bg,#f1f5f9);display:flex;align-items:center;justify-content:center;">${ICONS.pajamaTop || categoryIcon(pajama.category)}</span>`;
        pajamaChip.innerHTML = `
          <div style="display:flex;align-items:center;gap:12px;flex:1;min-width:0;">
            ${pThumb}
            <div style="flex:1;min-width:0;">
              <div style="font-weight:600;font-size:14px;color:var(--text-main,#0f172a);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${escapeHtml(pajama.name)}</div>
              <div style="font-size:12px;color:var(--text-muted,#64748b);">睡衣已連續穿 ${pDays} 天・置頂使用中</div>
            </div>
          </div>
          <button type="button" class="btn btn-secondary" id="btnRackSendPajama" style="padding:6px 12px;font-size:12px;white-space:nowrap;flex-shrink:0;">丟進洗衣籃</button>
        `;
        pajamaChip.addEventListener('click', (e) => {
          if (e.target.closest('#btnRackSendPajama')) return;
          modalReturnTo = 'modal-rack-overview';
          openPajamaDetail('pajama');
        });
        pajamaChip.querySelector('#btnRackSendPajama').addEventListener('click', (e) => {
          e.stopPropagation();
          sendPajamaToLaundry();
        });
        pinnedContainer.appendChild(pajamaChip);
      }

      if (hasSportPants) {
        const sportPants = findItem(state.activeSportPants.id);
        const spDays = daysBetween(state.activeSportPants.startDate, todayStr()) + 1;
        const spChip = document.createElement('div');
        spChip.className = 'rack-pinned-pajama-card';
        spChip.style.cssText = 'padding:12px 14px;border-radius:14px;background:var(--card-bg, #fff);border:1px solid var(--border,#e2e8f0);display:flex;align-items:center;justify-content:space-between;gap:12px;cursor:pointer;box-shadow:0 1px 3px rgba(0,0,0,0.04);';
        const spThumb = sportPants.image
          ? `<img src="${sportPants.image}" alt="" style="width:38px;height:38px;object-fit:cover;border-radius:10px;">`
          : `<span style="width:38px;height:38px;border-radius:10px;background:var(--subtle-bg,#f1f5f9);display:flex;align-items:center;justify-content:center;">${categoryIcon('bottom')}</span>`;
        spChip.innerHTML = `
          <div style="display:flex;align-items:center;gap:12px;flex:1;min-width:0;">
            ${spThumb}
            <div style="flex:1;min-width:0;">
              <div style="font-weight:600;font-size:14px;color:var(--text-main,#0f172a);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${escapeHtml(sportPants.name)}</div>
              <div style="font-size:12px;color:var(--text-muted,#64748b);">運動褲已連續穿 ${spDays} 天・置頂使用中</div>
            </div>
          </div>
          <button type="button" class="btn btn-secondary" id="btnRackSendSportPants" style="padding:6px 12px;font-size:12px;white-space:nowrap;flex-shrink:0;">丟進洗衣籃</button>
        `;
        spChip.addEventListener('click', (e) => {
          if (e.target.closest('#btnRackSendSportPants')) return;
          modalReturnTo = 'modal-rack-overview';
          openPajamaDetail('sportPants');
        });
        spChip.querySelector('#btnRackSendSportPants').addEventListener('click', (e) => {
          e.stopPropagation();
          sendSportPantsToLaundry();
        });
        pinnedContainer.appendChild(spChip);
      }

      pinnedWrap.appendChild(pinnedContainer);
      const divider = document.createElement('hr');
      divider.style.cssText = 'margin:14px 16px 18px;border:none;border-top:1px solid var(--color-line,#e2e8f0);';
      pinnedWrap.appendChild(divider);
    } else {
      pinnedWrap.hidden = true;
    }
  }

  const pinnedIds = new Set([state.activePajama?.id, state.activeSportPants?.id].filter(Boolean));
  const items = state.items.filter(i => (i.status === 'resting' || isPreCutoffDirtyToday(i)) && !pinnedIds.has(i.id));
  empty.hidden = items.length !== 0;
  items.forEach(item => grid.appendChild(buildItemCard(item, { rackMode: true, returnTo: 'modal-rack-overview' })));
  openModal('modal-rack-overview');
}

/* ============================================================
   COMPONENT LIBRARY: ItemBrowser Architecture
   Layer 1: Query Layer (pure functions: SORTERS, queryItems)
   Layer 2: Card Layer (pure function: buildItemCard with opts)
   Layer 3: Component Layer (createItemBrowser, filter controller)
   ============================================================ */
const SORTERS = {
  recent:    { label: '最近新增', cmp: (a, b) => (b.createdAt || 0) - (a.createdAt || 0) },
  wearCount: { label: '穿著次數', cmp: (a, b) => (b.wearCount || 0) - (a.wearCount || 0) },
  totalWear: { label: '累計穿著', cmp: (a, b) => (b.totalWearCount || 0) - (a.totalWearCount || 0) },
  lastWorn:  { label: '最近穿著', cmp: (a, b) => (b.lastWornDate || '').localeCompare(a.lastWornDate || '') },
  name:      { label: '名稱',     cmp: (a, b) => a.name.localeCompare(b.name, 'zh-Hant') },
  modified:  { label: '最近修改', cmp: (a, b) => (Number(b.modifiedAt || b.createdAt || 0) - Number(a.modifiedAt || a.createdAt || 0)) },
};
const DEFAULT_SORT_KEYS = ['recent', 'wearCount', 'lastWorn', 'name'];

function isFiltered(filters) {
  if (!filters) return false;
  return (filters.status && filters.status !== 'all') ||
    (filters.tags && filters.tags.length > 0) ||
    (filters.colors && filters.colors.length > 0) ||
    (filters.brands && filters.brands.length > 0) ||
    !!filters.invert;
}

function itemMatchesSearch(item, q) {
  if (!q) return true;
  const hay = [
    item.name,
    item.brand || '',
    item.color || '',
    item.colorFamily || '',
    item.price != null ? String(item.price) : '',
    fmtDate(item.purchaseDate || ''),
    fmtDate(item.lastWornDate || ''),
    (item.tags || []).join(' '),
    categoryLabel(item.category),
  ].join(' ').toLowerCase();
  return hay.includes(q.toLowerCase());
}

function queryItems(items, q) {
  q = q || {};
  const out = (items || []).filter(i => {
    if (q.cat != null && q.matchCategory && !q.matchCategory(i, q.cat)) return false;
    if (q.filters && !itemMatchesFilters(i, q.filters)) return false;
    return itemMatchesSearch(i, q.query);
  });
  const sorter = SORTERS[q.sort] || SORTERS.recent;
  return out.slice().sort(sorter.cmp);
}

window.SORTERS = SORTERS;
window.queryItems = queryItems;

function createItemBrowser(cfg) {
  const features = Object.assign({ count: true, search: true, filter: true, select: false }, cfg.features);
  const sortKeys = cfg.sortKeys || DEFAULT_SORT_KEYS;
  const mk = (tag, cls) => { const n = document.createElement(tag); if (cls) n.className = cls; return n; };
  const role = (n, r) => { n.setAttribute('data-role', r); return n; };
  const iconBtn = (name, label, r) => {
    const b = role(mk('button', 'icon-only-btn'), r);
    b.type = 'button'; b.setAttribute('aria-label', label);
    const s = mk('span'); s.setAttribute('data-icon', name); s.innerHTML = ICONS[name] || '';
    b.appendChild(s);
    return b;
  };

  const B = { cfg, visible: [], state: null };
  const freshState = over => Object.assign({
    cat: cfg.defaultCat != null ? cfg.defaultCat : null,
    sort: cfg.defaultSort || sortKeys[0],
    query: '',
    filters: { status: 'all', tags: [], colors: [], brands: [], invert: false },
    searchOpen: false,
    selectMode: false,
    selected: new Set(),
  }, over || {});
  B.state = freshState();

  const root = cfg.mount;
  if (!root) return B;
  root.innerHTML = '';
  root.classList.add('item-browser');
  root.setAttribute('data-ib', cfg.id);

  const catRow = role(mk('div', 'chip-row'), 'categories');
  const sortRow = mk('div', 'sort-row');
  const sortSel = role(mk('select', 'sort-select'), 'sort');
  sortKeys.forEach(k => {
    const s = SORTERS[k];
    if (s) {
      const o = mk('option'); o.value = k; o.textContent = s.label; sortSel.appendChild(o);
    }
  });
  const right = mk('div', 'sort-row-right');
  let filterBtn = null, badgeEl = null, searchBtn = null, selectBtn = null;
  if (features.filter) {
    filterBtn = iconBtn('filter', '篩選', 'filter');
    badgeEl = mk('span', 'filter-badge'); badgeEl.hidden = true;
    filterBtn.appendChild(badgeEl);
    right.appendChild(filterBtn);
  }
  if (features.search) { searchBtn = iconBtn('search', '搜尋', 'search'); right.appendChild(searchBtn); }
  if (features.select) {
    selectBtn = role(mk('button', 'select-mode-btn'), 'select-toggle');
    selectBtn.type = 'button'; selectBtn.textContent = '選取';
    right.appendChild(selectBtn);
  }
  sortRow.appendChild(sortSel);
  sortRow.appendChild(right);

  const searchRow = role(mk('div', 'search-row is-hidden'), 'search-row');
  const searchInput = role(mk('input'), 'search-input');
  searchInput.type = 'text'; searchInput.placeholder = '搜尋名稱、價格、日期…';
  const searchClear = role(mk('button', 'search-clear-btn'), 'search-clear');
  searchClear.type = 'button'; searchClear.textContent = '取消';
  searchRow.appendChild(searchInput); searchRow.appendChild(searchClear);

  const extraSlot = mk('div');
  const countEl = role(mk('p', 'item-count'), 'count');
  const grid = role(mk('div', 'item-grid'), 'grid');
  const emptyEl = role(mk('p', 'empty-hint'), 'empty'); emptyEl.hidden = true;
  const footerSlot = mk('div');

  const bar = role(mk('div', 'select-bar is-hidden'), 'select-bar');
  const barCount = role(mk('p'), 'select-count');
  const barActions = mk('div', 'select-bar-actions');
  const barBtn = (label, cls) => { const b = mk('button', 'btn-secondary' + (cls ? ' ' + cls : '')); b.type = 'button'; b.textContent = label; return b; };
  if (features.select) {
    const btnAll = role(barBtn('全選'), 'select-all');
    btnAll.addEventListener('click', () => {
      const st = B.state;
      const allOn = B.visible.length > 0 && B.visible.every(i => st.selected.has(i.id));
      if (allOn) st.selected.clear(); else B.visible.forEach(i => st.selected.add(i.id));
      B.render();
    });
    barActions.appendChild(btnAll);
    (cfg.selectActions || []).forEach(a => {
      const b = role(barBtn(a.label, a.kind === 'danger' ? 'btn-danger' : ''), 'select-action');
      b.addEventListener('click', () => {
        if (!B.state.selected.size) { toast('請先選取單品'); return; }
        a.run(Array.from(B.state.selected), B);
      });
      barActions.appendChild(b);
    });
    const btnCancel = role(barBtn('取消'), 'select-cancel');
    btnCancel.addEventListener('click', () => B.setSelectMode(false));
    barActions.appendChild(btnCancel);
  }
  bar.appendChild(barCount); bar.appendChild(barActions);

  [catRow, sortRow, searchRow, extraSlot, countEl, grid, emptyEl, footerSlot, bar].forEach(n => root.appendChild(n));

  sortSel.addEventListener('change', () => { B.state.sort = sortSel.value; B.render(); });
  if (filterBtn) filterBtn.addEventListener('click', () => openFilterFor(B));
  if (searchBtn) searchBtn.addEventListener('click', () => {
    B.state.searchOpen = !B.state.searchOpen;
    B.render();
    if (B.state.searchOpen) searchInput.focus();
  });
  searchInput.addEventListener('input', () => { B.state.query = searchInput.value.trim(); B.render(); });
  searchClear.addEventListener('click', () => {
    B.state.query = ''; B.state.searchOpen = false; searchInput.value = '';
    B.render();
  });
  if (selectBtn) selectBtn.addEventListener('click', () => B.setSelectMode(!B.state.selectMode));

  B.setSelectMode = on => {
    B.state.selectMode = on;
    B.state.selected.clear();
    if (cfg.onSelectModeChange) cfg.onSelectModeChange(on);
    B.render();
  };
  B.reset = over => {
    B.state = freshState(over);
    searchInput.value = '';
    if (cfg.onSelectModeChange) cfg.onSelectModeChange(false);
    B.render();
  };

  const cardOpts = (item, idx) => {
    const st = B.state;
    return {
      selectMode: st.selectMode,
      selected: st.selected.has(item.id),
      badge: cfg.badge ? cfg.badge(item, idx, B) : null,
      subtitle: cfg.subtitle ? cfg.subtitle(item) : null,
      onLongPress: (cfg.onLongPress && !st.selectMode) ? cfg.onLongPress : null,
      onTap: it => {
        if (B.state.selectMode) {
          if (B.state.selected.has(it.id)) B.state.selected.delete(it.id); else B.state.selected.add(it.id);
          B.render();
        } else cfg.onItemTap(it);
      },
    };
  };

  B.render = () => {
    const st = B.state;
    const cats = cfg.categories ? cfg.categories() : null;
    if (cats && cats.length && !cats.some(c => c.id === st.cat)) st.cat = cats[0].id;

    if (!cats) catRow.classList.add('is-hidden');
    else {
      catRow.classList.remove('is-hidden');
      const keep = catRow.scrollLeft;
      catRow.innerHTML = '';
      cats.forEach(c => {
        const chip = mk('button', 'chip' + (st.cat === c.id ? ' is-active' : ''));
        chip.type = 'button'; chip.textContent = c.label; chip.setAttribute('data-cat', c.id);
        chip.addEventListener('click', () => { B.state.cat = c.id; B.render(); });
        catRow.appendChild(chip);
      });
      if (cfg.addCategory) {
        const add = mk('button', 'chip chip-add');
        add.type = 'button'; add.textContent = '+ 新增分類';
        add.addEventListener('click', cfg.addCategory);
        catRow.appendChild(add);
      }
      catRow.scrollLeft = keep;
    }

    B.visible = queryItems(cfg.getItems(), {
      cat: cats ? st.cat : null, matchCategory: cfg.matchCategory,
      query: st.query, filters: st.filters, sort: st.sort,
    });
    if (st.selectMode) {
      const vis = new Set(B.visible.map(i => i.id));
      Array.from(st.selected).forEach(id => { if (!vis.has(id)) st.selected.delete(id); });
    }

    sortSel.value = st.sort;
    if (badgeEl) badgeEl.hidden = !isFiltered(st.filters);
    if (selectBtn) selectBtn.classList.toggle('is-active', st.selectMode);
    searchRow.classList.toggle('is-hidden', !st.searchOpen);
    countEl.hidden = !features.count;
    countEl.textContent = `${B.visible.length} 件`;

    extraSlot.innerHTML = '';
    if (cfg.renderExtra) { const n = cfg.renderExtra(B); if (n) extraSlot.appendChild(n); }
    footerSlot.innerHTML = '';
    if (cfg.footer) { const n = cfg.footer(B); if (n) footerSlot.appendChild(n); }

    grid.innerHTML = '';
    B.visible.forEach((item, idx) => grid.appendChild(buildItemCard(item, cardOpts(item, idx))));
    if (!B.visible.length) {
      let text = cfg.emptyText ? cfg.emptyText(B) : null;
      if (text == null) text = (st.query || isFiltered(st.filters)) ? '沒有符合的單品' : '目前沒有單品';
      emptyEl.textContent = text;
      emptyEl.hidden = false;
    } else emptyEl.hidden = true;

    bar.classList.toggle('is-hidden', !(features.select && st.selectMode));
    barCount.textContent = `已選 ${st.selected.size} 件`;
  };

  B.els = { root, catRow, sortSel, searchInput, grid, bar };
  B.render();
  return B;
}

let filterTarget = null;
function openFilterFor(B) {
  filterTarget = B;
  if (B && B.state && B.state.filters) {
    B.state.filters = Object.assign({ status: 'all', tags: [], colors: [], brands: [], invert: false }, B.state.filters);
  }
  openFilterModal('browser');
}

let rankBrowser = null;
function initBrowsers() {
  const rankMount = document.getElementById('rankBrowserMount');
  if (rankMount && !rankBrowser) {
    rankBrowser = createItemBrowser({
      id: 'rank',
      mount: rankMount,
      features: { count: false, search: true, filter: true, select: false },
      sortKeys: ['totalWear', 'wearCount', 'lastWorn', 'name'],
      defaultSort: 'totalWear',
      categories: () => [{ id: 'all', label: '全部' }].concat(allCategoryIds().map(id => ({ id, label: categoryLabel(id) }))),
      matchCategory: (i, cat) => cat === 'all' ? true : i.category === cat,
      getItems: () => {
        const entries = allOotdEntries();
        const today = todayStr();
        const monthPrefix = `${uiCalMonth.y}-${String(uiCalMonth.m + 1).padStart(2, '0')}`;
        let periodEntries = entries;
        if (uiRankPeriod === 'month') {
          periodEntries = entries.filter(e => e.date?.startsWith(monthPrefix));
        } else if (uiRankPeriod === '30d') {
          periodEntries = entries.filter(e => e.date && daysBetween(e.date, today) <= 30);
        } else if (uiRankPeriod === 'custom') {
          const sDate = document.getElementById('rankStartDate')?.value;
          const eDate = document.getElementById('rankEndDate')?.value;
          periodEntries = entries.filter(e => {
            if (!e.date) return false;
            if (sDate && e.date < sDate) return false;
            if (eDate && e.date > eDate) return false;
            return true;
          });
        }
        const periodWearCounts = {};
        periodEntries.forEach(e => {
          ALL_SLOTS.forEach(slot => {
            const itemId = e[slot];
            if (itemId) periodWearCounts[itemId] = (periodWearCounts[itemId] || 0) + 1;
          });
        });
        return state.items
          .filter(i => i.status !== 'retired')
          .map(i => {
            const count = uiRankPeriod === 'all' ? (i.totalWearCount || 0) : (periodWearCounts[i.id] || 0);
            return Object.assign({}, i, { periodWearCount: count });
          })
          .filter(i => (uiRankPeriod === 'all' ? (i.totalWearCount || 0) > 0 : (i.periodWearCount || 0) > 0));
      },
      onItemTap: item => openItemDetail(item.id),
      badge: (item, idx, B) => (B.state.sort === 'totalWear' || B.state.sort === 'wearCount') ? `#${idx + 1}` : null,
      subtitle: item => uiRankPeriod === 'all' ? `穿過 ${item.totalWearCount || 0} 次` : `穿過 ${item.periodWearCount || 0} 次`,
      emptyText: B => (B.state.query || isFiltered(B.state.filters)) ? null : '這段期間還沒有穿搭紀錄，去主頁試穿看看吧',
    });
  }
  window.itemBrowsers = Object.assign({}, window.itemBrowsers, { rank: rankBrowser });
}

/* ---- Wardrobe tab ---- */
let uiWardrobeCat = 'all';
let uiWardrobeSort = (() => {
  try { return localStorage.getItem('wm_wardrobe_sort') || 'recent'; } catch (_) { return 'recent'; }
})();
let uiWardrobeFilters = (() => {
  try {
    const raw = localStorage.getItem('wm_wardrobe_filters');
    if (raw) return JSON.parse(raw);
  } catch (_) {}
  return { status: 'all', tags: [], colors: [], brands: [], invert: false };
})();
let uiSearchQuery = '';
let uiSelectMode = false;
let uiSelectedIds = new Set();
let didDragSelectMove = false;

const PRESET_SYSTEM_TAGS = ['.內衣', '.保暖衣', '.睡衣', '.睡褲'];

function allTagsUsed() {
  const set = new Set(PRESET_SYSTEM_TAGS);
  state.items.forEach(i => (i.tags || []).forEach(t => set.add(t)));
  return Array.from(set).sort((a, b) => a.localeCompare(b, 'zh-Hant'));
}
function isFilterActive() {
  return uiWardrobeFilters.status !== 'all' ||
    uiWardrobeFilters.tags.length > 0 ||
    uiWardrobeFilters.colors.length > 0 ||
    uiWardrobeFilters.brands.length > 0 ||
    uiWardrobeFilters.invert;
}

function renderCategoryChips() {
  const row = document.getElementById('categoryChips');
  if (!row) return;
  row.innerHTML = '';
  const defs = [{ id: 'all', label: '全部' }]
    .concat(allCategoryIds().map(id => ({ id, label: categoryLabel(id) })))
    .concat([{ id: 'retired', label: '典藏' }]);
  defs.forEach(d => {
    const chip = document.createElement('button');
    chip.type = 'button';
    chip.className = 'chip' + (uiWardrobeCat === d.id ? ' is-active' : '');
    const iconSvg = categoryIcon(d.id);
    chip.innerHTML = (iconSvg ? `<span class="chip-icon">${iconSvg}</span>` : '') + `<span>${escapeHtml(d.label)}</span>`;
    chip.addEventListener('click', () => { uiWardrobeCat = d.id; renderCategoryChips(); renderWardrobe(); });
    row.appendChild(chip);
  });
  const addChip = document.createElement('button');
  addChip.type = 'button';
  addChip.className = 'chip chip-add';
  addChip.innerHTML = `<span class="chip-icon">${ICONS.plus || '+'}</span><span>新增分類</span>`;
  addChip.addEventListener('click', () => openModal('modal-category'));
  row.appendChild(addChip);
}

function normalizeItemColorFamily(item) {
  const raw = String(item?.colorFamily || item?.color || '').trim();
  const aliases = { '黑':'黑色', '白':'白色', '灰':'灰色', '藏青':'藍色', '藍':'藍色', '灰牛仔':'藍色', '米':'米/杏色', '棕':'棕色', '綠':'綠色', '紅':'紅色', '粉紅':'粉色', '粉':'粉色', '黃':'黃色', '橘':'橘色', '紫':'紫色', '多色':'多色' };
  if (aliases[raw]) return aliases[raw];
  if (COLOR_FAMILIES.some(f => f.name === raw)) return raw;
  if (item?.colorHex) return classifyColorFamily(item.colorHex);
  return raw;
}

function itemMatchesFilters(item, filters) {
  const f = filters || uiWardrobeFilters;
  if (!f) return true;
  const hasStatus = f.status && f.status !== 'all';
  const hasTags = f.tags && f.tags.length > 0;
  const hasColors = f.colors && f.colors.length > 0;
  const hasBrands = f.brands && f.brands.length > 0;

  if (!hasStatus && !hasTags && !hasColors && !hasBrands) return true;

  const statusMatch = !hasStatus || item.status === f.status;
  const tagMatch = !hasTags || f.tags.every(t => (item.tags || []).includes(t));
  const itemFamily = normalizeItemColorFamily(item);
  const colorMatch = !hasColors || f.colors.includes(itemFamily);
  const brandMatch = !hasBrands || (
    item.brand && f.brands.includes(item.brand)
  );

  const matched = statusMatch && tagMatch && colorMatch && brandMatch;
  if (f.invert) {
    return !matched;
  }
  return matched;
}

const WARDROBE_CAT_ORDER = {
  top: 10,
  inner: 12,
  thermal: 14,
  outer: 20,
  bottom: 30,
  shoes: 40,
  hat: 50,
  bag: 60,
  accessory: 70,
  other: 80
};

let uiWardrobeCompact = localStorage.getItem('wm_wardrobe_compact') === 'true';
let uiDenseCols = localStorage.getItem('wm_wardrobe_dense_cols') || '10';
let lastNonRetiredCat = 'all';

function updateCompactGridState() {
  const grid = document.getElementById('wardrobeGrid');
  const btn = document.getElementById('btnWardrobeCompactGrid');
  const scaleBtn = document.getElementById('btnDenseScaleToggle');
  const scaleLabel = document.getElementById('denseScaleLabel');

  if (grid) {
    grid.classList.toggle('is-dense-grid', uiWardrobeCompact);
    grid.classList.toggle('is-dense-8', uiWardrobeCompact && uiDenseCols === '8');
    grid.classList.toggle('is-dense-10', uiWardrobeCompact && uiDenseCols === '10');
  }
  if (btn) btn.classList.toggle('is-active', uiWardrobeCompact);
  if (scaleBtn) {
    scaleBtn.classList.toggle('is-hidden', !uiWardrobeCompact);
    if (scaleLabel) scaleLabel.textContent = `${uiDenseCols} 列`;
  }
}

function getVisibleWardrobeItems() {
  let items = state.items.filter(i => {
    if (uiWardrobeCat === 'all') { if (i.status === 'retired') return false; }
    else if (uiWardrobeCat === 'retired') { if (i.status !== 'retired') return false; }
    else { if (i.category !== uiWardrobeCat || i.status === 'retired') return false; }
    if (!itemMatchesFilters(i)) return false;
    if (!itemMatchesSearch(i, uiSearchQuery)) return false;
    return true;
  });
  return items.slice().sort((a, b) => {
    if (uiWardrobeSort === 'category') {
      const oA = WARDROBE_CAT_ORDER[a.category] ?? 99;
      const oB = WARDROBE_CAT_ORDER[b.category] ?? 99;
      if (oA !== oB) return oA - oB;
      return (b.createdAt || 0) - (a.createdAt || 0);
    }
    if (uiWardrobeSort === 'wearCount') return (b.totalWearCount || 0) - (a.totalWearCount || 0) || (b.wearCount || 0) - (a.wearCount || 0);
    if (uiWardrobeSort === 'lastWorn') return (b.lastWornDate||'').localeCompare(a.lastWornDate||'');
    if (uiWardrobeSort === 'modified') return (Number(b.modifiedAt || b.createdAt || 0) - Number(a.modifiedAt || a.createdAt || 0));
    if (uiWardrobeSort === 'name') return a.name.localeCompare(b.name, 'zh-Hant');
    return (b.createdAt||0) - (a.createdAt||0);
  });
}

/* ==================== Newly Added Items Red Dot Indicator ==================== */
function getNewItemIds() {
  try {
    const raw = localStorage.getItem('wm_new_item_ids_v1');
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch (_) {
    return [];
  }
}

function isNewItemId(id) {
  if (!id) return false;
  return getNewItemIds().includes(String(id));
}

function markNewItemIds(ids) {
  if (!Array.isArray(ids) || !ids.length) return;
  const current = new Set(getNewItemIds());
  ids.forEach(id => { if (id) current.add(String(id)); });
  try {
    localStorage.setItem('wm_new_item_ids_v1', JSON.stringify(Array.from(current)));
  } catch (_) {}
  updateWardrobeTabDot();
}

function clearNewItemId(id) {
  if (!id) return;
  const current = new Set(getNewItemIds());
  if (current.has(String(id))) {
    current.delete(String(id));
    try {
      localStorage.setItem('wm_new_item_ids_v1', JSON.stringify(Array.from(current)));
    } catch (_) {}
    updateWardrobeTabDot();
    const card = document.querySelector(`.item-card[data-id="${id}"]`);
    if (card) {
      card.classList.remove('has-new-dot');
      card.querySelector('.item-new-dot')?.remove();
    }
  }
}

function updateWardrobeTabDot() {
  const newIds = getNewItemIds();
  const validIds = new Set((state.items || []).map(i => String(i.id)));
  const activeCount = newIds.filter(id => validIds.has(id)).length;
  const tabDot = document.getElementById('wardrobeTabDot');
  if (tabDot) {
    tabDot.hidden = activeCount === 0;
  }
}

function renderWardrobe() {
  const grid = document.getElementById('wardrobeGrid');
  const emptyHint = document.getElementById('wardrobeEmpty');
  const items = getVisibleWardrobeItems();
  const retiredView = uiWardrobeCat === 'retired';
  if (!retiredView) {
    lastNonRetiredCat = uiWardrobeCat;
  }
  document.getElementById('view-wardrobe').classList.toggle('is-retired-view', retiredView);
  document.getElementById('mainScroll')?.classList.toggle('is-retired-scroll', retiredView && activeView === 'wardrobe');
  document.getElementById('app')?.classList.toggle('is-retired-view', retiredView && activeView === 'wardrobe');
  const current = state.profile.weather?.current;
  const isNight = current && current.is_day != null ? Number(current.is_day) === 0 : (new Date().getHours() >= 18 || new Date().getHours() < 6);
  syncHomeThemeColor(activeView === 'home', isNight);
  const retiredBanner = document.getElementById('retiredBanner');
  if (retiredBanner) {
    retiredBanner.hidden = false;
    const titleEl = document.getElementById('retiredBannerTitle');
    const subEl = document.getElementById('retiredBannerSub');
    if (retiredView) {
      if (titleEl) titleEl.textContent = '返回主要衣櫥';
      if (subEl) subEl.textContent = '點擊回到日常衣櫥清單';
    } else {
      if (titleEl) titleEl.textContent = '已典藏衣物';
      if (subEl) subEl.textContent = '暫時不穿或已退役的單品放在這裡';
    }
  }
  document.getElementById('itemCount').textContent = retiredView ? `典藏・${items.length} 件` : `${items.length} 件`;
  document.getElementById('filterBadge').hidden = !isFilterActive();
  grid.innerHTML = '';
  emptyHint.hidden = items.length !== 0 || uiWardrobeCat !== 'all' || isFilterActive() || !!uiSearchQuery;
  items.forEach(item => grid.appendChild(buildItemCard(item)));
  document.getElementById('deleteCategoryWrap').classList.toggle('is-hidden', !uiWardrobeCat.startsWith('custom-'));
  updateCompactGridState();
  updateWardrobeTabDot();
}
function toggleItemSelection(id, cardEl) {
  if (uiSelectedIds.has(id)) uiSelectedIds.delete(id); else uiSelectedIds.add(id);
  const isSelected = uiSelectedIds.has(id);
  const countEl = document.getElementById('selectCount');
  if (countEl) countEl.textContent = `已選 ${uiSelectedIds.size} 件`;
  const btnAll = document.getElementById('btnSelectAll');
  if (btnAll) {
    const visible = getVisibleWardrobeItems();
    const allSelected = visible.length > 0 && visible.every(i => uiSelectedIds.has(i.id));
    btnAll.textContent = allSelected ? '取消全選' : '全選';
  }
  const el = cardEl || document.querySelector(`.item-card[data-id="${id}"]`);
  if (el) {
    el.classList.toggle('is-selected', isSelected);
  }
}
function washHistoryEntry(entry) {
  if (typeof entry === 'string') return { date: entry, basketAt: null, extraWash: false };
  return { date: entry?.date || '', basketAt: entry?.basketAt || null, extraWash: !!entry?.extraWash };
}
function washBoostMarkup(item, opts) {
  if (!opts || (!opts.laundryMode && !opts.rackMode)) return '';
  if (opts.rackMode && ['resting', 'dirty'].includes(item.status)) {
    return `<span class="wash-boost-toggle" data-item-card-action="send-basket" role="button" tabindex="0" title="丟進洗衣籃"><span class="wash-boost-icon">${ICONS.washBoost}</span><span>丟進洗衣籃</span></span>`;
  }
  if (opts.laundryMode && item.status === 'dirty') {
    return `<span class="wash-boost-toggle" data-item-card-action="wear-once-more" role="button" tabindex="0" title="移回暫存衣架"><span class="wash-boost-icon">${ICONS.washBoost}</span><span>移回暫存衣架</span></span>`;
  }
  return '';
}
function buildItemCard(item, opts) {
  opts = opts || {};
  const card = document.createElement('button');
  card.type = 'button';
  card.className = 'item-card';
  card.dataset.id = item.id;
  card.dataset.category = item.category || '';
  const statusClass = item.status === 'dirty' ? 'is-dirty' : item.status === 'resting' ? 'is-resting' : '';
  const isSelectMode = opts.selectMode != null ? opts.selectMode : uiSelectMode;
  const isSelected = opts.selected != null ? opts.selected : (uiSelectMode && uiSelectedIds.has(item.id));
  if (isSelectMode) card.classList.add('is-selectable');
  if (isSelected) card.classList.add('is-selected');
  const activityMeta = item.status === 'resting' && item.restingSince
    ? `（${fmtDate(item.restingSince)} 開始）`
    : item.status === 'dirty' && item.basketAt
      ? `（${fmtDate(item.basketAt)} 入籃）`
      : '';

  let infoHtml = '';
  const brandMarkup = itemCardBrandMarkup(item, 'tiny');
  if (opts && opts.laundryMode) {
    const daysWorn = getItemDaysWorn(item);
    const lastWashStr = item.lastWashedDate ? fmtDate(item.lastWashedDate) : (item.washHistory && item.washHistory[0]?.date ? fmtDate(item.washHistory[0].date) : '無紀錄');
    infoHtml = `
      ${brandMarkup}
      ${itemCardNameMarkup(item.name)}
      <div class="laundry-item-meta">
        <span class="lim-days">已穿 ${daysWorn} 天</span>
        <span class="lim-icon">${ICONS.sparkles || ''}</span>
        <span class="lim-wash">上次洗：${lastWashStr}</span>
      </div>
      ${washBoostMarkup(item, opts)}
    `;
  } else {
    const defaultWearText = (opts.rackMode || opts.tryonMode)
      ? `本輪 ${item.wearCount || 0} 次${activityMeta}`
      : `累計 ${item.totalWearCount || 0} 次${activityMeta}`;
    const wearSubtitle = opts.subtitle != null ? opts.subtitle : defaultWearText;
    infoHtml = `
      ${brandMarkup}
      ${itemCardNameMarkup(item.name)}
      <p class="item-wear">${escapeHtml(wearSubtitle)}</p>
      ${washBoostMarkup(item, opts)}
    `;
  }

  const restingWornCount = (() => {
    const days = getItemDaysWorn(item);
    return days > 0 ? days : (item.wearCount || 1);
  })();

  let cornerMarkup = '';
  if (isSelectMode || (opts && opts.isLaundrySelectMode)) {
    cornerMarkup = `<span class="item-card-check"></span>`;
  } else if (opts.badge) {
    cornerMarkup = `<span class="rank-badge">${escapeHtml(opts.badge)}</span>`;
  } else if (item.status !== 'retired') {
    cornerMarkup = `<span class="item-status-dot ${statusClass}"></span>`;
  }

  const restingBadge = !opts.badge && item.status === 'resting'
    ? `<span class="item-resting-badge">已穿 ${restingWornCount} 次</span>`
    : (!opts.badge && item.status === 'dirty' && opts && opts.tryonMode ? `<span class="item-dirty-badge">待洗</span>` : '');

  const isNew = isNewItemId(item.id);
  if (isNew) card.classList.add('has-new-dot');
  const newDotMarkup = isNew ? `<span class="item-new-dot" aria-label="新增單品" title="新增單品"></span>` : '';

  card.innerHTML = `
    <div class="item-photo">${itemPhotoMarkup(item)}</div>
    ${cornerMarkup}
    ${restingBadge}
    ${newDotMarkup}
    <div class="item-info">
      ${infoHtml}
    </div>`;

  let longPressTimer = null;
  let longPressFired = false;
  card.addEventListener('touchstart', () => {
    longPressFired = false;
    longPressTimer = setTimeout(() => {
      longPressFired = true;
      if (navigator.vibrate) navigator.vibrate(10);
      if (opts.onLongPress) opts.onLongPress(item);
      else if (!uiSelectMode) openAddModal(item.id);
    }, 550);
  }, { passive: true });
  const cancelLongPress = () => clearTimeout(longPressTimer);
  card.addEventListener('touchmove', cancelLongPress, { passive: true });
  card.addEventListener('touchend', cancelLongPress);
  card.addEventListener('touchcancel', cancelLongPress);

  const cardAction = card.querySelector('[data-item-card-action]');
  if (cardAction) {
    const runCardAction = e => {
      e.preventDefault();
      e.stopPropagation();
      if (cardAction.dataset.itemCardAction === 'send-basket') {
        sendToBasketNow(item.id);
        if (document.getElementById('modal-rack-overview')?.classList.contains('is-active')) openRackOverview();
      } else if (cardAction.dataset.itemCardAction === 'wear-once-more') {
        wearOnceMore(item.id);
        if (document.getElementById('modal-laundry')?.classList.contains('is-active')) openLaundryModal();
      }
    };
    cardAction.addEventListener('click', runCardAction);
    cardAction.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') runCardAction(e); });
  }
  card.addEventListener('click', () => {
    if (longPressFired) { longPressFired = false; return; }
    if (didDragSelectMove) return;
    if (opts.onTap) { opts.onTap(item); return; }
    if (opts.onClick) { opts.onClick(item); return; }
    if (opts.isLaundrySelectMode) toggleLaundryItemSelection(item.id, card);
    else if (uiSelectMode) toggleItemSelection(item.id, card);
    else {
      if (opts.returnTo) modalReturnTo = opts.returnTo;
      else if (opts.laundryMode) modalReturnTo = 'modal-laundry';
      else if (opts.rackMode) modalReturnTo = 'modal-rack-overview';
      openItemDetail(item.id);
    }
  });
  return card;
}

/* ---- History tab ---- */
let uiCalMonth = (() => { const d = new Date(); return { y: d.getFullYear(), m: d.getMonth() }; })();
let uiRankPeriod = (() => {
  try { return localStorage.getItem('wm_rank_period') || 'all'; } catch (_) { return 'all'; }
})();
let uiRankCategory = (() => {
  try { return localStorage.getItem('wm_rank_cat') || 'all'; } catch (_) { return 'all'; }
})();

function allOotdEntries() {
  const today = todayStr();
  const entries = (state.ootdHistory || []).filter(e => e.date !== today).slice();
  if (ALL_SLOTS.some(s => state.today[s])) {
    entries.push({ ...state.today, date: today });
  }
  return entries;
}

function getAdjacentMonth(y, m, offset) {
  let ny = y, nm = m + offset;
  while (nm < 0) { nm += 12; ny--; }
  while (nm > 11) { nm -= 12; ny++; }
  return { y: ny, m: nm };
}

const calendarImageWarmCache = new Map();
function warmCalendarMonthImages(y, m, priority = 'low') {
  const entries = allOotdEntries();
  const monthPrefix = `${y}-${String(m + 1).padStart(2, '0')}-`;
  const urls = [];
  entries.forEach(entry => {
    if (!entry.date?.startsWith(monthPrefix)) return;
    [entry.top, entry.outer, entry.bottom, entry.shoes, entry.hat].forEach(id => {
      if (!id) return;
      const item = findItem(id);
      const url = item && (transparentCleanCache.get(item.image) || item.image);
      if (url && !urls.includes(url)) urls.push(url);
    });
  });
  urls.forEach(url => {
    if (calendarImageWarmCache.has(url)) {
      if (priority === 'high') calendarImageWarmCache.get(url).fetchPriority = 'high';
      return;
    }
    const img = new Image();
    img.decoding = 'async';
    img.fetchPriority = priority;
    img.onload = () => { calendarImageWarmCache.set(url, img); };
    img.onerror = () => calendarImageWarmCache.delete(url);
    img.src = url;
    calendarImageWarmCache.set(url, img);
  });
  // Keep only URLs relevant to the current and immediately adjacent months.
  {
    const keep = new Set();
    [-1, 0, 1].forEach(offset => {
      const target = getAdjacentMonth(uiCalMonth.y, uiCalMonth.m, offset);
      const prefix = `${target.y}-${String(target.m + 1).padStart(2, '0')}-`;
      entries.forEach(entry => {
        if (!entry.date?.startsWith(prefix)) return;
        [entry.top, entry.outer, entry.bottom, entry.shoes, entry.hat].forEach(id => {
          const item = id ? findItem(id) : null;
          const url = item && (transparentCleanCache.get(item.image) || item.image);
          if (url) keep.add(url);
        });
      });
    });
    for (const url of calendarImageWarmCache.keys()) if (!keep.has(url)) calendarImageWarmCache.delete(url);
  }
}

function renderMonthGrid(grid, y, m) {
  if (!grid) return;
  grid.innerHTML = '';
  const firstDay = new Date(y, m, 1);
  const startOffset = firstDay.getDay();
  const daysInMonth = new Date(y, m + 1, 0).getDate();
  const entries = allOotdEntries();
  const byDate = {};
  entries.forEach(e => { if (e.date) (byDate[e.date] = byDate[e.date] || []).push(e); });
  const today = todayStr();
  const laundryDays = laundryHistoryDates();
  if (state.laundry?.lastWashDate) laundryDays.add(state.laundry.lastWashDate);
  const extraWashDays = laundryExtraWashDates();
  const towelDays = new Set(
    state.consumables.filter(c => isTowelId(c.id)).flatMap(c => (c.history || []).map(h => h.date))
  );

  for (let i = 0; i < startOffset; i++) {
    const empty = document.createElement('div');
    empty.className = 'cal-cell is-empty';
    grid.appendChild(empty);
  }
  for (let d = 1; d <= daysInMonth; d++) {
    const dateStr = `${y}-${String(m+1).padStart(2,'0')}-${String(d).padStart(2,'0')}`;
    const cell = document.createElement('button');
    cell.type = 'button';
    cell.className = 'cal-cell';
    if (dateStr === today) cell.classList.add('is-today');
    const dayEntries = byDate[dateStr];
    let thumbsHtml = '';
    if (dayEntries && dayEntries.length) {
      cell.classList.add('has-ootd');
      const entry = dayEntries[0];
      const topItem = (entry.top ? findItem(entry.top) : null) || (entry.outer ? findItem(entry.outer) : null);
      const bottomItem = entry.bottom ? findItem(entry.bottom) : null;
      const isShorts = isShortsItem(bottomItem);
      const otherItem = (!topItem && !bottomItem) ? (entry.shoes ? findItem(entry.shoes) : (entry.hat ? findItem(entry.hat) : null)) : null;
      const thumbItems = [
        { item: topItem, className: 'cal-thumb-top' },
        { item: bottomItem, className: isShorts ? 'cal-thumb-bottom is-shorts' : 'cal-thumb-bottom' },
        { item: otherItem, className: 'cal-thumb-top' },
      ].filter(({ item }) => item);
      thumbsHtml = `<span class="cal-thumbs">${thumbItems.map(({ item, className }) => {
        const cleanImg = transparentCleanCache.get(item.image) || item.image;
        const pos = isShorts && item === bottomItem ? 'center top' : 'center';
        const imgTag = cleanImg
          ? `<img src="${escapeHtml(cleanImg)}" class="cal-thumb-img" alt="" loading="eager" decoding="async" fetchpriority="high" style="object-position:${pos};" />`
          : categoryIcon(item.category);
        return `<span class="cal-thumb ${className}" data-item-id="${item.id}">${imgTag}</span>`;
      }).join('')}</span>`;
    }
    let dotsHtml = '';
    if (laundryDays.has(dateStr)) dotsHtml += `<span class="cal-event-dot cal-dot-laundry"></span>`;
    if (extraWashDays.has(dateStr)) dotsHtml += `<span class="cal-event-dot cal-dot-laundry-boost" style="right:14px"></span>`;
    if (towelDays.has(dateStr)) {
      const towelRight = laundryDays.has(dateStr) ? (extraWashDays.has(dateStr) ? '24px' : '14px') : '';
      dotsHtml += `<span class="cal-event-dot cal-dot-towel" style="${towelRight ? `right:${towelRight}` : ''}"></span>`;
    }
    const hasSkincare = (state.skincare || []).some(s => s.date === dateStr);
    if (hasSkincare) {
      dotsHtml += `<span class="cal-event-dot cal-dot-skincare" title="膚況紀錄"></span>`;
    }
    cell.innerHTML = `<span class="cal-num">${d}</span>${dotsHtml}${thumbsHtml}`;

    cell.addEventListener('click', () => openDayDetail(dateStr, dayEntries && dayEntries.length ? dayEntries[0] : null));
    grid.appendChild(cell);
  }
}

function renderHistory() {
  document.getElementById('calTitle').textContent = `${uiCalMonth.y} 年 ${uiCalMonth.m + 1} 月`;
  const prevMonth = getAdjacentMonth(uiCalMonth.y, uiCalMonth.m, -1);
  const nextMonth = getAdjacentMonth(uiCalMonth.y, uiCalMonth.m, 1);
  renderMonthGrid(document.getElementById('calGridPrev'), prevMonth.y, prevMonth.m);
  renderMonthGrid(document.getElementById('calGrid'), uiCalMonth.y, uiCalMonth.m);
  renderMonthGrid(document.getElementById('calGridNext'), nextMonth.y, nextMonth.m);
  warmCalendarMonthImages(prevMonth.y, prevMonth.m, 'low');
  warmCalendarMonthImages(uiCalMonth.y, uiCalMonth.m, 'high');
  warmCalendarMonthImages(nextMonth.y, nextMonth.m, 'low');
  renderCalStats();
  renderRank();
}

const WEEKDAYS = ['日', '一', '二', '三', '四', '五', '六'];
function formatDayWithWeekday(dateStr) {
  const d = new Date(dateStr + 'T00:00:00');
  const w = WEEKDAYS[d.getDay()];
  const isToday = dateStr === todayStr();
  return `${fmtDate(dateStr)} (${w}${isToday ? ' · 今天' : ''})`;
}

function renderCalStats() {
  const y = uiCalMonth.y, m = uiCalMonth.m;
  const prefix = `${y}-${String(m+1).padStart(2,'0')}`;
  const entries = allOotdEntries().filter(e => e.date && e.date.startsWith(prefix));
  const daysLogged = new Set(entries.map(e => e.date)).size;
  const wearCount = {};
  let slotFillTotal = 0;
  entries.forEach(e => {
    ALL_SLOTS.forEach(s => { if (e[s]) { wearCount[e[s]] = (wearCount[e[s]]||0) + 1; slotFillTotal++; } });
  });
  let topId = null, topCount = 0;
  Object.entries(wearCount).forEach(([id, c]) => { if (c > topCount) { topCount = c; topId = id; } });
  const topItem = topId ? findItem(topId) : null;
  const activeItemsCount = state.items.filter(i => i.status !== 'retired').length;
  const wornThisMonth = new Set(entries.flatMap(e => ALL_SLOTS.map(s => e[s]).filter(Boolean))).size;
  const utilization = activeItemsCount ? Math.round(wornThisMonth / activeItemsCount * 100) : 0;
  const avgPerOutfit = daysLogged ? (slotFillTotal / daysLogged).toFixed(1) : '0';

  const stats = [
    { label: '本月穿搭天數', value: `${daysLogged}<small> 天</small>` },
    { label: '最常穿單品', value: topItem ? `${escapeHtml(topItem.name)}<small>（${topCount} 次）</small>` : '—' },
    { label: '衣櫥使用率', value: `${utilization}<small>%</small>` },
    { label: '平均每套件數', value: `${avgPerOutfit}<small> 件</small>` },
  ];
  document.getElementById('calStats').innerHTML = stats.map(s =>
    `<div class="cal-stat-card"><p class="cs-label">${s.label}</p><p class="cs-value">${s.value}</p></div>`
  ).join('');
}

function renderRank() {
  if (!rankBrowser) initBrowsers();
  const statsWrap = document.getElementById('rankStats');
  const entries = allOotdEntries();
  const today = todayStr();
  const monthPrefix = `${uiCalMonth.y}-${String(uiCalMonth.m + 1).padStart(2, '0')}`;

  // Filter entries by period
  let periodEntries = entries;
  const customRangeRow = document.getElementById('rankCustomRangeRow');
  if (customRangeRow) customRangeRow.hidden = uiRankPeriod !== 'custom';

  if (uiRankPeriod === 'month') {
    periodEntries = entries.filter(e => e.date?.startsWith(monthPrefix));
  } else if (uiRankPeriod === '30d') {
    periodEntries = entries.filter(e => e.date && daysBetween(e.date, today) <= 30);
  } else if (uiRankPeriod === 'custom') {
    const sDate = document.getElementById('rankStartDate')?.value;
    const eDate = document.getElementById('rankEndDate')?.value;
    periodEntries = entries.filter(e => {
      if (!e.date) return false;
      if (sDate && e.date < sDate) return false;
      if (eDate && e.date > eDate) return false;
      return true;
    });
  }

  // Count wear per item in this period
  const periodWearCounts = {};
  periodEntries.forEach(e => {
    ALL_SLOTS.forEach(slot => {
      const itemId = e[slot];
      if (itemId) periodWearCounts[itemId] = (periodWearCounts[itemId] || 0) + 1;
    });
  });

  // Sync active states for pills
  document.querySelectorAll('#rankPeriodPills .rank-period-btn').forEach(btn => {
    btn.classList.toggle('is-active', btn.dataset.period === uiRankPeriod);
  });

  // Stats calculation
  const totalWearInPeriod = Object.values(periodWearCounts).reduce((a, b) => a + b, 0);
  const activeItemsCount = state.items.filter(i => i.status !== 'retired').length;
  const wornCount = Object.keys(periodWearCounts).length;
  const daysLogged = new Set(periodEntries.map(e => e.date)).size;

  const periodName = uiRankPeriod === 'month' ? '本月' : (uiRankPeriod === '30d' ? '近 30 天' : '歷史累積');

  const stats = [
    { label: `${periodName}穿著次數`, value: `${uiRankPeriod === 'all' ? state.items.reduce((s, i) => s + (i.totalWearCount || 0), 0) : totalWearInPeriod} 次` },
    { label: `${periodName}穿搭天數`, value: `${daysLogged} 天` },
    { label: `上榜款數`, value: `${uiRankPeriod === 'all' ? state.items.filter(i => (i.totalWearCount || 0) > 0).length : wornCount} 件` },
    { label: `單品動能率`, value: `${activeItemsCount ? Math.round((uiRankPeriod === 'all' ? state.items.filter(i => (i.totalWearCount || 0) > 0).length : wornCount) / activeItemsCount * 100) : 0}%` },
  ];
  if (statsWrap) statsWrap.innerHTML = stats.map(s => `<div class="rank-stat-card"><p>${s.label}</p><b>${s.value}</b></div>`).join('');

  if (rankBrowser) {
    rankBrowser.render();
  }
}

function openDayDetail(dateStr, entry) {
  document.getElementById('dayDetailTitle').textContent = `${formatDayWithWeekday(dateStr)} 的紀錄`;
  const body = document.getElementById('dayDetailBody');
  const isToday = dateStr === todayStr();
  entry = entry || {};
  const topItem = entry.top ? findItem(entry.top) : null;
  const bottomItem = entry.bottom ? findItem(entry.bottom) : null;
  const hatItem = entry.hat ? findItem(entry.hat) : null;
  const shoesItem = entry.shoes ? findItem(entry.shoes) : null;
  const hasOutfit = Boolean(topItem || bottomItem || hatItem || shoesItem || ALL_SLOTS.some(s => entry[s]));

  const hatImg = hatItem?.image || '';
  const topImg = topItem?.image || '';
  const bottomImg = bottomItem?.image || '';
  const shoesImg = shoesItem?.image || '';

  let figurePreviewHtml = '';
  if (topItem || bottomItem || hatItem || shoesItem) {
    const isShorts = isShortsItem(bottomItem);
    const bottomW = isShorts ? '82%' : '96%';
    const bottomRatio = isShorts ? '1.15' : '0.72';
    const topMarginBottom = isShorts ? '-24px' : '-20px';
    figurePreviewHtml = `
      <div class="day-detail-figure-preview" style="display:flex;justify-content:center;margin-bottom:14px;">
        <div class="figure-board" style="width:min(144px, 42%);padding:10px 8px;background:rgba(44,66,112,0.06);border:1px solid rgba(44,66,112,0.12);border-radius:22px;display:flex;flex-direction:column;align-items:center;gap:0;">
          ${hatItem ? `<div class="figure-slot figure-hat is-filled has-photo" style="width:82%;aspect-ratio:2.2;background:transparent;border:none!important;"><span class="figure-thumb" style="aspect-ratio:2.2;background-image:url('${hatImg}');background-repeat:no-repeat;background-position:center;background-size:contain;background-color:transparent;border:none!important;box-shadow:none!important;display:flex;align-items:center;justify-content:center;">${hatImg ? '' : categoryIcon('hat')}</span></div>` : ''}
          ${topItem ? `<div class="figure-slot figure-top is-filled has-photo" style="width:100%;aspect-ratio:1.08;margin-bottom:${topMarginBottom};z-index:2;position:relative;background:transparent;border:none!important;"><span class="figure-thumb" style="aspect-ratio:1.08;background-image:url('${topImg}');background-repeat:no-repeat;background-position:center bottom;background-size:contain;background-color:transparent;border:none!important;box-shadow:none!important;display:flex;align-items:center;justify-content:center;">${topImg ? '' : categoryIcon('top')}</span></div>` : ''}
          ${bottomItem ? `<div class="figure-slot figure-bottom is-filled has-photo ${isShorts ? 'is-shorts' : ''}" style="width:${bottomW};aspect-ratio:${bottomRatio};margin-top:0;z-index:1;position:relative;background:transparent;border:none!important;"><span class="figure-thumb" style="aspect-ratio:${bottomRatio};background-image:url('${bottomImg}');background-repeat:no-repeat;background-position:center top;background-size:contain;background-color:transparent;border:none!important;box-shadow:none!important;display:flex;align-items:center;justify-content:center;">${bottomImg ? '' : categoryIcon('bottom')}</span></div>` : ''}
          ${shoesItem ? `<div class="figure-slot figure-shoes is-filled has-photo" style="width:96%;aspect-ratio:2.2;margin-top:2px;background:transparent;border:none!important;"><span class="figure-thumb" style="aspect-ratio:2.2;background-image:url('${shoesImg}');background-repeat:no-repeat;background-position:center;background-size:contain;background-color:transparent;border:none!important;box-shadow:none!important;display:flex;align-items:center;justify-content:center;">${shoesImg ? '' : categoryIcon('shoes')}</span></div>` : ''}
        </div>
      </div>`;
  }

  const rows = ALL_SLOTS.filter(s => entry[s] && !['pajamaTop', 'pajamaBottom'].includes(s)).map(s => {
    const item = findItem(entry[s]);
    if (!item) return `<div class="day-detail-row"><p class="ddr-name">（已刪除的衣物）</p></div>`;
    const thumb = item.image ? `<img class="ddr-thumb" src="${item.image}" alt="" style="background:transparent!important;">` : `<span class="ddr-thumb">${categoryIcon(item.category)}</span>`;
    return `<button type="button" class="day-detail-row" data-item-id="${item.id}">${thumb}
      <div><p class="ddr-cat">${categoryLabel(item.category)}</p><p class="ddr-name">${escapeHtml(item.name)}</p></div></button>`;
  });

  const specialDayRows = [];
  // 1. 睡衣
  let dayPajamaItem = null;
  let dayPajamaLabel = '睡衣';
  if (state.activePajama && dateStr >= state.activePajama.startDate && dateStr <= todayStr()) {
    dayPajamaItem = findItem(state.activePajama.id);
    dayPajamaLabel = '睡衣・連續服役中';
  } else if (Array.isArray(state.pajamaHistory)) {
    const hist = state.pajamaHistory.find(h => h.startDate <= dateStr && dateStr <= h.endDate);
    if (hist) {
      dayPajamaItem = findItem(hist.id);
      dayPajamaLabel = '睡衣・週期服役紀錄';
    }
  }
  if (!dayPajamaItem && (entry.pajamaTop || entry.pajamaBottom)) {
    dayPajamaItem = findItem(entry.pajamaTop || entry.pajamaBottom);
    dayPajamaLabel = '睡衣';
  }
  if (!dayPajamaItem && Array.isArray(state.items)) {
    const matched = state.items.find(i => (i.pajamaRanges || []).some(r => r.startDate <= dateStr && dateStr <= r.endDate && (!r.tag || r.tag.includes('睡衣'))));
    if (matched) {
      dayPajamaItem = matched;
      dayPajamaLabel = '睡衣・週期服役紀錄';
    }
  }
  if (dayPajamaItem) {
    specialDayRows.push({ item: dayPajamaItem, label: dayPajamaLabel, icon: ICONS.pajamaTop || categoryIcon(dayPajamaItem.category) });
  }

  // 2. 運動褲
  let daySportItem = null;
  let daySportLabel = '運動褲';
  if (state.activeSportPants && dateStr >= state.activeSportPants.startDate && dateStr <= todayStr()) {
    daySportItem = findItem(state.activeSportPants.id);
    daySportLabel = '運動褲・連續服役中';
  } else if (Array.isArray(state.sportPantsHistory)) {
    const hist = state.sportPantsHistory.find(h => h.startDate <= dateStr && dateStr <= h.endDate);
    if (hist) {
      daySportItem = findItem(hist.id);
      daySportLabel = '運動褲・服役紀錄';
    }
  }
  if (!daySportItem && Array.isArray(state.items)) {
    const matched = state.items.find(i => (i.pajamaRanges || []).some(r => r.startDate <= dateStr && dateStr <= r.endDate && r.tag && r.tag.includes('運動褲')));
    if (matched) {
      daySportItem = matched;
      daySportLabel = '運動褲・服役紀錄';
    }
  }
  if (daySportItem) {
    specialDayRows.push({ item: daySportItem, label: daySportLabel, icon: categoryIcon('bottom') });
  }

  let pajamaSectionHtml = '';
  if (specialDayRows.length) {
    pajamaSectionHtml = `
      <div class="day-detail-pajama-section" style="margin-top:20px;padding-top:14px;border-top:1px dashed var(--border,#cbd5e1);">
        <div style="font-size:12px;font-weight:700;color:var(--text-muted,#64748b);margin-bottom:8px;display:flex;align-items:center;gap:6px;">
          <span>居家睡衣／休閒運動</span>
        </div>
        ${specialDayRows.map(({ item, label, icon }) => {
          const thumb = item.image
            ? `<img class="ddr-thumb" src="${item.image}" alt="" style="background:transparent!important;">`
            : `<span class="ddr-thumb">${icon}</span>`;
          return `<button type="button" class="day-detail-row" data-item-id="${item.id}">
            ${thumb}
            <div><p class="ddr-cat">${escapeHtml(label)}</p><p class="ddr-name">${escapeHtml(item.name)}</p></div>
          </button>`;
        }).join('')}
      </div>`;
  }

  let outfitContentHtml = '';
  if (hasOutfit || specialDayRows.length) {
    outfitContentHtml = figurePreviewHtml + rows.join('') + pajamaSectionHtml + `
      <div class="settings-actions" style="margin-top:14px">
        <button class="btn-secondary" id="btnDayEdit">編輯這天穿搭</button>
        ${isToday ? '' : (hasOutfit ? '<button class="btn-secondary btn-danger" id="btnDayDelete">刪除這天穿搭</button>' : '')}
      </div>`;
  } else {
    outfitContentHtml = `
      <p class="empty-hint" style="margin:8px 0 14px;">這天尚無穿搭紀錄</p>
      <div style="display:flex;justify-content:center;margin-bottom:14px;">
        <button type="button" class="btn-secondary" id="btnDayAddOutfit" style="font-size:13px;padding:6px 16px;">+ 補登穿搭</button>
      </div>`;
  }

  const daySkincareRecords = (state.skincare || []).filter(x => x.date === dateStr);
  let skincareListHtml = '';
  if (daySkincareRecords.length) {
    skincareListHtml = daySkincareRecords.map(r => {
      const stageClass = r.stage === '發炎化膿' ? 'stage-inflamed' : (r.stage === '修復結痂' ? 'stage-healing' : '');
      const sevClass = `sev-${r.severity || 'moderate'}`;
      const sevLabel = r.severity === 'mild' ? '輕度' : (r.severity === 'severe' ? '嚴重' : '中度');
      return `
        <div class="skincare-card" data-skincare-id="${r.id}" style="margin-bottom:10px;cursor:pointer;">
          <div class="skincare-card-head">
            <div class="skincare-card-area">
              <strong>${escapeHtml(r.area || '臉部')}</strong>
              <span class="skincare-badge ${stageClass}">${escapeHtml(r.stage || '觀察中')}</span>
              <span class="skincare-badge ${sevClass}">${sevLabel}</span>
            </div>
          </div>
          <div class="skincare-card-detail"><strong>對策與藥膏：</strong>${escapeHtml(r.treatment || '無')}</div>
          ${r.cause ? `<div class="skincare-card-detail"><strong>推測成因：</strong>${escapeHtml(r.cause)}</div>` : ''}
          ${r.notes ? `<div class="skincare-card-notes">${escapeHtml(r.notes)}</div>` : ''}
        </div>`;
    }).join('');
  } else {
    skincareListHtml = `<p class="empty-hint" style="margin:8px 0 14px;">這天尚無臉部膚況紀錄</p>`;
  }

  const skincareSectionHtml = `
    <div class="day-detail-divider" style="margin:24px 0 18px;border-top:1px solid var(--border,#e2e8f0);"></div>
    <div class="day-detail-skincare-head" style="display:flex;align-items:center;justify-content:space-between;margin-bottom:12px;">
      <h3 style="font-size:15px;font-weight:700;margin:0;">臉部膚況紀錄</h3>
      <button type="button" class="btn-secondary" id="btnDayAddSkincare" style="font-size:13px;padding:5px 12px;">+ 新增紀錄</button>
    </div>
    <div class="day-detail-skincare-list">${skincareListHtml}</div>`;

  const dayWeather = entry?.weather || state.weatherHistory?.[dateStr] || (isToday ? state.today?.weather : null);
  let dayWeatherHtml = '';
  if (dayWeather && (Number.isFinite(Number(dayWeather.min)) || Number.isFinite(Number(dayWeather.max)))) {
    const wRange = formatTempRange(dayWeather.min, dayWeather.max);
    const wLabel = dayWeather.label || weatherText(dayWeather.code, false)[0] || '';
    dayWeatherHtml = `
      <div class="day-detail-weather-pill">
        <span class="day-detail-weather-icon" aria-hidden="true">${weatherSvgIcon(dayWeather.code, false)}</span>
        <span>當日氣溫 ${escapeHtml(wRange)}${wLabel ? `・${escapeHtml(wLabel)}` : ''}</span>
      </div>`;
  }

  const hasLaundryRecord = laundryHistoryDates().has(dateStr);
  const laundryToggleHtml = `<label class="checkbox-row day-laundry-toggle"><input type="checkbox" id="toggleDayLaundry" ${hasLaundryRecord ? 'checked' : ''}><span>這天有洗衣服</span></label>`;
  body.innerHTML = dayWeatherHtml + laundryToggleHtml + outfitContentHtml + skincareSectionHtml;

  const laundryToggle = document.getElementById('toggleDayLaundry');
  if (laundryToggle) laundryToggle.addEventListener('change', () => {
    state.laundry = state.laundry || { lastWashDate: todayStr(), cycleDays: 2, snoozedUntil: null, history: [] };
    state.laundry.history = Array.isArray(state.laundry.history) ? state.laundry.history : [];
    if (laundryToggle.checked) {
      if (!laundryHistoryDates().has(dateStr)) recordLaundryEvent(dateStr);
      const dirtyCount = state.items.filter(item => item.status === 'dirty' && !isPreCutoffDirtyToday(item)).length;
      if (dirtyCount > 0) {
        openConfirm(
          '一併洗好洗衣籃衣物？',
          `偵測到目前洗衣籃內有 ${dirtyCount} 件衣物等待清洗。要一併將這批衣物標記為於 ${formatDayWithWeekday(dateStr)} 洗好並清空洗衣籃嗎？`,
          [
            { label: '僅記錄日期', kind: 'secondary', onClick: () => {
              syncLatestLaundryDate();
              saveState({ action: `補登 ${formatDayWithWeekday(dateStr)} 洗衣紀錄` });
              renderHistory();
              renderHome();
            }},
            { label: '一併洗好並清空', kind: 'primary', onClick: () => {
              completeLaundryDone(dateStr);
            }}
          ]
        );
      }
    } else {
      state.laundry.history = state.laundry.history.filter(entry => (typeof entry === 'string' ? entry : entry?.date) !== dateStr);
    }
    syncLatestLaundryDate();
    saveState({ action: `${laundryToggle.checked ? '補登' : '取消'} ${formatDayWithWeekday(dateStr)} 洗衣紀錄` });
    syncLaundryDiaryTag(dateStr, laundryToggle.checked).then(ok => {
      if (ok) toast(`Notion 已同步 ${formatDayWithWeekday(dateStr)} 日記與生活標籤`);
    });
    renderHistory();
    renderHome();
  });

  body.querySelectorAll('.day-detail-row[data-item-id]').forEach(row => {
    row.addEventListener('click', () => openItemDetail(row.dataset.itemId));
  });
  const addOutfitBtn = document.getElementById('btnDayAddOutfit');
  if (addOutfitBtn) addOutfitBtn.addEventListener('click', () => openBackfillModal(dateStr));
  const editBtn = document.getElementById('btnDayEdit');
  if (editBtn) editBtn.addEventListener('click', () => openBackfillModal(dateStr));
  const delBtn = document.getElementById('btnDayDelete');
  if (delBtn) delBtn.addEventListener('click', () => {
    openConfirm('刪除這天的穿搭紀錄？', `${fmtDate(dateStr)} 的紀錄將被移除，此動作無法復原`, [
      { label: '取消', kind: 'secondary' },
      { label: '刪除', kind: 'danger', onClick: () => {
        if (isToday) {
          ALL_SLOTS.forEach(s => { if (state.today[s]) setTodaySlot(s, null); });
        } else {
          const targetEntry = state.ootdHistory.find(e => e.date === dateStr);
          if (targetEntry) {
            ALL_SLOTS.forEach(s => {
              const itemId = targetEntry[s];
              if (itemId) {
                const it = findItem(itemId);
                if (it) {
                  it.totalWearCount = Math.max(0, (it.totalWearCount || 0) - 1);
                  if (Array.isArray(it.wearHistory)) {
                    it.wearHistory = it.wearHistory.filter(d => d !== dateStr);
                  }
                  if (!it.lastWashedDate || dateStr > it.lastWashedDate) {
                    it.wearCount = Math.max(0, (it.wearCount || 0) - 1);
                  }
                  it.status = computeStatusAfterWear(it);
                }
              }
            });
          }
        }
        state.ootdHistory = state.ootdHistory.filter(e => e.date !== dateStr);
        recordDeletedKey('ootd', dateStr);
        saveState({ action: `刪除 ${formatDayWithWeekday(dateStr)} 穿搭` });
        renderHistory();
        renderHome();
        closeModal();
        toast('已刪除這天的穿搭紀錄');
      } },
    ]);
  });

  const addSkincareBtn = document.getElementById('btnDayAddSkincare');
  if (addSkincareBtn) addSkincareBtn.addEventListener('click', () => openSkincareModal(null, dateStr));
  body.querySelectorAll('.skincare-card[data-skincare-id]').forEach(card => {
    card.addEventListener('click', () => openSkincareModal(card.dataset.skincareId));
  });

  wireDayDetailSwipe(dateStr);
  openModal('modal-day');
}

let currentDayDetailDate = null;

function shiftDayDetailDate(dateStr, offsetDays) {
  const [y, m, d] = dateStr.split('-').map(Number);
  const dt = new Date(y, m - 1, d);
  dt.setDate(dt.getDate() + offsetDays);
  const ny = dt.getFullYear();
  const nm = String(dt.getMonth() + 1).padStart(2, '0');
  const nd = String(dt.getDate()).padStart(2, '0');
  return `${ny}-${nm}-${nd}`;
}

function wireDayDetailSwipe(dateStr) {
  currentDayDetailDate = dateStr;
  const body = document.getElementById('dayDetailBody');
  const titleEl = document.getElementById('dayDetailTitle');
  if (!body || !titleEl || body._hasDaySwipe) return;
  body._hasDaySwipe = true;

  let startX = 0, startY = 0, currentX = 0, dragging = false, horizontal = false;

  body.addEventListener('touchstart', e => {
    if (e.touches.length !== 1) return;
    startX = e.touches[0].clientX;
    startY = e.touches[0].clientY;
    currentX = startX;
    dragging = true;
    horizontal = false;
    body.style.transition = 'none';
  }, { passive: true });

  body.addEventListener('touchmove', e => {
    if (!dragging) return;
    currentX = e.touches[0].clientX;
    const dx = currentX - startX;
    const dy = e.touches[0].clientY - startY;

    if (!horizontal && Math.abs(dx) > Math.abs(dy) && Math.abs(dx) > 10) {
      horizontal = true;
    }

    if (horizontal) {
      if (e.cancelable) e.preventDefault();
      body.style.transform = `translateX(${dx}px)`;
      const bodyW = body.clientWidth || 320;
      const ratio = Math.abs(dx) / bodyW;
      if (ratio >= 0.45) {
        const targetDate = shiftDayDetailDate(currentDayDetailDate, dx < 0 ? 1 : -1);
        titleEl.textContent = `${formatDayWithWeekday(targetDate)} 的紀錄`;
      } else {
        titleEl.textContent = `${formatDayWithWeekday(currentDayDetailDate)} 的紀錄`;
      }
    }
  }, { passive: false });

  const endSwipe = () => {
    if (!dragging) return;
    dragging = false;
    if (horizontal) {
      const dx = currentX - startX;
      const threshold = 65;
      if (Math.abs(dx) >= threshold) {
        const targetDate = shiftDayDetailDate(currentDayDetailDate, dx < 0 ? 1 : -1);
        body.style.transition = 'transform 0.16s ease-out, opacity 0.16s ease-out';
        body.style.transform = `translateX(${dx < 0 ? -100 : 100}%)`;
        body.style.opacity = '0';
        setTimeout(() => {
          body.style.transition = 'none';
          body.style.transform = `translateX(${dx < 0 ? 100 : -100}%)`;
          const targetEntry = (state.ootdHistory || []).find(it => it.date === targetDate) || (targetDate === todayStr() ? state.today : null);
          openDayDetail(targetDate, targetEntry);
          requestAnimationFrame(() => {
            body.style.transition = 'transform 0.22s var(--ease-sheet), opacity 0.22s var(--ease-sheet)';
            body.style.transform = 'translateX(0)';
            body.style.opacity = '1';
          });
        }, 150);
      } else {
        body.style.transition = 'transform 0.2s cubic-bezier(0.25, 1, 0.5, 1)';
        body.style.transform = 'translateX(0)';
        titleEl.textContent = `${formatDayWithWeekday(currentDayDetailDate)} 的紀錄`;
        setTimeout(() => {
          body.style.transition = '';
        }, 200);
      }
    }
    horizontal = false;
  };

  body.addEventListener('touchend', endSwipe);
  body.addEventListener('touchcancel', endSwipe);
}


/* ---- Hairstyle ('更多' tab) ---- */
function renderHairstyleSection() {
  const summaryEl = document.getElementById('haircutCycleSummary');
  const gridEl = document.getElementById('haircutGalleryGrid');
  if (!summaryEl || !gridEl) return;

  const haircuts = (Array.isArray(state.haircuts) ? state.haircuts : []).slice().sort((a, b) => (b.date || '').localeCompare(a.date || ''));

  if (!haircuts.length) {
    summaryEl.innerHTML = `
      <div class="haircut-cycle-head">
        <span class="haircut-cycle-title">修剪週期追蹤</span>
        <span class="haircut-days-large" style="font-size:20px;">尚未記錄</span>
      </div>
      <p style="font-size:12px;color:rgba(255,255,255,0.7);margin:0">點擊右上角「+ 新增髮型」記錄您的剪髮與造型歷史。</p>
    `;
    gridEl.innerHTML = `<p class="empty-hint" style="grid-column:1/-1;text-align:center;padding:24px 0;color:var(--color-ink-faint)">還沒有髮型記錄，新增第一筆吧！</p>`;
    return;
  }

  const latest = haircuts[0];
  const days = Math.max(0, daysBetween(latest.date, todayStr()));
  const cycle = Number(latest.cycleDays) || 28;
  const progress = Math.min(100, Math.round((days / cycle) * 100));
  const nextDate = addDays(latest.date, cycle);
  const remaining = cycle - days;

  let subText = '';
  if (remaining > 0) {
    subText = `預計下次：${fmtDate(nextDate)}（還有 ${remaining} 天）`;
  } else if (remaining === 0) {
    subText = `今天已達到預計週期！建議預約修剪`;
  } else {
    subText = `已超過週期 ${Math.abs(remaining)} 天，建議預約修剪`;
  }

  summaryEl.innerHTML = `
    <div class="haircut-cycle-head">
      <div>
        <span class="haircut-cycle-title">距上次理髮</span>
        <div class="haircut-days-large">${days} <span style="font-size:15px;font-weight:600">天</span></div>
      </div>
      <div style="text-align:right">
        <span class="haircut-cycle-title">上次日期</span>
        <div style="font-size:14px;font-weight:700;color:#fff">${fmtDate(latest.date)}</div>
      </div>
    </div>
    <div class="haircut-progress-track">
      <div class="haircut-progress-bar" style="width:${progress}%;"></div>
    </div>
    <div class="haircut-cycle-sub">
      <span>週期：${cycle} 天</span>
      <span>${subText}</span>
    </div>
  `;

  gridEl.innerHTML = '';
  haircuts.forEach(h => {
    const card = document.createElement('div');
    card.className = 'haircut-card';
    card.innerHTML = `
      <div class="haircut-card-photo" style="${h.image ? `background-image:url('${h.image}')` : ''}">
        ${!h.image ? `<div class="haircut-card-photo-placeholder">${ICONS.scissors}</div>` : ''}
      </div>
      <div class="haircut-card-body">
        <div class="haircut-card-date">${fmtDate(h.date)}</div>
        <div class="haircut-card-style">${escapeHtml(h.style)}</div>
        ${(h.stylist || h.salon) ? `<div class="haircut-card-meta">${escapeHtml([h.stylist, h.salon].filter(Boolean).join(' · '))}</div>` : ''}
        ${h.length ? `<div class="haircut-card-meta" style="color:var(--color-denim-deep);font-weight:600">${escapeHtml(h.length)}</div>` : ''}
        ${h.notes ? `<div class="haircut-card-notes">${escapeHtml(h.notes)}</div>` : ''}
      </div>
    `;
    card.addEventListener('click', () => openHaircutModal(h.id));
    gridEl.appendChild(card);
  });
}

function openHaircutModal(editId = null) {
  editingHaircutId = editId;
  pendingHaircutPhoto = null;
  const form = document.getElementById('haircutForm');
  form.reset();

  const preview = document.getElementById('haircutPhotoPreview');
  preview.removeAttribute('style');
  preview.classList.remove('has-photo');
  preview.innerHTML = `<span data-icon="camera"></span><span>上傳髮型照片（正面/側面皆可）</span>`;
  applyStaticIcons();

  const title = document.getElementById('haircutModalTitle');
  const submitBtn = document.getElementById('btnHaircutSubmit');
  const extraActions = document.getElementById('haircutExtraActions');

  if (editId) {
    const h = (state.haircuts || []).find(x => x.id === editId);
    if (!h) return;
    title.textContent = '編輯髮型記錄';
    submitBtn.textContent = '儲存修改';
    extraActions.classList.remove('is-hidden');
    document.getElementById('fieldHaircutDate').value = h.date || todayStr();
    document.getElementById('fieldHaircutStyle').value = h.style || '';
    document.getElementById('fieldHaircutStylist').value = h.stylist || '';
    document.getElementById('fieldHaircutSalon').value = h.salon || '';
    document.getElementById('fieldHaircutLength').value = h.length || '';
    document.getElementById('fieldHaircutCycle').value = h.cycleDays || 28;
    document.getElementById('fieldHaircutNotes').value = h.notes || '';
    if (h.image) {
      pendingHaircutPhoto = h.image;
      preview.setAttribute('style', `background-image:url('${h.image}')`);
      preview.classList.add('has-photo');
      preview.innerHTML = '';
    }
  } else {
    title.textContent = '新增髮型記錄';
    submitBtn.textContent = '儲存髮型記錄';
    extraActions.classList.add('is-hidden');
    document.getElementById('fieldHaircutDate').value = todayStr();
    document.getElementById('fieldHaircutCycle').value = 28;
  }
  openModal('modal-haircut');
}

/* ---- Skincare / Acne Log ('更多' tab) ---- */
let editingSkincareId = null;

function renderSkincareSection() {
  const summaryEl = document.getElementById('skincareSummaryRow');
  const listEl = document.getElementById('skincareList');
  if (!summaryEl || !listEl) return;

  const records = (Array.isArray(state.skincare) ? state.skincare : []).slice().sort((a, b) => (b.date || '').localeCompare(a.date || ''));

  const activeCount = records.filter(r => r.stage === '剛冒出發紅' || r.stage === '紅腫痛/白頭').length;
  const healingCount = records.filter(r => r.stage === '結痂修復中').length;
  const totalCount = records.length;

  summaryEl.innerHTML = `
    <div class="skincare-summary-card">
      <div class="skincare-summary-num" style="color:${activeCount > 0 ? '#B91C1C' : 'var(--color-ink)'}">${activeCount}</div>
      <div class="skincare-summary-label">目前發炎/急救中</div>
    </div>
    <div class="skincare-summary-card">
      <div class="skincare-summary-num" style="color:${healingCount > 0 ? '#B45309' : 'var(--color-ink)'}">${healingCount}</div>
      <div class="skincare-summary-label">修復結痂中</div>
    </div>
    <div class="skincare-summary-card">
      <div class="skincare-summary-num">${totalCount}</div>
      <div class="skincare-summary-label">累計紀錄筆數</div>
    </div>
  `;

  if (!records.length) {
    listEl.innerHTML = `<div class="skincare-empty">目前尚無保養或長痘紀錄，點選右上角「+ 新增紀錄」建立第一筆備忘。</div>`;
    return;
  }

  listEl.innerHTML = '';
  records.forEach(r => {
    const card = document.createElement('div');
    card.className = 'skincare-card';
    let stageClass = 'stage-active';
    if (r.stage === '結痂修復中') stageClass = 'stage-healing';
    else if (r.stage === '已消退/防留疤') stageClass = 'stage-done';

    let sevClass = 'sev-mild';
    let sevLabel = '輕微';
    if (r.severity === 'moderate') { sevClass = 'sev-moderate'; sevLabel = '中度'; }
    else if (r.severity === 'severe') { sevClass = 'sev-severe'; sevLabel = '重度'; }

    card.innerHTML = `
      <div class="skincare-card-head">
        <div class="skincare-card-area">
          <span>${escapeHtml(r.area || '面部')}</span>
          <span class="skincare-badge ${stageClass}">${escapeHtml(r.stage || '觀察中')}</span>
          <span class="skincare-badge ${sevClass}">${sevLabel}</span>
        </div>
        <span class="skincare-card-date">${fmtDate(r.date)}</span>
      </div>
      <div class="skincare-card-detail"><strong>對策與藥膏：</strong>${escapeHtml(r.treatment || '無')}</div>
      ${r.cause ? `<div class="skincare-card-detail"><strong>推測成因：</strong>${escapeHtml(r.cause)}</div>` : ''}
      ${r.notes ? `<div class="skincare-card-notes">${escapeHtml(r.notes)}</div>` : ''}
    `;
    card.addEventListener('click', () => openSkincareModal(r.id));
    listEl.appendChild(card);
  });
}

function openSkincareModal(editId = null, defaultDate = null) {
  editingSkincareId = editId;
  const form = document.getElementById('skincareForm');
  if (!form) return;
  form.reset();

  const title = document.getElementById('skincareModalTitle');
  const submitBtn = document.getElementById('btnSkincareSubmit');
  const extraActions = document.getElementById('skincareExtraActions');

  let currentArea = '下巴';
  let currentStage = '剛冒出發紅';

  if (editId) {
    const r = (state.skincare || []).find(x => x.id === editId);
    if (!r) return;
    if (title) title.innerHTML = `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="color:var(--color-denim);"><path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83"/></svg> 編輯保養紀錄`;
    if (submitBtn) submitBtn.textContent = '儲存修改';
    if (extraActions) extraActions.classList.remove('is-hidden');

    document.getElementById('fieldSkincareDate').value = r.date || todayStr();
    document.getElementById('fieldSkincareSeverity').value = r.severity || 'moderate';
    document.getElementById('fieldSkincareCause').value = r.cause || '';
    document.getElementById('fieldSkincareTreatment').value = r.treatment || '';
    document.getElementById('fieldSkincareNotes').value = r.notes || '';
    currentArea = r.area || '下巴';
    currentStage = r.stage || '剛冒出發紅';
  } else {
    if (title) title.innerHTML = `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="color:var(--color-denim);"><path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83"/></svg> 保養與長痘紀錄`;
    if (submitBtn) submitBtn.textContent = '儲存保養紀錄';
    if (extraActions) extraActions.classList.add('is-hidden');
    document.getElementById('fieldSkincareDate').value = defaultDate || todayStr();
    document.getElementById('fieldSkincareSeverity').value = 'moderate';
  }

  // Sync chips
  const areaInput = document.getElementById('fieldSkincareArea');
  if (areaInput) areaInput.value = currentArea;
  document.querySelectorAll('#groupSkincareArea .skincare-chip').forEach(btn => {
    btn.classList.toggle('is-active', btn.dataset.val === currentArea);
  });

  const stageInput = document.getElementById('fieldSkincareStage');
  if (stageInput) stageInput.value = currentStage;
  document.querySelectorAll('#groupSkincareStage .skincare-chip').forEach(btn => {
    btn.classList.toggle('is-active', btn.dataset.val === currentStage);
  });

  openModal('modal-skincare');
}

/* ---- Consumables ('更多' tab) ---- */
function renderConsumables() {
  const grid = document.getElementById('consumableGrid');
  grid.innerHTML = '';
  state.consumables.filter(c => !isTowelId(c.id)).forEach(c => {
    const towel = isTowelId(c.id);
    const isActive = !towel || state.activeTowel === c.id;
    const used = daysUsed(c);
    const overdue = isActive && isOverdue(c);
    const card = document.createElement('button');
    card.type = 'button';
    card.className = 'consumable-card' + (overdue ? ' is-overdue' : '') + (towel && !isActive ? ' is-standby' : '');
    const daysHtml = c.laundryPending ? `<p class="c-days c-waiting-wash">等待清洗中</p>` : (towel && !isActive) ? `<p class="c-days">備用中</p>` : `<p class="c-days">已用了 <b>${used}</b> 天</p>`;
    card.innerHTML = `
      <span class="c-icon">${consumableImage(c) ? `<img src="${consumableImage(c)}" alt="">` : (ICONS[c.icon]||'')}</span>
      <p class="c-name">${escapeHtml(c.name)}</p>
      ${daysHtml}
      <p class="c-cycle">週期 ${c.cycleDays === null ? '無限制' : c.cycleDays + ' 天'}</p>
      ${overdue && !c.laundryPending ? '<span class="c-flag">該換了</span>' : ''}
      ${c.laundryPending ? '<span class="c-standby-flag c-waiting-flag">等待清洗</span>' : ''}
      ${towel && !isActive && !c.laundryPending ? '<span class="c-standby-flag">備用</span>' : ''}`;
    card.addEventListener('click', () => openConsumableDetail(c.id));
    grid.appendChild(card);
  });
}
function openConsumableDetail(id) {
  const c = state.consumables.find(x => x.id === id);
  if (!c) return;
  const towel = isTowelId(id);
  const isActive = !towel || state.activeTowel === id;
  const used = daysUsed(c);
  const overdue = isActive && isOverdue(c);
  const body = document.getElementById('consumableDetailBody');
  const cycleLabel = c.cycleDays === null ? '無限制' : String(c.cycleDays);
  const lastReplacedLabel = c.history.length ? fmtDate(c.history[0].date) : `${fmtDate(c.startDate)}（尚未更換過）`;

  let statsHtml, actionLabel;
  if (c.laundryPending) {
    statsHtml = `<div class="detail-stats">
      <div class="detail-stat"><b>等待清洗</b><span>目前狀態</span></div>
      <div class="detail-stat"><b>${fmtDate(c.laundryAt || todayStr())}</b><span>放入洗衣籃</span></div>
      <div class="detail-stat"><b>${c.history.length}</b><span>歷史次數</span></div>
    </div>`;
    actionLabel = '已在洗衣籃等待清洗';
  } else if (towel && !isActive) {
    statsHtml = `<div class="detail-stats">
      <div class="detail-stat"><b>備用</b><span>目前狀態</span></div>
      <div class="detail-stat"><b>${cycleLabel}</b><span>週期天數</span></div>
      <div class="detail-stat"><b>${c.history.length}</b><span>歷史次數</span></div>
    </div>`;
    actionLabel = '現在開始使用這條';
  } else {
    statsHtml = `
      <div class="stepper-row">
        <span class="stepper-label">已用天數</span>
        <div class="stepper-control">
          <button type="button" class="stepper-btn" id="cUsedMinus">−</button>
          <span class="stepper-value" id="cUsedValue">${used}</span>
          <button type="button" class="stepper-btn" id="cUsedPlus">＋</button>
        </div>
      </div>
      <div class="stepper-row">
        <span class="stepper-label">建議週期</span>
        <div class="stepper-control">
          <button type="button" class="stepper-btn" id="cCycleMinus">−</button>
          <span class="stepper-value" id="cCycleValue">${cycleLabel}</span>
          <button type="button" class="stepper-btn" id="cCyclePlus">＋</button>
        </div>
      </div>`;
    actionLabel = isLaundryConsumable(c) ? '提前丟到洗衣籃' : (overdue ? '已更換，重新計算' : '提前更換／清洗');
  }
  const imgUrl = consumableImage(c);
  const photoHtml = imgUrl ? `<div class="consumable-detail-photo-wrap"><img src="${imgUrl}" alt="" class="consumable-detail-photo"></div>` : '';
  body.innerHTML = `
    <div class="modal-head"><h2>${escapeHtml(c.name)}</h2><button class="modal-close" data-close>${ICONS.close}</button></div>
    ${photoHtml}
    ${statsHtml}
    <button class="btn-primary" id="btnResetConsumable"${c.laundryPending ? ' disabled' : ''}>${actionLabel}</button>
    <p class="detail-meta">上次更換日期：${lastReplacedLabel}</p>
  `;
  body.querySelector('[data-close]').addEventListener('click', closeModal);
  body.querySelector('#btnResetConsumable').addEventListener('click', () => {
    if (isLaundryConsumable(c) && !c.laundryPending && !(towel && !isActive)) sendConsumableToLaundry(id);
    else { handleConsumableReset(id); closeModal(); }
  });

  const usedMinus = body.querySelector('#cUsedMinus'), usedPlus = body.querySelector('#cUsedPlus');
  if (usedMinus) usedMinus.addEventListener('click', () => {
    c.startDate = addDays(c.startDate, 1); // one day less "used"
    if (c.startDate > todayStr()) c.startDate = todayStr();
    saveState();
    openConsumableDetail(id);
    renderConsumables();
  });
  if (usedPlus) usedPlus.addEventListener('click', () => {
    c.startDate = addDays(c.startDate, -1); // one day more "used"
    saveState();
    openConsumableDetail(id);
    renderConsumables();
  });
  const cycleMinus = body.querySelector('#cCycleMinus'), cyclePlus = body.querySelector('#cCyclePlus');
  if (cycleMinus) cycleMinus.addEventListener('click', () => {
    c.cycleDays = c.cycleDays === null ? 7 : Math.max(1, c.cycleDays - 1);
    saveState();
    openConsumableDetail(id);
    renderConsumables();
  });
  if (cyclePlus) cyclePlus.addEventListener('click', () => {
    c.cycleDays = c.cycleDays === null ? 8 : c.cycleDays + 1;
    saveState();
    openConsumableDetail(id);
    renderConsumables();
  });
  openModal('modal-consumable');
}

function openPajamaDetail(type = 'pajama') {
  const isPajama = type === 'pajama';
  const activeObj = isPajama ? state.activePajama : state.activeSportPants;
  if (!activeObj) return;
  const item = findItem(activeObj.id);
  if (!item) return;

  const body = document.getElementById('consumableDetailBody');
  if (!body) return;

  const used = Math.max(1, daysBetween(activeObj.startDate, todayStr()) + 1);
  const cycle = isPajama ? (state.profile.washThresholds?.pajama || 14) : null;
  const typeLabel = isPajama ? '睡衣' : '運動褲';

  let statsHtml = `
    <div class="stepper-row">
      <span class="stepper-label">已穿天數</span>
      <div class="stepper-control">
        <button type="button" class="stepper-btn" id="pUsedMinus">−</button>
        <span class="stepper-value" id="pUsedValue">${used}</span>
        <button type="button" class="stepper-btn" id="pUsedPlus">＋</button>
      </div>
    </div>`;

  if (isPajama) {
    statsHtml += `
      <div class="stepper-row">
        <span class="stepper-label">建議週期</span>
        <div class="stepper-control">
          <button type="button" class="stepper-btn" id="pCycleMinus">−</button>
          <span class="stepper-value" id="pCycleValue">${cycle}</span>
          <button type="button" class="stepper-btn" id="pCyclePlus">＋</button>
        </div>
      </div>`;
  }

  const imgUrl = item.image || '';
  const photoHtml = imgUrl
    ? `<div class="consumable-detail-photo-wrap"><img src="${imgUrl}" alt="" class="consumable-detail-photo"></div>`
    : `<div class="consumable-detail-photo-wrap" style="display:flex;align-items:center;justify-content:center;background:var(--color-surface-2);border-radius:18px;aspect-ratio:4/3;color:var(--color-ink-muted);">${categoryIcon(item.category)}</div>`;

  body.innerHTML = `
    <div class="modal-head">
      <h2>${escapeHtml(item.name)}</h2>
      <button class="modal-close" data-close>${ICONS.close}</button>
    </div>
    ${photoHtml}
    ${statsHtml}
    <button class="btn-primary" id="btnPajamaSendLaundry">提前丟到洗衣籃</button>
    <div style="display:flex;gap:10px;margin-top:10px;">
      <button type="button" class="btn-secondary" id="btnPajamaChangeItem" style="flex:1;">更換其他${typeLabel}</button>
      <button type="button" class="btn-secondary" id="btnPajamaViewWardrobeDetail" style="flex:1;">查看單品詳情</button>
    </div>
    <p class="detail-meta">開始穿著日期：${fmtDate(activeObj.startDate)}（服役中）</p>
  `;

  body.querySelector('[data-close]').addEventListener('click', closeModal);

  body.querySelector('#btnPajamaSendLaundry').addEventListener('click', () => {
    closeModal();
    if (isPajama) {
      sendPajamaToLaundry();
    } else {
      sendSportPantsToLaundry();
    }
  });

  body.querySelector('#btnPajamaChangeItem').addEventListener('click', () => {
    closeModal();
    openExtrasPicker();
    setTimeout(() => {
      const targetCat = isPajama ? 'pajamaTop' : 'sportPants';
      const chips = document.querySelectorAll('#tryonCategoryChips .chip');
      chips.forEach(c => {
        if (c.dataset.cat === targetCat) {
          c.click();
        }
      });
      if (isPajama) window._pajamaChangingMode = true;
      else window._sportPantsChangingMode = true;
      renderTryonGridFor(targetCat, targetCat);
    }, 180);
  });

  body.querySelector('#btnPajamaViewWardrobeDetail').addEventListener('click', () => {
    modalReturnTo = 'modal-consumable';
    openItemDetail(item.id);
  });

  const usedMinus = body.querySelector('#pUsedMinus');
  const usedPlus = body.querySelector('#pUsedPlus');
  if (usedMinus) usedMinus.addEventListener('click', () => {
    activeObj.startDate = addDays(activeObj.startDate, 1);
    if (activeObj.startDate > todayStr()) activeObj.startDate = todayStr();
    saveState({ action: `調整${typeLabel}已穿天數` });
    openPajamaDetail(type);
    renderAll();
  });
  if (usedPlus) usedPlus.addEventListener('click', () => {
    activeObj.startDate = addDays(activeObj.startDate, -1);
    saveState({ action: `調整${typeLabel}已穿天數` });
    openPajamaDetail(type);
    renderAll();
  });

  if (isPajama) {
    const cycleMinus = body.querySelector('#pCycleMinus');
    const cyclePlus = body.querySelector('#pCyclePlus');
    if (cycleMinus) cycleMinus.addEventListener('click', () => {
      state.profile.washThresholds = state.profile.washThresholds || {};
      state.profile.washThresholds.pajama = Math.max(1, (state.profile.washThresholds.pajama || 14) - 1);
      saveState({ action: '調整睡衣清洗週期' });
      openPajamaDetail(type);
      renderAll();
    });
    if (cyclePlus) cyclePlus.addEventListener('click', () => {
      state.profile.washThresholds = state.profile.washThresholds || {};
      state.profile.washThresholds.pajama = (state.profile.washThresholds.pajama || 14) + 1;
      saveState({ action: '調整睡衣清洗週期' });
      openPajamaDetail(type);
      renderAll();
    });
  }

  openModal('modal-consumable');
}

function openWeatherAlert(notification = null) {
  const weather = state.profile.weather || {};
  const current = Number(notification?.currentTemp ?? weather.current?.temperature_2m);
  const tomorrow = Number(notification?.tomorrowMin ?? weather.forecast?.tomorrowMin);
  const location = notification?.location || weatherAreaLabel(weather);
  const currentEl = document.getElementById('weatherAlertTemperatures');
  const locationEl = document.getElementById('weatherAlertLocation');
  const copyEl = document.getElementById('weatherAlertCopy');
  if (locationEl) locationEl.textContent = location;

  const dToday = new Date();
  const dTom = new Date();
  dTom.setDate(dTom.getDate() + 1);
  const weekDays = ['日', '一', '二', '三', '四', '五', '六'];
  const todayFmt = `${fmtDate(dToday)} (${weekDays[dToday.getDay()]})`;
  const tomFmt = `${fmtDate(dTom)} (${weekDays[dTom.getDay()]})`;

  if (currentEl) {
    currentEl.innerHTML = `
      <div style="display:flex;align-items:center;justify-content:center;gap:14px;padding:4px 0;">
        <div style="text-align:center;">
          <div style="font-size:12px;color:var(--color-ink-muted);font-weight:600;margin-bottom:3px;">今天 ${todayFmt}</div>
          <div style="font-size:26px;font-weight:800;color:var(--color-ink);line-height:1;">${Number.isFinite(current) ? Math.round(current) : '—'}°</div>
        </div>
        <div style="font-size:20px;color:var(--color-ink-soft);line-height:1;margin-top:14px;">➔</div>
        <div style="text-align:center;">
          <div style="font-size:12px;color:var(--color-ink-muted);font-weight:600;margin-bottom:3px;">明天 ${tomFmt}</div>
          <div style="font-size:26px;font-weight:800;color:var(--color-accent,#2563eb);line-height:1;">${Number.isFinite(tomorrow) ? Math.round(tomorrow) : '—'}°</div>
        </div>
      </div>
    `;
  }
  if (copyEl) {
    const drop = Number.isFinite(current) && Number.isFinite(tomorrow) ? Math.round(current - tomorrow) : 0;
    copyEl.textContent = drop > 0 ? `明天預報低溫比目前低 ${drop}°C，建議準備薄外套；若有降雨，也記得帶傘。` : '明日氣溫可能有變化，出門前建議再確認天氣。';
  }
  openModal('modal-weather-alert');
}

/* ---- Notifications ---- */
function renderNotifications() {
  const notifs = getNotifications();
  const badge = document.getElementById('notifBadge');
  badge.hidden = notifs.length === 0;
  if (badge) {
    badge.textContent = notifs.length > 99 ? '99+' : String(notifs.length);
    badge.setAttribute('aria-label', `${notifs.length} 則未讀提醒`);
  }
  const list = document.getElementById('notifList');
  const empty = document.getElementById('notifEmpty');
  list.innerHTML = '';
  if (!notifs.length) { empty.hidden = false; return; }
  empty.hidden = true;
  notifs.forEach(n => {
    const row = document.createElement('button');
    row.type = 'button';
    row.className = 'notif-row';
    let thumbHtml;
    if (n.type === 'item') {
      thumbHtml = n.thumb.image ? `<img class="notif-thumb" src="${n.thumb.image}" alt="">` : `<span class="notif-thumb">${categoryIcon(n.thumb.category)}</span>`;
    } else {
      thumbHtml = `<span class="notif-thumb">${n.type === 'weather' ? '☁' : (ICONS[n.icon] || '')}</span>`;
    }
    const actionLabel = (n.type === 'laundry' || n.type === 'weather') ? '查看' : '處理';
    row.innerHTML = `${thumbHtml}<p class="notif-text">${escapeHtml(n.text)}</p><span class="notif-action">${actionLabel}</span>`;
    row.addEventListener('click', () => {
      if (n.type === 'consumable') {
        openConfirm('確定要處理嗎？', n.text, [
          { label: '取消', kind: 'secondary' },
          { label: '確定', kind: 'primary', onClick: () => handleConsumableReset(n.id) },
        ]);
      } else if (n.type === 'laundry') {
        closeModal();
        openLaundryModal();
      } else if (n.type === 'weather') {
        closeModal();
        openWeatherAlert(n);
      }
    });
    list.appendChild(row);
  });
}


/* ============================================================
   WISHLIST / INSPIRATION
   ============================================================ */
function safeExternalUrl(value) {
  const raw = String(value || '').trim();
  if (!raw) return '';
  try {
    const url = new URL(raw);
    return ['http:', 'https:'].includes(url.protocol) ? url.href : '';
  } catch (e) {
    return '';
  }
}
function allWishlistTagsUsed() {
  const set = new Set();
  state.wishlist.forEach(item => (item.tags || []).forEach(tag => set.add(tag)));
  return Array.from(set).sort((a, b) => a.localeCompare(b, 'zh-Hant'));
}
let uiWishlistSort = 'recent';
let uiWishlistFilters = { category: 'all', tags: [] };
let uiWishlistSearchQuery = '';
let uiWishlistSelectMode = false;
let uiWishlistSelectedIds = new Set();
function wishlistFilterActive() { return uiWishlistFilters.category !== 'all' || uiWishlistFilters.tags.length > 0; }
function wishlistMatchesSearch(item, q) {
  if (!q) return true;
  return [item.name, categoryLabel(item.category), ...(item.tags || [])].join(' ').toLowerCase().includes(q.toLowerCase());
}
function getVisibleWishlistItems() {
  return state.wishlist.filter(item => {
    if (uiWishlistFilters.category !== 'all' && item.category !== uiWishlistFilters.category) return false;
    if (uiWishlistFilters.tags.length && !uiWishlistFilters.tags.every(t => (item.tags || []).includes(t))) return false;
    return wishlistMatchesSearch(item, uiWishlistSearchQuery);
  }).slice().sort((a, b) => {
    if (uiWishlistSort === 'name') return a.name.localeCompare(b.name, 'zh-Hant');
    if (uiWishlistSort === 'category') return categoryLabel(a.category).localeCompare(categoryLabel(b.category), 'zh-Hant');
    return (b.createdAt || 0) - (a.createdAt || 0);
  });
}
function updateWishlistSelectBar() {
  const count = document.getElementById('wishlistSelectCount');
  if (count) count.textContent = `已選 ${uiWishlistSelectedIds.size} 件`;
  document.getElementById('wishlistSelectBar')?.classList.toggle('is-hidden', !uiWishlistSelectMode);
  document.getElementById('view-inspiration')?.classList.toggle('wishlist-selecting', uiWishlistSelectMode);
}
function setWishlistSelectMode(on) {
  uiWishlistSelectMode = on;
  uiWishlistSelectedIds.clear();
  updateWishlistSelectBar();
  const btn = document.getElementById('btnWishlistSelectMode');
  if (btn) { btn.classList.toggle('is-active', on); btn.textContent = on ? '完成' : '選取'; }
  renderWishlist();
}
function renderWishlist() {
  const grid = document.getElementById('wishlistGrid');
  const empty = document.getElementById('wishlistEmpty');
  if (!grid || !empty) return;
  const items = getVisibleWishlistItems();
  const filterBadge = document.getElementById('wishlistFilterBadge');
  if (filterBadge) filterBadge.hidden = !wishlistFilterActive();
  grid.innerHTML = '';
  empty.hidden = items.length !== 0;
  if (!items.length && (uiWishlistSearchQuery || wishlistFilterActive())) empty.textContent = '找不到符合條件的想買單品。';
  else empty.textContent = '還沒有想買的單品，先記下一件吧。';
  items.forEach(item => {
    const card = document.createElement('article');
    card.className = 'wishlist-card' + (uiWishlistSelectMode ? ' is-selectable' : '') + (uiWishlistSelectedIds.has(item.id) ? ' is-selected' : '');
    const photo = item.image
      ? `<div class="wishlist-photo" style="background-color:#fff;background-image:url('${item.image}');background-repeat:no-repeat;background-position:center;background-size:contain"></div>`
      : `<div class="wishlist-photo wishlist-photo-empty">${ICONS.shopping}</div>`;
    const tags = (item.tags || []).map(tag => `<span class="wishlist-tag">${escapeHtml(tag)}</span>`).join('');
    const url = safeExternalUrl(item.referenceUrl);
    const actions = uiWishlistSelectMode ? '' : `<div class="wishlist-card-actions"><button type="button" class="btn-secondary wishlist-edit-btn">編輯</button>${url ? `<a class="btn-secondary wishlist-link" href="${url}" target="_blank" rel="noopener"><span data-icon="link"></span>參考網址</a>` : ''}</div>`;
    card.innerHTML = `${photo}${uiWishlistSelectMode ? '<span class="wishlist-card-check"></span>' : ''}<div class="wishlist-card-body"><p class="wishlist-name">${escapeHtml(item.name)}</p><p class="wishlist-category">${categoryLabel(item.category)}</p><div class="wishlist-tags">${tags}</div>${actions}</div>`;
    card.addEventListener('click', e => {
      if (e.target.closest('a') || e.target.closest('button')) return;
      if (uiWishlistSelectMode) {
        if (uiWishlistSelectedIds.has(item.id)) uiWishlistSelectedIds.delete(item.id); else uiWishlistSelectedIds.add(item.id);
        updateWishlistSelectBar();
        renderWishlist();
      } else openWishlistModal(item.id);
    });
    card.querySelector('.wishlist-edit-btn')?.addEventListener('click', () => openWishlistModal(item.id));
    grid.appendChild(card);
  });
  updateWishlistSelectBar();
  renderStyleGalleryPreview();
  applyStaticIcons();
}
let uiStyleGallerySelectMode = false;
let uiStyleGallerySelectedIds = new Set();
let styleGalleryDragId = null;
let styleGalleryPointerDrag = null;
function attachStyleGalleryPointerDrag(card) {
  card.addEventListener('pointerdown', e => {
    if (uiStyleGallerySelectMode || e.pointerType === 'mouse' || e.target.closest('button')) return;
    const drag = { id: card.dataset.id, overId: card.dataset.id, pointerId: e.pointerId, startX: e.clientX, startY: e.clientY, active: false, timer: null };
    drag.timer = window.setTimeout(() => {
      if (styleGalleryPointerDrag !== drag) return;
      drag.active = true;
      card.setPointerCapture?.(e.pointerId);
      card.classList.add('is-dragging');
    }, 280);
    styleGalleryPointerDrag = drag;
  });
  card.addEventListener('pointermove', e => {
    const drag = styleGalleryPointerDrag;
    if (!drag || drag.pointerId !== e.pointerId) return;
    if (!drag.active) {
      if (Math.hypot(e.clientX - drag.startX, e.clientY - drag.startY) > 12) {
        window.clearTimeout(drag.timer);
        styleGalleryPointerDrag = null;
      }
      return;
    }
    e.preventDefault();
    const target = document.elementFromPoint(e.clientX, e.clientY)?.closest('.style-gallery-manager-card');
    if (target && target.parentElement === card.parentElement && target.dataset.id !== card.dataset.id) {
      card.parentElement.querySelectorAll('.is-drag-over').forEach(el => el.classList.remove('is-drag-over'));
      target.classList.add('is-drag-over');
      drag.overId = target.dataset.id;
    }
  });
  const finish = e => {
    const drag = styleGalleryPointerDrag;
    if (!drag || drag.pointerId !== e.pointerId) return;
    window.clearTimeout(drag.timer);
    styleGalleryPointerDrag = null;
    card.classList.remove('is-dragging');
    card.parentElement?.querySelectorAll('.is-drag-over').forEach(el => el.classList.remove('is-drag-over'));
    if (drag.active && drag.overId !== drag.id) moveStyleGalleryPhoto(drag.id, drag.overId);
  };
  card.addEventListener('pointerup', finish);
  card.addEventListener('pointercancel', finish);
}

function styleGalleryPhotoById(id) {
  return state.styleGallery.find(photo => photo.id === id);
}
function updateStyleGallerySelectBar() {
  const count = document.getElementById('styleGallerySelectCount');
  if (count) count.textContent = `已選 ${uiStyleGallerySelectedIds.size} 張`;
  document.getElementById('styleGallerySelectBar')?.classList.toggle('is-hidden', !uiStyleGallerySelectMode);
}
function setStyleGallerySelectMode(on) {
  uiStyleGallerySelectMode = !!on;
  if (!uiStyleGallerySelectMode) uiStyleGallerySelectedIds.clear();
  const btn = document.getElementById('btnStyleGallerySelectMode');
  if (btn) {
    btn.classList.toggle('is-active', uiStyleGallerySelectMode);
    btn.textContent = uiStyleGallerySelectMode ? '完成' : '選取';
  }
  updateStyleGallerySelectBar();
  renderStyleGalleryManager();
}
function toggleStyleGallerySelection(id) {
  if (uiStyleGallerySelectedIds.has(id)) uiStyleGallerySelectedIds.delete(id);
  else uiStyleGallerySelectedIds.add(id);
  updateStyleGallerySelectBar();
  renderStyleGalleryManager();
}
function renderStyleGalleryPreview() {
  const preview = document.getElementById('styleGalleryPreview');
  const empty = document.getElementById('styleGalleryPreviewEmpty');
  if (!preview || !empty) return;
  const photos = Array.isArray(state.styleGallery) ? state.styleGallery : [];
  preview.innerHTML = photos.map(photo => `
    <button type="button" class="style-gallery-preview-card" data-gallery-id="${escapeHtml(photo.id)}" aria-label="開啟風格走廊照片">
      <img src="${photo.image}" alt="風格參考照片" loading="lazy">
    </button>
  `).join('');
  empty.hidden = photos.length > 0;
  preview.querySelectorAll('[data-gallery-id]').forEach(card => card.addEventListener('click', () => openStyleGalleryManager()));
}
function moveStyleGalleryPhoto(draggedId, targetId) {
  const from = state.styleGallery.findIndex(photo => photo.id === draggedId);
  const to = state.styleGallery.findIndex(photo => photo.id === targetId);
  if (from < 0 || to < 0 || from === to) return;
  const [moved] = state.styleGallery.splice(from, 1);
  state.styleGallery.splice(to, 0, moved);
  saveState();
  renderStyleGalleryManager();
  renderStyleGalleryPreview();
}
function shiftStyleGalleryPhoto(id, direction) {
  const index = state.styleGallery.findIndex(photo => photo.id === id);
  const target = index + direction;
  if (index < 0 || target < 0 || target >= state.styleGallery.length) return;
  [state.styleGallery[index], state.styleGallery[target]] = [state.styleGallery[target], state.styleGallery[index]];
  saveState();
  renderStyleGalleryManager();
  renderStyleGalleryPreview();
}
function renderStyleGalleryManager() {
  const grid = document.getElementById('styleGalleryManagerGrid');
  const empty = document.getElementById('styleGalleryManagerEmpty');
  if (!grid || !empty) return;
  const photos = Array.isArray(state.styleGallery) ? state.styleGallery : [];
  uiStyleGallerySelectedIds = new Set([...uiStyleGallerySelectedIds].filter(id => photos.some(photo => photo.id === id)));
  document.getElementById('styleGalleryManagerCount').textContent = `${photos.length} 張照片`;
  empty.hidden = photos.length > 0;
  grid.innerHTML = '';
  photos.forEach((photo, index) => {
    const card = document.createElement('article');
    card.className = `style-gallery-manager-card${uiStyleGallerySelectedIds.has(photo.id) ? ' is-selected' : ''}`;
    card.draggable = !uiStyleGallerySelectMode;
    card.dataset.id = photo.id;
    card.innerHTML = `
      <div class="style-gallery-manager-photo"><img src="${photo.image}" alt="風格參考照片" draggable="false"><span class="style-gallery-drag-handle" title="拖曳排序">⋮⋮</span>${uiStyleGallerySelectMode ? '<span class="style-gallery-card-check"></span>' : ''}</div>
      <div class="style-gallery-manager-card-foot">
        <span class="style-gallery-photo-index">${index + 1}</span>
        <div class="style-gallery-card-actions">
          <button type="button" class="style-gallery-mini-btn" data-move="up" aria-label="往前移" ${index === 0 ? 'disabled' : ''}>↑</button>
          <button type="button" class="style-gallery-mini-btn" data-move="down" aria-label="往後移" ${index === photos.length - 1 ? 'disabled' : ''}>↓</button>
          <button type="button" class="style-gallery-mini-btn" data-share aria-label="分享這張照片"><span data-icon="share"></span></button>
          <button type="button" class="style-gallery-mini-btn is-danger" data-delete aria-label="刪除這張照片"><span data-icon="trash"></span></button>
        </div>
      </div>
    `;
    card.addEventListener('click', e => {
      if (!uiStyleGallerySelectMode || e.target.closest('button')) return;
      toggleStyleGallerySelection(photo.id);
    });
    card.addEventListener('dragstart', e => {
      if (uiStyleGallerySelectMode) { e.preventDefault(); return; }
      styleGalleryDragId = photo.id;
      e.dataTransfer.effectAllowed = 'move';
      e.dataTransfer.setData('text/plain', photo.id);
      card.classList.add('is-dragging');
    });
    card.addEventListener('dragend', () => { styleGalleryDragId = null; card.classList.remove('is-dragging'); });
    card.addEventListener('dragover', e => { if (!uiStyleGallerySelectMode) { e.preventDefault(); card.classList.add('is-drag-over'); } });
    card.addEventListener('dragleave', () => card.classList.remove('is-drag-over'));
    card.addEventListener('drop', e => {
      e.preventDefault();
      card.classList.remove('is-drag-over');
      const draggedId = e.dataTransfer.getData('text/plain') || styleGalleryDragId;
      if (draggedId) moveStyleGalleryPhoto(draggedId, photo.id);
      styleGalleryDragId = null;
    });
    card.querySelector('[data-move="up"]')?.addEventListener('click', e => { e.stopPropagation(); shiftStyleGalleryPhoto(photo.id, -1); });
    card.querySelector('[data-move="down"]')?.addEventListener('click', e => { e.stopPropagation(); shiftStyleGalleryPhoto(photo.id, 1); });
    card.querySelector('[data-share]')?.addEventListener('click', async e => { e.stopPropagation(); await shareStyleGalleryPhotos([photo.id]); });
    card.querySelector('[data-delete]')?.addEventListener('click', e => { e.stopPropagation(); confirmDeleteStyleGalleryPhoto(photo.id); });
    attachStyleGalleryPointerDrag(card);
    grid.appendChild(card);
  });
  updateStyleGallerySelectBar();
  applyStaticIcons();
}
function openStyleGalleryManager() {
  renderStyleGalleryManager();
  openModal('modal-style-gallery');
}
async function addStyleGalleryFiles(fileList) {
  const files = Array.from(fileList || []).filter(file => file && file.type && file.type.startsWith('image/'));
  if (!files.length) return;
  toast(`處理 ${files.length} 張風格照片中…`);
  const added = [];
  for (const file of files) {
    try {
      const image = await compressImageFile(file, 720, 0.82);
      added.push({ id: uid(), image, createdAt: Date.now() });
    } catch (err) {
      // Skip only the file that cannot be decoded; preserve successfully processed photos.
    }
  }
  if (added.length) {
    state.styleGallery.push(...added);
    saveState();
    renderStyleGalleryPreview();
    renderStyleGalleryManager();
    toast(`已加入 ${added.length} 張風格照片`);
  } else toast('風格照片處理失敗，請換一張試試');
}
async function shareStyleGalleryPhotos(ids) {
  const photos = ids.map(styleGalleryPhotoById).filter(Boolean);
  if (!photos.length) return;
  try {
    const files = [];
    for (let i = 0; i < photos.length; i++) {
      const response = await fetch(photos[i].image);
      const blob = await response.blob();
      const type = blob.type || 'image/jpeg';
      const ext = type.includes('png') ? 'png' : 'jpg';
      files.push(new File([blob], `風格走廊-${i + 1}.${ext}`, { type }));
    }
    if (navigator.share && (!navigator.canShare || navigator.canShare({ files }))) {
      await navigator.share({ files, title: '風格走廊' });
      toast('已開啟分享');
      return;
    }
    photos.forEach((photo, index) => {
      const link = document.createElement('a');
      link.href = photo.image;
      link.download = `風格走廊-${index + 1}.jpg`;
      document.body.appendChild(link);
      link.click();
      link.remove();
    });
    toast('此裝置不支援直接分享，已準備下載照片');
  } catch (err) {
    if (err?.name !== 'AbortError') toast('分享未完成，請再試一次');
  }
}
function confirmDeleteStyleGalleryPhoto(id) {
  const photo = styleGalleryPhotoById(id);
  if (!photo) return;
  openConfirm('刪除這張風格照片？', '刪除後無法復原。', [
    { label: '取消', kind: 'secondary', returnTo: 'modal-style-gallery' },
    { label: '刪除', kind: 'danger', returnTo: 'modal-style-gallery', onClick: () => {
      state.styleGallery = state.styleGallery.filter(item => item.id !== id);
      recordDeletedKey('styleGallery', id);
      uiStyleGallerySelectedIds.delete(id);
      saveState();
      renderStyleGalleryPreview();
      renderStyleGalleryManager();
      toast('已刪除風格照片');
    } },
  ]);
}
function renderWishlistCategoryChips() {
  const row = document.getElementById('wishlistCategoryChips');
  row.innerHTML = '';
  allCategoryIds().forEach(id => {
    const chip = document.createElement('button');
    chip.type = 'button';
    chip.className = 'chip' + (pendingWishlistCategory === id ? ' is-active' : '');
    chip.textContent = categoryLabel(id);
    chip.addEventListener('click', () => {
      pendingWishlistCategory = id;
      wishlistDirty = true;
      renderWishlistCategoryChips();
      document.getElementById('wishlistLengthToggleWrap').classList.toggle('is-hidden', !(id === 'top' || id === 'bottom'));
      autoSaveWishlistDraft();
    });
    row.appendChild(chip);
  });
  document.getElementById('wishlistLengthToggleWrap').classList.toggle('is-hidden', !(pendingWishlistCategory === 'top' || pendingWishlistCategory === 'bottom'));
}
function renderWishlistLengthToggle() {
  document.querySelectorAll('#wishlistLengthToggle .segment-btn').forEach(btn => btn.classList.toggle('is-active', pendingWishlistTags.includes(btn.dataset.len)));
}
function renderWishlistTagChips() {
  const row = document.getElementById('wishlistTagPickerChips');
  row.innerHTML = '';
  Array.from(new Set(allTagsUsed().concat(allWishlistTagsUsed(), pendingWishlistTags))).forEach(tag => {
    const chip = document.createElement('button');
    chip.type = 'button';
    chip.className = 'chip' + (pendingWishlistTags.includes(tag) ? ' is-active' : '');
    chip.textContent = tag;
    chip.addEventListener('click', () => {
      pendingWishlistTags = pendingWishlistTags.includes(tag) ? pendingWishlistTags.filter(x => x !== tag) : pendingWishlistTags.concat(tag);
      wishlistDirty = true;
      renderWishlistTagChips();
      renderWishlistLengthToggle();
      autoSaveWishlistDraft();
    });
    row.appendChild(chip);
  });
}
function autoSaveWishlistDraft() {
  if (!document.getElementById('wishlistName')) return;
  const draft = {
    name: document.getElementById('wishlistName').value.trim(),
    category: pendingWishlistCategory,
    tags: pendingWishlistTags.slice(),
    referenceUrl: document.getElementById('wishlistReferenceUrl').value.trim(),
    image: pendingWishlistPhoto,
  };
  if (editingWishlistId) {
    const item = state.wishlist.find(x => x.id === editingWishlistId);
    if (item) Object.assign(item, draft);
  } else {
    state.drafts.wishlist = draft;
  }
  saveState();
}
function openWishlistModal(editId = null) {
  editingWishlistId = editId;
  wishlistDirty = false;
  wishlistEditSnapshot = null;
  pendingWishlistPhoto = null;
  pendingWishlistCategory = 'top';
  pendingWishlistTags = [];
  const form = document.getElementById('wishlistForm');
  form.reset();
  const savedDraft = !editId && state.drafts && state.drafts.wishlist;
  const item = editId ? state.wishlist.find(x => x.id === editId) : null;
  wishlistEditSnapshot = item ? JSON.parse(JSON.stringify(item)) : null;
  const source = item || savedDraft;
  if (source) {
    pendingWishlistCategory = source.category || 'top';
    pendingWishlistTags = Array.isArray(source.tags) ? source.tags.slice() : [];
    pendingWishlistPhoto = source.image || null;
    document.getElementById('wishlistName').value = source.name || '';
    document.getElementById('wishlistReferenceUrl').value = source.referenceUrl || '';
  }
  setPhotoPreview(document.getElementById('wishlistPhotoPreviewWrap'), pendingWishlistPhoto, '加入參考圖片');
  document.getElementById('btnReadjustWishlistPhoto').classList.toggle('is-hidden', !pendingWishlistPhoto);
  document.getElementById('wishlistModalTitle').textContent = editId ? '編輯想買單品' : '新增想買單品';
  document.getElementById('wishlistSubmitBtn').textContent = editId ? '儲存修改' : '加入想買清單';
  document.getElementById('btnDeleteWishlist').classList.toggle('is-hidden', !editId);
  renderWishlistCategoryChips();
  renderWishlistTagChips();
  renderWishlistLengthToggle();
  applyStaticIcons();
  openModal('modal-wishlist');
}
function saveWishlistForm() {
  const name = document.getElementById('wishlistName').value.trim();
  if (!name) { toast('請輸入想買單品名稱'); return false; }
  const data = {
    name,
    category: pendingWishlistCategory,
    tags: pendingWishlistTags.slice(),
    referenceUrl: safeExternalUrl(document.getElementById('wishlistReferenceUrl').value),
    image: pendingWishlistPhoto,
  };
  if (editingWishlistId) {
    const item = state.wishlist.find(x => x.id === editingWishlistId);
    if (item) Object.assign(item, data);
    toast('已儲存想買單品');
  } else {
    state.wishlist.push({ id: uid(), ...data, createdAt: Date.now() });
    toast('已加入想買清單');
  }
  state.drafts.wishlist = null;
  wishlistDirty = false;
  saveState();
  renderWishlist();
  forceCloseModal({ skipPersist: true });
  return true;
}

/* ============================================================
   ITEM DETAIL / ADD-EDIT MODAL
   ============================================================ */
function getItemWearHistoryEntries(item) {
  const entries = [];
  const coveredDates = new Set();

  if (state.activePajama && state.activePajama.id === item.id) {
    const s = state.activePajama.startDate;
    const e = todayStr();
    const days = daysBetween(s, e) + 1;
    entries.push({
      type: 'activePajama',
      startDate: s,
      endDate: e,
      days,
      label: '服役中睡衣'
    });
    let cur = new Date(s + 'T00:00:00');
    const endD = new Date(e + 'T00:00:00');
    while (cur <= endD) {
      coveredDates.add(cur.toISOString().slice(0, 10));
      cur.setDate(cur.getDate() + 1);
    }
  }

  if (state.activeSportPants && state.activeSportPants.id === item.id) {
    const s = state.activeSportPants.startDate;
    const e = todayStr();
    const days = daysBetween(s, e) + 1;
    entries.push({
      type: 'activeSportPants',
      startDate: s,
      endDate: e,
      days,
      label: '服役中運動褲'
    });
    let cur = new Date(s + 'T00:00:00');
    const endD = new Date(e + 'T00:00:00');
    while (cur <= endD) {
      coveredDates.add(cur.toISOString().slice(0, 10));
      cur.setDate(cur.getDate() + 1);
    }
  }

  const ranges = [];
  if (Array.isArray(item.pajamaRanges)) {
    ranges.push(...item.pajamaRanges);
  }
  if (Array.isArray(state.pajamaHistory)) {
    state.pajamaHistory.forEach(h => {
      if (h.id === item.id && !ranges.some(r => r.startDate === h.startDate && r.endDate === h.endDate)) {
        ranges.push({ ...h, tag: '睡衣' });
      }
    });
  }
  if (Array.isArray(state.sportPantsHistory)) {
    state.sportPantsHistory.forEach(h => {
      if (h.id === item.id && !ranges.some(r => r.startDate === h.startDate && r.endDate === h.endDate)) {
        ranges.push({ ...h, tag: '運動褲' });
      }
    });
  }

  ranges.forEach(r => {
    const days = daysBetween(r.startDate, r.endDate) + 1;
    entries.push({
      type: 'pajamaRange',
      startDate: r.startDate,
      endDate: r.endDate,
      days,
      tag: r.tag || '睡衣'
    });
    let cur = new Date(r.startDate + 'T00:00:00');
    const endD = new Date(r.endDate + 'T00:00:00');
    while (cur <= endD) {
      coveredDates.add(cur.toISOString().slice(0, 10));
      cur.setDate(cur.getDate() + 1);
    }
  });

  const allWorn = getItemWornDates(item);
  allWorn.forEach(d => {
    if (!coveredDates.has(d)) {
      entries.push({
        type: 'single',
        date: d
      });
      coveredDates.add(d);
    }
  });

  entries.sort((a, b) => {
    const dateA = a.startDate || a.date;
    const dateB = b.startDate || b.date;
    return dateB.localeCompare(dateA);
  });

  return entries;
}

function openItemDetail(itemId) {
  clearNewItemId(itemId);
  const item = findItem(itemId);
  if (!item) return;
  const body = document.getElementById('itemDetailBody');
  const statusLabel = { clean:'乾淨', resting:'暫存衣架', dirty:'待洗', retired:'典藏中' }[item.status] || '';
  const lengthLabel = (item.tags || []).find(t => LENGTH_TAGS.includes(t)) || '';
  const isGarment = item.category === 'top' || item.category === 'bottom';
  const hasBack = !!item.imageBack;
  const deodList = Array.isArray(item.deodorizeHistory) ? item.deodorizeHistory : [];
  const stainList = Array.isArray(item.stainHistory) ? item.stainHistory : [];
  const lastDeod = deodList[0] || null;
  const openedFromRackOrLaundry = ['modal-rack-overview', 'modal-laundry'].includes(modalReturnTo);

  body.innerHTML = `
    <div class="detail-photo-wrap" id="detailPhotoContainer">
      <div class="card-25d ${isGarment ? 'garment-25d' : ''}" id="card25d">
        <div class="card-face card-face-front" id="cardFaceFront">
          ${item.image ? `<img class="garment-cutout-img" id="frontCutoutImg" src="${item.image}" alt="">` : `<div class="detail-photo-empty-icon">${categoryIcon(item.category)}</div>`}
        </div>
        ${hasBack ? `
          <div class="card-face card-face-back" id="cardFaceBack">
            <img class="garment-cutout-img" id="backCutoutImg" src="${item.imageBack}" alt="">
          </div>
        ` : ''}
      </div>
      ${hasBack ? `
        <div class="card-flip-badge" id="cardFlipBadge"><span>正面</span> 1/2</div>
        <button class="detail-flip-btn" id="btnFlipPhoto">翻轉看背面</button>
      ` : ''}
      <button class="detail-edit-btn" id="btnEditItem"></button>
    </div>
    ${hasBack ? `
      <div class="card-swipe-hint">
        <span class="icon-inline">${ICONS.flip}</span>
        <span>左右滑動卡片可 3D 翻轉正反面</span>
      </div>
    ` : ''}
    <p class="detail-name">${escapeHtml(item.name)}</p>
    <div class="detail-attributes-row">
      ${(item.color || item.colorHex) ? `
        <span class="detail-color-circle" style="background-color:${item.colorHex || getColorHexByName(item.color) || '#888'};" title="${escapeHtml(item.color || '')}"></span>
      ` : ''}
      ${item.brand ? `<div class="detail-brand" style="margin:0">${brandIconMarkup(item, 'medium')}<span>${escapeHtml(item.brand)}</span></div>` : ''}
      ${item.collab ? `
        <button type="button" class="detail-collab-badge" id="btnOpenCollabBadge">
          ${item.collab.image ? `<img src="${escapeHtml(item.collab.image)}" class="collab-badge-thumb" alt="" />` : ''}
          <span class="collab-badge-name">${escapeHtml(item.collab.name || '合作特輯')}</span>
          <svg class="collab-badge-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 18 15 12 9 6"></polyline></svg>
        </button>
      ` : ''}
    </div>
    ${item.material ? `
      <div class="detail-material-row">
        <span class="material-tag"><span class="icon-inline">${ICONS.layers}</span><span>材質：${escapeHtml(item.material)}</span></span>
      </div>
    ` : ''}
    <p class="detail-tags">${(() => {
      const parts = [];
      const cLabel = categoryLabel(item.category);
      if (cLabel) parts.push(cLabel);
      if (lengthLabel) parts.push(lengthLabel);
      if (item.tags && item.tags.length) {
        const extraTags = item.tags.filter(t => t && t.trim() && t !== lengthLabel);
        if (extraTags.length) parts.push(extraTags.map(escapeHtml).join('、'));
      }
      if (statusLabel) parts.push(statusLabel);
      return parts.join(' · ');
    })()}</p>
    ${item.extraWash && ['dirty', 'resting'].includes(item.status) ? '<p class="wash-boost-current">已標記：加強清洗</p>' : ''}
    <div class="detail-stats">
      <div class="detail-stat"><b>${item.wearCount||0}</b><span>本輪穿著</span></div>
      <div class="detail-stat"><b>${item.totalWearCount||0}</b><span>累計穿著</span></div>
      <div class="detail-stat"><b>${item.lastWornDate ? fmtDate(item.lastWornDate) : '—'}</b><span>最近穿著</span></div>
    </div>
    <div class="detail-actions${openedFromRackOrLaundry ? ' is-hidden' : ''}" id="detailActionsPrimary"></div>

    ${(() => {
      if (item.category !== 'top') return '';
      const care = resolveTopCareGuide(item);
      if (!care) return '';
      return `
        <div class="care-section-title">
          <span>洗衣須知</span>
        </div>
        <div class="wash-guide-card" data-care-tier="${escapeHtml(care.id)}">
          <div class="wash-guide-icon" aria-hidden="true">${care.icon}</div>
          <div class="wash-guide-body">
            <p class="wash-guide-title">${escapeHtml(care.title)}</p>
            <p class="wash-guide-desc">${escapeHtml(care.desc)}</p>
          </div>
        </div>
      `;
    })()}

    <div class="care-section-title">
      <span>日常護理與保養</span>
      ${lastDeod ? `<span style="font-size:11px;font-weight:600;color:var(--color-ink-faint)">最近除臭：${fmtDate(lastDeod)}</span>` : ''}
    </div>
    <div class="care-quick-actions">
      <button type="button" class="btn-care btn-care-deodorize" id="btnQuickDeodorize">
        <span class="icon-inline">${ICONS.wind}</span>
        <span>今天有除臭</span>
      </button>
      <button type="button" class="btn-care btn-care-stain" id="btnQuickStain">
        <span class="icon-inline">${ICONS.sparkles}</span>
        <span>記錄去污漬</span>
      </button>
    </div>

    ${item.notes ? `<div class="detail-meta detail-notes"><b>備註</b><p>${escapeHtml(item.notes)}</p></div>` : ''}
    <div class="detail-meta">
      ${item.purchaseDate ? `購買日期：${fmtDate(item.purchaseDate)}<br>` : ''}
      ${item.price != null ? `價格：$${item.price}<br>` : ''}
      加入衣櫥：${fmtDate(item.createdAt)}
    </div>
    ${deodList.length ? `
      <p class="wear-history-heading">除臭歷史（共 ${deodList.length} 次）</p>
      <div class="wear-history-list">${deodList.slice(0, 20).map(d => `<div class="wear-history-row wash-history-row"><span>${fmtDate(d)}</span><span class="care-history-tag">日常除臭</span></div>`).join('')}</div>
    ` : ''}
    ${stainList.length ? `
      <p class="wear-history-heading">除污漬紀錄（共 ${stainList.length} 次）</p>
      <div class="wear-history-list">${stainList.slice(0, 20).map(s => `<div class="wear-history-row wash-history-row"><span>${fmtDate(s.date)}</span><span class="care-history-tag care-history-tag-stain">${escapeHtml(s.note || '局部去漬')}</span></div>`).join('')}</div>
    ` : ''}
    ${(() => {
      const wearEntries = getItemWearHistoryEntries(item);
      if (!wearEntries.length) return '';
      return `
        <p class="wear-history-heading">穿著歷史（共 ${wearEntries.length} 次紀錄）</p>
        <div class="wear-history-list">${wearEntries.slice(0, 30).map(e => {
          if (e.type === 'activePajama' || e.type === 'activeSportPants') {
            return `
              <div class="wear-history-row wash-history-row" style="background:var(--color-surface-2, #f8fafc);">
                <span>${fmtDate(e.startDate)} ～ 至今（共 ${e.days} 天）</span>
                <span class="care-history-tag" style="background:var(--color-sage-tint,#ecfdf5);color:var(--color-sage,#059669);border-color:var(--color-sage,#10b981);">${escapeHtml(e.label)}</span>
              </div>`;
          }
          if (e.type === 'pajamaRange') {
            return `
              <div class="wear-history-row wash-history-row">
                <span>${fmtDate(e.startDate)} ～ ${fmtDate(e.endDate)}（共 ${e.days} 天）</span>
                <span class="care-history-tag">${escapeHtml(e.tag)}</span>
              </div>`;
          }
          return `<div class="wear-history-row"><span>${fmtDate(e.date)}</span></div>`;
        }).join('')}</div>
      `;
    })()}
    ${item.washHistory && item.washHistory.length ? `
      <p class="wear-history-heading">洗衣歷史（共 ${item.washHistory.length} 次）</p>
      <div class="wear-history-list">${item.washHistory.slice(0, 30).map(entry => { const record = washHistoryEntry(entry); return `<div class="wear-history-row wash-history-row"><span>${fmtDate(record.date)}</span>${record.extraWash ? '<span class="history-boost-badge">加強清洗</span>' : ''}</div>`; }).join('')}</div>
    ` : ''}

    <div class="detail-archive-wrap">
      <button type="button" class="btn-archive-strip" id="btnDetailArchive">
        <span class="icon-inline">${ICONS.retired}</span>
        <span>${item.status === 'retired' ? '自典藏恢復到衣櫥' : '移至典藏'}</span>
      </button>
      <button type="button" class="btn-secondary btn-danger detail-delete-btn" id="btnDetailDelete">
        <span class="icon-inline">${ICONS.trash}</span>
        <span>永久刪除</span>
      </button>
    </div>
  `;
  body.querySelector('#btnEditItem').innerHTML = ICONS.edit;
  body.querySelector('#btnEditItem').addEventListener('click', () => {
    modalReturnTo = 'modal-item';
    openAddModal(item.id);
  });

  const btnCollabBadge = body.querySelector('#btnOpenCollabBadge');
  if (btnCollabBadge && item.collab) {
    btnCollabBadge.addEventListener('click', (e) => {
      e.stopPropagation();
      openCollabDetail(item.collab);
    });
  }

  const photoContainer = body.querySelector('#detailPhotoContainer');
  if (photoContainer) {
    photoContainer.style.cursor = 'pointer';
    photoContainer.addEventListener('click', e => {
      if (e.target.closest('#btnEditItem') || e.target.closest('#btnFlipPhoto')) return;
      const isBack = hasBack && body.querySelector('#cardFlipBadge')?.textContent.includes('背面');
      openPhotoOptions(item, isBack ? 'back' : 'front');
    });
  }

  // 2.5D interactive flip physics
  if (hasBack) {
    const card = body.querySelector('#card25d');
    const badge = body.querySelector('#cardFlipBadge');
    const flipBtn = body.querySelector('#btnFlipPhoto');
    const frontImg = body.querySelector('#frontCutoutImg');
    const backImg = body.querySelector('#backCutoutImg');
    let isFlipped = false;
    let startX = 0;
    let dragging = false;
    let currentDeg = 0;
    let startDeg = 0;

    // Normalizing scale differences between front and back
    if (frontImg && backImg) {
      const adjustScale = () => {
        if (!frontImg.naturalWidth || !backImg.naturalWidth) return;
        const fw = frontImg.naturalWidth, fh = frontImg.naturalHeight;
        const bw = backImg.naturalWidth, bh = backImg.naturalHeight;
        const fRatio = fw / fh;
        const bRatio = bw / bh;
        if (Math.abs(fRatio - bRatio) > 0.04) {
          const scaleComp = Math.sqrt(fRatio / bRatio);
          backImg.style.transform = `scale(${Math.min(1.15, Math.max(0.85, scaleComp))})`;
        }
      };
      if (frontImg.complete && backImg.complete) adjustScale();
      else {
        frontImg.addEventListener('load', adjustScale);
        backImg.addEventListener('load', adjustScale);
      }
    }

    function updateFlipUI() {
      card.classList.toggle('is-flipped', isFlipped);
      card.style.transform = isFlipped ? 'rotateY(180deg)' : 'rotateY(0deg)';
      currentDeg = isFlipped ? 180 : 0;
      if (badge) badge.innerHTML = isFlipped ? '<span>背面</span> 2/2' : '<span>正面</span> 1/2';
      if (flipBtn) flipBtn.textContent = isFlipped ? '翻轉看正面' : '翻轉看背面';
    }

    if (flipBtn) {
      flipBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        isFlipped = !isFlipped;
        updateFlipUI();
      });
    }

    // Touch & pointer gesture
    card.addEventListener('pointerdown', (e) => {
      if (e.target.closest('#btnEditItem') || e.target.closest('#btnFlipPhoto')) return;
      dragging = true;
      startX = e.clientX;
      startDeg = isFlipped ? 180 : 0;
      card.classList.add('is-dragging');
      if (card.setPointerCapture) {
        try { card.setPointerCapture(e.pointerId); } catch (_) {}
      }
    });

    card.addEventListener('pointermove', (e) => {
      if (!dragging) return;
      const dx = e.clientX - startX;
      currentDeg = startDeg - (dx * 1.05);
      card.style.transform = `rotateY(${currentDeg}deg)`;
    });

    const finishDrag = (e) => {
      if (!dragging) return;
      dragging = false;
      card.classList.remove('is-dragging');
      const dx = e.clientX - startX;
      const norm = ((currentDeg % 360) + 360) % 360;
      if (Math.abs(dx) > 18) {
        if (dx < -18) isFlipped = true;
        else if (dx > 18) isFlipped = false;
      } else {
        isFlipped = norm > 90 && norm < 270;
      }
      updateFlipUI();
    };

    card.addEventListener('pointerup', finishDrag);
    card.addEventListener('pointercancel', finishDrag);
  }

  // Bottom Archive Button & Confirmation Modal
  const btnArchive = body.querySelector('#btnDetailArchive');
  if (btnArchive) {
    btnArchive.addEventListener('click', () => {
      if (item.status === 'retired') {
        restoreItem(item.id);
        closeModal();
        toast('已自典藏恢復到衣櫥');
        return;
      }
      const modal = document.getElementById('modal-archive-confirm');
      if (!modal) return;
      const photo = document.getElementById('archiveConfirmPhoto');
      const placeholder = document.getElementById('archiveConfirmPhotoPlaceholder');
      const text = document.getElementById('archiveConfirmText');
      if (text) text.textContent = `確定將「${item.name}」移至典藏？`;
      if (item.image) {
        if (photo) { photo.src = item.image; photo.hidden = false; }
        if (placeholder) placeholder.hidden = true;
      } else {
        if (photo) photo.hidden = true;
        if (placeholder) {
          placeholder.hidden = false;
          placeholder.innerHTML = categoryIcon(item.category);
        }
      }
      const submitBtn = document.getElementById('btnArchiveConfirmSubmit');
      if (submitBtn) {
        submitBtn.onclick = () => {
          retireItem(item.id);
          modalReturnTo = null;
          modalStack = [];
          forceCloseModal({ skipPersist: true });
          activateView('wardrobe');
          toast(`已將「${item.name}」移至典藏`);
        };
      }
      openModal('modal-archive-confirm');
    });
  }

  const btnDelete = body.querySelector('#btnDetailDelete');
  if (btnDelete) {
    btnDelete.addEventListener('click', () => {
      openConfirm('永久刪除單品？', `確定要永久刪除「${item.name}」嗎？此動作無法復原。`, [
        { label: '取消', kind: 'secondary' },
        { label: '永久刪除', kind: 'danger', onClick: () => {
          deleteItemPermanently(item.id);
          modalReturnTo = null;
          modalStack = [];
          forceCloseModal({ skipPersist: true });
          activateView('wardrobe');
          toast('已永久刪除單品');
        } }
      ]);
    });
  }

  // Quick care actions
  const btnQuickDeodorize = body.querySelector('#btnQuickDeodorize');
  if (btnQuickDeodorize) {
    btnQuickDeodorize.addEventListener('click', () => {
      item.deodorizeHistory = Array.isArray(item.deodorizeHistory) ? item.deodorizeHistory : [];
      item.deodorizeHistory.unshift(todayStr());
      saveState();
      toast('已記錄今日除臭');
      openItemDetail(item.id);
    });
  }

  const btnQuickStain = body.querySelector('#btnQuickStain');
  if (btnQuickStain) {
    btnQuickStain.addEventListener('click', () => {
      activeStainItemId = item.id;
      document.getElementById('fieldStainDate').value = todayStr();
      document.getElementById('fieldStainNote').value = '';
      openModal('modal-stain');
    });
  }

  const actions = body.querySelector('#detailActionsPrimary');
  if (item.status === 'retired') {
    actions.innerHTML = `<button class="btn-secondary" id="a1">恢復到衣櫥</button>`;
    actions.querySelector('#a1').addEventListener('click', () => { restoreItem(item.id); closeModal(); });
  } else {
    let html = '';
    if (ALL_SLOTS.includes(item.category)) html += `<button class="btn-secondary" id="aWearToday">設為今日穿搭</button>`;
    if (['dirty', 'resting'].includes(item.status)) html += `<button class="btn-secondary" id="aBoost">${item.extraWash ? '取消加強清洗' : '標記加強清洗'}</button>`;
    if (item.status === 'dirty') html += `<button class="btn-secondary" id="aClean">已記錄清洗</button>`;
    if (item.status !== 'dirty') html += `<button class="btn-secondary" id="aBasket">丟進洗衣籃</button>`;
    if (item.status !== 'resting') html += `<button class="btn-secondary" id="aTempRack">移至暫存衣架</button>`;
    else html += `<button class="btn-secondary" id="aClean">放回衣櫥（乾淨）</button>`;
    actions.innerHTML = html;
    const aWearToday = actions.querySelector('#aWearToday');
    if (aWearToday) aWearToday.addEventListener('click', () => { setTodaySlot(item.category, item.id); closeModal(); toast(`已設為今日${categoryLabel(item.category)}`); });
    const aBoost = actions.querySelector('#aBoost');
    if (aBoost) aBoost.addEventListener('click', () => { toggleExtraWash(item.id); openItemDetail(item.id); });
    const aClean = actions.querySelector('#aClean');
    if (aClean) aClean.addEventListener('click', () => { markItemClean(item.id); closeModal(); });
    const aBasket = actions.querySelector('#aBasket');
    if (aBasket) aBasket.addEventListener('click', () => { sendToBasketNow(item.id); closeModal(); });
    const aTempRack = actions.querySelector('#aTempRack');
    if (aTempRack) aTempRack.addEventListener('click', () => { sendToTempRackNow(item.id); closeModal(); });
  }
  const itemModal = document.getElementById('modal-item');
  if (itemModal) itemModal.dataset.itemId = item.id;
  openModal('modal-item');
}

function openCollabDetail(collab) {
  if (!collab) return;
  const modal = document.getElementById('modal-collab-detail');
  if (!modal) return;
  const titleEl = modal.querySelector('#collabModalTitle');
  const thumbEl = modal.querySelector('#collabModalThumb');
  const nameEl = modal.querySelector('#collabModalName');
  const subEl = modal.querySelector('#collabModalSubtitle');
  const descEl = modal.querySelector('#collabModalDesc');
  const linkEl = modal.querySelector('#collabModalLink');

  if (titleEl) titleEl.textContent = '合作活動特輯';
  if (thumbEl) {
    thumbEl.src = collab.image || '';
    thumbEl.alt = collab.name || '';
  }
  if (nameEl) nameEl.textContent = collab.name || '';
  if (subEl) {
    subEl.textContent = collab.subtitle || '';
    subEl.style.display = collab.subtitle ? '' : 'none';
  }
  if (descEl) {
    descEl.textContent = collab.desc || '';
    descEl.style.display = collab.desc ? '' : 'none';
  }
  if (linkEl) {
    if (collab.url) {
      linkEl.href = collab.url;
      linkEl.style.display = '';
    } else {
      linkEl.style.display = 'none';
    }
  }
  openModal('modal-collab-detail');
}

function openPhotoOptions(item, side = 'front') {
  const currentImg = side === 'back' ? item.imageBack : item.image;
  const actions = [];
  if (currentImg) {
    actions.push({
      label: '放大檢視照片',
      kind: 'primary',
      onClick: () => {
        openPhotoViewerModal(currentImg);
      }
    });
  }
  actions.push({
    label: currentImg ? '更換此面照片' : '新增照片',
    kind: currentImg ? 'secondary' : 'primary',
    onClick: () => {
      pickAndReplaceItemPhoto(item, side);
    }
  });
  actions.push({ label: '取消', kind: 'secondary' });
  openConfirm(
    `${item.name}（${side === 'back' ? '背面' : '正面'}）`,
    currentImg ? '您可以全螢幕放大檢視照片，或直接更換此單品照片。' : '選擇一張照片上傳。',
    actions
  );
}

function openPhotoViewerModal(imgUrl) {
  const modal = document.getElementById('photoViewerModal');
  const img = document.getElementById('photoViewerImg');
  if (!modal || !img) return;
  img.src = imgUrl;
  modal.classList.remove('is-hidden');
}

function pickAndReplaceItemPhoto(item, side = 'front') {
  const input = document.createElement('input');
  input.type = 'file';
  input.accept = 'image/*';
  input.onchange = async e => {
    const file = e.target.files?.[0];
    if (!file) return;
    toast('處理照片中…');
    try {
      const dataUrl = await compressImageFile(file, 800, 0.85);
      if (side === 'back') {
        item.imageBack = dataUrl;
      } else {
        item.image = dataUrl;
      }
      saveState({ action: `更換「${item.name}」照片` });
      openItemDetail(item.id);
      renderAll();
      toast('照片已更換');
    } catch (_) {
      toast('照片處理失敗，請換一張試試');
    }
  };
  input.click();
}

const COMMON_MATERIALS = ['純棉', '聚酯纖維', '亞麻', '羊毛', '蠶絲', '丹寧/牛仔', '天絲/莫代爾', '羽絨', '尼龍', '混紡'];
let pendingMaterial = '';
let activeStainItemId = null;
let editingHaircutId = null;
let pendingHaircutPhoto = null;

let pendingPhoto = null;
let pendingPhotoBack = null;
let pendingCategory = 'top';
let pendingTags = [];
let pendingColor = { hex: '', name: '', family: '' };
let editingItemId = null;
let backfillDraft = null;
let formDirty = false;
let modalReturnTo = null; // sheet id to return to instead of fully closing (e.g. number-grid -> settings)
let editingWishlistId = null;
let pendingWishlistPhoto = null;
let pendingWishlistCategory = 'top';
let pendingWishlistTags = [];
let wishlistDirty = false;
let wishlistEditSnapshot = null;
let unsavedContext = null;

function setPhotoPreview(wrap, src, emptyLabel) {
  if (src) {
    wrap.setAttribute('style', `background-image:url('${src}')`);
    wrap.classList.add('has-photo');
    wrap.innerHTML = '';
  } else {
    wrap.removeAttribute('style');
    wrap.classList.remove('has-photo');
    wrap.innerHTML = `<span data-icon="camera"></span><span>${emptyLabel}</span>`;
    applyStaticIcons();
  }
}
function autoSaveAddItemDraft() {
  const name = document.getElementById('fieldName')?.value.trim() || '';
  const material = (pendingMaterial || document.getElementById('fieldMaterialCustom')?.value || '').trim();
  const draft = {
    name,
    category: pendingCategory,
    tags: pendingTags.slice(),
    material,
    color: pendingColor.name || '',
    colorHex: pendingColor.hex || '',
    colorFamily: pendingColor.family || '',
    purchaseDate: document.getElementById('fieldPurchaseDate')?.value || '',
    price: document.getElementById('fieldPrice')?.value ? Number(document.getElementById('fieldPrice').value) : null,
    notes: document.getElementById('fieldNotes')?.value || '',
    washThresholdOverride: document.getElementById('fieldWashThreshold')?.value ? Number(document.getElementById('fieldWashThreshold').value) : null,
    archiveDirect: !!document.getElementById('fieldArchiveDirect')?.checked,
    image: pendingPhoto,
    imageBack: pendingPhotoBack,
    brand: pendingBrandName.trim(),
    brandIcon: pendingBrandIcon || null,
  };
  if (editingItemId) {
    const item = findItem(editingItemId);
    if (item) {
      Object.assign(item, {
        name: draft.name || item.name,
        category: draft.category,
        tags: draft.tags,
        material: draft.material,
        color: draft.color,
        colorHex: draft.colorHex,
        colorFamily: draft.colorFamily,
        purchaseDate: draft.purchaseDate,
        price: draft.price,
        image: draft.image || item.image,
        imageBack: draft.imageBack || item.imageBack || null,
        brand: draft.brand,
        brandIcon: draft.brandIcon || null,
      });
      if (item.status !== 'dirty' && item.status !== 'retired') item.status = computeStatusAfterWear(item);
    }
  } else {
    state.drafts.addItem = draft;
  }
  saveState();
}
function readSettingsDraft() {
  if (!document.getElementById('settingName')) return;
  state.profile.name = document.getElementById('settingName').value.trim();
  const readVal = (id, fallback) => {
    const el = document.getElementById(id);
    if (!el) return fallback;
    const txt = el.textContent.trim();
    if (txt === '不提醒' || txt === '無') return 0;
    const n = parseInt(txt, 10);
    return isNaN(n) ? fallback : n;
  };
  state.profile.washThresholds = {
    top: readVal('valThresholdTop', state.profile.washThresholds?.top ?? 1),
    bottom: readVal('valThresholdBottom', state.profile.washThresholds?.bottom ?? 3),
    outer: readVal('valThresholdOuter', state.profile.washThresholds?.outer ?? 5),
    shoes: readVal('valThresholdShoes', state.profile.washThresholds?.shoes ?? 8),
    hat: readVal('valThresholdHat', state.profile.washThresholds?.hat ?? 8),
    accessory: readVal('valThresholdAccessory', state.profile.washThresholds?.accessory ?? 8),
    pajama: readVal('valThresholdPajama', state.profile.washThresholds?.pajama ?? 14),
  };
  const towelDays = readVal('valThresholdTowel', 7);
  state.consumables.forEach(c => { if (isTowelId(c.id)) c.cycleDays = towelDays; });
}
function saveSettingsDraft() {
  readSettingsDraft();
  saveState();
  renderHeader();
}
function persistTransientForms() {
  const active = document.querySelector('.modal-sheet.is-active')?.id;
  if (active === 'modal-add') autoSaveAddItemDraft();
  if (active === 'modal-settings') saveSettingsDraft();
  if (active === 'modal-wishlist') autoSaveWishlistDraft();
}

function renderCategoryPickerChips() {
  const row = document.getElementById('categoryPickerChips');
  row.innerHTML = '';
  allCategoryIds().forEach(id => {
    const chip = document.createElement('button');
    chip.type = 'button';
    chip.className = 'chip' + (pendingCategory === id ? ' is-active' : '');
    chip.textContent = categoryLabel(id);
    chip.addEventListener('click', () => {
      pendingCategory = id;
      formDirty = true;
      renderCategoryPickerChips();
      document.getElementById('lengthToggleWrap').classList.toggle('is-hidden', !(id === 'top' || id === 'bottom'));
      autoSaveAddItemDraft();
    });
    row.appendChild(chip);
  });
  document.getElementById('lengthToggleWrap').classList.toggle('is-hidden', !(pendingCategory === 'top' || pendingCategory === 'bottom'));
}
function renderLengthToggle() {
  document.querySelectorAll('#lengthToggle .segment-btn').forEach(b => {
    b.classList.toggle('is-active', pendingTags.includes(b.getAttribute('data-len')));
  });
}
function renderTagPickerChips() {
  const row = document.getElementById('tagPickerChips');
  row.innerHTML = '';
  const tags = Array.from(new Set(allTagsUsed().concat(pendingTags)));
  tags.forEach(t => {
    const chip = document.createElement('button');
    chip.type = 'button';
    chip.className = 'chip' + (pendingTags.includes(t) ? ' is-active' : '');
    chip.textContent = t;
    chip.addEventListener('click', () => {
      pendingTags = pendingTags.includes(t) ? pendingTags.filter(x => x !== t) : pendingTags.concat(t);
      formDirty = true;
      renderTagPickerChips();
      renderLengthToggle();
      autoSaveAddItemDraft();
    });
    row.appendChild(chip);
  });
}

function renderMaterialPickerChips() {
  const row = document.getElementById('materialPickerChips');
  if (!row) return;
  row.innerHTML = '';
  COMMON_MATERIALS.forEach(mat => {
    const chip = document.createElement('button');
    chip.type = 'button';
    chip.className = 'chip' + (pendingMaterial === mat ? ' is-active' : '');
    chip.textContent = mat;
    chip.addEventListener('click', () => {
      if (pendingMaterial === mat) {
        pendingMaterial = '';
        const customInput = document.getElementById('fieldMaterialCustom');
        if (customInput) customInput.value = '';
      } else {
        pendingMaterial = mat;
        const customInput = document.getElementById('fieldMaterialCustom');
        if (customInput) customInput.value = mat;
      }
      formDirty = true;
      renderMaterialPickerChips();
      autoSaveAddItemDraft();
    });
    row.appendChild(chip);
  });
}

function renderColorForm() {
  const chipsWrap = document.getElementById('colorPresetChips');
  if (!chipsWrap) return;
  chipsWrap.innerHTML = '';
  TEN_COLORS.filter(c => c.name !== '多色').forEach(c => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'color-swatch-chip' + (pendingColor.hex === c.hex || pendingColor.name === c.name ? ' is-active' : '');
    btn.setAttribute('data-color', c.name);
    btn.setAttribute('data-hex', c.hex);
    btn.title = c.name;
    btn.style.background = c.hex;
    btn.addEventListener('click', () => {
      if (pendingColor.hex === c.hex || pendingColor.name === c.name) {
        pendingColor = { hex: '', name: '', family: '' };
      } else {
        pendingColor = { hex: c.hex, name: c.name, family: c.name };
      }
      formDirty = true;
      syncColorFormUI();
      autoSaveAddItemDraft();
    });
    chipsWrap.appendChild(btn);
  });
  syncColorFormUI();
}

function syncColorFormUI() {
  const btnClear = document.getElementById('btnClearColor');
  if (btnClear) btnClear.hidden = !pendingColor.hex && !pendingColor.name;
  const nameInput = document.getElementById('fieldColorName');
  if (nameInput && document.activeElement !== nameInput) nameInput.value = pendingColor.name || '';
  const dot = document.getElementById('colorSelectedDot');
  if (dot) { dot.style.background = pendingColor.hex || ''; dot.classList.toggle('is-empty', !pendingColor.hex); }
  const pickerInput = document.getElementById('fieldColorPicker');
  if (pickerInput && /^#[0-9a-fA-F]{6}$/.test(pendingColor.hex || '')) pickerInput.value = pendingColor.hex;

  document.querySelectorAll('#colorPresetChips .color-swatch-chip').forEach(btn => {
    const name = btn.getAttribute('data-color');
    const hex = btn.getAttribute('data-hex');
    btn.classList.toggle('is-active', pendingColor.name === name || pendingColor.hex === hex);
  });
}

let outfitEditorSlot = 'top';
let outfitPointerDrag = null;
let outfitScaleSaveTimer = null;
const OUTFIT_EDITOR_SLOTS = ['hat', 'top', 'bottom', 'shoes'];
const OUTFIT_EDITOR_Y = { hat: 13, top: 35, bottom: 61, shoes: 86 };
const OUTFIT_EDITOR_WIDTH = { hat: 24, top: 30, bottom: 29, shoes: 25 };
function outfitEditorItem(slot) { return state.today[slot] ? findItem(state.today[slot]) : null; }
function outfitEditorPositionText(layout) {
  const x = Math.round(layout.x || 0), y = Math.round(layout.y || 0);
  if (!x && !y) return '中央';
  return `${x > 0 ? '+' : ''}${x}%、${y > 0 ? '+' : ''}${y}%`;
}
function updateOutfitEditorControls() {
  const layout = state.profile.outfitLayout[outfitEditorSlot] || OUTFIT_LAYOUT_DEFAULTS[outfitEditorSlot];
  const slider = document.getElementById('outfitScaleSlider');
  const value = document.getElementById('outfitScaleValue');
  const position = document.getElementById('outfitPositionValue');
  if (slider) slider.value = String(layout.scale);
  if (value) value.textContent = `${layout.scale}%`;
  if (position) position.textContent = outfitEditorPositionText(layout);
}
function applyOutfitEditorObjectStyle(el, slot) {
  const layout = state.profile.outfitLayout[slot] || OUTFIT_LAYOUT_DEFAULTS[slot];
  el.style.left = '50%';
  el.style.top = `${OUTFIT_EDITOR_Y[slot]}%`;
  el.style.width = `${OUTFIT_EDITOR_WIDTH[slot]}%`;
  el.style.transform = `translate(-50%, -50%) translate(${layout.x}%, ${layout.y}%) scale(${layout.scale / 100})`;
}
function selectOutfitEditorSlot(slot) {
  outfitEditorSlot = slot;
  renderOutfitEditor();
}
function attachOutfitEditorDrag(el, slot) {
  el.addEventListener('pointerdown', e => {
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    const stage = document.getElementById('outfitEditorStage');
    if (!stage) return;
    outfitEditorSlot = slot;
    const layout = state.profile.outfitLayout[slot];
    outfitPointerDrag = { slot, pointerId: e.pointerId, startX: e.clientX, startY: e.clientY, startXLayout: layout.x, startYLayout: layout.y, stage };
    el.setPointerCapture?.(e.pointerId);
    el.classList.add('is-dragging');
    e.preventDefault();
  });
  el.addEventListener('pointermove', e => {
    const drag = outfitPointerDrag;
    if (!drag || drag.pointerId !== e.pointerId) return;
    const layout = state.profile.outfitLayout[drag.slot];
    const dx = (e.clientX - drag.startX) / Math.max(1, drag.stage.clientWidth) * 100;
    const dy = (e.clientY - drag.startY) / Math.max(1, drag.stage.clientHeight) * 100;
    layout.x = Math.min(28, Math.max(-28, Math.round(drag.startXLayout + dx)));
    layout.y = Math.min(28, Math.max(-28, Math.round(drag.startYLayout + dy)));
    applyOutfitEditorObjectStyle(el, drag.slot);
    updateOutfitEditorControls();
    e.preventDefault();
  });
  const finish = e => {
    const drag = outfitPointerDrag;
    if (!drag || drag.pointerId !== e.pointerId) return;
    outfitPointerDrag = null;
    el.classList.remove('is-dragging');
    saveState();
    renderHome();
    updateOutfitEditorControls();
  };
  el.addEventListener('pointerup', finish);
  el.addEventListener('pointercancel', finish);
}
let studioActiveSlot = 'top';
let studioPointerDrag = null;
let outfitStudioInitialLayout = null;

function renderOutfitStudio() {
  const overlay = document.getElementById('pageOutfitStudio');
  if (!overlay || overlay.hidden) return;

  const current = state.profile.weather?.current;
  const isNight = current && current.is_day != null ? Number(current.is_day) === 0 : (new Date().getHours() >= 18 || new Date().getHours() < 6);
  overlay.classList.toggle('night-mode', isNight);

  document.querySelectorAll('#studioSlotTabs .outfit-editor-slot-tab').forEach(btn => {
    btn.classList.toggle('is-active', btn.dataset.studioTab === studioActiveSlot);
  });

  ['hat', 'top', 'bottom', 'shoes'].forEach(slot => {
    const slotBtn = document.querySelector(`.studio-figure-slot[data-studio-slot="${slot}"]`);
    const thumb = document.getElementById(`studioThumb${slot.charAt(0).toUpperCase() + slot.slice(1)}`);
    if (!slotBtn || !thumb) return;

    slotBtn.classList.toggle('is-selected', studioActiveSlot === slot);
    const layout = (state.profile.outfitLayout && state.profile.outfitLayout[slot]) || OUTFIT_LAYOUT_DEFAULTS[slot];
    const itemId = state.today[slot];
    const item = itemId ? findItem(itemId) : null;
    const ratio = HOME_SLOT_RATIOS[slot] || getCategoryAspectRatio(slot);
    const pos = (slot === 'top' || slot === 'hat') ? 'center bottom' : 'center top';

    if (item && item.image) {
      thumb.setAttribute('style', `background-image:url('${item.image}');background-repeat:no-repeat;background-position:${pos};background-size:contain;background-color:transparent;aspect-ratio:${ratio};`);
      thumb.innerHTML = '';
    } else if (item) {
      thumb.setAttribute('style', `aspect-ratio:${ratio};background-color:transparent;`);
      thumb.innerHTML = thumbInner(item);
    } else {
      thumb.setAttribute('style', `aspect-ratio:${ratio};background-color:transparent;`);
      thumb.innerHTML = FIGURE_ICONS[slot] || ICONS[slot] || '';
    }

    thumb.style.transform = `translate(${layout.x}%, ${layout.y}%) scale(${layout.scale / 100})`;
  });

  const activeLayout = (state.profile.outfitLayout && state.profile.outfitLayout[studioActiveSlot]) || OUTFIT_LAYOUT_DEFAULTS[studioActiveSlot];
  const slider = document.getElementById('studioScaleSlider');
  const valOut = document.getElementById('studioScaleValue');
  const label = document.getElementById('studioScaleLabel');
  if (slider) slider.value = String(activeLayout.scale);
  if (valOut) valOut.textContent = `${activeLayout.scale}%`;
  if (label) label.textContent = `${categoryLabel(studioActiveSlot)}大小`;

  const posXSlider = document.getElementById('studioPosXSlider');
  const posXVal = document.getElementById('studioPosXValue');
  const posYSlider = document.getElementById('studioPosYSlider');
  const posYVal = document.getElementById('studioPosYValue');
  if (posXSlider) posXSlider.value = String(activeLayout.x || 0);
  if (posXVal) posXVal.textContent = `${activeLayout.x || 0}%`;
  if (posYSlider) posYSlider.value = String(activeLayout.y || 0);
  if (posYVal) posYVal.textContent = `${activeLayout.y || 0}%`;
}

function openOutfitStudio() {
  outfitStudioInitialLayout = cloneState(state.profile.outfitLayout || OUTFIT_LAYOUT_DEFAULTS);
  studioActiveSlot = state.today.top ? 'top' : 'hat';
  const overlay = document.getElementById('pageOutfitStudio');
  if (!overlay) return;
  overlay.hidden = false;
  renderOutfitStudio();
}

function closeOutfitStudio() {
  const overlay = document.getElementById('pageOutfitStudio');
  if (overlay) overlay.hidden = true;
  outfitStudioInitialLayout = null;
  saveState({ action: '調整穿搭版面' });
  renderHome();
  toast('穿搭版面設定已儲存');
}
function cancelOutfitStudio() {
  const overlay = document.getElementById('pageOutfitStudio');
  if (overlay) overlay.hidden = true;
  if (outfitStudioInitialLayout) state.profile.outfitLayout = cloneState(outfitStudioInitialLayout);
  outfitStudioInitialLayout = null;
  saveState({ skipHistory: true });
  renderHome();
  toast('已取消本次版面調整');
}

function selectStudioSlot(slot) {
  studioActiveSlot = slot;
  renderOutfitStudio();
}

function wireOutfitStudioEvents() {
  document.getElementById('btnStudioDone')?.addEventListener('click', closeOutfitStudio);
  document.getElementById('btnStudioClose')?.addEventListener('click', cancelOutfitStudio);

  document.querySelectorAll('#studioSlotTabs .outfit-editor-slot-tab').forEach(btn => {
    btn.addEventListener('click', () => selectStudioSlot(btn.dataset.studioTab));
  });

  document.querySelectorAll('.studio-figure-slot').forEach(btn => {
    const slot = btn.dataset.studioSlot;
    btn.addEventListener('click', e => {
      if (btn.classList.contains('is-dragging')) return;
      selectStudioSlot(slot);
      e.stopPropagation();
    });

    btn.addEventListener('pointerdown', e => {
      if (e.pointerType === 'mouse' && e.button !== 0) return;
      selectStudioSlot(slot);
      const layout = state.profile.outfitLayout[slot] = state.profile.outfitLayout[slot] || { ...OUTFIT_LAYOUT_DEFAULTS[slot] };
      studioPointerDrag = {
        slot,
        pointerId: e.pointerId,
        startX: e.clientX,
        startY: e.clientY,
        startXLayout: layout.x,
        startYLayout: layout.y,
        el: btn
      };
      btn.setPointerCapture?.(e.pointerId);
      btn.classList.add('is-dragging');
      e.preventDefault();
    });

    btn.addEventListener('pointermove', e => {
      const drag = studioPointerDrag;
      if (!drag || drag.pointerId !== e.pointerId || drag.slot !== slot) return;
      const layout = state.profile.outfitLayout[slot];
      const dx = ((e.clientX - drag.startX) / 140) * 100;
      const dy = ((e.clientY - drag.startY) / 140) * 100;
      layout.x = Math.min(35, Math.max(-35, Math.round(drag.startXLayout + dx)));
      layout.y = Math.min(35, Math.max(-35, Math.round(drag.startYLayout + dy)));
      const thumb = document.getElementById(`studioThumb${slot.charAt(0).toUpperCase() + slot.slice(1)}`);
      if (thumb) {
        thumb.style.transform = `translate(${layout.x}%, ${layout.y}%) scale(${layout.scale / 100})`;
      }
      e.preventDefault();
    });

    const finishDrag = e => {
      const drag = studioPointerDrag;
      if (!drag || drag.pointerId !== e.pointerId) return;
      studioPointerDrag = null;
      btn.classList.remove('is-dragging');
      renderOutfitStudio();
    };
    btn.addEventListener('pointerup', finishDrag);
    btn.addEventListener('pointercancel', finishDrag);
  });

  document.getElementById('studioScaleSlider')?.addEventListener('input', e => {
    const layout = state.profile.outfitLayout[studioActiveSlot] = state.profile.outfitLayout[studioActiveSlot] || { ...OUTFIT_LAYOUT_DEFAULTS[studioActiveSlot] };
    layout.scale = Math.min(140, Math.max(70, Number(e.target.value) || 100));
    const valOut = document.getElementById('studioScaleValue');
    if (valOut) valOut.textContent = `${layout.scale}%`;
    const thumb = document.getElementById(`studioThumb${studioActiveSlot.charAt(0).toUpperCase() + studioActiveSlot.slice(1)}`);
    if (thumb) {
      thumb.style.transform = `translate(${layout.x}%, ${layout.y}%) scale(${layout.scale / 100})`;
    }
  });

  document.getElementById('studioPosXSlider')?.addEventListener('input', e => {
    const layout = state.profile.outfitLayout[studioActiveSlot] = state.profile.outfitLayout[studioActiveSlot] || { ...OUTFIT_LAYOUT_DEFAULTS[studioActiveSlot] };
    layout.x = Math.min(35, Math.max(-35, Number(e.target.value) || 0));
    const valOut = document.getElementById('studioPosXValue');
    if (valOut) valOut.textContent = `${layout.x}%`;
    const thumb = document.getElementById(`studioThumb${studioActiveSlot.charAt(0).toUpperCase() + studioActiveSlot.slice(1)}`);
    if (thumb) {
      thumb.style.transform = `translate(${layout.x}%, ${layout.y}%) scale(${layout.scale / 100})`;
    }
  });

  document.getElementById('studioPosYSlider')?.addEventListener('input', e => {
    const layout = state.profile.outfitLayout[studioActiveSlot] = state.profile.outfitLayout[studioActiveSlot] || { ...OUTFIT_LAYOUT_DEFAULTS[studioActiveSlot] };
    layout.y = Math.min(35, Math.max(-35, Number(e.target.value) || 0));
    const valOut = document.getElementById('studioPosYValue');
    if (valOut) valOut.textContent = `${layout.y}%`;
    const thumb = document.getElementById(`studioThumb${studioActiveSlot.charAt(0).toUpperCase() + studioActiveSlot.slice(1)}`);
    if (thumb) {
      thumb.style.transform = `translate(${layout.x}%, ${layout.y}%) scale(${layout.scale / 100})`;
    }
  });

  document.getElementById('btnStudioResetPos')?.addEventListener('click', () => {
    const layout = state.profile.outfitLayout[studioActiveSlot] = state.profile.outfitLayout[studioActiveSlot] || { ...OUTFIT_LAYOUT_DEFAULTS[studioActiveSlot] };
    layout.x = 0;
    layout.y = 0;
    renderOutfitStudio();
    toast(`已重設${categoryLabel(studioActiveSlot)}位置`);
  });

  document.getElementById('btnStudioResetScale')?.addEventListener('click', () => {
    const layout = state.profile.outfitLayout[studioActiveSlot] = state.profile.outfitLayout[studioActiveSlot] || { ...OUTFIT_LAYOUT_DEFAULTS[studioActiveSlot] };
    layout.scale = OUTFIT_LAYOUT_DEFAULTS[studioActiveSlot].scale;
    renderOutfitStudio();
    toast(`已重設${categoryLabel(studioActiveSlot)}大小`);
  });
}

function renderOutfitEditor() {
  openOutfitStudio();
}
function openOutfitEditor() {
  openOutfitStudio();
}

let editingInDetailDrawer = false;
function mountEditFormInDetailDrawer() {
  const detail = document.getElementById('itemDetailBody');
  const addSheet = document.getElementById('modal-add');
  const itemSheet = document.getElementById('modal-item');
  const head = addSheet?.querySelector('.modal-head');
  const form = document.getElementById('addItemForm');
  if (!detail || !itemSheet || !head || !form) return;
  detail.hidden = true;
  head.dataset.sharedEditHead = '1';
  form.dataset.sharedEditForm = '1';
  itemSheet.append(head, form);
  itemSheet.classList.add('is-editing-item');
  editingInDetailDrawer = true;
}
function unmountEditFormFromDetailDrawer() {
  if (!editingInDetailDrawer) return;
  const addSheet = document.getElementById('modal-add');
  const itemSheet = document.getElementById('modal-item');
  const detail = document.getElementById('itemDetailBody');
  const head = itemSheet?.querySelector('[data-shared-edit-head]');
  const form = itemSheet?.querySelector('[data-shared-edit-form]');
  if (addSheet && head) { delete head.dataset.sharedEditHead; addSheet.insertBefore(head, addSheet.firstChild?.nextSibling || null); }
  if (addSheet && form) { delete form.dataset.sharedEditForm; addSheet.appendChild(form); }
  if (detail) detail.hidden = false;
  itemSheet?.classList.remove('is-editing-item');
  editingInDetailDrawer = false;
}

function openAddModal(editId = null) {
  if (editId) clearNewItemId(editId);
  editingItemId = editId;
  pendingPhoto = null;
  pendingPhotoBack = null;
  pendingMaterial = '';
  document.getElementById('fieldMaterialCustom').value = '';
  pendingBrandName = '';
  pendingBrandIcon = null;
  pendingColor = { hex: '', name: '', family: '' };
  pendingCategory = 'top';
  pendingTags = [];
  formDirty = false;
  const form = document.getElementById('addItemForm');
  form.reset();
  document.getElementById('photoPreviewWrap').removeAttribute('style');
  document.getElementById('photoPreviewWrap').classList.remove('has-photo');
  document.getElementById('photoPreviewWrap').innerHTML = `<span data-icon="camera"></span><span>上傳照片（可一次選2張，第2張當背面）</span>`;
  const hintWrap = document.getElementById('photoBackHintWrap');
  if (hintWrap) hintWrap.hidden = true;
  document.getElementById('btnReadjustPhoto').classList.add('is-hidden');
  syncBrandForm('', null);
  renderEstablishedBrandChips();
  applyStaticIcons();

  const editExtra = document.getElementById('editExtraActions');
  const archiveRow = document.getElementById('archiveCheckboxRow');
  document.getElementById('fieldArchiveDirect').checked = false;

  const savedDraft = !editId && state.drafts && state.drafts.addItem;
  if (savedDraft) {
    pendingCategory = savedDraft.category || 'top';
    pendingTags = Array.isArray(savedDraft.tags) ? savedDraft.tags.slice() : [];
    pendingMaterial = savedDraft.material || '';
    document.getElementById('fieldMaterialCustom').value = pendingMaterial;
    document.getElementById('fieldName').value = savedDraft.name || '';
    document.getElementById('fieldPurchaseDate').value = savedDraft.purchaseDate || '';
    document.getElementById('fieldPrice').value = savedDraft.price ?? '';
    document.getElementById('fieldNotes').value = savedDraft.notes || '';
    document.getElementById('fieldWashThreshold').value = savedDraft.washThresholdOverride ?? '';
    document.getElementById('fieldArchiveDirect').checked = !!savedDraft.archiveDirect;
    pendingPhoto = savedDraft.image || null;
    pendingPhotoBack = savedDraft.imageBack || null;
    pendingColor = {
      hex: savedDraft.colorHex || '',
      name: savedDraft.color || '',
      family: savedDraft.colorFamily || (savedDraft.colorHex ? classifyColorFamily(savedDraft.colorHex) : '')
    };
    syncBrandForm(savedDraft.brand || '', savedDraft.brandIcon || null);
    setPhotoPreview(document.getElementById('photoPreviewWrap'), pendingPhoto, '上傳照片（可一次選2張，第2張當背面）');
    if (hintWrap) hintWrap.hidden = !pendingPhotoBack;
    document.getElementById('btnReadjustPhoto').classList.toggle('is-hidden', !pendingPhoto || !editId);
  }

  if (!editId && !pendingTags.some(t => LENGTH_TAGS.includes(t)) && ['top', 'bottom'].includes(pendingCategory)) {
    pendingTags.push('短');
  }

  if (editId) {
    const item = findItem(editId);
    pendingCategory = item.category;
    pendingTags = (item.tags || []).slice();
    pendingMaterial = item.material || '';
    document.getElementById('fieldMaterialCustom').value = pendingMaterial;
    pendingColor = {
      hex: item.colorHex || '',
      name: item.color || '',
      family: item.colorFamily || (item.colorHex ? classifyColorFamily(item.colorHex) : '')
    };
    pendingColor.nameManual = !!pendingColor.name && pendingColor.name !== pendingColor.family && !TEN_COLORS.some(c => c.name === pendingColor.name);
    syncBrandForm(item.brand || '', item.brandIcon || null);
    document.getElementById('addModalTitle').textContent = '編輯單品';
    document.getElementById('addFormSubmitBtn').textContent = '儲存修改';
    document.getElementById('fieldName').value = item.name || '';
    document.getElementById('fieldBrand').value = item.brand || '';
    document.getElementById('fieldPurchaseDate').value = item.purchaseDate || '';
    document.getElementById('fieldPrice').value = item.price ?? '';
    document.getElementById('fieldNotes').value = item.notes || '';
    document.getElementById('fieldWashThreshold').value = item.washThresholdOverride ?? '';
    if (item.image) {
      pendingPhoto = item.image;
      const wrap = document.getElementById('photoPreviewWrap');
      wrap.setAttribute('style', `background-image:url('${item.image}')`);
      wrap.classList.add('has-photo');
      wrap.innerHTML = '';
      document.getElementById('btnReadjustPhoto').classList.remove('is-hidden');
    }
    pendingPhotoBack = item.imageBack || null;
    if (hintWrap) hintWrap.hidden = !pendingPhotoBack;
    editExtra.classList.remove('is-hidden');
    archiveRow.classList.add('is-hidden');
  } else {
    document.getElementById('addModalTitle').textContent = '新增單品';
    document.getElementById('addFormSubmitBtn').textContent = '加入衣櫥';
    editExtra.classList.add('is-hidden');
    archiveRow.classList.remove('is-hidden');
  }
  renderCategoryPickerChips();
  renderLengthToggle();
  renderTagPickerChips();
  renderMaterialPickerChips();
  renderColorForm();
  syncPhotoTunerBtnVisibility();
  formDirty = false; // the population above doesn't count as a user edit
  const addSheet = document.getElementById('modal-add');
  if (addSheet) addSheet.scrollTop = 0;
  if (editId) {
    mountEditFormInDetailDrawer();
    const detailSheet = document.getElementById('modal-item');
    if (detailSheet) detailSheet.scrollTop = 0;
    openModal('modal-item');
  } else {
    openModal('modal-add');
    requestAnimationFrame(() => { if (addSheet) addSheet.scrollTop = 0; });
  }
}

/* ============================================================
   MODAL PLUMBING (incl. swipe-to-dismiss)
   ============================================================ */
let modalStack = [];
function pushModal(id, onReturn) {
  openModal(id, { onReturn });
}
function openModal(id, opts = {}) {
  const sheet = document.getElementById(id);
  if (!sheet) return;
  if (sheet._closeTimer) {
    clearTimeout(sheet._closeTimer);
    sheet._closeTimer = null;
  }
  const current = document.querySelector('.modal-sheet.is-active:not(.is-behind)') || document.querySelector('.modal-sheet.is-active');
  if (current && current.id !== id && !opts.fromStack) {
    persistTransientForms();
    const existingIdx = modalStack.findIndex(m => m.id === id);
    if (existingIdx !== -1) {
      modalStack = modalStack.slice(0, existingIdx);
    } else {
      modalStack.push({ id: current.id, returnTo: modalReturnTo, editingItemId, onReturn: opts.onReturn });
    }
    current.classList.add('is-behind');
  }
  document.querySelectorAll('.modal-sheet').forEach(s => {
    if (s.id !== id && !modalStack.some(m => m.id === s.id)) {
      if (s._closeTimer) { clearTimeout(s._closeTimer); s._closeTimer = null; }
      s.classList.remove('is-active', 'is-shown', 'is-behind', 'is-dragging');
      s.style.transform = '';
      s.style.transition = '';
      s.style.zIndex = '';
    }
  });
  const alreadyShown = sheet.classList.contains('is-active') && sheet.classList.contains('is-shown');
  sheet.scrollTop = 0;
  sheet.classList.remove('is-behind', 'is-dragging');
  sheet.style.zIndex = String(610 + modalStack.length * 10);
  const overlay = document.getElementById('modalOverlay');
  if (overlay) overlay.classList.add('is-open');
  if (alreadyShown) {
    sheet.style.transform = '';
    sheet.style.transition = '';
    return;
  }
  sheet.style.transform = '';
  sheet.style.transition = '';
  sheet.classList.add('is-active');
  void sheet.offsetHeight;
  requestAnimationFrame(() => {
    sheet.classList.add('is-shown');
    sheet.style.transform = '';
    sheet.scrollTop = 0;
  });
}
function syncModalOverlayState() {
  const hasOpenSheet = !!document.querySelector('.modal-sheet.is-active.is-shown');
  const overlay = document.getElementById('modalOverlay');
  if (!hasOpenSheet && overlay) {
    overlay.classList.remove('is-open');
  }
}
function forceCloseModal(options = {}) {
  backfillShowHiddenSlots = false;
  if (!options.skipPersist) persistTransientForms();
  const overlay = document.getElementById('modalOverlay');
  if (overlay) overlay.classList.remove('is-open');
  document.querySelectorAll('.modal-sheet').forEach(s => {
    if (s._closeTimer) { clearTimeout(s._closeTimer); s._closeTimer = null; }
    s.classList.remove('is-active', 'is-shown', 'is-behind', 'is-dragging');
    s.style.transform = '';
    s.style.transition = '';
    s.style.zIndex = '';
  });
  modalStack = [];
  backfillDraft = null;
  formDirty = false;
  wishlistDirty = false;
  wishlistEditSnapshot = null;
  unsavedContext = null;
  modalReturnTo = null;
}
function openUnsavedPrompt(context) {
  unsavedContext = context;
  const isWishlist = context === 'wishlist';
  document.querySelector('#modal-unsaved h2').textContent = isWishlist ? '要儲存這件想買單品嗎？' : '要儲存變更嗎？';
  document.querySelector('#modal-unsaved .section-intro').textContent = isWishlist ? '這件想買單品的內容還沒儲存。' : '這個單品的內容還沒儲存。';
  document.getElementById('btnUnsavedDiscard').textContent = '放棄';
  document.getElementById('btnUnsavedSave').textContent = isWishlist ? '儲存到想買清單' : '儲存';
  openModal('modal-unsaved');
}
function closeModal() {
  const activeBeforePersist = document.querySelector('.modal-sheet.is-active:not(.is-behind)') || document.querySelector('.modal-sheet.is-active');
  if ((activeBeforePersist?.id === 'modal-add' || (activeBeforePersist?.id === 'modal-item' && editingInDetailDrawer)) && formDirty) { openUnsavedPrompt('item'); return; }
  if (activeBeforePersist?.id === 'modal-wishlist' && wishlistDirty) { openUnsavedPrompt('wishlist'); return; }
  if (activeBeforePersist?.id === 'modal-filter') {
    if (filterContext === 'browser' && filterTarget) filterTarget.render();
    else refreshFilteredViews();
  }
  persistTransientForms();

  const activeSheet = document.querySelector('.modal-sheet.is-active:not(.is-behind)') || document.querySelector('.modal-sheet.is-active');
  if (!activeSheet) {
    forceCloseModal();
    return;
  }

  // 1. 若當前為子抽屜（modalStack 中有上一層父抽屜），優先平滑返回父抽屜，絕不關閉至主頁或重新觸發父抽屜開啟動畫
  if (modalStack.length > 0) {
    const prev = modalStack.pop();
    if (prev && prev.id && prev.id !== activeSheet.id) {
      const prevSheet = document.getElementById(prev.id);
      if (prevSheet) {
        if (prevSheet._closeTimer) {
          clearTimeout(prevSheet._closeTimer);
          prevSheet._closeTimer = null;
        }
        prevSheet.classList.remove('is-behind');
        prevSheet.classList.add('is-active', 'is-shown');
        prevSheet.style.transition = '';
        prevSheet.style.transform = '';
        prevSheet.style.zIndex = String(610 + modalStack.length * 10);
        modalReturnTo = prev.returnTo || null;
        if (prev.onReturn) {
          try { prev.onReturn(); } catch (e) { console.error(e); }
        }
      }
      activeSheet.style.transition = 'transform var(--dur-sheet-close) var(--ease-sheet)';
      activeSheet.classList.remove('is-shown');
      activeSheet.style.transform = 'translateY(100%)';
      if (activeSheet._closeTimer) clearTimeout(activeSheet._closeTimer);
      activeSheet._closeTimer = setTimeout(() => {
        activeSheet._closeTimer = null;
        activeSheet.classList.remove('is-active', 'is-dragging');
        activeSheet.style.zIndex = '';
        activeSheet.style.transform = '';
        activeSheet.style.transition = '';
        syncModalOverlayState();
      }, 260);
      syncModalOverlayState();
      return;
    }
  }

  // 2. 單品詳情抽屜：若處於原地編輯模式，切換回檢視模式
  if (activeSheet?.id === 'modal-item' && editingInDetailDrawer) {
    const returnId = editingItemId;
    unmountEditFormFromDetailDrawer();
    editingItemId = null;
    formDirty = false;
    if (returnId) renderItemDetail(returnId);
    return;
  }

  // 3. 在獨立新增頁面取消編輯單品時，退回該單品詳情
  if (activeSheet?.id === 'modal-add' && editingItemId) {
    const returnId = editingItemId;
    const detailReturnTo = modalReturnTo;
    editingItemId = null;
    forceCloseModal({ skipPersist: true });
    modalReturnTo = detailReturnTo;
    openItemDetail(returnId);
    return;
  }

  // 4. 補登紀錄挑選衣物時返回補登頁
  if (backfillDraft && activeSheet?.id === 'modal-tryon') {
    renderBackfillModal();
    activeSheet.classList.remove('is-shown');
    setTimeout(() => { activeSheet.classList.remove('is-active'); syncModalOverlayState(); }, 220);
    openModal('modal-backfill', { fromStack: true });
    return;
  }

  // 5. 單層返回目標
  if (modalReturnTo && activeSheet && activeSheet.id !== modalReturnTo) {
    const target = modalReturnTo;
    modalReturnTo = null;
    activeSheet.classList.remove('is-shown');
    setTimeout(() => { activeSheet.classList.remove('is-active'); syncModalOverlayState(); }, 220);
    if (target === 'modal-item' && editingItemId) {
      const returnId = editingItemId;
      editingItemId = null;
      openItemDetail(returnId);
    } else {
      openModal(target, { fromStack: true });
      if (target === 'modal-tryon' && tryonCurrentSlot) renderTryonGridFor(tryonCurrentSlot, tryonCurrentCategory);
      if (target === 'modal-rack-overview') openRackOverview();
      if (target === 'modal-laundry') renderLaundryOverview();
    }
    return;
  }

  forceCloseModal();
}
function openConfirm(title, body, actions) {
  if (typeof actions === 'function') {
    const cb = actions;
    actions = [
      { label: '取消', kind: 'secondary' },
      { label: '確定', kind: 'primary', onClick: cb }
    ];
  }
  if (!Array.isArray(actions)) actions = [];
  document.getElementById('confirmTitle').textContent = title;
  const bodyEl = document.getElementById('confirmBody');
  if (typeof body === 'string' && body.includes('<')) {
    bodyEl.innerHTML = body;
    bodyEl.classList.add('has-html');
    bodyEl.style.whiteSpace = 'normal';
  } else {
    bodyEl.textContent = body;
    bodyEl.classList.remove('has-html');
    bodyEl.style.whiteSpace = 'pre-line';
  }
  const wrap = document.getElementById('confirmActions');
  wrap.innerHTML = '';
  actions.forEach(a => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = a.kind === 'primary' ? 'btn-primary' : a.kind === 'danger' ? 'btn-secondary btn-danger' : 'btn-secondary';
    btn.style.flex = '1 1 auto';
    if (a.kind === 'primary') btn.style.marginTop = '0';
    btn.textContent = a.label;
    btn.addEventListener('click', () => {
      if (a.onClick) a.onClick();
      if (!a.keepOpen) {
        forceCloseModal();
        if (a.returnTo) window.setTimeout(() => {
          if (a.returnTo === 'modal-laundry') openLaundryModal();
          else openModal(a.returnTo);
        }, 380);
      }
    });
    wrap.appendChild(btn);
  });
  openModal('modal-confirm');
}
let uiLaundrySelectMode = false;
let uiLaundrySelectedIds = new Set();

function updateLaundrySelectUi() {
  const count = uiLaundrySelectedIds.size;
  const countEl = document.getElementById('laundrySelectCount');
  if (countEl) countEl.textContent = `已選 ${count} 件`;
  const btnAll = document.getElementById('btnLaundrySelectAll');
  if (btnAll) {
    const dirtyItems = state.items.filter(i => i.status === 'dirty' && !isPreCutoffDirtyToday(i));
    const pendingConsumables = getPendingLaundryConsumables();
    const allIds = [...dirtyItems.map(i => i.id), ...pendingConsumables.map(c => c.id)];
    const allSelected = allIds.length > 0 && allIds.every(id => uiLaundrySelectedIds.has(id));
    btnAll.textContent = allSelected ? '取消全選' : '全選';
  }
  const btnCustomWash = document.getElementById('btnLaundryCustomDateWash');
  if (btnCustomWash) {
    btnCustomWash.disabled = count === 0;
    btnCustomWash.textContent = count > 0 ? `指定日期洗衣 (${count})` : '指定日期洗衣';
  }
}

function setLaundrySelectMode(on) {
  uiLaundrySelectMode = on;
  uiLaundrySelectedIds.clear();
  const btn = document.getElementById('btnLaundrySelectMode');
  if (btn) {
    btn.classList.toggle('is-active', on);
    btn.textContent = on ? '取消' : '選取';
  }
  const barTop = document.getElementById('laundrySelectBarTop');
  if (barTop) barTop.classList.toggle('is-hidden', !on);
  const stdActions = document.getElementById('laundryStandardActions');
  if (stdActions) stdActions.classList.toggle('is-hidden', on);
  const selActions = document.getElementById('laundrySelectActions');
  if (selActions) selActions.classList.toggle('is-hidden', !on);

  updateLaundrySelectUi();
  renderLaundryOverview();
}

function toggleLaundryItemSelection(id, cardEl) {
  if (uiLaundrySelectedIds.has(id)) uiLaundrySelectedIds.delete(id);
  else uiLaundrySelectedIds.add(id);
  const isSelected = uiLaundrySelectedIds.has(id);
  const el = cardEl || document.querySelector(`#laundryOverviewGrid .item-card[data-id="${id}"]`) || document.querySelector(`#laundryPinnedConsumables [data-id="${id}"]`);
  if (el) {
    el.classList.toggle('is-selected', isSelected);
  }
  updateLaundrySelectUi();
}

function renderLaundryOverview() {
  const grid = document.getElementById('laundryOverviewGrid');
  const empty = document.getElementById('laundryOverviewEmpty');
  const pinnedWrap = document.getElementById('laundryPinnedConsumables');
  if (!grid || !empty) return;
  const items = state.items.filter(i => i.status === 'dirty' && !isPreCutoffDirtyToday(i));
  const pendingConsumables = getPendingLaundryConsumables();
  grid.innerHTML = '';
  empty.hidden = items.length !== 0 || pendingConsumables.length !== 0;

  if (pinnedWrap) {
    pinnedWrap.innerHTML = '';
    if (pendingConsumables.length > 0) {
      pinnedWrap.hidden = false;
      pendingConsumables.forEach(c => {
        const card = document.createElement('div');
        const isSelected = uiLaundrySelectedIds.has(c.id);
        card.className = 'laundry-pinned-consumable-card' + (uiLaundrySelectMode ? ' is-selectable' : '') + (isSelected ? ' is-selected' : '');
        card.dataset.id = c.id;
        const cImg = consumableImage(c);
        const thumbHtml = cImg ? `<img src="${cImg}" alt="" style="width:38px;height:38px;object-fit:cover;border-radius:10px;">` : `<span style="width:38px;height:38px;border-radius:10px;background:var(--subtle-bg,#f1f5f9);display:flex;align-items:center;justify-content:center;">${ICONS[c.icon] || ''}</span>`;
        const subText = isTowelId(c.id) ? `浴巾已使用 ${daysUsed(c)} 天・等待清洗中` : `${escapeHtml(c.name)}・等待清洗中`;
        const checkHtml = uiLaundrySelectMode ? `<span class="item-card-check"></span>` : '';
        card.innerHTML = `${thumbHtml}<div style="flex:1"><div style="font-weight:600;font-size:14px;color:var(--text-main,#0f172a);">${escapeHtml(c.name)}</div><div style="font-size:12px;color:var(--text-muted,#64748b);">${subText}</div></div>${checkHtml}`;
        card.addEventListener('click', () => {
          if (uiLaundrySelectMode) {
            toggleLaundryItemSelection(c.id, card);
          } else {
            modalReturnTo = 'modal-laundry';
            openConsumableDetail(c.id);
          }
        });
        pinnedWrap.appendChild(card);
      });
      const divider = document.createElement('hr');
      divider.style.cssText = 'margin:12px 16px 14px;border:none;border-top:1px solid var(--color-line,#e2e8f0);';
      pinnedWrap.appendChild(divider);
    } else {
      pinnedWrap.hidden = true;
    }
  }

  const consumableGrid = document.getElementById('laundryConsumableGrid');
  if (consumableGrid) consumableGrid.innerHTML = '';

  items.forEach(item => {
    const card = buildItemCard(item, {
      laundryMode: true,
      isLaundrySelectMode: uiLaundrySelectMode,
      returnTo: 'modal-laundry'
    });
    if (uiLaundrySelectMode) {
      card.classList.add('is-selectable');
      if (uiLaundrySelectedIds.has(item.id)) card.classList.add('is-selected');
    }
    grid.appendChild(card);
  });
}

function openLaundrySelectedDateChooser() {
  const selectedItems = [];
  const selectedConsumables = [];
  uiLaundrySelectedIds.forEach(id => {
    const item = findItem(id);
    if (item) {
      selectedItems.push(item);
    } else {
      const c = (state.consumables || []).find(x => x.id === id);
      if (c) selectedConsumables.push(c);
    }
  });
  const totalCount = selectedItems.length + selectedConsumables.length;
  if (!totalCount) {
    toast('請先在洗衣籃勾選要清洗的單品');
    return;
  }
  const defaultDate = addDays(todayStr(), -1);

  const itemPreviews = selectedItems.map(item => `
    <div style="display:flex;align-items:center;gap:10px;padding:6px 8px;border-radius:10px;background:var(--color-surface-2);margin-bottom:6px;">
      <span style="width:36px;height:36px;flex:0 0 36px;border-radius:8px;overflow:hidden;background:var(--color-surface);display:flex;align-items:center;justify-content:center;">
        ${item.image ? `<img src="${item.image}" style="width:100%;height:100%;object-fit:cover;">` : categoryIcon(item.category)}
      </span>
      <div style="min-width:0;flex:1;text-align:left;">
        <div style="font-size:13px;font-weight:700;color:var(--color-ink);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${escapeHtml(item.name)}</div>
        <div style="font-size:11px;color:var(--color-ink-muted);">${categoryLabel(item.category)}${item.brand ? '・' + escapeHtml(item.brand) : ''}</div>
      </div>
    </div>
  `).join('');

  const consumablePreviews = selectedConsumables.map(c => {
    const cImg = consumableImage(c);
    const thumbHtml = cImg
      ? `<img src="${cImg}" style="width:100%;height:100%;object-fit:cover;">`
      : (ICONS[c.icon] || '');
    const label = isTowelId(c.id) ? '浴巾' : '生活耗材';
    return `
      <div style="display:flex;align-items:center;gap:10px;padding:6px 8px;border-radius:10px;background:var(--color-surface-2);margin-bottom:6px;">
        <span style="width:36px;height:36px;flex:0 0 36px;border-radius:8px;overflow:hidden;background:var(--color-surface);display:flex;align-items:center;justify-content:center;">
          ${thumbHtml}
        </span>
        <div style="min-width:0;flex:1;text-align:left;">
          <div style="font-size:13px;font-weight:700;color:var(--color-ink);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${escapeHtml(c.name)}</div>
          <div style="font-size:11px;color:var(--color-ink-muted);">${label}・等待清洗中</div>
        </div>
      </div>
    `;
  }).join('');

  const previewHtml = itemPreviews + consumablePreviews;

  openConfirm(
    '指定日期洗衣',
    `<p style="margin-bottom:8px;font-size:13px;color:var(--color-ink-soft);line-height:1.4;">已選取 <b>${totalCount} 件</b> 單品，請選擇實際清洗的日期：</p><div style="display:flex;gap:6px;margin-bottom:8px;flex-wrap:wrap;" id="laundryQuickDates"><button type="button" class="chip" data-days="0">今天</button><button type="button" class="chip is-active" data-days="1">昨天</button><button type="button" class="chip" data-days="2">前天</button><button type="button" class="chip" data-days="3">大前天 (${Number(addDays(todayStr(), -3).slice(8))}號)</button><button type="button" class="chip" data-days="custom" id="btnLaundryCustomDateChip">自訂日期</button></div><div id="laundryCustomDateWrap" style="margin-bottom:8px;"><input type="date" id="laundryCustomDateInput" max="${todayStr()}" value="${defaultDate}" style="width:100%;box-sizing:border-box;padding:8px 12px;font-size:14px;border:1px solid var(--color-border);border-radius:10px;background:var(--color-surface-2);color:var(--color-ink);"></div><div style="font-size:12px;font-weight:700;color:var(--color-ink);margin-bottom:6px;">確認清洗單品清單：</div><div id="laundrySelectedItemsScroll" style="max-height:160px;overflow-y:auto;-webkit-overflow-scrolling:touch;touch-action:pan-y;overscroll-behavior:contain;margin-bottom:8px;border:1px solid var(--color-line);border-radius:12px;padding:8px;">${previewHtml}</div><p style="font-size:11px;color:var(--color-ink-soft);margin:0;">未選取的其他衣物將繼續保留在洗衣籃中。</p>`,
    [
      { label: '取消', kind: 'secondary', returnTo: 'modal-laundry' },
      { label: '確認洗好', kind: 'primary', onClick: () => {
        const input = document.getElementById('laundryCustomDateInput');
        const chosenDate = input?.value || defaultDate;
        selectedItems.forEach(item => recordItemWash(item, chosenDate));
        selectedConsumables.forEach(c => completeConsumableLaundry(c, chosenDate));
        recordLaundryEvent(chosenDate, {
          boostedItemIds: selectedItems.filter(i => i.extraWash).map(i => i.id),
          consumableIds: selectedConsumables.map(c => c.id)
        });
        if (!state.laundry.lastWashDate || chosenDate >= state.laundry.lastWashDate) {
          state.laundry.lastWashDate = chosenDate;
        }
        state.laundry.snoozedUntil = null;
        syncLatestLaundryDate();
        saveState();
        renderAll();
        syncLaundryDiaryTag(chosenDate, true).then(ok => {
          if (ok) toast(`Notion 已同步 ${formatDayWithWeekday(chosenDate)} 洗衣標籤`);
        });
        setLaundrySelectMode(false);
        toast(`已將 ${totalCount} 件單品記錄於 ${formatDayWithWeekday(chosenDate)} 洗好`);
        const remainingDirty = state.items.filter(i => i.status === 'dirty' && !isPreCutoffDirtyToday(i)).length;
        const remainingConsumables = getPendingLaundryConsumables().length;
        if (remainingDirty === 0 && remainingConsumables === 0) {
          closeModal();
        } else {
          openLaundryModal();
        }
      }}
    ]
  );
  setTimeout(() => {
    const scrollBox = document.getElementById('laundrySelectedItemsScroll');
    if (scrollBox) {
      scrollBox.addEventListener('touchstart', e => e.stopPropagation(), { passive: true });
      scrollBox.addEventListener('touchmove', e => e.stopPropagation(), { passive: true });
    }
    const chips = document.querySelectorAll('#laundryQuickDates .chip');
    const input = document.getElementById('laundryCustomDateInput');
    const customChip = document.getElementById('btnLaundryCustomDateChip');
    chips.forEach(chip => {
      chip.addEventListener('click', () => {
        chips.forEach(c => c.classList.remove('is-active'));
        chip.classList.add('is-active');
        if (chip.dataset.days === 'custom') {
          if (input) {
            input.focus();
            if (typeof input.showPicker === 'function') {
              try { input.showPicker(); } catch (_) {}
            }
          }
        } else {
          const days = Number(chip.dataset.days);
          const d = addDays(todayStr(), -days);
          if (input) input.value = d;
        }
      });
    });
    if (input) {
      input.addEventListener('change', () => {
        let matched = false;
        chips.forEach(c => {
          if (c.dataset.days === 'custom') return;
          const days = Number(c.dataset.days);
          const isMatch = addDays(todayStr(), -days) === input.value;
          c.classList.toggle('is-active', isMatch);
          if (isMatch) matched = true;
        });
        if (customChip) {
          customChip.classList.toggle('is-active', !matched);
        }
      });
    }
  }, 60);
}

function openLaundryDateChooser() {
  const defaultDate = addDays(todayStr(), -3); // e.g. 24 號!
  openConfirm(
    '調整洗衣日期',
    `<p style="margin-bottom:10px;font-size:13px;color:var(--color-ink-soft);line-height:1.4;">長按自訂洗衣完成日。請選擇這批衣物實際清洗的日期：</p>
     <div style="display:flex;gap:6px;margin-bottom:12px;flex-wrap:wrap;" id="confirmQuickDates">
       <button type="button" class="chip" data-days="0">今天</button>
       <button type="button" class="chip" data-days="1">昨天</button>
       <button type="button" class="chip" data-days="2">前天</button>
       <button type="button" class="chip is-active" data-days="3">大前天 (${Number(defaultDate.slice(8))}號)</button>
       <button type="button" class="chip" data-days="custom" id="btnConfirmCustomDateChip">自訂日期</button>
     </div>
     <div style="margin-top:4px;">
       <label style="display:block;font-size:11.5px;color:var(--color-ink-muted);margin-bottom:5px;">清洗日期：</label>
       <input type="date" id="customWashDateInput" max="${todayStr()}" value="${defaultDate}" style="width:100%;box-sizing:border-box;padding:9px 12px;font-size:14px;border:1px solid var(--color-border);border-radius:10px;background:var(--color-surface-2);color:var(--color-ink);">
     </div>`,
    [
      { label: '先不要', kind: 'secondary', returnTo: 'modal-laundry' },
      { label: '確認以此日期洗好', kind: 'primary', onClick: () => {
        const input = document.getElementById('customWashDateInput');
        const chosen = input?.value || defaultDate;
        completeLaundryDone(chosen);
      }}
    ]
  );
  setTimeout(() => {
    const chips = document.querySelectorAll('#confirmQuickDates .chip');
    const input = document.getElementById('customWashDateInput');
    const customChip = document.getElementById('btnConfirmCustomDateChip');
    chips.forEach(chip => {
      chip.addEventListener('click', () => {
        chips.forEach(c => c.classList.remove('is-active'));
        chip.classList.add('is-active');
        if (chip.dataset.days === 'custom') {
          if (input) {
            input.focus();
            if (typeof input.showPicker === 'function') {
              try { input.showPicker(); } catch (_) {}
            }
          }
        } else {
          const days = Number(chip.dataset.days);
          const d = addDays(todayStr(), -days);
          if (input) input.value = d;
        }
      });
    });
    if (input) {
      input.addEventListener('change', () => {
        let matched = false;
        chips.forEach(c => {
          if (c.dataset.days === 'custom') return;
          const days = Number(c.dataset.days);
          const isMatch = addDays(todayStr(), -days) === input.value;
          c.classList.toggle('is-active', isMatch);
          if (isMatch) matched = true;
        });
        if (customChip) {
          customChip.classList.toggle('is-active', !matched);
        }
      });
    }
  }, 60);
}

function wireLongPressLaundryDone() {
  const btn = document.getElementById('btnLaundryDone');
  if (!btn || btn._wiredLongPress) return;
  btn._wiredLongPress = true;

  let timer = null;
  let isLongPress = false;
  let startX = 0, startY = 0;

  function cancelTimer() {
    if (timer) {
      clearTimeout(timer);
      timer = null;
    }
    btn.classList.remove('is-pressing');
  }

  function triggerLongPress() {
    isLongPress = true;
    cancelTimer();
    if (navigator.vibrate) {
      try { navigator.vibrate(40); } catch (_) {}
    }
    openLaundryDateChooser();
  }

  btn.addEventListener('touchstart', e => {
    isLongPress = false;
    startX = e.touches[0].clientX;
    startY = e.touches[0].clientY;
    btn.classList.add('is-pressing');
    timer = setTimeout(triggerLongPress, 450);
  }, { passive: true });

  btn.addEventListener('touchmove', e => {
    if (!timer) return;
    const dx = Math.abs(e.touches[0].clientX - startX);
    const dy = Math.abs(e.touches[0].clientY - startY);
    if (dx > 10 || dy > 10) {
      cancelTimer();
    }
  }, { passive: true });

  btn.addEventListener('touchend', e => {
    if (isLongPress) {
      e.preventDefault();
      e.stopPropagation();
    }
    cancelTimer();
  });

  btn.addEventListener('touchcancel', cancelTimer);

  btn.addEventListener('mousedown', e => {
    if (e.button !== 0) return;
    isLongPress = false;
    btn.classList.add('is-pressing');
    timer = setTimeout(triggerLongPress, 500);
  });

  btn.addEventListener('mouseup', () => {
    cancelTimer();
  });

  btn.addEventListener('mouseleave', cancelTimer);

  btn.addEventListener('click', e => {
    if (isLongPress) {
      e.preventDefault();
      e.stopPropagation();
      isLongPress = false;
      return;
    }
    if (markLaundryDone()) closeModal();
  });
}

function openLaundryModal() {
  setLaundrySelectMode(false);
  const grid = document.getElementById('laundryOverviewGrid');
  if (grid) grid.innerHTML = '';
  renderLaundryOverview();
  const last = state.laundry.lastWashDate;
  const daysSince = Math.max(0, daysBetween(last, todayStr()));
  const next = nextWashDate();
  const postponeBase = next > todayStr() ? next : todayStr();
  const postponeDate = addDays(postponeBase, 1);
  const postponeDay = new Date(postponeDate + 'T00:00:00').getDay();
  const postponeButton = document.getElementById('btnLaundryPostpone');
  if (postponeButton) postponeButton.textContent = `延後一天洗（禮拜${['日','一','二','三','四','五','六'][postponeDay]}）`;
  const isDue = isLaundryDueToday();
  const washedToday = last === todayStr();
  
  let nextStatHtml = '';
  if (washedToday) {
    nextStatHtml = `
      <div class="detail-stat detail-stat-success" style="background:var(--color-sage-tint, #ecfdf5);border:1.5px solid var(--color-sage, #10b981);">
        <b style="color:var(--color-sage, #059669);display:inline-flex;align-items:center;justify-content:center;gap:4px;">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" style="width:16px;height:16px;"><path d="M20 6 9 17l-5-5"/></svg>
          已洗好
        </b>
        <span style="color:var(--color-sage, #059669);font-weight:600;">今日已洗好</span>
      </div>`;
  } else if (isDue) {
    const displayDueDate = next < todayStr() ? todayStr() : next;
    nextStatHtml = `
      <div class="detail-stat detail-stat-due" style="background:var(--color-coral-tint, #fef2f2);border:1.5px solid var(--color-coral, #ef4444);box-shadow:0 0 0 1px rgba(239,68,68,0.2);">
        <b style="color:var(--color-coral, #dc2626);">${fmtDate(displayDueDate)}</b>
        <span style="color:var(--color-coral, #dc2626);font-weight:700;">今晚該洗了</span>
      </div>`;
  } else {
    nextStatHtml = `<div class="detail-stat"><b>${fmtDate(next)}</b><span>下次預計洗衣</span></div>`;
  }

  document.getElementById('laundryStats').innerHTML = `
    <div class="detail-stat"><b>${daysSince}</b><span>距上次洗衣天數</span></div>
    ${nextStatHtml}
    <div class="detail-stat"><b>${state.laundry.cycleDays}</b><span>洗衣週期(天)</span></div>
  `;
  openModal('modal-laundry');
}

function openLaundryHistory() {
  const container = document.getElementById('laundryHistoryContent');
  if (!container) return;
  const history = state.laundry?.history || [];

  if (!history.length) {
    container.innerHTML = `<p class="empty-hint" style="margin-top:24px;text-align:center;">目前尚無歷史洗衣紀錄<br><span style="font-size:12px;opacity:0.7;">點選「洗好了」完成洗衣後，將在此完整累積洗衣履歷。</span></p>`;
    openModal('modal-laundry-history');
    return;
  }
  
  const sorted = [...history].sort((a, b) => {
    const da = typeof a === 'string' ? a : a?.date || '';
    const db = typeof b === 'string' ? b : b?.date || '';
    return db.localeCompare(da);
  });

  const html = sorted.map(entry => {
    const dateStr = typeof entry === 'string' ? entry : entry.date;
    const daysAgo = daysBetween(dateStr, todayStr());
    const agoText = daysAgo === 0 ? '今天' : daysAgo === 1 ? '昨天' : `${daysAgo} 天前`;
    
    const washedItems = state.items.filter(item => 
      Array.isArray(item.washHistory) && item.washHistory.some(w => w.date === dateStr)
    );
    const boostedIds = new Set(
      typeof entry === 'object' && Array.isArray(entry.extraWashItemIds) ? entry.extraWashItemIds : []
    );

    const washedConsumables = state.consumables.filter(c =>
      Array.isArray(c.history) && c.history.some(h => (h.washedDate || h.date) === dateStr)
    );

    let badgesHtml = '';
    if (washedItems.length) badgesHtml += `<span class="lhe-badge"><span data-icon="wardrobe"></span>衣物 ${washedItems.length} 件</span>`;
    if (boostedIds.size) badgesHtml += `<span class="lhe-badge lhe-badge-boost"><span data-icon="zap"></span>加強清洗 ${boostedIds.size} 件</span>`;
    if (washedConsumables.length) badgesHtml += `<span class="lhe-badge"><span data-icon="sparkles"></span>耗材 ${washedConsumables.length} 件</span>`;

    let itemsHtml = '';
    if (washedItems.length) {
      itemsHtml = `<div class="lhe-items-preview">${washedItems.slice(0, 10).map(item => {
        const bg = item.image ? `background-image:url('${item.image}')` : '';
        const title = item.name + (boostedIds.has(item.id) ? ' (加強清洗)' : '');
        return `<span class="lhe-thumb" style="${bg}" title="${escapeHtml(title)}">${item.image ? '' : categoryIcon(item.category)}</span>`;
      }).join('')}${washedItems.length > 10 ? `<span class="lhe-thumb" style="font-size:11px;font-weight:700;color:var(--color-ink-soft);">+${washedItems.length - 10}</span>` : ''}</div>`;
    }

    return `
      <div class="laundry-history-entry">
        <div class="lhe-head">
          <span class="lhe-date">${formatDayWithWeekday(dateStr)}</span>
          <div class="lhe-head-actions">
            <span class="lhe-ago">${agoText}</span>
            <button type="button" class="lhe-delete-btn" data-delete-laundry-date="${dateStr}" title="刪除此筆紀錄" aria-label="刪除此筆紀錄">
              <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg>
            </button>
          </div>
        </div>
        <div class="lhe-badges">${badgesHtml}</div>
        ${itemsHtml}
      </div>
    `;
  }).join('');

  container.innerHTML = html;

  container.querySelectorAll('[data-delete-laundry-date]').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const d = btn.dataset.deleteLaundryDate;
      openConfirm('刪除洗衣紀錄', `確定要刪除 ${formatDayWithWeekday(d)} 的洗衣紀錄嗎？`, [
        { label: '取消', kind: 'secondary', returnTo: 'modal-laundry-history' },
        { label: '確定刪除', kind: 'danger', onClick: () => {
          state.laundry.history = (state.laundry.history || []).filter(entry => (typeof entry === 'string' ? entry : entry?.date) !== d);
          syncLatestLaundryDate();
          saveState();
          renderAll();
          openLaundryHistory();
          toast(`已刪除 ${d} 洗衣紀錄`);
        }}
      ]);
    });
  });

  openModal('modal-laundry-history');
}

/* ---------------------------- Number-grid picker (settings) ---------------------------- */
function openNumberGridPicker(btn) {
  modalReturnTo = 'modal-settings';
  const current = btn.dataset.value === 'none' ? 'none' : (Number(btn.textContent) || 1);
  const isTowel = btn.dataset.cat === 'towel';
  document.getElementById('numberGridTitle').textContent = isTowel ? '選擇天數' : '選擇次數';
  const grid = document.getElementById('numberGrid');
  grid.innerHTML = '';
  const caption = document.getElementById('numberGridCaption');
  for (let n = 1; n <= 9; n++) {
    const cell = document.createElement('button');
    cell.type = 'button';
    const isNoneCell = n === 9;
    cell.textContent = isNoneCell ? '無' : String(n);
    if ((isNoneCell && current === 'none') || (!isNoneCell && n === current)) cell.classList.add('is-active');
    cell.addEventListener('click', () => {
      if (isNoneCell) {
        btn.textContent = '無';
        btn.dataset.value = 'none';
      } else {
        btn.textContent = String(n);
        btn.dataset.value = String(n);
      }
      grid.querySelectorAll('button').forEach(b => b.classList.remove('is-active'));
      cell.classList.add('is-active');
      caption.classList.toggle('is-hidden', !(!isNoneCell && n > 5 && !isTowel));
      saveSettingsDraft();
      closeModal(); // returns to modal-settings via modalReturnTo, doesn't abandon the form
    });
    grid.appendChild(cell);
  }
  caption.classList.toggle('is-hidden', !(current !== 'none' && current > 5 && !isTowel));
  openModal('modal-number-grid');
}

/* ---------------------------- Calendar swipe ---------------------------- */
let isCalAnimating = false;
function animateCalendarMonthChange(direction, onComplete) {
  if (isCalAnimating) return;
  const track = document.getElementById('calTrack');
  if (!track) {
    if (direction === 'next') {
      uiCalMonth.m++;
      if (uiCalMonth.m > 11) { uiCalMonth.m = 0; uiCalMonth.y++; }
    } else {
      uiCalMonth.m--;
      if (uiCalMonth.m < 0) { uiCalMonth.m = 11; uiCalMonth.y--; }
    }
    renderHistory();
    if (onComplete) onComplete();
    return;
  }
  isCalAnimating = true;
  const targetMonth = getAdjacentMonth(uiCalMonth.y, uiCalMonth.m, direction === 'next' ? 1 : -1);
  warmCalendarMonthImages(targetMonth.y, targetMonth.m, 'high');
  track.style.transition = 'transform 0.093s cubic-bezier(0.2, 0.7, 0.2, 1)';
  const targetX = direction === 'next' ? '-66.666667%' : '0%';
  track.style.transform = `translateX(${targetX})`;
  setTimeout(() => {
    if (direction === 'next') {
      uiCalMonth.m++;
      if (uiCalMonth.m > 11) { uiCalMonth.m = 0; uiCalMonth.y++; }
    } else {
      uiCalMonth.m--;
      if (uiCalMonth.m < 0) { uiCalMonth.m = 11; uiCalMonth.y--; }
    }
    track.style.transition = 'none';
    track.style.transform = 'translateX(-33.333333%)';
    renderHistory();
    isCalAnimating = false;
    if (onComplete) onComplete();
  }, 100);
}

function wireCalendarSwipe() {
  const area = document.getElementById('calSwipeArea');
  const track = document.getElementById('calTrack');
  if (!area || !track) return;
  let startX = 0, startY = 0, currentX = 0, dragging = false, horizontal = false;

  area.addEventListener('touchstart', e => {
    if (isCalAnimating) return;
    startX = e.touches[0].clientX;
    startY = e.touches[0].clientY;
    currentX = startX;
    dragging = true;
    horizontal = false;
    track.style.transition = 'none';
  }, { passive: true });

  area.addEventListener('touchmove', e => {
    if (!dragging || isCalAnimating) return;
    currentX = e.touches[0].clientX;
    const dx = currentX - startX;
    const dy = e.touches[0].clientY - startY;
    if (!horizontal && Math.abs(dx) > Math.abs(dy) && Math.abs(dx) > 8) {
      horizontal = true;
    }
    if (horizontal) {
      track.style.transform = `translateX(calc(-33.333333% + ${dx}px))`;
    }
  }, { passive: true });

  area.addEventListener('touchend', e => {
    if (!dragging || isCalAnimating) return;
    dragging = false;
    if (horizontal) {
      const dx = currentX - startX;
      const threshold = Math.max(24, area.clientWidth * 0.20);
      if (Math.abs(dx) > threshold) {
        animateCalendarMonthChange(dx < 0 ? 'next' : 'prev');
      } else {
        track.style.transition = 'transform 0.2s ease-out';
        track.style.transform = 'translateX(-33.333333%)';
        setTimeout(() => {
          track.style.transition = '';
        }, 210);
      }
    }
    horizontal = false;
  });
}

function enableSwipeToClose(sheet) {
  let startY = 0, currentY = 0, dragging = false;
  const threshold = 85;

  sheet.addEventListener('touchstart', e => {
    if (sheet.scrollTop > 1) return;
    let el = e.target;
    while (el && el !== sheet) {
      if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA' || el.tagName === 'SELECT' || el.dataset?.preventSwipeClose) return;
      const cs = window.getComputedStyle(el);
      const overflowY = cs.overflowY;
      if ((overflowY === 'auto' || overflowY === 'scroll') && el.scrollHeight > el.clientHeight) {
        return;
      }
      const overflowX = cs.overflowX;
      if ((overflowX === 'auto' || overflowX === 'scroll') && el.scrollWidth > el.clientWidth) {
        return;
      }
      el = el.parentElement;
    }
    dragging = true;
    startY = e.touches[0].clientY;
    currentY = startY;
    sheet.classList.add('is-dragging');
    sheet.style.transition = 'none';
  }, { passive: true });

  sheet.addEventListener('touchmove', e => {
    if (!dragging) return;
    currentY = e.touches[0].clientY;
    const dy = currentY - startY;
    const overlay = document.getElementById('modalOverlay');
    if (dy > 0 && sheet.scrollTop <= 0) {
      if (e.cancelable) e.preventDefault();
      sheet.style.transform = `translateY(${dy}px)`;
      // 只有在當前抽屜為最底層（無上層抽屜堆疊）時，才淡化 overlay 背景暗度（抽屜本體不變透明）
      if (overlay && modalStack.length === 0) {
        const sheetH = sheet.offsetHeight || 500;
        const progress = Math.min(1, dy / sheetH);
        overlay.style.transition = 'none';
        overlay.style.opacity = '1';
        overlay.style.setProperty('--backdrop-alpha', String(0.45 * Math.max(0, 1 - progress * 0.85)));
      }
    } else if (dy <= 0) {
      sheet.style.transform = 'translateY(0)';
      if (overlay && modalStack.length === 0) {
        overlay.style.transition = 'none';
        overlay.style.opacity = '1';
        overlay.style.removeProperty('--backdrop-alpha');
      }
    }
  }, { passive: false });

  const endDrag = () => {
    if (!dragging) return;
    dragging = false;
    sheet.classList.remove('is-dragging');
    const dy = currentY - startY;
    const overlay = document.getElementById('modalOverlay');
    if (dy > threshold) {
      if ((sheet.id === 'modal-add' || (sheet.id === 'modal-item' && editingInDetailDrawer)) && formDirty) {
        // 未儲存變更：手勢下滑不直接關閉，彈回原位並立刻彈出確認儲存提示
        sheet.style.transition = 'transform 0.22s cubic-bezier(0.25, 1, 0.5, 1)';
        sheet.style.transform = 'translateY(0)';
        if (overlay) {
          overlay.style.transition = 'opacity 0.22s cubic-bezier(0.25, 1, 0.5, 1)';
          overlay.style.opacity = '1';
          overlay.style.removeProperty('--backdrop-alpha');
        }
        startY = 0; currentY = 0;
        openUnsavedPrompt('item');
        return;
      }
      if (sheet.id === 'modal-wishlist' && wishlistDirty) {
        sheet.style.transition = 'transform 0.22s cubic-bezier(0.25, 1, 0.5, 1)';
        sheet.style.transform = 'translateY(0)';
        if (overlay) {
          overlay.style.transition = 'opacity 0.22s cubic-bezier(0.25, 1, 0.5, 1)';
          overlay.style.opacity = '1';
          overlay.style.removeProperty('--backdrop-alpha');
        }
        startY = 0; currentY = 0;
        openUnsavedPrompt('wishlist');
        return;
      }
      if (sheet.id === 'modal-item' && editingInDetailDrawer) {
        unmountEditFormFromDetailDrawer();
        editingItemId = null;
        formDirty = false;
        modalReturnTo = null;
        forceCloseModal({ skipPersist: true });
        sheet.style.transform = '';
        sheet.style.transition = '';
        if (overlay) {
          overlay.style.transition = '';
          overlay.style.opacity = '';
          overlay.style.removeProperty('--backdrop-alpha');
        }
        startY = 0; currentY = 0;
        return;
      }

      // 多層子抽屜：完全對齊點擊叉叉（closeModal）的行為，絕不淡化背景、絕不閃爍或重載上層抽屜
      if (modalStack.length > 0) {
        if (overlay) {
          overlay.style.transition = '';
          overlay.style.opacity = '';
          overlay.style.removeProperty('--backdrop-alpha');
        }
        closeModal();
        startY = 0; currentY = 0;
        return;
      }

      sheet.style.transition = 'transform var(--dur-sheet-close) var(--ease-sheet)';
      sheet.style.transform = 'translateY(100%)';
      if (overlay) {
        overlay.style.transition = 'opacity var(--dur-sheet-close) var(--ease-sheet)';
        overlay.style.opacity = '0';
        overlay.style.removeProperty('--backdrop-alpha');
      }
      setTimeout(() => {
        closeModal();
        sheet.style.transform = '';
        sheet.style.transition = '';
        if (overlay) {
          overlay.style.transition = '';
          overlay.style.opacity = '';
          overlay.style.removeProperty('--backdrop-alpha');
        }
      }, 220);
    } else {
      sheet.style.transition = 'transform 0.2s cubic-bezier(0.25, 1, 0.5, 1)';
      sheet.style.transform = 'translateY(0)';
      if (overlay && modalStack.length === 0) {
        overlay.style.transition = 'opacity 0.2s cubic-bezier(0.25, 1, 0.5, 1)';
        overlay.style.opacity = '1';
        overlay.style.removeProperty('--backdrop-alpha');
        setTimeout(() => {
          overlay.style.transition = '';
          overlay.style.opacity = '';
        }, 200);
      }
      setTimeout(() => {
        sheet.style.transform = '';
        sheet.style.transition = '';
      }, 200);
    }
    startY = 0;
    currentY = 0;
  };

  sheet.addEventListener('touchend', endDrag);
  sheet.addEventListener('touchcancel', endDrag);
}

/* ============================================================
   TRY-ON PICKER
   Single-slot mode: top/bottom/shoes/hat — one dedicated category.
   Combined mode: outer + accessory — reached by tapping blank space
   on the figure board; a small category switcher picks which one.
   When backfillDraft is set, selections write into the draft instead
   of today's live outfit (see the backfill feature below).
   ============================================================ */
function selectSlotItem(slot, itemId) {
  if (backfillDraft) {
    backfillDraft[slot] = itemId;
    renderBackfillModal();
    closeModal();
  } else {
    setTodaySlot(slot, itemId);
    closeModal();
  }
}

function activatePajamaItem(itemId) {
  if (!itemId) {
    if (state.activePajama) {
      const oldItem = findItem(state.activePajama.id);
      const s = state.activePajama.startDate;
      const e = todayStr();
      state.pajamaHistory.unshift({
        id: state.activePajama.id,
        startDate: s,
        endDate: e
      });
      if (oldItem) {
        oldItem.pajamaRanges = oldItem.pajamaRanges || [];
        oldItem.pajamaRanges.unshift({ startDate: s, endDate: e, tag: '睡衣' });
      }
      state.activePajama = null;
    }
  } else {
    if (state.activePajama && state.activePajama.id !== itemId) {
      const oldItem = findItem(state.activePajama.id);
      const s = state.activePajama.startDate;
      const e = todayStr();
      state.pajamaHistory.unshift({
        id: state.activePajama.id,
        startDate: s,
        endDate: e
      });
      if (oldItem) {
        oldItem.pajamaRanges = oldItem.pajamaRanges || [];
        oldItem.pajamaRanges.unshift({ startDate: s, endDate: e, tag: '睡衣' });
      }
    }
    state.activePajama = {
      id: itemId,
      startDate: todayStr()
    };
    const item = findItem(itemId);
    if (item && item.status === 'dirty') {
      item.status = 'resting';
      item.basketAt = null;
    }
  }
  saveState({ action: '變更服役中睡衣' });
  renderAll();
  toast('已更新服役中睡衣');
}

function sendPajamaToLaundry() {
  if (!state.activePajama) return;
  const item = findItem(state.activePajama.id);
  const startDate = state.activePajama.startDate;
  const endDate = todayStr();
  const days = daysBetween(startDate, endDate) + 1;
  state.pajamaHistory.unshift({
    id: state.activePajama.id,
    startDate,
    endDate
  });
  if (item) {
    item.pajamaRanges = item.pajamaRanges || [];
    item.pajamaRanges.unshift({ startDate, endDate, tag: '睡衣' });
    item.totalWearCount = (item.totalWearCount || 0) + days;
    item.wearCount = (item.wearCount || 0) + days;
    item.lastWornDate = endDate;
    if (item.status !== 'dirty') item.basketAt = todayStr();
    item.status = 'dirty';
    item.forceBasketToday = todayStr();
    item.restingSince = null;
  }
  state.activePajama = null;
  saveState({ action: '將睡衣丟入洗衣籃' });
  renderAll();
  const currentSheetP = document.querySelector('.modal-sheet.is-active:not(.is-behind)') || document.querySelector('.modal-sheet.is-active');
  if (currentSheetP?.id === 'modal-rack-overview') {
    openRackOverview();
  } else {
    closeModal();
  }
  toast('已將睡衣丟入洗衣籃');
}

function activateSportPantsItem(itemId) {
  if (!itemId) {
    if (state.activeSportPants) {
      const oldItem = findItem(state.activeSportPants.id);
      const s = state.activeSportPants.startDate;
      const e = todayStr();
      state.sportPantsHistory.unshift({
        id: state.activeSportPants.id,
        startDate: s,
        endDate: e
      });
      if (oldItem) {
        oldItem.pajamaRanges = oldItem.pajamaRanges || [];
        oldItem.pajamaRanges.unshift({ startDate: s, endDate: e, tag: '運動褲' });
      }
      state.activeSportPants = null;
    }
  } else {
    if (state.activeSportPants && state.activeSportPants.id !== itemId) {
      const oldItem = findItem(state.activeSportPants.id);
      const s = state.activeSportPants.startDate;
      const e = todayStr();
      state.sportPantsHistory.unshift({
        id: state.activeSportPants.id,
        startDate: s,
        endDate: e
      });
      if (oldItem) {
        oldItem.pajamaRanges = oldItem.pajamaRanges || [];
        oldItem.pajamaRanges.unshift({ startDate: s, endDate: e, tag: '運動褲' });
      }
    }
    state.activeSportPants = {
      id: itemId,
      startDate: todayStr()
    };
    const item = findItem(itemId);
    if (item && item.status === 'dirty') {
      item.status = 'resting';
      item.basketAt = null;
    }
  }
  saveState({ action: '變更服役中運動褲' });
  renderAll();
  toast('已更新服役中運動褲');
}

function sendSportPantsToLaundry() {
  if (!state.activeSportPants) return;
  const item = findItem(state.activeSportPants.id);
  const startDate = state.activeSportPants.startDate;
  const endDate = todayStr();
  const days = daysBetween(startDate, endDate) + 1;
  state.sportPantsHistory.unshift({
    id: state.activeSportPants.id,
    startDate,
    endDate
  });
  if (item) {
    item.pajamaRanges = item.pajamaRanges || [];
    item.pajamaRanges.unshift({ startDate, endDate, tag: '運動褲' });
    item.totalWearCount = (item.totalWearCount || 0) + days;
    item.wearCount = (item.wearCount || 0) + days;
    item.lastWornDate = endDate;
    if (item.status !== 'dirty') item.basketAt = todayStr();
    item.status = 'dirty';
    item.forceBasketToday = todayStr();
    item.restingSince = null;
  }
  state.activeSportPants = null;
  saveState({ action: '將運動褲丟入洗衣籃' });
  renderAll();
  const currentSheetSp = document.querySelector('.modal-sheet.is-active:not(.is-behind)') || document.querySelector('.modal-sheet.is-active');
  if (currentSheetSp?.id === 'modal-rack-overview') {
    openRackOverview();
  } else {
    closeModal();
  }
  toast('已將運動褲丟入洗衣籃');
}
let tryonCurrentSlot = null, tryonCurrentCategory = null;
let tryonSearchQuery = '';
let tryonSort = localStorage.getItem('wm_tryon_sort_v1') || 'recent';
let tryonTitleClickTimer = null;
let tryonTitleClickCount = 0;

function handleTryonTitleClick() {
  if (!['top', 'inner', 'thermal'].includes(tryonCurrentSlot)) return;
  tryonTitleClickCount++;
  if (tryonTitleClickCount === 1) {
    tryonTitleClickTimer = setTimeout(() => {
      // 單擊：top <-> inner 切換
      if (tryonCurrentSlot === 'top') {
        switchToTryonSlot('inner');
      } else if (tryonCurrentSlot === 'inner') {
        switchToTryonSlot('top');
      } else if (tryonCurrentSlot === 'thermal') {
        switchToTryonSlot('top');
      }
      tryonTitleClickCount = 0;
    }, 260);
  } else if (tryonTitleClickCount >= 2) {
    clearTimeout(tryonTitleClickTimer);
    tryonTitleClickCount = 0;
    // 雙擊：切換到隱藏的第三頁 選擇保暖衣
    switchToTryonSlot('thermal');
  }
}

function switchToTryonSlot(slot) {
  tryonCurrentSlot = slot;
  tryonCurrentCategory = slot;
  const titleEl = document.getElementById('tryonTitle');
  if (titleEl) {
    titleEl.textContent = `選擇${categoryLabel(slot)}`;
  }
  resetTryonToolbar();
  renderTryonGridFor(slot, slot);
  toast(`已切換至：選擇${categoryLabel(slot)}`);
}

function renderTryonGridFor(slot, category) {
  tryonCurrentSlot = slot;
  tryonCurrentCategory = category;
  const grid = document.getElementById('tryonPickerGrid');
  const empty = document.getElementById('tryonPickerEmpty');
  grid.innerHTML = '';
  const isBackfill = !!backfillDraft;

  if (category === 'pajamaTop' && !isBackfill && state.activePajama && !window._pajamaChangingMode) {
    const pajamaItem = findItem(state.activePajama.id);
    if (pajamaItem) {
      const pDays = daysBetween(state.activePajama.startDate, todayStr()) + 1;
      const cycle = state.profile.washThresholds?.pajama || 14;
      empty.hidden = true;
      document.getElementById('tryonFilterBadge').hidden = true;
      
      const pView = document.createElement('div');
      pView.className = 'active-pajama-view';
      pView.style.cssText = 'grid-column:1 / -1;padding:16px 8px;width:100%;max-width:380px;margin:0 auto;';
      const thumbHtml = pajamaItem.image
        ? `<img src="${pajamaItem.image}" alt="" style="width:100%;height:100%;object-fit:cover;">`
        : `<span style="font-size:24px;color:var(--text-muted);display:flex;align-items:center;justify-content:center;height:100%;">${ICONS.pajamaTop || categoryIcon(pajamaItem.category)}</span>`;

      pView.innerHTML = `
        <div style="background:var(--color-surface-2,#f8fafc);border:1.5px solid var(--color-border,#e2e8f0);border-radius:18px;padding:18px 16px;text-align:center;">
          <div style="display:inline-block;padding:4px 12px;border-radius:20px;background:var(--color-sage-tint,#ecfdf5);color:var(--color-sage,#059669);font-size:12px;font-weight:700;margin-bottom:12px;">
            服役中睡衣
          </div>
          <div style="width:100px;height:100px;margin:0 auto 12px;border-radius:14px;overflow:hidden;background:var(--color-surface,#fff);border:1px solid var(--color-border,#e2e8f0);display:flex;align-items:center;justify-content:center;cursor:pointer;" id="btnPajamaViewPhoto">
            ${thumbHtml}
          </div>
          <div style="font-size:16px;font-weight:700;color:var(--color-ink,#0f172a);margin-bottom:6px;">
            ${escapeHtml(pajamaItem.name)}
          </div>
          <div style="font-size:13px;color:var(--color-ink-muted,#64748b);margin-bottom:18px;line-height:1.5;">
            已連續穿著 <strong>${pDays}</strong> 天<br>
            <span style="font-size:12px;">（自 ${fmtDate(state.activePajama.startDate)} 起，預設週期 ${cycle} 天）</span>
          </div>
          <div style="display:flex;flex-direction:column;gap:10px;">
            <button type="button" class="btn btn-primary" id="btnActivePajamaWash" style="width:100%;padding:12px 16px;font-size:14px;font-weight:600;">
              丟到洗衣籃
            </button>
            <div style="display:flex;gap:10px;">
              <button type="button" class="btn btn-secondary" id="btnActivePajamaChange" style="flex:1;padding:10px 12px;font-size:13px;">
                更換其他睡衣
              </button>
              <button type="button" class="btn btn-secondary btn-subtle" id="btnActivePajamaStop" style="flex:1;padding:10px 12px;font-size:13px;">
                結束服役
              </button>
            </div>
          </div>
        </div>
      `;
      pView.querySelector('#btnPajamaViewPhoto').addEventListener('click', () => {
        modalReturnTo = 'modal-tryon';
        openItemDetail(pajamaItem.id);
      });
      pView.querySelector('#btnActivePajamaWash').addEventListener('click', () => {
        sendPajamaToLaundry();
      });
      pView.querySelector('#btnActivePajamaChange').addEventListener('click', () => {
        window._pajamaChangingMode = true;
        renderTryonGridFor('pajamaTop', 'pajamaTop');
      });
      pView.querySelector('#btnActivePajamaStop').addEventListener('click', () => {
        activatePajamaItem(null);
        renderTryonGridFor('pajamaTop', 'pajamaTop');
      });
      grid.appendChild(pView);
      return;
    }
  }

  if (category === 'pajamaTop' && !isBackfill && window._pajamaChangingMode && state.activePajama) {
    const cancelBanner = document.createElement('div');
    cancelBanner.style.cssText = 'grid-column:1 / -1;margin-bottom:10px;display:flex;justify-content:space-between;align-items:center;padding:8px 12px;background:var(--color-surface-2,#f1f5f9);border-radius:10px;font-size:13px;';
    cancelBanner.innerHTML = `<span>選擇要替換的新睡衣：</span><button type="button" class="btn btn-secondary" style="font-size:12px;padding:4px 10px;">取消更換</button>`;
    cancelBanner.querySelector('button').addEventListener('click', () => {
      window._pajamaChangingMode = false;
      renderTryonGridFor('pajamaTop', 'pajamaTop');
    });
    grid.appendChild(cancelBanner);
  }

  if (category === 'sportPants' && !isBackfill && state.activeSportPants && !window._sportPantsChangingMode) {
    const spItem = findItem(state.activeSportPants.id);
    if (spItem) {
      const spDays = daysBetween(state.activeSportPants.startDate, todayStr()) + 1;
      empty.hidden = true;
      document.getElementById('tryonFilterBadge').hidden = true;
      
      const spView = document.createElement('div');
      spView.className = 'active-pajama-view';
      spView.style.cssText = 'grid-column:1 / -1;padding:16px 8px;width:100%;max-width:380px;margin:0 auto;';
      const thumbHtml = spItem.image
        ? `<img src="${spItem.image}" alt="" style="width:100%;height:100%;object-fit:cover;">`
        : `<span style="font-size:24px;color:var(--text-muted);display:flex;align-items:center;justify-content:center;height:100%;">${categoryIcon('bottom')}</span>`;

      spView.innerHTML = `
        <div style="background:var(--color-surface-2,#f8fafc);border:1.5px solid var(--color-border,#e2e8f0);border-radius:18px;padding:18px 16px;text-align:center;">
          <div style="display:inline-block;padding:4px 12px;border-radius:20px;background:var(--color-sage-tint,#ecfdf5);color:var(--color-sage,#059669);font-size:12px;font-weight:700;margin-bottom:12px;">
            服役中運動褲
          </div>
          <div style="width:100px;height:100px;margin:0 auto 12px;border-radius:14px;overflow:hidden;background:var(--color-surface,#fff);border:1px solid var(--color-border,#e2e8f0);display:flex;align-items:center;justify-content:center;cursor:pointer;" id="btnSportPantsViewPhoto">
            ${thumbHtml}
          </div>
          <div style="font-size:16px;font-weight:700;color:var(--color-ink,#0f172a);margin-bottom:6px;">
            ${escapeHtml(spItem.name)}
          </div>
          <div style="font-size:13px;color:var(--color-ink-muted,#64748b);margin-bottom:18px;line-height:1.5;">
            已連續穿著 <strong>${spDays}</strong> 天<br>
            <span style="font-size:12px;">（自 ${fmtDate(state.activeSportPants.startDate)} 起服役）</span>
          </div>
          <div style="display:flex;flex-direction:column;gap:10px;">
            <button type="button" class="btn btn-primary" id="btnActiveSportPantsWash" style="width:100%;padding:12px 16px;font-size:14px;font-weight:600;">
              丟到洗衣籃
            </button>
            <div style="display:flex;gap:10px;">
              <button type="button" class="btn btn-secondary" id="btnActiveSportPantsChange" style="flex:1;padding:10px 12px;font-size:13px;">
                更換其他運動褲
              </button>
              <button type="button" class="btn btn-secondary btn-subtle" id="btnActiveSportPantsStop" style="flex:1;padding:10px 12px;font-size:13px;">
                結束服役
              </button>
            </div>
          </div>
        </div>
      `;
      spView.querySelector('#btnSportPantsViewPhoto').addEventListener('click', () => {
        modalReturnTo = 'modal-tryon';
        openItemDetail(spItem.id);
      });
      spView.querySelector('#btnActiveSportPantsWash').addEventListener('click', () => {
        sendSportPantsToLaundry();
      });
      spView.querySelector('#btnActiveSportPantsChange').addEventListener('click', () => {
        window._sportPantsChangingMode = true;
        renderTryonGridFor('sportPants', 'sportPants');
      });
      spView.querySelector('#btnActiveSportPantsStop').addEventListener('click', () => {
        activateSportPantsItem(null);
        renderTryonGridFor('sportPants', 'sportPants');
      });
      grid.appendChild(spView);
      return;
    }
  }

  if (category === 'sportPants' && !isBackfill && window._sportPantsChangingMode && state.activeSportPants) {
    const cancelBanner = document.createElement('div');
    cancelBanner.style.cssText = 'grid-column:1 / -1;margin-bottom:10px;display:flex;justify-content:space-between;align-items:center;padding:8px 12px;background:var(--color-surface-2,#f1f5f9);border-radius:10px;font-size:13px;';
    cancelBanner.innerHTML = `<span>選擇要替換的新運動褲：</span><button type="button" class="btn btn-secondary" style="font-size:12px;padding:4px 10px;">取消更換</button>`;
    cancelBanner.querySelector('button').addEventListener('click', () => {
      window._sportPantsChangingMode = false;
      renderTryonGridFor('sportPants', 'sportPants');
    });
    grid.appendChild(cancelBanner);
  }

  let options = state.items.filter(i => {
    if (category === 'inner' || category === 'thermal') {
      const match = i.category === 'top' || i.category === 'inner' || i.category === 'thermal' ||
        (i.tags || []).some(t => t.includes('內衣') || t.includes('保暖衣') || t.includes('發熱') || t.includes('涼感')) ||
        i.name.includes('內衣') || i.name.includes('保暖衣') || i.name.includes('發熱');
      if (!match) return false;
    } else if (category === 'pajamaTop') {
      const match = i.category === 'pajamaTop' || i.category === 'top' || (i.tags || []).some(t => t.includes('睡衣')) || i.name.includes('睡衣');
      if (!match) return false;
    } else if (category === 'sportPants') {
      const match = i.category === 'bottom' || (i.tags || []).some(t => t.includes('運動') || t.includes('瑜珈') || t.includes('健身') || t.includes('棉褲')) || i.name.includes('運動') || i.name.includes('棉褲');
      if (!match) return false;
    } else if (category === 'pajamaBottom') {
      const match = i.category === 'pajamaBottom' || i.category === 'bottom' || (i.tags || []).some(t => t.includes('睡褲')) || i.name.includes('睡褲');
      if (!match) return false;
    } else {
      if (i.category !== category) return false;
    }
    if (i.status === 'retired') return false;
    if (isBackfill) return true;
    return i.status !== 'dirty';
  });
  options = options.filter(i => itemMatchesSearch(i, tryonSearchQuery));
  options = options.filter(i => itemMatchesFilters(i));
  options = options.slice().sort((a, b) => {
    if (tryonSort === 'wearCount') return (b.wearCount||0) - (a.wearCount||0);
    if (tryonSort === 'lastWorn') return (b.lastWornDate||'').localeCompare(a.lastWornDate||'');
    if (tryonSort === 'modified') return Number(b.modifiedAt || b.createdAt || 0) - Number(a.modifiedAt || a.createdAt || 0);
    if (tryonSort === 'name') return a.name.localeCompare(b.name, 'zh-Hant');
    return (b.createdAt||0) - (a.createdAt||0);
  });
  document.getElementById('tryonFilterBadge').hidden = !isFilterActive();
  empty.hidden = options.length !== 0;

  const current = backfillDraft ? backfillDraft[slot] : state.today[slot];
  const clearWrap = document.getElementById('tryonClearWrap');
  clearWrap.innerHTML = '';
  if (current) {
    const clearBtn = document.createElement('button');
    clearBtn.type = 'button';
    clearBtn.className = 'chip';
    clearBtn.style.marginBottom = '10px';
    clearBtn.textContent = `不穿${categoryLabel(category)}`;
    clearBtn.addEventListener('click', () => selectSlotItem(slot, null));
    clearWrap.appendChild(clearBtn);
  }
  if (slot === 'hat') {
    const noneCard = document.createElement('button');
    noneCard.type = 'button';
    noneCard.className = 'item-card none-item-card' + (!current ? ' is-selected' : '');
    noneCard.innerHTML = `
      <div class="item-photo" style="background:transparent;border:1.5px dashed var(--color-line);display:flex;align-items:center;justify-content:center;">
        <span style="font-size:12px;font-weight:700;color:var(--color-ink-muted);">無（透明）</span>
      </div>
      <div class="item-info">
        <p class="item-name" style="text-align:center;font-size:12px;margin:2px 0;">不戴帽子</p>
      </div>
    `;
    noneCard.addEventListener('click', () => {
      selectSlotItem('hat', null);
      closeModal();
    });
    grid.appendChild(noneCard);
  }
  options.forEach(item => {
    const card = buildItemCard(item, {
      tryonMode: true,
      onClick: () => {
        if (slot === 'pajamaTop' && !isBackfill) {
          window._pajamaChangingMode = false;
          activatePajamaItem(item.id);
          renderTryonGridFor('pajamaTop', 'pajamaTop');
        } else if (slot === 'sportPants' && !isBackfill) {
          window._sportPantsChangingMode = false;
          activateSportPantsItem(item.id);
          renderTryonGridFor('sportPants', 'sportPants');
        } else {
          selectSlotItem(slot, item.id);
        }
      }
    });
    grid.appendChild(card);
  });
}
function resetTryonToolbar() {
  tryonSearchQuery = '';
  tryonSort = localStorage.getItem('wm_tryon_sort_v1') || 'recent';
  const sel = document.getElementById('tryonSortSelect');
  if (sel) sel.value = tryonSort;
  document.getElementById('tryonSearchInput').value = '';
  document.getElementById('tryonSearchRow').classList.add('is-hidden');
}
function openTryonPicker(slot) {
  document.getElementById('tryonCategoryChips').classList.add('is-hidden');
  const titleBtn = document.getElementById('tryonTitleBtn');
  const titleEl = document.getElementById('tryonTitle');
  if (titleBtn) {
    titleBtn.classList.toggle('is-switchable', ['top', 'inner', 'thermal'].includes(slot));
  }
  if (titleEl) {
    titleEl.textContent = `選擇${categoryLabel(slot)}`;
  }
  resetTryonToolbar();
  renderTryonGridFor(slot, slot);
  openModal('modal-tryon');
}
function addExtrasClearAction() {
  const clearWrap = document.getElementById('tryonClearWrap');
  if (!clearWrap) return;
  clearWrap.innerHTML = '';
  const clearButton = document.createElement('button');
  clearButton.type = 'button';
  clearButton.className = 'extras-clear-btn';
  clearButton.innerHTML = `${ICONS.close || ''}<span>清空今日穿搭</span>`;
  clearButton.addEventListener('click', () => {
    ALL_SLOTS.forEach(s => { if (state.today[s]) setTodaySlot(s, null); });
    closeModal();
    toast('已清空今日穿搭');
  });
  clearWrap.appendChild(clearButton);
}
function openExtrasPicker() {
  window._pajamaChangingMode = false;
  window._sportPantsChangingMode = false;
  const titleBtn = document.getElementById('tryonTitleBtn');
  if (titleBtn) titleBtn.classList.remove('is-switchable');
  document.getElementById('tryonTitle').textContent = '選擇其他單品';
  resetTryonToolbar();
  const chipsWrap = document.getElementById('tryonCategoryChips');
  chipsWrap.classList.remove('is-hidden');
  chipsWrap.innerHTML = '';
  ['outer', 'shoes', 'accessory', 'hat', 'pajamaTop', 'sportPants', 'pajamaBottom'].forEach((cat, i) => {
    const chip = document.createElement('button');
    chip.type = 'button';
    chip.className = 'chip' + (i === 0 ? ' is-active' : '');
    chip.dataset.cat = cat;
    chip.textContent = categoryLabel(cat);
    chip.addEventListener('click', () => {
      window._pajamaChangingMode = false;
      window._sportPantsChangingMode = false;
      chipsWrap.querySelectorAll('.chip').forEach(c => c.classList.remove('is-active'));
      chip.classList.add('is-active');
      renderTryonGridFor(cat, cat);
      if (!['pajamaTop', 'sportPants'].includes(cat)) {
        addExtrasClearAction();
      } else {
        const clearWrap = document.getElementById('tryonClearWrap');
        if (clearWrap) clearWrap.innerHTML = '';
      }
    });
    chipsWrap.appendChild(chip);
  });
  renderTryonGridFor('outer', 'outer');
  addExtrasClearAction();
  openModal('modal-tryon');
}

/* ============================================================
   BACKFILL A PAST DAY'S OOTD (from the 穿搭紀錄 tab's + button)
   Writes straight into ootdHistory; does not touch live wear counts,
   except it does bump totalWearCount so 常穿排行 stays consistent.
   ============================================================ */
function attachSegmentSwipe(segmentId, onLengthSwipe = null) {
  const segment = document.getElementById(segmentId);
  if (!segment || segment._hasSwipeBinding) return;
  segment._hasSwipeBinding = true;
  let start = null;
  segment.addEventListener('touchstart', e => {
    const t = e.touches?.[0];
    if (t) start = { x: t.clientX, y: t.clientY };
  }, { passive: true });
  segment.addEventListener('touchend', e => {
    const t = e.changedTouches?.[0];
    if (!start || !t) { start = null; return; }
    const dx = t.clientX - start.x, dy = t.clientY - start.y;
    start = null;
    if (Math.abs(dx) < 42 || Math.abs(dx) < Math.abs(dy) * 1.25) return;
    if (onLengthSwipe) { onLengthSwipe(dx < 0 ? '長' : '短'); e.preventDefault(); return; }
    const buttons = Array.from(segment.querySelectorAll('.segment-btn'));
    if (buttons.length < 2) return;
    const current = Math.max(0, buttons.findIndex(b => b.classList.contains('is-active')));
    const next = Math.max(0, Math.min(buttons.length - 1, current + (dx < 0 ? 1 : -1)));
    if (next !== current) { buttons[next].click(); e.preventDefault(); }
  }, { passive: false });
}

function switchBackfillTab(tab) {
  const isOutfit = tab === 'outfit';
  const segOutfit = document.getElementById('segBackfillOutfit');
  const segSkincare = document.getElementById('segBackfillSkincare');
  const panelOutfit = document.getElementById('panelBackfillOutfit');
  const panelSkincare = document.getElementById('panelBackfillSkincare');
  const heading = document.getElementById('backfillModalHeading');

  if (segOutfit) segOutfit.classList.toggle('is-active', isOutfit);
  if (segSkincare) segSkincare.classList.toggle('is-active', !isOutfit);
  if (panelOutfit) panelOutfit.classList.toggle('is-hidden', !isOutfit);
  if (panelSkincare) panelSkincare.classList.toggle('is-hidden', isOutfit);
  if (heading) heading.textContent = isOutfit ? '補登穿搭紀錄' : '補登保養紀錄';

  if (!isOutfit) {
    const curDate = document.getElementById('backfillDate')?.value || todayStr();
    const skinDate = document.getElementById('fieldSkincareBackfillDate');
    if (skinDate) skinDate.value = curDate;
  }
}

let backfillShowHiddenSlots = false;

function openBackfillModal(presetDate, initialTab = 'outfit') {
  const date = presetDate || todayStr();
  const isToday = date === todayStr();
  let existing = state.ootdHistory.find(e => e.date === date);
  if (!existing && isToday && ALL_SLOTS.some(s => state.today[s])) {
    existing = state.today;
  }
  backfillDraft = { date };
  ALL_SLOTS.forEach(s => { backfillDraft[s] = existing ? (existing[s] || null) : null; });
  backfillShowHiddenSlots = !!(backfillDraft.inner || backfillDraft.thermal);
  renderBackfillModal();
  switchBackfillTab(initialTab);
  openModal('modal-backfill');
}
function renderBackfillModal() {
  document.getElementById('backfillDate').value = backfillDraft.date;
  const title = document.getElementById('backfillModalTitle');
  if (title) title.textContent = `${formatDayWithWeekday(backfillDraft.date)} 穿搭`;
  const wrap = document.getElementById('backfillRows');
  wrap.innerHTML = '';

  const slotsToRender = ['hat', 'top', 'bottom', 'shoes', 'outer', 'accessory', 'pajamaTop', 'pajamaBottom'];
  if (backfillShowHiddenSlots || backfillDraft.inner || backfillDraft.thermal) {
    const topIdx = slotsToRender.indexOf('top');
    slotsToRender.splice(topIdx + 1, 0, 'inner', 'thermal');
  }

  slotsToRender.forEach(slot => {
    const itemId = backfillDraft[slot];
    const item = itemId ? findItem(itemId) : null;
    const row = document.createElement('button');
    row.type = 'button';
    row.className = 'day-detail-row';
    const thumb = item
      ? (item.image ? `<img class="ddr-thumb" src="${item.image}" alt="" loading="eager" decoding="async">` : `<span class="ddr-thumb">${categoryIcon(item.category)}</span>`)
      : `<span class="ddr-thumb">${ICONS[slot] || ''}</span>`;
    row.innerHTML = `${thumb}<div><p class="ddr-cat">${categoryLabel(slot)}</p><p class="ddr-name">${item ? escapeHtml(item.name) : '點選加入'}</p></div>`;

    if (slot === 'top') {
      let pressTimer = null;
      let isLongPress = false;
      const startPress = () => {
        isLongPress = false;
        pressTimer = setTimeout(() => {
          isLongPress = true;
          if (navigator.vibrate) navigator.vibrate(40);
          backfillShowHiddenSlots = true;
          renderBackfillModal();
          toast('已展開內衣與保暖衣');
        }, 500);
      };
      const cancelPress = () => {
        if (pressTimer) {
          clearTimeout(pressTimer);
          pressTimer = null;
        }
      };
      row.addEventListener('pointerdown', startPress);
      row.addEventListener('pointerup', cancelPress);
      row.addEventListener('pointerleave', cancelPress);
      row.addEventListener('pointercancel', cancelPress);
      row.addEventListener('click', (e) => {
        if (isLongPress) {
          e.preventDefault();
          e.stopPropagation();
          return;
        }
        openTryonPicker('top');
      });
    } else {
      row.addEventListener('click', () => openTryonPicker(slot));
    }
    wrap.appendChild(row);
  });
}

/* ============================================================
   FILTER MODAL
   ============================================================ */
let filterContext = 'wardrobe';
const SAVED_FILTER_GROUPS_KEY = 'wardrobe_saved_filter_groups_v1';
function getSavedFilterGroups() {
  try { const data = JSON.parse(localStorage.getItem(SAVED_FILTER_GROUPS_KEY) || '[]'); return Array.isArray(data) ? data : []; }
  catch (_) { return []; }
}
function saveSavedFilterGroups(groups) {
  try { localStorage.setItem(SAVED_FILTER_GROUPS_KEY, JSON.stringify(groups)); }
  catch (_) { toast('儲存篩選群組失敗，請檢查瀏覽器儲存空間'); }
}
function renderSavedFilterGroups() {
  const row = document.getElementById('savedFilterGroups');
  if (!row) return;
  const groups = getSavedFilterGroups().slice().sort((a, b) => Number(!!b.pinned) - Number(!!a.pinned) || Number(b.updatedAt || 0) - Number(a.updatedAt || 0));
  row.innerHTML = '';
  if (!groups.length) { row.innerHTML = '<span class="empty-hint-sm" style="font-size:12px;color:var(--color-ink-muted);">尚未儲存篩選群組</span>'; return; }
  groups.forEach(group => {
    const wrap = document.createElement('div');
    wrap.style.cssText = 'display:inline-flex;align-items:center;gap:3px;';
    const apply = document.createElement('button');
    apply.type = 'button'; apply.className = 'chip';
    apply.textContent = `${group.pinned ? '★ ' : ''}${group.name}`;
    apply.title = '套用此篩選群組';
    apply.addEventListener('click', () => {
      const nextFilters = { status: group.filters.status || 'all', tags: [...(group.filters.tags || [])], colors: [...(group.filters.colors || [])], brands: [...(group.filters.brands || [])], invert: !!group.filters.invert };
      if (filterContext === 'browser' && filterTarget) {
        filterTarget.state.filters = nextFilters;
        openFilterModal('browser');
        filterTarget.render();
      } else {
        uiWardrobeFilters = nextFilters;
        openFilterModal(filterContext);
        refreshFilteredViews();
      }
    });
    const pin = document.createElement('button');
    pin.type = 'button'; pin.className = 'chip'; pin.textContent = group.pinned ? '★' : '☆'; pin.title = group.pinned ? '取消釘選' : '釘選群組';
    pin.addEventListener('click', () => { const next = getSavedFilterGroups().map(g => g.id === group.id ? { ...g, pinned: !g.pinned } : g); saveSavedFilterGroups(next); renderSavedFilterGroups(); });
    const remove = document.createElement('button');
    remove.type = 'button'; remove.className = 'chip'; remove.textContent = '×'; remove.title = '刪除群組';
    remove.addEventListener('click', () => { saveSavedFilterGroups(getSavedFilterGroups().filter(g => g.id !== group.id)); renderSavedFilterGroups(); });
    wrap.append(apply, pin, remove); row.appendChild(wrap);
  });
}
function refreshFilteredViews() {
  try { localStorage.setItem('wm_wardrobe_filters', JSON.stringify(uiWardrobeFilters)); } catch (_) {}
  renderWardrobe();
  renderWishlist();
  if (tryonCurrentSlot) renderTryonGridFor(tryonCurrentSlot, tryonCurrentCategory);
  if (document.getElementById('modal-sandbox-picker')?.classList.contains('is-active')) renderSandboxPickerItems(sandboxPickerType);
}
function openFilterModal(context = 'wardrobe') {
  filterContext = context;
  renderSavedFilterGroups();
  const isWishlist = context === 'wishlist';
  const isBrowser = context === 'browser' && !!filterTarget;
  const activeF = isBrowser ? filterTarget.state.filters : uiWardrobeFilters;
  const applyFilterChange = () => {
    if (isBrowser && filterTarget) filterTarget.render();
    else refreshFilteredViews();
  };
  document.getElementById('filterModalTitle').textContent = isWishlist ? '篩選想買單品' : '篩選';
  document.getElementById('filterStatusSection').classList.toggle('is-hidden', isWishlist);
  document.getElementById('filterCategorySection').classList.toggle('is-hidden', !isWishlist);
  document.getElementById('filterColorSection')?.classList.toggle('is-hidden', isWishlist);
  document.getElementById('filterBrandSection')?.classList.toggle('is-hidden', isWishlist);
  document.getElementById('savedFilterSection')?.classList.toggle('is-hidden', isWishlist);

  const invertBar = document.querySelector('.filter-invert-bar');
  if (invertBar) invertBar.classList.toggle('is-hidden', isWishlist);
  const btnInvert = document.getElementById('btnFilterInvert');
  const invertLabel = document.getElementById('filterInvertLabel');
  if (btnInvert) {
    btnInvert.classList.toggle('is-active', !!activeF.invert);
    if (invertLabel) {
      invertLabel.textContent = activeF.invert ? '反向排除模式：已開啟（顯示不符合所選條件的單品）' : '反向排除模式：關閉';
    }
    btnInvert.onclick = () => {
      const targetF = (filterContext === 'browser' && filterTarget) ? filterTarget.state.filters : uiWardrobeFilters;
      const hasCriteria = targetF.status !== 'all' || (targetF.tags || []).length > 0 || (targetF.colors || []).length > 0 || (targetF.brands || []).length > 0;
      if (!targetF.invert && !hasCriteria) {
        toast('先選擇至少一項篩選條件，再啟用反向排除');
        return;
      }
      targetF.invert = !targetF.invert;
      btnInvert.classList.toggle('is-active', !!targetF.invert);
      if (invertLabel) invertLabel.textContent = targetF.invert ? '反向排除模式：已開啟（顯示不符合所選條件的單品）' : '反向排除模式：關閉';
      if (filterContext === 'browser' && filterTarget) filterTarget.render();
      else refreshFilteredViews();
    };
  }

  // Manage buttons
  const btnManageColors = document.getElementById('btnManageColors');
  if (btnManageColors && !btnManageColors._hasManageBound) {
    btnManageColors._hasManageBound = true;
    btnManageColors.addEventListener('click', () => openManagePropsModal('color'));
  }
  const btnManageBrands = document.getElementById('btnManageBrands');
  if (btnManageBrands && !btnManageBrands._hasManageBound) {
    btnManageBrands._hasManageBound = true;
    btnManageBrands.addEventListener('click', () => openManagePropsModal('brand'));
  }
  const btnManageTags = document.getElementById('btnManageTags');
  if (btnManageTags && !btnManageTags._hasManageBound) {
    btnManageTags._hasManageBound = true;
    btnManageTags.addEventListener('click', () => openManagePropsModal('tag'));
  }

  document.querySelectorAll('#filterStatusChips .chip').forEach(c => c.classList.toggle('is-active', c.getAttribute('data-status') === activeF.status));
  const categoryRow = document.getElementById('filterCategoryChips');
  categoryRow.innerHTML = '';
  if (isWishlist) {
    [{ id: 'all', label: '全部' }].concat(allCategoryIds().map(id => ({ id, label: categoryLabel(id) }))).forEach(({ id, label }) => {
      const chip = document.createElement('button');
      chip.type = 'button';
      chip.className = 'chip' + (uiWishlistFilters.category === id ? ' is-active' : '');
      chip.textContent = label;
      chip.addEventListener('click', () => { uiWishlistFilters.category = id; categoryRow.querySelectorAll('.chip').forEach(c => c.classList.remove('is-active')); chip.classList.add('is-active'); refreshFilteredViews(); });
      categoryRow.appendChild(chip);
    });
  }

  // Wardrobe / Browser color families
  const colorRow = document.getElementById('filterColorChips');
  if (colorRow) {
    colorRow.innerHTML = '';
    const familyHexes = new Map(COLOR_FAMILIES.map(fam => [typeof fam === 'string' ? fam : fam.name, typeof fam === 'object' && fam.hex ? fam.hex : '#888']));
    const actualFamilies = new Map();
    state.items.filter(it => it.status !== 'retired').forEach(it => {
      const family = normalizeItemColorFamily(it);
      if (!family) return;
      const hex = it.colorHex || familyHexes.get(family) || '#888';
      if (!actualFamilies.has(family)) actualFamilies.set(family, hex);
    });
    const orderedFamilies = Array.from(actualFamilies.entries()).sort((a, b) => {
      const ai = COLOR_FAMILIES.findIndex(f => (typeof f === 'string' ? f : f.name) === a[0]);
      const bi = COLOR_FAMILIES.findIndex(f => (typeof f === 'string' ? f : f.name) === b[0]);
      if (ai >= 0 || bi >= 0) return (ai < 0 ? 999 : ai) - (bi < 0 ? 999 : bi);
      return a[0].localeCompare(b[0], 'zh-Hant');
    });
    orderedFamilies.forEach(([famName, famHex]) => {
      const chip = document.createElement('button');
      chip.type = 'button';
      chip.className = 'chip chip-color' + ((activeF.colors || []).includes(famName) ? ' is-active' : '');
      chip.innerHTML = `<span class="color-dot" style="background-color:${famHex};"></span><span>${famName}</span>`;
      chip.addEventListener('click', () => {
        activeF.colors = (activeF.colors || []).includes(famName)
          ? activeF.colors.filter(c => c !== famName)
          : (activeF.colors || []).concat(famName);
        chip.classList.toggle('is-active');
        applyFilterChange();
      });
      colorRow.appendChild(chip);
    });
  }

  // Wardrobe / Browser brands
  const brandRow = document.getElementById('filterBrandChips');
  if (brandRow) {
    brandRow.innerHTML = '';
    const allBrands = Array.from(new Set(state.items.map(it => (it.brand || '').trim()).filter(Boolean))).sort((a, b) => a.localeCompare(b, 'zh-Hant'));
    const brandIconOf = {};
    state.items.forEach(it => { const b = (it.brand || '').trim(); if (b && it.brandIcon && !brandIconOf[b]) brandIconOf[b] = it.brandIcon; });
    if (allBrands.length === 0) {
      brandRow.innerHTML = '<span class="empty-hint-sm" style="color:var(--c-text-muted);font-size:12px;padding:4px 0;">尚無品牌資料</span>';
    } else {
      allBrands.forEach(b => {
        const chip = document.createElement('button');
        chip.type = 'button';
        chip.className = 'chip' + ((activeF.brands || []).includes(b) ? ' is-active' : '');
        if (brandIconOf[b]) {
          const img = document.createElement('img');
          img.className = 'chip-brand-icon';
          img.alt = '';
          img.loading = 'lazy';
          img.src = brandIconOf[b];
          chip.appendChild(img);
        }
        chip.appendChild(document.createTextNode(b));
        chip.addEventListener('click', () => {
          activeF.brands = (activeF.brands || []).includes(b)
            ? activeF.brands.filter(x => x !== b)
            : (activeF.brands || []).concat(b);
          chip.classList.toggle('is-active');
          applyFilterChange();
        });
        brandRow.appendChild(chip);
      });
    }
  }

  const tagRow = document.getElementById('filterTagChips');
  tagRow.innerHTML = '';
  const selectedTags = isWishlist ? uiWishlistFilters.tags : (activeF.tags || []);
  (isWishlist ? allWishlistTagsUsed() : allTagsUsed()).forEach(t => {
    const chip = document.createElement('button');
    chip.type = 'button';
    chip.className = 'chip' + (selectedTags.includes(t) ? ' is-active' : '');
    chip.textContent = t;
    chip.addEventListener('click', () => {
      if (isWishlist) uiWishlistFilters.tags = uiWishlistFilters.tags.includes(t) ? uiWishlistFilters.tags.filter(x => x !== t) : uiWishlistFilters.tags.concat(t);
      else activeF.tags = (activeF.tags || []).includes(t) ? activeF.tags.filter(x => x !== t) : (activeF.tags || []).concat(t);
      chip.classList.toggle('is-active');
      applyFilterChange();
    });
    tagRow.appendChild(chip);
  });
  openModal('modal-filter');
}

function openManagePropsModal(propType) {
  const modal = document.getElementById('modal-manage-props');
  const title = document.getElementById('managePropsTitle');
  const body = document.getElementById('managePropsBody');
  if (!modal || !title || !body) return;

  const propNames = { color: '顏色', brand: '品牌', tag: '標籤' };
  title.textContent = `管理${propNames[propType] || '屬性'}`;
  body.innerHTML = '';

  let list = [];
  if (propType === 'color') {
    const colorMap = new Map();
    state.items.forEach(it => {
      if (it.color) {
        if (!colorMap.has(it.color)) {
          colorMap.set(it.color, { name: it.color, hex: it.colorHex || '#888', count: 1 });
        } else {
          colorMap.get(it.color).count++;
        }
      }
    });
    COLOR_FAMILIES.forEach(f => {
      if (!colorMap.has(f.name)) {
        colorMap.set(f.name, { name: f.name, hex: f.hex, count: 0 });
      }
    });
    list = Array.from(colorMap.values());
  } else if (propType === 'brand') {
    const brandMap = new Map();
    state.items.forEach(it => {
      const b = (it.brand || '').trim();
      if (b) {
        brandMap.set(b, (brandMap.get(b) || 0) + 1);
      }
    });
    list = Array.from(brandMap.entries()).map(([name, count]) => ({ name, count })).sort((a, b) => a.name.localeCompare(b.name, 'zh-Hant'));
  } else if (propType === 'tag') {
    const tagMap = new Map();
    state.items.forEach(it => {
      (it.tags || []).forEach(t => tagMap.set(t, (tagMap.get(t) || 0) + 1));
    });
    state.wishlist.forEach(it => {
      (it.tags || []).forEach(t => tagMap.set(t, (tagMap.get(t) || 0) + 1));
    });
    list = Array.from(tagMap.entries()).map(([name, count]) => ({ name, count })).sort((a, b) => a.name.localeCompare(b.name, 'zh-Hant'));
  }

  if (list.length === 0) {
    body.innerHTML = `<p class="empty-hint" style="padding:16px 0;">尚無可管理的${propNames[propType]}</p>`;
  } else {
    const container = document.createElement('div');
    container.style.cssText = 'display:flex;flex-direction:column;gap:8px;max-height:60vh;overflow-y:auto;padding:2px;';

    list.forEach(item => {
      const row = document.createElement('div');
      row.style.cssText = 'display:flex;align-items:center;justify-content:space-between;gap:8px;padding:8px 12px;background:var(--color-surface);border:1px solid var(--color-line);border-radius:10px;';

      let leftMarkup = '';
      if (propType === 'color') {
        leftMarkup = `<div style="display:flex;align-items:center;gap:8px;"><span class="color-dot" style="background-color:${item.hex};"></span><b>${escapeHtml(item.name)}</b><small style="color:var(--color-ink-faint);">(${item.count}件)</small></div>`;
      } else {
        leftMarkup = `<div style="display:flex;align-items:center;gap:8px;"><b>${escapeHtml(item.name)}</b><small style="color:var(--color-ink-faint);">(${item.count}件)</small></div>`;
      }

      row.innerHTML = `
        ${leftMarkup}
        <div style="display:flex;align-items:center;gap:6px;">
          <button type="button" class="btn-secondary btn-edit-prop" style="padding:4px 10px;font-size:12px;">改名</button>
          <button type="button" class="btn-secondary btn-danger btn-del-prop" style="padding:4px 10px;font-size:12px;">刪除</button>
        </div>
      `;

      row.querySelector('.btn-edit-prop').addEventListener('click', () => {
        const next = prompt(`修改${propNames[propType]}名稱：`, item.name);
        if (!next || !next.trim() || next.trim() === item.name) return;
        const newName = next.trim();
        if (propType === 'color') {
          state.items.forEach(it => {
            if (it.color === item.name) it.color = newName;
            if (it.colorFamily === item.name) it.colorFamily = newName;
          });
        } else if (propType === 'brand') {
          state.items.forEach(it => {
            if (it.brand === item.name) it.brand = newName;
          });
        } else if (propType === 'tag') {
          state.items.forEach(it => {
            if (it.tags) it.tags = it.tags.map(t => t === item.name ? newName : t);
          });
          state.wishlist.forEach(it => {
            if (it.tags) it.tags = it.tags.map(t => t === item.name ? newName : t);
          });
        }
        saveState({ action: `修改${propNames[propType]}「${item.name}」為「${newName}」` });
        renderAll();
        openManagePropsModal(propType);
        toast(`已更新為「${newName}」`);
      });

      row.querySelector('.btn-del-prop').addEventListener('click', () => {
        const pType = propType;
        const pName = item.name;
        openConfirm(`刪除${propNames[pType]}「${pName}」？`, `相關單品將移除此${propNames[pType]}。`, [
          { label: '取消', kind: 'secondary', returnTo: 'modal-manage-props' },
          { label: '刪除', kind: 'danger', returnTo: 'modal-manage-props', onClick: () => {
            if (pType === 'color') {
              state.items.forEach(it => {
                if (it.color === pName) { it.color = ''; it.colorHex = ''; it.colorFamily = ''; }
              });
            } else if (pType === 'brand') {
              state.items.forEach(it => {
                if (it.brand === pName) { it.brand = ''; it.brandIcon = null; }
              });
            } else if (pType === 'tag') {
              state.items.forEach(it => {
                if (it.tags) it.tags = it.tags.filter(t => t !== pName);
              });
              state.wishlist.forEach(it => {
                if (it.tags) it.tags = it.tags.filter(t => t !== pName);
              });
            }
            saveState({ action: `刪除${propNames[pType]}「${pName}」` });
            renderAll();
            openManagePropsModal(pType);
            toast(`已刪除「${pName}」`);
          } }
        ]);
      });

      container.appendChild(row);
    });

    body.appendChild(container);
  }

  openModal('modal-manage-props');
}

/* ============================================================
   CLOUDFLARE SYNC & NOTION TWO-WAY LIFE TRACKING
   ============================================================ */
const CLOUDFLARE_WORKER_URL = 'https://wardrobe-sync.jispig28.workers.dev';
const CLOUD_SYNC_PENDING_KEY = 'wm_cloud_sync_pending_v1';
const CLOUD_SYNC_FINGERPRINT_KEY = 'wm_cloud_sync_fingerprint_v1';
const CLOUD_SYNC_LAST_AT_KEY = 'wm_cloud_sync_last_at_v1';
const CLOUD_SYNC_SAFETY_KEY = 'wm_cloud_sync_safety_blocked_v1';
const CLOUD_SYNC_RETRY_COUNT_KEY = 'wm_cloud_sync_retry_count_v1';
let cloudAutoSyncReady = false;
let cloudAutoSyncTimer = null;
let cloudAutoSyncInFlight = false;
let cloudLastFingerprint = '';

function setCloudSyncStatus(status, detail) {
  const light = document.getElementById('cloudSyncLight');
  const label = document.getElementById('cloudSyncLabel');
  const detailEl = document.getElementById('cloudSyncDetail');
  if (!light || !label || !detailEl) return;
  const styles = {
    ready: ['#9ca3af', '雲端同步待命'], pending: ['#d97706', '有變更待同步'],
    offline: ['#9ca3af', '離線編輯中'], syncing: ['#2563eb', '正在同步'],
    synced: ['#16a34a', '雲端已同步'], error: ['#dc2626', '同步待重試'], blocked: ['#dc2626', '同步已暫停']
  };
  const [color, title] = styles[status] || styles.ready;
  light.style.background = color;
  light.style.boxShadow = '0 0 0 3px ' + color + '22';
  label.textContent = title;
  const lastAt = Number(localStorage.getItem(CLOUD_SYNC_LAST_AT_KEY)) || 0;
  detailEl.textContent = detail || (status === 'offline' ? '恢復網路後自動同步' :
    status === 'pending' ? '有網路時自動上傳' : status === 'syncing' ? '正在上傳資料與必要照片' :
    status === 'synced' ? (lastAt ? '上次同步：' + fmtDateTime(lastAt) : '資料已建立同步基準') :
    status === 'blocked' ? '為避免資料遺失，已暫停上傳' : status === 'error' ? '保留變更，稍後自動重試' : '有變更時自動同步');
}

let notionLifeSyncInFlight = false;
let notionLifeSyncLastAttemptAt = 0;
const NOTION_LIFE_SYNC_AUTO_COOLDOWN_MS = 15 * 60 * 1000;

async function syncNotionLifeTags({ automatic = false } = {}) {
  if (notionLifeSyncInFlight || !navigator.onLine) return false;
  const now = Date.now();
  if (automatic && now - notionLifeSyncLastAttemptAt < NOTION_LIFE_SYNC_AUTO_COOLDOWN_MS) return false;
  notionLifeSyncInFlight = true;
  notionLifeSyncLastAttemptAt = now;
  const button = document.getElementById('btnSyncNotionLife');
  if (button) { button.disabled = true; button.textContent = '同步中…'; }
  try {
    const response = await fetch(`${CLOUDFLARE_WORKER_URL}/api/cron-sync`, { method: 'POST' });
    const result = await response.json();
    if (!response.ok || !result.success) throw new Error(result.error || `HTTP ${response.status}`);
    if (!automatic) toast(`Notion 生活標籤同步完成${Number.isFinite(result.updatedCount) ? `，更新 ${result.updatedCount} 項` : ''}。`);
    return true;
  } catch (error) {
    console.warn('Notion 生活標籤同步失敗:', error);
    if (!automatic) toast(`Notion 同步失敗：${error.message || '請檢查網路後重試'}`);
    return false;
  } finally {
    notionLifeSyncInFlight = false;
    if (button) { button.disabled = false; button.textContent = '同步 Notion'; }
  }
}

function recordDeletedKey(prefix, id) {
  if (!prefix || !id) return;
  const key = `${prefix}:${id}`;
  state.deletedKeys = Array.isArray(state.deletedKeys) ? state.deletedKeys : [];
  if (!state.deletedKeys.includes(key)) {
    state.deletedKeys.push(key);
    if (state.deletedKeys.length > 500) state.deletedKeys = state.deletedKeys.slice(-500);
  }
  try { localStorage.setItem('wm_pending_delete_v1', '1'); } catch (_) {}
}

function hasPendingDeletionTombstones(target = state) {
  try {
    if (localStorage.getItem('wm_pending_delete_v1') === '1') return true;
  } catch (_) {}
  return false;
}

function hydrateCloudImageUrls(rootState) {
  if (!rootState || typeof rootState !== 'object') return;
  const expand = val => (typeof val === 'string' && val.startsWith('/api/image/'))
    ? `${CLOUDFLARE_WORKER_URL}${val}?v=2`
    : val;
  (rootState.items || []).forEach(it => {
    if (!it) return;
    if (it.image) it.image = expand(it.image);
    if (it.imageBack) it.imageBack = expand(it.imageBack);
  });
  (rootState.wishlist || []).forEach(w => { if (w && w.image) w.image = expand(w.image); });
  (rootState.styleGallery || []).forEach(g => { if (g && g.image) g.image = expand(g.image); });
  (rootState.haircuts || []).forEach(h => { if (h && h.image) h.image = expand(h.image); });
  if (rootState.profile?.avatar) rootState.profile.avatar = expand(rootState.profile.avatar);
}

async function computeVersionedImageId(prefix, dataUri) {
  const digest = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(dataUri));
  const hash = Array.from(new Uint8Array(digest), b => b.toString(16).padStart(2, '0')).join('').slice(0, 16);
  return `${prefix}_${hash}`;
}

async function offloadDataUriField(obj, fieldKey, idPrefix, uploadedImageIds, imagesToUpload) {
  if (!obj || typeof obj[fieldKey] !== 'string' || !obj[fieldKey].startsWith('data:')) return;
  const data = obj[fieldKey];
  const imgId = await computeVersionedImageId(idPrefix, data);
  if (!uploadedImageIds.has(imgId)) imagesToUpload.push({ id: imgId, data });
  obj[fieldKey] = `/api/image/${imgId}`;
}

async function cloudFetch(url, options = {}, retries = 1) {
  let lastErr;
  for (let attempt = 0; attempt <= retries; attempt++) {
    try {
      return await fetch(url, options);
    } catch (err) {
      lastErr = err;
      const msg = String(err?.message || err || '');
      const isNetworkDrop = err?.name === 'TypeError' || /load failed|failed to fetch|network/i.test(msg);
      if (!isNetworkDrop || attempt >= retries) throw err;
      await new Promise(res => setTimeout(res, 400 * (attempt + 1)));
    }
  }
  throw lastErr;
}

async function fetchCloudStateRaw() {
  const response = await cloudFetch(`${CLOUDFLARE_WORKER_URL}/api/state`, { cache: 'no-store' }, 1);
  if (!response.ok) throw new Error(`Cloud state HTTP ${response.status}`);
  return response.json();
}

async function checkCloudSyncSafety(localState = state, preFetchedRemote = null) {
  if (!navigator.onLine) return { safe: false, offline: true, message: '離線編輯中；恢復網路後再檢查' };
  try {
    const remote = preFetchedRemote || await fetchCloudStateRaw();
    const local = localState || {};
    const acceptedForceAt = Number(localStorage.getItem('wm_cloud_accepted_force_at_v1') || local.forceUpdateAt || 0);
    if (remote.forceUpdateAt && Number(remote.forceUpdateAt) > acceptedForceAt) {
      return {
        safe: false,
        forced: true,
        remote,
        message: '偵測到雲端有較新更新，準備執行無損融合。'
      };
    }
    const issues = [];
    const localItems = Array.isArray(local.items) ? local.items : [];
    const remoteItems = Array.isArray(remote.items) ? remote.items : [];
    const localIds = new Set(localItems.map(item => item.id));
    const deletedSet = new Set(local.deletedItemIds || state.deletedItemIds || []);
    const missingCloudItems = remoteItems.filter(item => !localIds.has(item.id) && !deletedSet.has(item.id));
    if (missingCloudItems.length) issues.push(`雲端多 ${missingCloudItems.length} 件單品`);
    const photoCount = items => items.reduce((n, item) => n + (item.image ? 1 : 0) + (item.imageBack ? 1 : 0), 0);
    const localPhotos = photoCount(localItems);
    const remotePhotos = photoCount(remoteItems);
    if (remotePhotos > localPhotos && deletedSet.size === 0) issues.push(`雲端多 ${remotePhotos - localPhotos} 個照片參照`);
    const delKeySet = new Set(local.deletedKeys || state.deletedKeys || []);
    const keyMap = { ootdHistory: 'ootd', wishlist: 'wishlist', styleGallery: 'styleGallery', haircuts: 'haircut', skincare: 'skincare' };
    for (const [key, label] of [['ootdHistory', '歷史穿搭'], ['wishlist', '想買清單'], ['styleGallery', '風格圖庫'], ['haircuts', '理髮紀錄'], ['skincare', '膚況保養'], ['consumables', '生活耗材'], ['sandboxItems', '沙盒單品'], ['sandboxes', '沙盒']]) {
      const prefix = keyMap[key];
      const localCount = Array.isArray(local[key]) ? local[key].length : 0;
      const remoteArr = Array.isArray(remote[key]) ? remote[key] : [];
      const activeRemoteCount = prefix
        ? remoteArr.filter(entry => !delKeySet.has(`${prefix}:${entry?.id || entry?.date}`)).length
        : remoteArr.length;
      if (activeRemoteCount > localCount) issues.push(`雲端${label}較多 (${activeRemoteCount} / 本機 ${localCount})`);
    }
    const remoteHasInlineBlobs = Boolean(
      (remote.styleGallery || []).some(g => String(g?.image || '').startsWith('data:')) ||
      (remote.wishlist || []).some(w => String(w?.image || '').startsWith('data:')) ||
      (remote.haircuts || []).some(h => String(h?.image || '').startsWith('data:')) ||
      String(remote.profile?.avatar || '').startsWith('data:')
    );
    if (issues.length) return { safe: false, mergeable: true, issues, remote, message: issues.join('；') };
    return { safe: true, remote, remoteHasInlineBlobs };
  } catch (error) {
    console.warn('Cloud sync safety check failed:', error);
    return { safe: false, networkError: true, message: '無法確認雲端資料；將自動重試' };
  }
}

async function cloudSyncFingerprint(source = state) {
  const copy = JSON.parse(JSON.stringify(source || {}));
  delete copy.updatedAt; delete copy.syncMeta; delete copy.geminiApiKey; delete copy.forceUpdateAt; delete copy.forceUpdateReason;
  delete copy.deletedItemIds; delete copy.deletedKeys;
  if (copy.profile?.weather && typeof copy.profile.weather === 'object') {
    delete copy.profile.weather.current;
    delete copy.profile.weather.updatedAt;
    delete copy.profile.weather.detailCache;
  }
  const canonicalPrefix = `${CLOUDFLARE_WORKER_URL}/api/image/`;
  const stable = value => {
    if (Array.isArray(value)) return value.map(stable);
    if (typeof value === 'string') {
      if (value.startsWith(canonicalPrefix)) return `/api/image/${value.slice(canonicalPrefix.length).split('?')[0]}`;
      if (value.startsWith('/api/image/')) return value.split('?')[0];
      return value;
    }
    if (value && typeof value === 'object') {
      return Object.fromEntries(Object.keys(value).sort().map(k => [k, stable(value[k])]));
    }
    return value;
  };
  const bytes = new TextEncoder().encode(JSON.stringify(stable(copy)));
  const digest = await crypto.subtle.digest('SHA-256', bytes);
  return Array.from(new Uint8Array(digest), b => b.toString(16).padStart(2, '0')).join('');
}

function scheduleAutoCloudSync(delay = 4000) {
  if (!cloudAutoSyncReady) return;
  try { localStorage.setItem(CLOUD_SYNC_PENDING_KEY, '1'); } catch (_) {}
  setCloudSyncStatus(navigator.onLine ? 'pending' : 'offline');
  clearTimeout(cloudAutoSyncTimer);
  if (!navigator.onLine) return;
  cloudAutoSyncTimer = setTimeout(runAutoCloudSync, delay);
}

async function runAutoCloudSync() {
  if (!cloudAutoSyncReady || cloudAutoSyncInFlight || !navigator.onLine) {
    if (!navigator.onLine && localStorage.getItem(CLOUD_SYNC_PENDING_KEY) === '1') setCloudSyncStatus('offline');
    return;
  }
  cloudAutoSyncInFlight = true;
  setCloudSyncStatus('syncing');
  let allowFollowup = true;
  let retryScheduled = false;
  try {
    const snapshot = JSON.parse(JSON.stringify(state));
    const fingerprint = await cloudSyncFingerprint(snapshot);
    const pendingDeletions = hasPendingDeletionTombstones(snapshot);
    if (fingerprint === cloudLastFingerprint && !pendingDeletions) {
      localStorage.removeItem(CLOUD_SYNC_PENDING_KEY);
      localStorage.removeItem(CLOUD_SYNC_RETRY_COUNT_KEY);
      localStorage.removeItem(CLOUD_SYNC_SAFETY_KEY);
      setCloudSyncStatus('synced');
      return;
    }
    const safety = await checkCloudSyncSafety(snapshot);
    if (!safety.safe) {
      if (safety.offline) {
        allowFollowup = false;
        setCloudSyncStatus('offline');
        return;
      }
      if ((safety.forced || safety.mergeable) && safety.remote) {
        // 無損雙向增量融合（尊重本地刪除墓碑與未上傳變更），融合完再一次性寫入雲端，絕不卡死或覆蓋
        await applyCloudForceUpdateMerge(safety.remote, { silent: true, uploadBack: false });
      } else {
        throw new Error(safety.message || '無法連線雲端');
      }
    }
    localStorage.removeItem(CLOUD_SYNC_SAFETY_KEY);
    const mergedSnapshot = JSON.parse(JSON.stringify(state));
    const ok = await backupWardrobeToCloud({ silent: true, stateSnapshot: mergedSnapshot, safetyChecked: true });
    if (!ok) throw new Error(backupWardrobeToCloud.lastError || 'Cloud upload failed');
    cloudLastFingerprint = await cloudSyncFingerprint(state);
    localStorage.setItem(CLOUD_SYNC_FINGERPRINT_KEY, cloudLastFingerprint);
    localStorage.setItem(CLOUD_SYNC_LAST_AT_KEY, String(Date.now()));
    localStorage.removeItem(CLOUD_SYNC_PENDING_KEY);
    localStorage.removeItem(CLOUD_SYNC_RETRY_COUNT_KEY);
    setCloudSyncStatus('synced');
  } catch (err) {
    console.warn('Automatic cloud sync failed; retry will use backoff:', err);
    try { localStorage.setItem(CLOUD_SYNC_PENDING_KEY, '1'); } catch (_) {}
    setCloudSyncStatus(navigator.onLine ? 'error' : 'offline', err?.message ? `保留變更，將自動重試：${err.message}` : undefined);
    allowFollowup = false;
    clearTimeout(cloudAutoSyncTimer);
    if (navigator.onLine) {
      const retryCount = Math.min((Number(localStorage.getItem(CLOUD_SYNC_RETRY_COUNT_KEY)) || 0) + 1, 6);
      try { localStorage.setItem(CLOUD_SYNC_RETRY_COUNT_KEY, String(retryCount)); } catch (_) {}
      const retryDelay = Math.min(60 * 1000 * (2 ** (retryCount - 1)), 15 * 60 * 1000);
      cloudAutoSyncTimer = setTimeout(runAutoCloudSync, retryDelay);
      retryScheduled = true;
    }
  } finally {
    cloudAutoSyncInFlight = false;
    if (allowFollowup && !retryScheduled) {
      try {
        const currentFingerprint = await cloudSyncFingerprint(state);
        if (currentFingerprint !== cloudLastFingerprint || hasPendingDeletionTombstones(state)) {
          scheduleAutoCloudSync(800);
        }
      } catch (_) {}
    }
  }
}

async function syncEverythingToCloud() {
  if (!navigator.onLine) { setCloudSyncStatus('offline'); return; }
  const button = document.getElementById('btnSyncLifeConsumables');
  const spinIcon = document.getElementById('iconSyncLifeSpin');
  if (button) button.disabled = true;
  if (spinIcon) spinIcon.classList.add('spinning');
  setCloudSyncStatus('syncing', '正在雙向對齊生活紀錄、Notion 與衣櫥…');
  try {
    localStorage.removeItem(CLOUD_SYNC_SAFETY_KEY);
    // 並行擷取遠端狀態與 Notion 耗材／生活標籤，消除串行等待時間
    const [remoteRes] = await Promise.allSettled([
      fetchCloudStateRaw(),
      syncLifeConsumablesWithCloud({ silent: true, skipAudit: true }),
      syncNotionLifeTags({ automatic: true })
    ]);
    if (remoteRes.status !== 'fulfilled') {
      throw remoteRes.reason || new Error('讀取雲端狀態失敗');
    }
    const safety = await checkCloudSyncSafety(state, remoteRes.value);
    if (!safety.safe) {
      if ((safety.forced || safety.mergeable) && safety.remote) {
        setCloudSyncStatus('syncing', '正在進行無損雙向融合…');
        await applyCloudForceUpdateMerge(safety.remote, { silent: true, uploadBack: false });
      } else {
        throw new Error(safety.message || '無法確認雲端資料');
      }
    }
    const ok = await backupWardrobeToCloud({ silent: true, safetyChecked: true });
    if (!ok) throw new Error(backupWardrobeToCloud.lastError || '衣櫥資料上傳失敗');
    cloudLastFingerprint = await cloudSyncFingerprint(state);
    localStorage.setItem(CLOUD_SYNC_FINGERPRINT_KEY, cloudLastFingerprint);
    localStorage.setItem(CLOUD_SYNC_LAST_AT_KEY, String(Date.now()));
    localStorage.removeItem(CLOUD_SYNC_PENDING_KEY);
    localStorage.removeItem(CLOUD_SYNC_RETRY_COUNT_KEY);
    setCloudSyncStatus('synced');
    toast('已完成雙向無損同步（Notion、生活紀錄與衣櫥皆已一致）');
  } catch (err) {
    localStorage.setItem(CLOUD_SYNC_PENDING_KEY, '1');
    setCloudSyncStatus(navigator.onLine ? 'error' : 'offline', err?.message ? `請稍後重試：${err.message}` : undefined);
  } finally {
    if (button) button.disabled = false;
    if (spinIcon) spinIcon.classList.remove('spinning');
  }
}

async function syncLifeConsumablesWithCloud(options = {}) {
  const spinIcon = document.getElementById('iconSyncLifeSpin');
  if (spinIcon) spinIcon.classList.add('spinning');

  try {
    const clientItems = {
      '洗衣服': state.laundry?.lastWashDate || null,
      '洗床單枕頭套/棉被': state.consumables?.find(c => c.id === 'sheets')?.startDate || state.consumables?.find(c => c.id === 'sheets')?.history?.[0]?.date || null,
      '換電動牙刷頭': state.consumables?.find(c => c.id === 'toothbrush')?.startDate || state.consumables?.find(c => c.id === 'toothbrush')?.history?.[0]?.date || null,
      '換刮鬍刀片': state.consumables?.find(c => c.id === 'razor')?.startDate || state.consumables?.find(c => c.id === 'razor')?.history?.[0]?.date || null,
    };
    const clientUpdatedAt = {
      '洗衣服': Number(state.syncMeta?.consumables?.laundry) || 0,
      '洗床單枕頭套/棉被': Number(state.syncMeta?.consumables?.sheets) || 0,
      '換電動牙刷頭': Number(state.syncMeta?.consumables?.toothbrush) || 0,
      '換刮鬍刀片': Number(state.syncMeta?.consumables?.razor) || 0,
    };

    const res = await fetch(`${CLOUDFLARE_WORKER_URL}/api/sync-consumables`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ items: clientItems, updatedAt: clientUpdatedAt })
    });

    if (!res.ok) throw new Error('雲端回應失敗: ' + res.status);
    const data = await res.json();
    if (!data.success) throw new Error(data.error || '同步失敗');

    const resolved = data.resolved || {};
    const resolvedUpdatedAt = data.resolvedUpdatedAt || {};
    let changed = false;

    // 1. 洗衣服
    if (resolved['洗衣服'] && resolved['洗衣服'] !== state.laundry?.lastWashDate) {
      if (!state.laundry) state.laundry = { lastWashDate: todayStr(), cycleDays: 2, snoozedUntil: null, history: [] };
      state.laundry.lastWashDate = resolved['洗衣服'];
      if (!state.laundry.history) state.laundry.history = [];
      if (!state.laundry.history.some(h => (typeof h === 'string' ? h : h.date) === resolved['洗衣服'])) {
        state.laundry.history.unshift(resolved['洗衣服']);
      }
      changed = true;
    }

    // 2. 洗床單枕頭套/棉被
    const cSheets = state.consumables?.find(c => c.id === 'sheets');
    if (cSheets && resolved['洗床單枕頭套/棉被']) {
      if (cSheets.startDate !== resolved['洗床單枕頭套/棉被']) {
        cSheets.startDate = resolved['洗床單枕頭套/棉被'];
        if (!cSheets.history) cSheets.history = [];
        if (!cSheets.history.some(h => (typeof h === 'string' ? h : h.date) === resolved['洗床單枕頭套/棉被'])) {
          cSheets.history.unshift({ date: resolved['洗床單枕頭套/棉被'], cycleDays: cSheets.cycleDays });
        }
        changed = true;
      }
    }

    // 3. 換電動牙刷頭
    const cToothbrush = state.consumables?.find(c => c.id === 'toothbrush');
    if (cToothbrush && resolved['換電動牙刷頭']) {
      if (cToothbrush.startDate !== resolved['換電動牙刷頭']) {
        cToothbrush.startDate = resolved['換電動牙刷頭'];
        if (!cToothbrush.history) cToothbrush.history = [];
        if (!cToothbrush.history.some(h => (typeof h === 'string' ? h : h.date) === resolved['換電動牙刷頭'])) {
          cToothbrush.history.unshift({ date: resolved['換電動牙刷頭'], cycleDays: cToothbrush.cycleDays });
        }
        changed = true;
      }
    }

    // 4. 換刮鬍刀片
    const cRazor = state.consumables?.find(c => c.id === 'razor');
    if (cRazor && resolved['換刮鬍刀片']) {
      if (cRazor.startDate !== resolved['換刮鬍刀片']) {
        cRazor.startDate = resolved['換刮鬍刀片'];
        if (!cRazor.history) cRazor.history = [];
        if (!cRazor.history.some(h => (typeof h === 'string' ? h : h.date) === resolved['換刮鬍刀片'])) {
          cRazor.history.unshift({ date: resolved['換刮鬍刀片'], cycleDays: cRazor.cycleDays });
        }
        changed = true;
      }
    }

    if (changed) {
      renderConsumables();
      if (typeof renderHome === 'function') renderHome();
      if (typeof renderLaundryOverview === 'function') renderLaundryOverview();
    }

    // 同步結果的版本時間一併保存；這些欄位不顯示在介面。
    state.syncMeta = state.syncMeta || { consumables: {} };
    state.syncMeta.consumables = state.syncMeta.consumables || {};
    const syncKeyMap = {
      '洗衣服': 'laundry',
      '洗床單枕頭套/棉被': 'sheets',
      '換電動牙刷頭': 'toothbrush',
      '換刮鬍刀片': 'razor',
    };
    for (const [label, key] of Object.entries(syncKeyMap)) {
      if (Number(resolvedUpdatedAt[label]) > 0) state.syncMeta.consumables[key] = Number(resolvedUpdatedAt[label]);
    }
    if (changed || Object.keys(resolvedUpdatedAt).length) saveState({ action: '生活紀錄雙向同步', skipSyncTimestampUpdate: true });

    let auditText = '';
    if (!options.skipAudit && !options.silent) {
      auditText = '四項生活紀錄已核對更新';
    }

    const updatedNotionText = data.updatedNotion?.length ? `已更新 Notion：${data.updatedNotion.join('、')}` : '';
    const updatedClientText = data.updatedClient?.length ? `已自 Notion 更新：${data.updatedClient.join('、')}` : '';
    const syncText = [updatedNotionText, updatedClientText].filter(Boolean).join('；') || '四項生活紀錄已比對';
    if (!options.silent) toast(`${syncText}。${auditText}`);
    return true;
  } catch (err) {
    console.error('生活耗材同步失敗:', err);
    if (!options.silent) toast('同步失敗，請檢查網路連線');
    return false;
  } finally {
    if (spinIcon) spinIcon.classList.remove('spinning');
  }
}

async function importLaundryHistoryFromNotion() {
  const button = document.getElementById('btnImportLaundryHistory');
  if (button) button.disabled = true;
  try {
    toast('正在掃描 Notion 全部日記中的洗衣標籤…');
    const res = await fetch(`${CLOUDFLARE_WORKER_URL}/api/laundry-history-import`, { cache: 'no-store' });
    const data = await res.json();
    if (!res.ok || !data.success || !Array.isArray(data.dates)) {
      throw new Error(data.error || `後端回應失敗：${res.status}`);
    }

    const existing = laundryHistoryDates();
    const missingDates = data.dates.filter(date => /^\d{4}-\d{2}-\d{2}$/.test(date) && !existing.has(date));
    const sortedMissingDates = missingDates.slice().sort();
    const preview = sortedMissingDates.slice(0, 12).map(date => formatDayWithWeekday(date)).join('、');
    const previewText = preview || '本機已包含這些日期，仍會與雲端現有歷史合併並重新驗證。';

    openConfirm(
      '單向匯入 Notion 洗衣歷史',
      `掃描了 ${data.scanned} 篇日記，找到 ${data.count} 個不同洗衣日期。本機目前缺少 ${missingDates.length} 天：<br><br>${previewText}${missingDates.length > 12 ? `<br>…另有 ${missingDates.length - 12} 天` : ''}<br><br>確認後會以雲端資料為底，合併 Notion 的所有洗衣日期並回讀驗證；不會修改 Notion 日記、衣物洗滌紀錄或其他雲端資料欄位。`,
      [
        { label: '取消', kind: 'secondary', returnTo: 'modal-settings' },
        {
          label: missingDates.length ? `補登 ${missingDates.length} 天` : `核對並同步 ${data.count} 天`,
          kind: 'primary',
          returnTo: 'modal-settings',
          onClick: async () => {
            try {
              // 以雲端現有狀態為底，只合併 Notion 日期；絕不拿本機整份舊狀態覆蓋雲端。
              const cloudRes = await fetch(`${CLOUDFLARE_WORKER_URL}/api/state`, { cache: 'no-store' });
              if (!cloudRes.ok) throw new Error('讀取雲端狀態失敗');
              const cloudState = await cloudRes.json();
              if (!cloudState || !Array.isArray(cloudState.items)) throw new Error('雲端狀態格式不正確');
              if (!cloudState.laundry || typeof cloudState.laundry !== 'object') {
                cloudState.laundry = { lastWashDate: null, cycleDays: 2, snoozedUntil: null, history: [] };
              }

              const cloudHistory = Array.isArray(cloudState.laundry.history) ? cloudState.laundry.history : [];
              const merged = new Map();
              const getDate = entry => typeof entry === 'string' ? entry : entry?.date;
              [...cloudHistory, ...(Array.isArray(state.laundry?.history) ? state.laundry.history : [])].forEach(entry => {
                const date = getDate(entry);
                if (date && /^\d{4}-\d{2}-\d{2}$/.test(date) && !merged.has(date)) merged.set(date, entry);
              });
              data.dates.forEach(date => {
                if (/^\d{4}-\d{2}-\d{2}$/.test(date) && !merged.has(date)) merged.set(date, date);
              });
              cloudState.laundry.history = [...merged.entries()]
                .sort((a, b) => b[0].localeCompare(a[0]))
                .map(([, entry]) => entry);

              const latestDate = [...merged.keys()].sort().at(-1) || null;
              const currentLastDate = cloudState.laundry.lastWashDate;
              cloudState.laundry.lastWashDate = [currentLastDate, latestDate].filter(Boolean).sort().at(-1) || null;

              const saveRes = await fetch(`${CLOUDFLARE_WORKER_URL}/api/state`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(cloudState)
              });
              if (!saveRes.ok) throw new Error('寫入雲端狀態失敗');

              // 本機也合併日期，讓目前畫面立即顯示；不回寫整份本機狀態。
              for (const date of merged.keys()) {
                if (!laundryHistoryDates().has(date)) recordLaundryEvent(date);
              }
              syncLatestLaundryDate();
              saveState({ action: '單向匯入 Notion 洗衣歷史' });
              renderAll();

              // 回讀驗證雲端確實保存了合併後的歷史。
              const verifyRes = await fetch(`${CLOUDFLARE_WORKER_URL}/api/state`, { cache: 'no-store' });
              if (!verifyRes.ok) throw new Error('寫入後回讀驗證失敗');
              const verifyState = await verifyRes.json();
              const verifyHistory = Array.isArray(verifyState?.laundry?.history) ? verifyState.laundry.history : [];
              const verifyDates = new Set(verifyHistory.map(getDate).filter(Boolean));
              if (data.dates.some(date => !verifyDates.has(date))) throw new Error('雲端回讀未包含全部 Notion 日期');
              toast(`單向匯入完成：Notion ${data.count} 個日期，雲端洗衣歷史共 ${verifyDates.size} 筆，已驗證。`);
            } catch (err) {
              console.error('單向匯入洗衣歷史失敗:', err);
              toast(`單向匯入失敗：${err.message || '請稍後重試'}`);
            }
          }
        }
      ]
    );
  } catch (err) {
    console.error('Notion 洗衣歷史補登失敗:', err);
    toast(`補登失敗：${err.message || '請檢查網路或 Notion 後端設定'}`);
  } finally {
    if (button) button.disabled = false;
  }
}

async function backupWardrobeToCloud(options = {}) {
  backupWardrobeToCloud.lastError = '';
  const silent = !!options.silent;
  if (!silent) toast('正在同步備份至 Cloudflare...');
  try {
    let textData = JSON.parse(JSON.stringify(options.stateSnapshot || state));
    if (!options.safetyChecked) {
      const safety = await checkCloudSyncSafety(textData);
      if (!safety.safe) {
        if (safety.offline) {
          setCloudSyncStatus('offline');
          backupWardrobeToCloud.lastError = '目前處於離線狀態';
          return false;
        }
        if ((safety.forced || safety.mergeable) && safety.remote) {
          await applyCloudForceUpdateMerge(safety.remote, { silent: true, uploadBack: false });
          textData = JSON.parse(JSON.stringify(state));
        } else {
          backupWardrobeToCloud.lastError = safety.message || '無法確認雲端狀態';
          setCloudSyncStatus('error', safety.message);
          if (!silent) toast(safety.message || '無法確認雲端狀態，已暫停上傳');
          return false;
        }
      }
    }
    const imagesToUpload = [];
    const uploadedImageIds = new Set();
    try {
      const savedIds = JSON.parse(localStorage.getItem('wm_cloud_uploaded_images_v1') || '[]');
      if (Array.isArray(savedIds)) savedIds.forEach(id => uploadedImageIds.add(id));
    } catch (_) {}

    // 全面將所有區域圖片抽離為獨立 /api/image/<hash> 檔，徹底瘦身 app_state_text
    for (const it of (textData.items || [])) {
      await offloadDataUriField(it, 'image', it.id, uploadedImageIds, imagesToUpload);
      await offloadDataUriField(it, 'imageBack', `${it.id}_back`, uploadedImageIds, imagesToUpload);
    }
    for (const w of (textData.wishlist || [])) {
      await offloadDataUriField(w, 'image', `wish_${w.id || uid()}`, uploadedImageIds, imagesToUpload);
    }
    for (const g of (textData.styleGallery || [])) {
      await offloadDataUriField(g, 'image', `style_${g.id || uid()}`, uploadedImageIds, imagesToUpload);
    }
    for (const h of (textData.haircuts || [])) {
      await offloadDataUriField(h, 'image', `hair_${h.id || uid()}`, uploadedImageIds, imagesToUpload);
    }
    if (textData.profile?.avatar) {
      await offloadDataUriField(textData.profile, 'avatar', 'profile_avatar', uploadedImageIds, imagesToUpload);
    }

    // 分批上傳圖片（每次最多 4 張），避免手機瀏覽器並行過多連線逾時
    for (let idx = 0; idx < imagesToUpload.length; idx += 4) {
      const chunk = imagesToUpload.slice(idx, idx + 4);
      await Promise.all(chunk.map(async img => {
        const imageRes = await cloudFetch(`${CLOUDFLARE_WORKER_URL}/api/image/${img.id}`, {
          method: 'POST',
          headers: { 'Content-Type': 'text/plain' },
          body: img.data
        }, 1);
        if (!imageRes.ok) throw new Error(`照片上傳失敗(${imageRes.status})：${img.id}`);
        uploadedImageIds.add(img.id);
      }));
    }
    if (imagesToUpload.length) {
      try {
        localStorage.setItem('wm_cloud_uploaded_images_v1', JSON.stringify(Array.from(uploadedImageIds).slice(-2000)));
      } catch (_) {}
    }

    const postStatePayload = async (payloadObj, forceDelete) => {
      const bodyPayload = forceDelete ? { ...payloadObj, allowDeletion: true } : payloadObj;
      return cloudFetch(`${CLOUDFLARE_WORKER_URL}/api/state${forceDelete ? '?force=1' : ''}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(bodyPayload)
      }, 1);
    };

    const hasDeletions = hasPendingDeletionTombstones(textData) || !!options.allowDeletion;
    let stateRes = await postStatePayload(textData, hasDeletions);
    if (stateRes.status === 409 && !options._retried409) {
      // 競態衝突：先取回雲端最新版無損融合後重試一次，避免任何覆蓋或失敗
      const latestRemote = await fetchCloudStateRaw();
      await applyCloudForceUpdateMerge(latestRemote, { silent: true, uploadBack: false });
      return await backupWardrobeToCloud({ ...options, stateSnapshot: state, safetyChecked: true, _retried409: true });
    }
    if (!stateRes.ok) {
      let detail = '';
      try { detail = (await stateRes.text()).slice(0, 500); } catch (_) {}
      throw new Error(`文字狀態儲存失敗 HTTP ${stateRes.status}${detail ? ': ' + detail : ''}`);
    }
    // 將瘦身後的 /api/image/... 網址（帶域名）同步回本機 state，確保本地也保持輕量
    const hydratedCopy = JSON.parse(JSON.stringify(textData));
    hydrateCloudImageUrls(hydratedCopy);
    const syncUrlField = (localArr, hydratedArr, key) => {
      if (!Array.isArray(localArr) || !Array.isArray(hydratedArr)) return;
      const map = new Map(hydratedArr.map(x => [x?.id, x?.[key]]));
      localArr.forEach(x => { if (x && map.has(x.id) && typeof x[key] === 'string' && x[key].startsWith('data:')) x[key] = map.get(x.id); });
    };
    syncUrlField(state.items, hydratedCopy.items, 'image');
    syncUrlField(state.items, hydratedCopy.items, 'imageBack');
    syncUrlField(state.wishlist, hydratedCopy.wishlist, 'image');
    syncUrlField(state.styleGallery, hydratedCopy.styleGallery, 'image');
    syncUrlField(state.haircuts, hydratedCopy.haircuts, 'image');
    if (state.profile?.avatar?.startsWith('data:') && hydratedCopy.profile?.avatar) {
      state.profile.avatar = hydratedCopy.profile.avatar;
    }
    if (hasDeletions) {
      try { localStorage.removeItem('wm_pending_delete_v1'); } catch (_) {}
    }

    if (!silent) toast('雲端備份成功！已同步至 Cloudflare');
    return true;
  } catch (err) {
    console.error('雲端備份失敗:', err);
    backupWardrobeToCloud.lastError = err?.message || '網路或伺服器錯誤';
    if (!silent) toast('雲端備份失敗：' + err.message);
    return false;
  }
}

async function applyCloudForceUpdateMerge(cloudState, { silent = false, uploadBack = true } = {}) {
  if (!silent) toast('正在下載並融合雲端更新內容…');
  try {
    if (!cloudState) {
      cloudState = await fetchCloudStateRaw();
    }
    if (!cloudState || !Array.isArray(cloudState.items)) throw new Error('雲端資料格式不正確');

    try {
      localStorage.setItem('wm_safety_backup_before_sync_v1', JSON.stringify(state));
    } catch (_) {}

    hydrateCloudImageUrls(cloudState);

    const localItems = Array.isArray(state.items) ? state.items : [];
    const cloudItems = Array.isArray(cloudState.items) ? cloudState.items : [];
    const localMap = new Map(localItems.map(i => [String(i.id), i]));
    const cloudMap = new Map(cloudItems.map(i => [String(i.id), i]));
    const deletedSet = new Set([...(state.deletedItemIds || []), ...(cloudState.deletedItemIds || [])].map(String));
    const delKeySet = new Set([...(state.deletedKeys || []), ...(cloudState.deletedKeys || [])].map(String));
    state.deletedItemIds = Array.from(deletedSet).slice(-500);
    state.deletedKeys = Array.from(delKeySet).slice(-500);
    const mergedItems = [];
    const newlyAddedFromCloud = [];

    cloudItems.forEach(cItem => {
      const cId = String(cItem.id);
      if (deletedSet.has(cId)) return;
      if (localMap.has(cId)) {
        const lItem = localMap.get(cId);
        const merged = Object.assign({}, cItem);
        if (lItem.wearCount !== undefined && lItem.wearCount > (cItem.wearCount || 0)) merged.wearCount = lItem.wearCount;
        if (lItem.totalWearCount !== undefined && lItem.totalWearCount > (cItem.totalWearCount || 0)) merged.totalWearCount = lItem.totalWearCount;
        if (lItem.lastWornDate && (!cItem.lastWornDate || lItem.lastWornDate > cItem.lastWornDate)) merged.lastWornDate = lItem.lastWornDate;
        if (lItem.wornToday) merged.wornToday = lItem.wornToday;
        if (lItem.wearHistory && Array.isArray(lItem.wearHistory) && lItem.wearHistory.length > (cItem.wearHistory?.length || 0)) {
          merged.wearHistory = lItem.wearHistory;
        }
        if (lItem.material && !cItem.material) merged.material = lItem.material;
        if (lItem.careTier && !cItem.careTier) merged.careTier = lItem.careTier;
        if (lItem.modifiedAt && (!cItem.modifiedAt || lItem.modifiedAt > cItem.modifiedAt)) {
          Object.assign(merged, {
            name: lItem.name || merged.name,
            category: lItem.category || merged.category,
            tags: lItem.tags || merged.tags,
            notes: lItem.notes !== undefined ? lItem.notes : merged.notes,
            material: lItem.material || merged.material,
            careTier: lItem.careTier || merged.careTier,
            materialEditedByUser: lItem.materialEditedByUser ?? merged.materialEditedByUser,
            status: lItem.status || merged.status,
            restingSince: lItem.restingSince !== undefined ? lItem.restingSince : merged.restingSince,
            basketAt: lItem.basketAt !== undefined ? lItem.basketAt : merged.basketAt,
            lastWashedDate: lItem.lastWashedDate || merged.lastWashedDate,
            washHistory: (Array.isArray(lItem.washHistory) && lItem.washHistory.length >= (merged.washHistory?.length || 0)) ? lItem.washHistory : merged.washHistory,
            modifiedAt: lItem.modifiedAt
          });
          if (lItem.image && !lItem.image.startsWith('/api/image/')) merged.image = lItem.image;
          if (lItem.imageBack !== undefined) merged.imageBack = lItem.imageBack;
        } else if (lItem.status && lItem.status !== cItem.status && (lItem.wearCount || 0) >= (cItem.wearCount || 0)) {
          merged.status = lItem.status;
          merged.restingSince = lItem.restingSince;
          merged.basketAt = lItem.basketAt;
        }
        mergedItems.push(merged);
      } else {
        mergedItems.push(cItem);
        newlyAddedFromCloud.push(cItem.id);
      }
    });

    let localHadUnuploaded = false;
    localItems.forEach(lItem => {
      const lId = String(lItem.id);
      if (deletedSet.has(lId)) return;
      if (!cloudMap.has(lId)) {
        mergedItems.push(lItem);
        localHadUnuploaded = true;
      }
    });

    const ootdMap = new Map();
    (cloudState.ootdHistory || []).forEach(o => {
      if (o && o.date && !delKeySet.has(`ootd:${o.date}`)) ootdMap.set(o.date, o);
    });
    (state.ootdHistory || []).forEach(o => {
      if (o && o.date && !delKeySet.has(`ootd:${o.date}`)) ootdMap.set(o.date, o);
    });
    const mergedOotd = Array.from(ootdMap.values()).sort((a, b) => b.date.localeCompare(a.date));

    const mergeCollectionById = (cloudList, localList, tombstonePrefix = null) => {
      const map = new Map();
      (cloudList || []).forEach(item => {
        if (item && item.id) {
          if (tombstonePrefix && delKeySet.has(`${tombstonePrefix}:${item.id}`)) return;
          map.set(String(item.id), item);
        }
      });
      (localList || []).forEach(item => {
        if (item && item.id) {
          if (tombstonePrefix && delKeySet.has(`${tombstonePrefix}:${item.id}`)) return;
          map.set(String(item.id), item);
        }
      });
      return Array.from(map.values());
    };

    state.items = mergedItems;
    state.ootdHistory = mergedOotd;
    state.wishlist = mergeCollectionById(cloudState.wishlist, state.wishlist, 'wishlist');
    state.styleGallery = mergeCollectionById(cloudState.styleGallery, state.styleGallery, 'styleGallery');
    state.haircuts = mergeCollectionById(cloudState.haircuts, state.haircuts, 'haircut').sort((a, b) => (b.date || '').localeCompare(a.date || ''));
    state.skincare = mergeCollectionById(cloudState.skincare, state.skincare, 'skincare');
    state.sandboxes = mergeCollectionById(cloudState.sandboxes, state.sandboxes);
    state.sandboxItems = mergeCollectionById(cloudState.sandboxItems, state.sandboxItems);
    state.customCategories = mergeCollectionById(cloudState.customCategories, state.customCategories);

    if (cloudState.laundry && state.laundry) {
      const localHist = Array.isArray(state.laundry.history) ? state.laundry.history : [];
      const cloudHist = Array.isArray(cloudState.laundry.history) ? cloudState.laundry.history : [];
      const histDates = new Set();
      const unionHist = [];
      [...localHist, ...cloudHist].forEach(h => {
        const d = typeof h === 'string' ? h : h?.date;
        if (d && !histDates.has(d)) {
          histDates.add(d);
          unionHist.push(h);
        }
      });
      state.laundry.history = unionHist;
      const allDates = [...histDates].sort();
      if (allDates.length) state.laundry.lastWashDate = allDates[allDates.length - 1];
    }

    if (newlyAddedFromCloud.length > 0) {
      markNewItemIds(newlyAddedFromCloud);
    }

    if (cloudState.forceUpdateAt) {
      localStorage.setItem('wm_cloud_accepted_force_at_v1', String(cloudState.forceUpdateAt));
      state.forceUpdateAt = cloudState.forceUpdateAt;
    }

    normalizeLoadedState();
    saveState({ action: '融合雲端更新', skipHistory: true });
    renderAll();

    if (uploadBack && (localHadUnuploaded || localItems.length !== cloudItems.length || hasPendingDeletionTombstones(state))) {
      await backupWardrobeToCloud({ silent: true, stateSnapshot: state, safetyChecked: true });
    }

    cloudLastFingerprint = await cloudSyncFingerprint(state);
    localStorage.setItem(CLOUD_SYNC_FINGERPRINT_KEY, cloudLastFingerprint);
    localStorage.setItem(CLOUD_SYNC_LAST_AT_KEY, String(Date.now()));
    localStorage.removeItem(CLOUD_SYNC_PENDING_KEY);
    localStorage.removeItem(CLOUD_SYNC_SAFETY_KEY);
    setCloudSyncStatus('synced');

    const addMsg = newlyAddedFromCloud.length > 0 ? `，並新增 ${newlyAddedFromCloud.length} 件單品` : '';
    if (newlyAddedFromCloud.length > 0 || !silent) {
      toast(`已完成雲端增量更新（本機未上傳之單品與紀錄已完整保留${addMsg}）`);
    }
    if (!silent) closeModal();
    return true;
  } catch (err) {
    console.error('雲端融合更新失敗:', err);
    if (!silent) toast('融合更新失敗：' + err.message);
    setCloudSyncStatus(navigator.onLine ? 'error' : 'offline');
    return false;
  }
}

async function reconcileCloudSync() {
  if (!navigator.onLine) {
    if (localStorage.getItem(CLOUD_SYNC_PENDING_KEY) === '1') setCloudSyncStatus('offline');
    return;
  }
  if (cloudAutoSyncInFlight) return;

  try {
    const remote = await fetchCloudStateRaw();
    if (!remote || !Array.isArray(remote.items)) return;

    const remoteFingerprint = await cloudSyncFingerprint(remote);
    const localFingerprint = await cloudSyncFingerprint(state);
    const safety = await checkCloudSyncSafety(state, remote);
    const pendingUpload = localStorage.getItem(CLOUD_SYNC_PENDING_KEY) === '1' || hasPendingDeletionTombstones(state);

    if (!safety.safe && (safety.forced || safety.mergeable)) {
      await applyCloudForceUpdateMerge(remote, { silent: true, uploadBack: true });
    } else if (pendingUpload || localFingerprint !== remoteFingerprint || safety.remoteHasInlineBlobs) {
      scheduleAutoCloudSync(300);
    } else {
      cloudLastFingerprint = localFingerprint;
      localStorage.setItem(CLOUD_SYNC_FINGERPRINT_KEY, cloudLastFingerprint);
      localStorage.removeItem(CLOUD_SYNC_PENDING_KEY);
      localStorage.removeItem(CLOUD_SYNC_SAFETY_KEY);
      setCloudSyncStatus('synced');
    }
  } catch (err) {
    console.warn('Startup cloud reconcile check failed:', err);
    if (localStorage.getItem(CLOUD_SYNC_PENDING_KEY) === '1') {
      setCloudSyncStatus(navigator.onLine ? 'pending' : 'offline');
    }
  }
}

function recoverFromSafetyBackup({ silent = false } = {}) {
  try {
    const raw = localStorage.getItem('wm_safety_backup_before_sync_v1');
    if (!raw) {
      if (!silent) toast('本機尚無同步前的安全快照備份');
      return 0;
    }
    const safety = JSON.parse(raw);
    if (!safety || typeof safety !== 'object') {
      if (!silent) toast('快照格式不正確');
      return 0;
    }
    const existingDates = new Set((state.ootdHistory || []).map(o => o.date));
    let recoveredCount = 0;
    const candidates = [];
    if (Array.isArray(safety.ootdHistory)) {
      candidates.push(...safety.ootdHistory);
    }
    if (safety.today && safety.today.date && ALL_SLOTS.some(s => safety.today[s])) {
      candidates.push(safety.today);
    }
    candidates.forEach(entry => {
      if (entry && entry.date && !existingDates.has(entry.date) && ALL_SLOTS.some(s => entry[s])) {
        state.ootdHistory.push(JSON.parse(JSON.stringify(entry)));
        existingDates.add(entry.date);
        recoveredCount++;
      }
    });
    if (recoveredCount > 0) {
      state.ootdHistory.sort((a, b) => b.date.localeCompare(a.date));
      saveState({ action: `找回 ${recoveredCount} 筆同步前穿搭` });
      renderAll();
      toast(`已成功找回 ${recoveredCount} 筆同步前的穿搭紀錄`);
      scheduleAutoCloudSync(500);
      return recoveredCount;
    } else {
      if (!silent) toast('快照中無缺漏之穿搭紀錄（目前紀錄已完整）');
      return 0;
    }
  } catch (err) {
    console.warn('Recover from safety backup failed:', err);
    if (!silent) toast('讀取快照失敗：' + err.message);
    return 0;
  }
}

async function restoreWardrobeFromCloud(options = {}) {
  const executeRestore = async (cloudState) => {
    toast('正在自雲端下載完整資料...');
    try {
      if (!cloudState) {
        const res = await fetch(`${CLOUDFLARE_WORKER_URL}/api/state`, { cache: 'no-store' });
        if (!res.ok) throw new Error('無法讀取雲端狀態');
        cloudState = await res.json();
      }
      if (!cloudState || !Array.isArray(cloudState.items)) throw new Error('雲端尚無備份資料');

      // 找出新增的單品（原本本地不存在的單品），標記紅點燈號
      const existingIds = new Set((state.items || []).map(i => i.id));
      const newlyAddedItems = cloudState.items.filter(it => it && it.id && !existingIds.has(it.id));
      if (existingIds.size > 0 && newlyAddedItems.length > 0) {
        markNewItemIds(newlyAddedItems.map(it => it.id));
      }

      hydrateCloudImageUrls(cloudState);

      Object.keys(state).forEach(k => delete state[k]);
      Object.assign(state, defaultState(), cloudState);
      normalizeLoadedState();
      saveState();
      renderAll();
      cloudLastFingerprint = await cloudSyncFingerprint(state);
      localStorage.setItem(CLOUD_SYNC_FINGERPRINT_KEY, cloudLastFingerprint);
      localStorage.setItem(CLOUD_SYNC_LAST_AT_KEY, String(Date.now()));
      if (cloudState.forceUpdateAt) {
        localStorage.setItem('wm_cloud_accepted_force_at_v1', String(cloudState.forceUpdateAt));
      }
      localStorage.removeItem(CLOUD_SYNC_PENDING_KEY);
      localStorage.removeItem(CLOUD_SYNC_SAFETY_KEY);
      setCloudSyncStatus('synced');
      const addMsg = newlyAddedItems.length > 0 ? `（新增 ${newlyAddedItems.length} 件單品）` : '';
      toast(`雲端資料已成功下載同步！${addMsg}`);
      closeModal();
    } catch (err) {
      console.error('雲端還原失敗:', err);
      toast('還原失敗：' + err.message);
    }
  };

  if (options && options.confirmed) {
    await executeRestore(options.remoteState);
  } else {
    openConfirm(
      '從雲端還原',
      '確定要從 Cloudflare 雲端下載並還原所有衣櫥資料與生活設定嗎？目前的本地資料將被雲端版本覆蓋。',
      [
        { label: '取消', kind: 'secondary' },
        {
          label: '確認下載還原',
          kind: 'primary',
          onClick: () => executeRestore(options?.remoteState)
        }
      ]
    );
  }
}

/* ============================================================
   EVENT WIRING
   ============================================================ */
function wireEvents() {
  document.querySelectorAll('.tab-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      persistTransientForms();
      lastChangedView = btn.getAttribute('data-view');
      activateView(lastChangedView);
    });
  });

  document.getElementById('modalOverlay').addEventListener('click', e => {
    if (e.target.id === 'modalOverlay') closeModal();
  });
  document.querySelectorAll('[data-close]').forEach(b => b.addEventListener('click', closeModal));
  document.querySelectorAll('.modal-sheet').forEach(enableSwipeToClose);

  const pvModal = document.getElementById('photoViewerModal');
  const pvClose = document.getElementById('btnPhotoViewerClose');
  if (pvClose) {
    pvClose.addEventListener('click', () => {
      pvModal?.classList.add('is-hidden');
    });
  }
  if (pvModal) {
    pvModal.addEventListener('click', e => {
      if (e.target === pvModal || e.target.closest('#btnPhotoViewerClose')) {
        pvModal.classList.add('is-hidden');
      }
    });
  }

  document.querySelectorAll('.figure-slot').forEach(btn => {
    btn.addEventListener('click', () => openTryonPicker(btn.getAttribute('data-slot')));
  });
  document.getElementById('tryonTitleBtn')?.addEventListener('click', handleTryonTitleClick);
  document.getElementById('figureExtrasLink').addEventListener('click', openExtrasPicker);
  const clearOotdButton = document.getElementById('btnClearOotd');
  if (clearOotdButton) clearOotdButton.addEventListener('click', () => {
    ALL_SLOTS.forEach(s => { if (state.today[s]) setTodaySlot(s, null); });
    toast('已清空今日穿搭');
  });
  document.getElementById('btnBackfill').addEventListener('click', () => openBackfillModal());
  document.getElementById('segBackfillOutfit')?.addEventListener('click', () => switchBackfillTab('outfit'));
  document.getElementById('segBackfillSkincare')?.addEventListener('click', () => switchBackfillTab('skincare'));
  attachSegmentSwipe('historySegment');
  attachSegmentSwipe('backfillSegment');
  attachSegmentSwipe('lengthToggle', targetLength => {
    if (!['top', 'bottom'].includes(pendingCategory)) return;
    pendingTags = pendingTags.filter(t => !LENGTH_TAGS.includes(t));
    pendingTags.push(targetLength);
    formDirty = true; renderLengthToggle(); renderTagPickerChips(); autoSaveAddItemDraft();
  });

  document.querySelectorAll('#groupSkincareBackfillArea .skincare-chip').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('#groupSkincareBackfillArea .skincare-chip').forEach(b => b.classList.remove('is-active'));
      btn.classList.add('is-active');
      const hidden = document.getElementById('fieldSkincareBackfillArea');
      if (hidden) hidden.value = btn.dataset.val || '';
    });
  });

  document.querySelectorAll('#groupSkincareBackfillStage .skincare-chip').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('#groupSkincareBackfillStage .skincare-chip').forEach(b => b.classList.remove('is-active'));
      btn.classList.add('is-active');
      const hidden = document.getElementById('fieldSkincareBackfillStage');
      if (hidden) hidden.value = btn.dataset.val || '';
    });
  });

  document.getElementById('skincareBackfillForm')?.addEventListener('submit', e => {
    e.preventDefault();
    const date = document.getElementById('fieldSkincareBackfillDate')?.value || todayStr();
    const area = document.getElementById('fieldSkincareBackfillArea')?.value || '下巴';
    const stage = document.getElementById('fieldSkincareBackfillStage')?.value || '剛冒出發紅';
    const severity = document.getElementById('fieldSkincareBackfillSeverity')?.value || 'moderate';
    const cause = (document.getElementById('fieldSkincareBackfillCause')?.value || '').trim();
    const treatment = (document.getElementById('fieldSkincareBackfillTreatment')?.value || '').trim();
    const notes = (document.getElementById('fieldSkincareBackfillNotes')?.value || '').trim();

    state.skincare = state.skincare || [];
    const newRecord = {
      id: 'skin_' + Date.now(),
      date,
      area,
      stage,
      severity,
      cause,
      treatment,
      notes,
      createdAt: Date.now()
    };
    state.skincare.unshift(newRecord);
    saveState({ action: `新增 ${formatDayWithWeekday(date)} 保養紀錄` });
    persistStateToDB();
    renderSkincareSection();
    renderHistory();
    closeModal();
    toast('已儲存保養紀錄');
  });

  document.getElementById('backfillDate').addEventListener('change', e => {
    if (!backfillDraft) return;
    backfillDraft.date = e.target.value || todayStr();
    const skinDate = document.getElementById('fieldSkincareBackfillDate');
    if (skinDate) skinDate.value = backfillDraft.date;
  });
  document.getElementById('btnSaveBackfill').addEventListener('click', () => {
    if (!backfillDraft) return;
    if (!ALL_SLOTS.some(s => backfillDraft[s])) {
      toast('至少選一件單品');
      return;
    }
    // 未選擇單品的內衣或保暖衣自動清理，不留空記錄
    if (!backfillDraft.inner) delete backfillDraft.inner;
    if (!backfillDraft.thermal) delete backfillDraft.thermal;
    backfillShowHiddenSlots = false;

    const isToday = backfillDraft.date === todayStr();
    const existingEntry = state.ootdHistory.find(e => e.date === backfillDraft.date);
    const entry = { date: backfillDraft.date };
    if (existingEntry?.weather || state.weatherHistory?.[backfillDraft.date]) {
      entry.weather = existingEntry?.weather || state.weatherHistory[backfillDraft.date];
    }
    ALL_SLOTS.forEach(s => {
      if (backfillDraft[s]) {
        entry[s] = backfillDraft[s];
      } else if (['inner', 'thermal'].includes(s)) {
        // 不留空 null
      } else {
        entry[s] = null;
      }
    });

    // 1. Commit outfit to history immediately so user never loses entry
    if (isToday) {
      ALL_SLOTS.forEach(s => {
        setTodaySlot(s, entry[s] || null);
      });
    } else {
      const prevEntry = state.ootdHistory.find(e => e.date === entry.date);
      if (prevEntry) {
        ALL_SLOTS.forEach(s => {
          const oldId = prevEntry[s];
          const newId = entry[s];
          if (oldId && oldId !== newId) {
            const oldIt = findItem(oldId);
            if (oldIt) {
              oldIt.totalWearCount = Math.max(0, (oldIt.totalWearCount || 0) - 1);
              if (Array.isArray(oldIt.wearHistory)) {
                oldIt.wearHistory = oldIt.wearHistory.filter(d => d !== entry.date);
              }
              if (!oldIt.lastWashedDate || entry.date > oldIt.lastWashedDate) {
                oldIt.wearCount = Math.max(0, (oldIt.wearCount || 0) - 1);
              }
              oldIt.status = computeStatusAfterWear(oldIt);
            }
          }
        });
      }
      ALL_SLOTS.forEach(s => {
        if (entry[s]) {
          const it = findItem(entry[s]);
          if (it) {
            const alreadyHasDate = Array.isArray(it.wearHistory) && it.wearHistory.includes(entry.date);
            if (!alreadyHasDate) {
              it.totalWearCount = (it.totalWearCount || 0) + 1;
              it.wearHistory = it.wearHistory || [];
              it.wearHistory.push(entry.date);
              it.wearHistory.sort().reverse();
              if (!it.lastWashedDate || entry.date > it.lastWashedDate) {
                it.wearCount = (it.wearCount || 0) + 1;
              }
            }
          }
        }
      });
      const existingIdx = state.ootdHistory.findIndex(e => e.date === entry.date);
      if (existingIdx >= 0) state.ootdHistory[existingIdx] = entry;
      else state.ootdHistory.push(entry);
    }

    saveState({ action: `更新 ${formatDayWithWeekday(entry.date)} 穿搭` });
    renderHistory();
    renderHome();

    // 2. Check if laundry/resting status needs prompt
    const lastWash = state.laundry?.lastWashDate || '';
    const shouldAsk = !isToday && (!lastWash || entry.date >= lastWash);
    const itemsToAsk = shouldAsk
      ? ALL_SLOTS.map(s => entry[s] ? findItem(entry[s]) : null).filter(it => {
          if (!it || it.status !== 'clean') return false;
          // 若設定中此分類選了不提醒（門檻為 0 或 Infinity），絕不彈窗詢問
          const threshold = getThreshold(it.category);
          if (threshold === Infinity || threshold === 0) return false;
          if (state.profile?.washThresholds?.[it.category] === 0) return false;
          // 鞋子、帽子、配件若未達門檻，始終維持 clean，不彈窗打擾
          if (['shoes', 'hat', 'accessory'].includes(it.category) && (it.wearCount || 0) < threshold) return false;
          return true;
        })
      : [];

    if (itemsToAsk.length === 0) {
      backfillDraft = null;
      forceCloseModal({ skipPersist: true });
      toast('已儲存穿搭紀錄');
      return;
    }

    const askNextItem = index => {
      if (index >= itemsToAsk.length) {
        backfillDraft = null;
        forceCloseModal({ skipPersist: true });
        saveState({ action: `更新單品穿後狀態` });
        renderHistory();
        renderHome();
        toast('已儲存穿搭與單品狀態');
        return;
      }
      const item = itemsToAsk[index];
      const countLabel = itemsToAsk.length > 1 ? `（第 ${index + 1}/${itemsToAsk.length} 件）` : '';
      openConfirm(
        `「${item.name}」穿後狀態 ${countLabel}`,
        `這件單品於上次洗衣日（${lastWash ? fmtDate(lastWash) : '近期'}）之後的 ${formatDayWithWeekday(entry.date)} 穿著。要移到暫存衣架或洗衣籃嗎？`,
        [
          {
            label: '移至洗衣籃',
            kind: 'primary',
            keepOpen: true,
            onClick: () => {
              item.status = 'dirty';
              item.basketAt = entry.date;
              askNextItem(index + 1);
            }
          },
          {
            label: '移至暫存衣架',
            kind: 'secondary',
            keepOpen: true,
            onClick: () => {
              item.status = 'resting';
              item.restingSince = entry.date;
              askNextItem(index + 1);
            }
          },
          {
            label: '維持乾淨',
            kind: 'secondary',
            keepOpen: true,
            onClick: () => {
              askNextItem(index + 1);
            }
          }
        ]
      );
    };

    askNextItem(0);
  });

  document.getElementById('btnNotifications').addEventListener('click', () => { renderNotifications(); openModal('modal-notif'); });
  document.getElementById('mainScroll').addEventListener('scroll', syncHomeRackExpansion, { passive: true });
  document.getElementById('btnSettings').addEventListener('click', () => {
    try {
      const nameEl = document.getElementById('settingName');
      if (nameEl) nameEl.value = state.profile.name || '';
      if (typeof syncThresholdCardsUI === 'function') syncThresholdCardsUI();
      if (typeof renderAvatar === 'function') renderAvatar();
      if (typeof syncWeatherSettings === 'function') syncWeatherSettings();
      const res = document.getElementById('weatherSearchResults');
      if (res) res.innerHTML = '';
    } catch (e) {
      console.warn('Settings prefill warning:', e);
    }
    modalReturnTo = null;
    openModal('modal-settings');
  });
  const boardScaleSlider = document.getElementById('figureBoardScaleSlider');
  const boardScaleVal = document.getElementById('figureBoardScaleValue');
  if (boardScaleSlider) {
    boardScaleSlider.addEventListener('input', e => {
      const val = Math.min(140, Math.max(70, Number(e.target.value) || 100));
      state.profile.figureBoardScale = val;
      if (boardScaleVal) boardScaleVal.textContent = `${val}%`;
      document.documentElement.style.setProperty('--figure-board-scale', (val / 100).toFixed(2));
      clearTimeout(outfitScaleSaveTimer);
      outfitScaleSaveTimer = setTimeout(() => saveState(), 320);
    });
  }
  document.getElementById('btnOpenOutfitEditor')?.addEventListener('click', openOutfitStudio);
  wireOutfitStudioEvents();
  document.getElementById('btnCloseOutfitEditor').addEventListener('click', closeModal);
  document.getElementById('outfitScaleSlider').addEventListener('input', e => {
    const layout = state.profile.outfitLayout[outfitEditorSlot];
    layout.scale = Math.min(130, Math.max(70, Number(e.target.value) || 100));
    const targetEl = document.querySelector(`[data-outfit-editor-object="${outfitEditorSlot}"]`);
    if (targetEl) applyOutfitEditorObjectStyle(targetEl, outfitEditorSlot);
    updateOutfitEditorControls();
    renderHome();
    clearTimeout(outfitScaleSaveTimer);
    outfitScaleSaveTimer = setTimeout(() => saveState(), 320);
  });
  document.getElementById('btnResetOutfitPosition').addEventListener('click', () => {
    const layout = state.profile.outfitLayout[outfitEditorSlot];
    layout.x = 0;
    layout.y = 0;
    saveState();
    renderOutfitEditor();
    renderHome();
    toast(`已重設${categoryLabel(outfitEditorSlot)}位置`);
  });
  document.getElementById('btnExportData').addEventListener('click', async () => {
    // avoid blob: URLs entirely — in an installed iOS PWA, clicking a blob: link
    // can get recorded as a real navigation, and later gesture-navigating (e.g. the
    // right-edge back/forward swipe) to that now-revoked blob: URL throws
    // "WebKitBlobResource error 1". Web Share (or a data: URI) doesn't have that problem.
    const filename = `wardrobe-backup-${todayStr()}.json`;
    const jsonStr = JSON.stringify(state, null, 2);
    try {
      if (navigator.canShare && navigator.share) {
        const file = new File([jsonStr], filename, { type: 'application/json' });
        if (navigator.canShare({ files: [file] })) {
          await navigator.share({ files: [file], title: filename });
          return;
        }
      }
    } catch (err) {
      // user cancelled the share sheet, or sharing isn't available — fall through
    }
    const dataUri = 'data:application/json;charset=utf-8,' + encodeURIComponent(jsonStr);
    const a = document.createElement('a');
    a.href = dataUri;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  });
  document.getElementById('btnImportData').addEventListener('click', () => openModal('modal-import-source'));
  document.getElementById('btnImportLocalBackup')?.addEventListener('click', () => { closeModal(); document.getElementById('importFileInput').click(); });
  document.getElementById('btnImportCloudBackup')?.addEventListener('click', () => { closeModal(); restoreWardrobeFromCloud(); });
  document.getElementById('importFileInput').addEventListener('change', async e => {
    const file = e.target.files[0];
    if (!file) return;
    try {
      const text = await file.text();
      const parsed = JSON.parse(text);
      if (!parsed || !Array.isArray(parsed.items)) throw new Error('格式不正確');
      openConfirm('匯入本機備份？', '目前本機衣櫥與生活設定將被這份 JSON 備份完整覆蓋。建議先確認已匯出目前資料。', [
        { label: '取消', kind: 'secondary' },
        { label: '確認匯入', kind: 'primary', onClick: () => {
          Object.keys(state).forEach(k => delete state[k]);
          Object.assign(state, defaultState(), parsed);
          normalizeLoadedState();
          saveState();
          renderAll();
          toast('本機備份匯入完成');
        } }
      ]);
    } catch (err) {
      toast('匯入失敗，請確認檔案是否為 Wardrobe Master 的備份檔');
    }
    e.target.value = '';
  });
  document.getElementById('btnSyncLifeConsumables')?.addEventListener('click', syncEverythingToCloud);
  document.getElementById('btnCloudBackup')?.addEventListener('click', backupWardrobeToCloud);

  // wardrobe: sort + filter + search + select mode
  const sortSelectEl = document.getElementById('sortSelect');
  if (sortSelectEl) {
    sortSelectEl.value = uiWardrobeSort;
    sortSelectEl.addEventListener('change', e => {
      uiWardrobeSort = e.target.value;
      try { localStorage.setItem('wm_wardrobe_sort', uiWardrobeSort); } catch (_) {}
      renderWardrobe();
    });
  }
  document.getElementById('btnWardrobeCompactGrid')?.addEventListener('click', () => {
    uiWardrobeCompact = !uiWardrobeCompact;
    localStorage.setItem('wm_wardrobe_compact', String(uiWardrobeCompact));
    updateCompactGridState();
  });
  document.getElementById('btnDenseScaleToggle')?.addEventListener('click', () => {
    uiDenseCols = uiDenseCols === '8' ? '10' : '8';
    try { localStorage.setItem('wm_wardrobe_dense_cols', uiDenseCols); } catch (e) {}
    updateCompactGridState();
  });
  document.getElementById('btnAddItem').addEventListener('click', () => openAddModal(null));
  const retiredBanner = document.getElementById('retiredBanner');
  const handleRetiredClick = () => {
    if (uiWardrobeCat === 'retired') {
      uiWardrobeCat = lastNonRetiredCat || 'all';
    } else {
      uiWardrobeCat = 'retired';
    }
    uiSelectMode = false;
    uiSelectedIds.clear();
    renderCategoryChips();
    renderWardrobe();
    document.getElementById('mainScroll').scrollTop = 0;
  };
  retiredBanner?.addEventListener('click', handleRetiredClick);
  retiredBanner?.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); handleRetiredClick(); } });
  document.getElementById('btnFilter').addEventListener('click', () => { modalReturnTo = null; openFilterModal('wardrobe'); });
  document.getElementById('filterStatusChips').addEventListener('click', e => {
    const chip = e.target.closest('.chip'); if (!chip) return;
    if (filterContext === 'browser' && filterTarget) {
      filterTarget.state.filters.status = chip.getAttribute('data-status');
      renderFilterModalForBrowser(filterTarget);
      filterTarget.render();
      return;
    }
    if (filterContext !== 'wardrobe') return;
    uiWardrobeFilters.status = chip.getAttribute('data-status');
    document.querySelectorAll('#filterStatusChips .chip').forEach(c => c.classList.remove('is-active'));
    chip.classList.add('is-active');
    refreshFilteredViews();
  });
  document.getElementById('btnSaveFilterGroup')?.addEventListener('click', () => {
    if (filterContext === 'wishlist') { toast('目前儲存群組支援衣櫥篩選'); return; }
    const activeF = (filterContext === 'browser' && filterTarget) ? filterTarget.state.filters : uiWardrobeFilters;
    const name = window.prompt('替這組篩選取個名稱');
    if (!name || !name.trim()) return;
    const groups = getSavedFilterGroups();
    groups.push({ id: uid(), name: name.trim(), pinned: false, updatedAt: Date.now(), filters: { status: activeF.status || 'all', tags: [...(activeF.tags || [])], colors: [...(activeF.colors || [])], brands: [...(activeF.brands || [])], invert: !!activeF.invert } });
    saveSavedFilterGroups(groups); renderSavedFilterGroups(); toast('已儲存篩選群組');
  });

  document.getElementById('btnFilterClear').addEventListener('click', () => {
    if (filterContext === 'browser' && filterTarget) {
      filterTarget.state.filters = { status: 'all', tags: [], colors: [], brands: [], invert: false };
      openFilterModal('browser');
      filterTarget.render();
      return;
    }
    if (filterContext === 'wishlist') uiWishlistFilters = { category: 'all', tags: [] };
    else uiWardrobeFilters = { status: 'all', tags: [], colors: [], brands: [], invert: false };
    openFilterModal(filterContext);
    refreshFilteredViews();
  });
  document.getElementById('btnFilterApply').addEventListener('click', closeModal);

  document.getElementById('btnSearch').addEventListener('click', () => {
    const row = document.getElementById('searchRow');
    row.classList.toggle('is-hidden');
    if (!row.classList.contains('is-hidden')) document.getElementById('searchInput').focus();
  });
  document.getElementById('searchInput').addEventListener('input', e => {
    uiSearchQuery = e.target.value.trim();
    renderWardrobe();
  });
  document.getElementById('btnSearchClear').addEventListener('click', () => {
    uiSearchQuery = '';
    document.getElementById('searchInput').value = '';
    document.getElementById('searchRow').classList.add('is-hidden');
    renderWardrobe();
  });

  // Sandbox picker: category + sort + filter + search.
  document.getElementById('sandboxPickerSortSelect')?.addEventListener('change', e => {
    sandboxPickerSort = e.target.value;
    renderSandboxPickerItems(sandboxPickerType);
  });
  document.getElementById('btnSandboxPickerFilter')?.addEventListener('click', () => {
    modalReturnTo = 'modal-sandbox-picker';
    openFilterModal('wardrobe');
  });

  // try-on picker: sort + search
  document.getElementById('tryonSortSelect').addEventListener('change', e => {
    tryonSort = e.target.value;
    localStorage.setItem('wm_tryon_sort_v1', tryonSort);
    if (tryonCurrentSlot) renderTryonGridFor(tryonCurrentSlot, tryonCurrentCategory);
  });
  document.getElementById('btnTryonSearch').addEventListener('click', () => {
    const row = document.getElementById('tryonSearchRow');
    row.classList.toggle('is-hidden');
    if (!row.classList.contains('is-hidden')) document.getElementById('tryonSearchInput').focus();
  });
  document.getElementById('tryonSearchInput').addEventListener('input', e => {
    tryonSearchQuery = e.target.value.trim();
    if (tryonCurrentSlot) renderTryonGridFor(tryonCurrentSlot, tryonCurrentCategory);
  });
  document.getElementById('btnTryonSearchClear').addEventListener('click', () => {
    tryonSearchQuery = '';
    document.getElementById('tryonSearchInput').value = '';
    document.getElementById('tryonSearchRow').classList.add('is-hidden');
    if (tryonCurrentSlot) renderTryonGridFor(tryonCurrentSlot, tryonCurrentCategory);
  });
  document.getElementById('btnTryonFilter').addEventListener('click', () => {
    modalReturnTo = 'modal-tryon';
    openFilterModal();
  });

  function updateSelectBarUi() {
    const count = uiSelectedIds.size;
    const countEl = document.getElementById('selectCount');
    if (countEl) countEl.textContent = `已選 ${count} 件`;
    const btnAll = document.getElementById('btnSelectAll');
    if (btnAll) {
      const visible = getVisibleWardrobeItems();
      const allSelected = visible.length > 0 && visible.every(i => uiSelectedIds.has(i.id));
      btnAll.textContent = allSelected ? '取消全選' : '全選';
    }
  }

  function setSelectMode(on) {
    uiSelectMode = on;
    uiSelectedIds.clear();
    const btn = document.getElementById('btnSelectMode');
    if (btn) {
      btn.classList.toggle('is-active', on);
      btn.textContent = on ? '取消' : '選取';
    }
    document.getElementById('selectBar').classList.toggle('is-hidden', !on);
    document.getElementById('btnAddItem').classList.toggle('is-hidden', on);
    // Toggle selection chrome in-place so product photos do not disappear/reload.
    document.querySelectorAll('#wardrobeGrid .item-card[data-id]').forEach(card => {
      const item = findItem(card.dataset.id);
      card.classList.toggle('is-selectable', on);
      card.classList.remove('is-selected');
      const oldCheck = card.querySelector('.item-card-check');
      const oldStatus = card.querySelector('.item-status-dot');
      if (on) {
        oldStatus?.remove();
        if (!oldCheck) {
          const check = document.createElement('span');
          check.className = 'item-card-check';
          card.insertBefore(check, card.querySelector('.item-resting-badge') || card.querySelector('.item-info'));
        }
      } else {
        oldCheck?.remove();
        if (item && item.status !== 'retired' && !oldStatus) {
          const status = document.createElement('span');
          const statusClass = item.status === 'dirty' ? 'is-dirty' : item.status === 'resting' ? 'is-resting' : '';
          status.className = `item-status-dot ${statusClass}`;
          card.insertBefore(status, card.querySelector('.item-resting-badge') || card.querySelector('.item-info'));
        }
      }
    });
    updateSelectBarUi();
  }
  document.getElementById('btnSelectMode').addEventListener('click', () => setSelectMode(!uiSelectMode));
  document.getElementById('btnSelectCancel')?.addEventListener('click', () => setSelectMode(false));

  let isDragSelecting = false;
  let dragSelectTargetState = true;
  let dragTouchedIds = new Set();
  let dragStartPos = null;

  function setupWardrobeGridDragSelect() {
    const grid = document.getElementById('wardrobeGrid');
    if (!grid || grid._dragSelectWired) return;
    grid._dragSelectWired = true;

    grid.addEventListener('touchstart', e => {
      if (!uiSelectMode) return;
      const card = e.target.closest('.item-card[data-id]');
      if (!card) return;
      const t = e.touches[0];
      dragStartPos = { x: t.clientX, y: t.clientY };
      dragTouchedIds.clear();
      isDragSelecting = true;
      didDragSelectMove = false;
      const itemId = card.dataset.id;
      dragSelectTargetState = !uiSelectedIds.has(itemId);
    }, { passive: true });

    grid.addEventListener('touchmove', e => {
      if (!isDragSelecting || !uiSelectMode) return;
      const t = e.touches[0];
      const dx = Math.abs(t.clientX - dragStartPos.x);
      const dy = Math.abs(t.clientY - dragStartPos.y);
      if (!didDragSelectMove && (dx > 8 || dy > 8)) {
        didDragSelectMove = true;
      }
      if (didDragSelectMove) {
        if (e.cancelable) e.preventDefault();
        const el = document.elementFromPoint(t.clientX, t.clientY);
        const card = el ? el.closest('#wardrobeGrid .item-card[data-id]') : null;
        if (card) {
          const itemId = card.dataset.id;
          if (itemId && !dragTouchedIds.has(itemId)) {
            dragTouchedIds.add(itemId);
            if (dragSelectTargetState) {
              uiSelectedIds.add(itemId);
            } else {
              uiSelectedIds.delete(itemId);
            }
            card.classList.toggle('is-selected', dragSelectTargetState);
            updateSelectBarUi();
          }
        }
      }
    }, { passive: false });

    const finishDrag = () => {
      if (isDragSelecting) {
        isDragSelecting = false;
        dragStartPos = null;
        if (didDragSelectMove) {
          setTimeout(() => {
            didDragSelectMove = false;
            dragTouchedIds.clear();
          }, 120);
        } else {
          dragTouchedIds.clear();
        }
      }
    };

    grid.addEventListener('touchend', finishDrag, { passive: true });
    grid.addEventListener('touchcancel', finishDrag, { passive: true });
  }
  setupWardrobeGridDragSelect();
  document.getElementById('btnSelectAll').addEventListener('click', () => {
    const visible = getVisibleWardrobeItems();
    const allSelected = visible.length > 0 && visible.every(i => uiSelectedIds.has(i.id));
    if (allSelected) uiSelectedIds.clear();
    else visible.forEach(i => uiSelectedIds.add(i.id));
    updateSelectBarUi();
    renderWardrobe();
  });
  document.getElementById('btnSelectWash')?.addEventListener('click', () => {
    if (!uiSelectedIds.size) { toast('請先勾選單品'); return; }
    const count = uiSelectedIds.size;
    uiSelectedIds.forEach(id => {
      const it = findItem(id);
      if (it && it.status !== 'retired') {
        it.status = 'dirty';
        it.basketAt = todayStr();
        it.restingSince = null;
      }
    });
    saveState({ action: `將 ${count} 件單品送洗` });
    setSelectMode(false);
    renderAll();
    toast(`已將 ${count} 件單品丟進洗衣籃`);
  });
  document.getElementById('btnSelectTemp')?.addEventListener('click', () => {
    if (!uiSelectedIds.size) { toast('請先勾選單品'); return; }
    const count = uiSelectedIds.size;
    uiSelectedIds.forEach(id => {
      const it = findItem(id);
      if (it && it.status !== 'retired') {
        it.status = 'resting';
        it.restingSince = todayStr();
        it.basketAt = null;
      }
    });
    saveState({ action: `將 ${count} 件單品移至暫存衣架` });
    setSelectMode(false);
    renderAll();
    toast(`已將 ${count} 件單品移至暫存衣架`);
  });
  document.getElementById('btnSelectRetire').addEventListener('click', () => {
    if (!uiSelectedIds.size) { toast('請先勾選單品'); return; }
    const n = uiSelectedIds.size;
    openConfirm('移入典藏？', `已選 ${n} 件單品`, [
      { label: '取消', kind: 'secondary' },
      { label: '確定', kind: 'primary', onClick: () => {
        uiSelectedIds.forEach(id => { const it = findItem(id); if (it) it.status = 'retired'; });
        saveState({ action: `將 ${n} 件單品移入典藏` });
        setSelectMode(false);
        renderAll();
        toast(`已將 ${n} 件單品移入典藏`);
      } },
    ]);
  });
  document.getElementById('btnSelectDelete').addEventListener('click', () => {
    if (!uiSelectedIds.size) { toast('請先勾選單品'); return; }
    const n = uiSelectedIds.size;
    openConfirm('永久刪除？', `已選 ${n} 件單品，此動作無法復原`, [
      { label: '取消', kind: 'secondary' },
      { label: '刪除', kind: 'danger', onClick: () => {
        const idsToDelete = Array.from(uiSelectedIds);
        idsToDelete.forEach(id => deleteItemPermanently(id));
        setSelectMode(false);
        renderAll();
        toast(`已刪除 ${n} 件單品`);
      } },
    ]);
  });

  // wishlist / inspiration
  document.getElementById('btnAddWishlist').addEventListener('click', () => openWishlistModal());
  document.getElementById('btnWishlistFilter').addEventListener('click', () => { modalReturnTo = null; openFilterModal('wishlist'); });
  document.getElementById('wishlistSortSelect').addEventListener('change', e => { uiWishlistSort = e.target.value; renderWishlist(); });
  document.getElementById('btnWishlistSearch').addEventListener('click', () => { const row = document.getElementById('wishlistSearchRow'); row.classList.toggle('is-hidden'); if (!row.classList.contains('is-hidden')) document.getElementById('wishlistSearchInput').focus(); });
  document.getElementById('wishlistSearchInput').addEventListener('input', e => { uiWishlistSearchQuery = e.target.value.trim(); renderWishlist(); });
  document.getElementById('btnWishlistSearchClear').addEventListener('click', () => { uiWishlistSearchQuery = ''; document.getElementById('wishlistSearchInput').value = ''; document.getElementById('wishlistSearchRow').classList.add('is-hidden'); renderWishlist(); });
  document.getElementById('btnWishlistSelectMode').addEventListener('click', () => setWishlistSelectMode(!uiWishlistSelectMode));
  document.getElementById('btnWishlistSelectCancel').addEventListener('click', () => setWishlistSelectMode(false));
  document.getElementById('btnWishlistDeleteSelected').addEventListener('click', () => {
    if (!uiWishlistSelectedIds.size) return;
    openConfirm('刪除選取的想買單品？', `共 ${uiWishlistSelectedIds.size} 件，此動作無法復原`, [
      { label: '取消', kind: 'secondary' },
      { label: '刪除', kind: 'danger', onClick: () => { uiWishlistSelectedIds.forEach(wid => recordDeletedKey('wishlist', wid)); state.wishlist = state.wishlist.filter(item => !uiWishlistSelectedIds.has(item.id)); saveState(); setWishlistSelectMode(false); renderWishlist(); toast('已刪除選取的想買單品'); } },
    ]);
  });
  document.getElementById('wishlistForm').addEventListener('submit', e => { e.preventDefault(); saveWishlistForm(); });
  document.getElementById('wishlistCategoryChips').addEventListener('click', e => e.stopPropagation());
  document.getElementById('wishlistLengthToggle').addEventListener('click', e => {
    const btn = e.target.closest('.segment-btn');
    if (!btn) return;
    const value = btn.dataset.len;
    pendingWishlistTags = pendingWishlistTags.filter(tag => !LENGTH_TAGS.includes(tag));
    if (!pendingWishlistTags.includes(value)) pendingWishlistTags.push(value);
    wishlistDirty = true;
    renderWishlistTagChips();
    renderWishlistLengthToggle();
    autoSaveWishlistDraft();
  });
  document.getElementById('wishlistTagsCustom').addEventListener('keydown', e => {
    if (e.key !== 'Enter') return;
    e.preventDefault();
    const value = e.target.value.trim();
    if (!value) return;
    if (!pendingWishlistTags.includes(value)) pendingWishlistTags.push(value);
    wishlistDirty = true;
    e.target.value = '';
    renderWishlistTagChips();
    autoSaveWishlistDraft();
  });
  ['wishlistName', 'wishlistReferenceUrl'].forEach(id => {
    const el = document.getElementById(id);
    el.addEventListener('input', () => { wishlistDirty = true; autoSaveWishlistDraft(); });
    el.addEventListener('change', () => { wishlistDirty = true; autoSaveWishlistDraft(); });
  });
  document.getElementById('wishlistPhotoInput').addEventListener('change', async e => {
    const file = e.target.files?.[0];
    if (!file) return;
    toast('處理參考圖片中…');
    try {
      const compressed = await compressImageFile(file);
      pendingWishlistPhoto = compressed;
      wishlistDirty = true;
      setPhotoPreview(document.getElementById('wishlistPhotoPreviewWrap'), compressed, '加入參考圖片');
      document.getElementById('btnReadjustWishlistPhoto').classList.toggle('is-hidden', !editingWishlistId);
      autoSaveWishlistDraft();
    } catch (err) { toast('參考圖片處理失敗，請換一張試試'); }
    e.target.value = '';
  });
  document.getElementById('btnReadjustWishlistPhoto').addEventListener('click', () => {
    if (!pendingWishlistPhoto) return;
    openPhotoAdjust(pendingWishlistPhoto, pendingWishlistCategory, finalUrl => {
      pendingWishlistPhoto = finalUrl;
      wishlistDirty = true;
      setPhotoPreview(document.getElementById('wishlistPhotoPreviewWrap'), finalUrl, '加入參考圖片');
      autoSaveWishlistDraft();
    });
  });
  document.getElementById('btnDeleteWishlist').addEventListener('click', () => {
    if (!editingWishlistId) return;
    state.wishlist = state.wishlist.filter(item => item.id !== editingWishlistId);
    recordDeletedKey('wishlist', editingWishlistId);
    state.drafts.wishlist = null;
    saveState();
    renderWishlist();
    forceCloseModal();
    toast('已刪除想買單品');
  });

  // style corridor / reference photo gallery
  const styleGalleryInput = document.getElementById('styleGalleryInput');
  const triggerStyleGalleryInput = () => styleGalleryInput?.click();
  document.getElementById('btnOpenStyleGallery').addEventListener('click', openStyleGalleryManager);
  document.getElementById('styleGalleryPreviewEmpty').addEventListener('click', openStyleGalleryManager);
  document.getElementById('btnAddStyleGallery').addEventListener('click', triggerStyleGalleryInput);
  document.getElementById('btnStyleGalleryAdd').addEventListener('click', triggerStyleGalleryInput);
  styleGalleryInput.addEventListener('change', async e => {
    await addStyleGalleryFiles(e.target.files);
    e.target.value = '';
  });
  document.getElementById('btnStyleGallerySelectMode').addEventListener('click', () => setStyleGallerySelectMode(!uiStyleGallerySelectMode));
  document.getElementById('btnStyleGallerySelectCancel').addEventListener('click', () => setStyleGallerySelectMode(false));
  document.getElementById('btnStyleGallerySelectAll').addEventListener('click', () => {
    uiStyleGallerySelectedIds = new Set(state.styleGallery.map(photo => photo.id));
    updateStyleGallerySelectBar();
    renderStyleGalleryManager();
  });
  document.getElementById('btnStyleGalleryShareSelected').addEventListener('click', async () => {
    await shareStyleGalleryPhotos([...uiStyleGallerySelectedIds]);
  });
  document.getElementById('btnStyleGalleryDeleteSelected').addEventListener('click', () => {
    const ids = [...uiStyleGallerySelectedIds];
    if (!ids.length) { toast('請先選取照片'); return; }
    openConfirm('刪除選取的風格照片？', `共 ${ids.length} 張，刪除後無法復原。`, [
      { label: '取消', kind: 'secondary', returnTo: 'modal-style-gallery' },
      { label: '刪除', kind: 'danger', returnTo: 'modal-style-gallery', onClick: () => {
        state.styleGallery = state.styleGallery.filter(photo => !uiStyleGallerySelectedIds.has(photo.id));
        ids.forEach(pid => recordDeletedKey('styleGallery', pid));
        uiStyleGallerySelectedIds.clear();
        saveState();
        renderStyleGalleryPreview();
        renderStyleGalleryManager();
        toast('已刪除選取照片');
      } },
    ]);
  });
  window.addEventListener('pagehide', persistTransientForms);
  document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'hidden') persistTransientForms(); });

  // custom category
  document.getElementById('categoryForm').addEventListener('submit', e => {
    e.preventDefault();
    const input = document.getElementById('fieldCategoryName');
    const label = input.value.trim();
    if (!label) return;
    state.customCategories.push({ id: 'custom-' + uid(), label });
    saveState();
    renderCategoryChips();
    renderCategoryPickerChips();
    input.value = '';
    toast(`已新增分類「${label}」`);
    closeModal();
  });
  document.getElementById('btnDeleteCategory').addEventListener('click', () => {
    const catId = uiWardrobeCat;
    const cat = state.customCategories.find(c => c.id === catId);
    if (!cat) return;
    const affected = state.items.filter(i => i.category === catId).length;
    openConfirm(`刪除「${cat.label}」分類？`, affected ? `裡面 ${affected} 件單品會移到「配件」分類，此動作無法復原` : '此動作無法復原', [
      { label: '取消', kind: 'secondary' },
      { label: '刪除', kind: 'danger', onClick: () => {
        state.items.forEach(i => { if (i.category === catId) i.category = 'accessory'; });
        state.customCategories = state.customCategories.filter(c => c.id !== catId);
        uiWardrobeCat = 'all';
        saveState();
        renderCategoryChips();
        renderCategoryPickerChips();
        renderWardrobe();
        toast(`已刪除「${cat.label}」分類`);
      } },
    ]);
  });

  // history: segment + calendar nav
  document.getElementById('historySegment').addEventListener('click', e => {
    const btn = e.target.closest('.segment-btn');
    if (!btn) return;
    document.querySelectorAll('#historySegment .segment-btn').forEach(b => b.classList.remove('is-active'));
    btn.classList.add('is-active');
    const seg = btn.getAttribute('data-seg');
    document.getElementById('panel-calendar').hidden = seg !== 'calendar';
    document.getElementById('panel-rank').hidden = seg !== 'rank';
  });
  document.getElementById('rankPeriodPills')?.addEventListener('click', e => {
    const btn = e.target.closest('.rank-period-btn');
    if (!btn) return;
    uiRankPeriod = btn.dataset.period;
    try { localStorage.setItem('wm_rank_period', uiRankPeriod); } catch (_) {}
    if (uiRankPeriod === 'custom') {
      const sInput = document.getElementById('rankStartDate');
      const eInput = document.getElementById('rankEndDate');
      if (sInput && !sInput.value) sInput.value = addDays(todayStr(), -30);
      if (eInput && !eInput.value) eInput.value = todayStr();
    }
    renderRank();
  });
  document.getElementById('rankStartDate')?.addEventListener('change', () => {
    if (uiRankPeriod === 'custom') renderRank();
  });
  document.getElementById('rankEndDate')?.addEventListener('change', () => {
    if (uiRankPeriod === 'custom') renderRank();
  });
  document.getElementById('rankCategoryTabs')?.addEventListener('click', e => {
    const btn = e.target.closest('.cat-tab');
    if (!btn) return;
    uiRankCategory = btn.dataset.cat;
    try { localStorage.setItem('wm_rank_cat', uiRankCategory); } catch (_) {}
    renderRank();
  });
  document.getElementById('calPrev').addEventListener('click', () => {
    animateCalendarMonthChange('prev');
  });
  document.getElementById('calNext').addEventListener('click', () => {
    animateCalendarMonthChange('next');
  });

  // brand search (public Simple Icons catalog; a missing icon never blocks saving)
  document.getElementById('btnBrandSearch').addEventListener('click', searchBrandIcons);
  document.getElementById('btnClearBrand')?.addEventListener('click', () => {
    const input = document.getElementById('fieldBrand');
    if (input) input.value = '';
    pendingBrandName = '';
    pendingBrandIcon = null;
    const results = document.getElementById('brandSearchResults');
    if (results) { results.innerHTML = ''; results._matches = []; }
    const status = document.getElementById('brandSearchStatus');
    if (status) status.textContent = '輸入品牌名稱搜尋圖示，或直接點選既有品牌。';
    formDirty = true;
    renderBrandSelectedPreview();
    autoSaveAddItemDraft();
    input?.focus();
  });
  document.getElementById('fieldBrand').addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); searchBrandIcons(); } });
  document.getElementById('fieldBrand').addEventListener('input', e => {
    const typed = e.target.value.trim();
    if (typed !== pendingBrandName) pendingBrandIcon = null;
    pendingBrandName = typed;
    formDirty = true;
    renderBrandSelectedPreview();
    autoSaveAddItemDraft();
  });
  document.getElementById('brandSearchResults').addEventListener('click', e => {
    const result = e.target.closest('.brand-search-result');
    if (!result) return;
    const match = e.currentTarget._matches?.[Number(result.dataset.brandIndex)];
    if (!match) return;
    pendingBrandName = match.name;
    pendingBrandIcon = match.iconUrl || `${SIMPLE_ICONS_CDN_URL}${encodeURIComponent(match.slug)}`;
    document.getElementById('fieldBrand').value = pendingBrandName;
    document.getElementById('brandSearchResults').innerHTML = '';
    document.getElementById('brandSearchStatus').textContent = '已選擇品牌圖示；儲存後會顯示在單品資訊。';
    formDirty = true;
    renderBrandSelectedPreview();
    autoSaveAddItemDraft();
  });

  // photo upload (label already opens the native picker — no extra .click() here, that double-trigger was the bug)
  document.getElementById('photoInput').addEventListener('change', async e => {
    let files = Array.from(e.target.files || []);
    if (!files.length) return;
    // When selecting 2 photos, file pickers (especially iOS) provide them in reverse order.
    // Reverse so 1st selected is Front and 2nd selected is Back.
    if (files.length === 2) {
      files = [files[1], files[0]];
    }
    toast('處理照片中…');
    try {
      const frontCompressed = await compressImageFile(files[0]);
      pendingPhoto = frontCompressed;
      autoSaveAddItemDraft();
      const hintWrap = document.getElementById('photoBackHintWrap');
      if (files[1]) {
        pendingPhotoBack = await compressImageFile(files[1]);
        if (hintWrap) hintWrap.hidden = false;
      } else {
        pendingPhotoBack = null;
        if (hintWrap) hintWrap.hidden = true;
      }
      formDirty = true;
      const wrap = document.getElementById('photoPreviewWrap');
      wrap.setAttribute('style', `background-color:transparent;background-image:url('${pendingPhoto}')`);
      wrap.classList.add('has-photo');
      wrap.innerHTML = '';
      document.getElementById('btnReadjustPhoto').classList.toggle('is-hidden', !editingItemId);
      syncPhotoTunerBtnVisibility();
      autoSaveAddItemDraft();
    } catch (err) {
      toast('照片處理失敗，請換一張試試');
    }
  });

  document.getElementById('btnSwapPhotos')?.addEventListener('click', () => {
    if (!pendingPhoto && !pendingPhotoBack) return;
    const tmp = pendingPhoto;
    pendingPhoto = pendingPhotoBack;
    pendingPhotoBack = tmp;
    const wrap = document.getElementById('photoPreviewWrap');
    if (pendingPhoto) {
      wrap.setAttribute('style', `background-color:transparent;background-image:url('${pendingPhoto}')`);
      wrap.classList.add('has-photo');
      wrap.innerHTML = '';
    } else {
      wrap.removeAttribute('style');
      wrap.classList.remove('has-photo');
      wrap.innerHTML = `<span data-icon="camera"></span><span>上傳照片（可一次選2張，第2張當背面）</span>`;
      applyStaticIcons();
    }
    const hintWrap = document.getElementById('photoBackHintWrap');
    if (hintWrap) hintWrap.hidden = !pendingPhotoBack;
    formDirty = true;
    syncPhotoTunerBtnVisibility();
    autoSaveAddItemDraft();
    toast('已交換正反面照片');
  });
  document.getElementById('btnReadjustPhoto').addEventListener('click', () => {
    if (!pendingPhoto) return;
    openPhotoAdjust(pendingPhoto, pendingCategory, finalUrl => {
      pendingPhoto = finalUrl;
      autoSaveAddItemDraft();
      const wrap = document.getElementById('photoPreviewWrap');
      wrap.setAttribute('style', `background-image:url('${pendingPhoto}')`);
      formDirty = true;
      syncPhotoTunerBtnVisibility();
    });
  });

  // AI 服飾生成與調色器事件綁定
  document.getElementById('btnOpenAiClothGen')?.addEventListener('click', openAiClothGenModal);

  // AI 服飾類別膠囊選擇
  document.getElementById('aiGenCatChips')?.addEventListener('click', e => {
    const btn = e.target.closest('.btn-ai-cat');
    if (!btn) return;
    const cat = btn.dataset.cat;
    const catInput = document.getElementById('aiGenCategory');
    if (catInput) catInput.value = cat;
    document.querySelectorAll('#aiGenCatChips .btn-ai-cat').forEach(b => b.classList.remove('is-active'));
    btn.classList.add('is-active');
  });

  const aiPromptEl = document.getElementById('aiGenPrompt');
  const aiModalEl = document.getElementById('modal-ai-clothing-gen');

  const runAiBtn = document.getElementById('btnRunAiClothGen');
  if (runAiBtn) {
    runAiBtn.addEventListener('click', e => {
      e?.preventDefault?.();
      if (document.activeElement && typeof document.activeElement.blur === 'function') {
        document.activeElement.blur();
      }
      runAiClothGen();
    });
  }

  document.getElementById('btnApplyAiClothGen')?.addEventListener('click', applyAiClothGenResult);

  const nameChipBtn = document.getElementById('btnAiGenUseNameChip');
  if (nameChipBtn) {
    nameChipBtn.addEventListener('click', e => {
      e?.preventDefault?.();
      e?.stopPropagation?.();
      const promptInput = document.getElementById('aiGenPrompt');
      const chipWrap = document.getElementById('aiGenNameChipWrap');
      const nameVal = nameChipBtn?.textContent?.trim() || '';
      if (promptInput && nameVal) {
        if (promptInput.value.trim()) {
          promptInput.value = promptInput.value.trim() + ' ' + nameVal;
        } else {
          promptInput.value = nameVal;
        }
      }
      if (chipWrap) {
        chipWrap.style.display = 'none';
      }
      // 明確失焦，防止手機軟體鍵盤被強制彈出
      if (promptInput) promptInput.blur();
      if (document.activeElement && typeof document.activeElement.blur === 'function') {
        document.activeElement.blur();
      }
    });
  }

  if (aiPromptEl && aiModalEl) {
    let blurTimer = null;
    aiPromptEl.addEventListener('focus', () => {
      if (blurTimer) clearTimeout(blurTimer);
      aiModalEl.classList.add('keyboard-open');
      setTimeout(() => {
        aiPromptEl.scrollIntoView({ block: 'center', behavior: 'smooth' });
      }, 180);
    });
    aiPromptEl.addEventListener('blur', () => {
      blurTimer = setTimeout(() => {
        aiModalEl.classList.remove('keyboard-open');
      }, 250);
    });
  }

  document.getElementById('btnOpenColorTuner')?.addEventListener('click', openColorTunerModal);
  const tunerCanvas = document.getElementById('colorTunerCanvas');
  const handleTunerCanvasPick = e => {
    if (!tunerCanvas || !tunerOriginalData) return;
    const rect = tunerCanvas.getBoundingClientRect();
    const clientX = e.touches ? e.touches[0].clientX : e.clientX;
    const clientY = e.touches ? e.touches[0].clientY : e.clientY;
    const scaleX = tunerCanvas.width / rect.width;
    const scaleY = tunerCanvas.height / rect.height;
    const x = Math.floor((clientX - rect.left) * scaleX);
    const y = Math.floor((clientY - rect.top) * scaleY);

    const ctx = tunerCanvas.getContext('2d');
    const p = ctx.getImageData(x, y, 1, 1).data;
    if (p[3] < 15) {
      toast('請點選單品有顏色的區域');
      return;
    }
    const hsb = rgbToHsb(p[0], p[1], p[2]);
    tunerTargetHsb = { h: hsb.h, s: hsb.s, b: hsb.b, r: p[0], g: p[1], b: p[2] };

    const swatch = document.getElementById('colorTunerTargetSwatch');
    const txt = document.getElementById('colorTunerTargetHsbText');
    if (swatch) swatch.style.background = `rgb(${p[0]},${p[1]},${p[2]})`;
    if (txt) txt.textContent = `H: ${hsb.h}°, S: ${hsb.s}%, B: ${hsb.b}%`;

    applyHsbTuning();
    pushColorTunerState();
  };
  tunerCanvas?.addEventListener('click', handleTunerCanvasPick);
  ['colorTunerHue', 'colorTunerSat', 'colorTunerBright', 'colorTunerTolerance'].forEach(id => {
    const el = document.getElementById(id);
    el?.addEventListener('input', () => {
      updateColorTunerSliderLabels();
      applyHsbTuning();
    });
    el?.addEventListener('change', () => {
      pushColorTunerState();
    });
  });
  document.getElementById('colorTunerUndoBtn')?.addEventListener('click', () => {
    if (colorTunerHistoryIndex > 0) restoreColorTunerState(colorTunerHistoryIndex - 1);
  });
  document.getElementById('colorTunerRedoBtn')?.addEventListener('click', () => {
    if (colorTunerHistoryIndex < colorTunerHistory.length - 1) restoreColorTunerState(colorTunerHistoryIndex + 1);
  });
  document.getElementById('btnResetColorTuner')?.addEventListener('click', resetColorTuner);
  document.getElementById('btnSaveColorTuner')?.addEventListener('click', saveColorTunerResult);

  // length toggle — writes directly into the tag list (長/短 are just tags now)
  document.getElementById('lengthToggle').addEventListener('click', e => {
    const btn = e.target.closest('.segment-btn');
    if (!btn) return;
    const val = btn.getAttribute('data-len');
    const isActive = pendingTags.includes(val);
    pendingTags = pendingTags.filter(t => !LENGTH_TAGS.includes(t));
    if (!isActive) pendingTags.push(val);
    formDirty = true;
    renderLengthToggle();
    renderTagPickerChips();
    autoSaveAddItemDraft();
  });

  // custom tag text input
  document.getElementById('fieldTagsCustom').addEventListener('keydown', e => {
    if (e.key !== 'Enter') return;
    e.preventDefault();
    const val = e.target.value.trim();
    if (!val) return;
    if (!pendingTags.includes(val)) pendingTags.push(val);
    formDirty = true;
    e.target.value = '';
    renderTagPickerChips();
    autoSaveAddItemDraft();
  });

  ['fieldName', 'fieldPurchaseDate', 'fieldPrice', 'fieldArchiveDirect', 'fieldMaterialCustom', 'fieldNotes', 'fieldWashThreshold'].forEach(id => {
    const el = document.getElementById(id);
    if (!el) return;
    el.addEventListener('input', () => { formDirty = true; autoSaveAddItemDraft(); });
    el.addEventListener('change', () => { formDirty = true; autoSaveAddItemDraft(); });
  });
  document.getElementById('fieldMaterialCustom')?.addEventListener('input', e => {
    pendingMaterial = e.target.value.trim();
    formDirty = true;
    renderMaterialPickerChips();
    autoSaveAddItemDraft();
  });

  // Color picker and custom color name events
  const pickerInput = document.getElementById('fieldColorPicker');
  if (pickerInput) {
    pickerInput.addEventListener('input', e => {
      const hex = e.target.value.toUpperCase();
      const fam = classifyColorFamily(hex);
      pendingColor.hex = hex;
      pendingColor.family = fam;
      if (!pendingColor.nameManual) pendingColor.name = fam;
      formDirty = true;
      syncColorFormUI();
      autoSaveAddItemDraft();
    });
  }

  const colorNameInput = document.getElementById('fieldColorName');
  if (colorNameInput) {
    colorNameInput.addEventListener('input', e => {
      const val = e.target.value.trim();
      pendingColor.name = val;
      pendingColor.nameManual = !!val;
      if (!pendingColor.family && val) {
        const match = COLOR_FAMILIES.find(f => val.includes(f.name.replace(/色$/, '')));
        if (match) pendingColor.family = match.name;
      }
      formDirty = true;
      syncColorFormUI();
      autoSaveAddItemDraft();
    });
  }

  const btnClearColor = document.getElementById('btnClearColor');
  if (btnClearColor) {
    btnClearColor.addEventListener('click', () => {
      pendingColor = { hex: '', name: '', family: '' };
      formDirty = true;
      syncColorFormUI();
      autoSaveAddItemDraft();
    });
  }

  // add / edit item form
  function saveItemForm() {
    const name = document.getElementById('fieldName').value.trim();
    if (!name) { toast('請輸入名稱'); return false; }
    const category = pendingCategory;
    const tags = pendingTags.slice();
    const material = (pendingMaterial || document.getElementById('fieldMaterialCustom')?.value || '').trim();
    const purchaseDate = document.getElementById('fieldPurchaseDate').value;
    const priceVal = document.getElementById('fieldPrice').value;
    const price = priceVal ? Number(priceVal) : null;
    const notes = document.getElementById('fieldNotes').value.trim();
    const thresholdInput = document.getElementById('fieldWashThreshold').value;
    const washThresholdOverride = thresholdInput === '' ? null : Math.max(1, Math.floor(Number(thresholdInput)));
    const archiveDirect = document.getElementById('fieldArchiveDirect').checked;
    const brand = document.getElementById('fieldBrand').value.trim();
    pendingBrandName = brand;
    const brandIcon = brand ? (pendingBrandIcon || null) : null;
    const color = pendingColor.name || '';
    const colorHex = pendingColor.hex || '';
    const colorFamily = pendingColor.family || (colorHex ? classifyColorFamily(colorHex) : '');

    if (editingItemId) {
      const item = findItem(editingItemId);
      const thresholdChanged = (item.washThresholdOverride ?? null) !== washThresholdOverride;
      const prevMat = item.material || '';
      const prevPhoto = item.image || '';
      const nextPhoto = pendingPhoto || item.image;
      const matChanged = prevMat !== material;
      const photoChanged = Boolean(nextPhoto && nextPhoto !== prevPhoto);
      Object.assign(item, {
        name, category, tags, material, purchaseDate, price, notes, washThresholdOverride,
        color, colorHex, colorFamily,
        image: nextPhoto,
        imageBack: pendingPhotoBack,
        brand, brandIcon, modifiedAt: Date.now()
      });
      if (category === 'top') {
        if (matChanged) {
          item.materialEditedByUser = Boolean(material);
          item.careTier = inferTopCareTier(item);
        } else if (!item.careTier || photoChanged) {
          item.careTier = PRESET_TOP_CARE_MAP[item.id]?.careTier || inferTopCareTier(item);
        }
        if (photoChanged && !PRESET_TOP_CARE_MAP[item.id]) {
          analyzeTopGarmentCareFromImage(item);
        }
      }
      if (thresholdChanged && item.status !== 'retired') {
        item.status = computeStatusAfterWear(item);
        item.restingSince = item.status === 'resting' ? (item.restingSince || todayStr()) : null;
        item.basketAt = item.status === 'dirty' ? (item.basketAt || todayStr()) : null;
      }
      toast('已儲存修改');
    } else {
      const newCreatedId = uid();
      const newItemObj = {
        id: newCreatedId, name, category, tags, material, purchaseDate, price, notes, washThresholdOverride,
        color, colorHex, colorFamily,
        image: pendingPhoto, imageBack: pendingPhotoBack, brand, brandIcon,
        wearCount: 0, totalWearCount: 0, status: archiveDirect ? 'retired' : 'clean',
        lastWornDate: null, wornToday: false, wearHistory: [], createdAt: Date.now(), modifiedAt: Date.now(),
        deodorizeHistory: [], stainHistory: [],
      };
      if (category === 'top') {
        if (material) newItemObj.materialEditedByUser = true;
        newItemObj.careTier = inferTopCareTier(newItemObj);
      }
      state.items.push(newItemObj);
      if (category === 'top' && pendingPhoto && !material) {
        analyzeTopGarmentCareFromImage(newItemObj);
      }
      if (!archiveDirect) {
        markNewItemIds([newCreatedId]);
      }
      toast(archiveDirect ? '已加入典藏' : '已加入衣櫥');
    }
    state.drafts.addItem = null;
    saveState();
    renderAll();
    formDirty = false;
    if (editingItemId) {
      const returnId = editingItemId;
      const wasEditingInPlace = editingInDetailDrawer;
      const cameFromDetail = wasEditingInPlace || modalStack.some(m => m.id === 'modal-item');
      const detailReturnTo = modalReturnTo;
      unmountEditFormFromDetailDrawer();
      editingItemId = null;
      if (wasEditingInPlace) {
        // The modal-item sheet never closed; update its contents without a second entrance animation.
        modalReturnTo = detailReturnTo;
        openItemDetail(returnId);
      } else {
        // Close every layer first, including an unsaved-changes prompt, before reopening details.
        forceCloseModal({ skipPersist: true });
        modalReturnTo = detailReturnTo;
        if (cameFromDetail) openItemDetail(returnId);
      }
    } else {
      forceCloseModal({ skipPersist: true });
      if (archiveDirect) activateView('wardrobe');
    }
    return true;
  }
  document.getElementById('addItemForm').addEventListener('submit', e => {
    e.preventDefault();
    saveItemForm();
  });

  // stain form submit
  document.getElementById('stainForm')?.addEventListener('submit', e => {
    e.preventDefault();
    if (!activeStainItemId) return;
    const item = findItem(activeStainItemId);
    if (!item) return;
    const date = document.getElementById('fieldStainDate').value || todayStr();
    const note = document.getElementById('fieldStainNote').value.trim() || '局部去漬';
    item.stainHistory = Array.isArray(item.stainHistory) ? item.stainHistory : [];
    item.stainHistory.unshift({ date, note });
    saveState();
    toast('已記錄除污漬護理');
    forceCloseModal({ skipPersist: true });
    openItemDetail(item.id);
  });

  // haircut tracker events
  document.getElementById('btnOpenAddHaircut')?.addEventListener('click', () => openHaircutModal());

  document.getElementById('haircutPhotoInput')?.addEventListener('change', async e => {
    const file = e.target.files?.[0];
    if (!file) return;
    toast('處理髮型照片中…');
    try {
      pendingHaircutPhoto = await compressImageFile(file, 800, 0.85);
      const preview = document.getElementById('haircutPhotoPreview');
      preview.setAttribute('style', `background-image:url('${pendingHaircutPhoto}')`);
      preview.classList.add('has-photo');
      preview.innerHTML = '';
    } catch (_) {
      toast('照片處理失敗，請換一張試試');
    }
  });

  document.getElementById('haircutForm')?.addEventListener('submit', e => {
    e.preventDefault();
    const date = document.getElementById('fieldHaircutDate').value || todayStr();
    const style = document.getElementById('fieldHaircutStyle').value.trim();
    if (!style) { toast('請輸入髮型名稱'); return; }
    const stylist = document.getElementById('fieldHaircutStylist').value.trim();
    const salon = document.getElementById('fieldHaircutSalon').value.trim();
    const length = document.getElementById('fieldHaircutLength').value.trim();
    const cycleDays = Number(document.getElementById('fieldHaircutCycle').value) || 28;
    const notes = document.getElementById('fieldHaircutNotes').value.trim();

    state.haircuts = Array.isArray(state.haircuts) ? state.haircuts : [];
    if (editingHaircutId) {
      const h = state.haircuts.find(x => x.id === editingHaircutId);
      if (h) {
        Object.assign(h, { date, style, stylist, salon, length, cycleDays, notes, image: pendingHaircutPhoto || h.image || null });
        toast('已更新髮型記錄');
      }
    } else {
      state.haircuts.unshift({
        id: uid(), date, style, stylist, salon, length, cycleDays, notes,
        image: pendingHaircutPhoto || null, createdAt: Date.now()
      });
      toast('已新增髮型記錄');
    }
    saveState();
    renderHairstyleSection();
    forceCloseModal({ skipPersist: true });
  });

  document.getElementById('btnDeleteHaircut')?.addEventListener('click', () => {
    if (!editingHaircutId) return;
    const targetId = editingHaircutId;
    openConfirm('刪除這筆髮型記錄？', '刪除後無法復原。', [
      { label: '取消', kind: 'secondary' },
      { label: '刪除', kind: 'danger', onClick: () => {
        state.haircuts = (state.haircuts || []).filter(x => x.id !== targetId);
        recordDeletedKey('haircut', targetId);
        saveState();
        renderHairstyleSection();
        forceCloseModal({ skipPersist: true });
        toast('已刪除髮型記錄');
      } }
    ]);
  });

  // skincare tracker events
  document.getElementById('btnOpenAddSkincare')?.addEventListener('click', () => openSkincareModal());
  document.getElementById('btnCalAddSkincare')?.addEventListener('click', () => openSkincareModal(null, todayStr()));

  document.querySelectorAll('#groupSkincareArea .skincare-chip').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('#groupSkincareArea .skincare-chip').forEach(b => b.classList.remove('is-active'));
      btn.classList.add('is-active');
      const hidden = document.getElementById('fieldSkincareArea');
      if (hidden) hidden.value = btn.dataset.val || '';
    });
  });

  document.querySelectorAll('#groupSkincareStage .skincare-chip').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('#groupSkincareStage .skincare-chip').forEach(b => b.classList.remove('is-active'));
      btn.classList.add('is-active');
      const hidden = document.getElementById('fieldSkincareStage');
      if (hidden) hidden.value = btn.dataset.val || '';
    });
  });

  document.getElementById('skincareForm')?.addEventListener('submit', e => {
    e.preventDefault();
    const date = document.getElementById('fieldSkincareDate').value || todayStr();
    const area = document.getElementById('fieldSkincareArea').value || '下巴';
    const stage = document.getElementById('fieldSkincareStage').value || '剛冒出發紅';
    const severity = document.getElementById('fieldSkincareSeverity').value || 'moderate';
    const cause = document.getElementById('fieldSkincareCause').value.trim();
    const treatment = document.getElementById('fieldSkincareTreatment').value.trim();
    if (!treatment) { toast('請輸入塗抹藥膏或保養對策'); return; }
    const notes = document.getElementById('fieldSkincareNotes').value.trim();

    state.skincare = Array.isArray(state.skincare) ? state.skincare : [];
    if (editingSkincareId) {
      const r = state.skincare.find(x => x.id === editingSkincareId);
      if (r) {
        Object.assign(r, { date, area, stage, severity, cause, treatment, notes });
        toast('已更新保養紀錄');
      }
    } else {
      state.skincare.unshift({
        id: uid(), date, area, stage, severity, cause, treatment, notes, createdAt: Date.now()
      });
      toast('已新增保養紀錄');
    }
    saveState();
    persistStateToDB();
    renderSkincareSection();
    renderHistory();
    forceCloseModal({ skipPersist: true });
  });

  document.getElementById('btnDeleteSkincare')?.addEventListener('click', () => {
    if (!editingSkincareId) return;
    const targetId = editingSkincareId;
    openConfirm('刪除這筆保養紀錄？', '刪除後無法復原。', [
      { label: '取消', kind: 'secondary' },
      { label: '刪除', kind: 'danger', onClick: () => {
        state.skincare = (state.skincare || []).filter(x => x.id !== targetId);
        recordDeletedKey('skincare', targetId);
        saveState();
        persistStateToDB();
        renderSkincareSection();
        renderHistory();
        forceCloseModal({ skipPersist: true });
        toast('已刪除保養紀錄');
      } }
    ]);
  });

  document.getElementById('btnUnsavedDiscard').addEventListener('click', () => {
    if (unsavedContext === 'wishlist') {
      if (editingWishlistId && wishlistEditSnapshot) {
        const item = state.wishlist.find(x => x.id === editingWishlistId);
        if (item) Object.assign(item, JSON.parse(JSON.stringify(wishlistEditSnapshot)));
      } else {
        state.drafts.wishlist = null;
      }
    } else state.drafts.addItem = null;
    saveState();
    unsavedContext = null;
    if (editingInDetailDrawer) {
      const returnId = editingItemId;
      unmountEditFormFromDetailDrawer();
      editingItemId = null;
      formDirty = false;
      const prompt = document.getElementById('modal-unsaved');
      prompt?.classList.remove('is-shown');
      setTimeout(() => prompt?.classList.remove('is-active'), 220);
      const detailSheet = document.getElementById('modal-item');
      detailSheet?.classList.remove('is-behind');
      if (detailSheet) detailSheet.style.zIndex = '610';
      if (returnId) renderItemDetail(returnId);
      return;
    }
    forceCloseModal({ skipPersist: true });
  });
  document.getElementById('btnUnsavedSave').addEventListener('click', () => {
    const context = unsavedContext;
    unsavedContext = null;
    const prompt = document.getElementById('modal-unsaved');
    prompt?.classList.remove('is-shown');
    setTimeout(() => prompt?.classList.remove('is-active'), 220);
    const saved = context === 'wishlist' ? saveWishlistForm() : saveItemForm();
    if (saved === false) {
      if (context === 'wishlist') openModal('modal-wishlist');
      else openModal(editingInDetailDrawer ? 'modal-item' : 'modal-add');
    }
  });

  document.getElementById('btnRetireItem').addEventListener('click', () => {
    if (editingItemId) {
      const targetId = editingItemId;
      formDirty = false;
      modalReturnTo = null;
      modalStack = [];
      if (editingInDetailDrawer) unmountEditFormFromDetailDrawer();
      editingItemId = null;
      retireItem(targetId);
      forceCloseModal({ skipPersist: true });
      activateView('wardrobe');
    }
  });
  document.getElementById('btnDeleteItem').addEventListener('click', () => {
    if (!editingItemId) return;
    const targetId = editingItemId;
    openConfirm('永久刪除單品？', '此動作無法復原，確定要永久刪除這件單品嗎？', [
      { label: '取消', kind: 'secondary' },
      { label: '永久刪除', kind: 'danger', onClick: () => {
        formDirty = false;
        modalReturnTo = null;
        modalStack = [];
        deleteItemPermanently(targetId);
        unmountEditFormFromDetailDrawer();
        forceCloseModal();
        toast('已永久刪除單品');
      } }
    ]);
  });

  // laundry day (whole-basket cadence)
  document.getElementById('card-basket').addEventListener('click', openLaundryModal);
  document.getElementById('card-basket').addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openLaundryModal(); } });
  document.getElementById('btnBasketInfo')?.addEventListener('click', e => {
    e.stopPropagation();
    openLaundryHistory();
  });
  document.getElementById('btnLaundryHistoryInfo')?.addEventListener('click', openLaundryHistory);
  document.getElementById('card-rack').addEventListener('click', openRackOverview);
  document.getElementById('card-rack').addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openRackOverview(); } });
  wireLongPressLaundryDone();
  document.getElementById('btnLaundryPostpone').addEventListener('click', () => { postponeLaundry(); closeModal(); });
  document.getElementById('btnLaundrySelectMode')?.addEventListener('click', () => setLaundrySelectMode(!uiLaundrySelectMode));
  document.getElementById('btnLaundryCancelSelect')?.addEventListener('click', () => setLaundrySelectMode(false));
  document.getElementById('btnLaundrySelectAll')?.addEventListener('click', () => {
    const dirtyItems = state.items.filter(i => i.status === 'dirty' && !isPreCutoffDirtyToday(i));
    const pendingConsumables = getPendingLaundryConsumables();
    const allIds = [...dirtyItems.map(i => i.id), ...pendingConsumables.map(c => c.id)];
    const allSelected = allIds.length > 0 && allIds.every(id => uiLaundrySelectedIds.has(id));
    if (allSelected) uiLaundrySelectedIds.clear();
    else allIds.forEach(id => uiLaundrySelectedIds.add(id));
    updateLaundrySelectUi();
    renderLaundryOverview();
  });
  document.getElementById('btnLaundryCustomDateWash')?.addEventListener('click', openLaundrySelectedDateChooser);

  // calendar: swipe between months + jump-to-date + tap title to return to today
  wireCalendarSwipe();
  document.getElementById('calTitle').addEventListener('click', () => {
    const d = new Date();
    uiCalMonth = { y: d.getFullYear(), m: d.getMonth() };
    renderHistory();
  });
  document.getElementById('calJumpBtn').addEventListener('click', () => {
    document.getElementById('jumpDateInput').value = todayStr();
    openModal('modal-jump');
  });
  document.getElementById('btnJumpGo').addEventListener('click', () => {
    const val = document.getElementById('jumpDateInput').value;
    if (!val) return;
    const d = new Date(val + 'T00:00:00');
    uiCalMonth = { y: d.getFullYear(), m: d.getMonth() };
    renderHistory();
    closeModal();
    const entries = allOotdEntries();
    const entry = entries.find(e => e.date === val);
    if (entry) openDayDetail(val, entry);
  });

  // settings: number-grid picker for wash thresholds (+ towel cycle days)
  document.querySelectorAll('.threshold-picker-btn').forEach(btn => {
    btn.addEventListener('click', () => openNumberGridPicker(btn));
  });
  document.getElementById('btnMoreThresholds')?.addEventListener('click', () => {
    document.getElementById('moreThresholdsWrap')?.classList.toggle('is-hidden');
    saveSettingsDraft();
  });
  ['settingName'].forEach(id => {
    const el = document.getElementById(id);
    if (!el) return;
    el.addEventListener('input', saveSettingsDraft);
    el.addEventListener('change', saveSettingsDraft);
  });
  document.getElementById('avatarInput').addEventListener('change', async e => {
    const file = e.target.files?.[0];
    if (!file) return;
    try { state.profile.avatar = await compressImageFile(file, 320, 0.86); saveState(); renderAvatar(); toast('頭像已更新'); }
    catch (err) { toast('頭像處理失敗，請換一張圖片'); }
    e.target.value = '';
  });
  document.getElementById('btnClearAvatar').addEventListener('click', () => { state.profile.avatar = ''; saveState(); renderAvatar(); toast('已移除自訂頭像'); });
  // Home weather pill -> detail comparison modal
  document.getElementById('sceneWeather')?.addEventListener('click', openWeatherDetailModal);
  document.getElementById('btnWeatherDetailSettings')?.addEventListener('click', () => {
    syncWeatherSettings();
    pushModal('modal-weather-settings');
  });
  document.getElementById('wdDaySegment')?.addEventListener('click', e => {
    const btn = e.target.closest('[data-wd-day]');
    if (!btn) return;
    const day = btn.getAttribute('data-wd-day');
    if (day !== 'today' && day !== 'yesterday') return;
    uiWeatherDetailDay = day;
    renderWeatherDetailModal();
  });

  // Weather settings modal entrance
  document.getElementById('btnOpenWeatherSettings')?.addEventListener('click', () => {
    syncWeatherSettings();
    openModal('modal-weather-settings');
  });

  // Weather Carousel Nav
  document.getElementById('btnWeatherPrev')?.addEventListener('click', () => {
    currentPreviewSceneIndex = (currentPreviewSceneIndex - 1 + WEATHER_PREVIEW_SCENES.length) % WEATHER_PREVIEW_SCENES.length;
    updateWeatherPreview();
  });
  document.getElementById('btnWeatherNext')?.addEventListener('click', () => {
    currentPreviewSceneIndex = (currentPreviewSceneIndex + 1) % WEATHER_PREVIEW_SCENES.length;
    updateWeatherPreview();
  });

  function applyWeatherSimulation(simKey) {
    if (simKey === 'real') {
      state.weatherSimulation = null;
      refreshWeather(true);
      toast('已恢復真實天氣');
      renderHeader();
      renderWeather();
      return;
    }
    const SIM_CONFIGS = {
      clear_day: { weather_code: 0, is_day: 1, temperature_2m: 26, label: '晴朗・白天', city: '情境模擬' },
      clear_night: { weather_code: 0, is_day: 0, temperature_2m: 20, label: '晴朗・夜晚', city: '情境模擬' },
      cloudy_day: { weather_code: 3, is_day: 1, temperature_2m: 22, label: '陰天・白天', city: '情境模擬' },
      cloudy_night: { weather_code: 3, is_day: 0, temperature_2m: 19, label: '陰天・夜晚', city: '情境模擬' },
      rain_day: { weather_code: 61, is_day: 1, temperature_2m: 21, label: '小雨・白天', city: '情境模擬' },
      rain_night: { weather_code: 61, is_day: 0, temperature_2m: 18, label: '小雨・夜晚', city: '情境模擬' },
      heavy_day: { weather_code: 65, is_day: 1, temperature_2m: 19, label: '大雨・白天', city: '情境模擬' },
      heavy_night: { weather_code: 65, is_day: 0, temperature_2m: 17, label: '大雨・夜晚', city: '情境模擬' },
      sun_shower: { weather_code: 80, is_day: 1, temperature_2m: 24, label: '晴時多雲偶陣雨', city: '情境模擬' },
    };
    const cfg = SIM_CONFIGS[simKey];
    if (!cfg) return;
    state.weatherSimulation = simKey;
    if (!state.profile.weather) state.profile.weather = {};
    const curCity = state.profile.weather.city || '桃園市中壢區';
    const curArea = state.profile.weather.area || '桃園市中壢區';
    state.profile.weather.city = curCity;
    state.profile.weather.area = curArea;
    state.profile.weather.current = { weather_code: cfg.weather_code, is_day: cfg.is_day, temperature_2m: cfg.temperature_2m };
    state.profile.weather.updatedAt = Date.now();
    saveState({ action: `切換天氣情境至「${cfg.label}」` });
    renderHeader();
    renderWeather();
    syncWeatherSettings();
    toast(`已套用天氣情境：${cfg.label}`);
  }

  document.getElementById('btnApplyPreviewScene')?.addEventListener('click', () => {
    const scene = WEATHER_PREVIEW_SCENES[currentPreviewSceneIndex];
    if (!scene) return;
    applyWeatherSimulation(scene.id);
    updateWeatherPreview();
  });

  document.getElementById('btnResetRealWeather')?.addEventListener('click', () => {
    state.weatherSimulation = null;
    refreshWeather(true);
    toast('已恢復跟隨真實天氣');
    currentPreviewSceneIndex = 0;
    updateWeatherPreview();
  });

  // Use Current Location (GPS)
  document.getElementById('btnUseCurrentLocation')?.addEventListener('click', () => {
    const btn = document.getElementById('btnUseCurrentLocation');
    const statusEl = document.getElementById('weatherStatus');
    if (!navigator.geolocation) {
      toast('此裝置或瀏覽器不支援 GPS 定位');
      return;
    }
    btn.disabled = true;
    const oldText = btn.innerHTML;
    btn.innerHTML = `<span class="icon-inline">${ICONS.mapPin}</span> 正在取得 GPS 定位…`;
    if (statusEl) statusEl.textContent = '正在連線 GPS 衛星…';

    navigator.geolocation.getCurrentPosition(
      async (pos) => {
        const lat = pos.coords.latitude;
        const lon = pos.coords.longitude;
        if (statusEl) statusEl.textContent = '已取得經緯度，正在解析行政區…';
        let cityName = '目前位置';
        let areaLabel = '';

        try {
          const res = await fetch(`https://nominatim.openstreetmap.org/reverse?lat=${lat}&lon=${lon}&format=json&accept-language=zh-TW`, {
            headers: { 'User-Agent': 'WardrobeMasterApp/1.0' }
          });
          if (res.ok) {
            const data = await res.json();
            const addr = data.address || {};
            const city = addr.city || addr.county || addr.state || '';
            const town = addr.town || addr.suburb || addr.district || '';
            if (city || town) {
              areaLabel = `${city}${town}`;
              cityName = town || city || '目前位置';
            }
          }
        } catch (e) {
          console.warn('Reverse geocoding error:', e);
        }

        if (!areaLabel) areaLabel = cityName;

        state.profile.weather = Object.assign(state.profile.weather || {}, {
          city: cityName,
          area: areaLabel,
          latitude: lat,
          longitude: lon,
          timezone: 'auto',
          current: null,
          detailCache: null,
          updatedAt: 0,
        });
        saveState({ action: `設定天氣地點為「${areaLabel}」` });
        btn.innerHTML = oldText;
        btn.disabled = false;
        toast(`已定位至「${areaLabel}」`);
        await refreshWeather(true);
        updateWeatherPreview();
      },
      (err) => {
        btn.innerHTML = oldText;
        btn.disabled = false;
        let msg = '無法取得定位權限';
        if (err.code === 1) msg = '請允許位置權限以取得目前天氣';
        else if (err.code === 2) msg = '位置訊號不可用';
        else if (err.code === 3) msg = '定位逾時';
        toast(msg);
        if (statusEl) statusEl.textContent = msg + '，可手動搜尋城市。';
      },
      { enableHighAccuracy: true, timeout: 10000, maximumAge: 60000 }
    );
  });

  document.getElementById('btnWeatherSearch')?.addEventListener('click', searchWeatherCities);
  document.getElementById('weatherCityInput')?.addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); searchWeatherCities(); } });
  document.getElementById('weatherSearchResults')?.addEventListener('click', e => {
    const btn = e.target.closest('.weather-result');
    if (!btn) return;
    const loc = e.currentTarget._locations?.[Number(btn.dataset.weatherIndex)];
    selectWeatherLocation(loc);
  });
  document.getElementById('weatherAlertEnabled')?.addEventListener('change', e => {
    state.profile.weather.alertEnabled = !!e.target.checked;
    saveState({ action: e.target.checked ? '開啟明日降溫提醒' : '關閉明日降溫提醒' });
    renderNotifications();
  });
  document.getElementById('weatherDropThreshold')?.addEventListener('change', e => {
    state.profile.weather.tempDropThreshold = Math.max(1, Number(e.target.value) || 4);
    saveState({ action: `設定降溫提醒門檻為 ${state.profile.weather.tempDropThreshold}°C` });
    renderNotifications();
  });
  document.getElementById('btnWeatherAlertWardrobe')?.addEventListener('click', () => {
    forceCloseModal({ skipPersist: true });
    openWeatherDetailModal();
  });

  document.getElementById('btnWeatherRefresh')?.addEventListener('click', () => {
    state.weatherSimulation = null;
    refreshWeather(true);
    toast('已同步最新氣象資料');
    updateWeatherPreview();
  });

  // Weather fine-tunings
  document.getElementById('weatherTempOffset')?.addEventListener('input', e => {
    const val = Number(e.target.value);
    const out = document.getElementById('weatherTempOffsetValue');
    if (out) out.textContent = (val > 0 ? `+${val}` : `${val}`) + '°C';
    if (!state.profile.weather) state.profile.weather = {};
    state.profile.weather.tempOffset = val;
    renderWeather();
    updateWeatherPreview();
  });
  document.getElementById('weatherTempOffset')?.addEventListener('change', () => {
    saveState();
  });
  document.getElementById('btnTempUnitC')?.addEventListener('click', () => {
    if (!state.profile.weather) state.profile.weather = {};
    state.profile.weather.tempUnit = 'C';
    saveState();
    syncWeatherSettings();
    renderWeather();
  });
  document.getElementById('btnTempUnitF')?.addEventListener('click', () => {
    if (!state.profile.weather) state.profile.weather = {};
    state.profile.weather.tempUnit = 'F';
    saveState();
    syncWeatherSettings();
    renderWeather();
  });

  document.getElementById('btnUndo').addEventListener('click', undoState);
  document.getElementById('btnRedo').addEventListener('click', redoState);
  document.addEventListener('keydown', e => {
    if (!(e.metaKey || e.ctrlKey) || e.altKey) return;
    const key = e.key.toLowerCase();
    if (key !== 'z' && key !== 'y') return;
    const target = e.target;
    if (target?.matches?.('input, textarea, select, [contenteditable="true"]')) return;
    e.preventDefault();
    if (key === 'y' || (key === 'z' && e.shiftKey)) {
      redoState();
    } else if (key === 'z' && !e.shiftKey) {
      undoState();
    }
  });

  document.getElementById('settingsForm').addEventListener('submit', e => {
    e.preventDefault();
    readSettingsDraft();
    saveSettingsDraft();
    renderAll();
    renderAvatar();
    toast('設定已儲存');
    modalReturnTo = null;
    forceCloseModal();
  });
  document.getElementById('btnSettingsHeaderSave')?.addEventListener('click', () => {
    document.getElementById('settingsForm')?.requestSubmit();
  });

  document.getElementById('btnOpenReleaseNotes')?.addEventListener('click', () => {
    const historyWrap = document.getElementById('releaseNotesHistoryWrap');
    const titleEl = document.getElementById('releaseNotesTitle');
    if (historyWrap) historyWrap.classList.remove('is-hidden');
    if (titleEl) titleEl.textContent = '版本資訊';
    openModal('modal-release-notes');
  });
  document.getElementById('btnCloseReleaseNotes')?.addEventListener('click', () => {
    try { localStorage.setItem('wm_seen_version', CURRENT_APP_VERSION); } catch (e) {}
    closeModal();
  });

  setupInspirationCarousel();
  setupSandboxInteractions();
}

const CURRENT_APP_VERSION = 'v151';

function checkOverdueConsumableAlert() {
  const K = 'wm_consumable_popup_shown_v1';
  try {
    if (sessionStorage.getItem(K) === '1') return;
  } catch (_) {}
  const overdueNotifs = getNotifications().filter(n => n.type === 'consumable');
  if (!overdueNotifs.length) return;
  const activeModal = document.querySelector('.modal-sheet.is-active');
  if (activeModal) return;
  try { sessionStorage.setItem(K, '1'); } catch (_) {}
  if (overdueNotifs.length === 1) {
    const target = overdueNotifs[0];
    openConfirm('生活用品更換提醒', `${target.text}。是否要現在處理並重新計算週期？`, [
      { label: '稍後處理', kind: 'secondary' },
      { label: '立即處理', kind: 'primary', onClick: () => handleConsumableReset(target.id) }
    ]);
  } else {
    const lines = overdueNotifs.map(n => n.text).join('\n');
    openConfirm('生活用品更換提醒', lines, [
      { label: '稍後處理', kind: 'secondary' },
      { label: '前往提醒中心', kind: 'primary', onClick: () => {
        setTimeout(() => {
          renderNotifications();
          openModal('modal-notifications');
        }, 50);
      } }
    ]);
  }
}

function checkVersionUpdateNotice() {
  const K = 'wm_seen_version';
  let seen = null;
  try { seen = localStorage.getItem(K); } catch (e) {}
  if (seen === CURRENT_APP_VERSION) {
    setTimeout(() => checkOverdueConsumableAlert(), 650);
    return;
  }
  setTimeout(() => {
    const historyWrap = document.getElementById('releaseNotesHistoryWrap');
    const titleEl = document.getElementById('releaseNotesTitle');
    if (historyWrap) historyWrap.classList.add('is-hidden');
    if (titleEl) titleEl.textContent = `已更新至 ${CURRENT_APP_VERSION}`;
    const noteModal = document.getElementById('modal-release-notes');
    if (noteModal && !noteModal._consumableHooked) {
      noteModal._consumableHooked = true;
      const hookClose = () => {
        setTimeout(() => checkOverdueConsumableAlert(), 320);
      };
      noteModal.querySelectorAll('[data-close]').forEach(btn => btn.addEventListener('click', hookClose, { once: true }));
    }
    openModal('modal-release-notes');
    try { localStorage.setItem(K, CURRENT_APP_VERSION); } catch (e) {}
  }, 700);
}

/* ============================================================
   INSPIRATION CAROUSEL & SANDBOX MODE
   ============================================================ */
function setupInspirationCarousel() {
  const track = document.getElementById('inspireCarouselTrack');
  const dots = document.querySelectorAll('#inspireCarouselDots .dot');
  if (!track || !dots.length) return;

  const updateDots = () => {
    const scrollLeft = track.scrollLeft;
    const width = track.clientWidth || 1;
    const activeIdx = Math.round(scrollLeft / width);
    dots.forEach((dot, idx) => dot.classList.toggle('is-active', idx === activeIdx));
  };

  if (!track._hasCarouselBound) {
    track._hasCarouselBound = true;
    track.addEventListener('scroll', updateDots, { passive: true });
    dots.forEach((dot, idx) => {
      dot.addEventListener('click', () => {
        track.scrollTo({ left: idx * track.clientWidth, behavior: 'smooth' });
      });
    });
  }

  const heroSandbox = document.getElementById('btnOpenSandboxHero');
  if (heroSandbox && !heroSandbox._hasSandboxHeroBound) {
    heroSandbox._hasSandboxHeroBound = true;
    heroSandbox.addEventListener('click', () => openSandboxMode());
  }
}

let selectedSandboxItemId = null;
let sandboxMaxZIndex = 10;
let sandboxUndoStack = [];
let sandboxRedoStack = [];

function pushSandboxHistory() {
  sandboxUndoStack.push(cloneState(state.sandboxItems));
  if (sandboxUndoStack.length > 40) sandboxUndoStack.shift();
  sandboxRedoStack = [];
  updateSandboxHistoryControls();
}

function updateSandboxHistoryControls() {
  const btnUndo = document.getElementById('btnSandboxUndo');
  const btnRedo = document.getElementById('btnSandboxRedo');
  if (btnUndo) btnUndo.disabled = sandboxUndoStack.length === 0;
  if (btnRedo) btnRedo.disabled = sandboxRedoStack.length === 0;
}

function sandboxUndo() {
  if (sandboxUndoStack.length === 0) return;
  sandboxRedoStack.push(cloneState(state.sandboxItems));
  state.sandboxItems = sandboxUndoStack.pop();
  if (selectedSandboxItemId && !state.sandboxItems.some(it => it.id === selectedSandboxItemId)) {
    selectedSandboxItemId = null;
  }
  renderSandboxCanvas();
  saveState();
  updateSandboxHistoryControls();
  toast('已復原');
}

function sandboxRedo() {
  if (sandboxRedoStack.length === 0) return;
  sandboxUndoStack.push(cloneState(state.sandboxItems));
  state.sandboxItems = sandboxRedoStack.pop();
  if (selectedSandboxItemId && !state.sandboxItems.some(it => it.id === selectedSandboxItemId)) {
    selectedSandboxItemId = null;
  }
  renderSandboxCanvas();
  saveState();
  updateSandboxHistoryControls();
  toast('已重做');
}

function openSandboxMode() {
  selectedSandboxItemId = null;
  sandboxUndoStack = [];
  sandboxRedoStack = [];
  const page = document.getElementById('page-sandbox');
  if (page) {
    page.classList.add('is-active');
  }
  updateSandboxHeaderName();
  updateSandboxHistoryControls();
  renderSandboxCanvas();
  applyStaticIcons();
}

function closeSandboxMode() {
  const page = document.getElementById('page-sandbox');
  if (page) {
    page.classList.remove('is-active');
  }
  selectedSandboxItemId = null;
  hideSandboxToolbar();
  saveState();
}

function selectSandboxItem(id) {
  selectedSandboxItemId = id;
  const canvas = document.getElementById('sandboxCanvas');
  if (canvas) {
    canvas.querySelectorAll('.sandbox-item').forEach(el => {
      el.classList.toggle('is-selected', el.dataset.id === id);
    });
  }
  if (id) {
    updateSandboxToolbar();
  } else {
    hideSandboxToolbar();
  }
}

function hideSandboxToolbar() {
  const toolbar = document.getElementById('sandboxItemToolbar');
  if (toolbar) toolbar.classList.add('is-hidden');
}

function renderSandboxCanvas() {
  const canvas = document.getElementById('sandboxCanvas');
  const hint = document.getElementById('sandboxEmptyHint');
  const toolbar = document.getElementById('sandboxItemToolbar');
  if (!canvas) return;

  if (!Array.isArray(state.sandboxItems)) state.sandboxItems = [];

  // Clean existing rendered items
  canvas.querySelectorAll('.sandbox-item').forEach(el => el.remove());

  if (state.sandboxItems.length === 0) {
    if (hint) hint.hidden = false;
    if (toolbar) toolbar.classList.add('is-hidden');
    return;
  }

  if (hint) hint.hidden = true;

  state.sandboxItems.forEach(item => {
    const el = document.createElement('div');
    el.className = 'sandbox-item' +
      (item.id === selectedSandboxItemId ? ' is-selected' : '') +
      (item.locked ? ' is-locked' : '');
    el.id = `sandbox-item-${item.id}`;
    el.dataset.id = item.id;
    el.style.left = `${item.x}px`;
    el.style.top = `${item.y}px`;
    el.style.zIndex = item.zIndex || 1;
    el.style.transform = `scale(${item.scale || 1})`;

    if (item.image) {
      const img = document.createElement('img');
      img.src = item.image;
      img.alt = item.name || '單品';
      img.draggable = false;
      el.appendChild(img);
    } else {
      const ph = document.createElement('div');
      ph.className = 'sandbox-item-placeholder';
      ph.innerHTML = `<span class="rack-chip-thumb">${categoryIcon(item.category || 'top')}</span><span>${escapeHtml(item.name || '單品')}</span>`;
      el.appendChild(ph);
    }

    canvas.appendChild(el);
  });

  if (selectedSandboxItemId) {
    updateSandboxToolbar();
  } else {
    hideSandboxToolbar();
  }
}

function updateSandboxToolbar() {
  const toolbar = document.getElementById('sandboxItemToolbar');
  if (!toolbar) return;
  if (!selectedSandboxItemId) {
    toolbar.classList.add('is-hidden');
    return;
  }
  const itemEl = document.getElementById(`sandbox-item-${selectedSandboxItemId}`);
  const viewport = document.getElementById('sandboxCanvasViewport');
  if (!itemEl || !viewport) {
    toolbar.classList.add('is-hidden');
    return;
  }

  const currentItem = state.sandboxItems.find(it => it.id === selectedSandboxItemId);
  const lockLabel = document.getElementById('sandboxLockLabel');
  if (lockLabel && currentItem) {
    lockLabel.textContent = currentItem.locked ? '解鎖' : '鎖定';
  }

  toolbar.classList.remove('is-hidden');
  const itemRect = itemEl.getBoundingClientRect();
  const vpRect = viewport.getBoundingClientRect();
  const tbW = toolbar.offsetWidth || 230;
  const tbH = toolbar.offsetHeight || 38;

  // 優先置於選中物件上方置中
  let top = itemRect.top - vpRect.top - tbH - 8;
  let left = itemRect.left - vpRect.left + (itemRect.width - tbW) / 2;

  // 若上方被頂部吃掉，則改置於物件下方
  if (top < 8) {
    top = itemRect.bottom - vpRect.top + 8;
  }

  // 邊界安全防護：絕不超出可視畫布上下左右任何邊緣
  top = Math.max(8, Math.min(vpRect.height - tbH - 8, top));
  left = Math.max(8, Math.min(vpRect.width - tbW - 8, left));

  toolbar.style.top = `${Math.round(top)}px`;
  toolbar.style.left = `${Math.round(left)}px`;
}

function setupSandboxInteractions() {
  const canvas = document.getElementById('sandboxCanvas');
  const viewport = document.getElementById('sandboxCanvasViewport');
  if (!canvas || !viewport || canvas._hasSandboxInteractions) return;
  canvas._hasSandboxInteractions = true;

  // Touch gesture state
  let touchMode = 'none'; // 'drag' | 'pinch' | 'none'
  let activeDragItem = null;
  let touchStartX = 0, touchStartY = 0;
  let itemStartX = 0, itemStartY = 0;

  let pinchInitialDist = 0;
  let pinchInitialScale = 1;
  let pinchTargetItem = null;
  let preGestureSnapshot = null;

  // 1. TOUCH EVENTS (Mobile Safari / iOS / Android)
  viewport.addEventListener('touchstart', e => {
    // 2-finger touch -> Pinch Zoom Mode strictly (only if not already dragging)
    if (e.touches.length === 2 && touchMode !== 'drag') {
      touchMode = 'pinch';
      hideSandboxToolbar();
      activeDragItem = null; // Cancel drag immediately

      const item0 = e.touches[0].target.closest('.sandbox-item');
      const item1 = e.touches[1].target.closest('.sandbox-item');
      const targetEl = item0 || item1 || (selectedSandboxItemId ? document.getElementById(`sandbox-item-${selectedSandboxItemId}`) : null);

      if (targetEl) {
        const id = targetEl.dataset.id;
        selectSandboxItem(id);
        pinchTargetItem = state.sandboxItems.find(it => it.id === id);
        if (pinchTargetItem) {
          if (pinchTargetItem.locked) {
            pinchTargetItem = null;
            touchMode = 'none';
            e.preventDefault();
            return;
          }
          preGestureSnapshot = cloneState(state.sandboxItems);
          pinchInitialScale = pinchTargetItem.scale || 1;
          pinchInitialDist = Math.hypot(
            e.touches[0].clientX - e.touches[1].clientX,
            e.touches[0].clientY - e.touches[1].clientY
          );
        }
      } else {
        pinchTargetItem = null;
      }
      e.preventDefault();
      return;
    }

    // 1-finger touch -> Drag / Selection Mode strictly
    if (e.touches.length === 1) {
      const itemEl = e.target.closest('.sandbox-item');
      if (itemEl) {
        const id = itemEl.dataset.id;
        const targetItem = state.sandboxItems.find(it => it.id === id);
        if (targetItem) {
          selectSandboxItem(id);
          if (targetItem.locked) {
            touchMode = 'none';
            activeDragItem = null;
            e.preventDefault();
            return;
          }
          touchMode = 'drag';
          activeDragItem = targetItem;
          preGestureSnapshot = cloneState(state.sandboxItems);
          sandboxMaxZIndex++;
          activeDragItem.zIndex = sandboxMaxZIndex;
          itemEl.style.zIndex = sandboxMaxZIndex;
          itemEl.classList.add('is-dragging');
          hideSandboxToolbar(); // Hide during drag!

          touchStartX = e.touches[0].clientX;
          touchStartY = e.touches[0].clientY;
          itemStartX = activeDragItem.x;
          itemStartY = activeDragItem.y;
        }
        e.preventDefault();
      } else if (!e.target.closest('#sandboxItemToolbar')) {
        // Tapped empty canvas
        touchMode = 'none';
        activeDragItem = null;
        selectSandboxItem(null);
      }
    }
  }, { passive: false });

  viewport.addEventListener('touchmove', e => {
    // Two fingers -> strictly pinch zoom, NO drag
    if (touchMode === 'pinch' && e.touches.length === 2) {
      if (pinchTargetItem && pinchInitialDist > 10 && !pinchTargetItem.locked) {
        const dist = Math.hypot(
          e.touches[0].clientX - e.touches[1].clientX,
          e.touches[0].clientY - e.touches[1].clientY
        );
        const factor = dist / pinchInitialDist;
        const newScale = Math.min(3.5, Math.max(0.3, pinchInitialScale * factor));
        pinchTargetItem.scale = Number(newScale.toFixed(2));
        const el = document.getElementById(`sandbox-item-${pinchTargetItem.id}`);
        if (el) {
          el.style.transform = `scale(${pinchTargetItem.scale})`;
        }
      }
      e.preventDefault();
      return;
    }

    // Single finger -> strictly drag, strictly keep scale constant
    if (touchMode === 'drag' && activeDragItem && !activeDragItem.locked) {
      if (e.touches.length > 1) {
        e.preventDefault();
        return;
      }
      const dx = e.touches[0].clientX - touchStartX;
      const dy = e.touches[0].clientY - touchStartY;

      activeDragItem.x = Math.round(itemStartX + dx);
      activeDragItem.y = Math.round(itemStartY + dy);
      const el = document.getElementById(`sandbox-item-${activeDragItem.id}`);
      if (el) {
        el.style.left = `${activeDragItem.x}px`;
        el.style.top = `${activeDragItem.y}px`;
        el.style.transform = `scale(${activeDragItem.scale || 1})`;
      }
      e.preventDefault();
    }
  }, { passive: false });

  const handleTouchEnd = e => {
    if (e.touches.length === 0) {
      if (activeDragItem) {
        const el = document.getElementById(`sandbox-item-${activeDragItem.id}`);
        if (el) el.classList.remove('is-dragging');
      }
      if (touchMode === 'drag' || touchMode === 'pinch') {
        if (preGestureSnapshot && JSON.stringify(preGestureSnapshot) !== JSON.stringify(state.sandboxItems)) {
          sandboxUndoStack.push(preGestureSnapshot);
          if (sandboxUndoStack.length > 40) sandboxUndoStack.shift();
          sandboxRedoStack = [];
          updateSandboxHistoryControls();
        }
        saveState();
      }
      preGestureSnapshot = null;
      touchMode = 'none';
      activeDragItem = null;
      pinchTargetItem = null;

      // When drag/pinch ends, show mini toolbar beside the selected item
      if (selectedSandboxItemId) {
        updateSandboxToolbar();
      }
    } else if (e.touches.length === 1) {
      // Transitioned from 2 fingers to 1 finger -> do NOT resume drag
      touchMode = 'none';
      activeDragItem = null;
      pinchTargetItem = null;
    }
  };

  viewport.addEventListener('touchend', handleTouchEnd);
  viewport.addEventListener('touchcancel', handleTouchEnd);

  // 2. DESKTOP / MOUSE EVENTS
  let isMouseDown = false;
  viewport.addEventListener('mousedown', e => {
    const itemEl = e.target.closest('.sandbox-item');
    if (itemEl) {
      const id = itemEl.dataset.id;
      const targetItem = state.sandboxItems.find(it => it.id === id);
      if (targetItem) {
        selectSandboxItem(id);
        if (targetItem.locked) {
          activeDragItem = null;
          isMouseDown = false;
          return;
        }
        activeDragItem = targetItem;
        preGestureSnapshot = cloneState(state.sandboxItems);
        isMouseDown = true;
        sandboxMaxZIndex++;
        activeDragItem.zIndex = sandboxMaxZIndex;
        itemEl.style.zIndex = sandboxMaxZIndex;
        itemEl.classList.add('is-dragging');
        hideSandboxToolbar();

        touchStartX = e.clientX;
        touchStartY = e.clientY;
        itemStartX = activeDragItem.x;
        itemStartY = activeDragItem.y;
      }
    } else if (!e.target.closest('#sandboxItemToolbar')) {
      selectSandboxItem(null);
    }
  });

  window.addEventListener('mousemove', e => {
    if (!isMouseDown || !activeDragItem || activeDragItem.locked) return;
    const dx = e.clientX - touchStartX;
    const dy = e.clientY - touchStartY;
    activeDragItem.x = Math.round(itemStartX + dx);
    activeDragItem.y = Math.round(itemStartY + dy);
    const el = document.getElementById(`sandbox-item-${activeDragItem.id}`);
    if (el) {
      el.style.left = `${activeDragItem.x}px`;
      el.style.top = `${activeDragItem.y}px`;
    }
  });

  window.addEventListener('mouseup', () => {
    if (isMouseDown) {
      if (activeDragItem) {
        const el = document.getElementById(`sandbox-item-${activeDragItem.id}`);
        if (el) el.classList.remove('is-dragging');
      }
      isMouseDown = false;
      if (preGestureSnapshot && JSON.stringify(preGestureSnapshot) !== JSON.stringify(state.sandboxItems)) {
        sandboxUndoStack.push(preGestureSnapshot);
        if (sandboxUndoStack.length > 40) sandboxUndoStack.shift();
        sandboxRedoStack = [];
        updateSandboxHistoryControls();
      }
      preGestureSnapshot = null;
      activeDragItem = null;
      saveState();
      if (selectedSandboxItemId) {
        updateSandboxToolbar();
      }
    }
  });

  // Desktop mouse wheel to zoom selected item
  viewport.addEventListener('wheel', e => {
    if (!selectedSandboxItemId) return;
    const item = state.sandboxItems.find(it => it.id === selectedSandboxItemId);
    if (!item || item.locked) return;
    e.preventDefault();
    pushSandboxHistory();
    const delta = e.deltaY < 0 ? 0.05 : -0.05;
    const currentScale = item.scale || 1;
    item.scale = Number(Math.min(3.5, Math.max(0.3, currentScale + delta)).toFixed(2));
    const el = document.getElementById(`sandbox-item-${item.id}`);
    if (el) {
      el.style.transform = `scale(${item.scale})`;
    }
    updateSandboxToolbar();
    saveState();
  }, { passive: false });

  // Topbar Undo & Redo buttons
  const btnUndo = document.getElementById('btnSandboxUndo');
  if (btnUndo) {
    btnUndo.onclick = () => sandboxUndo();
  }
  const btnRedo = document.getElementById('btnSandboxRedo');
  if (btnRedo) {
    btnRedo.onclick = () => sandboxRedo();
  }

  // Duplicate button
  const btnDup = document.getElementById('btnSandboxDuplicate');
  if (btnDup) {
    btnDup.onclick = e => {
      e.stopPropagation();
      if (!selectedSandboxItemId) return;
      const src = state.sandboxItems.find(it => it.id === selectedSandboxItemId);
      if (!src) return;
      pushSandboxHistory();
      sandboxMaxZIndex++;
      const clone = {
        ...src,
        id: uid(),
        x: src.x + 20,
        y: src.y + 20,
        zIndex: sandboxMaxZIndex
      };
      state.sandboxItems.push(clone);
      selectedSandboxItemId = clone.id;
      saveState();
      renderSandboxCanvas();
      toast('已複製單品');
    };
  }

  // Layer Up button
  const btnLayerUp = document.getElementById('btnSandboxLayerUp');
  if (btnLayerUp) {
    btnLayerUp.onclick = e => {
      e.stopPropagation();
      if (!selectedSandboxItemId) return;
      const src = state.sandboxItems.find(it => it.id === selectedSandboxItemId);
      if (!src) return;
      pushSandboxHistory();
      sandboxMaxZIndex++;
      src.zIndex = sandboxMaxZIndex;
      const el = document.getElementById(`sandbox-item-${src.id}`);
      if (el) el.style.zIndex = src.zIndex;
      saveState();
      toast('已上移圖層');
    };
  }

  // Layer Down button
  const btnLayerDown = document.getElementById('btnSandboxLayerDown');
  if (btnLayerDown) {
    btnLayerDown.onclick = e => {
      e.stopPropagation();
      if (!selectedSandboxItemId) return;
      const src = state.sandboxItems.find(it => it.id === selectedSandboxItemId);
      if (!src) return;
      pushSandboxHistory();
      const minZ = Math.min(...state.sandboxItems.map(it => it.zIndex || 1));
      src.zIndex = Math.max(1, minZ - 1);
      const el = document.getElementById(`sandbox-item-${src.id}`);
      if (el) el.style.zIndex = src.zIndex;
      saveState();
      toast('已下移圖層');
    };
  }

  // Lock / Unlock button
  const btnLock = document.getElementById('btnSandboxLock');
  if (btnLock) {
    btnLock.onclick = e => {
      e.stopPropagation();
      if (!selectedSandboxItemId) return;
      const src = state.sandboxItems.find(it => it.id === selectedSandboxItemId);
      if (!src) return;
      pushSandboxHistory();
      src.locked = !src.locked;
      const lockLabel = document.getElementById('sandboxLockLabel');
      if (lockLabel) lockLabel.textContent = src.locked ? '解鎖' : '鎖定';
      const el = document.getElementById(`sandbox-item-${src.id}`);
      if (el) el.classList.toggle('is-locked', !!src.locked);
      saveState();
      toast(src.locked ? '已鎖定單品' : '已解除鎖定');
    };
  }

  // Delete button
  const btnDel = document.getElementById('btnSandboxDelete');
  if (btnDel) {
    btnDel.onclick = e => {
      e.stopPropagation();
      if (!selectedSandboxItemId) return;
      pushSandboxHistory();
      state.sandboxItems = state.sandboxItems.filter(it => it.id !== selectedSandboxItemId);
      selectedSandboxItemId = null;
      hideSandboxToolbar();
      saveState();
      renderSandboxCanvas();
      toast('已刪除單品');
    };
  }

  // Back button
  const btnBack = document.getElementById('btnSandboxBack');
  if (btnBack) {
    btnBack.onclick = () => closeSandboxMode();
  }

  // Clear canvas
  const btnClear = document.getElementById('btnSandboxClear');
  if (btnClear) {
    btnClear.onclick = () => {
      if (!state.sandboxItems || state.sandboxItems.length === 0) return;
      openConfirm('清空畫布？', '確定清空沙盒畫布上的所有單品嗎？此動作可於畫布中復原。', [
        { label: '取消', kind: 'secondary' },
        { label: '清空', kind: 'danger', onClick: () => {
          pushSandboxHistory();
          state.sandboxItems = [];
          selectedSandboxItemId = null;
          hideSandboxToolbar();
          saveState();
          renderSandboxCanvas();
          toast('畫布已清空');
        } }
      ]);
    };
  }

  // Save canvas
  const btnSave = document.getElementById('btnSandboxSave');
  if (btnSave) {
    btnSave.onclick = () => {
      const sb = getCurrentSandbox();
      sb.items = cloneState(state.sandboxItems);
      saveState({ action: `儲存「${sb.name}」` });
      toast(`「${sb.name}」穿搭已儲存`);
      closeSandboxMode();
    };
  }

  // Switcher & Multi-sandbox manager
  const btnSwitcher = document.getElementById('btnSandboxSwitcher');
  if (btnSwitcher) {
    btnSwitcher.onclick = () => {
      renderSandboxManagerModal();
      openModal('modal-sandbox-manager');
    };
  }

  const btnCreateSb = document.getElementById('btnCreateNewSandbox');
  if (btnCreateSb) {
    btnCreateSb.onclick = () => createNewSandbox();
  }

  // Add buttons
  const btnAddWardrobe = document.getElementById('btnSandboxAddWardrobe');
  if (btnAddWardrobe) {
    btnAddWardrobe.onclick = () => openSandboxPicker('wardrobe');
  }

  const btnAddWishlist = document.getElementById('btnSandboxAddWishlist');
  if (btnAddWishlist) {
    btnAddWishlist.onclick = () => openSandboxPicker('wishlist');
  }

  const customPhotoInput = document.getElementById('sandboxCustomPhotoInput');
  if (customPhotoInput) {
    customPhotoInput.onchange = e => {
      const file = e.target.files?.[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = ev => {
        addCustomImageToSandbox(ev.target.result);
      };
      reader.readAsDataURL(file);
      customPhotoInput.value = '';
    };
  }
}

function updateSandboxHeaderName() {
  const nameEl = document.getElementById('sandboxCurrentName');
  if (nameEl) {
    const sb = getCurrentSandbox();
    nameEl.textContent = sb.name || '穿搭沙盒';
  }
}

function switchSandbox(id) {
  const target = state.sandboxes.find(s => s.id === id);
  if (!target) return;
  state.currentSandboxId = target.id;
  if (!Array.isArray(target.items)) target.items = [];
  state.sandboxItems = target.items;
  selectedSandboxItemId = null;
  hideSandboxToolbar();
  renderSandboxCanvas();
  updateSandboxHeaderName();
  closeModal();
  toast(`已切換至「${target.name}」`);
}

function renderSandboxManagerModal() {
  const listEl = document.getElementById('sandboxManagerList');
  if (!listEl) return;
  listEl.innerHTML = '';
  const current = getCurrentSandbox();

  state.sandboxes.forEach(sb => {
    const isCurrent = sb.id === current.id;
    const row = document.createElement('div');
    row.style.cssText = `display:flex;align-items:center;justify-content:space-between;gap:10px;padding:10px 14px;border-radius:12px;border:1.5px solid ${isCurrent ? 'var(--color-denim)' : 'var(--color-line)'};background:${isCurrent ? 'rgba(78,110,242,0.06)' : 'var(--color-surface)'};`;

    row.innerHTML = `
      <div style="display:flex;flex-direction:column;gap:2px;cursor:pointer;flex:1;">
        <div style="display:flex;align-items:center;gap:6px;">
          <b style="font-size:14px;color:var(--color-ink);">${escapeHtml(sb.name)}</b>
          ${isCurrent ? '<span style="font-size:11px;background:var(--color-denim);color:#fff;padding:1px 6px;border-radius:10px;">目前使用</span>' : ''}
        </div>
        <small style="color:var(--color-ink-soft);">${(sb.items || []).length} 件單品</small>
      </div>
      <div style="display:flex;align-items:center;gap:6px;">
        ${!isCurrent ? `<button type="button" class="btn-secondary btn-switch-sb" style="padding:5px 10px;font-size:12px;">切換</button>` : ''}
        <button type="button" class="btn-secondary btn-rename-sb" style="padding:5px 8px;font-size:12px;">改名</button>
        ${state.sandboxes.length > 1 ? `<button type="button" class="btn-secondary btn-danger btn-del-sb" style="padding:5px 8px;font-size:12px;">刪除</button>` : ''}
      </div>
    `;

    row.querySelector('.btn-switch-sb')?.addEventListener('click', (e) => {
      e.stopPropagation();
      switchSandbox(sb.id);
    });
    row.querySelector('div[style*="cursor:pointer"]')?.addEventListener('click', () => {
      if (!isCurrent) switchSandbox(sb.id);
    });

    row.querySelector('.btn-rename-sb')?.addEventListener('click', (e) => {
      e.stopPropagation();
      const next = prompt('重新命名沙盒：', sb.name);
      if (!next || !next.trim() || next.trim() === sb.name) return;
      sb.name = next.trim();
      saveState({ action: `重新命名沙盒為「${sb.name}」` });
      updateSandboxHeaderName();
      renderSandboxManagerModal();
      toast(`已更名為「${sb.name}」`);
    });

    row.querySelector('.btn-del-sb')?.addEventListener('click', (e) => {
      e.stopPropagation();
      const sbId = sb.id;
      const sbName = sb.name;
      openConfirm(`刪除「${sbName}」？`, `確定要刪除「${sbName}」及其畫布單品嗎？此動作無法復原。`, [
        { label: '取消', kind: 'secondary', returnTo: 'modal-sandbox-manager' },
        { label: '刪除', kind: 'danger', returnTo: 'modal-sandbox-manager', onClick: () => {
          state.sandboxes = state.sandboxes.filter(s => s.id !== sbId);
          if (state.currentSandboxId === sbId) {
            state.currentSandboxId = state.sandboxes[0]?.id || 'sb_default';
            state.sandboxItems = getCurrentSandbox().items;
          }
          saveState({ action: `刪除沙盒「${sbName}」` });
          renderSandboxCanvas();
          updateSandboxHeaderName();
          renderSandboxManagerModal();
          toast(`已刪除「${sbName}」`);
        } }
      ]);
    });

    listEl.appendChild(row);
  });
}

function createNewSandbox() {
  const num = state.sandboxes.length + 1;
  const newName = `沙盒 ${num}`;
  const newSb = {
    id: uid(),
    name: newName,
    items: [],
    createdAt: Date.now()
  };
  state.sandboxes.push(newSb);
  state.currentSandboxId = newSb.id;
  state.sandboxItems = newSb.items;
  selectedSandboxItemId = null;
  saveState({ action: `新增「${newName}」` });
  renderSandboxCanvas();
  updateSandboxHeaderName();
  closeModal();
  toast(`已建立並切換至「${newName}」`);
}

let sandboxPickerFilter = 'all';
let sandboxPickerQuery = '';
let sandboxPickerSort = 'recent';
let sandboxPickerType = 'wardrobe';

function openSandboxPicker(type) {
  const isWishlist = type === 'wishlist';
  sandboxPickerType = type;
  const title = document.getElementById('sandboxPickerTitle');
  const chips = document.getElementById('sandboxPickerCategoryChips');
  const searchInput = document.getElementById('sandboxPickerSearchInput');
  const grid = document.getElementById('sandboxPickerGrid');
  if (!grid) return;

  if (title) title.textContent = isWishlist ? '加入想買單品至沙盒' : '加入衣櫥單品至沙盒';
  sandboxPickerFilter = 'all';
  sandboxPickerQuery = '';
  sandboxPickerSort = 'recent';
  const sortInput = document.getElementById('sandboxPickerSortSelect');
  if (sortInput) sortInput.value = 'recent';
  if (searchInput) searchInput.value = '';

  if (chips) {
    chips.innerHTML = '';
    const cats = [{ id: 'all', label: '全部' }].concat(
      allCategoryIds().map(id => ({ id, label: categoryLabel(id) }))
    );
    cats.forEach(c => {
      const chip = document.createElement('button');
      chip.type = 'button';
      chip.className = 'chip' + (c.id === sandboxPickerFilter ? ' is-active' : '');
      chip.textContent = c.label;
      chip.addEventListener('click', () => {
        chips.querySelectorAll('.chip').forEach(ch => ch.classList.remove('is-active'));
        chip.classList.add('is-active');
        sandboxPickerFilter = c.id;
        renderSandboxPickerItems(type);
      });
      chips.appendChild(chip);
    });
  }

  if (searchInput && !searchInput._hasSandboxSearchBound) {
    searchInput._hasSandboxSearchBound = true;
    searchInput.addEventListener('input', e => {
      sandboxPickerQuery = e.target.value.trim().toLowerCase();
      renderSandboxPickerItems(type);
    });
  }

  renderSandboxPickerItems(type);
  openModal('modal-sandbox-picker');
}

function renderSandboxPickerItems(type) {
  const isWishlist = type === 'wishlist';
  const grid = document.getElementById('sandboxPickerGrid');
  const empty = document.getElementById('sandboxPickerEmpty');
  if (!grid) return;
  grid.innerHTML = '';

  let items = isWishlist
    ? (Array.isArray(state.wishlist) ? state.wishlist.slice() : [])
    : state.items.filter(i => i.status !== 'retired');

  if (sandboxPickerFilter !== 'all') {
    items = items.filter(it => it.category === sandboxPickerFilter);
  }

  if (sandboxPickerQuery) {
    items = items.filter(it => {
      const name = (it.name || '').toLowerCase();
      const brand = (it.brand || '').toLowerCase();
      const tags = (it.tags || []).join(' ').toLowerCase();
      const color = [it.color, it.colorFamily].filter(Boolean).join(' ').toLowerCase();
      return name.includes(sandboxPickerQuery) || brand.includes(sandboxPickerQuery) || tags.includes(sandboxPickerQuery) || color.includes(sandboxPickerQuery);
    });
  }

  if (!isWishlist) items = items.filter(it => itemMatchesFilters(it));
  const filterBadge = document.getElementById('sandboxPickerFilterBadge');
  if (filterBadge) filterBadge.hidden = isWishlist || !isFilterActive();
  items = items.slice().sort((a, b) => {
    if (sandboxPickerSort === 'name') return (a.name || '').localeCompare(b.name || '', 'zh-Hant');
    if (sandboxPickerSort === 'modified') return Number(b.modifiedAt || b.createdAt || 0) - Number(a.modifiedAt || a.createdAt || 0);
    if (sandboxPickerSort === 'wearCount') return Number(b.wearCount || 0) - Number(a.wearCount || 0);
    if (sandboxPickerSort === 'lastWorn') return String(b.lastWornDate || '').localeCompare(String(a.lastWornDate || ''));
    return Number(b.createdAt || 0) - Number(a.createdAt || 0);
  });

  if (empty) empty.hidden = items.length !== 0;

  items.forEach(it => {
    let card;
    if (isWishlist) {
      card = document.createElement('button');
      card.type = 'button';
      card.className = 'item-card';
      card.dataset.id = it.id;
      card.dataset.category = it.category || 'top';
      // Wishlist entries use the same photo, brand and name primitives as wardrobe
      // cards while retaining this picker's own action and category metadata.
      const displayItem = { ...it, category: it.category || 'top' };
      card.innerHTML = `
        <div class="item-photo">${itemPhotoMarkup(displayItem)}</div>
        <div class="item-info">
          ${it.brand ? itemCardBrandMarkup(it, 'tiny') : ''}
          ${itemCardNameMarkup(it.name)}
          <p class="item-wear sandbox-picker-category">${categoryLabel(it.category || 'top')}</p>
        </div>
      `;
      card.addEventListener('click', () => {
        addItemToSandbox({
          type: 'wishlist',
          refId: it.id,
          name: it.name,
          image: it.image || null,
          category: it.category || 'top'
        });
        closeModal();
        toast(`已將「${it.name}」加入沙盒`);
      });
    } else {
      card = buildItemCard(it, {
        onClick: () => {
          addItemToSandbox({
            type: 'wardrobe',
            refId: it.id,
            name: it.name,
            image: it.image || null,
            category: it.category || 'top'
          });
          closeModal();
          toast(`已將「${it.name}」加入沙盒`);
        }
      });
    }
    grid.appendChild(card);
  });
}

function addItemToSandbox({ type, refId, name, image, category }) {
  if (!Array.isArray(state.sandboxItems)) state.sandboxItems = [];
  pushSandboxHistory();
  sandboxMaxZIndex++;
  const viewport = document.getElementById('sandboxCanvasViewport');
  const cx = viewport ? Math.max(40, (viewport.clientWidth / 2) - 60) : 100;
  const cy = viewport ? Math.max(40, (viewport.clientHeight / 2) - 70) : 150;
  const jitter = (state.sandboxItems.length % 6) * 16;

  const newItem = {
    id: uid(),
    type,
    refId: refId || null,
    name: name || '單品',
    image: image || null,
    category: category || 'top',
    x: Math.round(cx + jitter),
    y: Math.round(cy + jitter),
    scale: 1,
    rotation: 0,
    zIndex: sandboxMaxZIndex
  };

  state.sandboxItems.push(newItem);
  selectedSandboxItemId = newItem.id;
  saveState();
  renderSandboxCanvas();
}

function addCustomImageToSandbox(base64) {
  addItemToSandbox({
    type: 'custom',
    refId: null,
    name: '自訂照片',
    image: base64,
    category: 'custom'
  });
  toast('已加入自訂照片至沙盒');
}

/* ============================================================
   SETTINGS DISPLAY SIMULATIONS & THRESHOLD STEPPERS
   ============================================================ */

function syncThresholdCardsUI() {
  const t = state.profile.washThresholds || {};
  const setCardVal = (id, val) => {
    const el = document.getElementById(id);
    if (!el) return;
    const unitEl = el.nextElementSibling;
    if (val === 0) {
      el.textContent = '不提醒';
      if (unitEl && unitEl.classList.contains('tc-unit')) unitEl.style.display = 'none';
    } else {
      el.textContent = String(val);
      if (unitEl && unitEl.classList.contains('tc-unit')) unitEl.style.display = '';
    }
  };
  setCardVal('valThresholdTop', t.top ?? 1);
  setCardVal('valThresholdBottom', t.bottom ?? 3);
  setCardVal('valThresholdOuter', t.outer ?? 5);
  setCardVal('valThresholdShoes', t.shoes ?? 8);
  setCardVal('valThresholdHat', t.hat ?? 8);
  setCardVal('valThresholdAccessory', t.accessory ?? 8);
  setCardVal('valThresholdPajama', t.pajama ?? 14);
  const towel = state.consumables?.find(c => isTowelId(c.id));
  setCardVal('valThresholdTowel', towel ? towel.cycleDays : 7);
}

function wireThresholdSteppers() {
  document.querySelectorAll('.tc-step-btn').forEach(btn => {
    btn.addEventListener('click', e => {
      e.preventDefault();
      const key = btn.dataset.key || btn.dataset.cat;
      if (!key) return;
      const isPlus = btn.classList.contains('tc-plus');
      const step = isPlus ? 1 : -1;
      if (key === 'towel') {
        const towel = state.consumables?.find(c => isTowelId(c.id));
        let cur = towel ? (towel.cycleDays || 7) : 7;
        cur = Math.min(30, Math.max(0, cur + step));
        state.consumables?.forEach(c => { if (isTowelId(c.id)) c.cycleDays = cur; });
      } else {
        state.profile.washThresholds = state.profile.washThresholds || {};
        let cur = state.profile.washThresholds[key] ?? (key === 'top' ? 1 : 3);
        cur = Math.min(30, Math.max(0, cur + step));
        state.profile.washThresholds[key] = cur;
      }
      syncThresholdCardsUI();
      saveSettingsDraft();
    });
  });
}

function applyGlobalDisplayStyles() {
  const opacity = typeof state.profile.figureGlassOpacity === 'number' ? state.profile.figureGlassOpacity : 85;
  document.documentElement.style.setProperty('--figure-glass-opacity', (opacity / 100).toFixed(2));
  document.documentElement.style.setProperty('--outfit-top-ratio', String(HOME_SLOT_RATIOS.top));
  document.documentElement.style.setProperty('--outfit-bottom-ratio', String(HOME_SLOT_RATIOS.bottom));
  document.documentElement.style.setProperty('--outfit-shorts-ratio', String(OUTFIT_SHORTS_RATIO));
  const figureScale = state.profile.figureBoardScale || 100;
  document.documentElement.style.setProperty('--figure-board-scale', (figureScale / 100).toFixed(2));
}

function openDisplayFigureSim() {
  const weatherLabel = document.getElementById('simWeatherLabel');
  if (weatherLabel) {
    const w = state.profile.weather;
    const city = w?.city || '台北';
    const temp = w?.current?.temp !== undefined ? `${w.current.temp}°` : '26°';
    const text = w?.current?.text || '晴時多雲';
    weatherLabel.textContent = `${city} · ${text} ${temp}`;
  }

  const slots = ['hat', 'top', 'bottom', 'shoes'];
  slots.forEach(slot => {
    const el = document.getElementById(`simSlot${slot.charAt(0).toUpperCase() + slot.slice(1)}`);
    if (!el) return;
    const itemId = state.today[slot];
    const item = itemId ? findItem(itemId) : null;
    const thumb = el.querySelector('.figure-thumb');
    if (thumb) {
      if (item && item.image) {
        thumb.style.backgroundImage = `url('${item.image}')`;
        thumb.style.backgroundRepeat = 'no-repeat';
        thumb.style.backgroundPosition = slot === 'bottom' ? 'center top' : (slot === 'top' ? 'center bottom' : 'center');
        thumb.style.backgroundSize = 'contain';
        thumb.innerHTML = '';
      } else {
        thumb.style.backgroundImage = '';
        thumb.innerHTML = FIGURE_ICONS[slot] || categoryIcon(slot);
      }
    }
  });

  const scaleSlider = document.getElementById('sliderFigureBoardScale');
  const scaleVal = document.getElementById('valFigureBoardScale');
  const opacitySlider = document.getElementById('sliderFigureGlassOpacity');
  const opacityVal = document.getElementById('valFigureGlassOpacity');
  const simBoard = document.getElementById('simFigureBoard');

  const curScale = state.profile.figureBoardScale || 100;
  const curOpacity = state.profile.figureGlassOpacity !== undefined ? state.profile.figureGlassOpacity : 85;

  if (scaleSlider) scaleSlider.value = String(curScale);
  if (scaleVal) scaleVal.textContent = `${curScale}%`;
  if (opacitySlider) opacitySlider.value = String(curOpacity);
  if (opacityVal) opacityVal.textContent = `${curOpacity}%`;

  if (simBoard) {
    simBoard.style.transform = `scale(${(curScale / 100).toFixed(2)})`;
    simBoard.style.transformOrigin = 'center top';
  }

  openModal('modal-display-figure');
}

function wireDisplaySimulations() {
  wireThresholdSteppers();
  applyGlobalDisplayStyles();

  document.getElementById('btnOpenDisplayFigure')?.addEventListener('click', openDisplayFigureSim);

  const scaleSlider = document.getElementById('sliderFigureBoardScale');
  const scaleVal = document.getElementById('valFigureBoardScale');
  const simBoard = document.getElementById('simFigureBoard');
  if (scaleSlider) {
    scaleSlider.addEventListener('input', e => {
      const val = Math.min(140, Math.max(70, Number(e.target.value) || 100));
      state.profile.figureBoardScale = val;
      if (scaleVal) scaleVal.textContent = `${val}%`;
      if (simBoard) {
        simBoard.style.transform = `scale(${(val / 100).toFixed(2)})`;
        simBoard.style.transformOrigin = 'center top';
      }
      document.documentElement.style.setProperty('--figure-board-scale', (val / 100).toFixed(2));
      clearTimeout(outfitScaleSaveTimer);
      outfitScaleSaveTimer = setTimeout(() => saveState(), 320);
    });
  }

  const opacitySlider = document.getElementById('sliderFigureGlassOpacity');
  const opacityVal = document.getElementById('valFigureGlassOpacity');
  if (opacitySlider) {
    opacitySlider.addEventListener('input', e => {
      const val = Math.min(100, Math.max(0, Number(e.target.value) || 85));
      state.profile.figureGlassOpacity = val;
      if (opacityVal) opacityVal.textContent = `${val}%`;
      document.documentElement.style.setProperty('--figure-glass-opacity', (val / 100).toFixed(2));
      clearTimeout(outfitScaleSaveTimer);
      outfitScaleSaveTimer = setTimeout(() => saveState(), 320);
    });
  }

  document.getElementById('btnOpenOutfitEditorFromSim')?.addEventListener('click', () => {
    closeModal();
    openOutfitStudio();
  });


}


/* ============================================================
   INIT
   ============================================================ */
async function init() {
  const urlParams = new URLSearchParams(window.location.search);
  if (urlParams.has('reset') || urlParams.has('clear')) {
    try {
      if ('caches' in window) {
        const keys = await caches.keys();
        await Promise.all(keys.map(k => caches.delete(k)));
      }
      if ('serviceWorker' in navigator) {
        const regs = await navigator.serviceWorker.getRegistrations();
        await Promise.all(regs.map(r => r.unregister()));
      }
    } catch (e) {}
    window.location.href = window.location.pathname;
    return;
  }

  const dismissSplash = () => {
    const splash = document.getElementById('splashScreen');
    if (splash) {
      setTimeout(() => {
        splash.classList.add('splash-fade-out');
        setTimeout(() => splash.remove(), 400);
      }, 350);
    }
  };

  try {
    await loadStateAsync();
    applyStaticIcons();
    wireEvents();
    wirePhotoAdjust();
    wireDisplaySimulations();
    renderCategoryChips();
    ensureNewDay();
    recoverFromSafetyBackup({ silent: true });
    historySnapshot = cloneState(state);
    historyReady = true;
    activateView('home');
    renderAll();
    updateHistoryControls();
    refreshWeather(false);
    checkVersionUpdateNotice();
    cloudAutoSyncReady = true;
    // App 啟動時自動進行雙向資料交換比對與同步（僅限手動滑掉重開或移出記憶體冷啟動）
    if (navigator.onLine) {
      syncNotionLifeTags({ automatic: true });
      retryPendingLaundryDiaryTags();
      reconcileCloudSync();
    } else {
      setCloudSyncStatus(localStorage.getItem(CLOUD_SYNC_PENDING_KEY) === '1' ? 'offline' : 'ready');
    }
    window.addEventListener('online', () => {
      if (localStorage.getItem(CLOUD_SYNC_PENDING_KEY) === '1') scheduleAutoCloudSync(300);
      retryPendingLaundryDiaryTags();
    });
    window.addEventListener('offline', () => {
      if (localStorage.getItem(CLOUD_SYNC_PENDING_KEY) === '1') setCloudSyncStatus('offline');
    });
    document.addEventListener('visibilitychange', () => {
      if (document.visibilityState === 'visible' && navigator.onLine) {
        if (localStorage.getItem(CLOUD_SYNC_PENDING_KEY) === '1') scheduleAutoCloudSync(300);
        syncNotionLifeTags({ automatic: true });
      }
    });
    setInterval(() => {
      ensureNewDay(); renderAll();
      if (cloudAutoSyncReady && localStorage.getItem(CLOUD_SYNC_PENDING_KEY) === '1' && navigator.onLine && !cloudAutoSyncTimer && !cloudAutoSyncInFlight) scheduleAutoCloudSync(300);
    }, 5 * 60 * 1000);


    window.addEventListener('pagehide', () => persistStateToDB());
    document.addEventListener('visibilitychange', () => {
      if (document.visibilityState === 'hidden') persistStateToDB();
    });
  } catch (err) {
    console.error('App init error:', err);
  } finally {
    dismissSplash();
  }

  // Viewport scroll lock for iOS PWA standalone mode
  if (window.navigator && window.navigator.standalone) {
    document.documentElement.classList.add('is-standalone');
  }
  function lockViewportScroll() {
    window.scrollTo(0, 0);
    document.body.scrollTop = 0;
    document.documentElement.scrollTop = 0;
    const app = document.getElementById('app');
    if (app && app.style.height) app.style.height = '';
  }
  window.addEventListener('resize', lockViewportScroll);
  window.addEventListener('resize', layoutHomePeek);
  window.addEventListener('orientationchange', lockViewportScroll);
  window.addEventListener('scroll', () => {
    if (window.scrollY !== 0 || window.scrollX !== 0) {
      window.scrollTo(0, 0);
    }
  }, { passive: true });
  lockViewportScroll();

  const btnForceRefresh = document.getElementById('btnForceRefresh');
  if (btnForceRefresh) {
    btnForceRefresh.addEventListener('click', async () => {
      btnForceRefresh.textContent = '正在重新整理...';
      btnForceRefresh.disabled = true;

      // 600ms 安全計時器，防護 iOS PWA 卡死，帶時間戳穿透 iOS 快取
      const triggerReload = () => {
        const cleanPath = window.location.pathname;
        window.location.replace(`${cleanPath}?_t=${Date.now()}`);
      };
      const safetyReload = setTimeout(triggerReload, 600);

      try {
        if ('caches' in window) {
          const keys = await Promise.race([
            caches.keys(),
            new Promise(res => setTimeout(() => res([]), 250))
          ]);
          await Promise.all(keys.map(k => caches.delete(k)));
        }
        if ('serviceWorker' in navigator) {
          const regs = await Promise.race([
            navigator.serviceWorker.getRegistrations(),
            new Promise(res => setTimeout(() => res([]), 250))
          ]);
          await Promise.all(regs.map(r => r.unregister()));
        }
      } catch (e) {
        console.warn('Force refresh cleanup warning:', e);
      }

      clearTimeout(safetyReload);
      triggerReload();
    });
  }

  // Self-healing: if device is still running stale cached styles where tab-bar wasn't fixed
  const tb = document.querySelector('.tab-bar');
  if (tb && window.getComputedStyle(tb).position !== 'fixed') {
    if ('caches' in window) {
      caches.keys().then(keys => Promise.all(keys.map(k => caches.delete(k)))).then(() => {
        window.location.reload();
      });
    } else {
      window.location.reload();
    }
  }

  if ('serviceWorker' in navigator) {
    let refreshing = false;
    navigator.serviceWorker.addEventListener('controllerchange', () => {
      if (refreshing) return;
      refreshing = true;
      window.location.reload();
    });
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('sw.js?v=20261130_151').then(reg => {
        reg.update().catch(() => {});
        if (reg.waiting) {
          reg.waiting.postMessage({ type: 'SKIP_WAITING' });
        }
        reg.addEventListener('updatefound', () => {
          const newWorker = reg.installing;
          if (!newWorker) return;
          newWorker.addEventListener('statechange', () => {
            if (newWorker.state === 'installed' && navigator.serviceWorker.controller) {
              newWorker.postMessage({ type: 'SKIP_WAITING' });
            }
          });
        });
      }).catch(() => {});
    });
  }
}
document.addEventListener('DOMContentLoaded', init);

