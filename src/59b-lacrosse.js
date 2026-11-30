/* ---------- Texas Lacrosse at Clark Field (Caven Lacrosse and Sports Center): scrimmage, sideline, fans, passing and shooting. The field itself is built in 35c-practice.js ---------- */
LN.lax=`Welcome to the best-kept secret on campus. Please keep it secret loudly.|It's not lax, it's a lifestyle. Also a stick.|Wall ball is just a sport you play with a brick and your feelings.|Flow is a state of mind. Mine is mostly hair.|Ground ball! Ground ball! That's my entire personality.|Texas Lacrosse: where the helmets are orange and the group chat never sleeps.|My stick has a name. We don't talk about it.|Cradle it like a sleeping burrito.|Yes, we have a team. Yes, they're really good. Yes, there's free parking nearby. Kind of.|Two six-by-six goals and one very brave goalie.|Hydrate. Then cradle. Then hydrate again.|Offsides is when you go past the restraining line. Not when you leave the library.|Crease means stay out. Like my inbox.|Do not step in the crease. The crease has feelings.|Did you just catch that with the pocket? Look at you!|We lace our own sticks. That's the craft part of the club.|Shoot low, shoot high, shoot with joy.|Check the ball, not the person. That's the polite rule.|It's fast like soccer, rough like hockey, and cooler than both.|Our goalie stops balls for fun. Nobody asked her to be this good.|I came for the fresh air. I stayed for the sticks.|Bring your friends. Bring your parents. Bring snacks. Bring a stick if you're brave.|Please don't ask what a face-off is. It's a coin flip with elbows.|The best part is the bench. Then the half-time orange slices.|Sticks up, spirits up, horns up.|Practice is at six. We are already here at five-fifty and I have no regrets.|If you hear a clack, that's a pass. If you hear a loud clack, that's a pass with ambition.|Texas Lacrosse is the only team where the sideline conversations are also strategy.|We play in the Lone Star Alliance. Say that three times fast and you're in.|The ball is rubber. The hopes are not.|Clear it! Clear it! Clear it before the shot clock does something dramatic.|I didn't choose the lax life. The lax life chose my weekend.|Long poles on defense. Short sticks on offense. Big smiles everywhere.|Ask me about my pocket depth. I dare you.|Everybody on this field has a nickname and nobody remembers who gave it.|The coach says 'next play' more than anybody. It works, though.|That was a great dodge. I'm still dizzy for you.|The Longhorns have many teams. Only one of them yells 'hot hands!' in the evening.|Try the free skills clinic. The first rule is: it's okay to drop it. We all drop it.|Eight hours of class, two hours of lax. That's a balanced person.|I came to watch one game and now I know the offside rule. Send help.|Clark Field was built for this. Tall nets, tidy lines, and plenty of turf.|You have never seen a happier turf stain than a lax win stain.|If we win, snacks. If we lose, also snacks. Lax is generous like that.|Hook 'em, and also cradle 'em.|Go Horns. Go Lax. Go get a sip of water.|Our fans can fit on that bleacher. They are loud enough for three.`.split('|');
let LAXS=null;
{if(LAXF.ready){const F=LAXF,fr=F.fr,y=F.y,PI=Math.PI,OR='#bf5700',WH2='#f4f4f0';
 const wd=(u,v)=>fr.w(u,v);
 const stick=(long,goalie,s=1)=>{const c=long?'#c9ced2':'#2b2b2b',hs=goalie?.13:.075;return long?[limb(V(.36*s,.8,.05),V(.64*s,2.0,-.95),.016,.016,c,5),[SL,M(.66*s,2.04,-1.0,.07,.12,.016),'#f2f2ee'],[new T.TorusGeometry(.085,.012,5,10),M(.66*s,2.04,-1.0,1,1.3,1,0,0,0),'#222']]:[limb(V(.36*s,.88,-.05),V(.52*s,1.74,-.55),.014,.014,c,5),[SL,M(.54*s,1.79,-.6,hs,hs*1.4,.016),'#f2f2ee'],[new T.TorusGeometry(hs*1.1,.012,5,10),M(.54*s,1.79,-.6,1,1.3,1,0,0,0),'#222']]};
 const helm=(hc,stripe)=>[[SL,M(0,1.79,0,.2,.2,.215),hc],[BOX(.025,.2,.02),M(0,1.7,-.205),'#cfd3d6'],[BOX(.22,.025,.02),M(0,1.72,-.205),'#cfd3d6'],[BOX(.2,.025,.02),M(0,1.66,-.195),'#cfd3d6'],[BOX(.05,.015,.3),M(0,1.995,0),stripe]];
 const glove=s=>[SL,M(.36*s,.95,-.03,.075,.085,.075),'#1f1f22'];
 /* one player as merge pieces. t: 'o' orange, 'w' white */
 const player=(t,role)=>{const o=t==='o',jer=o?OR:WH2,pt=o?WH2:OR,hc=o?WH2:OR,stripe=o?OR:WH2,P=folk({sh:jer,pt,hair:'#2b1b12',long:false,up:0,shoe:'#1b1b1d',legs:true});
  P.push(...helm(hc,stripe),glove(1),glove(-1),...stick(role==='D',role==='G'));
  if(role==='G'){P.push([SL,M(0,1.33,-.02,.36,.34,.25),jer],[SL,M(.0,.72,-.02,.2,.35,.16),pt],[BOX(.5,.5,.12),M(0,1.2,-.19),stripe]);}
  return P};
 const pm=(P,x,zz,yaw)=>put3(P,at0(x,zz,yaw));
 /* ---------- static sideline: benches, coach, stick racks, fans ---------- */
 {const P=[],cx=F.cx,cz=F.cz,face=(x,z)=>yawTo(x,z,cx,cz);
  F.benches.forEach(([bx,bz,u0,u1],bi)=>{const t=bi?'w':'o',n=bi?4:6;for(let i=0;i<n;i++){const u=u0+1.2+(u1-u0-2.4)*i/(n-1||1),q=wd(u,32.0);P.push(...pm(player(t,i%3===0?'D':'A'),q[0],q[1],face(q[0],q[1])))}});
  const cq=wd(-3.5,33.3);P.push(...pm(folk({sh:OR,pt:'#2d3f5e',hat:'visor',hatc:WH2,up:1,extra:[[BOX(.3,.22,.02),M(.34,1.2,-.3,1,1,1,-.6),'#f6f0dc'],[CYL(.01,.012,.5,5),M(-.26,1.12,-.06),'#d5d8dd']]}),cq[0],cq[1],face(cq[0],cq[1]),1.05));
  cluster(P,cx,cz,200);says('lax',cq[0],y,cq[1],{col:'#15233f',grp:'lax-coach',hh:2.7});
  const t1=wd(0,2);tagSprite('Texas Lacrosse','Caven Lacrosse and Sports Center',t1[0],y+7.6,t1[1],4);
  /* fans on the south-east bleachers */
  const Q=[],pal=[OR,WH2,'#2d3f5e',OR,'#e9d6bf'],sg=[];let k=0;F.stands.forEach((s,si)=>{const dx=(s.x1-s.x0)/s.L,dz=(s.z1-s.z0)/s.L,mx=(s.x0+s.x1)/2,mz=(s.z0+s.z1)/2,n=si?7:11;for(let i=0;i<n;i++){const row=(i*3+si)%s.rows,off=((i*29+si*5)%100/100-.5)*(s.L-2),x=mx+dx*off+s.nx*(1.1+row*.85),z=mz+dz*off+s.nz*(1.1+row*.85),yy=s.y+.35+row*.4+.06;if(!free(x,z))continue;k++;const sit=folk({sh:pal[(i+si)%5],pt:'#2d3f5e',long:(i+si)%3===1,hat:i%4===0?'cap':0,hatc:OR,up:i%5===2?1:0,legs:true});Q.push(...put3(sit,M(x,yy,z,1,1,1,0,-yawTo(x,z,cx,cz),0)));if(i%4===1)sg.push([x,yy,z])}});
  cluster(Q,F.stands[0]?(F.stands[0].x0+F.stands[0].x1)/2:cx,F.stands[0]?(F.stands[0].z0+F.stands[0].z1)/2:cz,190);sg.slice(0,3).forEach((p,i)=>says('lax',p[0],p[1],p[2],{col:'#15233f',grp:'lax-fan'+i,hh:1.7}));
  /* parents along the fence */
  const R2=[];for(let i=0;i<5;i++){const q=wd(-20+i*3.4+(i>2?8:0),-30.2);if(!free(q[0],q[1]))continue;R2.push(...pm(folk({sh:i%2?OR:'#2d3f5e',long:i%2===0,hat:i===3?'cap':0,hatc:OR,up:i===1?1:0}),q[0],q[1],yawTo(q[0],q[1],cx,cz)))}cluster(R2,cx,cz,170)}
 /* ---------- animated scrimmage and drills ---------- */
 const G=new T.Group();scene.add(G);const ps=[],mkp=(t,role,hu,hv,amp)=>{const mesh=new T.Mesh(mergeS(player(t,role)),vmL);mesh.castShadow=true;G.add(mesh);const p={mesh,t,role,hu,hv,amp:amp||1.4,ph:Math.random()*6.28,x:0,z:0};ps.push(p);return p};
 const goalA=F.goals.find(g=>g[2]<0)||F.goals[0],goalB=F.goals.find(g=>g[2]>0)||F.goals[1],gu=36.576;
 /* offense (orange) attacking the north-east goal against white defense */
 const off=[mkp('o','A',-29,-9),mkp('o','A',-29,9),mkp('o','A',-40,0,.6),mkp('o','M',-20,-15),mkp('o','M',-20,15),mkp('o','M',-14,0)];
 const dfn=[mkp('w','D',-31.5,-5),mkp('w','D',-31.5,5),mkp('w','D',-26.5,0),mkp('w','D',-23,-11),mkp('w','D',-23,11)],gk=mkp('w','G',-35.6,0,.3);
 /* far end: shooting line against an orange goalie, and a wall-ball pair */
 const sh2=[mkp('o','A',24,-8),mkp('o','A',24,8),mkp('o','M',18,0)],gk2=mkp('o','G',35.6,0,.3),wa=[mkp('w','M',8,18,.5),mkp('w','M',8,26,.5)];
 const ball=new T.Mesh(new T.SphereGeometry(.1,8,6),new T.MeshLambertMaterial({color:0xfaf6e8}));ball.castShadow=true;G.add(ball);
 const ball2=ball.clone();G.add(ball2);
 const S={t:0,hold:0,tp:0,from:null,to:null,passes:0,mode:'pass',shot:null,bt:0,b2:{a:0,t:0}};LAXS=S;
 const pos=(p,tm)=>{const hv=p.hv+Math.sin(tm*.8+p.ph)*p.amp*(p.role==='G'?1.6:1),hu=p.hu+Math.cos(tm*.65+p.ph*1.3)*p.amp;return wd(hu,hv)};
 S.ps=ps;S.off=off;S.dfn=dfn;S.gk=gk;S.gk2=gk2;S.sh2=sh2;S.wa=wa;S.ball=ball;S.ball2=ball2;S.G=G;S.pos=pos;S.wd=wd;S.goalA=goalA;S.goalB=goalB;S.gu=gu}}
/* called once per frame by the game loop. Cheap: 16 small meshes, two balls. */
function lacrosseTick(dt){const S=LAXS;if(!S||typeof me==='undefined'||!me)return;const F=LAXF,d=Math.hypot(me.x-F.cx,me.z-F.cz);S.G.visible=d<190;if(!S.G.visible)return;
 S.t+=dt;const tm=S.t,y=F.y,hand=(p,x,z)=>[x,y+1.45,z];
 /* positions */
 for(const p of S.ps){const q=S.pos(p,tm),run=Math.abs(Math.sin(tm*6+p.ph))*.05;p.x=q[0];p.z=q[1];p.mesh.position.set(q[0],y+run,q[1])}
 /* offense passes around the ring, then shoots; ball2 is a wall-ball pair */
 const ring=S.off;
 if(S.mode==='pass'){S.tp+=dt/.95;const a=ring[S.hold],b=ring[(S.hold+2+(S.passes%2))%ring.length];if(S.tp>=1){S.tp=0;S.hold=ring.indexOf(b);S.passes++;if(S.passes%5===0){S.mode='shot';S.bt=0;S.shot={v:(Math.random()-.5)*1.6,h:.5+Math.random()*1.1,save:Math.random()<.6}}}
  else{const k=S.tp,ax=a.x,az=a.z,bx=b.x,bz=b.z;S.ball.position.set(ax+(bx-ax)*k,y+1.5+Math.sin(k*Math.PI)*1.5,az+(bz-az)*k)}}
 else if(S.mode==='shot'){S.bt+=dt/.55;const a=ring[S.hold],tg=S.wd(-36.576-.6,S.shot.v),k=Math.min(1,S.bt);S.ball.position.set(a.x+(tg[0]-a.x)*k,y+1.5+(S.shot.h-1.5)*k+Math.sin(k*Math.PI)*.4,a.z+(tg[1]-a.z)*k);if(S.bt>=1.9){S.mode='pass';S.hold=5;S.tp=0;S.passes++}}
 /* goalie shuffles toward the shot */
 if(S.mode==='shot'){S.gk.amp=.1;const tgv=S.shot.v;const q=S.wd(-35.6,tgv*(S.shot.save?1:.4));S.gk.mesh.position.set(q[0],y,q[1])}else S.gk.amp=.3;
 /* wall-ball pair across the sideline end */
 S.b2.t+=dt/.8;if(S.b2.t>=1){S.b2.t=0;S.b2.a^=1}{const a=S.wa[S.b2.a],b=S.wa[S.b2.a^1],k=S.b2.t;S.ball2.position.set(a.x+(b.x-a.x)*k,y+1.4+Math.sin(k*Math.PI)*1.1,a.z+(b.z-a.z)*k)}
 /* face the ball (or the goal for the shooters) */
 const bx=S.ball.position.x,bz=S.ball.position.z;for(const p of S.ps){let tx=bx,tz=bz;if(S.wa.includes(p)){const o=S.wa[S.wa[0]===p?1:0];tx=o.x;tz=o.z}else if(S.sh2.includes(p)||p===S.gk2){const g=S.wd(36.576,0);tx=g[0];tz=g[1]}p.mesh.rotation.y=-yawTo(p.x,p.z,tx,tz)}}
