/* 'Hi, How Are You' wall at 21st and Guadalupe plus sourced construction sites (2026-11-29). Original frog and lettering; homage in lettering and colour only. */
{
 const MX=-267.0,MZ=243.3;
 /* find a mapped building whose edge sits within 9 m of the mural point; the original building was demolished in 2023, so normally none is found and a free-standing wall is built */
 let hit=null;
 try{for(const b of blds){if(Math.abs(b.cx-MX)>80||Math.abs(b.cz-MZ)>80)continue;b.poly.forEach((a,i)=>{const c=b.poly[(i+1)%b.poly.length],L=Math.hypot(c[0]-a[0],c[1]-a[1]);if(L<6)return;const d=segDist(MX,MZ,[a[0],a[1],c[0],c[1]])[0];if(d<9&&(!hit||d<hit.d))hit={d,b,a,c,L,nx:(c[1]-a[1])/L,nz:-(c[0]-a[0])/L}})}}catch(e){hit=null}
 const tex=canvas(1024,512,(g,w,h)=>{
  g.fillStyle='#e8e3d2';g.fillRect(0,0,w,h);
  for(let i=0;i<260;i++){g.fillStyle='rgba(120,110,90,'+(Math.random()*.05)+')';g.fillRect(Math.random()*w,Math.random()*h,18+Math.random()*30,3)}
  g.strokeStyle='#15233f';g.lineWidth=6;g.strokeRect(10,10,w-20,h-20);
  /* original frog: round green body, dome eyes, wide smile, waving arm */
  const fx=250,fy=300;g.lineWidth=7;g.lineJoin='round';g.lineCap='round';
  g.fillStyle='#6bbf59';g.strokeStyle='#15233f';
  for(const s of[-1,1]){g.beginPath();g.ellipse(fx+s*105,fy+170,58,24,s*.15,0,TAU);g.fill();g.stroke()}
  g.beginPath();g.ellipse(fx,fy+30,150,150,0,0,TAU);g.fill();g.stroke();
  g.fillStyle='#d9efb0';g.beginPath();g.ellipse(fx,fy+75,92,86,0,0,TAU);g.fill();
  g.fillStyle='#6bbf59';g.beginPath();g.moveTo(fx+135,fy+20);g.quadraticCurveTo(fx+215,fy-40,fx+200,fy-120);g.lineTo(fx+168,fy-112);g.quadraticCurveTo(fx+172,fy-50,fx+110,fy-10);g.closePath();g.fill();g.stroke();
  g.beginPath();g.arc(fx+185,fy-128,24,0,TAU);g.fill();g.stroke();
  for(const s of[-1,1]){g.fillStyle='#6bbf59';g.beginPath();g.arc(fx+s*68,fy-100,56,0,TAU);g.fill();g.stroke();g.fillStyle='#fff';g.beginPath();g.arc(fx+s*68,fy-100,38,0,TAU);g.fill();g.stroke();g.fillStyle='#15233f';g.beginPath();g.arc(fx+s*58,fy-96,15,0,TAU);g.fill()}
  g.fillStyle='#f4a3a3';for(const s of[-1,1]){g.beginPath();g.ellipse(fx+s*96,fy+8,22,13,0,0,TAU);g.fill()}
  g.strokeStyle='#15233f';g.lineWidth=7;g.beginPath();g.arc(fx,fy-5,68,.25,Math.PI-.25);g.stroke();
  g.fillStyle='#f2d24b';g.strokeStyle='#15233f';g.lineWidth=4;g.beginPath();for(let i=0;i<10;i++){const r=i%2?10:24,a=-Math.PI/2+i*Math.PI/5;g.lineTo(450+Math.cos(a)*r,120+Math.sin(a)*r)}g.closePath();g.fill();g.stroke();
  /* lettering */
  g.fillStyle='#15233f';g.textAlign='left';g.textBaseline='alphabetic';
  g.font='900 150px "Arial Black",Impact,Arial,sans-serif';g.fillText('HI, HOW',470,230,505);g.fillText('ARE YOU',470,390,505);
  g.fillStyle='#f2d24b';g.font='800 30px Arial,sans-serif';g.fillText('21st & Guadalupe',476,455);
 });
 const mat=new T.MeshLambertMaterial({map:tex,side:T.DoubleSide});
 if(hit){
  const e=hit,ex=MX,ez=MZ,y=Y(ex,ez)+1.6,m=new T.Mesh(new T.PlaneGeometry(10,5),mat);
  m.position.set(ex+e.nx*.3,y+2.5,ez+e.nz*.3);m.rotation.y=Math.atan2(e.nx,e.nz);scene.add(m);
 }else if(free(MX,MZ)){
  /* free-standing brick wall along 21st St, mural on the south face (inferred from OSM node position) */
  const y=Y(MX,MZ),G=new Geo();
  box(G,MX,y-.4,MZ,12,6.4,.5,C('#a8553a'));box(G,MX,y+5.85,MZ,12.4,.35,.8,C('#8f4630'));box(G,MX,y-.5,MZ,12.4,.7,.8,C('#8f4630'));
  const m=new T.Mesh(new T.PlaneGeometry(10.4,5.2),mat);m.position.set(MX,y+2.6,MZ+.27);scene.add(m);
  const o=new T.Mesh(G.build(),mats.r);o.castShadow=o.receiveShadow=true;scene.add(o);
 }
 (window.__pins=window.__pins||[]).push({x:MX,z:MZ,s:'Hi, How Are You wall',bg:'#f2d24b',fg:'#15233f'});

 /* ---- construction sites with sources (see data-prep/shops-2026-11-29.md) ---- */
 const GRN=C('#2f6b3a'),GRY=C('#8a8d90'),YEL=C('#e8b720'),ORG=C('#f26a1b'),WHT=C('#f1efe8'),RED=C('#c8382b');
 const site=(poly,craneAt,cr,roadEdge)=>{
  const G=new Geo();
  poly.forEach((a,i)=>{const c=poly[(i+1)%poly.length],L=Math.hypot(c[0]-a[0],c[1]-a[1]);if(L<1)return;const rot=Math.atan2(c[1]-a[1],c[0]-a[0]),n=Math.max(1,Math.round(L/3));
   for(let k=0;k<=n;k++){const x=a[0]+(c[0]-a[0])*k/n,z=a[1]+(c[1]-a[1])*k/n;box(G,x,Y(x,z)-.2,z,.14,2.5,.14,GRY)}
   const mx=(a[0]+c[0])/2,mz=(a[1]+c[1])/2;box(G,mx,Y(mx,mz)+.1,mz,L,2.1,.06,GRN,rot);box(G,mx,Y(mx,mz)+2.2,mz,L,.08,.1,GRY,rot);
   if(i===roadEdge){for(let k=0;k<4;k++){const t=(k+.5)/4,x=a[0]+(c[0]-a[0])*t,z=a[1]+(c[1]-a[1])*t,ox=-(c[1]-a[1])/L*1.6,oz=(c[0]-a[0])/L*1.6;
     box(G,x+ox,Y(x,z)+.5,z+oz,2.2,.3,.12,k%2?WHT:RED,rot);box(G,x+ox,Y(x,z)+.9,z+oz,2.2,.3,.12,k%2?RED:WHT,rot);
     const q=k===3?0:1.5;cyl(G,x+ox*1.5+q,Y(x,z),z+oz*1.5,.28,.12,.75,ORG,8)}}});
  /* tower crane */
  const [cx,cz]=craneAt,y=Y(cx,cz),H=44;
  box(G,cx,y,cz,5,.6,5,C('#9a9a96'));box(G,cx,y,cz,1.4,H,1.4,YEL);for(let h=3;h<H;h+=4)box(G,cx,y+h,cz,1.9,.18,1.9,YEL);
  box(G,cx+Math.cos(cr)*18,y+H,cz+Math.sin(cr)*18,46,1.1,1.1,YEL,cr);
  box(G,cx-Math.cos(cr)*13,y+H-1.4,cz-Math.sin(cr)*13,5,2.6,2.4,C('#6d6f72'),cr);box(G,cx+.9*Math.cos(cr),y+H+1,cz+.9*Math.sin(cr),2.2,2.6,2.2,C('#d9d6c8'),cr);
  box(G,cx,y+H+1.1,cz,.6,5,.6,YEL);box(G,cx+Math.cos(cr)*30,y+H-6,cz+Math.sin(cr)*30,.08,6,.08,GRY);box(G,cx+Math.cos(cr)*30,y+H-7,cz+Math.sin(cr)*30,.9,.5,.9,C('#333'));
  const m=new T.Mesh(G.build(),mats.r);m.castShadow=true;m.frustumCulled=false;scene.add(m);
 };
 // Ayn Rand Center, August 2026 site photographs, before above-grade construction.
 {
  const lot=[[-912.0,212.5],[-861.4,216.8],[-865.8,273.0],[-916.4,268.7]];
  const earth=C('#99816b'),posts=C('#8d8b84'),wire=C('#7a7970'),G=new Geo();
  const at=(u,v,h)=>{
   const x=lerp(lerp(lot[0][0],lot[1][0],u),lerp(lot[3][0],lot[2][0],u),v);
   const z=lerp(lerp(lot[0][1],lot[1][1],u),lerp(lot[3][1],lot[2][1],u),v);
   return [x,Y(x,z)+h,z];
  };
  for(let i=0;i<20;i++)for(let j=0;j<22;j++){
   const u=i/20,v=j/22,a=(i+1)/20,b=(j+1)/22;
   G.quad(at(u,v,.12),at(u,b,.12),at(a,b,.12),at(a,v,.12),UP,earth);
  }
  for(let i=0;i<lot.length;i++){
   const a=lot[i],b=lot[(i+1)%lot.length],angle=Math.atan2(b[1]-a[1],b[0]-a[0]);
   const count=Math.ceil(Math.hypot(b[0]-a[0],b[1]-a[1])/2.6);
   const p=(j,h)=>{const x=lerp(a[0],b[0],j/count),z=lerp(a[1],b[1],j/count);return [x,Y(x,z)+h,z]};
   for(let j=0;j<count;j++){
    box(G,...p(j,0),.086,1.88,.086,posts,angle);
    for(const h of [.16,1.72]){
     const n=[Math.sin(angle),0,-Math.cos(angle)];
     const end=(k,offset)=>{const q=p(k,h);return [q[0],q[1]+offset,q[2]]};
     G.quad(end(j,0),end(j,.044),end(j+1,.044),end(j+1,0),n,wire);
     G.quad(end(j+1,0),end(j+1,.044),end(j,.044),end(j,0),n.map(v=>-v),wire);
    }
    for(let k=0;k<5;k++)box(G,...p(j+(k+.5)/5,.19),.018,1.52,.019,wire,angle);
   }
  }
  const mesh=new T.Mesh(G.build(),mats.r);
  scene.add(mesh);
 }
 // West Forty, 1008 West 25½. November 20, 2026 street photos show
 // the cleared site and street barriers. See wc-exterior-references.md.
 {
  const G=new Geo(),westNorth=[-877.8,-481.92],eastNorth=[-841.35,-479.56];
  const eastSouth=[-844.25,-440.75],westSouth=[-880.58,-442.49];
  const screen=C('#303130'),post=C('#656663'),soil=C('#9b8769');
  const lot=[westNorth,eastNorth,eastSouth,[-865.2,-440.94],[-869.5,-441.25],westSouth];
  const ground=(u,v)=>{
   const x=lerp(lerp(westNorth[0],eastNorth[0],u),lerp(westSouth[0],eastSouth[0],u),v);
   const z=lerp(lerp(westNorth[1],eastNorth[1],u),lerp(westSouth[1],eastSouth[1],u),v);
   return [x,Y(x,z)+.094,z];
  };
  for(let i=0;i<14;i++)for(let j=0;j<15;j++)
   G.quad(ground(i/14,j/15),ground(i/14,(j+1)/15),ground((i+1)/14,(j+1)/15),ground((i+1)/14,j/15),UP,soil);
  for(let side=0;side<lot.length;side++){
   const a=lot[side],b=lot[(side+1)%lot.length];
   const dx=b[0]-a[0],dz=b[1]-a[1],length=Math.hypot(dx,dz);
   const angle=Math.atan2(dz,dx),count=Math.ceil(length/2.28);
   const at=(s,d=0)=>{
    const x=lerp(a[0],b[0],s)-dz/length*d,z=lerp(a[1],b[1],s)+dx/length*d;
    return [x,Y(x,z),z];
   };
   addSeg(a,b);
   for(let i=0;i<count;i++){
    const [x,y,z]=at((i+.5)/count);
    box(G,...at(i/count),.075,2.12,.075,post,angle);
    box(G,x,y+.035,z,length/count+.02,1.96,.054,screen,angle);
    if(side<2||side===lot.length-1)continue;
    const [cx,cy,cz]=at((i+.5)/count,-.65);
    const paint=(i+side)%2?ORG:WHT;
    box(G,cx,cy,cz,length/count-.10,.30,.51,paint,angle);
    box(G,cx,cy+.30,cz,length/count-.19,.43,.32,paint,angle);
    for(const u of [-.31,.31])
     box(G,cx+dx/length*u+dz/length*.168,cy+.42,cz+dz/length*u-dx/length*.168,.19,.095,.023,screen,angle);
   }
  }
  const mesh=new T.Mesh(G.build(),mats.r);
  mesh.castShadow=mesh.receiveShadow=true;
  scene.add(mesh);
 }
 /* UT Whitis Court Residence Hall (CP1003754), Whitis Ave, work 2024-06-12 to 2027-06-01 */
 site([[-164,-571],[-77,-563],[-83,-484],[-172,-493]],[-122,-528],-.4,1);
 /* UT Law residence hall, NW corner of E Dean Keeton St and Medical Arts St, groundbreaking Mar 2026, opens Aug 2028 */
 site([[965,-365],[997,-346],[1001,-353],[1033,-337],[1038,-334],[1018,-300],[1006,-284],[997,-272],[986,-280],[982,-282],[942,-321]],[1000,-318],.5,8);
}
