/* ---------- characters: movers on wheels and on foot, booths, Bevo, chapter houses, cameos ---------- */
const SL=new T.SphereGeometry(1,9,7),CL=(r,l)=>new T.CapsuleGeometry(r,l,2,7),BOX=bx,CON=(r,h,n=8)=>new T.ConeGeometry(r,h,n);
/* a standing person as merge pieces, facing -z. o: sh pt sk hair long hat hatc arms up specs beard skirt scale legs(false to skip) extra[] */
function folk(o={}){const sk=o.sk||pick(['#f0c8a4','#d9a27c','#b57b52','#8a5a3a','#5f3d28']),sh=o.sh||'#bf5700',pt=o.pt||'#2d3f5e',h=o.hair||pick(['#2b1b12','#4a2f1c','#6b4423','#a9793f','#151112']),P=[[CL(.2,.36),M(0,1.16,0,1.18,1,.74),sh],[SL,M(0,1.4,0,.3,.13,.16),sh],[SL,M(0,1.75,0,.14,.18,.16),sk],[CYL(.06,.07,.14,8),M(0,1.57,0),sk],[SL,M(0,1.81,.03,.155,.15,.165),h]];
 const arm=(s,up)=>up?P.push([CL(.07,.3),M(.33*s,1.58,0,1,1,1,0,0,-.35*s),sh],[CL(.05,.22),M(.43*s,1.92,0,1,1,1,0,0,-.12*s),sk],[SL,M(.45*s,2.1,0,.065,.085,.05),sk]):P.push([CL(.07,.22),M(.31*s,1.22,0,1,1,1,0,0,.14*s),sh],[CL(.05,.18),M(.345*s,1.04,-.02),sk],[SL,M(.36*s,.95,-.03,.06,.08,.06),sk]);arm(-1,o.up===2);arm(1,!!o.up);
 if(o.legs!==false)for(const s of[-1,1]){P.push([CL(.095,.58),M(.13*s,.44,0,1,1,1.05),o.skirt?sk:pt],[SL,M(.13*s,.04,-.07,.1,.07,.18),o.shoe||'#f2f2f2'])}
 if(o.long)P.push([SL,M(0,1.8,.04,.168,.165,.178),h],[CL(.115,.2),M(0,1.57,.115,1.15,1,.5),h],[CL(.04,.16),M(-.13,1.6,-.02),h],[CL(.04,.16),M(.13,1.6,-.02),h]);
 if(o.skirt)P.push([CYL(.19,.32,.42,10),M(0,.8,0,1,1,.85),o.skirt]);
 if(o.hat==='cowboy')P.push([CYL(.3,.31,.03,14),M(0,1.88,0,1,1,1.15),o.hatc||'#1b1b1c'],[CYL(.12,.155,.17,12),M(0,1.97,0),o.hatc||'#1b1b1c'],[CYL(.157,.157,.03,12),M(0,1.905,0),'#c9ccd1']);
 if(o.hat==='cap')P.push([SL,M(0,1.86,.01,.165,.11,.175),o.hatc||'#bf5700'],[CYL(.12,.13,.02,10),M(0,1.85,-.16,1,1,1.1),o.hatc||'#bf5700']);
 if(o.hat==='visor')P.push([CYL(.168,.168,.05,12),M(0,1.84,0),o.hatc||'#ffffff'],[CYL(.12,.13,.02,10),M(0,1.83,-.16,1,1,1.1),o.hatc||'#ffffff']);
 if(o.hat==='bow')P.push([SL,M(-.09,1.93,.1,.1,.06,.04),o.hatc||'#bf5700'],[SL,M(.09,1.93,.1,.1,.06,.04),o.hatc||'#bf5700']);
 if(o.hat==='band')P.push([CYL(.166,.168,.05,12),M(0,1.85,0),o.hatc||'#ffffff']);
 if(o.specs)P.push([BOX(.1,.06,.02),M(-.065,1.77,-.15),'#151515'],[BOX(.1,.06,.02),M(.065,1.77,-.15),'#151515']);
 if(o.beard)P.push([SL,M(0,1.655,-.075,.1,.085,.09),o.beard]);
 for(const e of o.extra||[])P.push(e);
 return P}
const put3=(P,m)=>P.map(([g,q,c])=>[g,m.clone().multiply(q),c]);
const clusters=[];/* static groups: one merged mesh each, hidden when far */
const vmL=new T.MeshLambertMaterial({vertexColors:true});
function cluster(P,x,z,far=190){const m=new T.Mesh(mergeS(P),vmL);m.castShadow=true;scene.add(m);clusters.push({m,x,z,far:touch?far*.6:far});return m}
const says=(say,x,y,z,o={})=>talkers.push({px:x,pz:z,y,mute:0,say,col:o.col,hh:o.hh,grp:o.grp});
const yawTo=(x,z,tx,tz)=>Math.atan2(tx-x,-(tz-z));
const at0=(x,z,yaw,s=1)=>M(x,Y(x,z),z,s,s,s,0,-yaw,0);
function tagSprite(t,sub,x,y,z,w=3){const c=document.createElement('canvas');c.width=512;c.height=112;const g=c.getContext('2d');g.fillStyle='rgba(21,35,63,.9)';g.fillRect(0,0,512,112);g.fillStyle='#fff';g.textAlign='center';g.textBaseline='middle';g.font='800 44px "Public Sans",Arial';g.fillText(t,256,sub?42:58,490);if(sub){g.fillStyle='#f2b27c';g.font='600 26px "Public Sans",Arial';g.fillText(sub,256,86,490)}const s=new T.Sprite(new T.SpriteMaterial({map:Object.assign(new T.CanvasTexture(c),{colorSpace:T.SRGBColorSpace}),fog:false}));s.scale.set(w,w*.219,1);s.position.set(x,y,z);scene.add(s);clusters.push({m:s,x,z,far:60});return s}

/* ---- movers ---- */
const movers=[];
{const wheel=(z,r)=>[[new T.TorusGeometry(r,.035,5,18),M(0,r,z,1,1,1,0,Math.PI/2),'#1c1c1e'],[CYL(.03,.03,.12,6),M(0,r,z,1,1,1,0,0,Math.PI/2),'#9aa0a3'],...[0,1,2].map(i=>[BOX(.012,r*1.9,.012),M(0,r,z,1,1,1,i*1.05),'#8d9295'])];
 const bike=c=>[...wheel(-.55,.34),...wheel(.55,.34),limb(V(0,.34,.55),V(0,.82,.18),.025,.025,c,5),limb(V(0,.34,.55),V(0,.32,0),.025,.025,c,5),limb(V(0,.32,0),V(0,.82,.18),.028,.028,c,5),limb(V(0,.32,0),V(0,.82,-.42),.03,.03,c,5),limb(V(0,.84,.18),V(0,.86,-.42),.028,.028,c,5),limb(V(0,.95,-.4),V(0,.34,-.55),.028,.028,'#3a3d40',5),[BOX(.52,.035,.035),M(0,.98,-.42),'#222'],[BOX(.15,.06,.26),M(0,.9,.2),'#222']];
 const scoot=c=>[[BOX(.17,.07,1.05),M(0,.14,0),'#e9e9e9'],limb(V(0,.15,-.48),V(0,1.16,-.4),.04,.035,c,6),[BOX(.48,.05,.05),M(0,1.17,-.4),'#333'],[SL,M(0,.11,-.5,.05,.12,.12),'#222'],[SL,M(0,.11,.5,.05,.12,.12),'#222']];
 const uni=[...wheel(0,.4),limb(V(0,.4,0),V(0,1,0),.03,.03,'#8d2f2f',5),[BOX(.16,.07,.28),M(0,1.02,0),'#222']];
 const lean=(P,y,z,rx)=>put3(P,M(0,y,z,1,1,1,rx));
 const fursuit=(a,b,ear)=>{const P=[[CL(.25,.38),M(0,1.12,0,1.15,1,.85),a],[SL,M(0,1.08,-.14,.2,.3,.1),b],[SL,M(0,1.74,0,.27,.25,.25),a],[SL,M(0,1.68,-.22,.13,.1,.15),b],[SL,M(0,1.72,-.36,.045,.035,.03),'#151515'],[SL,M(-.1,1.82,-.215,.05,.06,.03),'#ffffff'],[SL,M(.1,1.82,-.215,.05,.06,.03),'#ffffff'],[SL,M(-.1,1.82,-.24,.024,.034,.02),'#1a3a5f'],[SL,M(.1,1.82,-.24,.024,.034,.02),'#1a3a5f'],[CL(.09,.5),M(0,1,.42,1,1,1,-.9),a],[SL,M(0,1.28,.68,.12,.16,.12),b]];for(const s of[-1,1])P.push(ear==='tall'?[CL(.06,.22),M(.12*s,2.08,0,1,1,.6,0,0,-.15*s),a]:ear==='arm'?[SL,M(.2*s,1.98,.02,.07,.1,.04),a]:[CON(.1,.24),M(.16*s,2.02,0,1,1,.7,0,0,-.25*s),a],[CL(.09,.24),M(.36*s,1.2,0,1,1,1,0,0,.2*s),a],[SL,M(.42*s,.96,-.02,.11,.11,.12),b]);if(ear==='arm')for(let i=0;i<4;i++)P.push([new T.TorusGeometry(.27,.03,5,14),M(0,.95+i*.13,.02,1.05,1,.8,Math.PI/2),'#8d8478']);return P};
 const rex=[[SL,M(0,1.25,.05,.55,.85,.5),'#7d8a3a'],[SL,M(0,1.15,-.22,.36,.66,.32),'#b9b274'],[SL,M(0,2.25,-.25,.3,.32,.5),'#7d8a3a'],[BOX(.42,.1,.5),M(0,2.1,-.55),'#f4efe0'],[SL,M(-.2,2.42,-.4,.06,.06,.06),'#fff'],[SL,M(.2,2.42,-.4,.06,.06,.06),'#fff'],[SL,M(-.22,2.42,-.45,.03,.035,.03),'#111'],[SL,M(.22,2.42,-.45,.03,.035,.03),'#111'],[CON(.3,1.3),M(0,.85,.75,1,1,.8,2.2),'#7d8a3a'],[CL(.06,.16),M(-.42,1.55,-.35,1,1,1,1),'#7d8a3a'],[CL(.06,.16),M(.42,1.55,-.35,1,1,1,1),'#7d8a3a']];
 const ball=(c,x,y,z,r=.13)=>[SL,M(x,y,z,r,r,r),c];
 const hel=[[SL,M(0,1.78,.01,.2,.21,.22),'#ffffff'],[BOX(.02,.02,.2),M(0,1.96,0),'#bf5700'],[BOX(.26,.025,.03),M(0,1.7,-.22),'#8a8d90'],[BOX(.26,.025,.03),M(0,1.63,-.21),'#8a8d90'],[SL,M(-.28,1.42,0,.19,.12,.19),'#bf5700'],[SL,M(.28,1.42,0,.19,.12,.19),'#bf5700'],[BOX(.3,.26,.02),M(0,1.2,-.2),'#ffffff']];
 const T0=(say,n,v,mk,ped,legc,extra={})=>{for(let i=0;i<n;i++)movers.push({say,v,ped,legc:typeof legc==='function'?legc(i):legc,pieces:mk(i),...extra})};
 const bc=['#bf5700','#2f6bb0','#2d8a5a','#c9302c','#6b4fa0','#1b1b1c','#e0b12b'],sh=['#bf5700','#ffffff','#2d2d30','#c65f0c','#f3f0ea'];
 T0('bike',touch?5:9,7.2,i=>[...bike(bc[i%7]),...lean(folk({legs:false,sh:sh[i%5],long:i%2,hat:i%3?0:'cap',extra:[[SL,M(0,1.86,.01,.175,.12,.2),i%2?'#ffffff':'#333']]}),.13,.32,-.32)],'bike',i=>['#2d3f5e','#3b3b42','#c2b49a'][i%3]);
 T0('scoot',touch?5:9,5.6,i=>[...scoot(bc[(i+2)%7]),...put3(folk({sh:sh[(i+1)%5],long:i%2===0,hat:i%4===3?'cap':0,pt:['#2d3f5e','#3b3b42','#8a7d62'][i%3],skirt:i%4===2?'#2d2d30':0}),M(0,.17,.1,1,1,1,-.05))],0,null);
 T0('jock',2,5.4,i=>[...folk({legs:false,sh:'#bf5700',pt:'#fff'}),...hel,[SL,M(.3,1.12,-.22,.11,.11,.19),'#7a4322']],'run','#ffffff');
 T0('jock',2,5.2,i=>[...folk({legs:false,sh:'#ffffff',hat:'band',hatc:'#bf5700',long:i}),ball('#d2691e',.42,1,-.25)],'run','#bf5700');
 T0('jock',2,5.6,i=>[...folk({legs:false,sh:'#2d2d30',hat:'visor',long:!i,hair:i?undefined:'#d8b36a'})],'run','#1b1b1c');
 T0('jock',1,4.4,()=>[...folk({legs:false,sh:'#bf5700',long:true}),[CYL(.03,.03,3.2,6),M(.34,1.35,0,1,1,1,Math.PI/2-.06),'#e8d9b0'],[BOX(.2,.02,.6),M(.34,1.25,-1.7),'#bf5700']],'run','#2d2d30');
 T0('jock',1,4.8,()=>[...folk({legs:false,sh:'#ffffff',long:true,hat:'band',hatc:'#bf5700'}),[CYL(.035,.045,.85,8),M(.42,1.3,-.1,1,1,1,-.5),'#c9a063']],'run','#ffffff');
 T0('fur',1,2,()=>fursuit('#d9722b','#f6efe2'),'run','#4a2a18',{hh:2.9,rare:true});T0('fur',1,1.9,()=>fursuit('#6f7f92','#e9eef2'),'run','#56646f',{hh:2.9,rare:true});T0('fur',1,2.1,()=>fursuit('#5fb6c9','#f2b6d2','tall'),'run','#4c9aac',{hh:3,rare:true});T0('fur',1,1.8,()=>fursuit('#b5a58f','#e6dac6','arm'),'run','#9d8d77',{hh:2.9,rare:true});
 T0('rex',1,2.2,()=>rex,'run','#7d8a3a',{hh:3.2});
 T0('uni',1,3.4,()=>[...uni,...put3(folk({legs:false,sh:'#c9302c',hat:'cap',hatc:'#e0b12b',up:2}),M(0,.22,0)),ball('#e0b12b',-.3,2.75,-.1,.1),ball('#2f6bb0',0,3.05,-.1,.1),ball('#2d8a5a',.3,2.7,-.1,.1)],'bike','#2d3f5e',{hh:3.4});
 T0('guide',1,1.3,()=>[...folk({legs:false,sh:'#bf5700',hat:'cap',up:1,long:true}),limb(V(.46,2.1,0),V(.46,2.9,0),.015,.015,'#555',5),[BOX(.4,.26,.02),M(.67,2.78,0),'#ffffff']],'run','#c2b49a',{back:true});
 for(const m of movers){m.g=new T.Group();const b=new T.Mesh(mergeS(m.pieces),vmL);b.castShadow=true;m.g.add(b);if(m.legc){const mk=()=>{const l=new T.Mesh(legG,pm(m.legc));m.g.add(l);l.position.set(0,m.ped==='bike'?(m.say==='uni'?1.02:.94):.84,m.ped==='bike'?.2:0);return l};m.L=mk();m.R=mk();m.L.position.x=-.13;m.R.position.x=.13;if(m.say==='uni')m.L.position.z=m.R.position.z=0}m.g.visible=false;scene.add(m.g);talkers.push(m);m.mute=0;m.pieces=null}}
function spawnM(n,first){const c=[];for(let k=0;k<70;k++){const q=pick(good),d=Math.hypot(q.x-me.x,q.z-me.z);if(d<105&&(first||d>45)&&q.e.some(e=>e[0].ok&&e[2].cls!=='r'))c.push(q)}const q=pick(c)||near(me.x+rnd(-90,90),me.z+rnd(-90,90));n.a=q;n.b=(pick(q.e)||[q])[0];n.x=q.x;n.z=q.z;n.off=rnd(-1.6,1.6);n.ph=rnd(TAU);n.yaw=rnd(TAU);n.y=undefined}
let bump=0;
let furOut=0;
function tickZany(dt){bump-=dt;for(const n of movers){if(n.rare){if(n.wait===undefined)n.wait=rnd(40,260);if(!n.a){n.wait-=dt;if(n.wait>0||furOut>0){n.g.visible=false;n.px=undefined;continue}}else if(Math.hypot(n.x-me.x,n.z-me.z)>118){n.a=null;n.wait=rnd(150,420);furOut=Math.max(0,furOut-1);n.g.visible=false;n.px=undefined;continue}if(!n.a)furOut++}const pd=Math.hypot((n.x??1e6)-me.x,(n.z??1e6)-me.z);if(!n.a||pd>125||(n.stuck||0)>4){spawnM(n,!n.a);n.stuck=0}
  const dx=n.b.x-n.x,dz=n.b.z-n.z,d=Math.hypot(dx,dz)||1e-6,v=n.v*(n.say==='bike'&&pd<5?.75:1);
  if(d<Math.max(.5,v*dt)){const o=n.b.e.filter(e=>e[0]!==n.a&&e[0].ok),s=o.filter(e=>e[2].cls!=='r'),nx=(pick(s.length?s:o)||[n.a])[0];const rd=o.find(e=>e[0]===nx);if(rd)n.tOff=rd[2].cls==='r'?(n.off<0?-1:1)*(rd[2].w/2+(n.say==='bike'||n.say==='scoot'?-1.1:1.5)):clamp(n.off,-1.6,1.6);n.a=n.b;n.b=nx}else{if(n.tOff!==undefined)n.off=lerp(n.off,n.tOff,1-Math.exp(-dt*2.5));n.x+=dx/d*v*dt;n.z+=dz/d*v*dt;let t=Math.atan2(dx,-dz)-n.yaw;t=Math.atan2(Math.sin(t),Math.cos(t));n.yaw+=t*Math.min(1,dt*7)}
  let X=n.x+Math.cos(n.yaw)*n.off,Z=n.z+Math.sin(n.yaw)*n.off;if(!free(X,Z)){X=n.x;Z=n.z}{const c={x:X,z:Z};collide(c,.6);X=c.x;Z=c.z}n.px=X;n.pz=Z;n.y=floorAt(X,Z,(n.y??Y(X,Z))+.3);n.ph+=v*dt*(n.ped==='bike'?1.1:1.25);
  n.g.visible=!ins;n.g.position.set(X,n.y+(n.ped==='run'?Math.abs(Math.sin(n.ph))*.07:0),Z);n.g.rotation.y=-n.yaw+(n.back?Math.PI:0);
  if(n.L){const s=n.ped==='bike'?Math.sin(n.ph)*.5:Math.sin(n.ph)*(n.v>4?.95:.6);n.L.rotation.x=n.ped==='bike'?.45+s:s;n.R.rotation.x=n.ped==='bike'?.45-s:-s}
  if(mode==='play'&&!ins&&pd<1.15&&bump<0&&!me.air&&Math.abs(n.y-me.y)<3){bump=5;if(n.say==='fur'||n.say==='rex'){st.cool=Math.min(100,st.cool+25);toast(n.say==='fur'?'High five. You feel 25% cooler.':'The dinosaur waved. Tiny arms, big heart.',2.4);chime([523,784])}else if(n.say==='bike'||n.say==='scoot'||n.say==='uni'){st.slow=Math.max(st.slow,.6);toast(n.say==='bike'?'“On your left!”':n.say==='uni'?'You bumped the unicycle. It’s fine. Somehow.':'A scooter clipped you.',1.8);blip(190,.14)}}}
 for(const c of clusters){const d=Math.hypot(c.x-me.x,c.z-me.z);c.m.visible=mode!=='title'&&!ins&&d<c.far}
 if(BEVO){BEVO.head.rotation.y=Math.sin(time*.5)*.22;BEVO.head.rotation.x=Math.sin(time*.8)*.05;BEVO.tail.rotation.z=Math.sin(time*2.1)*.3}}

/* ---- Bevo and the Silver Spurs, outside the west gate ---- */
let BEVO=null;
{const g0=GATES[0];let bx1=null;for(const[dx,dz]of[[-9,10],[-9,-10],[-14,6],[-6,16],[-12,-16],[-20,0],[0,18]]){const x=g0.x+dx,z=g0.z+dz;if([[0,0],[5,0],[-5,0],[0,5],[0,-5]].every(([a,b])=>free(x+a,z+b))&&!inTrees.some(t=>Math.hypot(t[0]-x,t[1]-z)<5)&&!ways.some(w=>w.cls==='r'&&w.p.some((p,i)=>i&&segDist(x,z,[w.p[i-1][0],w.p[i-1][1],p[0],p[1]])[0]<w.w/2+4))){bx1=[x,z];break}}if(!bx1)bx1=[g0.x-9,g0.z+10];
 const[x,z]=bx1,y=Y(x,z),o='#b4551f',w='#efe4d2',yaw=-Math.PI/2+.35,G=new T.Group(),mk=P=>{const m=new T.Mesh(mergeS(P),vmL);m.castShadow=true;return m};
 const body=[[CL(.52,1.35),M(0,1.35,.1,1,1,1.12,Math.PI/2),o],[SL,M(0,1.5,-.75,.5,.52,.5),o],[SL,M(0,1.42,.95,.5,.5,.42),o],[SL,M(.28,1.5,.1,.3,.34,.5),w],[SL,M(-.3,1.35,.55,.26,.3,.36),w],[SL,M(0,.95,.1,.36,.2,.8),w],[CL(.3,.5),M(0,1.72,-1.05,1,1,1,.9),o]];
 for(const[a,b]of[[-.3,-.75],[.3,-.75],[-.3,.95],[.3,.95]])body.push([CYL(.15,.1,1,8),M(a,.55,b),b>0?o:w],[CYL(.1,.11,.14,8),M(a,.07,b),'#3a2d22']);G.add(mk(body));
 const hd=[[SL,M(0,0,-.1,.23,.28,.42),o],[SL,M(0,-.08,-.45,.17,.16,.2),w],[SL,M(0,.08,-.16,.09,.2,.36),w],[SL,M(-.16,.08,-.22,.04,.05,.04),'#15110d'],[SL,M(.16,.08,-.22,.04,.05,.04),'#15110d'],[SL,M(-.3,.06,.12,.16,.06,.1),o],[SL,M(.3,.06,.12,.16,.06,.1),o],[SL,M(-.06,-.1,-.63,.025,.025,.02),'#3a2320'],[SL,M(.06,-.1,-.63,.025,.025,.02),'#3a2320']];
 for(const s of[-1,1]){const pts3=[[.15,.2,.05],[.5,.28,.05],[.9,.26,-.02],[1.2,.36,-.1],[1.38,.58,-.16]];for(let i=0;i+1<pts3.length;i++){const a=pts3[i],b=pts3[i+1];hd.push(limb(V(a[0]*s,a[1],a[2]),V(b[0]*s,b[1],b[2]),.1-i*.02,.085-i*.02,i>2?'#3d3026':'#e8dcc0',7))}}
 hd.push([new T.TorusGeometry(.2,.02,5,14),M(0,-.04,-.34,1,1,1),'#3a2416']);const head=new T.Group();head.add(mk(hd));head.position.set(0,2.02,-1.5);G.add(head);const tail=new T.Group();tail.add(mk([limb(V(0,0,0),V(0,-.95,.12),.05,.03,o,6),[SL,M(0,-1.05,.13,.08,.16,.08),'#4a3020']]));tail.position.set(0,1.75,1.42);G.add(tail);G.position.set(x,y,z);G.rotation.y=-yaw;G.scale.setScalar(1.08);scene.add(G);clusters.push({m:G,x,z,far:260});BEVO={x,z,head,tail,cd:0};
 const P=[],spur=(dx,dz,o2)=>{const X=x+dx,Z=z+dz;P.push(...put3(folk({sh:'#1f1f22',pt:'#e6dcc4',shoe:'#3a2416',hat:'cowboy',hatc:'#111113',extra:[[BOX(.2,.34,.02),M(0,1.2,-.165),'#ffffff'],[SL,M(.12,1.32,-.16,.035,.035,.02),'#d5d8dd'],[CYL(.1,.12,.05,8),M(.13,.14,.06),'#d5d8dd']],...o2}),at0(X,Z,yawTo(X,Z,x+(dx>0?20:-20),z+dz*3))));says('spurs',X,Y(X,Z),Z,{col:'#1f1f22',grp:'spurs',hh:2.75})};
 spur(-2.2,2.1,{});spur(2.5,2,{long:true,hair:'#6b4423'});spur(-2,-2.4,{});spur(2.4,-2.1,{up:1});
 /* low rail pen and hay */
 for(let i=0;i<14;i++){const a=i/14*TAU;if(i===3||i===4)continue;const p=[x+Math.cos(a)*4.1,z+Math.sin(a)*4.1],q=[x+Math.cos(a+TAU/14)*4.1,z+Math.sin(a+TAU/14)*4.1],yp=Y(...p),yq=Y(...q);P.push([CYL(.06,.06,1.2,7),M(p[0],yp+.6,p[1]),'#8b6a45']);for(const h of[.55,1.05])P.push(limb(V(p[0],yp+h,p[1]),V(q[0],yq+h,q[1]),.035,.035,'#bf5700',5))}
 P.push([BOX(1.1,.6,.7),M(x-1.6,Y(x-1.6,z-.4)+.3,z-.4),'#cfae4e'],[BOX(1,.55,.65),M(x-1.4,Y(x-1.4,z+.6)+.28,z+.6,1,1,1,0,.5),'#c4a243']);cluster(P,x,z,220);tagSprite('BEVO','with the Silver Spurs',x,y+4.2,z,3.4)}

/* ---- tables along Speedway ---- */
const TABLES=[],ORGS=[['Film Society','#5b2a6b'],['Orange Jackets','#bf5700','spirit'],['Chess Club','#23324f'],['Rowing','#2f6bb0'],['Texas Wranglers','#8a3b12','spirit'],['Solar Car','#d9a520'],['Improv Troupe','#c9302c'],['Squirrel Watch','#6b4423'],['Texas Angels','#b23a6b','spirit'],['A Capella','#2d8a5a'],['Robotics','#3b3b42'],['Nap Society','#6f7fb0'],['Texas Spirits','#bf5700','spirit'],['Bike Co-op','#1f7a6b'],['Quiz Bowl','#7a1f2b'],['Garden Club','#4b7f3a'],['Anime Club','#a0418c'],['Pre-Health','#2a7f9e'],['Tejas Club','#8a3b12','spirit'],['Salsa Dancing','#d2492a']];
{const seg=[];for(const w of ways)if(w.name==='Speedway'&&w.cls==='p')for(let i=0;i+1<w.p.length;i++){const a=w.p[i],c=w.p[i+1],L=Math.hypot(c[0]-a[0],c[1]-a[1]);if(L>.5)seg.push({a,c,L})}seg.sort((p,q)=>q.a[1]-p.a[1]);let acc=6,k=0;const tops=[];
 for(const s of seg){while(acc<s.L&&k<ORGS.length){const t=acc/s.L,ux=(s.c[0]-s.a[0])/s.L,uz=(s.c[1]-s.a[1])/s.L,side=k%2?1:-1,ox=-uz*side,oz=ux*side,d=4.7,x=s.a[0]+ux*acc+ox*d,z=s.a[1]+uz*acc+oz*d;acc+=19;
   if(z<-190||z>400||[[0,0],[1.6,0],[-1.6,0],[0,1.6],[0,-1.6]].some(([a,b])=>!free(x+a,z+b))||inTrees.some(q=>Math.hypot(q[0]-x,q[1]-z)<1.6)||(window.__lamps||[]).some(p=>Math.hypot(p[0]-x,p[1]-z)<1.9)||TABLES.some(q=>Math.hypot(q.x-x,q.z-z)<10))continue;
   const[n,col,sp]=ORGS[k++],yw=yawTo(x,z,x-ox,z-oz),m=at0(x,z,yw),P=[],C2=(dx,dz)=>V(dx,0,dz);
   /* tent, table, cloth, people behind */
   for(const[a,b]of[[-1.35,-.9],[1.35,-.9],[-1.35,1.3],[1.35,1.3]])P.push([CYL(.035,.035,2.35,6),M(a,1.17,b),'#e6e6e4']);P.push([new T.ConeGeometry(2.1,.75,4,1,false,Math.PI/4),M(0,2.7,.2,1,1,.85),col],[BOX(2.95,.2,.03),M(0,2.28,-.98),col],[BOX(1.9,.76,.75),M(0,.39,-.55),col],[BOX(1.95,.05,.8),M(0,.79,-.55),'#f4f1ea'],[BOX(.3,.16,.22),M(-.6,.9,-.5),'#c9a063'],[BOX(.4,.02,.3),M(.1,.83,-.6),'#f2d24b'],[CYL(.12,.1,.16,8),M(.65,.9,-.5),'#c9302c']);
   P.push(...put3(folk({sh:k%3?'#bf5700':'#ffffff',long:k%2===0,hat:k%4===1?'cap':0,up:k%3===0?1:0}),M(-.5,0,.35)),...put3(folk({sh:col,long:k%2===1,hair:k%5?undefined:'#d8b36a'}),M(.55,0,.45)));
   cluster(put3(P,m),x,z,170);const b=new T.Mesh(new T.PlaneGeometry(1.8,.5),new T.MeshLambertMaterial({map:signTex(n,col)}));b.position.copy(V(0,.42,-.94).applyMatrix4(m));b.rotation.y=-yw+Math.PI;scene.add(b);clusters.push({m:b,x,z,far:110});const tp=b.clone();tp.scale.set(1.5,.75,1);tp.position.copy(V(0,2.28,-1.01).applyMatrix4(m));scene.add(tp);clusters.push({m:tp,x,z,far:140});
   TABLES.push({x,z,n,sp,cd:0});says(sp?'spirit':'table',x,Y(x,z),z,{grp:'t'+k,hh:2.9})}acc-=s.L}}
const FREE=[['free pizza',()=>{st.boost=8;st.bk=1.4;return'Free pizza from '}],['a koozie',()=>{st.cool=100;return'A cold koozie from '}],['a sticker',()=>{st.luck=true;return'A lucky sticker from '}],['a fan',()=>{st.chill=20;return'A paper fan from '}],['a tote bag',()=>{st.flyers++;return'Another tote bag from '}]];

/* ---- people outside the chapter houses ---- */
{HOUSES.forEach((h,hi)=>{const b=h.b;let f=null;b.poly.forEach((a,i)=>{const c=b.poly[(i+1)%b.poly.length],L=Math.hypot(c[0]-a[0],c[1]-a[1]);if(L<5)return;const nx=(c[1]-a[1])/L,nz=-(c[0]-a[0])/L,mx=(a[0]+c[0])/2,mz=(a[1]+c[1])/2;if(!free(mx+nx*5,mz+nz*5))return;const r=near(mx+nx*7,mz+nz*7),sc=Math.hypot(r.x-mx,r.z-mz)-Math.min(L,20)*.4;if(!f||sc<f.sc)f={sc,nx,nz,mx,mz,ux:(c[0]-a[0])/L,uz:(c[1]-a[1])/L}});if(!f)return;
 const P=[],s=h.k==='s',cx=f.mx+f.nx*6,cz=f.mz+f.nz*6,pal=s?['#bf5700','#f3b8cf','#ffffff','#cfe3f2','#e9c46a']:['#bf5700','#a9c8e8','#ffffff','#2f5c9e','#d9d2c0'];
 for(let i=0;i<4;i++){const u=(i-1.5)*1.9+((hi*7+i*3)%5)*.15,d=5.2+(i%2)*1.5,x=f.mx+f.nx*d+f.ux*u,z=f.mz+f.nz*d+f.uz*u;if(!free(x,z))continue;P.push(...put3(folk({sh:pal[(hi+i)%5],pt:s?'#2d3f5e':['#c2b49a','#2d3f5e','#b04a3a','#8a7d62'][(hi+i)%4],long:s,skirt:s&&i%2?['#ffffff','#bf5700','#2d3f5e'][(hi+i)%3]:0,hat:s?(i===1?'bow':0):(['cap','visor',0,'cowboy'][(hi+i)%4]),hatc:i%2?'#bf5700':'#ffffff',hair:s?['#d8b36a','#6b4423','#2b1b12','#8c3f1f','#151112'][(hi+i)%5]:undefined,specs:!s&&i%2,up:i===2?1:0}),at0(x,z,yawTo(x,z,x+f.nx*5-f.ux*u*.8,z+f.nz*5-f.uz*u*.8))));says(s?'soror':'frat',x,Y(x,z),z,{grp:'h'+hi,col:s?'#b23a6b':'#23456f'})}
 const pr=(u,d,Q)=>{const x=f.mx+f.nx*d+f.ux*u,z=f.mz+f.nz*d+f.uz*u;if(free(x,z))P.push(...put3(Q,at0(x,z,yawTo(x,z,x+f.nx,z+f.nz))))};
 if(!s){if(hi%3===0)pr(5.2,6,[[CYL(.42,.3,.5,12),M(0,.85,0),'#1c1c1e'],[CYL(.03,.03,.7,5),M(-.2,.35,0),'#333'],[CYL(.03,.03,.7,5),M(.2,.35,0),'#333'],[SL,M(0,1.1,.1,.42,.2,.42),'#1c1c1e'],[SL,M(0,1.6,.1,.12,.2,.12),'#d8d8d8']]);if(hi%3===1)for(const s2 of[-1,1])pr(5.4,6+s2*2.6,[[BOX(.65,.06,1.1),M(0,.22,0,1,1,1,.22*s2),'#bf5700'],[CYL(.09,.09,.08,10),M(0,.3,.15*s2),'#1a1a1a']]);if(hi%3===2)pr(5.2,6,[[BOX(1.9,.32,.8),M(0,.35,0),'#7a5a3c'],[BOX(1.9,.6,.2),M(0,.7,.38),'#7a5a3c'],[BOX(.22,.5,.8),M(-.95,.5,0),'#7a5a3c'],[BOX(.22,.5,.8),M(.95,.5,0),'#7a5a3c']]);pr(-5.2,6,[[BOX(.75,.42,.45),M(0,.22,0),'#bf5700'],[BOX(.77,.08,.47),M(0,.46,0),'#ffffff']])}
 else{pr(5,5.6,[[BOX(1.5,.06,1),M(0,.75,0),'#ffffff'],[CYL(.04,.04,.75,6),M(-.6,.37,0),'#ccc'],[CYL(.04,.04,.75,6),M(.6,.37,0),'#ccc'],[CYL(.14,.12,.2,9),M(-.3,.88,0),'#f3b8cf'],[BOX(.4,.1,.3),M(.3,.83,0),'#bf5700']]);pr(-5,5.6,[[CYL(.015,.015,1.5,5),M(-.6,.75,0),'#888'],[CYL(.015,.015,1.5,5),M(.6,.75,0),'#888'],[BOX(1.5,.75,.04),M(0,1.4,0),pal[hi%5]],[SL,M(0,1.4,-.04,.2,.18,.03),'#ffffff']])}
 if(P.length)cluster(P,cx,cz,150)});
 /* spirit group members by their mapped pavilion */
 const pv=blds.find(b=>/Cowboys Pavil/.test(b.name));if(pv){const P=[],q=near(pv.cx,pv.cz);for(let i=0;i<3;i++){const x=q.x+(i-1)*1.4,z=q.z+(i%2)*1.1;if(!free(x,z))continue;P.push(...put3(folk({sh:'#bf5700',hat:'cowboy',hatc:'#f1ece0',long:i===1}),at0(x,z,yawTo(x,z,x,z+5))));says('spirit',x,Y(x,z),z,{grp:'pv'})}if(P.length)cluster(P,q.x,q.z,160)}}

/* ---- cameos: parody, invented lines ---- */
const CAMEOS=[];
{const ax=[FIELD[0][0]-FIELD[3][0],FIELD[0][1]-FIELD[3][1]],aL=Math.hypot(...ax),ux=ax[0]/aL,uz=ax[1]/aL,vx=-uz,vz=ux,fld=(a,b)=>[FC[0]+ux*a+vx*b,FC[1]+uz*a+vz*b],nearT=(c,dx,dz)=>{const t=targets[c];if(!t)return null;const q=near(t.n.x+dx,t.n.z+dz);return[q.x+1.6,q.z+1.2]};
 const cam1=(n,say,p,face,o,s=1)=>{if(!p)return;let[x,z]=p;if(!onField(x,z)&&!free(x,z)){const q=near(x,z);x=q.x;z=q.z}cluster(put3(folk(o),at0(x,z,yawTo(x,z,...face(x,z)),s)),x,z,200);says(say,x,Y(x,z),z,{col:'#15233f',grp:'c'+say,hh:2.7*s});tagSprite(n,'cameo, parody',x,Y(x,z)+2.35*s,z,1.9);CAMEOS.push({n,x,z})};
 const ctr=()=>FC,fr=(dx,dz)=>(x,z)=>[x+dx,z+dz],SD=aL/2+3.2;
 cam1('Matthew McConaughey','mcc',fld(-SD,6),ctr,{sh:'#bf5700',pt:'#f1ece0',sk:'#d9a27c',hair:'#7a5430',long:true,specs:true,beard:'#8a6440',up:1,shoe:'#3a2416'});
 cam1('Steve Sarkisian','sark',fld(-SD,-9),ctr,{sh:'#ffffff',pt:'#2d2d30',sk:'#e0b48f',hair:'#2b1b12',hat:'visor',hatc:'#bf5700',extra:[[new T.TorusGeometry(.17,.018,5,14,Math.PI),M(0,1.8,0,1,1,1),'#151515'],[SL,M(-.17,1.76,0,.04,.06,.05),'#151515'],[CYL(.01,.01,.16,5),M(-.12,1.68,-.12,1,1,1,1.2),'#151515'],[BOX(.3,.22,.02),M(.3,1.15,-.3,1,1,1,-.6),'#f6f0dc']]});
 cam1('Shane Gillis','shane',fld(-SD,14),ctr,{sh:'#2d2d30',pt:'#2d3f5e',sk:'#f0c8a4',hair:'#6b4423',hat:'cap',hatc:'#1b1b1c',beard:'#7a5a3a',extra:[[CL(.24,.3),M(0,1.14,-.02,1.2,1,.9),'#2d2d30'],[CYL(.06,.05,.2,8),M(.4,1.06,-.16),'#f3f0ea']]},1.04);
 cam1('Vince Young','vy',fld(8,46),ctr,{sh:'#ffffff',pt:'#ffffff',sk:'#6b432c',hair:'#151112',up:1,extra:[[BOX(.26,.26,.02),M(0,1.2,-.2),'#bf5700'],[SL,M(-.34,1.1,-.18,.11,.11,.19),'#7a4322']]},1.1);
 cam1('Kevin Durant','kd',nearT('GRE',10,4),fr(-5,0),{sh:'#2d2d30',pt:'#2d2d30',sk:'#6b432c',hair:'#151112',beard:'#151112',extra:[[SL,M(.42,1,-.2,.14,.14,.14),'#d2691e']]},1.2);
 cam1('Willie Nelson','willie',[near(-238,-25).x-1.2,near(-238,-25).z],fr(6,0),{sh:'#1f1f22',pt:'#2d3f5e',sk:'#e0b48f',hair:'#b5aca0',hat:'band',hatc:'#c9302c',beard:'#d8d3c8',extra:[[CL(.035,.5),M(-.17,1.45,-.06),'#b5aca0'],[CL(.035,.5),M(.17,1.45,-.06),'#b5aca0'],[SL,M(.05,1.05,-.24,.24,.2,.07),'#c58a3c'],[BOX(.06,.04,.8),M(-.42,1.2,-.24,1,1,1,0,Math.PI/2,0),'#4a2f1c']]});
 cam1('Michael Dell','dell',(()=>{const b=blds.find(b=>/Dobie Twenty21/.test(b.name))||targets.GDC?.b;return b?[near(b.cx+20,b.cz+10).x,near(b.cx+20,b.cz+10).z+1]:null})(),fr(5,0),{sh:'#e9eef2',pt:'#2d2d30',sk:'#f0c8a4',hair:'#4a3728',extra:[[BOX(.5,.5,.5),M(.75,.25,-.2),'#c9a063'],[BOX(.4,.32,.04),M(0,1.12,-.32,1,1,1,-.3),'#2a7f9e']]});
 cam1('Scottie Scheffler','schef',[near(-21,200).x+6,near(-21,200).z],fr(-6,0),{sh:'#ffffff',pt:'#c2b49a',sk:'#f0c8a4',hair:'#6b4423',hat:'cap',hatc:'#ffffff',beard:'#7a5a3a',extra:[[CYL(.015,.015,1,5),M(.2,.55,-.3,1,1,1,-.3),'#9aa0a3'],[BOX(.16,.06,.08),M(.22,.06,-.44),'#6f7679'],[SL,M(-.1,.03,-.55,.04,.04,.04),'#fff']]},1.06);
 cam1('Wes Anderson','wes',nearT('HRC',4,-4),fr(0,-6),{sh:'#c8a24b',pt:'#b5893a',sk:'#f0c8a4',hair:'#7a5430',long:true,extra:[[BOX(.16,.5,.02),M(0,1.25,-.17),'#f3e7d6'],[CYL(.06,.06,.16,8),M(.2,1.62,-.24,1,1,1,Math.PI/2),'#222']]});}

function spotAct(){if(st.fly)return null;if(BEVO&&Math.hypot(BEVO.x-me.x,BEVO.z-me.z)<5.6)return['E  Pet Bevo',()=>{st.bless=60;st.cool=100;chime([392,523,659,784]);toast(BEVO.cd>0?'Bevo leans in. He likes you.':'Bevo’s blessing. Rivals run from you for a minute.',3);BEVO.cd=1}];
 for(const t of TABLES)if(Math.hypot(t.x-me.x,t.z-me.z)<3)return['E  Talk to '+t.n,()=>{if(t.cd>time){toast(t.n+': “'+deal(t.sp?'spirit':'table')+'”',3);return}t.cd=time+40;const f=pick(FREE);toast(f[1]()+t.n+'. “'+deal(t.sp?'spirit':'table')+'”',3.6);chime([523,659])}];if(!st.leg){const q=infoNear();if(q&&infoSeen.has(q))return['E  About '+q.n,()=>toast(q.n+'. '+q.t,6)]}return null}

/* map labels */
for(const h of HOUSES)PINS.push({x:h.x,z:h.z,s:h.n,bg:h.k==='s'?'#f6cfe0':'#cfe0f3',fg:'#15233f'});
for(const t of TABLES)if(t.sp)PINS.push({x:t.x,z:t.z,s:t.n,bg:'#f7c79a',fg:'#15233f'});
PINS.push({x:BEVO.x,z:BEVO.z,s:'Bevo and Silver Spurs',bg:'#bf5700',fg:'#ffffff'});{const pv=blds.find(b=>/Cowboys Pavil/.test(b.name));if(pv)PINS.push({x:pv.cx,z:pv.cz,s:'Texas Cowboys Pavilion',bg:'#f7c79a',fg:'#15233f'})}

/* landmark notes: a short fact the first time you walk up, and on E after that */
const INFO=(window.__info||[]).filter(q=>isFinite(q.x)&&isFinite(q.z)&&q.n);const infoSeen=new Set();let infoT=0;
function infoNear(){let b=null,m=1e9;for(const q of INFO){const d=Math.hypot(q.x-me.x,q.z-me.z);if(d<(q.r||4)+1.5&&d<m){m=d;b=q}}return b}
function infoTick(dt){if((infoT-=dt)>0)return;infoT=.5;if(mode!=='play'||ins||st.leg||st.fly||Math.abs((me.y??0)-Y(me.x,me.z))>4)return;const q=infoNear();if(q&&!infoSeen.has(q)&&tt<=0){infoSeen.add(q);toast(q.n+'. '+q.t,5.5)}}
