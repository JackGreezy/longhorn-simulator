/* ---------- Gregory Gymnasium (GRE): replaces the generic extruded box. See data-prep/gregory.md for the sources, the footprint reading and the
   edits that 30-world.js / 34-nature.js / 39d-places.js need so the box and old painted front do not show through.
   Local frame: origin at poly vertex 8 (248.6,182.8), u = along the north wall (east, rotated 4.8 deg), v = 90 deg clockwise (south).
   West (u<0) faces Speedway, south (v large) faces 21st Street. All geometry is original; textures are drawn here. ---------- */
{
const GRB=blds.find(b=>b.code==='GRE');
if(GRB)try{(()=>{
const TH=.0835,CS=Math.cos(TH),SN=Math.sin(TH),OX=248.6,OZ=182.8;
const W=(u,v)=>[OX+u*CS-v*SN,OZ+u*SN+v*CS],P=(u,y,v)=>{const w=W(u,v);return[w[0],y,w[1]]};
const NL=(du,dv,dy=0)=>[du*CS-dv*SN,dy,du*SN+dv*CS];
const FL=GRB.mid,WB=GRB.base-.6,HC=15,HR=23,yC=FL+HC,yR=FL+HR;
const U0=-2.8,U1=77.5,VN=10.3,VS=35,VC=22.65,UF=-6.3;
const WHc=new T.Color(1,1,1),BR=C('#b4502d'),BR2=C('#a2462a'),LM=C('#e6dac0'),LM2=C('#d2c4a2'),DK=C('#4e3524'),WOOD=C('#6b4a30'),GRN=C('#436a38'),BRZ=C('#33302c'),SOIL=C('#4a3a2a'),TILE=C('#b0563f'),TILE2=C('#a24b37'),GRV=C('#7e7b74'),DOOR=C('#2a1a12'),GLS=C('#23344a');
const GH=new Geo(),GN=new Geo(),GO=new Geo(),GA=new Geo(),GR=new Geo(),GT=new Geo();
/* ---- small geometry helpers ---- */
const sub=(a,b)=>[a[0]-b[0],a[1]-b[1],a[2]-b[2]],crs=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
const nz=a=>{const l=Math.hypot(a[0],a[1],a[2])||1;return[a[0]/l,a[1]/l,a[2]/l]};
const Z2=[[0,0],[0,0],[0,0]];
function tri3(G,a,b,c,col,uv,face){let n=crs(sub(b,a),sub(c,a));uv=uv?uv.slice():Z2;
 if(face&&n[0]*face[0]+n[1]*face[1]+n[2]*face[2]<0){[b,c]=[c,b];uv=[uv[0],uv[2],uv[1]]}
 if(Math.hypot(n[0],n[1],n[2])<1e-9)return;n=nz(n);if(face&&n[0]*face[0]+n[1]*face[1]+n[2]*face[2]<0)n=[-n[0],-n[1],-n[2]];G.tri(a,b,c,n,col,uv[0],uv[1],uv[2])}
const quad3=(G,a,b,c,d,col,uv,face)=>{tri3(G,a,b,c,col,uv&&[uv[0],uv[1],uv[2]],face);tri3(G,a,c,d,col,uv&&[uv[0],uv[2],uv[3]],face)};
const LB=(G,u,y,v,w,h,d,col)=>{const p=W(u,v);box(G,p[0],y,p[1],w,h,d,col,TH)};
const LBv=(G,u,y,v,w,h,d,col)=>{const p=W(u,v);box(G,p[0],y,p[1],w,h,d,col,TH+Math.PI/2)};/* w runs along v */
const gnd=(u,v)=>{const p=W(u,v);return Y(p[0],p[1])};
/* ---- textures: one bay per tile, wall height fixed per kind, counted down from the cornice ---- */
const BW=4.25,PX=48;
function archPath(g,cx,yb,ysp,r){g.beginPath();g.moveTo(cx-r,yb);g.lineTo(cx-r,ysp);g.arc(cx,ysp,r,Math.PI,0);g.lineTo(cx+r,yb);g.closePath()}
function bayTex(S){const H=S.top+FL-WB;
 const tex=canvas(Math.round(BW*PX),Math.round(H*PX),(g,w,h)=>{
  const yy=m=>h-(m+FL-WB)*PX,cx=w/2;
  bricks(g,w,h,S.brick,'rgba(240,215,185,.28)',5);
  /* rusticated limestone base up to the main floor */
  const yb0=yy(0);g.fillStyle=S.stone;g.fillRect(0,yb0,w,h-yb0);
  for(let y=yb0,k=0;y<h;y+=.5*PX,k++){g.fillStyle='rgba(95,75,45,.28)';g.fillRect(0,y,w,1.5);for(let x=(k%2)*w/2;x<w;x+=w/2){g.fillRect(x,y,1.5,.5*PX)}}
  for(let i=0;i<60;i++){g.fillStyle=`rgba(${R()<.5?'80,60,30':'255,250,235'},${R()*.10})`;g.fillRect(R()*w,yb0+R()*(h-yb0),12,6)}
  g.fillStyle=S.stone2;g.fillRect(0,yb0-.28*PX,w,.28*PX);g.fillStyle='rgba(70,50,25,.3)';g.fillRect(0,yb0-.28*PX-1,w,2);
  if(S.grate){g.fillStyle=GLS;g.fillRect(cx-.5*PX,yb0+.9*PX,PX,.55*PX);g.fillStyle=S.stone2;g.fillRect(cx-.58*PX,yb0+.82*PX,1.16*PX,.08*PX);g.fillStyle='#b9b09a';for(let i=1;i<5;i++)g.fillRect(cx-.5*PX+i*PX/5,yb0+.9*PX,2,.55*PX)}
  /* cornice band with dentils */
  const cT=yy(S.top),cH=S.corn*PX;g.fillStyle=S.stone2;g.fillRect(0,cT,w,cH);g.fillStyle='rgba(60,40,20,.35)';g.fillRect(0,cT+cH,w,3);g.fillStyle='#e9dfc6';g.fillRect(0,cT,w,4);
  g.fillStyle='rgba(90,70,40,.35)';for(let x=3;x<w;x+=8)g.fillRect(x,cT+cH*.58,4,cH*.32);
  if(S.arch){const a=S.arch,hw=a.hw*PX,ysp=yy(a.spring),ybt=yy(a.sill),sr=.3*PX;
   g.fillStyle=S.stone2;archPath(g,cx,ybt,ysp,hw+sr);g.fill();
   const q=g.createLinearGradient(0,ysp-hw,0,ybt);q.addColorStop(0,'#54708a');q.addColorStop(.5,'#2e4258');q.addColorStop(1,'#223346');
   g.fillStyle=q;archPath(g,cx,ybt,ysp,hw);g.fill();
   g.save();archPath(g,cx,ybt,ysp,hw);g.clip();g.fillStyle='#d8cfb6';
   for(const k of[-1,1])g.fillRect(cx+k*hw/3-1.5,ysp-hw,3,ybt-ysp+hw);
   g.fillRect(cx-hw,ysp-2,2*hw,4);for(let y=ybt-.9*PX;y>ysp-hw+4;y-=.9*PX)g.fillRect(cx-hw,y,2*hw,2);
   for(let i=1;i<4;i++){const an=Math.PI*i/4;g.beginPath();g.moveTo(cx,ysp);g.lineTo(cx+Math.cos(an)*hw,ysp-Math.sin(an)*hw);g.lineWidth=2;g.strokeStyle='#d8cfb6';g.stroke()}
   g.fillStyle='rgba(0,0,0,.28)';g.fillRect(cx-hw,ysp-hw,2*hw,5);g.restore();
   g.fillStyle=S.stone2;g.fillRect(cx-hw-sr-5,ybt,2*(hw+sr)+10,.2*PX);g.fillStyle='rgba(60,45,25,.35)';g.fillRect(cx-hw-sr-5,ybt+.2*PX,2*(hw+sr)+10,3);
   g.fillStyle=S.stone;g.fillRect(cx-.18*PX,ysp-hw-sr-.34*PX,.36*PX,.55*PX);}
  if(S.blind){const a=S.blind,hw=a.hw*PX,ysp=yy(a.spring),ybt=yy(a.sill),sr=.2*PX;
   g.fillStyle=S.stone2;archPath(g,cx,ybt,ysp,hw+sr);g.fill();g.fillStyle=S.dark;archPath(g,cx,ybt,ysp,hw);g.fill();
   g.fillStyle='rgba(0,0,0,.2)';g.save();archPath(g,cx,ybt,ysp,hw);g.clip();g.fillRect(cx-hw,ysp-hw,2*hw,6);g.fillRect(cx-hw,ysp-hw,5,ybt-ysp+hw);g.restore()}
  if(S.rect)for(const r of S.rect){const y0=yy(r.sill),y1=yy(r.top),ww=1.3*PX*(r.k||1),fr=.12*PX;
   g.fillStyle=S.stone2;g.fillRect(cx-ww-fr,y1-fr,2*(ww+fr),y0-y1+2*fr);
   const q=g.createLinearGradient(0,y1,0,y0);q.addColorStop(0,'#566f87');q.addColorStop(1,'#243649');g.fillStyle=q;g.fillRect(cx-ww,y1,2*ww,y0-y1);
   g.fillStyle='#cfc6ae';g.fillRect(cx-1,y1,2,y0-y1);g.fillRect(cx-ww/2-1,y1,2,y0-y1);g.fillRect(cx+ww/2-1,y1,2,y0-y1);g.fillRect(cx-ww,(y0+y1)/2-1,2*ww,2);
   g.fillStyle='rgba(0,0,0,.25)';g.fillRect(cx-ww,y1,2*ww,4);g.fillStyle=S.stone2;g.fillRect(cx-ww-fr-4,y0+fr,2*(ww+fr)+8,.14*PX)}
  if(S.bands)for(const m of S.bands){g.fillStyle=S.stone2;g.fillRect(0,yy(m),w,.3*PX);g.fillStyle='rgba(60,45,25,.3)';g.fillRect(0,yy(m)+.3*PX,w,2)}
 });
 return{H,tex}}
const SPEC={
 H:{top:HC,brick:'#b4502d',stone:'#d8c9a4',stone2:'#e6dac0',dark:'#9b4126',corn:1.4,arch:{sill:6.4,spring:11.4,hw:1.25},blind:{sill:.6,spring:3.9,hw:1.25},grate:1},
 N:{top:9.4,brick:'#b4502d',stone:'#d8c9a4',stone2:'#e6dac0',dark:'#9b4126',corn:.9,arch:{sill:2.8,spring:6.4,hw:1.25},grate:1},
 O:{top:4.5,brick:'#b4502d',stone:'#d8c9a4',stone2:'#e6dac0',dark:'#9b4126',corn:.6,arch:{sill:1.0,spring:2.5,hw:.75}},
 A:{top:13.5,brick:'#a85a38',stone:'#cfc4aa',stone2:'#d9cfb8',dark:'#8e4a2c',corn:1.1,rect:[{sill:1.4,top:3.7},{sill:5.0,top:7.3},{sill:8.6,top:10.9}],bands:[4.35,7.95,11.55]}};
/* same night patch as 37b (glass texels only): dark bluish texels light up at night */
const HEAD='uniform float uN;varying vec3 vWP;float h21(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}';
const nightPatch=m=>{m.onBeforeCompile=s=>{s.uniforms.uN=NIGHT;
 s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 vWP;').replace('#include <project_vertex>','#include <project_vertex>\nvWP=(modelMatrix*vec4(transformed,1.)).xyz;');
 let f=s.fragmentShader.replace('#include <common>','#include <common>\n'+HEAD);
 f=f.replace('#include <map_fragment>',`#include <map_fragment>
  vec3 gTx=diffuseColor.rgb;vec3 gEm=vec3(0.);
  #ifdef USE_MAP
  if(uN>.01){float lm=dot(gTx,vec3(.2126,.7152,.0722));
   if(gTx.b>gTx.r*1.06&&lm<.22){float h=h21(floor(vMapUv*2.)+floor(vWP.xz*.0417)*3.7+floor(vWP.y*.0417)*11.3);
    if(h<.4){float k=h21(vec2(h*91.7,3.1));gEm+=mix(vec3(1.,.72,.36),vec3(1.,.86,.6),k)*(.7+.6*k)*uN;}}}
  #endif`);
 f=f.replace('#include <emissivemap_fragment>','#include <emissivemap_fragment>\ntotalEmissiveRadiance+=gEm;');s.fragmentShader=f};
 m.customProgramCacheKey=()=>'night-G38i';m.needsUpdate=true;return m};
const TX={};for(const k in SPEC){const t=bayTex(SPEC[k]);TX[k]={H:t.H,m:nightPatch(new T.MeshLambertMaterial({map:rep(t.tex),vertexColors:true}))}}
const GEO={H:GH,N:GN,O:GO,A:GA};
/* textured wall piece, outward normal given */
function wallQ(k,a,c,y0,y1,nb,face){const{H}=TX[k],vb=1-(y1-y0)/H;quad3(GEO[k],[a[0],y0,a[1]],[a[0],y1,a[1]],[c[0],y1,c[1]],[c[0],y0,c[1]],WHc,[[0,vb],[0,1],[nb,1],[nb,vb]],face)}
const bays=L=>L<2.4?L/BW:Math.max(1,Math.round(L/BW));
/* ---- 1. walls on the mapped footprint (edge i -> i+1, outward normal (dz,-dx)/L) ---- */
const EDGE=[['A',13.5],['N',9.4],['N',9.4],['N',9.4],['H',HC],['H',HC],['H',HC],['O',4.5],['O',4.5],['O',4.5],['N',9.4],['N',9.4],['N',9.4],['N',9.4],['N',9.4],['N',9.4],['N',9.4],['N',9.4],['N',9.4],['A',13.5],['A',13.5],['A',13.5]];
const poly=GRB.poly;
if(poly.length===22)poly.forEach((a,i)=>{const c=poly[(i+1)%22],dx=c[0]-a[0],dz=c[1]-a[1],L=Math.hypot(dx,dz);if(L<.3)return;const[k,top]=EDGE[i];
 wallQ(k,a,c,WB,FL+top,i===5?7:bays(L),[dz/L,0,-dx/L])});
else{/* footprint changed: fall back to a plain brick box so nothing is open */
 poly.forEach((a,i)=>{const c=poly[(i+1)%poly.length],dx=c[0]-a[0],dz=c[1]-a[1],L=Math.hypot(dx,dz);if(L<.3)return;wallQ('N',a,c,WB,FL+9.4,bays(L),[dz/L,0,-dx/L])})}
/* interior faces that stand where two masses meet */
const wl=(k,u0,v0,u1,v1,y0,y1,nb,face)=>wallQ(k,W(u0,v0),W(u1,v1),y0,y1,nb,NL(face[0],face[1]));
wl('H',.2,VN,U1,VN,FL+4.5,yC,18,[0,-1]);                /* hall north long side above the north range */
wl('H',U1,VS,-.1,VS,FL+9.4,yC,18,[0,1]);                /* hall south long side above the link */
wl('H',U1,VN,U1,VS,FL+9.4,yC,6,[1,0]);                  /* hall east end above the natatorium flat roof */
wl('A',2.2,52.4,77.6,52.4,FL+9.4,FL+13.5,18,[0,-1]);   /* annex north wall above the link */
wl('N',62.3,VN,62.3,3.3,FL+4.5,FL+9.4,2,[-1,0]);       /* step between the north range and the natatorium corner */
/* ---- 2. hall: gable tile roof, brackets, cornice, piers ---- */
const Ua=U0-.7,Ub=U1+.7,eaveY=yC+.6,vEn=VN-1.5,vEs=VS+1.5,tileUV=(u,v,y)=>[u/1.6,Math.hypot(v-VC,y-yR)/1.6];
for(const[ve,sg]of[[vEn,-1],[vEs,1]]){const pts=[[Ua,eaveY,ve],[Ub,eaveY,ve],[Ub,yR,VC],[Ua,yR,VC]];quad3(GT,...pts.map(p=>P(p[0],p[1],p[2])),sg<0?TILE:TILE2,pts.map(p=>tileUV(...p)),[0,1,0])}
LB(GR,(Ua+Ub)/2,yR-.08,VC,Ub-Ua+.2,.34,.55,C('#8e4230'));
for(const sg of[-1,1]){const V=sg<0?VN:VS,ve=sg<0?vEn:vEs;
 LB(GR,(Ua+Ub)/2+.4,yC-.58,V+sg*.3,U1-U0+1.8,.58,.62,LM);                 /* projecting stone cornice */
 quad3(GR,P(Ua,yC-.02,V),P(Ub,yC-.02,V),P(Ub,yC-.02,ve),P(Ua,yC-.02,ve),WOOD,null,[0,-1,0]);   /* soffit */
 LB(GR,(Ua+Ub)/2,eaveY-.3,ve,Ub-Ua,.4,.14,DK);                          /* fascia */
 const n=19;for(let k=0;k<2*n+1;k++){const u=U0+(U1-U0)*k/(2*n);LB(GR,u,yC-.4,V+sg*.85,.22,.26,1.1,DK);LB(GR,u,yC-1.35,V+sg*.12,.24,1.0,.2,DK);LB(GR,u,yC-1.0,V+sg*.5,.18,.12,.8,DK)}
 const pk=sg<0?FL+4.5:FL+9.4;                                           /* buttress piers at every bay line */
 for(let k=0;k<=18;k++){const u=.2+(U1-.2)*k/18,top=yC-.65;if(sg>0&&k>0&&k<18&&false)continue;LB(GR,u,pk,V+sg*.24,.78,top-pk,.5,BR2);LB(GR,u,top-.45,V+sg*.3,1.0,.45,.62,LM);LB(GR,u,pk,V+sg*.3,.95,.3,.58,LM)}}
/* gable ends: brick triangle, stone string course, rondel, two lancets, rake boards, finial */
function gable(uu,face){const f=NL(face,0),at=(v,y)=>P(uu,y,v),off=face*.03,al=(v,y)=>P(uu+off,y,v);
 tri3(GR,at(VN,yC),at(VS,yC),at(VC,yR-.5),BR,null,f);
 LB(GR,uu+face*.08,yC-.02,VC,.2,.34,VS-VN+.4,LM);
 for(const e of[VN,VS])for(let k=0;k<7;k++){const t=k/7,v=e+(VC-e)*t,y=yC+(yR-.5-yC)*t;LB(GR,uu+face*.06,y,v,.14,.34,.42,LM)}
 const ring=(r,col,o)=>{for(let i=0;i<16;i++){const a=i/16*TAU,b=(i+1)/16*TAU;tri3(GR,P(uu+face*o,yC+3.7,VC),P(uu+face*o,yC+3.7+Math.sin(a)*r,VC+Math.cos(a)*r),P(uu+face*o,yC+3.7+Math.sin(b)*r,VC+Math.cos(b)*r),col,null,f)}};
 ring(1.45,LM,.05);ring(1.0,DK,.07);ring(.85,GLS,.09);
 for(const dv of[-4.2,4.2]){const vc=VC+dv,y0=yC+.9,ys=yC+3.3,hw=.55;tri3(GR,P(uu+face*.05,y0,vc-hw-.2),P(uu+face*.05,ys+.2,vc-hw-.2),P(uu+face*.05,ys+.2,vc+hw+.2),LM,null,f);tri3(GR,P(uu+face*.05,y0,vc-hw-.2),P(uu+face*.05,ys+.2,vc+hw+.2),P(uu+face*.05,y0,vc+hw+.2),LM,null,f);
  for(let i=0;i<8;i++){const a=Math.PI*i/8,b=Math.PI*(i+1)/8;tri3(GR,P(uu+face*.05,ys+.2,vc),P(uu+face*.05,ys+.2+Math.sin(a)*(hw+.2),vc-Math.cos(a)*(hw+.2)),P(uu+face*.05,ys+.2+Math.sin(b)*(hw+.2),vc-Math.cos(b)*(hw+.2)),LM,null,f)}
  tri3(GR,P(uu+face*.08,y0+.1,vc-hw),P(uu+face*.08,ys,vc-hw),P(uu+face*.08,ys,vc+hw),GLS,null,f);tri3(GR,P(uu+face*.08,y0+.1,vc-hw),P(uu+face*.08,ys,vc+hw),P(uu+face*.08,y0+.1,vc+hw),GLS,null,f);
  for(let i=0;i<8;i++){const a=Math.PI*i/8,b=Math.PI*(i+1)/8;tri3(GR,P(uu+face*.08,ys,vc),P(uu+face*.08,ys+Math.sin(a)*hw,vc-Math.cos(a)*hw),P(uu+face*.08,ys+Math.sin(b)*hw,vc-Math.cos(b)*hw),GLS,null,f)}}
 for(const e of[-1,1]){const ug=uu+face*.75,ve=e<0?vEn:vEs;/* rake board under the roof edge */
  quad3(GR,P(uu+face*.7,eaveY,ve),P(uu+face*.7,yR,VC),P(uu+face*.7,yR-.5,VC),P(uu+face*.7,eaveY-.5,ve),DK,null,f)}
 LB(GR,uu+face*.1,yR-.45,VC,.5,.9,.5,LM);{const p=W(uu+face*.1,VC);cyl(GR,p[0],yR+.4,p[1],.2,.05,.7,LM,8)}
 for(const e of[VN,VS])LB(GR,uu+face*.05,FL,e+(e<VC?.35:-.35),.5,yC-FL,.7,LM2)}   /* corner pilasters */
gable(U0,-1);gable(U1,1);
/* ---- 3. Speedway entry arcade: three arches, stone piers, vault, spandrels, lettering band, balustraded terrace ---- */
{const B=(VS-VN)/7,vs=[VN+2*B,VN+3*B,VN+4*B,VN+5*B],spring=FL+3.4,rin=(B-1.2)/2,rout=rin+.34,topS=FL+4.95,slabTop=FL+6.3;
 for(const v of vs){LB(GR,(U0+UF)/2+.03,FL,v,U0-UF-.12,spring-FL,1.2,LM);LB(GR,(U0+UF)/2,FL,v,U0-UF+.2,.35,1.5,LM2);LB(GR,UF+.08,spring-.3,v,.55,.4,1.45,LM2)}
 for(let a=0;a<3;a++){const vc=(vs[a]+vs[a+1])/2,N=10;
  for(let i=0;i<N;i++){const p0=Math.PI*(1-i/N),p1=Math.PI*(1-(i+1)/N),c0=Math.cos(p0),s0=Math.sin(p0),c1=Math.cos(p1),s1=Math.sin(p1);
   const iv0=vc+c0*rin,iy0=spring+s0*rin,iv1=vc+c1*rin,iy1=spring+s1*rin,ov0=vc+c0*rout,oy0=spring+s0*rout,ov1=vc+c1*rout,oy1=spring+s1*rout;
   quad3(GR,P(U0,iy0,iv0),P(UF,iy0,iv0),P(UF,iy1,iv1),P(U0,iy1,iv1),LM2,null,[-NL(0,c0+c1)[0]*.5,-(s0+s1)*.5,-NL(0,c0+c1)[2]*.5]);   /* vault, normal toward the arch centre */
   quad3(GR,P(UF,iy0,iv0),P(UF,oy0,ov0),P(UF,oy1,ov1),P(UF,iy1,iv1),LM,null,NL(-1,0));                              /* voussoir ring */
   quad3(GR,P(UF,oy0,ov0),P(UF,topS,ov0),P(UF,topS,ov1),P(UF,oy1,ov1),LM,null,NL(-1,0));                             /* spandrel above the ring */
   if(i===N/2-1)LB(GR,UF-.05,spring+rin-.05,vc,.3,.62,.52,LM2)}                                                        /* keystone */
  /* doors behind the arch */
  const hwd=rin-.12,y0=FL+.05,ys=spring;tri3(GR,P(U0-.04,y0,vc-hwd),P(U0-.04,ys,vc-hwd),P(U0-.04,ys,vc+hwd),DOOR,null,NL(-1,0));tri3(GR,P(U0-.04,y0,vc-hwd),P(U0-.04,ys,vc+hwd),P(U0-.04,y0,vc+hwd),DOOR,null,NL(-1,0));
  for(let i=0;i<8;i++){const p0=Math.PI*i/8,p1=Math.PI*(i+1)/8;tri3(GR,P(U0-.04,ys,vc),P(U0-.04,ys+Math.sin(p0)*hwd,vc-Math.cos(p0)*hwd),P(U0-.04,ys+Math.sin(p1)*hwd,vc-Math.cos(p1)*hwd),GLS,null,NL(-1,0))}
  for(const d of[-.5,.5])LB(GR,U0-.07,y0+.9,vc+d*hwd,.05,1.4,.5*hwd,C('#7a4f2e'));
  const lp=W(U0-.2,vc);cyl(GR,lp[0],ys+rin-.4,lp[1],.04,.04,.4,BRZ,6);cyl(GR,lp[0],ys+rin-.75,lp[1],.2,.12,.35,C('#f1e2b8'),8)}
 LB(GR,(U0+UF)/2,topS,(vs[0]+vs[3])/2,U0-UF+.3,slabTop-topS,vs[3]-vs[0]+2.9,LM);        /* entablature and terrace slab */
 LB(GR,UF-.06,slabTop-.38,(vs[0]+vs[3])/2,.3,.38,vs[3]-vs[0]+3.2,LM2);
 LB(GR,(U0+UF)/2,FL-.4,(vs[0]+vs[3])/2,U0-UF+.1,.4,vs[3]-vs[0]+3,LM2);                   /* portico floor */
 const vl=vs[0]-1.45,vr=vs[3]+1.45;                                                        /* balustrade */
 for(let v=vl;v<=vr+.01;v+=.42)LB(GR,UF+.3,slabTop,v,.16,.8,.16,LM);LB(GR,UF+.3,slabTop+.8,(vl+vr)/2,.3,.14,vr-vl+.3,LM);
 for(const v of[vl,vr])for(let u=UF+.3;u<=U0+.01;u+=.42)LB(GR,u,slabTop,v,.16,.8,.16,LM);
 for(const v of[vl,vr])LB(GR,(UF+U0)/2+.3,slabTop+.8,v,U0-UF,.14,.3,LM);
 for(const v of[vl,vr,vs[1],vs[2]])LB(GR,UF+.3,slabTop,v,.5,1.15,.5,LM2);
 /* lettering plate */
 const lt=canvas(2048,176,(g,w,h)=>{g.fillStyle='#e3d6b6';g.fillRect(0,0,w,h);g.fillStyle='rgba(120,95,55,.25)';g.fillRect(0,0,w,6);g.fillRect(0,h-6,w,6);
  g.font='700 118px Georgia,"Times New Roman",serif';g.textAlign='center';g.textBaseline='middle';const t='GREGORY GYMNASIUM',k=Math.min(1,(w-120)/g.measureText(t).width);g.save();g.translate(w/2,h/2+6);g.scale(k,1);g.fillStyle='rgba(255,250,235,.8)';g.fillText(t,2,3);g.fillStyle='#5a3f22';g.fillText(t,0,0);g.restore()});
 const lw=vs[3]-vs[0]+1.6,lm=new T.Mesh(new T.PlaneGeometry(lw,.92),new T.MeshLambertMaterial({map:lt}));
 const lp=W(UF-.1,(vs[0]+vs[3])/2);lm.position.set(lp[0],FL+(topS+slabTop-.38)/2-FL+.0,lp[1]);lm.position.y=(topS+slabTop-.38)/2;lm.rotation.y=Math.atan2(-CS,-SN);lm.receiveShadow=true;scene.add(lm);
 /* memorial medallion beside the doors */
 {const mp=W(U0-.05,vs[0]-1.2);cyl(GR,mp[0],FL+2.0,mp[1],.4,.4,.06,C('#7a5a2e'),12)}
 /* ---- plaza: deck, steps, planters, lamps with banners ---- */
 const dep=4.6,vA=8.2,vB=37.4,low=Math.min(gnd(UF-dep,vA),gnd(UF-dep,vB),gnd(UF-dep,VC),gnd(UF,vA))-.6;
 LB(GR,UF-dep/2,low,VC+ (vA+vB)/2-VC,dep,FL-low-.02,vB-vA,C('#d5c9ad'));
 const yFar=Math.min(gnd(UF-14,VC),gnd(UF-10,vA),gnd(UF-10,vB)),ns=Math.max(3,Math.min(18,Math.ceil((FL-yFar)/.17))),tr=.46;
 for(let i=0;i<ns;i++){const u=UF-dep-(i+.5)*tr,top=FL-(i+1)*.17,lw2=gnd(u,VC);const bt=Math.min(lw2,gnd(u,vA),gnd(u,vB))-.5;
  LB(GR,u,bt,(vA+vB)/2,tr,top-bt,vB-vA-4.4,i%2?C('#cfc2a4'):C('#d8cdb2'));
  for(const v of[vA+.7,vB-.7])LB(GR,u,bt,v,tr,top+.75-bt,1.4,LM2)}
 const uS=UF-dep-ns*tr-.4;
 for(const[u,v]of[[UF-1.1,vA+.6],[UF-1.1,vB-.6]]){LB(GR,u,FL,v,1.5,.8,3.2,LM2);LB(GR,u,FL+.8,v,1.3,.1,3.0,SOIL);for(let k=-1;k<=1;k++){const p=W(u,v+k*.9);cyl(GR,p[0],FL+.85,p[1],.55,.3,.8,GRN,6)}}
 for(const[u,v]of[[UF-dep+.8,vA+3.2],[UF-dep+.8,vB-3.2]]){const p=W(u,v),y=FL;cyl(GR,p[0],y,p[1],.12,.08,4.1,BRZ,8);cyl(GR,p[0],y+3.95,p[1],.3,.2,.45,C('#f1e2b8'),8);cyl(GR,p[0],y+4.4,p[1],.36,.04,.3,BRZ,8);
  const bu=u,bv=v+(v<VC?1:-1)*0;const bp=W(bu-.03,bv);const bn=NL(-1,0);
  for(const o of[-1,1]){const a=P(bu-.2*o*0-.02,FL+3.7,v),b=P(bu-.02,FL+3.7,v+.62),c=P(bu-.02,FL+1.7,v+.62),d=P(bu-.02,FL+1.7,v);
   const cc=[a,b,c,d];for(const sd of[1,-1])quad3(GR,...cc.map(q=>[q[0]+bn[0]*sd*.02,q[1],q[2]+bn[2]*sd*.02]),C('#bf5700'),null,[bn[0]*sd,0,bn[2]*sd]);break}
  LB(GR,bu-.02,FL+2.7,v+.31,.05,.26,.62,C('#f0e4c8'));LB(GR,bu,FL+3.7,v+.31,.06,.06,.8,BRZ)}
 /* low stone planters at the foot of the steps */
 for(const v of[vA+1.5,vB-1.5]){const u=uS+.3;const y=gnd(u,v);LB(GR,u,y-.2,v,1.6,1.1,3.6,LM2);LB(GR,u,y+.9,v,1.4,.1,3.4,SOIL);for(let k=-1;k<=1;k++){const p=W(u,v+k*1.1);cyl(GR,p[0],y+1.0,p[1],.6,.3,.9,GRN,6)}}
 /* bike racks beside the plaza */
 for(let k=0;k<7;k++)for(const v of[vA-2.2,vB+2.2]){const u=UF-1.5-k*.0,vv=v+(v<VC?-1:1)*k*.9;const y=gnd(u,vv);for(const s of[-.32,.32])LB(GR,u+s,y,vv,.05,.82,.05,C('#8e9396'));LB(GR,u,y+.8,vv,.7,.05,.05,C('#8e9396'))}
}
/* ---- 4. other roofs ---- */
function hip(u0,v0,u1,v1,y,iu,iv,rise,col0,col1){const A=(u,v,yy)=>P(u,yy,v),t=y+rise,ui0=u0+iu,ui1=u1-iu,vi0=v0+iv,vi1=v1-iv;
 const cf=(pt,ax)=>pt.map(p=>ax?[p[2]/1.6,Math.hypot(p[0]-(ui0+ui1)/2,p[1]-t)/1.6]:[p[0]/1.6,Math.hypot(p[2]-(vi0+vi1)/2,p[1]-t)/1.6]);
 const S1=[[u0,y,v0],[u1,y,v0],[ui1,t,vi0],[ui0,t,vi0]],S2=[[u1,y,v1],[u0,y,v1],[ui0,t,vi1],[ui1,t,vi1]],S3=[[u0,y,v1],[u0,y,v0],[ui0,t,vi0],[ui0,t,vi1]],S4=[[u1,y,v0],[u1,y,v1],[ui1,t,vi1],[ui1,t,vi0]];
 [[S1,0,col0],[S2,0,col1],[S3,1,col0],[S4,1,col1]].forEach(([s,ax,c])=>quad3(GT,...s.map(p=>A(p[0],p[2],p[1])),c,cf(s,ax),[0,1,0]));
 if(ui1>ui0&&vi1>vi0)quad3(GT,A(ui0,vi0,t),A(ui1,vi0,t),A(ui1,vi1,t),A(ui0,vi1,t),col0,null,[0,1,0])}
const flat=(u0,v0,u1,v1,y)=>{quad3(GR,P(u0,y,v0),P(u1,y,v0),P(u1,y,v1),P(u0,y,v1),GRV,null,[0,1,0])};
/* north range: shed tile roofs leaning on the hall's long side */
for(const[u0,u1,v0]of[[-.2,62.3,-.5]]){const s=[[u0,FL+4.7,v0],[u1,FL+4.7,v0],[u1,FL+6.0,VN],[u0,FL+6.0,VN]];quad3(GT,...s.map(p=>P(p[0],p[1],p[2])),TILE2,s.map(p=>[p[0]/1.6,Math.hypot(p[2]-v0,p[1]-FL-4.7)/1.6]),[0,1,0]);LB(GR,(u0+u1)/2,FL+4.4,v0+.1,u1-u0+.3,.35,.4,DK)}
flat(62.3,3.3,89,10.3,FL+9.4);flat(77.5,10.3,89,45.9,FL+9.4);flat(-.1,VS,77.6,45.7,FL+9.4);flat(2.2,45.7,77.6,52.4,FL+9.4);
for(const[u0,v0,u1,v1]of[[62.3,3.3,89,3.3],[-.1,VS,-.1,45.7],[2.2,45.7,2.2,52.4]]){const t=Math.hypot(u1-u0,v1-v0);LB(GR,(u0+u1)/2,FL+9.4,(v0+v1)/2,t>0&&v1===v0?t:.5,.5,v1===v0?.5:t,LM)}  /* coping on the link roofs */
hip(89,2.9,112.9,43.4,FL+9.4,11.4,10,4.6,TILE,TILE2);                                   /* natatorium: low hip over the pool hall */
hip(-9,52.4,78,97.5,FL+13.5,11,11,3.4,TILE,TILE2);                                       /* 1962 annex: shallow hip behind a stone eave */
for(const[u0,v0,u1,v1]of[[-9,97.1,78,97.1],[-8.7,52.4,-8.7,97.1],[77.7,52.4,77.7,97.1]]){const t=Math.hypot(u1-u0,v1-v0);LB(GR,(u0+u1)/2,FL+13.2,(v0+v1)/2,v1===v0?t+.8:.7,.5,v1===v0?.7:t,LM)}
/* east vestibule: small gable */
{const u0=112.3,u1=121.2,vA2=18.2-.6,vB2=28.2+.6,vm=23.2,eY=FL+9.5,rY=FL+12.4;for(const[ve,c]of[[vA2,TILE],[vB2,TILE2]]){const s=[[u0,eY,ve],[u1,eY,ve],[u1,rY,vm],[u0,rY,vm]];quad3(GT,...s.map(p=>P(p[0],p[1],p[2])),c,s.map(p=>[p[0]/1.6,Math.hypot(p[2]-vm,p[1]-rY)/1.6]),[0,1,0])}
 tri3(GR,P(120.7,FL+9.4,18.2),P(120.7,FL+9.4,28.2),P(120.7,rY-.4,vm),BR,null,NL(1,0));
 const d=W(120.75,vm);LB(GR,120.8,FL,vm,.2,3.4,3.6,LM);LB(GR,120.84,FL,vm,.1,3.0,3.0,DOOR);LB(GR,120.9,FL+3.0,vm,.1,.4,3.2,LM2)}
/* annex south doors on 21st Street, and a small stone canopy */
{const u=34,v=97,gy=gnd(u,v+1.5);LB(GR,u,gy,v+.15,7,.5,1.2,LM2);LB(GR,u,gy+.5,v+.1,5.2,3.8,.2,C('#22323f'));for(const k of[-2.6,0,2.6])LB(GR,u+k,gy+.5,v+.22,.12,3.8,.12,LM);
 LB(GR,u,gy+4.4,v+1.2,6.8,.35,3.0,LM);for(const k of[-3.1,3.1])LB(GR,u+k,gy+.5,v+2.5,.5,3.9,.5,LM2);
 const sg=canvas(1024,128,(g,w,h)=>{g.fillStyle='#e3d6b6';g.fillRect(0,0,w,h);g.font='700 66px Georgia,serif';g.textAlign='center';g.textBaseline='middle';g.fillStyle='#5a3f22';g.fillText('GREGORY GYMNASIUM',w/2,h/2+3)}),sm=new T.Mesh(new T.PlaneGeometry(5.6,.7),new T.MeshLambertMaterial({map:sg})),sp=W(u,v+2.78);sm.position.set(sp[0],gy+4.55,sp[1]);sm.rotation.y=Math.atan2(NL(0,1)[0],NL(0,1)[2])+Math.PI;sm.rotation.y=Math.atan2(CS*0-SN*1,SN*0+CS*1)*1;sm.rotation.y=Math.atan2(-SN,CS);scene.add(sm)}
/* annex west face: rack row and a few shrubs along the Speedway side */
for(let v=58;v<=92;v+=3.4)for(const k of[0,1]){const u=-9.6-k*.8,y=gnd(u,v);for(const s of[-.32,.32])LB(GR,u,y,v+s,.05,.8,.05,C('#8e9396'));LB(GR,u,y+.78,v,.05,.05,.7,C('#8e9396'))}
/* fallback: seal the whole footprint under everything so no gap shows sky */
fillR(GR,[poly],FL+4.0,GRV);
/* ---- commit meshes ---- */
const add=(G,m)=>{if(!G.p.length)return;const o=new T.Mesh(G.build(),m);o.castShadow=true;o.receiveShadow=true;scene.add(o)};
add(GH,TX.H.m);add(GN,TX.N.m);add(GO,TX.O.m);add(GA,TX.A.m);add(GR,mats.r);add(GT,mats.tile);
window.__gre38i={tris:[GH,GN,GO,GA,GR,GT].reduce((s,G)=>s+G.p.length/9,0)};
})()}catch(e){console.warn('38i gregory failed',e)}
}
