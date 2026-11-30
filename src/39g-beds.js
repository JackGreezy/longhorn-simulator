/* ---------- 39g: flower beds and planting. Instanced plants, mulch, edging, hedges, planters, seat walls, tree rings. Call bedsTick(x,z) once per frame. See data-prep/beds.md ---------- */
let bedsTick=()=>{};
const BEDS39={tris:0,vis:0,plants:0,season:'',ok:false};
try{
 const TCH=typeof touch!=='undefined'&&touch,KEEP=TCH?.34:1,BOOST=TCH?1.3:1;
 let sd=3907;const rb=()=>{sd=(sd+0x6D2B79F5)|0;let t=Math.imul(sd^sd>>>15,1|sd);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
 const rr=(a,b)=>a+(b-a)*rb(),pk=a=>a[rb()*a.length|0],EMP=[];
 /* ---- season from the real Austin date (guarded; 79-sky.js is later) ---- */
 let mo=11,dy=29;try{const ds=austinDate().ds;mo=+ds.slice(5,7);dy=+ds.slice(8,10);if(!(mo>=1&&mo<=12))throw 0}catch(e){const n=new Date();mo=n.getMonth()+1;dy=n.getDate()}
 const md=mo*100+dy,SEA=md>=301&&md<601?'spring':md>=601&&md<901?'summer':md>=901&&md<1201?'fall':'winter';BEDS39.season=SEA;
 const inR=(a,b)=>md>=a&&md<=b;
 const ANN={fall:['#bf5700','#bf5700','#e0a526','#8c2f2a','#f4efe0'],mix:['#6b3fa0','#f2c230','#ffffff','#bf5700','#bf5700','#8b2f6b'],winter:['#6b3fa0','#f2c230','#ffffff','#8b2f6b','#e6e0d2','#e8801e'],spring:['#e86aa0','#ffffff','#f2c230','#c0242e','#8a5bd0','#bf5700'],summer:['#e8603c','#f2c230','#ff7a8a','#ffffff','#d9701a']};
 /* bloom colour for a plant type this week (dormant tones when it is out of bloom) */
 const bl=k=>{switch(k){
  case 'ann':return pk(inR(901,1104)?ANN.fall:inR(1105,1231)?ANN.mix:SEA==='winter'?ANN.winter:SEA==='spring'?ANN.spring:ANN.summer);
  case 'lant':return inR(415,1110)?pk(['#f2a31b','#e8603c','#f6d43a','#d9508a']):'#8b7a5a';
  case 'espr':return inR(415,1110)?'#f2cf1d':'#7d7355';
  case 'mbs':return inR(901,1130)?'#8a4fbf':inR(601,900)?'#a98ad0':'#8c8466';
  case 'salv':return inR(320,620)||inR(905,1205)?pk(['#c0242e','#e0508a','#f06a3a','#ffffff']):'#6a8f55';
  case 'muhl':return inR(915,1130)?pk(['#d98aa8','#c9739a','#e2a3b8']):md>=1201||md<301?'#cdb78d':'#9db27a';
  case 'sage':return inR(610,930)?'#a47fd0':'#9aa690';
  case 'liri':return inR(701,930)?'#7d5fb0':'#4d7a45';
  case 'iris':return inR(310,425)?pk(['#6b4fb5','#ffffff','#f2d44a','#9a6fd0']):'#4f7a48';
  case 'rose':return inR(415,1215)?pk(['#d63a5c','#f06a8a','#ffffff','#d63a5c']):'#6a5a48';
  case 'yucc':return inR(420,930)?'#e8603c':'#6a8a55';
  case 'crap':return inR(601,930)?pk(['#e0508a','#d63a5c','#f4e8f0']):inR(1001,1130)?pk(['#c0642a','#b8431f','#d98a2a']):SEA==='spring'?'#7fae5a':'#8a7a68';
  case 'blue':return '#3b4fb0';
  default:return '#ffffff'}};
 /* ---- plant geometries: parts [geometry, matrix, hex, f] ; f=1 is tinted by the instance colour ---- */
 const ico=(sx,sy,sz,y,x,z,hex,f)=>[new T.IcosahedronGeometry(1,0),M(x||0,y,z||0,sx,sy,sz),hex,f||0];
 const oct=(r,x,y,z,f,sy)=>[new T.OctahedronGeometry(r,0),M(x,y,z,1,sy||1,1),'#ffffff',f??1];
 const fan=(n,r,h,tilt,hex,f,y0)=>{const o=[];for(let i=0;i<n;i++){const a=i/n*TAU+(i%2)*.4,tl=tilt*(.7+.6*((i*37%10)/10)),x=Math.cos(a)*h*.3*tilt,z=Math.sin(a)*h*.3*tilt;o.push([new T.ConeGeometry(r,h,3,1,true),M(x,(y0||0)+h/2*Math.cos(tl),z,1,1,1,Math.sin(a)*tl,0,-Math.cos(a)*tl),hex,f||0])}return o};
 const dots=(n,rad,y,r,sy)=>{const o=[];for(let i=0;i<n;i++){const a=i/n*TAU*1.618;o.push(oct(r,Math.cos(a)*rad*(.35+.65*((i*7%5)/5)),y+(i%2)*.04,Math.sin(a)*rad*(.35+.65*((i*3%5)/5)),1,sy))}return o};
 const bg=parts=>{const P=[],N=[],Cc=[],F=[];for(const[g,m,hex,f]of parts){const q=(g.index?g.toNonIndexed():g.clone());q.applyMatrix4(m);q.computeVertexNormals();const c=C(hex),k=q.attributes.position.count;P.push(...q.attributes.position.array);N.push(...q.attributes.normal.array);for(let i=0;i<k;i++){Cc.push(c.r,c.g,c.b);F.push(f)}}
  const G=new T.BufferGeometry();G.setAttribute('position',new T.Float32BufferAttribute(P,3));G.setAttribute('normal',new T.Float32BufferAttribute(N,3));G.setAttribute('color',new T.Float32BufferAttribute(Cc,3));G.setAttribute('fl',new T.Float32BufferAttribute(F,1));return G};
 /* class S small (fades ~65-95 m), M medium (120-170 m), L large (230-290 m); sp = spacing in a row (m) */
 const TY={
  yaup:{c:'M',sp:1.15,s:[.8,1.25],p:[ico(.55,.38,.55,.28,0,0,'#35603a'),ico(.4,.3,.4,.46,.1,.05,'#437245')]},
  rosm:{c:'M',sp:.95,s:[.8,1.2],p:[...fan(6,.1,.85,.28,'#6d8068'),oct(.05,.1,.8,0,1,1.4)]},
  sage:{c:'M',sp:1.25,s:[.8,1.3],p:[ico(.6,.45,.6,.4,0,0,'#9aa890'),...dots(4,.4,.7,.12)]},
  lant:{c:'S',sp:.85,s:[.8,1.3],p:[ico(.5,.2,.5,.15,0,0,'#3f6e3a'),...dots(5,.35,.3,.13)]},
  espr:{c:'M',sp:1.4,s:[.8,1.3],p:[ico(.5,.7,.5,.65,0,0,'#4b7a3c'),...dots(4,.35,1.2,.17)]},
  mbs:{c:'M',sp:1.3,s:[.8,1.3],p:[...fan(5,.08,1.1,.45,'#6a8a5a',0),...fan(5,.07,.35,.45,'#ffffff',1,.95)]},
  salv:{c:'S',sp:.8,s:[.8,1.3],p:[ico(.35,.3,.35,.22,0,0,'#3f7a40'),...dots(4,.25,.4,.1)]},
  muhl:{c:'M',sp:1.05,s:[.8,1.3],p:[...fan(8,.07,.9,.35,'#8a9a5a',0),...fan(8,.09,.28,.35,'#ffffff',1,.7)]},
  liri:{c:'S',sp:.55,s:[.8,1.3],p:[...fan(7,.05,.45,.5,'#3e6e3c',0),oct(.06,0,.5,0,1,1.6)]},
  iris:{c:'S',sp:.65,s:[.8,1.3],p:[...fan(5,.05,.6,.22,'#5a8a48',0),oct(.1,.04,.78,0,1,1),oct(.09,-.06,.66,.05,1,1)]},
  rose:{c:'M',sp:1.05,s:[.8,1.2],p:[ico(.5,.4,.5,.35,0,0,'#3b6a38'),...dots(5,.38,.6,.11)]},
  ann:{c:'S',sp:.5,s:[.8,1.3],p:[ico(.28,.14,.28,.1,0,0,'#3f7a40'),...dots(4,.17,.2,.1,.6)]},
  agav:{c:'M',sp:1.35,s:[.8,1.4],p:[...fan(10,.11,.85,.95,'#7f9e90',0)]},
  yucc:{c:'M',sp:1.15,s:[.8,1.3],p:[...fan(8,.04,.8,.5,'#5f8454',0),...fan(1,.04,1.4,.1,'#ffffff',1,.45)]},
  blue:{c:'S',sp:.45,s:[.8,1.3],p:[ico(.16,.08,.16,.06,0,0,'#4a7a40'),...fan(3,.05,.38,.15,'#ffffff',1,.08)]},
  crap:{c:'L',sp:9,s:[1,1.5],p:[[new T.CylinderGeometry(.1,.17,2.6,5),M(0,1.3,0),'#8b7461',0],ico(1.4,.9,1.4,3.1,0,0,'#ffffff',1),ico(1,.8,1,3.75,.45,.3,'#ffffff',1)]}};
 const UC={value:new T.Vector3()},FD={S:{value:new T.Vector2(62,92)},M:{value:new T.Vector2(120,170)},L:{value:new T.Vector2(230,290)}};
 const RAD={S:105,M:195,L:285};
 for(const k in TY){const t=TY[k];t.g=bg(t.p);t.tri=t.g.attributes.position.count/3;
  const m=new T.MeshLambertMaterial({vertexColors:true});const fd=FD[t.c];
  m.onBeforeCompile=sh=>{sh.uniforms.uCam=UC;sh.uniforms.uFd=fd;sh.vertexShader=sh.vertexShader.replace('#include <common>','#include <common>\nattribute float fl;uniform vec3 uCam;uniform vec2 uFd;').replace('#include <color_vertex>','vColor=vec3(1.);\n#ifdef USE_COLOR\nvColor*=color;\n#endif\n#ifdef USE_INSTANCING_COLOR\nvColor=mix(vColor,vColor*instanceColor.rgb,fl);\n#endif').replace('#include <begin_vertex>','#include <begin_vertex>\n#ifdef USE_INSTANCING\nvec3 ip_=(modelMatrix*instanceMatrix*vec4(0.,0.,0.,1.)).xyz;transformed*=1.-smoothstep(uFd.x,uFd.y,length(ip_-uCam));\n#endif')};
  m.customProgramCacheKey=()=>'beds39'+t.c;t.m=m}
 /* ---- spatial hashes of everything plants must stay off ---- */
 const mkH=cs=>{const m=new Map();return{add(x0,z0,x1,z1,o){for(let i=Math.floor(x0/cs);i<=Math.floor(x1/cs);i++)for(let j=Math.floor(z0/cs);j<=Math.floor(z1/cs);j++){const k=i+'|'+j;(m.get(k)||m.set(k,[]).get(k)).push(o)}},get(x,z){return m.get(Math.floor(x/cs)+'|'+Math.floor(z/cs))||EMP}}};
 const PH=mkH(24),TH=mkH(12),KH=mkH(12),MH=mkH(32);
 for(const w of ways){if(w.cls==='r')continue;const sp=w.name==='Speedway'&&w.cls==='p';for(let i=0;i+1<w.p.length;i++){const a=w.p[i],c=w.p[i+1],q=[a[0],a[1],c[0],c[1],w.w/2+.4,sp];
   if(sp&&Math.min(a[1],c[1])<400&&Math.max(a[1],c[1])>-190)q[4]=7.4; /* tables and booths sit 4-6 m from the centre between z -190 and 400 */
   const m=q[4]+.2;PH.add(Math.min(a[0],c[0])-m,Math.min(a[1],c[1])-m,Math.max(a[0],c[0])+m,Math.max(a[1],c[1])+m,q);
   if(w.cls==='p'&&!sp)MH.add(Math.min(a[0],c[0])-10,Math.min(a[1],c[1])-10,Math.max(a[0],c[0])+10,Math.max(a[1],c[1])+10,q)}}
 for(const t of inTrees)TH.add(t[0]-1.2,t[1]-1.2,t[0]+1.2,t[1]+1.2,[t[0],t[1],1.15]);
 for(const p of CLEAR)KH.add(p[0]-3.5,p[1]-3.5,p[0]+3.5,p[1]+3.5,[p[0],p[1],3.3]);
 for(const p of(window.__lamps||[]))KH.add(p[0]-1.2,p[1]-1.2,p[0]+1.2,p[1]+1.2,[p[0],p[1],1.0]);
 const WPY=ground.filter(g=>g.k==='w'&&g.p.length>2).map(g=>{let x0=1e9,x1=-1e9,z0=1e9,z1=-1e9;for(const q of g.p){x0=Math.min(x0,q[0]);x1=Math.max(x1,q[0]);z0=Math.min(z0,q[1]);z1=Math.max(z1,q[1])}return{p:g.p,x0,x1,z0,z1}});
 const pip=(p,x,z)=>{let o=false;for(let i=0,j=p.length-1;i<p.length;j=i++){const a=p[i],b=p[j];if((a[1]>z)!==(b[1]>z)&&x<(b[0]-a[0])*(z-a[1])/(b[1]-a[1])+a[0])o=!o}return o};
 const inWater=(x,z,m)=>{for(const w of WPY){if(x<w.x0-m||x>w.x1+m||z<w.z0-m||z>w.z1+m)continue;if(pip(w.p,x,z))return true;for(let i=0;i<w.p.length;i++){const a=w.p[i],b=w.p[(i+1)%w.p.length];if(segDist(x,z,[a[0],a[1],b[0],b[1]])[0]<m)return true}}return false};
 /* lite = mulch and edging (may touch tree rings and lamps); full = plants */
 const okPt=(x,z,lite)=>{if(x<X0+20||x>X1-20||z<Z0+20||z>Z1-20)return false;if(!free(x,z)||onRoadAt(x,z,.55))return false;
  for(const q of PH.get(x,z))if(segDist(x,z,q)[0]<q[4])return false;
  for(const q of KH.get(x,z))if(Math.hypot(q[0]-x,q[1]-z)<(lite&&q[2]<2?0:q[2]))return false;
  if(!lite)for(const q of TH.get(x,z))if(Math.hypot(q[0]-x,q[1]-z)<q[2])return false;
  return!inWater(x,z,lite?.4:.9)};
 /* ---- buckets by 250 m chunk ---- */
 const CS=250,BK=new Map(),bk=(x,z)=>{const i=Math.floor((x-X0)/CS),j=Math.floor((z-Z0)/CS),k=i+'|'+j;let b=BK.get(k);if(!b)BK.set(k,b={x0:X0+i*CS,z0:Z0+j*CS,t:{},G:new Geo(),me:[]});return b};
 let nPl=0;const CAP=TCH?40000:130000;
 const spawn=(k,x,z,s,hex,y0)=>{if(nPl>=CAP||(TCH&&rb()>KEEP))return;const t=TY[k],b=bk(x,z),L=b.t[k]||(b.t[k]=[]);L.push(x,(y0===undefined?Y(x,z):y0)-.02,z,s*BOOST*rr(t.s[0],t.s[1]),rr(0,TAU),hex||'#ffffff');nPl++};
 /* ---- plant recipes: rows run along the bed, left to right ---- */
 const RC={
  median:[['yaup'],['ann','salv','ann','lant','ann','salv'],['muhl','rosm','sage','muhl','espr','mbs'],['ann','lant','ann','salv','ann'],['yaup']],
  mall:[['yaup','yaup','yaup','rosm','yaup'],['ann','ann','liri','ann','ann','salv']],
  formal:[['yaup','sage','yaup','rosm','yaup'],['ann','salv','rose','ann','rose']],
  garden:[['rose','rose','salv','ann','rose'],['ann','iris','liri','ann','ann'],['liri','muhl','liri','salv']],
  native:[['agav','yucc','muhl','sage','yucc','muhl'],['lant','salv','mbs','ann','lant','espr']],
  swale:[['muhl','liri','muhl','iris','salv','muhl'],['liri','iris','liri','muhl','ann']],
  water:[['muhl','iris','liri','muhl','sage'],['liri','iris','liri','salv']],
  plaza:[['yaup','yaup','rosm'],['ann','ann','ann','muhl','ann']],
  wall:[['rosm','yaup','sage','rosm','agav'],['liri','salv','ann','lant']],
  fountain:[['yaup','yaup','rosm'],['ann','rose','ann','salv','ann'],['liri','muhl','liri','iris']],
  road:[['muhl','sage','agav','rosm','yucc','muhl'],['lant','salv','mbs','yucc','ann']]};
 const CHEAT={lime:'#d8cfb4',steel:'#3d4247',brick:'#9a5b3f',conc:'#b9b6ae'},MUL={mulch:'#4b3626',cobble:'#8d8a80',gravel:'#a79c86'};
 /* ---- ribbons along a polyline: o0..o1 lateral (left of travel is (-tz,tx)) ---- */
 const walk=(pts,step,closed)=>{const P=closed?pts.concat([pts[0]]):pts,out=[];let s=0,carry=0;for(let i=0;i+1<P.length;i++){const a=P[i],b=P[i+1],L=Math.hypot(b[0]-a[0],b[1]-a[1]);if(L<1e-6)continue;const tx=(b[0]-a[0])/L,tz=(b[1]-a[1])/L;let d=carry;while(d<=L){out.push({x:a[0]+tx*d,z:a[1]+tz*d,nx:-tz,nz:tx,s:s+d});d+=step}carry=d-L;s+=L}return out};
 const areaS=p=>{let a=0;for(let i=0;i<p.length;i++){const q=p[(i+1)%p.length];a+=p[i][0]*q[1]-q[0]*p[i][1]}return a/2};
 const hexJ=(hex,j)=>{const c=C(hex);c.offsetHSL(0,0,(rb()-.5)*j);return c};
 let nSt=0;
 const ribbon=(pts,o0,o1,o)=>{o=o||{};const step=1.5,S=walk(pts,step,o.closed);if(S.length<3)return;const w=o1-o0,pat=o.pat,ph=o.ph===undefined?rb()*40:o.ph,on=s=>!pat||(s+ph)%(pat[0]+pat[1])<pat[0],keep=o.keep||(()=>true);
  const P=(i,u)=>[S[i].x+S[i].nx*u,S[i].z+S[i].nz*u],mulC=MUL[o.mul||'mulch'],edgeH=CHEAT[o.edge]||null;
  const segOk=i=>on(S[i].s)&&on(S[i+1].s)&&(()=>{const m=P(i,(o0+o1)/2),mx=(m[0]+S[i+1].x+S[i+1].nx*(o0+o1)/2)/2,mz=(m[1]+S[i+1].z+S[i+1].nz*(o0+o1)/2)/2;return okPt(mx,mz,true)&&keep(mx,mz)})();
  const ok=[];for(let i=0;i+1<S.length;i++)ok.push(segOk(i));
  if(o.hedge){/* clipped hedge: box segments */
   for(let i=0;i+1<S.length;i++){if(!ok[i])continue;const m=P(i,(o0+o1)/2),n=P(i+1,(o0+o1)/2),mx=(m[0]+n[0])/2,mz=(m[1]+n[1])/2,L=Math.hypot(n[0]-m[0],n[1]-m[1])+.05,rot=Math.atan2(n[1]-m[1],n[0]-m[0]),y=Math.min(Y(m[0],m[1]),Y(n[0],n[1]))-.05,h=o.hedge,b=bk(mx,mz);
    box(b.G,mx,y,mz,L,h,w,hexJ('#3a6339',.08),rot);box(b.G,mx,y+h,mz,L,.06,w*.96,hexJ('#4a7a44',.08),rot);nSt++}return}
  const nsub=Math.max(1,Math.ceil(w/2.4));
  for(let i=0;i+1<S.length;i++){if(!ok[i])continue;const mx=(S[i].x+S[i+1].x)/2+S[i].nx*(o0+o1)/2,mz=(S[i].z+S[i+1].z)/2+S[i].nz*(o0+o1)/2,b=bk(mx,mz);
   for(let u=0;u<nsub;u++){const ua=o0+w*u/nsub,ub=o0+w*(u+1)/nsub,a=P(i,ua),bq=P(i,ub),c=P(i+1,ub),d=P(i+1,ua),v=p=>[p[0],Y(p[0],p[1])+.09,p[1]],col=hexJ(mulC,.1);b.G.quad(v(a),v(bq),v(c),v(d),UP,col)}
   if(edgeH){for(const u of[o0,o1]){const m=P(i,u),n=P(i+1,u),L=Math.hypot(n[0]-m[0],n[1]-m[1])+.04,rot=Math.atan2(n[1]-m[1],n[0]-m[0]),y=Math.min(Y(m[0],m[1]),Y(n[0],n[1]))-.04;if(o.edge==='steel')box(b.G,(m[0]+n[0])/2,y,(m[1]+n[1])/2,L,.17,.05,hexJ(edgeH,.04),rot);else box(b.G,(m[0]+n[0])/2,y,(m[1]+n[1])/2,L,.2,.15,hexJ(edgeH,.08),rot)}}}
  /* plants */
  const rec=RC[o.r||'mall'],nr=Math.max(1,Math.min(rec.length,Math.round(w/(o.rowSp||.75)))),tot=S[S.length-1].s;
  for(let r=0;r<nr;r++){const row=rec[Math.min(rec.length-1,Math.round((nr===1?(rec.length-1)/2:r*(rec.length-1)/(nr-1))))],u=o0+w*(r+.5)/nr;let s=rr(0,.8),k=(rb()*row.length)|0;
   while(s<tot){const key=row[k++%row.length],t=TY[key],i=Math.min(S.length-2,Math.floor(s/step)),f=(s-S[i].s)/((S[i+1].s-S[i].s)||1);
    if(ok[i]){const x=lerp(S[i].x,S[i+1].x,f)+lerp(S[i].nx,S[i+1].nx,f)*u+rr(-.12,.12),z=lerp(S[i].z,S[i+1].z,f)+lerp(S[i].nz,S[i+1].nz,f)*u+rr(-.12,.12);
     if(okPt(x,z,false)&&(!o.keep||o.keep(x,z)))spawn(key,x,z,1,bl(key))}
    s+=t.sp*rr(.85,1.2)}}
  /* optional crape myrtle at intervals down the middle */
  if(o.crape){for(let s=o.crape*.5;s<tot;s+=o.crape){const i=Math.min(S.length-2,Math.floor(s/step));if(!ok[i])continue;const x=S[i].x+S[i].nx*(o0+o1)/2,z=S[i].z+S[i].nz*(o0+o1)/2;if(okPt(x,z,false))spawn('crap',x,z,1,bl('crap'))}}
  nSt++};
 /* ---- raised planters and seat walls ---- */
 const LIME='#d9cfb0',LIMED='#c9bd9a';
 const planter=(x,z,rot,L,W,H,kind)=>{const c=Math.cos(rot),s=Math.sin(rot),pts=[[0,0],[L/2,W/2],[-L/2,W/2],[L/2,-W/2],[-L/2,-W/2]].map(([u,v])=>[x+u*c-v*s,z+u*s+v*c]);
  if(!pts.every(p=>okPt(p[0],p[1],true))||!okPt(x,z,false))return false;const y=Y(x,z)-.05,b=bk(x,z),t=.22;
  box(b.G,x+(W/2-t/2)*-s,y,z+(W/2-t/2)*c,L,H,t,hexJ(LIME,.05),rot);box(b.G,x-(W/2-t/2)*-s,y,z-(W/2-t/2)*c,L,H,t,hexJ(LIME,.05),rot);
  box(b.G,x+(L/2-t/2)*c,y,z+(L/2-t/2)*s,t,H,W-2*t,hexJ(LIMED,.05),rot);box(b.G,x-(L/2-t/2)*c,y,z-(L/2-t/2)*s,t,H,W-2*t,hexJ(LIMED,.05),rot);
  box(b.G,x,y+H-.12,z,L-2*t,.1,W-2*t,hexJ('#4a3626',.1),rot);box(b.G,x,y+H+.02,z,L+.08,.05,W+.08,hexJ('#e4dcc2',.04),rot); /* soil, then a coping ring */
  const y0=y+H-.05,n=Math.max(1,Math.floor((L-.6)/.8));
  if(kind==='tree'){spawn('crap',x,z,1,bl('crap'),y0);for(const e of[-1,1])spawn('liri',x+e*(L/2-.5)*c,z+e*(L/2-.5)*s,1.1,bl('liri'),y0)}
  else for(let i=0;i<n;i++){const u=-L/2+.3+.8*(i+.5)*(L-.6)/(n*.8),key=(kind==='hedge'?['yaup','yaup','rosm']:['ann','liri','rose','ann','muhl','salv'])[i%(kind==='hedge'?3:6)];spawn(key,x+u*c,z+u*s,1,bl(key),y0)}
  nSt++;return true};
 const seatWall=(x,z,rot,L)=>{const c=Math.cos(rot),s=Math.sin(rot);for(const e of[-1,0,1])if(!okPt(x+e*L/2*c,z+e*L/2*s,true))return;const b=bk(x,z),y=Y(x,z)-.05;box(b.G,x,y,z,L,.42,.5,hexJ(LIME,.05),rot);box(b.G,x,y+.42,z,L+.06,.06,.56,hexJ('#e8dfc4',.04),rot);nSt++};
 /* ---- buildings: foundation beds and plaza furniture ---- */
 const core=(x,z)=>x>-330&&x<760&&z>-340&&z<620;
 const edgesOf=b=>{const o=[],p=b.poly;for(let i=0;i<p.length;i++){const a=p[i],c=p[(i+1)%p.length],L=Math.hypot(c[0]-a[0],c[1]-a[1]);if(L>.5)o.push({a,c,L,tx:(c[0]-a[0])/L,tz:(c[1]-a[1])/L})}return o};
 const FDS=[[/^MAI$/,'garden',1],[/^PCL$/,'plaza',2],[/^WCP$/,'native',1],[/^GEA$/,'garden',1],[/AT&T Executive/,'formal',2],[/^Littlefield (House|Carriage)/,'garden',1],[/^DKR$/,'plaza',1],[/Lyndon Baines Johnson Presidential/,'garden',1],[/^(FAC|UNB|BTL|PAR|BAT|MEZ|CAL|SUT|GAR|GOL|WEL|PAI|WCH|GEB|CBA|UTC|JES|GRE|BEL|BMA|TMM|LTH|SRH|HRC|HOG)$/,'formal',1]];
 const fnd=(b,rec,hedge,heavy)=>{let len=0;for(const e of edgesOf(b)){if(e.L<7||len>(heavy?700:380))continue;if(rb()<(heavy?.1:.4))continue;len+=e.L;
   const p=[[e.a[0]+e.tx*.9,e.a[1]+e.tz*.9],[e.c[0]-e.tx*.9,e.c[1]-e.tz*.9]];ribbon(p,-2.3,-.75,{r:rec,pat:[10,3],edge:'lime',ph:rb()*13});
   if(hedge)ribbon(p,-3.6,-2.9,{hedge:.85,pat:[9,6]});}};
 let nB=0;
 for(const b of blds){if(!core(b.cx,b.cz)&&!(b.code==='LBJ'))continue;let hit=null;for(const f of FDS)if(f[0].test(b.code||'')||f[0].test(b.name||'')){hit=f;break}
  if(hit){fnd(b,hit[1],hit[2]===2,hit[1]==='plaza');
   if(hit[1]==='plaza'||hit[1]==='formal'){/* planters and seat walls on the longest free faces */
    const es=edgesOf(b).filter(e=>e.L>12).sort((p,q)=>q.L-p.L).slice(0,3);for(const e of es){const nx=e.tz,nz=-e.tx,off=hit[1]==='plaza'?5.6:4.6,rot=Math.atan2(e.tz,e.tx);for(let s=5;s<e.L-5;s+=9)planter(e.a[0]+e.tx*s+nx*off,e.a[1]+e.tz*s+nz*off,rot,4.2,1.3,.55,(s/9|0)%2?'bed':'tree');for(let s=9.5;s<e.L-5;s+=18)seatWall(e.a[0]+e.tx*s+nx*(off-1.4),e.a[1]+e.tz*s+nz*(off-1.4),rot,4)}}}
  else if(b.code&&nB<150&&b.cx>-330&&b.cx<760&&rb()<.7){nB++;fnd(b,rb()<.55?'native':'formal',false,false)}}
 /* ---- University Avenue median, Littlefield Fountain to MLK (west and east carriageways are 8 m wide) ---- */
 {const Lw=[[-32.7,272.8],[-37.4,328.1],[-44,399.5],[-51,483.1],[-55.8,533.8],[-56.5,545.9]],Re=[[-14.9,274.3],[-19.4,329.2],[-26,401.3],[-33,466.1],[-40.6,551.3]],fz=(P,z)=>{for(let i=0;i+1<P.length;i++)if(z>=P[i][1]&&z<=P[i+1][1]){const t=(z-P[i][1])/(P[i+1][1]-P[i][1]);return P[i][0]+(P[i+1][0]-P[i][0])*t}return null};
  const mid=[];let hw=9;for(let z=278;z<=522;z+=4){const a=fz(Lw,z),b=fz(Re,z);if(a==null||b==null)continue;mid.push([(a+b)/2,z]);hw=Math.min(hw,(b-a)/2-4-.85)}
  if(mid.length>5&&hw>1.4)ribbon(mid,-hw,hw,{r:'median',edge:'conc',pat:[17,5],ph:0,crape:24,rowSp:1.55})}
 /* ---- Littlefield Fountain surrounds, Turtle Pond ring ---- */
 const ringOf=(poly,o0,o1,o)=>{if(!poly||poly.length<4)return;const s=areaS(poly)>0?-1:1;ribbon(poly,s>0?o0:-o1,s>0?o1:-o0,Object.assign({closed:true},o))};
 try{ringOf(LF.p,1.8,5,{r:'fountain',edge:'lime',pat:[11,4],ph:2})}catch(e){}
 try{ringOf(TP.p,1.2,3.8,{r:'water',edge:'lime',mul:'cobble',pat:[14,3],ph:0})}catch(e){}
 /* ---- malls: edge strips, planters, seat walls ---- */
 for(const w of ways){if(w.cls!=='p')continue;const mp=w.p[0];if(!mp||!core(mp[0],mp[1]))continue;const sp=w.name==='Speedway',half=w.w/2;
  if(sp){ribbon(w.p,-(half+3.6),-(half+1.7),{r:'swale',mul:'cobble',edge:'lime',pat:[16,16]});ribbon(w.p,half+1.7,half+3.6,{r:'swale',mul:'cobble',edge:'lime',pat:[14,18],ph:9});continue}
  const wm=w.name==='West Mall',mm=w.name==='Main Mall';
  for(const sg of[-1,1]){const a=half+.9,b=half+(wm?2.8:2.3);ribbon(w.p,sg>0?a:-b,sg>0?b:-a,{r:'mall',edge:wm?'steel':'lime',pat:wm?[14,10]:mm?[18,10]:[7,26],ph:sg>0?3:11})}
  if(wm||mm){const S=walk(w.p,wm?13:19,false);for(let i=1;i<S.length-1;i++)for(const sg of[-1,1]){const q=S[i],po=half+(wm?4.3:3.5),x=q.x+q.nx*sg*po,z=q.z+q.nz*sg*po,rot=Math.atan2(q.nz,-q.nx);
    if(wm){if(planter(x,z,rot,5,1.4,.55,(i+(sg>0?1:0))%2?'bed':'tree'))seatWall(q.x+q.nx*sg*(half+3.2)+q.nz*6.5,q.z+q.nz*sg*(half+3.2)-q.nx*6.5,rot,4)}else if(i%2)planter(x,z,rot,3.6,1.2,.5,'bed')}}}
 /* ---- walls near the big streets (entrance walls on Guadalupe) and roadside strips on Dean Keeton and San Jacinto ---- */
 const bigRd=ways.filter(w=>w.cls==='r'&&/Guadalupe|Dean Keeton|San Jacinto|Martin Luther King/.test(w.name));
 const nearBig=(x,z,d)=>bigRd.some(w=>{for(let i=0;i+1<w.p.length;i++)if(segDist(x,z,[w.p[i][0],w.p[i][1],w.p[i+1][0],w.p[i+1][1]])[0]<d+w.w/2)return true;return false});
 for(const l of lines){if(l.k!=='wall'||l.p.length<2)continue;const m=l.p[(l.p.length/2)|0];if(!core(m[0],m[1])||!nearBig(m[0],m[1],30))continue;
  ribbon(l.p,-2.1,-.7,{r:'wall',edge:'lime'});ribbon(l.p,.7,2.1,{r:'wall',edge:'lime'})}
 for(const w of bigRd){if(!/Dean Keeton|San Jacinto/.test(w.name))continue;const m=w.p[0];if(!core(m[0],m[1])||w.p.length<2)continue;for(const sg of[-1,1]){const a=w.w/2+1.2,b=w.w/2+2.8;ribbon(w.p,sg>0?a:-b,sg>0?b:-a,{r:'road',mul:'gravel',pat:[16,40],ph:sg>0?5:22})}}
 /* ---- tree rings on the trees nearest the malls ---- */
 {let n=0;for(const t of inTrees){if(n>=650)break;if(!core(t[0],t[1]))continue;let near=false;for(const q of MH.get(t[0],t[1]))if(segDist(t[0],t[1],q)[0]<q[4]+7){near=true;break}if(!near||rb()<.35)continue;
   const b=bk(t[0],t[1]),y=Y(t[0],t[1]),r=1.05,R2=r+.1;n++;
   for(let i=0;i<8;i++){const a=(i+.5)/8*TAU;box(b.G,t[0]+Math.cos(a)*R2,y-.03,t[1]+Math.sin(a)*R2,.88,.17,.17,hexJ(LIME,.08),a+Math.PI/2)}
   for(let i=0;i<8;i++){const a0=i/8*TAU,a1=(i+1)/8*TAU;b.G.tri([t[0],y+.1,t[1]],[t[0]+Math.cos(a1)*r,y+.1,t[1]+Math.sin(a1)*r],[t[0]+Math.cos(a0)*r,y+.1,t[1]+Math.sin(a0)*r],UP,hexJ('#4b3626',.1))}
   for(let i=0;i<4;i++){const a=i/4*TAU+.4,key=SEA==='fall'||SEA==='winter'?'ann':'liri';spawn(key,t[0]+Math.cos(a)*.72,t[1]+Math.sin(a)*.72,.9,bl(key))}}}
 /* ---- bluebonnets on the lawns, late March and April ---- */
 if(inR(320,430)){let n=0;for(const g of ground){if(g.k!=='g'||g.p.length<4||n>4200)continue;const A=Math.abs(areaS(g.p));if(A<250||A>40000)continue;let x0=1e9,x1=-1e9,z0=1e9,z1=-1e9;for(const q of g.p){x0=Math.min(x0,q[0]);x1=Math.max(x1,q[0]);z0=Math.min(z0,q[1]);z1=Math.max(z1,q[1])}
   if(!core((x0+x1)/2,(z0+z1)/2)&&Math.hypot((x0+x1)/2-972,(z0+z1)/2-23)>160)continue;
   const np=Math.min(22,Math.round(A/450));for(let k=0,tries=0;k<np&&tries<np*8;tries++){const cx=rr(x0,x1),cz=rr(z0,z1);if(!pip(g.p,cx,cz))continue;k++;const m=6+(rb()*7|0);for(let i=0;i<m;i++){const a=rr(0,TAU),d=rr(0,1.5),x=cx+Math.cos(a)*d,z=cz+Math.sin(a)*d;if(pip(g.p,x,z)&&okPt(x,z,false)){spawn('blue',x,z,1.1,'#3b4fb0');n++}}}}}
 /* ---- build the meshes ---- */
 const smat=new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide}),cc=new Map(),colC=h=>cc.get(h)||cc.set(h,C(h)).get(h);
 let stTri=0;
 for(const b of BK.values()){
  if(b.G.p.length){const m=new T.Mesh(b.G.build(),smat);m.receiveShadow=true;m.castShadow=false;scene.add(m);b.st=m;b.stTri=b.G.p.length/9}
  b.ms=[];for(const k in b.t){const L=b.t[k],n=L.length/6,t=TY[k],im=new T.InstancedMesh(t.g,t.m,n);
   for(let i=0;i<n;i++){const o=i*6;im.setMatrixAt(i,M(L[o],L[o+1],L[o+2],L[o+3],L[o+3],L[o+3],0,L[o+4],0));im.setColorAt(i,colC(L[o+5]))}
   im.instanceMatrix.needsUpdate=true;im.instanceColor.needsUpdate=true;im.castShadow=false;im.receiveShadow=false;im.computeBoundingSphere();scene.add(im);im.visible=false;b.ms.push({im,c:t.c,tri:n*t.tri})}
  if(b.st)b.st.visible=false;delete b.t;delete b.G;stTri+=b.stTri||0}
 BEDS39.plants=nPl;BEDS39.ok=true;
 /* ---- per-frame: toggle chunk meshes by distance, keep visible triangles under the budget ---- */
 const BUDGET=TCH?120000:240000;let lx=-1e9,lz=-1e9;
 bedsTick=(px,pz)=>{if(!BEDS39.ok)return;try{const h=Y(px,pz);let cp=null;try{cp=cam&&cam.position}catch(e){}
   UC.value.set(cp?cp.x:px,cp?cp.y:h+1.6,cp?cp.z:pz);
   if(Math.hypot(px-lx,pz-lz)<3)return;lx=px;lz=pz;
   const ds=[];for(const b of BK.values()){const dx=Math.max(b.x0-px,0,px-(b.x0+CS)),dz=Math.max(b.z0-pz,0,pz-(b.z0+CS));ds.push([b,Math.hypot(dx,dz)])}
   let tri=0;for(const sc of[1,.8,.62,.45,.3]){tri=0;for(const[b,d]of ds){if(b.st){b.st.visible=d<290;if(b.st.visible)tri+=b.stTri}for(const m of b.ms){m.im.visible=d<RAD[m.c]*sc;if(m.im.visible)tri+=m.tri}}if(tri<=BUDGET)break}
   BEDS39.tris=BEDS39.vis=tri}catch(e){}};
}catch(e){console.warn('beds (39g) skipped',e)}
