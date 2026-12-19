import{c as H,u,cD as M,aB as t,F as U,T as _,k as $,Y as q,aD as K,ba as V,db as J,cd as Q,cZ as W,eo as Z,fM as ee,fN as te,fO as ne,fP as se,cQ as ae,cI as re,fQ as oe}from"./index-16OfHO3U.js";import{L as ie,g as de,p as ce,s as le}from"./designsLayout-zGXQx7gy.js";import{u as pe,p as xe}from"./presets-jnBUcx_9.js";import"./panelParts-B3DxYGXk.js";/**
 * @license lucide-react v1.18.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ue=[["path",{d:"M4.037 4.688a.495.495 0 0 1 .651-.651l16 6.5a.5.5 0 0 1-.063.947l-6.124 1.58a2 2 0 0 0-1.438 1.435l-1.579 6.126a.5.5 0 0 1-.947.063z",key:"edeuup"}]],fe=H("mouse-pointer-2",ue),O=864e5,Y="dexter.packNews.seen.v1:",X="dexter.packNews.checked.v1:";function ge(e,s,n){for(const a of e){if(!a.newUntil||s.includes(a.id))continue;const i=Date.parse(`${a.newUntil}T00:00:00Z`);if(!Number.isNaN(i)&&n<i+2*O)return a}return null}function G(e,s){try{const n=JSON.parse(e.getItem(Y+s)??"[]");return Array.isArray(n)?n.filter(a=>typeof a=="string"):[]}catch{return[]}}function me(e,s,n){try{const a=G(e,s);a.includes(n)||e.setItem(Y+s,JSON.stringify([...a,n]))}catch{}}function be(e,s,n){try{const a=Number(e.getItem(X+s));return!(a>0&&n-a<O&&n>=a)}catch{return!0}}function he(e,s,n){try{e.setItem(X+s,String(n))}catch{}}const I=2e3,we=9e3,ye=380,z=[1e3,800,450,2550],ke=2;function Ne(e,s){const n=[];let a=0;const i=(r,d)=>{n.push({beat:r,start:a,length:d}),a+=d};return e>0&&i("scenes",e*I),s>0&&i("widgets",we),e>0&&i("add",z.reduce((r,d)=>r+d,0)),n}function C(e,s){const n=e[e.length-1];if(!n)return null;const a=n.start+n.length,i=s>=ke*a,r=i?0:(s%a+a)%a,d=Math.max(0,e.findIndex(o=>r>=o.start&&r<o.start+o.length)),x=e[d],l=r-x.start;let f=0;if(x.beat==="add"){let o=0;for(let m=0;m<z.length;m++){if(o+=z[m],l<o){f=m;break}f=z.length-1}}return{beat:x.beat,index:d,scene:x.beat==="scenes"?Math.min(Math.floor(l/I),Math.round(x.length/I)-1):0,step:f,resting:i}}const B=1920,je=1080,D=720,F=405,ve=`
.dx-pn { display: grid; gap: 12px; font-family: ${U}; }
.dx-pn-stage { position: relative; overflow: hidden; border-radius: 14px; aspect-ratio: 16 / 9; border: 1px solid transparent; isolation: isolate; }
.dx-pn-layer { position: absolute; inset: 0; animation: dxPnIn 420ms cubic-bezier(0.23, 1, 0.32, 1) both; }
@keyframes dxPnIn { from { opacity: 0; } to { opacity: 1; } }
.dx-pn-scene { position: absolute; left: 0; top: 0; border: 0; background: transparent; pointer-events: none; transform-origin: top left; transition: opacity 620ms cubic-bezier(0.23, 1, 0.32, 1); }

.dx-pn-chip { position: absolute; left: 12px; bottom: 12px; display: inline-flex; align-items: baseline; gap: 8px; padding: 6px 11px 7px; border-radius: 999px;
  background: rgba(10, 8, 16, 0.78); box-shadow: inset 0 0 0 1px rgba(255, 255, 255, 0.12); color: #fff; font-size: 12.5px; font-weight: 600; line-height: 1;
  animation: dxPnChip 460ms cubic-bezier(0.23, 1, 0.32, 1) both; }
.dx-pn-chip i { font-style: normal; font-weight: 500; color: rgba(255, 255, 255, 0.6); font-variant-numeric: tabular-nums; }
@keyframes dxPnChip { from { opacity: 0; transform: translateY(8px); } to { opacity: 1; transform: none; } }

/* Adding: laid out at ${D}x${F} and scaled as one piece. */
.dx-pn-demo { position: absolute; left: 0; top: 0; width: ${D}px; height: ${F}px; transform-origin: top left; }
.dx-pn-dim { position: absolute; inset: 0; background: rgba(9, 6, 16, 0.74); }
.dx-pn-card, .dx-pn-obs { position: absolute; left: 160px; width: 400px; box-sizing: border-box; border-radius: 16px; background: rgba(22, 22, 28, 0.96);
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.14), 0 0 0 1px rgba(255, 255, 255, 0.09), 0 24px 60px rgba(0, 0, 0, 0.55);
  transition: opacity 320ms cubic-bezier(0.23, 1, 0.32, 1), transform 320ms cubic-bezier(0.23, 1, 0.32, 1); }
.dx-pn-card { top: 132px; padding: 20px; }
.dx-pn-card[data-gone] { opacity: 0; transform: scale(0.96); }
.dx-pn-card-head { display: flex; align-items: center; gap: 9px; height: 24px; color: ${_}; font-size: 16px; font-weight: 650; letter-spacing: -0.01em; }
.dx-pn-tag { font-size: 10px; font-weight: 700; letter-spacing: 0.08em; text-transform: uppercase; line-height: 1.5; padding: 1px 5px; border-radius: 5px; background: rgba(255, 255, 255, 0.08); color: ${$}; }
.dx-pn-btns { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; margin-top: 16px; }
.dx-pn-btn { display: flex; align-items: center; justify-content: center; gap: 6px; height: 40px; border-radius: 9px; font-size: 13px; font-weight: 600; white-space: nowrap;
  transition: transform 140ms cubic-bezier(0.23, 1, 0.32, 1), box-shadow 200ms cubic-bezier(0.23, 1, 0.32, 1), filter 140ms; }
.dx-pn-btn[data-kind="quiet"] { background: rgba(255, 255, 255, 0.06); box-shadow: inset 0 0 0 1px rgba(255, 255, 255, 0.1); color: ${_}; }
.dx-pn-btn[data-kind="primary"] { background: ${M}; color: #fff; }
.dx-pn-btn[data-hot] { filter: brightness(1.12); }
.dx-pn-btn[data-pressed] { transform: scale(0.95); box-shadow: 0 0 0 5px rgba(184, 146, 255, 0.28); }

.dx-pn-obs { top: 96px; padding: 14px 14px 16px; opacity: 0; transform: translateY(10px) scale(0.98); }
.dx-pn-obs[data-on] { opacity: 1; transform: none; }
.dx-pn-obs-head { padding: 2px 6px 10px; font-size: 11px; font-weight: 600; letter-spacing: 0.1em; text-transform: uppercase; color: ${$}; }
.dx-pn-row { display: flex; align-items: center; gap: 10px; height: 40px; padding: 0 12px; border-radius: 9px; color: #b4b9c2; font-size: 13.5px; font-weight: 500; }
.dx-pn-row + .dx-pn-row { margin-top: 4px; }
.dx-pn-row[data-new] { color: #fff; font-weight: 650; border: 1px solid transparent; padding: 0 11px; opacity: 0; }
.dx-pn-obs[data-on] .dx-pn-row[data-new] { animation: dxPnRow 560ms cubic-bezier(0.23, 1, 0.32, 1) 180ms both; }
@keyframes dxPnRow { from { opacity: 0; transform: translateY(-12px); } to { opacity: 1; transform: none; } }
.dx-pn-check { flex: none; width: 20px; height: 20px; border-radius: 999px; display: grid; place-items: center; }
.dx-pn-row em { margin-left: auto; font-style: normal; font-size: 11.5px; font-weight: 500; color: rgba(255, 255, 255, 0.62); }

.dx-pn-cursor { position: absolute; left: 0; top: 0; color: #fff; filter: drop-shadow(0 2px 3px rgba(0, 0, 0, 0.7));
  transition: transform 760ms cubic-bezier(0.77, 0, 0.175, 1), opacity 260ms ease; }

/* The rail: what is playing, how far along, and a way to jump. */
.dx-pn-rail { display: grid; gap: 8px; }
.dx-pn-step { display: grid; gap: 7px; padding: 4px 2px 2px; border: 0; border-radius: 6px; background: transparent; font-family: inherit; text-align: left; cursor: pointer; color: ${$}; font-size: 12px; font-weight: 500; line-height: 1.2;
  transition: color 160ms cubic-bezier(0.23, 1, 0.32, 1); }
.dx-pn-step:hover { color: #c9cdd4; }
.dx-pn-step[aria-current] { color: ${_}; font-weight: 600; }
.dx-pn-track { position: relative; height: 3px; border-radius: 3px; background: rgba(255, 255, 255, 0.1); overflow: hidden; }
.dx-pn-fill { position: absolute; inset: 0; transform-origin: left center; transform: scaleX(0); }
.dx-pn-fill[data-state="done"] { transform: scaleX(1); }
.dx-pn-fill[data-state="now"] { animation: dxPnFill linear both; }
@keyframes dxPnFill { from { transform: scaleX(0); } to { transform: scaleX(1); } }

@media (prefers-reduced-motion: reduce) {
  .dx-pn-chip, .dx-pn-obs[data-on] .dx-pn-row[data-new] { animation-name: dxPnIn; }
  .dx-pn-cursor, .dx-pn-card, .dx-pn-obs, .dx-pn-btn { transition-property: opacity; }
  .dx-pn-card[data-gone], .dx-pn-obs, .dx-pn-btn[data-pressed] { transform: none; }
}
`;function Se(){const e=u.useRef(null),[s,n]=u.useState(0);return u.useLayoutEffect(()=>{const a=e.current;if(!a)return;const i=()=>n(d=>d===a.clientWidth?d:a.clientWidth);i();const r=new ResizeObserver(i);return r.observe(a),()=>r.disconnect()},[]),[e,s]}function ze(e,s){return e===s||!!e&&!!s&&e.beat===s.beat&&e.index===s.index&&e.scene===s.scene&&e.step===s.step&&e.resting===s.resting}function Ae({template:e,scale:s,on:n}){const a=pe(e.id);return a?t.jsx("iframe",{title:e.name,srcDoc:a,sandbox:"allow-scripts",scrolling:"no",tabIndex:-1,className:"dx-pn-scene",style:{width:B,height:je,transform:`scale(${s})`,opacity:n?1:0}}):null}const L=[{x:598,y:322},{x:521,y:216},{x:521,y:216},{x:521,y:216}];function Te({step:e,scale:s,sceneName:n,packName:a,newSceneName:i,paint:r,words:d}){const x=L[Math.min(e,L.length-1)],l=e>=3;return t.jsxs("div",{className:"dx-pn-demo",style:{transform:`scale(${s})`},children:[t.jsx("div",{className:"dx-pn-dim"}),t.jsxs("div",{className:"dx-pn-card","data-gone":l||void 0,children:[t.jsxs("div",{className:"dx-pn-card-head",children:[n,t.jsx("span",{className:"dx-pn-tag",style:r?{background:r.fill,color:r.ink}:void 0,children:a})]}),t.jsxs("div",{className:"dx-pn-btns",children:[t.jsx("span",{className:"dx-pn-btn","data-kind":"quiet",children:d.addToExisting}),t.jsxs("span",{className:"dx-pn-btn","data-kind":"primary","data-hot":e>=1||void 0,"data-pressed":e===2||void 0,children:[t.jsx(q,{size:15,strokeWidth:2.4}),d.createNewScene]})]})]}),t.jsxs("div",{className:"dx-pn-obs","data-on":l||void 0,children:[t.jsx("div",{className:"dx-pn-obs-head",children:d.obsScenes}),t.jsxs("div",{className:"dx-pn-row","data-new":!0,style:{background:r?`${r.tint} padding-box, linear-gradient(#1b1b22, #1b1b22) padding-box, ${r.fill} border-box`:"rgba(184,146,255,0.14)"},children:[t.jsx("span",{className:"dx-pn-check",style:{background:(r==null?void 0:r.fill)??M,color:(r==null?void 0:r.ink)??"#fff"},children:t.jsx(K,{size:13,strokeWidth:3})}),i,t.jsx("em",{children:d.justAdded})]}),d.otherScenes.map(f=>t.jsx("div",{className:"dx-pn-row",children:f},f))]}),t.jsx(fe,{className:"dx-pn-cursor",size:22,strokeWidth:2,fill:"#fff",style:{transform:`translate(${x.x}px, ${x.y}px)`,opacity:l?0:1}})]})}function Ee({scenes:e,parts:s,packName:n,newSceneName:a,paint:i,words:r}){const[d,x]=Se(),l=u.useMemo(()=>Ne(e.length,s.length),[e.length,s.length]),f=u.useRef(0),[o,m]=u.useState(()=>C(l,0)),[N,v]=u.useState(0);u.useEffect(()=>{f.current=performance.now();const p=()=>{const g=C(l,performance.now()-f.current);m(w=>ze(w,g)?w:g)};p();const c=window.setInterval(p,100);return()=>window.clearInterval(c)},[l]);const A=(o==null?void 0:o.index)??0;u.useEffect(()=>{v(p=>p+1)},[A]);const b=u.useCallback(p=>{const c=l[p];c&&(f.current=performance.now()-c.start,m(C(l,c.start)),v(g=>g+1))},[l]);if(!o)return null;const y=x/B,S=o.beat==="scenes",k=o.beat==="add",h=(i==null?void 0:i.fill)??M;return t.jsxs("div",{className:"dx-pn",style:{width:"100%",minWidth:0},children:[t.jsx("style",{children:ve}),t.jsxs("div",{ref:d,className:"dx-pn-stage","aria-hidden":"true",style:{background:i?`linear-gradient(#0b0b0d, #0b0b0d) padding-box, ${i.fill} border-box`:"#0b0b0d",width:"min(100%, calc((100vh - 300px) * 16 / 9))",justifySelf:"center"},children:[x>0&&(S||k)&&t.jsxs("div",{className:"dx-pn-layer",children:[e.map((p,c)=>(k||o.resting)&&c!==0?null:t.jsx(Ae,{template:p,scale:y,on:k?!0:c===o.scene},p.id)),S&&e[o.scene]&&t.jsxs("span",{className:"dx-pn-chip",children:[e[o.scene].name,t.jsxs("i",{children:[o.scene+1,"/",e.length]})]},e[o.scene].id),k&&e[0]&&t.jsx(Te,{step:o.step,scale:x/D,sceneName:e[0].name,packName:n,newSceneName:a,paint:i,words:r})]},"scenes"),x>0&&o.beat==="widgets"&&t.jsx("div",{className:"dx-pn-layer",children:t.jsx(ie,{parts:s,width:x,gameLabel:r.game,stagger:ye})},"widgets")]}),t.jsx("div",{className:"dx-pn-rail",style:{gridTemplateColumns:`repeat(${l.length}, minmax(0, 1fr))`},children:l.map((p,c)=>{const g=o.resting||c<o.index?"done":c===o.index?"now":"todo";return t.jsxs("button",{type:"button",className:"dx-focus dx-pn-step","aria-current":g==="now"?"step":void 0,onClick:()=>b(c),children:[t.jsx("span",{className:"dx-pn-track",children:t.jsx("span",{className:"dx-pn-fill","data-state":g,style:{background:h,animationDuration:`${p.length}ms`,animationIterationCount:l.length===1?"infinite":1}},g==="now"?N:g)}),r.beat[p.beat]]},p.beat)})})]})}const Pe=3500,_e=`
.dx-pn-cta { transition: filter 130ms cubic-bezier(0.23, 1, 0.32, 1), transform 100ms cubic-bezier(0.23, 1, 0.32, 1); }
.dx-pn-cta:hover { filter: brightness(1.08); }
.dx-pn-cta:active { transform: scale(0.97); }
.dx-pn-cta svg { transition: transform 160ms cubic-bezier(0.23, 1, 0.32, 1); }
.dx-pn-cta:hover svg { transform: translateX(2px); }
@media (prefers-reduced-motion: reduce) {
  .dx-pn-cta, .dx-pn-cta svg { transition: none; }
  .dx-pn-cta:active, .dx-pn-cta:hover svg { transform: none; }
}
`;function Me(){const{t:e}=V(),{getToken:s,userId:n}=J(),a=Q(),i=W(c=>c.onboardingGateSettled),r=W(c=>c.onboardingActive),[d,x]=u.useState(null),[l,f]=u.useState(!1),o=u.useRef(null),m=u.useRef(s);m.current=s;const N=u.useCallback(()=>m.current(),[]);u.useEffect(()=>{if(!n||!i||r||o.current===n||!be(localStorage,n,Date.now()))return;let c=!1;const g=window.setTimeout(()=>{o.current=n,(async()=>{var R;const w=await Z.templates(N);if(c||!w.ok)return;const T=ge(w.packs??[],G(localStorage,n),Date.now());if(!T){he(localStorage,n,Date.now());return}const j=de(w.templates,w.layouts??[],{pack:T.id,category:"any",query:""}),E=((R=j.layouts[0])==null?void 0:R.parts)??[];j.scenes.length===0&&E.length===0||(await xe(N,[...j.scenes.map(P=>P.id),...E.map(P=>P.template.id)]),c||x({pack:T,scenes:j.scenes,parts:E,widgetCount:j.widgets.length}))})().catch(()=>{})},Pe);return()=>{c=!0,window.clearTimeout(g)}},[n,i,r,N]);const{turn:v,done:A}=ee("pack-news",!!d&&!l,{rank:oe.house});if(!d)return null;const{pack:b,scenes:y,parts:S,widgetCount:k}=d,h=ce(b),p=c=>{n&&me(localStorage,n,b.id),A(),f(!0),c&&a("/designs",{state:{tab:`pack:${b.id}`}})};return t.jsx(te,{open:v,onClose:()=>p(!1),closeLabel:e("designs.packNews.close"),title:e("designs.packNews.title",{pack:b.name}),subtitle:b.blurb,size:"lg",width:780,icon:t.jsxs("span",{style:{...re,fontSize:11,fontWeight:700,padding:"2px 7px",...h?{background:h.fill,color:h.ink}:null},children:[t.jsx("style",{children:_e}),e("designs.packNews.new")]}),children:t.jsxs("div",{style:{display:"grid",gap:18},children:[t.jsx(Ee,{scenes:y,parts:S,packName:b.name,newSceneName:y[0]?le(y[0].name,b.name):b.name,paint:h,words:{beat:{scenes:e("designs.packNews.beat.scenes",{count:y.length}),widgets:e("designs.packNews.beat.widgets",{count:k}),add:e("designs.packNews.beat.add")},game:e("designs.layout.yourGame"),addToExisting:e("designs.addToExisting"),createNewScene:e("designs.createNewScene"),obsScenes:e("designs.packNews.obsScenes"),otherScenes:[e("designs.packNews.sceneA"),e("designs.packNews.sceneB")],justAdded:e("designs.packNews.justAdded")}}),t.jsxs("div",{style:{display:"grid",gridTemplateColumns:"1fr 1fr",gap:8},children:[t.jsx(ne,{kind:"quiet",onClick:()=>p(!1),children:e("designs.packNews.later")}),t.jsxs("button",{type:"button",className:"dx-focus dx-pn-cta",onClick:()=>p(!0),style:{...se,display:"inline-flex",alignItems:"center",justifyContent:"center",gap:7,...h?{background:h.fill,color:h.ink,fontWeight:700}:null},children:[e("designs.packNews.see"),t.jsx(ae,{size:15,strokeWidth:2.4,"aria-hidden":"true"})]})]})]})})}export{Me as default};
