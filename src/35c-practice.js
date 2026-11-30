/* ---------- practice fields, Frank Denius Fields and the practice bubble, Myers track stadium, Clark Field lacrosse, the new football training complex, Disch-Falk home plate corner ---------- */
/* Layout from OpenStreetMap ways (pitches, tracks, bleachers, construction site) plus the text sources in data-prep/practice-fields.md. Every pitch is placed on its polygon's minimum-area rectangle. */
const LAXF={cx:463.5,cz:533.5,deg:129.4,L:100.584,W:54.864,y:0,goals:[],stands:[],benches:[],ready:false};
{const PI=Math.PI,RD=PI/180;
 const FRm=(cx,cz,deg)=>{const r=deg*RD,a=[Math.cos(r),Math.sin(r)],b=[-a[1],a[0]];return{cx,cz,rot:r,deg,a,b,w:(u,v)=>[cx+a[0]*u+b[0]*v,cz+a[1]*u+b[1]*v],loc:(x,z)=>[(x-cx)*a[0]+(z-cz)*a[1],(x-cx)*b[0]+(z-cz)*b[1]]}};
 const inP=(x,z,p)=>{let k=false;for(let i=0,j=p.length-1;i<p.length;j=i++){const u=p[i],v=p[j];if((u[1]>z)!==(v[1]>z)&&x<(v[0]-u[0])*(z-u[1])/(v[1]-u[1])+u[0])k=!k}return k};
 const gy=(x,z)=>{for(const g of ground)if((g.k==='p'||g.k==='k')&&g.y!==undefined&&g.p.length>2&&inP(x,z,g.p))return g.y;return null};
 const lvl=(x,z,r=8)=>{const g=gy(x,z);if(g!==null)return g+.07;const q=[];for(let i=-2;i<=2;i++)for(let j=-2;j<=2;j++)q.push(Y(x+i*r/2,z+j*r/2));q.sort((a,b)=>a-b);return q[q.length>>1]+.1};
 /* minimum-area rectangle, long axis first, axis pointing south-ish */
 const mar=p=>{let best=null;const n=p.length;for(let i=0;i<n;i++){const a=p[i],b=p[(i+1)%n],L=Math.hypot(b[0]-a[0],b[1]-a[1]);if(L<1e-6)continue;const ux=(b[0]-a[0])/L,uz=(b[1]-a[1])/L;let u0=1e9,u1=-1e9,v0=1e9,v1=-1e9;for(const q of p){const u=q[0]*ux+q[1]*uz,v=-q[0]*uz+q[1]*ux;u0=Math.min(u0,u);u1=Math.max(u1,u);v0=Math.min(v0,v);v1=Math.max(v1,v)}const A=(u1-u0)*(v1-v0);if(!best||A<best.A)best={A,ux,uz,u0,u1,v0,v1}}
  let{ux,uz,u0,u1,v0,v1}=best,L=u1-u0,W=v1-v0;const cu=(u0+u1)/2,cv=(v0+v1)/2,cx=cu*ux-cv*uz,cz=cu*uz+cv*ux;if(W>L){const t=ux;ux=-uz;uz=t;const s=L;L=W;W=s}if(uz<0){ux=-ux;uz=-uz}return{cx,cz,L,W,deg:Math.atan2(uz,ux)/RD}};
 const grow=(p,d)=>{let o=inset(p,d);const A=Math.abs(areaOf(p));if(o&&(Math.abs(areaOf(o))>A)!==(d>0))o=inset(p,-d);return o};
 const clipPoly=(sub,clip)=>{const s=areaOf(clip)>0?1:-1;let out=sub;for(let i=0;i<clip.length&&out.length;i++){const a=clip[i],b=clip[(i+1)%clip.length],inp=out,side=p=>s*((b[0]-a[0])*(p[1]-a[1])-(b[1]-a[1])*(p[0]-a[0]));out=[];for(let j=0;j<inp.length;j++){const P=inp[j],Q=inp[(j+1)%inp.length],sp=side(P),sq=side(Q);if(sp>=0)out.push(P);if((sp>=0)!==(sq>=0)){const t=sp/(sp-sq);out.push([P[0]+(Q[0]-P[0])*t,P[1]+(Q[1]-P[1])*t])}}}return out};
 /* roads and buildings: keep fences, poles and stands off them */
 const RDS=ways.filter(w=>w.cls==='r'&&w.p.some(p=>p[0]>350&&p[0]<1400&&p[1]>-200&&p[1]<900));
 const roadFar=(x,z,m)=>{for(const w of RDS){const r=w.w/2+m;for(let i=0;i+1<w.p.length;i++){const a=w.p[i],c=w.p[i+1];if(x<Math.min(a[0],c[0])-r||x>Math.max(a[0],c[0])+r||z<Math.min(a[1],c[1])-r||z>Math.max(a[1],c[1])+r)continue;if(segDist(x,z,[a[0],a[1],c[0],c[1]])[0]<r)return false}}return true};
 const ok=(x,z,m=1.5)=>x<X1-1&&x>X0+1&&z<Z1-1&&z>Z0+1&&free(x,z)&&roadFar(x,z,m);
 const solid=new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide}),netM=new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide,transparent:true,opacity:.42,depthWrite:false});
 const GS={},NS={},GG=k=>GS[k]||(GS[k]=new Geo()),NG=k=>NS[k]||(NS[k]=new Geo());
 /* keep lighting on the up side whichever way a triangle winds */
 const upLit=m=>{m.onBeforeCompile=s=>{s.fragmentShader=s.fragmentShader.replace('#include <normal_fragment_begin>','float faceDirection=1.;vec3 normal=normalize(vNormal);vec3 nonPerturbedNormal=normal;')};m.customProgramCacheKey=()=>'uplit';return m};
 const tmat=t=>upLit(new T.MeshLambertMaterial({map:t,vertexColors:true,side:T.DoubleSide,polygonOffset:true,polygonOffsetFactor:-3,polygonOffsetUnits:-9}));
 const addM=(G,m,cast,sh=true)=>{if(!G.p.length)return null;const o=new T.Mesh(G.build(),m);o.castShadow=!!cast;o.receiveShadow=sh;scene.add(o);return o};
 const col=h=>C(h),WHc=C('#ffffff');
 /* flat quad / strip helpers */
 const fq=(G,pts,y,c)=>{G.tri([pts[0][0],y,pts[0][1]],[pts[1][0],y,pts[1][1]],[pts[2][0],y,pts[2][1]],UP,c);G.tri([pts[0][0],y,pts[0][1]],[pts[2][0],y,pts[2][1]],[pts[3][0],y,pts[3][1]],UP,c)};
 const strip=(G,x0,z0,x1,z1,w,y,c)=>{const L=Math.hypot(x1-x0,z1-z0)||1,nx=-(z1-z0)/L*w/2,nz=(x1-x0)/L*w/2;fq(G,[[x0+nx,z0+nz],[x1+nx,z1+nz],[x1-nx,z1-nz],[x0-nx,z0-nz]],y,c)};
 const flatPoly=(G,p,y,c)=>{let f=[];try{f=T.ShapeUtils.triangulateShape(p.map(q=>new T.Vector2(q[0],q[1])),[])}catch{}for(const t of f){const[a,b,d]=t.map(i=>p[i]);G.tri([a[0],y,a[1]],[d[0],y,d[1]],[b[0],y,b[1]],UP,c)}};
 const rail=(G,x0,y,z0,x1,z1,h,th,c)=>{const L=Math.hypot(x1-x0,z1-z0);if(L<.02)return;box(G,(x0+x1)/2,y,(z0+z1)/2,L,h,th,c,Math.atan2(z1-z0,x1-x0))};
 /* textured rect clipped to a polygon, drawn into G (one texture per mesh) */
 const surf=(G,fr,L,W,poly,y,uoff=0)=>{let sub=[[-L/2,-W/2],[L/2,-W/2],[L/2,W/2],[-L/2,W/2]].map(q=>fr.w(q[0]+uoff,q[1]));if(poly)sub=clipPoly(sub,poly);if(sub.length<3)return;const uv=p=>{const q=fr.loc(p[0],p[1]);return[(q[0]-uoff+L/2)/L,1-(q[1]+W/2)/W]};for(let i=1;i<sub.length-1;i++){const A=sub[0],B=sub[i],D=sub[i+1];G.tri([A[0],y,A[1]],[B[0],y,B[1]],[D[0],y,D[1]],UP,WHc,uv(A),uv(B),uv(D))}};
 /* a texture drawn in metres, origin at the rectangle centre, x = along the long axis, y = across */
 const mTex=(Lm,Wm,PX,fn)=>{const k=Math.min(PX,2048/Math.max(Lm,Wm));return canvas(Math.round(Lm*k),Math.round(Wm*k),g=>{g.scale(k,k);g.translate(Lm/2,Wm/2);fn(g,Lm,Wm)})};
 const stripes=(g,L,W,c1,c2,band,phase=0)=>{g.fillStyle=c1;g.fillRect(-L/2,-W/2,L,W);g.fillStyle=c2;for(let k=Math.floor((-L/2-phase)/band)-1;k*band+phase<L/2;k++)if(k&1)g.fillRect(k*band+phase,-W/2,band,W)};
 /* ---- football markings (NCAA): 109.7 x 48.8 m, yard lines, hashes, numbers ---- */
 const FBL=109.728,FBW=48.768,YD=.9144;
 const fbMarks=(g,L,W,mode)=>{const hl=FBL/2,hw=FBW/2;g.strokeStyle='#fff';g.fillStyle='#fff';g.lineWidth=.14;g.lineCap='butt';
  const full=mode==='full';const k0=Math.ceil((-L/2+45.72)/4.572),k1=Math.floor((L/2+45.72)/4.572);
  for(let k=k0;k<=k1;k++){const x=-45.72+k*4.572;if(full&&Math.abs(x)>45.8&&Math.abs(x)<=hl)continue;g.beginPath();g.moveTo(x,-hw);g.lineTo(x,hw);g.stroke()}
  if(full){g.lineWidth=.2;g.strokeRect(-hl,-hw,FBL,FBW);for(const s of[-1,1]){g.beginPath();g.moveTo(s*45.72,-hw);g.lineTo(s*45.72,hw);g.stroke()}g.lineWidth=.14}
  else{g.strokeStyle='rgba(255,255,255,.95)';g.beginPath();g.moveTo(-L/2,-hw);g.lineTo(L/2,-hw);g.moveTo(-L/2,hw);g.lineTo(L/2,hw);g.stroke()}
  for(let x=Math.ceil((-L/2)/YD)*YD;x<=L/2;x+=YD){if(full&&Math.abs(x)>45.8&&Math.abs(x)<=hl)continue;g.beginPath();for(const v of[-3.05,3.05]){g.moveTo(x,v-.3);g.lineTo(x,v+.3)}g.moveTo(x,-hw);g.lineTo(x,-hw+.6);g.moveTo(x,hw);g.lineTo(x,hw-.6);g.stroke()}
  if(full){g.font='900 2.6px Arial,sans-serif';g.textAlign='center';g.textBaseline='middle';for(let k=1;k<=9;k++){const x=-45.72+k*9.144,n=Math.min(k,10-k)*10;for(const s of[-1,1]){g.save();g.translate(x,s*12.3);g.rotate(s>0?PI:0);g.fillText(String(n),0,0);g.restore()}}
   g.save();g.fillStyle='rgba(191,87,0,.28)';g.fillRect(-hl,-hw,9.144,FBW);g.fillRect(hl-9.144,-hw,9.144,FBW);g.restore();g.font='900 4.6px Arial,sans-serif';g.fillStyle='rgba(255,255,255,.8)';for(const s of[-1,1]){g.save();g.translate(s*50.3,0);g.rotate(s*PI/2);g.fillText('TEXAS',0,0);g.restore()}}};
 /* ---- soccer / lacrosse / baseball markings in the same metre frame ---- */
 const socMarks=(g,PL,PW)=>{g.strokeStyle='#fff';g.fillStyle='#fff';g.lineWidth=.12;g.strokeRect(-PL/2,-PW/2,PL,PW);g.beginPath();g.moveTo(0,-PW/2);g.lineTo(0,PW/2);g.stroke();g.beginPath();g.arc(0,0,9.15,0,PI*2);g.stroke();g.beginPath();g.arc(0,0,.3,0,PI*2);g.fill();
  const a=Math.acos(5.5/9.15);for(const s of[-1,1]){g.strokeRect(s>0?PL/2-16.5:-PL/2,-20.16,16.5,40.32);g.strokeRect(s>0?PL/2-5.5:-PL/2,-9.16,5.5,18.32);g.beginPath();g.arc(s*(PL/2-11),0,.3,0,PI*2);g.fill();g.beginPath();g.arc(s*(PL/2-11),0,9.15,s>0?PI-a:-a,s>0?PI+a:a);g.stroke()}
  for(const[x,y,a0]of[[PL/2,PW/2,PI/2],[-PL/2,PW/2,0],[PL/2,-PW/2,PI],[-PL/2,-PW/2,PI*1.5]]){g.beginPath();g.arc(x,y,1,a0,a0+PI/2);g.stroke()}};
 const laxMarks=(g)=>{const hl=50.292,hw=27.432,GL=36.576,RL=18.288;g.strokeStyle='#fff';g.fillStyle='#fff';g.lineWidth=.12;g.strokeRect(-hl,-hw,2*hl,2*hw);
  g.beginPath();g.moveTo(0,-hw);g.lineTo(0,hw);for(const s of[-1,1]){g.moveTo(s*GL,-hw);g.lineTo(s*GL,hw);g.moveTo(s*RL,-hw);g.lineTo(s*RL,hw)}g.stroke();
  g.beginPath();for(const s of[-1,1]){g.moveTo(-9.144,s*9.144);g.lineTo(9.144,s*9.144)}g.stroke();
  for(const s of[-1,1]){g.beginPath();g.arc(s*GL,0,2.743,0,PI*2);g.stroke()}
  g.lineWidth=.14;g.beginPath();g.moveTo(-.9,0);g.lineTo(.9,0);g.moveTo(0,-.9);g.lineTo(0,.9);g.stroke();
  /* substitution boxes on both sidelines */g.beginPath();for(const s of[-1,1])for(const e of[-1,1]){g.moveTo(e*9.144,s*hw);g.lineTo(e*9.144,s*(hw+1.6))}g.stroke();
  g.font='900 3.3px Arial,sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillStyle='rgba(255,255,255,.72)';for(const s of[-1,1]){g.save();g.translate(s*43.5,0);g.rotate(s*PI/2);g.fillText('TEXAS LACROSSE',0,0);g.restore()}};
 /* ---------- helpers for 3D bits ---------- */
 const fence=(G,pts,o={})=>{const h=o.h||1.2,st=o.step||4,c=o.c||col('#6b7076'),okf=o.ok||ok,lv=o.y;for(let i=0;i+1<pts.length;i++){const A=pts[i],B=pts[i+1],L=Math.hypot(B[0]-A[0],B[1]-A[1]),k=Math.max(1,Math.round(L/st));for(let j=0;j<k;j++){const x0=A[0]+(B[0]-A[0])*j/k,z0=A[1]+(B[1]-A[1])*j/k,x1=A[0]+(B[0]-A[0])*(j+1)/k,z1=A[1]+(B[1]-A[1])*(j+1)/k;if(!okf((x0+x1)/2,(z0+z1)/2))continue;const yy=lv!==undefined?lv:Y(x0,z0);box(G,x0,yy,z0,.09,h,.09,c);rail(G,x0,yy+h-.08,z0,x1,z1,.07,.06,c);if(o.mid)rail(G,x0,yy+h*.5,z0,x1,z1,.05,.05,c);if(o.net){fq3(NG(o.net),[x0,yy+.1,z0],[x1,yy+.1,z1],[x1,yy+h,z1],[x0,yy+h,z0],o.nc||col('#2f6f3a'))}}}
  if(o.last!==false){const B=pts.at(-1);if(okf(B[0],B[1])){const yy=lv!==undefined?lv:Y(B[0],B[1]);box(G,B[0],yy,B[1],.09,h,.09,c)}}};
 const fq3=(G,a,b,c,d,cc)=>{const ux=b[0]-a[0],uy=b[1]-a[1],uz=b[2]-a[2],vx=d[0]-a[0],vy=d[1]-a[1],vz=d[2]-a[2];let n=[uy*vz-uz*vy,uz*vx-ux*vz,ux*vy-uy*vx];const l=Math.hypot(...n)||1;n=n.map(x=>x/l);G.quad(a,b,c,d,n,cc)};
 const pole=(G,x,z,h,rot,y0)=>{y0=y0===undefined?Y(x,z):y0;cyl(G,x,y0,z,.3,.17,h,col('#8d9296'),6);box(G,x,y0+h-.4,z,5.4,1.9,.55,col('#2d3236'),rot);for(let i=0;i<5;i++)box(G,x+Math.cos(rot)*(i-2)*1,y0+h+.1,z+Math.sin(rot)*(i-2)*1,.7,.5,.08,col('#fff3c4'),rot)};
 const goalPost=(G,fr,u,y,dir)=>{const q=fr.w(u+dir*.8,0),c=col('#f2c230');box(G,q[0],y,q[1],.22,3.05,.22,c,fr.rot);const t=fr.w(u+dir*.8,0);box(G,t[0],y+3.05,t[1],.14,.14,5.64,c,fr.rot);for(const s of[-1,1]){const p=fr.w(u+dir*.8,s*2.82);box(G,p[0],y+3.05,p[1],.1,6.1,.1,c,fr.rot)}};
 const sled=(G,fr,u,v,y)=>{const c=col('#1d1d20'),o=col('#bf5700');for(const s of[-.55,.55]){const q=fr.w(u+s,v);box(G,q[0],y,q[1],.14,.12,5.6,c,fr.rot)}for(let i=0;i<7;i++){const q=fr.w(u,v+(i-3)*.8);box(G,q[0],y+.12,q[1],.5,1.25,.38,i&1?o:c,fr.rot)}const q=fr.w(u+.55,v);box(G,q[0],y+1.0,q[1],.1,.12,5.6,c,fr.rot)};
 const tower=(G,fr,u,v,y,h)=>{const c=col('#c9ccd0'),d=col('#3a3f45');for(const[a,b]of[[-1,-1],[1,-1],[1,1],[-1,1]]){const q=fr.w(u+a*.9,v+b*.9);box(G,q[0],y,q[1],.14,h,.14,c,fr.rot)}for(const e of[.28,.62]){const yy=y+h*e;for(const s of[-1,1]){let q=fr.w(u+s*.9,v);box(G,q[0],yy,q[1],.08,.08,1.8,c,fr.rot);q=fr.w(u,v+s*.9);box(G,q[0],yy,q[1],1.8,.08,.08,c,fr.rot)}}const q=fr.w(u,v);box(G,q[0],y+h,q[1],2.8,.14,2.8,d,fr.rot);for(const[a,b,w1,d1]of[[1.4,0,.05,2.8],[-1.4,0,.05,2.8],[0,1.4,2.8,.05],[0,-1.4,2.8,.05]]){const p=fr.w(u+a,v+b);box(G,p[0],y+h+.14,p[1],w1,1.0,d1,c,fr.rot)}box(G,q[0],y+h+.14,q[1],.6,.5,.6,col('#2a2a2e'),fr.rot)};
 const bleacher=(G,x0,z0,x1,z1,cx,cz,rows,y,out)=>{const L=Math.hypot(x1-x0,z1-z0),dx=(x1-x0)/L,dz=(z1-z0)/L;let nx=-dz,nz=dx;const mx=(x0+x1)/2,mz=(z0+z1)/2;if((cx-mx)*nx+(cz-mz)*nz>0){nx=-nx;nz=-nz}const rot=Math.atan2(dz,dx),a=col('#b9bec2'),b=col('#8d9296');for(let k=0;k<rows;k++){const x=mx+nx*(1.1+k*.85),z=mz+nz*(1.1+k*.85),yy=y+.35+k*.4;box(G,x,yy,z,L,.09,.8,a,rot);box(G,x,yy-.35,z,L,.35,.05,b,rot)}for(let t=0;t<=Math.max(1,Math.round(L/4));t++){const f=t/Math.max(1,Math.round(L/4));const px=x0+(x1-x0)*f+nx*(1.1+(rows-1)*.85*.5),pz=z0+(z1-z0)*f+nz*(1.1+(rows-1)*.85*.5);box(G,px,y,pz,.1,.35+rows*.4,.1,b,rot)}const bx=mx+nx*(1.1+(rows-1)*.85+.7),bz=mz+nz*(1.1+(rows-1)*.85+.7);box(G,bx,y+.35+(rows-1)*.4,bz,L,1.0,.05,b,rot);if(out)out.push({x0,z0,x1,z1,nx,nz,rows,y,L});return{nx,nz}};
 const banner=(txt,w=1)=>canvas(512,128,(g,W,H)=>{g.fillStyle='#bf5700';g.fillRect(0,0,W,H);g.strokeStyle='#fff';g.lineWidth=5;g.strokeRect(6,6,W-12,H-12);g.fillStyle='#fff';g.font='900 56px Arial,sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillText(txt,W/2+(w?22:0),H/2+3,w?380:480);if(w){g.strokeStyle='#fff';g.lineWidth=7;g.lineCap='round';g.beginPath();g.moveTo(34,100);g.lineTo(80,28);g.moveTo(90,100);g.lineTo(44,28);g.stroke();g.beginPath();g.ellipse(48,32,9,13,.5,0,PI*2);g.ellipse(76,32,9,13,-.5,0,PI*2);g.stroke()}});
 const banners=(fr,list)=>{for(const[tx,u,v,y,w,face,txt]of list){const m=new T.Mesh(new T.PlaneGeometry(w,w*.25),new T.MeshLambertMaterial({map:tx}));const q=fr.w(u,v);m.position.set(q[0],y,q[1]);m.rotation.y=-fr.rot+(face>0?0:PI);scene.add(m);const m2=m.clone();m2.rotation.y+=PI;scene.add(m2)}};
 const pins=window.__pins=window.__pins||[];const pin=(x,z,s)=>pins.push({x,z,s,bg:'#cfe8c6',fg:'#15233f'});
 /* ================= 1. Frank Denius Fields: practice fields beside Red River ================= */
 {const D2=[[1159,176],[1210,189],[1237,83],[1190,70]],D1=[[1185,248],[1198,198],[1149,186],[1136,236]];
  const m2=mar(D2),fD=FRm(m2.cx,m2.cz,m2.deg);const uEnd=(fD.loc(1159,176)[0]+fD.loc(1210,189)[0])/2;
  /* one combined surface: the second field is trimmed where the first one ends */
  let D1c=clipPoly(D1,[fD.w(uEnd,-80),fD.w(uEnd,80),fD.w(uEnd+200,80),fD.w(uEnd+200,-80)]);
  const um=Math.max(...D1c.map(p=>fD.loc(p[0],p[1])[0]))+1,u0=-m2.L/2-1,uc=(u0+um)/2,LT=um-u0,WT=m2.W+1;
  const y=lvl(m2.cx,m2.cz);const tex=mTex(LT,WT,10,(g)=>{stripes(g,LT,WT,'#3c8a40','#44944a',4.572,-45.72-uc);g.translate(-uc,0);fbMarks(g,LT,WT,'full');});
  /* the drill strip south of the field: re-draw as drill lines beyond the south end line */
  const G=new Geo(),fT=FRm(...fD.w(uc,0),m2.deg);surf(G,fT,LT,WT,D2,y);surf(G,fT,LT,WT,D1c,lvl(1167,217));addM(G,tmat(tex),false);
  const X=GG('den'),N=NG('den');
  goalPost(X,fD,-54.864,y,-1);goalPost(X,fD,54.864,y,1);
  sled(X,fD,-40,-30,y);sled(X,fD,-33,-30,y);sled(X,fD,38,29.5,y);tower(X,fD,0,-30,y,9);tower(X,fD,12,32,y,8);
  /* light poles at the corners, fences, sideline benches */
  for(const[u,v]of[[-60,-32],[60,-32],[-60,32],[60,32]]){const q=fD.w(u,v);if(ok(q[0],q[1],2))pole(X,q[0],q[1],24,fD.rot)}
  const o2=grow(D2,2.5),o1=grow(D1,2.5);if(o2)fence(X,[o2[1],o2[2],o2[3],o2[0]],{h:1.3,net:'den'});if(o1)fence(X,[o1[2],o1[3],o1[0],o1[1]],{h:1.3,net:'den'});
  /* benches and a water cart on the east sideline */
  for(const u of[-14,-8,6,12]){const q=fD.w(u,-27.5);if(ok(q[0],q[1])){box(X,q[0],y,q[1],3.6,.5,.45,col('#7a4322'),fD.rot);box(X,q[0],y,q[1]-.0,3.6,.1,.05,col('#bf5700'),fD.rot)}}
  addM(X,solid,true);addM(N,netM,false,false);
  pin(...fD.w(0,0),'Frank Denius Fields');
  LAXF.den={fr:fD,y,L:m2.L,W:m2.W};
  }
 /* ================= 2. Football practice bubble (air-supported dome) ================= */
 {const P=[[1191,29],[1248,44],[1278,-72],[1222,-87]],m=mar(P),fr=FRm(m.cx,m.cz,m.deg),y=lvl(m.cx,m.cz,12),G=GG('bub');
  const a=m.W/2+1.2,Ls=Math.max(2,m.L+2.4-2*a),H=20.5,pw=2.5,AL=[0,6,14,26,40,55,70,82,90].map(d=>d*RD),NS2=Math.max(2,Math.round(Ls/6)),M2=8;
  const ct=d=>{const Q=[];for(let i=0;i<=M2;i++){const f=-PI/2+PI*i/M2;Q.push([Ls/2+d*Math.cos(f),d*Math.sin(f)])}for(let i=1;i<NS2;i++)Q.push([Ls/2-Ls*i/NS2,d]);for(let i=0;i<=M2;i++){const f=PI/2+PI*i/M2;Q.push([-Ls/2+d*Math.cos(f),d*Math.sin(f)])}for(let i=1;i<NS2;i++)Q.push([-Ls/2+Ls*i/NS2,-d]);return Q};
  const rings=AL.map(al=>{const d=a*Math.pow(Math.max(0,Math.cos(al)),2/pw),h=H*Math.pow(Math.sin(al),2/pw);return ct(d).map(q=>{const w=fr.w(q[0],q[1]);return[w[0],y+h,w[1]]})});
  const cen=[fr.cx,y+H*.3,fr.cz];
  for(let j=0;j+1<rings.length;j++){const A=rings[j],B=rings[j+1],N0=A.length;for(let i=0;i<N0;i++){const i2=(i+1)%N0,p=A[i],q=A[i2],r=B[i2],s=B[i],cc=j===0?col('#bf5700'):(i&1?col('#f7f7f3'):col('#e6e6e0'));
     const ux=q[0]-p[0],uy=q[1]-p[1],uz=q[2]-p[2],vx=s[0]-p[0],vy=s[1]-p[1],vz=s[2]-p[2];let n=[uy*vz-uz*vy,uz*vx-ux*vz,ux*vy-uy*vx];const l=Math.hypot(...n)||1;n=n.map(x=>x/l);const mx=(p[0]+r[0])/2-cen[0],my=(p[1]+r[1])/2-cen[1],mz=(p[2]+r[2])/2-cen[2];if(n[0]*mx+n[1]*my+n[2]*mz<0)n=n.map(x=>-x);G.quad(p,q,r,s,n,cc)}}
  /* airlock vestibules at both ends and mid-side, fan house, anchor skirt */
  const door=(u,v,rt)=>{const q=fr.w(u,v);box(G,q[0],y,q[1],4.6,3.7,6.2,col('#f2f2ee'),fr.rot+rt);box(G,q[0],y,q[1],4.7,.5,6.3,col('#bf5700'),fr.rot+rt);const dd=fr.w(u+(rt?0:Math.sign(u)*2.35),v+(rt?Math.sign(v)*3.15:0));box(G,dd[0],y+.2,dd[1],rt?3.2:.2,2.9,rt?.2:3.2,col('#2b3a47'),fr.rot+rt)};
  door(m.L/2+1.4-2.3,0,0);door(-m.L/2-1.4+2.3,0,0);door(Ls/4,a+2.3,0);
  {const q=fr.w(-Ls/3,-a-1.8);box(G,q[0],y,q[1],4,2.4,3,col('#c9ccd0'),fr.rot);cyl(G,q[0],y+2.4,q[1],1.1,1.1,.8,col('#8d9296'),10)}
  addM(G,solid,true);pin(m.cx,m.cz,'Football practice bubble (Denius Fields)');LAXF.bub={cx:m.cx,cz:m.cz,L:m.L,W:m.W};}
 /* ================= 3. Moncrief-Neuhaus outdoor turf strip ================= */
 {const P=[[667,449],[670,420],[620,416],[617,445]],m=mar(P),fr=FRm(m.cx,m.cz,m.deg),y=lvl(m.cx,m.cz,6),G=new Geo(),L=m.L,W=m.W;
  const tex=mTex(L,W,12,g=>{stripes(g,L,W,'#2f7f3c','#348843',4.572);fbMarks(g,L,W,'drill')});surf(G,fr,L,W,P,y);addM(G,tmat(tex),false)}
 /* ================= 4. Myers Stadium: nine-lane oval, soccer pitch, east grandstand, runways ================= */
 {const SP=[[879,330],[851,432],[917,450],[945,348]],m=mar(SP),fr=FRm(m.cx,m.cz,m.deg),y=lvl(m.cx,m.cz,10),S=84.39,R0=36.5,LW=1.22,RO=R0+9*LW,RB=RO+.7;
  const LT=S+2*RB,WT=2*RB,pill=(g,r)=>{g.beginPath();g.moveTo(-S/2,-r);g.lineTo(S/2,-r);g.arc(S/2,0,r,-PI/2,PI/2);g.lineTo(-S/2,r);g.arc(-S/2,0,r,PI/2,PI*1.5);g.closePath()};
  const tex=mTex(LT,WT,8,g=>{g.fillStyle='#8a8d8f';pill(g,RB);g.fill();g.fillStyle='#b4502e';pill(g,RO);g.fill();g.strokeStyle='rgba(255,255,255,.95)';g.lineWidth=.07;for(let i=0;i<=9;i++){pill(g,R0+i*LW);g.stroke()}
   g.save();pill(g,R0);g.clip();stripes(g,LT,WT,'#3b8740','#43924a',5.5);g.restore();g.save();pill(g,R0);g.clip();socMarks(g,105,68);
   g.strokeStyle='#fff';g.lineWidth=.12;for(const s of[-1,1]){g.beginPath();g.arc(s*66,0,1.07,0,PI*2);g.stroke();g.beginPath();g.moveTo(s*66,0);g.lineTo(s*(66+18),-8);g.moveTo(s*66,0);g.lineTo(s*(66+18),8);g.stroke()}g.restore();
   g.strokeStyle='#fff';g.lineWidth=.35;g.beginPath();g.moveTo(22,R0);g.lineTo(22,RO);g.stroke();g.lineWidth=.12;g.beginPath();g.moveTo(-22,R0);g.lineTo(-22,RO);g.stroke();g.beginPath();g.moveTo(22,-R0);g.lineTo(22,-RO);g.stroke()});
  const G=new Geo(),poly=[];{const n=24;for(let i=0;i<=n;i++){const f=-PI/2+PI*i/n;poly.push(fr.w(S/2+RB*Math.cos(f),RB*Math.sin(f)))}for(let i=0;i<=n;i++){const f=PI/2+PI*i/n;poly.push(fr.w(-S/2+RB*Math.cos(f),RB*Math.sin(f)))}}
  const uv=p=>{const q=fr.loc(p[0],p[1]);return[(q[0]+LT/2)/LT,1-(q[1]+WT/2)/WT]},ce=fr.w(0,0);for(let i=0;i<poly.length;i++){const A=poly[i],B=poly[(i+1)%poly.length];G.tri([ce[0],y,ce[1]],[A[0],y,A[1]],[B[0],y,B[1]],UP,WHc,uv(ce),uv(A),uv(B))}addM(G,tmat(tex),false);
  const X=GG('myers'),N=NG('myers'),F=new Geo();
  /* long / triple jump runways and pits west of the oval (OSM tartan ways and sand polygons) */
  for(const[a,b,c,d]of[[844.4,384.9,829.3,442.1],[846.8,384.4,831.2,443.3],[842.6,383.5,827.0,442.4],[864.5,307.8,852.3,354.2]])strip(F,a,b,c,d,1.22,y+.02,col('#b4502e'));
  for(const p of[[[847.4,375.5],[850.7,376.4],[848.5,384.9],[845.3,384.1]],[[843.2,374.6],[846.5,375.5],[844.3,384],[841.1,383.1]],[[829.6,442.9],[832.9,443.7],[830.7,452.2],[827.5,451.4]],[[825.4,442],[828.7,442.8],[826.5,451.3],[823.3,450.5]],[[855.4,354.9],[849.2,353.4],[847.2,361.4],[853.3,363]],[[861.5,307.1],[867.5,308.6],[869.6,300],[863.6,298.5]]])fq(F,p,y+.03,col('#dccb98'));
  addM(F,upLit(new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide,polygonOffset:true,polygonOffsetFactor:-4,polygonOffsetUnits:-12})),false);
  /* soccer goals */
  for(const s of[-1,1]){const gx=52.5*s,c=col('#f6f6f6');for(const d of[-3.66,3.66]){const q=fr.w(gx,d);box(X,q[0],y,q[1],.12,2.44,.12,c,fr.rot)}let q=fr.w(gx,0);box(X,q[0],y+2.32,q[1],.12,.12,7.44,c,fr.rot);const back=fr.w(gx+s*2,0);box(X,back[0],y+2.0,back[1],.08,.08,7.3,c,fr.rot);const W3=(du,v,h)=>{const q=fr.w(gx+du,v);return[q[0],y+h,q[1]]};fq3(N,W3(0,-3.66,0),W3(s*2,-3.66,0),W3(s*2,-3.66,2.2),W3(0,-3.66,2.44),c);fq3(N,W3(0,3.66,0),W3(s*2,3.66,0),W3(s*2,3.66,2.2),W3(0,3.66,2.44),c);fq3(N,W3(s*2,-3.66,0),W3(s*2,3.66,0),W3(s*2,3.66,2.2),W3(s*2,-3.66,2.2),c);fq3(N,W3(0,-3.66,2.44),W3(s*2,-3.66,2.2),W3(s*2,3.66,2.2),W3(0,3.66,2.44),c)}
  /* east grandstand: rows laid on the surveyed slope, aisles, back concourse wall, canopy, press box */
  {const rows=26,u0=-52,du=6.5,nS=16,seatA=col('#c85d10'),seatB=col('#aa4a0a'),riser=col('#d9d3c4'),aisle=col('#b9b4a6');let ytop=0;
   for(let k=0;k<rows;k++){const va=-(RB+1.4)-k*1.0,vb=va-1.0;for(let i=0;i<nS;i++){const ua=u0+i*du,ub=ua+du,pA=fr.w(ua,va),pB=fr.w(ub,va),pC=fr.w(ub,vb),pD=fr.w(ua,vb);const yy=Math.max(Y(...fr.w((ua+ub)/2,vb)),y)+.04;const yp=k?Math.max(Y(...fr.w((ua+ub)/2,va)),y)+.04:y;const c=(i%4===0)?aisle:(k&1?seatA:seatB);fq(X,[pA,pB,pC,pD],yy,c);if(yy>yp+.02)fq3(X,[pA[0],yp,pA[1]],[pB[0],yp,pB[1]],[pB[0],yy,pB[1]],[pA[0],yy,pA[1]],riser);if(k===rows-1&&i===nS>>1)ytop=yy}}
   const vb=-(RB+1.4)-rows,fb=[];for(let i=0;i<nS;i++){const ua=u0+i*du,ub=ua+du,a1=fr.w(ua,vb),b1=fr.w(ub,vb),yy=Math.max(Y(...fr.w((ua+ub)/2,vb)),y)+.04;fq3(X,[a1[0],yy,a1[1]],[b1[0],yy,b1[1]],[b1[0],yy+1.2,b1[1]],[a1[0],yy+1.2,a1[1]],col('#cfc9ba'))}
   /* front rail along the track edge */{const a1=fr.w(u0,-(RB+.9)),b1=fr.w(u0+nS*du,-(RB+.9));rail(X,a1[0],y,a1[1],b1[0],b1[1],1.1,.08,col('#bf5700'))}
   /* canopy over the back rows */{const vf=-(RB+1.4)-12,vbk=vb-5,uA=-30,uB=30,hf=ytop+8.5,hb=ytop+10.5,pa=fr.w(uA,vf),pb=fr.w(uB,vf),pc=fr.w(uB,vbk),pd=fr.w(uA,vbk);fq3(X,[pa[0],hf,pa[1]],[pb[0],hf,pb[1]],[pc[0],hb,pc[1]],[pd[0],hb,pd[1]],col('#e8e8e4'));fq3(X,[pa[0],hf+.35,pa[1]],[pd[0],hb+.35,pd[1]],[pc[0],hb+.35,pc[1]],[pb[0],hf+.35,pb[1]],col('#bf5700'));
    for(let i=0;i<=6;i++){const u=uA+i*(uB-uA)/6,q=fr.w(u,vf-1),q2=fr.w(u,vbk+1);box(X,q[0],Math.max(Y(q[0],q[1]),y),q[1],.5,hf-Math.max(Y(q[0],q[1]),y),.5,col('#8d9296'));box(X,q2[0],Math.max(Y(q2[0],q2[1]),y),q2[1],.5,hb-Math.max(Y(q2[0],q2[1]),y),.5,col('#8d9296'))}
    const q=fr.w(0,vbk+2.4);box(X,q[0],ytop+2,q[1],26,3.4,4.2,col('#e9e6dc'),fr.rot);box(X,q[0],ytop+3.1,q[1],26.2,1.5,4.3,col('#27394a'),fr.rot)}}
  /* scoreboards at both ends, light masts, perimeter fence */
  {const sb=new T.MeshLambertMaterial({map:canvas(512,256,(g,w,h)=>{g.fillStyle='#14161a';g.fillRect(0,0,w,h);g.fillStyle='#bf5700';g.fillRect(0,0,w,40);g.fillStyle='#fff';g.font='900 28px Arial,sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillText('TEXAS LONGHORNS TRACK AND SOCCER',w/2,21,480);g.font='800 22px Arial,sans-serif';g.fillText('HOME',w*.2,66);g.fillText('GUEST',w*.8,66);g.fillStyle='#ffb347';g.font='900 92px Courier New,monospace';g.fillText('2',w*.2,140);g.fillText('1',w*.8,140);g.font='800 52px Courier New,monospace';g.fillText('37:14',w*.5,140);g.fillStyle='#fff';g.font='700 20px Arial,sans-serif';g.fillText('HALF 2',w*.5,196);for(let i=0;i<9;i++){g.fillStyle=i<5?'#ffb347':'#444';g.fillRect(40+i*52,214,34,22)}}),side:T.DoubleSide});
   for(const s of[-1,1]){const q=fr.w(s*(S/2+RB+9),0),G2=new T.Mesh(new T.PlaneGeometry(14,7),sb);G2.position.set(q[0],y+7.2,q[1]);G2.rotation.y=-fr.rot+(s>0?-PI/2:PI/2);scene.add(G2);box(X,q[0],y,q[1],14.4,.4,.3,col('#222'),fr.rot+PI/2);for(const d of[-5,5]){const p=fr.w(s*(S/2+RB+9),d);box(X,p[0],y,p[1],.4,10.6,.4,col('#383c40'))}}
   for(const[u,v]of[[-72,52],[-24,54],[24,54],[72,52],[-72,-86],[-24,-98],[24,-98],[72,-86]]){const q=fr.w(u,v);if(ok(q[0],q[1],2))pole(X,q[0],q[1],30,fr.rot+PI/2,Math.max(y,Y(q[0],q[1])))}
   const fp=[];for(let i=0;i<=24;i++){const f=-PI/2+PI*i/24;fp.push(fr.w(S/2+(RB+.4)*Math.cos(f),(RB+.4)*Math.sin(f)))}for(let i=0;i<=24;i++){const f=PI/2+PI*i/24;fp.push(fr.w(-S/2+(RB+.4)*Math.cos(f),(RB+.4)*Math.sin(f)))}fp.push(fp[0]);
   fence(X,fp.filter((p,i)=>{const q=fr.loc(p[0],p[1]);return q[1]>-RB+1||true}),{h:1.1,step:3.2,y:y,last:false,ok:(x,z)=>{const q=fr.loc(x,z);return q[1]>-RB+.5||Math.abs(q[0])>S/2}})}
  addM(X,solid,true);addM(N,netM,false,false);
  pin(m.cx,m.cz,'Mike A. Myers Stadium');LAXF.myers={fr,y};}
 /* ================= 5. Throws area east of Myers: javelin runway, landing sector, hammer/discus dirt ================= */
 {const F=new Geo();for(const g of ground){if(g.k!=='p'&&g.k!=='k')continue;if(!(g.sport||'').startsWith('athletics')&&g.k!=='k')continue;const cx=g.p.reduce((s,p)=>s+p[0],0)/g.p.length,cz=g.p.reduce((s,p)=>s+p[1],0)/g.p.length;if(cx<980||cx>1070||cz<300||cz>450)continue;const yy=(g.y||Y(cx,cz))+.06,c=g.surf==='dirt'?col('#a98a5e'):g.surf==='tartan'||g.k==='k'?col('#b4502e'):col('#4a9444');flatPoly(F,g.p,yy,c);if(g.surf==='grass'||!g.surf)for(let i=0;i<g.p.length;i++){const a=g.p[i],b=g.p[(i+1)%g.p.length];if(Math.hypot(b[0]-a[0],b[1]-a[1])>20)strip(F,a[0],a[1],b[0],b[1],.14,yy+.01,WHc)}}
  addM(F,upLit(new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide,polygonOffset:true,polygonOffsetFactor:-4,polygonOffsetUnits:-12})),false);pin(1035,360,'Javelin and throws area')}
 /* ================= 6. Clark Field = Caven Lacrosse and Sports Center (Texas Lacrosse home) ================= */
 {const P=[[517,512],[474,477],[410,555],[453,590]],fr=FRm(463.5,533.5,129.4),y=lvl(463.5,533.5,10),G=new Geo(),L=101.1,W=55.4;LAXF.y=y;Object.assign(LAXF,{fr,w:fr.w,loc:fr.loc,rot:fr.rot});
  const tex=mTex(L,W,10,g=>{stripes(g,L,W,'#2c7b43','#318349',4.572);laxMarks(g)});surf(G,fr,L,W,P,y);addM(G,tmat(tex),false);
  // Austin 2025 aerial: the red jogging path bends around the field and the creek-side plaza.
  const trackPoints=[
    [405.6,550],[407,540],[418,524],[434,505],
    [453,483],[462,474],[472,471.8],[489,474.3],
    [513.5,479],[520.4,481.9],[525.7,488.5],[528.5,496.6],
    [531.1,506],[531.1,512.6],[529,519.6],[524.1,527.2],
    [514.4,540.6],[501.3,556.9],[490.3,569.9],[480.7,578],
    [469.8,584.5],[460,591],[453,596.4],[442.5,597],
    [430.7,595.5],[422.1,593.1],[417.1,589.5],[413.5,583.3],
    [411.8,577.1],[411.8,569],[408.5,561.6],[406.4,555.8],
  ];
  const track=new T.CatmullRomCurve3(trackPoints.map(([x,z])=>new T.Vector3(x,0,z)),true);
  const trackWidth=3.4;
  const trackPath=track.getSpacedPoints(Math.ceil(track.getLength()*2)).map(({x,z})=>[x,z]);
  const trackMaterial=upLit(gmat(noiseTex('#a45f58',.14),6));
  const trackGeo=new Geo();
  ribbon(trackGeo,trackPath,trackWidth,col('#ffffff'),.22,2);
  const trackMesh=addM(trackGeo,trackMaterial,false);
  trackMesh.name='Clark Field jogging track';
  LAXF.track={path:trackPath,width:trackWidth,length:track.getLength()};
  // Replace the concrete mask inside the loop with a draped turf apron.
  const drape=(outlines,lift,material,name)=>{
    const mesh=new Geo(), step=2;
    const vertex=([x,z])=>[x,lift(x,z),z], uv=([x,z])=>[x*.35,z*.35];
    for(const outline of outlines){
      const xs=outline.map(p=>p[0]), zs=outline.map(p=>p[1]);
      const minX=Math.floor(Math.min(...xs)),maxX=Math.max(...xs),minZ=Math.floor(Math.min(...zs)),maxZ=Math.max(...zs);
      for(let z=minZ;z<maxZ;z+=step){
        for(let x=minX;x<maxX;x+=step){
          const patch=clipPoly(outline,[[x,z],[x+step,z],[x+step,z+step],[x,z+step]]);
          for(let i=1;i+1<patch.length;i++){
            const a=patch[0],b=patch[i],c=patch[i+1];
            mesh.tri(vertex(a),vertex(b),vertex(c),UP,WHc,uv(a),uv(b),uv(c));
          }
        }
      }
    }
    const surface=addM(mesh,material,false);
    if(surface)surface.name=name;
  };
  const apron=track.getSpacedPoints(96).slice(0,-1).map(({x,z})=>[x,z]);
  const halfLength=L/2-.65,halfWidth=W/2-.65;
  const apronBands=[
    [-120,-halfLength,-120,120],[halfLength,120,-120,120],
    [-halfLength,halfLength,-120,-halfWidth],[-halfLength,halfLength,halfWidth,120],
  ].map(([u0,u1,v0,v1])=>clipPoly(apron,[fr.w(u0,v0),fr.w(u1,v0),fr.w(u1,v1),fr.w(u0,v1)]));
  drape(apronBands,(x,z)=>Math.min(Y(x,z)+.13,inP(x,z,P)?y-.045:Infinity),
    upLit(gmat(noiseTex('#408047',.20),3)),'Clark Field turf apron');

  // THRIVE 450, at the creek end of the track. Footprint traced from the city aerial.
  const X=GG('lax'),N=NG('lax');
  const gymX=431.5,gymZ=588.25,gymY=Y(gymX,gymZ),steel=col('#424349'),posts=col('#633c2e'),pads=col('#272b2d');
  drape([[[425.8,591.8],[425.8,586.9],[429,584.4],[435.1,583.7],[438.8,585.9],[441,593.1],[435.6,594.7],[428.7,594.4]]],
    (x,z)=>Y(x,z)+.18,trackMaterial,'Clark Field outdoor fitness pad');
  for(const dx of[-3,-.6,1.8])for(const dz of[-.8,.8]){
    const x=gymX+dx,z=gymZ+dz;
    cyl(X,x,Y(x,z),z,.072,.072,2.42,posts,8);
  }
  for(const dz of[-.8,.8])rail(X,gymX-3,gymY+2.38,gymZ+dz,gymX+1.8,gymZ+dz,.065,.065,steel);
  for(let i=0;i<7;i++){
    const x=gymX-2.85+i*.38;
    rail(X,x,gymY+2.35,gymZ-.8,x,gymZ+.8,.055,.055,steel);
  }
  for(const h of[.45,.78,1.11,1.44,1.77,2.10]){
    rail(X,gymX+1.8,gymY+h,gymZ-.8,gymX+1.8,gymZ+.8,.06,.06,steel);
  }
  for(const dz of[-.43,.43]){
    const z=gymZ+dz;
    rail(X,gymX+1.92,gymY+1.18,z,gymX+3.13,z,.065,.065,steel);
    cyl(X,gymX+3.13,Y(gymX+3.13,z),z,.065,.065,1.22,posts,8);
  }
  for(let i=0;i<3;i++){
    const x=gymX-2.7+i*.85,z=gymZ+1.7,h=.3+i*.15;
    cyl(X,x,Y(x,z),z,.06,.075,h,posts,8);
    cyl(X,x,Y(x,z)+h,z,.28,.28,.065,pads,12);
  }
  box(X,gymX-.5,gymY+.42,gymZ-1.55,.58,.11,1.45,pads);
  for(const z of[gymZ-2.1,gymZ-1])cyl(X,gymX-.5,Y(gymX-.5,z),z,.06,.06,.46,posts,8);
  pin(gymX,gymZ,'Clark Field Outdoor Gym');

  /* goals: 6 ft x 6 ft, pipes orange, nets white; crease circle is painted on the turf */
  for(const s of[-1,1]){const u=36.576*s,d=-s,gc=col('#e8690f'),nw=col('#f4f4f0'),z0=1.83;const P2=(du,v,h)=>{const q=fr.w(u+s*du,v);return[q[0],y+h,q[1]]};
   for(const v of[-.9144,.9144]){const q=fr.w(u,v);box(X,q[0],y,q[1],.07,z0,.07,gc,fr.rot)}const q=fr.w(u,0);box(X,q[0],y+z0,q[1],.07,.07,1.93,gc,fr.rot);
   for(const v of[-.9144,.9144]){const t=fr.w(u+s*1.0,v);box(X,t[0],y+z0-.05,t[1],.05,.05,.05,gc);rail(X,...fr.w(u,v).slice(0,1),y+z0,fr.w(u,v)[1],t[0],t[1],.05,.05,gc);const b=fr.w(u+s*2.1,v);rail(X,t[0],y,t[1],b[0],b[1],.05,.05,gc)}
   fq3(N,P2(0,-.9144,0),P2(2.1,-.9144,0),P2(1.0,-.9144,z0),P2(0,-.9144,z0),nw);fq3(N,P2(0,.9144,0),P2(2.1,.9144,0),P2(1.0,.9144,z0),P2(0,.9144,z0),nw);fq3(N,P2(2.1,-.9144,0),P2(2.1,.9144,0),P2(1.0,.9144,z0),P2(1.0,-.9144,z0),nw);fq3(N,P2(1.0,-.9144,z0),P2(1.0,.9144,z0),P2(0,.9144,z0),P2(0,-.9144,z0),nw);fq3(N,P2(2.1,-.9144,0),P2(2.1,.9144,0),P2(1.0,.9144,z0),P2(1.0,-.9144,z0),nw);
   const gw=fr.w(u,0);LAXF.goals.push([gw[0],gw[1],s]);
   /* end-line netting, 6 m tall, behind each goal */
   const e0=fr.w(s*52.4,-27.9),e1=fr.w(s*52.4,27.9);for(let i=0;i<=9;i++){const f=i/9,x=e0[0]+(e1[0]-e0[0])*f,z=e0[1]+(e1[1]-e0[1])*f;box(X,x,y,z,.12,6.2,.12,col('#3b3f44'))}fq3(N,[e0[0],y+.4,e0[1]],[e1[0],y+.4,e1[1]],[e1[0],y+6,e1[1]],[e0[0],y+6,e0[1]],col('#2f2f33'))}
  /* ball buckets and a stick rack beside each goal / the field house side */
  for(const[u,v]of[[-34,29.5],[34,29.5],[-3,29.8]]){const q=fr.w(u,v);if(ok(q[0],q[1],.5)){cyl(X,q[0],y,q[1],.34,.3,.62,col('#e8690f'),10);for(let i=0;i<4;i++)cyl(X,q[0]+Math.cos(i*1.6)*.12,y+.6,q[1]+Math.sin(i*1.6)*.12,.1,.1,.05,col('#f7f4e6'),6)}}
  {const q=fr.w(-22,31);box(X,q[0],y,q[1],4,.1,.5,col('#7a5230'),fr.rot);for(const e of[-1.8,1.8]){const p=fr.w(-22+e,31);box(X,p[0],y,p[1],.1,1.5,.1,col('#7a5230'))}box(X,q[0],y+1.4,q[1],4,.08,.12,col('#7a5230'),fr.rot);for(let i=0;i<8;i++){const p=fr.w(-22+(i-3.5)*.48,30.6);X.tri([p[0],y+.05,p[1]],[p[0]+.03,y+1.5,p[1]+.3],[p[0]-.03,y+1.5,p[1]+.3],[0,1,0],col('#2a2a2a'))}}
  /* team benches along the field-house sideline with a sub area between them */
  for(const[u0,u1,c]of[[-26,-12,'#bf5700'],[12,26,'#e9e6dc']]){const q=fr.w((u0+u1)/2,30.6);box(X,q[0],y,q[1],u1-u0,.5,.6,col(c),fr.rot);box(X,q[0],y+.5,q[1]+0,u1-u0,.12,.5,col('#4a3a2c'),fr.rot);const r=fr.w((u0+u1)/2,31.4);box(X,r[0],y,r[1],u1-u0,1.0,.08,col('#3b3f44'),fr.rot);LAXF.benches.push([q[0],q[1],u0,u1])}
  /* scoreboard: fully digital board at the north-east end */
  {const sb=new T.MeshLambertMaterial({map:canvas(512,256,(g,w,h)=>{g.fillStyle='#101214';g.fillRect(0,0,w,h);g.fillStyle='#bf5700';g.fillRect(0,0,w,46);g.fillStyle='#fff';g.font='900 33px Arial,sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillText('TEXAS LACROSSE',w/2,24,490);g.font='800 24px Arial,sans-serif';g.fillText('HOME',w*.2,74);g.fillText('GUEST',w*.8,74);g.fillStyle='#ffb347';g.font='900 100px Courier New,monospace';g.fillText('7',w*.2,150);g.fillText('5',w*.8,150);g.font='800 54px Courier New,monospace';g.fillText('08:41',w*.5,138);g.fillStyle='#fff';g.font='700 22px Arial,sans-serif';g.fillText('QTR 3',w*.5,190);g.fillStyle='#ff5a3c';g.fillText('SHOT CLOCK 22',w*.5,226)}),side:T.DoubleSide});
   const q=fr.w(-58.5,-6);const m=new T.Mesh(new T.PlaneGeometry(9,4.5),sb);m.position.set(q[0],y+5.2,q[1]);m.rotation.y=-fr.rot+PI/2;scene.add(m);for(const d of[-3.4,3.4]){const p=fr.w(-58.5,-6+d);box(X,p[0],y,p[1],.3,7.4,.3,col('#383c40'))}box(X,q[0],y+2.9,q[1],.3,.3,9.3,col('#383c40'),fr.rot);LAXF.sb=[q[0],q[1]]}
  // Aluminum bleacher banks on the creek sideline, with gaps between sections.
  const bs=[];
  for(const [start,end] of [[-43,-33],[-32,-22],[-21,-11],[-10,0],[4,14],[15,25],[26,36]]){
    const a=fr.w(start,-30.6),b=fr.w(end,-30.6);
    bleacher(X,...a,...b,463.5,533.5,3,(Y(...a)+Y(...b))*.5,bs);
  }
  LAXF.stands=bs;
  const o=grow(P,2.2);if(o){fence(X,[o[1],o[2],o[3],o[0],o[1]],{h:1.2,step:3.5,y:y,last:false,ok:(x,z)=>ok(x,z,.8)})}
  const bn=banner('TEXAS LACROSSE'),bn2=banner('HOOK EM LAX',0);banners(fr,[[bn,-8,-28.4,y+.75,5.6,1],[bn,8,-28.4,y+.75,5.6,1],[bn2,24,-28.4,y+.75,5.2,1],[bn,-30,-28.4,y+.75,5.6,1],[bn,-8,28.5,y+.75,5.6,-1],[bn2,10,28.5,y+.75,5.2,-1],[bn,30,28.5,y+.75,5.6,-1]]);
  for(const[u,v]of[[-52,-32],[52,-32],[-52,32],[52,32]]){const q=fr.w(u,v);if(ok(q[0],q[1],1.5))pole(X,q[0],q[1],22,fr.rot,Y(q[0],q[1]))}
  addM(X,solid,true);addM(N,netM,false,false);LAXF.ready=true;pin(463.5,533.5,'Texas Lacrosse')}
 /* ================= 7. Frank and Wofford Denius Texas Football Training Complex ================= */
 /* Facts used (see data-prep/practice-fields.md): 79,000 sq ft indoor hall with a 100-yard FieldTurf field; natural grass outdoor field; garage-style doors join them; the 450-stall, four-level garage is underneath the outdoor field and shares the San Jacinto entrance with the hall; brown textured facade with a gold Longhorn logo; 10,000 sq ft of event space. Roof form, glass and Waller Creek walls are not documented: flat roof and plain brown ribbed cladding are my assumption. */
 {const d=PFX.deck,yD=d.y,fw=(u,v)=>PFX.w(u,v),X=GG('ftc'),N=NG('ftc'),conc=col('#bdb7aa'),slab=col('#d6d1c4'),dark=col('#2a2d31');
  const fc=FRm(...fw(-4.5,32),PFX.deg),yf=yD+.08,FL=111,FWd=54;
  const deckP=[fw(d.u0,d.v0),fw(d.u1,d.v0),fw(d.u1,d.v1),fw(d.u0,d.v1)];
  fq(X,deckP,yD+.03,col('#b3aea2'));
  const tex=mTex(FL,FWd,10,g=>{stripes(g,FL,FWd,'#3f8c3f','#459446',4.572,-45.72+4.5);g.translate(4.5,0);fbMarks(g,FL,FWd,'full')});const G=new Geo();surf(G,fc,FL,FWd,deckP,yf);addM(G,tmat(tex),false);
  goalPost(X,fc,-54.864,yf,-1);goalPost(X,fc,54.864,yf,1);sled(X,fc,-38,-20,yf);sled(X,fc,-31,-20,yf);tower(X,fc,4,24.5,yf,9.5);
  /* garage walls: four levels of openings on the north, west (San Jacinto) and south faces; the east side meets the hill */
  const conc2=col('#a9a396'),edge=(a,b,nx,nz,label)=>{const L=Math.hypot(b[0]-a[0],b[1]-a[1]),n=Math.max(1,Math.round(L/6)),ux=(b[0]-a[0])/L,uz=(b[1]-a[1])/L;
   for(let i=0;i<n;i++){const x0=a[0]+(b[0]-a[0])*i/n,z0=a[1]+(b[1]-a[1])*i/n,x1=a[0]+(b[0]-a[0])*(i+1)/n,z1=a[1]+(b[1]-a[1])*(i+1)/n,tm=Math.min(Y(x0+nx*3,z0+nz*3),Y(x1+nx*3,z1+nz*3),Y((x0+x1)/2+nx*3,(z0+z1)/2+nz*3)),t=tm-1.2;if(t>=yD-.3)continue;
    fq3(X,[x0,t,z0],[x1,t,z1],[x1,yD+1.1,z1],[x0,yD+1.1,z0],i&1?conc:conc2);
    for(let k=0;k<4;k++){const y0=yD-(k+1)*3.4+.9,y1=y0+2.1;if(y0<tm-.2)continue;const o=.07,a0=[x0+ux*.9+nx*o,z0+uz*.9+nz*o],a1=[x1-ux*.9+nx*o,z1-uz*.9+nz*o];fq3(X,[a0[0],y0,a0[1]],[a1[0],y0,a1[1]],[a1[0],y1,a1[1]],[a0[0],y1,a0[1]],dark);fq3(X,[x0+nx*.08,y1+.15,z0+nz*.08],[x1+nx*.08,y1+.15,z1+nz*.08],[x1+nx*.08,y1+.45,z1+nz*.08],[x0+nx*.08,y1+.45,z0+nz*.08],slab)}
    rail(X,x0,yD+1.1,z0,x1,z1,.12,.35,slab)}};
  edge(deckP[3],deckP[2],PFX.b[0],PFX.b[1]);edge(deckP[0],deckP[3],-PFX.a[0],-PFX.a[1]);edge(deckP[1],deckP[2],PFX.a[0],PFX.a[1]);
  /* San Jacinto side: two garage portals, a team entrance with canopy, plain signs */
  {const tm=Y(...fw(0,d.v1+3)),mk=(u,w,h,c)=>{const q=fw(u,d.v1+.1),t=Y(...fw(u,d.v1+2.5));box(X,q[0],t,q[1],w,h,.5,c,fc.rot)};
   mk(-34,6.4,4.4,dark);mk(-24,6.4,4.4,dark);
   const q=fw(10,d.v1+2.2),t0=Y(...fw(10,d.v1+3));box(X,q[0],t0,q[1],16,.5,6,col('#6b4d34'),fc.rot);box(X,q[0],t0+5.2,q[1],16.4,.5,6.4,col('#bf5700'),fc.rot);const gl=fw(10,d.v1+.2);box(X,gl[0],t0,gl[1],15,5.2,.4,col('#27394a'),fc.rot);
   const sg=(txt,sub,u,hh,w,ww)=>{const t=canvas(512,128,(g,W,H)=>{g.fillStyle='#4b3727';g.fillRect(0,0,W,H);g.fillStyle='#e0b94a';g.textAlign='center';g.textBaseline='middle';g.font='800 '+(sub?44:60)+'px Arial,sans-serif';g.fillText(txt,W/2,sub?44:64,490);if(sub){g.fillStyle='#f3ecd8';g.font='700 26px Arial,sans-serif';g.fillText(sub,W/2,96,490)}});const m=new T.Mesh(new T.PlaneGeometry(w,w*.25),new T.MeshLambertMaterial({map:t,side:T.DoubleSide}));const p=fw(u,d.v1+.45);m.position.set(p[0],hh,p[1]);m.rotation.y=-fc.rot;scene.add(m)};
   sg('DENIUS FOOTBALL','TRAINING COMPLEX',10,t0+9.5,11);sg('TEXAS ATHLETICS PARKING','',-29,Y(...fw(-29,d.v1+2.5))+6.2,10)}
  /* hall: brown ribbed cladding on a flat roof, gold lettering, garage-style doors toward the field */
  {const fh=FRm(...fw(-4.5,-29.5),PFX.deg),HL=111,HW=51,H=26,bands=26,cA=col('#7c5e43'),cB=col('#876a4b');
   const wallQ=(a,b,c1,c2)=>{for(let k=0;k<bands;k++){const y0=yD+k*H/bands,y1=y0+H/bands;fq3(X,[a[0],y0,a[1]],[b[0],y0,b[1]],[b[0],y1,b[1]],[a[0],y1,a[1]],k&1?c1:c2)}};
   const c4=[fh.w(-HL/2,-HW/2),fh.w(HL/2,-HW/2),fh.w(HL/2,HW/2),fh.w(-HL/2,HW/2)];for(let i=0;i<4;i++)wallQ(c4[i],c4[(i+1)%4],cA,cB);
   fq(X,c4.map(q=>q),yD+H+.05,col('#a9acab'));for(let i=0;i<4;i++){const a=c4[i],b=c4[(i+1)%4];rail(X,a[0],yD+H,a[1],b[0],b[1],.9,.5,col('#5b4630'))}
   for(const[u,v,w2,h2]of[[-30,-8,6,3],[-12,10,5,2.4],[8,-15,7,3.2],[28,6,6,2.6],[-40,14,5,2.4]]){const q=fh.w(u,v);box(X,q[0],yD+H+.05,q[1],w2,h2,w2*.7,col('#8d9296'),fh.rot)}
   /* four garage-style doors on the field-side wall, with frames */
   for(const u of[-38,-14,10,34]){const q=fh.w(u,HW/2+.08);box(X,q[0],yD,q[1],10,8.4,.2,col('#3a3f45'),fh.rot);for(let k=1;k<5;k++)box(X,q[0],yD+k*1.6,q[1]+0,10.1,.08,.26,col('#2a2d31'),fh.rot);box(X,q[0],yD,q[1],10.8,.5,.3,col('#c9c3b2'),fh.rot);for(const e of[-5.2,5.2]){const p=fh.w(u+e,HW/2+.1);box(X,p[0],yD,p[1],.5,8.9,.3,col('#c9c3b2'),fh.rot)}}
   /* event space: a two-storey glass bay at the south end of the field wall (Silver Spurs reception) */
   {const q=fh.w(HL/2-15,HW/2+.1);box(X,q[0],yD+.3,q[1],26,10,.25,col('#2e4658'),fh.rot);for(let i=-6;i<=6;i++){const p=fh.w(HL/2-15+i*2.1,HW/2+.2);box(X,p[0],yD+.3,p[1],.16,10,.18,col('#bf5700'),fh.rot)}}
   /* gold wordmark panels, plain lettering */
   for(const[u,txt]of[[-4.5,'TEXAS FOOTBALL'],[-4.5,'']]){if(!txt)continue;const t=canvas(512,128,(g,W,H)=>{g.fillStyle='rgba(60,42,28,.0)';g.fillRect(0,0,W,H);g.fillStyle='#e0b94a';g.font='900 78px Arial,sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillText(txt,W/2,H/2,500)});const m=new T.Mesh(new T.PlaneGeometry(40,10),new T.MeshLambertMaterial({map:t,transparent:true,side:T.DoubleSide}));const p=fh.w(u,HW/2+.35);m.position.set(p[0],yD+H-5,p[1]);m.rotation.y=-fh.rot;scene.add(m)}
  }
  /* podium guard rails and light poles on the deck */
  {const pts=[deckP[0],deckP[3],deckP[2],deckP[1]];fence(X,pts,{h:1.3,step:4,y:yD,last:false,ok:()=>true,net:'ftc',nc:col('#2f2f33')})}
  for(const[u,v]of[[-56,8],[-56,55],[48,8],[48,55]]){const q=fw(u,v);pole(X,q[0],q[1],26,fc.rot,yD)}
  pin(...fw(-4.5,-29.5),'Denius Football Training Complex (opened Sept. 4, 2026)');addM(X,solid,true);addM(N,netM,false,false)}
 /* ================= 8. UFCU Disch-Falk Field: home plate corner (the rest lies beyond the east map edge) ================= */
 {const DF=[[1220,626],[1241,618],[1298,620],[1319,635],[1338,690],[1335,714],[1324,715],[1273,735],[1235,741],[1226,735],[1220,700]],H=[1238,728],B=-54,fr=FRm(H[0],H[1],B),y=lvl(1250,700,10),G=new Geo(),X=GG('df'),N=NG('df');
  const UL=-14,UH=134,WD=190,Lm=UH-UL,uc=(UL+UH)/2;
  const loc=DF.map(p=>fr.loc(p[0],p[1]));
  const tex=mTex(Lm,WD,6,g=>{g.translate(-uc,0);const c1='#3f8f3f',c2='#47994a';g.fillStyle=c1;g.fillRect(UL,-WD/2,Lm,WD);g.fillStyle=c2;for(let k=-2;k<30;k++)if(k&1)g.fillRect(UL+k*6,-WD/2,6,WD);
   g.save();g.beginPath();loc.forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]));g.closePath();g.clip();g.strokeStyle='#a0774c';g.lineWidth=10;g.beginPath();loc.slice(1,8).forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]));g.stroke();g.restore();
   const dirt='#b68a5c';g.fillStyle=dirt;g.save();g.beginPath();g.rect(UL,-WD/2,Lm,WD);g.clip();g.beginPath();g.arc(18.44,0,28.3,0,PI*2);g.clip();g.beginPath();g.moveTo(-4,0);g.lineTo(60,-64);g.lineTo(60,64);g.closePath();g.fill();g.restore();
   g.fillStyle='#4a9a4a';g.beginPath();const bs=[[0,0],[19.4,19.4],[38.8,0],[19.4,-19.4]],cx=19.4;g.moveTo(cx+(bs[0][0]-cx)*.86+4.2,0);for(const q of[bs[1],bs[2],bs[3]])g.lineTo(cx+(q[0]-cx)*.86,q[1]*.86);g.closePath();g.fill();
   g.fillStyle=dirt;g.beginPath();g.arc(0,0,8.2,0,PI*2);g.fill();g.beginPath();g.arc(18.44,0,2.7,0,PI*2);g.fill();for(const q of[[19.4,19.4],[38.8,0],[19.4,-19.4]]){g.beginPath();g.arc(q[0],q[1],2.6,0,PI*2);g.fill()}
   g.strokeStyle='#fff';g.lineWidth=.14;g.beginPath();g.moveTo(0,0);g.lineTo(120,-120);g.moveTo(0,0);g.lineTo(120,120);g.stroke();g.fillStyle='#fff';for(const q of[[19.4,19.4],[38.8,0],[19.4,-19.4]])g.fillRect(q[0]-.2,q[1]-.2,.4,.4);g.beginPath();g.moveTo(-.22,-.22);g.lineTo(.22,-.22);g.lineTo(.22,.0);g.lineTo(0,.28);g.lineTo(-.22,0);g.closePath();g.fill();
   for(const s of[-1,1])g.strokeRect(.6,s>0?.15:-1.95,1.2,1.8)});
  surf(G,fr,Lm,WD,DF,y,uc);addM(G,tmat(tex),false);
  const wall=[DF[1],DF[2],DF[3],DF[4],DF[5],DF[6],DF[7]],wc=col('#1f5a36');for(let i=0;i+1<wall.length;i++){const a=wall[i],b=wall[i+1],yy=Math.max(Y(a[0],a[1]),y-.2);fq3(X,[a[0],yy,a[1]],[b[0],yy,b[1]],[b[0],yy+2.4,b[1]],[a[0],yy+2.4,a[1]],wc);rail(X,a[0],yy+2.4,a[1],b[0],b[1],.15,.4,col('#e8e0c8'))}
  /* foul poles, scoreboard behind the left-field wall */
  for(const p of[[1222,625],[1336,713]]){box(X,p[0],y,p[1],.25,14,.25,col('#f2c230'))}
  {const q=[1268,610],m=new T.Mesh(new T.PlaneGeometry(22,8),new T.MeshLambertMaterial({map:canvas(512,200,(g,w,h)=>{g.fillStyle='#111';g.fillRect(0,0,w,h);g.fillStyle='#bf5700';g.fillRect(0,0,w,36);g.fillStyle='#fff';g.font='900 26px Arial,sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillText('TEXAS BASEBALL',w/2,19);g.fillStyle='#ffb347';g.font='800 22px Arial,sans-serif';g.fillText('HOME  3     GUEST  2',w/2,70);g.font='700 18px Arial,sans-serif';g.fillStyle='#fff';g.fillText('BOT 7   1 OUT',w/2,110);for(let i=0;i<9;i++){g.fillStyle=i<6?'#ffb347':'#555';g.fillRect(30+i*50,140,36,26)}}),side:T.DoubleSide}));m.position.set(q[0],y+8,q[1]);m.rotation.y=Math.atan2(H[0]-q[0],H[1]-q[1]);scene.add(m);for(const d of[-8,8])box(X,q[0]+d,y,q[1]-.5,.5,10,.5,col('#383c40'))}
  /* grandstand behind home plate on a fan of rows, backstop, dugouts */
  {const ang0=(126-68)*RD,ang1=(126+68)*RD,n=14,seatA=col('#c85d10'),seatB=col('#8e9296'),rows=18;for(let k=0;k<rows;k++){const r0=17+k*.95,r1=r0+.95,yy=y+.5+k*.42;for(let i=0;i<n;i++){const a0=ang0+(ang1-ang0)*i/n,a1=ang0+(ang1-ang0)*(i+1)/n,P0=[H[0]+Math.cos(a0)*r0,H[1]+Math.sin(a0)*r0],P1=[H[0]+Math.cos(a1)*r0,H[1]+Math.sin(a1)*r0],P2=[H[0]+Math.cos(a1)*r1,H[1]+Math.sin(a1)*r1],P3=[H[0]+Math.cos(a0)*r1,H[1]+Math.sin(a0)*r1],mx=(P0[0]+P2[0])/2,mz=(P0[1]+P2[1])/2;if(!ok(mx,mz,0))continue;fq(X,[P0,P1,P2,P3],yy,(i%5===0)?col('#cfc9ba'):(k&1?seatA:seatB));if(k)fq3(X,[P0[0],yy-.42,P0[1]],[P1[0],yy-.42,P1[1]],[P1[0],yy,P1[1]],[P0[0],yy,P0[1]],col('#d9d3c4'))}}
   for(let i=-5;i<=5;i++){const a=(126+i*5)*RD,x=H[0]+Math.cos(a)*14,z=H[1]+Math.sin(a)*14;box(X,x,y,z,.18,9,.18,col('#3b3f44'))}
   {const a=(126-27)*RD,b=(126+27)*RD;const p=[H[0]+Math.cos(a)*14,H[1]+Math.sin(a)*14],q=[H[0]+Math.cos(b)*14,H[1]+Math.sin(b)*14];fq3(N,[p[0],y+.5,p[1]],[q[0],y+.5,q[1]],[q[0],y+9,q[1]],[p[0],y+9,p[1]],col('#2f2f33'))}
   for(const s of[-1,1]){const a=(B+s*45)*RD,d=(B+s*45+s*90)*RD,x=H[0]+Math.cos(a)*18+Math.cos(d)*5,z=H[1]+Math.sin(a)*18+Math.sin(d)*5;box(X,x,y,z,10,.9,3.4,col('#6b6f73'),a);box(X,x,y+2.4,z,10.6,.25,3.9,col('#bf5700'),a)}
   /* batting cages outside the third-base fence (position estimated) */
   for(const k of[0,1]){const x=1205,z=688+k*4.5,yy=Y(x,z);for(const e of[-1,1])for(const dx of[-9,0,9])box(X,x+dx,yy,z+e*1.8,.08,3.4,.08,col('#3b3f44'));fq3(N,[x-9,yy,z-1.8],[x+9,yy,z-1.8],[x+9,yy+3.4,z-1.8],[x-9,yy+3.4,z-1.8],col('#2f2f33'));fq3(N,[x-9,yy,z+1.8],[x+9,yy,z+1.8],[x+9,yy+3.4,z+1.8],[x-9,yy+3.4,z+1.8],col('#2f2f33'));fq3(N,[x-9,yy+3.4,z-1.8],[x+9,yy+3.4,z-1.8],[x+9,yy+3.4,z+1.8],[x-9,yy+3.4,z+1.8],col('#2f2f33'))}}
  addM(X,solid,true);addM(N,netM,false,false);pin(1238,742,'UFCU Disch-Falk Field (home plate; field extends east off the map)')}
 /* ================= 9. Penick-Allison Tennis Center: windscreens ================= */
 {const P=[[1277,487],[1163,495],[1166,532],[1171,531],[1173,580],[1213,579],[1283,574],[1282,557],[1281,547],[1280,524]],X=GG('ten'),N=NG('ten');fence(X,[...P,P[0]],{h:3.6,step:4,y:undefined,net:'ten',nc:col('#2f5f46'),ok:(x,z)=>ok(x,z,1.2)&&x<1249});addM(X,solid,true);addM(N,netM,false,false);pin(1222,531,'Penick-Allison Tennis Center')}
}
