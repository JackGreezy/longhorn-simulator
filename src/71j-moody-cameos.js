/* ---------- 71j: Moody Center cameos (UT basketball coaches and legends). Runs right after 71b2-moody.js. No edit to 71b2 is needed.
   Hooks: wraps CUSTOM_IN.MOODY (like 71h wraps enterCapitol); after the interior opens (ins.k==='MOODY') it adds ONE group to the Moody `world` group
   and wraps ins.tick, so the base prompt chain is unchanged and everything is disposed by 70-inside dispose() on leave.
   The 71b2 internals (S, menu, place) are closed over, so: the seat/view prompt is wrapped to offer "Meet the legends", and "Go there" sets me.x/me.z directly.
   All figures are original low-poly shapes (no photos, logos or team marks). Lines are written for the game, never real quotes; the nameplates say (cameo, parody).
   Deceased people (Slater Martin, Tiffany Jackson, Lance Blanks) get plaques only. Facts and URLs: data-prep/moody-cameos.md ---------- */
{
const HC=12.24;/* concourse height, = Y0+RR*RISE in 71b2 */
const PI=Math.PI,hyp=Math.hypot,ab=Math.abs;
const ORG='#bf5700',WHT='#f4f1ea',NAVY='#15233f',BLK='#23252a';
const RIM={x:12.65,y:3.05,z:0};
/* ---- who is here: court / courtside (k:'c', y 0, only in basketball setup) and concourse / terrace (k:'k', y HC) ---- */
const CAST=[
 {id:'miller',n:'Sean Miller',role:"men's head coach",grp:'court',where:'South sideline, pacing with a clipboard',k:'c',x:-8,z:8.3,pace:{x0:-10.5,x1:-5.5,ry:0},s:1.04,sh:NAVY,pt:'#2a2c33',sk:'#e9bf98',hr:'#3b3228',tie:ORG,ls:1,clip:1,
  lines:["Good defense starts with feet. Good coffee starts with the line at the stand.","I am pacing so the clipboard gets its steps in.","Box out first, rebound second, apologize to the person you boxed out third.","Come back at tip. The Corral is loud, and I like loud.","Ten thousand people and one scoreboard. Nobody has asked for a timeout."],
  facts:["Texas men's head coach since March 2025 (the 27th in program history).","Before Texas: Xavier (two stints) and Arizona, with Elite Eight trips in 2008 (Xavier) and 2011, 2014, 2015 (Arizona).","Texas went 21-15 in 2025-26 and reached the Sweet 16."]},
 {id:'schaefer',n:'Vic Schaefer',role:"women's head coach",grp:'court',where:'North sideline, pacing with a clipboard',k:'c',x:8,z:-8.3,pace:{x0:5.5,x1:10.5,ry:PI},s:1.02,sh:ORG,pt:BLK,sk:'#e9bf98',hr:'#6f6f72',long:0,clip:1,
  lines:["Defense wins the arguments nobody else wants to have.","Hustle plays are free. I keep a list of them on this clipboard.","Bring energy and good shoes. This floor is shiny.","Final Four trips are nice. The next practice rep is nicer.","Loud crowd tonight? Good. The ball likes an audience."],
  facts:["Texas women's head coach since April 2020.","Texas reached the Final Four in 2025 and 2026.","Earlier he led Mississippi State to the national title game in 2017 and 2018."]},
 {id:'durant',n:'Kevin Durant',role:'Longhorn legend',grp:'court',where:'East basket, shooting jumpers (pass the ball back!)',k:'c',x:9,z:5.6,face:[3.65,-5.6],s:1.13,sh:ORG,pt:ORG,sk:'#8a5a3a',hr:'#1b1512',num:35,shorts:1,kd:1,
  lines:["Rebound for me? One pass back and I keep the net busy.","Shooting is a long conversation between wrist and rim.","Texas, number thirty-five. That one fits on any banner.","Nice gym. The ceiling is high enough for the ball to think.","Stand under the hoop and press E when the ball stops. Easy."],
  facts:["Texas, 2006-07 (one season). His No. 35 is retired by Texas.","Naismith and Wooden national player of the year as a freshman, the first freshman to win a national player of the year award.","Big 12 Player of the Year and a consensus first-team All-American in 2007."]},
 {id:'ford',n:'T.J. Ford',role:'Longhorn legend',grp:'seats',where:'Courtside, west side',k:'c',sit:1,x:-17.2,z:-6.0,face:[1,0],s:.95,sh:WHT,pt:'#2d3f5e',sk:'#a8734b',hr:'#16110e',num:11,
  lines:["Point guards are people who pass faster than they talk.","Eleven. Easy number. Easy to count assists with it.","Quick feet, quicker eyes. That is the whole job.","Great view from the first row. No screens, only sneakers."],
  facts:["Texas, 2001-03. His No. 11 is retired, the first for a Texas basketball player.","2003 Naismith and Wooden national player of the year.","Led the nation in assists as a freshman and took Texas to the 2003 Final Four, its first since 1947."]},
 {id:'ivey',n:'Royal Ivey',role:'Longhorn legend',grp:'seats',where:'Courtside, west side',k:'c',sit:1,x:-17.2,z:-1.0,face:[1,0],s:1.04,sh:ORG,pt:'#2d2d30',sk:'#8a5a3a',hr:'#16110e',
  lines:["Defense is the best offense you never put in the box score.","Coaching is basketball with a whiteboard and a lot of patience.","Hello from the first row. Mind the squeaks."],
  facts:["Texas, 2000-04; Texas's all-time leader in games started (126).","Two-time Big 12 All-Defensive team (2003, 2004).","Now an assistant coach with the Houston Rockets and head coach of South Sudan's national team."]},
 {id:'mays',n:'Travis Mays',role:'Longhorn legend (BMW trio)',grp:'seats',where:'Courtside, west side',k:'c',sit:1,x:-17.2,z:5.8,face:[1,0],s:1.02,sh:ORG,pt:'#2d3f5e',sk:'#8a5a3a',hr:'#16110e',
  lines:["The three of us were nicknamed BMW. I still prefer sneakers.","Score twenty, then keep guarding. That was the deal.","Court level means you hear the squeak. That is music.","The 1990 Elite Eight run: good memories and a lot of laps."],
  facts:["Texas, 1986-90; second on Texas's all-time men's scoring list (2,279 points).","First player to win back-to-back Southwest Conference Player of the Year awards (1989, 1990).","With Lance Blanks and Joey Wright, nicknamed BMW in 1989-90; that team reached the Elite Eight."]},
 {id:'wright',n:'Joey Wright',role:'Longhorn legend (BMW trio)',grp:'seats',where:'Courtside, west side',k:'c',sit:1,x:-17.2,z:6.4,face:[1,0],s:.99,sh:WHT,pt:'#2d2d30',sk:'#e0b08a',hr:'#4a3626',
  lines:["Point guard on the BMW line. I still know where the pass goes.","Coaching took me across an ocean. The pass looks the same from here.","Quick hands, quicker eyes, and a seat with a view."],
  facts:["Texas point guard, 1988-91 (transferred from Drake); first-team All-Southwest Conference in 1991.","One third of the BMW trio with Travis Mays and Lance Blanks.","Won an Australian NBL title as a coach in 2007 (Adelaide 36ers head coach, 2013-2020)."]},
 {id:'aldridge',n:'LaMarcus Aldridge',role:'Longhorn legend',grp:'seats',where:'Courtside, east side',k:'c',sit:1,x:17.2,z:-0.4,face:[-1,0],s:1.14,sh:ORG,pt:'#2d2d30',sk:'#6f4a32',hr:'#16110e',
  lines:["Long arms are great for rebounds and for reaching the top shelf of the nachos.","A fadeaway is leaning back, being confident, and hoping the rim has manners.","A post move is a dance with a very serious partner.","Great seat. Plenty of legroom. Mostly."],
  facts:["Texas, 2004-06 (two seasons); 13.5 points and 8.2 rebounds a game over 53 games.","2006 Big 12 Defensive Player of the Year and NABC third-team All-American.","Later a long NBA career."]},
 {id:'davis',n:'Clarissa Davis',role:'Longhorn legend',grp:'seats',where:'Courtside, east side',k:'c',sit:1,x:17.2,z:-6.0,face:[-1,0],s:.99,sh:ORG,pt:'#2d2d30',sk:'#a8734b',hr:'#16110e',long:1,num:24,
  lines:["Thirty-four wins is thirty-four ordinary Tuesdays done right.","Number twenty-four hangs in the rafters. It looks comfortable up there.","Score first, smile second, hug the trainer third.","Defense is a team sport. So is cheering."],
  facts:["Texas, 1985-89; her No. 24 is retired (2020).","1986 NCAA Final Four Most Outstanding Player on Texas's 34-0 champions; Naismith player of the year in 1987 and 1989.","Women's Basketball Hall of Fame, 2006."]},
 {id:'ethridge',n:'Kamie Ethridge',role:'Longhorn legend',grp:'seats',where:'Courtside, east side',k:'c',sit:1,x:17.2,z:5.8,face:[-1,0],s:.96,sh:ORG,pt:'#2d2d30',sk:'#e9bf98',hr:'#8c6a3c',num:33,
  lines:["Point guards read the floor like a map. Mine usually said go left.","A good pass makes two people happy.","Sidelines are long. Wear good shoes.","Thirty-three. A number that always shows up on time."],
  facts:["Texas point guard, 1982-86; set the school record for assists; her No. 33 was retired in 2019, the first for a female Longhorn.","Helped Texas go 34-0 and win the 1986 NCAA title; 1986 Wade Trophy and Honda-Broderick Cup.","Olympic gold in 1988; head coach at Washington State since 2018."]},
 {id:'barnes',n:'Rick Barnes',role:'former Texas head coach',grp:'terrace',where:'Club terrace',k:'k',x:-10.2,z:-36.3,face:[0,1],s:1.04,sh:'#2d3f5e',pt:'#2d2d30',sk:'#e9bf98',hr:'#c7c7c7',ls:1,
  lines:["Seventeen seasons here, and the popcorn has improved.","Final Four in 2003. Still looks good on any wall.","Defense and rebounding. The rest is decoration.","I coach in Tennessee now, but orange is still a great color."],
  facts:["Texas head coach 1998-2015: 402-180, the most wins in Texas men's history.","Led Texas to the 2003 Final Four, its first in more than 50 years.","Head coach at Tennessee since 2015."]},
 {id:'conradt',n:'Jody Conradt',role:'former Texas head coach',grp:'terrace',where:'Club terrace',k:'k',x:-3.9,z:-36.3,face:[0,1],s:.97,sh:ORG,pt:'#2d2d30',sk:'#e9bf98',hr:'#d8d3c8',long:0,
  lines:["A perfect season is thirty-four wins in a row. Ask the 1986 team.","Preparation is the quiet part of the game.","Good crowds are built one nice moment at a time.","Thirty-one seasons: 1976 to 2007. I counted them in practices."],
  facts:["Texas women's head coach 1976-2007; 783-245 at Texas.","1986 NCAA champions, 34-0, the first undefeated women's champion.","Naismith Hall of Fame, 1998; inaugural Women's Basketball Hall of Fame class, 1999."]},
 {id:'penders',n:'Tom Penders',role:'former Texas head coach',grp:'terrace',where:'Club terrace',k:'k',x:3.9,z:-36.3,face:[0,1],s:1.0,sh:'#7a2b1a',pt:'#2d2d30',sk:'#e9bf98',hr:'#cfcfd2',long:0,
  lines:["The 1990 Elite Eight team ran like it was a fire drill.","Fast break, fast thoughts, faster feet.","Good view from up here. The court has never looked this shiny."],
  facts:["Texas head coach 1988-98; 208-110.","Reached the Elite Eight in 1990 and the Sweet 16 in 1997.","Eight NCAA tournament trips at Texas."]},
 {id:'augustin',n:'D.J. Augustin',role:'Longhorn legend',grp:'terrace',where:'Club terrace',k:'k',x:10.2,z:-36.3,face:[0,1],s:.96,sh:WHT,pt:'#2d3f5e',sk:'#8a5a3a',hr:'#16110e',
  lines:["Quick first step, quicker second thought.","A good pick-and-roll is a conversation between two people who trust each other.","The Cousy Award is for point guards. I am a point guard. The math works.","The terrace has the best view. Courtside has the best squeak."],
  facts:["Texas, 2006-08; 2008 Bob Cousy Award winner and consensus first-team All-American.","19.2 points and 5.8 assists a game as a sophomore (2007-08).","Retired from playing in November 2024; joined the Houston Rockets front office in June 2025."]},
 {id:'smith',n:'Annette Smith-Knight',role:'Longhorn legend',grp:'walk',where:'Legends Walk, east concourse',k:'k',x:53.4,z:-6.0,face:[.8,.6],s:.98,sh:ORG,pt:'#2d2d30',sk:'#8a5a3a',hr:'#16110e',long:1,num:15,
  lines:["Scorers keep score. Leaders keep the team in the game.","Fifteen has good company in the rafters.","The points are nice. The 34-0 season is nicer.","Make the extra pass. It is free."],
  facts:["Texas's all-time leading scorer (2,523 points); her No. 15 was retired in 2022.","Member of the 1986 NCAA champions (34-0).","Women's Basketball Hall of Fame, class of 2013."]},
 {id:'lloyd',n:'Andrea Lloyd-Curry',role:'Longhorn legend',grp:'walk',where:'Legends Walk, east concourse',k:'k',x:54.6,z:-5.1,face:[-.8,-.6],s:1.06,sh:ORG,pt:'#2d2d30',sk:'#e9bf98',hr:'#a9793f',long:1,num:25,
  lines:["Rebound, outlet, run. That is the whole alphabet.","Twenty-five is a good size for a long reach.","A clean box-out beats a loud one.","Gold is nice. Passing the ball is nicer."],
  facts:["Texas, 1983-87; wore No. 25 on the 1986 NCAA champions.","Kodak All-American in 1987; Olympic gold in 1988.","Women's Basketball Hall of Fame, 2007."]},
 {id:'brown',n:'Edwina Brown',role:'Longhorn legend',grp:'walk',where:'Legends Walk, east concourse',k:'k',x:53.4,z:-1.6,face:[.8,.6],s:.97,sh:ORG,pt:'#2d2d30',sk:'#8a5a3a',hr:'#16110e',long:1,
  lines:["Pull-up jumper, glance at the clock, smile at the bench.","Big 12 tournaments make good memories and sore feet.","Guards win games in the last two minutes by staying calm."],
  facts:["Texas, 1996-2000; wore No. 24.","2000 Wade Trophy winner and Big 12 Tournament Most Outstanding Player.","Kodak and USBWA All-American in 2000."]},
 {id:'atkins',n:'Ariel Atkins',role:'Longhorn alumna',grp:'walk',where:'Legends Walk, east concourse',k:'k',x:54.6,z:-.7,face:[-.8,-.6],s:1.0,sh:WHT,pt:'#2d3f5e',sk:'#8a5a3a',hr:'#16110e',long:1,
  lines:["Defense is a quiet kind of loud.","Championship rings are nice. Good rotations are nicer.","Stay low, stay loud, stay in front of your player.","Austin has great barbecue. This arena has great popcorn."],
  facts:["Texas, 2014-18.","2019 WNBA champion with the Washington Mystics; 2020 Tokyo Olympic gold with Team USA.","Listed with the Los Angeles Sparks after an April 2026 trade."]},
 {id:'harmon',n:'Rori Harmon',role:'Longhorn alumna',grp:'walk',where:'Legends Walk, east concourse',k:'k',x:53.0,z:-3.9,face:[0,1],s:.9,sh:ORG,pt:'#2d2d30',sk:'#8a5a3a',hr:'#16110e',long:1,
  lines:["Quick hands, quick feet, quicker hello.","Point guards keep the whole team on the same page. Sometimes literally.","Draft night felt like the longest fast break.","Longhorn for life is a good place to start."],
  facts:["Texas guard, 2021-26.","Drafted 34th overall by the Washington Mystics in April 2026.","Texas's 14th WNBA draft pick (per Texas Athletics)."]},
 {id:'booker',n:'Madison Booker',role:'current Longhorn star',grp:'walk',where:'Legends Walk, east concourse',k:'k',x:53.0,z:-2.9,face:[0,-1],s:1.0,sh:ORG,pt:'#2d2d30',sk:'#8a5a3a',hr:'#16110e',long:1,num:35,
  lines:["I picked thirty-five on purpose. You can ask the guy shooting at the other end.","Another game, another chance to get to the rim.","A Final Four is a long hallway. Keep walking.","Passing lanes are hallways. I take the shortcuts."],
  facts:["Texas forward, 2023-present; wears No. 35, chosen in honor of Kevin Durant.","AP first-team All-American in 2025 and 2026; Texas reached the Final Four both years.","Listed as a senior on the 2026-27 Texas roster (return not found in an official announcement)."]}
];
const TRIB=[
 {id:'martin',n:'Slater Martin',z:-5.3,cell:0,yrs:'1925-2012',facts:["Texas guard 1943-44 and 1946-49 (Navy service in between); No. 15 retired by Texas in 2009.","Five-time NBA champion and seven-time NBA All-Star.","Naismith Memorial Basketball Hall of Fame, 1982."]},
 {id:'jackson',n:'Tiffany Jackson',z:-2.8,cell:1,yrs:'Texas 2003-2007',facts:["Texas forward, 2003-07; 2004 USBWA National Freshman of the Year; three-time first-team All-Big 12.","Drafted 5th overall by the New York Liberty in 2007 and played nine WNBA seasons.","Passed away October 3, 2022. Her teammates and fans remember her warmth as much as her game."]},
 {id:'blanks',n:'Lance Blanks',z:-0.3,cell:2,yrs:'Texas 1988-1990',facts:["Texas guard, 1988-90; one third of the BMW trio with Travis Mays and Joey Wright.","Holds the Texas record for points by a two-year player (1,322).","Longhorn Hall of Honor, 2007. Passed away May 3, 2023."]}
];
const NUMS=[35,11,24,33,25,15];
const LINES_KD_OK=["Appreciate it.","Right on the money.","That is a good outlet.","Thanks, teammate."];
const WX=59.4;/* alcove wall plane (x) */
/* ---- helpers ---- */
const ang=(a,b)=>{let d=(b-a)%(PI*2);if(d>PI)d-=PI*2;if(d<-PI)d+=PI*2;return d};
const faceRy=(fx,fz)=>Math.atan2(-fx,-fz+0);/* a figure faces -z at ry 0 */
const faceYawMe=(tx,tz)=>Math.atan2(tx-me.x,-(tz-me.z));
const NIC=new Map(),NI=g=>{let r=NIC.get(g);if(!r){r=g.index?g.toNonIndexed():g;NIC.set(g,r)}return r};
const GC=new Map(),GG=(k,f)=>{let g=GC.get(k);if(!g){g=f();GC.set(k,g)}return g};
const cyl=(a,b,h,n)=>new T.CylinderGeometry(a,b,h,n,1);
const SH=Math.hypot(.3,.75,.55);
function mkB(UW){const p=[],n=[],c=[],u=[],col=new T.Color(),v=new T.Vector3(),nm=new T.Matrix3();
 return{part(g,m,hex){const gg=NI(g),pa=gg.attributes.position,na=gg.attributes.normal;nm.getNormalMatrix(m);col.set(hex);
   for(let i=0;i<pa.count;i++){v.fromBufferAttribute(pa,i).applyMatrix4(m);p.push(v.x,v.y,v.z);v.fromBufferAttribute(na,i).applyMatrix3(nm).normalize();n.push(v.x,v.y,v.z);const s=.64+.36*Math.max(0,(v.x*.3+v.y*.75+v.z*.55)/SH);c.push(col.r*s,col.g*s,col.b*s);u.push(UW[0],UW[1])}},
  quad(a,b,cc,d,uv,w){const nx=(b[1]-a[1])*(cc[2]-a[2])-(b[2]-a[2])*(cc[1]-a[1]),ny=(b[2]-a[2])*(cc[0]-a[0])-(b[0]-a[0])*(cc[2]-a[2]),nz=(b[0]-a[0])*(cc[1]-a[1])-(b[1]-a[1])*(cc[0]-a[0]),L=hyp(nx,ny,nz)||1;
   const V=[[a,uv[0],uv[2]],[b,uv[0],uv[3]],[cc,uv[1],uv[3]],[a,uv[0],uv[2]],[cc,uv[1],uv[3]],[d,uv[1],uv[2]]];for(const[q,uu,vv]of V){p.push(q[0],q[1],q[2]);n.push(nx/L,ny/L,nz/L);c.push(w,w,w);u.push(uu,vv)}},
  geo(){const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setAttribute('normal',new T.Float32BufferAttribute(n,3));g.setAttribute('color',new T.Float32BufferAttribute(c,3));g.setAttribute('uv',new T.Float32BufferAttribute(u,2));return g},
  get tris(){return p.length/9}}}
/* ---- atlas: white texel, jersey numbers, header, three tribute plaques ---- */
const CELL={w:[0,0,8,8],num:i=>[16+i*136,16,128,128],head:[16,160,960,128],trib:i=>[16+i*336,304,320,192]};
function mkAtlas(){return canvas(1024,512,(g,W,H)=>{g.clearRect(0,0,W,H);g.fillStyle='#fff';g.fillRect(0,0,8,8);
 NUMS.forEach((nn,i)=>{const[x,y,w,h]=CELL.num(i);g.save();g.translate(x+w/2,y+h/2+4);g.textAlign='center';g.textBaseline='middle';g.font='900 100px "Public Sans",Arial,sans-serif';g.lineWidth=10;g.strokeStyle='#15233f';g.strokeText(String(nn),0,0);g.fillStyle='#fff';g.fillText(String(nn),0,0);g.restore()});
 {const[x,y,w,h]=CELL.head;g.fillStyle='#14233a';g.fillRect(x,y,w,h);g.strokeStyle='#ffd9a8';g.lineWidth=4;g.strokeRect(x+6,y+6,w-12,h-12);g.fillStyle='#ffd9a8';g.textAlign='center';g.textBaseline='middle';g.font='800 62px "Public Sans",Arial,sans-serif';g.fillText('LEGENDS WALK',x+w/2,y+52);g.fillStyle='#f2b27c';g.font='600 28px "Public Sans",Arial,sans-serif';g.fillText('Texas basketball, with respect. Press E to browse',x+w/2,y+98)}
 TRIB.forEach((t,i)=>{const[x,y,w,h]=CELL.trib(i);g.fillStyle='#1b1a1a';g.fillRect(x,y,w,h);g.strokeStyle='#d9b878';g.lineWidth=5;g.strokeRect(x+6,y+6,w-12,h-12);g.textAlign='center';g.textBaseline='middle';g.fillStyle='#d9b878';g.font='600 22px "Public Sans",Arial,sans-serif';g.fillText('IN MEMORY',x+w/2,y+32);g.fillStyle='#fff';g.font='800 36px "Public Sans",Arial,sans-serif';const k=Math.min(1,(w-40)/g.measureText(t.n.toUpperCase()).width);g.save();g.translate(x+w/2,y+84);g.scale(k,1);g.fillText(t.n.toUpperCase(),0,0);g.restore();g.fillStyle='#e8d9bd';g.font='600 26px "Public Sans",Arial,sans-serif';g.fillText(t.yrs,x+w/2,y+128);g.fillStyle='#bf5700';g.fillRect(x+w/2-30,y+150,60,4);g.fillStyle='#d9b878';g.font='500 20px "Public Sans",Arial,sans-serif';g.fillText('Texas basketball',x+w/2,y+174)})})}
const uvOf=(c,W=1024,H=512)=>[(c[0]+1)/W,(c[0]+c[2]-1)/W,1-(c[1]+c[3]-1)/H,1-(c[1]+1)/H];
/* ---- figure: parts in a frame with feet at y=0, facing -z. o: sit, shorts, long (long sleeves), hr, sh, pt, sk, tie, clip, num, arms:'down'|'up', legs:false (animated) ---- */
const BOXG=()=>GG('box',()=>new T.BoxGeometry(1,1,1)),ICO0=()=>GG('i0',()=>new T.IcosahedronGeometry(1,0)),ICO1=()=>GG('i1',()=>new T.IcosahedronGeometry(1,1));
function body(B,m0,o,UVn){const sit=!!o.sit,dy=sit?-.25:0,sk=o.sk,sh=o.sh;
 const P=(g,x,y,z,sx,sy,sz,rx,ry,rz,hex)=>B.part(g,m0.clone().multiply(M(x,y+dy,z,sx,sy,sz,rx,ry,rz)),hex);
 P(GG('t',()=>cyl(.2,.165,.62,7)),0,1.13,0,1,1,.74,0,0,0,sh);
 P(GG('hip',()=>cyl(.185,.19,.2,7)),0,.77,0,1,1,.78,0,0,0,o.pt);
 P(GG('nk',()=>cyl(.05,.055,.1,5)),0,1.49,0,1,1,1,0,0,0,sk);
 P(ICO1(),0,1.62,0,.115,.14,.125,0,0,0,sk);
 const hr=o.hr;if(o.hair!=='none'){P(ICO0(),0,1.665,.03,.134,.118,.138,0,0,0,hr);if(o.long)P(BOXG(),0,1.5,.115,.26,.34,.07,0,0,0,hr)}
 if(o.tie)P(BOXG(),0,1.2,-.148,.05,.3,.02,0,0,0,o.tie);
 const arm=(sx,t1,t2,ph)=>{const s0=m0.clone().multiply(M(sx*.255,1.36+dy,0,1,1,1,t1,0,ph*sx));
  B.part(GG('slv',()=>cyl(.062,.056,.26,5)),s0.clone().multiply(M(0,-.13,0)),sh);
  const el=s0.clone().multiply(M(0,-.26,0,1,1,1,t2,0,0));
  B.part(GG('fa',()=>cyl(.048,.04,.3,5)),el.clone().multiply(M(0,-.15,0)),o.ls?sh:sk);
  B.part(ICO0(),el.clone().multiply(M(0,-.31,0,.055,.07,.055)),sk);return el};
 if(o.arms==='up'){arm(-1,2.75,.15,.12);arm(1,2.75,.15,.12)}
 else if(o.arms==='shoot'){arm(-1,2.2,.7,.1);arm(1,2.2,.7,.1)}
 else if(o.clip){arm(-1,.12,.0,.1);const el=arm(1,.55,1.5,-.05);const B0=el.clone().multiply(M(0,-.3,-.03));B.part(BOXG(),B0.clone().multiply(M(0,-.04,0,.26,.34,.03)),'#2d2f34');B.part(BOXG(),B0.clone().multiply(M(0,-.04,-.018,.22,.29,.01)),'#e9e3d0')}
 else if(sit){arm(-1,.7,1.1,.08);arm(1,.7,1.1,.08)}
 else{arm(-1,.05,.08,.09);arm(1,.05,.08,.09)}
 if(o.num!=null){const i=NUMS.indexOf(o.num);if(i>=0){const uv=uvOf(CELL.num(i)),T3=(x,y,z)=>{const v=new T.Vector3(x,y+dy,z).applyMatrix4(m0);return[v.x,v.y,v.z]};
  const q=(zz,w,y0)=>B.quad(T3(-w/2,y0,zz),T3(-w/2,y0+w,zz),T3(w/2,y0+w,zz),T3(w/2,y0,zz),zz>0?uv:[uv[1],uv[0],uv[2],uv[3]],1);
  q(.158,.2,1.1);q(-.158,.15,1.2)}}
 if(o.legs!==false)for(const sx of[-1,1])legs(B,m0,o,sx,sit?'sit':'stand')}
/* one leg + shoe; hip at y=hy relative to the matrix origin; mode 'stand' (hip .82), 'sit', or 'pivot' (hip at origin) */
function legs(B,m0,o,sx,mode){const hx=sx*.1,pivot=mode==='pivot',hy=pivot?0:.82,sh=o.shoe||'#f2f2f2';
 const P=(g,x,y,z,sX,sY,sZ,rx,hex)=>B.part(g,m0.clone().multiply(M(x,y,z,sX,sY,sZ,rx,0,0)),hex);
 if(mode==='sit'){P(GG('th',()=>cyl(.09,.075,.42,5)),hx,.55,-.2,1,1,1,PI/2,o.pt);P(GG('sn',()=>cyl(.07,.055,.5,5)),hx,.27,-.42,1,1,1,0,o.shorts?o.sk:o.pt);P(BOXG(),hx,.04,-.5,.12,.07,.26,0,sh);return}
 if(o.shorts){P(GG('sh1',()=>cyl(.09,.085,.34,5)),hx,hy-.17,0,1,1,1,0,o.pt);P(GG('sh2',()=>cyl(.07,.058,.46,5)),hx,hy-.57,0,1,1,1,0,o.sk)}
 else P(GG('lg',()=>cyl(.088,.065,.8,5)),hx,hy-.4,0,1,1,1,0,o.pt);
 P(BOXG(),hx,hy-.78,-.05,.12,.07,.26,0,sh)}
/* ---- build everything for one entered Moody ---- */
function addCameos(sc,world){
 const tex=mkAtlas(),MAT=new T.MeshBasicMaterial({map:tex,vertexColors:true,alphaTest:.4,side:T.DoubleSide});
 const UW=[4/1024,1-4/512];
 const X={sc,world,MAT,t:0,last:performance.now()/1000,c:[],bb:true,say:null,sayT:0,kd:null,chat:2,pend:null,lastA:null,reb:0,tris:0,calls:0};
 const gC=new T.Group(),gK=new T.Group();world.add(gC,gK);X.gC=gC;X.gK=gK;
 const mesh=(B,parent,pos)=>{const m=new T.Mesh(B.geo(),MAT);m.frustumCulled=false;if(pos)m.position.set(pos[0],pos[1],pos[2]);parent.add(m);X.tris+=B.tris;X.calls++;return m};
 const mat0=(c,s)=>M(c.x,c.k==='k'?HC:0,c.z,s,s,s,0,faceRy(c.face?c.face[0]:0,c.face?c.face[1]:-1),0);
 const BS=mkB(UW),BK=mkB(UW);/* static: court seats, concourse */
 for(const c of CAST){c.fy=c.k==='k'?HC:0;c.vis=true;c.ci=0;c.cd=2+Math.random()*4;c.sc=c.s;
  if(c.kd||c.pace)continue;
  body(c.k==='k'?BK:BS,mat0(c,c.s),c,null)}
 /* alcove: dark wall panel, header, three tribute plaques, bench */
 {const P=(g,x,y,z,sx,sy,sz,hex)=>BK.part(g,M(x,y+HC,z,sx,sy,sz),hex);
  P(BOXG(),WX+.1,0,-2.8,.12,3.9,8.2,'#2a2118');P(BOXG(),WX+.03,3.55,-2.8,.05,.08,7.4,'#d9b878');P(BOXG(),WX+.03,.4,-2.8,.05,.06,7.4,'#d9b878');
  P(BOXG(),WX-1.1,0,-2.8,.55,.46,3.2,'#6b4a2f');P(BOXG(),WX-1.1,.46,-2.8,.6,.05,3.3,'#3a2a1b');
  const hv=uvOf(CELL.head);BK.quad([WX,HC+2.7,-6.3],[WX,HC+3.63,-6.3],[WX,HC+3.63,.7],[WX,HC+2.7,.7],hv,1);
  TRIB.forEach((t,i)=>{const uv=uvOf(CELL.trib(i)),z0=t.z-1.1,z1=t.z+1.1,y0=HC+.95,y1=HC+2.28;t.x=WX-.5;BK.quad([WX,y0,z0],[WX,y1,z0],[WX,y1,z1],[WX,y0,z1],uv,1)})}
 mesh(BS,gC);mesh(BK,gK);
 /* animated: coaches with two leg pivots */
 const anim=(c)=>{const g=new T.Group(),s=c.s,m0=M(0,0,0,s,s,s),B=mkB(UW);body(B,m0,Object.assign({},c,{legs:false}),null);const bm=mesh(B,g);
  const mkLeg=(sx)=>{const L=mkB(UW);legs(L,M(0,0,0,s,s,s),c,sx,'pivot');const m=mesh(L,g,[0,.82*s,0]);return m};
  c.g=g;c.lL=mkLeg(-1);c.lR=mkLeg(1);g.position.set(c.x,0,c.z);g.rotation.y=c.pace?c.pace.ry:faceRy(c.face[0],c.face[1]);gC.add(g);c.ph=Math.random()*6;c.dir=1;c.u=Math.random();c.wait=0;c.ry=g.rotation.y;return g};
 for(const c of CAST)if(c.pace)anim(c);
 /* Durant: two bodies (arms down / arms up), swapped; own leg-free hop */
 {const c=CAST.find(q=>q.kd),g=new T.Group(),s=c.s;c.g=g;g.position.set(c.x,0,c.z);g.rotation.y=faceRy(c.face[0],c.face[1]);gC.add(g);
  const b0=mkB(UW),b1=mkB(UW);body(b0,M(0,0,0,s,s,s),Object.assign({},c,{arms:'down'}),null);body(b1,M(0,0,0,s,s,s),Object.assign({},c,{arms:'up'}),null);
  c.b0=mesh(b0,g);c.b1=mesh(b1,g);c.b1.visible=false;X.calls--;X.tris-=b1.tris;
  const ball=new T.Mesh(new T.SphereGeometry(.12,8,6),new T.MeshBasicMaterial({color:'#d2691e'}));gC.add(ball);X.calls++;X.tris+=80;
  X.kd={c,ball,ph:'hold',t:0,x:0,y:.5,z:0,vx:0,vy:0,vz:0,made:true,wait:0,from:null,passed:false,fx:0,fz:0,T:1.1}}
 /* nameplates (sprites, shown only when close) */
 for(const c of CAST){const cv=document.createElement('canvas');cv.width=512;cv.height=112;const g=cv.getContext('2d');g.fillStyle='rgba(21,35,63,.9)';g.fillRect(0,0,512,112);g.strokeStyle='#f2b27c';g.lineWidth=3;g.strokeRect(2,2,508,108);g.fillStyle='#fff';g.textAlign='center';g.textBaseline='middle';g.font='800 44px "Public Sans",Arial,sans-serif';g.fillText(c.n,256,42,480);g.fillStyle='#f2b27c';g.font='600 26px "Public Sans",Arial,sans-serif';g.fillText('(cameo, parody)',256,86,480);
  const t=new T.CanvasTexture(cv);t.colorSpace=T.SRGBColorSpace;const sp=new T.Sprite(new T.SpriteMaterial({map:t,fog:false}));sp.scale.set(2.1,2.1*.219,1);sp.visible=false;sp.renderOrder=5;(c.k==='k'?gK:gC).add(sp);c.tag=sp}
 X.b=bubble('#bf5700');X.b.s.removeFromParent();sc.add(X.b.s);X.b.s.visible=false;
 CAST.forEach(c=>{c.px=c.x;c.pz=c.z});
 return X}
/* ---- per frame ---- */
const curY=X=>-X.world.position.y;/* floor height under the player in world-local metres */
const hereOk=(X,c)=>c.vis&&ab(curY(X)-c.fy)<2.8;
function say(X,c,txt,dur=4.2){X.say=c;X.sayT=dur;write(X.b,txt);X.b.s.visible=true}
function simKD(X,dt){const K=X.kd,c=K.c,hx=c.x,hz=c.z,ball=K.ball;K.t+=dt;
 const hand=()=>[hx+.12,1.0+Math.abs(Math.sin(K.t*8))*.5,hz-.28];
 if(K.ph==='hold'){const p=hand();ball.position.set(p[0],p[1],p[2]);c.b0.visible=true;c.b1.visible=false;c.g.position.y=0;if(K.t>.95){K.ph='rise';K.t=0}}
 else if(K.ph==='rise'){const k=Math.min(1,K.t/.4);c.b0.visible=false;c.b1.visible=true;c.g.position.y=Math.sin(k*PI)*.16*c.s;ball.position.set(hx+.04,(1.9+.9*k)*c.s,hz-.12);
  if(k>=1){K.ph='fly';K.t=0;K.x0=ball.position.x;K.y0=ball.position.y;K.z0=ball.position.z;K.made=Math.random()<.72;K.tx=RIM.x-(K.made?0:.27);K.tz=RIM.z+(K.made?0:.14);const T0=1.05;K.T=T0;K.vy=(RIM.y-K.y0+4.9*T0*T0)/T0}}
 else if(K.ph==='fly'){const k=Math.min(1,K.t/K.T),t=K.t;c.g.position.y=0;ball.position.set(K.x0+(K.tx-K.x0)*k,K.y0+K.vy*Math.min(t,K.T)-4.9*Math.min(t,K.T)**2,K.z0+(K.tz-K.z0)*k);
  if(k>=1){if(K.made){K.ph='drop';K.x=K.tx;K.y=RIM.y;K.z=K.tz;K.vx=-.15;K.vz=.05;K.vy=-1.2;K.t=0}else{K.ph='drop';K.x=K.tx;K.y=RIM.y;K.z=K.tz;K.vx=-2.4;K.vz=(Math.random()-.5)*2.2;K.vy=2.4;K.t=0}c.b0.visible=true;c.b1.visible=false}}
 else if(K.ph==='drop'){K.vy-=9.8*dt;K.x+=K.vx*dt;K.y+=K.vy*dt;K.z+=K.vz*dt;if(K.y<.12){K.y=.12;if(ab(K.vy)<1.1){K.vy=0;K.vx*=.4;K.vz*=.4}else{K.vy=-K.vy*.55;K.vx*=.7;K.vz*=.7}}
  K.x=Math.max(9.6,Math.min(13.0,K.x));K.z=Math.max(-3.2,Math.min(3.2,K.z));ball.position.set(K.x,K.y,K.z);if(K.y<=.121&&K.vy===0&&hyp(K.vx,K.vz)<.25){K.ph='wait';K.t=0;K.passed=false}}
 else if(K.ph==='wait'){ball.position.set(K.x,.12,K.z);const near=hyp(me.x-K.x,me.z-K.z)<5&&ab(curY(X))<2.8;if(K.t>(near?9:2.1)){K.ph='ret';K.t=0;K.from=[K.x,K.z];K.auto=true}}
 else if(K.ph==='ret'){const T0=K.auto?1.3:.85,k=Math.min(1,K.t/T0),p=hand();ball.position.set(K.from[0]+(p[0]-K.from[0])*k,.12+(p[1]-.12)*k+Math.sin(k*PI)*(K.auto?.35:.7),K.from[1]+(p[2]-K.from[1])*k);if(k>=1){K.ph='hold';K.t=0;if(!K.auto&&X.say!==c)say(X,c,pick(LINES_KD_OK),2.6)}}}
function paceTick(c,dt){const p=c.pace,g=c.g;let mv=0;if(c.wait>0){c.wait-=dt;const tr=p.ry;c.ry+=ang(c.ry,tr)*Math.min(1,dt*5)}else{const x1=c.dir>0?p.x1:p.x0,dx=x1-c.x,sp=1.25;if(ab(dx)<.08){c.dir=-c.dir;c.wait=1.2+Math.random()*1.4}else{const st=Math.sign(dx)*sp*dt;c.x+=ab(st)>ab(dx)?dx:st;mv=1;const tr=faceRy(Math.sign(dx),0);c.ry+=ang(c.ry,tr)*Math.min(1,dt*6)}}
 c.ph+=mv*dt*5.2;const sw=Math.sin(c.ph)*.55*mv;c.lL.rotation.x=sw;c.lR.rotation.x=-sw;g.position.set(c.x,Math.abs(Math.sin(c.ph))*.02*mv,c.z);g.rotation.y=c.ry;c.px=c.x;c.pz=c.z}
function setTalk(X,c){const L=c.lines;if(c.ci<L.length){say(X,c,L[c.ci],5.2);c.ci++}else{c.ci=0;card(X,c)}}
function listHtml(arr){return arr.map(f=>'<p>&bull; '+f+'</p>').join('')}
function card(X,c){mode='card';release();const bs=[['Keep chatting',()=>{mode='play';setTalk(X,c)}],['Close',()=>{mode='play'}]];
 sheet('<h2>'+c.n+' <small>(cameo, parody)</small></h2><p><i>'+c.role+'. '+c.where+'.</i></p>'+listHtml(c.facts)+'<p><small>The figure and the lines are original and made up for this game. The facts are from public records.</small></p>',bs)}
function tribCard(X,t){mode='card';release();sheet('<h2>In memory: '+t.n+'</h2><p><i>'+t.yrs+'</i></p>'+listHtml(t.facts)+'<p><small>Legends Walk. A quiet tribute plaque, no cameo figure.</small></p>',[['Close',()=>{mode='play'}]])}
function stdUp(X){return X.lastA&&/^E  (Make some noise|Step out of the suite)/.test(X.lastA[0])}
function goTo(X,x,z,face){if(stdUp(X)){toast('Stand up first (walk away from your seat), then pick again.',3.2);return}me.x=x;me.z=z;me.v=0;me.yaw=camYaw=face;toast('Walk close and press E to talk.',2.6)}
function goCast(X,c){const f=c.pace?[0,c.pace.ry>1?1:-1]:c.face||[0,1],L=hyp(f[0],f[1])||1,d=c.sit?1.7:1.5,cx=c.pace?(c.x):c.x,cz=c.z;const x=cx+f[0]/L*d,z=cz+f[1]/L*d;goTo(X,x,z,faceYawMe(cx,cz))}
function legends(X){mode='card';release();const bb=X.bb;const G=[['court','On the court and sidelines'],['seats','Courtside seats'],['terrace','Club terrace'],['walk','Legends Walk, east concourse']];
 const b=(t,f)=>[t,()=>{mode='play';f()}];const L=G.map(([k,t])=>b(t,()=>grp(X,k,t)));L.push(b('Never mind',()=>{}));
 sheet('<h2>Meet the legends</h2><p>UT basketball coaches and Longhorn stars, cameo and parody figures, original and made up. Pick an area.'+(bb?'':' (The court and courtside figures are here in the basketball setup.)')+'</p>',L)}
function grp(X,k,t){mode='card';release();const b=(t2,f)=>[t2,()=>{mode='play';f()}],cs=CAST.filter(c=>c.grp===k||(k==='court'&&c.grp==='court'));
 const L=cs.map(c=>b('Go there: '+c.n,()=>goCast(X,c)));if(k==='walk')L.push(b('Read the tribute plaques',()=>goTo(X,WX-1.9,-2.8,-PI/2)));L.push(b('Back',()=>legends(X)));
 sheet('<h2>'+t+'</h2>'+cs.map(c=>'<p><b>'+c.n+'</b>, '+c.role+'. '+c.where+'.</p>').join('')+(k==='walk'?'<p>Plaques: '+TRIB.map(q=>q.n).join(', ')+'. In memory.</p>':'')+(k==='terrace'||k==='walk'?'':(X.bb?'':'<p><i>Switch to the basketball setup to see them.</i></p>')),L)}
function inner(X,a){const now=performance.now()/1000,dt=Math.min(.1,now-X.last);X.last=now;X.t+=dt;X.lastA=a;
 const bbObj=X.world.getObjectByName('bb');X.bb=!bbObj||bbObj.visible!==false;X.gC.visible=X.bb;
 for(const c of CAST)c.vis=c.k==='k'||X.bb;
 for(const c of CAST)if(c.pace)paceTick(c,dt);
 simKD(X,dt);
 const wy=X.world.position.y;
 /* nameplates */
 for(const c of CAST){const d=hyp(me.x-c.px,me.z-c.pz),show=c.vis&&d<14&&ab(curY(X)-c.fy)<5;c.tag.visible=show;if(show){const h=(c.sit?1.62:2.05)*c.s+.3;c.tag.position.set(c.px,c.fy+h,c.pz)}}
 /* bubble */
 if(X.say){X.sayT-=dt;const c=X.say;if(X.sayT<=0||!c.vis||hyp(me.x-c.px,me.z-c.pz)>16){X.b.s.visible=false;X.say=null}else{X.b.s.position.set(c.px,c.fy+(c.sit?1.62:2.05)*c.s+.95+wy,c.pz);fitB(X.b)}}
 /* friendly chatter when you walk up */
 X.chat-=dt;if(X.chat<=0&&!X.say&&mode==='play'){X.chat=2.2;let best=null,bd=4.4;for(const c of CAST){c.cd-=2.2;if(!hereOk(X,c)||c.cd>0)continue;const d=hyp(me.x-c.px,me.z-c.pz);if(d<bd){bd=d;best=c}}if(best){best.cd=22;say(X,best,pick(best.lines),3.8)}}
 /* prompts: rebound > talk > plaque > alcove > seat/view menu wrap */
 if(stdUp(X))return a;
 {const K=X.kd;if(K.ph==='wait'&&X.bb&&hyp(me.x-K.x,me.z-K.z)<2.4&&ab(curY(X))<2.8)return['E  Pass it back to Kevin Durant',()=>{K.ph='ret';K.t=0;K.from=[K.x,K.z];K.auto=false;X.reb++;chime([523,659]);toast(X.reb>1?'Nice pass. '+X.reb+' rebounds for KD.':'Nice pass. That is one rebound for KD.',2.6)}]}
 {let best=null,bd=2.5;for(const c of CAST){if(!hereOk(X,c))continue;const d=hyp(me.x-c.px,me.z-c.pz);if(d<bd){bd=d;best=c}}if(best){const c=best;return['E  Talk to '+c.n+(c.ci?'  ('+c.ci+'/'+c.lines.length+')':''),()=>{me.yaw=camYaw=faceYawMe(c.px,c.pz);setTalk(X,c)}]}}
 if(ab(curY(X)-HC)<2.8&&me.x>54){for(const t of TRIB){if(hyp(me.x-WX+1.2,me.z-t.z)<1.7&&hyp(me.x-(WX-1.2),0)<9)return['E  Read the plaque: '+t.n,()=>tribCard(X,t)]}
  if(hyp(me.x-(WX-1.8),me.z+2.8)<4.6)return['E  Legends Walk: meet the legends',()=>legends(X)]}
 if(a&&a[0]==='E  Choose a seat or a view'){const f=a[1];return[a[0],()=>{mode='card';release();sheet('<h2>Moody Center</h2><p>Pick a seat or a view, or meet the Longhorn legends and coaches who are around tonight.</p>',[['Seat and view menu',()=>{mode='play';f()}],['Meet the legends',()=>{mode='play';legends(X)}],['Never mind',()=>{mode='play'}]])}]}
 return a}
/* ---- hook ---- */
const hook=()=>{try{if(!ins||ins.k!=='MOODY'||ins.cj||!ins.scene)return;ins.cj=1;const sc=ins.scene,world=sc.children.find(o=>o.isGroup&&o!==me.g&&o.getObjectByName('main'));if(!world)return;
  let X;try{X=addCameos(sc,world)}catch(e){console.warn('cameos build',e);return}
  ins.camX=X;const t0=ins.tick;ins.tick=()=>{const a=t0();try{return inner(X,a)||a}catch(e){console.warn('cameos tick',e);return a}}}catch(e){console.warn('cameos hook',e)}};
if(typeof CUSTOM_IN!=='undefined'&&CUSTOM_IN.MOODY){const e0=CUSTOM_IN.MOODY;CUSTOM_IN.MOODY=function(){const r=e0.apply(this,arguments);hook();return r}}
window.__moodyCameos={CAST,TRIB,get X(){return ins&&ins.camX}};
}
