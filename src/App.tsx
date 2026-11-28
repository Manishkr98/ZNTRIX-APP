
// import React, { useEffect, useMemo, useRef, useState } from "react";

// type ButtonVariant = "solid" | "outline" | "pill" | "ghost" | "badge";
// type MockupStyle = "laptop" | "phone" | "badge" | "panel";
// type BgFitMode = "cover" | "contain" | "stretch" | "tile";

// type CropRect = {
//   x: number;
//   y: number;
//   w: number;
//   h: number;
// };

// type CropHandle = "move" | "n" | "s" | "e" | "w" | "ne" | "nw" | "se" | "sw";
// type ResizeHandle = "n" | "s" | "e" | "w" | "ne" | "nw" | "se" | "sw";

// type Item = {
//   id: string;
//   type: string;
//   x: number;
//   y: number;
//   w: number;
//   h: number;
//   zIndex?: number;
//   text?: string;
//   textBg?: string;
//   fill: string;
//   color?: string;
//   size?: number;
//   rotation?: number;
//   opacity?: number;
//   font?: string;
//   group?: string;
//   locked?: boolean;
//   hidden?: boolean;
//   weight?: number;
//   italic?: boolean;
//   align?: "left" | "center" | "right";
//   lineHeight?: number;
//   textShadow?: string;
//   letterSpacing?: number;
//   blur?: number;
//   vignette?: number;
//   brightness?: number;
//   contrast?: number;
//   saturation?: number;
//   hueRotate?: number;
//   flipX?: boolean;
//   flipY?: boolean;
//   crop?: CropRect;
//   buttonVariant?: ButtonVariant;
//   buttonRadius?: number;
//   borderColor?: string;
//   borderWidth?: number;
//   hoverFill?: string;
//   hoverColor?: string;
//   buttonIcon?: string;
//   buttonSubtext?: string;
//   disabledState?: boolean;
//   duotoneShadow?: string;
//   duotoneHighlight?: string;
//   blendMode?: React.CSSProperties["mixBlendMode"];
//   folder?: string;
//   assetName?: string;
//   mockupStyle?: MockupStyle;
//   points?: Array<{ x: number; y: number }>;
// };

// const DEFAULT_CROP: CropRect = { x: 0, y: 0, w: 100, h: 100 };
// const DEFAULT_GREEN = "#2e7d5b";

// const colors = [
//   "#2e7d5b",
//   "#459b6d",
//   "#78c27b",
//   "#d9f889",
//   "#203c37",
//   "#14532d",
//   "#f5f5ed",
//   "#8bbcb0",
// ];

// const duotonePresets = [
//   { name: "Emerald & Lime", shadow: "#1b4332", highlight: "#95d5b2" },
//   { name: "Forest & Mint", shadow: "#203c37", highlight: "#d9f889" },
//   { name: "Pine & Sage", shadow: "#14532d", highlight: "#86efac" },
//   { name: "Teal & Ice", shadow: "#163832", highlight: "#b9c8ee" },
// ];

// const photoPresets = [
//   {
//     name: "Crisp Green",
//     patch: { brightness: 105, contrast: 112, saturation: 120, hueRotate: 12, blur: 0 },
//   },
//   {
//     name: "High Contrast",
//     patch: { brightness: 102, contrast: 135, saturation: 110, hueRotate: 0, blur: 0 },
//   },
//   {
//     name: "Soft Matte",
//     patch: { brightness: 108, contrast: 88, saturation: 85, hueRotate: 0, blur: 0 },
//   },
//   {
//     name: "Cool Lab",
//     patch: { brightness: 100, contrast: 108, saturation: 92, hueRotate: -18, blur: 0 },
//   },
// ];

// const textShadowPresets = [
//   { label: "None", value: undefined },
//   { label: "Soft Glow", value: "0 0 18px rgba(134, 239, 172, 0.55)" },
//   { label: "Drop Shadow", value: "0 4px 14px rgba(0, 0, 0, 0.45)" },
//   { label: "Crisp Lift", value: "0 2px 0 rgba(20, 83, 45, 0.85)" },
// ];

// const blendModes: Array<NonNullable<React.CSSProperties["mixBlendMode"]>> = [
//   "normal",
//   "multiply",
//   "screen",
//   "overlay",
//   "darken",
//   "lighten",
//   "color-dodge",
//   "color-burn",
//   "hard-light",
//   "soft-light",
//   "difference",
//   "exclusion",
// ];

// const uid = () => Math.random().toString(36).slice(2, 10);

// type Board = { width: number; height: number };
// type Scene = {
//   items: Item[];
//   background: string;
//   bgImage?: string;
//   bgFit?: BgFitMode;
//   artboard: Board;
// };
// type SavedProject = Scene & { id: string; name: string };

// const presets = [
//   { name: "Social post", width: 1080, height: 1080 },
//   { name: "Presentation", width: 1920, height: 1080 },
//   { name: "Story", width: 1080, height: 1920 },
//   { name: "Landscape", width: 800, height: 580 },
//   { name: "A4 portrait", width: 794, height: 1123 },
// ];

// type TemplateDef = {
//   id: string;
//   name: string;
//   description: string;
//   background: string;
//   buildItems: (w: number, h: number) => Item[];
// };

// function buildBrandVisionItems(w: number, h: number): Item[] {
//   const sx = w / 800;
//   const sy = h / 580;
//   const s = Math.min(sx, sy);
//   return [
//     {
//       id: uid(),
//       type: "circle",
//       x: Math.round(430 * sx),
//       y: Math.round(55 * sy),
//       w: Math.round(310 * s),
//       h: Math.round(310 * s),
//       zIndex: 1,
//       fill: "#d9f889",
//       folder: "Brand",
//     },
//     {
//       id: uid(),
//       type: "circle",
//       x: Math.round(485 * sx),
//       y: Math.round(110 * sy),
//       w: Math.round(200 * s),
//       h: Math.round(200 * s),
//       zIndex: 2,
//       fill: "#459b6d",
//       folder: "Brand",
//     },
//     {
//       id: uid(),
//       type: "circle",
//       x: Math.round(535 * sx),
//       y: Math.round(160 * sy),
//       w: Math.round(100 * s),
//       h: Math.round(100 * s),
//       zIndex: 3,
//       fill: "#14532d",
//       folder: "Brand",
//     },
//     {
//       id: uid(),
//       type: "text",
//       x: Math.round(52 * sx),
//       y: Math.round(56 * sy),
//       w: Math.round(340 * sx),
//       h: 26,
//       zIndex: 4,
//       text: "C&S ELECTRIC  /  BRAND VISION",
//       fill: "transparent",
//       color: "#86efac",
//       size: Math.max(10, Math.round(11 * s)),
//       letterSpacing: 1.5,
//       folder: "Copy",
//     },
//     {
//       id: uid(),
//       type: "text",
//       x: Math.round(50 * sx),
//       y: Math.round(118 * sy),
//       w: Math.round(420 * sx),
//       h: Math.round(170 * sy),
//       zIndex: 5,
//       text: "Powering\nwhat’s next.",
//       fill: "transparent",
//       color: "#f6f7ed",
//       size: Math.max(24, Math.round(62 * s)),
//       weight: 700,
//       lineHeight: 1.05,
//       folder: "Copy",
//     },
//     {
//       id: uid(),
//       type: "text",
//       x: Math.round(52 * sx),
//       y: Math.round(308 * sy),
//       w: Math.round(340 * sx),
//       h: 64,
//       zIndex: 6,
//       text: "Smart energy systems, precision testing,\nand sustainable industrial innovation.",
//       fill: "transparent",
//       color: "#c8dfd0",
//       size: Math.max(12, Math.round(15 * s)),
//       lineHeight: 1.4,
//       folder: "Copy",
//     },
//     {
//       id: uid(),
//       type: "button",
//       x: Math.round(52 * sx),
//       y: Math.round(405 * sy),
//       w: Math.round(196 * s),
//       h: Math.round(46 * s),
//       zIndex: 7,
//       text: "Explore Solutions",
//       fill: "#2e7d5b",
//       color: "#ffffff",
//       size: 13,
//       buttonVariant: "solid",
//       buttonRadius: 8,
//       borderColor: "#86efac",
//       borderWidth: 1,
//       buttonIcon: "↗",
//       hoverFill: "#246649",
//       hoverColor: "#ffffff",
//       folder: "CTA",
//     },
//   ];
// }

// function buildSummerEssentialsItems(w: number, h: number): Item[] {
//   const sx = w / 800;
//   const sy = h / 580;
//   const s = Math.min(sx, sy);
//   return [
//     {
//       id: uid(),
//       type: "rect",
//       x: Math.round(48 * sx),
//       y: Math.round(48 * sy),
//       w: Math.round(330 * sx),
//       h: Math.round(480 * sy),
//       zIndex: 1,
//       fill: "#2e7d5b",
//       folder: "Brand",
//     },
//     {
//       id: uid(),
//       type: "circle",
//       x: Math.round(430 * sx),
//       y: Math.round(70 * sy),
//       w: Math.round(280 * s),
//       h: Math.round(280 * s),
//       zIndex: 2,
//       fill: "#78c27b",
//       folder: "Brand",
//     },
//     {
//       id: uid(),
//       type: "text",
//       x: Math.round(74 * sx),
//       y: Math.round(90 * sy),
//       w: Math.round(280 * sx),
//       h: 28,
//       zIndex: 3,
//       text: "FRESH FIELD COLLECTION",
//       fill: "transparent",
//       color: "#d9f889",
//       size: Math.max(10, Math.round(11 * s)),
//       letterSpacing: 1.5,
//       folder: "Copy",
//     },
//     {
//       id: uid(),
//       type: "text",
//       x: Math.round(74 * sx),
//       y: Math.round(140 * sy),
//       w: Math.round(285 * sx),
//       h: 180,
//       zIndex: 4,
//       text: "Summer.\nA new\nenergy.",
//       fill: "transparent",
//       color: "#ffffff",
//       size: Math.max(22, Math.round(52 * s)),
//       weight: 700,
//       lineHeight: 1.08,
//       folder: "Copy",
//     },
//     {
//       id: uid(),
//       type: "button",
//       x: Math.round(74 * sx),
//       y: Math.round(430 * sy),
//       w: Math.round(176 * s),
//       h: 44,
//       zIndex: 5,
//       text: "View Highlights",
//       fill: "#d9f889",
//       color: "#14532d",
//       size: 13,
//       buttonVariant: "pill",
//       buttonRadius: 999,
//       borderColor: "#d9f889",
//       borderWidth: 1,
//       buttonIcon: "→",
//       folder: "CTA",
//     },
//     {
//       id: uid(),
//       type: "mockup",
//       x: Math.round(430 * sx),
//       y: Math.round(370 * sy),
//       w: Math.round(310 * sx),
//       h: Math.round(158 * sy),
//       zIndex: 6,
//       fill: "#14532d",
//       color: "#d9f889",
//       text: "CAMPAIGN PREVIEW\nQ2–Q3 Field Kit",
//       size: 14,
//       mockupStyle: "panel",
//       buttonRadius: 12,
//       assetName: "Campaign Panel",
//       folder: "Mockups",
//     },
//   ];
// }

// function buildAnnualReportItems(w: number, h: number): Item[] {
//   const sx = w / 800;
//   const sy = h / 580;
//   const s = Math.min(sx, sy);
//   const bars = [95, 145, 120, 185, 220].map((bh, idx) => ({
//     id: uid(),
//     type: "rect",
//     x: Math.round((430 + idx * 62) * sx),
//     y: Math.round((460 - bh) * sy),
//     w: Math.max(20, Math.round(42 * sx)),
//     h: Math.round(bh * sy),
//     zIndex: 2 + idx,
//     fill: idx === 4 ? "#d9f889" : idx % 2 === 0 ? "#459b6d" : "#2e7d5b",
//     folder: "Brand",
//   }));

//   return [
//     {
//       id: uid(),
//       type: "text",
//       x: Math.round(52 * sx),
//       y: Math.round(64 * sy),
//       w: Math.round(320 * sx),
//       h: 24,
//       zIndex: 1,
//       text: "ANNUAL PERFORMANCE SUMMARY",
//       fill: "transparent",
//       color: "#86efac",
//       size: Math.max(10, Math.round(11 * s)),
//       letterSpacing: 1.4,
//       folder: "Copy",
//     },
//     {
//       id: uid(),
//       type: "text",
//       x: Math.round(52 * sx),
//       y: Math.round(116 * sy),
//       w: Math.round(350 * sx),
//       h: 160,
//       zIndex: 2,
//       text: "A year of\npossibilities.",
//       fill: "transparent",
//       color: "#f6f7ed",
//       size: Math.max(22, Math.round(54 * s)),
//       weight: 700,
//       lineHeight: 1.08,
//       folder: "Copy",
//     },
//     {
//       id: uid(),
//       type: "text",
//       x: Math.round(52 * sx),
//       y: Math.round(295 * sy),
//       w: Math.round(320 * sx),
//       h: 70,
//       zIndex: 3,
//       text: "Operational throughput, quality benchmarks, and R&D milestones across product lines.",
//       fill: "transparent",
//       color: "#c8dfd0",
//       size: Math.max(12, Math.round(14 * s)),
//       lineHeight: 1.45,
//       folder: "Copy",
//     },
//     ...bars,
//   ];
// }

// function buildTestJigTemplateItems(w: number, h: number): Item[] {
//   const sx = w / 800;
//   const sy = h / 580;
//   return [
//     {
//       id: uid(),
//       type: "rect",
//       x: Math.round(36 * sx),
//       y: Math.round(36 * sy),
//       w: Math.round(728 * sx),
//       h: Math.round(64 * sy),
//       zIndex: 1,
//       fill: "#2e7d5b",
//       folder: "Layout",
//     },
//     {
//       id: uid(),
//       type: "text",
//       x: Math.round(56 * sx),
//       y: Math.round(54 * sy),
//       w: Math.round(480 * sx),
//       h: 30,
//       zIndex: 2,
//       text: "EM_TEST_ZIG_GUI  •  RELAY & JIG CONSOLE",
//       fill: "transparent",
//       color: "#ffffff",
//       size: 16,
//       weight: 700,
//       folder: "Copy",
//     },
//     {
//       id: uid(),
//       type: "mockup",
//       x: Math.round(36 * sx),
//       y: Math.round(124 * sy),
//       w: Math.round(350 * sx),
//       h: Math.round(240 * sy),
//       zIndex: 3,
//       fill: "#14532d",
//       color: "#d9f889",
//       text: "JIG CHANNEL MONITOR\nCH-01 TO CH-08 • NOMINAL",
//       size: 14,
//       mockupStyle: "panel",
//       buttonRadius: 10,
//       assetName: "Channel Panel",
//       folder: "Mockups",
//     },
//     {
//       id: uid(),
//       type: "mockup",
//       x: Math.round(414 * sx),
//       y: Math.round(124 * sy),
//       w: Math.round(350 * sx),
//       h: Math.round(240 * sy),
//       zIndex: 4,
//       fill: "#1b4332",
//       color: "#86efac",
//       text: "COIL PICKUP & DROP TIMING\nPASS RATE: 99.6%",
//       size: 14,
//       mockupStyle: "laptop",
//       buttonRadius: 10,
//       assetName: "Timing Scope",
//       folder: "Mockups",
//     },
//     {
//       id: uid(),
//       type: "button",
//       x: Math.round(36 * sx),
//       y: Math.round(396 * sy),
//       w: 190,
//       h: 46,
//       zIndex: 5,
//       text: "Start Test Cycle",
//       fill: "#2e7d5b",
//       color: "#ffffff",
//       size: 13,
//       buttonVariant: "solid",
//       buttonRadius: 8,
//       buttonIcon: "▶",
//       folder: "CTA",
//     },
//     {
//       id: uid(),
//       type: "button",
//       x: Math.round(244 * sx),
//       y: Math.round(396 * sy),
//       w: 190,
//       h: 46,
//       zIndex: 6,
//       text: "Export Log JSON",
//       fill: "transparent",
//       color: "#86efac",
//       size: 13,
//       buttonVariant: "outline",
//       buttonRadius: 8,
//       borderColor: "#86efac",
//       borderWidth: 1.5,
//       buttonIcon: "↓",
//       folder: "CTA",
//     },
//   ];
// }

// const templates: TemplateDef[] = [
//   {
//     id: "blank",
//     name: "Blank project",
//     description: "A fresh start. All yours.",
//     background: "#ffffff",
//     buildItems: () => [],
//   },
//   {
//     id: "0",
//     name: "Brand vision",
//     description: "A bold corporate campaign",
//     background: "#1b3a32",
//     buildItems: buildBrandVisionItems,
//   },
//   {
//     id: "1",
//     name: "Summer essentials",
//     description: "Fresh green tones & cards",
//     background: "#eef8f1",
//     buildItems: buildSummerEssentialsItems,
//   },
//   {
//     id: "2",
//     name: "Annual report",
//     description: "Metrics & performance bars",
//     background: "#16302a",
//     buildItems: buildAnnualReportItems,
//   },
//   {
//     id: "3",
//     name: "Test Jig Console",
//     description: "Industrial test dashboard layout",
//     background: "#0f241f",
//     buildItems: buildTestJigTemplateItems,
//   },
// ];

// const initial: Item[] = buildBrandVisionItems(800, 580);

// const paths: Record<string, React.ReactNode> = {
//   grid: (
//     <>
//       <rect x="3" y="3" width="7" height="7" rx="1" />
//       <rect x="14" y="3" width="7" height="7" rx="1" />
//       <rect x="3" y="14" width="7" height="7" rx="1" />
//       <rect x="14" y="14" width="7" height="7" rx="1" />
//     </>
//   ),
//   shape: (
//     <>
//       <rect x="3" y="3" width="10" height="10" rx="2" />
//       <circle cx="15.5" cy="15.5" r="6" />
//     </>
//   ),
//   text: (
//     <>
//       <path d="M4 5h16M12 5v15M8 20h8" />
//     </>
//   ),
//   image: (
//     <>
//       <rect x="3" y="3" width="18" height="18" rx="3" />
//       <circle cx="8" cy="8" r="1.5" />
//       <path d="m3 17 6-6 5 5 3-3 4 4" />
//     </>
//   ),
//   upload: (
//     <>
//       <path d="M12 16V3m-5 5 5-5 5 5M4 15v6h16v-6" />
//     </>
//   ),
//   folder: <path d="M3 6h7l2 3h9v12H3z" />,
//   pen: (
//     <>
//       <path d="m4 16 12-12 4 4L8 20l-5 1zM14 6l4 4" />
//     </>
//   ),
//   chart: (
//     <>
//       <path d="M3 3v18h18M7 16v-5m5 5V6m5 10V9" />
//     </>
//   ),
//   layers: (
//     <>
//       <path d="m12 3 10 5-10 5L2 8zm-9 10 9 5 9-5M3 18l9 5 9-5" />
//     </>
//   ),
//   arrow: <path d="m5 3 14 10-7 1-3 7z" />,
//   undo: <path d="M8 4 3 9l5 5M3 9h11a7 7 0 0 1 0 14" />,
//   redo: <path d="m16 4 5 5-5 5m5-5H10a7 7 0 0 0 0 14" />,
//   down: <path d="m7 10 5 5 5-5" />,
//   plus: <path d="M12 5v14M5 12h14" />,
//   check: <path d="m5 12 4 4L19 6" />,
//   search: (
//     <>
//       <circle cx="10" cy="10" r="6" />
//       <path d="m15 15 6 6" />
//     </>
//   ),
//   sun: (
//     <>
//       <circle cx="12" cy="12" r="4" />
//       <path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1 1m12 12 1 1M5 19l1-1M18 6l1-1" />
//     </>
//   ),
//   moon: <path d="M20 15A9 9 0 0 1 9 4a9 9 0 1 0 11 11z" />,
//   download: <path d="M12 3v13m-5-5 5 5 5-5M4 17v4h16v-4" />,
//   more: (
//     <>
//       <circle cx="5" cy="12" r="1" />
//       <circle cx="12" cy="12" r="1" />
//       <circle cx="19" cy="12" r="1" />
//     </>
//   ),
//   trash: (
//     <>
//       <path d="M4 6h16M9 6V3h6v3M6 6l1 15h10l1-15M10 10v7m4-7v7" />
//     </>
//   ),
//   copy: (
//     <>
//       <rect x="8" y="8" width="13" height="13" rx="2" />
//       <path d="M16 4H4v12" />
//     </>
//   ),
//   lock: (
//     <>
//       <rect x="5" y="10" width="14" height="11" rx="2" />
//       <path d="M8 10V6a4 4 0 0 1 8 0v4" />
//     </>
//   ),
//   eye: (
//     <>
//       <path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12Z" />
//       <circle cx="12" cy="12" r="3" />
//     </>
//   ),
//   align: <path d="M4 3v18M8 6h12v4H8zm0 9h8v4H8z" />,
//   rotate: (
//     <>
//       <path d="M4 9a8 8 0 1 1 0 6M4 3v6h6" />
//     </>
//   ),
//   help: (
//     <>
//       <circle cx="12" cy="12" r="9" />
//       <path d="M9 8a3 3 0 0 1 6 1c0 2-3 2-3 5m0 3h.01" />
//     </>
//   ),
//   expand: <path d="M9 3H3v6m12-6h6v6M3 15v6h6m12-6v6h-6" />,
//   close: <path d="m6 6 12 12M18 6 6 18" />,
// };

// function Icon({ name, size = 18 }: { name: string; size?: number }) {
//   return (
//     <svg
//       width={size}
//       height={size}
//       viewBox="0 0 24 24"
//       fill="none"
//       stroke="currentColor"
//       strokeWidth="1.6"
//       strokeLinecap="round"
//       strokeLinejoin="round"
//     >
//       {paths[name] || paths.shape}
//     </svg>
//   );
// }

// const fonts = [
//   "Inter",
//   "Arial",
//   "Georgia",
//   "Verdana",
//   "Helvetica",
//   "Times New Roman",
//   "Courier New",
//   "Trebuchet MS",
//   "Impact",
//   "Palatino",
//   "Garamond",
//   "Bookman",
//   "Tahoma",
//   "Lucida Console",
//   "Arial Black",
//   ..."Roboto|Open Sans|Lato|Montserrat|Poppins|Oswald|Raleway|Merriweather|Nunito|Playfair Display|Ubuntu|Rubik|Work Sans|Lora|Fira Sans|Quicksand|Barlow|Mulish|PT Sans|PT Serif|Karla|DM Sans|DM Serif Display|Manrope|Space Grotesk|Space Mono|Bebas Neue|Anton|Archivo|Archivo Black|Arimo|Asap|Assistant|Bitter|Bree Serif|Cabin|Cairo|Cardo|Catamaran|Caveat|Chivo|Comfortaa|Cormorant Garamond|Crimson Text|Dancing Script|Dosis|EB Garamond|Exo|Exo 2|Figtree|Fira Code|Fjalla One|Fraunces|Gelasio|Glegoo|Heebo|Hind|IBM Plex Sans|IBM Plex Serif|IBM Plex Mono|Inconsolata|Indie Flower|Josefin Sans|Josefin Slab|Jost|Kanit|Kaushan Script|Libre Baskerville|Libre Franklin|Literata|Lobster|M PLUS Rounded 1c|Mada|Maven Pro|Mukta|Nanum Gothic|Newsreader|Noticia Text|Noto Sans|Noto Serif|Nunito Sans|Old Standard TT|Overpass|Oxygen|Pacifico|Passion One|Patua One|Permanent Marker|Philosopher|Plus Jakarta Sans|Prata|Prompt|Public Sans|Questrial|Rajdhani|Red Hat Display|Righteous|Roboto Condensed|Roboto Mono|Roboto Slab|Rokkitt|Rowdies|Russo One|Sacramento|Saira|Satisfy|Shadows Into Light|Signika|Slabo 27px|Source Code Pro|Source Sans 3|Source Serif 4|Spectral|Syne|Teko|Titillium Web|Urbanist|Varela Round|Vollkorn|Yanone Kaffeesatz|Zilla Slab".split(
//     "|",
//   ),
// ];

// function stored<T>(key: string, fallback: T): T {
//   try {
//     return JSON.parse(localStorage.getItem(key) || "null") ?? fallback;
//   } catch {
//     return fallback;
//   }
// }

// function validBoard(value: Board | undefined): Board {
//   return value &&
//     Number.isFinite(value.width) &&
//     Number.isFinite(value.height) &&
//     value.width >= 64 &&
//     value.height >= 64 &&
//     value.width <= 8000 &&
//     value.height <= 8000
//     ? value
//     : { width: 800, height: 580 };
// }

// function buildFilterStyle(item: Item): string {
//   const parts = [
//     `blur(${item.blur || 0}px)`,
//     `brightness(${item.brightness ?? 100}%)`,
//     `contrast(${item.contrast ?? 100}%)`,
//     `saturate(${item.saturation ?? 100}%)`,
//     `hue-rotate(${item.hueRotate || 0}deg)`,
//   ];
//   if (item.duotoneShadow || item.duotoneHighlight) {
//     parts.push("grayscale(100%)");
//   }
//   return parts.join(" ");
// }

// function buildTransformStyle(item: Item): string {
//   const sx = item.flipX ? -1 : 1;
//   const sy = item.flipY ? -1 : 1;
//   return `rotate(${item.rotation || 0}deg) scale(${sx}, ${sy})`;
// }

// function getCropClipPath(item: Item, cropModeActive: boolean): string | undefined {
//   if (cropModeActive) return undefined;
//   if (item.type === "triangle") return "polygon(50% 0,100% 100%,0 100%)";
//   if (item.type === "diamond") return "polygon(50% 0,100% 50%,50% 100%,0 50%)";
//   if (item.crop) {
//     const { x, y, w, h } = item.crop;
//     const right = Math.max(0, 100 - (x + w));
//     const bottom = Math.max(0, 100 - (y + h));
//     return `inset(${y}% ${right}% ${bottom}% ${x}%)`;
//   }
//   return undefined;
// }

// function getBackgroundImageStyle(
//   bgImage: string | undefined,
//   bgFit: BgFitMode,
// ): React.CSSProperties {
//   if (!bgImage) return {};
//   if (bgFit === "tile") {
//     return {
//       backgroundImage: `url("${bgImage}")`,
//       backgroundRepeat: "repeat",
//       backgroundSize: "auto",
//       backgroundPosition: "top left",
//     };
//   }
//   if (bgFit === "stretch") {
//     return {
//       backgroundImage: `url("${bgImage}")`,
//       backgroundRepeat: "no-repeat",
//       backgroundSize: "100% 100%",
//       backgroundPosition: "center",
//     };
//   }
//   if (bgFit === "contain") {
//     return {
//       backgroundImage: `url("${bgImage}")`,
//       backgroundRepeat: "no-repeat",
//       backgroundSize: "contain",
//       backgroundPosition: "center",
//     };
//   }
//   return {
//     backgroundImage: `url("${bgImage}")`,
//     backgroundRepeat: "no-repeat",
//     backgroundSize: "cover",
//     backgroundPosition: "center",
//   };
// }

// export default function App() {
//   const [items, setItems] = useState<Item[]>(() => {
//     try {
//       return JSON.parse(localStorage.getItem("em-project") || "null")?.items || initial;
//     } catch {
//       return initial;
//     }
//   });
//   const [name, setName] = useState(() => {
//     try {
//       return (
//         JSON.parse(localStorage.getItem("em-project") || "null")?.name ||
//         "Brand vision — Social campaign"
//       );
//     } catch {
//       return "Brand vision — Social campaign";
//     }
//   });
//   const [bgImage, setBgImage] = useState<string | undefined>(() => {
//     try {
//       return JSON.parse(localStorage.getItem("em-project") || "null")?.bgImage;
//     } catch {
//       return undefined;
//     }
//   });
//   const [bgFit, setBgFit] = useState<BgFitMode>(() => {
//     try {
//       return JSON.parse(localStorage.getItem("em-project") || "null")?.bgFit || "cover";
//     } catch {
//       return "cover";
//     }
//   });
//   const [pendingBgDrop, setPendingBgDrop] = useState<{
//     src: string;
//     name: string;
//     x: number;
//     y: number;
//   } | null>(null);

//   const [selected, setSelected] = useState<string[]>([]);
//   const [marquee, setMarquee] = useState<{
//     x: number;
//     y: number;
//     w: number;
//     h: number;
//   } | null>(null);
//   const [tab, setTab] = useState("Elements");
//   const [category, setCategory] = useState("All");
//   const [dark, setDark] = useState(() => localStorage.getItem("em-theme") === "dark");
//   const [zoom, setZoom] = useState(() =>
//     Math.max(
//       25,
//       Math.min(
//         75,
//         Math.floor(
//           (window.innerWidth -
//             (window.innerWidth > 850 ? 590 : window.innerWidth > 600 ? 320 : 250)) /
//             8,
//         ),
//       ),
//     ),
//   );
//   const [tool, setTool] = useState("Select");
//   const [cropMode, setCropMode] = useState(false);
//   const [cropAspect, setCropAspect] = useState<"free" | "1:1" | "4:3" | "16:9">("free");
//   const [isFileDropping, setIsFileDropping] = useState(false);
//   const [hoveredButtonId, setHoveredButtonId] = useState<string | null>(null);
//   const [brushSize, setBrushSize] = useState(6);
//   const [brushColor, setBrushColor] = useState(DEFAULT_GREEN);
//   const [showGrid, setShowGrid] = useState(false);
//   const [showGuides, setShowGuides] = useState(true);
//   const [modal, setModal] = useState("");
//   const [search, setSearch] = useState("");
//   const [toast, setToast] = useState("");
//   const [panel, setPanel] = useState("Design");
//   const [inspectorOpen, setInspectorOpen] = useState(false);

//   const [layDropGap, setLayDropGap] = useState(20);
//   const [layDropCols, setLayDropCols] = useState(3);

//   const [bulk, setBulk] = useState(
//     "Relay Module A1 — Pass\nRelay Module B2 — Pass\nCoil Voltage 24V DC\nContact Resistance 12mΩ",
//   );
//   const [bulkLayout, setBulkLayout] = useState<"stack" | "grid">("stack");
//   const [bulkSize, setBulkSize] = useState(24);
//   const [bulkColor, setBulkColor] = useState("#86efac");

//   const [folders, setFolders] = useState<string[]>(() =>
//     stored("em-folders", ["All Assets", "Brand", "Copy", "CTA", "Layout", "Mockups"]),
//   );
//   const [activeFolder, setActiveFolder] = useState<string>("All Assets");
//   const [newFolderName, setNewFolderName] = useState("");
//   const [mediaAssets, setMediaAssets] = useState<
//     Array<{ id: string; name: string; src: string; folder: string }>
//   >(() => stored("em-media-assets", []));

//   const history = useRef<Scene[]>([]),
//     future = useRef<Scene[]>([]),
//     clipboard = useRef<Item[]>([]),
//     drag = useRef<any>(null),
//     canvas = useRef<HTMLDivElement>(null),
//     upload = useRef<HTMLInputElement>(null),
//     openFile = useRef<HTMLInputElement>(null);

//   const [background, setBackground] = useState(() => {
//     try {
//       return JSON.parse(localStorage.getItem("em-project") || "null")?.background || "#1b3a32";
//     } catch {
//       return "#1b3a32";
//     }
//   });
//   const [artboard, setArtboard] = useState<Board>(() =>
//     validBoard(stored<Partial<SavedProject>>("em-project", {}).artboard),
//   );
//   const [projectId, setProjectId] = useState(
//     () => stored<Partial<SavedProject>>("em-project", {}).id || uid(),
//   );
//   const [projects, setProjects] = useState<SavedProject[]>(() => stored("em-projects", []));
//   const [newTemplate, setNewTemplate] = useState("blank");
//   const [newName, setNewName] = useState("Untitled project");
//   const [dimensions, setDimensions] = useState<Board>({ width: 800, height: 580 });
//   const [lockRatio, setLockRatio] = useState(false);
//   const lockedRatio = useRef(800 / 580);
//   const [scaleContent, setScaleContent] = useState(false);

//   const nextZIndex = useMemo(() => {
//     const maxZ = items.reduce((m, it) => Math.max(m, it.zIndex ?? 1), 1);
//     return maxZ + 1;
//   }, [items]);

//   useEffect(() => {
//     try {
//       localStorage.setItem("em-folders", JSON.stringify(folders));
//     } catch {
//       // ignore storage errors
//     }
//   }, [folders]);

//   useEffect(() => {
//     try {
//       localStorage.setItem("em-media-assets", JSON.stringify(mediaAssets));
//     } catch {
//       // ignore storage errors
//     }
//   }, [mediaAssets]);

//   function fitBoard(board: Board) {
//     const el = canvas.current?.closest(".canvas-workspace");
//     const w = el?.clientWidth || window.innerWidth - 330,
//       h = el?.clientHeight || 600;
//     setZoom(
//       Math.max(
//         5,
//         Math.min(125, Math.floor(Math.min((w - 80) / board.width, (h - 135) / board.height) * 100)),
//       ),
//     );
//   }

//   function openNewProject(id = "blank") {
//     const tpl = templates.find((t) => t.id === id) || templates[0];
//     setNewTemplate(tpl.id);
//     setNewName(tpl.id === "blank" ? "Untitled project" : tpl.name);
//     setDimensions({ width: 800, height: 580 });
//     setLockRatio(false);
//     setModal("new");
//   }

//   function editDimension(key: "width" | "height", value: number) {
//     setDimensions((d) => ({
//       ...d,
//       [key]: value,
//       ...(lockRatio
//         ? {
//             [key === "width" ? "height" : "width"]: Math.round(
//               value * (key === "width" ? 1 / lockedRatio.current : lockedRatio.current),
//             ),
//           }
//         : {}),
//     }));
//   }

//   function validDimensions() {
//     return [dimensions.width, dimensions.height].every(
//       (v) => Number.isInteger(v) && v >= 64 && v <= 8000,
//     );
//   }

//   function snapshot(): Scene {
//     return {
//       items: structuredClone(items),
//       background,
//       bgImage,
//       bgFit,
//       artboard: { ...artboard },
//     };
//   }

//   function restoreScene(scene: Scene) {
//     setItems(scene.items);
//     setBackground(scene.background);
//     setBgImage(scene.bgImage);
//     setBgFit(scene.bgFit || "cover");
//     setArtboard(scene.artboard);
//     if (scene.artboard.width !== artboard.width || scene.artboard.height !== artboard.height)
//       fitBoard(scene.artboard);
//   }

//   function openProject(project: SavedProject) {
//     restoreScene(project);
//     setName(project.name);
//     setProjectId(project.id);
//     setSelected([]);
//     history.current = [];
//     future.current = [];
//     fitBoard(project.artboard);
//     notify("Project opened");
//   }

//   function createProject() {
//     if (!validDimensions() || !newName.trim()) return;
//     const template = templates.find((t) => t.id === newTemplate) || templates[0];
//     const next = template.buildItems(dimensions.width, dimensions.height);

//     setProjectId(uid());
//     setItems(next);
//     setName(newName.trim());
//     setBackground(template.background);
//     setBgImage(undefined);
//     setArtboard({ ...dimensions });
//     setSelected([]);
//     history.current = [];
//     future.current = [];
//     setModal("");
//     setTab("Templates");
//     setTool("Select");
//     setCropMode(false);
//     fitBoard(dimensions);
//     notify(`Created "${newName.trim()}"`);
//   }

//   useEffect(() => {
//     const onResize = () => fitBoard(artboard);
//     onResize();
//     window.addEventListener("resize", onResize);
//     return () => window.removeEventListener("resize", onResize);
//   }, [artboard.width, artboard.height]);

//   const loadedFonts = useRef(new Set<string>());

//   useEffect(() => {
//     localStorage.setItem("em-theme", dark ? "dark" : "light");
//   }, [dark]);

//   useEffect(() => {
//     items.forEach((i) => {
//       if (i.font && fonts.indexOf(i.font) > 14 && !loadedFonts.current.has(i.font)) {
//         const link = document.createElement("link");
//         link.rel = "stylesheet";
//         link.href =
//           "https://fonts.googleapis.com/css2?family=" +
//           encodeURIComponent(i.font) +
//           ":wght@400;700&display=swap";
//         document.head.appendChild(link);
//         loadedFonts.current.add(i.font);
//       }
//     });
//   }, [items]);

//   const active = items.find((i) => selected.includes(i.id));
//   const chosen = items.filter((i) => selected.includes(i.id));

//   const notify = (s: string) => {
//     setToast(s);
//     setTimeout(() => setToast(""), 2600);
//   };

//   function change(next: Item[]) {
//     history.current.push(snapshot());
//     future.current = [];
//     setItems(next);
//   }

//   function update(p: Partial<Item>) {
//     if (!selected.length) return;
//     if (selected.length > 1 && ("w" in p || "h" in p)) {
//       const anchor = active || items.find((i) => selected.includes(i.id));
//       const scaleW = anchor && typeof p.w === "number" && anchor.w > 0 ? p.w / anchor.w : 1;
//       const scaleH = anchor && typeof p.h === "number" && anchor.h > 0 ? p.h / anchor.h : 1;
//       const originX = anchor ? anchor.x : 0;
//       const originY = anchor ? anchor.y : 0;

//       change(
//         items.map((i) => {
//           if (!selected.includes(i.id) || i.locked) return i;
//           return {
//             ...i,
//             ...p,
//             x: Math.round(originX + (i.x - originX) * scaleW),
//             y: Math.round(originY + (i.y - originY) * scaleH),
//             w: Math.max(20, Math.round(i.w * scaleW)),
//             h: Math.max(12, Math.round(i.h * scaleH)),
//           };
//         }),
//       );
//       return;
//     }
//     change(items.map((i) => (selected.includes(i.id) ? { ...i, ...p } : i)));
//   }

//   function adjustLayerZ(delta: number) {
//     if (!selected.length) return;
//     change(
//       items.map((i) => {
//         if (!selected.includes(i.id)) return i;
//         const currentZ = i.zIndex ?? 1;
//         return { ...i, zIndex: Math.max(1, currentZ + delta) };
//       }),
//     );
//     notify(delta > 0 ? "Moved layer forward" : "Moved layer backward");
//   }

//   function applyLayDrop(targetAll = false) {
//     const targetIds = targetAll ? items.map((i) => i.id) : selected;
//     if (!targetIds.length) {
//       notify("Select elements or click LayDrop All");
//       return;
//     }

//     const cols = Math.max(1, Math.min(6, layDropCols));
//     const gap = Math.max(4, Math.min(120, layDropGap));
//     const startX = 40;
//     const startY = 40;

//     const targetItems = items.filter((i) => targetIds.includes(i.id) && !i.locked);
//     const colWidths = Array.from({ length: cols }, () => 0);
//     targetItems.forEach((it, idx) => {
//       const c = idx % cols;
//       colWidths[c] = Math.max(colWidths[c], it.w);
//     });

//     const rowHeights: number[] = [];
//     targetItems.forEach((it, idx) => {
//       const r = Math.floor(idx / cols);
//       rowHeights[r] = Math.max(rowHeights[r] || 0, it.h);
//     });

//     const posMap = new Map<string, { x: number; y: number }>();
//     targetItems.forEach((it, idx) => {
//       const c = idx % cols;
//       const r = Math.floor(idx / cols);
//       let x = startX;
//       for (let k = 0; k < c; k++) x += colWidths[k] + gap;
//       let y = startY;
//       for (let m = 0; m < r; m++) y += rowHeights[m] + gap;
//       posMap.set(it.id, { x: Math.round(x), y: Math.round(y) });
//     });

//     change(
//       items.map((it) => {
//         const nextPos = posMap.get(it.id);
//         return nextPos ? { ...it, x: nextPos.x, y: nextPos.y } : it;
//       }),
//     );
//     notify(`LayDrop arranged ${targetItems.length} elements`);
//   }

//   function setCanvasBackgroundImage(src: string, fit: BgFitMode = bgFit) {
//     history.current.push(snapshot());
//     future.current = [];
//     setBgImage(src);
//     setBgFit(fit);
//     notify(`Background image set (${fit})`);
//   }

//   function runBulkCreate() {
//     const lines = bulk
//       .split("\n")
//       .map((l) => l.trim())
//       .filter(Boolean)
//       .slice(0, 30);
//     if (!lines.length) return;

//     const batchGroupId = "bulk-" + uid();
//     const cols = bulkLayout === "grid" ? 2 : 1;
//     const cellW =
//       cols === 2
//         ? Math.min(340, Math.floor((artboard.width - 120) / 2))
//         : Math.min(680, artboard.width - 100);
//     const cellH = Math.max(36, Math.round(bulkSize * 1.55));
//     const gapX = 24;
//     const gapY = 14;
//     const baseZ = nextZIndex;

//     const next: Item[] = lines.map((line, idx) => {
//       const col = idx % cols;
//       const row = Math.floor(idx / cols);
//       return {
//         id: uid(),
//         type: "text",
//         x: 50 + col * (cellW + gapX),
//         y: 50 + row * (cellH + gapY),
//         w: cellW,
//         h: cellH,
//         zIndex: baseZ + idx,
//         text: line,
//         fill: "transparent",
//         color: bulkColor,
//         size: bulkSize,
//         align: "left",
//         group: batchGroupId,
//         folder: "Copy",
//       };
//     });

//     change([...items, ...next]);
//     setSelected(next.map((i) => i.id));
//     setModal("");
//     notify(`Created ${next.length} text elements`);
//   }

//   function updateCropFromPixels(pxPatch: {
//     width?: number;
//     height?: number;
//     posX?: number;
//     posY?: number;
//   }) {
//     if (!active) return;
//     const c: CropRect = { ...DEFAULT_CROP, ...(active.crop || {}) };
//     const curWpx = (c.w / 100) * Math.max(1, active.w);
//     const curHpx = (c.h / 100) * Math.max(1, active.h);
//     const curXpx = (c.x / 100) * Math.max(1, active.w);
//     const curYpx = (c.y / 100) * Math.max(1, active.h);

//     const nextWpx = Math.max(
//       Math.max(12, active.w * 0.1),
//       Math.min(active.w, pxPatch.width ?? curWpx),
//     );
//     const nextHpx = Math.max(
//       Math.max(12, active.h * 0.1),
//       Math.min(active.h, pxPatch.height ?? curHpx),
//     );
//     const nextXpx = Math.max(0, Math.min(active.w - nextWpx, pxPatch.posX ?? curXpx));
//     const nextYpx = Math.max(0, Math.min(active.h - nextHpx, pxPatch.posY ?? curYpx));

//     update({
//       crop: {
//         x: (nextXpx / Math.max(1, active.w)) * 100,
//         y: (nextYpx / Math.max(1, active.h)) * 100,
//         w: (nextWpx / Math.max(1, active.w)) * 100,
//         h: (nextHpx / Math.max(1, active.h)) * 100,
//       },
//     });
//   }

//   function applyCropAspect(ratio: "free" | "1:1" | "4:3" | "16:9") {
//     setCropAspect(ratio);
//     if (!active || ratio === "free") return;
//     const [rw, rh] = ratio.split(":").map(Number);
//     const targetRatio = rw / rh;
//     const boxRatio = active.w / Math.max(1, active.h);
//     let w = 80;
//     let h = 80;
//     if (targetRatio > boxRatio) {
//       w = 80;
//       h = Math.min(80, Math.round((w * boxRatio) / targetRatio));
//     } else {
//       h = 80;
//       w = Math.min(80, Math.round((h * targetRatio) / targetRatio));
//     }
//     const x = Math.round((100 - w) / 2);
//     const y = Math.round((100 - h) / 2);
//     update({ crop: { x, y, w: Math.max(10, w), h: Math.max(10, h) } });
//   }

//   function applyColorToSelection(hex: string) {
//     if (!selected.length) {
//       setBackground(hex);
//       return;
//     }
//     change(
//       items.map((i) => {
//         if (!selected.includes(i.id)) return i;
//         if (i.type === "text") {
//           return { ...i, color: hex };
//         }
//         if (i.type === "button") {
//           return {
//             ...i,
//             fill: i.buttonVariant === "outline" || i.buttonVariant === "ghost" ? "transparent" : hex,
//             borderColor: hex,
//             color: i.buttonVariant === "outline" || i.buttonVariant === "ghost" ? hex : "#ffffff",
//           };
//         }
//         return { ...i, fill: hex };
//       }),
//     );
//   }

//   function placeImageAsElement(
//     src: string,
//     fileName: string,
//     folder: string,
//     dropX?: number,
//     dropY?: number,
//     offsetIdx = 0,
//   ) {
//     const itemId = uid();
//     const img = new Image();
//     img.onload = () => {
//       const maxW = Math.min(340, Math.max(140, artboard.width * 0.45));
//       const maxH = Math.min(280, Math.max(120, artboard.height * 0.45));
//       const ratio = img.width && img.height ? img.width / img.height : 4 / 3;
//       let w = maxW;
//       let h = w / ratio;
//       if (h > maxH) {
//         h = maxH;
//         w = h * ratio;
//       }
//       const offset = offsetIdx * 24;
//       const x = Math.max(
//         0,
//         Math.min(
//           artboard.width - w,
//           (dropX !== undefined ? dropX - w / 2 : (artboard.width - w) / 2) + offset,
//         ),
//       );
//       const y = Math.max(
//         0,
//         Math.min(
//           artboard.height - h,
//           (dropY !== undefined ? dropY - h / 2 : (artboard.height - h) / 2) + offset,
//         ),
//       );

//       setItems((prev) => {
//         const z = prev.reduce((m, it) => Math.max(m, it.zIndex ?? 1), 1) + 1;
//         history.current.push({
//           items: structuredClone(prev),
//           background,
//           bgImage,
//           bgFit,
//           artboard: { ...artboard },
//         });
//         future.current = [];
//         return [
//           ...prev,
//           {
//             id: itemId,
//             type: "image",
//             x: Math.round(x),
//             y: Math.round(y),
//             w: Math.round(w),
//             h: Math.round(h),
//             zIndex: z,
//             fill: src,
//             assetName: fileName,
//             folder,
//           },
//         ];
//       });
//       setSelected([itemId]);
//       setTool("Select");
//       notify(`Placed "${fileName}" on canvas`);
//     };
//     img.src = src;
//   }

//   function handleDroppedFiles(fileList: FileList | File[], dropX?: number, dropY?: number) {
//     const files = Array.from(fileList).filter((f) => f.type.startsWith("image/"));
//     if (!files.length) return;

//     const folder = activeFolder !== "All Assets" ? activeFolder : "Brand";

//     files.forEach((file, idx) => {
//       const reader = new FileReader();
//       reader.onload = () => {
//         const src = String(reader.result);
//         const assetId = uid();

//         setMediaAssets((prev) => [{ id: assetId, name: file.name, src, folder }, ...prev]);

//         if (files.length === 1 && dropX !== undefined && dropY !== undefined) {
//           setPendingBgDrop({ src, name: file.name, x: dropX, y: dropY });
//           setModal("bgDrop");
//         } else {
//           placeImageAsElement(src, file.name, folder, dropX, dropY, idx);
//         }
//       };
//       reader.readAsDataURL(file);
//     });
//   }

//   function addSmartMockup(style: MockupStyle) {
//     const id = uid();
//     const presetsByStyle: Record<
//       MockupStyle,
//       { w: number; h: number; fill: string; color: string; text: string; folder: string }
//     > = {
//       laptop: {
//         w: 340,
//         h: 220,
//         fill: "#1b4332",
//         color: "#d9f889",
//         text: "LAPTOP UI MOCKUP\nLive Relay Telemetry View",
//         folder: "Mockups",
//       },
//       phone: {
//         w: 175,
//         h: 320,
//         fill: "#14532d",
//         color: "#f6f7ed",
//         text: "MOBILE MOCKUP\nField Status\n99.4% OK",
//         folder: "Mockups",
//       },
//       badge: {
//         w: 250,
//         h: 155,
//         fill: "#eaf7ef",
//         color: "#14532d",
//         text: "C&S ELECTRIC • R&D\nJIG CALIBRATION ID-04",
//         folder: "Mockups",
//       },
//       panel: {
//         w: 310,
//         h: 195,
//         fill: "#203c37",
//         color: "#86efac",
//         text: "CONTROL PANEL MOCKUP\nCOIL / CONTACT MONITOR",
//         folder: "Mockups",
//       },
//     };
//     const cfg = presetsByStyle[style];





    
//     const nextItem: Item = {
//       id,
//       type: "mockup",
//       mockupStyle: style,
//       x: Math.max(40, Math.round((artboard.width - cfg.w) / 2)),
//       y: Math.max(40, Math.round((artboard.height - cfg.h) / 2)),
//       w: cfg.w,
//       h: cfg.h,
//       zIndex: nextZIndex,
//       fill: cfg.fill,
//       color: cfg.color,
//       text: cfg.text,
//       size: style === "phone" ? 15 : 14,
//       assetName: `${style.toUpperCase()} Mockup`,
//       folder: cfg.folder,
//       buttonRadius: style === "phone" ? 24 : 12,
//     };
//     change([...items, nextItem]);
//     setSelected([id]);
//     notify(`Added ${cfg.assetName}`);
//   }

//   function addAdvancedButton(
//     variant: ButtonVariant,
//     label: string,
//     extra: Partial<Item> = {},
//   ) {
//     const id = uid();
//     const isOutlineOrGhost = variant === "outline" || variant === "ghost";
//     add("button", {
//       id,
//       text: label,
//       w: variant === "badge" ? 140 : 190,
//       h: variant === "badge" ? 36 : 46,
//       size: variant === "badge" ? 12 : 14,
//       fill: isOutlineOrGhost ? "transparent" : DEFAULT_GREEN,
//       color: isOutlineOrGhost ? DEFAULT_GREEN : "#ffffff",
//       hoverFill: isOutlineOrGhost ? "rgba(46, 125, 91, 0.14)" : "#246649",
//       hoverColor: isOutlineOrGhost ? "#1b4332" : "#ffffff",
//       borderColor: DEFAULT_GREEN,
//       borderWidth: variant === "ghost" ? 0 : 1.5,
//       buttonVariant: variant,
//       buttonRadius: variant === "pill" ? 999 : variant === "badge" ? 16 : 8,
//       buttonIcon: variant === "badge" ? "●" : "→",
//       folder: "CTA",
//       ...extra,
//     });
//   }

//   function undo() {
//     const p = history.current.pop();
//     if (p) {
//       future.current.push(snapshot());
//       restoreScene(p);
//     }
//   }

//   function redo() {
//     const n = future.current.pop();
//     if (n) {
//       history.current.push(snapshot());
//       restoreScene(n);
//     }
//   }

//   function add(type: string, extra: Partial<Item> = {}) {
//     const id = extra.id || uid();
//     change([
//       ...items,
//       {
//         id,
//         type,
//         x: Math.min(140 + Math.random() * 100, Math.max(40, artboard.width * 0.12)),
//         y: Math.min(130 + Math.random() * 80, Math.max(40, artboard.height * 0.12)),
//         w: Math.min(type === "text" ? 300 : type === "button" ? 176 : 140, artboard.width * 0.8),
//         h: Math.min(type === "text" ? 65 : type === "button" ? 44 : 140, artboard.height * 0.8),
//         zIndex: nextZIndex,
//         fill: type === "text" ? "transparent" : DEFAULT_GREEN,
//         color:
//           type === "button"
//             ? "#ffffff"
//             : type === "text"
//               ? "#86efac"
//               : background === "#ffffff"
//                 ? "#1b4332"
//                 : "#f5f5ed",
//         text:
//           type === "text" ? "Your next big idea" : type === "button" ? "Get started" : undefined,
//         size: type === "text" ? 36 : 14,
//         align: "left",
//         lineHeight: 1.2,
//         buttonVariant: type === "button" ? "solid" : undefined,
//         buttonRadius: type === "button" ? 8 : undefined,
//         borderColor: type === "button" ? DEFAULT_GREEN : undefined,
//         borderWidth: type === "button" ? 1.5 : undefined,
//         buttonIcon: type === "button" ? "→" : undefined,
//         folder: activeFolder !== "All Assets" ? activeFolder : "Brand",
//         ...extra,
//       },
//     ]);
//     setSelected([id]);
//   }

//   function duplicate(cut = false) {
//     clipboard.current = structuredClone(chosen);
//     if (cut) change(items.filter((i) => !selected.includes(i.id)));
//     notify(cut ? "Selection cut" : "Copied to clipboard");
//   }

//   function paste() {
//     const baseZ = nextZIndex;
//     const next = clipboard.current.map((i, idx) => ({
//       ...i,
//       id: uid(),
//       x: (i.x || 80) + 20,
//       y: (i.y || 80) + 20,
//       zIndex: baseZ + idx,
//       group: undefined,
//     }));
//     change([...items, ...next]);
//     setSelected(next.map((i) => i.id));
//   }

//   function group() {
//     if (chosen.length < 2) return;
//     const g = uid();
//     update({ group: g });
//     notify("Elements grouped. Drag any handle or move to update all together.");
//   }

//   function download(content: string, filename: string, type = "application/json") {
//     const a = document.createElement("a");
//     a.href = URL.createObjectURL(new Blob([content], { type }));
//     a.download = filename;
//     a.click();
//     URL.revokeObjectURL(a.href);
//   }

//   function buildSvgMarkup(): string {
//     const sorted = [...items]
//       .filter((i) => !i.hidden)
//       .sort((a, b) => (a.zIndex ?? 1) - (b.zIndex ?? 1));

//     const nodes = sorted
//       .map((i) => {
//         const esc = (s: string) =>
//           s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;");
//         const centerX = i.x + i.w / 2,
//           centerY = i.y + i.h / 2;
//         const flip = `${i.flipX ? ` translate(${2 * centerX} 0) scale(-1 1)` : ""}${
//           i.flipY ? ` translate(0 ${2 * centerY}) scale(1 -1)` : ""
//         }`;
//         const shapeSvg =
//           i.type === "triangle"
//             ? `<polygon points="${centerX},${i.y} ${i.x + i.w},${i.y + i.h} ${i.x},${i.y + i.h}" fill="${i.fill}"/>`
//             : i.type === "diamond"
//               ? `<polygon points="${centerX},${i.y} ${i.x + i.w},${centerY} ${centerX},${i.y + i.h} ${i.x},${centerY}" fill="${i.fill}"/>`
//               : i.type === "pie"
//                 ? `<svg x="${i.x}" y="${i.y}" width="${i.w}" height="${i.h}" viewBox="0 0 100 100"><circle cx="50" cy="50" r="49" fill="${i.fill}"/><path d="M50 50V1A49 49 0 0 1 96.6 65.1Z" fill="#86efac"/><path d="M50 50 96.6 65.1A49 49 0 0 1 21.2 89.6Z" fill="#2e7d5b"/></svg>`
//                 : i.type === "graph"
//                   ? `<svg x="${i.x}" y="${i.y}" width="${i.w}" height="${i.h}" viewBox="0 0 360 220"><path d="M20 10V200H350M20 150H350M20 100H350M20 50H350" stroke="#ffffff33" fill="none"/><path d="m20 175 60-50 60 15 60-70 60 30 70-80" stroke="#459b6d" stroke-width="4" fill="none"/></svg>`
//                   : "";
//         return `<g opacity="${(i.opacity ?? 100) / 100}" style="filter:${buildFilterStyle(i)}" transform="rotate(${i.rotation || 0} ${centerX} ${centerY})${flip}">${
//           shapeSvg ||
//           (i.type === "text"
//             ? `${i.textBg ? `<rect x="${i.x}" y="${i.y}" width="${i.w}" height="${i.h}" rx="4" fill="${esc(i.textBg)}"/>` : ""}<text x="${i.x}" y="${i.y + (i.size || 16)}" fill="${i.color}" font-size="${i.size}" font-family="${esc(i.font || "Arial")}" font-weight="${i.weight || 400}" font-style="${i.italic ? "italic" : "normal"}">${(
//                 i.text || ""
//               )
//                 .split("\n")
//                 .map((t, n) => `<tspan x="${i.x}" dy="${n ? 1.1 : 0}em">${esc(t)}</tspan>`)
//                 .join("")}</text>`
//             : i.type === "circle"
//               ? `<ellipse cx="${i.x + i.w / 2}" cy="${i.y + i.h / 2}" rx="${i.w / 2}" ry="${i.h / 2}" fill="${i.fill}"/>`
//               : i.type === "image"
//                 ? `<image href="${i.fill}" x="${i.x}" y="${i.y}" width="${i.w}" height="${i.h}"/>`
//                 : `<rect x="${i.x}" y="${i.y}" width="${i.w}" height="${i.h}" fill="${i.fill}"/>${i.text ? `<text x="${i.x + 12}" y="${i.y + i.h / 2 + 5}" fill="${i.color}" font-size="14">${esc(i.text)}</text>` : ""}`)
//         }</g>`;
//       })
//       .join("");

//     const bgImgSvg = bgImage
//       ? `<image href="${bgImage}" x="0" y="0" width="${artboard.width}" height="${artboard.height}" preserveAspectRatio="${
//           bgFit === "stretch" ? "none" : bgFit === "contain" ? "xMidYMid meet" : "xMidYMid slice"
//         }"/>`
//       : "";

//     return `<svg xmlns="http://www.w3.org/2000/svg" width="${artboard.width}" height="${artboard.height}"><rect width="${artboard.width}" height="${artboard.height}" fill="${background}"/>${bgImgSvg}${nodes}</svg>`;
//   }

//   function exportImageFormat(format: "png" | "jpeg" | "webp") {
//     const svgString = buildSvgMarkup();
//     const svgBlob = new Blob([svgString], { type: "image/svg+xml;charset=utf-8" });
//     const url = URL.createObjectURL(svgBlob);
//     const img = new Image();
//     img.onload = () => {
//       const c = document.createElement("canvas");
//       c.width = artboard.width;
//       c.height = artboard.height;
//       const ctx = c.getContext("2d");
//       if (ctx) {
//         if (format === "jpeg") {
//           ctx.fillStyle = background || "#ffffff";
//           ctx.fillRect(0, 0, c.width, c.height);
//         }
//         ctx.drawImage(img, 0, 0);
//         const mime =
//           format === "jpeg"
//             ? "image/jpeg"
//             : format === "webp"
//               ? "image/webp"
//               : "image/png";
//         const dataUrl = c.toDataURL(mime, 0.92);
//         const a = document.createElement("a");
//         const ext = format === "jpeg" ? "jpg" : format;
//         a.href = dataUrl;
//         a.download = `${name}.${ext}`;
//         a.click();
//         notify(`Downloaded ${name}.${ext}`);
//       }
//       URL.revokeObjectURL(url);
//       setModal("");
//     };
//     img.src = url;
//   }

//   function deleteProject(idToDelete: string) {
//     const deletingActive = idToDelete === projectId;

//     setProjects((prev) => {
//       const remaining = prev.filter((p) => p.id !== idToDelete);

//       try {
//         localStorage.setItem("em-projects", JSON.stringify(remaining));

//         if (deletingActive) {
//           if (remaining.length > 0) {
//             const next = remaining[0];
//             localStorage.setItem("em-project", JSON.stringify(next));
//             queueMicrotask(() => {
//               restoreScene(next);
//               setName(next.name);
//               setProjectId(next.id);
//               setSelected([]);
//               history.current = [];
//               future.current = [];
//               fitBoard(next.artboard);
//             });
//           } else {
//             const freshId = uid();
//             const freshProject: SavedProject = {
//               id: freshId,
//               name: "Untitled project",
//               items: [],
//               background: "#ffffff",
//               bgImage: undefined,
//               bgFit: "cover",
//               artboard: { width: 800, height: 580 },
//             };
//             localStorage.setItem("em-project", JSON.stringify(freshProject));
//             queueMicrotask(() => {
//               setProjectId(freshId);
//               setItems(freshProject.items);
//               setName(freshProject.name);
//               setBackground(freshProject.background);
//               setBgImage(undefined);
//               setArtboard(freshProject.artboard);
//               setSelected([]);
//               history.current = [];
//               future.current = [];
//               fitBoard(freshProject.artboard);
//             });
//           }
//         }
//       } catch {
//         notify("Browser storage is full. Save a project file to keep your changes.");
//       }

//       return remaining;
//     });

//     notify("Project deleted");
//   }

//   function save() {
//     download(
//       JSON.stringify({ id: projectId, name, items, background, bgImage, bgFit, artboard }, null, 2),
//       name + ".emzig",
//     );
//     notify("Project downloaded");
//   }

//   function exportSvg() {
//     download(buildSvgMarkup(), name + ".svg", "image/svg+xml");
//     setModal("");
//   }

//   useEffect(() => {
//     try {
//       const current: SavedProject = {
//         id: projectId,
//         name,
//         items,
//         background,
//         bgImage,
//         bgFit,
//         artboard,
//       };

//       localStorage.setItem("em-project", JSON.stringify(current));

//       const all = stored<SavedProject[]>("em-projects", []);
//       const exists = all.some((p) => p.id === projectId);
//       const next = exists
//         ? all.map((p) => (p.id === projectId ? current : p))
//         : [...all, current];

//       localStorage.setItem("em-projects", JSON.stringify(next));
//       setProjects(next);
//     } catch {
//       notify("Browser storage is full. Save a project file to keep your changes.");
//     }
//   }, [items, name, background, bgImage, bgFit, artboard, projectId]);

//   useEffect(() => {
//     function key(e: KeyboardEvent) {
//       if ((e.target as HTMLElement).matches('input,textarea,select,[contenteditable="true"]'))
//         return;
//       const mod = e.ctrlKey || e.metaKey;
//       if (mod && ["a", "c", "v", "x", "z", "y", "g", "s", "d"].includes(e.key.toLowerCase())) {
//         e.preventDefault();
//         switch (e.key.toLowerCase()) {
//           case "a":
//             setSelected(items.map((i) => i.id));
//             break;
//           case "c":
//             duplicate();
//             break;
//           case "x":
//             duplicate(true);
//             break;
//           case "v":
//             paste();
//             break;
//           case "z":
//             e.shiftKey ? redo() : undo();
//             break;
//           case "y":
//             redo();
//             break;
//           case "g":
//             e.shiftKey ? update({ group: undefined }) : group();
//             break;
//           case "s":
//             save();
//             break;
//           case "d":
//             clipboard.current = chosen;
//             paste();
//             break;
//         }
//       } else if (e.key === "Delete" || e.key === "Backspace") {
//         change(items.filter((i) => !selected.includes(i.id)));
//         setSelected([]);
//       } else if (e.key === "Escape") {
//         setSelected([]);
//         setCropMode(false);
//         setModal("");
//       } else if (e.key.startsWith("Arrow")) {
//         e.preventDefault();
//         const d = e.shiftKey ? 10 : 1;
//         change(
//           items.map((i) =>
//             selected.includes(i.id) && !i.locked
//               ? {
//                   ...i,
//                   x: i.x + (e.key === "ArrowRight" ? d : e.key === "ArrowLeft" ? -d : 0),
//                   y: i.y + (e.key === "ArrowDown" ? d : e.key === "ArrowUp" ? -d : 0),
//                 }
//               : i,
//           ),
//         );
//       } else if (e.key === "/" || (mod && e.key === "k")) {
//         e.preventDefault();
//         setModal("shortcuts");
//       } else if (e.key === "t") add("text");
//       else if (e.key === "v") {
//         setTool("Select");
//         setCropMode(false);
//       } else if (e.key === "r") add("rect");
//       else if (e.key === "o") add("circle");
//     }
//     window.addEventListener("keydown", key);
//     return () => window.removeEventListener("keydown", key);
//   });

//   function pointerDown(e: React.PointerEvent, item: Item) {
//     if (item.locked) return;
//     if (tool === "Draw") return;
//     e.stopPropagation();

//     const targetEl = e.target as HTMLElement;
//     const cropHandleAttr = targetEl.dataset.cropHandle as CropHandle | undefined;
//     const resizeHandleAttr = targetEl.dataset.resizeHandle as ResizeHandle | undefined;
//     const isCropAction = cropMode && Boolean(cropHandleAttr);

//     const ids = e.shiftKey
//       ? selected.includes(item.id)
//         ? selected.filter((s) => s !== item.id)
//         : [...selected, item.id]
//       : selected.includes(item.id)
//         ? selected
//         : item.group
//           ? items.filter((i) => i.group === item.group).map((i) => i.id)
//           : [item.id];
//     setSelected(ids);
//     history.current.push(snapshot());
//     future.current = [];
//     drag.current = {
//       x: e.clientX,
//       y: e.clientY,
//       items: structuredClone(items),
//       ids,
//       resizeHandle: !isCropAction
//         ? resizeHandleAttr || (targetEl.classList.contains("handle") ? "se" : undefined)
//         : undefined,
//       resizeTargetId: item.id,
//       cropAction: isCropAction ? cropHandleAttr : undefined,
//       cropItemId: item.id,
//       initialCrop: { ...DEFAULT_CROP, ...(item.crop || {}) },
//     };
//     (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
//   }

//   function pointerMove(e: React.PointerEvent) {
//     if (!drag.current || drag.current.draw) return;
//     const d = drag.current,
//       dx = (e.clientX - d.x) / (zoom / 100),
//       dy = (e.clientY - d.y) / (zoom / 100);

//     if (d.cropAction && d.cropItemId) {
//       const baseItem = d.items.find((it: Item) => it.id === d.cropItemId);
//       if (!baseItem) return;
//       const dxPct = (dx / Math.max(1, baseItem.w)) * 100;
//       const dyPct = (dy / Math.max(1, baseItem.h)) * 100;
//       const ic: CropRect = d.initialCrop;

//       let left = ic.x;
//       let top = ic.y;
//       let right = ic.x + ic.w;
//       let bottom = ic.y + ic.h;
//       const minSpan = 10;

//       if (d.cropAction === "move") {
//         const nextLeft = Math.max(0, Math.min(100 - ic.w, ic.x + dxPct));
//         const nextTop = Math.max(0, Math.min(100 - ic.h, ic.y + dyPct));
//         left = nextLeft;
//         right = nextLeft + ic.w;
//         top = nextTop;
//         bottom = nextTop + ic.h;
//       } else {
//         if (d.cropAction.includes("w")) {
//           left = Math.max(0, Math.min(right - minSpan, ic.x + dxPct));
//         }
//         if (d.cropAction.includes("e")) {
//           right = Math.min(100, Math.max(left + minSpan, ic.x + ic.w + dxPct));
//         }
//         if (d.cropAction.includes("n")) {
//           top = Math.max(0, Math.min(bottom - minSpan, ic.y + dyPct));
//         }
//         if (d.cropAction.includes("s")) {
//           bottom = Math.min(100, Math.max(top + minSpan, ic.y + ic.h + dyPct));
//         }
//       }

//       const nextCrop: CropRect = {
//         x: Math.round(left * 10) / 10,
//         y: Math.round(top * 10) / 10,
//         w: Math.round((right - left) * 10) / 10,
//         h: Math.round((bottom - top) * 10) / 10,
//       };

//       setItems(
//         d.items.map((it: Item) =>
//           it.id === d.cropItemId ? { ...it, crop: nextCrop } : it,
//         ),
//       );
//       return;
//     }

//     if (d.resizeHandle) {
//       const handle: ResizeHandle = d.resizeHandle;
//       const minW = 20;
//       const minH = 12;

//       if (d.ids.length > 1) {
//         const pivot =
//           d.items.find((it: Item) => it.id === d.resizeTargetId) ||
//           d.items.find((it: Item) => d.ids.includes(it.id));
//         if (pivot && pivot.w > 0 && pivot.h > 0) {
//           let pivotNextW = pivot.w;
//           let pivotNextH = pivot.h;
//           if (handle.includes("e")) pivotNextW = Math.max(minW, pivot.w + dx);
//           if (handle.includes("w")) pivotNextW = Math.max(minW, pivot.w - dx);
//           if (handle.includes("s")) pivotNextH = Math.max(minH, pivot.h + dy);
//           if (handle.includes("n")) pivotNextH = Math.max(minH, pivot.h - dy);

//           const scaleX = pivotNextW / pivot.w;
//           const scaleY = pivotNextH / pivot.h;
//           const anchorX = handle.includes("w") ? pivot.x + pivot.w : pivot.x;
//           const anchorY = handle.includes("n") ? pivot.y + pivot.h : pivot.y;

//           setItems(
//             d.items.map((i: Item) => {
//               if (!d.ids.includes(i.id) || i.locked) return i;
//               return {
//                 ...i,
//                 x: Math.round(anchorX + (i.x - anchorX) * scaleX),
//                 y: Math.round(anchorY + (i.y - anchorY) * scaleY),
//                 w: Math.max(minW, Math.round(i.w * scaleX)),
//                 h: Math.max(minH, Math.round(i.h * scaleY)),
//               };
//             }),
//           );
//           return;
//         }
//       }

//       setItems(
//         d.items.map((i: Item) => {
//           if (!d.ids.includes(i.id) || i.locked) return i;
//           let nextX = i.x;
//           let nextY = i.y;
//           let nextW = i.w;
//           let nextH = i.h;

//           if (handle.includes("e")) {
//             nextW = Math.max(minW, Math.round(i.w + dx));
//           }
//           if (handle.includes("s")) {
//             nextH = Math.max(minH, Math.round(i.h + dy));
//           }
//           if (handle.includes("w")) {
//             const proposedW = i.w - dx;
//             if (proposedW >= minW) {
//               nextW = Math.round(proposedW);
//               nextX = Math.round(i.x + dx);
//             } else {
//               nextW = minW;
//               nextX = Math.round(i.x + (i.w - minW));
//             }
//           }
//           if (handle.includes("n")) {
//             const proposedH = i.h - dy;
//             if (proposedH >= minH) {
//               nextH = Math.round(proposedH);
//               nextY = Math.round(i.y + dy);
//             } else {
//               nextH = minH;
//               nextY = Math.round(i.y + (i.h - minH));
//             }
//           }

//           return { ...i, x: nextX, y: nextY, w: nextW, h: nextH };
//         }),
//       );
//       return;
//     }

//     setItems(
//       d.items.map((i: Item) =>
//         d.ids.includes(i.id) && !i.locked
//           ? {
//               ...i,
//               x: Math.round(i.x + dx),
//               y: Math.round(i.y + dy),
//             }
//           : i,
//       ),
//     );
//   }

//   function dimensionControls() {
//     return (
//       <div className="dimension-controls">
//         <label className="setup-label">
//           Size preset
//           <select
//             aria-label="Size preset"
//             value={
//               presets.find((p) => p.width === dimensions.width && p.height === dimensions.height)
//                 ?.name || "Custom"
//             }
//             onChange={(e) => {
//               const p = presets.find((p) => p.name === e.target.value);
//               if (p) {
//                 setDimensions({ width: p.width, height: p.height });
//                 lockedRatio.current = p.width / p.height;
//               }
//             }}
//           >
//             <option value="Custom">Custom size</option>
//             {presets.map((p) => (
//               <option key={p.name}>{p.name}</option>
//             ))}
//           </select>
//         </label>
//         <div className="dimension-fields">
//           {(["width", "height"] as const).map((key) => (
//             <label className="setup-label" key={key}>
//               {key === "width" ? "Width" : "Height"}
//               <span>
//                 <input
//                   aria-label={"Artboard " + key}
//                   type="number"
//                   min="64"
//                   max="8000"
//                   value={dimensions[key] || ""}
//                   onChange={(e) => editDimension(key, +e.target.value)}
//                 />
//                 <small>px</small>
//               </span>
//             </label>
//           ))}
//         </div>
//         <label className="setup-checkbox">
//           <input
//             type="checkbox"
//             checked={lockRatio}
//             onChange={(e) => {
//               lockedRatio.current = dimensions.width / dimensions.height || 1;
//               setLockRatio(e.target.checked);
//             }}
//           />{" "}
//           Keep aspect ratio
//         </label>
//         {!validDimensions() && (
//           <p className="size-error">Enter whole-number dimensions between 64 and 8,000 px.</p>
//         )}
//       </div>
//     );
//   }

//   const iconButton = (icon: string, title: string, action: () => void, cls = "") => (
//     <button title={title} aria-label={title} className={"icon-button " + cls} onClick={action}>
//       <Icon name={icon} />
//     </button>
//   );

//   const library = [
//     { name: "Rectangle", type: "rect", class: "sample-rect", cat: "Shapes" },
//     { name: "Circle", type: "circle", class: "sample-circle", cat: "Shapes" },
//     { name: "Rounded", type: "button", class: "sample-rounded", cat: "Buttons" },
//     { name: "Triangle", type: "triangle", class: "sample-triangle", cat: "Graphics" },
//     { name: "Line", type: "rect", class: "sample-line", cat: "Lines" },
//     { name: "Diamond", type: "diamond", class: "sample-diamond", cat: "Graphics" },
//   ];

//   const filteredAssets = useMemo(() => {
//     const folderItems = items.filter((i) =>
//       activeFolder === "All Assets" ? true : (i.folder || "Brand") === activeFolder,
//     );
//     if (!search.trim()) return folderItems;
//     return folderItems.filter((i) =>
//       `${i.text || ""} ${i.type} ${i.assetName || ""} ${i.folder || ""}`
//         .toLowerCase()
//         .includes(search.toLowerCase()),
//     );
//   }, [items, activeFolder, search]);

//   const activeCrop: CropRect = { ...DEFAULT_CROP, ...(active?.crop || {}) };
//   const cropPxWidth = active ? Math.round((activeCrop.w / 100) * active.w) : 0;
//   const cropPxHeight = active ? Math.round((activeCrop.h / 100) * active.h) : 0;
//   const cropPxX = active ? Math.round((activeCrop.x / 100) * active.w) : 0;
//   const cropPxY = active ? Math.round((activeCrop.y / 100) * active.h) : 0;

//   const cropHandles: Array<{ handle: CropHandle; style: React.CSSProperties; cursor: string }> = [
//     { handle: "nw", style: { left: -5, top: -5 }, cursor: "nwse-resize" },
//     { handle: "n", style: { left: "50%", top: -5, transform: "translateX(-50%)" }, cursor: "ns-resize" },
//     { handle: "ne", style: { right: -5, top: -5 }, cursor: "nesw-resize" },
//     { handle: "e", style: { right: -5, top: "50%", transform: "translateY(-50%)" }, cursor: "ew-resize" },
//     { handle: "se", style: { right: -5, bottom: -5 }, cursor: "nwse-resize" },
//     { handle: "s", style: { left: "50%", bottom: -5, transform: "translateX(-50%)" }, cursor: "ns-resize" },
//     { handle: "sw", style: { left: -5, bottom: -5 }, cursor: "nesw-resize" },
//     { handle: "w", style: { left: -5, top: "50%", transform: "translateY(-50%)" }, cursor: "ew-resize" },
//   ];

//   const allSideResizeHandles: Array<{
//     handle: ResizeHandle;
//     style: React.CSSProperties;
//     cursor: string;
//   }> = [
//     { handle: "nw", style: { left: -5, top: -5 }, cursor: "nwse-resize" },
//     { handle: "n", style: { left: "50%", top: -5, transform: "translateX(-50%)" }, cursor: "ns-resize" },
//     { handle: "ne", style: { right: -5, top: -5 }, cursor: "nesw-resize" },
//     { handle: "e", style: { right: -5, top: "50%", transform: "translateY(-50%)" }, cursor: "ew-resize" },
//     { handle: "se", style: { right: -5, bottom: -5 }, cursor: "nwse-resize" },
//     { handle: "s", style: { left: "50%", bottom: -5, transform: "translateX(-50%)" }, cursor: "ns-resize" },
//     { handle: "sw", style: { left: -5, bottom: -5 }, cursor: "nesw-resize" },
//     { handle: "w", style: { left: -5, top: "50%", transform: "translateY(-50%)" }, cursor: "ew-resize" },
//   ];

//   const bulkLineCount = useMemo(
//     () =>
//       bulk
//         .split("\n")
//         .map((l) => l.trim())
//         .filter(Boolean).length,
//     [bulk],
//   );

//   return (
//     <div
//       className={"studio " + (dark ? "dark" : "")}
//       onDragOver={(e) => {
//         if (e.dataTransfer?.types?.includes("Files")) {
//           e.preventDefault();
//           setIsFileDropping(true);
//         }
//       }}
//       onDragLeave={(e) => {
//         if (e.currentTarget === e.target) setIsFileDropping(false);
//       }}
//       onDrop={(e) => {
//         if (e.dataTransfer?.files?.length) {
//           e.preventDefault();
//           setIsFileDropping(false);
//           const rect = canvas.current?.getBoundingClientRect();
//           const dropX = rect ? (e.clientX - rect.left) / (zoom / 100) : undefined;
//           const dropY = rect ? (e.clientY - rect.top) / (zoom / 100) : undefined;
//           handleDroppedFiles(e.dataTransfer.files, dropX, dropY);
//         }
//       }}
//     >
//       <header className="topbar">
//         <a className="brand" href="#" onClick={(e) => e.preventDefault()}>
//           <span className="brand-mark">
//             e<span>m</span>
//             <i />
//           </span>
//           <span>
//             EM<span className="brand-light">_Test_Zig_GUI</span>
//             <small>DESIGN WORKSPACE</small>
//           </span>
//         </a>
//         <div className="header-divider" />
//         <button className="file-menu" onClick={() => setModal("file")}>
//           File <Icon name="down" size={13} />
//         </button>
//         <button
//           className="new-project-top"
//           onClick={() => openNewProject()}
//           title="Create new project"
//         >
//           <Icon name="plus" size={15} />
//           <span>New project</span>
//         </button>
//         <div className="document-name">
//           <input aria-label="Project name" value={name} onChange={(e) => setName(e.target.value)} />
//           <span className="saved">
//             <Icon name="check" size={12} /> All changes saved
//           </span>
//         </div>
//         <div className="top-actions">
//           {iconButton("undo", "Undo · Ctrl Z", undo)}
//           {iconButton("redo", "Redo · Ctrl Shift Z", redo)}
//           <span className="header-divider" />
//           {iconButton(dark ? "sun" : "moon", "Toggle color theme", () => setDark(!dark))}
//           <span className="avatar">c&s</span>
//           <button className="share-button" onClick={() => setModal("share")}>
//             Share
//           </button>
//           <button className="primary" onClick={() => setModal("export")}>
//             <Icon name="download" size={15} /> Export <Icon name="down" size={12} />
//           </button>
//         </div>
//       </header>

//       <div className="workspace">
//         <nav className="rail">
//           {[
//             ["grid", "Templates"],
//             ["shape", "Elements"],
//             ["text", "Text"],
//             ["image", "Media"],
//             ["upload", "Uploads"],
//             ["folder", "Projects"],
//             ["pen", "Draw"],
//             ["chart", "Charts"],
//           ].map(([icon, label]) => (
//             <button
//               key={label}
//               onClick={() => {
//                 setTab(label);
//                 setSearch("");
//                 if (label === "Draw") {
//                   setTool("Draw");
//                   setCropMode(false);
//                 }
//               }}
//               className={tab === label ? "active" : ""}
//             >
//               <Icon name={icon} size={21} />
//               <span>{label}</span>
//             </button>
//           ))}
//           <div className="rail-bottom">
//             {iconButton("help", "Keyboard shortcuts", () => setModal("shortcuts"))}
//             <span>Help</span>
//           </div>
//         </nav>

//         <aside className="library">
//           <div className="panel-title">
//             <h2>{tab}</h2>
//             {iconButton("more", "Library options", () => setModal("library"))}
//           </div>
//           <label className="search">
//             <Icon name="search" size={16} />
//             <input
//               placeholder={"Search " + tab.toLowerCase()}
//               value={search}
//               onChange={(e) => setSearch(e.target.value)}
//             />
//             <kbd>⌘ K</kbd>
//           </label>

//           {tab === "Elements" ? (
//             <>
//               <div className="category-tabs">
//                 {["All", "Shapes", "Graphics", "Lines", "Buttons", "Mockups"].map((c) => (
//                   <button
//                     onClick={() => setCategory(c)}
//                     className={category === c ? "current" : ""}
//                     key={c}
//                   >
//                     {c}
//                   </button>
//                 ))}
//               </div>

//               <div className="section-heading">
//                 <h3>Recently used</h3>
//                 <span>↗</span>
//               </div>
//               <div className="recent-shapes">
//                 <button title="Circle" onClick={() => add("circle")}>
//                   <span className="sample-circle" />
//                 </button>
//                 <button title="Rectangle" onClick={() => add("rect")}>
//                   <span className="sample-rect" />
//                 </button>
//                 <button title="Text" onClick={() => add("text")}>
//                   Aa
//                 </button>
//                 <button
//                   title="Forward arrow"
//                   onClick={() => add("text", { text: "⟶", size: 28, w: 80, h: 40 })}
//                 >
//                   ⟶
//                 </button>
//               </div>

//               {(category === "All" || category === "Buttons") && (
//                 <>
//                   <div className="section-heading">
//                     <h3>Smart buttons</h3>
//                     <span className="subtle">Styles</span>
//                   </div>
//                   <div className="shapes-grid">
//                     <button onClick={() => addAdvancedButton("solid", "Primary CTA")}>
//                       <small>Solid CTA</small>
//                     </button>
//                     <button onClick={() => addAdvancedButton("outline", "Outline Action")}>
//                       <small>Outline</small>
//                     </button>
//                     <button onClick={() => addAdvancedButton("pill", "Pill Button")}>
//                       <small>Pill</small>
//                     </button>
//                     <button onClick={() => addAdvancedButton("ghost", "Ghost Link")}>
//                       <small>Ghost</small>
//                     </button>
//                     <button
//                       onClick={() =>
//                         addAdvancedButton("badge", "Active Relay", {
//                           buttonSubtext: "99.8% OK",
//                         })
//                       }
//                     >
//                       <small>Badge + Sub</small>
//                     </button>
//                   </div>
//                 </>
//               )}

//               {(category === "All" || category === "Mockups") && (
//                 <>
//                   <div className="section-heading">
//                     <h3>Smart mockups</h3>
//                     <span className="subtle">Frames</span>
//                   </div>
//                   <div className="shapes-grid">
//                     <button onClick={() => addSmartMockup("laptop")}>
//                       <small>Laptop UI</small>
//                     </button>
//                     <button onClick={() => addSmartMockup("phone")}>
//                       <small>Mobile Frame</small>
//                     </button>
//                     <button onClick={() => addSmartMockup("badge")}>
//                       <small>ID / Rig Card</small>
//                     </button>
//                     <button onClick={() => addSmartMockup("panel")}>
//                       <small>Control Panel</small>
//                     </button>
//                   </div>
//                 </>
//               )}

//               <div className="section-heading">
//                 <h3>Shapes & lines</h3>
//                 <span className="subtle">View all</span>
//               </div>
//               <div className="shapes-grid">
//                 {library
//                   .filter(
//                     (s) =>
//                       s.name.toLowerCase().includes(search.toLowerCase()) &&
//                       (category === "All" ||
//                         category === "Buttons" ||
//                         category === "Mockups" ||
//                         s.cat === category ||
//                         (category === "Lines" && s.name === "Line")),
//                   )
//                   .map((s) => (
//                     <button
//                       draggable
//                       onDragStart={(e) => e.dataTransfer.setData("shape", s.type)}
//                       key={s.name}
//                       onClick={() => add(s.type, s.name === "Line" ? { h: 2, w: 200 } : {})}
//                     >
//                       <span className={s.class} />
//                       <small>{s.name}</small>
//                     </button>
//                   ))}
//               </div>

//               <div className="section-heading">
//                 <h3>Curated collections</h3>
//                 <span className="subtle">View all</span>
//               </div>
//               <button
//                 className="collection organic"
//                 onClick={() => {
//                   const z = nextZIndex;
//                   change([
//                     ...items,
//                     {
//                       id: uid(),
//                       type: "circle",
//                       x: 200,
//                       y: 140,
//                       w: 220,
//                       h: 220,
//                       zIndex: z,
//                       fill: "#2e7d5b",
//                       folder: "Brand",
//                     },
//                     {
//                       id: uid(),
//                       type: "circle",
//                       x: 310,
//                       y: 250,
//                       w: 110,
//                       h: 110,
//                       zIndex: z + 1,
//                       fill: "#86efac",
//                       folder: "Brand",
//                     },
//                   ]);
//                 }}
//               >
//                 <div className="organic-art">
//                   <i />
//                   <i />
//                   <i />
//                 </div>
//                 <strong>Organic essentials</strong>
//                 <span>
//                   Forms that flow naturally <span>↗</span>
//                 </span>
//               </button>
//               <button
//                 className="collection geometry"
//                 onClick={() => {
//                   const z = nextZIndex;
//                   change([
//                     ...items,
//                     {
//                       id: uid(),
//                       type: "diamond",
//                       x: 200,
//                       y: 140,
//                       w: 180,
//                       h: 180,
//                       zIndex: z,
//                       fill: "#459b6d",
//                       folder: "Brand",
//                     },
//                     {
//                       id: uid(),
//                       type: "circle",
//                       x: 310,
//                       y: 250,
//                       w: 110,
//                       h: 110,
//                       zIndex: z + 1,
//                       fill: "#14532d",
//                       folder: "Brand",
//                     },
//                   ]);
//                 }}
//               >
//                 <div className="geo-art">
//                   <i />
//                   <i />
//                   <i />
//                 </div>
//                 <strong>Modern geometry</strong>
//                 <span>
//                   Make a bold statement <span>↗</span>
//                 </span>
//               </button>
//               <div className="tip">
//                 <span className="tip-star">✧</span>
//                 <div>
//                   <strong>A little shortcut, a lot of flow.</strong>
//                   <p>
//                     Press <kbd>/</kbd> to explore all commands.
//                   </p>
//                 </div>
//               </div>
//             </>
//           ) : tab === "Text" ? (
//             <>
//               <h3 className="section-heading">Make your words stand out</h3>
//               <button className="wide-button" onClick={() => add("text")}>
//                 + Add a text box
//               </button>
//               <button className="wide-button" onClick={() => setModal("bulk")}>
//                 ⚡ Bulk create ({bulkLineCount} lines)
//               </button>
//               {[
//                 ["Add a heading", 42],
//                 ["Add a subheading", 26],
//                 ["Add body text", 16],
//               ].map(([t, s]) => (
//                 <button
//                   className="text-preset"
//                   style={{ fontSize: Number(s) * 0.65 }}
//                   key={t}
//                   onClick={() => add("text", { text: String(t), size: Number(s) })}
//                 >
//                   {t}
//                 </button>
//               ))}
//               <h3 className="section-heading">Font styles ({fonts.length})</h3>
//               {fonts
//                 .filter((f) => f.toLowerCase().includes(search.toLowerCase()))
//                 .map((f) => (
//                   <button
//                     className="font-sample"
//                     style={{ fontFamily: f }}
//                     onClick={() =>
//                       selected.length
//                         ? update({ font: f })
//                         : add("text", { font: f, text: f })
//                     }
//                     key={f}
//                   >
//                     {f}
//                     <span>Aa</span>
//                   </button>
//                 ))}
//             </>
//           ) : tab === "Projects" ? (
//             <>
//               <h3 className="section-heading">Your workspace</h3>
//               <button className="wide-button new-project-button" onClick={() => openNewProject()}>
//                 <Icon name="plus" size={16} /> Create new project
//               </button>

//               {projects.map((project) => {
//                 const displayName = project.id === projectId ? name : project.name;
//                 const isCurrent = project.id === projectId;

//                 return (
//                   <div
//                     key={project.id}
//                     className={"saved-project-row" + (isCurrent ? " is-current" : "")}
//                   >
//                     <button
//                       type="button"
//                       className="saved-project"
//                       onClick={() =>
//                         openProject({ ...project, artboard: validBoard(project.artboard) })
//                       }
//                     >
//                       <span className="project-swatch" style={{ background: project.background }}>
//                         <Icon name="layers" size={18} />
//                       </span>
//                       <span className="project-meta">
//                         <strong>{displayName}</strong>
//                         <small>
//                           {project.artboard?.width || 800} × {project.artboard?.height || 580} px ·{" "}
//                           {isCurrent ? "Editing" : "Saved locally"}
//                         </small>
//                       </span>
//                     </button>

//                     <button
//                       type="button"
//                       className="saved-project-delete"
//                       title={`Delete ${displayName}`}
//                       aria-label={`Delete ${displayName}`}
//                       onClick={(e) => {
//                         e.stopPropagation();
//                         deleteProject(project.id);
//                       }}
//                     >
//                       <Icon name="trash" size={16} />
//                     </button>
//                   </div>
//                 );
//               })}

//               <button className="wide-button" onClick={() => openFile.current?.click()}>
//                 <Icon name="folder" /> Open project file
//               </button>
//               <button className="wide-button" onClick={save}>
//                 <Icon name="download" /> Save to computer
//               </button>
//               <button className="wide-button" onClick={() => openNewProject()}>
//                 + New project
//               </button>
//             </>
//           ) : tab === "Uploads" || tab === "Media" ? (
//             <>
//               <div
//                 className="upload-zone"
//                 onDragOver={(e) => {
//                   if (e.dataTransfer?.types?.includes("Files")) e.preventDefault();
//                 }}
//                 onDrop={(e) => {
//                   if (e.dataTransfer?.files?.length) {
//                     e.preventDefault();
//                     handleDroppedFiles(e.dataTransfer.files);
//                   }
//                 }}
//               >
//                 <Icon name="upload" size={30} />
//                 <h3>Your assets, all in one place</h3>
//                 <p>
//                   Drag & drop images onto canvas or upload below.
//                   <br />
//                   PNG, JPG, SVG or WebP
//                 </p>
//                 <button className="primary" onClick={() => upload.current?.click()}>
//                   Upload media
//                 </button>
//               </div>

//               {bgImage && (
//                 <>
//                   <h3 className="section-heading">Background image fit</h3>
//                   <div className="category-tabs">
//                     {(["cover", "contain", "stretch", "tile"] as const).map((fit) => (
//                       <button
//                         key={fit}
//                         className={bgFit === fit ? "current" : ""}
//                         onClick={() => setCanvasBackgroundImage(bgImage, fit)}
//                       >
//                         {fit.toUpperCase()}
//                       </button>
//                     ))}
//                   </div>
//                   <button
//                     className="wide-button"
//                     onClick={() => {
//                       history.current.push(snapshot());
//                       future.current = [];
//                       setBgImage(undefined);
//                       notify("Background image removed");
//                     }}
//                   >
//                     <Icon name="trash" /> Clear background image
//                   </button>
//                 </>
//               )}

//               <h3 className="section-heading">Asset folders</h3>
//               <div className="category-tabs">
//                 {folders.map((fo) => (
//                   <button
//                     key={fo}
//                     onClick={() => setActiveFolder(fo)}
//                     className={activeFolder === fo ? "current" : ""}
//                   >
//                     {fo}
//                   </button>
//                 ))}
//               </div>
//               <div className="font-controls">
//                 <input
//                   placeholder="New folder name"
//                   value={newFolderName}
//                   onChange={(e) => setNewFolderName(e.target.value)}
//                 />
//                 <button
//                   className="tiny-button"
//                   onClick={() => {
//                     const trimmed = newFolderName.trim();
//                     if (!trimmed || folders.includes(trimmed)) return;
//                     setFolders([...folders, trimmed]);
//                     setActiveFolder(trimmed);
//                     setNewFolderName("");
//                     notify(`Folder "${trimmed}" created`);
//                   }}
//                 >
//                   + Folder
//                 </button>
//               </div>

//               {mediaAssets
//                 .filter((a) =>
//                   activeFolder === "All Assets" ? true : a.folder === activeFolder,
//                 )
//                 .filter((a) => !search.trim() || a.name.toLowerCase().includes(search.toLowerCase()))
//                 .map((a) => (
//                   <div key={a.id} className="saved-project-row">
//                     <button
//                       type="button"
//                       className="saved-project"
//                       onClick={() => placeImageAsElement(a.src, a.name, a.folder)}
//                     >
//                       <img className="asset-thumb" src={a.src} alt={a.name} />
//                       <span className="project-meta">
//                         <strong>{a.name}</strong>
//                         <small>{a.folder}</small>
//                       </span>
//                     </button>
//                     <button
//                       type="button"
//                       className="saved-project-delete"
//                       title="Set as background"
//                       aria-label={`Set ${a.name} as background`}
//                       onClick={(e) => {
//                         e.stopPropagation();
//                         setCanvasBackgroundImage(a.src, bgFit);
//                       }}
//                     >
//                       <Icon name="image" size={15} />
//                     </button>
//                     <button
//                       type="button"
//                       className="saved-project-delete"
//                       aria-label={`Remove ${a.name}`}
//                       onClick={() => setMediaAssets((prev) => prev.filter((x) => x.id !== a.id))}
//                     >
//                       <Icon name="trash" size={15} />
//                     </button>
//                   </div>
//                 ))}

//               {items
//                 .filter((i) => i.type === "image")
//                 .map((i) => (
//                   <img
//                     key={i.id}
//                     className="asset-thumb"
//                     src={i.fill}
//                     alt={i.assetName || "Canvas asset"}
//                     onClick={() =>
//                       placeImageAsElement(i.fill, i.assetName || "Canvas image", i.folder || "Brand")
//                     }
//                   />
//                 ))}

//               {filteredAssets.length > 0 && activeFolder !== "All Assets" && (
//                 <div className="section-heading">
//                   <h3>
//                     Items in {activeFolder} ({filteredAssets.length})
//                   </h3>
//                 </div>
//               )}
//             </>
//           ) : tab === "Templates" ? (
//             <>
//               <h3 className="section-heading">Templates Library</h3>
//               <button className="blank-template" onClick={() => openNewProject("blank")}>
//                 <Icon name="plus" size={25} />
//                 <strong>Blank project</strong>
//                 <small>Start from scratch</small>
//               </button>
//               {templates
//                 .filter(
//                   (t) =>
//                     t.id !== "blank" &&
//                     `${t.name} ${t.description}`.toLowerCase().includes(search.toLowerCase()),
//                 )
//                 .map((t) => (
//                   <button
//                     className={"template-card template-" + t.id}
//                     key={t.id}
//                     style={{
//                       background: `linear-gradient(135deg, ${t.background} 0%, #2e7d5b 100%)`,
//                       color: "#ffffff",
//                     }}
//                     onClick={() => {
//                       const next = t.buildItems(artboard.width, artboard.height);
//                       change(next);
//                       setBackground(t.background);
//                       setBgImage(undefined);
//                       setName(t.name);
//                       setSelected([]);
//                       notify(`Applied "${t.name}" template`);
//                     }}
//                   >
//                     <span>
//                       {t.name}
//                       <br />
//                       <small style={{ opacity: 0.85, fontSize: 11 }}>{t.description}</small>
//                     </span>
//                     <small>USE TEMPLATE</small>
//                   </button>
//                 ))}
//             </>
//           ) : tab === "Charts" ? (
//             <>
//               <h3 className="section-heading">Turn data into a story</h3>
//               {["Bar chart", "Line graph", "Pie chart", "Table"].map((t, n) => (
//                 <button
//                   className="chart-option"
//                   key={t}
//                   onClick={() => {
//                     const baseZ = nextZIndex;
//                     if (n === 3) {
//                       const tableGroupId = "table-" + uid();
//                       const cells: Item[] = [];
//                       for (let r = 0; r < 4; r++)
//                         for (let c = 0; c < 3; c++)
//                           cells.push({
//                             id: uid(),
//                             type: "button",
//                             x: 80 + c * 160,
//                             y: 100 + r * 45,
//                             w: 155,
//                             h: 40,
//                             zIndex: baseZ,
//                             fill: r === 0 ? DEFAULT_GREEN : "#eaf6ee",
//                             text:
//                               r === 0
//                                 ? ["Metric", "2024", "2025"][c]
//                                 : ["Revenue", "Growth", "Projects"][r - 1],
//                             color: r === 0 ? "#ffffff" : "#1b4332",
//                             size: 14,
//                             group: tableGroupId,
//                           });
//                       change([...items, ...cells]);
//                       setSelected(cells.map((i) => i.id));
//                     } else if (n === 2) add("pie", { fill: DEFAULT_GREEN, w: 220, h: 220 });
//                     else if (n === 1) add("graph", { fill: "transparent", w: 360, h: 220 });
//                     else {
//                       const chartGroupId = "barchart-" + uid();
//                       const barPalette = ["#2e7d5b", "#459b6d", "#78c27b", "#203c37", "#14532d"];
//                       const bars = [100, 180, 135, 240, 200].map((h, k) => ({
//                         id: uid(),
//                         type: "rect",
//                         x: 120 + k * 65,
//                         y: 400 - h,
//                         w: 44,
//                         h,
//                         zIndex: baseZ + k,
//                         fill: barPalette[k % barPalette.length],
//                         group: chartGroupId,
//                       }));
//                       change([...items, ...bars]);
//                       setSelected(bars.map((b) => b.id));
//                       notify("Bar chart grouped — drag any bar to move the complete chart");
//                     }
//                   }}
//                 >
//                   <Icon name="chart" size={24} />
//                   {t}
//                   <span>+</span>
//                 </button>
//               ))}
//             </>
//           ) : (
//             <>
//               <h3 className="section-heading">Make your mark</h3>
//               <p className="draw-description">
//                 Click and drag on the artboard to draw smooth strokes. Pick a color and brush size.
//               </p>
//               <div className="swatches">
//                 {colors.map((c) => (
//                   <button
//                     key={c}
//                     style={{
//                       background: c,
//                       outline: brushColor === c ? "2px solid currentColor" : "none",
//                     }}
//                     onClick={() => {
//                       setTool("Draw");
//                       setBrushColor(c);
//                       clipboard.current = [{ fill: c } as Item];
//                     }}
//                   />
//                 ))}
//               </div>
//               <label className="effect-slider">
//                 <span>
//                   Brush size
//                   <b>{brushSize} px</b>
//                 </span>
//                 <input
//                   type="range"
//                   min="2"
//                   max="36"
//                   value={brushSize}
//                   onChange={(e) => setBrushSize(+e.target.value)}
//                 />
//               </label>
//               <button
//                 className={"wide-button " + (tool === "Draw" ? "selected-tool" : "")}
//                 onClick={() => setTool("Draw")}
//               >
//                 <Icon name="pen" /> Freehand pen
//               </button>
//               <button
//                 className="wide-button"
//                 onClick={() => {
//                   const filtered = items.filter((i) => i.type !== "stroke");
//                   change(filtered);
//                   notify("Cleared drawn strokes");
//                 }}
//               >
//                 <Icon name="trash" /> Clear all strokes
//               </button>
//               <button className="wide-button" onClick={() => setTool("Select")}>
//                 <Icon name="arrow" /> Back to selection
//               </button>
//             </>
//           )}

//           <div className="library-footer">
//             <span className="cs-logo">
//               C<span>&</span>S
//             </span>
//             <div>
//               Built for your next big idea.<small>A C&S Electric workspace</small>
//             </div>
//           </div>
//         </aside>

//         <main className="editor">
//           <div className="canvas-toolbar">
//             <div className="toolbar-left">
//               <button
//                 onClick={() => setTool(tool === "Select" ? "Draw" : "Select")}
//                 className="tool-select"
//               >
//                 <Icon name={tool === "Select" ? "arrow" : "pen"} size={16} />
//                 <span>{tool}</span>
//                 <Icon name="down" size={12} />
//               </button>
//               <span className="separator" />
//               <button
//                 onClick={() => {
//                   setDimensions({ ...artboard });
//                   setLockRatio(false);
//                   setModal("resize");
//                 }}
//               >
//                 Resize <Icon name="down" size={12} />
//               </button>
//               <button onClick={() => setShowGrid(!showGrid)} className={showGrid ? "on" : ""}>
//                 <Icon name="grid" size={15} /> Grid
//               </button>
//               <button onClick={() => setShowGuides(!showGuides)} className={showGuides ? "on" : ""}>
//                 Guides
//               </button>
//               <button onClick={() => setModal("laydrop")} title="Auto-arrange elements with LayDrop">
//                 LayDrop
//               </button>
//               {active && (
//                 <button
//                   onClick={() => setCropMode(!cropMode)}
//                   className={cropMode ? "on" : ""}
//                 >
//                   {cropMode ? "Done Crop" : "Crop"}
//                 </button>
//               )}
//             </div>
//             <div className="toolbar-right">
//               <span className="size-label">
//                 {artboard.width} × {artboard.height} px
//               </span>
//               {iconButton("more", "Artboard options", () => setModal("canvas"))}
//             </div>
//           </div>

//           <div className="canvas-workspace">
//             <div className="ruler horizontal">
//               {Array.from({ length: 16 }, (_, i) => (
//                 <span key={i}>{i * 100}</span>
//               ))}
//             </div>
//             <div className="ruler vertical">
//               {Array.from({ length: 10 }, (_, i) => (
//                 <span key={i}>{i * 100}</span>
//               ))}
//             </div>
//             <div className="artboard-area">
//               <div className="page-label">
//                 <span>
//                   Page 1 <span>—</span> {name}
//                 </span>
//                 <Icon name="more" size={17} />
//               </div>
//               <div
//                 className="canvas-wrapper"
//                 style={{
//                   width: (artboard.width * zoom) / 100,
//                   height: (artboard.height * zoom) / 100,
//                 }}
//               >
//                 <div
//                   ref={canvas}
//                   className={"artboard " + (showGrid ? "grid-on" : "")}
//                   style={{
//                     width: artboard.width,
//                     height: artboard.height,
//                     transform: `scale(${zoom / 100})`,
//                     backgroundColor: background,
//                     ...getBackgroundImageStyle(bgImage, bgFit),
//                     position: "relative",
//                     outline: isFileDropping ? "3px dashed #459b6d" : undefined,
//                   }}
//                   onDragOver={(e) => {
//                     e.preventDefault();
//                     if (e.dataTransfer?.types?.includes("Files")) setIsFileDropping(true);
//                   }}
//                   onDrop={(e) => {
//                     e.preventDefault();
//                     setIsFileDropping(false);
//                     const r = e.currentTarget.getBoundingClientRect();
//                     const dropX = (e.clientX - r.left) / (zoom / 100);
//                     const dropY = (e.clientY - r.top) / (zoom / 100);
//                     if (e.dataTransfer?.files?.length) {
//                       handleDroppedFiles(e.dataTransfer.files, dropX, dropY);
//                       return;
//                     }
//                     const type = e.dataTransfer.getData("shape");
//                     if (type) {
//                       add(type, { x: dropX, y: dropY });
//                     }
//                   }}
//                   onPointerDown={(e) => {
//                     if (e.button !== 0) return;
//                     setCropMode(false);
//                     const r = e.currentTarget.getBoundingClientRect();
//                     const x = Math.round((e.clientX - r.left) / (zoom / 100));
//                     const y = Math.round((e.clientY - r.top) / (zoom / 100));

//                     if (tool === "Draw") {
//                       setSelected([]);
//                       const id = uid();
//                       const activeBrushColor = clipboard.current[0]?.fill || brushColor;
//                       const strokeItem: Item = {
//                         id,
//                         type: "stroke",
//                         x,
//                         y,
//                         w: Math.max(brushSize * 2, 12),
//                         h: Math.max(brushSize * 2, 12),
//                         zIndex: nextZIndex,
//                         fill: activeBrushColor,
//                         size: brushSize,
//                         points: [{ x: 0, y: 0 }],
//                         folder: "Brand",
//                       };
//                       change([...items, strokeItem]);
//                       drag.current = {
//                         draw: true,
//                         strokeId: id,
//                         originX: x,
//                         originY: y,
//                       };
//                       e.currentTarget.setPointerCapture(e.pointerId);
//                       return;
//                     }

//                     // Start mouse marquee drag-select on empty canvas
//                     if (!e.shiftKey) setSelected([]);
//                     drag.current = {
//                       marquee: true,
//                       startX: x,
//                       startY: y,
//                       shift: e.shiftKey,
//                       baseSelected: e.shiftKey ? [...selected] : [],
//                     };
//                     setMarquee({ x, y, w: 0, h: 0 });
//                     e.currentTarget.setPointerCapture(e.pointerId);
//                   }}
//                   onPointerMove={(e) => {
//                     if (drag.current?.marquee) {
//                       const r = e.currentTarget.getBoundingClientRect();
//                       const curX = Math.round((e.clientX - r.left) / (zoom / 100));
//                       const curY = Math.round((e.clientY - r.top) / (zoom / 100));
//                       const { startX, startY, shift, baseSelected } = drag.current;
//                       const boxX = Math.min(startX, curX);
//                       const boxY = Math.min(startY, curY);
//                       const boxW = Math.abs(curX - startX);
//                       const boxH = Math.abs(curY - startY);
//                       setMarquee({ x: boxX, y: boxY, w: boxW, h: boxH });

//                       const hits = items
//                         .filter((it) => !it.hidden && !it.locked)
//                         .filter((it) => {
//                           const ix2 = it.x + it.w;
//                           const iy2 = it.y + it.h;
//                           const mx2 = boxX + boxW;
//                           const my2 = boxY + boxH;
//                           return it.x < mx2 && ix2 > boxX && it.y < my2 && iy2 > boxY;
//                         })
//                         .map((it) => it.id);

//                       setSelected(shift ? Array.from(new Set([...baseSelected, ...hits])) : hits);
//                       return;
//                     }

//                     if (drag.current?.draw && drag.current.strokeId) {
//                       const r = e.currentTarget.getBoundingClientRect();
//                       const px = Math.round((e.clientX - r.left) / (zoom / 100));
//                       const py = Math.round((e.clientY - r.top) / (zoom / 100));
//                       const { strokeId, originX, originY } = drag.current;
//                       setItems((prev) =>
//                         prev.map((it) => {
//                           if (it.id !== strokeId) return it;
//                           const nextPts = [...(it.points || []), { x: px - originX, y: py - originY }];
//                           const xs = nextPts.map((p) => p.x);
//                           const ys = nextPts.map((p) => p.y);
//                           const minX = Math.min(0, ...xs);
//                           const minY = Math.min(0, ...ys);
//                           const maxX = Math.max(it.size || 6, ...xs);
//                           const maxY = Math.max(it.size || 6, ...ys);
//                           return {
//                             ...it,
//                             w: Math.max(it.size || 6, maxX - minX + (it.size || 6)),
//                             h: Math.max(it.size || 6, maxY - minY + (it.size || 6)),
//                             points: nextPts,
//                           };
//                         }),
//                       );
//                     }
//                   }}
//                   onPointerUp={() => {
//                     if (drag.current?.marquee) {
//                       setMarquee(null);
//                     }
//                     drag.current = null;
//                   }}
//                 >
//                   {marquee && (marquee.w > 2 || marquee.h > 2) && (
//                     <div
//                       style={{
//                         position: "absolute",
//                         left: marquee.x,
//                         top: marquee.y,
//                         width: marquee.w,
//                         height: marquee.h,
//                         border: "1.5px dashed #459b6d",
//                         background: "rgba(69, 155, 109, 0.16)",
//                         zIndex: 9999,
//                         pointerEvents: "none",
//                       }}
//                     />
//                   )}

//                   {isFileDropping && (
//                     <div
//                       style={{
//                         position: "absolute",
//                         inset: 12,
//                         border: "2px dashed #459b6d",
//                         borderRadius: 12,
//                         background: "rgba(46, 125, 91, 0.14)",
//                         color: "#ffffff",
//                         display: "flex",
//                         alignItems: "center",
//                         justifyContent: "center",
//                         fontSize: 16,
//                         fontWeight: 600,
//                         zIndex: 50,
//                         pointerEvents: "none",
//                       }}
//                     >
//                       Drop image to place or set as background
//                     </div>
//                   )}

//                   {showGuides && (
//                     <>
//                       <div
//                         style={{
//                           position: "absolute",
//                           left: "50%",
//                           top: 0,
//                           bottom: 0,
//                           width: 1,
//                           background: "rgba(134, 239, 172, 0.28)",
//                           pointerEvents: "none",
//                         }}
//                       />
//                       <div
//                         style={{
//                           position: "absolute",
//                           top: "50%",
//                           left: 0,
//                           right: 0,
//                           height: 1,
//                           background: "rgba(134, 239, 172, 0.28)",
//                           pointerEvents: "none",
//                         }}
//                       />
//                     </>
//                   )}

//                   {[...items]
//                     .filter((i) => !i.hidden)
//                     .sort((a, b) => (a.zIndex ?? 1) - (b.zIndex ?? 1))
//                     .map((i) => {
//                       const isButton = i.type === "button";
//                       const isMockup = i.type === "mockup";
//                       const isStroke = i.type === "stroke";
//                       const isSelected = selected.includes(i.id);
//                       const isCroppingThis = isSelected && cropMode;
//                       const isHovered = hoveredButtonId === i.id && !i.disabledState;
//                       const variant = i.buttonVariant || "solid";
//                       const cRect: CropRect = { ...DEFAULT_CROP, ...(i.crop || {}) };

//                       const computedRadius =
//                         i.type === "circle"
//                           ? "50%"
//                           : isButton
//                             ? i.buttonRadius ?? (variant === "pill" ? 999 : 8)
//                             : isMockup
//                               ? i.buttonRadius ?? 12
//                               : i.type === "text" && i.textBg
//                                 ? 4
//                                 : 0;

//                       const computedBg =
//                         i.type === "text"
//                           ? i.textBg || "transparent"
//                           : i.type === "image" || isStroke
//                             ? "transparent"
//                             : isButton && isHovered && i.hoverFill
//                               ? i.hoverFill
//                               : isButton && (variant === "outline" || variant === "ghost")
//                                 ? "transparent"
//                                 : i.fill;

//                       const computedFg =
//                         isButton && isHovered && i.hoverColor ? i.hoverColor : i.color;

//                       const computedBorder = isButton
//                         ? `${i.borderWidth ?? (variant === "ghost" ? 0 : 1.5)}px solid ${
//                             i.borderColor || i.color || i.fill || DEFAULT_GREEN
//                           }`
//                         : isMockup
//                           ? `2px solid ${i.borderColor || "rgba(134, 239, 172, 0.35)"}`
//                           : undefined;

//                       const clipVal = getCropClipPath(i, isCroppingThis);

//                       return (
//                         <div
//                           key={i.id}
//                           className={
//                             "canvas-item " +
//                             (isSelected ? "is-selected" : "") +
//                             " item-" +
//                             i.type
//                           }
//                           style={{
//                             left: i.x,
//                             top: i.y,
//                             width: i.w,
//                             height: i.h,
//                             minWidth: i.type === "text" ? i.w : undefined,
//                             minHeight: i.type === "text" ? i.h : undefined,
//                             zIndex: i.zIndex ?? 1,
//                             overflow: i.type === "text" ? "visible" : undefined,
//                             background: computedBg,
//                             border: computedBorder,
//                             color: computedFg,
//                             fontSize: i.size,
//                             fontFamily: i.font || "Arial",
//                             fontWeight: i.weight || (isButton ? 600 : 400),
//                             fontStyle: i.italic ? "italic" : "normal",
//                             textAlign: i.align || (isButton || isMockup ? "center" : "left"),
//                             lineHeight: i.lineHeight || 1.2,
//                             letterSpacing: i.letterSpacing ? `${i.letterSpacing}px` : undefined,
//                             textShadow: i.textShadow || undefined,
//                             filter: buildFilterStyle(i),
//                             mixBlendMode: i.blendMode || "normal",
//                             transform: buildTransformStyle(i),
//                             opacity: ((i.opacity ?? 100) / 100) * (i.disabledState ? 0.55 : 1),
//                             borderRadius: computedRadius,
//                             clipPath: clipVal,
//                           }}
//                           onMouseEnter={() => {
//                             if (isButton) setHoveredButtonId(i.id);
//                           }}
//                           onMouseLeave={() => {
//                             if (hoveredButtonId === i.id) setHoveredButtonId(null);
//                           }}
//                           onPointerDown={(e) => pointerDown(e, i)}
//                           onPointerMove={pointerMove}
//                           onPointerUp={() => (drag.current = null)}
//                           onDoubleClick={(e) => {
//                             if (i.type === "image") {
//                               setCropMode((prev) => !prev);
//                             } else if (i.text) {
//                               (
//                                 e.currentTarget.querySelector(".editable-text") as HTMLElement
//                               )?.focus();
//                             }
//                           }}
//                         >
//                           {isStroke ? (
//                             <svg
//                               width="100%"
//                               height="100%"
//                               viewBox={`0 0 ${Math.max(20, i.w)} ${Math.max(20, i.h)}`}
//                               style={{ overflow: "visible" }}
//                             >
//                               <polyline
//                                 fill="none"
//                                 stroke={i.fill || DEFAULT_GREEN}
//                                 strokeWidth={i.size || 6}
//                                 strokeLinecap="round"
//                                 strokeLinejoin="round"
//                                 points={(i.points || [{ x: 0, y: 0 }])
//                                   .map((p) => `${p.x + (i.size || 6)},${p.y + (i.size || 6)}`)
//                                   .join(" ")}
//                               />
//                             </svg>
//                           ) : i.type === "pie" ? (
//                             <svg width="100%" height="100%" viewBox="0 0 100 100">
//                               <circle cx="50" cy="50" r="49" fill={i.fill} />
//                               <path d="M50 50V1A49 49 0 0 1 96.6 65.1Z" fill="#86efac" />
//                               <path d="M50 50 96.6 65.1A49 49 0 0 1 21.2 89.6Z" fill="#1b4332" />
//                             </svg>
//                           ) : i.type === "graph" ? (
//                             <svg width="100%" height="100%" viewBox="0 0 360 220">
//                               <path
//                                 d="M20 10V200H350M20 150H350M20 100H350M20 50H350"
//                                 stroke="#ffffff33"
//                                 fill="none"
//                               />
//                               <path
//                                 d="m20 175 60-50 60 15 60-70 60 30 70-80"
//                                 stroke="#459b6d"
//                                 strokeWidth="4"
//                                 fill="none"
//                               />
//                               {[20, 80, 140, 200, 260, 330].map((x, n) => (
//                                 <circle
//                                   key={x}
//                                   cx={x}
//                                   cy={[175, 125, 140, 70, 100, 20][n]}
//                                   r="5"
//                                   fill="#459b6d"
//                                 />
//                               ))}
//                             </svg>
//                           ) : i.type === "image" ? (
//                             <img
//                               src={i.fill}
//                               draggable={false}
//                               alt={i.assetName || "Uploaded element"}
//                               style={{
//                                 width: "100%",
//                                 height: "100%",
//                                 objectFit: "cover",
//                               }}
//                             />
//                           ) : isButton ? (
//                             <div
//                               style={{
//                                 width: "100%",
//                                 height: "100%",
//                                 padding: "0 14px",
//                                 display: "flex",
//                                 flexDirection: "column",
//                                 alignItems: "center",
//                                 justifyContent: "center",
//                                 gap: 2,
//                                 boxSizing: "border-box",
//                               }}
//                             >
//                               <span style={{ display: "inline-flex", alignItems: "center", gap: 6 }}>
//                                 <span
//                                   className="editable-text"
//                                   contentEditable={isSelected}
//                                   suppressContentEditableWarning
//                                   onPointerDown={(e) => {
//                                     if (document.activeElement === e.target) e.stopPropagation();
//                                   }}
//                                   onBlur={(e) => {
//                                     const val = e.currentTarget.innerText;
//                                     if (val !== i.text)
//                                       change(
//                                         items.map((it) =>
//                                           it.id === i.id ? { ...it, text: val } : it,
//                                         ),
//                                       );
//                                   }}
//                                 >
//                                   {i.text}
//                                 </span>
//                                 {i.buttonIcon && <span>{i.buttonIcon}</span>}
//                               </span>
//                               {i.buttonSubtext && (
//                                 <small style={{ fontSize: 10, opacity: 0.8 }}>{i.buttonSubtext}</small>
//                               )}
//                             </div>
//                           ) : isMockup ? (
//                             <div
//                               style={{
//                                 width: "100%",
//                                 height: "100%",
//                                 padding: 12,
//                                 display: "flex",
//                                 flexDirection: "column",
//                                 justifyContent: "space-between",
//                                 boxSizing: "border-box",
//                               }}
//                             >
//                               <div
//                                 style={{
//                                   display: "flex",
//                                   gap: 5,
//                                   alignItems: "center",
//                                   opacity: 0.8,
//                                   fontSize: 10,
//                                   borderBottom: "1px solid rgba(255,255,255,0.14)",
//                                   paddingBottom: 6,
//                                 }}
//                               >
//                                 <span style={{ color: "#86efac" }}>●</span>
//                                 <span style={{ color: "#459b6d" }}>●</span>
//                                 <span style={{ color: "#d9f889" }}>●</span>
//                                 <span>{i.assetName || "Smart Mockup"}</span>
//                               </div>
//                               <span
//                                 className="editable-text"
//                                 contentEditable={isSelected}
//                                 suppressContentEditableWarning
//                                 onPointerDown={(e) => {
//                                   if (document.activeElement === e.target) e.stopPropagation();
//                                 }}
//                                 onBlur={(e) => {
//                                   const val = e.currentTarget.innerText;
//                                   if (val !== i.text)
//                                     change(
//                                       items.map((it) =>
//                                         it.id === i.id ? { ...it, text: val } : it,
//                                       ),
//                                     );
//                                 }}
//                               >
//                                 {i.text}
//                               </span>
//                               <div style={{ fontSize: 10, opacity: 0.65 }}>
//                                 {i.mockupStyle === "phone" ? "9:41 • 5G" : "C&S Studio Mockup"}
//                               </div>
//                             </div>
//                           ) : i.text !== undefined ? (
//                             <span
//                               className="editable-text"
//                               contentEditable={isSelected}
//                               suppressContentEditableWarning
//                               style={{
//                                 display: "block",
//                                 width: "100%",
//                                 padding: i.textBg ? "4px 8px" : undefined,
//                                 whiteSpace: "pre-wrap",
//                               }}
//                               onPointerDown={(e) => {
//                                 if (document.activeElement === e.target) e.stopPropagation();
//                               }}
//                               onBlur={(e) => {
//                                 const val = e.currentTarget.innerText;
//                                 if (val !== i.text)
//                                   change(
//                                     items.map((it) =>
//                                       it.id === i.id ? { ...it, text: val } : it,
//                                     ),
//                                   );
//                               }}
//                             >
//                               {i.text}
//                             </span>
//                           ) : null}

//                           {(i.vignette || 0) > 0 && (
//                             <div
//                               style={{
//                                 position: "absolute",
//                                 inset: 0,
//                                 pointerEvents: "none",
//                                 borderRadius: computedRadius,
//                                 boxShadow: `inset 0 0 ${Math.round((i.vignette || 0) * 1.4)}px rgba(0,0,0,${Math.min(
//                                   0.85,
//                                   ((i.vignette || 0) / 100) * 0.85,
//                                 )})`,
//                               }}
//                             />
//                           )}

//                           {isCroppingThis && (
//                             <>
//                               <div
//                                 style={{
//                                   position: "absolute",
//                                   inset: 0,
//                                   background: "rgba(15, 23, 42, 0.48)",
//                                   pointerEvents: "none",
//                                 }}
//                               />
//                               <div
//                                 data-crop-handle="move"
//                                 title="Drag inside to move crop area"
//                                 style={{
//                                   position: "absolute",
//                                   left: `${cRect.x}%`,
//                                   top: `${cRect.y}%`,
//                                   width: `${cRect.w}%`,
//                                   height: `${cRect.h}%`,
//                                   border: "2px solid #4f86f7",
//                                   background: "rgba(255, 255, 255, 0.08)",
//                                   boxShadow: "0 0 0 9999px rgba(15, 23, 42, 0.42)",
//                                   cursor: "move",
//                                   boxSizing: "border-box",
//                                 }}
//                               >
//                                 <div
//                                   style={{
//                                     position: "absolute",
//                                     left: "33.33%",
//                                     top: 0,
//                                     bottom: 0,
//                                     borderLeft: "1px dashed rgba(255,255,255,0.65)",
//                                     pointerEvents: "none",
//                                   }}
//                                 />
//                                 <div
//                                   style={{
//                                     position: "absolute",
//                                     left: "66.66%",
//                                     top: 0,
//                                     bottom: 0,
//                                     borderLeft: "1px dashed rgba(255,255,255,0.65)",
//                                     pointerEvents: "none",
//                                   }}
//                                 />
//                                 <div
//                                   style={{
//                                     position: "absolute",
//                                     top: "33.33%",
//                                     left: 0,
//                                     right: 0,
//                                     borderTop: "1px dashed rgba(255,255,255,0.65)",
//                                     pointerEvents: "none",
//                                   }}
//                                 />
//                                 <div
//                                   style={{
//                                     position: "absolute",
//                                     top: "66.66%",
//                                     left: 0,
//                                     right: 0,
//                                     borderTop: "1px dashed rgba(255,255,255,0.65)",
//                                     pointerEvents: "none",
//                                   }}
//                                 />
//                                 {cropHandles.map((h) => (
//                                   <span
//                                     key={h.handle}
//                                     data-crop-handle={h.handle}
//                                     style={{
//                                       position: "absolute",
//                                       width: 10,
//                                       height: 10,
//                                       background: "#ffffff",
//                                       border: "2px solid #4f86f7",
//                                       borderRadius: 2,
//                                       cursor: h.cursor,
//                                       ...h.style,
//                                     }}
//                                   />
//                                 ))}
//                               </div>
//                             </>
//                           )}

//                           {isSelected && !isCroppingThis && (
//                             <>
//                               <span className="selection-tag">
//                                 {Math.round(i.w)} × {Math.round(i.h)} · Z:{i.zIndex ?? 1}
//                               </span>
//                               {allSideResizeHandles.map((h) => (
//                                 <span
//                                   key={h.handle}
//                                   data-resize-handle={h.handle}
//                                   className={h.handle === "se" ? "handle br" : "handle"}
//                                   style={{
//                                     position: "absolute",
//                                     width: 10,
//                                     height: 10,
//                                     background: "#ffffff",
//                                     border: "2px solid #2e7d5b",
//                                     borderRadius: 2,
//                                     cursor: h.cursor,
//                                     zIndex: 20,
//                                     ...h.style,
//                                   }}
//                                 />
//                               ))}
//                             </>
//                           )}
//                         </div>
//                       );
//                     })}
//                 </div>
//               </div>
//               <button className="add-page" onClick={() => openNewProject()}>
//                 <Icon name="plus" size={14} /> Create a new project
//               </button>
//             </div>

//             <div className="floating-tools">
//               {iconButton(
//                 "arrow",
//                 "Select tool · V",
//                 () => {
//                   setTool("Select");
//                   setCropMode(false);
//                 },
//                 tool === "Select" && !cropMode ? "active" : "",
//               )}
//               {iconButton("pen", "Draw tool", () => {
//                 setTool("Draw");
//                 setCropMode(false);
//                 setTab("Draw");
//               })}
//               <span />
//               {iconButton("text", "Add text · T", () => add("text"))}
//               {iconButton("shape", "Add rectangle · R", () => add("rect"))}
//               {iconButton("image", "Upload image", () => upload.current?.click())}
//             </div>
//           </div>

//           <footer className="canvas-footer">
//             <button
//               onClick={() => {
//                 setPanel(panel === "Layers" ? "Design" : "Layers");
//                 setInspectorOpen(true);
//               }}
//             >
//               <Icon name="layers" size={15} /> Layers
//             </button>
//             <button
//               className="mobile-inspector-toggle"
//               onClick={() => {
//                 setPanel("Design");
//                 setInspectorOpen(true);
//               }}
//             >
//               <Icon name="align" size={15} /> Design
//             </button>
//             <span className="page-count">Page 1 / 1</span>
//             <div className="zoom-control">
//               <button onClick={() => setZoom(Math.max(5, zoom - 10))}>−</button>
//               <input
//                 aria-label="Artboard zoom"
//                 type="range"
//                 min="5"
//                 max="125"
//                 value={zoom}
//                 onChange={(e) => setZoom(+e.target.value)}
//               />
//               <button onClick={() => setZoom(Math.min(125, zoom + 10))}>+</button>
//               <button onClick={() => setZoom(75)}>
//                 {zoom}% <Icon name="down" size={10} />
//               </button>
//               {iconButton("expand", "Fit artboard", () => fitBoard(artboard))}
//             </div>
//           </footer>
//         </main>

//         <aside className={"inspector " + (inspectorOpen ? "mobile-open" : "")}>
//           <div className="inspector-close">
//             <span>Element properties</span>
//             {iconButton("close", "Close properties", () => setInspectorOpen(false))}
//           </div>
//           <div className="inspector-tabs">
//             {["Design", "Layers"].map((p) => (
//               <button key={p} className={panel === p ? "current" : ""} onClick={() => setPanel(p)}>
//                 {p}
//               </button>
//             ))}
//             {iconButton("more", "More actions", () => setModal("actions"))}
//           </div>

//           {panel === "Layers" ? (
//             <div className="layer-list">
//               {[...items]
//                 .sort((a, b) => (b.zIndex ?? 1) - (a.zIndex ?? 1))
//                 .map((i) => (
//                   <div key={i.id} className={selected.includes(i.id) ? "selected" : ""}>
//                     <button onClick={(e) => setSelected(e.shiftKey ? [...selected, i.id] : [i.id])}>
//                       <Icon
//                         name={i.type === "text" ? "text" : i.type === "image" ? "image" : "shape"}
//                         size={15}
//                       />
//                       <span>
//                         {i.text?.split("\n")[0] || i.assetName || i.type} (Z:{i.zIndex ?? 1})
//                       </span>
//                     </button>
//                     <button
//                       type="button"
//                       className="tiny-button"
//                       title="Layer up"
//                       onClick={() =>
//                         change(
//                           items.map((it) =>
//                             it.id === i.id ? { ...it, zIndex: (it.zIndex ?? 1) + 1 } : it,
//                           ),
//                         )
//                       }
//                     >
//                       ↑
//                     </button>
//                     <button
//                       type="button"
//                       className="tiny-button"
//                       title="Layer down"
//                       onClick={() =>
//                         change(
//                           items.map((it) =>
//                             it.id === i.id
//                               ? { ...it, zIndex: Math.max(1, (it.zIndex ?? 1) - 1) }
//                               : it,
//                           ),
//                         )
//                       }
//                     >
//                       ↓
//                     </button>
//                     {iconButton("eye", "Toggle visibility", () =>
//                       change(
//                         items.map((it) => (it.id === i.id ? { ...it, hidden: !it.hidden } : it)),
//                       ),
//                     )}
//                     {iconButton("lock", "Toggle lock", () =>
//                       change(
//                         items.map((it) => (it.id === i.id ? { ...it, locked: !it.locked } : it)),
//                       ),
//                     )}
//                   </div>
//                 ))}
//             </div>
//           ) : (
//             <>
//               <div className="selection-heading">
//                 <div className="selection-icon">
//                   <Icon name={active?.type === "text" ? "text" : "shape"} size={18} />
//                 </div>
//                 <div>
//                   <strong>
//                     {selected.length > 1
//                       ? `${selected.length} elements`
//                       : active
//                         ? active.type === "text"
//                           ? "Text"
//                           : active.type.charAt(0).toUpperCase() + active.type.slice(1)
//                         : "Artboard"}
//                   </strong>
//                   <small>
//                     {selected.length > 1
//                       ? "Multiple selection"
//                       : active
//                         ? `Z-Index: ${active.zIndex ?? 1}`
//                         : "No element selected"}
//                   </small>
//                 </div>
//                 {iconButton("lock", "Lock selection", () => update({ locked: !active?.locked }))}
//               </div>

//               {active && cropMode ? (
//                 <section>
//                   <div className="section-heading">
//                     <h3>Crop options</h3>
//                     <button
//                       className="tiny-button"
//                       onClick={() => {
//                         update({ crop: undefined });
//                         setCropMode(false);
//                       }}
//                     >
//                       Reset
//                     </button>
//                   </div>
//                   <div className="category-tabs">
//                     {(["free", "1:1", "4:3", "16:9"] as const).map((r) => (
//                       <button
//                         key={r}
//                         className={cropAspect === r ? "current" : ""}
//                         onClick={() => applyCropAspect(r)}
//                       >
//                         {r.toUpperCase()}
//                       </button>
//                     ))}
//                   </div>
//                   <label className="setup-label">
//                     Width (px)
//                     <input
//                       aria-label="Crop Width (px)"
//                       type="number"
//                       min={10}
//                       max={Math.round(active.w)}
//                       value={cropPxWidth}
//                       onChange={(e) => updateCropFromPixels({ width: +e.target.value })}
//                     />
//                   </label>
//                   <label className="setup-label">
//                     Height (px)
//                     <input
//                       aria-label="Crop Height (px)"
//                       type="number"
//                       min={10}
//                       max={Math.round(active.h)}
//                       value={cropPxHeight}
//                       onChange={(e) => updateCropFromPixels({ height: +e.target.value })}
//                     />
//                   </label>
//                   <label className="setup-label">
//                     Position X (px)
//                     <input
//                       aria-label="Crop Position X (px)"
//                       type="number"
//                       min={0}
//                       max={Math.max(0, Math.round(active.w - cropPxWidth))}
//                       value={cropPxX}
//                       onChange={(e) => updateCropFromPixels({ posX: +e.target.value })}
//                     />
//                   </label>
//                   <label className="setup-label">
//                     Position Y (px)
//                     <input
//                       aria-label="Crop Position Y (px)"
//                       type="number"
//                       min={0}
//                       max={Math.max(0, Math.round(active.h - cropPxHeight))}
//                       value={cropPxY}
//                       onChange={(e) => updateCropFromPixels({ posY: +e.target.value })}
//                     />
//                   </label>
//                   <button
//                     className="primary create-project-submit"
//                     onClick={() => {
//                       setCropMode(false);
//                       notify("Crop applied");
//                     }}
//                   >
//                     Done cropping
//                   </button>
//                 </section>
//               ) : (
//                 <>
//                   <section>
//                     <div className="section-heading">
//                       <h3>Position & layer (z-index)</h3>
//                       <button className="tiny-button" onClick={() => setModal("position")}>
//                         Arrange <Icon name="down" size={11} />
//                       </button>
//                     </div>
//                     <div className="text-style-row">
//                       <button title="Move layer up" onClick={() => adjustLayerZ(1)}>
//                         Layer +Z
//                       </button>
//                       <button title="Move layer down" onClick={() => adjustLayerZ(-1)}>
//                         Layer −Z
//                       </button>
//                       <button
//                         title="Bring to front"
//                         onClick={() => {
//                           update({ zIndex: nextZIndex });
//                           notify("Brought to front");
//                         }}
//                       >
//                         Front
//                       </button>
//                       <button
//                         title="Send to back"
//                         onClick={() => {
//                           update({ zIndex: 1 });
//                           notify("Sent to back");
//                         }}
//                       >
//                         Back
//                       </button>
//                     </div>
//                     <div className="align-tools">
//                       {["Left", "Center", "Right", "Top", "Middle", "Bottom"].map((a, n) => (
//                         <button
//                           key={a}
//                           title={"Align " + a}
//                           onClick={() => {
//                             change(
//                               items.map((i) =>
//                                 selected.includes(i.id)
//                                   ? {
//                                       ...i,
//                                       ...(n < 3
//                                         ? {
//                                             x:
//                                               n === 0
//                                                 ? 0
//                                                 : n === 1
//                                                   ? (artboard.width - i.w) / 2
//                                                   : artboard.width - i.w,
//                                           }
//                                         : {
//                                             y:
//                                               n === 3
//                                                 ? 0
//                                                 : n === 4
//                                                   ? (artboard.height - i.h) / 2
//                                                   : artboard.height - i.h,
//                                           }),
//                                     }
//                                   : i,
//                               ),
//                             );
//                           }}
//                         >
//                           <span style={{ transform: `rotate(${n > 2 ? 90 : 0}deg)` }}>
//                             <Icon name="align" size={17} />
//                           </span>
//                         </button>
//                       ))}
//                     </div>
//                     <div className="field-grid">
//                       {[
//                         ["X", "x"],
//                         ["Y", "y"],
//                         ["W", "w"],
//                         ["H", "h"],
//                       ].map(([label, key]) => (
//                         <label className="number-field" key={key}>
//                           <span>{label}</span>
//                           <input
//                             aria-label={label}
//                             type="number"
//                             value={Math.round(Number(active?.[key as keyof Item] || 0))}
//                             onChange={(e) => update({ [key]: +e.target.value })}
//                           />
//                           {(key === "w" || key === "h") && <small>px</small>}
//                         </label>
//                       ))}
//                     </div>
//                     <div className="rotation-row">
//                       <label className="number-field">
//                         <Icon name="rotate" size={13} />
//                         <input
//                           aria-label="Rotation"
//                           type="number"
//                           value={active?.rotation || 0}
//                           onChange={(e) => update({ rotation: +e.target.value })}
//                         />
//                         <span>°</span>
//                       </label>
//                       {iconButton("rotate", "Rotate 90 degrees", () =>
//                         update({ rotation: ((active?.rotation || 0) + 90) % 360 }),
//                       )}
//                       {iconButton("copy", "Duplicate", () => {
//                         clipboard.current = chosen;
//                         paste();
//                       })}
//                     </div>
//                     <div className="text-style-row">
//                       <button
//                         title="Flip horizontal"
//                         onClick={() => update({ flipX: !active?.flipX })}
//                       >
//                         Flip X
//                       </button>
//                       <button
//                         title="Flip vertical"
//                         onClick={() => update({ flipY: !active?.flipY })}
//                       >
//                         Flip Y
//                       </button>
//                       <button
//                         title="Toggle interactive crop mode"
//                         onClick={() => setCropMode((prev) => !prev)}
//                       >
//                         {cropMode ? "Exit Crop" : "Crop"}
//                       </button>
//                     </div>
//                   </section>

//                   {active?.type === "image" && (
//                     <section>
//                       <div className="section-heading">
//                         <h3>Background image</h3>
//                       </div>
//                       <div className="category-tabs">
//                         {(["cover", "contain", "stretch", "tile"] as const).map((fit) => (
//                           <button
//                             key={fit}
//                             className={bgImage === active.fill && bgFit === fit ? "current" : ""}
//                             onClick={() => setCanvasBackgroundImage(active.fill, fit)}
//                           >
//                             {fit.toUpperCase()}
//                           </button>
//                         ))}
//                       </div>
//                     </section>
//                   )}

//                   {active?.type === "button" && (
//                     <section>
//                       <div className="section-heading">
//                         <h3>Button studio</h3>
//                       </div>
//                       <label className="setup-label">
//                         Label
//                         <input
//                           value={active.text || ""}
//                           onChange={(e) => update({ text: e.target.value })}
//                         />
//                       </label>
//                       <div className="font-controls">
//                         <input
//                           placeholder="Icon (e.g. →, ↗)"
//                           value={active.buttonIcon || ""}
//                           onChange={(e) => update({ buttonIcon: e.target.value })}
//                         />
//                         <input
//                           placeholder="Subtext"
//                           value={active.buttonSubtext || ""}
//                           onChange={(e) => update({ buttonSubtext: e.target.value })}
//                         />
//                       </div>
//                       <div className="font-controls">
//                         <select
//                           aria-label="Button variant"
//                           value={active.buttonVariant || "solid"}
//                           onChange={(e) => {
//                             const v = e.target.value as ButtonVariant;
//                             update({
//                               buttonVariant: v,
//                               buttonRadius: v === "pill" ? 999 : v === "badge" ? 16 : 8,
//                               borderWidth: v === "ghost" ? 0 : 1.5,
//                             });
//                           }}
//                         >
//                           <option value="solid">Solid</option>
//                           <option value="outline">Outline</option>
//                           <option value="pill">Pill</option>
//                           <option value="ghost">Ghost</option>
//                           <option value="badge">Badge</option>
//                         </select>
//                         <input
//                           aria-label="Button radius"
//                           type="number"
//                           min="0"
//                           max="999"
//                           value={active.buttonRadius ?? 8}
//                           onChange={(e) => update({ buttonRadius: +e.target.value })}
//                         />
//                       </div>
//                       <div className="font-controls">
//                         <input
//                           aria-label="Border color"
//                           type="color"
//                           value={active.borderColor || DEFAULT_GREEN}
//                           onChange={(e) => update({ borderColor: e.target.value })}
//                         />
//                         <input
//                           aria-label="Border width"
//                           type="number"
//                           min="0"
//                           max="12"
//                           value={active.borderWidth ?? 1}
//                           onChange={(e) => update({ borderWidth: +e.target.value })}
//                         />
//                       </div>
//                       <div className="font-controls">
//                         <label className="setup-label">
//                           Hover BG
//                           <input
//                             type="color"
//                             value={active.hoverFill || "#246649"}
//                             onChange={(e) => update({ hoverFill: e.target.value })}
//                           />
//                         </label>
//                         <label className="setup-label">
//                           Hover Text
//                           <input
//                             type="color"
//                             value={active.hoverColor || "#ffffff"}
//                             onChange={(e) => update({ hoverColor: e.target.value })}
//                           />
//                         </label>
//                       </div>
//                       <label className="setup-checkbox">
//                         <input
//                           type="checkbox"
//                           checked={Boolean(active.disabledState)}
//                           onChange={(e) => update({ disabledState: e.target.checked })}
//                         />{" "}
//                         Disabled preview state
//                       </label>
//                     </section>
//                   )}

//                   {active?.type === "mockup" && (
//                     <section>
//                       <div className="section-heading">
//                         <h3>Mockup controls</h3>
//                       </div>
//                       <label className="setup-label">
//                         Caption
//                         <textarea
//                           rows={3}
//                           value={active.text || ""}
//                           onChange={(e) => update({ text: e.target.value })}
//                         />
//                       </label>
//                       <div className="font-controls">
//                         <select
//                           aria-label="Mockup frame style"
//                           value={active.mockupStyle || "panel"}
//                           onChange={(e) => {
//                             const ms = e.target.value as MockupStyle;
//                             update({
//                               mockupStyle: ms,
//                               buttonRadius: ms === "phone" ? 24 : 12,
//                             });
//                           }}
//                         >
//                           <option value="laptop">Laptop UI</option>
//                           <option value="phone">Mobile Frame</option>
//                           <option value="badge">ID / Rig Card</option>
//                           <option value="panel">Control Panel</option>
//                         </select>
//                         <input
//                           aria-label="Mockup corner radius"
//                           type="number"
//                           min="0"
//                           max="48"
//                           value={active.buttonRadius ?? 12}
//                           onChange={(e) => update({ buttonRadius: +e.target.value })}
//                         />
//                       </div>
//                     </section>
//                   )}

//                   {active?.text !== undefined && (
//                     <section>
//                       <div className="section-heading">
//                         <h3>Typography & text effects</h3>
//                         <Icon name="text" size={14} />
//                       </div>
//                       <div className="font-controls">
//                         <label className="setup-label">
//                           Text BG Color
//                           <input
//                             aria-label="Text background color"
//                             type="color"
//                             value={
//                               active.textBg && active.textBg.startsWith("#")
//                                 ? active.textBg
//                                 : "#14532d"
//                             }
//                             onChange={(e) => update({ textBg: e.target.value })}
//                           />
//                         </label>
//                         <button
//                           type="button"
//                           className="tiny-button"
//                           onClick={() => update({ textBg: undefined })}
//                         >
//                           Clear BG
//                         </button>
//                       </div>
//                       <select
//                         aria-label="Font family"
//                         value={active.font || "Arial"}
//                         onChange={(e) => update({ font: e.target.value })}
//                       >
//                         {fonts.map((f) => (
//                           <option key={f}>{f}</option>
//                         ))}
//                       </select>
//                       <div className="font-controls">
//                         <select
//                           aria-label="Font weight"
//                           value={active.weight === 700 ? "Bold" : "Regular"}
//                           onChange={(e) =>
//                             update({ weight: e.target.value === "Bold" ? 700 : 400 })
//                           }
//                         >
//                           <option>Regular</option>
//                           <option>Bold</option>
//                         </select>
//                         <input
//                           aria-label="Font size"
//                           type="number"
//                           value={active.size || 16}
//                           onChange={(e) => update({ size: +e.target.value })}
//                         />
//                       </div>
//                       <div className="text-style-row">
//                         <button
//                           onClick={() => update({ weight: active.weight === 700 ? 400 : 700 })}
//                         >
//                           <b>B</b>
//                         </button>
//                         <button onClick={() => update({ italic: !active.italic })}>
//                           <i>I</i>
//                         </button>
//                         <button onClick={() => update({ text: active.text?.toUpperCase() })}>Aa</button>
//                         <span />
//                         <button onClick={() => update({ size: (active.size || 16) + 2 })}>A+</button>
//                         <button
//                           onClick={() => update({ size: Math.max(6, (active.size || 16) - 2) })}
//                         >
//                           A−
//                         </button>
//                       </div>
//                       <div className="text-style-row">
//                         {(["left", "center", "right"] as const).map((al) => (
//                           <button
//                             key={al}
//                             className={active.align === al ? "on" : ""}
//                             onClick={() => update({ align: al })}
//                           >
//                             {al.charAt(0).toUpperCase() + al.slice(1)}
//                           </button>
//                         ))}
//                       </div>
//                       <div className="text-style-row">
//                         <button
//                           onClick={() =>
//                             update({ letterSpacing: (active.letterSpacing || 0) + 1 })
//                           }
//                         >
//                           +Spc
//                         </button>
//                         <button
//                           onClick={() =>
//                             update({ letterSpacing: (active.letterSpacing || 0) - 1 })
//                           }
//                         >
//                           −Spc
//                         </button>
//                         <button
//                           onClick={() =>
//                             update({
//                               lineHeight: Math.round(((active.lineHeight || 1.2) + 0.1) * 10) / 10,
//                             })
//                           }
//                         >
//                           +Line
//                         </button>
//                         <button
//                           onClick={() =>
//                             update({
//                               lineHeight: Math.max(
//                                 0.8,
//                                 Math.round(((active.lineHeight || 1.2) - 0.1) * 10) / 10,
//                               ),
//                             })
//                           }
//                         >
//                           −Line
//                         </button>
//                       </div>
//                       <div className="effect-grid">
//                         {textShadowPresets.map((sp) => (
//                           <button
//                             key={sp.label}
//                             className={active.textShadow === sp.value ? "current" : ""}
//                             onClick={() => update({ textShadow: sp.value })}
//                           >
//                             {sp.label}
//                           </button>
//                         ))}
//                       </div>
//                     </section>
//                   )}

//                   <section>
//                     <div className="section-heading">
//                       <h3>{active?.type === "text" ? "Text color" : "Fill & multi-color"}</h3>
//                       <button className="plain" onClick={() => applyColorToSelection(DEFAULT_GREEN)}>
//                         +
//                       </button>
//                     </div>
//                     <label className="color-input">
//                       <input
//                         aria-label="Element color"
//                         type="color"
//                         value={
//                           active?.type === "text"
//                             ? active.color || "#86efac"
//                             : active?.fill?.startsWith("#")
//                               ? active.fill
//                               : background
//                         }
//                         onChange={(e) => applyColorToSelection(e.target.value)}
//                       />
//                       <span>
//                         {(active?.type === "text"
//                           ? active.color
//                           : active?.fill?.startsWith("#")
//                             ? active.fill
//                             : background
//                         )
//                           ?.replace("#", "")
//                           .toUpperCase()}
//                       </span>
//                       <span>{active?.opacity ?? 100}%</span>
//                       <Icon name="down" size={12} />
//                     </label>
//                     <div className="swatches">
//                       {colors.map((c) => (
//                         <button
//                           key={c}
//                           style={{ background: c }}
//                           title={c}
//                           onClick={() => applyColorToSelection(c)}
//                         />
//                       ))}
//                     </div>
//                   </section>

//                   <section>
//                     <div className="section-heading">
//                       <h3>Opacity</h3>
//                       <span className="subtle">{active?.opacity ?? 100}%</span>
//                     </div>
//                     <input
//                       className="opacity-slider"
//                       aria-label="Opacity"
//                       type="range"
//                       min="0"
//                       max="100"
//                       value={active?.opacity ?? 100}
//                       onChange={(e) => update({ opacity: +e.target.value })}
//                     />
//                   </section>

//                   <section>
//                     <button className="effects-button" onClick={() => setModal("effects")}>
//                       <span>
//                         <Icon name="sun" size={16} /> Photo adjustments & filters
//                       </span>
//                       <Icon name="plus" size={14} />
//                     </button>
//                   </section>

//                   <section className="quick-actions">
//                     <button onClick={group}>
//                       <Icon name="layers" size={15} /> Group
//                     </button>
//                     <button
//                       onClick={() => {
//                         change(items.filter((i) => !selected.includes(i.id)));
//                         setSelected([]);
//                       }}
//                     >
//                       <Icon name="trash" size={15} /> Delete
//                     </button>
//                   </section>

//                   <div className="inspector-hint">
//                     <Icon name="help" size={14} />
//                     <span>
//                       Tip: drag mouse on canvas or hold <kbd>Shift</kbd> / <kbd>Ctrl+A</kbd> to
//                       select & resize all.
//                     </span>
//                   </div>
//                 </>
//               )}
//             </>
//           )}
//         </aside>
//       </div>

//       <input
//         hidden
//         type="file"
//         ref={upload}
//         accept="image/*"
//         multiple
//         onChange={(e) => {
//           if (e.target.files?.length) {
//             handleDroppedFiles(e.target.files);
//             e.target.value = "";
//           }
//         }}
//       />

//       <input
//         hidden
//         ref={openFile}
//         type="file"
//         accept=".emzig,.json"
//         onChange={(e) => {
//           const f = e.target.files?.[0];
//           if (f) {
//             f.text().then((t) => {
//               try {
//                 const p = JSON.parse(t);
//                 if (
//                   !Array.isArray(p.items) ||
//                   p.items.some((i: any) => !i.id || !Number.isFinite(i.x) || !Number.isFinite(i.w))
//                 )
//                   throw Error();
//                 setProjectId(uid());
//                 setItems(p.items);
//                 history.current = [];
//                 future.current = [];
//                 setName(p.name || "Imported project");
//                 setBackground(p.background || "#1b3a32");
//                 setBgImage(p.bgImage);
//                 setBgFit(p.bgFit || "cover");
//                 setArtboard(validBoard(p.artboard));
//                 fitBoard(validBoard(p.artboard));
//                 setSelected([]);
//                 setModal("");
//                 notify("Project opened");
//               } catch {
//                 notify("Invalid project file");
//               }
//             });
//           }
//         }}
//       />

//       {toast && (
//         <div className="toast">
//           <Icon name="check" size={16} />
//           {toast}
//         </div>
//       )}

//       {modal && (
//         <div className="modal-backdrop" onClick={() => setModal("")}>
//           <div
//             className={"modal " + (modal === "new" ? "project-setup" : "")}
//             onClick={(e) => e.stopPropagation()}
//           >
//             <div className="modal-title">
//               <h2>
//                 {modal.startsWith("template:")
//                   ? "Use this template?"
//                   : (
//                       {
//                         bgDrop: "Use dropped image",
//                         laydrop: "LayDrop auto-arrange",
//                         export: "Export & download",
//                         bulk: "Bulk create",
//                         file: "Project",
//                         share: "Share your work",
//                         shortcuts: "Keyboard shortcuts",
//                         new: "Create a new project",
//                         effects: "Photo adjustments & filters",
//                         resize: "Artboard size",
//                         position: "Arrange selection",
//                         actions: "Selection actions",
//                         canvas: "Artboard settings",
//                         library: "Your creative toolkit",
//                       } as Record<string, string>
//                     )[modal] || "Design settings"}
//               </h2>
//               {iconButton("close", "Close dialog", () => setModal(""))}
//             </div>

//             {modal === "bgDrop" && pendingBgDrop ? (
//               <>
//                 <p>
//                   How would you like to place <strong>{pendingBgDrop.name}</strong>?
//                 </p>
//                 <div className="effect-grid">
//                   {(["cover", "contain", "stretch", "tile"] as const).map((fit) => (
//                     <button
//                       key={fit}
//                       className="primary"
//                       onClick={() => {
//                         setCanvasBackgroundImage(pendingBgDrop.src, fit);
//                         setPendingBgDrop(null);
//                         setModal("");
//                       }}
//                     >
//                       Set as BG ({fit.toUpperCase()})
//                     </button>
//                   ))}
//                 </div>
//                 <button
//                   className="wide-button"
//                   onClick={() => {
//                     const folder = activeFolder !== "All Assets" ? activeFolder : "Brand";
//                     placeImageAsElement(
//                       pendingBgDrop.src,
//                       pendingBgDrop.name,
//                       folder,
//                       pendingBgDrop.x,
//                       pendingBgDrop.y,
//                     );
//                     setPendingBgDrop(null);
//                     setModal("");
//                   }}
//                 >
//                   Place as movable element
//                 </button>
//               </>
//             ) : modal === "laydrop" ? (
//               <>
//                 <p>
//                   Automatically snap and distribute elements into a clean grid without overlap.
//                 </p>
//                 <div className="font-controls">
//                   <label className="setup-label">
//                     Columns
//                     <input
//                       type="number"
//                       min={1}
//                       max={6}
//                       value={layDropCols}
//                       onChange={(e) => setLayDropCols(+e.target.value)}
//                     />
//                   </label>
//                   <label className="setup-label">
//                     Gap (px)
//                     <input
//                       type="number"
//                       min={4}
//                       max={120}
//                       value={layDropGap}
//                       onChange={(e) => setLayDropGap(+e.target.value)}
//                     />
//                   </label>
//                 </div>
//                 <div className="effect-grid">
//                   <button
//                     className="primary"
//                     onClick={() => {
//                       applyLayDrop(false);
//                       setModal("");
//                     }}
//                   >
//                     LayDrop Selected ({selected.length})
//                   </button>
//                   <button
//                     className="wide-button"
//                     onClick={() => {
//                       applyLayDrop(true);
//                       setModal("");
//                     }}
//                   >
//                     LayDrop All ({items.length})
//                   </button>
//                 </div>
//               </>
//             ) : modal === "export" ? (
//               <>
//                 <p>Download your design in PNG, JPG, WebP, or vector SVG format.</p>
//                 <button className="export-choice" onClick={() => exportImageFormat("png")}>
//                   <Icon name="image" />
//                   <span>
//                     <strong>PNG image (.png)</strong>
//                     <small>Lossless raster image with transparency support</small>
//                   </span>
//                   <Icon name="download" />
//                 </button>
//                 <button className="export-choice" onClick={() => exportImageFormat("jpeg")}>
//                   <Icon name="image" />
//                   <span>
//                     <strong>JPG image (.jpg)</strong>
//                     <small>Standard compressed photo/banner format</small>
//                   </span>
//                   <Icon name="download" />
//                 </button>
//                 <button className="export-choice" onClick={() => exportImageFormat("webp")}>
//                   <Icon name="image" />
//                   <span>
//                     <strong>WebP image (.webp)</strong>
//                     <small>Modern compact image format for web & dashboards</small>
//                   </span>
//                   <Icon name="download" />
//                 </button>
//                 <button className="export-choice" onClick={exportSvg}>
//                   <Icon name="image" />
//                   <span>
//                     <strong>SVG vector (.svg)</strong>
//                     <small>Scalable vector artwork with layers & z-order</small>
//                   </span>
//                   <Icon name="download" />
//                 </button>
//                 <button className="export-choice" onClick={save}>
//                   <Icon name="folder" />
//                   <span>
//                     <strong>Editable project (.emzig)</strong>
//                     <small>Save locally and continue designing later</small>
//                   </span>
//                   <Icon name="download" />
//                 </button>
//               </>
//             ) : modal === "shortcuts" ? (
//               <div className="shortcut-list">
//                 {[
//                   ["Drag mouse on canvas", "Select all overlapping elements"],
//                   ["Copy / Cut / Paste", "Ctrl C / X / V"],
//                   ["Undo / Redo", "Ctrl Z / Shift Z"],
//                   ["Select all", "Ctrl A"],
//                   ["Group / Ungroup", "Ctrl G / Shift G"],
//                   ["Duplicate", "Ctrl D"],
//                   ["Save project", "Ctrl S"],
//                   ["Move / Move 10 px", "Arrows / Shift + Arrows"],
//                   ["Delete selection", "Delete"],
//                   ["Text / Rectangle / Circle", "T / R / O"],
//                 ].map(([t, k]) => (
//                   <div key={t}>
//                     {t}
//                     <kbd>{k}</kbd>
//                   </div>
//                 ))}
//                 <p>Use ⌘ instead of Ctrl on Mac.</p>
//               </div>
//             ) : modal === "file" ? (
//               <div className="dialog-actions">
//                 <button onClick={save}>
//                   Save project to computer <kbd>Ctrl S</kbd>
//                 </button>
//                 <button onClick={() => openFile.current?.click()}>Open project file</button>
//                 <button onClick={() => openNewProject()}>Create new design</button>
//                 <button onClick={() => setModal("export")}>Export PNG / JPG / WebP / SVG</button>
//                 <button onClick={() => setModal("bulk")}>Bulk create from text</button>
//               </div>
//             ) : modal === "share" ? (
//               <>
//                 <p>
//                   Share an editable project with your team. Your project is stored on this device,
//                   not on a shared server.
//                 </p>
//                 <button className="wide-button" onClick={save}>
//                   Download project to share
//                 </button>
//                 <button className="wide-button" onClick={() => exportImageFormat("png")}>
//                   Download PNG preview
//                 </button>
//               </>
//             ) : modal === "new" ? (
//               <>
//                 <p>
//                   Start with a blank artboard or pick a template. Your other projects stay saved on
//                   this device.
//                 </p>
//                 <label className="setup-label">
//                   Project name
//                   <input
//                     autoFocus
//                     value={newName}
//                     maxLength={100}
//                     onChange={(e) => setNewName(e.target.value)}
//                     placeholder="Name your project"
//                   />
//                 </label>
//                 <div className="template-picker">
//                   {templates.map((t) => (
//                     <button
//                       key={t.id}
//                       className={"template-option " + (newTemplate === t.id ? "chosen" : "")}
//                       onClick={() => {
//                         setNewTemplate(t.id);
//                         if (t.id !== "blank") setNewName(t.name);
//                       }}
//                     >
//                       <span
//                         className={"template-preview " + (t.id === "blank" ? "blank-preview" : "")}
//                         style={{ background: t.background }}
//                       >
//                         {t.id === "blank" ? (
//                           <Icon name="plus" size={24} />
//                         ) : (
//                           <b>{t.name}</b>
//                         )}
//                       </span>
//                       <strong>{t.name}</strong>
//                       <small>{t.description}</small>
//                       {newTemplate === t.id && (
//                         <span className="template-check">
//                           <Icon name="check" size={12} />
//                         </span>
//                       )}
//                     </button>
//                   ))}
//                 </div>
//                 {dimensionControls()}
//                 <button
//                   className="primary create-project-submit"
//                   disabled={!validDimensions() || !newName.trim()}
//                   onClick={createProject}
//                 >
//                   <Icon name="plus" size={16} /> Create project
//                 </button>
//               </>
//             ) : modal === "bulk" ? (
//               <>
//                 <p>
//                   Enter one label/caption per line ({bulkLineCount} ready). Each becomes an
//                   independently editable element in a grouped batch.
//                 </p>
//                 <textarea
//                   className="bulk-input"
//                   value={bulk}
//                   onChange={(e) => setBulk(e.target.value)}
//                 />
//                 <div className="font-controls">
//                   <label className="setup-label">
//                     Layout
//                     <select
//                       value={bulkLayout}
//                       onChange={(e) => setBulkLayout(e.target.value as "stack" | "grid")}
//                     >
//                       <option value="stack">Vertical Stack</option>
//                       <option value="grid">2-Column Grid</option>
//                     </select>
//                   </label>
//                   <label className="setup-label">
//                     Font Size
//                     <input
//                       type="number"
//                       min={12}
//                       max={72}
//                       value={bulkSize}
//                       onChange={(e) => setBulkSize(+e.target.value)}
//                     />
//                   </label>
//                   <label className="setup-label">
//                     Text Color
//                     <input
//                       type="color"
//                       value={bulkColor}
//                       onChange={(e) => setBulkColor(e.target.value)}
//                     />
//                   </label>
//                 </div>
//                 <button
//                   className="primary create-project-submit"
//                   disabled={!bulkLineCount}
//                   onClick={runBulkCreate}
//                 >
//                   Create {bulkLineCount} text elements
//                 </button>
//               </>
//             ) : modal === "effects" ? (
//               <>
//                 <p>Adjust selected elements. Image & filter controls are non-destructive.</p>

//                 <h3 className="section-heading">Photo filter presets</h3>
//                 <div className="effect-grid">
//                   {photoPresets.map((fp) => (
//                     <button
//                       key={fp.name}
//                       onClick={() => {
//                         update(fp.patch);
//                         notify(`Applied "${fp.name}" filter`);
//                       }}
//                     >
//                       {fp.name}
//                     </button>
//                   ))}
//                 </div>

//                 {(
//                   [
//                     ["Blur", "blur", 0, 20],
//                     ["Vignette", "vignette", 0, 100],
//                     ["Brightness", "brightness", 0, 200],
//                     ["Contrast", "contrast", 0, 200],
//                     ["Saturation", "saturation", 0, 200],
//                     ["Hue Shift", "hueRotate", -180, 180],
//                   ] as const
//                 ).map(([label, key, min, max]) => (
//                   <label className="effect-slider" key={key}>
//                     <span>
//                       {label}
//                       <b>
//                         {active?.[key] ??
//                           (key === "blur" || key === "vignette" || key === "hueRotate" ? 0 : 100)}
//                       </b>
//                     </span>
//                     <input
//                       aria-label={label}
//                       type="range"
//                       min={min}
//                       max={max}
//                       value={
//                         active?.[key] ??
//                         (key === "blur" || key === "vignette" || key === "hueRotate" ? 0 : 100)
//                       }
//                       onChange={(e) => update({ [key]: +e.target.value })}
//                     />
//                   </label>
//                 ))}

//                 <div className="text-style-row">
//                   <button onClick={() => update({ flipX: !active?.flipX })}>Flip X</button>
//                   <button onClick={() => update({ flipY: !active?.flipY })}>Flip Y</button>
//                   <button
//                     onClick={() =>
//                       update({
//                         blur: 0,
//                         vignette: 0,
//                         brightness: 100,
//                         contrast: 100,
//                         saturation: 100,
//                         hueRotate: 0,
//                         duotoneShadow: undefined,
//                         duotoneHighlight: undefined,
//                         blendMode: "normal",
//                       })
//                     }
//                   >
//                     Reset
//                   </button>
//                 </div>

//                 <h3 className="section-heading">Duotone presets</h3>
//                 <div className="effect-grid">
//                   {duotonePresets.map((d) => (
//                     <button
//                       key={d.name}
//                       style={{ background: d.highlight, color: d.shadow }}
//                       onClick={() =>
//                         update({
//                           duotoneShadow: d.shadow,
//                           duotoneHighlight: d.highlight,
//                           fill: d.highlight,
//                         })
//                       }
//                     >
//                       {d.name}
//                     </button>
//                   ))}
//                 </div>

//                 <h3 className="section-heading">Color mix & blend mode</h3>
//                 <select
//                   aria-label="Blend mode"
//                   value={active?.blendMode || "normal"}
//                   onChange={(e) =>
//                     update({ blendMode: e.target.value as React.CSSProperties["mixBlendMode"] })
//                   }
//                 >
//                   {blendModes.map((m) => (
//                     <option key={m} value={m}>
//                       {m}
//                     </option>
//                   ))}
//                 </select>

//                 <div className="effect-grid">
//                   {[
//                     ["Forest", "#203c37"],
//                     ["Emerald", "#2e7d5b"],
//                     ["Mint", "#86efac"],
//                     ["Sage", "#78c27b"],
//                   ].map(([n, c]) => (
//                     <button
//                       key={n}
//                       style={{
//                         background: c,
//                         color: c === "#203c37" || c === "#2e7d5b" ? "#ffffff" : "#14201c",
//                       }}
//                       onClick={() => applyColorToSelection(c)}
//                     >
//                       {n}
//                     </button>
//                   ))}
//                 </div>

//                 <button
//                   className="wide-button"
//                   onClick={() =>
//                     change(
//                       items.map((i) => {
//                         if (!selected.includes(i.id)) return i;
//                         const v = i.type === "text" ? i.color : i.fill;
//                         if (!v?.match(/^#[0-9a-f]{6}$/i)) return i;
//                         const c =
//                           "#" + (0xffffff ^ parseInt(v.slice(1), 16)).toString(16).padStart(6, "0");
//                         return { ...i, ...(i.type === "text" ? { color: c } : { fill: c }) };
//                       }),
//                     )
//                   }
//                 >
//                   Invert selected colors
//                 </button>
//               </>
//             ) : modal === "position" || modal === "actions" ? (
//               <div className="dialog-actions">
//                 <button
//                   onClick={() => {
//                     update({ zIndex: nextZIndex });
//                     setModal("");
//                   }}
//                 >
//                   Bring to front (+Z)
//                 </button>
//                 <button
//                   onClick={() => {
//                     update({ zIndex: 1 });
//                     setModal("");
//                   }}
//                 >
//                   Send to back (Z:1)
//                 </button>
//                 <button
//                   onClick={() => {
//                     adjustLayerZ(1);
//                     setModal("");
//                   }}
//                 >
//                   Layer forward (+1)
//                 </button>
//                 <button
//                   onClick={() => {
//                     adjustLayerZ(-1);
//                     setModal("");
//                   }}
//                 >
//                   Layer backward (−1)
//                 </button>
//                 <button
//                   onClick={() => {
//                     update({ group: undefined });
//                     setModal("");
//                   }}
//                 >
//                   Ungroup selection
//                 </button>
//                 <button
//                   onClick={() => {
//                     duplicate();
//                     setModal("");
//                   }}
//                 >
//                   Copy selection
//                 </button>
//                 <button
//                   onClick={() => {
//                     paste();
//                     setModal("");
//                   }}
//                 >
//                   Paste
//                 </button>
//               </div>
//             ) : modal === "resize" ? (
//               <>
//                 <p>
//                   Increase or decrease the artboard size. Elements stay untouched unless you opt to
//                   scale them.
//                 </p>
//                 {dimensionControls()}
//                 <label className="setup-checkbox">
//                   <input
//                     type="checkbox"
//                     checked={scaleContent}
//                     onChange={(e) => setScaleContent(e.target.checked)}
//                   />{" "}
//                   Scale existing elements with the artboard
//                 </label>
//                 <div className="resize-summary">
//                   Current: {artboard.width} × {artboard.height} px → {dimensions.width || "—"} ×{" "}
//                   {dimensions.height || "—"} px
//                 </div>
//                 <button
//                   className="primary create-project-submit"
//                   disabled={!validDimensions()}
//                   onClick={() => {
//                     change(
//                       scaleContent
//                         ? items.map((i) => ({
//                             ...i,
//                             x: (i.x * dimensions.width) / artboard.width,
//                             y: (i.y * dimensions.height) / artboard.height,
//                             w: (i.w * dimensions.width) / artboard.width,
//                             h: (i.h * dimensions.height) / artboard.height,
//                             size: i.size
//                               ? i.size *
//                                 Math.min(
//                                   dimensions.width / artboard.width,
//                                   dimensions.height / artboard.height,
//                                 )
//                               : undefined,
//                           }))
//                         : items,
//                     );
//                     setArtboard({ ...dimensions });
//                     fitBoard(dimensions);
//                     setModal("");
//                     notify("Artboard resized");
//                   }}
//                 >
//                   Apply size
//                 </button>
//               </>
//             ) : (
//               <div className="dialog-actions">
//                 <button
//                   onClick={() => {
//                     setShowGrid(!showGrid);
//                     setModal("");
//                   }}
//                 >
//                   {showGrid ? "Hide" : "Show"} alignment grid
//                 </button>
//                 <button
//                   onClick={() => {
//                     setShowGuides(!showGuides);
//                     setModal("");
//                   }}
//                 >
//                   {showGuides ? "Hide" : "Show"} center guides
//                 </button>
//                 <button
//                   onClick={() => {
//                     setModal("shortcuts");
//                   }}
//                 >
//                   View all keyboard shortcuts
//                 </button>
//                 <button
//                   onClick={() => {
//                     setDark(!dark);
//                     setModal("");
//                   }}
//                 >
//                   Switch to {dark ? "light" : "dark"} theme
//                 </button>
//               </div>
//             )}
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }






import React, { useEffect, useMemo, useRef, useState } from "react";

type ButtonVariant = "solid" | "outline" | "pill" | "ghost" | "badge";
type MockupStyle = "laptop" | "phone" | "badge" | "panel";
type BgFitMode = "cover" | "contain" | "stretch" | "tile";

type CropRect = {
  x: number;
  y: number;
  w: number;
  h: number;
};

type CropHandle = "move" | "n" | "s" | "e" | "w" | "ne" | "nw" | "se" | "sw";
type ResizeHandle = "n" | "s" | "e" | "w" | "ne" | "nw" | "se" | "sw";

type Item = {
  id: string;
  type: string;
  x: number;
  y: number;
  w: number;
  h: number;
  zIndex?: number;
  text?: string;
  textBg?: string;
  fill: string;
  color?: string;
  size?: number;
  rotation?: number;
  opacity?: number;
  font?: string;
  group?: string;
  locked?: boolean;
  hidden?: boolean;
  weight?: number;
  italic?: boolean;
  align?: "left" | "center" | "right";
  lineHeight?: number;
  textShadow?: string;
  letterSpacing?: number;
  blur?: number;
  vignette?: number;
  brightness?: number;
  contrast?: number;
  saturation?: number;
  hueRotate?: number;
  flipX?: boolean;
  flipY?: boolean;
  crop?: CropRect;
  buttonVariant?: ButtonVariant;
  buttonRadius?: number;
  borderColor?: string;
  borderWidth?: number;
  hoverFill?: string;
  hoverColor?: string;
  buttonIcon?: string;
  buttonSubtext?: string;
  disabledState?: boolean;
  duotoneShadow?: string;
  duotoneHighlight?: string;
  blendMode?: React.CSSProperties["mixBlendMode"];
  folder?: string;
  assetName?: string;
  fileMeta?: { name: string; size: number; mime: string };
  mockupStyle?: MockupStyle;
  points?: Array<{ x: number; y: number }>;
};

type PageData = {
  id: string;
  title: string;
  items: Item[];
  background: string;
  bgImage?: string;
  bgFit?: BgFitMode;
  bgOpacity?: number;
};

type SnapLine = {
  axis: "x" | "y";
  pos: number;
  from: number;
  to: number;
};

const DEFAULT_CROP: CropRect = { x: 0, y: 0, w: 100, h: 100 };
const DEFAULT_GREEN = "#2e7d5b";

const colors = [
  "#2e7d5b",
  "#459b6d",
  "#78c27b",
  "#d9f889",
  "#203c37",
  "#14532d",
  "#f5f5ed",
  "#8bbcb0",
];

const duotonePresets = [
  { name: "Emerald & Lime", shadow: "#1b4332", highlight: "#95d5b2" },
  { name: "Forest & Mint", shadow: "#203c37", highlight: "#d9f889" },
  { name: "Pine & Sage", shadow: "#14532d", highlight: "#86efac" },
  { name: "Teal & Ice", shadow: "#163832", highlight: "#b9c8ee" },
];

const photoPresets = [
  {
    name: "Crisp Green",
    patch: { brightness: 105, contrast: 112, saturation: 120, hueRotate: 12, blur: 0 },
  },
  {
    name: "High Contrast",
    patch: { brightness: 102, contrast: 135, saturation: 110, hueRotate: 0, blur: 0 },
  },
  {
    name: "Soft Matte",
    patch: { brightness: 108, contrast: 88, saturation: 85, hueRotate: 0, blur: 0 },
  },
  {
    name: "Cool Lab",
    patch: { brightness: 100, contrast: 108, saturation: 92, hueRotate: -18, blur: 0 },
  },
];

const textShadowPresets = [
  { label: "None", value: undefined },
  { label: "Soft Glow", value: "0 0 18px rgba(134, 239, 172, 0.55)" },
  { label: "Drop Shadow", value: "0 4px 14px rgba(0, 0, 0, 0.45)" },
  { label: "Crisp Lift", value: "0 2px 0 rgba(20, 83, 45, 0.85)" },
];

const blendModes: Array<NonNullable<React.CSSProperties["mixBlendMode"]>> = [
  "normal",
  "multiply",
  "screen",
  "overlay",
  "darken",
  "lighten",
  "color-dodge",
  "color-burn",
  "hard-light",
  "soft-light",
  "difference",
  "exclusion",
];

const uid = () => Math.random().toString(36).slice(2, 10);

type Board = { width: number; height: number };
type Scene = {
  items: Item[];
  background: string;
  bgImage?: string;
  bgFit?: BgFitMode;
  bgOpacity?: number;
  artboard: Board;
  pages?: PageData[];
  activePageId?: string;
};
type SavedProject = Scene & { id: string; name: string };

const presets = [
  { name: "Social post", width: 1080, height: 1080 },
  { name: "Presentation", width: 1920, height: 1080 },
  { name: "Story", width: 1080, height: 1920 },
  { name: "Landscape", width: 800, height: 580 },
  { name: "A4 portrait", width: 794, height: 1123 },
];

type TemplateDef = {
  id: string;
  name: string;
  description: string;
  background: string;
  buildItems: (w: number, h: number) => Item[];
};

function buildBrandVisionItems(w: number, h: number): Item[] {
  const sx = w / 800;
  const sy = h / 580;
  const s = Math.min(sx, sy);
  return [
    {
      id: uid(),
      type: "circle",
      x: Math.round(430 * sx),
      y: Math.round(55 * sy),
      w: Math.round(310 * s),
      h: Math.round(310 * s),
      zIndex: 1,
      fill: "#d9f889",
      folder: "Brand",
    },
    {
      id: uid(),
      type: "circle",
      x: Math.round(485 * sx),
      y: Math.round(110 * sy),
      w: Math.round(200 * s),
      h: Math.round(200 * s),
      zIndex: 2,
      fill: "#459b6d",
      folder: "Brand",
    },
    {
      id: uid(),
      type: "circle",
      x: Math.round(535 * sx),
      y: Math.round(160 * sy),
      w: Math.round(100 * s),
      h: Math.round(100 * s),
      zIndex: 3,
      fill: "#14532d",
      folder: "Brand",
    },
    {
      id: uid(),
      type: "text",
      x: Math.round(52 * sx),
      y: Math.round(56 * sy),
      w: Math.round(340 * sx),
      h: 26,
      zIndex: 4,
      text: "C&S ELECTRIC  /  BRAND VISION",
      fill: "transparent",
      color: "#86efac",
      size: Math.max(10, Math.round(11 * s)),
      letterSpacing: 1.5,
      folder: "Copy",
    },
    {
      id: uid(),
      type: "text",
      x: Math.round(50 * sx),
      y: Math.round(118 * sy),
      w: Math.round(420 * sx),
      h: Math.round(170 * sy),
      zIndex: 5,
      text: "Powering\nwhat’s next.",
      fill: "transparent",
      color: "#f6f7ed",
      size: Math.max(24, Math.round(62 * s)),
      weight: 700,
      lineHeight: 1.05,
      folder: "Copy",
    },
    {
      id: uid(),
      type: "text",
      x: Math.round(52 * sx),
      y: Math.round(308 * sy),
      w: Math.round(340 * sx),
      h: 64,
      zIndex: 6,
      text: "Smart energy systems, precision testing,\nand sustainable industrial innovation.",
      fill: "transparent",
      color: "#c8dfd0",
      size: Math.max(12, Math.round(15 * s)),
      lineHeight: 1.4,
      folder: "Copy",
    },
    {
      id: uid(),
      type: "button",
      x: Math.round(52 * sx),
      y: Math.round(405 * sy),
      w: Math.round(196 * s),
      h: Math.round(46 * s),
      zIndex: 7,
      text: "Explore Solutions",
      fill: "#2e7d5b",
      color: "#ffffff",
      size: 13,
      buttonVariant: "solid",
      buttonRadius: 8,
      borderColor: "#86efac",
      borderWidth: 1,
      buttonIcon: "↗",
      hoverFill: "#246649",
      hoverColor: "#ffffff",
      folder: "CTA",
    },
  ];
}

function buildSummerEssentialsItems(w: number, h: number): Item[] {
  const sx = w / 800;
  const sy = h / 580;
  const s = Math.min(sx, sy);
  return [
    {
      id: uid(),
      type: "rect",
      x: Math.round(48 * sx),
      y: Math.round(48 * sy),
      w: Math.round(330 * sx),
      h: Math.round(480 * sy),
      zIndex: 1,
      fill: "#2e7d5b",
      folder: "Brand",
    },
    {
      id: uid(),
      type: "circle",
      x: Math.round(430 * sx),
      y: Math.round(70 * sy),
      w: Math.round(280 * s),
      h: Math.round(280 * s),
      zIndex: 2,
      fill: "#78c27b",
      folder: "Brand",
    },
    {
      id: uid(),
      type: "text",
      x: Math.round(74 * sx),
      y: Math.round(90 * sy),
      w: Math.round(280 * sx),
      h: 28,
      zIndex: 3,
      text: "FRESH FIELD COLLECTION",
      fill: "transparent",
      color: "#d9f889",
      size: Math.max(10, Math.round(11 * s)),
      letterSpacing: 1.5,
      folder: "Copy",
    },
    {
      id: uid(),
      type: "text",
      x: Math.round(74 * sx),
      y: Math.round(140 * sy),
      w: Math.round(285 * sx),
      h: 180,
      zIndex: 4,
      text: "Summer.\nA new\nenergy.",
      fill: "transparent",
      color: "#ffffff",
      size: Math.max(22, Math.round(52 * s)),
      weight: 700,
      lineHeight: 1.08,
      folder: "Copy",
    },
    {
      id: uid(),
      type: "button",
      x: Math.round(74 * sx),
      y: Math.round(430 * sy),
      w: Math.round(176 * s),
      h: 44,
      zIndex: 5,
      text: "View Highlights",
      fill: "#d9f889",
      color: "#14532d",
      size: 13,
      buttonVariant: "pill",
      buttonRadius: 999,
      borderColor: "#d9f889",
      borderWidth: 1,
      buttonIcon: "→",
      folder: "CTA",
    },
    {
      id: uid(),
      type: "mockup",
      x: Math.round(430 * sx),
      y: Math.round(370 * sy),
      w: Math.round(310 * sx),
      h: Math.round(158 * sy),
      zIndex: 6,
      fill: "#14532d",
      color: "#d9f889",
      text: "CAMPAIGN PREVIEW\nQ2–Q3 Field Kit",
      size: 14,
      mockupStyle: "panel",
      buttonRadius: 12,
      assetName: "Campaign Panel",
      folder: "Mockups",
    },
  ];
}

function buildAnnualReportItems(w: number, h: number): Item[] {
  const sx = w / 800;
  const sy = h / 580;
  const s = Math.min(sx, sy);
  const bars = [95, 145, 120, 185, 220].map((bh, idx) => ({
    id: uid(),
    type: "rect",
    x: Math.round((430 + idx * 62) * sx),
    y: Math.round((460 - bh) * sy),
    w: Math.max(20, Math.round(42 * sx)),
    h: Math.round(bh * sy),
    zIndex: 2 + idx,
    fill: idx === 4 ? "#d9f889" : idx % 2 === 0 ? "#459b6d" : "#2e7d5b",
    folder: "Brand",
  }));

  return [
    {
      id: uid(),
      type: "text",
      x: Math.round(52 * sx),
      y: Math.round(64 * sy),
      w: Math.round(320 * sx),
      h: 24,
      zIndex: 1,
      text: "ANNUAL PERFORMANCE SUMMARY",
      fill: "transparent",
      color: "#86efac",
      size: Math.max(10, Math.round(11 * s)),
      letterSpacing: 1.4,
      folder: "Copy",
    },
    {
      id: uid(),
      type: "text",
      x: Math.round(52 * sx),
      y: Math.round(116 * sy),
      w: Math.round(350 * sx),
      h: 160,
      zIndex: 2,
      text: "A year of\npossibilities.",
      fill: "transparent",
      color: "#f6f7ed",
      size: Math.max(22, Math.round(54 * s)),
      weight: 700,
      lineHeight: 1.08,
      folder: "Copy",
    },
    {
      id: uid(),
      type: "text",
      x: Math.round(52 * sx),
      y: Math.round(295 * sy),
      w: Math.round(320 * sx),
      h: 70,
      zIndex: 3,
      text: "Operational throughput, quality benchmarks, and R&D milestones across product lines.",
      fill: "transparent",
      color: "#c8dfd0",
      size: Math.max(12, Math.round(14 * s)),
      lineHeight: 1.45,
      folder: "Copy",
    },
    ...bars,
  ];
}

function buildTestJigTemplateItems(w: number, h: number): Item[] {
  const sx = w / 800;
  const sy = h / 580;
  return [
    {
      id: uid(),
      type: "rect",
      x: Math.round(36 * sx),
      y: Math.round(36 * sy),
      w: Math.round(728 * sx),
      h: Math.round(64 * sy),
      zIndex: 1,
      fill: "#2e7d5b",
      folder: "Layout",
    },
    {
      id: uid(),
      type: "text",
      x: Math.round(56 * sx),
      y: Math.round(54 * sy),
      w: Math.round(480 * sx),
      h: 30,
      zIndex: 2,
      text: "EM_TEST_ZIG_GUI  •  RELAY & JIG CONSOLE",
      fill: "transparent",
      color: "#ffffff",
      size: 16,
      weight: 700,
      folder: "Copy",
    },
    {
      id: uid(),
      type: "mockup",
      x: Math.round(36 * sx),
      y: Math.round(124 * sy),
      w: Math.round(350 * sx),
      h: Math.round(240 * sy),
      zIndex: 3,
      fill: "#14532d",
      color: "#d9f889",
      text: "JIG CHANNEL MONITOR\nCH-01 TO CH-08 • NOMINAL",
      size: 14,
      mockupStyle: "panel",
      buttonRadius: 10,
      assetName: "Channel Panel",
      folder: "Mockups",
    },
    {
      id: uid(),
      type: "mockup",
      x: Math.round(414 * sx),
      y: Math.round(124 * sy),
      w: Math.round(350 * sx),
      h: Math.round(240 * sy),
      zIndex: 4,
      fill: "#1b4332",
      color: "#86efac",
      text: "COIL PICKUP & DROP TIMING\nPASS RATE: 99.6%",
      size: 14,
      mockupStyle: "laptop",
      buttonRadius: 10,
      assetName: "Timing Scope",
      folder: "Mockups",
    },
    {
      id: uid(),
      type: "button",
      x: Math.round(36 * sx),
      y: Math.round(396 * sy),
      w: 190,
      h: 46,
      zIndex: 5,
      text: "Start Test Cycle",
      fill: "#2e7d5b",
      color: "#ffffff",
      size: 13,
      buttonVariant: "solid",
      buttonRadius: 8,
      buttonIcon: "▶",
      folder: "CTA",
    },
    {
      id: uid(),
      type: "button",
      x: Math.round(244 * sx),
      y: Math.round(396 * sy),
      w: 190,
      h: 46,
      zIndex: 6,
      text: "Export Log JSON",
      fill: "transparent",
      color: "#86efac",
      size: 13,
      buttonVariant: "outline",
      buttonRadius: 8,
      borderColor: "#86efac",
      borderWidth: 1.5,
      buttonIcon: "↓",
      folder: "CTA",
    },
  ];
}

const templates: TemplateDef[] = [
  {
    id: "blank",
    name: "Blank project",
    description: "A fresh start. All yours.",
    background: "#ffffff",
    buildItems: () => [],
  },
  {
    id: "0",
    name: "Brand vision",
    description: "A bold corporate campaign",
    background: "#1b3a32",
    buildItems: buildBrandVisionItems,
  },
  {
    id: "1",
    name: "Summer essentials",
    description: "Fresh green tones & cards",
    background: "#eef8f1",
    buildItems: buildSummerEssentialsItems,
  },
  {
    id: "2",
    name: "Annual report",
    description: "Metrics & performance bars",
    background: "#16302a",
    buildItems: buildAnnualReportItems,
  },
  {
    id: "3",
    name: "Test Jig Console",
    description: "Industrial test dashboard layout",
    background: "#0f241f",
    buildItems: buildTestJigTemplateItems,
  },
];

const initial: Item[] = buildBrandVisionItems(800, 580);

const paths: Record<string, React.ReactNode> = {
  grid: (
    <>
      <rect x="3" y="3" width="7" height="7" rx="1" />
      <rect x="14" y="3" width="7" height="7" rx="1" />
      <rect x="3" y="14" width="7" height="7" rx="1" />
      <rect x="14" y="14" width="7" height="7" rx="1" />
    </>
  ),
  shape: (
    <>
      <rect x="3" y="3" width="10" height="10" rx="2" />
      <circle cx="15.5" cy="15.5" r="6" />
    </>
  ),
  text: (
    <>
      <path d="M4 5h16M12 5v15M8 20h8" />
    </>
  ),
  image: (
    <>
      <rect x="3" y="3" width="18" height="18" rx="3" />
      <circle cx="8" cy="8" r="1.5" />
      <path d="m3 17 6-6 5 5 3-3 4 4" />
    </>
  ),
  upload: (
    <>
      <path d="M12 16V3m-5 5 5-5 5 5M4 15v6h16v-6" />
    </>
  ),
  folder: <path d="M3 6h7l2 3h9v12H3z" />,
  pen: (
    <>
      <path d="m4 16 12-12 4 4L8 20l-5 1zM14 6l4 4" />
    </>
  ),
  chart: (
    <>
      <path d="M3 3v18h18M7 16v-5m5 5V6m5 10V9" />
    </>
  ),
  layers: (
    <>
      <path d="m12 3 10 5-10 5L2 8zm-9 10 9 5 9-5M3 18l9 5 9-5" />
    </>
  ),
  arrow: <path d="m5 3 14 10-7 1-3 7z" />,
  undo: <path d="M8 4 3 9l5 5M3 9h11a7 7 0 0 1 0 14" />,
  redo: <path d="m16 4 5 5-5 5m5-5H10a7 7 0 0 0 0 14" />,
  down: <path d="m7 10 5 5 5-5" />,
  plus: <path d="M12 5v14M5 12h14" />,
  check: <path d="m5 12 4 4L19 6" />,
  search: (
    <>
      <circle cx="10" cy="10" r="6" />
      <path d="m15 15 6 6" />
    </>
  ),
  sun: (
    <>
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1 1m12 12 1 1M5 19l1-1M18 6l1-1" />
    </>
  ),
  moon: <path d="M20 15A9 9 0 0 1 9 4a9 9 0 1 0 11 11z" />,
  download: <path d="M12 3v13m-5-5 5 5 5-5M4 17v4h16v-4" />,
  more: (
    <>
      <circle cx="5" cy="12" r="1" />
      <circle cx="12" cy="12" r="1" />
      <circle cx="19" cy="12" r="1" />
    </>
  ),
  trash: (
    <>
      <path d="M4 6h16M9 6V3h6v3M6 6l1 15h10l1-15M10 10v7m4-7v7" />
    </>
  ),
  copy: (
    <>
      <rect x="8" y="8" width="13" height="13" rx="2" />
      <path d="M16 4H4v12" />
    </>
  ),
  lock: (
    <>
      <rect x="5" y="10" width="14" height="11" rx="2" />
      <path d="M8 10V6a4 4 0 0 1 8 0v4" />
    </>
  ),
  eye: (
    <>
      <path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12Z" />
      <circle cx="12" cy="12" r="3" />
    </>
  ),
  align: <path d="M4 3v18M8 6h12v4H8zm0 9h8v4H8z" />,
  rotate: (
    <>
      <path d="M4 9a8 8 0 1 1 0 6M4 3v6h6" />
    </>
  ),
  help: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M9 8a3 3 0 0 1 6 1c0 2-3 2-3 5m0 3h.01" />
    </>
  ),
  expand: <path d="M9 3H3v6m12-6h6v6M3 15v6h6m12-6v6h-6" />,
  close: <path d="m6 6 12 12M18 6 6 18" />,
};

function Icon({ name, size = 18 }: { name: string; size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {paths[name] || paths.shape}
    </svg>
  );
}

const fonts = [
  "Inter",
  "Arial",
  "Georgia",
  "Verdana",
  "Helvetica",
  "Times New Roman",
  "Courier New",
  "Trebuchet MS",
  "Impact",
  "Palatino",
  "Garamond",
  "Bookman",
  "Tahoma",
  "Lucida Console",
  "Arial Black",
  ..."Roboto|Open Sans|Lato|Montserrat|Poppins|Oswald|Raleway|Merriweather|Nunito|Playfair Display|Ubuntu|Rubik|Work Sans|Lora|Fira Sans|Quicksand|Barlow|Mulish|PT Sans|PT Serif|Karla|DM Sans|DM Serif Display|Manrope|Space Grotesk|Space Mono|Bebas Neue|Anton|Archivo|Archivo Black|Arimo|Asap|Assistant|Bitter|Bree Serif|Cabin|Cairo|Cardo|Catamaran|Caveat|Chivo|Comfortaa|Cormorant Garamond|Crimson Text|Dancing Script|Dosis|EB Garamond|Exo|Exo 2|Figtree|Fira Code|Fjalla One|Fraunces|Gelasio|Glegoo|Heebo|Hind|IBM Plex Sans|IBM Plex Serif|IBM Plex Mono|Inconsolata|Indie Flower|Josefin Sans|Josefin Slab|Jost|Kanit|Kaushan Script|Libre Baskerville|Libre Franklin|Literata|Lobster|M PLUS Rounded 1c|Mada|Maven Pro|Mukta|Nanum Gothic|Newsreader|Noticia Text|Noto Sans|Noto Serif|Nunito Sans|Old Standard TT|Overpass|Oxygen|Pacifico|Passion One|Patua One|Permanent Marker|Philosopher|Plus Jakarta Sans|Prata|Prompt|Public Sans|Questrial|Rajdhani|Red Hat Display|Righteous|Roboto Condensed|Roboto Mono|Roboto Slab|Rokkitt|Rowdies|Russo One|Sacramento|Saira|Satisfy|Shadows Into Light|Signika|Slabo 27px|Source Code Pro|Source Sans 3|Source Serif 4|Spectral|Syne|Teko|Titillium Web|Urbanist|Varela Round|Vollkorn|Yanone Kaffeesatz|Zilla Slab".split(
    "|",
  ),
];

function stored<T>(key: string, fallback: T): T {
  try {
    return JSON.parse(localStorage.getItem(key) || "null") ?? fallback;
  } catch {
    return fallback;
  }
}

function validBoard(value: Board | undefined): Board {
  return value &&
    Number.isFinite(value.width) &&
    Number.isFinite(value.height) &&
    value.width >= 64 &&
    value.height >= 64 &&
    value.width <= 8000 &&
    value.height <= 8000
    ? value
    : { width: 800, height: 580 };
}

function buildFilterStyle(item: Item): string {
  const parts = [
    `blur(${item.blur || 0}px)`,
    `brightness(${item.brightness ?? 100}%)`,
    `contrast(${item.contrast ?? 100}%)`,
    `saturate(${item.saturation ?? 100}%)`,
    `hue-rotate(${item.hueRotate || 0}deg)`,
  ];
  if (item.duotoneShadow || item.duotoneHighlight) {
    parts.push("grayscale(100%)");
  }
  return parts.join(" ");
}

function buildTransformStyle(item: Item): string {
  const sx = item.flipX ? -1 : 1;
  const sy = item.flipY ? -1 : 1;
  return `rotate(${item.rotation || 0}deg) scale(${sx}, ${sy})`;
}

function getCropClipPath(item: Item, cropModeActive: boolean): string | undefined {
  if (cropModeActive) return undefined;
  if (item.type === "triangle") return "polygon(50% 0,100% 100%,0 100%)";
  if (item.type === "diamond") return "polygon(50% 0,100% 50%,50% 100%,0 50%)";
  if (item.crop) {
    const { x, y, w, h } = item.crop;
    const right = Math.max(0, 100 - (x + w));
    const bottom = Math.max(0, 100 - (y + h));
    return `inset(${y}% ${right}% ${bottom}% ${x}%)`;
  }
  return undefined;
}

function getBackgroundLayerStyle(
  bgImage: string | undefined,
  bgFit: BgFitMode,
  bgOpacity: number,
): React.CSSProperties {
  if (!bgImage) return { display: "none" };
  const alpha = Math.max(0, Math.min(1, bgOpacity / 100));
  const base: React.CSSProperties = {
    position: "absolute",
    inset: 0,
    backgroundImage: `url("${bgImage}")`,
    opacity: alpha,
    pointerEvents: "none",
    zIndex: 0,
  };

  if (bgFit === "tile") {
    return {
      ...base,
      backgroundRepeat: "repeat",
      backgroundSize: "240px 240px",
      backgroundPosition: "0 0",
    };
  }
  if (bgFit === "stretch") {
    return {
      ...base,
      backgroundRepeat: "no-repeat",
      backgroundSize: "100% 100%",
      backgroundPosition: "0 0",
    };
  }
  if (bgFit === "contain") {
    return {
      ...base,
      backgroundRepeat: "no-repeat",
      backgroundSize: "contain",
      backgroundPosition: "center center",
    };
  }
  return {
    ...base,
    backgroundRepeat: "no-repeat",
    backgroundSize: "cover",
    backgroundPosition: "center center",
  };
}

function wrapTextToWidth(
  rawText: string,
  maxWidth: number,
  fontSize: number,
  letterSpacing = 0,
): string[] {
  const avgCharWidth = Math.max(4, fontSize * 0.52 + letterSpacing);
  const maxChars = Math.max(1, Math.floor(maxWidth / avgCharWidth));
  const paragraphs = rawText.split("\n");
  const wrapped: string[] = [];

  for (const para of paragraphs) {
    if (!para.trim()) {
      wrapped.push("");
      continue;
    }
    const words = para.split(/\s+/);
    let current = "";
    for (const word of words) {
      if (!current) {
        if (word.length <= maxChars) {
          current = word;
        } else {
          for (let i = 0; i < word.length; i += maxChars) {
            const chunk = word.slice(i, i + maxChars);
            if (i + maxChars >= word.length) current = chunk;
            else wrapped.push(chunk);
          }
        }
      } else if (`${current} ${word}`.length <= maxChars) {
        current = `${current} ${word}`;
      } else {
        wrapped.push(current);
        if (word.length <= maxChars) {
          current = word;
        } else {
          current = "";
          for (let i = 0; i < word.length; i += maxChars) {
            const chunk = word.slice(i, i + maxChars);
            if (i + maxChars >= word.length) current = chunk;
            else wrapped.push(chunk);
          }
        }
      }
    }
    if (current) wrapped.push(current);
  }

  return wrapped.length ? wrapped : [""];
}

function computeSnapGuides(
  movingBoxes: Array<{ id: string; x: number; y: number; w: number; h: number }>,
  otherItems: Item[],
  board: Board,
  threshold = 6,
): { dxSnap: number; dySnap: number; guides: SnapLine[] } {
  const guides: SnapLine[] = [];
  if (!movingBoxes.length) return { dxSnap: 0, dySnap: 0, guides };

  const selLeft = Math.min(...movingBoxes.map((b) => b.x));
  const selRight = Math.max(...movingBoxes.map((b) => b.x + b.w));
  const selCx = (selLeft + selRight) / 2;

  const selTop = Math.min(...movingBoxes.map((b) => b.y));
  const selBottom = Math.max(...movingBoxes.map((b) => b.y + b.h));
  const selCy = (selTop + selBottom) / 2;

  const xTargets: Array<{ val: number; from: number; to: number }> = [
    { val: 0, from: 0, to: board.height },
    { val: board.width / 2, from: 0, to: board.height },
    { val: board.width, from: 0, to: board.height },
  ];
  const yTargets: Array<{ val: number; from: number; to: number }> = [
    { val: 0, from: 0, to: board.width },
    { val: board.height / 2, from: 0, to: board.width },
    { val: board.height, from: 0, to: board.width },
  ];

  otherItems.forEach((o) => {
    if (o.hidden) return;
    xTargets.push(
      { val: o.x, from: Math.min(selTop, o.y), to: Math.max(selBottom, o.y + o.h) },
      { val: o.x + o.w / 2, from: Math.min(selTop, o.y), to: Math.max(selBottom, o.y + o.h) },
      { val: o.x + o.w, from: Math.min(selTop, o.y), to: Math.max(selBottom, o.y + o.h) },
    );
    yTargets.push(
      { val: o.y, from: Math.min(selLeft, o.x), to: Math.max(selRight, o.x + o.w) },
      { val: o.y + o.h / 2, from: Math.min(selLeft, o.x), to: Math.max(selRight, o.x + o.w) },
      { val: o.y + o.h, from: Math.min(selLeft, o.x), to: Math.max(selRight, o.x + o.w) },
    );
  });

  let bestDx = 0;
  let bestDxDist = threshold + 1;
  for (const cand of [selLeft, selCx, selRight]) {
    for (const t of xTargets) {
      const dist = Math.abs(t.val - cand);
      if (dist <= threshold && dist < bestDxDist) {
        bestDxDist = dist;
        bestDx = t.val - cand;
      }
    }
  }

  let bestDy = 0;
  let bestDyDist = threshold + 1;
  for (const cand of [selTop, selCy, selBottom]) {
    for (const t of yTargets) {
      const dist = Math.abs(t.val - cand);
      if (dist <= threshold && dist < bestDyDist) {
        bestDyDist = dist;
        bestDy = t.val - cand;
      }
    }
  }

  const finalLeft = selLeft + bestDx;
  const finalCx = selCx + bestDx;
  const finalRight = selRight + bestDx;
  const finalTop = selTop + bestDy;
  const finalCy = selCy + bestDy;
  const finalBottom = selBottom + bestDy;

  for (const t of xTargets) {
    if (
      Math.abs(t.val - finalLeft) < 0.5 ||
      Math.abs(t.val - finalCx) < 0.5 ||
      Math.abs(t.val - finalRight) < 0.5
    ) {
      guides.push({
        axis: "x",
        pos: t.val,
        from: Math.min(t.from, finalTop),
        to: Math.max(t.to, finalBottom),
      });
    }
  }

  for (const t of yTargets) {
    if (
      Math.abs(t.val - finalTop) < 0.5 ||
      Math.abs(t.val - finalCy) < 0.5 ||
      Math.abs(t.val - finalBottom) < 0.5
    ) {
      guides.push({
        axis: "y",
        pos: t.val,
        from: Math.min(t.from, finalLeft),
        to: Math.max(t.to, finalRight),
      });
    }
  }

  return { dxSnap: bestDx, dySnap: bestDy, guides };
}

export default function App() {
  const initialStored = useMemo(
    () =>
      stored<Partial<SavedProject & { pages?: PageData[]; activePageId?: string }>>(
        "em-project",
        {},
      ),
    [],
  );

  const [pages, setPages] = useState<PageData[]>(() => {
    if (Array.isArray(initialStored.pages) && initialStored.pages.length > 0) {
      return initialStored.pages.map((p) => ({
        ...p,
        bgFit: p.bgFit || "cover",
        bgOpacity: p.bgOpacity ?? 100,
      }));
    }
    return [
      {
        id: "page-1",
        title: "Page 1",
        items: initialStored.items || initial,
        background: initialStored.background || "#1b3a32",
        bgImage: initialStored.bgImage,
        bgFit: initialStored.bgFit || "cover",
        bgOpacity: initialStored.bgOpacity ?? 100,
      },
    ];
  });

  const [activePageId, setActivePageId] = useState<string>(() => {
    if (initialStored.activePageId) return initialStored.activePageId;
    return initialStored.pages?.[0]?.id || "page-1";
  });

  const currentPage = useMemo(
    () => pages.find((p) => p.id === activePageId) || pages[0],
    [pages, activePageId],
  );

  const items = currentPage.items;
  const background = currentPage.background;
  const bgImage = currentPage.bgImage;
  const bgFit = currentPage.bgFit || "cover";
  const bgOpacity = currentPage.bgOpacity ?? 100;

  function setItems(updater: Item[] | ((prev: Item[]) => Item[])) {
    setPages((prev) =>
      prev.map((p) => {
        if (p.id !== currentPage.id) return p;
        const nextItems = typeof updater === "function" ? updater(p.items) : updater;
        return { ...p, items: nextItems };
      }),
    );
  }

  function setBackground(val: string) {
    setPages((prev) =>
      prev.map((p) => (p.id === currentPage.id ? { ...p, background: val } : p)),
    );
  }

  function setBgImage(val: string | undefined) {
    setPages((prev) =>
      prev.map((p) => (p.id === currentPage.id ? { ...p, bgImage: val } : p)),
    );
  }

  function setBgFit(val: BgFitMode) {
    setPages((prev) =>
      prev.map((p) => (p.id === currentPage.id ? { ...p, bgFit: val } : p)),
    );
  }

  function setBgOpacity(val: number) {
    const clamped = Math.max(0, Math.min(100, val));
    setPages((prev) =>
      prev.map((p) => (p.id === currentPage.id ? { ...p, bgOpacity: clamped } : p)),
    );
  }

  function clearCanvasBackgroundImage() {
    history.current.push(snapshot());
    future.current = [];
    setPages((prev) =>
      prev.map((p) =>
        p.id === currentPage.id ? { ...p, bgImage: undefined, bgOpacity: 100 } : p,
      ),
    );
    notify("Background image removed");
  }

  const [name, setName] = useState(
    () => initialStored.name || "Brand vision — Social campaign",
  );
  const [topTabMenu, setTopTabMenu] = useState<
    "Design" | "Pages" | "Alignment" | "Assets" | "Export"
  >("Design");

  const [pendingBgDrop, setPendingBgDrop] = useState<{
    src: string;
    name: string;
    x: number;
    y: number;
    title: string;
    fit: BgFitMode;
    opacity: number;
  } | null>(null);

  const [selected, setSelected] = useState<string[]>([]);
  const [marquee, setMarquee] = useState<{
    x: number;
    y: number;
    w: number;
    h: number;
  } | null>(null);
  const [snapLines, setSnapLines] = useState<SnapLine[]>([]);
  const [tab, setTab] = useState("Elements");
  const [category, setCategory] = useState("All");
  const [dark, setDark] = useState(() => localStorage.getItem("em-theme") === "dark");
  const [zoom, setZoom] = useState(() =>
    Math.max(
      25,
      Math.min(
        75,
        Math.floor(
          (window.innerWidth -
            (window.innerWidth > 900 ? 590 : window.innerWidth > 640 ? 320 : 120)) /
            8,
        ),
      ),
    ),
  );
  const [tool, setTool] = useState("Select");
  const [cropMode, setCropMode] = useState(false);
  const [cropAspect, setCropAspect] = useState<"free" | "1:1" | "4:3" | "16:9">("free");
  const [isFileDropping, setIsFileDropping] = useState(false);
  const [hoveredButtonId, setHoveredButtonId] = useState<string | null>(null);
  const [brushSize, setBrushSize] = useState(6);
  const [brushColor, setBrushColor] = useState(DEFAULT_GREEN);
  const [showGrid, setShowGrid] = useState(false);
  const [showGuides, setShowGuides] = useState(true);
  const [smartSnap, setSmartSnap] = useState(true);
  const [modal, setModal] = useState("");
  const [search, setSearch] = useState("");
  const [toast, setToast] = useState("");
  const [panel, setPanel] = useState("Design");
  const [inspectorOpen, setInspectorOpen] = useState(false);
  const [libraryOpen, setLibraryOpen] = useState(true);

  const [layDropGap, setLayDropGap] = useState(20);
  const [layDropCols, setLayDropCols] = useState(3);
  const [autoAlignMode, setAutoAlignMode] = useState<
    "left" | "center" | "right" | "top" | "middle" | "bottom"
  >("center");

  const [bulk, setBulk] = useState(
    "Relay Module A1 — Pass\nRelay Module B2 — Pass\nCoil Voltage 24V DC\nContact Resistance 12mΩ",
  );
  const [bulkLayout, setBulkLayout] = useState<"stack" | "grid">("stack");
  const [bulkSize, setBulkSize] = useState(24);
  const [bulkColor, setBulkColor] = useState("#86efac");

  const [folders, setFolders] = useState<string[]>(() =>
    stored("em-folders", ["All Assets", "Brand", "Copy", "CTA", "Layout", "Mockups"]),
  );
  const [activeFolder, setActiveFolder] = useState<string>("All Assets");
  const [newFolderName, setNewFolderName] = useState("");
  const [mediaAssets, setMediaAssets] = useState<
    Array<{ id: string; name: string; src: string; folder: string }>
  >(() => stored("em-media-assets", []));

  const history = useRef<Scene[]>([]),
    future = useRef<Scene[]>([]),
    clipboard = useRef<Item[]>([]),
    drag = useRef<any>(null),
    canvas = useRef<HTMLDivElement>(null),
    upload = useRef<HTMLInputElement>(null),
    replaceBgInput = useRef<HTMLInputElement>(null),
    openFile = useRef<HTMLInputElement>(null);

  const [artboard, setArtboard] = useState<Board>(() => validBoard(initialStored.artboard));
  const [projectId, setProjectId] = useState(() => initialStored.id || uid());
  const [projects, setProjects] = useState<SavedProject[]>(() => stored("em-projects", []));
  const [newTemplate, setNewTemplate] = useState("blank");
  const [newName, setNewName] = useState("Untitled project");
  const [dimensions, setDimensions] = useState<Board>({ width: 800, height: 580 });
  const [lockRatio, setLockRatio] = useState(false);
  const lockedRatio = useRef(800 / 580);
  const [scaleContent, setScaleContent] = useState(false);

  const nextZIndex = useMemo(() => {
    const maxZ = items.reduce((m, it) => Math.max(m, it.zIndex ?? 1), 1);
    return maxZ + 1;
  }, [items]);

  useEffect(() => {
    if (window.innerWidth <= 768) {
      setLibraryOpen(false);
    }
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem("em-folders", JSON.stringify(folders));
    } catch {
      // ignore storage errors
    }
  }, [folders]);

  useEffect(() => {
    try {
      localStorage.setItem("em-media-assets", JSON.stringify(mediaAssets));
    } catch {
      // ignore storage errors
    }
  }, [mediaAssets]);

  function fitBoard(board: Board) {
    const el = canvas.current?.closest(".canvas-workspace");
    const w = el?.clientWidth || window.innerWidth - 330,
      h = el?.clientHeight || 600;
    setZoom(
      Math.max(
        5,
        Math.min(
          125,
          Math.floor(Math.min((w - 60) / board.width, (h - 125) / board.height) * 100),
        ),
      ),
    );
  }

  function addPage(duplicateCurrent = false) {
    const newId = "page-" + uid();
    const pageNumber = pages.length + 1;
    const nextPage: PageData = duplicateCurrent
      ? {
          id: newId,
          title: `${currentPage.title} Copy`,
          items: structuredClone(currentPage.items).map((it) => ({ ...it, id: uid() })),
          background: currentPage.background,
          bgImage: currentPage.bgImage,
          bgFit: currentPage.bgFit || "cover",
          bgOpacity: currentPage.bgOpacity ?? 100,
        }
      : {
          id: newId,
          title: `Page ${pageNumber}`,
          items: [],
          background: currentPage.background || "#1b3a32",
          bgImage: undefined,
          bgFit: "cover",
          bgOpacity: 100,
        };
    setPages((prev) => [...prev, nextPage]);
    setActivePageId(newId);
    setSelected([]);
    notify(duplicateCurrent ? `Duplicated ${currentPage.title}` : `Added ${nextPage.title}`);
  }

  function deletePage(pageId: string) {
    if (pages.length <= 1) {
      notify("At least one page is required");
      return;
    }
    const remaining = pages.filter((p) => p.id !== pageId);
    setPages(remaining);
    if (activePageId === pageId) {
      setActivePageId(remaining[0].id);
      setSelected([]);
    }
    notify("Page removed");
  }

  function openNewProject(id = "blank") {
    const tpl = templates.find((t) => t.id === id) || templates[0];
    setNewTemplate(tpl.id);
    setNewName(tpl.id === "blank" ? "Untitled project" : tpl.name);
    setDimensions({ width: 800, height: 580 });
    setLockRatio(false);
    setModal("new");
  }

  function editDimension(key: "width" | "height", value: number) {
    setDimensions((d) => ({
      ...d,
      [key]: value,
      ...(lockRatio
        ? {
            [key === "width" ? "height" : "width"]: Math.round(
              value * (key === "width" ? 1 / lockedRatio.current : lockedRatio.current),
            ),
          }
        : {}),
    }));
  }

  function validDimensions() {
    return [dimensions.width, dimensions.height].every(
      (v) => Number.isInteger(v) && v >= 64 && v <= 8000,
    );
  }

  function snapshot(): Scene {
    return {
      items: structuredClone(items),
      background,
      bgImage,
      bgFit,
      bgOpacity,
      artboard: { ...artboard },
      pages: structuredClone(pages),
      activePageId,
    };
  }

  function restoreScene(scene: Scene) {
    if (Array.isArray(scene.pages) && scene.pages.length > 0) {
      setPages(
        scene.pages.map((p) => ({
          ...p,
          bgFit: p.bgFit || "cover",
          bgOpacity: p.bgOpacity ?? 100,
        })),
      );
      setActivePageId(scene.activePageId || scene.pages[0].id);
    } else {
      setItems(scene.items);
      setBackground(scene.background);
      setBgImage(scene.bgImage);
      setBgFit(scene.bgFit || "cover");
      setBgOpacity(scene.bgOpacity ?? 100);
    }
    setArtboard(scene.artboard);
    if (scene.artboard.width !== artboard.width || scene.artboard.height !== artboard.height)
      fitBoard(scene.artboard);
  }

  function openProject(project: SavedProject) {
    restoreScene(project);
    setName(project.name);
    setProjectId(project.id);
    setSelected([]);
    history.current = [];
    future.current = [];
    fitBoard(project.artboard);
    notify("Project opened");
  }

  function createProject() {
    if (!validDimensions() || !newName.trim()) return;
    const template = templates.find((t) => t.id === newTemplate) || templates[0];
    const next = template.buildItems(dimensions.width, dimensions.height);
    const firstPageId = "page-" + uid();

    setProjectId(uid());
    setPages([
      {
        id: firstPageId,
        title: "Page 1",
        items: next,
        background: template.background,
        bgImage: undefined,
        bgFit: "cover",
        bgOpacity: 100,
      },
    ]);
    setActivePageId(firstPageId);
    setName(newName.trim());
    setArtboard({ ...dimensions });
    setSelected([]);
    history.current = [];
    future.current = [];
    setModal("");
    setTab("Templates");
    setTool("Select");
    setCropMode(false);
    fitBoard(dimensions);
    notify(`Created "${newName.trim()}"`);
  }

  useEffect(() => {
    const onResize = () => fitBoard(artboard);
    onResize();
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, [artboard.width, artboard.height]);

  const loadedFonts = useRef(new Set<string>());

  useEffect(() => {
    localStorage.setItem("em-theme", dark ? "dark" : "light");
  }, [dark]);

  useEffect(() => {
    items.forEach((i) => {
      if (i.font && fonts.indexOf(i.font) > 14 && !loadedFonts.current.has(i.font)) {
        const link = document.createElement("link");
        link.rel = "stylesheet";
        link.href =
          "https://fonts.googleapis.com/css2?family=" +
          encodeURIComponent(i.font) +
          ":wght@400;700&display=swap";
        document.head.appendChild(link);
        loadedFonts.current.add(i.font);
      }
    });
  }, [items]);

  const active = items.find((i) => selected.includes(i.id));
  const chosen = items.filter((i) => selected.includes(i.id));

  const notify = (s: string) => {
    setToast(s);
    setTimeout(() => setToast(""), 2600);
  };

  function change(next: Item[]) {
    history.current.push(snapshot());
    future.current = [];
    setItems(next);
  }

  function update(p: Partial<Item>) {
    if (!selected.length) return;
    if (selected.length > 1 && ("w" in p || "h" in p)) {
      const anchor = active || items.find((i) => selected.includes(i.id));
      const scaleW = anchor && typeof p.w === "number" && anchor.w > 0 ? p.w / anchor.w : 1;
      const scaleH = anchor && typeof p.h === "number" && anchor.h > 0 ? p.h / anchor.h : 1;
      const originX = anchor ? anchor.x : 0;
      const originY = anchor ? anchor.y : 0;

      change(
        items.map((i) => {
          if (!selected.includes(i.id) || i.locked) return i;
          return {
            ...i,
            ...p,
            x: Math.round(originX + (i.x - originX) * scaleW),
            y: Math.round(originY + (i.y - originY) * scaleH),
            w: Math.max(20, Math.round(i.w * scaleW)),
            h: Math.max(12, Math.round(i.h * scaleH)),
          };
        }),
      );
      return;
    }
    change(items.map((i) => (selected.includes(i.id) ? { ...i, ...p } : i)));
  }

  function adjustLayerZ(delta: number) {
    if (!selected.length) return;
    change(
      items.map((i) => {
        if (!selected.includes(i.id)) return i;
        const currentZ = i.zIndex ?? 1;
        return { ...i, zIndex: Math.max(1, currentZ + delta) };
      }),
    );
    notify(delta > 0 ? "Moved layer forward" : "Moved layer backward");
  }

  function applyLayDrop(
    targetAll = false,
    alignOverride: "left" | "center" | "right" | "top" | "middle" | "bottom" = autoAlignMode,
  ) {
    const targetIds = targetAll ? items.map((i) => i.id) : selected;
    if (!targetIds.length) {
      notify("Select elements or click Auto Align All");
      return;
    }

    const cols = Math.max(1, Math.min(6, layDropCols));
    const gap = Math.max(4, Math.min(120, layDropGap));
    const startX = 40;
    const startY = 40;

    const targetItems = items.filter((i) => targetIds.includes(i.id) && !i.locked);
    const colWidths = Array.from({ length: cols }, () => 0);
    targetItems.forEach((it, idx) => {
      const c = idx % cols;
      colWidths[c] = Math.max(colWidths[c], it.w);
    });

    const rowHeights: number[] = [];
    targetItems.forEach((it, idx) => {
      const r = Math.floor(idx / cols);
      rowHeights[r] = Math.max(rowHeights[r] || 0, it.h);
    });

    const posMap = new Map<string, { x: number; y: number }>();
    targetItems.forEach((it, idx) => {
      const c = idx % cols;
      const r = Math.floor(idx / cols);
      let colX = startX;
      for (let k = 0; k < c; k++) colX += colWidths[k] + gap;
      let rowY = startY;
      for (let m = 0; m < r; m++) rowY += rowHeights[m] + gap;

      let x = colX;
      let y = rowY;
      if (alignOverride === "center") x = colX + (colWidths[c] - it.w) / 2;
      else if (alignOverride === "right") x = colX + (colWidths[c] - it.w);
      else if (alignOverride === "middle") y = rowY + (rowHeights[r] - it.h) / 2;
      else if (alignOverride === "bottom") y = rowY + (rowHeights[r] - it.h);

      posMap.set(it.id, { x: Math.round(x), y: Math.round(y) });
    });

    change(
      items.map((it) => {
        const nextPos = posMap.get(it.id);
        return nextPos ? { ...it, x: nextPos.x, y: nextPos.y } : it;
      }),
    );
    notify(`Auto-aligned ${targetItems.length} elements`);
  }

  function setCanvasBackgroundImage(
    src: string,
    fit: BgFitMode = bgFit,
    opacity: number = bgOpacity,
    bgTitle?: string,
  ) {
    history.current.push(snapshot());
    future.current = [];
    const clampedOpacity = Math.max(0, Math.min(100, opacity));
    setPages((prev) =>
      prev.map((p) =>
        p.id === currentPage.id
          ? {
              ...p,
              title: bgTitle?.trim() ? bgTitle.trim() : p.title,
              bgImage: src,
              bgFit: fit,
              bgOpacity: clampedOpacity,
            }
          : p,
      ),
    );
    notify(`Background image updated (${fit}, ${Math.round(clampedOpacity)}%)`);
  }

  function runBulkCreate() {
    const lines = bulk
      .split("\n")
      .map((l) => l.trim())
      .filter(Boolean)
      .slice(0, 30);
    if (!lines.length) return;

    const batchGroupId = "bulk-" + uid();
    const cols = bulkLayout === "grid" ? 2 : 1;
    const cellW =
      cols === 2
        ? Math.min(340, Math.floor((artboard.width - 120) / 2))
        : Math.min(680, artboard.width - 100);
    const cellH = Math.max(36, Math.round(bulkSize * 1.55));
    const gapX = 24;
    const gapY = 14;
    const baseZ = nextZIndex;

    const next: Item[] = lines.map((line, idx) => {
      const col = idx % cols;
      const row = Math.floor(idx / cols);
      return {
        id: uid(),
        type: "text",
        x: 50 + col * (cellW + gapX),
        y: 50 + row * (cellH + gapY),
        w: cellW,
        h: cellH,
        zIndex: baseZ + idx,
        text: line,
        fill: "transparent",
        color: bulkColor,
        size: bulkSize,
        align: "left",
        group: batchGroupId,
        folder: "Copy",
      };
    });

    change([...items, ...next]);
    setSelected(next.map((i) => i.id));
    setModal("");
    notify(`Created ${next.length} text elements`);
  }

  function updateCropFromPixels(pxPatch: {
    width?: number;
    height?: number;
    posX?: number;
    posY?: number;
  }) {
    if (!active) return;
    const c: CropRect = { ...DEFAULT_CROP, ...(active.crop || {}) };
    const curWpx = (c.w / 100) * Math.max(1, active.w);
    const curHpx = (c.h / 100) * Math.max(1, active.h);
    const curXpx = (c.x / 100) * Math.max(1, active.w);
    const curYpx = (c.y / 100) * Math.max(1, active.h);

    const nextWpx = Math.max(
      Math.max(12, active.w * 0.1),
      Math.min(active.w, pxPatch.width ?? curWpx),
    );
    const nextHpx = Math.max(
      Math.max(12, active.h * 0.1),
      Math.min(active.h, pxPatch.height ?? curHpx),
    );
    const nextXpx = Math.max(0, Math.min(active.w - nextWpx, pxPatch.posX ?? curXpx));
    const nextYpx = Math.max(0, Math.min(active.h - nextHpx, pxPatch.posY ?? curYpx));

    update({
      crop: {
        x: (nextXpx / Math.max(1, active.w)) * 100,
        y: (nextYpx / Math.max(1, active.h)) * 100,
        w: (nextWpx / Math.max(1, active.w)) * 100,
        h: (nextHpx / Math.max(1, active.h)) * 100,
      },
    });
  }

  function applyCropAspect(ratio: "free" | "1:1" | "4:3" | "16:9") {
    setCropAspect(ratio);
    if (!active || ratio === "free") return;
    const [rw, rh] = ratio.split(":").map(Number);
    const targetRatio = rw / rh;
    const boxRatio = active.w / Math.max(1, active.h);
    let w = 80;
    let h = 80;
    if (targetRatio > boxRatio) {
      w = 80;
      h = Math.min(80, Math.round((w * boxRatio) / targetRatio));
    } else {
      h = 80;
      w = Math.min(80, Math.round((h * targetRatio) / targetRatio));
    }
    const x = Math.round((100 - w) / 2);
    const y = Math.round((100 - h) / 2);
    update({ crop: { x, y, w: Math.max(10, w), h: Math.max(10, h) } });
  }

  function applyColorToSelection(hex: string) {
    if (!selected.length) {
      setBackground(hex);
      return;
    }
    change(
      items.map((i) => {
        if (!selected.includes(i.id)) return i;
        if (i.type === "text") {
          return { ...i, color: hex };
        }
        if (i.type === "button") {
          return {
            ...i,
            fill:
              i.buttonVariant === "outline" || i.buttonVariant === "ghost" ? "transparent" : hex,
            borderColor: hex,
            color: i.buttonVariant === "outline" || i.buttonVariant === "ghost" ? hex : "#ffffff",
          };
        }
        return { ...i, fill: hex };
      }),
    );
  }

  function placeImageAsElement(
    src: string,
    fileName: string,
    folder: string,
    dropX?: number,
    dropY?: number,
    offsetIdx = 0,
    customTitle?: string,
    customOpacity = 100,
  ) {
    const itemId = uid();
    const img = new Image();
    img.onload = () => {
      const maxW = Math.min(340, Math.max(140, artboard.width * 0.45));
      const maxH = Math.min(280, Math.max(120, artboard.height * 0.45));
      const ratio = img.width && img.height ? img.width / img.height : 4 / 3;
      let w = maxW;
      let h = w / ratio;
      if (h > maxH) {
        h = maxH;
        w = h * ratio;
      }
      const offset = offsetIdx * 24;
      const x = Math.max(
        0,
        Math.min(
          artboard.width - w,
          (dropX !== undefined ? dropX - w / 2 : (artboard.width - w) / 2) + offset,
        ),
      );
      const y = Math.max(
        0,
        Math.min(
          artboard.height - h,
          (dropY !== undefined ? dropY - h / 2 : (artboard.height - h) / 2) + offset,
        ),
      );

      setItems((prev) => {
        const z = prev.reduce((m, it) => Math.max(m, it.zIndex ?? 1), 1) + 1;
        history.current.push({
          items: structuredClone(prev),
          background,
          bgImage,
          bgFit,
          bgOpacity,
          artboard: { ...artboard },
        });
        future.current = [];
        return [
          ...prev,
          {
            id: itemId,
            type: "image",
            x: Math.round(x),
            y: Math.round(y),
            w: Math.round(w),
            h: Math.round(h),
            zIndex: z,
            fill: src,
            opacity: Math.max(0, Math.min(100, customOpacity)),
            assetName: customTitle?.trim() ? customTitle.trim() : fileName,
            folder,
          },
        ];
      });
      setSelected([itemId]);
      setTool("Select");
      notify(`Placed "${customTitle?.trim() || fileName}" on canvas`);
    };
    img.src = src;
  }

  function placeNonImageFileAsElement(file: File, offsetIdx = 0, dropX?: number, dropY?: number) {
    const itemId = uid();
    const kb = Math.max(1, Math.round(file.size / 1024));
    const ext = file.name.includes(".") ? file.name.split(".").pop()?.toUpperCase() : "FILE";
    const w = 240;
    const h = 76;
    const x = Math.max(
      16,
      Math.min(
        artboard.width - w - 16,
        (dropX !== undefined ? dropX - w / 2 : 60) + offsetIdx * 20,
      ),
    );
    const y = Math.max(
      16,
      Math.min(
        artboard.height - h - 16,
        (dropY !== undefined ? dropY - h / 2 : 80 + offsetIdx * 20),
      ),
    );
    const nextFileItem: Item = {
      id: itemId,
      type: "button",
      x: Math.round(x),
      y: Math.round(y),
      w,
      h,
      zIndex: nextZIndex + offsetIdx,
      text: `${ext}: ${file.name}`,
      buttonSubtext: `${kb} KB • ${file.type || "Document"}`,
      fill: "#14532d",
      color: "#d9f889",
      size: 13,
      buttonVariant: "solid",
      buttonRadius: 10,
      borderColor: "#86efac",
      borderWidth: 1,
      buttonIcon: "📎",
      assetName: file.name,
      fileMeta: { name: file.name, size: file.size, mime: file.type || "application/octet-stream" },
      folder: "Layout",
    };
    change([...items, nextFileItem]);
    setSelected([itemId]);
    notify(`Attached "${file.name}" (${kb} KB)`);
  }

  function handleDroppedFiles(fileList: FileList | File[], dropX?: number, dropY?: number) {
    const allFiles = Array.from(fileList);
    if (!allFiles.length) return;

    const folder = activeFolder !== "All Assets" ? activeFolder : "Brand";

    allFiles.forEach((file, idx) => {
      if (file.type.startsWith("image/")) {
        const reader = new FileReader();
        reader.onload = () => {
          const src = String(reader.result);
          const assetId = uid();

          setMediaAssets((prev) => [{ id: assetId, name: file.name, src, folder }, ...prev]);

          if (allFiles.length === 1 && dropX !== undefined && dropY !== undefined) {
            const cleanTitle = file.name.replace(/\.[^/.]+$/, "");
            setPendingBgDrop({
              src,
              name: file.name,
              x: dropX,
              y: dropY,
              title: cleanTitle,
              fit: bgFit,
              opacity: bgOpacity,
            });
            setModal("bgDrop");
          } else {
            placeImageAsElement(src, file.name, folder, dropX, dropY, idx);
          }
        };
        reader.readAsDataURL(file);
      } else {
        placeNonImageFileAsElement(file, idx, dropX, dropY);
      }
    });
  }

  function handleReplaceBackgroundFile(file: File) {
    if (!file.type.startsWith("image/")) {
      placeNonImageFileAsElement(file);
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      const src = String(reader.result);
      const folder = activeFolder !== "All Assets" ? activeFolder : "Brand";
      setMediaAssets((prev) => [{ id: uid(), name: file.name, src, folder }, ...prev]);
      setCanvasBackgroundImage(src, bgFit, bgOpacity);
    };
    reader.readAsDataURL(file);
  }

  function addSmartMockup(style: MockupStyle) {
    const id = uid();
    const presetsByStyle: Record<
      MockupStyle,
      { w: number; h: number; fill: string; color: string; text: string; folder: string }
    > = {
      laptop: {
        w: 340,
        h: 220,
        fill: "#1b4332",
        color: "#d9f889",
        text: "LAPTOP UI MOCKUP\nLive Relay Telemetry View",
        folder: "Mockups",
      },
      phone: {
        w: 175,
        h: 320,
        fill: "#14532d",
        color: "#f6f7ed",
        text: "MOBILE MOCKUP\nField Status\n99.4% OK",
        folder: "Mockups",
      },
      badge: {
        w: 250,
        h: 155,
        fill: "#eaf7ef",
        color: "#14532d",
        text: "C&S ELECTRIC • R&D\nJIG CALIBRATION ID-04",
        folder: "Mockups",
      },
      panel: {
        w: 310,
        h: 195,
        fill: "#203c37",
        color: "#86efac",
        text: "CONTROL PANEL MOCKUP\nCOIL / CONTACT MONITOR",
        folder: "Mockups",
      },
    };
    const cfg = presetsByStyle[style];
    const nextItem: Item = {
      id,
      type: "mockup",
      mockupStyle: style,

      x: Math.max(40, Math.round((artboard.width - cfg.w) / 2)),
      y: Math.max(40, Math.round((artboard.height - cfg.h) / 2)),
      w: cfg.w,
      h: cfg.h,
      zIndex: nextZIndex,
      fill: cfg.fill,
      color: cfg.color,
      text: cfg.text,
      size: style === "phone" ? 15 : 14,
      assetName: `${style.toUpperCase()} Mockup`,
      folder: cfg.folder,
      buttonRadius: style === "phone" ? 24 : 12,
    };
    change([...items, nextItem]);
    setSelected([id]);
    notify(`Added ${cfg.assetName}`);
  }

  function addAdvancedButton(
    variant: ButtonVariant,
    label: string,
    extra: Partial<Item> = {},
  ) {
    const id = uid();
    const isOutlineOrGhost = variant === "outline" || variant === "ghost";
    add("button", {
      id,
      text: label,
      w: variant === "badge" ? 140 : 190,
      h: variant === "badge" ? 36 : 46,
      size: variant === "badge" ? 12 : 14,
      fill: isOutlineOrGhost ? "transparent" : DEFAULT_GREEN,
      color: isOutlineOrGhost ? DEFAULT_GREEN : "#ffffff",
      hoverFill: isOutlineOrGhost ? "rgba(46, 125, 91, 0.14)" : "#246649",
      hoverColor: isOutlineOrGhost ? "#1b4332" : "#ffffff",
      borderColor: DEFAULT_GREEN,
      borderWidth: variant === "ghost" ? 0 : 1.5,
      buttonVariant: variant,
      buttonRadius: variant === "pill" ? 999 : variant === "badge" ? 16 : 8,
      buttonIcon: variant === "badge" ? "●" : "→",
      folder: "CTA",
      ...extra,
    });
  }

  function undo() {
    const p = history.current.pop();
    if (p) {
      future.current.push(snapshot());
      restoreScene(p);
    }
  }

  function redo() {
    const n = future.current.pop();
    if (n) {
      history.current.push(snapshot());
      restoreScene(n);
    }
  }

  function add(type: string, extra: Partial<Item> = {}) {
    const id = extra.id || uid();
    change([
      ...items,
      {
        id,
        type,
        x: Math.min(140 + Math.random() * 100, Math.max(40, artboard.width * 0.12)),
        y: Math.min(130 + Math.random() * 80, Math.max(40, artboard.height * 0.12)),
        w: Math.min(type === "text" ? 300 : type === "button" ? 176 : 140, artboard.width * 0.8),
        h: Math.min(type === "text" ? 65 : type === "button" ? 44 : 140, artboard.height * 0.8),
        zIndex: nextZIndex,
        fill: type === "text" ? "transparent" : DEFAULT_GREEN,
        color:
          type === "button"
            ? "#ffffff"
            : type === "text"
              ? "#86efac"
              : background === "#ffffff"
                ? "#1b4332"
                : "#f5f5ed",
        text:
          type === "text" ? "Your next big idea" : type === "button" ? "Get started" : undefined,
        size: type === "text" ? 36 : 14,
        align: "left",
        lineHeight: 1.2,
        buttonVariant: type === "button" ? "solid" : undefined,
        buttonRadius: type === "button" ? 8 : undefined,
        borderColor: type === "button" ? DEFAULT_GREEN : undefined,
        borderWidth: type === "button" ? 1.5 : undefined,
        buttonIcon: type === "button" ? "→" : undefined,
        folder: activeFolder !== "All Assets" ? activeFolder : "Brand",
        ...extra,
      },
    ]);
    setSelected([id]);
  }

  function duplicate(cut = false) {
    clipboard.current = structuredClone(chosen);
    if (cut) change(items.filter((i) => !selected.includes(i.id)));
    notify(cut ? "Selection cut" : "Copied to clipboard");
  }

  function paste() {
    const baseZ = nextZIndex;
    const next = clipboard.current.map((i, idx) => ({
      ...i,
      id: uid(),
      x: (i.x || 80) + 20,
      y: (i.y || 80) + 20,
      zIndex: baseZ + idx,
      group: undefined,
    }));
    change([...items, ...next]);
    setSelected(next.map((i) => i.id));
  }

  function group() {
    if (chosen.length < 2) return;
    const g = uid();
    update({ group: g });
    notify("Elements grouped. Drag any handle or move to update all together.");
  }

  function download(content: string, filename: string, type = "application/json") {
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([content], { type }));
    a.download = filename;
    a.click();
    URL.revokeObjectURL(a.href);
  }

  function buildSvgMarkup(): string {
    const sorted = [...items]
      .filter((i) => !i.hidden)
      .sort((a, b) => (a.zIndex ?? 1) - (b.zIndex ?? 1));

    const esc = (s: string) =>
      s
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;");

    const nodes = sorted
      .map((i) => {
        const centerX = i.x + i.w / 2;
        const centerY = i.y + i.h / 2;
        const flip = `${i.flipX ? ` translate(${2 * centerX} 0) scale(-1 1)` : ""}${
          i.flipY ? ` translate(0 ${2 * centerY}) scale(1 -1)` : ""
        }`;

        const align =
          i.align || (i.type === "button" || i.type === "mockup" ? "center" : "left");
        const anchor =
          align === "center" ? "middle" : align === "right" ? "end" : "start";
        const padX = i.textBg ? 8 : 4;
        const textX =
          align === "center"
            ? i.x + i.w / 2
            : align === "right"
              ? i.x + i.w - padX
              : i.x + padX;
        const fontSize = i.size || 16;
        const lineHeight = i.lineHeight || 1.2;
        const padY = i.textBg ? 6 : 2;
        const firstBaselineY = i.y + padY + fontSize * 0.85;

        const wrappedLines =
          i.text !== undefined
            ? wrapTextToWidth(
                i.text,
                Math.max(24, i.w - padX * 2),
                fontSize,
                i.letterSpacing || 0,
              )
            : [];

        const lineStepPx = fontSize * lineHeight;
        const neededTextH = Math.max(
          i.h,
          padY * 2 + Math.max(1, wrappedLines.length) * lineStepPx,
        );

        const shapeSvg =
          i.type === "triangle"
            ? `<polygon points="${centerX},${i.y} ${i.x + i.w},${i.y + i.h} ${i.x},${i.y + i.h}" fill="${i.fill}"/>`
            : i.type === "diamond"
              ? `<polygon points="${centerX},${i.y} ${i.x + i.w},${centerY} ${centerX},${i.y + i.h} ${i.x},${centerY}" fill="${i.fill}"/>`
              : i.type === "pie"
                ? `<svg x="${i.x}" y="${i.y}" width="${i.w}" height="${i.h}" viewBox="0 0 100 100"><circle cx="50" cy="50" r="49" fill="${i.fill}"/><path d="M50 50V1A49 49 0 0 1 96.6 65.1Z" fill="#86efac"/><path d="M50 50 96.6 65.1A49 49 0 0 1 21.2 89.6Z" fill="#2e7d5b"/></svg>`
                : i.type === "graph"
                  ? `<svg x="${i.x}" y="${i.y}" width="${i.w}" height="${i.h}" viewBox="0 0 360 220"><path d="M20 10V200H350M20 150H350M20 100H350M20 50H350" stroke="#ffffff33" fill="none"/><path d="m20 175 60-50 60 15 60-70 60 30 70-80" stroke="#459b6d" stroke-width="4" fill="none"/></svg>`
                  : "";

        return `<g opacity="${((i.opacity ?? 100) / 100) * (i.disabledState ? 0.55 : 1)}" style="filter:${buildFilterStyle(i)}" transform="rotate(${i.rotation || 0} ${centerX} ${centerY})${flip}">${
          shapeSvg ||
          (i.type === "text"
            ? `${
                i.textBg
                  ? `<rect x="${i.x}" y="${i.y}" width="${i.w}" height="${neededTextH}" rx="6" fill="${esc(i.textBg)}"/>`
                  : ""
              }<text x="${textX}" y="${firstBaselineY}" text-anchor="${anchor}" fill="${i.color || "#ffffff"}" font-size="${fontSize}" font-family="${esc(i.font || "Arial")}" font-weight="${i.weight || 400}" font-style="${i.italic ? "italic" : "normal"}" letter-spacing="${i.letterSpacing || 0}">${wrappedLines
                .map(
                  (t, n) =>
                    `<tspan x="${textX}" dy="${n === 0 ? 0 : lineHeight}em">${esc(t)}</tspan>`,
                )
                .join("")}</text>`
            : i.type === "circle"
              ? `<ellipse cx="${i.x + i.w / 2}" cy="${i.y + i.h / 2}" rx="${i.w / 2}" ry="${i.h / 2}" fill="${i.fill}"/>`
              : i.type === "image"
                ? `<image href="${i.fill}" x="${i.x}" y="${i.y}" width="${i.w}" height="${i.h}" preserveAspectRatio="xMidYMid slice"/>`
                : `<rect x="${i.x}" y="${i.y}" width="${i.w}" height="${i.h}" rx="${i.buttonRadius ?? (i.type === "mockup" ? 12 : 0)}" fill="${i.buttonVariant === "outline" || i.buttonVariant === "ghost" ? "none" : i.fill}" stroke="${i.borderColor || "none"}" stroke-width="${i.borderWidth || 0}"/>${
                    i.text
                      ? wrappedLines
                          .map((lineText, idx) => {
                            const totalH = wrappedLines.length * lineStepPx;
                            const startY =
                              i.y + (i.h - totalH) / 2 + fontSize * 0.82;
                            return `<text x="${i.x + i.w / 2}" y="${startY + idx * lineStepPx}" text-anchor="middle" fill="${i.color || "#ffffff"}" font-size="${fontSize}" font-family="${esc(i.font || "Arial")}" font-weight="${i.weight || 600}">${esc(
                              lineText + (idx === 0 && i.buttonIcon ? ` ${i.buttonIcon}` : ""),
                            )}</text>`;
                          })
                          .join("")
                      : ""
                  }`)
        }</g>`;
      })
      .join("");

    const bgAlpha = Math.max(0, Math.min(1, bgOpacity / 100));
    const bgImgSvg = bgImage
      ? bgFit === "tile"
        ? `<defs><pattern id="bgTilePattern" patternUnits="userSpaceOnUse" width="240" height="240"><image href="${bgImage}" x="0" y="0" width="240" height="240" preserveAspectRatio="xMidYMid slice"/></pattern></defs><rect width="${artboard.width}" height="${artboard.height}" fill="url(#bgTilePattern)" opacity="${bgAlpha}"/>`
        : `<image href="${bgImage}" x="0" y="0" width="${artboard.width}" height="${artboard.height}" opacity="${bgAlpha}" preserveAspectRatio="${
            bgFit === "stretch"
              ? "none"
              : bgFit === "contain"
                ? "xMidYMid meet"
                : "xMidYMid slice"
          }"/>`
      : "";

    return `<svg xmlns="http://www.w3.org/2000/svg" width="${artboard.width}" height="${artboard.height}"><rect width="${artboard.width}" height="${artboard.height}" fill="${background}"/>${bgImgSvg}${nodes}</svg>`;
  }

  function exportImageFormat(format: "png" | "jpeg" | "webp") {
    const svgString = buildSvgMarkup();
    const svgBlob = new Blob([svgString], { type: "image/svg+xml;charset=utf-8" });
    const url = URL.createObjectURL(svgBlob);
    const img = new Image();
    img.onload = () => {
      const c = document.createElement("canvas");
      c.width = artboard.width;
      c.height = artboard.height;
      const ctx = c.getContext("2d");
      if (ctx) {
        ctx.fillStyle = background || "#ffffff";
        ctx.fillRect(0, 0, c.width, c.height);
        ctx.drawImage(img, 0, 0, c.width, c.height);
        const mime =
          format === "jpeg"
            ? "image/jpeg"
            : format === "webp"
              ? "image/webp"
              : "image/png";
        const dataUrl = c.toDataURL(mime, 0.92);
        const a = document.createElement("a");
        const ext = format === "jpeg" ? "jpg" : format;
        a.href = dataUrl;
        a.download = `${name}-${currentPage.title}.${ext}`;
        a.click();
        notify(`Downloaded ${name}.${ext}`);
      }
      URL.revokeObjectURL(url);
      setModal("");
    };
    img.src = url;
  }

  function deleteProject(idToDelete: string) {
    const deletingActive = idToDelete === projectId;

    setProjects((prev) => {
      const remaining = prev.filter((p) => p.id !== idToDelete);

      try {
        localStorage.setItem("em-projects", JSON.stringify(remaining));

        if (deletingActive) {
          if (remaining.length > 0) {
            const next = remaining[0];
            localStorage.setItem("em-project", JSON.stringify(next));
            queueMicrotask(() => {
              restoreScene(next);
              setName(next.name);
              setProjectId(next.id);
              setSelected([]);
              history.current = [];
              future.current = [];
              fitBoard(next.artboard);
            });
          } else {
            const freshId = uid();
            const freshPageId = "page-" + uid();
            const freshProject: SavedProject = {
              id: freshId,
              name: "Untitled project",
              items: [],
              background: "#ffffff",
              bgImage: undefined,
              bgFit: "cover",
              bgOpacity: 100,
              artboard: { width: 800, height: 580 },
              pages: [
                {
                  id: freshPageId,
                  title: "Page 1",
                  items: [],
                  background: "#ffffff",
                  bgImage: undefined,
                  bgFit: "cover",
                  bgOpacity: 100,
                },
              ],
              activePageId: freshPageId,
            };
            localStorage.setItem("em-project", JSON.stringify(freshProject));
            queueMicrotask(() => {
              setProjectId(freshId);
              setPages(freshProject.pages!);
              setActivePageId(freshPageId);
              setName(freshProject.name);
              setArtboard(freshProject.artboard);
              setSelected([]);
              history.current = [];
              future.current = [];
              fitBoard(freshProject.artboard);
            });
          }
        }
      } catch {
        notify("Browser storage is full. Save a project file to keep your changes.");
      }

      return remaining;
    });

    notify("Project deleted");
  }

  function save() {
    download(
      JSON.stringify(
        {
          id: projectId,
          name,
          items,
          background,
          bgImage,
          bgFit,
          bgOpacity,
          artboard,
          pages,
          activePageId,
        },
        null,
        2,
      ),
      name + ".emzig",
    );
    notify("Project downloaded");
  }

  function exportSvg() {
    download(buildSvgMarkup(), name + ".svg", "image/svg+xml");
    setModal("");
  }

  useEffect(() => {
    try {
      const current: SavedProject = {
        id: projectId,
        name,
        items,
        background,
        bgImage,
        bgFit,
        bgOpacity,
        artboard,
        pages,
        activePageId,
      };

      localStorage.setItem("em-project", JSON.stringify(current));

      const all = stored<SavedProject[]>("em-projects", []);
      const exists = all.some((p) => p.id === projectId);
      const next = exists
        ? all.map((p) => (p.id === projectId ? current : p))
        : [...all, current];

      localStorage.setItem("em-projects", JSON.stringify(next));
      setProjects(next);
    } catch {
      notify("Browser storage is full. Save a project file to keep your changes.");
    }
  }, [
    items,
    name,
    background,
    bgImage,
    bgFit,
    bgOpacity,
    artboard,
    projectId,
    pages,
    activePageId,
  ]);

  useEffect(() => {
    function key(e: KeyboardEvent) {
      if ((e.target as HTMLElement).matches('input,textarea,select,[contenteditable="true"]'))
        return;
      const mod = e.ctrlKey || e.metaKey;
      if (mod && ["a", "c", "v", "x", "z", "y", "g", "s", "d"].includes(e.key.toLowerCase())) {
        e.preventDefault();
        switch (e.key.toLowerCase()) {
          case "a":
            setSelected(items.map((i) => i.id));
            break;
          case "c":
            duplicate();
            break;
          case "x":
            duplicate(true);
            break;
          case "v":
            paste();
            break;
          case "z":
            e.shiftKey ? redo() : undo();
            break;
          case "y":
            redo();
            break;
          case "g":
            e.shiftKey ? update({ group: undefined }) : group();
            break;
          case "s":
            save();
            break;
          case "d":
            clipboard.current = chosen;
            paste();
            break;
        }
      } else if (e.key === "Delete" || e.key === "Backspace") {
        change(items.filter((i) => !selected.includes(i.id)));
        setSelected([]);
      } else if (e.key === "Escape") {
        setSelected([]);
        setCropMode(false);
        setSnapLines([]);
        setModal("");
      } else if (e.key.startsWith("Arrow")) {
        e.preventDefault();
        const d = e.shiftKey ? 10 : 1;
        change(
          items.map((i) =>
            selected.includes(i.id) && !i.locked
              ? {
                  ...i,
                  x: i.x + (e.key === "ArrowRight" ? d : e.key === "ArrowLeft" ? -d : 0),
                  y: i.y + (e.key === "ArrowDown" ? d : e.key === "ArrowUp" ? -d : 0),
                }
              : i,
          ),
        );
      } else if (e.key === "/" || (mod && e.key === "k")) {
        e.preventDefault();
        setModal("shortcuts");
      } else if (e.key === "t") add("text");
      else if (e.key === "v") {
        setTool("Select");
        setCropMode(false);
      } else if (e.key === "r") add("rect");
      else if (e.key === "o") add("circle");
    }
    window.addEventListener("keydown", key);
    return () => window.removeEventListener("keydown", key);
  });

  function pointerDown(e: React.PointerEvent, item: Item) {
    if (item.locked) return;
    if (tool === "Draw") return;
    e.stopPropagation();

    const targetEl = e.target as HTMLElement;
    const cropHandleAttr = targetEl.dataset.cropHandle as CropHandle | undefined;
    const resizeHandleAttr = targetEl.dataset.resizeHandle as ResizeHandle | undefined;
    const isCropAction = cropMode && Boolean(cropHandleAttr);

    const ids = e.shiftKey
      ? selected.includes(item.id)
        ? selected.filter((s) => s !== item.id)
        : [...selected, item.id]
      : selected.includes(item.id)
        ? selected
        : item.group
          ? items.filter((i) => i.group === item.group).map((i) => i.id)
          : [item.id];
    setSelected(ids);
    history.current.push(snapshot());
    future.current = [];
    drag.current = {
      x: e.clientX,
      y: e.clientY,
      items: structuredClone(items),
      ids,
      resizeHandle: !isCropAction
        ? resizeHandleAttr || (targetEl.classList.contains("handle") ? "se" : undefined)
        : undefined,
      resizeTargetId: item.id,
      cropAction: isCropAction ? cropHandleAttr : undefined,
      cropItemId: item.id,
      initialCrop: { ...DEFAULT_CROP, ...(item.crop || {}) },
    };
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
  }

  function pointerMove(e: React.PointerEvent) {
    if (!drag.current || drag.current.draw) return;
    const d = drag.current,
      dx = (e.clientX - d.x) / (zoom / 100),
      dy = (e.clientY - d.y) / (zoom / 100);

    if (d.cropAction && d.cropItemId) {
      const baseItem = d.items.find((it: Item) => it.id === d.cropItemId);
      if (!baseItem) return;
      const dxPct = (dx / Math.max(1, baseItem.w)) * 100;
      const dyPct = (dy / Math.max(1, baseItem.h)) * 100;
      const ic: CropRect = d.initialCrop;

      let left = ic.x;
      let top = ic.y;
      let right = ic.x + ic.w;
      let bottom = ic.y + ic.h;
      const minSpan = 10;

      if (d.cropAction === "move") {
        const nextLeft = Math.max(0, Math.min(100 - ic.w, ic.x + dxPct));
        const nextTop = Math.max(0, Math.min(100 - ic.h, ic.y + dyPct));
        left = nextLeft;
        right = nextLeft + ic.w;
        top = nextTop;
        bottom = nextTop + ic.h;
      } else {
        if (d.cropAction.includes("w")) {
          left = Math.max(0, Math.min(right - minSpan, ic.x + dxPct));
        }
        if (d.cropAction.includes("e")) {
          right = Math.min(100, Math.max(left + minSpan, ic.x + ic.w + dxPct));
        }
        if (d.cropAction.includes("n")) {
          top = Math.max(0, Math.min(bottom - minSpan, ic.y + dyPct));
        }
        if (d.cropAction.includes("s")) {
          bottom = Math.min(100, Math.max(top + minSpan, ic.y + ic.h + dyPct));
        }
      }

      const nextCrop: CropRect = {
        x: Math.round(left * 10) / 10,
        y: Math.round(top * 10) / 10,
        w: Math.round((right - left) * 10) / 10,
        h: Math.round((bottom - top) * 10) / 10,
      };

      setItems(
        d.items.map((it: Item) =>
          it.id === d.cropItemId ? { ...it, crop: nextCrop } : it,
        ),
      );
      return;
    }

    if (d.resizeHandle) {
      const handle: ResizeHandle = d.resizeHandle;
      const minW = 20;
      const minH = 12;

      if (d.ids.length > 1) {
        const pivot =
          d.items.find((it: Item) => it.id === d.resizeTargetId) ||
          d.items.find((it: Item) => d.ids.includes(it.id));
        if (pivot && pivot.w > 0 && pivot.h > 0) {
          let pivotNextW = pivot.w;
          let pivotNextH = pivot.h;
          if (handle.includes("e")) pivotNextW = Math.max(minW, pivot.w + dx);
          if (handle.includes("w")) pivotNextW = Math.max(minW, pivot.w - dx);
          if (handle.includes("s")) pivotNextH = Math.max(minH, pivot.h + dy);
          if (handle.includes("n")) pivotNextH = Math.max(minH, pivot.h - dy);

          const scaleX = pivotNextW / pivot.w;
          const scaleY = pivotNextH / pivot.h;
          const anchorX = handle.includes("w") ? pivot.x + pivot.w : pivot.x;
          const anchorY = handle.includes("n") ? pivot.y + pivot.h : pivot.y;

          setItems(
            d.items.map((i: Item) => {
              if (!d.ids.includes(i.id) || i.locked) return i;
              return {
                ...i,
                x: Math.round(anchorX + (i.x - anchorX) * scaleX),
                y: Math.round(anchorY + (i.y - anchorY) * scaleY),
                w: Math.max(minW, Math.round(i.w * scaleX)),
                h: Math.max(minH, Math.round(i.h * scaleY)),
              };
            }),
          );
          return;
        }
      }

      setItems(
        d.items.map((i: Item) => {
          if (!d.ids.includes(i.id) || i.locked) return i;
          let nextX = i.x;
          let nextY = i.y;
          let nextW = i.w;
          let nextH = i.h;

          if (handle.includes("e")) {
            nextW = Math.max(minW, Math.round(i.w + dx));
          }
          if (handle.includes("s")) {
            nextH = Math.max(minH, Math.round(i.h + dy));
          }
          if (handle.includes("w")) {
            const proposedW = i.w - dx;
            if (proposedW >= minW) {
              nextW = Math.round(proposedW);
              nextX = Math.round(i.x + dx);
            } else {
              nextW = minW;
              nextX = Math.round(i.x + (i.w - minW));
            }
          }
          if (handle.includes("n")) {
            const proposedH = i.h - dy;
            if (proposedH >= minH) {
              nextH = Math.round(proposedH);
              nextY = Math.round(i.y + dy);
            } else {
              nextH = minH;
              nextY = Math.round(i.y + (i.h - minH));
            }
          }

          return { ...i, x: nextX, y: nextY, w: nextW, h: nextH };
        }),
      );
      return;
    }

    const movableBoxes = d.items
      .filter((i: Item) => d.ids.includes(i.id) && !i.locked)
      .map((i: Item) => ({
        id: i.id,
        x: Math.round(i.x + dx),
        y: Math.round(i.y + dy),
        w: i.w,
        h: i.h,
      }));
    const otherItems = d.items.filter((i: Item) => !d.ids.includes(i.id));

    let dxSnap = 0;
    let dySnap = 0;
    if (smartSnap && showGuides) {
      const snapped = computeSnapGuides(movableBoxes, otherItems, artboard);
      dxSnap = snapped.dxSnap;
      dySnap = snapped.dySnap;
      setSnapLines(snapped.guides);
    } else {
      setSnapLines([]);
    }

    setItems(
      d.items.map((i: Item) =>
        d.ids.includes(i.id) && !i.locked
          ? {
              ...i,
              x: Math.round(i.x + dx + dxSnap),
              y: Math.round(i.y + dy + dySnap),
            }
          : i,
      ),
    );
  }

  function dimensionControls() {
    return (
      <div className="dimension-controls">
        <label className="setup-label">
          Size preset
          <select
            aria-label="Size preset"
            value={
              presets.find((p) => p.width === dimensions.width && p.height === dimensions.height)
                ?.name || "Custom"
            }
            onChange={(e) => {
              const p = presets.find((p) => p.name === e.target.value);
              if (p) {
                setDimensions({ width: p.width, height: p.height });
                lockedRatio.current = p.width / p.height;
              }
            }}
          >
            <option value="Custom">Custom size</option>
            {presets.map((p) => (
              <option key={p.name}>{p.name}</option>
            ))}
          </select>
        </label>
        <div className="dimension-fields">
          {(["width", "height"] as const).map((key) => (
            <label className="setup-label" key={key}>
              {key === "width" ? "Width" : "Height"}
              <span>
                <input
                  aria-label={"Artboard " + key}
                  type="number"
                  min="64"
                  max="8000"
                  value={dimensions[key] || ""}
                  onChange={(e) => editDimension(key, +e.target.value)}
                />
                <small>px</small>
              </span>
            </label>
          ))}
        </div>
        <label className="setup-checkbox">
          <input
            type="checkbox"
            checked={lockRatio}
            onChange={(e) => {
              lockedRatio.current = dimensions.width / dimensions.height || 1;
              setLockRatio(e.target.checked);
            }}
          />{" "}
          Keep aspect ratio
        </label>
        {!validDimensions() && (
          <p className="size-error">Enter whole-number dimensions between 64 and 8,000 px.</p>
        )}
      </div>
    );
  }

  const iconButton = (icon: string, title: string, action: () => void, cls = "") => (
    <button
      type="button"
      title={title}
      aria-label={title}
      className={"icon-button " + cls}
      onClick={action}
    >
      <Icon name={icon} />
    </button>
  );

  const library = [
    { name: "Rectangle", type: "rect", class: "sample-rect", cat: "Shapes" },
    { name: "Circle", type: "circle", class: "sample-circle", cat: "Shapes" },
    { name: "Rounded", type: "button", class: "sample-rounded", cat: "Buttons" },
    { name: "Triangle", type: "triangle", class: "sample-triangle", cat: "Graphics" },
    { name: "Line", type: "rect", class: "sample-line", cat: "Lines" },
    { name: "Diamond", type: "diamond", class: "sample-diamond", cat: "Graphics" },
  ];

  const filteredAssets = useMemo(() => {
    const folderItems = items.filter((i) =>
      activeFolder === "All Assets" ? true : (i.folder || "Brand") === activeFolder,
    );
    if (!search.trim()) return folderItems;
    return folderItems.filter((i) =>
      `${i.text || ""} ${i.type} ${i.assetName || ""} ${i.folder || ""}`
        .toLowerCase()
        .includes(search.toLowerCase()),
    );
  }, [items, activeFolder, search]);

  const activeCrop: CropRect = { ...DEFAULT_CROP, ...(active?.crop || {}) };
  const cropPxWidth = active ? Math.round((activeCrop.w / 100) * active.w) : 0;
  const cropPxHeight = active ? Math.round((activeCrop.h / 100) * active.h) : 0;
  const cropPxX = active ? Math.round((activeCrop.x / 100) * active.w) : 0;
  const cropPxY = active ? Math.round((activeCrop.y / 100) * active.h) : 0;

  const cropHandles: Array<{ handle: CropHandle; style: React.CSSProperties; cursor: string }> = [
    { handle: "nw", style: { left: -5, top: -5 }, cursor: "nwse-resize" },
    {
      handle: "n",
      style: { left: "50%", top: -5, transform: "translateX(-50%)" },
      cursor: "ns-resize",
    },
    { handle: "ne", style: { right: -5, top: -5 }, cursor: "nesw-resize" },
    {
      handle: "e",
      style: { right: -5, top: "50%", transform: "translateY(-50%)" },
      cursor: "ew-resize",
    },
    { handle: "se", style: { right: -5, bottom: -5 }, cursor: "nwse-resize" },
    {
      handle: "s",
      style: { left: "50%", bottom: -5, transform: "translateX(-50%)" },
      cursor: "ns-resize",
    },
    { handle: "sw", style: { left: -5, bottom: -5 }, cursor: "nesw-resize" },
    {
      handle: "w",
      style: { left: -5, top: "50%", transform: "translateY(-50%)" },
      cursor: "ew-resize",
    },
  ];

  const allSideResizeHandles: Array<{
    handle: ResizeHandle;
    style: React.CSSProperties;
    cursor: string;
  }> = [
    { handle: "nw", style: { left: -5, top: -5 }, cursor: "nwse-resize" },
    {
      handle: "n",
      style: { left: "50%", top: -5, transform: "translateX(-50%)" },
      cursor: "ns-resize",
    },
    { handle: "ne", style: { right: -5, top: -5 }, cursor: "nesw-resize" },
    {
      handle: "e",
      style: { right: -5, top: "50%", transform: "translateY(-50%)" },
      cursor: "ew-resize",
    },
    { handle: "se", style: { right: -5, bottom: -5 }, cursor: "nwse-resize" },
    {
      handle: "s",
      style: { left: "50%", bottom: -5, transform: "translateX(-50%)" },
      cursor: "ns-resize",
    },
    { handle: "sw", style: { left: -5, bottom: -5 }, cursor: "nesw-resize" },
    {
      handle: "w",
      style: { left: -5, top: "50%", transform: "translateY(-50%)" },
      cursor: "ew-resize",
    },
  ];

  const bulkLineCount = useMemo(
    () =>
      bulk
        .split("\n")
        .map((l) => l.trim())
        .filter(Boolean).length,
    [bulk],
  );

  return (
    <div
      className={"studio " + (dark ? "dark" : "")}
      onDragOver={(e) => {
        if (e.dataTransfer?.types?.includes("Files")) {
          e.preventDefault();
          setIsFileDropping(true);
        }
      }}
      onDragLeave={(e) => {
        if (e.currentTarget === e.target) setIsFileDropping(false);
      }}
      onDrop={(e) => {
        if (e.dataTransfer?.files?.length) {
          e.preventDefault();
          setIsFileDropping(false);
          const rect = canvas.current?.getBoundingClientRect();
          const dropX = rect ? (e.clientX - rect.left) / (zoom / 100) : undefined;
          const dropY = rect ? (e.clientY - rect.top) / (zoom / 100) : undefined;
          handleDroppedFiles(e.dataTransfer.files, dropX, dropY);
        }
      }}
    >
      <header className="topbar">
        <a className="brand" href="#" onClick={(e) => e.preventDefault()}>
          <span className="brand-mark">
            e<span>m</span>
            <i />
          </span>
          <span>
            EM<span className="brand-light">_Test_Zig_GUI</span>
            <small>DESIGN WORKSPACE</small>
          </span>
        </a>
        <div className="header-divider" />
        <button type="button" className="file-menu" onClick={() => setModal("file")}>
          File <Icon name="down" size={13} />
        </button>
        <button
          type="button"
          className="new-project-top"
          onClick={() => openNewProject()}
          title="Create new project"
        >
          <Icon name="plus" size={15} />
          <span>New project</span>
        </button>
        <div className="document-name">
          <input aria-label="Project name" value={name} onChange={(e) => setName(e.target.value)} />
          <span className="saved">
            <Icon name="check" size={12} /> All changes saved
          </span>
        </div>
        <div className="top-actions">
          {iconButton("undo", "Undo · Ctrl Z", undo)}
          {iconButton("redo", "Redo · Ctrl Shift Z", redo)}
          <span className="header-divider" />
          {iconButton(dark ? "sun" : "moon", "Toggle color theme", () => setDark(!dark))}
          <span className="avatar">c&s</span>
          <button type="button" className="share-button" onClick={() => setModal("share")}>
            Share
          </button>
          <button type="button" className="primary" onClick={() => setModal("export")}>
            <Icon name="download" size={15} /> Export <Icon name="down" size={12} />
          </button>
        </div>
      </header>

      <div className="tab-menu-bar" role="tablist" aria-label="Workspace tab menu">
        <div className="tab-menu-left">
          <button
            type="button"
            className="mobile-panel-btn"
            onClick={() => setLibraryOpen((v) => !v)}
          >
            {libraryOpen ? "Hide Library" : "Library"}
          </button>
          {(["Design", "Pages", "Alignment", "Assets", "Export"] as const).map((m) => (
            <button
              key={m}
              type="button"
              role="tab"
              aria-selected={topTabMenu === m}
              onClick={() => {
                setTopTabMenu(m);
                if (m === "Pages") {
                  setTab("Projects");
                  setLibraryOpen(true);
                  setPanel("Layers");
                } else if (m === "Alignment") {
                  setShowGuides(true);
                  setSmartSnap(true);
                  setPanel("Design");
                  setModal("laydrop");
                } else if (m === "Assets") {
                  setTab("Uploads");
                  setLibraryOpen(true);
                } else if (m === "Export") {
                  setModal("export");
                } else {
                  setPanel("Design");
                }
              }}
              className={"tab-chip " + (topTabMenu === m ? "current" : "")}
            >
              {m}
            </button>
          ))}
        </div>

        <div className="tab-menu-pages">
          {pages.map((pg, idx) => (
            <button
              key={pg.id}
              type="button"
              onClick={() => {
                setActivePageId(pg.id);
                setSelected([]);
              }}
              className={"page-pill " + (pg.id === currentPage.id ? "active" : "")}
            >
              {pg.title || `Page ${idx + 1}`}
            </button>
          ))}
          <button type="button" className="page-pill add" onClick={() => addPage(false)}>
            + Add Page
          </button>
        </div>
      </div>

      <div className="workspace">
        <nav className="rail">
          {[
            ["grid", "Templates"],
            ["shape", "Elements"],
            ["text", "Text"],
            ["image", "Media"],
            ["upload", "Uploads"],
            ["folder", "Projects"],
            ["pen", "Draw"],
            ["chart", "Charts"],
          ].map(([icon, label]) => (
            <button
              key={label}
              type="button"
              onClick={() => {
                setTab(label);
                setSearch("");
                setLibraryOpen(true);
                if (label === "Draw") {
                  setTool("Draw");
                  setCropMode(false);
                }
              }}
              className={tab === label ? "active" : ""}
            >
              <Icon name={icon} size={21} />
              <span>{label}</span>
            </button>
          ))}
          <div className="rail-bottom">
            {iconButton("help", "Keyboard shortcuts", () => setModal("shortcuts"))}
            <span>Help</span>
          </div>
        </nav>

        <aside className={"library " + (libraryOpen ? "is-open" : "is-collapsed")}>
          <div className="panel-title">
            <h2>{tab}</h2>
            <div style={{ display: "flex", gap: 4 }}>
              {iconButton("more", "Library options", () => setModal("library"))}
              {iconButton("close", "Collapse library", () => setLibraryOpen(false))}
            </div>
          </div>
          <label className="search">
            <Icon name="search" size={16} />
            <input
              placeholder={"Search " + tab.toLowerCase()}
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
            <kbd>⌘ K</kbd>
          </label>

          {tab === "Elements" ? (
            <>
              <div className="category-tabs">
                {["All", "Shapes", "Graphics", "Lines", "Buttons", "Mockups"].map((c) => (
                  <button
                    type="button"
                    onClick={() => setCategory(c)}
                    className={category === c ? "current" : ""}
                    key={c}
                  >
                    {c}
                  </button>
                ))}
              </div>

              <div className="section-heading">
                <h3>Recently used</h3>
                <span>↗</span>
              </div>
              <div className="recent-shapes">
                <button type="button" title="Circle" onClick={() => add("circle")}>
                  <span className="sample-circle" />
                </button>
                <button type="button" title="Rectangle" onClick={() => add("rect")}>
                  <span className="sample-rect" />
                </button>
                <button type="button" title="Text" onClick={() => add("text")}>
                  Aa
                </button>
                <button
                  type="button"
                  title="Forward arrow"
                  onClick={() => add("text", { text: "⟶", size: 28, w: 80, h: 40 })}
                >
                  ⟶
                </button>
              </div>

              {(category === "All" || category === "Buttons") && (
                <>
                  <div className="section-heading">
                    <h3>Smart buttons</h3>
                    <span className="subtle">Styles</span>
                  </div>
                  <div className="shapes-grid">
                    <button type="button" onClick={() => addAdvancedButton("solid", "Primary CTA")}>
                      <small>Solid CTA</small>
                    </button>
                    <button
                      type="button"
                      onClick={() => addAdvancedButton("outline", "Outline Action")}
                    >
                      <small>Outline</small>
                    </button>
                    <button type="button" onClick={() => addAdvancedButton("pill", "Pill Button")}>
                      <small>Pill</small>
                    </button>
                    <button type="button" onClick={() => addAdvancedButton("ghost", "Ghost Link")}>
                      <small>Ghost</small>
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        addAdvancedButton("badge", "Active Relay", {
                          buttonSubtext: "99.8% OK",
                        })
                      }
                    >
                      <small>Badge + Sub</small>
                    </button>
                  </div>
                </>
              )}

              {(category === "All" || category === "Mockups") && (
                <>
                  <div className="section-heading">
                    <h3>Smart mockups</h3>
                    <span className="subtle">Frames</span>
                  </div>
                  <div className="shapes-grid">
                    <button type="button" onClick={() => addSmartMockup("laptop")}>
                      <small>Laptop UI</small>
                    </button>
                    <button type="button" onClick={() => addSmartMockup("phone")}>
                      <small>Mobile Frame</small>
                    </button>
                    <button type="button" onClick={() => addSmartMockup("badge")}>
                      <small>ID / Rig Card</small>
                    </button>
                    <button type="button" onClick={() => addSmartMockup("panel")}>
                      <small>Control Panel</small>
                    </button>
                  </div>
                </>
              )}

              <div className="section-heading">
                <h3>Shapes & lines</h3>
                <span className="subtle">View all</span>
              </div>
              <div className="shapes-grid">
                {library
                  .filter(
                    (s) =>
                      s.name.toLowerCase().includes(search.toLowerCase()) &&
                      (category === "All" ||
                        category === "Buttons" ||
                        category === "Mockups" ||
                        s.cat === category ||
                        (category === "Lines" && s.name === "Line")),
                  )
                  .map((s) => (
                    <button
                      type="button"
                      draggable
                      onDragStart={(e) => e.dataTransfer.setData("shape", s.type)}
                      key={s.name}
                      onClick={() => add(s.type, s.name === "Line" ? { h: 2, w: 200 } : {})}
                    >
                      <span className={s.class} />
                      <small>{s.name}</small>
                    </button>
                  ))}
              </div>

              <div className="section-heading">
                <h3>Curated collections</h3>
                <span className="subtle">View all</span>
              </div>
              <button
                type="button"
                className="collection organic"
                onClick={() => {
                  const z = nextZIndex;
                  change([
                    ...items,
                    {
                      id: uid(),
                      type: "circle",
                      x: 200,
                      y: 140,
                      w: 220,
                      h: 220,
                      zIndex: z,
                      fill: "#2e7d5b",
                      folder: "Brand",
                    },
                    {
                      id: uid(),
                      type: "circle",
                      x: 310,
                      y: 250,
                      w: 110,
                      h: 110,
                      zIndex: z + 1,
                      fill: "#86efac",
                      folder: "Brand",
                    },
                  ]);
                }}
              >
                <div className="organic-art">
                  <i />
                  <i />
                  <i />
                </div>
                <strong>Organic essentials</strong>
                <span>
                  Forms that flow naturally <span>↗</span>
                </span>
              </button>
              <button
                type="button"
                className="collection geometry"
                onClick={() => {
                  const z = nextZIndex;
                  change([
                    ...items,
                    {
                      id: uid(),
                      type: "diamond",
                      x: 200,
                      y: 140,
                      w: 180,
                      h: 180,
                      zIndex: z,
                      fill: "#459b6d",
                      folder: "Brand",
                    },
                    {
                      id: uid(),
                      type: "circle",
                      x: 310,
                      y: 250,
                      w: 110,
                      h: 110,
                      zIndex: z + 1,
                      fill: "#14532d",
                      folder: "Brand",
                    },
                  ]);
                }}
              >
                <div className="geo-art">
                  <i />
                  <i />
                  <i />
                </div>
                <strong>Modern geometry</strong>
                <span>
                  Make a bold statement <span>↗</span>
                </span>
              </button>
              <div className="tip">
                <span className="tip-star">✧</span>
                <div>
                  <strong>A little shortcut, a lot of flow.</strong>
                  <p>
                    Press <kbd>/</kbd> to explore all commands.
                  </p>
                </div>
              </div>
            </>
          ) : tab === "Text" ? (
            <>
              <h3 className="section-heading">Make your words stand out</h3>
              <button type="button" className="wide-button" onClick={() => add("text")}>
                + Add a text box
              </button>
              <button type="button" className="wide-button" onClick={() => setModal("bulk")}>
                ⚡ Bulk create ({bulkLineCount} lines)
              </button>
              {[
                ["Add a heading", 42],
                ["Add a subheading", 26],
                ["Add body text", 16],
              ].map(([t, s]) => (
                <button
                  type="button"
                  className="text-preset"
                  style={{ fontSize: Number(s) * 0.65 }}
                  key={t}
                  onClick={() => add("text", { text: String(t), size: Number(s) })}
                >
                  {t}
                </button>
              ))}
              <h3 className="section-heading">Font styles ({fonts.length})</h3>
              {fonts
                .filter((f) => f.toLowerCase().includes(search.toLowerCase()))
                .map((f) => (
                  <button
                    type="button"
                    className="font-sample"
                    style={{ fontFamily: f }}
                    onClick={() =>
                      selected.length
                        ? update({ font: f })
                        : add("text", { font: f, text: f })
                    }
                    key={f}
                  >
                    {f}
                    <span>Aa</span>
                  </button>
                ))}
            </>
          ) : tab === "Projects" ? (
            <>
              <h3 className="section-heading">Pages ({pages.length})</h3>
              <button
                type="button"
                className="wide-button new-project-button"
                onClick={() => addPage(false)}
              >
                <Icon name="plus" size={16} /> Add new page
              </button>
              <button type="button" className="wide-button" onClick={() => addPage(true)}>
                <Icon name="copy" size={16} /> Duplicate current page
              </button>
              {pages.map((pg, idx) => (
                <div
                  key={pg.id}
                  className={"saved-project-row" + (pg.id === currentPage.id ? " is-current" : "")}
                >
                  <button
                    type="button"
                    className="saved-project"
                    onClick={() => {
                      setActivePageId(pg.id);
                      setSelected([]);
                    }}
                  >
                    <span className="project-swatch" style={{ background: pg.background }}>
                      <Icon name="layers" size={16} />
                    </span>
                    <span className="project-meta">
                      <strong>{pg.title || `Page ${idx + 1}`}</strong>
                      <small>{pg.items.length} elements</small>
                    </span>
                  </button>
                  {pages.length > 1 && (
                    <button
                      type="button"
                      className="saved-project-delete"
                      title={`Delete ${pg.title}`}
                      aria-label={`Delete ${pg.title}`}
                      onClick={(e) => {
                        e.stopPropagation();
                        deletePage(pg.id);
                      }}
                    >
                      <Icon name="trash" size={15} />
                    </button>
                  )}
                </div>
              ))}

              <h3 className="section-heading">Saved projects</h3>
              <button
                type="button"
                className="wide-button new-project-button"
                onClick={() => openNewProject()}
              >
                <Icon name="plus" size={16} /> Create new project
              </button>

              {projects.map((project) => {
                const displayName = project.id === projectId ? name : project.name;
                const isCurrent = project.id === projectId;

                return (
                  <div
                    key={project.id}
                    className={"saved-project-row" + (isCurrent ? " is-current" : "")}
                  >
                    <button
                      type="button"
                      className="saved-project"
                      onClick={() =>
                        openProject({ ...project, artboard: validBoard(project.artboard) })
                      }
                    >
                      <span className="project-swatch" style={{ background: project.background }}>
                        <Icon name="layers" size={18} />
                      </span>
                      <span className="project-meta">
                        <strong>{displayName}</strong>
                        <small>
                          {project.artboard?.width || 800} × {project.artboard?.height || 580} px ·{" "}
                          {isCurrent ? "Editing" : "Saved locally"}
                        </small>
                      </span>
                    </button>

                    <button
                      type="button"
                      className="saved-project-delete"
                      title={`Delete ${displayName}`}
                      aria-label={`Delete ${displayName}`}
                      onClick={(e) => {
                        e.stopPropagation();
                        deleteProject(project.id);
                      }}
                    >
                      <Icon name="trash" size={16} />
                    </button>
                  </div>
                );
              })}

              <button type="button" className="wide-button" onClick={() => openFile.current?.click()}>
                <Icon name="folder" /> Open project file
              </button>
              <button type="button" className="wide-button" onClick={save}>
                <Icon name="download" /> Save to computer
              </button>
            </>
          ) : tab === "Uploads" || tab === "Media" ? (
            <>
              <div
                className="upload-zone"
                onDragOver={(e) => {
                  if (e.dataTransfer?.types?.includes("Files")) e.preventDefault();
                }}
                onDrop={(e) => {
                  if (e.dataTransfer?.files?.length) {
                    e.preventDefault();
                    handleDroppedFiles(e.dataTransfer.files);
                  }
                }}
              >
                <Icon name="upload" size={30} />
                <h3>Upload any file type</h3>
                <p>
                  Drag & drop or upload any file below.
                  <br />
                  Images, PDF, CSV, JSON, TXT, ZIP & more
                </p>
                <button type="button" className="primary" onClick={() => upload.current?.click()}>
                  Upload any file
                </button>
              </div>

              <button
                type="button"
                className="wide-button"
                onClick={() => replaceBgInput.current?.click()}
              >
                <Icon name="image" />{" "}
                {bgImage ? "Replace background image" : "Choose background image"}
              </button>

              <h3 className="section-heading">Background image fit</h3>
              <div className="category-tabs">
                {(["cover", "contain", "stretch", "tile"] as const).map((fit) => (
                  <button
                    key={fit}
                    type="button"
                    className={bgFit === fit ? "current" : ""}
                    onClick={() => {
                      if (bgImage) setCanvasBackgroundImage(bgImage, fit, bgOpacity);
                      else setBgFit(fit);
                    }}
                  >
                    {fit.toUpperCase()}
                  </button>
                ))}
              </div>

              <label className="effect-slider">
                <span>
                  Background image opacity
                  <b>{Math.round(bgOpacity)}%</b>
                </span>
                <input
                  aria-label="Background image opacity"
                  type="range"
                  min="0"
                  max="100"
                  value={bgOpacity}
                  onChange={(e) => setBgOpacity(+e.target.value)}
                />
              </label>

              {bgImage && (
                <button
                  type="button"
                  className="wide-button"
                  onClick={clearCanvasBackgroundImage}
                >
                  <Icon name="trash" /> Remove background image
                </button>
              )}

              <h3 className="section-heading">Asset folders</h3>
              <div className="category-tabs">
                {folders.map((fo) => (
                  <button
                    key={fo}
                    type="button"
                    onClick={() => setActiveFolder(fo)}
                    className={activeFolder === fo ? "current" : ""}
                  >
                    {fo}
                  </button>
                ))}
              </div>
              <div className="font-controls">
                <input
                  placeholder="New folder name"
                  value={newFolderName}
                  onChange={(e) => setNewFolderName(e.target.value)}
                />
                <button
                  type="button"
                  className="tiny-button"
                  onClick={() => {
                    const trimmed = newFolderName.trim();
                    if (!trimmed || folders.includes(trimmed)) return;
                    setFolders([...folders, trimmed]);
                    setActiveFolder(trimmed);
                    setNewFolderName("");
                    notify(`Folder "${trimmed}" created`);
                  }}
                >
                  + Folder
                </button>
              </div>

              {mediaAssets
                .filter((a) =>
                  activeFolder === "All Assets" ? true : a.folder === activeFolder,
                )
                .filter((a) => !search.trim() || a.name.toLowerCase().includes(search.toLowerCase()))
                .map((a) => (
                  <div key={a.id} className="saved-project-row">
                    <button
                      type="button"
                      className="saved-project"
                      onClick={() => placeImageAsElement(a.src, a.name, a.folder)}
                    >
                      <img className="asset-thumb" src={a.src} alt={a.name} />
                      <span className="project-meta">
                        <strong>{a.name}</strong>
                        <small>{a.folder}</small>
                      </span>
                    </button>
                    <button
                      type="button"
                      className="saved-project-delete"
                      title="Replace background with this image"
                      aria-label={`Replace background with ${a.name}`}
                      onClick={(e) => {
                        e.stopPropagation();
                        setCanvasBackgroundImage(a.src, bgFit, bgOpacity);
                      }}
                    >
                      <Icon name="image" size={15} />
                    </button>
                    <button
                      type="button"
                      className="saved-project-delete"
                      aria-label={`Remove ${a.name}`}
                      onClick={() => setMediaAssets((prev) => prev.filter((x) => x.id !== a.id))}
                    >
                      <Icon name="trash" size={15} />
                    </button>
                  </div>
                ))}

              {items
                .filter((i) => i.type === "image")
                .map((i) => (
                  <img
                    key={i.id}
                    className="asset-thumb"
                    src={i.fill}
                    alt={i.assetName || "Canvas asset"}
                    onClick={() =>
                      placeImageAsElement(i.fill, i.assetName || "Canvas image", i.folder || "Brand")
                    }
                  />
                ))}

              {filteredAssets.length > 0 && activeFolder !== "All Assets" && (
                <div className="section-heading">
                  <h3>
                    Items in {activeFolder} ({filteredAssets.length})
                  </h3>
                </div>
              )}
            </>
          ) : tab === "Templates" ? (
            <>
              <h3 className="section-heading">Templates Library</h3>
              <button
                type="button"
                className="blank-template"
                onClick={() => openNewProject("blank")}
              >
                <Icon name="plus" size={25} />
                <strong>Blank project</strong>
                <small>Start from scratch</small>
              </button>
              {templates
                .filter(
                  (t) =>
                    t.id !== "blank" &&
                    `${t.name} ${t.description}`.toLowerCase().includes(search.toLowerCase()),
                )
                .map((t) => (
                  <button
                    type="button"
                    className={"template-card template-" + t.id}
                    key={t.id}
                    style={{
                      background: `linear-gradient(135deg, ${t.background} 0%, #2e7d5b 100%)`,
                      color: "#ffffff",
                    }}
                    onClick={() => {
                      const next = t.buildItems(artboard.width, artboard.height);
                      change(next);
                      setBackground(t.background);
                      setBgImage(undefined);
                      setBgOpacity(100);
                      setName(t.name);
                      setSelected([]);
                      notify(`Applied "${t.name}" template`);
                    }}
                  >
                    <span>
                      {t.name}
                      <br />
                      <small style={{ opacity: 0.85, fontSize: 11 }}>{t.description}</small>
                    </span>
                    <small>USE TEMPLATE</small>
                  </button>
                ))}
            </>
          ) : tab === "Charts" ? (
            <>
              <h3 className="section-heading">Turn data into a story</h3>
              {["Bar chart", "Line graph", "Pie chart", "Table"].map((t, n) => (
                <button
                  type="button"
                  className="chart-option"
                  key={t}
                  onClick={() => {
                    const baseZ = nextZIndex;
                    if (n === 3) {
                      const tableGroupId = "table-" + uid();
                      const cells: Item[] = [];
                      for (let r = 0; r < 4; r++)
                        for (let c = 0; c < 3; c++)
                          cells.push({
                            id: uid(),
                            type: "button",
                            x: 80 + c * 160,
                            y: 100 + r * 45,
                            w: 155,
                            h: 40,
                            zIndex: baseZ,
                            fill: r === 0 ? DEFAULT_GREEN : "#eaf6ee",
                            text:
                              r === 0
                                ? ["Metric", "2024", "2025"][c]
                                : ["Revenue", "Growth", "Projects"][r - 1],
                            color: r === 0 ? "#ffffff" : "#1b4332",
                            size: 14,
                            group: tableGroupId,
                          });
                      change([...items, ...cells]);
                      setSelected(cells.map((i) => i.id));
                    } else if (n === 2) add("pie", { fill: DEFAULT_GREEN, w: 220, h: 220 });
                    else if (n === 1) add("graph", { fill: "transparent", w: 360, h: 220 });
                    else {
                      const chartGroupId = "barchart-" + uid();
                      const barPalette = ["#2e7d5b", "#459b6d", "#78c27b", "#203c37", "#14532d"];
                      const bars = [100, 180, 135, 240, 200].map((h, k) => ({
                        id: uid(),
                        type: "rect",
                        x: 120 + k * 65,
                        y: 400 - h,
                        w: 44,
                        h,
                        zIndex: baseZ + k,
                        fill: barPalette[k % barPalette.length],
                        group: chartGroupId,
                      }));
                      change([...items, ...bars]);
                      setSelected(bars.map((b) => b.id));
                      notify("Bar chart grouped — drag any bar to move the complete chart");
                    }
                  }}
                >
                  <Icon name="chart" size={24} />
                  {t}
                  <span>+</span>
                </button>
              ))}
            </>
          ) : (
            <>
              <h3 className="section-heading">Make your mark</h3>
              <p className="draw-description">
                Click and drag on the artboard to draw smooth strokes. Pick a color and brush size.
              </p>
              <div className="swatches">
                {colors.map((c) => (
                  <button
                    type="button"
                    key={c}
                    style={{
                      background: c,
                      outline: brushColor === c ? "2px solid currentColor" : "none",
                    }}
                    onClick={() => {
                      setTool("Draw");
                      setBrushColor(c);
                      clipboard.current = [{ fill: c } as Item];
                    }}
                  />
                ))}
              </div>
              <label className="effect-slider">
                <span>
                  Brush size
                  <b>{brushSize} px</b>
                </span>
                <input
                  type="range"
                  min="2"
                  max="36"
                  value={brushSize}
                  onChange={(e) => setBrushSize(+e.target.value)}
                />
              </label>
              <button
                type="button"
                className={"wide-button " + (tool === "Draw" ? "selected-tool" : "")}
                onClick={() => setTool("Draw")}
              >
                <Icon name="pen" /> Freehand pen
              </button>
              <button
                type="button"
                className="wide-button"
                onClick={() => {
                  const filtered = items.filter((i) => i.type !== "stroke");
                  change(filtered);
                  notify("Cleared drawn strokes");
                }}
              >
                <Icon name="trash" /> Clear all strokes
              </button>
              <button type="button" className="wide-button" onClick={() => setTool("Select")}>
                <Icon name="arrow" /> Back to selection
              </button>
            </>
          )}

          <div className="library-footer">
            <span className="cs-logo">
              C<span>&</span>S
            </span>
            <div>
              Built for your next big idea.<small>A C&S Electric workspace</small>
            </div>
          </div>
        </aside>

        <main className="editor">
          <div className="canvas-toolbar">
            <div className="toolbar-left">
              <button
                type="button"
                onClick={() => setTool(tool === "Select" ? "Draw" : "Select")}
                className="tool-select"
              >
                <Icon name={tool === "Select" ? "arrow" : "pen"} size={16} />
                <span>{tool}</span>
                <Icon name="down" size={12} />
              </button>
              <span className="separator" />
              <button
                type="button"
                onClick={() => {
                  setDimensions({ ...artboard });
                  setLockRatio(false);
                  setModal("resize");
                }}
              >
                Resize <Icon name="down" size={12} />
              </button>
              <button
                type="button"
                onClick={() => setShowGrid(!showGrid)}
                className={showGrid ? "on" : ""}
              >
                <Icon name="grid" size={15} /> Grid
              </button>
              <button
                type="button"
                onClick={() => setShowGuides(!showGuides)}
                className={showGuides ? "on" : ""}
              >
                Guides
              </button>
              <button
                type="button"
                onClick={() => setSmartSnap(!smartSnap)}
                className={smartSnap ? "on" : ""}
                title="Toggle Figma-style smart alignment lines"
              >
                Snap
              </button>
              <button
                type="button"
                onClick={() => setModal("laydrop")}
                title="Auto-align elements with smart layout"
              >
                Auto Align
              </button>
              <button
                type="button"
                onClick={() => replaceBgInput.current?.click()}
                title="Replace background image"
              >
                Replace BG
              </button>
              <button
                type="button"
                onClick={clearCanvasBackgroundImage}
                disabled={!bgImage}
                title="Remove background image"
              >
                Remove BG
              </button>
              {active && (
                <button
                  type="button"
                  onClick={() => setCropMode(!cropMode)}
                  className={cropMode ? "on" : ""}
                >
                  {cropMode ? "Done Crop" : "Crop"}
                </button>
              )}
            </div>
            <div className="toolbar-right">
              <span className="size-label">
                {artboard.width} × {artboard.height} px
              </span>
              {iconButton("more", "Artboard options", () => setModal("canvas"))}
            </div>
          </div>

          <div className="canvas-workspace">
            <div className="ruler horizontal">
              {Array.from({ length: 16 }, (_, i) => (
                <span key={i}>{i * 100}</span>
              ))}
            </div>
            <div className="ruler vertical">
              {Array.from({ length: 10 }, (_, i) => (
                <span key={i}>{i * 100}</span>
              ))}
            </div>
            <div className="artboard-area">
              <div className="page-label">
                <span>
                  {currentPage.title || "Page 1"} <span>—</span> {name}
                </span>
                <button
                  type="button"
                  className="tiny-button"
                  onClick={() => addPage(false)}
                  title="Add another page"
                >
                  + Add Page
                </button>
              </div>
              <div
                className="canvas-wrapper"
                style={{
                  width: (artboard.width * zoom) / 100,
                  height: (artboard.height * zoom) / 100,
                }}
              >
                <div
                  ref={canvas}
                  className={"artboard " + (showGrid ? "grid-on" : "")}
                  style={{
                    width: artboard.width,
                    height: artboard.height,
                    transform: `scale(${zoom / 100})`,
                    backgroundColor: background,
                    position: "relative",
                    outline: isFileDropping ? "3px dashed #459b6d" : undefined,
                  }}
                  onDragOver={(e) => {
                    e.preventDefault();
                    if (e.dataTransfer?.types?.includes("Files")) setIsFileDropping(true);
                  }}
                  onDrop={(e) => {
                    e.preventDefault();
                    setIsFileDropping(false);
                    const r = e.currentTarget.getBoundingClientRect();
                    const dropX = (e.clientX - r.left) / (zoom / 100);
                    const dropY = (e.clientY - r.top) / (zoom / 100);
                    if (e.dataTransfer?.files?.length) {
                      handleDroppedFiles(e.dataTransfer.files, dropX, dropY);
                      return;
                    }
                    const type = e.dataTransfer.getData("shape");
                    if (type) {
                      add(type, { x: dropX, y: dropY });
                    }
                  }}
                  onPointerDown={(e) => {
                    if (e.button !== 0) return;
                    setCropMode(false);
                    const r = e.currentTarget.getBoundingClientRect();
                    const x = Math.round((e.clientX - r.left) / (zoom / 100));
                    const y = Math.round((e.clientY - r.top) / (zoom / 100));

                    if (tool === "Draw") {
                      setSelected([]);
                      const id = uid();
                      const activeBrushColor = clipboard.current[0]?.fill || brushColor;
                      const strokeItem: Item = {
                        id,
                        type: "stroke",
                        x,
                        y,
                        w: Math.max(brushSize * 2, 12),
                        h: Math.max(brushSize * 2, 12),
                        zIndex: nextZIndex,
                        fill: activeBrushColor,
                        size: brushSize,
                        points: [{ x: 0, y: 0 }],
                        folder: "Brand",
                      };
                      change([...items, strokeItem]);
                      drag.current = {
                        draw: true,
                        strokeId: id,
                        originX: x,
                        originY: y,
                      };
                      e.currentTarget.setPointerCapture(e.pointerId);
                      return;
                    }

                    if (!e.shiftKey) setSelected([]);
                    drag.current = {
                      marquee: true,
                      startX: x,
                      startY: y,
                      shift: e.shiftKey,
                      baseSelected: e.shiftKey ? [...selected] : [],
                    };
                    setMarquee({ x, y, w: 0, h: 0 });
                    e.currentTarget.setPointerCapture(e.pointerId);
                  }}
                  onPointerMove={(e) => {
                    if (drag.current?.marquee) {
                      const r = e.currentTarget.getBoundingClientRect();
                      const curX = Math.round((e.clientX - r.left) / (zoom / 100));
                      const curY = Math.round((e.clientY - r.top) / (zoom / 100));
                      const { startX, startY, shift, baseSelected } = drag.current;
                      const boxX = Math.min(startX, curX);
                      const boxY = Math.min(startY, curY);
                      const boxW = Math.abs(curX - startX);
                      const boxH = Math.abs(curY - startY);
                      setMarquee({ x: boxX, y: boxY, w: boxW, h: boxH });

                      const hits = items
                        .filter((it) => !it.hidden && !it.locked)
                        .filter((it) => {
                          const ix2 = it.x + it.w;
                          const iy2 = it.y + it.h;
                          const mx2 = boxX + boxW;
                          const my2 = boxY + boxH;
                          return it.x < mx2 && ix2 > boxX && it.y < my2 && iy2 > boxY;
                        })
                        .map((it) => it.id);

                      setSelected(
                        shift ? Array.from(new Set([...baseSelected, ...hits])) : hits,
                      );
                      return;
                    }

                    if (drag.current?.draw && drag.current.strokeId) {
                      const r = e.currentTarget.getBoundingClientRect();
                      const px = Math.round((e.clientX - r.left) / (zoom / 100));
                      const py = Math.round((e.clientY - r.top) / (zoom / 100));
                      const { strokeId, originX, originY } = drag.current;
                      setItems((prev) =>
                        prev.map((it) => {
                          if (it.id !== strokeId) return it;
                          const nextPts = [
                            ...(it.points || []),
                            { x: px - originX, y: py - originY },
                          ];
                          const xs = nextPts.map((p) => p.x);
                          const ys = nextPts.map((p) => p.y);
                          const minX = Math.min(0, ...xs);
                          const minY = Math.min(0, ...ys);
                          const maxX = Math.max(it.size || 6, ...xs);
                          const maxY = Math.max(it.size || 6, ...ys);
                          return {
                            ...it,
                            w: Math.max(it.size || 6, maxX - minX + (it.size || 6)),
                            h: Math.max(it.size || 6, maxY - minY + (it.size || 6)),
                            points: nextPts,
                          };
                        }),
                      );
                    }
                  }}
                  onPointerUp={() => {
                    if (drag.current?.marquee) {
                      setMarquee(null);
                    }
                    setSnapLines([]);
                    drag.current = null;
                  }}
                >
                  <div
                    className="artboard-bg-image"
                    style={getBackgroundLayerStyle(bgImage, bgFit, bgOpacity)}
                  />

                  {marquee && (marquee.w > 2 || marquee.h > 2) && (
                    <div
                      style={{
                        position: "absolute",
                        left: marquee.x,
                        top: marquee.y,
                        width: marquee.w,
                        height: marquee.h,
                        border: "1.5px dashed #ef4444",
                        background: "rgba(239, 68, 68, 0.14)",
                        zIndex: 9999,
                        pointerEvents: "none",
                      }}
                    />
                  )}

                  {isFileDropping && (
                    <div
                      style={{
                        position: "absolute",
                        inset: 12,
                        border: "2px dashed #459b6d",
                        borderRadius: 12,
                        background: "rgba(46, 125, 91, 0.14)",
                        color: "#ffffff",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        fontSize: 16,
                        fontWeight: 600,
                        zIndex: 50,
                        pointerEvents: "none",
                      }}
                    >
                      Drop any file to place on canvas or set as background
                    </div>
                  )}

                  {showGuides && (
                    <>
                      <div
                        style={{
                          position: "absolute",
                          left: "50%",
                          top: 0,
                          bottom: 0,
                          width: 1,
                          background: "rgba(239, 68, 68, 0.25)",
                          pointerEvents: "none",
                          zIndex: 9990,
                        }}
                      />
                      <div
                        style={{
                          position: "absolute",
                          top: "50%",
                          left: 0,
                          right: 0,
                          height: 1,
                          background: "rgba(239, 68, 68, 0.25)",
                          pointerEvents: "none",
                          zIndex: 9990,
                        }}
                      />
                    </>
                  )}

                  {snapLines.map((gl, idx) =>
                    gl.axis === "x" ? (
                      <div
                        key={`gx-${idx}`}
                        style={{
                          position: "absolute",
                          left: gl.pos,
                          top: Math.max(0, gl.from),
                          height: Math.max(4, gl.to - gl.from),
                          width: 1.5,
                          background: "#ef4444",
                          pointerEvents: "none",
                          zIndex: 9995,
                        }}
                      />
                    ) : (
                      <div
                        key={`gy-${idx}`}
                        style={{
                          position: "absolute",
                          top: gl.pos,
                          left: Math.max(0, gl.from),
                          width: Math.max(4, gl.to - gl.from),
                          height: 1.5,
                          background: "#ef4444",
                          pointerEvents: "none",
                          zIndex: 9995,
                        }}
                      />
                    ),
                  )}

                  {[...items]
                    .filter((i) => !i.hidden)
                    .sort((a, b) => (a.zIndex ?? 1) - (b.zIndex ?? 1))
                    .map((i) => {
                      const isButton = i.type === "button";
                      const isMockup = i.type === "mockup";
                      const isStroke = i.type === "stroke";
                      const isSelected = selected.includes(i.id);
                      const isCroppingThis = isSelected && cropMode;
                      const isHovered = hoveredButtonId === i.id && !i.disabledState;
                      const variant = i.buttonVariant || "solid";
                      const cRect: CropRect = { ...DEFAULT_CROP, ...(i.crop || {}) };

                      const computedRadius =
                        i.type === "circle"
                          ? "50%"
                          : isButton
                            ? i.buttonRadius ?? (variant === "pill" ? 999 : 8)
                            : isMockup
                              ? i.buttonRadius ?? 12
                              : i.type === "text" && i.textBg
                                ? 6
                                : 0;

                      const computedBg =
                        i.type === "text"
                          ? i.textBg || "transparent"
                          : i.type === "image" || isStroke
                            ? "transparent"
                            : isButton && isHovered && i.hoverFill
                              ? i.hoverFill
                              : isButton && (variant === "outline" || variant === "ghost")
                                ? "transparent"
                                : i.fill;

                      const computedFg =
                        isButton && isHovered && i.hoverColor ? i.hoverColor : i.color;

                      const computedBorder = isButton
                        ? `${i.borderWidth ?? (variant === "ghost" ? 0 : 1.5)}px solid ${
                            i.borderColor || i.color || i.fill || DEFAULT_GREEN
                          }`
                        : isMockup
                          ? `2px solid ${i.borderColor || "rgba(134, 239, 172, 0.35)"}`
                          : undefined;

                      const clipVal = getCropClipPath(i, isCroppingThis);

                      return (
                        <div
                          key={i.id}
                          className={
                            "canvas-item " +
                            (isSelected ? "is-selected" : "") +
                            " item-" +
                            i.type
                          }
                          style={{
                            left: i.x,
                            top: i.y,
                            width: i.w,
                            height: i.h,
                            minWidth: i.type === "text" ? i.w : undefined,
                            minHeight: i.type === "text" ? i.h : undefined,
                            zIndex: i.zIndex ?? 1,
                            overflow: i.type === "text" ? "visible" : undefined,
                            background: computedBg,
                            border: computedBorder,
                            color: computedFg,
                            fontSize: i.size,
                            fontFamily: i.font || "Arial",
                            fontWeight: i.weight || (isButton ? 600 : 400),
                            fontStyle: i.italic ? "italic" : "normal",
                            textAlign: i.align || (isButton || isMockup ? "center" : "left"),
                            lineHeight: i.lineHeight || 1.2,
                            letterSpacing: i.letterSpacing ? `${i.letterSpacing}px` : undefined,
                            textShadow: i.textShadow || undefined,
                            filter: buildFilterStyle(i),
                            mixBlendMode: i.blendMode || "normal",
                            transform: buildTransformStyle(i),
                            opacity: ((i.opacity ?? 100) / 100) * (i.disabledState ? 0.55 : 1),
                            borderRadius: computedRadius,
                            clipPath: clipVal,
                          }}
                          onMouseEnter={() => {
                            if (isButton) setHoveredButtonId(i.id);
                          }}
                          onMouseLeave={() => {
                            if (hoveredButtonId === i.id) setHoveredButtonId(null);
                          }}
                          onPointerDown={(e) => pointerDown(e, i)}
                          onPointerMove={pointerMove}
                          onPointerUp={() => {
                            setSnapLines([]);
                            drag.current = null;
                          }}
                          onDoubleClick={(e) => {
                            if (i.type === "image") {
                              setCropMode((prev) => !prev);
                            } else if (i.text) {
                              (
                                e.currentTarget.querySelector(".editable-text") as HTMLElement
                              )?.focus();
                            }
                          }}
                        >
                          {isStroke ? (
                            <svg
                              width="100%"
                              height="100%"
                              viewBox={`0 0 ${Math.max(20, i.w)} ${Math.max(20, i.h)}`}
                              style={{ overflow: "visible" }}
                            >
                              <polyline
                                fill="none"
                                stroke={i.fill || DEFAULT_GREEN}
                                strokeWidth={i.size || 6}
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                points={(i.points || [{ x: 0, y: 0 }])
                                  .map((p) => `${p.x + (i.size || 6)},${p.y + (i.size || 6)}`)
                                  .join(" ")}
                              />
                            </svg>
                          ) : i.type === "pie" ? (
                            <svg width="100%" height="100%" viewBox="0 0 100 100">
                              <circle cx="50" cy="50" r="49" fill={i.fill} />
                              <path d="M50 50V1A49 49 0 0 1 96.6 65.1Z" fill="#86efac" />
                              <path d="M50 50 96.6 65.1A49 49 0 0 1 21.2 89.6Z" fill="#1b4332" />
                            </svg>
                          ) : i.type === "graph" ? (
                            <svg width="100%" height="100%" viewBox="0 0 360 220">
                              <path
                                d="M20 10V200H350M20 150H350M20 100H350M20 50H350"
                                stroke="#ffffff33"
                                fill="none"
                              />
                              <path
                                d="m20 175 60-50 60 15 60-70 60 30 70-80"
                                stroke="#459b6d"
                                strokeWidth="4"
                                fill="none"
                              />
                              {[20, 80, 140, 200, 260, 330].map((x, n) => (
                                <circle
                                  key={x}
                                  cx={x}
                                  cy={[175, 125, 140, 70, 100, 20][n]}
                                  r="5"
                                  fill="#459b6d"
                                />
                              ))}
                            </svg>
                          ) : i.type === "image" ? (
                            <img
                              src={i.fill}
                              draggable={false}
                              alt={i.assetName || "Uploaded element"}
                              style={{
                                width: "100%",
                                height: "100%",
                                objectFit: "cover",
                              }}
                            />
                          ) : isButton ? (
                            <div
                              style={{
                                width: "100%",
                                height: "100%",
                                padding: "0 14px",
                                display: "flex",
                                flexDirection: "column",
                                alignItems: "center",
                                justifyContent: "center",
                                gap: 2,
                                boxSizing: "border-box",
                              }}
                            >
                              <span style={{ display: "inline-flex", alignItems: "center", gap: 6 }}>
                                <span
                                  className="editable-text"
                                  contentEditable={isSelected}
                                  suppressContentEditableWarning
                                  onPointerDown={(e) => {
                                    if (document.activeElement === e.target) e.stopPropagation();
                                  }}
                                  onBlur={(e) => {
                                    const val = e.currentTarget.innerText;
                                    if (val !== i.text)
                                      change(
                                        items.map((it) =>
                                          it.id === i.id ? { ...it, text: val } : it,
                                        ),
                                      );
                                  }}
                                >
                                  {i.text}
                                </span>
                                {i.buttonIcon && <span>{i.buttonIcon}</span>}
                              </span>
                              {i.buttonSubtext && (
                                <small style={{ fontSize: 10, opacity: 0.8 }}>{i.buttonSubtext}</small>
                              )}
                            </div>
                          ) : isMockup ? (
                            <div
                              style={{
                                width: "100%",
                                height: "100%",
                                padding: 12,
                                display: "flex",
                                flexDirection: "column",
                                justifyContent: "space-between",
                                boxSizing: "border-box",
                              }}
                            >
                              <div
                                style={{
                                  display: "flex",
                                  gap: 5,
                                  alignItems: "center",
                                  opacity: 0.8,
                                  fontSize: 10,
                                  borderBottom: "1px solid rgba(255,255,255,0.14)",
                                  paddingBottom: 6,
                                }}
                              >
                                <span style={{ color: "#86efac" }}>●</span>
                                <span style={{ color: "#459b6d" }}>●</span>
                                <span style={{ color: "#d9f889" }}>●</span>
                                <span>{i.assetName || "Smart Mockup"}</span>
                              </div>
                              <span
                                className="editable-text"
                                contentEditable={isSelected}
                                suppressContentEditableWarning
                                onPointerDown={(e) => {
                                  if (document.activeElement === e.target) e.stopPropagation();
                                }}
                                onBlur={(e) => {
                                  const val = e.currentTarget.innerText;
                                  if (val !== i.text)
                                    change(
                                      items.map((it) =>
                                        it.id === i.id ? { ...it, text: val } : it,
                                      ),
                                    );
                                }}
                              >
                                {i.text}
                              </span>
                              <div style={{ fontSize: 10, opacity: 0.65 }}>
                                {i.mockupStyle === "phone" ? "9:41 • 5G" : "C&S Studio Mockup"}
                              </div>
                            </div>
                          ) : i.text !== undefined ? (
                            <span
                              className="editable-text"
                              contentEditable={isSelected}
                              suppressContentEditableWarning
                              style={{
                                display: "block",
                                width: "100%",
                                padding: i.textBg ? "6px 8px" : "2px 4px",
                                whiteSpace: "pre-wrap",
                                wordBreak: "break-word",
                              }}
                              onPointerDown={(e) => {
                                if (document.activeElement === e.target) e.stopPropagation();
                              }}
                              onBlur={(e) => {
                                const val = e.currentTarget.innerText;
                                if (val !== i.text)
                                  change(
                                    items.map((it) =>
                                      it.id === i.id ? { ...it, text: val } : it,
                                    ),
                                  );
                              }}
                            >
                              {i.text}
                            </span>
                          ) : null}

                          {(i.vignette || 0) > 0 && (
                            <div
                              style={{
                                position: "absolute",
                                inset: 0,
                                pointerEvents: "none",
                                borderRadius: computedRadius,
                                boxShadow: `inset 0 0 ${Math.round((i.vignette || 0) * 1.4)}px rgba(0,0,0,${Math.min(
                                  0.85,
                                  ((i.vignette || 0) / 100) * 0.85,
                                )})`,
                              }}
                            />
                          )}

                          {isCroppingThis && (
                            <>
                              <div
                                style={{
                                  position: "absolute",
                                  inset: 0,
                                  background: "rgba(15, 23, 42, 0.48)",
                                  pointerEvents: "none",
                                }}
                              />
                              <div
                                data-crop-handle="move"
                                title="Drag inside to move crop area"
                                style={{
                                  position: "absolute",
                                  left: `${cRect.x}%`,
                                  top: `${cRect.y}%`,
                                  width: `${cRect.w}%`,
                                  height: `${cRect.h}%`,
                                  border: "2px solid #4f86f7",
                                  background: "rgba(255, 255, 255, 0.08)",
                                  boxShadow: "0 0 0 9999px rgba(15, 23, 42, 0.42)",
                                  cursor: "move",
                                  boxSizing: "border-box",
                                }}
                              >
                                {cropHandles.map((h) => (
                                  <span
                                    key={h.handle}
                                    data-crop-handle={h.handle}
                                    style={{
                                      position: "absolute",
                                      width: 10,
                                      height: 10,
                                      background: "#ffffff",
                                      border: "2px solid #4f86f7",
                                      borderRadius: 2,
                                      cursor: h.cursor,
                                      ...h.style,
                                    }}
                                  />
                                ))}
                              </div>
                            </>
                          )}

                          {isSelected && !isCroppingThis && (
                            <>
                              <span className="selection-tag">
                                {Math.round(i.w)} × {Math.round(i.h)} · Z:{i.zIndex ?? 1}
                              </span>
                              {allSideResizeHandles.map((h) => (
                                <span
                                  key={h.handle}
                                  data-resize-handle={h.handle}
                                  className={h.handle === "se" ? "handle br" : "handle"}
                                  style={{
                                    position: "absolute",
                                    width: 10,
                                    height: 10,
                                    background: "#ffffff",
                                    border: "2px solid #2e7d5b",
                                    borderRadius: 2,
                                    cursor: h.cursor,
                                    zIndex: 20,
                                    ...h.style,
                                  }}
                                />
                              ))}
                            </>
                          )}
                        </div>
                      );
                    })}
                </div>
              </div>
              <div style={{ display: "flex", gap: 8, marginTop: 10, flexWrap: "wrap" }}>
                <button type="button" className="add-page" onClick={() => addPage(false)}>
                  <Icon name="plus" size={14} /> Add page
                </button>
                <button type="button" className="add-page" onClick={() => openNewProject()}>
                  <Icon name="plus" size={14} /> Create a new project
                </button>
              </div>
            </div>

            <div className="floating-tools">
              {iconButton(
                "arrow",
                "Select tool · V",
                () => {
                  setTool("Select");
                  setCropMode(false);
                },
                tool === "Select" && !cropMode ? "active" : "",
              )}
              {iconButton("pen", "Draw tool", () => {
                setTool("Draw");
                setCropMode(false);
                setTab("Draw");
                setLibraryOpen(true);
              })}
              <span />
              {iconButton("text", "Add text · T", () => add("text"))}
              {iconButton("shape", "Add rectangle · R", () => add("rect"))}
              {iconButton("image", "Upload any file", () => upload.current?.click())}
            </div>
          </div>

          <footer className="canvas-footer">
            <button
              type="button"
              onClick={() => {
                setPanel(panel === "Layers" ? "Design" : "Layers");
                setInspectorOpen(true);
              }}
            >
              <Icon name="layers" size={15} /> Layers
            </button>
            <button
              type="button"
              className="mobile-inspector-toggle"
              onClick={() => {
                setPanel("Design");
                setInspectorOpen(true);
              }}
            >
              <Icon name="align" size={15} /> Design
            </button>
            <span className="page-count">
              {currentPage.title || "Page 1"} (
              {pages.findIndex((p) => p.id === currentPage.id) + 1} / {pages.length})
            </span>
            <div className="zoom-control">
              <button type="button" onClick={() => setZoom(Math.max(5, zoom - 10))}>
                −
              </button>
              <input
                aria-label="Artboard zoom"
                type="range"
                min="5"
                max="125"
                value={zoom}
                onChange={(e) => setZoom(+e.target.value)}
              />
              <button type="button" onClick={() => setZoom(Math.min(125, zoom + 10))}>
                +
              </button>
              <button type="button" onClick={() => setZoom(75)}>
                {zoom}% <Icon name="down" size={10} />
              </button>
              {iconButton("expand", "Fit artboard", () => fitBoard(artboard))}
            </div>
          </footer>
        </main>

        <aside className={"inspector " + (inspectorOpen ? "mobile-open" : "")}>
          <div className="inspector-close">
            <span>Element properties</span>
            {iconButton("close", "Close properties", () => setInspectorOpen(false))}
          </div>
          <div className="inspector-tabs">
            {["Design", "Layers"].map((p) => (
              <button
                key={p}
                type="button"
                className={panel === p ? "current" : ""}
                onClick={() => setPanel(p)}
              >
                {p}
              </button>
            ))}
            {iconButton("more", "More actions", () => setModal("actions"))}
          </div>

          {panel === "Layers" ? (
            <div className="layer-list">
              {[...items]
                .sort((a, b) => (b.zIndex ?? 1) - (a.zIndex ?? 1))
                .map((i) => (
                  <div key={i.id} className={selected.includes(i.id) ? "selected" : ""}>
                    <button
                      type="button"
                      onClick={(e) => setSelected(e.shiftKey ? [...selected, i.id] : [i.id])}
                    >
                      <Icon
                        name={i.type === "text" ? "text" : i.type === "image" ? "image" : "shape"}
                        size={15}
                      />
                      <span>
                        {i.text?.split("\n")[0] || i.assetName || i.type} (Z:{i.zIndex ?? 1})
                      </span>
                    </button>
                    <button
                      type="button"
                      className="tiny-button"
                      title="Layer up"
                      onClick={() =>
                        change(
                          items.map((it) =>
                            it.id === i.id ? { ...it, zIndex: (it.zIndex ?? 1) + 1 } : it,
                          ),
                        )
                      }
                    >
                      ↑
                    </button>
                    <button
                      type="button"
                      className="tiny-button"
                      title="Layer down"
                      onClick={() =>
                        change(
                          items.map((it) =>
                            it.id === i.id
                              ? { ...it, zIndex: Math.max(1, (it.zIndex ?? 1) - 1) }
                              : it,
                          ),
                        )
                      }
                    >
                      ↓
                    </button>
                    {iconButton("eye", "Toggle visibility", () =>
                      change(
                        items.map((it) => (it.id === i.id ? { ...it, hidden: !it.hidden } : it)),
                      ),
                    )}
                    {iconButton("lock", "Toggle lock", () =>
                      change(
                        items.map((it) => (it.id === i.id ? { ...it, locked: !it.locked } : it)),
                      ),
                    )}
                  </div>
                ))}
            </div>
          ) : (
            <>
              <div className="selection-heading">
                <div className="selection-icon">
                  <Icon name={active?.type === "text" ? "text" : "shape"} size={18} />
                </div>
                <div>
                  <strong>
                    {selected.length > 1
                      ? `${selected.length} elements`
                      : active
                        ? active.type === "text"
                          ? "Text"
                          : active.type.charAt(0).toUpperCase() + active.type.slice(1)
                        : "Artboard"}
                  </strong>
                  <small>
                    {selected.length > 1
                      ? "Multiple selection"
                      : active
                        ? `Z-Index: ${active.zIndex ?? 1}`
                        : "No element selected"}
                  </small>
                </div>
                {iconButton("lock", "Lock selection", () => update({ locked: !active?.locked }))}
              </div>

              {active && cropMode ? (
                <section>
                  <div className="section-heading">
                    <h3>Crop options</h3>
                    <button
                      type="button"
                      className="tiny-button"
                      onClick={() => {
                        update({ crop: undefined });
                        setCropMode(false);
                      }}
                    >
                      Reset
                    </button>
                  </div>
                  <div className="category-tabs">
                    {(["free", "1:1", "4:3", "16:9"] as const).map((r) => (
                      <button
                        key={r}
                        type="button"
                        className={cropAspect === r ? "current" : ""}
                        onClick={() => applyCropAspect(r)}
                      >
                        {r.toUpperCase()}
                      </button>
                    ))}
                  </div>
                  <label className="setup-label">
                    Width (px)
                    <input
                      aria-label="Crop Width (px)"
                      type="number"
                      min={10}
                      max={Math.round(active.w)}
                      value={cropPxWidth}
                      onChange={(e) => updateCropFromPixels({ width: +e.target.value })}
                    />
                  </label>
                  <label className="setup-label">
                    Height (px)
                    <input
                      aria-label="Crop Height (px)"
                      type="number"
                      min={10}
                      max={Math.round(active.h)}
                      value={cropPxHeight}
                      onChange={(e) => updateCropFromPixels({ height: +e.target.value })}
                    />
                  </label>
                  <label className="setup-label">
                    Position X (px)
                    <input
                      aria-label="Crop Position X (px)"
                      type="number"
                      min={0}
                      max={Math.max(0, Math.round(active.w - cropPxWidth))}
                      value={cropPxX}
                      onChange={(e) => updateCropFromPixels({ posX: +e.target.value })}
                    />
                  </label>
                  <label className="setup-label">
                    Position Y (px)
                    <input
                      aria-label="Crop Position Y (px)"
                      type="number"
                      min={0}
                      max={Math.max(0, Math.round(active.h - cropPxHeight))}
                      value={cropPxY}
                      onChange={(e) => updateCropFromPixels({ posY: +e.target.value })}
                    />
                  </label>
                  <button
                    type="button"
                    className="primary create-project-submit"
                    onClick={() => {
                      setCropMode(false);
                      notify("Crop applied");
                    }}
                  >
                    Done cropping
                  </button>
                </section>
              ) : (
                <>
                  <section>
                    <div className="section-heading">
                      <h3>Position & auto align</h3>
                      <button
                        type="button"
                        className="tiny-button"
                        onClick={() => setModal("laydrop")}
                      >
                        Auto Align
                      </button>
                    </div>
                    <div className="text-style-row">
                      <button type="button" title="Move layer up" onClick={() => adjustLayerZ(1)}>
                        Layer +Z
                      </button>
                      <button type="button" title="Move layer down" onClick={() => adjustLayerZ(-1)}>
                        Layer −Z
                      </button>
                      <button
                        type="button"
                        title="Bring to front"
                        onClick={() => {
                          update({ zIndex: nextZIndex });
                          notify("Brought to front");
                        }}
                      >
                        Front
                      </button>
                      <button
                        type="button"
                        title="Send to back"
                        onClick={() => {
                          update({ zIndex: 1 });
                          notify("Sent to back");
                        }}
                      >
                        Back
                      </button>
                    </div>
                    <div className="align-tools">
                      {["Left", "Center", "Right", "Top", "Middle", "Bottom"].map((a, n) => (
                        <button
                          key={a}
                          type="button"
                          title={"Align " + a}
                          onClick={() => {
                            change(
                              items.map((i) =>
                                selected.includes(i.id)
                                  ? {
                                      ...i,
                                      ...(n < 3
                                        ? {
                                            x:
                                              n === 0
                                                ? 0
                                                : n === 1
                                                  ? (artboard.width - i.w) / 2
                                                  : artboard.width - i.w,
                                          }
                                        : {
                                            y:
                                              n === 3
                                                ? 0
                                                : n === 4
                                                  ? (artboard.height - i.h) / 2
                                                  : artboard.height - i.h,
                                          }),
                                    }
                                  : i,
                              ),
                            );
                          }}
                        >
                          <span style={{ transform: `rotate(${n > 2 ? 90 : 0}deg)` }}>
                            <Icon name="align" size={17} />
                          </span>
                        </button>
                      ))}
                    </div>
                    <div className="field-grid">
                      {[
                        ["X", "x"],
                        ["Y", "y"],
                        ["W", "w"],
                        ["H", "h"],
                      ].map(([label, key]) => (
                        <label className="number-field" key={key}>
                          <span>{label}</span>
                          <input
                            aria-label={label}
                            type="number"
                            value={Math.round(Number(active?.[key as keyof Item] || 0))}
                            onChange={(e) => update({ [key]: +e.target.value })}
                          />
                          {(key === "w" || key === "h") && <small>px</small>}
                        </label>
                      ))}
                    </div>
                    <div className="rotation-row">
                      <label className="number-field">
                        <Icon name="rotate" size={13} />
                        <input
                          aria-label="Rotation"
                          type="number"
                          value={active?.rotation || 0}
                          onChange={(e) => update({ rotation: +e.target.value })}
                        />
                        <span>°</span>
                      </label>
                      {iconButton("rotate", "Rotate 90 degrees", () =>
                        update({ rotation: ((active?.rotation || 0) + 90) % 360 }),
                      )}
                      {iconButton("copy", "Duplicate", () => {
                        clipboard.current = chosen;
                        paste();
                      })}
                    </div>
                    <div className="text-style-row">
                      <button
                        type="button"
                        title="Flip horizontal"
                        onClick={() => update({ flipX: !active?.flipX })}
                      >
                        Flip X
                      </button>
                      <button
                        type="button"
                        title="Flip vertical"
                        onClick={() => update({ flipY: !active?.flipY })}
                      >
                        Flip Y
                      </button>
                      <button
                        type="button"
                        title="Toggle interactive crop mode"
                        onClick={() => setCropMode((prev) => !prev)}
                      >
                        {cropMode ? "Exit Crop" : "Crop"}
                      </button>
                    </div>
                  </section>

                  <section>
                    <div className="section-heading">
                      <h3>Background image</h3>
                      <div style={{ display: "flex", gap: 6 }}>
                        <button
                          type="button"
                          className="tiny-button"
                          onClick={() => replaceBgInput.current?.click()}
                        >
                          {bgImage ? "Replace" : "Choose"}
                        </button>
                        {bgImage && (
                          <button
                            type="button"
                            className="tiny-button"
                            onClick={clearCanvasBackgroundImage}
                          >
                            Remove
                          </button>
                        )}
                      </div>
                    </div>
                    <div className="category-tabs">
                      {(["cover", "contain", "stretch", "tile"] as const).map((fit) => (
                        <button
                          key={fit}
                          type="button"
                          className={bgFit === fit ? "current" : ""}
                          onClick={() => {
                            if (bgImage) setCanvasBackgroundImage(bgImage, fit, bgOpacity);
                            else setBgFit(fit);
                          }}
                        >
                          {fit.toUpperCase()}
                        </button>
                      ))}
                    </div>
                    <label className="effect-slider">
                      <span>
                        BG Opacity
                        <b>{Math.round(bgOpacity)}%</b>
                      </span>
                      <input
                        aria-label="BG Opacity"
                        type="range"
                        min="0"
                        max="100"
                        value={bgOpacity}
                        onChange={(e) => setBgOpacity(+e.target.value)}
                      />
                    </label>
                  </section>

                  {active?.type === "button" && (
                    <section>
                      <div className="section-heading">
                        <h3>Button studio</h3>
                      </div>
                      <label className="setup-label">
                        Label
                        <input
                          value={active.text || ""}
                          onChange={(e) => update({ text: e.target.value })}
                        />
                      </label>
                      <div className="font-controls">
                        <input
                          placeholder="Icon (e.g. →, ↗)"
                          value={active.buttonIcon || ""}
                          onChange={(e) => update({ buttonIcon: e.target.value })}
                        />
                        <input
                          placeholder="Subtext"
                          value={active.buttonSubtext || ""}
                          onChange={(e) => update({ buttonSubtext: e.target.value })}
                        />
                      </div>
                      <div className="font-controls">
                        <select
                          aria-label="Button variant"
                          value={active.buttonVariant || "solid"}
                          onChange={(e) => {
                            const v = e.target.value as ButtonVariant;
                            update({
                              buttonVariant: v,
                              buttonRadius: v === "pill" ? 999 : v === "badge" ? 16 : 8,
                              borderWidth: v === "ghost" ? 0 : 1.5,
                            });
                          }}
                        >
                          <option value="solid">Solid</option>
                          <option value="outline">Outline</option>
                          <option value="pill">Pill</option>
                          <option value="ghost">Ghost</option>
                          <option value="badge">Badge</option>
                        </select>
                        <input
                          aria-label="Button radius"
                          type="number"
                          min="0"
                          max="999"
                          value={active.buttonRadius ?? 8}
                          onChange={(e) => update({ buttonRadius: +e.target.value })}
                        />
                      </div>
                      <div className="font-controls">
                        <input
                          aria-label="Border color"
                          type="color"
                          value={active.borderColor || DEFAULT_GREEN}
                          onChange={(e) => update({ borderColor: e.target.value })}
                        />
                        <input
                          aria-label="Border width"
                          type="number"
                          min="0"
                          max="12"
                          value={active.borderWidth ?? 1}
                          onChange={(e) => update({ borderWidth: +e.target.value })}
                        />
                      </div>
                      <div className="font-controls">
                        <label className="setup-label">
                          Hover BG
                          <input
                            type="color"
                            value={active.hoverFill || "#246649"}
                            onChange={(e) => update({ hoverFill: e.target.value })}
                          />
                        </label>
                        <label className="setup-label">
                          Hover Text
                          <input
                            type="color"
                            value={active.hoverColor || "#ffffff"}
                            onChange={(e) => update({ hoverColor: e.target.value })}
                          />
                        </label>
                      </div>
                      <label className="setup-checkbox">
                        <input
                          type="checkbox"
                          checked={Boolean(active.disabledState)}
                          onChange={(e) => update({ disabledState: e.target.checked })}
                        />{" "}
                        Disabled preview state
                      </label>
                    </section>
                  )}

                  {active?.type === "mockup" && (
                    <section>
                      <div className="section-heading">
                        <h3>Mockup controls</h3>
                      </div>
                      <label className="setup-label">
                        Caption
                        <textarea
                          rows={3}
                          value={active.text || ""}
                          onChange={(e) => update({ text: e.target.value })}
                        />
                      </label>
                      <div className="font-controls">
                        <select
                          aria-label="Mockup frame style"
                          value={active.mockupStyle || "panel"}
                          onChange={(e) => {
                            const ms = e.target.value as MockupStyle;
                            update({
                              mockupStyle: ms,
                              buttonRadius: ms === "phone" ? 24 : 12,
                            });
                          }}
                        >
                          <option value="laptop">Laptop UI</option>
                          <option value="phone">Mobile Frame</option>
                          <option value="badge">ID / Rig Card</option>
                          <option value="panel">Control Panel</option>
                        </select>
                        <input
                          aria-label="Mockup corner radius"
                          type="number"
                          min="0"
                          max="48"
                          value={active.buttonRadius ?? 12}
                          onChange={(e) => update({ buttonRadius: +e.target.value })}
                        />
                      </div>
                    </section>
                  )}

                  {active?.text !== undefined && (
                    <section>
                      <div className="section-heading">
                        <h3>Typography & text effects</h3>
                        <Icon name="text" size={14} />
                      </div>
                      <div className="font-controls">
                        <label className="setup-label">
                          Text BG Color
                          <input
                            aria-label="Text background color"
                            type="color"
                            value={
                              active.textBg && active.textBg.startsWith("#")
                                ? active.textBg
                                : "#14532d"
                            }
                            onChange={(e) => update({ textBg: e.target.value })}
                          />
                        </label>
                        <button
                          type="button"
                          className="tiny-button"
                          onClick={() => update({ textBg: undefined })}
                        >
                          Clear BG
                        </button>
                      </div>
                      <select
                        aria-label="Font family"
                        value={active.font || "Arial"}
                        onChange={(e) => update({ font: e.target.value })}
                      >
                        {fonts.map((f) => (
                          <option key={f}>{f}</option>
                        ))}
                      </select>
                      <div className="font-controls">
                        <select
                          aria-label="Font weight"
                          value={active.weight === 700 ? "Bold" : "Regular"}
                          onChange={(e) =>
                            update({ weight: e.target.value === "Bold" ? 700 : 400 })
                          }
                        >
                          <option>Regular</option>
                          <option>Bold</option>
                        </select>
                        <input
                          aria-label="Font size"
                          type="number"
                          value={active.size || 16}
                          onChange={(e) => update({ size: +e.target.value })}
                        />
                      </div>
                      <div className="text-style-row">
                        <button
                          type="button"
                          onClick={() => update({ weight: active.weight === 700 ? 400 : 700 })}
                        >
                          <b>B</b>
                        </button>
                        <button type="button" onClick={() => update({ italic: !active.italic })}>
                          <i>I</i>
                        </button>
                        <button
                          type="button"
                          onClick={() => update({ text: active.text?.toUpperCase() })}
                        >
                          Aa
                        </button>
                        <span />
                        <button
                          type="button"
                          onClick={() => update({ size: (active.size || 16) + 2 })}
                        >
                          A+
                        </button>
                        <button
                          type="button"
                          onClick={() => update({ size: Math.max(6, (active.size || 16) - 2) })}
                        >
                          A−
                        </button>
                      </div>
                      <div className="text-style-row">
                        {(["left", "center", "right"] as const).map((al) => (
                          <button
                            key={al}
                            type="button"
                            className={active.align === al ? "on" : ""}
                            onClick={() => update({ align: al })}
                          >
                            {al.charAt(0).toUpperCase() + al.slice(1)}
                          </button>
                        ))}
                      </div>
                      <div className="text-style-row">
                        <button
                          type="button"
                          onClick={() =>
                            update({ letterSpacing: (active.letterSpacing || 0) + 1 })
                          }
                        >
                          +Spc
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            update({ letterSpacing: (active.letterSpacing || 0) - 1 })
                          }
                        >
                          −Spc
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            update({
                              lineHeight: Math.round(((active.lineHeight || 1.2) + 0.1) * 10) / 10,
                            })
                          }
                        >
                          +Line
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            update({
                              lineHeight: Math.max(
                                0.8,
                                Math.round(((active.lineHeight || 1.2) - 0.1) * 10) / 10,
                              ),
                            })
                          }
                        >
                          −Line
                        </button>
                      </div>
                      <div className="effect-grid">
                        {textShadowPresets.map((sp) => (
                          <button
                            key={sp.label}
                            type="button"
                            className={active.textShadow === sp.value ? "current" : ""}
                            onClick={() => update({ textShadow: sp.value })}
                          >
                            {sp.label}
                          </button>
                        ))}
                      </div>
                    </section>
                  )}

                  <section>
                    <div className="section-heading">
                      <h3>{active?.type === "text" ? "Text color" : "Fill & multi-color"}</h3>
                      <button
                        type="button"
                        className="plain"
                        onClick={() => applyColorToSelection(DEFAULT_GREEN)}
                      >
                        +
                      </button>
                    </div>
                    <label className="color-input">
                      <input
                        aria-label="Element color"
                        type="color"
                        value={
                          active?.type === "text"
                            ? active.color || "#86efac"
                            : active?.fill?.startsWith("#")
                              ? active.fill
                              : background
                        }
                        onChange={(e) => applyColorToSelection(e.target.value)}
                      />
                      <span>
                        {(active?.type === "text"
                          ? active.color
                          : active?.fill?.startsWith("#")
                            ? active.fill
                            : background
                        )
                          ?.replace("#", "")
                          .toUpperCase()}
                      </span>
                      <span>{active?.opacity ?? 100}%</span>
                      <Icon name="down" size={12} />
                    </label>
                    <div className="swatches">
                      {colors.map((c) => (
                        <button
                          key={c}
                          type="button"
                          style={{ background: c }}
                          title={c}
                          onClick={() => applyColorToSelection(c)}
                        />
                      ))}
                    </div>
                  </section>

                  <section>
                    <div className="section-heading">
                      <h3>Opacity</h3>
                      <span className="subtle">{active?.opacity ?? 100}%</span>
                    </div>
                    <input
                      className="opacity-slider"
                      aria-label="Opacity"
                      type="range"
                      min="0"
                      max="100"
                      value={active?.opacity ?? 100}
                      onChange={(e) => update({ opacity: +e.target.value })}
                    />
                  </section>

                  <section>
                    <button
                      type="button"
                      className="effects-button"
                      onClick={() => setModal("effects")}
                    >
                      <span>
                        <Icon name="sun" size={16} /> Photo adjustments & filters
                      </span>
                      <Icon name="plus" size={14} />
                    </button>
                  </section>

                  <section className="quick-actions">
                    <button type="button" onClick={group}>
                      <Icon name="layers" size={15} /> Group
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        change(items.filter((i) => !selected.includes(i.id)));
                        setSelected([]);
                      }}
                    >
                      <Icon name="trash" size={15} /> Delete
                    </button>
                  </section>

                  <div className="inspector-hint">
                    <Icon name="help" size={14} />
                    <span>
                      Tip: drag mouse on canvas or hold <kbd>Shift</kbd> / <kbd>Ctrl+A</kbd> to
                      select & resize all.
                    </span>
                  </div>
                </>
              )}
            </>
          )}
        </aside>
      </div>

      <input
        hidden
        type="file"
        ref={upload}
        accept="*/*"
        multiple
        onChange={(e) => {
          if (e.target.files?.length) {
            handleDroppedFiles(e.target.files);
            e.target.value = "";
          }
        }}
      />

      <input
        hidden
        type="file"
        ref={replaceBgInput}
        accept="image/*"
        onChange={(e) => {
          const f = e.target.files?.[0];
          if (f) {
            handleReplaceBackgroundFile(f);
            e.target.value = "";
          }
        }}
      />

      <input
        hidden
        ref={openFile}
        type="file"
        accept=".emzig,.json"
        onChange={(e) => {
          const f = e.target.files?.[0];
          if (f) {
            f.text().then((t) => {
              try {
                const p = JSON.parse(t);
                if (
                  !Array.isArray(p.items) ||
                  p.items.some((i: any) => !i.id || !Number.isFinite(i.x) || !Number.isFinite(i.w))
                )
                  throw Error();
                setProjectId(uid());
                restoreScene({
                  items: p.items,
                  background: p.background || "#1b3a32",
                  bgImage: p.bgImage,
                  bgFit: p.bgFit || "cover",
                  bgOpacity: p.bgOpacity ?? 100,
                  artboard: validBoard(p.artboard),
                  pages: p.pages,
                  activePageId: p.activePageId,
                });
                history.current = [];
                future.current = [];
                setName(p.name || "Imported project");
                fitBoard(validBoard(p.artboard));
                setSelected([]);
                setModal("");
                notify("Project opened");
              } catch {
                notify("Invalid project file");
              }
            });
          }
        }}
      />

      {toast && (
        <div className="toast">
          <Icon name="check" size={16} />
          {toast}
        </div>
      )}

      {modal && (
        <div className="modal-backdrop" onClick={() => setModal("")}>
          <div
            className={"modal " + (modal === "new" ? "project-setup" : "")}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="modal-title">
              <h2>
                {modal.startsWith("template:")
                  ? "Use this template?"
                  : (
                      {
                        bgDrop: "Place dropped image",
                        laydrop: "Auto alignment & layout",
                        export: "Export & download",
                        bulk: "Bulk create",
                        file: "Project",
                        share: "Share your work",
                        shortcuts: "Keyboard shortcuts",
                        new: "Create a new project",
                        effects: "Photo adjustments & filters",
                        resize: "Artboard size",
                        position: "Arrange selection",
                        actions: "Selection actions",
                        canvas: "Artboard settings",
                        library: "Your creative toolkit",
                      } as Record<string, string>
                    )[modal] || "Design settings"}
              </h2>
              {iconButton("close", "Close dialog", () => setModal(""))}
            </div>

            {modal === "bgDrop" && pendingBgDrop ? (
              <>
                <p>
                  Choose how to use <strong>{pendingBgDrop.name}</strong>: set as background or add
                  as a normal movable image element.
                </p>
                <div style={{ display: "flex", gap: 12, alignItems: "center", marginBottom: 12 }}>
                  <img
                    src={pendingBgDrop.src}
                    alt={pendingBgDrop.name}
                    style={{
                      width: 72,
                      height: 54,
                      objectFit: "cover",
                      borderRadius: 6,
                      opacity: pendingBgDrop.opacity / 100,
                      border: "1px solid rgba(128,128,128,0.3)",
                    }}
                  />
                  <label className="setup-label" style={{ flex: 1 }}>
                    Title / Label
                    <input
                      value={pendingBgDrop.title}
                      onChange={(e) =>
                        setPendingBgDrop({ ...pendingBgDrop, title: e.target.value })
                      }
                      placeholder="Enter title"
                    />
                  </label>
                </div>

                <div className="section-heading">
                  <h3>Background image fit</h3>
                  <span className="subtle">{pendingBgDrop.fit.toUpperCase()}</span>
                </div>
                <div className="category-tabs">
                  {(["cover", "contain", "stretch", "tile"] as const).map((fit) => (
                    <button
                      key={fit}
                      type="button"
                      className={pendingBgDrop.fit === fit ? "current" : ""}
                      onClick={() => setPendingBgDrop({ ...pendingBgDrop, fit })}
                    >
                      {fit.toUpperCase()}
                    </button>
                  ))}
                </div>

                <label className="effect-slider">
                  <span>
                    Image Opacity
                    <b>{Math.round(pendingBgDrop.opacity)}%</b>
                  </span>
                  <input
                    aria-label="Dropped image opacity"
                    type="range"
                    min="0"
                    max="100"
                    value={pendingBgDrop.opacity}
                    onChange={(e) =>
                      setPendingBgDrop({ ...pendingBgDrop, opacity: +e.target.value })
                    }
                  />
                </label>

                <div className="effect-grid" style={{ marginTop: 12 }}>
                  <button
                    type="button"
                    className="primary"
                    onClick={() => {
                      setCanvasBackgroundImage(
                        pendingBgDrop.src,
                        pendingBgDrop.fit,
                        pendingBgDrop.opacity,
                        pendingBgDrop.title,
                      );
                      setPendingBgDrop(null);
                      setModal("");
                    }}
                  >
                    Set as Background
                  </button>
                  <button
                    type="button"
                    className="wide-button"
                    onClick={() => {
                      const folder = activeFolder !== "All Assets" ? activeFolder : "Brand";
                      placeImageAsElement(
                        pendingBgDrop.src,
                        pendingBgDrop.name,
                        folder,
                        pendingBgDrop.x,
                        pendingBgDrop.y,
                        0,
                        pendingBgDrop.title,
                        pendingBgDrop.opacity,
                      );
                      setPendingBgDrop(null);
                      setModal("");
                    }}
                  >
                    Use as Normal Image
                  </button>
                </div>
              </>
            ) : modal === "laydrop" ? (
              <>
                <p>
                  Auto-align and arrange elements into a balanced grid with clean alignment and
                  spacing.
                </p>
                <div className="font-controls">
                  <label className="setup-label">
                    Alignment
                    <select
                      value={autoAlignMode}
                      onChange={(e) => setAutoAlignMode(e.target.value as any)}
                    >
                      <option value="left">Align Left</option>
                      <option value="center">Align Center</option>
                      <option value="right">Align Right</option>
                      <option value="top">Align Top</option>
                      <option value="middle">Align Middle</option>
                      <option value="bottom">Align Bottom</option>
                    </select>
                  </label>
                  <label className="setup-label">
                    Columns
                    <input
                      type="number"
                      min={1}
                      max={6}
                      value={layDropCols}
                      onChange={(e) => setLayDropCols(+e.target.value)}
                    />
                  </label>
                  <label className="setup-label">
                    Gap (px)
                    <input
                      type="number"
                      min={4}
                      max={120}
                      value={layDropGap}
                      onChange={(e) => setLayDropGap(+e.target.value)}
                    />
                  </label>
                </div>
                <div className="effect-grid">
                  <button
                    type="button"
                    className="primary"
                    onClick={() => {
                      applyLayDrop(false, autoAlignMode);
                      setModal("");
                    }}
                  >
                    Auto Align Selected ({selected.length})
                  </button>
                  <button
                    type="button"
                    className="wide-button"
                    onClick={() => {
                      applyLayDrop(true, autoAlignMode);
                      setModal("");
                    }}
                  >
                    Auto Align All ({items.length})
                  </button>
                </div>
              </>
            ) : modal === "export" ? (
              <>
                <p>Download your design in PNG, JPG, WebP, or vector SVG format.</p>
                <button
                  type="button"
                  className="export-choice"
                  onClick={() => exportImageFormat("png")}
                >
                  <Icon name="image" />
                  <span>
                    <strong>PNG image (.png)</strong>
                    <small>Lossless raster image with transparency support</small>
                  </span>
                  <Icon name="download" />
                </button>
                <button
                  type="button"
                  className="export-choice"
                  onClick={() => exportImageFormat("jpeg")}
                >
                  <Icon name="image" />
                  <span>
                    <strong>JPG image (.jpg)</strong>
                    <small>Standard compressed photo/banner format</small>
                  </span>
                  <Icon name="download" />
                </button>
                <button
                  type="button"
                  className="export-choice"
                  onClick={() => exportImageFormat("webp")}
                >
                  <Icon name="image" />
                  <span>
                    <strong>WebP image (.webp)</strong>
                    <small>Modern compact image format for web & dashboards</small>
                  </span>
                  <Icon name="download" />
                </button>
                <button type="button" className="export-choice" onClick={exportSvg}>
                  <Icon name="image" />
                  <span>
                    <strong>SVG vector (.svg)</strong>
                    <small>Scalable vector artwork with layers & z-order</small>
                  </span>
                  <Icon name="download" />
                </button>
                <button type="button" className="export-choice" onClick={save}>
                  <Icon name="folder" />
                  <span>
                    <strong>Editable project (.emzig)</strong>
                    <small>Save locally and continue designing later</small>
                  </span>
                  <Icon name="download" />
                </button>
              </>
            ) : modal === "shortcuts" ? (
              <div className="shortcut-list">
                {[
                  ["Drag mouse on canvas", "Select all overlapping elements"],
                  ["Copy / Cut / Paste", "Ctrl C / X / V"],
                  ["Undo / Redo", "Ctrl Z / Shift Z"],
                  ["Select all", "Ctrl A"],
                  ["Group / Ungroup", "Ctrl G / Shift G"],
                  ["Duplicate", "Ctrl D"],
                  ["Save project", "Ctrl S"],
                  ["Move / Move 10 px", "Arrows / Shift + Arrows"],
                  ["Delete selection", "Delete"],
                  ["Text / Rectangle / Circle", "T / R / O"],
                ].map(([t, k]) => (
                  <div key={t}>
                    {t}
                    <kbd>{k}</kbd>
                  </div>
                ))}
                <p>Use ⌘ instead of Ctrl on Mac.</p>
              </div>
            ) : modal === "file" ? (
              <div className="dialog-actions">
                <button type="button" onClick={save}>
                  Save project to computer <kbd>Ctrl S</kbd>
                </button>
                <button type="button" onClick={() => openFile.current?.click()}>
                  Open project file
                </button>
                <button type="button" onClick={() => addPage(false)}>
                  Add new page
                </button>
                <button type="button" onClick={() => openNewProject()}>
                  Create new design
                </button>
                <button type="button" onClick={() => setModal("export")}>
                  Export PNG / JPG / WebP / SVG
                </button>
                <button type="button" onClick={() => setModal("bulk")}>
                  Bulk create from text
                </button>
              </div>
            ) : modal === "share" ? (
              <>
                <p>
                  Share an editable project with your team. Your project is stored on this device,
                  not on a shared server.
                </p>
                <button type="button" className="wide-button" onClick={save}>
                  Download project to share
                </button>
                <button
                  type="button"
                  className="wide-button"
                  onClick={() => exportImageFormat("png")}
                >
                  Download PNG preview
                </button>
              </>
            ) : modal === "new" ? (
              <>
                <p>
                  Start with a blank artboard or pick a template. Your other projects stay saved on
                  this device.
                </p>
                <label className="setup-label">
                  Project name
                  <input
                    autoFocus
                    value={newName}
                    maxLength={100}
                    onChange={(e) => setNewName(e.target.value)}
                    placeholder="Name your project"
                  />
                </label>
                <div className="template-picker">
                  {templates.map((t) => (
                    <button
                      key={t.id}
                      type="button"
                      className={"template-option " + (newTemplate === t.id ? "chosen" : "")}
                      onClick={() => {
                        setNewTemplate(t.id);
                        if (t.id !== "blank") setNewName(t.name);
                      }}
                    >
                      <span
                        className={"template-preview " + (t.id === "blank" ? "blank-preview" : "")}
                        style={{ background: t.background }}
                      >
                        {t.id === "blank" ? (
                          <Icon name="plus" size={24} />
                        ) : (
                          <b>{t.name}</b>
                        )}
                      </span>
                      <strong>{t.name}</strong>
                      <small>{t.description}</small>
                      {newTemplate === t.id && (
                        <span className="template-check">
                          <Icon name="check" size={12} />
                        </span>
                      )}
                    </button>
                  ))}
                </div>
                {dimensionControls()}
                <button
                  type="button"
                  className="primary create-project-submit"
                  disabled={!validDimensions() || !newName.trim()}
                  onClick={createProject}
                >
                  <Icon name="plus" size={16} /> Create project
                </button>
              </>
            ) : modal === "bulk" ? (
              <>
                <p>
                  Enter one label/caption per line ({bulkLineCount} ready). Each becomes an
                  independently editable element in a grouped batch.
                </p>
                <textarea
                  className="bulk-input"
                  value={bulk}
                  onChange={(e) => setBulk(e.target.value)}
                />
                <div className="font-controls">
                  <label className="setup-label">
                    Layout
                    <select
                      value={bulkLayout}
                      onChange={(e) => setBulkLayout(e.target.value as "stack" | "grid")}
                    >
                      <option value="stack">Vertical Stack</option>
                      <option value="grid">2-Column Grid</option>
                    </select>
                  </label>
                  <label className="setup-label">
                    Font Size
                    <input
                      type="number"
                      min={12}
                      max={72}
                      value={bulkSize}
                      onChange={(e) => setBulkSize(+e.target.value)}
                    />
                  </label>
                  <label className="setup-label">
                    Text Color
                    <input
                      type="color"
                      value={bulkColor}
                      onChange={(e) => setBulkColor(e.target.value)}
                    />
                  </label>
                </div>
                <button
                  type="button"
                  className="primary create-project-submit"
                  disabled={!bulkLineCount}
                  onClick={runBulkCreate}
                >
                  Create {bulkLineCount} text elements
                </button>
              </>
            ) : modal === "effects" ? (
              <>
                <p>Adjust selected elements. Image & filter controls are non-destructive.</p>

                <h3 className="section-heading">Photo filter presets</h3>
                <div className="effect-grid">
                  {photoPresets.map((fp) => (
                    <button
                      key={fp.name}
                      type="button"
                      onClick={() => {
                        update(fp.patch);
                        notify(`Applied "${fp.name}" filter`);
                      }}
                    >
                      {fp.name}
                    </button>
                  ))}
                </div>

                {(
                  [
                    ["Blur", "blur", 0, 20],
                    ["Vignette", "vignette", 0, 100],
                    ["Brightness", "brightness", 0, 200],
                    ["Contrast", "contrast", 0, 200],
                    ["Saturation", "saturation", 0, 200],
                    ["Hue Shift", "hueRotate", -180, 180],
                  ] as const
                ).map(([label, key, min, max]) => (
                  <label className="effect-slider" key={key}>
                    <span>
                      {label}
                      <b>
                        {active?.[key] ??
                          (key === "blur" || key === "vignette" || key === "hueRotate" ? 0 : 100)}
                      </b>
                    </span>
                    <input
                      aria-label={label}
                      type="range"
                      min={min}
                      max={max}
                      value={
                        active?.[key] ??
                        (key === "blur" || key === "vignette" || key === "hueRotate" ? 0 : 100)
                      }
                      onChange={(e) => update({ [key]: +e.target.value })}
                    />
                  </label>
                ))}

                <div className="text-style-row">
                  <button type="button" onClick={() => update({ flipX: !active?.flipX })}>
                    Flip X
                  </button>
                  <button type="button" onClick={() => update({ flipY: !active?.flipY })}>
                    Flip Y
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      update({
                        blur: 0,
                        vignette: 0,
                        brightness: 100,
                        contrast: 100,
                        saturation: 100,
                        hueRotate: 0,
                        duotoneShadow: undefined,
                        duotoneHighlight: undefined,
                        blendMode: "normal",
                      })
                    }
                  >
                    Reset
                  </button>
                </div>

                <h3 className="section-heading">Duotone presets</h3>
                <div className="effect-grid">
                  {duotonePresets.map((d) => (
                    <button
                      key={d.name}
                      type="button"
                      style={{ background: d.highlight, color: d.shadow }}
                      onClick={() =>
                        update({
                          duotoneShadow: d.shadow,
                          duotoneHighlight: d.highlight,
                          fill: d.highlight,
                        })
                      }
                    >
                      {d.name}
                    </button>
                  ))}
                </div>

                <h3 className="section-heading">Color mix & blend mode</h3>
                <select
                  aria-label="Blend mode"
                  value={active?.blendMode || "normal"}
                  onChange={(e) =>
                    update({ blendMode: e.target.value as React.CSSProperties["mixBlendMode"] })
                  }
                >
                  {blendModes.map((m) => (
                    <option key={m} value={m}>
                      {m}
                    </option>
                  ))}
                </select>

                <div className="effect-grid">
                  {[
                    ["Forest", "#203c37"],
                    ["Emerald", "#2e7d5b"],
                    ["Mint", "#86efac"],
                    ["Sage", "#78c27b"],
                  ].map(([n, c]) => (
                    <button
                      key={n}
                      type="button"
                      style={{
                        background: c,
                        color: c === "#203c37" || c === "#2e7d5b" ? "#ffffff" : "#14201c",
                      }}
                      onClick={() => applyColorToSelection(c)}
                    >
                      {n}
                    </button>
                  ))}
                </div>

                <button
                  type="button"
                  className="wide-button"
                  onClick={() =>
                    change(
                      items.map((i) => {
                        if (!selected.includes(i.id)) return i;
                        const v = i.type === "text" ? i.color : i.fill;
                        if (!v?.match(/^#[0-9a-f]{6}$/i)) return i;
                        const c =
                          "#" + (0xffffff ^ parseInt(v.slice(1), 16)).toString(16).padStart(6, "0");
                        return { ...i, ...(i.type === "text" ? { color: c } : { fill: c }) };
                      }),
                    )
                  }
                >
                  Invert selected colors
                </button>
              </>
            ) : modal === "position" || modal === "actions" ? (
              <div className="dialog-actions">
                <button
                  type="button"
                  onClick={() => {
                    update({ zIndex: nextZIndex });
                    setModal("");
                  }}
                >
                  Bring to front (+Z)
                </button>
                <button
                  type="button"
                  onClick={() => {
                    update({ zIndex: 1 });
                    setModal("");
                  }}
                >
                  Send to back (Z:1)
                </button>
                <button
                  type="button"
                  onClick={() => {
                    adjustLayerZ(1);
                    setModal("");
                  }}
                >
                  Layer forward (+1)
                </button>
                <button
                  type="button"
                  onClick={() => {
                    adjustLayerZ(-1);
                    setModal("");
                  }}
                >
                  Layer backward (−1)
                </button>
                <button
                  type="button"
                  onClick={() => {
                    update({ group: undefined });
                    setModal("");
                  }}
                >
                  Ungroup selection
                </button>
                <button
                  type="button"
                  onClick={() => {
                    duplicate();
                    setModal("");
                  }}
                >
                  Copy selection
                </button>
                <button
                  type="button"
                  onClick={() => {
                    paste();
                    setModal("");
                  }}
                >
                  Paste
                </button>
              </div>
            ) : modal === "resize" ? (
              <>
                <p>
                  Increase or decrease the artboard size. Elements stay untouched unless you opt to
                  scale them.
                </p>
                {dimensionControls()}
                <label className="setup-checkbox">
                  <input
                    type="checkbox"
                    checked={scaleContent}
                    onChange={(e) => setScaleContent(e.target.checked)}
                  />{" "}
                  Scale existing elements with the artboard
                </label>
                <div className="resize-summary">
                  Current: {artboard.width} × {artboard.height} px → {dimensions.width || "—"} ×{" "}
                  {dimensions.height || "—"} px
                </div>
                <button
                  type="button"
                  className="primary create-project-submit"
                  disabled={!validDimensions()}
                  onClick={() => {
                    change(
                      scaleContent
                        ? items.map((i) => ({
                            ...i,
                            x: (i.x * dimensions.width) / artboard.width,
                            y: (i.y * dimensions.height) / artboard.height,
                            w: (i.w * dimensions.width) / artboard.width,
                            h: (i.h * dimensions.height) / artboard.height,
                            size: i.size
                              ? i.size *
                                Math.min(
                                  dimensions.width / artboard.width,
                                  dimensions.height / artboard.height,
                                )
                              : undefined,
                          }))
                        : items,
                    );
                    setArtboard({ ...dimensions });
                    fitBoard(dimensions);
                    setModal("");
                    notify("Artboard resized");
                  }}
                >
                  Apply size
                </button>
              </>
            ) : (
              <div className="dialog-actions">
                <button
                  type="button"
                  onClick={() => {
                    replaceBgInput.current?.click();
                    setModal("");
                  }}
                >
                  {bgImage ? "Replace" : "Choose"} background image
                </button>
                {bgImage && (
                  <button
                    type="button"
                    onClick={() => {
                      clearCanvasBackgroundImage();
                      setModal("");
                    }}
                  >
                    Remove background image
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => {
                    setShowGrid(!showGrid);
                    setModal("");
                  }}
                >
                  {showGrid ? "Hide" : "Show"} alignment grid
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setShowGuides(!showGuides);
                    setModal("");
                  }}
                >
                  {showGuides ? "Hide" : "Show"} center guides
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setSmartSnap(!smartSnap);
                    setModal("");
                  }}
                >
                  {smartSnap ? "Disable" : "Enable"} smart snap alignment lines
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setModal("shortcuts");
                  }}
                >
                  View all keyboard shortcuts
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setDark(!dark);
                    setModal("");
                  }}
                >
                  Switch to {dark ? "light" : "dark"} theme
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}