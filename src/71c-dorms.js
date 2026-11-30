/* ---------- 71c: residence hall interiors. Runs after 70-inside.js and 38h-dorms.js.
   enterDorm(key) builds a walkable ground floor (lobby, front desk, mailroom, lounge, study lounge, laundry, dining/market/game room) and an upper residential floor (hallway, doors, two furnished doubles, floor lounge).
   Layout is parametric per hall and made up: it is NOT a survey. Uses the `ins` fields from 70-inside.js plus ins.dtick, ins.hi, ins.dorm. ---------- */
let enterDorm=()=>{},dormAct=()=>null,dormTick=()=>null;
{
LN.dorm='My roommate labeled the fridge. Even the mustard has a name.|Quiet hours start at ten. The guitar down the hall did not get the memo, but it is a nice song.|I carried a futon up seven floors and now I am a futon person.|The elevator is faster than my 8 a.m. alarm. Barely.|Free cookie at the front desk? I am not saying I live here for that. I am saying it helps.|Laundry rule: if the machine is done, your socks are nobody’s business, but I will fold them anyway.|Someone left a note on the microwave: “You are doing great. Also, wipe the plate.”|I hung string lights in my loft. Now it is a loft with ambiance.|The mailroom found my package. I found my childhood. Thanks, Mom.|If you hear a vacuum at noon, it is not a ghost. It is Gloria on the fourth floor.|My roommate and I split the room with painter’s tape. We both live on the line.|Study lounge snack rule: bring one, take one.|Who put a plant in the hallway? It is thriving. Please keep going.|The hot water was cold, then hot, then a surprise.|I made a friend on my floor by lending a phone charger. Highly recommend.|Welcome home. The wifi is slow but the people are great.|Door decorations this year are on point. Whoever made the cactus, take a bow.|I have two alarms and a roommate. The roommate is louder.|The lounge couch has seen things. Mostly naps.|Pasta night in the floor kitchen! Bring a fork and a friend.|My loft bed is so high I can see Tuesday coming.|I wore headphones to be left alone and three people said hello. Best campus ever.|Reminder: the fire drill is not a pop quiz. Take the stairs.|Someone returned my lost key with a sticky note and a smiley face. Hug that person.|I am majoring in time management and currently failing the lab.|Lend a hall mate a spoon and you have a friend for life, or at least until finals.|My mini fridge hums a little tune. I named it Fridgy Mercury.|It is cold enough for the heater to say “clunk” at 2 a.m.|Got a package, a letter, and a free sticker. Today is a good day.|If the study lounge door is closed, knock softly and bring tea.|Ask the front desk. They know everything, even where your sock went.|Waffles shaped like Texas today. I ate the panhandle first.|Be nice to the elevator. It is working very hard.|I just learned the lounge has a piano. Now it has a pianist, slightly out of tune.|Group study in the lounge at eight. Snacks provided by whoever remembers.|Move-in day taught me never to buy a rug larger than the door.|Someone drew a tiny longhorn on the whiteboard. It is better than my notes.|Slippers in the hall are a lifestyle.|My RA made a bulletin board about sleep. I fell asleep reading it. It works.|I am not lost. I am taking the scenic route to the mailroom.|Whoever fixed the printer: you are a hero. Please hold the paper, I love you.|Dorm tip: label everything, share kindly, say good morning even if it comes out as a mumble.|The microwave has a timer and a personality. Today it is popcorn.|If the hall smells like cookies, follow it. If it smells like burnt cookies, still follow it, bring water.|My plant gets more sunlight than I do. We are working on it.|Everyone on this floor is going somewhere. Mostly the dining hall.|Please do not feed the elevator. It is on a diet.|I got a hundred on the quiz. Do not tell my roommate, she is asleep and I want to dance.|Study break: five minutes of stretching, then back to the books. Stretch with me.|This building has seen thousands of students. You are the one I am happy to see today.|Good luck on your exam. I believe in you and your highlighters.'.split('|');
LN.dormDesk='Package? Name and a smile, please. The smile is optional but appreciated.|Lost key? Happens to the best of us. I have a spare and no judgment.|The elevator is on the right, the stairs are on the left, and the cookies are right here.|Visitors sign in here. Pets, only the stuffed kind.|Your roommate left you a note. It says “Hi.” Aww.|I have seen four hundred pizza deliveries today. Yours is on its way.'.split('|');
LN.dormFood='You swipe in and grab a plate. Something with cheese happens.|The waffle iron is shaped like Texas. You eat the panhandle first.|You build a salad that is half salad and half croutons. It is a good ratio.|The soft-serve machine is working today. Everyone cheers quietly.|A tray of cookies appears. The line gets friendlier.|You balance three cups of water and one banana. You are a professional.'.split('|');
LN.dormLaundry='The dryer says 4 minutes. It has said that for 20 minutes.|One sock left behind. It is now a hand puppet.|Fresh laundry smells like a new semester.|Someone folded their towels into swans. You applaud quietly.|Quarter machine broken again. Do not worry, the card reader still believes in you.'.split('|');
LN.dormBoard='Floor meeting Thursday. There will be snacks and a very short agenda.|Lost: one blue water bottle with stickers. Found: it is in the study lounge.|Hall movie night: a mystery to be announced and popcorn to be eaten.|Quiet hours are a kindness, not a suggestion.|Reminder: wipe the microwave, hug your roommate, drink some water.|Study group forming for calculus. Bring pencils and optimism.'.split('|');

const CM={},col=h=>CM[h]||(CM[h]=C(h)),hash=s=>{let h=2166136261;for(const c of s)h=Math.imul(h^c.charCodeAt(0),16777619);return h>>>0},mkR=seed=>{let s=seed>>>0||1;return()=>(s=(Math.imul(s,1664525)+1013904223)>>>0)/4294967296};
/* per-hall parameters. s = slot south of the corridor: dine (dining hall), market, game. n = rooms per side upstairs. */
const SPEC=[
 [/^Jester East/,{lab:'Jester East',tag:'JE',wall:'#ece1c9',base:'#bf5700',trim:'#8c7a5e',flo:'#d4cab5',acc:'#bf5700',n:9,fl:5,lx:16,wd:28,s:'dine',sn:'Jester City Limits',stn:['GRILL','PASTA','GARDEN','SWEETS'],kiosk:'Jester City Market',kt:'shop',game:'pool',hw:2.5,H:3.4}],
 [/^Jester West/,{lab:'Jester West',tag:'JW',wall:'#e8dfcb',base:'#8f4b1e',trim:'#7a6a50',flo:'#cfc4ae',acc:'#c8651f',n:9,fl:7,lx:16,wd:26,s:'dine',sn:'J2 Dining',stn:['HOME','PIZZA','BOWLS','BAKERY'],kiosk:'Jester Java',kt:'coffee',game:'tv',hw:2.5,H:3.4}],
 [/^San Jacinto/,{lab:'San Jacinto',tag:'SJ',wall:'#e5ddd0',base:'#1f6f7f',trim:'#6b7a80',flo:'#c9c9c0',acc:'#1f7a8c',n:8,fl:6,lx:15,wd:22,s:'game',sn:'Game Room',game:'pingpong',hw:2.3,H:3.3}],
 [/^Moore-Hill/,{lab:'Moore-Hill',tag:'MH',wall:'#efe6d3',base:'#6b8e23',trim:'#8c8a6a',flo:'#d8cfba',acc:'#7a9e3d',n:6,fl:4,lx:14,wd:18,s:'market',sn:'Snack Nook',game:'tv',hw:2.1,H:3.3}],
 [/^Brackenridge/,{lab:'Brackenridge',tag:'BR',wall:'#eadcc4',base:'#a84a32',trim:'#85654c',flo:'#cdbfa5',acc:'#a84a32',n:7,fl:5,lx:15,wd:20,s:'game',sn:'Game Room',game:'pool',hw:2.2,H:3.3}],
 [/^Roberts/,{lab:'Roberts',tag:'RO',wall:'#e9e2d2',base:'#44609a',trim:'#7b7b6b',flo:'#d0cabb',acc:'#5b6fb0',n:6,fl:3,lx:14,wd:18,s:'market',sn:'Snack Nook',game:'tv',hw:2.1,H:3.3}],
 [/^Prather/,{lab:'Prather',tag:'PR',wall:'#efe3c9',base:'#a77a12',trim:'#8a7648',flo:'#d6caa8',acc:'#c28b1e',n:6,fl:3,lx:14,wd:18,s:'game',sn:'Game Room',game:'pingpong',hw:2.1,H:3.3}],
 [/^Creekside/,{lab:'Creekside',tag:'CK',wall:'#f4f2ec',base:'#2e9f84',trim:'#aab4b0',flo:'#e0ddd4',acc:'#2e9f84',n:7,fl:3,lx:15,wd:22,s:'market',sn:'Creek Market',kiosk:'Creek Coffee',kt:'coffee',game:'tv',hw:2.3,H:3.4}],
 [/^Littlefield Dorm/,{lab:'Littlefield',tag:'LF',wall:'#efe0c3',base:'#7a3b2e',trim:'#6a4a35',flo:'#c9a27a',acc:'#b5532f',n:5,fl:3,lx:14,wd:20,s:'dine',sn:'Littlefield Patio Cafe',stn:['SOUP','SANDWICH','SALAD','PASTRY'],game:'piano',hw:2.1,H:3.5,wood:1}],
 [/^Andrews/,{lab:'Andrews',tag:'AN',wall:'#d9c6a2',base:'#5a3a24',trim:'#4a3426',flo:'#b89468',acc:'#7a2e2e',n:6,fl:4,lx:15,wd:18,s:'game',sn:'Honors Reading Room',game:'piano',hw:2.2,H:3.6,wood:1}],
 [/^Blanton Dorm/,{lab:'Blanton',tag:'BL',wall:'#dcc9a6',base:'#5a3a24',trim:'#4a3426',flo:'#b89468',acc:'#2d5a6b',n:5,fl:4,lx:15,wd:18,s:'game',sn:'Honors Reading Room',game:'piano',hw:2.2,H:3.6,wood:1}],
 [/^Carothers/,{lab:'Carothers',tag:'CA',wall:'#d6c2a0',base:'#5a3a24',trim:'#4a3426',flo:'#b38e62',acc:'#476b2d',n:6,fl:5,lx:15,wd:18,s:'game',sn:'Honors Reading Room',game:'piano',hw:2.2,H:3.6,wood:1}],
 [/^Kinsolving/,{lab:'Kinsolving',tag:'KN',wall:'#eadfc6',base:'#6a3d2a',trim:'#5c4a38',flo:'#c9ab84',acc:'#9a3f3f',n:7,fl:4,lx:15,wd:26,s:'dine',sn:'Kins Dining',stn:['ENTREES','GARDEN','DELI','DESSERT'],game:'tv',hw:2.3,H:3.5,wood:1}],
 [/^Almetris Duren/,{lab:'Duren',tag:'DU',wall:'#f5f3ee',base:'#b0482f',trim:'#a7a8a3',flo:'#e3e0d6',acc:'#d8572a',n:9,fl:6,lx:16,wd:24,s:'market',sn:'Duren Market',kiosk:'Coffee Corner',kt:'coffee',game:'pingpong',hw:2.5,H:3.4}]
];
const specFor=k=>{for(const[re,s]of SPEC)if(re.test(k))return s;return{lab:k,tag:'XX',wall:'#e9e2d2',base:'#bf5700',trim:'#8a7d62',flo:'#d0cabb',acc:'#bf5700',n:6,fl:3,lx:15,wd:20,s:'game',sn:'Game Room',game:'tv',hw:2.2,H:3.3}};
const NAMES=['Maya','Jordan','Priya','Sam','Luis','Chen','Ava','Noah','Zoe','Eli','Rosa','Ben','Kai','Nia','Omar','Lily','Theo','Ines','Raj','Cleo'];
const POST=[(g,w,h)=>{const q=g.createLinearGradient(0,0,0,h);q.addColorStop(0,'#2b2f6b');q.addColorStop(.5,'#e4572e');q.addColorStop(1,'#f4b942');g.fillStyle=q;g.fillRect(0,0,w,h);g.fillStyle='#fff3c4';g.beginPath();g.arc(w/2,h*.55,w*.24,Math.PI,0);g.fill();g.fillStyle='#2b2f6b';for(let i=0;i<5;i++)g.fillRect(0,h*.62+i*h*.07,w,h*.025)},
 (g,w,h)=>{g.fillStyle='#14213d';g.fillRect(0,0,w,h);g.fillStyle='#f1f1e6';g.beginPath();g.arc(w*.7,h*.2,w*.12,0,7);g.fill();for(const[c,y,s]of[['#3a506b',.78,1],['#274060',.9,1.3]]){g.fillStyle=c;g.beginPath();g.moveTo(0,h);g.lineTo(w*.3,h*y*.8);g.lineTo(w*.55,h);g.lineTo(w*.8,h*y*.85);g.lineTo(w,h);g.fill()}},
 (g,w,h)=>{g.fillStyle='#2a1b4d';g.fillRect(0,0,w,h);g.fillStyle='#fff';for(let i=0;i<24;i++)g.fillRect((i*37)%w,(i*53)%h,2,2);g.fillStyle='#e9a03b';g.beginPath();g.arc(w/2,h/2,w*.2,0,7);g.fill();g.strokeStyle='#f4d8a0';g.lineWidth=5;g.beginPath();g.ellipse(w/2,h/2,w*.38,w*.1,-.4,0,7);g.stroke()},
 (g,w,h)=>{g.fillStyle='#f0dfb8';g.fillRect(0,0,w,h);g.fillStyle='#f4b942';g.beginPath();g.arc(w*.25,h*.25,w*.12,0,7);g.fill();g.fillStyle='#3f7d4e';for(const[x,y,s]of[[.5,.9,1],[.75,.9,.7]]){g.fillRect(w*x-6*s,h*y-h*.5*s,12*s,h*.5*s);g.fillRect(w*x-24*s,h*y-h*.35*s,10*s,5*s);g.fillRect(w*x-24*s,h*y-h*.35*s-18*s,6*s,18*s);g.fillRect(w*x+14*s,h*y-h*.28*s,10*s,5*s);g.fillRect(w*x+18*s,h*y-h*.28*s-16*s,6*s,16*s)}g.fillStyle='#b5532f';g.fillRect(0,h*.9,w,h*.1)},
 (g,w,h)=>{g.fillStyle='#e9f1f4';g.fillRect(0,0,w,h);for(let k=0;k<6;k++){g.strokeStyle=['#1d6fa5','#2e9f84','#6ec5e9'][k%3];g.lineWidth=7;g.beginPath();for(let x=0;x<=w;x+=4){const y=h*.2+k*h*.12+Math.sin(x/w*7+k)*10;x?g.lineTo(x,y):g.moveTo(x,y)}g.stroke()}},
 (g,w,h)=>{g.fillStyle='#fff7e6';g.fillRect(0,0,w,h);const c=['#e4572e','#f4b942','#2e9f84','#2b2f6b'];for(let i=0;i<3;i++)for(let j=0;j<4;j++){g.fillStyle=c[(i+j)%4];const x=i*w/3+6,y=j*h/4+6,s=w/3-12;if((i+j)%2){g.beginPath();g.arc(x+s/2,y+s/2,s/2,0,7);g.fill()}else g.fillRect(x,y,s,s)}}];

function newCtx(sp,lvl){return{sp,lvl,G:new Geo(),segs:[],cells:[],trig:[],npcs:[],tex:[],mats:[],bubs:[],pm:{},ptex:{},sp2:3,t:0,s:null}}
function build(sp,lvl,seed){
 const X=newCtx(sp,lvl),G=X.G,R=mkR(seed+lvl*977),H=sp.H,hw=sp.hw,s=new T.Scene();X.s=s;X.R=R;
 s.background=C('#cfcabf');s.add(new T.HemisphereLight('#fffaf0','#d2c7b4',3.1));const dl=new T.DirectionalLight('#fff',.7);dl.position.set(3,9,4);s.add(dl);
 const seg=(a,b,c,d)=>X.segs.push([a,b,c,d]),block=(x0,z0,x1,z1)=>{seg(x0,z0,x1,z0);seg(x1,z0,x1,z1);seg(x1,z1,x0,z1);seg(x0,z1,x0,z0)};
 const bx=(x,y,z,w,h,d,c,r=0)=>box(G,x,y,z,w,h,d,col(c),r);
 const fx=(x,z,r,L)=>{const cs=Math.cos(r),sn=Math.sin(r);for(const[u,y,q,w,h,d,c]of L)box(G,x+u*cs-q*sn,y,z+u*sn+q*cs,w,h,d,col(c),r)};
 const flr=(x0,z0,x1,z1,c,y=.01)=>G.quad([x0,y,z0],[x0,y,z1],[x1,y,z1],[x1,y,z0],UP,col(c));
 const ceil=(x0,z0,x1,z1)=>G.quad([x0,H,z0],[x1,H,z0],[x1,H,z1],[x0,H,z1],[0,-1,0],col('#f4f1ea'));
 const checker=(x0,z0,x1,z1,c1,c2,k=1.5)=>{for(let x=x0,i=0;x<x1-.01;x+=k,i++)for(let z=z0,j=0;z<z1-.01;z+=k,j++)flr(x,z,Math.min(x+k,x1),Math.min(z+k,z1),(i+j)%2?c1:c2)};
 const wall=(x0,z0,x1,z1,gaps=[],c=sp.wall,tall=H)=>{const L=Math.hypot(x1-x0,z1-z0);if(L<.05)return;const ux=(x1-x0)/L,uz=(z1-z0)/L,r=Math.atan2(z1-z0,x1-x0);
  const run=(a,b)=>{if(b-a<.05)return;const mx=x0+ux*(a+b)/2,mz=z0+uz*(a+b)/2;bx(mx,0,mz,b-a,tall,.16,c,r);bx(mx,0,mz,b-a,.14,.2,sp.base,r);seg(x0+ux*a,z0+uz*a,x0+ux*b,z0+uz*b)};
  let t=0;for(const[g0,g1]of gaps.slice().sort((a,b)=>a[0]-b[0])){run(t,g0);const mx=x0+ux*(g0+g1)/2,mz=z0+uz*(g0+g1)/2;bx(mx,2.45,mz,g1-g0,tall-2.45,.16,c,r);for(const g of[g0,g1])bx(x0+ux*g,0,z0+uz*g,.1,2.45,.24,sp.trim,r);t=g1}run(t,L)};
 const tex=t=>{X.tex.push(t);return t},mat=m=>{X.mats.push(m);return m};
 const plate=(x,y,z,nx,nz,txt,w=1.2,bg='#15233f',fg='#fff')=>{const k=txt+bg+fg;let m=X.pm[k];if(!m)m=X.pm[k]=mat(new T.MeshBasicMaterial({map:tex(signTex(txt,bg,fg))}));const o=new T.Mesh(new T.PlaneGeometry(w,w*.1875),m);o.position.set(x,y,z);o.rotation.y=Math.atan2(nx,nz);s.add(o);return o};
 const poster=(k,x,y,z,nx,nz,w=.6,h=.8)=>{k%=POST.length;let m=X.ptex[k];if(!m)m=X.ptex[k]=mat(new T.MeshBasicMaterial({map:tex(canvas(128,170,POST[k]))}));const o=new T.Mesh(new T.PlaneGeometry(w,h),m);o.position.set(x,y,z);o.rotation.y=Math.atan2(nx,nz);s.add(o)};
 const lightMat=mat(new T.MeshBasicMaterial({color:'#fff0b0'}));
 const npc=(x,z,o,p,pool='dorm',ask)=>{const m=new T.Mesh(mergeS(folk(o)),vmL);s.add(m);const n={m,x,z,yaw:0,p,pool,say:0,b:null,ask};X.npcs.push(n);return n};
 /* furniture */
 const sofa=(x,z,r,c)=>fx(x,z,r,[[0,0,0,2.2,.45,.9,c],[0,.45,-.36,2.2,.5,.2,c],[-1.0,.45,.02,.2,.28,.78,c],[1.0,.45,.02,.2,.28,.78,c]]);
 const chair=(x,z,r,c)=>fx(x,z,r,[[0,.42,0,.46,.06,.46,c],[0,0,0,.34,.42,.34,'#3a3d42'],[0,.48,-.2,.46,.46,.05,c]]);
 const tbl=(x,z,w,d,h,c)=>{bx(x,h,z,w,.06,d,c);for(const a of[-1,1])for(const b of[-1,1])bx(x+a*(w/2-.1),0,z+b*(d/2-.1),.07,h,.07,'#3a3d42')};
 const plant=(x,z,sc=1)=>{cyl(G,x,0,z,.28*sc,.22*sc,.4*sc,col('#8a5a33'),7);cyl(G,x,.4*sc,z,.42*sc,.05,1.2*sc,col('#4d7a3a'),7)};
 const vend=(x,z,r,c)=>{fx(x,z,r,[[0,0,0,1,1.9,.8,c],[0,.4,.41,.8,1.2,.04,'#f2e6a8'],[0,.1,.41,.5,.2,.04,'#222']]);const cs=Math.cos(r),sn=Math.sin(r);block(x-.55,z-.55,x+.55,z+.55)};
 const tv=(x,z,r)=>fx(x,z,r,[[0,0,0,1.8,.5,.45,'#6b4a30'],[0,.5,.1,1.5,.85,.07,'#15161a'],[0,.58,.14,1.4,.7,.02,'#35567a']]);
 const book=(x,z,r,w=2)=>{fx(x,z,r,[[0,0,0,w,2.2,.4,'#6b4a30']]);const cs=Math.cos(r),sn=Math.sin(r);for(let i=0;i<5;i++)fx(x,z,r,[[0,.3+i*.4,.2,w-.1,.3,.03,['#bf5700','#2d3f5e','#7a2e2e','#476b2d','#c2b49a'][(i+Math.floor(w*3))%5]]])};
 const pool=(x,z,r)=>{fx(x,z,r,[[0,.65,0,3.1,.25,1.7,'#5b3a24'],[0,.88,0,2.7,.06,1.3,'#1f6b46']]);for(const a of[-1.4,1.4])for(const b of[-.7,.7])fx(x,z,r,[[a,0,b,.18,.75,.18,'#3a2418']]);for(let i=0;i<5;i++)fx(x,z,r,[[-.6+i*.25,.94,(i%2?.1:-.1),.12,.12,.12,['#e4572e','#f4b942','#2b2f6b','#111','#fff'][i]]]);block(x-1.8,z-1,x+1.8,z+1)};
 const pingpong=(x,z,r)=>{fx(x,z,r,[[0,.7,0,2.7,.05,1.5,'#2a5f9e'],[0,.75,0,.04,.15,1.5,'#f5f5f0'],[0,.74,0,2.6,.01,.04,'#f5f5f0']]);for(const a of[-1.2,1.2])for(const b of[-.6,.6])fx(x,z,r,[[a,0,b,.08,.7,.08,'#3a3d42']]);block(x-1.4,z-.8,x+1.4,z+.8)};
 const piano=(x,z,r)=>{fx(x,z,r,[[0,0,0,1.6,1.1,.7,'#1a1a1d'],[0,.9,.4,1.5,.05,.3,'#f4f1ea'],[0,1.1,-.3,1.5,.5,.1,'#1a1a1d']]);fx(x,z,r,[[0,.45,.7,.5,.45,.4,'#3a2418']]);block(x-.9,z-.5,x+.9,z+.9)};
 const wb=(x,y,z,nx,nz)=>{const r=Math.atan2(-nx,nz)+0;const o=new T.Mesh(new T.PlaneGeometry(2.4,1.2),mat(new T.MeshBasicMaterial({color:'#f6f6f2'})));o.position.set(x,y,z);o.rotation.y=Math.atan2(nx,nz);s.add(o);bx(x-nx*.02,y-.03,z-nz*.02,2.6,.05,.05,'#8a9096',Math.atan2(nz,nx)+Math.PI/2)};
 const fridge=(x,z,r)=>{fx(x,z,r,[[0,0,0,.5,.85,.5,'#eceff1'],[0,.6,.26,.46,.02,.02,'#9aa0a6'],[.15,.3,.26,.03,.18,.03,'#9aa0a6'],[0,.85,0,.45,.3,.4,'#2a2b2e']]);block(x-.3,z-.3,x+.3,z+.3)};
 const cookie=(x,y,z)=>cyl(G,x,y,z,.14,.14,.1,col('#c88a4a'),8);
 /* people helper: standing fixed or pacing */
 const SH=['#bf5700','#2d3f5e','#5b6fb0','#2e9f84','#a84a32','#f4f1ea','#7a2e2e','#c28b1e'];
 const stu=(x,z,p,o={})=>npc(x,z,{sh:SH[(R()*SH.length)|0],pt:['#2d3f5e','#3b3b42','#8a7d62','#c2b49a'][(R()*4)|0],long:R()<.5,hat:R()<.2?'cap':0,...o},p);
 const fixed=(x,z,o={},ask)=>npc(x,z,o,{fixed:[x,z]},'dorm',ask);
 const pace=(x0,z0,x1,z1,o={},w=.5)=>npc(x0,z0,o,{x0,z0,x1,z1,w:w+R()*.25,ph:R()*6},'dorm');
 const area=(x0,z0,x1,z1,name,msg)=>X.cells.push({x0,z0,x1,z1,name,msg});
 const trig=(x,z,r,label,fn)=>X.trig.push({x,z,r,label,fn});
 const say=(pool)=>()=>{const q=deal(pool);toast(q,5)};
 const roomCard=(sx,sz,nx,nz,k)=>{plate(sx,2.6,sz,nx,nz,k,1.9,sp.acc)};

 if(lvl===1){
  const lx=sp.lx,wd=sp.wd,XE=lx+wd+4,dd=19-hw,ws=11+Math.floor(R()*3),wl=9+Math.floor(R()*2),ds=11;
  X.XE=XE;X.start=[1.6,0,Math.PI/2];X.back=[XE-3.5,0,-Math.PI/2];
  ceil(-1,-17,XE+1,20);
  flr(0,-9,lx,9,sp.flo);flr(2,-16,11,-9,'#c9c3b4');flr(0,9,lx,19,'#9a8f7a');flr(lx,-hw,XE,hw,sp.flo);flr(lx,-hw-ds,lx+ws,-hw,'#8e8a7e');flr(lx+ws,-hw-ds,lx+ws+wl,-hw,'#c3c8cb');
  if(sp.s==='dine')checker(lx,hw,lx+wd,19,'#e9e2d2','#c9b48f',1.6);else flr(lx,hw,lx+wd,19,sp.s==='market'?'#e6e3dc':'#8a7f6a');
  /* walls */
  wall(0,-9,0,-1.6);wall(0,1.6,0,9);wall(0,9,0,19);seg(-.6,-1.7,-.6,1.7);
  wall(0,-9,lx,-9,[[4.5,7.5]]);wall(0,9,lx,9,[[3,9]]);
  wall(2,-16,2,-9);wall(11,-16,11,-9);wall(2,-16,11,-16);
  wall(lx,-hw-ds,lx,-hw);wall(lx,hw,lx,19);
  wall(0,19,lx+wd,19);
  const sgx=lx+wd/2;wall(lx,hw,lx+wd+4,hw,[[wd/2-3,wd/2+3]]);
  wall(lx,-hw,XE,-hw,[[ws/2-.9,ws/2+.9],[ws+wl/2-.9,ws+wl/2+.9]]);
  wall(lx,-hw-ds,lx+ws+wl,-hw-ds);wall(lx+ws,-hw-ds,lx+ws,-hw);wall(lx+ws+wl,-hw-ds,lx+ws+wl,-hw);
  wall(lx+wd,hw,lx+wd,19);wall(XE,-hw,XE,hw);
  /* entrance */
  bx(-.05,0,0,.1,2.9,3.9,'#9ec3d6');bx(0,0,0,.14,2.9,.1,'#444');plate(.12,3.0,0,1,0,'EXIT',1.1,'#7a1f1f');
  plate(.15,2.65,-5.2,1,0,sp.lab.toUpperCase(),3.6,sp.acc);
  /* front desk, key cubbies, worker, cookie jar */
  fx(9.2,-4.8,0,[[0,0,0,1.3,1.05,4.2,sp.acc],[0,1.05,0,1.5,.08,4.4,'#3a2b20']]);block(8.4,-7,10,-2.6);bx(11.3,0,-4.8,.2,2.4,4.2,'#b9b0a0');
  for(let i=0;i<8;i++)for(let j=0;j<4;j++)bx(11.18,.6+j*.4,-6.5+i*.5,.04,.3,.4,(i+j)%2?'#c8b99a':'#a89a7c');
  bx(9.3,1.14,-3.7,.4,.35,.5,'#2a2b2e');cyl(G,9.2,1.14,-5.7,.2,.2,.3,col('#d9eaf0'),8);for(let i=0;i<4;i++)cookie(9.2,1.44+i*.09,-5.7);bx(9.0,1.14,-5.7,.2,.12,.2,'#b02a2a');
  plate(11.1,2.55,-4.8,-1,0,'FRONT DESK',2.4,'#15233f');
  fixed(10.6,-4.8,{sh:sp.acc,hat:'cap',hatc:'#f4f1ea'},{label:'E  Talk to the front desk',pool:'dormDesk',x:10.6,z:-4.8});
  /* lobby seating and plants */
  sofa(4,6.2,Math.PI,'#46596b');sofa(8.5,7.2,Math.PI,'#8a5a33');tbl(6.2,3.9,1.2,.7,.4,'#6b4a30');plant(1,8);plant(lx-1,8);plant(1.2,-8);plant(lx-1.5,-8);
  vend(lx-.8,-8.1,Math.PI/2*0,'#a02323');
  poster(0,2.2,1.7,-8.88,0,1,1,1.3);poster(1,12.4,1.7,-8.88,0,1,1,1.3);
  area(0,-9,lx,9,sp.lab+' lobby','Front desk on your left, hall and dining straight ahead.');
  if(sp.kiosk){/* kiosk in the south-east corner */
   const kx=lx-4,kz=6.2;fx(kx,kz,0,[[0,0,0,3.6,1.05,.9,sp.kt==='coffee'?'#6b4a30':'#2d6a4f'],[0,1.05,0,3.8,.06,1,'#e9e2d2']]);block(kx-1.9,kz-.5,kx+1.9,kz+.5);
   if(sp.kt==='coffee'){bx(kx-1,1.11,kz,.4,.5,.4,'#c0c4c8');for(let i=0;i<4;i++)cyl(G,kx+.2+i*.3,1.11,kz,.1,.08,.18,col('#f4f1ea'),6)}else for(let i=0;i<7;i++)bx(kx-1.4+i*.45,1.11,kz,.3,.28,.3,['#e4572e','#f4b942','#2e9f84','#2b2f6b'][i%4]);
   plate(kx,2.9,kz+.2,0,-1,sp.kiosk.toUpperCase(),3.2,sp.kt==='coffee'?'#6b4a30':'#2d6a4f');
   fixed(kx,kz+1.1,{sh:sp.kt==='coffee'?'#6b4a30':'#2d6a4f',hat:'cap'},{label:sp.kt==='coffee'?'E  Order a coffee':'E  Buy a snack',pool:'dormFood',x:kx,z:kz+1.1});
   trig(kx,kz-1.4,1.8,sp.kt==='coffee'?'E  Order a coffee':'E  Buy a snack',say('dormFood'));
  }
  /* mailroom */
  {bx(6.5,0,-15.82,9,2.2,.2,'#aeb3b8');for(let i=0;i<18;i++)for(let j=0;j<6;j++)bx(2.7+i*.46,.45+j*.3,-15.68,.38,.24,.03,(i+j)%2?'#b8bcc0':'#8c9196');
   for(let i=0;i<3;i++)bx(3.1+i*.7,0,-10.6,.55,.5+(i%2)*.2,.55,'#a98557');block(2.8,-11.2,5,-10);bx(10.6,0,-13,.5,1.6,3,'#8c8f92');for(let j=0;j<4;j++)bx(10.55,.3+j*.4,-13,.4,.04,2.9,'#6a6d70');for(let j=0;j<3;j++)bx(10.55,.4+j*.4,-12.2+j*.7,.3,.3,.3,'#a98557');
   plate(6,2.8,-8.88,0,1,'MAIL AND PACKAGES',3.2,'#15233f');trig(6,-14.6,2.6,'E  Check your mailbox',say('dormDesk'));pace(3.2,-12,9,-12,{sh:'#5b6fb0',long:true},.3);area(2,-16,11,-9,'Mailroom','Packages on the right shelf. Yours is always the one on the bottom.')}
  /* lounge */
  {sofa(3,12,0,'#46596b');sofa(6.5,12,0,'#8a5a33');tbl(4.8,14,1.2,.8,.4,'#6b4a30');tv(5,17.8,Math.PI);bx(5,.2,16.3,6.2,.02,3.2,sp.acc);book(lx-1,18.7,Math.PI,2.4);plant(1,18);plant(lx-1.2,10.2);
   if(sp.game==='pool')pool(lx-4.2,14,0);else if(sp.game==='pingpong')pingpong(lx-4.2,14,0);else if(sp.game==='piano'){piano(lx-3,17.4,Math.PI);}else{sofa(lx-4.5,12,0,'#7a2e2e')}
   poster(3,.12,1.8,12,1,0,.9,1.2);poster(2,.12,1.8,15,1,0,.9,1.2);area(0,9,lx,19,sp.lab+' lounge',sp.game==='pool'?'Pool table, sofas, and a TV with a remote that is lost forever.':sp.game==='pingpong'?'Ping-pong is being played at a very high level of enthusiasm.':sp.game==='piano'?'There is a piano. Please be kind to it.':'Big TV, bigger sofa, a questionable show.');
   pace(2.5,10.4,11.5,10.4,{sh:'#7a2e2e',hat:'cap'},.35);fixed(3.3,12.9,{sh:'#2e9f84',long:true,up:1});fixed(6.5,12.9,{sh:'#c28b1e'})}
  /* study lounge */
  {const x0=lx,z0=-hw-ds;for(let i=0;i<2;i++)for(let j=0;j<3;j++){tbl(x0+3+i*4.2,z0+2.5+j*2.8,2.4,1.2,.75,'#a98557');for(const q of[-1,1]){chair(x0+3+i*4.2-.5,z0+2.5+j*2.8+q*.9,q>0?Math.PI:0,'#46596b');chair(x0+3+i*4.2+.5,z0+2.5+j*2.8+q*.9,q>0?Math.PI:0,'#46596b')}}
   wb(x0+ws/2,1.7,z0+.12,0,1);book(x0+1.2,z0+.3,0,2.2);book(x0+ws-1.4,z0+.3,0,2.2);bx(x0+.6,0,z0+9.6,.5,1.5,.5,'#c9302c');plate(x0+ws/2,2.8,-hw+.12,0,1,'STUDY LOUNGE',2.6,sp.acc);
   fixed(x0+3.5,z0+3.5,{sh:'#2d3f5e',specs:1});fixed(x0+7.7,z0+6.3,{sh:'#c9302c',long:true,specs:1});area(x0,z0,x0+ws,-hw,'Study lounge','Whispers only. Highlighters are visible everywhere.')}
  /* laundry */
  {const x0=lx+ws,z0=-hw-ds,wx=x0+wl;for(let i=0;i<5;i++){const u=x0+1.2+i*.95;fx(u,z0+.6,0,[[0,0,0,.85,1.0,.75,'#f4f6f7'],[0,.2,.4,.4,.45,.03,'#2a3a4a'],[0,.85,.4,.5,.08,.03,'#90a4ae']]);fx(u,z0+2.1,0,[[0,0,0,.85,.95,.75,'#f4f6f7'],[0,.95,0,.85,.95,.75,'#e8ecee'],[0,.2,-.4,.4,.45,.03,'#2a3a4a'],[0,1.15,-.4,.4,.45,.03,'#2a3a4a']])}
   block(x0+.7,z0+.2,x0+5.1,z0+1);block(x0+.7,z0+1.7,x0+5.1,z0+2.6);tbl(x0+wl/2,z0+6,2.8,1,.9,'#c9b48f');for(let i=0;i<3;i++)bx(x0+wl/2-.8+i*.8,.96,z0+6,.5,.3,.4,['#e4572e','#2e9f84','#f4b942'][i]);bx(x0+wl-.4,0,z0+5,.5,1.7,1.2,'#2b2f6b');bx(x0+wl/2,0,z0+9,.7,.6,.6,'#2e9f84');bx(x0+wl/2+.8,0,z0+9,.7,.4,.6,'#f4b942');
   plate(x0+wl/2,2.8,-hw+.12,0,1,'LAUNDRY',2,'#2b6a8f');trig(x0+wl/2,z0+5,2.2,'E  Check the washers',say('dormLaundry'));area(x0,z0,wx,-hw,'Laundry','It smells like fresh towels and hope.');fixed(x0+wl/2+.2,z0+7.3,{sh:'#2e9f84',long:true})}
  /* south slot: dining hall, market or game room */
  {const x0=lx,z0=hw,W=wd,dd2=dd;
   if(sp.s==='dine'){
    const st=sp.stn||['GRILL','PASTA','GARDEN','SWEETS'],sw=(W-4)/st.length,cz=16.2;
    for(let i=0;i<st.length;i++){const cx=x0+2+sw*(i+.5),cc=['#bf5700','#2e9f84','#c9302c','#2b6a8f'][i%4];fx(cx,cz,0,[[0,0,0,sw-.2,.95,1.2,'#b9bcc0'],[0,.95,.1,sw-.1,.06,1.3,'#e9e2d2'],[0,.99,-.45,sw-.6,.12,.35,cc],[0,1.5,-.55,sw-.5,.5,.03,'#bfe3f2']]);for(let k=0;k<4;k++)bx(cx-sw/2+.7+k*(sw-1.2)/3,1.11,cz-.45,.5,.1,.5,['#e4a03b','#7a9e3d','#c9302c','#8c5a2e'][(k+i)%4]);plate(cx,2.6,cz-.7,0,-1,st[i],Math.min(2.6,sw-.3),cc);fixed(cx,cz+1.3,{sh:'#f4f1ea',hat:'cap',hatc:'#f4f1ea',long:i%2});}
    block(x0+2,cz-.6,x0+W-2,cz+.6);seg(x0+2,cz-.6,x0+2,19);seg(x0+W-2,cz-.6,x0+W-2,19);bx(x0+W/2,2.3,18.9,W,1.2,.12,'#aeb3b8');
    for(let i=0;i<Math.floor((W-4)/4.4);i++)for(let j=0;j<3;j++){const tx=x0+3.6+i*4.4,tz=z0+4.2+j*3.4;if(Math.abs(tx-sgx)<2&&j===0)continue;tbl(tx,tz,1.5,1.5,.75,'#a98557');for(const[a,b,r]of[[-1.05,0,Math.PI/2],[1.05,0,-Math.PI/2],[0,-1.05,0],[0,1.05,Math.PI]])chair(tx+a,tz+b,r,['#bf5700','#2e9f84','#2b2f6b','#c28b1e'][(i+j)%4]);if((i+j)%3===0)fixed(tx-1.05,tz,{sh:SH[(i*3+j)%8],long:(i+j)%2});}
    bx(sgx-4,0,hw+1.4,.6,1.1,.5,'#8c8f92');bx(sgx-4,1.1,hw+1.4,.3,.12,.2,'#2a2b2e');plate(sgx,2.8,hw-.12,0,-1,sp.sn.toUpperCase(),4.4,sp.acc);trig(sgx,hw+2.4,2.4,'E  Swipe in and grab a plate',say('dormFood'));
    for(let i=0;i<5;i++)bx(x0+W/2-5+i*2.5,2.9,z0+8,.5,.12,.5,'#fff0b0');
    area(x0,z0,x0+W,19,sp.sn,'Trays on the left, napkins on the right, free refills on regret.');
   }else if(sp.s==='market'){
    for(let i=0;i<4;i++){fx(x0+4+i*4,z0+5,0,[[0,0,0,3,1.7,.6,'#b9bcc0']]);for(let j=0;j<4;j++)for(let k=0;k<8;k++)bx(x0+4+i*4-1.3+k*.36,.3+j*.4,z0+4.78,.28,.3,.2,['#e4572e','#f4b942','#2e9f84','#2b2f6b','#c9302c'][(i+j+k)%5]);block(x0+2.5+i*4,z0+4.6,x0+5.5+i*4,z0+5.4)}
    for(let i=0;i<3;i++){fx(x0+3+i*3.2,18.5,0,[[0,0,0,2.8,2,.8,'#cfe6ee'],[0,.2,-.42,2.6,1.5,.03,'#9ec3d6']]);block(x0+1.6+i*3.2,17.7,x0+4.4+i*3.2,19)}
    fx(x0+W-3,z0+2,0,[[0,0,0,3.2,1.05,.9,'#2d6a4f'],[0,1.05,0,3.4,.06,1,'#e9e2d2']]);block(x0+W-4.8,z0+1.5,x0+W-1.2,z0+2.6);fixed(x0+W-3,z0+3.2,{sh:'#2d6a4f',hat:'cap'},{label:'E  Buy a snack',pool:'dormFood',x:x0+W-3,z:z0+3.2});trig(x0+W-3,z0+.4,2,'E  Buy a snack',say('dormFood'));
    plate(sgx,2.8,hw-.12,0,-1,sp.sn.toUpperCase(),3.4,'#2d6a4f');area(x0,z0,x0+W,19,sp.sn,'Chips, noodles, and a cooler of cold drinks. No bad choices, only snacks.');stu(x0+8,z0+8,{x0:x0+7,z0:z0+8,x1:x0+W-5,z1:z0+8,w:.3,ph:2});}
   else{
    if(sp.game==='piano'){for(let i=0;i<3;i++)for(let j=0;j<3;j++){tbl(x0+3.5+i*5,z0+4+j*3.6,2.6,1.1,.75,'#6b4a30');chair(x0+3.5+i*5,z0+4+j*3.6+1,Math.PI,'#7a2e2e')}for(let i=0;i<3;i++)book(x0+3+i*4.5,18.7,Math.PI,3.5);piano(x0+W-2,z0+8,-Math.PI/2);fixed(x0+3.5,z0+4,{sh:'#476b2d',specs:1})}
    else{pool(x0+5,z0+5,0);pingpong(x0+5,z0+10,0);sofa(x0+W-3,z0+5,-Math.PI/2,'#46596b');sofa(x0+W-3,z0+9,-Math.PI/2,'#8a5a33');tv(x0+W-.5,z0+7,-Math.PI/2);fixed(x0+8,z0+5,{sh:'#c9302c',long:true});pace(x0+3,z0+7.6,x0+W-6,z0+7.6,{sh:'#2b2f6b',hat:'cap'},.4)}
    plate(sgx,2.8,hw-.12,0,-1,sp.sn.toUpperCase(),3.8,sp.acc);area(x0,z0,x0+W,19,sp.sn,sp.game==='piano'?'Quiet, wooden, and full of old books.':'Games, sofas, and a loud scoreboard.')}}
  /* corridor details and stairs */
  for(let x=lx+2;x<XE-1;x+=5)bx(x,H-.06,0,1.6,.05,.5,'#ffffff');plant(lx+1,-hw+.6);plant(lx+1,hw-.6);
  poster(4,lx+ws+wl+.6,1.7,-hw+.1,0,1,.9,1.2);bx(XE-1.2,0,-1.4,2.2,.2,2.8,'#8c8f92');for(let i=0;i<6;i++)bx(XE-1.3,i*.18,-1.4+0,1.6-i*.2,.18,2,'#6b6e72');bx(XE-.6,0,1.2,.1,2.6,1.6,'#8c8f92');plate(XE-.15,2.9,0,-1,0,'STAIRS AND ELEVATOR',3,'#15233f');
  trig(XE-2,0,2.2,'E  Stairs and elevator',()=>{stairMenu(1)});trig(.8,0,1.5,'E  Go outside',()=>leave());
  fixed(lx+4,-.7,{sh:'#f4f1ea',pt:'#3b3b42'});pace(lx+3,.6,XE-3,-.6,{sh:'#bf5700',long:true},.28);pace(lx+10,-.5,lx+2,.5,{sh:'#46596b'},.33);
  X.len=XE;X.spawn1=[1.6,0];
 }else{
  /* ----- residential floor ----- */
  const n=sp.n,RW=5,RD=6.8,h2=1.9,XL=4+n*RW,fl=sp.fl;X.XE=XL;X.start=[3.4,0,Math.PI/2];X.back=[3.4,0,Math.PI/2];
  ceil(-1,-9,XL+11,9);flr(0,-h2,XL,h2,sp.flo);flr(XL,-5,XL+10,5,'#9a8f7a');plate(.1,2.5,0,1,0,'STAIRS',1.4,'#15233f');
  const furn=[[-1,2],[1,2]],isF=(sd,i)=>furn.some(f=>f[0]===sd&&f[1]===i);
  const frontGaps=sd=>{const g=[];for(let i=0;i<n;i++)if(isF(sd,i))g.push([4+i*RW+RW/2-.6,4+i*RW+RW/2+.6]);return g};
  wall(0,-h2,0,h2);
  /* corridor wall pieces for x 0..4 then rooms */
  wall(0,-h2,4,-h2);wall(0,h2,4,h2);
  for(const sd of[-1,1]){const z=sd*h2;wall(4,z,XL,z,frontGaps(sd).map(g=>[g[0]-4,g[1]-4]));wall(4,sd*(h2+RD),XL,sd*(h2+RD));for(let i=0;i<=n;i++)wall(4+i*RW,z,4+i*RW,sd*(h2+RD))}
  wall(XL,-5,XL,-h2);wall(XL,h2,XL,5);wall(XL,-5,XL+10,-5);wall(XL,5,XL+10,5);wall(XL+10,-5,XL+10,5);
  let used=0;
  for(const sd of[-1,1])for(let i=0;i<n;i++){const xc=4+i*RW+RW/2,z=sd*h2,nzC=-sd,num=fl*100+i*2+(sd<0?1:2);
   const special=(sd<0&&i===n-1)?'COMMUNITY BATH':(sd>0&&i===0)?'RA':(sd<0&&i===0)?'SUPPLIES':(sd>0&&i===n-1)?'COMMUNITY BATH':null;
   if(isF(sd,i)){furnish(xc-RW/2,sd,num,i);const nm=NAMES[(i*3+(sd<0?0:5))%NAMES.length];plate(xc+.9,1.7,z+nzC*.12,0,nzC,String(num),.5,sp.acc);continue}
   bx(xc,0,z+nzC*.1,1,2.1,.1,special?'#6b4a30':['#7a5a3a','#6b4a30','#8a6a46'][i%3]);bx(xc,1.0,z+nzC*.16,.08,.05,.08,'#d6b04a');
   plate(xc,2.35,z+nzC*.14,0,nzC,special||String(num),special?1.1:.7,special?'#2b6a8f':sp.acc);
   if(!special){plate(xc,1.55,z+nzC*.16,0,nzC,NAMES[(i*7+(sd<0?2:9))%NAMES.length]+' and '+NAMES[(i*5+(sd<0?11:4))%NAMES.length],.8,['#f4b942','#9ec3d6','#e8b4b8','#b7d7a8'][(i+used++)%4],'#222');for(let k=0;k<3;k++)bx(xc-.4+k*.4,1.7+(k%2)*.2,z+nzC*.2,.16,.16,.02,['#e4572e','#2e9f84','#f4b942'][(k+i)%3],k)}
  }
  /* corridor details: water fountain, bulletin board, plants, ceiling lights, couch nook */
  bx(4+RW*Math.floor(n/2),0,-h2+.3,.5,1,.4,'#aeb3b8');bx(4+RW*Math.floor(n/2),1.0,-h2+.3,.5,.1,.4,'#c0c4c8');plate(4+RW*Math.floor(n/2),2.2,-h2+.1,0,1,'WATER',.8,'#2b6a8f');
  {const mx=4+RW*Math.floor(n/2)+2.4;bx(mx,.9,h2-.06,2.2,1.2,.05,'#6b4a30');for(let i=0;i<5;i++)bx(mx-.9+i*.45,1.1+(i%2)*.3,h2-.1,.38,.45,.02,['#f6f6f2','#f4b942','#9ec3d6','#e8b4b8','#b7d7a8'][i]);trig(mx,h2-1,2,'E  Read the bulletin board',say('dormBoard'));plate(mx,2.2,h2-.1,0,-1,'FLOOR '+fl+' BOARD',1.8,sp.acc)}
  for(let x=2;x<XL;x+=5)bx(x,H-.06,0,1.6,.05,.5,'#ffffff');plant(3.6,-h2+.6);plant(XL-.8,h2-.6);
  {bx(1.0,0,0,1.6,.2,2.4,'#8c8f92');for(let i=0;i<6;i++)bx(.9,i*.18,0,1.4-i*.16,.18,2.2,'#6b6e72')}
  trig(1.8,0,1.6,'E  Stairs and elevator',()=>stairMenu(2));
  /* floor lounge */
  sofa(XL+3,-4,0,'#46596b');sofa(XL+6.5,-4,0,'#8a5a33');tbl(XL+4.8,-2.6,1.2,.7,.4,'#6b4a30');tv(XL+4.8,4.6,Math.PI);fx(XL+9.5,0,0,[[0,0,-3,.6,.9,1.8,'#b9bcc0'],[0,.9,-3,.7,.06,2,'#e9e2d2']]);
  fx(XL+9.4,2.8,0,[[0,0,0,1,1.9,.7,'#eceff1']]);for(let i=0;i<4;i++)cookie(XL+9.4,.96+i*.09,-3);bx(XL+7.4,0,2.4,2.4,.8,1.2,'#a98557');for(const q of[-.5,.5])chair(XL+7.4+q,3.4,Math.PI,'#bf5700');
  poster(1,XL+9.88,1.8,-2,-1,0,1,1.3);plate(XL+.12,2.7,0,1,0,'FLOOR LOUNGE',2.2,sp.acc);
  area(XL,-5,XL+10,5,sp.lab+' floor '+fl+' lounge','Couch, kitchenette, and a microwave with a long history.');
  fixed(XL+2.6,-4,{sh:'#c28b1e',long:true,up:1});fixed(XL+6.1,-4,{sh:'#2e9f84'});
  for(let i=0;i<3;i++)pace(5+i*8,i%2?.6:-.6,XL-3-i*6,i%2?-.6:.6,{sh:SH[(i*3+1)%8],long:i%2===0,hat:i===2?'cap':0},.25+i*.06);
  X.len=XL;
  function furnish(x0,sd,num,i){/* one double room, cell frame: u along +x, v away from the corridor */
   const P=(u,v)=>[x0+u,sd*(h2+v)],ba=sd,ca=-sd,pc=['#f4b942','#2e9f84','#c9302c','#2b6a8f','#7a9e3d'][(i+(sd<0?0:2))%5],rg=['#7a2e2e','#2d5a6b','#476b2d','#8a5a33'][(i+(sd<0?1:3))%4];
   const B=(u,y,v,w,h,d,c)=>{const p=P(u,v);bx(p[0],y,p[1],w,h,d,c)};
   flr(x0+.1,Math.min(sd*h2,sd*(h2+RD)),x0+RW-.1,Math.max(sd*h2,sd*(h2+RD)),'#a89377',.012);
   /* rug */B(RW/2,.02,3.3,2.8,.02,2.2,rg);
   /* lofts: platform at 1.75 m, four posts, mattress, ladder; desk and fridge under */
   for(const[ux,c]of[[.9,'#8a5a33'],[RW-.9,'#6b4a30']]){for(const a of[-.5,.5])for(const b of[-1,1])B(ux+a,0,5.6+b*.98,.08,1.75,.08,c);B(ux,1.7,5.6,1.06,.07,2.1,c);B(ux,1.77,5.6,.98,.2,2.0,['#9ec3d6','#e8b4b8'][ux>2?1:0]);B(ux,1.97,6.4,.5,.12,.4,'#f4f1ea');B(ux,2.1,5.6,.98,.04,1.0,pc);B(ux-.55,.2,4.3,.05,1.5,.05,c)}
   B(.9,0,5.7,.62,.75,1.5,'#a98557');B(.9,.75,5.7,.7,.05,1.6,'#c9b48f');B(1.5,.4,5.1,.45,.07,.45,'#3a3d42');B(1.5,0,5.1,.08,.4,.08,'#555');B(.9,.8,5.95,.5,.3,.03,'#2a2b2e');
   const fp=P(RW-1.1,6.5);fridge(fp[0],fp[1],0);B(RW-1.1,.86,6.5,.4,.26,.35,'#1f1f22');B(RW-.55,0,5.6,.6,1.1,1.5,'#a98557');B(RW-.55,1.1,5.6,.7,.05,1.6,'#c9b48f');
   B(.6,0,2.2,1,.9,.5,'#8a6a46');B(RW-.6,0,2.2,1,.9,.5,'#8a6a46');B(RW/2,0,2.0,.5,.4,.5,'#2e9f84');B(RW/2+.6,0,6.5,.35,.4,.35,'#bfbfbf');
   for(let k=0;k<7;k++)B(.4+k*.62,2.7,6.55,.1,.1,.06,'#fff0b0');
   const wp=P(RW/2,RD-.05);const wn=new T.Mesh(new T.PlaneGeometry(1.6,1.3),mat(new T.MeshBasicMaterial({color:'#bfe0f5'})));wn.position.set(wp[0],1.6,wp[1]+ca*.01);wn.rotation.y=Math.atan2(0,ca);s.add(wn);
   for(let k=0;k<5;k++){const q=P(RW/2,RD-.07);bx(q[0],1.1+k*.26,q[1],1.7,.03,.04,'#f4f1ea')}
   const p1=P(.09,3.2),p2=P(RW-.09,3.3),p3=P(RW/2,RD-.12);poster((i+num)%6,p1[0],1.7,p1[1],1,0,.7,.95);poster((i+num+2)%6,p1[0],1.7,p1[1]+sd*1.1,1,0,.6,.8);poster((i+num+4)%6,p2[0],1.8,p2[1],-1,0,.8,1.05);poster((i+num+1)%6,p3[0]-1.1,1.9,p3[1],0,ca,.5,.7);poster((i+num+3)%6,p3[0]+1.1,1.9,p3[1],0,ca,.5,.7);
   const nm=P(RW/2,.1);X.cells.push({x0:x0+.2,z0:Math.min(sd*h2,sd*(h2+RD)),x1:x0+RW-.2,z1:Math.max(sd*h2,sd*(h2+RD)),name:'Room '+num,msg:'A double. Two lofts, one fridge, posters of questionable art, zero floor space.'});
   const rp=P(RW/2,3.5);if(i===2&&sd<0){fixed(rp[0]-.6,rp[1],{sh:pc,long:true,up:1})}else pace(x0+1.2,sd*(h2+2.6),x0+RW-1.2,sd*(h2+3.2),{sh:'#46596b',hat:'cap'},.3);
   const dp=P(RW/2,1);bx(dp[0]-.6,.0,dp[1],.5,.5,.5,'#c0c4c8');trig(dp[0]+.2,dp[1],1.4,'E  Look around the room',say('dorm'));
  }
 }
 /* build the shared mesh */
 const gm=mat(new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide}));s.add(new T.Mesh(G.build(),gm));
 return X}
const stairMenu=from=>{mode='card';release();const sp=ins.dorm.sp,btn=(t,f)=>[t,()=>{mode='play';f()}],B=[];if(from!==1)B.push(btn('Ground floor: lobby, mail, dining',()=>goLevel(1,true)));if(from!==2)B.push(btn('Residential floor '+sp.fl+': hallway and rooms',()=>goLevel(2,false)));B.push(['Stay here',()=>mode='play']);sheet(`<h2>Stairs and elevator</h2><p>${esc(sp.lab)}. This layout is made up, not surveyed.</p>`,B)};
const mkBubble=n=>{const D=ins.dorm.X;if(!n.b){n.b=bubble('#bf5700');scene.remove(n.b.s);D.s.add(n.b.s);D.bubs.push(n.b)}return n.b};
const goLevel=(lvl,back)=>{const d=ins.dorm;if(ins.scene)dispose();const X=build(d.sp,lvl,d.seed);d.X=X;d.lvl=lvl;ins.scene=X.s;ins.segs=X.segs;ins.cells=[];ins.n=lvl===1?1:d.sp.fl;ins.len=X.len;ins.room=null;ins.hi=d.sp.H;X.s.add(me.g);const st0=back&&lvl===1&&d.came?X.back:X.start;d.came=true;me.x=st0[0];me.z=st0[1];me.y=0;me.vy=0;me.v=0;me.yaw=camYaw=st0[2];X.cur=null;toast(lvl===1?d.sp.lab+', ground floor.':d.sp.lab+', floor '+d.sp.fl+'. Two doubles are open for visitors.',3)};
const walkNpcs=(X,dt)=>{const now=performance.now()/1000;let near=null,nd=5;for(const n of X.npcs){const p=n.p;if(p.fixed){n.x=p.fixed[0];n.z=p.fixed[1];const dx=me.x-n.x,dz=me.z-n.z;if(Math.hypot(dx,dz)<8)n.yaw=Math.atan2(dx,-dz)}else{const q=(1-Math.cos(now*p.w+p.ph||0))/2;n.x=lerp(p.x0,p.x1,q);n.z=lerp(p.z0,p.z1,q);const f=Math.sin(now*p.w+(p.ph||0))>=0?1:-1;n.yaw=Math.atan2((p.x1-p.x0)*f,-(p.z1-p.z0)*f)}
 n.m.position.set(n.x,p.fixed?0:Math.abs(Math.sin(now*4+n.x))*.03,n.z);n.m.rotation.y=-n.yaw;const d=Math.hypot(me.x-n.x,me.z-n.z);if(d<nd){nd=d;near=n}n.say-=dt;if(n.b){if(n.say<=0)n.b.s.visible=false;else{n.b.s.position.set(n.x,2.3,n.z);fitB(n.b)}}}
 X.sp2-=dt;if(near&&X.sp2<=0&&nd<5){const b=mkBubble(near);write(b,deal(near.pool));b.s.visible=true;near.say=5.5;X.sp2=6+Math.random()*3}return near};
dormTick=dt=>{if(!ins||!ins.dorm)return null;const d=ins.dorm,X=d.X,near=walkNpcs(X,dt);
 if(near&&near.ask&&Math.hypot(me.x-near.x,me.z-near.z)<2.8){const a=near.ask;return[a.label,()=>{const q=deal(a.pool);toast(q,5);const b=mkBubble(near);write(b,q);b.s.visible=true;near.say=6}]}
 for(const t of X.trig)if(Math.hypot(t.x-me.x,t.z-me.z)<t.r)return[t.label,t.fn];
 const c=X.cells.find(c=>me.x>c.x0&&me.x<c.x1&&me.z>c.z0&&me.z<c.z1);if(c&&X.cur!==c){X.cur=c;toast(c.name+'. '+c.msg,4)}else if(!c)X.cur=null;return null};
enterDorm=key=>{const dr=DORMS[key],b=dr?dr.b:(targets[key]&&targets[key].b);if(!b)return;const sp=specFor(b.name),keep=ins?ins.out:(dr?{x:dr.x+dr.nx*2.4,z:dr.z+dr.nz*2.4,y:Y(dr.x+dr.nx*2.4,dr.z+dr.nz*2.4),yaw:Math.atan2(-dr.nx,dr.nz)}:{x:me.x,z:me.z,yaw:me.yaw,y:me.y});
 if(ins)dispose();hideBubbles();st.fly=false;speedUi();
 ins={k:b.name,b,f:{},list:[1],out:keep,want:null,n:1,segs:[],cells:[],hi:sp.H,scene:null,len:60,dorm:{sp,seed:hash(b.name),X:null,lvl:1,came:false}};ins.dtick=()=>{const now=performance.now()/1000,d=ins.dorm,dt=Math.min(.1,d.t?now-d.t:.016);d.t=now;return dormTick(dt)};
 st.ride=0;me.sc.visible=false;$('mini').hidden=true;goLevel(1,false);toast(sp.lab+'. Walk in. The layout is made up; the names are real.',5)};
dormAct=()=>{if(ins)return null;let best=null,bd=4.6;for(const k in DORMS){const d=DORMS[k],q=Math.hypot(d.x+d.nx*1.2-me.x,d.z+d.nz*1.2-me.z);if(q<bd&&Math.abs(me.y-d.y)<4){bd=q;best=k}}if(!best)return null;return['E  Go inside '+DORMS[best].lab+' Hall',()=>enterDorm(best)]};
/* hooks that need no edits elsewhere: wrap insTick, dispose and spotAct (all are function declarations, so they can be rebound) */
try{const oi=insTick;insTick=function(){return ins&&ins.dtick?ins.dtick():oi()};
 const od=dispose;dispose=function(){const d=ins&&ins.dorm;if(d&&d.X){for(const t of d.X.tex)try{t.dispose()}catch{}for(const m of d.X.mats)try{m.dispose()}catch{}for(const b of d.X.bubs)try{b.tx.dispose();b.s.material.dispose()}catch{}}od()};
}catch(e){console.warn('71c hooks',e)}
try{const os=spotAct;spotAct=function(){return dormAct()||os()}}catch(e){console.warn('71c spotAct',e)}
}
