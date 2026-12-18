// ============================================================
// src/config/constants.js
// ============================================================

export const EJS = {
  svc:     import.meta.env.VITE_EJS_SVC,
  tpl:     import.meta.env.VITE_EJS_TPL,
  key:     import.meta.env.VITE_EJS_KEY,
  toEmail: import.meta.env.VITE_EJS_EMAIL,
};

export const C = {
  pri: "#4f46e5",
  priLight: "#eef2ff",
  txt: "#1e293b",
  ok:  "#16a34a",
  err: "#dc2626",
  neu: "#6b7280",
  bg:  "#DAEAF2",
  card:"#fff",
  bdr: "#e2e8f0",
};

// One entry per activity (section) of the paper.
export const SECTIONS = {
  "2": { title: "Activity 2 – Community garden", short: "Garden",  color: "#15803d", bg: "#dcfce7" },
  "3": { title: "Activity 3 – Coffee shop",       short: "Coffee",  color: "#b45309", bg: "#fef3c7" },
  "4": { title: "Activity 4 – Arts centre",       short: "Arts",    color: "#7c3aed", bg: "#ede9fe" },
};
export const SECTION_IDS = Object.keys(SECTIONS);
