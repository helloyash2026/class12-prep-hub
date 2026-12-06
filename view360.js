/* 360° viewer for diagrams: true 3D wireframe models for some diagrams, rotating 3D card for the rest. */
(function(){
const TAU=Math.PI*2;
function helix(n,r,pitch,turns,phase,axis){const pts=[];for(let i=0;i<=n;i++){const t=i/n*turns*TAU,h=(i/n-0.5)*pitch*turns;pts.push(axis==="x"?[h,r*Math.cos(t+phase),r*Math.sin(t+phase)]:[r*Math.cos(t+phase),h,r*Math.sin(t+phase)])}return pts}
function circle(n,r,plane,c){c=c||[0,0,0];const p=[];for(let i=0;i<=n;i++){const a=i/n*TAU,x=r*Math.cos(a),y=r*Math.sin(a);p.push(plane==="xy"?[c[0]+x,c[1]+y,c[2]]:plane==="xz"?[c[0]+x,c[1],c[2]+y]:[c[0],c[1]+x,c[2]+y])}return p}
function fib(n){const out=[],g=Math.PI*(3-Math.sqrt(5));for(let i=0;i<n;i++){const y=1-(i/(n-1))*2,r=Math.sqrt(1-y*y),t=g*i;out.push([Math.cos(t)*r,y,Math.sin(t)*r])}return out}
const M={};
/* DNA double helix */
M["bio|7"]=()=>{const A=helix(160,1,0.9,3,0,"y"),B=helix(160,1,0.9,3,Math.PI,"y"),L=[{p:A,c:"#2563eb",w:3},{p:B,c:"#db2777",w:3}];for(let i=0;i<=30;i++){const k=Math.round(i*160/30);L.push({p:[A[k],B[k]],c:"#94a3b8",w:1.5})}
  return {lines:L,labels:[{at:A[20],t:"Sugar–phosphate backbone"},{at:[(A[80][0]+B[80][0])/2,A[80][1],(A[80][2]+B[80][2])/2],t:"Base pair (A=T, G≡C)"},{at:A[0],t:"5′ end"},{at:B[0],t:"3′ end"},{at:[1.4,0,0],t:"3.4 nm per turn"}],scale:1.5}};
/* Point charge field lines + equipotentials */
M["phy|0"]=()=>{const L=fib(26).map(d=>({p:[[d[0]*0.25,d[1]*0.25,d[2]*0.25],[d[0]*1.6,d[1]*1.6,d[2]*1.6]],c:"#f59e0b",w:1.6,arrow:true}));L.push({p:circle(40,0.18,"xy"),c:"#ef4444",w:3},{p:circle(40,0.18,"xz"),c:"#ef4444",w:3});return {lines:L,labels:[{at:[0,0,0],t:"+q"},{at:[1.6,0.2,0],t:"Field lines go outward in all directions"}],scale:1.9}};
M["phy|1"]=()=>{const L=fib(18).map(d=>({p:[[d[0]*0.2,d[1]*0.2,d[2]*0.2],[d[0]*1.7,d[1]*1.7,d[2]*1.7]],c:"#94a3b8",w:1.2,arrow:true}));[0.6,1.0,1.4].forEach(r=>["xy","xz","yz"].forEach(pl=>L.push({p:circle(60,r,pl),c:"#22d3ee",w:1.6,dash:true})));L.push({p:circle(30,0.15,"xy"),c:"#ef4444",w:3});return {lines:L,labels:[{at:[0,0,0],t:"+q"},{at:[1.0,0,0],t:"Equipotential spheres"},{at:[0,1.7,0],t:"Field lines ⟂ surfaces"}],scale:1.8}};
/* Solenoid */
M["phy|4"]=()=>{const coil=helix(400,0.6,0.35,8,0,"x"),L=[{p:coil,c:"#ea580c",w:2.4}];[-0.3,0,0.3].forEach(y=>[-0.3,0,0.3].forEach(z=>{if(Math.abs(y)+Math.abs(z)<0.5)L.push({p:[[-1.8,y,z],[1.8,y,z]],c:"#2563eb",w:1.6,arrow:true})}));
  [0,Math.PI/2,Math.PI,3*Math.PI/2].forEach(a=>{const p=[];for(let i=0;i<=40;i++){const t=i/40*Math.PI;p.push([1.8*Math.cos(Math.PI-t)*1,(0.4+0.9*Math.sin(t))*Math.cos(a),(0.4+0.9*Math.sin(t))*Math.sin(a)])}L.push({p,c:"#60a5fa",w:1,dash:true})});
  return {lines:L,labels:[{at:[1.9,0,0],t:"N"},{at:[-1.9,0,0],t:"S"},{at:[0,0.6,0],t:"Current-carrying coil"},{at:[0.3,0,0],t:"Uniform B inside = μ₀nI"}],scale:1.4}};
/* pBR322 plasmid */
M["bio|10"]=()=>{const ring=circle(120,1.3,"xz"),L=[{p:ring,c:"#2563eb",w:3},{p:circle(120,1.24,"xz"),c:"#2563eb",w:1}];const arc=(a0,a1,c)=>{const p=[];for(let i=0;i<=30;i++){const a=a0+(a1-a0)*i/30;p.push([1.3*Math.cos(a),0,1.3*Math.sin(a)])}return {p,c,w:7}};L.push(arc(-1.4,-0.2,"#16a34a"),arc(1.9,3.3,"#ea580c"));
  const sites=[["EcoRI",-1.45],["HindIII",-0.8],["BamHI",-0.4],["SalI",-0.1],["PstI",2.4],["PvuI",2.7],["PvuII",1.6]];const labels=[{at:[1.3*Math.cos(-0.8),0.25,1.3*Math.sin(-0.8)],t:"tetᴿ"},{at:[1.3*Math.cos(2.6),0.25,1.3*Math.sin(2.6)],t:"ampᴿ"},{at:[1.3*Math.cos(4.3),0,1.3*Math.sin(4.3)],t:"ori"},{at:[1.3*Math.cos(4.9),0,1.3*Math.sin(4.9)],t:"rop"},{at:[0,0,0],t:"pBR322 (4361 bp)"}];
  sites.forEach(([n,a])=>{const p=[[1.3*Math.cos(a),0,1.3*Math.sin(a)],[1.6*Math.cos(a),0.15,1.6*Math.sin(a)]];L.push({p,c:"#94a3b8",w:1});labels.push({at:p[1],t:n,sm:true})});return {lines:L,labels,scale:1.6}};
/* Ecological pyramid */
M["bio|13"]=()=>{const b=1.4,h=2,apex=[0,h/2,0],base=[[-b,-h/2,-b],[b,-h/2,-b],[b,-h/2,b],[-b,-h/2,b]],L=[];base.forEach((p,i)=>{L.push({p:[p,base[(i+1)%4]],c:"#16a34a",w:2.2});L.push({p:[p,apex],c:"#16a34a",w:2.2})});
  [0.33,0.66].forEach(f=>{const y=-h/2+h*f,s=b*(1-f);L.push({p:[[-s,y,-s],[s,y,-s],[s,y,s],[-s,y,s],[-s,y,-s]],c:"#f59e0b",w:1.5})});
  return {lines:L,labels:[{at:[0,-0.75,0],t:"Producers (most energy)"},{at:[0,-0.1,0],t:"Herbivores"},{at:[0,0.55,0],t:"Carnivores"},{at:[1.5,-1.1,0],t:"Only ~10% energy passes up each level"}],scale:1.4}};
window.MODEL3D=M;
/* ---------- viewer ---------- */
let V=null;
function css(v,f){try{return getComputedStyle(document.documentElement).getPropertyValue(v).trim()||f}catch(e){return f}}
function open360(key,title,svg){close360();const ov=document.createElement("div");ov.id="v360";ov.setAttribute("role","dialog");ov.setAttribute("aria-modal","true");ov.setAttribute("aria-label","360 degree view: "+title.replace(/<[^>]+>/g,""));
  const is3d=!!M[key];
  ov.innerHTML=`<div class="v3box"><div class="v3top"><div><b>${title}</b><small>${is3d?"True 3D model — drag to turn it all the way round.":"Rotating 3D card — drag to turn the diagram 360°."}</small></div><button class="btn ghost small" data-v3close="1" aria-label="Close 360 view">✕ Close</button></div>
   <div class="v3stage" id="v3stage">${is3d?`<canvas id="v3c"></canvas>`:`<div class="v3card" id="v3card"><div class="v3face front">${svg}</div><div class="v3face back"><div>${svg}</div><span>Back side</span></div>${[1,2,3,4,5,6].map(i=>`<div class="v3edge" style="transform:translateZ(${-i*2}px)"></div>`).join("")}</div>`}</div>
   <div class="v3ctl"><label for="v3ang" class="note" style="margin:0">Turn <input type="range" id="v3ang" min="0" max="360" value="0" aria-label="Rotation angle"></label><span id="v3deg" class="tag">0°</span><button class="btn small" data-v3spin="1" aria-pressed="true">⏸ Pause spin</button><button class="btn ghost small" data-v3zoom="1" aria-label="Zoom in">＋</button><button class="btn ghost small" data-v3zoom="-1" aria-label="Zoom out">－</button><button class="btn ghost small" data-v3reset="1">Reset</button></div>
   <p class="note" style="text-align:center;margin:6px 0 0">Drag up/down to tilt, left/right to turn · ← → keys also work</p></div>`;
  document.body.appendChild(ov);document.body.classList.add("v3open");
  V={key,is3d,yaw:0,pitch:is3d?-0.35:0,zoom:1,spin:true,drag:null,model:is3d?M[key]():null,raf:0,last:performance.now()};
  const st=document.getElementById("v3stage");
  st.addEventListener("pointerdown",e=>{V.drag={x:e.clientX,y:e.clientY,yaw:V.yaw,pitch:V.pitch};V.spin=false;syncSpin();try{st.setPointerCapture(e.pointerId)}catch(_){}});
  st.addEventListener("pointermove",e=>{if(!V||!V.drag)return;V.yaw=V.drag.yaw+(e.clientX-V.drag.x)*0.012;V.pitch=Math.max(-1.3,Math.min(1.3,V.drag.pitch+(e.clientY-V.drag.y)*0.01))});
  const up=()=>{if(V)V.drag=null};st.addEventListener("pointerup",up);st.addEventListener("pointercancel",up);
  st.addEventListener("wheel",e=>{e.preventDefault();V.zoom=Math.max(0.5,Math.min(2.5,V.zoom*(e.deltaY<0?1.1:0.9)))},{passive:false});
  document.getElementById("v3ang").addEventListener("input",e=>{V.yaw=(+e.target.value)*Math.PI/180;V.spin=false;syncSpin()});
  const cb=ov.querySelector("[data-v3close]");cb&&cb.focus();loop()}
function syncSpin(){const b=document.querySelector("[data-v3spin]");if(b){b.textContent=V.spin?"⏸ Pause spin":"▶ Auto spin";b.setAttribute("aria-pressed",V.spin)}}
function close360(){if(V&&V.raf)cancelAnimationFrame(V.raf);V=null;const o=document.getElementById("v360");if(o)o.remove();document.body.classList.remove("v3open")}
function loop(){if(!V||!document.getElementById("v360")){V=null;return}const now=performance.now(),dt=Math.min(0.05,(now-V.last)/1000);V.last=now;if(V.spin&&!V.drag)V.yaw+=dt*0.7;
  const deg=((V.yaw*180/Math.PI)%360+360)%360,dg=document.getElementById("v3deg"),rg=document.getElementById("v3ang");if(dg)dg.textContent=Math.round(deg)+"°";if(rg&&document.activeElement!==rg)rg.value=Math.round(deg);
  if(V.is3d)draw3d();else{const c=document.getElementById("v3card");if(c)c.style.transform=`scale(${V.zoom}) rotateX(${-V.pitch*57.3}deg) rotateY(${deg}deg)`}
  V.raf=requestAnimationFrame(loop)}
function draw3d(){const cv=document.getElementById("v3c");if(!cv)return;const st=cv.parentElement,dpr=window.devicePixelRatio||1,w=st.clientWidth,h=st.clientHeight;if(cv.width!==Math.round(w*dpr)||cv.height!==Math.round(h*dpr)){cv.width=Math.round(w*dpr);cv.height=Math.round(h*dpr);cv.style.width=w+"px";cv.style.height=h+"px"}
  const g=cv.getContext("2d");g.setTransform(dpr,0,0,dpr,0,0);g.clearRect(0,0,w,h);const m=V.model,cy=Math.cos(V.yaw),sy=Math.sin(V.yaw),cp=Math.cos(V.pitch),sp=Math.sin(V.pitch),S=Math.min(w,h)/4.2*m.scale*V.zoom/1.6,D=5;
  const pr=p=>{let x=p[0]*cy+p[2]*sy,z=-p[0]*sy+p[2]*cy,y=p[1];const y2=y*cp-z*sp,z2=y*sp+z*cp;const f=D/(D-z2);return [w/2+x*S*f,h/2-y2*S*f,z2]};
  const segs=[];m.lines.forEach(L=>{const P=L.p.map(pr);for(let i=0;i<P.length-1;i++)segs.push({a:P[i],b:P[i+1],L,last:i===P.length-2})});segs.sort((s1,s2)=>(s1.a[2]+s1.b[2])-(s2.a[2]+s2.b[2]));
  segs.forEach(s=>{const z=(s.a[2]+s.b[2])/2,al=0.35+0.65*(z+1.6)/3.2;g.globalAlpha=Math.max(0.2,Math.min(1,al));g.strokeStyle=s.L.c;g.lineWidth=s.L.w*(0.7+0.3*(z+1.6)/3.2);g.setLineDash(s.L.dash?[5,5]:[]);g.beginPath();g.moveTo(s.a[0],s.a[1]);g.lineTo(s.b[0],s.b[1]);g.stroke();
    if(s.L.arrow&&s.last){const a=Math.atan2(s.b[1]-s.a[1],s.b[0]-s.a[0]),hh=7;g.setLineDash([]);g.fillStyle=s.L.c;g.beginPath();g.moveTo(s.b[0],s.b[1]);g.lineTo(s.b[0]-hh*Math.cos(a-0.45),s.b[1]-hh*Math.sin(a-0.45));g.lineTo(s.b[0]-hh*Math.cos(a+0.45),s.b[1]-hh*Math.sin(a+0.45));g.fill()}});
  g.setLineDash([]);const ink=css("--ink","#111"),bg=css("--surface","#fff");g.font="600 13px system-ui,sans-serif";
  m.labels.forEach(lb=>{const p=pr(lb.at),al=p[2]<-0.3?0.35:1;g.globalAlpha=al;g.font=(lb.sm?"500 11px":"600 13px")+" system-ui,sans-serif";const tw=g.measureText(lb.t).width;g.fillStyle=bg;g.globalAlpha=al*0.8;g.fillRect(p[0]+6,p[1]-12,tw+8,18);g.globalAlpha=al;g.fillStyle=ink;g.fillText(lb.t,p[0]+10,p[1]+2);g.beginPath();g.arc(p[0],p[1],3,0,TAU);g.fill()});g.globalAlpha=1}
document.addEventListener("click",e=>{const b=e.target.closest("button");if(!b)return;const d=b.dataset;
  if(d.d360){const card=b.closest(".dgcard"),svg=card&&card.querySelector(".dgfig svg");open360(d.d360,(card.querySelector("h3")||{}).textContent||"Diagram",svg?svg.outerHTML:"")}
  if(!V)return;
  if(d.v3close)close360();
  if(d.v3spin){V.spin=!V.spin;syncSpin()}
  if(d.v3zoom){V.zoom=Math.max(0.5,Math.min(2.5,V.zoom*(d.v3zoom==="1"?1.2:0.83)))}
  if(d.v3reset){V.yaw=0;V.pitch=V.is3d?-0.35:0;V.zoom=1}});
document.addEventListener("keydown",e=>{if(!V)return;if(e.key==="Escape")close360();if(e.key==="ArrowLeft"){V.yaw-=0.15;V.spin=false;syncSpin()}if(e.key==="ArrowRight"){V.yaw+=0.15;V.spin=false;syncSpin()}});
window.close360=close360;
})();
