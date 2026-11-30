/* ---------- Campus directory: openDirectory(cat?) ---------- */
const dirFav=new Set(store.get('dirfav',[])),dirDone=store.get('dirstart',{});
const dirS={q:'',cat:'all',ids:null,idsLabel:'',n:60,sort:'near',view:'list',back:'play',opener:null,all:null};
const dirP=mkE('div','sheet');dirP.id='dirp';dirP.hidden=true;dirP.setAttribute('role','dialog');dirP.setAttribute('aria-modal','true');dirP.setAttribute('aria-label','Campus directory');
const dirI=mkE('div');dirP.append(dirI);document.body.appendChild(dirP);
{const s=document.createElement('style');s.textContent='#dirp{position:fixed;z-index:41}#dirp>div{width:min(780px,100%);box-sizing:border-box}.dhead{display:flex;justify-content:space-between;align-items:center;gap:12px}.dhead h2{font-size:28px}.dsearch{width:100%;box-sizing:border-box;font:400 16px var(--body);border:2px solid var(--ink);padding:10px 12px;border-radius:0;background:#fff;color:var(--ink)}.dchips{display:flex;flex-wrap:wrap;gap:6px}.dchips button,.dtabs button{border:2px solid var(--ink);background:var(--page);color:var(--ink);padding:5px 10px;font:600 13px var(--body);cursor:pointer;min-height:34px;border-radius:0}.dchips button[aria-pressed=true],.dtabs button[aria-pressed=true]{background:var(--ink);color:var(--page)}.dtabs{display:flex;gap:6px;flex-wrap:wrap}.dlist{display:grid;gap:10px;max-height:58vh;overflow:auto;padding-right:4px}.dcard{border:2px solid var(--ink);background:#fff;padding:12px;display:grid;gap:6px}.dcard h3{font:800 18px/1.15 var(--display);margin:0}.dtop{display:flex;justify-content:space-between;gap:8px;align-items:start}.dcard p{margin:0;line-height:1.4}.dmeta{font-size:13px;color:#33415f}.dbadge{display:inline-block;border:1px solid var(--ink);padding:0 5px;font:700 11px var(--body);margin-right:6px;background:var(--lime)}.dbadge.u{background:#f6d9a8}.dcard .go{gap:6px}.dcard .btn{padding:6px 10px;font-size:13px;min-height:34px}.dstar{border:2px solid var(--ink);background:var(--page);min-width:36px;min-height:34px;font:700 13px var(--body);cursor:pointer;border-radius:0}.dstar[aria-pressed=true]{background:var(--burnt);color:#fff}.dchk{display:grid;gap:8px}.dchk label{display:flex;gap:10px;align-items:center;font-weight:700}.dchk input{width:22px;height:22px;accent-color:var(--burnt)}.dstep{border:2px solid var(--ink);background:#fff;padding:10px;display:grid;gap:6px}.dstep .go{gap:6px}#bdir svg{width:24px;height:24px;fill:none;stroke:var(--ink);stroke-width:2}@media(max-width:620px){#dirp>div{padding:16px 14px}.dlist{max-height:52vh}.dhead h2{font-size:24px}}';document.head.appendChild(s)}
const dirCatName=id=>(DIR_CATS.find(c=>c[0]===id)||[0,id])[1];
/* ---- place lookup ---- */
const dirB=k=>targets[k]?targets[k].b:blds.find(b=>b.code===k||b.name===k)||null;
function dirPos(e){
  if(e.pos!==undefined)return e.pos;
  let r=null;const l=e.loc;
  if(e.xz)r={x:e.xz[0],z:e.xz[1]};
  else if(l&&l.startsWith('p:')){const q=pois.find(q=>q[3]===l.slice(2));if(q)r={x:q[1],z:q[2]}}
  else if(l){const b=dirB(l);if(b)r={x:b.cx,z:b.cz,key:targets[l]?l:(b.code&&targets[b.code]?b.code:null),b}}
  if(r&&r.b&&!r.key){const k=Object.keys(targets).find(k=>targets[k].b===r.b);if(k)r.key=k}
  return e.pos=r;
}
/* ---- entries: curated plus storefronts, buildings and stops mapped in the sim ---- */
const dirKind={cafe:'nearby',bakery:'nearby',pastry:'nearby',ice_cream:'nearby',restaurant:'nearby',fast_food:'nearby',pub:'nearby',bar:'nearby',beverages:'nearby',convenience:'shops',variety_store:'shops',department_store:'shops',pharmacy:'shops',chemist:'shops',bank:'shops',clothes:'shops',shoes:'shops',gift:'shops',copyshop:'shops',computer:'shops',second_hand:'shops',collector:'shops',bicycle:'transit',place_of_worship:'faith',apartments:'offcampus'};
const dirKindText={cafe:'Cafe or coffee shop',bakery:'Bakery',pastry:'Bakery',ice_cream:'Ice cream',restaurant:'Restaurant',fast_food:'Quick food',pub:'Bar or pub',bar:'Bar',beverages:'Drinks',convenience:'Convenience store',variety_store:'Store',department_store:'Store',pharmacy:'Pharmacy',chemist:'Pharmacy and drugstore',bank:'Bank or credit union',clothes:'Clothing store',shoes:'Shoe store',gift:'Gift shop',copyshop:'Copy, print or shipping',computer:'Computer store',second_hand:'Thrift shop',collector:'Collectibles',bicycle:'Bike shop',place_of_worship:'Place of worship',apartments:'Private student apartments or housing'};
function dirBuild(){
  if(dirS.all)return dirS.all;
  const all=DIR.map((e,i)=>({...e,o:i}));
  const have=new Set(all.map(e=>e.name.toLowerCase()));
  const seen=new Set();let o=all.length;
  for(const q of pois){
    if(!Array.isArray(q)||q[0]!=='po'||!q[3])continue;const cat=dirKind[q[4]];if(!cat)continue;
    const key=q[3].toLowerCase()+'@'+Math.round(q[1]/30)+','+Math.round(q[2]/30);
    if(seen.has(key))continue;seen.add(key);
    if(all.some(e=>e.pos!==null&&e.loc==='p:'+q[3]))continue;
    if(have.has(q[3].toLowerCase())&&DIR.some(e=>e.loc==='p:'+q[3]))continue;
    const apt=cat==='offcampus';
    all.push({id:'poi:'+q[3].toLowerCase().replace(/[^a-z0-9]+/g,'-')+':'+Math.round(q[1])+','+Math.round(q[2]),cat,name:q[3],loc:null,xz:[q[1],q[2]],where:apt?'West Campus area':'Near campus',desc:(dirKindText[q[4]]||'Mapped place')+'.'+(apt?' Privately owned. Compare rates and lease terms on the property’s own website.':' Hours and menus are on the place’s own page.'),url:'',search:true,checked:DIR_CHECKED,o:o++,t:q[4],dyn:1});
  }
  for(const q of stops){
    if(!q[3])continue;
    all.push({id:'stop:'+Math.round(q[1])+','+Math.round(q[2]),cat:'transit',name:'Bus stop: '+q[3],loc:null,xz:[q[1],q[2]],where:'Mapped CapMetro stop',desc:'Mapped bus stop. Check CapMetro for current routes and arrival times.',url:'https://www.capmetro.org/',checked:DIR_CHECKED,o:o++,t:'bus capmetro stop',dyn:1});
  }
  for(const e of all)e.hay=(e.name+' '+dirCatName(e.cat)+' '+e.where+' '+e.desc+' '+(e.t||'')+' '+(e.loc&&!e.loc.startsWith('p:')&&e.loc!=='xz'?e.loc:'')).toLowerCase();
  return dirS.all=all;
}
const dirPlaying=()=>!$('hud').hidden&&mode!=='title';
function dirMin(e){const p=dirPos(e);if(!p||!dirPlaying())return null;const d=Math.hypot(p.x-me.x,p.z-me.z);return{d,min:Math.max(1,Math.ceil(d*1.25/1.34/60))}}
function dirList(){
  let a=dirBuild();
  if(dirS.ids)a=a.filter(e=>dirS.ids.includes(e.id));
  else if(dirS.cat==='saved')a=a.filter(e=>dirFav.has(e.id));
  else if(dirS.cat!=='all')a=a.filter(e=>e.cat===dirS.cat);
  const toks=dirS.q.toLowerCase().split(/\s+/).filter(Boolean);
  if(toks.length)a=a.filter(e=>toks.every(t=>e.hay.includes(t)));
  const near=dirPlaying()&&dirS.sort==='near';
  const score=e=>{if(!toks.length)return 0;const n=e.name.toLowerCase();return toks.every(t=>n.startsWith(t)||n.includes(' '+t))?0:toks.every(t=>n.includes(t))?1:2};
  const dist=e=>{const m=dirMin(e);return m?m.d:1e9};
  return a.map(e=>[e,score(e),near?dist(e):0]).sort((p,q)=>p[1]-q[1]||(near?p[2]-q[2]:(p[0].dyn||0)-(q[0].dyn||0)||p[0].o-q[0].o)).map(p=>p[0]);
}
/* ---- actions ---- */
function dirClose(keepMode){
  dirP.hidden=true;
  if(!keepMode&&mode==='card'&&dirS.back==='play')mode='play';
  const o=dirS.opener;dirS.opener=null;if(o&&o.focus&&document.contains(o))try{o.focus()}catch{}
}
function dirStartRoam(){
  if(!$('hud').hidden&&mode!=='title')return true;
  if(typeof wander!=='function')return false;
  wander();return !$('hud').hidden;
}
function dirGo(e,how){
  const p=dirPos(e);if(!p)return;
  if(how==='rooms'){const k=p.key;dirClose(true);mode=dirS.back==='play'?'play':'title';if(k)openRooms(k);return}
  dirClose(true);dirS.back='play';
  if(!dirStartRoam()){toast('Could not start free roam.',2.2);return}
  mode='play';
  if(how==='tele'){const n=p.key&&targets[p.key]?targets[p.key].n:near(p.x,p.z);teleport(n.x,n.z);hud();return}
  if(how==='map'){mode='play';openMap();view.x=p.x;view.z=p.z;dropPin(p.x,p.z);return}
  if(st.leg){toast('Finish your class walk first, or teleport.',2.4);return}
  if(p.key&&targets[p.key]){walkTo(p.key);return}
  const n=near(p.x,p.z),to={key:'dir',label:e.name,x:n.x,z:n.z,n},w=walkOf({n:near(me.x,me.z)},to)||{min:2,d:80,up:0,p:[]};
  st.leg=null;st.wander=true;st.guide={it:{name:e.name,room:'',start:'10:00'},to,k:0,n:1,x:n.x,z:n.z,w};st.rate=w.min/Math.max(20,w.d/7.5);reroute();hud();toast(`To ${e.name}. About ${Math.ceil(w.min)} min at a normal walk.`,3.5);
}
function dirFavToggle(e){if(dirFav.has(e.id))dirFav.delete(e.id);else dirFav.add(e.id);store.set('dirfav',[...dirFav])}
/* ---- rendering ---- */
function dirCard(e){
  const c=mkE('article','dcard'),top=mkE('div','dtop'),h=mkE('h3','',e.name),star=mkE('button','dstar',dirFav.has(e.id)?'Saved':'Save');
  star.type='button';star.setAttribute('aria-pressed',dirFav.has(e.id));star.setAttribute('aria-label',(dirFav.has(e.id)?'Remove from saved: ':'Save: ')+e.name);
  star.onclick=()=>{dirFavToggle(e);star.setAttribute('aria-pressed',dirFav.has(e.id));star.textContent=dirFav.has(e.id)?'Saved':'Save';star.setAttribute('aria-label',(dirFav.has(e.id)?'Remove from saved: ':'Save: ')+e.name);if(dirS.cat==='saved')dirDraw(true)};
  top.append(h,star);c.append(top);
  const meta=mkE('div','dmeta'),b1=mkE('span','dbadge',dirCatName(e.cat));meta.append(b1);
  if(e.u)meta.append(mkE('span','dbadge u','Not fully verified'));
  const p=dirPos(e),bn=p&&p.b&&p.b.name&&e.where.indexOf(p.b.name)<0&&!(e.loc&&e.loc.startsWith('p:'))?p.b.name+(p.key&&p.key!==p.b.name&&p.b.code?' ('+p.key+')':''):'';
  const wt=[bn,e.where].filter(Boolean).join(' · '),m=dirMin(e);
  meta.append(document.createTextNode((wt?wt:'')+(m?(wt?' · ':'')+'about '+m.min+' min walk':'')));
  c.append(meta,mkE('p','',e.desc));
  if(e.p){const ph=mkE('div','dmeta','Published office phone: ');const a=mkE('a','',e.p);if(/^[0-9-]{3,12}$/.test(e.p))a.href='tel:'+e.p.replace(/[^0-9]/g,'');ph.append(a);c.append(ph)}
  const g=mkE('div','go');
  const btn=(t,f,hot)=>{const b=mkE('button','btn'+(hot?' hot':''),t);b.type='button';b.onclick=f;b.setAttribute('aria-label',t+': '+e.name);g.append(b)};
  if(p){btn('Walk there',()=>dirGo(e,'walk'),true);btn('Teleport',()=>dirGo(e,'tele'));btn('Show on map',()=>dirGo(e,'map'));
    if(p.key&&p.b&&p.b.code&&(ROOMS[p.key]||(RDATA&&RDATA.b&&RDATA.b[p.key])))btn('Rooms',()=>dirGo(e,'rooms'))}
  if(/^https:\/\//.test(e.url)){const a=mkE('a','btn sm',e.dyn&&e.cat==='transit'?'CapMetro':'Official page');a.href=e.url;a.target='_blank';a.rel='noopener noreferrer';a.setAttribute('aria-label','Official page for '+e.name+' (opens in a new tab)');g.append(a)}
  else if(e.search){const a=mkE('a','btn sm','Find website');a.href='https://duckduckgo.com/?q='+encodeURIComponent(e.name+' Austin TX');a.target='_blank';a.rel='noopener noreferrer';a.setAttribute('aria-label','Search the web for '+e.name+' (opens in a new tab)');g.append(a)}
  c.append(g);return c;
}
const dirSteps=[
 ['id','Get your UT ID','Upload a photo, then pick up your card.',['essentials:ut-id-center','essentials:its-service-desk-it-help']],
 ['dorm','Find your housing','Walk to your hall, or compare places near campus.',['cat:housing']],
 ['onestop','Check billing, aid and registration','Texas One Stop handles most questions.',['essentials:texas-one-stop','essentials:student-services-building-ssb']],
 ['classes','Find your classes with the planner','Build your week and see your routes.',['plan']],
 ['health','Know where health services are','Clinic, pharmacy and counseling are all in the Student Services Building.',['health:university-health-services-uhs','health:counseling-and-mental-health-center-cmhc','health:uhs-pharmacy']],
 ['study','Find a place to study and get help','Libraries, tutoring and the writing center.',['study:perry-casta-eda-library-pcl','essentials:sanger-learning-center','essentials:university-writing-center']],
 ['gym','Find the gym','Free for students with ID; check Texas Rec Sports.',['rec:gregory-gymnasium','rec:recreational-sports-center-rsc']],
 ['food','Find groceries and food','Campus markets, the UT Outpost and stores near campus.',['dining:jester-city-market','essentials:ut-outpost-food-pantry','shops:target','shops:cvs-pharmacy']],
 ['transit','Learn transit and parking','Shuttle, buses, garages and bikes.',['transit:ut-shuttle','transit:capmetro-buses-and-rail-near-campus','essentials:parking-and-transportation-services']],
 ['trad','Learn the Longhorn traditions','Hook ’em, the school songs, Bevo, the Tower lights and more.',['trad']],
 ['safe','Save safety numbers','UTPD, emergency phones and crisis support.',['safety:utpd','health:counseling-and-mental-health-center-cmhc']]
];
function dirDrawStart(){
  const box=mkE('div','dchk');
  const done=dirSteps.filter(s=>dirDone[s[0]]).length;
  box.append(mkE('p','',`New to UT? Work through this list. Checked items are saved on this device (${done} of ${dirSteps.length}).`));
  for(const[id,t,d,ids]of dirSteps){
    const st1=mkE('div','dstep'),lab=mkE('label'),cb=document.createElement('input');cb.type='checkbox';cb.checked=!!dirDone[id];
    cb.onchange=()=>{if(cb.checked)dirDone[id]=1;else delete dirDone[id];store.set('dirstart',dirDone);dirDrawStart2()};
    lab.append(cb,document.createTextNode(t));st1.append(lab,mkE('p','',d));
    const g=mkE('div','go');
    if(ids[0]==='plan'){const b=mkE('button','btn sm hot','Open the planner');b.type='button';b.onclick=()=>{dirClose(true);dirS.back='play';if($('hud').hidden||mode==='title')$('myweek').click();else if(typeof openPlan==='function')openPlan()};g.append(b)}
    else if(ids[0]==='trad'){const b=mkE('button','btn sm hot','Open traditions');b.type='button';b.onclick=()=>{dirClose(true);if(mode==='card'&&!$('hud').hidden)mode='play';openTraditions()};g.append(b)}
    else if(ids[0].startsWith('cat:')){const b=mkE('button','btn sm hot','See housing');b.type='button';b.onclick=()=>{dirS.view='list';dirS.cat=ids[0].slice(4);dirS.ids=null;dirS.q='';dirS.n=60;dirDraw()};g.append(b)}
    else{const b=mkE('button','btn sm hot','See places');b.type='button';b.onclick=()=>{dirS.view='list';dirS.ids=ids;dirS.idsLabel=t;dirS.cat='all';dirS.q='';dirS.n=60;dirDraw()};g.append(b)}
    st1.append(g);box.append(st1);
  }
  return box;
}
function dirDrawStart2(){const o=$('dirp').querySelector('.dchk');if(o)o.replaceWith(dirDrawStart())}
function dirDraw(keepFocus){
  const head=mkE('div','dhead'),x=mkE('button','btn','Close');x.type='button';x.onclick=()=>dirClose();head.append(mkE('h2','','Campus directory'),x);
  const tabs=mkE('div','dtabs');tabs.setAttribute('role','group');tabs.setAttribute('aria-label','View');
  for(const[v,t]of[['start','Start here'],['list','Browse and search']]){const b=mkE('button','',t);b.type='button';b.setAttribute('aria-pressed',dirS.view===v);b.onclick=()=>{dirS.view=v;dirDraw()};tabs.append(b)}
  if(dirS.view==='start'){dirI.replaceChildren(head,tabs,dirDrawStart(),mkE('small','','Entries checked '+DIR_CHECKED+'. UT moves and renames offices often, so confirm on the official page.'));return}
  const q=document.createElement('input');q.type='search';q.className='dsearch';q.placeholder='Search places, offices, buildings';q.setAttribute('aria-label','Search the directory');q.value=dirS.q;q.autocomplete='off';
  const chips=mkE('div','dchips');chips.setAttribute('role','group');chips.setAttribute('aria-label','Categories');
  const mk=(id,t)=>{const b=mkE('button','',t);b.type='button';b.setAttribute('aria-pressed',!dirS.ids&&dirS.cat===id);b.onclick=()=>{dirS.cat=id;dirS.ids=null;dirS.n=60;dirDraw()};chips.append(b)};
  mk('all','All');mk('saved','Saved'+(dirFav.size?' ('+dirFav.size+')':''));for(const[id,t]of DIR_CATS)if(id!=='start')mk(id,t);
  const bar=mkE('div','go'),count=mkE('small','');count.setAttribute('role','status');count.setAttribute('aria-live','polite');
  const list=mkE('div','dlist');list.tabIndex=-1;
  const sortB=mkE('button','btn sm','');sortB.type='button';sortB.hidden=!dirPlaying();
  const fill=()=>{
    const r=dirList();list.replaceChildren();const shown=r.slice(0,dirS.n);
    for(const e of shown)list.append(dirCard(e));
    if(r.length>shown.length){const more=mkE('button','btn','Show more ('+(r.length-shown.length)+' left)');more.type='button';more.onclick=()=>{const y=list.scrollTop;dirS.n+=60;fill();list.scrollTop=y};list.append(more)}
    if(!r.length)list.append(mkE('p','','Nothing matches. Try fewer words or another category.'));
    count.textContent=r.length+(r.length===1?' place':' places')+(dirS.ids?' for "'+dirS.idsLabel+'"':'')+(dirPlaying()&&dirS.sort==='near'?', nearest first':'');
    sortB.textContent=dirS.sort==='near'?'Sorted: nearest':'Sorted: curated';sortB.setAttribute('aria-pressed',dirS.sort==='near');
  };
  q.oninput=()=>{dirS.q=q.value;dirS.n=60;fill();list.scrollTop=0};
  sortB.onclick=()=>{dirS.sort=dirS.sort==='near'?'list':'near';fill()};
  bar.append(sortB);
  if(dirS.ids){const clr=mkE('button','btn sm','Show everything');clr.type='button';clr.onclick=()=>{dirS.ids=null;dirDraw()};bar.append(clr)}
  dirI.replaceChildren(head,tabs,q,chips,bar,count,list,mkE('small','','Checked '+DIR_CHECKED+'. Hours are not shown: use each Official page. Items marked not fully verified may have moved. Storefronts, bus stops and apartments come from the sim’s map.'));
  fill();if(!keepFocus)q.focus();
}
function openDirectory(cat){
  if(!dirP.hidden)return;
  if(mode==='map'){$('big').hidden=true;mode='play'}
  if(mode!=='title'&&mode!=='play')return;
  dirS.opener=document.activeElement;dirS.back=mode==='play'?'play':mode;
  if(mode==='play'){mode='card';release()}
  dirS.ids=null;dirS.q='';dirS.n=60;dirS.all=null;
  if(cat==='start'||cat===undefined&&!store.get('dirseen',false)){dirS.view='start';dirS.cat='all'}
  else{dirS.view='list';dirS.cat=cat&&(cat==='saved'||DIR_CATS.some(c=>c[0]===cat))?cat:'all'}
  store.set('dirseen',true);
  dirP.hidden=false;dirDraw();
}
window.openDirectory=openDirectory;
addEventListener('keydown',e=>{if(e.key==='Escape'&&!dirP.hidden){e.stopImmediatePropagation();dirClose()}},true);
dirP.addEventListener('click',e=>{if(e.target===dirP)dirClose()});
/* buttons: home page and in-game tool strip */
{
 const b=mkE('button','btn','Campus directory');b.type='button';b.id='dirbtn';b.onclick=()=>openDirectory();
 const g=mkE('div','go');g.append(b);const best=$('best');if(best)best.before(g);
 const t=mkE('button');t.id='bdir';t.type='button';t.setAttribute('aria-label','Campus directory');t.title='Campus directory';
 t.innerHTML='<svg viewBox="0 0 24 24"><path d="M12 21s-6-5.500-6-11a6 6 0 0 1 12 0c0 5.500-6 11-6 11z"/><circle cx="12" cy="10" r="2.200"/></svg>';
 t.onclick=()=>{if(mode==='play')openDirectory()};const m=$('bmap');if(m)m.after(t);
}
/* map labels for the three places new students look for first */
if(typeof PINS!=='undefined')for(const[k,s]of[['FAC','ID Center'],['Student Services Building','Health'],['MAI','One Stop']]){
 const b=dirB(k);if(b&&!PINS.some(p=>p.s===s))PINS.push({x:b.cx,z:b.cz,s,bg:'#dfe7c8',fg:'#15233f'});
}
