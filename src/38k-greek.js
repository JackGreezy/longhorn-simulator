/* ---------- 38k: chapter houses. Each house gets its own overlay shell (colour, windows, door, porch, roof) on its mapped footprint.
   Roof forms and colours, yards and pools come from public-domain USGS NAIP aerials; wall colour, columns and shutters are per-house guesses
   unless data-prep/greek-houses.md says otherwise (no facade photo could be fetched for most). 11-houses.js has already lowered each generic box to
   eave height and forced a plain wall style, so the shell below sits 9 cm outside it. Buildings are found at runtime by HOUSES (a point inside). ---------- */
{try{
const hyp=Math.hypot,CH=new Map(),gG=(x,z)=>{const k=Math.floor(x/250)+'|'+Math.floor(z/250);let g=CH.get(k);if(!g){g=new Geo();CH.set(k,g)}return g};
const sub=(a,b)=>[a[0]-b[0],a[1]-b[1],a[2]-b[2]],crs=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
/* triangle with a facing hint: swap winding when the computed normal points against `face` */
function tri3(G,a,b,c,col,face){let n=crs(sub(b,a),sub(c,a));const l=hyp(n[0],n[1],n[2]);if(l<1e-9)return;n=[n[0]/l,n[1]/l,n[2]/l];if(n[0]*face[0]+n[1]*face[1]+n[2]*face[2]<0){[b,c]=[c,b];n=[-n[0],-n[1],-n[2]]}G.tri(a,b,c,n,col)}
const quad3=(G,a,b,c,d,col,face)=>{tri3(G,a,b,c,col,face);tri3(G,a,c,d,col,face)};
const HX=s=>C(s);
const ok=(x,z)=>free(x,z)&&!onRoadAt(x,z,.3);
const pip=(x,z,p)=>insideP(p,x,z);
const GR={'Sigma Alpha Mu':'ΣΑΜ','Kappa Kappa Gamma':'ΚΚΓ','Alpha Phi':'ΑΦ','Alpha Delta Pi':'ΑΔΠ','Alpha Xi Delta':'ΑΞΔ','Alpha Epsilon Phi':'ΑΕΦ','Alpha Chi Omega':'ΑΧΩ','Delta Gamma':'ΔΓ','Kappa Delta':'ΚΔ','Beta Upsilon Chi':'ΒΥΧ','Delta Delta Delta':'ΔΔΔ','Kappa Alpha Theta':'ΚΑΘ','Pi Beta Phi':'ΠΒΦ','Delta Sigma Phi':'ΔΣΦ','Delta Tau Delta':'ΔΤΔ','Delta Upsilon':'ΔΥ','Kappa Alpha Order':'ΚΑ','Kappa Sigma':'ΚΣ','Phi Gamma Delta':'ΦΓΔ','Phi Kappa Psi':'ΦΚΨ','Phi Kappa Sigma':'ΦΚΣ','Pi Kappa Alpha':'ΠΚΑ','Sigma Phi Epsilon':'ΣΦΕ'};
/* spec: w wall, t trim, r roof, rt hip|gable|flat, st storeys, f front side hint (N/S/E/W or auto), cols portico columns, sh shutter colour, pk small gable entry, hd hedge, ch chimney, lawn */
const SP={
 'Sigma Alpha Mu':{w:'#d6c5a2',t:'#f3eee2',r:'#6a625b',rt:'hip',st:2,f:'S',pk:1,hd:1,lawn:1,lot:'N'},
 'Kappa Kappa Gamma':{w:'#efe2c8',t:'#fbf6ea',r:'#b4563d',rt:'hip',st:3,f:'W',hd:1},
 'Alpha Phi':{w:'#cdb89a',t:'#f1ebdd',r:'#6d6e70',rt:'hip',st:3,f:'N',hd:1},
 'Alpha Delta Pi':{w:'#dacfb7',t:'#f4efe4',r:'#5d5c5d',rt:'hip',st:2,f:'S',cols:4,hd:1},
 'Alpha Xi Delta':{w:'#e9e3d3',t:'#ffffff',r:'#7f93a0',rt:'hip',st:2,f:'S',cols:4,hd:1,lawn:1},
 'Alpha Epsilon Phi':{w:'#e8d7b9',t:'#faf5e8',r:'#c4704a',rt:'hip',st:2,f:'E',hd:1},
 'Alpha Chi Omega':{w:'#d9ccb1',t:'#f4efe2',rt:'flat',st:3,f:'S',hd:1},
 'Delta Gamma':{w:'#e6ddcd',t:'#faf6ec',rt:'flat',st:3,f:'W',hd:1},
 'Kappa Delta':{w:'#ddd1b9',t:'#f7f2e6',rt:'flat',st:3,f:'S',hd:1},
 'Beta Upsilon Chi':{w:'#e9e5db',t:'#ffffff',rt:'flat',st:3,f:'W'},
 'Delta Delta Delta':{w:'#eae1d0',t:'#ffffff',r:'#6e6f73',rt:'hip',st:2,f:'S',cols:4,hd:1,lawn:1},
 'Kappa Alpha Theta':{w:'#e1b3b1',t:'#faf3ec',r:'#707070',rt:'gable',st:2,f:'S',hd:1},
 'Pi Beta Phi':{w:'#e0d9ca',t:'#fbf7ee',r:'#abafb1',rt:'hip',st:3,f:'W',hd:1},
 'Delta Sigma Phi':{w:'#c9a27a',t:'#f1ead9',r:'#585d62',rt:'hip',st:2,f:'S',pk:1,hd:1},
 'Delta Tau Delta':{w:'#d8cdb8',t:'#f4efe4',rt:'flat',st:3,f:'S'},
 'Delta Upsilon':{w:'#cdb896',t:'#f1ead9',r:'#7a5b4a',rt:'hip',st:2,f:'W',pk:1},
 'Kappa Alpha Order':{w:'#f2efe6',t:'#ffffff',r:'#777a7e',rt:'gable',st:2,f:'E',cols:4},
 'Kappa Sigma':{w:'#c0a07c',t:'#f1ead9',r:'#7b8087',rt:'hip',st:2,f:'S',pk:1,hd:1},
 'Phi Gamma Delta':{w:'#d8c9b0',t:'#f4efe2',rt:'flat',st:3,f:'S'},
 'Phi Kappa Psi':{w:'#e2d0b0',t:'#fbf6ea',r:'#b5603f',rt:'hip',st:3,f:'S',cols:4},
 'Phi Kappa Sigma':{w:'#e6d9bf',t:'#fbf6ea',r:'#b9573f',rt:'hip',st:2,f:'S',pk:1},
 'Pi Kappa Alpha':{w:'#b86d48',t:'#f4efe4',r:'#4d4f58',rt:'hip',st:3,f:'S',pk:1,hd:1},
 'Sigma Phi Epsilon':{w:'#caa982',t:'#f1ead9',r:'#62656a',rt:'hip',st:2,f:'E',pk:1}};
const SIDE={N:[0,-1],S:[0,1],E:[1,0],W:[-1,0]};
const DK=HX('#2a2f36'),DOOR=HX('#3a2a22'),GRN=HX('#43713a'),GRN2=HX('#35602f'),WALK=HX('#c7c0b2'),STEP=HX('#cfc8ba'),WOOD=HX('#7a5a3c');
let nH=0;
for(const h of HOUSES){const b=h.b,s=SP[h.n];if(!b||!s||!b.poly||b.g38k||GREEK_NEW.has(h.n))continue;b.g38k=1;
 const G=gG(b.cx,b.cz),P=b.poly,n=P.length,SH=3.1,F0=b.mid+.25,top=b.roof,wc=HX(s.w),tc=HX(s.t);
 const edges=[];for(let i=0;i<n;i++){const a=P[i],c=P[(i+1)%n],L=hyp(c[0]-a[0],c[1]-a[1]);if(L<1.2)continue;const ux=(c[0]-a[0])/L,uz=(c[1]-a[1])/L;let nx=uz,nz=-ux;const mx=(a[0]+c[0])/2,mz=(a[1]+c[1])/2;if(pip(mx+nx*.6,mz+nz*.6,P)){nx=-nx;nz=-nz}edges.push({a,c,L,ux,uz,nx,nz,mx,mz,at:(t,o=0)=>[a[0]+ux*t+nx*o,a[1]+uz*t+nz*o]})}
 /* front edge: hinted side, else the longest edge nearest a road */
 let fe=null,best=-1e9;const hint=SIDE[s.f];for(const e of edges){if(e.L<6)continue;let sc=e.L*.3;if(hint)sc+=(e.nx*hint[0]+e.nz*hint[1])*40;else{const r=roadNear(e.mx+e.nx*6,e.mz+e.nz*6,40);sc-=r?r.d:40}if(sc>best){best=sc;fe=e}}
 if(!fe)continue;
 const gnd=(e,t,o)=>{const p=e.at(t,o);return Y(p[0],p[1])};
 /* 1. wall shell: plain colour, plinth, floor bands, windows, shutters */
 for(const e of edges){let lo=1e9;for(let k=0;k<=Math.max(2,e.L/2|0);k++){lo=Math.min(lo,gnd(e,e.L*k/Math.max(2,e.L/2|0),.3))}lo-=.3;const N=[e.nx,0,e.nz],o=.09,A=e.at(0,o),B=e.at(e.L,o);
  quad3(G,[A[0],lo,A[1]],[B[0],lo,B[1]],[B[0],top,B[1]],[A[0],top,A[1]],wc,N);
  const ph=Math.max(0,F0-lo+.35),A2=e.at(0,o+.04),B2=e.at(e.L,o+.04);quad3(G,[A2[0],lo,A2[1]],[B2[0],lo,B2[1]],[B2[0],lo+ph,B2[1]],[A2[0],lo+ph,A2[1]],tc.clone().multiplyScalar(.82),N);
  for(let f=1;f<s.st;f++){const y=F0+f*SH-.12;quad3(G,[A2[0],y,A2[1]],[B2[0],y,B2[1]],[B2[0],y+.22,B2[1]],[A2[0],y+.22,A2[1]],tc,N)}
  if(s.rt==='flat'){const A3=e.at(-.15,.25),B3=e.at(e.L+.15,.25);quad3(G,[A3[0],top-.5,A3[1]],[B3[0],top-.5,B3[1]],[B3[0],top+.45,B3[1]],[A3[0],top+.45,A3[1]],tc,N)}
  if(e.L<3.4)continue;const nb=Math.floor(e.L/3.3);
  for(let k=0;k<nb;k++){const t=(k+.5)*e.L/nb;if(e===fe&&Math.abs(t-e.L/2)<1.7)continue;
   for(let f=0;f<s.st;f++){const y0=F0+f*SH+.8,gy=gnd(e,t,.3);if(gy>y0-.2)continue;const w=.55,h=1.55,p0=e.at(t-w,o+.03),p1=e.at(t+w,o+.03),q0=e.at(t-w+.1,o+.05),q1=e.at(t+w-.1,o+.05);
    quad3(G,[p0[0],y0-.08,p0[1]],[p1[0],y0-.08,p1[1]],[p1[0],y0+h+.08,p1[1]],[p0[0],y0+h+.08,p0[1]],tc,N);
    quad3(G,[q0[0],y0,q0[1]],[q1[0],y0,q1[1]],[q1[0],y0+h,q1[1]],[q0[0],y0+h,q0[1]],DK,N);
    if(s.sh){for(const sg of[-1,1]){const u0=e.at(t+sg*(w+.1),o+.06),u1=e.at(t+sg*(w+.5),o+.06);quad3(G,[u0[0],y0,u0[1]],[u1[0],y0,u1[1]],[u1[0],y0+h,u1[1]],[u0[0],y0+h,u0[1]],HX(s.sh),N)}}}}}
 /* 2. roof: hip or gable on the biggest rectangle that fits in the footprint; the rest stays the flat generic roof with a parapet band */
 if(s.rt!=='flat'){let Lm=0,th=0;for(const e of edges)if(e.L>Lm){Lm=e.L;th=Math.atan2(e.uz,e.ux)}
  const cs=Math.cos(th),sn=Math.sin(th),U=(x,z)=>x*cs+z*sn,V=(x,z)=>-x*sn+z*cs;let u0=1e9,u1=-1e9,v0=1e9,v1=-1e9;for(const p of P){u0=Math.min(u0,U(p[0],p[1]));u1=Math.max(u1,U(p[0],p[1]));v0=Math.min(v0,V(p[0],p[1]));v1=Math.max(v1,V(p[0],p[1]))}
  const W=(u,v)=>[u*cs-v*sn,u*sn+v*cs];const bad=(side)=>{let m=0;for(let k=0;k<=12;k++){const t=k/12;const q=side===0?W(u0+.3,v0+(v1-v0)*t):side===1?W(u1-.3,v0+(v1-v0)*t):side===2?W(u0+(u1-u0)*t,v0+.3):W(u0+(u1-u0)*t,v1-.3);if(!pip(q[0],q[1],P))m++}return m};
  for(let it=0;it<80;it++){const bs=[0,1,2,3].map(bad);const mx=Math.max(...bs);if(mx<=1||u1-u0<5||v1-v0<5)break;const i=bs.indexOf(mx);if(i===0)u0+=.6;else if(i===1)u1-=.6;else if(i===2)v0+=.6;else v1-=.6}
  const su=u1-u0,sv=v1-v0;if(su>5&&sv>5){const ov=.45,rise=Math.min(su,sv)/2*.55,y0=top,y1=top+rise,col=HX(s.r);const cu=(u0+u1)/2,cv=(v0+v1)/2,alongU=su>=sv,hw=Math.min(su,sv)/2;
   const E=(u,v,y)=>{const q=W(u,v);return[q[0],y,q[1]]};const up=[0,1,0];
   const eu0=u0-ov,eu1=u1+ov,ev0=v0-ov,ev1=v1+ov,hl=Math.max(0,(alongU?su:sv)/2-hw);
   if(s.rt==='hip'){const r0=alongU?[cu-hl,cv]:[cu,cv-hl],r1=alongU?[cu+hl,cv]:[cu,cv+hl],yr=y1+rise*.05;
    const c1=E(eu0,ev0,y0-.2),c2=E(eu1,ev0,y0-.2),c3=E(eu1,ev1,y0-.2),c4=E(eu0,ev1,y0-.2),R0=E(r0[0],r0[1],yr),R1=E(r1[0],r1[1],yr);
    if(alongU){quad3(G,c1,c2,R1,R0,col,up);quad3(G,c3,c4,R0,R1,col,up);tri3(G,c4,c1,R0,col,up);tri3(G,c2,c3,R1,col,up)}
    else{quad3(G,c2,c3,R1,R0,col,up);quad3(G,c4,c1,R0,R1,col,up);tri3(G,c1,c2,R0,col,up);tri3(G,c3,c4,R1,col,up)}
   }
   else{/* gable: ridge along the long axis, triangular end walls in the wall colour with a trim line */
    const c1=E(eu0,ev0,y0-.2),c2=E(eu1,ev0,y0-.2),c3=E(eu1,ev1,y0-.2),c4=E(eu0,ev1,y0-.2);
    if(alongU){const m1=E(eu0,cv,y1),m2=E(eu1,cv,y1);quad3(G,c1,c2,m2,m1,col,up);quad3(G,c3,c4,m1,m2,col,up);
     for(const[u,sg]of[[u0+.05,-1],[u1-.05,1]]){const a=E(u,v0+.05,y0),b2=E(u,v1-.05,y0),c=E(u,cv,y1-.3),N2=[Math.cos(th)*sg,0,Math.sin(th)*sg];tri3(G,a,b2,c,wc,N2);const a2=E(u+sg*.03,v0+.5,y0),b3=E(u+sg*.03,v1-.5,y0),c5=E(u+sg*.03,cv,y1-.8);tri3(G,a2,b3,c5,tc,N2)}}
    else{const m1=E(cu,ev0,y1),m2=E(cu,ev1,y1);quad3(G,c2,c3,m2,m1,col,up);quad3(G,c4,c1,m1,m2,col,up);
     for(const[v,sg]of[[v0+.05,-1],[v1-.05,1]]){const a=E(u0+.05,v,y0),b2=E(u1-.05,v,y0),c=E(cu,v,y1-.3),N2=[-Math.sin(th)*sg,0,Math.cos(th)*sg];tri3(G,a,b2,c,wc,N2)}}}
   /* fascia */
   for(const[p,q]of[[[eu0,ev0],[eu1,ev0]],[[eu1,ev0],[eu1,ev1]],[[eu1,ev1],[eu0,ev1]],[[eu0,ev1],[eu0,ev0]]]){const a=W(p[0],p[1]),c=W(q[0],q[1]),l=hyp(c[0]-a[0],c[1]-a[1]);box(G,(a[0]+c[0])/2,y0-.45,(a[1]+c[1])/2,l,.3,.14,tc,Math.atan2(c[1]-a[1],c[0]-a[0]))}
   if(s.ch||s.rt==='hip'){const q=W(cu+(alongU?su*.22:0),cv+(alongU?0:sv*.22));if(pip(q[0],q[1],P))box(G,q[0],y0,q[1],1,rise+1.1,1,HX('#8a5b43'),th)}}
  for(const e of edges){if(e.L<4)continue;const A3=e.at(-.1,.12),B3=e.at(e.L+.1,.12);quad3(G,[A3[0],top-.25,A3[1]],[B3[0],top-.25,B3[1]],[B3[0],top+.3,B3[1]],[A3[0],top+.3,A3[1]],tc,[e.nx,0,e.nz])}}
 /* 3. entrance on the front edge: door, steps, then a portico (columns, entablature, pediment) or a small gabled porch */
 {const e=fe,t=e.L/2,dp=e.at(t,.14),gy=gnd(e,t,.5),dh=2.3;
  const C0=e.at(t-.6,.14),C1=e.at(t+.6,.14),N=[e.nx,0,e.nz];quad3(G,[C0[0],F0,C0[1]],[C1[0],F0,C1[1]],[C1[0],F0+dh,C1[1]],[C0[0],F0+dh,C0[1]],DOOR,N);
  const stairs=Math.max(0,Math.round((F0-gy)/.17));for(let k=0;k<Math.min(stairs,6);k++){const p=e.at(t,.9+k*.32);if(ok(p[0],p[1]))box(G,p[0],gy-.1,p[1],2.2,F0-.17*k-gy+.0,.34,STEP,Math.atan2(e.uz,e.ux))}
  const dep=2.6,mid=e.at(t,dep/2+.1);
  if(s.cols&&ok(mid[0],mid[1])&&ok(e.at(t,dep)[0],e.at(t,dep)[1])){const H=SH*Math.min(s.st,2)-.35,wd=Math.min(9,e.L-2),rot=Math.atan2(e.uz,e.ux);
   for(let k=0;k<s.cols;k++){const u=t-wd/2+wd*k/(s.cols-1),p=e.at(u,dep-.4),y=Y(p[0],p[1]);cyl(G,p[0],Math.min(y,F0-.1)-.1,p[1],.3,.27,F0+H-Math.min(y,F0-.1)+.1,tc,10)}
   const pc=e.at(t,dep/2+.1);box(G,pc[0],F0+H,pc[1],wd+1,.55,dep+.2,tc,rot);box(G,pc[0],F0-.15,pc[1],wd+.8,.25,dep+.1,STEP,rot);
   const pa=e.at(t-wd/2-.5,dep+.05),pb=e.at(t+wd/2+.5,dep+.05),pm=e.at(t,dep+.05),pw=e.at(t,.05);const y=F0+H+.55;
   tri3(G,[pa[0],y,pa[1]],[pb[0],y,pb[1]],[pm[0],y+1.5,pm[1]],tc,N);
   const sa=e.at(t-wd/2-.5,.1),sb=e.at(t+wd/2+.5,.1);quad3(G,[sa[0],y,sa[1]],[pa[0],y,pa[1]],[pm[0],y+1.5,pm[1]],[pw[0],y+1.5,pw[1]],HX(s.r||'#777'),[0,1,0]);quad3(G,[sb[0],y,sb[1]],[pw[0],y+1.5,pw[1]],[pm[0],y+1.5,pm[1]],[pb[0],y,pb[1]],HX(s.r||'#777'),[0,1,0])}
  else if(s.pk&&ok(mid[0],mid[1])){const rot=Math.atan2(e.uz,e.ux);for(const sg of[-1,1]){const p=e.at(t+sg*1.2,1.5);if(ok(p[0],p[1]))cyl(G,p[0],Math.min(Y(p[0],p[1]),F0)-.1,p[1],.11,.1,F0+2.7-Math.min(Y(p[0],p[1]),F0),tc,6)}
   const pc=e.at(t,.9),y=F0+2.7;box(G,pc[0],y,pc[1],3.4,.2,2,HX(s.r||'#777'),rot);const pa=e.at(t-1.7,1.9),pb=e.at(t+1.7,1.9),pm=e.at(t,1.9);tri3(G,[pa[0],y+.2,pa[1]],[pb[0],y+.2,pb[1]],[pm[0],y+1.0,pm[1]],tc,N)}
  /* walk and hedge row out on the lawn */
  const wlk=[];for(let k=0;k<=4;k++){const d=2.6+k*1.6,p=e.at(t,d),q0=e.at(t-.7,d),q1=e.at(t+.7,d);wlk.push([q0,q1,Y(p[0],p[1])+.05])}
  for(let k=0;k<4;k++)if(ok(e.at(t,3)[0],e.at(t,3)[1])&&wlk[k][0]&&ok((wlk[k][0][0]+wlk[k+1][0][0])/2,(wlk[k][0][1]+wlk[k+1][0][1])/2))quad3(G,[wlk[k][0][0],wlk[k][2],wlk[k][0][1]],[wlk[k+1][0][0],wlk[k+1][2],wlk[k+1][0][1]],[wlk[k+1][1][0],wlk[k+1][2],wlk[k+1][1][1]],[wlk[k][1][0],wlk[k][2],wlk[k][1][1]],WALK,[0,1,0]);
  if(s.hd){for(let u=1.5;u<e.L-1.5;u+=1.3){if(Math.abs(u-t)<(s.cols?3.6:2.2))continue;const p=e.at(u,s.cols?3.4:1.9);if(!ok(p[0],p[1])||!ok(e.at(u,3.4)[0],e.at(u,3.4)[1]))continue;const y=Y(p[0],p[1]);cyl(G,p[0],y-.1,p[1],.55,.45,1.0,(u*7|0)%3?GRN:GRN2,6)}}
  /* plain Greek letters over the door, light sign plate */
  const gl=GR[h.n];if(gl){const m=new T.Mesh(new T.PlaneGeometry(Math.max(1.6,gl.length*.8),.8),new T.MeshLambertMaterial({map:signTex(gl,'#efe8d8','#2b2f3a'),side:T.DoubleSide}));const sp=e.at(t,s.cols?.2:.2);m.position.set(sp[0]+e.nx*.2,F0+dh+.75,sp[1]+e.nz*.2);m.rotation.y=Math.atan2(e.nx,e.nz);scene.add(m)}}
 nH++}
/* Sigma Alpha Mu: north surface lot (stall lines and a few cars), small front lawn to the SW; the OSM basketball pitch south of the house is not a court (see greek-houses.md) */
{const sam=HOUSES.find(h=>h.n==='Sigma Alpha Mu');if(sam&&!GREEK_NEW.has('Sigma Alpha Mu')){const b=sam.b,G=gG(b.cx,b.cz),cars=['#1f2023','#c9c9c6','#5a6168','#7a1f22','#e0ded8'];let k=0;
 for(let x=b.cx-18;x<b.cx+16;x+=2.7){const z=b.cz-22,zz=b.cz-24;if(!ok(x,z)||!ok(x,zz)||pip(x,z,b.poly))continue;const y=Y(x,z)+.04;box(G,x,y,z-2.4,.08,.02,4.2,HX('#e8e6df'),0);if(k++%2===0&&k<9)box(G,x+1.35,y+.05,z-.2,1.8,1.15,4.2,HX(cars[k%5]),0)}}}
for(const g of CH.values())addG(g,mats.r);
console.log('38k greek houses drawn',nH)}catch(e){console.warn('38k greek skipped',e)}}
