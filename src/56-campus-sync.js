/* ---------- read-only campus schedule updates ---------- */
const SYNC_INTERVAL=5*60_000;
const campusEndpoint=kind=>window.LONGHORN_STATIC_PAGES
  ?'campus-sync/'+kind+'.json'
  :'/api/campus-sync/'+kind;
const hostKey=name=>name.trim().replace(/\s+/g,' ').toLowerCase();
const clubKey=item=>item.sourceUrl?.replace(/\/$/,'');
const followedClubs=()=>plan.followedClubs??[];
let clubData=store.get('clubFeed',{at:0,items:[]});
let clubStatus='Connecting';
let campusRequest, nextCampusCheck=0;

function followedClubEvents(){
  const followed=new Set(followedClubs().map(hostKey));
  if(!followed.size)return [];
  const imported=new Set(plan.items.map(clubKey).filter(Boolean));
  return clubData.items.filter(event=>!imported.has(clubKey(event))
    &&event.hosts.some(host=>followed.has(hostKey(host))));
}
const clubsOn=date=>followedClubEvents().filter(event=>event.date===date);
function upcomingClubEvents(from){
  return followedClubEvents().filter(event=>event.date>=from)
    .sort((a,b)=>a.date.localeCompare(b.date)||a.start.localeCompare(b.start));
}
function upcomingClubPanel(){
  if(!followedClubs().length)return '';
  const events=upcomingClubEvents(campusStamp(new Date()).date).slice(0,6);
  if(!events.length)return clubStatus==='Connected'?'<p>No upcoming events in the public HornsLink feed for your followed clubs.</p>':'';
  return `<h4>Upcoming from followed clubs</h4><ul>${events.map(event=>`<li><b>${esc(event.name)}</b>
    <small>${meetingTime(event)} · ${esc(meetingPlace(event))}</small>
    <div class="plan-actions"><button type="button" class="btn sm" data-date="${event.date}">See route on ${shortDate(event.date)}</button>${sourceLink(sourceOf(event),'HornsLink')}</div></li>`).join('')}</ul>`;
}
function clubHostOptions(){
  const hosts=new Map(followedClubs().map(name=>[hostKey(name),name]));
  for(const event of clubData.items){
    for(const name of event.hosts)hosts.set(hostKey(name),name);
  }
  return [...hosts.values()].sort((a,b)=>a.localeCompare(b));
}
function clubSyncPanel(){
  const options=clubHostOptions().filter(host=>!followedClubs().some(saved=>hostKey(saved)===hostKey(host)));
  const refreshed=clubData.at?new Intl.DateTimeFormat('en-US',{
    timeZone:CAMPUS_TZ,month:'short',day:'numeric',hour:'numeric',minute:'2-digit'
  }).format(clubData.at)+' Austin time':'';
  const status=clubStatus==='Connected'?(window.LONGHORN_STATIC_PAGES?'Snapshot from ':'Updated ')+refreshed:clubStatus+(refreshed?' · last updated '+refreshed:'');
  return `<section class="plan-import"><h3>HornsLink sync</h3>
    <p>Follow a club to add its public events to Routes as HornsLink publishes them.</p>
    <p id="club-sync-status" role="status">${esc(status)}</p>
    <form id="follow-club-form" class="fg"><label>Follow a club<input id="follow-club" type="text" list="club-hosts" placeholder="Club name from HornsLink" maxlength="160" required></label><div class="plan-actions"><button class="btn sm" type="submit">Follow</button></div></form>
    <datalist id="club-hosts">${options.map(host=>`<option value="${esc(host)}"></option>`).join('')}</datalist>
    <div class="plan-actions">${followedClubs().map((name,index)=>`<button class="btn sm" data-unfollow="${index}" aria-label="Unfollow ${esc(name)}">${esc(name)} ×</button>`).join('')}<button class="btn sm" id="sync-campus">Refresh</button></div>
    ${upcomingClubPanel()}
  </section>`;
}
function bindClubSync(){
  const form=$('follow-club-form');
  if(form)form.onsubmit=event=>{
    event.preventDefault();
    const name=$('follow-club').value.trim();
    if(!name||followedClubs().some(saved=>hostKey(saved)===hostKey(name)))return;
    plan.followedClubs=[...followedClubs(),name];
    savePlan();drawPlan();
  };
  const button=$('sync-campus');
  if(button)button.onclick=()=>refreshCampus(true);
  for(const unfollow of $('pbody').querySelectorAll('[data-unfollow]')){
    unfollow.onclick=()=>{
      plan.followedClubs=followedClubs().filter((_,index)=>index!==Number(unfollow.dataset.unfollow));
      savePlan();drawPlan();
    };
  }
}
async function refreshCampus(force=false){
  if(campusRequest)return campusRequest;
  if(!force&&Date.now()<nextCampusCheck)return;
  nextCampusCheck=Date.now()+SYNC_INTERVAL;
  campusRequest=(async()=>{
    const rooms=loadRooms(force);
    try{
      if(location.protocol==='file:')throw Error('static');
      const response=await fetch(campusEndpoint('clubs'),{signal:AbortSignal.timeout(12000)});
      if(!response.ok)throw Error(response.status===404?'static':'offline');
      const {ics,at}=await response.json();
      if(typeof ics!=='string'||!Number.isFinite(at))throw Error('offline');
      const {items}=readClubCalendar(ics);
      clubData={at,items:items.filter(item=>item.sourceUrl).map(item=>({...item,id:'hornslink-'+item.sourceUrl.match(/\d+\/?$/)[0],source:'hornslink'}))};
      store.set('clubFeed',clubData);
      updateImportedClubEvents();
      clubStatus='Connected';
    }catch(error){
      clubStatus=error.message==='static'?'Live feeds are available in the server build.':'Feed unavailable';
    }
    await rooms;
    refreshPlannerDisplay();
  })().finally(()=>{campusRequest=null});
  return campusRequest;
}
function refreshPlannerDisplay(){
  if(!$('rooms').hidden){drawRooms();return;}
  if($('plan').hidden||pendingImport||pend||!['routes','acts'].includes(ptab))return;
  if(document.activeElement?.matches('#pbody input,#pbody textarea,#pbody select'))return;
  drawPlan();
}
function updateImportedClubEvents(){
  const latest=new Map(clubData.items.map(item=>[clubKey(item),item]));
  let dirty=false;
  for(const item of plan.items){
    if(item.source!=='calendar'||item.scheduleEdited||!latest.has(clubKey(item)))continue;
    const found=latest.get(clubKey(item));
    for(const key of ['name','loc','seen','room','days','date','start','end']){
      if(item[key]===found[key])continue;
      item[key]=found[key];
      dirty=true;
    }
  }
  if(dirty)savePlan();
}

function updateImportedCourses(data){
  if(!data.termCode)return;
  const imported=plan.items.filter(item=>item.source==='registration-plus'&&
    (item.term===data.termCode||item.sourceUrl?.includes('/'+data.termCode+'/'))&&item.unique);
  if(!imported.length)return;

  const sections=new Map();
  for(const [building,rooms] of Object.entries(data.b)){
    for(const [room,meetings] of Object.entries(rooms)){
      for(const [mask,start,end,,unique] of meetings){
        if(!unique)continue;
        const rows=sections.get(unique)||[];
        const days=[...DAYS].filter((_,i)=>mask&(1<<i)).join('');
        if(!rows.some(item=>item.room===room&&item.seen===building&&item.days===days&&item.start===hhmm(start)&&item.end===hhmm(end))){
          rows.push({room,seen:building,loc:targets[building]?.b.code?building:'',days,start:hhmm(start),end:hhmm(end)});
        }
        sections.set(unique,rows);
      }
    }
  }
  let dirty=false;
  for(const unique of new Set(imported.map(item=>item.unique))){
    const existing=imported.filter(item=>item.unique===unique&&!item.online&&!item.async);
    const rows=sections.get(unique);
    if(!rows||!existing.length||existing.some(item=>item.scheduleEdited))continue;
    const setReview=flag=>{
      for(const item of existing)if(Boolean(item.syncNeedsReview)!==flag){
        item.syncNeedsReview=flag;
        dirty=true;
      }
    };
    if(rows.length!==existing.length){setReview(true);continue;}
    const unmatched=rows.slice();
    const changed=[];
    for(const item of existing){
      const exact=unmatched.findIndex(row=>row.days===item.days&&row.start===item.start&&row.end===item.end&&row.room===item.room&&row.seen===item.seen);
      if(exact<0)changed.push(item);
      else unmatched.splice(exact,1);
    }
    // A single missing match can be updated without guessing which lecture or lab it replaces.
    setReview(changed.length>1);
    if(changed.length===1){
      Object.assign(changed[0],unmatched[0]);
      dirty=true;
    }
  }
  if(dirty)savePlan();
}

if(typeof document!=='undefined'){
  const updateWhenVisible=()=>{
    if(document.visibilityState==='visible'&&(!$('plan').hidden||!$('rooms').hidden))refreshCampus();
  };
  document.addEventListener('visibilitychange',updateWhenVisible);
  if(typeof window!=='undefined')window.setInterval(updateWhenVisible,SYNC_INTERVAL);
}
