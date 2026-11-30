/* Original school crests for rival-fan speech bubbles. Each draws into a 100x100 box on a 2D context. Own flat drawings of generic animals/objects; no official marks. */
const CREST=(()=>{
const O='#15233f',CR='#f6ecd2';
function path(g,d){const t=d.match(/[MLQCZ]|-?\d*\.?\d+/g);let i=0;const n=()=>+t[i++];while(i<t.length){const c=t[i++];if(c==='M')g.moveTo(n(),n());else if(c==='L')g.lineTo(n(),n());else if(c==='Q')g.quadraticCurveTo(n(),n(),n(),n());else if(c==='C')g.bezierCurveTo(n(),n(),n(),n(),n(),n());else g.closePath()}}
function F(g,d,fill,lw){g.beginPath();path(g,d);if(fill){g.fillStyle=fill;g.fill()}g.lineWidth=lw||2.4;g.strokeStyle=O;g.lineJoin='round';g.lineCap='round';g.stroke()}
function sm(p){const n=p.length,m=(a,b)=>[(a[0]+b[0])/2,(a[1]+b[1])/2],f=v=>v[0].toFixed(1)+' '+v[1].toFixed(1);let s='M'+f(m(p[n-1],p[0]));for(let i=0;i<n;i++){const P=p[i],B=m(P,p[(i+1)%n]);s+=P[2]?' L'+f(P)+' L'+f(B):' Q'+f(P)+' '+f(B)}return s+' Z'}
function full(h){return h.concat(h.slice(1,-1).reverse().map(p=>[100-p[0],p[1],p[2]]))}
function S(g,pts,fill,lw){F(g,sm(pts),fill,lw)}
function H(g,half,fill,lw){S(g,full(half),fill,lw)}
function X(g,fn){fn();g.save();g.translate(100,0);g.scale(-1,1);fn();g.restore()}
function dot(g,x,y,r,c){g.beginPath();g.arc(x,y,r,0,6.2832);g.fillStyle=c;g.fill()}
function ring(g,x,y,r,fill,lw){g.beginPath();g.arc(x,y,r,0,6.2832);if(fill){g.fillStyle=fill;g.fill()}g.lineWidth=lw||2;g.strokeStyle=O;g.stroke()}
function eye(g,x,y,r,iris){ring(g,x,y,r,'#fff',1.6);dot(g,x,y+.3,r*.55,iris||O)}
function line(g,d,col,lw){g.beginPath();path(g,d);g.lineWidth=lw;g.strokeStyle=col;g.lineCap='round';g.lineJoin='round';g.stroke()}
function limb(g,d,col,lw){line(g,d,O,lw+3.4);line(g,d,col,lw)}
let cur='ut';
const COL={am:['#500000','#f4efe6','A&M'],ou:['#841617','#fdf9d8','OU'],tech:['#cc0000','#f4efe6','TTU'],ark:['#9d2235','#f4efe6','ARK'],lsu:['#461d7c','#fdd023','LSU'],bama:['#9e1b32','#f4efe6','BAMA'],uga:['#ba0c2f','#f4efe6','UGA'],uf:['#0021a5','#fa4616','UF'],tenn:['#ff8200','#f4efe6','TENN'],aub:['#0c2340','#e87722','AU'],miss:['#14213d','#8bb8e8','OLE MISS'],msu:['#5d1725','#f4efe6','MSU'],miz:['#16161a','#f1b82d','MIZZOU'],uk:['#0033a0','#f4efe6','UK'],sc:['#73000a','#f4efe6','SC'],vandy:['#16161a','#cfae70','VU'],ut:['#bf5700','#f4efe6','TEXAS']};
function shield(g){const [c,rim,t]=COL[cur];F(g,'M10 8 L90 8 L90 52 Q90 82 50 96 Q10 82 10 52 Z',c,3.2);g.beginPath();path(g,'M15 13 L85 13 L85 52 Q85 77 50 90 Q15 77 15 52 Z');g.lineWidth=1.6;g.strokeStyle=rim;g.stroke();
 F(g,'M20 65 L80 65 L80 77 L20 77 Z',rim,2.6);g.fillStyle=(c==='#16161a'?'#16161a':c);g.textAlign='center';g.textBaseline='middle';let q=15;for(;q>7;q--){g.font=`900 ${q}px Impact,"Arial Black",Haettenschweiler,sans-serif`;if(g.measureText(t).width<52)break}g.fillText(t,50,71.5);
 g.save();g.translate(13,3);g.scale(.74,.74)}
function star(g,x,y,R,r,fill,lw){let d='';for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,q=i%2?r:R;d+=(i?'L':'M')+(x+q*Math.cos(a)).toFixed(1)+' '+(y+q*Math.sin(a)).toFixed(1)+' '}F(g,d+'Z',fill,lw)}
function horse(g,x,y,s,fill,flip){g.save();g.translate(x,y);g.scale(flip?-s:s,s);
 limb(g,'M4 18 L0 34',fill,5);limb(g,'M12 20 L12 35',fill,5);limb(g,'M33 19 L41 31',fill,5);limb(g,'M29 20 L32 35',fill,5);
 line(g,'M1 11 Q-9 14 -7 30',O,6.4);line(g,'M1 11 Q-9 14 -7 30',fill,3);
 S(g,[[0,10],[6,6],[20,8],[32,6],[38,-4],[44,-12],[53,-9],[58,-1],[55,4],[48,2],[42,6],[40,14],[34,20],[20,21],[8,20],[1,16]],fill,2.2);
 F(g,'M43 -11 L46 -19 L49 -10 Z',fill,1.8);g.restore()}
const C={
am(g){shield(g,'#7a1a2e','#e8d9b5');
 X(g,()=>F(g,'M32 40 L26 14 Q42 16 47 34 Z','#a8601f'));
 S(g,[[26,76],[34,64,1],[44,70],[50,80],[56,70],[66,64,1],[74,76],[66,86],[34,86]],'#fff',2.2);
 H(g,[[50,22],[60,24],[66,36],[64,50],[58,62],[54,72],[50,73]],'#d68a3a');
 F(g,'M45 24 L55 24 L54 54 Q54 64 56 70 Q50 76 44 70 Q46 64 46 54 Z','#fff',2);
 X(g,()=>{eye(g,41,42,3.4)});F(g,'M44 66 Q50 62 56 66 Q56 74 50 75 Q44 74 44 66 Z','#fff',0);
 g.beginPath();g.ellipse(50,68,5.2,3.6,0,0,6.2832);g.fillStyle=O;g.fill();line(g,'M50 71 L50 75 M46 76 Q50 79 54 76','#15233f',1.6)},
ou(g){shield(g);
 g.save();g.translate(4,18);g.scale(.8,.8);
 F(g,'M16 58 Q16 20 38 20 Q60 20 60 58 Z','#f6ecd2',3);line(g,'M28 56 Q28 32 38 26 M38 24 L38 56 M48 56 Q48 32 38 26','#c9b98e',1.8);
 F(g,'M12 58 L64 58 L62 72 L14 72 Z','#7a4a21',3);
 ring(g,34,74,12,'#f6ecd2',3);ring(g,34,74,3,'#7a4a21',2);line(g,'M34 62 L34 86 M22 74 L46 74 M25 65 L43 83 M43 65 L25 83','#15233f',1.6);g.restore();
 horse(g,52,30,.62,'#e0b07a',0);horse(g,48,44,.62,'#a8672f',0)},
tech(g){shield(g);dot(g,70,24,10,'#f6ecd2');
 F(g,'M42 34 Q22 26 6 40 Q20 50 30 52 Q38 46 44 40 Z','#f6ecd2',2.6);
 limb(g,'M28 60 Q8 62 10 82','#1a1a22',6);
 limb(g,'M30 62 L20 82','#1a1a22',6);limb(g,'M36 66 L40 82','#1a1a22',6);limb(g,'M56 48 L72 52 L80 44','#1a1a22',6);limb(g,'M52 54 L68 62 L78 58','#1a1a22',6);
 S(g,[[22,74],[20,60],[28,48],[40,42],[50,32],[54,20],[60,12],[70,14],[78,22],[74,28],[66,28],[62,36],[58,48],[56,62],[44,74]],'#1a1a22',2.8);
 F(g,'M54 14 L52 4 L60 10 Z','#1a1a22',2);line(g,'M52 24 L46 28 M56 32 L50 38','#f6ecd2',1.8);
 dot(g,70,19,1.8,'#f6ecd2');
 S(g,[[36,58],[34,44],[40,36],[50,38],[50,52]],'#1a1a22',2.6);
 ring(g,40,28,7,'#f0c9a0',2.6);F(g,'M32.5 25.5 L47.5 25.5 L47.5 31 L32.5 31 Z','#1a1a22',1.6);dot(g,37,28.3,1.3,'#fff');dot(g,43,28.3,1.3,'#fff');
 F(g,'M34 22 L46 22 L44 10 L36 10 Z','#1a1a22',2.4);F(g,'M24 24 L56 24 Q40 28 24 24 Z','#1a1a22',2.6)},
ark(g){shield(g,'#9d2235','#f6ecd2');
 F(g,'M32 30 L29 17 L36 21 L42 13 L46 21 L50 11 L54 21 L58 13 L64 21 L71 17 L68 30 Z','#222',2);
 X(g,()=>F(g,'M33 34 L22 16 L48 24 Z','#6a504a'));
 H(g,[[50,22],[62,24],[70,34],[70,48],[66,60],[60,70],[50,72]],'#7a5a52');
 X(g,()=>{F(g,'M38 60 Q24 66 22 46 Q30 54 38 52 Z','#f6ecd2',2.2)});
 H(g,[[50,50],[63,50],[68,58],[64,70],[50,74]],'#e9a0a0');
 X(g,()=>{dot(g,43,62,2.6,O);F(g,'M35 40 L45 44','',2.2);dot(g,40,42,2.4,'#f6ecd2');dot(g,40,42,1.2,O)})},
lsu(g){shield(g,'#4a2a82','#fdd023');
 X(g,()=>{ring(g,28,26,9,'#f08a1c',2.4);dot(g,28,27,4,'#f2b4a6')});
 H(g,[[50,22],[62,24],[72,34],[78,46],[72,60],[62,72],[50,76]],'#f08a1c');
 X(g,()=>{F(g,'M24 46 L36 44 L30 56 Z','#15233f',1);F(g,'M28 58 L38 54 L35 64 Z','#15233f',1);F(g,'M40 25 L44 38 L38 36 Z','#15233f',1)});
 F(g,'M47 24 L53 24 L50 38 Z','#15233f',1);
 X(g,()=>{ring(g,43,60,9,'#f6ecd2',1.8);eye(g,39,43,3.2,'#4a7a2a')});
 F(g,'M43 52 L57 52 L50 61 Z','#c85a64',1.8);line(g,'M50 61 L50 66 M44 69 Q50 72 50 66 Q50 72 56 69','#15233f',1.8)},
bama(g){shield(g,'#9e1b32','#f6ecd2');
 X(g,()=>{S(g,[[38,26],[28,20],[19,26],[15,42],[19,58],[28,64],[36,58]],'#b4b9c4',2.4);S(g,[[34,34],[26,31],[22,40],[24,54],[31,56]],'#e0a7a7',0)});
 H(g,[[50,18],[60,20],[66,32],[64,46],[58,54],[58,70],[56,80],[50,82]],'#c9ced8');
 X(g,()=>F(g,'M60 60 Q74 64 76 52 Q70 62 60 54 Z','#f6ecd2',2.2));
 F(g,'M44 40 L44 66 Q44 80 52 80 L56 80 Q54 72 55 66 L55 40 Z','#c9ced8',2.4);
 line(g,'M45 52 L54 52 M45 60 L54 60','#8f94a2',1.2);
 X(g,()=>eye(g,41,40,2.8))},
uga(g){shield(g,'#ba0c2f','#f6ecd2');
 X(g,()=>F(g,'M38 24 L24 20 L26 38 L38 34 Z','#1a1a22',2.2));
 H(g,[[50,22],[62,23],[70,32],[72,46],[76,58],[70,68],[60,72],[50,72]],'#f3ede0');
 X(g,()=>{F(g,'M35 40 Q42 36 48 40 Q48 48 40 48 Q34 46 35 40 Z','#1a1a22',1);eye(g,41,43,2.6)});
 F(g,'M42 46 Q50 42 58 46 Q60 56 50 58 Q40 56 42 46 Z','#1a1a22',1.8);
 line(g,'M50 58 L50 64','#15233f',1.8);
 F(g,'M32 62 Q40 58 50 60 Q60 58 68 62 Q60 70 50 68 Q40 70 32 62 Z','#d98c8c',1.6);
 X(g,()=>F(g,'M40 60 L38 54 L43 59 Z','#fff',1.2));
 F(g,'M26 74 Q50 82 74 74 L72 84 Q50 92 28 84 Z','#1a1a22',2.2);
 for(const x of[34,44,54,64]){F(g,`M${x-3} 80 L${x} 70 L${x+3} 80 Z`,'#d8dce4',1.4)}},
uf(g){shield(g,'#1f4aa8','#fa4616');g.save();g.translate(50,52);g.scale(.74,.74);g.translate(-50,-50);
 F(g,'M16 50 L44 49 L80 48 Q88 50 86 58 L66 68 L44 60 L22 58 Z','#c0302a',2);
 F(g,'M14 40 Q22 28 34 30 Q46 36 70 38 Q84 36 88 40 Q88 46 80 47 L44 48 L16 52 Z','#3f9a45',2.6);
 F(g,'M16 53 Q30 60 44 56 Q64 68 84 66 Q90 62 86 58 L80 50 L44 51 Z','#3f9a45',2.6);
 for(const x of[52,60,68,76])F(g,`M${x} 49 L${x+3} 55 L${x+6} 49 Z`,'#fff',1.3);
 for(const x of[48,57,66,75])F(g,`M${x} 56 L${x+3} 50 L${x+6} 56 Z`,'#fff',1.3);
 ring(g,34,34,5.4,'#fa8a1c',2.4);line(g,'M34 31 L34 37','#15233f',1.8);dot(g,80,38,1.8,O);
 line(g,'M44 31 L46 36 M54 34 L56 38','#2d6e33',2);g.restore()},
tenn(g){shield(g,'#ff8200','#f6ecd2');
 F(g,'M20 70 L38 28 L46 40 L56 26 L80 70 Z','#4b6a94',2.2);F(g,'M38 28 L32 40 L37 36 L42 42 L46 40 Z','#fff',1.4);F(g,'M56 26 L50 38 L56 34 L62 40 Z','#fff',1.4);
 X(g,()=>S(g,[[36,28],[28,34],[24,52],[28,68],[36,64],[38,48]],'#7a4a21',2.4));
 H(g,[[50,26],[58,28],[62,40],[60,52],[57,64],[50,66]],'#f6ecd2');
 F(g,'M46 28 L54 28 L53 44 L47 44 Z','#7a4a21',1.4);
 X(g,()=>eye(g,43,40,2.8));
 H(g,[[50,48],[58,52],[59,62],[50,66]],'#e8d4a8',1.8);
 g.beginPath();g.ellipse(50,53,5,3.4,0,0,6.2832);g.fillStyle=O;g.fill();
 F(g,'M32 70 Q50 64 68 70 L60 84 L50 88 L40 84 Z','#e04a00',2.4);
 for(const [x,y] of [[41,76],[50,80],[59,76],[50,71]])dot(g,x,y,1.8,CR)},
aub(g){shield(g);
 X(g,()=>{S(g,[[46,40,1],[30,28,1],[8,20,1],[14,30,1],[4,34,1],[16,38,1],[8,46,1],[22,46,1],[18,56,1],[32,52,1],[30,64,1],[44,58,1]],'#a8703a',2.8);
  S(g,[[46,42,1],[34,38,1],[22,46,1],[30,54,1],[44,56,1]],'#7a4a21',2)});
 F(g,'M40 62 L34 84 L44 80 L50 86 L56 80 L66 84 L60 62 Z','#fff',2.6);
 S(g,[[50,36],[60,46],[58,64],[50,72],[42,64],[40,46]],'#7a4a21',2.8);
 ring(g,50,34,10,'#fff',2.8);
 F(g,'M42 30 Q28 28 28 42 Q34 36 41 42 Z','#f4b81c',2.6);line(g,'M43 27 L53 30','#15233f',2.6);eye(g,48,32,2.8,'#15233f')},
miss(g){shield(g,'#1c2f5c','#ce1126');dot(g,30,30,9,'#ce1126');
 F(g,'M34 66 Q40 44 56 18 Q58 46 74 66 Q60 62 34 66 Z','#8aa0b6',2.6);
 F(g,'M68 66 Q72 56 80 48 Q80 58 84 66 Q76 64 68 66 Z','#8aa0b6',2.2);
 line(g,'M50 36 Q48 52 40 62','#c9d5e2',1.4);
 S(g,[[16,66],[24,62],[32,66],[40,62],[50,66],[60,62],[68,66],[76,62],[84,66],[84,70],[82,76],[50,88],[18,76],[16,70]],'#4f7fb8',2.2);
 line(g,'M24 74 Q32 70 40 74 M54 74 Q62 70 70 74 M40 82 Q50 78 58 82','#f6ecd2',2)},
msu(g){shield(g,'#5e0b15','#f6ecd2');
 line(g,'M38 30 Q38 16 50 16 Q62 16 62 30','#15233f',6);line(g,'M38 30 Q38 16 50 16 Q62 16 62 30','#d6d2c4',2.6);
 F(g,'M34 32 L66 32 L76 64 L24 64 Z','#d6d2c4',2.8);
 F(g,'M34 32 L66 32 L68 40 L32 40 Z','#b4b0a2',1.8);
 line(g,'M36 50 L64 50','#9a968a',1.4);
 F(g,'M24 64 L76 64 L76 69 L24 69 Z','#a29e90',2);
 ring(g,50,75,5,'#7a4a21',2.2)},
miz(g){shield(g,'#1a1a22','#f1b82d');
 F(g,'M20 36 L50 20 L80 36 Z','#e8dcc0',2.2);F(g,'M20 36 L80 36 L80 41 L20 41 Z','#e8dcc0',2);
 for(const x of[26,38,50,62,74])F(g,`M${x-3.5} 41 L${x+3.5} 41 L${x+3.5} 72 L${x-3.5} 72 Z`,'#e8dcc0',2);
 F(g,'M20 72 L80 72 L80 78 L20 78 Z','#e8dcc0',2);
 S(g,[[50,52],[60,56],[64,66],[56,76],[50,74],[44,76],[36,66],[40,56]],'#f1b82d',2.6);
 for(const [x,y,r] of[[33,50,5],[43,43,5.4],[57,43,5.4],[67,50,5]]){ring(g,x,y,r,'#f1b82d',2.4)}},
uk(g){shield(g,'#0033a0','#f6ecd2');
 X(g,()=>F(g,'M32 36 L28 16 L46 26 Z','#cfd5de',2.4));
 H(g,[[50,24],[62,26],[68,34],[80,42,1],[72,50],[82,62,1],[68,64],[62,76],[50,80]],'#cfd5de');
 X(g,()=>{F(g,'M26 40 L36 44 L30 50 Z','#15233f',1);F(g,'M26 54 L36 54 L30 62 Z','#15233f',1)});
 F(g,'M47 26 L53 26 L50 38 Z','#15233f',1);
 X(g,()=>{F(g,'M36 44 L46 46 L44 52 L36 50 Z','#fff',1.6);dot(g,41,48,2,'#e8a020');dot(g,41,48,.8,O)});
 F(g,'M44 54 L56 54 L50 60 Z','#d9748a',1.6);
 F(g,'M42 64 Q50 60 58 64 Q58 74 50 74 Q42 74 42 64 Z','#a01830',1.8);
 F(g,'M44 64 L46 70 L48 64 Z','#fff',1);F(g,'M52 64 L54 70 L56 64 Z','#fff',1)},
sc(g){shield(g);
 line(g,'M34 54 Q6 52 12 18','#15233f',10);line(g,'M34 58 Q14 44 26 12','#15233f',10);line(g,'M36 54 Q22 38 38 14','#15233f',10);
 line(g,'M34 54 Q6 52 12 18','#1a1a22',6.4);line(g,'M34 58 Q14 44 26 12','#1a1a22',6.4);line(g,'M36 54 Q22 38 38 14','#1a1a22',6.4);
 line(g,'M32 52 Q10 50 13 22','#6bd08a',1.4);line(g,'M32 56 Q17 44 27 16','#6bd08a',1.4);
 limb(g,'M46 70 L46 84 L40 84 M58 70 L58 84 L64 84','#f0a020',3.2);F(g,'M44 74 L38 72 L44 78 Z','#f0a020',1.6);
 S(g,[[28,58],[34,46],[46,42],[56,40],[58,32],[56,24],[60,18],[68,16,1],[76,20],[75,30],[72,38],[72,50],[68,62],[58,74],[44,76],[32,70]],'#f6ecd2',2.8);
 F(g,'M56 20 L53 6 L59 11 L62 2 L67 10 L72 4 L74 12 L77 8 L73 22 Z','#e81a30',2.4);
 F(g,'M77 22 L90 28 L77 31 Z','#f4b81c',2.4);
 F(g,'M72 32 Q76 46 68 44 Q66 36 72 32 Z','#e81a30',2);eye(g,69,22,2.8);
 S(g,[[30,54],[44,48],[58,52],[58,64],[44,70],[32,64]],'#9d8f78',2);line(g,'M36 58 L52 56 M38 63 L52 61','#6e6350',1.6)},
vandy(g){shield(g,'#17171c','#f1b82d');
 star(g,50,46,28,12,'#f6ecd2',2);
 limb(g,'M50 24 L50 74','#f1b82d',5);limb(g,'M38 34 L62 34','#f1b82d',5);
 limb(g,'M28 54 Q30 76 50 76 Q70 76 72 54','#f1b82d',5);
 F(g,'M21 52 L33 52 L28 62 Z','#f1b82d',2);F(g,'M79 52 L67 52 L72 62 Z','#f1b82d',2);
 ring(g,50,19,5.4,'',3.6);g.beginPath();g.arc(50,19,5.4,0,6.2832);g.lineWidth=1.8;g.strokeStyle='#f1b82d';g.stroke()},
ut(g){shield(g,'#bf5700','#f6ecd2');
 X(g,()=>{F(g,'M40 42 Q22 42 15 34 Q10 28 8 18 Q16 25 22 27 Q32 29 42 33 Z','#f6ecd2',2.6);F(g,'M40 48 L22 52 L20 44 Q30 42 40 42 Z','#e07a1f',2.2)});
 H(g,[[50,30],[60,32],[63,42],[60,56],[57,68],[54,78],[50,79]],'#f6ecd2');
 F(g,'M42 30 Q50 24 58 30 Q54 38 50 36 Q46 38 42 30 Z','#bf5700',2);
 X(g,()=>{eye(g,43,43,2.8)});
 H(g,[[50,60],[58,62],[60,72],[56,78],[50,79]],'#e9a0a0',1.8);dot(g,46,70,1.6,O);dot(g,54,70,1.6,O);
 F(g,'M47 50 L53 50 L51 58 L49 58 Z','#bf5700',1.4)}
};
const out={};for(const k in C)out[k]=g=>{cur=k;C[k](g);g.restore()};
return out})();
