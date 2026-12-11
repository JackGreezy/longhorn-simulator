/* ---------- Longhorn Rooms: date-aware scheduled conflicts ---------- */
let RDATA=window.ROOMDATA||null, roomRequest, nextRoomCheck=0;
const roomTerm=data=>data?.termCode||(data?.term==='Fall 2024'?'20249':'');
const roomDates=data=>data?.classDates||UT_TERMS[roomTerm(data)];
const dateCovered=(data,date)=>{
  const term=roomDates(data);
  return Boolean(term&&termIncludes(term,date)&&!term.breaks.some(([a,b])=>date>=a&&date<=b));
};
async function loadRooms(force=false){
  if(roomRequest)return roomRequest;
  if(!force&&Date.now()<nextRoomCheck)return RDATA;
  nextRoomCheck=Date.now()+SYNC_INTERVAL;
  roomRequest=(async()=>{
    try{
      if(location.protocol==='file:')throw Error('static');
      const response=await fetch('/api/campus-sync/rooms',{signal:AbortSignal.timeout(8000)});
      if(!response.ok)throw Error('offline');
      const data=await response.json();
      if(!data.b||!data.termCode)throw Error('invalid');
      RDATA=data;
      if(data.classDates)UT_TERMS[data.termCode]={...data.classDates,name:data.term};
      updateImportedCourses(data);
    }catch{
      if(!RDATA){
        try{
          const response=await fetch('rooms.json',{signal:AbortSignal.timeout(8000)});
          if(!response.ok)throw Error('offline');
          RDATA=await response.json();
        }catch{RDATA={term:'',b:{},fail:true};}
      }
    }
    return RDATA;
  })().finally(()=>{roomRequest=null});
  return roomRequest;
}
const austin=()=>{
  const now=campusStamp(new Date());
  return {date:now.date,d:DAYS.indexOf(planDay(now.date)),m:mins(now.time)};
};
/* Intervals are half-open, so a class ending at 10:00 releases the room at 10:00. */
function roomAt(ms,d,m){
  const t=ms.filter(q=>q[0]>>d&1).sort((a,b)=>a[1]-b[1]);
  const cur=t.filter(q=>q[1]<=m&&m<q[2]),nx=t.find(q=>q[1]>m);
  if(!cur.length)return {free:true,until:nx?nx[1]:null};
  let e=Math.max(...cur.map(q=>q[2]));
  for(const q of t)if(q[1]<=e&&q[2]>e)e=q[2];
  return {free:false,until:e,cur:cur[0]};
}
const roomKey=name=>String(name||'').trim().toLowerCase();
function roomActivity(date,exclude){
  const stamp=DAYS.indexOf(planDay(date));
  const byRoom=new Map();
  for(const item of [...itemsOn(date),...clubData.items.filter(item=>item.date===date)]){
    if(item.id===exclude||!item.loc||!item.room||mins(item.start)===null||mins(item.end)===null)continue;
    const key=item.loc+'|'+roomKey(item.room);
    const intervals=byRoom.get(key)||[];
    intervals.push([1<<stamp,mins(item.start),mins(item.end),item.name]);
    byRoom.set(key,intervals);
  }
  return byRoom;
}
function inspectRoom(data,date,building,room,minute,activities){
  const ms=data?.b?.[building]?.[room]||[];
  const scheduled=dateCovered(data,date)?ms:[];
  const d=DAYS.indexOf(planDay(date));
  const known=activities.get(building+'|'+roomKey(room))||[];
  return roomAt([...scheduled,...known],d,minute);
}
function roomChoiceStatus(item,date,activities){
  if(!item.roomByDate?.[date]||!RDATA)return '';
  if(!dateCovered(RDATA,date))return 'Room availability could not be rechecked for this date.';
  const s=inspectRoom(RDATA,date,item.loc,item.room,mins(item.start),activities);
  return !s.free||(s.until!==null&&s.until<mins(item.end))?'A listed conflict now overlaps your room choice.':'';
}
let rq={d:null,date:null,m:null,k:null,back:'play',only:false,item:null,end:null,near:null};
const nearRooms=(x,z)=>Object.keys(targets).filter(k=>RDATA?.b[k]||!RDATA&&targets[k].b.code&&ROOMS[k])
  .sort((a,b)=>Math.hypot(targets[a].b.cx-x,targets[a].b.cz-z)-Math.hypot(targets[b].b.cx-x,targets[b].b.cz-z))[0]||'PCL';
function roomFits(state,end){return state.free&&(state.until===null||state.until>=end)}
function suggestedRoomBuildings(){
  const origin=rq.near||targets[rq.k].b;
  const activity=roomActivity(rq.date,rq.item);
  return Object.keys(RDATA?.b||{}).filter(k=>targets[k])
    .map(key=>({key,fit:dateCovered(RDATA,rq.date)&&Object.keys(RDATA.b[key]).some(room=>
      roomFits(inspectRoom(RDATA,rq.date,key,room,rq.m,activity),rq.end)),
    distance:Math.hypot(targets[key].b.cx-origin.cx,targets[key].b.cz-origin.cz)}))
    .sort((a,b)=>(b.fit-a.fit)||a.distance-b.distance);
}
async function openRooms(key){
  if(!targets[key])return;
  if(!rq.item)Object.assign(rq,austin(),{near:null});
  rq.k=key;rq.back=mode==='map'?'map':mode;
  $('big').hidden=true;mode='card';release();$('rooms').hidden=false;
  $('rbody').textContent='Loading rooms…';
  await refreshCampus();
  await loadRooms();
  if($('rooms').hidden)return;
  if(rq.item){
    const nearest=suggestedRoomBuildings().find(candidate=>candidate.fit);
    if(nearest)rq.k=nearest.key;
  }
  drawRooms();
}
function closeRooms(){
  $('rooms').hidden=true;
  rq.item=null;rq.near=null;rq.only=false;
  mode=$('plan').hidden?(rq.back==='title'?'title':'play'):rq.back;
}
function drawRooms(){
  const b=targets[rq.k].b,R=RDATA?.b[b.code];
  $('rname').textContent=b.code?`${b.code}, ${b.name}`:b.name;
  const canEnter=canEnterBuilding(rq.k);
  const floorPlan=Object.hasOwn(publicFloorPlans,b.code)?publicFloorPlans[b.code]:null;
  let h='<div class="go"><button class="btn hot" id="r-walk">Walk there</button><button class="btn" id="r-tele">Teleport outside</button>'+
    (canEnter?'<button class="btn" id="r-in">'+entryLabels[rq.k]+'</button>':'')+'</div>';
  if(floorPlan)h+='<p>'+sourceLink(floorPlan,b.code==='DKR'?'Official stadium maps':b.code==='MAI'?'Official Life Science Library guide':'Official floor plans')+'</p>';
  if(b.code==='MAI')h+='<p>'+sourceLink('https://news.utexas.edu/2026/11/10/video-touring-the-tower-the-library/','UT’s tour of the reading rooms')+'</p>';
  if(!RDATA||RDATA.fail)h+='<p class="warn">Room data could not be loaded.</p>';
  const covered=dateCovered(RDATA,rq.date);
  if(!rq.item){
    h+=`<div class="rctl"><label>Date (Austin time)<input id="r-date" type="date" value="${rq.date}"></label><label>Time<input id="r-time" type="time" value="${hhmm(rq.m)}"></label><button class="btn" id="r-now">Now</button><button class="btn" id="r-only" aria-pressed="${rq.only}">No listed conflicts</button></div>`;
  }else{
    h+=`<p>${shortDate(rq.date)} · ${fmt(rq.m)} to ${fmt(rq.end)} Austin time</p>`;
    const others=suggestedRoomBuildings().filter(({key})=>key!==rq.k).slice(0,6);
    h+=`<div class="opts">${others.map(({key,fit})=>`<button type="button" data-bld="${esc(key)}">${esc(key)}${fit?' · fits':''}</button>`).join('')}</div>`;
  }
  if(!covered){
    const term=RDATA?.term?` Latest room schedule on file is ${esc(RDATA.term)}.`:'';
    h+=`<p class="warn">Availability is unverified for ${shortDate(rq.date)}.${term}</p><p>${sourceLink('https://reservations.utexas.edu/','Check UT Reservations')}</p>`;
    const conflicts=[...roomActivity(rq.date,rq.item)].filter(([key])=>key.startsWith(b.code+'|'))
      .flatMap(([key,intervals])=>intervals.filter(([,start,end])=>start<(rq.item?rq.end:rq.m+1)&&rq.m<end)
        .map(([,start,end,name])=>`<li><b>${esc(key.split('|')[1])}</b><span>${esc(name)} · ${fmt(start)} to ${fmt(end)}</span></li>`));
    if(conflicts.length)h+=`<p><b>Listed conflicts for this time</b></p><ul class="rlist">${[...new Set(conflicts)].join('')}</ul>`;
  }else if(!R){
    h+='<p>No classrooms on file for this building.</p>';
  }else{
    const activity=roomActivity(rq.date,rq.item);
    const list=Object.keys(R).map(n=>({n,s:inspectRoom(RDATA,rq.date,b.code,n,rq.m,activity)}))
      .sort((a,c)=>(c.s.free-a.s.free)||((c.s.until??1441)-(a.s.until??1441))||a.n.localeCompare(c.n,undefined,{numeric:true}));
    const shown=list.filter(q=>rq.item?roomFits(q.s,rq.end):!rq.only||q.s.free);
    h+=`<p class="rsum"><b>${rq.item?shown.length:list.filter(q=>q.s.free).length} of ${list.length} rooms with no listed conflicts${rq.item?' for the meetup':''}</b></p>
      <ul class="rlist">${shown.map(({n,s})=>`<li class="${s.free?'ok':'no'}"><b>${esc(n)}</b><span>${s.free?(s.until===null?'No later conflicts listed':'Clear until '+fmt(s.until)):`${esc(s.cur[3])} until ${fmt(s.until)}`}
        ${rq.item?` <button class="btn sm hot" data-take="${esc(n)}">Use for this date</button>`:''}</span></li>`).join('')}</ul>
      <small>${esc(RDATA.term)} schedule${RDATA.captured?' · Captured '+esc(RDATA.captured):''}. Checks published classes, room-matched public events and your plan. Official reservations and building access may differ.</small>
      ${clubStatus==='Connected'?'':'<p class="warn">HornsLink updates are unavailable. Check the venue before using the room.</p>'}`;
  }
  $('rbody').innerHTML=h;
  for(const button of $('rbody').querySelectorAll('[data-bld]'))button.onclick=()=>{rq.k=button.dataset.bld;drawRooms()};
  for(const button of $('rbody').querySelectorAll('[data-take]'))button.onclick=()=>{
    const item=plan.items.find(i=>i.id===rq.item);
    if(!item||!dateCovered(RDATA,rq.date))return;
    const room=button.dataset.take;
    if(!Object.hasOwn(RDATA.b[rq.k]||{},room))return;
    const available=inspectRoom(RDATA,rq.date,rq.k,room,rq.m,roomActivity(rq.date,rq.item));
    if(!roomFits(available,rq.end)){drawRooms();return;}
    item.roomByDate={...item.roomByDate,[rq.date]:{loc:rq.k,room}};
    savePlan();closeRooms();drawPlan();
  };
  const on=(id,handler)=>{const e=$(id);if(e)e.onclick=handler;};
  on('r-now',()=>{Object.assign(rq,austin());drawRooms()});
  on('r-only',()=>{rq.only=!rq.only;drawRooms()});
  const date=$('r-date');
  if(date)date.onchange=()=>{if(date.value&&planDay(date.value)){rq.date=date.value;rq.d=DAYS.indexOf(planDay(rq.date));drawRooms()}};
  const time=$('r-time');
  if(time)time.onchange=()=>{const value=mins(time.value);if(value!==null){rq.m=value;drawRooms()}};
  const start=()=>{
    $('rooms').hidden=true;rq.item=null;rq.near=null;rq.only=false;
    if($('hud').hidden){audio();reset();st.wander=true;st.clock=rq.m??600;st.rate=.12;place(near(-21,200),0)}
    if(ins)leave();
  };
  on('r-walk',()=>{if(st.leg){toast('Finish your class walk first, or teleport.',2.4);return}const k=rq.k;start();walkTo(k)});
  on('r-tele',()=>{const n=targets[rq.k].n;start();mode='play';teleport(n.x,n.z);if(st.wander)hud()});
  on('r-in',()=>{const k=rq.k;if(!canEnterBuilding(k))return;start();mode='play';const n=targets[k].n,b=targets[k].b;arrive(n.x,n.z,b);if(st.wander)hud()});
}
function walkTo(k){const to=place0(k),w=walkOf({n:near(me.x,me.z)},to)||{min:2,d:80,up:0,p:[]};st.leg=null;st.wander=true;st.guide={it:{name:to.b.name,room:'',start:'10:00'},to,k:0,n:1,x:to.n.x,z:to.n.z,w};st.rate=w.min/Math.max(20,w.d/7.5);reroute();mode='play';hud();toast(`To ${to.b.name}. About ${Math.ceil(w.min)} min at a normal walk.`,3.5)}
const inPoly=(p,x,z)=>{let c=false;for(let i=0,j=p.length-1;i<p.length;j=i++){const a=p[i],b=p[j];if((a[1]>z)!==(b[1]>z)&&x<(b[0]-a[0])*(z-a[1])/(b[1]-a[1])+a[0])c=!c}return c};
const keyAt=(x,z)=>{for(const k in targets){const b=targets[k].b;if(Math.abs(b.cx-x)<150&&Math.abs(b.cz-z)<150&&inPoly(b.poly,x,z))return k}return null};
/* click a building in the 3D view */
function pickBuilding(cx,cy){const r=cv0.getBoundingClientRect(),v=new T.Vector3((cx-r.left)/r.width*2-1,1-(cy-r.top)/r.height*2,.5).unproject(cam).sub(cam.position).normalize();for(let t=3;t<260;t+=.8){const x=cam.position.x+v.x*t,y=cam.position.y+v.y*t,z=cam.position.z+v.z*t;if(y<Y(x,z)-.5)return null;if(hAt(x,z)>y)return keyAt(x,z)||keyAt(x+v.x*1.5,z+v.z*1.5)}return null}
const cv0=$('gl');$('roomsx').onclick=closeRooms;
const nearBuilding=()=>{let b=null,m=32;for(const k in targets){const t=targets[k].b;if(!t.code||Math.abs(t.cx-me.x)>160||Math.abs(t.cz-me.z)>160)continue;const d=polyDist(t,me.x,me.z);if(d<m){m=d;b=k}}return b};
