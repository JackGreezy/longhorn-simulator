/* ---------- real daylight for Austin: NOAA solar position, daylight saving, night sky ---------- */
/*SOLAR-BEGIN*/
const AUS_LAT=30.2861,AUS_LON=-97.7394,AUS_TZ='America/Chicago';
const _tzf=new Intl.DateTimeFormat('en-US',{timeZone:AUS_TZ,hourCycle:'h23',year:'numeric',month:'numeric',day:'numeric',hour:'numeric',minute:'numeric',second:'numeric'});
function tzOffMin(ms){const o={};for(const p of _tzf.formatToParts(new Date(ms)))o[p.type]=+p.value;return Math.round((Date.UTC(o.year,o.month-1,o.day,o.hour,o.minute,o.second)-Math.floor(ms/1000)*1000)/60000)}
const _dayC=new Map();
function dayInfo(ds){let q=_dayC.get(ds);if(q)return q;const [y,m,d]=ds.split('-').map(Number),base=Date.UTC(y,m-1,d);
  const off=h=>{let o=tzOffMin(base+h*36e5+6*36e5);o=tzOffMin(base+h*36e5-o*6e4);return o};
  q={base,mid:off(0),noon:off(12)};_dayC.set(ds,q);return q}
function utcAt(ds,min){const q=dayInfo(ds);return q.base+min*6e4-(min<150?q.mid:q.noon)*6e4}
function solarAt(ds,min){const ms=utcAt(ds,min),jd=ms/864e5+2440587.5,t=(jd-2451545)/36525,R=Math.PI/180;
  const L0=(280.46646+t*(36000.76983+t*.0003032))%360,Mn=357.52911+t*(35999.05029-.0001537*t),e=.016708634-t*(.000042037+.0000001267*t);
  const C=Math.sin(Mn*R)*(1.914602-t*(.004817+.000014*t))+Math.sin(2*Mn*R)*(.019993-.000101*t)+Math.sin(3*Mn*R)*.000289;
  const om=125.04-1934.136*t,lam=L0+C-.00569-.00478*Math.sin(om*R);
  const eps=23+(26+(21.448-t*(46.815+t*(.00059-.001813*t)))/60)/60+.00256*Math.cos(om*R);
  const dec=Math.asin(Math.sin(eps*R)*Math.sin(lam*R)),yy=Math.tan(eps*R/2)**2;
  const eot=4/R*(yy*Math.sin(2*L0*R)-2*e*Math.sin(Mn*R)+4*e*yy*Math.sin(Mn*R)*Math.cos(2*L0*R)-.5*yy*yy*Math.sin(4*L0*R)-1.25*e*e*Math.sin(2*Mn*R));
  const utcMin=((ms/6e4)%1440+1440)%1440,tst=((utcMin+eot+4*AUS_LON)%1440+1440)%1440,ha=(tst/4-180)*R,la=AUS_LAT*R;
  const sinEl=Math.sin(la)*Math.sin(dec)+Math.cos(la)*Math.cos(dec)*Math.cos(ha),el=Math.asin(Math.max(-1,Math.min(1,sinEl)));
  const az=Math.atan2(Math.sin(ha),Math.cos(ha)*Math.sin(la)-Math.tan(dec)*Math.cos(la))+Math.PI,ce=Math.cos(el);
  return{el,az,x:Math.sin(az)*ce,y:Math.sin(el),z:-Math.cos(az)*ce}}
function sunTimes(ds,deg=-.833){let rise=null,set=null,noon=720,best=-9,pe=solarAt(ds,0).el/Math.PI*180;const lim=deg;
  for(let m=1;m<=1439;m++){const e=solarAt(ds,m).el/Math.PI*180;if(e>best){best=e;noon=m}
    if(pe<lim&&e>=lim&&rise===null)rise=m-1+(lim-pe)/(e-pe);if(pe>=lim&&e<lim&&set===null)set=m-1+(lim-pe)/(e-pe);pe=e}
  return{rise,set,noon,max:best}}
function austinDate(ms=Date.now()){const o={};for(const p of _tzf.formatToParts(new Date(ms)))o[p.type]=+p.value;return{ds:o.year+'-'+String(o.month).padStart(2,'0')+'-'+String(o.day).padStart(2,'0'),min:o.hour*60+o.minute+o.second/60}}
/*SOLAR-END*/

const SKY={ld:new T.Vector3(.3,.8,.5),mode:0,el:0,moon:new T.Vector3(0,.5,-.8),ds:'',tw:[0,0,0,0],ph:-1,mAt:-1};
const SKYN=['Live time','Morning','Noon','Sunset','Night'];
let _sunC=null,_sunK='';
let _dn='',_dt=-1e9;function dateNow(){const n=performance.now();if(n-_dt>1000){_dt=n;_dn=austinDate().ds}return _dn}
function skyDate(){return NET.clockDate||(st.guide&&typeof pdate==='string'&&/^\d{4}-\d{2}-\d{2}$/.test(pdate)?pdate:dateNow())}
function sunAt(m){const ds=skyDate(),k=ds+'|'+Math.floor(m);if(_sunC&&_sunK===k)return _sunC;const s=solarAt(ds,Math.floor(m));_sunK=k;_sunC=new T.Vector3(s.x,s.y,s.z);_sunC.el=s.el;return _sunC}
const _tt=new Map();function skyTimes(){const ds=skyDate();let q=_tt.get(ds);if(!q){q=sunTimes(ds);_tt.set(ds,q)}return q}

/* sky keyframes by sun elevation in degrees */
const KEY=[[-16,'#04081a','#0b1428','#5f72b4','#30344a',1.3,'#7080c0'],[-9,'#0f1a3e','#233056','#6c7ab4','#383a4e',1.25,'#5a4a62'],[-4,'#27407a','#b06a78','#8284b4','#4a4046',1.15,'#b87880'],[0,'#3b69ab','#f09a68','#a6b2d0','#6a5a4c',1.1,'#ffb090'],[6,'#4580c0','#f6bf8c','#c4dcf2','#9d8a6c',1.35,'#ffd8b4'],[18,'#3d92d0','#e4dfd0','#d0e6fa','#b09a76',1.5,'#fff0e0'],[40,'#3d9bd6','#cfe9ee','#d4ecff','#b79f78',1.5,'#ffffff']].map(r=>r.map((v,i)=>typeof v==='string'?C(v):v));
const _k=[new T.Color(),new T.Color(),new T.Color(),new T.Color(),0,new T.Color()];
function skyKey(deg){let i=0;while(i<KEY.length-2&&deg>KEY[i+1][0])i++;const a=KEY[i],b=KEY[i+1],f=clamp((deg-a[0])/(b[0]-a[0]),0,1);
  _k[0].copy(a[1]).lerp(b[1],f);_k[1].copy(a[2]).lerp(b[2],f);_k[2].copy(a[3]).lerp(b[3],f);_k[3].copy(a[4]).lerp(b[4],f);_k[4]=lerp(a[5],b[5],f);_k[5].copy(a[6]).lerp(b[6],f)}
const sstep=(a,b,x)=>{x=clamp((x-a)/(b-a),0,1);return x*x*(3-2*x)};
const _sc=C('#fff3da'),_sl=C('#ffb066'),_mc=C('#8fa6ff'),_tmp=new T.Color();

/* stars and moon */
const stars=(()=>{const n=touch?700:1600,p=new Float32Array(n*3),c=new Float32Array(n*3);for(let i=0;i<n;i++){const u=Math.random()*2-1,a=Math.random()*TAU,r=Math.sqrt(1-u*u),y=Math.abs(u)*.96+.04;p[i*3]=Math.cos(a)*r*1900;p[i*3+1]=y*1900;p[i*3+2]=Math.sin(a)*r*1900;const b=.45+Math.random()*.55,w=Math.random();c[i*3]=b*(1-w*.2);c[i*3+1]=b*(.95-w*.1);c[i*3+2]=b*(.85+w*.15)}
  const g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(p,3));g.setAttribute('color',new T.BufferAttribute(c,3));
  const m=new T.PointsMaterial({size:1.9,sizeAttenuation:false,vertexColors:true,transparent:true,opacity:0,depthWrite:false,fog:false}),o=new T.Points(g,m);o.renderOrder=-18;o.frustumCulled=false;o.visible=false;scene.add(o);return o})();
const moonM=new T.MeshBasicMaterial({map:canvas(256,256,(g,w,h)=>{const q=g.createRadialGradient(128,128,40,128,128,128);q.addColorStop(0,'rgba(210,225,255,.55)');q.addColorStop(.3,'rgba(150,175,255,.16)');q.addColorStop(1,'rgba(120,150,255,0)');g.fillStyle=q;g.fillRect(0,0,w,h);
  g.fillStyle='#eef1f8';g.beginPath();g.arc(128,128,40,0,TAU);g.fill();g.fillStyle='rgba(150,160,185,.35)';for(const[x,y,r]of[[116,116,9],[140,130,12],[120,145,7],[138,108,6]]){g.beginPath();g.arc(x,y,r,0,TAU);g.fill()}}),transparent:true,depthWrite:false,fog:false,opacity:0});
const moonO=new T.Mesh(new T.PlaneGeometry(330,330),moonM);moonO.renderOrder=-16;moonO.frustumCulled=false;moonO.visible=false;scene.add(moonO);
const cloudM=clouds.children[0]?.children[0]?.material;

function skyTick(dt,sd){
  const bs=$('bsky');if(bs&&bs.hidden===!!st.wander)bs.hidden=!st.wander;
  const goo=typeof GOO!=='undefined'&&GOO.on,el=Math.asin(clamp(sd.y,-1,1))*180/Math.PI;SKY.el=el;
  const n=1-sstep(-12,-4,el);NIGHT.value=n;
  skyKey(el);skyM.uniforms.a.value.copy(_k[0]);skyM.uniforms.b.value.copy(_k[1]);scene.fog.color.copy(_k[1]);
  hemi.color.copy(_k[2]);hemi.groundColor.copy(_k[3]);hemi.intensity=_k[4];
  {const g=WX.cloud*.55+WX.fog*.3;if(g>0){_wg.setRGB(.55,.58,.62).multiplyScalar(1-n*.85);skyM.uniforms.a.value.lerp(_wg,g);skyM.uniforms.b.value.lerp(_wg,g);scene.fog.color.lerp(_wg,g);hemi.intensity*=1-WX.cloud*.2}}
  if(cloudM){cloudM.color.copy(_k[5]);if(n>0)cloudM.color.multiplyScalar(1-n*.82);if(WX.cloud>0)cloudM.color.multiplyScalar(1-WX.cloud*.4)}
  /* light: sun by day, moon by night, elevation clamped so shadows stay short enough */
  const hh=Math.hypot(sd.x,sd.z)||1;let mel=clamp(-el*.9,20,65)*Math.PI/180;SKY.moon.set(-sd.x/hh*Math.cos(mel),Math.sin(mel),-sd.z/hh*Math.cos(mel));
  const day=el>-3.5,ld=SKY.ld;ld.copy(day?sd:SKY.moon);
  if(ld.y<.26){const k=Math.sqrt(1-.0676)/(Math.hypot(ld.x,ld.z)||1);ld.set(ld.x*k,.26,ld.z*k)}
  const low=1-clamp(sd.y*1.5,0,1);
  sun.color.copy(_sc).lerp(_sl,low).lerp(_mc,n);
  sun.intensity=day?2.9*sstep(-1.2,9,el)+.35*n:1.05*n;
  sun.intensity*=1-.6*WX.cloud;
  scene.fog.far=lerp(1500,1100,n)*(1-.75*WX.fog);scene.fog.near=260*(1-.8*WX.fog);
  const show=n>.02&&!goo;stars.visible=moonO.visible=show;
  if(show){stars.material.opacity=clamp((n-.15)*1.3,0,1);moonM.opacity=clamp((n-.1)*1.2,0,1);stars.position.copy(cam.position);
    moonO.position.copy(cam.position).addScaledVector(SKY.moon,1800);moonO.lookAt(cam.position)}
  for(const f of NIGHTFX){f.o.visible=n>.02&&!goo;if(f.m.opacity!==undefined&&f.m.map)f.m.opacity=n*.9}
  /* the Tower: cycles every 45 s at night */
  const on=n>.5&&!goo&&mode!=='title',cyc=on?Math.floor((time%45)/11.25):-1,T4=[[1,0,0,0],[0,1,0,0],[0,1,1,0],[0,1,1,1]][Math.max(0,cyc)],k=1-Math.exp(-dt*(calm?20:1.6)),tw=SKY.tw,tv=TW.value;
  for(let i=0;i<4;i++)tw[i]+=((on?T4[i]:0)-tw[i])*k;tv.set(tw[0],tw[1],tw[2],tw[3]);
  if(cyc===2&&SKY.ph!==2&&mode==='play'&&st.wander&&!ins)toast('The Tower is lit orange.',3.4);SKY.ph=cyc;
}
/* free roam clock: Live time, Morning, Noon, Sunset, Night */
function skyMode(i){if(NET.socket&&i!==0)return;SKY.mode=i;const t=skyTimes();let c;
  if(i===0)c=austinDate().min;else if(i===1)c=t.rise!=null?t.rise+75:8*60;else if(i===2)c=t.noon;else if(i===3)c=t.set!=null?t.set-14:18*60;else c=Math.min(23.5*60,(t.set!=null?t.set:18*60)+115);
  st.clock=c;SKY.cur=i;const b=$('bsky');if(b){b.textContent=['Live','AM','Noon','Dusk','Night'][i];b.setAttribute('aria-label','Time of day: '+SKYN[i]);b.setAttribute('aria-pressed',i>0)}return SKYN[i]}
function skyCycle(){if(NET.socket){toast('Online campus follows live Austin time.',2);return}if(mode!=='play'||!st.wander||ins)return;const i=((SKY.cur||0)+1)%5;const s=skyMode(i);toast(s+', '+fmt(st.clock)+'.',2.2)}
$('bsky').onclick=skyCycle;
