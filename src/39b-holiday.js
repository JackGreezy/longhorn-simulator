/* ---------- holiday decorations, Nov 24 to Dec 25 (Austin date). Built lazily on the first tick inside the window; see data-prep/holiday.md.
   Call holidayTick(dt) from the main loop. HOLIDAY.on: true forces on, false forces off, null follows the calendar. ---------- */
const HOLIDAY={on:null};
let holG=null,holU=null,holChk=0,holHat=null,holTry=0;
function holIsOn(){
 if(HOLIDAY.on===true||HOLIDAY.on===false)return HOLIDAY.on;
 try{const md=austinDate().ds.slice(5);return md>='11-24'&&md<='12-25'}catch(e){const d=new Date(),md=String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');return md>='11-24'&&md<='12-25'}
}
function holidayTick(dt){
 try{
  if((holChk-=dt)<=0){holChk=1.5;const on=holIsOn();
   if(on&&!holG&&holTry<2){holTry++;try{holBuild()}catch(e){console.warn('holiday build failed',e)}}
   if(holG)holG.visible=on;
   if(holHat)holHat.visible=on;
   else if(on&&holTry<50){holTry+=.02;try{if(typeof BEVO!=='undefined'&&BEVO&&BEVO.head){holHat=holMakeHat();BEVO.head.add(holHat)}}catch(e){}}
  }
  if(holG&&holG.visible&&holU){holU.uT.value+=dt;holU.uN.value=typeof NIGHT!=='undefined'?NIGHT.value:0;holU.uCalm.value=calm?1:0;
   holU.uScale.value=ren.domElement.height/(2*Math.tan(cam.fov*Math.PI/360))}
 }catch(e){}
}
function holMakeHat(){
 const g=new T.Group(),red=new T.MeshLambertMaterial({color:'#c62828'}),wh=new T.MeshLambertMaterial({color:'#f5f5f0'});
 const cone=new T.Mesh(new T.ConeGeometry(.15,.4,10),red);cone.position.set(0,.2,0);cone.rotation.x=-.35;
 const brim=new T.Mesh(new T.TorusGeometry(.15,.05,6,12),wh);brim.rotation.x=Math.PI/2;
 const pom=new T.Mesh(new T.SphereGeometry(.06,8,6),wh);pom.position.set(0,.37,-.14);
 g.add(cone,brim,pom);g.position.set(0,.34,-.08);return g;
}
function holBuild(){
 let s=991;const r=()=>(s=(s*16807)%2147483647)/2147483647,rr=(a,b)=>a+(b-a)*r();
 const PAL={or:[1,.46,.08],wh:[1,.93,.78],rd:[1,.14,.12],gr:[.25,1,.4],bl:[.35,.65,1],gd:[1,.78,.28],sv:[.85,.95,1]};
 const UT=[PAL.or,PAL.wh],MULTI=[PAL.rd,PAL.gr,PAL.gd,PAL.bl,PAL.wh],WARM=[PAL.wh,PAL.gd],COOL=[PAL.bl,PAL.sv];
 const bulbs=[],wires=[],gP=[],cP=[],hP=[[],[],[],[]];
 const bulb=(x,y,z,c,sz=1)=>bulbs.push(x,y,z,c[0],c[1],c[2],sz,r());
 const wire=(a,b)=>wires.push(a[0],a[1],a[2],b[0],b[1],b[2]);
 const GW=ways.filter(w=>w.name==='Guadalupe Street'&&w.cls==='r'),GS=[];
 for(const w of GW)for(let i=0;i+1<w.p.length;i++)GS.push([w.p[i][0],w.p[i][1],w.p[i+1][0],w.p[i+1][1]]);
 const gNear=(x,z)=>{let best=[1e9,0,0];for(const q of GS){const dx=q[2]-q[0],dz=q[3]-q[1],L=dx*dx+dz*dz||1e-9,t=clamp(((x-q[0])*dx+(z-q[1])*dz)/L,0,1),px=q[0]+dx*t,pz=q[1]+dz*t,d=Math.hypot(x-px,z-pz);if(d<best[0])best=[d,px,pz]}return best};
 const inCorr=(x,z)=>z>-500&&z<262&&gNear(x,z)[0]<26;
 const BOX=new T.BoxGeometry(1,1,1),TOR=new T.TorusGeometry(.34,.09,5,9),CONE=new T.ConeGeometry(1,1,10),CYLG=new T.CylinderGeometry(1,1,1,8),SP=new T.SphereGeometry(1,6,4);
 const star=(()=>{const sh=new T.Shape();for(let i=0;i<10;i++){const a=Math.PI/2+i*Math.PI/5,rad=i%2?.2:.5;i?sh.lineTo(Math.cos(a)*rad,Math.sin(a)*rad):sh.moveTo(Math.cos(a)*rad,Math.sin(a)*rad)}sh.closePath();const g=new T.ExtrudeGeometry(sh,{depth:.08,bevelEnabled:false});g.translate(0,0,-.04);return g})();
 const bx=(P,x,y,z,w,h,d,col,ry=0,rz=0)=>P.push([BOX,M(x,y,z,w,h,d,0,ry,rz),col]);
 const sph=(P,x,y,z,rad,col)=>P.push([SP,M(x,y,z,rad),col]);
 const bow=(P,x,y,z,ry,sc=1)=>{P.push([BOX,M(x,y,z,.2*sc,.1*sc,.06*sc,0,ry,.55),'#c62828'],[BOX,M(x,y,z,.2*sc,.1*sc,.06*sc,0,ry,-.55),'#c62828'],[BOX,M(x,y,z,.08*sc,.08*sc,.08*sc,0,ry,0),'#8e1b1b'])};
 const pick2=(a)=>a[Math.floor(r()*a.length)];
 /* string of lights along a sagging span */
 const span=(a,b,sag,pal,step=.45,wireOn=true)=>{const L=Math.hypot(b[0]-a[0],b[2]-a[2]),n=Math.max(2,Math.round(L/step));let pv=null;
  for(let i=0;i<=n;i++){const u=i/n,p=[lerp(a[0],b[0],u),lerp(a[1],b[1],u)-sag*4*u*(1-u),lerp(a[2],b[2],u)];if(i%1===0)bulb(p[0],p[1]-.07,p[2],pal[i%pal.length],1);if(wireOn&&pv&&i%3===0||(wireOn&&pv&&i===n)){wire(pv,p)}if(i%3===0||i===n)pv=p}};
 /* lit tree canopy, trunk spiral */
 const lightTree=(t,pal,n)=>{const h=t[2],R=t[4],y0=Y(t[0],t[1]),cy=y0+h*.62,rr=R*.84,ry=h*.3;
  for(let k=0;k<n;k++){const u=(k+.5)/n,phi=Math.acos(1-1.5*u),a=k*2.399+t[0];bulb(t[0]+Math.cos(a)*Math.sin(phi)*rr,cy+Math.cos(phi)*ry,t[1]+Math.sin(a)*Math.sin(phi)*rr,pal[k%pal.length],1)}
  for(let k=0;k<12;k++){const a=k*1.1,y=y0+.4+k*(h*.34)/12;bulb(t[0]+Math.cos(a)*.5,y,t[1]+Math.sin(a)*.5,pal[(k+1)%pal.length],.9)}};
 /* ground helpers */
 const nearW=(x,z,rad)=>ways.filter(w=>w.cls==='r'&&w.p.some(p=>Math.abs(p[0]-x)<rad+80&&Math.abs(p[1]-z)<rad+80));
 const lamps=window.__lamps||[];
 const findSpot=(tx,tz,rad,treeD=6,stepM=2.5)=>{const W=nearW(tx,tz,rad),c=[];
  for(let a=-rad;a<=rad;a+=stepM)for(let b=-rad;b<=rad;b+=stepM){const x=tx+a,z=tz+b;if(Math.hypot(a,b)>rad)continue;
   if(!free(x,z)||!free(x+3,z)||!free(x-3,z)||!free(x,z+3)||!free(x,z-3))continue;
   if(inTrees.some(q=>Math.abs(q[0]-x)<treeD&&Math.abs(q[1]-z)<treeD&&Math.hypot(q[0]-x,q[1]-z)<treeD))continue;
   if(lamps.some(q=>Math.hypot(q[0]-x,q[1]-z)<2.2))continue;
   let ok=true;for(const w of W){for(let i=0;i+1<w.p.length;i++){if(segDist(x,z,[w.p[i][0],w.p[i][1],w.p[i+1][0],w.p[i+1][1]])[0]<w.w/2+3){ok=false;break}}if(!ok)break}
   if(ok)c.push([Math.hypot(a,b),x,z])}
  c.sort((p,q)=>p[0]-q[0]);return c.length?[c[0][1],c[0][2]]:null};
 /* decorated tree: trunk, tiers, ornaments, star, lights, presents */
 const xtree=(P,x,z,H,pal,orn,gifts=true)=>{const y=Y(x,z),tiers=[[.36,.4],[.28,.34],[.2,.28],[.12,.22]],gr=['#1d5a2b','#236633','#2a7439','#2f7d3f'];let y0=H*.08;
  P.push([CYLG,M(x,y+H*.05,z,H*.035,H*.1,H*.035),'#5a3a1e']);
  tiers.forEach((t,i)=>{const hh=H*t[1],rad=H*t[0]*(1.05-i*.04),yy=y+y0;P.push([CONE,M(x,yy+hh/2,z,rad,hh,rad),gr[i]]);t.y0=y0;t.h=hh;t.r=rad;y0+=hh*.62});
  const top=y0+H*.18;P.push([star,M(x,y+top+H*.03,z,H*.09,H*.09,H*.09),'#ffd24a']);bulb(x,y+top+H*.03,z,PAL.gd,3.5);
  for(let k=0;k<Math.round(H*3.2);k++){const t=tiers[Math.floor(r()*4)],f=.12+r()*.78,rad=t.r*(1-f)*.96+.05,a=r()*TAU;sph(P,x+Math.cos(a)*rad,y+t.y0+f*t.h,z+Math.sin(a)*rad,H*.018+.07,orn[k%orn.length])}
  for(let k=0;k<Math.round(H*19);k++){const t=tiers[k%4],f=.08+((k*.618)%1)*.84,rad=t.r*(1-f)+.12,a=k*2.4;bulb(x+Math.cos(a)*rad,y+t.y0+f*t.h,z+Math.sin(a)*rad,pal[k%pal.length],1)}
  if(gifts)for(let k=0;k<5;k++){const a=k*1.3+.4,d=H*.3+r()*H*.08,w=H*(.07+r()*.04);bx(P,x+Math.cos(a)*d,y+w/2,z+Math.sin(a)*d,w,w,w,orn[k%orn.length],a);bx(P,x+Math.cos(a)*d,y+w/2,z+Math.sin(a)*d,w*1.04,w*.16,w*1.04,'#f2e6c9',a);bx(P,x+Math.cos(a)*d,y+w/2,z+Math.sin(a)*d,w*.16,w*1.04,w*1.04,'#f2e6c9',a)}
 };
 const ORN=['#c62828','#d9a521','#2d6bd0','#bf5700','#f2f2f2'];
 /* ---- 1. Guadalupe oaks (UT Longhorn Lights, burnt orange and white), then warmer strings further north ---- */
 {const c=inTrees.filter(t=>t[1]>-500&&t[1]<262&&t[2]>=6&&gNear(t[0],t[1])[0]<24);
  const a=c.filter(t=>t[1]>-185).sort((p,q)=>q[2]*q[4]-p[2]*p[4]).slice(0,26),b=c.filter(t=>t[1]<=-185&&gNear(t[0],t[1])[0]<18).sort((p,q)=>q[2]*q[4]-p[2]*p[4]).slice(0,16);
  for(const t of a)lightTree(t,UT,Math.round(70+t[4]*12));for(const t of b)lightTree(t,WARM,Math.round(50+t[4]*8))}
 /* ---- 2. lamp posts: wrapped garland, wreath, bow, star or snowflake ---- */
 {let cand=lamps.filter(p=>inCorr(p[0],p[1])).slice(0,84);
  const tw=near(2.6,-17.4),tx=tw?tw.x:2.6,tz=tw?tw.z:-17.4;
  cand=cand.concat(lamps.filter(p=>Math.hypot(p[0]-tx,p[1]-tz)<90&&!cand.includes(p)).slice(0,26));
  cand.forEach((p,i)=>{const x=p[0],z=p[1],y=Y(x,z),G=inCorr(x,z)?gNear(x,z):null;let nx,nz;if(G){const d=Math.hypot(G[1]-x,G[2]-z)||1;nx=(G[1]-x)/d;nz=(G[2]-z)/d}else{const a=r()*TAU;nx=Math.cos(a);nz=Math.sin(a)}
   const P=G?gP:cP,ry=Math.atan2(nx,nz),tg=Math.atan2(-nz,nx);
   P.push([CYLG,M(x,y+1.9,z,.2,1.6,.2),'#235f2e']);
   P.push([TOR,M(x+nx*.32,y+3.0,z+nz*.32,1,1,1,0,ry,0),'#1f6a30']);bow(P,x+nx*.4,y+2.68,z+nz*.4,ry,1.2);
   bx(P,x+nx*.4,y+3.55,z+nz*.4,.8,.05,.05,'#444',ry+Math.PI/2);
   if(i%2){P.push([star,M(x+nx*.8,y+3.55,z+nz*.8,.8,.8,.8,0,tg,0),'#f5c542']);bulb(x+nx*.8,y+3.55,z+nz*.8,PAL.gd,2)}
   else{for(let k=0;k<3;k++)P.push([BOX,M(x+nx*.8,y+3.55,z+nz*.8,.9,.07,.05,0,tg,k*Math.PI/3),'#e8f2ff']);bulb(x+nx*.8,y+3.55,z+nz*.8,PAL.sv,2)}
   for(let k=0;k<10;k++){const a=k*1.5+i;bulb(x+Math.cos(a)*.26,y+1.1+k*.16,z+Math.sin(a)*.26,MULTI[k%5],.8)}
   for(let k=0;k<6;k++){const a=k*TAU/6;bulb(x+nx*.32-nz*Math.cos(a)*.34,y+3.0+Math.sin(a)*.34,z+nz*.32+nx*Math.cos(a)*.34,k%2?PAL.rd:PAL.wh,.8)}
  })}
 /* ---- 3. storefront eaves and canopy trim on Guadalupe ---- */
 {const E=[];for(const b of blds){if(Math.abs(b.cx+235)>110||b.cz<-500||b.cz>262)continue;
   b.poly.forEach((a,i)=>{const c=b.poly[(i+1)%b.poly.length],L=Math.hypot(c[0]-a[0],c[1]-a[1]);if(L<6)return;const nx=(c[1]-a[1])/L,nz=-(c[0]-a[0])/L,mx=(a[0]+c[0])/2,mz=(a[1]+c[1])/2,G=gNear(mx,mz);if(G[0]>26||G[0]<7)return;
    const d=Math.hypot(G[1]-mx,G[2]-mz)||1;if(((G[1]-mx)*nx+(G[2]-mz)*nz)/d<.7)return;E.push({a,c,L,nx,nz,mx,mz})})}
  E.sort((p,q)=>q.L-p.L);
  for(const e of E.slice(0,34)){const o=.18,y=Y(e.mx,e.mz),A=[e.a[0]+e.nx*o,e.a[1]+e.nz*o],B=[e.c[0]+e.nx*o,e.c[1]+e.nz*o],n=Math.max(1,Math.round(e.L/3));
   const yt=y+3.45;span([A[0],yt,A[1]],[B[0],yt,B[1]],0,WARM,.6,true);
   for(let k=0;k<n;k++){const u0=k/n,u1=(k+1)/n,p0=[lerp(A[0],B[0],u0),Y(lerp(A[0],B[0],u0),lerp(A[1],B[1],u0))+3.1,lerp(A[1],B[1],u0)],p1=[lerp(A[0],B[0],u1),Y(lerp(A[0],B[0],u1),lerp(A[1],B[1],u1))+3.1,lerp(A[1],B[1],u1)];span(p0,p1,.4,MULTI,.45,true)}
   const ry=Math.atan2(e.nx,e.nz);for(let k=0;k<Math.floor(e.L/7);k++){const u=(k+.5)/Math.floor(e.L/7),x=lerp(A[0],B[0],u),z=lerp(A[1],B[1],u);bow(gP,x,Y(x,z)+3.5,z,ry,1.5);gP.push([BOX,M(x,Y(x,z)+3.0,z,.5,.02,.02,0,ry,0),'#1f6a30'])}
   for(let k=0;k<=n;k++){const u=k/n,x=lerp(A[0],B[0],u),z=lerp(A[1],B[1],u);gP.push([CYLG,M(x,Y(x,z)+3.58,z,.07,.18,.07),'#1f6a30'])}}}
 /* ---- 4. South Mall oaks, Speedway oaks ---- */
 {const sm=inTrees.filter(t=>Math.abs(t[0])<60&&t[1]>120&&t[1]<262&&t[2]>=7).sort((p,q)=>q[2]*q[4]-p[2]*p[4]).slice(0,10);for(const t of sm)lightTree(t,UT,Math.round(70+t[4]*12));
  const SW=ways.filter(w=>w.name==='Speedway'&&w.cls==='p'),sd=t=>{let m=1e9;for(const w of SW)for(let i=0;i+1<w.p.length;i++)m=Math.min(m,segDist(t[0],t[1],[w.p[i][0],w.p[i][1],w.p[i+1][0],w.p[i+1][1]])[0]);return m};
  const sp=inTrees.filter(t=>t[1]>-250&&t[1]<300&&t[0]>150&&t[0]<260&&t[2]>=7&&sd(t)<12).slice(0,12);for(const t of sp)lightTree(t,WARM,Math.round(50+t[4]*8))}
 /* ---- 5. big tree near the Tower steps, tree at the Texas Union, tree at the Co-op, West Mall inclusive display ---- */
 {const p=findSpot(8,80,46,7);if(p){xtree(cP,p[0],p[1],14,UT,ORN);}
  const u=findSpot(-150,-47,36,6);if(u)xtree(cP,u[0],u[1],9,UT,['#bf5700','#f2f2f2','#d9a521']);
  const co=findSpot(-236,-12,26,5);if(co)xtree(cP,co[0],co[1],8,MULTI,ORN);
  /* West Mall: menorah (electric), a winter-solstice snowflake lantern, and a blue and silver tree */
  const wm=findSpot(-130,32,30,5);
  if(wm){const x=wm[0],z=wm[1],y=Y(x,z),S=1.7;bx(cP,x,y+.1,z,3.4*S/1.7*1.0,.2,.8,'#c9a227');cP.push([CYLG,M(x,y+.5,z,.09,.6,.09),'#c9a227']);bx(cP,x,y+.85,z,2.9,.08,.12,'#c9a227');
   for(let i=-4;i<=4;i++){const h=i===0?1.25:.9,xx=x+i*.34;bx(cP,xx,y+.85+h/2,z,.08,h,.08,'#c9a227');bx(cP,xx,y+.85+h+.04,z,.12,.08,.12,'#e8d9a0');bulb(xx,y+.85+h+.2,z,PAL.gd,2.2)}
   cP.push([CYLG,M(x,y+1.7,z,.07,.8,.07),'#c9a227']);
   const q=findSpot(x+7,z+2,12,5);if(q){const y2=Y(q[0],q[1]);cP.push([CYLG,M(q[0],y2+1.6,q[1],.06,3.2,.06),'#8a8f99']);for(let k=0;k<3;k++)cP.push([BOX,M(q[0],y2+3.4,q[1],1.5,.09,.06,0,.3,k*Math.PI/3),'#dff0ff']);bulb(q[0],y2+3.4,q[1],PAL.sv,3.2);for(let k=0;k<6;k++){const a=k*Math.PI/3+.3;bulb(q[0]+Math.cos(a)*.75*Math.cos(.3),y2+3.4+Math.sin(a)*.75,q[1]-Math.cos(a)*.75*Math.sin(.3),COOL[k%2],1.2)}}
   const q2=findSpot(x-9,z-1,14,5);if(q2)xtree(cP,q2[0],q2[1],5.5,COOL,['#b9d6ff','#f2f2f2','#7aa7e8'],false)}}
 /* ---- 6. wreaths on chapter house doors ---- */
 {const WW=ways.filter(w=>w.cls==='r'||w.cls==='f'||w.cls==='p');
  for(const h of HOUSES){const b=h.b;if(!b||!b.poly)continue;let best=null;const near2=WW.filter(w=>w.p.some(p=>Math.abs(p[0]-h.x)<110&&Math.abs(p[1]-h.z)<110));
   b.poly.forEach((a,i)=>{const c=b.poly[(i+1)%b.poly.length],L=Math.hypot(c[0]-a[0],c[1]-a[1]);if(L<5)return;const nx=(c[1]-a[1])/L,nz=-(c[0]-a[0])/L,mx=(a[0]+c[0])/2,mz=(a[1]+c[1])/2;if(!free(mx+nx*2.5,mz+nz*2.5))return;
    let m=1e9;for(const w of near2)for(let j=0;j+1<w.p.length;j++){const q=w.p[j],q2=w.p[j+1];if(Math.abs(q[0]-mx)>70&&Math.abs(q2[0]-mx)>70)continue;m=Math.min(m,segDist(mx+nx*4,mz+nz*4,[q[0],q[1],q2[0],q2[1]])[0])}
    const sc=m-L*.05;if(!best||sc<best.sc)best={sc,nx,nz,mx,mz}});
   if(!best)continue;const P=hP[clamp(Math.floor((h.x+1300)/450),0,3)],{nx,nz,mx,mz}=best,x=mx+nx*.2,z=mz+nz*.2,y=Y(mx,mz),ry=Math.atan2(nx,nz);
   P.push([TOR,M(x,y+1.9,z,1.1,1.1,1.1,0,ry,0),'#1f6a30']);bow(P,x+nx*.05,y+1.55,z+nz*.05,ry,1.4);
   const tx=-nz,tz=nx;for(let k=0;k<8;k++){const u=(k/7-.5)*1.8;bulb(x+tx*u,y+2.6+Math.abs(u)*-.05,z+tz*u,MULTI[k%5],.7)}
   for(let k=0;k<5;k++){const a=k*1.26;bulb(x+tx*Math.cos(a)*.4+nx*.08,y+1.9+Math.sin(a)*.4,z+tz*Math.cos(a)*.4+nz*.08,k%2?PAL.rd:PAL.wh,.7)}}}
 /* ---- assemble: few merged meshes + one Points + one LineSegments ---- */
 const g=new T.Group();g.visible=false;
 for(const P of [gP,cP,...hP]){if(!P.length)continue;const m=new T.Mesh(merge(P),mats.r);m.castShadow=false;m.receiveShadow=true;g.add(m)}
 {const geo=new T.BufferGeometry(),n=bulbs.length/8,pos=new Float32Array(n*3),col=new Float32Array(n*4),sz=new Float32Array(n),ph=new Float32Array(n);
  for(let i=0;i<n;i++){const o=i*8;pos.set([bulbs[o],bulbs[o+1],bulbs[o+2]],i*3);col.set([bulbs[o+3],bulbs[o+4],bulbs[o+5],1],i*4);sz[i]=bulbs[o+6];ph[i]=bulbs[o+7]}
  geo.setAttribute('position',new T.BufferAttribute(pos,3));geo.setAttribute('aC',new T.BufferAttribute(col,4));geo.setAttribute('aS',new T.BufferAttribute(sz,1));geo.setAttribute('aP',new T.BufferAttribute(ph,1));
  holU={uN:{value:0},uT:{value:0},uScale:{value:800},uCalm:{value:calm?1:0}};
  const mat=new T.ShaderMaterial({uniforms:holU,transparent:true,depthWrite:false,
   vertexShader:`attribute vec4 aC;attribute float aS;attribute float aP;uniform float uN,uT,uScale,uCalm;varying vec3 vC;varying float vN;
void main(){vec4 mv=modelViewMatrix*vec4(position,1.);float d=-mv.z;float tw=mix(1.,.6+.4*sin(uT*(2.+aP*2.2)+aP*40.),1.-uCalm);float on=mix(.85,tw,uN);vC=aC.rgb*(.95+uN*.9)*on;vN=uN;
 gl_PointSize=clamp(aS*(.16+uN*.42)*uScale/max(d,1.),1.5,44.);gl_Position=(d>230.||d<.5)?vec4(2.,2.,2.,1.):projectionMatrix*mv;}`,
   fragmentShader:`varying vec3 vC;varying float vN;void main(){vec2 q=gl_PointCoord-.5;float d=length(q)*2.;if(d>1.)discard;float core=smoothstep(.6,.3,d);float halo=pow(1.-d,2.2)*vN;float a=clamp(core+halo*.85,0.,1.);gl_FragColor=vec4(mix(vC,vec3(1.),core*.4*vN),a);}`});
  const pts=new T.Points(geo,mat);pts.frustumCulled=false;pts.renderOrder=4;g.add(pts)}
 {const geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(wires,3));const l=new T.LineSegments(geo,new T.LineBasicMaterial({color:'#243326'}));l.frustumCulled=false;g.add(l)}
 scene.add(g);holG=g;
}
