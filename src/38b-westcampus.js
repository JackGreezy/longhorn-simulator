/* ---------- 38b: West Campus fronts (crowns, fins, balcony stacks, marquees, pool decks, spires) and off-campus street life ---------- */
{
const CORNER=[-244,255],nearCorner=(x,z)=>Math.hypot(x-CORNER[0],z-CORNER[1])<13;
const TRI_B=70000,TRI_S=38000;
const BG=new Map(),SG=new Map(),LG=new Map();
const gOf=(M0,x,z)=>{const k=Math.floor(x/250)+'|'+Math.floor(z/250);let g=M0.get(k);if(!g){g=new Geo();M0.set(k,g)}return g};
const tris=M0=>{let n=0;for(const g of M0.values())n+=g.p.length/9;return n};
const rnd0=(()=>{let s=4242;return()=>(s=(s*16807)%2147483647)/2147483647})();

/* road segments in a grid so every placement can prove it is off the roadway */
const SEG=new Map(),sk=(i,j)=>i+'|'+j;
for(const w of ways)if(w.cls==='r'&&!w.deck)for(let i=0;i+1<w.p.length;i++){const a=w.p[i],c=w.p[i+1],hw=w.w/2+2,x0=Math.floor((Math.min(a[0],c[0])-hw)/40),x1=Math.floor((Math.max(a[0],c[0])+hw)/40),z0=Math.floor((Math.min(a[1],c[1])-hw)/40),z1=Math.floor((Math.max(a[1],c[1])+hw)/40);
  for(let u=x0;u<=x1;u++)for(let v=z0;v<=z1;v++){const k=sk(u,v);(SEG.get(k)||SEG.set(k,[]).get(k)).push([a[0],a[1],c[0],c[1],w.w/2])}}
const roadClear=(x,z,m)=>{const L=SEG.get(sk(Math.floor(x/40),Math.floor(z/40)));if(!L)return true;for(const s of L)if(segDist(x,z,s)[0]<s[4]+m)return false;return true};
const freeR=(x,z,r)=>free(x,z)&&free(x+r,z)&&free(x-r,z)&&free(x,z+r)&&free(x,z-r);

const edgesOf=(poly,solid)=>poly.map((a,i)=>{const c=poly[(i+1)%poly.length],L=Math.hypot(c[0]-a[0],c[1]-a[1]);if(L<.5)return null;let nx=(c[1]-a[1])/L,nz=-(c[0]-a[0])/L;const mx=(a[0]+c[0])/2,mz=(a[1]+c[1])/2;if(solid&&insideP(solid,mx+nx*.6,mz+nz*.6)){nx=-nx;nz=-nz}return{a,c,L,nx,nz,ux:(c[0]-a[0])/L,uz:(c[1]-a[1])/L,mx,mz,rot:Math.atan2(c[1]-a[1],c[0]-a[0])}}).filter(Boolean);
const outside=e=>free(e.mx+e.nx*2.5,e.mz+e.nz*2.5)&&!nearCorner(e.mx,e.mz);
const P2=(e,d,u)=>[e.mx+e.nx*d+e.ux*u,e.mz+e.nz*d+e.uz*u];
const faceR=(E,needFree)=>{let best=null;for(const e of E){if(e.L<6||nearCorner(e.mx,e.mz))continue;if(needFree&&!outside(e))continue;const r=roadNear(e.mx+e.nx*5,e.mz+e.nz*5,60,true),sc=(r?r.d:70)-Math.min(e.L,26)*.6;if(!best||sc<best.sc)best={e,sc}}return best&&best.e};
const topOf=b=>{const t=(b.tiers||[]).at(-1);if(t&&t.s&&t.s.length){let best=null,ba=0;for(const s of t.s){const r=s[0];if(!r||r.length<3)continue;const a=Math.abs(areaOf(r));if(a>ba){ba=a;best=r}}if(best)return{p:best,y:t.y1}}
  const whole=b.tiles&&b.tiles.length===1&&b.tiles[0].ov&&Math.abs(areaOf(b.tiles[0].ov[0]))>Math.abs(areaOf(b.poly))*.92&&!(b.tiers&&b.tiers.length);return{p:b.poly,y:whole?b.tiles[0].e:b.roof}};

/* ---- pieces ---- */
const finsF=(G,E,col,pitch,y0,top)=>{for(const e of E){if(e.L<9||!outside(e))continue;const n=Math.max(1,Math.floor(e.L/pitch));for(let k=0;k<n;k++){const u=(k+.5)/n*e.L-e.L/2,x=e.mx+e.ux*u+e.nx*.3,z=e.mz+e.uz*u+e.nz*.3;if(nearCorner(x,z))continue;const y=Y(x+e.nx*1.5,z+e.nz*1.5)+y0;if(top-y>3)box(G,x,y,z,.3,top-y-.6,.6,col,e.rot)}}};
const balcF=(G,E,col,lv,mode,top)=>{const rail=C('#8fb0be');for(const e of E){if(e.L<9||!outside(e))continue;const g=Y(e.mx+e.nx*2,e.mz+e.nz*2),n=Math.min(lv,Math.floor((top-g-5)/3.15));if(n<1)continue;
  if(mode==='ring'){for(let v=0;v<n;v++){const y=g+4.4+v*3.15;box(G,e.mx+e.nx*.6,y,e.mz+e.nz*.6,e.L-.4,.22,1.2,col,e.rot);box(G,e.mx+e.nx*1.2,y+.22,e.mz+e.nz*1.2,e.L-.4,.8,.05,rail,e.rot)}continue}
  const nb=Math.floor(e.L/9);for(let k=0;k<nb;k+=2){const u=(k+.5)/nb*e.L-e.L/2,x=e.mx+e.ux*u,z=e.mz+e.uz*u;if(nearCorner(x,z))continue;for(let v=0;v<n;v++){const y=g+4.4+v*3.15;box(G,x+e.nx*.8,y,z+e.nz*.8,3.2,.2,1.6,col,e.rot);box(G,x+e.nx*1.6,y+.2,z+e.nz*1.6,3.2,.85,.05,rail,e.rot)}}}};
const podF=(G,E,h,col)=>{const lt=C(col).lerp(C('#ffffff'),.25);for(const e of E){if(e.L<6||!outside(e))continue;const g=Y(e.mx+e.nx*2,e.mz+e.nz*2);box(G,e.mx+e.nx*.2,g,e.mz+e.nz*.2,e.L,h,.25,C(col),e.rot);for(let k=1;k<=5;k++)box(G,e.mx+e.nx*.4,g+k*h/6-.06,e.mz+e.nz*.4,e.L,.12,.35,lt,e.rot)}};
const marqF=(G,e,col)=>{const w=Math.min(10,e.L-1.5),y=Y(...P2(e,3,0));let q=P2(e,2.1,0);box(G,q[0],y+4.4,q[1],w,.5,3.8,C(col),e.rot);q=P2(e,2.1,0);box(G,q[0],y+4.9,q[1],w+.4,.1,4.2,C('#e9e5da'),e.rot);for(const u of[-w/2+.5,w/2-.5]){const p=P2(e,3.8,u);cyl(G,p[0],y,p[1],.1,.1,4.4,C('#3a3d40'),6)}};
const mkSign=(e,y,text,bg,fg,W)=>{const w=Math.min(W,e.L-1.2),h=Math.max(1.1,w/5.33),x=e.mx+e.nx*.5,z=e.mz+e.nz*.5;if(nearCorner(x,z))return;const G=gOf(BG,e.mx,e.mz);box(G,e.mx+e.nx*.2,y-h/2-.25,e.mz+e.nz*.2,w+.5,h+.5,.3,C(bg).multiplyScalar(.8),e.rot);const m=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshLambertMaterial({map:signTex(text,bg,fg)}));m.position.set(x,y,z);m.lookAt(x+e.nx*5,y,z+e.nz*5);scene.add(m)};
const crownF=(G,ring,y,col,mech)=>{const E=edgesOf(ring,ring),c=C(col),lt=c.clone().lerp(C('#ffffff'),.3);let mx=0,mz=0;for(const p of ring){mx+=p[0];mz+=p[1]}mx/=ring.length;mz/=ring.length;
  for(const e of E)if(e.L>2)box(G,e.mx+e.nx*.35,y-.3,e.mz+e.nz*.35,e.L+.7,.55,.9,c,e.rot);
  if(ring.length<=12)for(const p of ring){const dx=mx-p[0],dz=mz-p[1],l=Math.hypot(dx,dz)||1;box(G,p[0]+dx/l*.7,y,p[1]+dz/l*.7,1.2,2.4,1.2,lt)}
  if(mech&&insideP(ring,mx,mz)){let ux=1,uz=0,m=0;for(const e of E)if(e.L>m){m=e.L;ux=e.ux;uz=e.uz}const rot=Math.atan2(uz,ux);if([[3.5,2.4],[-3.5,2.4],[3.5,-2.4],[-3.5,-2.4]].every(([a,d])=>insideP(ring,mx+ux*a-uz*d,mz+uz*a+ux*d))){box(G,mx,y,mz,7,2.7,4.6,C(mech),rot);for(let k=0;k<5;k++)box(G,mx,y+.5+k*.4,mz,7.1,.1,4.7,C(mech).lerp(C('#ffffff'),.35),rot)}}};
const poolF=(G,ring,y)=>{const E=edgesOf(ring,ring);let mx=0,mz=0;for(const p of ring){mx+=p[0];mz+=p[1]}mx/=ring.length;mz/=ring.length;let ux=1,uz=0,m=0;for(const e of E)if(e.L>m){m=e.L;ux=e.ux;uz=e.uz}const vx=-uz,vz=ux,rot=Math.atan2(uz,ux);
  for(const[du,dv]of[[0,0],[8,0],[-8,0],[0,6],[0,-6],[10,5],[-10,-5],[10,-5],[-10,5],[14,0],[-14,0]]){const cx=mx+ux*du+vx*dv,cz=mz+uz*du+vz*dv,A=(a,d)=>[cx+ux*a+vx*d,cz+uz*a+vz*d];if(![[6.2,4.4],[-6.2,4.4],[6.2,-4.4],[-6.2,-4.4]].every(([a,d])=>{const q=A(a,d);return insideP(ring,q[0],q[1])&&!nearCorner(q[0],q[1])}))continue;
    box(G,cx,y,cz,12,.1,8,C('#d3c6ad'),rot);box(G,cx,y+.1,cz,7,.1,3.4,C('#58b3d3'),rot);for(const d of[-1.85,1.85]){const q=A(0,d);box(G,q[0],y+.1,q[1],7.4,.2,.3,C('#f1eee6'),rot)}
    for(const d of[-3.1,3.1])for(const a of[-3.8,-1.6,.6,2.8]){const q=A(a,d);box(G,q[0],y+.1,q[1],1.8,.22,.6,C('#f4f2ec'),rot)}
    [[-4.6,-3.2,'#c95a3a'],[-.8,3.2,'#2f7f9a'],[4.4,-3.2,'#e0b43a']].forEach(([a,d,col])=>{const q=A(a,d);cyl(G,q[0],y+.1,q[1],.04,.04,2.3,C('#6a6e72'),5);cyl(G,q[0],y+2.1,q[1],1.5,.05,.55,C(col),8)});
    for(let k=-2;k<=2;k++){const q=A(k*2.2,4.5);box(G,q[0],y+.1,q[1],.05,.3,.05,C('#bdd0d8'),rot)}return}};
const pyr=(G,x,y,z,hw,h,rot,col)=>{const c=Math.cos(rot),s=Math.sin(rot),q=[[-hw,-hw],[hw,-hw],[hw,hw],[-hw,hw]].map(([a,d])=>[x+a*c-d*s,y,z+a*s+d*c]),ap=[x,y+h,z];for(let i=0;i<4;i++){const a=q[i],b=q[(i+1)%4],mx=(a[0]+b[0])/2-x,mz=(a[2]+b[2])/2-z,l=Math.hypot(mx,mz)||1;G.tri(a,ap,b,[mx/l*.8,.6,mz/l*.8],col)}};
const spireF=(G,b,E,o)=>{const e=faceR(E,true);if(!e)return;const sgn=((b.cx*7+b.cz)|0)%2?1:-1,p=P2(e,-2.8,sgn*(e.L/2-3));if(!insideP(b.poly,p[0],p[1])||nearCorner(p[0],p[1]))return;const y0=b.roof-1.5,s=o.hw;
  box(G,p[0],y0,p[1],s*2,o.h+1.5,s*2,C(o.col),e.rot);box(G,p[0],y0+o.h*.6,p[1],s*2.15,.35,s*2.15,C('#f1eadb'),e.rot);
  box(G,p[0],y0+o.h+1.5,p[1],s*1.7,1.8,s*1.7,C('#3a3632'),e.rot);for(const sd of[0,1,2,3]){const a=e.rot+sd*Math.PI/2,q=[p[0]+Math.cos(a)*s*.86,p[1]+Math.sin(a)*s*.86];box(G,q[0],y0+o.h+1.7,q[1],.3+Math.abs(Math.sin(a))*.0,1.4,.9,C('#d9cdb4'),a+Math.PI/2)}
  pyr(G,p[0],y0+o.h+3.3,p[1],s*1.05,o.sp,e.rot,C(o.roof));const yt=y0+o.h+3.3+o.sp;box(G,p[0],yt-.2,p[1],.18,1.9,.18,C('#e9e2c9'));box(G,p[0],yt+.9,p[1],.9,.18,.18,C('#e9e2c9'),e.rot)};
const roseTex=canvas(256,256,(g,w,h)=>{g.fillStyle='#d6cbb4';g.beginPath();g.arc(128,128,126,0,TAU);g.fill();const cols=['#b23a3a','#2f5aa6','#d9a62e','#2e8a62','#6b3d8f'];for(let i=0;i<12;i++){g.fillStyle=cols[i%5];g.beginPath();g.moveTo(128,128);g.arc(128,128,108,i/12*TAU+.04,(i+1)/12*TAU-.04);g.fill()}g.strokeStyle='#d6cbb4';g.lineWidth=7;for(let i=0;i<12;i++){g.beginPath();g.moveTo(128,128);g.lineTo(128+Math.cos(i/12*TAU)*110,128+Math.sin(i/12*TAU)*110);g.stroke()}g.fillStyle='#d6cbb4';g.beginPath();g.arc(128,128,22,0,TAU);g.fill();g.beginPath();g.arc(128,128,112,0,TAU);g.lineWidth=8;g.strokeStyle='#d6cbb4';g.stroke()});
const roseF=(G,b,E,r)=>{const e=faceR(E,true);if(!e)return;const g=Y(...P2(e,2,0)),y=g+(b.roof-g)*.62,q=P2(e,.14,0);const m=new T.Mesh(new T.CircleGeometry(r,28),new T.MeshLambertMaterial({map:roseTex}));m.position.set(q[0],y,q[1]);m.lookAt(q[0]+e.nx*5,y,q[1]+e.nz*5);scene.add(m);
  const d=P2(e,.2,0);box(G,d[0],g,d[1],2.6,4.2,.35,C('#cfc3a8'),e.rot);const d2=P2(e,.4,0);box(G,d2[0],g,d2[1],1.8,3.4,.2,C('#3a2c22'),e.rot);const d3=P2(e,.3,0);box(G,d3[0],g+3.4,d3[1],1.6,.9,.2,C('#3a2c22'),e.rot)};
const crenF=(G,E)=>{for(const e of E){if(e.L<4||!outside(e))continue;const n=Math.floor(e.L/1.7);for(let k=0;k<n;k++){const u=(k+.5)/n*e.L-e.L/2,x=e.mx+e.ux*u+e.nx*.25,z=e.mz+e.uz*u+e.nz*.25;if(nearCorner(x,z))continue;box(G,x,e.top,z,.85,1,.5,C('#d6c9ad'),e.rot)}}};
const porticoF=(G,e,col,H,n)=>{const W=Math.min(13,e.L-1),D=3.4,y=Y(...P2(e,D,0)),wh=C(col);for(let k=0;k<n;k++){const u=(k/(n-1)-.5)*(W-1),q=P2(e,D,u);cyl(G,q[0],y,q[1],.4,.34,H,wh,10);box(G,q[0],y-.1,q[1],1,.3,1,wh,e.rot)}const c=P2(e,D/2,0);box(G,c[0],y+H,c[1],W+.6,.9,D+.8,wh,e.rot);box(G,c[0],y+H+.9,c[1],W-1,.5,D,wh.clone().lerp(C('#c9b99c'),.2),e.rot);const st=P2(e,D+.7,0);box(G,st[0],y-.4,st[1],W+1,.5,1.6,C('#bdb3a2'),e.rot)};
function morganPorch(G,e){
 const width=Math.min(10,e.L-.8),depth=2.7,white=C('#f2eddf'),siding=C('#e0cc9c');
 const y=Y(...P2(e,depth,0))+.62,center=P2(e,depth/2,0);
 for(const floor of[0,3.25]){
  const deck=y+floor;
  box(G,center[0],deck-.17,center[1],width,.17,depth,C('#9d998f'),e.rot);
  for(const u of[-.43,-.145,.145,.43].map(f=>f*width)){
   const [x,z]=P2(e,depth-.17,u);
   cyl(G,x,deck,z,.15,.13,3.28,white,10);
   box(G,x,deck+3.13,z,.38,.17,.38,white,e.rot);
  }
  if(floor){const [x,z]=P2(e,depth-.21,0);
   box(G,x,deck+.87,z,width-.55,.075,.1,white,e.rot);
   for(let u=-width/2+.42;u<width/2-.25;u+=.36){
    const [px,pz]=P2(e,depth-.21,u);
    box(G,px,deck,pz,.052,.88,.065,white,e.rot);
   }}
 }
 box(G,center[0],y+6.5,center[1],width+.25,.24,depth+.16,white,e.rot);
 const point=(u,h)=>{const [x,z]=P2(e,depth+.12,u);return [x,h,z]};
 const a=point(-width/2,y+6.74),b=point(width/2,y+6.74),c=point(0,y+8.2);
 const normal=[e.nx,0,e.nz];
 G.tri(a,b,c,normal,siding);G.tri(c,b,a,normal.map(v=>-v),siding);
 const rear=p=>[p[0]-e.nx*(depth+.12),p[1],p[2]-e.nz*(depth+.12)];
 for(const [low,high] of [[a,c],[c,b]]){
  const back=rear(low),backHigh=rear(high),shingle=C('#5a5753');
  const u=new T.Vector3().fromArray(high).sub(new T.Vector3().fromArray(low));
  const v=new T.Vector3().fromArray(back).sub(new T.Vector3().fromArray(low));
  const n=u.cross(v).normalize();
  if(n.y>0)G.quad(low,high,backHigh,back,n.toArray(),shingle);
  else G.quad(back,backHigh,high,low,n.negate().toArray(),shingle);
 }
 for(let k=0;k<3;k++){
  const [x,z]=P2(e,depth+.3+(2-k)*.23,0);
  box(G,x,y-.62,z,2.7,(k+1)*.18,.31,white,e.rot);
 }
}

/* ---- the buildings: what each one is known for ---- */
const DK='#2c3034';
const SPEC=[
 [/^The Castilian$/,{fins:['#cfd0cc',4.2,5],crown:['#c9572f'],mech:'#8d9296',marq:'#c9572f',sign:['THE CASTILIAN','#3f4a52','#f2ede0',14,'m']}],
 [/^Dobie Twenty21$/,{fins:[DK,3.6,6],crown:['#3a3e42'],mech:'#6b7378',marq:'#4a4f54',sign:['DOBIE TWENTY21','#23272b','#eee8d8',16,'c']}],
 [/^Moontower$/,{fins:['#f2f2ef',3.4,6],crown:['#e8e8e6'],mech:'#6b7378',pool:1,sign:['MOONTOWER','#2a3a4a','#ffffff',14,'c']}],
 [/^Skyloft Austin$/,{bal:['#f4f4f2',14,'stack'],crown:['#2f3d4a'],mech:'#6b7378',pool:1,sign:['SKYLOFT','#22313d','#ffffff',12,'c']}],
 [/^The Standard$/,{pod:[14,'#222426'],crown:['#111315'],pool:1,sign:['THE STANDARD','#111315','#ffffff',16,'c']}],
 [/^The Callaway House Austin$/,{crown:['#e0d4bc'],bal:['#d7d2c6',8,'stack'],marq:'#6a3a2a',sign:['THE CALLAWAY HOUSE','#4a2f27','#f2e8d4',14,'m']}],
 [/^Union on 24th$/,{fins:['#e8f0ef',4,8],crown:['#2f4650'],mech:'#5b6d75',pool:1,marq:'#2f7378',sign:['UNION ON 24TH','#2f7378','#ffffff',18,'c']}],
 [/^Rambler$/,{crown:['#7e3f30'],mech:'#6b7378',pool:1,marq:'#4a2f27',sign:['RAMBLER','#4a2f27','#f2e8d4',12,'m']}],
 [/^Inspire on 22nd$/,{bal:['#e6e6e2',12,'stack'],crown:['#d9d9d6'],mech:'#6b7378',pool:1,sign:['INSPIRE','#33414c','#ffffff',12,'c']}],
 [/^The Mark Austin$/,{bal:['#d7d2c6',10,'stack'],crown:['#cfc7b6'],marq:'#2f3a42',sign:['THE MARK','#2f3a42','#ffffff',11,'m']}],
 [/^Ion Austin$/,{fins:['#8a6a3f',6,5],crown:['#8a6a3f'],marq:'#8a6a3f',sign:['ION','#2f3a42','#ffffff',8,'m']}],
 [/^The Nine at (West Campus|Rio)$/,{fins:['#d1c5b5',4.4,5],crown:['#bba98f'],marq:'#35393c',sign:['THE NINE','#35393c','#f2ede0',11,'m']}],
 [/^GrandMarc Austin$/,{pod:[12,'#b98a66'],crown:['#c9a77a'],mech:'#9b8a70',bal:['#e6dcc6',9,'stack'],pool:1,sign:['GRANDMARC','#6a4a34','#f2e8d4',15,'c']}],
 [/^Villas on (Rio|Nueces)$/,{bal:['#e2dccd',8,'stack'],crown:['#cfc7b6'],marq:'#2f5a63',sign:['VILLAS','#2f5a63','#ffffff',10,'m']}],
 [/^Villas on 24th$/,{bal:['#e2dccd',16,'stack'],crown:['#cfc7b6'],mech:'#6b7378',pool:1,marq:'#2f5a63',sign:['VILLAS ON 24TH','#2f5a63','#ffffff',13,'m']}],
 [/^Rise at West Campus$/,{fins:['#ece8df',3.8,5],crown:['#3d4a54'],mech:'#6b7378',marq:'#3d4a54',sign:['RISE','#3d4a54','#ffffff',8,'m']}],
 [/^Yugo Austin (Waterloo|Rio|Nueces)$/,{fins:['#d9b83a',5.5,5],crown:['#3a3a3c'],mech:'#6b7378',marq:'#3a3a3c',sign:['YUGO','#3a3a3c','#f2d24a',8,'m']}],
 [/^Cambridge Tower$/,{bal:['#cfc9bb',26,'ring'],crown:['#bdb7a8'],mech:'#7a7f82'}],
 [/^University Co-op$/,{crown:['#bf5700'],marq:'#bf5700',sign:['UNIVERSITY CO-OP','#bf5700','#ffffff',17,'c']}],
 [/^The Quarters at Hardin House$/,{bal:['#d7d2c6',8,'stack'],crown:['#cfc7b6'],marq:'#5a3d2a',sign:['HARDIN HOUSE','#5a3d2a','#f2e8d4',12,'m']}],
 [/^Goodall Wooten House$/,{crown:['#f4f0e6'],portico:['#f7f4ec',6.4,4]}],
 [/^Chabad House$/,{morgan:true}],
 [/^Scottish Rite Dormitory$/,{cren:1,portico:['#e8dfc9',7,4]}],
 [/^University Christian Church$/,{church:{hw:2.2,h:9,col:'#d8cdb6',sp:15,roof:'#8d9498'},rose:2.2}],
 [/^University United Methodist Church$/,{church:{hw:2.6,h:7,col:'#c9a47f',sp:6,roof:'#5a4a40'},rose:2.4}],
 [/^Saint Austin Catholic Church$/,{church:{hw:2.4,h:8,col:'#cfc0a4',sp:10,roof:'#6a6a64'},rose:2.2}]
];
const WC_SKIP=/^(Rambler|GrandMarc Austin|Union on 24th|Villas on 24th|Yugo Austin (Waterloo|Rio|Nueces)|The Mark Austin|The Nine at West Campus)$/;
for(const[re,sp]of SPEC)for(const b of blds){if(!re.test(b.name)||WC_SKIP.test(b.name)||(!sp.portico&&window.__WC_SKIP?.has(b.name))||tris(BG)>TRI_B)continue;
  const G=gOf(BG,b.cx,b.cz),E=edgesOf(b.poly,b.poly),tp=topOf(b),R=tp.p===b.poly?E:edgesOf(tp.p,tp.p);for(const e of E)e.top=b.roof;
  if(sp.fins)finsF(G,E,C(sp.fins[0]),sp.fins[1],sp.fins[2],b.roof);
  if(sp.bal)balcF(G,E,C(sp.bal[0]),sp.bal[1],sp.bal[2],b.roof);
  if(sp.pod)podF(G,E,sp.pod[0],sp.pod[1]);
  if(sp.crown)crownF(G,tp.p,tp.y,sp.crown[0],sp.mech);
  if(sp.pool)poolF(G,tp.p,tp.y+.05);
  const me=sp.marq||sp.sign&&sp.sign[4]==='m'?faceR(E,true):null;if(me&&sp.marq)marqF(G,me,sp.marq);
  if(sp.sign){const[t,bg,fg,W,wh]=sp.sign;if(wh==='c'){const e=faceR(R,false);if(e)mkSign(e,tp.y-2.4,t,bg,fg,W)}else if(me)mkSign(me,Y(...P2(me,3,0))+6.4,t,bg,fg,W)}
  if(sp.church)spireF(G,b,E,sp.church);
  if(sp.rose)roseF(G,b,E,sp.rose);
  if(sp.cren)crenF(G,E);
  if(sp.morgan){const e=faceR(E.filter(face=>face.nx<-.9),true);if(e)morganPorch(G,e)}
  if(sp.portico){const e=faceR(E,true);if(e)porticoF(G,e,sp.portico[0],sp.portico[1],sp.portico[2])}}
for(const g of BG.values()){const m=addG(g,mats.r)}

/* ---------------- street life ---------------- */
const NAMES=/^(Guadalupe Street|West 24th Street|West 25th Street|West 26th Street|Rio Grande Street|Nueces Street)$/;
const inReg=(x,z)=>x>-760&&x<-120&&z>-690&&z<490;
const used=[],lamps=window.__lamps||[],okSpot=(x,z,r,gap)=>{if(!inReg(x,z)||nearCorner(x,z)||!freeR(x,z,r)||!roadClear(x,z,.8))return false;for(const q of used)if(Math.abs(q[0]-x)<gap&&Math.abs(q[1]-z)<gap&&Math.hypot(q[0]-x,q[1]-z)<gap)return false;for(const p of lamps)if(Math.hypot(p[0]-x,p[1]-z)<1.8)return false;for(const t of inTrees)if(Math.abs(t[0]-x)<2.4&&Math.abs(t[1]-z)<2.4)return false;for(const s of stops)if(Math.hypot(s[1]-x,s[2]-z)<4.5)return false;for(const w of ways)if(w.cls==='x'&&w.p.some((a,i)=>i+1<w.p.length&&segDist(x,z,[a[0],a[1],w.p[i+1][0],w.p[i+1][1]])[0]<3.5))return false;return true};
/* street trees in stone planters, alternate sides, off the roadway */
{const G=gOf(SG,0,0),GS=[C('#4f7f3f'),C('#5a8a45'),C('#476f38')];let nT=0,side=1;
 for(const w of ways){if(w.cls!=='r'||w.br||!NAMES.test(w.name))continue;for(let i=0;i+1<w.p.length;i++){const a=w.p[i],c=w.p[i+1],L=Math.hypot(c[0]-a[0],c[1]-a[1]);if(L<12)continue;const tx=(c[0]-a[0])/L,tz=(c[1]-a[1])/L,nx=-tz,nz=tx;
  for(let t=7;t<L-5&&nT<260;t+=15){side=-side;const d=w.w/2+1.9;const x=a[0]+tx*t+nx*d*side,z=a[1]+tz*t+nz*d*side;
   // Leave the documented entrance bays clear of generated planters.
   if(Math.hypot(x+242,z-73)<4.6||Math.hypot(x+212,z+270)<4.6||!okSpot(x,z,.9,13))continue;
   used.push([x,z]);nT++;const y=Y(x,z),g=GS[nT%3];box(G,x,y,z,1.5,.5,1.5,C('#9c9487'));box(G,x,y+.45,z,1.2,.05,1.2,C('#4a3a2c'));cyl(G,x,y+.5,z,.11,.08,2.5,C('#5a4632'),5);{const g2=g.clone().lerp(C('#7aa85a'),.2),s=.9+((nT*37)%10)/28;cyl(G,x,y+2.25,z,.35*s,1.2*s,.55,g,10);cyl(G,x,y+2.8,z,1.2*s,1.5*s,.6,g,10);cyl(G,x,y+3.4,z,1.5*s,1.35*s,.65,g2,10);cyl(G,x,y+4.05,z,1.35*s,.85*s,.6,g2,10);cyl(G,x,y+4.65,z,.85*s,.1,.4,g2,10)}}}}}
/* storefront edges: cafe tables, sandwich boards, string lights */
{const G=gOf(SG,-300,0),LB=gOf(LG,-300,0),chair=C('#33383c'),tops=['#e9e2d0','#cfa04a','#9ec4cf','#d77a5a'].map(C);let nTab=0,nBd=0,edgesDone=0;
 for(const b of blds){if(b.code||b.garage||b.house||tris(SG)>TRI_S)continue;if(b.cx<-720||b.cx>-130||b.cz<-690||b.cz>490)continue;const H=b.roof-b.base,A=Math.abs(areaOf(b.poly));if(H>20||A<120||A>1800)continue;
  for(const e of edgesOf(b.poly,b.poly)){if(e.L<7||!outside(e))continue;const r=roadNear(e.mx+e.nx*5,e.mz+e.nz*5,22,true);if(!r||!NAMES.test(r.w.name)||r.d>r.w.w/2+10)continue;if(edgesDone>=48)break;
   const gy=Y(e.mx+e.nx*1.5,e.mz+e.nz*1.5),n=Math.min(2,Math.floor(e.L/6));let any=false;
   for(let k=0;k<n;k++){const u=(k+.5)/n*e.L-e.L/2,p=P2(e,1.9,u);if(!okSpot(p[0],p[1],1.2,3))continue;used.push(p);any=true;nTab++;const y=Y(p[0],p[1]);cyl(G,p[0],y,p[1],.05,.05,.72,C('#55595d'),5);cyl(G,p[0],y+.72,p[1],.46,.46,.05,tops[(nTab)%4],8);
    for(const s of[-1,1]){const q=[p[0]+e.ux*s*.85,p[1]+e.uz*s*.85];box(G,q[0],y+.42,q[1],.4,.05,.4,chair,e.rot);box(G,q[0]+e.nx*.2*s*0,y+.45,q[1],.4,.4,.05,chair,e.rot)}
    if(nTab%3===0){cyl(G,p[0],y,p[1]+0,.04,.04,2.4,C('#6a6e72'),5);cyl(G,p[0],y+2.1,p[1],1.5,.05,.55,tops[(nTab+1)%4].clone().multiplyScalar(.85),8)}}
   if(any){edgesDone++;const wire=C('#2f3133'),bulb=C('#ffd98a'),n2=Math.floor(e.L/1.1),Lw=e.L-1.2;
    for(let k=0;k<n2;k++){const u=(k+.5)/n2*Lw-Lw/2,s=((k+.5)/n2*Lw)%4/4,y=gy+3.6-.35*Math.sin(Math.PI*s),p=P2(e,1.0,u);if(!nearCorner(p[0],p[1]))box(LB,p[0],y-.15,p[1],.14,.14,.14,bulb)}
    for(let k=0;k*4<Lw;k++){const u0=-Lw/2+k*4,p=P2(e,.9,u0);if(!nearCorner(p[0],p[1]))box(G,p[0],gy,p[1],.07,3.7,.07,wire)}
    if(nBd<34){const u=(rnd0()-.5)*(e.L-4),p=P2(e,2.3,u);if(okSpot(p[0],p[1],.7,3)){used.push(p);nBd++;const y=Y(p[0],p[1]),ax=e.ux*.38,az=e.uz*.38,dx=e.nx*.28,dz=e.nz*.28,B=C('#2f4a3e'),W=C('#f4f0e4');
     const a=[p[0]-ax+dx,y,p[1]-az+dz],b2=[p[0]+ax+dx,y,p[1]+az+dz],a2=[p[0]-ax+dx*0,y,p[1]-az],b3=[p[0]+ax+dx*0,y,p[1]+az];
     // two leaning panels meeting at the top
     const ta=[p[0]-ax,y+.95,p[1]-az],tb=[p[0]+ax,y+.95,p[1]+az],ba=[p[0]-ax+e.nx*.55,y,p[1]-az+e.nz*.55],bb=[p[0]+ax+e.nx*.55,y,p[1]+az+e.nz*.55],fa=[p[0]-ax-e.nx*.55,y,p[1]-az-e.nz*.55],fb=[p[0]+ax-e.nx*.55,y,p[1]+az-e.nz*.55];
     G.quad(ba,ta,tb,bb,[e.nx,.5,e.nz],B);G.quad(fb,tb,ta,fa,[-e.nx,.5,-e.nz],B);box(G,p[0]+e.nx*.2,y+.35,p[1]+e.nz*.2,.5,.05,.05,W,e.rot);box(G,p[0]+e.nx*.18,y+.55,p[1]+e.nz*.18,.35,.04,.04,W,e.rot)}}}}}}
for(const g of SG.values())addG(g,mats.r,false);
for(const g of LG.values())addG(g,new T.MeshBasicMaterial({vertexColors:true}),false);

/* ---------------- murals of my own design on blank side walls ---------------- */
const MUR=[
 (g,w,h)=>{const s=g.createLinearGradient(0,0,0,h);s.addColorStop(0,'#3b2f6b');s.addColorStop(.55,'#d9684a');s.addColorStop(1,'#f4b860');g.fillStyle=s;g.fillRect(0,0,w,h);g.fillStyle='#f6d98a';g.beginPath();g.arc(w*.7,h*.52,h*.12,0,TAU);g.fill();g.fillStyle='#2a2140';g.fillRect(0,h*.78,w,h*.22);g.fillRect(0,h*.7,w,h*.05);for(let x=40;x<w;x+=110)g.fillRect(x,h*.7,8,h*.1);for(let i=0;i<70;i++){const x=(i*173)%w,y=(i*61)%(h*.5)+h*.05;g.beginPath();g.moveTo(x,y);g.quadraticCurveTo(x+9,y-9,x+18,y);g.quadraticCurveTo(x+9,y-3,x,y);g.fill()}},
 (g,w,h)=>{const s=g.createLinearGradient(0,0,0,h);s.addColorStop(0,'#9fd0e8');s.addColorStop(1,'#e8f3ea');g.fillStyle=s;g.fillRect(0,0,w,h);g.fillStyle='#6fa650';g.fillRect(0,h*.55,w,h*.45);for(let i=0;i<260;i++){const x=(i*97)%w,y=h*.55+((i*53)%(h*.45));g.fillStyle=['#3b5bb5','#5a7be0','#7a58b8','#e8d34a'][i%4];g.beginPath();g.arc(x,y,5+(y-h*.55)/h*14,0,TAU);g.fill()}},
 (g,w,h)=>{g.fillStyle='#16203f';g.fillRect(0,0,w,h);for(let i=0;i<90;i++){g.fillStyle='#f6e6a0';g.fillRect((i*131)%w,(i*47)%h,3,3)}g.fillStyle='#c9702f';g.beginPath();g.ellipse(w*.4,h*.62,h*.2,h*.26,0,0,TAU);g.fill();g.beginPath();g.ellipse(w*.4,h*.35,h*.14,h*.17,0,0,TAU);g.fill();g.fillStyle='#16203f';g.beginPath();g.arc(w*.4,h*.62,h*.07,0,TAU);g.fill();g.fillStyle='#8a4a1f';g.fillRect(w*.4+h*.1,h*.12,h*.55,h*.07);g.strokeStyle='#f0a04a';g.lineWidth=5;for(let i=1;i<5;i++){g.beginPath();g.arc(w*.4,h*.62,h*(.3+i*.1),-.9,.9);g.stroke()}},
 (g,w,h)=>{g.fillStyle='#f6dca8';g.fillRect(0,0,w,h);g.fillStyle='#e9a86a';g.fillRect(0,h*.7,w,h*.3);g.fillStyle='#4f9a5a';for(const x of[w*.12,w*.85]){g.fillRect(x-14,h*.25,28,h*.6);g.fillRect(x-50,h*.4,40,18);g.fillRect(x-50,h*.4-50,18,60);g.fillRect(x+22,h*.5,40,18);g.fillRect(x+44,h*.5-56,18,66)}g.fillStyle='#8a7260';g.beginPath();g.ellipse(w*.5,h*.72,130,64,0,Math.PI,TAU);g.fill();g.fillStyle='#6f5a49';for(let i=0;i<6;i++){g.beginPath();g.ellipse(w*.5-100+i*40,h*.62,20,24,0,Math.PI,TAU);g.fill()}g.beginPath();g.ellipse(w*.5+150,h*.72,40,28,0,0,TAU);g.fill();g.fillStyle='#fff';g.beginPath();g.arc(w*.5+160,h*.7,5,0,TAU);g.fill()},
 (g,w,h)=>{const s=g.createLinearGradient(0,0,0,h);s.addColorStop(0,'#f8d98a');s.addColorStop(1,'#f4a7a0');g.fillStyle=s;g.fillRect(0,0,w,h);g.fillStyle='#fff3cf';g.beginPath();g.arc(w*.25,h*.35,h*.15,0,TAU);g.fill();for(let r=0;r<4;r++){g.fillStyle=['#2f8f93','#37a3a0','#2a7a86','#1f6577'][r];g.beginPath();g.moveTo(0,h);for(let x=0;x<=w;x+=16)g.lineTo(x,h*(.62+r*.11)+Math.sin(x/38+r)*10);g.lineTo(w,h);g.fill()}g.fillStyle='#c9482f';g.beginPath();g.moveTo(w*.55,h*.66);g.lineTo(w*.8,h*.66);g.lineTo(w*.78,h*.7);g.lineTo(w*.57,h*.7);g.fill()},
 (g,w,h)=>{g.fillStyle='#2f4a5f';g.fillRect(0,0,w,h);g.fillStyle='#f0c24a';for(let i=0;i<14;i++){g.fillRect((i*89)%w,(i*37)%(h*.3),4,4)}g.fillStyle='#8a5a3a';g.fillRect(w*.1,h*.62,w*.8,h*.38);for(let i=0;i<8;i++){g.fillStyle=['#c9482f','#e0b43a','#3b7a5a','#5a7be0'][i%4];g.fillRect(w*.12+i*w*.095,h*.5+(i%3)*8,w*.08,h*.12-(i%3)*8)}g.fillStyle='#d9b87a';g.beginPath();g.ellipse(w*.5,h*.38,h*.17,h*.2,0,0,TAU);g.fill();g.fillStyle='#fff';for(const s of[-1,1]){g.beginPath();g.arc(w*.5+s*h*.07,h*.34,h*.06,0,TAU);g.fill()}g.fillStyle='#2f4a5f';for(const s of[-1,1]){g.beginPath();g.arc(w*.5+s*h*.07,h*.34,h*.025,0,TAU);g.fill()}g.fillStyle='#e0a040';g.beginPath();g.moveTo(w*.5-6,h*.4);g.lineTo(w*.5+6,h*.4);g.lineTo(w*.5,h*.47);g.fill()}
];
{const cand=[];for(const b of blds){if(b.code||b.garage||b.house||window.__WC_SKIP.has(b.name)||SPEC.some(([re])=>re.test(b.name)))continue;const H=b.roof-b.base;if(H<6||H>28)continue;
  for(const e of edgesOf(b.poly,b.poly)){if(e.L<14||!outside(e))continue;const p=P2(e,3,0);if(!inReg(p[0],p[1])||!roadClear(p[0],p[1],1)||!free(p[0],p[1]))continue;const r=roadNear(e.mx+e.nx*5,e.mz+e.nz*5,40,true);if(!r||!NAMES.test(r.w.name))continue;cand.push({b,e,d:r.d,s:r.d+(e.L>20?-4:0)+rnd0()*14})}}
 cand.sort((p,q)=>p.s-q.s);const picked=[];for(const c of cand){if(picked.length>=6)break;if(picked.some(q=>Math.hypot(q.e.mx-c.e.mx,q.e.mz-c.e.mz)<70))continue;picked.push(c)}
 picked.forEach((c,i)=>{const e=c.e,w=Math.min(11,e.L-3),h=w*.44,y=Y(...P2(e,1.5,0))+1.2,x=e.mx+e.nx*.07,z=e.mz+e.nz*.07;const m=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshLambertMaterial({map:canvas(1024,Math.round(1024*.44),MUR[i%MUR.length])}));m.position.set(x,y+h/2,z);m.lookAt(x+e.nx*5,y+h/2,z+e.nz*5);scene.add(m)})}
}
