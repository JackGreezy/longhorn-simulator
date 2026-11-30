/* ---------- settings panel, key map, cameras, map pin, weather and the free roam clock ---------- */
const WX={cloud:0,rain:0,fog:0};
const _wg=new T.Color();
const el=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x!==undefined)e.textContent=x;return e};
const SDEF=()=>({c:{sens:1,invY:false,view:'third',side:1},p:{fly:true,rivals:true,rivalF:1,chat:true,powerups:true,heat:true,traffic:true,crowd:2,infScoot:false,bigHead:false,lowG:false,wx:'live'},d:{quality:touch?1:2,fov:60,camDist:1,mapNames:true,mini:true,hud:1,clockwx:true,signs:true,reduce:false,vol:1},n:{names:true}});
const SET=(()=>{const d=SDEF();let s={};try{s=store.get('settings',{})||{}}catch{}for(const g in d)for(const k in d[g]){const v=s[g]&&s[g][k];if(v!==undefined&&typeof v===typeof d[g][k]&&(typeof v!=='number'||isFinite(v)))d[g][k]=v}return d})();
const saveSet=()=>store.set('settings',SET);
const reduced=()=>calm||SET.d.reduce;

/* ----- key map ----- */
const KGROUPS=[['Move',[['fwd','Forward','w'],['back','Back','s'],['left','Left','a'],['right','Right','d'],['run','Run','shift'],['jump','Jump',' ']]],
 ['Ride',[['scooter','Scooter','f']]],['Fly',[['fly','Fly on or off','v'],['rise','Rise',' '],['sink','Sink','c']]],
 ['Camera',[['camNext','Next view','b'],['camFirst','First person','i'],['camSwap','Swap shoulder','o']]],
 ['World',[['map','Map','m'],['rooms','Rooms','r'],['inside','Go inside','e'],['hook','Hook ’em','q'],['tod','Time of day','n'],['fun','Emotes menu','z'],['stadium','Stadium game day','g'],['speed','Speed 2x, 5x','x'],['pause','Pause','p']]],
 ['Emotes',[0,1,2,3,4,5].map(i=>['e'+i,'Emote '+(i+1),String(i+1)])]];
const KDEF={};for(const[,l]of KGROUPS)for(const[a,,k]of l)KDEF[a]=k;
const KFIX={fwd:['w','arrowup'],back:['s','arrowdown'],left:['a','arrowleft'],right:['d','arrowright']};
const KRES=new Set(['w','a','s','d','arrowup','arrowdown','arrowleft','arrowright','[',']']);
const kCompat=(a,b)=>(a==='jump'&&b==='rise')||(a==='rise'&&b==='jump');
const KB={b:{...KDEF},k:{},rev:new Map(),
 load(){try{const s=store.get('keys',{})||{};for(const a in KDEF)if(typeof s[a]==='string'&&s[a])this.b[a]=s[a]}catch{}this.build()},
 build(){this.k={};this.rev=new Map();for(const a in this.b){this.k[a]=[this.b[a],...(KFIX[a]||[])];const l=this.rev.get(this.b[a])||[];l.push(a);this.rev.set(this.b[a],l)}},
 held(a){const l=this.k[a];if(!l)return false;for(const x of l)if(key[x])return true;return false},
 acts(k){return this.rev.get(k)||[]},
 label(k){return({' ':'Space',arrowup:'↑',arrowdown:'↓',arrowleft:'←',arrowright:'→',shift:'Shift',control:'Ctrl',alt:'Alt',capslock:'Caps',backspace:'Bksp'})[k]||(k.length===1?k.toUpperCase():k[0].toUpperCase()+k.slice(1))},
 name(a){for(const[,l]of KGROUPS)for(const q of l)if(q[0]===a)return q[1];return a},
 save(){store.set('keys',this.b);this.build()},
 set(a,k){const old=this.b[a];if(k===old)return{msg:''};if(KRES.has(k)&&!(KFIX[a]&&KFIX[a].includes(k)))return{msg:this.label(k)+' is kept for moving or the nudge keys. Pick another key.'};
  const others=(this.rev.get(k)||[]).filter(o=>o!==a&&!kCompat(a,o));this.b[a]=k;let msg=this.label(k)+' now '+this.name(a).toLowerCase()+'.';
  for(const o of others){this.b[o]=old;msg+=' Swapped with '+this.name(o)+', now '+this.label(old)+'.'}
  this.save();return{msg,hit:[a,...others]}},
 reset(){this.b={...KDEF};this.save()}};
KB.load();

/* ----- cameras ----- */
const VIEWS=['third','far','shoulder','first'],VNAME={third:'Third person',far:'Far view',shoulder:'Over the shoulder',first:'First person'};
let camView=VIEWS.includes(SET.c.view)?SET.c.view:'third',camSide=SET.c.side<0?-1:1,camPrev='third';
function setView(v,quiet){camView=v;SET.c.view=v;SET.c.side=camSide;saveSet();if(v!=='first')camPitch=clamp(camPitch,-1.25,1.1);if(!quiet)toast(VNAME[v]+(v==='shoulder'?(camSide>0?', right shoulder.':', left shoulder.'):'.'),1.4);if(SUI.open)sRender()}
function camCycle(){setView(VIEWS[(VIEWS.indexOf(camView)+1)%VIEWS.length])}
function camFirstToggle(){if(camView==='first')setView(camPrev==='first'?'third':camPrev);else{camPrev=camView;setView('first')}}
function camSwap(){camSide=-camSide;if(camView==='third'||camView==='far')camView='shoulder';setView(camView)}

/* ----- apply ----- */
const QUAL=[{n:'Low',pr:1,sh:0},{n:'Medium',pr:1.25,sh:1024},{n:'High',pr:touch?1.4:1.75,sh:touch?1024:2048}];
let _qk='';
function applyQuality(){const qi=clamp(SET.d.quality|0,0,2),q=QUAL[qi];if(_qk===String(qi))return;_qk=String(qi);try{ren.setPixelRatio(Math.min(devicePixelRatio||1,q.pr));sun.castShadow=q.sh>0;if(q.sh&&sun.shadow.mapSize.x!==q.sh){sun.shadow.mapSize.setScalar(q.sh);if(sun.shadow.map){sun.shadow.map.dispose();sun.shadow.map=null}}}catch{}}
function applyHead(){const k=SET.p.bigHead?2.1:1;if(me&&me.head){me.head.scale.setScalar(k);me.head.position.y=1.6*(1-k)}}
let _pr=null;
function applyPlay(){const p=SET.p;
 if(p.rivals!==_pr){_pr=p.rivals;if(!p.rivals){for(const r of rivals){r.st='off';r.t=1e9;r.g.visible=false;r.b.s.visible=false}}else visitT=rnd(10,25)}
 trafM.visible=busM.visible=!!p.traffic;
 if(!p.chat)for(const q of chat){q.b.s.visible=false;q.n=null}
 $('bfly').hidden=!p.fly;if(!p.fly&&st.fly){st.fly=false;speedUi()}
 applyHead();const h=$('hud').classList;h.toggle('noheat',!p.heat)}
function applyDisplay(){const d=SET.d,h=$('hud');applyQuality();cam.fov=d.fov+(innerWidth<innerHeight?12:0);cam.updateProjectionMatrix();
 h.style.setProperty('--hs',d.hud);h.classList.toggle('nomini',!d.mini);h.classList.toggle('nowx',!d.clockwx);document.body.classList.toggle('rm',!!d.reduce);sndVol=clamp(d.vol,0,1)}
function applyAll(){applyDisplay();applyPlay()}
applyAll();

/* ----- crowd density: hide the tail of the NPC instances ----- */
const _cm=new T.Matrix4();
function crowdTrim(){const lim=Math.round(NN*([.25,.6,1][SET.p.crowd]??1));if(lim>=NN)return;const gc=[0,0,0,0],all=[nT,nH,nL,nR,nC,nP,nW,nY,nK];
 for(let i=0;i<NN;i++){const n=npcs[i];if(i>=lim){for(const o of all)o.setMatrixAt(i,ZM);n.mute=9}else{nT.getMatrixAt(i,_cm);nG[n.gear].setMatrixAt(gc[n.gear]++,_cm)}}
 for(const o of all)o.instanceMatrix.needsUpdate=true;nG.forEach((o,k)=>{o.count=gc[k];o.instanceMatrix.needsUpdate=true})}

/* ----- weather ----- */
const WX_URL='https://api.open-meteo.com/v1/forecast?latitude=30.286&longitude=-97.739&current=temperature_2m,weather_code,cloud_cover,wind_speed_10m,precipitation&temperature_unit=fahrenheit';
const AUS_HI=[62,66,73,80,86,92,96,97,91,82,71,63],AUS_LO=[42,45,52,59,67,74,76,76,71,61,51,43];
const AUS_ODDS=[[.30,.25,.28,.12,.05],[.28,.25,.28,.14,.05],[.32,.28,.22,.14,.04],[.30,.30,.20,.18,.02],[.22,.30,.22,.26,0],[.35,.35,.15,.15,0],[.45,.35,.10,.10,0],[.45,.35,.10,.10,0],[.35,.30,.15,.20,0],[.32,.28,.20,.18,.02],[.32,.26,.24,.14,.04],[.30,.25,.28,.12,.05]];
const rand01=(s,k)=>{let h=2166136261;const q=s+'|'+k;for(let i=0;i<q.length;i++){h^=q.charCodeAt(i);h=Math.imul(h,16777619)}h^=h>>>15;h=Math.imul(h,2246822507);h^=h>>>13;h=Math.imul(h,3266489909);h^=h>>>16;return(h>>>0)/4294967296};
function typicalWx(ds,min){const p=ds.split('-').map(Number),mi=(p[1]||1)-1,d=p[2]||15,t=(d-15)/30,mj=(mi+(t>=0?1:11))%12,f=Math.abs(t);
 const hi=lerp(AUS_HI[mi],AUS_HI[mj],f)+(rand01(ds,'h')-.5)*12,lo=lerp(AUS_LO[mi],AUS_LO[mj],f)+(rand01(ds,'l')-.5)*8;
 const od=AUS_ODDS[mi],tot=od.reduce((a,b)=>a+b,0);let r=rand01(ds,'c')*tot,ci=0;while(ci<4&&r>=od[ci]){r-=od[ci];ci++}
 const h=min/60,rs=5+rand01(ds,'rs')*14,rd=2+rand01(ds,'rd')*5;let o={cloud:.08,rain:0,fog:0,label:'Clear'};
 if(ci===1)o={cloud:.4,rain:0,fog:0,label:'Partly cloudy'};else if(ci===2)o={cloud:.85,rain:0,fog:0,label:'Cloudy'};
 else if(ci===3)o=h>=rs&&h<rs+rd?{cloud:.95,rain:.5,fog:0,label:'Light rain'}:{cloud:.85,rain:0,fog:0,label:'Cloudy'};
 else if(ci===4)o=h<10.5?{cloud:.5,rain:0,fog:.7,label:'Foggy'}:{cloud:.6,rain:0,fog:0,label:'Cloudy'};
 let hp=(h-6.5+24)%24,fr=hp<9?.5-.5*Math.cos(Math.PI*hp/9):.5+.5*Math.cos(Math.PI*(hp-9)/15);
 o.temp=Math.round(lo+(hi-lo)*fr-(ci===3&&o.rain?5:ci===2?2:0));o.tag='typical';return o}
function liveToWx(q){const c=q.code,cl=clamp(q.cloud/100,0,1);let o={cloud:cl,rain:0,fog:0,label:c===0?'Clear':c<=2?'Partly cloudy':c===3?'Overcast':'Cloudy'};
 if(c===45||c===48){o.fog=.7;o.label='Foggy'}else if(c>=51&&c<=57){o.rain=.3;o.cloud=Math.max(cl,.8);o.label='Drizzle'}
 else if((c>=61&&c<=67)||(c>=80&&c<=82)){o.rain=c===65||c===82?.9:.6;o.cloud=Math.max(cl,.9);o.label='Rain'}
 else if((c>=71&&c<=77)||c===85||c===86){o.cloud=Math.max(cl,.9);o.label='Snow'}else if(c>=95){o.rain=.9;o.cloud=1;o.label='Thunderstorms'}
 else if(q.rain>0&&o.rain===0){o.rain=.3}
 o.temp=Math.round(q.temp);o.tag='';return o}
let LIVEWX=null,wxFetchT=0,FCST=window.WXDATA||null;
/* hourly Austin forecast saved with each publish, used when the page cannot reach a live source */
(async()=>{if(!FCST)try{FCST=await(await fetch('weather.json')).json()}catch{}})();
function fcstAt(ds,min){if(!FCST||!FCST.t0)return null;const a=Date.parse(FCST.t0.slice(0,10)+'T00:00:00Z'),b=Date.parse(ds+'T00:00:00Z'),i=Math.round((b-a)/36e5)+Math.floor(min/60);if(!(i>=0&&i<FCST.t.length)||FCST.t[i]===null)return null;const j=Math.min(i+1,FCST.t.length-1),o=liveToWx({temp:lerp(FCST.t[i],FCST.t[j]??FCST.t[i],(min%60)/60),code:FCST.c[i],cloud:FCST.k[i]??0,rain:FCST.p[i]||0});o.tag='forecast';return o}
async function fetchWx(){try{const c=new AbortController(),t=setTimeout(()=>c.abort(),4000);let r;try{r=await fetch(WX_URL,{signal:c.signal})}finally{clearTimeout(t)}if(!r||!r.ok)throw 0;const j=await r.json(),q=j&&j.current;if(!q||typeof q.temperature_2m!=='number')throw 0;LIVEWX={temp:q.temperature_2m,code:q.weather_code|0,cloud:+q.cloud_cover||0,rain:+q.precipitation||0,at:Date.now()}}catch{LIVEWX=null}}
const WXO=[['live','Live (wander mode)'],['clear','Clear'],['cloudy','Cloudy'],['rain','Rain'],['fog','Fog']];
function wxNow(){const o=SET.p.wx,ds=skyDate(),min=((st.clock%1440)+1440)%1440;
 if(o==='live'&&LIVEWX&&Date.now()-LIVEWX.at<36e5&&st.wander&&!SKY.cur&&mode!=='title')return liveToWx(LIVEWX);
 if(o==='live'&&!st.wander){const w=typicalWx(ds,min);return Object.assign(w,{cloud:.2,rain:0,fog:0,label:'Clear',tag:''})}
 if(o==='live'){const f=fcstAt(ds,min);if(f)return f}
 const w=typicalWx(ds,min);
 if(o==='clear')Object.assign(w,{cloud:.05,rain:0,fog:0,label:'Clear',tag:'custom'});else if(o==='cloudy')Object.assign(w,{cloud:.9,rain:0,fog:0,label:'Cloudy',tag:'custom'});
 else if(o==='rain')Object.assign(w,{cloud:.95,rain:.6,fog:0,label:'Light rain',tag:'custom'});else if(o==='fog')Object.assign(w,{cloud:.5,rain:0,fog:.8,label:'Foggy',tag:'custom'});
 return w}
const RAIN_N=700,rainPos=new Float32Array(RAIN_N*6),rainG=new T.BufferGeometry(),rainD=[];
rainG.setAttribute('position',new T.BufferAttribute(rainPos,3));
const rainM=new T.LineSegments(rainG,new T.LineBasicMaterial({color:'#cfe0f0',transparent:true,opacity:.45,depthWrite:false,fog:false}));rainM.frustumCulled=false;rainM.visible=false;rainM.renderOrder=15;scene.add(rainM);
for(let i=0;i<RAIN_N;i++)rainD.push({x:rnd(-1e3,1e3),y:rnd(0,26),z:rnd(-1e3,1e3),v:rnd(16,24)});
function rainTick(dt){const on=WX.rain>.03&&mode!=='title'&&!ins;rainM.visible=on;if(!on)return;const n=Math.min(RAIN_N,Math.floor(RAIN_N*clamp(WX.rain*1.4,.2,1))),cx=cam.position.x,cy=cam.position.y,cz=cam.position.z,sp=reduced()?.5:1;rainG.setDrawRange(0,n*2);
 for(let i=0;i<n;i++){const q=rainD[i];q.y-=q.v*dt*sp;if(q.y<-8)q.y+=30;const x=cx+(((q.x-cx)%44)+66)%44-22,z=cz+(((q.z-cz)%44)+66)%44-22,y=cy+q.y-6,o=i*6;rainPos[o]=x;rainPos[o+1]=y;rainPos[o+2]=z;rainPos[o+3]=x+.06;rainPos[o+4]=y+.9;rainPos[o+5]=z+.02}
 rainG.attributes.position.needsUpdate=true}
let _cn=-1;
function wxTick(dt){const w=wxNow(),k=1-Math.exp(-dt*(WX.first?.8:50));WX.first=1;
 WX.cloud+=(w.cloud-WX.cloud)*k;WX.rain+=(w.rain-WX.rain)*k;WX.fog+=(w.fog-WX.fog)*k;
 const cn=Math.round(3+WX.cloud*11);if(cn!==_cn){_cn=cn;clouds.children.forEach((c,i)=>{c.visible=i<cn})}
 if((wxTick.t=(wxTick.t||0)-dt)<0){wxTick.t=.5;const free=st.wander&&mode==='play'&&!ins;
  $('wxhud').hidden=!free||!SET.d.clockwx;if(!$('wxhud').hidden){const a=fmt(st.clock),b=w.label+', '+w.temp+'°F';if($('wxt').textContent!==a)$('wxt').textContent=a;if($('wxl').textContent!==b)$('wxl').textContent=b;$('wxk').textContent=w.tag||''}
  $('live').hidden=!(free&&typeof LIVE!=='undefined'&&LIVE.ok)}
 if(Date.now()>wxFetchT){wxFetchT=Date.now()+9e5;fetchWx()}
 rainTick(dt)}

/* ----- free roam helpers run every frame ----- */
function setTick(dt){
 if(mode==='title'||mode==='play'){if(!ins)crowdTrim()}
 const p=SET.p;
 if(p.infScoot&&st.ride>0&&mode==='play')st.ride=26;
 if(!p.heat){st.cool=100;st.hot=false}
 if(p.rivals&&visitT<1e8&&p.rivalF!==1)visitT-=dt*(p.rivalF-1);
 wxTick(dt);pinTick(dt);
 if(!touch&&mode==='play'){const pr=$('prompt'),t=pr.textContent,m=/^([EFQ])  /.exec(t);if(m){const lab=KB.label(KB.b[{E:'inside',F:'scooter',Q:'hook'}[m[1]]]);if(lab!==m[1])pr.textContent=lab+t.slice(1)}}}

/* ----- map pin ----- */
let MP=null,pinTxt='';
const pinBeam=new T.Mesh(new T.CylinderGeometry(1,1,120,12,1,true),new T.MeshBasicMaterial({color:'#2f5fa8',transparent:true,opacity:.4,side:T.DoubleSide,depthWrite:false,fog:false}));pinBeam.visible=false;scene.add(pinBeam);
const pinC=document.createElement('canvas');pinC.width=320;pinC.height=96;const pinTx=new T.CanvasTexture(pinC);pinTx.colorSpace=T.SRGBColorSpace;
const pinSp=new T.Sprite(new T.SpriteMaterial({map:pinTx,transparent:true,depthTest:false,fog:false}));pinSp.renderOrder=22;pinSp.visible=false;scene.add(pinSp);
const fmtD=m=>{const ft=m*3.281;return ft<1000?Math.max(10,Math.round(ft/10)*10)+' ft':(ft/5280).toFixed(2)+' mi'};
function placeName(x,z,k){const s=streetAt(x,z);
 if(k&&targets[k]){const b=targets[k].b;return{name:b.code?`${b.name||k} (${b.code})`:(b.name||k),sub:s?'On '+s:''}}
 let bk=null,bd=1e9;for(const q in targets){const b=targets[q].b;if(Math.abs(b.cx-x)>260||Math.abs(b.cz-z)>260)continue;const d=polyDist(b,x,z);if(d<bd){bd=d;bk=q}}
 const bn=bk?(targets[bk].b.name||bk):'';
 if(bk&&bd<70)return{name:'Near '+bn,sub:s?'On '+s:''};if(s)return{name:s,sub:bk&&bd<220?'Near '+bn:''};return{name:'Campus pin',sub:bk?'Nearest named place: '+bn:''}}
function dropPin(x,z){let k=keyAt(x,z);if(!k){let m=18/view.s;for(const q in targets){const b=targets[q].b;if(!b.code&&view.s<=2.2)continue;const d=Math.hypot(b.cx-x,b.cz-z);if(d<m){m=d;k=q}}}
 const n=placeName(x,z,k),t=k&&targets[k]?targets[k].n:null;MP={x:t?t.x:x,z:t?t.z:z,rx:x,rz:z,key:k,name:n.name,sub:n.sub};pinTxt='';pinCard();bigMap();blip(660,.08)}
function clearPin(){MP=null;pinTxt='';pinBeam.visible=pinSp.visible=false;pinCard();if(!$('big').hidden)bigMap()}
function pinStats(){const me=outP(),lin=Math.hypot(MP.x-me.x,MP.z-me.z),a=near(me.x,me.z),b=near(MP.x,MP.z),r=a&&b?pathTo(a,b):null;let w=null;if(r)w=r.d+Math.hypot(me.x-a.x,me.z-a.z)+Math.hypot(MP.x-b.x,MP.z-b.z);return{lin,w,min:w===null?null:Math.max(1,Math.ceil(w/1.34/60))}}
function walkPin(){if(!MP)return;if(st.leg){toast('Finish your class walk first, or teleport.',2.4);return}if(ins)leave();const p=MP,n=near(p.x,p.z),to={key:'pin',label:p.name,x:n.x,z:n.z,n},w=walkOf({n:near(me.x,me.z)},to)||{min:2,d:80,up:0,p:[]};
 $('big').hidden=true;st.leg=null;st.wander=true;st.guide={it:{name:p.name,room:'',start:'10:00'},to,k:0,n:1,x:n.x,z:n.z,w};st.rate=w.min/Math.max(20,w.d/7.5);reroute();mode='play';hud();toast(`To ${p.name}. About ${Math.ceil(w.min)} min at a normal walk.`,3.5)}
function pinCard(){const c=$('pincard'),big=$('big');if(!c)return;if(!MP){c.hidden=true;big.classList.remove('haspin');return}c.hidden=false;big.classList.add('haspin');
 const s=pinStats(),k=MP.key,rooms=k&&targets[k]&&targets[k].b.code&&(ROOMS[k]||(RDATA&&RDATA.b&&RDATA.b[k]));
 const b=(t,f,hot)=>{const e=el('button','btn sm'+(hot?' hot':''),t);e.type='button';e.onclick=f;return e},row=el('div','go');
 row.append(b(typeof wayIn==='function'&&!st.leg&&wayIn(k&&targets[k]?targets[k].b:bldAt(MP.rx??MP.x,MP.rz??MP.z))?'Teleport inside':'Teleport',()=>{const p=MP;clearPin();arrive(p.rx??p.x,p.rz??p.z,p.key&&targets[p.key]?targets[p.key].b:null)},true),b('Walk there',walkPin));if(rooms)row.append(b('Rooms',()=>{const q=k;openRooms(q)}));row.append(b('Clear pin',clearPin));
 c.replaceChildren(el('b','pn',MP.name),...(MP.sub?[el('span','',MP.sub)]:[]),el('span','',`${fmtD(s.lin)} straight line · ${s.w===null?'no walking route found':fmtD(s.w)+' on foot, about '+s.min+' min'}`),row)}
function pinTick(dt){if(!MP){return}const d=Math.hypot(MP.x-me.x,MP.z-me.z);
 if(mode==='play'&&!ins&&d<5){const nm=MP.name;clearPin();if(!st.guide)toast('You reached '+nm+'.',2);return}
 const show=mode==='play'&&!ins;pinBeam.visible=pinSp.visible=show;if(!show)return;const y=Y(MP.x,MP.z);pinBeam.position.set(MP.x,y+60,MP.z);const s=clamp(d*.04,2.2,60);pinBeam.scale.set(clamp(d*.01,1,12),1,clamp(d*.01,1,12));pinSp.position.set(MP.x,y+14+s,MP.z);pinSp.scale.set(s*3.333,s,1);
 const tx=fmtD(d);if(tx+MP.name!==pinTxt){pinTxt=tx+MP.name;const g=pinC.getContext('2d');g.clearRect(0,0,320,96);g.fillStyle='#eef5fa';g.strokeStyle='#15233f';g.lineWidth=6;g.fillRect(4,4,312,88);g.strokeRect(4,4,312,88);g.fillStyle='#15233f';g.textAlign='center';g.textBaseline='middle';g.font='800 25px Besley,Georgia,serif';let nm=MP.name;while(nm.length>3&&g.measureText(nm).width>288)nm=nm.slice(0,-2);if(nm!==MP.name)nm=nm.trimEnd()+'…';g.fillText(nm,160,32,296);g.fillStyle='#bf5700';g.font='800 30px "Public Sans",Arial,sans-serif';g.fillText(tx,160,68);pinTx.needsUpdate=true}}
function pinOnBigMap(g,at){if(!MP)return;const[x,y]=at(MP.x,MP.z);g.save();g.translate(x,y);g.fillStyle='#2f5fa8';g.strokeStyle='#15233f';g.lineWidth=3;g.beginPath();g.moveTo(0,0);g.bezierCurveTo(-18,-16,-14,-36,0,-36);g.bezierCurveTo(14,-36,18,-16,0,0);g.closePath();g.fill();g.stroke();g.fillStyle='#fff';g.beginPath();g.arc(0,-24,5,0,TAU);g.fill();g.restore()}

/* ----- settings panel ----- */
const SUI={open:false,tab:'controls',back:null,listen:null,msg:'',hit:[],focus:''};
const STABS=[['controls','Controls'],['play','Play'],['display','Display'],['online','Online']];
function sSeg(opts,get,on,lab){const w=el('div','sseg');w.setAttribute('role','group');if(lab)w.setAttribute('aria-label',lab);const bs=opts.map(([v,t])=>{const b=el('button','sbtn',t);b.type='button';b.onclick=()=>{on(v);sync()};w.append(b);return[v,b]});const sync=()=>{const c=get();for(const[v,b]of bs)b.setAttribute('aria-pressed',v===c)};sync();return w}
function sTog(get,on,lab){const b=el('button','sbtn');b.type='button';if(lab)b.setAttribute('aria-label',lab);const sync=()=>{const v=get();b.setAttribute('aria-pressed',!!v);b.textContent=v?'On':'Off'};b.onclick=()=>{on(!get());sync()};sync();return b}
function sRange(min,max,step,get,on,f,lab){const w=el('div','srng'),i=document.createElement('input'),o=el('output','',f(get()));i.type='range';i.min=min;i.max=max;i.step=step;i.value=get();if(lab)i.setAttribute('aria-label',lab);i.oninput=()=>{on(+i.value);o.textContent=f(+i.value)};w.append(i,o);return w}
function sRow(label,ctl,id){const r=el('div','srow'),l=el('span','slab',label);r.append(l,ctl);if(id)r.dataset.row=id;return r}
const put=(g,k,v,fn)=>{SET[g][k]=v;saveSet();if(fn)fn()};
function sControls(b){
 for(const[g,l]of KGROUPS){b.append(el('h3','sgrp',g));
  for(const[a,n]of l){const kb=el('button','sbtn kbtn'+(SUI.listen===a?' on':''),SUI.listen===a?'Press a key…':KB.label(KB.b[a]));kb.type='button';kb.dataset.fid=a;kb.setAttribute('aria-label',n+', key '+KB.label(KB.b[a])+'. Activate, then press a new key.');kb.onclick=()=>{SUI.listen=a;SUI.msg='Press the new key for '+n.toLowerCase()+'. Escape cancels.';SUI.hit=[];SUI.focus=a;sRender()};
   const r=sRow(n,kb,a);if(SUI.hit.includes(a))r.classList.add('hit');b.append(r)}
  if(g==='Move')b.append(el('small','','WASD and the arrow keys always move you.'));
  if(g==='Camera'){b.append(sRow('Camera view',sSeg(VIEWS.map(v=>[v,VNAME[v]]),()=>camView,v=>setView(v,true),'Camera view')),sRow('Shoulder side',sSeg([[1,'Right'],[-1,'Left']],()=>camSide,v=>{camSide=v;setView(camView,true)},'Shoulder side')))}}
 const rs=el('button','btn sm','Reset keys to defaults');rs.type='button';rs.onclick=()=>{KB.reset();SUI.msg='Keys are back to the defaults.';SUI.hit=[];SUI.listen=null;sRender()};
 b.append(el('h3','sgrp','Mouse and touch'),sRow('Look sensitivity',sRange(.4,2.5,.1,()=>SET.c.sens,v=>put('c','sens',v),v=>v.toFixed(1)+'x','Look sensitivity')),sRow('Invert Y',sTog(()=>SET.c.invY,v=>put('c','invY',v),'Invert vertical look')),el('div','',''),rs)}
function sPlay(b){const P=(k,v,f)=>put('p',k,v,f||applyPlay);
 b.append(el('h3','sgrp','Pace'),
  sRow('Speed',sSeg([[1,'1x'],[2,'2x'],[5,'5x']],()=>st.fast||1,v=>{st.fast=v===1?0:v;speedUi();if(st.fast&&st.leg)st.tele=true},'Speed')),
  sRow('Flying allowed',sTog(()=>SET.p.fly,v=>P('fly',v),'Flying allowed')),
  sRow('Low gravity',sTog(()=>SET.p.lowG,v=>P('lowG',v),'Low gravity')),
  sRow('Infinite scooter',sTog(()=>SET.p.infScoot,v=>P('infScoot',v),'Infinite scooter battery')),
  sRow('Big head mode',sTog(()=>SET.p.bigHead,v=>P('bigHead',v),'Big head mode')),
  el('h3','sgrp','World'),
  sRow('Rival fans',sTog(()=>SET.p.rivals,v=>P('rivals',v),'Rival fans')),
  sRow('Rival frequency',sSeg([[.4,'Rare'],[1,'Normal'],[2.5,'Often']],()=>SET.p.rivalF,v=>P('rivalF',v),'Rival frequency')),
  sRow('Chat bubbles',sTog(()=>SET.p.chat,v=>P('chat',v),'Chat bubbles')),
  sRow('Power-ups',sTog(()=>SET.p.powerups,v=>P('powerups',v),'Power-ups')),
  sRow('Heat',sTog(()=>SET.p.heat,v=>P('heat',v),'Heat')),
  sRow('Traffic',sTog(()=>SET.p.traffic,v=>P('traffic',v),'Traffic')),
  sRow('Crowd density',sSeg([[0,'Low'],[1,'Medium'],[2,'High']],()=>SET.p.crowd,v=>P('crowd',v),'Crowd density')),
  sRow('Weather',sSeg(WXO,()=>SET.p.wx,v=>P('wx',v),'Weather')))}
function sDisplay(b){const D=(k,v,f)=>put('d',k,v,f||applyDisplay);
 b.append(el('h3','sgrp','Picture'),
  sRow('Quality',sSeg(QUAL.map((q,i)=>[i,q.n]),()=>SET.d.quality,v=>D('quality',v),'Quality')),
  sRow('Field of view',sRange(50,90,1,()=>SET.d.fov,v=>D('fov',v),v=>v+'°','Field of view')),
  sRow('Camera distance',sRange(.6,1.8,.1,()=>SET.d.camDist,v=>D('camDist',v,()=>{}),v=>v.toFixed(1)+'x','Camera distance')),
  sRow('Reduce motion',sTog(()=>SET.d.reduce,v=>D('reduce',v),'Reduce motion')),
  el('h3','sgrp','Screen'),
  sRow('HUD size',sSeg([[.85,'Small'],[1,'Normal'],[1.15,'Large']],()=>SET.d.hud,v=>D('hud',v),'HUD size')),
  sRow('Show clock and weather',sTog(()=>SET.d.clockwx,v=>D('clockwx',v),'Show clock and weather')),
  sRow('Show mini map',sTog(()=>SET.d.mini,v=>D('mini',v),'Show mini map')),
  sRow('Show names on map',sTog(()=>SET.d.mapNames,v=>D('mapNames',v,()=>{}),'Show names on map')),
  sRow('Show building signs',sTog(()=>SET.d.signs,v=>D('signs',v,()=>{}),'Show building signs')),
  sRow('TEXAS street letters (removed July 2026)',sTog(()=>SET.d.txl!==false,v=>D('txl',v,()=>{if(typeof TEXASROAD!=='undefined')TEXASROAD.on=v}),'TEXAS letters on Guadalupe')),
  el('h3','sgrp','Saved on this device'),sRow('Planner, character, settings and last spot',(()=>{const b=el('button','sbtn','Clear saved data');b.type='button';b.onclick=()=>clearSaved(b);return b})()),
  el('h3','sgrp','Sound'),
  sRow('Sound',sTog(()=>snd,v=>{if(snd!==v)$('bsnd').onclick()},'Sound')),
  sRow('Volume',sRange(0,1,.05,()=>SET.d.vol,v=>D('vol',v),v=>Math.round(v*100)+'%','Sound volume')))}
function sOnline(b){b.append(el('h3','sgrp','Free roam'));
 if(!NET.room){b.append(el('p','','Online free roam is not available on this page. Everything else works offline.'))}
 else{const nb=el('button','sbtn');nb.type='button';const sync=()=>{nb.setAttribute('aria-pressed',NET.on);nb.textContent=NET.on?'Online':'Offline'};nb.onclick=()=>{netToggle();sync()};sync();
  b.append(sRow('Share my spot',nb),el('small','','Opt in to share your position, nickname, character and chat with people on this page. Chat is filtered and never stored. Press T to talk, tap a name to mute. Nothing is shared while this is off.'))}
 const ni=document.createElement('input');ni.type='text';ni.maxLength=18;ni.value=$('name').value;ni.autocomplete='off';ni.setAttribute('aria-label','Nickname');ni.oninput=()=>{$('name').value=ni.value;store.set('name',ni.value)};
 const sw=el('div','sseg');for(const c of SHIRTS){const s=el('button','sbtn sw');s.type='button';s.style.setProperty('--c',c);s.setAttribute('aria-label','Shirt colour '+c);s.setAttribute('aria-pressed',c===shirt);s.onclick=()=>{shirt=c;store.set('shirt',c);opts();if(me&&me.body){LOOK={...LOOK,sh:c};store.set('look',LOOK);me.body.set(LOOK)}for(const x of sw.children)x.setAttribute('aria-pressed',x===s)};sw.append(s)}
 b.append(sRow('Nickname',ni),sRow('Shirt colour',sw),sRow('Show other players’ names',sTog(()=>SET.n.names,v=>put('n','names',v),'Show other players names')))}
function sRender(){const b=$('sbody'),sy=$('settings').scrollTop;b.replaceChildren();
 const tabs=$('stabs');tabs.replaceChildren(...STABS.map(([k,t])=>{const e=el('button','sbtn',t);e.type='button';e.setAttribute('role','tab');e.setAttribute('aria-selected',k===SUI.tab);e.setAttribute('aria-pressed',k===SUI.tab);e.onclick=()=>{SUI.tab=k;SUI.listen=null;SUI.msg='';SUI.hit=[];sRender()};return e}));
 ({controls:sControls,play:sPlay,display:sDisplay,online:sOnline})[SUI.tab](b);
 const m=el('div','',SUI.msg);m.id='smsg';m.setAttribute('role','status');b.prepend(m);
 $('settings').scrollTop=sy;if(SUI.focus){const f=b.querySelector('[data-fid="'+SUI.focus+'"]');SUI.focus='';if(f)f.focus()}}
function openSettings(from){if(SUI.open)return;SUI.back=from||(mode==='title'?'title':'play');if(mode==='play'){mode='card';release()}SUI.open=true;SUI.tab='controls';SUI.listen=null;SUI.msg='';SUI.hit=[];sRender();$('settings').hidden=false;$('setx').focus();$('settings').scrollTop=0}
function closeSettings(){if(!SUI.open)return;SUI.open=false;SUI.listen=null;$('settings').hidden=true;saveSet();if(SUI.back==='title'||$('hud').hidden)mode='title';else if(mode==='card')mode='play'}
$('setx').onclick=closeSettings;$('bset').onclick=()=>{if(mode==='play')openSettings('play')};{const b=$('bset2');if(b)b.onclick=()=>openSettings('title')}
$('settings').addEventListener('pointerdown',e=>{if(e.target===$('settings'))closeSettings()});
addEventListener('keydown',e=>{if(!SUI.open)return;const k=e.key.toLowerCase();
 if(SUI.listen){e.preventDefault();e.stopImmediatePropagation();if(k==='escape'){SUI.focus=SUI.listen;SUI.listen=null;SUI.msg='';sRender();return}if(['tab','enter','meta','dead','unidentified','os','contextmenu'].includes(k))return;const a=SUI.listen;SUI.listen=null;SUI.focus=a;const r=KB.set(a,k);SUI.msg=r.msg;SUI.hit=r.hit||[];sRender();return}
 if(k==='escape'){e.preventDefault();e.stopImmediatePropagation();closeSettings()}},true);
