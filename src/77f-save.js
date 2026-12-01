/* ---------- come back later: progress is kept in this browser only ---------- */
const SAVE={t:0,last:store.get('session',null),ok:(()=>{try{localStorage.setItem('pp.__t','1');localStorage.removeItem('pp.__t');return true}catch{return false}})()};
const ACTIVE_WANDER='pp.activeWander';
function forgetActiveWander(){
  try{sessionStorage.removeItem(ACTIVE_WANDER)}catch{}
}
function saveNow(){
  if(mode==='title'||$('hud').hidden||st.leg||!SAVE.ok)return;
  const p=ins&&ins.out?ins.out:me;
  if(!Number.isFinite(p.x)||!Number.isFinite(p.z))return;
  const q={v:1,x:+p.x.toFixed(1),z:+p.z.toFixed(1),a:+((p.yaw??me.yaw)||0).toFixed(2),
    seen:[...st.seen].slice(0,60),info:[...infoSeen].map(i=>i.n).slice(0,200),dist:Math.round(st.dist),at:Date.now()};
  store.set('session',q);
  if(st.wander&&!st.guide){
    try{sessionStorage.setItem(ACTIVE_WANDER,JSON.stringify({...q,online:NET.wanted}))}catch{}
  }
}
function saveTick(dt){if((SAVE.t-=dt)>0)return;SAVE.t=8;saveNow()}
addEventListener('pagehide',saveNow);document.addEventListener('visibilitychange',()=>{if(document.hidden)saveNow()});
function resumeSaved(q=store.get('session',null),sound=true){
  wander(sound);
  if(!q)return;
  const z=clamp(+q.z||0,Z0+40,Z1-40),x=clamp(+q.x||0,westWalkBound(z,40),X1-40);
  if(Array.isArray(q.seen))for(const n of q.seen)if(SPOTS.some(s=>s.n===n))st.seen.add(n);
  if(Array.isArray(q.info))for(const i of INFO)if(q.info.includes(i.n))infoSeen.add(i);
  if(Number.isFinite(q.dist))st.dist=q.dist;
  teleport(x,z);
  if(Number.isFinite(q.a))camYaw=me.yaw=q.a;
  hud();
  toast('Welcome back. Right where you left off.',3.4);
}
function resumeActiveWander(){
  let q;
  try{q=JSON.parse(sessionStorage.getItem(ACTIVE_WANDER))}catch{}
  if(q?.v!==1||!Number.isFinite(q.x)||!Number.isFinite(q.z))return;
  resumeSaved(q,false);
  NET.wanted=q.online===true;
  saveNow();
  if(NET.wanted)netJoin();
}
{const q=SAVE.last;if(q&&isFinite(q.x)&&isFinite(q.z)&&Date.now()-(+q.at||0)<400*864e5){const n=(()=>{let b='',m=1e9;for(const k in targets){const t=targets[k].b;if(!t.code)continue;const d=Math.hypot(t.cx-q.x,t.cz-q.z);if(d<m){m=d;b=t.name}}return m<220?b:''})();const b=mkE('button','btn hot','Continue'+(n?' by '+(n.length>34?targets[Object.keys(targets).find(k=>targets[k].b.name===n)].b.code:n):''));b.type='button';b.id='contbtn';b.onclick=()=>{resumeSaved();saveNow()};const g=mkE('div','go');g.append(b);$('myweek').parentElement.before(g)}}
/* clear everything kept in this browser, with an in-page confirm */
function clearSaved(btn){if(!btn.dataset.s){btn.dataset.s='1';btn.textContent='Clear my planner, character and settings?';setTimeout(()=>{btn.dataset.s='';btn.textContent='Clear saved data'},5000);return}try{for(const k of Object.keys(localStorage))if(k.startsWith('pp.'))localStorage.removeItem(k)}catch{}forgetActiveWander();SAVE.ok=false;btn.textContent='Cleared. Reload to start fresh.';btn.disabled=true}
