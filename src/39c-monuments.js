/* ---------- 39c monuments: statues, memorials and historical markers outside the UT Landmarks art collection ----------
   Original simplified forms with real silhouettes. Positions and facts: data-prep/monuments.md. Runs after 39-landmarks and 39b-holiday. */
{
const MC={},mc=h=>MC[h]||(MC[h]=C(h));
const BZ=mc('#58492e'),BZ2=mc('#6d5f3a'),BZD=mc('#3f3421'),GRA=mc('#8f8c86'),GRA2=mc('#74716c'),PINK=mc('#a5705f'),LIME=mc('#dccfb2'),LIME2=mc('#c4b797'),BLK=mc('#26272a'),WOOD=mc('#7d6a4e'),WOOD2=mc('#5f4f3a');
const rp=(x,z,rot,u,v)=>[x+u*Math.cos(rot)-v*Math.sin(rot),z+u*Math.sin(rot)+v*Math.cos(rot)];
const okM=(x,z)=>x>X0+20&&x<X1-20&&z>Z0+20&&z<Z1-20&&free(x,z)&&!onRoadAt(x,z,.4);
const nf=(x,z,R=10)=>{if(okM(x,z))return[x,z];for(let r=1.5;r<=R;r+=1.5)for(let k=0;k<12;k++){const t=k/12*TAU,px=x+Math.cos(t)*r,pz=z+Math.sin(t)*r;if(okM(px,pz))return[px,pz]}return null};
const CH=new Map(),cg=(x,z)=>{const k=Math.floor(x/260)+'|'+Math.floor(z/260);return CH.get(k)||CH.set(k,new Geo()).get(k)};
const PL=new Map(),pg=(x,z)=>{const k=Math.floor(x/260)+'|'+Math.floor(z/260);return PL.get(k)||PL.set(k,new Geo()).get(k)};
const PQ=[];/* plaques: [text, x,y,z, facing, w, h, kind] */
const INFO=window.__info=window.__info||[];window.__pins=window.__pins||[];
const pin=(x,z,s)=>window.__pins.push({x,z,s,bg:'#e7dcc0',fg:'#15233f'});
const info=(x,z,n,t,r=4)=>INFO.push({x,z,r,n,t});
const CLR=window.__monClear=window.__monClear||[];
const clear=(x,z,r)=>{CLR.push([x,z,r]);try{if(typeof CLEAR!=='undefined'&&Array.isArray(CLEAR))CLEAR.push([x,z])}catch(e){}};
const safe=(f)=>{try{f()}catch(e){console.warn('monument',e)}};
const plaque=(t,x,y,z,face,w=.6,h=.22,kind=0)=>PQ.push([t,x,y,z,face,w,h,kind]);
const lm=(G,a,b,r,c,n)=>{if(Math.abs(b[0]-a[0])+Math.abs(b[1]-a[1])<1e-3)b=[b[0]+.003,b[1]+.003,b[2]];limb0(G,a,b,r,c,n)};
const ball=(G,x,y,z,r,c)=>{cyl(G,x,y-r*.7,z,r*.55,r,r*.7,c,8);cyl(G,x,y,z,r,r*.5,r*.7,c,8)};

/* stepped base: returns top y */
function base(G,x,y,z,rot,w,d,h,c1=GRA,c2=GRA2){box(G,x,y-.3,z,w+.5,.55,d+.5,c2,rot);box(G,x,y+.2,z,w,h,d,c1,rot);box(G,x,y+.2+h,z,w+.18,.14,d+.18,c2,rot);return y+.34+h}

/* standing human figure; H = total height. o: stride, coat (skirt length 0..), robe, L/R hand targets [u,v,h] in H units, hat, deco(q,G,c) */
function fig(G,x,y,z,rot,H,o={}){const c=o.col||BZ,q=(u,v,h)=>{const p=rp(x,z,rot,u*H,v*H);return[p[0],y+h*H,p[1]]},st=o.stride||0;
 if(o.robe){cyl(G,x,y,z,.15*H,.1*H,.52*H,c,10)}else{for(const s of[-1,1]){const fu=s*st*.5;lm(G,q(0,s*.05,.5),q(fu,s*.055,.04),.046*H,c,6);lm(G,q(fu-.01,s*.055,.03),q(fu+.08,s*.055,.012),.034*H,c,5)}
  if(o.coat)cyl(G,x,y+(.5-o.coat)*H,z,.13*H,.105*H,o.coat*H,c,9)}
 cyl(G,x,y+.47*H,z,.1*H,.118*H,.34*H,c,9);cyl(G,x,y+.78*H,z,.118*H,.06*H,.06*H,c,9);cyl(G,x,y+.83*H,z,.035*H,.032*H,.06*H,c,6);ball(G,...(()=>{const p=q(.008,0,.915);return p})(),.058*H,c);
 for(const[s,hd]of[[1,o.L||[.02,.15,.5]],[-1,o.R||[.02,-.15,.5]]]){const sh=q(0,s*.125,.79),hn=q(hd[0],hd[1],hd[2]),el=[(sh[0]+hn[0])/2,(sh[1]+hn[1])/2-.05*H,(sh[2]+hn[2])/2];el[0]+=-Math.sin(rot)*s*.025*H*0+0;lm(G,sh,el,.04*H,c,6);lm(G,el,hn,.034*H,c,6);ball(G,hn[0],hn[1],hn[2],.03*H,c)}
 const hp=q(.008,0,.915);
 if(o.hat==='wide'){cyl(G,hp[0],hp[1]+.05*H,hp[2],.1*H,.1*H,.012*H,c,10);cyl(G,hp[0],hp[1]+.06*H,hp[2],.06*H,.05*H,.05*H,c,9)}
 else if(o.hat==='tri'){cyl(G,hp[0],hp[1]+.045*H,hp[2],.1*H,.1*H,.012*H,c,3);cyl(G,hp[0],hp[1]+.056*H,hp[2],.058*H,.05*H,.04*H,c,6)}
 else if(o.hat==='helmet'){cyl(G,hp[0],hp[1]+.02*H,hp[2],.07*H,.05*H,.04*H,c,8);cyl(G,hp[0],hp[1]+.058*H,hp[2],.05*H,.02*H,.025*H,c,8)}
 if(o.deco)o.deco(q,G,c,H)}

/* horse: s scales (body 1.9 m at s=1). pose 0 stand, 1 run, 2 rear, 3 colt */
function horse(G,x,y,z,rot,s,c,pose=0,ph=0){const tilt=pose===2?.78:0,ca=Math.cos(tilt),sa=Math.sin(tilt),pv=.75*s;
 const P=(u,h,v=0)=>{const uu=u+pv,a=uu*ca-h*sa,b=uu*sa+h*ca,p=rp(x,z,rot,a-pv,v);return[p[0],y+b,p[1]]};
 lm(G,P(-.7*s,1.2*s),P(.6*s,1.27*s),.33*s,c,8);lm(G,P(.55*s,1.3*s),P(1.12*s,2*s),.2*s,c,7);lm(G,P(1.08*s,2*s),P(1.55*s,1.78*s),.135*s,c,7);
 for(const e of[-1,1])lm(G,P(1.08*s,2.1*s,e*.05*s),P(1.12*s,2.3*s,e*.06*s),.035*s,c,4);
 lm(G,P(.6*s,1.35*s),P(1,1.7*s),.06*s,BZD,4);
 const tl=pose===1?[-1.25*s,1.35*s]:[-1.15*s,.7*s];lm(G,P(-.7*s,1.32*s),P(tl[0],tl[1]),.1*s,c,5);
 for(const e of[-1,1]){const k=e*(ph?1:-1);
  lm(G,P(-.6*s,1.1*s,e*.17*s),P(-.78*s,.6*s,e*.17*s),.1*s,c,5);lm(G,P(-.78*s,.6*s,e*.17*s),P((pose===1?-.78*s-k*.4*s:-.68*s),.05*s,e*.17*s),.07*s,c,5);
  if(pose===0||pose===3){lm(G,P(.5*s,1.08*s,e*.17*s),P(.5*s,.55*s,e*.17*s),.095*s,c,5);lm(G,P(.5*s,.55*s,e*.17*s),P(.5*s,.05*s,e*.17*s),.065*s,c,5)}
  else if(pose===1){lm(G,P(.5*s,1.08*s,e*.17*s),P(.5*s+k*.5*s,.65*s,e*.17*s),.095*s,c,5);lm(G,P(.5*s+k*.5*s,.65*s,e*.17*s),P(.5*s+k*.9*s,.15*s+(k>0?.25*s:0),e*.17*s),.065*s,c,5)}
  else{lm(G,P(.5*s,1.08*s,e*.17*s),P(.95*s,1*s,e*.17*s),.095*s,c,5);lm(G,P(.95*s,1*s,e*.17*s),P(1.15*s,.6*s,e*.17*s),.065*s,c,5)}}}

/* longhorn steer, s=1 about life size (shoulder 1.4 m, horn span about 2.2 m) */
function steer(G,x,y,z,rot,s,c){const P=(u,h,v=0)=>{const p=rp(x,z,rot,u*s,v*s);return[p[0],y+h*s,p[1]]};
 lm(G,P(-.9,1.1),P(.7,1.2),.4*s,c,8);lm(G,P(.55,1.3),P(.85,1.15),.3*s,c,7);lm(G,P(.85,1.1),P(1.4,.88),.2*s,c,7);lm(G,P(1.3,.9),P(1.5,.8),.13*s,c,6);
 lm(G,P(-.9,1.25),P(-1.1,.5),.04*s,c,4);ball(G,...P(-1.1,.45),.07*s,BZD);
 for(const e of[-1,1]){const a=P(1.1,1.05,e*.16),b=P(1.1,1.3,e*.62),d=P(1.2,1.45,e*1.05),f=P(1.45,1.95,e*1.2);lm(G,a,b,.06*s,BZ2,5);lm(G,b,d,.05*s,BZ2,5);lm(G,d,f,.035*s,BZ2,5);
  lm(G,P(1.05,1.0,e*.18),P(.9,1.0,e*.3),.05*s,c,4);
  for(const u of[-.7,.5]){lm(G,P(u,1.0,e*.25),P(u,.45,e*.25),.1*s,c,5);lm(G,P(u,.45,e*.25),P(u,.03,e*.25),.07*s,c,5)}}}

/* tall wooden cable-tool derrick (Santa Rita No. 1) */
function derrick(G,x,y,z,H){const L=[[-1,-1],[1,-1],[1,1],[-1,1]],w0=3,w1=.6;
 for(const[a,b]of L)lm(G,[x+a*w0,y,z+b*w0],[x+a*w1,y+H,z+b*w1],.2,WOOD,5);
 for(let k=1;k<=5;k++){const f=k/6,w=w0+(w1-w0)*f,yy=y+H*f;for(let i=0;i<4;i++){const a=L[i],b=L[(i+1)%4];lm(G,[x+a[0]*w,yy,z+a[1]*w],[x+b[0]*w,yy,z+b[1]*w],.08,WOOD2,4);const w2=w0+(w1-w0)*(k+1)/6;lm(G,[x+a[0]*w,yy,z+a[1]*w],[x+b[0]*w2,y+H*(k+1)/6,z+b[1]*w2],.05,WOOD2,4)}}
 box(G,x,y+H,z,1.6,.6,1.6,WOOD2);cyl(G,x,y+H+.6,z,.3,.2,.5,BLK,6);
 /* engine house with pitched roof, walking beam */
 const ex=x+7,ez=z+1;box(G,ex,y,ez,5,2.6,4,mc('#8f7d5e'));box(G,ex,y+2.6,ez,5.4,.2,4.4,WOOD2);for(const s of[-1,1])box(G,ex,y+2.8,ez+s*.9,5.2,.8,.2,WOOD2,0);lm(G,[ex-2.5,y+3.4,ez],[ex-.5,y+4.2,ez],.18,WOOD2,5);cyl(G,ex+1.6,y+2.8,ez,.2,.15,2.6,BLK,6);
 lm(G,[x+1.5,y+1.2,z],[ex-1,y+2.2,ez],.05,BLK,4);box(G,x,y-.25,z,8,.4,8,GRA2);box(G,ex,y-.25,ez,6,.4,5,GRA2)}

/* Texas Historical Commission style marker: post + plaque */
function marker(G,x,y,z,face,name){cyl(G,x,y,z,.08,.08,1.15,BLK,6);box(G,x,y-.1,z,.5,.14,.4,GRA2,face);plaque(name,x+Math.cos(face)*.05,y+.72,z+Math.sin(face)*.05,face,.76,.3,1)}

/* ================= South Mall: pedestals now empty. Nothing built here; 39-landmarks owns the plinths (see monuments.md) ================= */

/* ================= statues ================= */
const FACE={S:Math.PI/2,N:-Math.PI/2,E:0,W:Math.PI};
const ST=[];/* [name, x, z, build(G,x,y,z)->height, info text, pinName|null, radius] */

/* Martin Luther King Jr., East Mall (1999): standing in a long coat, right hand out, left holding papers */
ST.push(['Martin Luther King Jr.',314.5,71.3,(G,x,y,z)=>{const f=FACE.W,t=base(G,x,y,z,f,1.9,1.3,.9);fig(G,x,t,z,f,2.55,{coat:.3,R:[.3,-.2,.66],L:[.05,.14,.52]});plaque('MARTIN LUTHER KING JR.',x+Math.cos(f)*.97,y+.45,z+Math.sin(f)*.97,f,.9,.28);return 3.4},
 'A bronze statue of Martin Luther King Jr. was unveiled on the East Mall in 1999. UT says it was only the second likeness of King on a college campus.','Martin Luther King Jr. statue']);
/* Cesar Chavez, West Mall: first statue of a Latino on campus; striding, left arm out */
ST.push(['Cesar Chavez',-104.2,76.2,(G,x,y,z)=>{const f=FACE.S,t=base(G,x,y,z,f,2.2,1.3,.55);box(G,x,y,z-1.1,4.2,.5,.5,LIME2,0);fig(G,x,t,z,f,2.3,{stride:.17,coat:.22,R:[.28,-.12,.7],L:[-.04,.17,.45]});plaque('CESAR CHAVEZ',x+Math.cos(f)*1.12*0,y+.35,z+1.15,f,.8,.26);return 2.9},
 'A bronze statue of Cesar Chavez stands on the West Mall between Battle Hall and the West Mall Office Building. It is the first statue of a Latino on the UT campus.','Cesar Chavez statue']);
/* Barbara Jordan (Bruce Wolfe, 2009) */
ST.push(['Barbara Jordan',-119.8,-152.5,(G,x,y,z)=>{const f=FACE.E,t=base(G,x,y,z,f,2,1.4,.7);fig(G,x,t,z,f,2.35,{robe:0,coat:.42,R:[.25,-.16,.72],L:[.05,.15,.5]});plaque('BARBARA JORDAN',x+1.02,y+.35,z,f,.8,.26);return 3.1},
 'Bruce Wolfe made this bronze of Barbara Jordan, installed on campus in 2009. Jordan, a Texas congresswoman, later taught at the LBJ School.','Barbara Jordan statue']);
/* George Washington (Coppini, 1955): standing, cloak, tricorn raised in right hand */
ST.push(['George Washington',-10.8,130.8,(G,x,y,z)=>{const f=FACE.S,t=base(G,x,y,z,f,2.6,2.6,2.2,LIME,LIME2);fig(G,x,t,z,f,3.1,{coat:.38,hat:'tri',R:[.16,-.2,.52],L:[.18,.2,.62],deco:(q,G2,c)=>{const a=q(-.07,-.12,.8),b=q(-.1,.0,.25);lm(G2,a,b,.08*3.1,c,6);lm(G2,q(-.07,.12,.8),q(-.1,.0,.25),.07*3.1,c,6);lm(G2,q(.1,.19,.55),q(.28,.25,.2),.02*3.1,BZD,4)}});plaque('GEORGE WASHINGTON',x+Math.cos(f)*1.33,y+1.4,z+1.33,f,1.4,.4);return 6.9},
 'Pompeo Coppini sculpted this bronze George Washington, installed in front of the Main Building in February 1955. It is his third Washington; fundraising paused during World War II.','George Washington statue',6]);
/* James Stephen Hogg (Coppini): back on campus between the Main Building and Will C. Hogg Building */
ST.push(['James Stephen Hogg',49.8,3.3,(G,x,y,z)=>{const f=FACE.S,t=base(G,x,y,z,f,2,2,1.7);fig(G,x,t,z,f,2.7,{coat:.4,R:[.12,-.17,.55],L:[.05,.16,.45],deco:(q,G2,c)=>{cyl(G2,...q(.05,.17,.38),.2,.2,.02,c,9);cyl(G2,...q(.05,.17,.4),.1,.08,.1,c,8)}});plaque('JAMES STEPHEN HOGG',x+1.02,y+.8,z,f,1.1,.3);return 5},
 'Pompeo Coppini made this bronze of Governor James Stephen Hogg. It was removed from the South Mall in 2017, and UT announced in December 2018 that it would return near the Main Building.','James Stephen Hogg statue']);
/* The Torchbearers (Charles Umlauf, 1962): three figures passing a raised torch outside the Flawn Academic Center */
ST.push(['The Torchbearers',-91.3,19.4,(G,x,y,z)=>{const f=FACE.E;box(G,x,y-.3,z,5.2,.6,3.6,GRA2,0);box(G,x,y+.2,z,4.6,.5,3,GRA,0);const t=y+.7;
 const[a,b]=rp(x,z,f,-.2,0);fig(G,a,t,b,f,3.6,{stride:.2,R:[.14,-.12,1.12],L:[.18,.2,.7],deco:(q,G2,c)=>{lm(G2,q(.14,-.12,1.1),q(.15,-.12,1.4),.02*3.6,BZD,4);cyl(G2,...q(.15,-.12,1.4),.04*3.6,.07*3.6,.14*3.6,BZ2,6)}});
 const[a2,b2]=rp(x,z,f,.3,1.3);fig(G,a2,t,b2,f,3,{stride:.15,coat:.35,R:[.2,-.2,1],L:[.1,.18,.6]});
 const[a3,b3]=rp(x,z,f,.2,-1.3);fig(G,a3,t,b3,f,2.6,{stride:-.12,R:[.22,-.1,.95],L:[.05,.16,.45]});plaque('THE TORCHBEARERS',x+2.4,y+.25,z,f,1,.3);return 6},
 'The Torchbearers, a 1962 bronze by Charles Umlauf cast in Milan, stands outside the Flawn Academic Center. It shows figures handing a torch forward.','The Torchbearers']);
/* The Family Group (Umlauf): man, woman and child, 15.5 ft */
ST.push(['The Family Group',106,252.5,(G,x,y,z)=>{const f=FACE.W;box(G,x,y-.2,z,4.4,.5,3.4,GRA2,0);const t=y+.3;
 const[a,b]=rp(x,z,f,0,-1.05);fig(G,a,t,b,f,4.7,{R:[.06,-.1,.5],L:[.2,.2,.62]});const[c,d]=rp(x,z,f,0,1.05);fig(G,c,t,d,f,4.2,{coat:.3,R:[.2,-.2,.62],L:[.06,.14,.5]});const[e,g]=rp(x,z,f,.15,0);fig(G,e,t,g,f,2.2,{R:[.1,-.15,.5],L:[.1,.15,.5]});plaque('THE FAMILY GROUP',x+Math.cos(f)*2.1,y+.1,z+Math.sin(f)*2.1,f,.9,.26);return 5},
 'Charles Umlauf\'s bronze Family Group, a man, a woman and a child about 15 feet tall, stands outside the McCombs School of Business.','The Family Group',5]);
/* Seven Mustangs (A. Phimister Proctor, dedicated 1948): rearing stallion, five mares and a colt scrambling down a granite slope */
ST.push(['The Seven Mustangs',578.4,-107.2,(G,x,y,z)=>{const f=FACE.S,r=(u,v)=>rp(x,z,f,u,v);let p;box(G,x,y-.3,z,16,.6,12,GRA2,f);box(G,x,y+.2,z,13,.7,9.5,GRA,f);p=r(-1.5,0);box(G,p[0],y+.9,p[1],10,.8,7,GRA2,f);p=r(-2.8,0);box(G,p[0],y+1.7,p[1],6,.7,4.6,GRA,f);
 for(let i=0;i<3;i++){const q=r(6.6+i*.5,0);box(G,q[0],y+.1,q[1],1.4,.18,9+i*.9,GRA2,f)}
 const H=[[-2.6,0,2.1,2],[0,-2.3,.95,1],[.3,1.5,.9,1],[1.8,-.6,.95,1],[-.8,-1.6,1.4,1],[2.7,2.4,.85,1],[1.3,-2.8,.55,3]];
 H.forEach(([u,v,yy,pose],i)=>{const q=r(u+2,v);horse(G,q[0],y+(i===0?2.4:i<3?1.4:.9),q[1],f+(i?(i%2?.12:-.14):0),i===6?.62:1.12,i===0?BZ2:i%2?BZ:BZ2,pose,i%2)});
 plaque('THE SEVEN MUSTANGS',...(()=>{const q=r(5.4,0);return[q[0],y+.55,q[1]]})().slice(0,3),f,1.6,.34);return 6},
 'A. Phimister Proctor\'s Seven Mustangs, a rearing stallion with five mares and a colt, were dedicated May 31, 1948. The bronze stands on a granite base with a J. Frank Dobie quotation.','The Seven Mustangs',12]);
/* Doughboy, Frank Denius Veterans Memorial Plaza, northwest corner of the stadium */
ST.push(['The Doughboy',563.4,121.3,(G,x,y,z)=>{const f=FACE.N;cyl(G,x,y-.05,z,6,6,.14,mc('#bdb8ac'),20);cyl(G,x,y+.09,z,5.2,5.2,.06,mc('#a39e92'),20);const t=base(G,x,y,z,f,1.7,1.7,1.1);
 fig(G,x,t,z,f,2.2,{stride:.2,coat:.25,hat:'helmet',col:BZ,R:[.2,-.18,.78],L:[.1,.18,.58],deco:(q,G2,c)=>{lm(G2,q(-.12,.2,.52),q(.34,-.15,.98),.02*2.2,BZD,4);lm(G2,q(-.1,.19,.5),q(.28,-.14,.9),.014*2.2,BZ2,4)}});
 const pn=rp(x,z,f,4.5,0);box(G,pn[0],y+.1,pn[1],.3,1.5,2.4,BZD,f+Math.PI/2*0);plaque('WORLD WAR I',pn[0]+Math.cos(f)*.18,y+1,pn[1]+Math.sin(f)*.18,f,1.9,.5);return 3.4},
 'A bronze Doughboy stands in the Frank Denius Veterans Memorial Plaza, dedicated on Veterans Day 2009 at the stadium\'s northwest corner. The plaza also shows the stadium\'s original World War I bronze tablet.','The Doughboy',6]);
/* Julius Whittier: 12.5 ft, 11 ft bronze on an 18 in black granite base; helmet held high in the right hand */
ST.push(['Julius Whittier',671.9,123.6,(G,x,y,z)=>{const f=FACE.N;box(G,x,y-.1,z,2.6,.5,2.6,BLK,f);const t=y+.4;fig(G,x,t,z,f,3.35,{stride:.1,coat:0,col:mc('#6a5632'),R:[.08,-.19,1.18],L:[.12,.18,.55],deco:(q,G2,c)=>{ball(G2,...q(.08,-.19,1.22),.06*3.35,mc('#8a5a1f'));cyl(G2,...q(.08,-.19,1.15),.05*3.35,.05*3.35,.02,c,6)}});plaque('JULIUS WHITTIER',x+Math.cos(f)*1.3,y+.2,z+Math.sin(f)*1.3,f,1,.22);return 4},
 'This 12.5-foot statue of Julius Whittier, Texas football\'s first Black letterman, was unveiled Nov. 27, 2020. It stands outside the north end of the stadium, with the helmet held high.','Julius Whittier statue',6]);
/* Bronze Bevo on the Etter-Harbin Alumni Center patio (Jim Hamilton) */
{const b=blds.find(q=>/Etter-Harbin/.test(q.name));let p=null;if(b){let best=0;b.poly.forEach((a,i)=>{const c=b.poly[(i+1)%b.poly.length],L=Math.hypot(c[0]-a[0],c[1]-a[1]);if(L<12)return;const nx=(c[1]-a[1])/L,nz=-(c[0]-a[0])/L,mx=(a[0]+c[0])/2,mz=(a[1]+c[1])/2;for(const d of[7,9]){if(L>best&&okM(mx+nx*d,mz+nz*d)){best=L;p=[mx+nx*d,mz+nz*d,Math.atan2(nz,nx)]}}})}
 if(p)ST.push(['Bevo (Alumni Center)',p[0],p[1],(G,x,y,z)=>{box(G,x,y-.2,z,3.4,.5,2,LIME2,p[2]);steer(G,x,y+.3,z,p[2],1,BZ);plaque('BEVO',x+Math.cos(p[2])*.5,y+.1,z+Math.sin(p[2])*.5,p[2]+0,.6,.18);return 2.6},
 'A life-size bronze longhorn by Jim Hamilton stands on the Etter-Harbin Alumni Center patio. Peter and Lynn Coneway gave it to the Texas Exes.','Bronze Bevo',4])}
/* Silver Spurs / Texas Wranglers steer between Hargis Hall and the Nowotny Building (Heman Sweatt Campus) */
{const a=blds.find(q=>/Hargis Hall/.test(q.name)),b=blds.find(q=>/Nowotny/.test(q.name));if(a&&b){const p=nf((a.cx+b.cx)/2,(a.cz+b.cz)/2,12);if(p)ST.push(['Texas Wranglers steer',p[0],p[1],(G,x,y,z)=>{box(G,x,y-.2,z,2.8,.5,1.6,LIME2,0);steer(G,x,y+.3,z,FACE.S,.85,BZ);plaque('LONGHORN',x,y+.1,z+.85,FACE.S,.7,.2);return 2.4},
 'A bronze steer donated by the Texas Wranglers and Silver Spurs stands on the path between Hargis Hall and the Nowotny Building.','Longhorn steer (Heman Sweatt Campus)',4])}}
/* UT Tower shooting memorial, Tower Garden (dedicated Aug. 1, 2016): Capitol-granite boulder with a polished, engraved face */
ST.push(['Tower Garden Memorial',-20.9,-94.2,(G,x,y,z)=>{const f=FACE.S;const rg=mc('#a4624d'),rg2=mc('#8c4f3d');box(G,x,y-.2,z,4,.4,3,GRA2,0);
 for(const[u,v,w,h,d,r]of[[0,0,2.2,1.5,1.5,.3],[.4,-.2,1.5,2.1,1.1,-.4],[-.6,.3,1.3,1.1,1.2,.9]]){box(G,x+u,y+.1,z+v,w,h,d,rg,r);box(G,x+u,y+.1+h*.7,z+v,w*.7,h*.35,d*.7,rg2,r+.5)}
 box(G,x+.2,y+.25,z+.82,1.5,1.2,.08,mc('#4a2a22'),0);plaque('AUGUST 1, 1966',x+.2,y+.95,z+.88,f,1.1,.28);box(G,x+3,y,z+2,2.2,.5,.55,mc('#9a948a'),0);box(G,x-3,y,z+2,2.2,.5,.55,mc('#9a948a'),0);return 2.6},
 'On Aug. 1, 2016, 50 years after the 1966 Tower shooting, UT dedicated this memorial in the Tower Garden. It is a Texas granite boulder with a polished face engraved with the victims\' names.','Tower Garden Memorial',6]);
/* Santa Rita No. 1 (Permian Basin discovery well, blew in 1923; on campus along MLK Blvd) */
{const p=nf(477.6,615.2,14);if(p)ST.push(['Santa Rita No. 1',p[0],p[1],(G,x,y,z)=>{derrick(G,x,y,z,22);plaque('SANTA RITA NO. 1',x,y+.2,z+8.4,FACE.S,1.4,.35);return 22},
 'Santa Rita No. 1 blew in on UT land in the Permian Basin on May 28, 1923, and the oil money helped build the university. The wooden rig was later moved to the campus.','Santa Rita No. 1',16])}

/* ---- build everything ---- */
for(const[n,x0,z0,fn,t,pn,r]of ST)safe(()=>{const p=[x0,z0];const G=cg(p[0],p[1]),y=Y(p[0],p[1]);fn(G,p[0],y,p[1]);if(pn)pin(p[0],p[1],pn);info(p[0],p[1],n,t,r||4);clear(p[0],p[1],(r||4)+1)});

/* ---- Texas historical markers: every named record in the base data that is not art or a statue handled above ---- */
const SKIP=/^(Bluebonnet|Horned Lizard|Bat|Prickly Pear|Armadillo|Sea Turtle|Prometheus|Figure on|Barbara Jordan Statue|George Washington$|The Torchbearers|Martin Luther King Jr\.|The Doughboy|James C\. Hogg|UT Tower Shooting)/;
for(const s of statues){const n=s[3];if(!n||SKIP.test(n))continue;const x=s[1],z=s[2];if(!(x>X0+10&&x<X1-10&&z>Z0+10&&z<Z1-10))continue;safe(()=>{const G=cg(x,z),y=Y(x,z),f=pathFace(x,z);marker(G,x,y,z,f,n.length>30?n.slice(0,29)+'.':n);
  const home=/Littlefield Home/.test(n);info(x,z,n,home?'A marker stands at the Littlefield Home, the 1890s Victorian house built for regent George W. Littlefield.':'A historical marker here commemorates '+n+'.',3.5);clear(x,z,1.5)})}
function pathFace(x,z){let m=40,a=Math.PI/2;for(const w of ways){if(w.cls==='x')continue;for(let i=0;i+1<w.p.length;i++){const A=w.p[i],B=w.p[i+1],d=segDist(x,z,[A[0],A[1],B[0],B[1]])[0];if(d<m){m=d;const dx=B[0]-A[0],dz=B[1]-A[1],L=Math.hypot(dx,dz)||1,nx=-dz/L,nz=dx/L,side=((x-A[0])*nx+(z-A[1])*nz)>=0?1:-1;a=Math.atan2(nz*side,nx*side)}}}return a}

/* ---- plaque atlas: one texture, quads placed per 250 m chunk ---- */
if(PQ.length){const tw=512,th=104,cols=2,rows=Math.ceil(PQ.length/cols),at=canvas(tw*cols,th*rows,(g,w,h)=>{PQ.forEach((q,i)=>{const cx=(i%cols)*tw,cy=Math.floor(i/cols)*th,k=q[7];g.fillStyle=k?'#2b2a27':'#4d3f27';g.fillRect(cx,cy,tw,th);g.strokeStyle=k?'#b9b3a2':'#b79e5f';g.lineWidth=4;g.strokeRect(cx+4,cy+4,tw-8,th-8);g.fillStyle=k?'#e4dfd0':'#ecdca6';g.font='700 40px "Public Sans",Arial,sans-serif';g.textAlign='center';g.textBaseline='middle';const kk=Math.min(1,(tw-40)/Math.max(1,g.measureText(q[0]).width));g.save();g.translate(cx+tw/2,cy+th/2+2);g.scale(kk,1);g.fillText(q[0],0,0);g.restore()})});
 PQ.forEach((q,i)=>{if(!q[0])return;const[,x,y,z,f,w,h]=q,u0=(i%cols)/cols,u1=u0+1/cols,r=Math.floor(i/cols),v1=1-r/rows,v0=1-(r+1)/rows,nx=Math.cos(f),nz=Math.sin(f),rx=nz,rz=-nx,G=pg(x,z),P=(s,t)=>[x+rx*s*w/2,y+t,z+rz*s*w/2];G.quad(P(-1,0),P(-1,h),P(1,h),P(1,0),[nx,0,nz],WH,u0,u1,v0,v1)});
 const pm=new T.MeshLambertMaterial({map:at,vertexColors:true,side:T.DoubleSide,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2});for(const G of PL.values())if(G.p.length){const o=new T.Mesh(G.build(),pm);o.receiveShadow=true;scene.add(o)}}
for(const G of CH.values())addG(G,mats.r);
}
