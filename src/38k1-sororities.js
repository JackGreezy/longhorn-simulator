/* ---------- 38k1: eleven sorority houses rebuilt from photographs (facts and confidence per house in data-prep/sororities.md).
   Each house is built in a local frame (e = along the front, to the viewer's right; d = outward from the front wall) on the mapped footprint:
   polygon walls with windows, my own front (portico, gallery, arcade, steps, rails, doors, letters, plain Greek letters only), roofs, yard.
   The generic shell for these buildings is skipped via WCN_PTS in 30-world.js (points listed in the md), so this file draws the walls itself.
   Materials: vertex colour, one detail atlas (windows, shutters, doors, letters), three tiled alpha rails. Original drawing, no logos. ---------- */
{
const SRH=['Kappa Kappa Gamma','Alpha Phi','Alpha Chi Omega','Delta Gamma','Kappa Delta','Alpha Epsilon Phi','Alpha Xi Delta','Alpha Delta Pi','Delta Delta Delta','Kappa Alpha Theta','Pi Beta Phi'];
const PI=Math.PI,cc=c=>typeof c==='string'?C(c):c;
let atl={},mV,mA,mR1,mR2,mR3,texOK=false;
try{
/* ----- detail atlas ----- */
const defs=[],D=(n,w,h,f)=>defs.push([n,w,h,f]);
const gl=(g,x,y,w,h,a,b)=>{const q=g.createLinearGradient(0,y,0,y+h);q.addColorStop(0,a);q.addColorStop(1,b);g.fillStyle=q;g.fillRect(x,y,w,h)};
D('win',128,192,(g,w,h)=>{g.fillStyle='#fff';g.fillRect(0,0,w,h);gl(g,9,9,w-18,h-18,'#8a9ba8','#3c4751');g.fillStyle='#fff';g.fillRect(w/2-3,9,6,h-18);for(const y of[h/3,h*2/3])g.fillRect(9,y-2.5,w-18,5);g.fillStyle='#e2e2e2';g.fillRect(9,h/2-1,w-18,2)});
D('fr',128,256,(g,w,h)=>{g.fillStyle='#fff';g.fillRect(0,0,w,h);gl(g,8,8,w-16,h-16,'#9aa9b4','#46515b');g.fillStyle='#fff';g.fillRect(w/2-4,8,8,h-16);for(let i=1;i<5;i++)g.fillRect(8,8+i*(h-16)/5-2,w-16,4)});
D('sh',64,192,(g,w,h)=>{g.fillStyle='#fff';g.fillRect(0,0,w,h);g.fillStyle='#fff';g.fillRect(0,0,6,h);g.fillRect(w-6,0,6,h);for(let y=10;y<h-8;y+=7){g.fillStyle='#b9b9b9';g.fillRect(6,y,w-12,3);g.fillStyle='#f0f0f0';g.fillRect(6,y+3,w-12,3)}});
D('arc',128,256,(g,w,h)=>{g.clearRect(0,0,w,h);g.beginPath();g.moveTo(3,h);g.lineTo(3,64);g.arc(64,64,61,PI,0);g.lineTo(w-3,h);g.closePath();g.fillStyle='#efeadc';g.fill();g.beginPath();g.moveTo(13,h);g.lineTo(13,64);g.arc(64,64,51,PI,0);g.lineTo(w-13,h);g.closePath();gl(g,0,0,w,h,'#7f8f99','#2f3a42');g.fill();g.strokeStyle='#efeadc';g.lineWidth=5;g.beginPath();g.moveTo(64,13);g.lineTo(64,h);g.stroke();for(const y of[100,150,200]){g.beginPath();g.moveTo(13,y);g.lineTo(w-13,y);g.stroke()}g.lineWidth=3;for(const a of[.5,1,1.5,2,2.5]){g.beginPath();g.moveTo(64,64);g.lineTo(64+Math.cos(PI+a*PI/3)*51,64+Math.sin(PI+a*PI/3)*51);g.stroke()}});
const dr=(n,fn)=>D(n,128,192,(g,w,h)=>{fn(g,w,h)});
const panels=(g,x,y,w,h,c)=>{g.strokeStyle=c;g.lineWidth=3;for(const[a,b,cw,ch]of[[8,10,w-16,(h-30)*.42],[8,10+(h-30)*.5,w-16,(h-30)*.5]])g.strokeRect(x+a,y+b,cw,ch)};
dr('dKKG',(g,w,h)=>{g.fillStyle='#f4f2ea';g.fillRect(0,0,w,h);g.fillStyle='#e6e3d8';g.fillRect(w/2-2,0,4,h);for(const x of[0,w/2]){panels(g,x,0,w/2,h,'#cfcbbd')}g.fillStyle='#c9a84a';g.fillRect(w/2-9,h*.5,5,12);g.fillRect(w/2+4,h*.5,5,12)});
dr('dTheta',(g,w,h)=>{g.fillStyle='#1d1e22';g.fillRect(0,0,w,h);for(const x of[8,w/2+6]){gl(g,x,10,w/2-14,h*.66,'#a9b8c4','#6d7c88');g.fillStyle='#1d1e22';for(let i=1;i<3;i++)g.fillRect(x,10+i*h*.22-1.5,w/2-14,3);g.fillRect(x+(w/2-14)/2-1.5,10,3,h*.66)}g.fillStyle='#caa94b';g.fillRect(w/2-8,h*.45,4,30);g.fillRect(w/2+4,h*.45,4,30)});
dr('dAXID',(g,w,h)=>{g.fillStyle='#6f3f23';g.fillRect(0,0,w,h);g.fillStyle='#5a3019';g.fillRect(w/2-2,0,4,h);for(const x of[0,w/2])panels(g,x,0,w/2,h,'#4a2814');g.fillStyle='#c9a84a';g.fillRect(w/2-9,h*.5,5,10);g.fillRect(w/2+4,h*.5,5,10)});
dr('dTRI',(g,w,h)=>{g.fillStyle='#1b1b1d';g.fillRect(0,0,w,h);panels(g,0,0,w,h,'#2d2d30');g.fillStyle='#caa94b';g.fillRect(w-26,h*.5,10,5);g.fillStyle='#1b1b1d'});
dr('dKD',(g,w,h)=>{g.fillStyle='#6b3f26';g.fillRect(0,0,w,h);for(const x of[8,w/2+6]){gl(g,x,12,w/2-14,h-30,'#a9b6bf','#6c7a84');g.fillStyle='#6b3f26';for(let i=1;i<5;i++)g.fillRect(x,12+i*(h-30)/5-1.5,w/2-14,3);g.fillRect(x+(w/2-14)/2-1.5,12,3,h-30)}});
dr('dAEP',(g,w,h)=>{g.fillStyle='#4a2b1c';g.fillRect(0,0,w,h);gl(g,0,0,w,h*.24,'#a8b7c2','#6a7885');g.fillStyle='#4a2b1c';g.fillRect(w/2-2,0,4,h);for(let i=1;i<4;i++)g.fillRect(0,i*h*.06,w,2.5);for(const x of[8,w/2+6]){gl(g,x,h*.3,w/2-14,h*.62,'#a8b7c2','#6a7885');g.fillStyle='#4a2b1c';g.fillRect(x+(w/2-14)/2-1.5,h*.3,3,h*.62)}});
dr('dAXO',(g,w,h)=>{g.fillStyle='#3a291f';g.fillRect(0,0,w,h);g.fillStyle='#2a1c14';g.fillRect(w/2-2,0,4,h);for(const x of[0,w/2])panels(g,x,0,w/2,h,'#2a1c14');g.fillStyle='#b99a48';g.fillRect(w/2-9,h*.5,5,10);g.fillRect(w/2+4,h*.5,5,10)});
dr('dADPI',(g,w,h)=>{g.fillStyle='#1f1f21';g.fillRect(0,0,w,h);g.fillStyle='#141415';g.fillRect(w/2-2,0,4,h);for(const x of[0,w/2]){g.strokeStyle='#38383b';g.lineWidth=3;g.strokeRect(x+9,10,w/2-18,h*.4);g.strokeRect(x+9,h*.5,w/2-18,h*.44)}g.fillStyle='#b99a48';g.fillRect(w/2-9,h*.5,5,10);g.fillRect(w/2+4,h*.5,5,10)});
dr('dAPHI',(g,w,h)=>{g.fillStyle='#f3f0e6';g.fillRect(0,0,w,h);for(const x of[8,w/2+6]){gl(g,x,12,w/2-14,h*.62,'#aab7c0','#707e88');g.fillStyle='#f3f0e6';for(let i=1;i<4;i++)g.fillRect(x,12+i*h*.155-1.5,w/2-14,3)}g.fillRect(w/2-2,0,4,h)});
dr('dPPHI',(g,w,h)=>{g.fillStyle='#19191b';g.fillRect(0,0,w,h);gl(g,10,10,w-20,h*.55,'#8d9aa4','#4f5a63');g.fillStyle='#19191b';g.fillRect(w/2-2,10,4,h*.55);g.fillRect(10,10+h*.27,w-20,3);g.strokeStyle='#2c2c2f';g.lineWidth=3;g.strokeRect(14,h*.7,w-28,h*.25)});
dr('dDG',(g,w,h)=>{g.fillStyle='#2b2926';g.fillRect(0,0,w,h);for(const x of[8,w/2+6]){gl(g,x,10,w/2-14,h-24,'#9eaab3','#566069');g.fillStyle='#2b2926';for(let i=1;i<5;i++)g.fillRect(x,10+i*(h-24)/5-1.5,w/2-14,3);g.fillRect(x+(w/2-14)/2-1.5,10,3,h-24)}});
const LT=(n,t,w=256,h=64)=>D(n,w,h,(g,w,h)=>{g.clearRect(0,0,w,h);g.fillStyle='#fff';g.textAlign='center';g.textBaseline='middle';g.font='700 46px "Times New Roman",Georgia,serif';g.fillText(t,w/2,h/2+3,w-12)});
LT('LKKG','ΚΚΓ');LT('LAPHI','ΑΦ');LT('LAXO','ΑΧΩ');LT('LDG','ΔΓ');LT('LKD','ΚΔ');LT('LAEP','ΑΕΦ');LT('LAXID','ΑΞΔ');LT('LADPI','ΑΔΠ');LT('LTRI','ΔΔΔ');LT('LKAT','ΚΑΘ');LT('LPPHI','ΠΒΦ');
for(const n of['2001','2508','2315','2401'])D('N'+n,128,40,(g,w,h)=>{g.clearRect(0,0,w,h);g.fillStyle='#fff';g.textAlign='center';g.textBaseline='middle';g.font='700 30px Arial,sans-serif';g.fillText(n,w/2,h/2+2)});
D('V2500',40,160,(g,w,h)=>{g.clearRect(0,0,w,h);g.fillStyle='#fff';g.textAlign='center';g.textBaseline='middle';g.font='700 34px Arial,sans-serif';[...'2500'].forEach((c,i)=>g.fillText(c,w/2,18+i*38))});
D('disc',64,64,(g,w,h)=>{g.clearRect(0,0,w,h);g.fillStyle='#fff';g.beginPath();g.arc(32,32,30,0,7);g.fill();g.strokeStyle='#c9c4b6';g.lineWidth=3;g.stroke()});
D('nuecesStone',128,128,(g,w,h)=>{
 const colors=['#b5a286','#c4b298','#ad9b81','#cbb79b','#ac9880','#bfae93'];
 g.fillStyle='#968671';g.fillRect(0,0,w,h);
 for(let row=0;row<12;row++){
  const y=row*h/12;
  for(let j=-1;j<6;j++){
   const x=j*24+(row%2)*11;
   g.fillStyle=colors[((row*13+j*7)%colors.length+colors.length)%colors.length];
   g.fillRect(x+.55,y+.45,23,h/12-1.0);
  }
 }
});
const pos={};let px=0,py=0,rh=0;for(const[n,w,h]of defs){if(px+w>1024){px=0;py+=rh;rh=0}pos[n]=[px,py];px+=w;rh=Math.max(rh,h)}
const atT=canvas(1024,1024,g=>{for(const[n,w,h,f]of defs){const[x,y]=pos[n];g.save();g.translate(x,y);g.beginPath();g.rect(0,0,w,h);g.clip();f(g,w,h);g.restore();atl[n]=[(x+1)/1024,(x+w-1)/1024,1-(y+h-1)/1024,1-(y+1)/1024]}});
/* ----- tiled rails: iron pickets, ornate lace frieze, white turned balusters ----- */
const r1T=rep(canvas(128,96,(g,w,h)=>{g.clearRect(0,0,w,h);g.fillStyle='#1b1a19';g.fillRect(0,0,w,8);g.fillRect(0,18,w,4);g.fillRect(0,84,w,10);for(let x=6;x<w;x+=16){g.fillRect(x,0,5,h);g.beginPath();g.moveTo(x-2,8);g.lineTo(x+2.5,-2);g.lineTo(x+7,8);g.fill()}g.strokeStyle='#1b1a19';g.lineWidth=3;for(let x=0;x<w;x+=32){g.beginPath();g.arc(x+16,52,9,0,7);g.stroke()}}));
const r2T=rep(canvas(160,80,(g,w,h)=>{g.clearRect(0,0,w,h);g.strokeStyle='#1d1c1b';g.fillStyle='#1d1c1b';g.lineWidth=4;g.strokeRect(-4,3,w+8,28);for(let x=0;x<w;x+=20){g.beginPath();g.arc(x+10,17,8,0,7);g.stroke();g.beginPath();g.arc(x+10,17,2.5,0,7);g.fill();g.beginPath();g.moveTo(x,31);g.lineTo(x+10,17);g.lineTo(x+20,31);g.stroke()}g.lineWidth=5;g.beginPath();g.moveTo(0,80);g.quadraticCurveTo(6,40,60,36);g.moveTo(w,80);g.quadraticCurveTo(w-6,40,w-60,36);g.stroke();g.lineWidth=3;for(const x of[14,w-14])for(const r of[6,11]){g.beginPath();g.arc(x,48,r,0,7);g.stroke()}}));
const r3T=rep(canvas(128,96,(g,w,h)=>{g.clearRect(0,0,w,h);g.fillStyle='#f5f2ea';g.fillRect(0,0,w,10);g.fillRect(0,84,w,12);for(let x=8;x<w;x+=16){g.fillRect(x-1,10,6,74);g.beginPath();g.ellipse(x+2,40,5.5,9,0,0,7);g.fill();g.beginPath();g.ellipse(x+2,68,4.5,6,0,0,7);g.fill()}}));
mV=new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide});
mA=new T.MeshLambertMaterial({map:atT,vertexColors:true,side:T.DoubleSide,alphaTest:.4});
const mk3=t=>new T.MeshLambertMaterial({map:t,vertexColors:true,side:T.DoubleSide,alphaTest:.45});
mR1=mk3(r1T);mR2=mk3(r2T);mR3=mk3(r3T);texOK=true;
}catch(e){console.error('sororities textures',e)}

/* ----- geometry helpers ----- */
const Q=(g,a,b,c,d,n,col,uv=[0,1,0,1])=>{const u=[b[0]-a[0],b[1]-a[1],b[2]-a[2]],v=[c[0]-a[0],c[1]-a[1],c[2]-a[2]],k=(u[1]*v[2]-u[2]*v[1])*n[0]+(u[2]*v[0]-u[0]*v[2])*n[1]+(u[0]*v[1]-u[1]*v[0])*n[2];k>=0?g.quad(a,b,c,d,n,cc(col),...uv):g.quad(d,c,b,a,n,cc(col),uv[1],uv[0],uv[2],uv[3])};
const mkF=(O,n)=>{const u=[n[1],-n[0]],F={O,n,u,rot:Math.atan2(u[1],u[0]),xz:(e,d)=>[O[0]+u[0]*e+n[0]*d,O[1]+u[1]*e+n[1]*d],P:(e,d,y)=>{const p=F.xz(e,d);return[p[0],y,p[1]]},Y:(e,d)=>{const p=F.xz(e,d);return Y(p[0],p[1])},V:(a,b)=>[u[0]*a+n[0]*b,0,u[1]*a+n[1]*b],loc:(x,z)=>[(x-O[0])*u[0]+(z-O[1])*u[1],(x-O[0])*n[0]+(z-O[1])*n[1]]};return F};
const plane=(g,F,e0,e1,d,y0,y1,col,uv)=>Q(g,F.P(e0,d,y0),F.P(e0,d,y1),F.P(e1,d,y1),F.P(e1,d,y0),F.V(0,1),col,uv);
const wl=(g,F,e0,d0,e1,d1,y0,y1,col,ne,nd,uv)=>Q(g,F.P(e0,d0,y0),F.P(e0,d0,y1),F.P(e1,d1,y1),F.P(e1,d1,y0),F.V(ne,nd),col,uv);
const flat=(g,F,e0,d0,e1,d1,y,col,up=true)=>Q(g,F.P(e0,d0,y),F.P(e1,d0,y),F.P(e1,d1,y),F.P(e0,d1,y),up?UP:[0,-1,0],col);
const bxl=(G,F,e,d,y,w,h,dep,col)=>{const p=F.xz(e,d);box(G,p[0],y,p[1],w,h,dep,cc(col),F.rot)};
const ycy=(G,F,e,d,y,r0,r1,h,col,n=12)=>{const p=F.xz(e,d);cyl(G,p[0],y,p[1],r0,r1,h,cc(col),n)};
const facet=(g,pts,col)=>{let nx=0,ny=0,nz=0;const n=pts.length;for(let i=0;i<n;i++){const a=pts[i],b=pts[(i+1)%n];nx+=(a[1]-b[1])*(a[2]+b[2]);ny+=(a[2]-b[2])*(a[0]+b[0]);nz+=(a[0]-b[0])*(a[1]+b[1])}const l=Math.hypot(nx,ny,nz)||1;let p=pts;nx/=l;ny/=l;nz/=l;if(ny<0){p=pts.slice().reverse();nx=-nx;ny=-ny;nz=-nz}for(let i=1;i<n-1;i++)g.tri(p[0],p[i],p[i+1],[nx,ny,nz],cc(col))};
const okP=(x,z)=>free(x,z)&&!onRoadAt(x,z,.3);
const ok=(F,e,d)=>{const p=F.xz(e,d);return okP(p[0],p[1])};
const rail=(S,g,e0,e1,d,y,h,per=1.2)=>{const F=S.F;if(e1<e0)[e0,e1]=[e1,e0];Q(g,F.P(e0,d,y),F.P(e0,d,y+h),F.P(e1,d,y+h),F.P(e1,d,y),F.V(0,1),WH,[0,(e1-e0)/per,0,1])};
const railD=(S,g,e,d0,d1,y,h,per=1.2)=>{const F=S.F;if(d1<d0)[d0,d1]=[d1,d0];Q(g,F.P(e,d0,y),F.P(e,d0,y+h),F.P(e,d1,y+h),F.P(e,d1,y),F.V(1,0),WH,[0,(d1-d0)/per,0,1])};
const sph=(G,x,y,z,rx,ry,rz,col)=>{col=cc(col);const A=8,B=5,pt=(i,j)=>{const a=i/A*2*PI,b=j/B*PI,s=Math.sin(b);return[x+Math.cos(a)*s*rx,y+Math.cos(b)*ry,z+Math.sin(a)*s*rz]};for(let i=0;i<A;i++)for(let j=0;j<B;j++){const p=pt(i,j),q=pt(i+1,j),r=pt(i+1,j+1),t=pt(i,j+1),m=[(p[0]+r[0])/2-x,(p[1]+r[1])/2-y,(p[2]+r[2])/2-z],l=Math.hypot(...m)||1,n=[m[0]/l,m[1]/l,m[2]/l];if(j===0)G.tri(p,r,t,n,col);else if(j===B-1)G.tri(p,q,r,n,col);else G.quad(p,q,r,t,n,col)}};
const blob=(G,x,y,z,r,col,h)=>sph(G,x,y+h*.45,z,r,h*.5,r,col);
const shrub=(S,e,d,r,col)=>{const p=S.F.xz(e,d);if(okP(p[0],p[1]))blob(S.G,p[0],Y(p[0],p[1])-.05,p[1],r,col,r*1.5)};
const hedge=(S,e0,e1,d,h,w,col)=>{const F=S.F,n=Math.max(1,Math.round((e1-e0)/.95));for(let i=0;i<n;i++){const m=e0+(e1-e0)*(i+.5)/n;if(!ok(F,m,d))continue;const p=F.xz(m,d);sph(S.G,p[0],F.Y(m,d)-.05+h*.45,p[1],(e1-e0)/n*.75,h*.55,w*.55,col)}};
const walk=(S,e0,e1,d0,d1,col,k=0)=>{const F=S.F;for(const[e,d]of[[e0,d0],[e1,d0],[e0,d1],[e1,d1],[(e0+e1)/2,(d0+d1)/2]])if(!ok(F,e,d))return;const P=(e,d)=>{const p=F.xz(e,d);return[p[0],Y(p[0],p[1])+.05+k,p[1]]};Q(S.G,P(e0,d0),P(e1,d0),P(e1,d1),P(e0,d1),UP,col)};
// Street gates use the survey placement and retain a clear central approach.
const streetGate=(S,d,pier,number)=>{const F=S.F,G=S.G,center=F.Y(0,d),width=3.84;
 for(const e of [-width/2,width/2]){
  const y=F.Y(e,d);
  bxl(G,F,e,d,y-.21,.54,2.35,.55,pier);
  bxl(G,F,e,d,y+2.12,.66,.14,.69,pier);
  bxl(G,F,e,d,y+2.27,.22,.39,.22,'#333836');
  bxl(G,F,e,d,y+2.65,.31,.086,.31,'#343633');
 }
 lett(S,number,width/2,d+.295,center+1.76,.51,.26,'#242925');
 for(const [a,b] of [[-10.2,-width/2-.21],[width/2+.21,10.2]]){
  const count=Math.ceil((b-a)/.18);
  for(let i=0;i<=count;i++){const e=a+(b-a)*i/count,y=F.Y(e,d);
   bxl(G,F,e,d,y-.1,.034,1.84,.042,'#292f2c');
  }
  const n=F.V(0,1);
  for(const h of [.36,1.62]){
   const p=F.Y(a,d)+h,q=F.Y(b,d)+h;
   Q(G,F.P(a,d+.005,p),F.P(a,d+.005,p+.044),F.P(b,d+.005,q+.044),F.P(b,d+.005,q),n,'#2b302d');
  }
 }
};
const courtyardPool=(G,x,z,rx,rz)=>{
 const y=Y(x,z)+.16,points=Array.from({length:26},(_,i)=>{
  const a=i*TAU/26;return[x+Math.cos(a)*rx,z+Math.sin(a)*rz];
 });
 const edge=points.map(([a,b])=>[x+(a-x)*1.066,z+(b-z)*1.20]);
 fillR(G,[edge,points],y+.035,cc('#bfb7a6'),false);
 fillR(G,[points],y,cc('#4797aa'),false);
};
/* a column: round (with base, capital and abacus) or square */
const colm=(S,e,d,y0,y1,r,col,sq)=>{const F=S.F,G=S.G;if(sq){bxl(G,F,e,d,y0,r*2,y1-y0,r*2,col);bxl(G,F,e,d,y0,r*2.5,.3,r*2.5,col);bxl(G,F,e,d,y1-.3,r*2.6,.3,r*2.6,col);return}
 bxl(G,F,e,d,y0,r*2.9,.22,r*2.9,col);ycy(G,F,e,d,y0+.22,r*1.25,r,.18,col);ycy(G,F,e,d,y0+.4,r,r*.86,y1-y0-.95,col);ycy(G,F,e,d,y1-.55,r*.92,r*1.3,.28,col);bxl(G,F,e,d,y1-.27,r*3,.27,r*3,col)};
/* arch spandrel: the wall above an arched opening centred ec, radius r, springline yS, wall top yT */
const archFill=(g,F,ec,r,yS,yT,d,col)=>{const N=10;for(let i=0;i<N;i++){const a=PI*i/N,b=PI*(i+1)/N,e0=ec-r*Math.cos(a),e1=ec-r*Math.cos(b),y0=yS+r*Math.sin(a),y1=yS+r*Math.sin(b);Q(g,F.P(e0,d,y0),F.P(e0,d,yT),F.P(e1,d,yT),F.P(e1,d,y1),F.V(0,1),col)}};
/* roofs */
const fas=(S,E0,D0,E1,D1,y,h,col)=>{const F=S.F,G=S.G;wl(G,F,E0,D1,E1,D1,y-h,y,col,0,1);wl(G,F,E1,D0,E0,D0,y-h,y,col,0,-1);wl(G,F,E0,D0,E0,D1,y-h,y,col,-1,0);wl(G,F,E1,D1,E1,D0,y-h,y,col,1,0)};
const hip=(S,e0,e1,d0,d1,y,rise,ov,col,fcol)=>{const F=S.F,G=S.G,E0=e0-ov,E1=e1+ov,D0=d0-ov,D1=d1+ov,W=D1-D0,L=E1-E0,p=(e,d,h)=>F.P(e,d,y+h);
 if(L>=W){const m=(D0+D1)/2,a=E0+W/2,b=Math.max(a,E1-W/2),r=[p(a,m,rise),p(b,m,rise)];facet(G,[p(E0,D1,0),p(E1,D1,0),r[1],r[0]],col);facet(G,[p(E1,D0,0),p(E0,D0,0),r[0],r[1]],col);facet(G,[p(E0,D0,0),p(E0,D1,0),r[0]],col);facet(G,[p(E1,D1,0),p(E1,D0,0),r[1]],col)}
 else{const m=(E0+E1)/2,a=D0+L/2,b=Math.max(a,D1-L/2),r=[p(m,a,rise),p(m,b,rise)];facet(G,[p(E1,D0,0),p(E1,D1,0),r[1],r[0]],col);facet(G,[p(E0,D1,0),p(E0,D0,0),r[0],r[1]],col);facet(G,[p(E0,D0,0),p(E1,D0,0),r[0]],col);facet(G,[p(E1,D1,0),p(E0,D1,0),r[1]],col)}
 fas(S,E0,D0,E1,D1,y,.28,fcol||'#ece7da')};
const gable=(S,e0,e1,d0,d1,y,rise,ov,col,gcol,alongE,fcol)=>{const F=S.F,G=S.G,E0=e0-ov,E1=e1+ov,D0=d0-ov,D1=d1+ov,p=(e,d,h)=>F.P(e,d,y+h);
 if(alongE){const m=(D0+D1)/2;facet(G,[p(E0,D1,0),p(E1,D1,0),p(E1,m,rise),p(E0,m,rise)],col);facet(G,[p(E1,D0,0),p(E0,D0,0),p(E0,m,rise),p(E1,m,rise)],col);Q(G,p(E0,D0,0),p(E0,D1,0),p(E0,m,rise),p(E0,m,rise),F.V(-1,0),gcol);Q(G,p(E1,D1,0),p(E1,D0,0),p(E1,m,rise),p(E1,m,rise),F.V(1,0),gcol)}
 else{const m=(E0+E1)/2;facet(G,[p(E1,D0,0),p(E1,D1,0),p(m,D1,rise),p(m,D0,rise)],col);facet(G,[p(E0,D1,0),p(E0,D0,0),p(m,D0,rise),p(m,D1,rise)],col);Q(G,p(E0,D1,0),p(E1,D1,0),p(m,D1,rise),p(m,D1,rise),F.V(0,1),gcol);Q(G,p(E1,D0,0),p(E0,D0,0),p(m,D0,rise),p(m,D0,rise),F.V(0,-1),gcol)}
 fas(S,E0,D0,E1,D1,y,.25,fcol||'#ece7da')};
const mansard=(S,e0,e1,d0,d1,y,h,ins,col,top)=>{const F=S.F,G=S.G,p=(e,d,yy)=>F.P(e,d,yy),A=[e0,d0],B=[e1,d0],Cc=[e1,d1],Dd=[e0,d1],I=[[e0+ins,d0+ins],[e1-ins,d0+ins],[e1-ins,d1-ins],[e0+ins,d1-ins]],O=[A,B,Cc,Dd];for(let i=0;i<4;i++){const a=O[i],b=O[(i+1)%4],c=I[(i+1)%4],d=I[i];facet(G,[p(a[0],a[1],y),p(b[0],b[1],y),p(c[0],c[1],y+h),p(d[0],d[1],y+h)],col)}flat(G,F,I[0][0],I[0][1],I[2][0],I[2][1],y+h,top)};
/* windows */
const win=(S,F,e,d,y,w,h,o={})=>{const A=S.A,tr=o.tr||S.trim;plane(A,F,e-w/2,e+w/2,d+.045,y,y+h,tr,atl[o.k||'win']);
 if(o.sh){const sw=o.shw||w*.46;for(const s of[-1,1]){const x0=e+s*(w/2+.04),x1=e+s*(w/2+.04+sw);plane(A,F,Math.min(x0,x1),Math.max(x0,x1),d+.05,y-.04,y+h+.04,o.sh,atl.sh)}}
 if(o.sill!==false)bxl(S.G,F,e,d+.1,y-.1,w+.36,.09,.24,S.trim)};
const door=(S,k,e,d,y,w,h,F)=>plane(S.A,F||S.F,e-w/2,e+w/2,d+.05,y,y+h,WH,atl[k]);
const lett=(S,k,e,d,y,w,h,col,F)=>plane(S.A,F||S.F,e-w/2,e+w/2,d+.06,y,y+h,col,atl[k]);
/* house context: local frame refined from the front-facing polygon edges */
const begin=(name,O,n0,fe,o={})=>{const h=HOUSES.find(h=>h.n===name);if(!h||!h.b||!h.b.poly)throw new Error('missing '+name);const b=h.b,P=b.poly,n=P.length;
 let sx=0,sz=0;for(let i=0;i<n;i++){const a=P[i],c=P[(i+1)%n],L=Math.hypot(c[0]-a[0],c[1]-a[1]);if(L<4)continue;const nx=(c[1]-a[1])/L,nz=-(c[0]-a[0])/L;if(nx*n0[0]+nz*n0[1]>.93){sx+=nx*L;sz+=nz*L}}
 const sl=Math.hypot(sx,sz),F=mkF(O,sl>0?[sx/sl,sz/sl]:n0),S=Object.assign({name,b,F,poly:P,G:new Geo(),A:new Geo(),R1:new Geo(),R2:new Geo(),R3:new Geo(),fe,trim:cc(o.trim||'#f4f0e6')},o);
 S.L=P.map(p=>F.loc(p[0],p[1]));
 S.dAt=e=>{let best=-1e9;for(let i=0;i<n;i++){const a=S.L[i],c=S.L[(i+1)%n],de=c[0]-a[0],dd=c[1]-a[1],L=Math.hypot(de,dd);if(L<.3||de>-.5*L)continue;const lo=Math.min(a[0],c[0]),hi=Math.max(a[0],c[0]);if(e<lo||e>hi)continue;const d=a[1]+dd*(e-a[0])/de;if(d>best)best=d}return best<-1e8?0:best};
 S.dAvg=(e0,e1)=>{let s=0,k=0;for(let e=e0;e<=e1;e+=.5){s+=S.dAt(e);k++}return s/k};
 let m=-1e9;for(let e=fe[0];e<=fe[1];e+=2){const d=S.dAt(e);m=Math.max(m,F.Y(e,d+1.2),F.Y(e,d+.2))}S.F0=m+.3;S.lo=(e0,d0,e1,d1)=>{let l=1e9;for(let k=0;k<=6;k++)l=Math.min(l,F.Y(e0+(e1-e0)*k/6,d0+(d1-d0)*k/6));return l-.4};
 return S};
const inR=(p,r)=>p[0]>=r[0]&&p[0]<=r[1]&&p[1]>=r[2]&&p[1]<=r[3];
/* polygon walls (plinth, belt courses, parapet, windows) */
const shell=(S,o)=>{const{b,F,G}=S,P=b.poly,n=P.length,F0=S.F0,sh=o.sh&&cc(o.sh);
 for(let i=0;i<n;i++){const a=P[i],c=P[(i+1)%n],L=Math.hypot(c[0]-a[0],c[1]-a[1]);if(L<.5)continue;const la=S.L[i],lc=S.L[(i+1)%n],lm=[(la[0]+lc[0])/2,(la[1]+lc[1])/2];if(o.noWall&&o.noWall(la,lc,lm))continue;
  const nx=(c[1]-a[1])/L,nz=-(c[0]-a[0])/L,N=[nx,0,nz];let lo=1e9;for(let k=0;k<=6;k++)lo=Math.min(lo,Y(a[0]+(c[0]-a[0])*k/6,a[1]+(c[1]-a[1])*k/6));lo-=.4;
  const top=typeof o.eave==='function'?o.eave(lm):o.eave,par=o.par||0,wc=typeof o.wall==='function'?o.wall(lm):o.wall;
  Q(G,[a[0],lo,a[1]],[a[0],top,a[1]],[c[0],top,c[1]],[c[0],lo,c[1]],N,wc);
  if(par)Q(G,[a[0],top,a[1]],[a[0],top+par,a[1]],[c[0],top+par,c[1]],[c[0],top,c[1]],N,o.parCol||wc);
  const pb=Math.max(lo+.25,F0+.45),q=.035,a2=[a[0]+nx*q,a[1]+nz*q],c2=[c[0]+nx*q,c[1]+nz*q];Q(G,[a2[0],lo,a2[1]],[a2[0],pb,a2[1]],[c2[0],pb,c2[1]],[c2[0],lo,c2[1]],N,o.base||wc);
  const q2=.08,a3=[a[0]+nx*q2,a[1]+nz*q2],c3=[c[0]+nx*q2,c[1]+nz*q2];
  if(o.stone){
   const side=mkF(c,[nx,nz]),bays=Math.max(1,Math.round(L/2.6)),rows=Math.ceil((top-lo)/2.5);
   for(let i=0;i<bays;i++)for(let j=0;j<rows;j++){
    const e0=i*L/bays,e1=(i+1)*L/bays,y0=lo+j*(top-lo)/rows,y1=lo+(j+1)*(top-lo)/rows;
    plane(S.A,side,e0,e1,.021,y0,y1,WH,atl.nuecesStone);
   }
  }
  for(let f=1;f<(o.st||1);f++){const y=F0+f*o.SH-.14;Q(G,[a3[0],y,a3[1]],[a3[0],y+.26,a3[1]],[c3[0],y+.26,c3[1]],[c3[0],y,c3[1]],N,o.band||S.trim)}
  if(!par)Q(G,[a3[0],top-.32,a3[1]],[a3[0],top,a3[1]],[c3[0],top,c3[1]],[c3[0],top-.32,c3[1]],N,o.cornice||S.trim);
  else{const a4=[a[0]+nx*.14,a[1]+nz*.14],c4=[c[0]+nx*.14,c[1]+nz*.14],t=top+par;Q(G,[a4[0],t-.02,a4[1]],[a4[0],t+.12,a4[1]],[c4[0],t+.12,c4[1]],[c4[0],t-.02,c4[1]],N,o.cap||S.trim)}
  if(!o.win||L<3.2||(o.noWin&&o.noWin(la,lc,lm)))continue;
  const w=o.win,Fe=mkF([c[0],c[1]],[nx,nz]),cnt=Math.floor((L-1.2)/w.pitch);if(cnt<1)continue;
  for(let k=0;k<cnt;k++){const e=(k+.5)*L/cnt;for(let s=0;s<(o.st||1);s++){const y0=F0+s*o.SH+(s?.95:.8),pp=Fe.xz(e,.7);if(Y(pp[0],pp[1])>y0-.3)continue;win(S,Fe,e,0,y0,w.w,w.h,{sh:sh,shw:w.w*.46,tr:o.wtr})}}}
 if(o.roofFill)fillR(G,[P],o.minEave,cc(o.roofFill),false)};
const fillF=(S,y,col,pred)=>{const P=S.b.poly,v=P.map(p=>new T.Vector2(p[0],p[1]));let f;try{f=T.ShapeUtils.triangulateShape(v,[])}catch{return}for(const t of f){const a=P[t[0]],b=P[t[1]],c=P[t[2]];if(!a||!b||!c)continue;if(pred&&!pred(S.F.loc((a[0]+b[0]+c[0])/3,(a[1]+b[1]+c[1])/3)))continue;S.G.tri([a[0],y,a[1]],[c[0],y,c[1]],[b[0],y,b[1]],UP,cc(col))}};
const finish=S=>{const sets=[[S.G,mV,true],[S.A,mA,false],[S.R1,mR1,false],[S.R2,mR2,false],[S.R3,mR3,false]];for(const[g,m,c]of sets)if(g.p.length)addG(g,m,c);S.b.sr=1;SRTRI+=sets.reduce((s,q)=>s+q[0].p.length/9,0)};
let SRTRI=0;
/* a two-storey gallery: wall plane, decks, posts, rails, lace friezes, roof slab. */
const gallery=(S,o)=>{const{F,G}=S,F0=S.F0,e0=o.e0,e1=o.e1,dw=o.dw,dp=o.dp,top=F0+o.top,lo=S.lo(e0,dw,e1,dw);
 Q(G,F.P(e0,dw,lo),F.P(e0,dw,top),F.P(e1,dw,top),F.P(e1,dw,lo),F.V(0,1),o.wall);
 for(const e of[e0,e1]){const s=e===e0?-1:1;Q(G,F.P(e,dw,lo),F.P(e,dw,top),F.P(e,dp,top),F.P(e,dp,lo),F.V(s,0),o.wall)}
 for(const y of o.lv){const yy=F0+y;flat(G,F,e0,dw,e1,dp,yy,o.deck);flat(G,F,e0,dw,e1,dp,yy-.26,o.ceil||'#e6e1d4',false);plane(G,F,e0,e1,dp,yy-.26,yy,o.edge||S.trim)}
 flat(G,F,e0,dw,e1,dp+.35,top+.12,o.roof||'#8a867d');flat(G,F,e0,dw,e1,dp+.35,top-.2,o.ceil||'#e6e1d4',false);plane(G,F,e0,e1,dp+.35,top-.2,top+.12,o.edge||S.trim);
 const ps=o.posts;for(const e of ps){const y0=Math.min(F.Y(e,dp),F0)-.3;if(o.pst==='iron'){ycy(G,F,e,dp,y0,.09,.07,top-y0,'#1d1c1b',8);bxl(G,F,e,dp,y0,.28,.3,.28,'#1d1c1b')}else colm(S,e,dp,y0,top-.2,o.pr||.2,o.pcol||S.trim,o.pst==='sq')}
 for(let i=0;i+1<ps.length;i++)for(const r of o.rails||[]){const g=r.tex==='R3'?S.R3:r.tex==='R2'?S.R2:S.R1;if(r.skip&&r.skip(i,ps))continue;rail(S,g,ps[i]+.1,ps[i+1]-.1,dp-.03,F0+r.y,r.h,r.per||1.2)}
 for(let i=0;i+1<ps.length;i++)for(const l of o.lace||[])rail(S,S.R2,ps[i]+.1,ps[i+1]-.1,dp-.02,F0+l,.62,1.3)};
/* =====================================================================================
   1. Kappa Kappa Gamma, 2001 University. Red brick, two storeys, Ionic-style portico of four columns, pediment, black shutters, iron rails.
   ===================================================================================== */
try{if(texOK){const S=begin('Kappa Kappa Gamma',[0,371],[-1,0],[-13,13.4],{trim:'#f4f0e6'}),F=S.F,G=S.G,F0=S.F0,SH=3.7,EV=F0+2*SH,BR='#a9573e',TR='#f4f0e6',BK='#17191b',pd=[-6.7,5.8,-.3,8];
 shell(S,{eave:EV,wall:BR,base:'#97503a',st:2,SH,band:'#c9b9a0',noWall:(a,c,m)=>inR(m,[pd[0],pd[1],pd[2],pd[3]]),noWin:(a,c,m)=>m[1]>-3&&m[0]>-13.5&&m[0]<13.8&&c[0]<a[0],win:{pitch:3.5,w:1.05,h:1.7},wtr:TR,roofFill:'#7a756c',minEave:EV});
 const dL=S.dAt(-9),dR=S.dAt(9),dw=1.6;
 /* wall behind the portico and the entablature, columns, pediment */
 {const lo=S.lo(-6,dw,6,dw);Q(G,F.P(-6.1,dw,lo),F.P(-6.1,dw,EV),F.P(5.6,dw,EV),F.P(5.6,dw,lo),F.V(0,1),BR);}
 flat(G,F,-6.3,1.6,5.8,7.3,F0-.02,'#b9b2a4');wl(G,F,-6.3,7.3,5.8,7.3,S.lo(-6,7.3,6,7.3),F0,'#8f8a7e',0,1);for(const e of[-6.3,5.8])wl(G,F,e,1.6,e,7.3,S.lo(e,4,e,4),F0,'#8f8a7e',e<0?-1:1,0);
 for(const e of[-5.2,-1.75,1.75,5.2])colm(S,e,6.3,F0,EV-.95,.42,TR,false);
 for(const e of[-5.2,5.2])bxl(G,F,e,1.85,F0,.6,EV-.95-F0,.3,TR);
 bxl(G,F,-.4,4.4,EV-.95,12.4,.95,5.9,TR);bxl(G,F,-.4,4.4,EV-.12,13,.14,6.6,'#e9e4d8');
 {const ap=EV+2.3,E0=-6.9,E1=6.1,m=-.4,D1=7.7,D0=1.0;facet(G,[F.P(E0,D1,EV-.02),F.P(m,D1,ap),F.P(m,D0,ap),F.P(E0,D0,EV-.02)],'#cfcac0');facet(G,[F.P(E1,D0,EV-.02),F.P(m,D0,ap),F.P(m,D1,ap),F.P(E1,D1,EV-.02)],'#cfcac0');Q(G,F.P(-6.6,7.4,EV),F.P(-.4,7.4,ap-.1),F.P(-.4,7.4,ap-.1),F.P(5.8,7.4,EV),F.V(0,1),'#b25f45');for(const s of[-1,1])Q(G,F.P(m+s*6.4,7.5,EV-.02),F.P(m,7.5,ap+.1),F.P(m,7.5,ap-.1),F.P(m+s*6.4,7.5,EV-.24),F.V(0,1),TR)}
 hip(S,-12.9,13.5,-14.5,2.4,EV,3.4,.65,'#b4573e','#efe9dc');
 /* entry */
 door(S,'dKKG',0,dw,F0+.05,1.9,2.7);for(const s of[-1,1])bxl(G,F,s*1.18,dw+.12,F0,.32,3.1,.2,TR);bxl(G,F,0,dw+.14,F0+2.78,3.1,.5,.22,TR);Q(G,F.P(-1.55,dw+.3,F0+3.26),F.P(0,dw+.3,F0+3.9),F.P(0,dw+.3,F0+3.9),F.P(1.55,dw+.3,F0+3.26),F.V(0,1),TR);bxl(G,F,0,dw+.2,F0+3.3,1.5,.42,.06,'#faf8f2');lett(S,'LKKG',0,dw+.22,F0+3.33,1.3,.36,'#2b2b2e');
 bxl(G,F,-5.2,dw+.1,F0+1.2,.8,.38,.06,'#faf8f2');lett(S,'N2001',-4.6,dw+.12,F0+1.28,.7,.22,'#2b2b2e');
 for(const e of[-2.5,2.5])win(S,F,e,dw,F0+.75,1.05,2.0,{sh:BK,shw:.5,tr:TR});for(const e of[-2.4,0,2.4])win(S,F,e,dw,F0+SH+.8,1.05,1.75,{tr:TR});
 const wing=(es)=>{for(const e of es){const d=S.dAt(e);win(S,F,e,d,F0+.75,1.1,2.05,{sh:BK,shw:.5,tr:TR});win(S,F,e,d,F0+SH+.8,1.05,1.75,{tr:TR});bxl(S.G,F,e,d+.5,F0+.1,2.2,.1,.5,'#1d1c1b');rail(S,S.R1,e-1.1,e+1.1,d+.72,F0+.1,.95,1.1)}};wing([-10.9,-7.7]);wing([7.8,10.9]);
 rail(S,S.R1,-5.2,5.2,6.35,F0,1.0);railD(S,S.R1,5.4,1.8,6.35,F0,1.0);railD(S,S.R1,-5.4,3.6,6.35,F0,1.0);
 for(let k=0;k<3;k++){const w=-6.0-.95*k-.5,h=F0-.2*(k+1)*1.0,yb=F.Y(w,3.6)-.35;bxl(G,F,w,3.6,yb,.95,Math.max(.1,h-yb),2.5,'#c9c3b6')}
 hedge(S,-13,13,8.6,.9,.9,'#3b6a33');walk(S,-9.9,-8.2,3.0,15.5,'#cbc4b4');for(let i=0;i<8;i++)shrub(S,-12+i*3.4,10.1,.55,'#4a7a3c');
 finish(S)}}catch(e){console.error('kkg',e)}

/* =====================================================================================
   2. Alpha Phi, 2005 University. Cream painted brick, two levels of cast-iron lace galleries, white garden wall with the letters, iron gate.
   ===================================================================================== */
try{if(texOK){const S=begin('Alpha Phi',[0,343],[-1,0],[-11.8,8.1],{trim:'#faf7ee'}),F=S.F,G=S.G,F0=S.F0,SH=3.2,EV=F0+3*SH,CR='#f0e8d6',BK='#1d1c1b';
 shell(S,{eave:EV,wall:CR,base:'#e3dac6',st:3,SH,par:.45,band:S.trim,cap:'#d9d5ca',noWall:(a,c,m)=>m[1]>3.2&&m[0]>-12.5&&m[0]<8.6,noWin:(a,c,m)=>m[1]>-1.5&&c[0]<a[0]&&m[0]<9,win:{pitch:3.6,w:1.0,h:1.8},sh:BK,roofFill:'#6d6e70',minEave:EV+.45});
 const dp=S.dAvg(-11,8),dw=dp-2.6,ps=[];for(let k=0;k<6;k++)ps.push(-11.4+k*3.88);
 gallery(S,{e0:-11.8,e1:8.4,dw,dp,top:3*SH,lv:[SH,2*SH],wall:CR,deck:'#b9b0a0',ceil:'#ece6d8',edge:'#2b2824',roof:'#6d6e70',posts:ps,pst:'iron',rails:[{y:SH,h:1.05,tex:'R1'},{y:2*SH,h:1.05,tex:'R1'}],lace:[SH-.28,2*SH-.28,3*SH-.2]});
 for(let i=0;i<5;i++){const e=(ps[i]+ps[i+1])/2;for(const lv of[1,2]){win(S,F,e,dw,F0+lv*SH+.2,1.25,2.6,{k:'fr',sh:BK,shw:.55,sill:false,tr:S.trim})}if(i===2)door(S,'dAPHI',e,dw,F0+.05,1.9,2.7);else win(S,F,e,dw,F0+.7,1.2,2.0,{sh:BK,shw:.52})}
 /* hip roof over the whole block, gray */
 hip(S,-11.8,11.4,-28.4,dp,EV+.45,1.5,.45,'#6d6e70','#e9e4d8');
 /* garden wall with the letters; iron gate between two piers; short fence to the north */
 {const dg=dp+1.0,hh=1.85,e0=.6,e1=9.6;wl(G,F,e0,dg,e1,dg,S.lo(e0,dg,e1,dg),F0+hh,'#f2efe6',0,1);wl(G,F,e1,dg,e1,dg-.5,S.lo(e1,dg,e1,dg),F0+hh,'#e8e4da',1,0);bxl(G,F,(e0+e1)/2,dg-.1,F0+hh,e1-e0+.3,.14,.55,'#d9d5ca');lett(S,'LAPHI',4.6,dg+.04,F0+.95,1.5,.38,'#1b1b1d');
  for(const e of[-9.8,-6.3]){bxl(G,F,e,dg,F.Y(e,dg)-.2,.6,hh+.55,.6,'#f2efe6');bxl(G,F,e,dg,F0+hh+.35,.8,.14,.8,'#d9d5ca')}rail(S,S.R1,-9.5,-6.6,dg,F0+.15,1.85,1.3);rail(S,S.R1,-11.8,-10.1,dg,F0+.1,1.4,1.2);
  for(let i=0;i<6;i++)shrub(S,-4.5+i*1.6,dg+.9,.5,i%2?'#3f6e38':'#46783c');shrub(S,.2,dg+.9,.4,'#b53c3a');shrub(S,3.2,dg+.9,.38,'#c4423e')}
 walk(S,-6.2,-.8,dp,dp+1.2,'#cfc8b8');
 finish(S)}}catch(e){console.error('aphi',e)}

/* =====================================================================================
   3. Alpha Chi Omega, 2420 Nueces. Limestone and tan stone, wide brick steps, two-level iron lace porch, stone cheek walls with the letters.
   ===================================================================================== */
try{if(texOK){const S=begin('Alpha Chi Omega',[-359,-320],[1,0],[-9.8,9.5],{trim:'#efe6d2'}),F=S.F,G=S.G,F0=S.F0,EV=S.b.roof-.48,SH=(EV-F0-.8)/2,LS='#c3b194';
 const street=(a,c,m)=>m[1]>-3.7&&m[0]>-10.4&&m[0]<10.4&&c[0]<a[0];
 const rear=(a,c,m)=>m[1]<-39&&c[0]>a[0];
 const bay=([x,z])=>x>-385.3&&x<-382.0&&z<-330.9;
 shell(S,{eave:EV,wall:LS,base:'#aa997d',st:2,SH,par:.48,band:'#b9ae97',cap:'#8f8071',stone:true,
  noWall:(a,c,m)=>street(a,c,m)||rear(a,c,m)||bay(F.xz(...m)),noWin:(a,c,m)=>m[1]>-3.7&&c[0]<a[0]&&m[0]<10,
  win:{pitch:3.6,w:1.0,h:1.8,gtall:1},sh:null,wtr:'#e8e0cc'});
 fillR(G,[S.b.poly.filter(p=>!bay(p))],S.b.roof,cc('#827a6f'),false);
 const dp=S.dAvg(-9,9),dw=dp-2.5,ps=[-9.4,-5.6,-1.9,1.9,5.6,9.4];
 gallery(S,{e0:-9.8,e1:9.5,dw,dp,top:EV-F0-.51,lv:[SH],wall:LS,deck:'#a99a7d',ceil:'#e2d9c4',edge:'#2a2724',
  roof:'#827a6f',posts:ps,pst:'iron',rails:[{y:SH,h:1.05,tex:'R1'}],lace:[SH-.28,EV-F0-.75]});
 for(let i=0;i<ps.length-1;i++){
  for(let j=0;j<3;j++){
   plane(S.A,F,ps[i]-.18,ps[i+1]+.06,dw+.015,F0+j*(EV-F0-.51)/3,
    F0+(j+1)*(EV-F0-.51)/3,WH,atl.nuecesStone);
  }
 }
 for(let i=0;i<5;i++){const e=(ps[i]+ps[i+1])/2;win(S,F,e,dw,F0+SH+.15,1.55,2.20,{k:'fr',sill:false,tr:'#f3efe4'});
  if(i===1)door(S,'dAXO',e,dw,F0+.05,1.8,2.55);else win(S,F,e,dw,F0+.65,1.47,1.91,{sh:'#4d4840',shw:.34,tr:'#594638'})}
 bxl(G,F,-.15,dp+.16,EV-.77,19.8,1.17,.51,'#766a60');
 for(let e=-9.85;e<9.8;e+=.48)bxl(G,F,e,dp+.43,EV-.67,.018,.98,.018,'#887970');
 bxl(G,F,-.14,dp+.22,EV-.77,20,.097,.48,'#87796a');
 // Rounded room on West 25th and the recessed carport on the west elevation.
 {const x=-383.65,z=-331.07,y=Y(x,z),low=S.b.mid+2.72;
  const roof=[];
  for(let i=0;i<=12;i++){
   const a=PI*i/12;roof.push([x+1.68*Math.cos(a),z-2.20*Math.sin(a)]);
  }
  for(let i=0;i<roof.length-1;i++){
   const [a,c]=[roof[i],roof[i+1]],N=[a[1]-c[1],0,c[0]-a[0]];
   Q(G,[a[0],y-.4,a[1]],[a[0],low,a[1]],[c[0],low,c[1]],[c[0],y-.4,c[1]],N,LS);
   const yc=low+1.19, f=.62;
   facet(G,[[a[0],low,a[1]],[c[0],low,c[1]],[x+(c[0]-x)*f,yc,z+(c[1]-z)*f],
    [x+(a[0]-x)*f,yc,z+(a[1]-z)*f]],'#5d696a');
  }
  fillR(G,[roof.map(([a,b])=>[x+(a-x)*.62,z+(b-z)*.62])],low+1.19,cc('#5d696a'),false);
  const rearBay=mkF([x,z+.13],[0,-1]);
  plane(S.A,rearBay,-1.8,1.8,.02,low-.22,EV,WH,atl.nuecesStone);
  const edge=S.L.filter(p=>p[1]<-39).sort((a,b)=>a[0]-b[0]),l=edge[0][0],r=edge.at(-1)[0],d=(edge[0][1]+edge.at(-1)[1])/2;
  const yg=Math.min(F.Y(l,d),F.Y(r,d)),ceil=F0+SH-.18;
  wl(G,F,r,d,l,d,ceil,EV,LS,0,-1);
  wl(G,F,r,d+2.05,l,d+2.05,yg-.2,ceil,'#53504a',0,-1);
  flat(G,F,l,d+2.05,r,d,ceil,'#a79e90',false);
  for(let i=0;i<5;i++){
   const e=lerp(l+.7,r-.7,i/4);
   bxl(G,F,e,d,yg-.2,.36,ceil-yg+.2,.43,'#a29378');
   if(i<4)bxl(G,F,e+1.55,d-.06,ceil+.41,.98,1.33,.07,'#566367');
  }
 }
 /* wide brick steps with stone cheek walls, the stone pier with the letters */
 {const y0=F0,n=4,dd=1.05;for(let k=0;k<n;k++){const d=dp+(k+.5)*dd,h=y0-(k+1)*((y0-F.Y(0,dp+n*dd+.5))/(n+.4)),yb=F.Y(0,d)-.4;bxl(G,F,.4,d,yb,9.4,Math.max(.12,h-yb),dd,'#bf8566')}
  for(const[e0,e1]of[[-6.7,-5.1],[4.9,6.9]]){bxl(G,F,(e0+e1)/2,dp+2.4,F.Y((e0+e1)/2,dp+2.4)-.4,e1-e0,F0+1.1-F.Y((e0+e1)/2,dp+2.4)+.4,4.6,'#b9a47e')}
  bxl(G,F,5.9,dp+.5,F0+1.1,1.9,.4,1.5,'#cdbf9f');bxl(G,F,5.9,dp+4.75,F0+1.1,1.5,.9,.8,'#cdbf9f');lett(S,'LAXO',5.9,dp+5.17,F0+1.28,1.2,.4,'#7e6e4c');
  for(const[e0,e1,h]of[[-10.6,-6.9,1.6],[7.2,10.3,1.1]]){const e=(e0+e1)/2,y=F.Y(e,dp+3.2)-.3;bxl(G,F,e,dp+3.2,y,e1-e0,h+.3,.6,'#b4a07a')}}
 for(const [l,r] of [[-10.7,-5.3],[-2.4,10.0]]){
  const d=dp+5.3,m=(l+r)/2,y=F.Y(m,d);
  bxl(G,F,m,d,y-.14,r-l,.42,.41,'#c1b399');
  rail(S,S.R1,l,r,d,y+.28,1.34,1.05);
 }
 finish(S)}}catch(e){console.error('axo',e)}

/* =====================================================================================
   4. Delta Gamma, 2419 Rio Grande. White painted brick, central arcade of four piers with arches two storeys tall, dark metal mansard on the south block,
      dark metal fascia on the flat roofs, Italian cypress, stepping-stone walk, kidney pool court behind.
   ===================================================================================== */
try{if(texOK){const S=begin('Delta Gamma',[-481,-315],[-1,0],[-26,26],{trim:'#f7f3ea'}),F=S.F,G=S.G,F0=S.F0,EV=S.b.roof-.85,SH=(EV-F0)/2,WB='#ece8dd',MT='#2d2f33',BK='#17191b';
 shell(S,{eave:EV,wall:WB,base:'#e0dccf',st:2,SH,par:.85,parCol:MT,band:'#f2eee4',cap:MT,noWall:(a,c,m)=>m[1]>-2&&m[0]>-7.4&&m[0]<9.4&&c[0]<a[0],noWin:(a,c,m)=>m[1]>-2.5&&c[0]<a[0]&&m[0]<27,win:{pitch:3.8,w:1.15,h:1.9},sh:BK,roofFill:'#cfcbc2',minEave:EV+.85});
 const dW=S.dAt(-18),dS=S.dAt(18);
 /* north wing and south block fronts: windows with black plantation shutters */
 for(const[e0,e1,dd]of[[-24,-11.5,dW],[12,24,dS]]){const n=Math.round((e1-e0)/3.8);for(let k=0;k<n;k++){const e=e0+(k+.5)*(e1-e0)/n,d=S.dAt(e);for(let s=0;s<2;s++)win(S,F,e,d,F0+s*SH+.8,1.15,s?1.8:2.1,{sh:BK,shw:.55})}}
 /* arcade */
 {const piers=[-6.05,-1.35,3.35,8.05],df=2.8,db=1.2,dB=-.9,yS=F0+4.9,r=1.6;
  Q(G,F.P(-6.8,dB,S.lo(-6,dB,8,dB)),F.P(-6.8,dB,EV),F.P(8.8,dB,EV),F.P(8.8,dB,S.lo(-6,dB,8,dB)),F.V(0,1),WB);
  for(const e of[-6.8,8.8])Q(G,F.P(e,dB,S.lo(e,dB,e,2)),F.P(e,dB,EV),F.P(e,df,EV),F.P(e,df,S.lo(e,dB,e,2)),F.V(e<0?-1:1,0),WB);
  for(const e of piers){bxl(G,F,e,(db+df)/2,F.Y(e,2)-.4,1.5,EV-F.Y(e,2)+.4,df-db,WB);bxl(G,F,e,(db+df)/2,F0+.6,1.7,.2,df-db+.2,'#d9d5c9')}
  for(let i=0;i<3;i++){const ec=(piers[i]+piers[i+1])/2;archFill(G,F,ec,r,yS,EV-.2,df,WB);
   plane(S.A,F,ec-1.2,ec+1.2,dB+.05,F0+.1,F0+3.7,WH,atl.arc);plane(S.A,F,ec-1.1,ec+1.1,dB+.05,F0+SH+.55,F0+SH+3.3,WH,atl.arc);rail(S,S.R1,ec-1.3,ec+1.3,dB+.7,F0+SH+.05,1.0,1.1)}
  bxl(G,F,1,.8,EV-.2,16.2,.55,4.6,'#f3efe5');flat(G,F,-7.2,-1,9.2,3,EV+.35,'#cfcbc2');flat(G,F,-7.2,-1,9.2,3,EV-.22,'#6b4a30',false);
  Q(G,F.P(-7.2,3,EV-.22),F.P(-7.2,3,EV+.35),F.P(9.2,3,EV+.35),F.P(9.2,3,EV-.22),F.V(0,1),'#f3efe5');
  for(const e of[-3.7,5.7]){const p=F.xz(e,4.2);if(okP(p[0],p[1])){cyl(G,p[0],Y(p[0],p[1])-.05,p[1],.5,.4,.85,C('#1f3f93'),10);blob(G,p[0],Y(p[0],p[1])+.8,p[1],.42,'#4b6b3d',.8)}}
  for(let k=0;k<5;k++)for(const e of[-3.7,5.7,1]){const d=5.2+k*1.5;const p=F.xz(e,d);if(!ok(F,e-.4,d)||!ok(F,e+.4,d))continue;const q=(a,b)=>{const pp=F.xz(a,b);return[pp[0],Y(pp[0],pp[1])+.04,pp[1]]};Q(G,q(e-.4,d-.35),q(e+.4,d-.35),q(e+.4,d+.35),q(e-.4,d+.35),UP,'#bfb9ac')}
  lett(S,'LDG',17.6,dS+.05,F0+SH-.2,1.6,.55,'#17191b')}
 /* mansard over the south block, flat dark fascia already on the rest */
 {const d1=dS+.35;mansard(S,12,25.0,-11.4,d1,EV+.85,2.06,1.4,MT,'#3a3c40');
  for(const e of[14.6,19,23.2]){const d=dS-.5,y=EV+1.0;bxl(G,F,e,d,y,1.5,1.3,.8,MT);plane(S.A,F,e-.55,e+.55,d+.41,y+.12,y+1.15,WH,atl.win)}}
 const upper=S.b.tiers[0];
 if(upper)for(const [p] of upper.s){
  fillR(G,[p],upper.y1,cc('#bdb6aa'),false);
  for(let i=0;i<p.length;i++){
   const a=p[i],b=p[(i+1)%p.length],N=[b[1]-a[1],0,a[0]-b[0]];
   Q(G,[a[0],upper.y0,a[1]],[a[0],upper.y1,a[1]],[b[0],upper.y1,b[1]],[b[0],upper.y0,b[1]],N,'#d3cfc2');
  }
  for(const [x,z] of [[-466.7,-330.2],[-450.8,-327.7]]){
   const [e,d]=F.loc(x,z);bxl(G,F,e,d,upper.y1+.04,1.69,.48,1.21,'#878681');
  }
 }
 // The coping follows the observed kidney outline, including the short northwest lobe.
 {const pool=[[-461.1,-307.8],[-459.0,-308.6],[-457.0,-307.6],[-457.1,-305.9],
  [-454.9,-304.0],[-454.1,-301.6],[-455.1,-299.5],[-457.1,-299.1],[-459.0,-300.2],
  [-459.9,-302.0],[-459.8,-303.6],[-461.1,-304.4],[-462.0,-305.8]];
  const cx=-458.5,cz=-304.0,y=Y(cx,cz),scaled=k=>pool.map(([x,z])=>[cx+(x-cx)*k,cz+(z-cz)*k]);
  if(pool.every(p=>okP(...p))){
   fillR(G,[scaled(1.23),pool],y+.10,cc('#ddd1b8'),false);
   fillR(G,[pool],y+.08,cc('#52a6bb'),false);
   for(const [x,z] of [[-462.0,-309.3],[-459.3,-310.0],[-455.6,-306.4],[-453.3,-303.3]]){
    const [e,d]=F.loc(x,z);bxl(G,F,e,d,Y(x,z)+.04,.72,.24,1.75,'#7d9292');
   }
  }
 }
 finish(S)}}catch(e){console.error('dg',e)}

/* =====================================================================================
   5. Kappa Delta, 2315 Nueces. Two-level gallery, projecting pediment and split roofs.
   ===================================================================================== */
try{if(texOK){
 const S=begin('Kappa Delta',[-396,-164],[-1,0],[-17,14.6],{trim:'#f6f2e8'});
 const {F,G,F0,b}=S, [tier]=b.tiers, top=tier.y1, deck=F0+3.42, CR='#e8e0cb', GR='#354e40';
 const upper=tier.s[0][0], back=(a,c,m)=>m[1]<-3.7||Math.abs(m[0])>15;
 shell(S,{eave:b.roof,wall:CR,base:'#ccbc9e',st:1,SH:3.4,noWall:(a,c,m)=>!back(a,c,m),
  win:{pitch:3.2,w:1.05,h:1.87},sh:GR});
 fillR(G,[b.poly],b.roof+.012,cc('#928f86'),false);
 fillR(G,[upper],top+.015,cc('#b6aa93'),false);
 for(let i=0;i<upper.length;i++){
  const a=upper[i],c=upper[(i+1)%upper.length],normal=[c[1]-a[1],a[0]-c[0]],length=Math.hypot(...normal);
  const [ea,da]=F.loc(...a),[ec,dc]=F.loc(...c);
  if((da+dc)/2>-3.7&&Math.abs((ea+ec)/2)<15)continue;
  const N=[normal[0]/length,0,normal[1]/length];
  Q(G,[a[0],b.roof,a[1]],[a[0],top,a[1]],[c[0],top,c[1]],[c[0],b.roof,c[1]],N,CR);
  if(length<4)continue;
  const side=mkF(c,[N[0],N[2]]),num=Math.floor(length/3.3);
  for(let j=0;j<num;j++)win(S,side,(j+.5)*length/num,0,b.roof+.56,1.05,1.62,{sh:GR,shw:.45});
 }
 for(const [x,z] of [[-378.4,-163.0],[-378.4,-157.7],[-379.1,-152.0]]){
  const [e,d]=F.loc(x,z);bxl(G,F,e,d,b.roof+.02,1.39,.16,1.23,'#82847d');
  bxl(G,F,e,d,b.roof+.18,1.18,.06,1.05,'#576564');
 }
 const entry=-5.2, dp=.52,dw=-1.95, dc=2.19, e0=-12.6,e1=14.4, E=top-.38;
 const posts=[-12.2,-9.0,-1.5,1.5,4.5,7.6,10.8,14.1];
 gallery(S,{e0,e1,dw,dp,top:E-F0,lv:[deck-F0],wall:CR,deck:'#b9b09c',ceil:'#eee6d5',
  edge:S.trim,roof:'#a39786',posts,pst:'round',pr:.11,pcol:S.trim,rails:[{y:deck-F0,h:.93,tex:'R1'}]});
 bxl(G,F,(e0+e1)/2,.1,E-.34,e1-e0,.34,1.75,'#f4efe1');
 for(const e of [-11.3,-8.7,-1.4,1.5,4.7,7.8,11.0,13.4]){
  win(S,F,e,dw,F0+.68,1.08,2.07,{k:'fr',sh:GR,shw:.46});
  win(S,F,e,dw,deck+.60,1.08,1.96,{sh:GR,shw:.48});
 }
 const dFront=dw+.08;
 door(S,'dKD',entry,dFront,F0+.02,1.75,2.58);
 lett(S,'N2315',entry,dFront+.06,F0+2.79,.80,.26,'#403b2f');
 for(const e of [entry-3.1,entry+3.1])colm(S,e,dc,F0-.04,E-.48,.48,'#f2ede0',false);
 bxl(G,F,entry,(dw+dc)/2,E-.51,7.01,.59,dc-dw+.32,'#f2ede0');
 for(const offset of [0,1]){
  const y=E+.10+offset*.12;
  bxl(G,F,entry,dc+.09,y,7.17,.10,.46,'#f2ede0');
 }
 const a=F.P(entry-3.59,dc+.29,E+.31),c=F.P(entry+3.59,dc+.29,E+.31),ridge=F.P(entry,dc+.29,E+1.43);
 Q(G,a,ridge,ridge,c,F.V(0,1),'#e2dac8');
 for(const side of [-1,1])facet(G,[F.P(entry+side*3.68,dc+.36,E+.31),F.P(entry,dc+.36,E+1.47),
  F.P(entry,dw,E+1.47),F.P(entry+side*3.68,dw,E+.31)],'#827e76');
 lett(S,'LKD',entry,dc+.35,E-.29,1.43,.43,'#c7a366');
 flat(G,F,e0,dw,e1,dp+.22,F0-.025,'#ab7968');
 flat(G,F,entry-3.40,dp,entry+3.40,dc+.31,F0-.025,'#ab7968');
 const brick=(e,d)=>F.P(e,d,F.Y(e,d)+.052);
 for(let d=dc+.31;d<6.01;d+=.38){
  const n=d+.38,l=entry-1.26,r=entry+1.26;
  Q(G,brick(l,d),brick(r,d),brick(r,n),brick(l,n),UP,'#a67767');
 }
 for(let d=dc+.31;d<dc+.98;d+=.29){
  const h=Math.max(.025,F0-(d-dc)*.24-F.Y(entry,d));
  bxl(G,F,entry,d,F.Y(entry,d),2.52,h,.29,'#a67767');
 }
 for(const [l,r] of [[e0,entry-1.52],[entry+1.52,e1]]){
  bxl(G,F,(l+r)/2,4.65,F.Y((l+r)/2,4.65)-.18,r-l,.59,.44,'#d6cbb6');
  hedge(S,l+.35,r-.35,4.34,.65,.62,'#4f6843');
 }
 finish(S);
}}catch(e){console.error('kd',e)}

/* =====================================================================================
   6. Alpha Epsilon Phi, 2500 Rio Grande. Renovated: one-storey limestone front with orange barrel-tile low hip roof, arched window, recessed entry between
      slim columns, brown brick two-storey block behind.
   ===================================================================================== */
try{if(texOK){const S=begin('Alpha Epsilon Phi',[-508,-385],[1,0],[-15,16.6],{trim:'#e9dfc6'}),F=S.F,G=S.G,F0=S.F0,EL=F0+4.4,EH=F0+7.2,LS='#dccba4',TL='#cf6a3f';
 const upper=p=>p[0]>21.5&&p[1]>-17.0;
 shell(S,{eave:m=>upper(m)?EH:EL,wall:(LS),base:'#c9b78c',st:1,SH:4.4,band:S.trim,cap:S.trim,noWall:(a,c,m)=>m[1]>-3.2&&m[0]>-5.6&&m[0]<5.6&&c[0]<a[0],noWin:(a,c,m)=>m[1]>-3&&c[0]<a[0]&&m[0]<17,win:{pitch:4,w:1.1,h:1.7},wtr:'#e9dfc6'});fillF(S,EL,'#7a756c');
 /* upper block is brick: overdraw its walls above the low roof */
 {const P=S.b.poly,n=P.length;for(let i=0;i<n;i++){const a=P[i],c=P[(i+1)%n],L=Math.hypot(c[0]-a[0],c[1]-a[1]);if(L<.5)continue;const lm=[(S.L[i][0]+S.L[(i+1)%n][0])/2,(S.L[i][1]+S.L[(i+1)%n][1])/2];if(!upper(lm))continue;const nx=(c[1]-a[1])/L,nz=-(c[0]-a[0])/L,q=.05;Q(G,[a[0]+nx*q,EL,a[1]+nz*q],[a[0]+nx*q,EH,a[1]+nz*q],[c[0]+nx*q,EH,c[1]+nz*q],[c[0]+nx*q,EL,c[1]+nz*q],[nx,0,nz],'#b36a4a');if(L>=3.2){const Fe=mkF([c[0],c[1]],[nx,nz]),cnt=Math.floor((L-1.2)/3.6);for(let k=0;k<cnt;k++)win(S,Fe,(k+.5)*L/cnt,0,EL+1.2,1.05,1.7,{sh:'#2f4a3a',shw:.48,tr:'#f0e8d8'})}}
  wl(G,F,21.55,.32,21.55,-16.7,EL,EH,'#b36a4a',-1,0);
  for(const e of[25,30,35])win(S,F,e,.37,EL+1.1,1.05,1.78,{sh:'#403d34',shw:.31,tr:'#e9e1cb'});
 }
 const dp=S.dAt(0)-0;const dw=-2.6;
 /* recessed entry between four slim piers */
 {const lo=S.lo(-6,dw,6,dw);Q(G,F.P(-5.9,dw,lo),F.P(-5.9,dw,EL),F.P(5.9,dw,EL),F.P(5.9,dw,lo),F.V(0,1),LS);for(const e of[-5.9,5.9])Q(G,F.P(e,dw,lo),F.P(e,dw,EL),F.P(e,S.dAt(e<0?-7:7),EL),F.P(e,S.dAt(e<0?-7:7),lo),F.V(e<0?-1:1,0),LS);
  flat(G,F,-5.9,dw,5.9,.4,F0,'#d4c6a2');
  for(const e of[-5.4,-1.8,1.8,5.4]){colm(S,e,-.1,F0,EL-.55,.2,'#e9dfc6',true)}
  door(S,'dAEP',0,dw,F0+.05,2.1,2.9);for(const s of[-1,1])win(S,F,s*1.9,dw,F0+.5,.75,2.4,{k:'fr',sill:false,tr:'#3b2a20'});win(S,F,0,dw,F0+3.05,2.6,.9,{k:'win',sill:false,tr:'#3b2a20'});
  for(const e of[-3.6,3.6])bxl(G,F,e,dw+.2,F0+2.6,.2,.4,.25,'#2a2a2a');
  for(let k=0;k<2;k++)bxl(G,F,0,.7+k*.8,F.Y(0,.7+k*.8)-.35,9.8-k*.6,Math.max(.1,F0-.17*(k+1)-F.Y(0,.7+k*.8)+.35),.8,'#d4c6a2')}
 {const d=S.dAt(-10.5);win(S,F,-10.5,d,F0+.5,1.5,2.9,{k:'arc',sill:false,tr:'#f3ecd8'});win(S,F,-13.6,d,F0+1.1,.95,1.5,{tr:'#3d5a48'});for(const e of[8.8,12.7]){const dd=S.dAt(e);win(S,F,e,dd,F0+1.0,1.2,1.5,{tr:'#3d5a48'})}
  lett(S,'LAEP',-12.1,d+.06,F0+3.15,2.2,.6,'#3a3430');lett(S,'V2500',6.9,S.dAt(6.9)+.06,F0+.8,.4,1.6,'#2b2b2b')}
 hip(S,-15.0,3.4,-6.00,.49,EL,1.32,.28,TL,'#efe6d4');
 hip(S,21.55,40.0,-16.70,.42,EH,2.31,.31,'#c8693e','#e2d8c2');
 walk(S,-2.15,2.15,1.9,8.0,'#b8afa1');
 hedge(S,-15,-5,1.6,.6,.8,'#46743c');hedge(S,5,16,1.6,.6,.8,'#46743c');
 finish(S)}}catch(e){console.error('aephi',e)}

/* =====================================================================================
   7. Alpha Xi Delta, 2508 Rio Grande. Buff brick, white round columns two storeys tall, white balustraded gallery, big black letters on the balustrade,
      wood double doors, black shutters.
   ===================================================================================== */
try{if(texOK){const S=begin('Alpha Xi Delta',[-504,-450],[1,0],[-10.4,10.5],{trim:'#f7f4ec'}),F=S.F,G=S.G,F0=S.F0,SH=3.5,EV=F0+2*SH,BB='#d3b06c',BK='#1c1d1d';
 shell(S,{eave:EV,wall:BB,base:'#c19c58',st:2,SH,band:S.trim,noWall:(a,c,m)=>m[1]>-3.2&&m[0]>-11&&m[0]<11&&c[0]<a[0],noWin:(a,c,m)=>m[1]>-3&&c[0]<a[0]&&m[0]<11,win:{pitch:3.6,w:1.05,h:1.8},sh:BK,roofFill:'#7a8b96',minEave:EV});
 const dp=S.dAvg(-10,10),dw=dp-2.7,ps=[-9.5,-5.7,-1.9,1.9,5.7,9.5];
 gallery(S,{e0:-10.4,e1:10.5,dw,dp,top:2*SH,lv:[SH],wall:BB,deck:'#b9b2a4',ceil:'#f1ece0',edge:S.trim,roof:'#7a8b96',posts:ps,pst:'round',pr:.24,pcol:S.trim,rails:[{y:SH,h:1.0,tex:'R3'}]});
 for(let i=0;i<5;i++){const e=(ps[i]+ps[i+1])/2;if(i===2){door(S,'dAXID',e,dw,F0+.05,1.9,2.8);lett(S,'N2508',e,dw+.05,F0+3.0,.9,.3,'#2b2b2b');win(S,F,e,dw,F0+SH+.3,1.4,2.5,{k:'fr',sill:false})}else{win(S,F,e,dw,F0+.8,1.15,2.1,{sh:BK,shw:.5});win(S,F,e,dw,F0+SH+.8,1.15,2.0,{sh:BK,shw:.5})}}
 lett(S,'LAXID',0,dp+.05,F0+SH+.42,3.6,.9,'#17181a');
 const wingF=mkF([-525.28,-441.14],[-.069,.998]),W={...S,F:wingF,
  lo:(a,d,c,h)=>Math.min(wingF.Y(a,d),wingF.Y(c,h))-.3};
 gallery(W,{e0:0,e1:20.3,dw:-2.63,dp:.42,top:2*SH,lv:[SH],wall:BB,deck:'#b9b2a4',
  ceil:'#f1ece0',edge:S.trim,roof:'#7a8b96',posts:[.43,4.21,8.01,11.81,15.61,19.52],
  pst:'round',pr:.22,pcol:S.trim,rails:[{y:SH,h:1,tex:'R3'}]});
 for(const e of [2.32,6.11,9.91,13.71,17.57])for(const level of [.75,SH+.75])
  win(W,wingF,e,-2.61,F0+level,1.10,1.81,{sh:BK,shw:.39});
 hip(S,-10.4,12,-21,dp,EV,2.9,.8,'#7a8b96','#efeadd');
 streetGate(S,6.28,'#cfb481','N2508');
 courtyardPool(G,-546.5,-445.72,5.62,1.71);
 for(let k=0;k<2;k++)bxl(G,F,0,dp+.5+k*.7,F.Y(0,dp+.5+k*.7)-.35,3.6-k*.4,Math.max(.1,F0-.16*(k+1)-F.Y(0,dp+.5+k*.7)+.35),.7,'#cfc8b8');
 walk(S,-1.1,1.1,dp+1.9,9.5,'#b87a5e');hedge(S,-10,-2.4,dp+1.6,.7,.9,'#46743c');hedge(S,2.4,10,dp+1.6,.7,.9,'#46743c');for(const e of[-2,2])shrub(S,e,dp+1.1,.4,'#3d6b36');
 finish(S)}}catch(e){console.error('axid',e)}

/* =====================================================================================
   8. Alpha Delta Pi, 2620 Rio Grande. South: tan brick two-storey gallery set behind a black iron fence on brick piers, white posts, white balustrade,
      black double doors. North: taller pink-tan brick block with sage-green shutters and a brick wall in front.
   ===================================================================================== */
try{if(texOK){const S=begin('Alpha Delta Pi',[-482.5,-692],[1,0],[-11.2,11.3],{trim:'#f5f2ea'}),F=S.F,G=S.G,F0=S.F0,SH=3.5,EG=F0+2*SH,EB=F0+9.4,BR='#c9a37c',PK='#c8a688',BK='#1d1d1f',SG='#8ca293';
 shell(S,{eave:m=>m[0]>3.4?EB:EG,wall:m=>m[0]>3.4?PK:BR,base:'#b88f68',st:2,SH,band:S.trim,noWall:(a,c,m)=>m[1]>-12&&m[0]>-12&&m[0]<3.4&&c[0]<a[0]&&m[1]>-5,noWin:(a,c,m)=>m[1]>-12&&m[0]<12&&c[0]<a[0]&&m[1]>-12,win:{pitch:3.6,w:1.05,h:1.8},sh:BK,roofFill:'#66686a',minEave:EG});
 const dp=S.dAvg(-10,2),dw=dp-2.4,ps=[-10.9,-7.3,-3.7,-.1,3.4];
 gallery(S,{e0:-11.2,e1:3.5,dw,dp,top:2*SH,lv:[SH],wall:BR,deck:'#b6aea0',ceil:'#efeadd',edge:S.trim,roof:'#66686a',posts:ps,pst:'sq',pr:.15,pcol:S.trim,rails:[{y:SH,h:1.0,tex:'R3'}]});
 for(let i=0;i<4;i++){const e=(ps[i]+ps[i+1])/2;if(i===3){door(S,'dADPI',e,dw,F0+.05,2.0,2.8);for(const s of[-1,1])bxl(G,F,e+s*1.2,dw+.1,F0,.3,3.1,.2,S.trim);bxl(G,F,e,dw+.12,F0+2.85,2.9,.3,.2,S.trim);win(S,F,e,dw,F0+SH+.7,1.2,2.1,{k:'fr',sill:false})}else{win(S,F,e,dw,F0+.85,1.1,2.05,{sh:BK,shw:.5});win(S,F,e,dw,F0+SH+.8,1.1,1.9,{sh:BK,shw:.5})}}
 /* inner step wall of the taller block */
 {const d0=-11,d1=dp;Q(G,F.P(3.4,d0,EG),F.P(3.4,d0,EB),F.P(3.4,d1,EB),F.P(3.4,d1,EG),F.V(-1,0),PK)}
 /* north block front */
 {const d=S.dAt(7.5);for(const e of[5.8,9.2]){win(S,F,e,d,F0+1.4,1.5,1.15,{tr:S.trim});for(let s=1;s<3;s++)win(S,F,e,d,F0+s*3.2+.4,1.05,1.85,{sh:SG,shw:.5,tr:'#f5f2ea'})}bxl(G,F,7.4,d+.15,F0+3.0,8.6,.3,.35,S.trim);bxl(G,F,7.4,d+.15,F0+.5,8.6,.2,.3,S.trim)}
 hip(S,-11.2,3.5,-11.4,dp,EG,1.6,.5,'#66686a','#e9e4d8');hip(S,-12.6,4.2,-45.3,-20,EG,2.2,.5,'#66686a','#e9e4d8');hip(S,3.4,14.8,-43.2,S.dAt(7)+.1,EB,2.6,.5,'#66686a','#e9e4d8');
 /* black iron fence between brick piers across the gallery front, open at the door bay; brick wall in front of the block */
 {const df=dp+1.3,pe=[-10.9,-5.5,-.1];for(const e of pe){bxl(G,F,e,df,F.Y(e,df)-.3,.6,2.25+(F0-F.Y(e,df)),.6,'#c4986f');bxl(G,F,e,df,F0+1.95,.76,.14,.76,'#d9cdb8')}for(let i=0;i<2;i++)rail(S,S.R1,pe[i]+.4,pe[i+1]-.4,df,F0+.05,1.7,1.3);
  const dwl=S.dAt(7)+2.2;bxl(G,F,8.2,dwl,F.Y(8.2,dwl)-.3,6.4,1.6+(F0-F.Y(8.2,dwl)),.55,'#c9a77f');for(const e of[3.8,6.3,9,11.5])bxl(G,F,e,dwl,F.Y(e,dwl)-.3,.6,2.0+(F0-F.Y(e,dwl)),.65,'#c4986f');
  for(const e of[4.5,8,11])shrub(S,e,dwl+1,.6,'#4a7a3c');shrub(S,9.5,dwl+1.2,.7,'#d8627a')}
 finish(S)}}catch(e){console.error('adpi',e)}

/* =====================================================================================
   9. Delta Delta Delta. Cream painted brick, blue-gray slate hip roof with two dormers, slate-clad end bays, gray-green shutters, arched white doorway,
      brick stoop, crepe myrtles and a paver walk to the street.
   ===================================================================================== */
try{if(texOK){const S=begin('Delta Delta Delta',[-285,-633.5],[0,-1],[-18,18.1],{trim:'#f8f5ee'}),F=S.F,G=S.G,F0=S.F0,SH=3.5,EV=F0+2*SH,CR='#f1ebdb',SG='#6f7f78',SL='#6c7b8d';
 shell(S,{eave:EV,wall:CR,base:'#e6dfcd',st:2,SH,band:S.trim,noWin:(a,c,m)=>m[1]>-3&&c[0]<a[0]&&m[0]>-19&&m[0]<19,win:{pitch:3.8,w:1.1,h:1.8},sh:SG,roofFill:'#5f6670',minEave:EV});
 const d0=S.dAt(0);
 for(const e of[-11.5,-7.7,-3.9,3.9,7.7,11.5]){const d=S.dAt(e);for(let s=0;s<2;s++)win(S,F,e,d,F0+s*SH+.8,1.15,s?1.85:2.05,{sh:SG,shw:.52,tr:S.trim})}
 for(const s of[-1,1]){const e0=s<0?-18.1:14.4,e1=s<0?-14.4:18.1,d=S.dAt((e0+e1)/2);plane(G,F,e0,e1,d+.04,F0+.4,EV-.1,SL);win(S,F,(e0+e1)/2,d+.02,F0+.9,1.15,1.9,{sh:null,tr:S.trim});win(S,F,(e0+e1)/2,d+.02,F0+SH+.95,1.15,1.8,{tr:S.trim})}
 /* entrance: white pilasters and arched head, panelled door, medallion, brick stoop */
 {const d=S.dAt(0);door(S,'dTRI',0,d,F0+.1,1.5,2.5);for(const s of[-1,1]){bxl(G,F,s*1.1,d+.14,F0,.34,3.5,.22,S.trim);win(S,F,s*1.65,d,F0+.35,.5,2.0,{k:'fr',sill:false,tr:S.trim})}
  bxl(G,F,0,d+.14,F0+2.65,3.2,.4,.24,S.trim);Q(G,F.P(-1.6,d+.18,F0+3.05),F.P(0,d+.18,F0+3.6),F.P(0,d+.18,F0+3.6),F.P(1.6,d+.18,F0+3.05),F.V(0,1),S.trim);
  plane(S.A,F,-.45,.45,d+.1,F0+SH+.6,F0+SH+1.5,'#f4f1e8',atl.disc);lett(S,'LTRI',0,d+.12,F0+SH+.9,.7,.22,'#6a6a6a');
  for(let k=0;k<2;k++)bxl(G,F,0,d+.8+k*.8,F.Y(0,d+.8+k*.8)-.35,3.2-k*.4,Math.max(.1,F0-.17*(k+1)-F.Y(0,d+.8+k*.8)+.35),.8,'#a7503a')}
 hip(S,-18.1,18.1,-10,S.dAt(0)+.2,EV,3.3,.6,SL,'#ede8db');
 // The orthophoto shows the light flat membrane beyond the street-facing slate roof.
 const rear=[[-267.6,-623.3],[-262.2,-622.9],[-265.1,-583.5],[-277.6,-584.4],
  [-276.6,-599.3],[-280.3,-599.5],[-278.68,-622.15]];
 fillR(G,[rear],EV+.045,cc('#aaa59b'),false);
 for(let i=0;i<rear.length-1;i++){
  const a=rear[i],c=rear[i+1],dx=c[0]-a[0],dz=c[1]-a[1],L=Math.hypot(dx,dz);
  Q(G,[a[0],EV,a[1]],[a[0],EV+.27,a[1]],[c[0],EV+.27,c[1]],[c[0],EV,c[1]],
    [dz/L,0,-dx/L],'#bcb7aa');
 }
 for(const [x,z,w,d] of [[-269,-616,2.07,.93],[-269.2,-606,.94,.85],[-273.3,-593.3,.81,.69],[-270,-588.8,.80,.67]])
  box(G,x,EV+.046,z,w,.31,d,cc('#666965'),.074);
 // The west end returns toward the courtyard under a matching hipped roof.
 hip(S,10.7,18.65,-20.3,-3.9,EV+.04,2.35,.26,SL,'#ede8db');
 for(const j of [-1,1]){
  const e=j*2.05,d=S.dAt(e);
  bxl(G,F,e,d+.14,F0+2.10,.164,.53,.22,'#30393b');
  bxl(G,F,e,d+.268,F0+2.19,.107,.30,.043,'#cab790');
 }
 /* two hip dormers on the front slope */
 for(const e of[-8,8]){const d=S.dAt(e)-2.6,y=EV+1.5;bxl(G,F,e,d,y,1.7,1.45,1.0,CR);win(S,F,e,d+.5,y+.2,1.0,1.05,{sill:false,tr:S.trim});hip(S,e-.85,e+.85,d-.5,d+.5,y+1.45,.8,.25,SL,'#ede8db')}
 walk(S,-1.3,1.3,S.dAt(0)+2.4,13.6,'#cfc8b6');for(let k=0;k<5;k++)walk(S,-1.3,1.3,S.dAt(0)+3.4+k*2.5,S.dAt(0)+3.5+k*2.5,'#b9b2a1',.01);
 for(let i=0;i<11;i++){const e=-16+i*3.3;if(Math.abs(e)<2.2)continue;shrub(S,e,S.dAt(e)+1.4,.55,i%2?'#4f7f43':'#46743c')}
 for(const e of[-2,2])shrub(S,e,S.dAt(0)+1.0,.45,'#3d6b36');
 finish(S)}}catch(e){console.error('tridelt',e)}

/* =====================================================================================
   10. Kappa Alpha Theta, 2401 Pearl, the pink house. Pink painted brick, two-level porch of slim white posts, white balustrade, black shutters, black double
       doors with gold handles, red brick terrace, hanging ferns, American and Texas flags, gray gable roof.
   ===================================================================================== */
try{if(texOK){const S=begin('Kappa Alpha Theta',[-687.5,-247],[-1,0],[-11.5,11.2],{trim:'#f5f2ee'}),F=S.F,G=S.G,F0=S.F0,SH=3.1,EV=F0+2*SH,PK='#e8b7b2',BK='#1f2022';
 const inZ=m=>m[1]>-4.2&&m[0]>-12.2&&m[0]<11.8;
 shell(S,{eave:EV,wall:PK,base:'#d9a7a2',st:2,SH,band:'#f1e2de',noWall:(a,c,m)=>inZ(m),noWin:(a,c,m)=>m[1]>-6&&c[0]<a[0]&&m[0]>-12.5&&m[0]<12,win:{pitch:3.6,w:1.05,h:1.7},sh:BK,roofFill:'#707070',minEave:EV});
 const dp=S.dAvg(-11,11)+.4,dw=-3.9,ps=[-6.3,-2.1,2.1,6.3];
 {const lo=S.lo(-11.5,dw,10.7,dw);Q(G,F.P(-11.6,dw,lo),F.P(-11.6,dw,EV),F.P(10.8,dw,EV),F.P(10.8,dw,lo),F.V(0,1),PK);for(const e of[-11.6,10.8]){const dn=S.dAt(e<0?-11:10.5);Q(G,F.P(e,dw,lo),F.P(e,dw,EV),F.P(e,dn,EV),F.P(e,dn,lo),F.V(e<0?-1:1,0),PK)}
  flat(G,F,-11.6,dw,10.8,S.dAt(0)+.3,EV,'#9a9a98',false)}
 /* porch: deck, posts, balustrade upstairs, hanging ferns, flags */
 {const e0=-7,e1=7;flat(G,F,e0,dw,e1,dp,F0,'#b5543c');wl(G,F,e0,dp,e1,dp,S.lo(0,dp,0,dp),F0,'#a34a35',0,1);for(const e of[e0,e1])wl(G,F,e,dw,e,dp,S.lo(0,dp,0,dp),F0,'#a34a35',e<0?-1:1,0);
  flat(G,F,e0,dw,e1,dp,F0+SH,'#e6e1d6');flat(G,F,e0,dw,e1,dp,F0+SH-.26,'#efe9de',false);plane(G,F,e0,e1,dp,F0+SH-.26,F0+SH,S.trim);
  flat(G,F,e0,dw,e1,dp+.3,EV+.1,'#9a9a98');plane(G,F,e0,e1,dp+.3,EV-.25,EV+.1,S.trim);
  for(const e of ps)colm(S,e,dp-.2,F0,EV-.2,.13,S.trim,true);
  for(let i=0;i<3;i++)rail(S,S.R3,ps[i]+.1,ps[i+1]-.1,dp-.05,F0+SH,1.0,1.1);rail(S,S.R3,-7,-6.5,dp-.05,F0+SH,1.0);rail(S,S.R3,6.5,7,dp-.05,F0+SH,1.0);
  for(const[e,k]of[[-4.2,'win'],[4.2,'win']]){win(S,F,e,dw,F0+.8,1.35,2.0,{k:'fr',sh:BK,shw:.6,tr:S.trim});win(S,F,e,dw,F0+SH+.7,1.2,2.0,{k:'fr',sh:BK,shw:.55,tr:S.trim})}
  door(S,'dTheta',0,dw,F0+.05,1.9,2.6);win(S,F,0,dw,F0+SH+.7,1.4,2.0,{k:'fr',sh:BK,shw:.55,tr:S.trim});lett(S,'LKAT',-1.5,dw+.05,F0+2.7,.8,.24,'#555');
  for(const e of[-1.5,1.5])bxl(G,F,e,dw+.15,F0+2.1,.18,.42,.2,'#1b1b1c');
  for(const e of[-4.2,0,4.2]){const p=F.xz(e,dp-.2);blob(G,p[0],F0+SH-.7,p[1],.42,'#4f8a3c',.55)}
  for(let k=0;k<2;k++)bxl(G,F,0,dp+.6+k*.7,F.Y(0,dp+.6+k*.7)-.35,13.4-k*.6,Math.max(.1,F0-.17*(k+1)-F.Y(0,dp+.6+k*.7)+.35),.7,'#b5543c');
  const flag=(e,us)=>{const d=dp-.05,y=F0+SH+1.2;const col=us?[['#b22234',.55],['#f2f2f2',.55],['#b22234',.55]]:[['#bf0a30',.5],['#f2f2f2',.5],['#002868',.5]];col.forEach(([c,h],i)=>{const y0=y-i*.28-.1;Q(G,F.P(e-.5,d,y0),F.P(e-.5,d,y0+.28),F.P(e+.35,d,y0+.28),F.P(e+.35,d,y0),F.V(0,1),c)});if(us)Q(G,F.P(e-.5,d+.01,y-.3),F.P(e-.5,d+.01,y+.18),F.P(e-.05,d+.01,y+.18),F.P(e-.05,d+.01,y-.3),F.V(0,1),'#1d3a73')};flag(-6.3,true);flag(6.3,false)}
 gable(S,-25.5,11.2,-22.6,-4,EV,2.2,.5,'#707070','#ecd9d5',true);
 streetGate(S,8.94,'#e5c9c5','N2401');
 walk(S,-1.13,1.13,S.dAt(0)+1.27,11.52,'#c4b6a9');
 courtyardPool(G,-659.76,-265.8,2.15,6.13);
 for(const e of[-3.6,3.6])shrub(S,e,S.dAt(0)+3.3,.5,'#4a7a3c');
 finish(S)}}catch(e){console.error('theta',e)}

/* =====================================================================================
   11. Pi Beta Phi, 2300 San Antonio. Three-story main house, north addition and rear wing.
   ===================================================================================== */
try{if(texOK){
 const S=begin('Pi Beta Phi',[-337,-90],[1,0],[-26.5,22.4],{trim:'#eeeae0'});
 const {F,G,F0,b}=S, EV=b.gridge||46.8, SH=(EV-F0)/3, WW='#e5e0d3', BK='#232423';
 const porch=[-20.2,1.72], dw=-1.35, dp=2.53;
 const centerPorch=(a,c,m)=>m[1]>1.2&&m[0]>porch[0]-.8&&m[0]<porch[1]+.8;
 shell(S,{eave:EV,wall:WW,base:'#d1cebf',st:2,SH,band:'#d1cdbf',cap:S.trim,
  noWall:centerPorch,noWin:(a,c,m)=>m[1]>-3.4&&c[0]<a[0],
  win:{pitch:3.46,w:1.02,h:1.57},wtr:S.trim});
 fillR(G,[b.poly],EV-.078,cc('#918f8b'),false);
 for(const [e0,e1,d0,d1,rise,overhang,color] of [
  [-26.7,9.08,-14.0,-1.15,2.70,.15,'#8d8e8e'],
  [-1.67,9.08,-22.3,-9.0,2.41,.13,'#939292'],
 ]){
  hip(S,e0,e1,d0,d1,EV,rise,overhang,color,'#d8d3c7');
  // The height grid is discrete. Use the same hip profile at each cell.
  const half=Math.min(e1-e0,d1-d0)/2+overhang;
  for(let n=1;n<9;n++){
   const inset=half*n/9-overhang;
   raster([[F.xz(e0+inset,d0+inset),F.xz(e1-inset,d0+inset),
    F.xz(e1-inset,d1-inset),F.xz(e0+inset,d1-inset)]],EV+rise*n/9);
  }
 }
 b.top=EV+2.7;
 flat(G,F,-1.5,-28.25,9.37,-22.16,EV+.15,'#777f82');
 fas(S,-1.5,-28.25,9.37,-22.16,EV+.15,.28,'#dad6c9');
 flat(G,F,10.86,-28.16,22.34,-1.52,EV+.10,'#9a9891');
 fas(S,10.83,-28.26,22.39,-1.45,EV+.38,.38,'#e1ddd1');
 for(let e=11.43;e<22;e+=.94)bxl(G,F,e,-14.9,EV+.104,.046,.021,25.1,'#b8b4a7');
 bxl(G,F,16.2,-15.15,EV+.12,4.65,.91,5.05,'#737a77');
 for(const e of [-19.5,4.10])bxl(G,F,e,-7.25,EV+1.85,.94,1.4,1.24,'#a9a59b');

 const [left,right]=porch;
 const lo=S.lo(left,dw,right,dw);
 plane(G,F,left,right,dw,lo,EV,WW);
 for(const [e,side] of [[left,-1],[right,1]])wl(G,F,e,dw,e,dp,lo,EV,WW,side,0);
 flat(G,F,left,dw,right,dp,F0,'#ae7159');
 flat(G,F,left,dw,right,dp,EV-.53,'#e0dbce',false);
 bxl(G,F,(left+right)/2,dp-.2,EV-.59,right-left+.34,.68,.60,'#e5e0d4');
 bxl(G,F,(left+right)/2,dp,EV+.015,right-left+.58,.12,.51,'#efebe0');
 const columns=Array.from({length:6},(_,i)=>left+.30+i*(right-left-.60)/5);
 for(const e of columns)colm(S,e,dp-.33,F0,EV-.58,.46,'#eeeade',true);
 for(let y=F0+.17;y<EV-.25;y+=.16)plane(G,F,left,right,dw+.013,y,y+.009,'#c7c2b6');
 const doorAt=-8.9;
 for(const e of [-18.2,-14.5,-3.9,-.4]){
  win(S,F,e,dw,F0+.37,1.12,1.80,{k:'fr'});
  win(S,F,e,dw,F0+SH+.40,1.14,1.69);
 }
 for(const e of [-18.2,-14.5,-10.9,-7.3,-3.9,-.4]){
  win(S,F,e,dw,F0+SH*2+.52,1.24,.76);
 }
 door(S,'dPPHI',doorAt,dw,F0+.03,1.65,2.27);
 for(const e of [doorAt-1.02,doorAt+1.02])win(S,F,e,dw,F0+.23,.36,1.77,{k:'fr',sill:false});
 bxl(G,F,doorAt,dw+.06,F0+2.13,2.59,.34,.19,'#eae4d8');
 lett(S,'LPPHI',doorAt,dw+.18,F0+2.20,.84,.19,'#242624');
 win(S,F,doorAt,dw,F0+SH+.43,1.61,1.74,{k:'fr'});
 bxl(G,F,doorAt,dw+.29,F0+SH+.22,2.37,.14,.76,'#494845');
 rail(S,S.R1,doorAt-1.12,doorAt+1.12,dw+.70,F0+SH+.35,.82);
 for(const e of [doorAt-1.12,doorAt+1.12])railD(S,S.R1,e,dw,dw+.70,F0+SH+.35,.82);
 for(const [e,d,isNorth] of [[-23.1,-1.12,false],[4.52,-1.46,false],[7.96,-1.46,false],
  [12.27,-1.46,true],[15.38,-1.46,true],[18.48,-1.46,true],[21.51,-1.46,true]]){
  win(S,F,e,d,F0+.35,1.25,1.73,{k:'arc'});
  win(S,F,e,d,F0+SH+.55,1.28,1.55);
  if(!isNorth)win(S,F,e,d,F0+2*SH+.48,1.30,.79);
 }
 // Steps and steel escape along the rear wing’s south wall.
 const endY=EV-1.17, startD=-27.23, run=8.65, e=-2.35;
 const base=F.Y(e,startD);
 for(let i=0;i<17;i++)bxl(G,F,e-.64,startD+(i+.5)*run/17,base+.14+i*(endY-base)/17,1.42,.14,run/17,'#424a48');
 for(const offset of [-1.37,.14]){
  for(let i=0;i<=4;i++)bxl(G,F,e+offset,startD+i*run/4,base+i*(endY-base)/4,.059,.95,.058,'#434947');
  const a=F.P(e+offset,startD,base+.94),c=F.P(e+offset,startD+run,endY+.94);
  Q(G,a,[a[0],a[1]+.058,a[2]],[c[0],c[1]+.058,c[2]],c,F.V(-1,0),'#3b433f');
 }
 bxl(G,F,e-.62,startD+run+.76,endY,1.45,.14,1.6,'#424a48');

 // Two brick walks through the white pier-and-iron street fence.
 const df=5.91;
 for(const [from,to] of [[-25.4,-13.35],[-10.7,-5.65],[-3.03,21.44]]){
  const n=Math.ceil((to-from)/4.05);
  for(let j=0;j<n;j++){
   const a=from+(to-from)*j/n,c=from+(to-from)*(j+1)/n,m=(a+c)/2;
   if(!ok(F,a,df)||!ok(F,c,df))continue;
   const y=Math.min(F.Y(a,df),F.Y(c,df))-.08;
   bxl(G,F,m,df,y,c-a,.46,.35,'#d9d3c5');
   rail(S,S.R1,a+.12,c-.12,df,y+.46,.90);
   for(const t of j===n-1?[a,c]:[a])bxl(G,F,t,df,F.Y(t,df)-.08,.38,1.53,.46,'#e4ded0');
  }
  hedge(S,from+.15,to-.15,4.70,.57,.61,'#3e5936');
 }
 for(const e of [-12.03,-4.33]){
  walk(S,e-1.17,e+1.17,dp-.13,7.2,'#a96e5c');
  for(let j=0;j<3;j++)bxl(G,F,e,dp+.2+j*.33,F0-.08-j*.14,2.32,.15,.34,'#a96e5c');
 }
 finish(S);
}}catch(e){console.error('piphi',e)}
console.log('sororities: built '+SRH.filter(n=>{const h=HOUSES.find(h=>h.n===n);return h&&h.b&&h.b.sr}).length+'/'+SRH.length+', ~'+Math.round(SRTRI)+' tris');
}
