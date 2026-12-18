/* DRM redesign color lab. Browser-local preview; original styles remain the default. */
(function(){
"use strict";
if(document.getElementById("drm-color-lab"))return;
const colors=[
 ["Mission Maroon","#862633"],["Black","#000000","#333333","#B3B3B3"],
 ["Pumpkin","#F68A32","#FEAF6C","#FFDCBE"],["Banana","#FFC845","#F8D378","#FCE9C1"],
 ["Bell Pepper","#648C1C","#92AC63","#CFDAB8"],["Water","#62B1BD","#94C5CC","#CCE1E4"],
 ["Blueberry","#202945","#535A6D","#A5A5B1"],["Apple","#D8292F","#ED7567","#FDC4BB"],
 ["Oatmeal","#D7D2CB","#E3DFDA","#F3F1EF"],["White (utility)","#FFFFFF"]
];
const hero='main section[class*="hero"],main [class*="hero"]:is(section,header),main > .hero,section.drm-home-new-hero';
const subscribe='.subscription-section,.subscribe,.ce-news,.vol-newsletter,.news,.gi-signup,.ip-subscribe,.drm-stay-connected,.wg-subscribe,.ch-subscribe,.ca-subscribe';
function splitSelectors(value){
 const parts=[];let depth=0,start=0;
 for(let i=0;i<value.length;i++){const c=value[i];if(c==="("||c==="[")depth++;else if(c===")"||c==="]")depth--;else if(c===","&&depth===0){parts.push(value.slice(start,i).trim());start=i+1}}
 parts.push(value.slice(start).trim());return parts;
}
const buttonSel=(kind,hover=false)=>'[data-drm-lab-button="'+kind+'"]'+(hover?':is(:hover,:focus-visible)':':not(:hover):not(:focus-visible)');
const blockSel=kind=>'[data-drm-lab-section="'+kind+'"]';
const cardSel=kind=>'[data-drm-lab-card="'+kind+'"]';
const textSel=sel=>sel+' :is(h1,h2,h3,h4,h5,p,li,small,.eyebrow,.kicker)';
const roles={
 "hero":["Hero background",hero,"background-color"],
 "hero-text":["Hero text",splitSelectors(hero).map(s=>s+" :is(h1,h2,h3,p,.eyebrow,.kicker)").join(","),"color"],
 "heading":["Content headings",'main :is(h1,h2,h3,h4):not([data-drm-lab-special])',"color"],
 "body":["Body text",'main :is(p,li):not([data-drm-lab-special])',"color"],
 "nav":["Navigation background",".drm-site-header,.drm-nav-shell,.drm-dropdown","background-color"],
 "nav-text":["Navigation text",".drm-site-header :is(.drm-nav-heading,.drm-nav-utilities a,.drm-dropdown a,.drm-nav-toggle,.drm-nav-search)","color"],
 "primary":["Primary button — fill",buttonSel("primary",false),"background-color"],
 "primary-text":["Primary button — text",buttonSel("primary",false),"color"],
 "primary-border":["Primary button — border",buttonSel("primary",false),"border-color"],
 "primary-hover":["Primary button — hover fill",buttonSel("primary",true),"background-color"],
 "primary-hover-text":["Primary button — hover text",buttonSel("primary",true),"color"],
 "primary-hover-border":["Primary button — hover border",buttonSel("primary",true),"border-color"],
 "secondary":["Secondary button — fill",buttonSel("secondary",false),"background-color"],
 "secondary-text":["Secondary button — text",buttonSel("secondary",false),"color"],
 "secondary-border":["Secondary button — border",buttonSel("secondary",false),"border-color"],
 "secondary-hover":["Secondary button — hover fill",buttonSel("secondary",true),"background-color"],
 "secondary-hover-text":["Secondary button — hover text",buttonSel("secondary",true),"color"],
 "secondary-hover-border":["Secondary button — hover border",buttonSel("secondary",true),"border-color"],
 "outline-light":["Outlined button on light — fill",buttonSel("outline-light",false),"background-color"],
 "outline-light-text":["Outlined button on light — text",buttonSel("outline-light",false),"color"],
 "outline-light-border":["Outlined button on light — border",buttonSel("outline-light",false),"border-color"],
 "outline-light-hover":["Outlined button on light — hover fill",buttonSel("outline-light",true),"background-color"],
 "outline-light-hover-text":["Outlined button on light — hover text",buttonSel("outline-light",true),"color"],
 "outline-light-hover-border":["Outlined button on light — hover border",buttonSel("outline-light",true),"border-color"],
 "outline-dark":["Outlined button on dark — fill",buttonSel("outline-dark",false),"background-color"],
 "outline-dark-text":["Outlined button on dark — text",buttonSel("outline-dark",false),"color"],
 "outline-dark-border":["Outlined button on dark — border",buttonSel("outline-dark",false),"border-color"],
 "outline-dark-hover":["Outlined button on dark — hover fill",buttonSel("outline-dark",true),"background-color"],
 "outline-dark-hover-text":["Outlined button on dark — hover text",buttonSel("outline-dark",true),"color"],
 "outline-dark-hover-border":["Outlined button on dark — hover border",buttonSel("outline-dark",true),"border-color"],
 "donate":["Header Donate button",".drm-nav-donate","background-color"],
 "donate-text":["Header Donate text",".drm-nav-donate","color"],
 "section":["Light section backgrounds",'[data-drm-lab-section="light"]',"background-color"],
 "section-dark":["Dark section backgrounds",blockSel("dark"),"background-color"],
 "section-light-text":["Light section text",textSel(blockSel("light")),"color"],
 "section-dark-text":["Dark section text",textSel(blockSel("dark")),"color"],
 "card":["Light content card — fill",cardSel("light"),"background-color"],
 "card-text":["Light content card — text",textSel(cardSel("light")),"color"],
 "card-border":["Light content card — border",cardSel("light"),"border-color"],
 "card-dark":["Dark content card — fill",cardSel("dark"),"background-color"],
 "card-dark-text":["Dark content card — text",textSel(cardSel("dark")),"color"],
 "card-dark-border":["Dark content card — border",cardSel("dark"),"border-color"],
 "card-accent-border":["Colored card top border",'[data-drm-lab-accent-card]',"border-top-color"],
 "donate-border":["Header Donate border",".drm-nav-donate","border-color"],
 "subscribe":["Stay Connected background",subscribe,"background-color"],
 "subscribe-text":["Stay Connected text",splitSelectors(subscribe).map(s=>s+" :is(h1,h2,h3,h4,p,label,.eyebrow,.kicker)").join(","),"color"]
};
const valid=v=>typeof v==="string"&&/^#[0-9a-f]{6}$/i.test(v);
const normalize=v=>v.toUpperCase();
const key="drm-rebrand-01-color-lab-v1";
let state={palette:{},roles:{}};
try{
 const s=JSON.parse(localStorage.getItem(key)||"{}");
 for(const [k,v] of Object.entries(s.palette||{}))if(valid(k)&&valid(v))state.palette[normalize(k)]=normalize(v);
 for(const [k,v] of Object.entries(s.roles||{}))if(Object.hasOwn(roles,k)&&valid(v))state.roles[k]=normalize(v);
}catch(e){}
const styleKey=key+"-named-styles";
const empty=()=>({palette:{},roles:{}});
const clone=v=>JSON.parse(JSON.stringify(v));
function clean(v){
 const next=empty();
 for(const [k,c] of Object.entries(v?.palette||{}))if(valid(k)&&valid(c))next.palette[normalize(k)]=normalize(c);
 for(const [k,c] of Object.entries(v?.roles||{}))if(Object.hasOwn(roles,k)&&valid(c))next.roles[k]=normalize(c);
 return next;
}
let styles=[],active="draft",draft=clone(state),storageOK=true;
function loadStyles(){
 try{
  const stored=JSON.parse(localStorage.getItem(styleKey)||"null");
  if(!stored)return;
  styles=Array.isArray(stored.styles)?stored.styles.filter(x=>typeof x?.name==="string"&&x.name.trim()).map(x=>({name:x.name.slice(0,80),state:clean(x.state)})):[];
  draft=clean(stored.draft||state);
  active=stored.active==="original"||stored.active==="draft"||styles.some(x=>"style:"+x.name===stored.active)?stored.active:"draft";
 }catch(e){}
}
loadStyles();
if(active==="original")state=empty();
else if(active!=="draft")state=clone(styles.find(x=>"style:"+x.name===active).state);
function persist(){
 try{localStorage.setItem(key,JSON.stringify(state));localStorage.setItem(styleKey,JSON.stringify({active,styles,draft}));storageOK=true}catch(e){storageOK=false}
}
function save(){
 if(active==="original")active="draft";
 if(active==="draft")draft=clone(state);
 else {const selected=styles.find(x=>"style:"+x.name===active);if(selected)selected.state=clone(state)}
 persist();
}
const host=document.createElement("div");
host.id="drm-color-lab";
host.style.cssText="all:initial;position:fixed;right:0;top:50%;transform:translateY(-50%);z-index:2147483000;display:block;";
const shadow=host.attachShadow({mode:"open"});
shadow.innerHTML='<style>'+
 ':host{font:14px/1.4 Arial,sans-serif;color:#202945}*{box-sizing:border-box}button,input,select,textarea{font:inherit}button{cursor:pointer}button:focus-visible,input:focus-visible,select:focus-visible,textarea:focus-visible{outline:2px solid #62b1bd;outline-offset:2px}[hidden]{display:none!important}'+
 '.tab{writing-mode:vertical-rl;transform:rotate(180deg);background:#202945;color:white;border:1px solid #202945;border-radius:0 8px 8px 0;padding:14px 9px;box-shadow:0 3px 14px #0003;font-weight:bold;letter-spacing:.06em;font-size:12px}'+
 '.panel{width:min(330px,calc(100vw - 16px));max-height:calc(100dvh - 24px);overflow:auto;overscroll-behavior:contain;background:#fff;color:#202945;border:1px solid #ddd;border-right:0;border-radius:12px 0 0 12px;box-shadow:0 6px 28px #0004;padding:16px;scrollbar-width:thin}'+
 '.head{display:flex;align-items:center;justify-content:space-between;gap:8px}.title{font-size:18px;font-weight:750}.close{background:transparent;border:0;color:#202945;font-size:24px;line-height:1;padding:4px 8px}.muted{font-size:12px;color:#535a6d;margin:4px 0 10px}.label{font-size:11px;font-weight:bold;letter-spacing:.06em;text-transform:uppercase;display:block;margin:12px 0 5px}.field{width:100%;border:1px solid #b3b3b3;border-radius:5px;padding:8px;background:#fff;color:#202945}.pair{display:flex;gap:7px;align-items:center}.pair input[type=color]{width:43px;height:36px;padding:2px;border:1px solid #b3b3b3;border-radius:5px;background:white}.pair input[type=text]{flex:1;min-width:0;font-family:monospace}.palette{display:grid;grid-template-columns:90px repeat(3,minmax(0,1fr));align-items:center;gap:6px;font-size:11px}.swatch{height:29px;width:100%;border:1px solid #0003;border-radius:4px;position:relative}.swatch[aria-pressed=true]{outline:2px solid #202945;outline-offset:2px}.swatch[aria-pressed=true]:after{content:"✓";color:white;text-shadow:0 1px 3px black,0 0 3px black;position:absolute;inset:5px 0;text-align:center;font-weight:bold}.actions{display:flex;gap:6px;margin-top:13px}.actions button,.export{flex:1;border:1px solid #b3b3b3;background:white;border-radius:5px;padding:8px 5px;font-size:12px;color:#202945}.export{width:100%;background:#202945;color:#fff;margin-top:8px}.status{font-size:11px;color:#535a6d;margin:9px 0 0}.output{width:100%;min-height:110px;resize:vertical;margin-top:8px;font:11px monospace;color:#202945;background:#fff;border:1px solid #b3b3b3}.foot{border-top:1px solid #ddd;margin-top:10px;padding-top:8px;font-size:11px;color:#535a6d}'+
 '</style><button class="tab" type="button" aria-expanded="false" aria-controls="color-panel">COLOR CUSTOMIZER</button>'+
 '<section class="panel" id="color-panel" aria-label="DRM color customizer" hidden><div class="head"><div class="title">Color Customizer</div><button class="close" type="button" aria-label="Close color customizer">×</button></div>'+
 '<p class="muted">Try a new color scheme across the demo site. Your changes stay in this browser.</p>'+
 '<label class="label" for="style-list">Compare color styles</label><select class="field" id="style-list"></select><label class="label" for="style-name">Style name</label><input class="field" type="text" id="style-name" maxlength="80" placeholder="e.g. Maroon and Banana"><div class="actions" style="margin-top:6px"><button type="button" id="save-style">Save as style</button><button type="button" id="delete-style">Delete style</button></div><p class="muted">Changes to a named style save automatically. Choose Original to compare against the current website.</p>'+
 '<label class="label" for="mode">Customize</label><select class="field" id="mode"><option value="roles">Website element</option><option value="palette">Replace a color sitewide</option></select>'+
 '<label class="label" for="target">Website element</label><select class="field" id="target"></select>'+
 '<label class="label" for="hex">Selected color</label><div class="pair"><input type="color" id="picker" aria-label="Custom color picker"><input class="field" type="text" id="hex" maxlength="7" placeholder="#202945" aria-label="Hex color"></div><p class="muted" id="current"></p>'+
 '<div class="label">DRM brand palette</div><div class="palette" id="palette"></div>'+
 '<div class="actions"><button type="button" id="resetOne">Reset selection</button><button type="button" id="resetAll">Reset all</button></div><div class="actions"><button type="button" id="export">Copy CSS</button><button type="button" id="download-css">Download CSS</button></div><button type="button" class="export" id="import-style">Import Style (.css)</button><input type="file" id="import-file" accept=".css,text/css" hidden><p class="muted" id="import-status" role="status" aria-live="polite" hidden></p><textarea class="output" id="output" aria-label="Exported CSS" readonly hidden></textarea>'+
 '<p class="status" id="status" role="status" aria-live="polite"></p><div class="foot">Element settings override global color replacements. Images, logos, the image-based footer and external embeds cannot be recolored. Hero Background also recolors the photo gradients. Selecting a border color also makes borderless Primary and Secondary buttons display a border.</div></section>';
document.body.appendChild(host);
const q=s=>shadow.querySelector(s),mode=q("#mode"),target=q("#target"),hex=q("#hex"),picker=q("#picker"),panel=q(".panel"),tab=q(".tab");
const palette=q("#palette");
function addLabel(value){const e=document.createElement("span");e.textContent=value;palette.append(e)}
function addSwatch(value,name){const b=document.createElement("button");b.type="button";b.className="swatch";b.style.background=value;b.dataset.color=value;b.title=name+" "+value;b.setAttribute("aria-label",b.title);b.setAttribute("aria-pressed","false");b.addEventListener("click",()=>choose(value));palette.append(b)}
addLabel("");["100%","70%","30%"].forEach(addLabel);
colors.forEach(([name,...vals])=>{addLabel(name);for(let i=0;i<3;i++)vals[i]?addSwatch(vals[i],name):addLabel("")});
const roleSheet=document.createElement("style");roleSheet.id="drm-color-lab-role-overrides";document.head.appendChild(roleSheet);
const recorded=new WeakMap();
function parseColor(token){
 if(token[0]==="#"){
  let h=token.slice(1);if(h.length===3||h.length===4)h=[...h].map(c=>c+c).join("");
  if(h.length!==6&&h.length!==8)return null;
  return [("#"+h.slice(0,6)).toUpperCase(),h.length===8?h.slice(6):""];
 }
 let m=token.match(/^rgba?\(\s*(\d+(?:\.\d+)?)\s*[, ]\s*(\d+(?:\.\d+)?)\s*[, ]\s*(\d+(?:\.\d+)?)(?:\s*[,/]\s*([\d.]+%?))?\s*\)$/i);
 if(!m||m.slice(1,4).some(x=>Number(x)>255))return null;
 return ["#"+m.slice(1,4).map(x=>Math.round(Number(x)).toString(16).padStart(2,"0")).join("").toUpperCase(),"",m[4]];
}
function substitute(value){
 return value.replace(/url\((?:"[^"]*"|'[^']*'|[^)])*\)|"[^"]*"|'[^']*'|#[0-9a-f]{3,8}(?![0-9a-f\w-])|rgba?\([^()]*\)/gi,token=>{
  const p=parseColor(token);if(!p||!state.palette[p[0]]||state.palette[p[0]]===p[0])return token;
  const out=state.palette[p[0]];if(p[1])return out+p[1];
  if(p[2]!==undefined){const r=[1,3,5].map(i=>parseInt(out.slice(i,i+2),16));return "rgba("+r.join(", ")+", "+p[2]+")"}
  return out;
 });
}
function processStyle(style){
 if(!style)return;
 let originals=recorded.get(style);
 if(!originals){if(!Object.keys(state.palette).length)return;originals=new Map();recorded.set(style,originals)}
 const props=new Set([...Array.from(style),...originals.keys()]);
 for(const prop of props){
  const current=style.getPropertyValue(prop),priority=style.getPropertyPriority(prop);
  let rec=originals.get(prop);
  if(rec&&(current!==rec.last||priority!==rec.priority)){originals.delete(prop);rec=null}
  const original=rec?rec.original:current;
  if(!original)continue;
  const next=substitute(original);
  if(next!==current){try{style.setProperty(prop,next,priority)}catch(e){continue}}
  if(next!==original)originals.set(prop,{original,last:style.getPropertyValue(prop),priority});
  else if(rec)originals.delete(prop);
 }
}
function scanRules(rules){for(const rule of Array.from(rules||[])){if(rule.style)processStyle(rule.style);try{if(rule.cssRules)scanRules(rule.cssRules)}catch(e){}}}
let hasMapped=false;
function applyPalette(){
 if(!hasMapped&&!Object.keys(state.palette).length)return;
 for(const sheet of Array.from(document.styleSheets)){
  if(sheet.ownerNode===roleSheet||sheet.ownerNode?.id==="drm-color-lab-role-overrides")continue;
  try{scanRules(sheet.cssRules)}catch(e){}
 }
 document.querySelectorAll("[style]").forEach(el=>{if(el!==host)processStyle(el.style)});
 hasMapped=Object.keys(state.palette).length>0;
}
function isDark(parsed){
 if(!parsed)return false;
 const c=[1,3,5].map(i=>parseInt(parsed[0].slice(i,i+2),16));
 return (c[0]*299+c[1]*587+c[2]*114)/1000<145;
}
function solid(parsed){return !!parsed&&parsed[1]!=="00"&&parsed[2]!=="0"}
function visibleColor(el){
 for(let n=el;n;n=n.parentElement){
  const bg=parseColor(getComputedStyle(n).backgroundColor);
  if(solid(bg))return bg;
 }
 return null;
}
function mark(){
 document.querySelectorAll(hero+","+subscribe).forEach(el=>el.querySelectorAll("h1,h2,h3,h4,p,li").forEach(t=>t.setAttribute("data-drm-lab-special","")));
 document.querySelectorAll('main a[class],main button,main input[type=submit],main input[type=button],section button[type=submit],section a[class],.drm-support-cta').forEach(el=>{
  if(el.hasAttribute("data-drm-lab-button")||el.matches(".drm-nav-donate"))return;
  const cls=String(el.className||"");
  if(!/(?:btn|button|cta|primary-link|subscribe-submit|submit)/i.test(cls)&&!el.matches("button[type=submit],input[type=submit]"))return;
  const cs=getComputedStyle(el),bg=parseColor(cs.backgroundColor),border=parseColor(cs.borderTopColor);
  if(parseFloat(cs.borderTopWidth)===0||cs.borderTopStyle==="none")el.setAttribute("data-drm-lab-borderless","");
  const outline=/outline|ghost/i.test(cls)||((!solid(bg)||(bg[2]!==undefined&&Number(bg[2])<.15))&&parseFloat(cs.borderTopWidth)>0&&border);
  if(outline){el.setAttribute("data-drm-lab-button",isDark(visibleColor(el.parentElement))||el.closest(hero)?"outline-dark":"outline-light");return}
  if(!solid(bg))return;
  const secondary=/secondary|btn-blue|(?:^|\s)blue(?:\s|$)|water|teal/i.test(cls)||["#62B1BD","#94C5CC","#CCE1E4"].includes(bg[0]);
  el.setAttribute("data-drm-lab-button",secondary?"secondary":"primary");
 });
 document.querySelectorAll("main > section,main > div > section").forEach(el=>{
  if(el.matches(hero+","+subscribe)||el.hasAttribute("data-drm-lab-section"))return;
  const cs=getComputedStyle(el),bg=parseColor(cs.backgroundColor);
  if(solid(bg)&&cs.backgroundImage==="none")el.setAttribute("data-drm-lab-section",isDark(bg)?"dark":"light");
 });
 document.querySelectorAll('main [class*="card"],main [class*="tile"]').forEach(el=>{
  if(el.hasAttribute("data-drm-lab-card")||!Array.from(el.classList).some(c=>/(?:^|[-_])(?:card|tile)$/.test(c)))return;
  const cs=getComputedStyle(el),bg=parseColor(cs.backgroundColor);
  if(solid(bg)&&cs.backgroundImage==="none")el.setAttribute("data-drm-lab-card",isDark(bg)?"dark":"light");
  if(parseFloat(cs.borderTopWidth)>=3&&cs.borderTopStyle!=="none")el.setAttribute("data-drm-lab-accent-card","");
 });
}
function roleCSS(){
 let out=[];
 for(const [k,value] of Object.entries(state.roles)){
  const [,selector,prop]=roles[k];
  out.push(splitSelectors(selector).map(s=>"html body :is(#drm-lab-unused,"+s+"):is(#drm-lab-unused,*)").join(",\n")+" { "+prop+": "+value+" !important; }");
  if(/^(primary|secondary|outline-light|outline-dark)-border$/.test(k)||k==="donate-border"){
   const sel=k==="donate-border"?".drm-nav-donate":'[data-drm-lab-button="'+k.slice(0,-7)+'"]';
   out.push("html body :is(#drm-lab-unused,"+sel+'[data-drm-lab-borderless]):is(#drm-lab-unused,*) { border-style:solid !important; border-width:2px !important; }');
  }
  if(k==="subscribe")out.push(splitSelectors(subscribe).map(s=>"html body "+s+"::before").join(",\n")+" { background-color: "+value+" !important; }");
  if(k==="section"||k==="section-dark")out.push('html body '+blockSel(k==="section"?"light":"dark")+' { --drm-shape-color: '+value+' !important; }');
 }
 return out.join("\n");
}
let paintIndex=0;
function paintSelector(el){
 if(!el.hasAttribute("data-drm-lab-paint"))el.setAttribute("data-drm-lab-paint",String(++paintIndex));
 return 'html body :is(#drm-lab-unused,[data-drm-lab-paint="'+el.getAttribute("data-drm-lab-paint")+'"]):is(#drm-lab-unused,*)';
}
function recolorGradient(value,color){
 const rgb=[1,3,5].map(i=>parseInt(color.slice(i,i+2),16)).join(", ");
 return value.replace(/url\((?:"[^"]*"|'[^']*'|[^)])*\)|"[^"]*"|'[^']*'|#[0-9a-f]{3,8}(?![0-9a-f\w-])|rgba?\([^()]*\)/gi,token=>{
  const p=parseColor(token);if(!p)return token;
  if(p[1])return color+p[1];
  if(p[2]!==undefined)return "rgba("+rgb+", "+p[2]+")";
  return color;
 });
}
function heroPaintCSS(){
 const value=state.roles.hero;if(!value)return "";
 let out=[],seen=new Set();
 for(const root of document.querySelectorAll(hero)){
  const nodes=[root,...root.querySelectorAll('[class*="hero"],[class*="photo"],[class*="visual"],[class*="image"],[class*="media"]')];
  for(const el of nodes){
   if(seen.has(el)||el.matches("img,picture,svg,a,button"))continue;seen.add(el);
   for(const pseudo of ["","::before","::after"]){
    const cs=getComputedStyle(el,pseudo||null);
    if(pseudo&&(cs.content==="none"||cs.content==="normal"))continue;
    if(!/gradient\(/i.test(cs.backgroundImage))continue;
    const next=recolorGradient(cs.backgroundImage,value);
    if(next!==cs.backgroundImage)out.push(paintSelector(el)+pseudo+" { background-image: "+next+" !important; }");
   }
  }
 }
 return out.join("\n");
}
function getDividerSources(){
 const pairs=[];
 const sections=[...document.querySelectorAll("main section")].filter(el=>!el.parentElement.closest("section")&&el.getClientRects().length>0);
 for(let i=0;i<sections.length;i++){
  const el=sections[i];
  if(el.matches(hero+","+subscribe+",.drm-shaped-section"))continue;
  for(const pseudo of ["::before","::after"]){
   const cs=getComputedStyle(el,pseudo);
   if(cs.content==="none"||cs.content==="normal"||cs.position!=="absolute"||cs.clipPath==="none"||cs.backgroundImage!=="none")continue;
   const p=parseColor(cs.backgroundColor);if(!solid(p))continue;
   const candidates=[el,sections[i-1],sections[i+1]].filter(Boolean);
   const source=candidates.find(x=>{const c=parseColor(getComputedStyle(x).backgroundColor);return solid(c)&&c[0]===p[0]});
   if(source)pairs.push({el,pseudo,source});
  }
 }
 return pairs;
}
function dividerCSS(pairs){
 const out=[];
 if(!Object.keys(state.roles).length&&!Object.keys(state.palette).length)return "";
 for(const el of document.querySelectorAll(".drm-shaped-section,"+subscribe)){
  const bg=getComputedStyle(el).backgroundColor;
  if(!solid(parseColor(bg)))continue;
  out.push(paintSelector(el)+" { --drm-shape-color: "+bg+" !important; --drm-subscribe-divider: "+bg+" !important; }");
  out.push(paintSelector(el)+"::before { background-color: "+bg+" !important; border: 0 !important; }");
 }
 for(const {el,pseudo,source} of pairs){
  const bg=getComputedStyle(source).backgroundColor;
  if(solid(parseColor(bg)))out.push(paintSelector(el)+pseudo+" { background-color:"+bg+" !important; border:0 !important; }");
 }
 for(const el of document.querySelectorAll("main .drm-jagged-divider")){
  const section=el.closest("section");if(!section)continue;
  const bg=getComputedStyle(section).backgroundColor;
  if(solid(parseColor(bg)))out.push(paintSelector(el)+" { color:"+bg+" !important; }");
 }
 return out.join("\n");
}
function apply(){
 if(roleSheet.textContent)roleSheet.textContent="";
 mark();applyPalette();
 const pairs=getDividerSources();
 const paint=heroPaintCSS(),base=roleCSS();
 roleSheet.textContent=base+"\n"+paint;
 const dividers=dividerCSS(pairs);
 if(dividers)roleSheet.textContent+="\n"+dividers;
}
function defaultsForRole(k){
 const [,selector,prop]=roles[k],el=Array.from(document.querySelectorAll(selector)).find(e=>e.getClientRects().length>0);
 if(!el)return "";
 const parsed=parseColor(getComputedStyle(el).getPropertyValue(prop));return parsed&&parsed[2]!=="0"?parsed[0]:"";
}
const styleList=q("#style-list"),styleName=q("#style-name");
function styleLabel(){return active==="original"?"Original website":active==="draft"?"Working draft":active.slice(6)}
function refreshStyles(){
 const options=[["original","Original website"],["draft","Working draft"],...styles.map(x=>["style:"+x.name,x.name])];
 styleList.replaceChildren();
 for(const [value,label] of options){const opt=document.createElement("option");opt.value=value;opt.textContent=label;styleList.append(opt)}
 styleList.value=active;q("#delete-style").disabled=!active.startsWith("style:");
}
function switchStyle(value){
 if(active==="draft")draft=clone(state);
 active=value;
 state=value==="original"?empty():value==="draft"?clone(draft):clone(styles.find(x=>"style:"+x.name===value)?.state||empty());
 styleName.value=active.startsWith("style:")?active.slice(6):"";
 persist();apply();refreshStyles();sync();
}
styleList.addEventListener("change",()=>switchStyle(styleList.value));
q("#save-style").addEventListener("click",()=>{
 const name=styleName.value.trim();
 if(!name){q("#status").textContent="Enter a style name first.";styleName.focus();return}
 const existing=styles.find(x=>x.name.toLowerCase()===name.toLowerCase());
 if(existing&&"style:"+existing.name!==active&&!window.confirm("Replace saved style '"+existing.name+"'?"))return;
 if(active==="draft")draft=clone(state);
 if(existing){existing.state=clone(state);active="style:"+existing.name}
 else{styles.push({name,state:clone(state)});active="style:"+name}
 persist();refreshStyles();sync();q("#status").textContent="Saved "+styleLabel()+".";
});
q("#delete-style").addEventListener("click",()=>{
 if(!active.startsWith("style:")||!window.confirm("Delete '"+styleLabel()+"'?"))return;
 styles=styles.filter(x=>"style:"+x.name!==active);switchStyle("draft");
});
/* Read only the validated style metadata. Never attach imported CSS to the document. */
function parseStyleExport(contents){
 const match=contents.match(/\/\*\s*DRM STYLE EXPORT[^\r\n]*\r?\nDRM_STYLE_METADATA_BEGIN\r?\n([\s\S]*?)\r?\nDRM_STYLE_METADATA_END(?=\r?\n)/);
 if(!match||match[1].includes("*/"))throw Error("This is not a DRM color style export. Use Download CSS in the customizer.");
 let data;
 try{data=JSON.parse(match[1])}catch(e){throw Error("The style metadata is damaged or incomplete.")}
 if(!data||data.format!=="DRM color customizer"||data.version!==2)throw Error("This style export format is not supported.");
 const name=typeof data.name==="string"?data.name.replace(/[\u0000-\u001F\u007F]/g,"").trim().slice(0,80):"";
 if(!name)throw Error("The exported style is missing its name.");
 const plain=v=>v!==null&&typeof v==="object"&&!Array.isArray(v);
 if(!plain(data.palette)||!plain(data.roles))throw Error("The exported color settings are incomplete.");
 const state={palette:{},roles:{}};
 const ignored=[];
 for(const [k,v] of Object.entries(data.palette)){
  if(!valid(k)||!valid(v))throw Error("The export contains an invalid palette color.");
  state.palette[normalize(k)]=normalize(v);
 }
 for(const [k,v] of Object.entries(data.roles)){
  if(!valid(v))throw Error("The export contains an invalid element color.");
  if(!Object.hasOwn(roles,k)){ignored.push(k);continue}
  state.roles[k]=normalize(v);
 }
 return {name,state,ignored};
}
function uniqueImportedName(name,existing){
 const used=new Set(existing.map(x=>x.name.toLowerCase()));
 const reserved=new Set(["original website","working draft"]);
 const available=n=>!used.has(n.toLowerCase())&&!reserved.has(n.toLowerCase());
 if(available(name))return name;
 let i=1;
 while(true){
  const suffix=i===1?" (imported)":" (imported "+i+")";
  const candidate=name.slice(0,80-suffix.length)+suffix;
  if(available(candidate))return candidate;
  i++;
 }
}
const importFile=q("#import-file"),importStatus=q("#import-status"),importButton=q("#import-style");
function reportImport(message){importStatus.hidden=false;importStatus.textContent=message}
importButton.addEventListener("click",()=>{importFile.value="";importFile.click()});
importFile.addEventListener("change",async()=>{
 const file=importFile.files?.[0];if(!file)return;
 importButton.disabled=true;
 try{
  if(!/\.css$/i.test(file.name))throw Error("Choose a DRM .css style export.");
  if(file.size>1024*1024)throw Error("This file is too large. Choose a DRM color style export under 1 MB.");
  const imported=parseStyleExport(await file.text());
  const name=uniqueImportedName(imported.name,styles);
  styles.push({name,state:imported.state});
  switchStyle("style:"+name);
  reportImport('Imported "'+name+'". '+(storageOK?"Saved in this browser.":"Preview applied; browser storage is unavailable.")+(imported.ignored.length?" "+imported.ignored.length+" unrecognized setting(s) were skipped.":""));
 }catch(err){reportImport("Import failed: "+(err?.message||"Unable to read this file."))}
 finally{importButton.disabled=false;importFile.value=""}
});
function selected(){return mode.value==="roles"?state.roles[target.value]:state.palette[target.value]}
function sync(){
 const custom=selected(),original=mode.value==="roles"?defaultsForRole(target.value):target.value,c=custom||original||"#202945";
 picker.value=c;hex.value=c;
 q("#current").textContent=custom?"Customized for this browser.":mode.value==="roles"?(original?"Current page color; default varies by page.":"No matching visible element on this page; settings still apply on other pages."):"Original color; no replacement selected.";
 palette.querySelectorAll("[data-color]").forEach(b=>b.setAttribute("aria-pressed",String(b.dataset.color===c)));
 const n=Object.keys(state.palette).length+Object.keys(state.roles).length;
 refreshStyles();q("#status").textContent=styleLabel()+" · "+n+" active customization"+(n===1?"":"s")+". "+(storageOK?"Saved in this browser.":"Browser storage unavailable; changes may not persist.");
 if(!q("#output").hidden)q("#output").value=exportCSS();
}
function rebuild(){
 target.replaceChildren();const opts=mode.value==="roles"?Object.entries(roles).map(([k,v])=>[k,v[0]]):colors.flatMap(([n,...v])=>v.map((h,i)=>[h,n+" "+(i===0?"100%":i===1?"70%":"30%")+" · "+h]));
 opts.forEach(([value,label])=>{let opt=document.createElement("option");opt.value=value;opt.textContent=label;target.append(opt)});
 q('label[for="target"]').textContent=mode.value==="roles"?"Website element":"Original color to replace";sync();
}
function choose(value){
 if(!valid(value))return;value=normalize(value);
 if(mode.value==="roles")state.roles[target.value]=value;
 else if(value===target.value)delete state.palette[target.value];
 else state.palette[target.value]=value;
 save();apply();sync();
}
function exportCSS(){
 const metadata={format:"DRM color customizer",version:2,name:styleLabel(),palette:state.palette,roles:state.roles};
 const safeJSON=JSON.stringify(metadata,null,2).replace(/\*\//g,"*\\/");
 const vars=Object.entries(state.roles).map(([k,v])=>"  --drm-style-"+k+": "+v+";");
 const mappings=Object.entries(state.palette).map(([from,to])=>"  --drm-replace-"+from.slice(1).toLowerCase()+": "+to+"; /* original "+from+" */");
 return "/* DRM STYLE EXPORT — upload this complete CSS file for implementation.\n"+
 "DRM_STYLE_METADATA_BEGIN\n"+safeJSON+"\nDRM_STYLE_METADATA_END\n"+
 "Palette replacements and element overrides below describe the complete selected style.\n"+
 "The demo customizer supplies semantic selector attributes and page-specific hero/divider rules.\n"+
 "When integrating into main CSS, translate these assignments to the shared brand/component variables.\n*/\n"+
 ":root {\n"+[...vars,...mappings].join("\n")+"\n}\n\n"+
 "/* Element override rules */\n"+roleCSS()+"\n";
}
q("#download-css").addEventListener("click",()=>{
 const blob=new Blob([exportCSS()],{type:"text/css;charset=utf-8"});
 const url=URL.createObjectURL(blob),a=document.createElement("a");
 a.href=url;a.download="drm-style-"+(styleLabel().toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"")||"custom")+".css";
 document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1000);
 q("#status").textContent="CSS export prepared.";
});
mode.addEventListener("change",rebuild);target.addEventListener("change",sync);
picker.addEventListener("input",()=>choose(picker.value));
hex.addEventListener("change",()=>{let v=hex.value.trim();if(/^[0-9a-f]{6}$/i.test(v))v="#"+v;if(valid(v))choose(v);else sync()});
hex.addEventListener("keydown",e=>{if(e.key==="Enter"){e.preventDefault();hex.blur()}});
q("#resetOne").addEventListener("click",()=>{delete state[mode.value][target.value];save();apply();sync()});
q("#resetAll").addEventListener("click",()=>{state={palette:{},roles:{}};save();apply();sync()});
q("#export").addEventListener("click",async()=>{const out=q("#output");out.hidden=false;out.value=exportCSS();out.focus();out.select();try{await navigator.clipboard.writeText(out.value);q("#status").textContent="CSS copied to clipboard."}catch(e){q("#status").textContent="Select and copy the exported CSS below."}});
function open(v){panel.hidden=!v;tab.hidden=v;tab.setAttribute("aria-expanded",String(v));if(v)q(".close").focus();else tab.focus()}
tab.addEventListener("click",()=>open(true));q(".close").addEventListener("click",()=>open(false));
shadow.addEventListener("keydown",e=>{if(e.key==="Escape"&&!panel.hidden)open(false)});
let pending=false;
function schedule(){if(pending)return;pending=true;requestAnimationFrame(()=>{pending=false;apply();if(!panel.hidden&&document.activeElement!==host)sync()})}
const observer=new MutationObserver(records=>{if(records.some(r=>r.target!==roleSheet&&r.target!==host&&!host.contains(r.target)))schedule()});
observer.observe(document.head,{childList:true,subtree:true});
observer.observe(document.body,{childList:true,subtree:true});
document.addEventListener("load",e=>{if(e.target?.tagName==="LINK"&&e.target.rel==="stylesheet")schedule()},true);
window.addEventListener("load",schedule,{once:true});
window.addEventListener("resize",schedule);
window.addEventListener("storage",e=>{
 if(e.key!==styleKey)return;
 loadStyles();
 state=active==="original"?empty():active==="draft"?clone(draft):clone(styles.find(x=>"style:"+x.name===active)?.state||empty());
 apply();sync();
});
apply();rebuild();styleName.value=active.startsWith("style:")?active.slice(6):"";
if(["true","1"].includes(new URLSearchParams(location.search).get("color-editor")))open(true);
})();