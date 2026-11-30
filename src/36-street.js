/* ---------- podium decks (ECJ): straight concrete walls with parapets ---------- */
{const G=new Geo();for(const d of podia)d.p.forEach((a,i)=>{const b=d.p[(i+1)%d.p.length],L=Math.hypot(b[0]-a[0],b[1]-a[1]),n=Math.max(1,Math.ceil(L/3)),nx=(b[1]-a[1])/L,nz=-(b[0]-a[0])/L,rot=Math.atan2(b[1]-a[1],b[0]-a[0]);for(let k=0;k<n;k++){const t=(k+.5)/n,x=lerp(a[0],b[0],t)+nx*1.1,z=lerp(a[1],b[1],t)+nz*1.1,g=Y(x+nx*2.2,z+nz*2.2);if(d.y-g<.9)continue;if(decks.some(w=>w.big&&Math.hypot(w.p.at(-1)[0]-x,w.p.at(-1)[1]-z)<4)){box(G,x,g-2,z,L/n+.06,d.y-g+1.95,2.6,C('#cfc4b0'),rot);continue}box(G,x,g-2,z,L/n+.06,d.y-g+3.05,2.6,C('#cfc4b0'),rot);box(G,x,d.y+1.02,z,L/n+.06,.16,2.8,C('#e0d7c5'),rot)}});
 if(G.p.length){const m=new T.Mesh(G.build(),mats.r);m.castShadow=m.receiveShadow=true;scene.add(m)}}

/* ---------- roads near a point ---------- */
const streetCell=64,roadSegments=new Map(),crossingSegments=new Map();
let streetSegmentOrder=0;
for(const w of ways){
  if(w.cls!=='r'&&w.cls!=='x')continue;
  const grid=w.cls==='r'?roadSegments:crossingSegments;
  for(let i=0;i+1<w.p.length;i++){
    const [ax,az]=w.p[i],[bx,bz]=w.p[i+1];
    const left=Math.min(ax,bx),right=Math.max(ax,bx),top=Math.min(az,bz),bottom=Math.max(az,bz);
    const segment={w,points:[ax,az,bx,bz],left,right,top,bottom,order:streetSegmentOrder++};
    for(let col=Math.floor(left/streetCell);col<=Math.floor(right/streetCell);col++){
      for(let row=Math.floor(top/streetCell);row<=Math.floor(bottom/streetCell);row++){
        const key=col+'|'+row;
        if(!grid.has(key))grid.set(key,[]);
        grid.get(key).push(segment);
      }
    }
  }
}
function* streetSegmentsNear(grid,x,z,radius){
  const seen=new Set();
  const right=Math.floor((x+radius)/streetCell),bottom=Math.floor((z+radius)/streetCell);
  for(let col=Math.floor((x-radius)/streetCell);col<=right;col++){
    for(let row=Math.floor((z-radius)/streetCell);row<=bottom;row++){
      for(const s of grid.get(col+'|'+row)||[]){
        if(seen.has(s)||x+radius<s.left||x-radius>s.right||z+radius<s.top||z-radius>s.bottom)continue;
        seen.add(s);
        yield s;
      }
    }
  }
}
function roadNear(x,z,max=40,main=false){
  let best=null,distance=max,order=Infinity;
  for(const s of streetSegmentsNear(roadSegments,x,z,max)){
    const {w,points}=s;
    if(main&&(!w.name||w.w<8))continue;
    const [d,ex,ez]=segDist(x,z,points);
    if(!(d<distance||(best&&d===distance&&s.order<order)))continue;
    const dx=points[2]-points[0],dz=points[3]-points[1],length=Math.hypot(dx,dz)||1;
    best={w,d,ex,ez,tx:dx/length,tz:dz/length};
    distance=d;
    order=s.order;
  }
  return best;
}
function hasMappedCrossing(x,z){
  for(const s of streetSegmentsNear(crossingSegments,x,z,4)){
    if(segDist(x,z,s.points)[0]<4)return true;
  }
  return false;
}


/* ---------- crosswalks at every mapped crossing that has no drawn crossing path ---------- */
{const G=new Geo(),done=[];for(const q of xnodes){const x=q[1],z=q[2];if(done.some(p=>Math.hypot(p[0]-x,p[1]-z)<7))continue;if(hasMappedCrossing(x,z))continue;const r=roadNear(x,z,9);if(!r||r.w.w<6)continue;done.push([x,z]);const px=-r.tz,pz=r.tx,cx=x-r.ex,cz=z-r.ez,h=r.w.w/2;ribbon(G,[[cx-px*h,cz-pz*h],[cx+px*h,cz+pz*h]],3.2,WH,.16,1.3)}
 if(G.p.length){const m=new T.Mesh(G.build(),gmat(rep(canvas(64,64,(g,w,h)=>{g.fillStyle='#83868a';g.fillRect(0,0,w,h);g.fillStyle='#f3f1ea';g.fillRect(0,0,w,h*.5)})),9));m.receiveShadow=true;scene.add(m)}}

/* ---------- bus stops and signals ---------- */
const SIGH=[];
{const G=new Geo(),gl=new Geo();for(const q of stops){const r=roadNear(q[1],q[2],45);let x=q[1],z=q[2],nx=1,nz=0;if(r){const l=Math.hypot(r.ex,r.ez)||1;nx=r.ex/l;nz=r.ez/l;const need=r.w.w/2+1.6;if(r.d<need){x+=nx*(need-r.d);z+=nz*(need-r.d)}}if(!free(x,z))continue;const y=Y(x,z),rot=Math.atan2(nx,-nz)+Math.PI/2+Math.PI/2;const tx=-nz,tz=nx,a=Math.atan2(tz,tx);
  box(G,x+tx*2.6,y-.2,z+tz*2.6,.1,3.1,.1,C('#8b8f92'),a);box(G,x+tx*2.6,y+2.2,z+tz*2.6,.62,.8,.06,C('#1f5fa8'),a);box(G,x+tx*2.6,y+2.05,z+tz*2.6,.62,.14,.07,C('#ffffff'),a);
  const bx=x+nx*1.7,bz=z+nz*1.7;if(free(bx,bz)){const yb=Y(bx,bz);for(const e of[-1.6,1.6])box(G,bx+tx*e,yb-.2,bz+tz*e,.1,2.7,.1,C('#5c6166'),a);box(G,bx-nx*.35,yb+2.42,bz-nz*.35,4,.12,1.7,C('#b9591a'),a);box(gl,bx+nx*.25,yb+.5,bz+nz*.25,3.2,1.7,.05,C('#bcd3dc'),a);box(G,bx-nx*.1,yb+.42,bz-nz*.1,2.4,.08,.45,C('#8a6a4a'),a);for(const e of[-1,1])box(G,bx-nx*.1+tx*e,yb,bz-nz*.1+tz*e,.08,.42,.4,C('#5c6166'),a)}}
 for(const q of sigs){const r=roadNear(q[1],q[2],25);if(!r||r.w.w<9)continue;const l=Math.hypot(r.tx,r.tz),px=-r.tz/l,pz=r.tx/l,side=1;let h0=0,sx=0,sz=0;/* walk out from the road, then back from the corner, to the first spot off every street */for(const s of[1,-1]){for(const d of[1.2,2,3])for(const b of[0,2,4,6,9,12,-2,-4,-6,-9,-12]){const X=q[1]+px*s*(r.w.w/2+d)+r.tx*b,Z=q[2]+pz*s*(r.w.w/2+d)+r.tz*b;if(free(X,Z)&&!onRoadAt(X,Z,.4)){h0=s*(r.w.w/2+d);sx=X;sz=Z;break}if(h0)break}if(h0)break}if(!h0||!sx)continue;const h=Math.abs(h0),x=sx,z=sz;const y=Y(x,z),sg=Math.sign(h0),a=Math.atan2(pz,px);box(G,x,y-.2,z,.2,6,.2,C('#6a6e72'));box(G,x-px*sg*h*.5,y+5.5,z-pz*sg*h*.5,h,.14,.14,C('#6a6e72'),a);for(const k of[.45,.95]){const X=x-px*sg*h*k,Z=z-pz*sg*h*k;box(G,X,y+4.5,Z,.34,1,.3,C('#26241f'),a);SIGH.push([X,y+4.5,Z,a,Math.abs(r.tx)>Math.abs(r.tz)?0:1])}}
 const m=new T.Mesh(G.build(),mats.r);m.castShadow=true;m.frustumCulled=false;scene.add(m);const g2=new T.Mesh(gl.build(),new T.MeshLambertMaterial({vertexColors:true,transparent:true,opacity:.45,side:T.DoubleSide}));g2.frustumCulled=false;scene.add(g2)}

/* ---------- steel sculptures, simplified: red beams across from PMA, aluminium hulls by NHB ---------- */
{/* Clock Knot now stands at its mapped spot in 39-landmarks.js */
 /* Monochrome for Austin: about seventy aluminium canoes and small boats bursting from the end of a leaning column, 15 m tall */
 const nx=219.5,nz=-151,ny=Y(nx,nz),HB=new Geo(),hull=(L,W,H,sq,m,col)=>{const n=8,k=6,pt=(i,j)=>{const t=i/n,u=j/k*2-1,e=sq&&t>.5?1:Math.sin(Math.PI*clamp(t,.02,.98)),w=W*Math.pow(Math.max(.03,e),.6),sh=sq?0:.22*Math.pow(Math.abs(t*2-1),3);return V(u*w/2,-H*(1-u*u)*Math.pow(Math.max(.05,e),.35)+sh,(t-.5)*L).applyMatrix4(m)},c=C(col),tr=(a,b,d)=>{const q=b.clone().sub(a).cross(d.clone().sub(a)).normalize();HB.tri(a.toArray(),b.toArray(),d.toArray(),q.toArray(),c,[0,0],[0,0],[0,0])};for(let i=0;i<n;i++)for(let j=0;j<k;j++){const a=pt(i,j),b=pt(i+1,j),d=pt(i+1,j+1),e=pt(i,j+1);tr(a,b,d);tr(a,d,e)}};
 const tip=V(nx+2.6,ny+6.4,nz-1.7),XT=[];for(let i=0;i<70;i++){const g=i*2.39996,up=1-(i+.5)/70*1.6,rr=Math.sqrt(Math.max(0,1-up*up)),d=V(Math.cos(g)*rr+.35,up*.85+.25,Math.sin(g)*rr-.25).normalize(),sq=i%4===0,L=sq?3.4+R()*.7:4.5+R()*.9,W=sq?1.5:1.02,tan=V(R()-.5,R()-.5,R()-.5).cross(d).normalize(),mix=i%3===0?.15:.45+R()*.5,ax=d.clone().multiplyScalar(1-mix).addScaledVector(tan,mix).normalize(),o=tip.clone().addScaledVector(d,1.5+R()*3.1).addScaledVector(V(1.4,1.5,-.9),R()),zx=ax,xx=V(0,1,0).cross(zx).lengthSq()<.01?V(1,0,0):V(R()-.5,R()-.5,R()-.5).cross(zx).normalize(),yx=zx.clone().cross(xx).normalize(),m=new T.Matrix4().makeBasis(xx,yx,zx).setPosition(o),col=['#b9bec0','#a3aaad','#c9cdce','#949b9f','#aeb2ae'][i%5];hull(L,W,sq?.55:.44,sq,m,col);
  for(const t of[-.22,.05,.28])XT.push([new T.BoxGeometry(W*.92,.05,.16),m.clone().multiply(M(0,-.02,t*L)),'#7d8487']);const hw=V(W/2,0,0).applyMatrix4(m);XT.push(limb(V(W*.49,.0,-L*.3).applyMatrix4(m),V(W*.49,.0,L*.3).applyMatrix4(m),.03,.03,'#d3d6d6',4),limb(V(-W*.49,.0,-L*.3).applyMatrix4(m),V(-W*.49,.0,L*.3).applyMatrix4(m),.03,.03,'#d3d6d6',4))}
 const bm=new T.Mesh(HB.build(),new T.MeshPhongMaterial({vertexColors:true,side:T.DoubleSide,shininess:55,specular:'#8b9296'}));bm.castShadow=true;scene.add(bm);
 const Q=[limb(V(nx,ny-.4,nz),tip,.34,.24,'#80878a',12),[CYL(1.2,1.3,.3,18),M(nx,ny+.05,nz),'#8f928f']];for(let i=0;i<26;i++){const a=tip.clone().add(V(rnd(-3,3.6),rnd(-1,4.6),rnd(-3.4,2.8)));Q.push(limb(tip.clone().add(V(rnd(-.6,.6),rnd(0,1.5),rnd(-.6,.6))),a,.02,.015,'#6f767a',4))}Q.push(...XT);
 const w=new T.Mesh(mergeS(Q),new T.MeshPhongMaterial({vertexColors:true,shininess:60}));w.castShadow=true;scene.add(w)}

/* ---------- storefronts: every mapped business gets its own front and sign ---------- */
const BRAND={'Chipotle':'#5b2a1c','CAVA':'#e08a2c','7-Eleven':'#17663a','In-N-Out Burger':'#c8102e',"Raising Cane's":'#c8102e',"Wendy's":'#c8102e','Starbucks':'#1e5b45',"McDonald's":'#b5121b','Chase':'#16549c','CVS Pharmacy':'#b5121b','Potbelly':'#3a6b45','Sweetgreen':'#1f4a30','University Co-op':'#bf5700','Urban Outfitters':'#20201f','Wingstop':'#0d5b3c',"Domino's":'#1b6297','Insomnia Cookies':'#5a2d82','Chick-fil-A':'#c8102e','Rally House':'#bf5700','University Federal Credit Union':'#bf5700','Einstein Bros. Bagels':'#3b3a32','Medici Roasting':'#2b2723','Hole in the Wall':'#25211f','Church of Scientology of Austin':'#57677a',"P. Terry's":'#2f8a4e','Jimmy John\'s':'#1d1d1b','Noodles & More':'#7a2b22','Shoe Palace':'#20201f','Twin Liquors':'#7a1f2b'};
const signTex=(txt,bg,fg='#ffffff')=>canvas(512,96,(g,w,h)=>{g.fillStyle=bg;g.fillRect(0,0,w,h);g.fillStyle=fg;g.font='800 54px "Public Sans",Arial,sans-serif';g.textAlign='center';g.textBaseline='middle';const k=Math.min(1,(w-30)/g.measureText(txt).width);g.save();g.translate(w/2,h/2+3);g.scale(k,1);g.fillText(txt,0,0);g.restore()});
{const G=new Geo(),AW=['#2f5d50','#7a3b2c','#2d4a6b','#8a6d2f','#3b3a3a','#6b2f45'],used=[];let n=0;
 for(const q of pois){const[,x,z,name,kind]=q;if(/Victory Lap/.test(name)||name==='Starbucks'&&Math.hypot(x+307,z+205)<20)continue;if(/place_of_worship|student_accommodation|apartments|dormitory|fraternity|sorority|university/.test(kind))continue;let best=null,bd=16;for(const b of blds){if(Math.abs(b.cx-x)>90||Math.abs(b.cz-z)>90||b.code==='DKR')continue;b.poly.forEach((a,i)=>{const c=b.poly[(i+1)%b.poly.length],L=Math.hypot(c[0]-a[0],c[1]-a[1]);if(L<4.5)return;const[d,ex,ez]=segDist(x,z,[a[0],a[1],c[0],c[1]]);if(d>30)return;const nx=(c[1]-a[1])/L,nz=-(c[0]-a[0])/L,px=x-ex,pz=z-ez,r=roadNear(px+nx*9,pz+nz*9,24,true),sp=ways.some(w=>isSp(w)&&w.p.some(p=>Math.hypot(p[0]-px,p[1]-pz)<40)),sc=d*.5+(r?r.d*.5-(r.w.w>=12?6:0):sp?4:34);if(!free(px+nx*3.2,pz+nz*3.2))return;if(!best||sc<best.sc)best={sc,b,a,c,L,nx,nz,px,pz,d}})}
  if(!best||best.d>30)continue;let{a,c,L,nx,nz,px,pz,b}=best;const ux=(c[0]-a[0])/L,uz=(c[1]-a[1])/L,W=Math.min(8,L-.6);let t=clamp((px-a[0])*ux+(pz-a[1])*uz,W/2+.2,L-W/2-.2);const key=b;let tries=0;while(used.some(o=>o.k===key&&o.a===a&&Math.abs(o.t-t)<(o.W+W)/2)&&tries++<6)t=clamp(t+(tries%2?1:-1)*tries*W*.6,W/2,L-W/2);if(used.some(o=>o.k===key&&o.a===a&&Math.abs(o.t-t)<(o.W+W)*.35))continue;used.push({k:key,a,t,W});
  const cx=a[0]+ux*t,cz=a[1]+uz*t,y=Y(cx+nx*1.5,cz+nz*1.5),rot=Math.atan2(uz,ux),col=BRAND[name]||AW[(name.length*7+name.charCodeAt(0))%AW.length],P=(d,u=0)=>[cx+nx*d+ux*u,cz+nz*d+uz*u];
  let q0=P(.18);box(G,q0[0],y-.6,q0[1],W,4.6,.3,C('#3a3a38'),rot);q0=P(.36);box(G,q0[0],y+.45,q0[1],W-.5,2.5,.06,C('#7f9dab'),rot);for(let k=-1;k<=1;k++){const m=P(.42,k*W/3.2);box(G,m[0],y,m[1],.12,3,.08,C('#2b2b29'),rot)}q0=P(.42,W*.22);box(G,q0[0],y,q0[1],1.2,2.4,.08,C('#a9c1c9'),rot);q0=P(.95);box(G,q0[0],y+3,q0[1],W,.14,1.3,C(col),rot);
  if(n<190){const m=new T.Mesh(new T.PlaneGeometry(Math.min(W-.3,6.5),1.05),new T.MeshLambertMaterial({map:signTex(name,col)})),s=P(.4);m.position.set(s[0],y+3.72,s[1]);m.lookAt(s[0]+nx*5,y+3.72,s[1]+nz*5);scene.add(m);n++}}
 const m=new T.Mesh(G.build(),mats.r);m.castShadow=m.receiveShadow=true;m.frustumCulled=false;scene.add(m)}

/* ---------- apartment names and chapter houses: columned porticoes with Greek letters ---------- */
{const GL={Alpha:'Α',Beta:'Β',Gamma:'Γ',Delta:'Δ',Epsilon:'Ε',Zeta:'Ζ',Eta:'Η',Theta:'Θ',Iota:'Ι',Kappa:'Κ',Lambda:'Λ',Mu:'Μ',Nu:'Ν',Xi:'Ξ',Omicron:'Ο',Pi:'Π',Rho:'Ρ',Sigma:'Σ',Tau:'Τ',Upsilon:'Υ',Phi:'Φ',Chi:'Χ',Psi:'Ψ',Omega:'Ω'},G=new Geo();
 const faceOf=b=>{let best=null;b.poly.forEach((a,i)=>{const c=b.poly[(i+1)%b.poly.length],L=Math.hypot(c[0]-a[0],c[1]-a[1]);if(L<6)return;const nx=(c[1]-a[1])/L,nz=-(c[0]-a[0])/L,mx=(a[0]+c[0])/2,mz=(a[1]+c[1])/2,r=roadNear(mx+nx*6,mz+nz*6,45,true);if(!free(mx+nx*3,mz+nz*3))return;const sc=(r?r.d:60)-Math.min(L,24)*.6;if(!best||sc<best.sc)best={sc,a,c,L,nx,nz,mx,mz}});return best};
 for(const b of blds){const greek=GREEK.test(b.name),apt=APT[b.name]||(/Apartments|Residence|Villas|Yugo|Quarters|Block on|Nine at|Rambler|Castilian|Dobie|Standard|Castle|Kinsolving|Duren|Jester|San Jacinto Hall|Moore-Hill|Dormitory|Cooperative|Hilton|Hotel|Moxy/.test(b.name)&&b.name);if(!greek&&!apt)continue;const f=faceOf(b);if(!f)continue;const rot=Math.atan2(f.c[1]-f.a[1],f.c[0]-f.a[0]),y=Y(f.mx+f.nx*2,f.mz+f.nz*2),ux=Math.cos(rot),uz=Math.sin(rot);
  if(greek){const W=Math.min(13,f.L-1),H=Math.min(7.5,Math.max(5,b.top-y-1)),D=2.8,wh=C('#f7f4ec');for(let k=0;k<5;k++){const u=(k/4-.5)*(W-.8),x=f.mx+f.nx*D+ux*u,z=f.mz+f.nz*D+uz*u;cyl(G,x,y-.6,z,.34,.28,H+.6,wh,10);box(G,x,y-.2,z,.9,.35,.9,wh,rot)}box(G,f.mx+f.nx*D/2,y+H,f.mz+f.nz*D/2,W+.6,.8,D+1,wh,rot);box(G,f.mx+f.nx*D/2,y-.7,f.mz+f.nz*D/2,W+.8,.85,D+1.2,C('#c9b7a2'),rot);box(G,f.mx+f.nx*.2,y,f.mz+f.nz*.2,1.7,2.9,.3,C('#2f4438'),rot);
   const words=b.name.replace(/^Texas /,'').split(/\s+/).filter(w=>GL[w]).map(w=>GL[w]).join(' ');if(words){const m=new T.Mesh(new T.PlaneGeometry(Math.min(W*.6,5),1.5),new T.MeshLambertMaterial({map:canvas(512,150,(g,w,h)=>{g.fillStyle='#f7f4ec';g.fillRect(0,0,w,h);g.fillStyle='#8a6a1f';g.font='700 120px Georgia,serif';g.textAlign='center';g.textBaseline='middle';g.fillText(words,w/2,h/2+6)})}));const x=f.mx+f.nx*(D+.6),z=f.mz+f.nz*(D+.6);m.position.set(x,y+H+.85,z);m.lookAt(x+f.nx*5,y+H+.85,z+f.nz*5);scene.add(m)}}
  else{const x=f.mx+f.nx*.35,z=f.mz+f.nz*.35;box(G,f.mx+f.nx*1.2,y+3.5,f.mz+f.nz*1.2,Math.min(9,f.L),.3,2.4,C('#43474b'),rot);box(G,f.mx+f.nx*.15,y,f.mz+f.nz*.15,Math.min(7,f.L-1),3.4,.2,C('#88a3b1'),rot);const m=new T.Mesh(new T.PlaneGeometry(Math.min(7.5,f.L-.5),1.1),new T.MeshLambertMaterial({map:signTex(b.name.replace(' Dormitory',' Residence Hall'),'#2d3136')}));m.position.set(x,y+4.5,z);m.lookAt(x+f.nx*5,y+4.5,z+f.nz*5);scene.add(m)}}
 if(G.p.length){const m=new T.Mesh(G.build(),mats.r);m.castShadow=m.receiveShadow=true;m.frustumCulled=false;scene.add(m)}}

/* ---------- Blanton petals ---------- */
{const G=new Geo();for(let i=0;i<4;i++)for(let j=0;j<3;j++){const x=136+i*10.5+(j%2)*3,z=545+j*10,y=Y(x,z);if(!free(x,z))continue;cyl(G,x,y-.3,z,.5,.6,5.5,C('#f2f0ea'),10);for(let k=0;k<4;k++){const r0=[.6,1.1,2.2,3.9][k],r1=[1.1,2.2,3.9,5][k];cyl(G,x,y+5.2+k*1.5,z,r0,r1,1.5,C('#f4f2ed'),14)}}if(G.p.length){const m=new T.Mesh(G.build(),stoneM);m.castShadow=true;scene.add(m)}}
/* ---------- parked cars along the curbs ---------- */
{const body=mergeS([[new T.BoxGeometry(1.8,.62,4.4),M(0,.62,0),'#ffffff'],[new T.BoxGeometry(1.62,.55,2.3),M(0,1.16,.1),'#ffffff'],[new T.BoxGeometry(1.66,.4,2.1),M(0,1.16,.1),'#2b343b'],[new T.BoxGeometry(1.4,.42,2.36),M(0,1.15,.1),'#2b343b'],...[[-.8,1.35],[.8,1.35],[-.8,-1.35],[.8,-1.35]].map(([x,z])=>[new T.CylinderGeometry(.34,.34,.24,12),M(x,.34,z,1,1,1,0,0,Math.PI/2),'#1b1c1e'])]),L=[];
 for(const w of ways)if(w.cls==='r'&&!w.deck&&/San Antonio|Nueces|Rio Grande|Pearl|22nd|23rd|25th|26th|22nd 1\/2|Leon|Salado|University Ave|San Jacinto|Whitis/.test(w.name)&&w.w>=8){let acc=6;for(let i=0;i+1<w.p.length;i++){const a=w.p[i],b=w.p[i+1],d=Math.hypot(b[0]-a[0],b[1]-a[1]);if(d<.5)continue;let t=acc;while(t<d){for(const e of[-1,1]){if(R()<.45)continue;const o=e*(w.w/2-1.05),x=lerp(a[0],b[0],t/d)-(b[1]-a[1])/d*o,z=lerp(a[1],b[1],t/d)+(b[0]-a[0])/d*o;if(x<X0+40||x>X1-40||z<Z0+40||z>Z1-40||!free(x,z)||L.length>900)continue;if(xnodes.some(q=>Math.abs(q[1]-x)<8&&Math.abs(q[2]-z)<8)||sigs.some(q=>Math.abs(q[1]-x)<18&&Math.abs(q[2]-z)<18)||ways.some(q=>q!==w&&q.cls==='r'&&q.w>=8&&q.p.some(p=>Math.abs(p[0]-x)<11&&Math.abs(p[1]-z)<11)))continue;L.push([x,z,Math.atan2(b[0]-a[0],b[1]-a[1])+(e>0?Math.PI:0)])}t+=6.4}acc=t-d}}
 const im=new T.InstancedMesh(body,new T.MeshPhongMaterial({vertexColors:true,shininess:50}),L.length);L.forEach((c,i)=>{im.setMatrixAt(i,M(c[0],Y(c[0],c[1])+.03,c[1],1,1,1,0,c[2],0));im.setColorAt(i,C(['#e9e9e7','#2f3235','#8d949a','#b9bdc0','#7a1f22','#27415f','#f4f4f2','#4d5357'][i%8]))});im.castShadow=true;im.frustumCulled=false;scene.add(im)}
