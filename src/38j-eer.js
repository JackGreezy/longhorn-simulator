/* ---------- 38j: Engineering Education and Research Center (EER). Detail attached to the mapped footprint and its lidar tiers.
   Two E-W towers (tier 1 rings) joined by a glass atrium between them; the west end of the atrium opens into a court on the Speedway side,
   the east end onto a creek-level court, the north block meets the ECJ podium (about 31.3 m) and the south face steps down toward the lawn.
   Everything is placed from sampled ground height Y, never a fixed number. See data-prep/doors.md for sources and doubts. ---------- */
{try{
const eb=blds.find(b=>b.code==='EER');
if(eb&&eb.tiers.length>=2&&eb.poly.some(p=>Math.hypot(p[0]-366.7,p[1]+297.1)<3)){
const G=new Geo(),hyp=Math.hypot,
 LIM=C('#e4dac2'),LIM2=C('#d3c8ad'),STL=C('#39444b'),GL1=C('#86a6b5'),GL2=C('#7396a8'),GLD=C('#3c5563'),DR=C('#26343c'),P1=C('#d0c8b6'),P2=C('#c1b8a4'),GRN=C('#4d7a3a'),SOIL=C('#5a4632'),CAN=C('#cfc8b9'),CAD=C('#2f3a40'),SCR=C('#8a9399'),WOOD=C('#8a6a45');
const pip=(x,z,p)=>{let c=false;for(let i=0,j=p.length-1;i<p.length;j=i++){const a=p[i],b=p[j];if((a[1]>z)!==(b[1]>z)&&x<(b[0]-a[0])*(z-a[1])/(b[1]-a[1])+a[0])c=!c}return c};
/* wall frame for edge A->B: outward normal (uz,-ux) as in NOTES, flipped if it points into the ring */
const wf=(A,B,ring=eb.poly)=>{const L=hyp(B[0]-A[0],B[1]-A[1]),ux=(B[0]-A[0])/L,uz=(B[1]-A[1])/L;let nx=uz,nz=-ux;const mx=(A[0]+B[0])/2,mz=(A[1]+B[1])/2;if(pip(mx+nx*.8,mz+nz*.8,ring)){nx=-nx;nz=-nz}return{L,ux,uz,nx,nz,rot:Math.atan2(uz,ux),at:(t,o=0)=>[A[0]+ux*t+nx*o,A[1]+uz*t+nz*o]}};
/* ground range along a wall strip */
const gR=(w,t0,t1,o=.6)=>{let lo=1e9,hi=-1e9;for(let k=0;k<=6;k++){const p=w.at(t0+(t1-t0)*k/6,o),y=Y(p[0],p[1]);lo=Math.min(lo,y);hi=Math.max(hi,y)}return[lo,hi]};
const panel=(w,t0,t1,y0,y1,o,c)=>{const a=w.at(t0,o),b=w.at(t1,o);G.quad([a[0],y0,a[1]],[a[0],y1,a[1]],[b[0],y1,b[1]],[b[0],y0,b[1]],[w.nx,0,w.nz],c)};
const wb=(w,t0,t1,y0,y1,d,o,c)=>{const a=w.at(t0,o),b=w.at(t1,o);box(G,(a[0]+b[0])/2,y0,(a[1]+b[1])/2,t1-t0,y1-y0,d,c,w.rot)};
const col=(x,z,s,y0,y1,rot,c)=>box(G,x,y0,z,s,y1-y0,s,c,rot);
/* curtain wall: steel mullions, transoms every storey, darker spandrels */
const glass=(w,t0,t1,y0,y1,sp,tr)=>{panel(w,t0,t1,y0,y1,.12,GL1);for(let y=y0+tr*.62;y<y1-.5;y+=tr)panel(w,t0,t1,y,Math.min(y1,y+tr*.28),.13,GLD);
 const n=Math.max(1,Math.round((t1-t0)/sp));for(let k=0;k<=n;k++){const t=t0+(t1-t0)*k/n;wb(w,t-.08,t+.08,y0,y1,.18,.2,STL)}
 for(let y=y0+tr*.62;y<y1;y+=tr)wb(w,t0,t1,y-.07,y+.07,.2,.2,STL);wb(w,t0-.2,t1+.2,y1-.4,y1+.2,.35,.1,CAD)};
/* entrance bank: sill from the highest ground under it, plinth down to the lowest, glass leaves, header, canopy on two posts */
const door=(w,t,wd,cd=2.8)=>{const t0=t-wd/2,t1=t+wd/2,[lo,hi]=gR(w,t0,t1,.7),s=hi+.06,dh=2.7,cy=s+3.5;
 wb(w,t0-.3,t1+.3,lo-.3,s,.7,.3,LIM);wb(w,t0,t1,s,s+dh,.22,.16,DR);const n=Math.max(1,Math.round(wd/1.5));
 for(let k=0;k<n;k++)panel(w,t0+wd*(k+.1)/n,t0+wd*(k+.9)/n,s+.05,s+dh-.05,.3,k%2?GL2:GL1);
 for(let k=0;k<=n;k++){const u=t0+wd*k/n;wb(w,u-.05,u+.05,s,s+dh,.14,.28,STL)}
 wb(w,t0-.2,t1+.2,s+dh,s+dh+.6,.3,.2,LIM);
 wb(w,t0-1.2,t1+1.2,cy,cy+.3,cd,cd/2-.1,CAN);wb(w,t0-1.2,t1+1.2,cy-.12,cy+.34,.1,cd-.05,CAD);
 for(const u of[t0-1,t1+1]){const p=w.at(u,cd-.4),y=Y(p[0],p[1]);col(p[0],p[1],.16,y-.3,cy,w.rot,STL)}
 return s};
/* paving draped on the 2 m terrain grid (same triangle split as the ground), so it never floats or sinks */
const pave=(x0,x1,z0,z1,ok)=>{for(let gx=Math.floor(x0/2)*2;gx<x1;gx+=2)for(let gz=Math.floor(z0/2)*2;gz<z1;gz+=2){const cx=gx+1,cz=gz+1;if(!ok(cx,cz)||!free(cx,cz))continue;
 const c=((gx+gz)/2&1)?P1:P2,v=(x,z)=>[x,Y(x,z)+.07,z];G.tri(v(gx,gz),v(gx,gz+2),v(gx+2,gz),UP,c);G.tri(v(gx+2,gz+2),v(gx+2,gz),v(gx,gz+2),UP,c)}};
/* seat wall / planter run: every 3 m piece goes from below its lowest ground to .5 above its highest */
const seat=(w,t0,t1,o,h=.5,d=.55,c=LIM)=>{const n=Math.max(1,Math.round((t1-t0)/3));for(let k=0;k<n;k++){const a=t0+(t1-t0)*k/n,b=t0+(t1-t0)*(k+1)/n,[lo,hi]=gR(w,a,b,o);wb(w,a,b+.04,lo-.3,hi+h,d,o,c);wb(w,a,b+.04,hi+h,hi+h+.07,d+.1,o,LIM2)}};
const bush=(x,z,r=.55)=>{const y=Y(x,z);cyl(G,x,y-.1,z,r,r*.55,r*1.5,GRN,6)};
const planter=(w,t,o,L=3.6)=>{seat(w,t-L/2,t+L/2,o,.45,1.1,LIM);const[,hi]=gR(w,t-L/2,t+L/2,o);for(let k=0;k<3;k++){const p=w.at(t-L/2+L*(k+.5)/3,o);G.quad([p[0]-.4,hi+.45,p[1]-.4],[p[0]-.4,hi+.45,p[1]+.4],[p[0]+.4,hi+.45,p[1]+.4],[p[0]+.4,hi+.45,p[1]-.4],UP,SOIL);bush(p[0],p[1],.5)}};
const sign=(txt,bg,fg,x,y,z,nx,nz,w,h)=>{const m=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshLambertMaterial({map:signTex(txt,bg,fg),side:T.DoubleSide}));m.position.set(x,y,z);m.rotation.y=Math.atan2(nx,nz);scene.add(m)};
const T0=eb.tiers[0],T1=eb.tiers[1],R0=T0.s[0][0];

/* 1. facades: limestone fins and floor lines on every exterior edge of the nine-storey mass, glass slots in the four tower ends */
const GLW=[[[421.6,-247.8],[419.6,-225.9]],[[359.4,-231.5],[361.2,-252.1]]],nearGl=(x,z)=>GLW.some(g=>segDist(x,z,[g[0][0],g[0][1],g[1][0],g[1][1]])[0]<1.8),
 ENDS=[[431.7,-257.7],[428.5,-213.7],[351.7,-265.5],[347.9,-221.2]];
for(let i=0;i<R0.length;i++){const a=R0[i],c=R0[(i+1)%R0.length],L=hyp(c[0]-a[0],c[1]-a[1]);if(L<6)continue;const mx=(a[0]+c[0])/2,mz=(a[1]+c[1])/2;if(nearGl(mx,mz))continue;
 const w=wf(a,c,R0),end=ENDS.some(e=>hyp(e[0]-mx,e[1]-mz)<2.6),y0=T0.y0,y1=T0.y1;
 for(let y=y0+4.4;y<y1-.5;y+=4.4)wb(w,.2,L-.2,y,y+.3,.22,.1,LIM2);
 const n=Math.floor(L/3.4);for(let k=0;k<n;k++){const t=(k+.5)*L/n;if(end&&Math.abs(t-L/2)<1.7)continue;wb(w,t-.17,t+.17,y0,y1,.42,.2,LIM)}
 if(end){const[lo,hi]=gR(w,L/2-1.1,L/2+1.1,.4),yb=hi+.2;panel(w,L/2-1.1,L/2+1.1,yb,y1,.1,GL2);for(let y=yb+4.4;y<y1;y+=4.4)wb(w,L/2-1.2,L/2+1.2,y-.07,y+.07,.2,.14,STL);for(const u of[L/2-1.15,L/2,L/2+1.15])wb(w,u-.07,u+.07,yb,y1,.2,.14,STL);wb(w,L/2-1.3,L/2+1.3,lo-.3,yb,.6,.25,LIM)}}

/* 2. atrium: curtain walls on its two ends, pitched glass roof with steel ribs over the gap between the towers */
{const wW=wf([359.4,-231.5],[361.2,-252.1]),wE=wf([421.6,-247.8],[419.6,-225.9]);
 for(const w of[wW,wE]){const[lo]=gR(w,1,w.L-1,.4);glass(w,.4,w.L-.4,lo-.3,T0.y1,1.6,4.4)}
 const zN=x=>-251+(x-363)*.0893,zS=x=>-231+(x-368)*.093,ys=T0.y1+.05,rise=2.8,x0=361.5,x1=420.2,n=Math.round((x1-x0)/3);
 for(let k=0;k<n;k++){const a=x0+(x1-x0)*k/n,b=x0+(x1-x0)*(k+1)/n,c=k%2?GL1:GL2;
  const mA=(zN(a)+zS(a))/2,mB=(zN(b)+zS(b))/2;
  G.quad([a,ys,zN(a)],[a,ys+rise,mA],[b,ys+rise,mB],[b,ys,zN(b)],[0,.96,-.27],c);
  G.quad([a,ys+rise,mA],[a,ys,zS(a)],[b,ys,zS(b)],[b,ys+rise,mB],[0,.96,.27],c);
  for(const[x,zn,zs,m]of[[a,zN(a),zS(a),mA]]){for(const[zz,yy,zz2,yy2]of[[zn,ys,m,ys+rise],[zs,ys,m,ys+rise]]){G.quad([x-.09,yy+.04,zz],[x-.09,yy2+.04,zz2],[x+.09,yy2+.04,zz2],[x+.09,yy+.04,zz],UP,STL)}}}
 for(const x of[x0,x1]){G.tri([x,ys,zN(x)],[x,ys,zS(x)],[x,ys+rise,(zN(x)+zS(x))/2],[x<390?-1:1,0,0],GL1)}
 box(G,(x0+x1)/2,ys+rise-.1,(zN((x0+x1)/2)+zS((x0+x1)/2))/2,x1-x0,.28,.26,STL,.088)}

/* 3. entrances at the levels the ground gives them */
const WS=wf([427.5,-202.3],[379.6,-206.4]),WN=wf([367,-300.4],[399.8,-297.6]),WN2=wf([352.8,-278],[364.9,-277],R0),WW=wf([359.4,-231.5],[361.2,-252.1]),WE=wf([421.6,-247.8],[419.6,-225.9]),WX=wf([384.9,-177.8],[360.8,-179.9]);
 /* west: atrium doors on the Speedway-side court (plaza level) */
{door(WW,WW.L/2,8.4,3.4);pave(343,361.5,-252.5,-231.5,(x,z)=>x<361.2);
 for(const t of[2.5,WW.L-2.5])planter(WW,t,3.4,3.4);
 {const x=349.3,z=-242.5,y=Y(x,z);box(G,x,y-.3,z,.9,1.7,5.2,LIM,0);sign('ENGINEERING EDUCATION AND RESEARCH CENTER','#1d2b34','#f2eddc',x-.48,y+.7,z,-1,0,4.8,.9)}
 for(const t of[5.5,WW.L-5.5]){const p=WW.at(t,4.2);box(G,p[0],Y(p[0],p[1])-.3,p[1],.5,.75,2.2,WOOD,WW.rot)}}
 /* east: creek-level court under the tower ends */
{door(WE,WE.L/2,8.4,3.4);pave(420,438,-246.5,-226,(x,z)=>x>420.4);seat(WE,3,WE.L-3,13.5,.5,.5);
 for(const t of[3,WE.L-3])planter(WE,t,3.2,3.4);for(const t of[WE.L/2-6,WE.L/2+6]){const p=WE.at(t,7.5);box(G,p[0],Y(p[0],p[1])-.3,p[1],.5,.75,2.2,WOOD,WE.rot)}}
 /* north: Dean Keeton / ECJ podium level */
{door(WN,16,9,3.2);pave(368,399,-306.5,-300.2,()=>true);planter(WN,5,2.6);planter(WN,28,2.6);
 const s=gR(WN,16-4.5,16+4.5,.7)[1]+.06,p=WN.at(16,.14);sign('ENGINEERING EDUCATION AND RESEARCH CENTER','#e4dac2','#25323a',p[0],s+4.25,p[1],WN.nx,WN.nz,7.2,.9)}
 /* north bar, NW corner: single door at the end of the footpath */
{if(WN2.L>9)door(WN2,WN2.L-1.8,3,2.2)}
 /* south: colonnade over the long south face, two door banks, stepped terraces */
{const ts=[3,7.5,12,16.5,21,25.5,30,34.5,39],cl=ts.map(t=>{const p=WS.at(t,2.8);return[p,Y(p[0],p[1])]});
 const yA=cl[0][1],yB=cl.at(-1)[1],line=u=>yA+(yB-yA)*u;let sh=0;cl.forEach((c,i)=>{sh=Math.max(sh,c[1]-line(i/(cl.length-1)))});const top=u=>line(u)+sh+6.4;
 cl.forEach((c,i)=>col(c[0][0],c[0][1],.55,c[1]-.3,top(i/(cl.length-1))-.3,WS.rot,LIM));
 const t0=1.8,t1=40.2,u0=(t0-3)/36,u1=(t1-3)/36,A0=WS.at(t0,-.1),A1=WS.at(t0,3.6),B0=WS.at(t1,-.1),B1=WS.at(t1,3.6),H0=top(u0),H1=top(u1);
 G.quad([A0[0],H0,A0[1]],[A1[0],H0,A1[1]],[B1[0],H1,B1[1]],[B0[0],H1,B0[1]],UP,CAN);G.quad([A0[0],H0-.32,A0[1]],[A1[0],H0-.32,A1[1]],[B1[0],H1-.32,B1[1]],[B0[0],H1-.32,B0[1]],[0,-1,0],LIM2);
 G.quad([A1[0],H0-.32,A1[1]],[A1[0],H0+.05,A1[1]],[B1[0],H1+.05,B1[1]],[B1[0],H1-.32,B1[1]],[WS.nx,0,WS.nz],CAD);
 for(const[P,Q]of[[A0,A1],[B0,B1]])G.quad([P[0],(P===A0?H0:H1)-.32,P[1]],[P[0],(P===A0?H0:H1)+.05,P[1]],[Q[0],(Q===A1?H0:H1)+.05,Q[1]],[Q[0],(Q===A1?H0:H1)-.32,Q[1]],[WS.ux,0,WS.uz],CAD);
 door(WS,14,4.2,.6);door(WS,43.5,4.2,2.6);
 pave(386,430,-210,-190,(x,z)=>{const o=(x-427.5)*WS.nx+(z+202.3)*WS.nz,t=(x-427.5)*WS.ux+(z+202.3)*WS.uz;return o>.2&&o<6.8&&t>1.5&&t<46});
 for(const o of[7.4,12.6])for(const[a,b]of[[3,12],[16.4,28],[32,40.5]])seat(WS,a,b,o,.45,.5);
 for(const t of[2.5,41.5])planter(WS,t,4.2,3)}
 /* south wing */
{door(WX,12,5,2.8);pave(358,388,-182,-172,(x,z)=>{const o=(x-384.9)*WX.nx+(z+177.8)*WX.nz,t=(x-384.9)*WX.ux+(z+177.8)*WX.uz;return o>.2&&o<6&&t>1&&t<24});planter(WX,4.5,3.2,3);planter(WX,19.5,3.2,3)}

/* 4. roof screens: slatted screen set back from each rooftop edge of the two towers */
for(const s of T1.s){const r=s[0];for(let i=0;i<r.length;i++){const a=r[i],c=r[(i+1)%r.length],L=hyp(c[0]-a[0],c[1]-a[1]);if(L<8)continue;const w=wf(a,c,r);wb(w,.9,L-.9,T1.y1+.5,T1.y1+2.6,.16,-1.2,SCR);wb(w,.9,L-.9,T1.y1+2.6,T1.y1+2.75,.3,-1.2,CAD);for(let t=3;t<L-1;t+=4)wb(w,t-.1,t+.1,T1.y1+.5,T1.y1+2.6,.3,-1.2,STL)}}
addG(G,mats.r)}
}catch(e){console.warn('EER detail skipped',e)}}
