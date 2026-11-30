/* ---------- 38c: West Campus second pass: churches and religious buildings, chapter houses, a few towers ----------
   Evidence and confidence per building: data-prep/westcampus-fronts-2.md. Everything is attached to the real mapped wall
   (outward normal ((c.z-a.z)/L, -(c.x-a.x)/L)), checked against free() and the road grid, and merged into ~250 m chunks. */
{
const CNR=[-244,255],nc=(x,z)=>Math.hypot(x-CNR[0],z-CNR[1])<13;
const GM=new Map(),gO=(x,z)=>{const k=Math.floor(x/250)+'|'+Math.floor(z/250);let g=GM.get(k);if(!g){g=new Geo();GM.set(k,g)}return g};
const trisN=()=>{let n=0;for(const g of GM.values())n+=g.p.length/9;return n};
const BUDGET=70000;
const okP=(x,z)=>free(x,z)&&!nc(x,z)&&!onRoadAt(x,z,.3);
const STONE='#e6d9ba',STONE2='#d6c49c',GLASS='#2b4258',WOOD='#3b2a20';

/* ---- geometry kit ---- */
const eds=poly=>poly.map((a,i)=>{const c=poly[(i+1)%poly.length],L=Math.hypot(c[0]-a[0],c[1]-a[1]);if(L<.5)return null;let nx=(c[1]-a[1])/L,nz=-(c[0]-a[0])/L;const mx=(a[0]+c[0])/2,mz=(a[1]+c[1])/2;if(insideP(poly,mx+nx*.6,mz+nz*.6)){nx=-nx;nz=-nz}return{a,c,L,nx,nz,ux:(c[0]-a[0])/L,uz:(c[1]-a[1])/L,mx,mz}}).filter(Boolean);
const mkF=(x,z,nx,nz,L)=>({x,z,nx,nz,ux:-nz,uz:nx,rot:Math.atan2(nx,-nz),L:L||10,g:Y(x+nx*2.5,z+nz*2.5)});
const frame=(e,s0=0)=>{const x=e.mx+e.ux*s0,z=e.mz+e.uz*s0;return{x,z,nx:e.nx,nz:e.nz,ux:e.ux,uz:e.uz,rot:Math.atan2(e.uz,e.ux),L:e.L,g:Y(x+e.nx*2.5,z+e.nz*2.5)}};
const WP=(F,s,d,y)=>[F.x+F.ux*s+F.nx*d,y,F.z+F.uz*s+F.nz*d];
const fok=(F,s,d)=>{const p=WP(F,s,d,0);return okP(p[0],p[2])};
const fb=(G,F,s,d,y,w,h,dp,c)=>{const p=WP(F,s,d,y);box(G,p[0],y,p[2],w,h,dp,C(c),F.rot)};
const fq=(G,F,s0,s1,y0,y1,d,c)=>G.quad(WP(F,s0,d,y0),WP(F,s0,d,y1),WP(F,s1,d,y1),WP(F,s1,d,y0),[F.nx,0,F.nz],C(c));
const ft=(G,F,p,d,c)=>G.tri(WP(F,p[0][0],d,p[0][1]),WP(F,p[1][0],d,p[1][1]),WP(F,p[2][0],d,p[2][1]),[F.nx,0,F.nz],C(c));
const farc=(G,F,s,y0,w,h,d,c)=>{const r=w/2,yc=y0+h-r;fq(G,F,s-r,s+r,y0,yc,d,c);for(let i=0;i<8;i++){const a0=Math.PI*i/8,a1=Math.PI*(i+1)/8;ft(G,F,[[s,yc],[s+Math.cos(a0)*r,yc+Math.sin(a0)*r],[s+Math.cos(a1)*r,yc+Math.sin(a1)*r]],d,c)}};
const flan=(G,F,s,y0,w,h,d,c)=>{const yk=y0+h-w*.95;fq(G,F,s-w/2,s+w/2,y0,yk,d,c);ft(G,F,[[s-w/2,yk],[s+w/2,yk],[s,y0+h]],d,c)};
const frose=(G,F,s,y,r,d,glass=GLASS,stone=STONE)=>{const n=16;for(let i=0;i<n;i++){const a0=i/n*TAU,a1=(i+1)/n*TAU;ft(G,F,[[s+Math.cos(a0)*r*1.18,y+Math.sin(a0)*r*1.18],[s+Math.cos(a1)*r*1.18,y+Math.sin(a1)*r*1.18],[s,y]],d,stone);ft(G,F,[[s,y],[s+Math.cos(a0)*r,y+Math.sin(a0)*r],[s+Math.cos(a1)*r,y+Math.sin(a1)*r]],d+.05,glass)}
  for(let i=0;i<8;i++){const a=i/8*TAU+.2;ft(G,F,[[s,y],[s+Math.cos(a)*r+.07,y+Math.sin(a)*r],[s+Math.cos(a)*r-.07,y+Math.sin(a)*r]],d+.1,stone)}};
const nrm=(a,b,c)=>{const ux=b[0]-a[0],uy=b[1]-a[1],uz=b[2]-a[2],vx=c[0]-a[0],vy=c[1]-a[1],vz=c[2]-a[2];let x=uy*vz-uz*vy,y=uz*vx-ux*vz,z=ux*vy-uy*vx;const l=Math.hypot(x,y,z)||1;return[x/l,y/l,z/l]};
const triH=(G,a,b,c,col,hx,hy,hz)=>{let n=nrm(a,b,c);if(n[0]*hx+n[1]*hy+n[2]*hz<0)n=[-n[0],-n[1],-n[2]];G.tri(a,b,c,n,col)};
const quadH=(G,a,b,c,d,col,hx,hy,hz)=>{triH(G,a,b,c,col,hx,hy,hz);triH(G,a,c,d,col,hx,hy,hz)};
const ppyr=(G,x,y,z,hw,h,rot,c)=>{const co=Math.cos(rot),si=Math.sin(rot),q=[[-hw,-hw],[hw,-hw],[hw,hw],[-hw,hw]].map(([a,d])=>[x+a*co-d*si,y,z+a*si+d*co]),ap=[x,y+h,z];for(let i=0;i<4;i++){const a=q[i],b=q[(i+1)%4],mx=(a[0]+b[0])/2-x,mz=(a[2]+b[2])/2-z;triH(G,a,ap,b,c,mx,.6,mz)}};
/* cone over any ring (small tower tops), apex at the ring centre */
const cone=(G,ring,y,h,c)=>{let mx=0,mz=0;for(const p of ring){mx+=p[0];mz+=p[1]}mx/=ring.length;mz/=ring.length;const ap=[mx,y+h,mz];for(let i=0;i<ring.length;i++){const a=ring[i],b=ring[(i+1)%ring.length];triH(G,[a[0],y,a[1]],ap,[b[0],y,b[1]],c,(a[0]+b[0])/2-mx,.6,(a[1]+b[1])/2-mz)}};
const polyArea=p=>Math.abs(areaOf(p));
const capTiers=(G,b,h,col)=>{const t=b.tiers&&b.tiers.at(-1);if(!t)return;for(const s of t.s){const r=s[0];if(!r||r.length<3||polyArea(r)>150||polyArea(r)<6)continue;cone(G,r,t.y1,h,C(col))}};
/* best axis-aligned-to-th rectangle inside a polygon: centre, half length (along th), half width */
const rectFit=(poly,th)=>{let x0=1e9,x1=-1e9,z0=1e9,z1=-1e9,vx=0,vz=0;for(const p of poly){x0=Math.min(x0,p[0]);x1=Math.max(x1,p[0]);z0=Math.min(z0,p[1]);z1=Math.max(z1,p[1]);vx+=p[0];vz+=p[1]}vx/=poly.length;vz/=poly.length;
  const c=Math.cos(th),s=Math.sin(th),cand=[[vx,vz],[(x0+x1)/2,(z0+z1)/2]];for(const a of[.25,.5,.75])for(const d of[.25,.5,.75])cand.push([x0+(x1-x0)*a,z0+(z1-z0)*d]);
  let best=null;for(const[cx,cz]of cand){if(!insideP(poly,cx,cz))continue;const ext=(dx,dz)=>{let t=0;while(t<80&&insideP(poly,cx+dx*t,cz+dz*t))t+=.5;return t-.5};let hl=Math.min(ext(c,s),ext(-c,-s)),hw=Math.min(ext(-s,c),ext(s,-c));
    for(let k=0;k<16;k++){const ok=[[1,1],[1,-1],[-1,1],[-1,-1],[1,0],[-1,0],[0,1],[0,-1]].every(([a,d])=>insideP(poly,cx+c*hl*a-s*hw*d,cz+s*hl*a+c*hw*d));if(ok)break;hl*=.93;hw*=.93}
    if(hl>2.5&&hw>1.8&&(!best||hl*hw>best.hl*best.hw))best={cx,cz,hl,hw,th}}return best};
const longAxis=poly=>{let m=0,th=0;for(const e of eds(poly))if(e.L>m){m=e.L;th=Math.atan2(e.uz,e.ux)}return th};
/* gable roof prism over a fitted rectangle: ridge along th */
const gable=(G,R,y,rise,rc,ec)=>{const c=Math.cos(R.th),s=Math.sin(R.th),P=(a,b,yy)=>[R.cx+c*a-s*b,yy,R.cz+s*a+c*b],hl=R.hl,hw=R.hw,rcC=C(rc),ecC=C(ec||rc);
  const A=P(-hl,-hw,y),B=P(hl,-hw,y),D2=P(hl,hw,y),E2=P(-hl,hw,y),r0=P(-hl,0,y+rise),r1=P(hl,0,y+rise);
  quadH(G,A,B,r1,r0,rcC,-s,1,c);quadH(G,E2,D2,r1,r0,rcC,s,1,-c);triH(G,A,r0,E2,ecC,-c,0,-s);triH(G,B,r1,D2,ecC,c,0,s)};
/* tile skirt (mansard-like hip) around a roof ring */
const skirt=(G,poly,y,run,rise,col)=>{const o=inset(poly,run);if(!o)return;const n=poly.length,cc=C(col);for(let i=0;i<n;i++){const j=(i+1)%n,a=poly[i],b=poly[j],mx=(a[0]+b[0])/2,mz=(a[1]+b[1])/2;quadH(G,[a[0],y,a[1]],[b[0],y,b[1]],[o[j][0],y+rise,o[j][1]],[o[i][0],y+rise,o[i][1]],cc,mx-(o[i][0]+o[j][0])/2,run/rise,mz-(o[i][1]+o[j][1])/2)}fillR(G,[o],y+rise,cc,false)};
const pickFront=(E,pref)=>{let best=null;for(const e of E){if(e.L<5||nc(e.mx,e.mz))continue;if(!okP(e.mx+e.nx*3,e.mz+e.nz*3))continue;let sc;if(pref)sc=(e.nx*pref[0]+e.nz*pref[1])*14+Math.min(e.L,28)*.4;else{const r=roadNear(e.mx+e.nx*5,e.mz+e.nz*5,60,true);sc=-(r?r.d:70)+Math.min(e.L,26)*.6}if(!best||sc>best.sc)best={e,sc}}return best&&best.e};
const wallH=(b,F)=>b.roof-F.g;
const steps=(G,F,w,d0)=>{if(!fok(F,0,d0+1.2))return;fb(G,F,0,d0+.5,F.g-.35,w,.55,1.2,'#cfc5ae');fb(G,F,0,d0+1.3,F.g-.35,w+.8,.3,1,'#c2b8a1')};
const eaveBrackets=(G,E,y,col,pitch)=>{for(const e of E){if(e.L<5)continue;const n=Math.floor(e.L/pitch);for(let k=0;k<n;k++){const u=(k+.5)/n*e.L-e.L/2,x=e.mx+e.ux*u+e.nx*.45,z=e.mz+e.uz*u+e.nz*.45;if(!okP(x+e.nx*.6,z+e.nz*.6))continue;box(G,x,y-.9,z,.22,.9,.9,C(col),Math.atan2(e.uz,e.ux))}}};
const buttress=(G,E,y,hh,col,pitch,skipFront)=>{for(const e of E){if(e.L<8||e===skipFront)continue;const n=Math.floor(e.L/pitch);for(let k=0;k<=n;k++){const u=(k/n-.5)*(e.L-1.4),x=e.mx+e.ux*u+e.nx*.35,z=e.mz+e.uz*u+e.nz*.35;if(!okP(x+e.nx*.8,z+e.nz*.8))continue;const g=Y(x+e.nx*.8,z+e.nz*.8),rot=Math.atan2(e.uz,e.ux);box(G,x,g-.2,z,.7,y-g+.2-hh*.35,.7,C(col),rot);box(G,x+e.nx*.12,y-hh*.35-.2,z+e.nz*.12,.6,hh*.35,.5,C(col),rot)}}};
/* columned portico (Greek Revival / colonial) with a pediment */
const portico=(G,F,o)=>{const W=Math.min(o.w,F.L-1.2),D=o.d||3.2;if(W<4||![-W/2,0,W/2].every(s=>fok(F,s,D+.8)))return false;const y=F.g,H=o.H,wh=o.col,n=o.n;
  for(let k=0;k<n;k++){const s=(k/(n-1)-.5)*(W-1);if(o.sq)fb(G,F,s,D-.3,y,.7,H,.7,wh);else{const p=WP(F,s,D-.3,y);cyl(G,p[0],y,p[2],.4,.34,H,C(wh),10)}fb(G,F,s,D-.3,y-.15,1,.3,1,wh)}
  fb(G,F,0,D/2,y+H,W+.6,.7,D+.7,wh);fb(G,F,0,D/2,y-.45,W+1,.5,D+1.6,'#bdb3a2');
  if(o.ped){const yb=y+H+.7;const a=WP(F,-W/2-.3,D+.35,yb),b2=WP(F,W/2+.3,D+.35,yb),ap=WP(F,0,D+.35,yb+o.ped);G.tri(a,ap,b2,[F.nx,.15,F.nz],C(wh))}
  return true};
const crown=(G,ring,y,col)=>{const E=eds(ring),c=C(col);for(const e of E)if(e.L>2)box(G,e.mx+e.nx*.35,y-.3,e.mz+e.nz*.35,e.L+.7,.55,.9,c,Math.atan2(e.uz,e.ux))};
const topOf=b=>{const t=(b.tiers||[]).at(-1);if(t&&t.s&&t.s.length){let best=null,ba=0;for(const s of t.s){const r=s[0];if(!r||r.length<3)continue;const a=polyArea(r);if(a>ba){ba=a;best=r}}if(best)return{p:best,y:t.y1}}return{p:b.poly,y:b.roof}};
const sgn=(F,y,text,bg,fg,W)=>{const w=Math.min(W,F.L-1.2),h=Math.max(1,w/5.33),p=WP(F,0,.45,y);if(nc(p[0],p[2]))return;const m=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshLambertMaterial({map:signTex(text,bg,fg)}));m.position.set(p[0],y,p[2]);m.lookAt(p[0]+F.nx*5,y,p[2]+F.nz*5);scene.add(m)};
/* tower with belfry openings and a cone/pyramid cap */
const tower=(G,F,s,d,wd,hTop,o)=>{const c=WP(F,s,d+wd/2,0);if(![[-1,-1],[1,-1],[1,1],[-1,1]].every(([a,b])=>{const p=WP(F,s+a*wd/2,d+wd/2+b*wd/2+(b>0?.6:0),0);return okP(p[0],p[2])||insideP(o.poly,p[0],p[2])}))return false;
  const y0=F.g-.4;box(G,c[0],y0,c[2],wd,hTop-y0,wd,C(o.col),F.rot);box(G,c[0],hTop-.9,c[2],wd+.4,.9,wd+.4,C(o.trim),F.rot);
  const fr=[mkF(c[0]+F.nx*wd/2,c[2]+F.nz*wd/2,F.nx,F.nz,wd),mkF(c[0]+F.ux*wd/2,c[2]+F.uz*wd/2,F.ux,F.uz,wd),mkF(c[0]-F.ux*wd/2,c[2]-F.uz*wd/2,-F.ux,-F.uz,wd),mkF(c[0]-F.nx*wd/2,c[2]-F.nz*wd/2,-F.nx,-F.nz,wd)];
  for(const f of fr){f.g=F.g;const yb=hTop-4.2;farc(G,f,0,yb,1.5,3.1,.06,GLASS);farc(G,f,0,yb+.25,2,3.4,.03,o.trim);if(o.low)farc(G,f,0,F.g+3,.9,2.4,.06,GLASS)}
  ppyr(G,c[0],hTop,c[2],wd/2+.3,o.sp,F.rot,C(o.roof));return true};
const dome=(G,x,y,z,r,col,n=12,m=6)=>{const c=C(col);for(let j=0;j<m;j++){const a0=j/m*Math.PI/2,a1=(j+1)/m*Math.PI/2;for(let i=0;i<n;i++){const t0=i/n*TAU,t1=(i+1)/n*TAU,P=(a,t)=>[x+Math.cos(t)*Math.cos(a)*r,y+Math.sin(a)*r,z+Math.sin(t)*Math.cos(a)*r];const A=P(a0,t0),B=P(a0,t1),D=P(a1,t1),E2=P(a1,t0);quadH(G,A,B,D,E2,c,Math.cos((t0+t1)/2),Math.sin((a0+a1)/2),Math.sin((t0+t1)/2))}}};

/* ---- the 38b rose windows on the three churches I redo are replaced by mine ---- */
const REDO=/^(University Christian Church|University United Methodist Church|Saint Austin Catholic Church)$/;
for(const b of blds)if(REDO.test(b.name)){let x0=1e9,x1=-1e9,z0=1e9,z1=-1e9;for(const p of b.poly){x0=Math.min(x0,p[0]);x1=Math.max(x1,p[0]);z0=Math.min(z0,p[1]);z1=Math.max(z1,p[1])}
  for(const o of scene.children.slice())if(o.isMesh&&o.geometry&&o.geometry.type==='CircleGeometry'&&o.material&&o.material.map&&o.material.map.image&&o.material.map.image.width===256&&o.position.x>x0-6&&o.position.x<x1+6&&o.position.z>z0-6&&o.position.z<z1+6)scene.remove(o)}

/* ---- churches and religious buildings ---- */
const CH=[
 /* University Baptist, 22nd and Guadalupe: Spanish Colonial Revival, carved stone front on Guadalupe, no bell tower as built (1921, Kelsey) */
 [/^University Baptist Church$/,[1,0],(G,b,E,F)=>{const th=Math.atan2(F.nz,F.nx),R=rectFit(b.poly,th);const y=b.roof;let hw=F.L/2-.6;
   if(R){gable(G,R,y,Math.min(5.5,R.hw*.62),'#a5513a',STONE);hw=Math.min(R.hw,hw)}
   const rise=R?Math.min(5.5,R.hw*.62):3;
   /* mission-style stepped, scrolled parapet screen on the front wall */
   [[0,hw*.5,rise+2.6],[-hw*.72,hw*.46,rise*.62+1.3],[hw*.72,hw*.46,rise*.62+1.3],[-hw*.94,hw*.2,1.5],[hw*.94,hw*.2,1.5]].forEach(([s,w,h])=>{if(w>.4)fb(G,F,s,.3,y-.1,w*2,h,.6,STONE)});fb(G,F,0,.3,y+rise+2.5,1.3,.9,.9,STONE2);
   /* carved portal: pilasters, arched door, segmental pediment, scroll bands */
   if(fok(F,0,2.8)){const g=F.g;fb(G,F,0,.4,g-.2,7.4,7.6,.8,STONE);for(const s of[-3.2,3.2])fb(G,F,s,.85,g-.2,.8,7.6,.4,STONE2);farc(G,F,0,g,3.6,5.6,.83,STONE2);farc(G,F,0,g,2.6,5,.86,WOOD);
     fb(G,F,0,.6,g+7.4,8.4,.4,1.2,STONE2);ft(G,F,[[-3.7,g+7.8],[3.7,g+7.8],[0,g+9.2]],.82,STONE2);frose(G,F,0,y-2.2,1,.4);steps(G,F,7.6,.8)}
   for(const s of[-hw*.8,hw*.8])if(hw>6)flan(G,F,s,F.g+2.4,1.4,Math.max(3,(y-F.g)*.55),.07,GLASS)}],
 /* University United Methodist, 24th and Guadalupe: 1909 Frederick Mann, buff limestone, rounded arches, red tile roof with deep eaves; data already has the bell tower tier */
 [/^University United Methodist Church$/,[-1,0],(G,b,E,F)=>{capTiers(G,b,6.2,'#a5513a');
   if(fok(F,0,3.6)){const g=F.g;fb(G,F,0,1.4,g-.2,11,5.8,2.8,STONE2);fb(G,F,0,1.4,g+5.6,11.8,.45,3.2,'#c3b087');for(const s of[-3.6,0,3.6])farc(G,F,s,g,2.5,4.1,2.83,'#b9a67c');for(const s of[-3.6,0,3.6])farc(G,F,s,g,2,3.7,2.86,WOOD);
     for(const s of[-1.8,1.8])fb(G,F,s,1.4,g,.9,4.4,2.9,'#c9b78c');const a=WP(F,-5.9,3.2,g+6.05),b2=WP(F,5.9,3.2,g+6.05),ap=WP(F,0,3.2,g+7.6);G.tri(a,ap,b2,[F.nx,.2,F.nz],C('#a5513a'));steps(G,F,11.4,2.8);if(wallH(b,F)>10)frose(G,F,0,g+8.7,1.35,.2)}}],
 /* University Christian, University Ave: 1954 Robert L. White, fossil-bearing Texas limestone, relief carvings, slender spire (spire from 38b) */
 [/^University Christian Church$/,null,(G,b,E,F)=>{const R=rectFit(b.poly,Math.atan2(F.nz,F.nx));if(R)gable(G,R,b.roof,Math.min(4.2,R.hw*.5),'#8d9498','#d3cab1');
   if(fok(F,0,2.2)){const g=F.g;fb(G,F,0,.45,g,6.4,Math.min(11,wallH(b,F)),.9,'#ddd5bd');for(let k=-2;k<=2;k++)fb(G,F,k*.95,.95,g+1.2,.4,Math.min(8.4,wallH(b,F)-2.4),.12,'#bfb396');
     fq(G,F,-1.4,1.4,g,g+3.8,.93,WOOD);fb(G,F,0,1.6,g+4,4.4,.3,2.6,'#d9d4c8');frose(G,F,0,g+Math.min(9.4,wallH(b,F)-1.5),1.0,.93)}}],
 /* St. Austin Catholic, Guadalupe: original 1950s nave and limestone bell tower. */
 [/^Saint Austin Catholic Church$/,[1,0],(G,b,E)=>{
  const stone='#d7d0bd',joint='#b5ab97',roof='#a6a7a0',glass='#465458',cross='#3a3d3c';
  for(const e of E){
   const f=frame(e);
   fq(G,f,-e.L/2,e.L/2,b.base,b.roof,0,stone);
   for(let y=b.mid+.4;y<b.roof;y+=1.13)fb(G,f,0,.018,y,e.L,.031,.054,joint);
  }
  fillR(G,[b.poly],b.roof,C(roof),false);
  const front=E.find(e=>e.nx>.92&&e.mz>332&&e.L>9);
  if(front){
   const f=frame(front);
   const y=f.g;
   fq(G,f,-1.7,1.7,y+.18,y+3.84,.066,'#85796a');
   fq(G,f,-1.44,1.44,y+.25,y+3.56,.09,'#413c36');
   fb(G,f,0,.093,y+.25,.055,3.32,.037,'#938979');
   for(const u of[-3.2,3.2])fb(G,f,u,.095,y+1.7,.19,5.4,.078,cross);
   frose(G,f,0,y+9.5,.74,.078,glass,stone);
   fb(G,f,0,.13,y+7.55,.091,3.01,.046,cross);
   fb(G,f,0,.13,y+9.49,1.47,.083,.046,cross);
   fb(G,f,0,.47,y-.018,4.1,.11,1.08,stone);
  }
  const tower=b.tiers[0]?.s[0]?.[0];
  if(tower){
   for(const e of eds(tower)){
    const f=frame(e);
    fq(G,f,-e.L/2,e.L/2,b.base,b.top,0,stone);
    if(e.nx>.85){
     const y=b.top;
     fb(G,f,0,.09,y-6.7,.106,7.1,.092,cross);
     fb(G,f,0,.087,y-1.3,e.L*.94,.14,.089,cross);
    }else if(e.nz<-.85){
     const y=b.mid+4.5,ht=b.top-y-.68,width=e.L-.57;
     fq(G,f,-width/2,width/2,y,y+ht,.04,'#726456');
     for(let u=-width/2+.16;u<width/2;u+=.28)fb(G,f,u,.057,y,.055,ht,.09,'#504a41');
    }
   }
   fillR(G,[tower],b.top,C('#b0aa98'),false);
  }
 }],
 /* All Saints' Episcopal: 1899-1900 Gothic Revival, native limestone with smooth-stone trim, steep gables, lancets, slate roofs on tower and nave */
 [/^All Saints' Episcopal Church$/,null,(G,b,E,F)=>{capTiers(G,b,6.8,'#4d5258');const R=rectFit(b.poly,longAxis(b.poly));if(R)gable(G,R,b.roof,R.hw*1.05,'#4d5258','#cbbe9e');
   if(fok(F,0,2.4)){const g=F.g;fb(G,F,0,.35,g-.2,4.6,.5,.7,'#e6dcc2');flan(G,F,0,g,3.6,5.2,.7,'#e6dcc2');flan(G,F,0,g,2.6,4.3,.73,WOOD);for(const s of[-1.7,0,1.7])flan(G,F,s,g+6,1,s?3.2:4.2,.07,GLASS);steps(G,F,4.2,.7)}
   buttress(G,E,b.roof,1.8,'#bdb08f',4.4,F.e)}],
 /* Congregational Church of Austin: 1923 Hugo Kuehne, older stained glass reused; Gothic details are a guess */
 [/^Congregational Church of Austin$/,null,(G,b,E,F)=>{capTiers(G,b,5,'#8a5a40');if(fok(F,0,2.2)){const g=F.g;fb(G,F,0,.35,g-.2,4,.5,.7,'#e0d3b4');flan(G,F,0,g,3,4.6,.7,'#e0d3b4');flan(G,F,0,g,2.2,3.8,.73,WOOD);steps(G,F,3.8,.7)}buttress(G,E,b.roof,1.4,'#c9b99a',5,F.e)}],
 /* Texas Hillel (Topfer Center): 2006 Alterstudio, brick and Lueders limestone, three steel-clad boxes on San Antonio St, inscribed limestone slabs */
 [/^Texas Hillel Foundation$/,[-1,0],(G,b,E,F)=>{const g=F.g,B=[[-8.4,5.2,7.4],[-1.6,4.4,5.2],[6.4,6,6.4]];for(const[s,w,h]of B){if(!fok(F,s,3.2)||!fok(F,s-w/2,3)||!fok(F,s+w/2,3))continue;fb(G,F,s,1.4,g,w,Math.min(h,wallH(b,F)+1),2.8,'#7e868c');fb(G,F,s,1.4,g+Math.min(h,wallH(b,F)+1),w+.3,.3,3,'#6c7479');fq(G,F,s-.5,s+.5,g+1,g+Math.min(h,wallH(b,F)+1)-1.2,2.83,GLASS)}
   for(const s of[9.6,13]){if(F.L/2<Math.abs(s)+1.6)continue;fb(G,F,s,.18,g,3.2,2.6,.36,'#dccfae');for(let k=0;k<5;k++)fq(G,F,s-1.2,s+1.2,g+.5+k*.4,g+.55+k*.4,.38,'#a39673')}
   sgn(F,g+3.2,'TEXAS HILLEL','#dccfae','#4a3f2a',6)}],
 /* Church of Scientology of Austin, Guadalupe: 1970s building, reopened 2024 after a renovation: pale cladding, glass entry box (plain lettering only) */
 [/^Church of Scientology of Austin$/,[1,0],(G,b,E,F)=>{if(fok(F,0,3.6)){const g=F.g;fb(G,F,0,1.5,g-.2,7,5.4,3,'#cfcac0');fq(G,F,-2.9,2.9,g+.3,g+4.7,3.02,GLASS);fb(G,F,0,2.2,g+5.4,10,.4,4.4,'#e0dbcf');for(const s of[-1.4,1.4]){const p=WP(F,s,4.1,g);cyl(G,p[0],g,p[2],.12,.12,5.4,C('#8a8f92'),6)}steps(G,F,6,2.9)}
   for(let k=-3;k<=3;k++){if(F.L<18)break;if(k===0)continue;fb(G,F,k*2.6,.3,F.g,.35,wallH(b,F),.6,'#d4cfc3')}}],
 /* Nueces Mosque (Islamic center), Nueces: no source on form; small dome and a short minaret */
 [/^Nueces Mosque$/,null,(G,b,E,F)=>{let mx=0,mz=0;for(const p of b.poly){mx+=p[0];mz+=p[1]}mx/=b.poly.length;mz/=b.poly.length;if(insideP(b.poly,mx,mz)&&insideP(b.poly,mx+2.6,mz)&&insideP(b.poly,mx-2.6,mz)&&insideP(b.poly,mx,mz+2.6)&&insideP(b.poly,mx,mz-2.6)){cyl(G,mx,b.roof,mz,2.3,2.3,.9,C('#e9e3d3'),12);dome(G,mx,b.roof+.9,mz,2.2,'#e9e3d3')}
   const cn=b.poly.map(p=>[p,(p[0]+p[1]*.3)]).sort((a,c)=>c[1]-a[1]).find(q=>{const p=q[0],ux=mx-p[0],uz=mz-p[1],l=Math.hypot(ux,uz)||1,x=p[0]+ux/l*1.5,z=p[1]+uz/l*1.5;return insideP(b.poly,x,z)&&insideP(b.poly,x+.9,z)&&insideP(b.poly,x-.9,z)&&insideP(b.poly,x,z+.9)&&insideP(b.poly,x,z-.9)});
   if(cn){const p=cn[0],ux=mx-p[0],uz=mz-p[1],l=Math.hypot(ux,uz)||1,x=p[0]+ux/l*1.5,z=p[1]+uz/l*1.5,y=b.roof;box(G,x,y,z,1.3,7.4,1.3,C('#efe9dc'));box(G,x,y+5.2,z,2,.35,2,C('#d9d3c0'));box(G,x,y+7.4,z,1.6,.3,1.6,C('#d9d3c0'));ppyr(G,x,y+7.7,z,.7,2.4,0,C('#3e7a66'))}}],
 /* University Avenue Church of Christ: plain brick meeting house with a columned porch (guess) */
 [/^University Avenue Church of Christ$/,null,(G,b,E,F)=>{const R=rectFit(b.poly,Math.atan2(F.nz,F.nx));if(R)gable(G,R,b.roof,Math.min(4.5,R.hw*.45),'#7a746c','#a45a40');portico(G,F,{w:9,H:5.4,n:4,col:'#f4f0e6',ped:1.6,d:3})}],
 /* LDS institute, San Antonio: low brick building with a small white steeple (guess) */
 [/^The Church of Jesus Christ of Latter-day Saints$/,[1,0],(G,b,E,F)=>{const R=rectFit(b.poly,longAxis(b.poly));if(R)gable(G,R,b.roof,Math.min(3,R.hw*.5),'#6a5a50','#a99882');let mx=0,mz=0;for(const p of b.poly){mx+=p[0];mz+=p[1]}mx/=b.poly.length;mz/=b.poly.length;if(insideP(b.poly,mx,mz)&&insideP(b.poly,mx+1.5,mz+1.5)&&insideP(b.poly,mx-1.5,mz-1.5)){box(G,mx,b.roof,mz,2.4,4.5,2.4,C('#f1ede4'));ppyr(G,mx,b.roof+4.5,mz,1.5,5.6,0,C('#f1ede4'))}}],
 /* St. Martin's Evangelical Lutheran, 15th: brick Gothic with a front tower (form is a guess) */
 [/^St\. Martin's/,null,(G,b,E,F)=>{const R=rectFit(b.poly,Math.atan2(F.nz,F.nx));if(R)gable(G,R,b.roof,Math.min(6,R.hw*.7),'#5f5a56','#9d553b');tower(G,F,-Math.min(F.L/2-3.6,8),.3,5,b.roof+9,{col:'#9d553b',trim:'#d9cfba',roof:'#5f5a56',sp:8,low:1,poly:b.poly});
   if(fok(F,3,2)){const g=F.g;flan(G,F,3,g,3,5,.2,'#d9cfba');flan(G,F,3,g,2.2,4.3,.23,WOOD)}}],
 /* Neill-Cochran House Museum: 1855 Abner Cook, Greek Revival; front piers and low roof are a guess */
 [/^Neill.Cochran/,null,(G,b,E,F)=>{const R=rectFit(b.poly,longAxis(b.poly));if(R)gable(G,R,b.roof,R.hw*.28,'#6a5f58','#e8dcc0');portico(G,F,{w:7,H:6.2,n:4,sq:1,col:'#f1ead8',d:2.8})}]
];
function saintAustinSchool(b){
 const G=gO(b.cx,b.cz),cream='#d4c7ae',trim='#a9a396',glass='#536f70',dark='#555c5d';
 const renderLevel=(rings,y0,y1,color,glazing)=>{
  for(const e of eds(rings[0])){
   const f=frame(e),half=e.L/2;
   fq(G,f,-half,half,y0,y1,0,color);
   if(e.L<5)continue;
   const count=Math.max(1,Math.round(e.L/3.05)),bay=e.L/count;
   const width=Math.min(bay*.64,1.75),height=(y1-y0)*.66;
   for(let bayIndex=0;bayIndex<count;bayIndex++){
    const offset=-half+bay*(bayIndex+.5),corner=e.nx>.9&&e.mz<284&&bayIndex===0;
    const bottom=y0+(y1-y0)*.19;
    if(corner){
     fq(G,f,offset-bay*.49,offset+bay*.49,y0+.035,y1-.035,.045,'#445557');
     fq(G,f,offset-bay*.43,offset+bay*.43,y0+.13,y1-.12,.052,glazing);
     fb(G,f,offset,.056,y0+.06,.059,y1-y0-.12,.029,dark);
     continue;
    }
    fq(G,f,offset-width*.58,offset+width*.58,bottom-.075,bottom+height+.075,.035,'#8f8070');
    fq(G,f,offset-width/2,offset+width/2,bottom,bottom+height,.053,glazing);
    fb(G,f,offset,.058,bottom,.046,height,.023,dark);
   }
   fb(G,f,0,.085,y1-.12,e.L+.05,.11,.17,trim);
  }
 };
 const levels=3;
 for(let i=0;i<levels;i++){
  const y0=b.mid+(b.roof-b.mid)*i/levels,y1=b.mid+(b.roof-b.mid)*(i+1)/levels;
  renderLevel([b.poly,...b.holes],y0,y1,cream,i===0?'#476061':glass);
 }
 for(const e of eds(b.poly)){
  const f=frame(e);
  fq(G,f,-e.L/2,e.L/2,b.base,b.mid,0,'#b1a893');
 }
 fillR(G,[b.poly,...b.holes],b.roof,C('#acac9f'),false);
 for(const [i,tier] of b.tiers.entries())for(const rings of tier.s){
  renderLevel(rings,tier.y0,tier.y1,i===0?cream:'#666c68',glass);
  fillR(G,rings,tier.y1,C(i===0?'#a6a39a':'#747b78'),false);
 }
 const court=(cx,cz,y,w,l,screen)=>{
  const angle=.083,c=Math.cos(angle),s=Math.sin(angle);
  const part=(u,d,h,width,height,depth,color)=>box(G,cx+u*c+d*s,y+h,cz-u*s+d*c,
   width,height,depth,C(color),-angle);
  part(0,0,.015,w,.042,l,screen?'#6e7a75':'#8c9a75');
  const ink=screen?'#a05a47':'#c2bca1';
  for(const u of[-w/2+.56,w/2-.56])part(u,0,.059,.083,.012,l-1.12,ink);
  for(const d of[-l/2+.56,0,l/2-.56])part(0,d,.059,w-1.06,.012,.083,ink);
  if(screen){
   const iron='#424b4a';
   for(const u of[-w/2,w/2]){
    for(const d of[-l/2,-l/4,0,l/4,l/2])part(u,d,.04,.16,3.48,.16,iron);
    for(const h of[1.13,3.37])part(u,0,h,.102,.13,l+.12,iron);
   }
   for(const d of[-l/2,l/2]){
    part(0,d,1.13,w+.12,.13,.102,iron);
    part(0,d,3.37,w+.12,.13,.102,iron);
    part(0,d,.04,.15,3.49,.15,iron);
   }
  }else{
   for(const [u,d,col] of [[-2.2,-2.4,'#c68d4f'],[2.3,-2.4,'#9a584c'],[2.3,2.2,'#bc8353']])
    part(u,d,.065,4.21,.021,4.24,col);
  }
 };
 court(-273.4,280.9,b.top,12.2,20.8,true);
 court(-273.2,303.9,b.roof,13.2,14.5,false);
 const face=eds(b.poly).find(e=>e.nx>.9&&e.L>26&&e.mz<283);
 if(face){
  const f=frame(face,-7.5);
  sgn(f,b.tiers[0].y1-1.15,'ST. AUSTIN CHURCH & SCHOOL','#d4c7ae','#695744',11.25);
 }
}

const REL=[];
const saintAustin=blds.find(b=>b.name==='Saint Austin Catholic School'&&b.tiers.length===2);
if(saintAustin){saintAustinSchool(saintAustin);REL.push(saintAustin.name);}
for(const[re,pref,fn]of CH)for(const b of blds){if(!re.test(b.name||'')||trisN()>BUDGET)continue;try{const E=eds(b.poly),e=pickFront(E,pref);if(!e)continue;const F=frame(e),G=gO(b.cx,b.cz);F.e=e;fn(G,b,E,F);REL.push(b.name)}catch(err){console.warn('38c',b.name,err)}}

/* Parker House, 2404 Rio Grande. The 2018 survey shows a three-arch
   brick porch below the upper gallery, with a red tile dormer above. */
{
 const b=blds.find(b=>b.name==='Parker House');
 const e=b&&pickFront(eds(b.poly),[1,0]);
 if(e&&e.nx>.7){
  const F=frame(e),G=gO(b.cx,b.cz),width=Math.min(11.9,e.L-.24),depth=2.15,bay=width/3;
  const floor=F.g+.51,deck=floor+3.35,eave=b.tiles[0]?.e||b.roof;
  const brick='#c2a177',cap='#d4c09a',cream='#e1d6b8';
  fb(G,F,0,depth/2,floor-.26,width+.16,.26,depth,cap);
  fb(G,F,0,depth/2,deck-.18,width+.22,.26,depth+.24,cap);
  fb(G,F,0,depth/2,eave-.48,width+.36,.26,depth+.4,cream);
  for(const u of[-1.5,-.5,.5,1.5])fb(G,F,u*bay,depth,floor,.55,deck-floor,.52,brick);
  for(const u of[-bay,0,bay]){
   const radius=(bay-.54)/2,spring=deck-radius-.29;
   const h=x=>spring+Math.sqrt(Math.max(0,radius*radius-x*x));
   for(let i=0;i<18;i++){
    const x0=-radius+2*radius*i/18,x1=-radius+2*radius*(i+1)/18;
    quadH(G,WP(F,u+x0,depth+.25,h(x0)),WP(F,u+x0,depth+.25,deck),
      WP(F,u+x1,depth+.25,deck),WP(F,u+x1,depth+.25,h(x1)),C(brick),F.nx,0,F.nz);
   }
   if(u!==0){
    fb(G,F,u,depth,floor+.82,bay-.55,.08,.12,cream);
    for(let s=-bay/2+.48;s<bay/2-.38;s+=.27)fb(G,F,u+s,depth,floor,.061,.85,.07,cream);
   }
  }
  for(const u of[-1.5,-.5,.5,1.5])fb(G,F,u*bay,depth-.08,deck,.21,eave-deck-.39,.22,cap);
  fb(G,F,0,depth-.08,deck+.96,width,.095,.12,cream);
  for(let u=-width/2+.23;u<width/2-.15;u+=.24)fb(G,F,u,depth-.08,deck,.064,.98,.074,cream);
  for(let i=0;i<3;i++)fb(G,F,0,depth+.27+i*.3,floor-.16*(i+1),1.95,.16,.44,cap);
  const dormerY=eave+.7;
  fb(G,F,0,-2.43,dormerY,2.83,1.62,1.52,brick);
  for(const u of[-.57,.57])fq(G,F,u-.39,u+.39,dormerY+.29,dormerY+1.31,-1.63,GLASS);
  const D={cx:F.x-F.nx*2.4,cz:F.z-F.nz*2.4,hl:1.63,hw:1.1,th:F.rot};
  gable(G,D,dormerY+1.48,.56,'#944e40',cap);
  REL.push(b.name);
 }
}

/* ---- chapter houses: roof and porch by the facade style 30-world gave them (styles are guesses; see the evidence file) ---- */
for(const b of blds){if(!b.house||(b.gname&&GREEK_NEW.has(b.gname))||trisN()>BUDGET)continue;if(b.tiles&&b.tiles.length)continue;const A=polyArea(b.poly);if(A<150||A>2200)continue;try{const E=eds(b.poly),e=pickFront(E,null);if(!e)continue;const F=frame(e),G=gO(b.cx,b.cz),y=b.roof,R=rectFit(b.poly,longAxis(b.poly));const st=b.st;
  if(st==='greek'||st==='greekW'){if(R)gable(G,R,y,Math.max(1.6,R.hw*.38),'#4e4a47',st==='greekW'?'#f6f3ec':'#a35a44');const H=Math.min(6.4,Math.max(3.4,y-F.g-1.2));portico(G,F,{w:Math.min(11,F.L-1.5),H,n:4,col:'#f7f4ec',ped:1.4,d:2.8});if(R&&R.hl>4&&insideP(b.poly,R.cx+1.5,R.cz))box(G,R.cx+Math.cos(R.th)*R.hl*.5,y+R.hw*.2,R.cz+Math.sin(R.th)*R.hl*.5,1.1,2.6,1.1,C('#8a5b43'),R.th)}
  else if(st==='tudor'){if(R)gable(G,R,y,R.hw*.95,'#4a3b32','#efe5cd');const w=Math.min(6,F.L-2);ft(G,F,[[-w/2,y],[w/2,y],[0,y+w*.55]],.1,'#efe5cd');ft(G,F,[[-w/2+.2,y+.1],[w/2-.2,y+.1],[0,y+w*.5]],.14,'#4a3426');ft(G,F,[[-w/2+.7,y+.25],[w/2-.7,y+.25],[0,y+w*.44]],.18,'#efe5cd');if(R&&insideP(b.poly,R.cx,R.cz))box(G,R.cx,y+R.hw*.4,R.cz,1.3,4,1.3,C('#8a5b43'),R.th)}
  else if(st==='med'){skirt(G,b.poly,y,Math.min(2.4,Math.sqrt(A)*.12),1.9,'#b0563f');if(fok(F,0,.4)){const g=F.g;farc(G,F,0,g,3,4.2,.1,'#f3ead6');farc(G,F,0,g,2.3,3.8,.14,WOOD)}}
  else if(st==='modH'){for(const q of E)if(q.L>3)box(G,q.mx+q.nx*.3,y,q.mz+q.nz*.3,q.L+1,.32,1.3,C('#d8d5cf'),Math.atan2(q.uz,q.ux));if(fok(F,0,2.2)){const g=F.g;fb(G,F,0,1.1,g+3.4,6,.3,2.2,'#cfcac0');for(const s of[-2.6,2.6]){const p=WP(F,s,2,g);cyl(G,p[0],g,p[2],.1,.1,3.4,C('#4a4f54'),6)}}}
  REL.push(b.name)}catch(err){console.warn('38c house',b.name,err)}}

/* ---- newer towers: crowns and plain lettering on the ones 38b skipped ---- */
const TW=[[/^21 Rio$/,'#8c9498','#6b7378','21 RIO','#3a4046','#ffffff'],[/^The Quarters (Sterling|Grayson) House$/,'#e8e1d2',null,'THE QUARTERS','#7a3b2c','#f2e8d4'],[/^Torre Student Living$/,'#c9a27a',null,'TORRE','#8a4a32','#f4ebdb'],[/^Signature 1909$/,'#bda78f',null,'SIGNATURE 1909','#6a4a34','#f4ebdb'],[/^Union on San Antonio$/,'#3b4a56','#6b7378','UNION ON SAN ANTONIO','#2f4650','#ffffff']];
for(const[re,cc,mech,txt,bg,fg]of TW)for(const b of blds){if(!re.test(b.name||'')||window.__WC_SKIP.has(b.name)||trisN()>BUDGET)continue;try{const t=topOf(b),G=gO(b.cx,b.cz);crown(G,t.p,t.y,cc);if(mech&&polyArea(t.p)>400){let mx=0,mz=0;for(const p of t.p){mx+=p[0];mz+=p[1]}mx/=t.p.length;mz/=t.p.length;if([[3,2],[-3,2],[3,-2],[-3,-2]].every(([a,d])=>insideP(t.p,mx+a,mz+d)))box(G,mx,t.y,mz,6,2.4,4,C(mech))}
  const E=eds(b.poly),e=pickFront(E,null);if(e){const F=frame(e);sgn(F,Math.min(t.y-2.4,F.g+9),txt,bg,fg,13)}}catch(err){console.warn('38c tower',b.name,err)}}

for(const g of GM.values())addG(g,mats.r);
window.__w2=REL;
}
