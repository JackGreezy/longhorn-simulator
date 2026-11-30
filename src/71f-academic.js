/* ---------- 71f: academic interiors. Runs after 71-capitol.js / 71c-dorms.js and before 72-rooms.js.
   One parametric generator, one profile per building, registered with CUSTOM_IN[CODE]. Uses the `ins` fields from 70-inside.js plus ins.tick, ins.hi.
   Room numbers are real (ROOMS[code]); hallway layouts follow the mapped footprint but are NOT surveyed. Sources and doubts: data-prep/interiors-academic.md ---------- */
{
/* ---- lines: general hall chatter, then one pool of 15 per discipline ---- */
LN.hall='Is this the right floor? The room numbers keep lying to me.|I have eight minutes to cross campus and a four-minute elevator line.|Do not look at me, I am reading the syllabus I should have read in August.|If you see a lost laptop charger, it is probably mine.|The hallway is the only place my phone gets signal. Do not tell anyone.|I walked into the wrong lecture and stayed for twenty minutes. It was fine.|Somebody propped the stairwell door again. Bless them.|My backpack weighs more than my GPA.|The vending machine took my dollar and gave me nothing. We are even.|I am pretty sure this corridor is longer than it was this morning.|Quick, the study room is empty. Quick. Quick.|Passing period rule: walk on the right, panic on the left.|Wait, was the exam today or Thursday?|I came to office hours and the line is out the door. Respect.|Is it Tuesday? It feels like a Tuesday.|The water fountain here is cold. That is the whole review.|I love a building with a bench every fifty feet. Thank you, architects.|My professor says to read the room. I cannot find the room.|I just want a seat near an outlet. Is that so much to ask?|Left at the poster about free pizza.|If you hear a lecture through the wall, that is free tuition.|Nobody told me the second floor was also the third floor.|I brought coffee for the exam. The coffee is the exam now.|The elevator has opinions about my floor.|Excuse me, which way is anything?|I printed the wrong file. It is a very nice file.|Be kind. Everyone in this hallway is one quiz away from a bad day.|I am not lost. I am taking the scenic route to class.|My group project has four people and one hero.|Remember to look up. The ceilings are the nice part.|Is that a class change bell or my stomach?|I think the clock in this hall runs on vibes.|Study hall is that way, procrastination is this way.|The best seat in the room is the one near the door and the exit.|I did the reading. Well, I did the title.|Somebody at the top of the stairs is eating nachos. Respect.|Grades post at five. I will be fine. I will not be fine.|Do you know where the quiet room is? I am being very loud about it.|Quick poll: lecture, or nap?|Walking slowly in front of me is a lifestyle choice, I see.|The posters on that board are better than my slides.|I only came in because it is hot out.|Free stickers by the lounge, take two.|If the door says push, I will pull. It is a gift.|One more flight and I am calling this a workout.|The room is on the left. The left is behind you.|My lab partner is at the lab. I am in the hall. We are both busy.|They changed the room again. Of course they did.|Go Horns, but also go to class.|I could use a snack, a nap, and a miracle in that order.|Never trust a building map with a smiley face on it.|My earbuds died during the one song I needed.|There is a group in the lounge solving a puzzle and they look so happy.|Hook em, then hush, please. It is finals prep.|I got here early for once. Nobody believes me.|The hallway smells like pencils and ambition.|Did you hear the one about the professor who ended class on time?|It is a good day to be on the right floor.|That is the third elevator ding and no elevator.|Hold the door. Please. I have a bagel.'.split('|');
LN.cs='My code compiles. I will not be taking questions about why.|Off by one. It is always off by one.|Have you tried turning your pointer off and on again?|The autograder says zero. The autograder is wrong. Probably.|I have been staring at this stack trace since breakfast.|There are only two hard things: naming and cache invalidation and off-by-one errors.|Pair programming means two people being confused out loud.|It works on my machine. Please admire my machine.|I wrote a recursive function and now I am recursively tired.|The Gates atrium has the best Wi-Fi and the best nap lighting.|My bug is a feature that has not met its users yet.|Binary search says the answer is somewhere in this hallway.|Heap or stack? I just want to sit.|Please do not ask me to center a div. Not today.|Remember to commit early and commit often and commit before you panic.'.split('|');
LN.chem='Please do not lick anything. Even if it says sodium.|Goggles on, folks. Style is not a safety rating.|The periodic table is my favorite poster. Fight me.|I got a ninety on the titration. The color almost matched.|Acid walks into a bar. The bartender says, you seem a little sour.|If you spill it, say so. If you smell it, say so quicker.|The fume hood is not a storage closet. It is a very clean closet.|Welch Hall has more tile than a spa and fewer towels.|Mole day is just a dessert of a holiday.|A reaction needs a spark. My reaction needs coffee.|I measured twice and still got a negative yield.|Organic chemistry is just puzzles with extra smell.|Do not trust atoms, they make up everything.|My lab notebook is a diary with unit conversions.|Wash your hands. Then wash them again for the people reading this.'.split('|');
LN.phys='Newton called. He wants his apple back.|I know the equation. I do not know the units. I cannot know the units.|The elevator is a nice closed system. I am a nice closed variable.|Math, Physics, and Astronomy walk into a tower. Gravity does the rest.|If you look at the roof tonight, there is a telescope party. Bring a sweater.|A proof is just a very long polite argument.|I did the integral. The integral did me.|Why did the physicist bring a ladder? To reach a higher energy state.|My office hours are tomorrow at the moment my last class ends.|The square root of minus one is how I feel before a test.|Entropy is the reason my backpack looks like this.|There are fifteen floors here and one of them has a nice window.|Light takes eight minutes from the Sun. The elevator takes nine.|Everything is relative except the line at the coffee cart.|Please keep your telescopes at eye level and your questions at ground level.'.split('|');
LN.bio='Cells all the way down, friend.|The neuroscience group says the hallway is a very large synapse.|My favorite organelle is the one that finishes my homework.|DNA is just a really long to-do list.|If you hear a pipette beep, it is happy.|We do science here. Mostly we label tubes.|Welcome to Hackerman, where the microscopes are better than my eyesight.|I have never met an enzyme I did not like.|Lab coat, check. Pen, check. Brain, pending.|Coffee is the real mitochondria of this building.|Sleep is a fascinating topic. I will read about it after midterms.|My plant survived finals. Biology is amazing.|Photosynthesis is just a sun-powered snack.|Do not feed the bacteria. They are not on the meal plan.|Evolution says adapt. I adapt to the front row.'.split('|');
LN.biz='Per my last email, I am in the hallway.|My startup is a spreadsheet with ambition.|I do not do small talk. I do synergy over lunch.|Time is money, and my elevator is both late and expensive.|Please hold your applause until the pitch is over.|The market is a metaphor and also a loud room on the fourth floor.|I made a five-year plan. I made a five-minute plan. The second one is working.|Career fair is Thursday. Please iron your shirt and your handshake.|The trading room has more screens than my apartment has outlets.|Margins are great. Sleep margins are not.|A case study is a story with a spreadsheet.|Net present value of this lecture: nap.|I would like to schedule a meeting about our meeting.|Everybody wants to be a founder until it is Monday.|Debits left, credits right, snacks in the middle.'.split('|');
LN.geo='Stones are just very patient students.|The cores are in the display case. Do not rap on the glass.|That is a Cretaceous joke, and also a very long one.|Plate tectonics: the slowest drama on Earth.|Please do not lick the specimens, they are older than your dorm.|Every rock has a story. Some of them are rated PG.|I am not procrastinating. I am letting sediments settle.|Fossils are just old friends who stayed still.|The best seat in a geology lecture is next to the window with the nice rocks.|Mind the gap. It is Cretaceous.|Texas has more geology than it knows what to do with.|My field notebook has more mud than ink.|Seismograph says the hallway is calm. The students say otherwise.|I like my coffee like I like my rocks. Metamorphic.|Core samples look so tidy. My desk does not.'.split('|');
LN.hum='Please read pages one to two hundred by Friday.|The footnotes are the best part. Do not tell the author.|I would like to argue with that thesis on principle.|The best study spot is the one with the oldest wood bench.|Welcome to the historic halls, where the radiators have seniority.|Somebody has underlined every line in this library book. It looks great.|My essay has a thesis, an argument, and a coffee ring.|The Tower looks so close from this window, and so far from my deadline.|Literature is a very long conversation with people who cannot reply.|Do not worry. Everyone cites the wrong page at least once.|If a lecture runs long here, the radiators do the rest.|I went to the archives for ten minutes and left three hours later.|Please speak in complete sentences and complete gratitude.|The terrazzo floor is older than my professor. Barely.|Quiet please. The portraits are trying to take notes.'.split('|');
LN.soc='Everyone in this survey is statistically significant to someone.|I coded my own feelings as qualitative data.|My p value is in a tough spot.|Please do not diagnose your friends by Thursday.|Burdine has sociology, psychology, and a wonderful amount of corridors.|I promise this study is not about how long you stand in a hallway.|The control group is at lunch.|Human behavior is fascinating and also, apparently, due Friday.|Intro to psychology is a very popular nap with citations.|Correlation is not causation, but it is a nice story.|My interview guide has more questions than I have patience.|If you ask me what I am thinking, the answer is lunch.|People watching here is peer reviewed.|Every hallway is a field site if you try.|Mind the bell curve, it has a long tail.'.split('|');
LN.edu='A good teacher is a person who can answer the question you forgot to ask.|My practicum is on Tuesdays and my nerves are on every day.|Please line up for the bathroom pass, that is how this works.|I am learning to grade. It is not as satisfying as I thought.|Sanchez Building has the best bulletin boards on campus. I will not be taking questions.|Lesson plan, snack, backup lesson plan, snack.|Wait time is a skill. I am wait-training in the hallway.|The best teachers collect stickers and a backup marker.|I do not have a fun fact. I have three.|Circle time is a lifestyle.|Do you have a pencil? Everyone says no. Then someone has two.|Differentiated instruction means I am carrying three binders.|The glue stick is the real MVP.|If a lesson goes badly, I tell myself it was a pilot.|Education is the art of planning for the question nobody asks.'.split('|');
LN.eng='My circuit works until somebody watches it.|Safety factor of two. Safety factor of two hundred when it is my grade.|The wind tunnel can wait. My lunch cannot.|Do not touch the prototype. Do not touch the other prototype either.|An engineer is somebody who solves problems you did not know you had in ways you do not understand.|Dimensional analysis saved my life and my homework.|I drew a free body diagram of my weekend.|Cockrell Hall has more stairs than it has patience.|If it is stupid and it works, it is probably in the lab.|A fillet fixes everything. Ask any weld.|Please do not drop the thing, it is the only thing.|Reactor? I hardly know her.|Chemical engineers are just cooks with unit operations.|Coffee is a liquid at room temperature and a requirement at nine.|I ran out of paper, so the napkin has to be the final design.'.split('|');
LN.aero='Lift is nice. Drag is the reason I am late.|Thrust-to-weight on this backpack is not good.|My model rocket is a very patient friend.|The wind tunnel is not for drying your hair.|Aerospace has the best bulletin board, and it is a bit above the others.|Orbits are just falling with style.|If you can read this, you are below the stall speed.|A flight plan is a polite suggestion with coordinates.|Mach one is a great speed. For a hallway, not so much.|The control surfaces are tuned. The students are untuned.|A good landing is any landing you can talk about.|Sometimes the student to professor ratio is a satellite orbit.|Please do not fold the paper plane. It is the sample.|We are rocket scientists. We still cannot find the stairs.|Reentry is just the same thing as walking into the lab late.'.split('|');
/* ---- profiles. hf: floor spacing used to find tier footprints above the main roof. H: ceiling height. RW: bay width. D: max room depth.
   big: room -> [category, seats]. Seat counts and categories are IMAGINED (rooms.json has no capacities); real room numbers are not. ---- */
const PAL={
 hist:{fl:['#cdbb98','#b8a67f'],wall:'#ebdfc3',trim:'#6b4a30',base:'#7a5a3c',ceil:'#f3ecd9',door:'#6b4a30',carp:'#8a7a62',hall:'#d6c39c'},
 mod:{fl:['#c9c5bb','#b8b4a9'],wall:'#f1eee7',trim:'#bf5700',base:'#6d6a63',ceil:'#f7f5f0',door:'#9a7a58',carp:'#5d6573',hall:'#cfcbc0'},
 lab:{fl:['#d6d1c4','#c6c0b0'],wall:'#e9e7de',trim:'#4a6a7a',base:'#6d6a63',ceil:'#f2f0e9',door:'#5f6a70',carp:'#6a6f78',hall:'#d8d3c6'}};
const PR={
GDC:{nm:'Gates Dell Complex',st:'mod',f0:1,f1:6,hf:4.8,H:3.9,RW:6.5,D:11,pool:'cs',fill:['off','off','lab','off','study'],atr:{w:20,h:14,ring:3,f0:1,top:5,bridges:2,spiral:1,pods:5},big:{'2.216':['aud',320],'1.304':['lec',130],'1.406':['lec',100],'2.402':['lec',70],'2.210':['cls',50]},tag:'CS home. The five-story atrium has bridges, a spiral stair and glass pods.'},
WEL:{nm:'Welch Hall',st:'lab',f0:1,f1:5,hf:4.3,H:3.7,RW:9,D:13,pool:'chem',fill:['lab','off','lab','off'],big:{'1.308':['lec',220],'2.224':['aud',400],'2.306':['lec',150],'3.502':['lec',140],'1.316':['lec',160],'2.246':['lec',90]},tag:'Three wings, huge lecture halls, long tiled corridors.'},
PMA:{nm:'Physics, Math, and Astronomy Building',st:'lab',f0:1,f1:16,hf:3.4,H:3.2,RW:7,D:10,pool:'phys',fill:['off','off','off','study','off'],spec:[{f:16,label:'OBSERVATORY',cat:'obs',span:3}],big:{'4.102':['aud',260],'5.102':['lec',120],'5.104':['lec',80],'5.112':['lec',70]},obs:16,tag:'Tower with lecture halls, offices up to the observatory level.'},
NHB:{nm:'Norman Hackerman Building',st:'lab',f0:1,f1:6,hf:4.6,H:3.6,RW:8,D:11,pool:'bio',fill:['lab','lab','off','study'],big:{'1.102A':['lec',110],'1.116A':['lec',70],'1.306':['cls',48]},tag:'Biology and neuroscience labs on long wings.'},
RLP:{nm:'Patton Hall',st:'mod',f0:0,f1:5,hf:3.6,H:3.5,RW:6.5,D:11,pool:'hall',fill:['off','off','study','off'],atr:{w:12,h:10,ring:3,f0:1,top:3,bridges:1,grand:1,pods:0},big:{'1.302F':['lec',90],'1.402':['lec',100],'0.102':['cls',44]},tag:'Atrium with a broad stair, classrooms in the lower level.'},
UTC:{nm:'University Teaching Center',st:'mod',f0:1,f1:4,hf:6.9,H:4.4,RW:8,D:15,pool:'hall',fill:['off','study','cls'],big:{'1.102':['aud',420],'1.104':['aud',300],'2.102A':['aud',380],'2.112A':['aud',300],'3.102':['lec',200],'3.110':['lec',180],'4.102':['lec',150],'1.116':['lec',120],'1.130':['lec',110],'3.112':['lec',120]},tag:'Big lecture rooms stacked around wide corridors.'},
JGB:{nm:'Jackson Geological Sciences Building',st:'lab',f0:1,f1:4,hf:4.2,H:3.6,RW:7,D:11,pool:'geo',fill:['lab','off','lab','off'],big:{'2.216':['lec',100],'3.116':['lec',90],'3.222':['cls',40]},tag:'Geology teaching labs and a long ground floor hall.'},
BUR:{nm:'Burdine Hall',st:'mod',f0:1,f1:5,hf:3.6,H:3.3,RW:6,D:10,pool:'soc',fill:['off','off','study','off'],big:{'106':['lec',110],'108':['lec',90],'112':['cls',50]},tag:'Social science classrooms off a long central corridor.'},
CBA:{nm:'McCombs Business Education Center',st:'mod',f0:1,f1:7,hf:3.9,H:3.6,RW:7,D:11,pool:'biz',fill:['off','study','off','cls'],atr:{w:18,h:12,ring:3,f0:1,top:4,bridges:1,grand:1,pods:0},big:{'2.564':['lec',120],'4.304':['cls',60],'5.304':['lec',90]},spec:[{f:2,label:'TRADING ROOM',cat:'trade',span:3}],tag:'Atrium gallery, case rooms, a trading room.'},
GSB:{nm:'Graduate School of Business Building',st:'mod',f0:1,f1:5,hf:4,H:3.6,RW:7,D:11,pool:'biz',fill:['off','study','off'],atr:{w:14,h:10,ring:3,f0:1,top:3,bridges:1,grand:0,pods:0},big:{'2.120':['lec',100],'3.104':['cls',60]},tag:'Graduate business classrooms around an atrium.'},
MEZ:{nm:'Mezes Hall',st:'hist',f0:0,f1:4,hf:4.6,H:3.9,RW:5.5,D:9,pool:'hum',fill:['off','off','off','study'],big:{'1.102':['lec',70],'1.104':['cls',45],'1.118':['cls',40]},tag:'Historic corridors, terrazzo, wood doors and transoms.'},
BEN:{nm:'Benedict Hall',st:'hist',f0:1,f1:4,hf:4.2,H:3.8,RW:5.5,D:9,pool:'hum',fill:['off','off','off'],big:{'1.102':['cls',50],'1.118':['cls',44]},tag:'Historic corridors, terrazzo, wood doors and transoms.'},
BAT:{nm:'Batts Hall',st:'hist',f0:1,f1:5,hf:4.2,H:3.8,RW:5.5,D:9,pool:'hum',fill:['off','off','off'],big:{'1.104':['lec',80],'5.102':['cls',40]},tag:'Historic corridors, terrazzo, wood doors and transoms.'},
PAR:{nm:'Parlin Hall',st:'hist',f0:0,f1:4,hf:4.2,H:3.8,RW:5.5,D:9,pool:'hum',fill:['off','off','off'],big:{'101':['lec',90],'201':['cls',50],'1':['cls',40]},tag:'Historic corridors, terrazzo, wood doors and transoms.'},
CAL:{nm:'Calhoun Hall',st:'hist',f0:0,f1:4,hf:3.8,H:3.7,RW:5.5,D:9,pool:'hum',fill:['off','off','off'],big:{'100':['lec',80],'200':['cls',50]},tag:'Historic corridors, terrazzo, wood doors and transoms.'},
GAR:{nm:'Garrison Hall',st:'hist',f0:0,f1:4,hf:4.6,H:3.9,RW:5.5,D:9,pool:'hum',fill:['off','off','off','study'],big:{'1.126':['lec',80],'1.122':['cls',44]},tag:'Historic corridors, terrazzo, wood doors and transoms.'},
WAG:{nm:'Waggener Hall',st:'hist',f0:0,f1:5,hf:4.2,H:3.7,RW:5.5,D:9,pool:'hum',fill:['off','off','off'],big:{'101':['lec',70],'201':['cls',44]},tag:'Historic corridors, terrazzo, wood doors and transoms.'},
SZB:{nm:'George I. Sanchez Building',st:'mod',f0:1,f1:6,hf:4.2,H:3.5,RW:6.5,D:10,pool:'edu',fill:['off','off','study','off'],big:{'1.510':['lec',80]},tag:'Education classrooms with display boards on every landing.'},
ECJ:{nm:'Ernest Cockrell, Jr. Hall',st:'lab',f0:1,f1:10,hf:4,H:3.6,RW:6.5,D:10,pool:'eng',fill:['lab','off','off','study'],big:{'1.202':['lec',110],'1.304':['lec',90]},tag:'Engineering tower with a central core and ring corridors.'},
ETC:{nm:'Engineering Teaching Center II',st:'mod',f0:1,f1:8,hf:4.8,H:3.6,RW:7,D:11,pool:'eng',fill:['study','off','lab'],big:{'1.204':['lec',120],'2.108':['lec',90]},tag:'Teaching labs and classrooms.'},
CPE:{nm:'Chemical and Petroleum Engineering Building',st:'lab',f0:1,f1:5,hf:4.6,H:3.7,RW:7.5,D:11,pool:'eng',fill:['lab','off','lab'],big:{'1.116':['lec',110],'2.202':['cls',50]},tag:'Chemical and petroleum labs and classrooms.'},
ASE:{nm:'Aerospace Engineering Building',st:'lab',f0:1,f1:6,hf:4.6,H:3.7,RW:7,D:11,pool:'aero',fill:['lab','off','off','study'],big:{'1.108':['lec',90],'2.116':['cls',50]},tag:'Aerospace labs and classrooms.'}};
for(const k in PR){PR[k].code=k;PR[k].ent=PR[k].ent??1}
/* ---- small helpers ---- */
const hash=s=>{let h=2166136261;for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619)}return h>>>0};
const RGN=seed=>{let a=seed>>>0;return()=>{a=(a+0x6D2B79F5)>>>0;let t=a;t=Math.imul(t^t>>>15,t|1);t^=t+Math.imul(t^t>>>7,t|61);return((t^t>>>14)>>>0)/4294967296}};
const rf=r=>{let m=/^B(\d+)\./.exec(r);if(m)return 0;m=/^(\d+)\./.exec(r);if(m)return+m[1];m=/^(\d+)/.exec(r);if(m){const s=m[1];return s.length<=2?0:+s[0]}return 1};
const rnum=r=>{const m=/(\d+)[A-Z]?$/.exec(r.replace(/^B?\d+\./,''));return m?+m[1]:parseInt(r)||0};
const rcmp=(a,b)=>rnum(a)-rnum(b)||a.localeCompare(b);
const flName=(pr,f)=>f===0?(pr.code==='RLP'?'Lower level':'Basement'):'Floor '+f;
const orient=ring=>{let sx=0,sy=0;for(let i=0;i<ring.length;i++){const a=ring[i],b=ring[(i+1)%ring.length],L=Math.hypot(b[0]-a[0],b[1]-a[1]),g=Math.atan2(b[1]-a[1],b[0]-a[0]);sx+=L*Math.cos(4*g);sy+=L*Math.sin(4*g)}return Math.atan2(sy,sx)/4};
const pip=(rings,u,v)=>{let c=false;for(const r of rings)for(let i=0,j=r.length-1;i<r.length;j=i++){const a=r[i],b=r[j];if((a[1]>v)!==(b[1]>v)&&u<(b[0]-a[0])*(v-a[1])/(b[1]-a[1])+a[0])c=!c}return c};
const ringsFor=(b,pr,f)=>{const fm=Math.max(1,Math.round((b.roof-b.base)/pr.hf));let rings=[b.poly].concat(b.holes||[]);
 if(f>fm&&b.tiers&&b.tiers.length){const y=b.roof+(f-fm-.5)*pr.hf;const t=b.tiers.find(q=>y>=q.y0&&y<q.y1)||b.tiers[0],r=[];for(const sh of t.s)for(const q of sh)r.push(q);if(r.length&&r[0].length>=3)rings=r}
 return rings};
const doorsOf=code=>{const L=(typeof DOORS!=='undefined'&&DOORS[code])||[],a=L.filter(d=>d[4]!=='service');return(a.length?a:L).slice(0,6)};
/* ---- layout: rasterize the footprint in its own rotated frame (1 m cells), carve atrium, split the rest into big rectangles, run a 3 m corridor
   down each rectangle, link rectangles with L-shaped corridors, cut bays on both sides, then number them ---- */
const FILL=900,HALL=1,VOID=2;
const bigRect=(m,nx,nz)=>{const h=new Int32Array(nx);let best=null,ba=0;
 for(let j=0;j<nz;j++){for(let i=0;i<nx;i++)h[i]=m[j*nx+i]?h[i]+1:0;
  const st=[];for(let i=0;i<=nx;i++){const cur=i<nx?h[i]:0;let start=i;while(st.length&&st[st.length-1][1]>=cur){const[si,sh]=st.pop();const w=i-si,a=w*sh;if(a>ba&&sh>=5&&w>=5){ba=a;best=[si,j-sh+1,i,j+1]}start=si}st.push([start,cur])}}
 return best?{i0:best[0],j0:best[1],i1:best[2],j1:best[3],area:ba}:null};
const layout=(code,f,rw)=>{
 const pr=PR[code],b=targets[code].b,rings=ringsFor(b,pr,f),th=orient(rings[0]),c=Math.cos(th),s=Math.sin(th),ox=b.cx,oz=b.cz;
 const toL=(x,z)=>[(x-ox)*c+(z-oz)*s,-(x-ox)*s+(z-oz)*c],toW=(u,v)=>[ox+u*c-v*s,oz+u*s+v*c];
 const LR=rings.map(r=>r.map(p=>toL(p[0],p[1])));let u0=1e9,u1=-1e9,v0=1e9,v1=-1e9;for(const r of LR)for(const p of r){u0=Math.min(u0,p[0]);u1=Math.max(u1,p[0]);v0=Math.min(v0,p[1]);v1=Math.max(v1,p[1])}
 const U0=Math.floor(u0)-1,V0=Math.floor(v0)-1,nx=Math.ceil(u1)-U0+2,nz=Math.ceil(v1)-V0+2,N=nx*nz,lab=new Int16Array(N),rid=new Int16Array(N).fill(-1),atrF=new Uint8Array(N);
 let ins0=0;for(let j=0;j<nz;j++)for(let i=0;i<nx;i++)if(pip(LR,U0+i+.5,V0+j+.5)){lab[j*nx+i]=-1;ins0++}
 const L={code,f,pr,b,th,c,s,ox,oz,toL,toW,U0,V0,nx,nz,lab,rid,atrF,rects:[],exts:[],hD:new Set(),vD:new Set(),rooms:[],cores:[],ins0,H:pr.H,Hat:pr.H,atr:null,pods:[]};
 const at=(i,j)=>i<0||j<0||i>=nx||j>=nz?0:lab[j*nx+i];
 /* atrium: centre on the deepest interior point */
 const A=pr.atr;if(A&&f>=A.f0&&f<=A.top){const D=new Int16Array(N);for(let k=0;k<N;k++)D[k]=lab[k]?999:0;
  for(let j=1;j<nz;j++)for(let i=1;i<nx-1;i++){const k=j*nx+i;if(D[k])D[k]=Math.min(D[k],D[k-1]+1,D[k-nx]+1,D[k-nx-1]+2,D[k-nx+1]+2)}
  for(let j=nz-2;j>=0;j--)for(let i=nx-2;i>=1;i--){const k=j*nx+i;if(D[k])D[k]=Math.min(D[k],D[k+1]+1,D[k+nx]+1,D[k+nx+1]+2,D[k+nx-1]+2)}
  let bi=0,bj=0,bd=-1;for(let j=0;j<nz;j++)for(let i=0;i<nx;i++){const d=D[j*nx+i];if(d>bd&&d<999){bd=d;bi=i;bj=j}}
  if(bd>=4){const hw=Math.min(A.w,Math.max(6,bd*2-A.ring*2))/2|0,hh=Math.min(A.h,Math.max(6,bd*2-A.ring*2))/2|0,r=A.ring,ai0=bi-hw,ai1=bi+hw,aj0=bj-hh,aj1=bj+hh;let n=0,x0=1e9,x1=-1,y0=1e9,y1=-1;
   for(let j=aj0-r;j<=aj1+r;j++)for(let i=ai0-r;i<=ai1+r;i++){if(i<0||j<0||i>=nx||j>=nz||lab[j*nx+i]!==-1)continue;const inA=i>=ai0&&i<ai1&&j>=aj0&&j<aj1;lab[j*nx+i]=inA?(f===A.f0?HALL:VOID):HALL;rid[j*nx+i]=0;if(inA){atrF[j*nx+i]=1;n++}x0=Math.min(x0,i);x1=Math.max(x1,i);y0=Math.min(y0,j);y1=Math.max(y1,j)}
   if(n>20){L.atr={i0:ai0,i1:ai1,j0:aj0,j1:aj1,ci:bi,cj:bj,n,bi0:x0,bi1:x1+1,bj0:y0,bj1:y1+1};L.Hat=(A.top-f+1)*pr.H+.5;
    /* bridges across the void on upper floors: 3 m wide, one per third of the long side */
    if(f>A.f0&&A.bridges){const wide=ai1-ai0>=aj1-aj0;for(let q=1;q<=A.bridges;q++){const t=q/(A.bridges+1);if(wide){const ci=Math.round(ai0+(ai1-ai0)*t);for(let j=aj0;j<aj1;j++)for(let i=ci-1;i<=ci+1;i++)if(i>=ai0&&i<ai1&&lab[j*nx+i]===VOID)lab[j*nx+i]=HALL}else{const cj=Math.round(aj0+(aj1-aj0)*t);for(let i=ai0;i<ai1;i++)for(let j=cj-1;j<=cj+1;j++)if(j>=aj0&&j<aj1&&lab[j*nx+i]===VOID)lab[j*nx+i]=HALL}}}}
   else{for(let k=0;k<N;k++)if(rid[k]===0){lab[k]=-1;rid[k]=-1;atrF[k]=0}}}}
 const hasP=!!L.atr;
 /* rectangles */
 const m=new Uint8Array(N);for(let k=0;k<N;k++)m[k]=lab[k]===-1&&rid[k]===-1?1:0;
 L.rects=[];if(hasP)L.rects.push({id:0,pseudo:true,i0:L.atr.bi0,i1:L.atr.bi1,j0:L.atr.bj0,j1:L.atr.bj1});
 for(let n=0;n<14;n++){const r0=bigRect(m,nx,nz);if(!r0||r0.area<60)break;const hz0=r0.i1-r0.i0>=r0.j1-r0.j0,S0=hz0?r0.j1-r0.j0:r0.i1-r0.i0,np=S0>2*pr.D+7?Math.ceil(S0/(2*pr.D+3)):1,parts=[];
  for(let q=0;q<np;q++){const a=Math.round(q*S0/np),b=Math.round((q+1)*S0/np);parts.push(hz0?{i0:r0.i0,i1:r0.i1,j0:r0.j0+a,j1:r0.j0+b}:{i0:r0.i0+a,i1:r0.i0+b,j0:r0.j0,j1:r0.j1})}
  for(const r of parts){r.id=L.rects.length;r.hz=r.i1-r.i0>=r.j1-r.j0;r.area=(r.i1-r.i0)*(r.j1-r.j0);L.rects.push(r);for(let j=r.j0;j<r.j1;j++)for(let i=r.i0;i<r.i1;i++){m[j*nx+i]=0;rid[j*nx+i]=r.id}}}
 const R=L.rects;
 /* entrance doors: find the footprint edge nearest each door, record gap cells and an inward direction */
 const dl=f===pr.ent?doorsOf(code):[],doorIn=[];
 for(const d of dl){const[du,dv]=toL(d[0],d[1]);let best=null,bd=1e9;
  const ci=Math.round(du-U0),cj=Math.round(dv-V0);
  for(let j=Math.max(1,cj-9);j<=Math.min(nz-2,cj+9);j++)for(let i=Math.max(1,ci-9);i<=Math.min(nx-2,ci+9);i++){if(lab[j*nx+i]===0)continue;for(const[di,dj]of[[-1,0],[1,0],[0,-1],[0,1]]){if(at(i+di,j+dj)!==0)continue;
    const eu=U0+i+.5+di*.5,ev=V0+j+.5+dj*.5,dd=Math.hypot(eu-du,ev-dv);if(dd<bd){bd=dd;best={i,j,di,dj}}}}
  if(best&&bd<10)doorIn.push({d,i:best.i,j:best.j,di:best.di,dj:best.dj})}
 /* choose root = rectangle nearest the first door (or the atrium) */
 const dist=(r,i,j)=>Math.hypot(Math.max(r.i0-i,0,i-r.i1+1),Math.max(r.j0-j,0,j-r.j1+1));
 let root=0;if(R.length){const p=doorIn[0]||{i:nx>>1,j:nz>>1};let bd=1e9;R.forEach((r,k)=>{const d=dist(r,p.i,p.j);if(d<bd){bd=d;root=k}})}
 /* adjacency between rectangles */
 const adj=new Map();for(let j=0;j<nz;j++)for(let i=0;i<nx;i++){const a=rid[j*nx+i];if(a<0)continue;for(const[di,dj]of[[1,0],[0,1]]){const i2=i+di,j2=j+dj;if(i2>=nx||j2>=nz)continue;const bb=rid[j2*nx+i2];if(bb<0||bb===a)continue;const k=Math.min(a,bb)*64+Math.max(a,bb);let e=adj.get(k);if(!e)adj.set(k,e=[]);e.push([i,j,i2,j2,a,bb,di])}}
 /* tree */
 const par=new Array(R.length).fill(-2),ord=[];if(R.length){par[root]=-1;ord.push(root);for(let q=0;q<ord.length;q++){const a=ord[q];for(let k=0;k<R.length;k++){if(par[k]!==-2)continue;const e=adj.get(Math.min(a,k)*64+Math.max(a,k));if(e&&e.length>=3){par[k]=a;ord.push(k)}}}}
 /* bands */
 const carve=(i,j)=>{if(i>=0&&j>=0&&i<nx&&j<nz&&lab[j*nx+i]===-1)lab[j*nx+i]=HALL};
 const ctr=r=>[(r.i0+r.i1)>>1,(r.j0+r.j1)>>1];
 for(const k of ord){const r=R[k];if(r.pseudo){r.ci=L.atr.ci;r.cj=L.atr.cj;continue}const w=r.i1-r.i0,h=r.j1-r.j0,S=r.hz?h:w;r.bs=0;
  if(S<=6){r.whole=true;for(let j=r.j0;j<r.j1;j++)for(let i=r.i0;i<r.i1;i++)carve(i,j);const q=ctr(r);r.ci=q[0];r.cj=q[1];continue}
  r.bs=S<11?0:Math.floor((S-3)/2);
  if(r.hz){const j=r.j0+r.bs;for(let jj=j;jj<j+3;jj++)for(let i=r.i0;i<r.i1;i++)carve(i,jj);r.ci=(r.i0+r.i1)>>1;r.cj=j+1}
  else{const i=r.i0+r.bs;for(let ii=i;ii<i+3;ii++)for(let j=r.j0;j<r.j1;j++)carve(ii,j);r.cj=(r.j0+r.j1)>>1;r.ci=i+1}}
 const lineH=(ia,ib,j)=>{for(let i=Math.min(ia,ib);i<=Math.max(ia,ib);i++)for(let d=-1;d<=1;d++)carve(i,j+d)},lineV=(ja,jb,i)=>{for(let j=Math.min(ja,jb);j<=Math.max(ja,jb);j++)for(let d=-1;d<=1;d++)carve(i+d,j)};
 L.entry=new Array(R.length).fill(null);
 for(const k of ord){const p=par[k];if(p<0)continue;const e=adj.get(Math.min(p,k)*64+Math.max(p,k)),q=e[e.length>>1];let[ia,ja,ib,jb,a,bb,dd]=q;
  /* make (ia,ja) belong to the parent */if(a!==p){[ia,ja,ib,jb]=[ib,jb,ia,ja]}
  const P=R[p],C=R[k];
  if(!P.pseudo){if(dd===1){lineV(P.cj,ja,P.ci);lineH(P.ci,ia,ja)}else{lineH(P.ci,ia,P.cj);lineV(P.cj,ja,ia)}}
  if(!C.pseudo){if(dd===1){lineH(ib,C.ci,jb);lineV(jb,C.cj,C.ci)}else{lineV(jb,C.cj,ib);lineH(ib,C.ci,C.cj)}}
  carve(ia,ja);carve(ib,jb);L.entry[k]=[ib,jb]}
 /* door paths: an L-shaped corridor from the door to the nearest hall cell */
 const halls=[];for(let k=0;k<N;k++)if(lab[k]===HALL)halls.push(k);
 const okLine=(ia,ja,ib,jb)=>{const i1=Math.sign(ib-ia),j1=Math.sign(jb-ja);let i=ia,j=ja;for(let n=0;n<200;n++){if(at(i,j)===0)return false;if(i===ib&&j===jb)return true;if(i!==ib)i+=i1;else j+=j1}return false};
 for(const q of doorIn){const i=q.i,j=q.j;if(at(i,j)!==HALL){let best=-1,bd=1e9;for(const k of halls){const hi2=k%nx,hj=(k/nx)|0,d=Math.abs(hi2-i)+Math.abs(hj-j);if(d<bd){bd=d;best=k}}
   if(best>=0&&bd<70){const ti=best%nx,tj=(best/nx)|0,inI=q.di!==0;/* first leg along the inward axis */
    const viaI=[i,j,ti,j,ti,tj],viaJ=[i,j,i,tj,ti,tj];const tryRoute=(r)=>okLine(r[0],r[1],r[2],r[3])&&okLine(r[2],r[3],r[4],r[5]);
    const first=inI?viaI:viaJ,second=inI?viaJ:viaI;const rt=tryRoute(first)?first:tryRoute(second)?second:null;
    if(rt){const hzFirst=rt===viaI;if(hzFirst){lineH(i,ti,j);lineV(j,tj,ti)}else{lineV(j,tj,i);lineH(i,ti,tj)}}}}}
 for(const q of doorIn){
  /* gap: three cells along the edge */
  const gi=q.i,gj=q.j;const side=q.di!==0;/* edge is vertical when the outside neighbour is to the left or right */
  for(let d=-1;d<=1;d++){const ii=gi+(side?0:d),jj=gj+(side?d:0);if(at(ii,jj)===0)continue;carve(ii,jj);if(side){const e=q.di>0?ii+1:ii;L.vD.add(jj*(nx+1)+e)}else{const e=q.dj>0?jj+1:jj;L.hD.add(e*nx+ii)}}
  const wu=U0+gi+.5,wv=V0+gj+.5,iu=-q.di*1.2,iv=-q.dj*1.2;
  L.exts.push({d:q.d,u:wu+iu,v:wv+iv,du:-q.di,dv:-q.dj,i:gi,j:gj,out:[q.d[0]+q.d[2]*2.2,q.d[1]+q.d[3]*2.2],nrm:[q.d[2],q.d[3]]})}
 /* slots */
 const slots={A:[],B:[]};let sid=0;
 const isFree=(i0,j0,i1,j1)=>{let n=0;for(let j=j0;j<j1;j++)for(let i=i0;i<i1;i++)if(lab[j*nx+i]===-1)n++;return n>=.92*(i1-i0)*(j1-j0)&&n===(i1-i0)*(j1-j0)};
 for(const k of ord){const r=R[k];if(r.pseudo||r.whole)continue;
  let dir=1;{const e=L.entry[k]||(doorIn[0]&&k===root?[doorIn[0].i,doorIn[0].j]:null);if(e){const c0=r.hz?ctr(r)[0]:ctr(r)[1],ev=r.hz?e[0]:e[1];dir=ev<=c0?1:-1}}r.dir=dir;
  const bs=r.bs,strips=[];
  if(r.hz){const jb=r.j0+bs,du=jb-r.j0,dl2=r.j1-(jb+3);if(du>=4)strips.push({hz:1,sgn:-1,e:jb,a0:r.i0,a1:r.i1,d:Math.min(du,pr.D)});if(dl2>=4)strips.push({hz:1,sgn:1,e:jb+3,a0:r.i0,a1:r.i1,d:Math.min(dl2,pr.D)})}
  else{const ib=r.i0+bs,du=ib-r.i0,dl2=r.i1-(ib+3);if(du>=4)strips.push({hz:0,sgn:-1,e:ib,a0:r.j0,a1:r.j1,d:Math.min(du,pr.D)});if(dl2>=4)strips.push({hz:0,sgn:1,e:ib+3,a0:r.j0,a1:r.j1,d:Math.min(dl2,pr.D)})}
  for(const st of strips){const len=st.a1-st.a0,n=Math.floor(len/rw);if(n<1)continue;const list=[];
   for(let q=0;q<n;q++){const a0=st.a0+Math.round(q*len/n),a1=st.a0+Math.round((q+1)*len/n);let i0,i1,j0,j1;
    if(st.hz){i0=a0;i1=a1;j0=st.sgn<0?st.e-st.d:st.e;j1=j0+st.d}else{j0=a0;j1=a1;i0=st.sgn<0?st.e-st.d:st.e;i1=i0+st.d}
    if(a1-a0<3||!isFree(i0,j0,i1,j1))continue;const mid=(a0+a1)>>1;let ok=false,dc=[];
    /* door: two cells on the corridor side, both must face a hall cell */
    if(st.hz){const ja=st.sgn<0?st.e:st.e-1;ok=at(mid-1,ja)===HALL&&at(mid,ja)===HALL;dc=[mid-1,mid]}else{const ia=st.sgn<0?st.e:st.e-1;ok=at(ia,mid-1)===HALL&&at(ia,mid)===HALL;dc=[mid-1,mid]}
    if(!ok)continue;list.push({i0,i1,j0,j1,hz:st.hz,sgn:st.sgn,e:st.e,a0,a1,mid,dc,d:st.d,strip:sid,rect:k})}
   sid++;if(dir<0)list.reverse();list.forEach((o,q)=>{o.si=q;const c2=st.hz?dir*st.sgn:-dir*st.sgn;o.par=c2>0?'A':'B';slots[o.par].push(o)})}}
 L.slots=slots;L.ord=ord;L.root=root;L.doorIn=doorIn;
 return L};
/* ---- numbering: real rooms first (odd on side A, even on side B, in number order), invented neighbours fill the gaps ---- */
const AP={aud:.95,lec:1.2,cls:1.7,sem:2.4,lab:2.6,study:2.6,off:9,trade:2.2,obs:3};
const catOf=(pr,r)=>{const g=pr.big[r];if(g)return g;const h=hash(pr.code+r)%10;return h<2?['sem',10+hash(r)%8]:h<9?['cls',26+hash(r+'x')%22]:['lec',64+hash(r+'y')%36]};
const contig=(arr,st,n)=>{for(let q=1;q<n;q++){const a=arr[st+q-1],b=arr[st+q];if(!a||!b||a.strip!==b.strip||!(a.a1===b.a0||a.a0===b.a1))return false}return true};
const place=(arr,sp)=>{const n=arr.length,m=sp.length;let rem=sp.reduce((a,b)=>a+b,0),cur=0;const out=[];if(rem>n)return null;
 for(let i=0;i<m;i++){let st=Math.max(cur,Math.min(Math.round((i+.5)*n/m-sp[i]/2),n-rem));while(st+sp[i]<=n&&!contig(arr,st,sp[i]))st++;if(st+sp[i]>n)return null;out.push(st);cur=st+sp[i];rem-=sp[i]}return out};
const assign=(L,spill)=>{const{pr,f,code}=L,reals=(typeof ROOMS!=='undefined'&&ROOMS[code]||[]).filter(r=>rf(r)===f).sort(rcmp),A=L.slots.A.slice(),B=L.slots.B.slice(),used=new Set(reals),rooms=[];
 const mkCore=(s,kind,label)=>{if(!s||s.used)return;rooms.push({name:label,kind,core:true,cat:'core',sl:[s],par:s.par,real:false});s.used=true};
 const nA=A.length,nB=B.length,ia=Math.min(2,nA>>2),ib=Math.min(2,nB>>2);
 if(nA>0)mkCore(A[ia],'stairs','STAIRS');else if(nB>0)mkCore(B[ib],'stairs','STAIRS');
 if(nB>0)mkCore(B[ib],'elev','ELEVATOR');else if(nA>1)mkCore(A[ia+1]||A[0],'elev','ELEVATOR');
 if(nA>3&&A[ia+1])mkCore(A[ia+1],'wc','WOMEN');if(nB>3&&B[ib+1])mkCore(B[ib+1],'wc','MEN');
 if(nA>9)mkCore(A[nA-1],'stairs','STAIRS');
 const avail={A:A.filter(s=>!s.used),B:B.filter(s=>!s.used)};
 const spec=(pr.spec||[]).filter(q=>q.f===f);for(const q of spec){for(let span=q.span;span>=1;span--){let hit=false;for(const arr of[avail.A,avail.B]){let st=-1;for(let i=0;i+span<=arr.length;i++)if(contig(arr,i,span)){st=i;break}
   if(st>=0){const sl=arr.splice(st,span);sl.forEach(s=>s.used=true);rooms.push({name:q.label,cat:q.cat,real:false,special:true,sl,par:sl[0].par,seats:40});hit=true;break}}if(hit)break}}
 const dotted=(ROOMS[code]||[]).some(r=>r.includes('.')),pre=(()=>{const r=reals[0];const m=r&&/^(B?\d+\.)/.exec(r);return m?m[1]:(f===0&&code!=='RLP'&&dotted?'B0.':f+'.')})(),fmt=v=>dotted?pre+String(v).padStart(3,'0'):String(v);
 let fail=false;
 const nums=reals.map(rnum),lo=nums.length?Math.min(...nums):100,hi=nums.length?Math.max(...nums):160;
 const group=(arr,R,pfix)=>{const n=arr.length,m=R.length;if(!m&&!n)return true;
  const area=n?arr.reduce((a,s)=>a+(s.i1-s.i0)*(s.j1-s.j0),0)/n:60,cs0=R.map(r=>catOf(pr,r));
  let sp=cs0.map(([c,sz])=>Math.max(1,Math.min(5,Math.ceil(sz*AP[c]/area)))),pos=place(arr,sp);if(!pos){sp=sp.map(()=>1);pos=place(arr,sp)}if(!pos)return false;
  const own=new Array(n).fill(-1);R.forEach((r,i)=>{const[c,sz]=cs0[i],cap=Math.floor(sp[i]*area/AP[c]);rooms.push({name:r,real:true,cat:c,seats:Math.max(c==='sem'?6:12,Math.min(sz,cap)),sl:arr.slice(pos[i],pos[i]+sp[i]),par:arr[pos[i]].par});for(let q=0;q<sp[i];q++)own[pos[i]+q]=i});
  for(let p=0;p<n;p++){if(own[p]>=0)continue;const par=pfix||arr[p].par;let pi=-1,ni=-1;for(let i=0;i<m;i++){if(pos[i]+sp[i]-1<p)pi=i;if(pos[i]>p&&ni<0)ni=i}
   const a=pi>=0?rnum(R[pi]):null,b=ni>=0?rnum(R[ni]):null;let v;
   if(a!==null&&b!==null){v=a+2*(p-(pos[pi]+sp[pi]-1));if(v>=b)v=b-2*(pos[ni]-p);if(v<=a)v=a}
   else if(a!==null)v=a+2*(p-(pos[pi]+sp[pi]-1));else if(b!==null)v=b-2*(pos[ni]-p);else v=pfix&&nums.length?lo+Math.round((hi-lo)*p/Math.max(1,n-1)):(par==='A'?101:100)+2*p;
   if(!dotted&&f>0)v=Math.max(f*100+1,Math.min(f*100+98,v));if(v<1)v=1;if(v%2!==(par==='A'?1:0))v++;for(let z=0;z<40&&used.has(fmt(v));z++)v+=2;let nm=fmt(v),k=0;while(used.has(nm)){nm=fmt(v)+String.fromCharCode(65+k++);if(k>20)break}
   used.add(nm);const ft=pr.fill[hash(code+nm)%pr.fill.length];rooms.push({name:nm,real:false,cat:ft,seats:ft==='off'?1:ft==='study'?8:ft==='cls'?30:20,sl:[arr[p]],par})}
  return true};
 const odd=r=>rnum(r)%2===1,mark=rooms.length;
 if(!(group(avail.A,reals.filter(odd),'A')&group(avail.B,reals.filter(r=>!odd(r)),'B'))){if(spill){rooms.length=mark;used.clear();reals.forEach(r=>used.add(r));/* one side cannot hold its rooms: keep every real room, on whichever side has space */fail=!group(avail.A.concat(avail.B),reals,null)}else fail=true}
 L.fail=fail;return rooms};
/* ---- drawing helpers ---- */
const KC={},K=h=>KC[h]||(KC[h]=C(h));
const POST={hall:['FREE TUTORING|Mon to Thu, 4 PM|Come early','LOST: one blue|water bottle. Probably|yours.','STUDY GROUP|Tuesday 6 PM|Bring snacks','STUDENT ORG FAIR|Thursday on the|mall','QUIET HOURS|Keep hall voices|low please','CAREER FAIR|Wear a nice shirt|and a handshake','NEED A TUTOR?|Ask your TA first','SHUTTLE TO WEST|CAMPUS|every 12 min'],
 cs:['CODING NIGHT|Pizza provided|Bring a laptop','HACK WEEKEND|Teams of four|Sign up','OFFICE HOURS|Ask about the|autograder'],chem:['LAB SAFETY|Goggles on|Hair back','MOLE DAY|Snacks at noon','TA HOURS|Titration help|Wed 3 PM'],phys:['STAR PARTY|Roof, clear nights|Bring a sweater','PROOF CLUB|Thursday 5 PM','PHYSICS HELP|Free tutoring'],
 bio:['UNDERGRAD LAB|JOBS|Ask the front desk','BRAIN WEEK|Talks and snacks','MICROSCOPE|SIGN-UP|Please be gentle'],biz:['CASE COMP|Teams of four|Due Friday','COFFEE CHAT|Alumni panel|Thursday','INTERVIEW PREP|Room 4.3xx'],
 geo:['ROCK SALE|Fossils from $3|Friday','FIELD TRIP|Sign up by|Wednesday','MAP ROOM|Open to all'],hum:['READING GROUP|Tuesday 7 PM|Free tea','WRITING CENTER|Walk-ins|welcome','LECTURE SERIES|Free and open|to all'],
 soc:['PARTICIPANTS|NEEDED|20 minutes, $10','STATS HELP|Mon and Wed','PSYCH CLUB|Tuesday 6 PM'],edu:['TEACHER FAIR|Spring semester|Sign up','BOOK DRIVE|Donations at the|front desk','PRACTICUM|ORIENTATION|Friday'],
 eng:['DESIGN SHOWCASE|Friday 2 PM','SOLDERING|WORKSHOP|Bring goggles','FE EXAM|Study group|Wed 5 PM'],aero:['ROCKET CLUB|Launch Saturday','FLIGHT SIM|Open lab hours','WIND TUNNEL|Tours Fri 3 PM']};
const POSTBG=['#f4d58d','#9ad0c2','#f2a07b','#b9c8f0','#e8b4c8','#c8e1a0','#ffe8a0'];
const wrapTxt=(g,t,w)=>{const o=[];for(const raw of t.split('|')){let ln='';for(const q of raw.split(' ')){if(g.measureText(ln?ln+' '+q:q).width>w&&ln){o.push(ln);ln=q}else ln=ln?ln+' '+q:q}o.push(ln)}return o};
const drawPoster=(txt,bg)=>(g,w,h)=>{g.fillStyle=bg;g.fillRect(0,0,w,h);g.fillStyle='rgba(0,0,0,.22)';g.fillRect(0,0,w,18);g.fillStyle='#15233f';g.fillRect(8,26,w-16,4);g.textAlign='center';g.textBaseline='top';const L=txt.split('|');g.font='800 17px Arial,sans-serif';let y=40;
 g.fillStyle='#15233f';for(let i=0;i<L.length;i++){g.font=i?'600 13px Arial,sans-serif':'800 18px Arial,sans-serif';const sub=wrapTxt(g,L[i],w-16);for(const s of sub){g.fillText(s,w/2,y,w-12);y+=i?17:22}y+=4}g.fillStyle='rgba(191,87,0,.9)';g.beginPath();g.arc(w/2,h-26,10,0,TAU);g.fill()};
const drawPlate=(num,sub,bg)=>(g,w,h)=>{g.fillStyle=bg;g.fillRect(0,0,w,h);g.strokeStyle='rgba(255,255,255,.55)';g.lineWidth=3;g.strokeRect(3,3,w-6,h-6);g.fillStyle='#ffffff';g.textAlign='center';g.textBaseline='middle';g.font='800 30px "Public Sans",Arial,sans-serif';const k=Math.min(1,(w-20)/g.measureText(num).width);g.save();g.translate(w/2,sub?h*.42:h/2);g.scale(k,1);g.fillText(num,0,0);g.restore();if(sub){g.font='600 13px "Public Sans",Arial,sans-serif';g.fillText(sub,w/2,h*.8,w-12)}};
const drawSign=(txt,sub)=>(g,w,h)=>{g.fillStyle='#15233f';g.fillRect(0,0,w,h);g.fillStyle='#bf5700';g.fillRect(0,h-10,w,10);g.fillStyle='#fff';g.textAlign='center';g.textBaseline='middle';g.font='800 30px "Public Sans",Arial,sans-serif';const k=Math.min(1,(w-24)/g.measureText(txt).width);g.save();g.translate(w/2,h*.38);g.scale(k,1);g.fillText(txt,0,0);g.restore();g.font='600 17px "Public Sans",Arial,sans-serif';g.fillText(sub,w/2,h*.72,w-20)};
const drawBoard=seed=>(g,w,h)=>{g.fillStyle='#f6f8f7';g.fillRect(0,0,w,h);g.strokeStyle='#2b4a8a';g.lineWidth=2;const r=RGN(seed);for(let i=0;i<5;i++){g.beginPath();let x=14+r()*20,y=14+i*(h-24)/5;g.moveTo(x,y);for(let k=0;k<7;k++){x+=14+r()*20;g.lineTo(x,y+(r()-.5)*12)}g.stroke()}g.strokeStyle='#b3262c';g.beginPath();g.arc(w*.72,h*.6,16,0,TAU);g.stroke()};
const bubSpr=()=>{const c=document.createElement('canvas');c.width=512;c.height=144;const s=new T.Sprite(new T.SpriteMaterial({map:Object.assign(new T.CanvasTexture(c),{colorSpace:T.SRGBColorSpace}),fog:false,depthTest:false}));s.scale.set(3.6,1.01,1);s.renderOrder=9;s.userData.c=c;s.visible=false;return s};
const sayTo=(s,txt)=>{const c=s.userData.c,g=c.getContext('2d');g.clearRect(0,0,512,144);g.fillStyle='rgba(255,255,255,.96)';g.strokeStyle='#15233f';g.lineWidth=4;g.beginPath();g.roundRect(4,4,504,122,18);g.fill();g.stroke();g.fillStyle='#15233f';g.font='600 25px "Public Sans",Arial';g.textAlign='left';g.textBaseline='top';const w=txt.split(' ');let ln='',y=14;const L=[];for(const q of w){if(g.measureText(ln+' '+q).width>470){L.push(ln);ln=q}else ln=(ln?ln+' ':'')+q}L.push(ln);for(const l of L.slice(0,3)){g.fillText(l,16,y);y+=36}s.material.map.needsUpdate=true;s.visible=true};
const roomNote=(code,name)=>{try{const q=typeof RDATA!=='undefined'&&RDATA&&RDATA.b&&RDATA.b[code]&&RDATA.b[code][name];if(!q||!q.length)return'';return' Scheduled here ('+(RDATA.term||'this term')+'): '+[...new Set(q.map(x=>x[3]))].slice(0,3).join(', ')+'.'}catch{return''}};
const CATTXT={aud:'auditorium',lec:'lecture hall',cls:'classroom',sem:'seminar room',lab:'lab',off:'office',study:'study room',trade:'trading room',obs:'observatory'};
/* ---- build one floor into a scene ---- */
const buildFloor=(code,f,want)=>{
 const pr=PR[code],pal=PAL[pr.st];let L=null,rooms=null;
 let ok=false;for(let pass=0;pass<2&&!ok;pass++)for(let rw=pr.RW;rw>=(pass?3.4:pr.RW*.72);rw-=.7){L=layout(code,f,rw);rooms=assign(L,pass);if(!L.fail){ok=true;break}}
 const{nx,nz,lab,th,U0,V0,toW,H,Hat,atrF}=L,N=nx*nz,rg=RGN(hash(code+'|'+f)),PI=Math.PI;
 const sc=new T.Scene();sc.background=C('#cfd6dc');sc.add(new T.HemisphereLight('#fffaf0','#d2c7b4',3.3));const dl=new T.DirectionalLight('#fff',.6);dl.position.set(3,9,4);sc.add(dl);
 const G=new Geo(),GB=new Geo(),GT=new Geo(),AQ=[],segs=[],trig=[],npcs=[],tiles=new Map();let tid=0;
 const budget=()=>G.p.length/9<92000;
 const tile=(key,w,h,fn)=>{let t=tiles.get(key);if(!t)tiles.set(key,t={id:tid++,w,h,fn});return t};
 /* rooms into the label grid */
 const byId=[];
 rooms.forEach((rm,idx)=>{rm.id=3+idx;byId[rm.id]=rm;let i0=1e9,i1=-1,j0=1e9,j1=-1,A0=1e9,A1=-1;for(const s of rm.sl){i0=Math.min(i0,s.i0);i1=Math.max(i1,s.i1);j0=Math.min(j0,s.j0);j1=Math.max(j1,s.j1);A0=Math.min(A0,s.a0);A1=Math.max(A1,s.a1)}
  rm.i0=i0;rm.i1=i1;rm.j0=j0;rm.j1=j1;rm.A0=A0;rm.A1=A1;for(let j=j0;j<j1;j++)for(let i=i0;i<i1;i++)lab[j*nx+i]=rm.id;
  const s=rm.sl[0];rm.hz=s.hz;rm.sg=s.sgn;rm.e=s.e;rm.D=s.d;
  if(!rm.core){const q=s;for(const c of q.dc){if(q.hz)L.hD.add(q.e*nx+c);else L.vD.add(c*(nx+1)+q.e)}}});
 for(let k=0;k<N;k++)if(lab[k]===-1)lab[k]=FILL;
 const X=(u,v)=>toW(u,v);
 const LB=(u,v,y,w,h,d,col,r=0)=>{const p=X(u,v);box(G,p[0],y,p[1],w,h,d,K(col),th+r)};
 const BB=(g,u,v,y,w,h,d,col,r=0)=>{const p=X(u,v);box(g,p[0],y,p[1],w,h,d,K(col),th+r)};
 const dirW=(du,dv)=>[du*L.c-dv*L.s,du*L.s+dv*L.c];
 const quadAt=(u,v,y,w,h,nu,nv,t)=>{const fu=-nu,fv=-nv,ru=-fv,rv=fu,a=X(u-ru*w/2,v-rv*w/2),b=X(u+ru*w/2,v+rv*w/2);AQ.push({p:[[a[0],y-h/2,a[1]],[a[0],y+h/2,a[1]],[b[0],y+h/2,b[1]],[b[0],y-h/2,b[1]]],n:dirW(nu,nv),t})};
 /* room frames */
 const fr=rm=>{const s=rm.sl[0],hz=s.hz,sg=s.sgn,e=s.e,A0=rm.A0,r=hz?0:PI/2;return{hz,sg,e,A0,W:rm.A1-rm.A0,D:s.d,r,nu:hz?0:-sg,nv:hz?-sg:0,pt:(a,dd)=>hz?[U0+A0+a,V0+e+sg*dd]:[U0+e+sg*dd,V0+A0+a]}};
 const FB=(F,a,dd,y,w,h,dp,col,g=G)=>{const p=F.pt(a,dd);BB(g,p[0],p[1],y,w,h,dp,col,F.r)};
 const FQ=(F,a,dd,y,w,h,t)=>{const p=F.pt(a,dd);quadAt(p[0],p[1],y,w,h,F.nu,F.nv,t)};
 const Wc=K(pal.wall),Bc=K(pal.base),Cc=K(pal.ceil),Tc=K(pal.trim),sk=K('#e5f3fb');
 /* floor */
 const FLc=[K(pal.fl[0]),K(pal.fl[1])];
 for(let j=0;j<nz;j++)for(let i=0;i<nx;i++){if(lab[j*nx+i]!==HALL)continue;const a=X(U0+i,V0+j),b=X(U0+i,V0+j+1),c=X(U0+i+1,V0+j+1),d=X(U0+i+1,V0+j);const q=[a,b,c,d];G.quad([a[0],0,a[1]],[b[0],0,b[1]],[c[0],0,c[1]],[d[0],0,d[1]],UP,FLc[(i+j)&1])}
 const carpet={aud:'#6b3b3b',lec:'#5d6573',cls:'#6a6f78',sem:'#7a6a58',lab:'#cfd2cc',off:'#8a7a62',study:'#6a7a6a',trade:'#4a4f5a',obs:'#2f3340',core:'#aaa59a'};
 for(const rm of rooms){const c=K(carpet[rm.cat]||pal.carp),a=X(U0+rm.i0,V0+rm.j0),b=X(U0+rm.i0,V0+rm.j1),cc=X(U0+rm.i1,V0+rm.j1),d=X(U0+rm.i1,V0+rm.j0);G.quad([a[0],.01,a[1]],[b[0],.01,b[1]],[cc[0],.01,cc[1]],[d[0],.01,d[1]],UP,c)}
 /* ceiling in row runs: key 1 normal, 2 atrium/skylight */
 for(let j=0;j<nz;j++){let k0=0,st=-1;for(let i=0;i<=nx;i++){let key=0;if(i<nx){const l=lab[j*nx+i];key=l===0||l===FILL?0:(l===VOID||atrF[j*nx+i])?2:1}
   if(key!==k0){if(k0){const y=k0===2?Hat:H,a=X(U0+st,V0+j),b=X(U0+st,V0+j+1),c=X(U0+i,V0+j+1),d=X(U0+i,V0+j);(k0===2?GB:G).quad([a[0],y,a[1]],[d[0],y,d[1]],[c[0],y,c[1]],[b[0],y,b[1]],[0,-1,0],k0===2?sk:Cc)}k0=key;st=i}}}
 /* walls from label changes */
 const wt=(A,B)=>A===B?0:(A===0||B===0)?1:((A===HALL&&B===VOID)||(A===VOID&&B===HALL))?3:2;
 const runs=[];
 const scan=(o,n1,n2)=>{for(let k=0;k<=n1;k++){let run=null;for(let q=0;q<=n2;q++){let ty=0,sd=0,hi=0;
   if(q<n2){let A,B;if(o==='h'){A=k>0?lab[(k-1)*nx+q]:0;B=k<nz?lab[k*nx+q]:0}else{A=k>0?lab[q*nx+k-1]:0;B=k<nx?lab[q*nx+k]:0}
    ty=wt(A,B);if(ty&&(o==='h'?L.hD.has(k*nx+q):L.vD.has(q*(nx+1)+k)))ty=0;
    if(ty){sd=ty===1?(A!==0?-1:1):ty===3?(A===HALL?-1:1):0;hi=(A===VOID||B===VOID)&&ty!==3?1:0}}
   if(ty&&run&&run.ty===ty&&run.sd===sd&&run.hi===hi)run.a1=q+1;else{if(run)runs.push(run);run=ty?{o,k,a0:q,a1:q+1,ty,sd,hi}:null}}if(run)runs.push(run)}};
 scan('h',nz,nx);scan('v',nx,nz);
 const wallC=[null,K(pal.wall),K(pal.wall),K(pal.trim)];
 for(const r of runs){const hz=r.o==='h',ua=hz?U0+r.a0:U0+r.k,ub=hz?U0+r.a1:U0+r.k,va=hz?V0+r.k:V0+r.a0,vb=hz?V0+r.k:V0+r.a1,len=(r.a1-r.a0),cu=(ua+ub)/2,cv=(va+vb)/2,rot=hz?th:th+PI/2,p=X(cu,cv),hh=r.ty===3?1.05:r.hi?Hat:H,tk=r.ty===1?.3:r.ty===3?.1:.2;
  box(G,p[0],0,p[1],len+.2,hh,tk,r.ty===3?Tc:Wc,rot);
  if(r.ty!==3){box(G,p[0],0,p[1],len+.2,.13,tk+.06,Bc,rot)}else box(G,p[0],1.05,p[1],len+.2,.05,.16,Bc,rot);
  const A=X(ua,va),B=X(ub,vb);segs.push([A[0],A[1],B[0],B[1]]);
  if(r.ty===1&&len>=2.6){const wwide=pr.st==='hist'?1.25:2.0,nw=Math.floor(len/3.3),tall=r.hi?Hat-2.2:H-1.7;
   for(let q=0;q<nw;q++){const t=(q+.5)/nw,u=ua+(ub-ua)*t,v=va+(vb-va)*t,nu=hz?0:r.sd,nv=hz?r.sd:0;
    BB(GB,u+nu*.13,v+nv*.13,.9,hz?wwide:.06,tall,hz?.06:wwide,(q+r.k)%5===0?'#cfeaf8':'#bfe1f5',0)}}}
 /* exterior entrances: exit trigger, frame, sign, red exit light */
 for(const ex of L.exts){const p=X(ex.u,ex.v);ex.x=p[0];ex.z=p[1];trig.push({x:p[0],z:p[1],r:2.2,label:'E  Go outside',fn:()=>exitVia(ex)});
  const dw=dirW(ex.du,ex.dv),q0=X(ex.u+ex.du*.3,ex.v+ex.dv*.3);quadAt(ex.u+ex.du*1.1,ex.v+ex.dv*1.1,3.05,3.4,.34,-ex.du,-ex.dv,tile('S|'+pr.nm,384,96,drawSign(pr.nm,flName(pr,f)+'  |  '+code)));
  box(GB,q0[0],2.62,q0[1],.7,.22,.06,K('#c8242b'),Math.atan2(dw[1],dw[0])+PI/2)}
 /* doors, plates, boards, benches */
 const doorQ=(F,rm,s,kind)=>{const a0=s.mid-F.A0,wid=2;/* gap centre at axis coordinate a0 */
  if(kind==='core'){const col=rm.kind==='elev'?'#9aa0a6':rm.kind==='stairs'?'#6b4a30':'#7a8a7a';FB(F,a0,-.06,0,rm.kind==='elev'?1.9:1.5,2.15,.1,col)}
  else{const hy=pr.st==='hist'?2.8:2.2;FB(F,a0,0,hy,2,H-hy,.2,pal.wall);FB(F,a0-.98,0,0,.1,hy,.26,pal.trim);FB(F,a0+.98,0,0,.1,hy,.26,pal.trim);
   if(pr.st==='hist')FB(F,a0,0,2.25,1.7,.5,.05,'#bfe1ee',GB);FB(F,a0-.95,.5,0,.05,2.05,.95,pal.door)}};
 for(const rm of rooms){const F=fr(rm),s=rm.sl[0],ao=s.mid-rm.A0;doorQ(F,rm,s,rm.core?'core':'door');
  const txt=rm.core?rm.name:code+' '+rm.name,key='P|'+txt+(rm.name===want?'|w':''),bg=rm.core?(rm.kind==='wc'?'#4a6a5a':'#4b5560'):rm.name===want?'#bf5700':'#15233f';
  FQ(F,ao+1.62,-.16,1.72,.98,.34,tile(key,192,64,drawPlate(rm.core?rm.name:rm.name,rm.core?'':code,bg)));
  if(!rm.core){rm.p=F.pt(ao,2.2);const w2=X(rm.p[0],rm.p[1]);rm.wx=w2[0];rm.wz=w2[1]}
  /* wall boards and benches at the start of each room */
  if(!rm.core&&budget()){const r=rg();if(r<.42){const pk=POST.hall.concat(POST[pr.pool]||[]),n=2+(rg()*2|0);FB(F,.95,-.13,1.12,1.3,.95,.06,'#a8793f');
    for(let q=0;q<n;q++){const t=pk[(hash(code+rm.name+q)%pk.length)];FQ(F,.4+q*.42,-.17,1.58,.36,.5,tile('Q|'+t,128,176,drawPoster(t,POSTBG[hash(t)%POSTBG.length])))}}
   else if(r<.62){FB(F,.2,-.32,0,1.7,.45,.5,pal.st==='hist'?'#7a5a3c':'#b9b6ae');FB(F,.2,-.5,.45,1.7,.5,.08,pal.trim)}}}
 /* cores: stairs / elevator triggers; one plain fallback if the plan had no slot */
 const hallPt=(rm)=>{const s=rm.sl[0],u=s.hz?U0+s.mid:U0+s.e-s.sgn*1.1,v=s.hz?V0+s.e-s.sgn*1.1:V0+s.mid;return X(u,v)};
 let stairPos=null;
 for(const rm of rooms){if(!rm.core||rm.kind==='wc')continue;const p=hallPt(rm);if(!stairPos){const F=fr(rm);stairPos={x:p[0],z:p[1],du:F.hz?0:-rm.sg*-1,dv:F.hz?-rm.sg*-1:0}}
  trig.push({x:p[0],z:p[1],r:2,label:rm.kind==='elev'?'E  Elevator':'E  Stairs',fn:()=>menu(code),core:1})}
 if(!stairPos){const r0=L.rects[L.root]||{i0:2,i1:3,j0:2,j1:3},u=U0+(r0.i0+r0.i1)/2,v=V0+(r0.j0+r0.j1)/2,p=X(u,v);stairPos={x:p[0],z:p[1],du:0,dv:1};trig.push({x:p[0],z:p[1],r:2,label:'E  Stairs and elevator',fn:()=>menu(code),core:1});
  box(G,p[0],0,p[1],1.4,2.2,.5,K('#6b4a30'),th)}
 /* room interiors */
 let nSeats=0;
 for(const rm of rooms){if(rm.core)continue;const F=fr(rm),cat=rm.cat,W=F.W,D=F.D,mid=W/2;if(!budget())break;
  const board=(w)=>{FB(F,mid,D-.06,.95,w,1.3,.06,'#f9fbfa');FQ(F,mid,D-.1,1.6,w*.9,1.0,tile('B'+(hash(rm.name)%4),256,100,drawBoard(hash(rm.name)%4)))};
  if(cat==='cls'||cat==='lec'||cat==='aud'){const pr2=cat==='aud'?.95:cat==='lec'?1.05:1.3,pc=cat==='aud'?.62:cat==='lec'?.72:.92,cols=Math.floor((W-1.4)/pc);let n=0;const bw=Math.min(W*.7,cat==='cls'?4.5:8);
   board(bw);FB(F,mid,D-.08,2.45,Math.min(bw*.6,3.4),.9,.05,'#d6dadd');FB(F,mid+bw*.32,D-1.7,0,1.0,1.05,.55,'#7c6149');FB(F,mid-bw*.3,D-1.9,0,1.7,.76,.75,'#8a6a4a');
   for(let dd=D-2.9;dd>=1.5&&n<rm.seats;dd-=pr2){for(let q=0;q<cols&&n<rm.seats;q++){const a=.7+q*pc+(W-1.4-(cols-1)*pc)/2;if(Math.abs(a-mid)<.75)continue;
     if(cat==='cls'){FB(F,a,dd,.72,.62,.04,.42,'#c9b48f');FB(F,a,dd-.42,.02,.4,.46,.38,'#3d4a57');FB(F,a,dd-.62,.45,.4,.45,.06,'#3d4a57')}
     else{FB(F,a,dd,.04,.46,.44,.44,'#7a2f3a');FB(F,a,dd-.22,.45,.46,.5,.08,'#7a2f3a')}n++}}
   rm.placed=n;nSeats+=n}
  else if(cat==='sem'||cat==='study'){board(Math.min(W*.6,4));const tw=Math.max(2.2,Math.min(W-3,4.6));FB(F,mid,D*.5,0,tw,.76,1.3,'#8a6a4a');for(let q=0;q<Math.floor(tw/.9);q++){const a=mid-tw/2+.45+q*.9;FB(F,a,D*.5-1,0,.42,.46,.42,'#3d4a57');FB(F,a,D*.5+1,0,.42,.46,.42,'#3d4a57')}rm.placed=Math.floor(tw/.9)*2}
  else if(cat==='lab'){for(let r=0;r<2;r++){const dd=D*.32+r*D*.32;FB(F,mid,dd,0,Math.max(2,W-2.4),.92,.9,'#6b7480');FB(F,mid,dd,.92,Math.max(2,W-2.4),.05,.95,'#222a30')}FB(F,mid,D-.3,0,W-.8,.9,.5,'#9aa3aa');rm.placed=0}
  else if(cat==='off'){FB(F,mid+.4,D-1.1,0,1.6,.76,.8,'#7c6149');FB(F,mid+.4,D-1.9,0,.5,.5,.5,'#3d4a57');FB(F,.35,D*.5,0,.35,1.9,Math.min(2.8,D*.6),'#8a6a4a');FB(F,W-.5,D*.5,0,.4,.4,.4,'#4e7a3c');rm.placed=0}
  else if(cat==='trade'){const cols=Math.floor((W-1.5)/1.7);for(let r=0;r<4;r++)for(let q=0;q<cols;q++){const a=.9+q*1.7,dd=2.4+r*1.7;if(Math.abs(a-mid)<.9)continue;FB(F,a,dd,0,1.5,.74,.8,'#5a606a');FB(F,a-.35,dd+.15,.74,.5,.34,.05,'#151a22');FB(F,a+.35,dd+.15,.74,.5,.34,.05,'#151a22');nSeats++}
   for(let q=0;q<Math.min(14,Math.floor(W)-1);q++)FB(F,.8+q*(W-1.6)/13,D-.1,2.2,.5,.3+rg()*.8,.05,q%3?'#2fa84f':'#c8242b',GB);rm.placed=cols*4}
  else if(cat==='obs'){const pu=F.pt(mid,D*.5),R0=Math.min(W,D)/2-.7;const p=X(pu[0],pu[1]);cyl(G,p[0],0,p[1],R0,R0,2.7,K('#e8e6e0'),14);cyl(G,p[0],2.7,p[1],R0,.9,1.4,K('#d6d4cc'),14);cyl(G,p[0],0,p[1],.45,.45,1.1,K('#444a52'),8);cyl(G,p[0],1.1,p[1],.3,.3,2.1,K('#f2f2f2'),8);
   cyl(G,p[0],3.1,p[1],.12,.12,.7,K('#222'),6);rm.placed=0}}
 /* atrium furniture, spiral/grand stair, pods */
 const A=pr.atr;
 if(L.atr&&f===A.f0&&budget()){const a=L.atr,cu=U0+(a.i0+a.i1)/2,cv=V0+(a.j0+a.j1)/2,cp=X(cu,cv);
  if(A.spiral){cyl(G,cp[0],0,cp[1],.3,.3,H*3.2,K('#8a8f96'),10);for(let q=0;q<60;q++){const ang=q*.42,rr=1.6,y=.15+q*.18*(H/3.9);if(y>H*3.1)break;box(G,cp[0]+Math.cos(ang)*rr,y,cp[1]+Math.sin(ang)*rr,1.8,.07,.6,K('#c4c7cc'),-ang)}cyl(G,cp[0],0,cp[1],2.45,2.45,.05,K('#7a7f86'),20);
   trig.push({x:cp[0],z:cp[1],r:3.2,label:'E  Spiral stair',fn:()=>menu(code),core:1});segs.push(...ring4(cp[0],cp[1],.5))}
  else if(A.grand){const wsteps=14;for(let q=0;q<wsteps;q++)BB(G,cu,cv+q*.45-3,q*.2,6.2,.2,.5,q%2?'#d9d2c2':'#cfc7b5',0);
   trig.push({x:cp[0],z:cp[1],r:3.6,label:'E  Grand stair',fn:()=>menu(code),core:1})}
  const pods=A.pods||0;for(let q=0;q<pods;q++){const ang=q/pods*TAU+.4,rr=Math.min(a.i1-a.i0,a.j1-a.j0)/2-3.1,pu=cu+Math.cos(ang)*rr,pv=cv+Math.sin(ang)*rr*.9,r=th;
   BB(GT,pu,pv,0,3.2,2.4,.06,'#a9d3e8',r);BB(GT,pu,pv+2.4,0,3.2,2.4,.06,'#a9d3e8',r);BB(GT,pu-1.6,pv+1.2,0,.06,2.4,2.4,'#a9d3e8',r);
   LB(pu,pv+1.2,0,1.8,.74,.9,'#c9b48f',0);LB(pu-.8,pv+.4,0,.4,.5,.4,'#bf5700',0);LB(pu-.8,pv+2,0,.4,.5,.4,'#bf5700',0);LB(pu+.8,pv+.4,0,.4,.5,.4,'#bf5700',0);
   for(const[du,dv,w,d]of[[0,0,3.2,.06],[0,2.4,3.2,.06],[-1.6,1.2,.06,2.4]]){const p=X(pu+du,pv+dv);const ax=w>d?[p[0]-w/2*L.c,p[1]-w/2*L.s,p[0]+w/2*L.c,p[1]+w/2*L.s]:[p[0]+d/2*L.s,p[1]-d/2*L.c,p[0]-d/2*L.s,p[1]+d/2*L.c];segs.push(ax)}}
  for(let q=0;q<10;q++){const ang=q/10*TAU+.2,rr=Math.min(a.i1-a.i0,a.j1-a.j0)/2-.8;LB(cu+Math.cos(ang)*rr*1.1,cv+Math.sin(ang)*rr,0,1.6,.45,.5,'#b9b6ae',ang)}}
 /* hall furniture: ceiling lights along each corridor, a trophy case, vending near the stairs */
 for(const k of L.ord){const r=L.rects[k];if(r.pseudo||r.whole||!r.bs&&r.bs!==0)continue;const hz=r.hz,n=Math.floor((hz?r.i1-r.i0:r.j1-r.j0)/6);for(let q=0;q<n;q++){const t=(q+.5)/n,u=hz?U0+r.i0+(r.i1-r.i0)*t:U0+r.ci+.5,v=hz?V0+r.cj+.5:V0+r.j0+(r.j1-r.j0)*t;BB(GB,u,v,H-.07,hz?1.4:.4,.05,hz?.4:1.4,'#ffffff',0)}
  r.w0=X(hz?U0+r.i0+1:U0+r.ci+.5,hz?V0+r.cj+.5:V0+r.j0+1);r.w1=X(hz?U0+r.i1-1:U0+r.ci+.5,hz?V0+r.cj+.5:V0+r.j1-1)}
 /* the whole-rect corridors and atrium rings get lights too */
 for(const r of L.rects)if(r.whole&&budget()){const p=X(U0+(r.i0+r.i1)/2,V0+(r.j0+r.j1)/2);BB(GB,U0+(r.i0+r.i1)/2,V0+(r.j0+r.j1)/2,H-.07,1.4,.05,.4,'#ffffff',0)}
 if(f===pr.ent&&L.exts.length&&rooms.length){const rm=rooms.find(q=>!q.core&&q.sl[0].hz!==undefined);if(rm){const F=fr(rm);FB(F,.2,-.16,0,1.6,2.0,.45,'#4e3c2c');FB(F,.2,-.4,0,1.5,1.9,.05,'#bfe1ee',GT);for(let q=0;q<5;q++)FB(F,-.2+q*.3,-.18,.5+(q%2)*.8,.14,.3,.14,'#d6b04a')}}
 for(const rm of rooms)if(rm.kind==='elev'&&budget()){const F=fr(rm);FB(F,3.1,-.35,0,.9,1.8,.7,'#2b4a8a');FB(F,4.1,-.35,0,.9,1.8,.7,'#b3262c');FB(F,5.0,-.25,0,.35,.9,.35,'#7a8a96')}
 /* one-off special: observatory telescope prompt */
 /* people */
 const pool=pr.pool,mk=(o,poolN,path,ex={})=>{const n=Object.assign({o,pool:poolN,path,x:0,z:0,yaw:0,say:0},ex);n.m=new T.Mesh(mergeS(folk(o)),vmL);sc.add(n.m);n.b=bubSpr();sc.add(n.b);npcs.push(n)};
 const shirt=['#bf5700','#2d6a4f','#2d4a73','#8a3d2e','#6a4c93','#c9a24a','#5a6a7a'],vs=()=>({sh:pick(shirt),pt:pick(['#2d3f5e','#4b4b4f','#6b5a3e','#3b4a3b']),hat:pick([null,'cap','visor',null,null]),long:Math.random()<.4,hair:pick(['#2b1b12','#4a2f1c','#a9793f','#151112']),sk:pick(['#f0c8a4','#d9a27c','#b57b52','#8a5a3a'])});
 const bands=L.ord.map(k=>L.rects[k]).filter(r=>r.w0);let nn=Math.max(3,Math.min(11,bands.length*3+2));
 if(bands.length){for(let q=0;q<nn;q++){const b=bands[q%bands.length],pl=q%3===0?pool:'hall',t=rg();
   if(q%2===0)mk(vs(),pl,{pace:1,x0:lerp(b.w0[0],b.w1[0],.1+t*.2),z0:lerp(b.w0[1],b.w1[1],.1+t*.2),x1:lerp(b.w0[0],b.w1[0],.6+t*.35),z1:lerp(b.w0[1],b.w1[1],.6+t*.35),w:.25+rg()*.12});
   else mk(vs(),pl,{fixed:[lerp(b.w0[0],b.w1[0],.15+rg()*.7),lerp(b.w0[1],b.w1[1],.15+rg()*.7)]})}}
 let teach=0;for(const rm of rooms)if(rm.real&&(rm.cat==='lec'||rm.cat==='aud'||rm.cat==='cls')&&teach<3&&rg()<.7){const F=fr(rm),p=F.pt(F.W/2-1.3,F.D-1.4),w=X(p[0],p[1]);mk({...vs(),sh:'#7a6a58',specs:true},pool,{fixed:[w[0],w[1]]},{prof:1});teach++}
 /* collect a few atlas tiles into one textured mesh */
 const list=[...tiles.values()],AW=1024;let px=0,py=0,rh=0;for(const t of list){if(px+t.w>AW){px=0;py+=rh+2;rh=0}t.x=px;t.y=py;px+=t.w+2;rh=Math.max(rh,t.h)}const AH=Math.max(64,py+rh+2);
 let amesh=null;if(list.length){const tex=canvas(AW,AH,(g,w,h)=>{for(const t of list){g.save();g.translate(t.x,t.y);g.beginPath();g.rect(0,0,t.w,t.h);g.clip();t.fn(g,t.w,t.h);g.restore()}});const GA=new Geo();
  for(const q of AQ){const t=q.t,u0=t.x/AW,u1=(t.x+t.w)/AW,v1=1-t.y/AH,v0=1-(t.y+t.h)/AH;GA.quad(q.p[0],q.p[1],q.p[2],q.p[3],[q.n[0],0,q.n[1]],WH,u0,u1,v0,v1)}
  amesh=new T.Mesh(GA.build(),new T.MeshBasicMaterial({map:tex,vertexColors:true,side:T.DoubleSide}))}
 sc.add(new T.Mesh(G.build(),new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide})));
 if(GB.p.length)sc.add(new T.Mesh(GB.build(),new T.MeshBasicMaterial({vertexColors:true,side:T.DoubleSide})));
 if(GT.p.length)sc.add(new T.Mesh(GT.build(),new T.MeshBasicMaterial({vertexColors:true,side:T.DoubleSide,transparent:true,opacity:.35})));
 if(amesh)sc.add(amesh);
 const tris=(G.p.length+GB.p.length+GT.p.length)/9;
 const cellAt=(x,z)=>{const u=(x-L.ox)*L.c+(z-L.oz)*L.s-U0,v=-(x-L.ox)*L.s+(z-L.oz)*L.c-V0,i=Math.floor(u),j=Math.floor(v);return i<0||j<0||i>=nx||j>=nz?-1:j*nx+i};
 return{s:sc,segs,trig,npcs,L,rooms,byId,tris,t:0,sp:2,cur:null,stairPos,seats:nSeats,
  hiAt:(x,z)=>{const k=cellAt(x,z);return k>=0&&atrF[k]?Hat-.5:H-.45},
  roomAt:(x,z)=>{const k=cellAt(x,z);if(k<0)return null;const l=lab[k];return l>=3&&l<FILL?byId[l]:null}}};
const ring4=(x,z,r)=>[[x-r,z-r,x+r,z-r],[x+r,z-r,x+r,z+r],[x+r,z+r,x-r,z+r],[x-r,z+r,x-r,z-r]];
/* ---- runtime: enter, floors, stairs menu, exits, per-frame tick ---- */
const exitVia=ex=>{ins.out={x:ex.out[0],z:ex.out[1],y:Y(ex.out[0],ex.out[1]),yaw:Math.atan2(-ex.nrm[0],ex.nrm[1])};leave()};
const goFloor=(code,f,opt={})=>{const pr=PR[code];if(ins.scene)dispose();const X=buildFloor(code,f,ins.want);const L=X.L;
 ins.scene=X.s;ins.segs=X.segs;ins.cells=[];ins.n=f;ins.ac.X=X;ins.ac.f=f;ins.room=null;X.s.add(me.g);
 let x,z,yaw;
 if(opt.door&&L.exts.length){let b=null,bd=1e9;for(const e of L.exts){const d=Math.hypot(e.out[0]-opt.door[0],e.out[1]-opt.door[1]);if(d<bd){bd=d;b=e}}const dw=[b.du*L.c-b.dv*L.s,b.du*L.s+b.dv*L.c];x=b.x+dw[0]*.3;z=b.z+dw[1]*.3;yaw=Math.atan2(dw[0],-dw[1])}
 else{const p=X.stairPos;x=p.x;z=p.z;yaw=0}
 me.x=x;me.z=z;me.y=0;me.vy=0;me.v=0;me.yaw=camYaw=yaw;ins.hi=X.hiAt(x,z);
 if(!isFinite(me.x)||!isFinite(me.z))throw new Error('bad spawn');
 const w=ins.want,wf=w?rf(w):null;
 toast(w?(wf===f?`${pr.nm}. Room ${w} is on this floor. Follow the numbers: odd on one side, even on the other.`:`Room ${w} is on ${flName(pr,wf).toLowerCase()}. Find the stairs or elevator.`):`${pr.nm}, ${flName(pr,f).toLowerCase()}.`,w?6:3.5)};
const menu=code=>{mode='card';release();const pr=PR[code],B=[],A=ins.ac;
 for(let f=pr.f0;f<=pr.f1;f++){const n=(ROOMS[code]||[]).filter(r=>rf(r)===f).length;B.push([flName(pr,f)+(f===A.f?' (here)':'')+(n?', '+n+' classroom'+(n>1?'s':''):'')+(pr.obs===f?', observatory':''),()=>{mode='play';if(f!==A.f)try{goFloor(code,f)}catch(e){toast('The stairs are closed for now.',3)}}])}
 B.push(['Stay here',()=>mode='play']);
 sheet(`<h2>Stairs and elevator</h2><p>${esc(pr.nm)}. Room numbers are real. Hallway layout follows the building's footprint but is not surveyed.</p>`,B)};
const acTick=()=>{const A=ins.ac,X=A.X,now=performance.now()/1000,dt=Math.min(.1,X.t?now-X.t:.016);X.t=now;ins.hi=X.hiAt(me.x,me.z);let near=null,nd=4.4;
 for(const n of X.npcs){const p=n.path;if(p.fixed){n.x=p.fixed[0];n.z=p.fixed[1];const dx=me.x-n.x,dz=me.z-n.z;if(Math.hypot(dx,dz)<9)n.yaw=Math.atan2(dx,-dz)}
  else{if(n.ph0===undefined)n.ph0=Math.random()*6;const q=(1-Math.cos(now*p.w+n.ph0))/2;n.x=lerp(p.x0,p.x1,q);n.z=lerp(p.z0,p.z1,q);n.yaw=Math.atan2(p.x1-p.x0,-(p.z1-p.z0))+(Math.sin(now*p.w+n.ph0)<0?Math.PI:0)}
  n.m.position.set(n.x,Math.abs(Math.sin(now*3+n.x))*.03,n.z);n.m.rotation.y=-n.yaw;n.b.position.set(n.x,2.55,n.z);const d=Math.hypot(me.x-n.x,me.z-n.z);if(d<nd){nd=d;near=n}n.say-=dt;if(n.say<=0)n.b.visible=false}
 X.sp-=dt;if(near&&X.sp<=0&&nd<4){sayTo(near.b,deal(near.pool));near.say=6;X.sp=9}
 if(near&&near.prof&&nd<2.6)return['E  Ask the professor a question',()=>{const q=deal(near.pool);toast(q,6);sayTo(near.b,q);near.say=7}];
 for(const t of X.trig)if(Math.hypot(t.x-me.x,t.z-me.z)<t.r)return[t.label,t.fn];
 const rm=X.roomAt(me.x,me.z);
 if(rm&&A.cur!==rm){A.cur=rm;const code=A.code,real=rm.real||rm.special;
  if(rm.core){}else{const txt=rm.name===ins.want?`This is it. ${code} ${rm.name}.`:`${code} ${rm.name}${real?', '+CATTXT[rm.cat]:''}`,ex=real&&rm.placed?` About ${rm.placed} seats.`:'';toast(txt+ex+(real?roomNote(code,rm.name):''),rm.name===ins.want?5:3.2);if(rm.name===ins.want){chime([523,659,784]);ins.want=null}}}
 else if(!rm)A.cur=null;
 return null};
const enterAcad=(code,room)=>{const t=targets[code],pr=PR[code];if(!t||!pr)return false;
 const keep=ins?ins.out:{x:me.x,z:me.z,yaw:me.yaw,y:me.y},want=room&&ROOMS[code]&&ROOMS[code].includes(room)?room:null,at={x:me.x,z:me.z};
 if(ins)dispose();hideBubbles();st.fly=false;speedUi();
 ins={k:code,b:t.b,f:floorsOf(code),list:Array.from({length:pr.f1-pr.f0+1},(_,i)=>pr.f0+i),out:keep,want,n:pr.ent,segs:[],cells:[],hi:pr.H-.45,tick:acTick,scene:null,ac:{code,pr,f:pr.ent,X:null,cur:null}};
 st.ride=0;me.sc.visible=false;$('mini').hidden=true;
 try{goFloor(code,pr.ent,{door:[at.x,at.z]})}catch(e){ins=null;me.sc.visible=true;$('mini').hidden=false;return false}
 return true};
for(const code in PR)CUSTOM_IN[code]=room=>enterAcad(code,room);
if(typeof window!=='undefined')window.__acad={PR,layout,assign,buildFloor,rf};
}
