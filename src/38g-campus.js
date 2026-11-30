/* ---------- 38g: main-campus signature features (audit in data-prep/campus-fronts.md) ----------
   Garrison terra-cotta cattle brands, Goldsmith and Welch courtyard arcades, Sutton arcade and terra-cotta frieze,
   Texas Memorial Museum portico, Littlefield House porch, and rooftop mechanical penthouses on the tall flat-roofed towers.
   Everything is attached flush to a wall; outward normal of edge a->c is ((c.z-a.z)/L, -(c.x-a.x)/L). Plain geometry only, no lettering or logos. */
{
const CH=new Map(),cg=(x,z)=>{const k=Math.floor(x/250)+'|'+Math.floor(z/250);return CH.get(k)||CH.set(k,new Geo()).get(k)};
const col=h=>C(h),LIME=col('#eadfc4'),LIME2=col('#d6c9a6'),TC=col('#c0623f'),TC2=col('#a9532f'),DKS=col('#2b3238'),WHT=col('#f1ece0'),MECH=col('#8d9296'),MECH2=col('#b5b9bb');
const bf=k=>blds.find(b=>b.code===k||b.name===k);
const topOf=b=>{const whole=b.tiles.length===1&&Math.abs(areaOf(b.tiles[0].ov[0]))>areaOf(b.poly)*.92&&!b.tiers.length;return whole?b.tiles[0].e:b.roof};
const edges=b=>b.poly.map((a,i)=>{const c=b.poly[(i+1)%b.poly.length],L=Math.hypot(c[0]-a[0],c[1]-a[1]);if(L<3)return null;return{a,c,L,ux:(c[0]-a[0])/L,uz:(c[1]-a[1])/L,nx:(c[1]-a[1])/L,nz:-(c[0]-a[0])/L,mx:(a[0]+c[0])/2,mz:(a[1]+c[1])/2,rot:Math.atan2(c[1]-a[1],c[0]-a[0])}}).filter(Boolean);
const wp=(e,u,d)=>[e.mx+e.ux*u+e.nx*d,e.mz+e.uz*u+e.nz*d];
const openE=e=>free(e.mx+e.nx*2.5,e.mz+e.nz*2.5);
/* courtyard wall: free just outside, but another wall of the same building within 18 m straight out */
const courtE=(b,e)=>openE(e)&&[6,9,12,15,18].some(d=>insideP(b.poly,e.mx+e.nx*d,e.mz+e.nz*d));
/* the wall the mapped path reaches (same rule as 39d), else the longest open wall */
const frontE=b=>{const t=targets[b.code];if(t&&t.b===b&&t.n&&typeof segOf==='function'){const s=segOf(b,t.n.x,t.n.z);if(s&&s.L>=7)return{mx:s.px,mz:s.pz,ux:(s.b[0]-s.a[0])/s.L,uz:(s.b[1]-s.a[1])/s.L,nx:s.n[0],nz:s.n[1],L:s.L,rot:Math.atan2(s.b[1]-s.a[1],s.b[0]-s.a[0])}}let best=null;for(const e of edges(b))if(e.L>=10&&openE(e)&&(!best||e.L>best.L))best=e;return best};
/* a run of round-ish arches in front of a wall: piers, stepped arch heads, lintel band */
function arcade(G,e,u0,u1,o){const{H=4.4,span=4.4,pier=.7,dep=1.3,c=LIME,c2=LIME2,band=null}=o||{};const n=Math.max(1,Math.round((u1-u0)/span)),sp=(u1-u0)/n;
  for(let k=0;k<=n;k++){const u=u0+k*sp,p=wp(e,u,dep/2),y=Y(p[0]+e.nx*1.5,p[1]+e.nz*1.5);if(!free(p[0]+e.nx*1.2,p[1]+e.nz*1.2))continue;box(G,p[0],y,p[1],pier,H,dep,c,e.rot)}
  for(let k=0;k<n;k++){const u=u0+(k+.5)*sp,p=wp(e,u,dep/2),y=Y(p[0]+e.nx*1.5,p[1]+e.nz*1.5);if(!free(p[0]+e.nx*1.2,p[1]+e.nz*1.2))continue;
    const r=(sp-pier)/2;for(let s=0;s<3;s++){const ww=Math.max(.5,sp-pier-s*r*.7);box(G,p[0],y+H-.3+s*.42,p[1],ww,.42,dep,c,e.rot)}
    box(G,p[0],y+H+1.2,p[1],sp-pier+.2,.5,dep,c2,e.rot)}
  const m=wp(e,(u0+u1)/2,dep/2),ym=Y(m[0]+e.nx*1.5,m[1]+e.nz*1.5);box(G,m[0],ym+H+1.7,m[1],u1-u0+pier,.6,dep+.3,band||c2,e.rot);
  /* darker shadow behind the openings */const b0=wp(e,(u0+u1)/2,.06);box(G,b0[0],ym,b0[1],u1-u0,H,.1,DKS,e.rot)}

/* ================= Garrison Hall (1926, Herbert Greene): 32 terra-cotta cattle brands in the upper wall, longhorn skulls flanking the entrance ================= */
{const b=bf('GAR');if(b){const top=topOf(b),E=edges(b).filter(e=>e.L>=14&&openE(e)).sort((p,q)=>q.L-p.L).slice(0,4),tot=E.reduce((s,e)=>s+e.L,0);let placed=0;
  for(const e of E){const n=Math.max(2,Math.round(32*e.L/tot));for(let k=0;k<n&&placed<32;k++){const u=((k+.5)/n-.5)*(e.L-6),p=wp(e,u,.08),y=Y(p[0]+e.nx*2,p[1]+e.nz*2),yy=Math.min(y+8.4,top-4.2);const G=cg(p[0],p[1]);
    box(G,p[0],yy,p[1],1,1,.16,(k+placed)%2?TC:TC2,e.rot);const q=wp(e,u,.2);box(G,q[0],yy+.22,q[1],.6,.12,.08,WHT,e.rot);box(G,q[0],yy+.2,q[1],.12,.6,.08,WHT,e.rot);placed++}}
  const f=frontE(b);if(f){for(const s of[-3.6,3.6]){const p=wp(f,s,.14),y=Y(p[0]+f.nx*2,p[1]+f.nz*2),G=cg(p[0],p[1]);box(G,p[0],y+4.4,p[1],1.3,1.5,.22,LIME,f.rot);box(G,p[0],y+5.35,p[1],.9,.65,.3,WHT,f.rot);const q=wp(f,s,.3);box(G,q[0],y+5.45,q[1],2.3,.14,.12,WHT,f.rot);box(G,q[0],y+5.3,q[1],.14,.45,.12,WHT,f.rot)}}}}

/* ================= Goldsmith Hall (1933, Paul Cret with Greene, LaRoche and Dahl) and Welch Hall: arched arcades on the courtyard walls ================= */
for(const[code,H,c]of[['GOL',4.6,col('#eadfc6')],['WEL',4.8,col('#e6dcc0')]]){const b=bf(code);if(!b)continue;let n=0;for(const e of edges(b)){if(e.L<9||!courtE(b,e)||n>=5)continue;const G=cg(e.mx,e.mz);arcade(G,e,-e.L/2+1.5,e.L/2-1.5,{H,span:4.4,c,band:c});n++}}

/* ================= Sutton Hall (1918, Cass Gilbert): terra-cotta frieze under the eaves and a three-bay arcade at the main entrance ================= */
{const b=bf('SUT');if(b){const top=topOf(b),f=frontE(b);if(f){const G=cg(f.mx,f.mz);arcade(G,f,-6.9,6.9,{H:5,span:4.6,c:LIME,band:col('#c96b44')});const p=wp(f,0,.14),y=Y(p[0]+f.nx*2,p[1]+f.nz*2);box(G,p[0],Math.min(y+13.4,top-3),p[1],Math.min(f.L-1,40),.8,.26,TC,f.rot);box(G,p[0],Math.min(y+14.2,top-2.2),p[1],Math.min(f.L-1,40),.25,.4,LIME,f.rot)}}}

/* ================= Texas Memorial Museum (1936-39, Greene, LaRoche and Dahl): limestone portico with four fluted piers and a carved panel above ================= */
{const b=bf('TMM');if(b){const f=frontE(b);if(f){const G=cg(f.mx,f.mz),W=Math.min(14,f.L-2),y=Y(...wp(f,3,2)),H=Math.min(8.5,b.roof-y-3);for(let k=0;k<4;k++){const u=(k/3-.5)*(W-1.4),p=wp(f,u,1.8);box(G,p[0],y,p[1],1.1,H,1.1,LIME,f.rot);for(const s of[-.3,0,.3]){const q=wp(f,u+s,2.4);box(G,q[0],y+.4,q[1],.06,H-.8,.06,LIME2,f.rot)}}
  const c=wp(f,0,1.2);box(G,c[0],y+H,c[1],W+1,.9,3.2,LIME,f.rot);box(G,c[0],y+H+.9,c[1],W+.4,.4,3.4,LIME2,f.rot);const r=wp(f,0,.3);box(G,r[0],y+H+1.3,r[1],W*.6,2.2,.2,LIME2,f.rot);for(let k=0;k<5;k++){const q=wp(f,(k-2)*W*.11,.45);box(G,q[0],y+H+1.7,q[1],.7,1.3,.12,col('#bfae86'),f.rot)}
  const st=wp(f,0,3.4);box(G,st[0],y-.45,st[1],W+1.2,.45,1.2,LIME2,f.rot)}}}

/* ================= Littlefield House (1894, Alfred Giles): wraparound-style front porch with turned posts ================= */
{const b=bf('LTH');if(b){const f=frontE(b);if(f){const G=cg(f.mx,f.mz),W=Math.min(12,f.L-1.5),y=Y(...wp(f,0,2.2)),H=3.2,c=wp(f,0,1.2);box(G,c[0],y-.5,c[1],W,.5,2.4,col('#cfc6b2'),f.rot);box(G,c[0],y+H,c[1],W+.4,.3,2.8,col('#6b4a3a'),f.rot);const n=Math.round(W/2);for(let k=0;k<=n;k++){const u=(k/n-.5)*(W-.4),p=wp(f,u,2.1);box(G,p[0],y,p[1],.22,H,.22,WHT,f.rot);if(k<n){const u2=u+W/n/2,r=wp(f,u2,2.15);box(G,r[0],y+.2,r[1],W/n-.25,.8,.06,WHT,f.rot)}}}}}

/* ================= rooftop mechanical penthouses: tall flat-roofed towers (ASE, ETC, PMA, PAT, JGB, ECJ) ================= */
for(const code of['ASE','ETC','PMA','PAT','JGB','ECJ']){const b=bf(code);if(!b)continue;const tp=b.tiers.at(-1);let ring=b.poly,y=b.roof;if(tp&&tp.s&&tp.s.length){let best=null,ba=0;for(const s of tp.s){const a=Math.abs(areaOf(s[0]));if(a>ba){ba=a;best=s[0]}}if(best){ring=best;y=tp.y1}}else if(b.tiles.length)continue;
  let mx=0,mz=0;for(const p of ring){mx+=p[0];mz+=p[1]}mx/=ring.length;mz/=ring.length;let L=0,rot=0;for(let i=0;i<ring.length;i++){const q=ring[(i+1)%ring.length],l=Math.hypot(q[0]-ring[i][0],q[1]-ring[i][1]);if(l>L){L=l;rot=Math.atan2(q[1]-ring[i][1],q[0]-ring[i][0])}}
  const c=Math.cos(rot),s=Math.sin(rot),ok=(a,d)=>insideP(ring,mx+a*c-d*s,mz+a*s+d*c),G=cg(mx,mz);
  if(![[5,3.4],[-5,3.4],[5,-3.4],[-5,-3.4]].every(([a,d])=>ok(a,d)))continue;
  box(G,mx,y,mz,9,3.2,6,MECH,rot);for(let k=0;k<6;k++)box(G,mx,y+.6+k*.4,mz,9.12,.1,6.12,MECH2,rot);
  if([[11,2],[-11,2],[11,-2],[-11,-2]].every(([a,d])=>ok(a,d))){const sx=mx+c*7.5,sz=mz+s*7.5;box(G,sx,y,sz,2.2,2.4,2.2,MECH2,rot);box(G,mx-c*7.5,y,mz-s*7.5,2.2,2.4,2.2,MECH2,rot)}
  /* exhaust stack */cyl(G,mx+c*2-s*1,y+3.2,mz+s*2+c*1,.35,.35,2.2,MECH2,8)}

for(const G of CH.values())addG(G,mats.r);
}
