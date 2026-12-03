/* ---------- input ---------- */
const key={};let drag=null,stick=null,sv=[0,0];
function release(){for(const k in key)key[k]=false;stick=null;sv=[0,0];$('stick').hidden=true;if(document.pointerLockElement)document.exitPointerLock()}
addEventListener('keydown',e=>{if(/INPUT|SELECT|TEXTAREA/.test(e.target.tagName))return;const k=e.key.toLowerCase();if(e.metaKey&&k!=='meta'){for(const q in key)key[q]=false;return}if(k==='escape'){if(!$('settings').hidden)closeSettings();else if(!$('rooms').hidden)closeRooms();else if(!$('big').hidden)closeMap();else if(!$('plan').hidden)closePlan();else pause();return}
  const A=KB.acts(k);if(mode!=='play'&&!(A.includes('map')&&!$('big').hidden&&!pickMode))return;if(['arrowup','arrowdown','arrowleft','arrowright',' '].includes(k))e.preventDefault();
  key[k]=true;if(e.repeat)return;if(A.includes('scooter'))useScooter();if(A.includes('jump'))jump();if(A.includes('inside')&&act&&act[0][0]==='E')act[1]();if(A.includes('speed'))fastBtn();if(A.includes('tod'))skyCycle();if(A.includes('fly'))flyBtn();if(k==='[')nudgeGoogle(-.5);if(k===']')nudgeGoogle(.5);if(A.includes('hook'))hookEm();if(A.includes('rooms')&&!ins){const b=nearBuilding();if(b)openRooms(b);else toast('No classroom building close by.',1.6)}for(let n=0;n<6;n++)if(A.includes('e'+n))emote(n);if(A.includes('fun'))openFun();if(A.includes('stadium')&&Math.hypot(me.x-FC[0],me.z-FC[1])<170)STAD.toggle();if(A.includes('map'))$('big').hidden?openMap():closeMap();if(A.includes('pause'))pause();if(A.includes('camNext'))camCycle();if(A.includes('camFirst'))camFirstToggle();if(A.includes('camSwap'))camSwap()});
addEventListener('keyup',e=>{key[e.key.toLowerCase()]=false});addEventListener('blur',()=>{for(const k in key)key[k]=false});
document.addEventListener('visibilitychange',()=>{if(document.hidden)pause()});
const cv=$('gl');
cv.addEventListener('contextmenu',e=>e.preventDefault());
cv.addEventListener('pointerdown',e=>{if(mode!=='play'||e.pointerType==='mouse'&&e.button!==0)return;cv.setPointerCapture(e.pointerId);if(e.pointerType!=='mouse'&&e.clientX<innerWidth*.45&&!stick){stick={id:e.pointerId,x:e.clientX,y:e.clientY};const s=$('stick');s.hidden=false;s.style.left=e.clientX-55+'px';s.style.top=e.clientY-55+'px';s.firstChild.style.transform=''}
  else if(!drag)drag={id:e.pointerId,x:e.clientX,y:e.clientY,sx:e.clientX,sy:e.clientY,t:performance.now()}});
cv.addEventListener('pointermove',e=>{if(stick&&e.pointerId===stick.id){let dx=(e.clientX-stick.x)/45,dy=(e.clientY-stick.y)/45;const m=Math.hypot(dx,dy);if(m>1){dx/=m;dy/=m}sv=[dx,dy];$('stick').firstChild.style.transform=`translate(${dx*33}px,${dy*33}px)`;return}
  if(document.pointerLockElement===cv){look(e.movementX,e.movementY);return}if(drag&&e.pointerId===drag.id){look((e.clientX-drag.x)*1.6,(e.clientY-drag.y)*1.6);drag.x=e.clientX;drag.y=e.clientY}});
const up=e=>{if(stick&&e.pointerId===stick.id){stick=null;sv=[0,0];$('stick').hidden=true}if(drag&&e.pointerId===drag.id){const d=drag;drag=null;if(e.type==='pointerup'&&mode==='play'&&!ins&&performance.now()-d.t<350&&Math.hypot(e.clientX-d.sx,e.clientY-d.sy)<6){const k=pickBuilding(e.clientX,e.clientY);if(k)openRooms(k)}}};cv.addEventListener('pointerup',up);cv.addEventListener('pointercancel',up);
function look(x,y){camYaw+=x*.0028*SET.c.sens;camPitch=clamp(camPitch+y*.002*SET.c.sens*(SET.c.invY?-1:1),-1.25,camView==='first'?1.2:1.1);lastLook=time}
function openMap(){if(mode!=='play')return;mode='map';release();$('bigdir').hidden=false;$('maph').textContent='Tap anywhere to drop a pin';view.x=outP().x;view.z=outP().z;view.s=1.4;bigMap();pinCard();$('big').hidden=false;$('bigx').focus()}function closeMap(){$('big').hidden=true;if(pickMode){const f=pickMode;pickMode=null;f(null);return}if(mode==='map')mode='play'}
$('mini').onclick=$('bmap').onclick=openMap;$('bigx').onclick=closeMap;$('bpause').onclick=pause;
$('bsnd').onclick=()=>{snd=!snd;store.set('snd',snd);$('bsnd').setAttribute('aria-pressed',snd);$('wave').style.display=snd?'':'none'};$('wave').style.display=snd?'':'none';
$('start').onclick=begin;$('wander').onclick=()=>{wander();saveNow()};$('myweek').onclick=()=>openPlan();$('prompt').onclick=()=>act?act[1]():useScooter();$('bfast').onclick=()=>fastBtn(5);$('bfast2').onclick=()=>fastBtn(2);$('bfly').onclick=()=>flyBtn();$('bjump').onclick=jump;$('bjump').hidden=!touch||MOB;
let act=null;function jump(){if(mode!=='play')return;if(st.wings>0&&!ins){me.vy=8;me.air=true;blip(340,.06);return}if(!me.air){me.vy=st.moon>0||SET.p.lowG?13.5:6.4;me.air=true;blip(260,.08)}}function fastBtn(n){st.fast=typeof n==='number'?(st.fast===n?0:n):({0:2,2:5,5:0})[st.fast||0];speedUi();if(st.fast&&st.leg)st.tele=true}
function speedUi(){$('bfast2').setAttribute('aria-pressed',st.fast===2);$('bfast').setAttribute('aria-pressed',st.fast===5);$('bfly').setAttribute('aria-pressed',!!st.fly)}
function flyBtn(){if(mode!=='play')return;if(!SET.p.fly){toast('Flying is turned off in Settings.',1.6);return}if(ins){toast('You can fly once you are outside.',1.8);return}st.fly=!st.fly;if(st.fly){st.ride=0;me.sc.visible=false;me.air=true;me.vy=0;me.y+=1.2;if(st.leg)st.tele=true;toast(touch?'Flying. Hold Jump to rise. Tap Fly to come down.':'Flying. Space to rise, C to sink, V to stop.',3)}speedUi()}
/* standing height: ground, decks, or a roof you came down on */
const standY=(x,z,y)=>{const g=floorAt(x,z,y===undefined?1e3:y+.3),r=hAt(x,z);return r>-90&&y!==undefined&&y>=r-.9?Math.max(g,r):g};let upHold=false;
const wallAt=(x,z,r,y)=>{const i=Math.floor(x/CS),j=Math.floor(z/CS);for(let u=-1;u<=1;u++)for(let v=-1;v<=1;v++){const l=segs.get((i+u)*4096+j+v);if(l)for(const s of l)if(segDist(x,z,s)[0]<r){const h=Math.max(hAt(x,z),hAt(x+1.6,z),hAt(x-1.6,z),hAt(x,z+1.6),hAt(x,z-1.6));if(h<-90||h>y-.2)return true}}return false};
$('bjump').addEventListener('pointerdown',()=>upHold=true);for(const e of['pointerup','pointercancel','pointerleave'])$('bjump').addEventListener(e,()=>upHold=false);
let nearSc=null;function useScooter(){if(mode!=='play')return;if(st.ride>0){st.ride=0;me.sc.visible=false;return}if(nearSc){st.fly=false;speedUi();nearSc.cd=40;st.ride=26;me.sc.visible=true;blip(520)}}

/* ---------- frame ---------- */
function shaded(x,z,d){if(d.y<.03)return true;const k=gi(x,z);if(k>=0&&can[k])return true;const y0=Y(x,z)+1.2;for(let t=1.5;t<90;t+=2){const X=x+d.x*t,Z=z+d.z*t,h=y0+d.y*t,q=gi(X,Z);if(q<0)break;if(hgt[q]>h)return true;if(can[q]){const e=h-Y(X,Z);if(e>2.6&&e<can[q])return true}}return false}
const cp=new T.Vector3();let frameN=0;
function tick(dt){
  time+=dt;
  netClock();
  const sd=sunAt(mode==='title'?9.6*60:st.clock);
  if(mode==='play'){
    let ix=0,iz=0;if(KB.held('fwd'))iz--;if(KB.held('back'))iz++;if(KB.held('left'))ix--;if(KB.held('right'))ix++;ix+=sv[0];iz+=sv[1];
    const mag=Math.min(1,Math.hypot(ix,iz)),run=(KB.held('run')||(stick&&mag>.93))&&st.cool>0&&!st.hot;
    let top=st.ride>0?18:run?12.5:7;if(st.boost>0)top*=st.bk||1.3;if(st.slow>0)top=2.5;if(st.hot&&st.ride<=0)top=Math.min(top,5);
    if(st.fly)top=Math.max(top,15);if(st.fast){top*=st.fast;if(st.leg)st.tele=true}if(ins)top=Math.min(top,9);me.v=lerp(me.v,mag?top*mag:0,1-Math.exp(-dt*9));
    if(mag>.05){const t=Math.atan2(ix,-iz)+camYaw;let d=t-me.yaw;d=Math.atan2(Math.sin(d),Math.cos(d));me.yaw+=d*(1-Math.exp(-dt*11));
      if(time-lastLook>1.2&&ix){let q=me.yaw-camYaw;q=Math.atan2(Math.sin(q),Math.cos(q));camYaw+=clamp(q,-1,1)*dt*1.5}}
    const n=Math.ceil(me.v*dt/.25)||1,ox=me.x,oz=me.z;for(let i=0;i<n;i++){const px=me.x,pz=me.z;me.x+=Math.sin(me.yaw)*me.v*dt/n;me.z-=Math.cos(me.yaw)*me.v*dt/n;if(ins){insCollide();continue}{const r=hAt(me.x,me.z),r0=hAt(px,pz);if(st.fly||r0>-90&&me.y>=r0-.9){/* in the air or up on a roof: only a wall taller than you stops you */if(r>-90&&r>me.y+.45){const nx=me.x,nz=me.z;const bl=(x,z)=>{const h=hAt(x,z);return h>-90&&h>me.y+.45};if(!bl(nx,pz))me.z=pz;else if(!bl(px,nz))me.x=px;else{me.x=px;me.z=pz}}me.x=clamp(me.x,westWalkBound(me.z,30),X1-30);me.z=clamp(me.z,Z0+30,Z1-30);continue}}collide(me);
      const g0=floorAt(px,pz,me.y),lim=(x,z)=>floorAt(x,z,me.y+.1)-Math.max(g0,me.air?me.y:g0)>.34;if(lim(me.x,me.z)){const nx=me.x,nz=me.z;if(!lim(nx,pz))me.z=pz;else if(!lim(px,nz))me.x=px;else{me.x=px;me.z=pz}}}
    const moved=Math.hypot(me.x-ox,me.z-oz);st.dist+=moved;const pp=Math.floor(me.ph/Math.PI);me.ph+=moved*(st.ride>0?0:1.25);if(Math.floor(me.ph/Math.PI)!==pp)step();
    if(mag>.05&&moved>0)playCounter.move(moved);
    st.slow-=dt;st.boost-=dt;st.moon-=dt;st.freeze-=dt;st.chill-=dt;st.wings-=dt;st.bless-=dt;if(st.chill>0){st.cool=100;st.hot=false}if(st.ride>0){st.ride-=dt;if(st.ride<=0){me.sc.visible=false;toast('The scooter battery died.')}}
    st.shade=ins?true:shaded(me.x,me.z,sd);const heatk=.55+sd.y*.6;
    st.cool=clamp(st.cool+dt*(st.shade?(run?1.5:9):(run?-5.2:mag?-1.8:-1.2)*heatk),0,100);if(st.cool<=0&&!st.hot){st.hot=true;toast('You overheated. Find shade or water.');blip(140,.4)}if(st.cool>28)st.hot=false;
    if(!NET.socket&&!(st.freeze>0))st.clock+=st.rate*dt;if(st.wander&&st.clock>=1440)st.clock-=1440;
    nearSc=null;if(!ins)for(const i of items){i.cd-=dt;if(!SET.p.powerups&&i.k!=='scooter'){i.g.visible=false;continue}i.g.visible=i.cd<=0;if(i.cd>0)continue;i.mesh.rotation.y+=dt*1.2;const d=Math.hypot(i.x-me.x,i.z-me.z)+(me.y!==undefined&&Math.abs(me.y-i.g.position.y)>3?99:0);
      if(i.k==='scooter'){if(d<2.600&&st.ride<=0)nearSc=i}else if(d<1.9&&POW[i.k]){i.cd=POW[i.k][0];toast(POW[i.k][1](),2.4);chime([520,660,780])}}
    const eerGuide=$('beer-guide');
    if(eerGuide.hidden===Boolean(ins?.eer))eerGuide.hidden=!ins?.eer;
    act=ins?insTick():null;if(!ins&&!st.leg)for(const f of[typeof capAct==='function'?capAct:0,typeof gymAct==='function'?gymAct:0,typeof dormAct==='function'?dormAct:0,typeof museumAct==='function'?museumAct:0,typeof smokeyAct==='function'?smokeyAct:0,typeof bandAct==='function'?bandAct:0])if(!act&&f)try{act=f()||null}catch{}if(!act&&!ins)act=spotAct();if(ins)nearSc=null;if(!act&&!ins&&!st.leg&&!st.guide)for(const k in targets){const b=targets[k].b;if(!b.door||Math.abs(b.cx-me.x)>170||Math.abs(b.cz-me.z)>170)continue;if((b.doors||[b.door]).some(d=>Math.abs(d[0]-me.x)<4.5&&Math.abs(d[1]-me.z)<4.5&&Math.hypot(d[0]-me.x,d[1]-me.z)<4&&Math.abs((d[2]??me.y)-me.y)<5)){act=['E  Go inside '+k,()=>enter(k)];break}}
    if(!act&&!ins&&!st.leg){if(onField(me.x,me.z)){const t=TUN.find(t=>Math.hypot(t.x-me.x,t.z-me.z)<5);if(t)act=['E  Leave the field',()=>{const g=GATES.slice().sort((a,b)=>Math.hypot(a.x-t.x,a.z-t.z)-Math.hypot(b.x-t.x,b.z-t.z))[0];place({x:g.x,z:g.z},Math.atan2(g.x-FC[0],-(g.z-FC[1])));toast(g.n+'.',1.5)}]}else{const g=GATES.find(g=>Math.hypot(g.x-me.x,g.z-me.z)<6);if(g)act=['E  Go onto the field',()=>{const t=TUN.slice().sort((a,b)=>Math.hypot(a.x-g.x,a.z-g.z)-Math.hypot(b.x-g.x,b.z-g.z))[0];st.ride=0;me.sc.visible=false;place({x:t.x+t.nx*2,z:t.z+t.nz*2},Math.atan2(t.nx,-t.nz));toast('You are on the field at DKR. Press G for game day.',3.5);chime([392,523,659,784])}]}}
    if(!act&&!ins&&rivalNear())act=['Q  Hook ’em',hookEm];
    $('prompt').hidden=!(act||nearSc);if(act)$('prompt').textContent=touch?act[0].slice(3):act[0];else if(nearSc)$('prompt').textContent=touch?'Take the scooter':'F  Take the scooter';
    if(ins){$('dist').textContent='Floor '+ins.n;$('bell').textContent=''}else if(st.leg){const d=polyDist(st.leg.t.b,me.x,me.z),left=st.leg.h-st.clock;if(d<2.2)arrive(false);else if(left<-10)arrive(true);
      const s=Math.abs(left),e=$('bell');e.textContent=(left<0?'+':'')+Math.floor(s)+':'+String(Math.floor(s%1*60)).padStart(2,'0');e.classList.toggle('late',left<0);
      if(left<0&&!st.leg.rang){st.leg.rang=true;toll(2);toast('Class has started.')}
      $('dist').textContent=year==='Senior'?'':Math.round(d*3.281)+' ft'}
    else if(st.guide)guideTick();
    else{$('bell').textContent='';$('dist').textContent='landmarks found';for(const l of SPOTS)if(!st.seen.has(l.n)&&Math.hypot(l.x-me.x,l.z-me.z)<13){st.seen.add(l.n);hud();toast(l.n+'. '+l.f,6);chime([523,659,784]);if(st.seen.size===SPOTS.length)setTimeout(()=>toast('You found every landmark on campus.',6),6200)}}
    $('clock').textContent=fmt(st.clock);$('merc').style.height=100-st.cool+'%';$('shade').textContent=st.hot?'Overheated':st.shade?'In the shade':'In the sun';
    $('buff').textContent=[st.luck&&'Lucky',st.bless>0&&'Bevo’s blessing '+Math.ceil(st.bless)+'s',st.boost>0&&'Fast '+Math.ceil(st.boost)+'s',st.moon>0&&'Moon boots '+Math.ceil(st.moon)+'s',st.wings>0&&'Wings '+Math.ceil(st.wings)+'s',st.freeze>0&&'Clock stopped '+Math.ceil(st.freeze)+'s',st.chill>0&&'Heatproof '+Math.ceil(st.chill)+'s',st.ride>0&&'Scooter '+Math.ceil(st.ride)+'s',st.slow>0&&'Slowed down'].filter(Boolean).join(', ');
    if(!ins&&SET.d.mini!==false&&(!touch||(frameN=(frameN+1)|0)%2===0))mini();
  }
  if((tt-=dt)<0)$('toast').classList.remove('on');
  if(mode==='play'&&!ins){if(SET.p.rivals)tickRivals(dt);if(SET.p.chat)tickChat(dt);chimeTick()}if((mode==='title'||mode==='play')&&!ins){tickNpc(dt);tickZany(dt);if(SET.p.traffic)tickTraffic(dt);tickCritters(dt);jets(dt)}
  if(!ins&&!GOO.on){const tx=mode==='title'?cam.position.x:me.x,tz=mode==='title'?cam.position.z-60:me.z;treeTick(tx,tz);terrTick(tx,tz);grassTick(tx,tz)}
  /* pose */
  const sw=st.ride>0?0:Math.sin(me.ph)*Math.min(1,me.v/6)*.95;me.g.visible=mode!=='title';const gy=ins?0:standY(me.x,me.z,me.y);if(st.fly&&!ins&&mode==='play'&&me.y!==undefined){const uv=(KB.held('rise')||upHold?1:0)-(KB.held('sink')||key.control?1:0);me.vy=lerp(me.vy||0,uv*11*(st.fast?1+st.fast*.35:1),1-Math.exp(-dt*6));me.y=clamp(me.y+me.vy*dt,gy+.05,gy<me.y?260:gy+260);me.air=true}if(me.y===undefined)me.y=gy;if(mode==='play'&&!(st.fly&&!ins)){if(me.air||me.y-gy>.9||st.wings>0&&KB.held('jump')&&!ins){me.air=true;if(st.wings>0&&KB.held('jump')&&!ins)me.vy=Math.min(9,(me.vy||0)+26*dt);me.vy=(me.vy||0)-(st.wings>0?9:st.moon>0||SET.p.lowG?11:19)*dt;if(me.y>gy+55)me.vy=Math.min(me.vy,0);if(st.wings>0)me.vy=Math.max(me.vy,-4);me.y+=me.vy*dt;if(me.y<=gy){me.y=gy;me.air=false;me.vy=0}}else{me.y=lerp(me.y,gy,1-Math.exp(-dt*24));if(gy-me.y>3)me.y=gy}}if(ins&&me.y>0){const c=(ins.hi||3.1)-2.06;if(me.y>c){me.y=Math.max(0,c);if((me.vy||0)>0)me.vy=0}}me.g.position.set(me.x,me.y+(st.ride>0?.18:Math.abs(Math.sin(me.ph))*.06*Math.min(1,me.v/3)),me.z);me.g.rotation.y=-me.yaw;const fl=st.fly&&!ins;me.g.rotation.x=0;if(fl)me.g.rotation.order='YXZ';me.g.rotation.x=fl?-Math.min(1.15,me.v/16):0;me.L.rotation.x=fl?.12:sw;me.R.rotation.x=fl?-.06:-sw;me.A.rotation.x=fl?2.7:st.ride>0?1.1:-sw*.9;me.B.rotation.x=fl?2.7:st.ride>0?1.1:sw*.9;me.sc.position.y=-.18;funPose(dt);
  /* camera */
  if(mode==='title'){const a=reduced()?.25:Math.sin(time*.05)*.55;me.x=0;me.z=150;cam.position.set(-10+Math.sin(a)*235,64,10+Math.cos(a)*235);cam.lookAt(-50,70,0)}
  else{const vw=camView,fp=vw==='first',L=(st.fly?9:st.ride>0?7:st.fast?7.5:5.4)*SET.d.camDist*(vw==='far'?1.9:vw==='shoulder'?.85:1),hy=1.9;let best=L;const pe=clamp(camPitch+(vw==='far'?.16:0),-.25,1.3),sx=-Math.sin(camYaw)*Math.cos(pe),sz=Math.cos(camYaw)*Math.cos(pe),sy=Math.sin(pe);
    if(fp){const cp2=camPitch,hx=Math.sin(camYaw),hz=-Math.cos(camYaw);cp.set(me.x+hx*.2,me.y+(ins?1.6:1.68)+(st.ride>0?.2:0),me.z+hz*.2);cam.position.copy(cp);cam.lookAt(cp.x+hx*Math.cos(cp2),cp.y-Math.sin(cp2),cp.z+hz*Math.cos(cp2));me.g.visible=false}
    else{
    if(ins){for(let t=.4;t<=Math.min(L,3.6);t+=.2){const X=me.x+sx*t,Z=me.z+sz*t;best=t;if(ins.segs.some(a=>segDist(X,Z,a)[0]<.28)||hy+sy*t>(ins.hi||3.1)||hy+sy*t<.3){best=Math.max(.5,t-.25);break}}}else for(let t=.6;t<=L;t+=.3)if(Math.max(hAt(me.x+sx*t,me.z+sz*t),Y(me.x+sx*t,me.z+sz*t)+.2)>me.y+hy+sy*t){best=Math.max(.8,t-.7);break}
    if(best<1.9)me.g.visible=false;
    if(!ins&&!fp&&!st.fly){/* walls by distance, not by the 2 m grid */for(let t=.3;t<=best;t+=.22){const X=me.x+sx*t,Z=me.z+sz*t,y=me.y+hy+sy*t;if(wallAt(X,Z,.34,y)){best=Math.max(.55,t-.28);break}}if(best<1.9)me.g.visible=false}
    let ox=0,oz=0;if(vw==='shoulder'){const q=camSide*(ins?.5:1.05),qx=Math.cos(camYaw)*q,qz=Math.sin(camYaw)*q,X=me.x+sx*best+qx,Z=me.z+sz*best+qz;if(ins?!ins.segs.some(a=>segDist(X,Z,a)[0]<.28):hAt(X,Z)<me.y+hy+sy*best-.3){ox=qx;oz=qz}}
    cp.set(me.x+sx*best+ox,Math.max(ins?.3:Y(me.x+sx*best,me.z+sz*best)+.6,me.y+hy+sy*best),me.z+sz*best+oz);cam.position.lerp(cp,cam.position.distanceTo(cp)>30?1:1-Math.exp(-dt*16));const up=-.25-camPitch;/* past level, the camera stays put and tilts up */if(up>0){const el=.2+up*1.25,q=cam.position;cam.lookAt(q.x+Math.sin(camYaw)*Math.cos(el)*10,q.y+Math.sin(el)*10,q.z-Math.cos(camYaw)*Math.cos(el)*10)}else cam.lookAt(me.x+Math.sin(camYaw)*1.5+ox*.4,me.y+hy,me.z-Math.cos(camYaw)*1.5+oz*.4)}}
  const fx=mode==='title'?0:Math.round(me.x/4)*4,fz=mode==='title'?60:Math.round(me.z/4)*4;const sy0=mode==='title'?30:Math.round(me.y/4)*4;skyTick(dt,sd);sun.target.position.set(fx,sy0,fz);sun.position.set(fx+SKY.ld.x*260,sy0+SKY.ld.y*260,fz+SKY.ld.z*260);
    sky.position.copy(cam.position);clouds.position.set(cam.position.x,0,cam.position.z);if(!reduced())clouds.rotation.y+=dt*.002;
  if(!ins)for(const s of signs){const d=s.position.distanceTo(cam.position);s.visible=SET.d.signs&&mode!=='title'&&d<190;s.scale.set(d*.055,d*.0206,1)}
  STAD.t.value=time;if(MOB)mobTick();saveTick(dt);if(!ins)try{cullTick(dt)}catch{}for(const f of[typeof gymTick==='function'?gymTick:0,typeof dormTick==='function'?dormTick:0,typeof bandTick==='function'?bandTick:0,typeof smokeyTick==='function'?smokeyTick:0])if(f)try{f(dt)}catch{}if(typeof bedsTick==='function'&&!ins)try{bedsTick(me.x,me.z)}catch{}if(typeof lacrosseTick==='function'&&!ins)try{lacrosseTick(dt);laxTalk(dt)}catch{}if(typeof TEXASROAD!=='undefined'&&TEXASROAD.mesh)TEXASROAD.mesh.visible=SET.d.txl!==false;infoTick(dt);chatTick(dt);if(typeof holidayTick==='function')try{holidayTick(dt)}catch{}setTick(dt);try{netTick(dt)}catch{netLeave('Online connection closed.')}if(!ins)gTick(dt);ren.render(ins?ins.scene:scene,cam);
}
function size(){const w=innerWidth,h=innerHeight;ren.setSize(w,h,false);cam.aspect=w/h;cam.fov=SET.d.fov+(w<h?12:0);cam.updateProjectionMatrix()}addEventListener('resize',size);size();
await loading?.phase(96,'Rendering the campus…');
let last=performance.now(), firstFrame=true;
ren.setAnimationLoop(t=>{
  const dt=Math.min(.05,Math.max(0,(t-last)/1000));
  last=t;
  if(!firstFrame){tick(dt);return}
  try{
    tick(dt);
    firstFrame=false;
    loading?.ready();
    const directoryPlace=new URLSearchParams(location.search).get('place');
    if(directoryPlace)openDirectory('all',directoryPlace);
    else if(!location.hash)resumeActiveWander();
    if(terrainPreview&&!touch){
      // Let the cover paint and accept input before downloading and uploading the large texture.
      setTimeout(()=>{
        if(window.requestIdleCallback)requestIdleCallback(loadTerrainDetail,{timeout:5000});
        else loadTerrainDetail();
      },1500);
    }
  }catch(error){
    ren.setAnimationLoop(null);
    loading?.fail('The 3D campus could not start.');
    console.error(error);
  }
});
$('start').textContent='Random day';$('myweek').textContent=plan.items.length?'Open my week':'Build my week';$('start').disabled=$('wander').disabled=$('myweek').disabled=false;
window.__pp={get DKRI(){return typeof DKRI==="undefined"?null:DKRI},get SMOKEY(){return SMOKEY},smokeyAct:()=>smokeyAct(),bldAt,arrive:(x,z,b)=>arrive(x,z,b),openTraditions:()=>openTraditions(),enterGym:k=>enterGym(k),enterDorm:k=>enterDorm(k),gymAct:()=>gymAct(),enterCapitol:()=>enterCapitol(),capAct:()=>capAct(),CAPDOORS,openDirectory:(c)=>openDirectory(c),saveNow,resumeSaved,store,LAXT,LAXF,FB,openFeedback,INFO,CLEAN,CHAT,chatIn,chatOpen,EMOTES,emote,FUN,openFun,openChar,openShare,closeFun,SLIGHTS,onRoadAt,CLEAR,inTrees,CREST,ways2:ways,flyBtn,cars,hcars,HWY,GARS,PARK,talkers,movers,HOUSES,POW,items,CAMEOS,BEVO,TABLES,openRooms,keyAt,pickBuilding,roomAt,loadRooms,visit,NET,rq,STAD,chat,TEAMS,LN,deal,hookEm2:hookEm,GATES,onField,FC,get TUN(){return TUN},GOO,googleMatrix,earthFrame,googleOn,googleOff,T,scene,get steep(){return steep},rivals,eyes,hookEm,LABS,streetAt,stops,pois,enter,leave,get ins(){return ins},floorAt,decks,SPEC,jump,fastBtn,Y,plan,parseSchedule,openPlan,teleport,blds,cam,aim(a){camYaw=a;lastLook=time},key,sun,scene,sunAt,shaded,hAt,st,me,nodes:good,targets,SPOTS,tick,place,near,arrive,ren,pathTo,get mode(){return mode},get npcs(){return npcs}};
})().catch(error=>{
  window.campusLoading?.fail('The 3D campus could not start.');
  console.error(error);
});
