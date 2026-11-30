/* ---------- 38p: hand-built local businesses outside West Campus (Scholz Garten, Texas Chili Parlor, Clay Pit, Old Bakery and Emporium, Waterloo Records).
   Each was built from a real exterior photo plus the USGS NAIP aerial; see data-prep/shops-C.md. Original drawing, plain lettering, no logos.
   Frames: fr(b,k) = the outward face of footprint edge k. e runs to the VIEWER'S RIGHT along the face (origin at the left end), d is metres out from the wall, y absolute.
   Mesh textures put image-left at e=0, so lettering always reads correctly from the street. ---------- */
const SHCW={ok:{},frames:{},tables:{}};
{
const Qd=(g,a,b,c,d,n,col,uv=[0,1,0,1])=>{const u=[b[0]-a[0],b[1]-a[1],b[2]-a[2]],v=[c[0]-a[0],c[1]-a[1],c[2]-a[2]],k=(u[1]*v[2]-u[2]*v[1])*n[0]+(u[2]*v[0]-u[0]*v[2])*n[1]+(u[0]*v[1]-u[1]*v[0])*n[2];k>=0?g.quad(a,b,c,d,n,col,...uv):g.quad(d,c,b,a,n,col,uv[1],uv[0],uv[2],uv[3])};
const inPoly=(x,z,p)=>{let c=false;for(let i=0,j=p.length-1;i<p.length;j=i++){const a=p[i],q=p[j];if((a[1]>z)!==(q[1]>z)&&x<(q[0]-a[0])*(z-a[1])/(q[1]-a[1])+a[0])c=!c}return c};
const fr=(b,k)=>{const N=b.poly.length,a=b.poly[k],c=b.poly[(k+1)%N],L=Math.hypot(c[0]-a[0],c[1]-a[1]),ux=(c[0]-a[0])/L,uz=(c[1]-a[1])/L,nx=uz,nz=-ux;
 return{b,k,a,c,L,n:[nx,nz],e:[-ux,-uz],rot:Math.atan2(-uz,-ux),at(e,d){return[c[0]-ux*e+nx*d,c[1]-uz*e+nz*d]},P(e,d,y){return[c[0]-ux*e+nx*d,y,c[1]-uz*e+nz*d]},V(e,d){return[-ux*e+nx*d,0,-uz*e+nz*d]}}};
/* edge whose outward normal best matches (wx,wz); among those, the longest */
const edgeBy=(b,wx,wz,minL)=>{let best=-1,bs=-1;const l=Math.hypot(wx,wz);for(let i=0;i<b.poly.length;i++){const f=fr(b,i);if(f.L<minL)continue;const dt=(f.n[0]*wx+f.n[1]*wz)/l;if(dt<.6)continue;const s=dt+f.L/100;if(s>bs){bs=s;best=i}}return best};
const R2=i=>{const s=Math.sin(i*12.9898)*43758.5453;return s-Math.floor(s)};
const rod=(g,a,b,r,col,n=4)=>{const d=[b[0]-a[0],b[1]-a[1],b[2]-a[2]],L=Math.hypot(d[0],d[1],d[2])||1,u=d.map(v=>v/L),s=Math.abs(u[1])>.9?[1,0,0]:[0,1,0];let p1=[u[1]*s[2]-u[2]*s[1],u[2]*s[0]-u[0]*s[2],u[0]*s[1]-u[1]*s[0]];const l1=Math.hypot(...p1)||1;p1=p1.map(v=>v/l1);const p2=[u[1]*p1[2]-u[2]*p1[1],u[2]*p1[0]-u[0]*p1[2],u[0]*p1[1]-u[1]*p1[0]];
 const o=(t,B)=>[B[0]+(p1[0]*Math.cos(t)+p2[0]*Math.sin(t))*r,B[1]+(p1[1]*Math.cos(t)+p2[1]*Math.sin(t))*r,B[2]+(p1[2]*Math.cos(t)+p2[2]*Math.sin(t))*r];
 for(let i=0;i<n;i++){const t0=i/n*TAU,t1=(i+1)/n*TAU,m=(t0+t1)/2;g.quad(o(t0,a),o(t0,b),o(t1,b),o(t1,a),[p1[0]*Math.cos(m)+p2[0]*Math.sin(m),p1[1]*Math.cos(m)+p2[1]*Math.sin(m),p1[2]*Math.cos(m)+p2[2]*Math.sin(m)],col)}};
const vmat=()=>new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide});
/* flat textured sign or facade plane facing out of frame F; (e,d) is the centre, yc its mid height */
const plane=(F,tex,w,h,e,d,yc,o={})=>{const m=new T.Mesh(new T.PlaneGeometry(w,h),o.basic?new T.MeshBasicMaterial({map:tex,transparent:!!o.alpha,alphaTest:o.alpha?.4:0,side:T.DoubleSide}):new T.MeshLambertMaterial({map:tex,transparent:!!o.alpha,alphaTest:o.alpha?.4:0,side:T.DoubleSide}));const p=F.at(e,d);m.position.set(p[0],yc,p[1]);m.rotation.y=Math.atan2(F.n[0],F.n[1]);m.castShadow=false;m.receiveShadow=true;scene.add(m);return m};
const txt=(g,s,x,y,px,col,wt='800',maxW=0,al='center')=>{g.fillStyle=col;g.textAlign=al;g.textBaseline='middle';g.font=`${wt} ${px}px "Public Sans",Arial Narrow,Arial,sans-serif`;maxW?g.fillText(s,x,y,maxW):g.fillText(s,x,y)};
const bricks=(g,x0,y0,w,h,base,mort,bw=24,bh=10,amp=.10)=>{g.save();g.beginPath();g.rect(x0,y0,w,h);g.clip();g.fillStyle=mort;g.fillRect(x0,y0,w,h);const c=new T.Color(base),cc=new T.Color();for(let r=0,y=y0;y<y0+h;y+=bh,r++)for(let x=x0-(r&1?bw/2:0),i=0;x<x0+w;x+=bw,i++){cc.copy(c).offsetHSL(0,0,(R2(x*.37+r*5.1+i)-.5)*amp);g.fillStyle='#'+cc.getHexString();g.fillRect(x+1,y+1,bw-2,bh-2)}g.restore()};
/* arched (or square) window, canvas px: cx centre, yb bottom, wd width, ht height */
const win=(g,cx,yb,wd,ht,o={})=>{const x=cx-wd/2,r=o.sq?0:wd/2,nr=o.rails===undefined?2:o.rails;g.beginPath();g.moveTo(x,yb);g.lineTo(x,yb-ht+r);if(r)g.arc(cx,yb-ht+r,r,Math.PI,0);else g.lineTo(x+wd,yb-ht);g.lineTo(x+wd,yb);g.closePath();g.fillStyle=o.glass||'#56707e';g.fill();g.strokeStyle=o.frame||'#f1eee6';g.lineWidth=Math.max(2,wd*.08);g.stroke();g.lineWidth=Math.max(1.2,wd*.045);g.beginPath();if(o.mull!==0){g.moveTo(cx,yb);g.lineTo(cx,yb-ht)}for(let i=1;i<=nr;i++){const y=yb-(ht-r)*i/(nr+1);g.moveTo(x,y);g.lineTo(x+wd,y)}g.stroke()};
const lightPos=[];const lights=()=>{if(!lightPos.length)return;const im=new T.InstancedMesh(new T.SphereGeometry(.075,6,5),new T.MeshBasicMaterial({color:'#ffe6ae'}),lightPos.length);lightPos.forEach((b,i)=>im.setMatrixAt(i,M(b[0],b[1],b[2])));im.frustumCulled=false;scene.add(im);lightPos.length=0};
/* a sagging string of bulbs from p to q (world y included) */
const stringL=(g,p,q,sag=.7,n=14)=>{let pv=null;for(let i=0;i<=n;i++){const t=i/n,x=lerp(p[0],q[0],t),z=lerp(p[2],q[2],t),y=lerp(p[1],q[1],t)-Math.sin(Math.PI*t)*sag;if(pv)rod(g,pv,[x,y,z],.012,C('#2a2a2a'),3);pv=[x,y,z];if(i&&i<n)lightPos.push([x,y-.12,z])}};
const flatOK=(x,z,pad=.3)=>free(x,z)&&!onRoadAt(x,z,pad);
Object.assign(SHCW,{Qd,inPoly,fr,edgeBy,R2,rod,vmat,plane,txt,bricks,win,stringL,flatOK,lights});

/* =====================================================================
   SCHOLZ GARTEN, 1607 San Jacinto. Photos: Commons "Scholz garden 2007" (street front) and "Scholz Garten - Austin TX" (patio, brick pavers, white board fence, heaters).
   Street front: buff-brick single story with corbelled cornice and arched windows. North part (entrance): steel awning, stepped gable with the garden sign.
   South part: the 1879 Saengerrunde Halle, a wide low gable with a mauve-brown board front, white trim, an iron lyre on the ridge and two flagpoles.
   ===================================================================== */
try{const b=blds.find(q=>q.name==='Scholz Garten'&&Math.hypot(q.cx-298,q.cz-937)<25);if(b){
 const k=edgeBy(b,-.95,-.3,30),F=fr(b,k),G=new Geo(),HS_=3.0,yTop=b.roof,yF=Math.min(Y(...F.at(0,.4)),Y(...F.at(F.L,.4)))-.3,Hm=yTop-yF,L=F.L,H0=Math.min(17.5,L*.35);
 SHCW.frames.scholz=F;
 const W=2048,Hc=Math.max(120,Math.round(W/L*Hm)),sx=W/L,sy=Hc/Hm,X=e=>e*sx,Yh=h=>Hc-h*sy;
 const tx=canvas(W,Hc,(g,w,h)=>{bricks(g,0,0,w,h,'#bf9b6c','#a58660',22,9,.11);
  bricks(g,0,0,X(H0),h,'#d0b384','#b69a70',22,9,.09);
  g.fillStyle='#a6845c';g.fillRect(0,Yh(.55),w,sy*.55);g.fillStyle='#8f7150';g.fillRect(0,Yh(.55),w,2);
  g.fillStyle='#8d5f3f';g.fillRect(0,Yh(Hm),w,sy*.62);for(let x=0;x<w;x+=sx*.55){g.fillStyle='#b78558';g.fillRect(x+2,Yh(Hm)+sy*.08,sx*.32,sy*.2);g.fillStyle='#6f4630';g.fillRect(x+2,Yh(Hm)+sy*.36,sx*.32,sy*.16)}
  g.fillStyle='#e4d4ac';g.fillRect(0,Yh(Hm),w,sy*.14);
  const nW=7,ws=(L-H0)/nW;for(let i=0;i<=nW;i++){const e=H0+i*ws;g.fillStyle='#caa874';g.fillRect(X(e)-sx*.22,Yh(Hm-.6),sx*.44,sy*(Hm-.6-.55))}
  for(let i=0;i<nW;i++){const e=H0+(i+.5)*ws;win(g,X(e),Yh(.95),sx*1.45,sy*2.45,{frame:'#f3f0e8',glass:i%2?'#5b7381':'#6b8290',rails:2});g.strokeStyle='#e6d2a4';g.lineWidth=sx*.2;g.beginPath();g.arc(X(e),Yh(.95)-sy*2.45+sx*.72,sx*.92,Math.PI,0);g.stroke()}
  for(const e of[1.2,2.6])win(g,X(e),Yh(1.05),sx*.95,sy*2.2,{frame:'#f3f0e8',glass:'#58626a',rails:1});
  for(const e of[4.4,6.1])win(g,X(e),Yh(1.0),sx*1.0,sy*2.25,{frame:'#6b2a24',glass:'#2e2a2a',rails:1});
  for(const e of[8.5,11.5]){g.fillStyle='#5d2a24';g.fillRect(X(e)-sx*.75,Yh(2.55),sx*1.5,sy*2.55);g.fillStyle='#2b3438';g.fillRect(X(e)-sx*.58,Yh(2.4),sx*1.16,sy*2.1);g.fillStyle='#5d2a24';g.fillRect(X(e)-2,Yh(2.4),4,sy*2.1)}
  win(g,X(14.1),Yh(1.0),sx*1.0,sy*2.25,{frame:'#6b2a24',glass:'#2e2a2a',rails:1});win(g,X(16.2),Yh(1.0),sx*.9,sy*2.2,{frame:'#f3f0e8',glass:'#58626a',rails:1});
  /* red and white banner strip under the awning, as in the photo (no text) */
  for(let i=0;i<30;i++){g.fillStyle=i&1?'#b93a30':'#f1ece0';g.fillRect(X(3.6)+i*(X(13.2)-X(3.6))/30,Yh(1.05),(X(13.2)-X(3.6))/30+1,sy*.5)}});
 plane(F,tx,L,Hm,L/2,.06,yF+Hm/2);
 /* steel awning over the entrance, with thin hangers */
 {const e0=2.7,e1=H0,ya=yF+3.15;Qd(G,F.P(e0,.04,ya+.12),F.P(e0,2.4,ya-.15),F.P(e1,2.4,ya-.15),F.P(e1,.04,ya+.12),UP,C('#7d8386'));Qd(G,F.P(e0,2.4,ya-.15),F.P(e0,2.4,ya-.35),F.P(e1,2.4,ya-.35),F.P(e1,2.4,ya-.15),F.V(0,1),C('#656b6e'));
  for(let e=e0+.4;e<e1;e+=3.4){rod(G,F.P(e,.1,yTop-.3),F.P(e,2.3,ya-.25),.025,C('#4b5053'));rod(G,F.P(e,2.35,ya-.3),F.P(e,2.35,yF+.1),.03,C('#4b5053'),5)}}
 /* gable over the entrance with the garden sign */
 {const e=H0*.63,wd=4.5;G.tri(F.P(e-wd/2,.12,yTop),F.P(e,.12,yTop+1.75),F.P(e+wd/2,.12,yTop),F.V(0,1),C('#d9c694'));Qd(G,F.P(e-wd/2,.14,yTop),F.P(e-wd/2,.14,yTop+.25),F.P(e+wd/2,.14,yTop+.25),F.P(e+wd/2,.14,yTop),F.V(0,1),C('#e9ddb8'));
  const sg=canvas(512,96,(g,w,h)=>{g.fillStyle='#2b2724';g.fillRect(0,0,w,h);g.strokeStyle='#d8c07a';g.lineWidth=4;g.strokeRect(5,5,w-10,h-10);txt(g,'SCHOLZ GARTEN',w/2,h/2+3,54,'#e8d79a','800',w-40)});plane(F,sg,2.7,.5,e,.18,yTop+.62,{})}
 /* the 1879 hall: low gable, mauve-brown board front, white trim */
 {const e0=H0,e1=L,pk=yTop+HS_,gm=e=>F.P(e,.16,yTop),mid=(e0+e1)/2;
  let D=99;for(let e=e0+1;e<e1-1;e+=2){let d=0;while(d<40&&inPoly(...F.at(e,-d-.2),b.poly))d+=.5;D=Math.min(D,d)}D=Math.max(8,Math.min(D,26));
  G.tri(gm(e0),F.P(mid,.16,pk),gm(e1),F.V(0,1),C('#7b4c50'));
  for(const s of[-1,1]){const eb=s<0?e0:e1,w=.34;Qd(G,F.P(eb,.2,yTop-.02),F.P(eb,.2,yTop+w*.9),F.P(mid,.2,pk+w),F.P(mid,.2,pk),F.V(0,1),C('#f1eee6'))}
  Qd(G,F.P(e0-.25,.3,yTop-.1),F.P(e0-.25,.3,yTop+.2),F.P(e1,.3,yTop+.2),F.P(e1,.3,yTop-.1),F.V(0,1),C('#efece3'));
  const rf=C('#85898b'),rf2=C('#76797b');Qd(G,F.P(e0-.4,.55,yTop-.12),F.P(mid,.55,pk+.16),F.P(mid,-D,pk+.16),F.P(e0-.4,-D,yTop-.12),UP,rf);Qd(G,F.P(e1+.1,.55,yTop-.12),F.P(mid,.55,pk+.16),F.P(mid,-D,pk+.16),F.P(e1+.1,-D,yTop-.12),UP,rf2);
  const hx=canvas(1024,256,(g,w,h)=>{g.clearRect(0,0,w,h);txt(g,'SAENGERRUNDE',w/2,h*.34,92,'#efe4cf','800',w-40);txt(g,'HALLE  1879',w/2,h*.72,86,'#efe4cf','800',w-120)});plane(F,hx,8.6,1.45,mid,.2,yTop+1.15,{alpha:1});
  /* iron lyre on the ridge */
  {const yb=pk+.15,ir=C('#5d4234');for(const s of[-1,1]){const pts=[[.12,0],[.55,.55],[.72,1.15],[.58,1.7],[.3,1.85],[.2,1.55]].map(([a,h])=>F.P(mid+s*a,.3,yb+h));for(let i=0;i+1<pts.length;i++)rod(G,pts[i],pts[i+1],.045,ir,5)}for(let i=-2;i<=2;i++)rod(G,F.P(mid+i*.13,.3,yb+.1),F.P(mid+i*.13,.3,yb+1.55),.014,C('#8c7b5e'),3);rod(G,F.P(mid,.3,yb-.15),F.P(mid,.3,yb+.1),.12,ir,5)}
  /* flagpole behind the ridge, with a U.S. and a German flag */
  {const pe=e1-4.2,pd=-6.5,y0=Y(...F.at(pe,pd))-.2;rod(G,F.P(pe,pd,y0),F.P(pe,pd,pk+3.6),.05,C('#c9ccce'),5);
   const usT=canvas(96,60,(g,w,h)=>{for(let i=0;i<13;i++){g.fillStyle=i%2?'#f5f5f2':'#b2242b';g.fillRect(0,i*h/13,w,h/13+1)}g.fillStyle='#2d3c73';g.fillRect(0,0,w*.42,h*.54)}),deT=canvas(96,60,(g,w,h)=>{g.fillStyle='#161616';g.fillRect(0,0,w,h/3+1);g.fillStyle='#c4262e';g.fillRect(0,h/3,w,h/3+1);g.fillStyle='#e6b830';g.fillRect(0,h*2/3,w,h/3+1)});
   plane(F,usT,1.75,1.1,pe+.95,pd,pk+3.0,{});plane(F,deT,1.75,1.1,pe+.95,pd,pk+1.9,{})}
 }
 /* beer garden east of the hall: brick pavers, white board fence, steel picnic tables, heaters, string lights; the three live oaks are mapped already */
 {const k2=edgeBy(b,.96,.29,15),F2=k2>=0?fr(b,k2):null;
  if(F2){const T1=C('#9d6a52'),T2=C('#a97860'),pav=new Geo(),tabs=[];
   for(let e=1;e<F2.L-.5;e+=2)for(let d=.4;d<16;d+=2){const e1=Math.min(e+2,F2.L-.5),p=F2.at(e+1,d+1);if(!flatOK(p[0],p[1],.4)||!flatOK(...F2.at(e,d),.3)||!flatOK(...F2.at(e1,d+2),.3))continue;const yy=(a,c)=>{const q=F2.at(a,c);return Y(q[0],q[1])+.06};Qd(pav,F2.P(e,d,yy(e,d)),F2.P(e,d+2,yy(e,d+2)),F2.P(e1,d+2,yy(e1,d+2)),F2.P(e1,d,yy(e1,d)),UP,(Math.floor(e*.5)+Math.floor(d*.5))&1?T1:T2)}
   addG(pav,new T.MeshLambertMaterial({vertexColors:true}),false);
   const treeNear=(x,z)=>trees.some(t=>Math.hypot(t[0]-x,t[1]-z)<4.6);
   const rows=[[3.6,7],[3.6,14.2],[8.6,3.2],[8.6,10.2],[13.6,6.2],[13.6,13.4],[18.6,4.2],[18.6,11.4],[23.6,6.8],[23.6,13.6],[28.6,4.4],[28.6,11.2]];
   for(const[e,d]of rows){const p=F2.at(e,d);if(!flatOK(p[0],p[1],.6)||treeNear(p[0],p[1]))continue;const y=Y(p[0],p[1]),rr=F2.rot+Math.PI/2*((Math.round(e*3)&1)?0:1);tabs.push([p[0],p[1],rr]);
    const bb=(a,c,yy,w,h,dd,col)=>{const q=[p[0]+a*Math.cos(rr)-c*Math.sin(rr),p[1]+a*Math.sin(rr)+c*Math.cos(rr)];box(G,q[0],y+yy,q[1],w,h,dd,C(col),rr)};
    bb(0,0,.74,2.1,.06,.82,'#8c8e8c');for(const s of[-1,1]){bb(0,s*.82,.42,2.1,.06,.28,'#2c2d2e');for(const a of[-.7,.7]){bb(a,s*.4,0,.05,.74,.05,'#6f7274');bb(a,s*.82,0,.05,.42,.05,'#6f7274')}}}
   SHCW.tables.scholz=tabs;
   for(const[e,d]of[[6.2,10.6],[16.6,8.6],[26.2,9.4],[11.2,2.8],[21.4,13.8]]){const p=F2.at(e,d);if(!flatOK(p[0],p[1],.6)||treeNear(p[0],p[1]))continue;const y=Y(p[0],p[1]);cyl(G,p[0],y,p[1],.1,.1,.12,C('#4a4d4f'),8);rod(G,[p[0],y,p[1]],[p[0],y+2.2,p[1]],.045,C('#a3a8ab'),5);cyl(G,p[0],y+2.05,p[1],.55,.14,.3,C('#8e9396'),10)}
   const post=(e,d)=>{const p=F2.at(e,d);if(!flatOK(p[0],p[1],.2))return null;return[p[0],Y(p[0],p[1]),p[1]]};
   const fence=(e0,d0,e1,d1)=>{const Lh=Math.hypot(e1-e0,d1-d0),n=Math.max(1,Math.round(Lh/2.4));for(let i=0;i<n;i++){const a=post(lerp(e0,e1,i/n),lerp(d0,d1,i/n)),c=post(lerp(e0,e1,(i+1)/n),lerp(d0,d1,(i+1)/n));if(!a||!c)continue;const nn=F2.V(-(d1-d0)/Lh,(e1-e0)/Lh);Qd(G,a,[a[0],a[1]+1.9,a[2]],[c[0],c[1]+1.9,c[2]],c,[nn[0],0,nn[2]],C('#f0eee6'));rod(G,[a[0],a[1]+1.7,a[2]],[c[0],c[1]+1.7,c[2]],.035,C('#d9d6cc'),4);box(G,a[0],a[1]-.05,a[2],.14,2.05,.14,C('#e8e5db'),F2.rot)}};
   fence(1,17,F2.L-.5,17);fence(1,.4,1,17);
   for(const[e,d0]of[[7,.5],[15,.5],[24,.5],[31,.5]]){const q=F2.at(e+3,16.6),a=F2.P(e,d0,yTop-.35),c=[q[0],Y(q[0],q[1])+3.3,q[1]];stringL(G,a,c,.9,16);rod(G,c,[c[0],c[1]-3.3,c[2]],.04,C('#5a5750'),4)}
   lights()}}
 addG(G,vmat(),true);
 SHCW.ok.scholz=1}}catch(e){console.error('shopsC scholz',e)}

/* =====================================================================
   TEXAS CHILI PARLOR, 1409 Lavaca. Photos: Commons "Texas Chili Parlor, exterior-01" and "outdoor sitting area".
   Weathered gray plank front, red fascia, a taller false front on the left with an open door, the big red chili-pepper sign on green posts,
   four green awnings on the right half, painted-glass lettering, banner, chalkboard, bike hoops, one big live oak over the walk.
   ===================================================================== */
try{const b=blds.find(q=>q.name==='Texas Chili Parlor'&&Math.hypot(q.cx+247,q.cz-1014)<15);if(b){
 const k=edgeBy(b,-.95,-.3,10),F=fr(b,k),G=new Geo(),L=F.L,yF=Math.min(Y(...F.at(0,.4)),Y(...F.at(L,.4)))-.2,yTop=b.roof,Hm=yTop-yF,eL=L*.63;SHCW.frames.chili=F;
 const W=1024,Hc=Math.round(W/L*Hm),sx=W/L,sy=Hc/Hm,X=e=>e*sx,Yh=h=>Hc-h*sy;
 const planks=(g,x0,y0,w,h,base)=>{g.fillStyle=base;g.fillRect(x0,y0,w,h);const c=new T.Color(base),cc=new T.Color();for(let x=x0,i=0;x<x0+w;x+=sx*.22,i++){cc.copy(c).offsetHSL(0,0,(R2(i*3.3)-.5)*.1);g.fillStyle='#'+cc.getHexString();g.fillRect(x,y0,sx*.2,h);g.fillStyle='rgba(30,22,16,.35)';g.fillRect(x+sx*.2,y0,2,h)}};
 const tx=canvas(W,Hc,(g,w,h)=>{
  planks(g,0,0,w,h,'#8b7a68');
  g.fillStyle='#b73a2c';g.fillRect(0,Yh(Hm),X(eL),sy*.38);g.fillRect(0,Yh(2.8),X(eL),sy*.3);
  g.fillStyle='#241c18';g.fillRect(X(3.3),Yh(2.5),X(7.3)-X(3.3),sy*2.5);g.fillStyle='#3a2c24';g.fillRect(X(3.3),Yh(2.5),X(7.3)-X(3.3),sy*.3);
  g.fillStyle='#2a2b2c';g.fillRect(X(.9),Yh(2.45),X(2.9)-X(.9),sy*1.75);g.fillStyle='#d9cfb8';for(const y of[2.2,1.8,1.4])g.fillRect(X(1.05),Yh(y),X(2.75)-X(1.05),sy*.05);
  txt(g,'COLD BEER',X(1.9),Yh(1.95),sy*.24,'#e0b838','800',X(1.6));
  g.fillStyle='#2f6b3a';g.fillRect(X(3.2),Yh(2.6),X(.16),sy*2.6);g.fillRect(X(eL)-X(.2),Yh(Hm-.4),X(.16),sy*(Hm-.4));
  g.fillStyle='#b73a2c';g.fillRect(X(eL),Yh(3.55),w-X(eL),sy*.3);
  const wn=[eL+1.1,eL+2.5,eL+3.9,eL+5.1];wn.forEach((e,i)=>{if(e>L-.5)return;g.fillStyle='#17191a';g.fillRect(X(e)-sx*.55,Yh(2.25),sx*1.1,sy*1.0);g.fillStyle='rgba(120,160,190,.35)';g.fillRect(X(e)-sx*.5,Yh(2.2),sx*.45,sy*.9)});
  txt(g,'CHILI',X(eL+1.1),Yh(1.75),sy*.34,'#e9d8c0','800',sx*1.0);txt(g,'PARLOR',X(eL+2.5),Yh(1.75),sy*.34,'#e9d8c0','800',sx*1.2);
  g.fillStyle='rgba(0,0,0,.08)';g.fillRect(0,Yh(.35),w,sy*.35)});
 plane(F,tx,L,Hm,L/2,.07,yF+Hm/2);
 {const p=F.at(eL/2,.12);box(G,p[0],yTop-.05,p[1],eL,.42,.28,C('#b73a2c'),F.rot)}
 {const p=F.at(eL+(L-eL)/2,.2);box(G,p[0],yTop-.38,p[1],L-eL,.3,.42,C('#b73a2c'),F.rot)}
 /* the pepper: red teardrop on green posts, stem at the top */
 {const e=eL+.35,pp=canvas(128,320,(g,w,h)=>{g.clearRect(0,0,w,h);g.fillStyle='#2f6b3a';g.fillRect(52,0,24,44);g.beginPath();g.moveTo(40,48);g.bezierCurveTo(10,70,14,190,62,310);g.bezierCurveTo(100,230,118,100,90,50);g.closePath();g.fillStyle='#c4271f';g.fill();g.fillStyle='rgba(255,255,255,.18)';g.beginPath();g.ellipse(48,110,7,40,.1,0,7);g.fill();g.fillStyle='#2f6b3a';g.fillRect(36,38,56,18)});
  plane(F,pp,.85,2.1,e,.3,yF+3.3,{alpha:1});rod(G,F.P(e-.25,.15,yF),F.P(e-.25,.15,yTop+.7),.07,C('#2f6b3a'),5);rod(G,F.P(e+.25,.15,yF),F.P(e+.25,.15,yTop-.2),.07,C('#2f6b3a'),5)}
 {const bn=canvas(512,96,(g,w,h)=>{g.fillStyle='#f4f0e6';g.fillRect(0,0,w,h);g.strokeStyle='#2a2a2a';g.lineWidth=3;g.strokeRect(2,2,w-4,h-4);txt(g,"C'MON IN Y'ALL",w/2,h/2+3,52,'#242424','800',w-30)});plane(F,bn,3.2,.6,5.4,.12,yF+2.75,{})}
 for(let i=0;i<4;i++){const e=eL+1.1+[0,1.4,2.8,4.0][i];if(e>L-.6)continue;const a0=F.P(e-.62,.12,yF+2.35),a1=F.P(e-.62,.8,yF+2.0),b0=F.P(e+.62,.12,yF+2.35),b1=F.P(e+.62,.8,yF+2.0);Qd(G,a0,a1,b1,b0,UP,C('#1f5a3a'));Qd(G,a1,F.P(e-.62,.8,yF+1.88),F.P(e+.62,.8,yF+1.88),b1,F.V(0,1),C('#17482e'))}
 {const cb=F.at(5.2,1.9),y=Y(cb[0],cb[1]);if(flatOK(cb[0],cb[1],.3)){const ch=canvas(128,192,(g,w,h)=>{g.fillStyle='#232624';g.fillRect(0,0,w,h);g.strokeStyle='#8a5a34';g.lineWidth=8;g.strokeRect(4,4,w-8,h-8);txt(g,'CHILI',w/2,64,40,'#e9a76a','800',w-30);txt(g,'COLD BEER',w/2,110,26,'#f1ece0','700',w-30);txt(g,'OPEN',w/2,150,30,'#f1ece0','800',w-30)});plane(F,ch,.7,1.0,5.2,1.9,y+.55,{});for(const s of[-1,1])rod(G,F.P(5.2+s*.34,1.85,y),F.P(5.2+s*.34,2.25,y+1.0),.02,C('#3a2b20'),4)}
  for(const e of[14.2,15.1]){const p=F.at(e,2.3);if(!flatOK(p[0],p[1],.3))continue;const y=Y(p[0],p[1]),a=F.P(e-.4,2.3,y),c=F.P(e+.4,2.3,y);rod(G,a,[a[0],y+.8,a[2]],.025,C('#a9aeb1'),5);rod(G,[a[0],y+.8,a[2]],[c[0],y+.8,c[2]],.025,C('#a9aeb1'),5);rod(G,[c[0],y+.8,c[2]],c,.025,C('#a9aeb1'),5)}
  const tabs=[];for(const[e,d]of[[11.6,1.6],[13.0,1.6]]){const p=F.at(e,d);if(!flatOK(p[0],p[1],.3))continue;const y=Y(p[0],p[1]);tabs.push([p[0],p[1],F.rot]);box(G,p[0],y+.74,p[1],.9,.07,.9,C('#9f7c52'),F.rot);for(const[a,c]of[[-.35,-.35],[.35,-.35],[-.35,.35],[.35,.35]]){const q=[p[0]+a*Math.cos(F.rot)-c*Math.sin(F.rot),p[1]+a*Math.sin(F.rot)+c*Math.cos(F.rot)];box(G,q[0],y,q[1],.07,.74,.07,C('#6b5236'),F.rot)}
   for(const[a,c]of[[-.9,0],[.9,0]]){const q=[p[0]+a*Math.cos(F.rot)-c*Math.sin(F.rot),p[1]+a*Math.sin(F.rot)+c*Math.cos(F.rot)];cyl(G,q[0],y,q[1],.2,.2,.62,C('#3b3836'),8)}}
  SHCW.tables.chili=tabs}
 addG(G,vmat(),true);SHCW.ok.chili=1}}catch(e){console.error('shopsC chili',e)}

/* =====================================================================
   THE CLAY PIT, 1601 Guadalupe, in the 1886 Bertram Building. Photo: Commons "Bertram building 2013" (NRHP-listed).
   Two-story cream limestone ashlar, teal-framed arched doors and windows, raised terrace with teal rail on the 16th St side,
   metal cornice on iron brackets, a low metal porch roof on teal posts along the Guadalupe side, a hanging blade sign.
   ===================================================================== */
try{const b=blds.find(q=>q.heroC==='Clay Pit');if(b){
 const G=new Geo(),TL='#2e6f66',ks=edgeBy(b,-.3,.95,15),kw=edgeBy(b,-.95,-.3,25);
 const stone=(g,w,h,s)=>{g.fillStyle='#cdbf98';g.fillRect(0,0,w,h);const c=new T.Color('#d9ca9f'),cc=new T.Color();for(let y=0,r=0;y<h;y+=s*.62,r++)for(let x=-(r&1?s*.9:0),i=0;x<w;x+=s*1.8,i++){cc.copy(c).offsetHSL(0,0,(R2(x*.1+r*7.3+i)-.5)*.13);g.fillStyle='#'+cc.getHexString();g.fillRect(x+1.5,y+1.5,s*1.8-3,s*.62-3)}};
 const face=(k,tag,spec)=>{if(k<0)return null;const F=fr(b,k),L=F.L,yF=Math.min(Y(...F.at(0,.5)),Y(...F.at(L,.5)))-.35,yTop=b.roof,Hm=yTop-yF;SHCW.frames[tag]=F;
  const W=Math.min(2048,Math.round(L*56)),Hc=Math.round(W/L*Hm),sx=W/L,sy=Hc/Hm,X=e=>e*sx,Yh=h=>Hc-h*sy;
  const tx=canvas(W,Hc,(g,w,h)=>{stone(g,w,h,sx*.5);g.fillStyle='#b7ae9b';g.fillRect(0,Yh(1.35),w,sy*1.35);g.fillStyle='#a79e8c';g.fillRect(0,Yh(1.4),w,3);
   g.fillStyle='#9aa69f';g.fillRect(0,Yh(Hm),w,sy*.3);g.fillStyle='#7f8c86';g.fillRect(0,Yh(Hm),w,3);
   const tealWin=(e,y0,wd,ht,arch,door)=>{const cx=X(e),yb=Yh(y0);win(g,cx,yb,sx*wd,sy*ht,{frame:TL,glass:door?'#3f6a68':'#314748',rails:door?4:3,sq:!arch});if(arch){g.strokeStyle='#e6dab6';g.lineWidth=sx*.12;g.beginPath();g.arc(cx,yb-sy*ht+sx*wd/2,sx*wd*.62,Math.PI,0);g.stroke()}else{g.fillStyle='#bfb18a';g.fillRect(cx-sx*wd*.6,yb-sy*ht-sy*.18,sx*wd*1.2,sy*.16)}if(!door){g.fillStyle='#bfb18a';g.fillRect(cx-sx*wd*.6,yb,sx*wd*1.2,sy*.12)}};
   spec(tealWin,L)});
  plane(F,tx,L,Hm,L/2,.07,yF+Hm/2);
  Qd(G,F.P(-.2,.0,yTop),F.P(-.2,.6,yTop-.1),F.P(L+.2,.6,yTop-.1),F.P(L+.2,.0,yTop),UP,C('#86918b'));Qd(G,F.P(-.2,.6,yTop-.1),F.P(-.2,.6,yTop-.3),F.P(L+.2,.6,yTop-.3),F.P(L+.2,.6,yTop-.1),F.V(0,1),C('#6f7a75'));
  for(let e=1.4;e<L-.5;e+=3.2){rod(G,F.P(e,.08,yTop-1.0),F.P(e,.55,yTop-.3),.05,C('#2a2826'),4)}
  return{F,yF,yTop,L}};
 const S=face(ks,'claySouth',(tw,L)=>{const bw=L/6;for(let i=0;i<6;i++){const e=bw*(i+.5),dr=[0,1,0,1,1,1][i];if(dr)tw(e,1.35,1.4,2.9,1,1);else tw(e,2.1,1.25,2.2,1,0);if(i===1)tw(e,4.5,1.4,2.2,0,1);else tw(e,4.55,1.1,1.9,0,0)}});
 const Wst=face(kw,'clayWest',(tw,L)=>{const n=Math.round(L/3.9),bw=L/n;for(let i=0;i<n;i++){const e=bw*(i+.5);if(i%3===1)tw(e,1.35,1.4,2.9,1,1);else tw(e,2.1,1.2,2.2,1,0);tw(e,4.55,1.1,1.9,0,0)}});
 if(S){const F=S.F,t=S.yF+1.4,e0=-.2,e1=F.L+.2,ok=[.6,1.8,3.0].every(d=>flatOK(...F.at(F.L/2,d),.2)),dp=ok?2.0:.9;F.ter=t;F.dp=dp;
  Qd(G,F.P(e0,0,t),F.P(e0,dp,t),F.P(e1,dp,t),F.P(e1,0,t),UP,C('#b4ab9a'));Qd(G,F.P(e0,dp,S.yF-.2),F.P(e0,dp,t),F.P(e1,dp,t),F.P(e1,dp,S.yF-.2),F.V(0,1),C('#9d9585'));
  for(const a of[e0,e1])Qd(G,F.P(a,0,S.yF-.2),F.P(a,0,t),F.P(a,dp,t),F.P(a,dp,S.yF-.2),F.V(a<1?-1:1,0),C('#9d9585'));
  for(let e=e0;e<=e1+.01;e+=1.8)rod(G,F.P(e,dp-.05,t),F.P(e,dp-.05,t+1.0),.03,C(TL),5);rod(G,F.P(e0,dp-.05,t+1.0),F.P(e1,dp-.05,t+1.0),.03,C(TL),5);rod(G,F.P(e0,dp-.05,t+.5),F.P(e1,dp-.05,t+.5),.025,C(TL),5);
  for(let i=0;i<5;i++)Qd(G,F.P(F.L-3.6,dp+i*.32,t-i*.28),F.P(F.L-3.6,dp+i*.32+.32,t-i*.28),F.P(F.L-1.4,dp+i*.32+.32,t-i*.28),F.P(F.L-1.4,dp+i*.32,t-i*.28),UP,C('#aaa292'))}
 if(Wst){const F=Wst.F,y=Wst.yF+4.1;Qd(G,F.P(0,.1,y+.2),F.P(0,2.6,y-.35),F.P(F.L,2.6,y-.35),F.P(F.L,.1,y+.2),UP,C('#7a8a90'));Qd(G,F.P(0,2.6,y-.35),F.P(0,2.6,y-.55),F.P(F.L,2.6,y-.55),F.P(F.L,2.6,y-.35),F.V(0,1),C('#5f6e73'));
  for(let e=.4;e<F.L;e+=3.9){const p=F.at(e,2.5);if(!flatOK(p[0],p[1],.15))continue;rod(G,F.P(e,2.5,Y(p[0],p[1])),F.P(e,2.5,y-.45),.07,C(TL),5)}}
 if(S){const F=S.F,sg=canvas(256,320,(g,w,h)=>{g.fillStyle='#231f1c';g.fillRect(0,0,w,h);g.fillStyle='#e7d4a4';g.fillRect(10,10,w-20,h-20);txt(g,'THE',w/2,62,40,'#2b2420','800',w-50);txt(g,'CLAY PIT',w/2,130,54,'#2b2420','800',w-36);g.fillStyle='#2e6f66';g.fillRect(30,176,w-60,4);txt(g,'CONTEMPORARY',w/2,218,26,'#2b2420','700',w-40);txt(g,'INDIAN CUISINE',w/2,252,26,'#2b2420','700',w-40)});plane(F,sg,1.15,1.45,1.6,.85,S.yF+4.1,{});rod(G,F.P(1.6,.05,S.yF+4.8),F.P(1.6,.85,S.yF+4.8),.025,C('#1d1a18'),4)}
 addG(G,vmat(),true);SHCW.ok.clay=1}}catch(e){console.error('shopsC clay',e)}

/* =====================================================================
   OLD BAKERY AND EMPORIUM, 1006 Congress (Lundberg Bakery, 1876; City of Austin arts shop and gallery). Photo: Commons "Old Bakery and Emporium (54986346192)".
   Narrow two-story yellow brick front: three arched upstairs windows under bichrome brick hoods, an ornate white balcony railing, green cast-iron posts on the
   ground-floor gallery, a stepped brick pediment with the plain-lettered plate and a small iron eagle on top.
   ===================================================================== */
try{const b=blds.find(q=>q.name==='The Old Bakery and Emporium'&&Math.hypot(q.cx+222,q.cz-1543)<20);if(b){
 let k=-1,bx=-1e9;for(let i=0;i<b.poly.length;i++){const f=fr(b,i);if(f.L<5||f.n[0]*.95+f.n[1]*.3<.8)continue;const m=f.at(f.L/2,0);if(m[0]>bx){bx=m[0];k=i}}
 const F=fr(b,k),G=new Geo(),L=F.L,yF=Math.min(Y(...F.at(0,.5)),Y(...F.at(L,.5)))-.25,yTop=b.roof,Hm=yTop-yF;SHCW.frames.bakery=F;
 const W=640,Hc=Math.round(W/L*Hm),sx=W/L,sy=Hc/Hm,X=e=>e*sx,Yh=h=>Hc-h*sy,GR='#5d7a43';
 const tx=canvas(W,Hc,(g,w,h)=>{bricks(g,0,0,w,h,'#d3b46c','#b99a58',16,7,.07);g.fillStyle='#e2d3a6';g.fillRect(0,Yh(.5),w,sy*.5);g.fillRect(0,Yh(3.9),w,sy*.22);g.fillStyle='#a8683f';g.fillRect(0,Yh(Hm),w,sy*.3);g.fillRect(0,Yh(Hm-.6),w,sy*.18);
  for(const e of[L*.19,L*.5,L*.81]){win(g,X(e),Yh(.55),sx*1.25,sy*2.9,{frame:GR,glass:'#6b5a3a',rails:2});g.fillStyle='rgba(255,226,150,.55)';g.fillRect(X(e)-sx*.52,Yh(2.4),sx*1.04,sy*1.7)}
  g.fillStyle=GR;g.fillRect(X(L*.5)-sx*.55,Yh(.5),sx*1.1,sy*2.5);g.fillStyle='#2b3a30';g.fillRect(X(L*.5)-sx*.42,Yh(2.4),sx*.84,sy*1.7);
  for(const e of[L*.19,L*.5,L*.81]){win(g,X(e),Yh(4.8),sx*1.25,sy*2.45,{frame:'#e7dcc0',glass:'#2e3238',rails:1});const cy=Yh(4.8)-sy*2.45+sx*.62;for(let a=0;a<14;a++){const t=Math.PI+a/13*Math.PI;g.fillStyle=a&1?'#efe3c4':'#b4663e';g.beginPath();g.arc(X(e),cy,sx*.98,t,t+Math.PI/13);g.arc(X(e),cy,sx*.72,t+Math.PI/13,t,true);g.fill()}}
  g.fillStyle='#b97d4f';for(let i=0;i<9;i++)g.fillRect(i*w/9+2,Yh(7.15),w/9-4,sy*.18)});
 plane(F,tx,L,Hm,L/2,.07,yF+Hm/2);
 {const y2=yF+3.95,dd=1.15,rp=canvas(256,64,(g,w,h)=>{g.clearRect(0,0,w,h);g.strokeStyle='#f2efe6';g.lineWidth=4;g.strokeRect(2,2,w-4,h-4);for(let x=0;x<w;x+=16){g.beginPath();g.arc(x+8,34,6,0,7);g.stroke();g.beginPath();g.moveTo(x,60);g.lineTo(x+8,34);g.lineTo(x+16,60);g.stroke()}}),
  lc=canvas(256,64,(g,w,h)=>{g.clearRect(0,0,w,h);g.strokeStyle='#f2efe6';g.lineWidth=4;g.beginPath();for(let x=0;x<w;x+=64){g.moveTo(x,0);g.quadraticCurveTo(x+32,66,x+64,0)}g.stroke();for(let x=32;x<w;x+=64){g.beginPath();g.arc(x,18,5,0,7);g.stroke()}});
  Qd(G,F.P(-.35,0,y2),F.P(-.35,dd,y2),F.P(L+.35,dd,y2),F.P(L+.35,0,y2),UP,C('#cfc6ac'));Qd(G,F.P(-.35,dd,y2-.28),F.P(-.35,dd,y2),F.P(L+.35,dd,y2),F.P(L+.35,dd,y2-.28),F.V(0,1),C('#e6e0cc'));
  plane(F,rp,L+.7,.92,L/2,dd,y2+.46,{alpha:1});plane(F,lc,L+.4,.6,L/2,dd-.08,y2-.62,{alpha:1});
  for(const e of[-.3,L*.34,L*.67,L+.3]){const p=F.at(e,dd-.05);if(!flatOK(p[0],p[1],.05))continue;rod(G,F.P(e,dd-.05,yF),F.P(e,dd-.05,y2),.06,C(GR),5)}
  const pe=L/2,pw=L*.92,yb=yTop,pk=yb+1.9;G.tri(F.P(pe-pw/2,.1,yb),F.P(pe,.1,pk),F.P(pe+pw/2,.1,yb),F.V(0,1),C('#b57a50'));G.tri(F.P(pe-pw/2+.55,.14,yb+.06),F.P(pe,.14,pk-.42),F.P(pe+pw/2-.55,.14,yb+.06),F.V(0,1),C('#d1ab74'));
  const pl=canvas(256,84,(g,w,h)=>{g.fillStyle='#1d1c1b';g.fillRect(0,0,w,h);g.strokeStyle='#d9b858';g.lineWidth=3;g.strokeRect(4,4,w-8,h-8);txt(g,'BAKERY',w/2,28,30,'#e6c56a','800',w-40);txt(g,'C. LUNDBERG',w/2,60,26,'#e6c56a','800',w-30)});plane(F,pl,2.7,.9,pe,.18,yb+.62,{});
  const ep=F.P(pe,.1,pk);box(G,ep[0],ep[1]+.02,ep[2],.34,.3,.34,C('#4b4a48'),F.rot);for(const s of[-1,1]){const q=F.P(pe+s*.46,.1,pk+.42);rod(G,F.P(pe+s*.08,.1,pk+.44),q,.035,C('#3c3b39'),4);rod(G,q,F.P(pe+s*.62,.1,pk+.72),.03,C('#3c3b39'),4)}rod(G,F.P(pe,.1,pk+.3),F.P(pe,.1,pk+.78),.06,C('#3c3b39'),4)}
 addG(G,vmat(),true);SHCW.ok.bakery=1}}catch(e){console.error('shopsC bakery',e)}

/* =====================================================================
   WATERLOO RECORDS: moved from 600 N Lamar to 1105 N Lamar and re-opened Aug 30, 2025. No exterior photo found: plain sign on the mapped building only (UNVERIFIED front).
   ===================================================================== */
try{const b=blds.find(q=>q.name==='Waterloo Records'&&Math.hypot(q.cx+1153,q.cz-1123)<30);if(b){
 const k=edgeBy(b,-1,.1,20);if(k>=0){const F=fr(b,k),e=F.L/2,yF=Math.max(Y(...F.at(e,.5)),b.mid);SHCW.frames.waterloo=F;
  const sg=canvas(512,112,(g,w,h)=>{g.fillStyle='#1c3566';g.fillRect(0,0,w,h);g.strokeStyle='#e9e3d2';g.lineWidth=4;g.strokeRect(6,6,w-12,h-12);txt(g,'WATERLOO RECORDS',w/2,h/2+3,56,'#f4efe2','800',w-40)});plane(F,sg,5.8,1.27,e,.1,Math.min(yF+3.6,b.roof-1.5),{});SHCW.ok.waterloo=1}}}catch(e){console.error('shopsC waterloo',e)}
}
