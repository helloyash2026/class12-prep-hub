/* Pretty maths: turns typed formulas (a/b, x^2, √(…), v_rms) into real fractions, powers and roots on screen.
   Hidden helper text keeps the original characters for copying, read-aloud and textContent. */
(function(){
if(window.__MATHON)return;window.__MATHON=true;
const OP=/[\p{L}\p{N}.'′̀-ͯ⁺⁻⁽⁾∞ħ]/u;
const UNITS=new Set("m s kg g mg mol kJ J N C V A K L mL h km cm mm nm rad Hz W T Pa min day hr yr dm Ω F H Wb eV MeV cal kcal atm bar sec m² m³ s² s³ cm² cm³ dm³ km² K⁻¹ mol⁻¹ m⁻¹ ₹ Rs lit litre kWh".split(" "));
const FN=/sin|cos|tan|cot|sec|cosec|log|ln|exp|lim|max|min|rms|avg/g;
const esc=t=>t.replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const H=t=>`<span class="msl">${esc(t)}</span>`;
function close(c,i){let d=0;for(let j=i;j<c.length;j++){if(c[j]==="(")d++;else if(c[j]===")"){d--;if(!d)return j}}return -1}
const isWord=x=>/[A-Za-zऀ-ॿ]{3,}/.test(x.replace(FN,""));
let CTX=false;
const ACCT=new Set(["A/c","a/c","b/d","c/d","b/f","c/f","B/d","C/d","B/f","C/f","P/L","B/S","Dr/Cr"]);
function skipFrac(n,d){
  if(ACCT.has(n+"/"+d))return true; /* accounting abbreviations: Cash A/c, Balance b/d */
  if(isWord(n)||isWord(d))return true;
  if(UNITS.has(n)&&UNITS.has(d))return true;
  if(/^\d+$/.test(n)&&/^\d+$/.test(d)&&(!CTX||n.length>3||d.length>3))return true;
  return false}
function R(c,sup){
  const sg=[];let i=0,ch=false;
  const atom=(h,raw,grp)=>{const p=sg[sg.length-1];if(p&&p.a){p.h+=h;p.raw+=raw;p.grp=null}else sg.push({a:1,h,raw,grp:grp==null?null:grp})};
  while(i<c.length){const x=c[i];
    if(x==="("){const j=close(c,i);if(j>0){const r=R(c.slice(i+1,j),sup);ch=ch||r.ch;atom("("+r.h+")",c.slice(i,j+1).join(""),r.h);i=j+1;continue}}
    if(x==="√"&&c[i+1]==="("){const j=close(c,i+1);if(j>0){const r=R(c.slice(i+2,j),sup);atom(`<span class="mrt">√<span class="mrd">${H("(")}${r.h}${H(")")}</span></span>`,c.slice(i,j+1).join(""));ch=true;i=j+1;continue}}
    if(x==="√"&&i+1<c.length&&OP.test(c[i+1])&&c[i+1]!=="."){let j=i+1;while(j<c.length&&OP.test(c[j])&&c[j]!==".")j++;atom(`<span class="mrt">√<span class="mrd">${esc(c.slice(i+1,j).join(""))}</span></span>`,c.slice(i,j).join(""));ch=true;i=j;continue}
    if((x==="^"||x==="_")&&i+1<c.length&&(x==="^"||(i>0&&/\S/.test(c[i-1])))){let j=-1,inner=null,grp=false;
      if(c[i+1]==="("){j=close(c,i+1);if(j>0){inner=c.slice(i+2,j);grp=true}}
      else{let k=i+1;if(c[k]==="−"||c[k]==="-")k++;const st=k;while(k<c.length&&OP.test(c[k])&&c[k]!==".")k++;if(k>st){inner=c.slice(i+1,k);j=k-1}}
      if(inner&&(x==="^"||inner.length<=4)){const r=R(inner,true),tag=x==="^"?"sup":"sub";atom(`<${tag} class="mx">${H(x+(grp?"(":""))}${r.h}${grp?H(")"):""}</${tag}>`,c.slice(i,j+1).join(""));ch=true;i=j+1;continue}}
    if(OP.test(x)){let j=i;while(j<c.length&&OP.test(c[j]))j++;if(/^\.+$/.test(c.slice(i,j).join(""))){sg.push({h:c.slice(i,j).join(""),raw:""});i=j;continue}let k=j;while(k>i+1&&c[k-1]===".")k--;const w=c.slice(i,k).join("");atom(esc(w),w);if(k<j)sg.push({h:c.slice(k,j).join(""),raw:""});i=j;continue}
    if(x==="/"){sg.push({sl:1,h:"/",raw:"/"});i++;continue}
    sg.push({h:esc(x),raw:x});i++}
  if(!sup){for(let k=1;k<sg.length-1;k++){const s=sg[k];if(!s.sl)continue;const A=sg[k-1],B=sg[k+1];
      if(!A.a||!B.a)continue;if(/^(log|ln|sin|cos|tan|cot|sec|cosec|sin⁻¹|cos⁻¹|tan⁻¹)$/.test(B.raw)&&sg[k+2]&&sg[k+2].h===" "&&sg[k+3]&&sg[k+3].a){B.h+=" "+sg[k+3].h;B.raw+=" "+sg[k+3].raw;B.grp=null;sg.splice(k+2,2)}if((sg[k+2]&&sg[k+2].sl)||(sg[k-2]&&sg[k-2].sl))continue;if(skipFrac(A.raw,B.raw))continue;
      const part=x=>x.grp!=null?H("(")+x.grp+H(")"):x.h;
      const f={a:1,h:`<span class="mfr"><span class="mnu">${part(A)}</span>${H("/")}<span class="mde">${part(B)}</span></span>`,raw:A.raw+"/"+B.raw,grp:null,fr:1};
      sg.splice(k-1,3,f);ch=true;k--}}
  return {h:sg.map(s=>s.h).join(""),ch}}
const SKIP="script,style,textarea,input,select,option,code,pre,svg,a,title,.mth,.ppbar,[data-nomath],[contenteditable],nav,.mmenu";
const TEST=/[\/^√_]|sqrt\(/;
function proc(tn){const t=tn.nodeValue;if(!t||t.length>4000||!TEST.test(t)||/https?:|www\.|\.html?\b|\.js\b/.test(t))return;const p=tn.parentElement;if(!p||p.closest(SKIP))return;
  const s=t.replace(/(^|[^.\w])sqrt\(/g,"$1√(");CTX=/[=+×·√^π∫²³⁻≈∝θ∑∞≤≥]|\bd[xyt]\b/.test(s);
  let r;try{r=R(Array.from(s),false)}catch(e){return}if(!r.ch)return;
  const sp=document.createElement("span");sp.className="mth";sp.innerHTML=r.h;tn.replaceWith(sp)}
function walk(root){if(!root)return;if(root.nodeType===3){proc(root);return}if(root.nodeType!==1||root.closest&&root.closest(SKIP))return;
  const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT,{acceptNode:n=>TEST.test(n.nodeValue)?1:3});const list=[];while(w.nextNode())list.push(w.currentNode);list.forEach(proc)}
window.__mathWalk=walk;window.__mathR=(s)=>{CTX=true;return R(Array.from(s),false).h};
let q=new Set(),pend=false;
const flush=()=>{pend=false;const l=[...q];q.clear();l.forEach(n=>{if(n.isConnected)walk(n)})};
const mo=new MutationObserver(ms=>{for(const m of ms)for(const n of m.addedNodes){if(n.nodeType===1&&n.classList&&n.classList.contains("mth"))continue;q.add(n)}if(!pend){pend=true;(window.queueMicrotask||setTimeout)(flush)}});
const start=()=>{walk(document.body);mo.observe(document.body,{childList:true,subtree:true})};
if(document.body)start();else document.addEventListener("DOMContentLoaded",start);
})();
