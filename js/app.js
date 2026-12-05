import*as V from"./views.js";import{get,set,toggle,makeQuiz,shuffle,tipsFor}from"./store.js";
const app=document.getElementById("app");let D=null,st={};
const render=()=>{if(!D)return;const[,r,a]=location.hash.slice(1).split("/");const s=get();
const need=["simulacion","checklist","repasar","equipo","mantenimiento"];
let h;if(!r)h=V.home(D);else if(r==="clase")h=V.cls(D,a||s.cls);else if(need.includes(r)&&!s.cls)h=V.home(D);
else if(r==="tema")h=V.topic(D,a);else if(r==="tip")h=V.tip(D,a);else if(r==="simulacion")h=V.sim(D);else if(r==="checklist")h=V.checklist();
else if(r==="equipo")h=V.gear(D);else if(r==="mantenimiento")h=V.maint(D);else if(r==="repasar")h=V.review(D,st.mode,st);else if(r==="favoritos")h=V.favs(D);
else if(r==="progreso")h=V.progress(D);else if(r==="buscar")h=V.results(D,decodeURIComponent(a||""));else h=V.home(D);
app.innerHTML=h;app.focus({preventScroll:true})};
const mode=m=>{const pool=tipsFor(D,get().cls);st={mode:m,i:0,score:0,back:false};if(m==="quiz")st.quiz=makeQuiz(pool);else st.cards=shuffle(pool);render()};
app.addEventListener("click",e=>{const t=e.target.closest("button,[data-flip]");if(!t)return;
if(t.dataset.fav){toggle("fav",t.dataset.fav);render()}
else if(t.dataset.mode)mode(t.dataset.mode);
else if(t.dataset.opt!==undefined){const q=st.quiz[st.i],ok=q.opts[+t.dataset.opt]===q.a;if(ok)st.score++;
app.querySelectorAll(".opt").forEach(b=>{b.classList.add(q.opts[+b.dataset.opt]===q.a?"ok":"no");b.disabled=true});
setTimeout(()=>{st.i++;if(st.i>=st.quiz.length){const s=get();set({quiz:{...s.quiz,[new Date().toLocaleDateString("es")]:st.score+"/"+st.quiz.length}})}render()},900)}
else if("flip" in t.dataset){st.back=!st.back;render()}
else if("next" in t.dataset){st.i++;st.back=false;render()}
else if("reset" in t.dataset){set({chk:{}});render()}});
app.addEventListener("change",e=>{if(e.target.dataset.chk!==undefined){const s=get();set({chk:{...s.chk,[e.target.dataset.chk]:e.target.checked}});render()}
else if(e.target.id==="km")set({km:+e.target.value||0})});
app.addEventListener("keydown",e=>{if((e.key==="Enter"||e.key===" ")&&e.target.dataset.flip!==undefined){e.preventDefault();st.back=!st.back;render()}});
document.getElementById("sf").addEventListener("submit",e=>{e.preventDefault();const v=document.getElementById("q").value.trim();if(v)location.hash="#/buscar/"+encodeURIComponent(v)});
addEventListener("hashchange",()=>{if(!location.hash.startsWith("#/repasar"))st={};render()});
fetch("data/tips.json").then(r=>r.json()).then(d=>{D=d;render()}).catch(()=>{app.innerHTML="<p>No se pudo cargar data/tips.json.</p>"});
if("serviceWorker" in navigator)addEventListener("load",()=>navigator.serviceWorker.register("sw.js"));
