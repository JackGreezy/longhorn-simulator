/* ---------- garages, lots, I-35, Moody, AT&T, street furniture ---------- */
await loading?.phase(76,'Setting up campus streets and buildings…');
const carG=mergeS([[new T.BoxGeometry(1.8,.6,4.4),M(0,.6,0),'#ffffff'],[new T.BoxGeometry(1.6,.55,2.3),M(0,1.14,.15),'#ffffff'],[new T.BoxGeometry(1.64,.38,2.1),M(0,1.14,.15),'#26303a'],[new T.BoxGeometry(1.36,.4,2.34),M(0,1.13,.15),'#26303a'],...[[-.82,1.35],[.82,1.35],[-.82,-1.35],[.82,-1.35]].map(([x,z])=>[new T.CylinderGeometry(.33,.33,.22,9),M(x,.33,z,1,1,1,0,0,Math.PI/2),'#1b1c1e']),[new T.BoxGeometry(.34,.14,.06),M(-.62,.68,-2.2),'#fff6d8'],[new T.BoxGeometry(.34,.14,.06),M(.62,.68,-2.2),'#fff6d8'],[new T.BoxGeometry(.34,.14,.06),M(-.62,.72,2.2),'#c2221c'],[new T.BoxGeometry(.34,.14,.06),M(.62,.72,2.2),'#c2221c']]);
const CARC=['#f2f2f0','#e6e6e4','#1f2023','#8d9296','#b9bdc0','#54585c','#7a1f22','#23436b','#31473a','#c9c3b4','#bf5700'].map(C);
const PARK=[];const parkCar=(x,y,z,r,dark)=>PARK.push([x,y,z,r]);
const flush=(list)=>{const M2=new Map();for(const q of list){const k=Math.floor(q[0]/260)+'|'+Math.floor(q[2]/260);(M2.get(k)||M2.set(k,[]).get(k)).push(q)}for(const L of M2.values()){const im=new T.InstancedMesh(carG,new T.MeshLambertMaterial({vertexColors:true}),L.length);L.forEach((q,i)=>{im.setMatrixAt(i,M(q[0],q[1],q[2],1,1,1,0,q[3]));im.setColorAt(i,CARC[(Math.abs(q[0]*7.3+q[2]*3.1)|0)%CARC.length])});im.receiveShadow=true;im.computeBoundingSphere();scene.add(im)}};
const addG=(G,m,cast=true)=>{if(!G.p.length)return;const o=new T.Mesh(G.build(),m);o.castShadow=cast;o.receiveShadow=true;scene.add(o);return o};
/* garages: open decks, spandrels, columns, stair towers, portals, rooftop cars */
for(const b of GARS){if(b.name==='1230 West MLK Parking Garage'||b.name==='San Antonio Garage'||b.name==='The Quarters Garage'||b.name==='University Co-op Parking Garage')continue;const G=new Geo(),cc=C('#cfc8bb').lerp(C(b.col),.35),lt=C('#e2dccf'),dk=C('#2c2d30');/* level count from street to roof: one deck every 3.2 m, counted down from the roof */
 const gs=b.poly.map(p=>Y(p[0],p[1])).sort((a,b)=>a-b),gy=gs[gs.length>>1],n=Math.max(2,Math.round((b.roof-gy)/3.2)),h=(b.roof-gy)/n;const sanJac=b.name==='San Jacinto Garage';let ent=null,lng=null;
 b.poly.forEach((a,i)=>{const c=b.poly[(i+1)%b.poly.length],L=Math.hypot(c[0]-a[0],c[1]-a[1]);if(L<2.5)return;const nx=(c[1]-a[1])/L,nz=-(c[0]-a[0])/L,mx=(a[0]+c[0])/2,mz=(a[1]+c[1])/2,rot=Math.atan2(c[1]-a[1],c[0]-a[0]),ux=(c[0]-a[0])/L,uz=(c[1]-a[1])/L,loc=Math.min(Y(a[0]+nx*2,a[1]+nz*2),Y(c[0]+nx*2,c[1]+nz*2),Y(mx+nx*2,mz+nz*2));
  const accessEdge=sanJac&&a[0]<584&&c[0]<585&&a[1]>-160&&c[1]<-170;
  for(let k=0;k<n+3;k++){const y=b.roof-k*h;if(y-.45<loc+1.6)break;box(G,mx+nx*.18,y-.42,mz+nz*.18,L+.3,k===0?1.5:1.34,.42,k%2?cc:lt,rot);if(k)for(const o of[1.2,1.5])box(G,mx+nx*.1,y+o-.3,mz+nz*.1,L,.04,.04,C('#8d9092'),rot)}
  if(loc<b.roof-3&&!accessEdge)box(G,mx+nx*.16,loc-1.5,mz+nz*.16,L,1.5+Math.max(.5,(b.roof-loc)%h*.25),.36,cc,rot);
  const nc=Math.max(1,Math.round(L/8.4));for(let k=0;k<=nc;k++){const t=k/nc,x=a[0]+(c[0]-a[0])*t+nx*.2,z=a[1]+(c[1]-a[1])*t+nz*.2,y=Y(x,z)-1;box(G,x,y,z,.62,b.roof-y+.4,.7,lt,rot)}
  if(L>12){const r=roadNear(mx+nx*6,mz+nz*6,40),sc=(r?r.d:45)-Math.min(L,40)*.2;if(free(mx+nx*5,mz+nz*5)&&(!ent||sc<ent.sc))ent={sc,a,c,L,nx,nz,mx,mz,rot,ux,uz};if(!lng||L>lng.L)lng={a,c,L,nx,nz,rot,ux,uz}}});
 if(lng){const x=lng.a[0]+lng.ux*2.6+lng.nx*.8,z=lng.a[1]+lng.uz*2.6+lng.nz*.8,y=Y(x,z)-1;box(G,x,y,z,5,b.roof-y+3.2,4.2,C('#b98a66').lerp(cc,.35),lng.rot);box(G,x+lng.nx*2.12,y+1.6,z+lng.nz*2.12,2,b.roof-y+.2,.1,C('#5d7583'),lng.rot)}
 if(ent&&!sanJac){const w=Math.min(8,ent.L-3),y=Y(ent.mx+ent.nx*2,ent.mz+ent.nz*2),P=(d,u=0)=>[ent.mx+ent.nx*d+ent.ux*u,ent.mz+ent.nz*d+ent.uz*u];let q=P(.45);box(G,q[0],y-.3,q[1],w,2.9,.3,dk,ent.rot);q=P(.8);box(G,q[0],y+2.5,q[1],w+1,1.1,1,lt,ent.rot);q=P(1.1);box(G,q[0],y+2.15,q[1],w-.6,.22,.22,C('#f2c230'),ent.rot);for(const u of[-w/2-.3,0,w/2+.3]){q=P(.9,u);box(G,q[0],y-.3,q[1],.5,3,.6,lt,ent.rot)}q=P(1.9,-w/4);box(G,q[0],y,q[1],.5,1.15,.5,C('#f2f2f0'),ent.rot);q=P(1.9,-w/4+1.7);box(G,q[0],y+.95,q[1],2.8,.1,.1,C('#d8402c'),ent.rot);
  const sg=new T.Mesh(new T.PlaneGeometry(Math.min(w,7),.9),new T.MeshLambertMaterial({map:signTex(b.garage.toUpperCase(),'#333f48')}));q=P(1.34);sg.position.set(q[0],y+3.05,q[1]);sg.lookAt(q[0]+ent.nx*5,y+3.05,q[1]+ent.nz*5);scene.add(sg);const ps=new T.Mesh(new T.PlaneGeometry(1.5,1.5),new T.MeshLambertMaterial({map:canvas(96,96,(g,W)=>{g.fillStyle='#1f5fa8';g.fillRect(0,0,W,W);g.fillStyle='#fff';g.font='900 74px Arial';g.textAlign='center';g.textBaseline='middle';g.fillText('P',W/2,W/2+4)})}));q=P(1.36,-w/2-1.6);ps.position.set(q[0],y+3.4,q[1]);ps.lookAt(q[0]+ent.nx*5,y+3.4,q[1]+ent.nz*5);scene.add(ps)}
 /* roof deck: lines and a few cars */
 if(lng){const ux=lng.ux,uz=lng.uz,vx=-uz,vz=ux;let k=0;for(let u=-70;u<=70;u+=2.9)for(let v=-60;v<=60;v+=8.5){const x=b.cx+ux*u+vx*v,z=b.cz+uz*u+vz*v;if(![[2,3],[-2,3],[2,-3],[-2,-3]].every(([p,q])=>insideP(b.poly,x+ux*p+vx*q,z+uz*p+vz*q)))continue;k++;box(G,x+ux*1.4,b.roof+.02,z+uz*1.4,.12,.03,4.6,C('#f4f2ec'),lng.rot);if((k*37%100)<38)PARK.push([x,b.roof+.05,z,-lng.rot])}
  for(let u=-40;u<=40;u+=26){const x=b.cx+ux*u,z=b.cz+uz*u;if(insideP(b.poly,x,z)){cyl(G,x,b.roof,z,.09,.07,5.5,C('#8d9092'),6);box(G,x,b.roof+5.4,z,2.4,.14,.4,C('#8d9092'),lng.rot)}}}
 addG(G,mats.r)}
// The real west entrance is a covered drive, with a shared entry and exit.
{
 const G=new Geo(),p=sanJacAccess.p,deck=sanJacAccess.deck;
 const edge=offset=>p.map(([x,z],i)=>{
  const a=p[Math.max(0,i-1)],b=p[Math.min(p.length-1,i+1)];
  const span=Math.hypot(b[0]-a[0],b[1]-a[1]);
  return [x-offset*(b[1]-a[1])/span,z+offset*(b[0]-a[0])/span];
 });
 const concrete=C('#aaa396'),asphalt=C('#696a69'),curb=C('#bbb5a6');
 ribbon(G,p,sanJacAccess.w,asphalt,0,4,0,deck.map(y=>y+.06));
 const nearEdge=edge(-3.72),farEdge=edge(3.72);
 for(const side of [nearEdge,farEdge]){
  // The walls begin at the curb, not in the travel lane.
  const wall=[],tops=[];
  for(let i=0;i<side.length-1;i++)for(let k=0;k<(i===side.length-2?7:6);k++){
   const t=k/6,x=lerp(side[i][0],side[i+1][0],t),z=lerp(side[i][1],side[i+1][1],t);
   if(!wall.length&&(i===0||onRoadAt(x,z,.6)))continue;
   wall.push([x,z]);tops.push(lerp(deck[i],deck[i+1],t)+.16);
  }
  if(wall.length<2)continue;
  ribbon(G,wall,.28,curb,0,3,0,tops);
  for(let i=0;i<wall.length-1;i++)addSeg(wall[i],wall[i+1]);
 }
 ribbon(G,p.slice(1),.13,C('#d5b151'),0,4,0,deck.slice(1).map(y=>y+.085));
 const roof=deck.at(-1)+3.08,canopyX=582.5,canopyZ=-164.1;
 box(G,canopyX,roof,canopyZ,10.3,.56,9.05,concrete,.08);
 for(const x of [578.3,582.2,586.1])for(const z of [-168.55,-159.65]){
  const ground=Y(x,z);
  box(G,x,ground,z,.33,roof-ground,.33,concrete,.08);
 }
 const sign=new T.Mesh(new T.PlaneGeometry(4.6,.5),new T.MeshLambertMaterial({map:signTex('SAN JACINTO GARAGE','#244674')}));
 sign.position.set(canopyX-5.22*Math.cos(.08),roof+.3,canopyZ-5.22*Math.sin(.08));
 sign.rotation.y=-Math.PI/2-.08;
 scene.add(sign);
 addG(G,mats.r);
}
function addDrapedPaving(G,outline,color,lift,holes=[]){
  const c=C(color), point=([x,z])=>[x,Y(x,z)+lift,z], uv=([x,z])=>[x/2,z/2];
  const mid=(a,b)=>[(a[0]+b[0])/2,(a[1]+b[1])/2];
  const split=(a,b,d)=>{
   if(Math.max(Math.hypot(a[0]-b[0],a[1]-b[1]),Math.hypot(b[0]-d[0],b[1]-d[1]),Math.hypot(d[0]-a[0],d[1]-a[1]))<=3){
    G.tri(point(a),point(d),point(b),UP,c,uv(a),uv(d),uv(b));
    return;
   }
   const ab=mid(a,b),bd=mid(b,d),da=mid(d,a);
   split(a,ab,da);split(ab,b,bd);split(da,bd,d);split(ab,bd,da);
  };
  const vec=ring=>ring.map(([x,z])=>new T.Vector2(x,z));
  const vertices=outline.concat(...holes);
  for(const [a,b,d] of T.ShapeUtils.triangulateShape(vec(outline),holes.map(vec)))split(vertices[a],vertices[b],vertices[d]);
 }

// Keep pavement close to terrain and leave adjoining lawns and road markings visible.
{
 const asphalt=new Geo(), concrete=new Geo(), lawn=new Geo(), paint=new Geo(), brick=new Geo();
 const paintColor=C('#e5dfd0');
 for(const surface of westCampusPaving){
  if(surface.material==='concrete')addDrapedPaving(concrete,surface.outline,'#c6c1b5',.146);
  else if(surface.material==='driveway')addDrapedPaving(asphalt,surface.outline,'#82817d',.175);
  else if(surface.material==='lawn')addDrapedPaving(lawn,surface.outline,'#638b3a',.12);
  else if(surface.material==='gravel')addDrapedPaving(asphalt,surface.outline,'#a39a8d',.113);
  else if(surface.material==='brick')addDrapedPaving(brick,surface.outline,'#cd9e90',.176);
  else addDrapedPaving(asphalt,surface.outline,'#727476',.105,surface.holes);
  for(const path of surface.stalls||[])ribbon(paint,path,.11,paintColor,surface.material==='driveway'?.195:.156);
  for(const [x,z,angle] of surface.cars||[]){
   if(free(x,z))parkCar(x,Y(x,z)+.105,z,angle);
  }
 }
 addG(asphalt,gmat(noiseTex('#ffffff',.2),6),false);
 addG(concrete,gmat(noiseTex('#ffffff',.12),7),false);
 if(brick.p.length){
  const pavers=rep(canvas(128,128,g=>{
   g.fillStyle='#96908c';g.fillRect(0,0,128,128);
   for(let row=0;row<16;row++)for(let p=-1;p<8;p++){
    const x=p*16+(row%2)*8,tone=220+((row*7+(p+1)*13)%26);
    g.fillStyle=`rgb(${tone},${tone},${tone})`;
    g.fillRect(x+.7,row*8+.65,14.8,6.72);
   }
  }));
  addG(brick,gmat(pavers,8),false);
 }
 addG(lawn,gmat(noiseTex('#ffffff',.23,1250),6),false);
 addG(paint,gmat(null,9),false);
}
// Payment equipment and yellow curbs on the Guadalupe frontage of the UUMC lot.
{
 const G=new Geo(),yellow=C('#d8ab38'),frame=C('#24364a');
 ribbon(G,[[-220.7,-320.5],[-213.9,-320.05],[-213.96,-314.9],[-219.8,-315.3],[-221.2,-316.5],[-220.7,-320.5]],.16,yellow,.2);
 for(let x=-265.7;x<-215;x+=2.8){
  const z=-284.05+(x+265.7)*.069;
  box(G,x,Y(x,z)+.105,z,1.62,.14,.18,yellow,.069);
 }
 const sign=canvas(192,160,(g,w,h)=>{
  g.fillStyle='#203751';g.fillRect(0,0,w,h);
  g.fillStyle='#e4b653';g.fillRect(8,8,w-16,h-16);
  g.fillStyle='#15233f';g.font='900 34px Arial';g.textAlign='center';
  g.fillText('PUBLIC',w/2,62);g.fillText('PARKING',w/2,104);
  g.font='700 18px Arial';g.fillText('PAY TO PARK',w/2,132);
 });
 for(const [x,z] of [[-211.3,-312.2],[-211.6,-295.6]]){
  const y=Y(x,z)+.12;
  for(const offset of [-.42,.42])box(G,x,y,z+offset,.075,2.13,.075,frame);
  const face=new T.Mesh(new T.PlaneGeometry(.94,.78),new T.MeshLambertMaterial({map:sign,side:T.DoubleSide}));
  face.position.set(x+.05,y+1.76,z);
  face.rotation.y=Math.PI/2;
  scene.add(face);
 }
 const meterX=-217.91,meterZ=-316.32,meterY=Y(meterX,meterZ)+.15;
 box(G,meterX,meterY,meterZ,.42,1.46,.43,frame);
 box(G,meterX+.216,meterY+1.03,meterZ,.03,.28,.22,C('#9db4bc'));
 addG(G,mats.r);
}
// ZBT's rectangular pool sits on the terrace south of the basketball court.
{
 const G=new Geo(),x=-505.13,z=-847.87,w=10.25,d=5.2,angle=.05;
 const y=Math.max(...[-1,1].flatMap(a=>[-1,1].map(b=>Y(x+a*w/2,z+b*d/2))))+.15;
 const rim=.24,cap=C('#c1bdb0'),c=Math.cos(angle),s=Math.sin(angle);
 const part=(u,v,width,depth,color,height)=>box(G,x+u*c-v*s,y,z+u*s+v*c,width,height,depth,color,angle);
 part(0,0,w,d,C('#4e9eae'),.045);
 for(const side of [-1,1]){
  part(0,side*(d-rim)/2,w,rim,cap,.15);
  part(side*(w-rim)/2,0,rim,d-2*rim,cap,.15);
 }
 const water=new T.Mesh(new T.PlaneGeometry(w-2*rim,d-2*rim),waterM('#359ebe'));
 water.rotation.set(-Math.PI/2,0,-angle);
 water.position.set(x,y+.058,z);
 // The deck's depth offset otherwise draws over the pool when seen from a distance.
 Object.assign(water.material,{polygonOffset:true,polygonOffsetFactor:-18,polygonOffsetUnits:-54});
 scene.add(water);
 addG(G,gmat(null,16));
}
/* surface lots: asphalt, stall lines, parked cars */
{const A=new Geo(),Ln=new Geo(),ag=C('#6f7276');for(const[name,side,f]of OLOTS){const p=pts(f);let ux=1,uz=0,m=0,x0=1e9,x1=-1e9,z0=1e9,z1=-1e9;p.forEach((a,i)=>{const c=p[(i+1)%p.length],L=Math.hypot(c[0]-a[0],c[1]-a[1]);if(L>m){m=L;ux=(c[0]-a[0])/L;uz=(c[1]-a[1])/L}x0=Math.min(x0,a[0]);x1=Math.max(x1,a[0]);z0=Math.min(z0,a[1]);z1=Math.max(z1,a[1])});
 const g=2.6;if(!side)for(let x=Math.floor(x0/g)*g;x<x1;x+=g)for(let z=Math.floor(z0/g)*g;z<z1;z+=g){if(!insideP(p,x+g/2,z+g/2)||!free(x+g/2,z+g/2)||westCampusPavedAt(x+g/2,z+g/2))continue;const y=(a,b)=>Y(a,b)+.07,a=[x,y(x,z),z],b=[x+g,y(x+g,z),z],c=[x+g,y(x+g,z+g),z+g],d=[x,y(x,z+g),z+g];A.tri(a,c,b,UP,ag,[x/3,z/3],[(x+g)/3,(z+g)/3],[(x+g)/3,z/3]);A.tri(a,d,c,UP,ag,[x/3,z/3],[x/3,(z+g)/3],[(x+g)/3,(z+g)/3])}
 const vx=-uz,vz=ux,loc=p.map(q=>[q[0]*ux+q[1]*uz,q[0]*vx+q[1]*vz]),u0=Math.min(...loc.map(q=>q[0])),u1=Math.max(...loc.map(q=>q[0])),v0=Math.min(...loc.map(q=>q[1])),v1=Math.max(...loc.map(q=>q[1])),W=v1-v0,rows=[];if(W<9)rows.push(v0+W/2);else for(let v=v0+2.7;v<v1-2;v+=17.2){rows.push(v);if(v+12<v1-1.8)rows.push(v+12)}
 const at=(u,v)=>[ux*u+vx*v,uz*u+vz*v];for(const v of rows)for(let u=u0+1.4;u<u1-1.2;u+=2.75){const q=at(u,v);if(westCampusPavedAt(...q))continue;if(![[1.2,2.3],[-1.2,2.3],[1.2,-2.3],[-1.2,-2.3]].every(([a,b])=>{const e=at(u+a,v+b);return insideP(p,e[0],e[1])&&free(e[0],e[1])}))continue;const a=at(u-1.375,v-2.4),c=at(u-1.375,v+2.4);ribbon(Ln,[a,c],.12,C('#efede6'),.13);if(inTrees.some(t=>Math.abs(t[0]-q[0])<2&&Math.abs(t[1]-q[1])<2.4))continue;if((Math.abs(q[0]*13.7+q[1]*7.9)|0)%100<(side?72:56))PARK.push([q[0],Y(q[0],q[1])+.08,q[1],-Math.atan2(uz,ux)+((u*3|0)%2?Math.PI:0)])}}
 addG(A,gmat(noiseTex('#ffffff',.2),6),false);addG(Ln,gmat(null,9),false)}
flush(touch?PARK.filter((q,i)=>i%3===0):PARK);
/* ---- I-35: real lanes, decks and ramps ---- */
const HWY=[];
{const D=new Geo(),G=new Geo(),S2=new Geo(),L2=new Geo(),cn=C('#c9c6bd'),yel=C('#e6b93a'),wh=C('#f4f2ec'),inB=p=>p[0]>X0+6&&p[0]<X1-6&&p[1]>Z0+6&&p[1]<Z1-6;
 for(const[l,n,ly,f]of H35){const w={l,n,ly},p=[],wd=n*3.65+(l?2.4:4.4),top=[];for(let i=0;i<f.length;i+=3){const y=ly?f[i+2]:Math.max(f[i+2],Y(f[i],f[i+1])-.05);p.push([f[i],f[i+1],Math.max(0,y-Y(f[i],f[i+1]))]);top.push(y+.14)}if(p.length<2)continue;
  const off=o=>p.map((a,i)=>{const b=p[Math.min(p.length-1,i+1)],c=p[Math.max(0,i-1)],dx=b[0]-c[0],dz=b[1]-c[1],l=Math.hypot(dx,dz)||1;return[a[0]-dz/l*o,a[1]+dx/l*o]});
  ribbon(D,p,wd,C(w.ly?'#b4b1aa':'#a3a29e'),0,4,0,top);const t2=top.map(v=>v+.03);ribbon(L2,off(-wd/2+1.1),.16,yel,0,0,0,t2);ribbon(L2,off(wd/2-1.2),.16,wh,0,0,0,t2);
  for(let k=1;k<w.n;k++){const o=off((k-w.n/2)*3.65+(w.l?0:.2));for(let i=0;i+1<o.length;i++){const a=o[i],b=o[i+1],m=[lerp(a[0],b[0],.38),lerp(a[1],b[1],.38)];ribbon(L2,[a,m],.15,wh,0,0,0,[t2[i],lerp(t2[i],t2[i+1],.38)])}}
  for(const e of[-1,1]){const o=off(e*wd/2);for(let i=0;i+1<o.length;i++){const a=o[i],b=o[i+1],L=Math.hypot(b[0]-a[0],b[1]-a[1]),rot=Math.atan2(b[1]-a[1],b[0]-a[0]);if(!w.l||w.ly){box(G,(a[0]+b[0])/2,Math.min(top[i],top[i+1])-.3,(a[1]+b[1])/2,L+.1,1.15+Math.abs(top[i]-top[i+1]),.34,cn,rot)}if(p[i][2]>.9)box(S2,(a[0]+b[0])/2,Math.min(top[i],top[i+1])-1.5,(a[1]+b[1])/2,L+.1,1.5,.5,C('#aaa69c'),rot)}}
  if(w.ly){let acc=14;for(let i=0;i+1<p.length;i++){const a=p[i],b=p[i+1],L=Math.hypot(b[0]-a[0],b[1]-a[1]),rot=Math.atan2(b[1]-a[1],b[0]-a[0]);if(a[2]>.6)box(S2,(a[0]+b[0])/2,Math.min(top[i],top[i+1])-1.45,(a[1]+b[1])/2,L+.1,1.35,wd*.72,C('#a29e95'),rot);acc+=L;if(acc>28&&a[2]>3){acc=0;const g=Y(a[0],a[1]),y=top[i]-1.5;cyl(S2,a[0],g-.5,a[1],.95,.95,y-g-.6,C('#bcb8ae'),12);box(S2,a[0],y-1.2,a[1],1.7,1.25,wd*.82,C('#b3afa5'),rot)}}}
  else if(p.some(a=>a[2]>.5)){for(let i=0;i+1<p.length;i++){const h=Math.max(p[i][2],p[i+1][2]);if(h>.5&&h<7){const a=p[i],b=p[i+1],L=Math.hypot(b[0]-a[0],b[1]-a[1]);box(S2,(a[0]+b[0])/2,Math.min(top[i],top[i+1])-h-.8,(a[1]+b[1])/2,L+.1,h+.6,wd,C('#b9b3a4'),Math.atan2(b[1]-a[1],b[0]-a[0]))}}}
  if(!w.ly&&!w.l){/* high-mast lights */let acc=0;const o=off(wd/2+1.6);for(let i=0;i+1<o.length;i++){acc+=Math.hypot(o[i+1][0]-o[i][0],o[i+1][1]-o[i][1]);if(acc>70){acc=0;const y=Y(...o[i]);cyl(S2,o[i][0],y-.3,o[i][1],.17,.1,13,C('#9ba0a3'),7);const rot=Math.atan2(o[i+1][1]-o[i][1],o[i+1][0]-o[i][0]);box(S2,o[i][0]-Math.cos(rot+Math.PI/2)*1.6,y+12.6,o[i][1]-Math.sin(rot+Math.PI/2)*1.6,.2,.12,3.6,C('#9ba0a3'),rot);HWY.masts=(HWY.masts||[]);HWY.masts.push([o[i][0],y,o[i][1]])}}}
  HWY.push({p,top,n:w.n,l:w.l,wd,len:p.reduce((s,a,i)=>i?s+Math.hypot(a[0]-p[i-1][0],a[1]-p[i-1][1]):0,0)})}
 addG(D,gmat(noiseTex('#ffffff',.12),5));addG(L2,gmat(null,9),false);addG(G,mats.r);addG(S2,mats.r);
 /* overhead signs */
 const big=HWY.filter(w=>!w.l&&w.len>150).sort((a,b)=>b.len-a.len),tx=['MLK Blvd  |  15th St','Dean Keeton St  |  Manor Rd','San Antonio','Waco  |  Dallas','Univ of Texas'],G3=new Geo();let k=0;for(const w of big.slice(0,7)){const i=Math.floor(w.p.length*(.35+(k%3)*.15)),a=w.p[i],b=w.p[i+1];if(!b)continue;const dx=b[0]-a[0],dz=b[1]-a[1],l=Math.hypot(dx,dz),nx=-dz/l,nz=dx/l,y=w.top[i],rot=Math.atan2(nz,nx);for(const e of[-1,1])cyl(G3,a[0]+nx*e*(w.wd/2+.9),y-2,a[1]+nz*e*(w.wd/2+.9),.2,.17,9.2,C('#8c9194'),7);box(G3,a[0],y+6.6,a[1],w.wd+2,.5,.5,C('#8c9194'),rot);const m=new T.Mesh(new T.PlaneGeometry(6.6,2.3),new T.MeshLambertMaterial({side:T.DoubleSide,map:canvas(512,180,(g,W,H)=>{g.fillStyle='#0b6b3a';g.fillRect(0,0,W,H);g.strokeStyle='#fff';g.lineWidth=6;g.strokeRect(7,7,W-14,H-14);g.fillStyle='#fff';g.textAlign='center';g.textBaseline='middle';const L=tx[k%tx.length].split('  |  ');L.forEach((t,j)=>{g.font=`700 ${L.length>1?56:66}px "Public Sans",Arial`;g.fillText(t,W/2,H*(L.length>1?.32+.38*j:.52),W-50)})})}));m.position.set(a[0]-dx/l*.4,y+7.6,a[1]-dz/l*.4);m.lookAt(a[0]-dx,y+7.6,a[1]-dz);scene.add(m);k++}addG(G3,mats.r)}
/* ---- Moody Center: glass all round, bronze fins, and a deep wood-lined canopy ---- */
{const b=targets.MOODY?.b;if(b&&!(typeof MDY!=='undefined'&&MDY.ok)){const G=new Geo(),wood=C('#b9773c'),brz=C('#7b5a3d'),wh=C('#eceae4'),cy=b.mid+16.5,cx=b.cx,cz=b.cz,out=(d,k=0)=>b.poly.map(p=>{const l=Math.hypot(p[0]-cx,p[1]-cz)||1;return[p[0]+(p[0]-cx)/l*d,p[1]+(p[1]-cz)/l*d]}),o=out(11),inn=out(.2),wg=new Geo();
 b.poly.forEach((a,i)=>{const j=(i+1)%b.poly.length,c=b.poly[j],L=Math.hypot(c[0]-a[0],c[1]-a[1]),nx=(c[1]-a[1])/L,nz=-(c[0]-a[0])/L,rot=Math.atan2(c[1]-a[1],c[0]-a[0]),n=Math.max(1,Math.round(L/2.1));
  const A=o[i],B=o[j],I=inn[i],J=inn[j],u=L/3;wg.tri([I[0],cy-1.4,I[1]],[J[0],cy-1.4,J[1]],[B[0],cy+.4,B[1]],[0,-1,0],wood,[0,0],[u,0],[u,4]);wg.tri([I[0],cy-1.4,I[1]],[B[0],cy+.4,B[1]],[A[0],cy+.4,A[1]],[0,-1,0],wood,[0,0],[u,4],[0,4]);
  G.quad([A[0],cy+.4,A[1]],[A[0],cy+1.5,A[1]],[B[0],cy+1.5,B[1]],[B[0],cy+.4,B[1]],[nx,0,nz],wh);G.tri([A[0],cy+1.5,A[1]],[I[0],cy+2.4,I[1]],[J[0],cy+2.4,J[1]],UP,wh);G.tri([A[0],cy+1.5,A[1]],[J[0],cy+2.4,J[1]],[B[0],cy+1.5,B[1]],UP,wh);
  for(let k=0;k<n;k++){const t=(k+.5)/n,x=a[0]+(c[0]-a[0])*t+nx*.5,z=a[1]+(c[1]-a[1])*t+nz*.5,y=Math.min(Y(x,z),b.mid+4)-.5;box(G,x,y,z,.16,cy-1-y,.75,brz,rot)}
  for(const h of[b.mid+5.6,b.mid+11])box(G,(a[0]+c[0])/2+nx*.35,h,(a[1]+c[1])/2+nz*.35,L,.55,.3,wh,rot);
  if(i%2===0){const x=lerp(a[0],o[i][0],.72),z=lerp(a[1],o[i][1],.72);if(free(x,z)){const y=Y(x,z);limb0(G,[x,y-.3,z],[x+(o[i][0]-a[0])*.15,cy,z+(o[i][1]-a[1])*.15],.34,wh)}}});
 addG(G,mats.r);const wm=new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide,map:rep(canvas(128,128,(g,w,h)=>{g.fillStyle='#fff';g.fillRect(0,0,w,h);for(let x=0;x<w;x+=16){g.fillStyle=`rgba(90,45,10,${.08+(x%48)/400})`;g.fillRect(x,0,15,h);g.fillStyle='rgba(50,25,5,.5)';g.fillRect(x+15,0,1,h)}}))});addG(wg,wm,false);
 /* plaza lettering */
 const t=new T.Mesh(new T.PlaneGeometry(22,3),new T.MeshBasicMaterial({transparent:true,map:canvas(1024,140,(g,w,h)=>{g.clearRect(0,0,w,h);g.fillStyle='#ffffff';g.font='800 110px "Public Sans",Arial';g.textAlign='center';g.textBaseline='middle';g.fillText('MOODY CENTER',w/2,h/2)})})),dx=targets.MOODY.n.x-cx,dz=targets.MOODY.n.z-cz,l=Math.hypot(dx,dz)||1;let R=0;for(const p of o)R=Math.max(R,(p[0]-cx)*dx/l+(p[1]-cz)*dz/l);t.position.set(cx+dx/l*(R+.4),cy+3,cz+dz/l*(R+.4));t.lookAt(cx+dx/l*(R+20),cy+3,cz+dz/l*(R+20));scene.add(t)}}
function limb0(G,a,b,r,col,n=8){const d=V(b[0]-a[0],b[1]-a[1],b[2]-a[2]),u=V(0,0,1).cross(d).normalize(),w=d.clone().cross(u).normalize();for(let i=0;i<n;i++){const t=i/n*TAU,s=(i+1)/n*TAU,p=(q,e)=>[e[0]+(u.x*Math.cos(q)+w.x*Math.sin(q))*r,e[1]+(u.y*Math.cos(q)+w.y*Math.sin(q))*r,e[2]+(u.z*Math.cos(q)+w.z*Math.sin(q))*r],m=(t+s)/2;G.quad(p(t,a),p(t,b),p(s,b),p(s,a),[u.x*Math.cos(m)+w.x*Math.sin(m),u.y*Math.cos(m)+w.y*Math.sin(m),u.z*Math.cos(m)+w.z*Math.sin(m)],col)}}
/* ---- AT&T Center: buff brick over a limestone arcade, deep eaves, clay tile hips ---- */
const hipRoof=(G,poly,y,over,inD,h,col,eave)=>{const o=inset(poly,-over)||poly,i2=inset(poly,inD)||poly,n=poly.length;for(let i=0;i<n;i++){const j=(i+1)%n,A=o[i],B=o[j],I=i2[i],J=i2[j],L=Math.hypot(B[0]-A[0],B[1]-A[1])||1,nx=(B[1]-A[1])/L,nz=-(B[0]-A[0])/L;G.tri([A[0],y+.5,A[1]],[I[0],y+h,I[1]],[J[0],y+h,J[1]],[nx*.4,.9,nz*.4],col,[0,0],[0,2],[L/3,2]);G.tri([A[0],y+.5,A[1]],[J[0],y+h,J[1]],[B[0],y+.5,B[1]],[nx*.4,.9,nz*.4],col,[0,0],[L/3,2],[L/3,0]);G.quad([A[0],y,A[1]],[A[0],y+.5,A[1]],[B[0],y+.5,B[1]],[B[0],y,B[1]],[nx,0,nz],eave);const P=poly[i],Q=poly[j];G.tri([A[0],y,A[1]],[B[0],y,B[1]],[Q[0],y,Q[1]],[0,-1,0],eave);G.tri([A[0],y,A[1]],[Q[0],y,Q[1]],[P[0],y,P[1]],[0,-1,0],eave)}const f=G;fillR(f,[i2],y+h,C('#b9b2a4'))};
{const b=blds.find(b=>/^AT&T Exec/.test(b.name));if(b){const G=new Geo(),G2=new Geo(),clay=C('#b25c40'),ev=C('#6b4630'),ls=C('#e6d9bd');hipRoof(G,b.poly,b.roof,1.9,4.5,2.6,clay,ev);for(const t of b.tiers)for(const s of t.s)hipRoof(G,s[0],t.y1,1.5,3.5,2.2,clay,ev);
 b.poly.forEach((a,i)=>{const c=b.poly[(i+1)%b.poly.length],L=Math.hypot(c[0]-a[0],c[1]-a[1]);if(L<5)return;const nx=(c[1]-a[1])/L,nz=-(c[0]-a[0])/L,rot=Math.atan2(c[1]-a[1],c[0]-a[0]),mx=(a[0]+c[0])/2,mz=(a[1]+c[1])/2,y=Y(mx+nx*2,mz+nz*2);
  box(G2,mx+nx*.15,b.mid+8.6,mz+nz*.15,L,.7,.5,ls,rot);box(G2,mx+nx*.12,b.roof-3.9,mz+nz*.12,L,.4,.4,ls,rot);
  /* bracketed eaves and shallow balconies */
  const n=Math.round(L/2.2);for(let k=0;k<n;k++){const t=(k+.5)/n,x=a[0]+(c[0]-a[0])*t,z=a[1]+(c[1]-a[1])*t;box(G2,x+nx*.8,b.roof-.45,z+nz*.8,.28,.45,1.6,ev,rot)}
  if(L>18&&free(mx+nx*5,mz+nz*5)){for(let k=0;k<Math.floor(L/12.6);k++){const t=(k+.5)/Math.floor(L/12.6),x=a[0]+(c[0]-a[0])*t,z=a[1]+(c[1]-a[1])*t;for(const h of[b.mid+10.2,b.mid+13.7]){box(G2,x+nx*.7,h,z+nz*.7,3.2,.2,1.3,ls,rot);box(G2,x+nx*1.3,h+1,z+nz*1.3,3.2,.06,.06,C('#3a3632'),rot);for(let q=-7;q<=7;q++)box(G2,x+nx*1.3+Math.cos(rot)*q*.22,h+.2,z+nz*1.3+Math.sin(rot)*q*.22,.03,.82,.03,C('#3a3632'),rot)}}}});
 const gm=mats.r.clone();gm.side=T.DoubleSide;addG(G,gm);addG(G2,mats.r);
 const e=b.poly.map((a,i)=>{const c=b.poly[(i+1)%b.poly.length],L=Math.hypot(c[0]-a[0],c[1]-a[1]);return{a,c,L,nx:(c[1]-a[1])/L,nz:-(c[0]-a[0])/L,mx:(a[0]+c[0])/2,mz:(a[1]+c[1])/2}}).filter(q=>q.L>14&&free(q.mx+q.nx*6,q.mz+q.nz*6)).sort((p,q)=>q.nx-p.nx)[0];
 if(e){const rot=Math.atan2(e.c[1]-e.a[1],e.c[0]-e.a[0]),y=Y(e.mx+e.nx*3,e.mz+e.nz*3),G4=new Geo(),P=(d,u)=>[e.mx+e.nx*d+Math.cos(rot)*u,e.mz+e.nz*d+Math.sin(rot)*u];let q=P(3.4,0);box(G4,q[0],y+4.6,q[1],17,.9,7,ls,rot);for(const u of[-7.6,-2.6,2.6,7.6]){q=P(6.2,u);box(G4,q[0],y-.5,q[1],1,5.2,1,ls,rot)}q=P(.3,0);box(G4,q[0],y,q[1],9,3.8,.3,C('#5d7a8a'),rot);addG(G4,mats.r);const s=new T.Mesh(new T.PlaneGeometry(14,.8),new T.MeshLambertMaterial({map:signTex('EXECUTIVE EDUCATION AND CONFERENCE CENTER','#e6d9bd','#4a3a2a')}));q=P(6.94,0);s.position.set(q[0],y+5.05,q[1]);s.lookAt(q[0]+e.nx*5,y+5.05,q[1]+e.nz*5);scene.add(s)}}}
/* ---- West Campus: balconies, rooftop equipment, shopfront bases, poles and wires ---- */
{const G=new Geo(),W=new Geo(),rail=C('#33363a');for(const b of blds){if(b.code||b.garage||b.house||WC_REBUILT(b)||SHOP_HERO.has(b.name)||b.name==='Victory Lap'||b.kind==='ino-restaurant'||b.kind==='guad-retail'||b.kind==='guad-2828-retail'||b.name==='Starbucks'&&b.forceSt==='vlap'||/Church|Chapel|Museum|State|Dormitory|Hall$/.test(b.name)||b.cx>-185||b.forceSt==='att')continue;const A=Math.abs(areaOf(b.poly));if(A<180)continue;let gy=1e9;for(const p of b.poly)gy=Math.min(gy,Y(p[0],p[1]));const H=b.roof-gy;
  /* rooftop units and stair heads */
  if(H>5&&!b.tiles.length){const k=Math.min(7,Math.floor(A/260)+1);for(let i=0;i<k;i++){const a=(i*2.4+b.cx)%TAU,r=Math.sqrt(A)*.26*((i%3)+.6)/2.4,x=b.cx+Math.cos(a)*r,z=b.cz+Math.sin(a)*r;if(!insideP(b.poly,x,z)||!insideP(b.poly,x+2,z)||!insideP(b.poly,x-2,z))continue;i?box(G,x,b.roof,z,2.2,1.3,1.6,C('#c3c5c4'),a):box(G,x,b.roof,z,3.6,2.6,3,C('#b7b2a6'),0)}}
  b.poly.forEach((a,i)=>{const c=b.poly[(i+1)%b.poly.length],L=Math.hypot(c[0]-a[0],c[1]-a[1]);if(L<9)return;const nx=(c[1]-a[1])/L,nz=-(c[0]-a[0])/L,mx=(a[0]+c[0])/2,mz=(a[1]+c[1])/2,rot=Math.atan2(c[1]-a[1],c[0]-a[0]);if(!free(mx+nx*3,mz+nz*3))return;
   box(G,mx+nx*.1,b.roof-.25,mz+nz*.1,L,.75,.45,C('#e3ddd0'),rot);
   if(H>11){const g=Y(mx+nx*2,mz+nz*2),lv=Math.floor((b.roof-g-5)/3.1),nb=Math.floor(L/7.5);for(let k=0;k<nb;k++)for(let v=0;v<Math.min(lv,9);v++){if((k+v*3+(b.cx|0))%3===0)continue;const t=(k+.5)/nb,x=a[0]+(c[0]-a[0])*t,z=a[1]+(c[1]-a[1])*t,y=g+4.6+v*3.1;box(G,x+nx*.75,y,z+nz*.75,3,.18,1.5,C('#d7d2c6'),rot);box(G,x+nx*1.45,y+.95,z+nz*1.45,3,.06,.06,rail,rot);for(const s of[-1.45,-.5,.5,1.45])box(G,x+nx*1.45+Math.cos(rot)*s,y+.18,z+nz*1.45+Math.sin(rot)*s,.04,.8,.04,rail,rot)}
    const r=roadNear(mx+nx*5,mz+nz*5,20,true);if(r){const n=Math.max(1,Math.floor(L/6));for(let k=0;k<n;k++){const t=(k+.5)/n,x=a[0]+(c[0]-a[0])*t,z=a[1]+(c[1]-a[1])*t,y=Y(x+nx*2,z+nz*2);box(G,x+nx*.14,y+.4,z+nz*.14,4.7,3,.16,C('#5c7683'),rot);box(G,x+nx*.22,y+3.4,z+nz*.22,5.2,.35,.3,C('#4a4d50'),rot);if(k%2)box(G,x+nx*.8,y+3.2,z+nz*.8,4.4,.1,1.3,[C('#2f5d50'),C('#7a3b2c'),C('#2d4a6b'),C('#3b3a3a')][(b.cx*3|0)&3],rot)}}}})}
 for(const w of ways)if(w.cls==='r'&&w.p[0][0]<-255&&w.name&&/Rio Grande|Nueces|Pearl|Leon|San Gabriel|Salado|22nd|23rd|25th|26th|22½|Longview|David|Robbins|San Antonio/.test(w.name)&&w.w>=6){let acc=10,prev=null;for(let i=0;i+1<w.p.length;i++){const a=w.p[i],c=w.p[i+1],L=Math.hypot(c[0]-a[0],c[1]-a[1])||1,nx=-(c[1]-a[1])/L,nz=(c[0]-a[0])/L;let t=acc;for(;t<L;t+=36){const x=lerp(a[0],c[0],t/L)+nx*(w.w/2+1.3),z=lerp(a[1],c[1],t/L)+nz*(w.w/2+1.3);if(!free(x,z)||onRoadAt(x,z,.4)){prev=null;continue}const y=Y(x,z),rot=Math.atan2(nz,nx);cyl(W,x,y-.4,z,.17,.12,10.5,C('#6b543d'),7);box(W,x,y+9.3,z,2.6,.16,.16,C('#5f4a35'),rot);if((i+t|0)%3===0)cyl(W,x+nx*.4,y+7.6,z+nz*.4,.28,.28,1,C('#9aa0a3'),8);if(prev&&Math.hypot(prev[0]-x,prev[2]-z)<60)for(const o of[-1.1,0,1.1]){const p=[prev[0]+nx*o,prev[1]+9.5,prev[2]+nz*o],q=[x+nx*o,y+9.5,z+nz*o],m=[(p[0]+q[0])/2,(p[1]+q[1])/2-.7,(p[2]+q[2])/2];limb0(W,p,m,.025,C('#2a2a2a'),3);limb0(W,m,q,.025,C('#2a2a2a'),3)}prev=[x,y,z]}acc=t-L}}
 /* split so the whole district is not one draw */
 const m=addG(G,mats.r);if(m)m.frustumCulled=false;const m2=addG(W,mats.r,false);if(m2)m2.frustumCulled=false}
/* trash cans, bike racks, news boxes and parked scooters along main sidewalks */
{const P=[],G=new Geo();for(const w of ways)if(w.cls==='r'&&w.w>=8&&w.name&&w.p[0][0]>-700&&w.p[0][0]<700&&w.name!=='Purple Heart Trail'&&!/Interstate/.test(w.name)){let acc=12;for(let i=0;i+1<w.p.length;i++){const a=w.p[i],c=w.p[i+1],L=Math.hypot(c[0]-a[0],c[1]-a[1])||1,nx=-(c[1]-a[1])/L,nz=(c[0]-a[0])/L;for(let t=acc;t<L;t+=47){const s=(i+(t|0))%2?1:-1,x=lerp(a[0],c[0],t/L)+nx*(w.w/2+2)*s,z=lerp(a[1],c[1],t/L)+nz*(w.w/2+2)*s;if(!free(x,z)||onRoadAt(x,z,.5))continue;const y=Y(x,z),k=(x+z|0)&3,rot=Math.atan2(nz,nx);if(k===0){cyl(G,x,y,z,.32,.36,.95,C('#3d4348'),9);cyl(G,x,y+.95,z,.38,.1,.16,C('#2c3034'),9)}else if(k===1)for(let q=0;q<3;q++){box(G,x+nz*q*.9,y,z-nx*q*.9,.06,.8,.06,C('#33373a'),rot);box(G,x+nz*q*.9+nx*.6,y,z-nx*q*.9+nz*.6,.06,.8,.06,C('#33373a'),rot);box(G,x+nz*q*.9+nx*.3,y+.78,z-nx*q*.9+nz*.3,.66,.06,.06,C('#33373a'),rot)}else if(k===2)box(G,x,y,z,.5,1.05,.5,C(['#bf5700','#23436b','#8d9296'][(x|0)%3&3]||'#bf5700'),rot)}acc=12}}const m=addG(G,mats.r);if(m)m.frustumCulled=false}

/* ---- street lights along the roads ---- */
const SLIGHTS=[];{const G=new Geo(),pl=C('#7d8285');for(const w of ways){if(w.cls!=='r'||w.w<8||w.w>=14||w.name==='Purple Heart Trail'||!w.name)continue;let acc=16,k=0;for(let i=0;i+1<w.p.length;i++){const a=w.p[i],c=w.p[i+1],L=Math.hypot(c[0]-a[0],c[1]-a[1])||1,nx=-(c[1]-a[1])/L,nz=(c[0]-a[0])/L;let t=acc;for(;t<L;t+=44){let s=k++%2?1:-1;const med=q=>[5,8,11].some(e=>onRoadAt(lerp(a[0],c[0],t/L)+nx*q*(w.w/2+e),lerp(a[1],c[1],t/L)+nz*q*(w.w/2+e),0));if(med(s)){s=-s;if(med(s))continue}/* never in a median */const x=lerp(a[0],c[0],t/L)+nx*(w.w/2+1)*s,z=lerp(a[1],c[1],t/L)+nz*(w.w/2+1)*s;if(!free(x,z)||onHwy(x,z)||onRoadAt(x,z,.45)||SLIGHTS.some(q=>Math.abs(q[0]-x)<16&&Math.abs(q[2]-z)<16)||inTrees.some(q=>Math.abs(q[0]-x)<1.2&&Math.abs(q[1]-z)<1.2))continue;const y=Y(x,z),rot=Math.atan2(nz,nx),hx=x-nx*s*2,hz=z-nz*s*2;cyl(G,x,y-.3,z,.13,.08,7.6,pl,6);box(G,x-nx*s,y+7.1,z-nz*s,2.2,.09,.09,pl,rot);box(G,hx,y+7,hz,.8,.14,.34,C('#d9dbd8'),rot);SLIGHTS.push([hx,y+6.95,hz,y])}acc=t-L}}for(const m of HWY.masts||[])SLIGHTS.push([m[0],m[1]+12.6,m[2],m[1]]);addG(G,mats.r)}
