/* ---------- 38h: residence hall fronts (entry canopies, arcades, tile eaves, balconies, bike racks, courtyard furniture, plain-lettered signs, patio shade at dining doors) ----------
   All shapes and lettering are original. Dorm buildings have no b.code, so 30-world gave them no doorway: this file picks a front edge per hall and exports DORMS[key] = {x,z,nx,nz,y,rot,lab} for 71c-dorms.js. */
const DORMS={};
{
const STY=[
 [/^Jester East/,{lab:'JESTER EAST',can:1,bike:3,court:3,tile:0}],
 [/^Jester West/,{lab:'JESTER WEST',can:1,bike:3,court:3,tile:0}],
 [/^San Jacinto Hall/,{lab:'SAN JACINTO',can:1,bike:3,court:2,tile:0}],
 [/^Moore-Hill/,{lab:'MOORE-HILL',can:1,bike:2,court:4,tile:1}],
 [/^Brackenridge/,{lab:'BRACKENRIDGE',can:1,bike:2,court:4,tile:1}],
 [/^Roberts Hall/,{lab:'ROBERTS',can:1,bike:2,court:3,tile:1}],
 [/^Prather/,{lab:'PRATHER',can:1,bike:2,court:3,tile:1}],
 [/^Creekside/,{lab:'CREEKSIDE',can:1,bike:3,court:2,bal:2}],
 [/^Littlefield Dorm/,{lab:'LITTLEFIELD',arc:1,bike:1,court:2,tile:1}],
 [/^Andrews/,{lab:'ANDREWS',arc:1,bike:1,court:2,tile:1}],
 [/^Blanton Dorm/,{lab:'BLANTON',arc:1,bike:1,court:2,tile:1}],
 [/^Carothers/,{lab:'CAROTHERS',arc:1,bike:1,court:2,tile:1}],
 [/^Kinsolving/,{lab:'KINSOLVING',arc:1,bike:2,court:3,tile:1}],
 [/^Almetris Duren/,{lab:'DUREN',can:1,bike:3,court:2,bal:3}]
];
const gc=new Map(),gOf=(x,z)=>{const k=Math.floor(x/250)+'|'+Math.floor(z/250);let g=gc.get(k);if(!g){g=new Geo();gc.set(k,g)}return g};
const mat=new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide}),pgeo={};
const plane=w=>pgeo[w]||(pgeo[w]=new T.PlaneGeometry(w,w*.1875));
const sm={},sign=(x,y,z,nx,nz,txt,w,bg='#15233f',fg='#ffffff')=>{try{const k=txt+bg+fg;const m=sm[k]||(sm[k]=new T.MeshBasicMaterial({map:signTex(txt,bg,fg)}));const o=new T.Mesh(plane(w),m);o.position.set(x,y,z);o.rotation.y=Math.atan2(nx,nz);scene.add(o)}catch(e){}};
const okAt=(x,z)=>free(x,z)&&!(typeof onRoadAt==='function'&&onRoadAt(x,z,1.2));
const rack=(G,x,y,z,rot,n)=>{for(let i=0;i<n;i++){const u=(i-(n-1)/2)*.62;const px=x+Math.cos(rot)*u,pz=z+Math.sin(rot)*u;box(G,px,y,pz,.05,.8,.05,C('#8a9096'),rot);box(G,px+Math.cos(rot)*.3,y,pz+Math.sin(rot)*.3,.05,.8,.05,C('#8a9096'),rot);box(G,px+Math.cos(rot)*.15,y+.78,pz+Math.sin(rot)*.15,.38,.05,.05,C('#8a9096'),rot)}box(G,x,y,z,n*.62+.2,.03,.5,C('#6f7378'),rot)};
const bench=(G,x,y,z,rot)=>{box(G,x,y+.45,z,1.6,.08,.45,C('#8a5a33'),rot);box(G,x,y+.75,z,1.6,.4,.07,C('#8a5a33'),rot);for(const u of[-.7,.7])box(G,x+Math.cos(rot)*u,y,z+Math.sin(rot)*u,.08,.45,.4,C('#3a3d42'),rot)};
const table=(G,x,y,z,col)=>{cyl(G,x,y,z,.07,.07,.75,C('#3a3d42'),6);box(G,x,y+.75,z,1.4,.06,1.4,C(col));for(const[a,b]of[[1,0],[-1,0],[0,1],[0,-1]])box(G,x+a*1.05,y+.45,z+b*1.05,.5,.06,.5,C('#3a3d42'))};
const shrub=(G,x,y,z,r)=>{box(G,x,y,z,r*1.3,.4,r*1.3,C('#7a6a55'));cyl(G,x,y+.4,z,r*.8,.1,r*1.2,C('#4d7a3a'),7)};
for(const[re,s]of STY){const b=blds.find(q=>re.test(q.name));if(!b)continue;try{
 const P=b.poly,n=P.length;let best=null;
 for(let i=0;i<n;i++){const a=P[i],c=P[(i+1)%n],L=Math.hypot(c[0]-a[0],c[1]-a[1]);if(L<7)continue;const nx=(c[1]-a[1])/L,nz=-(c[0]-a[0])/L,mx=(a[0]+c[0])/2,mz=(a[1]+c[1])/2;if(!free(mx+nx*3,mz+nz*3))continue;const nd=near(mx+nx*5,mz+nz*5);if(!nd)continue;const sc=Math.hypot(nd.x-mx,nd.z-mz)-Math.min(L,22)*.5;if(!best||sc<best.sc)best={sc,a,c,L,nx,nz,mx,mz}}
 if(!best)continue;const{a,c,L,nx,nz,mx,mz}=best,rot=Math.atan2(c[1]-a[1],c[0]-a[0]),cs=Math.cos(rot),sn=Math.sin(rot),y=Y(mx+nx*1.5,mz+nz*1.5),h=Math.max(8,b.roof-b.base);
 const G=gOf(mx,mz),Pt=(d,u=0)=>[mx+nx*d+cs*u,mz+nz*d+sn*u];
 DORMS[b.name]={x:mx,z:mz,nx,nz,y,rot,lab:s.lab,b};
 /* doorway: dark frame, two glass leaves, a concrete landing */
 {const p=Pt(.12);box(G,p[0],y,p[1],3.4,2.9,.24,C('#2d3a44'),rot);for(const u of[-.8,.8]){const q=Pt(.26,u);box(G,q[0],y+.05,q[1],1.4,2.6,.06,C('#7d97a6'),rot)}const l=Pt(1.4);box(G,l[0],y-.02,l[1],4.6,.12,2.8,C('#b9b3a6'),rot)}
 if(s.can){/* flat entry canopy on four posts */
  const q=Pt(1.6);box(G,q[0],y+3.5,q[1],7.4,.32,3.6,C('#3f4650'),rot);box(G,q[0],y+3.82,q[1],7.4,.08,3.6,C('#bf5700'),rot);for(const u of[-3.2,3.2])for(const d of[.5,3.1]){const p=Pt(d,u);box(G,p[0],y,p[1],.26,3.5,.26,C('#d8d3c6'),rot)}
  const f=Pt(3.45);sign(f[0],y+3.55,f[1],nx,nz,s.lab,5.4);}
 if(s.arc){/* arcade: piers and a beam, tile roof strip */
  const span=Math.min(L-3,20),cnt=Math.max(3,Math.floor(span/3.2));for(let i=0;i<=cnt;i++){const u=(i/cnt-.5)*span,p=Pt(2.5,u);box(G,p[0],y,p[1],.55,3.7,.55,C('#d8c8a8'),rot);const q=Pt(2.5,u+(span/cnt)*.5);if(i<cnt){const w=span/cnt-.55;box(G,q[0],y+3.0,q[1],w,.7,.4,C('#d8c8a8'),rot);box(G,q[0],y+3.0,q[1],w*.5,.18,.46,C('#cdb88e'),rot)}}
  const q=Pt(1.3);box(G,q[0],y+3.7,q[1],span+1,.35,2.9,C('#d8c8a8'),rot);box(G,q[0],y+4.05,q[1],span+1.2,.14,3.2,C('#b5532f'),rot);const f=Pt(2.85);sign(f[0],y+3.9,f[1],nx,nz,s.lab,5,'#4a3426','#f1e6cc')}
 if(s.tile){/* terracotta eave and cornice band along the front and the longer free edges */
  const top=y+h;let k=0;const E=P.map((p,i)=>{const d=P[(i+1)%n];return{p,d,L:Math.hypot(d[0]-p[0],d[1]-p[1])}}).filter(e=>e.L>=6).sort((u,v)=>v.L-u.L).slice(0,6);
  for(const e of E){const ex=(e.d[1]-e.p[1])/e.L,ez=-(e.d[0]-e.p[0])/e.L,mx2=(e.p[0]+e.d[0])/2,mz2=(e.p[1]+e.d[1])/2;if(!free(mx2+ex*2,mz2+ez*2))continue;const r2=Math.atan2(e.d[1]-e.p[1],e.d[0]-e.p[0]),o=Math.min(1,2/e.L)+.45;box(G,mx2+ex*.55,top-.35,mz2+ez*.55,e.L-.4,.18,1.3,C('#b5532f'),r2);box(G,mx2+ex*.2,top-1.1,mz2+ez*.2,e.L-.4,.4,.5,C('#d6c7a4'),r2);if(++k>=4)break}}
 if(s.bal){/* shallow balconies with rails, two or three levels */
  const cols=Math.max(2,Math.floor(Math.min(L-4,18)/4.5));for(let lv=0;lv<s.bal;lv++){const yy=y+3.6+lv*3.5;if(yy>y+h-2)break;for(let i=0;i<cols;i++){const u=(i-(cols-1)/2)*4.5,p=Pt(.7,u);box(G,p[0],yy,p[1],2.3,.14,1.4,C('#c9c2b4'),rot);const r=Pt(1.38,u);box(G,r[0],yy+.14,r[1],2.3,.95,.05,C('#4a5560'),rot);for(const e of[-1.12,1.12]){const r2=Pt(.7,u+e);box(G,r2[0],yy+.14,r2[1],.05,.95,1.4,C('#4a5560'),rot)}}}}
 /* bike racks beside the door */
 for(let i=0;i<s.bike;i++){const u=(i%2?1:-1)*(5.5+Math.floor(i/2)*3.6),p=Pt(2.3,u);if(okAt(p[0],p[1]))rack(G,p[0],Y(p[0],p[1]),p[1],rot,5)}
 /* courtyard: benches, shrubs, a picnic table */
 for(let i=0;i<s.court;i++){const side=i%2?1:-1,u=side*(7.5+Math.floor(i/2)*3.2),d=i<2?4.2:6.4,p=Pt(d,u),yy=Y(p[0],p[1]);if(!okAt(p[0],p[1]))continue;if(i%3===0)bench(G,p[0],yy,p[1],rot);else if(i%3===1)shrub(G,p[0],yy,p[1],1.1);else table(G,p[0],yy,p[1],'#8a5a33')}
 /* a plain wall plaque with the hall name, mid height */
 {const p=Pt(.14,Math.min(L*.25,6));sign(p[0],y+Math.min(h*.5,8),p[1],nx,nz,s.lab+' HALL',4,'#e9e1cf','#3a2b20')}
}catch(e){console.warn('38h',s.lab,e)}}
/* patio shade at the dining doors named in the map data */
for(const[nm,lab,col]of[['Jester City Limits','JESTER CITY LIMITS','#bf5700'],['Jester City Market','JESTER CITY MARKET','#2d6a4f'],['Kins Dining','KINS DINING','#7a2e2e'],['Littlefield Patio Cafe','PATIO CAFE','#2d5a8a']]){try{
 const q=pois.find(p=>Array.isArray(p)&&p[0]==='po'&&p[3]===nm);if(!q)continue;const nd=near(q[1],q[2]);if(!nd)continue;let dx=nd.x-q[1],dz=nd.z-q[2];const dl=Math.hypot(dx,dz)||1;dx/=dl;dz/=dl;let x=q[1],z=q[2],k=0;while(!okAt(x,z)&&k<10){x+=dx;z+=dz;k++}if(k>=10)continue;
 const G=gOf(x,z),y=Y(x,z),rot=Math.atan2(dx,-dz)-Math.PI/2;
 for(const[a,b]of[[-1.8,-1.8],[1.8,-1.8],[-1.8,1.8],[1.8,1.8]])box(G,x+a,y,z+b,.18,3,.18,C('#3f4650'));
 box(G,x,y+3,z,4.2,.16,4.2,C(col));sign(x+dx*2.15,y+2.55,z+dz*2.15,dx,dz,lab,3.6,col);
 for(const[a,b]of[[-.9,0],[.9,.3]]){table(G,x+a,y,z+b,'#d9d2c0')}
}catch(e){console.warn('38h patio',nm,e)}}
for(const G of gc.values())if(G.p.length){const m=new T.Mesh(G.build(),mat);m.receiveShadow=true;m.castShadow=true;scene.add(m)}
}
