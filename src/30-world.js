await loading?.phase(54,'Building campus and terrain…');
/* geometry builder, split into cells for culling */
class Geo{constructor(){this.p=[];this.n=[];this.u=[];this.c=[]}
  tri(a,b,c,n,col,ua=[0,0],ub=[0,0],uc=[0,0]){this.p.push(...a,...b,...c);this.n.push(...n,...n,...n);this.u.push(...ua,...ub,...uc);for(let i=0;i<3;i++)this.c.push(col.r,col.g,col.b)}
  quad(a,b,c,d,n,col,u0=0,u1=0,v0=0,v1=0){this.tri(a,b,c,n,col,[u0,v0],[u0,v1],[u1,v1]);this.tri(a,c,d,n,col,[u0,v0],[u1,v1],[u1,v0])}
  build(){const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(this.p,3));g.setAttribute('normal',new T.Float32BufferAttribute(this.n,3));g.setAttribute('uv',new T.Float32BufferAttribute(this.u,2));g.setAttribute('color',new T.Float32BufferAttribute(this.c,3));return g}
  finish(){
    const g=touch?new T.BufferGeometry():this.build();
    if(touch){
      g.setAttribute('position',new T.Float32BufferAttribute(this.p,3));
      g.setAttribute('uv',new T.Float32BufferAttribute(this.u,2));
      const normals=Int16Array.from(this.n,value=>Math.round(clamp(value,-1,1)*32767));
      const colors=Uint8Array.from(this.c,value=>Math.round(clamp(value,0,1)*255));
      g.setAttribute('normal',new T.BufferAttribute(normals,3,true));
      g.setAttribute('color',new T.BufferAttribute(colors,3,true));
    }
    this.p=[];this.n=[];this.u=[];this.c=[];
    return g;
  }
}
const cells=new Map(),cell=(m,x,z)=>{const k=m+'|'+Math.floor(x/240)+'|'+Math.floor(z/240);return cells.get(k)||cells.set(k,new Geo()).get(k)};
const UP=[0,1,0],WH=C('#ffffff');
function canvas(w,h,fn){
  const c=document.createElement('canvas');
  // Use the same drawing coordinates at a smaller backing size on phones.
  const scale=touch&&w*h>=131072?Math.min(.75,1024/Math.max(w,h)):1;
  c.width=Math.max(1,Math.round(w*scale));
  c.height=Math.max(1,Math.round(h*scale));
  const g=c.getContext('2d');
  g.scale(c.width/w,c.height/h);
  fn(g,w,h);
  const t=new T.CanvasTexture(c);
  t.colorSpace=T.SRGBColorSpace;
  t.anisotropy=touch?2:8;
  return t;
}
const rep=t=>{t.wrapS=t.wrapT=T.RepeatWrapping;return t};
let seed=7;const R=()=>(seed=(seed*16807)%2147483647)/2147483647;

/* ---------- facades. Each texture is two bays by two storeys, drawn from reference photos ---------- */
const GL='#3d5366',GL2='#566f82';
function bricks(g,w,h,base,line,rowH=6){g.fillStyle=base;g.fillRect(0,0,w,h);for(let y=0;y<h;y+=rowH)for(let x=(y/rowH%2)*8-8;x<w;x+=16){g.fillStyle=`rgba(${R()<.5?'60,25,10':'255,225,190'},${R()*.13})`;g.fillRect(x,y,15,rowH-1)}g.fillStyle=line;for(let y=0;y<h;y+=rowH)g.fillRect(0,y,w,1)}
function stone(g,w,h,base,bh=32,bw=64){g.fillStyle=base;g.fillRect(0,0,w,h);for(let y=0,k=0;y<h;y+=bh,k++)for(let x=(k%2)*-bw/2;x<w;x+=bw){g.fillStyle=`rgba(${R()<.5?'120,90,50':'255,250,235'},${R()*.10})`;g.fillRect(x,y,bw,bh)}g.fillStyle='rgba(90,70,40,.16)';for(let y=0;y<h;y+=bh)g.fillRect(0,y,w,1)}
function win(g,x,y,w,h,{frame='#e9dec6',fw=5,glass=GL,mx=2,my=3,mull='#dfe3e0',sill=true}={}){g.fillStyle=frame;g.fillRect(x-fw,y-fw,w+2*fw,h+2*fw);const q=g.createLinearGradient(0,y,0,y+h);q.addColorStop(0,GL2);q.addColorStop(1,glass);g.fillStyle=q;g.fillRect(x,y,w,h);g.fillStyle=mull;for(let i=1;i<mx;i++)g.fillRect(x+w*i/mx-1,y,2,h);for(let i=1;i<my;i++)g.fillRect(x,y+h*i/my-1,w,2);if(sill){g.fillStyle='rgba(60,45,25,.35)';g.fillRect(x-fw-2,y+h+fw,w+2*fw+4,4)}g.fillStyle='rgba(0,0,0,.22)';g.fillRect(x,y,w,4)}
const bays=(fn)=>(g,w,h)=>{for(let i=0;i<2;i++)for(let j=0;j<2;j++)fn(g,i*w/2,j*h/2,w/2,h/2,i,j)};
const S={
 orangeTree:{bw:3.65,sh:3.2,d(g,w,h){
   g.fillStyle='#83897c';g.fillRect(0,0,w,h);
   for(let y=0;y<h;y+=7){
    g.fillStyle='#737a6d';g.fillRect(0,y,w,1);
    g.fillStyle='#8d9386';g.fillRect(0,y+1,w,1);
   }
   bays((g,x,y,w,h,i)=>win(g,x+w*.3,y+h*.2,w*.41,h*.65,{frame:'#a5a89b',fw:3,mx:i?1:2,my:1,glass:'#4f5551'}))(g,w,h);
 }},
 orangeTreeStone:{bw:4.15,sh:3.75,d(g,w,h){
   stone(g,w,h,'#c9bd9d',22,40);
   bays((g,x,y,w,h)=>win(g,x+w*.28,y+h*.21,w*.44,h*.64,{frame:'#aa9c80',fw:3,mx:1,my:1,glass:'#4f5551'}))(g,w,h);
 }},
 fuelshop:{bw:4,sh:3.7,d(g,w,h){
   g.fillStyle='#c8bba1';g.fillRect(0,0,w,h);
   g.fillStyle='#a49883';g.fillRect(0,0,w,6);g.fillRect(0,h/2,w,6);
 }},

 parker:{bw:3.4,sh:3.95,d(g,w,h){
   bricks(g,w,h,'#c3a376','rgba(118,81,48,.27)',7);
   bays((g,x,y,w,h)=>win(g,x+w*.26,y+h*.22,w*.48,h*.62,{frame:'#d9c5a1',fw:6,mx:2,my:2}))(g,w,h);
 }},
 cret:{bw:4.4,sh:4.2,base:'rust',bh:5.2,d(g,w,h){stone(g,w,h,'#f0e9da');bays((g,x,y,w,h)=>win(g,x+38,y+24,w-76,h-48,{my:4}))(g,w,h)}},
 rust:{bw:4.4,sh:5.2,d(g,w,h){g.fillStyle='#e9dfc9';g.fillRect(0,0,w,h);g.fillStyle='rgba(95,72,40,.28)';for(let y=0;y<h;y+=16)g.fillRect(0,y,w,1.5);for(let y=0,k=0;y<h;y+=16,k++)for(let x=(k%2)*16;x<w;x+=32)g.fillRect(x,y,1,16);bays((g,x,y,w,h)=>win(g,x+42,y+34,w-84,h-62,{frame:'#d6c7a4'}))(g,w,h)}},
 brick:{bw:4.6,sh:4.2,base:'rust',bh:5,d(g,w,h){bricks(g,w,h,'#c08a5c','rgba(240,220,190,.35)');bays((g,x,y,w,h)=>win(g,x+36,y+26,w-72,h-50,{frame:'#e6d8b8',fw:8,mx:3,my:4}))(g,w,h)}},
 redbrick:{bw:4.4,sh:3.9,base:'rust',bh:4.4,d(g,w,h){bricks(g,w,h,'#a9613f','rgba(240,210,180,.3)');bays((g,x,y,w,h)=>win(g,x+36,y+30,w-72,h-58,{frame:'#e2d3b4',fw:6}))(g,w,h)}},
 orange:{bw:3.8,sh:4,base:'rust',bh:4.6,d(g,w,h){bricks(g,w,h,'#c4703f','rgba(240,200,160,.3)');bays((g,x,y,w,h)=>win(g,x+24,y+34,w-48,h-70,{frame:'#cdb79a',fw:3,mx:3,my:1,mull:'#333'}))(g,w,h)}},
 tan:{bw:4.2,sh:4,base:'rust',bh:4.6,d(g,w,h){bricks(g,w,h,'#cfa678','rgba(245,225,195,.4)');bays((g,x,y,w,h)=>win(g,x+30,y+32,w-60,h-64,{frame:'#e9dcc0',fw:7}))(g,w,h)}},
 jester:{bw:3.4,sh:3.05,d(g,w,h){bricks(g,w,h,'#d8be9a','rgba(245,232,212,.35)',5);bays((g,x,y,w,h,i)=>{if(i){g.fillStyle='#4a3f36';g.fillRect(x+36,y+14,w-72,h-34);g.fillStyle='#c5a67f';g.fillRect(x+36,y+h-20,w-72,20);g.fillStyle='#e6d3b4';g.fillRect(x+30,y,5,h);g.fillRect(x+w-35,y,5,h)}})(g,w,h)}},
 fins:{bw:3.7,sh:3.75,d(g,w,h){g.fillStyle='#c2a591';g.fillRect(0,0,w,h);bays((g,x,y,w,h)=>{g.fillStyle='#8f7767';g.fillRect(x+20,y,6,h);g.fillRect(x+w-26,y,6,h);g.fillStyle='#e7e1d8';g.fillRect(x+26,y+70,w-52,h-70);g.fillStyle='#2f3a44';g.fillRect(x+26,y+14,w-52,56);g.fillStyle='rgba(0,0,0,.25)';g.fillRect(x+26,y+14,w-52,9)})(g,w,h)}},
 strip:{bw:5,sh:4.1,d(g,w,h){bricks(g,w,h,'#bd8d6b','rgba(235,210,185,.3)');for(let j=0;j<2;j++){g.fillStyle='#e0d0b8';g.fillRect(0,j*h/2+30,w,6);g.fillStyle='#34424e';g.fillRect(0,j*h/2+36,w,50);g.fillStyle='#8c6a50';for(let x=0;x<w;x+=64)g.fillRect(x,j*h/2+36,6,50);g.fillStyle='rgba(0,0,0,.25)';g.fillRect(0,j*h/2+36,w,8)}}},
 pinkstrip:{bw:5,sh:4.1,d(g,w,h){bricks(g,w,h,'#a8694e','rgba(230,190,165,.3)');for(let j=0;j<2;j++){g.fillStyle='#c9ab93';g.fillRect(0,j*h/2+34,w,8);g.fillStyle='#2f3d49';g.fillRect(0,j*h/2+42,w,48);g.fillStyle='#c9ab93';g.fillRect(0,j*h/2+90,w,6)}}},
 beige:{bw:4.4,sh:4,d(g,w,h){stone(g,w,h,'#d6bfa0',128,128);bays((g,x,y,w,h)=>{win(g,x+18,y+38,w-36,44,{frame:'#b79f82',fw:4,mx:3,my:1,mull:'#9a866c',sill:false})})(g,w,h)}},
 pcl:{bw:4.2,sh:4.3,d(g,w,h){stone(g,w,h,'#d9d3c6',64,128);bays((g,x,y,w,h)=>{g.fillStyle='#a9a294';g.fillRect(x+16,y+16,w-32,h-30);g.fillStyle='#1f2429';g.fillRect(x+30,y+26,w-46,h-40);g.fillStyle='#efe9dc';g.fillRect(x+16,y+h-18,w-32,6)})(g,w,h)}},
 blank:{bw:8,sh:8,d(g,w,h){stone(g,w,h,'#e6dcc6',32,64)}},
 conc:{bw:8,sh:8,d(g,w,h){stone(g,w,h,'#d8d2c5',64,128)}},
 eer:{bw:5.2,sh:8.2,d(g,w,h){g.fillStyle='#e9dfc8';g.fillRect(0,0,w,h);g.fillStyle='rgba(120,100,70,.3)';for(let y=0;y<h;y+=32)g.fillRect(0,y,w,1);for(let x=0;x<w;x+=32)g.fillRect(x,0,1,h);for(const[x,y,a,b]of[[14,8,22,110],[72,40,18,88],[120,6,24,112],[176,30,16,96],[214,10,26,108],[34,136,18,104],[92,150,24,98],[150,134,20,112],[200,160,18,88]]){g.fillStyle='#32414e';g.fillRect(x,y,a,b);g.fillStyle='#6f8798';g.fillRect(x,y,a,b*.32);g.fillStyle='#e9dfc8';g.fillRect(x,y+b*.6,a,3)}}},
 fac:{bw:6,sh:9,d(g,w,h){g.fillStyle='#e9e4d8';g.fillRect(0,0,w,h);for(let x=0;x<w;x+=64){g.fillStyle='#2c3236';g.fillRect(x+24,20,16,h-40);g.fillStyle='#f6f2e8';g.fillRect(x,0,10,h)}}},
 glass:{bw:4,sh:4,d(g,w,h){g.fillStyle='#88a9bd';g.fillRect(0,0,w,h);for(let i=0;i<4;i++)for(let j=0;j<4;j++){g.fillStyle=['#84a6ba','#8cadc0','#80a2b6','#88aabd'][(i*3+j*5)%4];g.fillRect(i*64,j*64,62,62)}g.fillStyle='#cfd6d6';for(let i=0;i<=4;i++){g.fillRect(i*64-2,0,4,h);g.fillRect(0,i*64-2,w,3)}}},
 atrium:{bw:4,sh:4,d(g,w,h){g.fillStyle='#54626c';g.fillRect(0,0,w,h);for(let i=0;i<4;i++)for(let j=0;j<4;j++){g.fillStyle=(i+j)%2?'#6f8593':'#8aa1ad';g.fillRect(i*64+3,j*64+3,58,40)}g.fillStyle='#2e373d';for(let j=0;j<4;j++)g.fillRect(0,j*64+46,w,12);g.strokeStyle='#aab4b6';g.lineWidth=3;g.beginPath();g.moveTo(0,0);g.lineTo(w,h);g.moveTo(w,0);g.lineTo(0,h);g.stroke()}},
 gdc:{bw:4.4,sh:4.2,d(g,w,h){bricks(g,w,h,'#c98f5e','rgba(245,220,190,.35)');bays((g,x,y,w,h)=>{g.fillStyle='#b77d4f';g.fillRect(x+12,y+10,w-24,h-26);g.fillStyle='#6d8797';g.fillRect(x+20,y+16,w-40,h-38);g.fillStyle='#41535f';g.fillRect(x+20,y+16+(h-38)*.5,w-40,(h-38)*.5);g.fillStyle='#e6cfae';g.fillRect(x+12,y+h-22,w-24,7);g.fillStyle='#c98f5e';g.fillRect(x+w/2-3,y+16,6,h-38)})(g,w,h)}},
 dark:{bw:5,sh:4.4,d(g,w,h){g.fillStyle='#34373c';g.fillRect(0,0,w,h);for(let j=0;j<2;j++){g.fillStyle='#7f9bad';g.fillRect(0,j*h/2+22,w,66);g.fillStyle='#1f2226';for(let x=0;x<w;x+=32)g.fillRect(x,j*h/2+22,4,66);g.fillStyle='#4b4f55';g.fillRect(0,j*h/2,w,5)}}},
 square:{bw:5,sh:4.4,base:'rust',bh:5,d(g,w,h){stone(g,w,h,'#e6dfd0',32,128);bays((g,x,y,w,h)=>win(g,x+44,y+40,w-88,h-80,{frame:'#cfc5ae',fw:5,mx:2,my:2}))(g,w,h)}},
 arch:{bw:5.6,sh:11,d(g,w,h){stone(g,w,h,'#eadbbb');const b=(x)=>{const cx=x+w/4;g.fillStyle='#dcc99e';g.beginPath();g.arc(cx,96,44,Math.PI,0);g.lineTo(cx+44,200);g.lineTo(cx-44,200);g.fill();g.fillStyle=GL;g.beginPath();g.arc(cx,96,34,Math.PI,0);g.lineTo(cx+34,196);g.lineTo(cx-34,196);g.fill();g.fillStyle='#cdd6d2';for(const d of[-18,0,18])g.fillRect(cx+d-1,64,2,132);for(let y=96;y<196;y+=20)g.fillRect(cx-34,y,68,2);g.fillStyle='#7aa0a8';g.beginPath();g.arc(cx,34,9,0,TAU);g.fill()};b(0);b(w/2);g.fillStyle='#d8c59a';g.fillRect(0,208,w,8)}},
 garD:{bw:8.4,sh:3.15,d(g,w,h){g.fillStyle='#2a2a2c';g.fillRect(0,0,w,h);for(let i=0;i<260;i++){g.fillStyle=`rgba(${R()<.5?'0,0,0':'120,118,110'},${R()*.10})`;g.fillRect(R()*w,R()*h,5,3)}}},
 att:{bw:4.2,sh:3.5,base:'attB',bh:8.8,d(g,w,h){bricks(g,w,h,'#c4a27b','rgba(236,215,180,.35)');bays((g,x,y,w,h)=>win(g,x+w/2-26,y+26,52,74,{frame:'#e6d9bd',fw:5,mx:2,my:3,mull:'#4a3f35'}))(g,w,h)}},
 attB:{bw:4.6,sh:4.4,d(g,w,h){stone(g,w,h,'#e3d5b6',32,64);bays((g,x,y,w,h)=>{g.fillStyle='#4a5a63';g.beginPath();g.arc(x+w/2,y+52,34,Math.PI,0);g.lineTo(x+w/2+34,y+h-8);g.lineTo(x+w/2-34,y+h-8);g.fill();g.strokeStyle='#f1e7cf';g.lineWidth=7;g.beginPath();g.arc(x+w/2,y+52,38,Math.PI,0);g.stroke();g.fillStyle='#34404a';g.fillRect(x+w/2-2,y+20,4,h-30)})(g,w,h)}},
 moody:{bw:3.4,sh:5.4,d(g,w,h){const q=g.createLinearGradient(0,0,0,h);q.addColorStop(0,'#5f7d90');q.addColorStop(1,'#3d5668');g.fillStyle=q;g.fillRect(0,0,w,h);g.fillStyle='#cfd6d8';for(let x=0;x<w;x+=64)g.fillRect(x,0,3,h);for(let y=0;y<h;y+=64)g.fillRect(0,y,w,3);g.fillStyle='#e6e4dd';g.fillRect(0,0,w,9);g.fillRect(0,h/2,w,9)}},
 garage:{bw:9,sh:3.2,d(g,w,h){g.fillStyle='#d3c8b4';g.fillRect(0,0,w,h);for(let j=0;j<2;j++){g.fillStyle='#4a4944';g.fillRect(0,j*h/2+18,w,58);g.fillStyle='#37362f';g.fillRect(0,j*h/2+18,w,14)}g.fillStyle='#cabfa9';g.fillRect(0,0,14,h);g.fillRect(w/2,0,14,h)}},
 stucco:{bw:4.4,sh:3.4,d(g,w,h){g.fillStyle='#f4efe4';g.fillRect(0,0,w,h);bays((g,x,y,w,h)=>win(g,x+38,y+34,w-76,h-66,{frame:'#ffffff',fw:4}))(g,w,h)}},
 apt:{bw:4,sh:3.2,d(g,w,h){g.fillStyle='#e9e2d6';g.fillRect(0,0,w,h);bays((g,x,y,w,h,i)=>{if(i){g.fillStyle='#b4a894';g.fillRect(x,y,w,h);g.fillStyle='#39454f';g.fillRect(x+12,y+20,w-24,70);g.fillStyle='#8f8676';g.fillRect(x,y+90,w,5);g.fillStyle='#5f5a50';for(let q=0;q<w;q+=9)g.fillRect(x+q,y+74,2,18)}else win(g,x+26,y+30,w-52,h-62,{frame:'#fff',fw:3,my:1})})(g,w,h)}},
 hirise:{bw:3.6,sh:3.2,d(g,w,h){g.fillStyle='#cfd2d1';g.fillRect(0,0,w,h);bays((g,x,y,w,h)=>{g.fillStyle='#5b7486';g.fillRect(x+10,y+26,w-20,h-38);g.fillStyle='#7f99a9';g.fillRect(x+10,y+26,(w-20)/2,h-38)})(g,w,h)}},
 dobie:{bw:3.2,sh:3.2,d(g,w,h){g.fillStyle='#22262a';g.fillRect(0,0,w,h);bays((g,x,y,w,h)=>{g.fillStyle='#39434b';g.fillRect(x+10,y+16,w-20,h-30);g.fillStyle='#1a1d20';g.fillRect(x,y,8,h);g.fillStyle='#4a565f';g.fillRect(x+10,y+16,w-20,10)})(g,w,h)}},
 shop:{bw:6,sh:4.6,d(g,w,h){g.fillStyle='#e9dfcc';g.fillRect(0,0,w,h);bays((g,x,y,w,h)=>{g.fillStyle='#5a7280';g.fillRect(x+10,y+30,w-20,h-38);g.fillStyle='#7f97a4';g.fillRect(x+10,y+30,w-20,22);g.fillStyle='#3a3733';g.fillRect(x+w/2-2,y+30,4,h-38);g.fillStyle='#b7a88e';g.fillRect(x,y+h-8,w,8)})(g,w,h)}},
 bel:{bw:7.5,sh:9,d(g,w,h){g.fillStyle='#e9e8e3';g.fillRect(0,0,w,h);for(let y=0;y<h;y+=42){g.fillStyle='#5d6873';g.fillRect(0,y+22,w,17);g.fillStyle='#8c98a3';g.fillRect(0,y+31,w,8);g.fillStyle='#f6f5f1';g.fillRect(0,y,w,5)}for(let x=0;x<w;x+=64){g.fillStyle='#f8f7f4';g.fillRect(x,0,9,h);g.fillStyle='rgba(0,0,0,.3)';g.fillRect(x+9,0,4,h)}}},
 glt:{bw:4.4,sh:4.3,d(g,w,h){bricks(g,w,h,'#c88a52','rgba(245,220,190,.35)');bays((g,x,y,w,h,i)=>{g.fillStyle='#e9e6dd';g.fillRect(x+22,y+26,w-44,h-40);g.fillStyle='#6f8da0';g.fillRect(x+30,y+32,w-60,h-52);g.fillStyle='#e9e6dd';g.fillRect(x+w/2-2,y+32,4,h-52)})(g,w,h)}},
 eerS:{bw:5,sh:8,d(g,w,h){g.fillStyle='#8f969b';g.fillRect(0,0,w,h);for(let x=0;x<w;x+=10){g.fillStyle=x%20?'#a3aaae':'#7b8388';g.fillRect(x,0,6,h)}g.fillStyle='#3b444b';for(let y=0;y<h;y+=64)g.fillRect(0,y,w,8);g.fillStyle='#4e5a62';for(let x=20;x<w;x+=64)g.fillRect(x,14,20,44),g.fillRect(x,142,20,44)}},
 pink:{bw:4.6,sh:4.2,d(g,w,h){bricks(g,w,h,'#c9917c','rgba(245,215,200,.35)');for(let j=0;j<2;j++){g.fillStyle='#3a444c';g.fillRect(0,j*h/2+34,w,52);g.fillStyle='#d9b09c';for(let x=0;x<w;x+=64)g.fillRect(x,j*h/2+34,12,52)}}},
 modA:{bw:4,sh:3.1,d(g,w,h){g.fillStyle='#eeebe4';g.fillRect(0,0,w,h);bays((g,x,y,w,h,i)=>{if(i){g.fillStyle='#4a4e53';g.fillRect(x,y,w,h);g.fillStyle='#8ba3b2';g.fillRect(x+14,y+16,w-28,74);g.fillStyle='#b98a56';g.fillRect(x,y,10,h);g.fillStyle='#d8d4cb';g.fillRect(x+10,y+94,w-10,6)}else win(g,x+30,y+26,w-60,h-52,{frame:'#33373b',fw:4,my:1})})(g,w,h)}},
 modB:{bw:4.2,sh:3.1,d(g,w,h){bricks(g,w,h,'#8d4f3b','rgba(230,200,180,.25)');bays((g,x,y,w,h,i)=>{if(i){g.fillStyle='#e6e1d6';g.fillRect(x,y,w,h);win(g,x+26,y+22,w-52,h-46,{frame:'#3a3f45',fw:4,my:1})}else{g.fillStyle='#2f363c';g.fillRect(x+18,y+20,w-36,h-34);g.fillStyle='#7f99a9';g.fillRect(x+24,y+26,w-48,h-60);g.fillStyle='#c9c3b6';for(let q=0;q<w-36;q+=8)g.fillRect(x+18+q,y+h-36,2,20)}})(g,w,h)}},
 modC:{bw:4,sh:3.1,d(g,w,h){g.fillStyle='#b9bcbd';g.fillRect(0,0,w,h);bays((g,x,y,w,h,i,j)=>{g.fillStyle=(i+j)%2?'#d27a35':'#f1efe9';g.fillRect(x,y,w,h);win(g,x+24,y+24,w-48,h-48,{frame:'#44484c',fw:4,my:1,mx:3})})(g,w,h)}},
 cast:{bw:3.4,sh:3.1,d(g,w,h){g.fillStyle='#d8cdb9';g.fillRect(0,0,w,h);bays((g,x,y,w,h)=>{g.fillStyle='#b5a78f';g.fillRect(x+10,y+10,w-20,h-20);g.fillStyle='#3a4650';g.fillRect(x+18,y+18,w-36,h-52);g.fillStyle='#efe7d6';g.fillRect(x+10,y+h-26,w-20,10)})(g,w,h)}},
 greek:{bw:3.8,sh:3.7,d(g,w,h){bricks(g,w,h,'#a35a44','rgba(245,225,210,.35)');bays((g,x,y,w,h)=>{g.fillStyle='#2f4438';g.fillRect(x+20,y+24,14,h-48);g.fillRect(x+w-34,y+24,14,h-48);win(g,x+38,y+24,w-76,h-48,{frame:'#ffffff',fw:4,mx:2,my:3})})(g,w,h)}},
 greekW:{bw:3.8,sh:3.7,d(g,w,h){g.fillStyle='#f6f3ec';g.fillRect(0,0,w,h);for(let y=0;y<h;y+=10){g.fillStyle='rgba(120,110,95,.14)';g.fillRect(0,y,w,1)}bays((g,x,y,w,h)=>{g.fillStyle='#27343f';g.fillRect(x+20,y+24,14,h-48);g.fillRect(x+w-34,y+24,14,h-48);win(g,x+38,y+24,w-76,h-48,{frame:'#ffffff',fw:4,mx:2,my:3})})(g,w,h)}},
 state:{bw:5,sh:3.9,d(g,w,h){stone(g,w,h,'#d9b9a4',64,64);for(let j=0;j<2;j++){g.fillStyle='#4b3f3a';g.fillRect(0,j*h/2+34,w,56);g.fillStyle='#7d8790';g.fillRect(0,j*h/2+34,w,18)}g.fillStyle='#d9b9a4';for(let x=0;x<w;x+=32)g.fillRect(x,0,11,h)}},
 stateL:{bw:4.6,sh:4,d(g,w,h){stone(g,w,h,'#ece3d2',64,128);bays((g,x,y,w,h)=>{g.fillStyle='#50616c';g.fillRect(x+22,y+14,w-44,h-30);g.fillStyle='#7f98a6';g.fillRect(x+22,y+14,w-44,(h-30)*.35);g.fillStyle='#d8cdb8';g.fillRect(x+w/2-3,y+14,6,h-30)})(g,w,h)}},
 granite:{bw:7,sh:12,d(g,w,h){stone(g,w,h,'#d0a491',24,64);for(let y=0;y<h;y+=52){g.fillStyle='#b98572';g.fillRect(0,y,w,16)}bays((g,x,y,w,h,i,j)=>{if(j){g.fillStyle='#8a6a5c';g.beginPath();g.arc(x+w/2,y+46,38,Math.PI,0);g.lineTo(x+w/2+38,y+h);g.lineTo(x+w/2-38,y+h);g.fill();g.fillStyle='#34424a';g.beginPath();g.arc(x+w/2,y+46,30,Math.PI,0);g.lineTo(x+w/2+30,y+h);g.lineTo(x+w/2-30,y+h);g.fill()}else win(g,x+42,y+30,w-84,h-66,{frame:'#b98572',fw:6})})(g,w,h)}},
 whiteP:{bw:3.6,sh:3.1,d(g,w,h){g.fillStyle='#f1f2f1';g.fillRect(0,0,w,h);bays((g,x,y,w,h,i,j)=>{g.fillStyle='#39434b';g.fillRect(x+24+(i+j)%2*14,y+24,42,h-46);if(i){g.fillStyle='#c9ced1';g.fillRect(x+w-16,y,16,h)}})(g,w,h)}},
 stdBW:{bw:3.4,sh:3.1,d(g,w,h){g.fillStyle='#2a2c2f';g.fillRect(0,0,w,h);bays((g,x,y,w,h,i,j)=>{g.fillStyle='#e9e9e6';g.fillRect(x+(i+j)%2*w*.42,y,w*.5,h*.34);g.fillStyle='#4d6171';g.fillRect(x+16,y+h*.42,w-32,h*.48);g.fillStyle='#1c1d20';g.fillRect(x+w/2-2,y+h*.42,4,h*.48)})(g,w,h)}},
 black:{bw:6,sh:4,d(g,w,h){g.fillStyle='#232528';g.fillRect(0,0,w,h);for(let x=0;x<w;x+=10){g.fillStyle='#2f3236';g.fillRect(x,0,4,h)}}},
 skyl:{bw:3.8,sh:3.1,d(g,w,h){g.fillStyle='#eef0f1';g.fillRect(0,0,w,h);bays((g,x,y,w,h,i,j)=>{g.fillStyle=i?'#5f86a3':'#e3e7e9';g.fillRect(x+10,y+4,w-20,h-8);if(!i){g.fillStyle='#3d4c58';g.fillRect(x+30,y+26,w-60,h-48)}else{g.fillStyle='#86a9c0';g.fillRect(x+10,y+4,(w-20)/2,h-8);g.fillStyle='#dfe4e6';g.fillRect(x+10,y+h-12,w-20,8)}})(g,w,h)}},
 ionW:{bw:3.8,sh:3.1,d(g,w,h){g.fillStyle='#eff0ee';g.fillRect(0,0,w,h);bays((g,x,y,w,h,i,j)=>{if(i===0&&j===0){g.fillStyle='#8a6a3f';g.fillRect(x+10,y+10,w-20,h-20);g.fillStyle='#4a5a66';g.fillRect(x+24,y+24,w-48,h-48)}else{g.fillStyle='#4a5a66';g.fillRect(x+34,y+26,w-68,h-52)}})(g,w,h)}},
 callr:{bw:3.8,sh:3.1,base:'brickB',bh:15,d(g,w,h){g.fillStyle='#e6dfd0';g.fillRect(0,0,w,h);bays((g,x,y,w,h)=>{g.fillStyle='#3f4a52';g.fillRect(x+30,y+26,w-60,h-52);g.fillStyle='#c9bfae';g.fillRect(x+24,y+h-22,w-48,6)})(g,w,h)}},
 brickB:{bw:4.4,sh:3.6,d(g,w,h){bricks(g,w,h,'#a04f3d','rgba(235,200,185,.25)');bays((g,x,y,w,h)=>{g.fillStyle='#323a40';g.fillRect(x+16,y+34,w-32,h-64)})(g,w,h)}},
 unionT:{bw:3.6,sh:3.1,d(g,w,h){g.fillStyle='#eceeed';g.fillRect(0,0,w,h);bays((g,x,y,w,h,i)=>{g.fillStyle=i?'#4f8a8f':'#2f4650';g.fillRect(x+(i?4:30),y+8,i?w-8:w-60,h-16);if(i){g.fillStyle='#79b0b3';g.fillRect(x+4,y+8,w-8,(h-16)*.4)}})(g,w,h)}},
 redw:{bw:4,sh:3.1,d(g,w,h){g.fillStyle='#eeeae3';g.fillRect(0,0,w,h);bays((g,x,y,w,h,i)=>{if(i){g.fillStyle='#8a3a30';g.fillRect(x,y,w,h)}g.fillStyle='#46525b';g.fillRect(x+26,y+24,w-52,h-48)})(g,w,h)}},
 castil:{bw:3.7,sh:3.1,d(g,w,h){g.fillStyle='#eceae4';g.fillRect(0,0,w,h);for(let j=0;j<2;j++){g.fillStyle='#d3d4d2';g.fillRect(0,j*h/2,w,26);}bays((g,x,y,w,h)=>{g.fillStyle='#3c4852';g.fillRect(x+14,y+34,w-28,h-50);g.fillStyle='#6d7f8b';g.fillRect(x+14,y+34,(w-28)/2-2,h-50);g.fillStyle='#f6f5f1';g.fillRect(x,y,8,h)})(g,w,h)}},
 castP:{bw:6,sh:9,d(g,w,h){g.fillStyle='#6d7073';g.fillRect(0,0,w,h);for(let x=0;x<w;x+=8){g.fillStyle=x%16?'#5a5d60':'#7c8083';g.fillRect(x,0,4,h)}g.fillStyle='#c9572f';g.fillRect(0,0,w,14)}},
 vlap:{bw:6,sh:6,d(g,w,h){g.fillStyle='#dfb445';g.fillRect(0,0,w,h);for(let i=0;i<500;i++){g.fillStyle=`rgba(${R()<.5?'120,90,20':'255,240,180'},.07)`;g.fillRect(R()*w,R()*h,10,3)}}},
 bush:{bw:4,sh:4,d(g,w,h){g.fillStyle='#4f6f86';g.fillRect(0,0,w,h);for(let i=0;i<8;i++){g.fillStyle=i%2?'#6d8da3':'#587990';g.fillRect(i*32,0,27,h)}g.fillStyle='#cfd8dd';for(let x=0;x<w;x+=32)g.fillRect(x,0,3,h);for(let y=0;y<h;y+=64)g.fillRect(0,y,w,4)}},
 jordan:{bw:4,sh:4,d(g,w,h){g.fillStyle='#2f5a63';g.fillRect(0,0,w,h);for(let i=0;i<8;i++){g.fillStyle=i%2?'#3f727b':'#274d56';g.fillRect(i*32,0,28,h)}g.fillStyle='#8fa5a8';for(let y=0;y<h;y+=64)g.fillRect(0,y,w,5)}},
 sfa:{bw:5,sh:4,d(g,w,h){g.fillStyle='#b39a8c';g.fillRect(0,0,w,h);bays((g,x,y,w,h)=>{g.fillStyle='#8d7568';g.fillRect(x+12,y+10,w-24,h-18);g.fillStyle='#2b2d30';g.fillRect(x+18,y+20,w-36,h-34)})(g,w,h)}},
 travis:{bw:5,sh:4,d(g,w,h){g.fillStyle='#cfae9d';g.fillRect(0,0,w,h);for(let j=0;j<2;j++){g.fillStyle='#6a5a55';g.fillRect(0,j*h/2+40,w,50);g.fillStyle='#8f8884';g.fillRect(0,j*h/2+40,w,14)}}},
 cba:{bw:4.4,sh:4,d(g,w,h){bricks(g,w,h,'#cb8250','rgba(245,215,185,.35)');bays((g,x,y,w,h)=>{g.fillStyle='#3a2f2a';g.fillRect(x+34,y+36,w-68,h-72);g.fillStyle='#e0cdb2';g.fillRect(x+30,y+h-34,w-60,5)})(g,w,h)}},
 cbaG:{bw:5,sh:5,d(g,w,h){g.fillStyle='#6a5138';g.fillRect(0,0,w,h);for(let i=0;i<4;i++)for(let j=0;j<4;j++){g.fillStyle=['#8a6c4c','#7a5f43','#95785a','#6f563c'][(i*3+j*2)%4];g.fillRect(i*64+2,j*64+2,60,60)}}},
 archb:{bw:7,sh:13,d(g,w,h){bricks(g,w,h,'#b98a68','rgba(240,220,195,.4)');for(const x of[0,w/2]){const c=x+w/4;g.fillStyle='#8d6a50';g.beginPath();g.arc(c,96,50,Math.PI,0);g.lineTo(c+50,222);g.lineTo(c-50,222);g.fill();g.fillStyle='#5d7480';g.beginPath();g.arc(c,96,40,Math.PI,0);g.lineTo(c+40,216);g.lineTo(c-40,216);g.fill();g.strokeStyle='#d8dcd8';g.lineWidth=2;for(let k=-30;k<=30;k+=15){g.beginPath();g.moveTo(c+k,66);g.lineTo(c+k,216);g.stroke()}for(let y=96;y<216;y+=18){g.beginPath();g.moveTo(c-40,y);g.lineTo(c+40,y);g.stroke()}}}},
 srd:{bw:4.4,sh:3.8,base:'rust',bh:4.4,d(g,w,h){bricks(g,w,h,'#a4553f','rgba(240,215,195,.35)');bays((g,x,y,w,h)=>win(g,x+34,y+26,w-68,h-52,{frame:'#f1ece0',fw:7,my:4}))(g,w,h)}},
 bmaS:{bw:9,sh:13,d(g,w,h){stone(g,w,h,'#eadfc8',32,128);g.strokeStyle='#cdbb98';g.lineWidth=4;g.strokeRect(20,24,w-40,h*.5);g.strokeRect(34,38,w-68,h*.5-28);for(const x of[w*.25,w*.75]){g.fillStyle='#d8c8a6';g.beginPath();g.arc(x,h*.72,34,Math.PI,0);g.lineTo(x+34,h);g.lineTo(x-34,h);g.fill();g.fillStyle='#4a3a30';g.beginPath();g.arc(x,h*.72,26,Math.PI,0);g.lineTo(x+26,h);g.lineTo(x-26,h);g.fill()}g.fillStyle='#8f6a5c';g.fillRect(0,h-16,w,16)}},
 sez:{bw:7,sh:4.6,d(g,w,h){g.fillStyle='#f1efe9';g.fillRect(0,0,w,h);for(let j=0;j<2;j++){g.fillStyle='#2f3f4b';g.fillRect(0,j*h/2+26,w,74);g.fillStyle='#5f7a8a';g.fillRect(0,j*h/2+26,w,26);g.fillStyle='#e4e1d9';for(let x=0;x<w;x+=42)g.fillRect(x,j*h/2+26,4,74)}}},
 support:{bw:6,sh:4.4,base:'rust',bh:1.6,d(g,w,h){bricks(g,w,h,'#c9a47a','rgba(245,225,195,.4)');bays((g,x,y,w,h,i)=>{if(i){win(g,x+26,y+26,w-52,38,{frame:'#e6d9bd',fw:5,my:1,mx:4})}else{g.fillStyle='#b98f64';g.fillRect(x+8,y,10,h);g.fillRect(x+w-18,y,10,h)}})(g,w,h)}},
 shopU:{bw:4.4,sh:3.8,base:'shop',bh:4.4,d(g,w,h){bricks(g,w,h,'#c4ab8b','rgba(245,232,212,.4)');bays((g,x,y,w,h)=>win(g,x+34,y+30,w-68,h-58,{frame:'#efe6d4',fw:5}))(g,w,h)}},
 stad:{bw:6,sh:4.6,d(g,w,h){bricks(g,w,h,'#b0693f','rgba(240,210,180,.3)');bays((g,x,y,w,h,i)=>{g.fillStyle='#e0d4bd';g.fillRect(x,y+h-9,w,9);if(i){g.fillStyle='#33383c';g.fillRect(x+16,y+16,w-32,h-40);g.fillStyle='#6f8391';g.fillRect(x+16,y+16,w-32,26)}else{g.fillStyle='#e0d4bd';g.fillRect(x+w/2-7,y,14,h)}})(g,w,h)}},
 arena:{bw:4,sh:9,d(g,w,h){g.fillStyle='#8b9399';g.fillRect(0,0,w,h);for(let x=0;x<w;x+=16){g.fillStyle=x%32?'#a7afb3':'#6b757c';g.fillRect(x,0,11,h)}}},
 towerS:{bw:8.6,sh:8.6,d(g,w,h){stone(g,w,h,'#ece0c6',16,32);for(let i=0;i<4;i++){const x=i*64+20;g.fillStyle='#cdbd9a';g.fillRect(x-5,0,34,h);for(let j=0;j<4;j++){g.fillStyle='#4b5a62';g.fillRect(x,j*64+10,24,40);g.fillStyle='#d9cba9';g.fillRect(x+11,j*64+10,2,40)}}}},
 vict:{bw:3.6,sh:4.4,d(g,w,h){bricks(g,w,h,'#9c4a38','rgba(220,170,150,.3)');bays((g,x,y,w,h)=>{g.fillStyle='#d9d2bd';g.beginPath();g.arc(x+w/2,y+40,22,Math.PI,0);g.fill();win(g,x+w/2-18,y+38,36,62,{frame:'#d9d2bd',fw:4,mx:2,my:2})})(g,w,h)}},
 /* second West Campus pass: church and housing fronts (see data-prep/westcampus-fronts-2.md) */
 romLime:{bw:5,sh:4.8,d(g,w,h){stone(g,w,h,'#dccaa3',22,44);bays((g,x,y,w,h)=>{const cx=x+w/2;g.fillStyle='#ece0bf';g.beginPath();g.arc(cx,y+56,36,Math.PI,0);g.lineTo(cx+36,y+h-16);g.lineTo(cx-36,y+h-16);g.fill();g.fillStyle='#2b4258';g.beginPath();g.arc(cx,y+56,27,Math.PI,0);g.lineTo(cx+27,y+h-22);g.lineTo(cx-27,y+h-22);g.fill();g.fillStyle='#c3b087';g.fillRect(cx-1,y+30,2,h-52);g.fillRect(cx-27,y+78,54,2)})(g,w,h)}},
 gothLime:{bw:4.6,sh:6.4,d(g,w,h){stone(g,w,h,'#cdbf9f',26,52);bays((g,x,y,w,h)=>{const cx=x+w/2;g.fillStyle='#e2d7b9';g.beginPath();g.moveTo(cx-27,y+h-14);g.lineTo(cx-27,y+66);g.quadraticCurveTo(cx-27,y+30,cx,y+10);g.quadraticCurveTo(cx+27,y+30,cx+27,y+66);g.lineTo(cx+27,y+h-14);g.fill();g.fillStyle='#2b4258';g.beginPath();g.moveTo(cx-19,y+h-20);g.lineTo(cx-19,y+66);g.quadraticCurveTo(cx-19,y+38,cx,y+22);g.quadraticCurveTo(cx+19,y+38,cx+19,y+66);g.lineTo(cx+19,y+h-20);g.fill();g.fillStyle='#b9ab88';g.fillRect(cx-1,y+30,2,h-50);g.fillRect(cx-19,y+70,38,2);g.fillStyle='#a89a78';g.fillRect(x+w-5,y,5,h)})(g,w,h)}},
 buffGoth:{bw:4.4,sh:5.6,d(g,w,h){bricks(g,w,h,'#cdb48a','rgba(245,232,205,.4)');bays((g,x,y,w,h)=>{const cx=x+w/2;g.fillStyle='#e6dcc0';g.beginPath();g.moveTo(cx-24,y+h-18);g.lineTo(cx-24,y+60);g.quadraticCurveTo(cx-24,y+30,cx,y+14);g.quadraticCurveTo(cx+24,y+30,cx+24,y+60);g.lineTo(cx+24,y+h-18);g.fill();g.fillStyle='#2b4258';g.beginPath();g.moveTo(cx-17,y+h-22);g.lineTo(cx-17,y+60);g.quadraticCurveTo(cx-17,y+36,cx,y+24);g.quadraticCurveTo(cx+17,y+36,cx+17,y+60);g.lineTo(cx+17,y+h-22);g.fill();g.fillStyle='#d9ceb0';g.fillRect(cx-1,y+34,2,h-56)})(g,w,h)}},
 spanSt:{bw:5.2,sh:5.8,d(g,w,h){stone(g,w,h,'#e7dabb',30,60);g.fillStyle='rgba(140,112,70,.25)';g.fillRect(0,h/2-3,w,6);bays((g,x,y,w,h)=>{const cx=x+w/2;g.fillStyle='#d6c7a0';g.fillRect(x+6,y,10,h);g.fillRect(x+w-16,y,10,h);g.fillStyle='#d6c7a0';g.beginPath();g.arc(cx,y+58,32,Math.PI,0);g.lineTo(cx+32,y+h-22);g.lineTo(cx-32,y+h-22);g.fill();g.fillStyle='#2b4258';g.beginPath();g.arc(cx,y+58,24,Math.PI,0);g.lineTo(cx+24,y+h-28);g.lineTo(cx-24,y+h-28);g.fill();g.fillStyle='#bfae86';g.fillRect(cx-1,y+34,2,h-62)})(g,w,h)}},
 fossil:{bw:3.8,sh:6,d(g,w,h){stone(g,w,h,'#d3cab1',40,80);for(let i=0;i<60;i++){g.fillStyle=`rgba(${R()<.5?'120,105,80':'255,250,235'},.18)`;g.fillRect(R()*w,R()*h,5,2)}bays((g,x,y,w,h)=>{g.fillStyle='#2b4258';g.fillRect(x+w/2-9,y+14,18,h-34);g.fillStyle='#e4dcc6';g.fillRect(x+w/2-12,y+h-22,24,6)})(g,w,h)}},
 brickCh:{bw:4.6,sh:5.4,d(g,w,h){bricks(g,w,h,'#a45a40','rgba(240,205,180,.28)');bays((g,x,y,w,h)=>{const cx=x+w/2;g.fillStyle='#efe7d6';g.beginPath();g.arc(cx,y+54,30,Math.PI,0);g.lineTo(cx+30,y+h-20);g.lineTo(cx-30,y+h-20);g.fill();g.fillStyle='#2b4258';g.beginPath();g.arc(cx,y+54,23,Math.PI,0);g.lineTo(cx+23,y+h-24);g.lineTo(cx-23,y+h-24);g.fill();g.fillStyle='#d9cfba';g.fillRect(cx-1,y+34,2,h-58)})(g,w,h)}},
 hillelS:{bw:5.2,sh:4.2,d(g,w,h){bricks(g,w,h,'#b07b58','rgba(240,215,190,.3)');for(let j=0;j<2;j++){g.fillStyle='#d9ccaf';g.fillRect(0,j*h/2+8,w,10);g.fillStyle='#2b4258';g.fillRect(14,j*h/2+34,w-28,54);g.fillStyle='#d9ccaf';for(let x=14;x<w;x+=56)g.fillRect(x,j*h/2+34,4,54)}}},
 med:{bw:4,sh:3.3,d(g,w,h){g.fillStyle='#e4cfa9';g.fillRect(0,0,w,h);g.fillStyle='#b9683f';g.fillRect(0,0,w,8);g.fillRect(0,h/2,w,8);bays((g,x,y,w,h)=>{const cx=x+w/2;g.fillStyle='#f3ead6';g.beginPath();g.arc(cx,y+54,24,Math.PI,0);g.lineTo(cx+24,y+h-24);g.lineTo(cx-24,y+h-24);g.fill();g.fillStyle='#2b4258';g.beginPath();g.arc(cx,y+54,18,Math.PI,0);g.lineTo(cx+18,y+h-28);g.lineTo(cx-18,y+h-28);g.fill();g.fillStyle='#8a5a3a';g.fillRect(cx-24,y+h-24,48,5)})(g,w,h)}},
 terra:{bw:4.2,sh:3.2,d(g,w,h){g.fillStyle='#a8745a';g.fillRect(0,0,w,h);bays((g,x,y,w,h,i)=>{g.fillStyle=i?'#c9bfae':'#946248';g.fillRect(x,y,w,h);g.fillStyle='#2f4559';g.fillRect(x+16,y+20,w-32,h-44);g.fillStyle='#4a6579';g.fillRect(x+16,y+20,w-32,16);g.fillStyle='#efe9dc';g.fillRect(x+12,y+h-22,w-24,5)})(g,w,h)}},
 villa:{bw:3.8,sh:3.1,d(g,w,h){g.fillStyle='#ece6d8';g.fillRect(0,0,w,h);bays((g,x,y,w,h,i,j)=>{if(i){g.fillStyle='#9a5a47';g.fillRect(x,y,w,h)}g.fillStyle='#2b4056';g.fillRect(x+26,y+26,w-52,h-50);g.fillStyle='#d8d2c2';g.fillRect(x+20,y+h-22,w-40,6)})(g,w,h)}},
 curt:{bw:3.4,sh:3.4,d(g,w,h){g.fillStyle='#c8cfd1';g.fillRect(0,0,w,h);bays((g,x,y,w,h)=>{g.fillStyle='#4a6b83';g.fillRect(x+5,y+5,w-10,h*.66);g.fillStyle='#5e7f96';g.fillRect(x+5,y+5,(w-10)/2,h*.66);g.fillStyle='#dde1e1';g.fillRect(x+w/2-1,y+5,2,h*.66)})(g,w,h)}},
 quart:{bw:4.4,sh:3.2,d(g,w,h){bricks(g,w,h,'#9b5a43','rgba(235,200,185,.25)');for(let j=0;j<2;j++){g.fillStyle='#e8e1d2';g.fillRect(0,j*h/2,w,8)}bays((g,x,y,w,h)=>{g.fillStyle='#2f4559';g.fillRect(x+22,y+22,w-44,h-40);g.fillStyle='#e8e1d2';g.fillRect(x+w/2-2,y+22,4,h-40)})(g,w,h)}},
 rio21:{bw:3.7,sh:3.1,d(g,w,h){g.fillStyle='#d6d8d6';g.fillRect(0,0,w,h);bays((g,x,y,w,h,i,j)=>{g.fillStyle='#3e566b';g.fillRect(x+10,y+16,w-20,h-30);g.fillStyle='#f0f0ee';g.fillRect(x,y,8,h);g.fillStyle='#b9bdbc';g.fillRect(x+10,y+h-14,w-20,6)})(g,w,h)}},
 tudor:{bw:3.8,sh:3.6,d(g,w,h){g.fillStyle='#efe5cd';g.fillRect(0,0,w,h);g.fillStyle='#4a3426';for(let j=0;j<2;j++){g.fillRect(0,j*h/2,w,7);g.fillRect(0,j*h/2+h/2-7,w,7)}g.fillRect(0,0,6,h);g.fillRect(w/2-3,0,6,h);g.fillRect(w-6,0,6,h);bays((g,x,y,w,h)=>{g.fillRect(x+16,y+10,w-32,6);g.fillStyle='#2b4258';g.fillRect(x+26,y+28,w-52,h-58);g.fillStyle='#e8dcc0';g.fillRect(x+w/2-1,y+28,2,h-58)})(g,w,h)}},
 modH:{bw:4.4,sh:3.4,d(g,w,h){g.fillStyle='#ece9e2';g.fillRect(0,0,w,h);bays((g,x,y,w,h,i,j)=>{g.fillStyle='#2f4559';g.fillRect(x+12,y+18,w-24,h-36);g.fillStyle='#b5b8b9';g.fillRect(x+12,y+18,w-24,10);if((i+j)%2){g.fillStyle='#7d5f46';g.fillRect(x,y,8,h)}})(g,w,h)}},
 neill:{bw:4.6,sh:4.6,d(g,w,h){g.fillStyle='#e8dcc0';g.fillRect(0,0,w,h);g.fillStyle='rgba(120,100,70,.18)';for(let y=0;y<h;y+=24)g.fillRect(0,y,w,1);bays((g,x,y,w,h)=>{g.fillStyle='#4e6350';g.fillRect(x+18,y+22,14,h-44);g.fillRect(x+w-32,y+22,14,h-44);g.fillStyle='#f2eee2';g.fillRect(x+34,y+22,w-68,h-44);g.fillStyle='#2b4258';g.fillRect(x+38,y+27,w-76,h-54);g.fillStyle='#f2eee2';g.fillRect(x+38,y+h*.4,w-76,3);g.fillRect(x+w/2-1,y+27,2,h-54)})(g,w,h)}},
 /* campus-wide audit (data-prep/campus-fronts.md): Main Building, Sutton, Goldsmith, Welch, Painter, Waggener, 1950s halls, Texas Memorial Museum, SAC, buff-brick 1930s halls, 1960s-70s concrete, 1990s-2000s stone and glass */
 mainS:{bw:4.6,sh:5,d(g,w,h){stone(g,w,h,'#ece3cf',40,80);bays((g,x,y,w,h,i,j)=>{if(j)archW(g,x+w/2,y+26,24,h-40,'#d9cfb4',GL);else{g.fillStyle='#e0d6bd';g.fillRect(x+4,y,9,h);g.fillRect(x+w-13,y,9,h);win(g,x+42,y+22,w-84,h-44,{frame:'#d6cbb0',fw:5,my:4})}})(g,w,h)}},
 sutton:{bw:4.6,sh:4.4,d(g,w,h){bricks(g,w,h,'#c68a5c','rgba(240,215,185,.3)');g.fillStyle='#e8dcc0';g.fillRect(0,h/2+8,w,h/2-8);g.fillStyle='rgba(90,70,40,.18)';for(let y=h/2+8;y<h;y+=24)g.fillRect(0,y,w,1.5);g.fillStyle='#c46a45';g.fillRect(0,h/2,w,8);bays((g,x,y,w,h,i,j)=>{if(j)archW(g,x+w/2,y+20,24,h-36,'#d3c4a2',GL);else{g.fillStyle='#d9b88f';g.fillRect(x+30,y+14,w-60,h-24);win(g,x+38,y+22,w-76,h-48,{frame:'#d9b88f',fw:5,my:3})}})(g,w,h)}},
 goldS:{bw:4.6,sh:4.8,d(g,w,h){bricks(g,w,h,'#d6b88c','rgba(245,225,195,.35)');bays((g,x,y,w,h,i,j)=>{if(j){archW(g,x+w/2,y+14,26,h-26,'#eadfc6','#33424d',1)}else{win(g,x+40,y+20,w-80,h-40,{frame:'#eadfc6',fw:7,mx:2,my:4});g.fillStyle='#eadfc6';g.fillRect(x+30,y+h-12,w-60,6)}})(g,w,h)}},
 welchS:{bw:4.4,sh:4.6,d(g,w,h){bricks(g,w,h,'#d3b684','rgba(245,225,195,.35)');bays((g,x,y,w,h,i,j)=>{if(j){archW(g,x+w/2,y+14,34,h-28,'#e6dcc0','#2e3a44',1)}else{win(g,x+26,y+24,(w-52)/2-6,h-44,{frame:'#e6dcc0',fw:5,mx:1,my:3});win(g,x+w/2+6,y+24,(w-52)/2-6,h-44,{frame:'#e6dcc0',fw:5,mx:1,my:3})}})(g,w,h)}},
 paintS:{bw:4.2,sh:4.4,d(g,w,h){bricks(g,w,h,'#c9a070','rgba(245,225,195,.35)');g.fillStyle='#e4d6b4';for(let y=0;y<h;y+=32){const k=y/32%2?14:22;g.fillRect(0,y,k,30);g.fillRect(w-k,y,k,30)}bays((g,x,y,w,h)=>win(g,x+36,y+22,w-72,h-46,{frame:'#e4d6b4',fw:6,mx:3,my:4}))(g,w,h)}},
 wagS:{bw:4.4,sh:4.2,d(g,w,h){bricks(g,w,h,'#d2b283','rgba(245,225,195,.35)');bays((g,x,y,w,h)=>{win(g,x+36,y+40,w-72,h-60,{frame:'#e6dac0',fw:6,mx:2,my:4});g.fillStyle='#e6dac0';g.beginPath();g.arc(x+w/2,y+20,13,0,TAU);g.fill();g.strokeStyle='#a9552f';g.lineWidth=3;g.beginPath();g.arc(x+w/2,y+20,9,0,TAU);g.stroke()})(g,w,h)}},
 parS:{bw:4,sh:3.9,d(g,w,h){bricks(g,w,h,'#c7aa82','rgba(245,228,200,.35)');bays((g,x,y,w,h)=>{win(g,x+16,y+22,(w-44)/2,h-52,{frame:'#e4dcc6',fw:4,mx:1,my:3});win(g,x+w/2+6,y+22,(w-44)/2,h-52,{frame:'#e4dcc6',fw:4,mx:1,my:3});g.fillStyle='#e4dcc6';g.fillRect(x,y+h-16,w,8)})(g,w,h)}},
 mid50:{bw:4.2,sh:4.1,d(g,w,h){stone(g,w,h,'#e8dfc9',48,96);bays((g,x,y,w,h)=>{win(g,x+28,y+24,w-56,h-62,{frame:'#cfc5ad',fw:4,mx:2,my:3});g.fillStyle='#d2c8b0';g.fillRect(x+28,y+h-32,w-56,16)})(g,w,h)}},
 tmmS:{bw:4.4,sh:5.6,d(g,w,h){stone(g,w,h,'#eadfc8',48,96);bays((g,x,y,w,h)=>{g.fillStyle='#f2ead6';g.fillRect(x,y,12,h);g.fillStyle='rgba(90,70,40,.22)';g.fillRect(x+12,y,3,h);win(g,x+50,y+16,w-100,h-44,{frame:'#d6cbb0',fw:4,mx:1,my:5});g.fillStyle='#a9a79f';g.fillRect(x+36,y+h-24,w-72,10)})(g,w,h)}},
 sacS:{bw:4.6,sh:4.6,d(g,w,h){stone(g,w,h,'#e4d5b2',64,128);bays((g,x,y,w,h)=>{win(g,x+22,y+24,w-44,h-52,{frame:'#d4c29a',fw:6,mx:3,my:3});g.fillStyle='#c9b88f';g.fillRect(x,y+h-12,w,8)})(g,w,h)}},
 buffB:{bw:4.2,sh:3.9,d(g,w,h){bricks(g,w,h,'#d8bb8e','rgba(245,228,200,.35)');bays((g,x,y,w,h)=>{win(g,x+34,y+28,w-68,h-54,{frame:'#e9dfc4',fw:6,mx:2,my:4});g.fillStyle='#e9dfc4';g.fillRect(x+26,y+14,w-52,8)})(g,w,h)}},
 brut:{bw:4.4,sh:3.9,d(g,w,h){stone(g,w,h,'#d7cfbd',64,128);g.fillStyle='rgba(90,80,60,.14)';for(let y=0;y<h;y+=12)g.fillRect(0,y,w,1);bays((g,x,y,w,h)=>{win(g,x+24,y+22,22,h-46,{frame:'#c6bda9',fw:3,mx:1,my:5,sill:false});win(g,x+w-46,y+22,22,h-46,{frame:'#c6bda9',fw:3,mx:1,my:5,sill:false})})(g,w,h)}},
 ltglass:{bw:4.6,sh:4.3,d(g,w,h){stone(g,w,h,'#e1d7c2',128,128);bays((g,x,y,w,h)=>win(g,x+8,y+30,w-16,h-62,{frame:'#bdb39d',fw:4,mx:4,my:2,sill:false}))(g,w,h)}},
};
const archW=(g,cx,y,hw,h,fr,gl,mx=2)=>{g.fillStyle=fr;g.beginPath();g.arc(cx,y+hw+5,hw+5,Math.PI,0);g.lineTo(cx+hw+5,y+h+3);g.lineTo(cx-hw-5,y+h+3);g.fill();g.fillStyle=gl;g.beginPath();g.arc(cx,y+hw+5,hw,Math.PI,0);g.lineTo(cx+hw,y+h);g.lineTo(cx-hw,y+h);g.fill();g.fillStyle='#cdd6d2';for(let i=1;i<mx;i++)g.fillRect(cx-hw+2*hw*i/mx-1,y+5,2,h-5)};
const mats={};for(const k in S)mats[k]=new T.MeshLambertMaterial({map:rep(canvas(256,256,S[k].d)),vertexColors:true});
mats.r=new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide});
mats.roof=new T.MeshLambertMaterial({vertexColors:true,map:rep(canvas(128,128,(g,w,h)=>{g.fillStyle='#fff';g.fillRect(0,0,w,h);for(let i=0;i<500;i++){g.fillStyle=`rgba(40,35,30,${R()*.09})`;g.fillRect(R()*w,R()*h,3,3)}g.fillStyle='rgba(60,55,45,.12)';g.fillRect(0,0,w,2);g.fillRect(0,0,2,h)}))});
mats.metalRoof=new T.MeshLambertMaterial({vertexColors:true,map:rep(canvas(128,128,(g,w,h)=>{
 g.fillStyle='#eeefed';g.fillRect(0,0,w,h);
 for(let x=0;x<w;x+=16){
  g.fillStyle='#babdbd';g.fillRect(x,0,2,h);
  g.fillStyle='#fafbf8';g.fillRect(x+2,0,1,h);
 }
}))});
const STY={};for(const[k,v]of Object.entries({cret:'MAI PAR CAL HRH MEZ BEN BAT GOL SUT WMB UNB',brick:'GAR WAG PHR GEA GRE WCH GEB BIO WEL PAI SEA',arch:'BTL',fins:'PMA',beige:'ECJ CPE BUR TNH SRH ART WIN',bel:'BEL',pinkstrip:'ETC JGB',pink:'PAT',strip:'ASE RLP SZB',cba:'CBA',tan:'BME WCP POB MRH DFA',orange:'GSB',pcl:'PCL',eer:'EER',gdc:'GDC NHB',dark:'RRH',blank:'HRC LBJ TMM',fac:'FAC',square:'MBB CMA UTC',bmaS:'BMA',archb:'AHG',conc:'CMB',vict:'LTH',jester:'JES',arena:'MOODY'}))for(const c of v.split(' '))STY[c]=k;
for(const[k,v]of Object.entries({mainS:'MAI',sutton:'SUT',goldS:'GOL',welchS:'WEL',paintS:'PAI',wagS:'WAG',parS:'PAR CAL',mid50:'BEN BAT MEZ HRH WMB',tmmS:'TMM',sacS:'WCP',buffB:'GEA GEB WCH BIO PHR',brut:'BUR CMA CMB UTC SRH WIN ART TNH',ltglass:'POB DFA MRH BME'}))for(const c of v.split(' '))STY[c]=k;
const NSTY=[[/Jester (East|West)/,'jester'],[/Garage|Parking/,'garage'],[/Gary L. Thomas/,'glt'],[/Engineering Discovery/,'glt'],[/Health |Dell Seton|Rowing/,'glass'],[/Moffett|Neural|Conference|Museum/,'square'],[/Dormitory|Residence|Hall$|Duren|Kinsolving|Hill|Gordon-White|Schoch|Rapoport|Littlefield Carriage/,'tan'],[/Hogg Memorial/,'blank'],[/Seay|Student Services|Executive Education/,'tan'],[/Dobie Twenty/,'dobie'],[/South End|Red McCombs|Moncrief|Stadium|Bellmont/,'stad'],[/Church|Chapel|Presbyterian|Methodist|Baptist/,'blank'],[/Swimming|Recreational|Fieldhouse|Alumni|Cowboys/,'tan'],[/Dealey/,'square'],[/Chilling|Power Plant|Cooling/,'redbrick']];
const GREEK=/\b(Alpha|Beta|Gamma|Delta|Zeta|Theta|Kappa|Lambda|Sigma|Phi|Chi|Psi|Omega|Tau|Epsilon|Fraternity|Sorority)\b/,APT={'Orange Tree Condominiums':'orangeTree','The Castilian':'castil','Moontower':'whiteP','Skyloft Austin':'skyl','Inspire on 22nd':'whiteP','Ion Austin':'ionW','The Callaway House Austin':'callr','The Standard':'stdBW','The Mark Austin':'whiteP','Union on 24th':'unionT','Rise at West Campus':'whiteP','Twenty Two 15':'whiteP','Villas on Nueces':'whiteP','Villas on Rio':'whiteP','21 Rio':'whiteP','2400 Nueces':'redw','The Nine at West Campus':'whiteP','Block on 25th East':'modB','GrandMarc Austin':'modB','Rambler':'modA','Crest at Pearl':'modB','Cambridge Tower':'cast','Union on San Antonio':'modB','The Nine at Rio':'modA','Signature 1909':'modC','Block on 25th East':'modB','Block on 25th West':'modB','The Linden':'hirise'};
/* second pass: per-building fronts for churches, co-ops, newer towers and chapter houses (names from campus.json / OSM; styles are described in data-prep/westcampus-fronts-2.md) */
const CHL=[[/^University United Methodist Church$/,'romLime'],[/^University United Methodist Church Early/,'redbrick'],[/^University Christian Church$/,'fossil'],[/^Saint Austin Catholic Church$/,'buffGoth'],[/^All Saints' Episcopal Church$/,'gothLime'],[/^University Presbyterian Church$/,'brickCh'],[/^Texas Hillel/,'hillelS'],[/^Congregational Church of Austin$/,'buffGoth'],[/^Church of Scientology/,'stateL'],[/^University Catholic Center$/,'med'],[/^University Avenue Church of Christ$/,'brick'],[/^St\. Martin's/,'redbrick'],[/^The Church of Jesus Christ/,'brick'],[/^Shelton Chapel$/,'tan'],[/^Intervarsity Christian/,'tan'],[/^Chabad House$/,'stucco'],
 [/^Kenney.Lomax House$/,'vict'],[/^Neill.Cochran/,'neill'],[/^The Quarters (Sterling|Grayson) House$/,'quart'],[/^(Villas on (Rio|Nueces|24th))$/,'villa'],[/^(Torre Student Living|Signature 1909|Nueces House)$/,'terra'],[/^(Pointe on Rio|GrandMarc Austin|Crest at Pearl)$/,'med'],[/^21 Rio$/,'rio21'],[/^Union on San Antonio$/,'curt'],
 [/^(Alpha Chi Omega|Delta Delta Delta|Kappa Alpha Theta|Pi Beta Phi|Alpha Delta Pi)$/,'med'],[/^(Alpha Xi Delta|Kappa Kappa Gamma|Delta Gamma)$/,'greekW'],[/^(Kappa Sigma|Phi Gamma Delta|Sigma Phi Epsilon|Delta Tau Delta)$/,'tudor'],[/^(Alpha Epsilon Phi|Kappa Delta|Alpha Phi|Beta Upsilon Chi|Delta Sigma Phi|Delta Upsilon)$/,'modH'],[/^(Kappa Alpha Order|Phi Kappa Psi|Pi Kappa Alpha|Sigma Alpha Mu|Theta Chi|Phi Kappa Sigma)$/,'greek']];
/* lidar roofs of these churches include the spire or the whole tower mass; cap the walls at nave height so 38c can build the real roofs and towers */
const CHFIX=[[/^University Christian Church$/,15],[/^Saint Austin Catholic Church$/,14],[/^St\. Martin's/,14]];
function fixCh(b){for(const[r,h]of CHFIX)if(r.test(b.name||'')&&!b.fixedCh){b.fixedCh=1;b.roof=b.mid+h;b.top=b.roof;b.tiers=[];b.tiles=[]}}
function chStyle(b){for(const[r,s]of CHL)if(r.test(b.name||''))return s;return null}
function styleOf(b){if(b.forceSt)return b.forceSt;{fixCh(b);const c2=chStyle(b);if(c2)return c2}if(/Bob Bullock|State History Museum/.test(b.name))return'granite';if(/George H\.W\. Bush/.test(b.name))return'bush';if(/Barbara Jordan/.test(b.name))return'jordan';if(/Stephen F/.test(b.name))return'sfa';if(/Travis Building/.test(b.name))return'travis';if(b.name==='Victory Lap')return'vlap';if(/Scottish Rite Dorm/.test(b.name))return'srd';if(/State Office|Travis Building|Stephen F|Lyndon B\. Johnson Building|Clements|Johnson State|Law Center|Employees Retirement|State Library/.test(b.name))return'state';if(b.cx>-110&&b.cx<330&&b.cz>560&&b.top-b.mid>18&&!/Garage/.test(b.name))return'state';if(b.name==='South End Zone')return'sez';if(GREEK.test(b.name))return Math.abs(b.cx|0)%2?'greek':'greekW';if(APT[b.name])return APT[b.name];if(/^Yugo/.test(b.name))return'modA';if(/Quarters/.test(b.name))return'modB';if(STY[b.code])return STY[b.code];for(const[r,s]of NSTY)if(r.test(b.name))return s;const h=b.top-b.mid,a=areaOf(b.poly);if(h>32)return['whiteP','skyl','hirise','whiteP'][Math.abs(b.cx|0)%4];if(h>11)return b.cx<-250?['modA','modB','apt','modC'][Math.abs(b.cz|0)%4]:['apt','tan','redbrick','apt'][Math.abs(b.cz|0)%4];if(b.cx>-330&&b.cx<-225&&a<1500)return'shopU';if(b.cx>-215&&b.cx<900&&b.cz>-560&&b.cz<520)return a<160?'support':'tan';return a<450?'stucco':['tan','redbrick','stucco'][Math.abs(b.cx|0)%3]}
const fillR=(G,rings,y,col,down,uv)=>{const v=rings.map(r=>r.map(p=>new T.Vector2(p[0],p[1]))),all=rings.flat();let f;try{f=T.ShapeUtils.triangulateShape(v[0],v.slice(1))}catch{return}
  for(const t of f){const[a,b,c]=t.map(i=>all[i]);if(!a||!b||!c)continue;const A=[a[0],y,a[1]],B=[b[0],y,b[1]],D=[c[0],y,c[1]],w=p=>uv?[p[0]/6,p[1]/6]:[0,0];if(down)G.tri(A,B,D,[0,-1,0],col,w(a),w(b),w(c));else G.tri(A,D,B,UP,col,w(a),w(c),w(b))}};
function inset(poly,d){const n=poly.length,out=[],N=poly.map((p,i)=>{const q=poly[(i+1)%n],L=Math.hypot(q[0]-p[0],q[1]-p[1])||1;return[(q[1]-p[1])/L,-(q[0]-p[0])/L]});
  for(let i=0;i<n;i++){const a=N[(i+n-1)%n],b=N[i],k=1+a[0]*b[0]+a[1]*b[1];if(k<.25)return null;out.push([poly[i][0]-(a[0]+b[0])/k*d,poly[i][1]-(a[1]+b[1])/k*d])}
  for(let i=0;i<n;i++){const p=poly[i],q=poly[(i+1)%n],r=out[i],s=out[(i+1)%n];if((q[0]-p[0])*(s[0]-r[0])+(q[1]-p[1])*(s[1]-r[1])<0)return null}
  return out}
/* walls: storeys counted down from the top so windows line up at the roof, bays rounded to the wall */
function walls(poly,y0,y1,st,col=WH,pickSt){if(y1-y0<.05)return;const n=poly.length;
  for(let i=0;i<n;i++){const a=poly[i],b=poly[(i+1)%n],dx=b[0]-a[0],dz=b[1]-a[1],L=Math.hypot(dx,dz);if(L<.05)continue;const s=pickSt?pickSt((a[0]+b[0])/2,(a[1]+b[1])/2,L):st,Q=S[s];
    const u=s==='r'?0:L<2.2?0:Math.max(1,Math.round(L/Q.bw))/2,v=Q?(y1-y0)/(Q.sh*2):0;
    cell(s,a[0],a[1]).quad([a[0],y0,a[1]],[a[0],y1,a[1]],[b[0],y1,b[1]],[b[0],y0,b[1]],[dz/L,0,-dx/L],col,u?0:.01,u||.03,1-v,1)}}
const roofC=(b,k=1)=>{if(b.roofColor)return C(b.roofColor).lerp(C('#e6dfd0'),.12).multiplyScalar(k);const c=C(b.col),g=(c.r+c.g+c.b)/3;return c.lerp(new T.Color(g,g*.97,g*.91),.55).lerp(C('#d8d1c3'),.35).multiplyScalar(k)};
const CLAY=['#b0563f','#a84f3b','#b9604a'].map(C),LS=C('#ecdfc3'),LD=C('#d9c8a5'),EAVE=C('#5a3d2a');
const slab=(poly,d,y,h,col)=>{const o=inset(poly,-d)||poly;walls(o,y,y+h,'r',col);fillR(cell('r',poly[0][0],poly[0][1]),[o],y+h,col);fillR(cell('r',poly[0][0],poly[0][1]),[o],y,col,true)};
const OVER={GDC:['#efe9dc',2.6],NHB:['#e8e4da',2.2],HRC:['#e9dfc8',1.6],SEA:['#a9552f',2.2],BMA:['#a9552f',2.4]};
const BELB=blds.find(b=>b.code==='BEL');if(BELB){BELB.tiers=[];BELB.tiles=[];BELB.roof=BELB.mid+27;BELB.top=BELB.roof}for(const b of blds){if(b.name==='South End Zone'){b.roof=b.mid+27;b.tiers=[];b.top=b.roof}else if(!b.code&&!b.name&&((Math.hypot(b.cx-591,b.cz-350)<12)||(Math.hypot(b.cx-712,b.cz-362)<12))){b.roof=b.mid+21;b.top=b.roof;b.forceSt='sez'}else if(!b.code&&!b.name&&Math.hypot(b.cx-762,b.cz-278)<14){b.forceSt='bel';b.roof=b.mid+14;b.tiers=[];b.tiles=[];b.top=b.roof}else if(/Caven Clark|Support Building|Fieldhouse/.test(b.name))b.forceSt='support'}
let Q0=null;
const RAMPS=DKR_RAMP_TOWERS.map(({x,z})=>[x,z]);
const WCN_PTS=[[-490.7,-100.3],[-545.9,-567.1],[-570.9,118.2],[-415.1,85.8],[-511.4,120.6],[-513.4,73.5],[-634,-281],[-646.1,-604.1],[-664.2,-606.2],[-882.27,-399.45],[-530.2,-849.4],[-588.33,-896],[-505.56,-787],[-244,-922],[-467.2,-1013.4],[-627.1,-1231.3],[-422.7,-997.25],[-390.93,-957.45],[-744.3,-1244],[-782.8,-1264.9],[-796.9,-1268.9],[-688.3,-1210.4],[-708.7,-1221.7],[-761.6,-1247],[-827.1,-259],[-1130,-305],[-1149,-327.1],[-1133,-350],[-1112,-491],[-1133,-364],[-1140,-290],[-1197,-300.5],[-1062,-446],[-1076,-303],[-922,-281],[-793.8,12.5],[-488,-133],[-470.85,-134.25],[-490,-149],[-779.8,-3.6],[-1108,-432],[-927.1,-146.3],[-918.9,-102.8],[-552,76],[-546.55,53.55],[-265,-815],[-828,-394],[-395,-516],[-451.7,-604.2],[-424.3,-597.5],[-520,-630],[-536.5,-737.2],[-469.6,-984.4],[-358.2,-739.4],[-360.4,-780.8],[-585.2,-259.4],[-382.3,-136.8],[-416.7,-844.55],[-978.3,-438.55],[-1003.7,-139.6],[-1002,-156.6],[-770,-266],[-861,-332],[-454,-238],[-294,-517],[-814,-467],[-845,-270],[-444,-699],[-359,-682],[-593,-686],[-725,-561],[-953,-551],[-912,-568],[-228,-458]];
for(let i=0;i<blds.length;i++){
  if(i%96===0&&loading?.frameDue())await loading.phase(54+7*i/blds.length,'Building campus and terrain…');
  const b=blds[i];if(b.kind==='guad-2828-retail')continue;if(Z1>1400&&/^(Texas State Capitol|Capitol Exten)/.test(b.name))continue;if(b.code==='DKR'||b.code==='MOODY'||b.code==='GRE'||b.name==='The Diner at Victory Lap'||/^Saint Austin Catholic (School|Church)$/.test(b.name)||WCN_PTS.some(p=>insideP(b.poly,p[0],p[1]))||WC_CUSTOM_SHELLS.has(b.name)||(b.name&&WCS_NAMES.test(b.name))||(b.house&&b.gname&&GREEK_NEW.has(b.gname))||(!b.code&&RAMPS.some(p=>Math.hypot(p[0]-b.cx,p[1]-b.cz)<10)&&areaOf(b.poly)<500))continue;
  const metalRoof=b.kind==='metal-outbuilding',outbuilding=metalRoof||b.kind==='outbuilding';
  const saloon=b.name==='Mockingbird Saloon';
  const plainWalls=saloon||outbuilding||b.kind==='ino-restaurant'||b.kind==='guad-retail';
  const st=plainWalls?'r':styleOf(b),Q=S[st];b.st=st;
  let tint=plainWalls?C(b.col):WH;if(['stucco','apt','tan','redbrick','hirise'].includes(st)&&!b.code)tint=C('#ffffff').lerp(C(b.col),.28).multiplyScalar(1.08);
  if(b.name==='Chabad House')tint=C('#f0d6a9');
  const whole=b.tiles.length===1&&Math.abs(areaOf(b.tiles[0].ov[0]))>areaOf(b.poly)*.92&&!b.tiers.length,top=whole?b.tiles[0].e:b.roof;
  if(b.name==='The Castilian'||b.name==='The Standard')Q0=b.name==='The Castilian'?'castP':'black';else Q0=null;const yb=Q0?Math.min(top,b.mid+14):Q?.base?Math.min(top,b.mid+Q.bh):-1;
  for(const r of[b.poly,...b.holes]){if(Q0){walls(r,b.base,yb,Q0);walls(r,yb,top,st,tint)}else if(Q?.base){walls(r,b.base,yb,Q.base,st==='brick'||st==='cret'?WH:tint);walls(r,yb,top,st,tint)}else walls(r,b.base,top,st,tint,b.code==='PCL'?(x,z,L)=>L>48?'pcl':'conc':
    b.name==='Orange Tree Condominiums'?(x,z)=>Math.floor((x+z)/9)%3===0?'orangeTreeStone':'orangeTree':null)}
  if(!Q0&&Q?.base&&top>yb+1){const o=inset(b.poly,-.22);if(o)walls(o,yb-.2,yb+.25,'r',LD)}
  const G=cell('r',b.cx,b.cz);
  if(!whole){fillR(cell(metalRoof?'metalRoof':'roof',b.cx,b.cz),[b.poly,...b.holes],top,saloon?C('#777672'):roofC(b),false,true);
    /* parapet */if(areaOf(b.poly)>200&&!OVER[b.code]){const o=inset(b.poly,-.12),pc=st==='cret'||st==='brick'||st==='square'?LD:C(b.col).lerp(C('#e2d8c4'),.5);if(o)walls(o,top-.35,top+.55,'r',pc)}}
  let upper=b.tiers.at(-1);
  const inT=(x,z)=>upper&&upper!==b.tiers[0]&&upper.s.some(s=>{const p=s[0];for(let i=0;i<p.length;i++){const q=p[(i+1)%p.length];if(segDist(x,z,[p[i][0],p[i][1],q[0],q[1]])[0]<3.2)return true}return false});
  for(const t of b.tiers)for(const s of t.s){const a=areaOf(s[0]),small=a<120&&t.y1-t.y0<6,ws=small?'r':st;
    const pk=b.code==='EER'?(x,z)=>inT(x,z)?(z>b.cz+42&&Math.abs(x-b.cx)<26?'eerS':'eer'):'atrium':null;
    for(const r of s)walls(r,t.y0,t.y1,ws,small?C('#cfc6b6'):tint,pk);fillR(cell('roof',b.cx,b.cz),s,t.y1,saloon?C('#deddd5'):roofC(b,1.08),false,true);
    if(!small){const o=inset(s[0],-.12);if(o)walls(o,t.y1-.3,t.y1+.5,'r',C(saloon?'#d4d2ca':'#ded3bd'))}}
  for(const t of b.tiles){const c=b.roofColor?roofC(b):CLAY[Math.abs(b.cx|0)%3],o=t.ov[0],cc=cell('tile',b.cx,b.cz);
    if(t.e>top+.4){const w=inset(o,1)||o;walls(w,top,t.e,st,tint)}
    /* sloped skirt */const rings=[...t.ov,...t.inn.map(s=>s[0])],v=rings.map(r=>r.map(p=>new T.Vector2(p[0],p[1]))),all=rings.flat(),nO=t.ov.flat().length;let f=[];try{f=T.ShapeUtils.triangulateShape(v[0],v.slice(1))}catch{}
    for(const q of f){const P=q.map(i=>all[i]&&[all[i][0],i<nO?t.e:t.e+t.rise,all[i][1]]);if(P.some(p=>!p))continue;let[A,B,D]=P;let nx=(B[1]-A[1])*(D[2]-A[2])-(B[2]-A[2])*(D[1]-A[1]),ny=(B[2]-A[2])*(D[0]-A[0])-(B[0]-A[0])*(D[2]-A[2]),nz=(B[0]-A[0])*(D[1]-A[1])-(B[1]-A[1])*(D[0]-A[0]);const L=Math.hypot(nx,ny,nz);if(L<1e-6)continue;if(ny<0){[B,D]=[D,B];nx=-nx;ny=-ny;nz=-nz}
      const uu=p=>[p[0]/1.6,p[2]/1.6];cc.tri(A,B,D,[nx/L,ny/L,nz/L],c,uu(A),uu(B),uu(D))}
    for(const s of t.inn)fillR(cc,s,t.e+t.rise,c);
    walls(o,t.e-.45,t.e+.02,'r',EAVE);fillR(G,[o],t.e-.45,EAVE,true)}
  if(OVER[b.code]){const[c,d]=OVER[b.code],tp=b.tiers.at(-1);if(false){const o=inset(b.poly,-d);if(o){walls(o,top-6,top,'pcl');fillR(G,[o],top,C('#e9e3d4'));fillR(G,[o],top-6,C('#b9b09c'),true)}}else if(tp&&areaOf(tp.s[0][0])>areaOf(b.poly)*.35)for(const s of tp.s)slab(s[0],d,tp.y1,.8,C(c));else slab(b.poly,d,top,.8,C(c))}
}
mats.tile=new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide,map:rep(canvas(64,64,(g,w,h)=>{g.fillStyle='#fff';g.fillRect(0,0,w,h);g.fillStyle='rgba(60,15,0,.22)';for(let x=0;x<w;x+=16)g.fillRect(x,0,4,h);for(let y=0;y<h;y+=32)g.fillRect(0,y,w,3)}))});
function box(G,x,y,z,w,h,d,col,rot=0){const c=Math.cos(rot),s=Math.sin(rot),P=(u,v,q)=>[x+u*c-q*s,y+v,z+u*s+q*c],W=w/2,D=d/2;
  const q=[[-W,-D],[W,-D],[W,D],[-W,D]];for(let i=0;i<4;i++){const a=q[i],b=q[(i+1)%4],A=P(a[0],0,a[1]),B=P(b[0],0,b[1]),L=Math.hypot(B[0]-A[0],B[2]-A[2]);G.quad(A,P(a[0],h,a[1]),P(b[0],h,b[1]),B,[(B[2]-A[2])/L,0,-(B[0]-A[0])/L],col)}
  G.quad(P(-W,h,-D),P(-W,h,D),P(W,h,D),P(W,h,-D),UP,col)}
function cyl(G,x,y,z,r0,r1,h,col,n=10){for(let i=0;i<n;i++){const a=i/n*TAU,b=(i+1)/n*TAU,m=(a+b)/2,p=(t,r,q)=>[x+Math.cos(t)*r,q,z+Math.sin(t)*r];G.quad(p(b,r0,y),p(b,r1,y+h),p(a,r1,y+h),p(a,r0,y),[Math.cos(m),.1,Math.sin(m)],col)}if(r1>.05){for(let i=0;i<n;i++){const a=i/n*TAU,b=(i+1)/n*TAU;G.tri([x,y+h,z],[x+Math.cos(b)*r1,y+h,z+Math.sin(b)*r1],[x+Math.cos(a)*r1,y+h,z+Math.sin(a)*r1],UP,col)}}}
/* the Tower at its surveyed position: 307 ft */
const TX=2.6,TZ=-17.4,TR=.075,TG=(blds.find(b=>b.code==='MAI')||{mid:34.3}).mid,TB=TG+17.7;
{const G=cell('r',TX,TZ),sq=(w,d=w)=>[[-w,-d],[w,-d],[w,d],[-w,d]].map(([u,v])=>[TX+u*Math.cos(TR)-v*Math.sin(TR),TZ+u*Math.sin(TR)+v*Math.cos(TR)]),at=(u,v)=>[TX+u*Math.cos(TR)-v*Math.sin(TR),TZ+u*Math.sin(TR)+v*Math.cos(TR)];
 const y=h=>TG+h;
 walls(sq(11.2),TB,y(30),'blank');fillR(G,[sq(11.2)],y(30),LD);
 walls(sq(9.2),y(28),y(66),'towerS');for(const s of[-1,1])for(const t of[-1,1]){const c=at(s*8.7,t*8.7);box(G,c[0],y(28),c[1],2.6,39.5,2.6,LS,TR)}
 walls(sq(10),y(66),y(68.2),'r',LD);fillR(G,[sq(10)],y(68.2),LD);
 walls(sq(8.6),y(68.2),y(71.5),'r',LS);fillR(G,[sq(8.6)],y(71.5),LD);walls(sq(9.1),y(71),y(71.6),'r',LD);
 walls(sq(6.4),y(71.5),y(80),'r',LS);for(const s of[-1,1])for(const t of[-1,1]){const c=at(s*6.2,t*6.2);box(G,c[0],y(71.5),c[1],2,8.8,2,LD,TR)}
 walls(sq(7.1),y(80),y(80.9),'r',LD);fillR(G,[sq(7.1)],y(80.9),LD);
 for(let i=0;i<12;i++){const a=i/12*TAU+TR,c=[TX+Math.cos(a)*4.9,TZ+Math.sin(a)*4.9];cyl(G,c[0],y(80.9),c[1],.5,.45,7,LS,7)}
 cyl(G,TX,y(80.9),TZ,2.8,2.8,7,C('#8f8063'),10);cyl(G,TX,y(87.9),TZ,5.7,5.7,1.3,LS,16);cyl(G,TX,y(89.2),TZ,5,4.2,1.6,LD,16);cyl(G,TX,y(90.8),TZ,4.2,0,2.8,C('#c9b68d'),16);
 for(let i=0;i<4;i++){const tex=canvas(128,128,g=>{g.fillStyle='#f7f0dd';g.beginPath();g.arc(64,64,60,0,TAU);g.fill();g.lineWidth=8;g.strokeStyle='#b8912f';g.stroke();g.strokeStyle='#15233f';g.lineWidth=4;for(let k=0;k<12;k++){const t=k/12*TAU;g.beginPath();g.moveTo(64+Math.sin(t)*44,64-Math.cos(t)*44);g.lineTo(64+Math.sin(t)*54,64-Math.cos(t)*54);g.stroke()}g.lineWidth=7;g.beginPath();g.moveTo(64,64);g.lineTo(40,50);g.stroke();g.lineWidth=5;g.beginPath();g.moveTo(64,64);g.lineTo(64,20);g.stroke()});
  const m=new T.Mesh(new T.CircleGeometry(2.24,28),new T.MeshLambertMaterial({map:tex,transparent:true}));const t=i*Math.PI/2-TR;m.position.set(TX+Math.sin(t)*6.5,y(75.8),TZ+Math.cos(t)*6.5);m.rotation.y=t;scene.add(m)}
}
/* bridge sides and rails */
{const G=new Geo();for(const w of decks)for(let i=0;w!==sanJacAccess&&i+1<w.p.length;i++){const a=w.p[i],b=w.p[i+1],L=Math.hypot(b[0]-a[0],b[1]-a[1]),n=Math.max(1,Math.ceil(L/3)),rot=Math.atan2(b[1]-a[1],b[0]-a[0]),nx=-(b[1]-a[1])/L,nz=(b[0]-a[0])/L;for(let k=0;k<n;k++){const t=(k+.5)/n,x=lerp(a[0],b[0],t),z=lerp(a[1],b[1],t),y=lerp(w.deck[i],w.deck[i+1],t);box(G,x,y-.8,z,L/n+.05,.82,w.w+.5,C('#cfc3a8'),rot);for(const e of[-1,1])box(G,x+nx*e*(w.w/2+.15),y,z+nz*e*(w.w/2+.15),L/n+.05,1.05,.18,C('#d9cdb4'),rot)}}
 if(G.p.length){const m=new T.Mesh(G.build(),mats.r);m.castShadow=m.receiveShadow=true;scene.add(m)}}
/* painted fronts on real walls: nearest wall to a point, sized to that wall */
const segOf=(b,x,z)=>{let best=null,m=1e9;const p=b.poly;for(let i=0;i<p.length;i++){const q=p[(i+1)%p.length],L=Math.hypot(q[0]-p[i][0],q[1]-p[i][1]);if(L<3)continue;const[d,ex,ez]=segDist(x,z,[p[i][0],p[i][1],q[0],q[1]]);if(d<m){m=d;best={a:p[i],b:q,L,px:x-ex,pz:z-ez,n:[(q[1]-p[i][1])/L,-(q[0]-p[i][0])/L]}}}return best};
function front(code,x,z,y0,y1,w,tex){const b=blds.find(b=>b.code===code);if(!b)return;const s=segOf(b,x,z);w=w||s.L;const ux=(s.b[0]-s.a[0])/s.L,uz=(s.b[1]-s.a[1])/s.L,cx=(s.a[0]+s.b[0])/2+s.n[0]*.35,cz=(s.a[1]+s.b[1])/2+s.n[1]*.35,G=new Geo(),e=w/2;G.quad([cx-ux*e,y0,cz-uz*e],[cx-ux*e,y1,cz-uz*e],[cx+ux*e,y1,cz+uz*e],[cx+ux*e,y0,cz+uz*e],[s.n[0],0,s.n[1]],WH,1,0,0,1);const m=new T.Mesh(G.build(),new T.MeshLambertMaterial({map:tex,side:T.DoubleSide}));m.receiveShadow=true;scene.add(m)}
const archDoor=(g,cx,base,w,h,col='#3a2f28')=>{g.fillStyle='#d8c8a2';g.beginPath();g.arc(cx,base-h+w/2,w/2+8,Math.PI,0);g.lineTo(cx+w/2+8,base);g.lineTo(cx-w/2-8,base);g.fill();g.fillStyle=col;g.beginPath();g.arc(cx,base-h+w/2,w/2,Math.PI,0);g.lineTo(cx+w/2,base);g.lineTo(cx-w/2,base);g.fill()};
{const m=blds.find(b=>b.code==='MAI');if(m)front('MAI',0,44,m.mid-.3,m.mid+22,38,canvas(1024,600,(g,w,h)=>{stone(g,w,h,'#ebdfc3',24,64);
  g.fillStyle='#e0d1ae';g.fillRect(0,400,w,200);g.fillStyle='rgba(95,72,40,.4)';for(let y=400;y<600;y+=22)g.fillRect(0,y,w,2);for(const x of[300,512,724])archDoor(g,x,600,120,165);for(const x of[110,914])win(g,x-28,480,56,80,{});
  g.fillStyle='#d6c69e';g.fillRect(0,388,w,14);for(let i=0;i<7;i++){const x=146+i*122;win(g,x-30,216,60,130,{frame:'#e6d8b5',fw:8,mx:2,my:4});g.fillStyle='#d9caa6';g.beginPath();g.moveTo(x-46,204);g.lineTo(x,186);g.lineTo(x+46,204);g.fill();g.fillStyle='#cdbd94';g.fillRect(x-44,352,88,18)}
  g.fillStyle='#d3c297';g.fillRect(0,166,w,10);g.fillStyle='#6b5a3b';g.font='600 23px Besley,Georgia,serif';g.textAlign='center';g.fillText('YE SHALL KNOW THE TRUTH AND THE TRUTH SHALL MAKE YOU FREE',w/2,152);
  g.fillStyle='#c98a55';g.fillRect(0,28,w,96);for(let i=0;i<13;i++){win(g,40+i*76,48,36,58,{frame:'#eadcbb',fw:6,my:2});}g.fillStyle='#5a3d2a';g.fillRect(0,0,w,24)}));
 const gr=null;if(gr)front('GRE',gr.cx-60,gr.cz,gr.mid-.5,gr.mid+17.5,34,canvas(1024,560,(g,w,h)=>{bricks(g,w,h,'#c08455','rgba(240,220,190,.35)',8);for(const x of[330,512,694]){g.fillStyle='#e2cfa6';g.beginPath();g.arc(x,290,82,Math.PI,0);g.lineTo(x+82,480);g.lineTo(x-82,480);g.fill();g.fillStyle='#3b4a55';g.beginPath();g.arc(x,290,64,Math.PI,0);g.lineTo(x+64,400);g.lineTo(x-64,400);g.fill();g.fillStyle='#5c2f20';g.fillRect(x-64,404,128,76);g.fillStyle='#d8c49a';for(const d of[-32,0,32])g.fillRect(x+d-2,230,4,170)}for(let i=0;i<7;i++)archDoor(g,344+i*56,130,30,60,'#3b4a55');g.fillStyle='#cfc6b4';for(let i=0;i<5;i++)g.fillRect(220-i*26,484+i*16,584+i*52,14)}));
 const bt=blds.find(b=>b.code==='BTL');if(bt)front('BTL',bt.cx+40,bt.cz,bt.mid-.4,bt.mid+15.4,0,canvas(1024,420,(g,w,h)=>{stone(g,w,h,'#ecdcba',24,64);g.fillStyle='#dfcfa8';g.fillRect(0,276,w,10);for(let i=0;i<7;i++){const x=102+i*137;g.fillStyle='#dcc99e';g.beginPath();g.arc(x,120,48,Math.PI,0);g.lineTo(x+48,262);g.lineTo(x-48,262);g.fill();g.fillStyle='#40535f';g.beginPath();g.arc(x,120,38,Math.PI,0);g.lineTo(x+38,258);g.lineTo(x-38,258);g.fill();g.fillStyle='#cfd8d3';for(const d of[-19,0,19])g.fillRect(x+d-1,84,3,174);for(let y=120;y<258;y+=23)g.fillRect(x-38,y,76,2);if(i<6){g.fillStyle='#6f97a3';g.beginPath();g.arc(x+68,70,13,0,TAU);g.fill()}if(i===3)archDoor(g,x,420,64,108,'#5d7f93');else win(g,x-22,322,44,62,{})}g.fillStyle='#5a3d2a';g.fillRect(0,0,w,16)}));
}
/* Littlefield Home turrets and veranda */
{const b=blds.find(b=>b.code==='LTH');if(b){const G=cell('r',b.cx,b.cz),rd=C('#9c4a38'),tr=C('#b25a44'),gn=C('#5d7a6a');for(const[u,v,r,h]of[[-6,6,2.6,20],[7,5,2.2,17],[0,-5,2,15]]){cyl(G,b.cx+u,b.mid,b.cz+v,r,r,h-5,rd,10);cyl(G,b.cx+u,b.mid+h-5,b.cz+v,r+.6,0,7,tr,10)}const o=inset(b.poly,-2.4);if(o){fillR(G,[o],b.mid+4.2,gn);for(const p of o)cyl(G,p[0],b.mid-1,p[1],.16,.16,5.2,C('#dfe3d4'),6)}}}
let terrTick=()=>{}, loadTerrainDetail=()=>{};
/* ---------- terrain from lidar ground returns ---------- */
{const tm=new T.MeshLambertMaterial({map:groundT});tm.onBeforeCompile=sh=>{sh.uniforms.tone={value:toneT};sh.vertexShader=sh.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 vWN;varying vec3 vWP;').replace('#include <begin_vertex>','#include <begin_vertex>\nvWN=normal;vWP=position;');sh.fragmentShader=sh.fragmentShader.replace('#include <common>',`#include <common>
uniform sampler2D tone;varying vec3 vWN;varying vec3 vWP;
float h2(vec2 p){p=mod(p,289.);vec3 a=fract(vec3(p.xyx)*.1031);a+=dot(a,a.yzx+33.33);return fract((a.x+a.y)*a.z);}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y);}
float ln(float v,float w){float f=abs(fract(v-.5)-.5);return 1.-smoothstep(w,w+fwidth(v)*1.4,f);}`).replace('#include <map_fragment>',`
vec2 q=vec2(vMapUv.x*${X1-X0}.,(1.-vMapUv.y)*${Z1-Z0}.);vec4 m=texture2D(map,vMapUv);float tn=texture2D(tone,vMapUv).r;
vec3 sd=(m.rgb-.502)*6.4;float ew=max(length(fwidth(q))*.6,.025);float wob=(vn(q*1.6)-.5)*.10+(vn(q*7.)-.5)*.05;
float gl=smoothstep(-ew,ew,sd.r+wob),as=smoothstep(-ew,ew,sd.g),bk=smoothstep(-ew,ew,sd.b);
float fd=clamp(1.-length(fwidth(q))*1.2,0.,1.),n1=vn(q*.13),n2=vn(q*.9),n3=vn(q*6.),n4=vn(q*23.);
vec3 conc=mix(vec3(.62,.585,.51),vec3(.70,.665,.585),n1)*(1.+(n3-.5)*.07*fd);conc*=1.-.16*fd*max(ln(q.x/2.4,.006),ln(q.y/2.4,.006));
vec3 grass=mix(vec3(.155,.275,.062),vec3(.235,.355,.092),n1*.6+n2*.4);grass*=1.+((n3-.5)*.36+(n4-.5)*.5)*fd;
vec3 asph=vec3(.205,.21,.215)*(1.+(n4-.5)*.35*fd+(n1-.5)*.12);
vec2 b=q*vec2(2.5,5.);b.x+=step(1.,mod(b.y,2.))*.5;vec3 brk=mix(vec3(.40,.235,.165),vec3(.50,.31,.22),h2(floor(b)));brk=mix(vec3(.43,.27,.19),brk,fd)*(1.-.22*fd*max(ln(b.x,.03),ln(b.y,.05)));
float cu=smoothstep(-.34-ew,-.34+ew,sd.g)*(1.-as);float gut=smoothstep(0.,ew,sd.g)*(1.-smoothstep(.5,.5+ew,sd.g));vec3 col=mix(conc,brk,bk);col=mix(col,grass,gl);col=mix(col,vec3(.66,.645,.605),cu);col=mix(col,mix(asph,vec3(.40,.395,.385),gut*.55),as);
float ny=abs(normalize(vWN).y);float wall=1.-smoothstep(.60,.72,ny);vec3 wp=vWP;vec2 sb=vec2((wp.x+wp.z)*.8,wp.y*1.7);sb.x+=step(1.,mod(sb.y,2.))*.5;vec3 lime=mix(vec3(.60,.535,.42),vec3(.70,.635,.51),h2(floor(sb)))*(1.-.25*fd*max(ln(sb.x,.02),ln(sb.y,.03)));col=mix(col,lime,wall);
diffuseColor.rgb=col*mix(.82+.36*tn,1.,wall);`)};
 groundT.colorSpace=T.NoColorSpace;groundT.generateMipmaps=true;toneT.colorSpace=T.NoColorSpace;
 if(terrainPreview&&!window.GROUND&&!touch)loadTerrainDetail=async()=>{
   try{
     const detail=await loadCampusTexture(campusAsset('mask.webp'));
     tm.map=detail;
     groundT.dispose();
     groundT=detail;
   }catch(error){console.warn('Full terrain detail could not load.',error)}
 };
 const N=32,chunksT=[];const mkGeo=(ci,cj,st)=>{const w=Math.min(N,HX-1-ci),h=Math.min(N,HZ-1-cj),nx=Math.ceil(w/st),nz=Math.ceil(h/st),pos=[],uv=[],nor=[],ix=[],at=(i,j)=>HT[clamp(j,0,HZ-1)*HX+clamp(i,0,HX-1)];
  for(let j=0;j<=nz;j++)for(let i=0;i<=nx;i++){const a=ci+Math.min(w,i*st),b=cj+Math.min(h,j*st),x=X0+a*HS,z=Z0+b*HS;pos.push(x,at(a,b),z);uv.push((x-X0)/(X1-X0),1-(z-Z0)/(Z1-Z0));const dx=at(a+1,b)-at(a-1,b),dz=at(a,b+1)-at(a,b-1),L=Math.hypot(dx,4*HS/2,dz);nor.push(-dx/L,2*HS/L,-dz/L)}
  for(let j=0;j<nz;j++)for(let i=0;i<nx;i++){const a=j*(nx+1)+i,b=a+1,c=a+nx+1,d=c+1;ix.push(a,c,b,b,c,d)}
  /* skirts hide seams between detail levels */
  const edge=(l)=>{for(let k=0;k+1<l.length;k++){const a=l[k],b=l[k+1],n=pos.length/3;for(const q of[a,b]){pos.push(pos[q*3],pos[q*3+1]-3,pos[q*3+2]);uv.push(uv[q*2],uv[q*2+1]);nor.push(nor[q*3],nor[q*3+1],nor[q*3+2])}ix.push(a,n,b,b,n,n+1,a,b,n,b,n+1,n)}};const R1=Array.from({length:nx+1},(_,i)=>i),C1=Array.from({length:nz+1},(_,j)=>j*(nx+1));edge(R1);edge(R1.map(i=>i+nz*(nx+1)));edge(C1);edge(C1.map(i=>i+nx));
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setAttribute('normal',new T.Float32BufferAttribute(nor,3));g.setIndex(ix);return g};
 for(let cj=0;cj<HZ-1;cj+=N)for(let ci=0;ci<HX-1;ci+=N){const m=new T.Mesh(mkGeo(ci,cj,4),tm);m.receiveShadow=true;scene.add(m);chunksT.push({ci,cj,m,lo:m.geometry,hi:null,x:X0+(ci+N/2)*HS,z:Z0+(cj+N/2)*HS})}
 let tx=1e9,tz=1e9;terrTick=(x,z)=>{if(Math.hypot(x-tx,z-tz)<16)return;tx=x;tz=z;for(const c of chunksT){const n=Math.hypot(c.x-x,c.z-z)<(touch?150:230);if(n&&!c.hi)c.hi=mkGeo(c.ci,c.cj,1);c.m.geometry=n?c.hi:c.lo}};
 const far=new T.Mesh(new T.PlaneGeometry(9000,9000),new T.MeshLambertMaterial({color:'#9fa884'}));far.rotation.x=-Math.PI/2;far.position.y=-6;scene.add(far)}
/* road junctions, so painted lines stop short of them */
const JUNC=(()=>{const m=new Map();for(const w of ways)if(w.cls==='r'&&w.w>=5)w.p.forEach((p,i)=>{const k=p[0].toFixed(0)+','+p[1].toFixed(0),e=m.get(k)||m.set(k,{x:p[0],z:p[1],n:new Set(),w:0,mid:0}).get(k);e.n.add(w.name||w);e.w=Math.max(e.w,w.w);if(w.w>=8)e.big=(e.big||0)+1});const g=new Map();for(const e of m.values())if(e.n.size>1){e.r=e.w/2+3.5;const k=Math.floor(e.x/40)+'|'+Math.floor(e.z/40);(g.get(k)||g.set(k,[]).get(k)).push(e)}return g})();
const nearJ=(x,z)=>{const i=Math.floor(x/40),j=Math.floor(z/40);for(let u=-1;u<=1;u++)for(let v=-1;v<=1;v++)for(const e of JUNC.get((i+u)+'|'+(j+v))||[])if((e.x-x)**2+(e.z-z)**2<e.r*e.r)return true;return false};
const runs=p=>{const out=[];let cur=[];for(let i=0;i+1<p.length;i++){const a=p[i],b=p[i+1],L=Math.hypot(b[0]-a[0],b[1]-a[1]),n=Math.max(1,Math.ceil(L/2));for(let k=0;k<=n;k++){const q=[lerp(a[0],b[0],k/n),lerp(a[1],b[1],k/n)];if(nearJ(q[0],q[1])){if(cur.length>2)out.push(cur);cur=[]}else cur.push(q)}}if(cur.length>2)out.push(cur);return out};
/* draped ribbons */
function ribbon(G,p,w,col,lift=.06,tu=0,off=0,deck=null){if(deck){let acc=0;for(let i=0;i+1<p.length;i++){const a=p[i],b=p[i+1],L=Math.hypot(b[0]-a[0],b[1]-a[1])||1,nx=-(b[1]-a[1])/L*w/2,nz=(b[0]-a[0])/L*w/2,y0=deck[i]+lift,y1=deck[i+1]+lift;G.tri([a[0]+nx,y0,a[1]+nz],[b[0]+nx,y1,b[1]+nz],[b[0]-nx,y1,b[1]-nz],UP,col,[0,acc/2],[0,(acc+L)/2],[w/2,(acc+L)/2]);G.tri([a[0]+nx,y0,a[1]+nz],[b[0]-nx,y1,b[1]-nz],[a[0]-nx,y0,a[1]-nz],UP,col,[0,acc/2],[w/2,(acc+L)/2],[w/2,acc/2]);acc+=L}return}const q=[];let acc=0;for(let i=0;i+1<p.length;i++){const L=Math.hypot(p[i+1][0]-p[i][0],p[i+1][1]-p[i][1]),n=Math.max(1,Math.ceil(L/1.6));for(let k=0;k<n;k++)q.push([lerp(p[i][0],p[i+1][0],k/n),lerp(p[i][1],p[i+1][1],k/n)])}q.push(p.at(-1));
  const m=Math.max(1,Math.ceil(w/2)),last=q.length-1,closed=last>2&&q[0][0]===q[last][0]&&q[0][1]===q[last][1];let pr=null;for(let i=0;i<q.length;i++){const a=q[i===0&&closed?last-1:Math.max(0,i-1)],b=q[i===last&&closed?1:Math.min(last,i+1)];let dx=b[0]-a[0],dz=b[1]-a[1];const L=Math.hypot(dx,dz)||1;dx/=L;dz/=L;if(i)acc+=Math.hypot(q[i][0]-q[i-1][0],q[i][1]-q[i-1][1]);const row=[];for(let k=0;k<=m;k++){const t=(k/m-.5)*w+off,x=q[i][0]-dz*t,z=q[i][1]+dx*t;row.push([x,Y(x,z)+lift,z,tu?t/tu:0,tu?acc/tu:0])}
    if(pr)for(let k=0;k<m;k++){const A=pr[k],B=pr[k+1],c=row[k+1],d=row[k],P=v=>[v[0],v[1],v[2]],U=v=>[v[3],v[4]];const hi=Math.max(A[1],B[1],c[1],d[1]),lo=Math.min(A[1],B[1],c[1],d[1]);if(hi-lo>1.5)continue;G.tri(P(A),P(B),P(c),UP,col,U(A),U(B),U(c));G.tri(P(A),P(c),P(d),UP,col,U(A),U(c),U(d))}pr=row}}
const gmat=(map,lay)=>new T.MeshLambertMaterial({vertexColors:true,map,side:T.DoubleSide,polygonOffset:true,polygonOffsetFactor:-lay,polygonOffsetUnits:-lay*3});
const noiseTex=(a,d,n=900)=>rep(canvas(128,128,(g,w,h)=>{g.fillStyle=a;g.fillRect(0,0,w,h);for(let i=0;i<n;i++){g.fillStyle=`rgba(${R()<.5?'0,0,0':'255,255,255'},${R()*d})`;g.fillRect(R()*w,R()*h,2,2)}}));
const herring=rep(canvas(256,256,(g,w,h)=>{g.fillStyle='#b9976a';g.fillRect(0,0,w,h);const u=32,cols=['#cfae7c','#c5a26f','#d8b988','#bd9966','#cba877'];for(let y=-2;y<10;y++)for(let x=-2;x<10;x++){const k=((x-y)%4+4)%4;if(k===0){g.fillStyle=cols[R()*5|0];g.fillRect(x*u+1,y*u+1,u*2-2,u-2)}else if(k===3){g.fillStyle=cols[R()*5|0];g.fillRect(x*u+1,y*u+1,u-2,u*2-2)}}}));
const concT=rep(canvas(128,128,(g,w,h)=>{g.fillStyle='#d8cdb6';g.fillRect(0,0,w,h);for(let i=0;i<700;i++){g.fillStyle=`rgba(${R()<.5?'70,60,40':'255,255,255'},${R()*.12})`;g.fillRect(R()*w,R()*h,2,2)}g.fillStyle='rgba(90,80,60,.35)';g.fillRect(0,0,w,2);g.fillRect(0,0,2,h)}));
const stepT=rep(canvas(64,64,(g,w,h)=>{g.fillStyle='#d9ccb0';g.fillRect(0,0,w,h);for(let y=0;y<h;y+=16){g.fillStyle='#b3a587';g.fillRect(0,y,w,5);g.fillStyle='#efe5cd';g.fillRect(0,y+5,w,2)}}));
const chunkAdd=(list,fn,mat,size=300)=>{const M=new Map();for(const w of list){const k=Math.floor(w.p[0][0]/size)+'|'+Math.floor(w.p[0][1]/size);let G=M.get(k);if(!G)M.set(k,G=new Geo());fn(G,w)}for(const G of M.values())if(G.p.length){const m=new T.Mesh(G.finish(),mat);m.receiveShadow=true;scene.add(m)}};
const isSp=w=>w.cls==='p'&&w.name==='Speedway';
chunkAdd(ways.filter(w=>w.cls==='r'&&w.w>=9&&w.w<14),(G,w)=>{for(const p of runs(w.p))for(const o of[-.16,.16])ribbon(G,p,.14,C('#e0b63a'),.11,0,o)},gmat(null,8));
chunkAdd(ways.filter(w=>w.cls==='r'&&/San Jacinto|Guadalupe|Dean Keeton|21st|Whitis|Rio Grande|24th/.test(w.name)&&w.w>=8&&w.w<20),(G,w)=>{const o=w.w/2-1.9;for(const p of runs(w.p))for(const e of[-1,1]){ribbon(G,p,.13,C('#f2f0ea'),.11,0,e*o);if(w.w>=13)ribbon(G,p,.13,C('#f2f0ea'),.11,0,e*(o-.6))}},gmat(null,8));
chunkAdd(ways.filter(w=>w.deck&&w.cls!=='s'&&w.cls!=='r'),(G,w)=>ribbon(G,w.p,w.w,WH,.07,2.2,0,w.deck),gmat(concT,2));
chunkAdd(ways.filter(w=>w.deck&&w.cls==='r'),(G,w)=>ribbon(G,w.p,w.w,C('#83868a'),.06,4,0,w.deck),gmat(noiseTex('#ffffff',.16),2));
chunkAdd(ways.filter(w=>w.cls==='s'),(G,w)=>ribbon(G,w.p,w.w,WH,.1,1.4),gmat(stepT,4));
chunkAdd(ways.filter(isSp),(G,w)=>ribbon(G,w.p,w.w,WH,.14,2.4),gmat(herring,7));
chunkAdd(ways.filter(isSp),(G,w)=>{ribbon(G,w.p,1.5,C('#57585c'),.18);for(const o of[-.95,.95])ribbon(G,w.p,.3,C('#a9a8a4'),.18,0,o);for(const o of[-6.2,6.2])ribbon(G,w.p,.6,C('#bdbab2'),.18,0,o)},gmat(null,10));
chunkAdd(ways.filter(w=>w.cls==='x'),(G,w)=>ribbon(G,w.p,3.4,WH,.16,1.3),gmat(rep(canvas(64,64,(g,w,h)=>{g.fillStyle='#83868a';g.fillRect(0,0,w,h);g.fillStyle='#f3f1ea';g.fillRect(0,0,w,h*.5)})),9));

{const G=new Geo(),bz=C('#4b5a4c');
 for(const s of statues){if(s[3]||CLEAR.some(c=>Math.hypot(c[0]-s[1],c[1]-s[2])<6&&!(c[0]===s[1]&&c[1]===s[2])))continue;const y=Y(s[1],s[2]);box(G,s[1],y-.3,s[2],1.6,2,1.6,C('#d6c8ab'));box(G,s[1],y+1.7,s[2],.7,1.7,.5,bz);cyl(G,s[1],y+3.4,s[2],.25,.2,.45,bz,7)}
 for(const l of lines)if(l.k!=='fence')for(let i=0;i+1<l.p.length;i++){const a=l.p[i],b=l.p[i+1],L=Math.hypot(b[0]-a[0],b[1]-a[1]),n=Math.max(1,Math.ceil(L/5));for(let k=0;k<n;k++){const x=lerp(a[0],b[0],(k+.5)/n),z=lerp(a[1],b[1],(k+.5)/n);if(!free(x,z))continue;const h=l.k==='hedge'?1:l.k==='fence'?1.3:.9,w=l.k==='hedge'?.9:l.k==='fence'?.06:.45;box(G,x,Y(x,z)-.4,z,L/n+.05,h+.4,w,l.k==='hedge'?C('#4e7a3c'):l.k==='fence'?C('#4b4b47'):C('#d9cbaa'),Math.atan2(b[1]-a[1],b[0]-a[0]))}}
 const m=new T.Mesh(G.build(),mats.r);m.castShadow=m.receiveShadow=true;m.frustumCulled=false;scene.add(m)}
/* entrances: mapped doors from DOORS (src/15-doors.js); buildings without an entry keep the old nearest-path doorway. EER is drawn in 38j-eer.js. */
const doorAt=(x,z,nx,nz,W,big)=>{const rot=Math.atan2(nx,-nz),tx=-nz,tz=nx,G=cell('r',x,z),P=(d,u=0)=>[x+nx*d+tx*u,z+nz*d+tz*u];let hi=-1e9,lo=1e9;for(const d of[.3,1.2,2.2])for(const u of[-W/2,0,W/2]){const p=P(d,u),h=Y(p[0],p[1]);hi=Math.max(hi,h);lo=Math.min(lo,h)}
  const y=hi+.05,p0=P(.2),p1=P(.42),c=P(1.1),st=P(1.15);box(G,p0[0],lo-.3,p0[1],W,y+4.2-(lo-.3),.5,LS,rot);box(G,st[0],lo-.3,st[1],W+.4,y-(lo-.3),1.7,LD,rot);box(G,p1[0],y,p1[1],W-1,3.1,.2,C('#2d3a44'),rot);
  const n=big?3:2;for(let i=0;i<n;i++){const q=P(.5,(i-(n-1)/2)*(W-1.4)/n);box(G,q[0],y+.05,q[1],(W-1.6)/n,2.7,.1,C('#7d97a6'),rot)}box(G,c[0],y+3.5,c[1],W+.4,.3,2.2,LD,rot);return y};
for(const k in targets){const{b,n}=targets[k];if(b.code==='DKR'||!b.code)continue;
  if(b.code==='WWH'&&b.entrance){const e=segOf(b,...b.entrance);if(e){
   const x=e.px+e.n[0]*1.2,z=e.pz+e.n[1]*1.2;
   b.door=[x,z,Y(x,z)];continue;
  }}
  // PCL's two plaza doors are mapped above grade. Its lower-level
  // entrance must not lead to the Level 2 model.
  const mapped=DOORS[b.code];
  const L=b.code==='PCL'&&mapped
    ?[...mapped.filter(d=>d[4]==='main'&&d[5]>0),...mapped.filter(d=>d[4]!=='main'||d[5]<=0)]
    :mapped;
  if(L&&L.length){const m=L.filter(d=>d[4]==='main'||d[4]==='accessible'),pick=(m.length?[...m,...L.filter(d=>d[4]==='yes'&&!m.includes(d))]:L.filter(d=>d[4]!=='service').length?L.filter(d=>d[4]!=='service'):L).slice(0,5),at=(d,y)=>[d[0]+d[2]*1.2,d[1]+d[3]*1.2,y];
    b.doors=L.map(d=>at(d,Y(d[0]+d[2]*1.2,d[1]+d[3]*1.2)));
    if(b.code!=='EER')pick.forEach((d,i)=>{const y=doorAt(d[0],d[1],d[2],d[3],d[4]==='main'?4.6:3.4,d[4]==='main');if(d===L[0])b.door=at(d,y)});
    if(!b.door)b.door=b.doors[0];continue}
  const s=segOf(b,n.x,n.z);if(!s)continue;const y=Y(s.px+s.n[0]*1.2,s.pz+s.n[1]*1.2)-.2,rot=Math.atan2(s.b[1]-s.a[1],s.b[0]-s.a[0]),G=cell('r',s.px,s.pz),P=(d,u=0)=>[s.px+s.n[0]*d+Math.cos(rot)*u,s.pz+s.n[1]*d+Math.sin(rot)*u];
  const p0=P(.2),p1=P(.42);box(G,p0[0],y-1,p0[1],4.2,5.2,.5,LS,rot);box(G,p1[0],y-1,p1[1],3,4.2,.2,C('#2d3a44'),rot);for(const u of[-.75,.75]){const q=P(.5,u);box(G,q[0],y,q[1],1.2,2.6,.1,C('#7d97a6'),rot)}const c=P(1.1);box(G,c[0],y+3.5,c[1],4.6,.3,2.2,LD,rot);b.door=[...P(1.2),y]}
for(const[k,G]of cells){const m=new T.Mesh(G.finish(),mats[k.split('|')[0]]);m.castShadow=m.receiveShadow=true;scene.add(m)}
cells.clear();

/* ---------- trees, lamps ---------- */
function merge(parts){const G=new Geo();for(const[g,m,col]of parts){const q=(g.index?g.toNonIndexed():g.clone()).applyMatrix4(m);q.computeVertexNormals();const c=C(col);G.p.push(...q.attributes.position.array);G.n.push(...q.attributes.normal.array);const k=q.attributes.position.count;for(let i=0;i<k;i++){G.u.push(0,0);G.c.push(c.r,c.g,c.b)}}return G.build()}
const M=(x,y,z,sx=1,sy=sx,sz=sx,rx=0,ry=0,rz=0)=>new T.Matrix4().compose(new T.Vector3(x,y,z),new T.Quaternion().setFromEuler(new T.Euler(rx,ry,rz)),new T.Vector3(sx,sy,sz));
{const tm=new T.MeshLambertMaterial({vertexColors:true});
 const lamp=merge([[new T.CylinderGeometry(.09,.14,3.8,7),M(0,1.9,0),'#cdbf9f'],[new T.CylinderGeometry(.3,.36,.5,8),M(0,.25,0),'#c2b392'],[new T.IcosahedronGeometry(.27,1),M(0,4.05,0,1,1.2,1),'#fffbe8']]),L=[];
 for(const p of LAMPS)if(!onRoadAt(p[0],p[1],.4)&&free(p[0],p[1])&&p[0]>X0+30&&p[0]<X1-30&&p[1]>Z0+30&&p[1]<Z1-30)L.push(p);
 for(const w of ways)if(isSp(w)){let acc=8;for(let i=0;i+1<w.p.length;i++){const a=w.p[i],b=w.p[i+1],d=Math.hypot(b[0]-a[0],b[1]-a[1]);let t=acc;while(t<d){for(const e of[-1,1]){const o=e*(w.w/2+1),x=lerp(a[0],b[0],t/d)-(b[1]-a[1])/d*o,z=lerp(a[1],b[1],t/d)+(b[0]-a[0])/d*o;if(free(x,z)&&!onRoadAt(x,z,.2)&&L.every(q=>Math.abs(q[0]-x)>9||Math.abs(q[1]-z)>9)){const k=[x,z];k.sp=true;L.push(k)}}t+=24}acc=t-d}}
 const im=new T.InstancedMesh(lamp,tm,L.length);L.forEach((p,i)=>im.setMatrixAt(i,M(p[0],Y(p[0],p[1]),p[1])));im.castShadow=true;im.frustumCulled=false;scene.add(im);window.__lamps=L}
