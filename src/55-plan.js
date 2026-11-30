/* ---------- my week: classes, then activities, then routes ---------- */
const DAYS='MTWHFSU',DN={M:'Mon',T:'Tue',W:'Wed',H:'Thu',F:'Fri',S:'Sat',U:'Sun'};
const KINDS=['Greek chapter','Varsity practice','Club sport practice','Club meeting','Other'];
const plan=Object.assign({home:'',items:[]},store.get('plan',{}));const savePlan=()=>store.set('plan',plan);
const esc=s=>String(s??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const mins=s=>{const m=/^(\d{1,2}):(\d{2})$/.exec(s||'');return m?+m[1]*60+ +m[2]:null},hhmm=m=>String(m/60|0).padStart(2,'0')+':'+String(m%60).padStart(2,'0');
/* reads text pasted from a UT schedule: course, days, hours and building room in any reasonable order or column layout */
function parseSchedule(txt,known){
  txt=txt.replace(/ /g,' ').replace(/[–—]/g,'-');
  const TM='(\\d{1,2})(?::(\\d{2}))?\\s*([ap])?\\.?\\s*(?:m\\.?)?';
  const re=new RegExp('\\b((?:M|TU|TH|T|W|F|S){1,6})\\b[\\s,|]*'+TM+'\\s*(?:-|to)\\s*'+TM+'(?:[\\s,|]*([A-Z]{2,5})\\s*[\\s,]?\\s*([A-Z]?\\d[\\w.]*)?)?','gi');
  const course=/\b([A-Z](?:[A-Z]{0,2})(?: [A-Z])?)\s?(\d{3}[A-Z]{0,2})\b/g,cs=[];let m;while(m=course.exec(txt)){if(!known||!known(m[1])||/\d{3}[A-Z]/.test(m[2])||!/\./.test(txt.slice(m.index,m.index+m[0].length+2)))cs.push({i:m.index,t:m[1]+' '+m[2]})}
  const out=[];
  while(m=re.exec(txt)){
    const raw=m[1].toUpperCase();let days='',r=raw;while(r){if(r.startsWith('TH')){days+='H';r=r.slice(2)}else if(r.startsWith('TU')){days+='T';r=r.slice(2)}else{days+=r[0];r=r.slice(1)}}
    let h1=+m[2],h2=+m[5];const a1=(m[4]||'').toLowerCase(),a2=(m[7]||'').toLowerCase();
    const to=(h,ap)=>ap==='p'?(h%12)+12:ap==='a'?h%12:h;let s,e;
    if(a2){e=to(h2,a2);s=a1?to(h1,a1):(to(h1,a2)>e?h1%12:to(h1,a2))}else if(a1){s=to(h1,a1);e=h2%12;if(e*60+ +(m[6]||0)<=s*60+ +(m[3]||0))e+=12}else{s=h1<7?h1+12:h1;e=h2<s?h2+12:h2}
    s=s*60+ +(m[3]||0);e=e*60+ +(m[6]||0);if(e<=s||s>1440)continue;
    let code=(m[8]||'').toUpperCase(),room=m[9]||'';if(known&&!known(code)){const tail=txt.slice(re.lastIndex,re.lastIndex+60),q=/\b([A-Z]{3})\s+([A-Z]?\d[\w.]*)/.exec(tail);if(q&&known(q[1])){code=q[1];room=q[2]}}
    const c=cs.filter(c=>c.i<m.index).at(-1)||(cs.length===1?cs[0]:null);
    const onl=/\b(online|internet|web[- ]?based|remote|zoom|canvas|async\w*)\b/i.test(txt.slice(re.lastIndex-m[0].length,re.lastIndex+40).split('\n')[0])&&(!known||!known(code));if(onl){code='';room=''}out.push({type:'Class',online:onl,name:c?c.t:'Class',loc:known&&!known(code)?'':code,seen:code,room,days,start:hhmm(s),end:hhmm(e)});
  }
  /* online sections with no meeting time */
  for(const line of txt.split('\n')){if(!/\b(online|internet|web[- ]?based|remote|async\w*)\b/i.test(line)||re.test((re.lastIndex=0,line)))continue;course.lastIndex=0;const q=course.exec(line);if(q&&(!known||!known(q[1])))out.push({type:'Class',name:q[1]+' '+q[2],online:true,async:true,loc:'',seen:'',room:'',days:'',start:'',end:''})}
  return out}
const place0=k=>targets[k]?{key:k,label:targets[k].b.code?targets[k].b.code:targets[k].b.name,x:targets[k].n.x,z:targets[k].n.z,n:targets[k].n,b:targets[k].b}:null;
const matchPlace=s=>{s=(s||'').trim();if(!s)return'';if(targets[s.toUpperCase()])return s.toUpperCase();const q=s.toLowerCase();const p=PLACES.find(p=>p.label.toLowerCase()===q||p.key.toLowerCase()===q)||PLACES.find(p=>p.label.toLowerCase().includes(q));return p?p.key:''};
const spotOf=it=>it.pin?{key:'pin'+it.id,label:it.name,x:it.pin.x,z:it.pin.z,n:near(it.pin.x,it.pin.z)}:place0(it.loc);
/* Count the Registrar's standard passing intervals for standard class blocks. */
function letOut(i){
  const e=mins(i.end),s=mins(i.start);
  if(i.type!=='Class')return e;
  if(i.days==='MWF'&&s>=480&&e<=1020&&s%60===0&&e-s===60)return e-10;
  if(i.days==='TH'&&s>=480&&e<=1020&&(s-480)%90===0&&e-s===90)return e-15;
  if(i.days==='MTWHF'&&s>=510&&e<=960&&(s-510)%90===0&&e-s===90)return e-15;
  return e;
}
/* where you are standing when item k starts: the last earlier stop with a place */
const prevSpot=(day,k)=>{for(let j=k-1;j>=0;j--){const s=spotOf(day[j]);if(s)return s}return place0(plan.home)};
const todayOnCampus = campusStamp(new Date()).date;
const savedRouteDate = store.get('routeDate','');
let ptab='classes',pdate=/^\d{4}-\d{2}-\d{2}$/.test(savedRouteDate)&&planDay(savedRouteDate)?savedRouteDate:todayOnCampus,pend=null,warn='',pendingImport=null;
function setRouteDate(date){pdate=date;store.set('routeDate',date)}
const itemsOn = date => [...plan.items.filter(item=>{
  if(item.date)return item.date===date;
  const term=UT_TERMS[item.term];
  return item.days.includes(planDay(date))&&(!item.term||(term&&termIncludes(term,date)&&!term.breaks.some(([a,b])=>date>=a&&date<=b)));
}).map(item=>item.roomByDate?.[date]?{...item,...item.roomByDate[date],pin:null}:item),...clubsOn(date)].sort((a,b)=>mins(a.start)-mins(b.start));
const shiftDate = (date,delta) => new Date(Date.parse(date+'T00:00:00Z')+delta*86400000).toISOString().slice(0,10);
function walkOf(a,b){const r=pathTo(a.n,b.n);if(!r)return null;let up=0;for(let i=1;i<r.p.length;i++){const d=Y(r.p[i].x,r.p[i].z)-Y(r.p[i-1].x,r.p[i-1].z);if(d>0)up+=d}return{p:r.p,d:r.d,up,min:r.d/1.34/60+up/10}}
function openPlan(t){ptab=t||(plan.items.some(i=>i.type==='Class')?'routes':'classes');$('plan').hidden=false;if(mode==='play'){mode='card';release()}drawPlan();refreshCampus()}
function closePlan(){$('plan').hidden=true;$('myweek').textContent=plan.items.length?'Open my week':'Build my week';if(mode==='card')mode=$('title').hidden?'play':'title'}
const dayBoxes=(id,sel)=>`<div class="opts" id="${id}">${[...DAYS].map(d=>`<button type="button" data-d="${d}" aria-pressed="${sel.includes(d)}">${DN[d]}</button>`).join('')}</div>`;
const sourceLink=(url,label)=>`<a class="btn sm" href="${esc(url)}" target="_blank" rel="noopener noreferrer">${esc(label)}</a>`;
const COURSE_SCHEDULE='https://registrar.utexas.edu/schedules';
const REGISTRATION_PLUS='https://chromewebstore.google.com/detail/ut-registration-plus/hboadpjkoaieogjimneceaahlppnipaa';
const HORNSLINK='https://utexas.campuslabs.com/engage';
const sourceOf=i=> /^https:\/\/(?:utdirect\.utexas\.edu\/apps\/registrar\/course_schedule\/\d{5}\/\d{5}\/|utexas\.campuslabs\.com\/engage\/event\/\d+\/?)$/.test(i.sourceUrl||'') ? i.sourceUrl : '';
const meetingTime=i=>i.async?'No set meeting time':`${i.date?shortDate(i.date):[...i.days].map(d=>DN[d]).join(' ')} · ${fmt(mins(i.start))} to ${fmt(mins(i.end))}`;
const meetingPlace=i=>{
  if(i.pin)return (i.online?'Online, from ':'')+'Dropped pin';
  if(i.online)return i.loc&&targets[i.loc]?'Online, from '+[targets[i.loc].b.code||targets[i.loc].b.name,i.room].filter(Boolean).join(' '):'Online, take it anywhere';
  const b=targets[i.loc]?.b;
  if(b)return [b.code,i.room,b.name,i.source==='calendar'&&i.seen!==b.name?i.seen:''].filter(Boolean).join(' · ');
  return i.online?'Online':i.seen||'Place needed';
};
const listHtml=items=>items.length?`<ul class="plan-items">${items.map(i=>{
  const url=sourceOf(i);
  return `<li><div><b>${esc(i.name)}</b><small>${i.unique?'#'+esc(i.unique)+' · ':''}${i.type==='Class'?'':esc(i.type)+' · '}${meetingTime(i)}</small><small>${esc(meetingPlace(i))}</small>${i.syncNeedsReview?'<small class="warn">Meeting changes need review. Check the UT section.</small>':''}${professorCards(i,true)}</div>
    <div class="plan-actions">${i.date?`<button class="btn sm" data-date="${i.date}">See day</button>`:''}
    ${url?sourceLink(url,i.type==='Class'?'UT section':'HornsLink'):''}
    <button class="btn sm" data-edit="${i.id}">${!i.loc&&!i.pin&&!i.online?'Set place':'Edit'}</button>
    <button class="btn sm" data-del="${i.id}" aria-label="Remove ${esc(i.name)}">Remove</button></div></li>`;
}).join('')}</ul>`:'';
const resultsNotice=result=>{
  const notes=[];
  if(result.skipped.length)notes.push('Skipped '+result.skipped.map(esc).join(', ')+'.');
  return notes.length?`<p class="warn">${notes.join(' ')}</p>`:'';
};
function importPanel(classes){
  const result=pendingImport;
  if(result&&result.kind===(classes?'classes':'acts')){
    const old=classes?plan.items.filter(i=>i.source==='registration-plus').length:0;
    const countLabel=classes?'schedule item':'event';
    return `<section class="plan-import" aria-label="Review import">
      <p><b>${esc(result.term?.name||'Review import')}</b> · ${result.items.length} ${countLabel}${result.items.length===1?'':'s'}</p>
      <ul>${result.items.map(i=>`<li><b>${esc(i.name)}</b> <small>${meetingTime(i)} · ${esc(meetingPlace(i))}</small>${professorCards(i,true)}</li>`).join('')}</ul>
      ${resultsNotice(result)}
      ${old?`<p><small>This replaces ${old} previously imported schedule item${old===1?'':'s'}. Other entries stay in your plan.</small></p>`:''}
      <div class="plan-actions"><button class="btn sm hot" id="confirm-import">${classes?'Use this schedule':'Add to my week'}</button><button class="btn sm" id="cancel-import">Cancel</button></div></section>`;
  }
  return classes?`<section class="plan-import"><h3>Import classes</h3>
      <p>In the UT Registration Plus calendar, select <b>Export</b>, then <b>Save as .json</b>. Choose that file here.</p>
      <p>Imported instructors appear on each class card. Select <b>Add score</b> to save a verified Rate My Professors score and show it on routes to that class.</p>
      <div class="plan-actions">${sourceLink(COURSE_SCHEDULE,'UT Course Schedule')}${sourceLink(REGISTRATION_PLUS,'UT Registration Plus')}${sourceLink(RATE_MY_PROFESSORS,'Rate My Professors')}</div>
      <label>UT Registration Plus schedule (.json)<input type="file" id="plan-file" accept=".json,application/json"></label></section>`
    :`<section class="plan-import"><h3>Add club events</h3>
      <p>Open an event in HornsLink, choose <b>iCal/Outlook</b>, and add the downloaded file to your week.</p>
      <div class="plan-actions">${sourceLink(HORNSLINK+'/events','HornsLink events')}${sourceLink(HORNSLINK+'/organizations','Find clubs')}${sourceLink('https://studentlife.utexas.edu/sfl/find-a-chapter.php','Find a chapter')}${sourceLink('https://www.utrecsports.org/sport-clubs','UT RecSports clubs')}</div>
      <label>Event calendar file (.ics)<input type="file" id="plan-file" accept=".ics,text/calendar" multiple></label></section>`;
}

function form(kind){const cls=kind==='Class',v=pend||{};return`<div class="fg">
  ${cls?'':`<label>Type<select id="f-type">${KINDS.map(k=>`<option ${v.type===k?'selected':''}>${k}</option>`).join('')}</select></label>`}
  <label>${cls?'Course':'Name'}<input id="f-name" type="text" maxlength="160" value="${esc(v.name)}" placeholder="${cls?'CS 312':'Chapter, rowing, film society'}"></label>
  <label>${cls?(v.online?'Where you take it, optional':'Building'):'Place'}<input id="f-loc" type="text" list="places" value="${esc(v.locText)}" placeholder="${cls?'GDC':'Building or house name'}"></label>
  <label>Room (optional)<input id="f-room" type="text" maxlength="60" value="${esc(v.room)}" placeholder="2.216"></label>
  <label>Starts<input id="f-start" type="time" value="${v.start||(cls?'09:00':'18:00')}"></label><label>Ends<input id="f-end" type="time" value="${v.end||(cls?'10:00':'19:30')}"></label></div>
  ${cls?`<div class="opts"><button type="button" id="f-online" aria-pressed="${!!v.online}">Online section</button>${v.online?`<button type="button" id="f-async" aria-pressed="${!!v.async}">No set meeting time</button>`:''}</div>`:''}
  ${v.async?'':v.date?`<p><small>${shortDate(v.date)} · One-time event</small></p>`:dayBoxes('f-days',v.days||'')}
  <div class="go">${cls?'':`<button class="btn" type="button" id="f-pin">${v.pin?'Pin dropped. Move it':'Drop a pin on the map'}</button>`}<button class="btn hot" type="button" id="f-add">${v.id?'Save changes':'Add '+(cls?'class':'activity')}</button></div>`}
function drawPlan(){const cl=plan.items.filter(i=>i.type==='Class'),ac=plan.items.filter(i=>i.type!=='Class');
  for(const b of $('ptabs').children)b.setAttribute('aria-pressed',b.dataset.t===ptab);
  let h='';
  if(ptab==='classes')h=importPanel(true)+`<details class="plan-manual"${pend?' open':''}><summary>Paste a schedule or add a class</summary>
    <label class="full">Paste class schedule text<textarea id="paste" rows="4" placeholder="CS 312  MWF 10:00 a.m.-11:00 a.m.  GDC 2.216&#10;M 408D  TTH 9:30-11:00 a.m.  PMA 4.102"></textarea></label>
    <div class="go"><button class="btn sm" id="read">Read schedule</button></div><p class="or">Add one class</p>${form('Class')}</details>
    <p class="warn" role="status">${esc(warn)}</p>${listHtml(cl)}${cl.length?'<div class="go"><button class="btn hot" id="next">Next, add activities</button></div>':''}`;
  if(ptab==='acts')h=clubSyncPanel()+importPanel(false)+`<details class="plan-manual"${pend?' open':''}><summary>Add a meeting, chapter activity or practice</summary>${form('x')}</details><p class="warn" role="status">${esc(warn)}</p>${listHtml(ac)}<div class="go"><button class="btn hot" id="next">See my routes</button></div>`;
  if(ptab==='guide')h=planGuide();
  if(ptab==='ai')h=aiWeekPanel()+`<p class="warn" role="status">${esc(warn)}</p>`;
  if(ptab==='routes'){
    const day=itemsOn(pdate),home=place0(plan.home);
    h=`<div class="fg"><label class="full">Where your day starts<input id="f-home" type="text" list="places" value="${esc(home?PLACES.find(p=>p.key===plan.home).label:'')}" placeholder="Jester East Hall, Kinsolving, The Castilian"></label>
      <label>Route date (Austin time)<input id="route-date" type="date" value="${pdate}"></label></div>${dayBoxes('p-days',planDay(pdate))}`;
    if(plan.items.some(item=>item.term&&!UT_TERMS[item.term]))h+='<p class="warn">Some classes are waiting for verified semester dates.</p>';
    if(followedClubs().length)h+=`<p><small>Following ${followedClubs().length} HornsLink club${followedClubs().length===1?'':'s'} · ${esc(clubStatus)}</small></p>`;
    const conflicts=[];
    day.forEach((i,k)=>{
      for(const earlier of day.slice(0,k)){
        if(letOut(earlier)>mins(i.start))conflicts.push(`${esc(earlier.name)} overlaps ${esc(i.name)}.`);
      }
    });
    if(conflicts.length)h+=`<p class="warn"><b>Schedule conflicts</b><br>${conflicts.join('<br>')}</p>`;
    {const an=plan.items.filter(i=>i.async&&(!i.term||UT_TERMS[i.term]&&termIncludes(UT_TERMS[i.term],pdate)));if(an.length)h+=`<p><small>Online, any time: ${an.map(i=>esc(i.name)).join(', ')}.</small></p>`}
    if(!day.length){
      h+=`<p>Nothing planned for ${shortDate(pdate)}.</p>`;
      const nextClub=upcomingClubEvents(shiftDate(pdate,1))[0];
      if(nextClub)h+=`<div class="plan-actions"><button type="button" class="btn sm" data-date="${nextClub.date}">Next HornsLink date: ${shortDate(nextClub.date)}</button></div>`;
    }
    else{
      let prev=home,pe=null;
      h+='<ol class="legs">';
      day.forEach((i,k)=>{
        const s=spotOf(i);
        if(!s&&i.online&&pe!==null&&mins(i.start)-pe<5&&prev)h+=`<li class="leg tight"><span>Your online class starts ${Math.max(0,mins(i.start)-pe)} min after you get out. Find a seat close by.</span></li>`;
        if(prev&&s){
          const w=prev.n===s.n?{d:0,up:0,min:0}:walkOf(prev,s),gap=pe===null?null:mins(i.start)-pe;
          if(w){
            const m=Math.ceil(w.min),bad=gap!==null&&m>gap,tight=gap!==null&&!bad&&m>gap-3&&m>0;
            const timing=gap===null?'Leave by '+fmt(Math.max(0,mins(i.start)-m)):gap<0?`Overlaps by ${-gap} min`:bad?`Only ${gap} min between. Allow ${m} min.`:tight?`${gap} min between. Tight.`:`${gap} min between`;
            h+=`<li class="leg ${bad?'bad':tight?'tight':''}"><span><b>${m?m+' min walk':'Same campus stop'}</b> ${m?Math.round(w.d*3.281/10)*10+' ft':''}${w.up>2?', '+Math.round(w.up*3.281)+' ft uphill':''}</span><span>${timing}</span>${m?`<button class="btn sm hot" data-walk="${k}">Walk it</button>`:''}</li>`;
          }else h+='<li class="leg bad"><span>No mapped walking path between these.</span></li>';
        }
        const flexible=i.source!=='hornslink'&&(i.online||i.roomByDate?.[pdate]||i.type!=='Class'&&!i.loc&&!i.pin);
        const free=flexible?`<button class="btn sm" data-free="${i.id}">Find a room</button>`:'';
        const action=free+(i.source==='hornslink'?sourceLink(sourceOf(i),'HornsLink'):'')+(s?`<button class="btn sm" data-tele="${i.id}">Teleport</button>`:i.online||i.source==='hornslink'?'':`<button class="btn sm" data-edit="${i.id}">Set place</button>`);
        h+=`<li class="stop"><span class="t">${fmt(mins(i.start))}</span><div class="stop-details"><b>${esc(i.name)}</b>${i.type==='Class'?'':' <small>'+esc(i.type)+'</small>'}<br><small>${esc(meetingPlace(i))}</small>${professorCards(i)}</div>${action}</li>`;
        const roomWarning=i.roomByDate?.[pdate]?roomChoiceStatus(i,pdate,roomActivity(pdate,i.id)):'';
        if(roomWarning)h+=`<li class="warn">${esc(roomWarning)}</li>`;
        prev=s||(i.online?prev:s);pe=letOut(i);
      });
      h+='</ol>';

      if(day.some(i=>letOut(i)!==mins(i.end)))h+='<small>Walk estimates include UT’s passing intervals for standard class blocks.</small>';
    }
  }
  const classItems=pendingImport?.kind==='classes'?[...pendingImport.items,...cl]:cl;
  const editing=editingProfessor&&classItems.flatMap(professorEntries).find(p=>p.key===editingProfessor);
  if(ptab==='classes'&&editing)h=professorRatingForm(editing)+h;
  $('pbody').innerHTML=h;warn='';
  bindClubSync();
  if(ptab==='ai')bindAiWeek();
  const on=(id,f)=>{const e=$(id);if(e)e.onclick=f};
  for(const button of $('pbody').querySelectorAll('[data-guide-tab]'))button.onclick=()=>{
    const tab=[...$('ptabs').children].find(item=>item.dataset.t===button.dataset.guideTab);
    switchPlanTab(button.dataset.guideTab);
    tab?.focus();
  };
  for(const button of $('pbody').querySelectorAll('[data-professor-edit]'))button.onclick=()=>{
    editingProfessor=button.dataset.professorEdit;
    drawPlan();
    $('professor-score')?.focus();
  };
  const ratingForm=$('professor-rating-form');
  if(ratingForm)ratingForm.onsubmit=event=>{
    event.preventDefault();
    const entry=cleanProfessorRating({
      score:Number($('professor-score').value),
      difficulty:$('professor-difficulty').value?Number($('professor-difficulty').value):null,
      profileUrl:$('professor-profile').value.trim()
    });
    if(!entry)return;
    savedProfessorRatings.set(editing.key,entry);
    store.set('professorRatings',Object.fromEntries(savedProfessorRatings));
    editingProfessor='';
    drawPlan();
  };
  on('professor-cancel',()=>{editingProfessor='';drawPlan()});
  on('next',()=>{editingProfessor='';pend=pendingImport=null;ptab=ptab==='classes'?'acts':'routes';drawPlan()});
  const fileInput=$('plan-file');
  if(fileInput)fileInput.onchange=async()=>{
    const kind=ptab,files=[...fileInput.files];
    if(!files.length)return;
    try{
      if(files.some(f=>f.size>2*1024*1024))throw new Error('Choose files under 2 MB each.');
      const contents=await Promise.all(files.map(f=>f.text()));
      if(!fileInput.isConnected)return;
      const result=kind==='classes'?readRegistrationPlus(contents[0]):contents.map(readClubCalendar).reduce((all,next)=>{
        all.items.push(...next.items);
        all.skipped.push(...next.skipped);
        return all;
      },{items:[],skipped:[]});
      if(result.items.length)pendingImport={kind,...result};
      else warn='No '+(kind==='classes'?'schedule items':'timed same-day events')+' found.'+(result.skipped.length?' Skipped '+result.skipped.join(', ')+'.':'');
    }catch(err){
      if(!fileInput.isConnected)return;
      warn=err instanceof SyntaxError?'The file could not be read as JSON. Choose the UT Registration Plus JSON export.':err.message;
    }
    drawPlan();
  };
  on('cancel-import',()=>{pendingImport=null;drawPlan()});
  on('confirm-import',()=>{
    const {items,kind,term}=pendingImport;
    if(kind==='classes')plan.items=plan.items.filter(i=>i.source!=='registration-plus');
    const added=addPlanItems(items);
    if(kind==='classes'){
      if(typeof RDATA!=='undefined'&&RDATA?.termCode)updateImportedCourses(RDATA);
      savePlan();
      if(term&&!termIncludes(term,pdate)){
        const date=[0,1,2,3,4,5,6].map(n=>shiftDate(term.first,n)).find(d=>items.some(i=>i.days.includes(planDay(d))));
        setRouteDate(date||term.first);
      }
    }
    if(kind==='acts'&&added.length)setRouteDate(added[0].date);
    pendingImport=null;
    warn=added.length?`Added ${added.length} ${kind==='classes'?'class meeting':'event'}${added.length===1?'':'s'}.`:`These ${kind==='classes'?'meetings':'events'} are already in your week.`;
    drawPlan();
  });
  on('read',()=>{
    const raw=$('paste').value;
    const parsed=parseSchedule(raw,c=>!!targets[c]?.b.code);
    const added=addPlanItems(parsed);
    warn=!parsed.length?'No class times found. Try CS 312 MWF 10-11 a.m. GDC 2.216.':added.length?`Added ${added.length} class meeting${added.length===1?'':'s'}.`:'These meetings are already in your week.';
    drawPlan();
    if(!parsed.length){
      $('paste').value=raw;
      $('paste').closest('details').open=true;
    }
  });
  const grab=()=>({
    ...pend,type:$('f-type')?.value||'Class',name:$('f-name').value.trim(),locText:$('f-loc').value,room:$('f-room')?.value||'',
    start:$('f-start').value,end:$('f-end').value,
    days:pend?.date?pend.days:$('f-days')?[...$('f-days').querySelectorAll('[aria-pressed=true]')].map(b=>b.dataset.d).join(''):pend?.days||''
  });
  on('f-online',()=>{pend=grab();pend.online=!pend.online;if(!pend.online)pend.async=false;drawPlan()});
  on('f-async',()=>{pend=grab();pend.async=!pend.async;drawPlan()});
  on('f-pin',()=>{
    pend=grab();
    $('plan').hidden=true;
    $('bigdir').hidden=true;
    $('maph').textContent='Click the spot to drop a pin';
    pickMode=p=>{if(p){pend.pin=p;pend.locText=''}$('plan').hidden=false;drawPlan()};
    view.x=-200;view.z=0;view.s=.8;
    bigMap();$('big').hidden=false;
  });
  on('f-add',()=>{
    const {locText,...v}=grab();
    const loc=matchPlace(locText)||matchImportedPlace(locText.trim());
    const pin=loc?null:v.pin;
    let error='';
    if(!v.name)error='Give it a name.';
    else if(v.async)error='';
    else if(!v.days)error='Pick at least one day.';
    else if(mins(v.start)===null||mins(v.end)===null||mins(v.end)<=mins(v.start))error='The end time must be after the start time.';
    else if(!loc&&!pin&&!v.online&&(v.type==='Class'||locText.trim())&&!(v.id&&locText.trim()===v.seen)){
      error=locText?`No building or house matches "${locText}". Pick one from the list or drop a pin.`:'Choose a place or drop a pin.';
    }
    if(error){pend={...v,locText};warn=error}
    else{
      const item={...v,loc,pin,...(v.async?{days:'',start:'',end:''}:{})};
      if(loc!==v.loc||v.start!==pend?.start||v.end!==pend?.end||v.days!==pend?.days||v.async!==pend?.async)delete item.roomByDate;
      if(v.id){
        item.scheduleEdited=true;
        plan.items=plan.items.map(i=>i.id===v.id?item:i);
        savePlan();
        warn=`Updated ${v.name}.`;
      }else{
        warn=addPlanItems([item]).length?`Added ${v.name}.`:'This meeting is already in your week.';
      }
      pend=null;
    }
    drawPlan();
  });
  const hm=$('f-home');
  if(hm)hm.onchange=()=>{
    const k=matchPlace(hm.value);
    if(!k&&hm.value.trim()){
      hm.setCustomValidity('Choose a campus place from the list.');
      hm.reportValidity();
      return;
    }
    plan.home=k;savePlan();drawPlan();
  };
  if(hm)hm.oninput=()=>hm.setCustomValidity('');
  const dateInput=$('route-date');
  if(dateInput)dateInput.onchange=()=>{if(dateInput.value&&planDay(dateInput.value)){setRouteDate(dateInput.value);drawPlan()}};
  for(const b of $('pbody').querySelectorAll('#f-days button'))b.onclick=()=>b.setAttribute('aria-pressed',b.getAttribute('aria-pressed')!=='true');
  for(const b of $('pbody').querySelectorAll('#p-days button'))b.onclick=()=>{
    setRouteDate(shiftDate(pdate,DAYS.indexOf(b.dataset.d)-DAYS.indexOf(planDay(pdate))));
    drawPlan();
  };
  for(const b of $('pbody').querySelectorAll('[data-date]'))b.onclick=()=>{pend=pendingImport=null;setRouteDate(b.dataset.date);openPlan('routes')};
  for(const b of $('pbody').querySelectorAll('[data-del]'))b.onclick=()=>{
    plan.items=plan.items.filter(i=>i.id!==b.dataset.del);
    if(pend?.id===b.dataset.del)pend=null;
    savePlan();drawPlan();
  };
  for(const b of $('pbody').querySelectorAll('[data-edit]'))b.onclick=()=>{
    const i=plan.items.find(i=>i.id===b.dataset.edit);
    pend={...i,locText:i.loc?PLACES.find(p=>p.key===i.loc)?.label||'':i.pin?'':i.seen||''};
    ptab=i.type==='Class'?'classes':'acts';
    drawPlan();
    $('f-loc').focus();
  };
  for(const b of $('pbody').querySelectorAll('[data-free]'))b.onclick=()=>{const day=itemsOn(pdate),k=day.findIndex(i=>i.id===b.dataset.free),i=day[k],p=prevSpot(day,k);rq.item=i.id;rq.near=p?{cx:p.x,cz:p.z}:null;rq.date=pdate;rq.d=DAYS.indexOf(planDay(pdate));rq.m=mins(i.start);rq.end=mins(i.end);rq.only=true;openRooms(nearRooms(p?p.x:0,p?p.z:0))};
  for(const b of $('pbody').querySelectorAll('[data-walk]'))b.onclick=()=>startGuide(+b.dataset.walk);
  for(const b of $('pbody').querySelectorAll('[data-tele]'))b.onclick=()=>{const i=itemsOn(pdate).find(i=>i.id===b.dataset.tele);if(!i)return;const s=spotOf(i);$('plan').hidden=true;audio();reset();st.wander=true;st.clock=mins(i.start);st.rate=.12;place(s.n,0);if(s.b)camYaw=me.yaw=Math.atan2(s.b.cx-me.x,-(s.b.cz-me.z));mode='play';hud();toast(`${i.name}, ${s.b?s.b.name:'your pin'}.`,4)};
}
function addPlanItems(items){
  const added=[];
  for(const item of items){
    const exists=plan.items.some(saved=>{
      if(item.source==='calendar'&&saved.source==='calendar'&&item.uid&&saved.uid===item.uid&&item.date===saved.date)return true;
      const location=saved.loc||saved.seen||'', incoming=item.loc||item.seen||'';
      return item.type===saved.type&&item.name.toLowerCase()===saved.name.toLowerCase()&&item.days===saved.days
        && item.date===saved.date&&item.start===saved.start&&item.end===saved.end&&location===incoming
        && (item.room||'')===(saved.room||'')&&(!item.unique||!saved.unique||item.unique===saved.unique)
        && item.pin?.x===saved.pin?.x&&item.pin?.z===saved.pin?.z;
    });
    if(!exists){
      const saved={...item,id:Date.now().toString(36)+Math.random().toString(36).slice(2,9)};
      plan.items.push(saved);
      added.push(saved);
    }
  }
  if(added.length)savePlan();
  return added;
}
/* guided walk between two stops */
function startGuide(k){const day=itemsOn(pdate),it=day[k],from=prevSpot(day,k),to=it&&spotOf(it);if(!from||!to)return;
  const w=walkOf(from,to);if(!w||!w.d)return;
  $('plan').hidden=true;audio();reset();place(from.n,0);
  st.guide={it,to,k,next:day.slice(k+1).map(spotOf).find(Boolean),x:to.n.x,z:to.n.z,w};st.clock=Math.max(0,mins(it.start)-Math.ceil(w.min)-2);st.rate=w.min/Math.max(20,w.d/7.5);reroute();
  const q=w.p[Math.min(5,w.p.length-1)];camYaw=me.yaw=Math.atan2(q.x-me.x,-(q.z-me.z));mode='play';hud();toast(`To ${it.name}. About ${Math.ceil(w.min)} min at a normal walk.`,4)}
function reroute(){const g=st.guide,r=pathTo(near(me.x,me.z),g.to.n);st.route=r?r.p:null;g.left=r?r.d:0;drawRoute(st.route);beam.visible=true;beam.position.set(g.x,Y(g.x,g.z)+60,g.z)}
function guideHud(){const g=st.guide;setProfessorHud(g.it);$('marks').hidden=true;$('course').textContent=g.it.name+(g.to.b?', '+g.to.b.name:'');$('code').textContent=g.to.b?(g.to.b.code||g.to.b.name.split(' ')[0]):'Pin'}
let gt=0;function guideTick(){const g=st.guide,d=g.to.b?polyDist(g.to.b,me.x,me.z):Math.hypot(g.x-me.x,g.z-me.z);
  if((gt-=.016)<0){gt=.5;if(st.route){let bi=0,bd=1e9;st.route.forEach((n,i)=>{const q=(n.x-me.x)**2+(n.z-me.z)**2;if(q<bd){bd=q;bi=i}});if(bd>45*45)reroute();else{let s=Math.sqrt(bd);for(let i=bi+1;i<st.route.length;i++)s+=Math.hypot(st.route[i].x-st.route[i-1].x,st.route[i].z-st.route[i-1].z);g.left=s}}}
  $('bell').textContent=Math.max(1,Math.ceil(g.left/1.34/60))+' min';$('bell').classList.remove('late');$('dist').textContent=Math.round(Math.max(d,g.left)*3.281/10)*10+' ft left';
  if(d<3.2||(!g.to.b&&d<6)||Math.hypot(g.x-me.x,g.z-me.z)<3){mode='card';release();chime([523,659,784]);drawRoute(null);beam.visible=false;const next=g.next&&g.next.n!==g.to.n&&walkOf(g.to,g.next),dd=itemsOn(pdate),kk=Math.max(g.k+1,dd.findIndex((q,j)=>j>g.k&&spotOf(q)));st.guide=null;st.route=null;st.wander=true;
    $('bell').textContent='';$('dist').textContent='Arrived';
    sheet(`<h2>You made it</h2><p>${esc(g.it.name)} meets at ${g.to.b?esc(meetingPlace(g.it)):'your pin'}. In real life this walk takes about ${Math.ceil(g.w.min)} minutes.</p>`,[...(g.to.b&&g.it.room&&ROOMS[g.to.key]?.includes(g.it.room)?[['Go inside to '+g.it.room,()=>{mode='play';hud();enter(g.to.key,g.it.room)}]]:[]),...(next?[['Walk to the next stop',()=>startGuide(kk)]]:[]),['Back to my week',()=>{toTitle();openPlan('routes')}],['Look around',()=>{mode='play';hud()}]])}}
function switchPlanTab(tab){
  editingProfessor='';
  pend=pendingImport=null;
  ptab=tab;
  drawPlan();
  $('plan').scrollTop=0;
}
{const dl=$('places');dl.innerHTML=PLACES.map(p=>`<option value="${esc(p.label)}"></option>`).join('');$('planx').onclick=closePlan;for(const b of $('ptabs').children)b.onclick=()=>switchPlanTab(b.dataset.t)}
