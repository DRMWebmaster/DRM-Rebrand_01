/* Maintenance helper: converts CSS colors to shared palette tokens without editing URL fragments or CSS selectors. Not loaded by the website. */
function normalizeColors(source,path){
 const known={"202945":"blueberry","535a6d":"blueberry-medium","a5a5b1":"blueberry-light","862633":"red","62b1bd":"water","94c5cc":"water-medium","cce1e4":"water-light","ffc845":"banana","f8d378":"banana-medium","fce9c1":"banana-light","d7d2cb":"oatmeal","e3dfda":"oatmeal-medium","f3f1ef":"oatmeal-light","f68a32":"pumpkin","feaf6c":"pumpkin-medium","ffdcbe":"pumpkin-light","648c1c":"bell-pepper","92ac63":"bell-pepper-medium","cfdab8":"bell-pepper-light","d8292f":"apple","ed7567":"apple-medium","fdc4bb":"apple-light","ffffff":"white","000000":"black","666666":"placeholder"};
 const colors={},stats={hex:0,rgb:0,named:0,svg:0};
 const base=h=>{const name="--drm-palette-"+(known[h]||"c-"+h);colors[name]="#"+h;return `var(${name})`};
 const alpha=(v,a)=>a===1?v:a===0?"transparent":`color-mix(in srgb, ${v} ${+(a*100).toFixed(8)}%, transparent)`;
 const hex=h=>{let v=h.slice(1).toLowerCase();if(v.length===3||v.length===4)v=[...v].map(c=>c+c).join("");const a=v.length===8?parseInt(v.slice(6),16)/255:1;return alpha(base(v.slice(0,6)),a)};
 const rgb=(m,r,g,b,a)=>{const vals=[r,g,b].map(Number);if(vals.some(v=>!Number.isInteger(v)||v<0||v>255))return m;const opacity=a===undefined?1:a.endsWith("%")?parseFloat(a)/100:Number(a);if(!Number.isFinite(opacity)||opacity<0||opacity>1)return m;stats.rgb++;return alpha(base(vals.map(v=>v.toString(16).padStart(2,"0")).join("")),opacity)};
 const value=(s,prop)=>{s=s.replace(/(?<![\w-])#(?:[0-9a-f]{8}|[0-9a-f]{6}|[0-9a-f]{4}|[0-9a-f]{3})(?![\w-])/gi,m=>{stats.hex++;return hex(m)});
 s=s.replace(/\brgba?\(\s*(\d{1,3})\s*,\s*(\d{1,3})\s*,\s*(\d{1,3})(?:\s*,\s*((?:\d*\.?\d+)%?))?\s*\)/gi,rgb);
 s=s.replace(/\brgba?\(\s*(\d{1,3})\s+(\d{1,3})\s+(\d{1,3})(?:\s*\/\s*((?:\d*\.?\d+)%?))?\s*\)/gi,rgb);
 if(/^(?:--|color$|background|border|outline|box-shadow|text-shadow|text-decoration|fill$|stroke$|stop-color|flood-color|lighting-color|filter|caret-color|accent-color|scrollbar-color|column-rule)/i.test(prop))s=s.replace(/(?<![\w-])(?:white|black)(?![\w-])/gi,m=>{stats.named++;return base(m.toLowerCase()==="white"?"ffffff":"000000")});return s};
 const css=input=>{const saved=[];const stash=m=>"\u0001"+(saved.push(m)-1)+"\u0002";let s=input.replace(/(\[\s*style\s*\*=\s*["'])(#[0-9a-f]{3,8})(["']\s*\])/gi,(m,a,h,b)=>a+hex(h)+b);
 s=s.replace(/\/\*[\s\S]*?\*\/|url\(\s*(?:"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|[^)]*)\)|"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'/gi,stash);
 s=s.replace(/(^|[;{])((?:\s|\u0001\d+\u0002)*([-\w]+)\s*:\s*)([^;{}]*)(?=[;}]|$)/g,(m,a,b,prop,v)=>a+b+value(v,prop));
 return s.replace(/\u0001(\d+)\u0002/g,(_,i)=>saved[Number(i)])};
 const js=input=>{let s=input.replace(/((?:\bstyle\.(?:textContent|innerHTML|cssText)|\bcssText)\s*=\s*)("(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*')/g,(m,a,q)=>{try{const v=Function("return "+q)();return a+JSON.stringify(css(v))}catch{return m}});
 s=s.replace(/((?:\bstyle\.(?:textContent|innerHTML|cssText)|\b(?:const|let|var)\s+css)\s*=\s*)`([^`]*?)`/g,(m,a,v)=>v.includes("${")?m:a+"`"+css(v)+"`");
 s=s.replace(/(\.style\.(?:color|backgroundColor|borderColor|fill|stroke|outlineColor)\s*=\s*)(["'])(#[0-9a-f]{3,8})(\2)/gi,(m,a,q,h,z)=>a+q+hex(h)+z);
 return s};
 let s=source;
 if(path.endsWith(".css"))s=css(s);
 else if(path.endsWith(".js"))s=js(s);
 else if(path.endsWith(".html")){
 s=s.replace(/(<style\b[^>]*>)([\s\S]*?)(<\/style>)/gi,(m,a,v,b)=>a+css(v)+b);
 s=s.replace(/(<script\b[^>]*>)([\s\S]*?)(<\/script>)/gi,(m,a,v,b)=>a+js(v)+b);
 s=s.replace(/(\bstyle\s*=\s*)(["'])([\s\S]*?)\2/gi,(m,a,q,v)=>a+q+css(v)+q);
 s=s.replace(/(\b(?:fill|stroke|stop-color|flood-color|lighting-color)\s*=\s*)(["'])(#[0-9a-f]{3,8}|white|black)\2/gi,(m,a,q,v)=>{stats.svg++;return a+q+(v[0]==="#"?hex(v):base(v.toLowerCase()==="white"?"ffffff":"000000"))+q});
 const link=path.includes("/")?"../assets/palette.css":"assets/palette.css";
 if(!s.includes(link)){if(!/<head\b[^>]*>/i.test(s))throw Error("No head: "+path);s=s.replace(/<head\b[^>]*>/i,m=>m+`\n<link rel="stylesheet" href="${link}">\n`)}
 }
 return {content:s,colors,stats};
}

if(typeof module!=="undefined")module.exports=normalizeColors;
