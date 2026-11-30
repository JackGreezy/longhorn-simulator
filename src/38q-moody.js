/* ---------- Moody Center exterior, drawn from the venue's own photos and plan descriptions (data-prep/moody.md). One thin white roof plane over the true footprint, raised low octagon, dark curved fascia, wood soffit that glows at night, bronze fins over a lobby glass band at the plaza side, buff limestone elsewhere. Original drawing, no logos. ---------- */
if(typeof MDY!=='undefined'&&MDY.ok)try{
const b=MDY.b,D0=MDY.D,EN=MDY.n,TT=MDY.t,LF=MDY.LF,PI=Math.PI,rd=(x,z,p=.3)=>typeof onRoadAt==='function'&&onRoadAt(x,z,p);
const Gr=new Geo(),Gl=new Geo(),Gb=new Geo(),Gg=new Geo(),Gc=new Geo(),Gs=new Geo(),Gp=new Geo(),Gd=new Geo(),Gk=new Geo(),Gn=new Geo(),Gq=new Geo(),Gdk=new Geo(),Gt=new Geo();
let seed=7;const R=()=>{seed=(seed*16807)%2147483647;return seed/2147483647};
const cross=(u,v)=>[u[1]*v[2]-u[2]*v[1],u[2]*v[0]-u[0]*v[2],u[0]*v[1]-u[1]*v[0]];
const nrm=(a,b2,c,d)=>{const u=[b2[0]-a[0],b2[1]-a[1],b2[2]-a[2]],v=[c[0]-a[0],c[1]-a[1],c[2]-a[2]];let n=cross(u,v),l=Math.hypot(n[0],n[1],n[2]);if(l<1e-6){n=cross(v,[d[0]-a[0],d[1]-a[1],d[2]-a[2]]);l=Math.hypot(n[0],n[1],n[2]);if(l<1e-6)return null}return[n[0]/l,n[1]/l,n[2]/l]};
/* quad with separable uv; winding follows the hint direction */
const Qs=(g,a,b2,c,d,hint,col,u0=0,u1=1,v0=0,v1=1)=>{const n=nrm(a,b2,c,d);if(!n)return;if(n[0]*hint[0]+n[1]*hint[1]+n[2]*hint[2]>=0)g.quad(a,b2,c,d,n,col,u0,u1,v0,v1);else g.quad(d,c,b2,a,[-n[0],-n[1],-n[2]],col,u1,u0,v0,v1)};
/* quad with world-planar uv */
const Qw=(g,a,b2,c,d,hint,col,k=4.8)=>{const n=nrm(a,b2,c,d);if(!n)return;const f=p=>[p[0]/k,p[2]/k];if(n[0]*hint[0]+n[1]*hint[1]+n[2]*hint[2]>=0){g.tri(a,b2,c,n,col,f(a),f(b2),f(c));g.tri(a,c,d,n,col,f(a),f(c),f(d))}else{const m=[-n[0],-n[1],-n[2]];g.tri(c,b2,a,m,col,f(c),f(b2),f(a));g.tri(d,c,a,m,col,f(d),f(c),f(a))}};
const free0=(x,z)=>free(x,z)&&!rd(x,z,.3);
/* ---- footprint, polar description, and outward normals ---- */
const poly=b.poly.filter((p,i,a)=>Math.hypot(p[0]-a[(i+1)%a.length][0],p[1]-a[(i+1)%a.length][1])>.35),np=poly.length;
let A2=0,cx=0,cz=0;for(let i=0;i<np;i++){const p=poly[i],q=poly[(i+1)%np],k=p[0]*q[1]-q[0]*p[1];A2+=k;cx+=(p[0]+q[0])*k;cz+=(p[1]+q[1])*k}cx/=3*A2;cz/=3*A2;
const EDN=poly.map((p,i)=>{const q=poly[(i+1)%np],L=Math.hypot(q[0]-p[0],q[1]-p[1])||1;return[(q[1]-p[1])/L,-(q[0]-p[0])/L,L]});
{let s=0;poly.forEach((p,i)=>{const q=poly[(i+1)%np];s+=((p[0]+q[0])/2-cx)*EDN[i][0]*EDN[i][2]+((p[1]+q[1])/2-cz)*EDN[i][1]*EDN[i][2]});if(s<0)for(const e of EDN){e[0]=-e[0];e[1]=-e[1]}}
const NA=180,dA=TAU/NA;
const rayR=th=>{const dx=Math.cos(th),dz=Math.sin(th);let best=0;for(let i=0;i<np;i++){const p=poly[i],q=poly[(i+1)%np],ex=q[0]-p[0],ez=q[1]-p[1],den=dx*ez-dz*ex;if(Math.abs(den)<1e-9)continue;const t=((p[0]-cx)*ez-(p[1]-cz)*ex)/den,u=((p[0]-cx)*dz-(p[1]-cz)*dx)/den;if(t>0&&u>=-1e-6&&u<=1+1e-6&&t>best)best=t}return best||60};
const blur=(a,w)=>{const n=a.length,o=new Float32Array(n);for(let i=0;i<n;i++){let s=0;for(let k=-w;k<=w;k++)s+=a[(i+k+n)%n];o[i]=s/(2*w+1)}return o};
const rP=new Float32Array(NA);let rmin=1e9;for(let k=0;k<NA;k++){rP[k]=rayR(k*dA);rmin=Math.min(rmin,rP[k])}
const AR=(arr,th)=>{const f=((th%TAU)+TAU)%TAU/dA,i=Math.floor(f)%NA,u=f-Math.floor(f);return arr[i]*(1-u)+arr[(i+1)%NA]*u};
const thE=Math.atan2(EN[1],EN[0]),e0=th=>Math.max(0,Math.cos(th-thE));
let rS=blur(rP,3);for(let k=0;k<NA;k++)rS[k]=Math.max(rS[k],rP[k]);rS=blur(rS,2);for(let k=0;k<NA;k++)rS[k]=Math.max(rS[k],rP[k]);
/* the roof reaches out about 3.3 m on the quiet sides and about 14 m over the entrance corner */
let RO=new Float32Array(NA);for(let k=0;k<NA;k++)RO[k]=rS[k]+3.3+10.7*Math.pow(e0(k*dA),1.6);RO=blur(RO,1);for(let k=0;k<NA;k++)RO[k]=Math.max(RO[k],rP[k]+2.8);
const AP=.72*rmin,QQ=PI/4,Roct=th=>{let x=(((th-thE)%QQ)+QQ)%QQ;if(x>QQ/2)x-=QQ;return AP/Math.cos(x)};
const SOF=.85;
/* facade-top plane follows the hill a little; the edge lifts and curls up over the entrance corner */
let gLoc=new Float32Array(NA);for(let k=0;k<NA;k++)gLoc[k]=Y(cx+Math.cos(k*dA)*rP[k],cz+Math.sin(k*dA)*rP[k]);gLoc=blur(gLoc,5);
const S0f=th=>.8*44.6+.2*(AR(gLoc,th)+17.5)+.6*e0(th),LIFT=th=>.3+3.4*Math.pow(e0(th),2)+.7*Math.pow(e0(th),8);
let SM=0;for(let k=0;k<NA;k++)SM+=S0f(k*dA)+SOF;SM/=NA;const RT=SM+3,TOP=SM+5;
const Hf=(th,r)=>{const ro=AR(RO,th),rc=Roct(th),rp=AR(rP,th),S1=S0f(th)+SOF,R1=Math.max(RT,S1+1.2);if(r>=rc){const t=(rp-r)/(rp-rc),k=.12,f=t<0?k*t:k*t+(1-k)*t*t*(3-2*t),s=clamp((ro-r)/13,0,1);return S1+(R1-S1)*f+LIFT(th)*Math.pow(1-s,2.2)}const q=r/rc;return R1+(TOP-R1)*clamp((1-q)/.05,0,1)};

/* ---- perimeter samples ---- */
const S=[];for(let i=0;i<np;i++){const a=poly[i],c=poly[(i+1)%np],L=EDN[i][2],m=Math.max(1,Math.ceil(L/4.4));for(let k=0;k<m;k++){const t=k/m;S.push({x:lerp(a[0],c[0],t),z:lerp(a[1],c[1],t),e:i,v:k===0})}}
const NS=S.length;let arc=0;
S.forEach((p,i)=>{const e=EDN[p.e];let nx=e[0],nz=e[1],mf=1;if(p.v){const f=EDN[(p.e-1+np)%np];nx=e[0]+f[0];nz=e[1]+f[1];const l=Math.hypot(nx,nz)||1;nx/=l;nz/=l;mf=Math.min(1.7,1/Math.max(.55,nx*e[0]+nz*e[1]))}p.nx=nx;p.nz=nz;p.mf=mf;p.gy=Y(p.x,p.z);p.th=Math.atan2(p.z-cz,p.x-cx);p.r=Math.hypot(p.x-cx,p.z-cz);p.s=arc;const q=S[(i+1)%NS]||p;const nq=poly[(p.e+1)%np];arc+=Math.hypot((i+1<NS?S[i+1].x:S[0].x)-p.x,(i+1<NS?S[i+1].z:S[0].z)-p.z)});
const off=(p,d)=>[p.x+p.nx*p.mf*d,p.z+p.nz*p.mf*d];
const ARC=arc;
/* levels: glass/limestone top, fin band, soffit */
S.forEach((p,i)=>{p.sf=Hf(p.th,p.r)-SOF;let m=0;for(let j=0;j<NS;j++){const d=Math.abs(S[j].s-p.s);if(Math.min(d,ARC-d)<16)m=Math.max(m,S[j].gy)}p.lv=m+8.9});
{const a=Float32Array.from(S.map(p=>p.lv)),c=blur(blur(a,2),2);S.forEach((p,i)=>{p.top=Math.min(c[i],p.sf-3.8)})}
const isGl=i=>{const e=EDN[S[i].e];return e[0]*EN[0]+e[1]*EN[1]>.42};
/* ---- colours ---- */
const WHT=C('#f3f2ee'),WH2=C('#e6e5e0'),WH3=C('#f8f7f4'),FAS=C('#34373a'),BRZ=['#5a4634','#4a3a2b','#51402f'].map(C),DK=C('#2b2724'),STN=C('#cbbf9f'),GRN=C('#4a4743'),STL=C('#b9bec2'),WHI=C('#ffffff');
/* ---- ROOF: thin white plane, raised low octagon, dark curved fascia ---- */
{const ring=th=>{const ro=AR(RO,th),rc=Roct(th),o=[];for(const t of[0,.3,.62,1])o.push(ro-t*(ro-rc));o.push(rc*.93);return o.map(r=>[cx+Math.cos(th)*r,Hf(th,r),cz+Math.sin(th)*r])};
 const cen=[cx,TOP,cz];let pv=ring(0);const first=pv;
 for(let k=1;k<=NA;k++){const cu=k===NA?first:ring(k*dA);for(let j=0;j<4;j++){const a=pv[j],b2=cu[j],c=cu[j+1],d=pv[j+1];Qs(Gr,a,b2,c,d,UP,j===3?WH2:(k&6)?WHT:C('#efeee9'))}
  G_tri(cen,pv[4],cu[4]);
  /* fascia and lip at the edge */
  {const a=pv[0],c=cu[0],th=(k-.5)*dA,o=[Math.cos(th),0,Math.sin(th)];Qs(Gr,[a[0],a[1]-SOF,a[2]],[a[0],a[1]+.16,a[2]],[c[0],c[1]+.16,c[2]],[c[0],c[1]-SOF,c[2]],o,FAS);const u=[a[0]-Math.cos(th)*.5,a[1]+.16,a[2]-Math.sin(th)*.5],w=[c[0]-Math.cos(th)*.5,c[1]+.16,c[2]-Math.sin(th)*.5];Qs(Gr,[a[0],a[1]+.16,a[2]],u,w,[c[0],c[1]+.16,c[2]],UP,C('#4a4d50'))}
  pv=cu}
 function G_tri(c0,a,b2){Gr.tri(c0,b2,a,UP,C('#f8f7f4'))}
 /* the soffit, one ring per perimeter sample */
 const soff=[];for(let i=0;i<NS;i++){const p=S[i],ro=AR(RO,p.th),row=[];for(let j=0;j<=4;j++){const r=lerp(ro,p.r,j/4);row.push([cx+Math.cos(p.th)*r,Hf(p.th,r)-SOF,cz+Math.sin(p.th)*r])}soff.push(row)}
 for(let i=0;i<NS;i++){const A=soff[i],B=soff[(i+1)%NS];for(let j=0;j<4;j++){Qw(Gs,A[j],A[j+1],B[j+1],B[j],[0,-1,0],WHI)}}
}
/* ---- WALLS ---- */
const lerp3=(a,b2,t)=>[lerp(a[0],b2[0],t),lerp(a[1],b2[1],t),lerp(a[2],b2[2],t)];
const glassRuns=[];
for(let i=0;i<NS;i++){const j=(i+1)%NS,A=S[i],B=S[j],gl=isGl(i),L=Math.hypot(B.x-A.x,B.z-A.z);if(L<.05)continue;const e=EDN[A.e],hint=[e[0],0,e[1]],ex=(B.x-A.x)/L,ez=(B.z-A.z)/L,rot=Math.atan2(ez,ex);
 const gA=Y(A.x,A.z),gB=Y(B.x,B.z),uA=A.s/4.5,uB=uA+L/4.5;
 if(gl){const a=off(A,-.75),c=off(B,-.75),ya=Y(a[0],a[1])-.35,yb=Y(c[0],c[1])-.35,t0=A.top-.75,t1=B.top-.75;
  Qs(Gg,[a[0],ya,a[1]],[a[0],t0,a[1]],[c[0],t1,c[1]],[c[0],yb,c[1]],hint,WHI,A.s/3,A.s/3+L/3,0,1);
  /* plinth and beam */
  Qs(Gr,[A.x,gA-.8,A.z],[A.x,gA+.42,A.z],[B.x,gB+.42,B.z],[B.x,gB-.8,B.z],hint,GRN);
  Qs(Gr,[A.x,gA+.42,A.z],[a[0],gA+.42,a[1]],[c[0],gB+.42,c[1]],[B.x,gB+.42,B.z],UP,C('#5a554f'));
  Qs(Gr,[A.x,A.top-.75,A.z],[A.x,A.top,A.z],[B.x,B.top,B.z],[B.x,B.top-.75,B.z],hint,DK);
  glassRuns.push(i)}
 else{Qs(Gl,[A.x,gA-.8,A.z],[A.x,A.top,A.z],[B.x,B.top,B.z],[B.x,gB-.8,B.z],hint,WHI,uA,uB,0,(A.top-gA)/4.5);
  Qs(Gr,[A.x,gA-.8,A.z],[A.x,gA+.7,A.z],[B.x,gB+.7,B.z],[B.x,gB-.8,B.z],hint,C('#8d867b'));
  const o=.12;Qs(Gr,[A.x+A.nx*o,A.top-.35,A.z+A.nz*o],[A.x+A.nx*o,A.top+.05,A.z+A.nz*o],[B.x+B.nx*o,B.top+.05,B.z+B.nz*o],[B.x+B.nx*o,B.top-.35,B.z+B.nz*o],hint,C('#b3a584'))}
 /* upper wall: bronze slatted backing; at the plaza side the top third is a recessed, warm-lit clerestory */
 const hb=gl?Math.min(5.2,(A.sf-A.top)*.55):1e3,bt0=Math.min(A.top+hb,A.sf),bt1=Math.min(B.top+hb,B.sf);
 Qs(Gb,[A.x,A.top,A.z],[A.x,bt0,A.z],[B.x,bt1,B.z],[B.x,B.top,B.z],hint,WHI,A.s/1.2,A.s/1.2+L/1.2,0,1);
 if(gl&&A.sf>bt0+.4){const a=off(A,-.55),c=off(B,-.55);Qs(Gc,[a[0],bt0,a[1]],[a[0],A.sf,a[1]],[c[0],B.sf,c[1]],[c[0],bt1,c[1]],hint,C('#3b2a1c'));
  Qs(Gr,[A.x,bt0,A.z],[a[0],bt0,a[1]],[c[0],bt1,c[1]],[B.x,bt1,B.z],UP,DK)}
 /* tall bronze fins stand off the wall */
 const nf=Math.max(1,Math.round(L/1.3));for(let k=0;k<nf;k++){const t=(k+.5)/nf,x=lerp(A.x,B.x,t)+lerp(A.nx,B.nx,t)*.32,z=lerp(A.z,B.z,t)+lerp(A.nz,B.nz,t)*.32,y0=lerp(A.top,B.top,t)+(gl?0:.1),y1=lerp(A.sf,B.sf,t)-.05;if(y1-y0>.5)box(Gr,x,y0,z,.17,y1-y0,.55,BRZ[(i+k)%3],rot)}
}
/* belt course between glass and fins, and fin-band stringers */
for(let i=0;i<NS;i++){const j=(i+1)%NS,A=S[i],B=S[j];const e=EDN[A.e],hint=[e[0],0,e[1]];if(!isGl(i))continue;const y=(A.top+A.sf)/2,y2=(B.top+B.sf)/2;Qs(Gr,[A.x+A.nx*.6,y,A.z+A.nz*.6],[A.x+A.nx*.6,y+.28,A.z+A.nz*.6],[B.x+B.nx*.6,y2+.28,B.z+B.nz*.6],[B.x+B.nx*.6,y2,B.z+B.nz*.6],hint,DK)}
/* ---- slender dark columns holding up the cantilever ---- */
{let last=-99;for(let i=0;i<NS;i++){if(!isGl(i)||S[i].s-last<8.6)continue;const p=S[i],x=p.x+p.nx*1.1,z=p.z+p.nz*1.1,u=x-D0[0],w=z-D0[1];if(Math.abs(-TT[1]*0+TT[0]*u+TT[1]*w)<6&&EN[0]*u+EN[1]*w>-2&&EN[0]*u+EN[1]*w<8)continue;if(!free0(x,z))continue;cyl(Gr,x,Y(x,z)-.2,z,.21,.17,p.top-Y(x,z)+.2,DK,8);last=p.s}}
/* ---- entrance door bank in the glass, plain big sign on the fin band ---- */
const gD=Y(D0[0],D0[1]);
{const dw=12,dh=3.7,off=.95,cxp=D0[0]+EN[0]*off,czp=D0[1]+EN[1]*off,a=[cxp-TT[0]*dw/2,0,czp-TT[1]*dw/2],c=[cxp+TT[0]*dw/2,0,czp+TT[1]*dw/2];Qs(Gd,[a[0],gD-.05,a[2]],[a[0],gD+dh,a[2]],[c[0],gD+dh,c[2]],[c[0],gD-.05,c[2]],[EN[0],0,EN[1]],WHI);
 /* thin dark canopy over the doors */
 const rt=Math.atan2(TT[1],TT[0]);box(Gr,D0[0]+EN[0]*1.9,gD+dh+.15,D0[1]+EN[1]*1.9,dw+1.6,.16,3.2,C('#2a2c2f'),rt);box(Gr,D0[0]+EN[0]*3.45,gD+dh+.1,D0[1]+EN[1]*3.45,dw+1.6,.26,.12,C('#17181a'),rt);for(const s of[-1,1])box(Gr,D0[0]+EN[0]*3.3+TT[0]*s*(dw/2+.6),gD,D0[1]+EN[1]*3.3+TT[1]*s*(dw/2+.6),.14,dh+.2,.14,C('#1c1d1f'),rt)}
let signAt=null;{let bk=-1,bs=1e9;for(let k=0;k<NS;k++){if(!isGl(k))continue;const u=S[k].x-D0[0],v=S[k].z-D0[1],a=TT[0]*u+TT[1]*v,c=EN[0]*u+EN[1]*v;const sc=Math.abs(a+14)+Math.abs(c)*.5;if(sc<bs){bs=sc;bk=k}}
 if(bk>=0){const p=S[bk],nx=p.nx,nz=p.nz;signAt={x:p.x+nx*.75,z:p.z+nz*.75,y:p.top+4.4,rot:Math.atan2(nx,nz)};box(Gr,p.x+nx*.4,signAt.y-2.2,p.z+nz*.4,11.4,4.4,.7,C('#17181a'),Math.atan2(nx,-nz))}}
/* ---- dock bays on the loading (north-east) face ---- */
{let bi=-1,bd=-9;for(let i=0;i<np;i++){const e=EDN[i];if(e[2]<24)continue;const d=e[0]*.6+e[1]*-.8;if(d>bd){bd=d;bi=i}}
 if(bi>=0){const p=poly[bi],q=poly[(bi+1)%np],e=EDN[bi],L=e[2],ux=(q[0]-p[0])/L,uz=(q[1]-p[1])/L;for(const f of[.5,.6,.7]){const x=p[0]+ux*L*f,z=p[1]+uz*L*f,y=Math.min(Y(x-ux*2.2,z-uz*2.2),Y(x+ux*2.2,z+uz*2.2))-.02,o=.1;
  Qs(Gdk,[x-ux*2.2+e[0]*o,y,z-uz*2.2+e[1]*o],[x-ux*2.2+e[0]*o,y+4.4,z-uz*2.2+e[1]*o],[x+ux*2.2+e[0]*o,y+4.4,z+uz*2.2+e[1]*o],[x+ux*2.2+e[0]*o,y,z+uz*2.2+e[1]*o],[e[0],0,e[1]],WHI);
  for(const s of[-2.4,2.4])box(Gr,x+ux*s+e[0]*.35,y,z+uz*s+e[1]*.35,.5,1.1,.6,C('#e0b31f'),Math.atan2(uz,ux))}}}
/* ---- paving: plaza apron fans out in front of the glass, a narrow walk on the other sides ---- */
{const pw=i=>{const p=S[i];const k=clamp((p.nx*EN[0]+p.nz*EN[1]-.25)/.65,0,1);return 4.2+19*Math.pow(k,1.2)};
 for(let i=0;i<NS;i++){const j=(i+1)%NS,A=S[i],B=S[j],w=Math.min(pw(i),pw(j)),w2=Math.max(pw(i),pw(j)),n=Math.max(1,Math.ceil(Math.max(w,w2)/3.6));
  for(let r=0;r<n;r++){const f0=r/n,f1=(r+1)/n,d0=.05+f0*pw(i),d1=.05+f1*pw(i),e0_=.05+f0*pw(j),e1=.05+f1*pw(j),a0=off(A,d0),a1=off(A,d1),b0=off(B,e0_),b1=off(B,e1);const cxm=(a0[0]+a1[0]+b0[0]+b1[0])/4,czm=(a0[1]+a1[1]+b0[1]+b1[1])/4;
   if(![a0,a1,b0,b1].every(q=>!rd(q[0],q[1],.35))||!free(cxm,czm))continue;
   const P=q=>[q[0],Y(q[0],q[1])+.06,q[1]];Qw(Gp,P(a0),P(a1),P(b1),P(b0),UP,WHI)}}}
/* ---- helpers for plaza furniture ---- */
const lane=(x,z)=>{const u=x-D0[0],v=z-D0[1],a=TT[0]*u+TT[1]*v,c=EN[0]*u+EN[1]*v;return Math.abs(a)<6&&c>-1&&c<36};
const oK=(x,z,m=.3)=>free0(x,z)&&!lane(x,z);
const insideP=(x,z)=>{let c=false;for(let i=0,j=np-1;i<np;j=i++){const a=poly[i],q=poly[j];if((a[1]>z)!==(q[1]>z)&&x<(q[0]-a[0])*(z-a[1])/(q[1]-a[1])+a[0])c=!c}return c};
const distPoly=(x,z)=>{let m=1e9;for(let i=0;i<np;i++){const a=poly[i],q=poly[(i+1)%np];m=Math.min(m,segDist(x,z,[a[0],a[1],q[0],q[1]])[0])}return m};
const yAt=(a,c)=>{const p=LF(a,c);return Y(p[0],p[1])};
const rail=(pts,h=1.02)=>{for(let i=0;i<pts.length;i++){const p=pts[i],y=Y(p[0],p[1]);box(Gr,p[0],y-.05,p[1],.06,h+.05,.06,STL)}for(let i=0;i+1<pts.length;i++){const p=pts[i],q=pts[i+1],y0=Y(p[0],p[1]),y1=Y(q[0],q[1]),L=Math.hypot(q[0]-p[0],q[1]-p[1])||1,hn=[(q[1]-p[1])/L,0,-(q[0]-p[0])/L];for(const hh of[h,h*.55]){Qs(Gr,[p[0],y0+hh,p[1]],[p[0],y0+hh+.05,p[1]],[q[0],y1+hh+.05,q[1]],[q[0],y1+hh,q[1]],hn,STL)}}};
/* ---- broad curved steps with stone nosings, two rails each side ---- */
{const K=8,H=12.4,bow=a=>1.9*(1-Math.pow(a/H,2));
 for(let k=0;k<K;k++){const b0=7.6+k*.88;for(let a=-H;a<H-.01;a+=1){const a1=Math.min(a+1,H),p0=LF(a,b0+bow(a)),p1=LF(a1,b0+bow(a1)),p2=LF(a1,b0+.88+bow(a1)),p3=LF(a,b0+.88+bow(a));if(![p0,p1,p2,p3].every(q=>!rd(q[0],q[1],.3)&&free(q[0],q[1])))continue;
  const P=(q,o)=>[q[0],Y(q[0],q[1])+.07+o,q[1]];Qw(Gp,P(p0,0),P(p1,0),P(p2,0),P(p3,0),UP,C(k&1?'#f1ede2':'#e8e3d6'));
  /* nosing lip on the downhill edge, with its shadowed face */
  const l0=LF(a,b0+bow(a)+.62),l1=LF(a1,b0+bow(a1)+.62);Qs(Gr,[p3[0],Y(p3[0],p3[1])+.07,p3[1]],[p3[0],Y(p3[0],p3[1])+.24,p3[1]],[p2[0],Y(p2[0],p2[1])+.24,p2[1]],[p2[0],Y(p2[0],p2[1])+.07,p2[1]],[EN[0],0,EN[1]],C('#b9b09a'));
  Qs(Gr,[p3[0],Y(p3[0],p3[1])+.24,p3[1]],[l0[0],Y(l0[0],l0[1])+.24,l0[1]],[l1[0],Y(l1[0],l1[1])+.24,l1[1]],[p2[0],Y(p2[0],p2[1])+.24,p2[1]],UP,C('#ddd6c2'))}}
 for(const s of[-1,1]){for(const a of[H-.1,6.4]){const pts=[];for(let k=0;k<=K;k++){const aa=a*s,p=LF(aa,7.6+k*.88+bow(aa));pts.push(p)}if(pts.every(q=>free0(q[0],q[1])))rail(pts)}}
 /* ramps along both sides, with rails */
 for(const s of[-1,1]){const lo=[],hi=[];for(let b2=6.6;b2<=15.6;b2+=1.5){lo.push(LF(s*12.9,b2));hi.push(LF(s*16.1,b2))}if(lo.every(q=>free0(q[0],q[1]))&&hi.every(q=>free0(q[0],q[1]))){for(let i=0;i+1<lo.length;i++){const P=q=>[q[0],Y(q[0],q[1])+.07,q[1]];Qw(Gp,P(lo[i]),P(hi[i]),P(hi[i+1]),P(lo[i+1]),UP,C('#d9d3c3'))}rail(lo);rail(hi)}}}
/* ---- terraced planters with grasses ---- */
const tufts=[];
{const beds=[[-31,-18,4.4,7.8,.55],[-31,-21,8.2,10.9,.95],[18,31,4.4,7.8,.55],[21,31,8.2,10.9,.95],[-23,-17.5,13.8,15.6,.55],[17.5,23,13.8,15.6,.55],[-5.5,-2.4,19,25,.5],[2.4,5.5,19,25,.5]];
 for(const[a0,a1,b0,b1,h]of beds){const c=[LF(a0,b0),LF(a1,b0),LF(a1,b1),LF(a0,b1)];if(!c.every(q=>oK(q[0],q[1])&&distPoly(q[0],q[1])>2.2&&!insideP(q[0],q[1])))continue;const top=Math.max(...c.map(q=>Y(q[0],q[1])))+h;
  for(let i=0;i<4;i++){const p=c[i],q=c[(i+1)%4],dx=q[0]-p[0],dz=q[1]-p[1],L=Math.hypot(dx,dz),hn=[dz/L,0,-dx/L];const s=(i===0||i===2)?1:1;const o=[(i%2?1:1)*0,0,0];Qs(Gr,[p[0],Y(p[0],p[1])-.35,p[1]],[p[0],top,p[1]],[q[0],top,q[1]],[q[0],Y(q[0],q[1])-.35,q[1]],((p[0]+q[0])/2-(c[0][0]+c[2][0])/2)*hn[0]+((p[1]+q[1])/2-(c[0][1]+c[2][1])/2)*hn[2]>=0?hn:[-hn[0],0,-hn[2]],C('#c9bc9b'));Qs(Gr,[p[0],top,p[1]],[p[0]+(c[0][0]+c[2][0]-2*p[0])*.03,top,p[1]+(c[0][1]+c[2][1]-2*p[1])*.03],[q[0]+(c[0][0]+c[2][0]-2*q[0])*.03,top,q[1]+(c[0][1]+c[2][1]-2*q[1])*.03],[q[0],top,q[1]],UP,C('#ddd2b4'))}
  Qs(Gr,[c[0][0],top-.12,c[0][1]],[c[1][0],top-.12,c[1][1]],[c[2][0],top-.12,c[2][1]],[c[3][0],top-.12,c[3][1]],UP,C('#4a3a2c'));
  const area=Math.hypot(a1-a0,0)*(b1-b0),n=Math.round(area*.9);for(let k=0;k<n;k++){const p=LF(lerp(a0+.5,a1-.5,R()),lerp(b0+.5,b1-.5,R()));tufts.push([p[0],top-.12,p[1],.45+R()*.6])}}}
{const cols=['#8d9a4c','#a9b062','#6f8c42','#c9b57d','#b9a368','#7f9a6b'].map(C);for(const[x,y,z,h]of tufts){const col=cols[R()*cols.length|0];for(let k=0;k<6;k++){const a=R()*TAU,l=.25+R()*.3,w=.045;Gq.tri([x+Math.cos(a)*.04-w,y,z+Math.sin(a)*.04],[x+Math.cos(a)*.04+w,y,z+Math.sin(a)*.04],[x+Math.cos(a)*(.04+l)+Math.sin(a)*.02,y+h*(.75+R()*.35),z+Math.sin(a)*(.04+l)],UP,col)}}}
/* ---- light poles, bollards, bike racks, totems, ticket windows, queue rails, people ---- */
const heads=[],glows=[];
{const spots=[];for(let i=0;i<NS;i+=1){const p=S[i];if(!isGl(i)||p.s%1e9<0)continue;spots.push(p)}
 let last=-99;const poles=[];for(const p of S){const g=p.nx*EN[0]+p.nz*EN[1];if(g<.3)continue;if(p.s-last<16.5)continue;const x=p.x+p.nx*12,z=p.z+p.nz*12;if(!oK(x,z)||distPoly(x,z)<3)continue;{const u=x-D0[0],v=z-D0[1],a=TT[0]*u+TT[1]*v,c=EN[0]*u+EN[1]*v;if(Math.abs(a)<19&&c>4&&c<18)continue}poles.push([x,z]);last=p.s}
 last=-99;for(const p of S){if(p.nx*EN[0]+p.nz*EN[1]>=.3||p.s-last<30)continue;const x=p.x+p.nx*3.4,z=p.z+p.nz*3.4;if(!free0(x,z,.6)||rd(x,z,1)||distPoly(x,z)<2.2)continue;poles.push([x,z]);last=p.s}
 for(const[x,z]of poles){const y=Y(x,z),rt=Math.atan2(EN[1],EN[0]);cyl(Gr,x,y-.2,z,.17,.1,12.2,C('#55595d'),8);box(Gr,x,y-.2,z,.5,.5,.5,C('#3d4043'));for(const s of[-1,1]){const hx=x+s*Math.cos(rt+PI/2)*1.1,hz=z+s*Math.sin(rt+PI/2)*1.1;box(Gr,(x+hx)/2,y+12.05,(z+hz)/2,1.1,.1,.1,C('#55595d'),rt+PI/2);box(Gr,hx,y+11.8,hz,.7,.2,.4,C('#2d3033'),rt+PI/2);box(Gn,hx,y+11.74,hz,.55,.05,.3,C('#fff3d6'),rt+PI/2)}glows.push([x,y+.14,z])}}
for(const[x,y,z]of glows)Qs(Gk,[x-7,y,z-7],[x-7,y,z+7],[x+7,y,z+7],[x+7,y,z-7],UP,WHI,0,1,0,1);
/* bollards on the plaza edge */
{let last=-99;for(const p of S){const g=p.nx*EN[0]+p.nz*EN[1];if(g<.35||p.s-last<3.4)continue;const d=4.2+19*Math.pow(clamp((g-.25)/.65,0,1),1.2)+.7,x=p.x+p.nx*d,z=p.z+p.nz*d;if(!oK(x,z,.7)||Math.abs(TT[0]*(x-D0[0])+TT[1]*(z-D0[1]))<8)continue;const y=Y(x,z);cyl(Gr,x,y-.05,z,.11,.11,.95,C('#3a3d40'),8);cyl(Gr,x,y+.7,z,.115,.115,.07,C('#c9ccce'),8);last=p.s}}
/* bike racks */
for(const[a,c]of[[-40,12],[-40,16],[38,13],[38,17]]){for(let k=0;k<7;k++){const p=LF(a+k*.9,c);if(!oK(p[0],p[1],.5)||distPoly(p[0],p[1])<2)continue;const y=Y(p[0],p[1]),rt=Math.atan2(TT[1],TT[0]);box(Gr,p[0],y,p[1],.05,.85,.5,STL,rt);box(Gr,p[0],y+.8,p[1],.05,.05,.5,STL,rt)}}
/* ticket pavilion: windows, canopy, queue rails */
{const base=[-37,15];const p0=LF(base[0],base[1]),rt=Math.atan2(TT[1],TT[0]);const ok=[0,1].every(i=>{const q=LF(base[0]+i*11,base[1]);return oK(q[0],q[1],1)&&distPoly(q[0],q[1])>3});if(ok){const y=Y(p0[0],p0[1]),c=LF(base[0]+5.5,base[1]);box(Gr,c[0],y,c[1],11,3.3,2.6,C('#cfc4a6'),rt);box(Gr,c[0]+EN[0]*.2,y+3.3,c[1]+EN[1]*.2,12,.22,3.4,C('#34373a'),rt);
  for(let k=0;k<4;k++){const q=LF(base[0]+1.6+k*2.6,base[1]+1.32);Qs(Gt,[q[0]-TT[0]*.9,y+1.05,q[1]-TT[1]*.9],[q[0]-TT[0]*.9,y+2.5,q[1]-TT[1]*.9],[q[0]+TT[0]*.9,y+2.5,q[1]+TT[1]*.9],[q[0]+TT[0]*.9,y+1.05,q[1]+TT[1]*.9],[EN[0],0,EN[1]],WHI,0,1,0,1)}
  const bel=[];for(let r=0;r<4;r++){const a=base[0]+1+r*2.8;bel.push(LF(a,base[1]+4.2),LF(a,base[1]+8.2),LF(a+1.4,base[1]+8.2),LF(a+1.4,base[1]+4.2))}
  for(const q of bel)if(oK(q[0],q[1],.5)){const y2=Y(q[0],q[1]);cyl(Gr,q[0],y2,q[1],.045,.045,1,STL,6);cyl(Gr,q[0],y2,q[1],.16,.16,.04,C('#2d3033'),8)}
  for(let r=0;r<4;r++){const a=base[0]+1+r*2.8,q0=LF(a,base[1]+4.2),q1=LF(a,base[1]+8.2),q2=LF(a+1.4,base[1]+8.2),q3=LF(a+1.4,base[1]+4.2);for(const[u,v]of[[q0,q1],[q1,q2],[q2,q3]]){if(![u,v].every(q=>oK(q[0],q[1],.5)))continue;const L=Math.hypot(v[0]-u[0],v[1]-u[1]),hn=[(v[1]-u[1])/L,0,-(v[0]-u[0])/L],y0=Y(u[0],u[1]),y1=Y(v[0],v[1]);Qs(Gr,[u[0],y0+.82,u[1]],[u[0],y0+.94,u[1]],[v[0],y1+.94,v[1]],[v[0],y1+.82,v[1]],hn,C('#1d2c52'))}}}}
/* people: a few small groups on the plaza */
{const sk=['#f0c8a4','#d9a27c','#b57b52','#8a5a3a','#5f3d28'].map(C),sh=['#bf5700','#ffffff','#bf5700','#2d3f5e','#d8d4c8','#333','#7a1f1f','#ffffff'].map(C),pt=['#2d3f5e','#3a3a3d','#6b6a62','#1e2330','#8c7b5e'].map(C),bp=C('#26282b');let n=0,guard=0;const placed=[];
 const person=(p,ro)=>{const y=Y(p[0],p[1])+.04,hh=1.55+R()*.35,c=sh[R()*sh.length|0],k=sk[R()*sk.length|0],q=pt[R()*pt.length|0],fx=-Math.sin(ro),fz=Math.cos(ro);
  for(const s of[-1,1])box(Gr,p[0]+Math.cos(ro)*s*.09,y,p[1]+Math.sin(ro)*s*.09,.14,hh*.5,.16,q,ro);box(Gr,p[0],y+hh*.5,p[1],.4,hh*.33,.24,c,ro);box(Gr,p[0],y+hh*.83,p[1],.2,.2,.2,k,ro);box(Gr,p[0]+fx*.1,y+hh*.86,p[1]+fz*.1,.14,.04,.05,C('#7a5a46'),ro);box(Gr,p[0],y+hh*.99,p[1],.22,.08,.22,C(R()<.5?'#2b1b12':'#6b4423'),ro);if(R()<.4)box(Gr,p[0]-fx*.17,y+hh*.52,p[1]-fz*.17,.3,.4,.12,bp,ro)};
 while(n<58&&guard++<2500){const p=LF((R()-.5)*92,6+R()*36);if(!oK(p[0],p[1],.7)||distPoly(p[0],p[1])<3.5||insideP(p[0],p[1])||placed.some(q=>Math.hypot(q[0]-p[0],q[1]-p[1])<3.6))continue;placed.push(p);
  const toB=Math.atan2(EN[0],-EN[1]),ro=R()<.55?toB+(R()-.5)*1.6:R()*TAU;person(p,ro);n++;
  if(R()<.35){const q=[p[0]+Math.cos(ro)*.85,p[1]+Math.sin(ro)*.85];if(oK(q[0],q[1],.7)&&!insideP(q[0],q[1])){person(q,ro+PI+(R()-.5)*.8);n++}}}}
/* totems and a wayfinding kiosk */
const mkTex=(w,h,fn)=>canvas(w,h,fn);
const totT=mkTex(128,512,(g,w,h)=>{g.fillStyle='#17181a';g.fillRect(0,0,w,h);g.fillStyle='#c9cdd0';g.font='800 30px "Public Sans",Arial,sans-serif';g.textAlign='center';g.textBaseline='middle';['MOODY','CENTER'].forEach((t,i)=>g.fillText(t,w/2,44+i*34));g.fillStyle='#4a4d50';g.fillRect(14,110,w-28,2);g.font='700 17px "Public Sans",Arial,sans-serif';g.fillStyle='#e6e1d3';['TICKETS','EVENTS','PARKING','FOOD','RESTROOMS','GATES'].forEach((t,i)=>{g.fillText(t,w/2,150+i*46);g.fillStyle='#4a4d50';g.fillRect(24,172+i*46,w-48,1);g.fillStyle='#e6e1d3'})});
const totM=new T.MeshBasicMaterial({map:totT,color:'#cfd1d2'});
for(const[a,c]of[[-7.5,16.8],[7.5,16.8],[-27,26],[27,26],[-42,6.5],[42,8]]){const p=LF(a,c);if(!oK(p[0],p[1],.6)||distPoly(p[0],p[1])<2.5)continue;const y=Y(p[0],p[1]),rt=Math.atan2(TT[1],TT[0]);box(Gr,p[0],y-.1,p[1],.75,3.6,.38,C('#1a1b1d'),rt);const m=new T.Mesh(new T.PlaneGeometry(.62,3.3),totM);m.position.set(p[0]+EN[0]*.2,y+1.75,p[1]+EN[1]*.2);m.rotation.y=Math.atan2(EN[0],EN[1]);scene.add(m)}
/* ---- big plain lettering: sign on the fin band, and the roof ---- */
const FF='"Public Sans",Arial Narrow,Arial,sans-serif';
if(signAt){const t=mkTex(1024,400,(g,w,h)=>{g.fillStyle='#101113';g.fillRect(0,0,w,h);g.fillStyle='#f4f2ec';g.textAlign='center';g.textBaseline='middle';g.font=`800 205px ${FF}`;g.fillText('MOODY',w/2,125,w-90);g.font=`400 150px ${FF}`;g.fillText('CENTER',w/2,300,w-200)}),m=new T.Mesh(new T.PlaneGeometry(11,4.3),new T.MeshBasicMaterial({map:t,color:'#e8e8e8',polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2}));m.position.set(signAt.x,signAt.y-.15,signAt.z);m.rotation.y=signAt.rot;scene.add(m)}
{const t=mkTex(2048,1024,(g,w,h)=>{g.clearRect(0,0,w,h);g.textAlign='center';g.textBaseline='middle';g.fillStyle='#4b4f53';g.font=`800 440px ${FF}`;g.fillText('MOODY',w/2,300,w-120);g.fillStyle='#6a6e72';g.font=`300 380px ${FF}`;g.fillText('CENTER',w/2,700,w-200);g.fillStyle='#8a5a2b';g.font=`700 84px ${FF}`;g.fillText('AT THE UNIVERSITY OF TEXAS',w/2,935,w-250)}),sz=AP*.95,m=new T.Mesh(new T.PlaneGeometry(sz,sz/2),new T.MeshLambertMaterial({map:t,transparent:true,polygonOffset:true,polygonOffsetFactor:-3,polygonOffsetUnits:-3,depthWrite:false}));
 m.position.set(cx,TOP+.06,cz);m.rotation.x=-PI/2;m.renderOrder=2;scene.add(m)}
/* ---- textures and materials ---- */
const woodT=(lit)=>rep(canvas(256,256,(g,w,h)=>{g.fillStyle=lit?'#000':'#b9793d';g.fillRect(0,0,w,h);const base=['#c0823f','#b4743a','#c88b4b','#ad6e35'];for(let py=0;py<2;py++)for(let px=0;px<2;px++){const x0=px*128,y0=py*128;g.fillStyle=lit?['#8a8a8a','#777','#9a9a9a','#6a6a6a'][(px+py*2+(px^py))%4]:base[(px+py*2+(px^py))%4];g.fillRect(x0,y0,128,128);for(let i=0;i<8;i++){g.fillStyle=lit?`rgba(0,0,0,${.1+((i*37)%7)/40})`:`rgba(${60+i*4},30,5,${.05+((i*37)%7)/70})`;g.fillRect(x0+i*16,y0,15,128);g.fillStyle=lit?'rgba(0,0,0,.6)':'rgba(60,28,6,.4)';g.fillRect(x0+i*16+15,y0,1,128)}}g.fillStyle=lit?'#000':'rgba(40,18,4,.8)';g.fillRect(0,0,w,3);g.fillRect(0,126,w,4);g.fillRect(0,0,3,h);g.fillRect(126,0,4,h);if(lit){g.fillStyle='#fff';for(const[x,y]of[[64,64],[192,64],[64,192],[192,192]]){g.beginPath();g.arc(x,y,5,0,7);g.fill()}}}));
const stoneT=rep(canvas(256,256,(g,w,h)=>{g.fillStyle='#d6c9a8';g.fillRect(0,0,w,h);const cs=['#d9cdad','#cfc19d','#dcd0b3','#c8baa0','#d3c6a4'];for(let r=0;r<8;r++){let x=-((r*53)%90);while(x<w){const bw=70+((x*7+r*31)%60);g.fillStyle=cs[(r*3+((x+99)|0))%5<0?0:Math.abs((r*3+Math.floor(x/10)))%5];g.fillRect(x+1,r*32+1,bw-2,30);x+=bw}g.fillStyle='rgba(70,55,30,.35)';g.fillRect(0,r*32,w,1.5)}for(let i=0;i<260;i++){g.fillStyle=`rgba(90,70,40,${.04+(i%5)*.01})`;g.fillRect((i*47)%w,(i*29)%h,2,1)}}));
const slatT=rep(canvas(128,256,(g,w,h)=>{g.fillStyle='#2b211a';g.fillRect(0,0,w,h);for(let x=0;x<w;x+=12){g.fillStyle=x%24?'#5d4836':'#4d3b2c';g.fillRect(x+1,0,8,h);g.fillStyle='rgba(255,230,190,.12)';g.fillRect(x+1,0,2,h)}}));
const paveT=rep(canvas(256,256,(g,w,h)=>{g.fillStyle='#cfc9bb';g.fillRect(0,0,w,h);for(let y=0;y<2;y++)for(let x=0;x<2;x++){g.fillStyle=(x+y)&1?'#d4cebf':'#c9c3b4';g.fillRect(x*128+2,y*128+2,124,124)}g.fillStyle='rgba(80,72,58,.5)';g.fillRect(0,0,w,2);g.fillRect(0,0,2,h);g.fillRect(126,0,4,h);g.fillRect(0,126,w,4);g.fillStyle='#b2a88e';g.fillRect(0,60,w,8);for(let i=0;i<200;i++){g.fillStyle=`rgba(90,82,66,${.05+(i%4)*.02})`;g.fillRect((i*37)%w,(i*53)%h,2,2)}}));
const interior=(g,w,h,glow)=>{const q=g.createLinearGradient(0,0,0,h);if(glow){q.addColorStop(0,'#2a1608');q.addColorStop(.35,'#ffb066');q.addColorStop(.7,'#ffcf8c');q.addColorStop(1,'#a8682c');g.fillStyle='#000';g.fillRect(0,0,w,h);g.fillStyle=q;g.fillRect(0,h*.1,w,h*.8)}else{q.addColorStop(0,'#6f8798');q.addColorStop(.5,'#3c4b57');q.addColorStop(1,'#2a333b');g.fillStyle=q;g.fillRect(0,0,w,h);g.fillStyle='rgba(120,70,30,.5)';g.fillRect(0,h*.14,w,h*.4);g.fillStyle='rgba(150,100,50,.35)';g.fillRect(0,h*.56,w,h*.3)}
 g.fillStyle=glow?'rgba(60,25,5,.75)':'rgba(15,12,10,.7)';for(const[x,y,ww,hh]of[[10,.5,12,.34],[44,.52,10,.3],[70,.55,14,.28],[100,.5,9,.34],[28,.62,8,.2]])g.fillRect(x/128*w,y*h,ww/128*w,hh*h);
 g.fillStyle=glow?'rgba(255,240,200,.85)':'rgba(255,230,180,.3)';for(let i=0;i<5;i++)g.fillRect(i*w/5+4,h*.17,w/5-10,3);
 g.fillStyle=glow?'#000':'#25201c';g.fillRect(0,0,3,h);g.fillRect(w/2-1.5,0,3,h);g.fillRect(w-3,0,3,h);for(const y of[.3,.62])g.fillRect(0,y*h,w,3)};
const glT=(glow)=>canvas(128,512,(g,w,h)=>interior(g,w,h,glow));
const doorT=(glow)=>canvas(256,128,(g,w,h)=>{g.fillStyle='#1b1816';g.fillRect(0,0,w,h);for(let i=0;i<6;i++){const x=6+i*41;g.fillStyle=glow?'#ffcf8c':'#7a5a3a';g.fillRect(x,22,35,100);g.fillStyle='#1b1816';g.fillRect(x+16,22,3,100);g.fillStyle='#c9ccce';g.fillRect(x+12,70,2,16);g.fillRect(x+21,70,2,16)}g.fillStyle=glow?'#ffcf8c':'#5b4a3b';for(let i=0;i<12;i++)g.fillRect(4+i*20,3,16,14)});
const dockT=canvas(128,128,(g,w,h)=>{g.fillStyle='#2a2d30';g.fillRect(0,0,w,h);for(let y=0;y<h;y+=9){g.fillStyle=y%18?'#3a3e42':'#34383c';g.fillRect(0,y,w,8)}g.fillStyle='#e0b31f';g.fillRect(0,h-8,w,8)});
const tixT=canvas(128,160,(g,w,h)=>{g.fillStyle='#101214';g.fillRect(0,0,w,h);g.fillStyle='#4f6575';g.fillRect(8,8,w-16,h-30);g.fillStyle='rgba(255,255,255,.18)';g.fillRect(8,8,w-16,20);g.fillStyle='#f1eee6';g.font='700 14px Arial';g.textAlign='center';g.fillText('TICKETS',w/2,h-8)});
const lm=(map,em)=>new T.MeshLambertMaterial({map,vertexColors:true,side:T.DoubleSide,emissive:em||'#000'});
const add=(G,m,cast=true)=>addG(G,m,cast);
const additive=(map,color,polyOff=-2)=>new T.MeshBasicMaterial({map,color,transparent:true,opacity:0,blending:T.AdditiveBlending,depthWrite:false,side:T.DoubleSide,polygonOffset:true,polygonOffsetFactor:polyOff,polygonOffsetUnits:polyOff});
const night=(geo,mat)=>{const o=new T.Mesh(geo,mat);o.frustumCulled=false;o.visible=false;o.renderOrder=3;scene.add(o);NIGHTFX.push({o,m:mat});return o};
add(Gr,mats.r);add(Gl,lm(stoneT));add(Gb,lm(slatT,'#120d08'));add(Gp,lm(paveT),false);
{const gs=Gs.build(),wm=lm(rep(woodT(false)),'#4d2a10'),m=new T.Mesh(gs,wm);m.castShadow=false;scene.add(m);night(gs,additive(woodT(true),'#e08a3a'))}
{const gg=Gg.build(),m=new T.Mesh(gg,lm(rep(glT(false)),'#0c1218'));scene.add(m);const gm=additive(glT(true),'#ffa54d',-3);night(gg,gm)}
if(Gc.p.length){const gc=Gc.build(),m=new T.Mesh(gc,new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide,emissive:'#150a04'}));scene.add(m);night(gc,new T.MeshBasicMaterial({color:'#8a4210',transparent:true,opacity:1,blending:T.AdditiveBlending,depthWrite:false,side:T.DoubleSide,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2}))}
{const gd=Gd.build(),m=new T.Mesh(gd,new T.MeshBasicMaterial({map:doorT(false),color:'#9a9a9a',side:T.DoubleSide,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2}));scene.add(m);night(gd,additive(doorT(true),'#ffa54d',-4))}
if(Gdk.p.length){const m=new T.Mesh(Gdk.build(),new T.MeshLambertMaterial({map:dockT,side:T.DoubleSide,vertexColors:true}));scene.add(m)}
if(Gt.p.length){const m=new T.Mesh(Gt.build(),new T.MeshBasicMaterial({map:tixT,side:T.DoubleSide,color:'#bbbbbb'}));scene.add(m)}
{const m=new T.Mesh(Gk.build(),new T.MeshBasicMaterial({map:(()=>{const t=canvas(64,64,(g,w,h)=>{const q=g.createRadialGradient(32,32,0,32,32,32);q.addColorStop(0,'rgba(255,255,255,.9)');q.addColorStop(.35,'rgba(255,255,255,.35)');q.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=q;g.fillRect(0,0,w,h)});t.colorSpace=T.NoColorSpace;return t})(),color:'#ffb35c',transparent:true,opacity:0,blending:T.AdditiveBlending,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-4,polygonOffsetUnits:-4}));m.frustumCulled=false;m.visible=false;m.renderOrder=3;scene.add(m);NIGHTFX.push({o:m,m:m.material})}
if(Gn.p.length){const m=new T.Mesh(Gn.build(),new T.MeshBasicMaterial({color:'#fff3d6'}));m.visible=false;scene.add(m);NIGHTFX.push({o:m,m:m.material})}
if(Gq.p.length)add(Gq,mats.r,false);
MDY.built=true;MDY.stats={rmin,AP,TOP,tufts:tufts.length,glows:glows.length,samples:NS,glass:glassRuns.length,gl:S.map((p,i)=>isGl(i)?[Math.round(p.x),Math.round(p.z),+p.top.toFixed(1),+p.sf.toFixed(1),+p.gy.toFixed(1)]:null).filter(Boolean).slice(0,40),en:EN};
}catch(e){console.error('moody',e)}
