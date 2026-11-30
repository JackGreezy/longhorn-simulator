/* Big painted TEXAS on Guadalupe at 22nd Street (UT Austin, installed Aug 2024, about 40 ft tall letters, burnt orange with white trim).
   Sources: UT News 2024-05-29 "UT's Name on 'The Drag'..." ; Austin Journal 2024-05-29; KUT 2025-10-28 (city inventory: Guadalupe at 22nd).
   Status 2026-11-29: ordered covered under the TxDOT road-art directive (Axios 2026-06-23, Community Impact 2026-09-02). Drawn here as it looked when new.
   Letter orientation is not documented: reading along the street (south to north), tops toward the west curb, seen right way up from the campus (east) side. Original block letters. */
const TEXASROAD={on:true};
{
 const A=[-233,123],B=[-226,46],t0=.49;                     /* West 22nd meets Guadalupe at A; lettering sits just north of the crossing */
 const cx=A[0]+(B[0]-A[0])*t0,cz=A[1]+(B[1]-A[1])*t0;
 let dx=B[0]-A[0],dz=B[1]-A[1];const dl=Math.hypot(dx,dz);dx/=dl;dz/=dl;   /* d = north along the street */
 const wx=dz,wz=-dx;                                         /* w = west, the top of the letters */
 const LEN=46,WID=14,PX=36,cw=LEN*PX,ch=WID*PX;
 const tex=canvas(cw,ch,(g,w,h)=>{
  g.clearRect(0,0,w,h);g.lineJoin='miter';g.lineCap='butt';
  const lh=12.2*PX,lw=7.2*PX,gap=1.6*PX,sw=2.5*PX,tr=.4*PX,x0=(w-(5*lw+4*gap))/2,y0=(h-lh)/2;
  const strokes=(i,a,b)=>{const L=x0+i*(lw+gap),T0=y0,R=L+lw,Bt=T0+lh,h2=sw/2,mx=(L+R)/2,my=(T0+Bt)/2;
   const P={T:[[L,T0+h2,R,T0+h2],[mx,T0,mx,Bt]],
    E:[[L+h2,T0,L+h2,Bt],[L,T0+h2,R,T0+h2],[L,my,R-lw*.12,my],[L,Bt-h2,R,Bt-h2]],
    X:[[L+sw*.2,T0,R-sw*.2,Bt],[R-sw*.2,T0,L+sw*.2,Bt]],
    A:[[L+sw*.35,Bt,mx,T0],[R-sw*.35,Bt,mx,T0],[L+lw*.22,Bt-lh*.34,R-lw*.22,Bt-lh*.34]],
    S:[[L,T0+h2,R,T0+h2],[L+h2,T0,L+h2,my],[L,my,R,my],[R-h2,my,R-h2,Bt],[L,Bt-h2,R,Bt-h2]]}[a];
   g.save();g.beginPath();g.rect(L-tr,T0-tr,lw+2*tr,lh+2*tr);g.clip();
   g.strokeStyle=b;g.lineWidth=b==='#f6f1e4'?sw+2*tr:sw;
   if(a==='X'||a==='A'){g.lineCap='square'}
   for(const s of P){g.beginPath();g.moveTo(s[0],s[1]);g.lineTo(s[2],s[3]);g.stroke()}
   g.restore()};
  'TEXAS'.split('').forEach((c,i)=>strokes(i,c,'#f6f1e4'));
  'TEXAS'.split('').forEach((c,i)=>strokes(i,c,'#bf5700'));
 });
 tex.anisotropy=8;
 const ni=46,nj=8,pos=[],uv=[],idx=[],ctr=[];
 for(let j=0;j<=nj;j++)for(let i=0;i<=ni;i++){const s=(i/ni-.5)*LEN,v=1-j/nj,t=(v-.5)*WID,x=cx+dx*s+wx*t,z=cz+dz*s+wz*t;pos.push(x,Y(x,z)+.1,z);uv.push(i/ni,v)}
 for(let j=0;j<nj;j++)for(let i=0;i<ni;i++){const a=j*(ni+1)+i,b=a+1,c=a+ni+1,d=c+1;idx.push(a,c,b,b,c,d)}
 const geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(pos,3));geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2));geo.setIndex(idx);geo.computeVertexNormals();
 const mat=new T.MeshLambertMaterial({map:tex,transparent:true,depthWrite:false,side:T.DoubleSide,polygonOffset:true,polygonOffsetFactor:-8,polygonOffsetUnits:-24});
 const m=new T.Mesh(geo,mat);m.renderOrder=2;m.receiveShadow=true;m.visible=TEXASROAD.on;scene.add(m);TEXASROAD.mesh=m;
 (window.__pins=window.__pins||[]).push({x:cx,z:cz,s:'TEXAS on the Drag',bg:'#bf5700',fg:'#ffffff'});
}
