// Speedway turnaround and PMA Plaza. The paving, racks and concrete centerpiece
// follow the January 2025 city orthophoto and the UT plaza photographs.
// https://studentlife.utexas.edu/so/find-a-space-outdoor-details.php?listing=50
{
 const pavement=new Geo(), landscape=new Geo(), marks=new Geo(), fixtures=new Geo();
 const surface=(G,outline,color,lift)=>{
  const c=C(color), point=([x,z])=>[x,Y(x,z)+lift,z], uv=([x,z])=>[x/2,z/2];
  const mid=(a,b)=>[(a[0]+b[0])/2,(a[1]+b[1])/2];
  const split=(a,b,d)=>{
   if(Math.max(Math.hypot(a[0]-b[0],a[1]-b[1]),Math.hypot(b[0]-d[0],b[1]-d[1]),Math.hypot(d[0]-a[0],d[1]-a[1]))<=3){
    G.tri(point(a),point(d),point(b),UP,c,uv(a),uv(d),uv(b));
    return;
   }
   const ab=mid(a,b),bd=mid(b,d),da=mid(d,a);
   split(a,ab,da);split(ab,b,bd);split(da,bd,d);split(ab,bd,da);
  };
  const ring=outline.map(([x,z])=>new T.Vector2(x,z));
  for(const [a,b,d] of T.ShapeUtils.triangulateShape(ring,[]))split(outline[a],outline[b],outline[d]);
 };
 const line=(G,path,w,c,lift)=>ribbon(G,pmaOutline(path),w,C(c),lift);
 const parkingCurb='#a24c3d', stallPaint='#cfcabe', boundary='#b6a260';
 const apron=pmaOutline([[152,1036],[233,1042],[222,1121],[144,1115]]);
 surface(pavement,apron,'#a9a59c',.10);
 surface(pavement,PMA_PARKING,'#727476',.14);
 line(marks,[[177,518],[195,491],[225,475],[249,473],[274,484],[291,503],[298,525],[297,555]],.16,parkingCurb,.22);
 line(marks,[[153,679],[166,650],[156,616]],.16,boundary,.22);
 line(marks,[[284,654],[270,702],[266,762],[256,809],[250,873]],.16,parkingCurb,.22);

 // The two flanks are staggered around the curb extensions; leave the center lane open.
 for(const [start,count,side] of [[569,3,-1],[730,11,-1],[571,5,1]]){
  for(let i=0;i<count;i++){
   const v=start+i*19, x=side<0?156:288-(v-570)*.14;
   line(marks,[[x,v],[x-side*28,v-16]],.12,stallPaint,.22);
  }
 }
 for(const [sx,sz,side] of [[262,615,1],[247,649,1],[179,740,-1],[177,761,-1],[167,852,-1],[165,890,-1]]){
  const [x,z]=pmaPoint(sx,sz), angle=side<0?Math.atan2(28,-16):Math.atan2(-28,-16);
  if(free(x,z))parkCar(x,Y(x,z)+.14,z,angle);
 }

 // Pale exposed-aggregate dividers in the brick-aligned courtyard grid.
 surface(pavement,PMA_COURT,'#a49b8c',.14);
 for(let i=0;i<=7;i++){
  const t=i/7;
  line(marks,[[lerp(432,651,t),lerp(647,668,t)],[lerp(411,630,t),lerp(850,869,t)]],.31,'#c2b6a2',.22);
 }
 for(let i=0;i<=6;i++){
  const t=i/6;
  line(marks,[[lerp(432,411,t),lerp(647,850,t)],[lerp(651,630,t),lerp(668,869,t)]],.31,'#c2b6a2',.22);
 }
 const forecourt=pmaOutline([[168,332],[301,343],[288,456],[164,445]]);
 surface(pavement,forecourt,'#aaa296',.12);
 surface(pavement,pmaOutline([[213,390],[264,394],[261,433],[210,429]]),'#c1b8a8',.19);
 for(const lawn of PMA_LAWNS)surface(landscape,lawn,'#697939',.13);

 const rot=Math.atan2(.09,1);
 const plinth=(sx,sz,w,d,h,color,lift=0)=>{
  const [x,z]=pmaPoint(sx,sz);
  box(fixtures,x,Y(x,z)+lift,z,w,h,d,C(color),rot);
 };
 plinth(526,807,21.2,8.8,.46,'#817b70');
 plinth(493,809,11.5,7.0,.24,'#918d81',.46);
 const [cx,cz]=pmaPoint(575,817), cy=Y(cx,cz)+.46;
 cyl(fixtures,cx,cy,cz,2.4,2.4,1.3,C('#a39b8a'),28);
 cyl(fixtures,cx,cy+1.3,cz,2.43,2.43,.08,C('#b4ac99'),28);
 for(const v of [742,765])for(let i=0;i<7;i++){
  const [x,z]=pmaPoint(463+i*23,v+i*2.2), y=Y(x,z)+.14, steel=C('#454747');
  for(const d of [-.28,.28])cyl(fixtures,x+d,y,z,.032,.032,.64,steel,6);
  box(fixtures,x,y+.63,z,.62,.055,.06,steel);
 }
 for(const [x,z] of [[390,687],[394,739],[513,858],[601,678]]){
  plinth(x,z,2.5,.55,.16,'#8f8373',.45);
  for(const d of [-5,5])plinth(x+d,z,.22,.45,.45,'#6a645b');
 }
 const grain=rep(canvas(64,64,(g,w,h)=>{
  g.fillStyle='#f9f8f5';g.fillRect(0,0,w,h);
  for(let y=0;y<h;y++)for(let x=0;x<w;x++){
   const shade=(x*37+y*73+x*y*17)%101;
   if(shade<36){g.fillStyle='rgba(43,39,34,'+(shade/150)+')';g.fillRect(x,y,1,1)}
  }
 }));
 addG(pavement,gmat(grain,3),false);
 addG(landscape,gmat(grain,3),false);
 addG(marks,gmat(null,7),false);
 addG(fixtures,mats.r);
}
