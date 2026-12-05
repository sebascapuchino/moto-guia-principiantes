import{get,set,esc,tipsFor,search}from"./store.js";
const lvl={critical:"Crítico",important:"Importante","nice-to-have":"Útil"};
const trust={authoritative:"oficial",credible:"creíble",trusted:"confiable",unrated:"sin calificar",anecdotal:"anecdótica"};
const badge=t=>`<span class="badge ${t.safetyLevel}">${lvl[t.safetyLevel]||""}</span>`;
const nv=t=>t.needsVerification?`<p class="warn">⚠️ Dato por verificar. Confirma con el manual de tu moto o un instructor.</p>`:"";
const clsOf=(d,id)=>d.classes.find(c=>c.id===id);
const tipCard=(t,s)=>`<a class="card" href="#/tip/${t.id}">${badge(t)} <b>${esc(t.title)}</b><br><small>${esc(t.summary)}</small>${s.fav.includes(t.id)?" ★":""}</a>`;
export const home=d=>`<h1>Elige tu cilindrada</h1><p>Consejos por tipo de moto, sin importar la marca.</p>
<div class="grid">${d.classes.map(c=>`<a class="card" href="#/clase/${c.id}"><b>${esc(c.label)}</b><br><small>${esc(c.typical_use)}</small><br>${c.beginner_friendly?"✅ Apta para empezar":"⛔ No recomendada para empezar"}</a>`).join("")}</div>
<details><summary>No sé cuál es mi cilindrada</summary><p>Búscala en tu <b>título de propiedad / carnet de circulación</b>, en el <b>manual</b>, o en las <b>tapas laterales o el tanque</b> (ej. «150»). Si dudas, pregunta en un taller.</p></details>`;
export const cls=(d,id)=>{const c=clsOf(d,id);if(!c)return"<p>Clase no encontrada.</p>";set({cls:id});const s=get();
const prog=d.topics.filter(t=>s.done.includes(t.id)).length;
return`<a href="#/">← Cambiar cilindrada</a><h1>${esc(c.label)}</h1><p>${esc(c.notes)}</p>${c.beginner_friendly?"":'<p class="warn">⛔ No se recomienda como primera moto. Considera una cilindrada menor y un curso práctico.</p>'}
<div class="row"><a class="btn" href="#/simulacion">▶ Simulación de trayecto</a><a class="btn ghost" href="#/checklist">✔ Checklist T-CLOCS</a><a class="btn ghost" href="#/repasar">🧠 Repasar</a><a class="btn ghost" href="#/equipo">🛡 Equipo</a><a class="btn ghost" href="#/mantenimiento">🔧 Mantenimiento</a></div>
<h2>Temas (${prog}/${d.topics.length} vistos)</h2><div class="grid">${d.topics.map(t=>`<a class="card" href="#/tema/${t.id}"><b>${s.done.includes(t.id)?"✅ ":""}${esc(t.label)}</b><br><small>${tipsFor(d,id,t.id).length} consejos</small></a>`).join("")}</div>`};
export const topic=(d,id)=>{const s=get(),t=d.topics.find(x=>x.id===id);if(!t)return"<p>Tema no encontrado.</p>";const l=tipsFor(d,s.cls,id);
return`<a href="#/clase/${s.cls||""}">← Volver</a><h1>${esc(t.label)}</h1>${l.length?`<div class="grid">${l.map(x=>tipCard(x,s)).join("")}</div>`:"<p>Aún no hay consejos para este tema y tu clase.</p>"}`};
export const tip=(d,id)=>{const t=d.tips.find(x=>x.id===id);if(!t)return"<p>Consejo no encontrado.</p>";const s=get();
if(!s.done.includes(t.topicId))set({done:[...s.done,t.topicId]});
return`<a href="#/tema/${t.topicId}">← Volver</a><h1>${esc(t.title)}</h1><div class="row">${badge(t)}<span class="src">Confianza: ${esc(t.confidence)}</span><button class="btn ghost" data-fav="${t.id}">${s.fav.includes(t.id)?"★ Quitar":"☆ Guardar"}</button></div>${nv(t)}
<p>${esc(t.summary)}</p><h2>Pasos</h2><ol>${t.steps.map(x=>`<li>${esc(x)}</li>`).join("")}</ol>
<h2>¿Por qué?</h2><p>${esc(t.why)}</p><h2>Para recordarlo</h2><p>💡 ${esc(t.analogy)}</p><h2>Error común</h2><p>⚠️ ${esc(t.commonMistake)}</p>
<h2>Fuentes</h2>${t.sources.length?`<ul class="src">${t.sources.map(x=>`<li><a href="${esc(x.url)}" target="_blank" rel="noopener">${esc(x.name)}</a> · ${esc(x.date)} · ${trust[x.trust]||esc(x.trust)}</li>`).join("")}</ul>`:'<p class="src">Sin fuentes verificadas todavía.</p>'}`};
export const sim=d=>{const s=get(),order=["inspeccion","arranque","salida","cambios","semaforos","ciudad","autopista","lluvia","rampas","telefono","frenado"];
const st={inspeccion:"Te despiertas, te equipas y bajas a la moto.",arranque:"Te sientas y enciendes con seguridad.",salida:"Sales de tu casa con el clutch suave.",cambios:"Vas subiendo marchas.",semaforos:"Llegas a un semáforo en rojo.",ciudad:"Cruzas calles con tráfico.",autopista:"Entras a la autopista.",lluvia:"El piso está mojado.",rampas:"Llegas a las rampas del estacionamiento.",telefono:"Suena tu teléfono.",frenado:"Frenas para estacionar y apagas."};
return`<a href="#/clase/${s.cls||""}">← Volver</a><h1>Simulación de trayecto</h1><p>Un recorrido narrado, ajustado a tu cilindrada.</p>
${order.map((k,i)=>{const l=tipsFor(d,s.cls,k);return`<section class="card" style="margin:12px 0"><h2>${i+1}. ${esc(d.topics.find(t=>t.id===k)?.label||k)}</h2><p><i>${esc(st[k])}</i></p>${l.map(t=>`<p><b>${esc(t.title)}:</b> ${esc(t.summary)} <a href="#/tip/${t.id}">ver más</a></p>`).join("")||"<p class='src'>Sin consejos aún.</p>"}</section>`}).join("")}`};
export const checklist=()=>{const s=get(),it=[["T","Neumáticos y ruedas: presión en frío, cortes, clavos"],["C","Controles: acelerador regresa, manetas libres, frenos"],["L","Luces: faro, freno, direccionales, corneta"],["O","Aceite y líquidos: niveles y fugas"],["C","Chasis: cadena, suspensión, tornillos, espejos"],["S","Soportes: caballete regresa por completo"]];
const n=it.filter((_,i)=>s.chk[i]).length;
return`<a href="#/clase/${s.cls||""}">← Volver</a><h1>Checklist T-CLOCS</h1><div class="bar"><i style="width:${n/it.length*100}%"></i></div><p>${n}/${it.length}</p>${it.map((x,i)=>`<label class="chk"><input type="checkbox" data-chk="${i}" ${s.chk[i]?"checked":""}><span><b>${x[0]}</b> · ${esc(x[1])}</span></label>`).join("")}<button class="btn ghost" data-reset>Reiniciar</button>`};
export const gear=d=>{const s=get();return`<a href="#/clase/${s.cls||""}">← Volver</a><h1>Equipo por prioridad</h1><table><tr><th>#</th><th>Prenda</th><th>Por qué</th></tr>${d.gearTable.map(g=>`<tr><td>${g.priority}</td><td>${esc(g.item)}</td><td>${esc(g.why)}</td></tr>`).join("")}</table>${tipsFor(d,s.cls,"indumentaria").map(t=>tipCard(t,s)).join("")}`};
export const maint=d=>{const s=get(),l=d.maintenanceSchedule.filter(m=>m.classId==="all"||m.classId===s.cls);
return`<a href="#/clase/${s.cls||""}">← Volver</a><h1>Mantenimiento</h1><p class="warn">Los intervalos son orientativos. Manda el manual del fabricante.</p><label>Kilometraje actual: <input id="km" type="number" min="0" value="${s.km}" style="font-size:1rem;padding:8px"></label>
<table><tr><th>Tarea</th><th>Intervalo</th><th>Quién</th></tr>${l.map(m=>`<tr><td>${esc(m.task)}</td><td>${esc(m.interval)}</td><td>${esc(m.who)}</td></tr>`).join("")}</table>`};
export const review=(d,mode,st)=>{const s=get(),pool=tipsFor(d,s.cls);
if(mode==="quiz"){const q=st.quiz[st.i];if(!q)return`<h1>Resultado</h1><p>${st.score}/${st.quiz.length}</p><a class="btn" href="#/repasar">Volver</a>`;
return`<h1>Quiz ${st.i+1}/${st.quiz.length}</h1><p>${esc(q.q)}</p>${q.opts.map((o,i)=>`<button class="opt" data-opt="${i}">${esc(o)}</button>`).join("")}`}
if(mode==="cards"){const t=st.cards[st.i%st.cards.length];return`<h1>Tarjetas</h1><div class="card flip" data-flip tabindex="0" role="button">${st.back?`<div><b>Pasos</b><ol style="text-align:left">${t.steps.map(x=>`<li>${esc(x)}</li>`).join("")}</ol></div>`:`<h2>${esc(t.title)}</h2>`}</div><div class="row" style="margin-top:12px"><button class="btn" data-next>Siguiente</button></div>`}
return`<a href="#/clase/${s.cls||""}">← Volver</a><h1>Repasar</h1><p>${pool.length} consejos disponibles.</p><div class="row"><button class="btn" data-mode="quiz">Quiz de 5</button><button class="btn ghost" data-mode="cards">Tarjetas</button></div>`};
export const favs=d=>{const s=get(),l=d.tips.filter(t=>s.fav.includes(t.id));return`<h1>Guardados</h1>${l.length?`<div class="grid">${l.map(t=>tipCard(t,s)).join("")}</div>`:"<p>Aún no guardaste consejos.</p>"}`};
export const progress=d=>{const s=get(),p=Math.round(s.done.length/d.topics.length*100);return`<h1>Mi progreso</h1><div class="bar"><i style="width:${p}%"></i></div><p>${s.done.length}/${d.topics.length} temas vistos · ${s.fav.length} guardados · ${Object.keys(s.quiz).length} quizzes</p>${Object.entries(s.quiz).map(([k,v])=>`<p>${esc(k)}: ${esc(v)}</p>`).join("")}`};
export const results=(d,q)=>{const s=get(),l=search(d,q,s.cls);return`<h1>Resultados para «${esc(q)}»</h1>${l.length?`<div class="grid">${l.map(t=>tipCard(t,s)).join("")}</div>`:"<p>Sin resultados.</p>"}`};
