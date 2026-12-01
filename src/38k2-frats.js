/* ---------- 38k2: fraternity houses rebuilt from photographs (see data-prep/frats.md for every source, confidence and UNSEEN part).
   Each house: a local frame (R = to the viewer's right when looking at the front from the street, S = outward from the front wall) built from the mapped
   footprint, a wall skin at +0.12 m over 11-houses' generic box, roof forms, porches/columns/steps, fences, plants, plain lettering.
   Houses are in their own try/catch. Houses with no usable photo (UNSEEN) get a restrained neutral shell only. ---------- */
{try{
const hy=Math.hypot,cl=(v,a,b)=>Math.max(a,Math.min(b,v)),hx=s=>C(s);
const VM=new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide});
let brickMaterial;
function brickWalls(G){
 if(!brickMaterial)brickMaterial=new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide,map:rep(canvas(128,128,(g,w,h)=>{
  g.fillStyle='#fff';g.fillRect(0,0,w,h);
  g.fillStyle='#bdb2a5';
  for(let y=0;y<h;y+=16){
   g.fillRect(0,y,w,2);
   for(let x=y%32?16:0;x<w;x+=32)g.fillRect(x,y,2,16);
  }
 }))});
 addG(G,brickMaterial);
}
const picketT=(col)=>rep(canvas(128,96,(g,w,h)=>{g.clearRect(0,0,w,h);g.fillStyle=col;g.fillRect(0,0,w,7);g.fillRect(0,86,w,6);for(let x=4;x<w;x+=13)g.fillRect(x,0,4,h)}));
const IRM=new T.MeshLambertMaterial({map:picketT('#1c1b1a'),side:T.DoubleSide,alphaTest:.45}),WRM=new T.MeshLambertMaterial({map:picketT('#f1eee6'),side:T.DoubleSide,alphaTest:.45});
/* quad whose winding follows the given normal */
const Q4=(g,a,b,c,d,n,col,uv=[0,1,0,1])=>{if(typeof col==='string')col=hx(col);const u=[b[0]-a[0],b[1]-a[1],b[2]-a[2]],v=[c[0]-a[0],c[1]-a[1],c[2]-a[2]],k=(u[1]*v[2]-u[2]*v[1])*n[0]+(u[2]*v[0]-u[0]*v[2])*n[1]+(u[0]*v[1]-u[1]*v[0])*n[2];k>=0?g.quad(a,b,c,d,n,col,...uv):g.quad(d,c,b,a,n,col,uv[1],uv[0],uv[2],uv[3])};
/* quad with its own normal (up: true keeps it upward, false downward) */
const aq=(g,a,b,c,d,col,up)=>{const u=[b[0]-a[0],b[1]-a[1],b[2]-a[2]],v=[c[0]-a[0],c[1]-a[1],c[2]-a[2]];let n=[u[1]*v[2]-u[2]*v[1],u[2]*v[0]-u[0]*v[2],u[0]*v[1]-u[1]*v[0]];const l=hy(n[0],n[1],n[2])||1;n=[n[0]/l,n[1]/l,n[2]/l];if(up===true&&n[1]<0||up===false&&n[1]>0)n=[-n[0],-n[1],-n[2]];Q4(g,a,b,c,d,n,col)};
const ok=(x,z)=>free(x,z)&&!onRoadAt(x,z,.3);
const rg=(i)=>{const x=Math.sin(i*91.7+3.3)*1e4;return x-Math.floor(x)};
/* cylinder with outward normals that match its winding (the shared cyl() helper's side normals do not) */
function cyl2(G,x,y,z,r0,r1,h,col,n=10){if(typeof col==='string')col=hx(col);const p=(a,r,q)=>[x+Math.cos(a)*r,q,z+Math.sin(a)*r];for(let i=0;i<n;i++){const a=i/n*TAU,b=(i+1)/n*TAU,m=(a+b)/2;Q4(G,p(a,r0,y),p(a,r1,y+h),p(b,r1,y+h),p(b,r0,y),[Math.cos(m),(r0-r1)/Math.max(h,.01)*.5,Math.sin(m)],col);if(r1>.05)aq(G,[x,y+h,z],p(a,r1,y+h),p(b,r1,y+h),p(b,r1,y+h),col,true)}}
/* ---- local frame ---- */
function mk(b,ax,az,hx_,hz_){
 const P=b.poly;let be=null,bl=-1;
 P.forEach((a,i)=>{const c=P[(i+1)%P.length],L=hy(c[0]-a[0],c[1]-a[1]);if(L<3)return;let nx=(c[1]-a[1])/L,nz=-(c[0]-a[0])/L;if(insideP(P,(a[0]+c[0])/2+nx*.6,(a[1]+c[1])/2+nz*.6)){nx=-nx;nz=-nz}
  if(nx*hx_+nz*hz_<.8)return;const d=hsd(ax,az,a,c);if(d>4)return;if(L>bl){bl=L;be=[nx,nz]}});
 if(!be)throw new Error('no front edge');
 const sx=be[0],sz=be[1],rx=sz,rz=-sx,X={b,ax,az,r:[rx,rz],s:[sx,sz],G:new Geo(),Ir:new Geo(),Wr:new Geo(),ex:[],F0:b.mid+.25};
 X.at=(R,S)=>[ax+rx*R+sx*S,az+rz*R+sz*S];X.loc=(x,z)=>[(x-ax)*rx+(z-az)*rz,(x-ax)*sx+(z-az)*sz];
 X.g=(R,S)=>{const q=X.at(R,S);return Y(q[0],q[1])};X.p=(R,S,y)=>{const q=X.at(R,S);return[q[0],y,q[1]]};
 X.n=(dr,ds)=>[rx*dr+sx*ds,0,rz*dr+sz*ds];X.rot=Math.atan2(rz,rx);X.ok=(R,S)=>{const q=X.at(R,S);return ok(q[0],q[1])};
 X.gmin=(R0,R1,S0,S1)=>{let m=1e9;for(const[r,s]of[[R0,S0],[R1,S0],[R1,S1],[R0,S1],[(R0+R1)/2,(S0+S1)/2]])m=Math.min(m,X.g(r,s));return m};
 /* vertical quad between two local points; n = local normal [dR,dS] */
 X.vq=(g,R0,S0,R1,S1,y0,y1,n,col,uv)=>Q4(g,X.p(R0,S0,y0),X.p(R0,S0,y1),X.p(R1,S1,y1),X.p(R1,S1,y0),X.n(n[0],n[1]),hx(col),uv);
 X.hq=(g,R0,S0,R1,S1,y,col,dn)=>Q4(g,X.p(R0,S0,y),X.p(R1,S0,y),X.p(R1,S1,y),X.p(R0,S1,y),dn?[0,-1,0]:UP,hx(col));
 X.bx=(R,S,y,w,h,d,col,rr=0)=>{if(h<0){y+=h;h=-h}if(h<.01)return;const q=X.at(R,S);box(X.G,q[0],y,q[1],Math.abs(w),h,Math.abs(d),hx(col),X.rot+rr)};
 X.cy=(R,S,y,r0,r1,h,col,n=10)=>{const q=X.at(R,S);cyl2(X.G,q[0],y,q[1],r0,r1,h,hx(col),n)};
 /* box from the ground (lowest corner) up to ytop */
 X.plat=(R0,R1,S0,S1,ytop,col)=>{const y0=X.gmin(R0,R1,S0,S1)-.3;X.bx((R0+R1)/2,(S0+S1)/2,y0,R1-R0,ytop-y0,S1-S0,col)};
 X.col=(R,S,y0,h,r,col)=>{X.bx(R,S,y0,r*3,.28,r*3,col);X.cy(R,S,y0+.28,r,r*.88,h-.7,col,12);X.bx(R,S,y0+h-.42,r*3,.14,r*3,col);X.bx(R,S,y0+h-.28,r*2.5,.28,r*2.5,col)};
 /* text plane at local (R,S,y), facing local normal (nR,nS) */
 X.txt=(txt,R,S,y,w,h,fg,font,nR=0,nS=1,bg=null,basic=false)=>{const tx=canvas(Math.max(64,Math.round(w*128)),Math.max(32,Math.round(h*128)),(g,cw,ch)=>{if(bg){g.fillStyle=bg;g.fillRect(0,0,cw,ch)}g.fillStyle=fg;g.textAlign='center';g.textBaseline='middle';g.font=font.replace('#',ch*.78+'');g.fillText(txt,cw/2,ch/2+ch*.04,cw-8)});
  const m=new T.Mesh(new T.PlaneGeometry(w,h),new(basic?T.MeshBasicMaterial:T.MeshLambertMaterial)({map:tx,transparent:!bg,alphaTest:bg?0:.35}));const q=X.p(R,S,y),n=X.n(nR,nS);m.position.set(q[0],q[1],q[2]);m.rotation.y=Math.atan2(n[0],n[2]);scene.add(m);X.ex.push(m)};
 /* a window/door opening on a wall at world point (cx,cz) with along-wall dir (ux,uz) and outward normal (nx,nz) */
 X.wq=(cx,cz,ux,uz,nx,nz,y0,w,h,o={})=>{const G=X.G,N=[nx,0,nz],pt=(t,off,y)=>[cx+ux*t+nx*off,y,cz+uz*t+nz*off],f=(t0,t1,ya,yb,off,col)=>Q4(G,pt(t0,off,ya),pt(t0,off,yb),pt(t1,off,yb),pt(t1,off,ya),N,hx(col));
  const o0=o.off||0;if(o.tr!==false)f(-w/2-.09,w/2+.09,y0-.09,y0+h+.09,o0+.04,o.tr||'#f1ede2');f(-w/2,w/2,y0,y0+h,o0+.08,o.gl||'#38454f');
  const mc=o.mc||'#f1ede2',mw=o.mw||.045;if(o.mv!==0)for(let k=1;k<(o.mv||2);k++){const t=-w/2+w*k/(o.mv||2);f(t-mw/2,t+mw/2,y0,y0+h,o0+.12,mc)}
  const nh=o.mh===undefined?2:o.mh;for(let k=1;k<=nh;k++){const y=y0+h*k/(nh+1);f(-w/2,w/2,y-mw/2,y+mw/2,o0+.12,mc)}
  if(o.sh){const sw=w*.44;for(const sg of[-1,1]){const c0=sg*(w/2+.09+sw/2);f(c0-sw/2,c0+sw/2,y0-.04,y0+h+.04,o0+.05,o.sh);for(let k=1;k<9;k++){const y=y0-.04+(h+.08)*k/9;f(c0-sw/2,c0+sw/2,y-.012,y+.012,o0+.07,'#0e0f10')}}}
  if(o.sill){f(-w/2-.16,w/2+.16,y0-.16,y0-.06,o0+.1,o.sill)}};
 X.fwin=(R,S,y0,w,h,o)=>{const q=X.at(R,S);X.wq(q[0],q[1],rx,rz,sx,sz,y0,w,h,o)};
 X.lp=P.map(q=>X.loc(q[0],q[1]));
 return X}
/* ---- skin: walls on every footprint edge ---- */
function skin(X,o){
 const P=o.outline||X.b.poly,F0=X.F0,G=X.G,W=o.win;
 P.forEach((a,i)=>{const c=P[(i+1)%P.length],L=hy(c[0]-a[0],c[1]-a[1]);if(L<.9)return;
  const ux=(c[0]-a[0])/L,uz=(c[1]-a[1])/L;let nx=uz,nz=-ux;const mx=(a[0]+c[0])/2,mz=(a[1]+c[1])/2;if(insideP(P,mx+nx*.6,mz+nz*.6)){nx=-nx;nz=-nz}
  const lm=X.loc(mx,mz),info={i,L,R:lm[0],S:lm[1],nR:nx*X.r[0]+nz*X.r[1],nS:nx*X.s[0]+nz*X.s[1]};
  const e=Object.assign({c:o.c,top:o.top,win:true,base:o.base,bh:o.bh,sid:o.sid,seam:o.seam,brick:o.brick},o.edge?o.edge(info):{}),N=[nx,0,nz],at=(t,off,y)=>[a[0]+ux*t+nx*off,y,a[1]+uz*t+nz*off];
  let lo=1e9;for(let k=0;k<=8;k++){const q=at(L*k/8,.3,0);lo=Math.min(lo,Y(q[0],q[2]))}lo-=.35;const top=e.top;
  const walls=e.brick?(X.B||(X.B=new Geo())):G;
  const texture=e.brick?[0,(L+.24)/.92,0,(top-lo)/.62]:undefined;
  Q4(walls,at(-.12,.12,lo),at(-.12,.12,top),at(L+.12,.12,top),at(L+.12,.12,lo),N,hx(e.c),texture);
  if(e.base){const hb=F0+e.bh;Q4(G,at(-.12,.14,lo),at(-.12,.14,hb),at(L+.12,.14,hb),at(L+.12,.14,lo),N,hx(e.base));Q4(G,at(-.14,.16,hb),at(-.14,.16,hb+.12),at(L+.14,.16,hb+.12),at(L+.14,.16,hb),N,hx(o.bandc||'#e9e5da'))}
  if(e.sid){const g2=e.sid.gap||.22;for(let y=F0+(e.bh||0)+g2;y<top-.1;y+=g2)Q4(G,at(0,.14,y),at(0,.14,y+.035),at(L,.14,y+.035),at(L,.14,y),N,hx(e.sid.col))}
  if(e.seam){const g2=e.seam.gap||.5;for(let t=g2/2;t<L;t+=g2)Q4(G,at(t,.14,lo),at(t,.14,top),at(t+.045,.14,top),at(t+.045,.14,lo),N,hx(e.seam.col))}
  if(o.band)for(const yb of o.band)if(yb<top-.2)Q4(G,at(-.14,.15,yb),at(-.14,.15,yb+.2),at(L+.14,.15,yb+.2),at(L+.14,.15,yb),N,hx(o.bandc||'#e9e5da'));
  if(!W||!e.win||L<3.2)return;
  const ww=e.w||W.w,m=W.m||1.3,nb=Math.max(1,Math.round((L-2*m)/W.bay)),ys=e.ys||W.ys;
  for(let k=0;k<nb;k++){const t=m+(k+.5)*(L-2*m)/nb,cx=a[0]+ux*t,cz=a[1]+uz*t,lq=X.loc(cx,cz);
   if(o.nw&&o.nw.some(r=>lq[0]>=r[0]&&lq[0]<=r[1]&&lq[1]>=r[2]&&lq[1]<=r[3]))continue;
   ys.forEach((y0,f)=>{if(Y(cx+nx*.3,cz+nz*.3)>y0-.3||y0+W.h>top-.3)return;if(W.skip&&W.skip(f,k,info))return;
    X.wq(cx,cz,ux,uz,nx,nz,y0,ww,W.h,{off:.08,tr:W.tr,gl:W.gl,mv:W.mv,mh:W.mh,sh:W.sh,sill:W.sill,mc:W.mc})})}})}
/* ---- roofs ---- */
function surveyedHip(G,corners,ridge,height,rise,roof,fascia){
 const at=([x,z],y)=>[x,y,z];
 const [a,b,c,d]=corners.map(p=>at(p,height));
 const [p,q]=ridge.map(v=>at(v,height+rise));
 aq(G,a,b,q,p,roof,true);aq(G,c,d,p,q,roof,true);
 aq(G,d,a,p,p,roof,true);aq(G,b,c,q,q,roof,true);
 fillR(G,[corners],height-.22,hx(fascia),true);
 const orientation=Math.sign(areaOf(corners));
 for(let i=0;i<4;i++){
  const start=corners[i],end=corners[(i+1)%4],dx=end[0]-start[0],dz=end[1]-start[1],span=hy(dx,dz);
  const normal=[orientation*dz/span,0,-orientation*dx/span];
  Q4(G,at(start,height-.22),at(start,height),at(end,height),at(end,height-.22),normal,fascia);
 }
}
function hip(X,R0,R1,S0,S1,ye,rise,ov,col,o={}){
 const G=X.G,a=R0-ov,b=R1+ov,c=S0-ov,d=S1+ov,m=Math.max(.2,Math.min(R1-R0,S1-S0)/2-(o.flat||0)),t0=R0+m,t1=R1-m,u0=S0+m,u1=S1-m,yt=ye+rise,y0=ye-ov*rise/m,k2=o.col2||col,P=X.p;
 aq(G,P(a,d,y0),P(b,d,y0),P(t1,u1,yt),P(t0,u1,yt),col,true);aq(G,P(b,c,y0),P(a,c,y0),P(t0,u0,yt),P(t1,u0,yt),col,true);
 aq(G,P(a,c,y0),P(a,d,y0),P(t0,u1,yt),P(t0,u0,yt),k2,true);aq(G,P(b,d,y0),P(b,c,y0),P(t1,u0,yt),P(t1,u1,yt),k2,true);
 if(t1>t0+.02&&u1>u0+.02)Q4(G,P(t0,u0,yt),P(t1,u0,yt),P(t1,u1,yt),P(t0,u1,yt),UP,hx(col));
 const fh=o.fh||.26;if(ov>.05){X.vq(G,a,d,b,d,y0-fh,y0,[0,1],o.fas||'#2b2a2a');X.vq(G,b,c,a,c,y0-fh,y0,[0,-1],o.fas||'#2b2a2a');X.vq(G,a,c,a,d,y0-fh,y0,[-1,0],o.fas||'#2b2a2a');X.vq(G,b,d,b,c,y0-fh,y0,[1,0],o.fas||'#2b2a2a')}
 if(ov>.15)Q4(G,P(a,c,y0-fh),P(b,c,y0-fh),P(b,d,y0-fh),P(a,d,y0-fh),[0,-1,0],hx(o.sof||'#6a5a48'))}
/* gable roof, ridge along local axis 'R' or 'S' */
function gab(X,R0,R1,S0,S1,ye,rise,ov,col,o={}){
 const ax=o.axis||(R1-R0>=S1-S0?'R':'S'),G=X.G,U=ax==='R'?[R0,R1,S0,S1]:[S0,S1,R0,R1],pt=(u,v,y)=>ax==='R'?X.p(u,v,y):X.p(v,u,y),vm=(U[2]+U[3])/2,half=(U[3]-U[2])/2,y0=ye-ov*rise/half,yt=ye+rise,uo=o.uov===undefined?ov:o.uov;
 aq(G,pt(U[0]-uo,U[3]+ov,y0),pt(U[1]+uo,U[3]+ov,y0),pt(U[1]+uo,vm,yt),pt(U[0]-uo,vm,yt),col,true);aq(G,pt(U[1]+uo,U[2]-ov,y0),pt(U[0]-uo,U[2]-ov,y0),pt(U[0]-uo,vm,yt),pt(U[1]+uo,vm,yt),o.col2||col,true);
 for(const u of[U[0],U[1]]){const n=ax==='R'?[u<vm?-1:(u===U[0]?-1:1),0]:[0,u===U[0]?-1:1];G.tri(pt(u,U[2],ye),pt(u,U[3],ye),pt(u,vm,yt),ax==='R'?X.n(u===U[0]?-1:1,0):X.n(0,u===U[0]?-1:1),hx(o.wc||'#eeeae0'))}
 const fas=o.fas||'#2b2a2a';if(ov>.1){Q4(G,pt(U[0]-uo,U[3]+ov,y0-.24),pt(U[0]-uo,U[3]+ov,y0),pt(U[1]+uo,U[3]+ov,y0),pt(U[1]+uo,U[3]+ov,y0-.24),ax==='R'?X.n(0,1):X.n(1,0),hx(fas));Q4(G,pt(U[0]-uo,U[2]-ov,y0-.24),pt(U[0]-uo,U[2]-ov,y0),pt(U[1]+uo,U[2]-ov,y0),pt(U[1]+uo,U[2]-ov,y0-.24),ax==='R'?X.n(0,-1):X.n(-1,0),hx(fas))}}
/* flat slab with optional parapet */
function slab(X,R0,R1,S0,S1,y,th,col,ov=0){const a=R0-ov,b=R1+ov,c=S0-ov,d=S1+ov,G=X.G;Q4(G,X.p(a,c,y+th),X.p(b,c,y+th),X.p(b,d,y+th),X.p(a,d,y+th),UP,hx(col));Q4(G,X.p(a,c,y),X.p(b,c,y),X.p(b,d,y),X.p(a,d,y),[0,-1,0],hx('#5a5750'));
 X.vq(G,a,d,b,d,y,y+th,[0,1],col);X.vq(G,b,c,a,c,y,y+th,[0,-1],col);X.vq(G,a,c,a,d,y,y+th,[-1,0],col);X.vq(G,b,d,b,c,y,y+th,[1,0],col)}
/* greedy rectangles covering the footprint (for plain roofs): rows of 1.5 m cells merged when the same span repeats */
function rects(X,excl=[]){const L=X.lp;let r0=1e9,r1=-1e9,s0=1e9,s1=-1e9;for(const q of L){r0=Math.min(r0,q[0]);r1=Math.max(r1,q[0]);s0=Math.min(s0,q[1]);s1=Math.max(s1,q[1])}
 const st=1.5,P=X.b.poly,inC=(r,s)=>{for(const[a,b]of[[0,0],[st,0],[st,st],[0,st],[st/2,st/2]]){const q=X.at(r+a,s+b);if(!insideP(P,q[0],q[1]))return false;if(excl.some(e=>r+a>=e[0]&&r+a<=e[1]&&s+b>=e[2]&&s+b<=e[3]))return false}return true};
 const rows=[];for(let s=s0;s<s1;s+=st){const run=[];let a=null;for(let r=r0;r<=r1+st;r+=st){const inn=r<r1&&inC(r,s);if(inn&&a===null)a=r;if(!inn&&a!==null){run.push([a,r]);a=null}}rows.push({s,run})}
 const out=[];let open=[];for(const row of rows){const nxt=[];for(const sp of row.run){const m=open.find(o=>Math.abs(o.r0-sp[0])<.01&&Math.abs(o.r1-sp[1])<.01);if(m){m.s1=row.s+st;nxt.push(m)}else{const o={r0:sp[0],r1:sp[1],s0:row.s,s1:row.s+st};out.push(o);nxt.push(o)}}open=nxt}
 return out.filter(o=>o.r1-o.r0>2.9&&o.s1-o.s0>2.9)}
/* low hips over the footprint cells, no overhang of their own; ring() then lays a flat inner strip and the eave over every wall */
function fill(X,ye,rise,col,o={}){for(const q of rects(X,o.ex||[]))hip(X,q.r0,q.r1,q.s0,q.s1,ye,Math.min(rise,Math.min(q.r1-q.r0,q.s1-q.s0)/2*.55),0,col,{flat:o.flat===undefined?1:o.flat})}
function ring(X,ye,ov,col,fas,sof,o={}){const P=o.outline||X.b.poly,G=X.G,d=ov*.3;P.forEach((a,i)=>{const c=P[(i+1)%P.length],L=hy(c[0]-a[0],c[1]-a[1]);if(L<.9)return;const ux=(c[0]-a[0])/L,uz=(c[1]-a[1])/L;let nx=uz,nz=-ux;if(insideP(P,(a[0]+c[0])/2+nx*.6,(a[1]+c[1])/2+nz*.6)){nx=-nx;nz=-nz}
 const pt=(t,off,y)=>[a[0]+ux*t+nx*off,y,a[1]+uz*t+nz*off],N=[nx,0,nz];if(o.skip&&o.skip(X.loc((a[0]+c[0])/2,(a[1]+c[1])/2)))return;
 aq(G,pt(-ov,-1.7,ye),pt(L+ov,-1.7,ye),pt(L+ov,.12,ye),pt(-ov,.12,ye),col,true);aq(G,pt(-ov,.12,ye),pt(L+ov,.12,ye),pt(L+ov,.12+ov,ye-d),pt(-ov,.12+ov,ye-d),col,true);
 Q4(G,pt(-ov,.12+ov,ye-d-.24),pt(-ov,.12+ov,ye-d),pt(L+ov,.12+ov,ye-d),pt(L+ov,.12+ov,ye-d-.24),N,hx(fas));Q4(G,pt(-ov,.12,ye-d-.24),pt(L+ov,.12,ye-d-.24),pt(L+ov,.12+ov,ye-d-.24),pt(-ov,.12+ov,ye-d-.24),[0,-1,0],hx(sof))})}
/* flat pad on the ground, gridded so it follows the slope */
function pad(X,R0,R1,S0,S1,col,dy=.06,step=2){for(let R=R0;R<R1-.001;R+=step){const Rb=Math.min(R+step,R1);for(let S=S0;S<S1-.001;S+=step){const Sb=Math.min(S+step,S1),y=(r,s)=>X.g(r,s)+dy;Q4(X.G,X.p(R,S,y(R,S)),X.p(Rb,S,y(Rb,S)),X.p(Rb,Sb,y(Rb,Sb)),X.p(R,Sb,y(R,Sb)),UP,col)}}}
/* ---- small things ---- */
const tree=()=>{};/* trees are pushed into `trees` by 13e-greek-trees.js */
function hedge(X,R0,S0,R1,S1,h,w,col){const L=hy(R1-R0,S1-S0),n=Math.max(1,Math.round(L/1.5)),dx=X.r[0]*(R1-R0)+X.s[0]*(S1-S0),dz=X.r[1]*(R1-R0)+X.s[1]*(S1-S0);for(let i=0;i<n;i++){const t=(i+.5)/n,R=R0+(R1-R0)*t,S=S0+(S1-S0)*t,q=X.at(R,S);if(!ok(q[0],q[1]))continue;const y=Y(q[0],q[1]);box(X.G,q[0],y-.1,q[1],L/n+.05,h*(.9+.15*rg(i+R0*3)),w,hx(col),Math.atan2(dz,dx))}}
function fence(X,R0,S0,R1,S1,h,o={}){const L=hy(R1-R0,S1-S0),n=Math.max(1,Math.round(L/2.4)),nn=[(S1-S0)/L,-(R1-R0)/L];
 for(let i=0;i<n;i++){const a=[R0+(R1-R0)*i/n,S0+(S1-S0)*i/n],b=[R0+(R1-R0)*(i+1)/n,S0+(S1-S0)*(i+1)/n];if(o.gap&&Math.abs((a[0]+b[0])/2-o.gap[0])<o.gap[1]&&Math.abs((a[1]+b[1])/2-o.gap[2])<o.gap[1])continue;if(!X.ok((a[0]+b[0])/2,(a[1]+b[1])/2))continue;
  const ya=X.g(...a),yb=X.g(...b),g=o.white?X.Wr:X.Ir,Ln=hy(b[0]-a[0],b[1]-a[1]);Q4(g,X.p(a[0],a[1],ya),X.p(a[0],a[1],ya+h),X.p(b[0],b[1],yb+h),X.p(b[0],b[1],yb),X.n(nn[0],nn[1]),WH,[0,Ln/(o.per||1.5),0,1]);
  if(o.screen)Q4(X.G,X.p(a[0],a[1],ya),X.p(a[0],a[1],ya+o.screen),X.p(b[0],b[1],yb+o.screen),X.p(b[0],b[1],yb),X.n(nn[0],nn[1]),hx('#121314'));
  const p=X.at(...a);box(X.G,p[0],Y(p[0],p[1])-.1,p[1],.09,h+.2,.09,hx(o.post||'#1d1d1f'),X.rot)}}
function pier(X,R,S,w,h,col,cap,lant){const y=X.g(R,S)-.2;X.bx(R,S,y,w,h+.2,w,col);X.bx(R,S,y+h+.2,w+.14,.1,w+.14,cap);if(lant){X.bx(R,S,y+h+.3,.3,.34,.3,'#f4dfa8');X.bx(R,S,y+h+.64,.4,.07,.4,'#3a3a3a')}}
function steps(X,R0,R1,S0,y0,n,run,rise,col,sgn=1){const yb=y0-n*rise-.25;for(let i=0;i<n;i++){const S=S0+sgn*(i+.5)*run;X.bx((R0+R1)/2,S,yb,R1-R0,y0-(i+1)*rise-yb,run,col)}}
const done=(X)=>{addG(X.G,VM);if(X.B)brickWalls(X.B);addG(X.Ir,IRM,false);addG(X.Wr,WRM,false)};
const run=(name,anc,fn)=>{const h=HOUSES.find(q=>q.n===name);if(!h||!h.b||!h.b.poly)return;const b=h.b;if(b.g38k2)return;b.g38k2=1;try{const X=mk(b,anc[0],anc[1],anc[2],anc[3]);fn(X,b);done(X);nDone.push(name)}catch(e){console.error('38k2 '+name,e)}};
const nDone=[];
/* ================= Sigma Alpha Mu, 2501 Leon: front on W 25th (S), curtain wall + stucco panel, tile-roofed vestibule on Leon (W) ================= */
run('Sigma Alpha Mu',[-928.5,-396.9,0,1],(X,b)=>{
 const F0=X.F0,e1=F0+6.6,G=X.G;
 skin(X,{c:'#b8ab92',top:e1,fl:2,edge:i=>{if(i.S>-.5&&i.nS>.8&&i.R>0)return{c:'#e6e3dc',win:false};if(i.R<-.5)return{top:F0+3.3,win:false,c:'#a99c84'};if(i.R>16.9)return{top:e1-.7,c:'#b6a98f'};return{}},
  win:{w:1.05,h:1.5,bay:3.4,m:1.4,ys:[F0+.95,F0+4.15],tr:'#e9e3d3',gl:'#47545d',mv:2,mh:1},nw:[[-3,17,-1,1],[17,32,-8.5,-7]]});
 /* curtain wall left of the panel: dark glass grid */
 X.vq(G,.5,.2,8.1,.2,F0+.2,e1-.6,[0,1],'#1f2428');for(let k=0;k<=8;k++)X.vq(G,.5+k*.95,.24,.5+k*.95+.07,.24,F0+.2,e1-.6,[0,1],'#0c0d0e');for(let k=0;k<=5;k++)X.vq(G,.5,.24,8.1,.24,F0+.2+k*(e1-.8-F0)/5,F0+.27+k*(e1-.8-F0)/5,[0,1],'#0c0d0e');
 X.vq(G,.4,.18,8.3,.18,e1-.6,e1,[0,1],'#c9b99a');X.vq(G,8.3,.1,16.8,.1,e1-.5,e1,[0,1],'#d8d3c6');
 // The aerial shows the west hip running north-south and an east wing over the yard.
 surveyedHip(G,[[-926.85,-422.05],[-929.0,-396.9],[-909.7,-395.95],[-908.1,-420.55]],
  [[-918.1,-412.2],[-918.8,-406.7]],e1+.03,1.22,'#41403d','#232323');
 surveyedHip(G,[[-912.5,-421.1],[-889.65,-419.05],[-890.95,-402.1],[-913.9,-404.0]],
  [[-909.9,-412],[-897.7,-410.2]],e1-.43,1.02,'#474440','#262524');
 for(const [x,z] of [[-908,-409.8],[-901.9,-408.6],[-897.7,-407.7]]){
  box(G,x,e1+.37,z,.36,.34,.33,hx('#89827a'),.085);
 }
 hip(X,-2.6,.2,-9.3,-4.5,F0+3.3,1.2,.55,'#b5583a',{fas:'#4a3a30',flat:.1,col2:'#a84f33'});
 /* wing: dark glazing on the ground floor, rail above */
 X.vq(G,19,-7.6,28.5,-7.6,F0+.25,F0+2.7,[0,1],'#20262a');for(let k=0;k<=6;k++)X.vq(G,19+k*1.58,-7.56,19.07+k*1.58,-7.56,F0+.25,F0+2.7,[0,1],'#0c0d0e');
 /* Greek letters on the panel, plain black capitals */
 X.txt('ΣΑΜ',12.6,.16,F0+4.85,2.6,.8,'#171717','500 #px "Times New Roman",Georgia,serif');
 /* vestibule on Leon: dark glazed door under the tile hip */
 X.vq(G,-2.62,-8.6,-2.62,-5.2,F0+.1,F0+2.5,[-1,0],'#2b2724');X.vq(G,-2.66,-6.0,-2.66,-6.0+.04,F0+.1,F0+2.5,[-1,0],'#0c0d0e');
 X.bx(-4.1,-6.9,X.g(-4.1,-6.9)-.2,2.8,F0-X.g(-4.1,-6.9)+.35,3.2,'#cbc3b2');
 /* black iron picket fence under black screening, cream piers with caps; lantern piers at the Leon gate */
 const FR=8.4,RW=-7.5;
 fence(X,RW,FR,34,FR,1.95,{screen:1.6});fence(X,RW,FR,RW,-12,1.95,{screen:1.6,gap:[RW,1.9,-6.9]});
 for(let R=RW;R<=34.1;R+=3.6)pier(X,R,FR,.5,2.15,'#cdbfa2','#ddd1b8');
 for(const s of[-9,-4.8])pier(X,RW,s,.55,2.3,'#cdbfa2','#ddd1b8',true);
 /* flagpole with a plain stripes-and-canton flag, near the east end of the frontage */
 {const R=29.2,S=6.6,y=X.g(R,S)-.1;X.cy(R,S,y,.07,.05,7.6,'#d9d9d6',8);X.bx(R,S,y+7.55,.18,.18,.18,'#c9a74a');const fl=canvas(120,70,(g,w,h)=>{for(let i=0;i<13;i++){g.fillStyle=i&1?'#f3f1ea':'#b3262f';g.fillRect(0,i*h/13,w,h/13+1)}g.fillStyle='#232f5c';g.fillRect(0,0,w*.42,h*.54)});
  const m=new T.Mesh(new T.PlaneGeometry(1.5,.85),new T.MeshLambertMaterial({map:fl,side:T.DoubleSide})),q=X.p(R+.78,S,y+6.8);m.position.set(q[0],q[1],q[2]);m.rotation.y=Math.atan2(X.r[0],X.r[1])+Math.PI/2;scene.add(m);X.ex.push(m)}
 /* planting seen over the fence: leafy shrubs, crepe myrtles; big oaks */
 for(const[R,S,r]of[[-4,4.2,1.7],[-2,5,1.3],[3,5,1.2],[22,5.2,1.1]])tree(X,R,S,r,3.2,['#3f7a3a','#4a8640','#c24a5a']);
 tree(X,37,2,5.2,11);tree(X,-10.5,-6,4.5,10);
 /* the pitch: blue-gray surface, white lines, one hoop (OSM pitch + NAIP pale-blue rectangle in the front yard behind the screened fence) */
 {const Z=(R0,S0,R1,S1,c,dy=0)=>pad(X,R0,R1,S0,S1,c,.15+dy*1.6,1);Z(18.2,-2.2,34.2,7.3,'#7f93a8');for(const[R0,S0,R1,S1]of[[18.2,-2.2,34.2,-2.1],[18.2,7.2,34.2,7.3],[18.2,-2.2,18.3,7.3],[34.1,-2.2,34.2,7.3]])Z(R0,S0,R1,S1,'#eef0f0',.02);
  const g0=X.g(35.3,2.5);X.cy(35.3,2.5,g0-.2,.1,.09,3.5,'#7a7f82',8);X.bx(34.6,2.5,g0+3.0,1.2,.1,.1,'#7a7f82');X.bx(34.0,2.5,g0+2.65,.05,1.07,1.83,'#f4f2ec');X.bx(33.7,2.5,g0+2.7,.35,.03,.35,'#d9541e')}
 /* surface lot on the north side */
 {const cars=['#1f2023','#c9c9c6','#5a6168','#7a1f22','#e0ded8','#2b3a55'];for(let k=0;k<7;k++){const R=2+k*3.15,S=-31.5;if(!X.ok(R,S)||!X.ok(R,S-2))continue;const y=X.g(R,S)+.04;X.bx(R+1.5,S,y,.08,.02,4.6,'#e8e6df');if(k%2===0)X.bx(R,S,y+.05,1.8,1.12,4.3,cars[k%6])}}
});
/* ================= Kappa Alpha Order, 2515 Leon: front W, 2 storeys gray painted brick, four white columns, brick terrace ================= */
run('Kappa Alpha Order',[-912.7,-494.8,-1,0],(X,b)=>{
 const F0=X.F0,e1=F0+7.3,G=X.G,gy='#8d8a87',WT='#f3f1ea',BR=[1.5,5.5,9.5,13.5,17.3];
 skin(X,{c:gy,top:e1,fl:2,band:[F0+3.4],bandc:'#7e7b78',edge:i=>i.nS>.8&&i.S>-.5&&i.R>-1&&i.R<19?{win:false}:{},
  win:{w:1.0,h:1.7,bay:3.6,m:1.5,ys:[F0+.9,F0+4.4],tr:WT,gl:'#3e4a52',mv:2,mh:2,sh:'#1e2022',mc:'#f3f1ea'},nw:[[-1,19,-1,1]]});
 /* five bays: windows, french doors, entry door with surround and the gold letters */
 BR.forEach((R,k)=>{X.fwin(R,0,F0+4.4,1.0,1.75,{tr:WT,gl:'#3e4a52',mv:2,mh:2,sh:'#1e2022',mc:WT,off:.08});
  if(k===0||k===4)X.fwin(R,0,F0+.9,.95,1.9,{tr:WT,gl:'#3e4a52',mv:2,mh:2,mc:WT,off:.08});else if(k===2){X.vq(G,R-1.1,.2,R+1.1,.2,F0,F0+3.9,[0,1],WT);X.vq(G,R-.62,.26,R+.62,.26,F0,F0+2.45,[0,1],'#f6f4ee');X.vq(G,R-.04,.3,R+.04,.3,F0,F0+2.45,[0,1],'#bdb9ae');X.vq(G,R-.8,.28,R+.8,.28,F0+2.5,F0+2.65,[0,1],'#e0ddd3')}
  else{X.fwin(R,0,F0,1.9,2.55,{tr:WT,gl:'#f4f1e8',mv:2,mh:0,mc:WT,off:.08});for(const dR of[-.45,.45])X.fwin(R+dR,.12,F0+.35,.62,1.4,{tr:false,gl:'#3e4a52',mv:2,mh:2,mc:WT,off:.1})}});
 X.txt('ΚΑ',9.5,.34,F0+3.2,1.1,.45,'#c9a24a','700 #px "Times New Roman",Georgia,serif');
 /* portico: terrace, limestone steps, flat white roof on four full-height columns, hanging lanterns */
 X.plat(-.6,19,0,4.4,F0,'#d8d2c4');X.bx(9.2,2.2,F0-.02,19.6,.04,4.4,'#d8d2c4');
 X.bx(9.2,2.1,F0+7.3,20.6,.5,5.4,WT);X.bx(9.2,4.8,F0+7.15,20.6,.15,.3,'#e9e6dc');
 for(const R of[2.2,7.0,11.9,16.6])X.col(R,3.7,F0,7.3,.33,WT);
 steps(X,-.5,18.7,4.4,F0,5,.62,.17,'#bdb6a4');X.plat(-.5,18.7,7.5,11.5,F0-.9,'#a4524a');
 for(const R of[4.6,14.3]){X.cy(R,3.7,F0+5.8,.02,.02,1.5,'#222',4);X.bx(R,3.7,F0+5.2,.34,.6,.34,'#d6a24a');X.bx(R,3.7,F0+5.8,.4,.1,.4,'#1b1b1b')}
 /* roofs: low gray hips behind the cornice */
 hip(X,0,18.3,-21.1,0,e1,2.5,.6,'#6d7074',{fas:'#e9e6dc',flat:2.5,sof:'#d8d2c4'});hip(X,18.3,39.3,-23.3,-9.2,e1-.5,2.3,.5,'#6d7074',{fas:'#e9e6dc',flat:1,sof:'#d8d2c4'});hip(X,-11,0,-21.1,-3.2,e1-.5,2.3,.5,'#6d7074',{fas:'#e9e6dc',flat:1,sof:'#d8d2c4'});
 {const ex=[[0,18.3,-21.1,0],[18.3,39.3,-23.3,-9.2],[-11,0,-21.1,-3.2]],inx=q=>ex.some(e=>q[0]>=e[0]-.9&&q[0]<=e[1]+.9&&q[1]>=e[2]-.9&&q[1]<=e[3]+.9);fill(X,e1-.5,2,'#6d7074',{ex});ring(X,e1-.5,.5,'#6d7074','#e9e6dc','#d8d2c4',{skip:inx})}
 /* street edge: white retaining wall with the number, red brick stairs, buff brick gate piers, black iron fence; two big oaks */
 const WS=20.6,WE=22.2;
 for(const[R0,R1]of[[-6,6.9],[11.6,26]]){const q0=X.g((R0+R1)/2,WE);X.plat(R0,R1,WS,WE,q0+1.2,'#ece9e1')}
 steps(X,7.1,11.4,WE,X.g(9.2,WE)+1.2,5,.36,.24,'#a4524a');
 fence(X,-6,WS-.4,6.9,WS-.4,1.7,{post:'#1d1d1f'});fence(X,11.6,WS-.4,26,WS-.4,1.7);for(const R of[7.0,11.5])pier(X,R,WS-.4,.7,2.3,'#cdbd9a','#ddd1b8');
 X.txt('2515',3.3,WE+.1,X.g(3.3,WE)+.55,.9,.3,'#b08a3a','700 #px Georgia,serif');
 hedge(X,-1,15,17,15,.9,.8,'#35602f');tree(X,-4,14,6,12);tree(X,24,13,6.2,12);
});
/* ================= Phi Gamma Delta (Fiji), 300 W 27th: white clapboard mansion, eight giant columns, pediment with a star ================= */
run('Phi Gamma Delta',[-130.3,-676.4,0,1],(X,b)=>{
 const F0=X.F0,e1=F0+7.4,G=X.G,WT='#f6f5f0',GR='#2a3a30',fS=R=>R<4.8?0:R<7?.6:R<13.9?1.8:R<18.3?.8:0;
 skin(X,{c:'#f1f0ea',top:e1,fl:2,base:'#8e857a',bh:.7,sid:{col:'#dcdbd3',gap:.2},edge:i=>i.nS>.8&&i.S>-.5&&i.R>-.5&&i.R<22?{win:false}:{},
  win:{w:1.1,h:1.95,bay:3.3,m:1.5,ys:[F0+.9,F0+4.5],tr:WT,gl:'#2f3b43',mv:2,mh:2,sh:GR,mc:WT},nw:[[-1,22,-1,2.5]]});
 /* front windows (both floors), arched fanlight door in the middle */
 for(const R of[2.2,5.2,16.0,19.0])X.fwin(R,fS(R),F0+.9,1.1,2.0,{tr:WT,gl:'#2f3b43',mv:2,mh:2,sh:GR,mc:WT,off:.08});
 for(const R of[2.2,5.2,8.0,13.2,16.0,19.0])X.fwin(R,fS(R),F0+4.5,1.1,1.95,{tr:WT,gl:'#2f3b43',mv:2,mh:2,sh:GR,mc:WT,off:.08});
 X.fwin(10.6,1.8,F0+4.5,1.1,1.95,{tr:WT,gl:'#2f3b43',mv:2,mh:2,sh:GR,mc:WT,off:.08});
 X.vq(G,9.6,1.95,11.6,1.95,F0,F0+2.5,[0,1],WT);X.vq(G,9.8,2.0,10.4,2.0,F0,F0+2.35,[0,1],'#2d2a28');X.vq(G,10.8,2.0,11.4,2.0,F0,F0+2.35,[0,1],'#2d2a28');X.vq(G,9.7,2.02,11.5,2.02,F0+2.4,F0+3.0,[0,1],'#bfae88');
 for(let k=0;k<5;k++)X.vq(G,9.7+k*.36,2.03,9.71+k*.36,2.03,F0+2.4,F0+3.0,[0,1],'#f6f5f0');
 /* the porch: stone-faced deck, eight columns, entablature, pediment with a gray star roundel */
 X.plat(-.8,22,0,3.9,F0,'#8e857a');X.bx(10.6,1.95,F0-.02,22.8,.06,3.9,'#a89f90');
 X.bx(10.6,2.0,F0+7.4,23.4,.6,6.3,'#f6f5f0');X.bx(10.6,4.9,F0+7.15,23.4,.25,.3,'#ece9df');
 const CR=[];for(let k=0;k<8;k++){CR.push(1.0+k*2.74);X.col(1.0+k*2.74,3.4,F0,7.4,.36,WT)}
 for(let k=0;k<7;k++){if(k===3)continue;fence(X,CR[k]+.4,3.4,CR[k+1]-.4,3.4,.95,{white:true,per:.5})}
 {const a=X.p(5.9,4.0,F0+8.0),b=X.p(15.3,4.0,F0+8.0),c=X.p(10.6,4.0,F0+10.4);G.tri(a,b,c,X.n(0,1),hx(WT));for(const[R0,R1,sg]of[[5.7,10.6,1],[15.5,10.6,-1]]){const pa=X.p(R0,4.2,F0+8.0),pb=X.p(R1,4.2,F0+10.45),pc=X.p(R1,3.8,F0+10.45),pd=X.p(R0,3.8,F0+8.0);aq(G,pa,pb,pc,pd,'#e9e6dc',true)}
  X.txt('★',10.6,4.06,F0+9.0,1.0,1.0,'#8a8d92','700 #px Arial',0,1)}
 steps(X,9.0,12.3,3.9,F0,3,.5,.37,'#a89f90');
 /* roof: dark red-brown hips, two dormers on the front slope */
 hip(X,0,21.2,-15,0,e1,3.6,.55,'#7a5445',{fas:'#efede6',flat:3,sof:'#d9d5c8'});hip(X,-4.5,26,-22.3,-14.9,e1-1.2,2.6,.5,'#7a5445',{fas:'#efede6',flat:2,sof:'#d9d5c8'});hip(X,4.5,11,-26.8,-22.3,e1-1.2,2.2,.4,'#7a5445',{fas:'#efede6',flat:.2,sof:'#d9d5c8'});
 {const ex=[[0,21.2,-15,0],[-4.5,26,-22.3,-14.9],[4.5,11,-26.8,-22.3]],inx=q=>ex.some(e=>q[0]>=e[0]-.9&&q[0]<=e[1]+.9&&q[1]>=e[2]-.9&&q[1]<=e[3]+.9);fill(X,e1-1.2,2,'#7a5445',{ex});ring(X,e1-1.2,.45,'#7a5445','#efede6','#d9d5c8',{skip:inx})}
 for(const R of[4.2,17.0]){const y=e1+.4;X.bx(R,-2.6,y,1.7,1.5,2.0,WT);gab(X,R-.85,R+.85,-3.6,-1.6,y+1.5,.8,.2,'#7a5445',{axis:'S',wc:WT,fas:'#efede6'});X.fwin(R,-1.58,y+.2,.8,1.0,{tr:WT,gl:'#2f3b43',mv:2,mh:1,mc:WT,off:.02})}
 /* iron fence with limestone piers on W 27th, central walk, hedge in front of the porch, oaks */
 const FS=19.2;fence(X,-8,FS,30,FS,1.6,{gap:[10.6,1.4,FS]});fence(X,-8,FS,-8,-4,1.6);fence(X,30,FS,30,-4,1.6);
 for(const R of[9.2,12.0])pier(X,R,FS,.62,2.0,'#a79d8c','#b9afa0');pier(X,-8,FS,.5,1.8,'#a79d8c','#b9afa0');pier(X,30,FS,.5,1.8,'#a79d8c','#b9afa0');
 for(const[S0,S1]of[[4.2,9],[9,14],[14,19.2]]){const a=X.g(10.6,S0)+.03,b2=X.g(10.6,S1)+.03;Q4(G,X.p(9.6,S0,a),X.p(11.6,S0,a),X.p(11.6,S1,b2),X.p(9.6,S1,b2),UP,hx('#cfc9bd'))}
 hedge(X,-.5,5.2,9,5.2,.95,.8,'#35602f');hedge(X,12.2,5.2,22,5.2,.95,.8,'#35602f');
 for(const[R,S,h]of[[-9,12,13],[29,10,12],[12,-24,11]])tree(X,R,S,6.5,h);
 for(const R of[3.7,7.5,14,17.8]){X.bx(R,2.4,F0+.01,1.6,.45,.5,'#5a4a3a');}
});
/* ================= Kappa Sigma (Tau), 1002 W 26th: stucco over a block base, steel stair to the entrance deck, limestone KS TAU panel ================= */
run('Kappa Sigma',[-877.7,-559.0,0,1],(X,b)=>{
 const F0=X.F0,hb=3.6,fh=3.4,e1=F0+hb+fh*3,G=X.G,LS='#cdb995',DK='#262a2e';
 const ys=[F0+hb+.95,F0+hb+fh+.95,F0+hb+2*fh+.95];
 skin(X,{c:'#e6dfcd',top:e1,fl:3,base:'#8d8e8a',bh:hb,bandc:LS,band:[F0+hb+fh-.1,F0+hb+2*fh-.1],edge:i=>i.nS>.8&&i.S>-.5&&i.R>-1&&i.R<23?{win:false}:{},
  win:{w:1.1,h:1.75,bay:3.7,m:1.6,ys,tr:LS,gl:'#2d3a44',mv:2,mh:1,mc:DK,sill:LS},nw:[[-1,23,-1,3]]});
 /* front: floor 3 and 4 windows in the photographed bays, french doors on the deck, ground openings */
 for(const R of[6.9,9.9,13.2,20.6])for(const y of[ys[1],ys[2]])X.fwin(R,0,y,1.15,1.75,{tr:LS,gl:'#2d3a44',mv:2,mh:1,mc:DK,sill:LS,off:.08});X.fwin(16.7,.95,ys[1],1.15,1.75,{tr:LS,gl:'#2d3a44',mv:2,mh:1,mc:DK,sill:LS,off:.08});X.fwin(16.7,.95,ys[2],1.15,1.75,{tr:LS,gl:'#2d3a44',mv:2,mh:1,mc:DK,sill:LS,off:.08});
 for(const R of[6.6,9.8,13.2])X.fwin(R,0,F0+hb+.05,1.35,2.4,{tr:DK,gl:'#2f3e48',mv:2,mh:1,mc:DK,off:.08});
 for(const[R,w]of[[4.9,1.8],[7.75,1.7],[12.8,2.4],[17.5,2.5],[21.5,1.4]]){X.vq(G,R-w/2,.2,R+w/2,.2,F0+.25,F0+2.9,[0,1],'#14171a');X.vq(G,R-w/2-.1,.22,R-w/2,.22,F0+.25,F0+3.05,[0,1],'#6f716d');X.vq(G,R+w/2,.22,R+w/2+.1,.22,F0+.25,F0+3.05,[0,1],'#6f716d')}
 /* entry bump in limestone, recessed glass door, carved panel */
 X.bx(17.05,.5,F0+hb,4.5,3.45,1.0,LS);X.vq(G,16.35,1.03,17.55,1.03,F0+hb,F0+hb+2.4,[0,1],'#1b2328');X.vq(G,16.35,1.05,16.4,1.05,F0+hb,F0+hb+2.4,[0,1],'#0c0d0e');X.vq(G,16.95,1.05,17.0,1.05,F0+hb,F0+hb+2.4,[0,1],'#0c0d0e');
 X.vq(G,15.35,1.06,18.5,1.06,F0+hb+2.55,F0+hb+3.3,[0,1],'#c1ab82');X.txt('ΚΣ',16.9,1.09,F0+hb+3.05,1.4,.5,'#6e5f45','700 #px "Times New Roman",Georgia,serif');X.txt('TAU',16.9,1.09,F0+hb+2.7,.7,.2,'#6e5f45','600 #px "Times New Roman",serif');
 for(const R of[15.7,18.2])X.bx(R,1.2,F0+hb+1.9,.2,.5,.2,'#262626');
 /* deck, steel rail, the diagonal steel stair */
 X.plat(.5,22.2,0,2.1,F0+hb,'#a9a69e');for(const[R0,S0,R1,S1]of[[.5,2.1,22.2,2.1],[.5,0,.5,2.1],[22.2,0,22.2,2.1]])fence(X,R0,S0,R1,S1,1.05,{per:1.1});
 {const y0=X.g(8.6,3.4)+.05,y1=F0+hb+.05,R0=8.6,R1=14.4,S=3.3;const A=X.p(R0,S-.55,y0),B=X.p(R1,S-.55,y1),Cc=X.p(R1,S+.55,y1),D=X.p(R0,S+.55,y0);aq(G,A,B,Cc,D,'#8f959a',true);
  const n=14;for(let i=0;i<n;i++){const t=i/n,R=R0+(R1-R0)*t,y=y0+(y1-y0)*t;X.bx(R+.2,S,y-.02,.4,.04,1.1,'#767b80')}
  for(const sg of[-1,1])Q4(X.Ir,X.p(R0,S+sg*.55,y0),X.p(R0,S+sg*.55,y0+1.0),X.p(R1,S+sg*.55,y1+1.0),X.p(R1,S+sg*.55,y1),X.n(0,sg),WH,[0,6,0,1])}
 // A single continuous hip with the equipment well on the north roof slope.
 surveyedHip(G,[[-888.3,-578.6],[-845.2,-575.2],[-846.8,-555.6],[-889.8,-559.1]],
  [[-879,-568.7],[-857.2,-567.2]],e1,3.8,'#393d40','#292b2b');
 const equipmentY=e1+3.36,angle=.077;
 box(G,-867.1,equipmentY,-570.03,9.15,.22,3.95,hx('#4b4d4c'),angle);
 for(let i=0;i<5;i++)box(G,-870.35+i*1.59,equipmentY+.22,-570.32+i*.123,1.18,.56,1.32,hx('#b5b4aa'),angle);
 const rearDoor=X.loc(-865.3,-580.3);
 slab(X,rearDoor[0]-3.35,rearDoor[0]+3.35,rearDoor[1]-3.6,rearDoor[1]+3.2,e1-.22,.22,'#424648');
 tree(X,-6,5,5,10);hedge(X,23,3,32,3,.6,.7,'#3c6a33');
});
/* ================= Phi Kappa Psi, 2501 Nueces: cream limestone/stucco with a green base, tall dark-green windows, clay tile hip ================= */
run('Phi Kappa Psi',[-328.5,-392.7,-1,0],(X,b)=>{
 const F0=X.F0,e1=F0+8.8,G=X.G,LS='#efe6d0';
 skin(X,{c:'#e8dcbf',top:e1,fl:1,base:'#6c9c5f',bh:1.3,bandc:'#dcd0b0',band:[e1-.7],edge:i=>i.nS>.8&&i.S>-.5?{win:false}:i.nS<-.8?{win:false,base:'#e8dcbf'}:{},
  win:{w:1.25,h:5.0,bay:3.4,m:1.7,ys:[F0+1.6],tr:LS,gl:'#26332f',mv:2,mh:3,mc:'#2f5a45',sill:LS},nw:[[-1,42,-1,1]]});
 const bays=[];for(let R=1.9;R<39.5;R+=3.4)if(Math.abs(R-13.1)>1.8)bays.push(R);
 for(const R of bays)X.fwin(R,0,F0+1.6,1.25,5.0,{tr:LS,gl:'#26332f',mv:2,mh:3,mc:'#2f5a45',sill:LS,off:.08});
 /* The east wall opens to the central courtyard through tall dark metal glazing. */
 for(const R of [4.4,10.2,16.1,22.0,28.0,34.0]){
  const q=X.at(R,-19);
  X.wq(q[0],q[1],X.r[0],X.r[1],-X.s[0],-X.s[1],F0+.19,3.25,5.68,
   {tr:'#cfbaa3',gl:'#4c605f',mv:3,mh:3,mc:'#46443b',sill:'#c0b098',off:.15});
 }
 X.bx(20.0,-19.21,e1-.25,40.0,.23,1.04,'#a3734f');
 for(let i=0;i<6;i++)X.bx(12+i*3.1,-8.84,e1+2.12,1.95,.49,1.54,'#aaa295');
 /* entrance portal in limestone */
 X.bx(13.1,.3,F0,2.9,3.6,.6,LS);X.vq(G,12.1,.62,14.1,.62,F0,F0+2.5,[0,1],'#2a2623');X.vq(G,13.05,.64,13.15,.64,F0,F0+2.5,[0,1],'#0c0d0e');X.vq(G,12.2,.64,14.0,.64,F0+2.55,F0+3.2,[0,1],'#2f5a45');X.bx(13.1,1.4,F0-.04,3.6,.1,1.6,'#d8d2c4');
 /* clay tile hip with deep timber eaves, limestone cornice band, chimney */
 X.vq(G,-.3,.15,41.4,.15,e1-.5,e1+.15,[0,1],LS);
 hip(X,0,41.1,-19,0,e1,2.3,.9,'#b86a45',{fas:'#6f4b30',sof:'#7a5a3a',flat:3,col2:'#b0613e'});
 X.bx(30,-8,e1+.6,.9,3.1,.9,'#d8cdb5');X.bx(30,-8,e1+3.6,1.1,.15,1.1,'#bfb49a');
 /* Nueces sidewalk: small street trees, benches */
 for(let k=0;k<5;k++)tree(X,4+k*8.5,3.9,1.5,4.2,['#4f7f3f','#5a8a47','#487638']);
 for(const R of[17,27]){X.bx(R,3.3,X.g(R,3.3),1.7,.07,.5,'#5a4632');X.bx(R,3.1,X.g(R,3.1)+.4,1.7,.4,.06,'#5a4632')}
});
/* ================= Delta Tau Delta, 2801 San Jacinto: low dark standing-seam metal pavilion, timber and glass entry, taller limestone block behind ================= */
run('Delta Tau Delta',[497.3,-440.9,-.49,.87],(X,b)=>{
 const F0=X.F0,e1=F0+4.4,e2=F0+7.4,G=X.G,WD='#a6784a';
 skin(X,{c:'#2c2e31',top:e1,fl:1,seam:{col:'#222427',gap:.55},edge:i=>i.S<-17?{c:'#e3ded2',top:e2,seam:null,win:false,base:'#d4c8a8',bh:.6}:{win:false}});
 /* glazed entry bay with timber mullions, stone pillar carrying the letters */
 X.vq(G,1,.18,8.4,.18,F0+.1,e1-.5,[0,1],'#2f3b41');for(let k=0;k<=6;k++)X.vq(G,1+k*1.2,.22,1.07+k*1.2,.22,F0+.1,e1-.5,[0,1],WD);X.vq(G,1,.22,8.4,.22,F0+2.2,F0+2.28,[0,1],WD);
 X.bx(-.7,.3,F0-.1,1.2,3.4,.6,'#8c8b86');X.txt('ΔΤΔ',-.7,.62,F0+2.5,.95,.3,'#e8e6df','700 #px "Times New Roman",Georgia,serif');
 X.vq(G,8.4,.1,11.5,.1,F0,e1-.4,[0,1],'#b08552');for(let k=0;k<7;k++)X.vq(G,8.5+k*.44,.14,8.54+k*.44,.14,F0,e1-.4,[0,1],'#946d41');
 /* stone wing with a gable roof; flat dark roof elsewhere; taller rear block */
 X.vq(G,-5.7,-3,-5.7,-17.8,F0,e1,[-1,0],'#d9c9a3');
 slab(X,-1.5,12.5,-1,4.2,e1-.3,.28,'#3a3c40');for(const R of[.5,3.8,7.1,10.4])X.cy(R,3.8,F0,.1,.1,e1-.3-F0,WD,6);
 gab(X,-5.9,4.5,-18,-3,e1,1.9,.6,'#2a2c30',{axis:'S',wc:'#d9c9a3',fas:'#1f2023'});slab(X,4.5,32.3,-18,-1.5,e1-.1,.3,'#3d4044');
 slab(X,-17.9,33.4,-34.7,-17.8,e2-.1,.35,'#d9d4c8');
 {const ex=[[4.5,32.3,-18,-1.5],[-5.9,4.5,-18,-3],[-1.5,12.5,-1,4.2],[-17.9,33.4,-34.7,-17.8]],inx=q=>ex.some(e=>q[0]>=e[0]-.9&&q[0]<=e[1]+.9&&q[1]>=e[2]-.9&&q[1]<=e[3]+.9);fill(X,e1-.1,.3,'#3d4044',{ex,flat:3});ring(X,e1-.1,.15,'#3d4044','#232427','#3d4044',{skip:inx})}
 /* prairie-grass beds along the street: tufts */
 for(let k=0;k<140;k++){const R=-12+rg(k)*55,S=2+rg(k+300)*7,q=X.at(R,S);if(!ok(q[0],q[1]))continue;const y=Y(q[0],q[1]),h=.7+rg(k+700)*.5;cyl2(G,q[0],y-.05,q[1],.2,.02,h,hx(k&1?'#c9bd7a':'#b3a561'),4)}
});
/* ================= Beta Upsilon Chi, 2317 Shoal Creek: cream painted brick, black BYX capitals, black door in a recessed frame ================= */
run('Beta Upsilon Chi',[-1145.1,-237.1,-1,0],(X,b)=>{
 const F0=X.F0,e1=F0+7.0,G=X.G,CR='#efe9d8';
 skin(X,{c:CR,top:e1,fl:2,win:{w:1.6,h:2.0,bay:4.2,m:1.8,ys:[F0+1.0,F0+4.4],tr:'#e0dac9',gl:'#2a343b',mv:2,mh:0,mc:'#1b1c1e',sill:'#dcd6c5'},nw:[[11.5,19.5,-1,1],[1,7,-1,1]]});
 /* entrance: cream surround, black door, plain black letters, street number */
 X.bx(15.5,.22,F0,2.9,3.1,.2,'#f4eedd');X.vq(G,14.55,.34,16.45,.34,F0+.02,F0+2.45,[0,1],'#1c1e21');X.vq(G,15.47,.36,15.53,.36,F0+.02,F0+2.45,[0,1],'#2d3033');X.vq(G,15.7,.37,16.3,.37,F0+.9,F0+2.1,[0,1],'#5d6f7c');
 X.bx(15.5,1.0,F0-.02,4.4,.14,1.7,'#cfc9bb');X.txt('BYX',15.5,.3,F0+4.1,2.3,.85,'#17171a','700 #px "Times New Roman",Georgia,serif');X.txt('2317',4.0,.3,F0+1.9,.9,.28,'#17171a','600 #px Arial,sans-serif');
 X.fwin(15.5,.1,F0+4.4,2.6,1.9,{tr:'#e0dac9',gl:'#2a343b',mv:2,mh:0,mc:'#1b1c1e',off:.08});
 /* The pale street colonnade stands in front of the recessed brick bays. */
 const porticoLeft=6.1,porticoRight=24.7,porticoDepth=1.72;
 const facadeBase=Math.min(F0-.06,X.g(15.5,porticoDepth)+.73);
 X.plat(porticoLeft,porticoRight,0,porticoDepth,facadeBase,'#c8c1af');
 for(const v of [6.6,10.9,15.0,19.4,24.2])
  X.bx(v,porticoDepth-.16,facadeBase,.52,e1-facadeBase-.38,.50,'#eee8d7');
 X.bx((porticoLeft+porticoRight)/2,porticoDepth/2,e1-.42,porticoRight-porticoLeft+.30,.37,porticoDepth+.19,'#ddd5c3');
 for(const [a,b] of [[porticoLeft+.53,13.6],[17.05,porticoRight-.45]])
  X.bx((a+b)/2,porticoDepth-.02,facadeBase+.86,b-a,.075,.075,'#675f52');
 /* flat roof with a light parapet cap */
 ring(X,e1-.05,.15,'#d9d5cb','#e9e5da','#d9d5cb');for(const q of rects(X))slab(X,q.r0,q.r1,q.s0,q.s1,e1-.05,.3,'#d9d5cb');
 {const P=b.poly;P.forEach((a,i)=>{const c=P[(i+1)%P.length],L=hy(c[0]-a[0],c[1]-a[1]);if(L<.9)return;const ux=(c[0]-a[0])/L,uz=(c[1]-a[1])/L;let nx=uz,nz=-ux;if(insideP(P,(a[0]+c[0])/2+nx*.6,(a[1]+c[1])/2+nz*.6)){nx=-nx;nz=-nz}
  const pt=(t,off,y)=>[a[0]+ux*t+nx*off,y,a[1]+uz*t+nz*off];Q4(G,pt(-.2,.2,e1),pt(-.2,.2,e1+.4),pt(L+.2,.2,e1+.4),pt(L+.2,.2,e1),[nx,0,nz],hx('#e9e5da'))})}
 tree(X,-5,6,2.8,6);tree(X,-5,22,2.8,6);hedge(X,-1.5,1.6,-1.5,12,.7,.6,'#3c6a33');
});
/* ================= Pi Kappa Alpha, 2400 Leon (new 2019-20): court faces south; concrete colonnade, dark gallery with timber slat pergola, orange/black court ================= */
run('Pi Kappa Alpha',[-1005.7,-271.9,0,1],(X,b)=>{
 const F0=X.F0,hb=3.9,e1=F0+hb+3.8*2-.2,G=X.G,DKW='#4b4846';
 skin(X,{c:'#d6d1c6',top:e1,fl:3,base:'#8d867a',bh:hb,edge:i=>i.nS>.8&&i.S>-.5&&i.R>=-.5&&i.R<22.5?{c:DKW,base:'#cfc9bf',win:false}:{},
  win:{w:1.3,h:1.8,bay:3.8,m:1.6,ys:[F0+hb+.9,F0+hb+4.1],tr:'#c9c4b8',gl:'#34414a',mv:2,mh:0,mc:'#1b1c1e'},nw:[[-1,23,-1,3.2]]});
 /* court-facing front: black-framed glazing in the ground floor, concrete piers, gallery slab with dark rail, upper windows, pergola of timber slats */
 for(const R of[3.1,6.3,9.5,12.7,15.9,19.1]){X.vq(G,R-1.3,.2,R+1.3,.2,F0+.3,F0+3.45,[0,1],'#1e2326');X.vq(G,R-.03,.24,R+.03,.24,F0+.3,F0+3.45,[0,1],'#0c0d0e');X.vq(G,R-1.3,.24,R+1.3,.24,F0+1.8,F0+1.86,[0,1],'#0c0d0e')}
 for(const R of[.8,1.9+0,4.7,7.9,11.1,14.3,17.5,20.7])X.bx(R,2.7,F0,.55,hb-.1,.42,'#bdb7ad');
 X.bx(10.85,1.5,F0+hb-.1,22.4,.4,3.4,'#2b2b2d');fence(X,0,3.1,21.7,3.1,1.0,{per:1.1});
 for(const R of[3.1,6.3,9.5,12.7,15.9,19.1])for(const y of[F0+hb+.9,F0+hb+4.1])X.fwin(R,0,y,1.4,1.8,{tr:'#2b2b2d',gl:'#34414a',mv:2,mh:0,mc:'#1b1c1e',off:.08});
 for(const R of[.8,4.7,7.9,11.1,14.3,17.5,20.7]){X.bx(R,3.0,F0+hb+.3,.1,3.0,.1,'#232325');X.bx(R,1.6,F0+hb+3.3,.26,.28,3.6,'#6b4d36')}
 for(let k=0;k<9;k++)X.bx(10.85,.2+k*.37,F0+hb+3.62,22.0,.1,.16,'#7a5a3e');
 for(let k=0;k<6;k++){const R=1.8+k*3.6;X.bx(R,3.9,X.g(R,3.9)+.01,.6,.05,.5,'#1f5a3a');X.bx(R,3.7,X.g(R,3.7)+.4,.6,.5,.06,'#1f5a3a')}
 /* the court: orange surface, charcoal keys, white lines, two hoops */
 {const Z=(R0,S0,R1,S1,c,dy=0)=>pad(X,R0,R1,S0,S1,c,.15+dy*1.6,1);Z(.5,4.2,21.2,14.6,'#c5522a');Z(.5,6.4,5.4,12.4,'#2e3033',.01);Z(16.3,6.4,21.2,12.4,'#2e3033',.01);
  for(const[R0,S0,R1,S1]of[[.5,4.2,21.2,4.3],[.5,14.5,21.2,14.6],[.5,4.2,.6,14.6],[21.1,4.2,21.2,14.6],[10.8,4.2,10.9,14.6],[5.3,6.4,5.4,12.4],[16.3,6.4,16.4,12.4]])Z(R0,S0,R1,S1,'#f1ede4',.02);
  for(let k=0;k<16;k++){const a=k/16*TAU,c2=(k+1)/16*TAU;Z(10.85+Math.cos(a)*1.8,9.3+Math.sin(a)*1.8,10.85+Math.cos(c2)*1.8+.08,9.3+Math.sin(c2)*1.8+.08,'#f1ede4',.02)}
  for(const[R,sg]of[[.2,1],[21.5,-1]]){const g0=X.g(R,9.3);X.cy(R,9.3,g0-.2,.1,.09,3.6,'#7a7f82',8);X.bx(R+sg*.6,9.3,g0+3.05,1.2,.1,.1,'#7a7f82');X.bx(R+sg*1.15,9.3,g0+2.7,.05,1.07,1.83,'#f4f2ec');X.bx(R+sg*1.4,9.3,g0+2.74,.35,.03,.35,'#d9541e')}}
 fill(X,e1,1.7,'#3b3a3d',{flat:1.5});ring(X,e1,1.1,'#3b3a3d','#161617','#7b6a55');
});
/* 706 W 26th: city inspection photos, pages 11–13. Roof color from the aerial. */
run('Delta Sigma Phi',[-558.8,-526.6,0,1],(X)=>{
 const F0=X.F0,top=F0+6.75,G=X.G,R=12.8,S=3.6,cream='#e8dfca',brick='#9b7564',dark='#362e2a';
 skin(X,{c:brick,top,fl:2,base:'#ad9c88',bh:.7,band:[F0+6.2],bandc:cream,
  win:{w:1.35,h:1.75,bay:3.65,m:1.5,ys:[F0+.92,F0+4.05],tr:cream,gl:'#394148',mv:2,mh:2,mc:'#c9bda9'},
  nw:[[R-1.65,R+1.65,2.5,4.7]]});
 for(const [radius,surface,color] of [[1.15,S+.14,cream],[.83,S+.18,dark]]){
  const spring=F0+1.79;
  X.vq(G,R-radius,surface,R+radius,surface,F0,spring,[0,1],color);
  const center=X.p(R,surface,spring);
  for(let i=0;i<14;i++){
   const a=Math.PI*i/14,b=Math.PI*(i+1)/14;
   G.tri(center,X.p(R+radius*Math.cos(a),surface,spring+radius*Math.sin(a)),X.p(R+radius*Math.cos(b),surface,spring+radius*Math.sin(b)),X.n(0,1),hx(color));
  }
 }
 X.plat(R-3.2,R+3.2,S,S+2.65,F0,'#a59280');
 for(const r of[R-2.55,R+2.55])X.col(r,S+2.35,F0,5.85,.31,cream);
 X.bx(R,S+1.3,F0+5.84,6.9,.45,2.95,cream);
 X.bx(R,S+2.6,F0+6.25,7.1,.19,.43,'#776a61');
 X.txt('ΔΣΦ',R,S+.24,F0+3.45,1.4,.38,cream,'700 #px Georgia');
 steps(X,R-1.6,R+1.6,S+2.65,F0,4,.24,.17,'#bfb1a0');
 fill(X,top,2.2,'#5a5e58',{flat:1});
 ring(X,top,.6,'#5a5e58','#2d2c2c',cream);
});
/* ================= Houses with address-matched aerial views and approximate street walls ================= */
/* 706 E Dean Keeton. The listing photo shows the street number at the red door. */
run('Theta Chi',[677.8,-368.3,0,1],(X,b)=>{
 const G=X.G,F0=Math.max(X.g(5.7,.45)+.32,b.mid-.48),top=F0+6.52;
 const yellow='#ddd4ab',trim='#eeeae0',roof='#555b60',shadow='#343d40';
 // The surveyed outline includes the entry porch's projection. Use the
 // wall behind it for the siding and build the open porch separately.
 const outline=b.poly.filter(([x,z])=>!(x>681.75&&x<684.65&&z>-368.1));
 skin(X,{c:yellow,top,outline,sid:{col:'#c5bd9c',gap:.22},
  edge:e=>e.nS>.8&&e.S>-.65?{win:false}:{},
  win:{w:.98,h:1.58,bay:3.35,m:1.2,ys:[F0+.85,F0+4.02],tr:trim,gl:'#536574',mv:2,mh:2}});
 for(const [r,s] of[[1.9,0],[9.6,.15]]){
  X.fwin(r,s,F0+.65,1.16,1.84,{tr:trim,gl:'#586c79',mv:2,mh:3,off:.14});
  X.fwin(r,s,F0+4.27,1.09,1.72,{tr:trim,gl:'#4d5f69',mv:2,mh:4,off:.14});
 }
 const R=5.72;
 X.fwin(R,.10,F0,1.72,2.33,{tr:trim,gl:'#9a392e',mv:0,mh:0,off:.09});
 for(const r of[R-.99,R+.99])X.fwin(r,.10,F0+.13,.21,2.01,{tr:trim,gl:'#354652',mv:0,mh:3,off:.08});
 X.plat(R-1.51,R+1.51,.06,1.55,F0,'#a7a298');
 for(const r of[R-1.23,R+1.23])X.col(r,1.35,F0,2.54,.14,trim);
 gab(X,R-1.42,R+1.42,.09,1.57,F0+2.68,.54,.14,roof,{axis:'S',wc:trim,fas:shadow});
 const w=1.23,arcY=F0+2.24;
 for(let i=0;i<14;i++){
  const a=Math.PI*i/14,b=Math.PI*(i+1)/14;
  const l=R+w*Math.cos(a),r=R+w*Math.cos(b),lo=arcY+.52*Math.sin(a),hi=arcY+.52*Math.sin(b);
  Q4(G,X.p(l,1.56,lo),X.p(l,1.56,F0+2.69),X.p(r,1.56,F0+2.69),X.p(r,1.56,hi),X.n(0,1),trim);
 }
 gab(X,-.25,11.8,-6.35,.14,top,2.12,.36,roof,{axis:'R',wc:yellow,fas:trim});
 gab(X,1.0,6.8,-10.8,-6.0,top-.22,1.92,.26,roof,{axis:'S',wc:yellow,fas:trim});
 X.bx(9.1,-3.1,top+.53,.62,2.22,.7,'#845646');
 ring(X,top,.25,roof,trim,trim,{outline});
});
/* 2305 Leon. City historic survey photographs of November 13, 2019 (form 110519): red-brown
   brick, front gable over the left side, slim white porch posts, sidelit door, and the flush
   brick side addition with the letters. The side and rear openings are estimated. */
run('Delta Upsilon',[-944.3,-169.1,-1,0],(X,b)=>{
 const G=X.G,F0=X.F0,top=F0+6.35,brick='#6f4a41',trim='#ecebe6',rc='#665d58',base='#7d8794',glass='#8f9aa2';
 skin(X,{c:brick,top,brick:true,base,bh:.12,bandc:base,
  edge:e=>e.nS>.85&&e.S>-3||e.nR<-.85&&e.S>-1&&e.S<2.2&&e.L<3?{win:false}:{},
  win:{w:.95,h:1.5,bay:3.5,m:1.5,ys:[F0+.75,F0+3.95],tr:trim,gl:'#3f4c55',mv:1,mh:1,mc:trim}});
 const w={tr:trim,gl:glass,mc:trim,mv:1,mh:1,off:.1};
 for(const r of[1.07,3.15,4.95])X.fwin(r,.02,F0+4.15,.88,1.3,w);
 for(const r of[7.02,8.85])X.fwin(r,2.08,F0+4.62,1.12,1.42,w);
 for(const r of[.95,2.95])X.fwin(r,.02,F0+.72,1.0,1.55,{...w,sill:trim});
 /* white door with lites and full sidelights */
 X.fwin(4.72,.02,F0+.02,1.75,2.3,{tr:trim,gl:'#dfe3e6',mv:0,mh:0,off:.1});
 X.fwin(4.72,.04,F0+.95,.62,1.15,{tr:false,gl:'#55626b',mv:3,mh:4,mc:'#eef0f0',off:.14});
 for(const r of[4.06,5.38])X.fwin(r,.04,F0+.75,.26,1.4,{tr:false,gl:'#55626b',mv:1,mh:4,mc:'#eef0f0',off:.14});
 /* porch between the gabled wall and the projecting side addition */
 X.plat(-.25,6.0,0,2.25,F0+.02,base);X.bx(4.72,2.5,X.g(4.72,2.5)-.2,1.9,F0-.14-X.g(4.72,2.5)+.2,.55,base);
 for(const r of[-.02,1.95,3.75,5.72]){X.bx(r,2.0,F0+.02,.2,2.62,.2,trim);X.bx(r,2.0,F0+2.5,.3,.12,.3,trim);X.bx(r,2.0,F0+.02,.28,.14,.28,trim)}
 slab(X,-.35,6.0,.1,2.4,F0+2.62,.28,trim);slab(X,-.4,6.0,.1,2.48,F0+2.9,.08,'#8b857d');
 /* the gabled main block, then the lower roofs of the side addition and rear */
 gab(X,-.02,6.1,-12.1,.1,top,2.35,.34,rc,{axis:'S',wc:'#cfcdc4',fas:trim});
 for(let k=1;k<7;k++){const y=top+k*.3,h=3.06*(1-k*.3/2.35);X.vq(G,3.04-h,.12,3.04+h,.12,y,y+.025,[0,1],'#b3b1a8')}
 X.vq(G,-.2,.13,6.28,.13,top-.16,top+.06,[0,1],trim);
 hip(X,6.1,10.35,-8,2.05,top+.12,.85,.22,rc,{});hip(X,8.6,11.85,-11.9,-2.3,top-.1,.75,.2,rc,{});
 ring(X,top,.2,rc,trim,'#d9d2c2',{skip:q=>q[1]>-1&&q[0]<6.02});
 X.txt('ΔΥ',8.1,2.24,F0+3.7,2.0,.95,'#f3f3f0','700 #px "Times New Roman",Georgia,serif');
 /* board fence on the right, gravel drive on the left, walk to the door */
 for(let r=10.5;r<14.4;r+=.16){if(!X.ok(r,.8))break;const y=X.g(r,.8);X.bx(r,.8,y-.1,.145,1.95+.06*rg(r*7),.04,rg(r*3)>.5?'#857b70':'#7a7067')}
 pad(X,4.0,5.45,2.8,7.6,'#b9b4a8',.05,1.2);pad(X,-4.3,-1.3,-6,7.6,'#8d857a',.04,2);
 for(const r of[2.75,5.95]){X.bx(r,2.75,X.g(r,2.75)-.1,.9,.5,.5,'#4a3a33');X.bx(r,2.75,X.g(r,2.75)+.4,.8,.3,.45,'#56703f')}
});
/* 2402 Rio Grande. City historic survey photographs of December 26, 2020 (form 110634): brick
   Prairie foursquare with a wide hipped roof and dormer, cream shutters on the left bay, the
   brick-posted porch with a railed deck, the letter board and the screened iron fence. The
   rear addition keeps the brick seen in the Parker House survey; its openings are estimated. */
run('Phi Kappa Sigma',[-525.3,-245.6,1,0],(X,b)=>{
 const G=X.G,F0=X.F0,top=F0+6.25,brick='#7d5143',cream='#d9cf9f',rc='#5d5651',dark='#2e2d2c',glass='#8d9aa5';
 skin(X,{c:brick,top,brick:true,
  edge:e=>e.nS>.85&&e.S>-2?{win:false}:{},
  win:{w:1.0,h:1.6,bay:3.5,m:1.5,ys:[F0+.85,F0+4.05],tr:'#8f2f2a',gl:'#59666f',mv:1,mh:1,mc:'#b7b2a4'}});
 const w={tr:'#6d2c27',gl:glass,mc:'#cfcabb',mv:1,mh:1,off:.1},shut=(r,y,h)=>{for(const q of[-1,1]){X.bx(r+q*.86,.2,y,.36,h,.06,cream);for(let k=1;k<8;k++)X.bx(r+q*.86,.235,y+h*k/8,.3,.02,.02,'#b8ad7d')}};
 for(const y of[.8,4.0]){X.fwin(2.15,.02,F0+y,1.22,1.75,{...w,sill:'#8a6a55'});shut(2.15,F0+y,1.75)}
 X.fwin(5.1,.02,F0+3.75,1.0,2.05,{...w,mh:2});X.fwin(7.5,.02,F0+4.0,1.15,1.7,w);X.fwin(10.15,.02,F0+4.0,1.15,1.7,w);
 /* ground floor under the porch: two doors and a window */
 for(const r of[5.0,7.45])X.fwin(r,.02,F0+.02,1.02,2.15,{tr:'#4c2f2a',gl:'#44606b',mv:1,mh:1,mc:'#2d3a40',off:.1});
 X.fwin(10.15,.02,F0+.8,1.15,1.6,w);
 /* porch */
 X.plat(3.75,12.1,0,2.75,F0+.02,'#8b6a5a');
 const gy=X.g(7.4,3.5),n=Math.max(2,Math.min(6,Math.round((F0-gy)/.17)));steps(X,6.2,8.7,2.75,F0+.02,n,.32,(F0+.02-gy)/n,'#a49a8d');
 for(const r of[6.0,8.9])X.bx(r,3.1,gy-.2,.42,F0+.55-gy+.2,.9,brick);
 for(const r of[4.1,11.75]){X.bx(r,2.4,F0+.02,.52,2.62,.52,brick);X.bx(r,2.4,F0+2.52,.64,.14,.64,'#8a6a55')}
 for(const r of[4.1,11.75])X.bx(r,.35,F0+.02,.4,2.62,.3,brick);
 for(const[a,c]of[[4.4,6.0],[8.9,11.5]])X.bx((a+c)/2,2.45,F0+.02,c-a,.62,.3,brick);
 slab(X,3.5,12.3,.1,3.0,F0+2.64,.26,'#6a5f55',.1);slab(X,3.55,12.25,.1,2.9,F0+2.9,.06,'#4b4743',0);
 /* dark railing around the deck over the porch */
 {const y=F0+2.96,seg=(R0,S0,R1,S1)=>{const L=hy(R1-R0,S1-S0),k=Math.round(L/.16);for(let i=0;i<=k;i++)X.bx(R0+(R1-R0)*i/k,S0+(S1-S0)*i/k,y,.03,.86,.03,dark);X.bx((R0+R1)/2,(S0+S1)/2,y+.84,Math.max(.05,Math.abs(R1-R0)),.06,Math.max(.05,Math.abs(S1-S0)),dark)};
  seg(3.7,2.75,12.1,2.75);seg(3.7,.2,3.7,2.75);seg(12.1,.2,12.1,2.75)}
 /* letter board on the left bay */
 X.bx(2.3,.2,F0+2.86,1.95,.82,.08,'#2a1c12');X.txt('ΦΚΣ',2.3,.26,F0+3.27,1.75,.66,'#d8a33a','800 #px "Times New Roman",Georgia,serif',0,1,'#2a1c12');
 /* cream frieze, wide eaves, hipped roof and hipped dormer, chimney */
 X.vq(G,-.1,.16,12.14,.16,top-.62,top-.02,[0,1],'#b9a877');
 hip(X,0,12.04,-11.4,0,top,2.15,.98,rc,{flat:.4});
 Q4(G,X.p(-.98,-12.3,top-.24),X.p(-.98,.98,top-.24),X.p(13.02,.98,top-.24),X.p(13.02,-12.3,top-.24),[0,-1,0],hx('#a89a78'));
 for(const[a,c,d,e,nr,ns]of[[-.98,.98,13.02,.98,0,1],[-.98,-12.3,-.98,.98,-1,0],[13.02,.98,13.02,-12.3,1,0]])X.vq(G,a,c,d,e,top-.44,top-.2,[nr,ns],'#7a6a50');
 X.bx(6.0,-2.1,top+.55,2.7,1.15,2.2,'#8c8174');X.fwin(6.0,-1.0,top+.7,1.7,.72,{tr:'#5c5348',gl:'#6d6a63',mv:6,mh:4,mc:'#4c4a45',off:.02});hip(X,4.65,7.35,-3.2,-1.0,top+1.7,.5,.5,rc,{});
 X.bx(10.2,-4.6,top+.2,.75,2.5,.75,'#7b4536');
 hip(X,3.6,12.2,-43,-11.4,top-.25,1.5,.3,rc,{flat:.8});
 /* screened iron fence at the sidewalk with a gate on the walk */
 {let S1=4;while(S1<22&&X.ok(7.4,S1+.5))S1+=.5;S1=Math.min(S1-2.6,19);
  if(S1>5){pad(X,6.7,8.2,2.75+n*.32,S1+2,'#c2bfb6',.05,1.2);
   for(const[a,c]of[[-.6,6.6],[8.3,13.4]]){fence(X,a,S1,c,S1,1.95,{});const k=Math.round((c-a)/1.2);for(let i=0;i<k;i++){const q=a+(c-a)*i/k,e=a+(c-a)*(i+1)/k;if(X.ok((q+e)/2,S1-.06))Q4(G,X.p(q,S1-.06,X.g(q,S1)+.1),X.p(q,S1-.06,X.g(q,S1)+1.72),X.p(e,S1-.06,X.g(e,S1)+1.72),X.p(e,S1-.06,X.g(e,S1)+.1),X.n(0,1),hx('#1f4038'))}}
   for(const r of[6.6,8.3])X.bx(r,S1,X.g(r,S1)-.1,.12,2.3,.12,'#1c1b1a')}}
 for(const r of[3.0]){const y=X.g(r,1.2);for(let k=0;k<9;k++){const a=k/9*TAU;X.bx(r+Math.cos(a)*.4,1.3+Math.sin(a)*.4,y,.14,.8,.14,'#4c6a37',a)}}
});
/* 2500 Pearl. Chapter photo and City aerial both show the curved portico
   at the east face of the northern building wing. */
run('Sigma Phi Epsilon',[-712.85,-436.9,1,0],(X,b)=>{
 const G=X.G,F0=X.F0,top=F0+6.68,trim='#ece8da',rc='#51555b',brick='#885245';
 skin(X,{c:brick,top,brick:true,
  edge:e=>e.S>-.72&&e.nS>.8&&Math.abs(e.R)<9.6?{win:false}:{},
  win:{w:1.05,h:1.96,bay:3.55,m:1.5,ys:[F0+.74,F0+4.03],tr:trim,gl:'#42535f',mv:2,mh:3,sh:'#29292a'}});
 for(const r of[-7.28,-4.54,4.43,7.3]){
  for(const y of[F0+.68,F0+4.03])X.fwin(r,.02,y,1.04,1.92,{tr:trim,gl:'#3d4a56',mv:2,mh:3,sh:'#262627',off:.07});
 }
 const R=.22,radius=4.2,depth=3.5,deck=F0+.05,cap=top-.26;
 X.fwin(R,.02,F0,1.37,2.57,{tr:trim,gl:'#9d3f32',mv:0,mh:0,off:.09});
 const transom=(r,y,s,col)=>{
  const center=X.p(R,s,y);
  for(let i=0;i<16;i++){
   const a=Math.PI*i/16,c=Math.PI*(i+1)/16;
   G.tri(center,X.p(R+r*Math.cos(a),s,y+r*.52*Math.sin(a)),
     X.p(R+r*Math.cos(c),s,y+r*.52*Math.sin(c)),X.n(0,1),hx(col));
  }
 };
 transom(.81,F0+2.57,.157,trim);
 transom(.65,F0+2.57,.168,'#43515a');
 X.fwin(R,.02,F0+4.03,1.35,1.92,{tr:trim,gl:'#3d4a56',mv:2,mh:3,off:.08});
 function rim(y0,y1,r,d,wall,topColor){
  const pt=(a,y)=>X.p(R+r*Math.cos(a),.14+d*Math.sin(a),y);
  const center=X.p(R,.14,y1);
  for(let i=0;i<24;i++){
   const a=Math.PI*i/24,c=Math.PI*(i+1)/24,m=(a+c)/2;
   Q4(G,pt(a,y0),pt(a,y1),pt(c,y1),pt(c,y0),X.n(Math.cos(m),Math.sin(m)),wall);
   G.tri(center,pt(c,y1),pt(a,y1),UP,hx(topColor));
  }
 }
 for(let i=0;i<4;i++)rim(deck-.18*(i+1),deck-.18*i,radius+.28*i,depth+.28*i,'#754b42','#987063');
 rim(cap,cap+.42,radius,depth,trim,'#bcb7a9');
 for(const a of[.21,1.02,2.12,2.93])X.col(R+(radius-.29)*Math.cos(a),.14+(depth-.25)*Math.sin(a),deck,cap-deck,.26,trim);
 for(let i=0;i<=22;i++){
  const a=Math.PI*i/22,r=R+(radius-.16)*Math.cos(a),d=.14+(depth-.16)*Math.sin(a);
  X.bx(r,d,cap+.42,.07,.73,.07,trim);
  if(i===22)continue;
  const mid=a+Math.PI/44;
  X.bx(R+(radius-.16)*Math.cos(mid),.14+(depth-.16)*Math.sin(mid),cap+1.11,.58,.085,.1,trim,mid+Math.PI/2);
 }
 fill(X,top,1.75,rc,{ex:[[-9.6,9.6,-19.8,.1]]});
 ring(X,top,.48,rc,trim,'#dad5c9');
 hip(X,-9.4,9.3,-19.2,.08,top,3.22,.43,rc,{flat:4.35,fas:trim,sof:'#ded8c9'});
 for(const r of[-6.23,-2.48,1.48,5.18]){
  const y=top+.68;
  X.bx(r,-2.73,y,1.53,1.53,1.95,trim);
  gab(X,r-.89,r+.89,-3.74,-1.7,y+1.47,.61,.18,rc,{axis:'S',wc:trim,fas:trim});
  X.fwin(r,-1.74,y+.2,.75,1.02,{tr:trim,gl:'#455564',mv:2,mh:2,off:.02});
 }
 X.bx(-8.3,-3.5,top+.44,.69,3.34,.92,brick);
});
console.log('38k2 frat houses drawn',nDone.join(', '))}catch(e){console.error('38k2 frats',e)}}
