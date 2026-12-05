import{esc,get,set,shuffle}from"./store.js";
let S=null;
const find=(d,id)=>d.rutas.find(r=>r.id===id);
const mains=r=>r.escenas.filter(s=>!s.rama);
const enter=s=>{S.cur=s;S.errs=0;S.bad=[];S.seq=[];S.hint="";S.fb=null;S.pick=-1;S.shuf=s.tipo==="order"?shuffle(s.items.map((_,i)=>i)):[]};
const start=r=>{S={id:r.id,i:0,score:0,weak:[],branch:false,done:false};enter(mains(r)[0])};
export const lista=d=>{const b=get().rutas||{};return`<h1>Simular rutas</h1><p>Elige a dónde vas y decide paso a paso. Si te equivocas, te explico por qué.</p><div class="grid">${d.rutas.map(r=>`<a class="card rcard" href="#/ruta/${r.id}"><span class="big">${r.emoji}</span><b>${esc(r.titulo)}</b><small>${esc(r.desc)}</small><span class="row"><span class="badge important">${esc(r.nivel)}</span><small>${mains(r).length} etapas${b[r.id]!=null?" · mejor: "+b[r.id]+"%":""}</small></span></a>`).join("")}</div>`};
const fin=(r,m)=>{const p=Math.round(S.score/m.length*100),w=[...new Set(S.weak)];return`<a href="#/rutas">← Rutas</a><div class="sc end"><span class="big">${p>=80?"🏆":p>=50?"👍":"💪"}</span><h1>${esc(r.titulo)}</h1><p class="score">${S.score}/${m.length} a la primera · ${p}%</p><p>${p>=80?"¡Muy bien! Ya piensas como un motociclista prudente.":p>=50?"Vas bien. Repite la ruta para afianzar lo que fallaste.":"Es normal al empezar: repite la ruta y lee bien cada explicación."}</p>${w.length?`<p class="warn">Repasa: ${w.map(esc).join(", ")}</p>`:""}<div class="row" style="justify-content:center"><button class="btn" data-r="restart">Repetir ruta</button><a class="btn ghost" href="#/rutas">Otras rutas</a></div></div>`};
export const view=(d,id)=>{const r=find(d,id);if(!r)return"<p>Ruta no encontrada.</p>";if(!S||S.id!==id)start(r);const m=mains(r);if(S.done)return fin(r,m);
const c=S.cur,dots=m.map((_,k)=>`<i class="${k<S.i?"d":k===S.i?"n":""}"></i>`).join("");
const head=`<a href="#/rutas">← Rutas</a><div class="dots" aria-label="Progreso">${dots}</div><div class="row"><span class="chip on">${c.icon||"📍"} ${esc(c.etapa)}</span><span class="pts">⭐ ${S.score}</span></div>${r.nota&&S.i===0&&!S.branch?`<p class="src">${esc(r.nota)}</p>`:""}`;
let body;
if(c.tipo==="order"){const placed=S.seq.map(k=>`<li><b>${esc(c.items[k])}</b><small>${esc(c.por[k])}</small></li>`).join("");const rest=S.shuf.filter(k=>!S.seq.includes(k)).map(k=>`<button class="opt" data-r="ord" data-i="${k}">${esc(c.items[k])}</button>`).join("");
body=`<div class="sc"><h2>${esc(c.pregunta)}</h2><p class="sit">Toca los pasos en el orden correcto.</p><ol class="seq">${placed}</ol>${S.hint?`<p class="warn">${esc(S.hint)}</p>`:""}${rest}</div>`}
else{body=`<div class="sc"><h2>${esc(c.pregunta)}</h2>${c.situacion?`<p class="sit">${esc(c.situacion)}</p>`:""}${c.opciones.map((o,k)=>`<button class="opt ${S.bad.includes(k)?"no":S.pick===k?"ok":""}" data-r="opt" data-i="${k}" ${S.bad.includes(k)||S.fb?"disabled":""}>${esc(o.t)}</button>`).join("")}</div>`}
const fb=S.fb?`<div class="fb ${S.fb.ok?"ok":"no"}" role="status"><b>${S.fb.ok?"✅ ¡Bien!":"❌ Ojo"}</b><p>${esc(S.fb.por)}</p><button class="btn" data-r="${S.fb.act}">${S.fb.label}</button></div>`:"";
return head+body+fb};
export const act=(a,i,d)=>{if(!S)return;const r=find(d,S.id);if(!r)return;const c=S.cur;
if(a==="opt"){const o=c.opciones[i];if(o.ok){S.pick=i;if(S.errs===0&&!S.branch)S.score++;S.fb={ok:true,por:o.por||c.ok_por||"",act:"next",label:"Continuar ▶"}}else{S.errs++;S.bad.push(i);S.fb={ok:false,por:o.por,act:o.ir?"goto":"retry",label:o.ir?"Ver qué pasa ▶":"Intentar de nuevo",ir:o.ir}}}
else if(a==="ord"){if(i===S.seq.length){S.seq.push(i);S.hint="";if(S.seq.length===c.items.length){if(S.errs===0&&!S.branch)S.score++;S.fb={ok:true,por:c.por_final||"¡Ese es el orden!",act:"next",label:"Continuar ▶"}}}else{S.errs++;S.hint="Todavía no: piensa qué debe pasar antes de «"+c.items[i]+"»."}}
else if(a==="retry"){S.fb=null}
else if(a==="goto"){const b=r.escenas.find(s=>s.id===S.fb.ir);if(b){S.weak.push(c.etapa);enter(b);S.branch=true}}
else if(a==="next"){const m=mains(r);if(S.errs>0&&!S.branch)S.weak.push(c.etapa);S.branch=false;S.i++;if(S.i>=m.length){S.done=true;const g=get(),b={...(g.rutas||{})},p=Math.round(S.score/m.length*100);b[r.id]=Math.max(b[r.id]||0,p);set({rutas:b})}else enter(m[S.i])}
else if(a==="restart"){start(r)}};
