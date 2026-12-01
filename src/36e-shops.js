/* ---------- 36e-shops.js: every mapped business gets a front on its true building face (replaces the generic awnings of 36-street.js).
   Needs `if(SHOP_SKIP.has(name))continue;` in the 36-street.js storefront loop. Evidence and confidence: data-prep/shopfronts.md.
   Original lettering and shapes only: plain names, no logos. Solid parts, glass and lit parts are merged per ~250 m cell; all signs of a cell share one canvas atlas. ---------- */
{
const TRI_BUDGET=112000;
const GS=new Map(),GG=new Map(),GLT=new Map(),TL=[],OCC=[],USED=new Map();
const gt=(M,x,z)=>{const k=Math.floor(x/250)+'|'+Math.floor(z/250);let g=M.get(k);if(!g){g=new Geo();M.set(k,g)}return g};
const trisNow=()=>{let n=TL.length*2;for(const M of[GS,GG,GLT])for(const g of M.values())n+=g.p.length/9;return n};
const FONT={bold:'800 {s}px "Public Sans",Arial,sans-serif',serif:'700 {s}px Georgia,"Times New Roman",serif',script:'italic 700 {s}px Georgia,serif',slab:'900 {s}px Rockwell,Georgia,serif',cond:'800 {s}px "Arial Narrow",Arial,sans-serif'};
const drawSign=(txt,o)=>(g,w,h)=>{g.fillStyle=o.bg;g.fillRect(0,0,w,h);const sx=4/(o.ar||4);g.save();g.translate(w/2,h/2);g.scale(sx,1);
 if(o.border){g.strokeStyle=o.border;g.lineWidth=5;g.strokeRect(-w/2/sx+8,-h/2+8,w/sx-16,h-16)}
 const ff=FONT[o.font||'bold'],maxW=(w-34)/sx;let s=o.sub?h*.5:h*.62;g.textAlign='center';g.textBaseline='middle';g.font=ff.replace('{s}',s);const m=g.measureText(txt).width;if(m>maxW){s*=maxW/m;g.font=ff.replace('{s}',s)}
 if(o.glow){g.shadowColor=o.glow;g.shadowBlur=14}g.fillStyle=o.fg;g.fillText(txt,0,o.sub?-h*.14:2);
 if(o.sub){g.shadowBlur=0;let s2=h*.2;g.font=FONT.bold.replace('{s}',s2);const m2=g.measureText(o.sub).width;if(m2>maxW){s2*=maxW/m2;g.font=FONT.bold.replace('{s}',s2)}g.fillStyle=o.subfg||o.fg;g.fillText(o.sub,0,h*.3)}
 g.restore()};
const menuDraw=(bg,fg,head)=>(g,w,h)=>{g.fillStyle=bg;g.fillRect(0,0,w,h);g.fillStyle=fg;g.font='800 30px "Public Sans",Arial,sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillText(head||'MENU',w/2,22);for(let i=0;i<3;i++){g.globalAlpha=.55;g.fillRect(30,46+i*26,170+(i*53)%90,8);g.fillRect(w-120,46+i*26,70,8);g.globalAlpha=1}};
const gradeColor=['#2f5d50','#7a3b2c','#2d4a6b','#8a6d2f','#3b3a3a','#6b2f45','#34506a','#5b4a2e'];

/* ---- face finding: nearest real building edge that looks out onto open ground ---- */
function findFace(x,z,name,hint,building){
 let best=null;
 for(const b of blds){if((building&&!building(b))||b.code==='DKR'||Math.abs(b.cx-x)>110||Math.abs(b.cz-z)>110)continue;const nm=b.name===name;
  for(let i=0;i<b.poly.length;i++){const a=b.poly[i],c=b.poly[(i+1)%b.poly.length],L=Math.hypot(c[0]-a[0],c[1]-a[1]);if(L<3.6)continue;
   const[d,dx,dz]=segDist(x,z,[a[0],a[1],c[0],c[1]]),ex=x-dx,ez=z-dz;if(d>(nm?60:36))continue;const nx=(c[1]-a[1])/L,nz=-(c[0]-a[0])/L;
   if(hint&&nx*hint[0]+nz*hint[1]<.55)continue;const tx=ex+nx*1.2,tz=ez+nz*1.2;if(!building&&(!free(tx,tz)||onRoadAt(tx,tz,0)))continue;
   let sc=building?d-Math.min(L,24)*.06:d*.6-Math.min(L,24)*.12-(nm?28:0);if(!hint){const r=roadNear(ex+nx*9,ez+nz*9,24,true);sc+=r?r.d*.4-(r.w.w>=12?5:0):26}
   if(!best||sc<best.sc)best={sc,b,a,c,edgeKey:a,L,nx,nz,ex,ez}}}
 if(!best&&hint)return findFace(x,z,name,null,building);if(best&&WC_REBUILT(best.b)){const o=.36,m=q=>[q[0]+best.nx*o,q[1]+best.nz*o];best.a=m(best.a);best.c=m(best.c);best.ex+=best.nx*o;best.ez+=best.nz*o}return best}

/* ---- per-front drawing context. u runs along the building edge, d is metres outward, y metres above the front's base ---- */
function mkCtx(f,W,t){
 const ux=(f.c[0]-f.a[0])/f.L,uz=(f.c[1]-f.a[1])/f.L,cx=f.a[0]+ux*t,cz=f.a[1]+uz*t,rot=Math.atan2(uz,ux),nx=f.nx,nz=f.nz;
 const c={cx,cz,nx,nz,ux,uz,rot,W,P:(d,u=0)=>[cx+nx*d+ux*u,cz+nz*d+uz*u]};
 c.y=Math.min(Y(...c.P(.4,-W/2)),Y(...c.P(.4,W/2)),Y(...c.P(.4,0)));
 c.ok=(d,u,pad=.3)=>{const[x,z]=c.P(d,u);return free(x,z)&&!onRoadAt(x,z,pad)};
 c.yAt=(d,u)=>Y(...c.P(d,u));
 c.b=(u,d,y,w,h,dd,col,M=GS)=>{const[x,z]=c.P(d,u);box(gt(M,x,z),x,c.y+y,z,w,h,dd,C(col),rot)};
 c.bt=(u,d,y,w,h,dd,col,M=GS)=>{const[x,z]=c.P(d,u);box(gt(M,x,z),x,Y(x,z)+y,z,w,h,dd,C(col),rot)};
 c.ba=(u,d,yAbs,w,h,dd,col,M=GS)=>{const[x,z]=c.P(d,u);box(gt(M,x,z),x,yAbs,z,w,h,dd,C(col),rot)};
 c.cy=(u,d,y,r0,r1,h,col,n=6,M=GS)=>{const[x,z]=c.P(d,u);cyl(gt(M,x,z),x,Y(x,z)+y,z,r0,r1,h,C(col),n)};
 c.q=(p,col,M=GS,both=true)=>{const w=p.map(([u,d,y])=>{const[x,z]=c.P(d,u);return[x,c.y+y,z]}),A=w[0],B=w[1],D=w[3],e1=[B[0]-A[0],B[1]-A[1],B[2]-A[2]],e2=[D[0]-A[0],D[1]-A[1],D[2]-A[2]];let n=[e1[1]*e2[2]-e1[2]*e2[1],e1[2]*e2[0]-e1[0]*e2[2],e1[0]*e2[1]-e1[1]*e2[0]];const l=Math.hypot(...n)||1;n=n.map(v=>v/l);const G=gt(M,w[0][0],w[0][2]),cc=C(col);G.quad(w[0],w[1],w[2],w[3],n,cc);if(both)G.quad(w[3],w[2],w[1],w[0],n.map(v=>-v),cc)};
 c.tri=(p,col,M=GS)=>{const w=p.map(([u,d,y])=>{const[x,z]=c.P(d,u);return[x,c.y+y,z]}),A=w[0],B=w[1],D=w[2],e1=[B[0]-A[0],B[1]-A[1],B[2]-A[2]],e2=[D[0]-A[0],D[1]-A[1],D[2]-A[2]];let n=[e1[1]*e2[2]-e1[2]*e2[1],e1[2]*e2[0]-e1[0]*e2[2],e1[0]*e2[1]-e1[1]*e2[0]];const l=Math.hypot(...n)||1;n=n.map(v=>v/l);const G=gt(M,w[0][0],w[0][2]),cc=C(col);G.tri(w[0],w[1],w[2],n,cc);G.tri(w[2],w[1],w[0],n.map(v=>-v),cc)};
 c.sign=(draw,u,d,y,w,h)=>{const pt=(uu,yy)=>{const[x,z]=c.P(d,uu);return[x,c.y+yy,z]};TL.push({x:cx,z:cz,pts:[pt(u+w/2,y),pt(u+w/2,y+h),pt(u-w/2,y+h),pt(u-w/2,y)],n:[nx,0,nz],draw})};
 return c}

/* ---- reusable parts ---- */
const pPicnic=(c,u,d,col,alongU)=>{const[x,z]=c.P(d,u),y=Y(x,z),r=c.rot+(alongU?0:Math.PI/2),G=gt(GS,x,z);box(G,x,y+.72,z,1.9,.07,.75,C(col),r);for(const s of[-1,1]){const px=x+Math.cos(r+Math.PI/2)*.7*s,pz=z+Math.sin(r+Math.PI/2)*.7*s;box(G,px,y+.42,pz,1.9,.06,.28,C(col),r)}box(G,x,y,z,1.5,.7,.1,C('#3a2f26'),r)};
const pRound=(c,u,d,top,chair)=>{const[x,z]=c.P(d,u),y=Y(x,z),G=gt(GS,x,z);cyl(G,x,y,z,.07,.07,.74,C('#2c2c2c'),4);cyl(G,x,y+.72,z,.46,.46,.05,C(top),8);for(let k=0;k<2;k++){const a=c.rot+k*Math.PI+Math.PI/2,px=x+Math.cos(a)*.78,pz=z+Math.sin(a)*.78;cyl(G,px,y,pz,.2,.2,.46,C(chair),5)}};
const pUmb=(c,u,d,col,h=2.5)=>{const[x,z]=c.P(d,u),y=Y(x,z),G=gt(GS,x,z);cyl(G,x,y,z,.04,.04,h,C('#4a4a48'),4);cyl(G,x,y+h-.35,z,1.45,.05,.5,C(col),8)};
const pPost=(c,u,d,h,col)=>c.cy(u,d,0,.06,.06,h,col,4);
const pLights=(c,u0,d0,u1,d1,h,sag=.5,n=10,col='#ffd98a')=>{for(let i=0;i<=n;i++){const t=i/n,u=u0+(u1-u0)*t,d=d0+(d1-d0)*t,s=Math.sin(t*Math.PI)*sag;if(!c.ok(d,u))continue;c.bt(u,d,h-s,.12,.12,.12,col,GLT)}};
const pFence=(c,ua,ub,d,kind,col,gate)=>{const L=Math.abs(ub-ua),n=Math.max(1,Math.round(L/1.9)),y0=0,h=kind==='picket'?.95:1.05;for(let i=0;i<=n;i++){const u=ua+(ub-ua)*i/n;if(!c.ok(d,u))continue;c.bt(u,d,0,.1,h,.1,col)}
 for(let i=0;i<n;i++){const u0=ua+(ub-ua)*i/n,u1=ua+(ub-ua)*(i+1)/n,um=(u0+u1)/2;if(gate!==undefined&&Math.abs(um-gate)<.95)continue;if(!c.ok(d,um))continue;if(kind==='wall'){c.bt(um,d,0,Math.abs(u1-u0),.9,.18,col)}else{c.bt(um,d,.35,Math.abs(u1-u0),.07,.06,col);c.bt(um,d,.8,Math.abs(u1-u0),.07,.06,col);if(kind==='picket')for(let k=-2;k<=2;k++)c.bt(um+k*.36,d,0,.06,.85,.05,col)}}};
const pSideFence=(c,u,d0,d1,kind,col)=>{const n=Math.max(1,Math.round(Math.abs(d1-d0)/1.9));for(let i=0;i<=n;i++){const d=d0+(d1-d0)*i/n;if(c.ok(d,u))c.bt(u,d,0,.1,1.0,.1,col)}for(let i=0;i<n;i++){const dm=d0+(d1-d0)*(i+.5)/n;if(c.ok(dm,u)){c.bt(u,dm,.35,.06,.07,Math.abs(d1-d0)/n,col);c.bt(u,dm,.8,.06,.07,Math.abs(d1-d0)/n,col)}}};
function patio(c,p,o){const u0=p.u0??-c.W/2,u1=p.u1??c.W/2;let D=p.d||5,R=0;for(let d=.9;d<=D;d+=.5){if(c.ok(d,u0)&&c.ok(d,u1)&&c.ok(d,(u0+u1)/2)&&c.ok(d,u0*.5+u1*.5+1))R=d;else break}D=Math.min(D,R);if(D<2)return;
 const um=(u0+u1)/2,W=u1-u0;let lo=1e9,hi=-1e9;for(const d of[.4,D])for(const u of[u0,um,u1]){const y=c.yAt(d,u);lo=Math.min(lo,y);hi=Math.max(hi,y)}
 const top=hi+(p.k==='deck'?.16:.04);if(p.k==='deck'||p.k==='slab'){c.ba(um,(.4+D)/2,lo-.25,W,top-lo+.25,D-.4,p.k==='deck'?(p.col||'#8d6b45'):(p.col||'#b8b2a6'));if(p.k==='deck')for(let u=u0+.8;u<u1-.3;u+=.8)c.ba(u,(.4+D)/2,top,.025,.012,D-.5,'#6c4f30')}
 const col=p.tcol||'#8a6a46';let n=0;const rows=Math.max(1,Math.floor((D-1.2)/2.1));
 for(let r=0;r<rows&&n<(p.tab??4);r++){const d=1.7+r*2.2;for(let u=u0+1.5;u<u1-1;u+=2.7){if(n>=(p.tab??4))break;if(!c.ok(d,u))continue;const[x,z]=c.P(d,u);if(OCC.some(q=>Math.hypot(q[0]-x,q[1]-z)<1.5))continue;OCC.push([x,z]);if(p.round)pRound(c,u,d,p.top||'#f1ece0',p.chair||'#333');else pPicnic(c,u,d,col,r%2===0);if(p.umb&&(n%2===0))pUmb(c,u,d,p.umb);n++}}
 if(p.fence){const fc=p.fcol||'#4a3a2a';pFence(c,u0,u1,D,p.fence,fc,p.gate);pSideFence(c,u0,.5,D,p.fence,fc);pSideFence(c,u1,.5,D,p.fence,fc)}
 if(p.lights){for(const u of[u0+.2,u1-.2])if(c.ok(D,u))c.cy(u,D,0,.05,.05,3.3,'#4a4a48',4);pLights(c,u0+.2,D,u1-.2,D,3.2,.6,Math.max(6,Math.round(W*1.2)));pLights(c,u0+.2,D,u0+.2,.6,3.2,.4,6);pLights(c,u1-.2,D,u1-.2,.6,3.2,.4,6)}}
const pQueue=(c,u,d0,n,col)=>{for(let i=0;i<n;i++){const d=d0+i*1.3;if(!c.ok(d,u))break;c.cy(u,d,0,.05,.05,.95,'#8d8f92',5);if(i>0)c.bt(u,d-.65,.78,.03,.03,1.3,col)}};
const pRoll=(c,u0,u1,col,slat)=>{const um=(u0+u1)/2,w=u1-u0;c.b(um,.3,0,w,2.7,.1,col);for(let y=.2;y<2.6;y+=.28)c.b(um,.36,y,w,.04,.04,slat);c.b(um,.38,.2,.35,.1,.06,'#222')};
const pTake=(c,u,w,awnC,awnD)=>{c.b(u,.15,1.05,w,1.1,.12,'#15191c');c.b(u,.7,1.05,w+.3,.07,.7,'#a38a68');c.q([[u-w/2-.15,.2,2.35],[u+w/2+.15,.2,2.35],[u+w/2+.15,1.3,2.05],[u-w/2-.15,1.3,2.05]],awnC);c.b(u,.28,1.1,w-.2,1,.06,'#c6dce2',GG)};
const pAwning=(c,u0,u1,y,dep,c1,c2,stripes)=>{const n=stripes||Math.max(2,Math.round((u1-u0)/.9));for(let i=0;i<n;i++){const a=u0+(u1-u0)*i/n,b=u0+(u1-u0)*(i+1)/n;c.q([[a,.2,y+.45],[b,.2,y+.45],[b,dep,y],[a,dep,y]],i%2?c2:c1)}c.b((u0+u1)/2,dep,y-.28,u1-u0,.28,.06,c1)};
const pGable=(c,u0,u1,y,dep,col,rc)=>{c.q([[u0-.3,.2,y+1.2],[u1+.3,.2,y+1.2],[u1+.3,dep,y],[u0-.3,dep,y]],rc);c.b((u0+u1)/2,dep,y-.35,u1-u0+.6,.35,.08,col);for(const u of[u0+.3,u1-.3])c.cy(u,dep-.3,0,.12,.1,y,'#f3efe6',6);c.tri([[u0-.3,.2,y+1.2],[u1+.3,.2,y+1.2],[(u0+u1)/2,.2,y+2.3]],col)};
const pPlanter=(c,u,d,col,flower)=>{if(!c.ok(d,u))return;c.bt(u,d,0,.9,.5,.5,col);c.bt(u,d,.5,.7,.3,.4,flower)};
const pLantern=(c,u,y,col)=>{c.cy(u,.9,y,.22,.22,.4,col,6,GLT)};
const pMarquee=(c,u,y,w,band,bulb)=>{c.b(u,.7,y,w,1.1,.9,band);for(let i=0;i<=Math.round(w/.55);i++){const uu=u-w/2+i*.55;c.b(uu,1.15,y+.02,.12,.12,.06,bulb,GLT);c.b(uu,1.15,y+.98,.12,.12,.06,bulb,GLT)}};
function bladeFaces(c,u,base,height,near,far,draw){
 const [x,z]=c.P((near+far)/2,u),top=base+height;
 for(const side of[-1,1]){
  const point=(d,y)=>{const [px,pz]=c.P(d,u+side*.17);return [px,c.y+y,pz]};
  const left=side>0?far:near,right=side>0?near:far;
  TL.push({x,z,draw,pts:[point(right,base),point(right,top),point(left,top),point(left,base)],n:[c.ux*side,0,c.uz*side]});
 }
}
function varsityBlade(c){
 const panel='#922b32',light='#ffd78f',base=3.95,height=5.7,u=0;
 c.b(u,1.15,base,.29,height,1.9,panel);
 const draw=(g,w,h)=>{
  const left=w*.33,right=w*.67;
  g.fillStyle=panel;g.fillRect(0,0,w,h);
  g.strokeStyle=light;g.lineWidth=2;g.strokeRect(left+2,2,right-left-4,h-4);
  g.fillStyle=light;g.shadowColor='#ffba55';g.shadowBlur=7;
  g.font='bold 16px Arial';g.textAlign='center';g.textBaseline='middle';
  g.save();g.translate(w/2,0);g.scale(8,1);
  Array.from('VARSITY').forEach((letter,i)=>g.fillText(letter,0,(i+.5)*h/7));
  g.restore();
 };
 bladeFaces(c,u,base,height,.25,2.05,draw);
}

const inoCream='#e5e2d8',inoCap='#f1ede0',inoRed='#ac2636',inoFrame='#dedad2',inoGlass='#354952';
function inNOutWall(c,roof,u,w){
 c.ba(u,.12,roof-.12,w+.10,.18,.24,inoCap);
 c.ba(u,.15,roof-.48,w,.042,.033,inoRed);
 c.ba(u,.15,roof-.68,w,.055,.033,inoRed);
 c.b(u,.09,.79,w,.19,.12,inoRed);
}
function inNOutAwning(c,a,b,depth=1.08){
 c.q([[a,.16,3.30],[b,.16,3.30],[b,depth,2.84],[a,depth,2.84]],inoRed,GS,false);
 const mid=(a+b)/2,w=b-a;
 c.b(mid,depth+.045,2.57,w,.23,.035,inoCap);
 c.sign((g,aw,ah)=>{
  g.fillStyle='#f3eee1';g.fillRect(0,0,aw,ah);
  g.lineWidth=1.8;g.strokeStyle=inoRed;
  for(let x=5;x<aw;x+=13){
   g.beginPath();g.moveTo(x,ah*.81);g.quadraticCurveTo(x+2.5,ah*.59,x+1,ah*.3);
   g.moveTo(x-5,ah*.43);g.quadraticCurveTo(x-2,ah*.16,x+1,ah*.3);
   g.quadraticCurveTo(x+4,ah*.15,x+6,ah*.42);
   g.moveTo(x-4,ah*.55);g.lineTo(x+1,ah*.30);g.lineTo(x+5,ah*.56);g.stroke();
  }
 },mid,depth+.07,2.59,w,.177);
}
function inNOutWindows(c,a,b,door){
 const span=b-a,bays=Math.max(1,Math.round(span/1.3)),width=span/bays;
 for(let j=0;j<bays;j++){
  const u=a+width*(j+.5),entry=Math.abs(u-door)<width*.49;
  const y=entry?.065:.77,h=entry?2.49:1.79;
  c.b(u,.107,y,width-.046,h,.16,inoFrame);
  c.b(u,.203,y+.082,width-.18,h-.18,.048,inoGlass);
  c.b(u,.238,y+h*.75,width-.18,.038,.033,'#a3a4a0');
  if(entry)c.b(u-.34,.24,.97,.081,.29,.09,'#a5a39b');
 }
}
const inNOutName=drawSign('IN-N-OUT',{bg:inoCream,fg:'#a82430',font:'cond',ar:4.5});
function inNOutFront(c){
 const extent=c.W/2;
 const door=3.08;
 inNOutWindows(c,-extent+.31,extent-.22,door);
 inNOutAwning(c,-extent-.08,-.62,1.31);
 inNOutAwning(c,-.62,extent+.10,1.31);
 c.sign(drawSign('2700',{bg:inoCream,fg:inoRed,ar:2.5}),-extent+.95,.163,4.07,1.14,.49);
 const d=2.66;
 c.b(-1.35,1.42,-.025,12.54,.08,2.66,'#b7b6af');
 pFence(c,-7.55,4.84,d,'picket','#292a28',door-.35);
 pSideFence(c,-7.55,.22,d,'rail','#292a28');
 pSideFence(c,4.84,.22,d,'rail','#292a28');
 for(const u of [-5.95,-2.85,.25])pPicnic(c,u,1.98,'#ad9980',true);
 pUmb(c,-3.55,1.84,'#ad2739',2.33);
}
function inNOutSecondary(){
 const b=blds.find(row=>row.name==='In-N-Out Burger'&&row.kind==='ino-restaurant');
 if(!b)return;
 for(let i=0;i<b.poly.length;i++){
  const a=b.poly[i],q=b.poly[(i+1)%b.poly.length],L=Math.hypot(q[0]-a[0],q[1]-a[1]);
  const nx=(q[1]-a[1])/L,nz=-(q[0]-a[0])/L;
  const c=mkCtx({a,c:q,L,nx,nz},L,L/2);
  inNOutWall(c,b.roof,0,L);
  if(nz<-.95&&L>14){
   inNOutWindows(c,L*.13,L*.50,L*.24);
   inNOutAwning(c,L*.12,L*.5);
   c.sign(inNOutName,-3.8,.175,2.96,4.25,.87);
   c.q([[-5.8,.181,4.14],[-1.9,.181,4.14],[-2.22,.181,3.93],[-5.8,.181,3.93]],'#dbaf29');
   c.tri([[-1.45,.181,4.04],[-2.25,.181,4.28],[-2.25,.181,3.80]],'#dbaf29');
  }
  if(nx<-.95&&L>14){
   inNOutWindows(c,-5.4,-3.5,null);inNOutAwning(c,-5.55,-3.4,.87);
   inNOutWindows(c,3.1,5.0,null);inNOutAwning(c,2.98,5.12,.87);
  }
 }
 // The southern overhang sits above an eastbound lane. Only its outer
 // support reaches the pavement; the opening stays clear of the collision shell.
 const a=[-211.19,-671.66],q=[-215.48,-672.03],L=Math.hypot(q[0]-a[0],q[1]-a[1]);
 const c=mkCtx({a,c:q,L,nx:(q[1]-a[1])/L,nz:-(q[0]-a[0])/L},L,L/2);
 c.b(0,4.26,0,L,.81,.54,'#bfb8a9');
 c.b(0,4.26,.81,L,.18,.54,inoRed);
 c.b(0,4.26,.99,L,2.17,.54,inoCream);
 c.ba(0,2.23,c.y+3.01,L,2.36,4.53,inoCream);
 c.ba(0,2.23,c.y+5.34,L+.24,.22,4.68,inoCap);
 for(const side of [-1,1]){
  const u=side*(L/2+.012),[x,z]=c.P(2.15,u),left=side>0?4.23:.20,right=side>0?.20:4.23;
  const point=(d,y)=>{const [px,pz]=c.P(d,u);return [px,c.y+y,pz]};
  TL.push({x,z,draw:inNOutName,pts:[point(right,3.56),point(right,4.45),point(left,4.45),point(left,3.56)],n:[c.ux*side,0,c.uz*side]});
 }
 for(const [x,z,w,d,h] of [
  [-219.6,-685.1,2.22,2.0,1.10],[-211.8,-683.5,2.31,1.75,1.04],[-221.0,-680.7,1.90,1.60,.86],
  [-216.0,-679.5,2.02,2.18,.95],[-212.2,-676.75,2.62,1.91,1.06],[-219.3,-674.7,2.82,1.67,.94]
 ])box(gt(GS,x,z),x,b.roof,z,w,h,d,C('#a4a39c'),.09);
 const paint=C('#e1ddd0');
 for(let i=0;i<10;i++){
  const x=-215.1+i*2.80,z=-663.2+i*.23;
  box(gt(GS,x,z),x,Y(x,z)+.048,z,4.45,.012,.086,paint,Math.PI/2+.082);
 }
 for(const z of [-685.6,-683.1,-680.55]){
  const x=-201.4;
  box(gt(GS,x,z),x,Y(x,z)+.05,z,4.66,.012,.082,paint,.082);
 }
 REPORT.push(['In-N-Out Burger canopy','custom',Math.round(c.cx),Math.round(c.cz),'drive-through',b.name]);
}

function guadRetailWindow(c,u,y,w,h,frame='#535457',glass='#374951'){
 c.b(u,.10,y,w,h,.17,frame);
 c.b(u,.199,y+.082,w-.15,h-.166,.049,glass);
 c.b(u,.23,y+h*.61,w-.15,.037,.035,frame);
}
function gyroFusionFront(c){
 const red='#9b3630',cream='#e8e6df',metal='#c9cbc4',dark='#3c4140',w=c.W;
 c.b(0,.06,0,w,3.66,.13,red);
 c.sign((g,aw,ah)=>{
  g.fillStyle='#a43730';g.fillRect(0,0,aw,ah);
  for(let x=0;x<aw;x+=6)for(let y=-7;y<ah;y+=9){
   const j=y+(x%12?4:0);
   g.fillStyle=(x*11+y*3)%5?'#a33d34':'#92362d';g.fillRect(x,j,5.5,8.4);
   g.fillStyle='#c47968';g.fillRect(x,j,1,7.6);
  }
 },0,.135,.07,w-.03,3.52);
 c.b(0,.082,3.48,w+.16,1.63,.18,cream);
 c.b(0,.184,3.55,w,.044,.033,'#a6a9a3');
 c.b(0,.172,5.06,w+.18,.07,.22,'#d1d2c8');
 for(const u of [-w*.30,w*.31])guadRetailWindow(c,u,.65,w*.24,1.88,'#ded9ca','#344440');
 guadRetailWindow(c,.24,.04,2.16,2.52,metal,dark);
 c.b(.24,.239,.096,.061,2.37,.07,metal);
 for(const u of [.12,.37])c.b(u,.254,1.08,.055,.29,.052,'#b3b5ab');
 c.sign(drawSign('GYRO FUSION',{bg:cream,fg:'#b4783d',font:'bold',ar:4.15}),0,.192,4.08,4.16,1.0);
 c.sign(drawSign('WINGS · FRIED CHICKEN · PHILLY',{bg:'#343b3e',fg:'#f0eee0',sub:'SEAFOOD & MORE',ar:9.5}),0,.196,3.78,4.06,.42);
 const end=w/2-.1,depth=2.72;
 for(const u of [-end,-end*.58,-end*.29,end*.29,end*.59,end]){
  c.bt(u,depth,0,.056,3.73,.065,metal);
  c.b(u,depth*.52,3.60,.066,.062,depth-.12,metal);
 }
 c.b(0,depth,3.60,w-.12,.062,.064,metal);
 c.b(0,.25,3.59,w-.04,.088,.10,metal);
 for(const side of [-1,1]){
  const u=side*w*.34;
  c.bt(u,depth-.16,.01,w*.26,.115,.14,'#d6c7ad');
  c.bt(u,depth+.68,.015,w*.23,.105,.22,'#a65d3e');
  pRound(c,u,1.65,'#6f6556','#484643');
 }
}
function atx1Front(c){
 const w=c.W,cream='#dad6c6',green='#40584b';
 c.b(0,.09,0,w,4.65,.15,cream);
 guadRetailWindow(c,-w*.22,.62,w*.35,1.87,'#b7b4a4','#4d5047');
 guadRetailWindow(c,w*.19,.03,w*.33,2.53,'#b7b4a4','#444944');
 c.sign(drawSign('ATX1',{bg:cream,fg:green,sub:'SMOKE & VAPE',ar:5.5}),0,.185,3.46,w-.58,1.03);
 pAwning(c,-w/2+.06,w/2-.06,2.87,1.05,'#4d6254','#e0dacc',12);
}
function west28thOffice(){
 const name='600 West 28th Street',match=b=>b.name===name;
 const front=findFace(-351.8,-819.6,name,[0,1],match);
 if(!front)return;
 const c=mkCtx(front,front.L,front.L/2),stone='#af9b76',white='#dedfd3',slate='#494f52';
 const extent=c.W/2,bays=22,bayWidth=c.W/bays;
 const stonework=(g,w,h)=>{
  g.fillStyle='#7e7665';g.fillRect(0,0,w,h);
  for(let y=0;y<h;y+=7)for(let j=-16;j<w;j+=17){
   const x=j+(y%2?8:0);
   g.fillStyle=['#b5a78f','#a89b84','#c7ba9e','#958875'][Math.abs(j*3+y*7)%4];
   g.fillRect(x,y+.7,16.2,6.3);
  }
 };
 c.b(0,.04,0,c.W,5.9,.13,slate);
 for(let i=0;i<bays;i++){
  const u=-extent+(i+.5)*bayWidth;
  if(i===5||i===7){
   c.b(u,.15,.02,bayWidth-.055,5.83,.115,stone);
   c.sign(stonework,u,.216,.07,bayWidth-.085,5.71);
   continue;
  }
  const inset=i>=12&&i<=15;
  const depth=inset?-.07:.13;
  c.b(u,depth,3.05,bayWidth-.22,2.27,.106,'#374649');
  c.b(u,depth+.07,4.15,bayWidth-.20,.076,.035,'#b8beb4');
  c.b(u,depth+.075,3.13,.055,2.07,.041,'#b8beb4');
  c.b(u,depth,.17,bayWidth-.24,2.39,.086,i%4===1?'#544c49':'#3d4848');
  c.b(u,depth+.052,.18,.052,2.29,.034,'#b2b9ad');
  if(i===1||i===10||i===14||i===18){
   c.b(u-.20,depth+.089,.43,.72,.51,.045,'#bcb7a9');
   c.b(u+.36,depth+.12,.92,.065,.24,.045,white);
  }
 }
 c.ba(0,.27,front.b.roof-.43,c.W+.23,.43,.73,white);
 c.b(0,.22,5.48,c.W+.07,.36,.84,white);
 for(let i=0;i<=bays;i++){
  const u=-extent+i*bayWidth;
  c.b(u,.38,.04,.106,5.61,.32,white);
  c.b(u,.39,5.54,.16,.2,.77,white);
 }
 const east=findFace(-325.3,-820.7,name,[1,0],match);
 if(east){
  const wing=mkCtx(east,east.L,east.L/2);
  wing.b(0,.042,0,wing.W,5.9,.13,slate);
  for(const u of [-wing.W*.28,0,wing.W*.27]){
   guadRetailWindow(wing,u,3.08,wing.W*.22,2.19,white,'#424c4b');
   guadRetailWindow(wing,u,.08,wing.W*.22,2.47,white,'#3b4445');
  }
  for(const u of [-wing.W*.42,wing.W*.14,wing.W*.14,wing.W*.42])wing.b(u,.23,.06,.12,5.77,.26,white);
  wing.sign(drawSign('600 WEST 28TH',{bg:slate,fg:'#e6e2d4',ar:6}),.01,.251,2.63,3.68,.44);
 }
 const lot=gt(GS,-351,-819);
 ribbon(lot,[[-373.8,-817.8],[-327,-813.9]],6.45,C('#9b978d'),.053);
 ribbon(lot,[[-321.12,-818.25],[-324.15,-820.8]],1.62,C('#b6ad9a'),.060);
 REPORT.push([name,'custom',Math.round(c.cx),Math.round(c.cz),'office frontage',front.b.name]);
}
function guadalupe2801Apron(){
 const site=blds.find(b=>b.name==='2801 Guadalupe Retail Center');
 if(!site)return;
 const facade=findFace(-232.7,-853.2,site.name,[-1,0],b=>b===site);
 if(facade){
  const c=mkCtx(facade,7.35,(facade.L*.40));
  for(const u of [-1.90,.52,2.38])guadRetailWindow(c,u,.62,1.42,1.83,'#b8b8aa','#4c5552');
  c.b(0,.14,3.23,c.W,.36,.21,'#718073');
 }
 const pavement=gt(GS,-232,-844);
 const apron=[[-244.15,-865.65],[-238.9,-853.45],[-233.35,-840.3],[-229.1,-830.05]];
 ribbon(pavement,apron,10.0,C('#aaa398'),.057);
}
function dirtyMartinsFront(c){
 const wall='#e1e0d7',seam='#c3c4bb',green='#45533a',cream='#f1ebd5',rail='#8b4936';
 for(let y=.18;y<5.7;y+=.22)c.b(0,.057,y,c.W,.023,.055,seam);
 c.b(0,.04,5.74,c.W+.22,.12,.28,wall);
 c.b(-1.6,.055,5.86,2.8,.21,.25,wall);
 c.sign(drawSign("MARTIN’S KUM-BAK",{bg:green,fg:cream,ar:7.3}),-.48,.099,4.86,6.85,.91);
 c.sign(drawSign('SINCE',{bg:cream,fg:green,sub:'1926',ar:1.3}),-3.9,.125,4.86,1.12,.84);
 for(const u of [-2.63,-1.83,-1.03]){
  c.b(u,.085,2.85,.81,1.84,.12,'#bcbcb1');
  c.b(u,.16,2.934,.71,1.68,.043,'#2f3736');
 }
 c.sign(drawSign('2808 GUADALUPE',{bg:green,fg:cream,ar:6.8}),2,.105,2.71,3.29,.40);
 c.sign(drawSign('CHEESEBURGERS',{bg:green,fg:cream,ar:2.5,sub:'FRIES · SHAKES · LIMEADE'}),-1.57,.105,1.89,2.46,.85);
 c.b(2.95,.10,.08,1.48,2.48,.18,green);
 c.b(2.95,.221,.19,1.23,2.21,.084,'#303934');
 c.b(2.59,.283,1.0,.07,.17,.055,'#c9b88d');
 pAwning(c,1.25,4.82,2.45,.88,'#4e5b41','#4e5b41',2);

 c.bt(-1.65,1.08,0,5.78,1.54,.16,wall);
 const fenceBottom=c.yAt(1.08,-1.65)-c.y;
 c.sign(drawSign("MARTIN’S KUM-BAK",{bg:wall,fg:'#343d35',sub:'HAMBURGERS  ·  SINCE 1926',font:'cond',ar:4.05}),
  -1.65,1.174,fenceBottom+.07,5.66,1.37);
 for(const u of [-4.59,-1.63,1.28]){
  c.bt(u,1.08,0,.10,1.67,.12,rail);
 }
 c.bt(4.62,1.08,0,.10,1.67,.12,rail);
 const south=findFace(-283.5,-871.4,"Dirty Martin's",[0,1],b=>b.name==="Dirty Martin's");
 if(south){
  const side=mkCtx(south,south.L,south.L/2);
  for(let y=.18;y<5.67;y+=.22)side.b(0,.058,y,side.W,.025,.066,seam);
 }
}
function dirtyMartinsNorthWing(){
 const f=findFace(-278.35,-888.9,"Dirty Martin's north wing",[1,-.42],b=>b.name==="Dirty Martin's north wing");
 if(!f)return;
 const c=mkCtx(f,10,f.L-5.65);
 for(let y=.17;y<3.42;y+=.22)c.b(0,.047,y,10,.022,.075,'#c4c5bc');
 for(const u of [-2.32,0,2.32])guadRetailWindow(c,u,1.1,1.1,.9,'#d3d0c4','#46514c');
 c.sign(drawSign("Dirty Martin’s Place",{bg:'#45533a',fg:'#f1ebd5',ar:6,font:'script'}),
  .27,.113,2.69,5.45,.78);
 const apron=ground.find(g=>g.k==='a'&&g.p[0]?.[0]===-296.2&&g.p[0]?.[1]===-900.4);
 if(apron){
  const pavement=gt(GS,-284,-872),point=(x,z)=>[x,Y(x,z)+.055,z];
  for(let x=-302;x<-266;x+=2)for(let z=-900;z<-846;z+=2){
   if(!insideP(apron.p,x+1,z+1)||!free(x+1,z+1)||onRoadAt(x+1,z+1,.35))continue;
   const color=C((x+z)%4?'#b3ada2':'#b6b0a6');
   pavement.quad(point(x,z),point(x,z+2),point(x+2,z+2),point(x+2,z),UP,color);
  }
 }
 REPORT.push(["Dirty Martin's north wing",'custom',Math.round(c.cx),Math.round(c.cz),'street elevation',f.b.name]);
}
function halalBrosFront(c){
 const trim='#a73437',wood='#8a5136',wall='#afafaa',glass='#414d4e';
 const south=findFace(-206.95,-708.2,'Halal Bros',[1,0],b=>b.name==='Halal Bros');
 if(south){
  const wing=mkCtx(south,south.L,south.L/2);
  guadRetailWindow(wing,0,.68,wing.W-.65,1.68,trim,glass);
  wing.ba(0,.18,south.b.roof-.10,wing.W+.12,.12,.36,trim);
  wing.ba(0,.12,south.b.roof-.01,2.65,1.08,.16,'#d6d5cd');
  wing.sign(drawSign('HALAL BROS',{bg:'#a52838',fg:'#f5eee2',ar:2.3}),0,.225,3.49,2.57,1.0);
 }
 for(let y=.12;y<2.76;y+=.21)c.b(0,.10,y,c.W,.025,.10,'#838985');
 guadRetailWindow(c,2.28,.02,1.40,2.55,'#bcbab0',glass);
 c.b(2.29,.24,1.02,.048,.25,.08,'#b7b4a9');
 guadRetailWindow(c,-.92,.55,2.35,1.72,'#c1c2b8');
 c.b(1.2,.19,0,.18,2.77,.24,trim);
 c.b(.17,.47,2.68,c.W+.05,.20,.72,wall);
 c.sign(drawSign('2712',{bg:wall,fg:'#f0ede4',ar:2.5}),2.21,.852,2.73,.57,.22);
 const a=-c.W*.52,b=c.W*.17,d=2.85,mid=(a+b)/2;
 c.b(mid,1.44,-.025,b-a,.21,2.52,'#776350');
 for(let u=a+.14;u<b;u+=.21)c.b(u,1.44,.18,.018,.012,2.52,'#5d5044');
 for(const u of [a,mid,b]){
  c.bt(u,d,0,.12,2.91,.12,wood);
  c.b(u,d-.13,2.86,.11,.13,2.75,wood);
 }
 c.b(mid,d,2.82,b-a+.19,.15,.16,wood);
 c.q([[a-.13,.18,3.31],[b+.13,.18,3.31],[b+.13,d+.13,2.93],[a-.13,d+.13,2.93]],'#696964',GS,false);
 pFence(c,a,b,d,'rail','#564d45');
 pLights(c,a,d-.10,b,d-.10,2.67,.18,7);
 pRound(c,mid,1.53,'#a58f75','#51534c');
}
function campusHookahFront(c){
 const w=c.W,a=-w/2+.12,b=w/2-.12,wall='#424448',trim='#55524a',wood='#775542',d=3.05;
 c.b(0,.055,.045,w,3.32,.092,wall);
 guadRetailWindow(c,2.65,.14,1.31,2.37,trim,'#263738');
 for(const u of [-3.2,-1.11,1.0])guadRetailWindow(c,u,.51,1.60,1.79,'#595a54','#313c3d');
 c.b(0,.19,3.28,w,.27,.31,'#746f58');
 for(const u of [-3.58,-1.77,.05,1.87,3.65,4.87])
  guadRetailWindow(c,u,4.06,u>3?1.0:1.60,2.18,u>3?'#686653':'#4a4c43','#272f30');
 c.ba(0,.20,49.05,w+.30,.17,.34,'#afa17a');
 c.b(0,1.52,-.08,w,.26,3.08,'#755441');
 for(let u=a;u<=b;u+=.23)c.b(u,1.53,.174,.016,.019,2.86,'#5c483b');
 c.q([[a,.12,3.22],[b,.12,3.22],[b,d,2.79],[a,d,2.79]],'#4b453d',GS,false);
 for(const u of [a,-1.9,1.6,b]){
  c.bt(u,d,0,.10,2.82,.10,wood);
  c.b(u,d/2,2.77,.11,.13,d,wood);
 }
 pFence(c,a,b,d,'picket','#292c28',2.49);
 for(const u of [-3.2,-.6])pRound(c,u,1.49,'#8a7561','#917556');
 pLights(c,a,d-.11,b,d-.11,2.58,.18,11);
 c.ba(-.28,-3.06,50.83,2.77,1.11,.71,'#645247');
 c.ba(-.28,-2.65,51.01,1.92,.57,.11,'#454c47');
 c.ba(-.28,-2.58,50.98,.10,.62,.072,'#9d9080');
 c.q([[-1.94,-3.39,10.92],[1.34,-3.39,10.92],[1.34,-2.39,10.48],[-1.94,-2.39,10.48]],'#5b554b',GS,false);
 c.sign(drawSign('2714 GUADALUPE',{bg:'#c5baa0',fg:'#393a35',ar:5.7}),.45,d-.035,1.12,2.62,.42);
}
function mileHighFront(c,o){
 const w=c.W,a=-w/2+.08,b=w/2-.08,black='#373939',wall='#4c4b48';
 c.b(0,.052,0,w,5.87,.09,wall);
 for(let y=3.22;y<5.57;y+=.145)c.b(0,.10,y,w,.016,.037,Math.round(y*10)%3===0?'#625750':'#494744');
 for(let u=a+.69;u<b;u+=1.36)guadRetailWindow(c,u,.16,1.31,2.61,'#6e6d65','#3b4850');
 c.b(0,.32,3.07,w+.21,.15,.31,'#67625b');
 c.b(0,.36,5.68,w+.30,.21,.31,black);
 c.b(0,.28,3.58,5.26,.89,.18,'#5e624e');
 c.sign(drawSign(o.sign,{bg:'#343934',fg:'#eee7d4',ar:5.3}),0,.388,3.64,5.06,.78);
 const top=47.20,rail='#4b4d47';
 c.ba(0,.36,top+.16,w,.07,.06,rail);
 c.ba(0,.36,top+1.05,w,.08,.074,rail);
 for(let u=a;u<b;u+=.31)c.ba(u,.36,top+.13,.042,.96,.06,rail);
 c.ba(0,-1.38,top,w,.105,3.42,'#7d786f');
 for(const u of [-3.51,1.4])c.ba(u,-2.8,top+.12,1.22,.12,.68,'#85684b');
}
function guadRetailWalk(){
 const west=[
  [-196.7,-702.12],[-200.5,-711.15],[-209.35,-731.5],[-215.1,-749.55],
  [-226.2,-768.9],[-231.5,-782.0]
 ];
 const pave=(a,b,width,lift,color)=>{
  const length=Math.hypot(b[0]-a[0],b[1]-a[1]),count=Math.ceil(length/1.35);
  const dx=(b[0]-a[0])/length,dz=(b[1]-a[1])/length;
  const point=(t,q)=>{
   const x=lerp(a[0],b[0],t)+dz*q,z=lerp(a[1],b[1],t)-dx*q;
   return [x,Y(x,z)+lift,z];
  };
  const G=gt(GS,a[0],a[1]);
  for(let i=0;i<count;i++){
   const t=i/count,n=(i+1)/count;
   G.quad(point(t,width/2),point(t,-width/2),point(n,-width/2),point(n,width/2),UP,color);
  }
 };
 const concrete=C('#c0b7a6');
 for(let i=1;i<west.length;i++)pave(west[i-1],west[i],1.96,.096,concrete);
 pave([-200.65,-711.15],[-207.55,-711.15],2.04,.115,concrete);
 pave([-226.8,-767.1],[-230.72,-773.5],4.5,.075,C('#a9a296'));
}
function guadalupe2828(){
 const site=blds.find(b=>b.kind==='guad-2828-retail');
 if(!site)return;
 const match=b=>b===site;
 const arcade=findFace(-343.8,-993.7,site.name,[0,-1],match);
 const end=findFace(-360.0,-1015.2,site.name,[0,-1],match);
 if(!arcade||!end)return;
 // The juice shop occupies the long west leg. Its entrance faces the lot
 // and the painted corner wraps around the north end toward West 29th.
 const a=[-357.05,-1014.82],b=[-358.35,-994.9],length=Math.hypot(b[0]-a[0],b[1]-a[1]);
 const front={a,c:b,L:length,nx:(b[1]-a[1])/length,nz:-(b[0]-a[0])/length};
 const wall='#e9e5d9',orange='#b76535',leaf='#355447',paint='#d2a143';
 const width=front.L,c=mkCtx(front,width,width/2),top=site.roof-c.y,fascia=3.38;
 for(let i=0;i<site.poly.length;i++){
  const a=site.poly[i],b=site.poly[(i+1)%site.poly.length],L=Math.hypot(b[0]-a[0],b[1]-a[1]);
  const alongArcade=a===arcade.edgeKey;
  const eastWing=a[0]>-359&&b[0]>-359&&a[1]<-994.85&&b[1]<-994.85&&!(a[1]<-1014.7&&b[1]<-1014.7);
  if(eastWing||alongArcade||L<.2)continue;
  const G=gt(GS,a[0],a[1]),top=site.roof,bottom=a===end.edgeKey?c.y+fascia-.05:site.base-.15;
  G.quad([a[0],bottom,a[1]],[a[0],top,a[1]],[b[0],top,b[1]],[b[0],bottom,b[1]],
   [(b[1]-a[1])/L,0,-(b[0]-a[0])/L],C(wall));
 }
 const G=gt(GS,site.cx,site.cz);
 fillR(G,[site.poly],site.roof,C('#c9c6bd'));
 for(const [x,z] of [[-351.2,-982.9],[-341.7,-979.2],[-338.5,-987.2],[-359.9,-997.2]]){
  box(G,x,site.roof-.015,z,1.1,.39,.81,C('#8c8d87'));
 }
 c.b(0,-.035,fascia-.02,width,top-fascia+.01,.16,wall);
 c.b(0,.005,top-.13,width+.14,.13,.25,'#697d68');
 c.b(.16,.092,fascia-.55,width-.14,.57,.22,orange);
 c.b(0,-2.48,-.15,width-.18,fascia,.18,'#514e42');
 c.b(.17,-1.15,fascia-.61,width-.20,.14,2.46,'#9b7953');
 for(const u of [-width/2+.55,-6.3,2.8,width/2-.26]){
  c.bt(u,-.08,0,.125,fascia-.55,.13,'#9f5932');
  c.bt(u,-.08,0,.32,.57,.34,'#b2aaa0');
 }

 const mural=(part)=>(g,w,h)=>{
  g.fillStyle=wall;g.fillRect(0,0,w,h);
  g.save();g.translate(part==='side'?w*.15:w*.5,h*.41);
  for(let i=0;i<3;i++){
   g.strokeStyle=[leaf,'#84a176',paint][i];g.lineWidth=2.5;
   g.beginPath();g.moveTo(-w*.56,h*.41-i*5);
   g.bezierCurveTo(-w*.19,h*.46-i*3,-w*.40,-h*.27-i*4,w*.04,-h*.30-i*3);
   g.bezierCurveTo(w*.36,-h*.32-i*3,w*.20,h*.38-i*4,w*.59,h*.39-i*5);
   g.stroke();
  }
  g.fillStyle=leaf;g.beginPath();g.ellipse(w*.08,h*.10,w*.20,h*.44,0,Math.PI,0);g.closePath();g.fill();
  g.fillStyle=paint;
  for(let i=0;i<6;i++){
   const q=Math.PI*(1+i/6),t=q+Math.PI/6;
   g.beginPath();g.moveTo(w*.08,h*.10);
   g.ellipse(w*.08,h*.10,w*.161,h*.346,0,q+.055,t-.055);g.closePath();g.fill();
  }
  g.restore();
  if(part==='side')return;
  g.textAlign='center';g.textBaseline='middle';
  g.font='italic 900 51px Georgia,serif';g.lineWidth=9;g.strokeStyle=leaf;
  g.strokeText('JuiceLand',w*.56,h*.74);g.fillStyle=paint;g.fillText('JuiceLand',w*.56,h*.74);
 };
 c.sign(mural('front'),-4.9,.061,fascia+.28,10.1,top-fascia-.51);
 c.sign(drawSign('Where Drinks Come True!',{bg:orange,fg:'#fbecd1',font:'script',ar:12}),
  2.1,.215,fascia-.48,9.22,.39);
 const wing=mkCtx(end,end.L,end.L/2);
 wing.b(0,.025,fascia-.55,end.L,.57,.19,orange);
 wing.sign(mural('side'),.08,.047,fascia+.29,end.L-.30,top-fascia-.55);
 wing.b(0,-1.69,0,end.L-.11,fascia-.59,.16,'#485043');
 for(const u of [2.2,6.9]){
  const h=fascia+.62;
  guadRetailWindow(c,u,h,3.35,2.51,'#e4dfcd','#344b47');
  for(const off of [-.82,0,.82])c.b(u+off,.229,h+.12,.057,2.18,.062,'#ded8c9');
  pAwning(c,u-1.86,u+1.86,h+2.54,.59,'#ba703e','#b96a38',4);
 }
 c.b(1.9,-2.29,.08,3.45,2.44,.13,'#344d47');
 c.b(1.9,-2.21,.11,.09,2.40,.059,'#d0c8ad');
 c.sign(drawSign('EXPLODED RECORDS',{bg:'#343d38',fg:'#f5e5ca',ar:6.7}),1.9,-2.18,1.96,1.60,.22);
 for(const u of [-7,2.9,7.4]){
  c.cy(u,-.43,0,.24,.20,.41,'#a2a097',8);
  c.cy(u,-.43,.38,.21,.29,.44,'#5f724d',7);
 }
 const shop=mkCtx(arcade,arcade.L,arcade.L/2),shopTop=site.roof-shop.y;
 shop.b(0,-.035,fascia,shop.W,shopTop-fascia,.17,'#c7c5b9');
 shop.b(0,-1.18,0,shop.W-.16,fascia,.17,'#4d5049');
 shop.b(0,.17,fascia-.37,shop.W+.1,.37,.68,'#4f5554');
 for(const [u,name] of [[-7,'1 HOUR FILM LAB'],[-1.7,'POKE BOWL']]){
  shop.b(u,-1.02,.05,3.64,2.52,.17,'#b4b0a5');
  shop.b(u,-.91,.13,3.37,2.32,.053,'#4d605d');
  for(const offset of [-.59,.59])shop.b(u+offset,-.88,.16,.052,2.29,.032,'#cac4b2');
  shop.sign(drawSign(name,{bg:'#3c4340',fg:'#f2e8d5',ar:6.3}),u,.03,fascia-.60,3.55,.42);
 }
 const parking=[[-357.2,-1009.0],[-339.0,-1013.0],[-333.3,-1002.5],[-332.4,-992.8],[-357.5,-995.0]];
 const pt=(x,z)=>[x,Y(x,z)+.043,z];
 const underCover=(u,d)=>pt(...c.P(d,u));
 for(let u=-width/2;u<width/2;u+=1)for(let d=-2.38;d<1.2;d+=.9){
  const u1=Math.min(u+1,width/2),d1=Math.min(d+.9,1.20);
  G.quad(underCover(u,d),underCover(u1,d),underCover(u1,d1),underCover(u,d1),UP,C('#8c877b'));
 }
 for(let x=-358;x<-332;x+=2)for(let z=-1014;z<-992;z+=2){
  if(!insideP(parking,x+1,z+1)||!free(x+1,z+1)||onRoadAt(x+1,z+1,.35))continue;
  G.quad(pt(x,z),pt(x,z+2),pt(x+2,z+2),pt(x+2,z),UP,C('#858178'));
 }
 REPORT.push(['JuiceLand','custom',Math.round(c.cx),Math.round(c.cz),'2828 Guadalupe',site.name]);
}
function guadFoodCourt(){
 const [x,z]=[-227.9,-769.85],G=gt(GS,x,z);
 function trailer(cx,cz,body){
  const y=Y(cx,cz),angle=-1.5;
  box(G,cx,y+.39,cz,5.63,2.26,2.22,C(body),angle);
  box(G,cx,y+2.65,cz,5.48,.13,2.14,C('#c2c4bf'),angle);
  box(G,cx+1.14,y+1.13,cz,.074,1.03,2.24,C('#2c3839'),0);
  box(G,cx+1.37,y+1.12,cz,.56,.085,2.31,C('#8c8e86'),0);
  for(const dx of [-.85,.85])for(const dz of [-.7,.65])
   cyl(G,cx+dx,y+.03,cz+dz,.25,.25,.44,C('#2b2c2a'),8);
 }
 trailer(-234.4,-769.9,'#9e9c95');
 trailer(-234.0,-763.85,'#bbb6ab');
 for(const [px,pz] of [[-229.0,-771.3],[-227.8,-766.45],[-228.6,-763.3]]){
  const y=Y(px,pz),red=C('#963d32');
  cyl(G,px,y,pz,.05,.05,2.35,C('#77736a'),5);
  cyl(G,px,y+2.22,pz,1.05,.06,.28,red,8);
  cyl(G,px,y+.78,pz,.61,.61,.05,C('#8c7460'),8);
 }
 REPORT.push(['28th Street Food Court','custom',Math.round(x),Math.round(z),'trailers','2718 Guadalupe']);
}

function mockingbirdFront(c){
 const W=c.W,cream='#d7d6ce',brick='#793f3a',dark='#2c2925',timber='#675143';
 c.b(0,.13,0,W,4.36,.25,cream);
 c.b(0,.275,0,W,2.38,.065,brick);
 for(let y=.11;y<2.38;y+=.145)c.b(0,.314,y,W,.013,.024,'#91524a');
 c.b(0,.31,2.72,W+.12,1.57,.23,cream);
 for(let y=2.81;y<4.26;y+=.117)c.b(0,.428,y,W+.12,.018,.021,'#aaa9a1');
 c.b(0,.37,4.29,W+.2,.12,.40,'#e2e1d7');
 c.b(0,.73,2.64,W+.12,.12,1.04,'#b5b3aa');
 c.b(0,1.22,2.59,W+.15,.11,.09,'#88867d');
 c.b(0,1.01,2.61,W-.42,.036,.036,dark);
 for(let u=-W*.45;u<W*.46;u+=.38)c.b(u,1.02,2.545,.043,.068,.043,'#f4dbac',GLT);
 for(const u of [-W*.48,W*.095,W*.48])c.b(u,.52,.03,.18,2.56,.12,brick);

 const entry=W*.26,window=-W*.065,sign=-W*.295,sideDoor=-W*.415;
 c.b(entry,.365,.02,W*.32,2.60,.09,dark);
 for(const u of [entry-W*.095,entry+W*.068]){
  c.b(u,.421,.08,.98,2.43,.07,'#302e28');
  c.b(u,.467,.22,.83,2.08,.03,'#454e4a');
  c.b(u,.502,.98,.053,.29,.053,'#aba399');
 }
 c.b(entry+.02,.507,1.21,W*.28,.051,.055,timber);
 const ww=W*.266;
 c.b(window,.386,.43,ww+.21,2.13,.074,timber);
 c.b(window,.432,.84,ww,1.63,.048,dark);
 c.b(window,.474,.95,ww-.13,1.55,.027,'#534e40',GG);
 c.b(window,.49,.83,ww+.25,.12,.20,'#7b6651');
 c.b(window,.50,2.14,ww,.34,.032,'#282823');
 c.b(window,.495,.33,ww+.11,.51,.13,'#574637');
 for(let y=.37;y<.82;y+=.12)c.b(window,.565,y,ww+.10,.014,.018,'#806b51');
 c.sign((g,w,h)=>{
  g.fillStyle='#d7cfbb';g.fillRect(0,0,w,h);
  g.strokeStyle=g.fillStyle=dark;g.lineWidth=h*.033;
  g.beginPath();g.moveTo(w*.12,h*.85);g.lineTo(w*.76,h*.33);g.lineTo(w*.91,h*.46);
  g.moveTo(w*.65,h*.43);g.lineTo(w*.82,h*.15);g.stroke();
  g.beginPath();g.ellipse(w*.53,h*.48,w*.076,h*.16,-.31,0,Math.PI*2);g.fill();
  g.beginPath();g.moveTo(w*.50,h*.48);g.lineTo(w*.29,h*.74);g.lineTo(w*.55,h*.58);g.fill();
  g.beginPath();g.ellipse(w*.587,h*.35,w*.04,h*.10,0,0,Math.PI*2);g.fill();
  g.beginPath();g.moveTo(w*.61,h*.30);g.lineTo(w*.67,h*.36);g.lineTo(w*.61,h*.41);g.fill();
 },window,.549,2.17,ww*.46,.27);
 for(const u of [window-ww*.23,window+ww*.23])c.b(u,.55,2.14,.034,.34,.029,'#cec5b4');
 for(const u of [window-ww*.33,window+ww*.33])c.b(u,.49,.91,.053,1.60,.05,timber);
 c.sign(drawSign('PARKING IN BACK',{bg:timber,fg:'#f2ece0',font:'cond',ar:5.1}),window,.58,.48,ww-.35,.31);
 c.b(sideDoor,.363,.04,.86,2.43,.07,dark);
 const planter=entry-W*.08;
 c.cy(planter,1.16,0,.44,.51,.39,'#747e7b',16);
 for(let y=.09;y<.39;y+=.075)c.cy(planter,1.16,y,.48,.49,.022,'#a5ada6',16);
 c.cy(planter,1.16,.37,.47,.47,.035,'#40382d',16);
 for(const [offset,rise] of [[-.22,.14],[-.1,.24],[.03,.12],[.15,.2],[.25,.11]]){
  c.cy(planter+offset,1.18,.40,.075,.024,rise,'#607847');
 }

 const signW=W*.19;
 c.b(sign,.39,.16,signW+.09,2.28,.12,'#473f35');
 c.sign((g,w,h)=>{
  g.fillStyle='#e8e0cf';g.fillRect(0,0,w,h);
  g.fillStyle='#37312b';g.textAlign='center';g.font='800 29px Georgia';
  g.save();g.translate(w/2,0);g.scale(1.43,1);
  g.fillText('MOCKINGBIRD',0,h*.24);g.font='13px Georgia';g.fillText('SALOON',0,h*.37);g.restore();
  g.strokeStyle='#3a342d';g.lineWidth=2;g.beginPath();g.moveTo(w*.12,h*.88);g.lineTo(w*.81,h*.63);g.lineTo(w*.91,h*.68);g.stroke();
  g.beginPath();g.ellipse(w*.59,h*.63,w*.057,h*.073,-.55,0,Math.PI*2);g.fill();
  g.beginPath();g.moveTo(w*.56,h*.64);g.lineTo(w*.43,h*.77);g.lineTo(w*.63,h*.69);g.fill();
  g.beginPath();g.arc(w*.642,h*.57,h*.054,0,Math.PI*2);g.fill();
  g.beginPath();g.moveTo(w*.65,h*.55);g.lineTo(w*.70,h*.56);g.lineTo(w*.65,h*.58);g.fill();
 },sign,.455,.21,signW,2.19);
 const blade=-W*.427;
 c.b(blade,.58,3.02,.19,.71,.96,dark);
 bladeFaces(c,blade,3.06,.63,.16,1.02,
  drawSign('MOCKINGBIRD',{bg:'#eee9dd',fg:dark,sub:'SALOON',font:'slab',ar:1.35}));
}

function mediciFront(c){
 const dark='#292725',glass='#98a7a6',width=c.W-.42;
 c.b(0,.55,2.93,c.W,.24,.95,dark);
 c.sign(drawSign('MEDICI ROASTING',{bg:dark,fg:'#eee9dc',font:'cond',ar:12}),0,1.035,2.96,width,.19);
 c.b(0,.13,3.2,c.W,3.5,.35,'#71695c');
 c.b(0,.33,3.7,width-.5,2.62,.04,'#424442');
 c.b(0,.36,3.76,width-.61,2.5,.03,glass,GG);
 for(let i=0;i<=4;i++)c.b((i/4-.5)*(width-.5),.41,3.7,.085,2.62,.13,dark);
}

function arabCowboyFront(c){
 const navy='#313c50',trim='#ddd4c1',gold='#c59828',shade='#171e26',width=c.W;
 c.b(0,.107,0,width,3.64,.2,navy);
 for(let y=.19;y<3.6;y+=.213)c.b(0,.22,y,width,.017,.02,'#273141');
 for(const u of [-3.72,-2.02,2.04,3.7]){
  c.b(u,.24,.83,1.38,1.81,.12,trim);
  c.b(u,.315,.95,1.16,1.57,.052,'#47575e');
  c.b(u,.349,1.83,1.16,.069,.052,shade);
 }
 c.b(0,.25,.04,1.49,2.64,.15,trim);
 c.b(0,.349,.055,1.15,2.45,.10,gold);
 c.b(0,.414,.23,.91,2.06,.041,'#2b373c');
 c.b(.42,.46,1.12,.066,.31,.06,'#a09470');
 c.b(0,.27,3.56,width+.18,.12,.31,trim);
 const sign=drawSign('ARAB COWBOY',{bg:'#542d24',fg:'#f5d9a0',sub:'CAFÉ & HOOKAH LOUNGE',font:'serif',ar:3.0,border:'#cf9a53'});
 c.b(0,.24,2.84,3.1,.64,.13,shade);
 c.sign(sign,0,.315,2.87,3.02,.58);
}

function rossmannFront(c){
 const brick='#545557',mortar='#4a4b4c',black='#25282a',glass='#63777e';
 const width=c.W,door=width*.28,window=door-3.49;
 c.b(0,.10,0,width,6.58,.16,brick);
 for(let y=.13;y<6.55;y+=.128)c.b(0,.19,y,width,.015,.024,mortar);
 c.b(door,.205,.08,1.34,2.7,.1,black);
 c.b(door,.265,.25,1.08,2.26,.05,glass);
 c.b(door+.43,.32,1.15,.057,.32,.07,'#a2a4a4');
 c.b(window,.218,.35,4.8,2.42,.09,black);
 c.b(window,.275,.46,4.56,2.16,.035,glass);
 for(let u=window-2.27;u<=window+2.28;u+=.456)c.b(u,.315,.46,.035,2.16,.045,black);
 for(let y=.61;y<2.59;y+=.49)c.b(window,.318,y,4.56,.04,.05,black);
 for(const u of [door-2.9,door-7.7]){
  c.b(u,.228,4.10,1.23,2.12,.09,black);
  c.b(u,.294,4.18,1.06,1.94,.043,'#40545c');
  c.b(u,.338,4.64,1.08,.058,.051,black);
 }
 c.sign(drawSign('ROSSMANN GROUP',{bg:'#23343d',fg:'#9ee9e1',glow:'#5debcf',ar:5}),window,.348,1.93,1.78,.35);
 c.sign(drawSign('2410',{bg:'#24292a',fg:'#e5d8ae',ar:1.75}),door-.89,.34,1.58,.36,.20);
 pAwning(c,window-2.48,door+1.35,2.83,1.15,black,'#2d2f32',2);
}

function rallyTheaterFront(c){
 const cream='#eee2c2',navy='#25425c',metal='#566777',orange='#b94e17',light='#ffd68d';
 const trim=c.W/2-.46;
 for(const u of[-trim,trim]){
  c.b(u,.33,0,.81,3.02,.2,navy);
  for(let y=.28;y<3;y+=.28)c.b(u,.435,y,.79,.014,.012,'#9b9d93');
 }
 c.b(0,.98,3.22,c.W,.36,1.85,metal);
 c.b(0,1.89,3.58,c.W,.27,.085,orange);
 for(let u=-c.W/2+.15;u<c.W/2;u+=.27)for(const y of[3.63,3.76])c.b(u,1.95,y,.061,.061,.044,light,GLT);
 const base=3.85,height=4.75;
 c.b(0,1.13,base,.29,height,1.98,orange);
 const draw=(g,w,h)=>{
  g.fillStyle=cream;g.fillRect(0,0,w,h);
  g.fillStyle=orange;g.fillRect(0,0,w,h*.34);
  g.fillStyle=cream;g.font='800 31px Arial';g.textAlign='center';g.textBaseline='middle';
  g.fillText('TEXAS',w/2,h*.18);
  g.fillStyle=navy;g.font='800 24px Arial';g.fillText('RALLY HOUSE',w/2,h*.62);
 };
 bladeFaces(c,0,base,height,.15,2.12,draw);
 for(let y=base+.12;y<base+height;y+=.17)c.b(0,2.145,y,.09,.068,.055,light,GLT);
}

function cavaExterior(c){
 const brick='#bdad98',mortar='#a69a8a',cream='#d1c3af',pillar=c.W/2-.26;
 c.b(0,.12,2.77,c.W,2.36,.31,brick);
 for(let y=2.92;y<5.1;y+=.16)c.b(0,.285,y,c.W,.014,.018,mortar);
 for(const u of[-pillar,-1,1,pillar])c.b(u,.4,0,.44,5.34,.28,cream);
 c.b(0,.59,3.32,3.42,.49,.13,'#28292a');
 c.sign(drawSign('CAVA',{bg:'#28292a',fg:'#f3ead7',font:'bold',ar:7.4}),0,.66,3.36,3.27,.41);

 const face=findFace(-226,-282,'CAVA',[0,-1],b=>b.name==='CAVA');
 if(!face||face.nz>-.8||face.L<12)return;
 const side=mkCtx(face,Math.min(17,face.L-.5),face.L/2);
 const paint=(g,w,h)=>{
  g.fillStyle='#eae4d9';g.fillRect(0,0,w,h);
  const colors=['#388c8c','#db765f','#d89f42','#75639b','#31785a'];
  for(let i=0;i<16;i++){
   const x=(i*137)%w,y=(i*37)%h;
   g.fillStyle=colors[i%colors.length];g.beginPath();
   g.ellipse(x,y,21+(i%4)*13,8+(i%3)*9,(i%4)*.75,0,Math.PI*2);g.fill();
  }
 };
 side.sign(paint,1.9,.045,.35,10,3.85);
 patio(side,{k:'slab',d:3.15,tab:2,umb:'#982d33',round:true,top:'#eeece3',chair:'#ac4638',fence:'rail',fcol:'#303331',gate:0});
}

function bambaFront(c){
 const wood=['#735040','#7d5947','#6e4e40','#815b48','#765443'];
 const boards=Math.round(c.W/.16), spacing=c.W/boards;
 for(let i=0;i<boards;i++){
  const u=(i+.5)*spacing-c.W/2;
  c.b(u,.27,2.77,spacing-.009,2.23,.21,wood[(i*7+Math.floor(i/3))%wood.length]);
 }
 c.b(0,.33,2.69,c.W,.095,.25,'#50372a');
 const w=c.W*.77;
 c.b(0,.51,3.69,w,.83,.19,'#362f2d');
 c.sign(drawSign('MO BAMBA',{bg:'#362f2d',fg:'#f1d3b8',sub:'CARDS & COLLECTIBLES',font:'bold',ar:w/.78}),0,.618,3.71,w-.08,.78);
 c.sign(drawSign('2350',{bg:'#735040',fg:'#d6aa62',font:'serif',ar:3.3}),0,.385,2.91,.85,.26);
}

function ventureFront(c){
 const charcoal='#282a2b', plaster='#575651', silver='#b5b8b0';
 c.b(0,.21,2.63,c.W,1.71,.35,charcoal);
 for(const u of [-c.W/6,c.W/6])c.b(u,.402,2.68,.016,1.61,.025,'#3b3b3b');
 c.b(0,.25,4.34,c.W,.10,.38,'#dad5c8');
 const w=c.W*.89;
 c.sign(drawSign('venture19',{bg:charcoal,fg:'#f4ede1',font:'serif',ar:w/.91}),0,.426,3.06,w,.91);
 for(const u of [-c.W*.46,c.W*.46])c.b(u,.28,-.20,.42,2.86,.29,plaster);
 c.b(0,.43,2.25,1.41,.07,.08,silver);
 c.b(0,.41,2.31,1.40,.30,.03,'#727e7b',GG);
 c.sign(drawSign('2346',{bg:'#626962',fg:'#f2e4c7',font:'bold',ar:3.2}),0,.442,2.39,.48,.15);
}

function centroFront(c){
 const cream='#eee6d2', molding='#d0c6b1', black='#252628', edge=c.W*.47;
 c.b(0,.21,2.65,c.W,2.32,.36,cream);
 c.b(0,.26,4.91,c.W,.16,.43,molding);
 c.b(0,.25,5.04,c.W*.62,.46,.41,cream);
 c.b(0,.31,5.45,c.W*.68,.11,.45,molding);
 for(const u of [-edge,edge]){
  c.b(u,.59,-.2,.34,5.21,1.00,cream);
  for(const y of [.14,4.52,4.79,4.99])c.b(u,.61,y,.47,.09,1.1,molding);
 }
 const roundel=(g,w,h)=>{
  g.fillStyle=cream;g.fillRect(0,0,w,h);
  for(const [r,col] of [[.44,'#7d422e'],[.415,'#fcf5dd'],[.39,'#222a31']]){
   const rr=r*h;
   g.fillStyle=col;g.beginPath();g.ellipse(w/2,h/2,rr*w/h,rr,0,0,Math.PI*2);g.fill();
  }
 };
 c.sign(roundel,0,.55,3.83,1.15,1.15);
 c.sign(drawSign('centro',{bg:cream,fg:black,font:'bold',sub:'coffee',ar:4.3}),0,.418,3.35,2.41,.56);
 pAwning(c,-c.W/2+.04,c.W/2-.04,3.04,1.42,black,black,1);
 pLights(c,-edge,.92,edge,.92,2.71,.11,9,'#ffda96');
 for(const u of [-c.W*.34,c.W*.34]){
  pFence(c,u-.50,u+.50,.91,'picket','#8d6e4f');
  if(c.ok(1.15,u))pPlanter(c,u,1.15,'#5d6262','#3a5834');
 }
}

function varsityBuildingFront(c){
 // The visible street wall spans three separately surveyed volumes.
 const a=[-229.5,-112.0], end=[-231.4,-90.3], length=Math.hypot(end[0]-a[0],end[1]-a[1]);
 const facade=mkCtx({a,c:end,L:length,nx:(end[1]-a[1])/length,nz:(a[0]-end[0])/length},length,length/2);
 const brick='#665446', mortar='#948171', metal='#313333', cream='#c6bba4';
 const wall=(g,w,h)=>{
  g.fillStyle=brick;g.fillRect(0,0,w,h);
  g.strokeStyle=mortar;g.lineWidth=.85;g.beginPath();
  for(let y=0,row=0;y<h;y+=3.6,row++){
   g.moveTo(0,y);g.lineTo(w,y);
   for(let x=(row%2)*3.5;x<w;x+=7){g.moveTo(x,y);g.lineTo(x,y+3.6)}
  }
  g.stroke();
 };
 facade.sign(wall,0,.47,3.07,length,5.9);
 const bounds=[-length/2,-length*.19,.04*length,.27*length,length/2];
 for(let i=0;i<4;i++){
  const u=(bounds[i]+bounds[i+1])/2, w=bounds[i+1]-bounds[i]-.57;
  facade.b(u,.50,4.42,w,2.22,.045,'#374145');
  facade.b(u,.53,4.42,w,2.22,.015,'#52636b',GG);
  for(const x of [-w/2,-w/6,w/6,w/2])facade.b(u+x,.54,4.41,.065,2.25,.08,metal);
  for(const y of [4.43,5.96,6.65])facade.b(u,.54,y,w,.07,.08,metal);
  facade.b(u,.55,4.34,w+.17,.10,.16,cream);
  if(i===3)continue; // The adjacent Miss Behavin glazing is drawn by its own storefront.
  facade.b(u,.16,-.27,w,3.42,.32,brick);
  facade.b(u,.37,.18,w-.18,2.89,.06,'#4b5654',GG);
  for(const x of [-w/2,-w/6,w/6,w/2])facade.b(u+x,.42,.15,.067,2.96,.09,metal);
  facade.b(u,.43,.10,w,.15,.19,'#938573');
  facade.b(u,.43,2.79,w,.075,.09,metal);
  if(i>0){
   const number=i===1?'2330':'2324';
   facade.b(u,.45,.04,1.4,2.35,.09,metal);
   for(const x of [-.34,.34])facade.b(u+x,.51,.23,.53,1.89,.035,'#706d61',GG);
   facade.sign(drawSign(number,{bg:metal,fg:'#cfb481',font:'serif',ar:3.1}),u,.54,2.40,.53,.17);
  }
 }
 for(const u of bounds)facade.b(u,.38,-.25,.32,3.66,.24,brick);
 facade.b(0,.80,3.11,length,.13,1.43,metal);
 facade.b(0,.75,6.98,length,.18,1.23,cream);
 facade.b(0,.77,7.18,length,.12,1.38,'#874337');
 for(let u=-length/2+.35;u<length/2;u+=.86){
  facade.b(u,.82,3.00,.049,.119,1.39,metal);
  facade.b(u,.67,6.86,.10,.13,.98,'#83584a');
 }
 const sw=c.W*.78;
 c.sign(drawSign('Miss Behavin',{bg:metal,fg:'#f1e1ce',font:'serif',ar:sw/.49}),0,.57,3.73,sw,.49);
}

function resaleFront(c){
 const navy='#24394d', seam='#192938', white='#dfdfd8', aluminum='#acb4b5';
 c.b(0,.23,2.83,c.W,1.94,.44,navy);
 for(let i=1;i<5;i++)c.b(c.W*(i/5-.5),.46,2.84,.025,1.89,.025,seam);
 c.b(0,.46,3.68,c.W,.018,.025,seam);
 c.b(0,.64,2.78,c.W,.12,1.21,aluminum);
 c.b(0,.37,2.50,c.W,.26,.55,white);
 for(let i=0;i<4;i++){
  const u=c.W*((i+.5)/4-.5);
  c.q([[u-.025,.3,3.49],[u+.025,.3,3.49],[u+.025,1.22,2.91],[u-.025,1.22,2.91]],aluminum);
  c.b(u,.78,2.62,.085,.17,.085,seam);
 }
 const w=c.W*.53;
 c.sign(drawSign('2nd STREET',{bg:navy,fg:'#f34d5e',font:'bold',ar:w/.72}),0,.482,3.64,w,.72);
 c.sign(drawSign('2304',{bg:'#343a3d',fg:'#f1eddf',font:'bold',ar:2.8}),c.W*.11,.465,2.02,.33,.12);
}

function barefootFront(c){
 const brick='#815142', mortar='#a6836a', canopy='#4e5c60', stone='#c9b293';
 const shape=(u)=>5.38+.7*Math.max(0,1-(u/(c.W*.24))**2);
 const texture=(g,w,h)=>{
  g.fillStyle=brick;g.fillRect(0,0,w,h);
  g.strokeStyle=mortar;g.lineWidth=1;g.beginPath();
  for(let y=0,row=0;y<h;y+=4,row++){
   g.moveTo(0,y);g.lineTo(w,y);
   for(let x=(row%2)*4;x<w;x+=8){g.moveTo(x,y);g.lineTo(x,y+4)}
  }
  g.stroke();
 };
 c.sign(texture,0,.48,2.94,c.W,2.44);
 for(let i=0;i<12;i++){
  const u=(i/12-.5)*c.W,v=((i+1)/12-.5)*c.W;
  c.q([[u,.481,5.36],[v,.481,5.36],[v,.481,shape(v)],[u,.481,shape(u)]],brick);
  c.q([[u,.493,shape(u)-.075],[v,.493,shape(v)-.075],[v,.493,shape(v)],[u,.493,shape(u)]],mortar);
 }
 const w=c.W/3;
 for(const u of [-w,0,w]){
  c.b(u,.65,2.73,w-.18,.22,1.26,canopy);
  c.b(u,1.30,2.76,w-.18,.17,.075,'#8c9898');
 }
 for(const u of [-c.W*.48,-w/2,w/2,c.W*.48]){
  c.b(u,.31,-.3,.45,3.34,.36,brick);
  for(let y=.12;y<2.7;y+=.11)c.b(u,.5,y,.45,.012,.01,mortar);
 }
 for(const [u,title] of [[w,'CAMPUS'],[0,'Barefoot'],[-w,'OUTFITTER']]){
  const sw=w*(u===0 ? .72 : .84),h=u===0 ? .65 : .45;
  c.sign(drawSign(title,{bg:'#825548',fg:'#f1dac3',border:stone,font:u===0?'script':'bold',ar:sw/h}),u,.50,3.67,sw,h);
 }
 c.sign(drawSign('WUKASCH',{bg:stone,fg:'#736557',font:'serif',ar:4.1}),0,.50,4.68,1.55,.38);
}

function palaceFront(c,o){
 const wall='#747777', brick='#999995', mortar='#797a77', cap='#c7bbaa', frame='#403e3b';
 const label=(ctx,u,w)=>ctx.sign(drawSign('SHOE PALACE',{bg:wall,fg:'#ffe6e2',glow:'#d5484f',font:'bold',ar:w/.77}),u,.35,3.91,w,.77);
 const crown=ctx=>{
  ctx.b(0,.125,3.55,ctx.W,1.36,.27,wall);
  ctx.b(0,.15,4.91,ctx.W,.30,.34,cap);
 };
 crown(c);
 const count=6, bay=c.W/count, entrance=bay*1.5;
 c.b(0,.08,-.35,c.W,3.94,.16,wall);
 for(let i=0;i<count;i++){
  const u=(i+.5)*bay-c.W/2, door=Math.abs(u-entrance)<.05, glass=bay-.57;
  c.b(u,.25,door ? .06 : .28,glass,door ? 2.77 : 2.66,.05,'#779194',GG);
  c.b(u,.3,door ? .04 : .23,.075,2.73,.075,frame);
  c.b(u,.3,2.94,glass,.075,.075,frame);
 }
 for(let i=0;i<=count;i++){
  const u=(i/count-.5)*(c.W-.41);
  c.b(u,.43,-.27,.41,3.83,.59,brick);
  for(let y=.13;y<3.51;y+=.105)c.b(u,.73,y,.41,.012,.014,mortar);
 }
 label(c,c.W*.12,c.W*.56);
 const face=findFace(-240,-170,o.name,[0,-1],o.building);
 if(!face||face.nz>-.89||face.L<20)return;
 const side=mkCtx(face,face.L-.25,face.L/2);
 crown(side);
 side.b(0,.10,-.42,side.W,4.06,.21,wall);
 const palette=['#87908d','#c0bfb6','#a9aaa4','#a69995','#576468','#afa29b'];
 for(let i=0;i<17;i++){
  const u=5.2-i*1.34, y=.35+(i*13%17)*.13;
  side.tri([[u,.224,y],[u-2.5,.224,y+.24],[u-1.75,.224,2.88-i*.045]],palette[i%palette.length]);
 }
 label(side,side.W*.22,10.7);
}

/* 2000–2004 Guadalupe: the city survey shows three different street fronts. */
function dragGlass(c,u,d,y,w,h,bays,frame,glass,transom=.73){
 c.b(u,d,y,w,h,.12,frame);
 const pane=w/bays;
 for(let i=0;i<bays;i++){
  const at=u-w/2+pane*(i+.5);
  c.b(at,d+.081,y+.065,pane-.085,h-.13,.053,glass);
 }
 if(transom)c.b(u,d+.12,y+h*transom,w,.066,.043,frame);
}
function mogeFront(c){
 const half=c.W/2,stone='#e6e2d7',steel='#222927';
 const post=half*.64;
 c.b(post,.17,.04,half*.67,4.64,.28,stone);
 c.b(post,.17,4.67,half*.76,.26,.36,stone);
 c.b(post+.43,.31,4.92,.22,.18,.08,stone);
 c.b(post+.15,.31,4.92,.16,.30,.08,stone);
 for(let j=0;j<4;j++)c.b(half-.17-j*.13,.33,.19,.029,4.49,.026,'#c0bcb2');
 dragGlass(c,post-.32,.35,.35,.86,2.38,2,steel,'#58615b',.78);
 dragGlass(c,-half*.36,.38,.32,half*1.19,4.67,3,steel,'#39433e',.51);
 c.b(-half*.36,.39,4.99,half*1.22,.30,.24,steel);
 c.sign(drawSign('MÖGE TEE',{bg:stone,fg:'#252a25',ar:2.9}),post-.19,.34,3.22,1.69,.56);
 c.b(-.14,.70,-.12,c.W-.27,.43,1.31,'#a79f91');
 pFence(c,-half+.26,half-.30,1.34,'rail',steel,post-.35);
}
function kbopFront(c){
 const half=c.W/2,pale='#efede3',yellow='#e5c342',frame='#272d2a';
 c.b(half*.57,.17,-.10,half*.84,4.36,.30,pale);
 c.b(-half*.42,.17,-.10,half*1.14,4.36,.30,yellow);
 dragGlass(c,half*.57,.34,.03,half*.74,3.23,2,frame,'#4e5b57',.76);
 dragGlass(c,-half*.69,.34,.53,half*.48,1.96,1,frame,'#52635b');
 c.b(-half*.235,.34,.025,.86,2.26,.11,pale);
 dragGlass(c,-half*.235,.407,.08,.74,2.12,1,frame,'#586961',0);
 c.b(-half*.24-.27,.48,.96,.047,.28,.046,'#e1d5ac');
 c.sign(drawSign('K-BOP',{bg:yellow,fg:'#36593f',ar:2.9}),-half*.42,.34,2.91,half*.99,.64);
 c.b(0,.185,4.24,c.W,.15,.31,'#bcbaad');
}
function vacant2004Front(c){
 const half=c.W/2;
 c.b(0,.245,-.06,c.W-.045,.43,.12,'#2d3030');
 dragGlass(c,.04,.34,.02,half*1.22,2.38,3,'#b5b9b1','#3f4848',.81);
 c.b(.315,.44,.90,.045,.29,.10,'#bab5a5');
 dragGlass(c,0,.255,4.17,half*1.49,2.06,5,'#3f4240','#718387',.51);
 c.b(0,.36,4.07,half*1.55,.27,.16,'#2e302d');
 for(let u=-half*.70;u<=half*.74;u+=.12)c.b(u,.46,4.09,.022,.53,.035,'#252929');
 c.b(0,.46,4.60,half*1.48,.039,.04,'#252929');
 c.sign(drawSign('2004',{bg:'#302d29',fg:'#eee9dd',ar:3.1}),0,.31,2.90,1.67,.48);
}

/* ---- the front composer ---- */
function front(c,o){
 const W=c.W,H=o.h||3.6,dp=o.door===undefined?W*.28:o.door,span=(o.singleWindowRun?[[-W/2+.35,dp-.75]]:[[-W/2+.35,dp-.75],[dp+.75,W/2-.35]]).filter(s=>s[1]-s[0]>.9);
 c.b(0,.13,-.5,W,H+.5,.26,o.wall||'#cfc6b6');
 if(o.trim)c.b(0,.22,H,W+.2,.42,.46,o.trim);
 if(o.tower){const T0=o.tower;c.b(T0.u,.25,0,T0.w,H+(T0.h||1.8),.4,T0.col)}
 if(o.corr)for(let u=-W/2+.6;u<W/2-.3;u+=.55)c.b(u,.28,0,.05,H,.05,o.corr);
 const glassC=o.tint||'#bcd6df',inner=o.int||'#6f8d99';
 for(const[a,b]of span){const w=b-a,um=(a+b)/2;c.b(um,.2,.1,w,2.65,.06,inner);c.q([[a,.3,.1],[b,.3,.1],[b,.3,2.75],[a,.3,2.75]],glassC,GG);const nm=Math.max(1,Math.round(w/1.7));for(let i=0;i<=nm;i++)c.b(a+w*i/nm,.34,.05,.08,2.75,.08,o.frame||'#2b2b29');c.b(um,.34,2.72,w,.08,.08,o.frame||'#2b2b29');c.b(um,.36,.05,w,.5,.1,o.sill||o.frame||'#3a3a38')}
 if(o.tv)for(const[a,b]of span.slice(0,1)){for(let i=0;i<3;i++)c.b(a+(b-a)*(.2+i*.3),.2,1.35,.8,.5,.04,['#8fb5cf','#cfd9e0','#e0c488'][i],GLT)}
 if(o.glowInt)for(const[a,b]of span)c.b((a+b)/2,.17,.5,b-a-.2,1.6,.03,o.glowInt,GLT);
 /* door */
 c.b(dp,.28,0,1.35,2.35,.1,o.doorCol||'#2a2623');c.b(dp,.34,.2,.9,1.7,.05,glassC,GG);c.b(dp,.4,2.38,1.5,.1,.1,o.frame||'#2b2b29');
 /* sign band by shape */
 const sy=o.sy||(H-.55),sw=Math.min(W-.4,o.sw||W-.4);
 if(o.shape==='marquee'){pMarquee(c,0,H-.35,Math.min(W-.4,o.mw||W-.4),o.band||'#2b2b29','#fff1b8')}
 else if(!o.gableSign)c.b(0,.34,sy-.02,sw,1.04,.16,o.band||'#2b2b29');
 if(o.shape==='gable'){c.tri([[-sw/2,.3,sy+1.02],[sw/2,.3,sy+1.02],[0,.3,sy+1.9]],o.band||'#2b2b29')}
 const sbg=o.sbg||o.band||'#2b2b29';
 if(!o.gableSign)c.sign(drawSign(o.sign,{bg:sbg,fg:o.fg||'#ffffff',font:o.font,sub:o.sub,subfg:o.subfg,glow:o.sglow,border:o.border,ar:sw/1.0}),0,.46,sy,sw-.2,1.0);
 if(o.second)c.sign(drawSign(o.second[0],{bg:o.second[1],fg:o.second[2],font:'bold',ar:2.8}),dp,.4,2.6,2.8,.0001);
 /* awning / canopy */
 if(o.awn)pAwning(c,-W/2+.2,W/2-.2,o.awnY||2.95,o.awnD||1.7,o.awn[0],o.awn[1],o.awn[2]);
 if(o.porch)pGable(c,-W/2+.4,W/2-.4,2.9,2.4,o.porch[0],o.porch[1]);
 if(o.canopy){const w=o.canopy.w||4.4;c.b(o.canopy.u,2.2,3.3,w,.22,3.6,o.canopy.col||'#555');for(const u of[o.canopy.u-w/2+.4,o.canopy.u+w/2-.4])for(const d of[1.2,3.6])if(c.ok(d,u))c.cy(u,d,0,.09,.09,3.3,'#777',5)}
 if(o.neon){const[t,col]=o.neon;c.sign(drawSign(t,{bg:'#0d0d10',fg:col,glow:col,font:o.nfont||'script',ar:2.6}),o.nu===undefined?-W/2+1.4:o.nu,.4,1.55,2.4,.95)}
 if(o.open)c.sign(drawSign('OPEN',{bg:'#101014',fg:o.open,glow:o.open,ar:2.2,font:'bold'}),dp+1.2,.38,1.4,.8,.36);
 if(o.menu)c.sign(menuDraw(o.menu[0],o.menu[1],o.menu[2]),dp-1.3,.5,.9,.7,1.05);
 if(o.note)c.sign(drawSign(o.note[0],{bg:o.note[1],fg:o.note[2],font:'bold',ar:1.7}),o.note[3]===undefined?dp+1.35:o.note[3],.38,1.0,1.0,.58);
 if(o.mural){const m=o.mural;c.sign(m.draw,(m.u0+m.u1)/2,.38,m.y||.2,m.u1-m.u0,m.h||2.3)}
 if(o.roll)pRoll(c,o.roll[0],o.roll[1],o.roll[2]||'#4d5256',o.roll[3]||'#7b8287');
 if(o.take)pTake(c,o.take.u,o.take.w||1.4,o.take.awn||'#2f5d50');
 if(o.bar){/* chrome strip and bulbs */c.b(0,.4,.02,W-.4,.12,.1,o.bar,GLT)}
 if(o.stripe)for(let i=0;i<o.stripe.length;i++)c.b(0,.3,H+.45+i*.18,W,.16,.5,o.stripe[i]);
 if(o.lanterns)for(const u of o.lanterns)pLantern(c,u,2.5,'#e4572e');
 if(o.flags)for(let i=0;i<o.flags;i++){const u=-W/2+.8+i*(W-1.6)/Math.max(1,o.flags-1);c.b(u,.6,H+.3,.08,2.2,.08,'#555');c.b(u+.4,.6,H+1.5,.8,.9,.04,o.flagCol||'#bf5700')}
 if(o.pylon){const p=o.pylon,u=p.u??W/2+1.2;if(c.ok(2,u)){c.cy(u,2,0,.14,.14,p.h||5,'#666',6);c.sign(drawSign(p.t,{bg:p.bg,fg:p.fg||'#fff',ar:1.5}),u,2.2,(p.h||5)-.2,1.9,1.3)}}
 if(o.bollards)for(let i=0;i<o.bollards;i++){const u=-W/2+.8+i*(W-1.6)/Math.max(1,o.bollards-1);if(c.ok(.9,u))c.cy(u,.9,0,.14,.14,1.0,o.bolCol||'#cc0000',6)}
 if(o.planters)for(const u of o.planters)pPlanter(c,u,.8,'#6d5640','#3f7d3c');
 if(o.queue)pQueue(c,dp,.8,o.queue,'#7a1f1f');
 if(o.bench){const u=o.bench;if(c.ok(1,u))c.bt(u,1,.45,1.8,.08,.5,'#8a6a46');if(c.ok(1,u))c.bt(u,.85,0,1.6,.45,.08,'#444')}
 if(o.crates)for(let i=0;i<o.crates;i++){const u=o.cu+i*.95;if(c.ok(1,u)){c.bt(u,1.0,0,.85,.45,.6,'#9b7a4d');c.bt(u,1.0,.45,.7,.16,.5,i%2?'#f08a1c':'#e07b10')}}
 if(o.icebox&&c.ok(1,o.icebox)){c.bt(o.icebox,1,0,1.1,1.5,.7,'#2f6ea8');c.bt(o.icebox,1.37,.4,.9,.5,.04,'#c6dcef')}
 if(o.drive){const D=o.drive;c.b(D.u,2.3,3.5,D.w||3.4,.22,4.5,D.col||'#c8102e');for(const u of[D.u-(D.w||3.4)/2+.3,D.u+(D.w||3.4)/2-.3])for(const d of[.6,4.3])if(c.ok(d,u))c.cy(u,d,0,.1,.1,3.5,'#e6e1d6',5)}
 if(o.patio&&trisNow()<TRI_BUDGET)patio(c,o.patio,o);
 if(o.extra)o.extra(c,o);
}

/* ---- murals of our own design (drawn on the facade, 512x128 tiles) ---- */
const M={
 pizza:(g,w,h)=>{g.fillStyle='#f3e6c4';g.fillRect(0,0,w,h);for(let i=0;i<5;i++){g.fillStyle=['#c8352b','#2f7d3a','#c8352b','#f0b43a','#2f7d3a'][i];g.fillRect(0,i*26,w,10)}g.fillStyle='#f0b43a';g.beginPath();g.moveTo(256,12);g.lineTo(380,116);g.lineTo(132,116);g.closePath();g.fill();g.fillStyle='#c8352b';for(const[x,y]of[[256,70],[222,98],[292,96],[256,100]]){g.beginPath();g.arc(x,y,9,0,7);g.fill()}},
 stage:(g,w,h)=>{g.fillStyle='#14110f';g.fillRect(0,0,w,h);for(let i=0;i<6;i++){g.fillStyle=['#e0452c','#f2b134','#3aa6b9','#e0452c','#f2b134','#3aa6b9'][i];g.globalAlpha=.75;g.beginPath();g.moveTo(40+i*80,0);g.lineTo(10+i*80,128);g.lineTo(70+i*80,128);g.closePath();g.fill()}g.globalAlpha=1;g.fillStyle='#f4ead4';g.beginPath();g.arc(256,64,24,0,7);g.fill()},
 sun:(g,w,h)=>{g.fillStyle='#f6d9a8';g.fillRect(0,0,w,h);g.fillStyle='#e07a2f';g.beginPath();g.arc(256,128,100,Math.PI,0);g.fill();for(let i=0;i<9;i++){g.strokeStyle='#bf5700';g.lineWidth=7;g.beginPath();g.moveTo(256,128);g.lineTo(256+Math.cos(Math.PI+i*Math.PI/8)*180,128+Math.sin(Math.PI+i*Math.PI/8)*180);g.stroke()}g.fillStyle='#4a2c1a';g.fillRect(0,110,w,18)},
 leaves:(g,w,h)=>{g.fillStyle='#e8f1de';g.fillRect(0,0,w,h);for(let i=0;i<9;i++){g.fillStyle=['#5aa469','#8cc58a','#3d8452'][i%3];g.beginPath();g.ellipse(30+i*58,40+(i%3)*28,30,13,i*.5,0,7);g.fill()}},
 bats:(g,w,h)=>{g.fillStyle='#2b2f5f';g.fillRect(0,0,w,h);g.fillStyle='#f59a3b';g.beginPath();g.arc(380,90,40,0,7);g.fill();g.fillStyle='#151826';for(let i=0;i<10;i++){const x=40+i*46,y=30+(i*37)%70;g.beginPath();g.ellipse(x,y,9,4,0,0,7);g.fill();g.beginPath();g.moveTo(x-18,y-6);g.lineTo(x,y);g.lineTo(x+18,y-6);g.lineTo(x,y+4);g.closePath();g.fill()}},
 cups:(g,w,h)=>{g.fillStyle='#f6e8ee';g.fillRect(0,0,w,h);for(let i=0;i<6;i++){g.fillStyle=['#e59ab4','#9fd8c9','#f4c15a'][i%3];g.fillRect(30+i*80,34,40,70);g.fillStyle='#4a3a3a';g.fillRect(30+i*80+18,10,5,30)}},
 hearts:(g,w,h)=>{g.fillStyle='#d4efec';g.fillRect(0,0,w,h);g.fillStyle='#3fa7a0';g.beginPath();g.arc(120,70,34,0,7);g.fill();g.fillStyle='#f2ead8';g.fillRect(106,40,28,12);g.fillStyle='#e2765c';for(let i=0;i<5;i++){g.beginPath();g.arc(250+i*50,40+(i%2)*40,16,0,7);g.fill()}}
};

/* ---- specs. keys: w width, h facing hint, plus front() options. Colours are approximations from descriptions, not photographs. ---- */
const BR=(wall,band,fg,x)=>Object.assign({wall,band,fg},x||{});
const SP={
 'Gyro Fusion':{w:13.1,h:[-1,0],frontPoint:[-228.70,-839.18],
  building:b=>b.name==='2801 Guadalupe Retail Center',drawFront:gyroFusionFront},
 'ATX1 Smoke & Vape':{w:6.7,h:[-1,0],frontPoint:[-236.91,-861.91],
  building:b=>b.name==='2801 Guadalupe Retail Center',drawFront:atx1Front},
 "Dirty Martin's":{w:9.55,h:[1,0],frontPoint:[-275.12,-876.75],
  building:b=>b.name==="Dirty Martin's",drawFront:dirtyMartinsFront},
 "Foodie's Corner":{w:14,h:[0,1],h2:3.02,building:b=>insideP(b.poly,-539,-235),wall:'#bbb097',trim:'#b9bac0',band:'#232521',fg:'#f9f4e8',frame:'#565249',sign:"FOODIE'S CORNER",awn:['#a4a8ac','#b4b8bc'],awnD:.82,awnY:3.34},
 'Whataburger':{w:20,h:[0,1],h2:3.25,building:b=>b.name==='Whataburger',wall:'#d9cdb5',trim:'#e9e5dc',frame:'#514e40',sill:'#a48e72',door:.8,gableSign:true,singleWindowRun:true,
  extra:c=>{
   const eave=3.51,ridge=5.2,span=2.35,outer=.89,inner=-1.5;
   c.tri([[-span,outer,eave],[span,outer,eave],[0,outer,ridge]],'#ece5d6');
   c.q([[-span,outer,eave],[0,outer,ridge],[0,inner,ridge],[-span,inner,eave]],'#cc6035');
   c.q([[0,outer,ridge],[span,outer,eave],[span,inner,eave],[0,inner,ridge]],'#cc6035');
   c.b(0,outer,eave-.12,span*2+.18,.14,.22,'#e9e5dc');
   c.sign(drawSign('WHATABURGER',{bg:'#b84e29',fg:'#fff1d7',ar:5}),4.85,.32,1.92,3.1,.62);
  }},
 "Cain & Abel's":{w:11,h:[0,-1],wall:'#d8d0bf',trim:'#7a2e24',band:'#2a1411',fg:'#f3e0c0',sign:"CAIN & ABEL'S",sub:'907 W 24TH',sglow:'#e5603a',font:'serif',shape:'gable',porch:['#7a2e24','#4a3a2d'],neon:['open','#ff6a4a'],nu:-3.4,
  patio:{k:'deck',d:9,tab:7,umb:'#7a2e24',fence:'rail',gate:0,lights:true,fcol:'#3a2d22'},mural:{u0:-W2(11),u1:-W2(11)+2.8,draw:M.sun,h:2.2},planters:[3.8],bench:4.3,
  extra:(c)=>{c.b(0,.5,3.2,.1,.5,.1,'#555');c.sign(drawSign('BAR · PATIO',{bg:'#2a1411',fg:'#f3e0c0',ar:2.6,font:'bold'}),4.6,1.4,2.4,1.9,.8)}},
 'Arab Cowboy':{w:13.45,h:[0,-1],frontPoint:[-725.2,-214.1],building:b=>b.name==='Arab Cowboy',drawFront:arabCowboyFront},
 'Rossmann Repair Group':{w:17.7,h:[1,0],frontPoint:[-294.6,-228.4],building:b=>b.name==='Rossmann Repair Group',drawFront:rossmannFront},
 'Pluckers Wing Bar':{w:16,h:[1,0],wall:'#1d1d20',trim:'#b3161b',band:'#b3161b',fg:'#fff',sign:'PLUCKERS WING BAR',font:'bold',tv:true,open:'#ff4b3a',shape:'flat',stripe:['#111','#b3161b'],glowInt:'#46484d',patio:{k:'deck',d:10,tab:8,umb:'#b3161b',fence:'rail',gate:3,lights:true,fcol:'#2b2b2e'},mural:{u0:-7.6,u1:-4.2,draw:M.stage,h:2.4},neon:['wings','#ff5a3c'],nu:-0.4},
 'Hole in the Wall':{w:9,h:[1,0],wall:'#15110f',trim:'#2a2018',band:'#241c15',fg:'#f2e4c4',sign:'HOLE IN THE WALL',font:'slab',sub:'LIVE MUSIC',subfg:'#e0452c',neon:['live','#ff5a3c'],nu:-2.4,mural:{u0:2.4,u1:4.2,draw:M.stage,h:2.4},open:'#ffcf5a',patio:{k:'deck',d:4.5,tab:3,fence:'rail',lights:true,gate:-1,fcol:'#241c15'},bench:-3.2},
 "Madam Mam's":{w:10,h:[0,1],building:b=>b.name==='GrandMarc Austin',wall:'#9f6852',band:'#20201e',fg:'#f7f2e5',font:'serif',awn:['#9b2725','#9b2725'],open:'#f34f40',patio:{k:'slab',d:6,tab:4,umb:'#ad2d27',fence:'rail',fcol:'#363735',gate:1},sign:"MADAM MAM'S"},
 "Mockingbird Saloon":{w:12.65,h:[1,0],frontPoint:[-188.42,-603.1],
  building:b=>b.name==='Mockingbird Saloon',drawFront:mockingbirdFront},
 "Clown Dog Bikes":{w:7,h:[-1,0],building:b=>Math.hypot(b.cx-441.6,b.cz+602.5)<15,wall:'#6d9fab',band:'#79a9b0',fg:'#762f29',font:'slab',frame:'#334347',awn:['#505759','#505759'],sign:'CLOWN DOG BIKES'},
 "Taco Joint":{w:8,h:[-1,0],building:b=>Math.hypot(b.cx-441.6,b.cz+602.5)<15,wall:'#8d663f',band:'#7b5838',fg:'#fadaa2',font:'slab',frame:'#292c24',corr:'#614731',patio:{d:3.1,tab:2,round:true,top:'#cda941',chair:'#a98a36'},sign:"TACO JOINT"},
 "Posse East":{w:13,h:[0,1],building:b=>Math.hypot(b.cx-441.6,b.cz+602.5)<15,wall:'#d5c9af',band:'#e9e0c9',fg:'#6d2527',font:'slab',awn:['#716253','#716253'],awnD:2.5,patio:{k:'slab',d:5,tab:4,lights:true,tcol:'#86664b'},sign:"POSSE EAST"},
 "Medici Roasting":{w:5.8,h:[1,0],h2:3.15,building:b=>b.name==='Medici Roasting',wall:'#3e3832',
  frame:'#242320',tint:'#778988',door:-1.58,sill:'#292724',gableSign:true,extra:mediciFront},
 "Roppolo's Pizzeria":{w:8.9,h:[1,0],building:b=>b.name==="Roppolo's Pizzeria",frontPoint:[-195.5,-544.4],
  wall:'#eeece4',frame:'#242221',sill:'#2f2c29',tint:'#a49e91',door:-3.25,h2:4.4,gableSign:true,
  extra:c=>{
   const width=c.W;
   for(let row=0;row<9;row++){
    const height=2.85+row*.17;
    c.b(0,.275,height,width,.012,.018,'#d2cec4');
    for(let u=-width/2+.23+(row%2)*.19;u<width/2-.07;u+=.38)c.b(u,.277,height,.012,.16,.018,'#d2cec4');
   }
   c.sign(drawSign("Roppolo's",{bg:'#eeece4',fg:'#992d30',sub:'PIZZERIA',subfg:'#282522',font:'script',ar:4.5}),.25,.33,3.33,5.6,1.21);
   for(const u of[-3.4,0,3.4])c.b(u,.4,2.93,.25,.1,.2,'#282825');
   if(c.ok(1.6,0)&&c.ok(1.6,-width*.42)&&c.ok(1.6,width*.42)){
    c.bt(0,1.6,1.02,width-.75,.085,.18,'#574737');
    for(const u of[-width*.42,0,width*.42])c.bt(u,1.6,0,.07,1.04,.07,'#302823');
   }
  }},
 'Diablo Rojo Tattoos & Piercing':{w:6.8,h:[1,0],building:b=>b.name==="Roppolo's Pizzeria",frontPoint:[-190.3,-552.0],
  wall:'#252021',frame:'#262021',sill:'#2d2322',band:'#242020',fg:'#ec5855',tint:'#605256',
  sign:'Diablo Rojo',sub:'TATTOOS & PIERCING',subfg:'#f4e8db',font:'slab',sglow:'#cf332e',h2:4.1,door:0,
  extra:c=>{
   for(const u of[-c.W/2+.45,c.W/2-.45]){
    c.b(u,.36,1.49,.11,1.11,.07,'#c32d2a',GLT);
    c.b(u,.36,2.22,.46,.115,.07,'#c32d2a',GLT);
   }
  }},
 "CAVA":{w:15.1,h:[1,0],building:b=>b.name==='CAVA',wall:'#bdad98',frame:'#373a39',tint:'#a6b7b5',
  door:0,sill:'#827c71',gableSign:true,extra:cavaExterior},
 'Chipotle':{w:10,h:[1,0],wall:'#5a2b1d',band:'#37190f',fg:'#f1d9b8',sign:'CHIPOTLE',font:'cond',corr:'#46211a',roll:[-4.2,-1.2,'#3a3a3c','#6a6a6e'],trim:'#2b150d',menu:['#37190f','#f1d9b8','MENU'],queue:3},
 "Raising Cane's":{w:13,h:[0,-1],building:b=>b.name==="Raising Cane's",wall:'#d78c56',trim:'#eee2c7',band:'#913236',fg:'#ffefd7',font:'bold',awn:['#292725','#292725'],frame:'#322927',sill:'#a0856d',patio:{d:3.7,tab:0,fence:'rail',fcol:'#252421',gate:2},sign:"RAISING CANE'S"},
 'Insomnia Cookies':{w:6,h:[0,-1],wall:'#3a2260',trim:'#f4ead6',band:'#4b2a73',fg:'#f4ead6',sign:'INSOMNIA COOKIES',neon:['warm cookies','#ff7ac0'],nu:-.4,open:'#9ad8ff',awn:['#4b2a73','#f4ead6']},
 "Tiff's Treats":{w:6.5,h:[1,0],wall:'#f6ecd8',trim:'#c62828',band:'#d94a6f',fg:'#fff',sign:"Tiff's Treats",font:'script',awn:['#c62828','#f6ecd8'],planters:[-2.6],bench:2.4},
 'Cream Whiskers':{w:6,h:[0,1],wall:'#f4c6d3',trim:'#9fd8c9',band:'#9fd8c9',fg:'#5a3a46',sign:'Cream Whiskers',font:'script',awn:['#9fd8c9','#f4c6d3'],mural:{u0:-2.8,u1:-1.4,draw:M.cups,h:2},bench:2},
 'Gong Cha':{w:7,h:[-1,0],wall:'#1a1a1a',trim:'#b3122b',band:'#b3122b',fg:'#fff',sign:'GONG CHA',font:'bold',neon:['tea','#ff4a5c'],nu:-1.6,menu:['#1a1a1a','#fff','MENU']},
 'Möge Tee':{w:5.7,h:[1,0],frontPoint:[-269.9,363.85],building:b=>b.name==='Möge Tee',drawFront:mogeFront},
 'Tapioca House':{w:6,h:[1,0],wall:'#f7e2c4',trim:'#e98a2b',band:'#e98a2b',fg:'#fff',sign:'TAPIOCA HOUSE',font:'bold',awn:['#e98a2b','#fff'],mural:{u0:-2.8,u1:-1.4,draw:M.cups,h:2}},
 'University Co-op':{w:22,h:[1,0],wall:'#e2d9c6',trim:'#bf5700',band:'#bf5700',fg:'#fff',sign:'UNIVERSITY CO-OP',font:'serif',shape:'marquee',mw:14,stripe:['#bf5700','#f1ece0'],flags:5,planters:[-9,9],awn:['#bf5700','#f1ece0'],awnD:2.4,awnY:3.1,h2:4.5,bench:-6},
 'Urban Outfitters':{w:14,h:[1,0],wall:'#26262a',trim:'#111',band:'#111',fg:'#f2f0ea',sign:'URBAN OUTFITTERS',font:'cond',tint:'#9fb4bc',int:'#575a5e',stripe:['#d9d4c8'],planters:[-5.4,5.4]},
 'Target':{w:20,h:[0,-1],wall:'#d9d3c8',trim:'#cc0000',band:'#cc0000',fg:'#fff',sign:'TARGET',font:'bold',bollards:6,tint:'#c7dae0',stripe:['#cc0000']},
 'CVS Pharmacy':{w:12,h:[0,1],wall:'#f1eee8',trim:'#cc0000',band:'#cc0000',fg:'#fff',sign:'CVS pharmacy',font:'bold',bollards:3,tint:'#c4dbe2',pylon:{t:'PHARMACY',bg:'#cc0000',u:-6.8}},
 'Chase':{w:10,h:[1,0],wall:'#cfd6dc',trim:'#117aca',band:'#117aca',fg:'#fff',sign:'CHASE',font:'bold',tint:'#a9c8d8',extra:(c)=>{c.b(4,.3,0,1.2,2.2,.3,'#2b4a63');c.sign(drawSign('ATM',{bg:'#0d2438',fg:'#8fd1ff',glow:'#8fd1ff',ar:1.6,font:'bold'}),4,.5,1.3,.9,.5)}},
 'University Federal Credit Union':{w:11,h:[1,0],wall:'#e6dfd1',trim:'#d86f1d',band:'#d86f1d',fg:'#fff',sign:'UFCU',sub:'UNIVERSITY FEDERAL CREDIT UNION',font:'bold',porch:['#d86f1d','#e6dfd1']},
 'Orange Market':{w:9,h:[-1,0],wall:'#f6f1e6',trim:'#f28c1b',band:'#f28c1b',fg:'#fff',sign:'ORANGE MARKET',font:'bold',awn:['#f28c1b','#f6f1e6'],neon:['OPEN 24 HOURS','#7fe6ff'],nu:2.2,nfont:'bold',crates:3,cu:-3.8,icebox:3.9,bench:-1,planters:[-4.3]},
 'Chevron':{w:12,h:[-1,0],building:b=>b.name==='Chevron',wall:'#ebe6db',band:'#f1f3f2',fg:'#215681',font:'bold',frame:'#292d32',trim:'#d0d4d4',stripe:['#2d67a4','#b83e3e'],sign:'CHEVRON FOOD MART'},
 'Sip Pho':{w:13,h:[-.48,.88],building:b=>Math.hypot(b.cx+278,b.cz+1036)<12,wall:'#f2f2ed',corr:'#dfdfd8',band:'#f2f2ed',fg:'#252725',frame:'#36352f',sill:'#a57c50',sign:'SIP PHO',font:'cond',shape:'gable',h2:4,awn:['#eeeee7','#eeeee7'],awnD:2.1,planters:[-4.5,4.5]},
 'Counter Cafe':{w:12,h:[.48,-.88],building:b=>Math.hypot(b.cx+396,b.cz+1027)<13,wall:'#d9d5cc',band:'#222320',fg:'#f5f4ed',frame:'#252724',sign:'COUNTER CAFE',font:'cond',patio:{k:'slab',d:3.4,tab:3,round:true,top:'#272824',chair:'#52784b'}},
 'Friendly Rio Market':{w:10,h:[.88,.48],building:b=>Math.hypot(b.cx+402.5,b.cz+1110.2)<9,wall:'#e3dac8',band:'#a42329',fg:'#fff2d9',frame:'#2d2d29',sign:'FRIENDLY RIO MARKET',font:'cond',open:'#ed5d51'},
 "Cabo Bob's":{w:12,h:[1,0],building:b=>insideP(b.poly,-453.9,-1066.3),wall:'#e2d3ba',trim:'#8e5841',band:'#225579',fg:'#fff2d6',frame:'#3c3832',font:'bold',sign:"CABO BOB'S",door:3.8,take:{u:-2.5,w:1.55,awn:'#8e5841'},extra:c=>pTake(c,.4,1.55,'#8e5841')},
 'The Jewel House by KORMAN':{w:20,h:[-.68,-.73],building:b=>b.name==='The Jewel House by KORMAN',wall:'#e9e2d4',band:'#e9e2d4',fg:'#766348',frame:'#a98a58',sill:'#dbd1bd',sign:'KORMAN',font:'serif',h2:4.4,sw:9,glowInt:'#c6a77b',
  extra:c=>{const gold='#aa8a58',stone='#e5dbca',w=c.W;
   for(let u=-w/2+.25;u<w/2;u+=w/5)c.b(u,.34,0,.25,4.2,.31,stone);
   if(c.ok(2.3,0)){c.b(0,2.35,3.72,w-.6,.15,.2,gold);for(let u=-w/2+.45;u<w/2-.25;u+=.68)c.b(u,1.28,3.72,.08,.1,2.25,gold);
    for(const u of[-w/2+.65,w/2-.65])if(c.ok(2.35,u))c.bt(u,2.35,0,.13,3.85,.13,gold)}
   for(const u of[-w*.3,w*.34])pPlanter(c,u,1.3,stone,'#777e51')}},
 'Alienated Majesty Books':{w:11,h:[.48,-.88],building:b=>Math.hypot(b.cx+396,b.cz+1027)<13,wall:'#59664d',band:'#1c201e',fg:'#eee9df',frame:'#621f25',sign:'ALIENATED MAJESTY BOOKS',font:'cond',glowInt:'#c69c58',awn:['#6e3531','#859078'],awnD:1.25,h2:3.65},
 '7-Eleven':{w:11,h:[1,0],wall:'#f3f0ea',trim:'#17663a',band:'#17663a',fg:'#fff',sign:'7-ELEVEN',font:'bold',stripe:['#e8590c','#17663a','#c8102e'],bollards:3,bolCol:'#17663a'},
 'Starbucks':{w:8,h:[1,0],wall:'#e8e2d2',trim:'#1e5b45',band:'#1e5b45',fg:'#fff',sign:'STARBUCKS',font:'bold',awn:['#1e5b45','#e8e2d2'],patio:{k:'slab',d:3.6,tab:3,round:true,top:'#fff',chair:'#1e5b45'}},
 'Wingstop':{w:6,h:[1,0],wall:'#0d5b3c',trim:'#f2c200',band:'#0d5b3c',fg:'#f2c200',sign:'WINGSTOP',font:'bold',stripe:['#f2c200']},
 'Potbelly':{w:7,h:[1,0],wall:'#6b3a1e',trim:'#c8352b',band:'#3a6b45',fg:'#fff',sign:'POTBELLY',font:'slab',awn:['#3a6b45','#e9e1ce']},
 'Sweetgreen':{w:8,h:[1,0],wall:'#e7ecdc',trim:'#1f4a30',band:'#1f4a30',fg:'#e7ecdc',sign:'sweetgreen',font:'bold',bench:-2.2,planters:[3.2]},
 "McDonald's":{w:11,h:[1,0],wall:'#e8e2d4',trim:'#b5121b',band:'#b5121b',fg:'#f6c500',sign:"McDONALD'S",font:'bold',stripe:['#f6c500'],bollards:3},
 'Chick-fil-A':{w:10,h:[1,0],wall:'#f1ece0',trim:'#c8102e',band:'#c8102e',fg:'#fff',sign:'CHICK-FIL-A',font:'bold',awn:['#c8102e','#f1ece0'],queue:3},
 "P. Terry's":{w:7,h:[-1,0],wall:'#f1eee6',trim:'#2f8a4e',band:'#2f8a4e',fg:'#fff',sign:"P. TERRY'S",font:'bold',awn:['#c8352b','#f1eee6'],take:{u:-1.4,w:1.4,awn:'#2f8a4e'},drive:{u:3,w:3,col:'#2f8a4e'}},
 'Halal Bros':{w:6.52,h:[1,0],frontPoint:[-208.7,-714.65],
  building:b=>b.name==='Halal Bros',drawFront:halalBrosFront},
 '2714 Guadalupe':{w:11.6,h:[1,0],frontPoint:[-213.21,-731.55],
  building:b=>b.name==='2714 Guadalupe',drawFront:campusHookahFront},
 "Mile High Mo's":{w:13.58,h:[.9,-.42],frontPoint:[-217.5,-750.0],
  building:b=>b.name==='2716 Guadalupe',drawFront:mileHighFront},
 'In-N-Out Burger':{w:16.95,h:[1,0],frontPoint:[-206.7,-680.2],
  building:b=>b.name==='In-N-Out Burger',drawFront:inNOutFront},
 "Jimmy John's":{w:6,h:[1,0],wall:'#f0eadc',trim:'#1d1d1b',band:'#c8352b',fg:'#fff',sign:"JIMMY JOHN'S",font:'bold',awn:['#1d1d1b','#f0eadc']},
 "Domino's":{w:6,h:[0,1],wall:'#f3f1ec',trim:'#1b6297',band:'#1b6297',fg:'#fff',sign:"DOMINO'S",font:'bold',stripe:['#c8102e']},
 'Panda Express':{w:7,h:[1,0],wall:'#f2e9d8',trim:'#c8102e',band:'#c8102e',fg:'#fff',sign:'PANDA EXPRESS',font:'bold',lanterns:[-2,2]},
 'Einstein Bros. Bagels':{w:7,h:[1,0],wall:'#ece4d2',trim:'#3b3a32',band:'#3b3a32',fg:'#f0e6c8',sign:'EINSTEIN BROS. BAGELS',font:'serif',awn:['#3b3a32','#ece4d2']},
 'Rally House':{w:12.9,h:[1,0],building:b=>b.name==='Rally House',wall:'#e1d5b9',
  frame:'#b4b4a8',tint:'#b6c5c7',door:0,sill:'#29425a',gableSign:true,extra:rallyTheaterFront},
 'Shoe Palace':{w:16.1,h:[1,0],frontPoint:[-226.26,-159],building:b=>b.name==='Shoe Palace',drawFront:palaceFront},
 'Mo Bamba Cards & Collectibles':{w:5.72,h:[1,0],h2:3.1,frontPoint:[-226.1,-147.7],
  building:b=>insideP(b.poly,-240,-149.5),wall:'#665043',frame:'#514035',tint:'#a8b1b1',door:0,
  gableSign:true,extra:bambaFront},
 'venture19':{w:5.72,h:[1,0],h2:2.77,frontPoint:[-227.2,-136.0],building:b=>b.name==='No. 19 Venture',
  wall:'#595954',frame:'#a9b1af',sill:'#5a5b55',tint:'#889391',door:0,gableSign:true,extra:ventureFront},
 'Centro Coffee':{w:5.65,h:[1,0],h2:2.82,frontPoint:[-226.65,-141.9],building:b=>b.name==='Centro Coffe',
  wall:'#e9e1cd',frame:'#93948b',sill:'#57544d',tint:'#a4ac9f',door:0,gableSign:true,extra:centroFront},
 'Miss Behavin':{w:5.92,h:[1,0],h2:3.23,frontPoint:[-231.15,-93.4],building:b=>b.name==='Miss Behavin',
  wall:'#665446',frame:'#313333',sill:'#7a6b5d',tint:'#84908b',door:0,gableSign:true,extra:varsityBuildingFront},
 '2nd STREET':{w:11.3,h:[1,0],h2:2.88,frontPoint:[-234.0,-62.6],building:b=>b.name==='2nd STREET',
  wall:'#eee9dc',door:1.2,frame:'#b7b9b6',sill:'#5b7076',tint:'#9cb4b5',gableSign:true,extra:resaleFront},
 'Barefoot':{w:20.5,h:[1,0],h2:2.95,frontPoint:[-228.5,-122.5],building:b=>b.name==='Barefoot',
  wall:'#815142',door:0,frame:'#333331',sill:'#783d31',tint:'#839297',gableSign:true,extra:barefootFront},
 'Zalat Pizza':{w:8,h:[1,0],wall:'#1c1c1e',trim:'#f1ece0',band:'#c8352b',fg:'#fff',sign:'ZALAT PIZZA',font:'slab',mural:{u0:-3.6,u1:-1.6,draw:M.pizza,h:2.2},take:{u:2.6,w:1.4,awn:'#c8352b'}},
 'Raku Sushi & Asian Bistro':{w:9,h:[1,0],wall:'#2a2420',trim:'#b3202a',band:'#1a1614',fg:'#f2e6c8',sign:'RAKU SUSHI',sub:'ASIAN BISTRO',font:'serif',lanterns:[-3.4,-1.4,1.4,3.4],planters:[-4.2]},
 'K-Bop':{w:4.9,h:[1,0],frontPoint:[-269.65,356.15],building:b=>b.name==='K-Bop',drawFront:kbopFront},
 '2004 Guadalupe Street':{w:4.2,h:[1,0],frontPoint:[-269.35,350],building:b=>b.name==='2004 Guadalupe Street',drawFront:vacant2004Front},
 'Neko Yubu':{w:6.5,h:[1,0],wall:'#f6e6e8',trim:'#d98aa0',band:'#d98aa0',fg:'#fff',sign:'NEKO YUBU',font:'bold',awn:['#d98aa0','#f6e6e8'],note:['NEW','#fff','#d98aa0',-2.6]},
 'Playa Bowls':{w:7,h:[1,0],wall:'#e5f4f2',trim:'#27a5a0',band:'#27a5a0',fg:'#fff',sign:'PLAYA BOWLS',font:'bold',awn:['#27a5a0','#f4c542'],mural:{u0:-3.1,u1:-1.8,draw:M.leaves,h:2}},
 'Haraz Coffee House':{w:7,h:[-1,0],wall:'#3a2a20',trim:'#c9a24d',band:'#2a1c14',fg:'#e8d29a',sign:'HARAZ COFFEE HOUSE',font:'serif',lanterns:[-2,2],planters:[3]},
 "Fricano's Deli":{w:7,h:[0,-1],wall:'#f1ead8',trim:'#2f6b3c',band:'#2f6b3c',fg:'#fff',sign:"FRICANO'S DELI",font:'serif',awn:['#2f6b3c','#f1ead8'],bench:-2.4}
};
function W2(w){return w/2}

/* Guadalupe between Walter Webb Hall and Hole in the Wall. The drone view
   shows a shared pale cap above the southern three bays and the dark Chase tower. */
function guad2500LowFront(c){
 c.b(0,.35,2.85,c.W+.46,.16,.69,'#a29e90');
 c.b(0,.22,3.89,c.W+.46,.35,.38,'#e0ded4');
}
function eclecticBlade(c){
 const u=c.W*.21,base=3.28,height=1.95,blue='#233644';
 c.b(u,.56,base,.12,height,.94,blue);
 bladeFaces(c,u,base,height,.12,1.03,drawSign('ECLECTIC',{bg:blue,fg:'#ecf0ed',sub:'EYEWEAR',ar:1.6}));
}

function guad2500Chase(c,o){
 const w=c.W,tower=w*.35,u=-w/2+tower/2,brick='#805342',blue='#263747',metal='#cecbc0';
 const right=w/2-.27,door=-w*.12;
 front(c,{...o,h:3.03,door,gableSign:true,wall:metal,frame:metal,sill:'#686e6e',int:'#576566'});
 c.b(tower/2,.24,3.07,w-tower,2.04,.40,brick);
 for(let y=3.10;y<5.09;y+=.115)
  c.b(tower/2,.448,y,w-tower,.014,.014,'#98715d');
 c.b(tower/2,.42,3.0,w-tower,.16,.74,metal);
 c.b(tower/2,.27,5.11,w-tower,.12,.47,metal);
 c.b(u,.25,-.12,tower,6.01,.43,blue);
 for(let y=3.02;y<5.85;y+=.13)c.b(u,.478,y,tower,.012,.018,'#354655');
 c.b(u,.28,5.89,tower,.14,.50,metal);
 c.b(u,.49,.58,tower-.72,2.14,.05,metal);
 c.b(u,.53,.65,tower-.89,2.0,.06,'#657a7b');
 c.b(u,.57,1.62,tower-.89,.07,.08,metal);
 c.b(u,.57,.65,.07,2.02,.08,metal);
 const westEdge=door+.79,glassWidth=right-westEdge,glassCenter=(westEdge+right)/2;
 c.b(glassCenter,.291,.43,glassWidth,2.29,.056,'#687f82');
 for(const y of [1.08,1.68,2.26])c.b(glassCenter,.41,y,glassWidth,.034,.045,metal);
 c.sign(drawSign('CHASE',{bg:brick,fg:'#f5f6f5',ar:5}),tower/2,.467,3.72,w*.48,.78);
 c.sign(drawSign('2514',{bg:'#3b4447',fg:'#f4efdd',ar:2.4}),door,.46,2.51,.64,.24);
}

function jennsBackDoor(c){
 c.b(0,.11,0,1.78,2.82,.18,'#d3c6b0');
 c.b(0,.23,.04,1.25,2.37,.12,'#254f76');
 c.b(0,.306,1.24,.84,.94,.035,'#6c8591');
 c.b(.41,.33,1.04,.095,.042,.054,'#a9b2b4');
 c.sign(drawSign('2518',{bg:'#394d5d',fg:'#f4efe5',ar:2.6}),0,.32,2.48,.69,.24);
}

function guad2530Front(c,o){
 const w=c.W;
 front(c,{...o,h:3.04,door:0,gableSign:true,wall:'#d7d4cd',frame:'#484d4d',int:'#393d3b',sill:'#7c7971'});
 c.b(0,.27,3.09,w,1.37,.44,'#d9d7d0');
 c.b(0,.29,4.46,w,.17,.5,'#eeebe0');
 for(const dir of [-1,1]){
  const a=dir<0?-w/2+.34:.26,b=dir<0?-.26:w/2-.34;
  pAwning(c,a,b,2.77,1.12,'#b0b0a8','#616662',Math.round((b-a)/.22));
 }
 for(const u of [-w/2+.15,0,w/2-.15])c.b(u,.44,0,.26,3.39,.29,'#e4e0d5');
 c.sign(drawSign('2530',{bg:'#d9d7d0',fg:'#494a44',ar:2.7}),0,.515,3.79,.83,.29);
}

const guad2500={
 'iVape ATX Austin':{w:5.5,frontPoint:[-209.02,-371.05],h2:3.0,sy:3.05,wall:'#645b54',frame:'#383638',
  band:'#282426',fg:'#f4ede8',sign:'iVape ATX',font:'cond',extra:guad2500LowFront},
 'Eclectic Eyewear':{w:5.4,frontPoint:[-208.54,-376.72],h2:3.02,sy:3.06,wall:'#77736c',frame:'#454542',
  band:'#292a2a',fg:'#e9dec7',font:'serif',door:0,extra:c=>{guad2500LowFront(c);eclecticBlade(c)}},
 'iClips':{w:4,frontPoint:[-208.1,-381.6],h2:3.02,sy:3.06,wall:'#786c60',frame:'#393a37',
  band:'#292a2a',fg:'#efe7da',sign:'iClips',font:'cond',door:-.5,extra:guad2500LowFront},
 'Chase':{w:14.65,frontPoint:[-207.82,-390.96],drawFront:guad2500Chase},
 "Jenn's Copy & Binding":{w:6.7,frontPoint:[-206.84,-401.6],h2:3.03,sy:3.58,wall:'#aaa59a',frame:'#c0bdb0',
  band:'#334e3d',fg:'#f4e7bb',sign:"JENN'S",sub:'COPIES',font:'serif',door:-1.8,
  awn:['#334b43','#c4b875',10],awnD:.84,awnY:2.74,extra:c=>c.b(0,.23,4.6,c.W,.12,.45,'#dfdcd1')},
 'Snag':{w:8.1,frontPoint:[-206.16,-409.1],h2:3.05,sy:3.52,wall:'#9f3434',frame:'#372e2d',tint:'#88928c',
  band:'#b92932',fg:'#fff6ed',sign:'Snag',font:'script',door:-2.15,extra:c=>{
   c.b(0,.42,3.29,c.W,.30,.62,'#f1ece0');
   c.b(0,.39,4.52,c.W,.13,.50,'#dfdcd1');
  }},
 '2530 Guadalupe Street':{w:14.3,frontPoint:[-205.03,-420.4],drawFront:guad2530Front}
};

/* ---- run ---- */
const talk=window.__shopTalk=window.__shopTalk||[];
const sayOf=k=>/bar|pub|nightclub/.test(k)?'bar':/restaurant|fast_food|cafe|bakery|ice_cream|beverages|pastry|food/.test(k)?'food':'shop';
const BRs=typeof BRAND!=='undefined'?BRAND:{};
let nCustom=0,nSimple=0,nSkip=0;const REPORT=[];
const surveyed=new Set(['Möge Tee','K-Bop','2004 Guadalupe Street',"Gyro Fusion","ATX1 Smoke & Vape","Dirty Martin's",'Halal Bros','2714 Guadalupe',"Mile High Mo's",'In-N-Out Burger',"Foodie's Corner",'Whataburger',"Madam Mam's",'Medici Roasting','Rally House','CAVA',"Raising Cane's",'Taco Joint','Posse East','Mockingbird Saloon',"Roppolo's Pizzeria",'Diablo Rojo Tattoos & Piercing','Clown Dog Bikes','Chevron','Sip Pho','Counter Cafe','Friendly Rio Market','Alienated Majesty Books',"Cabo Bob's",'The Jewel House by KORMAN','CVS Pharmacy','Wells Fargo','Shoe Palace','2nd STREET','Arab Cowboy']);
const order=[...pois].filter(q=>Array.isArray(q)&&q[0]==='po'&&SHOP_SKIP.has(q[3])&&!SHOP_HERO.has(q[3])).sort((p,q)=>Number(!!guad2500[q[3]])-Number(!!guad2500[p[3]])||Number(surveyed.has(q[3]))-Number(surveyed.has(p[3]))||Number(!!SP[q[3]])-Number(!!SP[p[3]]));
order.unshift(['b-front',-269.35,350,'2004 Guadalupe Street'],['b-front',-205.03,-420.4,'2530 Guadalupe Street'],['b-front',-213.21,-731.55,'2714 Guadalupe']);
for(const q of order){const [type,x,z,name,kind]=q;
 let sp=SP[name];
 const guad=guad2500[name];
 if(guad&&Math.abs(z-guad.frontPoint[1])<12){
  sp={...guad,h:[1,0],building:b=>b.name===name&&Math.abs(b.cz-guad.frontPoint[1])<6};
 }
 if(name==='CVS Pharmacy'&&Math.hypot(x+227,z+210.2)<3){
  sp={w:12,h:[1,0],building:b=>insideP(b.poly,-232,-211),wall:'#ece5d8',band:'#ab332d',fg:'#fff1d8',frame:'#524043',sign:'CVS pharmacy',shape:'marquee',extra:varsityBlade};
 }
 if(name==='Wells Fargo'&&Math.hypot(x+227.4,z+192.1)<3){
  sp={w:12,h:[1,0],building:b=>insideP(b.poly,-246,-197.5),wall:'#ece6da',band:'#ba292f',fg:'#ffe294',frame:'#3f3831',sign:'WELLS FARGO',font:'serif'};
 }
 if(name==='7-Eleven'&&Math.hypot(x+234,z+514)<9){
  sp={...sp,h:[1,0],building:b=>b.name==='7-Eleven'&&Math.hypot(b.cx+234,b.cz+514)<12};
 }
 const custom=!!sp&&trisNow()<TRI_BUDGET;let W,hint=null;
 if(sp){hint=sp.h;W=sp.w}else{W=Math.max(4.2,Math.min(8,name.length*.55+2));if(/bank|credit/.test(kind))W=9}
 const orangeSide=name==='Orange Market'?(x<-775?[-1,0]:[0,-1]):null;if(orangeSide)hint=orangeSide;
 const [frontX,frontZ]=sp?.frontPoint||[x,z];
 const f0=findFace(frontX,frontZ,name,hint,sp?.building);if(!f0){nSkip++;REPORT.push([name,'no face']);continue}
 const f={...f0,ux:(f0.c[0]-f0.a[0])/f0.L,uz:(f0.c[1]-f0.a[1])/f0.L};
 let Wd=Math.min(W,f.L-.6);if(Wd<3.4){Wd=Math.min(f.L-.2,3.4)}
 const t0=(f0.ex-f.a[0])*f.ux+(f0.ez-f.a[1])*f.uz,arr=USED.get(f.edgeKey)||USED.set(f.edgeKey,[]).get(f.edgeKey);let t=null,tries=[0,1,-1,2,-2,3,-3];
 for(const k of tries){const tt=clamp(t0+k*Wd*.55,Wd/2+.1,f.L-Wd/2-.1);if(!arr.some(o=>Math.abs(o.t-tt)<(o.W+Wd)/2-.15)){t=tt;break}}
 let upper=false;if(t===null){upper=true;t=clamp(t0,Wd/2+.1,f.L-Wd/2-.1)}
 const c=mkCtx(f,Wd,t);
 try{
  if(upper){/* second-storey sign on a shared face so the business is still readable */const sw=Math.min(Wd-.4,5.5);c.b(0,.2,4.3,sw+.3,1.0,.14,BRs[name]||gradeColor[(name.length*7+name.charCodeAt(0))%gradeColor.length]);c.sign(drawSign(name,{bg:BRs[name]||gradeColor[(name.length*7+name.charCodeAt(0))%gradeColor.length],fg:'#fff',ar:sw/.9}),0,.3,4.33,sw,.9);nSimple++}
  else{arr.push({t,W:Wd});
   if(custom){nCustom++;(sp.drawFront||front)(c,{...sp,name,sign:sp.sign||name,h:sp.h2})}
   else{nSimple++;const col=BRs[name]||(/bank|credit/.test(kind)?'#24456b':/pub|bar/.test(kind)?'#2b2420':gradeColor[(name.length*7+name.charCodeAt(0))%gradeColor.length]);
    front(c,{name,sign:name,wall:'#cfc6b6',band:col,fg:'#fff',trim:col,awn:/restaurant|fast_food|cafe|bakery|ice_cream|pastry|beverages/.test(kind)?[col,'#efe8d8']:null,tint:'#bcd6df',font:'bold',sub:undefined})}}
  const dp=Math.min(1.7,Math.max(.8,Wd*.25)),[sx,sz]=c.P(2.3,0);if(type==='po'&&free(sx,sz)&&!onRoadAt(sx,sz,.3)&&!upper){talk.push({x:sx,z:sz,say:sayOf(kind)})}
  const lb=SHOP_LABELS.find(l=>l[0]===name&&Math.hypot(l[1]-x,l[2]-z)<.5);if(lb){const[lx,lz]=c.P(1.6,0);lb[1]=lx;lb[2]=lz}
  REPORT.push([name,custom?'custom':'simple',Math.round(c.cx),Math.round(c.cz),upper?'upper':'',f.b.name||[Math.round(f.b.cx),Math.round(f.b.cz)]])
 }catch(e){nSkip++;REPORT.push([name,'ERR '+e.message])}
}

inNOutSecondary();
west28thOffice();
guadalupe2801Apron();
dirtyMartinsNorthWing();
guadalupe2828();
guadRetailWalk();
guadFoodCourt();

function mockingbirdSite(){
 const side=findFace(-201,-594,'Mockingbird Saloon',[0,1],b=>b.name==='Mockingbird Saloon');
 if(!side)return;
 const c=mkCtx(side,side.L-.24,side.L*.5),W=c.W;
 c.b(0,.25,0,W,2.37,.18,'#793f3a');
 c.b(0,.25,2.37,W,1.96,.18,'#bdb3a2');
 for(let y=.12;y<4.28;y+=.145)c.b(0,.349,y,W,.014,.016,y<2.37?'#91524a':'#a3988a');
 c.b(0,.26,4.28,W+.13,.12,.23,'#dedcd3');

 // January 2025 City aerial, in world metres. The fenced patio interrupts
 // the row of alley parking; the drive aisle connects to Guadalupe.
 const lot=[[-242,-613.7],[-232.2,-612.9],[-233,-599.6],[-227.2,-599.1],
  [-214.08,-598.13],[-188.9,-596.48],[-189.6,-588],[-195.4,-588.4],
  [-195.8,-580.6],[-222.8,-582.4],[-241.7,-584.4]];
 const G=gt(GS,-220,-592),asphalt=C('#7c7976');
 const geometry=lot.map(([x,z])=>new T.Vector2(x,z));
 const surface=(a,b,d,depth)=>{
  if(depth===0){
   const top=([x,z])=>[x,Y(x,z)+.23,z];
   G.tri(top(a),top(d),top(b),UP,asphalt);
   return;
  }
  const midpoint=(p,q)=>[(p[0]+q[0])/2,(p[1]+q[1])/2];
  const ab=midpoint(a,b),bd=midpoint(b,d),da=midpoint(d,a),next=depth-1;
  surface(a,ab,da,next);surface(ab,b,bd,next);
  surface(da,bd,d,next);surface(ab,bd,da,next);
 };
 for(const [a,b,d] of T.ShapeUtils.triangulateShape(geometry,[]))surface(lot[a],lot[b],lot[d],3);
 const stripe=(ax,az,bx,bz)=>ribbon(G,[[ax,az],[bx,bz]],.10,C('#bfac64'),.27);
 for(let i=0;i<13;i++){
  const x=-224.2+i*2.6,z=-599.2+i*.185;
  stripe(x,z,x-1.85,z+4.25);
 }
 for(let i=0;i<8;i++){
  const x=-216.6+i*2.5,z=-582.3+i*.17;
  stripe(x,z,x+.35,z-4.7);
 }
 for(let i=0;i<8;i++){
  const z=-611+i*3.2;
  stripe(-241.4,z,-237.1,z+.2);
 }

 const yard={cx:-226.2,cz:-606.2,rot:.071,P:(d,u=0)=>[-226.2+u-.071*d,-606.2+.071*u+d]};
 const deck=[[-233.7,-612.1],[-223.9,-611.4],[-224.6,-601.1],[-234.4,-601.8]];
 const height=Math.max(...deck.map(q=>Y(...q)))+.11;
 const D=deck.map(([x,z])=>[x,height,z]),wood=C('#75634d');
 G.tri(D[0],D[2],D[1],UP,wood);G.tri(D[0],D[3],D[2],UP,wood);
 for(const [u,d] of [[-5.9,-3.0],[-3.0,-3.05],[-5.9,.45],[-3.0,.45]])pPicnic(yard,u,d,'#8e795f',d<0);

 // The aerial shows a narrow metal canopy over the south edge of the patio.
 const canopy={cx:-220.48,cz:-601.46,rot:.071,P:(d,u=0)=>[
  -220.48+u*Math.cos(.071)-d*Math.sin(.071),-601.46+u*Math.sin(.071)+d*Math.cos(.071)
 ]};
 const high=side.b.roof-.18,low=high-.58;
 const corner=(u,d,y)=>{const[x,z]=canopy.P(d,u);return [x,y,z]};
 const top=[corner(-6.65,-2.45,high),corner(-6.65,2.45,low),
  corner(6.65,2.45,low),corner(6.65,-2.45,high)];
 G.quad(...top,[0,.993,.118],C('#858783'));
 G.quad(top[3],top[2],top[1],top[0],[0,-.993,-.118],C('#4b4840'));
 for(let u=-6.55;u<6.6;u+=.26){
  G.quad(corner(u,-2.45,high+.028),corner(u,2.45,low+.028),
   corner(u+.036,2.45,low+.028),corner(u+.036,-2.45,high+.028),UP,C('#a09f97'));
 }
 const [gutterX,gutterZ]=canopy.P(2.43);
 box(G,gutterX,low-.13,gutterZ,13.35,.16,.14,C('#62615a'),canopy.rot);
 for(const d of [-2.28,2.28])for(const u of [-6.2,-.15,6.25]){
  const [x,z]=canopy.P(d,u),floor=Y(x,z);
  box(G,x,floor,z,.11,(d<0?high:low)-floor,.11,C('#463d33'),canopy.rot);
 }
 for(const u of [-4.5,-1.4,1.65,4.7])pPicnic(canopy,u,0,'#8e795f',false);

 // Low timber privacy fence with a gap toward the parking area.
 const fence=(a,b)=>{
  const L=Math.hypot(b[0]-a[0],b[1]-a[1]),angle=Math.atan2(b[1]-a[1],b[0]-a[0]);
  for(let i=0;i<Math.round(L/.18);i++){
   const t=(i+.5)/Math.round(L/.18),x=lerp(a[0],b[0],t),z=lerp(a[1],b[1],t);
   box(G,x,Y(x,z),z,.167,1.67,.065,C(i%4===0?'#625144':'#504239'),angle);
  }
 };
 fence(deck[0],deck[1]);fence(deck[3],deck[0]);fence([-231.4,-601.58],deck[2]);
 for(const [u,d] of [[-7.1,-5.1],[-1.2,-5.1],[-7.1,3.1],[-1.2,3.1]]){
  const q=yard.P(d,u);cyl(G,q[0],Y(...q),q[1],.061,.061,3.05,C('#483c33'),5);
 }
 for(let i=0;i<17;i++){
  const t=i/16,[x,z]=yard.P(lerp(-5.1,3.1,t),lerp(-7.1,-1.2,t));
  box(gt(GLT,x,z),x,Y(x,z)+2.74-.36*Math.sin(Math.PI*t),z,.085,.1,.085,C('#ffdea1'));
 }

 // The white membrane on the tall Guadalupe volume carries vents and a
 // dark HVAC curb on its rear half. Separate the low porch roofs visually.
 const roof=side.b.top;
 for(const [x,z,w,d] of [[-207.4,-602.5,1.32,.82],[-203.9,-604.1,1.08,.82],[-205.3,-600.8,.73,.64]]){
  box(G,x,roof-.06,z,w,.36,d,C('#5b5b56'),.071);
  box(G,x,roof+.30,z,w+.06,.06,d+.06,C('#85847c'),.071);
 }
 for(const [x,z] of [[-200.5,-603],[-203.6,-598.7],[-207.4,-605.9]]){
  cyl(G,x,roof-.04,z,.15,.14,.45,C('#686761'),7);
  cyl(G,x,roof+.40,z,.25,.24,.06,C('#797973'),7);
 }
 REPORT.push(['Mockingbird Saloon rear patio and parking','custom',-227,-605,'rear',side.b.name]);
}
mockingbirdSite();

const jennsRear=findFace(-228.8,-403.5,"Jenn's Copy & Binding",[-1,0],b=>b.name==="Jenn's Copy & Binding");
if(jennsRear){
 const back=mkCtx(jennsRear,2,jennsRear.L*.5);
 jennsBackDoor(back);
 REPORT.push(["Jenn's Copies rear entry",'custom',Math.round(back.cx),Math.round(back.cz),'rear',jennsRear.b.name]);
}

/* ---- build meshes ---- */
const solidM=mats.r,glassM=new T.MeshLambertMaterial({vertexColors:true,transparent:true,opacity:.42,side:T.DoubleSide,depthWrite:false}),litM=new T.MeshBasicMaterial({vertexColors:true});
for(const[M2,m,cast,rcv]of[[GS,solidM,true,true],[GG,glassM,false,false],[GLT,litM,false,false]])for(const g of M2.values())if(g.p.length){const o=new T.Mesh(g.finish(),m);o.castShadow=cast;o.receiveShadow=rcv;scene.add(o)}
const byCell=new Map();for(const s of TL){const k=Math.floor(s.x/250)+'|'+Math.floor(s.z/250);(byCell.get(k)||byCell.set(k,[]).get(k)).push(s)}
for(const list of byCell.values())for(let i0=0;i0<list.length;i0+=32){const part=list.slice(i0,i0+32),rows=Math.ceil(part.length/2),CW=1024,CH=rows*128;
 const tex=canvas(CW,CH,(g)=>{part.forEach((s,i)=>{const cx0=(i%2)*512,cy0=Math.floor(i/2)*128;g.save();g.beginPath();g.rect(cx0,cy0,512,128);g.clip();g.translate(cx0,cy0);s.draw(g,512,128);g.restore()})});
 const G=new Geo(),pad=.6;part.forEach((s,i)=>{const cx0=(i%2)*512,cy0=Math.floor(i/2)*128,u0=(cx0+pad)/CW,u1=(cx0+512-pad)/CW,vt=1-(cy0+pad)/CH,vb=1-(cy0+128-pad)/CH,p=s.pts;G.quad(p[0],p[1],p[2],p[3],s.n,WH,u0,u1,vb,vt)});
 const m=new T.Mesh(G.build(),new T.MeshBasicMaterial({map:tex,side:T.DoubleSide}));scene.add(m)}
window.__shopFronts={custom:nCustom,simple:nSimple,skipped:nSkip,tris:Math.round(trisNow()),report:REPORT};
}
