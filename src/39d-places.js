/* ---------- 39d: signature places. Details on real walls (outward normal of edge a->c is ((c.z-a.z)/L,-(c.x-a.x)/L)), plain lettering only.
   Tower belfry, deck rail, shields and alphabet bands; carved name plates; Tower Garden; West Mall gate piers and planters; Biological Laboratories greenhouse;
   Ransom Center etched windows; Ellsworth Kelly's Austin; Austintatious mural; red bus lanes on Guadalupe; kiosks; painted utility boxes; pins and info lines.
   Sources and doubts are in data-prep/places.md. ---------- */
{
const cc=h=>C(h);
const LIME=cc('#e4d8bb'),LIME2=cc('#cdbf9d'),DKS=cc('#2c2f33'),GOLD=cc('#b8912f'),BRZ=cc('#9a7338'),NAVY=cc('#15233f'),GRN=cc('#3f6b3a'),WHT=cc('#f2efe6');
const CH=new Map(),cg=(x,z)=>{const k=Math.floor(x/250)+'|'+Math.floor(z/250);return CH.get(k)||CH.set(k,new Geo()).get(k)};
const SGM=new Map(),sgc=(x,z)=>{const k=Math.floor(x/250)+'|'+Math.floor(z/250);return SGM.get(k)||SGM.set(k,new Geo()).get(k)};
const GGM=new Map(),ggc=(x,z)=>{const k=Math.floor(x/250)+'|'+Math.floor(z/250);return GGM.get(k)||GGM.set(k,new Geo()).get(k)};
const okAt=(x,z,pad=.4)=>x>X0+20&&x<X1-20&&z>Z0+20&&z<Z1-20&&free(x,z)&&!onRoadAt(x,z,pad);
const pins=(window.__pins=window.__pins||[]),infos=(window.__info=window.__info||[]);
const pin=(x,z,s)=>pins.push({x,z,s,bg:'#d9e6d2',fg:'#15233f'});
const info=(x,z,n,t)=>infos.push({x,z,r:8,n,t});
const bf=k=>blds.find(b=>b.code===k)||blds.find(b=>b.name===k)||blds.find(b=>b.name&&b.name.includes(k));
const edgesOf=b=>{const out=[];b.poly.forEach((a,i)=>{const c=b.poly[(i+1)%b.poly.length],L=Math.hypot(c[0]-a[0],c[1]-a[1]);if(L>3)out.push({a,c,L,ux:(c[0]-a[0])/L,uz:(c[1]-a[1])/L,nx:(c[1]-a[1])/L,nz:-(c[0]-a[0])/L,mx:(a[0]+c[0])/2,mz:(a[1]+c[1])/2})});return out};
const facing=(b,dx,dz,minL=8)=>{let best=null,sc=-9;for(const e of edgesOf(b)){if(e.L<minL)continue;const s=e.nx*dx+e.nz*dz;if(s>.85&&e.L*s>sc){sc=e.L*s;best=e}}return best};
const openEdge=(b,minL=10)=>{let best=null;for(const e of edgesOf(b)){if(e.L<minL)continue;if(okAt(e.mx+e.nx*3,e.mz+e.nz*3,.2)&&(!best||e.L>best.L))best=e}return best};
/* the wall the mapped path reaches, as an edge record centred where the path meets it */
const entE=b=>{const k=b.code||b.name,t=targets[k];if(t&&t.b===b&&t.n&&typeof segOf==='function'){const s=segOf(b,t.n.x,t.n.z);if(s&&s.L>=7)return{mx:s.px,mz:s.pz,ux:(s.b[0]-s.a[0])/s.L,uz:(s.b[1]-s.a[1])/s.L,nx:s.n[0],nz:s.n[1],L:s.L,a:s.a,c:s.b}}return openEdge(b)};
const wp=(e,u,d)=>[e.mx+e.ux*u+e.nx*d,e.mz+e.uz*u+e.nz*d];

/* ---- lettering atlas: every plain-lettered plate is one row of one texture ---- */
const RW=768,RH=64,NR=56,rows=[];
const mctx=document.createElement('canvas').getContext('2d');mctx.font='700 40px "Public Sans",Arial,sans-serif';
const rowFor=(t,bg,fg)=>{let i=rows.findIndex(r=>r.t===t&&r.bg===bg&&r.fg===fg);if(i<0){if(rows.length>=NR)return null;rows.push({t,bg,fg,w:Math.min(RW-8,Math.ceil(mctx.measureText(t).width)+36)});i=rows.length-1}return{i,w:rows[i].w}};
const vOf=i=>[1-(i+1)*RH/(RH*NR),1-i*RH/(RH*NR)];
/* a lettered plate on a wall: stone backing slab touching the wall, lettering on its face */
const plate=(e,u,y,t,o={})=>{const r=rowFor(t,o.bg||'#dcd0b4',o.fg||'#4a3b28');if(!r)return false;let h=o.h||1.3,W=h*r.w/RH;const mx=o.maxW||e.L*.85;if(W>mx){h*=mx/W;W=mx}
 const c=wp(e,u,.2),G=cg(c[0],c[1]),rot=Math.atan2(e.uz,e.ux);box(G,c[0],y,c[1],W+.3,h+.2,.4,o.slab||LIME2,rot);
 const p=wp(e,u,.43),ux=e.ux*W/2,uz=e.uz*W/2,A=[p[0]-ux,y+.1,p[1]-uz],B=[A[0],y+.1+h,A[2]],Cq=[p[0]+ux,y+.1+h,p[1]+uz],D=[Cq[0],y+.1,Cq[2]],[v0,v1]=vOf(r.i);
 sgc(c[0],c[1]).quad(A,B,Cq,D,[e.nx,0,e.nz],WH,r.w/RW,0,v0,v1);return true};
/* name plates above the doorway (or on the longest open wall) */
const plates=[['BTL','BATTLE HALL'],['SUT','SUTTON HALL'],['GOL','GOLDSMITH HALL'],['Hogg Memorial','HOGG AUDITORIUM'],['UNB','TEXAS UNION'],['AHG','ANNA HISS GYMNASIUM'],['LTH','LITTLEFIELD HOUSE'],['GEA','GEARING HALL'],['PCL','PERRY-CASTAÑEDA LIBRARY'],['JES','JESTER CENTER'],['WCP','STUDENT ACTIVITY CENTER'],['WEL','WELCH HALL'],['PAI','PAINTER HALL'],['BIO','BIOLOGICAL LABORATORIES'],['HRC','HARRY RANSOM CENTER'],['BMA','BLANTON MUSEUM OF ART'],['Texas State History','BULLOCK TEXAS STATE HISTORY MUSEUM'],['LBJ','LYNDON BAINES JOHNSON LIBRARY'],['SRH','SID RICHARDSON HALL'],['TMM','TEXAS MEMORIAL MUSEUM'],['WIN','WINSHIP DRAMA BUILDING'],['Performing Arts Center','PERFORMING ARTS CENTER'],['DFA','DOTY FINE ARTS BUILDING'],['Etter-Harbin','ETTER-HARBIN ALUMNI CENTER'],['RRH','ROWLING HALL'],['GDC','GATES COMPUTER SCIENCE COMPLEX'],['EER','ENGINEERING EDUCATION AND RESEARCH CENTER'],['BEL','BELLMONT HALL'],['BAT','BATTS HALL'],['MEZ','MEZES HALL'],['BEN','BENEDICT HALL'],['PAR','PARLIN HALL'],['CAL','CALHOUN HALL'],['HRH','HOMER RAINEY HALL'],['GAR','GARRISON HALL'],['WCH','WILL C. HOGG BUILDING']];
let nPl=0;
for(const[k,t]of plates){const b=bf(k);if(!b)continue;const e=entE(b);if(!e)continue;const gy=Y(e.mx+e.nx*1.2,e.mz+e.nz*1.2);if(b.roof-gy<8.5)continue;const h=1.2,y=Math.min(gy+5.9,b.roof-h-1);if(plate(e,0,y,t,{h,maxW:Math.min(e.L*.8,16)}))nPl++}
/* shop and pub signs on the mapped wall nearest a point of interest */
const plateAt=(x,z,t,o)=>{let best=null,m=14;for(const b of blds){if(Math.abs(b.cx-x)>120||Math.abs(b.cz-z)>120)continue;for(const e of edgesOf(b)){const d=segDist(x,z,[e.a[0],e.a[1],e.c[0],e.c[1]])[0];if(d<m&&e.L>=5){m=d;best={e,b}}}}if(!best)return;const{e,b}=best,u=clamp((x-e.mx)*e.ux+(z-e.mz)*e.uz,-e.L/2+2,e.L/2-2),gy=Y(e.mx,e.mz);if(b.roof-gy<5)return;plate(e,u,Math.min(gy+3.2,b.roof-2.6),t,{h:.8,maxW:e.L*.7,...o})};
plateAt(-185.3,-3.4,'CACTUS CAFE',{bg:'#2d3a2f',fg:'#f0e1b5',slab:cc('#4b4b47')});

/* ================= the Tower: belfry louvres with carillon bells, deck rail, shields, alphabet bands ================= */
try{const G=cg(TX,TZ),y=h=>TG+h,cs=Math.cos(TR),sn=Math.sin(TR),at=(u,v)=>[TX+u*cs-v*sn,TZ+u*sn+v*cs];
 const arch=(cx,cz,ux,uz,nx,nz,y0,y1,w,col)=>{const A=[cx-ux*w/2,y0,cz-uz*w/2],B=[A[0],y1,A[2]],Cq=[cx+ux*w/2,y1,cz+uz*w/2],D=[Cq[0],y0,Cq[2]];G.quad(A,B,Cq,D,[nx,0,nz],col);
  const n=8;for(let i=0;i<n;i++){const t0=Math.PI*i/n,t1=Math.PI*(i+1)/n,p=(t)=>[cx+ux*Math.cos(t)*w/2,y1+Math.sin(t)*w/2,cz+uz*Math.cos(t)*w/2];G.tri([cx,y1,cz],p(t0),p(t1),[nx,0,nz],col)}};
 for(let i=0;i<4;i++){const t=i*Math.PI/2-TR,nx=Math.sin(t),nz=Math.cos(t),ux=-nz,uz=nx;
  /* belfry: three louvred openings per face, a bronze bell hung in each */
  for(let k=-1;k<=1;k++){const d=6.4+.07,cx=TX+nx*d+ux*k*3.5,cz=TZ+nz*d+uz*k*3.5;arch(cx,cz,ux,uz,nx,nz,y(72.4),y(77.0),2.4,cc('#2a2724'));
   const bx=TX+nx*(6.4+.38)+ux*k*3.5,bz=TZ+nz*(6.4+.38)+uz*k*3.5,by=y(74.0);cyl(G,bx,by,bz,.62,.3,1.0,BRZ,8);cyl(G,bx,by+1,bz,.3,.12,.3,BRZ,6);cyl(G,bx,by-.12,bz,.07,.07,.2,DKS,5)}
  /* two plain heraldic shields per face on the ledge below the belfry (generic shape, no emblem) */
  for(const k of[-1,1]){const d=8.6+.06,cx=TX+nx*d+ux*k*4.4,cz=TZ+nz*d+uz*k*4.4,w=1.5,y0=y(69.0),H=2.0,P=(f,v,dd=0)=>[cx+ux*w/2*f+nx*dd,y0+v,cz+uz*w/2*f+nz*dd];
   for(const[sc,col,dd]of[[1,GOLD,0],[.78,NAVY,.03]]){const pts=[[-1,1],[1,1],[1,.45],[0,0],[-1,.45]].map(([f,v])=>[f*sc,(.5+(v-.5)*sc)*H]);
    for(let j=0;j<pts.length;j++){const a=pts[j],b=pts[(j+1)%pts.length];G.tri(P(0,H*.5,dd),P(a[0],a[1],dd),P(b[0],b[1],dd),[nx,0,nz],col)}}}
  }
 /* observation deck: rail round the ledge at the top of the shaft */
 for(let s=0;s<4;s++){const rot=TR+(s%2)*Math.PI/2,sg=s<2?1:-1,L=19.4,n=Math.round(L/1.6);for(let k=0;k<=n;k++){const u=-L/2+L*k/n,pt=s%2?at(sg*9.7,u):at(u,sg*9.7);box(G,pt[0],y(68.2),pt[1],.08,1.1,.08,DKS,rot)}
  const c=s%2?at(sg*9.7,0):at(0,sg*9.7);box(G,c[0],y(68.2)+1.05,c[1],L,.07,.07,DKS,rot);box(G,c[0],y(68.2)+.55,c[1],L,.04,.04,DKS,rot)}
 /* alphabet bands (Greek, Latin, Hebrew) in dark panels on the shaft; three faces */
 const bands=[[1,'ΑΒΓΔΕΖΗΘΙΚΛΜΝΞΟΠΡΣΤΥΦΧΨΩ'],[2,'ABCDEFGHIJKLMNOPQRSTUVWXYZ'],[3,'אבגדהוזחטיכלמנסעפצקרשת']];
 for(const[i,txt]of bands){const t=i*Math.PI/2-TR,nx=Math.sin(t),nz=Math.cos(t),e={mx:TX+nx*9.2,mz:TZ+nz*9.2,ux:-nz,uz:nx,nx,nz,L:14};plate(e,0,y(60.2),txt,{bg:'#3a342b',fg:'#c9a24a',slab:cc('#4a4339'),h:1.15,maxW:11})}
}catch(e){console.warn("39d",e)}
/* ================= Tower Garden: small parterre on the free ground just north of the Main Building ================= */
try{const m=bf('MAI');if(m){let spot=null;for(let z=-37;z>=-56&&!spot;z-=2)for(let x=-24;x<=26&&!spot;x+=2){let ok=true;for(const[i,j]of[[-9,-6],[9,-6],[-9,6],[9,6],[0,0],[0,-6],[0,6],[-9,0],[9,0]])if(!okAt(x+i,z+j,1.2)||Math.abs(Y(x+i,z+j)-Y(x,z))>.7)ok=false;if(ok)spot=[x,z]}
 if(spot){const[X,Z]=spot,G=cg(X,Z),y=Y(X,Z),bed=['#c24a5a','#e0b13a','#7a4aa3','#e8e2d0'];
  box(G,X,y,Z,18.4,.05,1.3,cc('#cfc4a8'));box(G,X,y,Z,1.3,.05,12.4,cc('#cfc4a8'));
  for(const sx of[-1,1])for(const sz of[-1,1]){const cx=X+sx*4.6,cz=Z+sz*3.2;box(G,cx,y,cz,7.2,.12,4.8,cc('#5b4a36'));
   for(const[w,d,dx,dz]of[[7.6,.4,0,2.5],[7.6,.4,0,-2.5],[.4,5,3.7,0],[.4,5,-3.7,0]])box(G,cx+dx,y,cz+dz,w,.55,d,GRN);
   for(let k=0;k<9;k++){const px=cx+((k%3)-1)*2,pz=cz+(Math.floor(k/3)-1)*1.4;cyl(G,px,y+.1,pz,.45,.35,.3,cc(bed[(k+(sx>0)+(sz>0)*2)%4]),6)}}
  cyl(G,X,y,Z,1.5,1.4,.55,LIME2,12);cyl(G,X,y+.55,Z,1.2,1.2,.1,cc('#5f8f9a'),12);
  pin(X,Z,'Tower Garden');info(X,Z,'Tower Garden','A small formal garden behind the Main Building. This one is a stand-in for its parterre; the exact layout is unverified.')}}}catch(e){console.warn("39d",e)}
/* ================= West Mall: limestone gate piers at the Guadalupe end and limestone planters along the loop ================= */
try{const wm=ways.find(w=>w.name==='West Mall');if(wm){const G=cg(-200,0);
 let gp=null;for(let k=0;k<20&&!gp;k++){const a=wm.p[0],b=wm.p[1],L=Math.hypot(b[0]-a[0],b[1]-a[1]),ux=(b[0]-a[0])/L,uz=(b[1]-a[1])/L,px=a[0]+ux*k*1.2,pz=a[1]+uz*k*1.2,nx=-uz,nz=ux,o=wm.w/2+1.1;
  if(okAt(px+nx*o,pz+nz*o,.5)&&okAt(px-nx*o,pz-nz*o,.5))gp={px,pz,nx,nz,rot:Math.atan2(uz,ux)}}
 if(gp)for(const e of[-1,1]){const x=gp.px+gp.nx*e*(wm.w/2+1.1),z=gp.pz+gp.nz*e*(wm.w/2+1.1),y=Y(x,z);box(G,x,y-.2,z,1.5,3.1,1.5,LIME,gp.rot);box(G,x,y+2.85,z,1.8,.3,1.8,LIME2,gp.rot);box(G,x,y+3.15,z,1.0,.4,1.0,LIME,gp.rot);cyl(G,x,y+3.55,z,.35,.05,.5,LIME2,6)}
 let n=0;for(let i=0;i+1<wm.p.length&&n<70;i++){const a=wm.p[i],b=wm.p[i+1],L=Math.hypot(b[0]-a[0],b[1]-a[1]);if(L<8)continue;const ux=(b[0]-a[0])/L,uz=(b[1]-a[1])/L,rot=Math.atan2(uz,ux);
  for(let t=4;t<L-3;t+=9)for(const e of[-1,1]){const x=a[0]+ux*t-uz*e*(wm.w/2+1),z=a[1]+uz*t+ux*e*(wm.w/2+1);if(!okAt(x,z,.3)||(gp&&Math.hypot(x-gp.px,z-gp.pz)<6))continue;const y=Y(x,z),g=cg(x,z);box(g,x,y-.15,z,1.5,.85,1.5,LIME,rot);box(g,x,y+.7,z,1.7,.12,1.7,LIME2,rot);cyl(g,x,y+.82,z,.6,.45,.7,cc(n%3?'#4e7a3c':'#5d8a45'),7);n++}}
 pin(-205,18,'West Mall');info(-190,18,'West Mall','The brick mall between the Texas Union and the Flawn Academic Center, lined here with limestone planters.')}}catch(e){console.warn("39d",e)}
/* ================= Biological Laboratories: rooftop greenhouse ================= */
try{const b=bf('BIO');if(b){const X=b.cx+18,Z=b.cz,w=15,d=7,corners=[[-w/2,-d/2],[w/2,-d/2],[w/2,d/2],[-w/2,d/2]];
 if(corners.every(([i,j])=>insideP(b.poly,X+i,Z+j))){const y=b.roof,G=cg(X,Z),GL=new Geo(),F=cc('#38503a'),glass=cc('#bfe3e6');
  box(G,X,y,Z,w+.4,.9,d+.4,cc('#c9c0a8'));const y0=y+.9,H=2.4,R=1.9;
  for(const[ax,az,bx,bz]of[[-w/2,-d/2,w/2,-d/2],[w/2,-d/2,w/2,d/2],[w/2,d/2,-w/2,d/2],[-w/2,d/2,-w/2,-d/2]]){const A=[X+ax,y0,Z+az],B=[X+ax,y0+H,Z+az],Cq=[X+bx,y0+H,Z+bz],D=[X+bx,y0,Z+bz];GL.quad(A,B,Cq,D,[0,0,1],glass)}
  /* gable roof, ridge along x */
  for(const s of[-1,1]){GL.quad([X-w/2,y0+H,Z+s*d/2],[X-w/2,y0+H+R,Z],[X+w/2,y0+H+R,Z],[X+w/2,y0+H,Z+s*d/2],[0,1,s*.5],glass)}
  for(const s of[-1,1]){GL.tri([X+s*w/2,y0+H,Z-d/2],[X+s*w/2,y0+H+R,Z],[X+s*w/2,y0+H,Z+d/2],[s,0,0],glass)}
  for(let k=0;k<=10;k++){const x=X-w/2+w*k/10;box(G,x,y0,Z-d/2,.1,H,.1,F);box(G,x,y0,Z+d/2,.1,H,.1,F);limb0(G,[x,y0+H,Z-d/2],[x,y0+H+R,Z],.05,F,4);limb0(G,[x,y0+H,Z+d/2],[x,y0+H+R,Z],.05,F,4)}
  box(G,X,y0+H+R,Z,w,.1,.12,F);box(G,X,y0+H,Z-d/2,w,.08,.1,F);box(G,X,y0+H,Z+d/2,w,.08,.1,F);
  const gm=new T.MeshLambertMaterial({vertexColors:true,transparent:true,opacity:.42,side:T.DoubleSide,depthWrite:false});addG(GL,gm,false);
  pin(X,Z,'Greenhouse');info(X,Z,'Biological Laboratories greenhouse','Plants for teaching and research are grown under glass on the roof of the Biological Laboratories. Position on the roof is approximate.')}}}catch(e){console.warn("39d",e)}
/* ================= Harry Ransom Center: etched glass windows (2003 renovation), original line patterns ================= */
try{const b=bf('HRC');if(b){const e=facing(b,1,0,12)||facing(b,0,1,12)||entE(b);if(e){const W=Math.min(24,e.L*.8),H=4.6,gy=Y(e.mx+e.nx*1.5,e.mz+e.nz*1.5),y0=gy+.3,tex=canvas(1024,200,(g,w,h)=>{g.fillStyle='#9fc2c8';g.fillRect(0,0,w,h);const N=6;for(let i=0;i<N;i++){const x0=i*(w/N)+6,pw=w/N-12;g.fillStyle='rgba(215,236,238,.55)';g.fillRect(x0,6,pw,h-12);g.strokeStyle='rgba(255,255,255,.8)';g.lineWidth=1.2;for(let k=0;k<26;k++){const y=14+k*6.8;g.beginPath();g.moveTo(x0+8,y);g.lineTo(x0+8+(pw-16)*(.35+.6*Math.abs(Math.sin(i*3.1+k*.7))),y);g.stroke()}g.fillStyle='rgba(255,255,255,.7)';for(let k=0;k<30;k++)g.fillRect(x0+10+((k*37+i*53)%(pw-26)),12+((k*29+i*17)%(h-30)),3,3)}g.fillStyle='#46515a';for(let i=0;i<=N;i++)g.fillRect(i*(w/N)-3,0,6,h)});
  const G=new Geo(),c=wp(e,0,.4),ux=e.ux*W/2,uz=e.uz*W/2;G.quad([c[0]-ux,y0,c[1]-uz],[c[0]-ux,y0+H,c[1]-uz],[c[0]+ux,y0+H,c[1]+uz],[c[0]+ux,y0,c[1]+uz],[e.nx,0,e.nz],WH,1,0,0,1);
  const m=new T.Mesh(G.build(),new T.MeshLambertMaterial({map:tex,vertexColors:true,side:T.DoubleSide}));m.receiveShadow=true;scene.add(m);
  info(c[0]+e.nx*5,c[1]+e.nz*5,'Etched windows','The Ransom Center\'s tall glass windows are sandblasted with images from its collections, added in a 2003 renovation.')}}}catch(e){console.warn("39d",e)}
/* ================= Ellsworth Kelly's Austin on the Blanton grounds: white stone cross, gabled, spectrum window ================= */
try{const b=bf('BMA');if(b){const W=24,D=21;let sp=null;
 for(const[sx,sz]of[[b.cx+62,b.cz-12],[b.cx+62,b.cz+14],[b.cx-60,b.cz+60],[b.cx,b.cz-60]]){for(let r=0;r<=60&&!sp;r+=4)for(let k=0;k<(r?16:1)&&!sp;k++){const t=k/16*TAU,x=sx+Math.cos(t)*r,z=sz+Math.sin(t)*r;let ok=true,lo=1e9,hi=-1e9;for(let i=-1;i<=1&&ok;i++)for(let j=-1;j<=1&&ok;j++){const px=x+i*W/2,pz=z+j*D/2;if(!okAt(px,pz,1.5))ok=false;const yy=Y(px,pz);lo=Math.min(lo,yy);hi=Math.max(hi,yy)}if(ok&&hi-lo<1.2)sp=[x,z,lo]}if(sp)break}
 if(sp){const[X,Z,y]=sp,G=cg(X,Z),st=cc('#efece4'),st2=cc('#dcd8cc'),Hw=6.2,Rr=1.9,gab=(cx,cz,len,wid,alongX)=>{const c=[X+cx,Z+cz],hl=len/2,hw=wid/2;
   if(alongX){for(const s of[-1,1])G.quad([c[0]-hl,y+Hw,c[1]+s*hw],[c[0]-hl,y+Hw+Rr,c[1]],[c[0]+hl,y+Hw+Rr,c[1]],[c[0]+hl,y+Hw,c[1]+s*hw],[0,1,s*.9],st2);for(const s of[-1,1])G.tri([c[0]+s*hl,y+Hw,c[1]-hw],[c[0]+s*hl,y+Hw+Rr,c[1]],[c[0]+s*hl,y+Hw,c[1]+hw],[s,0,0],st)}
   else{for(const s of[-1,1])G.quad([c[0]+s*hw,y+Hw,c[1]-hl],[c[0],y+Hw+Rr,c[1]-hl],[c[0],y+Hw+Rr,c[1]+hl],[c[0]+s*hw,y+Hw,c[1]+hl],[s*.9,1,0],st2);for(const s of[-1,1])G.tri([c[0]-hw,y+Hw,c[1]+s*hl],[c[0],y+Hw+Rr,c[1]+s*hl],[c[0]+hw,y+Hw,c[1]+s*hl],[0,0,s],st)}};
  box(G,X,y-.3,Z,W-2,.35,6.8,LIME2);box(G,X,y-.3,Z,6.8,.35,D-2,LIME2);
  box(G,X,y,Z,W-2,Hw,6.4,st);box(G,X,y,Z,6.4,Hw,D-2,st);gab(0,0,W-2,6.4,true);gab(0,0,D-2,6.4,false);
  /* spectrum window on the east end, arched; dark arched doors on the other three ends */
  const cols=['#d93a2b','#e8742a','#f2c230','#6fb33a','#2bb3a0','#2f6fd0','#5a3fb0','#c23a8a'],ex=X+(W-2)/2+.06,aw=4.4,ah=3.0;
  for(let i=0;i<8;i++){const z0=Z-aw/2+i*aw/8;G.quad([ex,y+.6,z0],[ex,y+.6+ah,z0],[ex,y+.6+ah,z0+aw/8],[ex,y+.6,z0+aw/8],[1,0,0],cc(cols[i]))}
  for(let i=0;i<8;i++){const t0=Math.PI*i/8,t1=Math.PI*(i+1)/8;G.tri([ex,y+.6+ah,Z],[ex,y+.6+ah+Math.sin(t0)*aw/2,Z+Math.cos(t0)*aw/2],[ex,y+.6+ah+Math.sin(t1)*aw/2,Z+Math.cos(t1)*aw/2],[1,0,0],cc(cols[7-i]))}
  for(const[dx,dz,nx,nz]of[[-(W-2)/2-.06,0,-1,0],[0,-(D-2)/2-.06,0,-1],[0,(D-2)/2+.06,0,1]]){const ux=nz?1:0,uz=nx?1:0;for(const[w,h,col]of[[2.6,4.2,'#2a2724']])G.quad([X+dx-ux*w/2,y,Z+dz-uz*w/2],[X+dx-ux*w/2,y+h,Z+dz-uz*w/2],[X+dx+ux*w/2,y+h,Z+dz+uz*w/2],[X+dx+ux*w/2,y,Z+dz+uz*w/2],[nx,0,nz],cc(col))}
  pin(X,Z,'Austin (Ellsworth Kelly)');info(X,Z,'Austin by Ellsworth Kelly','Kelly\'s only building, opened in 2018 on the Blanton grounds. It is about 60 by 73 feet, shaped like a cross, with colored glass windows. Its exact spot here is approximate.')}}}catch(e){console.warn("39d",e)}
/* ================= Austintatious: the Renaissance Market mural wall at 23rd and Guadalupe (1974), original rendering ================= */
try{let b=null,m=1e9;for(const q of blds){const d=Math.hypot(q.cx+248,q.cz+53);if(d<m){m=d;b=q}}if(b&&m<25){const e=facing(b,0,1,10);if(e){const W=Math.min(e.L*.92,28),H=5.2,gy=Y(e.mx+e.nx*1,e.mz+e.nz*1);
 const tex=canvas(1400,300,(g,w,h)=>{const sk=g.createLinearGradient(0,0,0,h);sk.addColorStop(0,'#3f8fe0');sk.addColorStop(1,'#bfe0f5');g.fillStyle=sk;g.fillRect(0,0,w,h);
  const pal=['#d9573a','#f2b33a','#7bb36a','#e38aa8','#6aa6d6','#9a6bc2','#e8d9a8','#c8774a'];let x=0,i=0;while(x<w){const bw=70+(i*37)%60,bh=70+(i*53)%90;g.fillStyle=pal[i%8];g.fillRect(x,h-bh,bw-6,bh);g.fillStyle='rgba(255,255,255,.75)';for(let wy=h-bh+12;wy<h-14;wy+=26)for(let wx=x+10;wx<x+bw-24;wx+=22)g.fillRect(wx,wy,10,14);x+=bw;i++}
  /* standing figure in a long coat holding two armadillos */
  const cx=w/2;g.fillStyle='#2a2d3a';g.beginPath();g.moveTo(cx-60,h);g.lineTo(cx-44,60);g.lineTo(cx+44,60);g.lineTo(cx+60,h);g.fill();g.fillStyle='#e0b48a';g.beginPath();g.arc(cx,38,24,0,TAU);g.fill();g.fillStyle='#4a3020';g.beginPath();g.arc(cx,30,25,Math.PI,TAU);g.fill();g.fillStyle='#f4f1e8';g.fillRect(cx-14,58,28,12);
  for(const s of[-1,1]){const ax=cx+s*86,ay=170;g.fillStyle='#8a8478';g.beginPath();g.ellipse(ax,ay,30,17,0,0,TAU);g.fill();g.strokeStyle='#5d584f';g.lineWidth=3;for(let k=-2;k<=2;k++){g.beginPath();g.moveTo(ax+k*9,ay-16);g.lineTo(ax+k*9,ay+16);g.stroke()}g.fillStyle='#8a8478';g.beginPath();g.ellipse(ax+s*30,ay+3,12,8,0,0,TAU);g.fill();g.fillStyle='#e0b48a';g.fillRect(Math.min(cx+s*44,cx+s*80),120,36,12)}});
 const G=new Geo(),c=wp(e,0,.14),ux=e.ux*W/2,uz=e.uz*W/2;G.quad([c[0]-ux,gy+.5,c[1]-uz],[c[0]-ux,gy+.5+H,c[1]-uz],[c[0]+ux,gy+.5+H,c[1]+uz],[c[0]+ux,gy+.5,c[1]+uz],[e.nx,0,e.nz],WH,1,0,0,1);
 const mm=new T.Mesh(G.build(),new T.MeshLambertMaterial({map:tex,vertexColors:true,side:T.DoubleSide}));scene.add(mm);
 pin(c[0]+e.nx*4,c[1]+e.nz*4,'Austintatious mural');info(c[0]+e.nx*5,c[1]+e.nz*5,'Austintatious','Austin\'s first big mural, painted in 1974 by Kerry Awn, Tom Bauman and Rick Turner beside the Renaissance Market at 23rd and Guadalupe. This is an original sketch of its idea: a busy town under blue sky around Stephen F. Austin holding armadillos.')}}}catch(e){console.warn("39d",e)}
/* Outdoor vendor displays along the north edge of the pedestrian block. */
try{
 const route=ways.find(w=>w.name==='West 23rd Street'&&w.cls==='p'&&w.p[0][0]>-275);
 if(route){
  const a=route.p[0],b=route.p.at(-1),angle=Math.atan2(b[1]-a[1],b[0]-a[0])+Math.PI;
  const ux=Math.cos(angle),uz=Math.sin(angle),nx=uz,nz=-ux;
  const G=cg(-251,-40);
  const fabrics=['#934335','#d1bc97','#465974','#8e543c'];
  for(const [i,x] of [-266,-260,-252,-245].entries()){
   const z=lerp(a[1],b[1],(x-a[0])/(b[0]-a[0]));
   const cx=x+nx*3.75,cz=z+nz*3.75;
   const point=(u,d)=>[cx+ux*u+nx*d,cz+uz*u+nz*d];
   if(![-1.2,1.2].every(u=>[-.70,.70].every(d=>okAt(...point(u,d)))))continue;
   const part=(u,d,h,w,ht,depth,col)=>{
    const [px,pz]=point(u,d);
    box(G,px,Y(cx,cz)+h,pz,w,ht,depth,cc(col),angle);
   };
   part(0,0,.76,2.10,.065,.89,'#b3a180');
   part(0,-.15,.27,2.03,.49,.59,fabrics[i]);
   for(const u of [-.91,.91])for(const d of [-.31,.31])
    part(u,d,.02,.058,.75,.058,'#45413b');
   if(i%2===0){
    for(const u of [-1.19,1.19])for(const d of [-.59,.59])
     part(u,d,.02,.06,2.07,.06,'#62584c');
    const top=(u,d,h)=>{const [x,z]=point(u,d);return [x,Y(cx,cz)+h,z]};
    for(const d of [-.69,.69]){
     const slope=[top(-1.27,0,2.49),top(1.27,0,2.49),top(1.27,d,2.10),top(-1.27,d,2.10)];
     G.quad(...(d<0?slope:slope.reverse()),[nx*d,.92,nz*d],cc(fabrics[i]));
    }
   }
   for(let j=0;j<5;j++){
    const u=-.79+j*.38,display=['#845e42','#c8a363','#557a6f','#70594a','#b37e64'][j];
    if(i===1||i===2){
     part(u,.05,.825,.30,.37,.06,'#554438');
     part(u,.012,.88,.23,.25,.029,display);
    }else part(u,.02,.825,.21,.10+j%3*.037,.30,display);
   }
  }
 }
 info(-253,-40,'23rd Street Renaissance Market','The pedestrian block west of Guadalupe is home to the open-air 23rd Street Artists’ Renaissance Market.');
}catch(e){console.warn('Renaissance Market',e)}
/* ================= kiosks (campus map boards) and painted utility boxes along Guadalupe ================= */
try{const gw=ways.filter(w=>w.name==='Guadalupe Street'&&w.cls==='r'),at=zq=>{for(const w of gw)for(let i=0;i+1<w.p.length;i++){const a=w.p[i],b=w.p[i+1];if(a[1]!==b[1]&&(a[1]-zq)*(b[1]-zq)<=0){const t=(zq-a[1])/(b[1]-a[1]),L=Math.hypot(b[0]-a[0],b[1]-a[1]);return{x:lerp(a[0],b[0],t),z:zq,ux:(b[0]-a[0])/L,uz:(b[1]-a[1])/L,w:w.w}}}return null};
 for(const zq of[188,-96,424,-248]){const r=at(zq);if(!r)continue;let px=null;for(let off=r.w/2+3;off<r.w/2+14&&!px;off+=1)if(okAt(r.x+off,zq,.8)&&okAt(r.x+off+1.6,zq,.5))px=r.x+off;if(!px)continue;const y=Y(px,zq),G=cg(px,zq);
  box(G,px,y-.2,zq,.7,2.5,2.6,LIME);box(G,px,y+2.3,zq,1.0,.25,3.0,LIME2);box(G,px,y+2.5,zq,.6,.35,2.4,cc('#b05a2a'));
  const e={mx:px,mz:zq,ux:0,uz:1,nx:1,nz:0,L:2.6};plate(e,0,y+.9,'CAMPUS MAP',{h:.7,bg:'#bf5700',fg:'#ffffff',slab:cc('#8a4a1a'),maxW:2.4});
  plate({...e,nx:-1,ux:0,uz:-1,mx:px},0,y+.9,'CAMPUS MAP',{h:.7,bg:'#bf5700',fg:'#ffffff',slab:cc('#8a4a1a'),maxW:2.4})}
 const pal=[['#d9573a','#f2b33a','#2f6fd0'],['#2bb3a0','#e8579d','#f2c230'],['#7a4aa3','#e8742a','#6fb33a'],['#f2c230','#2f6fd0','#d9573a']];
 [60,-20,330,-180].forEach((zq,k)=>{const r=at(zq);if(!r)return;let px=null;for(let off=r.w/2+1.4;off<r.w/2+10&&!px;off+=.8)if(okAt(r.x-off,zq,.5))px=r.x-off;if(px===null)return;const y=Y(px,zq),G=cg(px,zq),rot=Math.atan2(r.uz,r.ux),p=pal[k%4];
  box(G,px,y,zq,1.1,1.5,.7,cc(p[0]),rot);box(G,px,y+.45,zq,1.14,.5,.74,cc(p[1]),rot);box(G,px+r.ux*.3,y,zq+r.uz*.3,.22,1.5,.74,cc(p[2]),rot);box(G,px,y+1.5,zq,1.2,.08,.8,DKS,rot)})}catch(e){console.warn("39d",e)}
/* ================= red bus lanes on the curb side of Guadalupe (stretches near campus are painted red) ================= */
try{const lanes=ways.filter(w=>w.name==='Guadalupe Street'&&w.cls==='r'&&!w.deck&&w.w>=14&&w.p.some(q=>q[1]>-460&&q[1]<620));
 chunkAdd(lanes,(G,w)=>{for(const p of runs(w.p))for(const e of[-1,1])ribbon(G,p,3,cc('#b8412f'),.13,0,e*(w.w/2-3.6))},gmat(null,9));
 const rb=rowFor('BUS','#b8412f','#ffffff'),ro=rowFor('ONLY','#b8412f','#ffffff');
 if(rb&&ro)for(const w of lanes)for(const p of runs(w.p)){let acc=40;for(let i=0;i+1<p.length;i++){const a=p[i],b=p[i+1],L=Math.hypot(b[0]-a[0],b[1]-a[1]);if(L<1)continue;let t=acc;while(t<L){for(const e of[-1,1]){const dx=(b[0]-a[0])/L*e,dz=(b[1]-a[1])/L*e,Rx=-dz,Rz=dx,o=w.w/2-3.6,cx=lerp(a[0],b[0],t/L)-(b[1]-a[1])/L*o*e,cz=lerp(a[1],b[1],t/L)+(b[0]-a[0])/L*o*e;
   if(nearJ(cx,cz))continue;const y=Y(cx,cz)+.15,G=ggc(cx,cz);
   [[rb,-1],[ro,1]].forEach(([r,off])=>{const hw=1.25,hl=hw*RH/r.w,mx=cx+dx*off,mz=cz+dz*off,[v0,v1]=vOf(r.i);G.quad([mx-Rx*hw-dx*hl,y,mz-Rz*hw-dz*hl],[mx-Rx*hw+dx*hl,y,mz-Rz*hw+dz*hl],[mx+Rx*hw+dx*hl,y,mz+Rz*hw+dz*hl],[mx+Rx*hw-dx*hl,y,mz+Rz*hw-dz*hl],UP,WH,0,r.w/RW,v0,v1)})}
   t+=120}acc=t-L}}
 pin(-225,100,'Bus lanes');info(-228,150,'Guadalupe bus lanes','Stretches of the Drag near campus have red-painted bus-only curb lanes.')}catch(e){console.warn("39d",e)}
/* ================= pins and info lines for places that need a label ================= */
try{const m=bf('MAI');
 pin(-8,178,'South Mall');
 pin(25,175,'Six Pack');info(-8,160,'The South Mall and the Six Pack','The mall runs from the Tower south to Littlefield Fountain. Batts, Mezes and Benedict stand on the east side; Parlin, Calhoun and Homer Rainey on the west. Students call them the Six Pack.');
 pin(-21,248,'Littlefield Fountain');info(-21,224,'Littlefield Fountain','Pompeo Coppini\'s memorial to students killed in World War I, dedicated in 1933 at the south end of the mall.');
 pin(409.5,79.5,'East Mall Fountain');
 if(m){info(6,60,'The Tower','307 feet tall with four clock faces, an observation deck, and a 56-bell carillon; the heaviest bell weighs 7,350 pounds.');info(0,58,'Main Building inscription','Over the south entrance: "Ye shall know the truth and the truth shall make you free." The Tower stands on the original Forty Acres, where Old Main once stood.')}
 const gc=bf('GOL');if(gc)info(gc.cx,gc.cz+34,'Goldsmith and Mebane','The architecture school\'s home beside Sutton Hall. Courtyard layout here is not modelled.');
 const tm=bf('TMM');if(tm)info(tm.cx,tm.cz+14,'Texas Memorial Museum','Built for the 1936 Texas Centennial. A replica of the giant pterosaur Quetzalcoatlus hangs in its Great Hall.');
 const gym=bf('GRE');if(gym)info(gym.cx-62,gym.cz,'Gregory Gym','Opened in 1930; the long arcaded front faces the plaza on the west.');
 const un=bf('UNB');if(un)info(un.cx,un.cz+34,'Texas Union','Home of the Cactus Cafe, a listening room for songwriters.');
 const ah=bf('AHG');if(ah)info(ah.cx,ah.cz+30,'Anna Hiss Gymnasium','Built in 1932 as the women\'s gymnasium, with an inner court.');
 const lb=bf('LBJ');if(lb)info(lb.cx-30,lb.cz,'LBJ Library','Opened in 1971. Plaza fountain and reflecting detail are not modelled.');
 const pa=bf('Performing Arts Center');if(pa){pin(pa.cx,pa.cz,'Bass Concert Hall');info(pa.cx-30,pa.cz,'Bass Concert Hall','The main hall of the Performing Arts Center, opened in 1981.')}
 const wn=bf('WIN');if(wn)info(wn.cx-24,wn.cz,'Winship Drama Building','Home of the Department of Theatre and Dance.');
 const dfa=bf('DFA');if(dfa)info(dfa.cx,dfa.cz+36,'Fine Arts Library','The Fine Arts Library is housed in the Doty Fine Arts Building.');
 const ec=bf('Etter-Harbin');if(ec)pin(ec.cx,ec.cz,'Alumni Center');
 const bl=bf('BMA');if(bl)info(bl.cx-35,bl.cz,'Blanton Museum','Opened in 2006. The Moody Patio petals mark its west side.');
 pin(-185.3,-3.4,'Cactus Cafe');pin(-253,-41,'23rd Street Renaissance Market')}catch(e){console.warn("39d",e)}

/* ---- assemble: merge into per-250 m meshes; build the atlas last so every row is known ---- */
for(const G of CH.values())addG(G,mats.r);
const atlas=canvas(RW,RH*NR,(g,w,h)=>{g.clearRect(0,0,w,h);rows.forEach((r,i)=>{g.fillStyle=r.bg;g.fillRect(0,i*RH,r.w,RH);g.strokeStyle='rgba(0,0,0,.25)';g.lineWidth=2;g.strokeRect(1,i*RH+1,r.w-2,RH-2);g.fillStyle=r.fg;g.font='700 40px "Public Sans",Arial,sans-serif';g.textAlign='center';g.textBaseline='middle';const k=Math.min(1,(r.w-14)/g.measureText(r.t).width);g.save();g.translate(r.w/2,i*RH+RH/2+2);g.scale(k,1);g.fillText(r.t,0,0);g.restore()})});
atlas.anisotropy=8;
const wallM=new T.MeshLambertMaterial({map:atlas,vertexColors:true,side:T.DoubleSide});
for(const G of SGM.values())addG(G,wallM,false);
for(const G of GGM.values())addG(G,gmat(atlas,10),false);
}
