/* ---------- 71d: Engineering Education and Research Center (EER), interior. Registers CUSTOM_IN.EER. Runs after 70-inside.js.
   One scene, one world group that slides down as you climb (me.y stays 0), using a shared scene for the atrium and both towers.
   Local frame: origin = middle of the atrium, x east along its long axis, z south, level n floor at y = 4.4 n.
   Sourced facts are in data-prep/eer-interior.md; floor plans are not public, so room layout is invented. ---------- */
{
 LN.eer='My code works on my laptop and in the lab. It does not work in the demo. That is engineering.|Free screws at the Garage. Free encouragement too, but you have to ask.|I am not procrastinating. I am letting the solder cool.|Nine floors and the elevator still takes the same time as my compile.|Do not worry about the smell. It is only PLA. Probably.|My robot did a very small dance. I am calling it a success.|Look up. Everyone here looks up. The roof is the best thing in the building.|I came for the lecture and stayed for the outlets.|The third printer is the lucky one. Do not ask about the second printer.|It is not a bug. It is an undocumented feature with feelings.|I have been in this atrium for three hours and I have only had one idea. It was lunch.|Please stand back from the laser cutter. It is very good at its one job.|Measure twice, cut once, then lose the measurement.|My teammate says the rocket is ready. My teammate says that a lot.|The whiteboard is my second brain. The first one is on a break.|Yes, the stairs are a spiral. No, you will not be dizzy. You will be fine. Mostly.|If a circuit starts to smoke, that is the magic leaving. Unplug it.|The E-Loft has the best view of the creek. Also the best nap.|I measure my semester in coffee and in soldered joints.|Welcome to the biggest building I have ever gotten lost in on purpose.|Lost? Every floor has the same elevator. It is a trap and a kindness.|Sorry, I am holding up the bridge. I stopped to think about trusses.|A truss is just a triangle that went to college.|I tried to explain my project to my grandmother. She asked if it had cheese.|Rule of the shop: wear glasses, tie your hair back, tell somebody where you are.|My capstone team has a group chat, a group spreadsheet, and zero group sleep.|The drone does not like me. The drone likes the ceiling.|You need an idea? There is a room full of cardboard and pipe cleaners. Seriously.|We call the big stair the corkscrew. It does not mind.|Have you tried turning it off and on again? Have you tried sleeping and waking up?|Every great project here started as a napkin. Now it is a laminated napkin.|Be kind to the new students. We all asked where the second floor was.|I printed a tiny tower. It is the best thing I have ever made.|It is only a short circuit if you are in a hurry.|Somebody left a perfect cube on the table. We are all afraid to touch it.|The best bug I ever found was in my own comment.|Look at that glass. Look at that light. Now look at my homework, still due.|The whiteboard says we solved it. The whiteboard also says buy milk.|Careful on the glass bridge. You will want to look down. That is okay. Look anyway.|Free tip: the elevator remembers the floors you wish you were on.|My professor says the building is a teaching tool. The roof is the best lesson.|I can build a bridge but I cannot find my bus pass.|A wise machinist told me: a sharp tool is a safe tool, and a safe tool is a friend.|The race car team has not slept in a week. The race car is very shiny.|Somebody named the robot arm Gerald. Gerald is very polite.|Let us be honest: the real engineering is getting the lab booked.|Low voltage, high hopes.|The vending machine ate my dollar. I forgive it. It has a hard job.|Ask me about my senior design project. Actually do not. Ask me about lunch.|I love a good diagram. I love a good snack more.|Stop by the Idea Lab. The first rule is that there are no bad ideas, only unlabeled ones.|The auditorium has no bad seats. It has some great naps.|Watch your head. The ideas up here are low hanging.|All of my best work happens ten minutes before the deadline and two hours after the pizza.|Fact: every capacitor is secretly a very small battery with commitment issues.|Our hovering drone is working. It has been working for two minutes. We are not talking about it.|I like to walk the bridges between meetings. It counts as a commute.|We are all just trying to make a bigger idea fit in a smaller budget.|I did a spreadsheet to decide which spreadsheet to use.|Please do not lean on the glass. It is very proud of itself.|Newest rule: if it beeps, tell somebody. If it hums, thank it.|If you see an unattended wire, give it a hug and a label.|They told me engineering was hard. They did not mention how much of it is waiting for the 3D printer.|A kind word to a freshman is worth ten extra credit points.|Sharing is caring. Especially soldering irons. Actually, never share those.|I check on the roof every afternoon. It is still there. Reassuring.|This building has more outlets than I have ideas, and I am grateful for both.|Come back at night. The glass roof does something nice with the lights.|Fun fact: nobody has ever carried a sofa up the spiral stair. We think.'.split('|');
 LN.eerBot='Beep. Greetings, human. Please remain calm and caffeinated.|I move, therefore I compute.|Gerald reporting. I picked up the cup. I put down the cup. I am thriving.|I am not a toy. I am a very patient arm.|Sorry. I was thinking in degrees of freedom.'.split('|');
 LN.eerLec='Today we study the sine wave. It goes up. It goes down. It has a strong work ethic.|Any questions? Excellent. Let us pretend that was a yes.|Remember: nothing in this room is truly random, except my chalk.|If the slides are tiny, please move to the front row. Or become taller.'.split('|');
 const LH=4.4,NLV=10,ATRIUM_ROOF=LH*4+.18,PI=Math.PI,AX=30,GZ=6,SPX=10,SPZ=2.4,SPR=2.65,SPA=PI/2,STAIR_TOP=3,STAIR_TURNS=STAIR_TOP-1,STAIR_ARC=STAIR_TURNS*2*PI;/* spiral: centre, outer radius, start angle */
 const CK={},CC=h=>CK[h]||(CK[h]=C(h)),bx=(G,x,y,z,w,h,d,c,r=0)=>box(G,x,y,z,w,h,d,CC(c),r),cy=(G,x,y,z,r0,r1,h,c,n=10)=>cyl(G,x,y,z,r0,r1,h,CC(c),n);
 const pk=a=>a[Math.random()*a.length|0],m3=(G,a,b,r,c,n=4)=>limb0(G,a,b,r,CC(c),n);
 const LIME='#e0d6bd',WHT='#f3f1ea',CONC='#b4b1a8',CONCD='#8e8c86',WOODL='#c39a69',WOODD='#7d5636',STL='#4b5359',STLL='#9ba2a8',BLK='#25292d',ORG='#bf5700';
 const lvAt=h=>clamp(Math.round(h/LH),0,NLV-1);
 /* ---- batched sign plates: one atlas texture per level, one mesh ---- */
 const makePlates=(list,key)=>{if(!list.length)return null;const keys=[],idx={};for(const p of list){const k=p.t+'|'+p.bg;if(idx[k]===undefined){idx[k]=keys.length;keys.push([p.t,p.bg,p.fg||'#fff'])}p.i=idx[k]}
  const cols=3,cw=384,ch=72,rows=Math.ceil(keys.length/cols),tex=canvas(cols*cw,Math.max(2,rows)*ch,(g,W,H)=>{g.fillStyle='#fff';g.fillRect(0,0,W,H);keys.forEach(([t,bg,fg],i)=>{const x=(i%cols)*cw,y=(i/cols|0)*ch;g.fillStyle=bg;g.fillRect(x,y,cw,ch);g.strokeStyle=fg;g.globalAlpha=.5;g.lineWidth=3;g.strokeRect(x+4,y+4,cw-8,ch-8);g.globalAlpha=1;g.fillStyle=fg;g.font='800 38px "Public Sans",Arial,sans-serif';g.textAlign='center';g.textBaseline='middle';const k=Math.min(1,(cw-24)/g.measureText(t).width);g.save();g.translate(x+cw/2,y+ch/2+2);g.scale(k,1);g.fillText(t,0,0);g.restore()})});
  const G=new Geo(),H=cols*0+rows*ch;for(const p of list){const nx=p.nx,nz=p.nz,rx=nz,rz=-nx,w=p.w,h=w*ch/cw,c=p.i%cols,r=p.i/cols|0,u0=c*cw/(cols*cw),u1=(c+1)*cw/(cols*cw),v1=1-r*ch/(Math.max(2,rows)*ch),v0=1-(r+1)*ch/(Math.max(2,rows)*ch),px=p.x+nx*.03,pz=p.z+nz*.03,L=[px-rx*w/2,pz-rz*w/2],R=[px+rx*w/2,pz+rz*w/2];
   G.quad([L[0],p.y-h/2,L[1]],[L[0],p.y+h/2,L[1]],[R[0],p.y+h/2,R[1]],[R[0],p.y-h/2,R[1]],[nx,0,nz],WH,u0,u1,v0,v1)}
  return new T.Mesh(G.build(),new T.MeshBasicMaterial({map:tex,side:T.DoubleSide,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2}))};
 /* ---- whiteboards: eight hand-drawn designs in one atlas ---- */
 const makeBoardTex=()=>canvas(1024,1024,(g,W,H)=>{g.fillStyle='#f7f8f6';g.fillRect(0,0,W,H);const cw=512,ch=256,pens=['#1f4aa8','#b3261e','#1b7f43','#222'];
  const cell=(i,fn)=>{g.save();g.translate((i%2)*cw,(i/2|0)*ch);g.beginPath();g.rect(0,0,cw,ch);g.clip();g.fillStyle='#f4f6f4';g.fillRect(0,0,cw,ch);g.strokeStyle='#cfd3d1';g.lineWidth=6;g.strokeRect(3,3,cw-6,ch-6);g.lineCap='round';g.lineJoin='round';g.fillStyle=g.strokeStyle=pens[3];fn();g.restore()};
  const tx=(s,x,y,sz=30,c)=>{g.font='600 '+sz+'px "Segoe Print","Bradley Hand","Comic Sans MS",cursive,sans-serif';if(c)g.fillStyle=c;g.fillText(s,x,y)};
  const ln=(x0,y0,x1,y1,c,w=3)=>{g.strokeStyle=c;g.lineWidth=w;g.beginPath();g.moveTo(x0,y0);g.lineTo(x1,y1);g.stroke()};
  cell(0,()=>{tx('V = I R',30,56,38,pens[0]);tx('P = V I = I²R',30,104,32,pens[0]);tx('so the wire gets warm',30,150,26,pens[3]);ln(30,170,330,170,pens[1]);tx('(do not touch)',250,210,24,pens[1]);g.strokeStyle=pens[2];g.lineWidth=3;g.beginPath();g.rect(360,60,110,70);g.stroke();tx('R',402,106,28,pens[2])});
  cell(1,()=>{tx('ω₀ = 1 / √(L C)',24,60,34,pens[0]);tx('f = ω / 2π',24,112,30,pens[0]);g.strokeStyle=pens[1];g.lineWidth=3;g.beginPath();for(let x=20;x<480;x+=4)g.lineTo(x,190+Math.sin(x/14)*30*Math.exp(-(x-20)/300));g.stroke();tx('ring ring ring',330,246,22,pens[3])});
  cell(2,()=>{tx('F = m a',30,58,40,pens[0]);g.strokeStyle=pens[3];g.lineWidth=3;g.beginPath();g.moveTo(40,200);g.lineTo(200,200);g.lineTo(120,110);g.closePath();g.stroke();tx('truss!',210,200,28,pens[2]);ln(250,120,330,120,pens[1],3);ln(330,120,310,108,pens[1]);ln(330,120,310,132,pens[1]);tx('load',340,130,24,pens[1])});
  cell(3,()=>{g.strokeStyle=pens[3];g.lineWidth=4;g.beginPath();g.rect(170,50,150,110);g.stroke();g.fillRect(205,90,16,16);g.fillRect(270,90,16,16);ln(215,138,275,138,pens[3],4);ln(245,50,245,24,pens[3],4);g.beginPath();g.arc(245,20,8,0,7);g.stroke();ln(150,90,170,90,pens[3],4);ln(320,90,340,90,pens[3],4);tx('GERALD, v2',170,208,30,pens[0]);tx('beep',350,70,24,pens[1])});
  cell(4,()=>{tx('∇·E = ρ / ε₀',24,56,32,pens[0]);tx('∇×E = −∂B/∂t',24,104,32,pens[0]);tx('light is just a good idea',24,160,26,pens[2]);g.strokeStyle=pens[1];g.lineWidth=3;g.beginPath();g.arc(420,190,34,0,7);g.stroke();ln(402,184,408,184,pens[1],4);ln(432,184,438,184,pens[1],4);g.beginPath();g.arc(420,198,14,.1,3.04);g.stroke()});
  cell(5,()=>{ln(60,210,220,210,pens[3],4);g.strokeStyle=pens[3];g.lineWidth=4;g.beginPath();g.moveTo(140,40);g.lineTo(170,180);g.lineTo(110,180);g.closePath();g.stroke();ln(110,180,95,205,pens[1],4);ln(170,180,185,205,pens[1],4);g.fillStyle=pens[1];g.beginPath();g.moveTo(140,40);g.lineTo(122,80);g.lineTo(158,80);g.fill();tx('T-minus: soon',230,80,28,pens[0]);tx('(maybe)',280,126,26,pens[3])});
  cell(6,()=>{tx('TODO',30,56,36,pens[1]);tx('[x] make it work',30,110,28,pens[3]);tx('[ ] make it work again',30,148,28,pens[3]);tx('[ ] sleep',30,186,28,pens[3]);tx('[ ] buy milk',30,224,28,pens[3]);g.fillStyle=pens[2];g.beginPath();g.ellipse(410,150,42,28,0,0,7);g.fill();ln(380,130,350,100,pens[3],4);ln(440,130,470,100,pens[3],4);g.fillStyle='#fff';g.beginPath();g.arc(396,146,6,0,7);g.arc(424,146,6,0,7);g.fill();tx('cow',385,214,22,pens[3])});
  cell(7,()=>{tx('x[n] * h[n]',30,56,34,pens[0]);tx('= Σ x[k] h[n−k]',30,104,32,pens[0]);for(let i=0;i<8;i++)ln(60+i*40,200,60+i*40,200-30-((i*37)%60),pens[1],4);ln(40,200,400,200,pens[3],3);tx('stems!',410,200,26,pens[2])})});
 const BOARD_UV=i=>({u0:(i%2)*.5,u1:(i%2)*.5+.5,v1:1-(i/2|0)*.25,v0:1-(i/2|0)*.25-.25});
 /* ---- bubbles for people ---- */
 const bubSpr=()=>{const c=document.createElement('canvas');c.width=512;c.height=144;const s=new T.Sprite(new T.SpriteMaterial({map:Object.assign(new T.CanvasTexture(c),{colorSpace:T.SRGBColorSpace}),fog:false,depthTest:false}));s.scale.set(3.6,1.01,1);s.renderOrder=9;s.userData.c=c;s.visible=false;return s};
 const sayTo=(s,txt)=>{const c=s.userData.c,g=c.getContext('2d');g.clearRect(0,0,512,144);g.fillStyle='rgba(255,255,255,.96)';g.strokeStyle='#15233f';g.lineWidth=4;g.beginPath();g.roundRect(4,4,504,122,18);g.fill();g.stroke();g.fillStyle='#15233f';g.font='600 25px "Public Sans",Arial';g.textAlign='left';g.textBaseline='top';const w=txt.split(' ');let ln='',y=14;const L=[];for(const q of w){if(g.measureText(ln+' '+q).width>470){L.push(ln);ln=q}else ln=(ln?ln+' ':'')+q}L.push(ln);for(const l of L.slice(0,3)){g.fillText(l,16,y);y+=36}s.material.map.needsUpdate=true;s.visible=true};
 /* ================= per-level builder state ================= */
 const mkB=n=>({n,y:n*LH,G:new Geo(),GL:new Geo(),segs:[],plates:[],boards:[],cells:[],trig:[],npcs:[],anim:[],lamps:[],pend:[],ex:[]});
 const WH_=LH-.28;
 /* wall with door gaps: o.gaps [[a,b]] distances from the start, o.glass, o.c colour, o.solid=false for no collision */
 const wall=(B,x0,z0,x1,z1,o={})=>{const L=Math.hypot(x1-x0,z1-z0);if(L<.05)return;const ux=(x1-x0)/L,uz=(z1-z0)/L,rot=Math.atan2(uz,ux),y=B.y,c=o.c||WHT,H=o.h||WH_,dh=2.35,gaps=(o.gaps||[]).slice().sort((p,q)=>p[0]-q[0]),th=.16;
  const solid=(a,b)=>{if(b-a<.03)return;const m=(a+b)/2,cx=x0+ux*m,cz=z0+uz*m;if(o.glass){bx(B.G,cx,y,cz,b-a,.9,th,c,rot);bx(B.G,cx,y+3.75,cz,b-a,H-3.75,th,c,rot);const nx=uz,nz=-ux;B.GL.quad([cx-ux*(b-a)/2,y+.9,cz-uz*(b-a)/2],[cx-ux*(b-a)/2,y+3.75,cz-uz*(b-a)/2],[cx+ux*(b-a)/2,y+3.75,cz+uz*(b-a)/2],[cx+ux*(b-a)/2,y+.9,cz+uz*(b-a)/2],[nx,0,nz],CC('#cfe2ec'))}else bx(B.G,cx,y,cz,b-a,H,th,c,rot);
   if(o.solid!==false)B.segs.push([x0+ux*a,z0+uz*a,x0+ux*b,z0+uz*b])};
  let p=0;for(const[a,b]of gaps){solid(p,a);const m=(a+b)/2,cx=x0+ux*m,cz=z0+uz*m;bx(B.G,cx,y+dh,cz,b-a,H-dh,th,c,rot);for(const e of[a,b])bx(B.G,x0+ux*e,y,z0+uz*e,.1,dh,th+.06,o.frame||WOODD,rot);p=b}solid(p,L)};
 const plateAt=(B,t,x,y,z,nx,nz,w,bg='#15233f',fg='#fff')=>B.plates.push({t,x,y:B.y+y,z,nx,nz,w,bg,fg});
 const board=(B,i,x,y,z,nx,nz,w=2.4)=>B.boards.push({i,x,y:B.y+y,z,nx,nz,w});
 /* furniture */
 const desk=(B,x,z,rot=0,w=1.5,d=.75,c=WOODL)=>{bx(B.G,x,B.y+.72,z,w,.05,d,c,rot);const s=Math.sin(rot),co=Math.cos(rot);for(const[a,b]of[[-1,-1],[1,-1],[-1,1],[1,1]])bx(B.G,x+(a*(w/2-.05))*co-(b*(d/2-.05))*s,B.y,z+(a*(w/2-.05))*s+(b*(d/2-.05))*co,.05,.72,.05,STL)};
 const chair=(B,x,z,rot=0,c='#3d4a57')=>{const s=Math.sin(rot),co=Math.cos(rot);bx(B.G,x,B.y+.42,z,.42,.05,.42,c,rot);bx(B.G,x-.2*co,B.y+.45,z-.2*s,.05,.5,.4,c,rot);bx(B.G,x,B.y,z,.06,.42,.06,STL)};
 const screen=(B,x,y,z,w,h,rot,c='#10202c')=>{bx(B.G,x,B.y+y,z,w+.06,h+.06,.05,BLK,rot);bx(B.GE,x,B.y+y+.03,z,w,h,.06,c,rot)};
 const plant=(B,x,z,s=1)=>{cy(B.G,x,B.y,z,.28*s,.22*s,.5*s,'#8a5a3a',8);cy(B.G,x,B.y+.5*s,z,.42*s,.05,.9*s,'#3f7a3a',7);cy(B.G,x,B.y+.9*s,z,.3*s,.05,.7*s,'#5c9a4a',7)};
 const shelf=(B,x,z,w,rot=0,tall=2.0)=>{bx(B.G,x,B.y,z,w,tall,.4,WOODD,rot);const s=Math.sin(rot),co=Math.cos(rot);for(let k=0;k<5;k++)for(let q=0;q<Math.floor(w/.25);q++)if((q+k)%3)bx(B.G,x+(-w/2+.15+q*.25)*co-.19*s*0,B.y+.2+k*.38,z+(-w/2+.15+q*.25)*s,.18,.28,.3,['#8a1f24','#1b3a73','#2f7a3c','#c9a24a','#e8e2d0'][(q+k)%5],rot)};
 const round=(B,x,z,n=4)=>{cy(B.G,x,B.y+.72,z,.7,.7,.05,WOODL,14);cy(B.G,x,B.y,z,.06,.06,.72,STL,6);for(let k=0;k<n;k++){const a=k/n*PI*2+.4;chair(B,x+Math.cos(a)*1.0,z+Math.sin(a)*1.0,a+PI/2)}};
 const printer=(B,x,z,rot=0,c='#d8d8d8')=>{desk(B,x,z,rot,1.2,.8,'#d9d5c8');const y=B.y+.77;bx(B.G,x,y,z,.5,.04,.5,BLK,rot);bx(B.G,x-.22,y,z-.22,.04,.55,.04,c,rot);bx(B.G,x+.22,y,z-.22,.04,.55,.04,c,rot);bx(B.G,x-.22,y,z+.22,.04,.55,.04,c,rot);bx(B.G,x+.22,y,z+.22,.04,.55,.04,c,rot);bx(B.G,x,y+.55,z,.5,.04,.5,c,rot);bx(B.G,x,y+.28,z,.46,.03,.03,STL,rot);bx(B.G,x+.38,y,z,.18,.1,.28,'#2f6fb0',rot)};
 const laserBox=(B,x,z,rot=0)=>{bx(B.G,x,B.y,z,1.2,.9,.8,'#d4d6d8',rot);bx(B.G,x,B.y+.9,z,1.2,.12,.8,'#444a50',rot);bx(B.G,x,B.y+1.02,z,1.0,.04,.6,'#b84a2c',rot)};
 const machine=(B,x,z,rot,c='#2f6e5a')=>{bx(B.G,x,B.y,z,1.1,1.1,.9,c,rot);bx(B.G,x,B.y+1.1,z,.8,.35,.7,'#cfd3d6',rot);cy(B.G,x+.1,B.y+1.45,z,.07,.07,.6,STLL,6);bx(B.G,x+.5,B.y+.5,z,.05,.35,.5,BLK,rot)};
 const solder=(B,x,z,rot=0)=>{desk(B,x,z,rot,1.4,.7,'#bfc4c7');screen(B,x,.95,z-.2,.45,.3,0,'#173a4a');bx(B.G,x+.4,B.y+.77,z+.1,.16,.12,.2,'#a22',rot);bx(B.G,x-.4,B.y+.77,z+.1,.2,.05,.12,'#2d7',rot)};
 /* ---- race car, rocket, drone, solar car, robot arm, printer demo: models of my own design ---- */
 const raceCar=(G,x,y,z,rot=0)=>{const c=Math.cos(rot),s=Math.sin(rot),P=(u,v,q,w,h,d,col)=>bx(G,x+u*c-q*s,y+v,z+u*s+q*c,w,h,d,col,rot);P(0,.14,0,2.3,.28,.58,'#bf5700');P(.5,.3,0,.9,.22,.5,'#a24a00');P(-.6,.28,0,.45,.2,.46,'#8a3d00');P(-1.55,.12,0,.35,.08,1.1,'#f2f2f2');P(-1.7,.28,0,.05,.35,1.2,'#f2f2f2');P(1.45,.05,0,.25,.06,1.2,'#f2f2f2');P(1.7,.3,0,.05,.4,1.25,'#f2f2f2');P(.15,.52,0,.1,.5,.1,'#222');
  for(const[a,b]of[[-.95,-.62],[-.95,.62],[.95,-.62],[.95,.62]])cyl(G,x+a*c-b*s,y,z+a*s+b*c,.27,.27,.22,CC('#1b1b1d'),10)};
 const rocketModel=(G,x,y,z,s=1)=>{cyl(G,x,y+.2*s,z,.28*s,.28*s,3.0*s,CC('#f1f1ee'),12);cyl(G,x,y+1.2*s,z,.285*s,.285*s,.35*s,CC('#bf5700'),12);cyl(G,x,y+3.2*s,z,.28*s,.02,.9*s,CC('#bf5700'),12);for(let k=0;k<4;k++){const a=k*PI/2;const fx=x+Math.cos(a)*.42*s,fz=z+Math.sin(a)*.42*s;bx(G,fx,y+.2*s,fz,.5*s,.7*s,.05,'#333',a)};cyl(G,x,y,z,.18*s,.28*s,.25*s,CC('#555'),10)};
 const solarCar=(G,x,y,z,rot=0)=>{const c=Math.cos(rot),s=Math.sin(rot),P=(u,v,q,w,h,d,col)=>bx(G,x+u*c-q*s,y+v,z+u*s+q*c,w,h,d,col,rot);P(0,.22,0,3.6,.08,1.7,'#102a52');P(0,.3,0,3.4,.03,1.55,'#16408a');P(.4,.34,0,.7,.28,.5,'#e8e2d0');for(const[a,b]of[[-1.1,-.78],[-1.1,.78],[1.2,0]])cyl(G,x+a*c-b*s,y,z+a*s+b*c,.22,.22,.12,CC('#1b1b1d'),8)};
 /* animated pieces return objects added to B.anim; they sit in B.dyn group built from small Geo meshes */
 const dynMesh=(G,B)=>{const m=new T.Mesh(G.build(),new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide}));B.dyn.add(m);return m};
 const tag=(B,x,z,t,y=2.4,w=1.9,bg='#15233f')=>plateAt(B,t,x,y,z,0,1,w,bg);
 /* ================= room plan ================= */
 const ROWS={NA:{z0:-19,z1:-10,d:'z1',g:1},NB:{z0:-36,z1:-22.4,d:'z1',g:0},SA:{z0:10,z1:19,d:'z0',g:1},SB:{z0:22.4,z1:34,d:'z0',g:0}};
 const MSG={o:'Offices. Doors open, mostly.',c:'A flexible classroom: movable tables, glass boards.',l:'A research lab. Please knock.',s:'Student services. They know where everything is.',m:'A team meeting room with glass writing surfaces.',i:'Innovation space: sticky notes are the building material.',b:'Learning center: round tables, tutors, quiet.',y:'The engineering library. Quiet voices, loud books.',p:'Power lab: big iron, very polite voltage.',r:'Robotics lab: the arms are friendly.',n:'The network operations center. Many screens, one coffee.',f:'The Mulva foyer. Donor names, comfy chairs.',x:'Closed to the public.'};
 const parse=s=>{const m=/^(\w):([^#]+)(?:#(.+))?$/.exec(s);return{t:m[1],name:m[2],num:m[3]||null}};
 const mkRow=(row,spec)=>spec.map(([x0,x1,s])=>({...ROWS[row],row,x0,x1,...parse(s)}));
 const auto=(row,xs,names)=>{const sp=[];for(let i=0;i<xs.length-1;i++)sp.push([xs[i],xs[i+1],names[i%names.length]]);return sp};
 const merge=sp=>{const o=[];for(const s of sp){const p=o[o.length-1];if(p&&p[2]===s[2]&&!/#/.test(s[2])&&p[1]===s[0]&&/^[ybnli]:/.test(s[2])&&s[1]-p[0]<=33)p[1]=s[1];else o.push(s.slice())}return o};
 const XA=[-32,-24,-16,-8,0,8,16,24,32,40],XB=[-40,-32,-24,-16,-8,0,8,16,24,32,40],XSA=[-40,-30,-20,-10,0,10,20,30],XSB=[-40,-30,-20,-10,0,10,20,30,40];
 const G_=(a,b)=>auto('x',a,b);
 const PLAN={
  2:{NA:G_(XA,['s:STUDENT SERVICES','s:CAREER SERVICES','s:ACADEMIC ADVISING','m:TEAM ROOM','o:ADVISING OFFICES','o:ADVISING OFFICES','m:STUDENT ORG ROOM','m:TEAM ROOM','o:ECE OFFICES']),NB:G_(XB,['i:TEXAS INNOVATION CENTER#2.518','i:TEXAS INNOVATION CENTER','i:INNOVATION STUDIO','m:TEAM ROOM','c:FLEX CLASSROOM','c:FLEX CLASSROOM','m:NORTH TOWER MEETING ROOM#2.610','m:TEAM ROOM','l:RESEARCH LAB','l:RESEARCH LAB']),SA:G_(XSA,['b:ANWAR FAMILY LEARNING CENTER','b:ANWAR FAMILY LEARNING CENTER','b:TUTORING','m:TEAM ROOM','m:TEAM ROOM','o:ECE OFFICES','o:ECE OFFICES']),SB:G_(XSB,['y:MCKINNEY ENGINEERING LIBRARY','y:MCKINNEY ENGINEERING LIBRARY','y:MCKINNEY ENGINEERING LIBRARY','y:MCKINNEY ENGINEERING LIBRARY','m:TEAM ROOM','m:TEAM ROOM','o:ECE OFFICES','m:SOUTH TOWER MEETING ROOM#2.850'])},
  3:{NA:G_(XA,['l:ECE CAPSTONE LAB','l:ECE CAPSTONE LAB','l:ECE CAPSTONE LAB','m:TEAM ROOM','m:TEAM ROOM','o:OFFICES','o:OFFICES','o:OFFICES','m:TEAM ROOM']),NB:G_(XB,['c:FLEX CLASSROOM','c:FLEX CLASSROOM','c:FLEX CLASSROOM','l:RESEARCH LAB','l:RESEARCH LAB','l:RESEARCH LAB','l:RESEARCH LAB','l:RESEARCH LAB','o:OFFICES','o:OFFICES']),SA:G_(XSA,['l:TEXAS INSTRUMENTS LAB','l:TEXAS INSTRUMENTS LAB','l:TEXAS INSTRUMENTS LAB','l:TEXAS INSTRUMENTS LAB','m:TEAM ROOM','m:TEAM ROOM','o:OFFICES']),SB:G_(XSB,['l:ECE RESEARCH NEIGHBORHOOD','l:ECE RESEARCH NEIGHBORHOOD','l:ECE RESEARCH NEIGHBORHOOD','l:ECE RESEARCH NEIGHBORHOOD','o:OFFICES','o:OFFICES','o:OFFICES','o:OFFICES'])},
  4:{NA:G_(XA,['m:TEAM ROOM','m:TEAM ROOM','o:FACULTY OFFICES','o:FACULTY OFFICES','o:FACULTY OFFICES','o:FACULTY OFFICES','o:FACULTY OFFICES','m:TEAM ROOM','m:TEAM ROOM']),NB:G_(XB,['l:RESEARCH LAB','l:RESEARCH LAB','l:RESEARCH LAB','l:RESEARCH LAB','o:FACULTY OFFICES','o:FACULTY OFFICES','o:FACULTY OFFICES','l:RESEARCH LAB','l:RESEARCH LAB','l:RESEARCH LAB']),SA:G_(XSA,['m:TEAM ROOM','m:TEAM ROOM','m:TEAM ROOM','o:ECE OFFICES','o:ECE OFFICES','o:ECE OFFICES','m:TEAM ROOM']),SB:G_(XSB,['l:ECE RESEARCH NEIGHBORHOOD','l:ECE RESEARCH NEIGHBORHOOD','l:ECE RESEARCH NEIGHBORHOOD','l:ECE RESEARCH NEIGHBORHOOD','o:OFFICES','o:OFFICES','o:OFFICES','o:OFFICES'])},
  5:{NA:G_(XA,['l:RESEARCH LAB','l:RESEARCH LAB','l:RESEARCH LAB','m:TEAM ROOM','o:OFFICES','o:OFFICES','o:OFFICES','m:TEAM ROOM','m:TEAM ROOM']),NB:[...G_(XB.slice(0,8),['l:RESEARCH LAB']),[16,24,'l:RESEARCH LAB#5.636'],[24,32,'l:RESEARCH LAB#5.646'],[32,40,'l:RESEARCH LAB#5.648']],SA:G_(XSA,['o:ECE OFFICES','o:ECE OFFICES','o:ECE OFFICES','m:TEAM ROOM','m:TEAM ROOM','m:TEAM ROOM','o:ECE OFFICES']),SB:[[-40,-30,'l:ECE RESEARCH NEIGHBORHOOD'],[-30,-20,'l:ECE RESEARCH NEIGHBORHOOD'],[-20,-10,'l:ECE RESEARCH NEIGHBORHOOD'],[-10,0,'l:ECE RESEARCH NEIGHBORHOOD'],[0,10,'l:ECE RESEARCH NEIGHBORHOOD'],[10,20,'l:ECE LAB#5.858'],[20,30,'l:ECE LAB#5.880'],[30,40,'l:ECE LAB#5.888']]},
  6:{NA:G_(XA,['o:OFFICES','o:OFFICES','o:OFFICES','m:TEAM ROOM','m:TEAM ROOM','o:OFFICES','o:OFFICES','o:OFFICES','m:TEAM ROOM']),NB:G_(XB,['l:RESEARCH LAB','l:RESEARCH LAB','l:RESEARCH LAB','l:RESEARCH LAB','l:RESEARCH LAB','l:RESEARCH LAB','l:RESEARCH LAB','l:RESEARCH LAB','l:RESEARCH LAB','l:RESEARCH LAB']),SA:G_(XSA,['m:TEAM ROOM','o:ECE OFFICES','o:ECE OFFICES','o:ECE OFFICES','m:TEAM ROOM','m:TEAM ROOM','o:ECE OFFICES']),SB:G_(XSB,['p:POWER AND ENERGY LAB','p:POWER AND ENERGY LAB','p:POWER AND ENERGY LAB','l:ECE RESEARCH NEIGHBORHOOD','l:ECE RESEARCH NEIGHBORHOOD','l:ECE RESEARCH NEIGHBORHOOD','l:ECE RESEARCH NEIGHBORHOOD','o:OFFICES'])},
  7:{NA:G_(XA,['m:TEAM ROOM','o:OFFICES','o:OFFICES','o:OFFICES','o:OFFICES','m:TEAM ROOM','m:TEAM ROOM','o:OFFICES','o:OFFICES']),NB:G_(XB,['r:ROBOTICS LAB','r:ROBOTICS LAB','r:ROBOTICS LAB','r:ROBOTICS LAB','l:RESEARCH LAB','l:RESEARCH LAB','l:RESEARCH LAB','l:RESEARCH LAB','o:OFFICES','o:OFFICES']),SA:G_(XSA,['o:ECE OFFICES','o:ECE OFFICES','m:TEAM ROOM','m:TEAM ROOM','m:TEAM ROOM','o:ECE OFFICES','o:ECE OFFICES']),SB:G_(XSB,['l:ECE RESEARCH NEIGHBORHOOD','l:ECE RESEARCH NEIGHBORHOOD','l:ECE RESEARCH NEIGHBORHOOD','l:ECE RESEARCH NEIGHBORHOOD','l:ECE RESEARCH NEIGHBORHOOD','l:ECE RESEARCH NEIGHBORHOOD','o:OFFICES','o:OFFICES'])},
  8:{NA:G_(XA,['m:TEAM ROOM','m:TEAM ROOM','o:OFFICES','o:OFFICES','o:OFFICES','o:OFFICES','m:TEAM ROOM','m:TEAM ROOM','o:OFFICES']),NB:G_(XB,['n:NETWORK OPERATIONS CENTER','n:NETWORK OPERATIONS CENTER','n:NETWORK OPERATIONS CENTER','n:NETWORK OPERATIONS CENTER','l:RESEARCH LAB','l:RESEARCH LAB','l:RESEARCH LAB','l:RESEARCH LAB','o:OFFICES','o:OFFICES']),SA:G_(XSA,['o:ECE OFFICES','o:ECE OFFICES','o:ECE OFFICES','m:TEAM ROOM','m:TEAM ROOM','o:ECE OFFICES','o:ECE OFFICES']),SB:G_(XSB,['l:ECE RESEARCH NEIGHBORHOOD','l:ECE RESEARCH NEIGHBORHOOD','l:ECE RESEARCH NEIGHBORHOOD','l:ECE RESEARCH NEIGHBORHOOD','o:OFFICES','o:OFFICES','o:OFFICES','o:OFFICES'])},
  9:{NA:G_(XA,['o:FACULTY OFFICES','o:FACULTY OFFICES','o:FACULTY OFFICES','o:FACULTY OFFICES','m:TEAM ROOM','m:TEAM ROOM','o:FACULTY OFFICES','o:FACULTY OFFICES','o:FACULTY OFFICES']),NB:G_(XB,['o:FACULTY OFFICES','o:FACULTY OFFICES','o:FACULTY OFFICES','o:FACULTY OFFICES','m:DEPARTMENT CONFERENCE ROOM','m:DEPARTMENT CONFERENCE ROOM','o:FACULTY OFFICES','o:FACULTY OFFICES','o:FACULTY OFFICES','o:FACULTY OFFICES']),SA:G_(XSA,['o:ECE DEPARTMENT SUITE','o:ECE DEPARTMENT SUITE','o:ECE DEPARTMENT SUITE','o:ECE OFFICES','o:ECE OFFICES','m:TEAM ROOM','m:TEAM ROOM']),SB:G_(XSB,['o:ECE OFFICES','o:ECE OFFICES','o:ECE OFFICES','o:ECE OFFICES','o:ECE OFFICES','o:ECE OFFICES','o:ECE OFFICES','o:ECE OFFICES'])}};
 /* ground and first floor are hand-placed (real room numbers from ROOMS.EER) */
 const SQ=(x0,s,list)=>{let x=x0;return list.map(([w,n])=>{const o=[x,x+w,n];x+=w;return o})};
 PLAN[0]={NA:SQ(-32,0,[[6.5,'l:ELECTRONICS TEST LAB'],[6.5,'m:TEAM ROOM'],[6.5,'m:TEAM ROOM'],[6.5,'o:PROJECT STAFF']]),NB:SQ(-40,0,[[8,'o:STAFF OFFICES'],[8,'l:RESEARCH LAB'],[8,'l:RESEARCH LAB'],[10,'l:LOW-VIBRATION LAB']]),
  SA:[[-15,-7,'c:FLEX CLASSROOM#0.706'],[-7,1,'c:FLEX CLASSROOM#0.708'],[23,30,'o:CAFE KITCHEN']],SB:[[-15,-5,'l:STAGE AND PROJECTION SUPPORT'],[-5,5,'o:BUILDING SERVICES'],[5,12,'o:MAIL ROOM'],[12,21,'c:FLEX CLASSROOM#0.810'],[21,30,'c:FLEX CLASSROOM#0.818'],[30,40,'o:STORAGE']]};
 PLAN[1]={NA:SQ(-32,0,[[6.5,'c:CLASSROOM#1.504'],[6.5,'c:CLASSROOM#1.508'],[6.5,'c:CLASSROOM#1.512'],[6.5,'c:CLASSROOM#1.516']]),NB:[[-40,-32,'o:STAFF OFFICES'],[-32,-25.5,'c:CLASSROOM#1.518'],[-25.5,-19,'c:CLASSROOM#1.522'],[-19,-12.5,'c:CLASSROOM#1.524'],[-12.5,-6,'c:CLASSROOM#1.528']],
  SA:[[-15,-3,'f:MULVA FOYER'],[-3,5,'m:MULVA CONFERENCE ROOM A'],[5,13,'m:MULVA CONFERENCE ROOM B'],[13,21,'c:FLEX CLASSROOM#1.806'],[21,30,'c:FLEX CLASSROOM#1.810']],SB:[[-15,12,'s:STUDENT ORGANIZATION CENTER'],[12,21,'c:FLEX CLASSROOM#1.826'],[21,30,'c:FLEX CLASSROOM#1.828'],[30,40,'o:OFFICES']]};
 const roomsOf=n=>{const P=PLAN[n];const o=[];for(const row of['NA','NB','SA','SB'])if(P[row])o.push(...mkRow(row,merge(P[row])));return o};
 /* ================= furnishing by room type ================= */
 const furn=(B,r)=>{const W=r.x1-r.x0,D=r.z1-r.z0,cx=(r.x0+r.x1)/2,sg=r.d==='z1'?-1:1,zd=r.d==='z1'?r.z1:r.z0,at=f=>zd+sg*f,t=r.t,bz=at(D-.12),H=LH;
  const wb=(i,x,w)=>board(B,i,x,1.9,at(D-.17),0,-sg,w);
  if(t==='o'){const n=Math.max(1,Math.floor(W/3.6));for(let i=0;i<n;i++){const x=r.x0+W*(i+.5)/n;desk(B,x,at(D-1),0,1.6,.75);chair(B,x,at(D-1.8),sg>0?0:PI);bx(B.G,x+.5,B.y+.77,at(D-1),.4,.02,.3,'#e8e2d0');screen(B,x,.85,at(D-.8),.5,.32,0)}shelf(B,r.x0+.5,at(D-.3),Math.min(1.8,W-1),0,1.6);plant(B,r.x1-.5,at(D-.5));wb(((r.x0*3|0)&1)?6:4,cx+.9,1.3)}
  else if(t==='c'){const rows=Math.max(1,Math.floor((D-3.4)/1.5)),cols=Math.max(1,Math.floor((W-1.2)/1.9));for(let a=0;a<rows;a++)for(let b=0;b<cols;b++){const x=r.x0+W*(b+.5)/cols,z=at(2.6+a*1.5);desk(B,x,z,0,1.5,.65);chair(B,x-.35,z-sg*.7,0);chair(B,x+.35,z-sg*.7,0)}wb(((r.x0+r.z0)|0)&7,cx,Math.min(3.2,W-.6));screen(B,cx+Math.min(1.6,W/2-.6),1.6,at(D-.2),.9,.5,0,'#0b3a5c');plant(B,r.x0+.5,at(.6))}
  else if(t==='l'||t==='r'||t==='p'){const n=Math.max(1,Math.floor((D-2)/2.6));for(let a=0;a<n;a++){const z=at(2+a*2.6);bx(B.G,cx,B.y,z,Math.max(2,W-2),.9,.9,'#cfd2d4',0);bx(B.G,cx,B.y+.9,z,Math.max(2,W-2),.05,1.0,'#202428',0);for(let k=0;k<Math.floor((W-2)/1.1);k++){const x=r.x0+1.4+k*1.1;if(t==='p')bx(B.G,x,B.y+.95,z,.7,.7,.5,(k+a)%2?'#6d7a83':'#8a2e2e',0);else bx(B.G,x,B.y+.95,z,.4+((k*7)%3)*.1,.3+((k*5)%4)*.08,.4,['#2f6fb0','#d8d8d8','#3a7d44','#e0b040'][(k+a)%4],0);if(k%3===0)screen(B,x,1.25,z-.2,.5,.3,0,'#173a4a')}}
   if(t==='r'){const x=r.x1-1.8,z=at(D-1.8);bx(B.G,x,B.y,z,1,.3,1,STL);cy(B.G,x,B.y+.3,z,.18,.18,.9,STLL,8);m3(B.G,[x,B.y+1.2,z],[x+.8,B.y+1.9,z],.1,'#d9a000',5)}
   if(t==='p'){bx(B.G,r.x1-1.6,B.y,at(D-1.5),1.8,2.2,1.2,'#5f6b73');bx(B.G,r.x1-1.6,B.y+2.2,at(D-1.5),1.4,.4,.8,'#cfa000')}
   wb(((r.x0*2)|0)&7,cx,2.6);chair(B,r.x0+.6,at(D-1),0);plant(B,r.x0+.6,at(D-.6))}
  else if(t==='s'||t==='b'){const n=Math.max(1,Math.floor(W/3.3));for(let i=0;i<n;i++)round(B,r.x0+W*(i+.5)/n,at(D*.5),4);if(t==='s')desk(B,cx,at(1),0,Math.min(3,W-1),.8,'#d9d2c0');plant(B,r.x0+.5,at(D-.6),1.1);plant(B,r.x1-.5,at(D-.6),1.1);wb(1,cx,2.6)}
  else if(t==='m'||t==='i'){desk(B,cx,at(D*.5),0,Math.min(W-1.4,4.4),1.2,'#d4c5a8');for(let k=0;k<4;k++){const x=cx-1.4+k*.95;chair(B,x,at(D*.5)-.9,0);chair(B,x,at(D*.5)+.9,PI)}if(t==='i'){for(let k=0;k<8;k++)bx(B.G,r.x0+.8+k*.7,B.y+1.4+((k*3)%3)*.4,bz,.35,.3,.03,['#f6e05e','#f29cc4','#7fd0e8','#a5e08a'][k%4],0);wb(5,cx,2.4);bx(B.G,cx,B.y+.75,at(D*.5),.5,.04,.5,'#bf5700')}else wb(((r.x0*2+r.z0)|0)&7,cx,2.4);plant(B,r.x1-.5,at(.7))}
  else if(t==='y'){const rows=Math.max(1,Math.floor((D-3)/2.2));for(let a=0;a<rows;a++)for(let k=0;k<Math.floor(W/3);k++)shelf(B,r.x0+1.5+k*3,at(D-.6-a*2.2),2.4,0,2.2);desk(B,cx,at(1.5),0,3,.9);for(let k=0;k<3;k++)chair(B,cx-1+k,at(2.3),0)}
  else if(t==='n'){for(let k=0;k<Math.floor(W/1.6);k++)screen(B,r.x0+.8+k*1.6,1.6+((k%2)*.5),bz,1.4,.8,0,k%3?'#12324a':'#4a1d1d');for(let a=0;a<2;a++)for(let k=0;k<Math.floor(W/2.4);k++){desk(B,r.x0+1.2+k*2.4,at(2.2+a*2.2),0,1.5,.7);chair(B,r.x0+1.2+k*2.4,at(1.6+a*2.2),sg>0?PI:0)}}
  else if(t==='f'){for(let k=0;k<3;k++){bx(B.G,r.x0+2+k*3.4,B.y,at(D-1.4),2.2,.45,.9,'#8a3d2e');bx(B.G,r.x0+2+k*3.4,B.y+.45,at(D-1.1),2.2,.5,.2,'#8a3d2e')}bx(B.G,cx,B.y+1.2,bz,Math.min(7,W-1),1.1,.05,'#8f6b3a');plateAt(B,'MULVA CONFERENCE CENTER',cx,B.y*0+2.1,bz+(-sg)*.06,0,-sg,Math.min(5,W-1),'#6b2f22','#f4e9cf');plant(B,r.x0+.6,at(.8),1.2)}
 };
 /* build one room: walls, plates, furniture, a cell for the toast */
 const buildRoom=(B,r,want)=>{const{x0,x1,z0,z1}=r,zd=r.d==='z1'?z1:z0,zb=r.d==='z1'?z0:z1,out=r.d==='z1'?1:-1,dc=(x0+x1)/2,dw=(x1-x0>9?2.4:1.5),gl=r.g&&'lcmsbiyf'.includes(r.t),big=r.t==='y'||r.t==='n';
  wall(B,x0,zd,x1,zd,{gaps:[[dc-dw/2-x0,dc+dw/2-x0]],glass:gl});if(r.name!=='STAGE AND PROJECTION SUPPORT')wall(B,x0,z0,x0,z1);wall(B,x1,z0,x1,z1);wall(B,x0,zb,x1,zb);
  const hot=want&&r.num&&('EER '+r.num)===want;plateAt(B,r.name,dc,3.35,zd+out*.09,0,out,Math.min(3.6,Math.max(2,x1-x0-.4)),hot?ORG:'#15233f');if(r.num)plateAt(B,'EER '+r.num,dc+dw/2+.75,1.75,zd+out*.09,0,out,1.4,hot?ORG:'#15233f');
  furn(B,r);B.cells.push({x0,x1,z0:Math.min(z0,z1),z1:Math.max(z0,z1),name:r.name+(r.num?'  EER '+r.num:''),msg:MSG[r.t]||'',num:r.num?'EER '+r.num:null,t:r.t});
  if(r.num)B.ex.push({num:r.num,x:dc,z:zd+out*1.2,n:B.n})};
 /* ================= special spaces ================= */
 const zonePlate=(B,t,x,z,y=3.4,w=3.2)=>{plateAt(B,t,x,y,z,0,1,w,'#1d2b34');plateAt(B,t,x,y,z+.02,0,-1,w,'#1d2b34')};
 const toastAt=(B,x0,x1,z0,z1,name,msg)=>B.cells.push({x0,x1,z0,z1,name,msg});
 const act_=(B,x,z,r,label,fn)=>B.trig.push({x,z,r,label,fn});
 /* ---- National Instruments Student Project Center, two storeys on the north side of the atrium ---- */
 const niCenter=(B)=>{const n=B.n,X0=-6,X1=40,Z0=-36,Z1=-10,y=B.y;
  wall(B,X0,Z0,X0,Z1,{gaps:[[13.6,16.6]]});wall(B,X0,Z0,X1,Z0);
  wall(B,X0,Z1,X1,Z1,{glass:true,gaps:[[13,17],[33,37]],frame:STL});
  plateAt(B,'NATIONAL INSTRUMENTS STUDENT PROJECT CENTER',17,3.5,Z1-.12,0,-1,5.6,'#bf5700');plateAt(B,'NATIONAL INSTRUMENTS STUDENT PROJECT CENTER',17,3.5,Z1+.12,0,1,5.6,'#bf5700');
  /* glass writing walls: exposed ducts and conduit overhead (raw concrete, exposed mechanicals) */
  for(let k=0;k<5;k++)bx(B.G,X0+4+k*9,y+3.55,-23,.35,.35,25,'#8d9298');bx(B.G,X0+23,y+3.2,-23,52,.18,.18,'#c9a24a');
  if(n===0){
   /* The Garage */ bx(B.G,1,y,-14.4,6.4,1.1,.7,WOODD);bx(B.G,1,y+1.1,-14.4,6.6,.06,.9,'#d9d2c0');for(let k=0;k<5;k++)shelf(B,-1.2+k*1.5,-35.4,1.4,0,2.3);bx(B.G,5.3,y,-29,.4,2.1,10,WOODD);for(let k=0;k<12;k++)bx(B.G,5.1,y+.4+(k%4)*.5,-33.5+k*.8,.04,.4,.6,['#4a6c8c','#c25a30','#7a9a4a'][k%3]);
   zonePlate(B,'THE GARAGE',1,-16,3.4,2.2);act_(B,1,-12.6,1.8,'E  Borrow a screwdriver',()=>{toast(pk(['The Garage lends tools and gives away small parts, glue, sandpaper and fasteners. Please return the screwdriver.','Tool checked out. The kind staff made you promise to return it. Promise accepted.','Free fasteners! Take only what your project needs. Do not take the bolts that are holding the shelf.']),5);chime([523,659])});
   /* DFAB: filament and resin printers, sewing machines, vinyl press. EER 0.602 A-D */
   zonePlate(B,'DIGITAL FABRICATION  EER 0.602 A-D',14,-13.2,3.4,4.2);
   for(let a=0;a<2;a++)for(let k=0;k<5;k++)if(!(a===0&&k===2))printer(B,9+k*2.2,-17-a*3.6,0);else{desk(B,9+k*2.2,-17,0,1.2,.8);B.demo={x:9+k*2.2,z:-17}}
   for(let k=0;k<3;k++){desk(B,9+k*1.8,-26,0,1.4,.7);bx(B.G,9+k*1.8,y+.77,-26,.4,.3,.35,'#e0d6c0')}bx(B.G,17,y,-26,1.4,1.2,.7,'#6a6f73');
   /* laser lab EER 0.602 E-F: one 120 W and six 80 W cutters behind glass */
   wall(B,8,-36,8,-28,{glass:true});wall(B,20,-36,20,-28,{glass:true});wall(B,8,-28,20,-28,{glass:true,gaps:[[5,7]]});zonePlate(B,'LASER LAB  EER 0.602 E-F',14,-28.2,3.4,4.2);
   for(let k=0;k<7;k++)laserBox(B,9.3+(k%4)*2.8,-34.8+Math.floor(k/4)*2.8,0);
   /* machine shop EER 0.608 and CNC lab EER 0.610 */
   wall(B,22,-36,22,-24,{glass:true,gaps:[[8,10]]});wall(B,22,-24,40,-24,{glass:true,gaps:[[4,6.4],[13,15.4]]});zonePlate(B,'MACHINE SHOP  EER 0.608',27,-24.2,3.4,4);zonePlate(B,'CNC LAB  EER 0.610',36,-24.2,3.4,3.4);
   for(let k=0;k<4;k++)machine(B,24.2+k*1.9,-34.8,0,k%2?'#2f6e5a':'#8a6a2a');for(let k=0;k<3;k++){machine(B,33+k*2,-34.8,0,'#3a5f86')}bx(B.G,36,y,-30,4,.9,1.6,'#c8c8c4');bx(B.G,36,y+.9,-30,3.6,.1,1.4,'#222');
   /* additive manufacturing + project bays: race car, solar car, rocket, drone cage */
   zonePlate(B,'PROJECT BAYS',31,-13.2,3.4,3);raceCar(B.G,25,y+.05,-19,.25);
   bx(B.G,25,y,-19,3,.12,1.7,'#555',.25);solarCar(B.G,36,y+.05,-19.5,-.2);rocketModel(B.G,38.4,y+.1,-13.8,1);bx(B.G,38.4,y,-13.8,1.2,.1,1.2,'#444');
   plateAt(B,'RACE CAR TEAM',25,2.6,-22.6,0,1,2.4,'#bf5700');plateAt(B,'SOLAR CAR TEAM',36,2.6,-22.6,0,1,2.4,'#1d3f8a');
   /* drone cage: four posts and a net, a drone hovering on a tether */
   for(const[a,b]of[[-1,-1],[1,-1],[-1,1],[1,1]])bx(B.G,29.5+a*2.1,y,-15.8+b*1.7,.08,3.4,.08,STL);bx(B.G,29.5,y+3.38,-15.8,4.3,.04,3.5,'#444');   B.drone={x:29.5,z:-15.8,y:y+1.6};
   /* the project bell, rung when a project works. Hangs by the door. */
   bx(B.G,33.5,y,-11.6,.12,2.7,.12,WOODD);bx(B.G,34.4,y+2.55,-11.6,1.8,.12,.12,WOODD);B.bell={x:34.4,y:y+2.5,z:-11.6};act_(B,34.4,-12.4,2,'E  Ring the project bell',()=>B.bellHit&&B.bellHit());
   for(let k=0;k<18;k++){const h=(k+1)/18*LH;bx(B.G,-4.4,y,-21.4-k*.7-.35,3,h-.04,.7,k%2?'#c9c3b4':'#d8d2c2')}bx(B.G,-4.4,y+LH-.02,-35,3,.02,2,'#c9c3b4');
   /* NI internal stair is a ramp zone: handrails */
   wall(B,-2.8,-34,-2.8,-21,{h:1.0,c:STLL,solid:false});
  }else{
   zonePlate(B,'ELECTRONICS  E1 / E2',1,-13.2,3.4,3.6);for(let a=0;a<2;a++)for(let k=0;k<4;k++)solder(B,-1+k*2,-17-a*3,0);
   zonePlate(B,'HEADQUARTERS  EER 1.610',11,-13.2,3.4,3.8);for(let a=0;a<3;a++)for(let k=0;k<2;k++){desk(B,8+k*4.2,-17-a*3.8,0,2.4,1.1,'#d9d2c0');for(let q=0;q<3;q++)chair(B,7+k*4.2+q*1.0,-18-a*3.8,0)}board(B,6,11,2.2,-35.8,0,1,3.4);board(B,2,7.3,2.2,-35.8,0,1,3);board(B,3,14.6,2.2,-35.8,0,1,3);
   zonePlate(B,'ROBOTICS AND AUTOMATION  SIDI',22,-13.2,3.8,4.4);for(let k=0;k<4;k++){desk(B,18+k*2.4,-16,0,2,1);}
   B.arm={x:21.5,z:-24,y:y+.8};bx(B.G,21.5,y,-24,2.2,.8,2.2,'#d0d3d6');bx(B.G,26.6,y,-24,1.6,.8,1.6,'#d0d3d6');B.arm2={x:26.6,z:-24,y:y+.8};
   wall(B,28,-36,40,-36,{solid:false});zonePlate(B,'WOODSHOP',34,-28.2,3.4,2.8);wall(B,28,-28,40,-28,{glass:true,gaps:[[4,6.4]]});for(let k=0;k<3;k++)machine(B,30+k*3,-34.6,0,'#5a6b3a');bx(B.G,35,y,-31,2.4,.9,1.4,WOODL);
   zonePlate(B,'IDEA LAB',34,-13.2,3.4,2.4);for(let a=0;a<2;a++)for(let k=0;k<3;k++){desk(B,31+k*3,-17-a*3.4,0,2,1);chair(B,31+k*3,-18-a*3.4,0)}board(B,5,34,2.1,-27.8,0,1,3.6);for(let k=0;k<10;k++)bx(B.G,30+k*.9,y+1.2+((k*7)%3)*.35,-27.7,.35,.3,.03,['#f6e05e','#f29cc4','#7fd0e8','#a5e08a'][k%4]);
   wall(B,-2.8,-34,-2.8,-21,{h:1.0,c:STLL,solid:false});
  }
  toastAt(B,X0,X1,Z0,Z1,'National Instruments Student Project Center','Two stories, about 23,000 sq ft. Solar cars, satellites, robots, and sensors get built here.');
 };
 /* ---- Mulva Auditorium: 299 raked seats, two storeys tall, entered from the back on level 1, stage on level 0 ---- */
 const MUL={x0:-39.2,x1:-15,z0:10,z1:34,ztop:10.9,zbot:27};
 const mulvaLow=(B)=>{const{x0,x1,z0,z1}=MUL,y=B.y;
  wall(B,x0,z0,x1,z0,{h:LH,c:'#cfc8b6'});wall(B,x0,z0,x0,z1,{h:LH,c:'#cfc8b6'});wall(B,x0,z1,x1,z1,{h:LH,c:'#cfc8b6'});wall(B,x1,z0,x1,z1,{h:LH,c:'#cfc8b6',gaps:[[28-z0,31-z0]]});
  const rows=17,cx=-27.1;for(let k=0;k<rows;k++){const z=MUL.zbot-k*1,h=Math.min(LH,k/(rows-1)*LH*.99+.12);bx(B.G,cx,y,z-.5+0,23.6,h,1,k%2?'#4d5d6b':'#56677a');bx(B.G,cx,y+h-.02,z-.5,23.6,.03,.98,'#657689')}
  bx(B.G,cx,y,30.5,23.6,.12,6.4,'#b69260');bx(B.G,cx,y,MUL.zbot+.3,23.6,.05,.04,STL);
  for(let k=0;k<15;k++)for(let b=0;b<3;b++)for(let s=0;s<7;s++){const row=k+1;if(row>16)continue;const z=MUL.zbot-row*1-.45,h=Math.min(LH,row/(rows-1)*LH*.99+.12),x=cx-5.2+b*5.2+(s-3)*.56;if(row===15&&(s<1||s>5)&&b!==1)continue;bx(B.G,x,y+h,z,.46,.08,.42,'#b5532a');bx(B.G,x,y+h+.08,z-.2,.46,.52,.07,'#b5532a')}
  /* slat wall and stage */
  for(let k=0;k<20;k++)bx(B.G,x0+.25+k*1.2,y,z1-.12,.5,LH,.1,WOODL);bx(B.G,-27,y+.2,31,.6,1.1,.5,WOODD);
  zonePlate(B,'MULVA AUDITORIUM  299 SEATS',cx,z0+.5,3.9,5);
  B.screenMesh=null;B.mulva=true;toastAt(B,x0,x1,z0,z1,'James J. and Miriam B. Mulva Conference Center and Auditorium','The first auditorium in the Cockrell School. 299 seats and no bad nap spots.')};
 const mulvaHigh=(B)=>{const{x0,x1,z0,z1}=MUL;wall(B,x0,z0,x1,z0,{h:LH-.28,c:'#cfc8b6',gaps:[[-27.1-x0-1.4,-27.1-x0+1.4]]});wall(B,x0,z0,x0,z1,{h:LH-.28,c:'#cfc8b6'});wall(B,x0,z1,x1,z1,{h:LH-.28,c:'#cfc8b6'});wall(B,x1,z0,x1,z1,{h:LH-.28,c:'#cfc8b6'});
  for(let k=0;k<20;k++)bx(B.G,x0+.25+k*1.2,B.y,z1-.12,.5,LH-.28,.1,WOODL);for(let k=0;k<6;k++)bx(B.GE,-37.5+k*4.6,B.y+LH-.5,22,.5,.06,16,'#fff3d0')};
 /* ---- cafe and atrium floor ---- */
 const cafe=(B)=>{wall(B,1,19,23,19);bx(B.G,12,B.y,13.3,10.5,1.1,.8,WOODD);bx(B.G,12,B.y+1.1,13.3,10.7,.06,1,'#e9e3d3');bx(B.G,6.5,B.y+1.16,13.3,.8,.5,.5,'#6a6f73');bx(B.G,9.2,B.y+1.16,13.3,1.8,.4,.5,'#d8cfa8');bx(B.GE,12.6,B.y+1.16,13.4,.9,.4,.04,'#fff5d8');
  plateAt(B,'CAFE',12,3.4,10.2,0,-1,3,'#3b2a1a','#f4e9cf');plateAt(B,'COFFEE   TEA   BYTES OF CAKE',16.5,2.5,13.95,0,-1,3.6,'#3b2a1a','#f4e9cf');
  for(let k=0;k<7;k++)round(B,3+k*3.1,k%2?3.9:2.1,3);for(let k=0;k<3;k++)bx(B.G,6.5+k*3.6,B.y,8.9,2.4,.5,.6,WOODD);
  act_(B,12,8.4,2.6,'E  Order a cafe snack',()=>{toast(pk(['One Byte of Cake, please. Eight crumbs make a byte.','The barista says the coffee is hot and the pastry is hotter. The pastry is not hot. It is a pastry.','Your order is a regular iced coffee. It has ice. It has coffee. It is regular.','You get a very small cookie shaped like a gear. Delicious, structurally.']),5);chime([523,659,784])});
  for(let k=0;k<3;k++){const x=24.8+k*1.3;bx(B.G,x,B.y,9.5,1.1,1.95,.8,['#a3262a','#2f5da8','#2f7a4a'][k]);bx(B.GE,x,B.y+.6,9.08,.8,1.2,.03,'#d9efff');for(let q=0;q<4;q++)bx(B.G,x-.3+q*.2,B.y+.9+(q%2)*.4,9.05,.12,.12,.02,['#e87722','#f2c94c','#6fbf73','#d95f5f'][q])}
  plateAt(B,'SNACKS',26.4,2.35,9.06,0,-1,2,'#a3262a');act_(B,26.4,8.0,2.4,'E  Buy a snack',()=>{toast(pick(['The machine hums, thinks about it, and drops a bag of chips. Nobody has ever seen it do that fast.','Snack acquired. The coil spun exactly one extra half-turn. You got two. Do not tell anyone.','You pressed B4. It gave you B4. Stable and honest. A great machine.']),5);chime([523,659])});
  toastAt(B,1,23,10,19,'Cafe','Coffee, tea, and baked goods for people who owe code to somebody.')};
 /* ---- level 4 terraces, level 3 E-Loft ---- */
 const terraces=(B)=>{for(const s of[1,-1]){const x=s*33.5,y=B.y;bx(B.G,x,y-.35,0,7,.35,12,'#b9b4a6');bx(B.G,x,y,0,6.8,.04,11.8,'#c8c4b8');for(let k=0;k<5;k++){bx(B.G,s*(31.8+k*1.2),y,-4.8,.7,.55,1.2,WOODL);bx(B.G,s*(31.8+k*1.2),y,4.8,.7,.55,1.2,WOODL)}cy(B.G,s*35.8,y,0,1,1,.45,'#7d7a70',10);cy(B.G,s*35.8,y+.45,0,.8,.8,.12,'#3f7a3a',10);cy(B.G,s*35.8,y+.55,0,.5,.05,1.4,'#4f8f3f',8);
   for(let k=0;k<3;k++)plant(B,s*(37)+0,-4+k*4,1.2);zonePlate(B,s>0?'TILLERSON TERRACE  EAST':'TILLERSON TERRACE  WEST',s*(30.2),0,3.4,3.4);toastAt(B,s>0?30:-37,s>0?37:-30,-6,6,s>0?'Tillerson Terrace, east':'Tillerson Terrace, west',s>0?'Outdoors on level 4. The creek is below you somewhere.':'Outdoors on level 4. The stadium is out there to the west.')}};
 const loft=(B)=>{const y=B.y;bx(B.G,23,y-.3,-3.9,13,.3,3.8,WOODD);bx(B.G,23,y,-3.9,12.8,.04,3.6,WOODL);for(let k=0;k<4;k++){bx(B.G,18.5+k*3,y,-3.4,2.2,.45,.9,'#2f6a5a');bx(B.G,18.5+k*3,y+.45,-3.0,2.2,.5,.2,'#2f6a5a')}for(let k=0;k<3;k++)round(B,19.5+k*3.6,-5,2);plateAt(B,'MUNDKUR E-LOFT',23,3.0,-2.1,0,1,3.4,WOODD,'#f4e9cf');B.loftSeg=[[16.5,-2.1,29.5,-2.1],[16.5,-6,16.5,-2.1],[29.5,-6,29.5,-2.1]];for(const s of B.loftSeg)B.segs.push(s);toastAt(B,16.5,29.5,-6,-2.1,'Mundkur E-Loft','A lounge in the atrium. The view is toward Waller Creek, and the sofa is a trap for deadlines.')};
 /* ---- common stuff for every level: elevator kiosk, level sign, benches ---- */
 const common=(B)=>{const n=B.n,y=B.y,gal=n===0?7.6:8.2;
  for(const s of[-1,1]){const x=s*36,zk=s*11.2;bx(B.G,x,y,zk,3.2,2.9,.7,'#8c9196');for(const q of[-.7,.7])bx(B.G,x+q,y,zk-s*.37,1.1,2.3,.04,'#5c6166');bx(B.GE,x,y+2.4,zk-s*.4,.8,.3,.04,'#ff9a30');plateAt(B,'ELEVATORS  STAIRS',x,3.5,zk-s*.37,0,-s,2.8,'#1d2b34');plateAt(B,n===0?'LEVEL 0':'LEVEL '+n,x,3.05,zk-s*.37,0,-s,1.5,ORG);
   act_(B,x,s*8.2,2.2,'E  Elevator and stairs',()=>RT.core())}
  plateAt(B,'LEVEL '+n,0,3.3,-9.88,0,1,3,ORG);plateAt(B,'LEVEL '+n,0,3.3,9.88,0,-1,3,ORG);
  for(const x of[-26,-12,4,18,34]){bx(B.G,x,y,-8.3,1.8,.45,.5,WOODD);bx(B.G,x+.6,y,8.3,1.8,.45,.5,WOODD);plant(B,x+1.3,-8.6,1.1);plant(B,x-.6,8.6,1.1)}
  if(n>0){plateAt(B,'EER  LEVEL '+n,-38.7,2.6,-8,1,0,2.2,'#1d2b34')}
 };
 /* ================= static shell: slabs, atrium, roof, stair, bridges ================= */
 const BR=[{n:2,x:-22,name:'SKYBRIDGE  STUDENT SERVICES'},{n:4,x:2,name:'ATRIUM BRIDGE'},{n:5,x:-26,name:'WEST BRIDGE'},{n:6,x:24,name:'EAST BRIDGE'},{n:7,x:-26,name:'WEST BRIDGE  UPPER'}];
 const PER=[[-40,-36,-40,-6],[-40,-36,-25,-36],[-25,-36,-25,-60],[-25,-60,36,-60],[36,-60,36,-36],[36,-36,40,-36],[40,-36,40,-6],[-40,6,-40,34],[-40,34,40,34],[40,34,40,6],[-25,-36,36,-36]];
 const RECT=(G,x0,x1,z0,z1,y,top,bot)=>{if(top)G.quad([x0,y,z0],[x0,y,z1],[x1,y,z1],[x1,y,z0],UP,top);if(bot){G.quad([x0,y-.35,z0],[x1,y-.35,z0],[x1,y-.35,z1],[x0,y-.35,z1],[0,-1,0],bot);if(top)for(const[a,b,c,d]of[[x0,z0,x1,z0],[x1,z0,x1,z1],[x1,z1,x0,z1],[x0,z1,x0,z0]])G.quad([a,y-.35,b],[a,y,b],[c,y,d],[c,y-.35,d],[0,0,1],bot)}};
 const railLine=(S,n,x0,z0,x1,z1,gaps,glass=true)=>{const L=Math.hypot(x1-x0,z1-z0),ux=(x1-x0)/L,uz=(z1-z0)/L,y=n*LH,nx=uz,nz=-ux;gaps=gaps.slice().sort((a,b)=>a[0]-b[0]);const piece=(a,b)=>{if(b-a<.05)return;const m=(a+b)/2,cx=x0+ux*m,cz=z0+uz*m,rot=Math.atan2(uz,ux);bx(S.G,cx,y+1.02,cz,b-a,.07,.09,STLL,rot);bx(S.G,cx,y-.3,cz,b-a,.3,.22,WHT,rot);if(glass)S.GL.quad([x0+ux*a,y+.12,z0+uz*a],[x0+ux*a,y+1.02,z0+uz*a],[x0+ux*b,y+1.02,z0+uz*b],[x0+ux*b,y+.12,z0+uz*b],[nx,0,nz],CC('#d4e6ee'));for(let t=a;t<=b+.01;t+=2.6)bx(S.G,x0+ux*t,y,z0+uz*t,.06,1.02,.06,STL);S.seg[n].push([x0+ux*a,z0+uz*a,x0+ux*b,z0+uz*b])};
  let p=0;for(const[a,b]of gaps){piece(p,a);p=b}piece(p,L)};
 const buildShell=(world)=>{const S={G:new Geo(),GL:new Geo(),GE:new Geo(),seg:[],prox:[]};for(let n=0;n<NLV+1;n++)S.seg.push([]);
  const FL_=CC(CONC),CE_=CC('#f1eee6'),G=S.G;
  /* slabs. Level n's slab top is floor n; its underside is the ceiling of level n-1. */
  const slab=(n,x0,x1,z0,z1)=>RECT(G,x0,x1,z0,z1,n*LH,n<NLV?FL_:null,CE_);
  for(let n=0;n<=NLV;n++){const top=n===NLV;
   /* north tower main, gallery strip included, with the NI stair opening on level 1 and the atrium gap above */
   if(n===1){slab(1,-25,36,-60,-36);slab(1,-40,-6.0,-36,-6);slab(1,-6,-2.8,-36,-34);slab(1,-6,-2.8,-21,-6);slab(1,-2.8,40,-36,-6)}else if(top){slab(n,-40,40,-36,-10);slab(n,-40,-30,-10,-6);slab(n,30,40,-10,-6);slab(n,-25,36,-60,-36)}else{slab(n,-40,40,-36,-6);slab(n,-25,36,-60,-36)}
   /* south tower; level 1 has the Mulva opening */
   if(n===1){slab(1,-40,40,6,10);slab(1,-40,MUL.x0,10,34);slab(1,MUL.x1,40,10,34);}else if(top){slab(n,-40,40,10,34);slab(n,-40,-30,6,10);slab(n,30,40,6,10)}else slab(n,-40,40,6,34);
   if(n===0)slab(0,-30,30,-6,6);
   if(n===1)slab(1,-30,-24,-6,6);
   if(n===4){slab(4,30,37,-6,6);slab(4,-37,-30,-6,6)}
   /* landings of the spiral stair */
   if(n>=1&&n<=STAIR_TOP){RECT(G,8.9,11.1,4.6,6.0,n*LH,FL_,CE_)}
   /* skybridges across the void */
   for(const b of BR)if(b.n===n)RECT(G,b.x-1.6,b.x+1.6,-6,6,n*LH,CC('#bdb7aa'),CE_)}
  /* level 0 sits on the court slabs outside */
  RECT(G,30,46,-10,10,0,CC('#aeaa9e'),null);RECT(G,-46,-30,-10,10,LH,CC('#aeaa9e'),null);bx(G,-38,0,0,8,LH,20,LIME);
  /* ground beyond the courts */
  G.quad([-260,-.2,-260],[-260,-.2,260],[260,-.2,260],[260,-.2,-260],UP,CC('#8c9a74'));
  /* perimeter walls, with window bands on the inside */
  const win=[];for(const[a,b,c,d]of PER){const L=Math.hypot(c-a,d-b),ux=(c-a)/L,uz=(d-b)/L,rot=Math.atan2(uz,ux);if(!(a===-25&&c===36&&b===-36)){bx(G,(a+c)/2,0,(b+d)/2,L,NLV*LH,.4,LIME,rot);win.push([a,b,c,d,L])}
   S.seg[0].push([a,b,c,d]);for(let n=1;n<NLV;n++)S.seg[n].push([a,b,c,d])}
  S.win=win;
  /* gallery walls as far-level proxies: solid band with window slots (each level gets one, hidden when the level is built) */
  for(let n=0;n<NLV;n++){const g=new Geo();for(const z of[-10,10])bx(g,0,n*LH,z,80,WH_,.18,'#e8e5dc'),bx(g,0,n*LH+1,z,80,2.3,.2,'#7f9aa8');S.prox.push(g)}
  /* rails on every level, with gaps where you can cross */
  for(let n=1;n<NLV;n++){const g1=[],g2=[];const add=(x0,x1,a,b)=>{a.push([x0+40,x1+40])};
   if(n===1){add(-30,-24,g1,g1);add(-30,-24,g2,g2)}if(n===4)for(const[a,b]of[[30,37],[-37,-30]]){add(a,b,g1,g1);add(a,b,g2,g2)}if(n===3)add(17,29,g1,g1);
   if(n>=1&&n<=STAIR_TOP)add(8.9,11.1,g2,g2);for(const b of BR)if(b.n===n){add(b.x-1.6,b.x+1.6,g1,g1);add(b.x-1.6,b.x+1.6,g2,g2)}
   railLine(S,n,-40,-6,40,-6,g1);railLine(S,n,-40,6,40,6,g2)}
  /* level 4 terrace rails */
  railLine(S,4,37,-6,37,6,[]);railLine(S,4,-37,-6,-37,6,[]);
  /* skybridge rails and trusses */
  for(const b of BR)for(const s of[-1,1]){const x=b.x+s*1.6,y=b.n*LH;railLine(S,b.n,x,-6,x,6,[],true);for(let k=0;k<6;k++){const z0=-6+k*2,z1=z0+2,a=k%2?[x,y+1.1,z0]:[x,y-.3,z0],c=k%2?[x,y-.3,z1]:[x,y+1.1,z1];m3(G,a,c,.05,STL,4)}m3(G,[x,y+1.1,-6],[x,y+1.1,6],.07,STLL,4);for(let k=0;k<=6;k++)bx(G,x,y+1.0,-6+k*2,.2,.2,.2,STL)}
  /* L0: low seat walls along the terrace, end walls of the atrium */
  S.seg[0].push([-30,-6,-14,-6],[-30,6,-14,6],[-30,-6,-30,6],[30,-6,30,6]);S.seg[1].push([-30,-6,-30,6]);S.seg[4].push([-30,-6,-30,6],[30,-6,30,6]);
  for(let n=1;n<=9;n++)if(n!==1&&n!==4)S.seg[n].push([-30,-6,-30,6],[30,-6,30,6]);
  /* the terrace: eight wooden stepped seats going down from the west landing (level 1) to the atrium floor */
  for(let k=0;k<8;k++){const x=-24+k*1.25+.625,h=LH-(k+1)*.55;bx(G,x,0,0,1.25,h,12,k%2?WOODL:'#b58957');bx(G,x,h-.01,0,1.25,.02,12,'#d5ad7e');if(k%3===1)bx(G,x,h,-3+k*.7,.5,.12,.4,'#bf5700')}
  bx(G,-27,0,0,6,LH-.02,12,'#cfc8b6');bx(G,-27,LH-.02,0,6,.02,12,'#a49e90');
  /* end curtain walls: steel mullions and transoms, glass is a translucent quad */
  for(const x of[-30,30]){S.GL.quad([x,0,-6],[x,ATRIUM_ROOF,-6],[x,ATRIUM_ROOF,6],[x,0,6],[x<0?1:-1,0,0],CC('#c8dce6'));for(let k=0;k<=12;k++)bx(G,x,0,-6+k,.1,ATRIUM_ROOF,.1,STL);for(let n=0;n<4;n++)bx(G,x,n*LH+.2,0,.1,.14,12,STL);for(const s of[-1,1])bx(G,x,0,s*6,.4,ATRIUM_ROOF,.4,STL)}
  /* doors in the end walls (frames over the glass) */
  for(const[x,n]of[[-30,1],[30,0]]){bx(G,x,n*LH,-1.8,.2,2.7,.12,BLK);bx(G,x,n*LH,1.8,.2,2.7,.12,BLK);bx(G,x,n*LH+2.7,0,.2,.12,3.6,BLK);bx(G,x,n*LH,0,.12,2.7,.06,BLK)}
  /* roof: ridged glass, steel trusses every 4.8 m, perforated shade canopy under it */
  const RH=3.6;for(let k=0;k<13;k++){const x=-28.8+k*4.8;m3(G,[x,ATRIUM_ROOF,-10],[x,ATRIUM_ROOF+RH,0],.09,STL,4);m3(G,[x,ATRIUM_ROOF,10],[x,ATRIUM_ROOF+RH,0],.09,STL,4);m3(G,[x,ATRIUM_ROOF-.5,-10],[x,ATRIUM_ROOF-.5,10],.07,STL,4);for(const s of[-1,1]){for(let j=0;j<3;j++){const z0=s*(j*3.33+.2),z1=s*((j+1)*3.33);m3(G,[x,ATRIUM_ROOF-.5,z0],[x,ATRIUM_ROOF+RH*(1-Math.abs(z1)/10)-.05,z1],.04,STLL,4)}}m3(G,[x,ATRIUM_ROOF-.5,0],[x,ATRIUM_ROOF+RH,0],.05,STLL,4)}
  for(let k=0;k<5;k++){const z=-9+k*4.5,y=ATRIUM_ROOF+RH*(1-Math.abs(z)/10);m3(G,[-30,y,z],[30,y,z],.05,STLL,4)}m3(G,[-30,ATRIUM_ROOF+RH,0],[30,ATRIUM_ROOF+RH,0],.1,STL,5);
  for(const s of[-1,1]){S.GL.quad([-30,ATRIUM_ROOF,s*10],[-30,ATRIUM_ROOF+RH,0],[30,ATRIUM_ROOF+RH,0],[30,ATRIUM_ROOF,s*10],[0,.95,-s*.3],CC('#bfd9e6'))}
  for(const x of[-30,30])S.GL.tri([x,ATRIUM_ROOF,-10],[x,ATRIUM_ROOF+RH,0],[x,ATRIUM_ROOF,10],[x<0?1:-1,0,0],CC('#bfd9e6'));
  for(let k=0;k<32;k++)bx(G,-29+k*1.87,ATRIUM_ROOF-.8,0,.6,.05,19.6,'#f4f4f0');
  /* wood ceiling and other slats over the north wall glass */
  /* spiral stair: a perforated steel tube wrapped by treads, held up by a V column */
  const th=SPA,N=24,turns=STAIR_TURNS;
  for(let i=0;i<N*turns;i++){const a=th+(i+.5)*PI*2/N,r=1.75,y=LH+(i+.5)*LH/N;bx(G,SPX+Math.cos(a)*r,y-.05,SPZ+Math.sin(a)*r,1.85,.07,.56,i%2?'#cfa56e':'#c39a69',a)}
  for(let i=0;i<=N*turns;i+=1){const a=th+i*PI*2/N,y=LH+i*LH/N,x=SPX+Math.cos(a)*SPR,z=SPZ+Math.sin(a)*SPR;if(i<N*turns){const a2=th+(i+1)*PI*2/N,y2=LH+(i+1)*LH/N;m3(G,[x,y+1.0,z],[SPX+Math.cos(a2)*SPR,y2+1.0,SPZ+Math.sin(a2)*SPR],.04,STLL,4)}if(i%2===0)bx(G,x,y,z,.05,1.0,.05,STL)}
  const tube=new T.Mesh(new T.CylinderGeometry(.8,.8,STAIR_TURNS*LH+2.2,28,1,true),new T.MeshLambertMaterial({map:rep(canvas(512,1024,(g,w,h)=>{g.fillStyle='#6d757b';g.fillRect(0,0,w,h);g.globalCompositeOperation='destination-out';for(let r=0;r<12;r++){const y=h-(r+.5)*h/12,u=r/11,dw=10+u*26,dh=18+u*50;for(let c=0;c<4;c++){const x=(c+(r%2?.5:0)+.25)*w/4;g.beginPath();g.moveTo(x,y-dh);g.lineTo(x+dw,y);g.lineTo(x,y+dh);g.lineTo(x-dw,y);g.closePath();g.fill()}}})),alphaTest:.5,side:T.DoubleSide}));tube.material.map.repeat.set(3,1);tube.position.set(SPX,LH-1.2+(STAIR_TURNS*LH+2.2)/2,SPZ);world.add(tube);
  m3(G,[SPX-1.7,0,SPZ-.3],[SPX,LH-.3,SPZ],.14,STL,6);m3(G,[SPX+1.7,0,SPZ+.3],[SPX,LH-.3,SPZ],.14,STL,6);cy(G,SPX,0,SPZ,.9,.9,.12,'#777b7f',10);cy(G,SPX,LH-.4,SPZ,1.0,.9,.18,'#5b6268',14);
  /* stair collision rings: outer rail with a gap at the landing, inner column */
  {const ring=(r,k,gap)=>{const o=[];for(let i=0;i<k;i++){const a=i*PI*2/k,b=(i+1)*PI*2/k,m=(a+b)/2;const d=Math.abs(((m-SPA+PI)%(PI*2)+PI*2)%(PI*2)-PI);if(gap&&d<.46)continue;o.push([SPX+Math.cos(a)*r,SPZ+Math.sin(a)*r,SPX+Math.cos(b)*r,SPZ+Math.sin(b)*r])}return o};S.stairOut=ring(SPR,28,true);S.stairIn=ring(.92,12,false);
   for(let n=0;n<=STAIR_TOP;n++)S.seg[n].push(...S.stairIn);for(let n=1;n<=STAIR_TOP;n++){S.seg[n].push(...S.stairOut);S.seg[n].push([8.9,4.6,8.9,6],[11.1,4.6,11.1,6])}
   S.stairSeg=(v)=>{const a=[...S.stairOut,...S.stairIn],R=(ang)=>[SPX+Math.cos(ang)*.9,SPZ+Math.sin(ang)*.9,SPX+Math.cos(ang)*(SPR+.05),SPZ+Math.sin(ang)*(SPR+.05)];if(v===1)a.push(R(SPA-.46));if(v===2)a.push(R(SPA+.46));return a}}
  /* exterior: a few trees in the courts, seen through the glass */
  for(const[x,z]of[[-52,-14],[-50,12],[-58,0],[52,-12],[54,10],[60,0],[-46,24],[48,26]]){cy(G,x,0,z,.35,.3,3.2,'#6b4a2e',6);cy(G,x,2.4,z,2.4,.3,3.6,'#4f7f3e',8)}
  return S};
 /* ================= materials, level assembly, people, demos ================= */
 const RT={};/* per-visit state, rebuilt on every enter */
 const NPCS=(n)=>{const o=[],P=(pool,path,ex={})=>o.push({pool,path,...ex});
  const gal=(z,x0,x1,w)=>P('eer',{pace:1,x0,z0:z,x1,z1:z+.6,w});
  if(n===0){P('eer',{fixed:[12,12.3]},{cafe:1,out:{sh:'#6a4c93',pt:'#2d3f5e',hat:'band',hatc:'#fff'}});P('eer',{pace:1,x0:-12,z0:-1,x1:14,z1:2,w:.16});P('eer',{c:[11,4.5],r:2.2,w:.35,ph:0});P('eer',{fixed:[11.5,-19.2]});P('eer',{fixed:[17,-33]});P('eer',{fixed:[33,-17.5]},{});P('eerBot',{fixed:[24.5,-25.8]},{bot:1});P('eerLec',{fixed:[-27,30.2]},{prof:1})}
  else if(n===1){P('eer',{fixed:[-27.5,3]},{greet:1,out:{sh:'#bf5700',pt:'#2d3f5e',hat:'cap',hatc:'#bf5700'}});gal(-8,-20,20,.2);gal(8.2,-14,26,.17);P('eer',{fixed:[11.5,-19]});P('eer',{fixed:[18.5,-21]});P('eerBot',{fixed:[23,-22.6]},{bot:1});P('eer',{fixed:[33,-17.5]})}
  else{gal(-8.3,-28,28,.12+n*.01);gal(8.3,-26,30,.14);if(n%2)P('eer',{fixed:[-34+n,-8.8]});else P('eer',{fixed:[22-n,8.8]});if(n===2||n===4||n===5||n===6||n===7)P('eer',{pace:1,x0:BR.find(b=>b.n===n)?.x||0,z0:-5,x1:BR.find(b=>b.n===n)?.x||0,z1:5,w:.2})}
  return o};
 const outfit=()=>({sh:pick(['#bf5700','#2d6a4f','#2d4a73','#8a3d2e','#6a4c93','#c9a24a','#3a3f47','#d9d3c2']),pt:pick(['#2d3f5e','#4b4b4f','#6b5a3e','#3a4a3a']),hat:pick([null,null,'cap','visor']),hatc:pick(['#bf5700','#222','#fff']),specs:Math.random()<.4})
 const mkNpcs=(B)=>{for(const p of NPCS(B.n)){const o=p.out||outfit();if(p.prof){o.sh='#7d5636';o.specs=true}const m=new T.Mesh(mergeS(folk(o)),vmL),b=bubSpr();B.g.add(m);B.g.add(b);B.npcs.push({...p,o,m,b,x:0,z:0,yaw:0,say:0,n:B.n})}};
 const MATS={};
 const mats=()=>{if(MATS.v)return MATS;MATS.v=new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide});MATS.gl=new T.MeshBasicMaterial({vertexColors:true,transparent:true,opacity:.28,side:T.DoubleSide,depthWrite:false});MATS.ge=new T.MeshBasicMaterial({vertexColors:true,side:T.DoubleSide});
  MATS.win=new T.MeshBasicMaterial({map:rep(canvas(256,128,(g,w,h)=>{const gr=g.createLinearGradient(0,0,0,h);gr.addColorStop(0,'#9fc8e6');gr.addColorStop(1,'#d9e8f0');g.fillStyle=gr;g.fillRect(0,0,w,h);g.fillStyle='#40484e';g.fillRect(0,0,6,h);g.fillRect(0,0,w,6);g.fillRect(0,h-6,w,6)})),side:T.DoubleSide});
  MATS.board=new T.MeshLambertMaterial({map:makeBoardTex(),side:T.DoubleSide,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2});MATS.flat=new T.MeshLambertMaterial({color:'#d9d6cd'});return MATS};
 const finish=(B)=>{const M=mats(),g=B.g=new T.Group(),add=(G,m,ro)=>{if(G.p.length){const q=new T.Mesh(G.build(),m);if(ro)q.renderOrder=ro;g.add(q)}};
  add(B.G,M.v);add(B.GL,M.gl,3);add(B.GE,M.ge);const pm=makePlates(B.plates);if(pm)g.add(pm);
  if(B.boards.length){const Gb=new Geo();for(const b of B.boards){const nx=b.nx,nz=b.nz,rx=nz,rz=-nx,w=b.w,h=w*.5,u=BOARD_UV(b.i),px=b.x+nx*.03,pz=b.z+nz*.03;Gb.quad([px-rx*w/2,b.y-h/2,pz-rz*w/2],[px-rx*w/2,b.y+h/2,pz-rz*w/2],[px+rx*w/2,b.y+h/2,pz+rz*w/2],[px+rx*w/2,b.y-h/2,pz+rz*w/2],[nx,0,nz],WH,u.u0,u.u1,u.v0,u.v1)}g.add(new T.Mesh(Gb.build(),M.board))}
  g.add(B.dyn);return B};
 /* ceiling lamps: glowing strips in corridors and galleries */
 const lamps=(B)=>{const y=B.y+LH-.34;for(let x=-36;x<=36;x+=6){for(const z of[-8,8])bx(B.GE,x,y,z,1.4,.04,.5,'#fff3d6');for(const z of[-20.7,20.7])bx(B.GE,x,y,z,1.4,.04,.4,'#fff3d6')}if(B.n===0)for(let x=-24;x<=24;x+=8)bx(B.GE,x,y+.1,0,1.8,.05,1.8,'#fff3d6')};
 const wireBoard=(B)=>{};
 /* the interactive demos: built once on the level that has them */
 const demos=(B)=>{const y=B.y,D=B.dyn,M=(c)=>new T.MeshLambertMaterial({color:c});
  if(B.demo){const{x,z}=B.demo,grp=new T.Group();grp.position.set(x,y+.77,z);const head=new T.Mesh(new T.BoxGeometry(.2,.1,.2),M('#2f6fb0')),obj=new T.Mesh(new T.BoxGeometry(1,1,1),M('#e87722'));head.position.y=.55;obj.visible=false;grp.add(head,obj);D.add(grp);
   const P=B.demo;P.head=head;P.obj=obj;P.t=-1;P.done=0;P.name='';P.size=.12;
   act_(B,x,z+1.3,2.2,'E  Print a trinket',()=>{if(P.t>=0&&P.t<1){toast('Still printing. Patience is a design requirement.',2.4);return}if(P.done){P.done=0;P.obj.visible=false;RT.trinkets=(RT.trinkets||0)+1;toast(`You take the ${P.name}. Trinkets collected: ${RT.trinkets}. It is still warm.`,4.4);chime([659,784,988]);return}const T_=pick([['tiny tower',.12,'#e87722'],['benchy boat',.1,'#2f6fb0'],['gear that does not turn',.11,'#7a7f86'],['cable clip',.1,'#3a8f5a'],['small cow in a hard hat',.13,'#f2f2f2'],['spiral stair, 1:200',.14,'#bf5700']]);P.name=T_[0];P.size=T_[1];P.obj.material.color.set(T_[2]);P.t=0;P.obj.visible=true;toast('Printing a '+T_[0]+'. The nozzle hums a small song.',4);blip(300,.1)});
   B.anim.push((t,dt)=>{if(P.t>=0&&P.t<1){P.t=Math.min(1,P.t+dt/9);P.obj.scale.set(P.size,Math.max(.001,P.size*P.t),P.size);P.obj.position.y=P.size*P.t/2;P.head.position.set(Math.sin(t*9)*.16,.05+P.size*P.t+.02,Math.cos(t*7)*.16);if(P.t>=1){P.done=1;chime([880,1175]);toast('The printer beeped. Your '+P.name+' is done. Press E to take it.',4)}}else P.head.position.set(Math.sin(t)*.1,.55,0)})}
  if(B.arm){const mk=(a)=>{const root=new T.Group();root.position.set(a.x,a.y,a.z);const p1=new T.Group(),p2=new T.Group(),p3=new T.Group();const l1=new T.Mesh(new T.BoxGeometry(.18,1.0,.18),M('#d9a000')),l2=new T.Mesh(new T.BoxGeometry(.14,.9,.14),M('#e8e8e4')),l3=new T.Mesh(new T.BoxGeometry(.1,.28,.22),M('#555'));l1.position.y=.5;p2.position.y=1.0;l2.position.y=.45;p3.position.y=.9;l3.position.y=.14;p1.add(l1,p2);p2.add(l2,p3);p3.add(l3);root.add(p1);D.add(root);return{root,p1,p2,p3}};
   const A=[mk(B.arm),mk(B.arm2)];RT.armSpin=1;B.anim.push((t,dt)=>{RT.armBoost=Math.max(0,(RT.armBoost||0)-dt);const k=RT.armBoost>0?3.4:1;A.forEach((a,i)=>{a.root.rotation.y=Math.sin(t*.7*k+i*1.3)*1.6;a.p1.rotation.z=.5+Math.sin(t*1.1*k+i)*.45;a.p2.rotation.z=-1.0+Math.sin(t*1.7*k+i*2)*.7;a.p3.rotation.z=Math.sin(t*3*k)*.9})});
   act_(B,B.arm.x+3,-21.6,3.2,'E  Spin the robot',()=>{RT.armBoost=6;toast(pick(LN.eerBot),4);chime([392,523,659,784]);blip(520,.1)})}
  if(B.drone){const d=B.drone,grp=new T.Group();grp.position.set(d.x,d.y,d.z);const body=new T.Mesh(new T.BoxGeometry(.5,.12,.5),M('#2b2f33'));grp.add(body);const rot=[];for(const[a,b]of[[-1,-1],[1,-1],[-1,1],[1,1]]){const arm=new T.Mesh(new T.BoxGeometry(.5,.04,.05),M('#2b2f33'));arm.position.set(a*.2,0,b*.2);arm.rotation.y=Math.atan2(-b,a);grp.add(arm);const r=new T.Mesh(new T.CylinderGeometry(.22,.22,.015,10),new T.MeshBasicMaterial({color:'#bfc6cc',transparent:true,opacity:.45}));r.position.set(a*.38,.07,b*.38);grp.add(r);rot.push(r)}const led=new T.Mesh(new T.BoxGeometry(.1,.05,.05),new T.MeshBasicMaterial({color:'#ff4a2a'}));led.position.set(0,0,-.27);grp.add(led);D.add(grp);RT.fly=0;
   B.anim.push((t,dt)=>{RT.fly=Math.max(0,RT.fly-dt);const f=RT.fly>0?1:0,u=f?(1-RT.fly/4)*PI*2:0;grp.position.set(d.x+Math.sin(t*.6)*.35+f*Math.sin(u)*1.5,d.y+Math.sin(t*2.1)*.12+f*Math.sin(u*2)*.5,d.z+Math.cos(t*.5)*.3+f*(Math.cos(u)-1)*1.2);grp.rotation.z=Math.sin(t*1.3)*.06+f*Math.cos(u)*.3;for(const r of rot)r.rotation.y+=dt*40});
   act_(B,d.x,d.z+3,2.4,'E  Launch the drone',()=>{RT.fly=4;toast(pick(['The drone does a loop. It does not hit the ceiling. Everyone claps politely.','Launch! The drone hovers, hums, and, for once, listens.','Up it goes. Altitude: tethered. Courage: free.']),4);chime([523,784,1047])})}
  if(B.bell){const b=B.bell,grp=new T.Group();grp.position.set(b.x,b.y,b.z);const bell=new T.Mesh(new T.CylinderGeometry(.08,.3,.4,10),M('#c9a24a'));bell.position.y=-.3;const cl=new T.Mesh(new T.SphereGeometry(.06,6,6),M('#444'));cl.position.y=-.55;grp.add(bell,cl);D.add(grp);RT.bell=0;B.bellHit=()=>{RT.bell=1;chime([784,988,1175,1568]);toast(pick(['DING. Somewhere, a project just worked.','The project bell rings. Three people cheer. One checks the code again.','Ring! The bell has a bright, uncompromising tone.']),4)};B.anim.push((t,dt)=>{RT.bell=Math.max(0,RT.bell-dt*.35);grp.rotation.z=Math.sin(t*9)*RT.bell*.5})}
  if(B.mulva){const c=document.createElement('canvas');c.width=512;c.height=288;const tex=new T.CanvasTexture(c);tex.colorSpace=T.SRGBColorSpace;const SL=[['SIGNALS AND SYSTEMS','Lecture 1: the sine wave goes up, then down.'],['SAFETY FIRST','Do not lick the oscilloscope.'],['TODAY: TRUSSES','A triangle is a rigid friend.'],['Q AND A','Please hold questions until the end of the universe.'],['PROJECT DEMO DAY','Bring cables. Bring snacks. Bring hope.'],['THANK YOU','Your napping was noted. Go build things.']];RT.slide=0;const draw=()=>{const g=c.getContext('2d'),s=SL[RT.slide%SL.length];g.fillStyle='#15233f';g.fillRect(0,0,512,288);g.fillStyle='#bf5700';g.fillRect(0,0,512,14);g.fillStyle='#fff';g.font='800 40px "Public Sans",Arial';g.textAlign='center';g.fillText(s[0],256,120);g.font='600 22px "Public Sans",Arial';g.fillStyle='#e8e2d0';g.fillText(s[1],256,176);g.font='600 14px "Public Sans",Arial';g.fillStyle='#8fa0bf';g.fillText('slide '+(RT.slide%SL.length+1)+' of '+SL.length,256,266);tex.needsUpdate=true};draw();const pl=new T.Mesh(new T.PlaneGeometry(9,5.06),new T.MeshBasicMaterial({map:tex,side:T.DoubleSide}));pl.position.set(-27.1,5.4,33.68);pl.rotation.y=PI;D.add(pl);RT.drawSlide=draw;RT.slT=0;
   B.anim.push((t,dt)=>{if(me.x<MUL.x1&&me.z>MUL.z0&&me.x>MUL.x0){RT.slT+=dt;if(RT.slT>9){RT.slT=0;RT.slide++;draw()}}});
   RT.glob.push({x:-27.1,z:18.5,r:9,ok:()=>RT.lv<=1&&me.x>MUL.x0&&me.x<MUL.x1&&me.z>11&&me.z<27,label:'E  Sit down and watch the slides',fn:()=>{me.yaw=camYaw=PI;RT.slide++;draw();RT.slT=0;RT.sits=(RT.sits||0)+1;toast(pick(['You sit. 299 seats and you picked a good one.','The seat is surprisingly comfortable. The slide changes. You pretend to take notes.','You lean back. The professor waves. You wave back, politely.']),4.5);chime([392,494])}})}
 };
 /* ================= doors, ramps, runtime ================= */
 const DOORS=[['W',360.2,-241.6,-.996,-.087],['E',420.6,-236.8,.996,.091],['N',382.9,-299.0,.085,-.996],['S',413.5,-203.5,-.085,.996],['S',384.2,-206.0,-.085,.996],['N',363.2,-277.1,.083,-.997],['N',366.7,-297.1,-.996,-.089],['S',372.9,-178.8,-.087,.996]];
 const RAMPS=[
  {id:'terrace',a:0,b:1,x0:-24,x1:-13.4,z0:-6,z1:6,h:(x,z)=>{const t=clamp((x+24)/10,0,1),k=Math.min(8,Math.floor(t*8));return LH*Math.max(0,7-k)/8},ha:0,hb:LH},
  {id:'mulva',a:0,b:1,x0:MUL.x0+.3,x1:MUL.x1-.3,z0:10.6,z1:MUL.zbot,h:(x,z)=>z>=MUL.zbot?0:Math.min(LH,Math.floor(MUL.zbot-z)/16*LH*.99+.12)},
  {id:'ni',a:0,b:1,x0:-5.9,x1:-2.9,z0:-34,z1:-21.4,h:(x,z)=>clamp((z+21.4)/-12.6,0,1)*LH}];
 /* level-0 and level-1 collision for the ramps' side walls */
 const rampSegs=(n)=>n===0?[[-5.9,-34.6,-2.9,-34.6],[-2.9,-34,-2.9,-21.4]]:[[-2.9,-34,-2.9,-21.4],[-5.9,-21.4,-2.9,-21.4]];
 const dayF=()=>{const h=((st.clock/60)%24+24)%24;return clamp((h-5.8)/1.7,0,1)*clamp((20.3-h)/1.7,0,1)};
 const inside=(x,z)=>(x>-40&&x<40&&z>-36&&z<-6)||(x>-25&&x<36&&z>-60&&z<-36)||(x>-40&&x<40&&z>6&&z<34);
 const build=(want)=>{
  const scene=new T.Scene();scene.background=new T.Color('#bcd8ee');const hemi=new T.HemisphereLight('#fffaf0','#c9c2b0',3),dl=new T.DirectionalLight('#fff',.6),pl=new T.PointLight('#ffe7bf',0,30,1.4);dl.position.set(-10,25,8);scene.add(hemi,dl,pl);
  const world=new T.Group();scene.add(world);const M=mats();RT.M=M;RT.glob=[];RT.sh=buildShell(world);const sh=RT.sh;
  world.add(new T.Mesh(sh.G.build(),M.v));{const q=new T.Mesh(sh.GL.build(),M.gl);q.renderOrder=3;world.add(q)}
  /* windows on the inside of the exterior walls */
  {const Gw=new Geo();for(let n=0;n<NLV;n++)for(const[a,b,c,d,L]of sh.win){const ux=(c-a)/L,uz=(d-b)/L;let nx=uz,nz=-ux;if(!inside((a+c)/2+nx*1.5,(b+d)/2+nz*1.5)){nx=-nx;nz=-nz}const px=nx*.22,pz=nz*.22,y0=n*LH+.9,y1=n*LH+3.3,k=L/4;Gw.quad([a+px,y0,b+pz],[a+px,y1,b+pz],[c+px,y1,d+pz],[c+px,y0,d+pz],[nx,0,nz],WH,0,k,0,1)}world.add(new T.Mesh(Gw.build(),M.win))}
  RT.prox=sh.prox.map(g=>{const q=new T.Mesh(g.build(),M.v);world.add(q);return q});
  RT.world=world;RT.scene=scene;RT.hemi=hemi;RT.dl=dl;RT.pl=pl;RT.LG=[];RT.LB=[];RT.LS=[];RT.want=want;RT.t=0;RT.sp=2;RT.lv=1;RT.H=LH;RT.onSt=false;RT.th=SPA;RT.dayT=-1;RT.dayC=new T.Color('#bcd8ee');
  return scene};
 const ensure=(n)=>{if(n<0||n>=NLV||RT.LB[n])return;const B=mkB(n);B.dyn=new T.Group();B.GE=new Geo();for(const r of roomsOf(n))buildRoom(B,r,RT.want);
  if(n===0){niCenter(B);mulvaLow(B);cafe(B)}else if(n===1){niCenter(B);mulvaHigh(B)}
  if(n===3)loft(B);if(n===4)terraces(B);common(B);
  if(n===0){/* a living wall and a sign at the east door; planters */
   for(const s of[-1,1])for(let k=0;k<12;k++)for(let j=0;j<5;j++)bx(B.G,29.55,j*.62,s*(3+k*.5),.12,.6,.5,['#3f7a3a','#5c9a4a','#2f6a3a','#6aa84f'][(k+j)%4]);plateAt(B,'EAST COURT   WALLER CREEK SIDE',29.6,3.2,0,-1,0,3.6,'#1d2b34');for(const s of[-1,1])plant(B,s*27,-5,1.3)}
  if(n===1){plateAt(B,'WELCOME  ENGINEERING EDUCATION AND RESEARCH CENTER',-29.55,3.2,0,1,0,5,'#1d2b34');bx(B.G,-27,B.y,3.4,.8,1.05,2.4,WOODD);bx(B.G,-27,B.y+1.05,3.4,.9,.05,2.6,'#e9e3d3');plateAt(B,'WELCOME DESK',-26.5,1.4,3.4,1,0,1.8,'#bf5700');board(B,0,-29.4,2.1,-4.5,1,0,2.2);board(B,6,-29.4,2.1,4.5,1,0,2.2);
   B.segs.push([-27.5,2.2,-27.5,4.6])}
  if(n===RT.exitN){const x=-36;plateAt(B,'DEAN KEETON STREET  NORTH ENTRANCE',x,3.6,-9.9,0,1,3.6,'#1d2b34');bx(B.G,x-2.8,B.y,-17,.1,3,2,'#6fa3bd');bx(B.GE,x,B.y+.02,-13,2.6,.02,2.6,'#e6f2f8');plateAt(B,'EXIT',x,2.9,-17.4,0,1,1.2,'#b3261e');act_(B,x,-15.4,2.4,'E  Go outside, Dean Keeton Street',()=>RT.exit('N'))}
  if(n===RT.exitS){const x=36;plateAt(B,'SOUTH LAWN ENTRANCE',x,3.6,9.9,0,-1,3.6,'#1d2b34');plateAt(B,'EXIT',x,2.9,17.4,0,-1,1.2,'#b3261e');act_(B,x,15.4,2.4,'E  Go outside, south lawn',()=>RT.exit('S'))}
  if(n===1)act_(B,-28.4,0,2.2,'E  Go outside, Speedway side',()=>RT.exit('W'));if(n===0)act_(B,28.4,0,2.2,'E  Go outside, creek side',()=>RT.exit('E'));
  if(n===0||n===1)for(const s of rampSegs(n))B.segs.push(s);
  if(n===0){B.segs.push([-15,10,-15,28],[-15,31,-15,34])}
  if(n===1&&RT.want){}
  if(B.ex.length&&RT.want){const e=B.ex.find(q=>'EER '+q.num===RT.want);if(e){const m=new T.Mesh(new T.OctahedronGeometry(.28),new T.MeshBasicMaterial({color:'#bf5700'}));m.position.set(e.x,B.y+3.3,e.z);B.dyn.add(m);B.beacon=m;RT.tgt=e}}
  lamps(B);finish(B);mkNpcs(B);demos(B);RT.world.add(B.g);B.g.visible=false;RT.LB[n]=B;RT.LG[n]=B.g;RT.LS[n]=RT.sh.seg[n].concat(B.segs);};
 /* hiAt: relative ceiling height (metres above the floor you stand on) for the current spot */
 const hiAt=()=>{const x=me.x,z=me.z,H=RT.H;let c;
  if(RT.lv<=STAIR_TOP&&Math.abs(x)<=30.2&&Math.abs(z)<6.2&&!(RT.lv===0&&x<-24))c=ATRIUM_ROOF+3.6*(1-Math.min(1,Math.abs(z)/10));else if(RT.lv===4&&Math.abs(x)>30)c=H+20;
  else if(x>MUL.x0&&x<MUL.x1&&z>MUL.z0&&z<MUL.z1&&H<=LH+.2)c=2*LH-.2;else if(x>-6&&x<-2.8&&z>-36&&z<-21&&H<=LH+.2)c=2*LH-.15;else c=(Math.floor((H+.05)/LH)+1)*LH-.15;
  return Math.max(2.5,c-H)};
 const cellOf=(B)=>{for(const c of B.cells)if(me.x>c.x0&&me.x<c.x1&&me.z>c.z0&&me.z<c.z1)return c;return null};
 const stairSegs=[];
 const setSegs=()=>{if(RT.onSt){const v=RT.th<SPA+PI?1:RT.th>SPA+STAIR_ARC-PI?2:0;ins.segs=stairSegs[v]||(stairSegs[v]=RT.sh.stairSeg(v))}else ins.segs=RT.LS[RT.lv]||[]};
 const hint=()=>{if(!RT.want)return;const t=RT.tgt;if(!t||!RT.LB[t.n])return RT.want&&toast('Room '+RT.want+' is on level '+FL(RT.want.replace('EER ',''))+'. Use the elevator in the north or south lobby.',5);if(RT.lv!==t.n){toast(`${RT.want} is on level ${t.n}. ${RT.lv<t.n?'Go up':'Go down'}: elevators in the north and south lobbies, or the spiral stair.`,5);return}const dx=t.x-me.x,dz=t.z-me.z,d=Math.hypot(dx,dz),a=((Math.atan2(dx,-dz)-me.yaw)%(PI*2)+PI*3)%(PI*2)-PI,dir=Math.abs(a)<.6?'straight ahead':Math.abs(a)>2.5?'behind you':a>0?'to your right':'to your left';toast(`${RT.want} is ${Math.round(d)} m away, ${dir}. Look for the orange diamond.`,4)};
 const tick=()=>{const now=performance.now()/1000,dt=Math.min(.1,RT.t?now-RT.t:.016);RT.t=now;const t=now;
  /* daylight */
  const d=dayF();if(Math.abs(d-RT.dayT)>.01){RT.dayT=d;RT.scene.background.set('#0d1626').lerp(RT.dayC,d);RT.hemi.intensity=1.3+1.8*d;RT.dl.intensity=.1+.6*d;RT.pl.intensity=(1-d)*12;RT.M.win.color.setScalar(.2+.8*d)}
  RT.pl.position.set(me.x,2.8,me.z);
  /* vertical position: stairs, ramps, levels */
  let target=RT.lv*LH;
  if(RT.onSt){const dx=me.x-SPX,dz=me.z-SPZ,rr=Math.hypot(dx,dz),a=Math.atan2(dz,dx);let df=a-RT.th;df=((df%(PI*2))+PI*3)%(PI*2)-PI;RT.th=clamp(RT.th+df,SPA,SPA+STAIR_ARC);RT.H=LH+(RT.th-SPA)/(PI*2)*LH;target=RT.H;if(rr>2.8){RT.onSt=false;RT.lv=clamp(Math.round(RT.H/LH),1,STAIR_TOP);RT.H=RT.lv*LH;ins.n=RT.lv;setSegs()}}
  else{let inR=null;for(const r of RAMPS)if((RT.lv===r.a||RT.lv===r.b)&&me.x>r.x0&&me.x<r.x1&&me.z>r.z0&&me.z<r.z1){inR=r;break}
   if(inR){target=inR.h(me.x,me.z);const nl=target>=LH-.12?inR.b:target<=.12?inR.a:RT.lv;if(nl!==RT.lv){RT.lv=nl;ins.n=nl;setSegs()}RT.H+=(target-RT.H)*Math.min(1,dt*16)}
   else{target=RT.lv*LH;RT.H+=(target-RT.H)*Math.min(1,dt*10);if(Math.abs(RT.H-target)<.02)RT.H=target}
   if(RT.lv>=1&&RT.lv<=STAIR_TOP&&!inR){const dx=me.x-SPX,dz=me.z-SPZ,rr=Math.hypot(dx,dz);if(rr<2.45&&rr>1.0){const df=((Math.atan2(dz,dx)-SPA)%(PI*2)+PI*3)%(PI*2)-PI;if(Math.abs(df)<.6){RT.onSt=true;RT.th=clamp(SPA+(RT.lv-1)*PI*2+df,SPA,SPA+STAIR_ARC);setSegs()}}}}
  RT.world.position.y=-RT.H;ins.hi=hiAt();
  /* build and show only the nearby levels */
  const vl=clamp(Math.round(RT.H/LH),0,NLV-1);if(!RT.busy){for(const n of[vl,vl-1,vl+1,vl+2,vl-2]){if(n>=0&&n<NLV&&!RT.LB[n]){try{ensure(n)}catch(e){RT.busy=1;console.warn('EER level',n,e)}break}}}
  for(let n=0;n<NLV;n++){const near=Math.abs(n-vl)<=2&&RT.LB[n];if(RT.LG[n])RT.LG[n].visible=!!near;RT.prox[n].visible=!(RT.LB[n]&&Math.abs(n-vl)<=2)}
  for(let n=0;n<NLV;n++)if(RT.LB[n]&&Math.abs(n-vl)>3&&n!==RT.lv){const g=RT.LG[n];RT.world.remove(g);g.traverse(o=>{if(o.geometry)o.geometry.dispose();const m=o.material;if(m&&!Object.values(RT.M).includes(m)){if(m.map)m.map.dispose();m.dispose()}});RT.LB[n]=RT.LG[n]=RT.LS[n]=undefined}
  ins.n=vl;if(!RT.LS[RT.lv]){ensure(RT.lv)}if(ins.segs!==RT.LS[RT.lv]&&!RT.onSt)setSegs();
  /* people and demos on the nearby levels */
  let near=null,nd=3;const tt=t;
  for(let n=Math.max(0,vl-2);n<=Math.min(NLV-1,vl+2);n++){const B=RT.LB[n];if(!B)continue;for(const a of B.anim)a(tt,dt);if(B.beacon){B.beacon.position.y=B.y+3.3+Math.sin(tt*3)*.15;B.beacon.rotation.y=tt*2}
   for(const q of B.npcs){const p=q.path;if(p.fixed){q.x=p.fixed[0];q.z=p.fixed[1];if(Math.hypot(me.x-q.x,me.z-q.z)<10&&n===RT.lv)q.yaw=Math.atan2(me.x-q.x,-(me.z-q.z))}else if(p.pace){const w=p.w||.15,k=(1-Math.cos(tt*w+n))/2;q.x=lerp(p.x0,p.x1,k);q.z=lerp(p.z0,p.z1,k);q.yaw=Math.atan2(p.x1-p.x0,-(p.z1-p.z0))+(Math.sin(tt*w+n)<0?PI:0)}else{const a=(p.ph||0)+tt*p.w;q.x=p.c[0]+Math.cos(a)*p.r;q.z=p.c[1]+Math.sin(a)*p.r;q.yaw=Math.atan2(-Math.sin(a),-Math.cos(a))}
    const y=n===0&&q.prof?0:n*LH;q.m.position.set(q.x,y+Math.abs(Math.sin(tt*3+q.x))*.03,q.z);q.m.rotation.y=-q.yaw;q.b.position.set(q.x,y+2.55,q.z);const dd=Math.hypot(me.x-q.x,me.z-q.z);if(n===RT.lv&&dd<nd){nd=dd;near=q}q.say-=dt;if(q.say<=0)q.b.visible=false}}
  RT.sp-=dt;if(near&&RT.sp<=0&&nd<4.2){const l=deal(near.pool);sayTo(near.b,l);near.say=6;RT.sp=8}
  /* room cell toast and arrival */
  const B=RT.LB[RT.lv];let act=null;
  if(B){const c=cellOf(B);if(c&&RT.cur!==c){RT.cur=c;toast(c.name+(c.msg?'. '+c.msg:''),4.5);if(RT.want&&c.num===RT.want){chime([523,659,784]);toast('This is it. '+c.num+'.',4);RT.want=null;if(B.beacon)B.beacon.visible=false}}else if(!c)RT.cur=null}
  if(RT.want&&RT.hintT-- <= 0){RT.hintT=Math.round(60*7);hint()}
  /* prompts */
  if(near&&nd<2.6)act=['E  Talk to the engineer',()=>{const l=deal(near.pool);sayTo(near.b,l);near.say=7;toast(l,6)}];
  for(const g of RT.glob)if(!act&&g.ok()&&Math.hypot(g.x-me.x,g.z-me.z)<g.r)act=[g.label,g.fn];
  if(B)for(const tr of B.trig)if(Math.hypot(tr.x-me.x,tr.z-me.z)<tr.r){act=[tr.label,tr.fn];break}
  return act};
 RT.hintT=90;
 /* elevator and stairs */
 const coreMenu=()=>{mode='card';release();const L=RT.lv,btn=(txt,f)=>[txt,()=>{mode='play';f()}],B=[];if(L<NLV-1)B.push(btn('Stairs up to level '+(L+1),()=>goLevel(L+1)));if(L>0)B.push(btn('Stairs down to level '+(L-1),()=>goLevel(L-1)));
  const nm=['Makerspace and café','Speedway entrance and Inventionworks','Student services','E-Loft','Terraces'];
  for(let n=NLV-1;n>=0;n--)if(n!==L)B.push(btn('Elevator to level '+n+(nm[n]?' · '+nm[n]:''),()=>goLevel(n)));B.push(['Stay here',()=>mode='play']);sheet('<h2>Elevator and stairs</h2><p>Engineering Education and Research Center. Levels 0 to 9. The interior is modeled from public architectural references.</p>',B)};

 const goLevel=(n,spot)=>{
  const side=me.z<0?-1:1;
  RT.onSt=false;
  ensure(n);
  RT.lv=ins.n=n;
  RT.H=n*LH;
  [me.x,me.z,me.yaw]=spot||[side*36,side*8.2,side<0?PI:0];
  camYaw=me.yaw;
  me.y=me.vy=me.v=0;
  me.air=false;
  RT.world.position.y=-RT.H;
  setSegs();
  toast('Level '+n+'.',2);
 };
 $('beer-guide').onclick=()=>{
  if(ins?.k!=='EER'||mode!=='play')return;
  mode='card';release();
  const visit=(label,level,x,z,yaw)=>[label,()=>{mode='play';goLevel(level,[x,z,yaw])}];
  sheet('<h2>Explore the EER</h2><p>Pick a place to look around. Press E or tap the prompt when you reach a demo.</p>',[
    visit('Grand Atrium · Level 1',1,-25,0,PI/2),
    visit('Digital Fabrication Lab · 3D printer',0,13.4,-15.7,0),
    visit('Texas Inventionworks · Robot arms',1,24.5,-21.6,0),
    visit('Mulva Auditorium · Slides',0,-27.1,22,PI),
    ['Elevator and stairs',coreMenu],
    ['Keep exploring',()=>{mode='play'}],
  ]);
 };
 const exitFn=(k)=>{const cand=DOORS.filter(d=>d[0]===k);const keep=RT.from||{x:0,z:0};let d=cand[0];let bd=1e9;for(const c of cand){const q=Math.hypot(c[1]-keep.x,c[2]-keep.z);if(q<bd){bd=q;d=c}}const ox=d[1]+d[3]*2.6,oz=d[2]+d[4]*2.6;ins.out={x:ox,z:oz,y:Y(ox,oz),yaw:Math.atan2(d[3],-d[4])-PI};leave()};
 /* register */
 CUSTOM_IN.EER=function(room){
  const t=targets.EER;if(!t)return false;if(typeof T==='undefined'||!T.Scene)return false;
  const keep=ins?ins.out:{x:me.x,z:me.z,yaw:me.yaw,y:me.y};
  for(const k in RT)delete RT[k];stairSegs.length=0;RT.core=coreMenu;RT.exit=exitFn;RT.ensure=ensure;
  const base=(()=>{const b=blds.find(q=>q.code==='EER');const y0=b&&b.tiers&&b.tiers[0]&&b.tiers[0].y0;return Number.isFinite(y0)?y0:Y(420.6,-236.8)})();
  const lvOf=(x,z,dflt)=>{const v=Math.round((Y(x,z)-base)/LH);return Number.isFinite(v)?clamp(v,0,5):dflt};
  RT.exitN=lvOf(382.9,-299.0,3);RT.exitS=lvOf(413.5,-203.5,2);
  const want=room&&(ROOMS.EER||[]).includes(room)?'EER '+room:null;
  /* nearest of the real doors decides where you walk in */
  let best=DOORS[0],bd=1e9;for(const d of DOORS){const q=Math.hypot(d[1]-keep.x,d[2]-keep.z);if(q<bd){bd=q;best=d}}RT.from={x:keep.x,z:keep.z};
  const sp={W:[1,-27.6,0,PI/2],E:[0,27.6,0,-PI/2],N:[RT.exitN,-36,-13.2,PI],S:[RT.exitS,36,13.2,0]}[best[0]];
  const scene=build(want);if(want){const nF=FL(room);RT.wantN=nF}
  RT.lv=sp[0];RT.H=sp[0]*LH;ensure(RT.lv);ensure(RT.lv-1);ensure(RT.lv+1);if(want)ensure(FL(room));RT.t=0;RT.hintT=120;
  if(ins)dispose();hideBubbles();st.fly=false;speedUi();
  scene.add(me.g);
  ins={k:'EER',b:{name:'Engineering Education and Research Center'},f:{},list:[1],out:keep,want:null,n:RT.lv,segs:RT.LS[RT.lv]||[],cells:[],hi:3.9,tick,scene,eer:RT};
  st.ride=0;me.sc.visible=false;$('mini').hidden=true;me.x=sp[1];me.z=sp[2];me.y=0;me.vy=0;me.v=0;me.yaw=camYaw=sp[3];me.air=false;
  RT.world.position.y=-RT.H;
  toast(want?`${want} is on level ${FL(room)}. Look for the orange diamond. Elevators are in the north and south lobbies.`:'Engineering Education and Research Center. Open the EER guide for the atrium, labs and auditorium.',6);
  return true};
}
