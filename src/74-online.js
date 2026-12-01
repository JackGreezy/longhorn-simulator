/* ---------- Public live Austin campus, opt-in and transient ---------- */
const NET={available:false,count:null,statusRequest:0,socket:null,ready:false,on:false,wanted:false,peers:new Map(),players:new Map(),t:0,e:0,et:0,epoch:null,clockDate:null};
const onlineURL=new URL('/api/online',location.href);
const validPlayerCount=n=>Number.isInteger(n)&&n>=0;
async function checkOnline(){
 if(!['http:','https:'].includes(onlineURL.protocol))return;
 const request=++NET.statusRequest;
 let status;
 try{
  const reply=await fetch(onlineURL,{signal:AbortSignal.timeout(5000)});
  if(reply.ok)status=await reply.json();
 }catch{}
 if(request!==NET.statusRequest||NET.socket)return;
 if(status?.online===true)NET.available=true;
 NET.count=validPlayerCount(status?.players)?status.players:null;
 netUi();
}
function netUi(){
 const connected=NET.on,connecting=Boolean(NET.socket)&&!connected;
 $('net').textContent=connecting?'Connecting…':connected?'Leave online campus':'Join online campus';
 $('net').setAttribute('aria-pressed',String(connected));
 $('netRow').hidden=!NET.available;
 const chip=$('netchip');
 chip.hidden=!NET.available||!st.wander||Boolean(st.leg);
 const count=connected?Math.max(1,NET.count??1):NET.count;
 chip.textContent=connecting?'Connecting…':connected?count+' online':count?'Join · '+count+' online':'Join online';
 const action=connecting?'Cancel connection':connected?'Leave online campus':'Join online campus';
 chip.title=action;
 chip.setAttribute('aria-label',count===null||connecting?action:action+', '+count+' online');
 chip.setAttribute('aria-pressed',String(connected));
 $('bsky').disabled=connected||connecting;
 $('bsky').title=connected||connecting?'Online campus follows live Austin time':'Change time of day';
}
function netLeave(message,{retry=false}={}){
 if(!retry)NET.wanted=false;
 const socket=NET.socket;
 NET.socket=null;NET.on=false;NET.ready=false;NET.epoch=null;NET.nextClock=0;NET.clockDate=null;
 if(socket&&socket.readyState<2)socket.close();
 NET.lx=NET.ly=NET.lz=NET.sampleTime=null;
 NET.players.clear();NET.count=null;
 for(const id of NET.peers.keys())drop(id);
 chatClose();chatLog.replaceChildren();
 netUi();
 checkOnline();
 saveNow();
 if(message)toast(message,3);
}
function netToggle(){
 if(NET.socket){netLeave('You left the online campus.');return}
 if(!NET.available)return;
 netJoin();
}
function netJoin(){
 if(NET.socket||!['http:','https:'].includes(onlineURL.protocol))return;
 if(mode==='title')wander();
 if(!st.wander||st.leg){toast('Online campus is available in free roam.',3);return}
 skyMode(0);
 const url=new URL(onlineURL);
 url.protocol=url.protocol==='https:'?'wss:':'ws:';
 const socket=new WebSocket(url);
 NET.socket=socket;
 const started=performance.now();
 netUi();
 const timeout=setTimeout(()=>{if(NET.socket===socket&&!NET.on)netLeave('Could not connect to the online campus.',{retry:true})},8000);
 socket.addEventListener('close',()=>{
  clearTimeout(timeout);
  if(NET.socket===socket)netLeave(NET.on?'Online connection closed. Tap Join online to reconnect.':'Could not connect to the online campus.',{retry:true});
 });
 socket.addEventListener('message',event=>{
  if(NET.socket!==socket||typeof event.data!=='string'||event.data.length>100000)return;
  let packet;
  try{packet=JSON.parse(event.data)}catch{return}
  if(!packet||typeof packet!=='object')return;
  const now=performance.now();
  if(packet.type==='hello'&&Number.isFinite(packet.now)&&Array.isArray(packet.peers)&&!NET.on){
   clearTimeout(timeout);
   NET.epoch=packet.now-(started+now)/2;NET.nextClock=0;
   NET.available=true;NET.on=true;NET.wanted=true;NET.t=0;NET.nextPing=0;
   NET.count=validPlayerCount(packet.players)?packet.players:null;
   for(const peer of packet.peers)if(typeof peer.id==='string'&&peer.p)NET.players.set(peer.id,peer.p);
   netUi();netClock();netPresence();saveNow();toast('Online campus · live Austin time',3);
  }else if(packet.type==='pong'&&Number.isFinite(packet.now)&&packet.at===NET.lastPing){
   NET.epoch=packet.now-(packet.at+now)/2;NET.nextClock=0;
  }else if(packet.type==='state'&&typeof packet.id==='string'&&packet.p){
   NET.players.set(packet.id,packet.p);
  }else if(packet.type==='presence'&&NET.on&&validPlayerCount(packet.players)){
   NET.count=packet.players;netUi();
  }else if(packet.type==='leave'){
   NET.players.delete(packet.id);drop(packet.id);
   if(validPlayerCount(packet.players)){NET.count=packet.players;netUi()}
  }else if(packet.type==='chat'&&NET.on&&typeof packet.id==='string'){
   chatIn(packet.id,cleanName(packet.name),packet.text,NET.peers.get(packet.id));
  }
 });
}
function netClock(){
 if(!NET.socket)return;
 if(mode==='title'||!st.wander||st.leg){netLeave();return}
 const now=performance.now();
 if(now<(NET.nextClock||0))return;
 NET.nextClock=now+200;
 const clock=austinDate(NET.epoch===null?Date.now():now+NET.epoch);
 st.clock=clock.min;NET.clockDate=clock.ds;
}
function netSend(message){
 const socket=NET.socket;
 if(!NET.on||socket?.readyState!==WebSocket.OPEN||socket.bufferedAmount>8192)return false;
 try{socket.send(JSON.stringify(message));return true}catch{return false}
}
$('net').onclick=netToggle;
$('netchip').onclick=netToggle;
checkOnline();
setInterval(()=>{if(!document.hidden&&!NET.socket)checkOnline()},15000);
function netOnReturn(){
 if(document.hidden||NET.socket)return;
 if(NET.wanted&&st.wander&&mode!=='title'&&!st.leg)netJoin();
 else checkOnline();
}
document.addEventListener('visibilitychange',netOnReturn);
addEventListener('online',netOnReturn);
const cleanName=s=>{const n=cleanName0(s);return CLEAN.bad(n)||CLEAN.priv(n)?'Student':n};const cleanName0=s=>String(s??'').slice(0,60).replace(/[^\p{L}\p{N} .'-]/gu,'').trim().slice(0,18)||'Student';
let _halo=null;const haloT=()=>_halo||(_halo=canvas(128,128,(g,w,h)=>{const q=g.createRadialGradient(64,64,6,64,64,64);q.addColorStop(0,'rgba(255,255,255,.95)');q.addColorStop(.35,'rgba(255,255,255,.45)');q.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=q;g.fillRect(0,0,w,h)}));
function avatar(){const bd=makeBody(),g=bd.g,L=bd.L,R=bd.R;const c=document.createElement('canvas');c.width=256;c.height=64;const tx=new T.CanvasTexture(c);tx.colorSpace=T.SRGBColorSpace;const s=new T.Sprite(new T.SpriteMaterial({map:tx,transparent:true,depthTest:false,fog:false}));s.position.y=2.25;s.scale.set(1.5,.375,1);g.add(s);const hal=new T.Sprite(new T.SpriteMaterial({map:haloT(),color:'#19e3ff',transparent:true,depthWrite:false,blending:T.AdditiveBlending,fog:false,opacity:.75}));hal.position.y=1.05;hal.scale.set(3.1,3.7,1);hal.renderOrder=8;g.add(hal);const rg=new T.Mesh(ringG,new T.MeshBasicMaterial({color:'#19e3ff',fog:false}));rg.rotation.x=Math.PI/2;rg.position.y=.08;g.add(rg);const pil=new T.Mesh(new T.CylinderGeometry(.16,.5,16,10,1,true),new T.MeshBasicMaterial({color:'#19e3ff',transparent:true,opacity:.16,depthWrite:false,side:T.DoubleSide,fog:false,blending:T.AdditiveBlending}));pil.position.y=10;g.add(pil);scene.add(g);return{g,hal,rg,pilG:pil.geometry,L,R,A:bd.A,B:bd.B,bd,lk:'',c,tx,s,b:bubble('#15233f'),x:0,y:0,z:0,yaw:0,ph:0,nm:null,et:0,bt:0}}
function drop(id){const a=NET.peers.get(id);if(!a)return;scene.remove(a.g);scene.remove(a.b.s);a.tx.dispose();a.b.tx.dispose();a.b.s.material.dispose();a.s.material.dispose();a.hal.material.dispose();a.rg.material.dispose();a.g.traverse(o=>{if(o.geometry&&o.geometry===a.pilG)o.geometry.dispose()});for(const k in a.bd.mt)a.bd.mt[k].dispose();NET.peers.delete(id)}
const num=(v,a,b)=>typeof v==='number'&&isFinite(v)?clamp(v,a,b):null;
function netPresence(){
 const x=me.x,y=me.y,z=me.z,now=performance.now();
 const seconds=Math.max(.08,(now-(NET.sampleTime??now))/1000);
 const vx=(x-(NET.lx??x))/seconds,vz=(z-(NET.lz??z))/seconds;
 const moving=Math.hypot(x-(NET.lx??x),z-(NET.lz??z))+Math.abs(y-(NET.ly??y))>.015;
 Object.assign(NET,{lx:x,ly:y,lz:z,sampleTime:now});
 NET.t=moving?.1:.45;
 const n=cleanName($('name').value);
 NET.ready=netSend({type:'state',p:ins?{h:1,n}:{
  x:+x.toFixed(2),y:+y.toFixed(2),z:+z.toFixed(2),a:+me.yaw.toFixed(2),
  vx:Math.abs(vx)<=70?+vx.toFixed(1):0,vz:Math.abs(vz)<=70?+vz.toFixed(1):0,n,l:LOOK,e:NET.e,t:NET.et,
 }})||NET.ready;
}
function netTick(dt){
 if(!NET.on)return;
 NET.t-=dt;if(NET.t<0)netPresence();
 const now=performance.now();
 if(now>=NET.nextPing){
  NET.lastPing=now;NET.nextPing=now+15000;
  netSend({type:'ping',at:now});
 }
 const seen=new Set();
 for(const [id,p] of NET.players){
  if(p.h)continue;
  const x=num(p.x,X0,X1),y=num(p.y,-50,350),z=num(p.z,Z0,Z1),yaw=num(p.a,-1e4,1e4);
  if(x===null||y===null||z===null)continue;
  if(seen.size>=(touch?18:47))continue;
  seen.add(id);
  let a=NET.peers.get(id);
  if(!a){a=avatar();a.x=x;a.y=y;a.z=z;NET.peers.set(id,a)}
  const nm=a.nmT>time?a.nm:cleanName(p.n);if(!(a.nmT>time))a.nmT=time+1;if(nm!==a.nm){a.nm=nm;const g=a.c.getContext('2d');g.clearRect(0,0,256,64);g.fillStyle='rgba(8,40,58,.92)';g.fillRect(8,8,240,48);g.strokeStyle='#19e3ff';g.lineWidth=4;g.strokeRect(8,8,240,48);g.fillStyle='#fff';g.font='700 28px "Public Sans",Arial';g.textAlign='center';g.textBaseline='middle';g.fillText(nm,128,33,228);a.tx.needsUpdate=true}if(!(a.lkT>time)){a.lkT=time+.5;const l=cleanLook(p.l),kk=JSON.stringify(l);if(kk!==a.lk){a.lk=kk;a.bd.set(l)}}
  /* dead reckoning: carry on at their last speed until the next update lands, then ease out the error */
  if(x!==a.rx||z!==a.rz){a.rx=x;a.rz=z;a.rt=time;a.vx=num(p.vx,-70,70)||0;a.vz=num(p.vz,-70,70)||0}const age=Math.min(.3,Math.max(0,time-(a.rt??time))),still=time-(a.rt??time)>.6,tx2=x+(still?0:a.vx*age),tz2=z+(still?0:a.vz*age),far=Math.hypot(tx2-a.x,tz2-a.z)>25,k=far?1:1-Math.exp(-dt*16),ox=a.x,oz=a.z;a.x=lerp(a.x,tx2,k);a.y=lerp(a.y,y,far?1:1-Math.exp(-dt*12));a.z=lerp(a.z,tz2,k);let d=(yaw??0)-a.yaw;d=Math.atan2(Math.sin(d),Math.cos(d));a.yaw+=d*k;const sp=Math.hypot(a.x-ox,a.z-oz);a.ph+=sp*1.25;const sw=sp>.005?Math.sin(a.ph)*.8:0;a.L.rotation.x=sw;a.R.rotation.x=-sw;a.g.position.set(a.x,a.y,a.z);a.A.rotation.set(-sw*.9,0,0);a.B.rotation.set(sw*.9,0,0);a.g.rotation.set(0,-a.yaw,0);a.g.visible=!ins;{const k=calm?1:1+Math.sin(time*3.2)*.12;a.hal.scale.set(3.1*k,3.7*k,1);a.rg.scale.set(k,k,1)}a.s.visible=SET.n.names!==false;
  if(typeof p.t==='number'&&isFinite(p.t)&&p.t!==a.et&&!(a.emL>time)){a.emL=time+.7;if(a.et&&EMOTES[p.e|0]){write(a.b,EMOTES[p.e|0][2]);a.bt=3.5;a.em=EMOTES[p.e|0];a.emt=0}a.et=p.t||1}if(a.em){a.emt+=dt;if(a.emt>a.em[3]||sp>.04)a.em=null;else poseEmote(a,a.em[0],a.emt,a.g)}a.bt-=dt;a.b.s.visible=a.bt>0&&!ins;a.b.s.position.set(a.x,a.y+2.75,a.z);if(a.bt>0)fitB(a.b)}
  for(const id of NET.peers.keys())if(!seen.has(id))drop(id);
}
