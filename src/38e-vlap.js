/* ---------- Victory Lap: yellow two-story house with iron galleries, turf lawn, the container screen, picnic tables, string lights. Original drawing, no logos. ---------- */
if(VLF.ok)try{
const F=VLF,G=new Geo(),D=new Geo(),R1=new Geo(),Lc=new Geo(),Tf=new Geo(),rot=Math.atan2(F.e[1],F.e[0]);
const yA=(e,s)=>{const p=F.at(e,s);return Y(p[0],p[1])},P=(e,s,y)=>{const p=F.at(e,s);return[p[0],y,p[1]]},nv=(e,s)=>[F.e[0]*e+F.s[0]*s,0,F.e[1]*e+F.s[1]*s];
const Q=(g,a,b,c,d,n,col,uv=[0,1,0,1])=>{const u=[b[0]-a[0],b[1]-a[1],b[2]-a[2]],v=[c[0]-a[0],c[1]-a[1],c[2]-a[2]],k=(u[1]*v[2]-u[2]*v[1])*n[0]+(u[2]*v[0]-u[0]*v[2])*n[1]+(u[0]*v[1]-u[1]*v[0])*n[2];k>=0?g.quad(a,b,c,d,n,col,...uv):g.quad(d,c,b,a,n,col,uv[1],uv[0],uv[2],uv[3])};
const bxl=(e,s,y,w,h,d,col,r=0)=>{const p=F.at(e,s);box(G,p[0],y,p[1],w,h,d,C(col),rot+r)};
const base=Math.max(yA(0,2),yA(0,12),yA(0,22)),dk=base+.42,g2=dk+2.95,rf=dk+5.95;
/* roof and gallery floor: rounded at the south corners */
const ol=[[0,0],[F.W,0]];for(const[cx,a0]of[[F.W-3.6,0],[3.6,Math.PI/2]])for(let i=0;i<=8;i++){const a=a0+i/8*Math.PI/2;ol.push([cx+Math.cos(a)*3.6,F.D-3.6+Math.sin(a)*3.6])}
const slab=(y,h,c0,grow=0)=>{const pt=q=>{const de=q[0]-F.W/2,ds=q[1]-F.D/2,k=1+grow/10;return[F.W/2+de*k,F.D/2+ds*k]},c=P(F.W/2,F.D/2,y+h),cb=P(F.W/2,F.D/2,y);ol.forEach((q0,i)=>{const a=pt(q0),b=pt(ol[(i+1)%ol.length]),A=P(...a,y+h),B=P(...b,y+h),A0=P(...a,y),B0=P(...b,y);G.tri(c,B,A,UP,C(c0));G.tri(cb,A0,B0,[0,-1,0],C('#d8c7a0'));const m=nv(b[1]-a[1],-(b[0]-a[0])),l=Math.hypot(m[0],m[2])||1;Q(G,A0,A,B,B0,[m[0]/l,0,m[2]/l],C('#eeeae0'))})};
slab(g2-.28,.28,'#b9b0a0');slab(rf,.34,'#d9d5cb',.35);slab(rf+.34,.2,'#c9c5bb',.15);
/* yellow wall wash between the galleries is the building's own texture; doors and shutters go on top */
const door=(e0,s0,e1,s1,n,y)=>Q(D,P(e0,s0,y),P(e0,s0,y+2.5),P(e1,s1,y+2.5),P(e1,s1,y),n,C('#ffffff'));
for(const y of[dk+.02,g2+.02]){for(let i=0;i<6;i++){const s=1.6+i*3.75;door(2.06,s,2.06,s+2.5,nv(-1,0),y);door(18.24,s,18.24,s+2.5,nv(1,0),y)}for(let i=0;i<4;i++){const e=3.1+i*3.7;door(e,23.24,e+2.5,23.24,nv(0,1),y)}}
/* iron: posts, lace brackets, upper railing */
const seg=[];for(let i=2;i+1<ol.length;i++)seg.push([ol[i],ol[i+1]]);seg.unshift([[F.W,0],[F.W,F.D-3.6]]);seg.push([[0,F.D-3.6],[0,0]]);
const IR='#2b2723',ins2=([e,s])=>[F.W/2+(e-F.W/2)*.975,F.D/2+(s-F.D/2)*.98];
for(const[a0,b0]of seg){const a=ins2(a0),b=ins2(b0),L=Math.hypot(b[0]-a[0],b[1]-a[1]);if(L<.05)continue;const n=nv((b[1]-a[1])/L,-(b[0]-a[0])/L),run=(g,y,h,per)=>Q(g,P(...a,y),P(...a,y+h),P(...b,y+h),P(...b,y),n,C('#ffffff'),[0,L/per,0,1]);
 run(R1,g2,1.02,1.2);run(Lc,g2-.28-.62,.62,1.3);run(Lc,rf-.62,.62,1.3);const k=Math.max(1,Math.round(L/3.6));if(L>1.2||0)for(let i=0;i<=k;i++){const e=lerp(a[0],b[0],i/k),s=lerp(a[1],b[1],i/k),p=F.at(e,s);cyl(G,p[0],yA(e,s)-.2,p[1],.07,.07,rf-yA(e,s)+.2,C(IR),6);for(const y of[dk,g2])for(const d of[-.22,.22]){const t=L?d/L:0,q=F.at(lerp(a[0],b[0],clamp(i/k+t,0,1)),lerp(a[1],b[1],clamp(i/k+t,0,1)));box(G,q[0],(y===dk?g2-.28:rf)-.5,q[1],.07,.5,.07,C(IR))}}}
/* front deck, railing, orange steps */
{const s0=.4,s1=23.6;for(let s=s0;s<s1-.01;s+=1.16){const e=-2.3;Q(G,P(e,s,dk),P(e,s+1.16,dk),P(2.1,s+1.16,dk),P(2.1,s,dk),UP,C((Math.round(s/1.16)&1)?'#a9a294':'#b1aa9c'));Q(G,P(e,s,yA(e,s)-.3),P(e,s,dk),P(e,s+1.16,dk),P(e,s+1.16,yA(e,s)-.3),nv(-1,0),C('#8f8a7e'))}
 Q(G,P(-2.3,s1,dk-1.2),P(-2.3,s1,dk),P(2.1,s1,dk),P(2.1,s1,dk-1.2),nv(0,1),C('#8f8a7e'));
 for(let e=2.1;e<18.2;e+=1.34){const e1=Math.min(e+1.34,18.2);Q(G,P(e,23.2,dk),P(e,25.1,dk),P(e1,25.1,dk),P(e1,23.2,dk),UP,C('#b1aa9c'));Q(G,P(e,25.1,yA(e,25.1)-.4),P(e,25.1,dk),P(e1,25.1,dk),P(e1,25.1,yA(e1,25.1)-.4),nv(0,1),C('#8f8a7e'))}
 const rail=(e0,s00,e1,s11)=>{const L=Math.hypot(e1-e0,s11-s00),n=nv((s11-s00)/L,-(e1-e0)/L);Q(R1,P(e0,s00,dk),P(e0,s00,dk+1.05),P(e1,s11,dk+1.05),P(e1,s11,dk),n,C('#ffffff'),[0,L/1.2,0,1])};
 rail(-2.25,s0,-2.25,10.4);rail(-2.25,14.2,-2.25,s1);rail(-2.25,s1,2.1,s1);rail(2.1,25.05,18.2,25.05);
 for(let i=0;i<3;i++)bxl(-2.5-i*.36,12.3,dk-.14*(i+1)-.02-.14,.4,.15,3.7,'#d97b3a');
 for(let i=0;i<6;i++){const s=2.2+i*3.8;if(Math.abs(s-12.3)<2)continue;bxl(-.9,s,dk+.72,.9,.07,1.7,'#efece4');bxl(-.9,s,dk,.1,.72,1.2,'#d9d5cb');for(const d of[-.85,.85])bxl(-.9+d*.9,s,dk+.42,.3,.06,1.7,'#efece4')}}
/* gallery TVs and fans */
for(let i=0;i<4;i++){const s=3.5+i*5.3;bxl(.35,s,dk+1.92,.12,.78,1.35,'#151517');bxl(.28,s,dk+1.97,.02,.68,1.25,'#8a3fb0')}
for(let i=0;i<7;i++){const s=1.2+i*3.6,p=F.at(-.15,s);cyl(G,p[0],g2-.12,p[1],.3,.3,.1,C('#3a3d40'),10);cyl(G,p[0],g2-.02,p[1],.12,.12,.12,C('#222'),8)}
/* turf on its own fine grid, with the gold lane */
const T1=C('#3c8f35'),T2=C('#358631'),YG=C('#c9a22e');
for(let e=-21.5;e<-2.31;e+=.8)for(let s=-1.2;s<24.2;s+=.8){const e1=Math.min(e+.8,-2.3),y=(a,b)=>yA(a,b)+.1,lane=s>15.1&&s<16.8;Q(Tf,P(e,s,y(e,s)),P(e,s+.8,y(e,s+.8)),P(e1,s+.8,y(e1,s+.8)),P(e1,s,y(e1,s)),UP,lane?YG:(Math.floor(e*1.7)+Math.floor(s*1.3))&1?T1:T2)}
/* fence with the gate pylon at the southwest corner */
const fence=(e0,s0,e1,s1)=>{const L=Math.hypot(e1-e0,s1-s0),n=Math.max(1,Math.round(L/2.4)),nn=nv((s1-s0)/L,-(e1-e0)/L);for(let i=0;i<n;i++){const a=[lerp(e0,e1,i/n),lerp(s0,s1,i/n)],b=[lerp(e0,e1,(i+1)/n),lerp(s0,s1,(i+1)/n)];Q(R1,P(...a,yA(...a)),P(...a,yA(...a)+1.25),P(...b,yA(...b)+1.25),P(...b,yA(...b)),nn,C('#ffffff'),[0,2,0,1]);const p=F.at(...a);box(G,p[0],Y(p[0],p[1])-.1,p[1],.09,1.5,.09,C(IR),rot)}};
fence(-21.6,-1.2,-21.6,18.4);fence(-21.6,21.4,-21.6,24.4);fence(-21.6,24.4,-18,24.4);fence(-10,24.4,-2.3,24.4);
// Leave the opening where the venue plan connects the turf and the diner deck.
fence(-21.6,-1.3,-14,-1.3);fence(-6.2,-1.3,-4,-1.3);
{const e=-21.6,s=17.2,y=yA(e,s);for(const d of[-.95,.95]){const p=F.at(e,s+d);for(const a of[-.12,.12])for(const b of[-.12,.12])box(G,p[0]+a,y-.1,p[1]+b,.06,4.6,.06,C('#1d1d1f'),rot);for(let i=0;i<8;i++)box(G,p[0],y+i*.56,p[1],.3,.05,.3,C('#1d1d1f'),rot)}}
/* the screen: two stacked burnt orange containers and a wood stage */
const ce=-14,cs=22.6,cy=yA(ce,cs)-.05,CO='#b4521f';for(let k=0;k<2;k++){bxl(ce,cs,cy+k*2.6,6.1,2.55,2.44,CO);for(let i=0;i<=20;i++){bxl(ce-3+i*.3,cs-1.25,cy+k*2.6+.15,.14,2.25,.07,i&1?'#a64a1b':'#bd5a25');bxl(ce-3+i*.3,cs+1.25,cy+k*2.6+.15,.14,2.25,.07,'#a64a1b')}for(const d of[-.9,-.3,.3,.9]){const p=F.at(ce+3.09,cs+d);box(G,p[0],cy+k*2.6+.1,p[1],.05,2.35,.05,C('#8d7f74'),rot)}bxl(ce+3.08,cs,cy+k*2.6+.1,.04,2.35,.04,'#7a3615')}
bxl(ce,cs-1.3,cy+1.75,5.5,3.2,.16,'#17181a');for(let i=0;i<9;i++)bxl(ce-2.8+i*.7,cs-.9,cy+5.15,.05,.45,.9,'#7a3615');
for(let i=0;i<14;i++)bxl(ce-3+i*.44,cs-2.6,cy,.42,.75,2.5,i&1?'#9c6132':'#a86a38');{const p=F.at(ce+3.15,cs-2.4);cyl(G,p[0],cy,p[1],1.2,1.2,.74,C('#9c6132'),18)}for(let i=0;i<2;i++)bxl(ce-3.5-i*.35,cs-2.4,cy,.36,.5-i*.25,1.6,'#8a552b');
/* orange bars at the corners of the lawn */
for(const[e,s,w,d]of[[-4.6,21.8,4.2,1.5],[-5.2,.2,4.2,1.4]]){const y=yA(e,s);bxl(e,s,y,w,1.1,d,CO);bxl(e,s,y+1.1,w+.2,.07,d+.2,'#6e4a2c')}
/* picnic tables and cornhole */
const tables=[];for(const[e,s,r]of[[-19,2,.1],[-19,6,0],[-19,10.5,.05],[-14.6,2.5,0],[-14.6,7,.08],[-14.6,11.5,0],[-10,2,.05],[-10,6.6,0],[-6,3.6,1.6],[-6.2,7.4,1.5]]){const y=yA(e,s),w='#e9e5da';tables.push([e,s,r]);const loc=(a,b)=>{const c=Math.cos(r),q=Math.sin(r);return[e+a*c-b*q,s+a*q+b*c]},bb=(a,b,yy,wd,h,d)=>{const[x,z]=loc(a,b);bxl(x,z,y+yy,wd,h,d,w,r)};bb(0,0,.74,.85,.06,2.4);for(const a of[-.75,.75])bb(a,0,.42,.3,.06,2.4);for(const b of[-.8,.8]){bb(0,b,.4,1.7,.07,.08);for(const a of[-.35,.35])bb(a,b,0,.09,.74,.09)}}
for(const[e,s,r]of[[-5.2,11.4,0],[-5.2,13.6,0],[-12,13.2,.2],[-12.6,9.4,.1]]){const y=yA(e,s);bxl(e,s,y+.12,1.2,.1,.62,'#e8e2d4',r);bxl(e-.3,s,y+.215,.5,.02,.6,'#254f9c',r);bxl(e+.3,s-.15,y+.215,.6,.02,.3,'#f1ede4',r);bxl(e+.3,s+.15,y+.215,.6,.02,.3,'#b5322d',r);const p=F.at(e-.3,s);cyl(G,p[0],y+.235,p[1],.09,.09,.01,C('#1a1a1a'),8)}
/* string lights */
const bulbs=[];{const wire=C('#2a2a2a');for(const[s0,e1,s1]of[[3,-21.4,-.5],[8,-21.4,5],[12.4,-21.4,10],[17,-21.4,15.5],[22,-21.4,19.5]]){const y1=yA(e1,s1),p1=F.at(e1,s1);cyl(G,p1[0],y1,p1[1],.06,.06,4.6,C('#3a3a3a'),6);const N=18;let pv=null;for(let i=0;i<=N;i++){const t=i/N,p=F.at(lerp(0,e1,t),lerp(s0,s1,t)),y=lerp(rf-.1,y1+4.5,t)-Math.sin(Math.PI*t)*.9;if(pv){const dx=p[0]-pv[0],dz=p[1]-pv[2],L=Math.hypot(dx,dz)||1,nx=-dz/L*.015,nz=dx/L*.015;Q(G,[pv[0]-nx,pv[1],pv[2]-nz],[pv[0]+nx,pv[1],pv[2]+nz],[p[0]+nx,y,p[1]+nz],[p[0]-nx,y,p[1]-nz],UP,wire)}pv=[p[0],y,p[1]];if(i&&i<N)bulbs.push([p[0],y-.14,p[1]])}}}
const vm=new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide}),add=(g,m,c=true)=>addG(g,m,c);add(G,vm);const tm=new T.MeshLambertMaterial({vertexColors:true});const tf=add(Tf,tm,false);
const doorT=canvas(128,128,(g,w,h)=>{g.fillStyle='#e2b544';g.fillRect(0,0,w,h);g.fillStyle='#1e2320';g.fillRect(2,0,20,h);g.fillRect(106,0,20,h);g.strokeStyle='#343b36';for(let y=3;y<h;y+=5){for(const x of[4,108]){g.beginPath();g.moveTo(x,y);g.lineTo(x+16,y);g.stroke()}}g.fillStyle='#f6f3ea';g.fillRect(24,0,80,h);for(const x of[30,67]){g.fillStyle='#3f5664';g.fillRect(x,10,31,104);g.fillStyle='#f6f3ea';g.fillRect(x+14,10,3,104);for(let i=1;i<5;i++)g.fillRect(x,10+i*21,31,3)}});
add(D,new T.MeshLambertMaterial({map:doorT,side:T.DoubleSide}),false);
const railT=rep(canvas(128,96,(g,w,h)=>{g.clearRect(0,0,w,h);g.fillStyle='#1c1b1a';g.fillRect(0,0,w,7);g.fillRect(0,86,w,6);for(let x=4;x<w;x+=13)g.fillRect(x,0,4,h)}));
const laceT=rep(canvas(160,80,(g,w,h)=>{g.clearRect(0,0,w,h);g.strokeStyle='#2b2723';g.lineWidth=4;g.strokeRect(-4,3,w+8,30);for(let x=0;x<w;x+=20){g.beginPath();g.arc(x+10,18,9,0,7);g.stroke();g.beginPath();g.moveTo(x,33);g.lineTo(x+10,18);g.lineTo(x+20,33);g.stroke()}g.lineWidth=5;g.beginPath();g.moveTo(0,80);g.quadraticCurveTo(6,38,60,36);g.moveTo(w,80);g.quadraticCurveTo(w-6,38,w-60,36);g.stroke();g.lineWidth=3;for(const x of[14,w-14])for(const r of[7,12]){g.beginPath();g.arc(x,46,r,0,7);g.stroke()}}));
const am=t=>new T.MeshLambertMaterial({map:t,side:T.DoubleSide,alphaTest:.45,transparent:false});add(R1,am(railT),false);add(Lc,am(laceT),false);
{const im=new T.InstancedMesh(new T.SphereGeometry(.075,6,5),new T.MeshBasicMaterial({color:'#ffe6ae'}),bulbs.length);bulbs.forEach((b,i)=>im.setMatrixAt(i,M(b[0],b[1],b[2])));im.frustumCulled=false;scene.add(im)}
/* lettering */
const face=(tex,w,h,e,s,y,ne,ns,basic)=>{const m=new T.Mesh(new T.PlaneGeometry(w,h),new (basic?T.MeshBasicMaterial:T.MeshLambertMaterial)({map:tex}));const p=F.at(e,s),n=nv(ne,ns);m.position.set(p[0],y,p[1]);m.rotation.y=Math.atan2(n[0],n[2]);scene.add(m);return m};
const diner=blds.find(b=>b.name==='The Diner at Victory Lap');
if(diner){
 const shell=new Geo(),tint=C('#a95233'),light=C('#c4c09f'),trim=C('#dfd9c9'),roof=C('#525054');
 const bottom=diner.base,top=diner.roof-.52;
 for(let i=0;i<diner.poly.length;i++){
  const [x,z]=diner.poly[i],[xx,zz]=diner.poly[(i+1)%diner.poly.length];
  const len=Math.hypot(xx-x,zz-z),ux=(xx-x)/len,uz=(zz-z)/len;
  const at=(u,y,d)=>[x+ux*u+uz*d,y,z+uz*u-ux*d];
  const surface=Math.min(x,xx)<-337.4?light:tint;
  const part=(u,y,d,w,h,depth,color)=>box(shell,...at(u,y,d),w,h,depth,color,Math.atan2(uz,ux));
  Q(shell,at(0,bottom,0),at(0,top,0),at(len,top,0),at(len,bottom,0),[uz,0,-ux],surface);
  part(len/2,top,.02,len+.07,.26,.18,trim);
  if(-ux>.85&&len>8&&z>-230&&zz>-230){
   for(let y=bottom+.18;y<top;y+=.21)part(len/2,y,.015,len,.022,.031,C('#86432e'));
   for(const f of [.18,.5,.82]){
    const u=len*f;
    part(u,top-2.20,.11,1.86,1.68,.08,trim);
    part(u,top-2.12,.156,1.68,1.52,.05,C('#516267'));
    for(const d of [-.29,.29])part(u+d,top-2.12,.192,.043,1.52,.019,trim);
   }
   const [entryX,,entryZ]=at(len*.5,0,1),ground=Y(entryX,entryZ);
   part(len*.5,ground+.19,.17,1.3,2.34,.23,C('#3d3026'));
   part(len*.5,ground+.45,.305,1.02,1.96,.023,C('#566b6b'));
   part(len*.5,ground+2.67,.62,len+.10,.17,1.34,C('#ae572f'));
   part(len*.5,ground+2.9,.15,3.72,.52,.19,C('#e7dac6'));
   const sign=canvas(384,72,(g,w,h)=>{
    g.fillStyle='#e7dac6';g.fillRect(0,0,w,h);
    g.fillStyle='#823a24';g.textAlign='center';g.textBaseline='middle';
    g.font='900 41px Georgia,serif';g.fillText('THE DINER',w/2,h/2+2);
   });
   const [sx,sy,sz]=at(len*.5,ground+3.15,.255);
   const label=new T.Mesh(new T.PlaneGeometry(3.61,.47),new T.MeshLambertMaterial({map:sign}));
   label.position.set(sx,sy,sz);label.rotation.y=Math.atan2(uz,-ux);scene.add(label);
   for(let i=0;i<3;i++)part(len*.5,ground-i*.025,.38+i*.22,1.72,.16-i*.035,.32,C('#a29a8d'));
  }
 }
 fillR(shell,[diner.poly],top+.22,roof,false);
 const gable=[[-340.42,-234.6],[-336.94,-230.35],[-332.55,-233.9],[-336.02,-238.08]];
 const [a,b,c,d]=gable.map(([x,z])=>[x,top+.14,z]);
 const p=[(a[0]+b[0])/2,top+1.23,(a[2]+b[2])/2],q=[(c[0]+d[0])/2,top+1.23,(c[2]+d[2])/2];
 Q(shell,a,p,q,d,UP,roof);Q(shell,b,c,q,p,UP,roof);
 shell.tri(a,b,p,[-.77,0,.63],light);shell.tri(c,d,q,[.77,0,-.63],light);
 add(shell,vm);

 // The venue plan shows a wood deck between the diner and the turf.
 const deck=new Geo();
 for(let z=-226.5;z<=-220.1;z+=.22){
  const x=-330.5-(z+226.5)*.088,y=Y(x,z)+.028;
  box(deck,x,y,z,8.0,.047,.213,C(Math.round(z/.22)%2?'#a98e72':'#b69a7c'),rot);
 }
 add(deck,vm,false);
}
const signT=canvas(640,128,(g,w,h)=>{g.fillStyle='#f5efdf';g.fillRect(0,0,w,h);g.strokeStyle='#c8571b';g.lineWidth=5;g.strokeRect(8,8,w-16,h-16);g.fillStyle='#c8571b';g.textAlign='center';g.textBaseline='middle';g.font='900 74px "Public Sans",Arial Narrow,Arial,sans-serif';g.fillText('VICTORY LAP',w/2,h/2+4,w-190);g.font='800 18px "Public Sans",Arial,sans-serif';for(const[x,a,b]of[[58,'COLD','BEER'],[w-58,'GOOD','TIMES']]){g.fillText(a,x,h/2-12);g.fillText(b,x,h/2+12)}});
bxl(-.36,12.3,g2-.55,.1,1,4.7,'#e9e3d2');face(signT,4.6,.92,-.43,12.3,g2-.05,-1,0);{const b=F.at(10,F.D+.3);face(signT,3.6,.72,10.2,F.D+.12,g2-.14,0,1)}
const pyl=canvas(256,512,(g,w,h)=>{const r=[['VICTORY LAP','#c8571b','#fff'],['UNION 24','#f3f1ea','#26282b'],['LEASING OFFICE','#f3f1ea','#26282b'],['STARBUCKS COFFEE','#f3f1ea','#26282b'],['THE DINER','#f3f1ea','#26282b'],['VICTORY LAP','#c8571b','#fff']];r.forEach(([t,b,f],i)=>{g.fillStyle='#1d1d1f';g.fillRect(0,i*h/6,w,h/6);g.fillStyle=b;g.fillRect(6,i*h/6+4,w-12,h/6-8);g.fillStyle=f;g.font='800 30px "Public Sans",Arial,sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillText(t,w/2,(i+.5)*h/6+2,w-28)})});
{const y=yA(-21.6,17.2);for(const k of[-1,1])face(pyl,1.55,3.1,-21.6+k*.04,17.2,y+2.75,k,0)}
/* the big screen plays its own slides while you are near */
const sc=document.createElement('canvas');sc.width=640;sc.height=360;const sg=sc.getContext('2d'),stx=new T.CanvasTexture(sc);stx.colorSpace=T.SRGBColorSpace;let sn=0;
const slide=()=>{const w=640,h=360,k=sn%5;sg.fillStyle=k&1?'#bf5700':'#17324d';sg.fillRect(0,0,w,h);sg.fillStyle='rgba(255,255,255,.08)';for(let i=0;i<7;i++){sg.beginPath();sg.moveTo(i*130-60+(sn*17)%60,0);sg.lineTo(i*130+(sn*17)%60,0);sg.lineTo(i*130-160,h);sg.lineTo(i*130-220,h);sg.fill()}sg.fillStyle='#fff';sg.textAlign='center';sg.textBaseline='middle';const t=(s,y,z,c='#fff')=>{sg.fillStyle=c;sg.font=`900 ${z}px "Public Sans",Arial,sans-serif`;sg.fillText(s,w/2,y,w-50)};
 if(k===0){t('GAME DAY ON THE LAWN',130,60);t('HOOK ’EM',235,96,'#ffb066')}else if(k===1){t('TEXAS',110,90);t('make some noise',220,54)}else if(k===2){t('4TH QUARTER',80,52,'#ffb066');t('TEXAS BALL',175,84);t('3RD AND LONG PATIENCE',280,40)}else if(k===3){t('LAWN RULES',80,66);t('1. Be nice  2. No cleats on the turf',190,34);t('3. Horns up',260,44)}else{t('TRIVIA BREAK',90,60,'#ffb066');t('How many steps to the Tower deck?',200,34);t('Answer after the next touchdown',270,28)}
 sg.fillStyle='#101418';sg.fillRect(0,h-34,w,34);sg.fillStyle='#e8e4da';sg.font='700 18px "Public Sans",Arial,sans-serif';sg.textAlign='left';const c=(sn*53)%w;sg.fillText('LIVE FROM W 24TH  •  TURF IS FREE, TOUCHDOWNS ARE EARNED  •  WATER STATION BY THE STEPS  •',20-c*.5,h-16);stx.needsUpdate=true;sn++};slide();
face(stx,5.3,3,ce,cs-1.4,cy+3.35,0,-1,true);
setInterval(()=>{if(typeof me!=='undefined'&&me&&!document.hidden&&Math.hypot(me.x-F.o[0],me.z-F.o[1])<140)slide()},4000);
F.tables=tables;F.dk=dk;
}catch(e){console.error('vlap',e)}
