/* ---------- student-building interiors: PCL, UNB (Texas Union), WCP (Student Activity Center), MAI (lobby, Life Sciences Library reading rooms, Tower deck), FAC, GSB, CBA, RRH.
   Runs after 70-inside.js. Same `ins` fields as 71-capitol.js (scene, segs, n, out, hi, tick). Sourced vs imagined: data-prep/interiors-student.md.
   Furniture is instanced (one box InstancedMesh and one cylinder InstancedMesh per level), walls are one merged mesh. Everything is disposed by dispose() on leave. ---------- */
{
 const PI=Math.PI;
 /* ---------- NPC line pools (gentle, no real tragedies) ---------- */
 LN.lib=`Shh. The books are sleeping, and so is the guy at table four.|This is a quiet floor. Even my footsteps feel underdressed.|I came for one book and found forty I should have read already.|The call number says it is right here. The shelf says otherwise.|Every outlet on this floor has a waiting list.|I have been on the same paragraph since the last bell.|Somebody left a highlighter. I now feel responsible for it.|If you hear a whisper, it is probably a group project.|The stacks go on forever, but the due dates do not.|I printed twelve pages for a two-page paper. Priorities.|Please keep your voice down. The carpet is listening.|I love the elevator here. It knows which floor I should be on.|Four hours of studying and I have a very organized pencil case.|The map room has a map of everywhere. Not one of the entrance.|Study room booked for two hours. Six people, one whiteboard marker.|I found a library card from 1994 in a book. It was a bookmark. A very patient one.|Quiet floor rules: whisper, tiptoe, and no crunchy snacks.|Someone sneezed three floors down and I felt it.|The best part of finals week is the coffee smell.|That book is on hold for me. I think. I hope. Unclear.|I checked out a book on time management. It is overdue.|Reading is easier when the chair is slightly uncomfortable. That is my theory.|There is a seat by the window. Do not tell anyone.|You can hear a pin drop here. Several have.|The vending machine and I have an understanding. It keeps my dollar.|I need five sources and I have four and a half.|My notes say see notes. I do not know where the notes are.|Researchers at work. Please admire quietly.|I read the same sentence six times. It was a good sentence.|The sign says Ask a librarian. Wise words.|Do not wake the thesis. It took years to fall asleep.|Free tip: the third floor is cooler and the fifth is quieter.|I came to study and learned where the good chairs are.|The microfilm reader is older than me and sharper too.|Somebody built a fort out of encyclopedias. I salute them.|Silence is golden. So is a correct citation format.|I borrowed a phone charger. It borrowed my afternoon.|A tidy desk is the sign of a mind that has already given up.|Please return books before they get ideas.|Look, a quiet corner. Look, three other people in it.|The paper is due tonight and I brought a snack. Balance.|You can get lost on floor four and still find your way back to floor four.|The stacks have a smell. Dust, paper, hope.|Spent an hour looking for a book. It was in my bag.|A good librarian can find anything. Mine found my pen.|I think the shelves rearrange themselves when I blink.|Ten out of ten would whisper again.|If found, please return this highlighter to its desk.|Take a break. Stretch. Pet the nearest book.|The quiet floor is so quiet I can hear my own deadline.`.split('|');
 LN.union=`Bowling shoes are fun, but they are also very, very rented.|Strike! Okay, I knocked down one pin. It was a good pin.|The Union is the living room of campus. Please wipe your feet.|I came for coffee and stayed for a three-hour nap in a lounge.|Is this the line for Chick-fil-A, or the line for the line?|The Underground is the only place on campus where being down a level is a good sign.|I could eat noodles for every meal until my card says otherwise.|There is open mic night at the Cactus Cafe. I am only allowed to clap.|Someone left a ukulele in the lounge. Nobody is brave enough.|The ballroom has a chandelier for every kind of formal.|Two pool tables free. Zero people who know the rules.|My bowling average is a rumor. My gutter average is a legend.|I met three friends in line and lost two of them to the shake counter.|I love that the Union has a floor for everything, and a floor for nothing in particular.|Student org meeting at six. Pizza at six oh five. Attendance at six oh six.|I am not lost. I am exploring the fourth level at length.|The trivia night team is called Quizzy Rascals. They are doing great.|Every couch here has held at least one very tired person.|Hook em Hut has a hat for every mood.|The best seat is the one nobody is sitting in yet.|Esports lounge: where a thumb workout is a workout.|I came to pick up one flyer and left with eleven.|Tower Burgers and Fries, because the Tower is tall and I am hungry.|If the elevator is slow, take the stairs. If the stairs are slow, it is still the stairs.|The Union has a theatre. I watched half a movie and an entire nap.|Someone asked where the exit is. I said, just follow the smell of coffee. Wrong, but lovely.|Do not feed the pigeons. They have an app for that.|I put my name on three clubs and now I have a schedule.|Foosball is a contact sport and I accept the risks.|I was told there are five levels. I have found four and a snack.|The study nook by the window has a view of my procrastination.|Between classes, the Union is rush hour with sandwiches.|The poker night people take cards seriously and chips very seriously.|It is not a food court. It is a choose your own adventure.|My ID card has seen more doors than I have.|This is a great place to wait for a friend who is already late.|Quiet hours are only for the people in the quiet room.|The ballroom floor is so polished I checked my hair twice.|Some say the Union has a ghost. I think it is just a very patient student.|Bring a friend to bowl. If you cannot, bring a lower score.|Free pizza on the second level, free advice on the third. Choose wisely.`.split('|');
 LN.sac=`The Student Activity Center has everything. Mostly stairs.|I am here for the sushi and I am staying for the outlets.|Is the elevator broken or is it just thinking?|Group project meeting in an hour. Group project snacks in two minutes.|Sabor Tacos y Mas has a line, and the line has opinions.|I picked the fifth floor because I wanted to walk past every other floor.|The couches here are very supportive of my plans to do nothing.|I tried to find a quiet corner. The corner found a conversation.|Hook em Hut has the horns. I have the budget for a sticker.|My study group is just five people eating at the same table.|A four hundred seat lecture is just a nap with a view.|If you hear a loud laugh, it is probably on the second floor.|The third floor has the good chairs. I will deny telling you.|I came for a coffee and left with a flyer and a sticker.|One Two Three Sushi, because counting is the only math I enjoy.|The Student Activity Center is the only building where I get more steps from walking to lunch.|Someone just said go Horns in the elevator. The elevator agreed.|I am not lost. I am in the middle of a very scenic detour.|There are five floors. I have a full day. We will meet in the middle.|Longhorn Coffee Co. is where my GPA goes to caffeinate.|The lounge has a clock. I am not looking at it.|My laptop is at four percent and I am at peace.|My friend has a plan. The plan is lunch.|Please do not lean on the glass. It has had a long semester.|The big stairs are great for sitting and bad for moving.|Fun fact: nothing gets done on the first floor before noon.|I was told there would be snacks. I am still hopeful.|Welcome to the Student Activity Center. Please enjoy your extremely central location.|I counted the chairs. Then I sat in one.|It is not procrastination if you are in the building.`.split('|');

 /* ---------- small shared helpers ---------- */
 const BK=['#8a1f24','#1b3a73','#2f7a3c','#c9a24a','#5a3a24','#6a4c93','#2d6a6a','#a8642a','#3a3a44','#c8c0aa'];
 const SHIRT=['#bf5700','#2d6a4f','#2d4a73','#8a3d2e','#6a4c93','#c9a24a','#f4f1ea','#3a3a44'];
 const vs=()=>({sh:pick(SHIRT),pt:pick(['#2d3f5e','#4b4b4f','#6b5a3e','#2f3340']),hat:pick([null,null,'cap','visor'])});
 const STAFF=(sh='#1b2a4a')=>({sh,pt:'#2f3340',hair:'#3a2a1e'});
 const tally=()=>(ins.tal=ins.tal||{b:0,p:0,c:0,f:0});
 const printPage=()=>{const t=tally();t.p++;toast(`Printing page ${t.p}. It is your own handwriting, scanned. Student printing is billed to your account, so enjoy a free pretend one.`,5)};
 const coffee=(v,d)=>{const t=tally();t.c++;toast(`${v}: ${pick(d)}. Warm hands, cold drink, ${t.c>2?'a very busy afternoon.':'a good afternoon.'}`,4.5);if(typeof st.cool==='number')st.cool=Math.min(100,st.cool+12);chime([440,587])};
 const bowl=()=>{const t=tally();t.f++;const a=Math.floor(Math.random()*11);if(a===10){toast('STRIKE. All ten pins. The Underground cheers. Several people look up from their pool game.',5);chime([523,659,784,1047]);return}const b=Math.floor(Math.random()*(11-a)),s=a+b;toast(`Frame ${t.f}: ${a} then ${b}. ${s===10?'A spare! ':''}${s<4?'The gutters send their regards.':'Not bad for rental shoes.'}`,5);chime([392,494])};
 let facti=0;const askFact=(S)=>{const q=S.facts[facti++%S.facts.length];toast(q,7);return q};

 /* instanced furniture: list rows are [x,y,z,sx,sy,sz,rot,colour]; rot uses the same convention as box() in 30-world.js */
 const instMesh=(list,geo,mat)=>{if(!list.length)return null;const m=new T.InstancedMesh(geo,mat,list.length),mt=new T.Matrix4(),q=new T.Quaternion(),e=new T.Euler(),p=new T.Vector3(),s=new T.Vector3();
  list.forEach((a,i)=>{e.set(0,-a[6],0);q.setFromEuler(e);p.set(a[0],a[1],a[2]);s.set(a[3],a[4],a[5]);mt.compose(p,q,s);m.setMatrixAt(i,mt);m.setColorAt(i,C(a[7]))});
  m.instanceMatrix.needsUpdate=true;if(m.instanceColor)m.instanceColor.needsUpdate=true;m.frustumCulled=false;return m};
 const texBeam=k=>rep(canvas(256,64,(g,w,h)=>{g.fillStyle=k?'#d9b46a':'#c9a35b';g.fillRect(0,0,w,h);const co=['#7b2a2a','#1f4e79','#2f6b3c','#caa24a','#5b3a29','#e8dcc0'];for(let i=0;i<8;i++){g.fillStyle=co[(i+k)%6];if(k)g.fillRect(i*32+4,10,24,44);else{g.beginPath();g.moveTo(i*32+16,8);g.lineTo(i*32+28,32);g.lineTo(i*32+16,56);g.lineTo(i*32+4,32);g.fill()}g.fillStyle='rgba(255,240,200,.55)';g.fillRect(i*32+12,28,8,8)}g.strokeStyle='#4a3524';g.lineWidth=3;g.strokeRect(0,0,w,h)}));
 const texArms=()=>canvas(384,256,(g)=>{const nm=['SPAIN','FRANCE','MEXICO','TEXAS','CONFEDERACY','UNITED STATES'],bg=['#8a1f24','#1b3a73','#2f7a3c','#1b3a73','#6d6d66','#b3262c'];nm.forEach((n,k)=>{const x=(k%3)*128,y=(k>2?1:0)*128,X=x+64;g.fillStyle='#e8dcc0';g.fillRect(x,y,128,128);g.fillStyle=bg[k];g.beginPath();g.moveTo(x+18,y+14);g.lineTo(x+110,y+14);g.lineTo(x+110,y+72);g.quadraticCurveTo(x+110,y+100,X,y+108);g.quadraticCurveTo(x+18,y+100,x+18,y+72);g.closePath();g.fill();g.fillStyle='#f2d27a';g.beginPath();g.arc(X,y+52,16,0,PI*2);g.fill();g.fillStyle='#2b2623';g.font='700 15px Arial';g.textAlign='center';g.fillText(n,X,y+124)})});
 const bubSpr=()=>{const c=document.createElement('canvas');c.width=512;c.height=144;const s=new T.Sprite(new T.SpriteMaterial({map:Object.assign(new T.CanvasTexture(c),{colorSpace:T.SRGBColorSpace}),fog:false,depthTest:false}));s.scale.set(3.6,1.01,1);s.renderOrder=9;s.userData.c=c;s.visible=false;return s};
 const sayTo=(s,txt)=>{const c=s.userData.c,g=c.getContext('2d');g.clearRect(0,0,512,144);g.fillStyle='rgba(255,255,255,.96)';g.strokeStyle='#15233f';g.lineWidth=4;g.beginPath();g.roundRect(4,4,504,122,18);g.fill();g.stroke();g.fillStyle='#15233f';g.font='600 25px "Public Sans",Arial';g.textAlign='left';g.textBaseline='top';const w=txt.split(' ');let ln='',y=14;const L=[];for(const q of w){if(g.measureText(ln+' '+q).width>470){L.push(ln);ln=q}else ln=(ln?ln+' ':'')+q}L.push(ln);for(const l of L.slice(0,3)){g.fillText(l,16,y);y+=36}s.material.map.needsUpdate=true;s.visible=true};

 /* ================= level builder ================= */
 const build=(S,li)=>{
  const lv=S.lv[li],H=lv.H||4.3,hx=lv.hx||S.hx,hz=lv.hz||S.hz,sc=new T.Scene();sc.background=C(lv.sky||'#d9d6cd');sc.add(new T.HemisphereLight('#fffaf0','#d2c7b4',3.2));const dl=new T.DirectionalLight('#fff',.6);dl.position.set(3,9,4);sc.add(dl);
  const G=new Geo(),segs=[],cells=[],trig=[],npcs=[],bx=[],cy=[],tall=[],PG=[new Geo(),new Geo(),new Geo()],PM={},c={H,hx,hz,G,sc};
  const L={s:sc,segs,trig,cells,npcs,tall,t:0,sp:2,cur:null,door:[0,hz-2.4,0],core:[0,0,0],bub:null,tris:0};
  c.b=(x,y,z,w,h,d,cl,r=0)=>box(G,x,y,z,w,h,d,C(cl),r);
  c.i=(x,y,z,w,h,d,cl,r=0)=>{bx.push([x,y,z,w,h,d,r,cl])};
  c.o=(x,y,z,rx,h,rz,cl)=>{cy.push([x,y,z,rx,h,rz,0,cl])};
  c.fq=(x0,z0,x1,z1,y,cl,up=true)=>G.quad([x0,y,z0],[x0,y,z1],[x1,y,z1],[x1,y,z0],up?UP:[0,-1,0],C(cl));
  c.rh=(x0,z0,x1,z1,h,y,cl,up)=>{if(!h)return c.fq(x0,z0,x1,z1,y,cl,up);c.fq(x0,z0,x1,h[1],y,cl,up);c.fq(x0,h[3],x1,z1,y,cl,up);c.fq(x0,h[1],h[0],h[3],y,cl,up);c.fq(h[2],h[1],x1,h[3],y,cl,up)};
  c.wall=(x0,z0,x1,z1,gaps=[],h=H,cl=lv.wc||'#ebe5d6',solid=true)=>{const Ln=Math.hypot(x1-x0,z1-z0);if(Ln<.05)return;const r=Math.atan2(z1-z0,x1-x0),dx=(x1-x0)/Ln,dz=(z1-z0)/Ln,pc=(a,b,y,hh,sg)=>{if(b-a<.04)return;const m=(a+b)/2;box(G,x0+dx*m,y,z0+dz*m,b-a,hh,.2,C(cl),r);if(sg){if(solid)segs.push([x0+dx*a,z0+dz*a,x0+dx*b,z0+dz*b]);box(G,x0+dx*m,0,z0+dz*m,b-a,.14,.24,C(lv.bc||'#6b4a30'),r)}};let p=0;for(const[a,b]of gaps.slice().sort((q,w)=>q[0]-w[0])){pc(p,a,0,h,1);pc(a,b,2.5,h-2.5,0);for(const e of[a,b])box(G,x0+dx*e,0,z0+dz*e,.12,2.5,.26,C('#6b4a30'),r);p=b}pc(p,Ln,0,h,1)};
  c.plate=(t,x,y,z,nx,nz,w=1.6,bg='#15233f',fg='#fff')=>{const k=t+bg+fg;const mat=PM[k]||(PM[k]=new T.MeshBasicMaterial({map:signTex(t,bg,fg)}));const m=new T.Mesh(new T.PlaneGeometry(w,w*96/512),mat);m.position.set(x+nx*.06,y,z+nz*.06);m.rotation.y=Math.atan2(nx,nz);sc.add(m)};
  c.cell=(x0,z0,x1,z1,name,msg,room)=>cells.push({x0:Math.min(x0,x1),x1:Math.max(x0,x1),z0:Math.min(z0,z1),z1:Math.max(z0,z1),name,msg,room});
  c.act=(x,z,r,label,fn)=>trig.push({x,z,r,label,fn});
  c.zone=(x0,z0,x1,z1,label,fn)=>trig.push({x0:Math.min(x0,x1),x1:Math.max(x0,x1),z0:Math.min(z0,z1),z1:Math.max(z0,z1),label,fn});
  c.npc=(o,pool,path,ex={})=>npcs.push(Object.assign({o,pool,path,x:0,z:0,yaw:0,say:0},ex));
  c.crowd=(n,x0,z0,x1,z1,pool)=>{for(let k=0;k<n;k++)c.npc(vs(),pool,{pace:1,x0:x0+(x1-x0)*Math.random(),z0:z0+(z1-z0)*Math.random(),x1:x0+(x1-x0)*Math.random(),z1:z0+(z1-z0)*Math.random(),w:.12+Math.random()*.1})};
  c.staff=(x,z,pool,o)=>c.npc(o||STAFF(),pool,{fixed:[x,z]},{ask:1});
  c.tall=(x0,z0,x1,z1,h)=>tall.push({x0:Math.min(x0,x1),x1:Math.max(x0,x1),z0:Math.min(z0,z1),z1:Math.max(z0,z1),h});
  c.lights=(x0,z0,x1,z1,sx=5,sz=4,y=H)=>{for(let x=x0+sx/2;x<x1;x+=sx)for(let z=z0+sz/2;z<z1;z+=sz)c.i(x,y-.05,z,1.5,.05,.5,'#fffbe8')};
  c.chair=(x,z,f=0,cl='#3d4a57')=>{c.i(x,0,z,.1,.42,.1,'#555');c.i(x,.42,z,.45,.05,.45,cl,f);c.i(x-Math.cos(f)*.22,.47,z-Math.sin(f)*.22,.04,.46,.42,cl,f)};
  c.tbl=(x,z,w,d,r=0,cl='#9a7248',h=.72)=>{c.i(x,h,z,w,.05,d,cl,r);for(const s of[-1,1])c.i(x+Math.cos(r)*s*(w/2-.1),0,z+Math.sin(r)*s*(w/2-.1),.06,h,Math.max(.1,d-.15),'#444',r)};
  c.seat=(x,z,w,d,r,n,cl)=>{for(let k=0;k<n;k++)for(const q of[-1,1]){const u=((k+.5)/n-.5)*w,v=q*(d/2+.28);c.chair(x+Math.cos(r)*u-Math.sin(r)*v,z+Math.sin(r)*u+Math.cos(r)*v,r+(q>0?-PI/2:PI/2),cl)}};
  c.pc=(x,z,f=0)=>{c.i(x,.72,z,.1,.28,.1,'#333');c.i(x,1.0,z,.04,.34,.55,'#25303c',f);c.i(x+Math.cos(f)*.025,1.02,z+Math.sin(f)*.025,.01,.28,.48,'#7fb7e6',f);c.i(x+Math.cos(f)*.35,.74,z+Math.sin(f)*.35,.18,.02,.42,'#ddd',f)};
  c.lamp=(x,y,z)=>{c.o(x,y,z,.09,.03,.09,'#b08a3a');c.o(x,y,z,.02,.28,.02,'#b08a3a');c.o(x,y+.26,z,.14,.12,.14,'#1f6b3d')};
  c.sofa=(x,z,w,r=0,cl='#8a3d2e')=>{c.i(x,0,z,w,.42,.85,cl,r);c.i(x-Math.sin(r)*.36,.42,z+Math.cos(r)*.36,w,.42,.16,cl,r)};
  c.plant=(x,z,s=1)=>{c.o(x,0,z,.28*s,.4*s,.28*s,'#7c6149');c.o(x,.4*s,z,.05,1.1*s,.05,'#5a3d2a');c.i(x,1.3*s,z,.7*s,.7*s,.7*s,'#3f7a3f',x)};
  c.stack=(x,z,len,dir,hh=2.2)=>{const n=Math.max(1,Math.round(len/2.4)),sl=len/n,r=dir==='z'?PI/2:0;for(let k=0;k<n;k++){const o=-len/2+(k+.5)*sl,px=dir==='z'?x:x+o,pz=dir==='z'?z+o:z;c.i(px,0,pz,sl-.04,hh,.55,'#58606a',r);for(const s of[-1,1])for(let y=0;y<3;y++)c.i(px+(dir==='z'?s*.3:0),.25+y*.65,pz+(dir==='z'?0:s*.3),sl-.2,.4,.08,BK[(k*3+y*5+(s>0?1:0)+(Math.abs(x*7+z)|0))%BK.length],r)}};
  c.rail=(x0,z0,x1,z1)=>{const Ln=Math.hypot(x1-x0,z1-z0),r=Math.atan2(z1-z0,x1-x0);box(G,(x0+x1)/2,.95,(z0+z1)/2,Ln,.06,.08,C('#8a6140'),r);box(G,(x0+x1)/2,.3,(z0+z1)/2,Ln,.05,.05,C('#555'),r);for(let t=0;t<=Ln;t+=1.6)box(G,x0+(x1-x0)*t/Ln,0,z0+(z1-z0)*t/Ln,.06,.95,.06,C('#555'));segs.push([x0,z0,x1,z1])};
  c.shell=(o={})=>{const fc=lv.fc||'#b9b3a6',cc=lv.cc||'#f4f1ea';c.rh(-hx,-hz,hx,hz,o.hole,0,fc,true);c.rh(-hx,-hz,hx,hz,o.ceilHole,H,cc,false);c.wall(-hx,-hz,hx,-hz);c.wall(-hx,-hz,-hx,hz);c.wall(hx,-hz,hx,hz);c.wall(-hx,hz,hx,hz,o.door?[[hx-1.5,hx+1.5]]:[]);
   if(o.door){c.b(0,0,hz+.9,3.4,2.7,.1,'#fff3c8');segs.push([-1.7,hz+.9,1.7,hz+.9],[-1.7,hz,-1.7,hz+.9],[1.7,hz,1.7,hz+.9]);c.plate('EXIT',0,2.9,hz-.15,0,-1,1.1,'#8a1f24','#fff');c.act(0,hz-1.3,2.3,'E  Go outside',()=>leave());c.plate(S.name,0,3.6,hz-.15,0,-1,4.2,'#bf5700','#fff')}};
  /* room: walls on four sides, door gap on side 'n','s','e','w', furnished by kind */
  c.room=(x0,z0,x1,z1,door,o={})=>{const w=x1-x0,d=z1-z0,xc=(x0+x1)/2,zc=(z0+z1)/2,gw=(o.gw||1.8)/2,gp=(len)=>[[len/2-gw,len/2+gw]],cl=o.cl;
   c.wall(x0,z0,x1,z0,door==='n'?gp(w):[],H,cl);c.wall(x0,z1,x1,z1,door==='s'?gp(w):[],H,cl);c.wall(x0,z0,x0,z1,door==='w'?gp(d):[],H,cl);c.wall(x1,z0,x1,z1,door==='e'?gp(d):[],H,cl);
   const[px,pz,nx,nz]={n:[xc+1.55,z0-.1,0,-1],s:[xc+1.55,z1+.1,0,1],w:[x0-.1,zc+1.55,-1,0],e:[x1+.1,zc+1.55,1,0]}[door];const label=o.rm?S.code+' '+o.rm:o.title||'';if(label)c.plate(label,px,1.95,pz,nx,nz,Math.min(o.pw||1.7,Math.max(1.4,label.length*.16)),o.bg||'#15233f');
   const k=o.kind===undefined?'class':o.kind,iw=w-1,id=d-1;
   if(k==='class'){const cols=Math.max(2,Math.floor(iw/1.5)),rows=Math.max(2,Math.floor(id/1.5)-1);for(let a=0;a<cols;a++)for(let b=0;b<rows;b++){const X=x0+.8+(a+.5)*(iw-.6)/cols,Z=z0+1.4+(b+.5)*(id-1.3)/rows;c.i(X,.72,Z,.8,.04,.5,'#c9b48f');c.i(X,0,Z,.06,.72,.4,'#555');c.chair(X+.1,Z+.58,-PI/2)}c.i(xc,0,z0+.5,1.4,.95,.6,'#7c6149');c.i(xc,1.2,z0+.12,Math.min(5,w-2),1.1,.05,'#f9fbfa')}
   else if(k==='seminar'){c.o(xc,.72,zc,Math.min(w,d)*.32+.4,.06,Math.min(w,d)*.2+.2,'#5a3a24');c.o(xc,0,zc,.15,.72,.15,'#444');for(let a=0;a<8;a++){const t=a/8*PI*2;c.chair(xc+Math.cos(t)*(Math.min(w,d)*.32+1),zc+Math.sin(t)*(Math.min(w,d)*.22+.9),t+PI)}c.i(xc,1.0,z1-.1,Math.min(2.6,w-1),1.1,.04,'#f9fbfa')}
   else if(k==='study'){c.tbl(xc,zc,Math.min(2.6,w-1.6),1.1,0);c.seat(xc,zc,Math.min(2.6,w-1.6),1.1,0,2);c.i(xc,1.0,z0+.12,Math.min(2,w-1),1.0,.04,'#f9fbfa')}
   else if(k==='lab'){for(let a=0;a<Math.floor((iw-.5)/1.3);a++)for(const s of[0,1]){const X=x0+.9+a*1.3,Z=s?z1-1.2:z0+1.2;c.i(X,.72,Z,1.1,.04,.7,'#c9b48f');c.pc(X,Z+(s?.15:-.15),s?-PI/2:PI/2);c.chair(X,Z+(s?-.6:.6),s?PI/2:-PI/2)}}
   else if(k==='lounge'){c.sofa(x0+1.3,zc,Math.min(2.6,d-1.4),PI/2);c.sofa(x1-1.3,zc,Math.min(2.6,d-1.4),-PI/2,'#2d4a73');c.tbl(xc,zc,1.1,.7);c.plant(x1-.7,z0+.7)}
   else if(k==='office'){c.tbl(xc,zc,1.5,.8,0,'#7c6149');c.pc(xc,zc,PI/2);c.chair(xc,zc-.7,PI/2);c.i(x0+.4,0,zc,.4,2,Math.min(3,d-1),'#6a4630');c.i(x0+.4,.3,zc,.1,.35,Math.min(2.8,d-1.2),BK[(zc*3|0)&7]||'#8a1f24')}
   if(o.rm||o.title)c.cell(x0,z0,x1,z1,label||o.title,o.msg||'',o.rm);L.rooms=(L.rooms||0)+1};
  /* a row of rooms along X (north/south) or Z (west/east); items = [{rm|title,kind}] */
  c.rowX=(x0,x1,z0,z1,door,items)=>{const n=items.length;for(let k=0;k<n;k++)c.room(x0+(x1-x0)*k/n,z0,x0+(x1-x0)*(k+1)/n,z1,door,items[k])};
  c.rowZ=(x0,x1,z0,z1,door,items)=>{const n=items.length;for(let k=0;k<n;k++)c.room(x0,z0+(z1-z0)*k/n,x1,z0+(z1-z0)*(k+1)/n,door,items[k])};
  /* stairs-and-elevator pocket against a wall; door side 'w' or 'e' */
  c.core=(x0,z0,x1,z1,door)=>{const zc=(z0+z1)/2,e=door==='w';c.wall(x0,z0,x1,z0);c.wall(x0,z1,x1,z1);c.wall(e?x1:x0,z0,e?x1:x0,z1);c.wall(e?x0:x1,z0,e?x0:x1,z1,[[(z1-z0)/2-1.3,(z1-z0)/2+1.3]]);
   const dx=e?x0:x1,sg=e?1:-1;c.b(e?x1-.2:x0+.2,0,z0+1.4,.12,2.5,2.4,'#8c8f92');c.b(e?x1-.2:x0+.2,0,z0+1.4,.14,2.5,.08,'#3b3b3b');for(let k=0;k<8;k++)c.i(dx+sg*(e?(x1-x0)*.5:-(x1-x0)*.5)*0+(e?1:-1)*(1.2+k*.3),0,z1-1.4,.28,.15+k*.17,2,'#a89a88');
   c.plate('STAIRS AND ELEVATORS',(e?x0:x1)+(e?-.1:.1),2.9,zc+2.2,e?-1:1,0,2.6);c.act(e?x0-1.3:x1+1.3,zc,2.6,'E  Stairs and elevators',()=>menu());const bx2=e?x0-1.8:x1+1.8;L.core=[bx2,zc,e?-PI/2:PI/2]};
  c.L=L;c.pgq=(k,a,b,cc,d,n,u0,u1,v0,v1)=>PG[k].quad(a,b,cc,d,n,WH,u0,u1,v0,v1);
  lv.f(c,li);
  /* ---- finish: merged static mesh, instanced furniture, painted beams, people ---- */
  sc.add(new T.Mesh(G.build(),new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide})));
  [0,1,2].forEach(k=>{if(PG[k].p.length)sc.add(new T.Mesh(PG[k].build(),new T.MeshLambertMaterial({map:k===2?texArms():texBeam(k),side:T.DoubleSide})))});
  const ib=instMesh(bx,new T.BoxGeometry(1,1,1).translate(0,.5,0),new T.MeshLambertMaterial()),ic=instMesh(cy,new T.CylinderGeometry(1,1,1,10).translate(0,.5,0),new T.MeshLambertMaterial());if(ib)sc.add(ib);if(ic)sc.add(ic);
  let tr=G.p.length/9+bx.length*12+cy.length*40;
  for(const n of npcs){const g=mergeS(folk(n.o));tr+=g.attributes.position.count/3;n.m=new T.Mesh(g,vmL);sc.add(n.m)}
  L.bub=bubSpr();sc.add(L.bub);L.tris=Math.round(tr);L.pg=PG;
  L.hiAt=(x,z)=>{for(const t of tall)if(x>t.x0&&x<t.x1&&z>t.z0&&z<t.z1)return t.h-.3;return H-.25};
  return L};

 /* ---------- levels, entering, leaving ---------- */
 const lvOf=(S,room)=>{const id=S.rf?S.rf(room):String(FL(room));return S.lv.some(l=>l.id===id)?id:S.entry};
 const go=(id,sp)=>{const S=ins.S,li=S.lv.findIndex(l=>l.id===id);if(li<0)return;if(ins.scene)dispose();const L=build(S,li),l=S.lv[li];ins.scene=L.s;ins.segs=L.segs;ins.cells=[];ins.n=l.n??li+1;ins.lv=L;ins.id=id;L.s.add(me.g);const p=Array.isArray(sp)?sp:sp==='door'?L.door:L.core;me.x=p[0];me.z=p[1];me.y=0;me.vy=0;me.v=0;me.yaw=camYaw=p[2];ins.room=null;ins.hi=L.hiAt(me.x,me.z);toast(l.name+'.',2.4)};
 const menu=()=>{mode='card';release();const S=ins.S,B=S.lv.filter(l=>!l.hidden&&l.id!==ins.id).map(l=>{const n=(ROOMS[S.code]||[]).filter(r=>lvOf(S,r)===l.id).length;return[l.name+(n?`, ${n} classroom${n>1?'s':''}`:'')+(ins.want&&lvOf(S,ins.want)===l.id?'  (your room)':''),()=>{mode='play';go(l.id,'core')}]});B.push(['Stay here',()=>mode='play']);sheet(`<h2>Stairs and elevator</h2><p>${esc(S.name)}. ${ins.want?'Your room is '+esc(ins.want)+'. ':''}Hallway layouts are simplified, not surveyed.</p>`,B)};
 const tick=()=>{const L=ins.lv,S=ins.S,now=performance.now()/1000,dt=Math.min(.1,L.t?now-L.t:.016);L.t=now;ins.hi=L.hiAt(me.x,me.z);let near=null,nd=4.6;
  for(const n of L.npcs){const p=n.path;if(p.fixed){n.x=p.fixed[0];n.z=p.fixed[1];const dx=me.x-n.x,dz=me.z-n.z;if(Math.hypot(dx,dz)<9)n.yaw=Math.atan2(dx,-dz)}
   else{const q=(1-Math.cos(now*p.w+(p.ph||0)))/2;n.x=lerp(p.x0,p.x1,q);n.z=lerp(p.z0,p.z1,q);n.yaw=Math.atan2(p.x1-p.x0,-(p.z1-p.z0))+(Math.sin(now*p.w+(p.ph||0))<0?PI:0)}
   n.m.position.set(n.x,Math.abs(Math.sin(now*3+n.x))*.03*(p.fixed?0:1),n.z);n.m.rotation.y=-n.yaw;const d=Math.hypot(me.x-n.x,me.z-n.z);if(d<nd){nd=d;near=n}n.say-=dt;if(n===L.spk&&n.say<=0)L.bub.visible=false}
  L.sp-=dt;if(near&&L.sp<=0&&nd<4.4&&near.pool){L.spk=near;L.bub.position.set(near.x,2.55,near.z);sayTo(L.bub,deal(near.pool));near.say=6;L.sp=9}
  for(const t of L.trig){const hit=t.r!==undefined?Math.hypot(t.x-me.x,t.z-me.z)<t.r:(me.x>t.x0&&me.x<t.x1&&me.z>t.z0&&me.z<t.z1);if(hit)return[t.label,t.fn]}
  if(near&&near.ask&&nd<2.8)return['E  Ask the staff',()=>{const q=askFact(S);sayTo(L.bub,q);L.spk=near;L.bub.position.set(near.x,2.55,near.z);near.say=7}];
  const c=L.cells.find(c=>me.x>c.x0&&me.x<c.x1&&me.z>c.z0&&me.z<c.z1);if(c&&L.cur!==c){L.cur=c;const hit=c.room&&ins.want===c.room;toast(hit?`This is it. ${S.code} ${c.room}.`:c.name+(c.msg?'. '+c.msg:''),hit?4:5);if(hit){chime([523,659,784]);ins.want=null}}else if(!c)L.cur=null;return null};
 const enterS=(S,room)=>{const t=targets[S.code];if(!t)return false;const keep=ins?ins.out:{x:me.x,z:me.z,yaw:me.yaw,y:me.y};if(ins)dispose();hideBubbles();st.fly=false;speedUi();
  const want=room&&(ROOMS[S.code]||[]).includes(room)?room:null;ins={k:S.code,b:t.b,f:floorsOf(S.code),list:[1],out:keep,want,n:1,segs:[],cells:[],hi:3.8,tick,scene:null,S};st.ride=0;me.sc.visible=false;$('mini').hidden=true;
  go(S.entry,'door');if(want){const id=lvOf(S,want);toast(`Room ${want} is on ${S.lv.find(l=>l.id===id).name}. ${id===S.entry?'Follow the hall.':'Take the stairs or elevator.'}`,6)}else toast(S.name+'. '+S.hello,5)};

 /* ================= shared pieces ================= */
 const FILL=['STUDY LOUNGE','FACULTY OFFICES','COPY AND SUPPLIES','COMPUTER LAB','TEAM ROOM','ADVISING','QUIET ROOM','STUDENT SERVICES'],KINDF={'STUDY LOUNGE':'lounge','FACULTY OFFICES':'office','COPY AND SUPPLIES':'office','COMPUTER LAB':'lab','TEAM ROOM':'study','ADVISING':'office','QUIET ROOM':'study','STUDENT SERVICES':'office'};
 const fillItems=(S,id,n,seed=0)=>{const R=(ROOMS[S.code]||[]).filter(r=>lvOf(S,r)===id).sort((a,b)=>a.localeCompare(b,undefined,{numeric:true})),it=R.map(rm=>({rm,kind:S.sem?'seminar':'class',msg:'A classroom. The number is real; the room is a stand-in.'}));for(let k=it.length;k<n;k++){const t=FILL[(k+seed)%FILL.length];it.push({title:t,kind:KINDF[t]})}return it.slice(0,n)};
 /* atrium template: ring corridor round an open court (void), rooms on the outer band, core pocket on the east wall */
 const atrium=(code,name,o)=>{const S={code,name,hx:o.hx,hz:o.hz,vx:o.vx,vz:o.vz,pool:o.pool,sem:o.sem,facts:o.facts,hello:o.hello,entry:'1',lv:[]},N=o.N,H=o.H||4.6;
  for(let n=1;n<=N;n++)S.lv.push({id:String(n),name:o.names?.[n]||(n===1?'First floor':'Floor '+n),H,n,f:(c,li)=>{
   const{hx,hz}=S,vx=S.vx,vz=S.vz,rx=(vx||8)+4.6,rz=(vz||5)+4.6,sky=H*(N-n+1),h1=vx&&n>1?[-vx,-vz,vx,vz]:null,ch=vx?[-vx,-vz,vx,vz]:null;
   c.shell({hole:h1,ceilHole:ch,door:n===1});c.lights(-hx,-hz,hx,hz,6,5);
   if(vx){const sq=(x0,z0,x1,z1)=>c.G.quad([x0,H,z0],[x0,sky,z0],[x1,sky,z1],[x1,H,z1],[0,0,1],C('#f6f1e4'));sq(-vx,-vz,vx,-vz);sq(-vx,vz,vx,vz);sq(-vx,-vz,-vx,vz);sq(vx,-vz,vx,vz);c.fq(-vx,-vz,vx,vz,sky-.02,'#cfe8f5',false);c.tall(-vx,-vz,vx,vz,sky);
    if(n>1){c.rail(-vx,-vz,vx,-vz);c.rail(vx,-vz,vx,vz);c.rail(vx,vz,-vx,vz);c.rail(-vx,vz,-vx,-vz);c.fq(-vx,-vz,vx,vz,-H*(n-1),'#cdbfa4');for(let k=0;k<8;k++){const X=-vx+3+k*(2*vx-6)/7,Z=k%2?-vz*.4:vz*.4;c.o(X,-H*(n-1),Z,.55,.72,.55,'#9a7248')}}}
   const nb=Math.max(2,Math.round(2*hx/8.2)),it=fillItems(S,String(n),nb*2+2,n),take=k=>it.splice(0,k);
   if(!(n===1&&o.openNorth))c.rowX(-hx,hx,-hz,-rz,'s',take(nb));
   if(n===1){const m=Math.floor(nb/2)-1;c.rowX(-hx,-2.4,rz,hz,'n',take(m));c.rowX(2.4,hx,rz,hz,'n',take(m))}else c.rowX(-hx,hx,rz,hz,'n',take(nb));
   c.rowZ(-hx,-rx,-rz,rz,'e',take(2));c.core(rx,-rz,hx,0,'w');c.room(rx,0,hx,rz,'w',{title:'RESTROOMS',kind:'study',pw:1.7});
   c.crowd(n===1?4:2,-rx+1,-rz+1,rx-1,rz-1,S.pool);if(n>1)for(let k=0;k<2;k++){c.sofa(-rx+1.5+k*3,-rz+.8,2.4,0,'#2d4a73')}
   if(n===1&&!o.openNorth)0;if(n===1)c.staff(0,rz-1,S.pool)}});
  return S};

 /* PCL Level 2 public circulation traced from UT Libraries' published plan.
    Coordinates use the plan's image axes. Furniture and vertical dimensions
    are representative because the public map does not specify them. */
 {
  const S={code:'PCL',name:'Perry-Castañeda Library',hx:37,hz:30,entry:'2',pool:'lib',
    hello:'You entered on Level 2. Use the main elevator to explore all six public floor layouts.',
    facts:['The plaza entrance is on level 2.','The Map Room and Admissions Welcome Center are on level 1.',
      'The book stacks are on levels 3 through 6.'],lv:[]};
  const scale=.064,point=([x,z])=>[(x-600)*scale,(z-505)*scale];
  const boundary=[[100,130],[179,219],[194,204],[285,106],[678,106],[951,402],
    [853,497],[1133,807],[610,807],[560,857],[481,857],[481,934],[426,982],
    [100,656]];
  const partitions=[
    [[100,649],[160,700],[208,654],[230,680],[257,651],[257,582],[433,582],[433,724],[480,724],[480,800],[457,825],[481,857]],
    [[100,220],[183,269],[251,269],[251,329]],
    [[251,352],[251,489]],[[251,511],[251,582]],
    [[279,341],[279,269],[423,269],[423,304],[506,304],[506,369]],
    [[506,395],[506,444],[279,444],[279,370]],[[279,354],[423,354]],
    [[279,462],[481,462],[481,490]],[[481,540],[481,572],[279,572],[279,462]],
    [[506,345],[540,345]],[[562,345],[701,345],[701,422]],
    [[701,283],[701,168],[742,168]],[[701,310],[701,346]],
    [[701,452],[775,452],[775,480]],[[775,507],[775,544],[701,544],[701,452]],
    [[775,496],[820,496]],[[701,544],[701,572],[609,572]],
    [[578,572],[552,572],[552,674]],[[552,698],[552,799],[582,799]],
    [[672,627],[766,627],[766,618],[854,618],[854,747],[672,747],[672,674]],
    [[854,511],[814,547],[974,709],[1012,670]],
    [[1008,792],[1008,856],[1046,856],[1046,807]],
    [[385,912],[410,887]],[[433,867],[479,867]],
  ];
  const landmarks=[
    [510,833,'Main entry'],[466,684,'Research help and checkout'],[633,452,'Printers and scanners'],
    [549,221,'UFCU Room'],[628,312,'Poetry Center'],[789,407,'Silent study'],
    [474,410,'Lebermann Media Lab'],[616,680,'Scholars Lab'],[738,695,'Data Lab'],
    [439,919,'Prufrock’s Coffee'],[457,511,'Main stairs and elevators'],
  ];
  const drawLayout=(c,outline,walls,project)=>{
    const positions=outline.map(project);
    const triangles=T.ShapeUtils.triangulateShape(positions.map(([x,z])=>new T.Vector2(x,z)),[]);
    for(const tri of triangles){
      const floor=tri.map(i=>[positions[i][0],0,positions[i][1]]);
      const [a,b,d]=floor;
      if((b[2]-a[2])*(d[0]-a[0])-(b[0]-a[0])*(d[2]-a[2])<0)floor.reverse();
      c.G.tri(...floor,UP,C('#c6bfb2'));
      const ceiling=floor.map(([x,,z])=>[x,c.H,z]).reverse();
      c.G.tri(...ceiling,[0,-1,0],C('#f0eee7'));
    }
    const drawWalls=path=>path.slice(1).forEach((p,i)=>c.wall(...project(path[i]),...project(p)));
    drawWalls([...outline,outline[0]]);
    for(const partition of walls)drawWalls(partition);
  };
  const elevator=()=>{
    mode='card';release();
    const buttons=S.lv.filter(level=>level.id!==ins.id).map(level=>[level.name,()=>{
      go(level.id,'core');mode='play';
    }]);
    buttons.push(['Stay on this floor',()=>{mode='play'}]);
    sheet('<h2>PCL elevator</h2><p>'+sourceLink(publicFloorPlans.PCL,'Official maps for all six floors')+'</p>',buttons);
  };
  for(const [id,plan] of Object.entries(PCL_PUBLIC_FLOORS)){
    const project=([x,z])=>[(x-285)*.1333,(z-245)*.1333];
    S.lv.push({id,name:'Level '+id+': '+plan.name,H:4.3,n:Number(id),f:c=>{
      drawLayout(c,plan.outline,plan.walls,project);
      const [x,z]=project(plan.core);
      c.L.core=[x,z,Math.PI/2];
      c.act(x,z,2,'E  Take the elevator',elevator);
      c.plate('ELEVATOR',x-1.3,2.6,z+1,1,0,2.1);
      for(const [px,pz,label] of plan.points){
        const [lx,lz]=project([px,pz]);
        c.plate(label,lx,2.6,lz,0,1,Math.min(3.8,label.length*.16));
      }
      for(const [px,pz,length,angle,label] of plan.stacks||[]){
        const [sx,sz]=project([px,pz]);
        for(const offset of[-1.25,1.25]){
          c.i(sx-Math.sin(angle)*offset,0,sz+Math.cos(angle)*offset,length*.1333,1.85,.58,'#6f6254',angle);
        }
        c.plate(label,sx,2.25,sz,0,1,1.05);
      }
    }});
  }
  S.lv.push({id:'2',name:'Level 2: plaza entrance',H:4.3,n:2,f:c=>{
    drawLayout(c,boundary,partitions,point);
    for(const [px,pz,name] of landmarks){
      const [x,z]=point([px,pz]);
      c.plate(name,x,2.65,z,0,1,Math.min(4.1,Math.max(2,name.length*.14)));
    }
    const [deskX,deskZ]=point([468,642]);
    c.i(deskX,0,deskZ,1.05,1.04,5.3,'#8f6e53');
    const [printX,printZ]=point([628,476]);
    c.i(printX,0,printZ,2.3,1.02,.75,'#9ba3a8');
    c.act(printX,printZ+1,1.5,'E  Print a page',printPage);
    const [coffeeX,coffeeZ]=point([429,923]);
    c.i(coffeeX,0,coffeeZ,2.6,1.05,.8,'#624737');
    c.act(coffeeX+.8,coffeeZ-1.3,1.45,'E  Order coffee at Prufrock’s',
      ()=>coffee('Prufrock’s',['an iced latte','a cold brew','a drip coffee']));
    const exit=point([515,837]),core=point([497,518]);
    c.L.door=[...point([516,802]),0];
    c.act(...exit,2.35,'E  Exit to the plaza',leave);
    c.L.core=[...core,Math.PI/2];
    c.act(...core,2.15,'E  Take the elevator',elevator);
    for(const [px,pz] of [[515,766],[575,742],[615,635],[627,478],[618,376],[787,388],[565,218],[348,493],[180,502],[453,909]]){
      const [x,z]=point([px,pz]);
      c.i(x,c.H-.06,z,1.4,.05,.55,'#fffbe8');
    }
   }});
  S.lv.sort((a,b)=>a.n-b.n);
  CUSTOM_IN.PCL=()=>enterS(S);
 }

 /* ================= Texas Union ================= */
 {const S={code:'UNB',name:'Texas Union',hx:30,hz:24,entry:'2',pool:'union',hello:'Five levels: the Underground below, food and the Cactus Cafe at ground level, the ballroom above.',lv:[],
   facts:['The Texas Union has five levels. The Underground is the bottom one: twelve bowling lanes and a billiard hall.','The Cactus Cafe is a listening room for songwriters, with open mic nights on Tuesdays.','The Shirley Bird Perry Ballroom is about 9,200 square feet.','The Union’s food court has Chick-fil-A, Panda Express, Noodle Lab, Shake Smart and Tower Burgers and Fries.','The Underground has about 40 esports stations next to the pool tables.'],rf:()=>'2'};
  const cor=c=>c.core(22,10,30,22,'w');
  S.lv.push({id:'1',name:'Level 1: the Underground',H:3.9,n:1,fc:'#4c4a52',cc:'#3a3a42',wc:'#6a6670',f:c=>{c.shell();c.lights(-30,-24,30,24,5,4);cor(c);
    c.i(0,0,-22.2,21,2.4,1.6,'#1b1b20');c.plate('THE UNDERGROUND',0,3.1,-21.2,0,1,4.2,'#bf5700','#fff');
    for(let k=0;k<12;k++){const X=-9.35+k*1.7;c.i(X,.02,-12.8,1.05,.06,16.4,'#d8b57a');for(const s of[-1,1])c.i(X+s*.62,0,-12.8,.2,.04,16.4,'#222');for(let r=0;r<4;r++)for(let q=0;q<=r;q++)c.o(X+(q-r/2)*.3,.06,-21+r*.26,.06,.38,.06,'#f4f1ea');c.i(X,.4,-3.5,.5,.5,.5,'#2d4a73')}
    c.zone(-11,-5,11,0,'E  Bowl a frame',bowl);c.plate('TWELVE LANES',0,2.6,-3.6,0,1,2.6,'#15233f','#fff');
    for(let k=0;k<3;k++){c.tbl(-8+k*8,3,2.4,1,0,'#555');c.seat(-8+k*8,3,2.4,1,0,2,'#bf5700')}
    c.i(0,0,8,5,1.05,.8,'#7c6149');c.plate('SHOE RENTAL',0,2.4,8.5,0,1,2.4);c.staff(0,6.8,'union');
    for(let a=0;a<2;a++)for(let b=0;b<3;b++){const X=-26+b*5.2,Z=-17+a*5;c.i(X,.72,Z,2.8,.12,1.5,'#2d7050');c.i(X,0,Z,2.4,.72,1.1,'#2b2b30');c.i(X,.84,Z,2.9,.08,1.6,'#5a3a24')}c.plate('BILLIARD HALL',-21,3,-13,0,1,2.8);c.zone(-30,-20,-12,-6,'E  Rack up a game of pool',()=>toast(pick(['You broke. Nothing fell. Two people nodded politely.','Corner pocket, a little luck, and a lot of chalk.','You scratched on the eight. Nobody saw. Well, somebody saw.']),4.5));
    for(let a=0;a<4;a++)for(let b=0;b<10;b++){const X=13+b*1.55,Z=-19+a*3.2+(a>1?1.2:0);c.i(X,.72,Z,1.3,.04,.7,'#2a2a30');c.pc(X,Z,a%2?-PI/2:PI/2);c.chair(X,Z+(a%2?-.7:.7),a%2?PI/2:-PI/2,'#b84cff');}
    c.i(21,3,-20.6,16,.08,.08,'#b84cff');c.plate('ESPORTS LOUNGE AND ARENA',21,3.1,-1.2,0,1,4,'#15233f','#b84cff');c.zone(12,-21,30,-2,'E  Queue up a match',()=>toast(pick(['Match found. Teammate has gone to get snacks. Still winning.','You won your first round by accident.','Ping 12. Skill: unknown.']),4.5));
    c.i(-24,0,16,9,1.05,1.2,'#5a3a24');c.plate('THE UNDERGROUND BAR',-24,2.8,15.4,0,1,4,'#bf5700','#fff');for(let k=0;k<5;k++){c.o(-27+k*1.6,0,18,.22,.65,.22,'#555');c.o(-27+k*1.6,.65,18,.28,.06,.28,'#bf5700')}c.act(-24,19.2,3,'E  Grab a snack at the Underground',()=>coffee('The Underground',['a basket of fries','a soda and a hot dog','a slice of pizza']));
    c.sofa(-6,16,3,0,'#8a3d2e');c.sofa(0,18,3,PI,'#2d4a73');c.tbl(-3,17,1.2,.8);c.crowd(5,-14,-6,12,20,'union');c.cell(-12,-23,12,0,'The bowling lanes','Twelve lanes below street level.');}});
  S.lv.push({id:'2',name:'Level 2: ground level, food and Cactus Cafe',H:5.2,n:2,f:c=>{c.shell({door:true});c.lights(-30,-24,30,24,6,5);cor(c);
    c.i(0,0,12,8,1.05,1,'#7c6149');c.plate('FRONT DESK',0,2.5,12.5,0,1,2.4);c.staff(-2,10.4,'union');c.staff(2,10.4,'union',STAFF('#bf5700'));
    const V=[['CHICK-FIL-A','#b3262c'],['PANDA EXPRESS','#c9a24a'],['NOODLE LAB','#2d6a6a'],['SHAKE SMART','#6a4c93'],['TOWER BURGERS AND FRIES','#bf5700']];
    V.forEach(([n,cl],k)=>{const Z=-19+k*5.1;c.i(29,0,Z,1.6,1.05,4,'#5a3a24');c.i(29.6,2.4,Z,.1,1.1,3.8,cl);c.plate(n,28.4,3.3,Z,-1,0,Math.min(3.2,n.length*.19),cl,'#fff');c.o(28,1.05,Z-1,.2,.3,.2,'#e8e2d2');c.act(26.8,Z,2.2,'E  Order at '+n.split(' ').map(w=>w[0]+w.slice(1).toLowerCase()).join(' '),()=>coffee(n,['a combo, extra napkins','a tray of something hot','lunch, with a cold drink']))});
    for(let a=0;a<3;a++)for(let b=0;b<4;b++){const X=7+b*4.4,Z=-17+a*5.5;c.tbl(X,Z,1.4,1.4,0,'#d6cfbd');c.seat(X,Z,1.4,1.4,0,1,'#bf5700')}c.plate('FOOD COURT',16,3.7,-23.8,0,1,3.4,'#15233f','#fff');
    c.room(-29,-12,-18,-2,'e',{title:'UNION COFFEE HOUSE',kind:'lounge',pw:3.2,msg:'Coffee, tea, and a comfortable corner.'});c.act(-23,-7,3,'E  Get a coffee at the Union Coffee House',()=>coffee('Union Coffee House',['a flat white','a chai latte','a drip coffee','an iced mocha']));
    c.room(-29,0,-18,9,'e',{title:'HOOK’EM HUT',kind:'lounge',pw:2.4,msg:'Burnt orange everything.'});
    c.room(-29,-24,-15,-13,'s',{title:'CACTUS CAFE',kind:'lounge',pw:2.6,msg:'A listening room for songwriters. Tuesday is open mic.'});for(let k=0;k<4;k++)c.tbl(-26+k*3,-17,1,1,0,'#5a3a24');c.i(-22,0,-23.4,7,.5,2.2,'#2a1f18');c.o(-22,.5,-22.8,.04,1.3,.04,'#444');
    c.room(-13,-24,-1,-13,'s',{title:'TEXAS UNION SHOWROOM',kind:'study',pw:3.8,msg:'Trivia on a good night.'});c.room(1,-24,10,-13,'s',{title:'PEARCE HALL',kind:'lounge',pw:2.4,msg:'Poker night. Chips are not edible.'});
    c.crowd(9,-14,-10,24,18,'union')}});
  S.lv.push({id:'3',name:'Level 3: ballroom and theatre',H:5.6,n:3,fc:'#8a6a44',f:c=>{c.shell();c.lights(-30,-24,30,24,6,5);cor(c);
    c.room(-29,-22,9,0,'s',{title:'SHIRLEY BIRD PERRY BALLROOM',kind:'',gw:6,pw:4.4,cl:'#efe6d0',msg:'The Union’s big ballroom, about 9,200 square feet.'});c.tall(-29,-22,9,0,5.3);c.fq(-29,-22,9,0,.01,'#a37c4c');
    for(let a=0;a<2;a++)for(let b=0;b<7;b++){const X=-25+b*5,Z=-15+a*8;c.o(X,0,Z,.9,.75,.9,'#f4f1ea');c.o(X,0,Z,.12,.72,.12,'#444');for(let q=0;q<8;q++){const t=q/8*PI*2;c.chair(X+Math.cos(t)*1.4,Z+Math.sin(t)*1.4,t+PI,'#c8bca0')}}
    for(let k=0;k<4;k++){c.o(-24+k*10,4.3,-8,.7,.12,.7,'#caa24a');c.o(-24+k*10,4.4,-8,.03,.9,.03,'#caa24a')}c.i(-10,0,-21.2,14,.5,1.6,'#4a3524');c.i(-10,1.4,-21.8,10,2.8,.06,'#15233f');
    c.room(12,-22,29,-4,'s',{title:'TEXAS UNION THEATRE',kind:'',gw:3,pw:3.2,cl:'#3a2a1e',msg:'Movies, talks, and big comfortable seats.'});for(let r=0;r<8;r++)for(let k=0;k<9;k++){c.i(14.5+k*1.8,r*.12,-7.8-r*1.5-0*k,.6,.4,.5,'#8a1f24',0);c.i(14.5+k*1.8,.4+r*.12,-7.4-r*1.5,.6,.5,.1,'#8a1f24')}c.i(20.5,.5,-21.6,12,3.5,.06,'#f4f1ea');
    for(let k=0;k<4;k++)c.room(-30+k*13,2,-30+(k+1)*13-1.2,9,'s',{title:'MEETING ROOM '+(k+1),kind:'study',pw:2.6,msg:'Student groups meet here. Snacks are mandatory.'});
    c.crowd(4,-26,2,18,20,'union');c.staff(-4,2.2,'union')}});
  S.lv.push({id:'4',name:'Level 4: student organizations and lounge',H:4.4,n:4,f:c=>{c.shell();c.lights(-30,-24,30,24,6,5);cor(c);
    c.rowX(-30,22,-24,-15,'s',['ORG OFFICE A','ORG OFFICE B','ORG OFFICE C','ORG OFFICE D','HORNSLINK DESK'].map((t,k)=>({title:t,kind:k===4?'lounge':'office',pw:2.4,msg:'Student organizations keep their offices on these upper levels.'})));
    c.sofa(-18,0,4,0);c.sofa(-6,4,4,PI,'#2d4a73');c.sofa(8,0,4,0,'#2f7a3c');c.tbl(-12,2,2,1);c.tbl(2,2,2,1);for(let k=0;k<5;k++)c.plant(-26+k*10,10);
    for(let a=0;a<2;a++)for(let b=0;b<4;b++){const X=-26+b*3,Z=14+a*2.2;c.tbl(X,Z,1.2,.8,0,'#c9b48f');c.chair(X,Z+.7,-PI/2)}c.plate('STUDY NOOKS',-20,3.4,13,0,1,2.4);c.crowd(5,-26,-8,18,20,'union');c.staff(-1,-2,'union')}});
  S.lv.push({id:'5',name:'Level 5: meeting suites',H:4.4,n:5,f:c=>{c.shell();c.lights(-30,-24,30,24,6,5);cor(c);
    c.rowX(-30,22,-24,-13,'s',[1,2,3,4,5].map(k=>({title:'CONFERENCE ROOM '+k,kind:'study',pw:3.2,msg:'A boardroom with a view and a projector that needs a cable.'})));c.rowX(-30,22,6,24,'n',[1,2,3].map(k=>({title:'EVENT SUITE '+k,kind:'lounge',pw:2.6,msg:'A suite for receptions and organization events.'})));
    c.crowd(3,-26,-10,18,4,'union');c.staff(10,-4,'union')}});
  CUSTOM_IN.UNB=room=>enterS(S,room)}

 /* ================= Main Building: lobby, Life Sciences Library reading rooms, Tower deck ================= */
 {const S={code:'MAI',name:'Main Building',hx:27,hz:12,entry:'1',pool:'lib',hello:'The lobby has the grand staircase. The reading rooms are one floor up.',lv:[],
   facts:['The Main Building and Tower were finished in 1937.','The reading rooms upstairs are now the Life Sciences Library.','Eight painted beams in the Hall of Noble Words carry 31 inspirational quotations.','The Hall of Texas has eight beams with 96 painted images from the history of Texas.','The old circulation desk is still there. Its sign says WAIT FOR BOOKS AT THE LEFT.'],rf:r=>'2'};
  S.lv.push({id:'1',name:'First floor: lobby',H:6,n:1,hx:24,hz:12,fc:'#cfc6b2',wc:'#ece3cf',f:c=>{c.shell({door:true});c.lights(-24,-12,24,12,6,5);
    for(let a=0;a<12;a++)for(let b=0;b<6;b++)if((a+b)%2)c.fq(-24+a*4,-12+b*4,-20+a*4,-8+b*4,.01,'#9c8f78');
    for(let k=0;k<12;k++)c.i(-4+0,0+k*.17,-4.2-k*.55,8,.17,.55,'#d8cfba');c.zone(-4,-5,4,-1,'E  Climb the grand staircase',()=>go('2',[0,7.6,0]));c.plate('GRAND STAIRCASE  TO THE READING ROOMS',0,4.6,-11.9,0,1,5.2,'#15233f','#fff');
    for(const s of[-1,1])c.rail(s*4,-4,s*4,-11);
    c.i(-12,0,3,6,1.05,1,'#6a4630');c.plate('INFORMATION',-12,2.4,3.5,0,1,2.4);c.staff(-12,1.8,'lib');
    c.b(16,0,-11,5,3.4,.5,'#8c8f92');c.plate('TOWER OBSERVATION DECK  ELEVATOR',16,3.7,-10.7,0,1,3.8,'#bf5700','#fff');c.act(16,-8.7,2.8,'E  Ride to the Tower observation deck',()=>go('T','door'));c.plate('TOWER TICKETS ARE SOLD THROUGH UNIVERSITY UNIONS TOURS',16,2.9,-10.7,0,1,3.4,'#f4f1ea','#15233f');
    for(let k=0;k<4;k++)for(const s of[-1,1])c.o(s*(8+k*3),0,-8+k*2.5,.5,5.4,.5,'#d9cfb4');for(const x of[-20,20])c.i(x,0,-6,2,.5,.8,'#6a4630');c.crowd(5,-20,-6,20,8,'lib');c.L.core=[0,-2.4,PI];c.cell(-24,-12,24,12,'Main Building lobby','Finished in 1937. Look up at the ceiling, then at the stairs.')}});
  S.lv.push({id:'2',name:'Second floor: Life Sciences Library reading rooms',H:7.2,n:2,hx:27,hz:11,fc:'#7a5a3a',wc:'#e4d8c0',bc:'#3a2a1e',f:c=>{
    c.shell();c.lights(-27,-11,27,11,9,6,7.2);c.wall(-9,-11,-9,11,[[2,9],[13,20]],7.2,'#ddd0b4',false);c.wall(9,-11,9,11,[[2,9],[13,20]],7.2,'#ddd0b4',false);
    for(const[x0,x1,k,t] of[[-27,-9,1,'HALL OF TEXAS'],[9,27,0,'HALL OF NOBLE WORDS']]){const xc=(x0+x1)/2;for(let b=0;b<8;b++){const X=x0+1.2+b*(x1-x0-2.4)/7;c.b(X,6.45,0,.7,.75,22,'#b8a888');const yb=6.45;c.pgq(k,[X-.35,yb,-11],[X+.35,yb,-11],[X+.35,yb,11],[X-.35,yb,11],[0,-1,0],0,14,0,1);for(const s of[-1,1])c.pgq(k,[X+s*.351,yb,-11],[X+s*.351,yb+.75,-11],[X+s*.351,yb+.75,11],[X+s*.351,yb,11],[s,0,0],0,14,0,1)}
     c.plate(t,xc,5.4,-10.95,0,1,4.6,'#6b2f22','#f4e9cf');
     for(let r=0;r<4;r++){const Z=-6+r*3.4;c.tbl(xc,Z,Math.min(11,x1-x0-5),1.1,0,'#6a4630');c.seat(xc,Z,Math.min(11,x1-x0-5),1.1,0,4,'#3d4a57');for(let q=0;q<3;q++)c.lamp(xc-4+q*4,.77,Z)}
     for(let q=0;q<5;q++)for(const z of[-10.7,10.7])c.i(x0+3+q*(x1-x0-6)/4,1.3,z,1.6,4.4,.06,'#cfe6f5');
     for(let q=0;q<2;q++){c.o(xc-3+q*6,6.1,0,.45,.1,.45,'#7a5a2a');c.o(xc-3+q*6,6.15,0,.03,.9,.03,'#7a5a2a')}c.tall(x0,-11,x1,11,7.1)}
    c.fq(-9,-11,9,11,7.1,'#6a4630',false);for(let a=0;a<6;a++)for(let q=0;q<3;q++)c.i(-8+a*3.2,6.9,-9+q*9,.1,.1,18,'#4a3524');
    for(let k=0;k<6;k++){const X=-7.5+k*3,Y=4.8;c.pgq(2,[X,Y,-10.9],[X,Y+1.2,-10.9],[X+1.2,Y+1.2,-10.9],[X+1.2,Y,-10.9],[0,0,1],(k%3)/3,(k%3)/3+1/3,k>2?0:.5,k>2?.5:1)}
    for(let q=0;q<3;q++){c.o(-4+q*4,6.4,-3,.5,.1,.5,'#7a5a2a');c.o(-4+q*4,6.45,-3,.03,.8,.03,'#7a5a2a')}c.tall(-9,-11,9,11,7.1);
    c.i(0,0,-9.5,12,1.2,1.2,'#4a3524');c.plate('WAIT FOR BOOKS AT THE LEFT',0,2.4,-8.7,0,1,4.2,'#3a2a1e','#f2d27a');c.staff(-3,-10.6,'lib');c.plate('HALL OF THE SIX COATS OF ARMS',0,5.2,10.95,0,-1,5.4,'#6b2f22','#f4e9cf');
    for(let k=0;k<6;k++){const hall=k<3?-1:1,x0=hall<0?-26:10,Z=8+(k%3)*0;c.room(x0+(k%3)*5.5,5.2,x0+(k%3)*5.5+5.4,10.8,'n',{rm:'220'+'ABCDEF'[k],kind:'seminar',pw:1.6,cl:'#ece4d0',msg:'A seminar room with a big elliptical table, in the old card catalog area.'})}
    for(let k=0;k<3;k++)c.zone(-27+k*18,-11,-9+k*18,11,'E  Look up at the painted ceiling',()=>toast(k===1?'Hall of the Six Coats of Arms: marble walls, a walnut ceiling and original bronze chandeliers.':k===0?'Hall of Texas: eight beams, about 96 painted images from Texas history.':'Hall of Noble Words: eight beams, 31 inspirational quotations painted by Eugene Gilboe.',7));
    c.act(0,9.8,2.6,'E  Down the grand staircase',()=>go('1','core'));c.crowd(5,-24,-6,24,8,'lib');c.npc(vs(),'lib',{fixed:[-20,4]});c.npc(vs(),'lib',{fixed:[16,-2]});c.cell(-27,-11,-9,11,'Hall of Texas','Painted beams show Texas history.');c.cell(9,-11,27,11,'Hall of Noble Words','Painted beams carry inspirational sayings.');c.cell(-9,-11,9,11,'Hall of the Six Coats of Arms','The central hall, with marble walls and a walnut ceiling.')}});
  S.lv.push({id:'T',name:'Tower observation deck',H:3.4,n:28,hx:6,hz:6,hidden:true,sky:'#a9d3f0',fc:'#a8a290',cc:'#d0c8b4',wc:'#d8d0bc',f:c=>{
    c.fq(-6,-6,6,6,0,'#a8a290');c.fq(-6,-6,6,6,3.4,'#d0c8b4',false);for(const[a,b,x,z]of[[-6,-6,6,-6],[6,-6,6,6],[6,6,-6,6],[-6,6,-6,-6]]){c.wall(a,b,x,z,[],1.1,'#bdb59f');for(let t=0;t<12;t+=.6)c.i(a+(x-a)*t/12,1.1,b+(z-b)*t/12,.04,2.3,.04,'#4a4e54')}for(const[x,z]of[[-6,-6],[6,-6],[6,6],[-6,6]])c.b(x,0,z,.3,3.4,.3,'#6c7076');
    c.fq(-3500,-3500,3500,3500,-82,'#a7c08f');c.i(0,-82,1280,420,.2,5,'#c9b8a0');for(let k=0;k<140;k++){const a=Math.random()*PI*2,r=120+Math.random()*700,h=8+Math.random()*30;c.i(Math.cos(a)*r,-82,Math.sin(a)*r,18+Math.random()*30,h,18+Math.random()*30,pick(['#c9c3b4','#b9b09a','#a89c88','#d8d2c2']),Math.random()*3)}
    c.i(0,-82,1280,70,70,50,'#c98f78');c.o(0,-12,1280,16,20,16,'#e8dcc0');c.o(640,-82,300,90,34,90,'#d9d2c2');c.plate('SOUTH  THE CAPITOL',0,2.4,5.88,0,-1,2.6);c.plate('EAST  THE STADIUM',5.88,2.4,0,-1,0,2.6);c.plate('NORTH  HYDE PARK AND BEYOND',0,2.4,-5.88,0,1,3.2);c.plate('WEST  THE DRAG, THEN THE HILLS',-5.88,2.4,0,1,0,3.4);
    c.zone(-6,3,6,6,'E  Look south',()=>toast('South: Guadalupe and Congress run down to the Capitol, about 1.3 kilometers away. The Main Mall is a green stripe on the way.',7));c.zone(3,-6,6,3,'E  Look east',()=>toast('East: Texas Memorial Stadium sits in the sun. Past it, the east side of town and I-35.',7));c.zone(-6,-6,6,-3,'E  Look north',()=>toast('North: Dean Keeton, the engineering buildings, and Hyde Park’s tree line.',7));c.zone(-6,-3,-3,3,'E  Look west',()=>toast('West: the Drag, then the hills. The deck is a safe place for a long stare.',7));
    c.act(0,0,1.5,'E  Ride down to the lobby',()=>go('1',[16,-6.8,PI]));c.b(0,0,0,1.6,.06,1.6,'#3b3b3b');c.L.door=[0,-1.5,0];c.cell(-6,-6,6,6,'The Tower observation deck','Three hundred and seven feet up. The wind brings a sense of occasion.');c.npc(vs(),'lib',{fixed:[3,2]});c.npc(vs(),'lib',{fixed:[-3,-2]});c.tall(-6,-6,6,6,3.4)}});
  CUSTOM_IN.MAI=room=>enterS(S,room)}

 /* ================= atrium-style buildings: WCP, FAC, GSB, CBA, RRH ================= */
 {
  const shop=(c,list,hzS=22)=>{list.forEach(([n,cl],k)=>{const X=-20+k*10,Z=-hzS;c.i(X,0,Z+1.5,6.4,1.05,.9,'#5a3a24');c.i(X,2,Z+.9,6,1.2,.08,cl);c.plate(n,X,3.4,Z+1.05,0,1,Math.min(3.6,n.length*.2),cl,'#fff');c.act(X,Z+3.2,2.6,'E  Order at '+n,()=>coffee(n,['today’s special','a lunch plate','a drink and a snack']))})};
  const tables=(c,x0,x1,z0,z1)=>{for(let X=x0;X<=x1;X+=4.2)for(let Z=z0;Z<=z1;Z+=3.6){c.tbl(X,Z,1.4,1.4,0,'#d6cfbd');c.seat(X,Z,1.4,1.4,0,1,'#bf5700')}};
  const mk=(code,name,o)=>{const S=atrium(code,name,o);CUSTOM_IN[code]=room=>enterS(S,room);return S};
  const A1=(S,fn)=>{const f=S.lv[0].f;S.lv[0].f=(c,li)=>{f(c,li);fn(c)}};
  const wcp=mk('WCP','William C. Powers Student Activity Center',{hx:28,hz:22,vx:10,vz:6,N:5,openNorth:true,pool:'sac',hello:'Food on the first floor, lounges and classrooms above.',names:{1:'First floor: food and the big stairs'},facts:['The Student Activity Center is home to Chick-fil-A, Hook’em Hut, Longhorn Coffee Co., One Two Three Sushi and Sabor Tacos y Mas.','Floors four and five hold classrooms.','The center is named for William C. Powers Jr., a former UT president.']});
  A1(wcp,c=>{shop(c,[['CHICK-FIL-A','#b3262c'],['LONGHORN COFFEE CO.','#6a4630'],['ONE TWO THREE SUSHI','#2d6a6a'],['SABOR TACOS Y MAS','#c9a24a'],['HOOK’EM HUT','#bf5700']],21);tables(c,-18,18,-6,8);c.plate('STUDENT ACTIVITY CENTER  ALL WELCOME',0,4.2,-17,0,1,6,'#15233f','#fff')});
  const fac=mk('FAC','Flawn Academic Center',{hx:24,hz:18,vx:0,vz:0,N:3,pool:'lib',hello:'Study spaces and lecture rooms. Layout is imagined.',rf:null,facts:['The Flawn Academic Center is a big study and class building next to PCL.','Lecture rooms 7, 9 and 21 are on this level in the game, but the true layout is not surveyed.'],names:{1:'First floor',2:'Second floor',3:'Third floor'}});
  fac.rf=r=>/^\d{3}/.test(r)||/\./.test(r)?String(Math.min(3,FL(r))):'1';fac.lv.forEach(l=>{const f=l.f;l.f=(c,li)=>{f(c,li);if(li===0){for(let a=0;a<3;a++){c.tbl(-8+a*8,0,5,1.2);c.seat(-8+a*8,0,5,1.2,0,3);}c.plate('STUDY COMMONS',0,3.4,-2,0,1,3,'#2d6a4f','#fff')}}});
  const gsb=mk('GSB','Graduate School of Business Building',{hx:26,hz:20,vx:9,vz:6,N:5,pool:'sac',sem:true,hello:'Atrium, classrooms, and team rooms. Layout is imagined; room numbers are real.',facts:['The atrium is the meeting place for the whole business school.','Team rooms are usually booked solid before midterms.']});
  A1(gsb,c=>{tables(c,-14,14,-4,6);c.plate('THE ATRIUM',0,4.2,-9,0,1,3,'#15233f','#fff');for(const x of[-18,18])c.plant(x,2)});
  const cba=mk('CBA','Business Education Center (CBA)',{hx:26,hz:20,vx:9,vz:6,N:7,pool:'sac',sem:true,hello:'Seven floors around an atrium. Room numbers are real; the layout is not.',facts:['The Business Education Center is where most business classes meet.','Floors four through seven are full of classrooms with big seminar tables.']});
  A1(cba,c=>{tables(c,-14,14,-4,6);c.plate('ATRIUM CAFE SEATING',0,4.2,-9,0,1,4,'#15233f','#fff');for(const x of[-18,18])c.plant(x,2)});
  const rrh=mk('RRH','Rowling Hall',{hx:24,hz:19,vx:8,vz:5,N:5,pool:'sac',sem:true,hello:'Five floors of classrooms around a light well. Layout is imagined.',facts:['Rowling Hall is a business school building.','Classrooms on floors three and four have the most seats.']});
  A1(rrh,c=>{tables(c,-12,12,-3,5);c.plate('ROWLING HALL',0,4.2,-9,0,1,3,'#15233f','#fff')});
}
}
