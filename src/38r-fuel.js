/* West Campus fuel stops: surveyed canopy orientation and original meshes.
   See data-prep/west-campus-expansion.md for site and imagery references. */
{
 const stations=[
  {name:'7-Eleven',x:-203.38,z:-510.15,angle:.071,width:7.33,depth:7.52,
   colors:['#1c6948','#e68632','#a53537'],pumps:2,guadalupe:true},
  {name:'Shell',x:-531.85,z:-218.6,angle:.12,width:7.5,depth:7.35,colors:['#db381c','#ffca34','#ffcb36'],pumps:2},
  {name:'Chevron',x:-275,z:-965.5,angle:-.39,width:17.5,depth:12.5,colors:['#286998','#2e5f95','#c34343'],pumps:4},
 ];
 const report=[];
 for(const s of stations){
  if(s.z-11<=Z0)continue;
  const G=new Geo(),white=C('#eeebe0'),dark=C('#313932');
  const c=Math.cos(s.angle),n=Math.sin(s.angle);
  const point=(u,v)=>[s.x+u*c-v*n,s.z+u*n+v*c];
  const b=(u,v,y,w,h,d,color)=>{const [x,z]=point(u,v);box(G,x,y,z,w,h,d,color,s.angle)};
  const roof=Y(s.x,s.z)+4.52,thickness=s.guadalupe?.78:.53;
  b(0,0,roof,s.width,thickness,s.depth,white);
  const fascia=s.guadalupe?[
   [s.colors[2],.13,.14],[s.colors[0],.31,.23],[s.colors[1],.581,.126]
  ]:s.colors.map((color,i)=>[color,.06+i*.125,.115]);
  for(const side of[-1,1]){
   for(const [color,y,h] of fascia){
    b(0,side*s.depth/2,roof+y,s.width,h,.06,C(color));
    if(s.guadalupe)b(side*s.width/2,0,roof+y,.06,h,s.depth,C(color));
   }
   if(!s.guadalupe)b(side*s.width/2,0,roof+.09,.07,.34,s.depth,C(s.colors[0]));
  }
  for(let i=0;i<s.pumps;i++){
   const u=s.pumps===2?0:(i%2-.5)*s.width*.48;
   const v=(i<s.pumps/2?-1:1)*s.depth*.24;
   const [x,z]=point(u,v),y=Y(x,z);
   b(u,v,y-.05,2.2,.19,3.05,C('#c7c4b8'));
   b(u-.89,v,y,s.guadalupe?.36:.28,roof-y,s.guadalupe?.36:.3,s.guadalupe?C('#3e423d'):white);
   b(u+.18,v,y+.14,.84,1.63,.54,C(s.colors[0]));
   b(u+.18,v+.29,y+1.08,.52,.35,.08,dark);
   for(const end of[-1,1])b(u+.63,v+end*1.05,y+.14,.11,.6,.11,C('#d7ab37'));
  }
  if(s.guadalupe){
   const sx=-197.85,sz=-498.15,y=Y(sx,sz),pol=1.21;
   for(const dx of [-pol,pol]){
    box(G,sx+dx,y,sz,.133,6.13,.148,C('#4b4d47'),s.angle);
    box(G,sx+dx,y-.014,sz,.37,.32,.32,C('#a6a59b'),s.angle);
   }
   box(G,sx,y+3.61,sz,2.58,2.58,.27,C('#285848'),s.angle);
   const tex=canvas(288,288,(g,w,h)=>{
    g.fillStyle='#285848';g.fillRect(0,0,w,h);
    g.fillStyle='#efe7d0';g.fillRect(14,12,w-28,145);
    g.textAlign='center';g.textBaseline='middle';
    g.fillStyle='#ba482e';g.font='900 87px Arial';g.fillText('7',w/2,65);
    g.fillStyle='#285848';g.font='900 37px Arial';g.fillText('ELEVEN',w/2,116);
    g.fillStyle='#902d2d';g.fillRect(14,163,w-28,111);
    g.fillStyle='#f3d7aa';g.font='bold 25px Arial';g.fillText('REGULAR',w/2,197);
    g.fillText('UNLEADED',w/2,230);
   });
   const plaque=new T.Mesh(new T.PlaneGeometry(2.52,2.54),
    new T.MeshLambertMaterial({map:tex,side:T.DoubleSide}));
   for(const face of [-1,1]){
    const panel=face===1?plaque:plaque.clone();
    panel.position.set(sx,y+4.9,sz+face*.141);panel.rotation.y=-s.angle+(face===1?0:Math.PI);
    scene.add(panel);
   }
   const paint=C('#d9d4bb');
   for(const z of [-519.4,-516.5,-513.6,-510.7,-507.8,-504.9]){
    const x=-221.55-.084*(z+513.6);
    box(G,x,Y(x,z)+.027,z,5.07,.014,.083,paint,.071);
   }
  }
  addG(G,mats.r);
  report.push(s.name);
 }
 window.__fuelStops=report;
}
