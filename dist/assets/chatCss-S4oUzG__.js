import{F as w,j as a,T as o,cs as x,k as t,fX as e,o as r,V as i,cF as p,h as g,iz as y,cx as k,iy as v,cJ as s,j_ as l,jZ as h,m2 as z,cN as n,g3 as m,g2 as $,hF as E,cz as T,cy as u,ke as _,cD as b,i as c}from"./index-16OfHO3U.js";const L=8,D="rgba(255,255,255,0.04)",A="rgba(255,255,255,0.075)",q="inset 0 0 0 1px rgba(255,255,255,0.07)",f=`inset 0 0 0 1px ${n(i,.6)}`,d=`0 0 0 2px #0A0A0A, 0 0 0 4px ${i}`,S=`
.dxc-page{height:100%;min-height:0;display:flex;flex-direction:column;padding:16px 16px 0;font-family:${w};font-size:12px;color:${a};-webkit-font-smoothing:antialiased}
.dxc-page button,.dxc-page input,.dxc-page textarea{font-family:inherit}
.dxc-page button{cursor:pointer}
.dxc-page button:disabled{cursor:not-allowed}
.dxc-page :focus{outline:none}
.dxc-h1{margin:0 0 2px;font-size:18px;font-weight:600;letter-spacing:-.012em;line-height:23px;color:${o}}

/* ---- the tab row: Settings' strip, with what is on shown on each tab */
.dxc-tabrow{display:flex;align-items:center;justify-content:space-between;gap:16px;box-shadow:inset 0 -1px 0 ${x};flex-shrink:0}
.dxc-tabs{display:flex;gap:2px;margin-left:-10px;min-width:0;overflow-x:auto;scrollbar-width:none}
.dxc-tabs::-webkit-scrollbar{display:none}
.dxc-tab{display:inline-flex;align-items:center;gap:7px;height:38px;padding:0 10px;border:none;background:transparent;color:${t};font-size:12px;white-space:nowrap;border-radius:6px 6px 0 0;transition:color 130ms ${e}}
.dxc-tab svg{color:${r};flex-shrink:0;transition:color 130ms ${e}}
.dxc-tab:hover{color:${a};background:transparent}
.dxc-tab[aria-selected="true"]{color:${o};font-weight:600;box-shadow:inset 0 -2px 0 ${i}}
.dxc-tab[aria-selected="true"] svg{color:${i}}
.dxc-tab:focus-visible{box-shadow:inset 0 0 0 2px ${i}}
.dxc-lamp{width:6px;height:6px;border-radius:${p}px;background:rgba(255,255,255,.16);margin-left:1px;flex-shrink:0;transition:background 200ms ${e}}
.dxc-lamp[data-on="true"]{background:${i}}
.dxc-count{font-family:${g};font-size:11px;font-weight:400;color:${t};font-variant-numeric:tabular-nums}
.dxc-tab[aria-selected="true"] .dxc-count{color:${i}}
.dxc-savedlink{display:inline-flex;align-items:center;gap:7px;height:28px;padding:0 9px;margin-right:-4px;border:none;border-radius:8px;background:transparent;color:${t};font-size:12px;white-space:nowrap;flex-shrink:0;transition:color 130ms ${e},background 130ms ${e}}
.dxc-savedlink:hover,.dxc-savedlink[aria-expanded="true"]{color:${o};background:rgba(255,255,255,.05)}
.dxc-savedlink:focus-visible{box-shadow:${d}}

/* ---- the page body: one sheet of questions, and an example chat beside it */
.dxc-scroll{flex:1;min-height:0;overflow-y:auto;padding:22px 16px 40px 0;container-type:inline-size;scrollbar-width:thin;scrollbar-color:rgba(255,255,255,.12) transparent}
.dxc-cols{display:grid;grid-template-columns:minmax(0,1fr) clamp(280px,35%,400px);gap:28px;align-items:start}
.dxc-cols[hidden]{display:none}
.dxc-sheet{background:${y};border-radius:${k}px;box-shadow:${v};overflow:hidden;min-width:0}

/* ---- a question: Dexter asks, the switch answers */
.dxc-q{position:relative;padding:20px 28px}
.dxc-q + .dxc-q{box-shadow:inset 0 1px 0 ${x}}
.dxc-q::before{content:"";position:absolute;left:0;top:0;bottom:0;width:2px;background:${i};transform:scaleY(0);transform-origin:bottom;opacity:0;pointer-events:none}
.dxc-q[data-arming="true"]::before{animation:dxc-arm 620ms ${e}}
@keyframes dxc-arm{0%{transform:scaleY(0);opacity:1}50%{transform:scaleY(1);opacity:1}100%{transform:scaleY(1);opacity:0}}
.dxc-qhead{display:flex;align-items:center;gap:16px;min-height:24px}
.dxc-qtitle{margin:0;min-width:0;font-size:14.5px;font-weight:600;letter-spacing:-.006em;line-height:19px;color:${o};text-wrap:balance;transition:color 200ms ${e}}
.dxc-qtitle label{cursor:pointer}
.dxc-q[data-off="true"] > .dxc-qhead .dxc-qtitle{color:${a}}
.dxc-qright{margin-left:auto;display:inline-flex;align-items:center;gap:12px;flex-shrink:0}
.dxc-saved{display:inline-flex;align-items:center;gap:5px;font-size:11px;color:${t};opacity:0;transition:opacity 240ms ${e};white-space:nowrap}
.dxc-saved[data-show="true"]{opacity:1}
.dxc-qnote{margin:8px 0 0;max-width:62ch;font-size:11.5px;line-height:1.5;color:${t}}
.dxc-link{border:none;background:transparent;padding:0;font-size:inherit;line-height:inherit;color:${o};text-decoration:underline;text-decoration-color:rgba(255,255,255,.3);text-underline-offset:2px;border-radius:3px}
.dxc-link:hover{background:transparent;text-decoration-color:${o}}
.dxc-link:focus-visible{box-shadow:${d}}

/* Height through grid rows: opens to its real height in one motion, and reverses from wherever it is. */
.dxc-fold{display:grid;grid-template-rows:0fr;transition:grid-template-rows 280ms ${e}}
.dxc-fold[data-open="true"]{grid-template-rows:1fr}
.dxc-foldin{min-height:0;overflow:hidden;margin:0 -8px;padding:0 8px}
.dxc-fold > .dxc-foldin > *{opacity:0;transform:translateY(4px);transition:opacity 140ms ${e},transform 140ms ${e}}
.dxc-fold[data-open="true"] > .dxc-foldin > *{opacity:1;transform:none;transition:opacity 220ms ${e} 60ms,transform 220ms ${e} 60ms}
.dxc-qfold > .dxc-foldin{padding-bottom:4px;margin-bottom:-4px}
/* What belongs to a question sits a step in from its heading, so the heading is the outermost thing in its part. */
.dxc-q > .dxc-qfold,.dxc-q > .dxc-note,.dxc-q > .dxc-qnote{margin-left:${L}px}
.dxc-qbody{padding-top:16px}

.dxc-lbl{display:block;margin:0 0 8px;font-size:12.5px;font-weight:400;line-height:17px;color:${t}}
.dxc-box,.dxc-inp{width:100%;border:none;border-radius:${s}px;background:${l};box-shadow:${h};color:${o};caret-color:${i};font-size:12.5px;transition:box-shadow 160ms ${e},background 160ms ${e}}
.dxc-box{display:block;min-height:74px;padding:9px 11px;line-height:1.5;resize:none}
.dxc-inp{height:34px;padding:0 11px;min-width:0}
.dxc-box::placeholder,.dxc-inp::placeholder{color:${r}}
.dxc-box:hover,.dxc-inp:hover{background:${z}}
.dxc-box:focus,.dxc-inp:focus{box-shadow:${f};background:${l}}
.dxc-box:disabled,.dxc-inp:disabled{opacity:.5;cursor:not-allowed}
.dxc-inp[hidden]{display:none}
/* A box with its examples inside it: the frame carries the well, the textarea is bare. */
.dxc-brief{border-radius:${s}px;background:${l};box-shadow:${h};cursor:text;transition:box-shadow 160ms ${e},background 160ms ${e}}
.dxc-brief:hover{background:${z}}
.dxc-brief:focus-within{box-shadow:${f};background:${l}}
.dxc-brief .dxc-box,.dxc-brief .dxc-box:hover,.dxc-brief .dxc-box:focus{background:transparent;box-shadow:none}
.dxc-brief .dxc-box{min-height:112px;max-height:320px;overflow-y:auto;scrollbar-width:thin;scrollbar-color:rgba(255,255,255,.14) transparent}
.dxc-brief .dxc-chips{margin:0;padding:2px 9px 9px}
/* What a typed box still owes: said only while it is true. */
.dxc-commit{display:flex;align-items:center;justify-content:flex-end;gap:10px;margin-top:10px;flex-wrap:wrap}
.dxc-commit > span:first-child{margin-right:auto;font-size:11px;color:${a}}

.dxc-chips{display:flex;flex-wrap:wrap;gap:6px;margin-top:10px}
.dxc-chips[hidden]{display:none}
.dxc-chip{display:inline-flex;align-items:center;gap:6px;min-height:26px;padding:3px 11px 3px 8px;border:none;border-radius:${p}px;background:${D};box-shadow:${q};color:${a};font-size:11.5px;line-height:16px;text-align:left;transition:background 130ms ${e},color 130ms ${e}}
.dxc-chip:hover{background:${A};color:${o}}
.dxc-chip svg{color:${t};flex-shrink:0}
.dxc-chip[aria-pressed="true"]{color:${o};background:rgba(255,255,255,.09)}
.dxc-chip[aria-pressed="true"] svg{color:${o}}
.dxc-chip:focus-visible{box-shadow:0 0 0 2px #111,0 0 0 4px ${i}}
.dxc-chip:disabled{opacity:.5}

/* Advanced: one quiet word. What is inside is seen by opening it. */
.dxc-adv{display:inline-flex;align-items:center;gap:6px;max-width:100%;height:24px;margin:12px 0 0 -7px;padding:0 8px 0 6px;border:none;border-radius:7px;background:transparent;color:${t};font-size:11.5px;transition:color 130ms ${e},background 130ms ${e}}
.dxc-adv:hover{color:${o};background:rgba(255,255,255,.04)}
.dxc-adv:focus-visible{box-shadow:${d}}
.dxc-adv svg{transform:rotate(-90deg);transition:transform 220ms ${e}}
.dxc-adv[aria-expanded="true"]{color:${a}}
.dxc-adv[aria-expanded="true"] svg{transform:none}
.dxc-advrows{padding-top:6px}
.dxc-setrow{display:grid;grid-template-columns:minmax(0,1fr) auto;align-items:center;gap:20px;min-height:42px;padding:7px 0}
.dxc-setrow + .dxc-setrow{box-shadow:inset 0 1px 0 ${x}}
.dxc-setl{font-size:12px;font-weight:500;line-height:16px;color:${o};min-width:0}
.dxc-setl[data-quiet="true"]{font-weight:400;color:${t}}
.dxc-setrow[data-wide="true"]{grid-template-columns:minmax(0,1fr);gap:8px;padding:10px 0 4px}
.dxc-setnote{grid-column:1 / -1;margin:-2px 0 0;font-size:11px;line-height:1.5;color:${t};display:flex;align-items:center;gap:10px;flex-wrap:wrap}
.dxc-hint{margin:10px 0 0;font-size:11.5px;line-height:1.5;color:${t}}

/* Thank-yous: four short lines. Each is either the streamer's exact words, or Dexter's own each time. */
.dxc-evrow{grid-template-columns:128px auto minmax(0,1fr) auto;gap:8px;min-height:0;padding:4px 0}
.dxc-evrow + .dxc-evrow{box-shadow:none}
.dxc-evname{display:inline-flex;align-items:center;gap:8px;font-size:12px;font-weight:500;color:${o};white-space:nowrap;transition:color 160ms ${e}}
.dxc-evname svg{color:${t};flex-shrink:0}
.dxc-evrow .dxc-pick{min-width:108px}
.dxc-evrow[data-off="true"] .dxc-evname{color:${t}}
.dxc-evrow[data-off="true"] .dxc-inp{opacity:.5}
.dxc-evalt{grid-column:3;display:flex;align-items:center;gap:6px;min-width:0;padding:0 11px 4px;font-size:11px;color:${t};white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.dxc-evrow[data-off="true"] .dxc-evalt{opacity:.5}

/* A pick: one value, and a menu of the others. */
.dxc-pick{display:inline-flex;align-items:center;justify-content:space-between;gap:8px;height:34px;padding:0 9px 0 11px;border:none;border-radius:${s}px;background:${m};box-shadow:${$};color:${a};font-size:11.5px;white-space:nowrap;flex-shrink:0;transition:background 130ms ${e},color 130ms ${e}}
.dxc-pick:hover,.dxc-pick[aria-expanded="true"]{background:${E};color:${o}}
.dxc-pick:focus-visible{box-shadow:${d}}
.dxc-pick:disabled{opacity:.5}
.dxc-pick svg{color:${r};flex-shrink:0}
.dxc-menu{position:fixed;z-index:1200;min-width:150px;padding:4px;border-radius:10px;background:${T};-webkit-backdrop-filter:${u};backdrop-filter:${u};box-shadow:inset 0 1px 0 rgba(255,255,255,.1),0 0 0 1px rgba(255,255,255,.08),0 8px 20px rgba(0,0,0,.45);animation:dxc-pop 160ms ${e};font-family:${w}}
@keyframes dxc-pop{from{opacity:0;transform:translateY(-4px)}to{opacity:1;transform:none}}
.dxc-menu button{width:100%;height:28px;display:flex;align-items:center;justify-content:space-between;gap:14px;padding:0 9px;border:none;border-radius:7px;background:transparent;color:${a};font-family:inherit;font-size:11.5px;text-align:left;white-space:nowrap;cursor:pointer}
.dxc-menu button:hover,.dxc-menu button:focus-visible{background:rgba(255,255,255,.07);color:${o};box-shadow:none;outline:none}
.dxc-menu button[aria-selected="true"]{color:${o}}
.dxc-menu svg{color:${i};flex-shrink:0}
.dxc-menu{max-height:min(320px,calc(100vh - 16px));max-width:min(420px,calc(100vw - 16px));overflow-y:auto;scrollbar-width:thin;scrollbar-color:rgba(255,255,255,.12) transparent}
.dxc-menu button > span{min-width:0;overflow:hidden;text-overflow:ellipsis}
.dxc-menu small{margin-left:10px;font-size:11px;color:${t}}

.dxc-btn{display:inline-flex;align-items:center;justify-content:center;gap:7px;min-height:30px;padding:0 13px;border:none;border-radius:${_}px;background:${m};box-shadow:${$};color:${a};font-size:12px;font-weight:500;white-space:nowrap;flex-shrink:0;transition:background 130ms ${e},color 130ms ${e}}
.dxc-btn:hover{background:${E};color:${o}}
.dxc-btn:focus-visible{box-shadow:${d}}
.dxc-btn:disabled{opacity:.45}
.dxc-btn[data-primary="true"]{background:${b};box-shadow:none;color:#fff}
.dxc-btn[data-primary="true"]:hover{background:${b};filter:brightness(1.1)}
.dxc-iconbtn{width:30px;height:30px;display:grid;place-items:center;border:none;border-radius:7px;background:transparent;color:${r};flex-shrink:0;padding:0;transition:background 130ms ${e},color 130ms ${e}}
.dxc-iconbtn:hover{background:rgba(255,255,255,.06);color:${o}}
.dxc-iconbtn:focus-visible{box-shadow:${d}}
.dxc-iconbtn svg{transition:transform 220ms ${e}}
.dxc-iconbtn[aria-expanded="true"]{color:${o}}
.dxc-iconbtn[aria-expanded="true"] svg{transform:rotate(180deg)}
.dxc-iconbtn[data-armed="true"]{color:${c};background:${n(c,.1)}}
.dxc-danger{border:none;background:transparent;color:${c};font-size:11.5px;padding:4px 6px;margin-left:-6px;border-radius:6px;justify-self:start}
.dxc-danger:hover{background:${n(c,.1)}}
.dxc-danger:focus-visible{box-shadow:${d}}

/* Repeating messages */
.dxc-msgs{display:grid;gap:8px}
.dxc-msg{display:grid;grid-template-columns:minmax(0,1fr) auto auto auto;gap:8px;align-items:center}
/* With Twitch and Kick both connected, a message also says where it posts. */
.dxc-msg[data-dual="true"]{grid-template-columns:minmax(0,1fr) auto auto auto auto}
.dxc-msgs + .dxc-btn{margin-top:10px}

/* Dexter Mod: one text box under its sentence opener. Each rule is a bubble in it, a comma after each; typing and Enter adds the next. */
.dxc-punish{display:flex;flex-wrap:wrap;align-items:center;gap:7px 6px;min-height:74px;align-content:flex-start;padding:10px 11px;border-radius:${s}px;background:${l};box-shadow:${h};cursor:text;transition:box-shadow 160ms ${e}}
.dxc-punish:focus-within{box-shadow:${f}}
.dxc-punish[data-busy="true"]{opacity:.7}
.dxc-rbw{display:inline-flex;align-items:flex-end;gap:2px;max-width:100%}
.dxc-rb{display:inline-flex;align-items:center;min-width:0;min-height:26px;padding:1px 2px 1px 10px;border-radius:13px;background:rgba(255,255,255,.07);cursor:default}
.dxc-rbt{min-width:0;padding:3px 0;font-size:12px;line-height:1.35;color:${o};overflow-wrap:anywhere}
.dxc-rb .dxc-pick{height:22px;min-width:0;margin-left:7px;padding:0 3px 0 7px;gap:2px;border-radius:${p}px;background:transparent;box-shadow:none;color:${i};font-size:11px}
.dxc-rb .dxc-pick:hover,.dxc-rb .dxc-pick[aria-expanded="true"]{background:rgba(255,255,255,.08);color:${i}}
.dxc-rb .dxc-pick svg{color:${i};opacity:.7}
.dxc-rbx{width:22px;height:22px;flex-shrink:0;display:grid;place-items:center;border:none;border-radius:${p}px;background:transparent;color:${t};padding:0}
.dxc-rbx:hover{color:${o};background:rgba(255,255,255,.08)}
.dxc-rbx:focus-visible{box-shadow:${d}}
.dxc-rbc{font-size:13px;line-height:20px;color:${t}}
.dxc-rb[data-marked="true"]{background:${n(c,.16)};box-shadow:inset 0 0 0 1px ${n(c,.5)}}
.dxc-punish input{flex:1;min-width:190px;height:26px;border:none;background:transparent;color:${o};caret-color:${i};font-size:12.5px;padding:0 2px}
.dxc-punish input::placeholder{color:${r}}
.dxc-punish .dxc-chips{flex-basis:100%;margin:3px 0 0;cursor:default}

/* The other rules: five filters, each with its own switch. */
.dxc-mods{margin-top:8px}
.dxc-mrow + .dxc-mrow{box-shadow:inset 0 1px 0 ${x}}
.dxc-mrowrow{display:grid;grid-template-columns:minmax(0,1fr) auto auto;align-items:center;gap:8px;min-height:46px}
.dxc-mrowwhat{display:flex;align-items:baseline;gap:10px;min-width:0}
.dxc-mrowwhat b{font-size:12.5px;font-weight:500;color:${o};white-space:nowrap;transition:color 160ms ${e}}
.dxc-mrowwhat span{font-size:11.5px;color:${t};white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.dxc-mrow[data-off="true"] .dxc-mrowwhat b{color:${a}}
.dxc-mrow .dxc-advrows{padding:0 0 8px}

/* Blocked words */
.dxc-words{display:flex;flex-wrap:wrap;align-items:center;gap:6px;min-height:38px;padding:6px 7px;border-radius:${s}px;background:${l};box-shadow:${h};cursor:text;transition:box-shadow 160ms ${e}}
.dxc-words:focus-within{box-shadow:${f}}
.dxc-words{max-height:176px;overflow-y:auto;scrollbar-width:thin;scrollbar-color:rgba(255,255,255,.12) transparent}
.dxc-word i{font-style:normal;margin-left:6px;font-size:10.5px;color:${i}}
.dxc-word{display:inline-flex;align-items:center;gap:2px;height:24px;padding:0 2px 0 9px;border-radius:${p}px;background:rgba(255,255,255,.07);color:${o};font-size:11.5px;cursor:default}
.dxc-word button{width:20px;height:20px;display:grid;place-items:center;border:none;border-radius:${p}px;background:transparent;color:${t};padding:0}
.dxc-word button:hover{color:${o};background:rgba(255,255,255,.08)}
.dxc-words input{flex:1;min-width:150px;height:24px;border:none;background:transparent;color:${o};caret-color:${i};font-size:12.5px;padding:0 4px}
.dxc-words input::placeholder{color:${r}}

/* Commands: the streamer's own, then every ready-made one. */
.dxc-grph{padding:18px 0 4px;font-size:11px;font-weight:500;letter-spacing:.07em;text-transform:uppercase;line-height:14px;color:${r}}
.dxc-qhead + .dxc-grph{padding-top:14px}
.dxc-empty{margin:0;padding:8px 0 4px;font-size:12px;line-height:1.5;color:${t}}
.dxc-cmd{padding:6px 0}
.dxc-cmd + .dxc-cmd{box-shadow:inset 0 1px 0 ${x}}
.dxc-cmdrow{display:grid;grid-template-columns:auto minmax(0,1fr) auto auto;gap:8px;align-items:center;min-height:38px}
.dxc-cmdname{display:inline-flex;align-items:center;height:34px;padding:0 10px;border-radius:${s}px;background:${l};box-shadow:${h};font-family:${g};font-size:11.5px;color:${i};transition:box-shadow 160ms ${e}}
.dxc-cmdname:focus-within{box-shadow:${f}}
.dxc-cmdname input{width:11ch;border:none;background:transparent;color:${i};caret-color:${i};font-family:${g};font-size:11.5px;padding:0}
.dxc-cmdname input::placeholder{color:${r}}
.dxc-cmd .dxc-advrows{padding:2px 0 6px}
.dxc-rc + .dxc-rc{box-shadow:inset 0 1px 0 ${x}}
.dxc-rcrow{display:grid;grid-template-columns:minmax(0,1fr) auto auto;gap:8px;align-items:center;min-height:44px}
.dxc-rcmain{display:grid;grid-template-columns:104px minmax(0,1fr);gap:10px;align-items:center;min-width:0}
.dxc-rccmd{font-family:${g};font-size:12px;color:${i};white-space:nowrap;overflow:hidden;text-overflow:ellipsis;transition:color 160ms ${e}}
.dxc-rcwhat{display:flex;align-items:center;gap:8px;min-width:0}
.dxc-rcwhat > span{min-width:0;font-size:12.5px;line-height:17px;color:${o};white-space:nowrap;overflow:hidden;text-overflow:ellipsis;transition:color 160ms ${e}}
.dxc-rc[data-off="true"] .dxc-rccmd{color:${t}}
.dxc-rc[data-off="true"] .dxc-rcwhat > span{color:${a}}
.dxc-rc .dxc-advrows{padding:0 0 8px}
.dxc-tag{display:inline-flex;align-items:center;flex-shrink:0;font-style:normal;font-size:10px;font-weight:500;letter-spacing:.08em;text-transform:uppercase;line-height:1.5;color:${t};background:rgba(255,255,255,.06);border-radius:5px;padding:1px 5px;white-space:nowrap}

/* A note inside the sheet: something the page cannot fix by itself, or a plan line. */
.dxc-note{display:flex;align-items:center;gap:14px;flex-wrap:wrap;margin:14px 0 0;padding:10px 12px;border-radius:${s}px;background:${m};font-size:11.5px;line-height:1.5;color:${a}}
.dxc-note > span:first-child{flex:1 1 240px;min-width:0}
.dxc-note[data-tone="error"]{color:${c};background:${n(c,.1)}}
.dxc-skel{display:block;border-radius:4px;background:${m}}

/* ---- the example chat */
.dxc-stage{position:sticky;top:0;display:flex;flex-direction:column;max-height:calc(100vh - 170px);background:${y};border-radius:${k}px;box-shadow:${v};overflow:hidden}
.dxc-stagehead{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:13px 16px 12px;box-shadow:inset 0 -1px 0 ${x};flex-shrink:0}
.dxc-stagetitle{font-size:12.5px;font-weight:600;color:${o}}
.dxc-stagebody{padding:10px 12px 16px;overflow-y:auto;scrollbar-width:thin;scrollbar-color:rgba(255,255,255,.12) transparent}
.dxc-ln{display:grid;grid-template-rows:1fr;transition:grid-template-rows 300ms ${e},opacity 200ms ${e}}
.dxc-ln > div{min-height:0;overflow:hidden;transition:opacity 220ms ${e}}
.dxc-ln[data-gone="true"]{grid-template-rows:0fr}
.dxc-ln[data-gone="true"] > div{opacity:0}
.dxc-stage[data-hot="true"] .dxc-ln:not([data-hot="true"]){opacity:.32}
.dxc-row{display:grid;grid-template-columns:20px minmax(0,1fr);gap:9px;align-items:start;padding:5px 4px}
.dxc-av{width:20px;height:20px;border-radius:${p}px;display:grid;place-items:center;font-size:10px;font-weight:700;line-height:1}
.dxc-face{width:20px;height:20px;border-radius:6px;background:#0C0C0C;box-shadow:inset 0 0 0 1px ${n(i,.4)};display:grid;place-items:center}
.dxc-face svg{width:12px;height:10px}
.dxc-say{font-size:12.5px;line-height:1.45;color:${o};padding-top:1px;overflow-wrap:anywhere}
.dxc-say b{font-weight:600;margin-right:6px}
.dxc-say [data-mono="true"]{font-family:${g};font-size:11.5px}
/* The word in a message that counts (a keyword, a vote): what chat types, so the data face in violet. */
.dxc-hit{font-family:${g};font-size:11.5px;color:${i};margin-right:6px}
.dxc-bub{border-radius:10px;padding:8px 11px 9px;background:${n(b,.12)};box-shadow:inset 0 0 0 1px ${n(i,.22)}}
.dxc-bubhead{display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:3px}
.dxc-bubname{font-size:12px;font-weight:700;color:${i}}
.dxc-bubtag{font-size:10.5px;line-height:15px;color:${i};background:${n(b,.22)};border-radius:5px;padding:0 6px;white-space:nowrap}
.dxc-bubtext{font-size:12.5px;line-height:1.45;color:${o};overflow-wrap:anywhere}
/* Said out loud: not a chat message, so not a chat bubble. */
.dxc-ear{width:20px;height:20px;border-radius:6px;background:${n(b,.18)};color:${i};display:grid;place-items:center}
.dxc-bub[data-voice="true"]{background:${m};box-shadow:inset 0 0 0 1px ${n(i,.3)}}
.dxc-event{display:flex;align-items:center;gap:8px;margin:4px;padding:7px 10px;border-radius:9px;background:rgba(255,255,255,.035);font-size:12px;color:${a}}
.dxc-event b{color:${o};font-weight:600}
.dxc-event svg{color:${t};flex-shrink:0}
.dxc-rm .dxc-say > span{transition:color 240ms ${e}}
.dxc-rm[data-struck="true"] .dxc-say > span{color:${r};text-decoration:line-through;text-decoration-color:rgba(255,255,255,.35)}
.dxc-rm[data-struck="true"] .dxc-say b{opacity:.5}
.dxc-rmmeta{display:grid;grid-template-rows:0fr;transition:grid-template-rows 280ms ${e}}
.dxc-rm[data-struck="true"] .dxc-rmmeta{grid-template-rows:1fr}
.dxc-rmmeta > span{min-height:0;overflow:hidden;display:flex;align-items:center;gap:5px;font-size:10.5px;line-height:17px;color:${t};text-decoration:none}
.dxc-stagenote{font-size:11.5px;line-height:1.5;color:${t};padding:10px 6px 0;margin:0}

/* Saved messages: a library the other tabs pull from, not a tab. */
.dxc-pop{position:fixed;z-index:1100;width:320px;padding:6px;border-radius:12px;background:${T};-webkit-backdrop-filter:${u};backdrop-filter:${u};box-shadow:inset 0 1px 0 rgba(255,255,255,.1),0 0 0 1px rgba(255,255,255,.08),0 8px 20px rgba(0,0,0,.45);animation:dxc-pop 180ms ${e};font-family:${w}}
.dxc-pophead{display:flex;align-items:center;justify-content:space-between;padding:8px 8px 8px 10px}
.dxc-pophead strong{font-size:12.5px;font-weight:600;color:${o}}
.dxc-poplist{max-height:260px;overflow-y:auto;scrollbar-width:thin;scrollbar-color:rgba(255,255,255,.12) transparent}
.dxc-popitem{display:block;width:100%;padding:8px 10px;border:none;border-radius:8px;background:transparent;text-align:left;cursor:pointer;font-family:inherit}
.dxc-popitem:hover,.dxc-popitem:focus-visible{background:rgba(255,255,255,.06);outline:none}
.dxc-popitem span{display:block;font-size:12px;font-weight:500;line-height:16px;color:${o}}
.dxc-popitem em{display:inline-flex;align-items:center;gap:3px;margin-left:8px;font-style:normal;font-weight:400;font-size:11px;color:${i}}
.dxc-popitem small{display:block;margin-top:2px;font-size:11px;line-height:15px;color:${t};white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.dxc-popfoot{margin:4px 10px 6px;padding-top:9px;box-shadow:inset 0 1px 0 ${x};font-size:11px;line-height:1.45;color:${t}}
.dxc-popempty{margin:0;padding:6px 10px 10px;font-size:11.5px;line-height:1.5;color:${t}}

/* index.css tints every hovered button with a white box-shadow and rings every
   focused field in violet. On this page a control keeps its own edge under the
   pointer (--dxc-edge) and shows one ring on keyboard focus (--dxc-ring). */
.dxc-chip{--dxc-edge:${q};--dxc-ring:0 0 0 2px #111,0 0 0 4px ${i}}
.dxc-pick,.dxc-btn{--dxc-edge:${$}}
.dxc-rb .dxc-pick,.dxc-btn[data-primary="true"]{--dxc-edge:none}
.dxc-tab{--dxc-ring:inset 0 0 0 2px ${i}}
.dxc-tab[aria-selected="true"]{--dxc-edge:inset 0 -2px 0 ${i}}
.dxc-page button:not(:disabled):hover,.dxc-menu button:not(:disabled):hover,.dxc-pop button:not(:disabled):hover{box-shadow:var(--dxc-edge,none)}
.dxc-page button:not(:disabled):focus-visible,.dxc-pop button:not(:disabled):focus-visible{box-shadow:var(--dxc-ring,${d})}
.dxc-punish input:focus,.dxc-words input:focus,.dxc-cmdname input:focus{box-shadow:none}

/* ---- narrower */
@container (max-width:740px){
  .dxc-cols{grid-template-columns:minmax(0,1fr)}
  .dxc-stage{display:none}
}
@container (max-width:560px){
  .dxc-q{padding:18px 18px}
  .dxc-evrow{grid-template-columns:minmax(0,1fr) auto auto}
  .dxc-evrow .dxc-inp{grid-column:1 / -1;grid-row:2}
  .dxc-evrow .dxc-evalt{grid-column:1 / -1}
  .dxc-msg{grid-template-columns:minmax(0,1fr) auto auto}
  .dxc-msg[data-dual="true"]{grid-template-columns:minmax(0,1fr) auto auto auto}
  .dxc-msg .dxc-inp{grid-column:1 / -1}
  .dxc-msg .dxc-pick{justify-self:start}
  .dxc-cmdrow .dxc-inp{grid-column:1 / -1;grid-row:2}
  .dxc-rcmain{grid-template-columns:minmax(0,1fr);gap:1px;padding:7px 0}
  .dxc-mrowwhat{flex-direction:column;align-items:flex-start;gap:1px;padding:7px 0}
  .dxc-mrowwhat span{max-width:100%}
}
@media (max-width:760px){
  .dxc-savedlink span{display:none}
}
@media (prefers-reduced-motion:reduce){
  .dxc-fold,.dxc-ln,.dxc-rmmeta,.dxc-fold > .dxc-foldin > *,.dxc-ln > div,.dxc-adv svg,.dxc-iconbtn svg{transition:none !important}
  .dxc-q[data-arming="true"]::before,.dxc-menu,.dxc-pop{animation:none}
}
`;export{S as C};
