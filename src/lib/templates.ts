// NUCover Phase 4 — 100 named templates + named border designs.
// Templates are generated from genuinely varied combinations of
// layout × colour palette × font × title style × info style × decoration,
// so every design looks different and has its own memorable, searchable name.

export type LayoutId =
  | "center"
  | "band"
  | "stripe"
  | "minimal"
  | "badge"
  | "split"
  | "ribbon"
  | "bottom-band"
  | "corner"
  | "table-card"
  | "aesthetic";

export type FontId = "serif" | "sans" | "mixed" | "elegant";
export type TitleStyle = "underline" | "pill" | "boxed" | "plain" | "smallcaps";
export type InfoStyle = "rows" | "table" | "cards" | "dotted";
export type DecoId = "none" | "diamonds" | "dots" | "rules" | "stars";
export type SealStyle = "ring" | "filled" | "square" | "double";

export interface Palette {
  /** short colour word used in the template name */
  color: string;
  primary: string;
  accent: string;
  soft: string;
  ink: string;
}

export interface TemplateDef {
  id: string;
  name: string;
  hint: string;
  palette: Palette;
  layout: LayoutId;
  font: FontId;
  titleStyle: TitleStyle;
  infoStyle: InfoStyle;
  deco: DecoId;
  seal: SealStyle;
}

const palettes: Palette[] = [
  { color: "Emerald", primary: "#065f46", accent: "#10b981", soft: "#ecfdf5", ink: "#0f172a" },
  { color: "Royal Blue", primary: "#1e3a8a", accent: "#3b82f6", soft: "#eff6ff", ink: "#0f172a" },
  { color: "Crimson", primary: "#881337", accent: "#e11d48", soft: "#fff1f2", ink: "#1f2937" },
  { color: "Violet", primary: "#4c1d95", accent: "#8b5cf6", soft: "#f5f3ff", ink: "#1e1b4b" },
  { color: "Teal", primary: "#115e59", accent: "#14b8a6", soft: "#f0fdfa", ink: "#0f172a" },
  { color: "Amber", primary: "#92400e", accent: "#f59e0b", soft: "#fffbeb", ink: "#292524" },
  { color: "Indigo", primary: "#312e81", accent: "#6366f1", soft: "#eef2ff", ink: "#111827" },
  { color: "Rose", primary: "#9f1239", accent: "#f43f5e", soft: "#fff1f2", ink: "#1f2937" },
  { color: "Forest", primary: "#14532d", accent: "#22c55e", soft: "#f0fdf4", ink: "#14532d" },
  { color: "Navy", primary: "#0b2447", accent: "#19376d", soft: "#eef4fb", ink: "#0b2447" },
  { color: "Maroon", primary: "#7f1d1d", accent: "#b91c1c", soft: "#fef2f2", ink: "#292524" },
  { color: "Cyan", primary: "#155e75", accent: "#06b6d4", soft: "#ecfeff", ink: "#164e63" },
  { color: "Plum", primary: "#701a3d", accent: "#c026d3", soft: "#fdf4ff", ink: "#3b0764" },
  { color: "Olive", primary: "#3f6212", accent: "#84cc16", soft: "#f7fee7", ink: "#1a2e05" },
  { color: "Slate", primary: "#334155", accent: "#64748b", soft: "#f8fafc", ink: "#0f172a" },
  { color: "Gold", primary: "#854d0e", accent: "#eab308", soft: "#fefce8", ink: "#422006" },
  { color: "Sky", primary: "#075985", accent: "#0ea5e9", soft: "#f0f9ff", ink: "#0c4a6e" },
  { color: "Burgundy", primary: "#581c2c", accent: "#9d2c4a", soft: "#fdf2f5", ink: "#2a1218" },
  { color: "Mint", primary: "#047857", accent: "#34d399", soft: "#ecfdf5", ink: "#064e3b" },
  { color: "Charcoal", primary: "#111827", accent: "#4b5563", soft: "#f9fafb", ink: "#111827" },
];

const layouts: LayoutId[] = [
  "center", "band", "stripe", "minimal", "badge",
  "split", "ribbon", "bottom-band", "corner", "table-card",
];

const layoutFlavor: Record<LayoutId, string> = {
  center: "Classic",
  band: "Modern",
  stripe: "Stripe",
  minimal: "Minimal",
  badge: "Badge",
  split: "Split",
  ribbon: "Ribbon",
  "bottom-band": "Footer",
  corner: "Corner",
  "table-card": "Card",
  aesthetic: "Aesthetic",
};

const layoutHint: Record<LayoutId, string> = {
  center: "মাঝখানে সাজানো, সাধারণ",
  band: "উপরে রঙিন header",
  stripe: "বামে রঙের দাগ",
  minimal: "হালকা, পরিষ্কার",
  badge: "গোল badge শিরোনাম",
  split: "দুই পাশে header",
  ribbon: "রঙিন ribbon শিরোনাম",
  "bottom-band": "নিচে রঙিন footer",
  corner: "কোণায় design",
  "table-card": "table card-এ তথ্য",
  aesthetic: "নরম গোলাপি aesthetic",
};

const fonts: FontId[] = ["serif", "sans", "mixed", "elegant"];
const titleStyles: TitleStyle[] = ["underline", "pill", "boxed", "plain", "smallcaps"];
const infoStyles: InfoStyle[] = ["rows", "table", "cards", "dotted"];
const decos: DecoId[] = ["none", "diamonds", "dots", "rules", "stars"];
const seals: SealStyle[] = ["ring", "filled", "square", "double"];
const suffixes = ["", "Elegant", "Scholar", "Heritage", "Prestige"];

const slug = (s: string) =>
  s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

function buildTemplates(): TemplateDef[] {
  const list: TemplateDef[] = [];
  for (let i = 0; i < 100; i++) {
    const layout = layouts[i % 10];
    const palette = palettes[(i * 7) % 20];
    const suffix = suffixes[Math.floor(i / 20)];
    const name = `${palette.color} ${layoutFlavor[layout]}${suffix ? ` ${suffix}` : ""}`;
    list.push({
      id: slug(name),
      name,
      hint: layoutHint[layout],
      palette,
      layout,
      font: fonts[(i * 3) % 4],
      titleStyle: titleStyles[(i * 2 + Math.floor(i / 10)) % 5],
      infoStyle: infoStyles[(i + Math.floor(i / 5)) % 4],
      deco: decos[(i * 3 + 1) % 5],
      seal: seals[(i * 5) % 4],
    });
  }
  // First two keep the familiar Phase 1–3 identities/names.
  list[0] = {
    ...list[0],
    id: "classic-nu",
    name: "Classic NU",
    hint: "সাধারণ, সব জায়গায় চলবে",
    palette: palettes[0],
    layout: "center",
    font: "serif",
    titleStyle: "underline",
    infoStyle: "rows",
    deco: "none",
    seal: "ring",
  };
  list[1] = {
    ...list[1],
    id: "modern-green",
    name: "Modern Green",
    hint: "রঙিন header",
    palette: palettes[0],
    layout: "band",
    font: "serif",
    titleStyle: "smallcaps",
    infoStyle: "rows",
    deco: "none",
    seal: "ring",
  };
  // Reference-style aesthetic template (soft pink, leaf corners, heart dividers).
  list.push({
    id: "rose-aesthetic",
    name: "Rose Aesthetic",
    hint: "নরম গোলাপি aesthetic",
    palette: {
      color: "Rose",
      primary: "#a85d5d",
      accent: "#d9a5a0",
      soft: "#f6e3e0",
      ink: "#4a3436",
    },
    layout: "aesthetic",
    font: "elegant",
    titleStyle: "plain",
    infoStyle: "rows",
    deco: "none",
    seal: "double",
  });
  return list;
}

export const templates: TemplateDef[] = buildTemplates();

export const templateById = (id: string | null | undefined): TemplateDef =>
  templates.find((t) => t.id === id) ?? templates[0];

// ---------------------------------------------------------------- borders

export type BorderStyleId =
  | "none"
  | "simple"
  | "double"
  | "thick"
  | "dashed"
  | "dotted"
  | "corner"
  | "corner-bold"
  | "inset"
  | "triple"
  | "rounded"
  | "side-bars"
  | "top-bottom"
  | "diamond"
  | "ribbon-frame"
  | "thin-double";

export interface BorderDef {
  id: BorderStyleId;
  name: string;
  hint: string;
}

export const borders: BorderDef[] = [
  { id: "none", name: "None", hint: "কোনো border নেই" },
  { id: "simple", name: "Simple Line", hint: "একটা সরল রেখা" },
  { id: "double", name: "Double Line", hint: "দুইটা রেখা" },
  { id: "thick", name: "Thick Frame", hint: "মোটা frame" },
  { id: "dashed", name: "Dashed", hint: "ড্যাশ রেখা" },
  { id: "dotted", name: "Dotted", hint: "বিন্দু রেখা" },
  { id: "corner", name: "Corner Design", hint: "কোণায় নকশা" },
  { id: "corner-bold", name: "Bold Corners", hint: "মোটা কোণা" },
  { id: "inset", name: "Inset Panel", hint: "ভেতরে panel" },
  { id: "triple", name: "Triple Line", hint: "তিনটা রেখা" },
  { id: "rounded", name: "Rounded Frame", hint: "গোল কোণা frame" },
  { id: "side-bars", name: "Side Bars", hint: "দুই পাশে দাগ" },
  { id: "top-bottom", name: "Top Bottom Rules", hint: "উপরে-নিচে রেখা" },
  { id: "diamond", name: "Diamond Corners", hint: "কোণায় হীরা" },
  { id: "ribbon-frame", name: "Ribbon Frame", hint: "ribbon ধাঁচের" },
  { id: "thin-double", name: "Thin Double", hint: "চিকন দুই রেখা" },
];

export const borderById = (id: string | null | undefined): BorderDef =>
  borders.find((b) => b.id === id) ?? borders[0];

/** Old Phase 1–3 saved template ids → Phase 4 design choices. */
export function migrateOldTemplate(old: string | null | undefined): {
  templateId: string;
  borderId: BorderStyleId;
  bangla: boolean;
} | null {
  switch (old) {
    case "classic":
      return { templateId: "classic-nu", borderId: "none", bangla: false };
    case "modern":
      return { templateId: "modern-green", borderId: "none", bangla: false };
    case "border":
      return { templateId: "classic-nu", borderId: "double", bangla: false };
    case "bangla":
      return { templateId: "classic-nu", borderId: "none", bangla: true };
    default:
      return null;
  }
}

// --- Theme colour override -------------------------------------------------
// One chosen colour -> full palette (primary/accent/soft/ink) via HSL shifts,
// so any template can be recoloured while keeping its design.
function hexToHsl(hex: string): [number, number, number] {
  const h = hex.replace("#", "");
  const r = parseInt(h.slice(0, 2), 16) / 255;
  const g = parseInt(h.slice(2, 4), 16) / 255;
  const b = parseInt(h.slice(4, 6), 16) / 255;
  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  const l = (max + min) / 2;
  if (max === min) return [0, 0, l];
  const d = max - min;
  const s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
  let hue = 0;
  if (max === r) hue = ((g - b) / d + (g < b ? 6 : 0)) * 60;
  else if (max === g) hue = ((b - r) / d + 2) * 60;
  else hue = ((r - g) / d + 4) * 60;
  return [hue, s, l];
}

function hsl(h: number, s: number, l: number): string {
  return `hsl(${Math.round(h)}, ${Math.round(Math.min(1, Math.max(0, s)) * 100)}%, ${Math.round(
    Math.min(1, Math.max(0, l)) * 100,
  )}%)`;
}

export function paletteFromColor(hex: string): Palette {
  const [h, s, l] = hexToHsl(hex);
  const sat = Math.max(s, 0.25);
  return {
    color: "Custom",
    primary: hsl(h, sat, Math.min(Math.max(l, 0.28), 0.45)),
    accent: hsl(h, Math.max(sat - 0.15, 0.2), 0.68),
    soft: hsl(h, Math.max(sat - 0.25, 0.15), 0.92),
    ink: hsl(h, Math.min(sat, 0.45), 0.16),
  };
}

export const themeColors: { name: string; hex: string }[] = [
  { name: "Rose", hex: "#a85d5d" },
  { name: "Emerald", hex: "#047857" },
  { name: "Royal Blue", hex: "#1d4ed8" },
  { name: "Purple", hex: "#7c3aed" },
  { name: "Crimson", hex: "#be123c" },
  { name: "Teal", hex: "#0f766e" },
  { name: "Orange", hex: "#ea580c" },
  { name: "Pink", hex: "#db2777" },
  { name: "Indigo", hex: "#4338ca" },
  { name: "Maroon", hex: "#7f1d1d" },
  { name: "Slate", hex: "#334155" },
  { name: "Black", hex: "#111827" },
];
