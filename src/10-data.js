/* ---------- data ---------- */
let data,groundT,toneT,maskPx=null,maskWidth=0,maskHeight=0;
const campusAssetUrls=/*CAMPUS_ASSET_URLS*/ {};
const campusAsset=file=>campusAssetUrls[file]||file;
const terrainPreview=document.querySelector('link[data-terrain-preview]')?.getAttribute('href');
const loadCampusTexture=url=>new Promise((resolve,reject)=>new T.TextureLoader().load(url,texture=>{
  texture.colorSpace=T.NoColorSpace;
  texture.anisotropy=8;
  resolve(texture);
},undefined,reject));
async function loadCampusData(){
  if(window.CAMPUS)return window.CAMPUS;
  const response=await fetch(campusAsset('campus.json'),{signal:AbortSignal.timeout(25000)});
  if(!response.ok)throw new Error('Campus map request failed: '+response.status);
  return response.json();
}
let downloadProgress=8;
loading?.step(downloadProgress,'Downloading campus files…');
const countDownload=(points,promise)=>promise.then(result=>{
  downloadProgress+=points;
  loading?.step(downloadProgress,'Downloading campus files…');
  return result;
});
try{
  [data,groundT,toneT]=await Promise.all([
    countDownload(20,loadCampusData()),
    countDownload(12,loadCampusTexture(window.GROUND||terrainPreview||campusAsset('mask.webp'))),
    countDownload(2,loadCampusTexture(window.TONE||campusAsset('tone.jpg'))),
  ]);
  await loading?.phase(43,'Reading the campus map…');
  const mask=document.createElement('canvas');
  mask.width=maskWidth=Math.min(groundT.image.width,X1-X0);
  mask.height=maskHeight=Math.min(groundT.image.height,Z1-Z0);
  const context=mask.getContext('2d',{willReadFrequently:true});
  context.drawImage(groundT.image,0,0,mask.width,mask.height);
  maskPx=context.getImageData(0,0,mask.width,mask.height).data;
}catch(error){
  $('start').textContent='Map data did not load. Reload the page.';
  loading?.fail('The campus map could not load.');
  console.error(error);
  return;
}
const pts=f=>{const r=[];for(let i=0;i<f.length;i+=2)r.push([f[i],f[i+1]]);return r};
const areaOf=p=>{let a=0;for(let i=0;i<p.length;i++){const q=p[(i+1)%p.length];a+=p[i][0]*q[1]-q[0]*p[i][1]}return a/2};
const shape=l=>{const o=l.map(pts);o.forEach((p,i)=>{if((areaOf(p)>0)!==(i===0))p.reverse()});return o};
const blds=[],trees=[],ways=[],ground=[],lines=[],creeks=[],statues=[],stops=[],xnodes=[],sigs=[],pois=[],podia=[];let bowl=null,HS=4,HX=0,HZ=0,HT=null;
for(const r of data){const k=r[0];
  if(k==='h'){HS=r[1];HX=r[2];HZ=r[3];const im=new Image();im.src=(r[5]==='webp'?'data:image/webp;base64,':'data:image/png;base64,')+r[4];await im.decode();const c=document.createElement('canvas');c.width=HX;c.height=HZ;const g=c.getContext('2d',{willReadFrequently:true});g.drawImage(im,0,0);const q=g.getImageData(0,0,HX,HZ).data;HT=new Float32Array(HX*HZ);for(let i=0;i<HT.length;i++)HT[i]=(q[i*4]*256+q[i*4+1])/50}
  else if(k==='b'){const s=shape(r[7]);blds.push({name:r[1],code:r[2],base:r[3],mid:r[4],roof:r[5],kind:r[6],poly:s[0],holes:s.slice(1),tiers:r[8].map(t=>({y0:t[0],y1:t[1],s:t[2].map(shape)})),tiles:r[9].map(t=>({e:t[0],rise:t[1],ov:shape(t[2]),inn:t[3].map(shape)})),col:r[10],src:r[11],peri:r[12],roofColor:r[13],entrance:r[14]})}
  else if(k==='t')trees.push([r[1],r[2],r[3],0,r[4],r[5]]);
  else if(k==='k'){const b64=q=>{const s=atob(q),u=new Uint8Array(s.length);for(let i=0;i<s.length;i++)u[i]=s.charCodeAt(i);return u};bowl={x:r[1],z:r[2],nx:r[3],nz:r[4],s:r[5],h:new Uint16Array(b64(r[6]).buffer),c:b64(r[7])}}
  else if(k==='r')ways.push({cls:r[1],w:r[4]==='Speedway'&&r[1]==='p'?12:r[2],p:pts(r[3]),name:r[4],br:!!r[5]||(Math.abs(r[3][0]-354)<2&&Math.abs(r[3][1]+401)<3)});
  else if(k==='w')ground.push({k:'w',name:r[1],p:pts(r[2])});
  else if(k==='g'||k==='a')ground.push({k,p:pts(r[1])});
  else if(k==='p')ground.push({k:r[1]==='track'?'k':'p',name:r[2],p:pts(r[3]),sport:r[4]||'',surf:r[5]||'',deckY:r[6]});
  else if(k==='l')lines.push({k:r[1],p:pts(r[2])});
  else if(k==='c')creeks.push({k:r[1],p:pts(r[2])});
  else if(k==='s')statues.push(r);else if(k==='bs')stops.push(r);else if(k==='xn')xnodes.push(r);else if(k==='sg')sigs.push(r);else if(k==='po')pois.push(r);else if(k==='dk')podia.push({p:pts(r[1]),y:r[2]});
}
data=null;
// City roof mapping includes the open canopy at Cain & Abel's. Build its
// enclosed bar only here so both the height grid and wall collisions stay open.
const cainBar=blds.find(b=>b.name==="Cain & Abel's");
if(cainBar)cainBar.poly=shape([[-772.4,-201.8,-757.7,-200.5,-757.5,-190.2,-773,-190.4]])[0];
for(const b of blds){let x=0,z=0;for(const p of b.poly){x+=p[0];z+=p[1]}b.cx=x/b.poly.length;b.cz=z/b.poly.length;b.top=Math.max(b.roof,...b.tiers.map(t=>t.y1),...b.tiles.map(t=>t.e+t.rise))}
const LF=ground.find(g=>g.name==='Littlefield Fountain'),TP=ground.find(g=>g.name==='Turtle Pond');
/* ground height, same triangle split as the terrain mesh */
function Y(x,z){const u=clamp((x-X0)/HS,0,HX-1.001),v=clamp((z-Z0)/HS,0,HZ-1.001),i=u|0,j=v|0,f=u-i,g=v-j,a=HT[j*HX+i],b=HT[j*HX+i+1],c=HT[(j+1)*HX+i],d=HT[(j+1)*HX+i+1];return f+g<=1?a+(b-a)*f+(c-a)*g:d+(c-d)*(1-f)+(b-d)*(1-g)}
/* 1 m lawn lookup */
/* Sample the terrain mask in campus coordinates, regardless of preview resolution. */
const lawnAt=(x,z)=>{
  if(x<X0||x>=X1||z<Z0||z>=Z1)return 0;
  const i=Math.floor((x-X0)*maskWidth/(X1-X0)),j=Math.floor((z-Z0)*maskHeight/(Z1-Z0));
  return westCampusPavedAt(x,z)?0:maskPx[(j*maskWidth+i)*4];
};
/* bridges: straight decks between their two ends, walkable when you are up at deck height */
const decks=[];for(const w of ways)if(w.br&&w.p.length>1){let L=0;const at=[0];for(let i=1;i<w.p.length;i++){L+=Math.hypot(w.p[i][0]-w.p[i-1][0],w.p[i][1]-w.p[i-1][1]);at.push(L)}let a=Y(...w.p[0]),b=Y(...w.p.at(-1));if(L<4||w.w>=20)continue;if(Math.abs(w.p[0][0]-354)<3&&Math.abs(w.p[0][1]+401)<3){w.w=6;w.big=true;b=31.35;a=Math.max(a,30.6)}let mid=1e9;for(let i=0;i+1<w.p.length;i++){const p=w.p[i],q=w.p[i+1],l=Math.hypot(q[0]-p[0],q[1]-p[1]),n=Math.max(2,Math.ceil(l/1.5));for(let k=0;k<=n;k++)mid=Math.min(mid,Y(lerp(p[0],q[0],k/n),lerp(p[1],q[1],k/n)))}/* abutments: use the higher ground just past each end so a deck never starts in the bank */{const ext=(p,q)=>{const l=Math.hypot(p[0]-q[0],p[1]-q[1])||1,X=p[0]+(p[0]-q[0])/l*2.5,Z=p[1]+(p[1]-q[1])/l*2.5;return Y(X,Z)};if(!w.big){a=Math.max(a,ext(w.p[0],w.p[1]));b=Math.max(b,ext(w.p.at(-1),w.p.at(-2)))}}if(!w.big&&Math.min(a,b)-mid<.7){w.br=false;continue}w.deck=w.p.map((p,i)=>lerp(a,b,at[i]/L));decks.push(w)}
// San Jacinto Boulevard's west approach to the garage entry.
const sanJacAccess={p:[[561.4,-178.8],[565.9,-172.5],[573.2,-168.2],[580.4,-165.9],[589.1,-164.3]],w:7.4};
sanJacAccess.deck=sanJacAccess.p.map(([x,z],i)=>Y(x,z)+i*.047);
decks.push(sanJacAccess);
const sanJacGarage=blds.find(b=>b.name==='San Jacinto Garage');
const sanJacGround=sanJacGarage&&[
 ...sanJacGarage.poly.slice(0,-1),
 [583.69,-160.6],[590.35,-160.6],[590.35,-168.6],[584.45,-168.6],
 sanJacGarage.poly.at(-1)
];
const deckAt=(x,z,y)=>{let best=-99;for(const w of decks)for(let i=0;i+1<w.p.length;i++){const a=w.p[i],b=w.p[i+1],dx=b[0]-a[0],dz=b[1]-a[1],L=dx*dx+dz*dz||1,t=((x-a[0])*dx+(z-a[1])*dz)/L;if(t<-.02||t>1.02)continue;const d=Math.abs((x-a[0])*dz-(z-a[1])*dx)/Math.sqrt(L);if(d>w.w/2+.5)continue;const h=lerp(w.deck[i],w.deck[i+1],t);if(h<=y+1.2&&h>best)best=h}return best};
const courtyardFloors=[];
const floorAt=(x,z,y)=>{
 let floor=Math.max(Y(x,z),deckAt(x,z,y));
 for(const court of courtyardFloors){
  if(court.y<=y+1.2&&court.y>floor&&x>=court.minX&&x<=court.maxX&&z>=court.minZ&&z<=court.maxZ&&insideP(court.ring,x,z))floor=court.y;
 }
 return floor;
};
/* carve basins under pools */
const carve=(x0,x1,z0,z1,f)=>{for(let j=Math.max(0,(z0-Z0)/HS|0);j<=Math.min(HZ-1,(z1-Z0)/HS+1|0);j++)for(let i=Math.max(0,(x0-X0)/HS|0);i<=Math.min(HX-1,(x1-X0)/HS+1|0);i++){const y=f(X0+i*HS,Z0+j*HS);if(y!==null)HT[j*HX+i]=Math.min(HT[j*HX+i],y)}};
const LFY=(()=>{const c=Math.cos(.0885),s=Math.sin(.0885),y=Y(-20.9-14*s,248+14*c);carve(-45,5,220,268,(x,z)=>{const dx=x+20.9,dz=z-248,u=dx*c+dz*s,v=-dx*s+dz*c;if((u/16.4)**2+(v/12)**2<1)return y-.5;if(Math.abs(u)<12.5&&v<-8&&v>-12)return y-.3;if(Math.abs(u)<7&&v<=-11&&v>-25)return y+.6;return null});return y})();
const EMY=(()=>{const y=Math.max(Y(398.5,79.5),Y(403.5,79.5))+.25;carve(390,430,60,100,(x,z)=>Math.hypot(x-409.5,z-79.5)<13.6?y-1.1:null);return y})();
if(TP){const q=TP.p.map(p=>Y(p[0],p[1])).sort((a,b)=>a-b),y=q[q.length>>1]-.28;TP.y=y;const inP=(x,z)=>{let c=false;for(let i=0,j=TP.p.length-1;i<TP.p.length;j=i++){const a=TP.p[i],b=TP.p[j];if((a[1]>z)!==(b[1]>z)&&x<(b[0]-a[0])*(z-a[1])/(b[1]-a[1])+a[0])c=!c}return c};carve(-50,10,-115,-60,(x,z)=>inP(x,z)?y-.6:null)}
/* sports surfaces are level: cut the ground just below each one */
for(const g of ground)if((g.k==='p'||g.k==='k')&&g.p.length>2){if(Number.isFinite(g.deckY)){g.y=g.deckY;continue}const q=g.p.map(p=>Y(p[0],p[1])).sort((a,b)=>a-b);g.y=q[Math.floor(q.length*.6)]+.06;if(q.at(-1)-q[0]>4)g.y=q[q.length>>1]+.06;let a=1e9,b=-1e9,c=1e9,d=-1e9;for(const p of g.p){a=Math.min(a,p[0]);b=Math.max(b,p[0]);c=Math.min(c,p[1]);d=Math.max(d,p[1])}const inP=(x,z)=>{let k=false;for(let i=0,j=g.p.length-1;i<g.p.length;j=i++){const u=g.p[i],v=g.p[j];if((u[1]>z)!==(v[1]>z)&&x<(v[0]-u[0])*(z-u[1])/(v[1]-u[1])+u[0])k=!k}return k};for(let j=Math.max(0,(c-Z0)/HS|0);j<=Math.min(HZ-1,(d-Z0)/HS+1|0);j++)for(let i=Math.max(0,(a-X0)/HS|0);i<=Math.min(HX-1,(b-X0)/HS+1|0);i++)if(inP(X0+i*HS,Z0+j*HS))HT[j*HX+i]=g.y-.05}
const FIELD=[[688.1,217.4],[678.5,326.7],[629.8,322.5],[639.5,213.1]];

/* ---------- raster + collision ---------- */
const RES=2,GW=Math.ceil((X1-X0)/RES),GH=Math.ceil((Z1-Z0)/RES),hgt=new Float32Array(GW*GH).fill(-99),can=new Float32Array(GW*GH);
const gi=(x,z)=>{const i=(x-X0)/RES|0,j=(z-Z0)/RES|0;return i<0||j<0||i>=GW||j>=GH?-1:j*GW+i};
const hAt=(x,z)=>{const k=gi(x,z);return k<0?-99:hgt[k]};
const free=(x,z)=>hAt(x,z)===-99;
function raster(rings,h,replace=false){let z0=1e9,z1=-1e9;for(const q of rings[0]){z0=Math.min(z0,q[1]);z1=Math.max(z1,q[1])}
  for(let j=Math.max(0,(z0-Z0)/RES|0);j<=Math.min(GH-1,(z1-Z0)/RES|0);j++){const z=Z0+(j+.5)*RES,xs=[];
    for(const p of rings)for(let i=0;i<p.length;i++){const a=p[i],c=p[(i+1)%p.length];if((a[1]>z)!==(c[1]>z))xs.push(a[0]+(z-a[1])/(c[1]-a[1])*(c[0]-a[0]))}
    xs.sort((a,b)=>a-b);
    for(let k=0;k+1<xs.length;k+=2)for(let i=Math.max(0,Math.ceil((xs[k]-X0)/RES-.5));i<=Math.min(GW-1,Math.floor((xs[k+1]-X0)/RES-.5));i++)hgt[j*GW+i]=replace?h:Math.max(hgt[j*GW+i],h)}}
/* DKR field level: the field plus its sideline apron is open ground inside the bowl */
const APRON=(()=>{const c=[0,1].map(k=>FIELD.reduce((s,p)=>s+p[k],0)/4),ux=[FIELD[0][0]-FIELD[3][0],FIELD[0][1]-FIELD[3][1]],L=Math.hypot(...ux),e=[ux[0]/L,ux[1]/L],n=[-e[1],e[0]];return FIELD.map(p=>{const u=(p[0]-c[0])*e[0]+(p[1]-c[1])*e[1],v=(p[0]-c[0])*n[0]+(p[1]-c[1])*n[1],U=u+Math.sign(u)*7,V=v+Math.sign(v)*6;return[c[0]+e[0]*U+n[0]*V,c[1]+e[1]*U+n[1]*V]})})();
const FC=[APRON.reduce((s,p)=>s+p[0],0)/4,APRON.reduce((s,p)=>s+p[1],0)/4];
const onField=(x,z)=>{let k=false;for(let i=0,j=3;i<4;j=i++){const a=APRON[i],b=APRON[j];if((a[1]>z)!==(b[1]>z)&&x<(b[0]-a[0])*(z-a[1])/(b[1]-a[1])+a[0])k=!k}return k};
// Roof centers and radii are traced from the January 2025 aerial. Convert
// source LiDAR elevations to the same local datum as the stadium bowl.
const DKR_ELEVATION_DATUM=140.36;
const DKR_RAMP_TOWERS=[
 {x:564,z:153.2,r:6.1,roofElevation:200.1},
 {x:594.5,z:127.2,r:7.1,roofElevation:197.3,light:true},
 {x:749,z:141.1,r:7.0,roofElevation:197.3},
 {x:776.5,z:170.5,r:6.8,roofElevation:197.3},
 {x:752.5,z:375.7,r:6.8,roofElevation:197.3},
].map(tower=>({...tower,top:tower.roofElevation-DKR_ELEVATION_DATUM}));
/* Gate names and order follow the 2026 stadium map. Positions project that map through
   the field corners (it lands within 4 m of the surveyed towers), except the north
   gates and Gates 5 and 28, which sit on the paths in the January 2025 aerial. */
const GATES=[
 ['W','Gate 5',527,250],['N','Gate 14',649,116],['E','Gate 28',792,262],
 ['S','South gate',690,400],['N16','Gate 16',694,120],
 ['NW','Huntington Bank Gate',554,148],
 ['G1','Gate 1',537,349],['G2B','Gate 2B',533,320],['G3','Gate 3',531,298],['G4','Gate 4',530,280],
 ['G6','Gate 6',534,232],['G7','Gate 7',546,188],
 ['SB','ShopBack Gate',761,152],['G27','Gate 27',787,222],['G29','Gate 29',778,305],
 ['G30','Gate 30',775,322],['G31','Gate 31',772,339],['LLH','LLH Gate',758,360],
].map(([key,n,x,z])=>({key,n,x,z}));
// Open roofs leave the covered parking navigable, with collision at the posts.
const OPEN_ROOF_POST_HALF=.12;
// Ground-level walls around the two photographed parking openings.
const sanGabrielPlaceGround=[
 [[-810,-514.71],[-810,-505.38],[-807.66,-505.21],[-808.34,-496.1],[-798.11,-496.1],
  [-797.75,-501.03],[-798.75,-501.11],[-798.06,-510.4],[-796.97,-510.32],[-796.72,-513.72]],
 [[-821.23,-515.54],[-822.07,-504.2],[-815.8,-503.74],[-815.8,-515.14]],
 [[-807.38,-483.73],[-799.17,-483.12],[-798.9,-486.66],[-799.69,-486.72],[-799.68,-486.85],[-807.14,-486.85]]
];
// Upper floors span the parking aisle under the north side of Wynn Wood.
const wynnWoodGround=[[-670.8,239.65],[-661.79,240.2],[-663.3,257.3],[-672.9,256.5],
 [-673,257.2],[-681.6,255.7],[-681.7,256.5],[-689.1,255.5],[-688.7,251],[-687.5,251.1],
 [-687.2,247.7],[-685,248],[-685,247.3],[-683.4,247.4],[-683.5,248],[-681.2,248.2],
 [-681,246.2],[-677,246.5],[-677.1,248.6],[-672,249.1],[-671.3,241.5],[-675.8,241.2],
 [-676,243.3],[-680.8,242.9],[-680.6,240.8],[-686.7,240.2],[-686.5,238],[-687.5,237.9],
 [-687,232.6],[-684.25,232.83],[-684.57,239.2]];
// Enclosed ground level and supports beside the covered parking at two North West Campus residences.
const sanPedro2800Ground=[[-641.0,-832.3],[-632.1,-831.4],[-631.9,-832.8],[-621.9,-831.9],
 [-622.4,-827.1],[-624.3,-827.4],[-625.0,-822.6],[-641.8,-824.1]];
const sanPedro2800Posts=[[-649.05,-829.75],[-649.44,-825.48],[-644.90,-832.47],[-644.90,-825.12]];
const rioHeightsGround=[[-396.0,-923.5],[-383.9,-922.7],[-384.47,-913.65],[-396.55,-914.62]];
const rioHeightsPosts=[[-409.42,-922.66],[-410.06,-916.13],[-401.48,-923.39],[-401.75,-915.15]];
// The west half of the Cliff Street duplex spans the approach to its carport.
const cliffDuplexGround=[
 [-1179.1,75.9],[-1174.2,76.2],[-1174.5,82],[-1165.4,82.7],[-1165.5,83.9],
 [-1159.4,84.3],[-1159.8,88.9],[-1175.5,87.74],[-1175.16,82.86],[-1179.52,82.52]
];
const cliffDuplexPosts=[[-1179.39,86.83],[-1175.71,87.13]];
const coveredParkingGround=new Map([
 ['1913 Cliff Street West Home',{ring:cliffDuplexGround,posts:cliffDuplexPosts,half:.15}],
 ['2800 San Pedro Street Duplex',{ring:sanPedro2800Ground,posts:sanPedro2800Posts,half:.17}],
 ['Rio Heights Condominiums',{ring:rioHeightsGround,posts:rioHeightsPosts,half:.20}],
]);
// The upper terrace at 2309 Longview extends over both driveways.
const longview2309Ground=[[-1053.55,-147.9],[-1040.4,-146.95],[-1041.0,-139.48],[-1054.0,-140.48]];
const longview2309Posts=[[-1052.62,-151.56],[-1053.91,-136.44],[-1047.1,-151.07],[-1048.35,-136.03]];
// Ground-floor masonry and posts beside Continental Flats’ drive-through.
const continentalGround=[
 [[-938.9,-116.4],[-939.6,-107.9],[-934.7,-107.61],[-934.22,-116.06]],
 [[-938.4,-93.1],[-938.6,-90.3],[-933.4,-89.9],[-933.4,-92],
  [-935.5,-92.9]]
];
const continentalPosts=[[-925.83,-114.97],[-926.39,-107.49],[-926.88,-100.06],[-927.48,-92.04]];
// Enclosed ground floor and posts under the east wing of The Chimneys.
const chimneysGround=[
 [-537.6,-337.1],[-537,-349.1],[-525.15,-348.42],[-525.05,-346.12],
 [-521.18,-345.95],[-521.29,-342.13],[-514.0,-341.72],[-514.18,-334.55],
 [-522.4,-335],[-522.4,-336.2]
];
const chimneysPosts=[[-520.4,-346.68],[-514.43,-346.44],[-519.2,-342.78],[-514.63,-342.57]];
const wynnWoodPosts=[[-682.5,234.1],[-678,234.43],[-673.5,234.84],[-668.9,235.14],[-663.45,235.59]];
const leon2410Posts=[
 [-973.35,-369.88],[-968.27,-369.35],[-963.25,-368.88],[-957.94,-368.43],
 [-974.03,-361.16],[-969.13,-360.72],[-964.13,-360.30],[-958.58,-359.71],
 [-969.2,-365.42],[-964.26,-364.94],[-959.12,-364.43]
];
const leon2410=blds.find(b=>b.name==='2410 Leon Street Apartments');
if(leon2410)leon2410.undercroftPosts=leon2410Posts;
for(const b of blds)if(b.kind==='open-carport'){
 const ring=b.poly;
 let start=0,length=0;
 for(let i=0;i<ring.length;i++){
  const a=ring[i],c=ring[(i+1)%ring.length],span=Math.hypot(c[0]-a[0],c[1]-a[1]);
  if(span>length){length=span;start=i}
 }
 const [a,c,d,e]=[0,1,2,3].map(i=>ring[(start+i)%4]);
 const bays=Math.max(1,Math.round(length/5.8));
 b.openRoofPosts=[];
 for(let i=0;i<=bays;i++){
  const t=(.48+(length-.96)*i/bays)/length;
  const x=a[0]+(c[0]-a[0])*t,z=a[1]+(c[1]-a[1])*t;
  const farX=e[0]+(d[0]-e[0])*t,farZ=e[1]+(d[1]-e[1])*t;
  for(const inset of [.085,.915])
   b.openRoofPosts.push([x+(farX-x)*inset,z+(farZ-z)*inset]);
 }
}
const gardenPavilions=blds.filter(b=>b.kind==='open-pavilion');
for(const b of gardenPavilions)
 b.openRoofPosts=b.poly.map(([x,z])=>[lerp(x,b.cx,.15),lerp(z,b.cz,.15)]);
for(const b of blds){if(b.openRoofPosts)continue;const housing=coveredParkingGround.get(b.name);if(housing){raster([housing.ring],b.roof);continue}if(b.name==='Continental Flats'){for(const ring of continentalGround)raster([ring],b.roof);continue}raster(b===sanJacGarage?[sanJacGround]:b.name==='Wynn Wood Condominiums'?[wynnWoodGround]:b.name==='2309 Longview Street Duplex'?[longview2309Ground]:b.name==='The Chimneys'?[chimneysGround]:b.code==='DKR'?[b.poly,...b.holes,APRON]:[b.poly,...b.holes],b.code==='DKR'?b.mid+26:b.roof);for(const t of b.tiers)for(const s of t.s)raster(s,t.y1);for(const t of b.tiles)raster(t.ov,t.e)}
const inTrees=(()=>{const q=new Map();for(const w of ways){const sp=w.name==='Speedway'&&w.cls==='p';if(!sp&&w.cls!=='r')continue;const r=sp?w.w/2+.9:w.w/2-.2;for(let i=0;i+1<w.p.length;i++){const a=w.p[i],c=w.p[i+1];for(let u=Math.floor((Math.min(a[0],c[0])-r)/30);u<=Math.floor((Math.max(a[0],c[0])+r)/30);u++)for(let v=Math.floor((Math.min(a[1],c[1])-r)/30);v<=Math.floor((Math.max(a[1],c[1])+r)/30);v++){const k=u+'|'+v;(q.get(k)||q.set(k,[]).get(k)).push([a,c,r])}}}
 const sd=(x,z,a,c)=>{const dx=c[0]-a[0],dz=c[1]-a[1],t=Math.max(0,Math.min(1,((x-a[0])*dx+(z-a[1])*dz)/(dx*dx+dz*dz||1e-9)));return Math.hypot(x-a[0]-dx*t,z-a[1]-dz*t)};
 return trees.filter(t=>free(t[0],t[1])&&!pmaOpenPavement(t[0],t[1])&&!westCampusPavedAt(t[0],t[1])&&!gardenPavilions.some(b=>insideGroundRing(b.poly,t[0],t[1]))&&!(q.get(Math.floor(t[0]/30)+'|'+Math.floor(t[1]/30))||[]).some(([a,c,r])=>sd(t[0],t[1],a,c)<r))})();for(const t of inTrees)t[4]=Math.max(t[4],t[2]/2.5);
for(const t of inTrees){t[3]=Y(t[0],t[1]);const r=t[4];for(let x=-r;x<=r;x+=RES)for(let z=-r;z<=r;z+=RES)if(x*x+z*z<r*r){const k=gi(t[0]+x,t[1]+z);if(k>=0)can[k]=Math.max(can[k],t[2])}}
const CS=16,segs=new Map();
const addSeg=(a,b)=>{const i0=Math.floor((Math.min(a[0],b[0])-1)/CS),i1=Math.floor((Math.max(a[0],b[0])+1)/CS),j0=Math.floor((Math.min(a[1],b[1])-1)/CS),j1=Math.floor((Math.max(a[1],b[1])+1)/CS);
  for(let i=i0;i<=i1;i++)for(let j=j0;j<=j1;j++){const k=i*4096+j;(segs.get(k)||segs.set(k,[]).get(k)).push([a[0],a[1],b[0],b[1]])}};
for(const b of blds){
 const posts=b.openRoofPosts||b.undercroftPosts;
 const housing=coveredParkingGround.get(b.name);
 const rings=housing
  ? [housing.ring,...housing.posts.map(([x,z])=>{const d=housing.half;return [[x-d,z-d],[x+d,z-d],[x+d,z+d],[x-d,z+d]]})]
  : b.name==='Wynn Wood Condominiums'
  ? [wynnWoodGround,...wynnWoodPosts.map(([x,z])=>[[x-.17,z-.17],[x+.17,z-.17],[x+.17,z+.17],[x-.17,z+.17]])]
  : b.name==='2309 Longview Street Duplex'
  ? [longview2309Ground,...longview2309Posts.map(([x,z])=>[[x-.18,z-.18],[x+.18,z-.18],[x+.18,z+.18],[x-.18,z+.18]])]
  : b.name==='Continental Flats'
  ? [...continentalGround,...continentalPosts.map(([x,z])=>[[x-.19,z-.19],[x+.19,z-.19],[x+.19,z+.19],[x-.19,z+.19]])]
  : b.name==='The Chimneys'
  ? [chimneysGround,...chimneysPosts.map(([x,z])=>[[x-.16,z-.16],[x+.16,z-.16],[x+.16,z+.16],[x-.16,z+.16]])]
  : posts
  ? posts.map(([x,z])=>{
     const d=OPEN_ROOF_POST_HALF;
     return [[x-d,z-d],[x+d,z-d],[x+d,z+d],[x-d,z+d]];
   })
  : b===sanJacGarage?[sanJacGround]:b.name==='San Gabriel Place Condominiums'?sanGabrielPlaceGround:[b.poly,...b.holes];
 for(const r of rings)r.forEach((p,i)=>addSeg(p,r[(i+1)%r.length]));
 if(b.name==='2202 Leon Street Garage Apartment'){
  const openX=Math.max(...b.poly.map(([x])=>x))-1;
  b.poly.forEach((p,i)=>{
   const q=b.poly[(i+1)%b.poly.length];
   if(Math.min(p[0],q[0])<openX)addSeg(p,q);
  });
 }
}
for(const g of[LF,TP])if(g)g.p.forEach((p,i)=>addSeg(p,g.p[(i+1)%g.p.length]));
APRON.forEach((p,i)=>addSeg(p,APRON[(i+1)%4]));
