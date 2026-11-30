/* ---------- shopsA: hand-built West Campus local businesses (Orange Market x2, Pluckers, Kerbey Lane Cafe, Cain & Abel's).
   Every front is laid on the true edge of the mapped building, picked at runtime by a point, so corrected footprints in 13b-wc.js are followed.
   Original drawing, plain lettering, no logos. Evidence (photos seen, NAIP, dates, confidence): data-prep/shops-A.md. SHA exports the frames for 59f-shopsA.js. ---------- */
const SHA={sites:{},bulbs:[],built:[]};
{
const NZ=[0,1,0],FONT='"Public Sans",Arial,sans-serif';
const S=new Geo(),TG=new Map();
const Q=(g,a,b,c,d,n,col,uv=[0,1,0,1])=>{const u=[b[0]-a[0],b[1]-a[1],b[2]-a[2]],v=[c[0]-a[0],c[1]-a[1],c[2]-a[2]],k=(u[1]*v[2]-u[2]*v[1])*n[0]+(u[2]*v[0]-u[0]*v[2])*n[1]+(u[0]*v[1]-u[1]*v[0])*n[2];k>=0?g.quad(a,b,c,d,n,col,...uv):g.quad(d,c,b,a,n,col,uv[1],uv[0],uv[2],uv[3])};
const tg=tex=>{let g=TG.get(tex);if(!g){g=new Geo();TG.set(tex,g)}return g};
const okAt=(x,z,pad=.3)=>free(x,z)&&!onRoadAt(x,z,pad);
/* ---- find the mapped building edge nearest a point; frame: e = viewer's right when looking at the wall, s = outward, y = floor ---- */
function face(x,z,o={}){
 let best=null;const R=o.far||80;
 for(const b of blds){if(b.code==='DKR'||Math.abs(b.cx-x)>R||Math.abs(b.cz-z)>R)continue;const nm=o.name&&b.name===o.name,P=b.poly;
  for(let i=0;i<P.length;i++){const a=P[i],c=P[(i+1)%P.length],L=Math.hypot(c[0]-a[0],c[1]-a[1]);if(L<(o.minL||3))continue;
   const tx=(c[0]-a[0])/L,tz=(c[1]-a[1])/L;let nx=tz,nz=-tx;if(insideP(P,(a[0]+c[0])/2+nx*.5,(a[1]+c[1])/2+nz*.5)){nx=-nx;nz=-nz}
   if(o.hint&&nx*o.hint[0]+nz*o.hint[1]<.6)continue;
   const t=clamp((x-a[0])*tx+(z-a[1])*tz,0,L),px=a[0]+tx*t,pz=a[1]+tz*t,d=Math.hypot(x-px,z-pz),sc=d-(nm?25:0)-Math.min(L,20)*.1;
   if(!best||sc<best.sc)best={sc,b,a,c,L,nx,nz,px,pz}}}
 if(!best)return null;if(WC_REBUILT(best.b)){best.px+=best.nx*.36;best.pz+=best.nz*.36}/* sit on the new wall skin, not inside it */const{b,a,c,nx,nz,px,pz}=best,ex=nz,ez=-nx,ea=(a[0]-px)*ex+(a[1]-pz)*ez,ec=(c[0]-px)*ex+(c[1]-pz)*ez;
 const fr={b,o:[px,pz],e:[ex,ez],n:[nx,nz],eMin:Math.min(ea,ec),eMax:Math.max(ea,ec),y:b.mid,yR:Math.max(b.roof||0,b.top||0),rot:Math.atan2(ez,ex),
  at(e,s){return[px+ex*e+nx*s,pz+ez*e+nz*s]},P(e,s,y){const q=this.at(e,s);return[q[0],y,q[1]]},N3:[nx,0,nz],ev:[ex,0,ez],
  gy(e,s){const q=this.at(e,s);return Y(q[0],q[1])},ok(e,s,pad){const q=this.at(e,s);return okAt(q[0],q[1],pad)}};
 return fr}
/* span of width w along the edge, near centre c (e units), kept inside the real edge */
const span=(fr,c,w)=>{let e0=c-w/2;e0=Math.max(fr.eMin+.25,Math.min(e0,fr.eMax-.25-w));return[e0,e0+w]};
const spanEnd=(fr,end,w)=>end==='max'?[fr.eMax-w,fr.eMax]:[fr.eMin,fr.eMin+w];
/* span of width w starting flush with whichever end of the edge is nearer the point (a building corner) */
const spanNear=(fr,x,z,w)=>{const c=(x-fr.o[0])*fr.e[0]+(z-fr.o[1])*fr.e[1];return Math.abs(c-fr.eMin)<Math.abs(c-fr.eMax)?spanEnd(fr,'min',w):spanEnd(fr,'max',w)};
/* textured panel on the wall (s metres out), canvas ppm pixels per metre */
const panel=(fr,e0,e1,y0,y1,s,ppm,draw,alpha)=>{const w=Math.round((e1-e0)*ppm),h=Math.round((y1-y0)*ppm),tex=canvas(w,h,(g,W,H)=>draw(g,W,H,ppm));if(alpha)tex._a=1;Q(tg(tex),fr.P(e0,s,y0),fr.P(e0,s,y1),fr.P(e1,s,y1),fr.P(e1,s,y0),fr.N3,WH);return tex};
/* oriented box centred at (e,s), base y absolute, w along e, d along s */
const bx=(fr,e,s,y,w,h,d,col,r=0)=>{const p=fr.at(e,s);box(S,p[0],y,p[1],w,h,d,C(col),fr.rot+r)};
const strut=(a,b,r,col)=>{const A=new T.Vector3(...a),B=new T.Vector3(...b),L=A.distanceTo(B),m=A.clone().add(B).multiplyScalar(.5),q=new T.Quaternion().setFromUnitVectors(new T.Vector3(0,1,0),B.clone().sub(A).normalize()),e=new T.Euler().setFromQuaternion(q);
 const sg=new Geo();cyl(sg,0,-L/2,0,r,r,L,C(col),5);const mm=new T.Matrix4().compose(m,q,new T.Vector3(1,1,1));for(let i=0;i<sg.p.length;i+=3){const v=new T.Vector3(sg.p[i],sg.p[i+1],sg.p[i+2]).applyMatrix4(mm);S.p.push(v.x,v.y,v.z)}for(let i=0;i<sg.n.length;i+=3){const v=new T.Vector3(sg.n[i],sg.n[i+1],sg.n[i+2]).applyQuaternion(q);S.n.push(v.x,v.y,v.z)}S.u.push(...sg.u);S.c.push(...sg.c)};
const bush=(x,z,r,col='#4f7a3a')=>{if(!okAt(x,z,.2))return;const y=Y(x,z);cyl(S,x,y,z,r,r*.15,r*1.5,C(col),7);cyl(S,x,y+r*.55,z,r*.7,r*.1,r*1.1,C('#5d8a45'),6)};
const agave=(x,z,r)=>{if(!okAt(x,z,.2))return;const y=Y(x,z);for(let i=0;i<9;i++){const a=i/9*TAU,p=[x+Math.cos(a)*r*.7,y+r*1.25,z+Math.sin(a)*r*.7];Q(S,[x,y+.05,z],[x+Math.cos(a-.2)*r*.25,y+r*.5,z+Math.sin(a-.2)*r*.25],p,[x+Math.cos(a+.2)*r*.25,y+r*.5,z+Math.sin(a+.2)*r*.25],[0,1,0],C(i&1?'#7a9a8a':'#6d8f7e'))}};
const lampStrand=(P0,P1,sag,n=12)=>{let pv=null;for(let i=0;i<=n;i++){const t=i/n,p=[lerp(P0[0],P1[0],t),lerp(P0[1],P1[1],t)-Math.sin(Math.PI*t)*sag,lerp(P0[2],P1[2],t)];if(pv){const dx=p[0]-pv[0],dz=p[2]-pv[2],L=Math.hypot(dx,dz)||1,nx=-dz/L*.012,nz=dx/L*.012;Q(S,[pv[0]-nx,pv[1],pv[2]-nz],[pv[0]+nx,pv[1],pv[2]+nz],[p[0]+nx,p[1],p[2]+nz],[p[0]-nx,p[1],p[2]-nz],NZ,C('#2a2a2a'))}pv=p;if(i&&i<n)SHA.bulbs.push([p[0],p[1]-.12,p[2]])}};
const picnic=(fr,e,s,r,col='#a9784a')=>{const p=fr.at(e,s);if(!okAt(p[0],p[1],.2))return false;const gy=Y(p[0],p[1]),c=Math.cos(r),q=Math.sin(r),bb=(a,b,yy,wd,h,d)=>{const m=fr.at(e+a*c-b*q,s+a*q+b*c);box(S,m[0],gy+yy,m[1],wd,h,d,C(col),fr.rot+r)};
 bb(0,0,.74,.85,.06,2.3);for(const a of[-.75,.75])bb(a,0,.42,.3,.06,2.3);for(const b of[-.8,.8]){bb(0,b,.4,1.7,.07,.08);for(const a of[-.35,.35])bb(a,b,0,.09,.74,.09)}return true};
const word=(g,txt,x,y,maxW,font,col,sw)=>{g.font=font;let s=parseFloat(font.match(/(\d+)px/)[1]);const m=g.measureText(txt).width;if(m>maxW){g.font=font.replace(/\d+px/,Math.floor(s*maxW/m)+'px')}g.fillStyle=col;if(sw){g.lineWidth=sw;g.strokeStyle='rgba(255,255,255,.65)';g.strokeText(txt,x,y)}g.fillText(txt,x,y)};

/* ================= Orange Market 1: 910 W 25th, ground floor of the stone-clad apartment building ================= */
try{const f=face(-776,-384.2,{hint:[0,1],name:'Galileo at 25th',far:25,minL:9});if(!f)throw new Error('no face');const fr=f;SHA.sites.omart1=fr;
 const[e0,e1]=span(fr,0,Math.min(11.8,fr.eMax-fr.eMin-.6)),ec=(e0+e1)/2,y=fr.gy(ec,.3),H=3.7,W=e1-e0;fr.ec=ec;
 panel(fr,e0,e1,y,y+H,.1,40,(g,w,h,k)=>{const rnd=(i)=>{const x=Math.sin(i*91.7)*1e4;return x-Math.floor(x)};g.fillStyle='#bfa874';g.fillRect(0,0,w,h);
  for(let r=0;r*.32*k<h;r++){let x=-(rnd(r)*.5)*k;while(x<w){const bw=(.55+rnd(r*13+x)*.6)*k,t=rnd(x+r*7);g.fillStyle=['#d8c590','#d1bc85','#dccb9a','#cdb67c'][Math.floor(t*4)];g.fillRect(x+1,h-(r+1)*.32*k+1,bw-2,.32*k-2);x+=bw}}
  /* storefront: door, glass panels either side, transom */
  const gx=(w/2)-1.9*k,gw=3.8*k,gy=h-2.55*k;g.fillStyle='#1b1d1e';g.fillRect(gx-.9*k-4,gy-.5*k-4,gw+1.8*k+8,2.6*k+8);
  g.fillStyle='#7f9aa0';g.fillRect(gx-.9*k,gy-.5*k,gw+1.8*k,2.6*k);g.fillStyle='#2a3436';g.fillRect(gx,gy,gw,2.05*k);g.fillStyle='#e8f0ee';for(const dx of[.05,.55]){g.fillStyle='#8fa7a9';g.fillRect(gx+gw*dx+3,gy+4,gw*.4-6,2.05*k-8)}
  g.fillStyle='#1b1d1e';g.fillRect(gx+gw/2-3,gy,6,2.05*k);for(const x of[gx-.45*k,gx+gw+.45*k]){g.fillStyle='#a9c0c2';g.fillRect(x-.38*k,gy-.4*k,.76*k,2.4*k);g.fillStyle='#e9d6a4';g.fillRect(x-.3*k,gy+.3*k,.6*k,.55*k);g.fillStyle='#e8f2f0';g.fillRect(x-.3*k,gy+1.0*k,.6*k,.8*k)}
  for(let i=0;i<5;i++){g.fillStyle=['#d93f2f','#ecd34a','#4a8f4a','#e8e8e0','#3c6fb4'][i];g.fillRect(gx+gw*.1+i*gw*.17,gy+gw*.04+.6*k,gw*.12,.5*k)}
  g.fillStyle='#e8e4d6';g.font='800 '+Math.floor(.34*k)+'px '+FONT;g.textAlign='center';g.fillText('910',gx+gw/2,gy-.1*k);
  g.fillStyle='#2a61c4';g.fillRect(gx+gw+.9*k+14,gy+.1*k,.32*k,.32*k)});
 /* grey stone sill band above, metal canopy, stepped walk */
 bx(fr,ec,.16,y+H,W,.3,.32,'#a8a49a');bx(fr,ec,.06,y+H+.3,W,.06,.2,'#8c8a82');
 {const aw=5.6,ay=y+3.05,e2=ec-aw/2+.3,e3=e2+aw;Q(S,fr.P(e2,.12,ay+.5),fr.P(e3,.12,ay+.5),fr.P(e3,1.3,ay),fr.P(e2,1.3,ay),[0,1,0],C('#aeb3b5'));Q(S,fr.P(e2,1.3,ay),fr.P(e3,1.3,ay),fr.P(e3,1.3,ay-.12),fr.P(e2,1.3,ay-.12),fr.N3,C('#8a9093'));for(const e of[e2+.15,e3-.15])strut(fr.P(e,.12,ay+.35),fr.P(e,1.15,ay-.05),.03,'#2a2a2a')}
 /* orange oval blade, black lettering */
 {const be=ec-3.4,w=.95,h=2.0,by=y+1.45;const tx=canvas(100,210,(g,W2,H2)=>{g.clearRect(0,0,W2,H2);g.fillStyle='#e8671c';g.beginPath();g.ellipse(W2/2,H2/2,W2/2-3,H2/2-3,0,0,7);g.fill();g.lineWidth=5;g.strokeStyle='#f6e7c4';g.stroke();g.fillStyle='#17130f';g.font='900 38px '+FONT;g.textAlign='center';g.textBaseline='middle';g.save();g.translate(W2*.33,H2/2);g.rotate(Math.PI/2);g.fillText('ORANGE',0,0);g.restore();g.save();g.translate(W2*.68,H2/2);g.rotate(Math.PI/2);g.fillText('MARKET',0,0);g.restore()});
  Q(tg(tx),fr.P(be-w/2,.2,by),fr.P(be-w/2,.2,by+h),fr.P(be+w/2,.2,by+h),fr.P(be+w/2,.2,by),fr.N3,WH);tx._a=1;for(const e of[be-.2,be+.2])strut(fr.P(e,.03,by+h-.15),fr.P(e,.19,by+h-.15),.025,'#555')}
 /* planting bed at the left, pavers */
 bx(fr,e0+1.7,.9,y-.05,3,.18,1.3,'#4a3a2c');for(const[e,s,r]of[[e0+.8,.9,.4],[e0+1.6,1.2,.35],[e0+2.6,.8,.32],[e1-.8,1.0,.38]])bush(...fr.at(e,s),r);
 /* door hardware, light fixture, OPEN 24/7 neon strip in the sidelight, notice boards, planters (photo: omartatx.com 0.jpeg) */
 {const dc=ec;for(const d of[-.12,.12])bx(fr,dc+d,.16,y+.9,.04,1.0,.05,'#8f979a');bx(fr,dc,.22,y+2.95,.5,.18,.3,'#2c2e30');bx(fr,dc,.1,y+.02,3.3,.04,.55,'#3a3b3b');
  for(let i=0;i<8;i++){const q=fr.P(ec-5.2+i*.34,.2,y+.78);SHA.bulbs.push(q)}
  bx(fr,ec+3.2,.12,y+1.1,.9,1.2,.05,'#e6e1cf');bx(fr,ec+4.3,.12,y+1.1,.9,1.2,.05,'#d8cfa8')}
 SHA.built.push('omart1')}catch(e){console.error('shopsA omart1',e)}

/* ================= Orange Market 2: 2401 San Gabriel, wraps the NW corner at W 24th ================= */
try{const f=face(-797,-239,{hint:[0,1],far:30,minL:20}),f2=face(-799.6,-252,{hint:[-1,0],far:30,minL:20});if(!f||!f2)throw new Error('no face');SHA.sites.omart2=f;SHA.sites.omart2w=f2;f.ec=-1;
 const draw=(wide,withSign)=>(g,w,h,k)=>{g.fillStyle='#202b28';g.fillRect(0,0,w,h);const fy=h-1.25*k;/* fascia on top */g.fillStyle='#26332f';g.fillRect(0,0,w,1.25*k);
  g.fillStyle='#10110f';g.fillRect(0,1.25*k-4,w,4);const n=Math.round(wide/1.55),pw=wide*k/n;
  for(let i=0;i<n;i++){const x=i*pw;g.fillStyle='#8da6a8';g.fillRect(x+4,1.35*k,pw-8,h-1.4*k-.25*k);const gr=g.createLinearGradient(x,0,x+pw,0);gr.addColorStop(0,'rgba(255,255,255,.18)');gr.addColorStop(.5,'rgba(255,255,255,0)');gr.addColorStop(1,'rgba(255,255,255,.12)');g.fillStyle=gr;g.fillRect(x+4,1.35*k,pw-8,h-1.4*k);
   /* shelves seen through the glass */for(let r=0;r<4;r++){const yy=1.65*k+r*.6*k;g.fillStyle='rgba(30,38,36,.55)';g.fillRect(x+6,yy+.42*k,pw-12,3);for(let j=0;j<7;j++){g.fillStyle=['#d8452f','#e7c342','#3f7fb9','#e8e8de','#58a05a','#c46aa5'][(i*3+r*5+j)%6];g.fillRect(x+9+j*(pw-18)/7,yy+.05*k,(pw-18)/7-3,.36*k)}}
   if(withSign&&i>=2&&i<5){g.fillStyle='#d9631f';g.fillRect(x+6,1.5*k,pw-12,h-1.8*k);g.fillStyle='#f3d9b0';g.font='900 '+Math.floor(.3*k)+'px '+FONT;g.textAlign='center';g.fillText(['','','24/7','OPEN','LATE'][i],x+pw/2,h*.55);for(let j=0;j<3;j++)g.fillRect(x+10,h*.62+j*.16*k,pw-20,.05*k)}}
  g.fillStyle='#12130f';for(let i=0;i<=n;i++)g.fillRect(i*pw-3,1.3*k,6,h-1.3*k-.2*k);
  g.fillStyle='#1b1c1a';g.fillRect(0,h-.22*k,w,.22*k)};
 const[a0,a1]=spanNear(f,-799.8,-239.3,17);f.ec=(a0+a1)/2;const [b0,b1]=spanNear(f2,-799.8,-239.3,11),H=4.4;
 for(const[fr,x0,x1,wd,ws]of[[f,a0,a1,17,1],[f2,b0,b1,11,0]]){panel(fr,x0,x1,fr.y,fr.y+H,.1,36,draw(wd,ws));
  /* lettering on the fascia */
  const sg=canvas(768,128,(g,w,h)=>{g.clearRect(0,0,w,h);g.fillStyle='#d9631f';g.beginPath();g.arc(52,64,30,0,7);g.fill();g.fillStyle='#f4efe2';g.font='900 72px '+FONT;g.textAlign='left';g.textBaseline='middle';g.lineWidth=5;g.strokeStyle='#0c0d0b';g.strokeText('ORANGE MARKET',100,68);g.fillText('ORANGE MARKET',100,68)});
  const mid=(x0+x1)/2,sw=7.4,sh=sw*128/768;Q(tg(sg),fr.P(mid-sw/2,.17,fr.y+H-1.2),fr.P(mid-sw/2,.17,fr.y+H-1.2+sh),fr.P(mid+sw/2,.17,fr.y+H-1.2+sh),fr.P(mid+sw/2,.17,fr.y+H-1.2),fr.N3,WH);sg._a=1;
  bx(fr,(x0+x1)/2,.35,fr.y,x1-x0,.2,.9,'#a39b8f');for(let e=x0+1;e<x1-.5;e+=2.4)bush(...fr.at(e,.5),.3,'#6a8a55')}
 /* 3D mullions and transom, river-rock bed, grasses (photos: omartatx.com 1.jpg, night view) */
 for(const[fr,x0,x1,wd]of[[f,a0,a1,17],[f2,b0,b1,11]]){const n=Math.round(wd/1.55);for(let i=0;i<=n;i++)bx(fr,x0+i*(x1-x0)/n,.17,fr.y+.25,.14,3.0,.18,'#2a2c2e');for(const yy of[1.25,3.2])bx(fr,(x0+x1)/2,.17,fr.y+yy,x1-x0,.12,.2,'#2a2c2e');bx(fr,(x0+x1)/2,.14,fr.y+.02,x1-x0,.28,.2,'#3a3d3f');
  for(let i=0;i<46;i++){const e=x0+((i*53)%97)/97*(x1-x0),s2=.5+((i*37)%31)/31*.9,c=fr.at(e,s2);if(!okAt(c[0],c[1],.2))continue;const r=.1+((i*17)%7)/40;box(S,c[0],Y(c[0],c[1])+.02,c[1],r*2,r*1.2,r*1.8,C(['#a89f90','#c4baa6','#8d867b','#b8aa90'][i%4]),i);}
  for(let e=x0+1.2;e<x1-.8;e+=2.1){agave(...fr.at(e,1.3),.5);bush(...fr.at(e+.9,.9),.3,'#6d8f55')}}
 /* corner post */{const cx=-799.8,cz=-239.3;box(S,cx+f.n[0]*.1+f2.n[0]*.1,f.y,cz+f.n[1]*.1+f2.n[1]*.1,.5,H,.5,C('#161815'),f.rot)}
 SHA.built.push('omart2')}catch(e){console.error('shopsA omart2',e)}

/* ================= Pluckers: ground-floor corner storefront, 2222 Rio Grande ================= */
try{const f=face(-540,-30,{hint:[1,0],far:40,minL:10});if(!f)throw new Error('no face');const fr=f;SHA.sites.pluckers=fr;
 const[e0,e1]=span(fr,-3.5,12),y=fr.y,H=4.3,k0=38;fr.ec=(e0+e1)/2;fr.door=e1-1.05;
 panel(fr,e0,e1,y,y+H,.1,k0,(g,w,h,k)=>{g.fillStyle='#c9b192';g.fillRect(0,0,w,h);for(let r=0;r<h/(.11*k);r++){g.fillStyle=r&1?'#c2a888':'#d1ba9c';g.fillRect(0,r*.11*k,w,.11*k-2)}
  const gy=1.3*k,gh=h-gy-.28*k,n=Math.round((e1-e0)/1.5),pw=w/n;g.fillStyle='#1a1b1c';g.fillRect(0,gy-5,w,gh+10);
  for(let i=0;i<n;i++){const x=i*pw,teal=i<n*.42;g.fillStyle=teal?'#77a89b':'#56706f';g.fillRect(x+4,gy,pw-8,gh);g.fillStyle=teal?'rgba(255,255,255,.2)':'rgba(0,0,0,.05)';g.fillRect(x+4,gy,pw-8,gh*.35);
   if(!teal){const tv=i%3===1;if(tv){g.fillStyle='#1c2a44';g.fillRect(x+pw*.2,gy+gh*.12,pw*.6,gh*.2);g.fillStyle='#8fb5e8';g.fillRect(x+pw*.22,gy+gh*.14,pw*.56,gh*.16)}g.fillStyle='rgba(235,200,130,.7)';g.fillRect(x+4,gy+gh*.55,pw-8,gh*.06);g.fillStyle='#2a2623';g.fillRect(x+pw*.18,gy+gh*.62,pw*.14,gh*.4);g.fillRect(x+pw*.6,gy+gh*.62,pw*.14,gh*.4)}}
  g.fillStyle='#1a1b1c';for(let i=0;i<=n;i++)g.fillRect(i*pw-3,gy,6,gh);g.fillStyle='#7d6f60';g.fillRect(0,h-.28*k,w,.28*k);
  const dw=2.1*k;g.fillStyle='#161718';g.fillRect(w-dw-6,gy,dw+6,gh+4);g.fillStyle='#5c6e72';g.fillRect(w-dw,gy+2,dw/2-3,gh);g.fillRect(w-dw/2+3,gy+2,dw/2-3,gh)});
 /* channel letters on the band, vertical brick tower sign, sloped dark awning (sister-branch photos: brick tower with stacked WING BAR sign, red channel letters with blue streaks, sloped awning, TVs, string lights) */
 {const se=e0+(e1-e0)*.32,sy=y+3.1,tx=canvas(640,120,(g,w,h)=>{g.clearRect(0,0,w,h);g.fillStyle='#2f4aa8';for(const x of[10,w-82])for(let i=0;i<3;i++)g.fillRect(x,h*.34+i*13,72,5);g.font='900 80px '+FONT;g.textAlign='center';g.textBaseline='middle';g.lineWidth=7;g.strokeStyle='#f0a31f';g.strokeText('PLUCKERS',w/2,h/2+4,w-200);g.fillStyle='#d8352a';g.fillText('PLUCKERS',w/2,h/2+4,w-200)});tx._a=1;
  Q(tg(tx),fr.P(se-2.9,.17,sy),fr.P(se-2.9,.17,sy+1.0),fr.P(se+2.9,.17,sy+1.0),fr.P(se+2.9,.17,sy),fr.N3,WH);
  const te=e1-3.4,th=y+6.3,tc=fr.at(te,.5);box(S,tc[0],y-.05,tc[1],1.5,th-y+.05,.8,C('#8a3b2c'),fr.rot);bx(fr,te,.5,th,1.7,.18,1.0,'#2a3540');
  const bt=canvas(130,420,(g,w,h)=>{g.fillStyle='#1b2c5e';g.fillRect(0,0,w,h);g.fillStyle='#d8352a';g.font='900 26px '+FONT;g.textAlign='center';g.textBaseline='middle';g.fillText('PLUCKERS',w/2,24,w-14);g.fillStyle='#f6c13a';g.font='900 64px '+FONT;'WING'.split('').forEach((c,i)=>{g.beginPath();g.arc(16,100+i*74,6,0,7);g.fill();g.fillText(c,w/2+6,100+i*74)});g.fillStyle='#d8352a';g.fillRect(8,h-60,w-16,44);g.fillStyle='#f4f0e2';g.font='900 32px '+FONT;g.fillText('BAR',w/2,h-38)});
  Q(tg(bt),fr.P(te-.55,.92,y+2.4),fr.P(te-.55,.92,y+6.0),fr.P(te+.55,.92,y+6.0),fr.P(te+.55,.92,y+2.4),fr.N3,WH);
  const aw=(a0,a1)=>{Q(S,fr.P(a0,.17,y+3.05),fr.P(a1,.17,y+3.05),fr.P(a1,1.7,y+2.65),fr.P(a0,1.7,y+2.65),[0,1,0],C('#3a4048'));Q(S,fr.P(a0,1.7,y+2.65),fr.P(a1,1.7,y+2.65),fr.P(a1,1.7,y+2.45),fr.P(a0,1.7,y+2.45),fr.N3,C('#2b3036'))};aw(e0+.4,te-1.1);
  /* TVs hanging inside the glass, warm bulb strands along the glass */
  for(let i=0;i<3;i++){const e=e0+2.4+i*2.9;bx(fr,e,.45,y+1.6,1.1,.62,.08,'#0d0f12');bx(fr,e,.5,y+1.65,.95,.5,.02,i%2?'#3d6fb8':'#2d8f55')}
  lampStrand(fr.P(e0+.4,1.5,y+2.9),fr.P(te-1.2,1.5,y+2.9),.4,14)}
 SHA.built.push('pluckers')}catch(e){console.error('shopsA pluckers',e)}

/* ================= Orange Market 3: 2222 Rio Grande Ste 175, next door to Pluckers (photos: omart_2, omart_3 sheet b3) ================= */
try{const pf=SHA.sites.pluckers;if(!pf)throw new Error('no pluckers face');const e1=Math.min(pf.eMax-.4,11.5),e0=e1-8,y=pf.y,fr=pf,ec=(e0+e1)/2;const o3=Object.create(fr);o3.ec=ec;SHA.sites.omart3=o3;
 panel(fr,e0,e1,y,y+4.0,.1,40,(g,w,h,k)=>{g.fillStyle='#4a4d4f';g.fillRect(0,0,w,h);g.fillStyle='#3a3b3c';g.fillRect(0,0,w,.9*k);const gy=.9*k,gh=h-gy-.25*k;
  const n=Math.round((e1-e0)/1.3),pw=w/n;for(let i=0;i<n;i++){const x=i*pw;g.fillStyle='#16191b';g.fillRect(x+3,gy,pw-6,gh);g.fillStyle='rgba(120,150,160,.28)';g.fillRect(x+3,gy,pw-6,gh*.4);g.fillStyle='#e8c77a';for(let r=0;r<3;r++)g.fillRect(x+6,gy+gh*.35+r*gh*.2,pw-12,gh*.03)}
  const dx=w*.5-1.15*k,dw=2.3*k;g.fillStyle='#8d9598';g.fillRect(dx-6,gy-6,dw+12,gh+6);g.fillStyle='#2a2d30';g.fillRect(dx,gy,dw,gh);g.fillStyle='#d8dcd4';g.fillRect(dx+4,gy+4,dw/2-8,gh-8);g.fillRect(dx+dw/2+4,gy+4,dw/2-8,gh-8);
  for(let r=0;r<4;r++)for(let c=0;c<6;c++){g.fillStyle=['#d8452f','#e7c342','#3f7fb9','#58a05a'][(r+c)%4];g.fillRect(dx+8+c*(dw/2-16)/6,gy+gh*.18+r*gh*.09,(dw/2-16)/6-2,gh*.07)}
  g.fillStyle='#3c6fd8';g.font='800 '+Math.floor(.3*k)+'px '+FONT;g.textAlign='center';g.fillText('OPEN 24/7',w*.2,h-.5*k);g.fillStyle='#e03b3b';g.fillText('ATM',w*.78,gy+.5*k);g.fillStyle='#3fd66a';g.fillText('ATM',w*.86,h-.4*k);g.fillStyle='#d94a8a';g.fillText('★',w*.62,gy+.5*k)});
 for(const d of[-.14,.14])bx(fr,ec+d,.17,y+1.0,.04,1.1,.05,'#cfd4d2');
 /* lightbox sign over the corner of the glass and oval blade */
 {const sx=e0+1.4,sy=y+2.2,tx=canvas(256,256,(g,w,h)=>{g.fillStyle='#e8741f';g.fillRect(0,0,w,h);g.strokeStyle='#f6e7c4';g.lineWidth=5;g.strokeRect(8,8,w-16,h-16);g.fillStyle='#17130f';g.textAlign='center';g.textBaseline='middle';g.font='900 52px '+FONT;g.fillText('ORANGE',w/2,62,w-40);g.fillText('MARKET',w/2,118,w-40);g.font='800 22px '+FONT;g.fillText('EST. 2011',w/2,162);g.font='900 28px '+FONT;g.fillText('O-MART',w/2,200);g.font='700 17px '+FONT;g.fillText('AUSTIN TEXAS',w/2,230)});
  Q(tg(tx),fr.P(sx-1.05,.3,sy),fr.P(sx-1.05,.3,sy+2.1),fr.P(sx+1.05,.3,sy+2.1),fr.P(sx+1.05,.3,sy),fr.N3,WH);bx(fr,sx,.2,sy-.05,2.2,2.2,.14,'#a84f12');
  const bt=canvas(100,230,(g,W2,H2)=>{g.clearRect(0,0,W2,H2);g.fillStyle='#e8671c';g.beginPath();g.ellipse(W2/2,H2/2,W2/2-3,H2/2-3,0,0,7);g.fill();g.lineWidth=4;g.strokeStyle='#f6e7c4';g.stroke();g.fillStyle='#17130f';g.font='900 34px '+FONT;g.textAlign='center';g.textBaseline='middle';g.save();g.translate(W2*.33,H2/2);g.rotate(Math.PI/2);g.fillText('ORANGE',0,0);g.restore();g.save();g.translate(W2*.68,H2/2);g.rotate(Math.PI/2);g.fillText('MARKET',0,0);g.restore()});bt._a=1;
  Q(tg(bt),fr.P(e0+.45,.14,y+.5),fr.P(e0+.45,.14,y+2.0),fr.P(e0+1.3,.14,y+2.0),fr.P(e0+1.3,.14,y+.5),fr.N3,WH)}
 for(let i=0;i<9;i++)SHA.bulbs.push(fr.P(e0+1.9+i*.33,.2,y+.85));
 /* paver plaza in front */
 for(let e=e0-1;e<e1+1;e+=2)for(let s2=.2;s2<4.2;s2+=2){const q=[[e,s2],[e,s2+2],[e+2,s2+2],[e+2,s2]].map(([a,b])=>fr.at(a,b)),ct=fr.at(e+1,s2+1);if(!okAt(ct[0],ct[1],.4))continue;Q(S,...q.map(p=>[p[0],Y(p[0],p[1])+.04,p[1]]),NZ,C(((e+s2)/2&1)?'#8e6e5f':'#82665a'))}
 SHA.built.push('omart3')}catch(e){console.error('shopsA omart3',e)}

/* ================= Kerbey Lane Cafe, 2606 Guadalupe: stone knee wall, timber-framed glazing, orange fins, steel awning and pole sign ================= */
try{const f=face(-192,-565,{hint:[1,0],name:'Kerbey Lane Cafe',far:40,minL:10});if(!f)throw new Error('no face');const fr=f;SHA.sites.kerbey=fr;
 const b=fr.b,[e0,e1]=span(fr,0,Math.min(fr.eMax-fr.eMin-.6,19)),y=fr.y,W=e1-e0,kn=.72,ey=y+3.15;fr.ec=(e0+e1)/2;fr.e0=e0;fr.e1=e1;
 /* stone knee wall in front, glazing set behind the posts */
 panel(fr,e0,e1,y,y+kn+.05,.42,40,(g,w,h,k)=>{const rnd=i=>{const x=Math.sin(i*57.3)*1e4;return x-Math.floor(x)};g.fillStyle='#8f897b';g.fillRect(0,0,w,h);for(let r=0;r*.24*k<h;r++){let x=-rnd(r)*.5*k;while(x<w){const bw=(.4+rnd(r*9+x)*.55)*k;g.fillStyle=['#c9c0aa','#b8b09b','#d3cab4','#aaa38f','#c3b99f'][Math.floor(rnd(x*3+r)*5)];g.fillRect(x+2,h-(r+1)*.24*k+2,bw-4,.24*k-3);x+=bw}}});
 bx(fr,(e0+e1)/2,.3,y+kn,W,.07,.46,'#d7d0bf');
 panel(fr,e0,e1,y+kn,ey,.3,40,(g,w,h,k)=>{g.fillStyle='#2b2118';g.fillRect(0,0,w,h);const n=Math.round(W/1.7),pw=w/n;for(let i=0;i<n;i++){const x=i*pw;const gr=g.createLinearGradient(0,0,0,h);gr.addColorStop(0,'#4a4337');gr.addColorStop(1,'#7a6a52');g.fillStyle=gr;g.fillRect(x+6,6,pw-12,h-12);g.fillStyle='rgba(255,226,170,.5)';g.fillRect(x+6,h*.35,pw-12,h*.05);g.fillStyle='rgba(18,14,10,.8)';g.fillRect(x+pw*.2,h*.5,pw*.3,h*.5);g.fillStyle='#a95439';g.fillRect(x+pw/2-2,6,4,h-12);g.fillRect(x+6,h*.62,pw-12,4)}g.fillStyle='#a95439';for(let i=0;i<=n;i++)g.fillRect(i*pw-3,0,6,h)});
 /* The colored fins rise over the south end above the queso panel. */
 const finEnd=e0+W*.36;
 panel(fr,e0,e1,ey+.22,fr.yR-.08,.14,16,(g,w,h)=>{
  g.fillStyle='#9fa5a0';g.fillRect(0,0,w,h);
 });
 panel(fr,e0,finEnd,ey+.25,ey+1.95,.2,34,(g,w,h,k)=>{
  g.fillStyle='#aa4a2d';g.fillRect(0,0,w,h);
  for(let x=0;x<w;x+=Math.max(3,Math.round(k*.18))){
   g.fillStyle='#c45d39';g.fillRect(x,0,3,h);
   g.fillStyle='#8e3d29';g.fillRect(x+3,0,1,h);
  }
 });
 panel(fr,e0+.35,e0+2.35,y+.30,ey-.16,.47,65,(g,w,h)=>{
  const stripes=['#bf5037','#cd8c32','#438192','#855a65','#479687','#3d946b','#c89c50'];
  stripes.forEach((col,i)=>{g.fillStyle=col;g.fillRect(0,h*i/stripes.length,w,h/stripes.length+1)});
  g.textAlign='center';g.textBaseline='middle';
  word(g,'QUESO',w/2,h*.52,w*.91,'900 38px Georgia','#f5e9cd',2);
 });
 const entry=e0+W*.72;
 panel(fr,entry-.64,entry+.64,y+.03,ey,.46,40,(g,w,h)=>{
  g.fillStyle='#b95c3e';g.fillRect(0,0,w,h);
  g.fillStyle='#455b5d';g.fillRect(w*.12,h*.07,w*.76,h*.81);
  g.fillStyle='#d7c3a7';g.fillRect(w*.73,h*.51,w*.07,h*.22);
 });
 /* timber posts and angled brackets */
 const nP=Math.max(2,Math.round(W/3.2));for(let i=0;i<=nP;i++){const e=lerp(e0+.15,e1-.15,i/nP);bx(fr,e,1.65,y,.2,3.15,.2,'#b95435');const a=fr.P(e,1.65,ey-.8),c=fr.P(e,.35,ey+.3);strut(a,c,.07,'#ad492e');if(i<nP){bx(fr,lerp(e0+.15,e1-.15,(i+.5)/nP),1.65,ey-.05,(e1-e0)/nP,.15,.18,'#b95435')}}
 /* Street-side corrugated awning and southwest fascia. The main roof
    retains the map's flat deck visible in the city aerial. */
 {const cT=canvas(128,64,(g,w,h)=>{g.fillStyle='#b9bcbc';g.fillRect(0,0,w,h);for(let x=0;x<w;x+=8){g.fillStyle='#d2d4d2';g.fillRect(x,0,3,h);g.fillStyle='#969c9c';g.fillRect(x+4,0,2,h)}});rep(cT);
  Q(tg(cT),fr.P(e0-.2,.05,ey+1.15),fr.P(e0-.2,1.9,ey+.08),fr.P(e1+.24,1.9,ey+.08),fr.P(e1+.24,.05,ey+1.15),NZ,WH,[0,W*1.5,0,1]);
  bx(fr,(e0+e1)/2,1.91,ey-.04,W+.45,.16,.09,'#b95335');
  bx(fr,(e0+finEnd)/2,.18,ey+1.93,finEnd-e0,.08,.16,'#ca633f');
  const roof=fr.yR+.04;
  for(const [x,z,w,d] of [[-209.6,-561.0,1.1,1.3],[-204.3,-558.8,1.15,1.25],[-202.5,-571.0,2.1,1.45]]){
   if(insideP(b.poly,x,z))box(S,x,roof,z,w,.65,d,C('#9ca09d'),fr.rot);
  }
 }
 /* number plate */
 panel(fr,(e0+e1)/2-.6,(e0+e1)/2+.6,ey+.18,ey+.55,.2,60,(g,w,h)=>{g.fillStyle='#1d1d1e';g.fillRect(0,0,w,h);g.fillStyle='#efe9d8';g.font='800 '+Math.floor(h*.72)+'px '+FONT;g.textAlign='center';g.textBaseline='middle';g.fillText('2606',w/2,h/2+2)});
 /* tall orange pole sign near the curb at the north end */
 {let se=fr.eMax-1.6,ss=2.2;for(const s2 of[3.0,2.6,2.2]){if(fr.ok(se,s2,.8)){ss=s2;break}}const pl=fr.at(se,ss);if(okAt(pl[0],pl[1],.4)){const y0=Y(pl[0],pl[1]),w=3.2,h=1.6,sy=y0+4.6;
   for(const d of[-1.2,1.2]){const p=fr.at(se+d,ss);box(S,p[0],y0-.1,p[1],.26,6.4,.26,C('#b4601f'),fr.rot)}
   const tx=canvas(640,320,(g,W2,H2)=>{g.fillStyle='#b4601f';g.fillRect(0,0,W2,H2);g.fillStyle='#f6f3ea';g.fillRect(14,14,W2-28,H2-28);g.fillStyle='#1f3f9c';g.textAlign='center';g.textBaseline='middle';word(g,'Kerbey Lane',W2/2,H2*.34,W2*.85,'italic 900 108px Georgia','#1f3f9c');g.font='800 70px '+FONT;g.fillText('CAFE',W2/2,H2*.72);g.fillRect(70,H2*.52,W2-140,4)});
   for(const sg of[1,-1]){const q=(e,yy)=>fr.P(e,ss+.14*sg,yy);Q(tg(tx),q(se-w/2*sg,sy),q(se-w/2*sg,sy+h),q(se+w/2*sg,sy+h),q(se+w/2*sg,sy),fr.N3.map(v=>v*sg),WH)}
   box(S,pl[0],sy-.08,pl[1],w+.2,.1,.28,C('#8f4a18'),fr.rot);box(S,pl[0],sy+h,pl[1],w+.2,.1,.28,C('#8f4a18'),fr.rot);SHA.sites.kerbeySign=[pl[0],pl[1]]}}
 /* big limestone boulder and agaves at the corner (seen in the photo) */
 {const p=fr.at(e0+.1,1.4);if(okAt(p[0],p[1],.2)){const y0=Y(p[0],p[1]);for(const[dx,dz,r,h,c]of[[0,0,.8,.55,'#cfc7b4'],[.7,.25,.5,.4,'#bdb6a2'],[-.5,.4,.45,.35,'#c7bfab']]){cyl(S,p[0]+dx,y0-.05,p[1]+dz,r,r*.55,h,C(c),7)}}
  agave(...fr.at(e0+2.3,1.7),.7);agave(...fr.at(e0+3.4,1.9),.55);agave(...fr.at(e1-.7,1.7),.6)}
 /* parking lot paint north of the building where the aerial shows the lot */
 {  for(let i=0;i<7;i++){const p=fr.at(fr.eMax+2.2+i*2.7,.2);if(okAt(p[0],p[1],.2)){const q=fr.at(fr.eMax+2.2+i*2.7,5.2);if(okAt(q[0],q[1],.2)){Q(S,[p[0],Y(p[0],p[1])+.03,p[1]],[q[0],Y(q[0],q[1])+.03,q[1]],[q[0]+fr.e[0]*.1,Y(q[0],q[1])+.03,q[1]+fr.e[1]*.1],[p[0]+fr.e[0]*.1,Y(p[0],p[1])+.03,p[1]+fr.e[1]*.1],NZ,C('#e9e6dc'));}}}}
 SHA.built.push('kerbey')}catch(e){console.error('shopsA kerbey',e)}

/* ================= Cain & Abel's, 907 W 24th: slanted steel canopy over an open patio on posts, dark planter with tall grasses,
   red letterboard, hex pole sign, steel rails, gravel side yard with shade sails, tables, cornhole, string lights ================= */
try{const main=face(-758.4,-195,{hint:[1,0],name:"Cain & Abel's",far:30,minL:6}),bw=face(-766,-200.8,{hint:[0,-1],name:"Cain & Abel's",far:30,minL:8});if(!main||!bw)throw new Error('no face');
 const y=main.y,yR=main.yR;SHA.sites.cainMain=main;
 /* yard frame: e = west of x=-764, s = north of z=-211.8 (street side) */
 const ev=[-1,-.06],el=Math.hypot(...ev),ex=ev[0]/el,ez=ev[1]/el,nx=-ez,nz=ex,ox=-764,oz=-211.8;
 const yd={o:[ox,oz],e:[ex,ez],n:[nx,nz],y,yR,rot:Math.atan2(ez,ex),N3:[nx,0,nz],eMin:-30,eMax:30,at(e,s){return[ox+ex*e+nx*s,oz+ez*e+nz*s]},P(e,s,yy){const q=this.at(e,s);return[q[0],yy,q[1]]},ok(e,s,pad){const q=this.at(e,s);return okAt(q[0],q[1],pad)}};
 SHA.sites.cain=yd;
 /* bar block: back wall of the patio (north face) */
 {const e0=bw.eMin+.2,e1=bw.eMax-.2;panel(bw,e0,e1,bw.y,bw.y+3.9,.08,34,(g,w,h,k)=>{g.fillStyle='#3d3028';g.fillRect(0,0,w,h);for(let x=0;x<w;x+=10){g.fillStyle=(x/10)&1?'#463529':'#352a22';g.fillRect(x,0,9,h)}
   const n=4,pw=w/n;for(let i=0;i<n;i++){const x=i*pw;g.fillStyle='#0f1012';g.fillRect(x+pw*.18,h*.34,pw*.64,h*.6);g.fillStyle='#8a6a3c';g.fillRect(x+pw*.2,h*.37,pw*.6,h*.2);if(i%2===0){g.fillStyle='#10141c';g.fillRect(x+pw*.22,h*.1,pw*.56,h*.2);g.fillStyle=['#3d7a4a','#4a6fb0'][i/2];g.fillRect(x+pw*.24,h*.12,pw*.52,h*.16)}else{g.fillStyle='#e8d9b0';g.fillRect(x+pw*.3,h*.1,pw*.4,h*.15)}}
   g.fillStyle='#e8553b';g.font='800 24px '+FONT;g.textAlign='center';g.fillText('OPEN',w*.5,h*.3)});}
 /* east face of the bar facing the yard */
 {const[e0,e1]=span(main,0,Math.min(main.eMax-main.eMin-.5,11));panel(main,e0,e1,y,y+3.8,.1,36,(g,w,h,k)=>{g.fillStyle='#4a3a2e';g.fillRect(0,0,w,h);for(let x=0;x<w;x+=11){g.fillStyle=(x/11)&1?'#53422f':'#3f3226';g.fillRect(x,0,10,h)}
   g.fillStyle='#1b1a19';g.fillRect(w*.56,h*.3,w*.17,h*.7);g.fillStyle='#e8d9b0';g.fillRect(w*.58,h*.34,w*.13,h*.3);for(const x of[.12,.34]){g.fillStyle='#111';g.fillRect(w*x,h*.32,w*.16,h*.38);g.fillStyle='#8a6a3c';g.fillRect(w*x+4,h*.32+4,w*.16-8,h*.38-8)}
   g.fillStyle='#e8c24a';g.font='900 30px '+FONT;g.textAlign='center';g.fillText('★',w*.46,h*.18)});bx(main,(e0+e1)/2,.4,y+3.8,e1-e0+.3,.2,.9,'#5a4a3a')}
 /* patio under the canopy: yd e from -5.9 to 10.4, s from -11.0 (bar wall) to 3.0 (front) */
 {const E0=-5.9,E1=10.4,S0=-10.9,S1=3.0,dk=C('#4a3b30'),dk2=C('#42352b');
  for(let e=E0;e<E1-.01;e+=1.6)for(let s=S0;s<S1-.01;s+=1.6){const e2=Math.min(e+1.6,E1),s2=Math.min(s+1.6,S1),q=[[e,s],[e,s2],[e2,s2],[e2,s]].map(([a,b])=>yd.at(a,b));Q(S,...q.map(p=>[p[0],Y(p[0],p[1])+.07,p[1]]),NZ,(Math.round(e/1.6+s/1.6)&1)?dk:dk2)}
  /* slanted canopy: high at the bar wall, down toward 24th St; rust top, dark underside, rust fascia */
  const hb=yR+.55,hf=y+3.1,back=-10.55,front=1.03;
  const slope=s=>clamp((s-back)/(front-back),0,1);
  const bound=(t,s)=>lerp(lerp(-6.4,-3.75,slope(s)),lerp(8.25,1.36,slope(s)),t);
  const cp=(t,s)=>yd.P(bound(t,s),s,lerp(hb,hf,slope(s)));
  const outline=[cp(0,back),cp(1,back),cp(1,front),cp(0,front)];
  Q(S,...outline,[0,1,0],C('#9a4b24'));
  const underside=outline.map(([x,h,z])=>[x,h-.16,z]).reverse();
  Q(S,...underside,[0,-1,0],C('#2a2522'));
  const fascia=(a,b,color)=>Q(S,a,[a[0],a[1]-.5,a[2]],[b[0],b[1]-.5,b[2]],b,yd.N3,C(color));
  fascia(outline[3],outline[2],'#a1502a');
  fascia(outline[0],outline[3],'#394344');
  fascia(outline[2],outline[1],'#394344');
  /* posts and beams */
  for(const s of [front-.22,-4.2])for(const t of [.07,.5,.93]){
   const [x,h,z]=cp(t,s),ground=Y(x,z);
   box(S,x,ground,z,.16,h-ground-.23,.16,C('#2f2b26'),yd.rot);
  }
  for(let k=0;k<5;k++){const s=lerp(back,front-.3,k/4),a=cp(.04,s),b=cp(.96,s);Q(S,[a[0],a[1]-.28,a[2]],[a[0],a[1]-.02,a[2]],[b[0],b[1]-.02,b[2]],[b[0],b[1]-.28,b[2]],yd.N3,C('#7d3c1d'))}
  /* fans under the canopy */
  for(let i=0;i<4;i++)for(let j=0;j<2;j++){const [x,y,z]=cp(.16+i*.225,lerp(-8,-2,j)),yy=y-.35;cyl(S,x,yy-.12,z,.05,.05,.12,C('#222'),6);for(let a=0;a<4;a++){const th=a*Math.PI/2+yd.rot;box(S,x+Math.cos(th)*.38,yy-.07,z+Math.sin(th)*.38,.76,.025,.16,C('#2e3033'),th)}}
  /* string lights under the canopy */
  for(const s of [-8,-4,-.4]){
   const low=([x,y,z])=>[x,y-.45,z];
   lampStrand(low(cp(.06,s)),low(cp(.94,s)),.35,14);
  }
  /* dark raised planter along the front, tall grasses */
  const pe0=E0-.2,pe1=E1+.2,pc=yd.at((pe0+pe1)/2,S1+.6);box(S,pc[0],Y(pc[0],pc[1]),pc[1],pe1-pe0,.8,.95,C('#26231f'),yd.rot);bx(yd,(pe0+pe1)/2,S1+.6,Y(pc[0],pc[1])+.8,pe1-pe0+.1,.06,1.05,'#3a3530');
  for(let e=pe0+.2;e<pe1-.1;e+=.38){const c=yd.at(e+Math.sin(e*9)*.12,S1+.6+Math.sin(e*5)*.3),h=1.3+(Math.sin(e*7)+1)*.45;if(!okAt(c[0],c[1],.1))continue;const y1=Y(c[0],c[1])+.8;for(const d of[-.18,.18])cyl(S,c[0]+d,y1,c[1],.09,.005,h,C(Math.sin(e*3+d*9)>0?'#b8a45a':'#8f9a4c'),4)}
  /* tables on the deck */
  SHA.cainTables=[];for(const[e,s,r]of[[-2.3,-8.2,0],[2.3,-8.2,0],[6.9,-8.2,0],[-2.8,-2.8,1.57],[2.4,-2.6,1.57],[7.6,-3.0,1.57]])if(picnic(yd,e,s,r,'#6b4a33'))SHA.cainTables.push([e,s]);
  /* hex pole sign at the west end; letterboard at the east end; steel rails at the curb; paving between */
  const hx=canvas(512,320,(g,w,h)=>{g.fillStyle='#1d1e21';g.beginPath();g.moveTo(40,40);g.lineTo(w-40,10);g.lineTo(w-10,h-90);g.lineTo(w-60,h-20);g.lineTo(30,h-60);g.closePath();g.fill();g.strokeStyle='#8a8a8c';g.lineWidth=6;g.stroke();g.fillStyle='#f1eee6';g.textAlign='center';g.textBaseline='middle';g.font='italic 700 90px Georgia,serif';g.fillText('Cain & Abels',w/2,h*.42,w-120);g.font='italic 600 34px Georgia,serif';g.fillText('est. 1991',w*.3,h*.17);g.fillText('bar and grill',w/2,h*.7)});hx._a=1;
  for(const[se,ss]of[[11.6,5.3],[11.6,4.3],[11.6,3.4]]){const ps=yd.at(se,ss);if(!okAt(ps[0],ps[1],.4))continue;const y0=Y(ps[0],ps[1]);box(S,ps[0],y0-.1,ps[1],.3,6.4,.3,C('#17181a'),yd.rot);for(const sg of[1,-1]){const q=(e,yy)=>yd.P(se+e,ss+.2*sg,yy);Q(tg(hx),q(-1.6*sg,y0+5.1),q(-1.6*sg,y0+7.1),q(1.6*sg,y0+7.1),q(1.6*sg,y0+5.1),yd.N3.map(v=>v*sg),WH)}SHA.sites.cainSign=ps;break}
  const mq=canvas(256,160,(g,w,h)=>{g.fillStyle='#c4301f';g.fillRect(0,0,w,h);g.fillStyle='#f3f1ea';g.fillRect(10,10,w-20,h-20);g.fillStyle='#161616';g.textAlign='center';g.textBaseline='middle';g.font='900 34px '+FONT;g.fillText('GO LONGHORNS',w/2,44);g.fillText('GAME ON',w/2,86);g.font='800 22px '+FONT;g.fillText('KITCHEN OPEN',w/2,128)});
  {const me=-7.6,mp=yd.at(me,4.6);if(okAt(mp[0],mp[1],.3)){const y0=Y(mp[0],mp[1]);for(const d of[-1.0,1.0]){const q=yd.at(me+d,4.6);box(S,q[0],y0,q[1],.1,1.3,.1,C('#1a1a1a'),yd.rot)}for(const sg of[1,-1]){const q=(d,yy)=>yd.P(me+d,4.6+.07*sg,yy);Q(tg(mq),q(-1.1*sg,y0+1.2),q(-1.1*sg,y0+2.6),q(1.1*sg,y0+2.6),q(1.1*sg,y0+1.2),yd.N3.map(v=>v*sg),WH)}}}
  for(let i=0;i<6;i++){const e=-5+i*2.5,c=yd.at(e,5.2),d=yd.at(e+2.3,5.2),m=yd.at(e+1.15,5.2);if(!okAt(c[0],c[1],.3)||!okAt(d[0],d[1],.3))continue;const y0=Y(c[0],c[1]);for(const h of[.05,.95])box(S,m[0],y0+h,m[1],2.3,.06,.05,C('#9a9ea2'),yd.rot);for(const q of[c,d])box(S,q[0],y0,q[1],.05,1.05,.05,C('#9a9ea2'),yd.rot)}
  for(let e=-6.2;e<11.4;e+=2)for(let s=3.9;s<6.1;s+=2){const q=[[e,s],[e,s+2],[e+2,s+2],[e+2,s]].map(([a,b])=>yd.at(a,b)),ct=yd.at(e+1,s+1);if(!okAt(ct[0],ct[1],.4))continue;Q(S,...q.map(p=>[p[0],Y(p[0],p[1])+.05,p[1]]),NZ,C('#b5b0a5'))}}

 /* the side yard east of the bar: gravel, wood fence with a painted panel, shade sails, tables, cornhole, string lights */
 const gravel=C('#b8b0a0'),gravel2=C('#aaa293');
 for(let e=-24.2;e<-5.8;e+=2)for(let s=-19.5;s<3.4;s+=2){const q=[[e,s],[e,s+2],[e+2,s+2],[e+2,s]].map(([a,b])=>yd.at(a,b)),ctr=yd.at(e+1,s+1);if(!okAt(ctr[0],ctr[1],.5))continue;Q(S,...q.map(p=>[p[0],Y(p[0],p[1])+.05,p[1]]),NZ,((e+s)/2&1)?gravel:gravel2)}
 const fenceRun=(e0,s0,e1,s1,mural)=>{const L=Math.hypot(e1-e0,s1-s0),n=Math.max(1,Math.round(L/1.9));for(let i=0;i<n;i++){const a=[lerp(e0,e1,i/n),lerp(s0,s1,i/n)],b=[lerp(e0,e1,(i+1)/n),lerp(s0,s1,(i+1)/n)],pa=yd.at(...a),pb=yd.at(...b);if(!okAt(pa[0],pa[1],.2)||!okAt(pb[0],pb[1],.2))continue;const ya=Y(pa[0],pa[1]),yb=Y(pb[0],pb[1]);
   Q(S,[pa[0],ya,pa[1]],[pa[0],ya+1.9,pa[1]],[pb[0],yb+1.9,pb[1]],[pb[0],yb,pb[1]],[yd.n[0],0,yd.n[1]],C(i%3===1&&mural?'#c4511a':(i&1?'#a97a4e':'#b58558')));box(S,pa[0],ya-.1,pa[1],.14,2.1,.14,C('#7a5a3a'),yd.rot)}};
 fenceRun(-24.2,-19.5,-24.2,2.6);fenceRun(-24.2,3.2,-9,3.2,true);
 {const mt=canvas(512,256,(g,w,h)=>{g.fillStyle='#b9815a';g.fillRect(0,0,w,h);g.fillStyle='#e9d3b0';g.beginPath();g.arc(w*.3,h*.55,h*.34,0,7);g.fill();g.fillStyle='#c4511a';g.beginPath();g.arc(w*.3,h*.55,h*.22,0,7);g.fill();g.strokeStyle='#f0e0c0';g.lineWidth=14;g.beginPath();g.moveTo(w*.5,h*.8);g.bezierCurveTo(w*.62,h*.2,w*.78,h*.9,w*.95,h*.3);g.stroke();g.fillStyle='#f0e0c0';const st=(x,yy,r)=>{g.beginPath();for(let i=0;i<10;i++){const a=i*Math.PI/5-Math.PI/2,rr=i&1?r*.4:r;g.lineTo(x+Math.cos(a)*rr,yy+Math.sin(a)*rr)}g.fill()};st(w*.55,h*.25,24);st(w*.85,h*.7,18)});
  const p0=yd.at(-9.5,3.25),p1=yd.at(-15.5,3.25);if(okAt(p0[0],p0[1],.1)&&okAt(p1[0],p1[1],.1)){const y0=Y(p0[0],p0[1]);Q(tg(mt),[p0[0],y0+.2,p0[1]],[p0[0],y0+1.8,p0[1]],[p1[0],y0+1.8,p1[1]],[p1[0],y0+.2,p1[1]],[yd.n[0],0,yd.n[1]],WH);mt._a=0}}
 /* shade sails: poles and cream triangles */
 const sail=(pts,hs)=>{const P=pts.map(([e,s],i)=>{const q=yd.at(e,s);return[q[0],Y(q[0],q[1])+hs[i],q[1]]});if(pts.some(([e,s])=>!yd.ok(e,s,.3)))return;for(const q of P)cyl(S,q[0],q[1]-hs[P.indexOf(q)]-.05,q[2],.07,.07,hs[P.indexOf(q)]+.1,C('#3a3a3c'),6);S.tri(P[0],P[1],P[2],[0,1,0],C('#ece3c8'));S.tri(P[2],P[1],P[0],[0,-1,0],C('#d8cfb4'))};
 sail([[-12,-4],[-19,-3],[-16,-11]],[3.7,3.5,3.2]);sail([[-19,-3],[-23.4,-6],[-21.5,-12]],[3.5,3.3,3.0]);
 /* tables, cornhole, string lights */
 for(const[e,s,r]of[[-11,-1,0],[-14.5,-1,0],[-18,-1.4,0],[-21.5,-3,.1],[-12.5,-9,1.57],[-16,-13,1.57],[-20.5,-9,0]])if(picnic(yd,e,s,r,'#a9784a'))SHA.cainTables.push([e,s]);
 SHA.cainHoles=[];for(const[e,s]of[[-10.5,-16.5],[-18.5,-16.5]]){const p=yd.at(e,s);if(!okAt(p[0],p[1],.2))continue;const y0=Y(p[0],p[1]);box(S,p[0],y0+.1,p[1],.6,.12,1.2,C(e>-14?'#f2e8d4':'#c4511a'),yd.rot);box(S,p[0],y0+.22,p[1],.5,.02,1.1,C(e>-14?'#d8c6a4':'#d96a24'),yd.rot);cyl(S,p[0],y0+.235,p[1]-.1,.08,.08,.01,C('#151515'),8);SHA.cainHoles.push([e,s])}
 {const mast=(e,s)=>{const q=yd.at(e,s);if(!okAt(q[0],q[1],.2))return null;cyl(S,q[0],Y(q[0],q[1]),q[1],.06,.06,3.9,C('#3a3a3c'),6);return[q[0],Y(q[0],q[1])+3.9,q[1]]};
  const A=mast(-9,3),B=mast(-17,3),Cc=mast(-23.4,-5),D=mast(-23.4,-15),E=mast(-9,-15);for(const[p,q]of[[A,B],[B,Cc],[Cc,D],[D,E],[E,A]])if(p&&q)lampStrand(p,q,.55,16)}
 SHA.built.push('cain')}catch(e){console.error('shopsA cain',e)}

/* ---- commit: solid parts on one vertex-coloured material, each textured group on its own, one instanced bulb mesh ---- */
try{const vm=new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide});addG(S,vm,true);
 for(const[tex,g]of TG)addG(g,new T.MeshLambertMaterial({map:tex,side:T.DoubleSide,alphaTest:tex._a?0.5:0}),false);
 if(SHA.bulbs.length){const im=new T.InstancedMesh(new T.SphereGeometry(.07,6,5),new T.MeshBasicMaterial({color:'#ffe6ae'}),SHA.bulbs.length);SHA.bulbs.forEach((b,i)=>im.setMatrixAt(i,M(b[0],b[1],b[2])));im.frustumCulled=false;scene.add(im)}}catch(e){console.error('shopsA commit',e)}
}
