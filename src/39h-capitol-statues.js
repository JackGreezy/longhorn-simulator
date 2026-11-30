/* ---------- 39h Capitol grounds monuments: all 22 monuments of the TSPB Capitol Monument Guide plus the Archive War cannon and grounds fountains.
   Original low-poly forms from public descriptions (data-prep/capitol-monuments.md). Positions: OSM nodes (x=(lon+97.7394)*111320*cos(30.2861), z=(30.2861-lat)*110850) and the TSPB guide map.
   Runs after 39c/39d. Builds only when the map reaches the Capitol (Z1>1400). Exports window.CLEAR_CAP=[[x,z,r]...] (see md for the 14d-clear hook), window.__capWalk (checklist). ---------- */
const CLEAR_CAP=[];window.CLEAR_CAP=CLEAR_CAP;
try{if(Z1>1400){{
const MC={},mc=h=>MC[h]||(MC[h]=C(h));
const BZ=mc('#4d4230'),BZ2=mc('#6b5a3a'),PK=mc('#a8675a'),PK2=mc('#8a5247'),PKP=mc('#6f3b34'),GY=mc('#9a9892'),GY2=mc('#75736e'),BLK=mc('#26272b'),LIME=mc('#d9cfb4'),LIME2=mc('#c3b898'),VERD=mc('#5f8f7e'),GOLD=mc('#c9a64a'),WAT=mc('#7db7ca'),CON=mc('#b9b5a9'),LTG=mc('#cbc7bc'),RED=mc('#7a2a22');
const rp=(x,z,rot,u,v)=>[x+u*Math.cos(rot)-v*Math.sin(rot),z+u*Math.sin(rot)+v*Math.cos(rot)];
const S_=Math.PI/2;/* facing south (+z) */
const CH=new Map(),cg=(x,z)=>{const k=Math.floor(x/150)+'|'+Math.floor(z/150);return CH.get(k)||CH.set(k,new Geo()).get(k)};
const lm=(G,a,b,r,c,n)=>{if(Math.abs(b[0]-a[0])+Math.abs(b[1]-a[1])+Math.abs(b[2]-a[2])<2e-3)b=[b[0],b[1]+.004,b[2]];limb0(G,a,b,r,c,n)};
const ball=(G,x,y,z,r,c)=>{cyl(G,x,y-r*.7,z,r*.55,r,r*.7,c,7);cyl(G,x,y,z,r,r*.5,r*.7,c,7)};
const gy=(x,z,r)=>{let m=Y(x,z);for(const[a,b]of[[r,0],[-r,0],[0,r],[0,-r]])m=Math.max(m,Y(x+a,z+b));return m};
const pl=(G,x,y,z,w,d,h,c,rot=0)=>box(G,x,y,z,w,h,d,c,rot);
/* stacked tiers [[w,d,h,col]..] centred on x,z; first tier sunk .5 into the lawn; returns top y */
const stack=(G,x,y,z,T,rot=0)=>{let yy=y-.5;T.forEach(([w,d,h,c],i)=>{const hh=i?h:h+.5;pl(G,x,yy,z,w,d,hh,c,rot);yy+=hh});return yy};
/* a star prism (both windings so it never culls) */
const star=(G,x,y,z,Ro,Ri,h,c,off=-S_)=>{const P=[];for(let i=0;i<10;i++){const a=off+i*Math.PI/5,r=i%2?Ri:Ro;P.push([x+Math.cos(a)*r,z+Math.sin(a)*r])}
 for(let i=0;i<10;i++){const a=P[i],b=P[(i+1)%10],dx=b[0]-a[0],dz=b[1]-a[1],L=Math.hypot(dx,dz)||1,n=[dz/L,0,-dx/L];for(const s of[1,-1]){const nn=[n[0]*s,0,n[2]*s];if(s>0)G.quad([a[0],y,a[1]],[b[0],y,b[1]],[b[0],y+h,b[1]],[a[0],y+h,a[1]],nn,c);else G.quad([b[0],y,b[1]],[a[0],y,a[1]],[a[0],y+h,a[1]],[b[0],y+h,b[1]],nn,c)}
  G.tri([x,y+h,z],[a[0],y+h,a[1]],[b[0],y+h,b[1]],[0,1,0],c);G.tri([x,y+h,z],[b[0],y+h,b[1]],[a[0],y+h,a[1]],[0,-1,0],c)}};
/* human figure from capsule limbs. H height m, rot heading (S_ = faces south). o: col, stride, lean, coat (skirt length), robe, L/R hand targets [u,v,h] (H units), hat. Returns q(u,v,h) world-point maker */
function fig(G,x,y,z,rot,H,o={}){const c=o.col||BZ,q=(u,v,h)=>{const p=rp(x,z,rot,u*H,v*H);return[p[0],y+h*H,p[1]]},st=o.stride||0,ln=o.lean||0;
 if(o.robe){cyl(G,x,y,z,.19*H,.1*H,.52*H,c,9)}else{for(const s of[-1,1]){const fu=s*st*.5;lm(G,q(0,s*.05,.52),q(fu,s*.055,.03),.045*H,c,6);lm(G,q(fu,s*.055,.03),q(fu+.08,s*.055,.01),.035*H,c,5)}
  if(o.coat)cyl(G,x,y+(.52-o.coat)*H,z,.12*H,.1*H,o.coat*H,c,8)}
 lm(G,q(0,0,.5),q(ln,0,.8),.105*H,c,8);ball(G,...q(ln+.01,0,.93),.06*H,c);
 for(const[s,hd]of[[1,o.L||[.02,.15,.5]],[-1,o.R||[.02,-.15,.5]]]){const sh=q(ln,s*.12,.79),hn=q(hd[0],hd[1],hd[2]),el=[(sh[0]+hn[0])/2,(sh[1]+hn[1])/2-.04*H,(sh[2]+hn[2])/2];lm(G,sh,el,.04*H,c,5);lm(G,el,hn,.034*H,c,5);ball(G,hn[0],hn[1],hn[2],.03*H,c)}
 const hp=q(ln+.01,0,.96);
 if(o.hat==='wide'){cyl(G,hp[0],hp[1],hp[2],.115*H,.115*H,.012*H,c,10);cyl(G,hp[0],hp[1]+.01*H,hp[2],.06*H,.05*H,.05*H,c,8)}
 else if(o.hat==='helmet'){cyl(G,hp[0],hp[1]-.01*H,hp[2],.07*H,.06*H,.05*H,c,8);cyl(G,hp[0],hp[1]+.035*H,hp[2],.06*H,.02*H,.03*H,c,8)}
 else if(o.hat==='cap'){cyl(G,hp[0],hp[1],hp[2],.065*H,.06*H,.04*H,c,8)}
 else if(o.hat==='bonnet'){cyl(G,hp[0],hp[1]-.02*H,hp[2],.075*H,.07*H,.05*H,c,8)}
 return q}
/* horse (body 1.9 m long at s=1), tilt = rearing angle in radians; returns P(u,h,v) in horse frame for riders */
function horse(G,x,y,z,rot,s,c,tilt=0){const ca=Math.cos(tilt),sa=Math.sin(tilt),pv=-.6*s;
 const P=(u,h,v=0)=>{const du=u-pv,a=du*ca-h*sa,b=du*sa+h*ca,p=rp(x,z,rot,a+pv,v);return[p[0],y+b,p[1]]};
 lm(G,P(-.7*s,1.2*s),P(.6*s,1.27*s),.33*s,c,8);lm(G,P(.55*s,1.3*s),P(1.12*s,2*s),.2*s,c,7);lm(G,P(1.08*s,2*s),P(1.55*s,1.78*s),.135*s,c,7);
 for(const e of[-1,1])lm(G,P(1.08*s,2.1*s,e*.05*s),P(1.12*s,2.3*s,e*.06*s),.035*s,c,4);
 lm(G,P(-.7*s,1.3*s),P(-1.15*s,.75*s),.1*s,c,5);
 for(const e of[-1,1]){const v=e*.17*s;lm(G,P(-.6*s,1.1*s,v),P(-.72*s,.55*s,v),.1*s,c,5);lm(G,P(-.72*s,.55*s,v),P(-.62*s,.02*s,v),.07*s,c,5);
  if(tilt>.3){lm(G,P(.5*s,1.08*s,v),P(.95*s,1.1*s,v),.095*s,c,5);lm(G,P(.95*s,1.1*s,v),P(1.15*s,.65*s,v),.065*s,c,5)}
  else{const up=tilt>.1&&e>0;lm(G,P(.5*s,1.08*s,v),P(up?.85*s:.5*s,up?.75*s:.55*s,v),.095*s,c,5);lm(G,P(up?.85*s:.5*s,up?.75*s:.55*s,v),P(up?1.0*s:.5*s,up?.45*s:.02*s,v),.065*s,c,5)}}
 return P}
function rider(G,P,s,c,o={}){const e=[-1,1];lm(G,P(-.05*s,1.45*s),P(.05*s,2.05*s),.11*s,c,7);ball(G,...P(.08*s,2.2*s),.075*s,c);
 for(const k of e){lm(G,P(-.05*s,1.45*s,k*.2*s),P(.12*s,1.05*s,k*.3*s),.06*s,c,5);lm(G,P(.12*s,1.05*s,k*.3*s),P(.0,.8*s,k*.3*s),.05*s,c,5)}
 lm(G,P(.05*s,2.0*s,.14*s),P(.5*s,1.85*s,.12*s),.045*s,c,5);const up=o.up?P(.35*s,2.75*s,-.2*s):P(.5*s,1.85*s,-.12*s);lm(G,P(.05*s,2.0*s,-.14*s),o.up?P(.3*s,2.45*s,-.18*s):up,.045*s,c,5);if(o.up)lm(G,P(.3*s,2.45*s,-.18*s),up,.04*s,c,5);
 const h=P(.08*s,2.28*s);cyl(G,h[0],h[1],h[2],.17*s,.17*s,.015*s,c,10);cyl(G,h[0],h[1]+.01*s,h[2],.09*s,.08*s,.07*s,c,8);return up}
function discF(G,x,y,z,r,c){lm(G,[x,y,z],[x,y,z+.05],r,c,12)}/* seal disc facing south */

const NO=[];/* every item: {id,n,x,z,r,walk,pin,t,fn} */
const add=(id,n,x,z,r,walk,pin,t,fn)=>NO.push({id,n,x,z,r,walk,pin,t,fn});

/* ---- extra shape helpers (forms checked against Wikimedia Commons photos) ---- */
const dq=(G,a,b,c,d,n,col)=>{G.quad(a,b,c,d,n,col);G.quad(d,c,b,a,[-n[0],-n[1],-n[2]],col)};
/* flat polygon in the vertical plane (u along heading+90, h up), thickness th, both sides; fan from centroid */
const extrude=(G,x,y,z,pts,th,c,rot=0)=>{const W=(u,h,d)=>{const p=rp(x,z,rot,u,d);return[p[0],y+h,p[1]]},n=pts.length,nf=[-Math.sin(rot),0,Math.cos(rot)];let cu=0,ch=0;for(const[u,h]of pts){cu+=u;ch+=h}cu/=n;ch/=n;
 for(let i=0;i<n;i++){const a=pts[i],b=pts[(i+1)%n];for(const s of[1,-1]){const d=s*th/2;dq(G,W(cu,ch,d),W(a[0],a[1],d),W(b[0],b[1],d),W(b[0],b[1],d),[nf[0]*s,0,nf[2]*s],c)}
  const e=[b[0]-a[0],b[1]-a[1]],L=Math.hypot(e[0],e[1])||1,nu=e[1]/L,nh=-e[0]/L,cs=Math.cos(rot),sn=Math.sin(rot);dq(G,W(a[0],a[1],-th/2),W(b[0],b[1],-th/2),W(b[0],b[1],th/2),W(a[0],a[1],th/2),[nu*cs,nh,nu*sn],c)}};
const archPts=(w,h,r)=>{const P=[[-w/2,0],[-w/2,h]];for(let k=0;k<=8;k++){const t=Math.PI-k/8*Math.PI;P.push([Math.cos(t)*r,h+Math.sin(t)*r])}P.push([w/2,h],[w/2,0]);return P};
/* square frustum: base w0 x d0 -> top w1 x d1, height h */
const frustum=(G,x,y,z,w0,d0,w1,d1,h,c,rot=0)=>{const B=[[-1,-1],[1,-1],[1,1],[-1,1]].map(([a,b])=>{const p=rp(x,z,rot,a*w0/2,b*d0/2);return[p[0],y,p[1]]}),T=[[-1,-1],[1,-1],[1,1],[-1,1]].map(([a,b])=>{const p=rp(x,z,rot,a*w1/2,b*d1/2);return[p[0],y+h,p[1]]});
 for(let i=0;i<4;i++){const j=(i+1)%4,m=[(B[i][0]+B[j][0])/2-x,0,(B[i][2]+B[j][2])/2-z],L=Math.hypot(m[0],m[2])||1;dq(G,B[i],B[j],T[j],T[i],[m[0]/L,.2,m[2]/L],c)}dq(G,T[0],T[1],T[2],T[3],[0,1,0],c)};
function steer(G,x,y,z,rot,s,c){const P=(u,h,v=0)=>{const p=rp(x,z,rot,u*s,v*s);return[p[0],y+h*s,p[1]]};
 lm(G,P(-.9,1.1),P(.7,1.2),.4*s,c,8);lm(G,P(.55,1.3),P(.85,1.15),.3*s,c,7);lm(G,P(.85,1.1),P(1.4,.88),.2*s,c,7);
 for(const e of[-1,1]){lm(G,P(1.1,1.05,e*.16),P(1.1,1.3,e*.62),.06*s,BZ2,5);lm(G,P(1.1,1.3,e*.62),P(1.25,1.9,e*1.1),.04*s,BZ2,5);for(const u of[-.7,.5]){lm(G,P(u,1.0,e*.25),P(u,.03,e*.25),.09*s,c,5)}}lm(G,P(-.9,1.25),P(-1.1,.5),.04*s,c,4)}
function goat(G,x,y,z,rot,s,c){const P=(u,h,v=0)=>{const p=rp(x,z,rot,u*s,v*s);return[p[0],y+h*s,p[1]]};lm(G,P(-.35,.6),P(.3,.62),.17*s,c,6);lm(G,P(.3,.62),P(.5,.85),.08*s,c,5);ball(G,...P(.55,.9),.07*s,c);for(const u of[-.3,.25])for(const v of[-.1,.1])lm(G,P(u,.55,v),P(u,.02,v),.04*s,c,4)}
const wedge=(G,x,y,z,a0,a1,r,th,c,rot=0)=>{const P=[[0,0]];for(let k=0;k<=3;k++){const t=a0+(a1-a0)*k/3;P.push([Math.cos(t)*r,Math.sin(t)*r])}extrude(G,x,y,z,P,th,c,rot)};
const cross=(G,x,y,z,s,c)=>{pl(G,x,y-s*.5,z,s*.32,.05,s,c);pl(G,x,y-s*.16,z,s,.05,s*.32,c)};

add('heroes','Heroes of the Alamo Monument',-105,1360,5,1,'Alamo Heroes','Erected by the State of Texas in 1891. J. S. Clark designed the Sunset Red Granite canopy and Carl Rohl-Smith sculpted the bronze Texan holding a muzzle-loading rifle on top. Names on the granite supports include Bowie, Travis and Crockett. The Alamo recognizes 189 defenders; the monument has 90 correct names, 46 misspelled and 47 not recognized. The State Preservation Board kept it unaltered as a historic artifact.',(G,x,y,z)=>{
 let t=stack(G,x,y,z,[[6.4,5.4,.45,PK2],[5.6,4.6,.4,PK2]]);for(const a of[-1,1])for(const b of[-1,1]){pl(G,x+a*2.3,t,z+b*1.7,1.0,1.0,.4,PK2);pl(G,x+a*2.3,t+.4,z+b*1.7,.8,.8,2.2,PK);pl(G,x+a*2.3,t+2.6,z+b*1.7,1.0,1.0,.3,PK2)}
 const t1=t+2.9;for(const b of[-1,1])pl(G,x,t1,z+b*1.7,5.0,.9,.55,PK2);extrude(G,x,t1+.55,z+1.7,archPts(4.2,.2,2.1),.7,PK,0);extrude(G,x,t1+.55,z-1.7,archPts(4.2,.2,2.1),.7,PK,0);discF(G,x,t1+1.5,z+2.1,.6,BZ2);
 let w=4.4,ty=t1+.55;for(let k=0;k<5;k++){pl(G,x,ty,z,w,3.2-k*.4,.5,k%2?PK2:PK);ty+=.5;w-=.75}pl(G,x,ty,z,1.0,1.0,.8,PK2);ty+=.8;
 const q=fig(G,x,ty,z,S_,2.1,{coat:.3,hat:'wide',L:[.14,.12,.5],R:[.12,-.15,.58]});lm(G,q(.06,-.2,.35),q(.3,.24,1.15),.02*2.1,BZ,4)});

add('terry',"Terry's Texas Rangers Monument",-135,1351,5,1,"Terry's Rangers","Erected in 1907 by surviving comrades. Pompeo Coppini's bronze shows one of Terry's Texas Rangers, the 8th Texas Cavalry, on a rearing horse, rifle raised, high on a pale granite pedestal with a Lone Star roundel. The regiment fought throughout the Civil War (1861-1865) and was known for hard fighting. Raised decades after the war by veterans, it is kept as a historic artifact.",(G,x,y,z)=>{
 const CR=mc('#cdc4ae'),CR2=mc('#b6ad98');let t=stack(G,x,y,z,[[5.0,3.0,.4,CR2],[4.2,2.2,.6,CR]]);t=stack(G,x,t+.5,z,[[3.0,1.6,3.0,CR],[3.5,1.9,.35,CR2]]);discF(G,x,y+3.3,z+.85,.28,BLK);pl(G,x,y+2.0,z+.84,.7,.06,1.1,BLK);
 const P=horse(G,x-.5,t,z,S_,1.25,BZ,1.05);rider(G,P,1.25,BZ,{up:1})});

add('firemen','Volunteer Firemen Monument',-157,1432,5,1,'Volunteer Firemen','Erected in 1896 by the State Firemen\'s Association of Texas and modified in 1905. Frank Teich designed the pale granite base and J. Segesman was the sculptor. A bronze fireman in helmet and long coat carries a frightened child in his left arm and a lantern in his right. Names of volunteers killed fighting fires are inscribed; it has omissions and errors, so it was kept as a historic artifact.',(G,x,y,z)=>{
 const CR=mc('#e0dccf'),CR2=mc('#c9c4b4');let t=stack(G,x,y,z,[[4.4,4.4,.35,CR2],[3.6,3.6,.35,CR],[3.0,3.0,.3,CR2]]);frustum(G,x,t,z,2.0,1.8,1.5,1.35,2.8,CR);t+=2.8;pl(G,x,t,z,1.9,1.7,.45,CR2);frustum(G,x,t+.45,z,1.3,1.2,1.0,.9,1.3,CR);pl(G,x,t+1.75,z,1.3,1.1,.35,CR2);t+=2.1;
 for(let k=0;k<12;k++){const a=k/12*TAU;if(k>=2&&k<=4)continue;const px=x+Math.cos(a)*5.4,pz=z+Math.sin(a)*5.4;pl(G,px,Y(px,pz)-.3,pz,2.3,.65,.95,PK2,a+S_)}
 const q=fig(G,x,t,z,S_,2.2,{coat:.38,hat:'helmet',L:[.18,.17,.62],R:[.07,-.15,.42]});const ch=q(.18,.19,.66);ball(G,ch[0],ch[1]+.14,ch[2],.11,BZ2);lm(G,ch,[ch[0],ch[1]+.3,ch[2]],.09,BZ2,6);const lt=q(.07,-.17,.4);lm(G,lt,[lt[0],lt[1]-.32,lt[2]],.07,BZ2,6)});

add('conf','Confederate Soldiers Monument',-133,1440,6,1,'Confederate Soldiers','Begun in 1903 by surviving comrades. Pompeo Coppini sculpted five bronze figures: infantry, cavalry, artillery and navy around Jefferson Davis. Frank Teich designed the gray granite base, which lists battles and the thirteen states named as having left the Union. Its inscription cites states\' rights; Texas\'s 1861 secession declaration names slavery as a cause. Debate over such memorials continues, and it is kept as a historic artifact.',(G,x,y,z)=>{
 let t=stack(G,x,y,z,[[8.4,4.8,.6,GY2],[7.6,4.2,1.1,GY],[7.0,3.8,1.3,GY2]]);pl(G,x,y+1.2,z+2.12,5.2,.06,1.1,mc('#a9a79f'));pl(G,x,t,z,6.4,3.2,.3,GY);t+=.3;
 pl(G,x,t,z,2.4,1.8,.5,GY2);pl(G,x,t+.5,z,1.9,1.4,2.3,GY);pl(G,x,t+2.8,z,2.2,1.6,.2,GY2);fig(G,x,t+3.0,z,S_,2.3,{coat:.34,L:[.1,.14,.58],R:[.22,-.14,.7]});
 for(const sx of[-1,1]){pl(G,x+sx*2.7,t,z,1.5,1.5,1.0,GY2);const a=fig(G,x+sx*2.7+.25,t+1.0,z-.1,S_,2.0,{coat:.3,hat:sx<0?'wide':'cap',stride:.05,L:[.15,.14,.55],R:[.12,-.14,.5]});if(sx<0)lm(G,a(.1,-.14,.5),a(.3,-.14,.05),.02*2,BZ,4);else lm(G,a(.1,-.14,.1),a(.1,-.14,1.0),.025*2,BZ,4);
  fig(G,x+sx*2.7-.35,t+1.0,z+.2,S_,1.5,{coat:.3,hat:'cap',L:[.12,.14,.55],R:[.1,-.12,.5]})}});

add('hood',"Hood's Texas Brigade Monument",4.9,1334,5,1,"Hood's Brigade","Erected in 1910 by surviving comrades and friends. Pompeo Coppini's bronze Confederate soldier stands on a very tall gray granite shaft hand-carved with quotations from Confederate leaders. It remembers John B. Hood's Texas Brigade, which fought in the Army of Northern Virginia from 1861 to 1865, including Sharpsburg (Antietam) and Gettysburg. Raised decades after the war, it is read today as a historic artifact.",(G,x,y,z)=>{
 const LG=mc('#bdbbb2'),LG2=mc('#a6a49b');let t=stack(G,x,y,z,[[5.8,5.8,.3,LG2],[5.0,5.0,.3,LG],[4.2,4.2,.3,LG2],[3.4,3.4,.3,LG]]);pl(G,x,t,z,2.6,2.6,1.7,LG);t+=1.7;pl(G,x,t,z,2.0,2.0,.3,LG2);t+=.3;frustum(G,x,t,z,1.6,1.6,1.15,1.15,8.6,LG);t+=8.6;pl(G,x,t,z,1.7,1.7,.7,LG2);pl(G,x,t+.7,z,1.3,1.3,.35,LG);t+=1.05;
 const q=fig(G,x,t,z,S_,2.1,{coat:.3,hat:'wide',L:[.08,.14,.5],R:[.1,-.14,.55]});lm(G,q(.1,-.14,.05),q(.1,-.14,1.0),.025*2.1,BZ,4)});

add('cowboy','Texas Cowboy Monument',-197,1330.5,5,1,'Texas Cowboy','Erected in 1925. Sculptor Constance Whitney Warren made the bronze bucking horse and cowboy, his hat flung out, for an exhibition in Paris and presented it to Texas, "native home of the cowboy". It rests on a rocky bronze base with prickly pear on a concrete pedestal and is her tribute to the rough and romantic riders of the range.',(G,x,y,z)=>{
 frustum(G,x,y-.5,z,3.0,1.8,2.5,1.4,1.7,CON);const t=y+1.2;pl(G,x,t,z,2.4,1.3,.25,BZ);const P=horse(G,x-.4,t+.2,z,S_,1.1,BZ,.9);rider(G,P,1.1,BZ,{up:1})});

add('hiker','The Hiker (Spanish-American War Monument)',-208.4,1266.5,4,1,'The Hiker','Erected in 1951 by Spanish-American War Veterans and Auxiliaries of Texas. Theo Alice Ruggles Kitson sculpted the bronze soldier, cast by Gorham of Providence, in slouch hat and leggings holding his rifle across his body; the pink granite pedestal bears the Spanish War service cross. Hikers was soldiers\' slang in the war (1898). Gorham cast more than 50 across 23 states.',(G,x,y,z)=>{
 let t=stack(G,x,y,z,[[2.9,2.9,.4,PK2]]);frustum(G,x,t,z,2.0,2.0,1.5,1.5,2.0,PK);t+=2.0;pl(G,x,t,z,1.5,1.5,.12,BLK);cross(G,x,y+1.7,z+.78,.7,BLK);
 const q=fig(G,x,t+.12,z,S_,2.1,{coat:.3,hat:'wide',stride:.1,L:[.2,.13,.5],R:[.2,-.1,.52]});lm(G,q(.2,.38,.5),q(.2,-.4,.56),.025*2.1,BZ,4)});

add('g36','Veterans of the 36th Infantry Monument',-208,1229,5,1,'36th Infantry','Erected in 1959. A speckled granite arrowhead carries the T-Patch, the shoulder insignia of the 36th Infantry Division of the Texas National Guard, rising behind a long Texas Sunset Red Granite wall inscribed to the fighting men of the division. In World War I the division fought at Reims, France; in World War II the T-Patchers were the first American division to land on the European continent, in Italy.',(G,x,y,z)=>{
 const t=stack(G,x,y,z,[[5.0,1.1,1.1,mc('#8a4f46')]]);const A=mc('#c7bfb2');extrude(G,x,y,z-.2,[[0,.2],[-.55,.8],[-1.2,1.8],[-1.05,2.7],[-.45,3.0],[-.4,3.4],[.4,3.4],[.45,3.0],[1.05,2.7],[1.2,1.8],[.55,.8]],.5,A,0);
 pl(G,x,y+2.5,z+.07,1.5,.06,.5,PK2);pl(G,x,y+1.15,z+.07,.5,.06,1.4,PK2)});

add('ten','Ten Commandments Monument',-135.4,1199.3,3.5,1,'Ten Commandments','Erected in 1961 by the Fraternal Order of Eagles of Texas, which presented it to the people of Texas. A tall tablet of dark red granite with a double-arched top, shaped like two stone tablets, bears the inscription of the Ten Commandments. The U.S. Supreme Court upheld its display on the Capitol grounds in Van Orden v. Perry (2005).',(G,x,y,z)=>{
 const t=stack(G,x,y,z,[[1.7,.8,.3,mc('#5d3a34')]]);const P=[[-.62,0],[-.62,1.45]];for(const c0 of[-.31,.31])for(let k=0;k<=6;k++){const a=Math.PI-k/6*Math.PI;P.push([c0+Math.cos(a)*.31,1.45+Math.sin(a)*.34])}P.push([.62,0]);extrude(G,x,t,z,P,.3,mc('#6b4139'),0);
 pl(G,x,t+.25,z+.16,.95,.03,1.1,mc('#b3a9a0'));pl(G,x-.31,t+1.5,z+.16,.4,.03,.4,mc('#a89e96'));pl(G,x+.31,t+1.5,z+.16,.4,.03,.4,mc('#a89e96'))});

add('kids','Tribute to Texas Children',-105.3,1176.7,5.5,1,'Texas Children','Erected in 1998 by the school children of Texas. Lawrence Ludtke sculpted life-size bronze children on a field trip to the Capitol, honoring and celebrating the youth of Texas. The figures stand scattered on the lawn with no pedestal, so visitors can walk among them. Students from more than 600 Texas schools took part in fund-raising to build it.',(G,x,y,z)=>{
 const K=[[-2.6,.5,1.25,0],[-1.6,-.4,1.15,1],[.2,.6,1.3,2],[1.7,-.5,1.2,3],[3.0,.4,1.1,4]];
 for(const[a,b,H,k]of K){const px=x+a,pz=z+b,py=Y(px,pz);const q=fig(G,px,py,pz,S_+(k-2)*.3,H,{coat:.3,stride:.18,L:k===1?[.15,.28,.7]:[.12,.14,.5],R:k===0?[.15,-.28,.7]:[.12,-.14,.5]});if(k===4)pl(G,px-.12,py+H*.5,pz-.1,.28,.3,.38,BZ2,0)}});

add('pioneer','Texas Pioneer Woman Monument',-114.3,1162.9,4,1,'Pioneer Woman','Erected in 1998 by the Daughters of the Republic of Texas, District VIII. Sculptor Linda Sioux Henley made the life-size bronze of a young pioneer mother, her skirt blown by the wind, with a baby in her arms. She stands on a low Texas Sunset Red Granite pedestal and honors the pioneering women of early Texas.',(G,x,y,z)=>{
 const t=stack(G,x,y,z,[[1.9,1.9,.3,PK2]]);frustum(G,x,t,z,1.5,1.5,1.2,1.2,1.0,PK);pl(G,x,t+1.0,z,1.0,1.0,.15,BZ);discF(G,x,t+.6,z+.62,.2,BZ2);
 const q=fig(G,x,t+1.15,z,S_,1.8,{robe:1,L:[.12,.2,.72],R:[.1,-.15,.5]});const b=q(.12,.22,.74);lm(G,[b[0],b[1]-.25,b[2]],[b[0],b[1]+.1,b[2]],.11,BZ2,6);ball(G,b[0],b[1]+.2,b[2],.075,BZ2);lm(G,q(0,-.14,.1),q(.1,-.3,.0),.04*1.8,BZ,5)});

add('ww2','Texas World War II Memorial',-122.6,1131.9,4,1,'WWII Memorial','Erected in 2007 by the Texas World War II Memorial Committee with the State Preservation Board. A pale granite pillar with a bronze oak and wheat wreath hanging in its open center honors the 22,000 Texans who died in service in World War II (1941-1945); more than 830,000 served. The seventeen-foot pillar replicates the Texas pillar at the National World War II Memorial in Washington, D.C.',(G,x,y,z)=>{
 const t=stack(G,x,y,z,[[2.2,1.2,.25,GY2]]);pl(G,x,t,z,1.5,.8,1.6,LTG);for(const s of[-1,1])pl(G,x+s*.52,t+1.6,z,.46,.8,3.1,LTG);pl(G,x,t+4.7,z,1.5,.8,.5,LTG);pl(G,x,t+1.0,z+.41,.9,.03,.2,GY2);
 for(let k=0;k<16;k++){const a=k/16*TAU;ball(G,x+Math.cos(a)*.5,t+3.2+Math.sin(a)*.5,z+.1,.09,VERD)}
 pl(G,x,y-.4,z+3.4,1.1,1.0,1.5,PK);pl(G,x,y+1.1,z+3.4,1.2,1.1,.12,BZ2);discF(G,x,y+.5,z+3.93,.34,BZ2)});

add('liberty','Statue of Liberty Replica (Boy Scouts)',-118.6,1117.7,4,1,'Statue of Liberty copy','Erected in 1951 by the Boy Scouts of America and cast by Friedley-Voshardt; the green-patina bronze miniature rises from a stack of Texas limestone courses on a pink granite plinth. It first stood southwest of the Capitol and was moved during the 1990s grounds restoration. Workers found a time capsule, reburied in 2008 at the Boy Scout camp near Bastrop with a plaque marking a 2076 opening.',(G,x,y,z)=>{
 let t=stack(G,x,y,z,[[3.4,3.4,.35,PK2]]);frustum(G,x,t,z,3.0,3.0,1.8,1.8,.8,PK);t+=.8;pl(G,x,t-.1,z+.8,.7,.02,.4,BLK);frustum(G,x,t,z,1.55,1.55,1.15,1.15,2.5,LIME);for(let k=1;k<7;k++)pl(G,x,t+k*.35,z,1.5-k*.05,1.5-k*.05,.03,LIME2);t+=2.5;
 cyl(G,x,t,z,.45,.26,1.35,VERD,10);cyl(G,x,t+1.35,z,.28,.2,.65,VERD,9);ball(G,x,t+2.1,z,.16,VERD);for(let k=0;k<7;k++){const a=(k-3)*.42;lm(G,[x,t+2.15,z],[x+Math.sin(a)*.35,t+2.15+Math.cos(a)*.3+.05,z],.022,VERD,4)}
 lm(G,[x+.2,t+1.8,z],[x+.5,t+2.45,z],.065,VERD,5);lm(G,[x+.5,t+2.45,z],[x+.52,t+3.1,z],.055,VERD,5);cyl(G,x+.52,t+3.1,z,.05,.1,.2,GOLD,6);cyl(G,x+.52,t+3.3,z,.1,0,.28,GOLD,6);lm(G,[x-.2,t+1.8,z],[x-.3,t+1.6,z+.25],.055,VERD,5);pl(G,x-.32,t+1.35,z+.3,.1,.28,.42,VERD,.3)});

add('pearl','Pearl Harbor Monument',-110,1104,4,1,'Pearl Harbor','Erected in 1989 by the Pearl Harbor Survivors of Texas. Scott Field designed it in Texas Sunset Red Granite and marble: a half-round top with alternating pink and white marble rays around the bronze seal of the Pearl Harbor Survivors Association. It honors the Texas men and women in the military services present on Oahu when Japan bombed Pearl Harbor on December 7, 1941.',(G,x,y,z)=>{
 let t=stack(G,x,y,z,[[2.8,1.3,.3,GY2]]);pl(G,x,t,z,2.4,1.0,.9,PK);t+=.9;pl(G,x,t,z,2.0,.8,.9,mc('#e8e5df'));t+=.9;for(let k=0;k<6;k++)wedge(G,x,t,z,Math.PI-k*Math.PI/6,Math.PI-(k+1)*Math.PI/6,1.05,.7,k%2?mc('#e8e5df'):PK,0);discF(G,x,t+.2,z+.37,.4,BZ2)});

add('ww1','World War I Monument',-103,1098,4,1,'World War I','Erected in 1961 by the Department of Texas, Veterans of Foreign Wars. A Texas Sunset Red Granite stele topped by a shield-shaped crest carries a bronze seal and the dedication to veterans of World War I, flanked by long granite benches. It honors World War I (1914-1918) veterans, including the 198,000 Texans who served in the armed forces.',(G,x,y,z)=>{
 const t=y-.1;pl(G,x,y-.5,z,1.2,.9,.9,PK2);pl(G,x,y+.4,z,1.0,.7,2.6,PK);extrude(G,x,y+3.0,z,[[-.5,.7],[.5,.7],[.5,.25],[0,-.05],[-.5,.25]],.45,LTG,0);discF(G,x,y+1.9,z+.36,.22,BZ2);pl(G,x,y+1.2,z+.36,.7,.03,.55,LTG);
 for(const s of[-1,1]){pl(G,x+s*2.0,y-.5,z+.15,3.0,.55,.95,PK2);pl(G,x+s*2.0,y+.4,z+.15,3.2,.7,.14,PK)}pl(G,x,y-.5,z+.8,1.4,.5,.55,PK2)});

add('korea','Korean War Veterans Memorial',-122,1094,5,1,'Korean War','Erected in 1999 by the Texas Lone Star Chapter of the Korean War Veterans Association. Sculptor Edward L. Hankey perched a bronze eagle, wings spread over a globe, on the peak of a polished Texas Sunset Red Granite star whose arms slope to the ground, with service seals on the faces. It honors the 289,000 Texans who served in the Korean War (1950-1953) and names 1,723 killed or missing.',(G,x,y,z)=>{
 const b=gy(x,z,2);const Pk=[x,b+2.7,z],V=[];for(let i=0;i<10;i++){const a=-S_+i*Math.PI/5,r=i%2?1.2:3.4;V.push([x+Math.cos(a)*r,b-.2,z+Math.sin(a)*r])}
 for(let i=0;i<10;i++){const a=V[i],c=V[(i+1)%10],m=[(a[0]+c[0]+Pk[0])/3-x,0,(a[2]+c[2]+Pk[2])/3-z],L=Math.hypot(m[0],m[2])||1;const nn=[m[0]/L,.6,m[2]/L],cc=i%2?PK2:PK;G.tri(Pk,a,c,nn,cc);G.tri(Pk,c,a,[-nn[0],-nn[1],-nn[2]],cc)}
 pl(G,x,b-.4,z+3.2,1.3,.8,1.2,PK);discF(G,x,b+.3,z+3.62,.3,BZ2);discF(G,x-.3,b+2.0,z+.55,.2,BZ2);discF(G,x+.3,b+2.0,z+.55,.2,BZ2);
 const t=b+2.75;ball(G,x,t+.2,z,.22,BZ);lm(G,[x,t+.5,z],[x+.1,t+.7,z+.1],.17,BZ,6);ball(G,x+.15,t+.8,z+.22,.09,BZ);lm(G,[x+.2,t+.8,z+.3],[x+.25,t+.74,z+.42],.03,GOLD,4);lm(G,[x,t+.5,z],[x-.3,t+.35,z-.4],.09,BZ,5);
 for(const s of[-1,1]){lm(G,[x+s*.1,t+.6,z],[x+s*.8,t+1.1,z],.1,BZ,5);lm(G,[x+s*.8,t+1.1,z],[x+s*1.6,t+1.45,z-.1],.08,BZ,5);lm(G,[x+s*.8,t+.95,z],[x+s*1.5,t+1.15,z-.1],.06,BZ,5)}});

add('dav','Disabled American Veterans of Texas Monument',28.2,1219.4,4,1,'Disabled Veterans','Erected in 1980 by the Department of Texas, Disabled American Veterans and Auxiliary. A three-part Texas Sunset Red Granite wall on a long base rises to a tall center panel with a rounded top and the bronze seal of the Disabled American Veterans, flanked by lower wings with inscriptions. It pays tribute to all Texans disabled while serving in the U.S. military.',(G,x,y,z)=>{
 const t=stack(G,x,y,z,[[4.4,1.1,.4,GY]]);pl(G,x,t,z,1.4,.8,1.9,PK);extrude(G,x,t+1.9,z,archPts(1.4,0,.7).slice(1),.8,PK,0);for(const s of[-1,1]){pl(G,x+s*1.5,t,z,1.5,.7,1.15,PK)}
 discF(G,x,t+2.5,z+.41,.22,BZ2);pl(G,x,t+.9,z+.41,.95,.03,.9,LTG);pl(G,x-1.5,t+.5,z+.36,.9,.03,.4,LTG);pl(G,x+1.5,t+.5,z+.36,.9,.03,.4,LTG);discF(G,x,t+.45,z+.42,.2,LTG)});

add('peace',"Texas Peace Officers' Memorial",28,1203,8,1,'Peace Officers (Law Enforcement)','Erected in 1999 by the Texas Commission on Law Enforcement with the State Preservation Board; Linda Johnson designed it. A slim black granite obelisk stands on a round granite plaza, encircled by curved black walls with open squares, inscribed with names of officers lost in the line of duty. It honors those who died since August 5, 1823, when Stephen F. Austin commissioned the first ten officers, known as Rangers.',(G,x,y,z)=>{
 const b=gy(x,z,4);cyl(G,x,b-.4,z,4.4,4.3,.8,BLK,28);cyl(G,x,b+.38,z,3.6,3.6,.06,mc('#b9b8b2'),28);cyl(G,x,b+.42,z,2.8,2.8,.04,mc('#34363b'),28);
 for(const s of[-1,1])pl(G,x+s*.24,b+.4,z,.42,.4,6.4,BLK);for(const s of[-1,1])lm(G,[x+s*.24,b+6.8,z],[x+s*.24,b+7.2,z],.2,BLK,4);
 for(const[a0,a1]of[[110,250],[-70,70]]){const n=11;for(let k=0;k<n;k++){const a=(a0+(k+.5)/n*(a1-a0))*Math.PI/180,px=x+Math.cos(a)*6.5,pz=z+Math.sin(a)*6.5,py=Y(px,pz),L=(a1-a0)*Math.PI/180*6.5/n+.1;pl(G,px,py-.2,pz,L,.5,1.2,BLK,a+S_);pl(G,px,py+1.0,pz,L,.5,.9,BLK,a+S_);
   const a2=a+.5*(a1-a0)*Math.PI/180/n;const qx=x+Math.cos(a2)*6.5,qz=z+Math.sin(a2)*6.5;pl(G,qx,py+.9,qz,.3,.5,.2,BLK,a2+S_)}}});

add('viet','Vietnam Veterans Monument',32.4,1175.6,6,1,'Vietnam Veterans','Erected in 2014 by the Texas Capitol Vietnam Veterans Monument Committee. Sculptor Duke Sundt placed five bronze soldiers, an infantry patrol in action reflecting Texas\'s diversity, on a rocky mound atop an octagonal Texas Sunset Red Granite base ringed by eight bronze bas-relief panels of the military forces used in the war. It honors the 3,417 Texans who died in the Vietnam War (1964-1973).',(G,x,y,z)=>{
 cyl(G,x,y-.5,z,4.4,4.2,.7,GY2,8);cyl(G,x,y+.2,z,3.9,3.7,1.0,PK,8);for(let k=0;k<8;k++){const a=k/8*TAU+TAU/16,px=x+Math.cos(a)*3.82,pz=z+Math.sin(a)*3.82;pl(G,px,y+.4,pz,2.5,.12,.7,BZ2,a+S_)}
 cyl(G,x,y+1.2,z,3.4,2.6,.55,BZ2,10);const t=y+1.7,F=[[-1.5,1.2,0,.25,'pt'],[-.2,.8,.2,.1,'rf'],[1.1,1.2,-.1,.05,'rd'],[.1,-.5,.5,-.08,'wd'],[-1.2,-.7,.3,.12,'rf']];
 F.forEach(([a,b,r,ln,k])=>{const q=fig(G,x+a,t,z+b,S_+r,1.85,{coat:.22,hat:'helmet',stride:.24,lean:.08+ln,L:[.18,.15,.6],R:[.15,-.12,.62]});lm(G,q(.15,-.12,.5),q(.2,.1,.96),.025*1.85,BZ,4);if(k==='rd'){const p=q(-.1,0,.6);pl(G,p[0],p[1],p[2],.45,.45,.2,BZ2,0)}})});

add('tejano','Tejano Monument',-84.4,1457.2,9,1,'Tejano Monument','Erected in 2012 by Tejano Monument, Inc. Sculptor Armando Hinojosa placed nine life-size bronze figures, a Spanish conquistador, a vaquero on horseback, longhorn cattle and a pioneer family, on a rough 275-ton Texas Sunset Red Granite outcrop with five plaques telling the Tejano story. It honors the Spanish and Mexican explorers and settlers who began settling Texas in the 1500s and their culture.',(G,x,y,z)=>{
 const R=(dx,dz,w,d,h,c,r=0)=>pl(G,x+dx,Y(x+dx,z+dz)-.4,z+dz,w,d,h+.4,c,r);R(0,0,12.5,3.2,1.0,PK2,.0);R(-1.0,-.6,9,2.4,1.9,PK,.03);R(4.4,-.5,3.0,2.6,2.8,PK2,-.04);R(-4.6,.2,3.5,2.2,1.5,PK,.05);R(1.5,.2,3,1.8,1.4,PK2,-.05);
 for(let k=0;k<5;k++)pl(G,x-3.6+k*1.85,y+.9,z+1.7,1.3,.07,.8,BZ,0);
 fig(G,x+4.4,y+2.4,z-.5,S_,2.0,{coat:.3,hat:'helmet',L:[.12,.16,.9],R:[.14,-.12,.5]});const P=horse(G,x+2.4,y+1.6,z-.6,S_,1.0,BZ,0);rider(G,P,1.0,BZ,{});
 steer(G,x-.2,y+1.5,z+.3,S_-.5,.7,BZ);steer(G,x-1.8,y+1.4,z-.3,S_-.6,.65,BZ);
 fig(G,x-3.2,y+1.3,z-.4,S_,1.75,{coat:.3,hat:'wide',L:[.12,.15,.5],R:[.14,-.14,.6]});fig(G,x-3.9,y+1.3,z+.1,S_,1.6,{robe:1,L:[.12,.15,.55],R:[.14,-.14,.58]});
 fig(G,x-5.4,y+.8,z+.6,S_,1.2,{robe:1,L:[.12,.15,.3],R:[.1,-.14,.3]});fig(G,x-2.2,y+1.05,z+.9,S_,1.25,{coat:.3,stride:.2,L:[.2,.15,.4],R:[.1,-.14,.5]});goat(G,x-1.2,y+1.0,z+.9,S_,.9,BZ)});

add('taahm','Texas African American History Memorial',-198.5,1419.1,11,1,'African American History Memorial','Erected in 2016 by the Texas African American History Memorial Foundation. Sculptor Ed Dwight traced African American history in Texas from the 1500s to the present on a curved bronze wall of figures, from Revolutionary fighter Hendrick Arnold to congresswoman Barbara Jordan. The raised central scene shows Juneteenth, June 19, 1865, when enslaved people in Texas learned they were free.',(G,x,y,z)=>{
 for(let k=0;k<16;k++){const a=(-75+k*10)*Math.PI/180,px=x+Math.sin(a)*8.8,pz=z+7.5-Math.cos(a)*8.8,py=Y(px,pz);pl(G,px,py-.3,pz,1.9,.9,.9,PK2,a);pl(G,px,py+.4,pz,1.9,.45,.2,BZ,a)}
 for(let k=0;k<14;k++){const a=(-65+k*10)*Math.PI/180,px=x+Math.sin(a)*7.0,pz=z+7.5-Math.cos(a)*7.0-.0,py=Y(px,pz);pl(G,px,py-.3,pz,1.5,.6,3.4,mc('#3d352a'),a)}
 cyl(G,x,y-.4,z+.2,2.7,2.6,2.9,BZ2,16);const q1=fig(G,x-.35,y+2.5,z+.2,S_,2.3,{coat:.3,stride:.15,L:[.12,.14,.55],R:[.25,-.16,1.05]});fig(G,x+.45,y+2.5,z+.2,S_,2.1,{robe:1,L:[.12,.14,.6],R:[.1,-.14,.5]});
 for(let k=0;k<12;k++){const a=(-.8+k*.145),px=x+Math.sin(a)*2.0,pz=z+2.2-Math.cos(a)*.9+.3;fig(G,px,Y(px,pz)+.9+(k%2)*.3,pz,S_,1.3,{coat:.3,robe:k%3===0,L:[.12,.14,.5],R:[.12,-.14,.5]})}
 for(const[a,H]of[[-7.2,2.4],[-5.2,2.2],[5.2,2.2],[7.2,2.4]]){const px=x+a,pz=z+5.3-Math.cos(a/8.8)*.5,py=Y(px,pz);pl(G,px,py-.3,pz,1.2,1.2,.8,PK2);fig(G,px,py+.5,pz,S_,H,{coat:.3,hat:a<0?'wide':undefined,L:[.12,.14,.5],R:[.12,-.14,.5]})}
for(let k=0;k<6;k++)pl(G,x-4+k*1.6,y+.35,z+8.0+Math.abs(k-2.5)*.02,1.1,.06,.55,BLK,0)});

add('price','Price of Liberty Memorial',95.9,1400.4,6,1,'Price of Liberty (Gold Star)','Erected in 2018 by the Texas War Memorial Foundation. Sculptor Sandra Van Zandt shows a service member and family parting before a deployment in the Global War on Terror. Designed with Gold Star Families, it focuses on the sacrifice of families of fallen veterans. Its Liberty figure was modeled on the Goddess of Liberty atop the Capitol dome. Form drawn from the text description.',(G,x,y,z)=>{
 const t=stack(G,x,y,z,[[6.4,3.0,.35,GY2],[5.8,2.5,.8,PK]]);
 fig(G,x+1.0,t,z+.2,-S_,1.85,{coat:.3,hat:'cap',stride:.15,L:[.12,.14,.6],R:[.1,-.12,.55]});pl(G,x+1.0,t+.8,z+.52,.45,.6,.4,BZ2);
 fig(G,x+.2,t,z+.4,S_-.4,1.65,{robe:1,L:[.14,.14,.7],R:[.12,-.1,.65]});fig(G,x-.35,t,z+.55,S_,1.0,{coat:.3,L:[.1,.1,.6],R:[.1,-.1,.6]});
 pl(G,x-1.8,t,z-.4,1.0,1.0,1.7,PK2);const L=fig(G,x-1.8,t+1.7,z-.4,S_,2.3,{robe:1,L:[.1,.14,.5],R:[.12,-.12,1.1]});const h=L(.12,-.12,1.12);cyl(G,h[0],h[1],h[2],.05,.09,.3,GOLD,6)});

add('archive','Archive War cannon',66,1368.4,2.5,1,'Archive War cannon','The Archive War of 1842: after Sam Houston ordered the Republic\'s government records moved from Austin to Houston, Austin citizens, alarmed at losing the capital, fired a cannon at the wagons and brought the archives back. A historical marker and a cannon recall that episode here. The cannon form is a simplified guess.',(G,x,y,z)=>{
 const b=gy(x,z,1.3);pl(G,x,b-.3,z,2.6,1.6,.5,GY2);pl(G,x,b+.2,z,.9,2.0,.3,BZ2);lm(G,[x,b+.95,z-1.1],[x,b+1.35,z+1.2],.22,BZ,10);ball(G,x,b+.95,z-1.15,.2,BZ);for(const w of[-1,1])lm(G,[x+w*.5,b+.62,z-.2],[x+w*.62,b+.62,z-.2],.62,BZ2,12)});

const fiske=(G,x,y,z)=>{cyl(G,x,y-.4,z,2.6,2.5,.9,mc('#d8d1bd'),20);cyl(G,x,y+.4,z,2.15,2.15,.1,WAT,20);cyl(G,x,y+.3,z,.45,.3,.7,BLK,10);cyl(G,x,y+1.0,z,.2,.12,.7,BLK,8);cyl(G,x,y+1.7,z,.85,.2,.3,BLK,12);cyl(G,x,y+2.0,z,.14,.1,.5,BLK,8);cyl(G,x,y+2.5,z,.55,.12,.22,BLK,10);for(let k=0;k<6;k++){const a=k/6*TAU;lm(G,[x,y+2.7,z],[x+Math.cos(a)*.35,y+3.15,z+Math.sin(a)*.35],.05,BLK,4)}};
add('fnt1','Capitol grounds fountain (cast iron replica)',-147.1,1382.9,4,0,'',"A fountain is mapped here on the south grounds. The Capitol grounds have a cast-iron tiered fountain, a replica of an 1904 original by J. W. Fiske of New York, set in a round pool with a stone rim. Which mapped fountain is the replica is unverified, so both use this form.",fiske);
add('fnt2','Capitol grounds fountain (cast iron replica)',-114.4,1393.2,4,0,'',"A second fountain is mapped on the south lawn beside the Great Walk. It uses the same tiered cast-iron form as the replica of the 1904 Fiske original; the real fountain's exact design and location are unverified.",fiske);
add('gfnt','1928 Granite Water Fountain',48,1266,2.5,0,'',"A pink granite drinking fountain dated 1928 stands near the Capitol, topped by a tall iron lamp post with five globes and set beside the old iron fence. Photographs show a basin on a stone pedestal. Details beyond the photo are unverified. Position is from a Wikimedia Commons photo location and an OpenStreetMap art node.",(G,x,y,z)=>{
 cyl(G,x,y-.3,z,.7,.6,.6,PK2,8);frustum(G,x,y+.3,z,.65,.65,.45,.45,.8,PK);cyl(G,x,y+1.1,z,.28,.26,2.6,mc('#233328'),8);cyl(G,x,y+3.7,z,.4,.25,.15,mc('#233328'),8);for(let k=0;k<5;k++){const a=k/5*TAU;ball(G,x+Math.cos(a)*.38,y+4.0,z+Math.sin(a)*.38,.13,mc('#f1ecd8'))}ball(G,x,y+4.2,z,.14,mc('#f1ecd8'))});
add('drink','Drinking fountain',-69.7,1343,2.5,0,'','A drinking fountain is mapped here on the east side of the Great Walk, near the old oaks and monuments of the south lawn.',(G,x,y,z)=>{pl(G,x,y-.2,z,.5,.5,1.05,GY);cyl(G,x,y+.85,z,.4,.34,.18,GY2,8);cyl(G,x,y+1.03,z,.3,.3,.02,WAT,8)});

/* ---- build, nudge off roads, pin, info, clear ---- */
const okS=(x,z)=>x>X0+20&&x<X1-20&&z>Z0+20&&z<Z1-20;
for(const m of NO)try{const x=m.x,z=m.z;if(!okS(x,z))continue;let ground=gy(x,z,Math.min(m.r,3));const G=cg(x,z);m.fn(G,x,ground,z);
  const out=window.__info||(window.__info=[]);const e={x,z,r:m.r+1,n:m.n,t:m.t,id:m.id};out.push(e);m.e=e;
  if(m.pin)(window.__pins=window.__pins||[]).push({x,z,s:m.pin,bg:'#e7dcc0',fg:'#15233f'});CLEAR_CAP.push([x,z,m.r+1.5]);try{if(typeof CLEAR!=='undefined')CLEAR.push([x,z])}catch(e2){}
 }catch(e){console.warn('39h',m.id,e)}
/* the older generic marker cards from 39c sit at the same spots: drop them so each monument has one card */
try{const gone=/^(Heroes of the Alamo|Texas Rangers|Volunteer Firemen|Southern Confederacy|Texas African American|Tejano Monument|Tribute to Texas|The Ten Commandments|Copy of Statue|Texas World War II|Vietnam Veterans|The Archive War)/,I=window.__info;
 for(let i=I.length-1;i>=0;i--){const q=I[i];if(q.id)continue;if(gone.test(q.n||'')&&NO.some(m=>m.e&&Math.hypot(m.x-q.x,m.z-q.z)<12))I.splice(i,1)}}catch(e){console.warn('39h dedupe',e)}
for(const[k,G]of CH){try{addG(G,mats.r)}catch(e){console.warn('39h mesh',k,e)}}

/* ---- Capitol grounds walk checklist (saved with store) ---- */
const WALK=NO.filter(m=>m.walk&&m.e);let seen=new Set((store.get('capwalk',[])||[]).filter(i=>WALK.some(m=>m.id===i)));
window.__capWalk={total:WALK.length,get seen(){return seen.size},list:()=>WALK.map(m=>[m.n,seen.has(m.id)])};
{let hx=-96,hz=1392;for(const[dx,dz]of[[0,0],[8,0],[-8,0],[0,8],[0,-8],[12,6],[-12,6]]){if(free(hx+dx,hz+dz)&&!onRoadAt(hx+dx,hz+dz,.4)){hx+=dx;hz+=dz;break}}
 (window.__info||(window.__info=[])).push({x:hx,z:hz,r:6,n:'Capitol grounds walk',id:'capwalk',get t(){const left=WALK.filter(m=>!seen.has(m.id)).map(m=>m.pin||m.n);return seen.size+' of '+WALK.length+' monuments seen.'+(left.length?' Still to find: '+left.slice(0,8).join(', ')+(left.length>8?', and '+(left.length-8)+' more':'')+'.':' You have seen every monument on the grounds.')}});
 (window.__pins=window.__pins||[]).push({x:hx,z:hz,s:'Capitol grounds walk',bg:'#bf5700',fg:'#ffffff'})}
setInterval(()=>{try{if(typeof mode==='undefined'||mode!=='play'||(typeof ins!=='undefined'&&ins)||typeof me==='undefined')return;let n=0;for(const m of WALK){if(seen.has(m.id))continue;if(Math.hypot(m.x-me.x,m.z-me.z)<m.r+1.5){seen.add(m.id);n++}}
 if(n){store.set('capwalk',[...seen]);try{toast('Capitol grounds walk: '+seen.size+' of '+WALK.length+' seen'+(seen.size===WALK.length?'. All of them!':''),3)}catch(e){}}}catch(e){}},700);
}}}catch(e){console.warn('39h',e)}
