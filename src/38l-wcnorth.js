/* ---------- 38l: West Campus NORTH of W 24th (24th frontage included): rebuilt apartment and student buildings.
   Each building is found at runtime by a point inside its mapped footprint (blds[].poly), then skinned with one shared atlas
   (procedural palettes and bay tiles in one shared material): podium, tower, window rhythm, balconies, garage bays, retail glass (no business signs),
   parapet, roof gear, and a plain-letter building name. Heights come from b.h when 13b-wc sets it, else the mapped roof.
   Evidence, doubts and the exact edits for 30-world / 38b: data-prep/wc-north.md. No logos, original drawing only. ---------- */
{try{
const FHn=3.3,TWd=128,THd=100,NCOL=24,NROW=40,AW=TWd*NCOL,AH=THd*NROW;
const P_W=0,P_CR=1,P_OR=2,P_RB=3,P_TB=4,P_GY=5,P_CH=6,P_LS=7,P_WD=8,P_AO=9,P_AP=10,P_AB=11,P_AT=12,P_DS=13,P_BG=14,P_DP=15,P_N=16,P_SAGE=17,P_BLUE_BRICK=18,P_WESTWOOD=19,P_ROSEWOOD=20,P_CASCADE=21,P_GATLIN=22,P_HOFER=23,P_THIELE=24,P_REAR_FLAT=25,P_DUPLEX=26,P_LONGVIEW_PALE=27,P_LONGVIEW_BLUE=28,P_WATERFORD=29,P_WINCH=30,P_PEASE=31,P_STAR=32,P_LONGVIEW_STONE=33;
const P_W29_SAGE=34,P_W29_TEAL=35,P_W29_WHEAT=36,P_VENUE=37,P_CAMINO=38;
const P_LITTLEFIELD=39;
const PALS=[
 ['#ecebe5','#cdcbc2','#3b3f44','#3f566a','#86a0b4','lap'],
 ['#e3d7b9','#c9bb98','#f7f3e6','#3f5163','#7e97a6','stucco'],
 ['#d27a3e','#bd6a30','#f6f1e4','#3d5063','#7f98a8','stucco'],
 ['#a2503c','#7d3a2b','#f1ebdd','#3b4b5b','#7c95a5','brick'],
 ['#c4a27c','#a98a66','#f4efe2','#3b4b5b','#7c95a5','brick'],
 ['#aeb0ae','#929593','#e9ebea','#394a5a','#7c95a5','panel'],
 ['#383c40','#2a2d30','#b4babe','#4c6578','#8fa9ba','rib'],
 ['#d2c29b','#b4a47c','#f4eedc','#3b4b5b','#7c95a5','ashlar'],
 ['#9b6c47','#7f5535','#e7dcc6','#3b4b5b','#7c95a5','lap'],
 ['#e0752f','#c96322','#f6f1e4','#3d5063','#7f98a8','panel'],
 ['#e69a8f','#cf8478','#f6f1e4','#3d5063','#7f98a8','panel'],
 ['#2f6fb5','#255c98','#f0f3f6','#3d5063','#7f98a8','panel'],
 ['#2f9aa3','#25818a','#f0f3f6','#3d5063','#7f98a8','panel'],
 ['#5d6165','#464a4d','#d8dadb','#3f566a','#86a0b4','gstone'],
 ['#cdc0a8','#b5a98f','#f6f1e4','#3d5063','#7f98a8','panel'],
 ['#4b5055','#3a3e42','#f4f4f2','#3d5063','#8fa9ba','panel'],
 ['#ffffff','#e6e6e6','#555a60','#3f566a','#86a0b4','plain'],
 ['#a6ab83','#7d856a','#343941','#465b69','#8094a0','panel'],
 ['#485e80','#415670','#e2e3dc','#44586c','#8da1b3','brick'],
 ['#cdc1ab','#a99b84','#f0ece3','#394d5d','#8eabb8','diagonal'],
 ['#5d564f','#403c36','#c8c2b8','#39454e','#798d97','diagonal'],
 ['#e1e0dc','#c8c5bd','#38393b','#3e5559','#778b8b','panel'],
 ['#8b8172','#746a5b','#683d36','#333b40','#62707a','lap'],
 ['#cbc8c0','#aaa8a1','#43434a','#38474c','#78919a','lap'],
 ['#98a7b5','#84959f','#f0eee3','#374c56','#8098a2','lap'],
 ['#995f56','#734d47','#3e3837','#3e4b52','#7b95a0','lap'],
 ['#c2c1b9','#ada99e','#d7d3c7','#495258','#91a0a2','shingles'],
 ['#c3c9cd','#9ea9b2','#e7e8e6','#344451','#7790a0','rib'],
 ['#3b5666','#2d4452','#e3e8e6','#34414c','#7a92a3','rib'],
 ['#bc8f79','#a67e6b','#594944','#3f4d54','#79909f','brick'],
 ['#bcaa93','#aa9882','#e5e5da','#344b58','#839da8','lap'],
 ['#dcd7ce','#beb7ac','#ebe9df','#3b4e5d','#8096a1','brick'],
 ['#a1bacd','#8a9cac','#d0dce0','#34454b','#78929d','lap'],
 ['#d6ccba','#aaa08c','#57534b','#3b4b53','#8195a0','gstone'],
 ['#a9af86','#89916d','#e1dfd3','#3f4e51','#829496','lap'],
 ['#418a9f','#326e82','#e9e8de','#354c58','#829fac','lap'],
 ['#bea76d','#9a8756','#514d40','#394448','#788789','lap'],
 ['#71808a','#53636f','#d5dcdd','#365664','#8ea4b0','panel'],
 ['#e1d9c8','#bba894','#c8c1af','#43585f','#83939b','stucco'],
 ['#9b967d','#898571','#e0dacc','#394347','#72838b','stucco']];
const atlas=canvas(AW,AH,(g)=>{
 const rr=(x,y,w,h)=>g.fillRect(x,y,w,h);let seed=77;const R=()=>(seed=(seed*16807)%2147483647)/2147483647;
 for(let p=0;p<NROW;p++){const[w,j,tr,g1,g2,k]=PALS[p];
  for(let t=0;t<NCOL;t++){
   g.save();g.translate(t*TWd,p*THd);g.beginPath();g.rect(0,0,TWd,THd);g.clip();
   if(t===15){g.clearRect(0,0,TWd,THd);g.fillStyle='#fff';rr(0,0,TWd,5);for(let x=4;x<TWd;x+=10)rr(x,5,3,36);rr(0,38,TWd,3);g.restore();continue}
   g.fillStyle=w;rr(0,0,TWd,THd);
   const kk=t===13?'ashlar':k;
   if(kk==='lap'){g.fillStyle=j;for(let y=6;y<THd;y+=7)rr(0,y,TWd,1)}
   else if(kk==='diagonal'){
    g.strokeStyle=j;g.lineWidth=1.1;g.beginPath();
    for(let x=-128;x<TWd;x+=13){g.moveTo(x,0);g.lineTo(x+118,THd)}
    g.stroke();
   }
   else if(kk==='shingles'){
    g.fillStyle=j;
    for(let y=0;y<THd;y+=8){
     rr(0,y,TWd,1);
     for(let x=(y%16)*1.5;x<TWd;x+=24)rr(x,y,1,8);
    }
   }
   else if(kk==='stucco'){for(let i=0;i<46;i++){g.fillStyle=R()<.5?'rgba(0,0,0,.05)':'rgba(255,255,255,.07)';rr(R()*TWd,R()*THd,6+R()*10,3)}g.fillStyle=j;rr(0,0,TWd,1)}
   else if(kk==='brick'){g.fillStyle=j;for(let r=0;r<20;r++){rr(0,r*5,TWd,1);for(let x=(r%2)*6;x<TWd;x+=12)rr(x,r*5,1,5)}}
   else if(kk==='ashlar'){g.fillStyle=j;for(let r=0;r<8;r++){const y=r*12.5;rr(0,y,TWd,1.5);for(let x=((r*37)%24);x<TWd;x+=26+(r%3)*6)rr(x,y,1.5,12.5)}}
   else if(kk==='gstone'){g.fillStyle=j;for(let r=0;r<10;r++){const y=r*10;rr(0,y,TWd,1.5);for(let x=((r*29)%20);x<TWd;x+=18+(r%4)*5){rr(x,y,1.5,10);g.fillStyle=(r+x)%3?'rgba(255,255,255,.07)':'rgba(0,0,0,.12)';rr(x+2,y+2,12,7);g.fillStyle=j}}}
   else if(kk==='rib'){g.fillStyle=j;for(let x=0;x<TWd;x+=8)rr(x,0,2,THd)}
   else if(kk==='panel'){g.fillStyle=j;rr(0,0,TWd,1);rr(0,49,TWd,1);rr(0,0,1,THd)}
   const glass=(x,y,ww,hh,mul)=>{g.fillStyle=tr;rr(x-3,y-3,ww+6,hh+6);const gr=g.createLinearGradient(0,y,0,y+hh);gr.addColorStop(0,g2);gr.addColorStop(1,g1);g.fillStyle=gr;rr(x,y,ww,hh);
    g.fillStyle='rgba(255,255,255,.14)';g.beginPath();g.moveTo(x,y+hh);g.lineTo(x+ww*.45,y);g.lineTo(x+ww*.7,y);g.lineTo(x+ww*.15,y+hh);g.fill();
    g.fillStyle=tr;const m=mul||1;for(let i=1;i<m;i++)rr(x+ww*i/m-1,y,2,hh)};
   if(t===1)glass(42,18,44,56,2),(g.fillStyle=tr,rr(38,77,52,3));
   else if(t===2){glass(18,18,34,56,2);glass(76,18,34,56,2)}
   else if(t===3)glass(6,24,116,46,4);
   else if(t===4)glass(6,24,76,46,3);
   else if(t===5)glass(46,24,76,46,3);
   else if(t===6){g.fillStyle='#2e2c2a';rr(24,6,80,92);g.fillStyle='#5f7a8c';rr(32,12,28,50);rr(68,12,28,50);g.fillStyle=tr;rr(22,56,84,3);for(let x=26;x<104;x+=8)rr(x,59,2,30);rr(22,89,84,3)}
   else if(t===7){g.fillStyle='#2b2f33';rr(0,86,TWd,14);glass(4,18,120,64,4);g.fillStyle='#2b2f33';rr(4,34,120,2)}
   else if(t===8){g.fillStyle=j;rr(4,8,120,5);g.fillStyle='#24272a';rr(6,13,116,71);g.fillStyle='rgba(185,190,192,.5)';for(let y=17;y<84;y+=8)rr(6,y,116,2);g.fillStyle=j;rr(36,13,3,71);rr(88,13,3,71)}
   else if(t===9){g.fillStyle='#2b2f33';rr(18,12,92,5);glass(28,20,72,66,4)}
   else if(t===10){g.fillStyle=j;for(let x=6;x<TWd;x+=22){rr(x,0,6,THd);g.fillStyle='rgba(255,255,255,.18)';rr(x,0,2,THd);g.fillStyle=j}}
   else if(t===11){g.fillStyle=tr;rr(0,0,TWd,10);g.fillStyle='rgba(0,0,0,.2)';rr(0,10,TWd,3)}
   else if(t===12){glass(0,0,TWd,76,4);g.fillStyle=tr;rr(0,36,TWd,2);g.fillStyle=w;rr(0,76,TWd,24);g.fillStyle=j;rr(0,76,TWd,2)}
   else if(t===14)glass(54,6,20,88,1);
   else if(t===16){glass(30,8,20,84,1);glass(78,8,20,84,1)}
   else if(t===17){g.fillStyle=tr;rr(0,0,TWd,12);g.fillStyle='rgba(0,0,0,.14)';rr(0,12,TWd,2)}
   else if(t===18){glass(14,20,44,56,2);g.fillStyle='#d9622b';rr(74,0,20,THd);g.fillStyle='rgba(255,255,255,.18)';rr(74,0,3,THd)}
   else if(t===19)glass(26,20,76,52,3);
   else if(t===20){g.fillStyle=tr;g.beginPath();g.arc(64,38,26,Math.PI,0);g.lineTo(90,66);g.lineTo(38,66);g.fill();g.fillStyle=g1;g.beginPath();g.arc(64,38,21,Math.PI,0);g.lineTo(85,66);g.lineTo(43,66);g.fill();g.fillStyle=tr;rr(30,70,68,3);for(let x=32;x<98;x+=7)rr(x,73,2,22);rr(30,93,68,3)}
   else if(t===21){g.fillStyle=tr;rr(30,16,68,68);const gr=g.createLinearGradient(0,22,0,78);gr.addColorStop(0,g2);gr.addColorStop(1,g1);g.fillStyle=gr;rr(36,22,56,56);g.fillStyle=tr;rr(63,22,2,56)}
   else if(t===22){g.fillStyle=tr;rr(6,16,116,68);for(const x of[12,70]){const gr=g.createLinearGradient(0,22,0,78);gr.addColorStop(0,g2);gr.addColorStop(1,g1);g.fillStyle=gr;rr(x,22,46,56)}}
   else if(t===23){glass(45,20,38,58,1);g.fillStyle=tr;rr(29,17,10,64);rr(89,17,10,64);rr(43,49,42,2)}
   if(p===P_AO&&t===23){
    g.fillStyle='#bf6940';rr(0,0,TWd,THd);
    for(let x=0;x<TWd;x+=4){
     g.fillStyle='#a95a37';rr(x,0,1,THd);
     g.fillStyle='#cf7b52';rr(x+1,0,1,THd);
    }
    glass(24,24,80,47,2);
   }
   if(p===P_AB&&t===23){
    const shades=['#7ba5c3','#c8d4d9','#476f94','#91b4ca','#537e9e','#ced9dd'];
    shades.forEach((shade,i)=>{g.fillStyle=shade;rr(0,i*THd/6,TWd,THd/6+1)});
    glass(27,20,74,56,2);
   }
   if(p===P_STAR&&t===9){
    g.fillStyle=w;rr(0,0,TWd,THd);g.fillStyle=j;for(let y=6;y<THd;y+=7)rr(0,y,TWd,1);
    g.fillStyle='#d3b9a5';rr(42,16,46,84);g.fillStyle='#a94940';rr(45,19,40,81);
    g.fillStyle='#d8bd8f';rr(76,56,3,3);
   }
   if(p===P_CAMINO&&t===23){
    g.fillStyle='#e9e4d8';rr(0,0,TWd,THd);
    g.fillStyle='#4e4036';g.beginPath();g.moveTo(12,100);
    g.quadraticCurveTo(17,42,64,9);g.quadraticCurveTo(111,42,116,100);g.fill();
    g.save();g.clip();
    for(const y of [40,69]){
     glass(35,y,59,22,3);
     g.fillStyle='#755d4b';rr(9,y+12,112,3);
     for(let x=15;x<116;x+=6)rr(x,y+15,2,12);
     g.fillStyle='#aa684e';rr(5,y+26,118,3);
    }
    g.restore();
   }
   g.restore()}}});
atlas.generateMipmaps=true;atlas.minFilter=T.LinearMipmapLinearFilter;atlas.anisotropy=4;
const MAT=new T.MeshLambertMaterial({map:atlas,vertexColors:true,alphaTest:.45,side:T.DoubleSide});
const UV=(p,t)=>({u0:(t*TWd+.6)/AW,u1:((t+1)*TWd-.6)/AW,v0:1-((p+1)*THd-.6)/AH,v1:1-(p*THd+.6)/AH});
const WHc=new T.Color(1,1,1);
/* ---------- helpers ---------- */
const hh=(a,b,c)=>{let h=((a|0)*73856093^(b|0)*19349663^(c|0)*83492791)>>>0;h=((h^(h>>>13))*1274126177)>>>0;return((h^(h>>>16))>>>0)/4294967296};
const GM=new Map(),SM=new Map(),gOf=(m,x,z)=>{const k=Math.floor(x/250)+'|'+Math.floor(z/250);let g=m.get(k);if(!g){g=new Geo();m.set(k,g)}return g};
const trisOf=()=>{let n=0;for(const g of GM.values())n+=g.p.length/9;return n};
const edgesR=ring=>{const r=[];for(let i=0;i<ring.length;i++){const a=ring[i],c=ring[(i+1)%ring.length],L=Math.hypot(c[0]-a[0],c[1]-a[1]);if(L<.4)continue;const ux=(c[0]-a[0])/L,uz=(c[1]-a[1])/L;r.push({a,c,L,ux,uz,nx:uz,nz:-ux,mx:(a[0]+c[0])/2,mz:(a[1]+c[1])/2,rot:Math.atan2(uz,ux)})}return r};
const strD=e=>{const r=roadNear(e.mx+e.nx*5,e.mz+e.nz*5,16,false);return r?r.d-((r.w&&r.w.w)||6)/2:99};
const WQ=(G,a,c,y0,y1,nx,nz,pal,tp,col,off)=>{const u=UV(pal,tp),ox=nx*off,oz=nz*off;G.quad([a[0]+ox,y0,a[1]+oz],[a[0]+ox,y1,a[1]+oz],[c[0]+ox,y1,c[1]+oz],[c[0]+ox,y0,c[1]+oz],[nx,0,nz],col,u.u0,u.u1,u.v0,u.v1)};
const pickB=(x,z)=>{let best=null,ba=0;for(const b of blds){if(!b.poly||b.poly.length<3)continue;if(insideP(b.poly,x,z)){const a=Math.abs(areaOf(b.poly));if(a>ba){ba=a;best=b}}}
 if(best)return best;let bd=14;for(const b of blds){if(!b.poly||Math.abs(areaOf(b.poly))<250)continue;const d=Math.hypot(b.cx-x,b.cz-z);if(d<bd){bd=d;best=b}}return best};
const med=a=>{a=a.slice().sort((p,q)=>p-q);return a[a.length>>1]};
const SKIPPED=typeof WCN_PTS!=='undefined';
const VENUE_WINGS=[
 [[-260.3,-910.7],[-264.5,-912.3],[-253,-933.5],[-207.7,-908.5],[-209.6,-891.7],[-247.8,-906]],
 [[-239,-886.3],[-210.3,-883.3],[-212.2,-864.2],[-247.8,-867.9],[-256.7,-888.2],[-254.3,-888]],
].map(r=>areaOf(r)>0?r:r.reverse());
/* per-building window logic: each kind is a different rhythm read from the photo (see wc-north.md), not a shared random grid */
function tileFor(u,bi,nb,fi,n,podN,ei,hv,seed,fr,e){const k=u.kind,P=u.pal,top=fi>=n-1,corner=nb>2&&(bi===0||bi===nb-1),fl=fi-podN;
 if(k==='w22house')return [P,fr||e.L<2.8?0:1];
 if(k==='historicVeranda')return [P,e.nx<-.86||e.L<2.8?0:1];
 if(k==='littlefieldHouse')return [P,e.nz<-.9?(e.L>3.3&&e.L<6?3:0):1];
 if(k==='dabneyHouse')return [P,e.nz<-.9&&e.mx>-648?0:2];
 if(k==='westUniversityPlace')return [fi===0||fi===1&&ei%3===0?P_LONGVIEW_STONE:P_W29_WHEAT,bi%4===1?6:bi%3===0?2:1];
 if(k==='gazebo')return [fi===0||ei%3===0?P_LONGVIEW_STONE:P_W29_SAGE,bi%4===0?2:1];
 if(k==='josephsCorner')return [ei%4===1?P_W29_TEAL:P_W,fi===0?13:bi%3===1?3:2];
 if(k==='venue')return [bi%5<2?P_VENUE:P_PEASE,bi%5===4?4:bi%3===1?5:3];
 if(k==='camino')return [bi%4===2?P_BG:P_CAMINO,fr&&bi===Math.floor(nb/2)?fi===0?9:0:bi%3===2?4:3];
 if(k==='oakTree')return [fi===0||bi%4===0?P_LONGVIEW_STONE:P_WINCH,bi%3===1?1:21];
 if(k==='zetaBetaTau'){
  const x=lerp(e.a[0],e.c[0],(bi+.5)/nb);
  return [P_LONGVIEW_STONE,fr&&x<-520||bi%3===0?0:fi===0?21:14];
 }
 if(k==='block28'){
  const orangeCorner=e.mx>-484&&(e.nz<-.3||e.nx>.9&&e.mz<-786);
  const palette=orangeCorner?P_OR:bi%5===0?P_CASCADE:P_STAR;
  return [palette,bi%4===1?6:fi%2?3:19];
 }
 if(k==='blockRio'){
  if(fi<2)return [P_LS,bi%5===0?6:1];
  return [bi%7<2?P_RB:bi%7<4?P_W29_WHEAT:P_BG,bi%3===0?2:1];
 }
 if(k==='shadowHill')return fr?[bi===1?P_GY:P_LONGVIEW_STONE,0]:[bi%6===0?P_LONGVIEW_STONE:P_W,bi%4===0?9:2];
 if(k==='starWest')return [fr?bi%4===2?P_WD:P_LONGVIEW_STONE:P_STAR,fr?bi%6===3?1:0:bi%3===1?9:2];
 if(k==='mesquite')return fr?[P_LONGVIEW_STONE,0]:[bi%4===0?P_LONGVIEW_STONE:P_WD,bi%3===0?6:2];
 if(k==='nobHill')return [fi===0?P_LS:P_WINCH,fi===0?0:bi%4===1?6:bi%3===0?2:21];
 if(k==='winchester')return [fi===0?P_LS:P_WINCH,fi===0?(bi%4===0?9:0):bi%4===1?6:bi%3===0?2:21];
 if(k==='peaseLongview')return [P_PEASE,bi%4===1?6:bi%3===0?2:21];
 if(k==='pease24')return [P_PEASE,nb===1&&fr?0:bi%4===0?6:2];
 if(k==='axis'){
  if(fi===0)return [bi%4<2?P_LS:P_GY,fr?7:bi%4===0?8:13];
  if(fi<3&&bi%4===0)return [P_TB,1];
  if(bi%4===1)return [P_CASCADE,top?20:1];
  if(bi%6===3)return [P_DS,fi===1?1:9];
  return [P_CASCADE,bi%3===0?2:1];
 }
 if(k==='longview'){
  if(fi===0)return [P_LONGVIEW_BLUE,fr&&bi%5===2?8:1];
  if(bi%7===0)return [P_LONGVIEW_BLUE,1];
  return [P_LONGVIEW_PALE,bi%3===1?6:1];
 }
 if(k==='waterford'){
  if(fi===0)return [P_WATERFORD,fr?8:bi%3===1?0:1];
  return [P_WATERFORD,bi%4===1?0:bi%3===0?2:1];
 }
 if(k==='gatlin')return [P_GATLIN,fr?0:bi%2===0?2:1];
 if(k==='gatlinRear')return [fi===0?P_REAR_FLAT:P_GATLIN,bi%2===0?2:1];
 if(k==='hofer')return [P_HOFER,fr&&bi===1?0:bi%3===2?2:1];
 if(k==='thieleDuplex')return [P_DUPLEX,bi===0&&nb>1?21:1];
 if(k==='thiele')return [P_THIELE,fr?0:nb===1?1:bi%2===1?0:1];
 if(k==='cascade'){
  if(fi===0)return fr?[P_WD,bi%3===1?0:7]:[P_GY,bi%5===2?8:13];
  if(fr&&bi===0)return [P_WD,16];
  return [P_CASCADE,fr||bi%5!==2?1:2];
 }
 if(k==='westwood')return [fi===0?P_CR:P_WESTWOOD,fr?bi%2===0?9:19:nb===1?19:bi%3===1?6:1];
 if(k==='croix')return fi===0?[P_RB,bi%3===1?8:13]:[P_BG,bi%4===1?6:2];
 if(k==='rosewood')return [P_ROSEWOOD,fr?(nb===1?2:1):nb===1?1:bi%2===0?1:0];
 if(k==='regents24'){
  if(bi%5===2)return [P_TB,6];
  return [bi%4===0?P_TB:P_BG,bi%3===0?2:1];
 }
 if(corner&&k!=='glass'&&k!=='v24'&&k!=='rioDuplex')return[P,0];
 switch(k){
 case'noble':{/* photo: front corner bay = navy ribbed metal with big black-framed window groups between pale gray panel strips; wings = gray lap, wood-look bays, slit windows */
  if(fr)return bi%4===0?[P_GY,0]:[P_CH,3];
  if(bi%6===0)return[P_WD,fl%2?1:2];if(bi%7===3)return[P_CH,14];return[P,fl%2?1:2]}
 case'hill':{/* photo: white stucco, small dark-framed windows in a regular grid, dark charcoal panel tower bays with tall narrow windows */
  if(bi%6===2)return[P_DP,16];if(bi%7===4)return[P_GY,6];return bi%4===1?[P_W,2]:[P_W,1]}
 case'nine':{
  if(fr||e.mx>-939&&e.mz<-549)return top&&bi===0?[P_GY,19]:[P_AO,23];
  if(e.nx>.8||e.mx<-984&&e.mz<-537)return [P_AB,23];
  return [ei%4<2?P_AO:P_AB,23];
 }
 case'quarterHouses':{
  const palette=top?P_BG:e.nx*u.street>.8?P_RB:bi%4===2?P_BG:P_TB;
  return [palette,bi%3===1?6:2];
 }
 case'quarters':{/* photo: cream ashlar limestone with brick-framed window bays */
  return bi%3===1?[P_RB,1]:[P_LS,fl%2?1:2]}
 case'zones':{const z=((bi/3)|0)%u.zones.length;return[u.zones[z],bi%3===1?(u.bal?6:2):1]}
 case'noble2':{if(bi%5===2)return[P_CH,14];if(bi%8===5)return[P_GY,18];return(fl%2)?[P,19]:[P,(bi%2)?1:17]}
 case'blk':{if(bi%4===1)return[P_OR,6];if(bi%7===3)return[P_GY,14];return[P,fl%2&&bi%4===3?2:1]}
 case'w26':{
  const bayColor=[P_AB,P_CR,P_OR,P_CR][Math.floor(bi/3)%4];
  return [fi===1?P_TB:bayColor,bi%3===1?(top&&bayColor===P_OR?20:6):1];
 }
 case'v24':{if(u.crown&&fi>=n-2)return[P_AT,12];return(bi+fl)%2===0?[P_W,16]:[P_W,(bi%3)?0:1]}
 case'sg':{return bi%3===1?[P_W,18]:(bi%3===2?[P_W,3]:[P_W,1])}

 case'barranca':return [P_GY,top?20:bi%3===0?1:6];
 case'texanWest':return [bi%5<2?P_TB:P_CR,bi%3===0?6:bi%3===1?3:1];
 case'delphi':return bi%4<2?[P_LS,fi===0?13:1]:[P_WD,fi===0?8:2];
 case'leonWhite':return [P_W,fi===0?bi%3===1?8:13:bi%2===0?6:2];
 case'leonTeal':return bi%4===1?[P_AT,fi===0?8:6]:[P_TB,fi===0?13:2];
 case'sparq':return [bi%4<2?P_GY:P_BG,bi%4===1?6:bi%3===0?3:2];
 case'rioFlats':return [P_CH,bi%4===0?14:bi%3===1?10:3];
 case'sinclair':return [bi%5<3?P_BG:P_CR,bi%5===2?10:bi%2===0?3:2];
 case'nuecesCorner':return fi===0?[P_LS,bi%2===0?20:13]:[P_WD,bi%3===1?6:2];
 case'blueDuplex':return [P,fi===0?(fr?0:1):23];
 case'rioDuplex':return fr&&bi===nb-1?[P_W,fi===0?9:2]:[P,bi%3===2?2:19];
 case'burger':return [P,0];
 case'rioArches':return [P_RB,bi%3===0?20:bi%3===1?6:1];
 case'corner':return bi%5===4?[P_CH,6]:[P,bi%4===0?16:1];
 case'moxy':return bi%5===4?[P_CH,0]:[P,bi%3===1?3:4];
 case'waterloo':return bi%6===5?[P_W,10]:[P_CH,bi%3===0?4:3];
 case'glass':{return bi%7===3?[P_W,10]:[P,12]}
 case'legacy':{if(bi%5===2)return[P_W,10];if(hv<.10)return[P_AT,1];return bi%3===0?[P_GY,14]:[P_GY,fl%2?1:2]}
 case'brick':{return bi%5===2?[P,6]:[P,bi%3===0?2:1]}
 case'mod':{const m=(bi+fl)%4;return[P,m===0?3:m===1?1:m===2?4:5]}
 default:return[P,1]}}
/* ---------- the roster: point inside the footprint, name, massing, colours (evidence: data-prep/wc-north.md) ---------- */
const PODS={retail:'retail',stone:'stone',garage:'garage'};
const SP=[
 {at:[-882.27,-399.45],match:'Oak Tree Apartments',name:'OAK TREE APARTMENTS',floors:2,wallTop:6.3,
  smallResidence:true,up:{kind:'oakTree'},eaves:'#8c7960',roofTone:'#4f4c49',hip:.31,
  roofRuns:[[[-889.46,-392.9],[-887.60,-417.85],[-873.0,-416.68],[-874.89,-391.96]]]},
 {at:[-530.2,-849.4],match:'Zeta Beta Tau',name:'ZETA BETA TAU',floors:2,wallTop:5.7,smallResidence:true,
  up:{kind:'zetaBetaTau'},eaves:'#b6aa92',shingles:'#565955',roofTone:'#62605b',
  // Ridges follow the January 2025 City aerial: the long house, the West 28th wing and the courtyard stub.
  roofRuns:[[[-540.7,-839.7],[-538.3,-873.05],[-518.9,-871.7],[-521.3,-838.5]],
   [[-537.9,-830.8],[-538.6,-841],[-523.2,-840],[-522.4,-829.8]],
   [[-526,-830.1],[-497.1,-828.1],[-496.1,-841.8],[-525,-843.8]],
   [[-526,-866.3],[-514.5,-865.4],[-515.2,-855.6],[-526.8,-856.5]]]},
 {at:[-588.33,-896],match:'Camino Flats',name:'CAMINO FLATS',
  floors:3,wallTop:10.6,smallResidence:true,up:{kind:'camino'},roofTone:'#b9b2a8',parapet:.38,crown:'#9b775e'},
 {at:[-505.56,-787],match:'The Block on 28th',name:'THE BLOCK ON 28TH',
  floors:6,wallTop:23,up:{kind:'block28'},pod:{n:2,pal:P_LS,kind:'retail'},roofTone:'#e3dfd6',parapet:.82,crown:'#a2ada9',
  bal:{from:2,to:6,every:2,slab:'#a3aaa7',rail:'#3f484b'},court:{lift:'firstFloor',color:'#a8a099'},
  cap:{x:-474,z:-794,width:4.8,depth:6.7,rise:4.8,angle:.084,wall:'#a9b8b9',roof:'#46545a'},
  sign:['#ece6dc','#46525a',4.5]},
 {at:[-244,-922],match:'The Venue on Guadalupe',name:'THE VENUE',
  floors:7,smallResidence:true,up:{kind:'venue'},pod:{n:1,pal:P_DP,kind:'retail'},roofTone:'#e8e6df',parapet:.55,crown:'#b1b8b9'},
 {at:[-467.2,-1013.4],match:"Joseph's Corner",name:"JOSEPH'S CORNER",
  floors:3,wallTop:8.7,smallResidence:true,up:{kind:'josephsCorner'},roofTone:'#55565b',hip:.35,eaves:'#d8d7cc',
  roofRuns:[[[-479.83,-1025.9],[-452.65,-1023.48],[-454.48,-1001.78],[-481.65,-1004.17]]],
  bal:{from:1,to:3,every:2,slab:'#a38b70',rail:'#afb0a9'},sign:['#eae7de','#3a4d55',2.6]},
 {at:[-627.1,-1231.3],match:'West University Place Condominiums',name:'WEST UNIVERSITY PLACE',
  floors:3,wallTop:9.9,smallResidence:true,up:{kind:'westUniversityPlace'},eaves:'#b9a274',roofTone:'#5a5754',hip:.16,
  roofRuns:[[[-630.6,-1252.8],[-597.9,-1234.8],[-610.9,-1210.5],[-643.5,-1228.7]],
   [[-650.6,-1239.0],[-620.1,-1222.1],[-626.6,-1214.9],[-655.4,-1229.8]]],
  bal:{from:1,to:3,every:2,slab:'#8f806a',rail:'#b49a60',solid:true}},
 {at:[-422.7,-997.25],match:'The Block on Rio',name:'THE BLOCK ON RIO',
  floors:5,wallTop:20,up:{kind:'blockRio'},roofTone:'#e3e1d9',parapet:.55,crown:'#c9c3b6',
  bal:{from:2,to:5,every:2,slab:'#aaa59a',rail:'#343739'},court:{lift:'firstFloor',color:'#b9b2a5'},
  cap:{x:-425,z:-1007,width:5.2,depth:6.4,rise:4.2,angle:.085,wall:'#ded7c5',roof:'#b8b3a8'},
  sign:['#f1e9d8','#413a34',5]},
 {at:[-390.93,-957.45],match:'Gazebo Condominiums',name:'GAZEBO CONDOMINIUMS',
  floors:2,wallTop:6.1,smallResidence:true,up:{kind:'gazebo'},eaves:'#a5a988',shingles:'#555650',
  roofRuns:[[[-418.65,-945.2],[-386.05,-942.95],[-385.28,-954.1],[-417.87,-956.35]],
   [[-414.45,-959.45],[-384.1,-957.5],[-383.4,-968.65],[-413.53,-970.85]]],
  bal:{from:1,to:2,every:3,slab:'#c1b9a8',rail:'#333939'}},
 {at:[-827.1,-259],match:'Rev. Jacob Fontaine Gold Dollar Building',name:'GOLD DOLLAR BUILDING'},
 {at:[-688.3,-1210.4],match:'909 W 29th Street',name:'909 W 29TH STREET',
  floors:1,smallResidence:true,wallTop:3.22,up:{kind:'w29house',pal:P_THIELE},eaves:'#b5b7b3',
  walls:[[-683.2,-1203.4],[-682.3,-1212.7],[-680.8,-1212.6],[-680.3,-1217.8],[-685.7,-1218.3],
   [-685.9,-1217.05],[-692.45,-1217.7],[-693.7,-1203.4],[-696.6,-1203.6],[-697.1,-1198.4],
   [-693.1,-1198],[-692.5,-1204.2]],
  roofRuns:[[[-692.35,-1217.95],[-693.72,-1202.9],[-681.56,-1201.83],[-680.2,-1216.86]]],
  housePorch:{face:[-689.05,-1219.6],depth:2.25,span:6.05,rise:1.48,offset:0,trim:'#d0cfca',deck:'#999e9e',door:'#42443c',pier:'#889294',entry:1.23}},
 {at:[-708.7,-1221.7],match:'911 W 29th Street',name:'911 W 29TH STREET',
  floors:1,smallResidence:true,wallTop:3.33,up:{kind:'w29house',pal:P_W29_SAGE},eaves:'#e3e2d8',
  walls:[[-706.9,-1230.35],[-711.99,-1230.86],[-712,-1230.8],[-714.8,-1231.1],[-716.5,-1214],
   [-701.4,-1212.5],[-700.3,-1223.4],[-704.2,-1223.9],[-703.6,-1230.2],[-707.1,-1230.5]],
  roofRuns:[[[-714.87,-1231.32],[-703.48,-1230.2],[-705.22,-1212.59],[-716.6,-1213.71]]],
  housePorch:{face:[-709.35,-1232.75],depth:2.26,span:4.75,rise:1.25,offset:0,trim:'#e5e4d9',deck:'#737877',
   door:'#a8402b',arch:true,entry:0,chimney:[-715.65,-1224.2]}},
 {at:[-761.6,-1247],match:'915 W 29th Street',name:'915 W 29TH STREET',
  floors:1,smallResidence:true,wallTop:3.33,up:{kind:'w29house',pal:P_W29_TEAL},eaves:'#efeee6',shingles:'#a5a7a9',
  walls:[[-756.7,-1252.75],[-760.8,-1253.04],[-760.72,-1254.88],[-765.3,-1255.2],[-766,-1244.1],
   [-765,-1244],[-765.4,-1237.1],[-760.6,-1236.8],[-760.2,-1243.4],[-757.2,-1243.2]],
  roofRuns:[[[-765.46,-1255.3],[-756.34,-1254.66],[-757.0,-1243.0],[-766.0,-1243.67]]],
  housePorch:{face:[-760.9,-1254.9],depth:1.96,span:4.58,rise:0,offset:2.08,trim:'#eeede4',deck:'#a5aaa7',
   door:'#254d59',entry:-.13,wingGable:true}},
 {at:[-744.3,-1244],match:'913 W 29th Street',name:'913 W 29TH STREET',
  floors:1,smallResidence:true,wallTop:3.01,up:{kind:'w29house',pal:P_RB},eaves:'#67635d',
  roofRuns:[[[-748.68,-1251.04],[-749.87,-1237.5],[-739.75,-1237.94],[-738.64,-1249.46]]],
  frontage:{face:[-741.6,-1249.7],kind:'storefront'}},
 {at:[-782.8,-1264.9],match:'917 W 29th Street',name:'917 W 29TH STREET',
  floors:1,smallResidence:true,wallTop:3.14,up:{kind:'w29house',pal:P_THIELE},eaves:'#dedbd1',shingles:'#767477',
  roofRuns:[[[-786.53,-1273.14],[-778.32,-1271.63],[-780.89,-1257.68],[-789.10,-1259.19]]],
  frontage:{face:[-783.7,-1272.6],kind:'cottage'}},
 {at:[-796.9,-1268.9],match:'919 W 29th Street',name:'919 W 29TH STREET',
  floors:2,smallResidence:true,wallTop:5.82,up:{kind:'w29house',pal:P_W},eaves:'#dedad0',shingles:'#666466',hip:.22,
  walls:[[-790.3,-1273.76],[-800.66,-1274.86],[-801.2,-1272.3],[-802.9,-1272.6],[-803.9,-1266.4],
   [-802.1,-1266.1],[-802.8,-1261.9],[-794.1,-1260.5],[-793.5,-1264.3],[-791.8,-1264.1]],
  roofRuns:[[[-800.6,-1275.44],[-802.9,-1261.74],[-794.03,-1260.31],[-791.7,-1274.02]]],
  frontage:{face:[-793.25,-1275.95],kind:'relocated'},
  housePorch:{face:[-793.25,-1275.95],depth:1.78,span:8.05,rise:0,offset:-1.72,trim:'#dedad0',deck:'#aaa49b',
   door:'#51473d',entry:1.87,eaveHeight:2.93,plainColumns:true}},
 /* W 22nd Street, matched to builder photography and City landmark elevations. */
 {at:[-415.1,85.8],match:'Austin Folk House',name:'AUSTIN FOLK HOUSE',
  floors:2,smallResidence:true,wallTop:6.1,up:{kind:'w22house',pal:P_W},eaves:'#d0cec5',
  roofTone:'#806651',hip:.25,
  roofRuns:[[[-421,77.5],[-422.45,94.75],[-408.25,96.3],[-406.8,79.05]]],
  w22front:{street:1,depth:2.05,steps:6,porch:[-5.8,-.2],trim:'#353632',deck:'#b9b4a9',
   openings:[[4.65,0,1.04],[2.55,0,1.04],[4.65,1,1],[2.2,1,1],[-.18,1,1],[-2.65,1,.94],[-4.45,1,.85]],door:-2.2}},
 {at:[-511.4,120.6],match:'Kenney–Lomax House',name:'KENNEY–LOMAX HOUSE',
  floors:2,smallResidence:true,wallTop:6.35,up:{kind:'w22house',pal:P_W},eaves:'#dddcd1',
  roofTone:'#525054',hip:.14,
  walls:[[-518,114.44],[-504.4,115.85],[-505.55,128.73],[-518.86,127.58]],
  roofRuns:[[[-518.05,114.15],[-504.0,115.3],[-505.2,129.05],[-519.25,127.9]]],
  w22front:{street:-1,anchor:[-511.7,115.09],depth:2.72,steps:6,porch:[-6,6],trim:'#eee9de',deck:'#a29b8f',upper:true,
   openings:[[-4.65,0,1.05],[-2.4,0,.97],[3.9,0,1.14],[-4.6,1,.91],[-2.1,1,.96],[.75,1,.91],[4.05,1,.97]],
   door:1.15,gable:[-1.0,5.4,2.1],retaining:true}},
 {at:[-513.4,73.5],match:'Burt House',name:'BURT HOUSE',
  floors:2,smallResidence:true,wallTop:6.0,up:{kind:'w22house',pal:P_THIELE},eaves:'#d3d2ca',
  roofTone:'#5b5c60',hip:.25,
  roofRuns:[[[-518.85,63.85],[-521.05,84.4],[-507.15,85.7],[-505.05,64.7]]],
  w22front:{street:1,depth:2.35,steps:5,porch:[-6.1,6.1],trim:'#f0ece1',deck:'#9a8a78',upper:true,
   openings:[[-4.6,0,.93],[-2.2,0,.93],[2.3,0,.93],[4.65,0,.93],[-4.6,1,.9],[-2.2,1,.9],[2.3,1,.9],[4.65,1,.9]],
   door:0,gable:[0,4.6,1.72],fence:true}},
 {at:[-570.9,118.2],match:'White–Springfield House',name:'WHITE–SPRINGFIELD HOUSE',
  floors:2,smallResidence:true,wallTop:6.65,up:{kind:'whiteSpringfield',pal:P_TB},
  roofTone:'#9b4836',eaves:'#c8bba3',hip:.28,
  roofRuns:[
   [[-577.45,109.75],[-578.85,128.7],[-560.65,129.05],[-559.6,111.9]],
   [[-584.05,109.9],[-572.45,111],[-573.35,123.65],[-585,122.85]]
  ]},
 {at:[-490.7,-100.3],match:'Kuehne–Moore House',name:'KUEHNE–MOORE HOUSE',
  floors:1,smallResidence:true,wallTop:3.58,up:{kind:'historicVeranda',pal:P_W},
  eaves:'#ddd6bf',shingles:'#81858b',metalSeams:true,
  walls:[[-497.92,-92.05],[-497.06,-103.01],[-496.76,-106.54],[-478.65,-105.11],
   [-478.93,-101.56],[-478,-101.52],[-478.25,-98.45],[-479.61,-98.54],[-479.79,-95.99],
   [-485.29,-96.44],[-485.63,-91.04]],
  roofRuns:[
   [[-500.71,-102.97],[-479.2,-101.26],[-480.03,-90.64],[-501.56,-92.37]],
   [[-497.08,-107.06],[-497.94,-96.12],[-478.00,-94.50],[-477.14,-105.45]]
  ],
  housePorch:{face:[-500.85,-97.8],direction:[-1,0],depth:3.03,span:10.62,offset:0,entry:2.72,rise:0,
   trim:'#dedaca',deck:'#9b9d9a',door:'#7a3830',columnPositions:[-4.99,-2.45,.21,1.72,3.74,5.03],
   windows:[[-3.95,1.0],[-1.94,.88],[.04,.84],[4.39,.66]],
   gable:[3.77,4.23,1.68,4.38],attic:[-.11,4.66,.57],walk:[-508.2,-100.4,-501.49,-100.5]}},
 {at:[-545.9,-567.1],match:'Beriah–Graham House',name:'BERIAH–GRAHAM HOUSE',
  floors:1,smallResidence:true,wallTop:3.48,up:{kind:'historicVeranda',pal:P_W},
  eaves:'#dedad3',shingles:'#5e5f62',
  walls:[[-552.24,-559.65],[-551.09,-573.65],[-534.64,-572.4],[-534.91,-568.44],
   [-537.0,-568.61],[-537.13,-567.62],[-539.90,-567.84],[-540.20,-564.26],[-536.78,-563.97],
   [-536.88,-562.88],[-535.32,-562.75],[-535.70,-557.96]],
  roofRuns:[
   [[-551.07,-574.24],[-552.3,-559.12],[-542.70,-558.36],[-541.46,-573.49]],
   [[-546.53,-573.83],[-534.05,-572.81],[-534.47,-567.42],[-546.96,-568.44]],
   [[-546.94,-564.9],[-535.10,-563.92],[-535.60,-557.55],[-547.42,-558.53]]
  ],
  housePorch:{face:[-554.75,-566.7],direction:[-1,0],depth:3.12,span:13.88,offset:0,entry:-.32,rise:0,
   trim:'#ecebe0',deck:'#99988c',door:'#45584e',columnPositions:[-6.63,-4.22,-1.53,1.18,3.94,6.63],
   windows:[[-4.95,1.02],[-2.7,1.02],[2.46,1.07],[4.73,1.04]],
   shutters:'#354d43',porchCap:'#bdbdaf',walk:[-562.4,-567.0,-555.4,-566.4]}},
 /* photo-backed */
 {at:[-634,-281],match:'Croix Condominiums',name:'CROIX CONDOMINIUMS',floors:3,
  up:{kind:'croix',pal:P_BG},roofRise:2.6,roofTone:'#624d43',eaves:'#967048',hip:.065,
  roofRuns:[
   [[-603.5,-337.2],[-542.2,-332.3],[-542.5,-321.5],[-604.1,-327.8]],
   [[-605.9,-316.9],[-514.5,-308.9],[-515.2,-298.7],[-607,-305.0]],
   [[-641.9,-305.4],[-645.8,-249.8],[-631.1,-248.9],[-628.6,-304.4]],
   [[-618.2,-304.0],[-621.2,-250.0],[-609.0,-249.0],[-606.5,-303.0]],
   [[-641.5,-305.8],[-605.4,-303.0],[-606.2,-296.2],[-642.4,-298.5]],
   [[-646.0,-253.8],[-608.9,-251.0],[-609.5,-247.1],[-646.6,-250.0]]
  ]},
 {at:[-828,-394],name:'NOBLE 2500',minFl:7,pod:{n:1,pal:P_LS,kind:'retail',ends:1},up:{kind:'noble',pal:P_GY},bal:{every:4,from:2,face:'street',slab:'#8a8d90',rail:'#2e3236'},canopy:{col:'#8b5e3c',w:15},crown:'#2d3135',sign:['#8b5e3c','#e8662f',5]},
 {at:[-395,-516],match:'26 West',name:'26 WEST',floors:5,
  pod:{n:1,pal:P_LS,kind:'stone'},up:{kind:'w26'},crown:'#e4d6bb',roofTone:'#c1beba',parapet:.53,
  bal:{every:3,from:1,face:'street',slab:'#e4d9c0',rail:'#343734'},west26Front:true},
 {at:[-451.7,-604.2],match:'26 West Rio Grande Wing',name:'26 WEST RIO GRANDE WING',floors:5,
  pod:{n:1,pal:P_LS,kind:'stone'},up:{kind:'w26'},crown:'#e4d6bb',roofTone:'#bebbb7',parapet:.53,
  bal:{every:3,from:1,face:'street',slab:'#e4d9c0',rail:'#343734'}},
 {at:[-424.3,-597.5],match:'26 West Courtyard Wing',name:'26 WEST COURTYARD WING',floors:5,
  pod:{n:1,pal:P_LS,kind:'stone'},up:{kind:'w26'},crown:'#e4d6bb',roofTone:'#c3c0bc',parapet:.53,
  bal:{every:3,from:1,slab:'#e4d9c0',rail:'#343734'},west26Courtyard:true},
 {at:[-770,-266],match:'Regents West at 24th',name:'REGENTS WEST AT 24TH',floors:6,
  pod:{n:1,pal:P_TB,kind:'retail'},up:{kind:'regents24',pal:P_BG},court:{lift:'firstFloor',color:'#b7b0a2'},
  parapet:.45,crown:'#645a4d',sign:['#304e4b','#efeadc',10]},
 {at:[-861,-332],match:'Villas at San Gabriel',name:'VILLAS AT SAN GABRIEL',floors:6,
  pod:{n:1,pal:P_LS,kind:'stone'},up:{kind:'sg',pal:P_W},
  bal:{every:3,from:2,face:'street',slab:'#d4d6d6',rail:'#3a3e42'},
  court:{lift:'firstFloor',color:'#c6c0b5'},crown:'#e0dfd6',sign:['#3d4a54','#ffffff',10]},
 /* inferred from a tower aerial (dark panel, white-framed windows) */
 {at:[-454,-238],name:'YUGO WATERLOO',pod:{n:3,pal:P_CH,kind:'retail'},up:{kind:'waterloo',pal:P_CH},set:3,crown:'#2c4a66',sign:['#3a3a3c','#f2d24a',10]},
 /* text only (no usable photo): colours and rhythm are typical of the product */
 {at:[-294,-517],name:'grandmarc',minFl:6,pod:{n:1,pal:P_TB,kind:'retail'},up:{kind:'zones',zones:[P_CR,P_RB,P_OR],pal:P_CR,bal:1},bal:{every:3,from:2,face:'street',slab:'#e8e6e0',rail:'#3a3e42'},crown:'#d8ccb0',pool:1,sign:['#a04a2c','#f2ede0',9]},
 {at:[-814,-467],name:'THE CORNER',pod:{n:1,pal:P_LS,kind:'retail'},up:{kind:'corner',pal:P_W},bal:{every:5,from:2,face:'street',slab:'#9da3a6',rail:'#48515a'},crown:'#444a50',sign:['#363f47','#e6e8e8',11]},
 {at:[-845,-270],match:'HillTop',name:'HILLTOP',minFl:8,
  pod:{n:2,pal:P_TB,kind:'retail',up2:[P_TB,7]},up:{kind:'hill',pal:P_W},crown:'#d9d6cf',
  court:{lift:'firstFloor',color:'#b5b1a8'},sign:['#2f3338','#ffffff',9]},
 {at:[-444,-699],match:'Cameron House',name:'CAMERON HOUSE',floors:5,
  pod:{n:1,pal:P_LS,kind:'retail'},up:{kind:'quarterHouses',street:-1},crown:'#b8b4a8',parapet:.46,roofTone:'#b8b6b7',
  quartersEntry:{street:-1,at:[-456.5,-699],number:'2707'},
  bal:{face:'street',from:1,to:4,every:2,slab:'#b9b7ac',rail:'#bfc3bf'}},
 {at:[-359,-682],match:'Montgomery House',name:'MONTGOMERY HOUSE',floors:5,
  pod:{n:1,pal:P_LS,kind:'retail'},up:{kind:'quarterHouses',street:1},crown:'#b8b4a8',parapet:.46,roofTone:'#b8b6b7',
  quartersEntry:{street:1,at:[-335,-667],number:'2700'},
  quartersPergola:{x:-358,z:-704,width:7.2,depth:8.0},
  bal:{face:'street',from:1,to:4,every:2,slab:'#b9b7ac',rail:'#bfc3bf'}},
 {at:[-593,-686],name:'TEXAN WEST CAMPUS',minFl:5,pod:{n:1,pal:P_TB,kind:'stone'},up:{kind:'texanWest',pal:P_CR},crown:'#655c53',sign:['#34383c','#e9792c',12]},
 {at:[-520,-630],match:'Legacy on Rio',name:'LEGACY ON RIO',minFl:7,pod:{n:2,pal:P_GY,kind:'retail'},up:{kind:'legacy',pal:P_GY},crown:'#50565b',sign:['#424a52','#f1f1ed',11]},
 {at:[-536.5,-737.2],name:'SPARQ ON RIO',pod:{n:1,pal:P_GY,kind:'garage'},up:{kind:'sparq',pal:P_GY},crown:'#acaaa1',sign:['#454950','#f5f3ee',8]},
 {at:[-358.2,-739.4],match:'The Sinclair',name:'THE SINCLAIR',floors:6,pod:{n:1,pal:P_BG,kind:'retail'},up:{kind:'sinclair',pal:P_BG},crown:'#d8d1c4',
  courtyard:[[-368,-751],[-369,-738],[-346,-737],[-345,-750]],roofLounge:{x:-336,z:-722,width:10,depth:8},sign:['#665d50','#f5eee1',8]},
 {at:[-360.4,-780.8],name:'NUECES CORNER',floors:2,up:{kind:'nuecesCorner',pal:P_LS},smallResidence:true,
  roofRuns:[
   [[-364.8,-789.4],[-366.2,-767.1],[-357.1,-766.5],[-355,-788.7]],
   [[-357.1,-772.9],[-332.5,-771.4],[-333,-763.1],[-357.3,-764.6]]
  ]},
 {at:[-469.6,-984.4],name:'2822 RIO',floors:3,pod:{n:1,pal:P_CH,kind:'garage'},up:{kind:'rioFlats',pal:P_CH},crown:'#323638',smallResidence:true,sign:['#323638','#f5f3ee',4]},
 {at:[-585.2,-259.4],name:'DELPHI',floors:3,up:{kind:'delphi',pal:P_LS},crown:'#c2b28e',smallResidence:true,sign:['#a94f27','#fff1d7',3.5]},
 {at:[-382.3,-136.8],name:'STONES THROW',floors:3,pod:{n:1,pal:P_CR,kind:'garage'},up:{kind:'brick',pal:P_CR},crown:'#d0c1a7',smallResidence:true},
 {at:[-552,76],name:'2200 RIO GRANDE',floors:2,up:{kind:'rioDuplex',pal:P_TB},smallResidence:true,
  hip:.33,eaves:'#ede8db',roofRuns:[
   [[-558,68.45],[-559,83.45],[-546.48,84.66],[-545.83,69.74]]
  ],porchLattice:true},
 {at:[-546.55,53.55],name:'2204 RIO GRANDE',floors:2,up:{kind:'blueDuplex',pal:P_BLUE_BRICK},smallResidence:true,
  hip:.31,eaves:'#e2ddd0',roofRuns:[
   [[-539.35,49.7],[-552.8,48.33],[-553.77,57.4],[-540.4,58.85]],
   [[-544.45,47.55],[-548.9,46.98],[-549.53,51.46],[-545.08,52.03]]
  ],blueEntry:true},
 {at:[-265,-815],match:'Whataburger',name:'WHATABURGER',floors:1,up:{kind:'burger',pal:P_LS},smallResidence:true,
  wallTop:3.8,roofSkirt:['#da6438','#e7e5de']},
 {at:[-416.7,-844.55],name:'2801 RIO GRANDE',floors:3,up:{kind:'rioArches',pal:P_RB},crown:'#8f7164',smallResidence:true},
 {at:[-978.3,-438.55],match:'The Texan Shoal Creek',name:'TEXAN SHOAL CREEK',floors:4,pod:{n:1,pal:P_DS,kind:'stone'},up:{kind:'corner',pal:P_GY},crown:'#737b7e',smallResidence:true,sign:['#4b5559','#eeeade',8]},
 {at:[-1003.7,-139.6],name:'2300 LEON',floors:3,up:{kind:'leonTeal',pal:P_TB},crown:'#e2d7c1',smallResidence:true},
 {at:[-646.1,-604.1],match:'Dabney-Horne House',name:'Dabney-Horne House',floors:1,smallResidence:true,
  roofRise:2.55,up:{kind:'dabneyHouse',pal:P_HOFER},eaves:'#47433f',gableColor:'#d6d3cb',shingles:'#555257',
  roofRuns:[[[-653.82,-609.05],[-636.95,-607.96],[-637.5,-598.03],[-654.42,-599.15]],
   [[-653.58,-612.01],[-654.33,-601.76],[-647.98,-601.29],[-647.25,-611.57]]],
  walls:[[-653.3,-611.6],[-647.8,-611.2],[-647.9,-608.6],[-637.2,-608],[-637.4,-601.7],
   [-636.5,-601.1],[-636.6,-599.4],[-638.1,-597.7],[-640.5,-598.2],[-649.8,-598.7],
   [-650.1,-595.1],[-654.5,-595.4],[-654.1,-603],[-654.7,-603],[-654.4,-607.9],[-653.5,-607.8]],
  housePorch:{face:[-639.85,-609.95],depth:1.42,span:10.15,offset:-2.45,entry:-3.6,rise:0,
   extraWindow:-.36,trim:'#eeece3',deck:'#c1bbae',door:'#4f4640'}},
 {at:[-664.2,-606.2],match:'Clyde and Henrietta Littlefield House',name:'Clyde and Henrietta Littlefield House',floors:1,smallResidence:true,
  roofRise:2.1,hip:.15,up:{kind:'littlefieldHouse',pal:P_LITTLEFIELD},eaves:'#d4d0c6',roofTone:'#686466',
  roofRuns:[[[-671.52,-613.2],[-656.95,-612.1],[-657.45,-601.23],[-672.05,-602.15]],
   [[-658.03,-597.36],[-657.59,-605.69],[-665.6,-606.23],[-666.2,-597.8]]],
  walls:[[-671.3,-613],[-666.6,-612.7],[-666.72,-611.65],[-661.26,-611.32],[-661.2,-612.3],
   [-657.2,-612],[-658,-597.6],[-665.9,-598],[-665.7,-601.4],[-671.9,-601.8]],
  housePorch:{face:[-663.8,-614.2],depth:2.65,span:5.44,offset:0,entry:0,rise:1.48,clip:.38,
   paired:true,trim:'#e9e5da',deck:'#a09a87',door:'#433e39'}},
 {at:[-488,-133],name:'GATLIN HOUSE · 2307 RIO GRANDE',floors:1,smallResidence:true,up:{kind:'gatlin',pal:P_GATLIN},
  roofRise:2.35,hip:.025,eaves:'#504840',
  roofRuns:[[[-494.6,-141.35],[-495.8,-125.8],[-476.8,-125.7],[-476.1,-139.5]]],
  walls:[[-477.1,-139.2],[-478,-126],[-497.4,-127.5],[-496.8,-135],[-492.35,-134.65],[-491.95,-140.35]]},
 {at:[-470.85,-134.25],name:'2307 RIO GRANDE REAR APARTMENT',floors:2,smallResidence:true,up:{kind:'gatlinRear',pal:P_GATLIN},
  roofRise:1.45,hip:.38,eaves:'#4b4442',
  roofRuns:[[[-474.95,-129.68],[-474.18,-139.33],[-466.79,-138.82],[-467.51,-129.19]]]},
 {at:[-490,-149],name:'HOFER HOUSE · 2309 RIO GRANDE',floors:2,smallResidence:true,up:{kind:'hofer',pal:P_HOFER},
  roofRise:1.55,hip:.32,eaves:'#ddd8cc',
  roofRuns:[[[-495.6,-143.85],[-480.52,-142.93],[-479.13,-154.49],[-494.79,-155.64]]]},
 {at:[-779.8,-3.6],name:'THIELE HOUSE · 909 W 22½',floors:2,smallResidence:true,up:{kind:'thiele',pal:P_THIELE},
  roofRise:3.05,hip:.33,eaves:'#eae7de',
  roofRuns:[[[-784.5,-7.85],[-785.8,.21],[-774.85,.95],[-774.08,-7.19]]],
  groundWalls:[[-775.3,4.2],[-779.1,3.9],[-779.3,7],[-783.4,6.8],[-783.2,3.9],[-784.7,3.8],[-784.4,-.3],[-785.6,-.4],[-785.2,-6],[-784.2,-5.9],[-783.9,-10.4],[-779.7,-10.15],[-779.83,-8.6],[-774.52,-8.44]]},
 {at:[-793.8,12.5],name:'THIELE REAR DUPLEX',floors:2,smallResidence:true,up:{kind:'thieleDuplex',pal:P_DUPLEX},
  roofRise:1.45,hip:.47,eaves:'#d4d1c4',
  roofRuns:[[[-799.45,16.02],[-789,16.87],[-788.3,8.73],[-798.65,7.85]]]},
 {at:[-1130,-305],match:'Shadow Hill Condominiums',name:'SHADOW HILL',floors:2,smallResidence:true,
  up:{kind:'shadowHill',pal:P_LONGVIEW_STONE},roofRise:1.22,eaves:'#75614e',
  roofRuns:[[[-1147.95,-313.17],[-1111.25,-310.27],[-1112.55,-296.3],[-1149.15,-299.45]]]},
 {at:[-1149,-327.1],match:'Star West Condominiums',name:'STAR WEST',floors:2,smallResidence:true,
  up:{kind:'starWest',pal:P_STAR},parapet:.18,crown:'#959da1',
  court:{color:'#c6bcae',lift:'terrain',gallery:{levels:[1],slab:'#879eaf',rail:'#527387'},starYard:true}},
 {at:[-1133,-350],match:'Mesquite Condominiums',name:'MESQUITE CONDOMINIUMS',floors:2,smallResidence:true,
  up:{kind:'mesquite',pal:P_LONGVIEW_STONE},roofRise:1.57,eaves:'#6b6258',
  roofRuns:[
   [[-1141,-344.42],[-1117.6,-342.28],[-1116.38,-354.6],[-1139.83,-356.57]],
   [[-1119.45,-342.54],[-1109,-341.48],[-1108.36,-347.86],[-1118.84,-348.78]],
  ]},
 {at:[-1112,-491],match:'Nob Hill',name:'NOB HILL',floors:3,smallResidence:true,up:{kind:'nobHill',pal:P_WINCH},
  roofRise:2.2,hip:.29,eaves:'#cbc3ae',metalSeams:true,roofRuns:[
   [[-1128.2,-485],[-1095.6,-482.1],[-1094.2,-499.8],[-1126.8,-502.05]],
   [[-1107.4,-501.25],[-1106.25,-518.25],[-1092.35,-517.8],[-1093.25,-500.4]],
   [[-1119,-522],[-1117.82,-538.75],[-1090.65,-536.6],[-1091.9,-520.65]],
   [[-1110.2,-536.5],[-1108.75,-548.4],[-1089.8,-547.35],[-1090.45,-534.55]],
   [[-1100.3,-547.25],[-1099.65,-556.6],[-1089.4,-555.9],[-1090.1,-546.4]],
  ],bal:{from:1,to:3,every:3,slab:'#c9c0a8',rail:'#6f716e'}},
 {at:[-1133,-364],match:'Winchester Condominiums',name:'WINCHESTER CONDOMINIUMS',floors:3,smallResidence:true,
  up:{kind:'winchester',pal:P_WINCH},gradeAt:[-1111,-369],roofRise:2.55,hip:.18,eaves:'#e8e3d7',
  roofRuns:[
   [[-1157.9,-362.65],[-1110.7,-358.35],[-1109.9,-368.8],[-1157.5,-373.2]],
   [[-1155.8,-371],[-1154.4,-387.45],[-1144.55,-386.63],[-1145.59,-370.05]],
   [[-1138.56,-369.9],[-1137.57,-380.73],[-1128.22,-379.97],[-1129.04,-369.07]],
   [[-1122.1,-368.57],[-1120.45,-384.32],[-1110.04,-383.53],[-1111.03,-367.6]],
  ],bal:{from:1,to:3,every:3,slab:'#4c5e70',rail:'#41494d'}},
 {at:[-1140,-290],match:'Pease Parkside',name:'PEASE PARKSIDE · LONGVIEW',floors:3,smallResidence:true,
  up:{kind:'peaseLongview',pal:P_PEASE},parapet:.25,crown:'#353b46',
  bal:{from:1,to:3,every:2,slab:'#414853',rail:'#9a6547',solid:true}},
 {at:[-1197,-300.5],match:'West 24th Street Apartments',name:'PEASE PARKSIDE · 1300 W 24TH',floors:2,smallResidence:true,
  up:{kind:'pease24',pal:P_PEASE},parapet:.53,crown:'#313b49',court:{color:'#b67759',lift:'terrain',gallery:{levels:[1],slab:'#988576',rail:'#3d4049'},pergola:[-1188.2,-299.2]}},
 {at:[-1062,-446],match:'Axis West Campus',name:'AXIS WEST CAMPUS',floors:6,gradeAt:[-1076,-402],up:{kind:'axis',pal:P_CASCADE},
  crown:'#4e5150',parapet:.41,court:{color:'#bead97',lift:'terrain',pool:[-1045.45,-454.4,6.65,17.5,.074]}},
 {at:[-1076,-303],match:'24 Longview',name:'24 LONGVIEW',floors:4,gradeAt:[-1081,-263],up:{kind:'longview',pal:P_LONGVIEW_PALE},
  crown:'#c4c9cc',parapet:.24,sign:['#394f5d','#fafafa',6],bal:{from:1,to:4,every:3,face:'street',slab:'#d7d8d7',rail:'#55595d'}},
 {at:[-922,-281],match:'Waterford Condominiums',name:'WATERFORD CONDOMINIUMS',floors:4,smallResidence:true,
  up:{kind:'waterford',pal:P_TB},roofRise:2.46,hip:.13,eaves:'#d3c0a7',
  roofRuns:[
   [[-936.85,-291.2],[-890.95,-287.6],[-892.65,-272.2],[-938.1,-275.6]],
   [[-938.75,-267.7],[-892.7,-264],[-894,-247.6],[-940.12,-251.36]],
   [[-938.1,-275.6],[-938.75,-267.7],[-927.84,-266.58],[-927.26,-274.44]],
   [[-904.26,-273.05],[-904.87,-264.6],[-892.7,-263.7],[-892.09,-272.1]],
  ],court:{color:'#c4bdb1',lift:'firstFloor',gallery:{levels:[2,3],slab:'#d1c5aa',rail:'#393b3f'}}},
 {at:[-1108,-432],name:'CASCADE CONDOMINIUMS',floors:5,up:{kind:'cascade',pal:P_CASCADE},parapet:.31,crown:'#5f6062'},
 {at:[-927.1,-146.3],name:'WEST WOOD PLACE',floors:3,up:{kind:'westwood',pal:P_WESTWOOD},smallResidence:true,parapet:.17,
  upper:[[-929,-152.1],[-916.3,-151.2],[-916.4,-150],[-909.9,-149.7],[-910.2,-145.2],[-912.5,-145.4],[-913.3,-138.6],[-915.7,-138.8],[-916,-135.5],[-919.6,-135.7],[-919.3,-139],[-929,-139.8]]},
 {at:[-918.9,-102.8],name:'THE ROSEWOOD',floors:2,up:{kind:'rosewood',pal:P_ROSEWOOD},smallResidence:true,parapet:.12,crown:'#a66b4c'},
 {at:[-1002,-156.6],name:'2302 LEON STREET',floors:2,up:{kind:'leonWhite',pal:P_W},crown:'#e8e3d8',smallResidence:true,sign:['#e9e5db','#353533',5]},
 {at:[-725,-561],name:'BARRANCA SQUARE',pod:{n:0,pal:P_GY,kind:'stone'},up:{kind:'barranca',pal:P_GY},crown:'#8c8f90',sign:['#6a4a34','#f4ebdb',11]},
 {at:[-953,-551],match:'The Nine at West Campus',name:'THE NINE AT WEST CAMPUS',floors:5,gradeAt:[-930,-548],
  pod:{n:1,pal:P_GY,kind:'stone'},up:{kind:'nine'},smallResidence:true,crown:'#bdc4bf',
  parapet:.52,roofTone:'#d4d2cb',court:{color:'#a29d8b'},
  bal:{face:'street',from:1,to:5,every:2,slab:'#496d91',rail:'#333b45'}},
 {at:[-912,-568],name:'AVIA',pod:{n:1,pal:P_GY,kind:'stone'},up:{kind:'mod',pal:P_W},crown:'#3d4a54',sign:['#3d4a54','#ffffff',6]},
 {at:[-228,-458],name:'MOXY',pod:{n:1,pal:P_CH,kind:'retail'},up:{kind:'moxy',pal:P_TB},crown:'#363336',sign:['#282428','#f44a9a',8]},
];
const used=new Set(),signs=[];let skipPts=[];
const roofCol=C('#8c8a84');
function buildGoldDollar(b){
 // Draw the 2010 measured elevations with the enclosed porch observed in 2022.
 const edge=edgesR(b.poly).find(e=>e.nx>.95&&e.L>5);
 if(!edge)return;
 const {mx,mz,ux,uz,nx,nz,rot,L:width}=edge;
 const y=Y(mx+nx,mz+nz)+.31,lower=3.53,upper=7.42,frontRoof=6.66,rearRoof=5.97;
 const body=3.35,rear=19.15,length=24.45;
 const walls=gOf(GM,b.cx,b.cz),detail=gOf(SM,b.cx,b.cz);
 const wood=C('#675f56'),dark=C('#413d36'),plaster=C('#c3b49c');
 const metal=C('#696762'),glass=C('#496067'),bronze=C('#6e5635');
 const point=(u,h,d)=>[mx+ux*u-nx*d,y+h,mz+uz*u-nz*d];
 const part=(u,h,d,w,H,D,col)=>box(detail,...point(u,h,d),w,H,D,col,rot);
 const quad=(a,b,c,d,col,flip=false)=>{
  if(flip){[a,b,c,d]=[d,c,b,a]}
  const v=new T.Vector3().fromArray(b).sub(new T.Vector3().fromArray(a));
  const n=v.cross(new T.Vector3().fromArray(d).sub(new T.Vector3().fromArray(a))).normalize().toArray();
  detail.quad(a,b,c,d,n,col);
 };
 const stone=(u0,d0,u1,d1,h0,h1)=>{
  const a=point(u0,h0,d0),c=point(u1,h0,d1),len=Math.hypot(c[0]-a[0],c[2]-a[2]);
  const rows=Math.max(1,Math.round((h1-h0)/1.55));
  for(let i=0;i<rows;i++){
   const low=y+lerp(h0,h1,i/rows),high=y+lerp(h0,h1,(i+1)/rows);
   WQ(walls,[a[0],a[2]],[c[0],c[2]],low,high,(c[2]-a[2])/len,(a[0]-c[0])/len,P_LONGVIEW_STONE,0,WHc,0);
  }
 };
 const wallEnd=width/2,sideWindow=(u,d,h1)=> {
  const sign=Math.sign(u),out=u+sign*.027,half=.43,spring=h1+1.38;
  const arch=(off,h)=>spring+h*Math.sqrt(Math.max(0,1-(off/half)**2));
  for(let i=0;i<8;i++){
   const a=-half+i*half/4,c=a+half/4;
   quad(point(out,h1,d+a),point(out,arch(a,.13),d+a),
    point(out,arch(c,.13),d+c),point(out,h1,d+c),glass,sign<0);
  }
  part(out,h1-.06,d,.12,.07,.96,plaster);
  for(const off of[-.42,0,.42])part(out,h1,d+off,.07,1.41,.036,dark);
  for(const off of[.46,.92])part(out,h1+off,d,.07,.031,.84,wood);
 };
 for(const side of[-1,1]){
  const u=side*wallEnd;
  for(let i=0;i<5;i++)stone(u,body+(rear-body)*i/5,u,body+(rear-body)*(i+1)/5,-.48,upper);
  for(const d of[5.85,9.6,13.36,17.11])sideWindow(u,d,4.72);
  if(side===1)sideWindow(u,17.11,1.03);
  const sideTop=point(u,frontRoof,0),high=point(u,frontRoof+.72,body);
  quad(point(u,lower,0),sideTop,high,point(u,lower,body),wood,side<0);
  for(const d of[.43,1.23,2.03,2.83]){
   part(u+side*.03,4.69,d,.092,1.03,.72,dark);
   part(u+side*.08,4.76,d,.027,.87,.57,glass);
  }
  for(let d=.17;d<body;d+=.16)part(u+side*.02,lower+.06,d,.043,1.06,.04,dark);
  quad(point(u,-.35,rear),point(u,frontRoof,rear),point(u,rearRoof,length),point(u,-.35,length),plaster,side<0);
 }
 stone(-wallEnd,body,wallEnd,body,lower,upper);
 stone(wallEnd,rear,-wallEnd,rear,0,upper);
 part(0,upper-.22,(rear+body)/2,width,.22,rear-body,metal);
 part(0,-.18,body+.075,width,lower+.18,.18,plaster);
 part(0,lower-.23,body/2,width,.23,body+.16,dark);
 part(0,lower,0,width,frontRoof-lower,.16,wood);
 part(0,lower+.93,-.055,width+.09,.075,.099,dark);
 for(let h=5.89;h<frontRoof;h+=.19)part(0,h,-.082,width,.023,.02,dark);
 for(let u=-wallEnd+.07;u<wallEnd;u+=.146)part(u,lower+.035,-.087,.035,.9,.06,dark);
 for(let i=0;i<9;i++){
  const u=width*((i+.5)/9-.5);
  part(u,4.62,-.084,width/9-.075,1.13,.076,plaster);
  part(u,4.70,-.13,width/9-.17,.93,.02,glass);
  part(u,5.19,-.146,width/9-.17,.026,.015,wood);
 }
 for(const u of[-wallEnd+.21,0,wallEnd-.21])part(u,-.16,.16,.41,lower+.16,.43,plaster);
 part(0,-.24,body/2,width+.18,.24,body+.19,plaster);
 for(let i=0;i<4;i++)part(0,-.36-i*.12,-.21-i*.25,width-.35,.16,.31,plaster);
 for(const u of[-1.90,-1.08,.88,1.72]){
  part(u,.04,body-.10,.72,2.61,.098,dark);
  part(u,.76,body-.16,.59,1.8,.04,glass);
  part(u,2.17,body-.19,.66,.062,.04,wood);
 }
 part(2.61,1.43,body-.11,.46,.61,.032,bronze);
 part(2.61,1.49,body-.135,.39,.5,.018,C('#3b3226'));
 quad(point(-wallEnd-.09,frontRoof,0),point(-wallEnd-.09,frontRoof+.72,body),
  point(wallEnd+.09,frontRoof+.72,body),point(wallEnd+.09,frontRoof,0),metal);
 quad(point(-wallEnd,frontRoof,rear),point(-wallEnd,rearRoof,length),
  point(wallEnd,rearRoof,length),point(wallEnd,frontRoof,rear),metal);
 part(0,-.34,length,width,rearRoof+.34,.18,plaster);
 for(const u of[-2.13,0,2.13]){
  part(u,1,length+.11,.9,1.75,.075,dark);
  part(u,1.1,length+.158,.74,1.54,.023,glass);
 }
 part(1.75,upper,16.8,.58,.88,.58,plaster);
 return b;
}

function buildWest22Front(b,e,y,top,p){
 const detail=gOf(SM,b.cx,b.cz),trim=C(p.trim),deck=C(p.deck),glass=C('#45545c'),dark=C('#333638');
 const [left,right]=p.porch,center=(left+right)/2,width=right-left,storey=(top-y)/2;
 const [mx,mz]=p.anchor||[e.mx,e.mz];
 const pt=(u,v,d)=>[mx+e.ux*u+e.nx*d,v,mz+e.uz*u+e.nz*d];
 const part=(u,v,d,w,h,q,col)=>box(detail,...pt(u,v,d),w,h,q,col,e.rot);
 const [sx,,sz]=pt(p.door,0,p.depth+1.1),stepBase=Y(sx,sz);
 const floor=Math.max(0,y-stepBase)+.32;
 const railY=stepBase+floor,porchRoof=p.upper?top-.15:y+storey-.02;
 for(const [u,level,w] of p.openings){
  const v=y+level*storey+(level?.72:.78),h=level?1.62:1.87;
  part(u,v-.05,.17,w+.14,h+.13,.09,trim);
  part(u,v,.227,w,h,.035,glass);
  part(u,v+h*.56,.256,w,.038,.02,trim);
  part(u,v,.256,.036,h,.02,trim);
  part(u,v-.11,.245,w+.22,.063,.15,trim);
  if(!p.upper&&!level){
   for(let i=0;i<7;i++){
    const t=(i-3)/3;
    part(u+t*w*.55,v+h+.05+.14*(1-t*t),.20,.18,.064,.13,trim);
   }
  }
 }
 part(p.door,railY,.16,1.12,2.29,.08,trim);
 part(p.door,railY+.07,.22,.91,2.12,.08,dark);
 part(p.door,railY+.92,.267,.72,1.15,.035,glass);
 part(center,railY-.23,p.depth*.49,width,.23,p.depth+.15,deck);
 for(let i=0;i<p.steps;i++){
  part(p.door,stepBase,p.depth+.27+i*.24,1.83,floor*(p.steps-i)/(p.steps+1),.29,deck);
 }
 const rail=(a,c,v,d)=>{
  part((a+c)/2,v+.83,d,c-a,.072,.086,trim);
  for(let u=a+.12;u<c-.06;u+=.19)part(u,v,d,.042,.83,.052,trim);
 };
 rail(left+.21,p.door-1.02,railY,p.depth);
 rail(p.door+1.02,right-.21,railY,p.depth);
 part(center,porchRoof,p.depth*.49,width+.38,.23,p.depth+.46,trim);
 const columns=p.upper?[left+.21,left+width/3,left+width*2/3,right-.21]:[left+.21,right-.21];
 for(const u of columns)part(u,railY,p.depth-.1,.19,porchRoof-railY,.22,trim);
 if(p.upper){
  const balcony=y+storey;
  part(center,balcony-.095,p.depth*.49,width+.15,.22,p.depth+.24,trim);
  rail(left+.21,right-.21,balcony+.13,p.depth);
 }
 if(p.retaining){
  const stone=C('#8d8371'),streetDepth=p.depth+2.05;
  for(const [a,c] of [[left-1,p.door-1],[p.door+1,right+1]]){
   const u=(a+c)/2,[x,,z]=pt(u,0,streetDepth);
   const grade=Y(x,z);
   part(u,grade-.06,streetDepth,c-a,.71,.31,stone);
   part(u,grade+.63,streetDepth,c-a+.05,.10,.41,deck);
  }
 }
 if(p.fence){
  const depth=p.depth+1.95;
  for(const [a,c] of [[left-.27,p.door-1.04],[p.door+1.04,right+.27]]){
   for(let u=a;u<=c;u+=.21){
    const [x,,z]=pt(u,0,depth);
    part(u,Y(x,z)-.04,depth,.045,1.26,.045,dark);
   }
   const u=(a+c)/2,[x,,z]=pt(u,0,depth);
   part(u,Y(x,z)+.88,depth,c-a,.065,.06,dark);
  }
 }
 if(p.gable){
  const [u,w,rise]=p.gable;
  const front=p.depth+.24,back=-w*.79;
  const A=pt(u-w/2,top,front),B=pt(u+w/2,top,front),P=pt(u,top+rise,front);
  const Cc=pt(u-w/2,top,back),D=pt(u+w/2,top,back),Q=pt(u,top+rise,back);
  const roof=(a,b,c,d)=>{
   const n=new T.Vector3().fromArray(b).sub(new T.Vector3().fromArray(a))
    .cross(new T.Vector3().fromArray(d).sub(new T.Vector3().fromArray(a))).normalize();
   if(n.y<0)detail.quad(d,c,b,a,n.negate().toArray(),dark);
   else detail.quad(a,b,c,d,n.toArray(),dark);
  };
  roof(A,P,Q,Cc);roof(P,B,D,Q);
  detail.tri(A,P,B,[e.nx,0,e.nz],trim);
  part(u,top+.29,front+.013,.58,.49,.042,dark);
  part(u,top+.35,front+.041,.41,.36,.023,glass);
 }
}

function buildWhiteSpringfield(b,e,y,top,wall){
 const detail=gOf(SM,b.cx,b.cz),cream=C('#ded3b9'),glass=C('#37494f'),roof=C('#9b4836');
 const pt=(u,v,d)=>[e.mx+e.ux*u+e.nx*d,v,e.mz+e.uz*u+e.nz*d];
 const part=(u,v,d,w,h,q,col)=>box(detail,...pt(u,v,d),w,h,q,col,e.rot);
 const panel=(a,c,y0,y1,depth=0)=>{
  const [ax,,az]=pt(a,y0,depth),[cx,,cz]=pt(c,y0,depth);
  WQ(wall,[ax,az],[cx,cz],y0,y1,e.nx,e.nz,P_TB,0,WHc,.02);
 };
 const mid=y+(top-y)/2,half=e.L/2,center=-.40,depth=1.43,normal=[e.nx,0,e.nz];
 const openings=[
  {u:-5.70,w:1.66},{u:-3.42,w:1.66},{u:center,w:3.05,entry:true},
  {u:2.62,w:1.66},{u:4.90,w:1.66}
 ];
 panel(-half,half,mid,top);
 panel(-half,half,y,mid,-depth);
 let side=-half;
 for(const {u,w,entry} of openings){
  const radius=w/2,left=u-radius,right=u+radius,spring=y+1.91;
  panel(side,left,y,mid);
  side=right;
  if(entry){
   panel(left,right,y+2.58,mid);
   for(const jamb of [left,right])part(jamb,y,.034,.21,2.59,.21,cream);
   part(u,y+2.57,.07,w+.25,.18,.21,cream);
   continue;
  }
  const at=(t,r,d)=>pt(u+r*Math.cos(t),spring+r*Math.sin(t),d);
  for(let i=0;i<16;i++){
   const a=Math.PI*i/16,c=Math.PI*(i+1)/16;
   const p=at(a,radius,.023),q=at(c,radius,.023);
   detail.quad(q,pt(u+radius*Math.cos(c),mid,.023),pt(u+radius*Math.cos(a),mid,.023),p,normal,C('#bda581'));
   detail.quad(q,p,at(a,radius+.15,.079),at(c,radius+.15,.079),normal,cream);
   detail.quad(at(a,radius,-depth),at(c,radius,-depth),q,p,[0,-1,0],C('#918271'));
  }
  for(const jamb of [left,right])part(jamb,y,.029,.15,spring-y,.17,cream);
  part(u,y+.88,-.08,w-.07,.072,.067,cream);
  for(let p=left+.14;p<right-.09;p+=.19)part(p,y+.11,-.085,.047,.77,.052,cream);
 }
 panel(side,half,y,mid);
 part(0,y-.18,-depth*.56,e.L-.75,.20,depth+.15,cream);
 part(center,y+.07,-depth+.055,1.57,2.26,.13,C('#483f39'));
 part(center,y+.95,-depth+.133,1.16,1.13,.034,glass);
 part(center,y+.95,-depth+.157,.056,1.13,.02,cream);
 for(let i=0;i<4;i++)part(center,y-.48,.19+i*.26,3.02,.48-i*.114,.30,C('#a09987'));
 part(center,mid-.22,.48,3.52,.16,1.11,C('#723e31'));
 for(const u of [-5.22,-2.86,-.50,1.84,4.18]){
  part(u,mid+.57,.061,2.22,1.71,.105,cream);
  part(u,mid+.63,.125,2.11,1.58,.022,glass);
  for(const pane of [-.70,-.35,0,.35,.70])part(u+pane,mid+.62,.145,.039,1.62,.022,cream);
  part(u,mid+1.84,.147,2.14,.042,.025,cream);
  part(u,mid+.61,.15,2.24,.06,.12,cream);
 }
 const stripBottom=mid+.10;
 part(-.52,stripBottom,.12,11.8,.11,.13,cream);
 part(-.52,stripBottom+.37,.12,11.8,.10,.13,cream);
 for(let u=-6.16;u<5.25;u+=.32)part(u,stripBottom+.11,.11,.087,.25,.108,cream);
 // The center dormer projects from the hipped roof and has a shaped masonry face.
 const front=-.14,back=-7.48,gableRise=1.90;
 for(const [w,h,lower] of [[4.44,.52,.29],[3.54,.45,.81],[2.67,.44,1.26],[1.60,.42,1.70],[.48,.22,2.12]]){
  part(center,top+lower,front,w,h,.20,cream);
  part(center,top+lower+h-.054,front+.04,w+.11,.066,.30,C('#e6dac4'));
 }
 const apex=pt(center,top+gableRise,front-.16),rear=pt(center,top+gableRise,back);
 for(const dir of [-1,1]){
  const a=pt(center+dir*2.18,top+.36,front-.12),c=pt(center+dir*2.18,top+.36,back);
  const n=new T.Vector3().fromArray(apex).sub(new T.Vector3().fromArray(a))
   .cross(new T.Vector3().fromArray(c).sub(new T.Vector3().fromArray(a))).normalize();
  if(n.y<0)detail.quad(c,rear,apex,a,n.negate().toArray(),roof);
  else detail.quad(a,apex,rear,c,n.toArray(),roof);
 }
 for(const u of [center-.73,center,center+.73])part(u,top+.62,front+.13,.37,.78,.034,glass);
 houseWalkSlabs(detail,[-559.25,120,-543.4,120]);
}

function houseWalkSlabs(detail,[x1,z1,x2,z2]){
 const slabs=C('#b6afa0'),length=Math.hypot(x2-x1,z2-z1);
 const ux=(x2-x1)/length,uz=(z2-z1)/length;
 const at=(t,w)=>{
  const x=x1+ux*t-uz*w,z=z1+uz*t+ux*w;
  return [x,Y(x,z)+.042,z];
 };
 for(let start=0;start<length;start+=1.7){
  const end=Math.min(start+1.675,length);
  detail.quad(at(start,-.79),at(start,.79),at(end,.79),at(end,-.79),[0,1,0],slabs);
 }
}

function buildHousePorch(S,b,edge,y,top){
 const p=S.housePorch,d=p.depth,w=p.span,h=p.eaveHeight??top-y,offset=p.offset;
 const {mx,mz,ux,uz,nx,nz,rot}=edge;
 const detail=gOf(SM,b.cx,b.cz),trim=C(p.trim),deck=C(p.deck),door=C(p.door);
 const dark=C('#45484a'),glass=C('#536773'),shingles=C(S.shingles||b.roofColor||'#747475');
 const pose=(u,v,q)=>[mx+ux*(offset+u)+nx*q,y+v,mz+uz*(offset+u)+nz*q];
 const part=(u,v,q,ww,hh,dd,col)=>box(detail,...pose(u,v,q),ww,hh,dd,col,rot);
 const roofQuad=(a,c,d,e)=>{
  const normal=new T.Vector3().fromArray(c).sub(new T.Vector3().fromArray(a))
   .cross(new T.Vector3().fromArray(e).sub(new T.Vector3().fromArray(a))).normalize();
  if(normal.y<0)detail.quad(e,d,c,a,normal.negate().toArray(),shingles);
  else detail.quad(a,c,d,e,normal.toArray(),shingles);
 };
 const halfSpan=w/2;
 const floor=.45,low=h-.45,columns=p.columnPositions||(p.paired?[-halfSpan+.22,-halfSpan+.54,halfSpan-.54,halfSpan-.22]:p.plainColumns?[-w/2+.2,0,w/2-.2]:
  p.pier?[w/2-.22,-w/2+.22]:p.arch?[w/2-.24,-w/2+.24]:[-w/2+.16,-.62,.66,w/2-.16]);
 part(0,.035,-d/2,w+.17,floor-.035,d+.13,deck);
 part(0,low,-d/2,w+.25,.21,d+.32,trim);
 for(const u of columns){
  const base=p.pier?.88:.14;
  part(u,floor,-.11,p.pier?.66:.27,base,.54,p.pier?C(p.pier):trim);
  part(u,floor+base,-.11,p.pier?.3:.16,low-floor-base,.17,trim);
 }
 for(let i=0;i<3;i++)part(p.entry,.02,-.085+i*.26,1.48,(3-i)*.145,.29,deck);
 const window=(u,v,q,ww,hh)=>{
  part(u,v,q,ww+.11,hh+.13,.075,trim);
  part(u,v+.055,q+.05,ww,hh,.026,glass);
  part(u,v+hh*.56,q+.078,ww,.031,.025,trim);
  part(u,v+.04,q+.078,.032,hh,.025,trim);
 };
 part(p.entry,floor,-d+.13,.96,2.14,.11,dark);
 part(p.entry,floor+.05,-d+.199,.84,2.04,.055,door);
 part(p.entry,floor+1.18,-d+.24,.53,.62,.022,glass);
 if(p.windows){
  for(const [u,width] of p.windows){
   window(u,floor+.42,-d+.15,width,1.55);
   if(p.shutters){
    const green=C(p.shutters);
    for(const side of [-1,1])part(u+side*(width/2+.20),floor+.47,-d+.202,.28,1.5,.046,green);
   }
  }
 }else window(p.entry>-1? -w*.31:w*.27,floor+.52,-d+.16,p.arch?.91:1.17,1.29);
 if(p.extraWindow!==undefined)window(p.extraWindow,floor+.52,-d+.16,1.12,1.29);
 if(!p.arch&&!p.plainColumns&&!p.paired){
  for(const dir of[-1,1]){
   const a=dir<0?-w/2+.18:p.entry+.79,b=dir<0?p.entry-.79:w/2-.18;
   if(b-a<.2)continue;
   part((a+b)/2,floor+.78,-.06,b-a,.065,.078,trim);
   for(let u=a+.10;u<b-.04;u+=.176)part(u,floor+.03,-.06,.047,.76,.054,trim);
  }
 }
 if(p.rise){
  const half=w/2+.18,r=p.rise;
  const cut=p.clip?half*p.clip:0;
  roofQuad(pose(-half,h,.15),pose(-cut,h+r,.15),pose(-cut,h+r,-d-.82),pose(-half,h,-d-.82));
  roofQuad(pose(cut,h+r,.15),pose(half,h,.15),pose(half,h,-d-.82),pose(cut,h+r,-d-.82));
  const leftPeak=pose(-cut,h+r-.09,.095),rightPeak=pose(cut,h+r-.09,.095);
  const left=pose(-half,h-.12,.095),right=pose(half,h-.12,.095);
  detail.tri(left,leftPeak,right,[nx,0,nz],p.arch?trim:deck);
  if(cut){
   detail.tri(leftPeak,rightPeak,right,[nx,0,nz],deck);
   roofQuad(pose(-cut,h+r,.15),pose(cut,h+r,.15),pose(cut,h+r+.09,-d-.82),pose(-cut,h+r+.09,-d-.82));
   window(0,h+.72,.145,1.02,.50);
  }
  if(p.arch){
   const radius=w*.42;
   for(let i=0;i<20;i++){
    const a=-radius+i*radius/10,c=a+radius/10;
    const arch=u=>low-.64+.81*Math.sqrt(Math.max(0,1-(u/radius)**2));
    const A=pose(a,arch(a),.096),B=pose(a,arch(a)+.12,.096),D=pose(c,arch(c),.096);
    detail.quad(A,B,pose(c,arch(c)+.12,.096),D,[nx,0,nz],dark);
   }
  }
 }else{
  roofQuad(pose(-w/2-.15,h-.14,.17),pose(w/2+.15,h-.14,.17),
   pose(w/2+.15,h+.37,-d-.77),pose(-w/2-.15,h+.37,-d-.77));
 }
 if(p.porchCap)part(0,h-.13,-d*.49,w+.37,.15,d+.38,C(p.porchCap));
 if(p.gable){
  const [u,width,rise,depth]=p.gable,half=width/2;
  const a=pose(u-half,h,.21),b=pose(u+half,h,.21),peak=pose(u,h+rise,.21);
  const back=pose(u,h+rise,-depth);
  roofQuad(a,peak,back,pose(u-half,h,-depth));
  roofQuad(b,pose(u+half,h,-depth),back,peak);
  detail.tri(a,peak,b,[nx,0,nz],trim);
  part(u,h-.043,.216,width+.16,.093,.12,trim);
 }
 if(p.attic){
  const [center,bottom,depth]=p.attic;
  for(const u of [center-.35,center+.35])window(u,bottom,depth,.43,.91);
 }
 if(p.walk)houseWalkSlabs(detail,p.walk);
 if(p.wingGable){
  const center=-w/2-2.01,half=2.2,rise=1.64;
  const a=pose(center-half,h,.12),c=pose(center,h+rise,.12),e=pose(center+half,h,.12);
  detail.tri(a,c,e,[nx,0,nz],C('#418a9f'));
  roofQuad(a,c,pose(center,h+rise,-3.9),pose(center-half,h,-3.9));
  roofQuad(c,e,pose(center+half,h,-3.9),pose(center,h+rise,-3.9));
  for(const u of[-.54,.54])window(center+u,.92,.125,.91,1.48);
  for(const u of[-1.25,1.25])part(center+u,.95,.13,.36,1.5,.09,trim);
  part(center,h+.79,.15,.62,.46,.06,trim);
  for(let i=0;i<5;i++)part(center,h+.83+i*.078,.19,.49,.026,.025,dark);
 }
 if(p.chimney){
  const [x,z]=p.chimney;
  box(detail,x,y+.2,z,.54,h+2.83,.73,C('#805945'),rot);
  box(detail,x,top+3.03,z,.63,.15,.81,C('#bda68f'),rot);
 }
}

function buildW29Frontage(S,b,e,y,top,G){
 const kind=S.frontage.kind,detail=gOf(SM,b.cx,b.cz);
 const {mx,mz,ux,uz,nx,nz,rot}=e;
 const cream=C('#ddd9d0'),glass=C('#50606a'),shade=C('#514944'),shingle=C(S.shingles||b.roofColor);
 const recess=kind==='relocated'?1.62:0;
 const point=(u,h,d)=>[mx+ux*u+nx*(d-recess),y+h,mz+uz*u+nz*(d-recess)];
 const part=(u,h,d,w,hh,dd,col)=>box(detail,...point(u,h,d),w,hh,dd,col,rot);
 const eave=top-y;
 if(kind==='storefront'){
  const w=Math.min(e.L-.45,3.22);
  part(0,.58,.10,w+.18,2.02,.12,C('#948d82'));
  part(0,.72,.173,w,1.46,.04,glass);
  part(0,2.26,.147,w,.36,.088,C('#694e3e'));
  for(let u=-w/2+.12;u<w/2;u+=.14)part(u,2.28,.194,.071,.32,.016,C('#765846'));
  return;
 }
 const left=kind==='cottage'?-3.02:-2.8,right=kind==='cottage'?4.43:3.3;
 const apex=kind==='cottage'?-.12:.38,rise=kind==='cottage'?2.82:1.92;
 const a=point(left,eave,.10),c=point(apex,eave+rise,.10),d=point(right,eave,.10);
 const z=kind==='cottage'?-6.3:-5.4;
 const texture=UV(S.up.pal,0),uvMid=lerp(texture.u0,texture.u1,(apex-left)/(right-left));
 G.tri(a,c,d,[nx,0,nz],WHc,[texture.u0,texture.v0],[uvMid,texture.v1],[texture.u1,texture.v0]);
 for(const [start,end] of [[[left,eave],[apex,eave+rise]],[[apex,eave+rise],[right,eave]]]){
  const [u,h]=start,[v,j]=end;
  const outer=[point(u,h+.11,.19),point(v,j+.11,.19),point(v,j-.04,.19),point(u,h-.04,.19)];
  detail.quad(...outer,[nx,0,nz],cream);
  const near=point(u,h,.10),peak=point(v,j,.10),farPeak=point(v,j,z),far=point(u,h,z);
  const normal=new T.Vector3().fromArray(peak).sub(new T.Vector3().fromArray(near))
   .cross(new T.Vector3().fromArray(far).sub(new T.Vector3().fromArray(near))).normalize();
  if(normal.y<0)detail.quad(far,farPeak,peak,near,normal.negate().toArray(),shingle);
  else detail.quad(near,peak,farPeak,far,normal.toArray(),shingle);
 }
 if(kind==='relocated'){
  part(apex,eave+.47,.144,.42,.61,.066,cream);
  part(apex,eave+.52,.182,.32,.49,.026,shade);
  return;
 }
 const ellipse=(u,h,w,base,r,col,depth)=>{
  for(let i=0;i<20;i++){
   const l=-w+i*w/10,v=l+w/10;
   const H=t=>h+r*Math.sqrt(Math.max(0,1-(t/w)**2));
   const lower=t=>base??(2*h-H(t));
   detail.quad(point(u+l,lower(l),depth),point(u+l,H(l),depth),
    point(u+v,H(v),depth),point(u+v,lower(v),depth),[nx,0,nz],col);
  }
 };
 ellipse(apex,eave+rise*.62,.42,null,.42,cream,.14);
 ellipse(apex,eave+rise*.62,.33,null,.33,shade,.15);
 for(let h=-.23;h<=.25;h+=.095)part(apex,eave+rise*.62+h,.165,2*Math.sqrt(.33**2-h**2),.027,.029,cream);
 for(const [u,w,base,arch] of [[-.34,.69,.65,2.07],[3.89,.54,.72,2.02],[2.02,.58,.34,2.06]]){
  ellipse(u,arch,w,base,w*.78,cream,.145);
  ellipse(u,arch-.01,w-.095,base+.095,(w-.095)*.78,u===2.02?shade:glass,.157);
  if(u===2.02){
   ellipse(u,1.88,.31,null,.31,glass,.17);
  }else{
   for(const t of[-.29,0,.29])part(u+t,base+.12,.17,.029,arch-base+.16,.023,cream);
   for(const h of[.88,1.21,1.55,1.89])part(u,h,.17,w*1.71,.026,.021,cream);
  }
 }
}

function oakTreeStair(b,edges,yR,fh){
 const e=edges.filter(edge=>edge.nx>.86&&edge.L>=10).sort((a,b)=>b.L-a.L)[0];
 if(!e)return;
 const detail=gOf(SM,b.cx,b.cz),steel=C('#30373b'),concrete=C('#a9a498'),rail=UV(P_N,15);
 const point=(u,d)=>[e.mx+e.ux*u+e.nx*d,e.mz+e.uz*u+e.nz*d];
 const part=(u,d,y,w,h,depth,color)=>{
  const [x,z]=point(u,d);
  box(detail,x,y,z,w,h,depth,color,e.rot);
 };
 const landing=yR+fh,lower=Y(...point(-3.5,1.68)),width=Math.min(7.8,e.L-.9);
 part(0,.74,landing-.16,width,.16,1.48,concrete);
 const steps=15,run=4.0,rise=(landing-lower)/steps;
 for(let i=0;i<steps;i++)part(-3.5+(i+.5)*run/steps,1.65,lower+(i+1)*rise-.06,run/steps+.01,.06,.94,steel);
 const railFace=(a,c,y0,y1,d)=>{
  const A=point(a,d),B=point(c,d);
  gOf(GM,b.cx,b.cz).quad([A[0],y0,A[1]],[A[0],y0+.94,A[1]],[B[0],y1+.94,B[1]],[B[0],y1,B[1]],
   [e.nx,0,e.nz],steel,rail.u0,rail.u1,rail.v1-41/AH,rail.v1);
 };
 railFace(-width/2,width/2,landing,landing,1.45);
 railFace(-3.5,.5,lower,landing,2.12);
}

function zetaBetaTauEntrance(b,e,yR,top){
 const detail=gOf(SM,b.cx,b.cz),stone=C('#c2b6a0'),dark=C('#343633'),door=C('#a45233');
 const center=(-530.2-e.mx)/e.ux;
 const point=(u,d)=>[e.mx+e.ux*(center+u)+e.nx*d,e.mz+e.uz*(center+u)+e.nz*d];
 const part=(u,d,y,w,h,depth,color)=>{
  const [x,z]=point(u,d);
  box(detail,x,y,z,w,h,depth,color,e.rot);
 };
 part(0,.14,yR,3.2,top-yR+2.2,.28,dark);
 part(0,.31,yR+.68,1.75,2.22,.09,door);
 part(0,.39,yR+2.92,2.2,.08,.1,dark);
 for(const u of[-1.83,1.83])part(u,.21,yR,.38,top-yR,.41,stone);
 const grade=Math.min(yR+.45,Y(...point(0,2.27)));
 for(let i=0;i<5;i++){
  const depth=2.3-i*.38;
  part(0,depth/2,grade,3.05,(yR+.68-grade)*(i+1)/5,depth,stone);
 }
 for(const u of[-3.35,3.35]){
  const railGrade=Y(...point(u,2.26)),iron=C('#303331');
  part(u,2.26,railGrade+.93,3.2,.065,.08,iron);
  part(u,2.26,railGrade+.15,3.2,.052,.08,iron);
  for(let i=-6;i<=6;i++)part(u+i*.245,2.26,railGrade+.08,.045,.92,.046,iron);
 }
 const [x,z]=point(-Math.sign(e.ux)*4.21,.21);
 signs.push({txt:'ZBT',fg:'#535d62',bg:'#d0c5b2',x,z,y:yR+3.7,nx:e.nx,nz:e.nz,w:3.3,cx:b.cx,cz:b.cz});
}

function caminoCourts(b,yR,fh,G){
 const detail=gOf(SM,b.cx,b.cz);
 for(const ring of b.holes){
  const xs=ring.map(p=>p[0]),zs=ring.map(p=>p[1]),deck=yR+fh*.27;
  fillR(detail,[ring],deck,C('#718052'),false);
  courtyardFloors.push({y:deck,ring,minX:Math.min(...xs),maxX:Math.max(...xs),minZ:Math.min(...zs),maxZ:Math.max(...zs)});
  for(const e of edgesR(ring)){
   const bays=Math.max(1,Math.round(e.L/4.6));
   for(let i=0;i<bays;i++){
    const at=t=>[lerp(e.a[0],e.c[0],t),lerp(e.a[1],e.c[1],t)];
    const a=at(i/bays),c=at((i+1)/bays),width=e.L/bays;
    WQ(G,a,c,deck,yR+3*fh,e.nx,e.nz,P_CAMINO,23,WHc,.035);
    if(width<3.9||e.L<12)continue;
    const offset=width*.12,slat=C('#a96f40');
    const x=a[0]+e.ux*offset+e.nx*.07,z=a[1]+e.uz*offset+e.nz*.07;
    for(let h=0;h<28;h++)box(detail,x,deck+.17+h*.29,z,width*.17,.244,.09,slat,e.rot);
   }
  }
 }
}

function venueDeck(b,yR,fh,G){
 // The street podium closes the front of the gap between the two upper wings.
 const street=[[-260.3,-910.7],[-260.3,-906.8],[-259,-900],[-254.3,-888]];
 const ring=[...street,[-239,-886.3],[-242.3,-893.5],[-240.8,-894.2],[-244.9,-903.2],[-246.2,-902.6],[-247.8,-906]];
 const detail=gOf(SM,b.cx,b.cz),deck=yR+fh,silver=C('#a3b1ba'),brick=C('#896252');
 fillR(detail,[ring],deck,C('#c0b1a4'),false);
 const xs=ring.map(p=>p[0]),zs=ring.map(p=>p[1]);
 courtyardFloors.push({y:deck,ring,minX:Math.min(...xs),maxX:Math.max(...xs),minZ:Math.min(...zs),maxZ:Math.max(...zs)});
 raster([ring],deck-.03,true);
 for(const e of edgesR(street.slice().reverse()).slice(0,3)){
  const bays=Math.ceil(e.L/3);
  for(let i=0;i<bays;i++){
   const at=t=>[lerp(e.a[0],e.c[0],t),lerp(e.a[1],e.c[1],t)];
   const a=at(i/bays),c=at((i+1)/bays),grade=Math.min(Y(...a),Y(...c))-.05;
   WQ(G,a,c,grade,deck-.62,e.nx,e.nz,P_DP,i===0?9:7,WHc,.15);
   WQ(G,a,c,deck-.67,deck+.78,e.nx,e.nz,P_LONGVIEW_PALE,0,WHc,.24);
  }
  box(detail,e.mx,deck+.025,e.mz,e.L,.77,.32,brick,e.rot);
  box(detail,e.mx,deck+.78,e.mz,e.L,.1,.41,silver,e.rot);
  if(e.L<10)continue;
  const x=e.mx-e.ux*2.7+e.nx*.27,z=e.mz-e.uz*2.7+e.nz*.27;
  signs.push({txt:'THE VENUE',fg:'#202831',bg:'#a7b4bc',x,z,y:deck+.12,nx:e.nx,nz:e.nz,w:4.55,cx:b.cx,cz:b.cz});
 }
 const poolX=-251.3,poolZ=-893.6,angle=.46;
 box(detail,poolX,deck,poolZ,6.8,.52,4.1,C('#b19b7f'),angle);
 box(detail,poolX,deck+.525,poolZ,6.26,.016,3.55,C('#47a8ac'),angle);
}

function quartersStreetEntrance(b,e,S,base,top,fh){
 const {at,number}=S.quartersEntry;
 const offsets=(at[0]-e.mx)*e.ux+(at[1]-e.mz)*e.uz;
 const mid=clamp(offsets,-e.L/2+4.2,e.L/2-4.2);
 const G=gOf(SM,b.cx,b.cz),wall=gOf(GM,b.cx,b.cz);
 const atDepth=(u,d,y)=>[e.mx+e.ux*(mid+u)+e.nx*d,y,e.mz+e.uz*(mid+u)+e.nz*d];
 const part=(u,d,y,w,h,depth,color)=>box(G,...atDepth(u,d,y),w,h,depth,C(color),e.rot);
 const [sidewalkX,,sidewalkZ]=atDepth(0,1.3,0);
 const ground=Math.min(Y(sidewalkX,sidewalkZ),base+.3);
 const lintel=base+fh*.82,roof=base+fh*.97,metal='#323739',glazing='#354751',silver='#a3a59c';
 const door=[atDepth(-2.65,.15,0),atDepth(2.65,.15,0)];
 WQ(wall,[door[0][0],door[0][2]],[door[1][0],door[1][2]],ground,roof,e.nx,e.nz,P_LS,0,WHc,0);
 part(0,.19,ground,3.68,lintel-ground-.10,.12,metal);
 part(0,.27,ground+.08,3.46,lintel-ground-.27,.07,glazing);
 for(const u of[-1.10,0,1.10])part(u,.326,ground+.07,.095,lintel-ground-.14,.07,metal);
 part(0,.33,ground+(lintel-ground)*.69,3.48,.085,.06,metal);
 for(const u of[-2.18,2.18])part(u,.246,ground+1.64,.15,.48,.14,'#c9bfa0');

 // Draw the shallow arch as a continuous strip, with small seams between panels.
 const edgeHeight=u=>lintel+.55*(1-(u/2.75)**2);
 for(let i=0;i<16;i++){
  const a=-2.75+i*5.5/16,c=a+5.5/16,ya=edgeHeight(a),yc=edgeHeight(c);
  G.quad(atDepth(a,.23,ya),atDepth(a,1.06,ya-.06),atDepth(c,1.06,yc-.06),atDepth(c,.23,yc),UP,C(metal));
  G.quad(atDepth(a,1.06,ya-.13),atDepth(a,1.06,ya-.04),atDepth(c,1.06,yc-.04),atDepth(c,1.06,yc-.13),[e.nx,0,e.nz],C(metal));
 }
 part(0,.16,base+fh,2.32,top-(base+fh),.12,silver);
 for(let floor=1;floor<S.floors;floor++){
  const y=base+floor*fh;
  part(0,.25,y+.25,1.36,fh-.48,.09,glazing);
  part(0,.31,y+.25,1.27,.095,.055,metal);
  part(0,.31,y+fh*.57,1.27,.07,.055,metal);
 }
 for(const [u,y,w,txt] of [[0,roof+.04,5.25,S.name],[-2.31,ground+1.28,.68,number]]){
  const [x,,z]=atDepth(u,.2,0);
  signs.push({txt,bg:'#cbbda5',fg:'#332f29',x,z,y,nx:e.nx,nz:e.nz,w,cx:b.cx,cz:b.cz});
 }
}
function quartersCourtPergola(b,p){
 const G=gOf(SM,b.cx,b.cz),y=Y(p.x,p.z),steel=C('#3b454a');
 const hw=p.width/2,hd=p.depth/2;
 box(G,p.x,y-.10,p.z,p.width+.9,.12,p.depth+.9,C('#768653'),0);
 for(const x of[-hw,hw]){
  for(const z of[-hd,hd])box(G,p.x+x,y,p.z+z,.23,2.85,.23,steel,0);
  box(G,p.x+x,y+2.68,p.z,.24,.20,p.depth+.28,steel,0);
 }
 for(let z=-hd;z<=hd+.05;z+=.40)box(G,p.x,y+2.78,p.z+z,p.width+.22,.16,.075,steel,0);
}

function west26Corner(b,grade,top,fh){
 const g=gOf(SM,b.cx,b.cz),walls=gOf(GM,b.cx,b.cz);
 const angle=.088,ux=Math.cos(angle),uz=Math.sin(angle),x=-465.4,z=-515.62;
 const nx=-uz,nz=ux;
 const roof=C('#534c47'),trim=C('#e9e2cf'),orange=C('#c78347');
 const at=(u,d,y)=>[x+ux*u-uz*d,y,z+uz*u+ux*d];
 const lower=top-.12,floor=lower+1.85;
 box(g,x,lower,z,4.55,1.78,4.55,orange,angle);
 box(g,x,floor-.14,z,5.35,.16,5.38,trim,angle);
 const eaves=[at(-2.71,-2.72,floor),at(2.71,-2.72,floor),at(2.71,2.72,floor),at(-2.71,2.72,floor)];
 const peak=at(0,0,floor+1.42);
 for(let i=0;i<eaves.length;i++){
  const a=eaves[i],c=eaves[(i+1)%eaves.length];
  g.tri(a,peak,c,UP,roof);
 }
 const face=(u,d)=>{const [px,,pz]=at(u,d,0);return [px,pz]};
 for(let i=0;i<5;i++){
  const color=i===0?P_LS:i===4?P_OR:P_TB,w=i===0?2.34:2.22;
  const h=grade+i*fh,t=grade+(i+1)*fh;
  WQ(walls,face(w,2.3),face(-w,2.3),i===0?h-.16:h,t,nx,nz,color,i===4?20:3,WHc,.045);
  WQ(walls,face(-w,2.3),face(-w,-2.3),i===0?h-.16:h,t,-ux,-uz,color,i===4?20:3,WHc,.045);
  if(i===0||i===3){
   const [bx,,bz]=at(0,2.35,0);
   box(g,bx,t-.10,bz,4.72,.14,.23,trim,angle);
  }
 }
 const [sx,,sz]=at(0,2.37,0);
 signs.push({txt:'26 WEST',fg:'#fff5e5',bg:'#333333',x:sx,z:sz,y:top-5.4,nx,nz,w:2.94,cx:b.cx,cz:b.cz});
}
function west26PoolCourt(b){
 const g=gOf(SM,b.cx,b.cz),y=Y(-405,-542)+.16;
 // The south court is open between the three residential wings.
 const edge=[[-414.9,-550.3],[-410.7,-554.4],[-399.3,-553.4],[-396.2,-549.8],[-395.9,-538.9],
  [-400.1,-534.2],[-411.7,-535.3],[-415.4,-539.5]];
 const pool=[[-412.7,-549.9],[-409.8,-552.1],[-400.6,-551.5],[-398.2,-548.6],[-397.7,-540.0],
  [-400.9,-536.3],[-410.7,-537.3],[-413.1,-540.5]];
 const upwards=ring=>areaOf(ring)>0?ring:ring.slice().reverse();
 fillR(g,[upwards(edge)],y,C('#d5c5ab'),false);
 fillR(g,[upwards(pool)],y+.018,C('#4b96a8'),false);
}
function orangeTreeFront(b){
 const e=edgesR(b.poly).filter(e=>e.nx<-.86&&e.L>=12&&e.mz<-410&&e.mz>-473)
  .sort((a,b)=>Math.abs(a.mz+433)-Math.abs(b.mz+433))[0];
 if(!e)return;
 const g=gOf(SM,b.cx,b.cz),wall=gOf(GM,b.cx,b.cz);
 const at=(u,d,y)=>[e.mx+u*e.ux+d*e.nx,y,e.mz+u*e.uz+d*e.nz];
 const part=(u,d,y,w,h,l,col)=>box(g,...at(u,d,y),w,h,l,C(col),e.rot);
 const [x,,z]=at(0,1.2,0),base=Y(x,z),siding='#7d8275',stone='#c8b99b',metal='#afb3ab';
 const face=(a,c,y0,y1,pal,tile)=>{
  const l=at(a,.12,0),r=at(c,.12,0);
  WQ(wall,[l[0],l[2]],[r[0],r[2]],y0,y1,e.nx,e.nz,pal,tile,WHc,0);
 };
 face(-1.7,5.2,base,base+4.35,P_W29_SAGE,0);
 face(-5.0,-1.7,base,base+4.35,P_LS,0);
 const passage=-3.35,half=1.22,dark=C('#353630'),roof=u=>base+2.0+.69*Math.sqrt(1-(u/half)**2);
 for(let i=0;i<14;i++){
  const a=-half+i*half/7,c=a+half/7;
  g.quad(at(passage+a,.16,base),at(passage+a,.16,roof(a)),at(passage+c,.16,roof(c)),at(passage+c,.16,base),[e.nx,0,e.nz],dark);
 }
 const run=-4.4,rise=2.75,start=4.25,steps=15;
 for(let i=0;i<steps;i++)part(start+(i+.5)*run/steps,.75,base+rise*(i+1)/steps,Math.abs(run)/steps+.013,.09,.95,'#a39b83');
 for(const d of[.28,1.21]){
  g.quad(at(start,d,base),at(start,d,base+.17),at(start+run,d,base+rise+.17),at(start+run,d,base+rise),[e.nx,0,e.nz],C('#a19577'));
 }
 for(const d of[.26,1.23]){
  for(let i=0;i<=8;i++)part(start+i*run/8,d,base+rise*i/8,.036,.91,.038,metal);
  g.quad(at(start,d-.028,base+.92),at(start,d+.028,base+.92),
   at(start+run,d+.028,base+rise+.92),at(start+run,d-.028,base+rise+.92),UP,C(metal));
 }
 part(-.35,.75,base+rise,.70,.13,1.04,stone);
 const [sx,,sz]=at(2.57,.15,0);
 signs.push({txt:'ORANGE TREE CONDOS',fg:'#df7445',bg:siding,x:sx,z:sz,y:base+3.73,nx:e.nx,nz:e.nz,w:4.8,cx:b.cx,cz:b.cz});
 signs.push({txt:'2529 RIO GRANDE ST',fg:'#eee9df',bg:siding,x:sx,z:sz,y:base+3.14,nx:e.nx,nz:e.nz,w:3.1,cx:b.cx,cz:b.cz});
}
function nineLeasingFront(b,e,base,fh){
 const wall=gOf(GM,b.cx,b.cz),parts=gOf(SM,b.cx,b.cz);
 const at=(u,d,h)=>[e.mx+e.ux*u+e.nx*d,h,e.mz+e.uz*u+e.nz*d];
 const part=(u,d,y,w,h,l,col)=>box(parts,...at(u,d,y),w,h,l,C(col),e.rot);
 const span=e.L-.44,half=span/2,lintel=base+fh*.81,cream='#c9ccc4';
 const face=(u,v,h0,h1,pal,t)=>{
  const [a,,c]=at(u,.18,0),[x,,z]=at(v,.18,0);
  WQ(wall,[a,c],[x,z],h0,h1,e.nx,e.nz,pal,t,WHc,0);
 };
 for(let i=0;i<3;i++)face(-half+i*span/3,-half+(i+1)*span/3,base+.04,lintel,P_GY,i===1?9:7);
 part(0,.262,lintel+.06,span,.62,.12,cream);
 for(let i=0;i<=9;i++)part(-half+i*span/9,.285,base+.04,.067,lintel-base-.04,.089,cream);
 for(const q of[.40,.69])part(0,.289,base+(lintel-base)*q,span,.075,.095,cream);
 const [x,,z]=at(0,.34,0);
 signs.push({txt:'THE NINE',fg:'#343a3c',bg:'#c1c5c2',x,z,y:lintel+.35,
  nx:e.nx,nz:e.nz,w:4.65,cx:b.cx,cz:b.cz});
}
function nineWestDeck(b,grade){
 const G=gOf(SM,b.cx,b.cz),x=-994.2,z=-552.85,angle=.072;
 const ring=[[-999.5,-562.8],[-989.3,-564.1],[-989.4,-542.4],[-993.1,-539.5],[-1000.5,-540.2]];
 const y=grade+.09;
 fillR(G,[ring],y,C('#cfc4b2'),false);
 courtyardFloors.push({y,ring,minX:-1000.5,maxX:-989.3,minZ:-564.1,maxZ:-539.5});
 const col=C('#8b887e');
 for(const e of edgesR(ring)){
  const bottom=Math.min(Y(...e.a),Y(...e.c));
  G.quad([e.a[0],bottom,e.a[1]],[e.a[0],y,e.a[1]],[e.c[0],y,e.c[1]],[e.c[0],bottom,e.c[1]],[e.nx,0,e.nz],col);
 }
 box(G,x,y+.01,z,6.12,.10,15.8,C('#dfd7c6'),angle);
 box(G,x,y+.117,z,5.42,.025,14.96,C('#3eaaa9'),angle);
 const wood=C('#82624a'),metal=C('#303b3b');
 for(const px of[-998.1,-991])box(G,px,y,-542.8,.22,2.43,.22,metal,.07);
 box(G,-994.55,y+2.42,-542.8,7.33,.12,.21,wood,.07);
 for(let dz=-1.10;dz<=1.10;dz+=.24)box(G,-994.55,y+2.51,-542.8+dz,7.15,.095,.075,wood,.07);
}
function croixEntry(b,e,name,y,fh){
 const G=gOf(SM,b.cx,b.cz),gold=C('#ac7b41'),brick=C('#905f4d');
 const u=0.5,wx=e.mx+e.ux*u,wz=e.mz+e.uz*u;
 const part=(offset,d,y,w,ht,depth,c)=>box(G,wx+e.ux*offset+e.nx*d,y,wz+e.uz*offset+e.nz*d,w,ht,depth,c,e.rot);
 const y0=Y(wx+e.nx,wz+e.nz);
 for(const side of [-1,1]){
  part(side*1.64,.38,y0,.50,fh*2.72,.48,brick);
  part(side*3.13,.25,y0,2.67,1.84,.37,C('#ab8c6e'));
 }
 for(let d=-1.22;d<=1.26;d+=.20)part(d,.43,y0+.08,.046,2.26+.36*(1-(d/1.3)**2),.075,gold);
 part(0,.43,y0+.16,2.58,.08,.09,gold);
 for(const floor of [1,2]){
  const y1=y+floor*fh;
  part(0,.37,y1,3.25,.19,1.0,gold);
  part(0,.84,y1+.92,3.25,.093,.10,gold);
  for(const offset of [-1.19,0,1.19])part(offset,.84,y1+.16,.09,.81,.10,gold);
 }
 signs.push({txt:name,fg:'#f0d9ac',bg:'#614638',x:wx+e.nx*.52,z:wz+e.nz*.52,y:y0+2.88,nx:e.nx,nz:e.nz,w:3.86,cx:b.cx,cz:b.cz});
}
function build(S){
 const b=S.match?blds.find(b=>b.name===S.match):pickB(S.at[0],S.at[1]);if(!b||used.has(b))return;
 if(trisOf()>150000)return;
 if(b.name==='Rev. Jacob Fontaine Gold Dollar Building'){
  const result=buildGoldDollar(b);
  if(result){used.add(b);skipPts.push(S.at)}
  return result;
 }
 const rings=[b.poly,...b.holes],yR=S.gradeAt?Y(...S.gradeAt):med(b.poly.map(p=>Y(...p)));
 let H=b.h&&isFinite(b.h)?b.h:((b.top||b.roof)-yR);
 if(!(b.h&&isFinite(b.h))&&S.minFl)H=Math.max(H,S.minFl*FHn);
 if(H<(S.up.kind==='historicVeranda'?4:5))return;used.add(b);skipPts.push(S.at);
 const ridgeRise=S.wallTop?H-S.wallTop:S.roofRuns?(S.roofRise??2.5):0;
 const n=S.floors||Math.max(2,Math.round(H/FHn)),fh=(H-ridgeRise)/n,top=yR+H-ridgeRise,G=gOf(GM,b.cx,b.cz);
 const pod=S.pod||{n:0,pal:P_GY,kind:'stone'},podN=Math.min(pod.n===99?n:pod.n,n-1),up=S.up;
 const seed=((b.cx*7+b.cz*13)|0)&1023;
 let setN=0,towerRing=null;
 if(S.upper){towerRing=S.upper;if(areaOf(towerRing)<0)towerRing=towerRing.slice().reverse();setN=2}
 if(S.set&&SKIPPED&&!b.holes.length&&podN>0){const o=inset(b.poly,S.set);if(o){towerRing=o;setN=podN}}
 /* front edge: street-facing, long, clear outside */
 let front=null,fs=-1e9;const E0=edgesR(b.poly);
 for(const e of E0){e.sd=strD(e);e.st=e.sd<10&&free(e.mx+e.nx*3.5,e.mz+e.nz*3.5)&&!onRoadAt(e.mx+e.nx*2,e.mz+e.nz*2,.3);const s=(e.st?30:0)-e.sd*.8+Math.min(e.L,30)*.6;if(e.L>=8&&e.st&&s>fs){fs=s;front=e}}
 if(!front)for(const e of E0)if(e.L>=8&&free(e.mx+e.nx*3.5,e.mz+e.nz*3.5)&&e.L>(front?front.L:0))front=e;
 if(up.kind==='axis'||up.kind==='longview'){
  const south=E0.filter(e=>e.nz>.86).sort((a,b)=>b.L-a.L);
  front=south[0]||front;
 }
 if(['shadowHill','starWest','mesquite'].includes(up.kind)){
  const street=E0.filter(e=>e.nx>.8&&e.mx>b.cx).sort((a,b)=>b.L-a.L);
  front=street[0]||front;
 }
 if(up.kind==='nine')front=E0.find(e=>e.nz>.9&&e.mx>-934&&e.L>10)||front;
 if(up.kind==='winchester')front=E0.find(e=>e.nx>.9&&e.mx>-1112&&e.L>12)||front;
 if(up.kind==='pease24')front=E0.find(e=>e.nz>.86&&e.mz>-284&&e.L>18)||front;
 if(up.kind==='waterford')front=E0.find(e=>e.nx<-.8&&e.L>15)||front;
 if(up.kind==='camino')front=E0.filter(e=>e.nx>.9&&e.mx>b.cx).sort((a,b)=>b.L-a.L)[0]||front;
 if(up.kind==='croix')front=E0.find(e=>e.nz>.93&&e.L>24&&e.mz>-249)||front;
 if(up.kind==='zetaBetaTau')front=E0.find(e=>e.nz>.9&&e.L>30)||front;
 if(up.kind==='regents24')front=E0.find(e=>e.nx<-.96&&e.L>22)||front;
 if(up.kind==='sg')front=E0.filter(e=>e.nx>.96).sort((a,b)=>b.L-a.L)[0]||front;
 if(S.housePorch||S.frontage){
  const {face:[x,z],direction:[nx,nz]=[0,-1]}=S.housePorch||S.frontage;
  front=E0.find(e=>e.nx*nx+e.nz*nz>.85&&Math.hypot(e.mx-x,e.mz-z)<.27)||front;
 }
 if(up.kind==='gatlin')front=E0.find(e=>e.nx<-.9&&e.mx<-494&&e.L>7)||front;
 if(up.kind==='hofer')front=E0.find(e=>e.nx<-.9&&e.mx<-493&&e.L>10)||front;
 if(up.kind==='thiele')front=E0.find(e=>e.nz<-.85&&e.mx<-780&&e.L>4)||front;
 if(up.kind==='cascade')front=E0.find(e=>e.nz>.8&&e.mx>-1120&&e.L>15)||front;
 if(up.kind==='westwood')front=E0.find(e=>e.nz>.8&&e.L>19)||front;
 if(up.kind==='rosewood')front=E0.find(e=>e.nz<-.85&&e.mz<-108&&e.L>4)||front;
 if(S.blueEntry)front=E0.find(e=>e.nx>.7&&e.L>7)||front;
 if(S.quartersEntry){
  const {street,at}=S.quartersEntry;
  const eligible=E0.filter(e=>street*e.nx>.87&&e.L>=10);
  eligible.sort((a,b)=>Math.hypot(a.mx-at[0],a.mz-at[1])-Math.hypot(b.mx-at[0],b.mz-at[1]));
  front=eligible[0]||front;
 }
 if(S.porchLattice)front=E0.find(e=>e.nz<-.7&&e.L>8)||front;
 if(S.w22front)front=E0.filter(e=>e.nz*S.w22front.street>.85&&e.L>5)
  .sort((a,b)=>b.L-a.L)[0]||front;
 if(up.kind==='whiteSpringfield')front=E0.find(e=>e.nx>.96&&e.L>14)||front;
 const wallPass=(ring,f0,f1,tw)=>{const E=edgesR(ring);
  for(let ei=0;ei<E.length;ei++){const e=E[ei];if(!tw){const m=E0.find(q=>q.a===e.a);if(m){e.st=m.st}else e.st=false}else e.st=false;
   const isF=!tw&&front&&(e.a===front.a||up.kind==='axis'&&e.nz>.86&&e.mz>-409);
   if(isF&&up.kind==='whiteSpringfield'){
    buildWhiteSpringfield(b,e,yR,top,G);
    continue;
   }
   const nb=isF&&up.kind==='cascade'?5:Math.max(1,Math.round(e.L/4)),ent=isF?nb>>1:-9;
   const gm=Math.min(Y(e.a[0]+e.nx*.6,e.a[1]+e.nz*.6),Y(e.c[0]+e.nx*.6,e.c[1]+e.nz*.6),Y(e.mx+e.nx*.6,e.mz+e.nz*.6));
   for(let bi=0;bi<nb;bi++){const t0=bi/nb,t1=(bi+1)/nb,A=[e.a[0]+(e.c[0]-e.a[0])*t0,e.a[1]+(e.c[1]-e.a[1])*t0],Cc=[e.a[0]+(e.c[0]-e.a[0])*t1,e.a[1]+(e.c[1]-e.a[1])*t1];
    for(let fi=f0;fi<f1;fi++){let pal,tp;const y0=yR+fi*fh,y1=y0+fh,hv=hh(bi+seed,fi,ei);
     if(fi<podN){
      if(pod.kind==='garage'){pal=pod.pal;tp=8}
      else if(up.kind==='sg'&&fi===0&&e.nx>.96&&nb>2){pal=pod.pal;tp=bi===ent?9:bi%3===0?13:7}
      else if(pod.ends&&isF&&nb>4&&(bi<nb*.25||bi>=nb*.75)){pal=pod.pal;tp=fi===0?1:13}
      else if(fi===0&&pod.kind==='retail'){if(e.st&&nb>1&&!tw){pal=pod.pal;tp=bi===ent?9:7}else{pal=pod.pal;tp=13}}
      else if(pod.fin&&bi%3===1){pal=pod.fin[((bi/3)|0)%pod.fin.length];tp=10}
      else if(pod.gar&&fi===0&&e.st&&bi%pod.gar===pod.gar-1){pal=pod.pal;tp=8}
      else if(pod.up2&&fi>=1){pal=pod.up2[0];tp=pod.up2[1]}
      else{pal=pod.pal;tp=(fi===0)?13:1}
     }else{
      const r=tileFor(up,bi,nb,fi,n,podN,ei,hv,seed,isF,e);pal=r[0];tp=r[1];
      if(up.kind==='axis'&&fi===0&&b.holes.includes(ring)){pal=P_CASCADE;tp=bi%4===0?9:1}
      if(up.kind==='waterford'&&b.holes.includes(ring)){pal=P_CR;tp=bi%3===1?6:2}
      if(up.kind==='starWest'&&b.holes.includes(ring)){pal=bi%5===1?P_LONGVIEW_STONE:P_STAR;tp=bi%3===1?9:2}
      if(up.kind==='pease24'&&b.holes.includes(ring)){pal=P_PEASE;tp=bi%3===0?9:2}
     }
     if(up.kind==='thiele'&&e.nz<-.85&&e.mz<-8)tp=0;
     const facade=S.frontage;
     if(S.w22front&&e.nz*S.w22front.street>.85)tp=0;
     if(e.nz<-.85&&(
       (S.housePorch?.wingGable&&e.mz<-1254.5)||
       (facade&&facade.kind!=='relocated'&&e.mz<facade.face[1]+2.0)))tp=0;
     /* ground floor extends down to the local ground */
     const openParking=fi===0&&((up.kind==='josephsCorner'&&e.nx>.9&&e.L>10&&bi>0&&bi<nb-1)||
       (up.kind==='winchester'&&e.nx>.86&&e.L>12&&bi<nb-1)||
       (up.kind==='nobHill'&&e.nx<-.9&&e.L>9&&bi%3!==0));
     if(openParking){
      const detail=gOf(SM,b.cx,b.cz),span=e.L/nb;
      box(detail,A[0]+e.ux*.18,y0-.03,A[1]+e.uz*.18,.36,fh+.03,.4,C('#aaa193'),e.rot);
      WQ(G,A,Cc,y0,y1,e.nx,e.nz,P_CH,0,C('#938d81'),-3.8);
      const x=(A[0]+Cc[0])/2-e.nx*1.8,z=(A[1]+Cc[1])/2-e.nz*1.8;
      box(detail,x,y1-.17,z,span,.16,3.62,C('#d5c8b7'),e.rot);
     }else WQ(G,A,Cc,y0,y1,e.nx,e.nz,pal,tp,WHc,S.frontage?0:tw?.05:.1)}
    if(f0===0){const yb=Math.min(Y(A[0]+e.nx*.4,A[1]+e.nz*.4),gm)-.2;if(yb<yR-.03)WQ(G,A,Cc,yb,yR+.01,e.nx,e.nz,P_GY,13,WHc,.09)}}
  }
  return E};
 /* podium or whole building */
 if(up.kind==='venue'){
  wallPass(b.poly,0,1,false);
  for(const wing of VENUE_WINGS)wallPass(wing,1,n,true);
  venueDeck(b,yR,fh,G);
 }else if(S.groundWalls){
  wallPass(S.groundWalls,0,1,false);
  wallPass(b.poly,1,n,false);
 }else{
  const outer=S.walls&&areaOf(S.walls)<0?S.walls.slice().reverse():S.walls||b.poly;
  wallPass(outer,0,towerRing?setN:n,false);
 }
 if(up.kind==='camino')caminoCourts(b,yR,fh,G);
 else for(const h of b.holes)wallPass(h,0,towerRing?setN:n,false);
 const courtyard=S.courtyard;
 if(courtyard){
  const deckY=yR+2*fh;
  wallPass(courtyard,2,n,false);
  fillR(G,[courtyard],deckY,C('#bdb9ae'),false);
  box(G,-356.5,deckY+.02,-744,14,.07,6.0,C('#509bac'),0.045);
 }
 if(towerRing){wallPass(towerRing,setN,n,true);
  /* podium roof terrace */
  fillR(G,[b.poly],yR+setN*fh+.04,C('#9a978f'),false);
  for(const e of edgesR(b.poly))WQ(G,e.a,e.c,yR+setN*fh,yR+setN*fh+(S.parapet??.9),e.nx,e.nz,P_N,0,C('#c9c6bd'),.12);
  for(const e of edgesR(towerRing)){/* tower foot trim */const nb=1;WQ(G,e.a,e.c,yR+setN*fh,yR+setN*fh+.12,e.nx,e.nz,P_N,0,C('#8a8780'),.12)}}
 /* parapet and roof */
 const crown=C(S.crown||'#b8b4aa'),rr_=up.kind==='venue'?VENUE_WINGS:towerRing?[towerRing]:courtyard?[...rings,courtyard]:rings;
 if(!S.roofRuns&&!S.roofSkirt)for(const rg of rr_)for(const e of edgesR(rg))WQ(G,e.a,e.c,top-.05,top+(S.parapet??.95),e.nx,e.nz,P_N,0,crown,.12);
 const roof=S.roofTone?C(S.roofTone):S.smallResidence&&b.roofColor?C(b.roofColor):roofCol.clone().lerp(C('#a49f94'),hh(seed,1,2)*.6);
 if(!S.roofSkirt)fillR(G,S.housePorch&&(S.housePorch.eaveHeight||S.housePorch.direction)?[S.walls]:rr_,top+.03,roof,false);
 if(S.cap){
  const {x,z,width,depth,rise,angle,wall,roof}=S.cap,roofDetails=gOf(SM,b.cx,b.cz);
  box(roofDetails,x,top,z,width,rise,depth,C(wall),angle);
  box(roofDetails,x,top+rise,z,width+.85,.34,depth+.85,C(roof),angle);
 }
 if(up.kind==='sparq'){
  const roofDetails=gOf(SM,b.cx,b.cz),glass=C('#3f515d'),frame=C('#aeb6b7');
  for(const [x,z,w,d] of [[-486.8,-753.3,3.6,2.4],[-488.1,-737.2,3.8,4.8],[-489.4,-721.3,3.5,2.3]]){
   box(roofDetails,x,top+.055,z,w+.19,.38,d+.19,frame,.071);
   box(roofDetails,x,top+.44,z,w,.06,d,glass,.071);
   for(const corner of [-1,0,1])
    box(roofDetails,x-corner*d*.031,top+.505,z+corner*d*.43,w,.034,.065,frame,.071);
   box(roofDetails,x,top+.505,z,.065,.034,d,frame,.071);
  }
 }
 if(up.kind==='block28'){
  const deck=gOf(SM,b.cx,b.cz),x=-478.3,z=-785,angle=.083;
  const wood=C('#919079'),blue=C('#47679c');
  box(deck,x,top+.046,z,9.2,.16,7.8,C('#b7b3a7'),angle);
  for(const dx of[-3.7,3.7])for(const dz of[-3.05,3.05])box(deck,x+dx,top+.19,z+dz,.22,2.48,.22,wood,angle);
  for(let dx=-3.8;dx<=3.81;dx+=.76)box(deck,x+dx,top+2.66,z,.16,.16,6.45,wood,angle);
  box(deck,x,top+2.82,z,5.86,.045,5.15,blue,angle);
 }
 if(up.kind==='camino'&&front){
  const e=front,detail=gOf(SM,b.cx,b.cz),white=C('#e9e2d5'),trim=C('#433d37');
  const part=(u,y,d,width,height,depth,color)=>box(detail,e.mx+e.ux*u+e.nx*d,y,e.mz+e.uz*u+e.nz*d,width,height,depth,color,e.rot);
  const grade=Math.max(yR,Y(e.mx+e.nx,e.mz+e.nz));
  part(0,grade+3.1,1.28,4.8,.3,2.55,white);
  for(const u of[-2.17,2.17])part(u,grade,2.32,.18,3.1,.18,trim);
  part(0,grade+3.42,.14,2.4,top-grade-3.4,.21,white);
  for(let u=-e.L/2+1.5;u<e.L/2-1;u+=4.9){
   if(Math.abs(u)<2.9)continue;
   part(u,yR+.17,.12,.32,top-yR-.2,.07,C('#aa6e42'));
   part(u+.39,yR+.17,.12,.13,top-yR-.2,.065,C('#75504b'));
  }
  signs.push({txt:S.name,bg:'#e9e2d5',fg:'#233d4e',x:e.mx+e.nx*2.59,z:e.mz+e.nz*2.59,y:grade+3.57,nx:e.nx,nz:e.nz,w:4.55,cx:b.cx,cz:b.cz});
 }
 if(S.roofSkirt){
  const outer=inset(b.poly,-.26)||b.poly;
  const inner=inset(b.poly,2.05);
  const roofs=gOf(SM,b.cx,b.cz),peak=top+ridgeRise-.25;
  if(inner){
   const pt=(a,b,t,y)=>[lerp(a[0],b[0],t),y,lerp(a[1],b[1],t)];
   fillR(roofs,[inner],peak,C('#d9d5ca'),false);
   for(let i=0;i<outer.length;i++){
    const j=(i+1)%outer.length,a=outer[i],b=outer[j],c=inner[j],d=inner[i];
    const normal=new T.Vector3(b[0]-a[0],0,b[1]-a[1]).cross(new T.Vector3(d[0]-a[0],peak-top,d[1]-a[1])).normalize();
    const bands=Math.max(1,Math.round(Math.hypot(b[0]-a[0],b[1]-a[1])/.83));
    const flip=normal.y<0,n=normal.multiplyScalar(flip?-1:1).toArray();
    for(let k=0;k<bands;k++){
     const p=k/bands,q=(k+1)/bands;
     const quad=[pt(a,b,p,top),pt(a,b,q,top),pt(d,c,q,peak),pt(d,c,p,peak)];
     if(flip)quad.reverse();
     roofs.quad(...quad,n,C(S.roofSkirt[k%2]));
    }
   }
  }else fillR(roofs,[outer],top,roof,false);
 }
 if(S.roofRuns){
  const roofs=gOf(SM,b.cx,b.cz),shingle=S.hip?roof:C(S.shingles||'#66615f'),gable=C(S.eaves||'#a99880');
  for(const [a,b,c,d] of S.roofRuns){
   const ap=[a[0],top,a[1]],bp=[b[0],top,b[1]],cp=[c[0],top,c[1]],dp=[d[0],top,d[1]];
   const p=[(a[0]+d[0])/2,top+ridgeRise,(a[1]+d[1])/2],q=[(b[0]+c[0])/2,top+ridgeRise,(b[1]+c[1])/2];
   if(S.hip)for(const j of[0,2]){const start=p[j],end=q[j];p[j]=lerp(start,end,S.hip);q[j]=lerp(end,start,S.hip)}
   if(S.eaves){
    for(const [e,f] of [[a,b],[b,c],[c,d],[d,a]]){
     const x=(e[0]+f[0])/2,z=(e[1]+f[1])/2;
     const length=Math.hypot(f[0]-e[0],f[1]-e[1]),angle=Math.atan2(f[1]-e[1],f[0]-e[0]);
     box(roofs,x,top-.27,z,length,.29,.22,gable,angle);
     if(up.kind==='thieleDuplex')for(let u=.41;u<length;u+=.63){
      box(roofs,lerp(e[0],f[0],u/length),top-.41,lerp(e[1],f[1],u/length),.07,.13,.34,gable,angle);
     }
    }
   }
   for(const [e,f,g,h] of [[ap,bp,q,p],[dp,p,q,cp]]){
    const u=new T.Vector3().fromArray(f).sub(new T.Vector3().fromArray(e));
    const v=new T.Vector3().fromArray(h).sub(new T.Vector3().fromArray(e));
    const normal=u.cross(v).normalize();
    if(normal.y>0)roofs.quad(e,f,g,h,normal.toArray(),shingle);
    else roofs.quad(h,g,f,e,normal.clone().negate().toArray(),shingle);
   if(up.kind==='whiteSpringfield'){
    // Thin bands follow the roof plane and repeat at clay tile course spacing.
    const band=C('#7e382d'),length=Math.hypot(h[0]-e[0],h[1]-e[1],h[2]-e[2]);
    const at=(a,b,t)=>[lerp(a[0],b[0],t),lerp(a[1],b[1],t)+.018,lerp(a[2],b[2],t)];
    for(let t=.34/length;t<.98;t+=.34/length){
     const u=Math.min(t+.042/length,1),a=at(e,h,t),b=at(f,g,t),c=at(f,g,u),d=at(e,h,u);
     if(normal.y<0)roofs.quad(d,c,b,a,normal.clone().negate().toArray(),band);
     else roofs.quad(a,b,c,d,normal.toArray(),band);
    }
   }
    if(S.metalSeams){
     const [a,b,c,d]=e===ap?[ap,bp,p,q]:[dp,cp,p,q];
     const length=Math.hypot(b[0]-a[0],b[2]-a[2]),metal=C('#555854');
     const interpolate=(a,b,t)=>[lerp(a[0],b[0],t),lerp(a[1],b[1],t)+.016,lerp(a[2],b[2],t)];
     const clockwise=(c[2]-a[2])*(b[0]-a[0])-(c[0]-a[0])*(b[2]-a[2])>0;
     for(let u=.31;u<length;u+=.62){
      const t=u/length,thick=.044/length;
      const a0=interpolate(a,b,t),a1=interpolate(a,b,t+thick),c0=interpolate(c,d,t),c1=interpolate(c,d,t+thick);
      if(clockwise)roofs.quad(a0,c0,c1,a1,normal.toArray(),metal);
      else roofs.quad(a1,c1,c0,a0,normal.toArray(),metal);
     }
    }
   }
   for(const [e,f,g] of [[ap,p,dp],[cp,q,bp]]){
    const u=new T.Vector3().fromArray(f).sub(new T.Vector3().fromArray(e));
    const v=new T.Vector3().fromArray(g).sub(new T.Vector3().fromArray(e));
    const normal=u.cross(v).normalize();
    if(S.hip&&normal.y<0)roofs.tri(g,f,e,normal.negate().toArray(),shingle);
    else roofs.tri(e,f,g,normal.toArray(),S.hip?shingle:S.gableColor?C(S.gableColor):gable);
   }
  }
 }
 if(S.roofLounge){
  const {x,z,width,depth}=S.roofLounge;
  const lounge=[[x-width/2,z-depth/2],[x+width/2,z-depth/2],[x+width/2,z+depth/2],[x-width/2,z+depth/2]];
  for(const e of edgesR(lounge))WQ(G,e.a,e.c,top,top+3.2,e.nx,e.nz,P_CH,7,WHc,.02);
  box(G,x,top+3.2,z,width+.35,.24,depth+.35,C('#dad3c8'));
 }
 if(S.housePorch&&front)buildHousePorch(S,b,front,yR,top);
 if(S.w22front&&front)buildWest22Front(b,front,yR,top,S.w22front);
 if(up.kind==='nine'){if(front)nineLeasingFront(b,front,yR,fh);nineWestDeck(b,yR);}
 if(up.kind==='oakTree')oakTreeStair(b,E0,yR,fh);
 if(up.kind==='zetaBetaTau'&&front)zetaBetaTauEntrance(b,front,yR,top);
 if(S.frontage&&front)buildW29Frontage(S,b,front,yR,top,G);
 if(up.kind==='regents24'){
  // The entrance corner faces both San Gabriel and 24th. Orange Market
  // retains its modeled shopfront at pavement level under the balconies.
  const detail=gOf(SM,b.cx,b.cz);
  const corner=[-799.8,-239.3],angle=.083;
  const trim=C('#635448'),slab=C('#a3937c'),brick=C('#a54d36');
  const cornerEdges=E0.filter(e=>e.L>20&&[e.a,e.c].some(p=>Math.hypot(p[0]-corner[0],p[1]-corner[1])<.15));
  for(const e of cornerEdges){
   const startsAtCorner=Math.hypot(e.a[0]-corner[0],e.a[1]-corner[1])<.15;
   const mid=6.5*(startsAtCorner?1:-1);
   const x=corner[0]+e.ux*mid,z=corner[1]+e.uz*mid;
   for(let i=1;i<n;i++){
    const y=yR+i*fh;
    box(detail,x+e.nx,y,z+e.nz,13,.22,2.34,slab,e.rot);
    box(detail,x+e.nx*2.1,y+.23,z+e.nz*2.1,13,.9,.09,trim,e.rot);
   }
  }
  box(detail,-795,top-fh*2,-254,3.1,fh*2+3.75,3.35,brick,angle);
  const pavilion=[[-794,-249.2],[-783.7,-248.4],[-784.3,-241.2],[-794.6,-242.1]];
  for(const e of edgesR(pavilion))WQ(G,e.a,e.c,top,top+2.55,e.nx,e.nz,P_CH,7,WHc,.02);
  const p=[-789,-245.3],span=7.9,depth=11.2,c=Math.cos(angle),s=Math.sin(angle);
  for(let i=0;i<12;i++){
   const d=(i+.5)/12-.5,shift=d*span;
   box(detail,p[0]-s*shift,top+2.55+1.05*(1-4*d*d),p[1]+c*shift,depth,.13,span/12+.025,trim,angle);
  }
 }
 /* roof gear: lift/stair box, mech units, optional deck pool */
 const ring=rr_[0],ar=Math.abs(areaOf(ring));let bx0=1e9,bx1=-1e9,bz0=1e9,bz1=-1e9;for(const p of ring){bx0=Math.min(bx0,p[0]);bx1=Math.max(bx1,p[0]);bz0=Math.min(bz0,p[1]);bz1=Math.max(bz1,p[1])}
 let lg=0,th=0;for(const e of edgesR(ring))if(e.L>lg){lg=e.L;th=e.rot}
 const inR=(x,z,r)=>insideP(ring,x,z)&&insideP(ring,x+r,z)&&insideP(ring,x-r,z)&&insideP(ring,x,z+r)&&insideP(ring,x,z-r)&&rr_.slice(1).every(h=>!insideP(h,x,z));
 const spots=[];if(!S.smallResidence)for(let k=0;k<400&&spots.length<5;k++){const x=bx0+(bx1-bx0)*hh(k,seed,3),z=bz0+(bz1-bz0)*hh(k,seed,4);if(inR(x,z,5)&&spots.every(s=>Math.hypot(s[0]-x,s[1]-z)>9))spots.push([x,z])}
 let si=0;
 if(S.pool&&spots.length){const sp=spots.find(s=>[[6.5,4.4],[-6.5,4.4],[6.5,-4.4],[-6.5,-4.4]].every(([a,d])=>{const c=Math.cos(th),s2=Math.sin(th);return insideP(ring,s[0]+c*a-s2*d,s[1]+s2*a+c*d)}));
  if(sp){si=spots.indexOf(sp);box(G,sp[0],top+.03,sp[1],13,.08,8.4,C('#cfc3aa'),th);box(G,sp[0],top+.11,sp[1],7.6,.06,3.6,C('#5bb4d4'),th);for(const d of[-3.1,3.1])for(const a of[-3.6,-1.2,1.2,3.6]){const c=Math.cos(th),s2=Math.sin(th);box(G,sp[0]+c*a-s2*d,top+.11,sp[1]+s2*a+c*d,1.8,.24,.6,C('#f4f2ec'),th)}}}
 if(!S.roofLounge)spots.forEach((s,i)=>{if(i===si&&S.pool)return;if(ar>350&&i<3)box(G,s[0],top+.03,s[1],i===0?4.2:3.2,i===0?3.2:2,i===0?3.2:2.2,C(i===0?'#a9aaa6':'#8d9296'),th)});
 if(S.blueEntry&&front){
   const e=front;
   const frame=C('#d9d8cd'),blue=C('#485e80'),boards=gOf(SM,b.cx,b.cz);
   const length=6.1,depth=1.17,floor=yR+.06,lintel=yR+fh-.14;
   box(boards,e.mx+e.nx*.38,lintel,e.mz+e.nz*.38,length,.36,depth,blue,e.rot);
   for(const u of[-2.85,-.24,2.85]){
    const x=e.mx+e.ux*u+e.nx*.95,z=e.mz+e.uz*u+e.nz*.95;
    box(boards,x,floor,z,.36,lintel-floor,.38,blue,e.rot);
   }
   for(const u of[-1.68,.5]){
    const x=e.mx+e.ux*u+e.nx*.21,z=e.mz+e.uz*u+e.nz*.21;
    box(boards,x,floor,z,.87,2.15,.11,frame,e.rot);
    box(boards,x+e.nx*.067,floor+1.22,z+e.nz*.067,.53,.66,.025,C('#53657a'),e.rot);
   }
   for(const u of[-.69,1.62]){
    const x=e.mx+e.ux*u+e.nx*.18,z=e.mz+e.uz*u+e.nz*.18;
    box(boards,x,floor+.62,z,.82,1.48,.1,frame,e.rot);
    box(boards,x+e.nx*.055,floor+.71,z+e.nz*.055,.65,1.3,.025,C('#52667f'),e.rot);
   }
 }
 if(S.porchLattice&&front){
  const e=front,boards=gOf(SM,b.cx,b.cz),white=C('#ece8dd'),width=e.L/3,center=e.L/2-width/2;
  const part=(u,d,y,w,h,depth)=>box(boards,e.mx+e.ux*(center+u)+e.nx*d,y,e.mz+e.uz*(center+u)+e.nz*d,w,h,depth,white,e.rot);
  part(0,.56,yR+.13,width,.15,1.04);
  for(const u of[-width/2+.13,width/2-.13])part(u,1.02,yR+.28,.15,fh-.28,.17);
  for(const t of[.37,1.15])part(0,1.04,yR+t,width,.08,.09);
  for(let u=-width/2+.34;u<width/2-.2;u+=.24)part(u,1.04,yR+.43,.046,.72,.06);
 }
 if(up.kind==='gatlin'||up.kind==='hofer'||up.kind==='thiele'){
  const trim=gOf(SM,b.cx,b.cz),brick=C('#855148'),cream=C('#e8e2d4'),dark=C('#383331');
  const shingles=C(b.roofColor||'#585655'),maroon=C('#823c43');
  const plane=(a,c,d,color)=>{
   const cross=new T.Vector3().fromArray(c).sub(new T.Vector3().fromArray(a))
    .cross(new T.Vector3().fromArray(d).sub(new T.Vector3().fromArray(a))).normalize();
   if(cross.y<0)trim.tri(d,c,a,cross.negate().toArray(),color);else trim.tri(a,c,d,cross.toArray(),color);
  };
  const face=(x,z,ux,uz,nx,nz)=>{
   const at=(u,h,d)=>[x+ux*u+nx*d,h,z+uz*u+nz*d],angle=Math.atan2(uz,ux);
   return {at,box:(u,h,d,w,height,depth,c)=>box(trim,...at(u,h,d),w,height,depth,c,angle),
    wall:(a,c,y,h,d,p,t)=>{const A=at(a,y,d),B=at(c,y,d);WQ(G,[A[0],A[2]],[B[0],B[2]],y,h,nx,nz,p,t,WHc,.015)}};
  };
  const gable=(f,u,d,back,y,half,rise,wood,edgeColor)=>{
   const {at}=f,a=at(u-half,y,d),c=at(u+half,y,d),p=at(u,y+rise,d);
   const h=at(u-half,y,back),j=at(u+half,y,back),q=at(u,y+rise,back);
   for(const [v0,v1,v2,v3] of [[a,p,q,h],[c,j,q,p]]){
    plane(v0,v1,v2,shingles);plane(v0,v2,v3,shingles);
   }
   const inner=at(u,y+rise-.18,d),l=at(u-half+.16,y,d),r=at(u+half-.16,y,d);
   // Face the street on the exposed gable and add the painted bargeboard edges.
   const normal=new T.Vector3().fromArray(p).sub(new T.Vector3().fromArray(a)).cross(new T.Vector3().fromArray(c).sub(new T.Vector3().fromArray(a))).normalize().toArray();
   trim.tri(a,p,inner,normal,edgeColor);trim.tri(a,inner,l,normal,edgeColor);
   trim.tri(p,c,r,normal,edgeColor);trim.tri(p,r,inner,normal,edgeColor);
   trim.tri(l,inner,r,normal,wood);
  };
  const tread=(f,u,d,w,h)=>{
   const [x,,z]=f.at(u,h,d),ground=Y(x,z);
   const n=Math.max(1,Math.ceil((h-ground)/.18));
   for(let i=0;i<n;i++)f.box(u,ground,d-.24*i,w,Math.max(.05,(h-ground)*(n-i)/n),.28,dark);
  };
  const doors=(f,y,d,w,col)=>{
   for(const u of[-w*.25,w*.25]){
    f.box(u,y,d,w*.485,2.28,.095,col);
    f.box(u,y+1.0,d+.057,w*.34,1.05,.021,C('#4d5d63'));
    f.box(u,y+1.07,d+.072,.049,.04,.025,cream);
   }
   f.box(0,y+2.29,d+.045,w,.25,.075,C('#657075'));
   for(const u of[-w*.33,0,w*.33])f.box(u,y+2.295,d+.09,.028,.23,.03,col);
  };
  if(up.kind==='gatlin'){
   const f=face(-496.3,-137.75,-.076,1,-.997,-.076),entry=yR+.53;
   doors(f,entry,-3.68,1.82,dark);
   f.box(0,yR-.09,-1.65,5.85,.56,3.4,brick);
   tread(f,.1,.57,2.15,entry);
   for(const u of[-2.55,2.65]){
    f.box(u,yR,.04,.64,1.18,.62,brick);
    f.box(u,yR+1.16,.04,.72,.11,.69,cream);
    f.box(u,yR+1.27,.04,.26,top-yR-1.21,.27,C('#786550'));
   }
   gable(f,.05,.64,-6.7,top+.04,3.22,1.93,C('#857766'),dark);
   gable(f,7.1,-2.9,-6.65,top+.77,1.47,.94,C('#766755'),dark);
   for(const [u,d,y,w] of [[.05,.67,top+.32,1.12],[7.1,-2.865,top+.92,.82]]){
    f.box(u,y,d,w,.41,.045,brick);
    for(let i=0;i<4;i++)f.box(u,y+.067+i*.081,d+.028,w-.13,.035,.025,dark);
   }
   f.box(8.7,top+.19,-5.45,.71,2.94,.65,brick);
  }
  if(up.kind==='hofer'&&front){
   const e=front,f=face(e.mx,e.mz,e.ux,e.uz,e.nx,e.nz),entry=yR+.49;
   doors(f,entry,.16,1.82,dark);
   f.wall(-1.12,1.12,yR+fh+.12,yR+fh+2.38,.12,P_HOFER,6);
   f.box(0,entry-.23,.86,4.06,.23,1.64,brick);
   f.box(0,yR+fh,.86,4.52,.23,1.74,dark);
   for(const u of[-1.77,1.77]){
    f.box(u,entry,1.51,.58,fh-.49,.6,brick);
    f.box(u,yR+fh+.21,1.51,.5,.71,.5,brick);
    f.box(u,yR+fh+.9,1.51,.58,.085,.58,C('#bca68a'));
   }
   for(let u=-1.51;u<1.6;u+=.14)f.box(u,yR+fh+.22,1.63,.024,.89,.035,dark);
   f.box(0,yR+fh+1.1,1.63,3.54,.048,.053,dark);
   tread(f,0,1.88,2.37,entry);
  }
  if(up.kind==='thiele'){
   const f=face(-779,-9.72,-.996,-.089,.089,-.996),entry=yR+.49;
   const towerCorners=[[1.55,.2],[-2.6,.2],[-2.6,3.98],[1.55,3.98]];
   const tower=(u,h,d)=>f.at(u,h,-d),corners=towerCorners.map(([u,d])=>tower(u,top+.85,d)),peak=tower(-.4,top+3.15,2.12);
   for(let i=0;i<corners.length;i++){
    const a=corners[i],c=corners[(i+1)%corners.length];
    const low=a.map((v,j)=>lerp(v,peak[j],j===1?.33:.49)),high=c.map((v,j)=>lerp(v,peak[j],j===1?.33:.49));
    plane(a,c,high,shingles);plane(a,high,low,shingles);plane(low,high,peak,shingles);
   }
   f.box(-.52,top+.03,-2.02,4.12,.82,3.72,maroon);
   f.box(-.52,top+.75,-2.02,4.25,.15,3.88,cream);
   f.wall(-2.57,1.45,yR+fh,yR+fh+2.78,-.18,P_THIELE,3);
   f.box(-.56,entry-.22,-.05,3.97,.23,1.56,maroon);
   for(const u of[-2.35,1.16])f.box(u,entry,.46,.19,fh-.33,.2,cream);
   f.box(-.6,yR+fh+.04,.43,3.9,.23,.23,cream);
   const doorU=-.38,doorDepth=-.88;
   f.box(doorU,entry,doorDepth,.99,2.45,.07,cream);
   f.box(doorU,entry+.035,doorDepth+.046,.83,2.1,.036,maroon);
   f.box(doorU,entry+1.68,doorDepth+.075,.48,.32,.02,C('#4c646f'));
   f.box(doorU,entry+2.16,doorDepth+.067,.79,.22,.027,C('#64747a'));
   for(const u of[-.26,0,.26])f.box(doorU+u,entry+2.16,doorDepth+.085,.023,.22,.026,cream);
   tread(f,-.6,.86,2.63,entry);
   gable(f,3.52,-.23,-3.86,top+.03,2.62,2.53,maroon,cream);
   f.box(3.52,top+.48,-.197,.54,.82,.046,cream);
   f.box(3.52,top+.55,-.164,.34,.67,.022,C('#475963'));
   f.wall(2.79,4.02,yR+fh+.27,yR+fh+2.9,.12,P_THIELE,21);
   const bay=[[2.17,.04],[2.63,.91],[4.31,.86],[4.62,.03]];
   for(let i=0;i<bay.length-1;i++){
    const [u,d]=bay[i],[v,k]=bay[i+1],a=f.at(u,entry,d),c=f.at(v,entry,k),length=Math.hypot(c[0]-a[0],c[2]-a[2]);
    const A=[a[0],a[2]],B=[c[0],c[2]];
    WQ(G,A,B,entry,entry+2.48,(c[2]-a[2])/length,-(c[0]-a[0])/length,P_THIELE,i===1?2:1,WHc,.016);
   }
   f.box(3.45,entry+2.48,.34,2.67,.19,1.22,maroon);
  }
 }
 if(front&&up.kind==='cascade'){
  const e=front,span=e.L/5,off=.88,slab=C('#d1ceca'),trim=C('#424447'),rail=UV(P_N,15);
  const x=e.a[0]+e.ux*span/2,z=e.a[1]+e.uz*span/2;
  const from=(u,d,y)=>[x+e.ux*u+e.nx*d,y,z+e.uz*u+e.nz*d];
  for(let f=1;f<n;f++){
   const y=yR+fh*f;
   const loc=from(0,off/2,y);
   box(G,...loc,span,.23,off,slab,e.rot);
   const half=span/2-.075,a=from(-half,off,y+.23),b=from(half,off,y+.23);
   G.quad(a,from(-half,off,y+1.22),from(half,off,y+1.22),b,[e.nx,0,e.nz],trim,rail.u0,rail.u1,rail.v1-41/AH,rail.v1);
  }
 }
 if(front&&(up.kind==='westwood'||up.kind==='rosewood')){
  const e=front,detail=gOf(SM,b.cx,b.cz),rose=up.kind==='rosewood';
  const part=(u,d,y,w,h,depth,col)=>box(detail,e.mx+e.ux*u+e.nx*d,y,e.mz+e.uz*u+e.nz*d,w,h,depth,col,e.rot);
  const stair=(edge,start,d,run,floor,col)=>{
   const length=Math.abs(run),stepCount=Math.ceil(fh/.18),tread=length/stepCount;
   const stairPart=(u,y,w,h,depth,offset=d)=>box(detail,edge.mx+edge.ux*u+edge.nx*offset,y,edge.mz+edge.uz*u+edge.nz*offset,w,h,depth,col,edge.rot);
   for(let i=0;i<stepCount;i++){
    stairPart(start+run*(i+.5)/stepCount,floor+fh*(i+1)/stepCount-.045,tread+.012,.045,1.03);
   }
   const railOffset=d+.49,dir=Math.sign(run);
   const railPoint=(u,y,o)=>[edge.mx+edge.ux*u+edge.nx*(railOffset+o),y,edge.mz+edge.uz*u+edge.nz*(railOffset+o)];
   for(let i=0;i<=4;i++)stairPart(start+run*i/4,floor+fh*i/4,.034,.88,.04,railOffset);
   detail.quad(railPoint(start,floor+.88,-.026),railPoint(start,floor+.88,.026),
    railPoint(start+dir*length,floor+fh+.88,.026),railPoint(start+dir*length,floor+fh+.88,-.026),UP,col);
  };
  const addPlate=(edge,u,y,w,txt,bg,fg)=>{
   signs.push({txt,bg,fg,x:edge.mx+edge.ux*u+edge.nx*.16,z:edge.mz+edge.uz*u+edge.nz*.16,y,nx:edge.nx,nz:edge.nz,w,cx:b.cx,cz:b.cz});
  };
  if(rose){
   const blue=C('#12468e'),trim=C('#b6b3a9');
   for(const f of[0,1])for(const u of[-e.L/4,e.L/4]){
    const y=yR+fh*(f+.87);
    // Deep blue canvas slopes down from the wall toward each window's outside sill.
    const at=(p,d,h)=>[e.mx+e.ux*p+e.nx*d,h,e.mz+e.uz*p+e.nz*d];
    const a=u-.62,c=u+.62;
    detail.quad(at(a,.11,y),at(a,.53,y-.32),at(c,.53,y-.32),at(c,.11,y),UP,blue);
    part(u,.51,y-.4,1.24,.10,.045,blue);
   }
   part(0,.12,top,e.L,.11,.19,trim);
   addPlate(e,0,yR+fh*1.03,e.L-.32,'1011 W 23RD ST   THE ROSEWOOD','#554b42','#f5f0df');
   const west=E0.find(edge=>edge.nx<-.9&&edge.mx<-921&&edge.L>10);
   if(west)stair(west,west.L*.3,.65,-3.7,yR,C('#6c5642'));

  }else{
   const cream=C('#e9e4d7'),steel=C('#393944'),width=e.L-.35,depth=1.43;
   for(const f of[1,2]){
    const floor=yR+f*fh;
    part(0,depth*.5,floor-.13,width,.18,depth,cream);
    if(f===2)continue;
    for(const offset of[.18,.98])part(0,depth-.07,floor+offset,width,.07,.055,steel);
    for(let u=-width/2+.16;u<width/2;u+=.22)part(u,depth-.07,floor+.2,.024,.81,.032,steel);
   }
   for(let u=-width/2+.18;u<width/2;u+=3.6){
    const y=Y(e.mx+e.ux*u+e.nx*1.35,e.mz+e.uz*u+e.nz*1.35);
    part(u,depth-.08,y,.065,Math.max(.2,yR+2*fh-y),.065,steel);
   }
   stair(e,2.05,1.8,3.5,yR,steel);
   const signBay=E0.find(edge=>edge.nz>.8&&edge.mx<-942&&edge.L>3.5);
   if(signBay)addPlate(signBay,.1,yR+fh*1.25,3.05,'WEST WOOD PLACE · 1010 W 23RD','#cdc1ab','#2e2925');
  }
 }
 if(front&&['shadowHill','starWest','mesquite'].includes(up.kind)){
  const e=front,detail=gOf(SM,b.cx,b.cz);
  const part=(u,d,y,w,h,depth,col)=>box(detail,e.mx+e.ux*u+e.nx*d,y,e.mz+e.uz*u+e.nz*d,w,h,depth,col,e.rot);
  const sign=up.kind==='shadowHill'?'2404  SHADOW HILL':up.kind==='starWest'?'2408':'2410';
  const at=up.kind==='starWest'?e.L*.14:0;
  if(up.kind==='shadowHill'){
   const slate=C('#595f57'),glass=C('#677981'),wood=C('#68584a');
   part(0,.13,yR+.17,2.82,top-yR-.1,.06,slate);
   part(0,.16,top-.38,e.L-.4,.37,.073,glass);
   for(const u of[-1.4,1.4])part(u,.18,yR+.17,.13,top-yR+.13,.12,wood);
   const side=E0.find(q=>q.nz>.9&&q.L>32);
   if(side){
    const slab=C('#96714e'),outer=.89,floor=yR+fh,w=side.L-1.4;
    const append=(u,d,y,w,h,depth,c)=>box(detail,side.mx+side.ux*u+side.nx*d,y,side.mz+side.uz*u+side.nz*d,w,h,depth,c,side.rot);
    append(0,outer/2,floor-.16,w,.16,outer,slab);
    for(const u of[-w/2+.17,-w/4,0,w/4,w/2-.17])append(u,outer-.02,yR,.1,top-yR,.12,wood);
    append(0,outer-.02,floor+.93,w,.07,.08,wood);
    for(let u=-w/2+.18;u<w/2;u+=.24)append(u,outer-.02,floor+.11,.03,.82,.048,wood);
   }
  }else if(up.kind==='starWest'){
   const gate=C('#343b3b'),stone=C('#b8a891');
   part(-1.4,.2,yR+.15,2.5,2.46,.2,gate);
   for(let u=-2.5;u<-.2;u+=.17)part(u,.34,yR+.19,.048,2.31,.06,C('#5b6566'));
   for(const u of[-2.72,-.08])part(u,.15,yR,.16,2.67,.25,stone);
  }
  signs.push({txt:sign,fg:up.kind==='shadowHill'?'#eae5d9':'#30322d',
   bg:up.kind==='shadowHill'?'#595f57':'#c8bba5',x:e.mx+e.ux*at+e.nx*.27,z:e.mz+e.uz*at+e.nz*.27,
   y:yR+fh*(up.kind==='shadowHill'?1.54:1.1),nx:e.nx,nz:e.nz,w:up.kind==='shadowHill'?2.72:1.2,cx:b.cx,cz:b.cz});
 }
 if(S.court&&b.holes.length===1){
  const court=S.court,ring=b.holes[0],detail=gOf(SM,b.cx,b.cz);
  const xs=ring.map(p=>p[0]),zs=ring.map(p=>p[1]),minX=Math.min(...xs),maxX=Math.max(...xs),minZ=Math.min(...zs),maxZ=Math.max(...zs);
  const y=court.lift==='firstFloor'?yR+fh:Math.max(...ring.map(p=>Y(...p)))+.16;
  fillR(detail,[ring],y,C(court.color),false);
  courtyardFloors.push({y,ring,minX,maxX,minZ,maxZ});
  if(court.pool){
   const [x,z,w,d,rot]=court.pool;
   box(detail,x,y+.007,z,w+.46,.10,d+.46,C('#dfdacf'),rot);
   box(detail,x,y+.104,z,w,.015,d,C('#439bb1'),rot);
   const mark=C('#e1dfd4');
   for(const dx of[-5.74,5.74])for(let dz=-13;dz<=13;dz+=3.4){
    const px=x+dx+dz*.074,pz=z+dz-dx*.074;
    box(detail,px,y+.015,pz,.73,.19,1.89,mark,rot);
   }
  }
  if(court.starYard){
   const slate=C('#898b89'),concrete=C('#c9c1af'),terracotta=C('#ab4d3b');
   box(detail,-1132.6,y+.01,-329.65,14.8,.10,4.8,concrete,.089);
   box(detail,-1132.6,y+.105,-329.65,14.42,.025,4.45,slate,.089);
   box(detail,-1133.1,y+.58,-330,1.84,.1,.68,concrete,.089);
   for(const x of[-1133.7,-1132.5])box(detail,x,y+.13,-330,.12,.45,.47,slate,.089);
   for(const z of[-328,-331.3])cyl(detail,-1123.3,y,z,.37,.41,.54,terracotta,10);
   const metal=C('#547084'),tread=C('#a3a8a9'),rise=yR+fh-y;
   const count=Math.ceil(rise/.19),run=4.3;
   for(const [x,z,angle] of [[-1143.5,-334.1,.089],[-1122.7,-324.65,Math.PI+.089]]){
    const ux=Math.cos(angle),uz=Math.sin(angle),px=-uz,pz=ux;
    for(let i=0;i<count;i++){
     const d=run*(i+.5)/count,h=y+rise*(i+1)/count;
     box(detail,x+ux*d,h-.055,z+uz*d,run/count+.016,.055,1.12,tread,angle);
    }
    for(const side of[-.52,.52]){
     const at=(d,h,n=0)=>[x+ux*d+px*(side+n),h,z+uz*d+pz*(side+n)];
     for(let i=0;i<=4;i++){
      const h=y+i*rise/4,[bx,,bz]=at(i*run/4,h);
      box(detail,bx,h,bz,.046,.95,.046,metal,angle);
     }
     const cap=y+.95;
     detail.quad(at(0,cap,-.027),at(0,cap,.027),at(run,cap+rise,.027),at(run,cap+rise,-.027),UP,metal);
    }
   }
  }
  if(court.pergola){
   const [x,z]=court.pergola,wood=C('#8d6346'),base=C('#ad8264'),rot=.085;
   const at=(u,d)=>[x+u*Math.cos(rot)-d*Math.sin(rot),z+d*Math.cos(rot)+u*Math.sin(rot)];
   const part=(u,d,l,w,h,depth,color=wood)=>{
    const [px,pz]=at(u,d);box(detail,px,y+l,pz,w,h,depth,color,rot);
   };
   part(0,0,.012,2.73,.12,3.46,base);
   for(const u of[-1.23,1.23])for(const d of[-1.57,1.57])part(u,d,.13,.135,2.5,.135);
   for(const u of[-1.23,1.23])part(u,0,2.57,.18,.16,3.6);
   for(let d=-1.65;d<=1.7;d+=.42)part(0,d,2.74,2.9,.1,.072);
  }
  if(court.gallery){
   const gallery=court.gallery,slab=C(gallery.slab),metal=C(gallery.rail),uv=UV(P_N,15),depth=.94;
   for(const e of edgesR(ring)){
    for(const i of gallery.levels){
     const floor=yR+i*fh;
     box(detail,e.mx+e.nx*depth/2,floor-.16,e.mz+e.nz*depth/2,e.L,.16,depth,slab,e.rot);
     const a=[e.a[0]+e.nx*depth,e.a[1]+e.nz*depth],c=[e.c[0]+e.nx*depth,e.c[1]+e.nz*depth];
     G.quad([a[0],floor,a[1]],[a[0],floor+.93,a[1]],[c[0],floor+.93,c[1]],[c[0],floor,c[1]],
      [e.nx,0,e.nz],metal,uv.u0,uv.u1,uv.v1-41/AH,uv.v1);
    }
   }
  }
 }
 if(up.kind==='pease24'&&front){
  const e=front;
  signs.push({txt:'1300',bg:'#dcd7ce',fg:'#2d3237',x:e.mx+e.nx*.17,z:e.mz+e.nz*.17,y:yR+fh*.91,nx:e.nx,nz:e.nz,w:2.45,cx:b.cx,cz:b.cz});
 }
 if(up.kind==='axis'){
  const e=E0.filter(e=>e.nz>.82&&e.mz>-409&&e.mx<-1064&&e.L>4).sort((a,b)=>b.L-a.L)[0];
  if(e){
   const detail=gOf(SM,b.cx,b.cz),x=e.mx,z=e.mz;
   box(detail,x,top,z,e.L+.75,.38,4.9,C('#525651'),e.rot);
   signs.push({txt:S.name,bg:'#d9d7ce',fg:'#3c4a49',x:x+e.nx*.3,z:z+e.nz*.3,y:yR+fh*.81,
    nx:e.nx,nz:e.nz,w:Math.min(e.L-.35,7.6),cx:b.cx,cz:b.cz});
  }
 }
 if(up.kind==='croix'&&front)croixEntry(b,front,S.name,yR,fh);
 if(S.west26Front)west26Corner(b,yR,top,fh);
 if(S.west26Courtyard)west26PoolCourt(b);
 if(S.quartersEntry&&front)quartersStreetEntrance(b,front,S,yR,top,fh);
 if(S.quartersPergola)quartersCourtPergola(b,S.quartersPergola);
 /* entrance canopy and name on the front wall */
 if(front){const e=front,x=e.mx,z=e.mz;
  if(!S.smallResidence&&!S.quartersEntry&&!['w26','croix'].includes(up.kind)&&!['cascade','axis','longview'].includes(up.kind)&&e.L>=9&&free(x+e.nx*2.6,z+e.nz*2.6)&&!onRoadAt(x+e.nx*2.4,z+e.nz*2.4,.3)&&!onRoadAt(x+e.nx*1.2,z+e.nz*1.2,.3)){const gy=Math.max(yR,Y(x+e.nx*1.5,z+e.nz*1.5)),w=Math.min(8,e.L-2);
   const cc=S.canopy;box(G,x+e.nx*1.5,gy+3.8,z+e.nz*1.5,cc?Math.min(cc.w,e.L-2):w,cc?1:.3,cc?3.2:2.6,C(cc?cc.col:'#3a3d40'),e.rot);if(!cc)box(G,x+e.nx*1.5,gy+4.1,z+e.nz*1.5,w+.3,.08,2.9,C('#e6e3da'),e.rot);
   for(const s of[-w/2+.4,w/2-.4]){const px=x+e.ux*s+e.nx*2.5,pz=z+e.uz*s+e.nz*2.5;if(free(px,pz)&&!onRoadAt(px,pz,.3))cyl(G,px,gy,pz,.1,.1,3.8,C('#3a3d40'),6)}}
  if(S.sign){const[bg,fg,w0]=S.sign,w=Math.min(w0+3,e.L-1.5),ys=S.signTop?top-2.6:S.canopy?Math.max(yR,Y(e.mx+e.nx*1.5,e.mz+e.nz*1.5))+4.3:Math.min(top-2.4,yR+Math.max(1,podN||1)*fh+(podN?.9:1.6));
   const so=S.canopy&&e.L>=9?3.15:.3;signs.push({txt:S.name,bg,fg,x:e.mx+e.nx*so,z:e.mz+e.nz*so,y:ys,nx:e.nx,nz:e.nz,w,cx:b.cx,cz:b.cz})}}
 /* balconies: protruding slabs with railings above the podium */
 if(S.bal){const bl=S.bal,sl=C(bl.slab),rl=C(bl.rail),ru=UV(P_N,15);
  for(const e of E0){if(bl.face==='street'&&!e.st)continue;if(e.L<8)continue;const nb=Math.floor(e.L/4);
   for(let bi=0;bi<nb;bi++){if(bi%bl.every!==(bl.every>>1))continue;const t=((bi+.5)/nb-.5)*e.L,cx=e.mx+e.ux*t,cz=e.mz+e.uz*t,bw=Math.min(3,e.L/nb-.8);
    const pts=[[0,.9],[bw/2,1.2],[-bw/2,1.2],[0,1.4]];if(!pts.every(([u,d])=>{const x=cx+e.ux*u+e.nx*d,z=cz+e.uz*u+e.nz*d;return free(x,z)&&!onRoadAt(x,z,.3)}))continue;
    for(let fi=Math.max(bl.from,podN+1);fi<(bl.to??n-1);fi++){const y=yR+fi*fh;if(trisOf()>158000)break;
     box(G,cx+e.nx*.65,y,cz+e.nz*.65,bw,.2,1.3,sl,e.rot);
     const l=[cx-e.ux*bw/2,cz-e.uz*bw/2],r=[cx+e.ux*bw/2,cz+e.uz*bw/2],lo=[l[0]+e.nx*1.3,l[1]+e.nz*1.3],ro=[r[0]+e.nx*1.3,r[1]+e.nz*1.3],y0=y+.2,y1=y+1.15;
     if(bl.solid){
      const depth=1.29,x=cx+e.nx*depth,z=cz+e.nz*depth;
      for(let row=0;row<5;row++)box(G,x,y0+.18*row,z,bw,.155,.063,rl,e.rot);
     }else G.quad([lo[0],y0,lo[1]],[lo[0],y1,lo[1]],[ro[0],y1,ro[1]],[ro[0],y0,ro[1]],[e.nx,0,e.nz],rl,ru.u0,ru.u1,ru.v1-41/AH,ru.v1);
    }}}}
 return b}
const done=[];for(const S of SP){try{const b=build(S);if(b)done.push(S.name+'@'+S.at.join(','))}catch(e){console.warn('38l',S.name,e)}}
const orangeTree=blds.find(b=>b.name==='Orange Tree Condominiums');
if(orangeTree){orangeTreeFront(orangeTree);done.push('ORANGE TREE CONDOS@2529 RIO GRANDE');}
/* ---------- building names: one shared plate atlas ---------- */
if(signs.length){const CW=512,CH=64,rows=signs.length,cv=canvas(CW,CH*rows,(g,w,h)=>{signs.forEach((s,i)=>{g.fillStyle=s.bg;g.fillRect(0,i*CH,CW,CH);g.fillStyle='rgba(255,255,255,.25)';g.fillRect(0,i*CH,CW,3);g.fillRect(0,i*CH+CH-3,CW,3);
  g.fillStyle=s.fg;g.font='800 40px "Public Sans",Arial,sans-serif';g.textAlign='center';g.textBaseline='middle';const k=Math.min(1,(CW-36)/g.measureText(s.txt).width);g.save();g.translate(CW/2,i*CH+CH/2+2);g.scale(k,1);g.fillText(s.txt,0,0);g.restore()})});
 const SG=new Map();signs.forEach((s,i)=>{const G=gOf(SG,s.cx,s.cz),h=s.w*CH/CW*1.0,rx=s.nz,rz=-s.nx,hw=s.w/2;
  const v0=1-(i+1)/rows,v1=1-i/rows,l=[s.x-rx*hw,s.z-rz*hw],r=[s.x+rx*hw,s.z+rz*hw];
  if(onRoadAt(l[0],l[1],.3)||onRoadAt(r[0],r[1],.3))return;
  G.quad([l[0],s.y-h/2,l[1]],[l[0],s.y+h/2,l[1]],[r[0],s.y+h/2,r[1]],[r[0],s.y-h/2,r[1]],[s.nx,0,s.nz],WHc,0,1,v0,v1)});
 const sm=new T.MeshLambertMaterial({map:cv,vertexColors:true,side:T.DoubleSide});for(const g of SG.values())addG(g,sm,false)}
for(const g of GM.values())addG(g,MAT);
for(const g of SM.values())addG(g,mats.r);
window.__wcn=done;window.WCN_DONE=skipPts;
}catch(e){console.warn('38l west campus north skipped',e)}}
