/* ---------- 59d: the marching band on the DKR field ----------
   Original uniforms (burnt orange and white, no logos), ~120 instanced musicians (60 on touch), drill shapes, a Web Audio synth with
   lookahead scheduling. Songs: The Eyes of Texas (EYES data, traditional tune), a Taps march (Taps, 1862, public domain),
   an original Grandioso-style march, two original stand tunes, an original drumline cadence and a touchdown sting.
   Hooks: bandTick(dt) every frame in the loop; bandAct() in the act chain next to capAct/gymAct/dormAct; BAND is the state. */
//<<PURE
const BANDX=(()=>{
const NN={c:0,d:2,e:4,f:5,g:7,a:9,b:11};
const nm=s=>{const m=/^([a-g])([#b]?)(-?\d)$/.exec(s);if(!m)throw new Error('note '+s);return NN[m[1]]+(m[2]==='#'?1:m[2]==='b'?-1:0)+(+m[3]+1)*12};
const seq=(s,b0=0,tr=0)=>{const o=[];let b=b0;for(const tk of s.trim().split(/\s+/)){const q=tk.split(':'),d=+q[1];if(!(d>0))throw new Error('dur '+tk);if(q[0]!=='r')o.push([b,d,nm(q[0])+tr]);b+=d}return{n:o,end:b}};
const QL={'':[0,4,7],m:[0,3,7],'7':[0,4,7,10],m7:[0,3,7,10]};
const chord=s=>{const m=/^([A-G])([#b]?)(.*)$/.exec(s);if(!m||!QL[m[3]])throw new Error('chord '+s);return{r:(NN[m[1].toLowerCase()]+(m[2]==='#'?1:m[2]==='b'?-1:0)+12)%12,t:QL[m[3]]}};
const voice=(c0,lo)=>{const c=chord(c0);return c.t.map(i=>{let n=c.r+i;while(n<lo)n+=12;return n}).sort((a,b)=>a-b)};
const bassOf=(c0,five)=>{const c=chord(c0);let n=36+c.r;if(five){n+=7;if(n>47)n-=12}return n};
const below=(n,c0)=>{const c=chord(c0);for(let k=2;k<=6;k++){const q=n-k;if(c.t.includes(((q-c.r)%12+12)%12))return q}return n-4};
const add=(E,i,list,v,tr=0,art=.88)=>{for(const[b,d,n]of list)E.push({b,d:d>=1.5?d-.12:Math.max(.1,d*art),i,n:n+tr,v})};
const pat=(E,i,s,b0,v=1,n=0,st=.25)=>{for(let k=0;k<s.length;k++){const c=s[k];if(c==='.'||c===' ')continue;const dg=/\d/.test(c);E.push({b:b0+k*st,d:.12,i,n:dg?+c:n,v:(c==='X'?1:c==='o'?.78:c==='x'?.6:c==='g'?.28:dg?.8:.5)*v})}};
const roll=(E,b0,len,v0,v1,st=.125,i='sn')=>{const m=Math.round(len/st);for(let k=0;k<m;k++)E.push({b:b0+k*st,d:.08,i,n:0,v:v0+(v1-v0)*k/m})};
const arp=(E,i,c0,b0,lo,v,tr=0,idx=[0,1,2,3,2,1,2,1])=>{const t=voice(c0,lo),up=t.concat([t[0]+12]);idx.forEach((k,j)=>E.push({b:b0+j*.5,d:.42,i,n:up[Math.min(k,up.length-1)]+tr,v}))};
const mk=(id,name,bpm,E,drill,o={})=>{E.sort((a,b)=>a.b-b.b);let len=0;for(const e of E)len=Math.max(len,e.b+e.d);return{id,name,bpm,ev:E,len:Math.ceil(len+(o.tail??2)),drill,roar:o.roar}};
const tutti=(E,b,d,notes,v=1)=>{for(const[i,n]of notes)E.push({b,d,i,n,v});E.push({b,d:1.4,i:'cy',n:0,v:.9},{b,d:.3,i:'bd',n:0,v:1},{b,d:.2,i:'sn',n:1,v:1})};

/* (a) The Eyes of Texas: EYES = [beat,len,midi] in the tune's own key, played a fourth up (C). Chords are mine. */
const eyes=EY=>{const E=[],K=5,CH=['C','C','F','C','C','C','G7','G7','G7','C','F','G7','C'];
 pat(E,'sn','x...x...x...x...',0,.7);
 const pass=(b0,full)=>{
  for(const[s,l,n]of EY){const m=n+K,c=CH[Math.min(12,(s/4)|0)],d=Math.max(.12,l*.9);E.push({b:b0+s,d,i:'tpt',n:m,v:full?1:.8},{b:b0+s,d,i:'clr',n:m,v:.7},{b:b0+s,d,i:'mel',n:below(m,c),v:full?.7:.55});if(full)E.push({b:b0+s,d,i:'flt',n:m+12,v:.55})}
  for(let bar=0;bar<13;bar++){const c=CH[bar],bb=b0+bar*4,vs=voice(c,45),vm=voice(c,60);
   add(E,'tbn',[[bb,1.9,vs[0]],[bb+2,1.9,vs[1]]],full?.8:.6);
   add(E,'sax',[[bb+1.5,.4,vm[1]],[bb+3.5,.4,vm[2]]],.5);
   add(E,'sou',[[bb,.8,bassOf(c)],[bb+1,.8,bassOf(c,1)],[bb+2,.8,bassOf(c)],[bb+3,.8,bassOf(c,1)]],.9);
   pat(E,'sn',bar%4===3?'X.xxX.xxX.xxXXXX':'X.x.x.xxX.x.x.xx',bb,.8);pat(E,'bd','X.......X.......',bb,.8);
   if(bar%4===0&&(full||bar===0))E.push({b:bb,d:1,i:'cy',n:0,v:.7})}};
 pass(4,false);pat(E,'sn','XxXxXxXxXXXXXXXX',56,.9);pass(60,true);
 roll(E,112,3,.2,.9);tutti(E,115,2,[['tpt',72],['clr',76],['flt',84],['tbn',48],['sou',36],['mel',67]]);
 return mk('eyes','The Eyes of Texas',104,E,[[4,'texas'],[64,'circle'],[112,'block']],{roar:116})};

/* (b) Taps march: the bugle call's G-C-E triad contour at march tempo, with my own harmony, countermelody and cadence */
const fight=()=>{const E=[],CH=['C','C','C','C','C','C','G7','C'],
 TP='g4:.75 g4:.25 c5:3 g4:.75 c5:.25 e5:3 c5:.75 e5:.25 g5:3 e5:.75 c5:.25 e5:1 c5:1 g4:1 g4:.75 g4:.25 c5:3 g4:.75 c5:.25 e5:2 c5:1 g4:.75 g4:.25 c5:1 g4:1 r:1 c5:3 r:1';
 roll(E,0,8,.12,.85);pat(E,'sn','X.xxX.xxX.xxXxXx',8,.8);pat(E,'bd','X..x..x.X.x.....',8,.8);pat(E,'ten','3.2.1.0.3.2.1.0.',12,.8);pat(E,'bd','X..x..x.X.x.....',12,.8);E.push({b:8,d:1,i:'cy',n:0,v:.6});
 const tl=(b0,full)=>{const s=seq(TP,b0);for(const[b,d,m]of s.n){const c=CH[((b-b0)/4)|0],dd=d>=1.5?d-.1:d*.9;E.push({b,d:dd,i:'tpt',n:m,v:full?1:.85},{b,d:dd,i:'mel',n:below(m,c),v:.6});if(full)E.push({b,d:dd,i:'clr',n:m,v:.55},{b,d:dd,i:'flt',n:m+12,v:.5})}
  for(let bar=0;bar<8;bar++){const c=CH[bar],bb=b0+bar*4,vs=voice(c,45),vm=voice(c,60);
   add(E,'tbn',[[bb,1.9,vs[0]],[bb+2,1.9,vs[2]]],.65);add(E,'sou',[[bb,.8,bassOf(c)],[bb+1,.8,bassOf(c,1)],[bb+2,.8,bassOf(c)],[bb+3,.8,bassOf(c,1)]],.9);
   pat(E,'sn',bar%4===3?'X.xxX.xxX.xxXXXX':'X.x.x.x.X.x.x.xX',bb,.8);pat(E,'bd','X.......x.......',bb,.8);
   if(full){arp(E,'clr',c,bb,67,.5);arp(E,'flt',c,bb,79,.38);add(E,'sax',[[bb+1.5,.4,vm[1]],[bb+3.5,.4,vm[2]]],.5);if(bar%2===0)E.push({b:bb,d:1,i:'cy',n:0,v:.6})}}};
 tl(16,false);tl(48,true);
 pat(E,'sn','XxXxXxXxXXXXXXXX',80,.9);pat(E,'ten','3.2.1.0.3322110.',80,.8);roll(E,82,2,.3,.9);
 tutti(E,84,3,[['tpt',79],['clr',76],['flt',84],['sax',64],['mel',64],['tbn',48],['tbn',55],['sou',36]]);
 return mk('fight','Texas Fight style: Taps march',120,E,[[16,'T'],[48,'longhorn'],[84,'block']],{roar:85})};

/* (c) original strut march in the style of the great concert marches (F major, trio in Bb) */
const grand=()=>{const E=[],CA=['F','Bb','Gm','C7','F','Dm','C7','F'],CB=['Bb','F','Bb','F','Gm','F','C7','F'],
 SA='f4:1 a4:.5 c5:.5 f5:1.5 e5:.5 d5:1 c5:.5 bb4:.5 a4:2 g4:1 bb4:.5 d5:.5 g5:1.5 f5:.5 e5:1 d5:.5 c5:.5 c5:2 f4:1 a4:.5 c5:.5 f5:1.5 g5:.5 a5:1 g5:.5 f5:.5 e5:1 d5:1 d5:1 c5:1 bb4:1 g4:1 f5:2 c5:1 f4:1',
 SB='d5:2 f5:1 d5:1 c5:2 e5:1 c5:1 d5:2 f5:1 bb5:1 a5:2 g5:1 f5:1 g5:2 bb5:1 g5:1 f5:2 a5:1 f5:1 e5:1 f5:1 g5:1 e5:1 f5:3 r:1';
 roll(E,0,8,.15,.9);
 const body=(b0,CHs,c0)=>{for(let bar=0;bar<8;bar++){const c=CHs[bar],bb=b0+bar*4,vs=voice(c,45);
   add(E,'tbn',[[bb,.9,vs[0]],[bb+1,.9,vs[1]],[bb+2,.9,vs[0]],[bb+3,.9,vs[1]]],.55,0,.8);add(E,'sou',[[bb,.9,bassOf(c)],[bb+1.5,.4,bassOf(c,1)],[bb+2,.9,bassOf(c)],[bb+3.5,.4,bassOf(c,1)]],.9);
   pat(E,'sn','X.xxX.x.X.xxX.xx',bb,.75);pat(E,'bd','X.......X.......',bb,.8)}};
 const mel=(s,b0,full)=>{const q=seq(s,b0),CHs=s===SA?CA:CB;for(const[b,d,m]of q.n){const c=CHs[((b-b0)/4)|0],dd=d>=1.5?d-.1:d*.85;E.push({b,d:dd,i:'tpt',n:m,v:.9},{b,d:dd,i:'clr',n:m,v:.7},{b,d:dd,i:'mel',n:below(m,c),v:.55});if(full)E.push({b,d:dd,i:'flt',n:m+12,v:.55},{b,d:dd,i:'sax',n:m-12,v:.5})}};
 mel(SA,8,false);body(8,CA);
 body(40,CB);{const q=seq(SB,40);for(const[b,d,m]of q.n){const c=CB[((b-40)/4)|0];E.push({b,d:d>=1.5?d-.1:d*.9,i:'sax',n:m,v:.65},{b,d:d>=1.5?d-.1:d*.9,i:'clr',n:m,v:.5},{b,d:d>=1.5?d-.1:d*.9,i:'mel',n:below(m,c),v:.45})}
  for(let bar=0;bar<8;bar++){arp(E,'flt',CB[bar],40+bar*4,72,.35);E.push({b:40+bar*4,d:.2,i:'cy',n:2,v:.5},{b:42+bar*4,d:.2,i:'cy',n:2,v:.5})}}
 mel(SA,72,true);body(72,CA);for(let k=0;k<4;k++)E.push({b:72+k*8,d:1,i:'cy',n:0,v:.7});
 tutti(E,104,3,[['tpt',77],['clr',72],['flt',84],['sax',60],['mel',69],['tbn',46],['tbn',53],['sou',34]]);
 return mk('grand','Campus Grand March',132,E,[[8,'circle'],[72,'texas'],[104,'block']],{roar:105})};

/* (d1) original stand tune: a low-brass stomp, call and response with claps and crowd shouts (F minor, 96 bpm) */
const stomp=()=>{const E=[],F2=41,AB=44,BB=46,C3=48,EB=51;
 const low=(b,d,n,v=1)=>{E.push({b,d,i:'sou',n,v:.95*v},{b,d,i:'tbn',n:n+12,v:.8*v},{b,d:d*.9,i:'mel',n:n+24,v:.5*v})};
 const call=(b0,k)=>{if(!k)[[0,.5,F2],[.75,.25,F2],[1.5,.5,AB],[2.5,.5,BB],[3,.75,C3]].forEach(([b,d,n])=>low(b0+b,d,n));else[[0,.5,F2],[.75,.25,F2],[1.5,.5,C3],[2.5,.5,BB],[3.25,.65,AB]].forEach(([b,d,n])=>low(b0+b,d,n))};
 const clap=(b0,list)=>{for(const b of list)E.push({b:b0+b,d:.2,i:'clap',n:0,v:.9})};
 const loop=(b0,L)=>{for(let k=0;k<4;k++){const bb=b0+k*4;
   pat(E,'bd','X.....x.X.x.....',bb,.9);pat(E,'sn','....X.......X...',bb,.8);pat(E,'cy','x.x.x.x.x.x.x.x.',bb,.55,2,.25);
   if(k%2===0)call(bb,k>>1);
   else{clap(bb,k===1?[1,2,3]:[1,1.5,2,3]);E.push({b:bb+(k===1?3.5:2),d:.4,i:'shout',n:k===1?0:1,v:.9});if(k===3)E.push({b:bb+3.5,d:.4,i:'shout',n:0,v:1});
    if(L>=2){add(E,'tpt',[[bb+.5,.25,72],[bb+.75,.25,70],[bb+1,.5,68]],.8);add(E,'tpt',[[bb+2.5,.25,72],[bb+2.75,.25,70],[bb+3,.5,68]],.8)}}}};
 loop(0,0);loop(16,1);loop(32,2);
 /* breakdown: only claps and kick, then the whole band */
 for(let k=0;k<2;k++){const bb=48+k*4;pat(E,'bd','X...X...X...X...',bb,.8);clap(bb,[1,3]);clap(bb,[.5,1.5,2.5,3.5])}
 E.push({b:55.5,d:.5,i:'shout',n:2,v:1});loop(56,2);
 for(let k=0;k<4;k++)add(E,'clr',[[56+k*4+1,.5,77],[56+k*4+3,.5,80]],.5);
 tutti(E,72,3,[['sou',F2],['tbn',F2+12],['tbn',C3+12],['tpt',68],['mel',65]]);E.push({b:72.5,d:.5,i:'shout',n:0,v:1});
 return mk('stomp','Stand tune: Stomp and Answer',96,E,[[0,'longhorn'],[56,'block']],{roar:73})};

/* (d2) original stand tune: fast, bouncing, trap-flavored: 808-style sousaphone slides, hat rolls, snare rolls (D minor, 140 bpm) */
const hype=()=>{const E=[],R={Dm:[38,0],Bb:[34,-4],C:[36,-2],A7:[33,-5]},prog=['Dm','Dm','Bb','C','Dm','Dm','Bb','A7'];
 const motif=(bb,tr,v)=>{const q=seq('d5:.5 f5:.25 d5:.25 a4:.5 r:.5 g4:.5 a4:.5 r:1',bb,tr);for(const[b,d,n]of q.n){E.push({b,d:d*.8,i:'tpt',n,v},{b,d:d*.8,i:'mel',n:n-12,v:v*.7})}};
 const hats=(bb,fancy)=>{for(let k=0;k<8;k++)E.push({b:bb+k*.5,d:.05,i:'cy',n:2,v:k%2?.3:.45});if(fancy){for(let k=0;k<6;k++)E.push({b:bb+3+k/6,d:.04,i:'cy',n:2,v:.25+k*.07})}};
 for(let L=0;L<3;L++){const l0=L*32;
  for(let bar=0;bar<8;bar++){const bb=l0+bar*4,c=prog[bar],r=R[c][0];
   E.push({b:bb,d:1.5,i:'sou',n:r,x:1,g:bar%2?r-2:r,v:1},{b:bb+1.75,d:.25,i:'sou',n:r,x:1,v:.85},{b:bb+2.5,d:.75,i:'sou',n:r+(bar%4===3?7:3),x:1,v:.9});
   if(bar%2)E.push({b:bb+3.5,d:.5,i:'sou',n:r+12,x:1,v:.6});
   hats(bb,bar%2===1);E.push({b:bb+2,d:.2,i:'sn',n:1,v:1},{b:bb,d:.3,i:'bd',n:0,v:1});if(bar%2===0)E.push({b:bb+1.5,d:.3,i:'bd',n:0,v:.8});
   if(bar%4===3)roll(E,bb+3,1,.25,.95,.0833);
   if(L>=1)motif(bb,R[c][1],.8);
   if(L>=2){clap(bb);if(bar%4===0)E.push({b:bb,d:1,i:'cy',n:0,v:.7});if(bar%4===3)E.push({b:bb+3.5,d:.4,i:'shout',n:bar===7?2:0,v:1})}}}
 function clap(bb){for(const b of[2,2.5])E.push({b:bb+b,d:.2,i:'clap',n:0,v:.7})}
 tutti(E,96,3,[['sou',38],['tbn',50],['tpt',74],['mel',62]]);E.push({b:96.5,d:.5,i:'shout',n:0,v:1});
 return mk('hype','Stand tune: Bounce',140,E,[[4,'T'],[64,'block']],{roar:97})};

/* (e) original drumline cadence */
const cadence=()=>{const E=[],SN=['X.x.xxX.X.x.xxX.','X.xxX.xxX.xxX.X.','XxxxXxxxXxxxXxXx','XXxxXXxxxxxxXXXX'];
 pat(E,'sn','x...x...x...x...',0,.8);pat(E,'sn','x.x.x.x.xxxxxxxx',4,.8);
 for(let bar=2;bar<16;bar++){const bb=bar*4,sec=bar<6?0:bar<10?1:bar<14?2:3;
  pat(E,'sn',bar===15?SN[3]:SN[sec===3?2:sec],bb,.85);
  if(sec>=0)pat(E,'bd',sec===0?'X.......X.......':sec===1?'0...1...2...3...':'0.1.2.3.0.1.2.3.',bb,.8);
  if(sec>=1)pat(E,'ten',bar%2?'..3.2.1.0.......':'3.2.1.0.3.2.1.0.',bb,.8);
  if(bar%8===2||bar===14)E.push({b:bb,d:1,i:'cy',n:0,v:.8});
  if(sec>=2)for(let k=0;k<4;k++)E.push({b:bb+k,d:.05,i:'cy',n:2,v:.35})}
 E.push({b:34,d:.05,i:'cy',n:1,v:.5});
 tutti(E,64,2,[]);
 return mk('cadence','Drumline cadence',126,E,[[8,'block']],{tail:1.5})};

/* (f) touchdown sting */
const sting=()=>{const E=[];roll(E,0,1.5,.2,.95,.0833);
 add(E,'tpt',[[0,.5,67],[.5,.5,72],[1,.5,76],[1.5,1.5,79]],1);add(E,'mel',[[1.5,1.5,64]],.7);add(E,'tbn',[[1.5,1.5,60]],.8);add(E,'sou',[[1.5,1.5,36]],1);add(E,'clr',[[1.5,1.5,76]],.6);
 E.push({b:1.5,d:1.4,i:'cy',n:0,v:.9},{b:1.5,d:.3,i:'bd',n:0,v:1});for(const b of[3,3.5,4,4.5])E.push({b,d:.2,i:'clap',n:0,v:.8});E.push({b:3,d:.4,i:'shout',n:0,v:1});
 return mk('sting','Touchdown sting',140,E,[],{roar:1.5,tail:1})};

const songs=EY=>{const o={fight:fight(),grand:grand(),stomp:stomp(),hype:hype(),cadence:cadence(),sting:sting()};if(EY)o.eyes=eyes(EY);return o};

/* ----- drill ----- */
const TAU2=Math.PI*2;
const LTR={T:[[[0,16],[8,16]],[[4,16],[4,0]]],E:[[[8,16],[0,16],[0,0],[8,0]],[[0,8],[6,8]]],X:[[[0,16],[8,0]],[[0,0],[8,16]]],A:[[[0,0],[4,16],[8,0]],[[1.6,5.5],[6.4,5.5]]],S:[[[8,14],[6,16],[2,16],[0,14],[0,11],[2,9],[6,7],[8,5],[8,2],[6,0],[2,0],[0,2]]]};
const HORN=[[-27,12],[-23,8],[-17,6],[-10,5],[-4,5.5],[0,6.5],[4,5.5],[10,5],[17,6],[23,8],[27,12],[24,5],[18,1.5],[12,-.5],[7,-2],[5.8,-8],[4,-13],[3,-17],[-3,-17],[-4,-13],[-5.8,-8],[-7,-2],[-12,-.5],[-18,1.5],[-24,5]];
const sample=(lines,n)=>{const Q=lines.map(l=>l.c?l.p.concat([l.p[0]]):l.p),cum=Q.map(q=>{const c=[0];for(let i=1;i<q.length;i++)c.push(c[i-1]+Math.hypot(q[i][0]-q[i-1][0],q[i][1]-q[i-1][1]));return c}),Ls=cum.map(c=>c[c.length-1]),tot=Ls.reduce((a,b)=>a+b,0),cnt=Ls.map(L=>Math.floor(n*L/tot));
 let rem=n-cnt.reduce((a,b)=>a+b,0);const ord=Ls.map((L,i)=>[n*L/tot-cnt[i],i]).sort((a,b)=>b[0]-a[0]);for(let k=0;rem>0;k++,rem--)cnt[ord[k%ord.length][1]]++;
 const out=[];lines.forEach((l,li)=>{const q=Q[li],c=cum[li],m=cnt[li];for(let k=0;k<m;k++){const d=(l.c?k/m:(k+.5)/m)*Ls[li];let i=1;while(i<q.length-1&&c[i]<d)i++;const t=(d-c[i-1])/((c[i]-c[i-1])||1);out.push([q[i-1][0]+(q[i][0]-q[i-1][0])*t,q[i-1][1]+(q[i][1]-q[i-1][1])*t])}});return out};
const relax=(P,md=1.05,it=40)=>{for(let k=0;k<it;k++){let mv=false;for(let i=0;i<P.length;i++)for(let j=i+1;j<P.length;j++){let dx=P[j][0]-P[i][0],dy=P[j][1]-P[i][1],d=Math.hypot(dx,dy);if(d<md){if(d<1e-6){dx=1;dy=0;d=1}const s=(md-d)/2/d;P[i][0]-=dx*s;P[i][1]-=dy*s;P[j][0]+=dx*s;P[j][1]+=dy*s;mv=true}}if(!mv)break}return P};
/* shape points as [u,v]: u east (away from the west stands), v south. Letters are laid out to read from the west press box. */
const shape=(name,n)=>{let L=[];
 if(name==='T')L=[{p:[[-20,12],[20,12]]},{p:[[-20,10],[20,10]]},{p:[[-1.1,10],[-1.1,-14]]},{p:[[1.1,10],[1.1,-14]]}];
 else if(name==='texas')'TEXAS'.split('').forEach((ch,i)=>{const x0=-26+i*11;for(const st of LTR[ch])L.push({p:st.map(([x,y])=>[x0+x,y-8])})});
 else if(name==='longhorn')L=[{c:1,p:HORN.map(([x,y])=>[x,y+2.5])}];
 else if(name==='circle')L=[16,10.5,5.5].map(r=>({c:1,p:Array.from({length:48},(_,k)=>[r*Math.cos(k/48*TAU2),r*Math.sin(k/48*TAU2)])}));
 else throw new Error('shape '+name);
 return relax(sample(L,n)).map(([x,y])=>[y,x])};
const block=(n,cols,uF)=>{const o=[];for(let i=0;i<n;i++){const r=(i/cols)|0,c=i%cols,inRow=Math.min(cols,n-r*cols);o.push([uF+r*1.65,(c-(inRow-1)/2)*1.65])}return o};
const assign=(cur,tg)=>{const n=cur.length,pr=[];for(let i=0;i<n;i++)for(let j=0;j<n;j++)pr.push([(cur[i][0]-tg[j][0])**2+(cur[i][1]-tg[j][1])**2,i,j]);pr.sort((a,b)=>a[0]-b[0]);const A=new Array(n).fill(-1),used=new Array(n).fill(false);let c=0;for(const[,i,j]of pr){if(A[i]<0&&!used[j]){A[i]=j;used[j]=true;if(++c===n)break}}return A};
return{nm,seq,chord,voice,songs,shape,block,assign,sample,relax};
})();
//PURE>>

const BAND={on:false,shown:false,dist:1e9,song:null,shape:'block',gap:0,pi:0,tk:[],PL:[],SONGS:null,err:null,act:null,tick:null,play:null,stop:null,drill:null,beat:0};
Object.assign(LN,{band:`Left foot, left foot, other left foot. That is the whole job.|We rehearse at six a.m. so you can sleep at nine. You are welcome.|My uniform has forty-two buttons. I've found nine.|Please do not feed the tuba. It has opinions.|The hat is not a hat. It is a posture.|I have marched four miles on this field and ended up eight feet from where I started. That's drill.|If you see a flute roll under the bleachers, it's fine. We have more.|My instrument weighs thirty pounds. My feelings weigh more.|Eight steps every five yards. I count in my sleep.|We practice in the rain. The clarinets pretend to like it.|The snare line has a group chat. It is mostly rim shots.|Heads up, sousaphone turning. Please enjoy the view of the bell.|Someone put orange slices in my case again. Bless you, whoever you are.|I can play the whole school song and cannot find my car keys.|The drum major says 'with feeling.' I feel tired.|My mouthpiece is cold. I'm fine. I'm absolutely fine.|Every spot on the field has a number. I am number seventy-one and a half.|Valve oil is the real school spirit.|I joined for the free pizza and stayed for the key changes.|Halftime is only twelve minutes. The preparation is twelve weeks.|Do you want to hear a trombone joke? Slide on over.|Cymbals are a team sport. Clang responsibly.|The big drum has a name. We do not say it indoors.|Please don't stand on the yard lines. They are load-bearing.|My reed broke. I carry nineteen more. This is called optimism.|The guard threw a flag forty feet up and caught it. I sat down.|We play the Eyes of Texas about two hundred times a year. I could hum it asleep.|Left, right, left, hook 'em. That's in the manual. Page one.|Whoever stole my plume, it is the second best plume in the band and I forgive you.|You can pet the band director. Gently. He has a conductor's baton.|If I look serious, I'm counting. If I look worried, I'm still counting.|The tenors have four drums and zero fear.|Be kind to the piccolo. She has been shouting over everyone since 2019.|I would march anywhere for this team. Even into the Tower, with permission.`.split('|')});
function bandAct(){return BAND.act?BAND.act():null}
function bandTick(dt){if(!BAND.tick)return;try{BAND.tick(dt)}catch(e){if(!BAND.err){BAND.err=e;console.warn('band',e)}}}

if(typeof STAD!=='undefined'&&STAD.g&&typeof FC!=='undefined'){
const X=BANDX,G3=STAD.g,Ev=G3.E,Sv=G3.S2,fy=G3.fy,W=G3.W,SPD=1.85,LOOK=.8,sm=(a,b,x)=>{const t=clamp((x-a)/(b-a),0,1);return t*t*(3-2*t)};
const uvOf=(x,z)=>[(x-FC[0])*Ev[0]+(z-FC[1])*Ev[1],(x-FC[0])*Sv[0]+(z-FC[1])*Sv[1]];
const faceW=Math.atan2(-Ev[0],Ev[1]),faceE=faceW+Math.PI,angLerp=(a,b,t)=>{let d=((b-a+Math.PI)%(Math.PI*2)+Math.PI*2)%(Math.PI*2)-Math.PI;return a+d*t};
const now0=()=>performance.now()/1e3;
const O='#bf5700',Wh='#f4f1ea',GD='#e0b13a',SV='#c9ccd1',BK='#1b1b1d';
/* ----- low-poly figures: one merged geometry per instrument, instanced ----- */
const Gl=(a,b,r0,r1,col=GD,n=5)=>limb(V(a[0],a[1],a[2]),V(b[0],b[1],b[2]),r0,r1,col,n);
const arm=(P,sx,H,c)=>{const S=V(.27*sx,1.4,0),Hh=V(H[0],H[1],H[2]),Wr=S.clone().lerp(Hh,.86);P.push(limb(S,Wr,.055,.045,c,5),limb(Wr,Hh,.05,.04,'#fafafa',5))};
const hornArms=[[.1,1.37,-.4],[-.06,1.4,-.28]],ten3=[-.2,0,.2];
const KD={
 tpt:{arms:hornArms,inst:()=>[Gl([0,1.46,-.1],[0,1.43,-.88],.02,.018),Gl([0,1.43,-.94],[0,1.43,-.7],.11,.025,GD,7),[BOX(.08,.1,.07),M(0,1.38,-.33),GD]]},
 mel:{arms:hornArms,inst:()=>[Gl([0,1.46,-.1],[0,1.45,-.6],.025,.025),Gl([0,1.45,-.78],[0,1.45,-.58],.15,.04,GD,7),[BOX(.08,.1,.07),M(0,1.38,-.3),GD]]},
 tbn:{arms:[[.04,1.42,-1],[-.1,1.38,-.25]],inst:()=>[Gl([.04,1.46,-.1],[.04,1.43,-1.2],.015,.015),Gl([-.04,1.46,-.1],[-.04,1.43,-1.2],.015,.015),[BOX(.1,.02,.02),M(0,1.43,-1.2),GD],Gl([.22,1.5,-.68],[.2,1.5,-.4],.12,.03,GD,7)]},
 clr:{arms:[[.07,1.2,-.3],[.05,1,-.45]],inst:()=>[Gl([0,1.6,-.1],[0,.95,-.55],.02,.02,BK),Gl([0,.98,-.52],[0,.88,-.62],.025,.058,BK,6)]},
 flt:{arms:[[.34,1.5,-.2],[.1,1.5,-.26]],inst:()=>[Gl([.55,1.52,-.14],[-.3,1.56,-.22],.013,.013,SV,4)]},
 sax:{arms:[[.07,1.18,-.3],[-.07,1,-.3]],inst:()=>[Gl([0,1.62,-.07],[0,1.5,-.13],.012,.014),Gl([0,1.5,-.13],[0,.82,-.34],.032,.04),Gl([0,.82,-.34],[0,1.02,-.56],.05,.12,GD,7)]},
 sou:{arms:[[.3,1.25,-.4],[-.3,1.25,-.4]],inst:()=>[[new T.TorusGeometry(.42,.075,5,10),M(0,1.12,0,1,1,1,Math.PI/2,0,0),GD],Gl([.3,1.15,-.38],[.02,2.25,-.2],.05,.05),Gl([0,2.62,-1],[0,2.25,-.2],.5,.1,GD,8)]},
 snr:{arms:[[.14,1.14,-.42],[-.14,1.14,-.42]],inst:()=>[[CYL(.21,.21,.2,8),M(0,.95,-.34,1,1,1,.18),O],[CYL(.2,.2,.03,8),M(0,1.06,-.36,1,1,1,.18),Wh],Gl([.14,1.14,-.42],[.12,.99,-.58],.012,.01,Wh,4),Gl([-.14,1.14,-.42],[-.12,.99,-.58],.012,.01,Wh,4)]},
 ten:{arms:[[.22,1.15,-.4],[-.22,1.15,-.4]],inst:()=>ten3.flatMap((x,i)=>[[CYL(.12,.12,.2,6),M(x,1+(i===1?.06:0),-.33,1,1,1,.2),O],[CYL(.11,.11,.03,6),M(x,1.1+(i===1?.06:0),-.35,1,1,1,.2),Wh]])},
 bas:{arms:[[.42,1.25,-.36],[-.42,1.25,-.36]],inst:()=>[[CYL(.34,.34,.36,10),M(0,1.05,-.38,1,1,1,0,0,Math.PI/2),O],[CYL(.33,.33,.03,10),M(.19,1.05,-.38,1,1,1,0,0,Math.PI/2),Wh],[CYL(.33,.33,.03,10),M(-.19,1.05,-.38,1,1,1,0,0,Math.PI/2),Wh]]},
 cym:{arms:[[.38,1.5,-.32],[-.38,1.5,-.32]],inst:()=>[[CYL(.2,.2,.015,10),M(.38,1.5,-.32,1,1,1,0,0,Math.PI/2),GD],[CYL(.2,.2,.015,10),M(-.38,1.5,-.32,1,1,1,0,0,Math.PI/2),GD]]},
 gdA:{c:Wh,p:O,sash:O,hat:false,arms:[[.38,1.25,-.05],[.38,1.75,-.05]],inst:()=>[Gl([.4,.1,-.05],[.38,2.85,-.05],.02,.016,'#e8e2d4'),[BOX(.015,.78,1.05),M(.38,2.42,.5),O],[BOX(.017,.2,1.05),M(.38,2.42,.5),Wh]]},
 gdB:{c:O,p:Wh,sash:Wh,hat:false,arms:[[.38,1.25,-.05],[.38,1.75,-.05]],inst:()=>[Gl([.4,.1,-.05],[.38,2.85,-.05],.02,.016,'#e8e2d4'),[BOX(.015,.78,1.05),M(.38,2.42,.5),Wh],[BOX(.017,.2,1.05),M(.38,2.42,.5),O]]},
 maj:{c:Wh,p:Wh,sash:O,tall:true,plume:O,arms:[[.3,1,-.3],[-.3,1.2,-.15]],inst:()=>[Gl([.3,.95,-.3],[.36,2.5,-.42],.02,.02,GD),[new T.IcosahedronGeometry(.07,0),M(.36,2.55,-.42),GD]]},
 pus:{arms:[[.3,1.1,-.55],[-.3,1.1,-.55]],inst:()=>[]}};
const fig=k=>{const d=KD[k],c=d.c||O,p=d.p||Wh,P=[];
 for(const s of[-1,1])P.push([CYL(.082,.07,.8,5),M(.12*s,.4,0),p],[BOX(.12,.07,.27),M(.12*s,.035,-.05),'#1d1d1d']);
 P.push([CYL(.2,.17,.62,6),M(0,1.08,0,1,1,.72),c],[CYL(.22,.2,.1,6),M(0,1.42,0,1,1,.7),c],[BOX(.06,.72,.02),M(0,1.1,-.15,1,1,1,0,0,.55),d.sash||Wh],[CYL(.18,.18,.05,6),M(0,.8,0,1,1,.72),'#20201f']);
 if(d.hat!==false){const h=d.tall?1.25:1;P.push([CYL(.12,.14,.24*h,7),M(0,1.83+.12*(h-1),0),Wh],[CYL(.145,.145,.04,7),M(0,1.76,0),O],[CON(.045,.26,4),M(0,2.08+.24*(h-1),0),d.plume||Wh])}
 else P.push([new T.IcosahedronGeometry(.14,0),M(0,1.69,.03),'#3a2a1a'],[CYL(.135,.135,.03,7),M(0,1.8,0),O]);
 d.arms.forEach((H,i)=>arm(P,i?-1:1,H,c));P.push(...d.inst());return P};

/* ----- roster ----- */
const CNT=[['gdA',7],['gdB',7],['flt',10],['clr',14],['sax',8],['tpt',22],['mel',8],['tbn',12],['sou',8],['snr',6],['ten',4],['bas',5],['cym',4],['maj',3],['pus',2]],ORD=['gdA','flt','clr','sax','tpt','mel','tbn','sou','snr','ten','bas','cym'],SKIN=['#f0c8a4','#d9a27c','#b57b52','#8a5a3a','#5f3d28'];
const PL=BAND.PL;for(const[k,n]of CNT){const m=touch?Math.ceil(n/2):n;for(let i=0;i<m;i++)PL.push({k,i,u:0,v:0,su:0,sv:0,tu:0,tv:0,t0:0,dl:0,dur:1,mvd:false,face:k==='maj'?faceE:faceW,ix:0,hx:0,ph:i*.13})}
const MEM=PL.filter(p=>p.k!=='maj'&&p.k!=='pus').sort((a,b)=>{const key=p=>{const g=p.k==='gdA'||p.k==='gdB',o=ORD.indexOf(g?'gdA':p.k);return o*100+(g?p.i*2+(p.k==='gdB'?1:0):p.i)};return key(a)-key(b)}),MAJ=PL.filter(p=>p.k==='maj'),PUS=PL.filter(p=>p.k==='pus');
const COLS=touch?8:12,UF=-7.5,CART=[-19,-22];
const majT=(shape,j)=>[shape==='block'?-12.5:-17.5,(j-(MAJ.length-1)/2)*4];
const setT=(p,u,v)=>{p.u=p.su=p.tu=u;p.v=p.sv=p.tv=v};
{const B=X.block(MEM.length,COLS,UF);MEM.forEach((p,i)=>setT(p,B[i][0],B[i][1]));MAJ.forEach((p,j)=>setT(p,...majT('block',j)));PUS.forEach((p,j)=>setT(p,CART[0]+2.2,CART[1]+(j-(PUS.length-1)/2)*1.4))}
const sk=new T.Color();let rs=7;const rr=()=>(rs=(rs*16807)%2147483647)/2147483647;
const meshes={};for(const[k]of CNT){const mem=PL.filter(p=>p.k===k);mem.forEach((p,i)=>p.ix=i);const m=new T.InstancedMesh(mergeS(fig(k)),vmL,mem.length);m.frustumCulled=false;m.instanceMatrix.setUsage(T.DynamicDrawUsage);m.visible=false;scene.add(m);meshes[k]=m}
const heads=new T.InstancedMesh(mergeS([[new T.SphereGeometry(.125,6,4),M(0,1.66,0),'#ffffff']]),vmL,PL.length);heads.frustumCulled=false;heads.instanceMatrix.setUsage(T.DynamicDrawUsage);heads.visible=false;scene.add(heads);
PL.forEach((p,i)=>{p.hx=i;heads.setColorAt(i,sk.set(SKIN[(rr()*SKIN.length)|0]))});heads.instanceColor.needsUpdate=true;
/* the giant bass drum on a cart */
const cartG=new T.Group(),cartBase=new T.Mesh(mergeS([[BOX(2.9,.2,2.1),M(0,.62,0),'#3a2a1c'],[BOX(2.7,.1,.14),M(0,.78,-.9),O],[BOX(2.7,.1,.14),M(0,.78,.9),O],...[[-1.35,-.8],[1.35,-.8],[-1.35,.8],[1.35,.8]].map(([x,z])=>[CYL(.42,.42,.14,10),M(x,.42,z,1,1,1,0,0,Math.PI/2),'#222']),[BOX(.12,.7,.12),M(-.9,1.0,0),'#3a2a1c'],[BOX(.12,.7,.12),M(.9,1.0,0),'#3a2a1c']]),vmL),
 cartDrum=new T.Mesh(mergeS([[CYL(1.05,1.05,1.0,16),M(0,0,0,1,1,1,0,0,Math.PI/2),O],[CYL(1.03,1.03,.05,16),M(.52,0,0,1,1,1,0,0,Math.PI/2),Wh],[CYL(1.03,1.03,.05,16),M(-.52,0,0,1,1,1,0,0,Math.PI/2),Wh],[CYL(1.08,1.08,.08,16),M(.46,0,0,1,1,1,0,0,Math.PI/2),SV],[CYL(1.08,1.08,.08,16),M(-.46,0,0,1,1,1,0,0,Math.PI/2),SV]]),vmL);
cartDrum.position.set(0,1.95,0);cartG.add(cartBase,cartDrum);{const q=W(CART[0],CART[1]);cartG.position.set(q[0],fy,q[1]);cartG.rotation.y=-faceW}cartG.visible=false;scene.add(cartG);
/* a few band members talk through the normal chatter system */
{const pick10=[...MEM.filter((p,i)=>i%11===3),...MAJ.slice(0,1)];pick10.forEach((p,i)=>{says('band',0,fy,0,{col:'#bf5700',grp:'band'+i,hh:2.6});BAND.tk.push({p,t:talkers[talkers.length-1]})})}

/* ----- motion ----- */
const _e=new T.Euler(),_q=new T.Quaternion(),_m=new T.Matrix4(),_p=new T.Vector3(),_1=new T.Vector3(1,1,1);
const place=(p,now)=>{const s=clamp((now-p.t0-p.dl)/p.dur,0,1),e=s*s*(3-2*s);p.s=s;p.u=p.su+(p.tu-p.su)*e;p.v=p.sv+(p.tv-p.sv)*e};
const beatPos=now=>BAND.song?(now-BAND.song.t0)/BAND.song.spb:now*2;
const upd=now=>{const bt=beatPos(now),sw=Math.sin(Math.PI*bt),bob=Math.abs(sw),pl=BAND.song?1:0;
 for(const p of PL){place(p,now);const mv=p.mvd&&p.s>0&&p.s<1;let yw=p.face;
  if(mv){const du=p.tu-p.su,dv=p.tv-p.sv,hd=Math.atan2(du*Ev[0]+dv*Sv[0],-(du*Ev[1]+dv*Sv[1])),a=clamp((now-p.t0-p.dl)/.5,0,1),b=clamp((1-p.s)*p.dur/.6,0,1);yw=angLerp(p.face,hd,Math.min(a,b))}
  const w=W(p.u,p.v),st=p.k==='maj'?0:1,gd=p.k==='gdA'||p.k==='gdB';
  const y=fy+((mv||pl)&&st?bob*(mv?.075:.04):0),roll=(mv||pl)&&st?sw*(mv?.045:.025):0,pitch=mv?-.05:0;
  _e.set(pitch,-(yw+(gd&&pl?Math.sin(bt*Math.PI/2+p.ph*6)*.5:0)),roll,'YXZ');_q.setFromEuler(_e);_p.set(w[0],y,w[1]);_m.compose(_p,_q,_1);
  meshes[p.k].setMatrixAt(p.ix,_m);heads.setMatrixAt(p.hx,_m)}
 for(const k in meshes)meshes[k].instanceMatrix.needsUpdate=true;heads.instanceMatrix.needsUpdate=true;
 const hit=pl?Math.max(0,1-((bt%2+2)%2)*5):0;cartDrum.scale.setScalar(1+hit*.04);
 for(const q of BAND.tk){q.t.px=q.p.x=W(q.p.u,q.p.v)[0];q.t.pz=W(q.p.u,q.p.v)[1];q.t.y=fy}};
const start=(p,u,v,now)=>{place(p,now);p.su=p.u;p.sv=p.v;p.tu=u;p.tv=v;p.t0=now;p.dl=rnd(0,.9);const D=Math.hypot(u-p.u,v-p.v);p.mvd=D>.3;p.dur=Math.max(1.2,D/SPD)};
const go=(name,now=now0())=>{if(name===BAND.shape&&BAND.settled)return;BAND.shape=name;BAND.settled=true;
 for(const p of PL)place(p,now);
 const T0=name==='block'?X.block(MEM.length,COLS,UF):X.shape(name,MEM.length),A=name==='block'?MEM.map((_,i)=>i):X.assign(MEM.map(p=>[p.u,p.v]),T0);
 MEM.forEach((p,i)=>start(p,T0[A[i]][0],T0[A[i]][1],now));MAJ.forEach((p,j)=>start(p,...majT(name,j),now))};
BAND.go=go;

/* ----- Web Audio synth: all Web Audio, own bus, lookahead scheduling ----- */
const BA={ctx:null,bus:null,lp:null,nb:null};
const hz=m=>440*Math.pow(2,(m-69)/12);
const aInit=()=>{if(!ac)return false;if(BA.ctx===ac)return true;try{BA.ctx=ac;const c=ac.createDynamicsCompressor();c.threshold.value=-16;c.knee.value=18;c.ratio.value=5;c.attack.value=.004;c.release.value=.2;const lp=ac.createBiquadFilter();lp.type='lowpass';lp.frequency.value=9000;const bus=ac.createGain();bus.gain.value=0;bus.connect(lp);lp.connect(c);c.connect(ac.destination);BA.bus=bus;BA.lp=lp;const n=ac.sampleRate,b=ac.createBuffer(1,n,n),d=b.getChannelData(0);for(let i=0;i<n;i++)d[i]=Math.random()*2-1;BA.nb=b;return true}catch(e){BA.ctx=null;return false}};
const vol=()=>{const s=(typeof SET!=='undefined'&&SET&&SET.d&&typeof SET.d.vol==='number')?SET.d.vol:(typeof sndVol==='number'?sndVol:1);return snd?clamp(s,0,1):0};
const distGain=d=>d<18?1:Math.pow(18/d,1.15)*(1-sm(120,170,d));
const adsr=(g,t,a,pk,d,r,sus=.8)=>{const p=g.gain,h=t+Math.max(a+.01,d);p.setValueAtTime(0,t);p.linearRampToValueAtTime(pk,t+a);p.linearRampToValueAtTime(pk*sus,h);p.linearRampToValueAtTime(0,h+r);return h+r};
const osc=(o,type,f,t,end,det=0)=>{const s=ac.createOscillator();s.type=type;s.frequency.value=clamp(f,20,12000);if(det)s.detune.value=det;s.connect(o);s.start(t);s.stop(end+.02);return s};
const brass=(o,t,d,f,v,br)=>{const g=ac.createGain(),lp=ac.createBiquadFilter(),n=touch?2:3;lp.type='lowpass';lp.Q.value=1.1;const end=adsr(g,t,.03,v/n,d,.07,.85);
 lp.frequency.setValueAtTime(Math.min(f*2,6000),t);lp.frequency.linearRampToValueAtTime(Math.min(f*br,9000),t+.06);lp.frequency.linearRampToValueAtTime(Math.min(f*br*.6,6000),t+Math.max(.1,d));
 for(let k=0;k<n;k++)osc(g,'sawtooth',f,t,end,(k-(n-1)/2)*9);g.connect(lp);lp.connect(o)};
const WOOD=[[['square',1,.5],['triangle',2,.25]],[['sine',1,.8],['sine',2,.14]],[['sawtooth',1,.55],['square',1.004,.3]]],WLP=[3.4,5,2.8];
const wood=(o,t,d,f,v,kind)=>{const g=ac.createGain(),lp=ac.createBiquadFilter();lp.type='lowpass';lp.frequency.value=Math.min(f*WLP[kind],9000);const end=adsr(g,t,kind===1?.06:.03,v,d,.06,.9);
 for(const[ty,mu,a]of WOOD[kind]){const gg=ac.createGain();gg.gain.value=a;const s=osc(gg,ty,f*mu,t,end);gg.connect(g);if(d>.6){const l=ac.createOscillator(),lg=ac.createGain();l.frequency.value=5.3;lg.gain.value=7;l.connect(lg);lg.connect(s.detune);l.start(t);l.stop(end+.02)}}
 g.connect(lp);lp.connect(o)};
const bassV=(o,t,d,f,v,e)=>{const g=ac.createGain();if(e.x){const end=t+d*1.15+.05,s=ac.createOscillator();s.type='sine';s.frequency.setValueAtTime(f*1.8,t);s.frequency.exponentialRampToValueAtTime(f,t+.07);if(e.g&&e.g!==e.n){s.frequency.setValueAtTime(f,t+d*.55);s.frequency.linearRampToValueAtTime(hz(e.g),t+d)}g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v*1.2,t+.006);g.gain.linearRampToValueAtTime(v*.7,t+d*.5);g.gain.linearRampToValueAtTime(0,end);s.connect(g);s.start(t);s.stop(end+.02);g.connect(o);return}
 const lp=ac.createBiquadFilter();lp.type='lowpass';lp.frequency.value=f*3.2;const end=adsr(g,t,.015,v,d,.05,.7);osc(g,'sine',f,t,end);osc(g,'sawtooth',f,t,end,3);g.connect(lp);lp.connect(o)};
const nz=(o,t,d,type,f,q,v,a=.002)=>{const s=ac.createBufferSource(),fl=ac.createBiquadFilter(),g=ac.createGain();s.buffer=BA.nb;s.loop=true;fl.type=type;fl.frequency.value=f;fl.Q.value=q;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+a);g.gain.exponentialRampToValueAtTime(.0008,t+d);g.gain.linearRampToValueAtTime(0,t+d+.01);s.connect(fl);fl.connect(g);g.connect(o);s.start(t,Math.random()*.5);s.stop(t+d+.03)};
const thump=(o,t,d,f0,f1,v)=>{const s=ac.createOscillator(),g=ac.createGain();s.type='sine';s.frequency.setValueAtTime(f0,t);s.frequency.exponentialRampToValueAtTime(f1,t+Math.min(d,.14));g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+.003);g.gain.exponentialRampToValueAtTime(.0008,t+d);g.gain.linearRampToValueAtTime(0,t+d+.01);s.connect(g);g.connect(o);s.start(t);s.stop(t+d+.03)};
const FM=[[[650,1900],[420,2300]],[[460,900],[330,800]],[[520,900],[480,800]]];
const shout=(o,t,n,v)=>{const g=ac.createGain(),F=FM[n%3],end=t+.42;adsr(g,t,.03,v,.3,.1,.7);
 for(const[k,f0]of[[0,F[0][0]],[1,F[0][1]]]){const bp=ac.createBiquadFilter();bp.type='bandpass';bp.Q.value=5;bp.frequency.setValueAtTime(f0,t);bp.frequency.linearRampToValueAtTime(F[1][k],t+.3);const gg=ac.createGain();gg.gain.value=k?.5:1;bp.connect(gg);gg.connect(g);
  for(const f of[118,142,163,190,221]){const s=ac.createOscillator();s.type='sawtooth';s.frequency.setValueAtTime(f*(1+Math.random()*.02),t);s.frequency.linearRampToValueAtTime(f*.88,t+.34);s.connect(bp);s.start(t);s.stop(end+.05)}}
 g.connect(o);nz(o,t,.3,'bandpass',2400,1.2,v*.25,.03)};
const LV={tpt:.1,mel:.08,tbn:.1,clr:.07,flt:.06,sax:.07,sou:.2,sn:.3,ten:.28,bd:.55,cy:.2,clap:.2,shout:.2};
const TEN=[210,262,330,415,520];
const syn=(S,e,t)=>{const o=S.bus,d=Math.max(.05,e.d*S.spb),v=e.v*(LV[e.i]||.1),f=hz(e.n||60);
 switch(e.i){
 case'tpt':brass(o,t,d,f,v,6);break;case'mel':brass(o,t,d,f,v,4.2);break;case'tbn':brass(o,t,d,f,v,4.6);break;
 case'clr':wood(o,t,d,f,v,0);break;case'flt':wood(o,t,d,f,v,1);break;case'sax':wood(o,t,d,f,v,2);break;
 case'sou':bassV(o,t,d,f,v,e);break;
 case'sn':nz(o,t,e.n===1?.2:.13,'bandpass',2100,.7,v,.001);nz(o,t,.07,'highpass',6500,.5,v*.45,.001);thump(o,t,.07,200,150,v*.5);break;
 case'ten':thump(o,t,.24,TEN[e.n%5]*1.4,TEN[e.n%5],v);nz(o,t,.03,'bandpass',3200,1,v*.4,.001);break;
 case'bd':thump(o,t,.36,e.n?110+e.n*18:130,e.n?48+e.n*3:44,v);nz(o,t,.03,'lowpass',900,.8,v*.5,.001);break;
 case'cy':if(e.n===2)nz(o,t,.05,'bandpass',9000,1,v,.001);else nz(o,t,e.n===1?.35:1.1,'highpass',5500,.5,v*.5,.002);break;
 case'clap':for(let k=0;k<4;k++){const tt=t+Math.random()*.03;nz(o,tt,.05,'bandpass',1500+Math.random()*500,1.2,v*.5,.002)}nz(o,t,.08,'bandpass',900,.8,v*.3,.004);break;
 case'shout':shout(o,t,e.n,v);break}};

/* ----- songs ----- */
const songs=()=>BAND.SONGS||(BAND.SONGS=X.songs(typeof EYES!=='undefined'?EYES:null));
const LIST=[['eyes','The Eyes of Texas'],['fight','Texas Fight style (Taps march)'],['grand','Campus Grand March'],['stomp','Stand tune: Stomp and Answer'],['hype','Stand tune: Bounce'],['cadence','Drumline cadence'],['sting','Touchdown sting']];
const stopSong=(fade=.1)=>{const S=BAND.song;BAND.song=null;if(!S)return;if(S.bus&&ac){try{const a=ac.currentTime;S.bus.gain.cancelScheduledValues(a);S.bus.gain.setValueAtTime(S.bus.gain.value,a);S.bus.gain.linearRampToValueAtTime(0,a+fade);const b=S.bus;setTimeout(()=>{try{b.disconnect()}catch(e){}},fade*1000+400)}catch(e){}}};
const play=(id,o={})=>{const D=songs()[id];if(!D)return false;stopSong(.06);if(!ac)try{audio()}catch(e){}aInit();
 const n=now0();BAND.song={d:D,id,ev:D.ev,spb:60/D.bpm,t0:n+.35,i:0,di:0,bus:null,auto:!!o.auto,roared:false,end:n+.35+D.len*60/D.bpm};BAND.gap=0;return true};
BAND.play=play;BAND.stop=()=>{stopSong(.12)};BAND.drill=(name)=>{if(!BAND.song&&play('cadence'))BAND.song.d=Object.assign({},BAND.song.d,{drill:[]});go(name)};
const sched=(S,n)=>{if(!ac||!aInit())return;if(!S.bus){S.bus=ac.createGain();S.bus.gain.setValueAtTime(0,ac.currentTime);S.bus.gain.linearRampToValueAtTime(1,ac.currentTime+.05);S.bus.connect(BA.bus)}
 const off=ac.currentTime-n,la=ac.currentTime+LOOK;let c=0;const on=vol()>0;
 while(S.i<S.ev.length){const e=S.ev[S.i],ta=S.t0+e.b*S.spb+off;if(ta>la)break;S.i++;if(ta<ac.currentTime-.05||!on)continue;if(++c>120)break;try{syn(S,e,Math.max(ta,ac.currentTime+.004))}catch(err){BAND.serr=BAND.serr||err}}};
const AUTO=['eyes','fight','grand','stomp','hype','cadence'];
BAND.tick=dt=>{if(!me)return;const n=now0(),d=Math.hypot(me.x-FC[0],me.z-FC[1]);BAND.dist=d;let S=BAND.song;
 const far=d>200;if(far){if(S)stopSong(.4);if(BAND.shown){BAND.shown=false;for(const k in meshes)meshes[k].visible=false;heads.visible=false;cartG.visible=false}BAND.wasOn=STAD.on;return}
 /* game day: cycle songs by itself */
 if(STAD.on&&!BAND.wasOn){BAND.gap=2.2;BAND.pi=0}
 if(!STAD.on&&BAND.wasOn&&S&&S.auto){stopSong(.5);S=null}
 BAND.wasOn=STAD.on;
 if(S){const b=(n-S.t0)/S.spb;BAND.beat=b;while(S.di<S.d.drill.length&&b>=S.d.drill[S.di][0])go(S.d.drill[S.di++][1],n);
  if(!S.roared&&S.d.roar!==undefined&&b>=S.d.roar){S.roared=true;if(S.auto||S.id==='sting')try{roar()}catch(e){}}
  sched(S,n);if(n>S.end){stopSong(.3);BAND.gap=rnd(2,5);S=null}}
 else if(STAD.on&&d<170){BAND.gap-=dt;if(BAND.gap<=0){if(BAND.pi>0&&Math.random()<.5)play('sting',{auto:true});else{const id=AUTO[BAND.pi%AUTO.length];BAND.pi++;if(!play(id,{auto:true}))BAND.gap=5}}}
 if(BA.bus&&ac){const g=S?.9*vol()*distGain(d):0;BA.bus.gain.setTargetAtTime(g,ac.currentTime,.12);BA.lp.frequency.setTargetAtTime(clamp(9000-d*45,1400,9000),ac.currentTime,.2)}
 /* visuals: only near the player, and only when the camera can see the field */
 const near=d<160&&mode!=='title'&&!ins;let vis=false;
 if(near){_pm.multiplyMatrices(cam.projectionMatrix,cam.matrixWorldInverse);_fr.setFromProjectionMatrix(_pm);_sp.center.set(FC[0],fy+2,FC[1]);_sp.radius=44;vis=_fr.intersectsSphere(_sp)}
 if(vis!==BAND.shown){BAND.shown=vis;for(const k in meshes)meshes[k].visible=vis;heads.visible=vis;cartG.visible=vis;if(vis)BAND.acc=1}
 if(vis){BAND.acc=(BAND.acc||0)+dt;if(BAND.acc>=1/30){BAND.acc=0;upd(n)}}};
const _pm=new T.Matrix4(),_fr=new T.Frustum(),_sp=new T.Sphere();
/* The old bell version of the Eyes of Texas (called when game day starts) hands over to the band when it is near */
if(typeof eyes==='function'){const eyes0=eyes;eyes=function(){if(BAND.dist<170&&!BAND.song){BAND.pi=1;play('eyes',{auto:true})}else if(!(BAND.dist<170))eyes0()}}

/* ----- the request sheet ----- */
const ui=document.createElement('div');ui.className='sheet';ui.hidden=true;ui.style.cssText='position:fixed;z-index:60';
{const inn=document.createElement('div'),h=document.createElement('h2'),p=document.createElement('p'),mkB=(t,f)=>{const b=document.createElement('button');b.className='btn';b.textContent=t;b.onclick=f;return b},grid=()=>{const g=document.createElement('div');g.style.cssText='display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:8px';return g},lab=t=>{const l=document.createElement('p');l.style.cssText='margin:0;font-weight:800';l.textContent=t;return l};
 h.textContent='The marching band';p.textContent='Pick a tune or a drill. Please keep all feet off the white yard lines.';const sg=grid(),dg=grid(),tg=grid();
 const close=()=>{ui.hidden=true};
 for(const[id,name]of LIST)sg.append(mkB(name,()=>{close();if(play(id)){toast('Band: '+name,2.6)}}));
 for(const[sh,name]of[['T','Form a T'],['longhorn','Form a longhorn'],['circle','Form a circle'],['texas','Spell TEXAS'],['block','Back to the block']])dg.append(mkB('Drill: '+name,()=>{close();BAND.drill(sh);toast('Band: '+name,2.6)}));
 tg.append(mkB('Stop the music',()=>{close();BAND.stop()}),mkB('Close',close));
 inn.append(h,p,lab('Songs'),sg,lab('Drill'),dg,tg);ui.append(inn);ui.addEventListener('click',e=>{if(e.target===ui)close()});
 addEventListener('keydown',e=>{if(!ui.hidden&&e.key==='Escape'){close();e.stopPropagation()}},true)}
document.body.append(ui);
BAND.act=()=>{if(!BAND.shown||mode!=='play'||ins||!me)return null;const q=uvOf(me.x,me.z);if(Math.abs(q[0])>34||Math.abs(q[1])>40)return null;return['E  Request a song',()=>{ui.hidden=false;ui.querySelector('button').focus()}]};
BAND.on=true;
}
