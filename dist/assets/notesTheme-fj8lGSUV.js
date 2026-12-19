import{j as g,F as x,cs as m,T as k,jq as f,o as w,h as p,V as h,k as y,cD as v,hF as $,fX as r,j_ as T}from"./index-16OfHO3U.js";const e=w,l=y,t=g,o=k,u=v,S=T,E=$,s=f,a=m,N=620,F=54,A=N+F*2,b=x,z={height:24,padding:"0 8px",borderRadius:6,border:"none",background:"transparent",color:l,fontFamily:"inherit",fontSize:11,cursor:"pointer",display:"inline-flex",alignItems:"center",gap:6},O={background:"rgba(22,23,27,0.94)",backdropFilter:"blur(20px) saturate(150%)",WebkitBackdropFilter:"blur(20px) saturate(150%)",border:`1px solid ${a}`,borderRadius:10,boxShadow:"0 0 0 1px rgba(255,255,255,0.05), 0 14px 36px rgba(0,0,0,0.55)",padding:5,minWidth:176,fontFamily:x,color:t,zIndex:2e5},R=`
/* ---- BlockNote theme bridge ---------------------------------------------
   Specificity note: BlockNote defines its dark values on [data-color-scheme=dark]
   (0,1,0). Every override below is at least (0,2,0) so it wins cleanly.

   .bn-root is included because floating menus are portaled into a nested
   .bn-root inside the container — custom properties cascade by proximity, so a
   definition on that closer ancestor would otherwise beat one set only on
   .bn-container. */
.dx-notes .bn-root,
.dx-notes .bn-container,
.dx-notes .bn-editor {
  --bn-colors-editor-text: ${t};
  --bn-colors-editor-background: transparent;
  --bn-colors-menu-text: ${t};
  --bn-colors-menu-background: #161616;
  --bn-colors-tooltip-text: ${t};
  --bn-colors-tooltip-background: #202020;
  --bn-colors-hovered-text: ${o};
  --bn-colors-hovered-background: #232323;
  --bn-colors-selected-text: ${o};
  --bn-colors-selected-background: ${s};
  --bn-colors-disabled-text: ${e};
  --bn-colors-disabled-background: #161616;
  --bn-colors-side-menu: #5A5A5A;
  --bn-colors-border: ${a};
  --bn-colors-shadow: rgba(0,0,0,0.6);
  --bn-border-radius: 10px;
  --bn-border-radius-small: 6px;
  --bn-border-radius-medium: 8px;
  --bn-border-radius-large: 12px;
  --bn-font-family: ${b};
}

/* ---- Document typography ------------------------------------------------- */
.dx-notes .bn-editor {
  font-family: ${b};
  font-size: 13.5px;
  line-height: 1.65;
  letter-spacing: 0.003em;
  background: transparent;
}

.dx-notes .bn-block-content {
  padding-top: 2px;
  padding-bottom: 2px;
}

/* BlockNote sizes headings off a --level multiplier. Its defaults (3em for h1)
   are far larger than the rest of this app; these bring them into scale. */
.dx-notes .bn-block-content[data-content-type="heading"] {
  --level: 1.42em;
  padding-top: 18px;
  padding-bottom: 1px;
  letter-spacing: -0.015em;
  font-weight: 650;
}
.dx-notes .bn-block-content[data-content-type="heading"][data-level="2"] { --level: 1.2em; padding-top: 15px; }
.dx-notes .bn-block-content[data-content-type="heading"][data-level="3"] { --level: 1.05em; padding-top: 13px; }
.dx-notes .bn-block-content[data-content-type="heading"][data-level="4"],
.dx-notes .bn-block-content[data-content-type="heading"][data-level="5"],
.dx-notes .bn-block-content[data-content-type="heading"][data-level="6"] { --level: 1em; padding-top: 12px; }

/* The first block sits flush with the title rather than pushing itself down. */
.dx-notes .bn-block-outer:first-child > .bn-block > .bn-block-content {
  padding-top: 0;
}

.dx-notes .bn-inline-content code {
  background: #1A1A1A;
  border-radius: 5px;
  padding: 2px 6px;
  font-family: ${p};
  font-size: 0.87em;
}

.dx-notes .bn-editor a {
  color: ${h};
  text-decoration-color: rgba(184,146,255,0.45);
  text-underline-offset: 2px;
}

.dx-notes .bn-block-content[data-content-type="quote"] {
  color: ${l};
}

/* Checked to-do text recedes instead of vanishing. */
.dx-notes .bn-block-content[data-checked="true"] .bn-inline-content {
  color: ${e};
  text-decoration: line-through;
  text-decoration-color: rgba(255,255,255,0.22);
}

/* ---- Checklist boxes ------------------------------------------------------
   A to-do renders as a bare <input type="checkbox">, which paints as the OS
   control. Rebuilt here to match the checkboxes in the rail. */
.dx-notes .bn-block-content[data-content-type="checkListItem"] input[type="checkbox"] {
  appearance: none;
  -webkit-appearance: none;
  width: 13px;
  height: 13px;
  border: 1.5px solid rgba(255,255,255,0.24);
  border-radius: 4px;
  background: transparent;
  cursor: pointer;
  position: relative;
  vertical-align: -1px;
  /* appearance:none drops the UA margin, which is what separated the box from
     its label */
  margin: 0 8px 0 0;
  transition: background 0.12s ease, border-color 0.12s ease;
}

.dx-notes .bn-block-content[data-content-type="checkListItem"] input[type="checkbox"]:hover {
  border-color: rgba(255,255,255,0.4);
}

.dx-notes .bn-block-content[data-content-type="checkListItem"] input[type="checkbox"]:checked {
  background: ${u};
  border-color: ${u};
}

/* the tick */
.dx-notes .bn-block-content[data-content-type="checkListItem"] input[type="checkbox"]:checked::after {
  content: "";
  position: absolute;
  left: 3.5px;
  top: 1px;
  width: 3px;
  height: 6.5px;
  border: solid #fff;
  border-width: 0 2px 2px 0;
  transform: rotate(45deg);
}

/* ---- Menus ----------------------------------------------------------------
   The ariakit variant hardcodes its panel colours in rules guarded by
   :where(.dark, .dark *). :where() contributes no specificity, so those rules
   score a single class — one extra ancestor class is enough to take them over,
   and no !important is needed anywhere below. */
.dx-notes .bn-ak-menu,
.dx-notes .bn-ak-popover,
.dx-notes .bn-ak-toolbar,
.dx-notes .bn-ak-wrapper,
.dx-notes .bn-ak-tooltip {
  background-color: #161616;
  border: 1px solid ${a};
  color: ${t};
  box-shadow: 0 14px 36px rgba(0,0,0,0.55);
}

/* The highlighted row is driven by aria-selected, not by a data attribute —
   the rule being overridden pairs [aria-selected=true] with :hover. */
.dx-notes .bn-ak-menu-item[aria-selected="true"],
.dx-notes .bn-ak-menu-item[data-active-item],
.dx-notes .bn-ak-menu-item:hover {
  background-color: ${s};
  color: ${o};
}

.dx-notes .bn-ak-suggestion-menu-item-title {
  font-weight: 500;
}

.dx-notes .bn-ak-suggestion-menu-item-subtitle {
  color: ${e};
  font-size: 10.5px;
}

.dx-notes .bn-ak-menu-item[aria-selected="true"] .bn-ak-suggestion-menu-item-subtitle {
  color: rgba(255,255,255,0.55);
}

/* the keyboard-shortcut hint on the right of each row */
.dx-notes .bn-ak-suggestion-menu-item-section[data-position="right"] {
  background: rgba(255,255,255,0.05);
  color: ${e};
  border-radius: 5px;
  padding: 1px 6px;
  font-size: 10px;
}

/* toolbar buttons: the default dark treatment is a light translucent fill */
.dx-notes .bn-ak-toolbar .bn-ak-button {
  background-color: transparent;
  box-shadow: none;
  color: ${t};
  height: 30px;
}

.dx-notes .bn-ak-toolbar .bn-ak-button:not(:active):hover {
  background-color: #232323;
  color: ${o};
}

.dx-notes .bn-suggestion-menu {
  max-height: 280px;
  overflow-y: auto;
  padding: 5px;
}

/* Menus are chrome, but they sit inside the document, so they follow its face. */
.dx-notes .bn-ak-menu,
.dx-notes .bn-ak-toolbar,
.dx-notes .bn-ak-popover {
  font-family: ${b};
  font-size: 11.5px;
}

/* ---- Quiet date fields ----------------------------------------------------
   An empty <input type="date"> renders a dd/mm/yyyy placeholder, which is a lot
   of noise on a task that simply has no date. Hide it until the row is hovered
   or the field itself is focused. */
.dx-notes .dx-date-empty {
  opacity: 0;
  transition: opacity 0.12s ease;
}

.dx-notes .dx-task-row:hover .dx-date-empty,
.dx-notes .dx-date-empty:focus,
.dx-notes .dx-date-empty:hover {
  opacity: 1;
}

/* ---- Bare fields --------------------------------------------------------- */
/* index.css gives every focused input a purple ring. Correct for real form
   fields, wrong for the borderless title and description inputs that are meant
   to read as text on the page. */
.dx-notes .dx-bare:focus {
  box-shadow: none;
}

/* ---- Placeholders -------------------------------------------------------- */
.dx-notes .bn-inline-content:has(> .ProseMirror-trailingBreak):before {
  color: ${e};
}

.dx-notes ::placeholder {
  color: ${e};
}

/* ---- Scrollbars ---------------------------------------------------------- */
.dx-notes-scroll::-webkit-scrollbar {
  width: 8px;
  height: 8px;
}
.dx-notes-scroll::-webkit-scrollbar-thumb {
  background: rgba(255,255,255,0.09);
  border-radius: 8px;
  border: none;
}
.dx-notes-scroll::-webkit-scrollbar-thumb:hover {
  background: rgba(255,255,255,0.16);
}
.dx-notes-scroll::-webkit-scrollbar-track {
  background: transparent;
}

/* ---- Rail rows ------------------------------------------------------------
   One line: icon, then title. No preview or timestamp — a document list reads
   faster when every row is the same height and says one thing. */
.dx-row {
  display: flex;
  align-items: center;
  gap: 7px;
  width: 100%;
  text-align: left;
  border: none;
  border-radius: 6px;
  background: transparent;
  color: ${t};
  cursor: pointer;
  padding: 4px 7px;
  margin-bottom: 1px;
  font-size: 11.5px;
  line-height: 1.5;
}

.dx-row-icon {
  flex: 0 0 auto;
  width: 15px;
  height: 15px;
  display: grid;
  place-items: center;
  color: ${e};
  font-size: 11.5px;
}

.dx-row[data-active="true"] .dx-row-icon {
  color: ${l};
}

.dx-row-title {
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

/* Section heading above a group of rows, e.g. "Recent". */
.dx-rail-section {
  font-size: 10px;
  font-weight: 600;
  letter-spacing: 0.03em;
  color: ${e};
  padding: 0 7px;
  margin: 0 0 4px;
}
.dx-row:hover {
  background: ${E};
}
.dx-row[data-active="true"] {
  background: ${s};
}
/* the global button:hover brightness filter washes these rows out */
.dx-notes button.dx-row:not(:disabled):hover {
  filter: none;
}
.dx-notes button.dx-row:not(:disabled):active {
  transform: none;
}

/* ---- Menus and the palette ------------------------------------------------
   Radix and cmdk portal to <body>, which is still Cousine and outside .dx-notes
   — so these rules are global by necessity and the face is restated on the
   surfaces themselves (MENU_SURFACE / the palette's own style). */
.dx-menu-item[data-highlighted],
.dx-menu-item:hover {
  background: ${s};
  color: ${o};
}
.dx-menu-item[data-danger="true"][data-highlighted],
.dx-menu-item[data-danger="true"]:hover {
  background: rgba(240,115,106,0.12);
  color: #F0736A;
}

[cmdk-group-heading] {
  padding: 8px 10px 4px;
  color: ${e};
  font-size: 10px;
  font-weight: 600;
  letter-spacing: 0.07em;
  text-transform: uppercase;
}
[cmdk-item][data-selected="true"] {
  background: ${s};
  color: ${o};
}
[cmdk-list] { transition: height 140ms ${r}; }

/* Entrances. Transform and opacity only — the surfaces themselves are static
   CSS, so a starved animation costs the arrival and never the panel. */
@keyframes dxNotesMenuIn {
  from { opacity: 0; transform: scale(0.97); }
  to   { opacity: 1; transform: none; }
}
.dx-menu, .dx-qo {
  animation: dxNotesMenuIn 130ms ${r} both;
}
.dx-qo { transform-origin: top center; }
.dx-qo-overlay { animation: dxNotesFade 130ms ${r} both; }
@keyframes dxNotesFade { from { opacity: 0 } to { opacity: 1 } }

@media (prefers-reduced-motion: reduce) {
  .dx-menu, .dx-qo, .dx-qo-overlay { animation: none !important; }
  [cmdk-list] { transition: none; }
}

/* ---- Browser surfaces -----------------------------------------------------
   The parts nobody draws still carry the design. A document surface with the
   OS default selection blue is the tell that a page was assembled. */
.dx-notes ::selection {
  background: rgba(141,69,199,0.32);
  color: ${o};
}
.dx-notes .bn-editor ::selection {
  background: rgba(141,69,199,0.32);
}
.dx-notes .bn-editor {
  caret-color: ${h};
}

/* The rail row is a div (it hosts its own actions button, so it cannot be a
   button), which means the global button polish does not reach it. */
.dx-rail-row { -webkit-user-select: none; user-select: none; }

/* ---- The slash menu -------------------------------------------------------
   The one piece of chrome a writer opens dozens of times an hour, so it gets
   the density of a command palette rather than of a settings list.

   BlockNote's ariakit variant guards its own rules with :where(.dark, .dark *),
   which contributes no specificity — one extra ancestor class takes them over
   and no !important is needed anywhere below. */

.dx-notes .bn-suggestion-menu {
  max-height: 340px;
  padding: 6px;
  min-width: 280px;
}

/* The panel itself: the same translucent-elevated material as the rail menus
   and the quick-open palette, so every floating surface in Notes is one thing. */
.dx-notes .bn-ak-menu,
.dx-notes .bn-ak-popover {
  background-color: rgba(22,23,27,0.94);
  backdrop-filter: blur(20px) saturate(150%);
  -webkit-backdrop-filter: blur(20px) saturate(150%);
  border: 1px solid ${a};
  border-radius: 12px;
  box-shadow: 0 0 0 1px rgba(255,255,255,0.05), 0 18px 44px rgba(0,0,0,0.58);
}

/* Group labels read as the system's column heads, not as menu entries. They
   were near-body-size and sat at the same weight as the items under them. */
.dx-notes .bn-ak-group-label {
  padding: 9px 9px 5px;
  color: ${e};
  font-size: 10px;
  font-weight: 600;
  letter-spacing: 0.07em;
  text-transform: uppercase;
}
.dx-notes .bn-ak-menu > .bn-ak-group-label:first-child {
  padding-top: 4px;
}

/* One line of information per row. Title and subtitle were stacked at nearly
   the same weight, which made a nine-item menu read as eighteen. */
.dx-notes .bn-ak-menu-item {
  gap: 10px;
  padding: 6px 8px;
  border-radius: 8px;
  min-height: 34px;
}

.dx-notes .bn-ak-suggestion-menu-item-title {
  font-size: 12px;
  font-weight: 500;
  line-height: 16px;
  color: ${t};
}

.dx-notes .bn-ak-suggestion-menu-item-subtitle {
  margin-top: 1px;
  color: ${e};
  font-size: 10.5px;
  line-height: 14px;
}

/* The glyph gets a tile — Notion's move, and it is what turns a column of
   words into something scannable at speed. */
.dx-notes .bn-ak-suggestion-menu-item-section[data-position="left"] {
  display: grid;
  place-items: center;
  width: 28px;
  height: 28px;
  flex-shrink: 0;
  border-radius: 7px;
  background: rgba(255,255,255,0.045);
  box-shadow: inset 0 0 0 1px ${a};
  color: ${t};
  font-size: 12px;
  transition: background 120ms ${r}, color 120ms ${r};
}

/* The shortcut is data, so it is set in the data face. */
.dx-notes .bn-ak-suggestion-menu-item-section[data-position="right"] {
  flex-shrink: 0;
  padding: 2px 6px;
  border-radius: 5px;
  background: rgba(255,255,255,0.05);
  box-shadow: inset 0 0 0 1px ${a};
  color: ${e};
  font-family: ${p};
  font-size: 9.5px;
  letter-spacing: 0.01em;
  opacity: 0;
  transition: opacity 120ms ${r};
}

/* The binding appears on the row you are actually on. Showing all nine at once
   is a wall of grey chips competing with the labels they belong to. */
.dx-notes .bn-ak-menu-item[aria-selected="true"] .bn-ak-suggestion-menu-item-section[data-position="right"],
.dx-notes .bn-ak-menu-item:hover .bn-ak-suggestion-menu-item-section[data-position="right"] {
  opacity: 1;
}

/* The selected row: the violet wash the rest of the app uses for "this one",
   with the tile picking it up so the eye lands on the glyph, not the padding. */
.dx-notes .bn-ak-menu-item[aria-selected="true"],
.dx-notes .bn-ak-menu-item[data-active-item],
.dx-notes .bn-ak-menu-item:hover {
  background-color: ${s};
}
.dx-notes .bn-ak-menu-item[aria-selected="true"] .bn-ak-suggestion-menu-item-title,
.dx-notes .bn-ak-menu-item:hover .bn-ak-suggestion-menu-item-title {
  color: ${o};
}
.dx-notes .bn-ak-menu-item[aria-selected="true"] .bn-ak-suggestion-menu-item-subtitle,
.dx-notes .bn-ak-menu-item:hover .bn-ak-suggestion-menu-item-subtitle {
  color: ${l};
}
.dx-notes .bn-ak-menu-item[aria-selected="true"] .bn-ak-suggestion-menu-item-section[data-position="left"] {
  background: rgba(141,69,199,0.28);
  box-shadow: inset 0 0 0 1px rgba(184,146,255,0.28);
  color: #FFFFFF;
}

.dx-notes .bn-ak-separator {
  background: ${a};
  margin: 4px 0;
}

/* The "/" prompt on an empty block. It is an instruction, so it is quiet. */
.dx-notes .bn-editor [data-is-empty-and-focused] .bn-inline-content:before {
  color: ${e};
  font-style: normal;
}
`;function _(i){if(!i)return"";const n=new Date(i);if(Number.isNaN(n.getTime()))return"";const d=c=>String(c).padStart(2,"0");return`${n.getFullYear()}-${d(n.getMonth()+1)}-${d(n.getDate())}`}function D(i){if(!i)return null;const[n,d,c]=i.split("-").map(Number);return!n||!d||!c?null:new Date(n,d-1,c,23,59,59).toISOString()}export{a as B,b as C,A as E,e as F,z as G,l as M,R as N,t as T,o as a,O as b,F as c,S as d,D as f,_ as t};
