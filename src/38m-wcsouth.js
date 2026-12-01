/* ---------- 38m: West Campus SOUTH of W 24th St (Guadalupe to Pearl/Shoal Creek, down to MLK and one block past): apartment towers rebuilt from their footprints.
   One atlas material (72x256 facade tiles, one bay by four floors, drawn here), one sign material (plain letters, no logos).
   Each building is found at runtime by name or by a point inside its footprint, so a corrected b.poly / b.mid / b.roof from 13b-wc.js is followed.
   Facts, photos and confidence: data-prep/wc-south.md. The generic shell is covered by a 0.2 m skin; the optional edit that removes the shell and
   the exact edits that keep 38b/38c from decorating the same towers twice are in that file. ---------- */
{try{
if(typeof blds==='undefined'||typeof insideP!=='function')throw new Error('no blds');
const FH=3.2,RH=4.2,BAY=3.6,OFF=.2,TRI_MAX=150000;
const AW=2048,CW=80,CH=264,TW=72,TH=256,PX=4,PY=4,NC=25;
/* ---------------- facade tiles ---------------- */
const SL={};let nSl=0;const DRW=[];
const slot=(n,fs)=>{SL[n]={i:nSl,n:fs.length};for(const f of fs)DRW.push(f);nSl+=fs.length};
const fr=(g,c,x,y,w,h)=>{g.fillStyle=c;g.fillRect(x,y,w,h)};
const flo=(fn)=>{for(let f=0;f<4;f++)fn(TH-(f+1)*64,f)};
const GL=['#4d6f8a','#3e5c76','#5a7d96'];
slot('flat',[(g)=>fr(g,'#ffffff',0,0,TW,TH)]);
slot('dosRiosStone',[(g,R)=>{
 fr(g,'#a49e91',0,0,TW,TH);
 const shades=['#d5cfc3','#c6c1b6','#ded9ce','#cbc6bc','#e1d9ca'];
 for(let y=0;y<TH;y+=5)for(let x=-15+(y%3)*4;x<TW;x+=14){
  fr(g,shades[Math.floor(R()*shades.length)],x,y+.65,13.35,4.35);
 }
}]);
slot('casaWhiteBrick',[(g,R)=>{
 fr(g,'#d8d5cd',0,0,TW,TH);
 const colors=['#f0efe9','#e6e4dd','#f6f3ec','#eeebe4'];
 for(let row=0;row*2.72<TH;row++){
  for(let x=-7+(row%2)*3.5;x<TW;x+=7)
   fr(g,colors[(R()*colors.length)|0],x,row*2.72,6.62,2.36);
 }
}]);
slot('upperNuecesWall',[(g,R)=>{
 fr(g,'#dfddd4',0,0,TW,TH);
 for(let y=3;y<TH;y+=7)fr(g,'#c6c4ba',0,y,TW,1);
},(g,R)=>{
 fr(g,'#968072',0,0,TW,TH);
 const bricks=['#8d5147','#82493f','#935c50','#785047'];
 for(let y=0;y<TH;y+=5)for(let x=-9+(y%2)*4;x<TW;x+=9)
  fr(g,bricks[Math.floor(R()*bricks.length)],x,y+.65,8.3,4.3);
}]);
slot('cliffCypress',[(g,R)=>{
 fr(g,'#ffffff',0,0,TW,TH);
 for(let x=1;x<TW;x+=4){
  fr(g,'rgba(40,34,28,.19)',x,0,.75,TH);
  for(let y=0;y<TH;y+=12)fr(g,'rgba(80,64,47,.10)',x+.9,y+R()*8,.38,7);
 }
}]);
slot('saladoLaps',[(g)=>{
 fr(g,'#ffffff',0,0,TW,TH);
 for(let y=0;y<TH;y+=3.45)fr(g,'#c7c7c7',0,y,TW,.64);
}]);
slot('saladoShingles',[(g)=>{
 fr(g,'#ffffff',0,0,TW,TH);
 for(let y=0,i=0;y<TH;y+=4.86,i++){
  fr(g,'#c3c3c3',0,y,TW,.7);
  for(let x=i%2*4-1;x<TW;x+=8)fr(g,'#d7d7d7',x,y,.73,4.86);
 }
}]);
slot('wedgewoodBrick',[(g,R)=>{
 fr(g,'#b09680',0,0,TW,TH);
 const faces=['#986e57','#a1765c','#9b6c52','#a57c64'];
 for(let y=0;y<TH;y+=5)for(let x=-10+(y%2)*5;x<TW;x+=10)
  fr(g,faces[Math.floor(R()*faces.length)],x,y+.63,9.35,4.3);
}]);
slot('kirbyBrick',[(g,R)=>{
 fr(g,'#a38572',0,0,TW,TH);
 const colors=['#995d46','#a2644d','#9b654f','#905b49'];
 for(let j=0;j*2.6<TH;j++){
  const shift=j%2*3.3;
  for(let x=-7+shift;x<TW;x+=6.6)fr(g,colors[Math.floor(R()*colors.length)],x,j*2.6,6.15,2.15);
 }
}]);
slot('midriseRail',[(g)=>{
 g.clearRect(0,0,TW,TH);
 for(let x=4;x<TW;x+=8)fr(g,'#626867',x-1,0,2,TH);
}]);
slot('retail',[1,2].map(v=>(g)=>{const y0=TH-84;fr(g,'#8a8c8d',0,0,TW,TH);fr(g,'#1f2224',0,y0,TW,84);
 const q=g.createLinearGradient(0,y0,0,TH);q.addColorStop(0,'#6f93a8');q.addColorStop(.6,'#3a5568');q.addColorStop(1,'#2a3f50');
 fr(g,'#2a2d2f',0,TH-10,TW,10);g.fillStyle=q;g.fillRect(3,y0+4,TW-6,84-18);fr(g,'#1f2224',0,y0+22,TW,3);fr(g,'#1f2224',TW/2-1,y0+4,2,84-14);
 if(v===2){fr(g,'#1f2224',14,y0+4,44,84-10);fr(g,'#4d6578',16,y0+7,19,84-16);fr(g,'#4d6578',37,y0+7,19,84-16);fr(g,'#c4c9cc',33,y0+40,2,10);fr(g,'#c4c9cc',37,y0+40,2,10)}}));
slot('gdoor',[(g)=>{fr(g,'#1b1d1f',0,0,TW,TH);for(let y=TH-84;y<TH;y+=5)fr(g,'#2d3033',0,y,TW,2);fr(g,'#d9b43a',0,TH-5,TW,5)}]);
slot('union',[0,1].map(v=>(g,R)=>{fr(g,'#aeb6ba',0,0,TW,TH);for(let x=0;x<TW;x+=4)fr(g,'rgba(40,50,55,.12)',x,0,1,TH);
 flo((y,f)=>{fr(g,'rgba(70,80,85,.22)',0,y,TW,2);const c=GL[(R()*3)|0];if(v){fr(g,'#e9ecec',17,y+14,38,38);fr(g,'#3b3f42',19,y+16,34,34)}fr(g,c,23,y+19,26,26);fr(g,'rgba(255,255,255,.22)',23,y+19,26,6)})}));
slot('glassbox',[(g)=>{fr(g,'#2c4d5a',0,0,TW,TH);for(let x=0;x<TW;x+=18)fr(g,'#6f9aa6',x,0,2,TH);flo((y)=>{fr(g,'#1b2d36',0,y+56,TW,8);fr(g,'rgba(255,255,255,.12)',0,y+6,TW,18)})}]);
slot('moon',[0,1,2].map(v=>(g,R)=>{
 fr(g,v===1?'#515863':'#e9edeb',0,0,TW,TH);
 if(v===0)fr(g,'#49525c',42,0,9,TH);
 if(v===1)for(let x=0;x<TW;x+=12)fr(g,'#5b6470',x,0,1,TH);
 if(v===2)fr(g,'#244d5e',0,0,18,TH);
 flo((y,f)=>{
  const left=v===1?9:19+(f%2)*6,w=v===1?24:18;
  for(const x of v===1?[left,42]:[left]){
   fr(g,'#2a353f',x,y+9,w,39);
   fr(g,R()<.3?'#55808d':'#3f5c6b',x+2,y+11,w-4,34);
   fr(g,'rgba(196,220,229,.24)',x+2,y+11,w-4,7);
  }
  if(v===2){
   fr(g,'#478193',1,y+4,15,54);
   fr(g,'#1d3645',1,y+41,15,2);
  }
  fr(g,v===1?'#667079':'#ced6d5',0,y+60,TW,2);
 });
}));
slot('moonPodium',[(g)=>{
 fr(g,'#e2e4df',0,0,TW,TH);
 for(const x of [3,30,58])fr(g,'#56646c',x,0,7,TH);
 for(let y=0;y<TH;y+=64)fr(g,'#c7cbca',0,y,TW,2);
}]);
slot('inspP',[0,1].map(v=>(g,R)=>{
 fr(g,v?'#89959e':'#a8b4bc',0,0,TW,TH);
 for(let x=0;x<TW;x+=7)fr(g,'rgba(69,82,92,.28)',x,0,1,TH);
 flo(y=>{
  for(const x of [6,28,50]){
   fr(g,'#65737c',x,y+18,15,29);
   fr(g,R()<.2?'#aeafb0':'#3e515d',x+2,y+20,11,25);
   fr(g,'#c0c8cd',x,y+47,15,2);
  }
  fr(g,'#cbd1d3',0,y,TW,2);
 });
}));
slot('inspT',[0,1].map(v=>(g,R)=>{
 fr(g,v?'#89969f':'#d4dee1',0,0,TW,TH);
 for(const x of [0,19,52,68])fr(g,v?'#a8b8be':'#edf1f0',x,0,2,TH);
 flo(y=>{
  fr(g,'#334c5c',22,y+4,26,53);
  fr(g,R()<.25?'#69818c':'#547382',24,y+7,22,45);
  fr(g,'#a6bbbf',24,y+7,22,2);
  fr(g,'#304754',34,y+7,2,45);
  fr(g,'#485861',22,y+41,26,4);
 });
}));
slot('rioGarage',[0,1].map(v=>(g)=>{
 fr(g,v?'#b3b4b1':'#5a5f6b',0,0,TW,TH);
 flo(y=>{
  for(const x of [5,34]){
   fr(g,'#222933',x,y+25,25,19);
   fr(g,'#aeb1b0',x,y+23,25,2);
   if(v)for(let n=0;n<5;n++)fr(g,'#636c75',x,y+26+n*3,25,1);
  }
 });
}));
slot('rioUpper',[0,1].map(v=>(g,R)=>{
 fr(g,v?'#c9c9c6':'#eeeee5',0,0,TW,TH);
 flo(y=>{
  for(const x of [6,39]){
   fr(g,'#a1aaac',x,y+15,26,32);
   fr(g,R()<.4?'#59778b':'#45627a',x+2,y+17,22,28);
   fr(g,'#c0c4bc',x+11,y+17,2,28);
  }
  if(v)fr(g,'#575f6b',0,y+54,TW,10);
 });
}));
slot('cast',[(g)=>{fr(g,'#666965',0,0,TW,TH);fr(g,'#d9d8d2',0,0,7,TH);
 flo(y=>{fr(g,'#273942',10,y+9,TW-16,42);fr(g,'#537f98',12,y+11,TW-20,37);
  for(const x of [26,46])fr(g,'#314652',x,y+11,2,37);
  fr(g,'#385566',12,y+23,TW-20,1);fr(g,'#7798a8',12,y+11,TW-20,6)})}]);
slot('castP',[(g)=>{fr(g,'#536978',0,0,TW,TH);for(let x=0;x<TW;x+=12)fr(g,x%24?'#a6bbcc':'#c4d1d9',x,0,5,TH)}]);
slot('stdP',[0,1].map(v=>(g,R)=>{if(v){fr(g,'#3d4650',0,0,TW,TH);for(let y=0;y<TH;y+=32)fr(g,'#2c343b',0,y,TW,1);fr(g,'#2c343b',36,0,1,TH);flo((y)=>{fr(g,'#9aa5ad',12,y+11,26,40);fr(g,'#566a78',14,y+13,22,36);fr(g,'rgba(255,255,255,.14)',14,y+13,22,6);fr(g,'#9aa5ad',46,y+11,18,40);fr(g,'#566a78',48,y+13,14,36)});return}
 fr(g,'#e8e2d4',0,0,TW,TH);flo((y)=>{fr(g,'#3a4a56',8,y+14,20,34);fr(g,'rgba(255,255,255,.16)',8,y+14,20,6);fr(g,'#b8b4aa',34,y+52,36,5);fr(g,'#1d1e20',34,y+32,36,2);for(let x=35;x<70;x+=5)fr(g,'#1d1e20',x,y+32,1,20);fr(g,'#3a4a56',40,y+12,22,20);if(R()<.35)fr(g,R()<.5?'#8c8f8c':'#b4582f',2+R()*30,y+2,18,8)})}));
slot('stdT',[0,1].map(v=>(g,R)=>{fr(g,'#e3dccb',0,0,TW,TH);flo((y)=>{if(R()<.6)fr(g,['#8b8e86','#a39f92','#6f736f'][(R()*3)|0],R()*30,y+4+R()*14,28+R()*24,22+R()*20);
 if(v){fr(g,'#9a9a94',6,y+56,60,5);fr(g,'#1d1e20',6,y+36,60,2);for(let x=7;x<66;x+=5)fr(g,'#1d1e20',x,y+36,1,20);fr(g,'#3d5262',22,y+12,28,24)}
 else{fr(g,'#3d5262',10,y+14,15,38);fr(g,'#3d5262',42,y+14,15,38);fr(g,'rgba(255,255,255,.16)',10,y+14,15,6);fr(g,'rgba(255,255,255,.16)',42,y+14,15,6);if(R()<.4)fr(g,'#b4582f',30,y+6,4,52)}})}));
slot('icon',[0,1].map(wide=>g=>{
 fr(g,'#dedbd2',0,0,TW,TH);
 flo((y,n)=>{
  const x=wide?6:5,w=wide?45:35;
  fr(g,'#aa9f90',x,y+7,w+10,49);
  fr(g,['#638395','#4b738b','#75888f','#678d9f'][n],x+4,y+8,w,42);
  fr(g,'#a9bec1',x+4,y+8,w,5);
  fr(g,'#c3b3a0',x,y+51,w+10,5);
  fr(g,'#f0eae0',0,y+59,TW,3);
 });
}));
slot('iconP',[g=>{
 fr(g,'#ebe6dc',0,0,TW,TH);
 flo(y=>{
  fr(g,'#aa998d',4,y+7,63,51);
  fr(g,'#5b777d',9,y+9,52,43);
  fr(g,'#82999d',9,y+9,52,6);
  fr(g,'#baa28f',45,y+15,9,37);
  fr(g,'#d4c7b6',4,y+52,63,6);
 });
}]);
slot('iconGlass',[g=>{
 fr(g,'#3d565a',0,0,TW,TH);
 for(let x=0;x<TW;x+=18){
  fr(g,'#8ea49f',x+1,0,16,TH);
  fr(g,'#698181',x+3,0,15,TH);
 }
 flo(y=>{
  fr(g,'#526965',0,y+5,TW,3);
  fr(g,'#93a8a3',0,y+19,TW,5);
 });
}]);
slot('iconRoofRail',[g=>{
 fr(g,'#aabbb8',0,0,TW,TH);
 for(let x=0;x<TW;x+=18)fr(g,'#677e7e',x,0,2,TH);
 flo(y=>fr(g,'#e3e0d3',0,y+3,TW,3));
}]);
slot('towerShopGlass',[(g)=>{
 fr(g,'#a1a49e',0,0,TW,TH);
 flo(y=>{
  fr(g,'#45545a',1,y+3,70,60);
  for(const x of [3,26,49]){
   fr(g,'#607580',x+1,y+5,20,52);
   fr(g,'#728b94',x+1,y+7,20,12);
   fr(g,'#424c50',x,y+51,22,2);
  }
  fr(g,'#b5b4a9',0,y+61,TW,3);
 });
}]);
slot('towerCurtain',[(g)=>{
 fr(g,'#4b6775',0,0,TW,TH);
 flo(y=>{
  for(const x of [0,23,46,69]){
   fr(g,'#333d43',x,y,2,64);
   fr(g,'rgba(180,208,219,.16)',x+2,y+2,20,19);
  }
  fr(g,'#293b45',0,y+54,TW,8);
  fr(g,'#9ba9ac',0,y+52,TW,1);
 });
}]);
slot('skyPodium',['#b3b8b9','#727e83','#d8d8d5'].map((wall,i)=>(g)=>{
 fr(g,wall,0,0,TW,TH);
 flo(y=>{
  for(const x of [9,43]){
   fr(g,'#516573',x-1,y+10,20,42);
   fr(g,i===1?'#4c697b':'#5b7686',x,y+11,18,39);
   fr(g,'#96a6a9',x,y+26,18,1);
  }
  fr(g,'rgba(66,69,67,.22)',0,y+59,TW,2);
 });
}));
slot('skyBlade',[(g)=>{
 fr(g,'#495258',0,0,TW,TH);
 flo(y=>{
  fr(g,'#344e5e',0,y,18,60);
  fr(g,'#7794a4',1,y+1,3,55);
  fr(g,'#323d44',17,y,2,64);
 });
}]);
slot('torreScreen',[(g)=>{
 fr(g,'#525957',0,0,TW,TH);
 for(let x=0;x<TW;x+=6){
  fr(g,'#b4bab5',x,0,2,TH);
  fr(g,'#788684',x+2,0,1,TH);
 }
 flo(y=>fr(g,'#8c9590',0,y+60,TW,3));
}]);
slot('rioSquare',[(g)=>{
 fr(g,'#e3e1dc',0,0,TW,TH);
 flo(y=>{
  for(const x of [11,45]){
   fr(g,'#989f9e',x-1,y+16,19,29);
   fr(g,'#526572',x,y+17,17,26);
   fr(g,'#7e949e',x,y+18,17,4);
  }
 });
}]);
slot('riseT',[0,1].map(v=>(g)=>{fr(g,v?'#7d8285':'#d4d6d6',0,0,TW,TH);for(let x=0;x<TW;x+=24)fr(g,v?'#6b7073':'#a8acad',x,0,3,TH);flo((y)=>{for(const x of[12,42]){fr(g,v?'#2f3a43':'#4a6a82',x,y+10,13,46);fr(g,'rgba(255,255,255,.18)',x,y+10,13,8)}})}));
slot('riseP',[(g)=>{
 fr(g,'#303e49',0,0,TW,TH);
 for(let y=0;y<TH;y+=16)for(let x=0;x<TW;x+=18){
  const light=(Math.floor(x/18)+Math.floor(y/16))%3===0;
  fr(g,light?'#4d626e':'#374956',x+.28,y+.28,17.45,15.35);
  for(let row=2;row<15;row+=3)for(let hole=2+(row%2);hole<18;hole+=3)
   fr(g,light?'#354954':'#263947',x+hole,y+row,1.2,1.1);
 }
}]);
slot('torre',[(g,R)=>{fr(g,'#f1efe9',0,0,TW,TH);flo((y)=>{const n=1+(R()*2|0);for(let k=0;k<n;k++){const w=7+(R()*7|0),x=4+R()*(TW-w-8);fr(g,'#4a6678',x,y+8+R()*6,w,40+R()*4);fr(g,'rgba(255,255,255,.2)',x,y+8,w,6)}})}]);
slot('pointe',[(g)=>{fr(g,'#efeee9',0,0,TW,TH);flo((y)=>{fr(g,'#7a3434',2,y,8,64);fr(g,'#4a6072',16,y+10,40,46);fr(g,'rgba(255,255,255,.16)',16,y+10,40,8);fr(g,'#6a6e72',16,y+38,40,2);for(let x=18;x<56;x+=5)fr(g,'#6a6e72',x,y+38,1,18)})}]);
slot('brick',[0,1].map(v=>(g)=>{fr(g,'#c9a08a',0,0,TW,TH);for(let y=0;y<TH;y+=5)fr(g,'rgba(110,70,55,.35)',0,y,TW,1);flo((y)=>{const ws=v?[[12,16],[44,16]]:[[24,24]];for(const[x,w]of ws){fr(g,'#eadfce',x-2,y+10,w+4,40);fr(g,'#2d4252',x,y+12,w,36);fr(g,'rgba(255,255,255,.18)',x,y+12,w,6);fr(g,'#eadfce',x-3,y+50,w+6,3)}})}));
slot('stucco',[0,1,2].map(v=>(g)=>{fr(g,'#efe9dc',0,0,TW,TH);flo((y)=>{fr(g,'#e0d8c7',0,y+60,TW,3);const ws=v===1?[[13,15],[44,15]]:[[24,24]];for(const[x,w]of ws){fr(g,'#34495a',x,y+14,w,v===2?40:34);fr(g,'rgba(255,255,255,.18)',x,y+14,w,6);fr(g,'#d8cfbd',x-2,y+14+(v===2?40:34),w+4,3)}})}));
slot('stuccoBal',[0,1].map(v=>(g)=>{fr(g,'#efe9dc',0,0,TW,TH);flo((y)=>{if(!v){fr(g,'#d9d3c4',4,y+58,64,6);fr(g,'#9fb4c0',4,y+40,64,18);fr(g,'#7d8e98',4,y+40,64,2);fr(g,'#33495a',16,y+12,40,28);fr(g,'#d9d3c4',35,y+12,2,28)}else{fr(g,'#34495a',24,y+14,24,34);fr(g,'#d8cfbd',22,y+48,28,3)}})}));
slot('ruckusPanels',['#a3b74a','#dbdbd3','#4d4e59','#586983','#4b675a'].map((panel,kind)=>g=>{
 fr(g,panel,0,0,TW,TH);
 for(let x=0;x<TW;x+=kind===2?7:34)fr(g,'rgba(22,28,29,.23)',x,0,1,TH);
 flo(y=>{
  fr(g,'rgba(25,30,31,.22)',0,y+63,TW,1);
  const wide=kind===0||kind===4, left=wide?5:14, width=wide?62:44;
  fr(g,'#292f35',left,y+11,width,43);
  fr(g,'#698897',left+2,y+13,width-4,39);
  fr(g,'#8fa8ad',left+2,y+13,width-4,8);
  fr(g,'#394954',left+width/2-1,y+13,2,39);
  fr(g,'#394954',left+2,y+36,width-4,2);
 });
}));
slot('markPanel',['#a8a39a','#535557','#c3c5c2','#595450'].map((cladding,kind)=>(g)=>{
 fr(g,cladding,0,0,TW,TH);
 for(let x=0;x<TW;x+=18)fr(g,'rgba(35,35,33,.15)',x,0,1,TH);
 flo(y=>{
  fr(g,'rgba(35,35,33,.27)',0,y+63,TW,1);
  if(kind===3){
   fr(g,'#373b3c',4,y+3,64,57);fr(g,'#92634d',18,y+7,36,44);
   fr(g,'#587484',21,y+10,29,34);fr(g,'#c0bdb3',2,y+58,68,5);
   for(let x=5;x<69;x+=6)fr(g,'#969d9c',x,y+40,1.4,17);
   fr(g,'#8b9596',5,y+40,63,2);
  }else{
   for(const x of [4,37]){
    fr(g,'#333e44',x,y+8,30,35);fr(g,'#657e8b',x+2,y+10,26,31);
    fr(g,'#91a4ab',x+2,y+10,26,7);
    fr(g,'#45555c',x+14,y+10,2,31);
    fr(g,'#45555c',x+2,y+27,26,2);
   }
  }
 });
}));
slot('markMasonry',[(g)=>{
 fr(g,'#b6b0a3',0,0,TW,TH);
 for(let y=0;y<TH;y+=8)for(let x=-17;x<TW;x+=17)
  fr(g,(x+y)%3?'#b3ada1':'#c2bbb0',x+(y%16?8:0),y+.5,16,7);
}]);
slot('block25Wall',['#a96a54','#b5a786','#858f86','#bc6d4e','#a2a6a1'].map((wall,i)=>(g)=>{
 fr(g,wall,0,0,TW,TH);
 if(i===0||i===3)for(let y=0;y<TH;y+=6){
  fr(g,'rgba(65,37,29,.18)',0,y,TW,1);
  for(let x=y%12?6:0;x<TW;x+=12)fr(g,'rgba(65,37,29,.13)',x,y,1,6);
 }
 flo(y=>{
  const balcony=i===2||i===4,w=balcony?43:49,x=(TW-w)/2;
  fr(g,'#ded8c4',x-2,y+10,w+4,39);
  fr(g,'#536973',x,y+12,w,34);
  fr(g,'#7f9297',x,y+12,w,10);
  fr(g,'#e4ddcb',TW/2,y+12,2,34);
  if(balcony){
   fr(g,'#393d3c',x-4,y+37,w+8,2);
   for(let u=x-3;u<x+w+4;u+=5)fr(g,'#3c4240',u,y+39,1,16);
   fr(g,'#aaa79d',x-5,y+55,w+10,6);
  }
 });
}));
slot('block25Stone',[0,1].map(entry=>(g)=>{
 fr(g,'#c6baa1',0,0,TW,TH);
 for(let y=0;y<TH;y+=9)for(let x=-13;x<TW;x+=13)
  fr(g,(x+y)%4?'#d5c9af':'#bfb39b',x+(y%18?7:0),y+.8,12.4,8.1);
 flo(y=>{
  fr(g,'#9b917d',13,y+11,46,45);
  fr(g,entry?'#4a5b5c':'#5d6c6e',15,y+13,42,41);
  fr(g,'#b7af99',35,y+13,2,41);
 });
}));
slot('centennialWall',[false,true].map(brick=>(g)=>{
 fr(g,brick?'#895d4d':'#d7d4c9',0,0,TW,TH);
 for(let y=0;y<TH;y+=brick?5:7){
  fr(g,brick?'#ad8872':'#bcb9af',0,y,TW,1);
  if(brick)for(let x=y%10?6:0;x<TW;x+=12)fr(g,'#a18171',x,y,1,5);
 }
 flo(y=>{
  fr(g,'#e3ded0',14,y+12,44,41);
  fr(g,'#3b4851',17,y+15,38,35);
  fr(g,'#71858b',17,y+15,38,10);
  fr(g,'#e6e0d3',35,y+14,2,37);
  fr(g,'#bfbaaa',12,y+52,49,3);
 });
}));
slot('webbBrick',[false,true].map(screen=>(g,R)=>{
 fr(g,'#bc8c73',0,0,TW,TH);
 for(let y=0;y<TH;y+=3)for(let x=-6;x<TW;x+=6){
  const u=x+(y%6?3:0),t=R();
  fr(g,t<.22?'#b2836d':t<.52?'#c4987e':'#bd8a73',u,y+.25,5.6,2.45);
 }
 if(screen)flo(y=>{
  for(let r=0;r<11;r++)for(let c=0;c<7;c++){
   if((r*11+c*7+r*3+c*c)%17<6)continue;
   const x=7+c*8+(r%2?3:0),yy=y+10+r*4.1;
   fr(g,'#59382e',x,yy,4.5,3.5);fr(g,'#322a27',x+.7,yy+.3,3.4,2.6);
  }
 });
}));
slot('otisWall',['glass','charcoal','slate','service'].map(kind=>(g,R)=>{
 const glazed=kind==='glass';
 const wall=kind==='slate'?'#83807b':kind==='service'?'#a6a39a':'#3e464a';
 fr(g,wall,0,0,TW,TH);
 flo(y=>{
  if(kind==='service'){
   fr(g,'#807e74',0,y+60,TW,3);
   return;
  }
  const left=glazed?0:19,w=glazed?TW:34;
  fr(g,'#314b58',left,y+4,w,55);
  fr(g,R()<.42?'#557784':'#698790',left+1,y+6,w-2,17);
  fr(g,'#456575',left+1,y+23,w-2,34);
  for(let x=left+2;x<left+w;x+=glazed?16:26)fr(g,'#71838a',x,y+5,1,53);
  if(glazed)fr(g,'#aaa9a3',0,y+59,TW,5);
 });
}));
slot('regents26Arch',[(g)=>{
 fr(g,'#354c63',0,0,TW,TH);
 flo(y=>{
  g.fillStyle='#597286';g.beginPath();g.moveTo(15,y+55);g.lineTo(15,y+26);
  g.arc(36,y+26,21,Math.PI,0);g.lineTo(57,y+55);g.closePath();g.fill();
  g.fillStyle='#263e4a';g.beginPath();g.moveTo(18,y+53);g.lineTo(18,y+26);
  g.arc(36,y+26,18,Math.PI,0);g.lineTo(54,y+53);g.closePath();g.fill();
  fr(g,'#a4a7a1',35,y+18,2,34);fr(g,'#779098',18,y+32,36,1);
 });
}]);
slot('loftsWall',[false,true].map(gallery=>(g)=>{
 fr(g,gallery?'#bec791':'#bfc2ae',0,0,TW,TH);
 for(let y=0;y<TH;y+=8){
  fr(g,'rgba(69,75,59,.15)',0,y,TW,1);
  for(let x=y%16?9:0;x<TW;x+=18)fr(g,'rgba(69,75,59,.13)',x,y,1,8);
 }
 flo(y=>{
  fr(g,'#6c7171',3,y,TW-8,5);
  const x=gallery?15:23;
  fr(g,'#555d5e',x-3,y+14,gallery?21:32,34);
  fr(g,'#6f8891',x,y+17,gallery?15:26,12);
  fr(g,'#3f5058',x,y+30,gallery?15:26,14);
  if(gallery){fr(g,'#277999',43,y+14,21,48);fr(g,'#4297b3',45,y+16,17,45);fr(g,'#c0c2bd',59,y+36,2,3)}
 });
}));
slot('stoneG',[['#d8742c'],['#2e86a8']].map(([c])=>(g)=>{fr(g,'#c7b08a',0,0,TW,TH);for(let y=0;y<TH;y+=8)fr(g,'rgba(120,95,60,.35)',0,y,TW,1);flo((y)=>{fr(g,'#2b2a28',8,y+26,56,24);fr(g,'#a89168',8,y+24,56,3)});fr(g,c,5,0,5,TH);fr(g,c,62,0,5,TH)}));
slot('garage',[(g)=>{fr(g,'#bdbab2',0,0,TW,TH);flo((y)=>{fr(g,'#3b3a38',3,y+30,66,20);fr(g,'#a9a69e',0,y+50,TW,5);fr(g,'#d0cdc5',0,y+24,TW,4)})}]);
slot('dobie',[(g)=>{fr(g,'#15191b',0,0,TW,TH);flo((y)=>{const q=g.createLinearGradient(0,y,0,y+38);q.addColorStop(0,'#3aa09a');q.addColorStop(1,'#1d5f66');g.fillStyle=q;g.fillRect(0,y+4,TW,36);fr(g,'rgba(255,255,255,.12)',0,y+4,TW,5)});for(let x=0;x<TW;x+=24)fr(g,'#0e1214',x,0,3,TH)}]);
slot('mall',[(g)=>{fr(g,'#e9e6df',0,0,TW,TH);flo((y,f)=>{fr(g,'#2b3a46',10,y+12,10,44);fr(g,'#2b3a46',30,y+12,10,44);fr(g,'#2b3a46',50,y+12,10,44);fr(g,'#d2cfc6',0,y+60,TW,4);if(f===0)fr(g,'#c8402e',10,y+56,50,2)})}]);
slot('vrioD',[(g)=>{fr(g,'#4b3b37',0,0,TW,TH);flo((y)=>{for(const x of[10,40]){fr(g,'#cfd6dc',x,y+12,20,30);fr(g,'#7d8a96',x+2,y+14,16,26);fr(g,'#6a5a55',x-2,y+42,24,3)}})}]);
slot('callT',[0,1].map(v=>(g)=>{if(v){fr(g,'#9b4a38',0,0,TW,TH);for(let y=0;y<TH;y+=5)fr(g,'rgba(60,20,15,.35)',0,y,TW,1);flo((y)=>{fr(g,'#e6e0d0',32,y+14,8,30)});return}
 fr(g,'#dcccb2',0,0,TW,TH);flo((y)=>{fr(g,'#c8b79a',0,y+58,TW,6);for(const x of[8,40]){fr(g,'#3d8f96',x,y+12,22,36);fr(g,'rgba(255,255,255,.22)',x,y+12,22,7);fr(g,'#9b4a38',x+10,y+12,2,36)}})}));
slot('louver',[(g)=>{fr(g,'#8a4636',0,0,TW,TH);flo((y)=>{for(let k=0;k<7;k++)fr(g,'#3a1f19',0,y+4+k*8,TW,3);fr(g,'#a55a45',0,y+60,TW,4)})}]);
slot('usaD',[['#60615f',false],['#60615f',true],['#ded6c8',false],['#ded6c8',true]].map(([wall,balcony])=>(g,R)=>{
 fr(g,wall,0,0,TW,TH);
 for(let x=1;x<TW;x+=4)fr(g,'rgba(40,41,40,.20)',x,0,1,TH);
 flo(y=>{
  if(y===0)fr(g,'#92918a',0,y,TW,3);
  for(const x of (balcony?[6,25,57]:[11,46])){
   fr(g,'#383f43',x,y+8,10,50);
   fr(g,GL[(R()*3)|0],x+1,y+9,8,46);
   fr(g,'#a7aaa8',x+1,y+32,8,2);
  }
  if(balcony){
   fr(g,'#484745',24,y+40,28,15);
   for(let x=25;x<52;x+=5)fr(g,'#aba49c',x,y+41,2,13);
   fr(g,'#a8a298',22,y+55,32,5);
  }
 });
}));
slot('usaP',[0,1].map(garage=>(g,R)=>{
 fr(g,garage?'#706f6c':'#a5a29b',0,0,TW,TH);
 flo(y=>{
  fr(g,'#95918b',0,y+54,TW,10);
  for(const x of [8,43]){
   fr(g,garage?'#384047':GL[(R()*3)|0],x,y+9,22,44);
   if(garage)for(let yy=y+11;yy<y+53;yy+=5)fr(g,'#515558',x,yy,22,1);
   fr(g,'#b0aca4',x+10,y+9,3,44);
  }
 });
}));
slot('union24Panel',[0,1,2,3].map(kind=>(g)=>{
 const cladding=['#4a4b4a','#646564','#c7c8c2','#6f716d'][kind];
 fr(g,cladding,0,0,TW,TH);
 for(let x=0;x<TW;x+=11)fr(g,'rgba(38,40,40,.22)',x,0,1,TH);
 flo(y=>{
  const width=kind===2?21:35,x=(TW-width)/2;
  if(kind===0||kind===1){
   fr(g,kind===0?'#d3d3cb':'#a2a39d',x-3,y+11,width+6,43);
   fr(g,kind===0?'#e1e1d7':'#303537',0,y+54,TW*.52,3);
  }
  fr(g,'#41494b',x,y+14,width,37);
  fr(g,kind===3?'#596c76':'#668395',x+1,y+15,width-2,34);
  fr(g,'rgba(222,235,240,.24)',x+1,y+15,width-2,7);
 });
}));
slot('union24Rib',[(g)=>{
 fr(g,'#494542',0,0,TW,TH);
 for(let x=0;x<TW;x+=5){
  fr(g,'#4d4945',x,0,2,TH);
  fr(g,'#393837',x+2,0,1,TH);
 }
 flo(y=>fr(g,'#625d56',0,y+60,TW,2));
}]);
slot('nuecesLimestone',[0,1,2].map(kind=>(g,R)=>{
 fr(g,'#c9b38d',0,0,TW,TH);
 for(let yy=0;yy<TH;yy+=7){
  for(let x=-18;x<TW;x+=17)fr(g,['#b6a17d','#cebc9b','#d6c19a','#c1ac86'][(R()*4)|0],x+(yy%2)*8,yy+.4,16.5,6.4);
 }
 flo(y=>{
  if(kind===1){
   fr(g,'#544e43',4,y+4,64,52);
   for(let yy=y+9;yy<y+54;yy+=5)fr(g,'#6a6962',5,yy,62,1);
   for(const [x,color] of [[9,'#a3907e'],[21,'#b88963'],[35,'#8d9794'],[51,'#b4a599'],[62,'#777c77']])
    fr(g,color,x,y+1,4,61);
  }else if(kind===2){
   fr(g,'#404e52',18,y+8,10,44);
   fr(g,'#637783',19,y+9,8,40);
   fr(g,'#e1d2b2',19,y+29,8,1);
  }
 });
}));
slot('nuecesUpper',['#7f3f3e','#d8d9d4','#8b7468','#777b75'].map((wall,v)=>(g,R)=>{
 fr(g,wall,0,0,TW,TH);
 for(let y=0;y<TH;y+=5)fr(g,'rgba(22,22,23,.14)',0,y,TW,1);
 flo((y,f)=>{
  const windows=f%2===0?[[7,31],[42,22]]:[[13,21],[39,29]];
  for(const [x,w] of windows){
   fr(g,'#b7b8ad',x-1,y+18,w+2,25);
   fr(g,GL[(R()*3)|0],x,y+19,w,23);
   fr(g,'#aeb6ad',x+(w>>1),y+19,1,23);
   if(v===1&&R()<.38)fr(g,['#ba6849','#b8aa6c','#877e81'][(R()*3)|0],x+w,y+19,5,22);
  }
 });
}));
slot('ramblerWall',['#e3e2da','#965d49'].map((wall,brick)=>(g,R)=>{
 fr(g,wall,0,0,TW,TH);
 if(brick)for(let y=0;y<TH;y+=5)fr(g,'rgba(67,36,33,.22)',0,y,TW,1);
 else for(let y=0;y<TH;y+=16)for(let x=0;x<TW;x+=24){
  fr(g,['#deded7','#d3d4ce','#e4e2dc','#cbc9bb'][(R()*4)|0],x,y,23.7,15.7);
 }
 flo(y=>{
  for(const [x,w] of [[11,11],[30,16],[58,8]]){
   fr(g,'#21292d',x,y+11,w,45);
   fr(g,GL[(R()*3)|0],x+1,y+12,w-2,42);
   fr(g,'#303b40',x+1,y+28,w-2,2);
  }
 });
}));
slot('ion',[0,1].map(v=>(g)=>{if(v){fr(g,'#a9aaa8',0,0,TW,TH);flo((y)=>{fr(g,'#4a4d50',30,y+14,10,36)});return}
 fr(g,'#ecebe6',0,0,TW,TH);flo((y)=>{for(const x of[10,40]){fr(g,'#b86a3c',x-2,y+10,22,44);fr(g,'#34495a',x,y+12,18,40);fr(g,'rgba(255,255,255,.18)',x,y+12,18,6)}})}));
slot('nineO',[0,1].map(v=>(g)=>{if(v){fr(g,'#dfe8f0',0,0,TW,TH);for(let k=0;k<8;k++)fr(g,k%2?'#3f78a8':'#a9c4dc',0,k*32,TW,32);flo((y)=>{fr(g,'#2d3a46',22,y+14,26,34);fr(g,'#f1f4f7',20,y+12,30,2)});return}
 fr(g,'#c8602e',0,0,TW,TH);for(let x=0;x<TW;x+=4)fr(g,'rgba(80,30,10,.25)',x,0,1,TH);flo((y)=>{fr(g,'#f2f2f0',16,y+14,40,32);fr(g,'#7d95a8',19,y+17,34,26);fr(g,'#f2f2f0',35,y+17,2,26)})}));
slot('curtain',[0,1].map(v=>(g)=>{fr(g,v?'#3f6b78':'#5e8296',0,0,TW,TH);for(let x=0;x<TW;x+=18)fr(g,'#35505f',x,0,2,TH);flo((y)=>{fr(g,'#82979f',0,y+50,TW,14);fr(g,'rgba(255,255,255,.14)',0,y+4,TW,16)})}));
slot('panel',[0,1].map(v=>(g)=>{fr(g,'#cfd3d5',0,0,TW,TH);flo((y)=>{fr(g,'#2f3f4d',6,y+16,60,28);fr(g,'#cfd3d5',30,y+16,2,28);fr(g,'#cfd3d5',48,y+16,2,28);fr(g,'rgba(255,255,255,.14)',6,y+16,60,6)});if(v)fr(g,'#d9722a',0,64,24,64)}));
/* Address-matched facade palettes. Four floors per tile, using the existing atlas. */
const apartmentBay=({wall,frame,glass,base,joint,rail})=>(g)=>{
 fr(g,wall,0,0,TW,TH);
 if(joint)for(let y=0;y<TH;y+=6)fr(g,joint,0,y,TW,1);
 flo((y,f)=>{
  if(f===0&&base)fr(g,base,0,y,TW,64);
  for(const x of[8,40]){
   fr(g,frame,x-2,y+9,26,42);
   fr(g,glass,x,y+11,22,37);
   fr(g,'rgba(230,245,250,.25)',x,y+11,22,8);
   fr(g,frame,x+10,y+11,2,37);
  }
  if(rail){
   fr(g,rail,5,y+38,62,3);
   for(let x=5;x<67;x+=6)fr(g,rail,x,y+39,1,16);
   fr(g,frame,4,y+55,64,3);
  }
 });
};
slot('rio2215',[{wall:'#c1a787',base:'#805e4b',frame:'#343331',glass:'#678394',joint:'#9d8773'},{wall:'#e2d6bf',base:'#805e4b',frame:'#413b35',glass:'#6c8492',rail:'#343331'}].map(apartmentBay));
slot('signature',[{wall:'#393d43',frame:'#22272b',glass:'#5e7d98'},{wall:'#d8d8d4',frame:'#303438',glass:'#597893'}].map(apartmentBay));
slot('pearl',[{wall:'#e9e3d7',base:'#6d6558',frame:'#71695e',glass:'#739099'},{wall:'#d8c9b1',base:'#6d6558',frame:'#eee8db',glass:'#5c7988',rail:'#847767'}].map(apartmentBay));
slot('cooperative',[{wall:'#eee9d9',frame:'#435b48',glass:'#526878',joint:'#d4cebc'},{wall:'#efe7cf',frame:'#6e654c',glass:'#506472',joint:'#d4c7a8'}].map(apartmentBay));
slot('muze',[{wall:'#e7e8e6',frame:'#2c3337',glass:'#6f8a9b'},{wall:'#6d747b',frame:'#252a2f',glass:'#7992a1'}].map(apartmentBay));
slot('nuecesUpper',[
 {wall:'#984a43',frame:'#d3c9be',glass:'#537080',joint:'#89453f'},
 {wall:'#c9b492',frame:'#ddd1b9',glass:'#536a76',joint:'#b3a080'},
].map(apartmentBay));
slot('nuecesMasonry',['#ccb793','#996f5c'].map((wall)=>(g)=>{
 fr(g,wall,0,0,TW,TH);
 for(let y=0;y<TH;y+=6){
  fr(g,'rgba(87,62,46,.32)',0,y,TW,1);
  for(let x=(y%12?0:12);x<TW;x+=24)fr(g,'rgba(87,62,46,.25)',x,y,1,6);
 }
 flo(y=>{
  fr(g,'#885e4e',10,y+7,52,45);
  fr(g,'#d3cab8',13,y+9,46,40);
  fr(g,'#566f7d',16,y+12,40,34);
  for(const x of[28,42])fr(g,'#d3cab8',x,y+12,2,34);
  fr(g,'#d3cab8',16,y+23,40,2);
 });
}));
slot('montage',[(g)=>{
 fr(g,'#4e4e51',0,0,TW,TH);
 flo((y,f)=>{
  const wall=f===0?'#edece3':'#48494c',joint=f===0?'#d3d1c9':'#626367';
  fr(g,wall,0,y,TW,64);
  for(let k=0;k<64;k+=7)fr(g,joint,0,y+k,TW,1);
  fr(g,'#292f31',25,y+9,22,44);
  fr(g,'#70858e',27,y+11,18,39);
  fr(g,wall,35,y+11,2,39);
 });
}]);
slot('rioSquare',[apartmentBay({wall:'#a0bdcb',base:'#a79b88',frame:'#e2e1d9',glass:'#68828f',rail:'#495a61'})]);
slot('villasNu',['#4a626e','#a28b7c','#c6b7a2','#c2b396'].map((wall,kind)=>(g,R)=>{
 fr(g,wall,0,0,TW,TH);
 if(kind===0){
  fr(g,'#a28b7c',0,0,8,TH);
  fr(g,'#a28b7c',64,0,8,TH);
 }else if(kind>=2){
  for(let y=0;y<TH;y+=7)for(let x=-13;x<TW;x+=13)
   fr(g,R()<.44?'#b4a388':'#cabca4',x+(y%14?6:0),y+.55,12.3,6.1);
 }
 flo(y=>{
  const w=kind===3?20:kind===1?24:39,x=(TW-w)/2,h=kind===3?8:kind===1?22:31;
  fr(g,'#303638',x-1,y+15,w+2,h+2);
  fr(g,'#4b646b',x,y+16,w,h);
  fr(g,'#729095',x,y+17,w,Math.min(7,h-1));
  fr(g,'#343e40',35,y+16,2,h);
  if(kind===0)fr(g,'#c4b9a9',x-2,y+13,w+4,3);
 });
}));
slot('villas26',['#d4c4a3','#b84c38','#867c73','#c29371','#9b9291'].map((wall,kind)=>(g,R)=>{
 fr(g,wall,0,0,TW,TH);
 if(kind===4)for(let y=0;y<TH;y+=16)for(let x=-18;x<TW;x+=18)
  fr(g,y%64>=49?'#454952':R()<.5?'#a39f9b':'#918a85',x+(y%32?9:0),y+.5,17,15);
 flo(y=>{
  if(kind===4)return;
  const width=kind===2?22:kind===1?34:47,left=(TW-width)/2;
  fr(g,'#3a3939',left-1,y+13,width+2,31);
  fr(g,'#537079',left,y+14,width,29);
  fr(g,'#869ca0',left+1,y+14,width-2,8);
  fr(g,'#bab3a5',35,y+14,2,28);
  fr(g,'#4c5150',left,y+28,width,1.5);
 });
}));
slot('texan26',['#c7cbca','#afb1ae','#60605b','#cc813d','#5f6767'].map((wall,kind)=>(g,R)=>{
 fr(g,wall,0,0,TW,TH);
 if(kind===2)for(let y=0;y<TH;y+=5)for(let x=-15;x<TW;x+=14)
  fr(g,['#7e7b72','#5b5e5c','#777570'][Math.floor(R()*3)],x+(y%10?7:0),y+.55,13.25,4.1);
 else for(let y=0;y<TH;y+=5)fr(g,'rgba(48,50,50,.17)',0,y,TW,1);
 flo(y=>{
  if(kind===2)return;
  const left=kind===4?8:17,width=kind===4?56:38;
  fr(g,'#797c79',left-2,y+11,width+4,kind===4?45:40);
  fr(g,'#48636c',left,y+13,width,kind===4?41:37);
  fr(g,'#89999b',left+1,y+13,width-2,9);
  fr(g,'#b0b2ab',left+width/2,y+13,2,kind===4?41:37);
 });
}));
slot('pearl21',['#3d403e','#ab9b80','#abb26d','#d0be64','#909b9b','#367b9c','#a74e30'].map((wall,kind)=>(g,R)=>{
 fr(g,wall,0,0,TW,TH);
 if(kind<2)for(let y=0;y<TH;y+=6)for(let x=-14;x<TW;x+=14)
  fr(g,R()<.45?'rgba(11,12,12,.16)':'rgba(237,224,198,.11)',x+(y%12?7:0),y+.7,13.2,4.65);
 if(kind>=4)for(let x=0;x<TW;x+=17)fr(g,'rgba(32,38,38,.19)',x,0,1,TH);
 flo(y=>{
  const left=kind===5?11:24,width=kind===5?50:24;
  fr(g,kind===0?'#908e82':'#626964',left-2,y+12,width+4,40);
  fr(g,'#526b72',left,y+14,width,36);
  fr(g,'#829ba0',left+1,y+14,width-2,11);
  fr(g,'#a2a7a0',left,y+31,width,2);
 });
}));
slot('taos',['#c5b695','#bfad8e','#c6bca4','#8e6d53'].map((wall,kind)=>(g,R)=>{
 fr(g,wall,0,0,TW,TH);
 for(let y=0;y<TH;y+=4)for(let x=-17;x<TW;x+=17)
  fr(g,R()<.48?'rgba(74,67,51,.15)':'rgba(247,232,206,.14)',x+(y%8?8.5:0),y+.55,16.4,3.4);
 if(kind===0||kind===3)return;
 flo(y=>{
  const w=kind===2?34:47,x=(TW-w)/2;
  fr(g,'#767269',x-2,y+13,w+4,37);
  fr(g,'#283e47',x,y+15,w,33);
  fr(g,'#425b63',x+1,y+16,w-2,10);
  fr(g,'#1e2d31',x+w/2,y+15,2.5,33);
  fr(g,'#2d3b3d',x,y+32,w,2.2);
  fr(g,'#b2aa95',x-4,y+49,w+8,3);
 });
}));
slot('upcBrick',[(g,R)=>{
 fr(g,'#b5936e',0,0,TW,TH);
 const tones=['#b69472','#ad8968','#c3a784','#bf9b75','#ac8265','#c4a886'];
 for(let y=0;y<TH;y+=2)for(let x=-6;x<TW;x+=6)
  fr(g,tones[Math.floor(R()*tones.length)],x+(y%4?3:0),y+.19,5.85,1.72);
}]);
slot('nineRio',['#e0ded6','#d5dad7','#a9c0cb','#90b0c2','#abc0c9'].map((wall,kind)=>(g,R)=>{
 fr(g,wall,0,0,TW,TH);
 const court=kind===4;
 for(let y=0;y<TH;y+=court?7:15)fr(g,'rgba(70,86,91,.24)',0,y,TW,.72);
 if(!court)for(let x=0;x<TW;x+=24)fr(g,'rgba(70,86,91,.16)',x,0,.72,TH);
 flo(y=>{
  const wide=kind===4||R()>.67,w=wide?24:15,x=wide?23:13+R()*29,top=y+15;
  fr(g,court?'#47728e':'#c6cbca',x-2,top-2,w+4,37);
  fr(g,'#3f555c',x,top,w,33);
  fr(g,'#78929a',x+1,top+1,w-2,10);
  fr(g,'#adbabc',x,top+16,w,2);
  if(wide)fr(g,'#afbbb9',x+w/2,top,1.4,33);
  if(!court)fr(g,'#54636a',5,y+44,5,2.7);
 });
}));
const rr=s=>{let a=s>>>0;return()=>(a=(a*1664525+1013904223)>>>0)/4294967296};
const AH=Math.max(1024,Math.ceil(nSl/NC)*CH);
const ATL=canvas(AW,AH,(g)=>{g.fillStyle='#fff';g.fillRect(0,0,AW,AH);
 DRW.forEach((fn,k)=>{const x=(k%NC)*CW,y=AH-((k/NC|0)+1)*CH;
  g.save();g.beginPath();g.rect(x,y,CW,CH);g.clip();
  for(let dx=-1;dx<=1;dx++)for(let dy=-1;dy<=1;dy++){g.save();g.translate(x+PX+dx*TW,y+PY+dy*TH);fn(g,rr(k*977+13));g.restore()}
  g.restore()})});
ATL.anisotropy=4;
const AM=new T.MeshLambertMaterial({map:ATL,vertexColors:true,alphaTest:.4});
/* windows light up at night: dark blue texels, hashed per bay and floor */
if(typeof NIGHT!=='undefined'){AM.onBeforeCompile=s=>{s.uniforms.uN=NIGHT;
 s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 vWP;').replace('#include <project_vertex>','#include <project_vertex>\nvWP=(modelMatrix*vec4(transformed,1.)).xyz;');
 let f=s.fragmentShader.replace('#include <common>','#include <common>\nuniform float uN;varying vec3 vWP;float h21(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}');
 f=f.replace('#include <map_fragment>',`#include <map_fragment>
 vec3 gTx=diffuseColor.rgb;vec3 gEm=vec3(0.);
 #ifdef USE_MAP
 if(uN>.01){float lm=dot(gTx,vec3(.2126,.7152,.0722));
  if(gTx.b>gTx.r*1.06&&lm<.22){float h=h21(vec2(floor(vWP.x*.2778)+floor(vWP.z*.2778)*17.3,floor(vWP.y/3.2)*5.7));
   if(h<.4){float k=h21(vec2(h*91.7,3.1));gEm+=mix(vec3(1.,.72,.36),vec3(1.,.86,.6),k)*(.7+.6*k)*uN;}}}
 #endif`);
 f=f.replace('#include <emissivemap_fragment>','#include <emissivemap_fragment>\ntotalEmissiveRadiance+=gEm;');s.fragmentShader=f};AM.customProgramCacheKey=()=>'wcs-night'}
/* tile uv. Tile floors are counted from the bottom; px = height in pixels of the part used */
const cellOf=(name,v)=>{const k=SL[name].i+((v|0)%SL[name].n),x=(k%NC)*CW+PX,y=AH-((k/NC|0)+1)*CH+PY;return{uL:(x+.7)/AW,uR:(x+TW-.7)/AW,vb:1-(y+TH-.6)/AH,y,x}};
const vTop=(c,px)=>1-(c.y+TH-px)/AH;
/* ---------------- sign sheet: plain letters, white on clear; vertex colour tints them ---------------- */
const SGN=[],SW=1024,SRH=64;
const sgnIdx=t=>{let i=SGN.indexOf(t);if(i<0){i=SGN.length;SGN.push(t)}return i};
/* ---------------- roster ---------------- */
/* fl = storeys above ground when the footprint height is a lidar default; pod = podium storeys incl. retail floor; set = tower setback (m) */
// Address-specific exterior details from the Austin North Central survey.
const SALADO_FRONTAGES={
 2607:{wall:'#7c965e',trim:'#e9d4ac',door:'#69442e',roof:'cross',porch:.47,posts:2,bays:[.16,.82]},
 2609:{wall:'#3b7b9e',trim:'#f3d8a9',door:'#a16746',roof:'front',porch:.22,posts:0,bays:[.21,.79],entryGable:true,sashCols:3},
 2623:{wall:'#938477',trim:'#e0d9ca',door:'#343a3a',roof:'hip',porch:.37,posts:2,stories:2,shutters:'#6e716a',finish:'brick',bays:[.20,.80]},
 2704:{wall:'#59636e',trim:'#e0dfd9',door:'#3a4b54',roof:'flat',stories:3,apartments:true},
 2800:{wall:'#9c9ea1',trim:'#eae7dd',door:'#82443c',roof:'gambrel',porch:.66,posts:5,flatPorch:true,bays:[.16,.34,.67,.84]},
 2802:{wall:'#8d9691',trim:'#d7d5ca',door:'#9d4a39',roof:'cross',porch:.23,posts:1,bays:[.18,.72,.87],finish:'shingles'},
 2811:{wall:'#ddd9ce',trim:'#dfded1',door:'#5f776e',roof:'hip',porch:.30,posts:2,stories:2,stairs:true,bays:[.19,.78]},
 2813:{wall:'#b3a382',trim:'#8c6253',door:'#3f4e56',roof:'hip',porch:.09,posts:0,arch:true,finish:'flat',fence:'#768083',bays:[.19,.37],offset:.69,highGable:true},
 2815:{wall:'#b3ac9c',trim:'#ded8c9',door:'#686557',roof:'cross',porch:.32,posts:2,fence:'#7e8887',corrugated:true,bays:[.18,.69,.87]},
 2817:{wall:'#a8a597',trim:'#d8d4c4',door:'#8d4537',roof:'cross',porch:.55,posts:3,piers:'#9b5d47',bays:[.20,.81],offset:.59},
 2818:{wall:'#b8a781',trim:'#e6decb',door:'#909184',roof:'cross',porch:.22,posts:3,balustrade:true,bays:[.20,.73,.87],offset:.47,entryGable:true},
 2819:{wall:'#899179',trim:'#e0dbbd',door:'#745541',roof:'cross',porch:.66,posts:2,piers:'#97614f',bays:[.16,.73,.88],offset:.43},
 2820:{wall:'#aca99a',trim:'#c9c5b2',door:'#788079',roof:'front',porch:.28,posts:0,bays:[.17,.73],offset:.42,chimney:true,paintedSteps:'#9b5141'},
 2822:{wall:'#b7afa2',trim:'#e2ded0',door:'#7a6b5f',roof:'cross',porch:.26,posts:2,piers:'#b18d7a',bays:[.21,.69,.85]},
 2823:{wall:'#aba9a0',trim:'#c9c9bb',door:'#645f54',roof:'clipped',porch:.21,posts:2,bays:[.18,.83],offset:.48,entryGable:true,smallAwnings:true,finish:'flat'},
 2825:{wall:'#b0a16d',trim:'#e0d5ad',door:'#764b3a',roof:'front',porch:.53,posts:2,bays:[.19,.79]},
 2826:{wall:'#b7a78c',trim:'#e8e1cc',door:'#655b4d',roof:'cross',porch:.62,posts:3,piers:'#9d624e',bays:[.15,.31,.81],offset:.64},
 2827:{wall:'#d1d6d3',trim:'#e7e6e0',door:'#704c3f',roof:'cross',porch:.72,posts:0,arch:true,finish:'shingles',highGable:true,bays:[.22,.80]},
 2828:{wall:'#929783',trim:'#e0e1d2',door:'#5c635a',roof:'hip',porch:.38,posts:2,flatPorch:true,bays:[.25,.76],offset:.36},
 2829:{wall:'#355167',trim:'#ddd4be',door:'#7b4139',roof:'cross',porch:.80,posts:3,bays:[.18,.72,.89],offset:.32,paintedSteps:'#5d6670',shutters:'#7d5149'},
 2830:{wall:'#a99d8f',trim:'#ded2b9',door:'#8a543a',roof:'side',porch:.34,posts:2,entryGable:true,bays:[.19,.80]},
 2832:{wall:'#9b9e96',trim:'#d1d3c9',door:'#91613f',roof:'side',porch:.26,posts:2,dormers:true,bays:[.19,.78]},
 2834:{wall:'#70816d',trim:'#a68b62',door:'#3e6182',roof:'cross',porch:.55,posts:3,fence:'#89795e',bays:[.18,.69,.86]},
 2836:{wall:'#94a3a0',trim:'#efeae0',door:'#754b31',roof:'front',porch:.18,posts:4,stories:2,balustrade:true,flatPorch:true,pairedGable:true,bays:[.25,.77],sashCols:3},
};

// Pearl Street photo sheets 1131–1156 in the Austin North Central survey.
const PEARL_FRONTAGES={
 1906:{name:'Opsis Co-op',wall:'#944e43',finish:'brick',trim:'#d8c7b5',door:'#554e49',roof:'flat',stories:3,apartments:'opsis'},
 2105:{wall:'#dedcd1',trim:'#e0dcca',door:'#69544b',roof:'front',porch:.36,posts:2,entryGable:true,bays:[.22,.79],highGable:true,offset:.67},
 2212:{wall:'#beb394',trim:'#e5ded0',door:'#4c5c52',roof:'hip',porch:.22,posts:2,stories:2,flatPorch:true,bays:[.24,.70,.87],shutters:'#596259',fence:'#8e7963'},
 2514:{wall:'#9fa29a',trim:'#e1dfd6',door:'#4d524d',roof:'hip',porch:.36,posts:2,stories:2,flatPorch:true,balustrade:true,bays:[.20,.78]},
 2810:{wall:'#93967f',trim:'#d9d5c5',door:'#536050',roof:'side',porch:.18,posts:0,curvedCanopy:true,bays:[.15,.38,.73,.87],offset:.55},
 2812:{wall:'#b7aa81',trim:'#e1dbca',door:'#536655',roof:'side',porch:.19,posts:0,curvedCanopy:true,bays:[.20,.41,.75,.89],offset:.61,chimney:true},
 2814:{wall:'#64787f',trim:'#d6dbd5',door:'#735644',roof:'cross',porch:.32,posts:2,bays:[.18,.77],rail:'#587274'},
 2824:{wall:'#977f6e',trim:'#b1a598',door:'#3d5457',roof:'side',porch:.12,posts:2,flatPorch:true,fence:'#796e62',bays:[.22,.77],chimney:true},
 2828:{wall:'#aaa9a4',trim:'#e7e2d9',door:'#676052',roof:'cross',porch:.33,posts:2,bays:[.16,.30,.75,.87]},
 2830:{wall:'#acaba2',trim:'#ded9cb',door:'#483f35',roof:'side',porch:.31,posts:2,bays:[.18,.82],entryGable:true,balustrade:true},
 2831:{wall:'#b8a28e',trim:'#d3c1a9',door:'#735747',roof:'cross',porch:.43,posts:2,finish:'brick',bays:[.19,.76],shutters:'#494442'},
 2832:{wall:'#a38b73',trim:'#b1a184',door:'#625a48',roof:'cross',porch:.45,posts:2,piers:'#968371',bays:[.19,.75],offset:.42},
 2833:{wall:'#9b9e83',trim:'#d0c6ae',door:'#5d5748',roof:'cross',porch:.47,posts:2,piers:'#806f62',bays:[.23,.75]},
 2834:{wall:'#a97a57',trim:'#dccbb4',door:'#7c5943',roof:'cross',porch:.50,posts:2,piers:'#997f60',bays:[.20,.78],fence:'#7d7467'},
 2836:{wall:'#b2a69a',trim:'#e3e0d5',door:'#645e54',roof:'cross',porch:.48,posts:2,piers:'#a39b8f',bays:[.19,.79],offset:.61},
 2837:{wall:'#79a49f',trim:'#63a39c',door:'#655a58',roof:'front',porch:.40,posts:2,bays:[.16,.38,.80],offset:.61,chimney:true},
 2838:{wall:'#b4c0c3',trim:'#eeeee3',door:'#667679',roof:'cross',porch:.49,posts:2,piers:'#dddcd0',bays:[.19,.34,.81],offset:.64},
 2840:{wall:'#adb9a4',trim:'#ece9df',door:'#655e52',roof:'clipped',porch:.35,posts:2,piers:'#dddace',bays:[.20,.32,.83],offset:.63},
 2842:{wall:'#c7c3b8',trim:'#e2dace',door:'#576f74',roof:'side',porch:.32,posts:2,flatPorch:true,bays:[.22,.81]},
};

const SAN_GABRIEL_FRONTAGES={
 2825:{wall:'#8a8880',finish:'flat',trim:'#b1ada1',door:'#63564f',roof:'flat',stories:2,porch:.44,posts:0,bays:[.20,.79]},
 2826:{wall:'#a6a588',trim:'#635c4e',door:'#554a3c',roof:'cross',highGable:true,arch:true,porch:.48,posts:0,bays:[.19,.38,.86],offset:.66,chimney:true,fence:'#685a48'},
 2828:{wall:'#ab9982',trim:'#9caeb1',door:'#62645c',roof:'front',porch:.16,posts:0,bays:[.21,.77],fence:'#76634f'},
 2829:{wall:'#b4b483',finish:'flat',trim:'#eee5d0',door:'#515849',roof:'front',stories:2,porch:.29,posts:2,bays:[.18,.77],fence:'#50483e'},
 2830:{wall:'#a2a087',finish:'flat',trim:'#e2dac2',door:'#4e5749',roof:'side',porch:.34,posts:0,arch:true,bays:[.20,.79],chimney:true},
 2831:{wall:'#87908b',trim:'#c1c1b4',door:'#595a50',roof:'side',stories:2,porch:.27,posts:0,bays:[.22,.79],fence:'#937d63'},
 2832:{wall:'#ae694d',finish:'brick',trim:'#e1dac9',door:'#6b5947',roof:'front',stories:2,porch:.58,posts:2,flatPorch:true,balustrade:true,bays:[.18,.75],shutters:'#deddd1',offset:.36},
 2834:{wall:'#a3a896',trim:'#dedcd0',door:'#53645a',roof:'cross',porch:.30,posts:2,piers:'#a29a87',bays:[.20,.76],entryGable:true},
 2835:{wall:'#a5a692',trim:'#c1c6bb',door:'#62665e',roof:'side',porch:.22,posts:0,bays:[.20,.76],claddingAbove:'#8299a5',stories:2},
 2836:{wall:'#a3ab91',trim:'#ddd9c6',door:'#4b6152',roof:'cross',porch:.32,posts:2,piers:'#986d57',bays:[.22,.74],entryGable:true,highGable:true,chimney:true,offset:.44},
 2837:{wall:'#b9bbba',trim:'#e3dfd5',door:'#5d4c47',roof:'side',porch:.19,posts:0,bays:[.20,.75],offset:.60},
 2839:{wall:'#c3c6c5',trim:'#4d5a62',door:'#716055',roof:'cross',porch:.50,posts:0,entryGable:true,bays:[.19,.75],shutters:'#546068',paintedSteps:'#855b49'},
 2840:{wall:'#b6bcb7',trim:'#d6e0d3',door:'#506258',roof:'side',porch:.21,posts:2,flatPorch:true,bays:[.20,.75],fence:'#686955'},
 2841:{wall:'#7b8b92',trim:'#c5cdcf',door:'#4d676a',roof:'side',stories:2,porch:.19,posts:0,bays:[.27,.73]},
 2844:{wall:'#9c9883',trim:'#d2d0bf',door:'#70645d',roof:'side',stories:2,porch:.34,posts:2,flatPorch:true,bays:[.17,.47,.82],offset:.64},
 2845:{wall:'#cecbb9',trim:'#ede8d7',door:'#58594c',roof:'side',porch:.18,posts:2,flatPorch:true,bays:[.19,.76],wallAccent:'#a9775a'},
};
const SHOAL_CREST_FRONTAGES={
 2827:{wall:'#b0b2a8',trim:'#dedbd0',door:'#776558',roof:'cross',porch:.48,posts:2,piers:'#a87057',bays:[.18,.78],offset:.68},
 2829:{wall:'#a7a89d',trim:'#d7ccad',door:'#815747',roof:'front',stories:2,porch:.42,posts:2,flatPorch:true,piers:'#8a7a66',bays:[.18,.81],offset:.60},
 2831:{wall:'#aeb9ba',trim:'#e1ded1',door:'#58695e',roof:'side',porch:.16,posts:0,bays:[.18,.77],fence:'#8a7765'},
 2833:{wall:'#b28465',finish:'brick',trim:'#c9c4a9',door:'#64553e',roof:'side',porch:.29,posts:2,flatPorch:true,bays:[.21,.78],piers:'#a47c67'},
 2834:{wall:'#a1a399',trim:'#c9c7b7',door:'#546459',roof:'hip',porch:.30,posts:0,bays:[.19,.75],shutters:'#677364'},
 2835:{wall:'#a46150',finish:'brick',trim:'#ddd5ba',door:'#555944',roof:'hip',porch:.44,posts:0,bays:[.19,.70,.87],offset:.43},
 2838:{wall:'#a2b3be',trim:'#ece6d3',door:'#656a6a',roof:'cross',porch:.35,posts:2,piers:'#ac7463',bays:[.16,.36,.80],offset:.61},
 2839:{wall:'#75897b',trim:'#e0ddcc',door:'#555945',roof:'side',porch:.48,posts:0,arch:true,entryGable:true,bays:[.16,.36,.76,.88],chimney:true},
 2841:{wall:'#a7a58c',trim:'#ded8bf',door:'#67674c',roof:'cross',porch:.42,posts:0,arch:true,entryGable:true,bays:[.22,.78],offset:.60},
 2842:{wall:'#67838b',trim:'#dfdfd4',door:'#963d39',roof:'cross',porch:.31,posts:0,arch:true,entryGable:true,bays:[.16,.62,.78,.88],offset:.37},
 2847:{wall:'#c4c7c0',trim:'#e9e8d7',door:'#5f6e65',roof:'side',porch:.10,posts:0,bays:[.16,.76],carport:true,fence:'#ada89b'},
 2848:{wall:'#817d72',trim:'#e4e0d1',door:'#5c5449',roof:'cross',porch:.43,posts:2,piers:'#9e8d78',bays:[.16,.37,.78],fence:'#99948a',offset:.64},
};

const WEST_29_FRONTAGES={
 801:{wall:'#91a6ae',trim:'#e4e3d6',door:'#667270',roof:'front',porch:.35,posts:0,bays:[.16,.33,.76],chimney:true},
 805:{wall:'#aeb58b',trim:'#e5e1d0',door:'#705c46',roof:'side',porch:.36,posts:2,bays:[.22,.75],dormers:true,entryGable:true,fence:'#d9d7ca'},
 807:{wall:'#c7c5b8',trim:'#e2ddcd',door:'#535d56',roof:'front',porch:.52,posts:2,bays:[.20,.76],balustrade:true,entryGable:true},
 809:{wall:'#b2b1ac',trim:'#dddcd1',door:'#695d55',roof:'cross',porch:.39,posts:2,bays:[.18,.76],entryGable:true},
 905:{wall:'#c2b7a1',trim:'#e2dfd2',door:'#597164',roof:'side',porch:.29,posts:2,bays:[.22,.78],entryGable:true,chimney:true,shutters:'#697868'},
};
const SAN_PEDRO_FRONTAGES={
 2808:{wall:'#c0bfbc',trim:'#dedbd0',door:'#65574d',roof:'side',stories:2,porch:.18,posts:0,bays:[.17,.78]},
 2810:{wall:'#b5b8b3',trim:'#e7e9e1',door:'#536660',roof:'front',stories:2,porch:.28,posts:3,flatPorch:true,bays:[.17,.40,.76],shutters:'#46524d'},
 2818:{wall:'#8d9290',finish:'flat',trim:'#bdbdb2',door:'#475b56',roof:'flat',stories:2,porch:.15,posts:0,bays:[.20,.80],fence:'#7a7162'},
};

const DAVID_FRONTAGES={
 1900:{wall:'#a9a89d',trim:'#d3cbb4',door:'#635e4a',roof:'hip',porch:.45,posts:4,flatPorch:true,bays:[.16,.35,.75,.88],balustrade:true},
 1901:{wall:'#a6b4b6',trim:'#dddcc9',door:'#5f663f',roof:'cross',porch:.27,posts:2,bays:[.18,.37,.84],offset:.62},
 1902:{wall:'#a7a7a4',trim:'#e6e0d4',door:'#565858',roof:'side',porch:.38,posts:2,flatPorch:true,bays:[.18,.80],chimney:true},
 1904:{wall:'#a5acab',trim:'#e1dfd1',door:'#626d60',roof:'hip',porch:.22,posts:0,bays:[.17,.32,.75,.89],offset:.62},
 1906:{wall:'#c6c5bc',claddingAbove:'#dcdad2',finish:'flat',trim:'#5d625e',door:'#5e6461',roof:'flat',stories:2,porch:.05,posts:0,bays:[.18,.72]},
 1907:{wall:'#718984',trim:'#b6bfad',door:'#657471',roof:'cross',porch:.50,posts:2,bays:[.19,.81],offset:.64,carport:true},
 1908:{wall:'#bfc3bf',claddingAbove:'#d8dad3',finish:'flat',trim:'#5c6463',door:'#616967',roof:'flat',stories:2,porch:.05,posts:0,bays:[.22,.74]},
 1909:{wall:'#758a87',trim:'#d5dbd3',door:'#8b463f',roof:'front',porch:.57,posts:3,bays:[.18,.74],balustrade:true,highGable:true},
 1910:{wall:'#aab0ab',trim:'#e0dfd0',door:'#5d6c63',roof:'side',porch:.31,posts:2,bays:[.18,.76,.88],offset:.37,wallAccent:'#526b59',chimney:true},
 1911:{wall:'#898b7d',finish:'flat',trim:'#b9b7a5',door:'#625b4d',roof:'flat',porch:.21,posts:0,bays:[.17,.77]},
 1912:{wall:'#b4b3a7',trim:'#e5ded0',door:'#71645e',roof:'cross',porch:.27,posts:2,bays:[.18,.34,.78],offset:.67},
 1916:{wall:'#cecab6',trim:'#e5ded1',door:'#884c43',roof:'hip',porch:.36,posts:4,bays:[.16,.34,.70,.86],flatPorch:true},
 1917:{wall:'#9e9585',trim:'#bfb29e',door:'#625c50',roof:'front',stories:2,porch:.37,posts:2,bays:[.18,.38,.76]},
};
const WEST_22_FRONTAGES={
 608:{wall:'#c7c6ba',trim:'#e7e1d1',door:'#7a604c',roof:'hip',porch:.41,posts:3,flatPorch:true,bays:[.18,.36,.77,.88],dormers:true},
 704:{wall:'#c0c5bf',trim:'#e3dfd2',door:'#536659',roof:'front',porch:.32,posts:0,bays:[.19,.76],fence:'#899181'},
 908:{wall:'#b8b69f',trim:'#d8d8c9',door:'#5c6d6c',roof:'cross',porch:.46,posts:2,bays:[.19,.78],entryGable:true},
 909:{wall:'#b19a75',finish:'brick',trim:'#d2ba96',door:'#82493e',roof:'hip',stories:2,porch:.12,posts:2,bays:[.19,.77,.89],entryGable:true,chimney:true,offset:.40},
 1004:{wall:'#aeb6b2',trim:'#e5e2d8',door:'#58645d',roof:'front',stories:2,porch:.23,posts:2,piers:'#a69c83',bays:[.23,.76],flatPorch:true},
 1005:{wall:'#a3a293',trim:'#d8d2c3',door:'#615547',roof:'cross',porch:.51,posts:2,bays:[.20,.77],fence:'#898370'},
 1006:{wall:'#a79c75',trim:'#e7dfc9',door:'#795043',roof:'front',porch:.55,posts:2,piers:'#a96254',bays:[.18,.79],balustrade:true,highGable:true},
 1010:{wall:'#c1c0ad',trim:'#dedbd1',door:'#62706a',roof:'cross',porch:.22,posts:0,bays:[.16,.77],entryGable:true,chimney:true},
 1104:{wall:'#96a6ac',trim:'#e3ddcf',door:'#516866',roof:'hip',porch:.39,posts:0,bays:[.16,.34,.73,.88],arch:true,curvedCanopy:true,fence:'#636c60'},
 1108:{wall:'#aba68f',trim:'#a39e87',door:'#655e49',roof:'flat',stories:2,porch:.17,posts:0,bays:[.19,.73],fence:'#d3d5cb'},
 1114:{wall:'#b0b8ba',trim:'#e2e6dc',door:'#7a594b',roof:'side',porch:.33,posts:3,flatPorch:true,bays:[.17,.34,.80],fence:'#a3ae9e'},
 1202:{wall:'#c4b293',finish:'brick',trim:'#ded9ca',door:'#73685c',roof:'hip',porch:.14,posts:0,bays:[.21,.75],offset:.62},
 1204:{wall:'#a8b2a0',finish:'flat',trim:'#c6bd9f',door:'#536350',roof:'hip',porch:.14,posts:0,bays:[.18,.64],arch:true,offset:.76},
 1205:{wall:'#3a5f78',trim:'#ede5cf',door:'#af9d49',roof:'hip',stories:2,porch:.19,posts:2,bays:[.2,.44,.78],offset:.64,balustrade:true,shedDormer:true,rail:'#393e3d'},
 1210:{wall:'#c7c3b5',trim:'#d8d4c4',door:'#625b4e',roof:'gambrel',porch:.28,posts:0,bays:[.16,.34,.71,.87],dormers:true,shutters:'#4e5354'},
};

const WEST_22_SURVEY_FRONTAGES=[
 ['1008 West 22nd Street',{wall:'#758a85',trim:'#e5dfca',door:'#4d5550',roof:'front',stories:2,porch:.12,posts:0,bays:[.19,.78],bracketAwning:true}],
 ['1012 West 22nd Street',{wall:'#d6d8d1',trim:'#efeee3',door:'#707b74',roof:'side',porch:.51,posts:2,flatPorch:true,bays:[.19,.78],frontDormer:true}],
 ['1100 West 22nd Street',{wall:'#344c68',trim:'#e2e0d2',door:'#646664',roof:'side',porch:.17,posts:0,bays:[.19,.38,.75,.87],shedDormer:true,chimney:true}],
 ['1102 West 22nd Street',{wall:'#535b51',trim:'#acb2a2',door:'#424a43',roof:'cross',porch:.28,posts:2,bays:[.24,.73],offset:.35}],
 ['1107 West 22nd Street',{wall:'#798689',trim:'#e1ddd1',door:'#e7e6db',roof:'hip',porch:.25,posts:0,finish:'shingles',bays:[.23,.77],offset:.62,frontDormer:true}],
 ['1100 West 22nd Half Street',{wall:'#a09a82',trim:'#e0d9c0',door:'#65564b',roof:'cross',porch:.34,posts:3,bays:[.18,.80],crossRail:true,screenPorch:true}],
 ['1106 West 22nd Half Street',{wall:'#746e5b',trim:'#aba48e',door:'#585e49',roof:'side',porch:.16,posts:2,flatPorch:true,bays:[.20,.76]}],
 ['1107 West 22nd Half Street',{wall:'#bbb2a4',trim:'#e6dfcc',door:'#785d4c',roof:'cross',porch:.51,posts:4,bays:[.18,.74,.86],offset:.51,entryGable:true}],
 ['1201 West 22nd Half Street',{wall:'#a18a73',trim:'#e8e2d4',door:'#746151',finish:'brick',roof:'hip',porch:.21,posts:0,bays:[.17,.33,.72,.85],offset:.54}],
 ['1203 West 22nd Half Street',{wall:'#8a9595',trim:'#e0dfd5',door:'#526268',roof:'front',porch:.44,posts:3,bays:[.17,.77],balustrade:true,fence:'#e7e5d9'}],
 ['910 West 22nd Half Street',{wall:'#b29170',finish:'brick',trim:'#b6a38c',door:'#53534b',roof:'hip',stories:2,porch:.36,posts:0,bays:[.23,.75],frontDormer:true,fence:'#3d4341'}],
 ['1101 West 22nd Half Street',{wall:'#b5987e',trim:'#d9d3c1',door:'#d4d6ca',roof:'hip',finish:'brick',porch:.41,posts:0,bays:[.18,.31,.82],offset:.66,entryGable:true}],
 ['1104 West 22nd Half Street',{wall:'#b9b8ae',trim:'#dedacf',door:'#ba8562',roof:'side',stories:2,porch:.26,posts:0,bays:[.18,.81],shutters:'#87877e',bracketAwning:true}],
 ['1105 West 22nd Half Street',{wall:'#abb9af',trim:'#dfded3',door:'#6d493e',roof:'side',porch:.46,posts:2,bays:[.21,.76],entryGable:true,arch:true}],
 ['1109 West 22nd Half Street',{wall:'#83939d',trim:'#dddcd2',door:'#555f62',roof:'cross',porch:.45,posts:2,bays:[.19,.73,.87],offset:.36,balustrade:true,entryGable:true,chimney:true,paintedSteps:'#795854'}],
 ['1111 West 22nd Half Street',{wall:'#a3adb0',trim:'#e0dfd3',door:'#657680',roof:'side',porch:.36,posts:0,bays:[.21,.78],dormers:true,entryGable:true}],
 ['1113 West 22nd Half Street',{wall:'#e5e3d9',trim:'#f0ede4',finish:'brick',roof:'side',porch:.20,remodeledPorch:true}],
 ['1113 West 22nd Half Street Cottage',{wall:'#e4e1d8',trim:'#efede6',door:'#4e615e',roof:'hip',stories:2,porch:.12,posts:1,bays:[.21,.76],offset:.57,facing:[0,1]}],
 ['1114 West 22nd Half Street',{wall:'#8c9995',trim:'#dbcdb8',door:'#67685c',roof:'cross',porch:.38,posts:3,bays:[.18,.81],fence:'#796f5d',entryGable:true}],
 ['1115 West 22nd Half Street',{wall:'#8e6f60',finish:'masonry',trim:'#b6a38e',door:'#755c49',roof:'cross',porch:.20,posts:0,bays:[.22,.77],chimney:true,bracketAwning:true}],
 ['1200 West 22nd Half Street',{wall:'#a7b0ae',trim:'#e3dfd0',door:'#706250',roof:'hip',stories:2,porch:.49,posts:5,flatPorch:true,balustrade:true,bays:[.16,.33,.67,.84],shutters:'#505a56'}],
 ['1202 West 22nd Half Street',{wall:'#d7d8d2',trim:'#e9e7db',door:'#895b48',roof:'side',porch:.29,posts:2,bays:[.18,.34,.71,.84],shutters:'#4d6658',entryGable:true,chimney:true}],
 ['1204 West 22nd Half Street',{wall:'#d5c8b8',trim:'#dfd9cd',door:'#963e34',roof:'side',porch:.29,posts:2,bays:[.21,.78],entryGable:true,shutters:'#746d66'}],
 ['1206 West 22nd Half Street',{wall:'#b9b181',trim:'#e3dac2',door:'#5e644f',roof:'cross',porch:.17,posts:2,bays:[.16,.37,.79],offset:.39}],
 ['1211 West 22nd Half Street',{wall:'#c3c8c5',trim:'#e1e0d6',door:'#5b6258',roof:'cross',porch:.32,posts:2,bays:[.20,.72,.86],offset:.37,shutters:'#52615e'}],
];

const GRAHAM_SURVEY_FRONTAGES=[
 ['705 Graham Place',{wall:'#c4b391',trim:'#e9e2c9',door:'#444846',texture:'casaWhiteBrick',roof:'hip',stories:2,porch:.24,bays:[.18,.78],offset:.57,barrelPorch:true}],
 ['707 Graham Place',{wall:'#b6a581',trim:'#e7ddbe',door:'#414441',texture:'casaWhiteBrick',roof:'cross',stories:2,porch:.27,bays:[.19,.76],offset:.46,barrelPorch:true}],
 ['709 Graham Place',{wall:'#b3ad92',trim:'#d0c8ad',door:'#4f614a',roof:'front',porch:.29,posts:2,bays:[.20,.71,.83],offset:.53,entryGable:true}],
 ['711 Graham Place',{wall:'#a4abad',trim:'#c9c9bc',door:'#884442',roof:'side',porch:.42,posts:2,bays:[.53,.81],offset:.31,porchOffset:.54,entryGable:true}],
 ['713 Graham Place',{wall:'#969083',trim:'#c6c3ad',door:'#54584f',roof:'side',porch:.23,posts:2,bays:[.16,.72,.84],offset:.46,entryGable:true,chimney:true,porchGlass:true}],
 ['715 Graham Place',{wall:'#a19a95',trim:'#ded7c7',door:'#74473f',roof:'front',stories:2,porch:.38,posts:0,bays:[.15,.36,.64,.85],offset:.50}],
];

const SAN_GABRIEL_RESIDENCES=[
 ['1906 San Gabriel Street',{wall:'#d6cbb4',trim:'#baad95',door:'#5b5344',roof:'front',finish:'flat',porch:.17,bays:[.18,.70,.81],arch:true,entryGable:true,highGable:true,offset:.47,facing:[1,0]}],
 ['1908 San Gabriel Street',{wall:'#8d9398',trim:'#dedbc9',door:'#696767',roof:'side',stories:2,porch:.55,bays:[.14,.33,.68,.87],offset:.61,doublePorch:true,dormers:true,facing:[1,0]}],
 ['1909 San Gabriel Street',{wall:'#b5b1a8',trim:'#ddd8ca',door:'#564e45',roof:'front',stories:2,porch:.44,posts:2,bays:[.20,.78],entryGable:true,offset:.64,facing:[-1,0]}],
 ['Hurt House',{wall:'#adb3b2',trim:'#e3e0d0',door:'#6b5a4e',roof:'hip',stories:2,porch:.61,bays:[.14,.35,.68,.87],offset:.54,doublePorch:true,victorianBay:true,facing:[1,0]}],
];

const LONGVIEW_SURVEY_FRONTAGES=[
 ['2200 Longview Street',{wall:'#d9dad1',trim:'#e8e2d0',door:'#63594e',roof:'cross',porch:.51,posts:3,piers:'#918071',bays:[.19,.76,.89],offset:.55,entryGable:true,facing:[0,1]}],
 ['2202 Longview Street',{wall:'#9e9893',trim:'#c4bba7',door:'#696356',roof:'side',porch:.42,posts:2,bays:[.18,.78],offset:.50,entryGable:true,facing:[1,0]}],
 ['2306 Longview Street',{wall:'#8e8f86',trim:'#c5c1b0',door:'#68574b',roof:'side',porch:.35,posts:2,bays:[.20,.76],offset:.49,entryGable:true,facing:[1,0]}],
 ['2308 Longview Street',{wall:'#bfb5a0',trim:'#e7dfc8',door:'#8d4d44',roof:'side',porch:.38,posts:2,bays:[.19,.78],offset:.52,entryGable:true,chimney:true,facing:[1,0]}],
 ['2311 Longview Street',{wall:'#d0c5ad',trim:'#e0d8c4',door:'#444a42',roof:'side',porch:.53,posts:4,bays:[.17,.78],offset:.53,flatPorch:true,facing:[-1,0]}],
 ['Patterson House',{wall:'#deded2',trim:'#e5e3d2',door:'#62645b',roof:'gambrel',stories:2,porch:.53,posts:3,bays:[.23,.73],offset:.52,flatPorch:true,shutters:'#465354',fence:'#637773',facing:[1,0]}],
];

const ROBBINS_DAVID_SURVEY=[
 ['1900 Robbins Place',{wall:'#d2c6aa',trim:'#e6ddc8',door:'#54544a',roof:'front',porch:.32,posts:2,entryGable:true,offset:.41,bays:[.18,.75],facing:[1,0]}],
 ['1902 Robbins Place',{wall:'#c4bca8',trim:'#e1dece',door:'#656c69',roof:'front',porch:.12,offset:.59,bays:[.30,.82],facing:[1,0]}],
 ['1907 Robbins Place',{wall:'#c4ad85',trim:'#dfdacf',door:'#71746a',roof:'cap',stories:2,finish:'masonry',offset:.21,bays:[.17,.73],balconyEnd:true,facing:[-1,0]}],
 ['1913 Robbins Place',{wall:'#a97b64',trim:'#e0ded4',door:'#654139',roof:'front',gableColor:'#dedcd0',finish:'brick',porch:.28,offset:.21,bays:[.47,.59],arch:true,porchArch:.82,facing:[-1,0]}],
 ['1905 David Street',{wall:'#acaa93',trim:'#dedac9',door:'#803f32',roof:'front',porch:.54,posts:2,entryGable:true,offset:.70,bays:[.22,.36],balustrade:true,facing:[-1,0]}],
 ['1913 David Street',{wall:'#b9b8ad',trim:'#dedbd1',door:'#777d6a',roof:'hip',porch:.39,posts:2,flatPorch:true,offset:.24,bays:[.57,.82],facing:[-1,0]}],
 ['1909 Cliff Street Bungalow',{wall:'#ccc7b5',trim:'#e1dfd4',door:'#6d726b',roof:'hip',porch:.67,posts:3,flatPorch:true,piers:'#978b79',offset:.48,bays:[.18,.77,.89],facing:[-1,0]}],
 ['2304 Longview Street',{wall:'#ded3b5',trim:'#b1ae97',door:'#414e42',roof:'hip',finish:'masonry',porch:.13,offset:.41,bays:[.17,.65,.87],sashCols:3,facing:[1,0]}],
 ['2310 Longview Street',{wall:'#a8a99e',trim:'#c6bea9',door:'#626352',roof:'hip',porch:.11,offset:.28,bays:[.49,.82],shutters:'#c3b59d',facing:[1,0]}],
];

const SHOAL_AREA_SURVEY=[
 ['2207 Leon Courtyard Building',{wall:'#cbc5b8',trim:'#962e30',door:'#832d32',roof:'side',stories:2,porch:.10,offset:.57,bays:[.21,.80],facing:[0,-1]}],
 ['2201 Leon Street',{wall:'#bca990',trim:'#dfdfdc',door:'#555b5e',roof:'front',finish:'masonry',porch:.10,offset:.36,bays:[.17,.57,.77],sashCols:3,facing:[-1,0]}],
 ['2218 Leon Street',{wall:'#a4a394',trim:'#e6e2d7',door:'#545345',roof:'side',stories:2,porch:.43,posts:4,flatPorch:true,offset:.49,bays:[.24,.52,.76],balustrade:true,rail:'#e1e0d5',facing:[1,0]}],
 ['The Asscastle',{wall:'#c6c5b8',trim:'#edeae2',door:'#6c6759',roof:'clipped-side',finish:'flat',porch:.42,posts:4,flatPorch:true,offset:.51,bays:[.19,.83],shedDormer:true,facing:[-1,0]}],
 ['2307 Shoal Creek Boulevard',{wall:'#8b847b',trim:'#b6b0a2',door:'#6d6658',roof:'side',porch:.09,offset:.54,bays:[.19,.84],sashCols:3,facing:[-.62,-.78]}],
 ['2311 Shoal Creek Boulevard',{wall:'#b6aa8b',trim:'#cbc2a7',door:'#626656',roof:'hip',stories:2,finish:'masonry',porch:.12,offset:.45,bays:[.21,.68,.86],sashCols:3,carport:true,facing:[-.83,-.55]}],
 ['2837 Shoal Crest Avenue',{wall:'#b8ae98',trim:'#dbd7c7',door:'#6d5344',roof:'side',finish:'masonry',porch:.30,entryGable:true,offset:.51,bays:[.21,.81],facing:[-1,0]}],
 ['2840 Shoal Crest Avenue',{wall:'#7c7974',trim:'#c8beb3',door:'#773b38',roof:'side',stories:2,porch:.34,posts:3,flatPorch:true,offset:.50,bays:[.24,.47,.75],facing:[1,0]}],
 ['2843 Shoal Crest Avenue',{wall:'#a2a49a',trim:'#e1dfd1',door:'#736853',roof:'front',porch:.46,posts:2,entryGable:true,offset:.73,bays:[.19,.38],facing:[-1,0]}],
 ['2844 Shoal Crest Avenue',{wall:'#d3d6cb',trim:'#e6e6da',door:'#606759',roof:'front',porch:.28,posts:2,flatPorch:true,offset:.68,bays:[.24,.82],shutters:'#777e6c',facing:[1,0]}],
 ['2845 Shoal Crest Avenue',{wall:'#d8d6c8',trim:'#e7e4d5',door:'#3c4d4a',roof:'side',finish:'flat',porch:.15,entryGable:true,offset:.37,bays:[.17,.68,.82],shutters:'#72756b',facing:[-1,0]}],
 ['2827 San Gabriel Street',{wall:'#deded3',trim:'#eae9de',door:'#6f766b',roof:'front',porch:.27,offset:.47,bays:[.18,.72,.84],fence:'#454948',facing:[-1,0]}],
 ['2838 San Gabriel Street',{wall:'#d2d2c8',trim:'#e3e1d7',door:'#62685f',roof:'side',stories:2,porch:.28,posts:2,flatPorch:true,offset:.49,bays:[.19,.74],sashCols:3,facing:[1,0]}],
 ['2842 San Gabriel Street',{wall:'#c6b78f',trim:'#dcd5be',door:'#4c554a',roof:'side',finish:'brick',porch:.22,offset:.50,bays:[.22,.78],shutters:'#4a7077',entryGable:true,arch:true,facing:[1,0]}],
 ['2826 Pearl Street',{wall:'#d5d6cb',trim:'#e5e2d4',door:'#633f36',roof:'side',porch:.54,posts:2,entryGable:true,offset:.52,bays:[.23,.77],facing:[1,0]}],
];

const NORTH_SURVEY_HOMES=[
 ['2810 San Pedro Middle Cottage',{wall:'#aaa798',trim:'#c6c3b5',door:'#655e52',roof:'hip',porch:.19,bays:[.23,.76],offset:.49,facing:[1,0]}],
 ['905 West 28½ Street',{wall:'#d9d8cc',trim:'#e2dfd2',door:'#565b57',roof:'front',porch:.53,offset:.70,porchOffset:.71,bays:[.19,.43],highGable:true,entryGable:true,gableColor:'#deddd2',facing:[0,-1]}],
 ['605 West 28th Street',{wall:'#c5bcae',trim:'#ddd8cc',door:'#665a51',roof:'side',porch:.24,posts:2,flatPorch:true,offset:.48,bays:[.21,.78],facing:[0,-1]}],
 ['806 West 28½ Street',{wall:'#cbc9be',trim:'#e6e2d6',door:'#656861',roof:'hip',porch:.30,posts:2,entryGable:true,offset:.47,bays:[.19,.79],facing:[0,1]}],
 ['2823 San Pedro Street',{wall:'#efebe0',trim:'#ded5c3',door:'#694f3e',roof:'flat',finish:'flat',porch:.14,offset:.57,bays:[.23,.82],stories:2,facing:[-1,0]}],
 ['804 West 28½ Street',{wall:'#cfc49e',trim:'#e4ddc8',door:'#686f66',roof:'side',porch:.34,posts:2,offset:.75,porchOffset:.75,flatPorch:true,bays:[.16,.39],chimney:true,facing:[0,1]}],
 ['805 West 28½ Street',{wall:'#a6a4a0',trim:'#dddad4',door:'#49433e',roof:'front',porch:.60,posts:2,offset:.59,porchOffset:.28,entryGable:true,bays:[.16,.74,.88],sashCols:3,paintedSteps:'#8a5846',facing:[0,-1]}],
 ['807 West 28½ Street',{wall:'#c8b79f',trim:'#d9d6c8',door:'#59504a',roof:'front',finish:'masonry',porch:.52,posts:2,offset:.49,bays:[.20,.78],highGable:true,entryGable:true,facing:[0,-1]}],
 ['2835 Pearl Street',{wall:'#c1c2bb',trim:'#71919a',door:'#434b41',roof:'front',porch:.30,posts:2,offset:.51,bays:[.18,.77,.90],entryGable:true,facing:[-1,0]}],
 ['2825 Shoal Crest Avenue',{wall:'#cfcbc1',trim:'#e5dfd4',door:'#784733',roof:'front',finish:'flat',porch:.19,offset:.64,bays:[.22,.84],arch:true,entryGable:true,facing:[-1,0]}],
 ['2830 Shoal Crest Avenue',{wall:'#929c9a',trim:'#dbd8cf',door:'#83432f',roof:'front',porch:.24,offset:.72,bays:[.19,.40],arch:true,highGable:true,facing:[1,0]}],
 ['2832 Shoal Crest Avenue',{wall:'#c29a84',trim:'#dfd9c6',door:'#654639',roof:'front',finish:'brick',porch:.56,posts:2,piers:'#a47e69',offset:.57,bays:[.18,.77,.88],entryGable:true,paintedSteps:'#ae8e6b',facing:[1,0]}],
];

const RECENT_SURVEY_FRONTAGES=[
 ['2511 San Gabriel Street',{wall:'#b9a684',trim:'#e2d5b8',door:'#875f44',roof:'side',porch:.14,offset:.43,bays:[.18,.64],posts:2,entryGable:true,carport:.81,piers:'#b39e80',facing:[1,0]}],
 ['Hill House',{wall:'#777a6a',trim:'#e2d7b9',door:'#58584c',roof:'hip',stories:2,porch:.16,offset:.32,bays:[.12,.48,.70,.88],doublePorch:true,frontDormer:true,facing:[1,0]}],
 ['1903 Nueces Street',{wall:'#b8b27e',trim:'#657d75',door:'#586a61',roof:'front',stories:2,porch:.14,offset:.30,bays:[.54,.78],porchOffset:.30,flatPorch:true,posts:2,sideStair:[0,1],facing:[-1,0]}],
 ['1904 Nueces Street',{wall:'#a3624e',trim:'#ede1c6',door:'#535248',roof:'side',finish:'brick',stories:2,porch:.28,offset:.50,bays:[.18,.81],sashCols:3,entryGable:true,posts:2,facing:[1,0]}],
 ['1911 Nueces Street',{wall:'#9c9787',trim:'#dddcd0',door:'#535c56',roof:'hip',stories:2,porch:.20,offset:.49,bays:[.24,.67,.83],doublePorch:true,chimney:true,facing:[-1,0]}],
 ['604 West 25th Street',{wall:'#4e5354',trim:'#dbded3',door:'#505858',roof:'front',porch:.35,offset:.45,porchOffset:.47,bays:[.19,.73],posts:3,highGable:true,piers:'#9c957d',facing:[0,1]}],
 ['1009 West 25th Street',{wall:'#d4ccbb',trim:'#a79d88',door:'#855e49',roof:'hip',finish:'flat',stories:2,porch:.10,offset:.15,bays:[.39,.79],sashCols:4,plinth:'#9b6b58',sideStair:[-1,0],facing:[0,-1]}],
];

const SP=[
 {k:'rear1109',re:/^1109 West 22nd Half Street Rear House$/,house:{facing:[0,1],trim:'#ded5c8',door:'#897876',
  stories:2,roof:'hip',rise:1.36,finish:'saladoLaps',balcony:true,garage:true,garageBays:2,
  porch:{kind:'step',width:2.5,depth:.18}}},
 {k:'rear1107',re:/^1107 West 22nd Half Street Rear Building$/,house:{facing:[0,1],trim:'#d3cbbb',door:'#6f655a',
  stories:2,roof:'side',rise:1.48,finish:'saladoLaps',porch:{kind:'step',width:1.35,depth:.38}}},
 {k:'rear1105',re:/^1105 West 22nd Half Street Garage$/,house:{facing:[0,1],trim:'#c7c1b2',door:'#6a6358',
  stories:1,roof:'side',rise:1.16,finish:'saladoLaps',garage:true,porch:{kind:'step',width:1.72,depth:.14}}},
 {k:'rear1103',re:/^1103 West 22½ Street Garage Apartment$/,house:{facing:[0,1],trim:'#d4d5ca',door:'#707b76',
  stories:2,roof:'side',rise:.79,finish:'saladoLaps',garage:true,garageWidth:3.66,
  porch:{kind:'step',width:1.58,depth:.15}}},
 {k:'rear1101',re:/^1101 West 22nd Half Street Rear Building$/,house:{facing:[0,1],trim:'#cdc6bc',door:'#6c685c',
  stories:1,roof:'front',rise:1.28,finish:'saladoLaps',porch:{kind:'step',width:1.26,depth:.39}}},
 {k:'rear1102',re:/^1102 West 22nd Street Rear Building$/,house:{facing:[0,-1],trim:'#bfc3b8',door:'#62665e',
  stories:1,roof:'side',rise:1.27,finish:'saladoLaps',porch:{kind:'step',width:1.28,depth:.39}}},
 {k:'rear1010',re:/^1010 West 22nd Street Alley Apartment$/,house:{facing:[0,-1],trim:'#e2e1d6',door:'#746c5e',
  stories:1,roof:'side',rise:.66,finish:'saladoLaps',columns:1,porch:{kind:'step',width:1.20,depth:.46}}},
 {k:'rear1012',re:/^1012 West 22nd Street Rear Building$/,house:{facing:[0,-1],trim:'#d4cabb',door:'#7e7464',
  stories:1,roof:'side',rise:1.26,finish:'saladoLaps',porch:{kind:'step',width:1.29,depth:.33}}},
 {k:'rear2308',re:/^2308 Longview Street Detached Garage$/,house:{facing:[1,0],trim:'#c9c2b3',door:'#746751',
  stories:1,roof:'side',rise:.82,finish:'saladoLaps',garage:true,porch:{kind:'step',width:1.42,depth:.16}}},
 {k:'leon2202',re:/^2202 Leon Street(?: Garage Apartment)?$/},
 {k:'seton2505',re:/^2505 Seton Avenue$/,sign:{t:'2505',c:'#f1efea'}},
 {k:'lowDesignOffice',re:/^Low Design Office$/},
 {k:'upcGarden',re:/^University Presbyterian Garden Wing$/},
 {k:'west22_1201',re:/^1201 West 22nd Street$/,house:{facing:[0,-1],trim:'#f0ecdd',door:'#b88c59',
  stories:2,roof:'side',rise:1.15,finish:'saladoLaps',frontGables:[.23,.74],bays:[.23,.74],
  columns:1,window:.98,porch:{kind:'open',width:3.72,depth:1.28,rail:'#e1decc',crossBrace:true}}},
 {k:'west22_1203',re:/^1203 West 22nd Street$/,house:{facing:[0,-1],trim:'#edeade',door:'#a77750',
  stories:2,roof:'side',rise:1.14,finish:'saladoLaps',frontGables:[.70],bays:[.28,.74],
  shutters:'#2d434c',columns:1,window:1.02,porch:{kind:'open',width:3.72,depth:1.25,rail:'#dedacd',crossBrace:true}}},
 {k:'west22Half1110',re:/^1110 West 22½ Street$/,house:{facing:[0,1],trim:'#ccccbd',windowTrim:'#424c48',
  door:'#384541',stories:2,roof:'side',rise:1.15,finish:'saladoLaps',bays:[.12,.33,.66,.87],
  window:.91,porch:{kind:'portico',width:2.18,depth:.91,peak:.42}}},
 {k:'west22Half1110Rear',re:/^1110 West 22½ Street Rear Building$/,house:{facing:[-1,0],trim:'#c1baaa',
  door:'#706459',stories:1,roof:'hip',rise:.75,finish:'saladoLaps',porch:{kind:'step',width:1.25,depth:.39}}},
 {k:'west22Half1103',re:/^1103 West 22½ Street$/,house:{facing:[0,-1],trim:'#bab3a5',
  door:'#644f40',stories:2,roof:'side',rise:1.32,frontGables:[.58],finish:'saladoLaps',porch:{kind:'hood',width:1.77,depth:.84}}},
 {k:'parkerGarage',re:/^Parker House Garage Apartment$/,house:{facing:[0,-1],trim:'#c5baaa',door:'#68554a',
  stories:2,roof:'hip',rise:.91,finish:'flat',stairSide:[1,0],porch:{kind:'step',width:1.54,depth:.54}}},
 {k:'gerhardSchochRear',re:/^Gerhard-Schoch House Rear Building$/,house:{facing:[-1,0],trim:'#c6bdad',
  door:'#6c6255',stories:1,roof:'hip',rise:.72,finish:'saladoLaps',porch:{kind:'step',width:1.2,depth:.41}}},
 {k:'david1902Rear',re:/^1902 David Street Rear House$/,house:{facing:[1,0],trim:'#ccc7b8',door:'#815f47',
  stories:2,roof:'side',rise:1.32,finish:'saladoLaps',sill:.18,porch:{kind:'step',width:1.41,depth:.53}}},
 {k:'frenchHouseRear',re:/^French House Co-op Rear Building$/,house:{facing:[0,1],trim:'#c1bbab',
  door:'#68615b',stories:1,roof:'side',rise:.84,finish:'saladoLaps',porch:{kind:'step',width:1.38,depth:.51}}},
 {k:'pearl1900Rear',re:/^1900 Pearl Street Rear Building$/,house:{facing:[1,0],trim:'#c3b9a9',door:'#6d5b50',
  stories:1,roof:'hip',rise:.71,finish:'flat',porch:{kind:'step',width:1.44,depth:.39}}},
 {k:'west22_702',re:/^702 West 22nd Street$/,house:{facing:[0,1],trim:'#c0b8a6',door:'#685b4b',
  stories:2,roof:'hip',rise:1.22,finish:'saladoLaps',porch:{kind:'open',width:2.26,depth:.91}}},
 {k:'west22_702Rear',re:/^702 West 22nd Street Garage Apartment$/,house:{facing:[1,0],trim:'#c4b9a7',
  door:'#686154',stories:2,roof:'side',rise:.89,finish:'saladoLaps',porch:{kind:'step',width:1.27,depth:.45}}},
 {k:'stocktonNueces',re:/^Stockton Apartments$/,house:{facing:[1,0],trim:'#d5cbbb',windowTrim:'#c0b39f',
  door:'#5a4b42',stories:2,roof:'hip',rise:1.19,finish:'wedgewoodBrick',bays:[.2,.49,.79],
  sill:.58,stepRail:'#343630',porch:{kind:'open',depth:.73,width:1.76}}},
 {k:'iccNueces',re:/^ICC Austin Office$/,house:{facing:[1,0],trim:'#ded6c5',door:'#5d5d4c',
  stories:2,roof:'front',rise:1.08,finish:'flat',bays:[.25,.72],porch:{kind:'step',depth:.45,width:1.35}}},
 {k:'gabriel2833',re:/^2833 San Gabriel Street$/,house:{facing:[-1,0],trim:'#d9d4c3',door:'#53514b',
  stories:2,roof:'hip',rise:1.27,finish:'saladoLaps',lowerFinish:'dosRiosStone',
  porch:{kind:'hood',depth:.6,width:1.5}}},
 {k:'saeSouthwest',re:/^Sigma Alpha Epsilon Southwest Building$/,house:{facing:[1,0],trim:'#d0c9b7',
  door:'#605b52',stories:1,roof:'side',rise:.53,finish:'flat',porch:{kind:'step',depth:.5,width:1.45}}},
 {k:'gabriel1906Rear',re:/^1906 San Gabriel Street Rear Building$/,house:{facing:[1,0],trim:'#c9bca8',
  door:'#66574b',stories:2,roof:'side',rise:1.13,finish:'saladoLaps',porch:{kind:'step',depth:.4,width:1.45}}},
 {k:'nueces2210Rear',re:/^2210 Nueces Street Rear Building$/,house:{facing:[-1,0],trim:'#c1b9a8',
  door:'#695f51',stories:1,roof:'hip',rise:.59,finish:'saladoLaps',porch:{kind:'step',depth:.39,width:1.30}}},
 {k:'robbins1913Rear',re:/^1913 Robbins Place Rear Building$/,house:{facing:[1,0],trim:'#c2bbab',
  door:'#615d52',stories:2,roof:'hip',rise:.65,finish:'saladoLaps',porch:{kind:'step',depth:.45,width:1.4}}},
 {k:'david1903',re:/^1903 David Street$/,house:{facing:[-1,0],trim:'#e3dac3',windowTrim:'#9a6158',door:'#904c44',stories:1,roof:'hip',rise:1.32,finish:'saladoLaps',bays:[.23,.77],window:1.95,columns:2,sill:.98,stepCount:6,stepRail:'#454442',porch:{kind:'portico',depth:1.08,width:2.55,peak:.45}}},
 {k:'david1903Rear',re:/^1903 David Street Rear Building$/,house:{facing:[1,0],trim:'#c5c0ac',door:'#726b5b',stories:1,roof:'side',rise:1.34,finish:'saladoLaps',porch:{kind:'step',depth:.52,width:1.28}}},
 {k:'west22Half1102',re:/^1102 West 22½ Street Duplex$/,house:{facing:[0,1],trim:'#d9d3bf',door:'#696958',stories:2,roof:'side',rise:1.55,finish:'saladoLaps',entries:2,backPorch:true,porch:{kind:'open',depth:1.16,width:4.98}}},
 {k:'west22Half1104Rear',re:/^1104 West 22½ Street Rear Building$/,house:{facing:[0,-1],trim:'#c4c0ae',door:'#756e5f',stories:1,roof:'hip',rise:1.43,finish:'saladoLaps',porch:{kind:'step',depth:.42,width:1.28}}},
 {k:'west22Half912',re:/^912 West 22½ Street$/,house:{facing:[0,1],trim:'#bdb5a1',door:'#675e52',stories:2,roof:'side',rise:1.32,finish:'flat',porch:{kind:'hood',depth:.72,width:2.27}}},
 {k:'west22Half910Rear',re:/^910 West 22½ Street Rear Building$/,house:{facing:[0,1],trim:'#c9c0ab',door:'#726455',stories:1,roof:'hip',rise:1.14,finish:'flat',porch:{kind:'step',depth:.42,width:1.30}}},
 {k:'mlk1104',re:/^1104 West MLK Boulevard$/,house:{facing:[0,1],trim:'#cec7b6',door:'#655e52',stories:1,roof:'side',rise:1.5,finish:'saladoLaps',porch:{kind:'hood',depth:.61,width:1.60}}},
 {k:'parksideOne',re:/^Parkside Residences Unit 1$/,parkside:1},
 {k:'parksideTwo',re:/^Parkside Residences Unit 2$/,parkside:2},
 {k:'parksideThree',re:/^Parkside Residences Unit 3$/,parkside:3},
 {k:'waltersOffice',re:/^Walters Southwest Offices$/,sign:{t:'1010',c:'#565f60'}},
 {k:'sanGabriel2846',re:/^2846 San Gabriel Street$/},
 {k:'sanGabriel2846Garage',re:/^2846 San Gabriel Street Garage Apartment$/,house:{facing:[-1,0],trim:'#c7c5b9',door:'#626967',stories:2,roof:'side',rise:1.29,finish:'flat',garage:true,garageWidth:3.15,porch:{kind:'step',depth:.39,width:3.4}}},
 {k:'salado2834Rear',re:/^2834 Salado Street Rear Duplex$/,house:{facing:[1,0],trim:'#cbc4b1',door:'#676459',stories:2,roof:'side',rise:1.07,finish:'saladoLaps',entries:2,porch:{kind:'hood',depth:.65,width:2.64}}},
 {k:'salado2830Garage',re:/^2830 Salado Street Garage Apartment$/,house:{facing:[-1,0],trim:'#d5d0bf',door:'#53534c',stories:2,roof:'side',rise:1.47,finish:'saladoLaps',garage:true,garageWidth:4.72,balcony:true,porch:{kind:'open',depth:1.05,width:2.04}}},
 {k:'sanGabriel2832Rear',re:/^2832 San Gabriel Street Rear Building$/,house:{facing:[-1,0],trim:'#bfb7a9',door:'#67665b',stories:1,roof:'hip',rise:1.78,finish:'saladoLaps',porch:{kind:'step',depth:.45,width:1.32}}},
 {k:'sanPedro2818Side',re:/^2818 San Pedro Street Side Building$/,house:{facing:[1,0],trim:'#c3b9a7',door:'#69685c',stories:2,roof:'hip',rise:1.37,finish:'saladoLaps',porch:{kind:'step',depth:.52,width:1.42}}},
 {k:'rear551488',re:/^2838 Pearl Street Garage Apartment$/,house:{facing:[-1,0],trim:'#c2c0b3',door:'#6b6a60',stories:2,roof:'side',rise:1.28,finish:'saladoLaps',backPorch:true,stairSide:[0,1],porch:{kind:'open',depth:.95,width:2.50,rail:'#96634e'}}},
 {k:'rear525826',re:/^2836 Pearl Street Rear Building$/,house:{facing:[-1,0],trim:'#c2c0b3',door:'#6b6a60',stories:1,roof:'hip',rise:0.92,finish:'saladoLaps',porch:{kind:'step',depth:.32,width:1.12}}},
 {k:'rear652019',re:/^2832 Pearl Street Rear Building$/,house:{facing:[-1,0],trim:'#c2c0b3',door:'#6b6a60',stories:1,roof:'side',rise:0.92,finish:'saladoLaps',porch:{kind:'step',depth:.32,width:1.12}}},
 {k:'rear529454',re:/^905 West 29th Street Rear Building$/,house:{facing:[-1,0],trim:'#c2c0b3',door:'#6b6a60',stories:1,roof:'side',rise:0.92,finish:'saladoLaps',porch:{kind:'step',depth:.32,width:1.12}}},
 {k:'rear732464',re:/^2845 San Gabriel Street Rear Building$/,house:{facing:[1,0],trim:'#c2c0b3',door:'#6b6a60',stories:1,roof:'hip',rise:0.92,finish:'saladoLaps',porch:{kind:'step',depth:.32,width:1.12}}},
 {k:'rear568438',re:/^2839 San Gabriel Street Rear Building$/,house:{facing:[1,0],trim:'#c2c0b3',door:'#6b6a60',stories:1,roof:'hip',rise:0.92,finish:'saladoLaps',porch:{kind:'step',depth:.32,width:1.12}}},
 {k:'rear525584',re:/^2837 San Gabriel Street Rear Building$/,house:{facing:[1,0],trim:'#c2c0b3',door:'#6b6a60',stories:1,roof:'side',rise:0.92,finish:'saladoLaps',porch:{kind:'step',depth:.32,width:1.12}}},
 {k:'rear549337',re:/^2835 San Gabriel Street Rear Building$/,house:{facing:[1,0],trim:'#c2c0b3',door:'#6b6a60',stories:1,roof:'side',rise:0.92,finish:'saladoLaps',porch:{kind:'step',depth:.32,width:1.12}}},
 {k:'rear526594',re:/^2838 San Gabriel Street Rear Building$/,house:{facing:[-1,0],trim:'#c2c0b3',door:'#6b6a60',stories:1,roof:'side',rise:0.92,finish:'saladoLaps',porch:{kind:'step',depth:.32,width:1.12}}},
 {k:'rear550730',re:/^2836 San Gabriel Street Rear Building$/,house:{facing:[-1,0],trim:'#c2c0b3',door:'#6b6a60',stories:1,roof:'hip',rise:0.92,finish:'saladoLaps',porch:{kind:'step',depth:.32,width:1.12}}},
 {k:'rear503505',re:/^2842 San Gabriel Street Rear Building$/,house:{facing:[-1,0],trim:'#c2c0b3',door:'#6b6a60',stories:1,roof:'side',rise:0.92,finish:'saladoLaps',porch:{kind:'step',depth:.32,width:1.12}}},
 {k:'rear652679',re:/^2843 Shoal Crest Avenue Rear Building$/,house:{facing:[1,0],trim:'#c2c0b3',door:'#6b6a60',stories:1,roof:'side',rise:0.92,finish:'saladoLaps',porch:{kind:'step',depth:.32,width:1.12}}},
 {k:'rear623903',re:/^2845 Shoal Crest Avenue Rear Building$/,house:{facing:[1,0],trim:'#c2c0b3',door:'#6b6a60',stories:1,roof:'hip',rise:0.92,finish:'saladoLaps',porch:{kind:'step',depth:.32,width:1.12}}},
 {k:'rear623777',re:/^2841 Shoal Crest Avenue Rear Building$/,house:{facing:[1,0],trim:'#c2c0b3',door:'#6b6a60',stories:1,roof:'side',rise:0.92,finish:'saladoLaps',porch:{kind:'step',depth:.32,width:1.12}}},
 {k:'rear504804',re:/^2837 Shoal Crest Avenue Rear Building$/,house:{facing:[1,0],trim:'#c2c0b3',door:'#6b6a60',stories:1,roof:'hip',rise:0.92,finish:'saladoLaps',porch:{kind:'step',depth:.32,width:1.12}}},
 {k:'rear566795',re:/^Alpha Delta Pi Salado Side Building$/,
  house:{facing:[0,1],trim:'#c7c1b4',door:'#716c5d',stories:2,roof:'hip',rise:1.34,finish:'flat',porch:{kind:'step',depth:.36,width:1.42}}},
 {k:'rear530305',re:/^French House Co-op Southwest Building$/,
  house:{facing:[1,0],trim:'#c7c1b4',door:'#716c5d',stories:1,roof:'hip',rise:0.94,finish:'flat',porch:{kind:'step',depth:.36,width:1.42}}},
 {k:'rear568145',re:/^2831 Pearl Street Garage Apartment$/,
  house:{facing:[1,0],trim:'#c7c1b4',door:'#716c5d',stories:2,roof:'side',rise:1.2,finish:'saladoLaps',porch:{kind:'step',depth:.36,width:1.42},garage:true,garageWidth:3.01}},
 {k:'rear220038',re:/^1905 David Street Rear Building$/,
  house:{facing:[-1,0],trim:'#c7c1b4',door:'#716c5d',stories:1,roof:'side',rise:1.1,finish:'saladoLaps',porch:{kind:'step',depth:.36,width:1.42}}},
 {k:'rear714870',re:/^2840 Shoal Crest Avenue Garage and Workshop$/,
  house:{facing:[-1,0],trim:'#c7c1b4',door:'#716c5d',stories:1,roof:'side',rise:0.98,finish:'saladoLaps',porch:{kind:'step',depth:.36,width:1.42},garage:true,garageBays:2,garageWidth:2.24}},
 {k:'rear325528',re:/^2304 Longview Street Rear Building$/,
  house:{facing:[1,0],trim:'#c7c1b4',door:'#716c5d',stories:1,roof:'hip',rise:1.35,finish:'saladoLaps',porch:{kind:'step',depth:.36,width:1.42}}},
 {k:'rear587467',re:/^1907 Pearl Street Rear Building$/,
  house:{facing:[1,0],trim:'#c7c1b4',door:'#716c5d',stories:1,roof:'hip',rise:1.33,finish:'saladoLaps',porch:{kind:'step',depth:.36,width:1.42}}},
 {k:'rear611550',re:/^2512 Pearl Street West Rear Building$/,
  house:{facing:[1,0],trim:'#c7c1b4',door:'#716c5d',stories:2,roof:'hip',rise:1.24,finish:'saladoLaps',porch:{kind:'step',depth:.36,width:1.42}}},
 {k:'rear214955',re:/^1909 David Street Rear Building$/,
  house:{facing:[-1,0],trim:'#c7c1b4',door:'#716c5d',stories:1,roof:'side',rise:0.86,finish:'saladoLaps',porch:{kind:'step',depth:.36,width:1.42}}},
 {k:'rear466056',re:/^2874 Shoal Crest Avenue Outbuilding$/,
  yard:{facing:[0,-1],roof:'side',rise:0.53}},
 {k:'rear185427',re:/^2311 Shoal Creek Boulevard Rear Building$/,
  house:{facing:[-0.65,-0.76],trim:'#c7c1b4',door:'#716c5d',stories:1,roof:'hip',rise:0.86,finish:'saladoLaps',porch:{kind:'step',depth:.36,width:1.42}}},
 {k:'rear85801',re:/^1202 West 22½ Street Rear Building$/,
  yard:{facing:[0,1],roof:'side',rise:0.65}},
 {k:'rear124653',re:/^1903 David Street West Outbuilding$/,
  yard:{facing:[0,-1],roof:'side',rise:0.54}},
 {k:'rear592864',re:/^2838 Shoal Crest Avenue Outbuilding$/,
  yard:{facing:[0,-1],roof:'side',rise:0.53}},
 {k:'rear676414',re:/^Neill-Cochran Museum Storage Building$/,
  museumOutbuilding:false},
 {k:'rear611798',re:/^Neill-Cochran Museum Slave Quarters$/,
  museumOutbuilding:true},
 {k:'rear549669',re:/^2823 Salado Street Rear Building$/,
  house:{facing:[1,0],trim:'#c7c1b4',door:'#716c5d',stories:1,roof:'hip',rise:0.8,finish:'saladoLaps',porch:{kind:'step',depth:.36,width:1.42}}},
 {k:'rear357820',re:/^2307 Shoal Creek Boulevard Rear Building$/,
  house:{facing:[-0.79,0.61],trim:'#c7c1b4',door:'#716c5d',stories:1,roof:'hip',rise:1.02,finish:'saladoLaps',porch:{kind:'step',depth:.36,width:1.42}}},
 {k:'rear462746',re:/^2831 San Gabriel Street Rear Building$/,
  house:{facing:[1,0],trim:'#c7c1b4',door:'#716c5d',stories:1,roof:'side',rise:0.91,finish:'saladoLaps',porch:{kind:'step',depth:.36,width:1.42}}},
 {k:'rear589372',re:/^2829 San Gabriel Street Rear Building$/,
  house:{facing:[1,0],trim:'#c7c1b4',door:'#716c5d',stories:1,roof:'side',rise:0.93,finish:'saladoLaps',porch:{kind:'step',depth:.36,width:1.42}}},
 {k:'rear614080',re:/^2834 San Gabriel Street Rear Building$/,
  house:{facing:[-1,0],trim:'#c7c1b4',door:'#716c5d',stories:1,roof:'side',rise:1.05,finish:'saladoLaps',porch:{kind:'step',depth:.36,width:1.42}}},
 {k:'rear502573',re:/^2830 San Gabriel Street Rear Building$/,
  house:{facing:[-1,0],trim:'#c7c1b4',door:'#716c5d',stories:1,roof:'side',rise:1.23,finish:'saladoLaps',porch:{kind:'step',depth:.36,width:1.42}}},
 {k:'rear503762',re:/^807 West 28½ Street Rear Building$/,
  house:{facing:[1,0],trim:'#c7c1b4',door:'#716c5d',stories:1,roof:'hip',rise:1.06,finish:'saladoLaps',porch:{kind:'step',depth:.36,width:1.42}}},
 {k:'rear548330',re:/^2813 Salado Street Rear Building$/,
  house:{facing:[-1,0],trim:'#c7c1b4',door:'#716c5d',stories:1,roof:'hip',rise:0.92,finish:'saladoLaps',porch:{kind:'step',depth:.36,width:1.42}}},
 {k:'rear570375',re:/^2820 Salado Street Rear Building$/,
  yard:{facing:[0,1],roof:'side',rise:0.84}},
 {k:'rear589665',re:/^2826 San Gabriel Street Rear Building$/,
  house:{facing:[-1,0],trim:'#c7c1b4',door:'#716c5d',stories:1,roof:'side',rise:0.79,finish:'saladoLaps',porch:{kind:'step',depth:.36,width:1.42}}},
 {k:'rear462854',re:/^2811 Salado Street Rear Building$/,
  house:{facing:[-1,0],trim:'#c7c1b4',door:'#716c5d',stories:1,roof:'side',rise:1.07,finish:'saladoLaps',porch:{kind:'step',depth:.36,width:1.42}}},
 {k:'rear526069',re:/^2825 Salado Street Outbuilding$/,
  yard:{facing:[1,0],roof:'side',rise:0.62}},
 {k:'rear25449',re:/^2311 Shoal Creek Boulevard East Outbuilding$/,
  yard:{facing:[0.82,0.57],roof:'side',rise:0.55}},
 {k:'rear657520',re:/^2829 Salado Street Outbuilding$/,
  yard:{facing:[0,1],roof:'side',rise:0.47}},
 {k:'rear416091',re:/^1115 West 22½ Street Rear Building$/,
  house:{facing:[0,1],trim:'#c7c1b4',door:'#716c5d',stories:1,roof:'side',rise:1.03,finish:'saladoLaps',porch:{kind:'step',depth:.36,width:1.42}}},
 {k:'rear624226',re:/^Eden Co-op Rear Building$/,
  house:{facing:[1,0],trim:'#c7c1b4',door:'#716c5d',stories:1,roof:'side',rise:1.08,finish:'saladoLaps',porch:{kind:'step',depth:.36,width:1.42}}},
 {k:'rear159251',re:/^1114 West 22nd Street Rear Building$/,
  house:{facing:[0,-1],trim:'#c7c1b4',door:'#716c5d',stories:1,roof:'hip',rise:0.9,finish:'saladoLaps',porch:{kind:'step',depth:.36,width:1.42}}},
 {k:'rear185993',re:/^1204 West 22nd Street Rear Building$/,
  house:{facing:[1,0],trim:'#c7c1b4',door:'#716c5d',stories:1,roof:'side',rise:1.05,finish:'saladoLaps',porch:{kind:'step',depth:.36,width:1.42}}},
 {k:'rear718906',re:/^2113 San Antonio Street Rear Building$/,
  house:{facing:[0,1],trim:'#c7c1b4',door:'#716c5d',stories:1,roof:'hip',rise:1.05,finish:'saladoLaps',porch:{kind:'step',depth:.36,width:1.42}}},
 {k:'rear587675',re:/^903 Shoal Cliff Court Rear Building$/,
  house:{facing:[1,0],trim:'#c7c1b4',door:'#716c5d',stories:1,roof:'hip',rise:1.02,finish:'saladoLaps',porch:{kind:'step',depth:.36,width:1.42}}},
 {k:'rear526763',re:/^In-N-Out Burger Service Outbuilding$/,
  yard:{facing:[0,1],roof:'flat',rise:.20,wideEntry:true,wallStyle:'dosRiosStone'}},
 {k:'rear91255',re:/^1114 West 22½ Street Rear Building$/,
  house:{facing:[0,1],trim:'#c7c1b4',door:'#716c5d',stories:1,roof:'side',rise:0.86,finish:'saladoLaps',porch:{kind:'step',depth:.36,width:1.42}}},
 {k:'rear464150',re:/^2201 Leon Street Rear Building$/,
  house:{facing:[1,0],trim:'#c7c1b4',door:'#716c5d',stories:1,roof:'hip',rise:1.25,finish:'saladoLaps',porch:{kind:'step',depth:.36,width:1.42}}},
 {k:'rear733816',re:/^2608 Rio Grande Street Rear Building$/,
  house:{facing:[0,1],trim:'#c7c1b4',door:'#716c5d',stories:2,roof:'hip',rise:0.87,finish:'saladoLaps',porch:{kind:'step',depth:.36,width:1.42}}},
 {k:'rear656189',re:/^2808 San Pedro Street Rear Building$/,
  house:{facing:[1,0],trim:'#c7c1b4',door:'#716c5d',stories:1,roof:'side',rise:0.92,finish:'saladoLaps',porch:{kind:'step',depth:.36,width:1.42}}},
 {k:'rear484375',re:/^2832 Shoal Crest Avenue Outbuilding$/,
  yard:{facing:[0,-1],roof:'side',rise:0.54}},
 {k:'rear656804',re:/^2810 Salado Street Rear Building$/,
  yard:{facing:[0,1],roof:'side',rise:0.83}},
 {k:'rear724823',re:/^2834 Shoal Crest Avenue West Outbuilding$/,
  yard:{facing:[0,1],roof:'side',rise:0.65}},
 {k:'rear592803',re:/^2834 Shoal Crest Avenue East Outbuilding$/,
  yard:{facing:[0,1],roof:'side',rise:0.63}},
 {k:'rear508343',re:/^Zeta Beta Tau Southeast Court Building$/,
  yard:{facing:[0,1],roof:'flat',rise:0.16}},
 {k:'rear633851',re:/^Zeta Beta Tau Northwest Court Building$/,
  yard:{facing:[0,1],roof:'flat',rise:0.16}},
 {k:'rear424038',re:/^1107 West 22nd Street Rear Building$/,
  house:{facing:[1,0],trim:'#c7c1b4',door:'#716c5d',stories:1,roof:'side',rise:1.06,finish:'saladoLaps',porch:{kind:'step',depth:.36,width:1.42}}},
 {k:'rear676064',re:/^2101 Nueces Street Rear Building$/,
  house:{facing:[1,0],trim:'#c7c1b4',door:'#716c5d',stories:1,roof:'hip',rise:0.83,finish:'saladoLaps',porch:{kind:'step',depth:.36,width:1.42}}},
 {k:'rear526398',re:/^San Gabriel Square South Outbuilding$/,
  yard:{facing:[0,1],roof:'flat',rise:0.17}},
 {k:'rear463420',re:/^2847 Shoal Crest Avenue Outbuilding$/,
  yard:{facing:[0,-1],roof:'side',rise:0.7}},
 {k:'rear463590',re:/^2401 Pearl Street Rear Building$/,
  house:{facing:[0,1],trim:'#c7c1b4',door:'#716c5d',stories:1,roof:'side',rise:0.94,finish:'saladoLaps',porch:{kind:'step',depth:.36,width:1.42}}},
 {k:'rear633539',re:/^2305 Nueces Street Rear Building$/,
  house:{facing:[0,1],trim:'#c7c1b4',door:'#716c5d',stories:1,roof:'side',rise:0.95,finish:'saladoLaps',porch:{kind:'step',depth:.36,width:1.42}}},
 {k:'rear464096',re:/^605 West 28th Street Outbuilding$/,
  yard:{facing:[1,0],roof:'flat',rise:0.15}},
 {k:'rear719826',re:/^408 West 21st Street Side Outbuilding$/,
  yard:{facing:[1,0],roof:'side',rise:0.62}},
 {k:'rear633641',re:/^407 West 27th Street Rear Building$/,
  house:{facing:[-1,0],trim:'#c7c1b4',door:'#716c5d',stories:1,roof:'side',rise:1.03,finish:'saladoLaps',porch:{kind:'step',depth:.36,width:1.42}}},
 {k:'rear654163',re:/^21st Street Co-op South Outbuilding$/,
  yard:{facing:[1,0],roof:'hip',rise:0.61}},
 {k:'rear527644',re:/^2206 Rio Grande Street East Outbuilding$/,
  yard:{facing:[0,1],roof:'flat',rise:0.16}},
 {k:'rear702817',re:/^913 West 29th Street Outbuilding$/,
  yard:{facing:[0,-1],roof:'side',rise:0.56}},
 {k:'rear468129',re:/^501 West 24th Street Parking-Side Outbuilding$/,
  yard:{facing:[1,0],roof:'flat',rise:0.16}},
 {k:'rear718725',re:/^2874 Shoal Crest Avenue North Outbuilding$/,
  house:{facing:[1,0],trim:'#c7c1b4',door:'#716c5d',stories:1,roof:'hip',rise:0.91,finish:'saladoLaps',porch:{kind:'step',depth:.36,width:1.42}}},
 {k:'rear222634',re:/^2218 Leon Street Rear Building$/,
  house:{facing:[1,0],trim:'#c7c1b4',door:'#716c5d',stories:1,roof:'side',rise:1.01,finish:'saladoLaps',porch:{kind:'step',depth:.36,width:1.42}}},
 {k:'rear1329538',re:/^1103 West 22½ Street Rear Outbuilding$/,
  yard:{facing:[0,1],roof:'side',rise:0.73}},
 {k:'rear391479',re:/^1908 Cliff Street Outbuilding$/,
  yard:{facing:[1,0],roof:'hip',rise:0.61}},
 {k:'rear735685',re:/^2406 Guadalupe Street Parking-Side Outbuilding$/,
  yard:{facing:[0,-1],roof:'side',rise:0.54}},
 {k:'rear718757',re:/^2837 Pearl Street South Outbuilding$/,
  yard:{facing:[0,1],roof:'side',rise:0.58}},
 {k:'rear683699',re:/^919 West 28½ Street Outbuilding$/,
  yard:{facing:[0,1],roof:'side',rise:0.62}},
 {k:'rear273611',re:/^2311 Longview Street Rear Building$/,
  house:{facing:[1,0],trim:'#c7c1b4',door:'#716c5d',stories:1,roof:'hip',rise:0.91,finish:'saladoLaps',porch:{kind:'step',depth:.36,width:1.42}}},
 {k:'rear507899',re:/^Rear Roof between 2828 and 2832 Salado Street$/,
  house:{facing:[0,1],trim:'#c7c1b4',door:'#716c5d',stories:1,roof:'side',rise:0.75,finish:'saladoLaps',porch:{kind:'step',depth:.36,width:1.42}}},
 {k:'rear526754',re:/^2839 Shoal Crest Avenue Alley Outbuilding$/,
  yard:{facing:[1,0],roof:'side',rise:0.76}},
 {k:'rear655054',re:/^2831 Shoal Crest Avenue North Rear Building$/,
  house:{facing:[1,0],trim:'#c7c1b4',door:'#716c5d',stories:1,roof:'side',rise:0.88,finish:'saladoLaps',porch:{kind:'step',depth:.36,width:1.42}}},
 {k:'rear527332',re:/^2831 Shoal Crest Avenue South Outbuilding$/,
  yard:{facing:[1,0],roof:'side',rise:0.61}},
 {k:'rear550729',re:/^2833 Shoal Crest Avenue Rear Outbuilding$/,
  yard:{facing:[0,1],roof:'side',rise:0.67}},
 {k:'rear654641',re:/^2813 Salado Street Side Roof$/,
  yard:{facing:[0,1],roof:'flat',rise:0.16}},
 {k:'rear506345',re:/^Hardin House West Outbuilding$/,
  yard:{facing:[0,1],roof:'flat',rise:0.16}},
 {k:'rear699835',re:/^2833 Pearl Street Outbuilding$/,
  yard:{facing:[0,1],roof:'side',rise:0.62}},
 {k:'rear447136',re:/^1208 West 22½ Street Detached Garage$/,
  house:{facing:[1,0],trim:'#c7c1b4',door:'#716c5d',stories:1,roof:'side',rise:0.92,finish:'saladoLaps',porch:{kind:'step',depth:.36,width:1.42},garage:true,garageWidth:2.8}},
 {k:'rear226545',re:/^1206 West 22½ Street Detached Studio$/,
  house:{facing:[1,0],trim:'#c7c1b4',door:'#716c5d',stories:1,roof:'side',rise:0.82,finish:'saladoLaps',porch:{kind:'step',depth:.36,width:1.42}}},
 {k:'rear273194',re:/^2313 Shoal Creek Boulevard Detached Garage$/,
  house:{facing:[-0.92,-0.39],trim:'#c7c1b4',door:'#716c5d',stories:1,roof:'side',rise:0.72,finish:'saladoLaps',porch:{kind:'step',depth:.36,width:1.42},garage:true,garageWidth:3.1}},
 {k:'rear702899',re:/^713 Graham Place Detached Garage$/,
  house:{facing:[1,0],trim:'#c7c1b4',door:'#716c5d',stories:1,roof:'side',rise:0.64,finish:'saladoLaps',porch:{kind:'step',depth:.36,width:1.42},garage:true,garageWidth:2.48}},
 {k:'rear624768',re:/^909 West 23rd Street Northwest Rear Building$/,
  yard:{facing:[0,-1],roof:'hip',rise:0.83}},
 {k:'rear529675',re:/^909 West 23rd Street North Outbuilding$/,
  yard:{facing:[0,-1],roof:'side',rise:0.5}},
 {k:'rear356057',re:/^2313 Shoal Creek Boulevard East Outbuilding$/,
  yard:{facing:[-0.66,0.75],roof:'side',rise:0.46}},
 {k:'rear512847',re:/^2837 Pearl Street North Outbuilding$/,
  yard:{facing:[0,1],roof:'side',rise:0.48}},
 {k:'rear215060',re:/^1211 West 22½ Street Rear Outbuilding$/,
  yard:{facing:[0,1],roof:'side',rise:.56}},
 {k:'rear592495',re:/^2830 Shoal Crest Avenue Outbuilding$/,
  yard:{facing:[-1,.17],roof:'shed',rise:.86}},
 {k:'rear724686',re:/^French House Co-op West Roof Extension$/,
  yard:{facing:[-1,0],roof:'shed',rise:.58,door:false}},
 {k:'rear681729',re:/^2105 Pearl Street Rear Outbuilding$/,
  yard:{facing:[1,0],roof:'shed',rise:1.54,door:false}},
 {k:'rear391423',re:/^South Boundary Building near Longview Terrace$/,
  yard:{facing:[-1,0],roof:'side',rise:1.79,door:false}},
 {k:'small623749',re:/^2835 San Gabriel Street Outbuilding$/,yard:{facing:[0.0773,-0.997],roof:'flat',rise:0.18,door:false}},
 {k:'small503929',re:/^Cabo Bob's Rear Service Building$/,yard:{facing:[-0.0634,0.998],roof:'flat',rise:0.18,door:false}},
 {k:'small567248',re:/^Montage Apartments Parking-side Outbuilding$/,yard:{facing:[0.999,0.0443],roof:'flat',rise:0.17,door:false}},
 {k:'small528694',re:/^2607 Nueces Street Alley Outbuilding$/,yard:{facing:[0.0582,-0.9983],roof:'flat',rise:0.17,door:false}},
 {k:'small675937',re:/^2828 Pearl Street Alley Outbuilding$/,yard:{facing:[0.069,-0.9976],roof:'side',rise:0.63,door:false}},
 {k:'small734015',re:/^2834 Pearl Street West Outbuilding$/,yard:{facing:[0.0416,-0.9991],roof:'flat',rise:0.17,door:false}},
 {k:'small548342',re:/^2834 Pearl Street East Outbuilding$/,yard:{facing:[0.0642,-0.9979],roof:'flat',rise:0.18,door:false}},
 {k:'small510794',re:/^2305 Leon Street Rear Outbuilding$/,yard:{facing:[-0.128,0.9918],roof:'side',rise:0.58,door:false}},
 {k:'small531575',re:/^1914 Guadalupe Street Side Building$/,yard:{facing:[0.0657,-0.9978],roof:'flat',rise:0.17,door:false}},
 {k:'small595105',re:/^501 West 24th Street Parking-side Outbuilding$/,yard:{facing:[-0.0391,0.9992],roof:'flat',rise:0.17,door:false}},
 {k:'small652023',re:/^2105 San Antonio Street Side Outbuilding$/,yard:{facing:[-0.9962,-0.0873],roof:'flat',rise:0.17,door:false}},
 {k:'small529895',re:/^2606 Guadalupe Street South Outbuilding$/,yard:{facing:[-0.0644,0.9979],roof:'flat',rise:0.17,door:false}},
 {k:'small716122',re:/^2606 Guadalupe Street North Outbuilding$/,yard:{facing:[-0.0699,0.9976],roof:'flat',rise:0.18,door:false}},
 {k:'small547828',re:/^2822 Salado Street West Outbuilding$/,yard:{facing:[0.0068,-1.0],roof:'side',rise:0.48,door:false,fascia:false}},
 {k:'small696976',re:/^2822 Salado Street East Outbuilding$/,yard:{facing:[-0.0251,0.9997],roof:'flat',rise:0.17,door:false,fascia:false}},
 {k:'small734739',re:/^2837 Pearl Street East Outbuilding$/,yard:{facing:[0.9942,0.1077],roof:'side',rise:0.55,door:false}},
 {k:'small506233',re:/^2831 San Gabriel Street Outbuilding$/,yard:{facing:[-0.0257,0.9997],roof:'flat',rise:0.25,door:false}},
 {k:'small681773',re:/^2812 Pearl Street Alley Outbuilding$/,yard:{facing:[-0.1226,0.9925],roof:'flat',rise:0.26,door:false}},
 {k:'small501726',re:/^2300 San Antonio Street Side Outbuilding$/,yard:{facing:[-0.0634,0.9980],roof:'flat',rise:0.2,door:false}},
 {k:'small502503',re:/^807 West 29th Street Rear Outbuilding$/,yard:{facing:[0.9969,0.0789],roof:'flat',rise:0.14,door:false}},
 {k:'small613451',re:/^2438 Guadalupe Street Parking Equipment$/,yard:{facing:[1,.06],roof:'flat',rise:.14,door:false}},
 {k:'small331425',re:/^Carrington’s Bluff Garden Pavilion$/,pavilion:{rise:1.05}},
 {k:'small215045',re:/^1114 West 22½ Street Garden Pavilion$/,pavilion:{rise:1.18}},
 {k:'small447055',re:/^1910 David Street Rear Outbuilding$/,yard:{facing:[0.7779,0.6283],roof:'flat',rise:0.18,door:false}},
 {k:'small502437',re:/^2838 Shoal Crest Avenue West Garden Roof$/,yard:{facing:[0.0891,-0.9960],roof:'flat',rise:0.17,door:false}},
 {k:'small525177',re:/^2815 Salado Street Rear Outbuilding$/,yard:{facing:[-0.0536,0.9986],roof:'flat',rise:0.2,door:false}},
 {k:'small525984',re:/^2830 Shoal Crest Avenue Garden Outbuilding$/,yard:{facing:[-0.0896,0.9960],roof:'side',rise:0.53,door:false}},
 {k:'small526661',re:/^2609 Salado Street Parking-Side Outbuilding$/,yard:{facing:[-0.9979,-0.0644],roof:'flat',rise:0.19,door:false}},
 {k:'small552541',re:/^2842 Shoal Crest Avenue Storage Outbuilding$/,yard:{facing:[-0.1086,0.9941],roof:'flat',rise:0.23,door:false}},
 {k:'small587489',re:/^2417 San Antonio Street Parking-Side Unit$/,yard:{facing:[0.9972,0.0753],roof:'flat',rise:0.16,door:false}},
 {k:'small653226',re:/^2834 San Gabriel Street Garden Outbuilding$/,yard:{facing:[0.9917,0.1288],roof:'flat',rise:0.14,door:false}},
 {k:'west22Estate1101',re:/^1101 West 22nd Street House$/,house:{facing:[0,-1],trim:'#e7dfcb',door:'#c4c2ad',stories:2,roof:'side',rise:1.23,finish:'saladoLaps',shutters:'#3f685c',bays:[.11,.28,.50,.72,.87],window:.92,sill:.60,plinth:'#966b53',porch:{kind:'portico',arched:true,depth:1.14,width:3.05,peak:.70}}},
 {k:'west22Triplex1101',re:/^1101 West 22nd Street Triplex$/,house:{facing:[0,-1],trim:'#708579',door:'#775e54',stories:2,roof:'hip',rise:1.26,finish:'saladoLaps',entries:3,bays:[.20,.80],window:1.55,sill:.40,porch:{kind:'portico',depth:1.35,width:4.26,peak:.77,rail:'#4f5755'}}},
 {k:'robbins1918',re:/^1918 Robbins Place$/,house:{facing:[1,0],trim:'#728276',door:'#d4cdb9',stories:2,roof:'hip',rise:1.43,finish:'wedgewoodBrick',bays:[.19,.79],window:1.28,porch:{kind:'portico',depth:.88,width:2.02,peak:.46}}},
 {k:'robbins1918Aux',re:/^1918 Robbins Place Garage Apartment$/,house:{facing:[1,0],trim:'#c6c2ae',door:'#7b7565',stories:1,roof:'side',rise:1.10,finish:'saladoLaps',bays:[.20,.81],window:.78,porch:{kind:'hood',depth:.51,width:1.22}}},
 {k:'robbinsGarageRow',re:/^Robbins Place Garage Row$/},
 {k:'david1914',re:/^1914 David Street$/,house:{facing:[1,0],trim:'#e0d7c5',door:'#cbbfa8',stories:1,roof:'hip',rise:1.77,finish:'saladoLaps',window:1.24,sill:.53,porch:{kind:'portico',depth:1.23,width:6.72,peak:1.50}}},
 {k:'david1914Garage',re:/^1914 David Street Garage Apartment$/,house:{facing:[-1,0],trim:'#ddd4c0',door:'#756c5e',stories:2,roof:'front',rise:1.53,finish:'saladoLaps',garage:true,porch:{kind:'step',depth:.40,width:1.07}}},
 {k:'cliff1907',re:/^1907 Cliff Street$/,house:{facing:[-1,0],trim:'#d4c8ad',door:'#72675c',stories:2,roof:'hip',rise:1.57,finish:'flat',sideGable:.54,porch:{kind:'open',depth:1.14,width:3.81}}},
 {k:'longview2305',re:/^2305 Longview Street$/,house:{facing:[-1,0],trim:'#dad6c4',door:'#aaa58c',stories:2,roof:'side',rise:1.76,finish:'saladoLaps',sideGable:.72,stairSide:[0,-1],sill:.55,porch:{kind:'open',depth:1.22,width:4.05,rail:'#9b876d'}}},
 {k:'longview2305Rear',re:/^2305 Longview Street Rear House$/,house:{facing:[-1,0],trim:'#dad1bb',door:'#aaa28a',stories:2,roof:'side',rise:1.40,finish:'saladoLaps',porch:{kind:'hood',depth:.56,width:1.60}}},
 {k:'shoal2309',re:/^2309 Shoal Creek Boulevard$/,house:{facing:[-.59,-.81],trim:'#e7e3d5',door:'#47504b',stories:2,roof:'side',rise:1.22,finish:'saladoLaps',lowerFinish:'wedgewoodBrick',shutters:'#30383b',bays:[.18,.47,.82],porch:{kind:'step',depth:.80,width:1.60}}},
 {k:'shoal2313',re:/^2313 Shoal Creek Boulevard$/,house:{facing:[-.94,-.36],trim:'#e0d8c4',door:'#d5d5c3',stories:2,roof:'hip',rise:1.69,finish:'saladoLaps',shutters:'#4a554b',bays:[.21,.74],sill:.65,porch:{kind:'hood',depth:.78,width:1.74}}},
 {k:'west22_1113',re:/^1113 West 22nd Street$/,house:{facing:[0,-1],trim:'#9d9c8f',door:'#86372f',stories:2,roof:'hip',rise:1.27,finish:'saladoLaps',bays:[.24,.72],porch:{kind:'hood',depth:.72,width:2.16}}},
 {k:'west22Half1208',re:/^1208 West 22½ Street$/,house:{facing:[0,1],trim:'#7a6657',door:'#4e544b',stories:2,roof:'front',rise:2.04,finish:'flat',bays:[.18,.49,.82],sideGable:.66,sill:.36,porch:{kind:'step',arched:true,depth:.79,width:1.84}}},
 {k:'pearl1900',re:/^1900 Pearl Street$/,house:{facing:[0,1],trim:'#dfd3b5',door:'#83715a',stories:2,roof:'hip',rise:1.43,finish:'wedgewoodBrick',window:1.54,archTrim:true,sill:.60,plinth:'#986757',porch:{kind:'portico',arched:true,depth:1.56,width:3.40}}},
 {k:'nueces2210',re:/^2210 Nueces Street$/,house:{facing:[1,0],trim:'#d6c4a4',door:'#484e47',stories:2,roof:'hip',rise:1.54,finish:'wedgewoodBrick',bays:[.23,.77],columns:3,porch:{kind:'hood',arched:true,depth:.54,width:1.68}}},
 {k:'pearl2512',re:/^2512 Pearl Street$/,house:{facing:[1,0],trim:'#cbbda7',door:'#a06960',stories:1,roof:'front',rise:1.46,finish:'saladoLaps',bays:[.22,.78],awning:true,window:1.36,porch:{kind:'open',depth:.97,width:2.33}}},
 {k:'rio2301A',re:/^2301 Rio Grande Street Building A$/,house:{facing:[0,1],trim:'#b6bca6',door:'#767b5e',stories:2,roof:'hip',rise:1.75,finish:'saladoLaps',bays:[.22,.78],window:1.50,porch:{kind:'open',depth:1.58,width:3.64}}},
 {k:'rio2301B',re:/^2301 Rio Grande Street Building B$/,house:{facing:[0,1],trim:'#dad4b8',door:'#686b60',stories:2,roof:'front',rise:1.88,finish:'flat',sideGable:.74,bays:[.21,.69],porch:{kind:'portico',depth:1.15,width:2.40}}},
 {k:'shops915West24',re:/^915 West 24th Street Shops$/},
 {k:'sanGabriel2110',re:/^2110 San Gabriel Street$/},
 {k:'pearl1907',re:/^1907 Pearl Street$/,sign:{t:'1907',c:'#36493d'}},
 {k:'pizzaPress26',re:/^The Pizza Press$/,sign:{t:'THE PIZZA PRESS',c:'#292823'}},
 {k:'sanPedro2800',re:/^2800 San Pedro Street Duplex$/},
 {k:'rioHeights2813',re:/^Rio Heights Condominiums$/,sign:{t:'RIO HEIGHTS CONDOS',c:'#ffffff'}},
 {k:'longview2309',re:/^2309 Longview Street Duplex$/},
 {k:'longview2313',re:/^2313 Longview Condominiums$/,gallery:{siding:'#c5baa2',rail:'#d2ccb8',door:'#993933',floors:2,dormers:false,stoneChimney:true}},
 {k:'markTwain22',re:/^Mark Twain Condominiums$/},
 {k:'continentalFlats',re:/^Continental Flats$/},
 {k:'pearlLofts2210',re:/^Pearl at 22½ Condominiums$/,gallery:{siding:'#d0a677',rail:'#69513f',door:'#983f32',floors:3}},
 {k:'sanGabrielWest1905',re:/^San Gabriel West Condominiums$/,gallery:{siding:'#d6cdb0',rail:'#4c514b',door:'#31777b',floors:2}},
 {k:'theChimneys',re:/^The Chimneys$/},
 {k:'avalonPointe',re:/^Avalon Pointe$/},
 {k:'openParkingCanopy',re:/^(?:Zeta Tau Alpha (?:East|West)|Chi Omega|Delta Delta Delta|Nob Hill (?:East|Middle|West)|606 West 28th (?:East|West)|281[24] San Pedro(?: Unit [12])?|2819 San Gabriel|Wynn Wood East|1902 David Street|2512 Pearl Street|2311 Shoal Creek Boulevard) Parking Canopy$|^Nueces Mosque (?:Driveway|West) Canopy$/},
 {k:'boardwalkLeonRear',re:/^Boardwalk Townhomes Rear Building$/,house:{facing:[1,0],trim:'#6b8178',door:'#47645e',stories:2,roof:'front',rise:1.65,finish:'saladoLaps',porch:{kind:'open',depth:.98,width:2.4}}},
 {k:'rioGrandeHalf',re:/^Rio Grande Condominiums$/},
 {k:'david1915',re:/^1915 David Street$/,house:{facing:[-1,0],trim:'#ded6c7',door:'#655e52',stories:2,roof:'side',rise:1.28,finish:'saladoLaps',porch:{kind:'open',depth:1.13,width:4.35,rail:'#a29b87'}}},
 {k:'david1915Guest',re:/^1915 David Street Guest House$/,house:{facing:[1,0],trim:'#d3cdba',door:'#706e5e',stories:1,roof:'hip',rise:1.4,finish:'saladoLaps',porch:{kind:'open',depth:1.1,width:2.9}}},
 {k:'west22Half1205',re:/^1205 West 22½ Street$/,house:{facing:[0,-1],trim:'#cdc6b4',door:'#6a6356',stories:2,roof:'hip',rise:1.68,finish:'saladoLaps',porch:{kind:'hood',depth:.75,width:1.51}}},
 {k:'west22Half1207',re:/^1207 West 22½ Street$/,house:{facing:[0,-1],trim:'#d7d3c6',door:'#666762',stories:2,roof:'front',rise:1.2,finish:'saladoLaps',porch:{kind:'hood',depth:.66,width:1.62}}},
 {k:'west22Half1209',re:/^1209 West 22½ Street$/,house:{facing:[0,-1],trim:'#d8d6cb',door:'#66665d',stories:2,roof:'clipped',rise:1.44,finish:'flat',porch:{kind:'hood',depth:1.0,width:2.34}}},
 {k:'boardwalkLeon',re:/^Boardwalk Townhomes$/,sign:{t:'BOARDWALK',c:'#4f473c'}},
 {k:'hardinGrant',re:/^Hardin House Grant House$/,wing:{facade:'wedgewoodBrick',wall:'#ad925e',trim:'#b5a279',rail:'#5a6759',levels:1,rise:1.42,frontDirection:[0,-1]},sign:{t:'GRANT HOUSE',c:'#4c473b'}},
 {k:'hardinApartments',re:/^Hardin House Apartments$/,wing:{facade:'wedgewoodBrick',wall:'#bfad90',trim:'#b6aa91',rail:'#4e5246',levels:2,rise:.19,frontDirection:[1,0]}},
 {k:'hardinRed',re:/^Hardin House Red House$/,wing:{facade:'kirbyBrick',wall:'#b67a60',trim:'#c8a789',rail:'#44483e',levels:3,rise:.89,frontDirection:[-1,0]}},
 {k:'hardinAnnex',re:/^Hardin House Red Annex$/,wing:{facade:'kirbyBrick',wall:'#bf8164',trim:'#c7a786',rail:'#454643',levels:2,rise:.17,frontDirection:[0,-1]}},
 {k:'gabrielWestNorth',re:/^San Gabriel Square West North Building$/,wing:{facade:'wedgewoodBrick',wall:'#e2dbbf',trim:'#d1c9ae',rail:'#536356',levels:2,rise:.95,frontDirection:[0,1]}},
 {k:'gabrielWestSouth',re:/^San Gabriel Square West South Building$/,wing:{facade:'wedgewoodBrick',wall:'#dcd4b7',trim:'#c7c0a6',rail:'#546555',levels:2,rise:.88,frontDirection:[0,-1]}},
 {k:'maverickHouse',re:/^Maverick-Miller House$/},
 {k:'maverickWest',re:/^910 Poplar West Building$/},
 {k:'maverickEast',re:/^910 Poplar East Building$/},
 {k:'leon2304Modular',re:/^2304 Leon Street Apartments$/,sign:{t:'2304',c:'#494944'}},
 {k:'office1111',re:/^1111 West 24th Street$/,facade:{facing:[0,-1],brick:'#8e8577',trim:'#7c7467',roofRise:.10,wallStyle:'wedgewoodBrick'}},
 {k:'shoal2303',re:/^2303 Shoal Creek Boulevard$/,facade:{facing:[-.59,-.81],brick:'#b9ae91',trim:'#817963',roofRise:.18,wallStyle:'dosRiosStone'}},
 {k:'ldsInstitute',re:/^The Church of Jesus Christ of Latter-day Saints$/,facade:{facing:[1,0],brick:'#a18a73',trim:'#827b6e',roofRise:.10,wallStyle:'wedgewoodBrick'}},
 {k:'luckyLabWestCampus',re:/^Lucky Lab Coffee Co\.$/,facade:{facing:[-1,0],brick:'#d7c5a1',trim:'#76726a',roofRise:1.62,wallStyle:'dosRiosStone',bays:2},sign:{t:'LUCKY LAB COFFEE CO.',c:'#f2e6cb'}},
 {k:'west24Office704',re:/^Property Management of Texas$/,facade:{facing:[0,1],brick:'#8e6c59',trim:'#8e8976',roofRise:.98,wallStyle:'wedgewoodBrick',stories:1,bays:4,roof:'side'}},
 {k:'lamarSeniorActivityCenter',re:/^Lamar Senior Activity Center$/,sign:{t:'LAMAR SENIOR ACTIVITY CENTER',c:'#e0d9c9'}},
 {k:'palladian',re:/^Palladian Condominiums$/},
 {k:'west22Half905',re:/^905 West 22½ Street Apartments$/},
 {k:'leon2220',re:/^2220 Leon Street Apartments$/},
 {k:"phiKappaPsiCourtDeck",re:/^Phi Kappa Psi Court Deck$/},
 {k:'condos2207',re:/^2207 Leon Condominiums$/,sign:{t:'2207 LEON',c:'#742d2e'}},
 {k:'georgianCondos',re:/^Georgian Condominiums$/,sign:{t:'THE GEORGIAN',c:'#ded9c5'}},
 {k:'phiKappaPsiEast',re:/^Phi Kappa Psi East Wing$/},
 {k:'ranchoRioTrailer',re:/^Rancho Rio Eatery$/},
 {k:'neillCochranMuseum',re:/^Neill-Cochran House Museum$/},
 {k:'westCampusCottages',re:/^West Campus Cottages$/},
 {k:'west22Cottages',re:/^West Campus Cottages, West 22nd (?:East Row|West Row|Courtyard Building)$/},
 {k:'wynnWood',re:/^Wynn Wood Condominiums$/,sign:{t:'WynnWood',c:'#e6e4d8'},
  entryLabel:{t:'709 WEST 21ST',c:'#e5e3d8'}},
 {k:'west21GarageApartments',re:/^908 West 21st Street Apartments$/},
 {k:'preservationWest',re:/^Preservation Square West (?:End|Porch Wing)$/},
 {k:'historicWest23',re:/^909 West 23rd Street (?:Building [AB]|Rear Wing)$/},
 {k:'pearl2810Rear',re:/^2810 Pearl Street Rear Apartments$/},
 {k:'pearlAccessory',re:/^2824 Pearl Street Rear Building$/,yard:{facing:[1,0],roof:'front',rise:1.22}},
 {k:'pearlAccessory',re:/^2828 Pearl Street Workshop$/,yard:{facing:[-1,0],roof:'front',rise:2.05,wideEntry:true}},
 {k:'pearlAccessory',re:/^2828 Pearl Street Outbuilding$/,yard:{facing:[0,1],roof:'side',rise:.41}},
 {k:'pearlAccessory',re:/^2827 San Gabriel Street Rear Building$/,yard:{facing:[1,0],roof:'side',rise:2.04,wideEntry:true}},
 {k:'pedroCottageC',re:/^2810 San Pedro Cottage C$/,sign:{t:'2810C',c:'#313638'}},
 {k:'gabriel2819',re:/^2819 San Gabriel Street Duplex$/,sign:{t:'2819',c:'#706755'}},
 {k:'sanPedroPlexes',re:/^(?:2812 San Pedro (?:Street|Accessory Building)|2814 San Pedro Street Unit [12])$/},
 {k:'west28RearApartment',re:/^805 West 28½ Street Rear Apartment$/},
 {k:'sanPedro2833',re:/^2833 San Pedro Street$/},
 {k:'leon2500',re:/^2500 Leon Street Apartments$/,sign:{t:'2500 LEON ST',c:'#34312a'}},
 {k:'west25CompanionNorth',re:/^1108 West 25th Street Apartments$/},
 {k:'west25CompanionSouth',re:/^110[57] West 25th Street Apartments$/},
 {k:'leon2410',re:/^2410 Leon Street Apartments$/},
 {k:'leon2417',re:/^2417 Leon Street Offices$/},
 {k:'sanGabrielPlace',re:/^San Gabriel Place Condominiums$/},
 {k:'escalaNorth',re:/^Escala at San Gabriel North and East Wings$/},
 {k:'escalaSouth',re:/^Escala at San Gabriel South Wing$/},
 {k:'escalaPoolHouse',re:/^Escala Pool House$/},
 {k:'kappaSigmaLodge',re:/^Kappa Sigma Lodge$/,sign:{t:'ΚΣ',c:'#3a3027'}},
 {k:'sigmaChiDormitory',re:/^Sigma Chi Dormitory$/},
 {k:'sigmaChiHouse',re:/^Sigma Chi$/,sign:{t:'ΣΧ',c:'#39362e'}},
 {k:'longviewTerrace',re:/^Longview Terrace$/,sign:{t:'LONGVIEW TERRACE',c:'#e5e7df'}},
 {k:'preservationSquare',re:/^Preservation Square South Wing$/},
 {k:'westMlkGarage',re:/^1230 West MLK Parking Garage$/},
 {k:'pease1302',re:/^Pease Parkside at 1302 West 24th Street$/,lamar:{style:'pease',floors:3,rise:0,wall:'#c8c2b4',frame:'#585b54',facing:[-1, 0]}},
 {k:'lamar1905',re:/^1905 North Lamar Boulevard$/,lamar:{style:'medical',floors:2,rise:0,wall:'#c1bba6',frame:'#585b54',facing:[-0.76, 0.65]}},
 {k:'caswellNortheast',re:/^Caswell Lofts Northeast Building$/,lamar:{style:'loft',floors:3,rise:0,wall:'#8d756b',frame:'#585b54',facing:[-0.77, -0.63]}},
 {k:'caswellCenter',re:/^Caswell Lofts Central Building$/,lamar:{style:'loft',floors:3,rise:0,wall:'#8e776d',frame:'#585b54',facing:[-1, -0.11]}},
 {k:'lamar2201rear',re:/^2201 North Lamar Rear Building$/,lamar:{style:'office',floors:2,rise:0,wall:'#aeaba2',frame:'#585b54',facing:[-1, -0.08]}},
 {k:'house1304west22',re:/^1304 West 22nd Street$/,house:{facing:[0, 1],trim:'#e1dbcc',door:'#655b4a',stories:2,roof:'hip',rise:3.27,finish:'saladoLaps',porch:{kind:'step',depth:.52,width:2.1}}},
 {k:'house1215west22',re:/^1215 West 22½ Street$/,house:{facing:[0, -1],trim:'#e1dbcc',door:'#655b4a',stories:1,roof:'front',rise:1.81,finish:'saladoLaps',porch:{kind:'step',depth:.52,width:2.1}}},
 {k:'house2301shoal',re:/^2301 Shoal Creek Boulevard$/,house:{facing:[-0.63, -0.78],trim:'#e1dbcc',door:'#655b4a',stories:2,roof:'hip',rise:2.06,finish:'kirbyBrick',porch:{kind:'step',depth:.52,width:2.1}}},
 {k:'goffRadkey',re:/^Goff–Radkey House$/,house:{facing:[0, -1],trim:'#e1dbcc',door:'#655b4a',stories:2,roof:'front',rise:2.23,finish:'saladoLaps',porch:{kind:'open',depth:1.68,width:9.15,rail:'#d9d3c1'},roundedPorch:true,backPorch:true,sill:.63,frontGables:[.42]}},
 {k:'lamar2001',re:/^2001 North Lamar Boulevard$/,lamar:{style:'office',floors:1,rise:0,wall:'#ddd7c4',frame:'#4f5552',facing:[-1, 0.35]}},
 {k:'lamar2003',re:/^2003 North Lamar Boulevard$/,lamar:{style:'office',floors:2,rise:0,wall:'#bd946f',frame:'#75644f',facing:[-1, 0]}},
 {k:'lamar2201',re:/^2201 North Lamar Boulevard$/,lamar:{style:'designOffice',floors:2,rise:0,wall:'#b9b0a4',frame:'#50544d',facing:[-1, 0.1]}},
 {k:'lamar2101west',re:/^2101 North Lamar West Building$/,lamar:{style:'residential',floors:3,rise:2.03,wall:'#aa8c71',frame:'#e0d5c2',facing:[-1, 0]}},
 {k:'lamar2101east',re:/^2101 North Lamar East Building$/,lamar:{style:'residential',floors:3,rise:1.74,wall:'#b09577',frame:'#e1d6c4',facing:[-1, 0]}},
 {k:'caswellSouthwest',re:/^Caswell Lofts Southwest Building$/,lamar:{style:'loft',floors:3,rise:0,wall:'#8f7468',frame:'#5c5e59',facing:[-1, 0]}},
 {k:'caswellNorthwest',re:/^Caswell Lofts Northwest Building$/,lamar:{style:'loft',floors:3,rise:0,wall:'#8c766e',frame:'#5c5e59',facing:[-0.87, -0.49]}},
 {k:'caswellSoutheast',re:/^Caswell Lofts Southeast Building$/,lamar:{style:'loft',floors:3,rise:0,wall:'#8d7569',frame:'#5c5e59',facing:[-1, 0]}},
 {k:'lamar1901',re:/^1901 North Lamar Boulevard$/},
 {k:'caswellClubhouse',re:/^Caswell Tennis Center$/},
 {k:'caswellCanopy',re:/^Caswell Tennis Center Canopy$/},
 {k:'rio2826Main',re:/^2826 Rio Grande Street$/,sign:{t:'2826 RIO GRANDE',c:'#e9e4d8'}},
 {k:'rio2826Rear',re:/^2826 Rio Grande Garage Apartment$/},
 {k:'rio2809',re:/^2809 Rio Grande Street Apartments$/,sign:{t:'2809 RIO GRANDE',c:'#eee4d3'}},
 {k:'elmsNueces',re:/^The Elms Condominiums$/},
 {k:'pearl2509',re:/^2509 Pearl Street Apartments$/,sign:{t:'2509',c:'#eae1d1'}},
 {k:'stCharlesLeon',re:/^St\. Charles Condominiums$/},
 {k:'west26Courtyard',re:/^709 West 26th Street Apartments$/,sign:{t:'709',c:'#e7e0d4'}},
 {k:'sanPedro2710',re:/^2710 San Pedro Street Duplex$/},
 {k:'parksAnnexB',re:/^Austin Parks and Recreation Annex B$/},
 {k:'nineHundredGarage',re:/^9Hundred Parking Garage$/,sign:{t:'900 WEST 23RD',c:'#f0e8d2'}},
 {k:'nineHundredApartments',re:/^9Hundred Apartments$/},
 {k:'sanRemo',re:/^San Remo Apartments$/},
 {k:'sanGabriel2217',re:/^2217 San Gabriel Condominiums$/,sign:{t:'2217',c:'#e7e0c7'}},
 {k:'sanAntonio2008',re:/^2008 San Antonio Street$/,sign:{t:'2008',c:'#e4e8d8'}},
 {k:'lowerDragRetail',re:/^(Möge Tee|K-Bop|2004 Guadalupe Street)$/},
 {k:'west23Congregational',re:/^Congregational Church of Austin$/},
 ...[...WEST_22_SURVEY_FRONTAGES,...GRAHAM_SURVEY_FRONTAGES,...SAN_GABRIEL_RESIDENCES,...LONGVIEW_SURVEY_FRONTAGES,...ROBBINS_DAVID_SURVEY,...SHOAL_AREA_SURVEY,...NORTH_SURVEY_HOMES,...RECENT_SURVEY_FRONTAGES].map(([name,facade])=>({k:name,re:new RegExp(`^${name}$`),
  residence:{...facade,facing:facade.facing??[0,Number(name.split(' ')[0])%2?-1:1]}})),
 {k:'cranfillHouse',re:/^Cranfill House$/},
 {k:'cliffDuplex',re:/^1913 Cliff Street (?:East|West) Home$/},
 {k:'cliff1911',re:/^1911 Cliff Street$/},
 {k:'sanGabriel1907',re:/^1907 San Gabriel Street$/},
 {k:'sanGabriel2101',re:/^2101 San Gabriel Street$/},
 {k:'sanGabrielEnvoy',re:/^Envoy Apartments West Campus$/},
 {k:'sanGabriel2200',re:/^2200 San Gabriel (Street|West Building)$/},
 {k:'grahamCondos',re:/^Graham Place Condominiums$/,sign:{t:'GRAHAM PLACE',c:'#873f43'},gate:{t:'CONDOMINIUMS',c:'#873f43'}},
 {k:'sabinalCondos',re:/^Sabinal Condominiums$/},
 {k:'tejasClub',re:/^Tejas Club$/,sign:{t:'TEJAS',c:'#f5f0df'}},
 {k:'houseOfCommons',re:/^House of Commons Co-op$/,sign:{t:'HOUSE OF COMMONS',c:'#427857'}},
 {k:'littlefieldApartments',re:/^Littlefield House Apartments$/,sign:{t:'2608',c:'#4a3c36'}},
 {k:'West Ridge Condominiums',re:/^West Ridge Condominiums$/,
  sign:{t:'West Ridge',c:'#3e474b'},gate:{t:'914 W. 26TH',c:'#3e474b'}},
 {k:'Stoneleigh Condominiums',re:/^Stoneleigh Condominiums$/,
  sign:{t:'STONELEIGH',c:'#494036'},gate:{t:'2409 LEON',c:'#494036'}},
 {k:'Park Terrace',re:/^Park Terrace$/,sign:{t:'1301',c:'#423d34'}},
 {k:'IC2 Institute',re:/^IC2 Institute$/,sign:{t:'2815 SAN GABRIEL',c:'#343530'},gate:{t:'IC² INSTITUTE',c:'#343530'}},
 {k:'ruth22',re:/^Ruth Schulze Co-op$/},
 {k:'avon22',re:/^Avon at 22nd$/},
 {k:'savannah22',re:/^Savannah Condominiums$/},
 {k:'landmark22',re:/^Landmark Square Condominiums$/},
 {k:'west22Duplex',re:/^904 West 22nd Street$/},
 {k:'west22Hornsby',re:/^906 West 22nd Street$/},
 {k:'west22Rear',re:/^90[68] West 22nd Rear Building$/},
 {k:'nuecesMosque',re:/^Nueces Mosque$/,sign:{t:'NUECES MOSQUE',c:'#f5edda'}},
 {k:'nueces1906',re:/^Nueces Mosque, 1906 Nueces$/},
 {k:'gerhardSchoch',re:/^Gerhard-Schoch House$/},
 {k:'superCoop',re:/^College Houses Super Co-op$/,sign:{t:'COLLEGE HOUSES',c:'#e8e6da'}},
 {k:'vanderbilt',re:/^Vanderbilt Condominiums$/,sign:{t:'VANDERBILT',c:'#f1e2c6'}},
 {k:'overlook',re:/^Overlook Condominiums$/},
 {k:'saladoCornerDuplex',re:/^2708 Salado Street$/,sign:{t:'2708',c:'#393c3c'}},
 {k:'saladoDetachedCarport',re:/^2836 Salado Carport$/},
 {k:'casaSalado',re:/^Casa de Salado$/,facing:[1,0]},
 {k:'bigSalado',re:/^Big Salado Apartments$/,facing:[1,0]},
 {k:'littleSalado',re:/^Little Salado Apartments$/,facing:[-1,0]},
 {k:'saladoPlace',re:/^Salado Place Condominiums$/,facing:[1,0],sign:{t:'2604',c:'#373e3f'}},
 {k:'piazzaNavona',re:/^Piazza Navona$/,facing:[0,-1],sign:{t:'PIAZZA NAVONA',c:'#e0d5bc'}},
 {k:'ubcSanctuary',re:/^University Baptist Church$/,facing:[1,0]},
 {k:'ubcEducation',re:/^University Baptist Education Building$/,facing:[-1,0]},
 {k:'parkPlace',re:/^Park Place Apartments$/,facing:[0,-1],sign:{t:'PARK PLACE',c:'#f1e8d8'}},
 {k:'frenchHouse',re:/^French House Co-op$/,facing:[0,1],sign:{t:'FRENCH HOUSE',c:'#e5d6b2'}},
 {k:'twelveOaks',re:/^Twelve Oaks Condominiums$/,facing:[0,1],sign:{t:'TWELVE OAKS',c:'#332e29'},entryLabel:{t:'704',c:'#332e29'}},
 {k:'robbins1919',re:/^1919 Robbins Place$/,facing:[0,-1],sign:{t:'1919',c:'#383d3c'}},
 {k:'boardwalk1909',re:/^Boardwalk at Robbins, 1909$/,facing:[-1,0]},
 {k:'buenaVista',re:/^Buena Vista Condominiums$/,sign:{t:'BUENA VISTA',c:'#48423b'}},
 {k:'hardinMain',re:/^Hardin House$/,sign:{t:'HARDIN HOUSE',c:'#f0e6d2'}},
 {k:'robbinsPlace',re:/^Robbins Place Condominiums$/,sign:{t:'1910',c:'#f0e4d0'}},
 {k:'robbins1903',re:/^1903 Robbins Place Duplex$/},
 {k:'robbins1905',re:/^1905 Robbins Place Apartments$/},
 {k:'robbins1904',re:/^1904 Robbins Place$/,sign:{t:'1904',c:'#292929',vertical:true}},
 {k:'financeCommission',re:/^Texas Finance Commission$/,sign:{t:'STATE FINANCE COMMISSION',c:'#352f25'}},
 {k:'texasHillel',re:/^Texas Hillel Foundation$/,sign:{t:'TEXAS HILLEL',c:'#483927'}},
 {k:'kxan',re:/^KXAN Building \(CW\)$/,sign:{t:'KXAN',c:'#f0f2ec'},
  entryLabel:{t:'908 W MARTIN LUTHER KING BLVD',c:'#3c413c'}},
 ...Object.entries(DAVID_FRONTAGES).map(([a,facade])=>({k:`david-${a}`,
  re:new RegExp(`^${a} David Street$`),residence:facade})),
 ...Object.entries(WEST_22_FRONTAGES).map(([a,facade])=>({k:`west22-${a}`,
  re:new RegExp(`^${a} West 22nd Street$`),residence:{...facade,facing:[0,Number(a)%2?-1:1]}})),
 {k:'west22-901',re:/^901 West 22nd Street$/},
 {k:'west25-1008',re:/^1008 West 25th Street$/,residence:{wall:'#b5ab92',trim:'#c8c6b2',
  door:'#606c5c',roof:'side',stories:2,porch:.11,posts:0,bays:[.23,.80],facing:[0,1],stairs:'#4d6556'}},
 ...Object.entries(WEST_29_FRONTAGES).map(([address,facade])=>({k:`west29-${address}`,
  re:new RegExp(`^${address} West 29th Street$`),residence:{...facade,facing:[0,-1]}})),
 ...Object.entries(SAN_PEDRO_FRONTAGES).map(([address,facade])=>({k:`pedro-${address}`,
  re:new RegExp(`^${address} San Pedro Street$`),residence:{...facade,facing:[1,0]}})),
 {k:'pedro2816',re:/^2816 San Pedro Street$/},
 {k:'pearl2800',re:/^2800 Pearl Street Apartments$/,sign:{t:'2800',c:'#f1f4f1'},
  entryLabel:{t:'PEARL STREET',c:'#eef1f2'},gate:{t:'← UNITS 201–301',c:'#eaf0f3'}},
 {k:'chiOmega',re:/^Chi Omega$/,sign:{t:'CHI OMEGA',c:'#eee0c6'}},
 {k:'sandpiper',re:/^Sandpiper Apartments$/},
 {k:'ely',re:/^Ely Properties$/,sign:{t:'ELY',c:'#f1efe5'}},
 {k:'westview',re:/^Westview Condominiums$/,rioFront:{side:1,brick:'#8a5847',upper:'#a2a29b',stories:3}},
 {k:'aepi',re:/^Alpha Epsilon Pi$/,rioFront:{side:-1,brick:'#b49870',upper:'#b49870',stories:3},sign:{t:'ΑΕΠ',c:'#faf6e8'}},
 {k:'stJames',re:/^St\. James Condominiums$/,rioFront:{side:-1,brick:'#97563f',upper:'#97563f',stories:3},sign:{t:'ST JAMES 2811',c:'#f5e9d2'}},
 {k:'treehouse',re:/^Treehouse Condominiums$/,aptFront:{wall:'#cabba0',material:'saladoLaps',roof:'#68655c',floors:3,pitch:2.1},sign:{t:'TREEHOUSE',c:'#324936'}},
 {k:'pedroSquare',re:/^San Pedro Square Condominiums$/,aptFront:{wall:'#f3ead7',material:'upcBrick',roof:'#6e685d',floors:2,pitch:1.25,paving:[-652.6,-628.7,-738.8,-729.1,'#9e9c92']},sign:{t:'2704',c:'#f1e6cb'}},
 {k:'pedroFlats',re:/^San Pedro Flats$/,aptFront:{wall:'#f3e4cc',material:'upcBrick',roof:'#b6b5ad',floors:3},sign:{t:'2708',c:'#f4eadd'}},
 {k:'westplace',re:/^Westplace Condominiums$/,aptFront:{wall:'#e98b70',material:'upcBrick',roof:'#675e50',floors:2,pitch:1.9,parking:true,paving:[-568,-558.5,-769,-744,'#aaa69c']},sign:{t:'WESTPLACE 2706',c:'#29241d'}},
 {k:'pedroOaks',re:/^San Pedro Oaks$/,aptFront:{wall:'#a9a89d',material:'saladoLaps',roof:'#d2cec0',floors:2,court:true,north:true,paving:[-598.4,-588.0,-804.8,-789.1,'#b0a18b']}},
 {k:'parksOffice',re:/^Austin Parks and Recreation Office$/,aptFront:{wall:'#889891',material:'flat',roof:'#b0adaa',floors:1,north:true,paving:[-806.3,-788.2,-1054,-1038.8,'#979790']}},
 {k:'texanPearl',re:/^Texan Pearl$/,sign:{t:'2515',c:'#edebe0'}},
 {k:'vintage',re:/^Vintage West Campus$/,sign:{t:'VINTAGE',c:'#e5e9e4',vertical:true}},
 {k:'saePearl',re:/^Sigma Alpha Epsilon$/,sign:{t:'ΣΑΕ',c:'#35404b'}},
 {k:'saeRear',re:/^Sigma Alpha Epsilon Rear Wing$/},
 {k:'gabrielSquare',re:/^San Gabriel Square Apartments$/,gabriel:{floors:2,wall:'#eee8d2',
  texture:'dosRiosStone',rail:'#476556',roof:'#635b55',court:[-865,-34]},sign:{t:'SAN GABRIEL SQUARE',c:'#efede2'}},
 {k:'somerset',re:/^Somerset Condominiums$/,gabriel:{floors:3,wall:'#eee0c2',
  texture:'dosRiosStone',rail:'#4b423d',roof:'#80756a',court:[-860,-101]},sign:{t:'SOMERSET 2216',c:'#f6eadd'}},
 {k:'westCampusFlats',re:/^West Campus Flats$/,gabriel:{floors:2,wall:'#dcd0a4',
  texture:'flat',rail:'#5b6460',roof:'#746f61',court:[-866,120.4]},sign:{t:'WEST CAMPUS FLATS',c:'#f7f2e6'}},
 {k:'westCampusFlatsSouth',re:/^West Campus Flats South Wing$/,gabriel:{floors:2,wall:'#dcd0a4',
  texture:'flat',rail:'#5b6460',roof:'#746f61',court:[-875,132]}},
 {k:'gabriel2100',re:/^2100 San Gabriel Street$/,gabriel:{floors:2,wall:'#d4a68b',
  texture:'upcBrick',rail:'#426654',roof:'#6d6258'},sign:{t:'2100 SAN GABRIEL',c:'#e9e7d7'}},
 {k:'diplomat',re:/^Diplomat West Campus$/,gabriel:{floors:2,wall:'#dadad1',
  texture:'saladoLaps',rail:'#485154',roof:'#797b7a',face:-1},sign:{t:'DIPLOMAT',c:'#e5e8df'}},
 {k:'rio2717',re:/^2717 Rio Grande Street$/,residence:{wall:'#aeb0ab',trim:'#e2dfd1',door:'#69564e',
  roof:'side',stories:2,porch:.43,posts:4,flatPorch:true,balustrade:true,bays:[.12,.33,.67,.89],shutters:'#535b52'}},
 ...Object.entries(SAN_GABRIEL_FRONTAGES).map(([address,facade])=>({k:`gabriel-${address}`,
  re:new RegExp(`^${address} San Gabriel Street$`),residence:facade})),
 ...Object.entries(SHOAL_CREST_FRONTAGES).map(([address,facade])=>({k:`shoal-${address}`,
  re:new RegExp(`^${address} Shoal Crest Avenue$`),residence:facade})),
 ...Object.entries(PEARL_FRONTAGES).map(([address,facade])=>({k:`pearl-${address}`,
  re:new RegExp(`^${facade.name??address+' Pearl Street'}$`),residence:facade})),
 ...Object.entries(SALADO_FRONTAGES).map(([address,facade])=>({k:`salado-${address}`,re:new RegExp(`^${address} Salado Street$`),residence:facade})),
 {k:'quartersGarage',re:/^The Quarters Garage$/,sign:{t:'QUARTERS PARKING',c:'#edf2eb'}},
 {k:'quartersRio',re:/^The Quarters Rio Grande$/},
 {k:'quartersLease',re:/^The Quarters Leasing Center$/,sign:{t:'THE QUARTERS LEASING CENTER',c:'#f2e8d2'}},
 {k:'quartersSouth',re:/^The Quarters West 22½$/},
 {k:'rambler',re:/^Rambler$/,sign:{t:'RAMBLER',c:'#e4e1d6'},cafe:{t:'DAYDREAMER COFFEE',c:'#faf0d7'}},
 {k:'nueces2400',re:/^2400 Nueces$/,pod:5,measuredTower:true,mainTier:0,towerFloors:11,
  pst:'nuecesLimestone',psel:nuecesPodiumPanel,tst:'nuecesUpper',tsel:nuecesTowerPanel,retail:0,garage:0,
  ctint:'#c8c6bf',crown:'cap',bal:{p:4,c:'#dbd8cb'},sign:{t:'2400 NUECES',c:'#922f1f'}},
 {k:'sag',re:/^San Antonio Garage$/,sign:{t:'SAN ANTONIO GARAGE',c:'#f2eee4'}},
 {k:'union24',re:/^Union on 24th$/,sign:{t:'UNION ON 24TH',c:'#eae2d1'},cafe:{t:"JO'S",c:'#ffefe5'}},
 {k:'villas24',re:/^Villas on 24th$/,sign:{t:'VILLAS ON 24TH',c:'#e2ded1'}},
 {k:'standard',re:/^The Standard$/,fl:17,pod:6,measuredTower:true,pst:'stdP',psel:standardPodiumPanel,tst:'stdT',mech:1,sign:{t:'THE STANDARD',c:'#ffffff',on:'pod'}},
 {k:'icon',re:/^Icon$/,sign:{t:'ICON',c:'#ece9df'}},
 {k:'castilian',re:/^The Castilian$/,sign:{t:'AMERICAN CAMPUS',c:'#273d50'}},
 {k:'yugoRio',re:/^Yugo Austin Rio$/,sign:{t:'YUGO AUSTIN RIO',c:'#eff4cf'}},
 {k:'yugoNueces',re:/^Yugo Austin Nueces$/,sign:{t:'YUGO AUSTIN NUECES',c:'#eff4cf'}},
 {k:'moontower',re:/^Moontower$/,fl:18,pod:5,pst:'moonPodium',tst:'moon',measuredTower:true,towerFloors:13,mech:1,
  tsel:(j,n,e)=>e.nx<-.85||e.nx>.8&&e.mx<-354?1:j===0||j===n-1?2:0,
  sign:{t:'MOONTOWER',c:'#d4672a',on:'top'}},
 {k:'skyloft',re:/^Skyloft Austin$/,sign:{t:'SKYLOFT',c:'#f1f1e9',vertical:true}},
 {k:'inspire',re:/^Inspire on 22nd$/,fl:18,pod:6,set:1.3,pst:'inspP',tst:'inspT',tsel:'corner',crown:'trellis',
  ctint:'#d3e0e3',sign:{t:'INSPIRE',c:'#1f2a30',on:'entry'}},
 {k:'rio21',re:/^21 Rio$/,fl:21,set:2.4,pst:'rioGarage',pod:7,tst:'rioUpper',bal:{p:3,c:'#d4d3cb'},mech:1,
  sign:{t:'21 RIO',c:'#ebede9',on:'entry'}},
 {k:'villasrio',re:/^Villas on Rio$/,sign:{t:'VILLAS ON RIO',c:'#ffffff',on:'pod'}},
 {k:'rise',re:/^Rise at West Campus$/,sign:{t:'RISE',c:'#ffffff',on:'pod'}},
 {k:'callaway',re:/^The Callaway House Austin$/,pod:5,measuredTower:true,pst:'louver',tst:'callT',tsel:'call',crown:'cap',ctint:'#8a4636',retail:0,garage:0,sign:{t:'THE CALLAWAY HOUSE',c:'#e4e5e0',on:'entry'}},
 {k:'uosa',re:/^Union on San Antonio$/,pod:6,measuredTower:true,mainTier:0,pst:'usaP',psel:unionPodiumPanel,tst:'usaD',tsel:unionTowerPanel,crown:'cap',ctint:'#55534f',retail:0,garage:0,sign:{t:'UNION ON SAN ANTONIO',c:'#fff3d7'}},
 {k:'dobie',re:/^Dobie Twenty21$/,fl:27,pod:3,set:6,pst:'mall',tst:'dobie',mech:1,sign:{t:'DOBIE TWENTY21',c:'#c8402e',on:'pod'}},
 {k:'ion',re:/^Ion Austin$/,fl:16,pod:3,set:3,pst:'curtain',ptint:'#b8d8d8',tst:'ion',tsel:'corner',pool:1,sign:{t:'ION',c:'#2f3a42',on:'top'}},
 {k:'sterling',re:/^The Quarters Sterling House$/,pod:0,tst:'stucco',tint:'#e4d6bb',baseBrick:'#b27860',entry:'#535a58',sign:{t:'STERLING HOUSE',c:'#4a342b',on:'entry'}},
 {k:'grayson',re:/^The Quarters Grayson House$/,pod:0,tst:'stucco',tint:'#e1d4b8',baseBrick:'#af7863',entry:'#534c42',sign:{t:'GRAYSON HOUSE',c:'#4a342b',on:'entry'}},
 {k:'torre',re:/^Torre Student Living$/,sign:{t:'2020',c:'#fbf1db',vertical:true}},
 {k:'nine',re:/^The Nine at West Campus$/,pod:0,tst:'nineO',tsel:'edge',sign:{t:'THE NINE',c:'#35393c',on:'top'}},
 {k:'sig1909',re:/^Signature 1909$/,pod:0,tst:'signature',tsel:'edge',sign:{t:'SIGNATURE 1909',c:'#5a4a3a',on:'top'}},
 {k:'pointe',re:/^Tradition on Rio$/,sign:{t:'TRADITION ON RIO',c:'#ece8dc'}},
 {k:'crest',re:/^Crest at Pearl$/,pod:0,tst:'pearl',tsel:'corner',sign:{t:'CREST AT PEARL',c:'#5a4a3a',on:'top'}},
 {k:'coop21',re:/^21st Street Co-op(?: Northwest| Northeast| Southwest| Southeast)?$/},
 {k:'guild',re:/^New Guild Cooperative$/,icc:{wall:'#e1dfcf',trim:'#4c7f71',nx:0,nz:1},sign:{t:'510',c:'#eee5ce'}},
 {k:'audreLorde',re:/^House of Audre Lorde$/,icc:{wall:'#dedbcd',trim:'#526163',nx:-1,nz:0},sign:{t:'HOUSE OF AUDRE LORDE',c:'#4d5e53'}},
 {k:'helios',re:/^Helios Co-op$/,icc:{wall:'#cfbd83',trim:'#8c7354',nx:-1,nz:0},sign:{t:'1909',c:'#f0e1bb'}},
 {k:'eden',re:/^Eden Co-op$/,icc:{wall:'#83a0b5',trim:'#d0d2c5',nx:1,nz:0},sign:{t:'1910',c:'#ece5cd'}},
 {k:'hotelEllaHouse',re:/^Goodall Wooten House$/},
 {k:'hotelEllaWing',re:/^Hotel Ella Guest Wing$/},
 {k:'hotelEllaBallroom',re:/^Hotel Ella Ballroom$/,sign:{t:'HOTEL ELLA',c:'#efebdf'}},
 {k:'2215',re:/^Twenty Two 15$/,pod:0,tst:'rio2215',tsel:'corner',sign:{t:'TWENTY TWO 15',c:'#3a4a56',on:'top'}},
 {k:'nueceshouse',re:/^Nueces House$/,pod:2,set:0,pst:'nuecesMasonry',tst:'nuecesUpper',retail:0,garage:0,
  psel:(j,n,e)=>e.nx>.6&&e.mx<-432?1:0,
  tsel:(j,n,e)=>e.nx>.6&&e.mx>-431?0:e.nz>.65&&j>=Math.ceil(n*.58)?0:1,
  windowAwning:'#48574e',sign:{t:'NUECES HOUSE',c:'#4a3a2a',on:'top'}},
  {k:'villasnueces',re:/^Villas on Nueces$/,sign:{t:'VILLAS ON NUECES',c:'#dbe8e5'},entryLabel:{t:'2207',c:'#4b7d88'}},
 {k:'nineRio',re:/^The Nine at Rio$/,sign:{t:'THE NINE AT RIO',c:'#e2edf0'},entryLabel:{t:'2100',c:'#e7e6de'}},
 {k:'palmetto',re:/^Palmetto Apartment Complex$/,pod:0,tst:'stucco',tint:'#e3d0b1',parkingFront:true,sign:{t:'PALMETTO 2110',c:'#4a3428',on:'entry'}},
 {k:'montage',re:/^Montage Apartments West Campus$/,pod:0,tst:'montage',retail:0,small:1,sign:{t:'MONTAGE',c:'#e8e8df',on:'pod'}},
 {k:'riosquare',re:/^Rio Grande Square Student Housing$/,pod:0,tst:'rioSquare',retail:0,small:1,sign:{t:'RIO GRANDE SQUARE',c:'#43515f',on:'pod'}},
 {k:'whitehall',re:/^Whitehall Cooperative$/,pod:0,tst:'cooperative',tsel:'one',retail:0},
 {k:'muze',re:/^Muze$/,fl:18,pod:4,set:3,pst:'garage',ptint:'#a6a7a6',tst:'muze',tsel:'corner',mech:1,sign:{t:'MUZE',c:'#2c3034',on:'pod'}},
 {k:'mark',re:/^The Mark Austin$/,sign:{t:'THE MARK',c:'#f3eee7'}},
 {k:'block25East',re:/^Block on 25th East$/,sign:{t:'THE BLOCK ON 25TH EAST',c:'#2e302a'}},
 {k:'block25West',re:/^Block on 25th West$/,sign:{t:'BLOCK LEASING CENTER',c:'#efe8dc'}},
 {k:'loneStarLofts',re:/^Lone Star Lofts$/,sign:{t:'LONE STAR LOFTS',c:'#693e2c'}},
 {k:'coopGarage',re:/^University Co-op Parking Garage$/,sign:{t:'CO-OP',c:'#f6e8d5'},
  gate:{t:'PARKING',c:'#f6e8d5',vertical:true},entryLabel:{t:'CO-OP PARKING',c:'#f6e8d5'}},
 {k:'centennial',re:/^Centennial Condominiums$/,sign:{t:'CENTENNIAL CONDOMINIUMS',c:'#e9e0cb'},gate:{t:'501',c:'#343d43'}},
 {k:'webbHall',re:/^Walter Webb Hall$/,sign:{t:'WALTER WEBB HALL',c:'#c9bfb4'},entryLabel:{t:'405 WEST 25TH STREET',c:'#b4a99d'}},
 {k:'otis',re:/^The Otis Hotel, Autograph Collection$/,sign:{t:'THE OTIS',c:'#eee9db'},
  entryLabel:{t:'THE OTIS',c:'#ebe0ca'},gate:{t:'AC HOTEL',c:'#eee9db'},cafe:{t:'BURGER BAR',c:'#f6e8ce'}},
 {k:'regents26',re:/^Regents West at 26th$/,sign:{t:'REGENTS WEST',c:'#e6e2d7',vertical:true},gate:{t:'26TH',c:'#e6e2d7'}},
 {k:'texanTower',re:/^Texan Tower$/,sign:{t:'2505',c:'#302c26'},gate:{t:'TEXAN TOWER',c:'#e4c69a'}},
 {k:'villas26',re:/^Villas on 26th$/,sign:{t:'VILLAS on 26th',c:'#293e49'}},
 {k:'texan26',re:/^Texan26$/,sign:{t:'TEXAN 26',c:'#e6e5dc',vertical:true},entryLabel:{t:'1009',c:'#ccc8b8'}},
 {k:'taos',re:/^Taos Co-op$/,sign:{t:'TAOS COOPERATIVE',c:'#f4dfcc'},entryLabel:{t:'2612',c:'#eadac3'}},
 {k:'dosRios',re:/^Dos Rios Condominiums$/,sign:{t:'Dos Rios',c:'#efede5'},entryLabel:{t:'2818 NUECES',c:'#efede5'}},
 {k:'carrells',re:/^The Carrells Apartments$/,sign:{t:'Carrells Apartments',c:'#373734'},entryLabel:{t:"CLEARANCE 6’ 6”",c:'#443c34'}},
 {k:'coventry',re:/^Coventry Place$/,sign:{t:'COVENTRY PLACE',c:'#f0ece3'},entryLabel:{t:'2814',c:'#ece8e0'}},
 {k:'wedgewood',re:/^Wedgewood Condominiums$/,sign:{t:'WEDGEWOOD',c:'#383c35'},entryLabel:{t:'2802 NUECES',c:'#47382b'}},
 {k:'pendexter',re:/^Zeta Psi$/},
 {k:'pendexterCottage',re:/^Pendexter Cottage$/},
 {k:'hoft',re:/^HOFT Institute$/,sign:{t:'HOFT INSTITUTE',c:'#f2f0dc'}},
 {k:'lenox',re:/^Lenox Condominiums$/},
 {k:'stThomas',re:/^St\. Thomas Condominiums$/,sign:{t:'807',c:'#eee8d9'}},
 {k:'theMansion',re:/^The Mansion$/},
 {k:'pearlCoop',re:/^Pearl Street Co-op$/,sign:{t:'PEARL STREET',c:'#e4ecdf'}},
 {k:'chiPhi',re:/^Chi Phi$/,sign:{t:'ΧΦ',c:'#332b24'}},
 {k:'kirbyHall',re:/^Kirby Hall School$/,sign:{t:'306',c:'#48372f'}},
 {k:'zta',re:/^Zeta Tau Alpha$/,sign:{t:'ZTA',c:'#343835'}},
 {k:'pearl21',re:/^21 Pearl West Campus$/,sign:{t:'911 W. 21ST',c:'#3b3c36'}},
 {k:'upc',re:/^University Presbyterian Church$/},
 {k:'galileo25',re:/^Galileo at 25th$/,sign:{t:'Galileo',c:'#2d3d42'},gate:{t:'910',c:'#d5d3c7'}},
 {k:'block23',re:/^Block on 23rd$/,profile:'block',stone:2,floors:3,corner:[-680,-124],
  membrane:[[[-723,-126.8],[-682,-124.8],[-683,-110],[-692.5,-109],[-694.6,-95.5],[-700.5,-91],[-701,-81],[-723,-82],[-723,-92],[-726,-93]],
            [[-719.2,-113.6],[-694.8,-112],[-695.4,-96.3],[-720,-97.2]]],
  terrace:[[-695.7,-103.2],[-685.7,-101.2],[-686,-86.3],[-688.3,-78.7],[-699,-78.8],[-698.8,-84.3],[-697.3,-84.8]],
  shade:[[-695.8,-91.8],[-693.9,-86.5]]},
 {k:'blockPearlNorth',re:/^Block on Pearl North$/,profile:'block',stone:1,floors:4,corner:[-690,-8],
  membrane:[[[-717.7,-5.5],[-695.8,-4.3],[-697.8,24],[-721.3,22.2],[-721.2,16],[-706.9,18.2],[-705.7,5],[-719.3,3.8]]]},
 {k:'blockPearlSouth',re:/^Block on Pearl South$/,profile:'block',stone:2,floors:4,corner:[-694,73],
  membrane:[[[-718.8,36],[-698.5,37.5],[-699.3,51],[-702.8,57],[-723.7,55.7],[-723.2,53.5],[-709,54.5],[-708.2,40.8],[-720,39.7]]],
  terrace:[[-719.2,56.8],[-702.8,58.8],[-698.2,64.8],[-697.5,68.3],[-722.7,66.8],[-722.5,59]],
  shade:[[-713,62.5],[-704.7,65.2]]},
 {k:'blockLeon',re:/^Block on Leon$/,profile:'block',stone:1,floors:5,corner:[-949,-456],
  membrane:[[[-1001.5,-514],[-989,-510.8],[-953,-507.8],[-950.4,-506.8],[-951.3,-485.4],[-959,-482],
             [-960,-466],[-969,-465],[-970,-460.6],[-1004,-463],[-1000,-472],[-1001,-497]],
            [[-991.7,-499.4],[-962.2,-497.1],[-960.1,-472.2],[-992.4,-473.5]]],
  terrace:[[-960.1,-475.4],[-948.9,-474.2],[-949.6,-457],[-968.3,-459],[-968.2,-464.3],[-961.6,-465.2]],
  shade:[[-957.4,-465.4],[-954.7,-461.3]]}
];
/* unnamed mid and high rises get a style by hash; no sign */
const GEN=[{pod:0,tst:'stucco',tint:'#e6dcc6'},{pod:0,tst:'brick',tint:'#d9a78f'},{pod:0,tst:'panel',tint:'#d5d8d8'},{pod:0,tst:'stuccoBal',tint:'#e4ddd0',bal:{p:3,c:'#d7d2c6'}},{pod:0,tst:'curtain',tint:'#b7c4cb'},{pod:0,tst:'stucco',tint:'#d3bf9f'}];
SP.forEach(s=>{for(const label of [s.sign,s.cafe,s.gate,s.entryLabel])if(label){
 if(label.vertical)label.letters=Array.from(label.t,c=>c===' '?null:sgnIdx(c));
 else label.i=sgnIdx(label.t);
}});
const castLabels=Object.fromEntries([...new Set(['THE','LEASING CENTER','PARKING','2323',...'CASTILIAN'])].map(t=>[t,sgnIdx(t)]));
const SG_TEX=canvas(SW,SRH*Math.max(8,SGN.length),(g,w,h)=>{g.clearRect(0,0,w,h);g.fillStyle='#fff';g.textBaseline='middle';g.font='bold 46px Arial,Helvetica,sans-serif';
 SGN.forEach((t,i)=>{let tw=g.measureText(t).width;let k=1;if(tw>w-24)k=(w-24)/tw;g.save();g.translate(8,i*SRH+SRH/2+2);g.scale(k,1);g.fillText(t,0,0);g.restore();SGN[i]={t,w:Math.min(w-8,tw*k+16)}})});
const SM=new T.MeshBasicMaterial({map:SG_TEX,vertexColors:true,alphaTest:.5});
/* ---------------- geometry helpers ---------------- */
const cc={};const CO=h=>cc[h]||(cc[h]=C(h));
const GA=new Map(),GS=new Map(),cottagesShingles=new Map();
const gOf=(M0,x,z)=>{const k=Math.floor(x/250)+'|'+Math.floor(z/250);let g=M0.get(k);if(!g){g=new Geo();M0.set(k,g)}return g};
const trisOf=()=>{let n=0;for(const g of GA.values())n+=g.p.length/9;for(const g of GS.values())n+=g.p.length/9;return n};
const hsh=(i,j)=>(((i*73856093)^(j*19349663))>>>0);
const okAt=(poly,x,z)=>(insideP(poly,x,z)||free(x,z))&&!onRoadAt(x,z,.3);
const freeRoad=(x,z)=>free(x,z)&&!onRoadAt(x,z,.3);
/* triangle whose winding follows the wanted normal */
const tf=(G,a,b,c,n,col,ua,ub,uc)=>{const ux=b[0]-a[0],uy=b[1]-a[1],uz=b[2]-a[2],vx=c[0]-a[0],vy=c[1]-a[1],vz=c[2]-a[2];const cx=uy*vz-uz*vy,cy=uz*vx-ux*vz,cz=ux*vy-uy*vx;if(cx*n[0]+cy*n[1]+cz*n[2]<0)G.tri(a,c,b,n,col,ua,uc,ub);else G.tri(a,b,c,n,col,ua,ub,uc)};
const qf=(G,a,b,c,d,n,col)=>{tf(G,a,b,c,n,col);tf(G,a,c,d,n,col)};
const fillUp=(G,rings,y,col,normal=UP)=>{try{const v=rings.map(r=>r.map(p=>new T.Vector2(p[0],p[1]))),all=rings.flat(),f=T.ShapeUtils.triangulateShape(v[0],v.slice(1));
 for(const t of f){const[a,b,c]=t.map(i=>all[i]);if(!a||!b||!c)continue;tf(G,[a[0],y,a[1]],[b[0],y,b[1]],[c[0],y,c[1]],normal,col)}}catch(e){}};
const edgesOf=(ring,solid)=>{const o=[];for(let i=0;i<ring.length;i++){let a=ring[i],c=ring[(i+1)%ring.length];const L=Math.hypot(c[0]-a[0],c[1]-a[1]);if(L<.3)continue;let ux=(c[0]-a[0])/L,uz=(c[1]-a[1])/L,nx=uz,nz=-ux;const mx=(a[0]+c[0])/2,mz=(a[1]+c[1])/2;
 if(solid(mx+nx*.6,mz+nz*.6)){[a,c]=[c,a];ux=-ux;uz=-uz;nx=-nx;nz=-nz}o.push({ax:a[0],az:a[1],ux,uz,nx,nz,L,mx,mz,i})}return o};
const PT=(e,s,y,o=OFF)=>[e.ax+e.ux*s+e.nx*o,y,e.az+e.uz*s+e.nz*o];
/* wall strip y0..y1 on edge e made of n storeys of tile style st (variant by bay hash) */
function strip(G,e,y0,y1,nf,st,tint,px,sel,offset=OFF){if(y1-y0<.2)return;const col=CO(tint||'#ffffff');
 if(st==='flat'||e.L<1.6){const c=cellOf('flat',0);G.quad(PT(e,0,y0,offset),PT(e,0,y1,offset),PT(e,e.L,y1,offset),PT(e,e.L,y0,offset),[e.nx,0,e.nz],col,c.uR,c.uL,c.vb,c.vb);return}
 const nb=Math.max(1,Math.round(e.L/BAY)),w=e.L/nb;nf=Math.max(1,nf);
 for(let j=0;j<nb;j++){const s0=j*w,s1=s0+w,sv=sel?sel(j,nb,e):(hsh(e.i*7+j,3)%7);const c=cellOf(st,sv);
  if(px){G.quad(PT(e,s0,y0,offset),PT(e,s0,y1,offset),PT(e,s1,y1,offset),PT(e,s1,y0,offset),[e.nx,0,e.nz],col,c.uR,c.uL,c.vb,vTop(c,px));continue}
  const hh=(y1-y0)/nf;for(let f0=0;f0<nf;f0+=4){const m=Math.min(4,nf-f0),ya=y0+f0*hh,yb=ya+m*hh;
   G.quad(PT(e,s0,ya,offset),PT(e,s0,yb,offset),PT(e,s1,yb,offset),PT(e,s1,ya,offset),[e.nx,0,e.nz],col,c.uR,c.uL,c.vb,vTop(c,m*64))}}}
/* plain-letter sign on edge e centred at s, letter row height h */
function sign(e,s,yc,h,i,hex,off=.35){const sg=SGN[i],wq=h*sg.w/SRH,G=gOf(GS,e.mx,e.mz),v1=1-(i*SRH)/(SRH*Math.max(8,SGN.length)),v0=1-((i+1)*SRH)/(SRH*Math.max(8,SGN.length)),uw=sg.w/SW;
 const a=Math.max(0,s-wq/2);const s0=a,s1=a+wq;if(s1>e.L)return false;
 G.quad(PT(e,s0,yc-h/2,off),PT(e,s0,yc+h/2,off),PT(e,s1,yc+h/2,off),PT(e,s1,yc-h/2,off),[e.nx,0,e.nz],CO(hex),uw,0,v0,v1);return true}
const selT=s=>typeof s.tsel==='function'?s.tsel:s.tsel==='edge'?((j,n,e)=>e.i%2):s.tsel==='call'?((j,n)=>(j===0||j===n-1||j%6===5)?1:0):s.tsel==='corner'?((j,n)=>n>=4&&(j===0||j===n-1)?1:0):s.tsel==='zero'?(()=>0):s.tsel==='one'?(()=>1):undefined;
const WN=typeof WCN_PTS!=='undefined'?WCN_PTS:[];
const done=new Set();let nBuilt=0;const REP=[];
const frontOf=e=>{for(const d of[3,6,10,15])if(onRoadAt(e.mx+e.nx*d,e.mz+e.nz*d,0))return true;return false};
const yMaxAlong=(e)=>{let m=-1e9;for(let k=0;k<=4;k++){const s=e.L*k/4;const p=PT(e,s,0,1);m=Math.max(m,Y(p[0],p[2]))}return m};
const yMinAlong=(e)=>{let m=1e9;for(let k=0;k<=4;k++){const s=e.L*k/4;const p=PT(e,s,0,.5);m=Math.min(m,Y(p[0],p[2]))}return m};
const cenOf=r=>{let x=0,z=0;for(const p of r){x+=p[0];z+=p[1]}return[x/r.length,z/r.length]};
const areaR=r=>{let a=0;for(let i=0;i<r.length;i++){const q=r[(i+1)%r.length];a+=r[i][0]*q[1]-q[0]*r[i][1]}return Math.abs(a)/2};
function callawayEntry(G,e,s,y,door){
 const rot=Math.atan2(e.uz,e.ux),end=5.6,depth=4.3,ceiling=y+3.65;
 const concrete=CO('#c8c5b8'),ceilingPaint=CO('#a9a69d'),inside=CO('#42413e'),rail=CO('#747b79');
 const at=(u,h,d)=>PT(e,door+u,h,d);
 const part=(u,h,d,w,ht,dp,color)=>box(G,...at(u,h,d),w,ht,dp,color,rot);
 // Recessed drop-off bay. The existing building collision starts at the street wall.
 qf(G,at(-end,y,-depth),at(end,y,-depth),at(end,y,.26),at(-end,y,.26),UP,CO('#aa9e90'));
 qf(G,at(-end,ceiling,.27),at(end,ceiling,.27),at(end,ceiling,-depth),at(-end,ceiling,-depth),[0,-1,0],ceilingPaint);
 qf(G,at(-end,y,-depth),at(-end,ceiling,-depth),at(end,ceiling,-depth),at(end,y,-depth),[e.nx,0,e.nz],inside);
 part(0,y+.72,-depth+.03,2.40,1.97,.03,CO('#a6b3aa'));
 for(const u of[-2.4,2.4])for(const d of[-.4,-2.15,-3.8])
  part(u,ceiling-.05,d,.14,.045,1.05,CO('#ddd1b0'));
 for(const side of[-1,1]){
  const u=end*side;
  qf(G,at(u,y,.22),at(u,ceiling,.22),at(u,ceiling,-depth),at(u,y,-depth),[-side*e.ux,0,-side*e.uz],concrete);
  for(const d of[.56,-1.65])part(side*4.75,y,d,.43,3.67,.43,concrete);
  for(const d of[.04,-1.05,-2.2])part(side*3.65,y,d,.11,.88,.11,rail);
  const planter=at(side*7.25,y,.85);
  if(freeRoad(planter[0],planter[2]))part(side*7.25,y,.85,1.75,.56,.68,CO('#3c444a'));
 }
 part(0,ceiling,1.06,15.8,.23,2.42,concrete);
 part(0,ceiling+.226,2.16,15.55,.072,.14,CO('#ddd9cc'));
 return sign(e,door,ceiling+.58,.85,s.sign.i,s.sign.c,2.21);
}
function callawayTerrace(G,y){
 const x=-365.4,z=134.4,a=.085,ux=Math.cos(a),uz=Math.sin(a);
 const at=(u,d,h)=>[x+u*ux-d*uz,h,z+u*uz+d*ux];
 const part=(u,d,h,w,ht,dp,color)=>box(G,...at(u,d,y+h),w,ht,dp,CO(color),a);
 part(0,.15,.03,23.3,.10,9.4,'#a99783');
 part(0,.49,.135,13.7,.14,5.95,'#d7cbb8');
 part(0,.49,.278,12.6,.024,4.98,'#418ba9');
 for(const u of[-7.0,0,7.0])part(u,-3.37,.13,.31,2.58,.33,'#b8ad9a');
 for(const d of[-4.04,-2.34])part(0,d,2.63,16,.16,.14,'#a45339');
 for(let u=-7.8;u<=7.9;u+=.34)part(u,-3.19,2.79,.08,.062,1.84,'#b16145');
 for(let u=-7.4;u<8;u+=2.05)part(u,-2.43,.19,.68,.28,1.3,'#53545a');
}
function standardPodiumPanel(bay,count,edge){
 const [x,,z]=PT(edge,(bay+.5)*edge.L/count,0,0);
 return (edge.nz<-.9&&x<-642)||(edge.nx<-.9&&z<-110)?1:0;
}
function standardTerrace(G,y){
 const x=-642.84,z=-116.7,a=.084,ux=Math.cos(a),uz=Math.sin(a);
 const at=(u,d,h)=>[x+u*ux-d*uz,y+h,z+u*uz+d*ux];
 const part=(u,d,h,w,ht,dp,color)=>box(G,...at(u,d,h),w,ht,dp,CO(color),a);
 part(0,0,.027,26.3,.16,7.62,'#cabfab');
 part(0,.15,.19,23.8,.027,5.1,'#3f9bb7');
 part(-10,.15,.219,2.13,.02,5.08,'#6bb2c8');
 for(let u=-10.9;u<-8.9;u+=.34)part(u,.17,.24,.07,.018,5.03,'#b2dae0');
 for(let u=-9.8;u<10.7;u+=2.05)part(u,-3.15,.19,.66,.31,1.45,'#eee6d5');
 part(13.5,1.25,.06,.31,5.18,6.6,'#4b4d4e');
 part(13.32,3.08,.88,.065,3.86,5.55,'#262f37');
}
function standardStreetCorner(G,e,s,y){
 const from=e.ux>0?0:e.L,away=e.ux>0?1:-1;
 const rot=Math.atan2(e.uz,e.ux),charcoal=CO('#3b4247'),light=CO('#bfbdae');
 const part=(u,h,d,w,ht,depth,color)=>box(G,...PT(e,from+u*away,h,d),w,ht,depth,color,rot);
 const end=14.2,faceHeight=y+8.95;
 const [ax,,az]=PT(e,away>0?from:from-end,y,.075);
 strip(G,{...e,ax,az,L:end},y,y+4.15,1,'retail','#ebe5d1',84,()=>0);
 part(7.15,y+4.14,.29,14.2,.22,.34,charcoal);
 for(const u of[.39,3.72,7.1,10.51,13.91])part(u,y,.31,.10,4.09,.14,charcoal);
 part(6.84,faceHeight,.31,13.50,1.28,.28,charcoal);
 part(6.84,faceHeight+.03,.48,13.1,.08,.07,light);
 s._sign=sign(e,from+6.84*away,faceHeight+.66,.90,s.sign.i,s.sign.c,.49);
}
function unionTowerPanel(bay,count,edge){
 const [, , z]=PT(edge,(bay+.5)*edge.L/count,0,0);
 const light=z>316||edge.nz<-.85||(edge.nx>.85&&z>304);
 return (light?2:0)+(bay%5===2?1:0);
}
function unionPodiumPanel(bay,count,edge){
 const [, , z]=PT(edge,(bay+.5)*edge.L/count,0,0);
 return edge.nx>.85||z>309?1:0;
}
function unionTerrace(G,y){
 const x=-340.9,z=339.3,a=Math.atan2(-1,.087);
 const part=(u,v,h,w,ht,d,color)=>box(G,x+u*Math.cos(a)-v*Math.sin(a),y+h,z+u*Math.sin(a)+v*Math.cos(a),w,ht,d,CO(color),a);
 part(0,0,.035,30.8,.08,10.6,'#aaa49b');
 part(-1.2,-.4,.13,18.7,.025,5.2,'#4292aa');
 part(-1.2,-.4,.155,18.7,.02,.1,'#6bb0c6');
 for(let u=-9;u<=7;u+=1.8)part(u,3.45,.15,.66,.34,1.75,'#ece9de');
 for(const u of [-11,2,10])part(u,-4.55,.15,.45,.89,.42,'#e8ac10');
 part(0,-4.66,.92,30.9,.10,.12,'#4e5251');
 for(let u=-15;u<=15;u+=2.2)part(u,-4.66,.14,.06,.80,.06,'#5c5f5e');
 box(G,-312.6,y+.065,272.5,6.6,.05,11.3,CO('#5e6f4a'),.085);
}
function unionRoofDetails(G,edges,y,yNorth){
 const connector=edges.find(e=>e.nz<-.94&&e.mx>-319&&e.mz>300&&e.mz<305);
 if(connector){
  const [ax,,az]=PT(connector,0,0,.03);
  strip(G,{...connector,ax,az,L:2.7},y-35,y+1.14,1,'flat','#d8a418');
 }
 const angle=Math.atan2(1,-.087);
 for(const [x,z,h] of [[-331.8,292.2,yNorth],[-322.6,331.4,y]]){
  box(G,x,h+1.02,z,6.9,.48,13.3,CO('#a5a39b'),angle);
  for(const dz of [-4.4,-1.5,1.5,4.4])box(G,x-.087*dz,h+1.5,z+dz,2.1,.70,3.4,CO('#737777'),angle);
 }
}
function unionStreetFacade(G,e,s,y,podTop){
 const u=(314-e.az)/e.uz,rot=Math.atan2(e.uz,e.ux);
 const gold=CO('#e7ab13'),glass=CO('#3d5463'),frame=CO('#625b4d');
 const part=(at,h,o,w,ht,d,c)=>box(G,...PT(e,at,h,o),w,ht,d,c,rot);
 part(u,y,.25,9,4.15,.13,glass);
 for(const dx of [-4.5,-2.8,-1.4,0,1.4,2.8,4.5])part(u+dx,y,.36,.08,4.18,.18,frame);
 part(u+6.6,y,.27,3.8,4.36,.23,gold);
 part(u,y+4.15,.60,13.0,.27,1.0,frame);
 part(u+5.8,podTop-9.0,.40,1.68,10.9,.53,gold);
 part(u,podTop+.44,.40,13.4,1.46,.53,gold);
 s._sign=sign(e,u+1.0,podTop+1.15,.79,s.sign.i,s.sign.c,.70);
}
function sanAntonioGarage(b,s){
 const G=gOf(GA,b.cx,b.cz),tier=b.roof,base=b.mid,level=(tier-base)/6;
 const E=edgesOf(b.poly,(x,z)=>insideP(b.poly,x,z));
 const salmon=CO('#a27d6b'),concrete=CO('#c0b7a5'),shadow=CO('#31332f');
 for(const e of E){
  const rot=Math.atan2(e.uz,e.ux),open=e.L>44&&Math.abs(e.nx)>.85;
  const part=(u,y,d,w,h,depth,c)=>box(G,...PT(e,u,y,d),w,h,depth,c,rot);
  strip(G,e,yMinAlong(e)-.4,base+.55,1,'flat','#98716a');
  if(!open){
   strip(G,e,base+.55,tier,6,e.L>18?'mall':'flat','#c9a88f');
  }else{
   const bays=Math.round(e.L/6.2),span=e.L/bays;
   for(let floor=0;floor<6;floor++){
    const y=base+floor*level;
    part(e.L/2,y-.02,-3.05,e.L,.24,5.9,concrete);
    part(e.L/2,y+.23,.06,e.L,1.04,.26,salmon);
    part(e.L/2,y+1.26,.10,e.L,.17,.32,concrete);
    part(e.L/2,y+1.2,-5.9,e.L,level-1.25,.14,shadow);
    for(let bay=0;bay<=bays;bay++)part(bay*span,y+1.38,-.06,.46,level-1.37,.47,concrete);
   }
  }
  part(e.L/2,tier-.06,.08,e.L,.75,.28,salmon);
  part(e.L/2,tier+.69,.08,e.L,.12,.35,concrete);
 }
 fillUp(G,[b.poly],tier+.015,CO('#7a7971'));
 const angle=.086;
 for(const [x,z] of [[-326.7,-322.5],[-288.0,-285.2],[-295.7,-251.7]]){
  box(G,x,tier+.02,z,4.5,2.3,5.4,concrete,angle);
  box(G,x,tier+2.32,z,4.8,.2,5.7,salmon,angle);
 }
 const stripe=CO('#d4cbbb'),parked=[];
 // Four banks of stripes follow the north-south roof aisle in the aerial.
 for(let i=0;i<21;i++){
  const z=-316+i*2.84,shift=-(z+292)*.085;
  for(const [j,x] of [-335,-321,-305,-291].entries()){
   if(![-2,2].every(dx=>insideP(b.poly,x+shift+dx,z)))continue;
   const parkingAngle=j%2===0?.51:-.38;
   box(G,x+shift,tier+.032,z,4.85,.012,.079,stripe,parkingAngle);
   if((i*13+j*17)%19<4&&insideP(b.poly,x+shift,z+1.3))
    parked.push([x+shift,tier+.04,z+1.3,Math.PI/2-parkingAngle]);
  }
 }
 flush(parked);
 for(const x of [-319,-302])box(G,x,tier+.045,-288,.27,.42,50.5,concrete,angle);
 const e=E.find(e=>e.nx>.9&&e.L>45);
 if(e){
  const at=e.L*.3,y=base+4.5;
  box(G,...PT(e,at,y-.7,.30),8.8,1.4,.19,CO('#243748'),Math.atan2(e.uz,e.ux));
  s._sign=sign(e,at,y,.71,s.sign.i,s.sign.c,.42);
 }
 return true;
}
function quartersParkingPortal(G,e,u,width,y){
 const rotation=Math.atan2(e.uz,e.ux),wall=CO('#8f8990'),dark=CO('#262c2e');
 const part=(d,h,z,w,ht,dep,color)=>box(G,...PT(e,u+d,h,z),w,ht,dep,color,rotation);
 part(0,y,-1.9,width,3.36,.14,dark);
 part(0,y+3.36,-.74,width+.34,.29,2.42,wall);
 for(const side of [-1,1]){
  part(side*width/2,y,-.73,.37,3.40,2.4,wall);
  part(side*width*.40,y,.51,.13,1.14,.13,CO('#d0a82a'));
 }
 part(-width*.24,y+.83,-.14,width*.43,.075,.09,CO('#e4e2d6'));
 part(-width*.34,y+.83,-.085,.72,.075,.04,CO('#b6523f'));
}
function quartersGarage(b,s,G,edges){
 const roof=b.roof,base=b.mid,concrete=CO('#b8b2a5'),paint=CO('#d2ccbb'),asphalt=CO('#7e7b73');
 const n=Math.round((roof-base)/3.2),floor=(roof-base)/n;
 for(const e of edges){
  const rot=Math.atan2(e.uz,e.ux),part=(u,y,d,w,h,dep,col)=>box(G,...PT(e,u,y,d),w,h,dep,col,rot);
  const bottom=yMinAlong(e);
  const south=e.nz>.9&&e.L>70,east=e.nx>.9&&e.mz>-48&&e.mz<-30&&e.mx>-551;
  const u=south?(-574.6-e.ax)/e.ux:east?(-49.1-e.az)/e.uz:0;
  if(south||east){
   const width=south?10.3:4.7;
   for(const [from,to] of [[0,u-width/2],[u+width/2,e.L]]){
    if(to-from<.3)continue;
    const [ax,,az]=PT(e,from,0,0);
    strip(G,{...e,ax,az,L:to-from},bottom-.26,base+3.6,1,'flat','#b7ab97');
   }
   const [x,,z]=PT(e,u,0);
   const y=Y(x,z);
   quartersParkingPortal(G,e,u,width,y);
   part(u,y+3.79,.37,width-.46,.88,.31,CO('#40504c'));
   const posted=sign(e,u,y+4.22,south?.57:.44,s.sign.i,s.sign.c,.57);
   s._sign=s._sign||posted;
  }else strip(G,e,bottom-.26,base+3.6,1,'flat','#b7ab97');
  if(e.L<14){
   strip(G,e,base+3.6,roof,5,'flat','#b5b2aa');
  }else{
   // Concrete decks and a dark mesh band behind the openings.
   for(let i=1;i<n;i++){
    const y=base+i*floor;
    part(e.L/2,y-.29,-1.22,e.L,.29,2.57,concrete);
    part(e.L/2,y,.04,e.L,1.43,.32,concrete);
    part(e.L/2,y+1.43,-.85,e.L,floor-1.43,.16,CO('#505352'));
    for(let t=.5;t<e.L;t+=6.1)part(t,y+1.44,.027,.44,floor-1.44,.39,concrete);
   }
  }
  part(e.L/2,roof-.08,.08,e.L,.71,.24,concrete);
 }
 fillUp(G,[b.poly],roof+.022,asphalt);
 const parked=[],angle=.079,zAt=(x,z)=>z+(x+610)*Math.tan(angle);
 for(let i=0;i<38;i++){
  const x=-658+i*2.89;
  for(const [j,row] of [-60.3,-52,-45.3,-36.1].entries()){
   const z=zAt(x,row),r=j%2===0?-.89:1.03;
   if(![[-2,-2],[-2,2],[2,-2],[2,2]].every(([dx,dz])=>insideP(b.poly,x+dx,z+dz)))continue;
   box(G,x,roof+.04,z,5.0,.012,.08,paint,r);
   if((i*11+j*5)%37===0)parked.push([x+1.1,roof+.047,z,r-Math.PI/2]);
  }
 }
 flush(parked);
 const divider=CO('#77766d');
 for(const [x,length] of [[-626.8,37],[-582.3,47]]){
  box(G,x,roof+.045,zAt(x,-48.5),length,.38,.26,divider,angle);
  for(let u=-length/2+4;u<length/2;u+=9.5){
   const pos=x+u,loc=zAt(pos,-48.5);
   box(G,pos,roof+.42,loc,.075,2.43,.075,divider,angle);
   box(G,pos,roof+2.86,loc,.53,.08,.11,divider,angle);
  }
 }
}
function quartersRioStair(G,e,base,westEnd=false){
 const angle=Math.atan2(e.uz,e.ux),run=7.1;
 const dir=(e.ux<0?1:-1)*(westEnd?-1:1),from=dir>0?1.4:e.L-1.4;
 const low=PT(e,from,0,1.25),grade=Y(low[0],low[2]),rise=base+4.28-grade;
 const rail=CO('#9d9d91'),step=CO('#b8b2a3');
 const point=(t,y,d)=>PT(e,from+dir*t,y,d);
 for(let i=0;i<24;i++)box(G,...point((i+.5)*run/24,grade+i*rise/24,1.39),run/24+.018,.16,1.94,step,angle);
 for(const d of [.48,2.34]){
  for(let i=0;i<=4;i++)box(G,...point(i*run/4,grade+i*rise/4+.11,d),.055,.95,.063,rail,angle);
  for(const h of [.39,.69,1.03]){
   const a=point(0,grade+h,d),b=point(run,grade+rise+h,d);
   qf(G,a,[a[0],a[1]+.042,a[2]],[b[0],b[1]+.042,b[2]],b,[e.nx,0,e.nz],rail);
  }
 }
 box(G,...point(run+.74,base+4.21,1.14),1.54,.23,2.48,step,angle);
}
function quartersCommercial(b,s,G,edges){
 const roof=b.roof,base=b.mid,rio=s.k==='quartersRio',lease=s.k==='quartersLease';
 for(const e of edges){
  const east=e.nx>.66,street=rio?(east||e.nz<-.68||e.nz>.82&&e.mx>-543):lease?(east||e.nz>.66):e.nz>.8;
  const top=Math.min(roof,base+4.45),min=yMinAlong(e);
  // The existing Pluckers and Orange Market meshes sit just outside this wall.
  const recessed=lease?{...e,ax:e.ax-e.nx*.17,az:e.az-e.nz*.17}:e;
  strip(G,e,min-.28,base+.16,1,'flat','#b7b1a5');
  strip(G,recessed,base+.16,top,1,street?'retail':'brick',street?'#c3d1c9':'#c6b5a1',street?84:0);
  strip(G,e,top,roof,Math.max(1,Math.round((roof-top)/3.3)),street?'curtain':'panel',street?'#bdc2bd':'#c7c3b8');
  const rot=Math.atan2(e.uz,e.ux);
  if(rio&&street){
   for(let y=top+.43;y<=roof+.04;y+=.91)
    box(G,...PT(e,e.L/2,y,.58),e.L+.13,.12,1.0,CO('#dedfd4'),rot);
   for(let u=.54;u<e.L;u+=3.4)box(G,...PT(e,u,top,.38),.072,roof-top,.15,CO('#a5aaa3'),rot);
   if(e.nz>.82&&e.L>12&&e.mx>-543)quartersRioStair(G,e,base);
  }else if(!lease&&street){
   box(G,...PT(e,e.L/2,top,.48),e.L,.23,.93,CO('#d2d0c6'),rot);
  }
  box(G,...PT(e,e.L/2,roof,.08),e.L,.44,.34,CO('#cdc9bb'),rot);
  if(lease&&e.nz>.83&&e.L>18)
   s._sign=sign(e,e.L*.49,base+4.84,.65,s.sign.i,s.sign.c,.32);
 }
 fillUp(G,[b.poly],roof+.016,CO('#b5b2a8'));
 for(const tier of b.tiers)for(const rings of tier.s){
  for(const e of edgesOf(rings[0],(x,z)=>insideP(rings[0],x,z)))
   strip(G,e,tier.y0,tier.y1,1,'panel','#c7bfae');
  fillUp(G,rings,tier.y1+.017,CO('#b7b2a5'));
 }
}
function nuecesPodiumPanel(bay,count,edge){
 if(edge.nx>.8&&edge.mz<-228)return bay===0||bay===count-1?2:1;
 return bay%6===3?2:0;
}
function nuecesTowerPanel(bay,count,edge){
 if(edge.nz>.83&&edge.mz>-223)return 0;
 if(edge.nx>.85&&edge.mx>-371)return edge.mz<-295?3:1;
 if(edge.mz>-248&&edge.mz<-224)return 2;
 return edge.nx<-.88?3:edge.nz<-.9?0:1;
}
function nuecesCourts(G,y){
 const deck=CO('#bab5aa'),edge=CO('#ded2b8'),water=CO('#3b95a9'),rust=CO('#906750');
 const poolZ=-238.3,a=.084;
 box(G,-398.5,y+.027,poolZ,27.7,.074,12.3,deck,a);
 for(const [x,w,d] of [[-401.7,16.5,5.8],[-390.15,4.5,5.8]]){
  const z=poolZ+(x+398.5)*.084;
  box(G,x,y+.097,z,w+.62,.14,d+.66,edge,a);
  box(G,x,y+.245,z,w,.019,d,water,a);
 }
 for(const z of [-242.4,-234.4])for(const x of [-407.2,-403.9,-400.6,-397.3,-394,-390.7]){
  const baseZ=z+(x+398.5)*.084;
  box(G,x,y+.17,baseZ,.72,.25,1.67,CO('#b9a48c'),a);
  box(G,x,y+.4,baseZ+.33,.69,.075,.42,CO('#cc9569'),a);
 }
 for(const z of [-242.8,-233.8])
  box(G,-409.2,y+.109,z,3.4,.72,.48,rust,a);
 for(const [x,z,w] of [[-385.1,-273.6,11.5],[-373.7,-269.8,10.1],[-381.3,-266.2,12.2]]){
  box(G,x,y+.043,z,w, .14,2.63,CO('#aaa08b'),a);
  box(G,x,y+.19,z,w-.27,.044,2.35,CO('#687354'),a);
 }
}
function nuecesCornerGlass(G,e,ground,top){
 const rotation=Math.atan2(e.uz,e.ux);
 const part=(u,y,w,h,depth,c)=>box(G,...PT(e,u,y,.24),w,h,depth,c,rotation);
 strip(G,e,ground,top,1,'retail','#d0d4c7',84,()=>1);
 part(e.L/2,top,e.L,.22,.34,CO('#c2b69d'));
 for(let u=1.5;u<e.L;u+=3.15)part(u,ground,.17,top-ground,.28,CO('#b6b4a3'));
}
function nuecesLobby(G,e,s){
 const u=(-221.7-e.az)/e.uz;
 const [px,,pz]=PT(e,u,0,.37),y=Y(px,pz),rot=Math.atan2(e.uz,e.ux);
 const frame=CO('#8d8a7c'),glass=CO('#507070'),facing=CO('#d4c2a1');
 const part=(d,height,o,w,h,dp,color)=>box(G,...PT(e,u+d,height,o),w,h,dp,color,rot);
 part(0,y+.12,.28,7.45,4.05,.18,glass);
 for(const d of [-3.65,-2.45,-1.22,0,1.22,2.45,3.65])part(d,y+.118,.37,.085,4.11,.12,frame);
 for(const h of [2.21,3.66])part(0,y+h,.386,7.4,.074,.12,frame);
 part(0,y+4.18,.76,7.75,.26,1.31,facing);
 part(0,y+4.68,.26,6.75,1.21,.20,facing);
 s._sign=sign(e,u,y+5.37,.81,s.sign.i,s.sign.c,.41);
}
function ramblerCourtyard(b,G,y){
 const court=b.holes[0],timber=CO('#9a8471'),stone=CO('#c2baaa'),angle=.083;
 fillUp(G,[court],y,timber);
 const centerX=-374.13,centerZ=-451.5;
 box(G,centerX,y+.025,centerZ,6.13,.082,12.1,stone,angle);
 box(G,centerX,y+.109,centerZ,5.62,.018,11.55,CO('#3f859d'),angle);
 box(G,-375.05,y+.129,-447.9,2.63,.015,3.56,CO('#72a4ad'),angle);
 for(const z of [-449.3,-448.0,-446.7]){
  box(G,-375.4,y+.147,z,.64,.11,1.18,CO('#c0c0ae'),angle);
  box(G,-375.4,y+.25,z-.27,.63,.076,.49,CO('#a7a999'),angle);
 }
 box(G,-372.9,y+.024,-443.2,3.42,.081,3.36,stone,angle);
 box(G,-372.9,y+.11,-443.2,2.95,.018,2.88,CO('#4d8b9b'),angle);
 box(G,-374.7,y+.019,-432.4,4.73,.018,7.8,CO('#626f45'),angle);
 for(const [x,z] of [[-377.2,-438.7],[-371.1,-438.2],[-372.0,-427.7],[-377.3,-429.5]]){
  box(G,x,y+.01,z,.74,.49,.73,CO('#867b65'),angle);
  box(G,x,y+.5,z,.54,.21,.49,CO('#57734a'),angle);
 }
}
function ramblerRecess(G,e,u,ground,head){
 const angle=Math.atan2(e.uz,e.ux),brick=CO('#a56b53');
 const part=(offset,y,d,w,h,dep,color)=>box(G,...PT(e,u+offset,y,d),w,h,dep,color,angle);
 const at=(offset,y,d)=>PT(e,u+offset,y,d),ceiling=CO('#7f5441');
 qf(G,at(-3.43,head+.16,.27),at(3.43,head+.16,.27),at(3.43,head-2.3,-2.15),at(-3.43,head-2.3,-2.15),[0,-1,0],ceiling);
 for(const side of [-1,1]){
  const inset=side*3.40;
  qf(G,at(inset,ground,.29),at(inset,head+.16,.29),at(inset,head-2.30,-2.15),at(inset,ground,-2.15),
   [-side*e.ux,0,-side*e.uz],ceiling);
 }
 part(0,ground,-2.12,6.5,head-ground+.1,.12,CO('#39494b'));
 part(0,ground,-.99,6.43,.049,2.13,CO('#928170'));
 for(let layer=0;layer<6;layer++){
  const d=.15-layer*.37,y=head-layer*.44,w=6.70-layer*.48;
  part(0,y,d,w,.26,.30,brick);
  for(const side of [-1,1])part(side*w/2,ground,d,.30,y-ground,.31,brick);
 }
 for(const side of [-1,0,1])part(side*1.28,ground,-2.04,.096,3.04,.13,CO('#393938'));
}
function rambler(b,s){
 const G=gOf(GA,b.cx,b.cz),roof=b.roof,base=b.mid,shopTop=base+7.3;
 const court=b.holes[0],courtY=Math.max(base-.16,...court.map(p=>Y(...p)))+.04;
 const edges=edgesOf(b.poly,(x,z)=>insideP(b.poly,x,z));
 for(const e of edges){
  const primary=e.L>35&&(e.nx>.84||e.nz<-.84),alongSeton=e.nx<-.9&&e.L>65;
  const grade=yMinAlong(e)-.14,angle=Math.atan2(e.uz,e.ux);
  const nearCorner=primary?(e.nz<-.84?(e.ux>0?e.L-3.4:3.4):(e.uz>0?3.4:e.L-3.4)):null;
  const wallBay=(from,to,y0,y1,tile,color,n=1)=>{
   const [ax,,az]=PT(e,from,0,-OFF);
   strip(G,{...e,ax,az,L:to-from},y0,y1,n,tile,color,tile==='retail'?84:0);
  };
  if(alongSeton){
   const at=(-468.25-e.az)/e.uz;
   wallBay(0,at-3.42,grade,shopTop,'brick','#b97654',2);
   wallBay(at+3.42,e.L,grade,shopTop,'brick','#b97654',2);
   ramblerRecess(G,e,at,grade,shopTop-.16);
   s._sign=sign(e,at+4.8,grade+2.3,.55,s.sign.i,'#e3aa73',.33);
  }else{
   wallBay(0,e.L,grade,shopTop,'brick','#b97654',2);
  }
  if(nearCorner!==null){
   const from=nearCorner-2.7,to=nearCorner+2.7,span=to-from;
   const [ax,,az]=PT(e,from,0,.14);
   const glazed={...e,ax,az,L:span};
   strip(G,glazed,grade+.19,grade+3.48,1,'retail','#c5b9a0',84);
   strip(G,glazed,grade+3.69,shopTop-.19,1,'curtain','#b7c7bf');
   box(G,...PT(e,nearCorner,grade+3.56,.46),span+.4,.18,.74,CO('#8e5f49'),angle);
   for(let i=0;i<5;i++){
    const y=shopTop+i*(roof-shopTop)/5,hh=(roof-shopTop)/5;
    strip(G,glazed,y+.44,y+hh-.4,1,'curtain','#b9d1d6');
   }
   if(e.nx>.84)sign(e,nearCorner,grade+3.15,.46,s.cafe.i,s.cafe.c,.42);
  }
  strip(G,{...e,ax:e.ax-e.nx*OFF,az:e.az-e.nz*OFF},shopTop,roof,5,'ramblerWall',null,0,
   (bay,n)=>primary&&bay>=Math.floor(n*.38)&&bay<Math.floor(n*.56)?1:0);
 }
 for(const hole of b.holes){
  for(const e of edgesOf(hole,(x,z)=>!insideP(hole,x,z))){
   strip(G,e,base-.27,base+3.52,1,'retail','#c5bca8',84);
   strip(G,e,base+3.52,roof,6,'ramblerWall',null,0,()=>0);
  }
 }
 fillUp(G,[b.poly,...b.holes],roof+.021,CO('#bbb9ae'));
 ramblerCourtyard(b,G,courtY);
 for(const tier of b.tiers)for(const rings of tier.s){
  for(const outline of rings){
   const supports=(x,z)=>insideP(rings[0],x,z)&&!rings.slice(1).some(h=>insideP(h,x,z));
   for(const e of edgesOf(outline,supports)){
    strip(G,{...e,ax:e.ax-e.nx*OFF,az:e.az-e.nz*OFF},tier.y0,tier.y1,1,'flat','#334a55');
    if(e.L>12){
     const width=e.L/Math.round(e.L/3.3);
     for(let u=width/2;u<e.L;u+=width)
      box(G,...PT(e,u,tier.y0+.35,.24),.76,.78,.042,CO('#64747a'),Math.atan2(e.uz,e.ux));
    }
    if(e.nx>.86&&e.L>35&&outline===rings[0])
     sign(e,e.L*.2,tier.y1-1.35,.94,s.sign.i,s.sign.c,.28);
   }
  }
  fillUp(G,rings,tier.y1+.023,CO('#c2c2b7'));
 }
 // The opening reaches ground level, so add its walkable courtyard surface.
 const xs=court.map(p=>p[0]),zs=court.map(p=>p[1]);
 courtyardFloors.push({ring:court,y:courtY,minX:Math.min(...xs),minZ:Math.min(...zs),maxX:Math.max(...xs),maxZ:Math.max(...zs)});
 return true;
}
const union24At=(u,v,y)=>[-598.2+u*.9966-v*.0825,y,-198.0+u*.0825+v*.9966];
function union24Decks(G,podium,tower,crown){
 const part=(u,v,y,w,h,d,c)=>box(G,...union24At(u,v,y),w,h,d,CO(c),.0826);
 const turf='#65774d',stone='#bdb4a6',wood='#927b65';
 part(38,42,podium+.051,28,.06,16.4,stone);
 part(38,43.0,podium+.117,12.6,.051,12.2,turf);
 for(const u of [25,50])part(u,47.4,podium+.12,2.1,.23,3.6,'#857062');
 part(38,49.3,podium+.098,12.0,.13,2.22,wood);
 const deckY=tower+.045;
 part(12.4,42.6,deckY,19.7,.105,16.4,wood);
 for(const [u,v,w,d] of [[6.1,37.2,3.6,3.7],[8.0,42.5,5.4,3.1],[17.0,36.1,4.8,3.5],[17.5,46.2,5.1,3.6],[10.0,48.2,3.10,3.1]]){
  part(u,v,deckY+.113,w,.22,d,'#c7bcad');
  part(u,v,deckY+.345,w-.43,.09,d-.43,turf);
 }
 const step=.92;
 for(let u=53.4,ix=0;u<76.6;u+=step,ix++)for(let v=33.65,iz=0;v<51.2;v+=step,iz++)
  part(u,v,deckY,step+.006,.035,step+.006,(ix+iz)%2?'#c19b83':'#dcd0bc');
 part(69.2,42.8,deckY+.043,7.65,.114,13.12,'#c9bdaf');
 part(69.2,42.8,deckY+.157,7.08,.018,12.57,'#397f97');
 part(63.7,46.66,deckY+.043,5.7,.114,5.45,'#c9bdaf');
 part(63.8,46.66,deckY+.158,6.65,.018,4.84,'#5696a9');
 for(let v=37.42;v<46.2;v+=1.24)
  part(65.92,v,deckY+.193,.92,.164,.72,'#dfdfd3');
 for(const u of [55.6,57.35,59.1,60.85,62.6])
  part(u,35.55,deckY+.059,.72,.36,1.80,'#ece4d8');
 for(const u of [12.1,63.9])part(u,24.1,crown+.025,8.0,2.47,8.1,'#a3a39c');
}
function union24EntryPodium(G,b,s,edges){
 const [north,east]=[edges.find(e=>e.nz<-.9),edges.find(e=>e.nx>.9)];
 for(const e of edges){
  const base=yMinAlong(e)-.25,glassTop=base+4.78,roof=b.roof;
  const active=e===north||e===east;
  const aligned={...e,ax:e.ax-e.nx*OFF,az:e.az-e.nz*OFF};
  strip(G,aligned,base,glassTop,1,active?'retail':'panel',active?'#cbd5ca':'#b7b4ac',active?84:0);
  strip(G,aligned,glassTop,roof,4,'union24Rib');
 }
 if(!north)return;
 const rot=Math.atan2(north.uz,north.ux),offset=(-530.2-north.ax)/north.ux;
 const at=(u,y,d)=>PT(north,offset+u,y,d);
 const center=at(0,0,1),base=Y(center[0],center[2]);
 const glass=CO('#587571'),steel=CO('#424745'),green=CO('#50894d');
 const part=(u,y,d,w,h,dep,color)=>box(G,...at(u,y,d),w,h,dep,color,rot);
 part(0,base+.12,.24,8.6,4.35,.13,glass);
 for(const u of [-4.15,-2.79,-1.45,0,1.45,2.79,4.15])
  part(u,base+.12,.35,.08,4.38,.13,steel);
 part(0,base+2.81,.39,8.47,.069,.082,steel);
 part(-2.5,base+1.05,.37,1.55,1.1,.105,green);
 for(const u of [-3.24,-2.49,-1.75])part(u,base+1.05,.425,.07,1.12,.09,CO('#aed087'));
 part(-2.5,base+2.21,.49,1.64,.085,.22,green);
 const cafeSign=at(1.17,base+4.7,.85);
 const orb=new T.Mesh(new T.SphereGeometry(.42,12,8),new T.MeshLambertMaterial({color:'#b12c34'}));
 orb.position.set(...cafeSign);
 scene.add(orb);
 sign(north,offset+1.17,base+4.70,.41,s.cafe.i,s.cafe.c,1.28);
 const lobby=(-545.7-north.ax)/north.ux;
 s._sign=sign(north,lobby,base+5.20,.72,s.sign.i,s.sign.c,.29);
}
function unionOn24th(b,s){
 const G=gOf(GA,b.cx,b.cz),edges=edgesOf(b.poly,(x,z)=>insideP(b.poly,x,z));
 union24EntryPodium(G,b,s,edges);
 fillUp(G,[b.poly],b.roof+.028,CO('#928b79'));
 for(const [i,tier] of b.tiers.entries())for(const rings of tier.s){
  const outline=rings[0],wallEdges=edgesOf(outline,(x,z)=>insideP(outline,x,z));
  const floors=i===0?23:1;
  for(const e of wallEdges){
   const courtyard=e.nz>.8&&e.mx>-580&&e.mx<-546||e.nz<-.8&&e.mx>-580&&e.mx<-546;
   for(let f=0;f<floors;f++){
    const y0=tier.y0+(tier.y1-tier.y0)*f/floors,y1=tier.y0+(tier.y1-tier.y0)*(f+1)/floors;
    const aligned={...e,ax:e.ax-e.nx*OFF,az:e.az-e.nz*OFF};
    const select=bay=>courtyard?2:i>0?3:(bay+(f%4<2?f%4:4-f%4))%5<2+f/floors?0:1;
    strip(G,aligned,y0,y1,1,'union24Panel',null,0,select);
   }
   const rot=Math.atan2(e.uz,e.ux);
   box(G,...PT(e,e.L/2,tier.y1+.018,.045),e.L,.46,.29,CO('#8d8b80'),rot);
  }
  fillUp(G,rings,tier.y1+.033,CO(i>0?'#b0aea6':'#9f9c92'));
 }
 union24Decks(G,b.roof,b.tiers[0].y1,b.tiers[1].y1);
 return true;
}
function castilianEntry(G,e,u,s){
 const [x,,z]=PT(e,u,0,1), y=Y(x,z), angle=Math.atan2(e.uz,e.ux);
 const part=(dx,dy,d,w,h,dep,col)=>box(G,...PT(e,u+dx,y+dy,d),w,h,dep,CO(col),angle);
 part(0,.51,-1.02,5.8,2.77,.13,'#344b57');
 for(const v of [-2.72,-.95,0,.95,2.72])part(v,.51,-.93,.085,2.73,.095,'#a6a9a3');
 part(0,3.26,.38,7.4,.59,1.92,'#d6d3ca');
 for(const v of [-3.17,3.17])part(v,.46,-.20,.61,2.98,1.48,'#c5c3ba');
 for(let i=0;i<3;i++)part(0,.15*(i+1),1.45-.32*i,5.42,.145,.32,'#a49f94');
 for(const v of [-2.21,2.21]){
  for(const d of [.90,1.62])part(v,.29,d,.055,.83,.058,'#818886');
  part(v,1.07,1.27,.06,.055,.86,'#818886');
 }
 for(const v of [-5.6,5.6]){
  part(v,-.03,1.26,3.1,.48,1.14,'#8c6149');
  for(let i=0;i<5;i++)part(v-1.1+i*.55,.39,1.30,.39,.22+(i%3)*.15,.45,'#5d704b');
 }
 const color=s.sign.c;
 const posted=sign(e,u,y+3.63,.50,s.sign.i,color,1.35);
 sign(e,u,y+3.43,.28,castLabels['LEASING CENTER'],color,1.35);
 sign(e,u-3.17,y+2.31,.25,castLabels['2323'],color,.58);
 return posted;
}

function castilian(b,s){
 const main=b.tiers[0], service=b.tiers[1];
 if(!main||!service)return false;
 const G=gOf(GA,b.cx,b.cz), roof=b.roof;
 const tower=main.s[0][0], upper=service.s[0][0], skin='#d3d3cc';
 const edgeFrom=(poly)=>edgesOf(poly,(x,z)=>insideP(poly,x,z));
 for(const e of edgeFrom(b.poly)){
  const west=e.nx<-.9, south=e.nz>.9, grade=yMinAlong(e);
  const axis=z=>(z-e.az)/e.uz;
  const entry=west?axis(-134):0, garage=west?axis(-158.8):0;
  const angle=Math.atan2(e.uz,e.ux);
  const part=(u,y,d,w,h,len,col)=>box(G,...PT(e,u,y,d),w,h,len,CO(col),angle);
  const openings=west?[[entry-3.55,entry+3.55],[garage-3.7,garage+3.7]].sort((a,c)=>a[0]-c[0]):[];
  const wallStops=[0,...openings.flat(),e.L];
  for(let i=0;i<wallStops.length;i+=2){
   const start=wallStops[i],end=wallStops[i+1],span=end-start;
   if(span<.3)continue;
   part((start+end)/2,grade-.25,-.1,span,43.2-grade+.25,.36,'#999b95');
   for(let u=start+1.1;u<end-.6;u+=2.58)part(u,grade+1.65,.10,.31,1.94,.09,'#405662');
  }
  if(west){
   s._sign=castilianEntry(G,e,entry,s);
   const [x,,z]=PT(e,garage,0,1), y=Y(x,z);
   quartersParkingPortal(G,e,garage,7.4,y);
   part(garage,y+3.63,.27,7.5,.46,.20,'#515b60');
   sign(e,garage,y+3.85,.41,castLabels.PARKING,'#e4ded0',.40);
   for(const [u,w] of [[entry,7.10],[garage,7.40]]){
    const [px,,pz]=PT(e,u,0,1);
    const head=Y(px,pz)+3.82;
    part(u,head,-.19,w,Math.max(.27,43.22-head),.34,'#999b95');
   }
  }
  const intervals=south?[[0,e.L*.39],[e.L*.59,e.L]]:[[0,e.L]];
  strip(G,e,43.18,roof,1,'flat',skin);
  for(const [start,end] of intervals){
   const [ax,,az]=PT(e,start,0,0), span={...e,ax,az,L:end-start};
   strip(G,{...span,ax:ax+e.nx*.08,az:az+e.nz*.08},44.2,56.92,4,'castP');
   strip(G,{...span,ax:ax+e.nx*.12,az:az+e.nz*.12},57.98,60.48,1,'glassbox');
   for(let u=start+.29;u<end;u+=.62){
    for(const [base,height] of [[44.2,6.21],[50.50,6.43]]){
     part(u,base,.43,.086,height,.27,'#baced9');
    }
   }
   for(const [y,h] of [[43.12,1.08],[56.95,1.03],[60.49,1.08]]){
    part((start+end)/2,y,.40,end-start,h,.49,skin);
   }
  }
 }
 fillUp(G,[b.poly,tower],roof+.022,CO('#b7b5a8'));
 for(const e of edgeFrom(tower)){
  const angle=Math.atan2(e.uz,e.ux), endFace=e.L<30, u=e.L/2;
  const part=(t,y,d,w,h,dep,col)=>box(G,...PT(e,t,y,d),w,h,dep,CO(col),angle);
  strip(G,e,roof,main.y1,endFace?1:11,endFace?'flat':'cast',endFace?skin:null);
  part(u,main.y1-.05,.2,e.L,.51,.29,'#c8c8bf');
  if(endFace){
   for(let i=0;i<11;i++)part(u,roof+.84+i*2.85,.24,1.11,1.45,.11,'#435c69');
   if(e.nz>.9)sign(e,u-3.25,main.y1-5.9,.68,s.sign.i,s.sign.c,.35);
  }else{
   part(u,roof,.31,4.37,main.y1-roof,.36,'#777975');
   for(const x of [0.26,u-2.2,u+2.2,e.L-.26])part(x,roof,.43,.34,main.y1-roof+.71,.49,skin);
   const top=main.y1-4.1, name='CASTILIAN';
   part(u,top-11.3,.61,1.96,11.52,.21,'#e7e4d8');
   sign(e,u,top-.33,.56,castLabels.THE,'#2f3335',.73);
   Array.from(name).forEach((letter,i)=>sign(e,u,top-1.64-i*1.08,.99,castLabels[letter],'#2f3335',.73));
  }
 }
 fillUp(G,[tower,upper],main.y1+.020,CO('#b6b1a2'));
 for(const e of edgeFrom(upper))strip(G,e,main.y1,service.y1,1,'flat','#bcbdb3');
 fillUp(G,[upper],service.y1+.023,CO('#b5b0a1'));
 const angle=.085;
 for(const [x,z,y,w,h,d] of [[-289,-156,main.y1,5.2,1.8,3.5],[-292,-149,main.y1,4.4,1.16,4.7],
   [-287,-119,main.y1,3.5,.95,2.8],[-275,-155,roof,3.2,1.25,3.35],[-280,-113,roof,2.7,.87,3.25]]){
  box(G,x,y+.06,z,w,h,d,CO('#898a80'),angle);
 }
 return true;
}

function markAustin(b,s){
 const G=gOf(GA,b.cx,b.cz);
 const edges=edgesOf(b.poly,(x,z)=>insideP(b.poly,x,z));
 const street=edges.find(e=>e.nz>.9&&e.L>70);
 const rot=Math.atan2(street.uz,street.ux);
 const entry=(-651-street.ax)/street.ux;
 const [entryX,,entryZ]=PT(street,entry,0,.5);
 const glassBottom=Y(entryX,entryZ)+.08;
 const bay=(offset,y,w,h,d,color,depth=.23)=>box(G,...PT(street,entry+offset,y,depth),w,h,d,CO(color),rot);
 for(const e of edges){
  const base=yMinAlong(e)-.3,glassTop=base+4.4;
  const streetFace=e===street||e.nz<-.87&&e.L>50;
  strip(G,e,base,glassTop,1,streetFace?'retail':'markMasonry',null,streetFace?84:0);
  strip(G,e,glassTop,b.roof,2,'markPanel',null,0,(j,n)=>j===0||j===n-1?2:0);
 }
 bay(0,glassBottom,29,4.45,.13,'#38505a');
 for(let u=-13.5;u<=13.5;u+=4.5){
  bay(u,glassBottom,.25,4.45,.22,'#313637',.36);
 }
 bay(0,glassBottom+2.68,29,.15,.21,'#533b33',.36);
 bay(0,glassBottom+.03,3.2,2.95,.14,'#68868c',.38);
 for(const u of [-1.6,0,1.6])bay(u,glassBottom+.03,.08,2.95,.1,'#283638',.48);
 bay(0,glassBottom+2.94,3.24,.08,.10,'#283638',.48);
 for(const u of [-.28,.28])bay(u,glassBottom+1.02,.065,.29,.065,'#a8aaa3',.56);
 for(const u of [-14.2,-4.5,4.5,14.2])bay(u,glassBottom,1.05,4.55,.48,'#99614a',.42);
 bay(0,glassBottom+4.36,31,2.35,.58,'#a7725c',.42);
 for(let y=4.52;y<6.58;y+=.25)bay(0,glassBottom+y,30.9,.035,.09,'#c18e76',.75);
 s._sign=sign(street,entry,glassBottom+5.4,.87,s.sign.i,s.sign.c,.84);
 fillUp(G,[b.poly],b.roof,CO('#bdb9ae'));

 const floors=[6,2,2,2,1,1];
 for(const [i,tier] of b.tiers.entries())for(const rings of tier.s){
  const [outer,...holes]=rings;
  const within=(x,z)=>insideP(outer,x,z)&&!holes.some(h=>insideP(h,x,z));
  for(const ring of rings)for(const e of edgesOf(ring,within)){
   const court=ring!==outer||(e.nz<-.9&&e.mz>-177&&e.mz<-160&&e.L>20);
   const facade=j=>court?(j%5===0?3:2):j%7===0?3:j%7<3?2:e.nz>.8?0:1;
   strip(G,e,tier.y0,tier.y1,floors[i],'markPanel',null,0,facade);
   if(e.L<5)continue;
   const count=Math.max(1,Math.round(e.L/BAY)),width=e.L/count,angle=Math.atan2(e.uz,e.ux);
   for(let j=0;j<count;j++)if(facade(j)===3){
    for(let f=0;f<floors[i];f++){
     const y=tier.y0+(tier.y1-tier.y0)*f/floors[i]+.2;
     box(G,...PT(e,(j+.5)*width,y,.45),width*.9,.15,.55,CO('#b7b5ac'),angle);
    }
   }
  }
  fillUp(G,rings,tier.y1,CO('#b6b6af'));
 }
 const deck=b.tiers[4].y1;
 const part=(x,z,y,w,h,d,color)=>box(G,x,y,z,w,h,d,CO(color),.083);
 for(const [x,z,w,d] of [[-663,-181,6.2,2.3],[-652,-177.9,4.2,2.6],[-637,-179,4.8,2.7]]){
  part(x,z,b.roof+.03,w,.45,d,'#c2beac');
  part(x,z,b.roof+.48,w-.2,.095,d-.2,'#68854b');
 }
 part(-626.5,-151.6,deck+.025,23.6,.19,4.1,'#c6c0ad');
 part(-626.5,-151.6,deck+.22,23,.035,3.48,'#5aa9b5');
 part(-614.45,-150.6,deck+.026,3.1,.17,3.0,'#c8c4b5');
 part(-614.45,-150.6,deck+.20,2.75,.035,2.65,'#5096ac');
 for(let j=0;j<10;j++)part(-636.2+j*1.52,-154.84+j*.127,deck+.04,.65,.3,1.65,'#dfddd1');
 for(const [x,z] of [[-618,-159.9],[-618.4,-155.5],[-612.8,-159.46],[-613.2,-155.06]])
  part(x,z,deck+.04,.19,2.48,.19,'#266892');
 part(-615.4,-159.68,deck+2.46,5.4,.18,.22,'#266892');
 part(-615.8,-155.28,deck+2.46,5.4,.18,.22,'#266892');
 part(-618.2,-157.7,deck+2.46,.22,.18,4.55,'#266892');
 part(-613,-157.26,deck+2.46,.22,.18,4.55,'#266892');
 for(const [x,z,w,d] of [[-633,-159.0,3.8,2.2],[-629,-162.4,3.8,3.5],[-620.8,-162.8,2.6,3.7]]){
  part(x,z,deck+.025,w,.52,d,'#cbc9bd');
  part(x,z,deck+.545,w-.27,.07,d-.27,'#668051');
 }
 const upperRoof=b.tiers[5].y1;
 part(-657.1,-156.8,upperRoof,7.8,2.35,5.3,'#c5c4bc');
 for(const [x,z,n] of [[-676,-166.5,4],[-679,-162.8,4],[-678,-157.3,4],[-668,-158.7,3]]){
  for(let j=0;j<n;j++){
   part(x+j*2.18,z+j*.18,upperRoof,1.24,.56,1.05,'#888b86');
   part(x+j*2.18,z+j*.18,upperRoof+.56,1.05,.075,.87,'#676b67');
  }
 }
 sign(street,(-621.8-street.ax)/street.ux,deck-1.22,1.08,s.sign.i,s.sign.c,.28);
 const ends=[-643,-608.2].map(x=>(x-street.ax)/street.ux);
 const from=Math.min(...ends),to=Math.max(...ends),mid=(from+to)/2;
 box(G,...PT(street,mid,deck-.07,-.39),to-from,.17,.25,CO('#e0ddd1'),rot);
 box(G,...PT(street,mid,deck+.93,-.4),to-from,.07,.08,CO('#33393a'),rot);
 for(let u=from;u<=to;u+=1.85)box(G,...PT(street,u,deck,-.4),.06,.95,.07,CO('#33393a'),rot);
 return true;
}

function blockOn25th(b,s){
 const west=s.k==='block25West',G=gOf(GA,b.cx,b.cz),edgeList=edgesOf(b.poly,(x,z)=>insideP(b.poly,x,z));
 const stoneTop=b.mid+(west?3.8:6.3);
 const walls=(outlines,y0,y1,floors,base=false)=>{
  const [outer,...holes]=outlines,solid=(x,z)=>insideP(outer,x,z)&&!holes.some(h=>insideP(h,x,z));
  for(const ring of outlines)for(const e of edgesOf(ring,solid)){
   const foot=base?yMinAlong(e)-.28:y0;
   const group=west?(e.mx<-670&&e.mz>-393?3:e.nz>.85?4:2):(e.mx>-566?0:e.nx<-.8||e.nz<-.8?2:1);
   const select=j=>ring!==outer?1:(group===1||group===2)&&j%5===2?0:group;
   const wallTint=e.L<1.6?['#a96a54','#b5a786','#858f86','#bc6d4e','#a2a6a1'][select(0)]:null;
   if(base){
    strip(G,e,foot,stoneTop,west?1:2,'block25Stone',e.L<1.6?'#b8ac94':null,0,j=>west&&e.nz>.8&&j===1?1:0,0);
    strip(G,e,stoneTop,y1,west?1:3,'block25Wall',wallTint,0,select,0);
   }else strip(G,e,y0,y1,floors,'block25Wall',wallTint,0,select,0);
   if(ring===outer&&e.nz>.85&&e.L>6){
    const count=Math.max(1,Math.round(e.L/BAY)),w=e.L/count,rot=Math.atan2(e.uz,e.ux);
    for(let j=1;j<count;j+=3){
     const by=base?stoneTop:y0;
     const levels=base?(west?0:3):floors;
     for(let f=1;f<=levels;f++){
      const y=by+(y1-by)*(f-.90)/levels;
      box(G,...PT(e,(j+.5)*w,y,.47),w*.75,.19,.64,CO('#b3a58e'),rot);
      box(G,...PT(e,(j+.5)*w,y+.2,.76),w*.75,.67,.04,CO('#424743'),rot);
     }
    }
   }
  }
 };
 walls([b.poly],b.base,b.roof,west?1:5,true);
 fillUp(G,[b.poly],b.roof,CO(west?'#c3b8a3':'#b9b6ad'));
 for(const [i,tier] of b.tiers.entries())for(const outlines of tier.s){
  walls(outlines,tier.y0,tier.y1,west?(i===0?4:i===1?1:2):2);
  fillUp(G,outlines,tier.y1,CO(i===0&&west?'#aba79f':'#c7c4ba'));
 }
 const entry=edgeList.filter(e=>e.nz>.75&&e.L>6).sort((a,b)=>{
  const x=west?-680:-573;
  return Math.abs(a.mx-x)-Math.abs(b.mx-x);
 })[0];
 if(entry){
  const u=entry.L/2,rot=Math.atan2(entry.uz,entry.ux),y=yMinAlong(entry)+.08;
  const panel=(offset,bottom,width,height,depth,color)=>box(G,...PT(entry,u+offset,y+bottom,depth),width,height,.15,CO(color),rot);
  panel(0,.08,3.38,2.43,.28,'#405457');
  for(const dx of [-1.68,0,1.68])panel(dx,.08,.09,2.45,.39,'#534940');
  panel(0,2.5,3.72,.41,.43,west?'#54413b':'#e1d6bc');
  s._sign=sign(entry,u,y+2.72,.40,s.sign.i,s.sign.c,.53);
 }
 const top=b.tiers.at(-1).y1,tower=b.tiers.at(-1).s[0][0],center=cenOf(tower);
 box(G,center[0],top,center[1],6.8,.24,7.3,CO('#70685b'),.08);
 if(west){
  const y=b.tiers[0].y1+.055;
  for(const [x,z] of [[-655.8,-386],[-659.9,-381.5]]){
   for(const dx of [-1.1,1.1])for(const dz of [-1.28,1.28])
    box(G,x+dx,y,z+dz,.11,2.22,.11,CO('#435570'));
   for(let dx=-1.18;dx<=1.19;dx+=.28)
    box(G,x+dx,y+2.22,z,.08,.12,2.88,CO('#495b73'));
  }
 }else{
  const y=b.roof+.025,slope='#726f67';
  const points=[[-636.0,-404.0],[-558.5,-398.5],[-551.0,-370.0],[-636.6,-376.7]];
  const flat=[[-629.2,-399.6],[-558.6,-394.5],[-556.1,-375.8],[-629.7,-380.8]];
  for(let i=0;i<4;i++){
   const j=(i+1)%4;
   const p=(coords,i,y)=>[coords[i][0],y,coords[i][1]];
   qf(G,p(points,i,y),p(points,j,y),p(flat,j,y+1.6),p(flat,i,y+1.6),UP,CO(slope));
  }
  fillUp(G,[flat],y+1.61,CO('#c7c3b9'));
 }
 return true;
}

function blockCourtyards(b,s){
 const G=gOf(GA,b.cx,b.cz),[cornerX,cornerZ]=s.corner;
 const wall=(rings,roof,upperOnly)=>{
  const [outside,...holes]=rings;
  const solid=(x,z)=>insideP(outside,x,z)&&!holes.some(h=>insideP(h,x,z));
  for(const ring of rings)for(const e of edgesOf(ring,solid)){
   const ground=upperOnly?b.roof:yMinAlong(e)-.3;
   const stoneTop=upperOnly?ground:b.tiers.length?roof:Math.min(b.mid+s.stone*2.85,roof);
   const corner=Math.hypot(e.mx-cornerX,e.mz-cornerZ)<11;
   const variant=ring!==outside?4:corner?0:e.nx>.75||e.nz>.75?2:1;
   if(!upperOnly)strip(G,e,ground,stoneTop,s.stone,'block25Stone',e.L<1.6?'#b8ac94':null,0,null,0);
   strip(G,e,stoneTop,roof,s.floors,'block25Wall',e.L<1.6?'#999283':null,0,j=>!corner&&j%5===2?1:variant,0);
  }
  fillUp(G,rings,roof,CO('#686966'));
 };
 wall([b.poly,...b.holes],b.roof,false);
 for(const tier of b.tiers)for(const rings of tier.s)wall(rings,tier.y1,true);
 fillUp(G,s.membrane,b.top+.025,CO('#cdcbc2'));
 if(s.terrace)fillUp(G,[s.terrace],b.top+.05,CO('#aea89d'));
 for(const [x,z] of s.shade||[]){
  for(const dx of [-1.34,1.34])for(const dz of [-1.05,1.05])
   box(G,x+dx,b.top+.05,z+dz,.11,2.25,.11,CO('#64574a'));
  for(let j=-4;j<=4;j++)box(G,x+j*.34,b.top+2.3,z,.09,.11,2.4,CO('#64574a'));
 }
 return true;
}

function loneStarLofts(b,s){
 const G=gOf(GA,b.cx,b.cz),roof=b.roof,deck=39.15;
 const edges=edgesOf(b.poly,(x,z)=>insideP(b.poly,x,z));
 const gallery=e=>e.mx>-990&&e.nx>.9&&e.L>16 ||
  e.mx<-982&&e.mz>-344&&e.mz<-319&&e.L>12;
 const fence=(e,height,depth,start=0,end=e.L,spacing=.28)=>{
  const rot=Math.atan2(e.uz,e.ux),metal=CO('#aeb1a5');
  box(G,...PT(e,(start+end)/2,height+.9,depth),end-start,.055,.06,metal,rot);
  for(let u=start+.1;u<end;u+=spacing)
   box(G,...PT(e,u,height+.08,depth),.035,.83,.045,metal,rot);
 };
 for(const e of edges){
  const ground=yMinAlong(e)-.22,hasGallery=gallery(e);
  const lower=hasGallery?deck-3.16:roof-9.6,rot=Math.atan2(e.uz,e.ux);
  strip(G,e,ground,lower,1,'flat','#777a78',0,null,0);
  strip(G,e,Math.max(ground,lower),roof-.32,3,'loftsWall',e.L<1.6?'#858980':null,0,()=>+hasGallery,0);
  box(G,...PT(e,e.L/2,roof-.35,.11),e.L+.05,.35,.26,CO('#686f71'),rot);
  if(!hasGallery)continue;
  for(const y of [deck-.23,deck+2.9]){
   box(G,...PT(e,e.L/2,y,.58),e.L,.23,1.17,CO('#767c80'),rot);
   fence(e,y+.23,1.12);
  }
 }
 fillUp(G,[b.poly],roof,CO('#d0cec6'));

 const deckRing=[[-1007.3,-340.1],[-986.4,-338.6],[-987.6,-322.1],[-1008.6,-323.6]];
 const local=(x,z,u,v)=>[x+u*.997-v*.075,z+u*.075+v*.997];
 const poolOutline=(x,z,width,depth)=>{
  const corners=[[1,1],[-1,1],[-1,-1],[1,-1]],radius=1.1;
  return corners.flatMap(([sx,sz],i)=>Array.from({length:5},(_,j)=>{
   const a=(i+j/4)*Math.PI/2;
   return local(x,z,sx*(width/2-radius)+Math.cos(a)*radius,sz*(depth/2-radius)+Math.sin(a)*radius);
  }));
 };
 const pool=poolOutline(-997.85,-333.25,11.8,6.35);
 const spa=Array.from({length:24},(_,i)=>local(-1001.25,-338.1,1.18*Math.cos(i*Math.PI/12),1.18*Math.sin(i*Math.PI/12)));
 fillUp(G,[deckRing,pool,spa],deck,CO('#978676'));
 for(const ring of [pool,spa]){
  fillUp(G,[ring],deck-.13,CO('#469fae'));
  for(const e of edgesOf(ring,(x,z)=>insideP(ring,x,z)))
   box(G,...PT(e,e.L/2,deck-.16,0),e.L+.08,.19,.14,CO('#c3c0aa'),Math.atan2(e.uz,e.ux));
 }
 for(const e of edgesOf(deckRing,(x,z)=>insideP(deckRing,x,z))){
  const y=yMinAlong(e);
  strip(G,e,y-.23,deck,1,'flat','#817f75',0,null,0);
  if(e.nx<-.9)fence(e,deck,.02);
 }
 for(const x of [-1001,-995.8]){
  const poles=[[x-2.35,-326.5],[x+2.35,-326.15],[x+.15,-330.4]];
  const heights=[2.55,2.8,3.1];
  for(const [i,[px,pz]] of poles.entries())
   box(G,px,deck,pz,.105,heights[i],.105,CO('#3d88a0'));
  const sail=poles.map(([px,pz],i)=>[px,deck+heights[i],pz]);
  tf(G,...sail,UP,CO('#ece8d9'));
  tf(G,...sail,[0,-1,0],CO('#ece8d9'));
 }
 const xs=deckRing.map(p=>p[0]),zs=deckRing.map(p=>p[1]);
 courtyardFloors.push({ring:deckRing,y:deck,minX:Math.min(...xs),maxX:Math.max(...xs),
  minZ:Math.min(...zs),maxZ:Math.max(...zs)});

 const z=-343.05,x=-961.6,grade=Y(x,z);
 const face={ax:x,az:z-2.15,ux:0,uz:1,nx:1,nz:0,L:4.3,mx:x,mz:z};
 box(G,x,grade,z,4.15,1.87,.34,CO('#8b8a87'),Math.PI/2);
 box(G,x+.21,grade+.24,z,3.61,1.35,.16,CO('#e3dbca'),Math.PI/2);
 s._sign=sign(face,2.15,grade+1.02,.38,s.sign.i,s.sign.c,.33);
 for(const zz of [z-3.85,z+3.9])
  box(G,x-.17,Y(x,zz),zz,2.5,1.25,.10,CO('#95553c'),Math.PI/2);
 return true;
}

function sanGabrielCondos(b,s){
 const galileo=s.k==='galileo25',G=gOf(GA,b.cx,b.cz),roof=b.roof;
 const outside=(x,z)=>insideP(b.poly,x,z),edges=edgesOf(b.poly,outside);
 const band=b.mid+(galileo?2.75:4.25),step=(roof-band)/(galileo?5:4);
 for(const e of edges){
  const grade=yMinAlong(e)-.28,rot=Math.atan2(e.uz,e.ux);
  strip(G,e,grade,band,galileo?1:2,'block25Stone',e.L<1.6?'#c6b492':null,0,null,0);
  const cut=galileo?band+3*step:roof;
  strip(G,e,band,cut,galileo?3:4,'block25Wall',e.L<1.6?'#ad9c81':null,0,j=>galileo?(j%4===2?1:0):1,0);
  if(galileo)strip(G,e,cut,roof,2,'block25Wall',e.L<1.6?'#babdb7':null,0,j=>j%4===2?1:4,0);
  if(e.L<5||!(e.nx<-.8||e.nz>.8&&galileo))continue;
  const bays=Math.max(2,Math.round(e.L/3.2)),width=e.L/bays;
  for(let j=1;j<bays;j+=2){
   const u=(j+.5)*width;
   for(let f=0;f<(galileo?5:4);f++){
    const y=band+f*step+.22;
    box(G,...PT(e,u,y,.43),width*.86,.17,.88,CO('#a4a099'),rot);
    for(let a=-3;a<=3;a++)box(G,...PT(e,u+a*width*.12,y+.16,.84),.032,.76,.036,CO('#555352'),rot);
    box(G,...PT(e,u,y+.91,.84),width*.86,.054,.07,CO('#515050'),rot);
   }
  }
 }
 fillUp(G,[b.poly],roof,CO(galileo?'#b9b8af':'#777169'));
 for(const tier of b.tiers)for(const rings of tier.s){
  const [outer]=rings;
  for(const e of edgesOf(outer,(x,z)=>insideP(outer,x,z)))
   strip(G,e,tier.y0,tier.y1,1,galileo?'flat':'block25Wall','#bfb7a7',0,()=>1,0);
  fillUp(G,rings,tier.y1,CO(galileo?'#a6aaab':'#726058'));
 }
 const eligible=edges.filter(e=>e.L>8&&(galileo?e.nz>.8:e.nx<-.8));
 const entry=eligible.sort((a,b)=>galileo?Math.abs(a.mx+760.8)-Math.abs(b.mx+760.8):
  Math.abs(a.mz+437)-Math.abs(b.mz+437))[0];
 if(entry){
  const u=entry.L*.5,rot=Math.atan2(entry.uz,entry.ux);
  const [x,,z]=PT(entry,u,0,1),y=Y(x,z);
  const panel=(du,h,w,r,d,c)=>box(G,...PT(entry,u+du,y+h,d),w,r,.16,CO(c),rot);
  if(galileo){
   panel(0,.02,3.8,2.76,.21,'#293f42');
   for(const du of [-1.77,0,1.77])panel(du,.02,.10,2.81,.31,'#202729');
   panel(0,2.17,3.65,.10,.31,'#202729');
   box(G,...PT(entry,u,y+2.91,.7),4.56,.13,1.25,CO('#90989a'),rot);
   for(const du of [-1.93,1.93])panel(du,2.6,.095,.48,.77,'#575a55');
   s._sign=sign(entry,u,y+3.34,.39,s.sign.i,s.sign.c,.49);
   sign(entry,u,y+2.48,.21,s.gate.i,s.gate.c,.45);
  }else{
   panel(0,.21,2.33,2.72,.23,'#504136');
   for(let n=-6;n<=6;n++)panel(n*.166,.24,.033,2.68,.35,'#89715d');
   panel(0,1.23,2.2,.51,.43,'#53483d');
   sign(entry,u,y+1.49,.2,s.gate.i,s.gate.c,.54);
   s._sign=sign(entry,u,y+3.18,.41,s.sign.i,s.sign.c,.39);
   qf(G,PT(entry,u-3.6,y+.02,.3),PT(entry,u+1.5,y+.29,.3),PT(entry,u+1.5,y+.29,1.68),
      PT(entry,u-3.6,y+.02,1.68),UP,CO('#a9a498'));
   for(const du of [-3.5,-1.8,-.1,1.4])panel(du,.07,.046,1.02,1.67,'#6e5142');
   qf(G,PT(entry,u-3.55,y+.96,1.61),PT(entry,u+1.48,y+1.2,1.61),PT(entry,u+1.48,y+1.2,1.68),
      PT(entry,u-3.55,y+.96,1.68),UP,CO('#705745'));
  }
 }
 if(galileo){
  const cx=-782.55,cz=-390.14;
  const p=(a,r,y)=>[cx+Math.cos(a)*r,y,cz+Math.sin(a)*r];
  for(let floor=0;floor<6;floor++){
   const y=floor===5?roof:band+.06+floor*(roof-band)/5;
   for(let j=0;j<12;j++){
    const a=Math.PI*(.5+j/24),b=Math.PI*(.5+(j+1)/24);
    if(floor!==5){
     const y0=floor===0?band-2.5:y+.21,h=floor===0?2.36:Math.min(2.42,step*.77);
     qf(G,p(a,3.04,y0),p(b,3.04,y0),p(b,3.04,y0+h),p(a,3.04,y0+h),
        [Math.cos((a+b)/2),0,Math.sin((a+b)/2)],CO(j%3===0?'#d8cbbb':'#697f86'));
    }
    tf(G,[cx,y,cz],p(a,4.36,y),p(b,4.36,y),UP,CO('#73777a'));
    const n=[Math.cos((a+b)/2),0,Math.sin((a+b)/2)];
    qf(G,p(a,4.36,y-.13),p(b,4.36,y-.13),p(b,4.36,y),p(a,4.36,y),n,CO('#55575a'));
    if(floor===5)continue;
    qf(G,p(a,4.32,y+.86),p(b,4.32,y+.86),p(b,4.32,y+.92),p(a,4.32,y+.92),n,CO('#494d4e'));
    box(G,...p(a,4.32,y),.045,.89,.045,CO('#545759'));
   }
  }
 }else{
  const top=[[-768.1,-463.8],[-745.7,-461.7],[-745.2,-459.7],[-746.3,-447.7],[-769.5,-449.5]];
  const terrace=[[-768.6,-442.3],[-747.0,-440.4],[-747.8,-431.5],[-769.7,-432.8]];
  fillUp(G,[top],roof+.023,CO('#c8c5bc'));
  fillUp(G,[terrace],roof+.031,CO('#a69d8f'));
  const pool=(offset)=>Array.from({length:32},(_,i)=>{
   const a=i*Math.PI/16,ox=Math.cos(a);
   return [-756.6+(ox<0?-3.25:3.25)+ox*(2.32+offset),-436.95+Math.sin(a)*(2.32+offset)];
  });
  fillUp(G,[pool(.17),pool(0)],roof+.047,CO('#dad6c2'));
  fillUp(G,[pool(0)],roof+.043,CO('#489ca9'));
 }
 return true;
}

function regentsWest26(b,s){
 const G=gOf(GA,b.cx,b.cz),[main,tower]=b.tiers,[shell,court]=main.s[0];
 const roof=main.y1,deck=b.roof,solid=(x,z)=>insideP(shell,x,z)&&!insideP(court,x,z);
 const edges=edgesOf(shell,solid);
 for(const ring of [shell,court])for(const e of edgesOf(ring,solid)){
  const inside=ring===court,base=inside?deck:yMinAlong(e)-.28;
  const corner=!inside&&e.mx>-660&&e.mz>-541;
  const ledge=inside?deck+3.12:b.mid+(corner?9.3:5.1);
  const floors=inside?5:corner?4:5,rot=Math.atan2(e.uz,e.ux);
  strip(G,e,base,ledge,inside?1:corner?3:2,'block25Stone',e.L<1.6?'#b9aa98':null,0,null,0);
  strip(G,e,ledge,roof,floors,corner?'regents26Arch':'block25Wall',
   e.L<1.6?(corner?'#354c63':'#9b998f'):null,0,j=>corner?0:(j%5===3?1:4),0);
  box(G,...PT(e,e.L/2,roof-.34,.2),e.L,.34,.50,CO('#6d6a63'),rot);
  if(e.L<7||corner)continue;
  const count=Math.max(2,Math.round(e.L/3.65)),bay=e.L/count;
  for(let k=0;k<floors;k++){
   const level=ledge+(.18+k)*(roof-ledge)/floors;
   box(G,...PT(e,e.L/2,level-.15,.08),e.L,.12,.25,CO('#c5c0b2'),rot);
   for(let j=1;j<count;j+=3){
    const u=(j+.5)*bay;
    box(G,...PT(e,u,level,.51),bay*.77,.19,1.03,CO('#b3aa9c'),rot);
    box(G,...PT(e,u,level+.92,.95),bay*.77,.058,.06,CO('#464949'),rot);
    for(let l=-3;l<=3;l++)box(G,...PT(e,u+l*bay*.117,level+.15,.95),.042,.79,.038,CO('#535551'),rot);
   }
  }
 }
 fillUp(G,[shell,court],roof,CO('#77736a'));
 fillUp(G,[court],deck,CO('#bcb7aa'));
 const xs=court.map(p=>p[0]),zs=court.map(p=>p[1]);
 courtyardFloors.push({ring:court,y:deck,minX:Math.min(...xs),maxX:Math.max(...xs),
  minZ:Math.min(...zs),maxZ:Math.max(...zs)});
 // Membrane strips between the hips, and the southeast terrace at the corner tower.
 for(const shape of [
  [[-702,-575.8],[-646.2,-571.3],[-646.9,-566.6],[-704,-570.8]],
  [[-702.2,-570.8],[-696.1,-570.3],[-699.3,-544],[-705,-544.7]],
  [[-650.8,-568.2],[-645.7,-567.8],[-647,-549.5],[-652.2,-550.1]],
  [[-696.4,-545.2],[-652.3,-542.6],[-652.6,-538.1],[-697,-540.5]]
 ])fillUp(G,[shape],roof+.035,CO('#c6c4b9'));
 const terrace=[[-656.4,-541.3],[-649,-540.9],[-649.6,-531.7],[-656.9,-532.2]];
 fillUp(G,[terrace],roof+.047,CO('#a79a85'));
 const table=(x,z,y)=>{
  box(G,x,y+.68,z,1.12,.095,1.12,CO('#929b9a'));
  for(const dx of[-.47,.47])for(const dz of[-.47,.47])
   box(G,x+dx,y,z+dz,.053,.7,.053,CO('#757b7b'));
  for(const dx of[-.94,.94]){
   box(G,x+dx,y+.39,z,.52,.08,.55,CO('#929b9a'));
   box(G,x+dx*1.23,y+.39,z,.07,.51,.56,CO('#929b9a'));
  }
 };
 for(const [x,z] of [[-653.05,-537.8],[-653.5,-534.75]]){
  table(x,z,roof+.05);
  for(const dx of[-1.58,1.58])for(const dz of[-1.25,1.25])
   box(G,x+dx,roof+.05,z+dz,.115,2.65,.115,CO('#4b4d48'));
  for(let i=-5;i<=5;i++)box(G,x+i*.31,roof+2.72,z,.09,.105,2.68,CO('#756856'));
 }
 for(const x of [-684,-677,-668])table(x,-554.1,deck);
 for(const rings of tower.s){
  const [top]=rings,c=cenOf(top),up=CO('#635945');
  for(const e of edgesOf(top,(x,z)=>insideP(top,x,z)))
   strip(G,e,tower.y0,tower.y1,1,'regents26Arch',null,0,null,0);
  for(let i=0;i<top.length;i++){
   const a=top[i],b=top[(i+1)%top.length];
   const end=p=>[c[0]+(p[0]-c[0])*1.16,tower.y1,c[1]+(p[1]-c[1])*1.16];
   tf(G,end(a),end(b),[c[0],tower.y1+1.35,c[1]],UP,up);
  }
 }
 const front=edges.filter(e=>e.nz>.7&&e.L>7).sort((a,b)=>b.mx-a.mx)[0];
 if(front){
  const project=x=>clamp((x-front.ax)/front.ux,2.5,front.L-2.5);
  const u=project(-647.4),[x,,z]=PT(front,u,0,.85),y=Y(x,z),angle=Math.atan2(front.uz,front.ux);
  const part=(du,dy,w,h,d,color)=>box(G,...PT(front,u+du,y+dy,d),w,h,.15,CO(color),angle);
  part(0,0,3.85,2.88,.32,'#34454c');
  for(const m of [-1.83,0,1.83])part(m,0,.085,2.92,.42,'#313437');
  box(G,...PT(front,u,y+3.26,.58),5.28,.25,1.30,CO('#33495b'),angle);
  const blade=project(-655.6);
  box(G,...PT(front,blade,y+3.94,.53),1.08,3.88,.8,CO('#384f66'),angle);
  s._sign=true;
  for(const [i,glyph] of s.sign.letters.entries()){
   if(glyph===null)continue;
   s._sign=sign(front,blade,y+7.55-i*.283,.382,glyph,s.sign.c,1.00)&&s._sign;
  }
  sign(front,blade,y+4.11,.32,s.gate.i,s.gate.c,1.00);
 }
 return true;
}

function centennialCondos(b,s){
 const G=gOf(GA,b.cx,b.cz),deck=b.roof,[upper]=b.tiers,[outer,...courts]=upper.s[0],eave=upper.y1;
 const exterior=(x,z)=>insideP(outer,x,z),solid=(x,z)=>exterior(x,z)&&!courts.some(c=>insideP(c,x,z));
 const stairs=[{x:-306.87,z:-480.62,w:3.3,d:4.6},{x:-283.25,z:-478.53,w:3.05,d:4.24}];
 const metal=CO('#434548'),stone=CO('#aaa093');
 const railing=(e,start,end,y,offset)=>{
  const rot=Math.atan2(e.uz,e.ux);
  box(G,...PT(e,(start+end)/2,y+.96,offset),end-start,.05,.06,metal,rot);
  for(let u=start+.11;u<end;u+=.25)box(G,...PT(e,u,y+.11,offset),.032,.87,.034,metal,rot);
 };
 const edges=edgesOf(outer,exterior);
 for(const e of edges){
  const y=yMinAlong(e)-.28;
  strip(G,e,y,deck,1,'centennialWall',e.L<1.6?'#876152':null,0,()=>1,0);
  const stair=stairs.some(p=>Math.abs(e.mx-p.x)<2.5&&Math.abs(e.mz-p.z)<2.46);
  if(stair)continue;
  strip(G,e,deck,eave,3,'centennialWall',e.L<1.6?'#c8b6a1':null,0,j=>(j+e.i)%6===0?1:0,0);
  if(e.L<6)continue;
  const bays=Math.max(2,Math.round(e.L/3.1)),w=e.L/bays,rot=Math.atan2(e.uz,e.ux);
  for(let j=1;j<bays;j+=3)for(let f=0;f<3;f++){
   const u=(j+.5)*w,y=deck+(eave-deck)*f/3+.08;
   box(G,...PT(e,u,y,.36),w*.74,.16,.78,stone,rot);
   railing(e,u-w*.36,u+w*.36,y+.1,.74);
  }
 }
 for(const ring of courts){
  const xs=ring.map(p=>p[0]),zs=ring.map(p=>p[1]);
  courtyardFloors.push({ring,y:deck,minX:Math.min(...xs),maxX:Math.max(...xs),minZ:Math.min(...zs),maxZ:Math.max(...zs)});
  for(const e of edgesOf(ring,solid)){
   strip(G,e,deck,eave,3,'centennialWall',e.L<1.6?'#c8b6a1':null,0,j=>(e.nx<-.8&&j===0)?1:0,0);
   if(e.L<4)continue;
   const rot=Math.atan2(e.uz,e.ux);
   for(let f=1;f<=2;f++){
    const y=deck+(eave-deck)*f/3;
    box(G,...PT(e,e.L/2,y,.43),e.L,.22,.89,stone,rot);
    railing(e,.12,e.L-.12,y,.85);
   }
  }
 }
 const pool=[[-306.31,-437.89],[-296.18,-437.26],[-295.72,-436.65],[-295.98,-434.21],
  [-296.72,-433.59],[-306.46,-434.14],[-306.89,-434.65],[-306.77,-437.42]];
 const poolRim=pool.map(([x,z])=>[-301.3+(x+301.3)*1.038,-435.7+(z+435.7)*1.084]);
 fillUp(G,[courts[0]],deck,CO('#aaa69d'));
 fillUp(G,[courts[1],poolRim],deck,CO('#bdb9b1'));
 fillUp(G,[poolRim,pool],deck+.11,CO('#9a6d61'));
 fillUp(G,[pool],deck+.075,CO('#4a9eaa'));
 for(const [x,z,r] of [[-306.1,-432.1,Math.PI/2],[-300.2,-432.4,0],[-302.1,-419.4,0]]){
  box(G,x,deck+.39,z,1.54,.08,.42,metal,r);
  box(G,x-Math.sin(r)*.16,deck+.46,z-Math.cos(r)*.16,1.54,.38,.045,metal,r);
 }
 fillUp(G,[outer,...courts],eave,CO('#65635f'));
 for(const [c,ridge] of [
  [[[-319.8,-476.8],[-272.4,-472.4],[-273.3,-461],[-321.6,-465.3]],[[-315.6,-470.3],[-278.0,-466.9]]],
  [[[-326.3,-404.1],[-278.3,-400.4],[-278.9,-393.2],[-326.8,-396.8]],[[-322,-401.3],[-282.2,-398.0]]],
  [[[-322,-465],[-310.1,-464],[-314.2,-405],[-326.2,-406.0]],[[-315,-460],[-319.6,-411]]],
  [[[-286.5,-460.5],[-272.5,-459.6],[-276.1,-402.0],[-289.8,-403.1]],[[-279.9,-454.5],[-282.6,-407.5]]]
 ]){
  const p=c.map(([x,z])=>[x,eave+.02,z]);
  const q=ridge.map(([x,z])=>[x,eave+1.75,z]),colors=['#575655','#656461','#555452','#6c6966'];
  qf(G,p[0],p[1],q[1],q[0],UP,CO(colors[0]));
  tf(G,p[1],p[2],q[1],UP,CO(colors[1]));
  qf(G,p[2],p[3],q[0],q[1],UP,CO(colors[2]));
  tf(G,p[3],p[0],q[0],UP,CO(colors[3]));
 }
 for(const {x,z,w,d} of stairs){
  const brick=CO('#865e4e'),archBase=eave-2.67,r=w*.387,front=z-d*.5;
  const barrel=(t,zz)=>[x+w*.54*Math.cos(t),eave+(.19+w*.48)*Math.sin(t),zz];
  for(const xx of [x-w*.444,x+w*.444])
   box(G,xx,deck,z,w*.12,eave-deck,d,brick);
  for(let i=0;i<14;i++){
   const a=Math.PI*i/14,b=Math.PI*(i+1)/14;
   for(const zz of [front,z+d*.5]){
    const p=t=>[x+r*Math.cos(t),archBase+r*Math.sin(t),zz];
    const u=[0,0,zz===front?-1:1],p0=p(a),p1=p(b);
    qf(G,p0,p1,[p1[0],eave,zz],[p0[0],eave,zz],u,brick);
   }
   for(const zz of [front,z+d*.5])
    tf(G,[x,eave,zz],barrel(a,zz),barrel(b,zz),[0,0,zz===front?-1:1],CO('#b9814d'));
   qf(G,barrel(a,front-.16),barrel(b,front-.16),barrel(b,z+d*.5+.16),barrel(a,z+d*.5+.16),
      [Math.cos((a+b)/2),Math.sin((a+b)/2),0],CO('#b88b58'));
  }
  box(G,x,eave-.12,z,w*1.08,.12,d+.32,CO('#79604a'));
  for(let f=0;f<3;f++){
   const low=deck+(eave-deck)*f/3;
   box(G,x,low,z,w*.9,.18,d*.86,stone);
   for(let t=0;t<9;t++)box(G,x,low+.16+t*.285,front+.51+t*.35,w*.66,.13,.42,metal);
  }
 }
 const door=edges.filter(e=>e.nz<-.85&&e.L>5).sort((a,b)=>Math.abs(a.mx+296)-Math.abs(b.mx+296))[0];
 if(door){
  const u=door.L/2,rot=Math.atan2(door.uz,door.ux),[x,,z]=PT(door,u,0,.35),ground=Y(x,z);
  box(G,...PT(door,u,ground,.24),5.3,2.24,.18,CO('#33363b'),rot);
  for(let n=-9;n<=9;n++)box(G,...PT(door,u+n*.272,ground+.1,.37),.044,2.08,.05,metal,rot);
  box(G,...PT(door,u,ground+2.62,.24),5.55,.5,.17,CO('#72615a'),rot);
  s._sign=sign(door,u,ground+2.89,.29,s.sign.i,s.sign.c,.36);
  sign(door,u,ground+3.39,.38,s.gate.i,s.gate.c,.37);
 }
 return true;
}

function coopParkingGarage(b,s){
 const G=gOf(GA,b.cx,b.cz),roof=b.roof,base=b.mid,level=(roof-base)/5;
 const concrete=CO('#c1beb4'),soffit=CO('#a5a49c'),dark=CO('#363b3e');
 const edges=edgesOf(b.poly,(x,z)=>insideP(b.poly,x,z));
 const east=edges.find(e=>e.nx>.94&&e.L>60);
 const flat=(e,y0,y1,color)=>strip(G,e,y0,y1,1,'flat',color,0,null,0);
 for(const e of edges){
  const rot=Math.atan2(e.uz,e.ux),grade=yMinAlong(e)-.33;
  const part=(u,y,d,w,h,dep,color)=>box(G,...PT(e,u,y,d),w,h,dep,color,rot);
  if(e!==east&&!(e.nx<-.9&&e.L>60)){
   flat(e,grade,roof+.58,'#c1beb4');
   for(let u=3.3;u<e.L;u+=5.4)part(u,grade,.021,.034,roof-grade+.56,.036,soffit);
   continue;
  }
  if(e!==east)flat(e,grade,base+level+.6,'#b7b3a9');
  const bays=Math.round(e.L/5.8),span=e.L/bays;
  for(let f=1;f<=4;f++){
   const y=base+f*level;
   part(e.L/2,y-.25,-1.53,e.L,.24,3.12,soffit);
   part(e.L/2,y-.26,.04,e.L,1.29,.28,concrete);
   part(e.L/2,y+.98,.05,e.L,.09,.23,soffit);
   part(e.L/2,y+.99,-3.1,e.L,level-1.26,.12,dark);
   for(let j=0;j<=bays;j++)part(j*span,y+1.02,-.12,.36,level-1.17,.43,concrete);
  }
  part(e.L/2,roof-.45,.07,e.L,1.03,.36,concrete);
 }
 if(east){
  const rot=Math.atan2(east.uz,east.ux),frontAt=z=>(z-east.az)/east.uz;
  const u0=frontAt(-30.3),u1=frontAt(18.7);
  // The engineering photo shows the exit to the south of the glazed ground floor.
  for(const u of [u0,u1]){
   const [x,,z]=PT(east,u,0,1.03),grade=Y(x,z);
   quartersParkingPortal(G,east,u,6.5,grade);
   box(G,...PT(east,u,grade+2.99,.31),7.23,.56,.30,CO('#aa5b35'),rot);
   if(u===u0)s._sign=sign(east,u,grade+3.25,.45,s.entryLabel.i,s.entryLabel.c,.50);
  }
  const ranges=[[.2,Math.min(u0,u1)-3.38],[Math.min(u0,u1)+3.38,Math.max(u0,u1)-3.38],[Math.max(u0,u1)+3.38,east.L-.2]];
  for(const [lo,hi] of ranges){
   const count=Math.max(1,Math.round((hi-lo)/3.65)),w=(hi-lo)/count;
   const e={...east,ax:east.ax+east.ux*lo,az:east.az+east.uz*lo,L:hi-lo};
   flat(e,yMinAlong(e)-.27,base+level-.15,'#a98b73');
   for(let j=0;j<count;j++){
    const u=lo+(j+.5)*w,[x,,z]=PT(east,u,0,.52),grade=Y(x,z);
    box(G,...PT(east,u,grade+.31,.08),Math.min(2.65,w-.24),2.23,.13,CO('#4b6267'),rot);
    box(G,...PT(east,u,grade+.32,.18),.087,2.25,.12,concrete,rot);
    box(G,...PT(east,u,grade+1.64,.18),Math.min(2.65,w-.24),.065,.12,concrete,rot);
    box(G,...PT(east,u,grade+2.63,.23),Math.min(2.9,w-.19),.14,.38,CO('#985d3d'),rot);
   }
  }
  for(const z of [18.5,12.4,-2.6,-9.5,-16.3,-23.2,-30.7]){
   const u=frontAt(z),bottom=base+level+1.3,height=roof-bottom-.24,wide=2.7;
   const d=t=>.15+Math.sin(Math.PI*t)*1.16;
   for(let j=0;j<16;j++){
    const a=j/16,b=(j+1)/16,ya=bottom+height*a,yb=bottom+height*b;
    const f=(u,t,y)=>PT(east,u,y,d(t));
    qf(G,f(u-wide/2,a,ya),f(u+wide/2,a,ya),f(u+wide/2,b,yb),f(u-wide/2,b,yb),
       [east.nx,0,east.nz],CO(j%2?'#596467':'#606b6a'));
    for(const offset of [-wide/2,0,wide/2])
     qf(G,f(u+offset-.035,a,ya),f(u+offset+.035,a,ya),f(u+offset+.035,b,yb),
        f(u+offset-.035,b,yb),[east.nx,.1,east.nz],CO('#838d8b'));
   }
  }
 }
 const south=edges.find(e=>e.nz>.9&&e.L>10);
 if(south){
  const u=south.L*.32,y=roof-2.35,rot=Math.atan2(south.uz,south.ux),orange=CO('#af5e35');
  box(G,...PT(south,u,y-.6,.08),6.06,1.24,.16,orange,rot);
  box(G,...PT(south,u,y-6.3,.08),1.32,5.72,.16,orange,rot);
  sign(south,u,y,.99,s.sign.i,s.sign.c,.18);
  for(const [i,glyph] of s.gate.letters.entries())
   sign(south,u,y-1.17-i*.72,.73,glyph,s.gate.c,.18);
 }
 fillUp(G,[b.poly],roof,CO('#9f9689'));
 for(const tier of b.tiers)for(const rings of tier.s){
  const p=rings[0],blocks=edgesOf(p,(x,z)=>insideP(p,x,z));
  for(const e of blocks)flat(e,tier.y0,tier.y1,'#c9c5ba');
  fillUp(G,rings,tier.y1,CO('#bab8ae'));
 }
 for(const side of [-1,1])for(let i=0;i<21;i++){
  const z=-32+i*2.54,x=-354.3+side*12.23-.079*(z+4);
  if(![-2.3,2.3].every(dx=>insideP(b.poly,x+dx,z)))continue;
  box(G,x,roof+.02,z,4.52,.012,.077,CO('#dad0ac'),.082);
 }
 for(const [z,len] of [[-8.7,27],[18,9.0]]){
  const x=-356.5-(z+4)*.079;
  box(G,x,roof,z,.31,.62,len,soffit,.082);
 }
 return true;
}

function walterWebbHall(b,s){
 const G=gOf(GA,b.cx,b.cz),brick=CO('#b88770'),concrete=CO('#d0c8b9'),steel=CO('#596366');
 const lowerRoof=b.roof,upper=b.tiers[0],cap=b.tiers[1];
 const edges=p=>edgesOf(p,(x,z)=>insideP(p,x,z));
 const base=edges(b.poly),south=base.find(e=>e.nz>.95&&e.L>40);
 const flat=(e,y0,y1,color,offset=0)=>strip(G,e,y0,y1,1,'flat',color,0,null,offset);
 const panel=(e,u0,u1,y0,y1,screen=false,offset=0)=>{
  const tile=cellOf('webbBrick',Number(screen));
  G.quad(PT(e,u0,y0,offset),PT(e,u0,y1,offset),PT(e,u1,y1,offset),PT(e,u1,y0,offset),
    [e.nx,0,e.nz],CO('#fff'),tile.uR,tile.uL,tile.vb,vTop(tile,64));
 };
 const piece=(e,u,y,d,w,h,depth,color)=>box(G,...PT(e,u,y,d),w,h,depth,color,Math.atan2(e.uz,e.ux));
 const glass=(e,u,w,y,h,d)=>{
  piece(e,u,y,d,w,h,.075,CO('#385660'));
  piece(e,u,y+h*.75,d+.05,w,h*.22,.032,CO('#769298'));
  for(const off of [-w/2,-w/6,w/6,w/2])piece(e,u+off,y,d+.085,.055,h,.045,steel);
  piece(e,u,y+h*.38,d+.085,w,.055,.04,steel);
 };
 const balcony=(e,u,y,w)=>{
  piece(e,u,y-.39,.33,w,.39,1.58,concrete);
  piece(e,u,y+.85,1.11,w,.055,.044,steel);
  for(let i=0,n=Math.ceil(w/.19);i<=n;i++)piece(e,u-w/2+i*w/n,y,1.11,.032,.87,.033,steel);
 };
 for(const e of base){
  const grade=yMinAlong(e)-.25,plinth=b.mid+2.35;
  flat(e,grade,plinth,'#292c2e',-.16);
  for(let u=1;u<e.L;u+=2.25){
   if(e===south&&PT(e,u,0,0)[0]>-229)continue;
   piece(e,u,grade,.07,.28,plinth-grade,.31,CO('#393936'));
  }
  if(e===south){
   const along=x=>(x-e.ax)/e.ux;
   const door=along(-224.8);
   glass(e,door,7.5,b.mid-1.3,3.45,.07);
   piece(e,door,b.mid-1.05,.16,.065,2.5,.07,steel);
   for(const x of [-225.25,-224.34])piece(e,along(x),b.mid-.11,.21,.055,.41,.11,concrete);
   const u=along(-217.5);
   piece(e,u,b.mid-1.28,.03,6.13,3.62,.24,CO('#292b2b'));
   s._sign=sign(e,u,b.mid+.92,.58,s.sign.i,s.sign.c,.18);
   sign(e,u,b.mid+.46,.29,s.entryLabel.i,s.entryLabel.c,.18);
  }
  const lowWing=e===south?(-252-e.ax)/e.ux:0;
  if(e!==south)panel(e,0,e.L,plinth,lowerRoof-.13,false,-.12);
  else panel(e,lowWing,e.L,plinth,lowerRoof-.13,false,-.12);
  const bays=Math.max(1,Math.round(e.L/(e===south?7.8:6.2)));
  for(let j=0;j<bays;j++){
   const w=e.L/bays,u=j*w,center=u+w*.5;
   // The upper volume finishes against most of the street elevation.
   if(e===south&&PT(e,center,0,0)[0]>-252)continue;
   const screen=e.nx>.8||e===south;
   panel(e,u+.04,u+w*.55,plinth,lowerRoof,screen,.08);
   glass(e,u+w*.75,w*.34,plinth+.29,lowerRoof-plinth-1.29,-.012);
  }
 }
 fillUp(G,[b.poly],lowerRoof,CO('#787270'));
 for(const [kind,tier] of [upper,cap].entries()){
  for(const rings of tier.s){
   for(const e of edges(rings[0])){
    if(kind===1){flat(e,tier.y0,tier.y1,'#c3b9ac');continue}
    const streetSouth=e.nz>.94&&e.L>12,streetEast=e.nx>.94&&e.L>9;
    if(!streetSouth&&!streetEast){panel(e,0,e.L,tier.y0,tier.y1);continue}
    const count=streetSouth?Math.max(1,Math.round(e.L/7.7)):2,w=e.L/count;
    const glazedBottom=streetSouth?b.mid+2.34:tier.y0-.04;
    // Close the wall behind the recessed glazing and projecting brick panels.
    flat(e,glazedBottom,tier.y1,'#7c6559',-.27);
    for(let j=0;j<count;j++){
     const u=j*w,center=u+w*.735;
     panel(e,u,u+w*.47,glazedBottom,tier.y1,false,.04);
     piece(e,center,glazedBottom,-.22,w*.53,tier.y1-glazedBottom,.04,brick);
     if(streetSouth)panel(e,u+.14,u+w*.46,glazedBottom+.39,tier.y0-.37,true,.051);
     const levels=streetSouth?[glazedBottom,tier.y0,tier.y0+3.22]:[tier.y0,tier.y0+3.22];
     for(const y of levels){
      glass(e,center,w*.45,y+.18,2.42,-.20);
      if(streetEast)balcony(e,center,y,w*.5);
      else piece(e,center,y-.03,-.09,w*.52,.42,.35,concrete);
     }
    }
   }
   fillUp(G,rings,tier.y1,CO(kind===1?'#777474':'#827b71'));
  }
 }
 return true;
}

function otisHotel(b,s){
 const G=gOf(GA,b.cx,b.cz),baseRoof=b.roof,edgeOf=p=>edgesOf(p,(x,z)=>insideP(p,x,z));
 const edges=edgeOf(b.poly),[ac,otis,crown]=b.tiers;
 const south=edges.find(e=>e.nz>.88&&e.L>25);
 const west=edges.filter(e=>e.nx<-.9).sort((a,b)=>b.L-a.L)[0];
 const facade=(e,y0,y1,n,kind)=>strip(G,e,y0,y1,n,'otisWall',null,0,()=>kind,0);
 const part=(e,u,y,d,w,h,dep,color)=>box(G,...PT(e,u,y,d),w,h,dep,CO(color),Math.atan2(e.uz,e.ux));
 const wood='#804832',black='#3b4143',silver='#b6b5ab';
 for(const e of edges){
  const grade=yMinAlong(e)-.3;
  if(e.nx>.84){
   facade(e,grade,baseRoof,2,3);
   continue;
  }
  if(e===south||e===west){
   strip(G,e,grade,baseRoof,1,'retail','#b3a995',84,()=>0,0);
   part(e,e.L/2,baseRoof-.19,.12,e.L,.21,.31,black);
   if(e===south){
    part(e,e.L/2,baseRoof-3.32,.16,e.L,3.32,.27,wood);
    for(let u=.3;u<e.L;u+=.51)part(e,u,baseRoof-3.25,.303,.025,3.18,.031,'#b86e4d');
   }
  }else facade(e,grade,baseRoof,2,3);
 }
 for(const [isOtis,tier] of [[false,ac],[true,otis]]){
  for(const rings of tier.s){
   const perimeter=edgeOf(rings[0]);
   for(const e of perimeter){
    const southGlass=isOtis&&e.nz>.88&&e.L>20;
    const innerSeam=Math.abs(e.mz-392.7)<.15&&e.L>20;
    if(innerSeam&&!isOtis)continue;
    facade(e,innerSeam?ac.y1:tier.y0,tier.y1,innerSeam?1:8,southGlass?0:innerSeam?3:isOtis?1:2);
    if(southGlass){
     for(let i=1;i<=8;i++){
      const y=tier.y0+(tier.y1-tier.y0)*i/8-.13;
      part(e,e.L/2,y,.30,e.L,.18,.56,silver);
     }
     s._sign=sign(e,e.L*.26,tier.y1-1.47,1.66,s.sign.i,s.sign.c,.34);
    }
    if(isOtis&&e.nx>.92&&e.L>16&&e.mz>425){
     const u=e.L*.51,w=Math.min(e.L*.52,11);
     part(e,u,tier.y0,.08,w,tier.y1-tier.y0,.20,black);
     sign(e,u,tier.y1-3.35,1.85,s.sign.i,s.sign.c,.20);
    }
    if(!isOtis&&e.nx>.94&&e.L>18){
     sign(e,e.L*.28,tier.y1-3.2,1.36,s.gate.i,s.gate.c,.13);
    }
   }
   fillUp(G,rings,tier.y1,CO('#c3c0af'));
  }
 }
 if(west){
  for(const [z,label,span] of [[411.9,s.entryLabel,8.6],[389.2,s.gate,7.8]]){
   const u=(z-west.az)/west.uz,[x,,zz]=PT(west,u,0,.95),grade=Y(x,zz);
   part(west,u,grade,.15,span-1.5,3.23,.21,'#455759');
   part(west,u,grade+3.03,1.21,span,.39,2.5,black);
   for(const d of [-1.53,0,1.53])part(west,u+d,grade+.11,.296,.069,2.86,.062,silver);
   sign(west,u,grade+3.68,.68,label.i,label.c,1.29);
  }
  // Bar AC terrace above the southwest corner restaurant frontage.
  const terrace=edges.find(e=>e.nx<-.9&&e.mz>420)||west;
  const u=(427-terrace.az)/terrace.uz,y=baseRoof-4.12;
  part(terrace,u,y,.76,12.8,.43,1.88,black);
  part(terrace,u,y+.42,1.59,12.8,.81,.06,'#688187');
  part(terrace,u,y+1.23,1.59,12.8,.065,.083,silver);
  for(const du of [-5.53,5.53])part(terrace,u+du,y+.42,1.54,.17,3.23,.17,black);
  part(terrace,u,y+3.61,1.11,12.8,.31,2.34,black);
 }
 if(south){
  const u=(-325.8-south.ax)/south.ux,[x,,z]=PT(south,u,0,.75),grade=Y(x,z);
  part(south,u,grade,.15,5.5,2.75,.23,'#333436');
  part(south,u,grade+1,.28,3.55,1.53,.12,'#65706a');
  part(south,u,grade+.87,.5,3.65,.12,.42,wood);
  sign(south,u,grade+3.04,.56,s.cafe.i,s.cafe.c,.43);
 }
 // Service plant occupies the middle of the upper roof, behind the pool deck.
 for(const [x,z,y,w,length] of [[-330.1,405,otis.y1,10.6,19.1],[-329.2,417.6,otis.y1,7.4,9.8],
                              [-323.8,386.3,ac.y1,8.3,7.9],[-337.2,370.5,ac.y1,7.6,5.4]]){
  const shell=CO('#939690'),fan=CO('#5a6160');
  box(G,x,y,z,w,.38,length,shell,.085);
  for(let i=-1;i<2;i++)for(const dx of [-1.5,1.5]){
   const zz=z+i*length*.26,xx=x+dx-(zz-z)*.085;
   box(G,xx,y+.38,zz,2.68,.65,1.74,shell,.085);
   for(const xOff of [-.64,.64])box(G,xx+xOff,y+1.04,zz,.89,.06,.89,fan,.085);
  }
 }
 const pergola=crown.s[0][0],ce=edgeOf(pergola);
 for(const e of ce){
  part(e,e.L/2,crown.y1-.35,.08,e.L,.35,.35,silver);
  part(e,e.L/2,crown.y1-.43,.08,e.L,.08,.26,'#b88050');
 }
 for(const [x,z] of pergola)box(G,x,crown.y0,z,.40,crown.y1-crown.y0,.40,CO(silver));
 const [a,d]=[pergola[0],pergola[1]],L=Math.hypot(d[0]-a[0],d[1]-a[1]);
 for(let u=2;u<L-1;u+=2.6){
  const t=u/L,xx=lerp(a[0],d[0],t),zz=lerp(a[1],d[1],t);
  box(G,xx-.26,crown.y1-.36,zz+1.88,.15,.11,3.85,CO('#b2a28e'),.28);
 }
 const angle=.27,y=otis.y1,x=-322.95,z=431.25;
 const deck=(u,d,up,w,h,len,col)=>box(G,x+u*Math.cos(angle)-d*Math.sin(angle),y+up,
  z+u*Math.sin(angle)+d*Math.cos(angle),w,h,len,CO(col),angle);
 deck(0,0,.028,5.24,.14,12.8,'#b6ac9a');
 deck(0,0,.176,3.85,.024,11.47,'#38849a');
 deck(4.15,0,.04,2.65,.045,12.9,'#587952');
 for(let d=-5.5;d<=5.5;d+=2.15){
  deck(3.70,d,.09,1.29,.22,.61,'#b9b2a2');
  deck(4.12,d,.31,.35,.15,.61,'#ece3d1');
 }
 for(let i=0;i<4;i++){
  deck(-3.76,-4.5+i*2.18,.03,1.91,.16,1.86,'#82746a');
  deck(-3.76,-4.5+i*2.18,1.74,1.91,.16,1.86,'#a79a86');
  for(const dx of [-.82,.82])deck(-3.76+dx,-4.5+i*2.18,.18,.077,1.56,.077,'#666565');
 }
 for(const e of edgeOf(otis.s[0][0])){
  if(e.nz>.88||e.nx>.9&&e.mz>418)part(e,e.L/2,y,.06,e.L,.83,.07,'#60747b');
 }
 return true;
}

function traditionOnRio(b,s){
 const G=gOf(GA,b.cx,b.cz),deck=b.roof,tier=b.tiers[0],top=tier.y1;
 const rings=tier.s[0],poly=rings[0],courts=rings.slice(1);
 const visible=(x,z)=>insideP(poly,x,z)&&!courts.some(p=>insideP(p,x,z));
 const faces=edgesOf(poly,visible),white='#e8e6df',stone='#b5ad9e';
 const south=faces.find(e=>e.nz>.91&&e.L>30),west=faces.filter(e=>e.nx<-.9).sort((a,b)=>b.L-a.L)[0];
 const part=(e,u,y,d,w,h,dep,color)=>box(G,...PT(e,u,y,d),w,h,dep,CO(color),Math.atan2(e.uz,e.ux));
 for(const e of faces){
  const ground=yMinAlong(e)-.34;
  if(e===south||e===west){
   strip(G,e,ground,deck-.22,1,'retail','#ddd9c8',84,()=>0,-.11);
   const n=Math.round(e.L/4.05),w=e.L/n;
   for(let j=0;j<n;j++){
    const u=(j+.08)*w,[x,,z]=PT(e,u,0,.04),y=Y(x,z)-.25;
    part(e,u,y,.12,.38,deck-y,.48,stone);
   }
  }else strip(G,e,ground,deck,1,'brick','#eeeeea',0,()=>0,0);
  strip(G,e,deck,top-.86,5,'pointe',null,0,()=>0,0);
  strip(G,e,top-.86,top,1,'flat',white,0,null,0);
 }
 for(const court of courts)for(const e of edgesOf(court,visible)){
  strip(G,e,deck,top,5,'pointe','#e2daca',0,()=>0,0);
 }
 fillUp(G,rings,top,CO('#c3c0b3'));
 for(const [x,z] of [[-530.8,298.7],[-532.55,311.8],[-533.5,326.55],[-534.9,340.9],[-537,352.1],[-538,365.1],[-520.8,298.7],[-507.8,306.3],[-510.9,335.7],[-511.5,357.4]]){
  if(!visible(x,z))continue;
  box(G,x,top,z,3.7,2.05,4.78,CO('#794237'),.083);
  box(G,x,top+2.05,z,3.87,.12,4.91,CO('#c1b4a6'),.083);
 }
 fillUp(G,[poly],deck,CO('#c5bfad'));
 const courtBox=(x,z,w,h,d,col,y=deck+.024)=>box(G,x,y,z,w,h,d,CO(col),.082);
 courtBox(-520.6,350,5.85,.09,15.2,'#b8ae9c');
 courtBox(-520.6,350,4.25,.026,13.25,'#4b9fae',deck+.117);
 for(const z of [344.4,346.7,349.0,351.3,353.6]){
  courtBox(-523.68-(z-344.4)*.082,z,1.19,.25,.60,'#a28c79');
 }
 courtBox(-519.2,320,6.15,.13,10.75,'#8b9477');
 for(const [x,z] of [[-521.2,317.2],[-517.0,322.8]]){
  courtBox(x,z,1.28,.28,1.28,'#a9977e',deck+.12);
  courtBox(x,z,1.12,.46,1.12,'#5c7552',deck+.38);
 }
 if(west){
  const u=(367.2-west.az)/west.uz,[x,,z]=PT(west,u,0,.7),y=Y(x,z);
  part(west,u,y,.24,2.72,2.72,.24,'#3d5355');
  part(west,u,y,.389,.075,2.75,.057,stone);
  part(west,u,y+3.03,.19,5.7,.65,.38,'#695148');
  s._sign=sign(west,u,y+3.35,.58,s.sign.i,s.sign.c,.40);
 }
 return true;
}

function nineAtRio(b,s){
 const G=gOf(GA,b.cx,b.cz),[upper,overrun]=b.tiers,base=b.roof,top=upper.y1;
 const [poly,court]=upper.s[0],solid=(x,z)=>insideP(poly,x,z)&&!insideP(court,x,z);
 const ax=edgesOf(poly,solid),rim=edgesOf(court,solid);
 const east=ax.find(e=>e.nx>.95&&e.L>41),south=ax.find(e=>e.nz>.95&&e.L>39);
 const part=(e,u,y,d,w,h,dp,col)=>box(G,...PT(e,u,y,d),w,h,dp,CO(col),Math.atan2(e.uz,e.ux));
 const flat=(e,lo,hi,col,d=0)=>strip(G,e,lo,hi,1,'flat',col,0,null,d);
 for(const e of ax){
  const grade=yMinAlong(e)-.30;
  if(e===south||e===east){
   flat(e,grade,base,'#d1cbbd',-.13);
   const bays=Math.round(e.L/2.6),w=e.L/bays;
   for(let j=0;j<bays;j++){
    const u=(j+.5)*w,[x,,z]=PT(e,u,0,.15);
    if((e===south&&x<-578)||(e===east&&z<190)){
     part(e,u,grade+.6,.028,w*.48,base-grade-2.3,.07,'#53696a');
     continue;
    }
    const y=Y(x,z)-.08;
    part(e,u,y,.04,w-.04,base-y-.20,.08,'#304548');
    part(e,u,y+3.15,.101,w-.15,base-y-3.58,.035,'#527477');
    part(e,u-w/2,y,.115,.064,base-y-.2,.070,'#35403d');
    part(e,u,y+2.93,.117,w,.095,.073,'#a29f87');
    part(e,u,y+5.25,.117,w,.052,.073,'#666c5b');
   }
  }else{
   flat(e,grade,base,'#c3bfb1');
   strip(G,e,grade+3.4,base-.24,1,'nineRio',null,0,()=>0,.04);
  }
  part(e,e.L/2,base-.17,.12,e.L,.19,.35,'#aa895a');
  for(let floor=0;floor<5;floor++){
   const h=(top-base-1.12)/5,y=base+floor*h;
   strip(G,e,y,y+h,1,'nineRio',null,0,()=>[0,0,1,2,3][floor],.052);
  }
  flat(e,top-1.12,top,'#174864',.060);
 }
 fillUp(G,[poly],base,CO('#b9ae98'));
 for(const e of rim){
  strip(G,e,base,top,5,'nineRio',null,0,()=>4,0);
  const u=e.L*.18;
  for(let i=1;i<5;i++){
   const y=base+i*(top-base)/5;
   part(e,u,y-.16,.48,1.82,.17,1.02,'#c7c5b9');
   part(e,u,y+.06,1.00,1.82,.82,.045,'#677d85');
  }
 }
 fillUp(G,[poly,court],top,CO('#d1cdc0'));
 for(const ring of overrun.s){
  for(const e of edgesOf(ring[0],(x,z)=>insideP(ring[0],x,z)))flat(e,overrun.y0,overrun.y1,'#bdbcb3');
  fillUp(G,ring,overrun.y1,CO('#c3c2b7'));
 }
 for(const [x,z] of [[-594.9,174.5],[-585.8,169.9],[-563.3,174],[-559.4,188],[-595.1,188.6],[-588.6,204.5],[-576,210.8],[-563.9,207.5]]){
  for(let j=0;j<4;j++)for(let k=0;k<2;k++){
   const dx=j*.97-1.6,dz=k*.99-.5,xx=x+dx,zz=z+dz+.085*dx;
   if(!solid(xx,zz))continue;
   box(G,xx,top,zz,.71,.44,.75,CO('#aaaba0'),.085);
   box(G,xx,top+.44,zz,.47,.025,.50,CO('#596262'),.085);
  }
 }
 const deck=(x,z,y,w,h,d,col,rot=.085)=>box(G,x,base+y,z,w,h,d,CO(col),rot);
 deck(-575.85,192.45,.025,8.03,.108,6.5,'#d8d1bc');
 deck(-575.85,192.45,.134,6.65,.026,5.15,'#58a9b5');
 for(let i=0;i<5;i++){
  deck(-579.65+i*1.73,197,.13,.63,.29,1.46,'#c2b295');
  deck(-579.63+i*1.73,197.45,.42,.65,.145,.56,'#d3c7aa');
 }
 if(east){
  const u=(206.2-east.az)/east.uz,[x,,z]=PT(east,u,0,.42),grade=Y(x,z);
  part(east,u,grade,.17,2.45,3,.20,'#334b48');
  for(const off of [-1.15,0,1.15])part(east,u+off,grade,.28,.075,2.94,.078,'#c8c8af');
  part(east,u,grade+3.08,.53,4.05,.28,1.05,'#333d3d');
  s._sign=sign(east,u,grade+3.58,.72,s.sign.i,s.sign.c,.33);
  sign(east,u,grade+2.60,.28,s.entryLabel.i,s.entryLabel.c,.33);
 }
 return true;
}

function villasOnNueces(b,s){
 const G=gOf(GA,b.cx,b.cz),[mid,upper,core]=b.tiers,base=b.roof;
 const [outer,court]=mid.s[0],solid=(x,z)=>insideP(outer,x,z)&&!insideP(court,x,z);
 const E=edgesOf(outer,solid),west=E.filter(e=>e.nx<-.94&&e.mz<72),zEntry=47.5;
 const entrance=west.find(e=>zEntry>=Math.min(e.az,e.az+e.uz*e.L)&&zEntry<=Math.max(e.az,e.az+e.uz*e.L));
 const part=(e,u,y,d,w,h,dp,col)=>box(G,...PT(e,u,y,d),w,h,dp,CO(col),Math.atan2(e.uz,e.ux));
 const wall=(e,lo,hi,n,kind,d=0)=>strip(G,e,lo,hi,n,'villasNu',null,0,()=>kind,d);
 for(const e of E){
  const grade=yMinAlong(e)-.36;
  if(e.nx<-.86||e.nz>.89){
   strip(G,e,grade,grade+3.3,1,'retail','#d3cbbb',84,()=>0,-.035);
   wall(e,grade+3.3,base,1,2);
  }else wall(e,grade,base,2,2);
  part(e,e.L/2,base-.12,.12,e.L,.12,.31,'#d2c4ae');
  wall(e,base,mid.y1-.77,3,e.nx<-.87||e.nz>.84?0:1);
  part(e,e.L/2,mid.y1-.77,.035,e.L,.77,.09,'#baa493');
 }
 for(const tier of [mid,upper]){
  const isUpper=tier===upper;
  for(const rings of tier.s){
   const solid=(x,z)=>insideP(rings[0],x,z)&&!rings.slice(1).some(h=>insideP(h,x,z));
   for(const [i,p] of rings.entries()){
    if(!isUpper&&i===0)continue;
    for(const e of edgesOf(p,solid))wall(e,tier.y0,tier.y1,isUpper?2:3,i===0?1:0,.015);
   }
   fillUp(G,rings,tier.y1,CO('#a7a79e'));
  }
 }
 fillUp(G,[outer],base,CO('#bcb7a9'));
 for(const rings of core.s){
  for(const e of edgesOf(rings[0],(x,z)=>insideP(rings[0],x,z)))wall(e,mid.y0,core.y1,6,3,.01);
  fillUp(G,rings,core.y1,CO('#d4cbb7'));
 }
 const wing=E.find(e=>e.nx<-.94&&e.mz>76&&e.L>16);
 if(wing){
  const u=wing.L*.39;
  part(wing,u,base-2.7,-.39,4.60,19.9,.9,'#c3b395');
  for(let i=0;i<5;i++)part(wing,u,base+.7+i*3.19,.12,1.53,.25,.064,'#4b626b');
 }
 for(const e of west){
  if(e.L<3.2)continue;
  const n=Math.round(e.L/3.5),w=e.L/n;
  for(let j=0;j<n;j++){
   const u=(j+.5)*w;
   part(e,u,mid.y1-.04,-.025,w-.32,.78,.072,'#778c8c');
   part(e,u,mid.y1+.76,.01,w-.32,.051,.08,'#4f5858');
   part(e,u+w/2,mid.y1-.18,-.025,.27,1.14,.28,'#b59f8d');
   const [x,,z]=PT(e,u,0,-1.02);
   if(insideP(outer,x,z)&&!upper.s.some(r=>insideP(r[0],x,z))){
    part(e,u,mid.y1+.023,-.97,.64,.23,1.17,'#c7bca8');
    part(e,u,mid.y1+.25,-1.31,.64,.119,.42,'#d4c9b4');
   }
  }
 }
 if(entrance){
  const u=(zEntry-entrance.az)/entrance.uz,[x,,z]=PT(entrance,u,0,.63),grade=Y(x,z);
  part(entrance,u,grade,.13,3.29,3.09,.20,'#405858');
  for(const off of [-1.12,0,1.12])part(entrance,u+off,grade,.265,.066,3.15,.070,'#bcb8a6');
  part(entrance,u,grade+3.06,.585,4.9,.31,1.18,'#5b584f');
  s._sign=sign(entrance,u,grade+3.48,.52,s.sign.i,s.sign.c,.22);
  sign(entrance,u,grade+4.23,.39,s.entryLabel.i,s.entryLabel.c,.24);
 }
 const garage=west.find(e=>e.mz>52&&e.L>16);
 if(garage){
  const u=(66-garage.az)/garage.uz,[x,,z]=PT(garage,u,0,.45),grade=Y(x,z);
  part(garage,u,grade,.14,6.07,3.02,.26,'#2f3334');
  part(garage,u,grade+2.88,.30,6.35,.17,.51,'#ad9e87');
 }
 return true;
}

function midrisePart(G,e,u,y,d,w,h,depth,color){
 box(G,...PT(e,u,y,d),w,h,depth,CO(color),Math.atan2(e.uz,e.ux));
}

function midriseRail(G,e,a,c,y,d,tint){
 const span=c-a;
 midrisePart(G,e,(a+c)/2,y+.97,d,span,.055,.06,tint||'#4e5352');
 midrisePart(G,e,(a+c)/2,y+.18,d,span,.046,.055,tint||'#656a68');
 const panels=Math.max(1,Math.round(span/2.02)),cell=cellOf('midriseRail',0);
 const n=[e.nx,0,e.nz],back=[-e.nx,0,-e.nz],color=CO('#ffffff');
 for(let i=0;i<panels;i++){
  const left=lerp(a,c,i/panels),right=lerp(a,c,(i+1)/panels);
  const A=PT(e,left,y+.19,d),B=PT(e,left,y+.99,d),C=PT(e,right,y+.99,d),D=PT(e,right,y+.19,d);
  G.quad(A,B,C,D,n,color,cell.uR,cell.uL,cell.vb,vTop(cell,64));
  G.quad(D,C,B,A,back,color,cell.uL,cell.uR,cell.vb,vTop(cell,64));
 }
 for(const end of [a,c])midrisePart(G,e,end,y+.16,d,.045,.84,.047,'#626867');
}

function villasOn26th(b,s){
 const G=gOf(GA,b.cx,b.cz),outer=b.poly,[court]=b.holes,roof=b.roof,deck=b.mid+3.35;
 const solid=(x,z)=>insideP(outer,x,z)&&!insideP(court,x,z),edges=edgesOf(outer,solid);
 const front=edges.find(e=>e.nz>.97&&e.L>39),entryX=-596.35;
 const atEntry=(e,x)=>clamp((x-e.ax)/e.ux,2,e.L-2);
 for(const e of edges){
  const grade=yMinAlong(e)-.27;
  const band=e===front?b.mid+6.36:deck;
  strip(G,e,grade,deck,1,'villas26',null,0,()=>4,0);
  strip(G,e,deck,band,1,'villas26',null,0,()=>2,0);
  strip(G,e,band,roof-.32,e===front?5:6,'villas26',null,0,(j,n)=>{
   if(e===front)return [0,0,0,3,1,2,2,1,0,3,0,1][j%12];
   return e.nx>.95?[3,0,2,0,1][j%5]:j%4===1?3:0;
  },0);
  midrisePart(G,e,e.L/2,roof-.32,.055,e.L,.32,.19,'#8e8276');
  if(e===front||e.nx>.95)for(const level of [grade+.38,grade+1.65,b.mid+2.9])
   midrisePart(G,e,e.L/2,level,.024,e.L,.28,.065,'#525354');
 }
 fillUp(G,[outer,court],roof,CO('#c9c5ba'));
 fillUp(G,[court],deck,CO('#cfbda6'));
 for(const e of edgesOf(court,solid)){
  strip(G,e,deck,roof,6,'villas26',null,0,j=>j%4===2?2:0,0);
  for(const y of [deck+3.15,deck+6.37]){
   midrisePart(G,e,e.L/2,y,.47,e.L,.18,1.10,'#b4a58f');
   midriseRail(G,e,.14,e.L-.14,y+.18,.97);
  }
 }
 box(G,-603.5,deck+.02,-539.2,4.12,.33,2.6,CO('#c4b59f'),.07);
 box(G,-603.5,deck+.355,-539.2,3.62,.027,2.08,CO('#5799ac'),.07);
 for(const z of [-552.7,-533.1])for(let x=-617;x< -585;x+=1.57){
  if(!solid(x,z))continue;
  box(G,x,roof+.04,z,.83,.43,.69,CO('#777a77'),.07);
  box(G,x,roof+.47,z,.59,.049,.50,CO('#5e625e'),.07);
 }
 if(front){
  const u=atEntry(front,entryX),[x,,z]=PT(front,u,0,1),grade=Y(x,z);
  const part=(v,y,d,w,h,q,color)=>midrisePart(G,front,u+v,y,d,w,h,q,color);
  part(0,grade+3.1,.23,4.35,3.12,.43,'#ad4534');
  part(0,grade+6.21,.4,4.53,roof-grade-6.22,.79,'#b74b39');
  for(let f=0;f<6;f++){
   const y=grade+4.34+f*3.16;
   if(y+1.53>=roof)continue;
   part(0,y,f===0?.46:.805,1.78,1.51,.064,'#52737b');
   part(0,y,f===0?.5:.85,.055,1.51,.06,'#2f3b40');
  }
  const accent=u-3.25;
  midrisePart(G,front,accent,grade+.7,.21,1.27,roof-grade-.94,.34,'#56737b');
  for(let f=0;f<6;f++){
   const y=grade+2.09+f*3.16,n=[front.nx,0,front.nz],p=PT(front,accent,y,.54);
   const at=(r,a,d)=>PT(front,accent+Math.sin(a)*r,y+Math.cos(a)*r,d);
   for(let i=0;i<10;i++){
    const a=i*Math.PI/5,c=(i+1)*Math.PI/5;
    tf(G,p,at(i%2?.246:.53,a,.409),at(i%2?.53:.246,c,.409),n,CO(i%2?'#a96746':'#cf865b'));
   }
  }
  part(0,grade,.18,3.64,2.85,.21,'#506776');
  for(const v of [-1.6,-.71,0,.71,1.6])part(v,grade,.31,.055,2.88,.045,'#a6aaa6');
  part(0,grade+2.83,.44,4.26,.66,.89,'#e0e1d5');
  s._sign=sign(front,u,grade+3.14,.49,s.sign.i,s.sign.c,.91);
 }
 return true;
}

function texan26(b,s){
 const G=gOf(GA,b.cx,b.cz),[tier]=b.tiers,[upper]=tier.s[0],base=b.roof,top=tier.y1;
 const lower=b.poly,groundEdges=edgesOf(lower,(x,z)=>insideP(lower,x,z));
 const upperEdges=edgesOf(upper,(x,z)=>insideP(upper,x,z));
 const facade=groundEdges.find(e=>e.nz<-.97&&e.L>10&&e.mx>-839);
 for(const e of groundEdges){
  const grade=yMinAlong(e)-.32;
  strip(G,e,grade,base,1,'texan26',null,0,()=>2,0);
 }
 for(const e of upperEdges){
  const court=e.mz>-521&&e.mz<-492&&e.mx>-853&&e.mx<-840;
  strip(G,e,base,top-.34,5,'texan26',null,0,j=>court?(e.nz<-.88?3:0):j%4===1?4:j%3===2?1:0,0);
  midrisePart(G,e,e.L/2,top-.32,.035,e.L,.32,.18,'#a6aca7');
  if(e.L<6||e.nz>.45||e.nz<-.96&&(e.mx<-853||e.mx>-838))continue;
  const count=Math.round(e.L/3.8),bay=e.L/count;
  for(let f=0;f<5;f++)for(let j=0;j<count;j++){
   if((j+(court?0:e.i))%3===2)continue;
   const u=(j+.5)*bay,y=base+(top-.34-base)*f/5+.23;
   midrisePart(G,e,u,y, .57,bay*.74,.19,1.18,'#bcbdba');
   midriseRail(G,e,u-bay*.36,u+bay*.36,y+.18,1.13);
  }
 }
 fillUp(G,[lower],base,CO('#b4b1a7'));
 fillUp(G,[upper],top,CO('#d1cfc6'));
 for(const [x,z,w,d] of [[-865,-503,6.05,5.5],[-865,-491,6.8,4.5],[-856.9,-509.0,5.25,4.2],
  [-835.5,-510.8,5.4,4.1],[-833.4,-497.3,6.45,5.5],[-847.3,-488.4,4.86,5.1]]){
  box(G,x,top+.045,z,w,.41,d,CO('#9b9e9a'),.075);
  box(G,x,top+.455,z,w+.2,.085,d+.18,CO('#b4b8b4'),.075);
 }
 const court=[[-851.9,-519.0],[-841.6,-518.2],[-842.5,-492.9],[-853.4,-493.7]];
 fillUp(G,[court],base+.055,CO('#8a9666'));
 const bridge=edgesOf([[-851.29,-521.12],[-839.91,-520.22],[-840.12,-517.86],[-851.45,-518.68]],()=>false)
  .find(e=>e.nz<-.96&&e.L>9);
 for(const floor of [base+.13,base+3.31,base+6.42,base+9.55,base+12.73,base+15.85]){
  midrisePart(G,bridge,bridge.L/2,floor,-.89,bridge.L,.26,2.11,'#a9ada8');
  midriseRail(G,bridge,.035,bridge.L-.035,floor+.25,.18);
 }
 for(const x of [-851.0,-840.38]){
  box(G,x,base,-520.24,.29,top-base-.35,.32,CO('#5f6565'),.08);
  box(G,x,b.mid-.32,-521.45,.48,base-b.mid+.45,.54,CO('#777b76'),.08);
 }
 for(const e of upperEdges.filter(e=>e.nz<-.96&&e.L>9&&(e.mx<-853||e.mx>-838))){
  const left=e.mx>-838?e.L*.28:.65,right=e.mx>-838?e.L-.25:e.L*.61;
  for(let f=0;f<5;f++){
   const y=base+f*(top-base-.4)/5+.16;
   midrisePart(G,e,(left+right)/2,y,.80,right-left,.255,1.70,'#b3b6b4');
   midriseRail(G,e,left+.08,right-.08,y+.245,1.61);
  }
  const u=(left+right)/2,y=top-.16;
  const a=PT(e,left-.27,y,1.82),c=PT(e,right+.27,y,1.82);
  const p=PT(e,right+.27,y+.27,-.17),q=PT(e,left-.27,y+.27,-.17);
  qf(G,a,c,p,q,UP,CO('#909894'));
  midrisePart(G,e,u,y-.06,1.84,right-left+.54,.146,.14,'#565e5c');
  for(const v of [left+.22,u,right-.22])
   midrisePart(G,e,v,top-3.07,1.59,.064,2.98,.073,'#676d6a');
 }
 if(facade){
  const u=clamp((-837.65-facade.ax)/facade.ux,2,facade.L-2),[x,,z]=PT(facade,u,0,1),y=Y(x,z);
  midrisePart(G,facade,u,y,.41,2.54,top-y+.08,.82,'#525552');
  const shaft={...facade,ax:facade.ax+facade.ux*(u-1.26),az:facade.az+facade.uz*(u-1.26),L:2.52};
  strip(G,shaft,y,top-.09,6,'texan26',null,0,()=>2,.83);
  for(let f=0;f<5;f++){
   const level=base+1.16+f*3.02;
   midrisePart(G,facade,u,level,.86,.68,.31,.072,'#b1ae99');
   midrisePart(G,facade,u,level+.031,.91,.57,.238,.042,'#606a6a');
  }
  midrisePart(G,facade,u,y+3.54,.855,1.49,6.36,.18,'#3e4747');
  let index=0;
  for(const letter of s.sign.letters){
   if(letter!==null)s._sign=sign(facade,u,y+9.45-index*.74,.54,letter,index>5?'#d98c55':s.sign.c,1.01)||s._sign;
   index++;
  }
  midrisePart(G,facade,u+2.18,y,.075,2.55,2.68,.12,'#46595f');
  sign(facade,u+2.18,y+2.40,.34,s.entryLabel.i,s.entryLabel.c,.17);
  for(let i=0;i<15;i++){
   const step=u+.8-i*.275,level=(i+1)*(base-y)/15;
   midrisePart(G,facade,step,y,1.55,.30,level,1.52,'#a6a8a1');
   if(i%3===0)midrisePart(G,facade,step,y+level,2.29,.056,.84,.062,'#606662');
  }
  qf(G,PT(facade,u+.94,y+.97,2.30),PT(facade,u-3.26,base+.81,2.30),
   PT(facade,u-3.26,base+.875,2.30),PT(facade,u+.94,y+1.035,2.30),[facade.nx,0,facade.nz],CO('#535957'));
 }
 return true;
}

function westCampusLoftGallery(b,profile){
 const G=gOf(GA,b.cx,b.cz),E=edgesOf(b.poly,(x,z)=>insideP(b.poly,x,z));
 const front=E.find(e=>e.nz>.80&&e.L>10),roof=b.roof;
 if(!front)return false;
 const grade=b.mid-.33,eave=roof-2.4,step=(eave-grade)/profile.floors;
 for(const e of E){
  const gallery=e===front,back=gallery?-.65:0;
  strip(G,e,b.base,grade,1,'dosRiosStone',null,0,undefined,back);
  strip(G,e,grade,eave,profile.floors,'saladoLaps',profile.siding,0,undefined,back);
  const bays=Math.max(1,Math.round(e.L/3.35)),width=e.L/bays;
  if(e.L>2.5)for(let j=0;j<bays;j++){
   const u=(j+.5)*width;
   for(let level=0;level<profile.floors;level++){
    const y=grade+step*level;
    historicSash(G,e,u-(gallery?.39:0),y+.65,back+.075,Math.min(width*.44,1.34),
                 Math.min(1.39,step*.56),2,1,'#bcb19b','#506264');
    if(gallery)midrisePart(G,e,u+.82,y,back+.08,.68,Math.min(2.05,step*.90),.096,profile.door);
   }
  }
  if(gallery)for(let level=0;level<profile.floors;level++){
   const y=grade+step*level;
   midrisePart(G,e,e.L/2,y-.15,-.15,e.L,.17,1.11,profile.rail);
   if(level>0)midriseRail(G,e,.08,e.L-.08,y,.34,profile.rail);
   for(const u of [.12,e.L-.12])
    midrisePart(G,e,u,y,.28,.11,step,.11,profile.rail);
  }
  if(!gallery&&e.nz>.8&&e.L>3){
   midrisePart(G,e,e.L*.5,b.base,.09,.43,eave-b.base,.44,'#b49a7f');
  }
 }
 surveyedRoof(G,b.poly,front,eave,roof,'side',b.roofColor||'#656057',profile.siding);
 if(profile.stoneChimney){
  const end=E.find(e=>e.nx<-.9&&e.L>6);
  if(end){
   midrisePart(G,end,end.L*.42,grade,.30,1.11,roof-grade+.44,.64,'#b4a58d');
   midrisePart(G,end,end.L*.42,roof+.38,.30,1.25,.12,.81,'#706b5b');
  }
 }
 for(const fraction of profile.dormers===false?[]:[.17,.53,.87]){
  const u=front.L*fraction,y=eave+.25,part=(a,h,d,w,t,l,c)=>midrisePart(G,front,a,h,d,w,t,l,c);
  part(u,y,-1.35,1.29,1.08,2.58,profile.siding);
  historicSash(G,front,u,y+.51,-.034,1.02,.42,2,1,'#b8af9e','#56616a');
  part(u,y+1.08,-1.35,1.43,.09,2.67,b.roofColor||'#656057');
 }
 return true;
}

function robbinsGarageRow(b){
 const G=gOf(GA,b.cx,b.cz),ring=b.poly,edges=edgesOf(ring,(x,z)=>insideP(ring,x,z));
 const front=edges.find(e=>e.nx<-.9&&e.L>20);
 if(!front)return false;
 const eave=b.roof-1.03,trim='#a4a18e',panel='#bdb7a0';
 for(const e of edges){
  strip(G,e,yMinAlong(e)-.16,eave,1,'saladoLaps',b.col,64,undefined,0);
  midrisePart(G,e,e.L/2,eave-.15,.07,e.L+.13,.18,.27,trim);
 }
 surveyedRoof(G,ring,front,eave,b.roof,'side',b.roofColor,b.col);
 const span=front.L/7;
 for(let bay=0;bay<7;bay++){
  const u=span*(bay+.5),[x,,z]=PT(front,u,0,.59);
  const grade=Y(x,z),height=Math.min(2.15,eave-grade-.20);
  if(height<1.35)continue;
  midrisePart(G,front,u,grade+.035,.08,span-.41,height,.15,panel);
  for(let k=1;k<5;k++)midrisePart(G,front,u,grade+height*k/5,.16,span-.48,.033,.034,'#888572');
  for(const d of [-1,1])midrisePart(G,front,u+d*(span-.37)/2,grade,.16,.08,height+.13,.09,trim);
 }
 return true;
}

function sanGabriel2846(b){
 const G=gOf(GA,b.cx,b.cz),ring=b.poly,edges=edgesOf(ring,(x,z)=>insideP(ring,x,z));
 const front=edges.find(e=>e.nx>.93&&e.L>7);
 const court=edges.find(e=>e.nz<-.93&&e.L>8);
 const porch=edges.find(e=>e.nx>.93&&e.L>4&&e!==front);
 if(!front||!court||!porch)return false;
 const floor=Y(...b.entrance)+.26,eave=b.roof-1.32;
 const wood='#9a7049',frame='#383e3d',glass='#546b73';
 for(const e of edges){
  strip(G,e,yMinAlong(e)-.20,floor,1,'flat','#b5afa1',0,undefined,0);
  strip(G,e,floor,eave,2,'flat',b.col,0,undefined,0);
  midrisePart(G,e,e.L/2,eave-.13,.12,e.L+.15,.18,.47,wood);
  if(e!==front&&e!==court&&e!==porch&&e.L>4)
   historicSash(G,e,e.L*.52,floor+1.60,.058,Math.min(2.8,e.L*.66),.62,3,1,frame,glass);
 }
 surveyedRoof(G,ring,front,eave,b.roof,'hip',b.roofColor,b.col);
 for(const u of [.27,.73])historicSash(G,front,front.L*u,eave-1.90,.071,front.L*.42,1.46,3,1,frame,glass);
 historicSash(G,court,court.L*.26,eave-1.90,.071,court.L*.41,1.46,3,1,frame,glass);
 historicSash(G,court,court.L*.73,floor+1.44,.071,1.46,.46,2,1,wood,glass);
 midrisePart(G,court,court.L*.48,floor,.102,1.13,2.12,.20,'#deb833');
 midrisePart(G,court,court.L*.48,floor+.06,.214,.86,2.00,.054,'#2156a2');
 historicSash(G,porch,porch.L*.51,floor+.17,.083,porch.L*.86,Math.min(4.10,eave-floor-.47),4,2,wood,'#3b4139');
 for(const y of [.39,.54,.69,.84,.99])
  midrisePart(G,porch,porch.L*.53,floor+y,.17,porch.L*.85,.063,.076,wood);

 // The lap pool and its coping sit in the north recess of the footprint.
 const mx=-745.76,mz=-1229.35,length=5.0,width=1.55,angle=.075;
 const [c,s]=[Math.cos(angle),Math.sin(angle)],poolY=Y(mx,mz)+.16;
 const at=(u,v)=>[mx+u*c-v*s,mz+u*s+v*c];
 const basin=[at(-length/2,-width/2),at(length/2,-width/2),at(length/2,width/2),at(-length/2,width/2)];
 fillUp(G,[basin],poolY,CO('#4b99aa'));
 for(const side of [-1,1]){
  const [x,z]=at(0,side*width/2);
  box(G,x,poolY-.08,z,length+.24,.16,.19,CO('#b0a08d'),angle);
  const [a,d]=at(side*length/2,0);
  box(G,a,poolY-.08,d,.19,.16,width,CO('#b0a08d'),angle);
 }
 const [entryX,entryZ]=b.entrance;
 for(let i=1;i<=5;i++){
  const x=entryX+i*1.12;
  box(G,x,Y(x,entryZ)+.145,entryZ,.88,.063,1.16,CO('#b5aa98'));
 }
 for(const z of [entryZ-2.83,entryZ+2.83]){
  const x=-732.78,ground=Y(x,z);
  for(let i=0;i<8;i++)box(G,x,ground+.17+i*.125,z,.093,.087,3.98,CO(frame));
 }
 return true;
}

function leonCottage2202(b){
 const G=gOf(GA,b.cx,b.cz),edges=edgesOf(b.poly,(x,z)=>insideP(b.poly,x,z));
 const front=edges.find(e=>e.nx>.92&&e.L>5);
 if(!front)return false;
 const garage=b.name.endsWith('Garage Apartment');
 const grade=Y(front.mx,front.mz),floor=grade+(garage?2.52:.13);
 const trim='#e5e2d1',dark='#303a41',glass='#536b75',wall=b.col;
 const eave=garage?b.roof-.92:floor+2.87;
 for(const e of edges){
  if(garage&&e!==front)strip(G,e,yMinAlong(e)-.14,floor,1,'saladoLaps','#3c505b',0,undefined,0);
  strip(G,e,floor-.12,eave,1,'saladoLaps',wall,0,undefined,0);
  midrisePart(G,e,e.L/2,eave-.15,.095,e.L+.10,.16,.26,trim);
  if(e!==front&&e.L>4)for(const f of [.24,.70])
   historicSash(G,e,e.L*f,floor+.82,.08,1.0,1.20,1,2,trim,glass);
 }
 surveyedRoof(G,b.poly,front,eave,b.roof,garage?'side':'hip',b.roofColor,wall);
 if(garage){
  for(const f of [.19,.51,.81])historicSash(G,front,front.L*f,floor+.61,.072,1.20,1.41,1,2,trim,glass);
  for(const [x,z] of b.openRoofPosts)
   box(G,x,Y(x,z)-.10,z,.23,floor-Y(x,z)+.11,.23,CO(wall));
  return true;
 }
 const u=(b.entrance[0]-front.ax)*front.ux+(b.entrance[1]-front.az)*front.uz;
 const fromNorth=f=>front.uz>0?front.L*f:front.L*(1-f);
 for(const [fraction,width,height] of [[.40,.86,1.53],[.63,.93,1.55],[.86,.57,1.19]]){
  const at=fromNorth(fraction),y=floor+(height<1.3?1.12:.58);
  historicSash(G,front,at,y,.081,width,height,1,2,trim,glass);
  for(const side of [-1,1])midrisePart(G,front,at+side*(width/2+.19),y,.11,.29,height,.06,dark);
 }
 midrisePart(G,front,u,floor,.065,.91,2.11,.12,trim);
 midrisePart(G,front,u,floor+.04,.138,.75,1.99,.045,dark);
 const radius=Math.min(1.45,u-.06,front.L-u-.06),peak=eave+2.02;
 historicRoof(G,front,u-radius,u+radius,.23,-3.40,eave-.13,peak,0,[b.roofColor,b.roofColor,wall]);
 const normal=[front.nx,0,front.nz],point=(x,y)=>PT(front,u+x,y,.254);
 const trimLine=(x,y,z,h,w)=>qf(G,point(x,y),point(z,h),point(z,h-w),point(x,y-w),normal,CO(trim));
 for(const side of [-1,1]){
  trimLine(side*radius,eave-.09,0,peak+.022,.16);
  trimLine(side*radius*.56,eave+.79,0,eave+.06,.10);
 }
 midrisePart(G,front,u,eave-.21,.262,radius*1.96,.18,.10,trim);
 midrisePart(G,front,u,eave-.05,.27,.10,1.65,.06,trim);
 historicSash(G,front,u,eave+.60,.307,.63,.72,1,2,trim,glass);
 return true;
}

function setonFourplex(b,s){
 const G=gOf(GA,b.cx,b.cz),edges=edgesOf(b.poly,(x,z)=>insideP(b.poly,x,z));
 const front=edges.find(e=>e.nx<-.94&&e.L>9);
 if(!front)return false;
 const grade=Y(front.mx,front.mz),base=grade+.13,eave=b.roof-2.49,landing=base+3.33;
 const trim='#deddd5',red='#a65136',brick='#845845',roof=b.roofColor;
 const u=front.L*.5,w=front.L*.44,left=u-w/2,right=u+w/2;
 for(const e of edges){
  strip(G,e,yMinAlong(e)-.13,eave,3,'saladoLaps',b.col,0,undefined,0);
  midrisePart(G,e,e.L/2,eave-.15,.07,e.L+.08,.16,.16,'#5c5b56');
  if(e!==front&&e.L>4)for(const f of [.23,.70])for(const y of [base+.63,base+3.61])
   historicSash(G,e,e.L*f,y,.060,1.33,1.36,2,2,trim,'#52626a');
 }
 surveyedRoof(G,b.poly,front,eave,eave+.75,'side',roof,b.col);
 for(const f of [.15,.85])for(const y of [base+.60,base+3.50])
  historicSash(G,front,front.L*f,y,.068,1.47,1.39,2,2,trim,'#596773');
 const center=facadeSpan(front,left,right);
 strip(G,center,landing+2.02,eave+.86,2,'saladoLaps',red,0,undefined,.41);
 midrisePart(G,front,u,landing+1.95,.21,w+.19,.19,.62,'#664d41');
 historicRoof(G,front,left-.13,right+.13,.52,-3.9,eave+.84,b.roof,0,[roof,roof,red]);
 const ventY=eave+1.34,normal=[front.nx,0,front.nz];
 for(let i=0;i<8;i++){
  const point=(angle,r)=>PT(front,u+Math.cos(angle)*r,ventY+Math.sin(angle)*r,.563);
  tf(G,PT(front,u,ventY,.563),point(i*TAU/8,.30),point((i+1)*TAU/8,.30),normal,CO('#633d34'));
 }
 for(let i=-2;i<=2;i++)midrisePart(G,front,u,ventY+i*.086,.567,.43,.021,.018,'#c0856d');
 historicSash(G,front,u,landing+2.68,.477,1.44,1.46,2,2,trim,'#57636d');
 midrisePart(G,front,u,landing,.103,1.02,2.10,.17,'#464849');
 for(const side of [-1,1]){
  const centerU=u+side*(w*.28+.30),wallWidth=w*.48;
  const wallEdge=facadeSpan(front,centerU-wallWidth/2,centerU+wallWidth/2);
  midrisePart(G,front,centerU,base,.97,wallWidth,landing-base+.21,1.99,brick);
  strip(G,wallEdge,base,landing+.20,2,'wedgewoodBrick','#caa09a',0,undefined,1.983);
  midrisePart(G,front,centerU,landing+.16,1.94,wallWidth+.16,.13,.20,'#b07761');
  historicSash(G,front,centerU,base+.91,2.006,.48,.78,2,3,'#bdab97','#4f5b53');
  midriseRail(G,front,centerU-wallWidth/2,centerU+wallWidth/2,landing-.05,1.94,'#b9bbb2');
 }
 for(let i=0;i<18;i++)midrisePart(G,front,u,base,2.81-i*.142,1.02,(i+1)*(landing-base)/18,.17,'#aba497');
 const [a,c]=[PT(front,u-.52,base+.86,2.87),PT(front,u-.52,landing+.86,.40)];
 const rail=[front.ux,0,front.uz];
 qf(G,a,c,[c[0],c[1]-.052,c[2]],[a[0],a[1]-.052,a[2]],rail,CO('#c1c4bb'));
 const hoodY=landing+2.33,segments=10;
 for(let i=0;i<segments;i++){
  const at=t=>[u+w*.34*Math.cos(t),hoodY+.77*Math.sin(t)];
  const [a,y]=at(i*Math.PI/segments),[b,h]=at((i+1)*Math.PI/segments);
  qf(G,PT(front,a,y,1.34),PT(front,b,h,1.34),PT(front,b,h+.26,.15),PT(front,a,y+.26,.15),UP,CO('#62696c'));
  tf(G,PT(front,u,hoodY,1.34),PT(front,a,y,1.34),PT(front,b,h,1.34),[front.nx,0,front.nz],CO('#65696d'));
 }
 s._sign=sign(front,u,hoodY+.41,.27,s.sign.i,s.sign.c,1.372);
 return true;
}

function lowDesignOffice(b){
 const G=gOf(GA,b.cx,b.cz),edges=edgesOf(b.poly,(x,z)=>insideP(b.poly,x,z));
 const alley=edges.find(e=>e.nx>.91&&e.L>4);
 if(!alley)return false;
 const grade=Y(alley.mx,alley.mz),eave=b.roof-.53;
 for(const e of edges){
  strip(G,e,yMinAlong(e)-.20,eave,1,'saladoLaps',b.col,0,undefined,0);
  midrisePart(G,e,e.L/2,eave-.10,.09,e.L+.18,.14,.23,'#a6a39a');
 }
 // The repair permit describes a sliding replacement for the roll-up door.
 const u=alley.L*.51,dark='#5f5d54';
 midrisePart(G,alley,u,grade+.05,.071,2.52,2.42,.14,'#c4b5a0');
 midrisePart(G,alley,u,grade+.11,.149,2.36,2.25,.046,dark);
 midrisePart(G,alley,u,grade+2.39,.18,3.13,.094,.19,'#8e8a7f');
 midrisePart(G,alley,u+.36,grade+.23,.19,.05,1.96,.037,'#999586');
 const roofEdge=edges.filter(e=>e.nz<-.8).sort((a,c)=>c.L-a.L)[0];
 surveyedRoof(G,b.poly,roofEdge||alley,eave,b.roof,'side',b.roofColor,b.col);
 return true;
}

function surveyedHouseFront(b,s){
 const G=gOf(GA,b.cx,b.cz),ring=b.poly,edges=edgesOf(ring,(x,z)=>insideP(ring,x,z));
 const model=s.house,[nx,nz]=model.facing;
 const [x,z]=b.entrance;
 const faces=edges.filter(e=>e.nx*nx+e.nz*nz>.85);
 const distance=e=>segDist(x,z,[e.ax,e.az,e.ax+e.ux*e.L,e.az+e.uz*e.L])[0];
 const front=faces.filter(e=>e.L>3.3).sort((a,c)=>distance(a)-distance(c))[0];
 if(!front)return false;
 const {trim,door,finish,stories,roof,rise,porch}=model;
 const wall=b.col,shade='#576162',top=b.roof;
 const grade=Y(x,z),floor=grade+(model.sill??.24),eave=top-rise;
 const entry=clamp((x-front.ax)*front.ux+(z-front.az)*front.uz,1.03,front.L-1.03);
 const window=(e,u,y,w,h,cols=2)=>historicSash(G,e,u,y,.070,w,h,cols,2,model.windowTrim??trim,shade);
 for(const e of edges){
  strip(G,e,yMinAlong(e)-.20,floor,1,'flat',model.plinth||'#9b9587',0,undefined,0);
  const split=model.lowerFinish?floor+(eave-floor)/stories:floor;
  if(model.lowerFinish)strip(G,e,floor,split,1,model.lowerFinish,wall,0,undefined,0);
  strip(G,e,split,eave,stories-Number(Boolean(model.lowerFinish)),finish,wall,0,undefined,0);
  midrisePart(G,e,e.L/2,eave-.15,.058,e.L+.13,.17,.31,trim);
  if(e.L<2.35)continue;
  const bays=e===front&&model.bays?model.bays.length:Math.max(1,Math.round(e.L/3.7));
  for(let i=0;i<bays;i++){
   const fraction=e===front&&model.bays?model.bays[i]:(i+.5)/bays;
   const u=e.L*fraction,width=Math.min(e.L/bays*.69,model.window??1.10);
   for(let f=0;f<stories;f++){
    if(f===0&&e===front&&Math.abs(u-entry)<1.27)continue;
    const y=floor+.77+f*(eave-floor)/stories;
    if(y+1.17>=eave-.11)continue;
    if(model.garage&&f===0&&e===front)continue;
    window(e,u,y,width,1.18,model.columns??2);
    if(model.shutters&&f===1&&e===front)for(const side of [-1,1])
     midrisePart(G,e,u+side*(width*.53+.16),y+.055,.079,.23,1.18,.075,model.shutters);
    if(f===0&&model.awning&&e===front)
     midrisePart(G,e,u,y+1.17,.24,width+.36,.15,.48,'#ddd0ad');
    if(f===0&&model.archTrim&&faces.includes(e)){
     const rn=width*.54,cy=y+1.21,n=[e.nx,0,e.nz];
     for(let k=0;k<10;k++){
      const a=k*Math.PI/10,c=(k+1)*Math.PI/10;
      const pt=(t,r)=>PT(e,u+Math.cos(t)*r,cy+Math.sin(t)*r*.67,.125);
      qf(G,pt(a,rn),pt(c,rn),pt(c,rn+.095),pt(a,rn+.095),n,CO(trim));
     }
    }
   }
  }
 }
 surveyedRoof(G,ring,front,eave,top,roof,b.roofColor,wall);
 const part=(u,y,d,w,h,p,c)=>midrisePart(G,front,u,y,d,w,h,p,c);
 const height=2.04,w=Math.min(front.L*.94,porch.width);
 const left=Math.max(.05,entry-w*.5),right=Math.min(front.L-.05,entry+w*.5),mid=(left+right)*.5,span=right-left;
 if(model.garage){
  const count=model.garageBays??1,span=front.L/count;
  const width=Math.min(span*.74,model.garageWidth??2.75);
  for(let bay=0;bay<count;bay++){
   const u=(bay+.5)*span;
   part(u,floor,.08,width,2.14,.14,'#847c6c');
   for(let i=1;i<=6;i++)part(u,floor+i*.29,.16,width-.08,.035,.020,'#a59b85');
  }
 }else{
  const doors=model.entries??1;
  for(let i=0;i<doors;i++)part(entry+(i-(doors-1)/2)*.98,floor,.065,.83,height,.12,door);
 }
 if(porch.arched){
  const n=[front.nx,0,front.nz],r=.49;
  for(let i=0;i<10;i++){
   const a=i*Math.PI/10,c=(i+1)*Math.PI/10,pt=(t,d)=>PT(front,entry+Math.cos(t)*d,floor+height-.28+Math.sin(t)*d,.133);
   qf(G,pt(a,r),pt(c,r),pt(c,r+.10),pt(a,r+.10),n,CO(trim));
  }
 }
 const depth=porch.depth;
 const plinth=model.plinth||'#9b9587';
 part(mid,floor-.16,depth*.44,span,.20,depth,plinth);
 if(floor-grade>.27){
  const steps=model.stepCount??3,outer=steps*.21-.18,width=Math.min(1.82,span);
  for(let i=0;i<steps;i++){
   const rise=(model.stepCount?Math.min(.99,(i+1)/steps):.31+i*.33)*(floor-grade);
   part(entry,grade,depth+outer-i*.21,width,rise,.27,plinth);
  }
  if(model.stepRail)for(const u of [entry-width/2,entry+width/2]){
   const a=PT(front,u,grade+.86,depth+outer),c=PT(front,u,floor+.86,depth);
   for(const t of [0,.48,1])part(u,lerp(grade,floor,t),depth+outer*(1-t),.046,.86,.046,model.stepRail);
   qf(G,a,c,[c[0],c[1]-.045,c[2]],[a[0],a[1]-.045,a[2]],[front.ux,0,front.uz],CO(model.stepRail));
  }
 }
 if(model.roundedPorch){
  const radius=Math.min(1.48,span*.21),edge=right-radius,platform=depth-.06;
  const curve=angle=>[edge+radius*Math.sin(angle),platform-radius*(1-Math.cos(angle))];
  const paint=(u,d,y)=>PT(front,u,y,d);
  const post=(u,d)=>part(u,floor,d,.108,2.47,.108,trim);
  for(const u of [left+.15,lerp(left,edge,.46),edge])post(u,platform);
  for(const theta of [Math.PI/4,Math.PI/2])post(...curve(theta));
  for(let i=0;i<14;i++){
   const a=curve(Math.PI*i/28),c=curve(Math.PI*(i+1)/28);
   for(const y of [floor,floor+2.47]){
    const center=paint(edge,platform-radius,y);
    tf(G,center,paint(...a,y),paint(...c,y),UP,CO(trim));
   }
   for(const y of [floor+.19,floor+.93]){
    const p=paint(...a,y),q=paint(...c,y);
    qf(G,p,q,[q[0],q[1]-.067,q[2]],[p[0],p[1]-.067,p[2]],UP,CO(trim));
   }
   const [u,d]=curve(Math.PI*(i+.5)/28);
   part(u,floor+.18,d,.045,.72,.045,trim);
  }
  part((left+edge)/2,floor+2.30,depth*.49,edge-left+.18,.17,depth+.12,trim);
  midriseRail(G,front,left+.17,entry-.54,floor,platform,trim);
  midriseRail(G,front,entry+.54,edge,floor,platform,trim);
 }else if(porch.kind==='open'||porch.kind==='portico'){
  const y=floor+2.49;
  for(const u of [left+.13,right-.13])part(u,floor,depth-.07,porch.kind==='portico'?.25:.14,2.5,.23,trim);
  part(mid,y-.20,depth*.49,span+.22,.19,depth+.32,trim);
  if(porch.kind==='portico')
   historicRoof(G,front,left-.15,right+.15,depth+.14,-.03,y,y+(porch.peak??.53),0,[b.roofColor,b.roofColor,trim]);
  if(porch.rail){
   for(const [a,c] of [[left+.14,entry-.54],[entry+.54,right-.14]]){
    if(c-a<=.25)continue;
    if(porch.crossBrace){
     const n=[front.nx,0,front.nz],point=(u,h)=>PT(front,u,floor+h,depth-.05);
     for(const [start,end] of [[a,c],[c,a]])
      qf(G,point(start,.17),point(end,.95),point(end,.88),point(start,.10),n,CO(porch.rail));
     part((a+c)/2,floor+.96,depth-.05,c-a,.075,.095,porch.rail);
    }else midriseRail(G,front,a,c,floor,depth-.03,porch.rail);
   }
  }
 }
 if(model.balcony){
  const balconyY=floor+(eave-floor)/stories,span=front.L*.70,u=front.L/2;
  part(u,balconyY-.17,.61,span,.18,1.35,trim);
  part(u,eave-.18,.61,span+.20,.18,1.39,trim);
  for(const side of [-1,1])
   part(u+side*(span/2-.06),balconyY,1.18,.12,eave-balconyY,.13,trim);
  midriseRail(G,front,u-span/2,u+span/2,balconyY,1.18,trim);
 }
 if(porch.kind==='hood')part(entry,floor+2.16,depth*.51,span+.14,.17,depth,trim);
 for(const fraction of model.frontGables??(model.sideGable?[model.sideGable]:[])){
  const u=front.L*fraction,radius=Math.min(1.85,front.L*.24,u,front.L-u);
  const ridge=Math.min(top,eave+1.40);
  historicRoof(G,front,u-radius,u+radius,.36,-3.0,eave-.03,ridge,0,
    [b.roofColor,b.roofColor,wall]);
  if(model.frontGables){
   const n=[front.nx,0,front.nz],point=(x,y)=>PT(front,x,y,.37);
   for(const side of [-1,1]){
    const edge=u+side*radius;
    qf(G,point(edge,eave-.02),point(u,ridge),point(u,ridge-.11),point(edge,eave-.13),n,CO(trim));
   }
  }
 }
 if(model.stairSide){
  const [sx,sz]=model.stairSide;
  const side=edges.find(e=>e.L>5.4&&e.nx*sx+e.nz*sz>.87);
  if(side){
   const run=Math.min(side.L-.52,5.01),rise=(eave-floor)/2,from=.26;
   for(let i=0;i<18;i++)
    midrisePart(G,side,from+run*(i+.5)/18,floor+rise*i/18,.73,run/18+.026,.14,1.14,'#a39885');
   const n=[side.nx,0,side.nz];
   for(const d of [.17,1.29]){
    for(let i=0;i<=5;i++)midrisePart(G,side,from+run*i/5,floor+rise*i/5,d,.056,1.05,.056,'#5c625e');
    const a=PT(side,from,floor+1.04,d),c=PT(side,from+run,floor+rise+1.04,d);
    qf(G,a,c,[c[0],c[1]-.047,c[2]],[a[0],a[1]-.047,a[2]],n,CO('#5c625e'));
   }
  }
 }
 if(model.backPorch){
  const rear=edges.filter(e=>e.nx*nx+e.nz*nz<-.88&&e.L>4).sort((a,c)=>c.L-a.L)[0];
  if(rear){
   const y=Y(rear.mx,rear.mz),w=Math.min(rear.L-.30,4.8),u=rear.L/2;
   const rearPart=(at,h,d,width,height,depth,color)=>midrisePart(G,rear,at,h,d,width,height,depth,color);
   rearPart(u,y,.55,w,.18,1.14,plinth);
   rearPart(u,y+2.46,.51,w+.20,.18,1.31,trim);
   for(const side of [-1,1]){
    rearPart(u+side*(w/2-.12),y,1.04,.14,2.50,.14,trim);
    rearPart(u+side*.56,y+.16,.07,.84,2.05,.14,door);
   }
  }
 }
 return true;
}

function shopsWest24th915(b){
 const G=gOf(GA,b.cx,b.cz),edges=edgesOf(b.poly,(x,z)=>insideP(b.poly,x,z));
 const front=edges.find(e=>e.nz<-.91&&e.L>19);
 if(!front)return false;
 const grade=b.mid,top=b.roof;
 for(const e of edges){
  strip(G,e,b.base,top,1,'flat',b.col,0,undefined,0);
  if(e!==front)continue;
  const w=e.L/9;
  for(let i=0;i<9;i++){
   const u=w*(i+.5),entry=i%3===1;
   historicSash(G,e,u,grade+(entry?.08:.52),.078,w-.34,entry?2.17:1.73,2,1,'#cccbbe','#405150');
   midrisePart(G,e,w*i,grade,.089,.16,2.46,.24,'#eeeeea');
  }
  midrisePart(G,e,e.L/2,top-.59,.43,e.L+.24,.25,1.0,'#f0ece3');
  midrisePart(G,e,e.L/2,top-.37,.071,e.L,.19,.18,'#b9b8ad');
 }
 fillUp(G,[b.poly],top,CO(b.roofColor));
 return true;
}

function sanGabriel2110(b){
 const G=gOf(GA,b.cx,b.cz),ring=b.poly,edges=edgesOf(ring,(x,z)=>insideP(ring,x,z));
 const front=edges.find(e=>e.nx>.95&&e.L>7&&e.mx>-854);
 if(!front)return false;
 const grade=Y(...b.entrance),floor=grade+.22,eave=b.roof-3.22;
 const blue='#657e83',wall=b.col,glass='#485e5d',sash='#879995',beam='#d4bd89',roof=b.roofColor;
 for(const e of edges){
  const porch=e===front;
  const offset=porch?-1.6:0;
  strip(G,e,b.base,floor,1,'flat','#999184',0,undefined,offset);
  strip(G,e,floor,eave,1,'saladoLaps',wall,64,undefined,offset);
  midrisePart(G,e,e.L/2,eave-.16,.051,e.L+.05,.20,.23,blue);
  if(porch||e.L<3.2)continue;
  const bays=Math.max(1,Math.floor(e.L/3.35));
  for(let i=0;i<bays;i++)historicSash(G,e,e.L*(i+.5)/bays,floor+.55,.065,.93,1.36,2,2,blue,glass);
 }
 fillUp(G,[ring],eave-.05,CO(roof));
 surveyedRoof(G,ring,front,eave,b.roof-.25,'hip',roof,wall);
 const part=(u,y,d,w,h,t,col)=>midrisePart(G,front,u,y,d,w,h,t,col);
 const L=front.L,entry=L*.53;
 part(L/2,floor-.17,-.61,L+.02,.20,2.28,'#a49c89');
 part(L/2,eave-.22,.16,L+.53,.22,.66,blue);
 part(L/2,eave-.40,.28,L+.22,.17,.28,beam);
 for(const u of [.28,L*.31,L-.22])part(u,floor,.15,.23,eave-floor-.32,.23,beam);
 for(const u of [entry-.53,entry+.50]){
  part(u,floor,-1.50,.92,2.12,.12,beam);
  historicSash(G,front,u,floor+.89,-1.41,.69,1.03,1,1,beam,glass);
 }
 historicSash(G,front,L*.17,floor+1.14,-1.46,1.14,.80,4,3,blue,'#aeb6aa');
 historicSash(G,front,L*.85,floor+.52,-1.46,.92,1.48,1,2,blue,glass);
 for(const u of [L*.22,L*.77]){
  const width=u<L*.5?1.63:1.36,top=u<L*.5?b.roof-.48:b.roof;
  historicRoof(G,front,u-width,u+width,-.77,-5.15,eave+.40,top,0,[roof,roof,wall]);
  if(u>L*.5){
   historicSash(G,front,u-.48,eave+.55,-.70,.69,1.20,1,2,sash,glass);
   historicSash(G,front,u+.48,eave+.55,-.70,.69,1.20,1,2,sash,glass);
  }else part(u,eave+.73,-.70,.60,.42,.085,blue);
 }
 return true;
}

function pearl1907(b,s){
 const G=gOf(GA,b.cx,b.cz),ring=b.poly,edges=edgesOf(ring,(x,z)=>insideP(ring,x,z));
 const front=edges.find(e=>e.nx<-.95&&e.L>10);
 if(!front)return false;
 const grade=Y(...b.entrance),floor=grade+.18,eave=b.roof-2.17;
 const wall=b.col,trim='#314d46',glass='#485553',roof=b.roofColor;
 for(const e of edges){
  strip(G,e,b.base,floor,1,'flat','#b7af9d',0,undefined,0);
  strip(G,e,floor,eave,2,e===front?'flat':'saladoLaps',wall,0,undefined,0);
  midrisePart(G,e,e.L/2,eave-.18,.105,e.L+.16,.21,.54,trim);
  if(e===front||e.L<3.9)continue;
  const bays=Math.max(1,Math.round(e.L/4.1));
  for(let i=0;i<bays;i++)for(const y of [floor+.73,floor+3.63])
   historicSash(G,e,e.L*(i+.5)/bays,y,.054,1.55,1.09,2,1,'#d8d3c0',glass);
 }
 fillUp(G,[ring],eave-.045,CO(roof));
 surveyedRoof(G,ring,front,eave,b.roof,'hip',roof,wall);
 const part=(u,y,d,w,h,p,c)=>midrisePart(G,front,u,y,d,w,h,p,c);
 const entry=front.L*.50,archBase=floor+1.62,r=.80,facade=1.10;
 historicRoof(G,front,entry-1.47,entry+1.47,facade+.19,.012,floor+2.57,floor+4.05,0,[roof,roof,wall]);
 historicRoof(G,front,entry-1.55,entry+1.55,-.55,-4.8,eave+.27,b.roof-.20,0,[roof,roof,wall]);
 part(entry,floor,.07,1.61,2.33,.10,'#3e4640');
 part(entry,floor-.13,.66,2.96,.16,1.47,'#a8a294');
 for(const side of [-1,1])part(entry+side*1.11,floor,.56,.63,2.59,1.12,wall);
 const n=[front.nx,0,front.nz];
 for(let i=0;i<12;i++){
  const a=r*(i/6-1),c=r*((i+1)/6-1);
  const curve=u=>archBase+Math.sqrt(Math.max(0,r*r-u*u));
  qf(G,PT(front,entry+a,curve(a),facade),PT(front,entry+c,curve(c),facade),
    PT(front,entry+c,floor+2.60,facade),PT(front,entry+a,floor+2.60,facade),n,CO(wall));
 }
 s._sign=sign(front,entry,floor+2.77,.22,s.sign.i,s.sign.c,facade+.21);
 for(const u of [front.L*.20,front.L*.80]){
  historicSash(G,front,u,floor+.72,.07,1.11,1.45,2,2,trim,glass);
  historicSash(G,front,u,floor+3.34,.07,1.17,1.56,3,3,trim,glass);
  part(u,floor+2.23,.19,1.43,.13,.45,trim);
  part(u,floor+3.29,.22,1.42,.10,.45,trim);
  part(u,floor+3.92,.42,1.4,.048,.048,trim);
  for(let i=-3;i<=3;i++)part(u+i*.19,floor+3.34,.42,.037,.56,.049,trim);
 }
 return true;
}

function villasOn24th(b,s){
 const G=gOf(GA,b.cx,b.cz),pod=b.poly,[tower,crown]=b.tiers;
 const towerRing=tower.s[0][0],crownRing=crown.s[0][0];
 const podEdges=edgesOf(pod,(x,z)=>insideP(pod,x,z));
 const north=podEdges.find(e=>e.nz<-.9&&e.L>25);
 if(!north)return false;
 const pale='#deddd7',dark='#353b3b',glass='#40575e',podTop=b.roof;
 for(const e of podEdges){
  const grade=Math.min(b.mid,yMinAlong(e)),street=e.nz<-.88||e.nx<-.89;
  strip(G,e,b.base,grade+.29,1,'flat','#a3a096',0,undefined,0);
  strip(G,e,grade+.26,b.mid+3.9,1,street?'retail':'flat',street?'#b1bab8':'#655f58',0,undefined,0);
  const bays=Math.max(1,Math.round(e.L/3.7)),w=e.L/bays;
  strip(G,e,b.mid+3.9,podTop,3,'flat',dark,0,undefined,0);
  for(let j=0;j<bays;j++){
   const a=j*w,c=(j+1)*w,mid=(a+c)/2,y=b.mid+3.96,top=podTop-.06;
   const norm=[e.nx,0,e.nz];
   if(street){
    // Folded metal panels change shade at the diagonal crease.
    const A=PT(e,a+.035,y,.049),B=PT(e,c-.035,y,.049),C=PT(e,c-.035,top,.049),D=PT(e,a+.035,top,.049);
    const fold=PT(e,mid,lerp(y,top,j%2?.34:.67),.29);
    for(const [u,v,col] of [[A,B,'#55514c'],[B,C,'#6c675d'],[C,D,'#65645e'],[D,A,'#777267']])
     tf(G,u,v,fold,norm,CO(col));
   }else{
    for(let f=0;f<3;f++)midrisePart(G,e,mid,y+f*(top-y)/3,.055,w,.23,.25,'#aaa29a');
    midrisePart(G,e,a+.13,y,.067,.24,top-y,.22,'#ada29a');
   }
  }
 }
 fillUp(G,[pod,towerRing],podTop,CO('#afada7'));
 const u=(-492.62-north.ax)/north.ux;
 midrisePart(G,north,u,b.mid-.06,.071,4.55,3.28,.19,dark);
 historicSash(G,north,u,b.mid+.07,.19,3.91,2.89,4,1,'#a1a4a3',glass);
 midrisePart(G,north,u,b.mid+3.09,.80,5.08,.21,1.69,dark);
 midrisePart(G,north,u,b.mid+3.31,.105,6.25,.59,.12,'#4a4944');
 s._sign=sign(north,u,b.mid+3.61,.34,s.sign.i,s.sign.c,.18);

 for(const e of edgesOf(towerRing,(x,z)=>insideP(towerRing,x,z))){
  const bands=Math.max(1,Math.round(e.L/3.14)),w=e.L/bands;
  const floors=25,fh=(tower.y1-tower.y0)/floors,normal=[e.nx,0,e.nz];
  strip(G,e,tower.y0,tower.y1,floors,'curtain','#909fa4',0,undefined,.005);
  for(let j=0;j<bands;j++){
   const a=j*w,c=(j+1)*w;
   const glassSeam=e.nx>.89?j===bands-1:e.nz>.89&&j===0;
   if(glassSeam)continue;
   const vertical=(j%3===1?.52:.33);
   midrisePart(G,e,a+vertical*.5,tower.y0,.16,vertical,tower.y1-tower.y0,.27,pale);
   for(let f=0;f<floors;f++){
    const y=tower.y0+f*fh,h=(j+Math.floor(f/3))%4===0?.49:.23;
    const tilt=(j+f)%2===0?.095:-.095;
    qf(G,PT(e,a,y,.20),PT(e,c,y+.08,.20+tilt),PT(e,c,y+.08+h,.20+tilt),PT(e,a,y+h,.20),
      normal,CO(h>.3?'#c1c2b9':pale));
   }
  }
 }
 fillUp(G,[towerRing,crownRing],tower.y1,CO('#aba9a0'));
 for(const e of edgesOf(towerRing,(x,z)=>insideP(towerRing,x,z)))midriseRail(G,e,.16,e.L-.16,tower.y1,.02,'#4b5253');
 for(const e of edgesOf(crownRing,(x,z)=>insideP(crownRing,x,z)))
  strip(G,e,crown.y0,crown.y1,2,'glassbox','#94bdbe',0,undefined,0);
 fillUp(G,[crownRing],crown.y1,CO('#64696a'));
 // The architect locates the pool on the roof amenity level. Its spacing follows the available terrace.
 const deck=edgesOf(towerRing,(x,z)=>insideP(towerRing,x,z)).find(e=>e.nz>.9);
 if(deck){
  midrisePart(G,deck,deck.L*.46,tower.y1+.015,-3.17,12.3,.18,3.20,'#c8c1ad');
  midrisePart(G,deck,deck.L*.46,tower.y1+.20,-3.17,11.47,.06,2.58,'#518f99');
 }
 return true;
}

function pizzaPress26(b,s){
 const G=gOf(GA,b.cx,b.cz),edges=edgesOf(b.poly,(x,z)=>insideP(b.poly,x,z));
 const front=edges.find(e=>e.nz>.94&&e.L>6),trim='#eeeae1',glass='#303c3b',roof=b.roof;
 if(!front)return false;
 for(const e of edges){
  const face=e.nz>.9&&e.mz>-505,grade=Math.max(b.mid-.42,yMinAlong(e));
  strip(G,e,b.base,roof,1,e.nx<-.6?'brick':'flat',face?trim:'#e4e1d7',0,undefined,0);
  if(!face)continue;
  const bays=e===front?3:2,bay=e.L/bays,part=(u,y,d,w,h,p,c)=>midrisePart(G,e,u,y,d,w,h,p,c);
  for(let i=0;i<bays;i++){
   const u=bay*(i+.5),door=e===front&&i===1;
   historicSash(G,e,u,grade+(door?.06:.65),.08,bay-.48,door?2.40:1.82,2,1,trim,glass);
   historicSash(G,e,u,grade+2.56,.08,bay-.48,.76,2,1,trim,glass);
  }
  part(e.L/2,grade+2.42,.11,e.L,.13,.18,trim);
  part(e.L/2,roof-.23,.12,e.L+.16,.21,.60,'#f5f1e8');
  for(let i=0;i<=bays*2;i++)part(e.L*i/(bays*2),roof-.58,.16,.17,.36,.38,trim);
  for(let i=0;i<=bays;i++)part(e.L*i/bays,grade,.10,.19,3.63,.25,trim);
 }
 fillUp(G,[b.poly],roof-.25,CO(b.roofColor));
 s._sign=sign(front,front.L*.48,roof-1.12,.54,s.sign.i,s.sign.c,.13);
 for(const z of [-524.75,-523.10]){
  const x=-251.15,y=Y(x,z);
  box(G,x,y+.72,z,1.65,.10,.64,CO('#765441'));
  for(const d of [-.56,.56])box(G,x,y+.43,z+d,1.65,.09,.26,CO('#765441'));
  for(const dx of [-.60,.60])box(G,x+dx,y,z,.11,.72,.77,CO('#484746'));
 }
 return true;
}

function sanPedro2800(b){
 const G=gOf(GA,b.cx,b.cz),edges=edgesOf(b.poly,(x,z)=>insideP(b.poly,x,z));
 const grade=Math.max(b.mid,Y(-622.8,-825.6)),deck=grade+.16,roof=b.roof;
 const chalk='#e0e1d9',blue='#aec6cb',trim='#2c3033',glass='#415052';
 // The two slightly offset roof planes both rise toward the exterior stair.
 const seam=-827.25;
 const cap=(z,north)=>roof-(north?.27:1.35)+.14*(seam-z);
 const roofPoint=(p,north)=>[p[0],cap(p[1],north),p[1]];
 for(const north of [true,false]){
  const ring=[];
  for(let i=0;i<b.poly.length;i++){
   const a=b.poly[i],c=b.poly[(i+1)%b.poly.length];
   const side=z=>north?z<=seam:z>=seam;
   if(side(a[1]))ring.push(a);
   if(side(a[1])!==side(c[1]))ring.push([lerp(a[0],c[0],(seam-a[1])/(c[1]-a[1])),seam]);
  }
  const tris=T.ShapeUtils.triangulateShape(ring.map(p=>new T.Vector2(...p)),[]);
  for(const tri of tris)tf(G,...tri.map(i=>roofPoint(ring[i],north)),[0,.987,.158],CO('#3a3c40'));
  for(const e of edgesOf(ring,(x,z)=>insideP(ring,x,z))){
   const a=[e.ax,e.az],c=[e.ax+e.ux*e.L,e.az+e.uz*e.L],A=roofPoint(a,north),B=roofPoint(c,north);
   const step=Math.abs(a[1]-seam)<.01&&Math.abs(c[1]-seam)<.01;
   const bottom=step?roof-1.38:deck,wall=e.nx>.6?blue:'#6b696b',n=[e.nx,0,e.nz];
   qf(G,[a[0],bottom,a[1]],[c[0],bottom,c[1]],B,A,n,CO(step?chalk:wall));
   qf(G,A,B,[B[0],B[1]-.26,B[2]],[A[0],A[1]-.26,A[2]],n,CO(trim));
  }
 }
 for(const e of edgesOf(sanPedro2800Ground,(x,z)=>insideP(sanPedro2800Ground,x,z)))
  strip(G,e,b.base,deck,1,'flat','#aba7a0',0,undefined,0);
 fillUp(G,[b.poly],deck-.16,CO('#9c9a91'),[0,-1,0]);
 for(const [x,z] of sanPedro2800Posts)box(G,x,Y(x,z)-.09,z,.34,deck-Y(x,z)+.09,.34,CO('#6b6862'));
 for(const e of edges){
  if(e.L<3.6)continue;
  if(e.nx>.9){
   for(const floor of [0,1]){
    const y=deck+.64+floor*3.35;
    if(e.mz<-827)historicSash(G,e,e.L*.70,y,.09,1.88,2.22,2,2,trim,glass);
    else historicSash(G,e,e.L*.55,y+.42,.09,.92,1.16,1,1,trim,glass);
   }
   if(e.mz<-827)midrisePart(G,e,e.L*.94,deck,.11,.97,roof-deck-.51,.26,chalk);
   for(let y=deck+.18;y<roof-1.48;y+=.24)midrisePart(G,e,e.L*.48,y,.015,e.L*.95,.019,.023,'#9db1b6');
  }else if(Math.abs(e.nz)>.80&&e.L>8){
   for(let n=2.6;n<e.L-1;n+=5.8)historicSash(G,e,n,deck+4.04,.07,1.64,1.36,2,1,trim,glass);
  }
 }
 const north=edges.find(e=>e.nz<-.89&&e.mx>-630&&e.L>8);
 if(north){
  const from=north.ux<0?.40:north.L-.40,dir=north.ux<0?1:-1,run=4.6,rise=3.25;
  for(let i=0;i<18;i++)midrisePart(G,north,from+dir*(i+.5)*run/18,deck+i*rise/18,.76,run/18+.017,.14,1.22,trim);
  for(const d of [.13,1.38]){
   for(let i=0;i<=4;i++)midrisePart(G,north,from+dir*run*i/4,deck+rise*i/4,d,.07,1.02,.065,trim);
   const a=PT(north,from,deck+1.02,d),c=PT(north,from+dir*run,deck+rise+1.02,d);
   qf(G,a,c,[c[0],c[1]-.05,c[2]],[a[0],a[1]-.05,a[2]],[north.nx,0,north.nz],CO(trim));
  }
  midrisePart(G,north,from+dir*2.65,roof-.54,.58,5.85,.12,1.87,'#9b704b');
  for(const u of [1.0,2.6,4.2])midrisePart(G,north,from+dir*u,roof-.78,.73,.20,.24,.22,'#eee3c1');
 }
 return true;
}

function rioHeights2813(b,s){
 const G=gOf(GA,b.cx,b.cz),edges=edgesOf(b.poly,(x,z)=>insideP(b.poly,x,z));
 const south=edges.find(e=>e.nz>.92&&e.L>12),west=edges.find(e=>e.nx<-.92&&e.L>5);
 if(!south||!west)return false;
 const deck=b.mid+2.45,cap=b.roof-1.34,cream='#deddd3',rail='#535e5e',glass='#45504c';
 for(const e of edges){
  strip(G,e,deck,cap,1,'flat',cream,0,undefined,0);
  const facesUnits=e===south||e.nz<-.92;
  if(facesUnits&&e.L>8){
   const bays=Math.round(e.L/5);
   for(let i=0;i<bays;i++){
    const u=e.L*(i+.5)/bays;
    historicSash(G,e,u,deck+.81,.06,1.40,1.35,2,1,'#656a65',glass);
    historicSash(G,e,u,deck+4.06,.06,1.38,1.21,2,1,'#656a65',glass);
   }
  }
 }
 for(const e of edgesOf(rioHeightsGround,(x,z)=>insideP(rioHeightsGround,x,z)))
  strip(G,e,b.base,deck,1,'flat','#b9b6ab',0,undefined,0);
 for(const [x,z] of rioHeightsPosts)box(G,x,Y(x,z)-.08,z,.40,deck-Y(x,z)+.08,.40,CO('#bdbdb5'));
 fillUp(G,[b.poly],deck-.16,CO('#a9aaa2'),[0,-1,0]);
 surveyedRoof(G,b.poly,south,cap,b.roof,'side',b.roofColor,cream);
 midrisePart(G,west,west.L*.70,deck+1.13,.07,2.94,1.05,.13,'#454d53');
 s._sign=sign(west,west.L*.70,deck+1.68,.26,s.sign.i,s.sign.c,.158);
 // Steel stair and landings at the courtyard end of the gallery.
 quartersRioStair(G,south,deck-4.28,true);
 const u=south.ux>0?9.25:south.L-9.25;
 for(const y of [deck,deck+3.85]){
  midrisePart(G,south,u,y-.21,1.04,3.1,.22,2.04,'#92938d');
  midriseRail(G,south,u-1.55,u+1.55,y,2.08,rail);
  midrisePart(G,south,u,y,.07,.95,2.06,.12,'#526e69');
 }
 return true;
}

function longview2309(b){
 const G=gOf(GA,b.cx,b.cz),edges=edgesOf(b.poly,(x,z)=>insideP(b.poly,x,z));
 const west=edges.find(e=>e.nx<-.9&&e.L>11);
 if(!west)return false;
 const grade=b.mid-.56,terrace=grade+3.48,eave=b.roof-.96;
 const trim='#d4d1c6',glass='#526368';
 for(const e of edgesOf(longview2309Ground,(x,z)=>insideP(longview2309Ground,x,z))){
  strip(G,e,b.base,grade+.53,1,'dosRiosStone',null,0,undefined,0);
  strip(G,e,grade+.53,terrace,1,'flat','#d4cec1',0,undefined,0);
  if(e.nx<-.9){
   for(const f of [.22,.78])historicSash(G,e,e.L*f,grade+.90,.04,1.01,1.34,2,2,trim,glass);
   for(const f of [.41,.59])midrisePart(G,e,e.L*f,grade+.44,.045,.74,2.05,.12,'#776151');
  }
 }
 for(const e of edges){
  const wallInset=e===west?-1.48:0;
  strip(G,e,terrace,eave,1,'flat','#d7d3c6',0,undefined,wallInset);
  const n=e===west?4:Math.round(e.L/4);
  for(let i=0;i<n;i++)historicSash(G,e,e.L*(i+.5)/n,terrace+.66,wallInset+.055,1.22,1.18,2,1,'#c9c9bf',glass);
 }
 midrisePart(G,west,west.L/2,terrace-.25,-.67,west.L,.25,1.60,trim);
 midriseRail(G,west,.20,west.L-.20,terrace,.08,'#bab9ae');
 midrisePart(G,west,west.L/2,terrace-.25,.13,west.L,.20,.20,'#969388');
 for(const [x,z] of longview2309Posts){
  const y=Y(x,z)-.08;
  box(G,x,y,z,.36,terrace-y,.36,CO(trim));
 }
 for(const u of [west.L*.34,west.L*.5,west.L*.66]){
  const [x,,z]=PT(west,u,0,-.47),y=Y(x,z)-.08;
  box(G,x,y,z,.35,terrace-y,.35,CO(trim));
 }
 fillUp(G,[b.poly],terrace-.20,CO('#d0cbbe'),[0,-1,0]);
 surveyedRoof(G,b.poly,west,eave,b.roof,'hip',b.roofColor||'#6b625a','#d4cec1');
 return true;
}

function markTwain22(b){
 const G=gOf(GA,b.cx,b.cz),edges=edgesOf(b.poly,(x,z)=>insideP(b.poly,x,z));
 const deck=b.mid+2.71,cream='#d8d1bb',rail='#5b999a';
 for(const e of edges){
  const facesCourt=e.nx<-.87&&e.L>4.3;
  const eave=b.roof-(e.mz<22?.32:.68),base=yMinAlong(e)-.34;
  strip(G,e,base,deck,1,'wedgewoodBrick','#c4ad92',0,undefined,0);
  strip(G,e,deck,eave,1,'saladoLaps','#cbbda4',0,undefined,0);
  const bays=Math.max(1,Math.round(e.L/3.35)),w=e.L/bays;
  if(e.L>2.55)for(let j=0;j<bays;j++){
   const u=(j+.5)*w;
   historicSash(G,e,u,deck-1.88,.066,Math.min(1.22,w*.49),1.24,2,1,cream,'#546569');
   historicSash(G,e,u,deck+.43,.068,Math.min(1.61,w*.64),1.45,2,1,cream,'#5b686a');
  }
  if(!facesCourt)continue;
  midrisePart(G,e,e.L/2,deck-.21,.58,e.L,.24,1.28,cream);
  midriseRail(G,e,.12,e.L-.12,deck,1.15,rail);
  midrisePart(G,e,e.L/2,eave-.10,.59,e.L,.13,1.31,'#a49b83');
  for(const u of [.09,e.L-.09])
   midrisePart(G,e,u,deck,1.13,.16,eave-deck,.15,cream);
 }
 const stair=edges.find(e=>e.nx<-.88&&e.mz>26&&e.L>5);
 if(stair)for(let i=0;i<11;i++){
  const u=.45+i*.27,y=deck-2.4+i*.218;
  midrisePart(G,stair,u,y,1.92,.3,.11,.92,'#a69b82');
  if(i%3===0)midrisePart(G,stair,u,y,2.36,.055,.89,.06,'#605e50');
 }
 fillUp(G,[b.poly],b.roof,CO(b.roofColor||'#bcbab0'));
 return true;
}

function continentalFlats(b){
 const G=gOf(GA,b.cx,b.cz),edges=edgesOf(b.poly,(x,z)=>insideP(b.poly,x,z));
 const front=edges.find(e=>e.nz<-.89&&e.L>11);
 if(!front)return false;
 const deck=b.mid+1.85,eave=b.roof-1.58,upper=(eave-deck)/2;
 for(const room of continentalGround)for(const e of edgesOf(room,(x,z)=>insideP(room,x,z)))
  strip(G,e,b.base,deck,1,'dosRiosStone',null,0,undefined,0);
 for(const e of edges){
  strip(G,e,deck,eave,2,'dosRiosStone','#e4d5ba',0,undefined,0);
  const bays=e===front?4:Math.max(1,Math.round(e.L/3.2));
  if(e.L<2)continue;
  for(let j=0;j<bays;j++)for(let i=0;i<2;i++){
   const u=(j+.5)*e.L/bays,y=deck+upper*i;
   const balcony=e===front&&(j===0||j===3);
   historicSash(G,e,u,y+.41,.062,balcony?1.28:.86,balcony?1.65:1.25,2,2,'#756d5f','#536166');
   if(balcony){
    midrisePart(G,e,u,y+.13,.25,1.87,.14,.67,'#817361');
    midriseRail(G,e,u-.88,u+.88,y+.23,.56,'#584e44');
   }
  }
 }
 for(const [x,z] of continentalPosts){
  const y=Y(x,z)-.04;
  box(G,x,y,z,.38,deck-y,.38,CO('#a79a83'));
 }
 fillUp(G,[b.poly],deck,CO('#928778'),[0,-1,0]);
 surveyedRoof(G,b.poly,front,eave,b.roof,'hip',b.roofColor||'#65615e','#b3a48a');
 return true;
}

function theChimneys(b){
 const G=gOf(GA,b.cx,b.cz),stone='dosRiosStone',panel='#b4ab98',trim='#9b9282';
 const west=[[-537.6,-337.1],[-537,-349.1],[-524.8,-348.4],[-524.9,-349.3],
             [-521.2,-349.1],[-522.4,-336.2]];
 const east=[[-521.2,-349.1],[-521.3,-347.4],[-513.5,-347.1],[-514.2,-334.5],
             [-522.4,-335],[-522.4,-336.2]];
 const beam=b.mid+1.42,lower=b.base-.15;
 for(const e of edgesOf(chimneysGround,(x,z)=>insideP(chimneysGround,x,z))){
  strip(G,e,lower,beam,2,stone,null,0,undefined,0);
  if(e.L>5&&e.nz<-.65)historicSash(G,e,e.L*.51,b.mid+.18,.025,1.66,.55,2,1,'#877f72','#4d524d');
 }
 for(const [ring,top] of [[west,b.roof-1.52],[east,b.roof-.32]]){
  const edges=edgesOf(ring,(x,z)=>insideP(ring,x,z));
  for(const e of edges){
   strip(G,e,beam,top-.10,1,'cliffCypress',panel,0,undefined,0);
   midrisePart(G,e,e.L/2,beam+.86,.035,e.L,.065,.09,trim);
   midrisePart(G,e,e.L/2,top-.10,.045,e.L,.10,.16,'#666660');
   if(e.L>5&&e.nz<-.75&&ring===west)
    historicSash(G,e,e.L*.53,beam+1.25,.032,1.46,.72,2,2,'#82796b','#56635f');
   if(e.L>4&&(e.nx>.8||e.nz>.8))
    historicSash(G,e,e.L*.57,beam+1.05,.028,1.30,1.03,2,1,'#e0d9c8','#586362');
  }
  fillUp(G,[ring],top,CO('#c8c6bc'));
  fillUp(G,[ring],beam,CO('#958d7c'),[0,-1,0]);
 }
 for(const [x,z] of chimneysPosts){
  const grade=Y(x,z)-.05;
  box(G,x,grade,z,.32,beam-grade,.32,CO('#b7af9d'));
 }

 // The limestone entry bay frames the open stair, with a shallow arch above the landing.
 const front=edgesOf(west,(x,z)=>insideP(west,x,z)).find(e=>e.nz<-.75&&e.L>3&&e.L<5);
 if(!front)return false;
 const center=front.L*.51,[x,,z]=PT(front,center,0,1),grade=Y(x,z);
 const split=b.mid+1.75,head=b.roof-.23,spring=head-1.63,radius=.79;
 const part=(u,y,d,w,h,depth,color)=>midrisePart(G,front,u,y,d,w,h,depth,color);
 for(const side of [-1,1]){
  const pilaster=center+side*1.06;
  part(pilaster,grade-.05,.48,.54,head-grade+.05,1.13,'#b7ad98');
  const edge={...front,ax:front.ax+front.ux*(pilaster-.27),az:front.az+front.uz*(pilaster-.27),L:.54};
  strip(G,edge,grade-.05,head,2,stone,null,0,undefined,1.055);
 }
 const normal=[front.nx,0,front.nz],face=1.055;
 for(let i=0;i<14;i++){
  const left=-radius+2*radius*i/14,right=left+2*radius/14;
  const point=u=>spring+Math.sqrt(Math.max(0,radius*radius-u*u));
  qf(G,PT(front,center+left,point(left),face),PT(front,center+right,point(right),face),
     PT(front,center+right,head,face),PT(front,center+left,head,face),normal,CO(i%2?'#b4aa96':'#beb39f'));
 }
 part(center,head,.47,2.94,.16,1.38,'#77756c');
 part(center,split-.14,.38,1.52,.14,.99,'#8b6b53');
 for(let i=0;i<12;i++){
  part(center,grade+(split-grade)*(i+1)/12-.12,1.04-i*.19,1.2,.12,.22,'#857567');
 }
 midriseRail(G,front,center-.73,center+.73,split,1.02,'#a29c87');
 for(const [offset,width] of [[-2.74,1.31],[3.06,3.22]]){
  const start=center+offset-width/2,steps=Math.ceil(width/.15);
  for(let j=0;j<steps;j++){
   const u=start+(j+.5)*width/steps,[px,,pz]=PT(front,u,0,1.93);
   part(u,Y(px,pz)-.06,1.93,width/steps-.013,1.11,.075,'#c2b092');
  }
 }
 return true;
}

function avalonPointe(b){
 const G=gOf(GA,b.cx,b.cz),edges=edgesOf(b.poly,(x,z)=>insideP(b.poly,x,z));
 const deck=b.mid+3.45,cap=b.roof-.57,floor=(cap-deck)/9;
 const stone='#dedbd0',olive='#797f62',rust='#8c6959',slate='#636764';
 for(const e of edges){
  const part=(u,y,d,w,h,depth,color)=>midrisePart(G,e,u,y,d,w,h,depth,color);
  const grade=yMinAlong(e)-.42;
  part(e.L/2,grade,-.036,e.L,deck-grade,.074,'#a6a092');
  part(e.L/2,deck,-.037,e.L,cap-deck,.075,stone);
  part(e.L/2,cap,.043,e.L,.57,.21,olive);

  if(e.L>2.3){
   const north=e.nz<-.8,east=e.nx>.75,south=e.nz>.8;
   const columns=Math.max(1,Math.round(e.L/(east?2.75:3.14)));
   const bay=e.L/columns;
   for(let j=0;j<columns;j++){
    const u=(j+.5)*bay;
    const accent=east && (j===1||j===columns-2);
    if(accent)part(u,deck,.013,bay*.76,cap-deck,.055,j===1?rust:slate);
    if(south&&e.L>9&&j<2)part(u,deck,.016,bay*.92,cap-deck,.058,j===0?olive:rust);
    for(let level=0;level<9;level++){
     if(south&&e.L>9&&j<2)continue;
     const double=(south||north||((j+level)%3===0))&&bay>2.15;
     const width=double?Math.min(1.80,bay*.72):Math.min(.91,bay*.55);
     historicSash(G,e,u,deck+level*floor+.72,.066,width,1.24,double?2:1,1,
                  '#d2d2bf',level%3===1?'#3e5259':'#52656b');
    }
   }
  }

  const approach=b.entrance;
  const door=(approach[0]-e.ax)*e.ux+(approach[1]-e.az)*e.uz;
  const outside=(approach[0]-e.ax)*e.nx+(approach[1]-e.az)*e.nz;
  if(outside>=0&&outside<1.5&&door>.85&&door<e.L-.85){
   const y=Y(...approach);
   historicSash(G,e,door,y,.07,1.58,2.25,2,1,'#a5a79a','#354b51');
   part(door,y+2.38,.30,2.08,.15,.62,'#6b6d62');
  }
  if(e.nx>.88&&e.L>12){
   const u=e.L*.25,[x,,z]=PT(e,u,0,.05),y=Y(x,z);
   part(u,y,.071,4.69,2.73,.087,'#3c4140');
   part(u,y+2.62,.10,4.94,.17,.14,'#868575');
  }
 }
 fillUp(G,[b.poly],b.roof,CO('#8b8a7e'));
 return true;
}

function historicSash(G,e,u,y,depth,width,height,columns,rows,trim,glass){
 const part=(x,b,d,w,h)=>midrisePart(G,e,x,b,depth+d,w,h,.045,trim);
 part(u,y,0,width+.12,height+.12);
 midrisePart(G,e,u,y+.057,depth+.03,width,height,.047,glass);
 for(let i=1;i<columns;i++)part(u+width*(i/columns-.5),y+.055,.068,.034,height);
 for(let i=1;i<rows;i++)part(u,y+height*i/rows,.069,width,i===rows/2?.061:.032);
}

function historicRoof(G,e,left,right,front,back,eave,ridge,hip,colors){
 const a=PT(e,left,eave,front),b=PT(e,right,eave,front);
 const c=PT(e,right,eave,back),d=PT(e,left,eave,back);
 const middle=(left+right)/2,p=PT(e,middle,ridge,front-hip),q=PT(e,middle,ridge,back+hip);
 qf(G,a,p,q,d,UP,CO(colors[0]));
 qf(G,b,c,q,p,UP,CO(colors[1]));
 const n=[e.nx,0,e.nz],reverse=n.map(v=>-v);
 const fascia=(p,q)=>{
  const A=[p[0],p[1]-.16,p[2]],B=[q[0],q[1]-.16,q[2]];
  const t=[q[2]-p[2],0,p[0]-q[0]],len=Math.hypot(t[0],t[2]);
  const norm=t.map(v=>v/len);
  qf(G,A,B,q,p,norm,CO(colors[1]));
 };
 for(const [p,q] of [[a,b],[b,c],[c,d],[d,a]])fascia(p,q);
 for(const [start,tip,end,normal] of [[a,p,b,n],[c,q,d,reverse]]){
  tf(G,start,tip,end,hip?UP:normal,CO(colors[2]));
 }
}

function surveyedRoof(G,ring,front,eave,top,type,color,gableColor=color,surface=G){
 const local=ring.map(([x,z])=>[(x-front.ax)*front.ux+(z-front.az)*front.uz,
                               (x-front.ax)*front.nx+(z-front.az)*front.nz]);
 const u=local.map(p=>p[0]),d=local.map(p=>p[1]);
 const u0=Math.min(...u),u1=Math.max(...u),d0=Math.min(...d),d1=Math.max(...d),rise=top-eave;
 const shed=type==='shed';
 const useDepth=shed||type==='side'||type==='gambrel'||type==='clipped-side';
 const [low,high]=useDepth?[d0,d1]:[u0,u1];
 const slope=rise/Math.max(1,high-low)*(shed?1:2),ax=useDepth?1:0;
 const from=(i,k,b)=>[i===0?k:0,i===1?k:0,b];
 const planes=shed?[from(ax,-slope,high*slope)]:[from(ax,slope,-low*slope),from(ax,-slope,high*slope)];
 const clippedEnds=type==='clipped'||type==='clipped-side';
 if(type==='hip'||clippedEnds){
  const k=(clippedEnds?4.2:2)*rise/Math.max(1,Math.min(u1-u0,d1-d0));
  const [a,b]=useDepth?[u0,u1]:[d0,d1];
  planes.push(from(1-ax,k,-a*k),from(1-ax,-k,b*k));
 }
 if(type==='gambrel'){
  const k=slope*.48;
  planes[0]=from(ax,slope*1.48,-low*slope*1.48);
  planes[1]=from(ax,-slope*1.48,high*slope*1.48);
  planes.push(from(ax,k,rise-k*(low+high)/2),from(ax,-k,rise+k*(low+high)/2));
 }
 const evalPlane=([a,b,c],p)=>a*p[0]+b*p[1]+c;
 const pos=(p,y)=>PT(front,p[0],y,p[1]);
 const triangles=T.ShapeUtils.triangulateShape(local.map(p=>new T.Vector2(...p)),[]);
 for(const indices of triangles)for(const plane of planes){
  let polygon=indices.map(i=>local[i]);
  for(const other of planes){
   if(other===plane)continue;
   const clipped=[];
   for(let i=0;i<polygon.length;i++){
    const a=polygon[i],b=polygon[(i+1)%polygon.length],da=evalPlane(plane,a)-evalPlane(other,a),db=evalPlane(plane,b)-evalPlane(other,b);
    if(da<=.00001)clipped.push(a);
    if((da<0)!==(db<0))clipped.push(a.map((v,j)=>lerp(v,b[j],da/(da-db))));
   }
   polygon=clipped;
  }
  const points=polygon.map(p=>pos(p,eave+evalPlane(plane,p)));
  const [a,b]=plane,normal=[-a*front.ux-b*front.nx,1,-a*front.uz-b*front.nz];
  const size=Math.hypot(...normal),unit=normal.map(v=>v/size),tint=CO(color);
  const uv=surface===G?[]:polygon.map(p=>[p[1-ax]/2.56,p[ax]*size/1.60]);
  for(let i=1;i+1<points.length;i++)
   tf(surface,points[0],points[i],points[i+1],unit,tint,uv[0],uv[i],uv[i+1]);
 }
 const edgeHeight=p=>eave+Math.min(...planes.map(plane=>evalPlane(plane,p)));
 for(const e of edgesOf(ring,(x,z)=>insideP(ring,x,z))){
  const toLocal=(x,z)=>[(x-front.ax)*front.ux+(z-front.az)*front.uz,(x-front.ax)*front.nx+(z-front.az)*front.nz];
  const a=toLocal(e.ax,e.az),b=toLocal(e.ax+e.ux*e.L,e.az+e.uz*e.L),normal=[e.nx,0,e.nz];
  for(let i=0;i<12;i++){
   const at=t=>a.map((x,j)=>lerp(x,b[j],t));
   const p=at(i/12),q=at((i+1)/12);
   const y=edgeHeight(p),z=edgeHeight(q);
   if(y>eave+.014||z>eave+.014)qf(G,pos(p,eave-.055),pos(q,eave-.055),pos(q,z),pos(p,y),normal,CO(e.nx*front.nx+e.nz*front.nz>.84?gableColor:color));
  }
 }
}

function preservationSquare(b){
 const G=gOf(GA,b.cx,b.cz),inside=(x,z)=>insideP(b.poly,x,z);
 const edges=edgesOf(b.poly,inside);
 const front=edges.find(e=>e.mx<-726&&e.nz>.83&&e.L>10);
 if(!front)return false;

 const wall='#bab19f',trim='#e3ded0',glass='#556063',roof=b.roof;
 const floor=b.base+1.06,eave=floor+6.45,upper=floor+3.14,porchDepth=1.84;
 for(const e of edges){
  const porch=e===front,depth=porch?-porchDepth:0;
  const finish=e.mx<-721?wall:'#bfb9aa';
  strip(G,e,Math.min(yMinAlong(e)-.15,floor-.30),eave,2,'saladoLaps',finish,0,undefined,depth);
  if(porch)continue;
  const bays=Math.max(1,Math.round(e.L/3.15));
  if(e.L<2.2)continue;
  for(let bay=0;bay<bays;bay++){
   const u=(bay+.5)*e.L/bays;
   for(const y of [floor+.79,upper+.68])historicSash(G,e,u,y,.049,.92,1.41,2,2,trim,glass);
  }
 }
 const width=front.L,mid=width/2,part=(u,y,d,w,h,t,c)=>midrisePart(G,front,u,y,d,w,h,t,c);
 for(const u of [.13,width-.13]){
  part(u,floor-.20,-porchDepth/2,.21,eave-floor+.17,porchDepth,wall);
 }
 for(const y of [floor,upper])part(mid,y-.23,-porchDepth/2,width,.24,porchDepth+.15,trim);
 for(const t of [.02,1/3,2/3,.98]){
  part(t*width,floor-.03,0,.43,eave-floor+.04,.49,trim);
  part(t*width,floor-.10,0,.54,.23,.57,'#d3cbbb');
  part(t*width,eave-.21,0,.54,.20,.57,trim);
 }
 for(const y of [floor,upper]){
  const back=-porchDepth+.07;
  for(const t of [.16,.83])historicSash(G,front,t*width,y+.61,back,1.08,1.65,2,2,trim,glass);
  part(mid,y+.01,back,1.04,2.25,.17,'#777566');
  part(mid,y+1.12,back+.10,.62,.76,.033,glass);
 }
 for(let bay=0;bay<3;bay++){
  const a=width*bay/3+.30,c=width*(bay+1)/3-.30,n=Math.ceil((c-a)/.22);
  for(const y of [upper+.08,upper+.91])part((a+c)/2,y,.03,c-a,.079,.103,trim);
  for(let k=0;k<=n;k++)part(lerp(a,c,k/n),upper+.14,.03,.056,.78,.062,trim);
 }
 for(let i=0;i<4;i++)part(mid,floor-.58+i*.14,.90-i*.24,1.91,.14,.27,'#b0a89a');
 part(mid,eave-.36,.01,width+.20,.36,porchDepth*.45,trim);

 const roofSections=[
  [[-727,120.5],[-727.2,122.7],[-735.4,122],[-735.8,127.1],[-734.8,127.3],
   [-735,130.5],[-722.1,131.5],[-721.9,129],[-721.45,128.95],[-721.45,120.88]],
  [[-713.5,127.3],[-713.3,125.9],[-720.6,125.4],[-720.4,123.8],[-721.4,123.7],
   [-721.1,120.9],[-721.45,120.88],[-721.45,128.95],[-719.1,128.7],[-719.6,135.1],
   [-717.1,135.3],[-717.3,137.9],[-712,138.33],[-712,127.4]],
  [[-702.4,139.1],[-701.9,130.6],[-703.9,130.5],[-703.8,129.4],[-709.3,128.9],
   [-709.2,127.6],[-712,127.4],[-712,138.33]]
 ];
 const shingles=b.roofColor||'#514e4c';
 for(const [i,ring] of roofSections.entries())
  surveyedRoof(G,ring,front,eave,roof-[.18,1.05,0][i],'hip',shingles);
 const pedimentWidth=width*.40;
 historicRoof(G,front,mid-pedimentWidth/2,mid+pedimentWidth/2,.18,-3.04,
  eave+.13,eave+1.31,0,[shingles,shingles,'#b7b0a3']);
 return true;
}

function west22Porches(b){
 const G=gOf(GA,b.cx,b.cz),edges=edgesOf(b.poly,(x,z)=>insideP(b.poly,x,z));
 const street=edges.filter(e=>e.nz<-.83&&e.L>4);
 const main=street.sort((a,b)=>b.L-a.L)[0];
 if(!main)return false;
 const grade=b.mid,eave=grade+5.97,roof=b.roof,wall='#a49a86',trim='#ded4be',glass='#4f5f62';
 for(const e of edges){
  strip(G,e,yMinAlong(e)-.18,eave,2,'saladoLaps',wall,0,undefined,0);
  const bays=Math.max(1,Math.round(e.L/2.9));
  for(let i=0;i<bays;i++){
   const u=(i+.5)*e.L/bays;
   for(const level of [.74,3.42])historicSash(G,e,u,grade+level,.05,1.12,1.43,2,2,trim,glass);
  }
  if(e.nz>=-.83||e.L<5)continue;
  const u=e.L/2,w=e.L-.38,d=1.59;
  const part=(a,x,y,z,h,c)=>midrisePart(G,e,a,x,d,z,y,h,c);
  midrisePart(G,e,u,grade+.14,.77,w,.20,1.82,trim);
  midrisePart(G,e,u,grade+2.93,.77,w,.28,1.82,trim);
  midrisePart(G,e,u,eave-.34,.77,w,.27,1.82,trim);
  for(const floor of [.34,3.21]){
   for(let col=0;col<=Math.ceil(w/1.85);col++){
    const a=.21+col*w/Math.ceil(w/1.85);
    part(a,grade+floor,2.52,.105,.11,trim);
   }
   midriseRail(G,e,.39,e.L-.39,grade+floor+.13,.70);
  }
 }
 surveyedRoof(G,b.poly,main,eave,roof,'hip',b.roofColor||'#575858');
 return true;
}

// The photographed brick arches stand forward of the entry wall. The openings
// stay clear so the inset window and porch floor are visible from the street.
function remodeled1113Porch(G,e,deck,eave,crest,wall,trim,roofColor){
 const u=e.L,normal=[e.nx,0,e.nz],depth=1.04;
 const part=(x,y,d,w,h,t,c)=>midrisePart(G,e,x,y,d,w,h,t,c);
 const point=(x,y,d=depth)=>PT(e,x,y,d);
 const porchLeft=u*.49,porchRight=u-.04,porchCenter=(porchLeft+porchRight)/2;
 const brick=CO(wall),inside=CO('#b7b0a0'),fascia=eave-.07;
 part(porchCenter,deck-.18,.55,porchRight-porchLeft+.12,.18,1.34,'#888783');
 historicRoof(G,e,porchLeft-.13,porchRight+.13,depth+.13,-.96,
  fascia,Math.min(crest-.15,fascia+1.65),0,[roofColor,roofColor,wall]);
 const openings=[[u*.66,.68,deck+1.77],[u*.91,.31,deck+1.38]];
 let left=porchLeft;
 for(const [center,r,spring] of openings){
  const right=center-r;
  part((left+right)/2,deck,depth-.12,right-left+.02,fascia-deck,.24,wall);
  const steps=18;
  for(let i=0;i<steps;i++){
   const a=Math.PI-i*Math.PI/steps,b=Math.PI-(i+1)*Math.PI/steps;
   const x=center+Math.cos(a)*r,z=center+Math.cos(b)*r,y=spring+Math.sin(a)*r,h=spring+Math.sin(b)*r;
   qf(G,point(x,y),point(z,h),point(z,fascia),point(x,fascia),normal,brick);
   const inward=-Math.cos((a+b)/2);
   qf(G,point(x,y),point(x,y,depth-.24),point(z,h,depth-.24),point(z,h),
    [e.ux*inward,-Math.sin((a+b)/2),e.uz*inward],inside);
  }
  left=center+r;
 }
 part((left+porchRight)/2,deck,depth-.12,porchRight-left+.02,fascia-deck,.24,wall);
 historicSash(G,e,u*.68,deck+.49,.061,1.48,1.43,2,2,trim,'#56625d');
 part(u*.86,deck,.05,.64,2.16,.12,'#777465');
 for(const center of [u*.53,u*.83]){
  part(center,deck+1.63,depth+.05,.15,.31,.123,'#373932');
  part(center,deck+1.68,depth+.123,.085,.21,.035,'#ddc28a');
 }

 // Low west gable, tapered exterior chimney and the eyebrow above the roofline.
 historicRoof(G,e,-.14,u*.48,.28,-3.48,fascia,fascia+1.47,0,[roofColor,roofColor,wall]);
 for(const x of [u*.09,u*.43])historicSash(G,e,x,deck+.52,.073,.74,1.67,1,2,trim,'#596660');
 const chimney=u*.253;
 for(let i=0;i<12;i++){
  const t=i/11,w=lerp(1.46,.61,Math.min(1,t*t*3.2));
  part(chimney,deck+i*.52,.36,w,.54,.76,i%3?'#a39e94':'#ada69a');
 }
 part(chimney,deck+6.22,.36,.75,.09,.88,'#51534f');
 const brow=u*.53,browBase=crest-1.27,browWidth=1.88,browFront=-4.0,browBack=-6.8;
 part(brow,browBase-1.25,browFront-.21,browWidth,2.15,.42,wall);
 historicSash(G,e,brow,browBase,browFront+.035,1.29,.79,3,1,trim,'#59707c');
 for(let i=0;i<16;i++){
  const a=i/8-1,b=(i+1)/8-1,height=t=>browBase+.91+.31*(1-t*t);
  const x=brow+a*browWidth/2,z=brow+b*browWidth/2;
  qf(G,point(x,height(a),browFront),point(z,height(b),browFront),
   point(z,height(b),browBack),point(x,height(a),browBack),UP,CO(roofColor));
  qf(G,point(x,height(a)-.11,browFront+.02),point(z,height(b)-.11,browFront+.02),
   point(z,height(b),browFront+.02),point(x,height(a),browFront+.02),normal,CO(trim));
 }
 for(let i=0;i<6;i++){
  const d=1.67+i*.74,[x,,z]=point(porchCenter,0,d);
  if(free(x,z)&&!onRoadAt(x,z,.35))part(porchCenter,Y(x,z)-.05,d,1.57,.098,.59,'#b8b0a2');
 }
}

function surveyedFrontage(b,s){
 const G=gOf(GA,b.cx,b.cz),edges=edgesOf(b.poly,(x,z)=>insideP(b.poly,x,z));
 const east=b.entrance?Math.sign(b.entrance[0]-b.cx):Number(b.name.slice(0,4))%2?-1:1;
 const [nx,nz]=s.facing??[east,0];
 const street=edges.filter(e=>e.nx*nx+e.nz*nz>.84&&e.L>2.7);
 if(!street.length)return false;
 const distance=e=>e.mx*nx+e.mz*nz;
 const limit=Math.max(...street.map(distance));
 const front=street.sort((a,b)=>(b.L+1.6*(distance(b)-limit))-(a.L+1.6*(distance(a)-limit)))[0];
 const [cx,,cz]=PT(front,front.L*.50,0,.65),grade=Y(cx,cz);
 const deck=grade+(s.porch??.06),stories=s.stories??1;
 const crest=Math.max(b.roof,deck+stories*2.53+1.19);
 const eave=s.roof==='flat'?crest:s.roof==='cap'?crest-.76:s.apartments?Math.min(crest,grade+9.98):Math.min(crest-.64,deck+2.73*stories+(s.dormers?1.15:.09));
 const roofColor=b.roofColor||'#565452';
 const glass='#596763';
 const texture=s.texture||(s.finish==='brick'?'kirbyBrick':s.finish==='masonry'?'wedgewoodBrick':s.finish==='shingles'?'saladoShingles':s.finish==='flat'?'flat':'saladoLaps');
 for(const e of edges){
  const y=yMinAlong(e)-.21;
  if(s.plinth)strip(G,e,y,deck+.52,1,'wedgewoodBrick',s.plinth,0,()=>0,.021);
  if(s.claddingAbove){
   const band=deck+2.55;
   strip(G,e,y,band,1,texture,s.wall,0,()=>0,0);
   strip(G,e,band,eave,1,texture,s.claddingAbove,0,()=>0,0);
  }else strip(G,e,y,eave,stories,texture,s.wall,0,()=>0,0);
  midrisePart(G,e,e.L/2,eave-.115,.072,e.L+.083,.14,.24,s.trim);
  if(e.L<3.5||e===front)continue;
  const bays=Math.max(1,Math.round(e.L/3.88));
  for(let i=0;i<bays;i++)for(let f=0;f<stories;f++){
   const u=(i+.5)*e.L/bays,base=deck+.63+f*2.63;
   historicSash(G,e,u,base,.041,Math.min(.99,e.L/bays*.55),1.37,2,2,s.trim,glass);
  }
 }
 if(s.apartments){
  fillUp(G,[b.poly],eave+.036,CO('#7d7c79'));
  const u=front.L/2,w=front.L;
  if(s.apartments==='opsis'){
   const namePanel='#8a4f42',rail='#615c54',outline='#bba08d';
   midrisePart(G,front,u,grade+.07,.165,w*.28,eave-grade-.1,.30,namePanel);
   const z=eave-3.30,n=[front.nx,0,front.nz],marker=PT(front,u,z,.327);
   for(let i=0;i<22;i++){
    const a=i*TAU/22,b=(i+1)*TAU/22;
    const p=t=>PT(front,u+Math.cos(t)*.51,z+Math.sin(t)*.51,.327);
    tf(G,marker,p(a),p(b),n,CO('#c3ab92'));
   }
   for(const t of [.223,.778]){
    const v=t*w,bandWidth=w*.36;
    for(let f=0;f<3;f++){
     const y=grade+.38+f*2.98;
     midrisePart(G,front,v,y,.075,bandWidth+.12,2.39,.13,'#534c47');
     historicSash(G,front,v,y+.14,.145,bandWidth*.82,1.96,3,2,outline,'#596a6d');
     midrisePart(G,front,v,y-.13,.42,bandWidth+.25,.21,.84,'#bca69a');
     if(f>0)midriseRail(G,front,v-bandWidth/2,v+bandWidth/2,y-.06,.83);
     for(const side of [-1,1])midrisePart(G,front,v+side*(bandWidth/2+.10),y,.49,.23,2.38,.61,namePanel);
    }
   }
   midrisePart(G,front,u,grade+.07,.34,1.41,2.61,.23,rail);
   return true;
  }
  midrisePart(G,front,u,grade+.1,.056,w*.17,eave-grade-.38,.11,'#333d43');
  for(const v of [.09,.23,.42,.58,.78,.92]){
   midrisePart(G,front,w*v,grade+.16,.094,.13,eave-grade-.13,.19,s.trim);
   const x=w*(v<.5?v+.066:v-.067);
   for(let level=0;level<3;level++){
    const y=grade+.47+level*2.94;
    historicSash(G,front,x,y,.081,w*.109,2.37,2,2,'#9ca4a0','#455665');
   }
  }
  for(let f=0;f<3;f++)midrisePart(G,front,u,grade+2.35+f*2.99,.132,w*.155,.21,.21,'#919695');
  return true;
 }
 if(s.roof==='flat')fillUp(G,[b.poly,...b.holes],crest,CO(roofColor));
 else surveyedRoof(G,b.poly,front,eave,crest,s.roof==='cap'?'hip':s.roof,roofColor,s.gableColor);
 if(s.remodeledPorch){
  remodeled1113Porch(G,front,deck,eave,crest,s.wall,s.trim,roofColor);
  return true;
 }
 const L=front.L,u=L*(s.offset??.50),part=(x,y,d,w,h,deep,c)=>midrisePart(G,front,x,y,d,w,h,deep,c);
 if(s.wallAccent)part(L*.16,grade,.047,L*.22,eave-grade,.08,s.wallAccent);
 if(s.carport){
  const width=Math.min(5.9,L*.71),center=L*(s.carport===true?.52:s.carport),base=grade+.02,top=base+2.67;
  part(center,top,2.10,width,.20,4.10,s.trim);
  for(const v of [-1,1])part(center+v*(width*.5-.17),base,3.95,.16,2.67,.16,s.trim);
 }
 if(s.sideStair){
  const [sx,sz]=s.sideStair,side=edges.find(e=>e.nx*sx+e.nz*sz>.87&&e.L>5);
  if(side){
   const length=Math.min(side.L-1.14,4.39),from=.51,top=deck+2.75;
   for(let i=0;i<14;i++){
    const u=from+length*(i+.5)/14,y=deck+i*(top-deck)/14;
    midrisePart(G,side,u,y,.82,length/14+.021,.14,.94,'#68625b');
    for(const d of [.37,1.26])midrisePart(G,side,u,y+.14,d,.037,.91,.045,'#514b45');
   }
   const u=from+length+.36;
   midrisePart(G,side,u,top-.13,.77,.89,.15,1.07,'#68625b');
   midrisePart(G,side,u,top,.09,.88,1.99,.14,s.door);
  }
 }
 const porchWidth=Math.min(L-.17,Math.max(s.flatPorch?L*.91:L*.59,2.58)),d=s.posts?1.42:.72;
 const porchRise=s.porch??.18,steps=porchRise>.53?4:2;
 part(u,grade-.13,d*.31,porchWidth,.17+porchRise,d*1.37,'#a79d8e');
 for(let i=0;i<steps;i++){
  const y=grade-.069,h=Math.max(.09,porchRise/steps*(steps-i));
  part(u,y,d+.19+i*.261,Math.min(1.94,porchWidth*.65),h,.39,s.paintedSteps||'#a59a8a');
 }
 if(s.balconyEnd){
  const edge=edges.find(e=>e.L>5&&e.nz<-.88);
  if(edge){
   const width=Math.min(edge.L-.35,5.8),mid=edge.L/2,depth=1.24;
   const beam=(v,y,d,w,h,color)=>midrisePart(G,edge,v,y,d,w,h,.16,color);
   for(const y of [deck,deck+2.71,eave-.17])
    midrisePart(G,edge,mid,y,depth/2,width,.17,depth,'#bdb8a6');
   for(const v of [mid-width/2+.16,mid,mid+width/2-.16])
    beam(v,deck,depth-.09,.16,eave-deck,'#dfdacf');
   midriseRail(G,edge,mid-width/2+.10,mid+width/2-.10,deck+2.71,depth-.13,'#d7d3c3');
  }
 }
 if(s.arch){
  const h=Math.min(deck+2.74,eave-.07),r=.67,y=h-r,V=[front.nx,0,front.nz];
  part(u,deck,.069,2*r,y-deck+.015,.13,s.trim);
  part(u,deck+.05,.152,2*r-.20,y-deck-.045,.077,s.door);
  for(let j=0;j<16;j++){
   const a=j*Math.PI/16,b=(j+1)*Math.PI/16,p=(a,r)=>PT(front,u+Math.cos(a)*r,y+Math.sin(a)*r,.154);
   tf(G,PT(front,u,y,.166),p(a,r-.093),p(b,r-.093),V,CO(s.door));
   qf(G,p(a,r-.08),p(b,r-.08),p(b,r+.044),p(a,r+.044),V,CO(s.trim));
  }
  if(s.porchArch){
   const v=L*s.porchArch,size=Math.min(.92,L*.14),spring=h-size,shadow='#464038';
   const p=(angle,r,depth)=>PT(front,v+Math.cos(angle)*r,spring+Math.sin(angle)*r,depth);
   part(v,deck,.08,2*size,spring-deck,.15,shadow);
   for(let j=0;j<16;j++){
    const a=j*Math.PI/16,b=(j+1)*Math.PI/16;
    tf(G,PT(front,v,spring,.16),p(a,size,.16),p(b,size,.16),V,CO(shadow));
    qf(G,p(a,size,.18),p(b,size,.18),p(b,size+.12,.18),p(a,size+.12,.18),V,CO(s.wall));
   }
  }
 }else{
  const h=Math.min(2.21,eave-deck-.20);
  part(u,deck,.064,1.25,h+.17,.154,s.trim);
  part(u,deck+.06,.152,1.014,h,.062,s.door);
  part(u-.32,deck+1.05,.195,.061,.044,.038,'#d9c8a1');
  if(s.door==='#a16746')historicSash(G,front,u,deck+1.15,.195,.53,.75,2,2,s.trim,glass);
 }
 for(const k of s.bays){
  const v=k*L,width=Math.min(1.22,L*.148),y=deck+.80;
  if(s.arch&&s.finish==='flat'){
   const r=width/2,archY=y+1.03,n=[front.nx,0,front.nz],p=(t,a)=>PT(front,v+a*Math.cos(t),archY+a*Math.sin(t),.16);
   part(v,y,.078,width+.091,1.04,.136,s.trim);
   part(v,y+.06,.171,width-.11,1.01,.066,glass);
   for(let k=0;k<12;k++){
    const a=k*Math.PI/12,b=(k+1)*Math.PI/12;
    tf(G,PT(front,v,archY,.164),p(a,r-.06),p(b,r-.06),n,CO(glass));
    qf(G,p(a,r-.06),p(b,r-.06),p(b,r+.055),p(a,r+.055),n,CO(s.trim));
   }
   part(v,y+.03,.212,.048,1.30,.039,s.trim);
  }else for(let floor=0;floor<stories;floor++)
   historicSash(G,front,v,y+floor*2.62,.049,width,1.45,s.sashCols??2,2,s.trim,glass);
  if(s.shutters)for(const shift of [-.69,.69])for(let floor=0;floor<stories;floor++)
   part(v+shift,y+floor*2.62,.071,.26,1.51,.07,s.shutters);
 }
 if(s.smallAwnings)for(const k of s.bays){
  const center=k*L,w=Math.min(1.50,L*.19),y=deck+2.24;
  qf(G,PT(front,center-w/2,y,.082),PT(front,center+w/2,y,.082),
   PT(front,center+w/2,y-.26,.48),PT(front,center-w/2,y-.26,.48),UP,CO('#a7a59a'));
 }
 if(s.pairedGable){
  // The smaller, shingled street gable sits beside and forward of the main ridge.
  const left=L*.49,right=L*.94,face=.43,base=deck+2.75;
  for(let i=0;i<14;i++){
   const w=lerp(left,right,(i+.5)/14);
   part(w,base,.22,(right-left)/14+.026,eave-base,.38,i%2?'#a3afaa':'#9eaaa5');
  }
  historicSash(G,front,L*.77,deck+3.42,.433,Math.min(1.52,.20*L),1.44,3,2,s.trim,glass);
  historicRoof(G,front,left-.13,right+.13,face,-3.7,eave-.14,crest-.19,0,[roofColor,roofColor,s.wall]);
  for(const [v,y] of [[(left+right)/2,crest-.19],[L*.50,crest]]){
   part(v,y-.63,face+.037,.61,.24,.056,s.trim);
   part(v,y-.58,face+.078,.041,.55,.032,s.trim);
  }
  for(const v of [u-.72,u+.72])
   historicSash(G,front,v,deck+.20,.16,.28,1.89,1,1,s.trim,glass);
 }
 if(s.bracketAwning){
  const y=deck+2.42,w=1.42,tip=.76,normal=[front.nx,0,front.nz];
  qf(G,PT(front,u-w/2,y+.42,.06),PT(front,u+w/2,y+.42,.06),
   PT(front,u+w/2,y,tip),PT(front,u-w/2,y,tip),UP,CO(roofColor));
  part(u,y-.08,tip,w+.10,.12,.13,s.trim);
  for(const at of [u-w*.41,u+w*.41]){
   part(at,y-.74,.09,.086,.96,.087,s.trim);
   qf(G,PT(front,at-.045,y-.67,.12),PT(front,at+.045,y-.67,.12),
    PT(front,at+.045,y-.08,tip),PT(front,at-.045,y-.08,tip),normal,CO(s.trim));
  }
 }
 if(s.doublePorch){
  const w=L*(s.victorianBay?.66:.93),depth=s.victorianBay?1.29:1.64;
  const center=s.victorianBay?L*.65:L*.50;
  const low=deck+.02,second=deck+2.82,high=second+2.43;
  const posts=s.victorianBay?4:6;
  for(const y of [low,second,high])part(center,y-.19,depth/2,w,.23,depth,roofColor);
  midriseRail(G,front,center-w/2+.08,center+w/2-.08,second-.02,depth,s.trim);
  for(const side of [-1,1])midriseRail(G,front,center+side*w*.35-.38,center+side*w*.35+.38,low-.06,depth,s.trim);
  for(let i=0;i<posts;i++){
   const at=center+(i/(posts-1)-.5)*(w-.18);
   part(at,low,depth-.05,.115,high-low,.13,s.trim);
   for(const y of [low,second])part(at,y+2.20,depth-.05,.29,.14,.29,s.trim);
  }
  if(s.victorianBay){
   const at=L*.18,bayW=L*.35,clad=.91;
   part(at,deck-.58,clad/2,bayW,eave-deck+.55,clad,s.wall);
   for(const y of [deck+.66,deck+3.19])historicSash(G,front,at,y,clad+.044,bayW*.50,1.37,2,2,s.trim,glass);
   historicRoof(G,front,at-bayW*.57,at+bayW*.57,clad+.14,-2.38,eave-.16,crest-.07,0,[roofColor,roofColor,s.wall]);
   historicSash(G,front,at,eave+.11,clad+.159,bayW*.40,.57,2,1,s.trim,glass);
  }
 }
 if(s.barrelPorch){
  const y=deck+2.13,r=.72,depth=.81,normal=[front.nx,0,front.nz];
  for(let j=0;j<14;j++){
   const a=j*Math.PI/14,b=(j+1)*Math.PI/14;
   const arch=(angle,d,k)=>PT(front,u+Math.cos(angle)*(r+k),y+Math.sin(angle)*(r+k),d);
   const slope=[front.nx*.12,Math.sin((a+b)/2),front.nz*.12];
   qf(G,arch(a,.06,.08),arch(b,.06,.08),arch(b,depth,.08),arch(a,depth,.08),slope,CO(s.trim));
   qf(G,arch(a,depth,0),arch(b,depth,0),arch(b,depth,.09),arch(a,depth,.09),normal,CO(s.trim));
  }
  for(const side of [-1,1]){
   part(u+side*r,y-.13,.40,.15,.15,.91,s.trim);
   historicSash(G,front,u+side*.83,deck+.31,.083,.43,1.53,2,2,'#535149',glass);
  }
 }
 if(s.porchGlass)
  historicSash(G,front,u,deck+.16,.218,Math.min(L*.36,3.94),1.92,4,1,s.trim,glass);
 if(s.frontDormer){
  const middle=L*(s.offset??.52),w=Math.min(3.05,L*.41),low=eave+.11;
  const height=Math.min(1.44,(crest-low)*.63),cap=low+height;
  part(middle,low,-.88,w,height,1.64,s.wall);
  historicSash(G,front,middle,low+height*.16,-.036,w*.71,height*.64,3,2,s.trim,glass);
  historicRoof(G,front,middle-w*.55,middle+w*.55,.07,-2.41,cap,
   Math.min(crest-.01,cap+.88),0,[roofColor,roofColor,s.wall]);
 }
 if(s.curvedCanopy){
  const fascia=Math.min(eave-.1,deck+2.53),normal=[front.nx,0,front.nz];
  const width=Math.min(L*.55,2.98);
  const p=(t,d,y)=>PT(front,u+t*width/2,fascia+.29*(1-t*t)+y,d);
  for(let j=0;j<12;j++){
   const a=j/6-1,b=(j+1)/6-1;
   qf(G,p(a,.036,0),p(b,.036,0),p(b,.76,0),p(a,.76,0),UP,CO('#546950'));
   qf(G,p(a,.76,0),p(b,.76,0),p(b,.76,-.16),p(a,.76,-.16),normal,CO('#728069'));
  }
 }
 if(s.chimney){
  const [x,,z]=PT(front,L*.74,0,-1.52);
  if(insideP(b.poly,x,z)){
   box(G,x,eave-.11,z,.57,crest-eave+.38,.63,CO('#8e5847'),Math.atan2(front.uz,front.ux));
   box(G,x,crest+.26,z,.71,.12,.73,CO('#696259'),Math.atan2(front.uz,front.ux));
  }
 }
 if(s.posts||s.entryGable||s.highGable){
  const porchU=s.porchOffset==null?u:L*s.porchOffset;
  const fascia=Math.min(eave-.10,deck+2.65),roofFront=d+.19,small=s.entryGable||s.highGable;
  const w=small?Math.min(L*.53,3.65):porchWidth;
  if(s.flatPorch){
   part(porchU,fascia-.10,d*.44,w+.24,.275,d*1.32,roofColor);
   part(porchU,fascia-.235,roofFront-.14,w+.29,.135,.26,s.trim);
  }else{
   const peak=s.highGable?Math.min(crest+.41,fascia+2.45):Math.min(crest+.14,fascia+1.38);
   historicRoof(G,front,porchU-w/2-.13,porchU+w/2+.13,roofFront,-.36,fascia,peak,0,[roofColor,roofColor,s.wall]);
   const n=[front.nx,0,front.nz],p=(a,y)=>PT(front,a,y,roofFront+.010);
   for(const v of [-1,1])qf(G,p(porchU+v*w/2,fascia-.035),p(porchU,peak+.015),
     p(porchU,peak-.103),p(porchU+v*w/2,fascia-.155),n,CO(s.trim));
   if(s.highGable)part(porchU,peak-.93,roofFront+.035,.25,.24,.075,'#626664');
  }
  for(let i=0;i<s.posts;i++){
   const v=porchU+(i/Math.max(1,s.posts-1)-.5)*(w-.30),base=s.piers?.69:0;
   if(s.piers)part(v,deck,d,.37,base+.07,.40,s.piers);
   part(v,deck+base,d,.142,fascia-deck-base,.144,s.trim);
   part(v,fascia-.11,d,.22,.15,.24,s.trim);
  }
  if((s.porch>.39||s.balustrade||s.crossRail)&&s.posts>0){
   const railDist=d-.09,left=porchU-w/2+.20,right=porchU+w/2-.20;
   if(s.screenPorch)for(const v of [porchU-w*.26,porchU+w*.26])
    part(v,deck+.82,d-.18,w*.42,Math.max(.1,fascia-deck-1.02),.036,'#545652');
   for(const [a,b] of [[left,porchU-.91],[porchU+.91,right]]){
    if(b-a<.22)continue;
    part((a+b)/2,deck+.81,railDist,b-a,.05,.065,s.trim);
    part((a+b)/2,deck+.11,railDist,b-a,.05,.054,s.trim);
    if(s.crossRail){
     const n=[front.nx,0,front.nz],count=Math.max(1,Math.round((b-a)/1.06));
     for(let i=0;i<count;i++){
      const lo=lerp(a,b,i/count),hi=lerp(a,b,(i+1)/count);
      for(const [x,z] of [[lo,hi],[hi,lo]])qf(G,
       PT(front,x,deck+.17,railDist),PT(front,z,deck+.77,railDist),
       PT(front,z,deck+.83,railDist),PT(front,x,deck+.23,railDist),n,CO(s.trim));
     }
    }else for(let x=a+.08;x<b;x+=.20)part(x,deck+.14,railDist,.034,.67,.037,s.trim);
   }
  }
 }
 if(s.dormers)for(const v of [L*.27,L*.73]){
  const y=eave+.42;
  part(v,y,-.88,1.59,1.64,1.64,s.wall);
  historicSash(G,front,v,y+.14,-.022,.69,1.25,2,2,s.trim,glass);
  historicRoof(G,front,v-.95,v+.95,.165,-2.33,y+1.64,y+2.43,0,[roofColor,roofColor,s.wall]);
 }
 if(s.shedDormer){
  const v=L*.47,width=Math.min(3.95,L*.63),y=eave+.47;
  part(v,y,-.83,width,1.16,1.37,s.wall);
  historicSash(G,front,v,y+.13,-.104,width*.72,.79,3,2,s.trim,glass);
  part(v,y+1.17,-.81,width+.30,.17,1.76,roofColor);
  part(v,y+1.07,-.06,width+.27,.11,.22,s.trim);
 }
 if(s.stairs){
  const side=edges.find(e=>e.nz>.83&&e.L>6.9);
  if(side)for(let i=0;i<13;i++){
   const u=side.L*.19+i*.33,y=deck+i*.204;
   midrisePart(G,side,u,y,.57,.38,.116,1.13,s.stairs===true?'#565b57':s.stairs);
   if(typeof s.stairs==='string')midrisePart(G,side,u,y+.10,1.10,.035,.90,.045,s.stairs);
  }
 }
 if(s.rail){
  const setback=2.75;
  for(let v=.32;v<L;v+=1.9){
   if(Math.abs(v-u)<.93)continue;
   const [x,,z]=PT(front,v,0,setback);
   part(v,Y(x,z)-.06,setback,.058,1.02,.061,s.rail);
  }
  for(const [a,b] of [[.18,u-.88],[u+.88,L-.18]]){
   if(b-a<.55)continue;
   const [x,,z]=PT(front,(a+b)/2,0,setback);
   for(const h of [.42,.85])part((a+b)/2,Y(x,z)+h,setback,b-a,.054,.062,s.rail);
  }
 }
 if(s.fence){
  const setback=3.05;
  const start=s.arch?0.10:.02,finish=L-.06;
  for(let v=start;v<finish;v+=.17){
   if(Math.abs(v-u)<.82)continue;
   const [x,,z]=PT(front,v,0,setback);
   if(!freeRoad(x,z))continue;
   part(v,Y(x,z)-.05,setback,.162,s.arch?1.51:1.21,.067,s.fence);
   if(s.corrugated)for(let y=.08;y<1.19;y+=.092)part(v,Y(x,z)+y,setback+.033,.167,.018,.018,'#6b7778');
  }
 }
 return true;
}

function chiPhiHouse(b,s){
 const G=gOf(GA,b.cx,b.cz),edges=edgesOf(b.poly,(x,z)=>insideP(b.poly,x,z));
 const front=edges.find(e=>e.nx<-.96&&e.mx<-135&&e.L>5.8);
 if(!front)return false;
 const grade=Y(...b.entrance),eave=grade+6.72,porch=grade+.34,band=grade+3.42;
 const stucco='#cfc4aa',trim='#e8e1d2',glass='#646c62';
 const part=(u,y,d,w,h,depth,color)=>midrisePart(G,front,u,y,d,w,h,depth,color);
 for(const e of edges){
  if(e===front)continue;
  strip(G,e,yMinAlong(e)-.20,eave,1,'flat',stucco,0,null,0);
  midrisePart(G,e,e.L/2,band,.047,e.L+.05,.075,.10,trim);
  if(e.L<3.8||e.nz>.85&&e.mx<-133)continue;
  const bays=Math.max(1,Math.round(e.L/3.4));
  for(let i=0;i<bays;i++){
   const u=(i+.5)*e.L/bays;
   for(const y of [grade+1.12,grade+4.04]){
    for(const j of [-.49,.49])historicSash(G,e,u+j,y,.041,.83,1.53,1,2,trim,glass);
   }
   if(e.nx<-.9&&e.mz>-872)midriseRail(G,e,u-1.00,u+1.00,grade+3.60,.41);
  }
 }
 const center=front.L*.49,half=1.92,depth=1.39;
 part(center,band,-.05,front.L,eave-band,.16,stucco);
 part(center,band,.061,front.L+.14,.083,.10,trim);
 for(const [a,c] of [[0,center-half],[center+half,front.L]]){
  part((a+c)/2,grade-.20,-depth/2,c-a,band-grade+.20,depth,stucco);
 }
 const normal=[front.nx,0,front.nz];
 for(let i=0;i<18;i++){
  const u0=(i/9-1)*half,u1=((i+1)/9-1)*half;
  const rise=u=>porch+1.89+.76*Math.sqrt(Math.max(0,1-(u/half)**2));
  qf(G,PT(front,center+u0,rise(u0),.035),PT(front,center+u1,rise(u1),.035),
   PT(front,center+u1,band,.035),PT(front,center+u0,band,.035),normal,CO(stucco));
 }
 part(center,porch,-depth,2*half,band-porch,.13,'#a89e88');
 part(center,porch-.16,-.53,2*half+.05,.18,1.88,'#8e7e69');
 part(center,grade-.03,.61,2*half+.08,.15,.44,'#a19077');
 part(center-.23,porch,-depth+.099,1.03,2.18,.08,trim);
 part(center-.23,porch+.08,-depth+.151,.84,2.02,.045,'#837f6e');
 part(center-.23,porch+1.03,-depth+.181,.50,.74,.027,glass);
 midriseRail(G,front,center-1.78,center-.73,porch-.14,.025);
 s._sign=sign(front,center+1.1,porch+1.62,.52,s.sign.i,s.sign.c,-depth+.09);
 for(const u of [center-.55,center+.55])historicSash(G,front,u,grade+4,.065,.91,1.77,1,2,trim,glass);
 for(const e of edges)midrisePart(G,e,e.L/2,eave-.16,.08,e.L+.10,.16,.30,trim);
 fillUp(G,[b.poly],eave,CO('#686766'));
 const pitch=['#676664','#777572','#747170'];
 historicRoof(G,front,-.30,front.L+.53,.47,-8.43,eave,b.roof-.80,1.52,pitch);
 const south=edges.find(e=>e.nx<-.96&&e.mx>-135&&e.mz>-873);
 if(south)historicRoof(G,south,-.54,south.L+.31,.41,-12.45,eave,b.roof,1.73,pitch);
 const [x,,z]=PT(front,front.L-.48,eave,-3.08);
 box(G,x,eave,z,.58,b.roof-eave+.85,.69,CO('#a89175'));
 box(G,x,b.roof+.85,z,.68,.10,.78,CO('#4a423b'));
 ribbon(G,[[-145.45,-873.35],b.entrance],1.46,CO('#b3aa97'),.044);
 return true;
}

function kirbyHallSchool(b,s){
 const G=gOf(GA,b.cx,b.cz),edges=edgesOf(b.poly,(x,z)=>insideP(b.poly,x,z));
 const front=edges.find(e=>e.nz>.85&&e.L>15&&e.mx<-87&&e.mx>-90);
 if(!front)return false;
 const wings=edges.filter(e=>e.nz>.85&&e.L>9&&e.L<11.3&&e.mz>-941);
 const grade=Y(...b.entrance),porch=grade+.48,eave=grade+11.23;
 const cols='#e6dfce',glass='#53615e',brick='#94664e',step='#a35f4b';
 for(const e of edges){
  strip(G,e,yMinAlong(e)-.31,eave,3,'kirbyBrick','#fff6ed',0,()=>0,0);
  midrisePart(G,e,e.L/2,grade+.21,.061,e.L+.105,.30,.13,'#ad9a82');
  midrisePart(G,e,e.L/2,eave-.18,.035,e.L+.15,.18,.23,cols);
  if(e.L<6.3)continue;
  const wing=wings.includes(e),main=e===front,bays=main?9:Math.max(2,Math.round(e.L/3.2));
  for(let i=0;i<bays;i++){
   const u=(i+.5)*e.L/bays,w=main?1.00:1.22;
   for(let f=0;f<3;f++){
    if(main&&i===4&&f<2)continue;
    const y=porch+1.01+f*3.21;
    historicSash(G,e,u,y,.045,w,1.82,3,6,cols,glass);
    midrisePart(G,e,u,y-.135,.073,w+.23,.14,.14,cols);
    if(wing&&(!f||f===2&&i===1)){
     const n=[e.nx,0,e.nz];
     const at=(a,h)=>PT(e,u+a,y+1.95+h,.088);
     for(let j=0;j<12;j++){
      const a=(j/6-1)*w*.62,b=((j+1)/6-1)*w*.62;
      const r=v=>.45*Math.sqrt(Math.max(0,1-(v/(w*.62))**2));
      qf(G,at(a,r(a)),at(b,r(b)),at(b,r(b)+.11),at(a,r(a)+.11),n,CO('#ba8263'));
     }
     midrisePart(G,e,u,y+2.30,.111,.145,.25,.20,cols);
    }else midrisePart(G,e,u,y+1.95,.052,w+.16,.15,.11,'#c6aa8d');
   }
  }
 }
 const pitch=['#926254','#8b5548',brick];
 fillUp(G,[b.poly],eave,CO('#786153'));
 for(const wing of wings)historicRoof(G,wing,-.16,wing.L+.16,.14,-20.25,eave,eave+3.16,0,pitch);
 const L=front.L,center=L/2;
 const [rearX,,rearZ]=PT(front,0,0,-10);
 const roofEdge=eastNuecesFace([rearX,rearZ],[front.ax,front.az]);
 historicRoof(G,roofEdge,.03,roofEdge.L-.03,.07,-L-.08,eave,eave+2.72,0,pitch);
 for(const u of [center-3.02,center,center+3.02]){
  const sill=eave+1.02;
  midrisePart(G,front,u,sill,-2.30,1.34,1.30,1.12,brick);
  historicSash(G,front,u,sill+.17,-1.71,.58,.95,2,3,cols,glass);
  historicRoof(G,front,u-.80,u+.80,-1.64,-4.3,sill+1.30,sill+1.88,0,pitch);
 }
 const part=(u,y,d,w,h,dep,color)=>midrisePart(G,front,u,y,d,w,h,dep,color);
 const gallery=porch+3.44,cap=porch+6.79,span=L-.46;
 part(center,porch-.18,1.25,span+.62,.18,2.76,step);
 for(let i=0;i<3;i++)part(center,grade-.08,2.62-i*.25,span+.64,.14*(i+1),.39,step);
 part(center,gallery,1.25,span,.27,2.55,cols);
 part(center,cap,1.29,span+.29,.36,2.90,cols);
 for(let u=.37;u<L-.3;u+=.24)part(u,cap-.128,2.62,.073,.14,.13,cols);
 const columns=Array.from({length:4},(_,i)=>center+(i-1.5)*(span-1.35)/3);
 for(const u of columns){
  part(u,porch,2.22,.65,.17,.64,cols);
  part(u,porch+.17,2.22,.50,.19,.49,cols);
  const [x,,z]=PT(front,u,porch,2.22);
  cyl(G,x,porch+.36,z,.263,.206,cap-porch-.71,CO(cols),20);
  for(let i=0;i<16;i++){
   const a=i*TAU/16;
   cyl(G,x+Math.cos(a)*.223,porch+.36,z+Math.sin(a)*.223,.037,.022,cap-porch-.72,CO('#e9e3d6'),5);
  }
  part(u,cap-.37,2.22,.57,.37,.57,cols);
 }
 for(const u of [center-2.56,center+2.56]){
  const [x,,z]=PT(front,u,porch,1.08);
  cyl(G,x,porch,z,.19,.16,gallery-porch,CO(cols),10);
 }
 part(center,gallery+.27,2.36,span,.065,.095,cols);
 part(center,gallery+1.27,2.36,span,.067,.095,cols);
 const n=[front.nx,0,front.nz];
 const rail=(u,y)=>PT(front,u,gallery+y,2.366);
 for(let u=.45;u<L-.78;u+=.49){
  qf(G,rail(u,.35),rail(u+.40,1.23),rail(u+.44,1.23),rail(u+.037,.35),n,CO(cols));
  qf(G,rail(u,1.23),rail(u+.40,.35),rail(u+.44,.35),rail(u+.037,1.23),n,CO(cols));
 }
 part(center,porch,.072,2.91,2.86,.12,'#b7aaa0');
 part(center,porch+.06,.153,2.60,2.68,.086,'#634939');
 for(const u of [center-1.04,center+.08,center+1.04])part(u,porch+.48,.215,.37,1.94,.05,glass);
 for(const u of [center-.55,center+.55])part(u,porch+.06,.223,.53,.19,.05,'#a49369');
 for(let j=0;j<14;j++){
  const a=j/7-1,b=(j+1)/7-1;
  const base=u=>PT(front,center+u*1.48,porch+2.87,.085);
  const top=u=>PT(front,center+u*1.48,porch+2.87+.53*Math.sqrt(Math.max(0,1-u*u)),.085);
  qf(G,base(a),base(b),top(b),top(a),n,CO(glass));
 }
 historicSash(G,front,center,gallery+.24,.048,1.71,2.29,2,4,cols,glass);
 s._sign=sign(front,center,gallery+.126,.24,s.sign.i,s.sign.c,2.548);
 return true;
}

function hoftInstitute(b,s){
 const G=gOf(GA,b.cx,b.cz),edges=edgesOf(b.poly,(x,z)=>insideP(b.poly,x,z));
 const grade=b.mid,eave=grade+4.83,fascia='#4f5e62',stone='#d2cab3',glazing='#59676b';
 const front=eastNuecesFace([-718.15,-266.4],[-719.55,-247.4]),center=front.L*.76;
 for(const e of edges){
  const nearPearl=e.nx>.9&&e.mx>-730;
  const bottom=yMinAlong(e)-.18;
  strip(G,e,bottom,eave,2,nearPearl?'nuecesLimestone':'flat',nearPearl?'#eeece2':'#a4a59b',0,()=>0,0);
  midrisePart(G,e,e.L/2,eave-.32,.21,e.L+.12,.41,.56,fascia);
  if(e.L<5)continue;
  const bays=Math.max(1,Math.round(e.L/4));
  for(let i=0;i<bays;i++){
   const u=e.L*(i+.5)/bays;
   historicSash(G,e,u,grade+.26,.05,1.74,2.31,2,2,'#424746',glazing);
   midrisePart(G,e,u,grade+2.64,.052,1.93,.12,.13,stone);
  }
 }
 fillUp(G,[b.poly],eave,CO('#a5a6a0'));
 for(const [a,c,width,depth] of [
  [[-714.95,-292.95],[-716.24,-276.33],9.4,1.26],
  [[-719.91,-261.95],[-720.86,-250.7],6.1,1.31],
  [[-723.9,-248.8],[-724.9,-237.83],5.65,1.2],
 ]){
  const e=eastNuecesFace(a,c),y=eave-.13,cap=eave+2.18;
  const A=PT(e,0,y,.24),B=PT(e,e.L,y,.24),C=PT(e,e.L,y,-width),D=PT(e,0,y,-width);
  const I=PT(e,depth,cap,-depth),J=PT(e,e.L-depth,cap,-depth);
  const K=PT(e,e.L-depth,cap,depth-width),L=PT(e,depth,cap,depth-width);
  for(const [p,q,r,t,col] of [[A,B,J,I,'#657780'],[B,C,K,J,'#5d6f76'],[C,D,L,K,'#66757b'],[D,A,I,L,'#526b72'],[I,J,K,L,'#b6b7ad']])
   qf(G,p,q,r,t,UP,CO(col));
  for(let u=.26;u<e.L-.25;u+=.44){
   const v=clamp(u,depth+.025,e.L-depth-.025);
   qf(G,PT(e,u,y+.025,.27),PT(e,u+.023,y+.025,.27),PT(e,v+.023,cap+.025,-depth+.021),
     PT(e,v,cap+.025,-depth+.021),UP,CO('#596a73'));
  }
 }
 const y=Y(...b.entrance),part=(u,bottom,d,w,h,t,col)=>midrisePart(G,front,u,bottom,d,w,h,t,col);
 part(center,y+.06,.08,5.73,3.14,.22,'#4a5556');
 for(const shift of [-1.73,0,1.73])historicSash(G,front,center+shift,y+.13,.23,1.54,2.56,2,2,'#2e393b','#607575');
 part(center,y+3.18,.67,6.62,.44,2.88,fascia);
 part(center-2.83,y+.04,1.64,.32,3.19,.34,'#87908a');
 part(center+2.83,y+.04,1.64,.32,3.19,.34,'#87908a');
 ribbon(G,[b.entrance,[-716.65,-250.75],[-718.44,-251.51]],1.7,CO('#c6bfac'),.047);
 s._sign=sign(front,center,y+3.42,.48,s.sign.i,s.sign.c,2.20);
 const parking=eastNuecesFace([-715,-290.76],[-715.93,-278.3]);
 midrisePart(G,parking,parking.L/2,grade-1.4,-.13,parking.L-.48,2.58,.33,'#363e3d');
 for(const u of [1.05,parking.L/2,parking.L-1.1])
  midrisePart(G,parking,u,grade-1.4,.056,.46,2.73,.45,'#b8b1a3');
 return true;
}

function lenoxCondos(b){
 const G=gOf(GA,b.cx,b.cz),rings=[b.poly,...b.holes],solid=(x,z)=>insideP(b.poly,x,z)&&!b.holes.some(h=>insideP(h,x,z));
 const roofY=50.65,wood='#a6aa9f',trim='#e6e4da',brick='#987d6a',glass='#526771';
 for(const outline of rings)for(const e of edgesOf(outline,solid)){
  const old=outline===b.poly&&e.mx<-790&&e.mz<-113;
  if(old&&e.mz<-123.5&&e.nz<-.65)continue;
  const eave=old?46.63:roofY;
  strip(G,e,yMinAlong(e)-.15,eave,3,'flat',old?'#858373':wood,0,null,0);
  for(let y=b.mid-.2;y<eave;y+=.20)midrisePart(G,e,e.L/2,y,.013,e.L+.038,.022,.032,'#868d85');
  midrisePart(G,e,e.L/2,eave-.15,.041,e.L+.09,.16,.22,trim);
  if(e.L<5||old&&e.nz<-.8)continue;
  const n=Math.max(1,Math.round(e.L/4.0)),w=e.L/n;
  for(let i=0;i<n;i++){
   const u=(i+.5)*w;
   for(const y of old?[b.mid+.72]:[b.mid+.48,45.12,47.64]){
    historicSash(G,e,u,y,.052,w*.51,1.51,2,2,trim,glass);
    if(!old&&outline===b.poly&&i%2===0){
     midrisePart(G,e,u,y-.15,.038,w*.57,1.81,.51,'#a7aca4');
     historicSash(G,e,u,y,.326,w*.52,1.52,2,2,trim,glass);
    }
   }
  }
 }
 fillUp(G,rings,46.63,CO('#777b77'));
 const newer=[[-790.2,-123.47],[-770.38,-122.08],[-774.16,-82.0],[-807.55,-84.67],[-806.39,-109.72],[-796,-110.7],[-794.5,-117.2],[-791.1,-116]];
 fillUp(G,[newer,...b.holes],roofY,CO('#595953'));
 const front=eastNuecesFace([-804.3,-127.92],[-791.1,-126.84]),u=front.L*.52;
 const y=Y(...b.entrance)+.55,n=[front.nx,0,front.nz],historicEave=46.69;
 const body=(v,low,d,w,h,q,c)=>midrisePart(G,front,u+v,low,d,w,h,q,c);
 body(0,y-.13,-.14,front.L+.22,historicEave-y+.13,.24,'#8d8878');
 body(0,y-.28,.66,8.63,.31,2.16,'#a79a86');
 for(const v of [-3.91,-1.30,1.30,3.89]){
  body(v,y,1.63,.153,historicEave-y-.18,.16,trim);
  body(v,y-.04,1.63,.249,.19,.26,trim);
 }
 for(let i=-1;i<=1;i++){
  body(i*2.59,y+.07,.03,1.10,2.74,.11,trim);
  body(i*2.59,y+.14,.107,.83,2.53,.07,'#994c43');
  historicSash(G,front,u+i*2.59,y+1.13,.155,.73,1.46,2,2,trim,'#62818c');
  body(i*2.59,y+2.81,.092,1.12,.26,.05,'#607571');
 }
 for(const v of [-5.35,5.33]){
  historicSash(G,front,u+v,y+.49,.084,1.29,1.98,2,2,trim,glass);
  for(const a of [-.91,.91])body(v+a,y+.43,.072,.41,2.05,.048,'#875d54');
 }
 const pitch=['#818e99','#8c999e','#8f8e84'];
 historicRoof(G,front,-.25,front.L+.31,.32,-11.69,historicEave,50.48,3.17,pitch);
 historicRoof(G,front,u-4.8,u+4.8,2.05,-3.18,historicEave+.081,50.18,0,pitch);
 historicSash(G,front,u,47.27,2.14,.99,1.57,2,3,trim,glass);
 for(const side of [-1,1]){
  qf(G,PT(front,u+side*4.82,46.77,2.13),PT(front,u,50.24,2.13),
   PT(front,u,50.12,2.13),PT(front,u+side*4.78,46.63,2.13),n,CO(trim));
 }
 const garage=eastNuecesFace([-785,-125.2],[-769.35,-124.19]);
 midrisePart(G,garage,garage.L*.50,b.mid-.75,.08,garage.L-3.1,2.60,.26,'#353c3b');
 for(const a of [1.24,garage.L-1.21])midrisePart(G,garage,a,b.mid-.68,.34,1.07,2.67,1.02,brick);
 midrisePart(G,garage,garage.L*.50,b.mid+1.96,.46,garage.L-1.6,.32,1.26,trim);
 const path=[b.entrance,[-796.2,-133.48],[-797.41,-127.76]];
 ribbon(G,path,1.72,CO('#b5aa99'),.042);
 return true;
}

function stThomasCondos(b,s){
 const G=gOf(GA,b.cx,b.cz),edges=edgesOf(b.poly,(x,z)=>insideP(b.poly,x,z));
 const grade=b.mid,eave=49.75,stucco='#9eaa94',trim='#aeb8a1',glass='#526765';
 const cornice='#454340',iron='#433e37',brick='#a08069';
 for(const e of edges){
  const y=yMinAlong(e)-.24;
  strip(G,e,y,eave,3,'flat',stucco,0,null,0);
  midrisePart(G,e,e.L/2,grade+1.68,.059,e.L+.09,.13,.17,'#6d6356');
  midrisePart(G,e,e.L/2,eave-.15,.081,e.L+.09,.18,.32,cornice);
  if(e.L<5.3)continue;
  const n=Math.max(1,Math.round(e.L/3.55)),normal=[e.nx,0,e.nz],w=e.L/n,arch=w*.47;
  for(let i=0;i<n;i++){
   const u=(i+.5)*w,rise=grade+.80;
   if(e.L>10&&e.nz<-.8){
    const p=(t,r)=>PT(e,u+Math.cos(t)*r,rise+Math.sin(t)*r*.50,.113);
    const lo=PT(e,u-arch-.032,y,.111),hi=PT(e,u-arch+.168,y,.111);
    qf(G,lo,hi,p(Math.PI,arch-.168),p(Math.PI,arch+.032),normal,CO(brick));
    for(let j=0;j<10;j++){
     const a=j*Math.PI/10,c=(j+1)*Math.PI/10;
     qf(G,p(a,arch-.17),p(c,arch-.17),p(c,arch+.035),p(a,arch+.035),normal,CO(brick));
    }
    midrisePart(G,e,u,grade-1.06,.047,w*.49,1.43,.062,'#b1b29e');
   }else if(i%2===0)historicSash(G,e,u,Math.max(y+.55,grade-.85),.06,1.08,1.35,2,2,trim,glass);
   for(const level of [grade+2.35,grade+4.94])
    historicSash(G,e,u,level,.06,w*.55,1.48,2,2,'#c2c8b9',glass);
  }
 }
 fillUp(G,[b.poly],eave,CO('#484749'));
 const pitch=['#46454a','#3b3b40','#474549'];
 for(const [a,c,depth] of [
  [[-687.9,-353.4],[-669.1,-352.0],41.4],
  [[-656.7,-352.0],[-639.7,-350.65],21.5],
  [[-627.4,-350.0],[-614.9,-349.1],19.6]
 ]){
  const roof=eastNuecesFace(a,c);
  historicRoof(G,roof,0,roof.L,.28,-depth,eave,52.85,2.8,pitch);
 }
 const gate=eastNuecesFace([-668.3,-351.7],[-657.1,-350.85]);
 const u=gate.L/2,g=Y(...b.entrance),h=g+3.52;
 for(const j of [-2.0,2.0]){
  midrisePart(G,gate,u+j,g,.04,.49,3.12,.52,brick);
  midrisePart(G,gate,u+j,g+2.99,.04,.64,.19,.62,'#786d5c');
 }
 midrisePart(G,gate,u,h-.42,.13,4.39,.43,.49,'#5a5045');
 for(let j=-1.70;j<=1.71;j+=.17)
  midrisePart(G,gate,u+j,g+.15,.21,.026,2.37,.039,iron);
 for(const y of [g+.18,g+2.27])
  midrisePart(G,gate,u,y,.21,3.48,.046,.057,iron);
 s._sign=sign(gate,u+2.0,g+2.41,.27,s.sign.i,s.sign.c,.326);
 ribbon(G,[b.entrance,[-663.04,-356.45],[-662.75,-351.01]],1.71,CO('#b9b2a5'),.045);
 const bridge=eastNuecesFace([-669.48,-331.65],[-657.63,-330.73]),L=bridge.L;
 midrisePart(G,bridge,L/2,grade+2.77,-.67,L,.28,2.07,'#504136');
 midrisePart(G,bridge,L/2,grade+5.38,-.61,L+.39,.24,2.43,cornice);
 for(const u of [2.4,L-2.4])midrisePart(G,bridge,u,grade-.58,-.69,.53,6.03,.56,brick);
 const normal=[bridge.nx,0,bridge.nz];
 for(let i=0;i<6;i++){
  const p=(a,y)=>PT(bridge,L*(i+a)/6,grade+y,.38);
  qf(G,p(.10,3.03),p(.87,3.99),p(.92,3.99),p(.14,3.03),normal,CO(iron));
  qf(G,p(.10,3.99),p(.87,3.03),p(.92,3.03),p(.14,3.99),normal,CO(iron));
 }
 midrisePart(G,bridge,L/2,grade+4.02,.37,L,.11,.12,iron);
 for(const [x,z] of [[-683.1,-344.9],[-681.8,-319.0],[-647.9,-338.7],[-621.4,-340.1]]){
  box(G,x,50.31,z,1.1,3.25,1.12,CO('#a9a49a'),.081);
  box(G,x,53.56,z,1.25,.125,1.22,CO(cornice),.081);
 }
 return true;
}

function texasWomensClub(b){
 const G=gOf(GA,b.cx,b.cz),edges=edgesOf(b.poly,(x,z)=>insideP(b.poly,x,z));
 const eastWings=edges.filter(e=>e.nx>.95&&e.mx>-834&&e.L>6.5);
 const grade=b.mid,eave=49.03,white='#e7e4d8',dark='#695d50',brick='#986752',glass='#5a6260';
 for(const e of edges){
  const min=yMinAlong(e)-.19,front=e.mx>-852;
  const high=front?eave:48.98;
  strip(G,e,min,high,2,'kirbyBrick','#fff3e6',0,()=>0,0);
  midrisePart(G,e,e.L/2,grade+.18,.05,e.L+.08,.20,.12,'#b99e8b');
  midrisePart(G,e,e.L/2,high-.19,.06,e.L+.08,.18,.27,white);
  if(e.L<5.7||eastWings.includes(e))continue;
  const n=Math.max(1,Math.round(e.L/3.35));
  for(let j=0;j<n;j++){
   const u=(j+.5)*e.L/n;
   for(const y of [grade+1.21,grade+4.83]){
    historicSash(G,e,u,y,.043,1.05,1.86,2,5,white,glass);
    midrisePart(G,e,u,y-.11,.081,1.26,.11,.16,white);
    midrisePart(G,e,u,y+1.98,.076,1.19,.12,.15,white);
   }
  }
 }
 fillUp(G,[b.poly],eave,CO('#615e5b'));
 const roof=['#56585b','#4c4e51',brick];
 for(const e of eastWings){
  historicRoof(G,e,-.39,e.L+.39,.23,-23.13,eave,52.36,0,roof);
  const mid=e.L/2,n=[e.nx,0,e.nz];
  const stone=(u,y,d,w,h,thick,color=white)=>midrisePart(G,e,u,y,d,w,h,thick,color);
  for(const dx of [-1.32,1.32])stone(mid+dx,grade+.52,.072,.26,3.88,.23);
  stone(mid,grade+.57,.034,2.4,3.19,.16,'#dcd8ca');
  stone(mid,grade+.63,.148,1.64,2.38,.055,'#6b7771');
  stone(mid,grade+3.02,.16,1.98,.31,.095,'#758583');
  stone(mid,grade+4.43,.13,3.03,.19,.33);
  const leaf=(u,h)=>PT(e,mid+u,grade+4.53+h,.153);
  tf(G,leaf(-1.4,0),leaf(-.15,0),leaf(-.42,.62),n,CO(white));
  tf(G,leaf(.15,0),leaf(1.4,0),leaf(.42,.62),n,CO(white));
  for(let level=0;level<4;level++)stone(mid,grade-.08,1.23-level*.26,3.12,.16*(level+1),.35,'#b5a994');
  const disk=(t,r)=>PT(e,mid+Math.cos(t)*r,49.95+Math.sin(t)*r,.281);
  for(let i=0;i<24;i++){
   const a=i*TAU/24,c=(i+1)*TAU/24;
   tf(G,PT(e,mid,49.95,.28),disk(a,.40),disk(c,.40),n,CO(glass));
   qf(G,disk(a,.36),disk(c,.36),disk(c,.49),disk(a,.49),n,CO(white));
  }
  stone(mid,49.56,.292,.037,.76,.028);
  stone(mid,49.93,.292,.75,.034,.028);
 }
 const front=eastNuecesFace([-840.65,-207.03],[-843.1,-179.54]),u=front.L/2,porch=grade+.54;
 const side=eastNuecesFace([-853.3,-206.85],[-840.65,-207.03]);
 historicRoof(G,side,0,side.L,.31,-27.6,eave,52.70,0,roof);
 const part=(v,y,d,w,h,dep,c=white)=>midrisePart(G,front,u+v,y,d,w,h,dep,c);
 const n=[front.nx,0,front.nz],columns=[-4.9,-1.64,1.64,4.9],porticoDepth=6.24;
 part(0,grade-.08,3.93,11.78,.53,6.20,'#c3ae9c');
 for(let i=0;i<4;i++)part(0,grade-.12,7.17-i*.32,10.73,(i+1)*.146,.37,'#ac9585');
 for(const v of columns){
  const [x,,z]=PT(front,u+v,0,porticoDepth);
  part(v,porch,porticoDepth,.85,.26,.83);
  cyl(G,x,porch+.26,z,.322,.24,eave-porch-.60,CO(white),16);
  for(let j=0;j<14;j++){
   const a=j*TAU/14;
   cyl(G,x+Math.cos(a)*.273,porch+.31,z+Math.sin(a)*.273,.045,.027,eave-porch-.72,CO('#e0ded3'),5);
  }
  part(v,eave-.41,porticoDepth,.68,.39,.69);
 }
 part(0,eave-.04,3.35,11.85,.51,6.54);
 const gable=eastNuecesFace(PT(front,u-5.99,0,6.91).filter((_,i)=>i!==1),PT(front,u+5.99,0,6.91).filter((_,i)=>i!==1));
 historicRoof(G,gable,-.06,gable.L+.06,.06,-6.88,eave+.48,52.92,0,['#55575b','#65686b','#dedad1']);
 const p=(x,y)=>PT(gable,x,y,.071);
 const dentil=eave+.44;
 for(let i=0;i<21;i++){
  const x=i*gable.L/20,y=dentil+(1-Math.abs(i-10)/10)*2.40;
  midrisePart(G,gable,x,y,.08,.19,.12,.15,white);
 }
 qf(G,p(gable.L*.5-.07,51.08),p(gable.L*.5+.07,51.08),p(gable.L*.5+.07,51.40),p(gable.L*.5-.07,51.40),n,CO('#aa9c87'));
 for(const v of [-9.6,-6.6,6.6,9.6]){
  const y=eave+.81;
  part(v,y, -.75,1.22,1.42,1.6);
  historicSash(G,front,u+v,y+.14,.067,.72,1.02,2,3,white,glass);
  const a=PT(front,u+v-.72,0,.28),b=PT(front,u+v+.72,0,.28);
  const dormer=eastNuecesFace([a[0],a[2]],[b[0],b[2]]);
  historicRoof(G,dormer,-.13,dormer.L+.13,.08,-2.6,y+1.42,y+1.96,0,['#606266','#55575a','#e5dfd3']);
 }
 for(const v of [-5.15,5.1]){
  const [x,,z]=PT(front,u+v,0,-5.0);
  box(G,x,50.7,z,.81,2.5,.85,CO(brick),.083);
  box(G,x,53.18,z,.93,.15,.98,CO(dark),.083);
 }
 part(0,porch,.16,2.15,2.94,.18);
 part(0,porch+.06,.27,1.69,2.25,.09,'#425653');
 part(0,porch+2.29,.28,1.67,.45,.09,'#788783');
 return true;
}

function pearlStreetCoop(b,s){
 const G=gOf(GA,b.cx,b.cz),edges=edgesOf(b.poly,(x,z)=>insideP(b.poly,x,z));
 const grade=b.mid,top=b.roof,wall='#dddcd1',cream='#e7e3d8',teal='#798a8a',glass='#526b70';
 for(const e of edges){
  strip(G,e,yMinAlong(e)-.20,top,2,'flat',wall,0,null,0);
  midrisePart(G,e,e.L/2,top-.10,.052,e.L+.12,.24,.24,cream);
  if(e.L<8)continue;
  const front=e.nx>.9,n=Math.max(2,Math.round(e.L/(front?2.78:3.68))),w=e.L/n;
  for(let i=0;i<n;i++){
   const u=(i+.5)*w;
   if(front){
    midrisePart(G,e,u-w*.32,grade-.53,.07,w*.24,top-grade+.29,.34,teal);
    for(let step=0;step<7;step++){
     const y=grade+2.65+step*.389;
     midrisePart(G,e,u+w*.13,y,.052,w*.57,.087,.10,'#cacac0');
    }
    historicSash(G,e,u+w*.16,grade+.43,.09,w*.38,1.48,1,2,'#97958a',glass);
   }else{
    for(const y of [grade-.62,grade+2.17])historicSash(G,e,u,y,.051,w*.66,1.35,3,2,'#a8a99e',glass);
    midrisePart(G,e,u+w*.48,grade-.81,.06,.18,top-grade+.91,.21,'#c7c9be');
   }
  }
  if(front){
   const u=e.L*.56,y=grade+3.66,mark='#435f6e';
   const n=[e.nx,0,e.nz],center=PT(e,u,y,.281);
   for(let i=0;i<20;i++){
    const a=i*TAU/20,b=(i+1)*TAU/20,f=t=>PT(e,u+Math.cos(t)*.94,y+Math.sin(t)*.94,.28);
    tf(G,center,f(a),f(b),n,CO(mark));
   }
   midrisePart(G,e,u,y-.27,.31,3.18,.60,.12,mark);
   s._sign=sign(e,u,y+.012,.41,s.sign.i,s.sign.c,.385);
   const door=e.L*.48;
   residenceDoors(G,e,door,2.38);
   midrisePart(G,e,door,grade+2.11,.63,4.02,.22,1.33,'#6b746c');
  }
 }
 fillUp(G,[b.poly],top+.04,CO('#c9c6bd'));
 const x=-747.2,z=218.76,y=Y(x,z)+.26;
 const water=Array.from({length:28},(_,i)=>{
  const t=i*TAU/28;
  return [x+Math.cos(t)*7.55,z+Math.sin(t)*(2.80+Math.cos(t)*.46)-.49*Math.cos(t*2)];
 });
 const rim=water.map(([a,b])=>[x+(a-x)*1.08,z+(b-z)*1.17]);
 fillUp(G,[rim,water],y+.05,CO('#cfc7b6'));
 fillUp(G,[water],y,CO('#559fa9'));
 const apron=water.map(([a,b])=>[x+(a-x)*1.35,z+(b-z)*1.58]);
 for(let i=0;i<rim.length;i++){
  const j=(i+1)%rim.length;
  const [a,b]=rim[i],[c,d]=rim[j],[e,f]=apron[j],[g,h]=apron[i];
  qf(G,[a,y+.05,b],[c,y+.05,d],[e,Y(e,f)+.049,f],[g,Y(g,h)+.049,h],UP,CO('#bdb7aa'));
 }
 const shelter=eastNuecesFace([-772.1,214.34],[-765.5,214.89]);
 const shadeY=Y(-768.62,216.6);
 midrisePart(G,shelter,shelter.L/2,shadeY+2.42,-2.40,shelter.L,.19,4.85,'#929d9b');
 for(const u of [.28,shelter.L-.3])for(const depth of [-.25,-4.54])
  midrisePart(G,shelter,u,shadeY-.20,depth,.135,2.72,.135,'#777d74');
 for(const dx of [-1.1,1.1])for(const dz of [-2.4,0,2.4]){
  const px=-761+dx,pz=218.5+dz,gy=Y(px,pz);
  box(G,px,gy+.30,pz,.89,.11,1.85,CO('#dfded5'),.07);
  for(const x of [-.33,.33])for(const z of [-.62,.62])
   box(G,px+x,gy-.07,pz+z,.065,.40,.065,CO('#8b9087'),.07);
 }
 return true;
}

function zetaTauAlpha(b,s){
 const G=gOf(GA,b.cx,b.cz),edges=edgesOf(b.poly,(x,z)=>insideP(b.poly,x,z));
 const front=edges.find(e=>e.nx<-.94&&e.L>22&&e.mz>-762);
 if(!front)return false;
 const white='#eeeae0',wall='#e0dfd7',dark='#393b35',stone='#b1a694';
 const grade=Y(...b.entrance),eave=grade+7.68,L=front.L,center=L/2;
 const part=(u,y,d,w,h,depth,color)=>midrisePart(G,front,u,y,d,w,h,depth,color);
 const facade=(e,u,y,d,size,high)=>{
  midrisePart(G,e,u,y,d,size+.09,high+.12,.086,white);
  midrisePart(G,e,u,y+.066,d+.057,size,high,.057,'#626d64');
  for(const off of [-.25,.25])midrisePart(G,e,u+off*size,y+.073,d+.102,.034,high-.01,.034,'#d5d1c5');
  for(const t of [.28,.51,.75])midrisePart(G,e,u,y+high*t,d+.101,size,.041,.033,'#d5d1c5');
  for(const side of [-1,1]){
   midrisePart(G,e,u+side*(size/2+.237),y-.01,d+.071,.39,high+.10,.060,dark);
  }
 };
 for(const e of edges){
  if(e===front)continue;
  strip(G,e,yMinAlong(e)-.19,eave,1,'flat',wall,0,null,0);
  midrisePart(G,e,e.L/2,eave-.20,.037,e.L+.05,.19,.22,white);
  if(e.L<5)continue;
  const bays=Math.max(1,Math.round(e.L/3.6));
  for(let i=0;i<bays;i++)for(const y of [grade+1.05,grade+4.49])
   facade(e,(i+.5)*e.L/bays,y,.081,1.03,1.72);
 }
 strip(G,front,grade-.21,eave,1,'flat',wall,0,null,-3.11);
 for(let i=-4;i<=4;i++){
  const u=center+i*2.34;
  if(i)facade(front,u,grade+1.06,-3.04,1.02,2.15);
  facade(front,u,grade+4.57,-3.04,1.01,1.67);
 }
 fillUp(G,[b.poly],eave,CO('#726d65'));
 const cover=(ring,top,hip)=>{
  const [a,c,d,e]=ring,p=(v,y)=>[v[0],y,v[1]];
  const u=a.map((v,i)=>lerp(v,e[i],.5)),v=c.map((n,i)=>lerp(n,d[i],.5));
  const left=p(u.map((n,i)=>lerp(n,v[i],hip)),top),right=p(v.map((n,i)=>lerp(n,u[i],hip)),top);
  const A=p(a,eave),B=p(c,eave),D=p(d,eave),E=p(e,eave);
  qf(G,A,B,right,left,UP,CO('#635f5a'));qf(G,E,left,right,D,UP,CO('#706a61'));
  tf(G,A,left,E,UP,CO('#6a645b'));tf(G,B,D,right,UP,CO('#65605a'));
 };
 cover([[-287.69,-732.37],[-285.44,-761.62],[-275.89,-760.83],[-278.73,-731.91]],b.roof,.17);
 cover([[-282.45,-752.88],[-258.15,-751.05],[-259.12,-739.91],[-283.41,-741.71]],b.roof-.62,.19);
 cover([[-285.30,-776.24],[-276.10,-775.52],[-276.45,-769.43],[-285.62,-770.06]],b.roof-1.12,.25);
 const porch=grade+.53;
 part(center,porch-.25,-1.47,L+.19,.22,3.29,'#a97965');
 part(center,porch-.03,-1.47,L+.24,.105,3.4,'#c2b39e');
 part(center,eave-.53,-1.45,L+.32,.56,3.41,white);
 part(center,eave-.26,.155,L+.48,.24,.23,white);
 for(const u of [1.08,5.25,9.45,L-9.45,L-5.25,L-1.08]){
  part(u,porch,.02,.47,.16,.47,white);
  part(u,porch+.164,.02,.29,eave-porch-.82,.27,'#f3eee2');
  part(u,eave-.64,.02,.39,.19,.33,white);
 }
 for(let n=0;n<4;n++)part(center,grade+.008,.12+(3-n)*.32,3.10,.13*(n+1),.37,'#a77764');
 part(center,porch,-3.03,1.69,2.75,.13,white);
 part(center,porch+.10,-2.95,1.24,2.17,.073,dark);
 part(center,porch+2.32,-2.90,1.35,.30,.054,'#666e62');
 for(const u of [center-.70,center+.70])part(u,porch+.18,-2.88,.16,2.06,.052,'#79887d');
 const roofline=[.34,L-.34],top=eave;
 part(center,top+.69,.09,L-.53,.11,.10,white);
 part(center,top+.1,.09,L-.53,.077,.096,white);
 for(let u=roofline[0];u<roofline[1];u+=.68){
  const edge=Math.min(u+.64,roofline[1]);
  const point=(other,y)=>PT(front,other,y,.117),n=[front.nx,0,front.nz];
  qf(G,point(u,top+.14),point(edge,top+.60),point(edge,top+.66),point(u,top+.20),n,CO(white));
  qf(G,point(edge,top+.14),point(u,top+.60),point(u,top+.66),point(edge,top+.20),n,CO(white));
 }
 part(center,porch+2.85,-2.97,2.29,.14,.22,white);
 tf(G,PT(front,center-1.25,porch+3.04,-2.83),PT(front,center+1.25,porch+3.04,-2.83),
  PT(front,center,porch+3.66,-2.83),[front.nx,0,front.nz],CO(white));
 s._sign=sign(front,center,porch+3.10,.44,s.sign.i,s.sign.c,-2.79);
 part(center,eave-1.18,-1.14,.045,.70,.048,'#48463b');
 part(center,eave-1.61,-1.14,.33,.45,.31,'#4b4a42');
 part(center,eave-1.54,-.965,.24,.31,.027,'#a89a67');
 for(const [a,b] of [[1.5,center-2.2],[center+2.2,L-1.6]])for(let u=a;u<b;u+=.60){
  const [x,,z]=PT(front,u,0,.76),y=Y(x,z);
  cyl(G,x,y-.038,z,.33,.24,.37,CO(u%1>.52?'#6c7c57':'#526a46'),7);
 }
 ribbon(G,[[-305.2,-751.9],[-294.36,-748.1]],1.85,CO('#b2a898'),.059);
 return true;
}

function eastNuecesFace(a,c){
 const L=Math.hypot(c[0]-a[0],c[1]-a[1]),ux=(c[0]-a[0])/L,uz=(c[1]-a[1])/L;
 return {ax:a[0],az:a[1],ux,uz,nx:uz,nz:-ux,L,i:0,mx:(a[0]+c[0])/2,mz:(a[1]+c[1])/2};
}
function wedgewoodCondos(b,s){
 const G=gOf(GA,b.cx,b.cz),front=eastNuecesFace([-326.75,-857.05],[-328.75,-829.95]);
 const edges=edgesOf(b.poly,(x,z)=>insideP(b.poly,x,z));
 const grade=Y(-325.8,-848.1),eave=grade+11.07,garage=grade+3.06;
 const trim='#dfd7c6',panel='#b59875',dark='#394345',u0=1.15,u1=8.25;
 const wall=(e,a,c,y0,y1,d=0)=>{
  const start=PT(e,a,0,d);
  strip(G,{...e,ax:start[0],az:start[2],L:c-a},y0,y1,Math.max(1,Math.round((y1-y0)/3.3)),
   'wedgewoodBrick',null,0,()=>0,0);
 };
 const part=(u,y,d,w,h,dep,c)=>midrisePart(G,front,u,y,d,w,h,dep,c);
 for(const e of edges){
  if(e.mx>-330)continue;
  wall(e,0,e.L,yMinAlong(e)-.23,eave);
  if(e.L<4)continue;
  const count=Math.max(1,Math.round(e.L/4.1));
  for(let i=0;i<count;i++)for(const y of [grade+4.0,grade+7.43]){
   const u=(i+.5)*e.L/count;
   midrisePart(G,e,u,y,.062,1.11,1.35,.084,trim);
   midrisePart(G,e,u,y+.08,.117,.96,1.18,.048,dark);
  }
 }
 fillUp(G,[b.poly],eave,CO(b.roofColor));
 const covers=[
  [[-372.6,-859.9],[-332.3,-857.13],[-333.33,-841.96],[-373.5,-844.0]],
  [[-376.58,-852.92],[-363.7,-852.0],[-364.82,-833.3],[-377.22,-834.14]],
  [[-340.4,-853.3],[-327.0,-852.52],[-328.57,-830.3],[-341.8,-831.0]],
 ];
 for(const [a,c,d,f] of covers){
  const P=(q,y)=>[q[0],y,q[1]],m=(p,q,t)=>[lerp(p[0],q[0],t),lerp(p[1],q[1],t)];
  const hi=b.roof-1.13,left=m(m(a,f,.5),m(c,d,.5),.15),right=m(m(a,f,.5),m(c,d,.5),.85);
  const A=P(a,eave),B=P(c,eave),D=P(d,eave),F=P(f,eave),L=P(left,hi),R=P(right,hi),color=CO('#605956');
  qf(G,A,B,R,L,UP,color);qf(G,F,L,R,D,UP,color);
  tf(G,A,L,F,UP,color);tf(G,B,D,R,UP,color);
 }
 wall(front,0,front.L,garage,eave);
 wall(front,0,u0,grade-.22,garage);
 wall(front,u1,front.L,grade-.22,garage);
 part((u0+u1)/2,grade-.22,-5.25,u1-u0,garage-grade+.2,.094,'#45423b');
 part((u0+u1)/2,garage-.20,-2.52,u1-u0,.18,5.35,'#a4947b');
 for(const u of [u0+.21,u1-.22])part(u,grade-.12,-.12,.28,garage-grade+.05,.28,trim);
 const drive=(u,d)=>{const [x,,z]=PT(front,u,0,d);return[x,Y(x,z)+.055,z]};
 for(let d=-5;d<7;d++)qf(G,drive(u0,d),drive(u0,d+1),drive(u1,d+1),drive(u1,d),UP,CO('#aaa298'));
 for(const u of [2.0,11.51,20.72]){
  const w=3.88,base=garage+.28,upper=eave-.13;
  part(u,base,.48,w,upper-base,1.03,panel);
  for(let y=base+.19;y<upper;y+=.19)part(u,y,1.012,w,.023,.028,'#a58a6b');
  for(const y of [garage+.70,garage+4.12]){
   for(const v of [-1.24,0,1.24]){
    part(u+v,y,1.035,1.21,1.87,.066,trim);
    part(u+v,y+.09,1.078,1.05,1.69,.034,'#465252');
    part(u+v,y+.92,1.112,1.055,.055,.045,trim);
   }
  }
  for(const v of [-1.94,1.94])part(u+v,base,1.032,.090,upper-base,.068,trim);
  part(u,eave-.21,1.035,w+.31,.23,.22,trim);
  const a=PT(front,u-w/2-.19,eave,1.16),c=PT(front,u+w/2+.19,eave,1.16),ridge=PT(front,u,eave+1.65,1.16);
  const back=(p)=>[p[0]-front.nx*2.12,p[1],p[2]-front.nz*2.12];
  tf(G,a,c,ridge,[front.nx,0,front.nz],CO(panel));
  qf(G,a,ridge,back(ridge),back(a),UP,CO('#65605a'));
  qf(G,ridge,c,back(c),back(ridge),UP,CO('#625c56'));
 }
 const gate=12.2;
 const entryPath=PT(front,gate,0,.21);
 ribbon(G,[[entryPath[0],entryPath[2]],[-325.8,-848.1],[-318.7,-844.2]],1.58,CO('#b3aa99'),.062);
 part(gate,grade+.02,.10,1.76,2.42,.31,'#4c4942');
 for(const u of [gate-.94,gate+.94])part(u,grade,.16,.13,2.59,.18,trim);
 const a=PT(front,gate-1.12,grade+2.60,.56),c=PT(front,gate+1.12,grade+2.60,.56),tip=PT(front,gate,grade+3.35,.56);
 tf(G,a,c,tip,[front.nx,0,front.nz],CO(panel));
 part(8.67,grade-.085,5.57,2.75,1.03,.23,'#976d54');
 part(14.8,grade-.085,5.57,2.63,.83,.23,'#976d54');
 part(5.09,garage+.33,.06,3.08,.53,.13,'#cfc0a5');
 s._sign=sign(front,5.09,garage+.60,.36,s.sign.i,s.sign.c,.135);
 sign(front,8.17,garage+.30,.28,s.entryLabel.i,s.entryLabel.c,.082);
 return true;
}

function pendexterHouse(b,cottage=false){
 const G=gOf(GA,b.cx,b.cz),edges=edgesOf(b.poly,(x,z)=>insideP(b.poly,x,z));
 const stone='#a79d88',cream='#deddd2',white='#efebe0',frame='#e7e1d1',glass='#59655f',roof='#625e5c';
 const street=eastNuecesFace([-333.3,-887.2],[-332.65,-871.1]);
 const grade=cottage?Y(b.cx,b.cz):Y(-331.55,-880.7),eave=grade+(cottage?4.95:6.81);
 const windowBay=(e,u,y,d,w,h)=>{
  midrisePart(G,e,u,y,d,w+.14,h+.16,.097,frame);
  midrisePart(G,e,u,y+.08,d+.063,w,h,.055,glass);
  midrisePart(G,e,u,y+h*.53,d+.108,w,.054,.049,white);
  midrisePart(G,e,u,y-.072,d+.088,w+.22,.079,.13,white);
 };
 for(const e of edges){
  const front=!cottage&&e.nx>.82&&e.mz>-886&&e.mz<-872;
  if(front)continue;
  const base=yMinAlong(e)-.19;
  strip(G,e,base,grade+.54,1,'flat',stone,0,null,0);
  strip(G,e,grade+.50,eave,2,'upperNuecesWall',cottage?'#d7d7c8':null,0,()=>0,0);
  midrisePart(G,e,e.L/2,eave-.27,.055,e.L,.26,.28,white);
  if(e.L<3.2)continue;
  const slots=Math.max(1,Math.round(e.L/3.2));
  for(let j=0;j<slots;j++)for(const y of [grade+.98,grade+(cottage?3.3:3.82)])
   windowBay(e,(j+.5)*e.L/slots,y,.085,cottage?.74:.87,1.38);
 }
 fillUp(G,[b.poly],eave,CO(roof));
 const cap=(ring,top,hips)=>{
  const [a,c,d,f]=ring,at=(v,y)=>[v[0],y,v[1]];
  const a1=at(a,eave),b1=at(c,eave),c1=at(d,eave),d1=at(f,eave);
  const left=[(a[0]+f[0])/2,(a[1]+f[1])/2],right=[(c[0]+d[0])/2,(c[1]+d[1])/2];
  const ridge=t=>[lerp(left[0],right[0],t),top,lerp(left[1],right[1],t)];
  const p=ridge(hips),q=ridge(1-hips),color=CO(roof);
  qf(G,a1,b1,q,p,UP,color);qf(G,d1,p,q,c1,UP,CO('#6a6562'));
  tf(G,a1,p,d1,UP,CO(hips?roof:cream));tf(G,b1,c1,q,UP,CO(hips?roof:cream));
 };
 if(cottage){
  cap([[-359.35,-885.36],[-358.91,-891.12],[-351.05,-890.57],[-351.46,-885.43]],b.roof,.01);
  return true;
 }
 cap([[-349.2,-882.2],[-335,-881.2],[-335.72,-871.55],[-350.1,-872.45]],b.roof,.23);
 cap([[-347.25,-888.8],[-333.5,-887.7],[-333.85,-880.42],[-347.95,-881.27]],b.roof-.78,.16);
 for(const [cx,cz] of [[-343.6,-878.3],[-339.35,-883.18]]){
  box(G,cx,b.roof-1.45,cz,.62,2.15,.52,CO('#956a59'));
  box(G,cx,b.roof+.65,cz,.77,.13,.66,CO('#6f6155'));
 }
 const U=street.L,a=4.07,c=10.44,center=(a+c)/2;
 const part=(u,y,d,w,h,dep,color)=>midrisePart(G,street,u,y,d,w,h,dep,color);
 strip(G,street,grade+.45,eave,2,'upperNuecesWall',null,0,()=>0,-.04);
 strip(G,street,grade-.2,grade+.46,1,'flat',stone,0,null,0,-.04);
 part(U/2,eave-.22,.075,U+.23,.29,.23,white);
 const ground=grade+.53,balcony=grade+3.64,deckDepth=1.82;
 for(const y of [ground,balcony]){
  part(center,y-.17,deckDepth/2,c-a+.18,.18,deckDepth+.12,'#aea38f');
  part(center,y-.12,deckDepth+.015,c-a+.20,.15,.20,white);
  for(const u of [a+.23,a+.48,c-.47,c-.20]){
   part(u,y,deckDepth,.127,2.78,.14,white);
   part(u,y,deckDepth,.19,.092,.24,cream);
  }
 }
 part(center,balcony+2.72,deckDepth/2,c-a+.28,.23,deckDepth+.23,white);
 for(let u=a+.1;u<c;u+=.24)part(u,balcony+2.63,deckDepth+.05,.073,.13,.12,cream);
 const railing=(lo,hi,y,d)=>{
  part((lo+hi)/2,y+.85,d,hi-lo,.073,.075,white);
  part((lo+hi)/2,y+.11,d,hi-lo,.061,.068,white);
  for(let u=lo+.09;u<hi;u+=.20)part(u,y+.15,d,.048,.70,.056,white);
 };
 railing(a,c,balcony,deckDepth+.01);
 railing(a,center-.91,ground,deckDepth+.01);
 railing(center+.91,c,ground,deckDepth+.01);
 for(let j=0;j<4;j++)part(center,grade+.005,deckDepth+.19+j*.27,1.93,.52-j*.13,.29,'#ada292');
 for(const u of [center-1.02,center+1.02])part(u,grade,deckDepth+.48,.19,.63,1.07,'#967360');
 part(center,ground,.063,1.82,2.42,.21,white);
 part(center,ground+.074,.182,1.58,2.22,.09,'#414641');
 part(center,ground+1.87,.243,1.53,.39,.055,glass);
 part(center,ground+.13,.233,.065,1.71,.064,white);
 for(const u of [center-1.91,center+1.91])windowBay(street,u,ground+.35,.097,.66,1.59);
 for(const u of [center-1.41,center-.47,center+.47,center+1.41])windowBay(street,u,balcony+.30,.12,.78,1.79);
 for(const [u,w] of [[2.12,3.4],[12.69,3.75]]){
  part(u,ground,.18,w,eave-ground,.43,cream);
  for(const q of [-w*.25,w*.25])windowBay(street,u+q,ground+.43,.43,.69,1.57);
  windowBay(street,u,balcony+.40,.49,1.16,1.72);
  const A=PT(street,u-w/2-.25,eave-.19,.52),B=PT(street,u+w/2+.25,eave-.19,.52),T=PT(street,u,eave+1.73,.52);
  tf(G,A,B,T,[street.nx,0,street.nz],CO(white));
  const back=p=>[p[0]-street.nx*2.71,p[1],p[2]-street.nz*2.71];
  qf(G,A,T,back(T),back(A),UP,CO(roof));qf(G,T,B,back(B),back(T),UP,CO(roof));
 }
 part(12.74,ground-.17,.97,5.25,.18,1.92,'#a69b87');
 part(12.74,ground+2.69,.99,5.41,.25,2.07,white);
 for(const u of [10.4,12.07,14.77])part(u,ground,1.89,.15,2.74,.16,white);
 railing(10.65,15.31,ground,1.9);
 ribbon(G,[[-329.55,-880.4],[-316.4,-877.3]],1.62,CO('#aaa291'),.047);
 return true;
}

function upperNuecesApartments(b,s){
 const G=gOf(GA,b.cx,b.cz),carrells=s.k==='carrells',variant=carrells?0:1;
 const edges=edgesOf(b.poly,(x,z)=>insideP(b.poly,x,z));
 const front=edges.find(e=>e.nx>.94&&e.L>(carrells?12:8)&&e.L<16);
 if(!front)return false;
 const [x,,z]=PT(front,front.L*.5,0,.5),grade=Y(x,z),parkingTop=grade+(carrells?2.89:3.06);
 const eave=carrells?b.roof:b.roof-2.55,L=front.L,trim=carrells?'#d4cec0':'#d3cbb8';
 const wall=(e,a,c,y0,y1,d=0)=>{
  const start=PT(e,a,0,d);
  strip(G,{...e,ax:start[0],az:start[2],L:c-a},y0,y1,Math.max(1,Math.round((y1-y0)/3.15)),
   'upperNuecesWall',null,0,()=>variant,0);
 };
 const part=(u,y,d,w,h,dep,c)=>midrisePart(G,front,u,y,d,w,h,dep,c);
 const windowBay=(e,u,y,d,w,h)=>{
  midrisePart(G,e,u,y,d,w+.1,h+.11,.086,trim);
  midrisePart(G,e,u,y+.065,d+.059,w,h,.05,'#515958');
  midrisePart(G,e,u,y+h*.54,d+.092,w,.045,.05,trim);
 };
 for(const e of edges){
  if(e===front)continue;
  const end=e.nx>.94;
  wall(e,0,e.L,yMinAlong(e)-.28,end&&!carrells?b.roof-.6:eave);
  if(e.L<16)continue;
  const count=Math.round(e.L/5.3);
  for(let i=0;i<count;i++)for(const y of [parkingTop+.91,parkingTop+4.04])
   windowBay(e,(i+.53)*e.L/count,y,.094,carrells?1.58:1.03,1.34);
 }
 if(carrells)fillUp(G,[b.poly],b.roof,CO(b.roofColor));
 else{
  fillUp(G,[b.poly],eave,CO(b.roofColor));
  const sections=[
   [[-365.3,-935.32],[-325.0,-932.33],[-331.0,-929.2],[-364.54,-931.69]],
   [[-364.54,-931.69],[-331.0,-929.2],[-331.35,-922.7],[-362.93,-925.03]],
  ];
  for(const [i,section] of sections.entries()){
   const elevations=i===0?[eave,eave,b.roof,b.roof]:[b.roof,b.roof,eave,eave];
   const points=section.map(([x,z],j)=>[x,elevations[j],z]);
   qf(G,...points,UP,CO(b.roofColor));
  }
 }

 const a=carrells?1.23:.26,c=L-(carrells?1.02:.32),center=(a+c)/2;
 wall(front,0,a,grade-.18,parkingTop);
 wall(front,c,L,grade-.18,parkingTop);
 const back=carrells?-5.3:-6.15;
 qf(G,PT(front,a,grade-.24,back),PT(front,a,parkingTop,back),PT(front,c,parkingTop,back),
  PT(front,c,grade-.24,back),[front.nx,0,front.nz],CO('#514b42'));
 part(center,parkingTop-.21,-2.39,c-a,.23,4.9,'#a29b8d');
 for(const u of [a+.12,c-.12])part(u,grade-.12,-.15,.3,parkingTop-grade+.1,.36,trim);
 const paveColor=CO(carrells?'#aaa497':'#827f76'),out=carrells?5:9.1;
 const point=(s,offset)=>{const [x,,z]=PT(front,s,0,offset);return[x,Y(x,z)+.053,z]};
 for(let d=-4.8;d<out;d+=.8)for(let u=a;u<c;u+=.8){
  const u1=Math.min(u+.8,c),d1=Math.min(d+.8,out);
  qf(G,point(u,d),point(u,d1),point(u1,d1),point(u1,d),UP,paveColor);
 }

 if(carrells){
  wall(front,0,L,parkingTop,eave,-.82);
  part(L/2,eave-.18,.12,L+.42,.17,2.04,'#d8d6cd');
  qf(G,PT(front,-.12,eave+.015,1.12),PT(front,L+.12,eave+.015,1.12),
   PT(front,L+.12,eave+.015,-.94),PT(front,-.12,eave+.015,-.94),UP,CO('#c0bbb9'));
  part(L/2,eave-.47,.92,L+.24,.47,.21,'#d8d6cd');
  for(const y of [parkingTop,parkingTop+3.10]){
   part(L/2,y,.06,L+.11,.16,1.76,trim);
   midriseRail(G,front,.08,L-.10,y+.15,.91);
   for(const u of [2.25,5.49,9.05,L-1.68]){
    part(u,y+.18,-.73,.84,2.09,.077,'#8c8a81');
    windowBay(front,u-.93,y+.96,-.72,1.13,1.09);
   }
  }
  for(let floor=0;floor<2;floor++){
   const y0=floor?parkingTop+.14:grade+.03,y1=floor?parkingTop+3.12:parkingTop+.14;
   const steps=15,length=4.15,start=L-5.25,end=start+length;
   for(let step=0;step<steps;step++){
    const t=step/steps,u=start+t*length,y=lerp(y0,y1,t);
    part(u,y,1.28,length/steps+.025,.073,.77,'#494b49');
    if(step%4===0)part(u,y,1.66,.034,.92,.046,'#4f5350');
   }
   const rail=CO('#434745');
   qf(G,PT(front,start,y0+.87,1.66),PT(front,end,y1+.87,1.66),
    PT(front,end,y1+.92,1.66),PT(front,start,y0+.92,1.66),[front.nx,0,front.nz],rail);
   for(const d of [.91,1.65])qf(G,PT(front,start,y0-.13,d),PT(front,end,y1-.13,d),
    PT(front,end,y1,d),PT(front,start,y0,d),[front.nx,0,front.nz],rail);
  }
  part(L*.52,eave-1.47,.025,3.45,.76,.084,'#e9e6dc');
  s._sign=sign(front,L*.52,eave-1.10,.46,s.sign.i,s.sign.c,.081);
  sign(front,center,parkingTop-.07,.22,s.entryLabel.i,s.entryLabel.c,.09);
 }else{
  wall(front,0,L,parkingTop,b.roof-.80);
  for(const d of [-1.8,-3.6,-5.33])part(a+.45,grade-.12,d,.27,parkingTop-grade,.26,trim);
  const tower=edges.find(e=>e.nx>.94&&e.L<4&&e.mz<-931);
  if(tower){
   windowBay(tower,tower.L*.52,parkingTop+2.96,.09,.90,2.06);
   sign(tower,tower.L*.52,parkingTop+1.54,.65,s.entryLabel.i,s.entryLabel.c,.08);
  }
  for(const u of [L*.18,L*.47,L*.74])for(const y of [parkingTop+2.23,parkingTop+5.53])
   windowBay(front,u,y,.13,.83,1.55);
  part(L*.49,parkingTop+.35,.055,3.5,.97,.112,'#263641');
  s._sign=sign(front,L*.49,parkingTop+.84,.43,s.sign.i,s.sign.c,.128);
 }
 return true;
}

function dosRios(b,s){
 const G=gOf(GA,b.cx,b.cz),edges=edgesOf(b.poly,(x,z)=>insideP(b.poly,x,z));
 const front=edges.find(e=>e.nx>.96&&e.mz>-951&&e.L>10);
 if(!front)return false;
 const stone='#d5cfc1',wood='#8d624b',shadow='#55504a',roof=b.roof;
 const [px,,pz]=PT(front,front.L/2,0,.5),grade=Y(px,pz);
 const eave=grade+10.2,parkingTop=grade+3.10;
 const paving=[[-325.1,-951.2],[-317.7,-951.8],[-312.7,-950.0],
               [-314.3,-943.5],[-325.9,-942.65]];
 const pavePoint=(x,z)=>[x,Y(x,z)+.065,z],concrete=CO('#aaa598');
 for(let x=-326;x<-312;x++)for(let z=-952;z<-942;z++){
  if(!insideP(paving,x+.5,z+.5))continue;
  qf(G,pavePoint(x,z),pavePoint(x,z+1),pavePoint(x+1,z+1),pavePoint(x+1,z),UP,concrete);
 }
 const wall=(e,u0,u1,y0,y1,offset=0)=>{
  const a=PT(e,u0,y0,offset),c=PT(e,u1,y0,offset),width=u1-u0;
  strip(G,{...e,ax:a[0],az:a[2],L:width,mx:(a[0]+c[0])/2,mz:(a[2]+c[2])/2},
   y0,y1,Math.max(1,Math.round((y1-y0)/3.25)),'dosRiosStone',null,0,()=>0,0);
 };
 for(const e of edges){
  if(e!==front)wall(e,0,e.L,yMinAlong(e)-.24,eave);
  midrisePart(G,e,e.L/2,eave-.07,.02,e.L,.12,.18,wood);
 }
 const upper=[[-359.45,-965.65],[-327.48,-963.04],[-328.75,-942.74],[-365.60,-945.74],[-364.64,-958.35],[-360.42,-957.98]];
 const roofColor=CO(b.roofColor||'#615c5c');
 for(const e of edgesOf(upper,(x,z)=>insideP(upper,x,z)))wall(e,0,e.L,eave,roof);
 fillUp(G,[b.poly],eave,roofColor);
 fillUp(G,[upper],roof,roofColor);
 for(const [x,z] of [[-336.6,-952.5],[-343.3,-954.15],[-353.2,-951.7]]){
  for(let j=0;j<5;j++)box(G,x-j*1.08,roof,z-j*.09,.68,.27,.51,CO('#555554'));
 }

 const bay=[.65,3.15],south=front.L-.42;
 wall(front,0,bay[0],parkingTop,eave);
 wall(front,bay[1],front.L,parkingTop,eave);
 wall(front,bay[0],bay[1],parkingTop,eave,-1.54);
 const balcony=(offset,y)=>PT(front,offset,y,-1.54);
 for(const y of [parkingTop+.28,parkingTop+3.48]){
  const center=(bay[0]+bay[1])/2;
  midrisePart(G,front,center,y,-.73,bay[1]-bay[0],.19,1.5,wood);
  midriseRail(G,front,bay[0]+.05,bay[1]-.05,y+.16,-.09);
  midrisePart(G,front,center,y+.19,-1.45,1.42,2.17,.105,'#404c4c');
  midrisePart(G,front,center,y+.23,-1.38,.058,2.09,.031,'#c0c1b4');
 }
 for(const [u,n] of [[bay[0],-1],[bay[1],1]]){
  qf(G,PT(front,u,parkingTop,0),PT(front,u,eave,0),balcony(u,eave),balcony(u,parkingTop),
   [-n*front.ux,0,-n*front.uz],CO('#ada79a'));
 }

 // Keep the exterior recess visible behind the slab edge and columns.
 wall(front,0,bay[0],grade-.2,parkingTop);
 wall(front,south,front.L,grade-.2,parkingTop);
 wall(front,bay[0],south,grade-.25,parkingTop,-4.05);
 const u=(south+bay[0])/2;
 midrisePart(G,front,u,parkingTop-.19,-1.96,south-bay[0],.22,4.04,'#a39987');
 for(const x of [bay[0]+.21,south-.27]){
  const p=PT(front,x,grade,-.31);
  cyl(G,p[0],grade-.08,p[2],.22,.21,parkingTop-grade,CO(stone),10);
 }
 for(const x of [u-1.6,u+1.25]){
  midrisePart(G,front,x,grade+.12,-3.91,2.38,1.9,.075,shadow);
 }
 const place=front.L*.68,signY=grade+6.34;
 const oval=Array.from({length:32},(_,i)=>{const t=i/32*TAU;return PT(front,place+1.56*Math.cos(t),signY+.73*Math.sin(t),.028)});
 for(let i=0;i<oval.length;i++)tf(G,PT(front,place,signY,.028),oval[i],oval[(i+1)%oval.length],[front.nx,0,front.nz],CO('#557280'));
 s._sign=sign(front,place,signY-.085,.64,s.sign.i,s.sign.c,.04);
 sign(front,place,signY+.37,.22,s.entryLabel.i,s.entryLabel.c,.04);
 return true;
}

function taosCoop(b,s){
 const G=gOf(GA,b.cx,b.cz),wall='#c5b695',red='#ab343f',under='#d8c8b2',roof='#848481';
 const edges=r=>edgesOf(r,(x,z)=>insideP(r,x,z));
 const ground=edges(b.poly),front=ground.find(e=>e.nx>.97&&e.L>25);
 const part=(e,u,y,d,w,h,q,color)=>midrisePart(G,e,u,y,d,w,h,q,color);
 for(const e of ground)strip(G,e,yMinAlong(e)-.20,b.roof,1,'taos',null,0,()=>e===front?3:1,0);
 fillUp(G,[b.poly],b.roof,CO(roof));
 for(const [i,tier] of b.tiers.entries())for(const rings of tier.s){
  for(const e of edges(rings[0])){
   const street=e.nx>.95;
   const endWall=street&&(e.mz< -626||e.L>12);
   strip(G,e,tier.y0,tier.y1,i===0?2:1,'taos',null,0,j=>endWall&&j%3!==1?0:street?2:1,0);
   if(i===2)part(e,e.L/2,tier.y1-.035,.018,e.L,.20,.19,'#aba998');
  }
  fillUp(G,rings,tier.y1,CO(roof));
 }
 // The fourth-floor sun deck is above the shorter north wing.
 const terrace=[[-200.5,-641.1],[-183.77,-640.40],[-184.25,-634.03],[-201.05,-635.22]];
 const deckY=b.tiers[0].y1;
 fillUp(G,[terrace],deckY+.021,CO('#a29a86'));
 const terraceSides=edges(terrace);
 for(const e of terraceSides)if(e.nx>-.83)midriseRail(G,e,0,e.L,deckY+.04,-.15);
 for(const [x,z] of [[-198.7,-639.8],[-194.1,-639.4],[-188.7,-639.0]]){
  box(G,x,deckY+.04,z,1.86,.45,.76,CO('#777063'),.08);
  box(G,x,deckY+.46,z,1.75,.24,.66,CO('#6b7757'),.08);
 }
 for(const [x,z] of [[-196.6,-636.62],[-190.8,-636.25]]){
  box(G,x,deckY+.04,z,.09,.76,.09,CO('#534f4b'));
  box(G,x,deckY+.76,z,1.52,.095,.76,CO('#9c8b6d'),.08);
  for(const offset of [-.64,.64])box(G,x,deckY+.41,z+offset,1.57,.10,.24,CO('#8d816a'),.08);
 }

 if(front){
  const u=clamp((-625-front.az)/front.uz,2,front.L-2),[x,,z]=PT(front,u,0,.64),grade=Y(x,z);
  const a=2.2,c=front.L-4.0,mid=(a+c)/2;
  qf(G,PT(front,a,grade+4.07,.08),PT(front,c,grade+4.07,.08),
    PT(front,c,grade+2.91,1.65),PT(front,a,grade+2.91,1.65),UP,CO(red));
  qf(G,PT(front,a,grade+2.91,1.65),PT(front,c,grade+2.91,1.65),
    PT(front,c,grade+4.07,.08),PT(front,a,grade+4.07,.08),[0,-1,0],CO(under));
  part(front,mid,grade+2.68,1.65,c-a,.24,.080,'#a73845');
  for(const offset of [-7.25,-3.45,1.40,6.20]){
   const q=u+offset;
   part(front,q,grade,.10,1.05,3.12,.26,wall);
   part(front,q,grade+2.13,.31,.14,.27,.15,'#424a43');
  }
  part(front,u,grade,.15,1.64,2.66,.12,'#564338');
  part(front,u,grade+.15,.252,1.42,2.18,.10,'#3b4b49');
  part(front,u,grade+.15,.32,.048,2.18,.056,'#b3a18b');
  const glass=u-5.36;
  part(front,glass,grade+.57,.155,3.44,1.79,.08,'#4a5c60');
  for(const off of [-1.68,-.57,.57,1.68])part(front,glass+off,grade+.55,.24,.074,1.85,.07,'#81715d');
  part(front,u-8.98,grade+.75,.15,.92,1.41,.18,'#9e443a');
  s._sign=sign(front,mid,grade+2.805,.17,s.sign.i,s.sign.c,1.697);
  sign(front,u-8.98,grade+.93,.24,s.entryLabel.i,s.entryLabel.c,.255);
 }
 return true;
}

function pearl21(b,s){
 const G=gOf(GA,b.cx,b.cz),outer=b.poly,[main,west]=b.tiers,roof=b.roof;
 const E=edgesOf(outer,(x,z)=>insideP(outer,x,z));
 const mainRoof=main.y1,palette=[3,4,2,4,2,3,4,2,3,4];
 const part=(e,u,y,d,w,h,q,color)=>midrisePart(G,e,u,y,d,w,h,q,color);
 const frontage=E.find(e=>e.nz<-.96&&e.L>62);
 for(const e of E){
  const grade=yMinAlong(e)-.25,fr=e===frontage;
  strip(G,e,grade,b.mid+2.5,1,'pearl21',null,0,()=>0,0);
  strip(G,e,b.mid+2.5,roof,3,'pearl21',null,0,j=>fr&&j%7===1?0:1,0);
  part(e,e.L/2,b.mid+2.48,.09,e.L,.20,.18,'#a7a59a');
 }
 fillUp(G,[outer],roof,CO('#bab8ae'));
 for(const tier of [main,west])for(const rings of tier.s){
  const outline=rings[0],solid=(x,z)=>insideP(outline,x,z);
  for(const e of edgesOf(outline,solid)){
   const side=e.nz<-.96&&e.L>61;
   strip(G,e,tier.y0,tier.y1,2,'pearl21',null,0,(j,n)=>side?palette[Math.min(9,Math.floor(j*10/n))]:j%4===2?4:2,0);
   part(e,e.L/2,tier.y1-.2,.052,e.L,.20,.19,'#6a706b');
  }
  fillUp(G,[outline],tier.y1,CO('#c4c3b8'));
 }
 for(const [x,z,w,d,h] of [[-767.5,155.6,7.6,5.5,2.31],[-752.2,156.4,9.1,5.8,2.67],
  [-734.6,157.8,13.6,6.3,2.92],[-714.1,160,12.8,5.8,2.50],[-703.4,161.7,6.3,5.7,2.42],
  [-762.6,164,8.5,3.3,2.54],[-744.2,165.2,8.4,3.9,2.60],[-725.4,167.1,9.4,4.03,2.50],
  [-769.8,186.1,8.7,7.34,1.80],[-758.3,187.6,7.3,6.0,2.40]]){
  box(G,x,mainRoof,z,w,h,d,CO('#a7a79c'),.08);
  box(G,x,mainRoof+h,z,w+.24,.115,d+.19,CO('#cfcdc3'),.08);
 }
 if(frontage){
  const atX=x=>clamp((x-frontage.ax)/frontage.ux,2,frontage.L-2);
  for(const x of [-769.5,-754.1,-738.4,-724.4,-708.8]){
   const u=atX(x),width=2.92;
   part(frontage,u,b.mid+3.0,-.064,width,mainRoof-b.mid-3.28,.29,'#a24e32');
   for(let i=0;i<4;i++){
    const y=b.mid+3.04+i*3.14;
    part(frontage,u,y,.45,width+.17,.19,1.12,'#858a86');
    part(frontage,u,y+.21,.98,width+.11,.39,.09,'#888f8c');
    midriseRail(G,frontage,u-width/2,u+width/2,y+.25,1.02);
   }
   part(frontage,u,mainRoof-.53,.6,width+.48,.14,1.61,'#575b54');
   for(const offset of [-1.26,0,1.26])part(frontage,u+offset,mainRoof-.61,.86,.055,.095,1.2,'#3e4542');
  }
  const u=atX(-775.55),[x,,z]=PT(frontage,u,0,.85),grade=Y(x,z);
  part(frontage,u,grade,.045,3.54,mainRoof-grade,.10,'#3d4442');
  part(frontage,u,grade+3.18,.115,2.16,mainRoof-grade-3.36,.055,'#4f7988');
  for(let f=0;f<5;f++)part(frontage,u,grade+3.25+f*2.33,.162,2.2,.059,.035,'#b1b7ae');
  part(frontage,u,grade+3.25,.15,.064,mainRoof-grade-3.44,.027,'#b1b7ae');
  part(frontage,u,grade,.096,2.45,2.79,.14,'#35494e');
  part(frontage,u+2.82,grade+1.93,.18,1.99,.40,.09,'#e3dac6');
  s._sign=sign(frontage,u+2.82,grade+2.13,.28,s.sign.i,s.sign.c,.237);
 }
 return true;
}

function universityPresbyterian(b){
 const G=gOf(GA,b.cx,b.cz),E=edgesOf(b.poly,(x,z)=>insideP(b.poly,x,z));
 const south=E.find(e=>e.nz>.96&&e.L>25);
 const arcade=E.find(e=>e.nz<-.94&&e.L>21&&e.mx<-307);
 const eave=e=>e.mz>75?45.96:43.89;
 for(const e of E)strip(G,e,yMinAlong(e)-.35,eave(e),3,'upcBrick',null,0,()=>0,0);
 const tile=CO('#884b38'),trim=CO('#a78b6e');
 const roof=(a,b,c,d,eave,ridge)=>{
  const at=(p,y)=>[p[0],y,p[1]],A=at(a,eave),B=at(b,eave),C=at(c,eave),D=at(d,eave);
  const P=[(a[0]+d[0])/2,ridge,(a[1]+d[1])/2],Q=[(b[0]+c[0])/2,ridge,(b[1]+c[1])/2];
  const face=(a,b,p,q)=>{
   const n=new T.Vector3().fromArray(b).sub(new T.Vector3().fromArray(a))
    .cross(new T.Vector3().fromArray(p).sub(new T.Vector3().fromArray(a))).normalize();
   if(n.y<0)n.negate();
   qf(G,a,b,q,p,n.toArray(),tile);
   const underside=p=>[p[0],p[1]-.085,p[2]];
   qf(G,underside(a),underside(b),underside(q),underside(p),n.clone().negate().toArray(),CO('#79604b'));
   qf(G,a,b,underside(b),underside(a),[n.x,0,n.z],CO('#6d5140'));
   const length=Math.hypot(b[0]-a[0],b[2]-a[2]);
   const at=(x,y,t)=>[lerp(x[0],y[0],t),lerp(x[1],y[1],t)+.026,lerp(x[2],y[2],t)];
   for(let u=.14;u<length;u+=.28){
    const t=u/length,end=Math.min(t+.052/length,1);
    qf(G,at(a,b,t),at(a,b,end),at(p,q,end),at(p,q,t),n.toArray(),CO('#723e32'));
   }
  };
  face(A,B,P,Q);face(D,C,P,Q);
  const end=(a,p,c)=>{const ux=c[0]-a[0],uz=c[2]-a[2],l=Math.hypot(ux,uz);
   tf(G,a,p,c,[uz/l,0,-ux/l],trim)};
  end(A,P,D);end(C,Q,B);
 };
 roof([-325.4,77.2],[-288.8,79.5],[-290.25,100.2],[-327,97.7],45.95,50.60);
 roof([-319.6,29.12],[-284.34,31.91],[-285.52,47.30],[-320.83,45.10],43.89,47.35);
 roof([-304.07,46.0],[-307.3,85.7],[-287.5,87.1],[-285.1,47.6],43.89,49.1);
 const arched=(e,u,y,w,spring,d,palette,frameWidth=.12)=>{
  const n=[e.nx,0,e.nz],R=w/2,point=(r,t)=>PT(e,u+r*Math.cos(t),y+spring+r*Math.sin(t),d);
  const half=PT(e,u,y+spring,d),trim=CO('#b8a084');
  qf(G,PT(e,u-R,y,d),PT(e,u-R,y+spring,d),PT(e,u+R,y+spring,d),PT(e,u+R,y,d),n,CO(palette[0]));
  for(let i=0;i<16;i++){
   const a=i*Math.PI/16,c=(i+1)*Math.PI/16;
   tf(G,half,point(R,a),point(R,c),n,CO(palette[i%palette.length]));
   qf(G,point(R,a),point(R,c),point(R+frameWidth,c),point(R+frameWidth,a),n,trim);
  }
  for(const side of [-1,1])midrisePart(G,e,u+side*(R+.03),y,d,.083,spring,.07,'#c1a890');
  midrisePart(G,e,u,y+spring*.60,d+.045,w,.056,.048,'#5b6057');
 };
 if(south){
  for(const x of [-314,-308.8,-303.25,-297.8,-292.7]){
   const u=(x-south.ax)/south.ux,grade=Y(x,south.az+south.uz*u);
   arched(south,u,grade+2.11,1.33,4.62,.11,['#48595c','#587177']);
  }
  const u=(-321.55-south.ax)/south.ux,[x,,z]=PT(south,u,0,3.84),grade=Y(x,z),doorY=grade+1.23;
  const n=[south.nx,0,south.nz],at=(u0,y,d)=>PT(south,u+u0,y,d);
  midrisePart(G,south,u,grade,1.87,5.84,4.41,3.74,'#a18162');
  for(let i=0;i<7;i++)midrisePart(G,south,u,grade,3.75+i*.245,4.1,(7-i)*.176,.27,'#a99a81');
  const a=at(-3.02,grade+4.38,3.80),c=at(3.02,grade+4.38,3.80),p=at(0,grade+6.19,3.80);
  tf(G,a,c,p,n,CO('#a98a69'));
  qf(G,a,p,at(0,grade+6.19,-.12),at(-3.02,grade+4.38,-.12),UP,tile);
  qf(G,p,c,at(3.02,grade+4.38,-.12),at(0,grade+6.19,-.12),UP,tile);
  arched(south,u,doorY,2.20,2.11,3.77,['#2e606f','#437c64','#d9b465','#3f8b9c','#547b4f'],.25);
  midrisePart(G,south,u,doorY,3.83,.075,3.20,.046,'#e4d3b8');
  for(const side of [-1,1])midrisePart(G,south,u+side*2.25,grade,4.05,.53,1.30,1.27,'#a99272');
 }
 if(arcade){
  const grade=yMinAlong(arcade)+.22,span=arcade.L*.93,count=5,w=span/count,off=(arcade.L-span)/2;
  midrisePart(G,arcade,arcade.L/2,grade-.12,1.80,span,.32,3.58,'#987c62');
  midrisePart(G,arcade,arcade.L/2,grade+3.71,1.78,span+.28,.19,3.78,'#8d5341');
  for(const u of [arcade.L*.2,arcade.L*.49,arcade.L*.78]){
   midrisePart(G,arcade,u,grade+4.43,.073,1.91,1.58,.095,'#cebda4');
   midrisePart(G,arcade,u,grade+4.50,.129,1.74,1.43,.031,'#546c73');
   midrisePart(G,arcade,u,grade+4.50,.151,.068,1.43,.032,'#d6c8ae');
   midrisePart(G,arcade,u,grade+5.19,.152,1.74,.046,.032,'#d6c8ae');
  }
  for(let i=0;i<=count;i++)midrisePart(G,arcade,off+i*w,grade,3.34,.47,3.81,.52,'#b49a77');
  for(let i=0;i<count;i++){
   const u=off+(i+.5)*w,R=(w-.48)/2,spring=grade+1.97,n=[arcade.nx,0,arcade.nz];
   const p=(r,t)=>PT(arcade,u+r*Math.cos(t),spring+r*.73*Math.sin(t),3.59);
   for(let j=0;j<14;j++){
    const a=j*Math.PI/14,c=(j+1)*Math.PI/14,A=p(R,a),B=p(R,c);
    qf(G,A,B,[B[0],grade+3.9,B[2]],[A[0],grade+3.9,A[2]],n,CO('#ad8f6d'));
    qf(G,A,B,p(R+.15,c),p(R+.15,a),n,CO('#c0a280'));
   }
   midrisePart(G,arcade,u,grade+.04,.071,1.46,2.42,.11,'#37403a');
   midrisePart(G,arcade,u,grade+.83,.137,1.24,1,.040,'#536370');
  }
  for(let i=0;i<4;i++)midrisePart(G,arcade,arcade.L*.65,grade-.49,3.45+i*.25,6.05,.49-i*.111,.32,'#94775c');
  for(const u of [arcade.L*.53,arcade.L*.77])
   midrisePart(G,arcade,u,grade+.13,3.34,.055,.81,.056,'#92968a');
 }
 return true;
}

function universityPresbyterianGarden(b){
 const G=gOf(GA,b.cx,b.cz),sorted=[...b.poly].sort((a,c)=>a[1]-c[1]);
 const north=sorted.slice(0,2).sort((a,c)=>a[0]-c[0]),south=sorted.slice(2).sort((a,c)=>a[0]-c[0]);
 const at=(side,t)=>north[side].map((v,k)=>lerp(v,south[side][k],t));
 const grade=Y(-293.5,21.8),tile=b.roofColor,brick='#a88969',rail='#dad1b8';
 for(const [a,c,eave,rise,form] of [[0,.24,grade+2.44,1.24,'hip'],[.43,1,b.roof-1.64,1.64,'side']]){
  const ring=[at(0,a),at(1,a),at(1,c),at(0,c)],edges=edgesOf(ring,(x,z)=>insideP(ring,x,z));
  for(const e of edges){
   strip(G,e,yMinAlong(e)-.22,eave,1,'upcBrick',null,0,undefined,0);
   midrisePart(G,e,e.L/2,eave-.14,.045,e.L+.04,.17,.18,'#7e6552');
  }
  surveyedRoof(G,ring,edges[1],eave,eave+rise,form,tile,brick);
 }
 const screen=edgesOf(b.poly,(x,z)=>insideP(b.poly,x,z)).find(e=>e.nx>.85);
 if(screen){
  const middle=facadeSpan(screen,screen.L*.25,screen.L*.43);
  strip(G,middle,yMinAlong(middle)-.14,grade+1.69,1,'upcBrick',null,0,undefined,0);
 }
 // The 2012 garden has low curved brick walls and pale guardrails on its terrace.
 const edge=[[-315.75,4.54],[-312.75,5.03],[-309.73,5.11],[-306.26,4.90],[-303.91,5.35],
  [-301.25,6.68],[-298.86,6.87],[-295.80,6.79],[-290.50,7.33]];
 for(let i=1;i+1<edge.length;i++){
  const [a,c]=[edge[i],edge[i+1]],L=Math.hypot(c[0]-a[0],c[1]-a[1]),ux=(c[0]-a[0])/L,uz=(c[1]-a[1])/L;
  const e={ax:a[0],az:a[1],mx:(a[0]+c[0])/2,mz:(a[1]+c[1])/2,ux,uz,nx:-uz,nz:ux,L};
  const base=yMinAlong(e)-.09,top=Y(e.mx,e.mz)+1.30;
  addSeg(a,c);
  for(const d of [-.17,.17])strip(G,e,base,top,1,'upcBrick',null,0,undefined,d);
  midrisePart(G,e,L/2,top-.055,0,L+.025,.09,.43,'#bda084');
 }
 const walk=[[-313.4,25.4],[-310.44,23.1],[-306.8,22.47],[-303.6,22.49],[-300.31,23.51],[-298.38,25.72],[-297.79,28.55]];
 for(let i=0;i+1<walk.length;i++){
  const [a,c]=[walk[i],walk[i+1]],dx=c[0]-a[0],dz=c[1]-a[1],L=Math.hypot(dx,dz),ux=dx/L,uz=dz/L;
  const e={ax:a[0],az:a[1],ux,uz,nx:-uz,nz:ux,L};
  const y=Y((a[0]+c[0])/2,(a[1]+c[1])/2)+.42;
  midrisePart(G,e,L/2,y-.21,0,L+.05,.24,1.65,'#bcb09c');
  midriseRail(G,e,.01,L,y,-.76,rail);
 }
 return true;
}

function towerSlab(G,ring,bottom,top,stories,material,roof,select=()=>0){
 const edges=edgesOf(ring,(x,z)=>insideP(ring,x,z));
 for(const e of edges)strip(G,e,bottom,top,stories,material,'#ffffff',0,select,0);
 fillUp(G,[ring],top,CO(roof));
 return edges;
}

function facadeSpan(e,from,to){
 const [ax,,az]=PT(e,from,0,0),[mx,,mz]=PT(e,(from+to)/2,0,0);
 return {...e,ax,az,mx,mz,L:to-from};
}

function towerStorey(G,e,from,to,bottom,top,style,tint,offset){
 if(to-from<.25)return;
 strip(G,facadeSpan(e,from,to),bottom,top,1,style,tint,0,()=>0,offset);
}

function rioProperties(b,s){
 const G=gOf(GA,b.cx,b.cz),ring=b.poly,edges=edgesOf(ring,(x,z)=>insideP(ring,x,z));
 const sandpiper=s.k==='sandpiper',chapter=s.k==='chiOmega';
 const facing=sandpiper?1:-1;
 const front=edges.filter(e=>e.nx*facing>.83&&e.L>5).sort((a,b)=>b.L-a.L)[0];
 if(!front)return false;
 const cladding=chapter?'#f3ead7':sandpiper?'#b8b6b0':'#829298';
 const material=chapter?'upcBrick':sandpiper?'saladoLaps':'flat';
 const roof=b.roof;
 for(const e of edges){
  const grade=yMinAlong(e),height=sandpiper?b.mid+2.90:grade-.17;
  strip(G,e,height,roof,2,material,cladding,0,undefined,0);
  if(sandpiper){
   const uprights=Math.max(2,Math.ceil(e.L/5));
   for(let col=0;col<=uprights;col++){
    const u=clamp(e.L*col/uprights,.23,e.L-.23),[x,,z]=PT(e,u,0,-.32),y=Y(x,z);
    box(G,x,y-.10,z,.31,height-y+.10,.35,CO('#656961'),Math.atan2(e.uz,e.ux));
   }
   midrisePart(G,e,e.L/2,height-.29,-.05,e.L,.34,.30,'#656861');
  }
  const count=Math.max(2,Math.floor(e.L/(chapter?3.95:4.4)));
  for(let col=0;col<count;col++){
   const u=(col+.5)*e.L/count;
   if(!chapter&&!sandpiper&&e===front)continue;
   if(sandpiper&&e===front)continue;
   if(chapter&&e===front&&Math.abs(u-e.L/2)<3.5)continue;
   for(const local of [.19,.61]){
    const y=height+(roof-height)*local;
    historicSash(G,e,u,y,.040,chapter?1.20:1.60,chapter?1.40:1.56,2,2,
                  chapter?'#ddd2bb':'#5c6464','#425157');
    if(chapter)for(const side of [-1,1])midrisePart(G,e,u+side*.74,y,.096,.30,1.41,.08,'#5d5d52');
   }
  }
  midrisePart(G,e,e.L/2,roof-.19,.18,e.L,.31,.34,chapter?'#a49884':'#7c8584');
 }
 fillUp(G,[ring,...b.holes],roof,CO(b.roofColor||'#a4a199'));
 if(sandpiper)return true;
 const u=front.L/2,[x,,z]=PT(front,u,0,1),base=Y(x,z),part=(v,y,d,w,h,l,c)=>midrisePart(G,front,v,y,d,w,h,l,c);
 if(chapter){
  const n=[front.nx,0,front.nz],glazing='#353c37',stone='#d2c4a7';
  const paving=4.4,deck=base+.35;
  part(u,base-.09,.97,7.8,.38,2.25,'#ab9e88');
  for(const off of [-1.58,1.58]){
   const center=u+off,archCenter=deck+1.69,radius=1.36;
   const at=(t,r)=>PT(front,center+Math.cos(t)*r,archCenter+Math.sin(t)*r,.131);
   part(center,deck,.08,radius*2,archCenter-deck,.10,glazing);
   for(let i=0;i<14;i++){
    const a=i*Math.PI/14,c=(i+1)*Math.PI/14;
    tf(G,PT(front,center,archCenter,.13),at(a,radius),at(c,radius),n,CO(glazing));
    qf(G,at(a,radius),at(c,radius),at(c,radius+.21),at(a,radius+.21),n,CO(stone));
   }
  }
  part(u,deck+3.19,.48,7.1,.25,1.26,stone);
  part(u,deck+3.42,.83,7.1,.08,.13,'#555a4c');
  midriseRail(G,front,u-3.48,u+3.48,deck+3.47,.77);
  for(const off of [-3.93,3.93]){
   part(u+off,base-.08,2.04,.52,1.31,.62,stone);
   part(u+off*1.14,base+.3,paving,.13,.74,.18,'#4c4c43');
  }
  for(const off of [-6.53,6.53]){
   for(let i=0;i<13;i++)part(u+off+(i-6)*.22,base+.11,3.45,.037,1.07,.055,'#42473e');
   part(u+off,base+.94,3.45,2.85,.055,.055,'#42473e');
  }
  s._sign=sign(front,u,deck+4.61,.42,s.sign.i,s.sign.c,.16);
  const pool=[[-421.65,-770.9],[-416.4,-770.9],[-416.4,-761.7],[-421.65,-761.7]];
  const poolY=Math.max(...pool.map(q=>Y(...q)))+.085;
  fillUp(G,[pool],poolY,CO('#53a6b4'));
 }else{
  const glazed=u+(front.uz>0?-1:1)*front.L*.246;
  const width=front.L*.43;
  part(glazed,base,.08,width,roof-base-.67,.13,'#313a40');
  for(let f=0;f<2;f++){
   historicSash(G,front,glazed,base+.30+f*(roof-base)*.46,.155,width*.86,2.40,2,1,
                '#41484e','#263940');
  }
  const label=u+(front.uz>0?1:-1)*front.L*.236;
  s._sign=sign(front,label,roof-1.63,.64,s.sign.i,s.sign.c,.125);
 }
 return true;
}

function iconTower(b,s){
 const [tower,crown]=b.tiers;
 if(!tower||!crown)return false;
 const G=gOf(GA,b.cx,b.cz),base=b.poly,upper=tower.s[0][0],penthouse=crown.s[0][0];
 const podium=tower.y0,deck=tower.y1,top=crown.y1,street=b.mid,mezzanine=street+4.45;
 const ivory='#e5e2d8',metal='#5a6264';
 const slabs=edgesOf(base,(x,z)=>insideP(base,x,z));
 const entrance=slabs.find(e=>e.nx>.87&&e.L>17);
 if(!entrance)return false;
 for(const e of slabs){
  const floor=yMinAlong(e)-.20;
  strip(G,e,floor,street,1,'flat','#a5a097',0,undefined,0);
  strip(G,e,street,mezzanine,1,e.nx>.75||e.nz>.75?'iconGlass':'flat',ivory,0,()=>0,0);
  strip(G,e,mezzanine,podium,4,'iconP','#ffffff',0,()=>0,0);
  for(const y of [mezzanine,podium]){
   midrisePart(G,e,e.L/2,y-.18,.04,e.L+.09,.28,.30,ivory);
  }
 }
 fillUp(G,[base,upper],podium+.02,CO('#bab8ae'));
 const main=edgesOf(upper,(x,z)=>insideP(upper,x,z));
 for(const e of main){
  const count=Math.max(3,Math.round(e.L/2.58));
  for(let i=0;i<count;i++){
   const span=facadeSpan(e,i*e.L/count,(i+1)*e.L/count);
   strip(G,span,podium,deck,23,'icon','#ffffff',0,()=>((i+e.i)%3===0?1:0),0);
   if(i%2===0)midrisePart(G,e,i*e.L/count+.07,podium,.065,.12,deck-podium,.155,'#dddacf');
  }
  midrisePart(G,e,e.L/2,deck-.20,.04,e.L+.08,.25,.28,ivory);
  // Glass guards are drawn in the facade material to keep the perimeter lightweight.
  strip(G,e,deck+.04,deck+1.03,1,'iconRoofRail','#ffffff',0,()=>0,.015);
 }
 fillUp(G,[upper,penthouse],deck,CO('#d5cec0'));
 const crownEdges=edgesOf(penthouse,(x,z)=>insideP(penthouse,x,z));
 for(const e of crownEdges){
  strip(G,e,deck,top,2,'iconGlass','#ffffff',0,()=>0,0);
  midrisePart(G,e,e.L/2,top-.17,.025,e.L+.06,.17,.22,metal);
 }
 fillUp(G,[penthouse],top,CO('#b1afa8'));
 const pool=[[-370.5,94.62],[-359.25,95.57],[-359.37,97.03],[-370.63,96.08]];
 fillUp(G,[pool],deck+.08,CO('#58a3aa'));
 const sides=edgesOf(pool,(x,z)=>insideP(pool,x,z));
 for(const e of sides)midrisePart(G,e,e.L/2,deck+.04,-.045,e.L,.14,.16,'#e2dcca');

 const u=entrance.L*.48,[x,,z]=PT(entrance,u,0,.28),grade=Y(x,z);
 for(const dx of [-1.30,0,1.30]){
  midrisePart(G,entrance,u+dx,grade+.01,.13,.065,2.88,.11,metal);
 }
 midrisePart(G,entrance,u,grade+2.89,.14,2.73,.095,.13,metal);
 midrisePart(G,entrance,u,grade+3.27,.67,5.64,.17,1.21,'#555e59');
 s._sign=sign(entrance,u,grade+3.73,.55,s.sign.i,s.sign.c,.15);
 return true;
}

function yugoRuckus(b,s){
 const rio=s.k==='yugoRio',G=gOf(GA,b.cx,b.cz),ring=b.poly,top=b.roof;
 const edges=edgesOf(ring,(x,z)=>insideP(ring,x,z));
 const main=edges.find(e=>(rio?e.nz>.8:e.nx>.8)&&e.L>16);
 if(!main)return false;
 const floor=b.mid,glassTop=floor+(rio?7.1:5.75);
 for(const e of edges){
  const corner=rio&&(e===main||e.nx<-.8&&e.L>20);
  const glazed=corner||e===main;
  strip(G,e,yMinAlong(e)-.25,floor,1,'flat','#7c8075',0,undefined,0);
  strip(G,e,floor,glassTop,2,glazed?'retail':'ruckusPanels','#ffffff',glazed?84:0,()=>rio?3:1,0);
  if(glazed){
   const [x,,z]=PT(e,e.L/2,glassTop,.34);
   box(G,x,floor+3.12,z,e.L,.25,.78,CO(rio?'#77543b':'#434242'),Math.atan2(e.uz,e.ux));
   box(G,x,glassTop-.24,z,e.L,.32,.78,CO('#34383a'),Math.atan2(e.uz,e.ux));
  }
  const stories=5,spacing=(top-glassTop)/stories,bays=Math.max(1,Math.round(e.L/3.4));
  for(let row=0;row<stories;row++){
   const y=glassTop+row*spacing;
   for(let bay=0;bay<bays;bay++){
    const u=(bay+.5)*e.L/bays;
    const [x,,z]=PT(e,u,0,0);
    let panel;
    if(rio){
     const cornerBlock=e===main?x<-483:z>-226;
     panel=corner&&cornerBlock?(row===0?3:4):((Math.floor((x+z)/9)%3+3)%3===0?2:3);
     if(e!==main&&Math.floor((z+285)/10)%4===1)panel=1;
    }else if(e===main){
     panel=z<-388?2:row>=3&&z>-383?0:row<2&&z<-382?0:1;
    }else panel=(bay+e.i)%5===1?2:1;
    const span=facadeSpan(e,bay*e.L/bays,(bay+1)*e.L/bays);
    const projecting=rio?panel===4&&e===main:panel===0&&e===main&&row>=3;
    strip(G,span,y,y+spacing,1,'ruckusPanels','#ffffff',0,()=>panel,0);
    if(projecting){
     strip(G,span,y,y+spacing,1,'ruckusPanels','#ffffff',0,()=>panel,.52);
     qf(G,PT(span,0,y,0),PT(span,0,y,.52),PT(span,span.L,y,.52),PT(span,span.L,y,0),[0,-1,0],CO(rio?'#4b675a':'#a3b74a'));
     for(const at of [0,span.L]){
      qf(G,PT(span,at,y,0),PT(span,at,y+spacing,0),PT(span,at,y+spacing,.52),PT(span,at,y,.52),
        [at===0?-e.ux:e.ux,0,at===0?-e.uz:e.uz],CO(rio?'#4b675a':'#a3b74a'));
     }
    }
   }
  }
  const parapet=rio&&e===main?1.3:.65;
  strip(G,e,top,top+parapet,1,'flat',rio?'#343941':'#c8c9bf',0,undefined,0);
 }
 fillUp(G,[ring],top,CO(rio?'#999590':'#a7a6a0'));
 const u=rio?main.L*.52:main.L*.45,[x,,z]=PT(main,u,0,.35),rot=Math.atan2(main.uz,main.ux);
 const ground=Y(x,z);
 box(G,x,ground,z,3.2,3.06,.18,CO('#46504e'),rot);
 for(const shift of [-1.44,0,1.44]){
  const [sx,,sz]=PT(main,u+shift,0,.5);
  box(G,sx,ground,sz,.085,3.05,.11,CO('#4a3c30'),rot);
 }
 const [sx,,sz]=PT(main,u,0,.64);
 box(G,sx,ground+3.15,sz,7.8,.24,1.25,CO('#42433d'),rot);
 s._sign=sign(main,u,ground+3.78,.60,s.sign.i,s.sign.c,.83);
 return true;
}

function towerGround(G,b,top,cladding='#777974'){
 const edges=edgesOf(b.poly,(x,z)=>insideP(b.poly,x,z));
 for(const e of edges){
  const base=yMinAlong(e)-.26;
  const street=e.L>7&&frontOf(e);
  strip(G,e,base,top,1,street?'towerShopGlass':'flat',street?'#ffffff':cladding,0,()=>0,0);
 }
 return edges;
}

function residenceDoors(G,e,u,w){
 const [x,,z]=PT(e,u,0,.18),base=Y(x,z);
 midrisePart(G,e,u,base+.08,.116,w+.18,2.81,.15,'#414c4e');
 for(const shift of [-.25,.25]){
  midrisePart(G,e,u+w*shift,base+.30,.203,w*.44,2.44,.061,'#58747e');
 }
 midrisePart(G,e,u,base+1.28,.246,.69,.053,.065,'#c3c9c8');
}

function tallLettering(e,u,y,h,step,label,offset){
 let shown=false;
 for(const [i,letter] of label.letters.entries()){
  if(letter!==null)shown=sign(e,u,y-i*step,h,letter,label.c,offset)||shown;
 }
 return shown;
}

function skyloftTower(b,s){
 const G=gOf(GA,b.cx,b.cz),y=b.mid,roof=b.roof,base=y+4.50,deck=y+18.25;
 const edges=towerGround(G,b,base,'#a09d91');
 const north=edges.find(e=>e.nz<-.93),west=edges.find(e=>e.nx<-.93);
 if(!north||!west)return false;
 for(const e of edges){
  strip(G,e,base,deck,4,'skyPodium','#ffffff',0,()=>e===west?1:0,0);
  midrisePart(G,e,e.L/2,base-.21,.25,e.L+.11,.36,1.93,'#464b4d');
 }
 const tower=[[-412.3,-40.4],[-377.6,-37.65],[-382.1,19.5],[-415.25,16.90]];
 const upper=towerSlab(G,tower,deck,roof,13,'skyPodium','#e1ded4',()=>2);
 const northTower=upper.find(e=>e.nz<-.93),westTower=upper.find(e=>e.nx<-.93);
 if(!northTower||!westTower)return false;
 fillUp(G,[b.poly,tower],deck,CO('#96938a'));
 for(const [e,lo,hi] of [[north,0,7.5],[west,west.L-7.4,west.L]]){
  towerStorey(G,e,lo,hi,base,deck,'towerCurtain','#b2ccdc',.11);
  for(let f=1;f<4;f++)midrisePart(G,e,(lo+hi)/2,base+(deck-base)*f/4,.15,hi-lo,.085,.24,'#343e47');
  midrisePart(G,e,(lo+hi)/2,deck-.14,.13,hi-lo+.24,.36,.48,'#5e615e');
 }
 residenceDoors(G,north,3.8,2.35);
 const u=westTower.L-4.6;
 strip(G,facadeSpan(westTower,u-2.0,u+2.0),deck,roof+2.1,13,'skyBlade','#ffffff',0,()=>0,.21);
 midrisePart(G,westTower,u,roof+1.98,.78,6.9,.55,2.57,'#383d3f');
 s._sign=tallLettering(westTower,u,roof-3.0,1.28,1.24,s.sign,.27);
 const pool=facadeSpan(northTower,19.4,30.0),p=pool.L/2;
 midrisePart(G,pool,p,roof+.02,-6.0,9.1,.20,4.3,'#cec9bf');
 midrisePart(G,pool,p,roof+.24,-6.0,8.35,.024,3.47,'#4793a5');
 return true;
}

function torreTower(b,s){
 const G=gOf(GA,b.cx,b.cz),y=b.mid,base=y+4.27,podium=y+12.1,roof=y+58.3;
 const edges=towerGround(G,b,base,'#aaa9a0');
 const east=edges.find(e=>e.nx>.93&&e.L>46),north=edges.find(e=>e.nz<-.93&&e.L>32);
 if(!east||!north)return false;
 for(const e of edges){
  strip(G,e,base,podium,2,'torreScreen','#ffffff',0,()=>0,0);
  midrisePart(G,e,e.L/2,podium-.15,.07,e.L,.17,.25,'#929491');
 }
 const slabs=[
  {ring:[[-490.9,244.25],[-456.3,246.95],[-461.05,305.4],[-495.05,302.8]],top:y+24.6,floors:4,mat:'torre'},
  {ring:[[-489.7,251.75],[-458.3,254.2],[-462.47,304.55],[-494.1,302.05]],top:y+34.0,floors:3,mat:'torre'},
  {ring:[[-489.9,261.25],[-460.65,263.6],[-463.75,303.45],[-493.3,301.2]],top:y+43.4,floors:3,mat:'torre'},
  {ring:[[-489.8,261.25],[-462.65,263.4],[-465.90,303.45],[-493.25,301.2]],top:y+52.1,floors:3,mat:'towerCurtain'},
  {ring:[[-487.45,265.2],[-466.3,266.9],[-469.18,301.57],[-490.2,299.9]],top:roof,floors:2,mat:'torre'},
 ];
 let bottom=podium,ring=b.poly;
 for(const {ring:next,top,floors,mat} of slabs){
  const inside=next.every(p=>insideP(ring,p[0],p[1]));
  if(inside)fillUp(G,[ring,next],bottom+.016,CO('#a6a39c'));
  towerSlab(G,next,bottom,top,floors,mat,'#b8b7ad');
  ring=next;bottom=top;
 }
 const u=5.8;
 residenceDoors(G,east,u,2.65);
 midrisePart(G,east,u,base-.35,.61,10.0,.30,3.12,'#765237');
 midrisePart(G,east,u,base-.35,1.94,9.95,.38,.48,'#594f42');
 for(const j of [-4.15,4.14]){
  const p=(q,h,d)=>PT(east,u+j+q,h,d);
  const [x,,z]=p(0,0,1.5),at=Y(x,z);
  const n=[east.nx,0,east.nz];
  qf(G,p(-.53,at,1.42),p(.48,at,1.42),p(.76,base,1.76),p(-.18,base,1.76),n,CO('#806044'));
 }
 midrisePart(G,east,u+3.06,base-3.55,.18,1.85,3.46,.20,'#383b39');
 s._sign=tallLettering(east,u+3.06,base-.72,.51,.52,s.sign,.297);
 b.roof=b.top=roof;
 return true;
}

function villasRioTower(b,s){
 const G=gOf(GA,b.cx,b.cz),y=b.mid,base=y+4.20,deck=y+17.30,roof=y+61.05;
 const edges=towerGround(G,b,base,'#5b514d');
 const west=edges.find(e=>e.nx<-.93&&e.L>45);
 if(!west)return false;
 for(const e of edges)strip(G,e,base,deck,4,'vrioD','#ffffff',0,()=>0,0);
 const foot=[[-524.65,128.1],[-502.0,130.15],[-500.55,111.25],[-486.75,112.5],[-490.3,152.45],[-503.25,151.38],[-504.1,160.0],[-490.9,161.26],[-492.48,179.22],[-528.7,176.2]];
 const head=[[-526.80,151.6],[-504.14,153.57],[-502.38,132.4],[-488.5,133.72],[-490.3,152.45],[-503.25,151.38],[-504.1,160.0],[-490.9,161.26],[-492.48,179.22],[-528.7,176.2]];
 // Keeping the true stepped lot below the sloped white-clad and glazed north gables.
 const H=roof-deck,mat=cellOf('rioSquare',0),glass=cellOf('towerCurtain',0);
 for(let i=0;i<foot.length;i++){
  const j=(i+1)%foot.length,a=foot[i],c=foot[j],d=head[j],p=head[i];
  const L=Math.hypot(c[0]-a[0],c[1]-a[1]);
  const face=(u,t)=>[lerp(lerp(a[0],c[0],u),lerp(p[0],d[0],u),t),deck+t*H,lerp(lerp(a[1],c[1],u),lerp(p[1],d[1],u),t)];
  const nBay=Math.max(1,Math.round(L/2.95)),tile=i===0||i===2?glass:mat;
  for(let k=0;k<nBay;k++)for(let floor=0;floor<14;floor+=4){
   const u0=k/nBay,u1=(k+1)/nBay,t0=floor/14,t1=Math.min(1,(floor+4)/14);
   const A=face(u0,t0),B=face(u0,t1),D=face(u1,t0),E=face(u1,t1);
   const ab=B.map((v,h)=>v-A[h]),ad=D.map((v,h)=>v-A[h]);
   const lit=[ab[1]*ad[2]-ab[2]*ad[1],ab[2]*ad[0]-ab[0]*ad[2],ab[0]*ad[1]-ab[1]*ad[0]];
   const mag=Math.hypot(...lit);
   G.quad(A,B,E,D,lit.map(v=>v/mag),CO('#ffffff'),tile.uR,tile.uL,tile.vb,vTop(tile,Math.min(4,14-floor)*64));
  }
 }
 fillUp(G,[b.poly],deck,CO('#ada397'));
 fillUp(G,[head],roof,CO('#bdbbb2'));
 // The slim parcel north of the street frontage remains open around the Kenney–Lomax House.
 const u=west.L*.51;
 residenceDoors(G,west,u,2.39);
 midrisePart(G,west,u,base-.21,.92,8.1,.21,1.80,'#493b35');
 s._sign=sign(west,u,base+.42,.57,s.sign.i,s.sign.c,.09);
 b.roof=b.top=roof;
 return true;
}

function riseTower(b,s){
 const G=gOf(GA,b.cx,b.cz),y=b.mid,base=y+4.30,deck=y+19.3,roof=y+77.7;
 const edges=towerGround(G,b,base,'#9d9d95');
 const east=edges.find(e=>e.nx>.93&&e.L>44);
 if(!east)return false;
 for(const e of edges){
  strip(G,e,base,deck,5,'riseP','#ffffff',0,()=>0,0);
  midrisePart(G,e,e.L/2,deck-.50,.09,e.L+.06,.54,.37,'#e1dfd7');
  midrisePart(G,e,e.L/2,base-.17,.07,e.L+.06,.39,.39,'#deded7');
 }
 const u=east.L-9.1,w=5.92;
 residenceDoors(G,east,u,2.65);
 strip(G,facadeSpan(east,u-w/2,u+w/2),base-.20,deck,5,'towerCurtain','#becad1',0,()=>0,.16);
 for(const i of [-1,1])midrisePart(G,east,u+i*w/2,base-.19,.13,.54,deck-base+.2,.57,'#eeebe2');
 const ring=[[-463.8,-.8],[-437.4,1.29],[-440.7,43.1],[-447.6,42.57],[-447,33.9],[-468.45,32.2]];
 fillUp(G,[b.poly,ring],deck,CO('#aeb0ac'));
 towerSlab(G,ring,deck,roof,18,'riseT','#bcbdb8',
  (j,n,e)=>(e.nx>.75&&j>=n-4||e.nz>.75)?1:0);
 const yAwning=base-.35,angle=(a,h,d)=>PT(east,u+a,h,d);
 const n=[east.nx,0,east.nz];
 qf(G,angle(-4.7,yAwning+.35,1.9),angle(1.7,yAwning-1.2,1.9),angle(9.0,yAwning+.35,1.9),angle(1.7,yAwning+.8,1.9),n,CO('#6b7373'));
 qf(G,angle(-4.7,yAwning+.35,1.9),angle(1.7,yAwning-1.2,1.9),angle(1.7,yAwning+.20,.28),angle(-4.7,yAwning+.36,.28),UP,CO('#767b79'));
 qf(G,angle(1.7,yAwning-1.2,1.9),angle(9.0,yAwning+.35,1.9),angle(9.0,yAwning+.35,.28),angle(1.7,yAwning+.20,.28),UP,CO('#757570'));
 for(const dx of [-4.2,6.8]){
  const p=angle(dx,0,1.6),gy=Y(p[0],p[2]);
  qf(G,angle(dx-.43,gy,1.52),angle(dx+.41,gy,1.52),angle(dx+.69,yAwning,1.77),angle(dx-.15,yAwning,1.77),n,CO('#bcb3a3'));
 }
 s._sign=sign(east,u,base+2.16,1.15,s.sign.i,s.sign.c,.206);
 const southDeck=edges.find(e=>e.nz>.93&&e.L>24);
 if(southDeck){
  midrisePart(G,southDeck,southDeck.L*.50,deck+.05,-6.3,19.7,.25,5.75,'#c4c6c0');
  midrisePart(G,southDeck,southDeck.L*.50,deck+.31,-6.3,18.45,.024,4.56,'#64b0b9');
 }
 b.roof=b.top=roof;
 return true;
}

function rioApartmentFront(b,s){
 const {side,brick,upper,stories}=s.rioFront;
 const chapter=s.k==='aepi',arches=s.k==='stJames',G=gOf(GA,b.cx,b.cz);
 const rings=[b.poly,...b.holes],solid=(x,z)=>insideP(b.poly,x,z)&&!b.holes.some(h=>insideP(h,x,z));
 const outer=edgesOf(b.poly,solid);
 const front=outer.filter(e=>e.nx*side>.72&&e.L>4).sort((a,c)=>c.L-a.L)[0];
 if(!front)return false;
 const deck=b.mid+2.35,roof=b.roof,levels=(roof-deck)/stories;
 const frontCenter=front.L*.5,opening=Math.min(front.L*.67,chapter?8.4:11);
 const left=frontCenter-opening/2,right=frontCenter+opening/2;
 for(const e of [...outer,...b.holes.flatMap(h=>edgesOf(h,solid))]){
  const street=e===front,grade=yMinAlong(e)-.12;
  if(street){
   towerStorey(G,e,0,left,grade,deck,'upcBrick',brick,0);
   towerStorey(G,e,right,e.L,grade,deck,'upcBrick',brick,0);
   towerStorey(G,e,left,right,grade,deck,'flat','#353736',-2.2);
   if(!chapter)midrisePart(G,e,frontCenter,grade,.03,.30,deck-grade,.4,brick);
  }else strip(G,e,grade,deck,1,'upcBrick',brick,0,undefined,0);
  strip(G,e,deck,roof,stories,upper===brick?'upcBrick':'saladoLaps',upper,0,undefined,0);
  const bays=Math.max(1,Math.round(e.L/3.9));
  for(let floor=0;floor<stories;floor++){
   const y=deck+(floor+.34)*levels;
   for(let bay=0;bay<bays;bay++){
    const u=(bay+.5)*e.L/bays;
    if(chapter&&street&&Math.abs(u-frontCenter)<opening*.55)continue;
    const width=Math.min(1.45,e.L/bays*.63);
    historicSash(G,e,u,y,.055,width,1.42,2,2,'#c8beb1','#40515a');
    if(street&&arches){
     const n=[e.nx,0,e.nz],radius=width/2;
     const at=(t,r)=>PT(e,u+Math.cos(t)*r,y+1.42+Math.sin(t)*r,.108);
     for(let i=0;i<10;i++){
      const a=Math.PI*i/10,c=Math.PI*(i+1)/10;
      tf(G,PT(e,u,y+1.42,.108),at(a,radius),at(c,radius),n,CO('#40515a'));
      qf(G,at(a,radius),at(c,radius),at(c,radius+.115),at(a,radius+.115),n,CO('#bcaa94'));
     }
    }
   }
  }
  midrisePart(G,e,e.L/2,roof-.18,.11,e.L,.23,.22,'#857c70');
 }
 if(chapter){
  for(let floor=0;floor<2;floor++){
   const y=deck+floor*levels;
   midrisePart(G,front,frontCenter,y+.15,.10,opening,levels-.19,.13,'#32393a');
   midrisePart(G,front,frontCenter,y,.50,opening,.23,1.24,'#cbbd9f');
   midriseRail(G,front,left,right,y+.23,.83);
  }
 }else if(arches){
  for(let floor=1;floor<stories;floor++){
   const y=deck+floor*levels+.33;
   midrisePart(G,front,frontCenter,y,.41,opening*.49,.18,.85,'#b8a790');
   midriseRail(G,front,frontCenter-opening*.24,frontCenter+opening*.24,y+.18,.79);
  }
 }else{
  const grade=yMinAlong(front),n=[front.nx,0,front.nz];
  tf(G,PT(front,left,deck-.10,.96),PT(front,right,deck-.10,.96),
     PT(front,frontCenter,deck+1.45,.96),n,CO('#dad4c4'));
  midrisePart(G,front,frontCenter,deck-.20,.55,opening,.16,1.14,'#a69d8a');
  for(const u of [left,right])midrisePart(G,front,u,grade,.94,.32,deck-grade,.32,brick);
 }
 fillUp(G,rings,roof,CO(b.roofColor||'#96958c'));
 if(s.sign)s._sign=sign(front,frontCenter,deck+(chapter?1.03:.48),.42,s.sign.i,s.sign.c,chapter?1.05:.27);
 return true;
}

function sanPedroApartments(b,s){
 const {wall,material,roof,floors,pitch=0,parking,court,north,paving}=s.aptFront;
 const G=gOf(GA,b.cx,b.cz),ring=b.poly,edges=edgesOf(ring,(x,z)=>insideP(ring,x,z));
 const fronts=edges.filter(e=>(north?-e.nz:e.nx)>.72&&e.L>2.5);
 const fromEntry=e=>Math.hypot(e.mx-b.entrance[0],e.mz-b.entrance[1]);
 const isSquare=s.k==='pedroSquare';
 const front=isSquare?fronts.find(e=>e.mx<-644&&e.mz>-740.5&&e.mz<-728.0):
                     fronts.sort((a,c)=>fromEntry(a)-fromEntry(c))[0];
 if(!front)return false;
 const isWestplace=s.k==='westplace',isTreehouse=s.k==='treehouse',isOffice=s.k==='parksOffice';
 const frontageGrade=yMaxAlong(front),eave=b.roof-pitch;
 const lowestFloor=parking?frontageGrade+2.72:Math.max(frontageGrade,b.mid);
 const levelHeight=(eave-lowestFloor)/floors;
 const finish='#dad3be',metal=isSquare?'#485b4f':'#474e4d';
 const courtyard=[-593.1,-795.1];
 if(paving){
  const [left,right,near,far,color]=paving,at=(x,z)=>[x,Y(x,z)+.055,z],shade=CO(color);
  for(let x=left;x<right;x+=2.4)for(let z=near;z<far;z+=2.4){
   const nextX=Math.min(right,x+2.4),nextZ=Math.min(far,z+2.4);
   qf(G,at(x,z),at(nextX,z),at(nextX,nextZ),at(x,nextZ),UP,shade);
  }
 }
 for(const e of edges){
  const grade=yMinAlong(e)-.12,deck=Math.max(grade,lowestFloor);
  const street=e===front,opens=street&&parking,center=e.L/2;
  const width=Math.min(e.L*.81,isWestplace?7.6:6.9),left=center-width/2,right=center+width/2;
  const inCourt=court&&Math.hypot(e.mx-courtyard[0],e.mz-courtyard[1])<9.4&&
                 e.nx*(courtyard[0]-e.mx)+e.nz*(courtyard[1]-e.mz)>0;
  if(opens){
   towerStorey(G,e,0,left,grade,deck,material,wall,0);
   towerStorey(G,e,right,e.L,grade,deck,material,wall,0);
   towerStorey(G,e,left,right,grade,deck,'flat','#353831',-2.15);
   const start=frontageGrade+.08;
   for(const u of [left,right])midrisePart(G,e,u,start,.48,.35,deck-start,.49,wall);
   for(let v=left+.25;v<right;v+=.21)midrisePart(G,e,v,start,.86,.026,1.52,.04,metal);
   midrisePart(G,e,center,start+1.49,.86,width,.046,.076,metal);
  }else if(deck>grade)strip(G,e,grade,deck,1,material,wall,0,()=>0,0);
  if(isOffice&&street){
   const y=frontageGrade+.18;
   strip(G,e,deck,eave,1,'flat',wall,0,()=>0,0);
   historicSash(G,e,center,y,.09,e.L*.74,Math.min(2.55,eave-y-.4),4,2,'#626966','#43534f');
   midrisePart(G,e,center,eave-.46,1.0,e.L+.36,.31,2.15,'#b7bdb0');
   for(const u of [e.L*.16,e.L*.84])midrisePart(G,e,u,y,1.68,.17,eave-y-.44,.18,'#a9aea0');
  }else{
   strip(G,e,deck,eave,floors,material,wall,0,()=>0,0);
   const bays=Math.max(1,Math.floor(e.L/(court?2.8:3.6)));
   for(let k=0;k<bays;k++){
    const u=(k+.5)*e.L/bays,width=Math.min(e.L/bays*.69,court?1.6:1.82);
    const [x,,z]=PT(e,u,0);
    const sided=isWestplace&&e.nx>.72&&(z<-762.4||z>-752.4);
    if(sided)towerStorey(G,e,Math.max(0,u-1.8),Math.min(e.L,u+1.8),deck,eave,'saladoLaps','#829071',.075);
    for(let f=0;f<floors;f++){
     const y=lowestFloor+f*levelHeight+(court?.71:.97);
     if(y<Y(x,z)+.13||y>eave-.55)continue;
     if(inCourt&&k%2===0){
      midrisePart(G,e,u,y-.64,.11,1.00,Math.min(2.05,eave-y+.60),.17,'#bbbcb2');
      midrisePart(G,e,u+.32,y+.23,.21,.11,.04,.03,'#4a5050');
     }else historicSash(G,e,u,y,sided?.155:.061,width,
                         Math.min(1.51,eave-y-.15),court?2:3,2,finish,'#526167');
     if(isTreehouse&&e.L>5.5&&f===1&&e.nx<.3){
      midrisePart(G,e,u,y-.23,.43,width+.52,.19,.92,'#a49985');
      midriseRail(G,e,u-width*.47,u+width*.47,y-.08,.83);
     }
    }
   }
  }
  if(inCourt){
   midrisePart(G,e,center,lowestFloor+levelHeight-.21,.64,e.L,.19,1.38,'#b4afa1');
   midriseRail(G,e,.19,e.L-.19,lowestFloor+levelHeight,1.28);
   for(const u of [.22,e.L-.22])midrisePart(G,e,u,grade,1.26,.17,lowestFloor+levelHeight-grade,.16,metal);
  }
  midrisePart(G,e,center,eave-.14,.10,e.L,.22,.26,isOffice?'#bec0b8':'#868271');
 }
 if(pitch)surveyedRoof(G,ring,front,eave,b.roof,'side',roof);
 else fillUp(G,[ring,...b.holes],eave,CO(roof));
 if(isWestplace){
  for(const e of fronts.filter(e=>e.L>5&&e.nz*e.nz<.18)){
   const u=e.L/2,width=Math.min(6.8,e.L-1);
   if(e.mz>-752.4||e.mz<-762.4){
    historicRoof(G,e,u-width/2,u+width/2,.42,-2.7,eave-.22,b.roof-.09,.15,[roof,roof]);
    tf(G,PT(e,u-width/2,eave-.25,.41),PT(e,u+width/2,eave-.25,.41),
       PT(e,u,b.roof-.08,.41),[e.nx,0,e.nz],CO('#829071'));
   }
  }
 }
 if(s.k==='pedroFlats'){
  const y=frontageGrade+.04,opening=Math.min(front.L*.69,5.1),u=front.L/2;
  midrisePart(G,front,u,y,.5,opening,.13,.99,'#a9a69a');
  midriseRail(G,front,u-opening/2,u+opening/2,y,1.03);
  midrisePart(G,front,u+opening*.60,y+.48,.10,.55,.75,.24,'#808783');
 }
 if(isSquare){
  const gateX=-632.0,gateZ=-733.8,gateWidth=8.4,gateY=Y(gateX,gateZ);
  for(const side of [-1,1]){
   const z=gateZ+side*gateWidth/2;
   box(G,gateX,Y(gateX,z)-.05,z,.40,1.93,.39,CO('#8d8068'));
  }
  for(let z=gateZ-gateWidth/2+.24;z<gateZ+gateWidth/2-.13;z+=.21){
   const y=Y(gateX,z);
   box(G,gateX,y,z,.043,1.53,.027,CO(metal));
  }
  box(G,gateX,gateY+1.43,gateZ,.07,.075,gateWidth,CO(metal));
 }
 if(court){
  // Open steel staircase leading from the court to the upper gallery.
  for(let step=0;step<12;step++){
   const z=-794.6-step*.235,x=-597.25,y=lowestFloor+(step+1)*levelHeight/12;
   box(G,x,y-.07,z,1.13,.095,.26,CO('#737771'));
   if(step%3===0)box(G,x+.52,y,z,.035,.83,.035,CO(metal));
  }
 }
 if(s.sign){
  const y=frontageGrade+(parking?3.05:isSquare||s.k==='pedroFlats'?2.9:1.45);
  if(!parking)midrisePart(G,front,front.L/2,y-.23,.18,Math.min(front.L*.8,4.4),.49,.13,
                         isTreehouse?'#eee3c7':'#6c7368');
  s._sign=sign(front,front.L/2,y,isTreehouse?.38:.30,s.sign.i,s.sign.c,.32);
 }
 return true;
}

function pearlAndVintage(b,s){
 const vintage=s.k==='vintage',G=gOf(GA,b.cx,b.cz),ring=b.poly;
 const edges=edgesOf(ring,(x,z)=>insideP(ring,x,z)),roof=b.roof;
 const fronts=edges.filter(e=>e.L>3&&(vintage?e.nz>.84:e.nx<-.86||e.nz<-.82));
 const front=fronts.sort((a,c)=>Math.hypot(a.mx-b.entrance[0],a.mz-b.entrance[1])-
                                Math.hypot(c.mx-b.entrance[0],c.mz-b.entrance[1]))[0];
 if(!front)return false;
 const base=b.mid,podium=base+(vintage?6.5:3.35),floors=vintage?3:4;
 const storey=(roof-podium)/floors,stone=vintage?'#e1ded4':'#e7ddc4';
 const rail=vintage?'#565754':'#555d61',glazing='#465866';
 for(const e of edges){
  const street=fronts.includes(e),main=e===front,grade=yMinAlong(e)-.10;
  const dark=vintage&&street;
  strip(G,e,grade,podium,dark?2:1,dark?'flat':'dosRiosStone',dark?'#465059':stone,0,()=>0,0);
  strip(G,e,podium,roof,floors,'saladoLaps',vintage?'#d9d9c9':'#b9bcb1',0,()=>0,0);
  const bays=Math.max(1,Math.round(e.L/(street?4.0:3.2)));
  for(let bay=0;bay<bays;bay++){
   const a=e.L*bay/bays,c=e.L*(bay+1)/bays,u=(a+c)/2;
   const [, , z]=PT(e,u,0),width=Math.min(2.45,(c-a)*.73);
   const corner=!vintage&&street&&z<-494.5,balcony=street&&(corner||bay%3!==1);
   const y=grade+(base-grade)*.70+.51;
   if(dark&&width>1.2){
    for(const archY of [y,base+3.71]){
     const depth=.11,r=Math.min(1.44,(c-a)*.43),n=[e.nx,0,e.nz];
     historicSash(G,e,u,archY,depth,width,1.67,3,2,'#a2a099',glazing);
     const arch=(theta,radius)=>PT(e,u+radius*Math.cos(theta),archY+1.88+radius*.41*Math.sin(theta),.245);
     for(let i=0;i<10;i++){
      const a=i*Math.PI/10,c=(i+1)*Math.PI/10;
      qf(G,arch(a,r),arch(c,r),arch(c,r+.16),arch(a,r+.16),n,CO('#cfc9b9'));
     }
    }
   }else historicSash(G,e,u,y,.065,width,1.80,2,2,stone,glazing);
   if(corner)towerStorey(G,e,a+.04,c-.04,podium,roof,'saladoLaps','#d8a54f',.07);
   for(let f=0;f<floors;f++){
    const y=podium+f*storey+.52;
    if(y+1.67>=roof)continue;
    historicSash(G,e,u,y,corner?.16:.07,width,1.63,2,2,'#dadacf',glazing);
    if(balcony&&width>1.1){
     const span=Math.min(c-a-.13,width+.66);
     midrisePart(G,e,u,y-.23,.51,span,.19,1.19,corner?'#d7aa52':'#a8aaa1');
     midriseRail(G,e,u-span/2,u+span/2,y-.08,1.07);
    }
   }
  }
  midrisePart(G,e,e.L*.5,roof-.12,.16,e.L+.02,.26,.52,rail);
  if(main){
   const u=e.L*.51,entryWidth=Math.min(e.L*.78,3.45),y=yMaxAlong(e);
   historicSash(G,e,u,y+.10,.29,entryWidth,2.42,3,1,'#727b76',glazing);
   midrisePart(G,e,u,y+2.59,.79,entryWidth+.34,.17,1.52,vintage?'#3f484c':'#97998d');
   if(vintage){
    midrisePart(G,e,u,podium,.31,Math.min(e.L*.62,3.1),roof-podium+1.24,.67,'#8c7770');
    midrisePart(G,e,u,roof+1.13,.59,Math.min(e.L*.67,3.62),.25,1.78,'#4b4b49');
    midrisePart(G,e,u,podium+.29,.75,.84,4.02,.14,'#465b70');
   }
   s._sign=vintage?tallLettering(e,u,podium+3.95,.40,.55,s.sign,.86):
                   sign(e,u,y+2.88,.35,s.sign.i,s.sign.c,.34);
  }
 }
 // The 2025 aerial shows a recessed inner roof at Vintage. Its bottom
 // elevation is estimated from the roof shadow, so keep the main shell solid.
 const court=[[-755.6,-54.5],[-745.9,-55.1],[-746.0,-56.3],[-740.0,-55.9],
              [-740.8,-48.5],[-747.4,-48.7],[-747.6,-46.9],[-756.2,-47.7]];
 fillUp(G,vintage?[ring,...b.holes,court]:[ring,...b.holes],roof,CO('#a8a6a1'));
 if(vintage){
  for(const e of edgesOf(court,(x,z)=>!insideP(court,x,z)))
   strip(G,e,roof-3.3,roof,1,'flat','#696b69',0,()=>0,0);
  fillUp(G,[court],roof-3.3,CO('#6c7272'));
 }else{
  for(const [x,z] of [[-672,-505],[-646,-502],[-674,-468],[-646,-468]]){
   if(insideP(ring,x,z)){
    box(G,x,roof-.07,z,5.4,1.25,5.05,CO('#94928a'),.07);
    box(G,x,roof+1.12,z,5.97,.22,5.61,CO('#61635f'),.07);
   }
  }
 }
 return true;
}

function pearlSae(b,s){
 const rear=s.k==='saeRear',G=gOf(GA,b.cx,b.cz),ring=b.poly;
 const edges=edgesOf(ring,(x,z)=>insideP(ring,x,z));
 const front=edges.filter(e=>e.nx>.86&&e.L>5.8).sort((a,c)=>Math.abs(a.mz+331)-Math.abs(c.mz+331))[0];
 if(!front)return false;
 const roof=b.roof,eave=roof-(rear?1.85:1.15),wall='#f3eddd',stone='#d4c9ac',finish='#d1c8b5';
 for(const e of edges){
  const grade=yMinAlong(e)-.11,span=e.L;
  strip(G,e,grade,eave,2,'dosRiosStone',wall,0,()=>0,0);
  const bays=Math.max(1,Math.floor(span/3.48));
  for(let j=0;j<bays;j++)for(const level of [1.10,3.84]){
   const u=(j+.5)*span/bays,y=grade+level;
   if(y+1.12<eave)historicSash(G,e,u,y,.07,Math.min(1.32,span/bays*.65),1.10,2,2,finish,'#434742');
  }
  midrisePart(G,e,span/2,eave-.16,.16,span,.19,.38,'#b2b1a6');
 }
 surveyedRoof(G,ring,front,eave,roof,'side','#777d80');
 if(rear)return true;
 const u=front.L*.53,grade=yMaxAlong(front),w=Math.min(front.L*.8,6.3),reach=2.35;
 const radius=w*.34,spring=grade+3.72,top=roof-.77,n=[front.nx,0,front.nz];
 const at=(x,y,d=reach)=>PT(front,u+x,y,d);
 for(const side of [-1,1]){
  const p=side*(radius+w/2)*.5;
  midrisePart(G,front,u+p,grade-.10,reach,(w/2-radius)+.08,top-grade+.1,.64,stone);
 }
 for(let i=0;i<16;i++){
  const a=i*Math.PI/16,c=(i+1)*Math.PI/16;
  const rim=t=>at(radius*Math.cos(t),spring+radius*.42*Math.sin(t));
  const high=t=>at(radius*Math.cos(t),top);
  qf(G,rim(a),rim(c),high(c),high(a),n,CO(stone));
 }
 tf(G,at(-w/2,top),at(w/2,top),at(0,roof+.58),n,CO('#d6cbb2'));
 historicRoof(G,front,u-w/2-.17,u+w/2+.17,reach+.10,-.82,top,roof+.63,.02,['#74797c','#74797c']);
 historicSash(G,front,u,grade+.16,.08,1.48,2.13,3,1,finish,'#4c4b41');
 s._sign=sign(front,u,top+.17,.46,s.sign.i,s.sign.c,reach+.03);
 const fenceX=-711.85,gateZ=-331.5;
 const metal=CO('#383f3d');
 for(let z=-350.2;z<-310.2;z+=.23){
  if(Math.abs(z-gateZ)<1.12)continue;
  const y=Y(fenceX,z)-.06;
  box(G,fenceX,y,z,.033,1.63,.039,metal);
 }
 for(const [from,to] of [[-350.2,gateZ-1.21],[gateZ+1.21,-310.2]]){
  for(let z=from;z<to;z+=1.4){
   const next=Math.min(z+1.4,to),center=(z+next)/2,y=Y(fenceX,center);
   for(const h of [.28,1.33])box(G,fenceX,y+h,center,.045,.038,next-z,metal);
  }
 }
 for(const z of [-349.85,gateZ-1.21,gateZ+1.21,-310.25]){
  box(G,fenceX,Y(fenceX,z)-.07,z,.57,1.72,.57,CO('#c8bea1'));
 }
 return true;
}

function gabrielCourts(b,s){
 const {floors,wall,texture,rail,roof,court,face=1}=s.gabriel;
 const square=s.k==='gabrielSquare',somerset=s.k==='somerset',diplomat=s.k==='diplomat';
 const walkUp=s.k==='gabriel2100',flats=s.k==='westCampusFlats'||s.k==='westCampusFlatsSouth';
 const G=gOf(GA,b.cx,b.cz),ring=b.poly,edges=edgesOf(ring,(x,z)=>insideP(ring,x,z));
 const fronts=edges.filter(e=>e.nx*face>.79&&e.L>4);
 const fromEntry=e=>Math.hypot(e.mx-b.entrance[0],e.mz-b.entrance[1]);
 const front=fronts.sort((a,c)=>fromEntry(a)-fromEntry(c))[0];
 if(!front)return false;
 const y0=b.mid+.12,crest=b.roof,rise=square?.76:somerset?1.01:flats?.84:.36;
 const eave=crest-rise,floorHeight=(eave-y0)/floors;
 const trim=diplomat?'#e0ded3':'#cfcdbb',glass='#465961';
 let stair,stairScore=Infinity;
 for(const e of edges){
  const y=yMinAlong(e)-.15,street=e===front,n=[e.nx,0,e.nz];
  const inward=court&&Math.hypot(court[0]-e.mx,court[1]-e.mz)<(flats?14:24)&&
                    (court[0]-e.mx)*e.nx+(court[1]-e.mz)*e.nz>.68;
  const gallery=e.L>4.9&&(inward||walkUp&&e.nz>.85||square&&(street||e.nz<-.86&&e.L>12));
  if(gallery){
   const score=court?Math.hypot(e.mx-court[0],e.mz-court[1]):-e.L;
   if(e.L>7&&score<stairScore){stair=e;stairScore=score}
  }
  if(diplomat){
   strip(G,e,y,y0+floorHeight,1,texture,wall,0,()=>0,0);
   strip(G,e,y0+floorHeight,eave,1,'saladoShingles','#52595b',0,()=>0,0);
  }else strip(G,e,y,eave,floors,texture,wall,0,()=>0,0);
  const bays=Math.max(1,Math.round(e.L/(gallery?3.05:3.75)));
  for(let f=0;f<floors;f++){
   const deck=y0+f*floorHeight;
   if(gallery&&f>0){
    const depth=flats?.93:1.36;
    midrisePart(G,e,e.L*.5,deck-.18,depth*.52,e.L,.18,depth+.11,'#a9a79b');
    midriseRail(G,e,.09,e.L-.09,deck,depth,rail);
    for(let col=0;col<=bays;col++){
     const u=Math.min(e.L-.10,Math.max(.11,col*e.L/bays));
     midrisePart(G,e,u,deck-floorHeight,depth-.02,.096,floorHeight,.102,rail);
    }
   }
   for(let bay=0;bay<bays;bay++){
    const span=e.L/bays,u=(bay+.5)*span,width=Math.min(diplomat?2.14:1.67,span*.70);
    if(somerset&&street&&Math.abs(u-e.L/2)<1.37)continue;
    if(gallery&&bay%2===0){
     midrisePart(G,e,u,deck+.04,.055,Math.min(.87,span*.78),1.99,.11,somerset?'#905143':'#8d9085');
    }else historicSash(G,e,u,deck+.66,.062,width,diplomat?1.47:1.30,2,diplomat?2:1,trim,glass);
    if(square&&gallery&&f===1){
     const halfWidth=Math.min(span*.435,1.50),top=deck+floorHeight-.27;
     const rim=(t,r)=>PT(e,u+r*Math.cos(t),top-.45+r*.38*Math.sin(t),1.36);
     for(let k=0;k<10;k++){
      const a=Math.PI*k/10,c=Math.PI*(k+1)/10;
      qf(G,rim(a,halfWidth),rim(c,halfWidth),rim(c,halfWidth+.17),rim(a,halfWidth+.17),n,CO('#d3c9ad'));
     }
    }
    if(somerset&&street&&f>0&&bays>1&&bay!==Math.floor(bays/2)){
     midrisePart(G,e,u,deck-.03,.45,width+.40,.16,.91,'#958678');
     midriseRail(G,e,u-width*.56,u+width*.56,deck+.13,.82);
    }
   }
  }
  midrisePart(G,e,e.L*.5,eave-.14,.11,e.L+.04,.27,.34,trim);
 }
 if(stair){
  const run=flats?3.0:3.56,steps=14,out=flats?.76:1.02,base=clamp(stair.L*.14,.3,2);
  for(let f=0;f<floors-1;f++)for(let k=0;k<steps;k++){
   const step=run/steps,u=base+(f%2===0?k:steps-1-k)*step,deck=y0+(f+(k+1)/steps)*floorHeight;
   midrisePart(G,stair,u,deck-.08,out,step+.05,.095,.85,rail);
   if(k%2===0)midrisePart(G,stair,u,deck,out+.40,.033,.84,.045,rail);
  }
 }
 if(somerset&&court){
  const [x,z]=court,gy=Y(x,z),brick=CO('#b0a38b');
  box(G,x,gy-.09,z,7.8,.47,2.55,brick,.08);
  box(G,x,gy+.38,z,7.40,.035,2.19,CO('#80755f'),.08);
  const u=front.L/2,color=CO('#b0a082'),n=[front.nx,0,front.nz];
  for(const h of [y0+.44,y0+3.14,y0+5.72]){
   const line=[[-1.60,0],[-1.60,.58],[-1.15,.58],[0,1.16],[1.15,.58],[1.60,.58],[1.60,0]];
   for(let i=1;i<line.length;i++){
    const [a,ay]=line[i-1],[b,by]=line[i];
    qf(G,PT(front,u+a,h+ay,.18),PT(front,u+b,h+by,.18),
       PT(front,u+b,h+by+.105,.18),PT(front,u+a,h+ay+.105,.18),n,color);
   }
  }
 }
 if(diplomat){
  for(const v of [.22,.78]){
   const u=front.L*v,[x,,z]=PT(front,u,0,1.31);
   box(G,x,Y(x,z)-.04,z,Math.min(front.L*.19,3.1),.52,.48,CO('#69764c'),Math.atan2(front.uz,front.ux));
  }
 }
 if(walkUp){
  const at=(x,z)=>[x,Y(x,z)+.045,z],asphalt=CO('#85847b');
  for(let x=-900;x<-853;x+=2)for(let z=167;z<179;z+=2){
   const next=Math.min(x+2,-853);
   qf(G,at(x,z),at(next,z),at(next,z+2),at(x,z+2),UP,asphalt);
  }
  const mark=(x,z)=>[x,Y(x,z)+.055,z],paint=CO('#d0cfc2');
  for(let x=-895;x<-856;x+=2.83){
   qf(G,mark(x,170),mark(x+.10,170),mark(x+.10,174.7),mark(x,174.7),UP,paint);
  }
 }
 fillUp(G,[ring,...b.holes],eave-.035,CO(roof));
 surveyedRoof(G,ring,front,eave,crest,'side',roof);
 if(s.sign&&(square||flats||walkUp||somerset)){
  const u=front.L*.50,y=yMaxAlong(front)+(square?2.16:somerset?.88:1.62);
  const w=Math.min(front.L*.93,square?5.3:3.9),depth=square?1.61:.18;
  midrisePart(G,front,u,y-.30,depth,w,.61,square?1.66:.16,square?'#486b55':'#726b60');
  s._sign=sign(front,u,y,square?.38:.29,s.sign.i,s.sign.c,square?2.49:.28);
 }else if(s.sign){
  const u=front.L*.52,y=yMaxAlong(front)+2.44;
  midrisePart(G,front,u,y-.23,.18,Math.min(front.L*.85,3.1),.47,.14,'#50585a');
  s._sign=sign(front,u,y,.34,s.sign.i,s.sign.c,.28);
 }
 return true;
}

/* Three surveyed public-facing buildings on the edges of West Campus. */
function westRidgeCondos(b,s){
 const G=gOf(GA,b.cx,b.cz),edges=edgesOf(b.poly,(x,z)=>insideP(b.poly,x,z));
 const front=edges.find(e=>e.nz>.94&&e.L>20),roof=b.roof,eave=roof-1.88;
 if(!front)return false;
 const wall='#d0cbb1',brick='#9b6d60',frame='#80796c',dark='#424545',glass='#637681';
 for(const e of edges){
  const grade=yMinAlong(e),base=Math.min(grade-.22,eave-6.8);
  const n=Math.max(1,Math.round(e.L/5.12)),w=e.L/n;
  strip(G,e,base,eave,3,'saladoLaps',wall,null,null,0);
  for(let i=0;i<=n;i++)midrisePart(G,e,Math.min(e.L-.12,Math.max(.12,i*w)),base,
   .11,Math.min(.91,w*.49),eave-base,.22,brick);
  if(e.L<3.2)continue;
  for(let i=0;i<n;i++){
   const u=(i+.5)*w;
   for(const y of [eave-6.12,eave-3.84,eave-1.56]){
    historicSash(G,e,u,y,.137,Math.min(1.55,w*.54),1.33,2,1,frame,glass);
   }
   if(w>3.2&&(e===front||e.nx<-.65))for(const y of [eave-4.30,eave-2.02]){
    const span=Math.min(2.36,w*.65);
    midrisePart(G,e,u,y,.61,span,.17,1.18,'#aaa492');
    for(let j=0;j<Math.ceil(span/.16);j++)
     midrisePart(G,e,u-span/2+j*.16,y+.16,1.16,.032,.79,.05,dark);
    midrisePart(G,e,u,y+.93,1.16,span,.051,.064,dark);
   }
  }
 }
 // The sloping roofs wrap around the light-colored interior well seen from above.
 const wings=[
  [[-763.0,-577.6],[-739.6,-576.4],[-740.1,-566.9],[-760.6,-568.1]],
  [[-769.5,-569.8],[-759.6,-569.0],[-761.0,-557.5],[-770.1,-558.3]],
  [[-749.6,-567.4],[-740.2,-566.7],[-741.5,-554.0],[-750.1,-555.0]],
  [[-763.6,-554.8],[-741.1,-553.2],[-741.8,-543.5],[-764.5,-545.2]],
 ];
 fillUp(G,[b.poly],eave-.30,CO('#ada797'));
 for(const poly of wings){
  const edge=edgesOf(poly,(x,z)=>insideP(poly,x,z)).sort((a,b)=>b.L-a.L)[0];
  surveyedRoof(G,poly,edge,eave,roof,'hip',b.roofColor||'#5f5a59');
 }
 for(const [x,z] of [[-756.0,-575.0],[-743.3,-572.3],[-768.0,-564.5],[-743.2,-556.8],[-755,-547.6]]){
  box(G,x,eave+.54,z,.77,1.77,.90,CO('#b3aaa2'),.078);
  box(G,x,eave+2.31,z,.93,.074,1.04,CO('#77716e'),.078);
 }
 const signFace={ax:-758.7,az:-540.1,ux:-1,uz:0,nx:0,nz:1,L:2.34};
 const [x,,z]=PT(signFace,1.17,0,0),y=Y(x,z);
 midrisePart(G,signFace,1.17,y+.18,0,2.34,.84,.16,'#dcd6be');
 for(const u of [.11,2.23])midrisePart(G,signFace,u,y-.14,0,.14,1.19,.19,'#aba391');
 s._sign=sign(signFace,1.17,y+.76,.33,s.sign.i,s.sign.c,.088);
 sign(signFace,1.17,y+.43,.19,s.gate.i,s.gate.c,.088);
 return true;
}

function stoneleighCondos(b,s){
 const G=gOf(GA,b.cx,b.cz),edges=edgesOf(b.poly,(x,z)=>insideP(b.poly,x,z));
 const wall='#d3c5ae',frame='#aca398',rail='#82776a',glass='#6a7c83';
 const front=edges.find(e=>e.nx<-.95&&e.L>18&&e.mx<-925);
 if(!front)return false;
 const L=front.L,low=yMinAlong(front)-.25,top=b.roof,attic=top-3.02,bikeDeck=low+3.15;
 const P=(u,y,d)=>PT(front,u,y,d),normal=[front.nx,0,front.nz];
 const part=(u,y,d,w,h,t,c)=>midrisePart(G,front,u,y,d,w,h,t,c);
 for(const e of edges){
  if(e===front)continue;
  const base=yMinAlong(e)-.3;
  strip(G,e,base,top,4,'flat',wall,null,null,0);
  if(e.L<4.5)continue;
  const n=Math.round(e.L/4.35);
  for(let i=0;i<n;i++)for(let f=0;f<3;f++){
   const u=(i+.5)*e.L/n,y=top-8.3+f*2.67;
   historicSash(G,e,u,y,.045,Math.min(e.L/n*.62,1.65),1.42,2,2,frame,glass);
  }
  midrisePart(G,e,e.L/2,top-.16,.055,e.L,.16,.18,'#ded2bb');
 }
 const a=L*.29,c=L*.84,w=c-a,center=(a+c)/2;
 for(const [p,q] of [[0,a],[c,L]])part((p+q)/2,low+.04,0,q-p,attic-low,.28,wall);
 part(center,bikeDeck-.30,0,w+.04,.46,.38,wall);
 part(center,bikeDeck+2.37,0,w+.04,attic-(bikeDeck+2.37),.29,wall);
 part(center,low+.18,-1.62,w+.04,5.48,.16,'#4a473e');
 part(center,bikeDeck-.04,-.74,w,.14,1.56,'#a49b8c');
 for(const u of [a+.09,center,c-.09])part(u,bikeDeck-.13,.17,.51,2.56,.48,wall);
 for(let u=a+.08;u<c;u+=.17){
  part(u,low+.12,.20,.035,2.36,.036,'#555651');
  part(u,bikeDeck+.12,.24,.036,.84,.045,rail);
 }
 for(const [y,h,col] of [[low+.25,.06,'#53534e'],[low+2.42,.078,'#53534e'],[bikeDeck+.99,.067,rail]])
  part(center,y,.24,w,h,.07,col);
 const u0=a-.37,u1=c+.33,high=bikeDeck+2.74;
 qf(G,P(u0,high,.11),P(u1,high,.11),P(u1,high-.52,.91),P(u0,high-.52,.91),UP,CO('#00838f'));
 qf(G,P(u0,high-.52,.93),P(u1,high-.52,.93),P(u1,high-.64,.93),P(u0,high-.64,.93),normal,CO('#00737d'));

 const insetBays=[[.07,.21],[.38,.58],[.60,.78]];
 for(const [p,q] of insetBays){
  const left=p*L,right=q*L,width=right-left,u=(left+right)/2;
  part(u,attic,-1.18,width,2.76,.15,'#82796c');
  historicSash(G,front,u,attic+.24,-1.08,Math.min(width-.3,2.35),1.81,2,1,frame,glass);
  part(u,attic,-.63,width+.025,.13,1.37,'#c1b7a8');
  for(let j=0;j<Math.ceil(width/.20);j++)part(left+j*.20,attic+.13,.10,.033,.79,.04,rail);
  part(u,attic+.91,.10,width,.055,.07,rail);
  part(u,top-.10,-.46,width+.12,.12,1.1,'#bfb5a6');
 }
 for(const [p,q] of [[0,.07],[.21,.38],[.58,.60],[.78,1]]){
  const width=(q-p)*L,u=(p+q)*L/2;
  part(u,attic,0,width,top-attic,.30,wall);
  if(width>1.5)historicSash(G,front,u,attic+.52,.16,Math.min(width*.83,2.24),1.45,2,2,frame,glass);
 }
 for(const u of [L*.54,L*.71])for(const y of [attic-5.61,attic-2.89])
  historicSash(G,front,u,y,.16,1.55,1.62,2,2,frame,glass);
 for(const y of [attic-4.4,attic-1.57])
  historicSash(G,front,L*.17,y,.161,.91,.60,1,2,frame,glass);
 const signX=L*.15;
 s._sign=sign(front,signX,bikeDeck+1.78,.43,s.sign.i,s.sign.c,.157);
 sign(front,signX,bikeDeck+1.25,.31,s.gate.i,s.gate.c,.157);
 fillUp(G,[b.poly],top,CO(b.roofColor||'#d6d5cd'));
 for(const [x,z] of [[-915.4,-321.6],[-893.8,-320.0]])
  box(G,x,top,z,2.38,.85,2.9,CO('#bcbcb1'),.075);
 return true;
}

function parkTerrace(b,s){
 const G=gOf(GA,b.cx,b.cz),edges=edgesOf(b.poly,(x,z)=>insideP(b.poly,x,z));
 const concrete='#b9b4aa',floor=b.mid+3.25,glassStart=b.roof-11.6;
 const bands=['#4f758b','#577f97','#476d87','#62849a','#4d6c7c'];
 for(const e of edges){
  const mid=(y,d,w,h,t,c)=>midrisePart(G,e,e.L/2,y,d,w,h,t,c);
  mid(floor-.66,.08,e.L+.13,.96,.49,concrete);
  mid(glassStart-.96,.10,e.L+.16,1.06,.51,concrete);
  mid(b.roof-.31,.065,e.L+.067,.31,.22,'#696e6b');
  const bays=Math.max(1,Math.round(e.L/1.73)),bw=e.L/bays,fh=(b.roof-glassStart-.31)/3;
  for(let row=0;row<3;row++)for(let i=0;i<bays;i++){
   const u=(i+.5)*bw,y=glassStart+row*fh;
   midrisePart(G,e,u,y+.024,.011,bw-.036,fh-.048,.085,bands[(row+i+e.i)%bands.length]);
   midrisePart(G,e,u-bw*.5,y,.075,.039,fh,.046,'#4c555d');
  }
  if(e.L<5)continue;
  const count=Math.ceil(e.L/6.1);
  for(let i=0;i<count;i++){
   const u=(i+.45)*e.L/count,[x,,z]=PT(e,u,0,-.52),base=Y(x,z)-.20;
   midrisePart(G,e,u,base,-.52,.52,Math.max(.2,glassStart-.45-base),.55,'#a09b91');
  }
 }
 for(const y of [floor-.27,glassStart-.27]){
  fillUp(G,[b.poly],y,CO('#aaa59b'));
  fillUp(G,[b.poly],y-.18,CO('#757069'),[0,-1,0]);
 }
 const trunk=[[-1187.8,-376.1],[-1182.1,-375.6],[-1184.6,-364.9],[-1190.3,-365.4]];
 for(const e of edgesOf(trunk,(x,z)=>insideP(trunk,x,z)))
  strip(G,e,b.base,glassStart,2,'flat','#77736b',null,null,0);
 fillUp(G,[b.poly],b.roof,CO(b.roofColor));
 for(const [x,z,w,d] of [[-1189.1,-370.6,3.25,5.5],[-1192.7,-363,3.65,4.8]]){
  box(G,x,b.roof,z,w,.85,d,CO('#aaaead'),.31);
  box(G,x,b.roof+.85,z,w-.4,.12,d-.3,CO('#646b6e'),.31);
 }
 // Standalone number monument shown at the north driveway.
 const face={ax:-1177.8,az:-387.9,ux:1,uz:0,nx:0,nz:-1,L:2.35};
 const [x,,z]=PT(face,face.L/2,0,0),y=Y(x,z);
 midrisePart(G,face,face.L/2,y,0,face.L,2.10,.34,'#8f8980');
 s._sign=sign(face,face.L/2,y+1.23,.45,s.sign.i,s.sign.c,.185);
 return true;
}

function ic2Institute(b,s){
 const G=gOf(GA,b.cx,b.cz),edges=edgesOf(b.poly,(x,z)=>insideP(b.poly,x,z));
 const cap=b.roof,front=edges.find(e=>e.nx<-.9);
 const panelTones=['#716f62','#777365','#827e6e','#6f6c60','#7d7869'];
 for(const e of edges){
  const street=e===front, soffit=cap-5.06, depth=street?-3.6:0;
  const base=yMinAlong(e)-.43;
  strip(G,e,base,soffit,2,'flat','#625e51',null,null,depth);
  const bays=Math.ceil(e.L/2.38),bw=e.L/bays;
  for(let r=0;r<2;r++)for(let j=0;j<bays;j++)
   midrisePart(G,e,(j+.5)*bw,soffit+r*2.53,.026,bw-.024,2.505,.195,panelTones[(j+2*r+e.i)%panelTones.length]);
  if(street){
   qf(G,PT(e,0,soffit,0),PT(e,e.L,soffit,0),PT(e,e.L,soffit,depth),PT(e,0,soffit,depth),[0,-1,0],CO('#ae9c7a'));
   for(const u of [0,e.L]){
    const outward=u===0?[-e.ux,0,-e.uz]:[e.ux,0,e.uz];
    qf(G,PT(e,u,base,0),PT(e,u,soffit,0),PT(e,u,soffit,depth),PT(e,u,base,depth),outward,CO('#625e51'));
   }
   const entry=e.L*.16,[x,,z]=PT(e,entry,0,depth),y=Y(x,z);
   midrisePart(G,e,entry,y-.25,depth+.16,4.7,3.07,.16,'#343e3c');
   for(const d of [-1.82,-.61,.61,1.82])midrisePart(G,e,entry+d,y-.15,depth+.26,1.11,2.78,.12,'#596d69');
   midrisePart(G,e,e.L*.56,base,depth*.57,.43,soffit-base,.43,'#8a7f6b');
  }else if(e.nz>.8){
   for(let j=0;j<5;j++){
    const u=e.L*(.19+j*.15),[x,,z]=PT(e,u,0,0),y=Y(x,z);
    midrisePart(G,e,u,y+1.20,.065,1.87,2.15,.09,'#435755');
   }
  }
 }
 fillUp(G,[b.poly],cap,CO(b.roofColor));
 // Rooflight outline traced from the January 2025 aerial.
 const A=[-711.2,cap+1.85,-973.5],B=[-712.5,cap+.23,-959.0],D=[-696.3,cap+.23,-958.2];
 tf(G,A,B,D,UP,CO('#526366'));
 const mix=(a,b,t)=>a.map((p,i)=>lerp(p,b[i],t)),metal=CO('#b9b8b3');
 const seam=(a,b,w)=>{
  const dx=b[0]-a[0],dz=b[2]-a[2],len=Math.hypot(dx,dz),x=-dz/len*w/2,z=dx/len*w/2;
  const p=(v,t)=>[v[0]+x*t,v[1]+.043,v[2]+z*t];
  qf(G,p(a,-1),p(a,1),p(b,1),p(b,-1),UP,metal);
 };
 for(const edge of [[A,B],[B,D],[D,A]])seam(...edge,.22);
 for(let i=1;i<7;i++){
  const t=i/7;
  seam(mix(A,B,t),mix(A,D,t),.071);
  seam(mix(A,D,t),mix(B,D,t),.071);
 }
 for(const [x,z,w] of [[-707.5,-977.4,3.4],[-700.3,-977.2,4.15]])box(G,x,cap,z,w,.84,2.7,CO('#838682'),.105);

 const face={ax:-737.1,az:-959.0,ux:0,uz:1,nx:-1,nz:0,L:3.65};
 const [x,,z]=PT(face,face.L/2,0,0),y=Y(x,z);
 midrisePart(G,face,face.L/2,y-.10,0,face.L,1.61,.33,'#c2bcb0');
 const p=(u,h)=>PT(face,u,y+h,.175);
 qf(G,p(.09,.02),p(face.L-.07,.02),p(face.L-.07,1.49),p(2.05,.56),[-1,0,0],CO('#a29376'));
 midrisePart(G,face,-.29,y-.08,.03,.11,1.65,.18,'#8f8470');
 s._sign=sign(face,face.L/2,y+1.19,.32,s.sign.i,s.sign.c,.184);
 sign(face,face.L*.64,y+.46,.31,s.gate.i,s.gate.c,.184);
 return true;
}

function westCampusCivic(b,s){
 const edges=edgesOf(b.poly,(x,z)=>insideP(b.poly,x,z)),G=gOf(GA,b.cx,b.cz);
 const finance=s.k==='financeCommission',hillel=s.k==='texasHillel';
 const top=b.roof,floor=b.mid,stone=finance?'#b4b1a6':hillel?'#d2c3a7':'#c3b598';
 const brick=finance?'#9a9589':hillel?'#a46b4b':'#b9ab90';
 const parts=(e,u,y,d,w,h,dep,col)=>midrisePart(G,e,u,y,d,w,h,dep,col);
 const face=(e,x,z)=>clamp((x-e.ax)*e.ux+(z-e.az)*e.uz,.75,e.L-.75);
 let entrance=null,nearest=Infinity;
 for(const e of edges){
  const distance=b.entrance&&segDist(...b.entrance,[e.ax,e.az,e.ax+e.ux*e.L,e.az+e.uz*e.L])[0];
  if(e.L>5&&distance<nearest){entrance=e;nearest=distance}
  const base=Math.min(floor,yMinAlong(e))-.38;
  strip(G,e,base,top,Math.max(1,Math.round((top-base)/3.35)),'flat',brick);
  if(!finance){
   const n=[e.nx,0,e.nz],mortar=CO(hillel?'#b78970':'#cbbda6');
   for(let y=base+.18;y<top-.18;y+=.16)
    qf(G,PT(e,0,y,.204),PT(e,0,y+.015,.204),PT(e,e.L,y+.015,.204),PT(e,e.L,y,.204),n,mortar);
  }
  if(e.L<2.8)continue;
  parts(e,e.L/2,top-.30,.19,e.L+.055,.32,.39,finance?stone:'#57564f');
  if(finance){
   if(e.L<9)continue;
   for(const y of [top-6.67,top-3.35]){
    parts(e,e.L/2,y,.242,e.L-.32,2.46,.075,'#293c4a');
    parts(e,e.L/2,y+1.46,.292,e.L-.33,.034,.045,'#54616a');
    parts(e,e.L/2,y+2.46,.245,e.L,.60,.24,stone);
    const panes=Math.ceil(e.L/1.55);
    for(let n=1;n<panes;n++)parts(e,e.L*n/panes,y,.282,.032,2.46,.036,'#434851');
   }
   if(e.L>42&&e.nz<-.8){
    parts(e,e.L/2,top-9.55,.28,e.L-.55,2.70,.17,'#282d2c');
    for(let u=2;u<e.L-1;u+=4.15)parts(e,u,top-9.65,.47,.19,2.78,.29,'#a59f92');
    parts(e,e.L/2,top-7.03,.35,e.L,.41,.47,stone);
   }
  }
  if(hillel&&e.L>10&&(e.nx<-.70||e.nz>.75||e.nx>.75&&e.mz>211)){
   const grade=Math.max(floor-.25,yMinAlong(e)),screenBase=top-6.32;
   parts(e,e.L/2,grade+.34,.239,e.L-.35,screenBase-grade-.38,.06,'#343d35');
   parts(e,e.L/2,screenBase,.275,e.L-.17,.38,.31,stone);
   parts(e,e.L/2,screenBase+.38,.24,e.L-.20,top-screenBase-.62,.095,'#535957');
   if(e.nx<-.70){
    const corner=e.uz>0?e.L*.825:e.L*.175;
    parts(e,corner,screenBase+.41,.37,e.L*.35,top-screenBase-.80,.062,'#a29e91');
   }
   const posts=Math.ceil(e.L/2.6);
   for(let n=1;n<posts;n++){
    const u=e.L*n/posts;
    parts(e,u,grade+.33,.295,.057,screenBase-grade-.34,.062,'#252d2b');
    parts(e,u,screenBase+.38,.65,.07,top-screenBase-.53,.18,'#494039');
   }
   const tones=['#8e6143','#b88e62','#a57650','#986b49'];
   for(let n=0,y=screenBase+.58;y<top-.30;n++,y+=.225)
    parts(e,e.L/2,y,.73,e.L+.015,n%5===0?.095:.057,.095,tones[n%tones.length]);
  }
 }
 if(!entrance||!b.entrance)return false;
 fillUp(G,[b.poly,...b.holes],top-.035,CO(finance?'#8d8d87':'#cac7bf'));
 const e=entrance,u=face(e,...b.entrance),[x,,z]=PT(e,u,0,.55),grade=Y(x,z);
 const panel=(at,y,w,h,bg,txtH)=>{
  parts(e,at,y-h/2,.36,w,h,.085,bg);
  s._sign=sign(e,at,y,txtH,s.sign.i,s.sign.c,.412);
 };
 if(finance){
  parts(e,u,grade,.31,3.25,2.49,.11,'#344244');
  parts(e,u,grade+2.51,1.12,4.05,.20,2.02,stone);
  for(const side of [-1,1])parts(e,u+side*.69,grade,.39,.055,2.43,.063,'#a09d8f');
  panel(u,grade+3.34,6.6,.48,'#c9b69a',.35);
 }else if(hillel){
  parts(e,u,grade,.38,2.49,2.50,.13,'#384945');
  parts(e,u,grade,.47,.055,2.46,.09,'#857e65');
  panel(u,grade+2.81,3.01,.40,'#c9b28e',.34);
 }else{
  const glass=Math.min(6.8,e.L*.42),uGlass=clamp(u,glass*.55,e.L-glass*.55);
  parts(e,uGlass,grade+.08,.255,glass,top-grade-.42,.075,'#273641');
  for(const a of [-.5,-.17,.17,.5])parts(e,uGlass+glass*a,grade+.04,.32,.088,top-grade-.31,.12,'#c5c1ae');
  for(const y of [grade+2.72,grade+5.43,top-.47])if(y<top-.38)
   parts(e,uGlass,y,.32,glass,.072,.13,'#c5c1ae');
  const side=e.ux>0?1:-1,garage=clamp(uGlass+side*(glass/2+2.38),2.15,e.L-2.15);
  if(Math.abs(garage-uGlass)>glass/2+1.5){
   parts(e,garage,grade,.26,4.08,2.78,.11,'#6f7472');
   for(let y=.2;y<2.76;y+=.20)parts(e,garage,grade+y,.323,4.06,.017,.025,'#888d87');
  }
  const westWing=edges.filter(edge=>edge.nz>.65&&edge.L>4&&edge.mx<e.mx-4)
   .sort((a,b)=>b.mx-a.mx)[0];
  if(westWing){
   parts(westWing,westWing.L*.52,top-1.96,.31,2.88,1.05,.16,'#245989');
   s._sign=sign(westWing,westWing.L*.52,top-1.43,.80,s.sign.i,s.sign.c,.407);
  }else panel(clamp(uGlass-glass*.65,1.8,e.L-1.8),top-1.48,2.88,1.05,'#245989',.8);
  sign(e,garage,grade+3.08,.23,s.entryLabel.i,s.entryLabel.c,.308);
  for(const [x,z,r,angle] of [[-765.2,259,1.9,-.40],[-770.6,258.3,2.15,.42],[-775.9,257.7,2.32,.78],[-771.3,282.9,2.03,-.16],[-766.4,275.8,1.5,-.8]]){
   if(!insideP(b.poly,x,z))continue;
   cyl(G,x,top,z,.11,.11,1.22,CO('#777a78'),6);
   const hub=[x,top+1.03,z],perimeter=[];
   for(let j=0;j<18;j++){
    const theta=j*TAU/18,along=r*Math.cos(theta),up=r*Math.sin(theta);
    perimeter.push([x+Math.cos(angle)*along-Math.sin(angle)*(.41-up*.64),top+1.49+up*.68,z+Math.sin(angle)*along+Math.cos(angle)*(.41-up*.64)]);
   }
   for(let j=0;j<perimeter.length;j++){
    const a=perimeter[j],c=perimeter[(j+1)%perimeter.length],col=CO(j<9?'#d7d8d3':'#b9beb9');
    G.tri(hub,a,c,UP,col);G.tri(hub,c,a,[0,-1,0],col);
   }
  }
 }
 return true;
}

/* Residential exteriors matched to the San Antonio, Rio Grande and Robbins photographs. */
function southCampusCondos(b,s){
 const G=gOf(GA,b.cx,b.cz),walls=edgesOf(b.poly,(x,z)=>insideP(b.poly,x,z));
 const point=b.entrance;
 if(!point)return false;
 const distance=e=>segDist(...point,[e.ax,e.az,e.ax+e.ux*e.L,e.az+e.uz*e.L])[0];
 const front=walls.filter(e=>e.L>5&&e.nx>.68).sort((a,c)=>distance(a)-distance(c))[0];
 if(!front)return false;
 const project=e=>clamp((point[0]-e.ax)*e.ux+(point[1]-e.az)*e.uz,.45,e.L-.45);
 const at=project(front),floor=b.mid;
 const part=(e,u,y,d,w,h,dep,color)=>midrisePart(G,e,u,y,d,w,h,dep,color);
 const band=(e,y,col,d=.12)=>part(e,e.L/2,y,d,e.L+.06,.16,.37,col);
 const name=(e,u,y,h,col,off=.36)=>s._sign=sign(e,u,y,h,s.sign.i,col,off);
 const grade=Y(point[0],point[1]);
 const buena=s.k==='buenaVista',hardin=s.k==='hardinMain',small=s.k==='robbins1904';
 if(small){
  const eave=b.roof-2.02,wall='#eeeadd',roof='#686b70',trim='#e3e0d7';
  for(const e of walls){
   strip(G,e,yMinAlong(e)-.20,eave,2,e===front?'kirbyBrick':'saladoLaps',e===front?wall:'#a9b1b7',0,()=>0,0);
   if(e===front)continue;
   const n=Math.max(1,Math.round(e.L/3.2));
   for(let i=0;i<n;i++)for(const y of [floor+.84,floor+3.56])
    historicSash(G,e,(i+.5)*e.L/n,y,.09,1.24,1.48,2,1,trim,'#475156');
  }
  surveyedRoof(G,b.poly,front,eave,b.roof,'front',roof);
  const center=front.L*.50,half=front.L*.30,h=eave+.38,n=[front.nx,0,front.nz];
  const top=b.roof+.16;
  part(front,center,grade,.115,half*2,h-grade,.27,wall);
  const tip=(u,y)=>PT(front,center+u,y,.257);
  qf(G,tip(-half,h),tip(-.80,top-.48),tip(.80,top-.48),tip(half,h),n,CO(wall));
  for(const side of [-1,1])part(front,center+side*.48,top-.51,.106,.51,.50,.29,wall);
  for(let y=grade+.12;y<h;y+=.104)part(front,center,y,.258,half*2,.011,.011,'#c1beb1');
  part(front,center,h-.70,.275,.90,.84,.024,'#453e39');
  for(let lane=-7;lane<=7;lane++){
   const dy=lane*.051,span=Math.sqrt(.38**2-dy**2)*2;
   part(front,center,h-.27+dy,.30,span,.031,.021,'#9aa73f');
  }
  const ids=s.sign.letters;
  s._sign=ids.every((id,i)=>sign(front,center, h-1.02-i*.56,.52,id,s.sign.c,.296));
  const access=center-half-.53;
  part(front,access,grade,.14,1.14,2.63,.17,'#393c3d');
  part(front,access,grade+2.64,.58,1.60,.24,1.24,'#87949c');
  midriseRail(G,front,access-.72,access+.72,grade+2.86,.93,'#4b555e');
  return true;
 }
 if(buena||hardin){
  if(b.holes.length!==1)return false;
  const court=b.holes[0],inside=edgesOf(court,(x,z)=>!insideP(court,x,z));
  const eave=buena?b.roof-2.35:b.roof;
  const wallsTint=buena?'#d4cbb4':'#ac785c',trim=buena?'#ded3b8':'#e0c7ac';
  const wood=buena?'#866758':'#a7775c',glass=buena?'#3c505c':'#536669';
  for(const e of [...walls,...inside]){
   const inCourt=inside.includes(e),base=yMinAlong(e)-.24,levels=3;
   strip(G,e,base,eave,3,buena?'flat':'kirbyBrick',wallsTint,0,()=>0,0);
   band(e,eave-.15,trim);
   if(e.L<3)continue;
   const n=Math.max(1,Math.round(e.L/(inCourt?2.88:3.55))),w=e.L/n;
   for(let f=0;f<levels;f++){
    const level=floor+f*(eave-floor-.40)/3;
    const y=level+.66;
    for(let i=0;i<n;i++){
     const u=(i+.5)*w;
     if(e===front&&Math.abs(u-at)<w*.69&&f===0)continue;
     if(buena&&inCourt&&f===0){
      const spring=y+1.13,half=w*.37;
      part(e,u,y-.20,.06,half*2,1.35,.049,wood);
      const n=[e.nx,0,e.nz],P=(x,h)=>PT(e,u+x,h,.102);
      for(let j=0;j<12;j++){
       const a=j*Math.PI/12,c=(j+1)*Math.PI/12;
       const rim=t=>P(half*Math.cos(t),spring+half*.43*Math.sin(t));
       tf(G,P(0,y+.65),rim(a),rim(c),n,CO(wood));
      }
     }
     historicSash(G,e,u,y+.05,.115,Math.min(w*.60,1.85),1.43,buena?2:1,2,trim,glass);
    }
    if(buena&&inCourt&&f>0){
     part(e,e.L/2,level-.22,.475,e.L-.10,.23,.95,trim);
     midriseRail(G,e,.12,e.L-.12,level,.89,'#39494d');
    }
   }
  }
  const [x,z]=cenOf(court),y=Y(x,z)+.12;
  fillUp(G,[court],y,CO(buena?'#b48e73':'#b98c76'));
  if(buena){
   // The measured parapet corners may have wall offsets. Roof shape is
   // taken from the four long eaves around the rectangular court.
   const corners=[[-398.2,329.3],[-364.7,332.2],[-368.7,379.7],[-402.1,376.9]];
   const interior=[[-388.2,351.27],[-377.1,352.08],[-377.4,358.05],[-388.4,357.23]];
   const ridge=corners.map((q,i)=>q.map((v,j)=>lerp(v,interior[i][j],.49)));
   const pitch=(p,y)=>[p[0],y,p[1]],shade=['#8d5e51','#79554d','#88594d','#6e4b46'];
   for(let i=0;i<4;i++){
    const j=(i+1)%4;
    qf(G,pitch(corners[i],eave),pitch(corners[j],eave),pitch(ridge[j],b.roof),pitch(ridge[i],b.roof),UP,CO(shade[i]));
    qf(G,pitch(ridge[i],b.roof),pitch(ridge[j],b.roof),pitch(interior[j],eave),pitch(interior[i],eave),UP,CO(shade[j]));
   }
   for(const [px,pz] of [[x-3.8,z-1.4],[x+4.0,z+1.2]]){
    box(G,px,y,pz,2.02,.23,1.45,CO('#826952'));
    box(G,px,y+.23,pz,1.74,.06,1.18,CO('#6f7d4f'));
   }
   part(front,at,grade,.18,2.15,2.57,.12,'#4a514b');
   part(front,at,grade+2.62,.28,3.87,.42,.38,'#c5bea4');
   name(front,at,grade+2.82,.34,'#48423b',.481);
  }else{
   fillUp(G,[b.poly,...b.holes],eave-.03,CO('#c6c3b8'));
   box(G,-558.62,y+.016,20.88,8.35,.034,5.25,CO('#4c9fae'),.07);
   for(const [dx,dz,w,d] of [[0,-2.67,8.61,.22],[0,2.67,8.61,.22],[-4.25,0,.22,5.44],[4.25,0,.22,5.44]])
    box(G,-558.62+dx,y+.05,20.88+dz,w,.085,d,CO('#d6d2bf'));
   for(const px of [-561.6,-559.9,-558.2,-556.5])
    box(G,px,y+.19,17.76,.58,.16,1.52,CO('#d2c8bc'));
   part(front,at,grade+.23,.17,1.47,2.29,.18,'#7e3733');
   part(front,at,grade+2.55,1.03,3.19,.22,1.87,'#31486a');
   part(front,at,grade+2.38,1.96,3.19,.24,.12,'#263c60');
   for(let k=0;k<3;k++)part(front,at,grade-.14,k*.31+.55,2.07,.49-k*.12,.34,'#ab9e8a');
   name(front,at,grade+2.53,.34,'#f0e6d2',2.032);
   // The former fourplex at the south end shares the mapped Main House footprint.
   const green=walls.filter(e=>e.nx>.90&&e.L>14&&e.mz>22).sort((a,c)=>c.L-a.L)[0];
   if(green){
    const u=clamp((34.5-green.az)/green.uz,2.40,green.L-2.40);
    const [gx,,gz]=PT(green,u,0,.48),gy=Y(gx,gz),base=gy+.27;
    part(green,u,base,.11,3.82,5.42,.19,'#cec0a0');
    part(green,u,base+.05,.24,.98,2.39,.12,'#3b5348');
    for(const dx of [-1.78,-.56,.56,1.78])part(green,u+dx,base,.31,.079,5.43,.093,'#ded4b8');
    for(const dy of [0,2.41,2.60,5.37])part(green,u,base+dy,.31,3.67,.085,.09,'#ded4b8');
    const n=[green.nx,0,green.nz],p=(a,h)=>PT(green,u+a,base+h,.326),shade=CO('#a09175');
    for(const [left,right,low,high] of [[-1.73,-.61,.11,2.35],[.61,1.73,.11,2.35],[-1.73,1.73,2.69,5.30]]){
     for(const dr of [-1,1])for(let y=low-(right-left);y<high+(right-left);y+=.17){
      const a=Math.max(left,left+(dr>0?low-y:y-high)*dr);
      const c=Math.min(right,left+(dr>0?high-y:y-low)*dr);
      if(c<=a+.04)continue;
      const ya=y+dr*(a-left),yc=y+dr*(c-left);
      qf(G,p(a,ya),p(c,yc),p(c,yc+.034),p(a,ya+.034),n,shade);
     }
    }
    for(let j=0;j<3;j++)part(green,u,gy+j*.087,.73-j*.14,1.46,.095,.90-j*.22,'#b7aa94');
   }
  }
  return true;
 }
 const eave=b.roof-2.21,wall='#c3b293',trim='#9c9283',roof='#666665';
 const parking=floor+2.74;
 for(const e of walls){
  const y=yMinAlong(e)-.21;
  const overhang=e.L>5;
  strip(G,e,y,parking,1,'kirbyBrick','#a29279',0,()=>0,overhang?-1.62:0);
  strip(G,e,parking,eave,2,'flat',wall,0,()=>0,0);
  band(e,parking-.16,'#b4a58c');
  band(e,eave-.10,roof);
  if(!overhang)continue;
  const n=Math.max(1,Math.round(e.L/3.20)),w=e.L/n;
  for(let i=0;i<n;i++){
   const u=(i+.5)*w;
   const [x,,z]=PT(e,u,0,.17),low=Y(x,z)-.12;
   part(e,u,low,.09,.38,parking-low,.44,'#b39370');
   for(const [f,level] of [parking+.27,(parking+eave)/2+.20].entries()){
    historicSash(G,e,u,level+.38,.053,w*.56,1.65,2,1,trim,'#58676b');
    if((i+f)%3!==0)continue;
    const size=Math.min(w*.85,2.24);
    part(e,u,level-.21,.58,size,.19,1.24,trim);
    midriseRail(G,e,u-size/2,u+size/2,level-.035,1.19,'#91866e');
   }
  }
 }
 surveyedRoof(G,b.poly,front,eave,b.roof,'hip',roof);
 for(const fraction of [.25,.75]){
  const u=front.L*fraction,w=Math.min(front.L*.45,8.5);
  historicRoof(G,front,u-w/2,u+w/2,.17,-3.65,eave-.19,b.roof-.21,.42,['#73736e','#62635f','#6c6d67']);
  const n=[front.nx,0,front.nz],p=(delta,h)=>PT(front,u+delta,h,.18);
  tf(G,p(-w/2,eave-.19),p(w/2,eave-.19),p(0,b.roof-.21),n,CO(wall));
 }
 part(front,at,grade+.36,.92,2.22,.72,1.14,'#8d6b58');
 name(front,at,grade+.78,.39,'#f0e4d0',1.515);
 return true;
}

/* Measured roof volumes and the photographed 21st Street and Robbins façades. */
function robbinsAndWest21(b,s){
 const G=gOf(GA,b.cx,b.cz),E=edgesOf(b.poly,(x,z)=>insideP(b.poly,x,z));
 const [nx,nz]=s.facing,entry=b.entrance;
 if(!entry)return false;
 const dist=e=>segDist(...entry,[e.ax,e.az,e.ax+e.ux*e.L,e.az+e.uz*e.L])[0];
 let front=E.filter(e=>e.L>5&&e.nx*nx+e.nz*nz>.81).sort((a,c)=>dist(a)-dist(c))[0];
 if(!front)return false;
 const french=s.k==='frenchHouse',oaks=s.k==='twelveOaks',group=s.k==='robbins1919';
 const roof=b.roof,eave=roof-(french?.31:oaks?1.66:1.64),floor=b.mid,grade=Y(...entry);
 const brick=french?'#c1aa79':oaks?'#d9cfb7':group?'#d1c6ac':'#8d8d8d';
 const roofTint=french?'#74716c':oaks?'#655f5b':group?'#64605a':'#515157';
 const part=(e,u,y,d,w,h,dd,col)=>midrisePart(G,e,u,y,d,w,h,dd,col);
 const trim=french?'#b5ab8e':'#d7cbb4';
 const shutter=french?'#4b5348':oaks?'#4c4d50':'#a79f8e';
 for(const e of E){
  const bottom=yMinAlong(e)-.29;
  const lowRoof=s.k==='boardwalk1909'?eave-1.0:eave;
  strip(G,e,bottom,lowRoof,oaks?3:2,s.k==='boardwalk1909'?'flat':'kirbyBrick',brick,0,()=>0,0);
  if(e.L<3.0||e===front)continue;
  const bays=Math.max(1,Math.round(e.L/3.60)),step=e.L/bays;
  const levels=oaks?[floor+.73,floor+3.41,floor+6.23]:[floor+.74,floor+3.44];
  for(let i=0;i<bays;i++)for(const y of levels)
   historicSash(G,e,(i+.5)*step,y,.066,Math.min(step*.52,1.66),1.42,2,2,trim,'#4f6063');
 }
 if(s.k==='boardwalk1909'){
  // The aerial shows two dark pitched wings and a lower connection between them.
  const wings=[[[-946.8,176.8],[-945.9,164.4],[-933.8,165.2],[-934.0,177.7]],
               [[-926.4,178.4],[-925.7,166.0],[-913.1,166.9],[-913.9,179.3]]];
  fillUp(G,[b.poly],eave-1.01,CO('#6b686a'));
  for(const wing of wings){
   const long=edgesOf(wing,(x,z)=>insideP(wing,x,z)).filter(e=>e.nz>.7)[0];
   if(!long)continue;
   for(const e of edgesOf(wing,(x,z)=>insideP(wing,x,z)))
    strip(G,e,eave-1.03,eave,1,'flat',brick,0,()=>0,0);
   surveyedRoof(G,wing,long,eave,roof,'side',roofTint);
  }
  historicSash(G,front,front.L*.50,grade+.18,.08,1.40,2.40,1,1,trim,'#4c5353');
  return true;
 }
 const width=front.L;
 if(french){
  fillUp(G,[b.poly],eave,CO(roofTint));
  part(front,width*.5,eave-.06,.38,width+.73,.15,.84,'#7e7869');
  part(front,width*.5,eave-.41,.10,width,.34,.21,'#486052');
  for(let i=1;i<12;i++)part(front,width*i/12,eave-.44,.25,.083,.37,.08,trim);
  const entrance=width*.48,porchW=width*.82;
  part(front,entrance,grade+2.80,.90,porchW,.19,1.92,'#817969');
  part(front,entrance,grade-.11,.62,porchW,.29,1.42,'#a28b68');
  for(const f of [.21,.69])part(front,width*f,grade,1.58,.41,2.81,.45,brick);
  part(front,entrance,grade+.27,.15,width*.27,2.32,.16,'#2f3733');
  part(front,width*.53,grade+.30,.26,.085,2.28,.09,'#6e6e58');
  part(front,width*.17,grade+3.01,.12,width*.32,eave-grade-3.03,.21,'#879283');
  for(const [u,y,w] of [[width*.17,grade+3.69,1.52],[width*.47,grade+3.72,2.23],[width*.76,grade+3.68,1.13],[width*.89,grade+3.68,1.10],[width*.14,grade+.74,2.29],[width*.86,grade+.74,1.17]])
   historicSash(G,front,u,y,.24,w,1.44,w>1.8?3:2,2,trim,'#4c5653');
  for(let i=0;i<3;i++)part(front,entrance,grade-.13,1.60+(2-i)*.25,3.04,.21+i*.14,.29,'#a29681');
  part(front,width*.68,grade+2.44,1.87,1.78,.37,.08,'#496449');
  s._sign=sign(front,width*.68,grade+2.61,.251,s.sign.i,s.sign.c,1.925);
  return true;
 }
 if(oaks){
  // The street photo fixes the gables and openings. The roof outline follows
  // the standing wings, since the 2025 aerial shows the fire repair in progress.
  surveyedRoof(G,b.poly,front,eave,roof,'hip',roofTint);
  for(let i=0;i<7;i++){
   const u=width*(i+.5)/7,bay=width/7;
   for(const y of [eave-5.30,eave-2.52]){
    historicSash(G,front,u,y,.055,bay*.72,1.62,2,1,trim,'#3a4149');
    if(i===1||i===5){part(front,u,y-.36,.43,bay*.93,.18,.86,trim);midriseRail(G,front,u-bay*.43,u+bay*.43,y-.15,.82,'#4b4c4e')}
    else for(const j of [-1,1])part(front,u+j*bay*.42,y,.12,bay*.13,1.64,.085,shutter);
   }
   if(i===1||i===4){
    historicRoof(G,front,u-bay*.47,u+bay*.47,.24,-2.74,eave-.12,roof-.35,0,[roofTint,roofTint,brick]);
    const a=[front.nx,0,front.nz],tip=(x,y)=>PT(front,u+x,y,.257);
    tf(G,tip(-.44,eave+.36),tip(.44,eave+.36),tip(0,roof-.55),a,CO('#494b50'));
   }
  }
  const gate=width*.72,gateW=Math.min(width*.39,7.2);
  part(front,gate,grade,.09,gateW,2.53,.21,'#2c3234');
  for(let i=0;i<24;i++)part(front,gate+gateW*(i/23-.5),grade,.25,.053,2.47,.071,'#5c5c59');
  for(const y of [.70,1.58,2.41])part(front,gate,grade+y,.28,gateW,.063,.10,'#5c5c59');
  const u=width*.44;
  part(front,u,grade+1.95,.17,3.6,.64,.23,brick);
  s._sign=sign(front,u,grade+2.35,.35,s.sign.i,s.sign.c,.31);
  sign(front,u,grade+2.02,.26,s.entryLabel.i,s.entryLabel.c,.31);
  return true;
 }

 surveyedRoof(G,b.poly,front,eave,roof,'front',roofTint);
 // The north porch is wider than the center inset in the city wall outline.
 const extension=2.48;
 front={...front,ax:front.ax-front.ux*extension,az:front.az-front.uz*extension,L:width+2*extension};
 const center=front.L*.5,depth=2.32,soffit=eave-.11;
 part(front,center,grade-.20,depth*.54,front.L+.11,.40,depth+.24,'#b2ab95');
 part(front,center,soffit,.92,front.L+.35,.22,depth+.64,'#cfc2a6');
 for(const f of [.075,.26,.42,.58,.74,.925])part(front,front.L*f,grade+.15,depth,.36,soffit-grade-.1,.43,brick);
 for(const f of [.15,.33,.66,.85])for(const y of [grade+.76,grade+3.54]){
  const u=front.L*f;
  historicSash(G,front,u,y,.13,1.15,1.47,2,2,'#ddd4c1','#5b6869');
  if(y<grade+2)for(const j of [-1,1])part(front,u+j*.74,y,.18,.29,1.48,.083,shutter);
 }
 midriseRail(G,front,.45,center-1.24,grade+.14,depth+.12,'#b6b8ab');
 midriseRail(G,front,center+1.24,front.L-.45,grade+.14,depth+.12,'#b6b8ab');
 part(front,center,grade+.13,.29,1.32,2.53,.21,'#a49b87');
 for(const j of [-1,1])part(front,center+j*.79,grade+.18,.32,.19,2.41,.14,'#626e75');
 for(let i=0;i<4;i++)part(front,center,grade-.30,depth+1.2-i*.31,2.47,.15+i*.10,.35,'#c4baa2');
 s._sign=sign(front,center,grade+2.94,.29,s.sign.i,s.sign.c,.44);
 return true;
}

function universityBaptist(b,s){
 const G=gOf(GA,b.cx,b.cz),inside=(x,z)=>insideP(b.poly,x,z);
 const edges=edgesOf(b.poly,inside),entry=b.entrance;
 const distance=e=>segDist(...entry,[e.ax,e.az,e.ax+e.ux*e.L,e.az+e.uz*e.L])[0];
 const front=edges.filter(e=>e.L>4&&e.nx*s.facing[0]>.84).sort((a,c)=>distance(a)-distance(c))[0];
 if(!front)return false;
 const part=(e,u,y,o,w,h,d,c)=>midrisePart(G,e,u,y,o,w,h,d,c);
 const brick=b.col,trim='#d5ccba',dark='#514f49',tile='#825741',eave=b.roof;
 for(const e of edges)strip(G,e,yMinAlong(e)-.35,eave,2,'kirbyBrick',brick,0,()=>0,0);
 const grade=Y(...entry);
 if(s.k==='ubcEducation'){
  fillUp(G,[b.poly],eave,CO('#c3bdb0'));
  for(const tier of b.tiers)for(const rings of tier.s){
   fillUp(G,rings,tier.y1,CO('#dfdcd1'));
   for(const e of edgesOf(rings[0],(x,z)=>insideP(rings[0],x,z))){
    strip(G,e,eave,tier.y1,2,'kirbyBrick',brick,0,()=>0,0);
    part(e,e.L/2,tier.y1-.11,.09,e.L,.19,.22,'#c7b6a4');
    if(e.L<8)continue;
    const n=Math.round(e.L/3.25);
    for(let i=0;i<n;i++)for(const y of [eave+.59,eave+3.16])
     historicSash(G,e,(i+.5)*e.L/n,y,.08,1.32,1.72,2,2,'#c3b09a','#465457');
   }
  }
  // The covered approach runs east from the San Antonio driveway toward the alley.
  const u=clamp((entry[0]-front.ax)*front.ux+(entry[1]-front.az)*front.uz,.6,front.L+2.8);
  const portico={...front,ax:front.ax+front.nx*.95,az:front.az+front.nz*.95};
  const opening=grade+.10,roof=grade+3.0;
  historicRoof(G,portico,u-1.60,u+1.60,.75,-3.0,roof,roof+.91,0,[tile,'#95664f',trim]);
  for(const j of [-1,1]){
   part(portico,u+j*1.44,opening,.58,.36,roof-opening,.40,trim);
   part(portico,u+j*1.44,opening, .57,.49,.28,.49,'#bcb09b');
  }
  part(portico,u,roof-.24,.58,3.13,.24,.38,trim);
  // Roof of the narrow colonnade across the southern elevation.
  const walkway={...portico,ax:-325.0,az:149.35,ux:1,uz:.073,nx:-.073,nz:1};
  historicRoof(G,walkway,0,20.15,.70,-2.24,roof-.12,roof+.76,1.35,[tile,'#936348',tile]);
  for(let x=1;x<20;x+=3.04)part(walkway,x,opening,.58,.24,roof-opening-.09,.25,trim);
  return true;
 }

 const center=front.L*.5,n=[front.nx,0,front.nz];
 const span=front.L,peak=51.05;
 fillUp(G,[b.poly],eave-.025,CO(tile));
 // Match the street gable to its full surveyed wall. The cross wing and
 // low southern wing use their own ridges traced from the city aerial.
 historicRoof(G,front,.16,span-.16,.12,-34.6,eave,peak,0,
  ['#956850','#795448',brick]);
 surveyedRoof(G,[[-279.6,128.95],[-261.6,130.42],[-263.52,156.72],[-280.38,155.26]],front,
  eave+.04,peak-.08,'side',tile);
 const lowWing=[[-287.9,151.3],[-277.7,152.1],[-278.4,166.8],[-276.9,166.9],[-277.7,176],[-291,174.8]];
 surveyedRoof(G,lowWing,front,eave-.01,eave+1.19,'hip','#9a6a51');
 // Four cast-stone piers separate three glazed bays and their entry doors.
 const arch=(u,y,w,h,r,off,color)=>{
  const p=(x,j)=>PT(front,u+x,y+j,off);
  qf(G,p(-w/2,0),p(w/2,0),p(w/2,h-r),p(-w/2,h-r),n,CO(color));
  for(let i=0;i<14;i++){
   const a=Math.PI*i/14,c=Math.PI*(i+1)/14;
   tf(G,p(0,h-r),p(w/2*Math.cos(a),h-r+r*Math.sin(a)),
    p(w/2*Math.cos(c),h-r+r*Math.sin(c)),n,CO(color));
  }
 };
 const base=grade+.43, glass=base+3.52;
 for(const u of [center-3.04,center,center+3.04]){
  arch(u,base,2.5,2.77,.47,.25,trim);
  arch(u,base+.07,1.94,2.48,.36,.31,'#2f2b29');
  part(front,u,base+.08,.34,.062,2.12,.04,'#51453b');
  for(const side of [-1,1])part(front,u+side*.29,base+.89,.36,.20,.035,.048,'#c2b1a1');
  arch(u,glass-.16,2.71,5.02,1.18,.26,trim);
  arch(u,glass,2.17,4.63,.95,.33,'#344956');
  for(const offset of [-.64,0,.64])
   part(front,u+offset,glass,.36,.045,offset===0?4.54:4.26,.036,'#b6ad9b');
  for(const y of [.75,1.87,3.18])part(front,u,glass+y,.37,2.12,.061,.037,'#a69e90');
  for(const [x,y] of [[-.37,1.33],[.37,1.33],[0,2.63],[0,3.91]]){
   const p=(dx,dy)=>PT(front,u+x+dx,glass+y+dy,.365);
   const d=.16;
   qf(G,p(0,-d),p(d,0),p(0,d),p(-d,0),n,CO('#697880'));
  }
 }
 for(const u of [center-4.40,center-1.52,center+1.52,center+4.40]){
  part(front,u,base+.05,.25,.56,7.98,.43,trim);
  for(const y of [.24,2.43,3.27,7.82])
   part(front,u,base+y,.37,.75,.17,.54,'#bcb2a0');
  part(front,u,base+8.21,.29,.49,.49,.38,'#b2a896');
 }
 for(const y of [base+3.05,base+8.07,base+8.71])
  part(front,center,y,.31,9.75,.21,.56,trim);
 arch(center,base+8.91,2.83,4.73,1.29,.175,trim);
 historicSash(G,front,center,base+9.20,.25,1.53,2.03,2,3,'#b6aa93','#405361');
 arch(center,base+11.33,1.01,1.44,.58,.28,dark);
 for(let i=0;i<3;i++)
  part(front,center,grade-.14+i*.17,1.36-i*.28,9.46,.25,.50,'#b8ad98');
 return true;
}

function parkPlaceApartments(b,s){
 const G=gOf(GA,b.cx,b.cz),outline=b.poly,edges=edgesOf(outline,(x,z)=>insideP(outline,x,z));
 const north=edges.find(e=>e.nz<-.85),east=edges.find(e=>e.nx>.85);
 if(!north||!east||outline.length!==4)return false;
 const eave=b.roof,plinth=eave-9.47,trim='#cec3b3',brick=b.col;
 for(const e of edges){
  const base=yMinAlong(e)-.28;
  strip(G,e,base,plinth,1,'flat','#bfbfb8',0,()=>0,0);
  strip(G,e,plinth,eave,3,'kirbyBrick',brick,0,()=>0,0);
  midrisePart(G,e,e.L/2,eave-.13,.25,e.L+.34,.19,.57,trim);
  const n=Math.round(e.L/4.08),step=e.L/n,balcony=e===east||e===north;
  for(let i=0;i<n;i++)for(const level of [0,1,2]){
   const u=step*(i+.5),y=plinth+.55+level*2.98,hasDeck=balcony&&(i===1||i===n-2);
   historicSash(G,e,u,hasDeck?y-.34:y,.07,hasDeck?1.85:1.36,hasDeck?2.43:1.56,2,2,trim,'#586a71');
   if(hasDeck){
    midrisePart(G,e,u,y-.57,.53,2.94,.25,1.27,trim);
    midriseRail(G,e,u-1.46,u+1.46,y-.34,1.16,'#666962');
   }
  }
 }
 const [cx,cz]=[b.cx,b.cz],ridge=outline.map(([x,z])=>[lerp(cx,x,.72),lerp(cz,z,.58)]);
 const well=[[-914.64,-212.82],[-914.82,-209],[-929.09,-209.73],[-929,-213.73]];
 for(let i=0;i<4;i++){
  const j=(i+1)%4,p=([x,z],y)=>[x,y,z];
  const shade=i%2?'#68696b':'#54575a',insideShade=i%2?'#535657':'#606365';
  qf(G,p(outline[i],eave),p(outline[j],eave),p(ridge[j],eave+2.1),p(ridge[i],eave+2.1),UP,CO(shade));
  qf(G,p(ridge[i],eave+2.1),p(ridge[j],eave+2.1),p(well[j],eave+.03),p(well[i],eave+.03),UP,CO(insideShade));
  const x=well[j][0]-well[i][0],z=well[j][1]-well[i][1],len=Math.hypot(x,z);
  qf(G,p(well[i],eave+.03),p(well[j],eave+.03),p(well[j],eave-1.45),p(well[i],eave-1.45),
   [-z/len,0,x/len],CO('#47494a'));
 }
 fillUp(G,[well],eave-1.45,CO('#30373b'));
 const e=east,u=e.L*.35,[gx,,gz]=PT(e,u,0,.25),garageY=Y(gx,gz);
 midrisePart(G,e,u,garageY-.18,.075,4.26,2.69,.21,'#303333');
 for(let i=0;i<12;i++)midrisePart(G,e,u+4.1*(i/11-.5),garageY-.13,.21,.055,2.56,.056,'#5b5c55');
 const y=Y(...b.entrance),door=clamp((b.entrance[0]-north.ax)*north.ux+(b.entrance[1]-north.az)*north.uz,2.1,north.L-2.1);
 midrisePart(G,north,door,y,.18,2.05,2.61,.28,'#383e3c');
 midrisePart(G,north,door,y+2.48,.44,2.91,.18,.97,trim);
 s._sign=sign(north,door,y+2.91,.31,s.sign.i,s.sign.c,.21);
 return true;
}

function piazzaNavona(b,s){
 const G=gOf(GA,b.cx,b.cz),outline=b.poly,roof=b.roof;
 const edges=edgesOf(outline,(x,z)=>insideP(outline,x,z));
 const front=edges.find(e=>e.nz<-.84&&e.L>9&&e.mx>-610&&e.mx<-603);
 if(!front)return false;
 const [x,z]=b.entrance,grade=Y(x,z),podium=b.mid+6.62;
 const u=clamp((x-front.ax)*front.ux+(z-front.az)*front.uz,2.6,front.L-2.6);
 const trim='#d6c9b3',band='#a35e4a',glass='#48676e';
 const part=(e,u,y,d,w,h,dd,col)=>midrisePart(G,e,u,y,d,w,h,dd,col);
 for(const e of edges){
  strip(G,e,yMinAlong(e)-.3,podium,2,'kirbyBrick','#d0c6ac',0,()=>0,0);
  strip(G,e,podium,roof,5,'kirbyBrick','#b38370',0,()=>0,0);
  part(e,e.L/2,roof-.16,.17,e.L+.19,.22,.43,band);
  for(const y of [podium,podium+2.72,podium+11.53])
   part(e,e.L/2,y,.19,e.L,.17,.39,band);
  if(e.L<4.4)continue;
  const n=Math.max(1,Math.round(e.L/4.1)),step=e.L/n,street=e.nz<-.85;
  for(let i=0;i<n;i++){
   const j=(i+.5)*step;
   if(e===front&&Math.abs(j-u)<3.06)continue;
   if(street)for(const y of [grade+1.0,grade+3.83]){
    part(e,j,y,.11,step*.94,1.15,.15,band);
    part(e,j,y+.095,.199,step*.90,.96,.078,'#373f41');
    for(let k=0;k<7;k++)part(e,j+step*.12,y+.16+k*.118,.252,step*.64,.046,.12,'#69777a');
   }
   for(let f=0;f<5;f++){
    const y=podium+.52+f*2.82,balcony=i%3===(street?1:0);
    historicSash(G,e,j,y-(balcony?.29:0),.084,balcony?1.80:1.38,balcony?2.02:1.50,2,2,trim,glass);
    if(balcony){
     part(e,j,y-.44,.55,step*.81,.20,1.28,trim);
     for(let k=0;k<7;k++)part(e,j,y-.19+k*.135,1.18,step*.81,.034,.06,'#899091');
     for(const d of [-1,1])part(e,j+d*step*.39,y-.20,1.18,.045,.95,.06,'#899091');
    }
   }
  }
 }
 // The glazed stair stack centers on the red entrance and slim steel canopy.
 const entryTop=roof-.49,base=grade+3.43,width=4.03;
 part(front,u,grade,.15,4.24,2.82,.24,trim);
 part(front,u,grade+.07,.291,2.13,2.59,.11,'#95413a');
 for(const j of [-1,1]){
  part(front,u+j*1.61,grade+.07,.29,.68,2.58,.086,glass);
  part(front,u+j*.19,grade+1.14,.367,.055,.28,.05,'#bac0ba');
 }
 part(front,u,grade+.07,.373,.037,2.58,.042,'#6f3930');
 part(front,u,grade+3.02,.90,7.26,.22,1.77,'#3e3b3a');
 part(front,u,base,.186,width,entryTop-base,.19,'#d8d6cc');
 part(front,u,base+.12,.306,width-.24,entryTop-base-.26,.081,'#42626d');
 for(let i=0;i<=4;i++)
  part(front,u+width*(i/4-.5),base,.369,.058,entryTop-base,.054,'#c6c6bf');
 for(let y=base;y<entryTop;y+=1.18)
  part(front,u,y,.375,width,.061,.058,'#babdb8');
 s._sign=sign(front,u,grade+2.84,.34,s.sign.i,s.sign.c,.42);
 for(const j of [-1,1]){
  const walk=[PT(front,u+j*1.80-.51,0,.42),PT(front,u+j*1.80+.51,0,.42),
   PT(front,u+j*1.80+.51,0,3.0),PT(front,u+j*1.80-.51,0,3.0)];
  for(const p of walk)p[1]=Y(p[0],p[2])+.095;
  qf(G,...walk,UP,CO('#a96552'));
 }
 // The aerial shows the long, open atrium through the center of the roof.
 const atrium=[[-619.8,-493.55],[-594.2,-491.77],[-594.5,-487.24],[-620.1,-488.96]].reverse();
 fillUp(G,[outline,atrium],roof,CO('#9fa09c'));
 fillUp(G,[atrium],podium+.15,CO('#bcb29e'));
 for(const e of edgesOf(atrium,(x,z)=>!insideP(atrium,x,z))){
  strip(G,e,podium+.15,roof,5,'kirbyBrick','#bfab97',0,()=>0,0);
  part(e,e.L/2,roof-.04,.015,e.L,.37,.27,'#b0aaa1');
  if(e.L<12)continue;
  const n=Math.round(e.L/3.05);
  for(let i=0;i<n;i++)for(let f=0;f<5;f++)
   historicSash(G,e,(i+.5)*e.L/n,podium+.74+f*2.77,.064,1.23,1.53,2,1,trim,'#545d5e');
 }
 for(const [rx,rz,count] of [[-628,-497,3],[-627,-487,3],[-610,-495.4,4],[-585,-495,3],[-587,-486,3],[-608,-483,4],[-597,-481,3],[-586,-476,4]]){
  for(let i=0;i<count;i++)box(G,rx+i*.95,roof,rz+i%2*.80,.67,.43,.74,CO('#737571'));
 }
 return true;
}

function saladoApartmentBlock(b,s){
 const G=gOf(GA,b.cx,b.cz),outline=b.poly,edges=edgesOf(outline,(x,z)=>insideP(outline,x,z));
 const [x,z]=b.entrance,grade=Y(x,z),[nx,nz]=s.facing;
 const distance=e=>segDist(x,z,[e.ax,e.az,e.ax+e.ux*e.L,e.az+e.uz*e.L])[0];
 const front=edges.filter(e=>e.L>5.2&&e.nx*nx+e.nz*nz>.82).sort((a,c)=>distance(a)-distance(c))[0];
 if(!front)return false;
 const casa=s.k==='casaSalado',big=s.k==='bigSalado',little=s.k==='littleSalado',place=s.k==='saladoPlace';
 const levels=big?4:place?3:2,eave=little?b.roof-3.2:b.roof;
 const first=casa?b.mid-.02:place?grade+.09:eave-levels*3.03;
 const trim=big?'#d7d7ce':little?'#a1b5b8':place?'#d8d2c3':'#4b4946';
 const wall=big?'#a6a8a5':little?'#6b99b2':place?'#f7f3e7':'#faf9f5';
 const part=(e,u,y,d,w,h,dd,c)=>midrisePart(G,e,u,y,d,w,h,dd,c);
 const entry=clamp((x-front.ax)*front.ux+(z-front.az)*front.uz,place?2.4:1.8,front.L-(place?2.4:1.8));
 for(const e of edges){
  const bottom=yMinAlong(e)-.28,east=e.nx>.76,west=e.nx<-.76;
  const stone=little?first+2.9:big?first+3.05:eave;
  if(little||big)strip(G,e,bottom,stone,1,big?'flat':'dosRiosStone',big?'#a6a5a0':'#cbbda0',0,()=>0,0);
  const start=little||big?stone:bottom;
  if(place&&e===front){
   const shifted=(u,L)=>({...e,ax:e.ax+e.ux*u,az:e.az+e.uz*u,L});
   const opening=1.79;
   for(const [u,length] of [[0,entry-opening],[entry+opening,e.L-entry-opening]])
    strip(G,shifted(u,length),start,eave,3,'dosRiosStone',wall,0,()=>0,0);
   strip(G,shifted(entry-opening,2*opening),start,eave,3,'dosRiosStone','#afa997',0,()=>0,-1.18);
  }else strip(G,e,start,eave,little?2:levels,little?'saladoLaps':big?'flat':place?'dosRiosStone':'casaWhiteBrick',wall,0,()=>0,0);
  if(!little)part(e,e.L*.5,eave-.15,.12,e.L+.12,.17,casa?.59:.28,casa?'#494643':trim);
  if(e.L<4.5)continue;
  const bays=Math.max(1,Math.round(e.L/(casa?5.39:big?4.42:3.72))),pitch=e.L/bays;
  for(let i=0;i<bays;i++){
   const u=(i+.5)*pitch,stairs=e===front&&Math.abs(entry-u)<pitch*.43;
   if(stairs&&(!casa))continue;
   for(let k=0;k<levels;k++){
    const y=first+.57+k*(casa?2.79:2.96);
    const balcony=casa?k===1&&(east||west):big?k>0&&east&&i%2===1:place?k>0&&east:false;
    const w=casa?1.85:big?1.30:1.4;
    if(casa)part(e,u,y-.06,.044,w+.12,balcony?2.0:1.61,.096,'#4b4845');
    historicSash(G,e,u,y,.115,w,balcony?1.83:1.34,2,1,trim,'#53646b');
    if(balcony){
     const d=casa?.54:.72,reach=casa?1.02:1.40,span=Math.min(pitch-.33,w+.52);
     part(e,u,y-.175,d,span,.17,reach,'#575451');
     midriseRail(G,e,u-span/2,u+span/2,y-.02,reach,'#44494b');
    }
   }
   if(casa&&(east||west)&&pitch>4.3){
    for(const h of [.94,3.87])for(let c=0;c<3;c++)for(let r=0;r<3;r++)
     part(e,u+pitch*.37+c*.112,first+h+r*.13,.064,.066,.066,.07,'#645f55');
   }
  }
 }
 if(little){
  surveyedRoof(G,outline,front,eave,b.roof,'hip','#6b686c');
  // This side meets the parking area toward San Pedro. The stairs rise
  // along the blue upper façade to its landing.
  part(front,entry,grade+.07,.21,1.06,2.22,.19,'#a65340');
  const land=first+2.93;
  part(front,entry,land-.13,.77,2.16,.205,1.49,'#666f6f');
  midriseRail(G,front,entry-1.05,entry+1.05,land,1.43,'#323c41');
  for(let i=0;i<11;i++){
   const y=lerp(grade+.20,land-.13,i/10),u=entry-3.1+i*.216;
   part(front,u,y,1.25,.30,.11,.85,'#6e7371');
  }
  return true;
 }
 fillUp(G,[outline],eave,CO(casa?'#686663':big?'#c6c4bc':'#686467'));
 if(casa){
  const gate={...front,ax:-578.25,az:-641.06,ux:-.073,uz:1,nx:1,nz:.073,L:4.08};
  const y=Y(-576.7,-639.1);
  for(let i=0;i<23;i++)part(gate,.12+i*.175,y,.05,i%11===0?.077:.034,2.03,.047,'#4f5050');
  for(const h of [.18,1.67,1.98])part(gate,2.08,y+h,.05,4.03,.046,.045,'#454749');
  const court=[[-603.04,-650.2],[-591.13,-649.3],[-592.40,-630.37],[-604.12,-631.22]];
  const ground=court.map(([a,c])=>[a,Y(a,c)+.10,c]);
  qf(G,...ground,UP,CO('#aaa08c'));
  const garden=[[-600.75,-648],[-595.39,-647.64],[-595.88,-640.76],[-601.28,-641.17]];
  qf(G,...garden.map(([a,c])=>[a,Y(a,c)+.125,c]),UP,CO('#666d49'));
  for(const [a,c] of [[-608,-654],[-596,-654],[-583.2,-646.5],[-609.8,-625.8],[-583.8,-625.4]])
   for(let q=0;q<3;q++)box(G,a+q*.9,eave,c+q*.22,.66,.38,.64,CO('#595b55'));
  return true;
 }

 const dark='#414748';
 if(big){
  part(front,entry,grade+.07,.11,4.86,2.64,.20,dark);
  for(let i=0;i<29;i++)part(front,entry+4.64*(i/28-.5),grade+.08,.239,.034,2.59,.031,'#747875');
  for(const h of [.15,1.55,2.55])part(front,entry,grade+h,.258,4.75,.056,.063,'#6c756f');
  for(const i of [-1,1])part(front,entry+i*2.62,grade,.46,.61,3.05,.63,'#bdbdb5');
  part(front,entry,grade+2.69,.42,5.87,.43,.69,'#b8b7af');
  for(const i of [-1,1]){
   const u=clamp(entry+i*3.25,1.2,front.L-1.2);
   for(let k=1;k<4;k++){
    const y=first+k*3.03+.43;
    const vertical=1.92;
    part(front,u,y-.17,.10,1.55,vertical+.35,.14,'#d9d9d0');
    historicSash(G,front,u,y,.19,.96,vertical,2,2,'#d6d7cd','#536870');
   }
  }
  for(const [a,c] of [[-593,-615],[-580,-610],[-583,-604],[-591,-605]])
   for(let i=0;i<3;i++)box(G,a+i*.94,eave,c,.62,.38,.62,CO('#888983'));
  return true;
 }
 // Limestone entrance piers frame the recessed stair and its stacked landings.
 const width=3.58;
 part(front,entry,grade-.17,-.54,width,.19,1.48,'#b2aaa0');
 for(const side of [-1,1])
  part(front,entry+side*(width/2-.075),grade,-.53,.15,eave-grade-.22,1.4,'#b8ad93');
 for(const j of [-1,1]){
  const u=entry+j*2.02;
  part(front,u,grade-.10,.29,.62,eave-grade-.04,.73,wall);
  for(let h=.23;h<eave-grade-.2;h+=.24)
   part(front,u,grade+h,.669,.58,.027,.027,'#a9a38d');
 }
 for(const h of [2.79,5.73]){
  part(front,entry,grade+h,.47,width,.34,1.11,trim);
  midriseRail(G,front,entry-width*.5,entry+width*.5,grade+h+.32,.985,'#43494b');
 }
 s._sign=sign(front,entry,grade+2.985,.29,s.sign.i,s.sign.c,1.04);
 return true;
}

function saladoCornerDuplex(b,s){
 const G=gOf(GA,b.cx,b.cz),poly=b.poly,edges=edgesOf(poly,(x,z)=>insideP(poly,x,z));
 const [x,z]=b.entrance,grade=Y(x,z);
 const distance=e=>segDist(x,z,[e.ax,e.az,e.ax+e.ux*e.L,e.az+e.uz*e.L])[0];
 const front=edges.filter(e=>e.nx>.85&&e.L>6.5).sort((a,c)=>distance(a)-distance(c))[0];
 if(!front)return false;
 const eave=grade+5.68,roof=Math.min(Math.max(eave+.55,b.roof),grade+7.53),trim='#e2ded0';
 const part=(e,u,y,d,w,h,dd,c)=>midrisePart(G,e,u,y,d,w,h,dd,c);
 for(const e of edges){
  const bottom=yMinAlong(e)-.24,band=grade+2.52;
  strip(G,e,bottom,band,1,'casaWhiteBrick','#817f72',0,()=>0,0);
  strip(G,e,band,eave,1,'flat','#989285',0,()=>0,0);
  part(e,e.L/2,eave-.19,.37,e.L+.35,.16,.91,'#3e4442');
  part(e,e.L/2,eave-.28,.23,e.L+.21,.135,.67,trim);
  const boards=Math.max(1,Math.round(e.L/.28));
  for(let i=1;i<boards;i++)part(e,e.L*i/boards,band,.066,.030,eave-band-.04,.017,'#6d6b60');
  if(e.L<4.9)continue;
  for(const t of [.29,.62]){
   const u=e.L*t;
   historicSash(G,e,u,grade+.99,.088,1.48,1.06,2,1,trim,'#454d50');
   historicSash(G,e,u,grade+3.60,.088,1.56,1.30,2,1,trim,'#454d50');
   if(e===front){
    part(e,u,grade+3.45,.18,1.82,.139,.39,trim);
    for(const j of [-1,0,1])part(e,u+j*.51,grade+3.28,.15,.11,.18,.27,trim);
   }
  }
 }
 surveyedRoof(G,poly,front,eave,roof,'hip','#65615e');
 const L=front.L,u=L*.84,railEdge=L-1.06,landing=grade+2.65;
 part(front,u,grade+.06,.11,1.12,2.24,.18,trim);
 part(front,u-.76,grade+1.73,.21,.10,.25,.145,'#4c4940');
 part(front,u-.76,grade+1.78,.30,.082,.14,.031,'#c89453');
 part(front,railEdge,landing,.92,2.13,.22,1.46,'#414547');
 part(front,railEdge+.66,grade,.96,.39,2.67,.44,'#b7aa8e');
 for(let f=0;f<10;f++)part(front,railEdge-.97+f*.176,grade+.18+f*.237,.84,.26,.12,.85,'#4b5050');
 midriseRail(G,front,railEdge-1,railEdge+1,landing+.20,1.62,'#373b3b');
 part(front,L*.49,grade-.15,1.77,L+.24,.50,.34,'#b2a78f');
 s._sign=sign(front,u,grade+3.46,.22,s.sign.i,s.sign.c,.23);
 return true;
}

function saladoDetachedCarport(b){
 const G=gOf(GA,b.cx,b.cz),poly=b.poly,edges=edgesOf(poly,(x,z)=>insideP(poly,x,z));
 const front=edges.find(e=>e.nx<-.82&&e.L>4);
 if(!front)return false;
 const grade=Y(b.cx,b.cz),eave=grade+3.20,wall='#9daaa5',trim='#e3e0d5';
 const depth=Math.max(...poly.map(([x,z])=>-((x-front.ax)*front.nx+(z-front.az)*front.nz)));
 historicRoof(G,front,-.22,front.L+.22,.28,-depth-.28,eave,eave+1.60,0,['#646263','#646263',wall]);
 fillUp(G,[poly],grade+.04,CO('#a39e91'));
 for(const u of [.30,front.L-.30])for(const d of [-.24,-depth+.24]){
  const [x,,z]=PT(front,u,0,d),y=Y(x,z);
  midrisePart(G,front,u,y,d,.42,eave-y,.43,wall);
  midrisePart(G,front,u,eave-.28,d,.49,.25,.50,trim);
 }
 for(const d of [-.20,-depth+.20])
  midrisePart(G,front,front.L*.5,eave-.31,d,front.L,.31,.35,trim);
 return true;
}

function superCoop(b,s){
 const G=gOf(GA,b.cx,b.cz),outer=b.poly,edges=edgesOf(outer,(x,z)=>insideP(outer,x,z));
 const eave=b.top-1.17,podium=b.roof,trim='#d2d4cc',red='#a85849',glass='#56767d';
 const part=(e,u,y,d,w,h,depth,c)=>midrisePart(G,e,u,y,d,w,h,depth,c);
 const front=edges.filter(e=>e.nx<-.85&&e.L>6).sort((a,b)=>Math.abs(a.mz-333)-Math.abs(b.mz-333))[0];
 if(!front)return false;
 for(const e of edges){
  strip(G,e,yMinAlong(e)-.24,podium,3,'flat','#aba9a6',0,()=>0,0);
  strip(G,e,podium,eave,5,'saladoLaps',red,0,()=>0,0);
  const n=Math.max(1,Math.round(e.L/2.75));
  for(let i=0;i<n;i++){
   const u=(i+.5)*e.L/n;
   for(let level=0;level<5;level++){
    if((i+level)%5===0)continue;
    const y=podium+.38+level*3.04+(i%2)*.31;
    historicSash(G,e,u,y,.086,.70,1.95,1,1,trim,glass);
   }
   if(e.nx>.85){
    for(let h=0;h<3;h++)part(e,u,b.mid+.45+h*2.43,.08,e.L/n*.75,.95,.12,'#596264');
   }
  }
 }
 const u=front.L*.50,grade=Y(...b.entrance);
 part(front,u,podium-.15,.18,Math.min(3.26,front.L*.45),eave-podium+.42,.39,'#cdd2ce');
 part(front,u,grade+.19,.25,2.7,2.62,.22,'#465b5c');
 part(front,u,grade+2.85,1.16,5.53,.23,2.43,'#8d4a3a');
 for(const t of [-.38,.38]){
  const k=u+t*front.L;
  part(front,k,grade-.04,2.10,.18,2.91,.19,'#8d4a3a');
  for(let i=0;i<4;i++)part(front,k,podium+2.94+i*.27,.28,1.37,.051,.063,'#82934e');
 }
 s._sign=sign(front,u,grade+2.64,.31,s.sign.i,s.sign.c,.37);
 const court=[[-427.0,326.1],[-415.8,327.0],[-416.9,342.5],[-428.1,341.6]];
 fillUp(G,[outer,court],eave-.047,CO('#959995'));
 fillUp(G,[court],podium+.09,CO('#b3a483'));
 for(const e of edgesOf(court,(x,z)=>!insideP(court,x,z))){
  strip(G,e,podium,eave,5,'flat','#b6bd50',0,()=>0,0);
  for(let f=0;f<4;f++){
   const y=podium+.11+f*3.11;
   part(e,e.L*.5,y,.44,e.L,.20,.93,'#d4c5a6');
   part(e,e.L*.5,y+.18,.91,e.L,.88,.047,'#bfc4bb');
   for(let u=.32;u<e.L;u+=1.53)
    part(e,u,y+.20,.942,.043,.90,.06,'#828a85');
   for(let u=1.5;u<e.L;u+=2.9)historicSash(G,e,u,y+.39,.064,.92,1.67,2,1,'#ab9b60','#4f6266');
  }
 }
 const landing=podium+3.18;
 for(let i=0;i<15;i++)
  box(G,-418.45-i*.28,podium+.07+i*.207,339.05,1.32,.17,.34,CO('#8c927e'),Math.PI/2);
 box(G,-422.63,landing-.14,339.05,.67,.18,1.3,CO('#949a85'));
 for(const z of [332.2,334.4]){
  box(G,-426.18,podium+.80,z,1.72,.10,.73,CO('#934f3d'));
  for(const dz of [-.58,.58])
   box(G,-426.18,podium+.48,z+dz,1.76,.07,.25,CO('#9b4f3e'));
  for(const dx of [-.58,.58])
   box(G,-426.18+dx,podium+.09,z,.10,.72,.71,CO('#615951'));
 }
 const roof=[[-438.6,315.5],[-405.4,318.4],[-408.7,352.5],[-441.5,349.8]];
 for(let i=0;i<4;i++){
  const j=(i+1)%4,p=([x,z],y)=>[x,y,z];
  qf(G,p(roof[i],eave),p(roof[j],eave),p(court[j],b.top),p(court[i],b.top),UP,CO(i%2?'#8b9090':'#a2a5a0'));
 }
 box(G,-409.8,eave,337,6.0,1.86,12.0,CO('#a8a9a3'),.077);
 return true;
}

function vanderbiltCondos(b,s){
 const G=gOf(GA,b.cx,b.cz),outline=b.poly,edges=edgesOf(outline,(x,z)=>insideP(outline,x,z));
 const street=edges.filter(e=>e.nz>.84&&e.L>4.1);
 const front=street.sort((a,b)=>Math.abs(a.mx+792)-Math.abs(b.mx+792))[0];
 if(!front)return false;
 const grade=Y(...b.entrance),eave=b.roof-2.52,trim='#c6c9c7',brick='#c1af9d',roof='#656361';
 const part=(e,u,y,d,w,h,dd,c)=>midrisePart(G,e,u,y,d,w,h,dd,c);
 for(const e of edges){
  const bottom=yMinAlong(e)-.27,n=Math.max(1,Math.round(e.L/3.92)),step=e.L/n;
  const parking=e.nz>.84&&e.mx<-802;
  strip(G,e,parking?grade+2.58:bottom,eave,3,'dosRiosStone',brick,0,()=>0,0);
  if(parking){
   const inner={...e,ax:e.ax-e.nx*1.58,az:e.az-e.nz*1.58};
   strip(G,inner,bottom,grade+2.61,1,'flat','#5a5651',0,()=>0,0);
   for(let i=0;i<=n;i++)part(e,i*step,bottom,.075,.43,grade+2.70-bottom,.44,'#a89781');
  }
  part(e,e.L*.5,eave-.16,.10,e.L+.10,.20,.25,trim);
  for(let i=0;i<n;i++){
   const u=(i+.5)*step;
   for(let f=parking?1:0;f<3;f++){
    const y=grade+.45+f*2.79;
    if(y+1.61>eave-.18)continue;
    historicSash(G,e,u,y,.10,Math.min(1.45,step*.71),1.60,3,3,'#c1c6c3','#4e6668');
   }
  }
  if(e.nz>.84&&e.L>6){
   const u=e.L*.57,w=Math.min(1.93,e.L*.25);
   part(e,u,grade+2.61,.123,w,eave-grade-2.55,.23,trim);
   historicRoof(G,e,u-w/2-.12,u+w/2+.12,.28,-1.37,eave-.11,eave+.84,0,[roof,roof,trim]);
   part(e,u,eave-.17,.279,.35,.35,.049,'#555e60');
  }
 }
 const court=[[-803.2,35.8],[-797.0,36.2],[-797.8,46.5],[-803.9,46.0]];
 fillUp(G,[outline,court],eave-.015,CO(roof));
 fillUp(G,[court],grade+.56,CO('#9a9387'));
 for(const e of edgesOf(court,(x,z)=>!insideP(court,x,z))){
  strip(G,e,grade+.56,eave,3,'dosRiosStone','#b6a896',0,()=>0,0);
  for(const y of [grade+2.73,grade+5.53]){
   part(e,e.L*.5,y,.30,e.L,.21,.65,trim);
   midriseRail(G,e,.09,e.L-.09,y+.22,.61,'#606061');
  }
 }
 for(const [ring,type] of [
  [[[-817.3,28.3],[-806.2,29.3],[-807.9,54.1],[-819,53.0]],'hip'],
  [[[-795.6,29.4],[-783,31.0],[-784.8,55.7],[-796.9,54.3]],'hip'],
  [[[-807.6,29.8],[-794.8,30.6],[-794.9,35.8],[-807.9,34.8]],'side'],
  [[[-808,46.6],[-796.2,47.6],[-796.8,55],[-808.6,54.2]],'side'],
 ])surveyedRoof(G,ring,front,eave,b.roof,type,roof);
 const u=front.L*.49;
 part(front,u,grade+.11,.22,1.58,2.35,.32,'#424d4e');
 part(front,u,grade+3.02,.21,Math.min(2.62,front.L-.19),.67,.30,'#372720');
 s._sign=sign(front,u,grade+3.39,.29,s.sign.i,s.sign.c,.38);
 return true;
}

function overlookCondos(b){
 const G=gOf(GA,b.cx,b.cz),outline=b.poly,edges=edgesOf(outline,(x,z)=>insideP(outline,x,z));
 const front=edges.find(e=>e.nz>.84&&e.L>10);
 if(!front)return false;
 const eave=b.roof,base=b.mid,trim='#b4b4aa',glass='#576264',roof='#625f5c';
 const part=(e,u,y,d,w,h,dd,c)=>midrisePart(G,e,u,y,d,w,h,dd,c);
 for(const e of edges){
  const grade=yMinAlong(e)-.21,deckSide=(e.nz<-.65||e.nx<-.78)&&e.L>5.7;
  strip(G,e,grade,eave,3,'saladoLaps',deckSide?'#a7a49b':'#8a8b84',0,()=>0,0);
  part(e,e.L*.5,eave-.14,.18,e.L+.22,.23,.45,trim);
  const n=Math.max(1,Math.round(e.L/4.62)),pitch=e.L/n;
  for(const level of [base-.31,base+2.44,base+5.18]){
   if(level+1.85>=eave-.20||level<grade+.10)continue;
   for(let i=0;i<n;i++)historicSash(G,e,(i+.5)*pitch,level,.08,Math.min(1.73,pitch*.71),1.55,2,1,trim,glass);
   if(deckSide){
    const depth=level<base?1.88:1.36,w=e.L-.32;
    part(e,e.L*.5,level-.24,depth*.51,w,.28,depth+.09,'#816b51');
    for(let i=0;i<Math.ceil(e.L/.28);i++){
     const u=.25+i*.28;
     if(u<e.L-.20)part(e,u,level+.056,depth-.051,.040,.94,.040,'#454b49');
    }
    part(e,e.L*.5,level+1.0,depth-.04,w,.052,.071,'#474d4a');
   }
  }
 }
 fillUp(G,[outline],eave-.027,CO(roof));
 const wings=[
  [[[-698.1,-650.8],[-685,-649.9],[-687.3,-627.0],[-700.3,-628.1]],'side',51.6],
  [[[-687.1,-640.8],[-672.5,-639.8],[-673.8,-620.4],[-688.4,-621.2]],'side',51.4],
  [[[-701.8,-624.1],[-674.4,-622.0],[-675.8,-609.8],[-702.5,-611.6]],'front',53.9],
 ];
 for(const [ring,form,y] of wings)surveyedRoof(G,ring,front,eave,y,form,roof);
 const u=front.L*.67,grade=Y(...b.entrance);
 part(front,u,grade+.10,.16,1.19,2.23,.20,'#595e57');
 return true;
}

function nuecesMosqueHouses(b,s){
 const G=gOf(GA,b.cx,b.cz),outline=b.poly;
 const edges=edgesOf(outline,(x,z)=>insideP(outline,x,z));
 const north=s.k==='nuecesMosque',wall=north?'#e0d3a8':'#e5cd89',trim='#d6af58',roof='#565955';
 const street=edges.filter(e=>e.nx>.85&&(north?e.mz<321:e.mz>331));
 const front=street.sort((a,c)=>c.L-a.L)[0];
 if(!front)return false;
 const grade=Y(...b.entrance),floor=grade+(north?.55:.24),eave=floor+2.66;
 const part=(e,u,y,d,w,h,t,col)=>midrisePart(G,e,u,y,d,w,h,t,col);
 fillUp(G,[outline],eave-.09,CO('#777874'));
 for(const e of edges){
  strip(G,e,b.base,floor,1,'flat','#a5a08b',0,undefined,.002);
  strip(G,e,floor,eave,1,'saladoLaps',wall,64,undefined,.003);
  part(e,e.L/2,eave-.15,.038,e.L,.13,.105,trim);
  if(e.L<3)continue;
  const count=Math.max(1,Math.round(e.L/(e===front?2.25:4.15)));
  for(let i=0;i<count;i++){
   const u=e.L*(i+.5)/count;
   if(north&&e.nx>.85&&e.mz>=321)continue;
   if(!north&&e===front&&i===0)continue;
   historicSash(G,e,u,floor+.58,.045,.71,1.33,2,2,trim,'#526365');
  }
 }
 const u=front.L*.5;
 if(north){
  const back=-Math.max(...outline.map(([x,z])=>-((x-front.ax)*front.nx+(z-front.az)*front.nz)));
  historicRoof(G,front,-.27,front.L+.19,.28,back-.1,eave,b.roof,0,[roof,roof,wall]);
  historicRoof(G,front,front.L+.19,front.L+5.65,-1.72,back+.25,eave-.07,b.roof-.57,0,[roof,roof,wall]);
  part(front,u,eave+.38,.31,3.29,.68,.15,'#5375a2');
  s._sign=sign(front,u,eave+.71,.39,s.sign.i,s.sign.c,.395);

  // The low roof shelters a separate porch and blue entry steps beside the signed gable.
  const near=front.L+.25,far=front.L+5.89,mid=(near+far)/2;
  part(front,mid,floor-.18,.07,far-near,.18,2.9,'#a39b80');
  part(front,mid,eave-.12,.22,far-near+.23,.23,3.4,'#a08049');
  for(const post of [near+.27,far-.28])
   part(front,post,floor,1.34,.20,eave-floor-.14,.21,trim);
  part(front,near+1.60,floor+.82,1.33,2.45,.08,.09,trim);
  for(let i=0;i<13;i++)part(front,near+.41+i*.19,floor+.04,1.33,.040,.78,.041,'#dcc99c');
  for(let i=0;i<3;i++)part(front,far-.89,grade,1.60-i*.29,1.53,(i+1)*(floor-grade)/3,.31,'#496b88');

  // The sidewalk gate aligns with the porch rather than the forward gable.
  for(let i=0;i<46;i++){
   const pos=-.33+i*.198;
   if(pos>far-1.63)continue;
   const [x,,z]=PT(front,pos,0,2.28),y=Y(x,z);
   part(front,pos,y,2.28,.181,1.11,.067,'#dacfaa');
  }
 }else{
  // The southern house has a street-side pitched roof and a lower rear addition.
  const gable=edgesOf([[-468.46,331.79],[-469.17,342.40],[-476.57,341.88],[-475.87,331.28]],
   (x,z)=>insideP(outline,x,z)).find(e=>e.nx>.85&&e.L>10);
  if(gable)surveyedRoof(G,[[-468.46,331.79],[-469.17,342.40],[-476.57,341.88],[-475.87,331.28]],
   gable,eave,b.roof,'side',roof);
  const door=street.find(e=>e.mz>336&&e.mz<338);
  if(door){
   const p=.82;
   part(door,p,floor,.047,1.06,2.01,.12,'#9b743b');
   part(door,p,floor+.04,.126,.81,1.92,.055,'#655e47');
   part(door,p,floor-.16,.75,1.27,.17,1.34,'#849295');
  }
 }
 return true;
}

function gerhardSchochHouse(b){
 const G=gOf(GA,b.cx,b.cz),outline=b.poly,edges=edgesOf(outline,(x,z)=>insideP(outline,x,z));
 const front=edges.find(e=>e.nx>.85&&e.L>11);
 if(!front)return false;
 const grade=Y(...b.entrance),floor=grade+.63,upper=floor+3.05,eave=upper+2.88;
 const brick='#c9b18a',trim='#e9deca',red='#7d4940',roof='#5c5b65';
 const part=(e,u,y,d,w,h,t,col)=>midrisePart(G,e,u,y,d,w,h,t,col);
 const drawBrick=(e,y0,y1,d)=>strip(G,e,y0,y1,1,'wedgewoodBrick','#e3d8bb',64,undefined,d);
 for(const e of edges){
  if(e===front)continue;
  drawBrick(e,b.base,eave,.014);
  if(e.L<3.1)continue;
  const count=Math.max(1,Math.round(e.L/3.5));
  for(let i=0;i<count;i++)for(const y of [floor+.57,upper+.54])
   historicSash(G,e,e.L*(i+.5)/count,y,.07,.73,1.63,2,2,red,'#3d4749');
 }
 const bay=4.9;
 const section=(from,to,d)=>{
  const [ax,,az]=PT(front,from,0,d);
  return {...front,ax,az,L:to-from};
 };
 drawBrick(section(0,bay,.19),b.base,eave,.013);
 drawBrick(section(bay,front.L,-1.25),b.base,eave,.013);
 part(front,bay+.02,b.base,-.59,.20,eave-b.base,1.35,brick);
 for(const y of [floor,upper]){
  for(const u of [1.34,3.25])historicSash(G,front,u,y+.44,.26,.79,1.79,2,2,red,'#3e5254');
  for(const u of [bay+3.57,bay+6.21])historicSash(G,front,u,y+.35,-1.21,.69,1.72,2,2,red,'#3d4847');
  part(front,bay+1.47,y,-1.18,1.25,2.12,.15,red);
  historicSash(G,front,bay+1.47,y+.69,-1.073,.64,1.11,2,1,trim,'#536262');
  part(front,(bay+front.L)/2,y-.15,-.46,front.L-bay,.16,1.68,'#968a76');
  {
   const d=.36,posts=[bay+.19,bay+2.63,bay+5.09,front.L-.17];
   part(front,(bay+front.L)/2,y+2.61,d,front.L-bay,.27,.20,trim);
   for(const u of posts){
    part(front,u,y,d,.135,2.61,.145,trim);
    part(front,u,y+2.36,d,.23,.23,.21,trim);
   }
   for(let i=0;i<posts.length-1;i++){
    const a=posts[i]+.12,c=posts[i+1]-.12;
    if(y===floor&&i===0)continue;
    part(front,(a+c)/2,y+.78,d,c-a,.068,.077,trim);
    for(const pair of [[a,c],[c,a]]){
     qf(G,PT(front,pair[0],y+.08,d),PT(front,pair[1],y+.75,d),
      PT(front,pair[1],y+.818,d),PT(front,pair[0],y+.15,d),[front.nx,0,front.nz],CO(trim));
    }
   }
  }
 }
 const entry=bay+1.47;
 for(let i=0;i<4;i++)part(front,entry,grade,.92-i*.28,1.36,(i+1)*(floor-grade)/4,.32,'#a4998b');
 const pitch=[roof,roof,'#855354'];
 const depth=Math.max(...outline.map(([x,z])=>-((x-front.ax)*front.nx+(z-front.az)*front.nz)));
 fillUp(G,[outline],eave-.011,CO(roof));
 surveyedRoof(G,outline,front,eave,b.roof-.49,'hip',roof);
 historicRoof(G,front,-.16,bay+.32,.66,-depth*.61,eave,b.roof,0,pitch);

 // Low brick piers and iron pickets frame the sidewalk gate.
 const fenceY=grade-.03;
 for(const u of [.10,3.77,bay+.45,bay+2.73,front.L-.20])
  part(front,u,fenceY,2.35,.40,1.47,.41,brick);
 for(let u=.26;u<front.L-.22;u+=.22){
  if(Math.abs(u-entry)<.68)continue;
  part(front,u,fenceY,2.38,.039,1.26,.039,'#414f50');
 }
 for(const [a,c] of [[.10,entry-.70],[entry+.70,front.L-.20]])
  part(front,(a+c)/2,fenceY+.94,2.38,c-a,.055,.061,'#414f50');
 return true;
}

function west22PearlHouses(b,s){
 const G=gOf(GA,b.cx,b.cz),outline=b.poly;
 const edges=edgesOf(outline,(x,z)=>insideP(outline,x,z)),rear=s.k==='west22Rear';
 const front=edges.filter(e=>e.nz*(rear?-1:1)>.86).sort((a,c)=>c.L-a.L)[0];
 if(!front)return false;
 const hornsby=s.k==='west22Hornsby',wall=b.col,trim=hornsby?'#e9e4d4':rear?'#b5aa9c':'#c3c6b7';
 const sash=hornsby?'#8faaa7':trim,glass='#566663',roof=b.roofColor;
 const grade=Y(front.mx+front.nx*.68,front.mz+front.nz*.68),floor=grade+(hornsby?.67:.16);
 const eave=rear?b.roof-1.35:Math.min(b.roof-1.54,floor+(hornsby?5.55:5.8));
 const depth=Math.max(...outline.map(([x,z])=>-((x-front.ax)*front.nx+(z-front.az)*front.nz)));
 const part=(e,u,y,d,w,h,t,col)=>midrisePart(G,e,u,y,d,w,h,t,col);
 const porchEnd=front.L*.57,porchTop=floor+2.62;
 const siding=(e,y0,y1,offset)=>strip(G,e,y0,y1,1,'saladoLaps',wall,64,undefined,offset);
 for(const e of edges){
  strip(G,e,b.base,floor,1,'flat',hornsby?'#a9a198':'#989283',0,undefined,.005);
  if(hornsby&&e===front){
   const left={...e,L:porchEnd},[ax,,az]=PT(e,porchEnd,0,.005);
   siding(left,floor,porchTop,-1.25);
   siding({...e,ax,az,L:e.L-porchEnd},floor,porchTop,.006);
   part(e,porchEnd,floor,-.59,.13,porchTop-floor,1.32,wall);
   siding(e,porchTop,eave,.006);
  }else siding(e,floor,eave,.006);
  part(e,e.L/2,eave-.17,.065,e.L,.16,.18,trim);
  if(e.L<2.8)continue;
  const count=Math.max(1,Math.round(e.L/(rear?3.9:3.04)));
  for(let i=0;i<count;i++){
   const u=e.L*(i+.5)/count;
   if(hornsby&&e===front)continue;
   const opening=e===front&&!rear&&i===Math.floor(count/2);
   if(!opening)historicSash(G,e,u,floor+.62,.068,rear?.67:.84,1.18,2,2,sash,glass);
   if(!rear)historicSash(G,e,u,floor+3.40,.068,.79,1.39,2,2,sash,glass);
  }
 }
 fillUp(G,[outline],eave-.045,CO(roof));
 surveyedRoof(G,outline,front,eave,b.roof-(rear?0:.30),rear?'side':'hip',roof);
 if(rear){
  part(front,front.L*.34,floor,.043,.92,2.02,.12,'#655c51');
  return true;
 }
 if(hornsby){
  const left=front.L*.58,right=front.L+.28,y=floor+2.91,u=(left+right)/2;
  historicRoof(G,front,left,right,.31,-depth*.46,y,b.roof,0,[roof,roof,'#e4e0d4']);
  historicSash(G,front,u,y+.64,.347,.77,1.29,1,2,sash,glass);
  historicSash(G,front,u,floor+.56,.088,1.05,1.65,2,2,sash,glass);
  const entry=porchEnd*.75;
  part(front,entry,floor,-1.19,1.07,2.10,.12,'#697d7a');
  historicSash(G,front,entry,floor+2.11,-1.12,.80,.29,1,1,sash,glass);
  historicSash(G,front,porchEnd*.29,floor+.49,-1.19,.93,1.65,2,2,sash,glass);
  for(const u of [porchEnd*.21,porchEnd*.69])historicSash(G,front,u,floor+3.38,.062,.81,1.47,2,2,sash,glass);
  part(front,porchEnd*.5,floor-.16,-.48,porchEnd+.08,.18,1.76,'#a59e90');
  part(front,porchEnd*.5,porchTop-.18,.14,porchEnd+.24,.26,.55,trim);
  for(const u of [.15,porchEnd*.50,porchEnd-.12])part(front,u,floor,.25,.16,porchTop-floor-.15,.16,trim);
  part(front,porchEnd*.25,floor+.83,.27,porchEnd*.50,.066,.09,trim);
  for(let u=.22;u<porchEnd*.48;u+=.19)part(front,u,floor+.06,.27,.038,.78,.046,trim);
  for(let i=0;i<4;i++)part(front,entry,grade,.97-i*.25,1.44,(i+1)*(floor-grade)/4,.30,'#9b9a91');
 }else{
  // The aerial shows a cross ridge above the two-story clapboard volume.
  const u=front.L*.55;
  historicRoof(G,front,u-3.50,u+3.50,.32,-depth*.62,eave,b.roof,1.10,[roof,roof,wall]);
  part(front,u,floor,.084,1.05,2.10,.14,'#666d60');
  part(front,u,floor-.14,.60,1.78,.15,1.36,'#9d9990');
 }
 return true;
}

function rebuildWest22Housing(b,s){
 const G=gOf(GA,b.cx,b.cz),ring=b.poly,edges=edgesOf(ring,(x,z)=>insideP(ring,x,z));
 const landmark=s.k==='landmark22',savannah=s.k==='savannah22',ruth=s.k==='ruth22';
 const [nx,nz]=landmark?[0,1]:savannah?[-1,0]:[0,-1];
 const street=edges.filter(e=>e.nx*nx+e.nz*nz>.86);
 const front=street.sort((a,c)=>c.L-a.L)[0];
 if(!front)return false;
 const [x,z]=b.entrance,grade=Y(x,z),roof=b.roof;
 const trim=landmark?'#d6c7b5':savannah?'#bec7b1':ruth?'#e4e0d4':'#b8bdb8';
 const mainWall=b.col,base=landmark?grade+2.55:savannah?grade+.87:grade+.25;
 const eave=landmark?roof-2.42:savannah?roof-1.33:ruth?roof-3.15:roof-.35;
 const finish=landmark?'flat':'saladoLaps',glass='#43575b';
 const part=(e,u,y,d,w,h,t,col)=>midrisePart(G,e,u,y,d,w,h,t,col);
 const facadeCoord=e=>(x-e.ax)*e.ux+(z-e.az)*e.uz;
 const levels=landmark?2:3;
 for(const e of edges){
  const foot=Math.min(grade,yMinAlong(e));
  const sides=e.nx<-.83||e.nx>.83;
  const brick=savannah&&!street.includes(e)&&sides;
  if(!landmark||!street.includes(e))strip(G,e,foot-.35,base,1,'flat','#a39b8d',0,undefined,.004);
  else{
   const piers=e.L<3.6?[e.L*.5]:[.25,e.L-.25];
   for(const u of piers)part(e,u,foot-.27,.05,.42,base-foot+.30,.48,trim);
  }
  strip(G,e,base,eave,levels,brick?'wedgewoodBrick':finish,brick?'#f0dbba':mainWall,0,undefined,.005);
  part(e,e.L/2,eave-.15,.04,e.L,.19,.19,landmark?b.roofColor:trim);
  if(e.L<2.8)continue;
  const count=Math.max(1,Math.round(e.L/(savannah?3.05:3.62)));
  for(let f=0;f<levels;f++)for(let i=0;i<count;i++){
   const u=e.L*(i+.5)/count,y=base+.67+f*(eave-base)/levels;
   if(street.includes(e)&&f===0&&Math.abs(facadeCoord(e)-u)<1.65&&!landmark)continue;
   const width=Math.min(e.L/count*.73,landmark?1.52:savannah?2.13:1.89);
   historicSash(G,e,u,y,.055,width,landmark?1.33:1.44,width>1.3?3:1,2,trim,glass);
  }
 }
 fillUp(G,[ring],eave-.025,CO(b.roofColor));
 if(landmark){
  // The tile-roofed wings enclose a courtyard open to the street.
  const wings=[
   [[-623,40.8],[-612.4,41.5],[-614.15,68.8],[-623.25,68.0]],
   [[-601.4,42.4],[-592.0,43.0],[-593.9,69.6],[-605.1,69.28]],
   [[-613.0,45.1],[-600.2,45.85],[-601.2,55.7],[-613.7,55.05]],
  ];
  for(const wing of wings)surveyedRoof(G,wing,front,eave,roof,'hip',b.roofColor);
  for(const [px,pz] of [[-612.8,69],[-601.5,70]]){
   const e=street.reduce((a,c)=>Math.hypot(c.mx-px,c.mz-pz)<Math.hypot(a.mx-px,a.mz-pz)?c:a,front);
   const u=Math.max(1.2,Math.min(e.L-1.2,(px-e.ax)*e.ux+(pz-e.az)*e.uz));
   const w=2.72,depth=1.24,y=base+.04;
   const ridge=eave+1.81,face=.24;
   historicRoof(G,e,u-2.06,u+2.06,face,-4.15,eave,ridge,0,[b.roofColor,b.roofColor,mainWall]);
   const center=PT(e,u,eave+.46,face+.011),normal=[e.nx,0,e.nz];
   for(let i=0;i<12;i++){
    const arc=a=>PT(e,u+.58*Math.cos(a),eave+.46+.43*Math.sin(a),face+.011);
    tf(G,center,arc(i*Math.PI/12),arc((i+1)*Math.PI/12),normal,CO('#4e6066'));
   }
   part(e,u,y-.17,.64,w+.17,.22,1.36,trim);
   historicRoof(G,e,u-w*.55,u+w*.55,1.55,-.20,y+2.35,y+2.92,.37,[b.roofColor,b.roofColor,trim]);
   for(const p of [u-w*.48,u+w*.48])part(e,p,y,depth,.15,2.33,.15,trim);
   midriseRail(G,e,u-w*.48,u+w*.48,y,depth,'#715048');
  }
  return true;
 }
 if(savannah){
  surveyedRoof(G,ring,front,eave,roof,'hip',b.roofColor);
  const gallery=street.filter(e=>e.L>3.4&&e.mx<-815);
  for(const e of gallery){
   const left=.17,right=e.L-.17,mid=e.L*.5;
   for(let f=0;f<3;f++){
    const level=base+(eave-base)*f/3-.04;
    part(e,mid,level-.14,.60,e.L-.15,.22,1.28,trim);
    midriseRail(G,e,left,right,level,1.16,'#414643');
    for(const u of [left,right])part(e,u,level,1.17,.069,(eave-base)/3,.075,'#414643');
   }
  }
  const stair=gallery.find(e=>e.mz>1&&e.mz<7)||gallery[0];
  if(stair){
   const w=Math.min(4.8,stair.L-.35);
   for(let f=0;f<2;f++)for(let i=0;i<14;i++){
    const t=(i+.5)/14,u=f%2?t*w:stair.L-t*w;
    const level=base+(eave-base)*(f+t)/3;
    part(stair,u,level,1.32,.28,.055,.74,'#524d47');
    if(i%4===0)part(stair,u,level,1.67,.045,.93,.055,'#414643');
   }
  }
  return true;
 }
 // Contemporary West 22nd frontages share a roof seam and distinct materials.
 const e=street.find(side=>facadeCoord(side)>0&&facadeCoord(side)<side.L)||front;
 const entry=Math.max(.85,Math.min(e.L-.85,facadeCoord(e)));
 part(e,entry,grade+.03,.07,1.50,2.49,.12,'#343c3d');
 if(ruth){
  const hall=street.filter(q=>q.L>4.6).find(q=>q.mx>-821&&q.mx<-812)||front;
  const u=Math.max(1.8,Math.min(hall.L-1.8,facadeCoord(hall)));
  const width=Math.min(7.2,hall.L+.45),low=grade+.15;
  for(const end of [u-width*.40,u+width*.40])
   part(hall,end,low,.20,width*.19,eave-low+.48,.39,trim);
  for(let f=0;f<3;f++){
   const y=grade+2.97+f*3.20;
   part(hall,u,y,.36,width,.50,.59,trim);
   if(f<2)midriseRail(G,hall,u-width*.27,u+width*.27,y+.50,.45,'#98968a');
  }
  const point=(offset,h)=>PT(hall,u+offset,eave+h,.65);
  const a=-width/2,c=width/2,n=[hall.nx,0,hall.nz];
  const beam=(left,low,right,high)=>qf(G,point(left,low),point(left,high),
    point(right,high),point(right,low),n,CO(trim));
  beam(a,.05,c,.67);
  beam(a,.67,-.03,1.10);
  beam(width*.35,.67,c,1.10);
  tf(G,point(a,1.10),point(0,3.14),point(0,1.10),n,CO(trim));
  tf(G,point(width*.36,1.10),point(width*.30,1.92),point(c,1.10),n,CO(trim));
  const slopeTrim=(a,b)=>qf(G,point(a[0],a[1]),point(a[0],a[1]-.14),
   point(b[0],b[1]-.14),point(b[0],b[1]),n,CO(trim));
  slopeTrim([a,1.10],[0,3.14]);
  slopeTrim([0,3.14],[c,1.10]);
 }else{
  for(const side of street.filter(q=>q.L>5)){
   for(let f=1;f<=3;f++){
    const y=grade+f*3.02;
    part(side,side.L*.54,y,.40,side.L*.63,.15,.93,trim);
    midriseRail(G,side,side.L*.24,side.L*.84,y+.15,.88,'#a05d36');
   }
  }
 }
 return true;
}

function hotelEllaHouse(b){
 const G=gOf(GA,b.cx,b.cz),edges=edgesOf(b.poly,(x,z)=>insideP(b.poly,x,z));
 const south=edges.find(e=>e.nz>.96&&e.L>23);
 const east=edges.find(e=>e.nx>.96&&e.L>14);
 if(!south||!east)return false;
 const base=b.mid-.17,second=base+3.44,cornice=second+3.26;
 const limestone='#ece5d0',brick='#c8af93',frame='#eee7d5',glass='#526467';
 const veranda=[{edge:south,recess:3.38,bays:7},{edge:east,recess:2.92,bays:4}];
 for(const e of edges){
  const porch=veranda.find(v=>v.edge===e);
  strip(G,e,yMinAlong(e)-.32,base,1,'casaWhiteBrick','#cdc5b2',null,null,0);
  strip(G,e,base,cornice,2,'brick',brick,null,null,porch?-porch.recess:0);
  if(porch)continue;
  midrisePart(G,e,e.L/2,cornice-.22,0,e.L,.32,.38,limestone);
  if(e.L>=3.6)for(let i=0,n=Math.round(e.L/3.6);i<n;i++){
   for(const y of [base+.57,second+.59])
    historicSash(G,e,(i+.5)*e.L/n,y,.028,1.2,1.9,2,2,frame,glass);
  }
 }
 fillUp(G,[b.poly],cornice,CO('#817971'));
 const roof=[[-599.7,333.0],[-581.0,334.25],[-581.6,343.6],[-600.2,342.4]];
 surveyedRoof(G,roof,south,cornice,b.roof-.06,'hip','#898078');
 for(const {edge:e,recess,bays} of veranda){
  const deck=(y,h,tone)=>midrisePart(G,e,e.L/2,y,-recess/2,e.L,h,recess+.22,tone);
  deck(base-.18,.20,limestone);deck(second-.21,.27,limestone);deck(cornice-.28,.37,limestone);
  midrisePart(G,e,e.L/2,cornice-.09,.10,e.L+.35,.16,.50,frame);
  const bay=(e.L-1.48)/bays;
  for(let i=0;i<=bays;i++){
   const u=.74+i*bay,[x,,z]=PT(e,u,0,-.40);
   const tall=e===south?cornice-base-.38:second-base-.25;
   midrisePart(G,e,u,base,-.40,.71,.68,.66,limestone);
   cyl(G,x,base+.68,z,.216,.173,tall-.68,CO(limestone),12);
   midrisePart(G,e,u,base+tall,-.40,.59,.23,.55,frame);
   if(e===east){
    cyl(G,x,second+.18,z,.176,.149,cornice-second-.44,CO(limestone),10);
    midrisePart(G,e,u,cornice-.37,-.40,.46,.16,.44,frame);
   }
   if(i===bays)continue;
   const middle=u+bay/2;
   for(const y of [base+.27,second+.32])
    historicSash(G,e,middle,y,-recess+.045,Math.min(1.65,bay*.63),2.14,2,2,frame,glass);
   for(const y of [base,second]){
    if(e===south&&i===3&&y===base)continue;
    midrisePart(G,e,middle,y+.83,-.32,bay-.55,.13,.17,frame);
    for(let d=u+.40;d<u+bay-.30;d+=.29){
     const [px,,pz]=PT(e,d,0,-.32);
     cyl(G,px,y+.14,pz,.047,.065,.34,CO(limestone),6);
     cyl(G,px,y+.48,pz,.065,.035,.35,CO(limestone),6);
    }
   }
   midrisePart(G,e,middle,cornice+.07,-.12,.72,.42,.44,limestone);
  }
 }
 const stair=south.L/2,[x,,z]=PT(south,stair,0,3.2),grade=Y(x,z);
 for(let i=0;i<7;i++){
  const stepY=lerp(grade,base,i/7),nextY=lerp(grade,base,(i+1)/7);
  midrisePart(G,south,stair,stepY,3.12-i*.45,3.4,Math.max(.1,nextY-stepY),.48,limestone);
 }
 return true;
}

function hotelEllaAddition(b,s){
 const G=gOf(GA,b.cx,b.cz),edges=edgesOf(b.poly,(x,z)=>insideP(b.poly,x,z));
 const ballroom=s.k==='hotelEllaBallroom',top=b.roof;
 const wall=ballroom?'#9b948d':'#a49a93',trim='#d5d0c2',glass='#637579',copper='#936d60';
 const courtFace=e=>ballroom?e.nx<-.75:
  (e.nx>.75&&e.mx<-595&&e.mz>302)||(e.nz>.75&&e.mz>299&&e.mz<303);
 for(const e of edges){
  const grade=yMinAlong(e),base=Math.min(grade-.32,top-6.85);
  const courtyard=courtFace(e);
  strip(G,e,base,top,3,'brick',wall,null,null,0);
  midrisePart(G,e,e.L/2,top-.20,0,e.L+.09,.22,.24,trim);
  if(e.L<5.1)continue;
  const count=Math.round(e.L/(ballroom?4.7:4.6)),spacing=e.L/count;
  for(let i=0;i<count;i++){
   const u=(i+.5)*spacing;
   if(ballroom&&e.nx>.75){
    midrisePart(G,e,u,base+.33,.027,spacing-.54,2.44,.08,'#494847');
    continue;
   }
   if(ballroom&&!courtyard)continue;
   const w=Math.min(spacing*.76,ballroom?3.4:2.8);
   historicSash(G,e,u,top-6.05,.035,w,2.2,3,1,trim,glass);
   historicSash(G,e,u,top-2.92,.035,w*.79,1.86,2,1,trim,glass);
   if(courtyard&&!ballroom){
    midrisePart(G,e,u,top-3.00,.19,w*.83,.12,.46,trim);
    midriseRail(G,e,u-w*.4,u+w*.4,top-3.02,.42,trim);
    for(let band=0;band<4;band++)
     midrisePart(G,e,u,top-1.14+band*.12,.41-band*.10,w*.85,.126,.16,copper);
   }
  }
 }
 fillUp(G,[b.poly],top-.09,CO(ballroom?'#cececa':'#8b8279'));
 for(const [dx,dz] of [[-2,-3],[3,2]]){
  const x=b.cx+dx,z=b.cz+dz;
  if(insideP(b.poly,x,z))box(G,x,top-.06,z,1.35,.72,1.07,CO('#a9a6a0'),.07);
 }
 if(ballroom){
  const side=edges.find(e=>e.nz>.75&&e.L>15);
  if(side)s._sign=sign(side,side.L*.63,top-2.0,.62,s.sign.i,s.sign.c,.09);
 }else{
  // The pool and terrace are separate from the surrounding building collision.
  const patch=(x,z,w,d,color,above)=>{
   const ring=[[-w/2,-d/2],[w/2,-d/2],[w/2,d/2],[-w/2,d/2]]
    .map(([u,v])=>[x+u-v*.067,z+v+u*.067]);
   const points=ring.map(([px,pz])=>[px,Y(px,pz)+above,pz]);
   qf(G,...points,UP,CO(color));
  };
  patch(-589.7,314.0,12.0,18.5,'#bab0a5',.22);
  patch(-588.35,312.75,3.64,11.20,'#e9dfcb',.31);
  patch(-588.35,312.75,2.92,10.62,'#58a4a8',.33);
  for(const z of [308.2,311.4,314.6,317.8]){
   const x=-594.2,gy=Y(x,z);
   box(G,x,gy+.30,z,3.15,.11,1.65,CO('#414e3c'),.067);
   box(G,x+.65,gy+.48,z,1.72,.16,.69,CO('#e0d9ca'),.067);
   box(G,x-.54,gy+.65,z,.43,.37,.69,CO('#e0d9ca'),.067);
  }
 }
 return true;
}

function rioGrandeHouses(b,s){
 const G=gOf(GA,b.cx,b.cz),edges=edgesOf(b.poly,(x,z)=>insideP(b.poly,x,z));
 const tejas=s.k==='tejasClub';
 const front=edges.find(e=>(tejas?e.nz:e.nx)>.95&&e.L>13);
 if(!front)return false;
 const center=front.L/2,deck=b.mid+.68,upper=deck+(tejas?2.97:2.54);
 const crest=b.roof+(tejas?0:.95),eave=upper+(tejas?2.94:2.33);
 const wall=tejas?'#8c9c9f':'#e0dac8',trim=tejas?'#eef0e5':'#d9d5c6';
 const sash=tejas?trim:'#429472',glass='#536367',roofColor=tejas?'#77808f':'#7b7776';
 const recess=tejas?2.12:2.70,bays=tejas?4:3,width=front.L/bays;
 const part=(u,y,d,w,h,t,color)=>midrisePart(G,front,u,y,d,w,h,t,color);
 const sample=(u,y,d)=>PT(front,u,y,d);
 for(const e of edges){
  const face=e===front;
  strip(G,e,yMinAlong(e)-.26,deck,1,'casaWhiteBrick',tejas?'#c5bb9e':'#bab5a2',null,null,0);
  strip(G,e,deck,eave,2,tejas?'saladoLaps':'flat',wall,null,null,face?-recess:0);
  midrisePart(G,e,e.L/2,eave-.16,0,e.L+.30,.22,.35,trim);
  if(face||e.L<3.4)continue;
  for(let i=0,n=Math.max(1,Math.round(e.L/4.15));i<n;i++){
   for(const y of [deck+.62,upper+.48])
    historicSash(G,e,(i+.5)*e.L/n,y,.028,1.17,1.36,2,2,sash,glass);
  }
 }
 surveyedRoof(G,b.poly,front,eave,crest,'hip',roofColor);
 part(center,deck-.17,-recess/2,front.L,.18,recess+.18,trim);
 part(center,upper-.16,-recess/2,front.L,.22,recess+.27,trim);
 for(let i=0;i<bays;i++){
  const u=(i+.5)*width;
  historicSash(G,front,u,upper+.61,tejas?-recess+.018:.014,tejas?1.30:width*.68,1.25,tejas?2:3,2,sash,glass);
  historicSash(G,front,u,deck+.19,-recess+.020,tejas?1.23:width*.62,1.77,2,tejas?2:1,sash,glass);
 }
 if(tejas){
  part(center,upper-.20,.06,front.L+.28,.28,.28,trim);
  midriseRail(G,front,.26,front.L-.26,upper-.11,.025,trim);
  for(let i=0;i<=bays;i++){
   const u=Math.min(front.L-.28,Math.max(.28,i*width)),[x,,z]=sample(u,0,-.16);
   cyl(G,x,deck,z,.19,.145,upper-deck-.20,CO(trim),11);
   part(u,deck,-.16,.45,.20,.44,trim);
   part(u,upper-.29,-.16,.44,.13,.42,trim);
  }
  part(center+width*.33,deck+1.43,-recess+.09,1.46,.44,.07,'#253247');
  s._sign=sign(front,center+width*.33,deck+1.65,.25,s.sign.i,s.sign.c,-recess+.135);
 }else{
  // Three shallow arches, with the rightmost bay enclosed beneath its arch.
  for(let i=0;i<=bays;i++){
   const u=Math.min(front.L-.25,Math.max(.25,i*width));
   part(u,deck,-.10,.61,upper-deck,.51,wall);
  }
  for(let i=0;i<bays;i++){
   const u=(i+.5)*width,arch=width/2-.30,normal=[front.nx,0,front.nz];
   const spring=upper-.64;
   const point=j=>[u+(j/6-1)*arch,spring+.44*Math.sin(j*Math.PI/12)];
   for(let j=0;j<12;j++){
    const [a,ay]=point(j),[c,cy]=point(j+1);
    qf(G,sample(a,ay,.15),sample(a,upper,.15),sample(c,upper,.15),sample(c,cy,.15),normal,CO(wall));
   }
   if(i===0){
    part(u,deck,-.24,width-.60,spring-deck,.22,wall);
    historicSash(G,front,u,deck+.48,-.102,width*.67,1.04,3,2,sash,glass);
   }
  }
  strip(G,front,upper,eave,1,'flat',wall,null,null,-.018);
  part(center,upper-.78,-.64,2.25,.42,.11,'#eae0cd');
  s._sign=sign(front,center,upper-.57,.24,s.sign.i,s.sign.c,-.58);
 }
 // A front dormer with a rectangular window group and its own gable or hip cap.
 const half=tejas?2.13:2.37,face=-2.28,low=eave+.72,head=crest-(tejas?.88:1.05);
 part(center,low,face,half*2,head-low,1.1,wall);
 const normal=[front.nx,0,front.nz];
 tf(G,sample(center-half,head,face+.57),sample(center,crest+.05,face+.57),
  sample(center+half,head,face+.57),normal,CO(wall));
 for(const side of [-1,1]){
  const a=sample(center+side*half,head,face+.61),c=sample(center,crest+.11,face+.61);
  const d=sample(center,crest+.11,face-1.32),e=sample(center+side*half,head,face-1.32);
  qf(G,a,c,d,e,UP,CO(roofColor));
 }
 historicSash(G,front,center,low+.07,face+.572,half*1.54,head-low-.12,3,2,sash,glass);
 const [x,,z]=sample(center,0,2.41),grade=Y(x,z);
 const tones=['#a6b1b4','#8a88a9','#b59b85','#a2c4c6','#8497a8','#c7b9ab'];
 for(let i=0;i<6;i++){
  const low=lerp(grade,deck,i/6),high=lerp(grade,deck,(i+1)/6);
  part(center,low,2.15-i*.4,tejas?2.2:2.65,Math.max(.075,high-low),.425,tejas?trim:tones[i]);
 }
 return true;
}

function littlefieldApartments(b,s){
 const G=gOf(GA,b.cx,b.cz),edges=edgesOf(b.poly,(x,z)=>insideP(b.poly,x,z));
 const top=b.roof,mansard=top-2.62,wall='#c2ad93',trim='#c7bb9f',brick='#a26855';
 const east=edges.filter(e=>e.nx>.93&&e.L>7).sort((a,b)=>b.mx-a.mx)[0];
 if(!east)return false;
 for(const e of edges){
  const base=Math.min(yMinAlong(e)-.21,mansard-7.12);
  const elevation=e.L>=4;
  strip(G,e,base,mansard,3,'brick',wall,null,null,0);
  midrisePart(G,e,e.L/2,mansard-.24,.10,e.L+.05,.21,.39,trim);
  if(!elevation)continue;
  const n=Math.max(1,Math.round(e.L/4.0));
  for(let i=0;i<n;i++){
   const w=e.L/n,u=(i+.5)*w;
   const balcony=e===east||e.nx<-.9||e.nz<-.94;
   const garage=e.mx<-510&&e.nz>.92;
   if(garage){
    midrisePart(G,e,u,base+.16,.075,w-.56,2.42,.09,'#292729');
    midrisePart(G,e,u-w/2+.16,base,.19,.35,2.71,.48,wall);
   }
   for(const y of [mansard-4.65,mansard-2.31]){
    historicSash(G,e,u,y,.028,Math.min(1.87,w*.61),1.63,2,1,trim,'#596a75');
    if(balcony){
     midrisePart(G,e,u,y-.08,.38,w*.76,.15,.76,trim);
     midriseRail(G,e,u-w*.34,u+w*.34,y-.10,.73,'#626044');
    }
   }
   if(e===east)midrisePart(G,e,u-w/2+.19,base,.065,.43,mansard-base,.18,brick);
  }
 }
 const wings=[
  [[-521.6,-571.8],[-495.1,-570.5],[-494.8,-554.05],[-521.8,-555.6]],
  [[-540.9,-584.4],[-506.8,-582.35],[-507.1,-574.3],[-541.4,-575.05]],
  [[-514.5,-578.0],[-507.1,-577.5],[-505.9,-565.9],[-513.6,-566.2]],
 ];
 fillUp(G,[b.poly],mansard,CO('#776863'));
 for(const ring of wings){
  const a=edgesOf(ring,(x,z)=>insideP(ring,x,z)).sort((u,v)=>v.L-u.L)[0];
  const [cx,cz]=cenOf(ring);
  const inset=ring.map(([x,z])=>[lerp(x,cx,.15),lerp(z,cz,.20)]);
  for(let i=0;i<ring.length;i++){
   const j=(i+1)%ring.length,point=(p,y)=>[p[0],y,p[1]];
   qf(G,point(ring[i],mansard),point(ring[j],mansard),point(inset[j],top-.48),point(inset[i],top-.48),UP,CO('#645051'));
  }
  fillUp(G,[inset],top-.48,CO('#7e7471'));
  for(const [ratio,depth] of [[.31,-.55],[.72,-.60]]){
   const u=a.L*ratio;
   midrisePart(G,a,u,mansard+.36,depth,1.32,1.40,.69,brick);
   historicSash(G,a,u,mansard+.55,depth+.37,1.03,.94,2,1,trim,'#4d5c69');
   midrisePart(G,a,u,mansard+1.76,depth,1.49,.12,.82,trim);
  }
 }
 s._sign=sign(east,east.L*.58,mansard-4.80,.36,s.sign.i,s.sign.c,.16);
 return true;
}

function iccResidence(b,s){
 const G=gOf(GA,b.cx,b.cz),edges=edgesOf(b.poly,(x,z)=>insideP(b.poly,x,z));
 const {wall,trim,nx,nz}=s.icc;
 const audre=s.k==='audreLorde',helios=s.k==='helios',guild=s.k==='guild',eden=s.k==='eden';
 const front=guild?{ax:-388.7,az:-66.5,ux:-.9972,uz:-.075,nx:-.075,nz:.9972,L:13.25,mx:-395.3,mz:-67.0}
  :edges.filter(e=>e.nx*nx+e.nz*nz>.94).sort((a,b)=>b.L-a.L)[0];
 if(!front)return false;
 const L=front.L,u=L*(helios?.43:guild?.59:eden?.46:.39),roof=b.roof;
 const P=(x,y,d)=>PT(front,x,y,d),part=(x,y,d,w,h,t,c)=>midrisePart(G,front,x,y,d,w,h,t,c);
 const [frontX,,frontZ]=P(u,0,1.85),grade=Y(frontX,frontZ),deck=grade+(audre?.54:.64);
 const eave=audre?roof-.85:helios?roof-3.85:guild?roof-2.4:roof-2.45;
 const floorHeight=(eave-deck)/2,glass='#55615f';
 const roofColor=helios?'#66524a':b.roofColor||'#696669';
 for(const e of edges){
  const ground=yMinAlong(e)-.27,streetward=e.nx*nx+e.nz*nz>.94;
  const material=audre||guild?'flat':'saladoLaps';
  strip(G,e,ground,eave,2,material,wall,null,null,0);
  midrisePart(G,e,e.L/2,eave-.11,.075,e.L+.13,.13,.25,trim);
  if(streetward||e.L<3.40)continue;
  for(let i=0,n=Math.max(1,Math.round(e.L/4));i<n;i++){
   for(let f=0;f<2;f++){
    historicSash(G,e,(i+.5)*e.L/n,deck+.68+f*floorHeight,.036,1.10,1.35,2,2,trim,glass);
   }
  }
 }
 surveyedRoof(G,b.poly,front,eave,helios?roof-1.22:roof,guild?'gable':'hip',roofColor);
 const frontWindow=(x,y,w,h,cols=2,d=.075)=>historicSash(G,front,x,y,d,w,h,cols,2,trim,glass);
 const upper=deck+floorHeight+.52;
 const porchW=L*(helios?.72:guild?.75:.52);
 const porchD=helios?1.79:guild?1.21:eden?1.05:.81;
 const portalW=1.48,doorTop=Math.min(deck+2.25,eave-.30);
 const normal=[front.nx,0,front.nz];
 const arched=audre||guild;
 const fascia=deck+Math.min(floorHeight-.11,2.64);
 if(arched){
  const radius=audre?1.33:porchW*.43, spring=audre?fascia-.75:fascia-.63;
  const depth=audre?.09:porchD;
  if(guild){
   part(u,deck-.18,depth/2,porchW,.24,depth+.12,'#a3a49a');
   part(u,fascia-.03,depth*.46,porchW,.16,depth+.15,wall);
   for(const side of [-1,1])part(u+side*(porchW/2-.14),deck,depth-.15,.35,fascia-deck,.30,wall);
  }
  part(u,deck,.054,portalW,doorTop-deck,.082,'#5b473b');
  part(u,deck,.105,radius*2,spring-deck,.096,'#453d34');
  for(let j=0;j<16;j++){
   const a=j*Math.PI/16,c=(j+1)*Math.PI/16;
   const arc=(r,extra,d)=>P(u+r*Math.cos(extra),spring+(audre?r:.59*r/radius)*Math.sin(extra),d);
   tf(G,P(u,spring,.161),arc(radius,a,.161),arc(radius,c,.161),normal,CO('#453d34'));
   qf(G,arc(radius,a,depth+.10),arc(radius,c,depth+.10),
    arc(radius+.125,c,depth+.10),arc(radius+.125,a,depth+.10),normal,CO(wall));
   if(guild)qf(G,arc(radius,a,depth+.102),arc(radius,c,depth+.102),
    P(u+radius*Math.cos(c),fascia+.08,depth+.102),P(u+radius*Math.cos(a),fascia+.08,depth+.102),normal,CO(wall));
  }
  if(guild)frontWindow(u+.42,deck+.28,.92,1.77,2,.19);
 }else{
  part(u,deck,.095,portalW,doorTop-deck,.18,'#6c5441');
  frontWindow(u,deck+.63,.70,1.28,2,.194);
  part(u,fascia,.97,porchW+.30,.18,2.09,roofColor);
  part(u,fascia-.16,porchD,porchW+.22,.16,.15,trim);
  for(let i=0;i<(helios?4:2);i++){
   const x=u+porchW*(i/(helios?3:1)-.5);
   const [px,,pz]=P(x,0,porchD-.13);
   if(helios)cyl(G,px,deck,pz,.080,.062,fascia-deck,CO('#9c6f51'),8);
   else part(x,deck,porchD-.12,.14,fascia-deck,.15,trim);
  }
 }
 part(u,grade-.12,porchD*.49,porchW,deck-grade+.12,porchD+.17,'#a79d8c');
 for(let i=0;i<4;i++){
  const z=porchD+.14+i*.29,h=Math.max(.08,(deck-grade)*(1-i/4));
  part(u,grade-.09,z,Math.min(porchW*.52,2.04),h+.09,.32,guild?'#aa5a42':'#a39a8b');
 }
 if(audre){
  for(const [at,w,cols] of [[.16,1.45,2],[.40,.41,1],[.68,2.56,4],[.91,1.32,2]])
   frontWindow(L*at,upper,w,1.54,cols);
  for(const at of [.16,.73,.90])frontWindow(L*at,deck+.52,at===.16?1.49:1.02,1.42);
  const left=L*.03,right=L*.86;
  for(let i=0;i<8;i++)part(lerp(left,right,i/7),grade,.91,.053,.86,.054,'#777d77');
  for(const y of [grade+.51,grade+.84])part((left+right)/2,y,.91,right-left,.048,.049,'#777d77');
 }else if(helios){
  for(const at of [.21,.47,.70])frontWindow(L*at,upper,.95,1.67);
  frontWindow(L*.19,deck+.62,.98,1.53);
  const [tx,,tz]=P(L*.22,0,.09),radius=1.75;
  const curve=(angle,r,y)=>[tx+Math.cos(angle)*r,y,tz+Math.sin(angle)*r];
  for(let i=0;i<22;i++){
   const a=i*TAU/22,c=(i+1)*TAU/22,m=(a+c)/2;
   const outward=[Math.cos(m),0,Math.sin(m)];
   qf(G,curve(a,radius,deck-.12),curve(a,radius,eave+.16),
    curve(c,radius,eave+.16),curve(c,radius,deck-.12),outward,CO(wall));
   qf(G,curve(a,radius+.032,upper-.32),curve(a,radius+.032,upper-.20),
    curve(c,radius+.032,upper-.20),curve(c,radius+.032,upper-.32),outward,CO(trim));
   tf(G,curve(a,radius+.10,eave+.17),curve(c,radius+.10,eave+.17),
    [tx,roof+.03,tz],[outward[0]*.87,.49,outward[2]*.87],CO(roofColor));
  }
  for(const angle of [2.53,3.16,3.79]){
   const dx=Math.cos(angle),dz=Math.sin(angle);
   const panel={ax:tx+dx*(radius-.015),az:tz+dz*(radius-.015),ux:-dz,uz:dx,nx:dx,nz:dz};
   for(const y of [deck+.57,upper])historicSash(G,panel,0,y,.023,.76,1.42,2,2,'#695849',glass);
  }
  const [x,,z]=P(L*.30,0,-4.20);
  box(G,x,eave+.25,z,.58,2.72,.72,CO('#987457'),.08);
 }else if(guild){
  for(const at of [.22,.52,.81])frontWindow(L*at,upper,1.09,1.56);
  frontWindow(L*.18,deck+.55,1.22,1.49);
  historicRoof(G,front,L*.43,L*.98,.19,-7.7,eave-.13,roof,0,[roofColor,roofColor,wall]);
  frontWindow(L*.704,eave+.22,.81,.79,1,.20);
 }else if(eden){
  for(const at of [.18,.43,.75])frontWindow(L*at,upper,1.40,1.38,3);
  frontWindow(L*.19,deck+.60,1.22,1.35);
  for(const at of [.85,.97])frontWindow(L*at,deck+.73,.76,1.18);
  midriseRail(G,front,u-porchW*.47,u-porchW*.16,deck-.04,porchD+.04,trim);
  midriseRail(G,front,u+porchW*.16,u+porchW*.47,deck-.04,porchD+.04,trim);
 }
 const signY=audre?fascia+.31:fascia-.36,signD=audre?.107:guild?porchD+.12:.22;
 s._sign=sign(front,u,signY,audre?.22:.25,s.sign.i,s.sign.c,signD);
 return true;
}

function grahamCondos(b,s){
 const G=gOf(GA,b.cx,b.cz),edges=edgesOf(b.poly,(x,z)=>insideP(b.poly,x,z));
 const sabinal=s.k==='sabinalCondos',top=b.roof;
 const wall=sabinal?'#e1ddd2':'#c5bba3',trim=sabinal?'#efebe0':'#e5dbc0';
 const rail=sabinal?'#6e6257':'#363d42',glass='#59646a',door='#924c49';
 const floors=sabinal?3:2,cap=sabinal?top-.23:Math.min(top-1.73,b.mid+6.45);
 for(const e of edges){
  const base=yMinAlong(e)-.26,step=(cap-base-.63)/floors;
  const street=e.nz>.92&&e.L>4;
  const court=sabinal?e.mz>-462&&e.mz<-452&&e.L>5:e.mz>=-458.4&&e.L>5;
  strip(G,e,base,cap,floors,sabinal?'flat':'saladoLaps',wall,null,null,0);
  midrisePart(G,e,e.L/2,cap-.17,.07,e.L+.16,.15,.26,trim);
  if(e.L<3.15)continue;
  const bays=Math.max(1,Math.round(e.L/(sabinal?3.40:3.57))),spacing=e.L/bays;
  for(let floor=0;floor<floors;floor++){
   const y=base+floor*step;
   if(!sabinal&&court&&floor===1){
    midrisePart(G,e,e.L/2,y+.18,.61,e.L,.20,1.19,trim);
    midriseRail(G,e,.14,e.L-.14,y+.20,1.18,rail);
   }
   for(let j=0;j<bays;j++){
    const x=(j+.5)*spacing;
    if(sabinal&&court&&street&&floor===0&&e.mx>-612){
     midrisePart(G,e,x,base+.18,.082,spacing-.30,2.54,.12,'#4e4843');
     continue;
    }
    if(!sabinal&&court){
     historicSash(G,e,x-spacing*.14,y+.45,.076,spacing*.48,1.74,2,1,trim,glass);
     const tone=j%2===0?door:'#584c43';
     midrisePart(G,e,x+spacing*.23,y+.30,.10,spacing*.24,2.05,.11,tone);
    }else if(sabinal&&street){
     historicSash(G,e,x-spacing*.19,y+.99,.047,spacing*.27,1.07,1,2,trim,glass);
     const tall=floor>0&&j===bays-1;
     historicSash(G,e,x+spacing*.20,y+(tall?.53:.99),.047,spacing*.25,tall?1.80:.93,tall?2:1,2,trim,glass);
     if(tall)midriseRail(G,e,x+spacing*.03,x+spacing*.37,y+.48,.22,rail);
    }else historicSash(G,e,x,y+.67,.044,spacing*.56,1.48,2,2,trim,glass);
   }
  }
 }
 if(sabinal){
  fillUp(G,[b.poly],top-.24,CO('#aaa6a3'));
  const gate={ax:-611.35,az:-450.6,ux:-.997,uz:-.077,nx:-.077,nz:.997,L:15.88};
  const y=Math.min(Y(-612,-451),Y(-626,-452))+.12;
  for(let i=0;i<=46;i++)
   midrisePart(G,gate,.14+i*(gate.L-.28)/46,y,.04,.055,1.32,.065,rail);
  for(const d of [.12,gate.L-.12])midrisePart(G,gate,d,y-.06,.02,.49,1.69,.56,wall);
  midrisePart(G,gate,gate.L/2,y+1.31,.03,gate.L,.065,.068,rail);
  for(const [x,z] of [[-631.7,-455.5],[-607.5,-456.3]])
   box(G,x,cap-.65,z,.92,1.23,1.10,CO(wall),.077);
 }else{
  const basis=edges.sort((a,b)=>b.L-a.L)[0];
  surveyedRoof(G,b.poly,basis,cap,top,'hip',b.roofColor||'#655d55');
  const plate={ax:-585.0,az:-451.0,ux:-1,uz:0,nx:0,nz:1,L:3.10,mx:-586.55,mz:-451.0};
  const y=Y(-586.55,-451.0)+.15;
  midrisePart(G,plate,1.55,y,.06,3.10,.96,.37,'#e3d4b7');
  s._sign=sign(plate,1.55,y+.66,.33,s.sign.i,s.sign.c,.261);
  sign(plate,1.55,y+.34,.22,s.gate.i,s.gate.c,.261);
 }
 return true;
}

function southSanGabrielApartments(b,s){
 const G=gOf(GA,b.cx,b.cz),edges=edgesOf(b.poly,(x,z)=>insideP(b.poly,x,z));
 const envoy=s.k==='sanGabrielEnvoy',corner=s.k==='sanGabriel2101',duplex=s.k==='sanGabriel2200';
 const wall=duplex?'#babeac':envoy?'#ac987a':corner?'#446b88':'#bcac93';
 const stone=envoy?'#c6b190':corner?'#ad9d8c':'#b8ad98';
 const rail=duplex?'#414443':'#81796c',trim=envoy?'#bba485':'#cbc5b4',glass='#566665';
 const eave=b.roof-(duplex?.14:envoy?1.21:.85);
 for(const e of edges){
  const grade=yMinAlong(e)-.29,level=grade+(duplex?2.68:3.0),floors=duplex?3:2;
  const side=envoy?e.nz<-.9:corner?e.nz>.9:e.nz<-.9;
  const gallery=duplex?e.mx>-862&&e.mx<-857||e.mx>-864&&e.mx<-861:side&&e.L>12;
  const texture=duplex?'flat':'casaWhiteBrick';
  strip(G,e,grade,corner?level:eave,floors,texture,corner?stone:wall,null,null,0);
  if(corner)strip(G,e,level,eave,1,'saladoLaps',wall,null,null,0);
  midrisePart(G,e,e.L/2,eave-.12,.11,e.L+.23,.15,.43,trim);
  if(e.L<3.05)continue;
  if(duplex&&e.L>8){
   const inset=e.L*.25;
   midrisePart(G,e,inset,grade,.05,.11,eave-grade,.14,rail);
   midrisePart(G,e,e.L-inset,grade,.05,.11,eave-grade,.14,rail);
  }
  if(envoy&&e.nx>.94){
   for(const y of [grade+.60,level+.66])
    for(const u of [e.L*.27,e.L*.76])historicSash(G,e,u,y,.029,e.L*.27,
     y<level?1.55:1.38,y<level?3:2,2,trim,glass);
   for(const u of [e.L*.39,e.L*.64])midrisePart(G,e,u,grade,.096,.34,eave-grade,.19,stone);
   continue;
  }
  for(let f=0;f<floors;f++){
   const y=grade+(f*(eave-grade-.32)/floors);
   if(gallery&&f>0){
    midrisePart(G,e,e.L/2,y-.20,.56,e.L,.20,1.10,trim);
    midriseRail(G,e,.13,e.L-.13,y-.10,1.05,rail);
   }
   const n=Math.max(1,Math.round(e.L/3.65));
   for(let i=0;i<n;i++){
    const u=(i+.5)*e.L/n;
    if(corner&&e.nx<-.92&&e.L<16)continue;
    const w=Math.min(1.70,e.L/n*.51);
    historicSash(G,e,u,y+.64,.037,w,1.39,2,2,trim,glass);
    if(gallery)midrisePart(G,e,u+w*.74,y+.28,.049,.72,1.86,.10,'#555b55');
   }
  }
 }
 if(duplex)fillUp(G,[b.poly],eave-.04,CO('#cbc7bc'));
 else{
  const end=edges.filter(e=>Math.abs(e.nx)>.91).sort((a,b)=>b.L-a.L)[0];
  if(end)surveyedRoof(G,b.poly,end,eave,b.roof,'front',b.roofColor||'#5f5d59');
  else fillUp(G,[b.poly],eave,CO('#6e6c63'));
 }
 return true;
}

function davidRearHouse(b,s){
 if(!surveyedHouseFront(b,s))return false;
 const G=gOf(GA,b.cx,b.cz),edges=edgesOf(b.poly,(x,z)=>insideP(b.poly,x,z));
 const side=edges.find(e=>e.nx<-.93&&e.L>6.2);
 if(!side)return false;
 const y=b.mid+2.32,left=.43,right=side.L-.37,depth=4.48,width=right-left,u=(left+right)*.5;
 const rail='#828882',wood='#565953',glass='#58666a',cedar='#956647';
 const part=(x,h,d,w,t,p,c)=>midrisePart(G,side,x,h,d,w,t,p,c);
 part(u,y-.22,depth*.50,width,.22,depth,wood);
 for(let d=.15;d<depth-.07;d+=.16)part(u,y,d,width,.022,.126,'#656960');
 for(const x of [left+.1,u,right-.1])for(const d of [.34,depth-.18]){
  const [px,,pz]=PT(side,x,0,d),grade=Y(px,pz);
  part(x,grade-.09,d,.18,y-grade+.09,.18,'#786c59');
 }
 const outer=depth-.09;
 for(let h=.23;h<1;h+=.25)part(u,y+h,outer,width,.052,.077,rail);
 for(const x of [left+.05,u,right-.05])part(x,y,outer,.094,1.02,.095,rail);
 for(const x of [left+.05,right-.05]){
  for(let h=.23;h<1;h+=.25)part(x,y+h,depth*.5,.063,.052,depth,rail);
  part(x,y,.13,.092,1.02,.095,rail);
 }
 historicSash(G,side,u-.91,y+.033,.069,1.65,1.98,2,1,cedar,glass);
 historicSash(G,side,u+1.02,y+.70,.074,1.96,1.14,2,1,'#bdbaad',glass);
 part(u,y+1.98,.42,width+.46,.14,.96,'#636c6c');
 return true;
}

function cliffStreetDuplex(b){
 const G=gOf(GA,b.cx,b.cz),west=b.name==='1913 Cliff Street West Home';
 const outline=b.poly,roof=b.roof,upper=roof-2.87;
 const sill=b.mid-.10,cedar='#815b47',trim='#4a4948',glass='#677e7d';
 const walls=(ring,emit)=>edgesOf(ring,(x,z)=>insideP(ring,x,z)).forEach(emit);

 walls(west?cliffDuplexGround:outline,e=>{
  const bottom=yMinAlong(e)-.12;
  strip(G,e,bottom,west?upper:roof-.19,1,'cliffCypress',west?cedar:'#a09588',0,undefined,0);
  if(e.L<3.25) return;
  if(!west&&e.nz>.93){
   const count=Math.max(1,Math.round(e.L/3.65)),bay=e.L/count;
   for(let i=0;i<count;i++)
    historicSash(G,e,(i+.5)*bay,sill+.14,.06,bay*.77,roof-sill-.67,2,2,trim,glass);
  }else if(west&&e.nz<-.92){
   historicSash(G,e,e.L*.51,sill+.13,.06,Math.min(e.L*.66,3.35),2.22,2,1,trim,glass);
  }
 });
 if(west){
  for(const [x,z] of cliffDuplexPosts){
   const bottom=Y(x,z)-.08;
   box(G,x,bottom,z,.30,upper-.14-bottom,.30,CO(trim));
  }
  fillUp(G,[outline],upper-.13,CO('#746b5e'),[0,-1,0]);
 }
 walls(outline,e=>{
  const end=west?e.nx<-.93:e.nx>.93;
  if(west||end){
   strip(G,e,upper-.12,roof-.12,1,'flat','#b0a498',0,undefined,.018);
   for(let y=upper+.40;y<roof-.3;y+=.49)
    midrisePart(G,e,e.L*.5,y,.029,e.L,.022,.039,'#827b71');
  }
  midrisePart(G,e,e.L*.5,roof-.13,0,e.L+.08,.14,.14,'#bcb4a6');
  if(!end||e.L<4)return;
  const u=e.L*.5,w=Math.min(e.L*.62,3.4);
  historicSash(G,e,u,upper+.55,.073,w,1.28,2,1,trim,glass);
  if(west){
   midrisePart(G,e,u,upper-.17,.64,w+.18,.18,1.29,'#b3a593');
   midrisePart(G,e,u,upper+.02,1.20,w,.91,.055,'#799b9f');
   for(const at of [u-w/2,u,u+w/2])midrisePart(G,e,at,upper,1.23,.05,.97,.062,'#d0c7b8');
  }else{
   const doorY=Y(e.mx,e.mz)+.05;
   midrisePart(G,e,u,doorY,.050,1.29,2.19,.11,cedar);
   historicSash(G,e,u+1.23,doorY+.21,.048,1.15,2.05,1,1,trim,glass);
  }
 });
 fillUp(G,[outline],roof-.012,CO(b.roofColor));
 return true;
}

function cliffModernHouses(b,s){
 const G=gOf(GA,b.cx,b.cz),edges=edgesOf(b.poly,(x,z)=>insideP(b.poly,x,z));
 const cranfill=s.k==='cranfillHouse',roof=b.roof,base=b.mid-.10;
 const wall=cranfill?'#786458':'#a59074',wood=cranfill?'#58473a':'#79534a';
 const metal=cranfill?'#575b5c':'#c8c4b8',glass='#53645f';
 const eave=roof-(cranfill?.89:.12);
 for(const e of edges){
  const bottom=Math.min(yMinAlong(e)-.23,base-.68);
  strip(G,e,bottom,base+.08,1,'casaWhiteBrick',cranfill?'#a19b88':'#a69f87',null,null,0);
  strip(G,e,base+.06,eave,1,'cliffCypress',wall,null,null,0);
  midrisePart(G,e,e.L/2,eave-.12,0,e.L+.26,.18,cranfill?.62:.43,metal);
  if(e.L<3.55)continue;
  const gallery=cranfill?(e.nz<-.91&&e.mx>-1183||e.nx>.94&&e.mz>154)
   :e.nz>.93||e.nx<-.91&&e.mz>98;
  const count=Math.max(1,Math.round(e.L/(gallery?2.84:3.81))),w=e.L/count;
  for(let i=0;i<count;i++){
   const u=(i+.5)*w;
   if(cranfill){
    if(gallery)historicSash(G,e,u,base+.32,.036,w*.87,eave-base-.66,2,1,wood,glass);
    else if(i%2===0)historicSash(G,e,u,eave-.88,.036,w*.62,.53,3,1,wood,glass);
   }else if(gallery){
    const balcony=base+.85;
    historicSash(G,e,u,balcony+.13,.036,w*.68,eave-balcony-.61,2,1,wood,glass);
    midrisePart(G,e,u,balcony-.17,.57,w+.05,.21,1.15,wood);
    midrisePart(G,e,u,balcony,1.12,w+.035,.78,.13,wood);
    midrisePart(G,e,u-w/2+.055,bottom,1.05,.12,balcony-bottom,.12,'#aea392');
   }else{
    historicSash(G,e,u,base-.48,.036,w*.52,1.17,2,2,'#a99d85',glass);
    if(i%2===0)historicSash(G,e,u,eave-1.43,.036,w*.55,.82,2,1,wood,glass);
   }
  }
 }
 if(!cranfill){
  fillUp(G,[b.poly],eave-.04,CO(metal));
  return true;
 }
 const axis=edges.filter(e=>Math.abs(e.nz)>.94).sort((a,b)=>b.L-a.L)[0];
 if(axis)surveyedRoof(G,b.poly,axis,eave,roof,'hip',metal);
 else fillUp(G,[b.poly],eave,CO(metal));

 // The recessed courtyard occupies the notch beside the garage.
 const court=[[-1182.1,147.5],[-1177.5,147.8],[-1177.4,152.7],[-1182.5,152.4]];
 const ground=Y(-1179.8,150.2)+.10;
 fillUp(G,[court],ground,CO('#a59b84'));
 for(const [x,z] of [[-1181.1,149.5],[-1178.8,150.6]])
  box(G,x,ground+.02,z,.54,.09,.64,CO('#c1b7a1'),.07);
 // Aerial outline of the existing pool sits east of the house footprint.
 const px=-1158.9,pz=154.8,py=Y(px,pz)+.20;
 box(G,px,py,pz,5.19,.19,7.29,CO('#b4a58d'),.075);
 box(G,px,py+.191,pz,3.84,.022,6.02,CO('#407c83'),.075);
 return true;
}

function lowerDragRetail(b){
 const tiles=gOf(GA,b.cx,b.cz),solid=gOf(GA,b.cx,b.cz);
 const edges=edgesOf(b.poly,(x,z)=>insideP(b.poly,x,z));
 const corner=b.name==='Möge Tee',twoStory=b.name==='2004 Guadalupe Street';
 const roof=b.roof;
 fillUp(solid,[b.poly],roof-.17,CO(b.roofColor));
 for(const e of edges){
  const street=e.nx>.96;
  const pale=corner&&e.nz>.85;
  const finish=twoStory?'wedgewoodBrick':pale?'casaWhiteBrick':'flat';
  const tint=twoStory?'#e0c9a2':pale?'#ffffff':street?'#e2dfd1':corner?'#6893a0':'#b8b4a6';
  strip(tiles,e,b.base,roof,2,finish,tint,0,()=>0,.031);
  midrisePart(solid,e,e.L/2,roof-.15,.025,e.L,.20,.20,twoStory?'#746050':'#b6b4a8');
  if(twoStory)midrisePart(solid,e,e.L/2,b.mid-.18,.05,e.L,.36,.14,'#343638');
 }
 return true;
}

function west23Congregational(b){
 const solid=gOf(GA,b.cx,b.cz),walls=gOf(GA,b.cx,b.cz);
 const edges=edgesOf(b.poly,(x,z)=>insideP(b.poly,x,z));
 const south=edges.filter(e=>e.nz>.95&&e.L>9).sort((a,c)=>c.mx-a.mx);
 const [entry,wing]=south;
 if(!entry||!wing)return false;
 const stone='#c9ba9e',trim='#d7c8ad',tile='#a26247',deck=b.mid+.30,eave=44.45;
 for(const e of edges)
  strip(walls,e,yMinAlong(e)-.24,eave,2,'dosRiosStone',e===wing?'#dfd6c3':'#e7d1ad',0,()=>0,0);
 fillUp(solid,[b.poly],eave-.03,CO(tile));
 historicRoof(solid,entry,.08,entry.L-.08,.23,-18.85,eave,50.6,0,[tile,'#87533d',stone]);
 historicRoof(solid,wing,.12,wing.L-.12,.21,-10.83,eave,46.55,.70,[tile,'#8f563e',stone]);
 const landing=(u,y,d,w,h,depth,color)=>midrisePart(solid,entry,u,y,d,w,h,depth,color);
 const ridge=(a,c,n)=>tf(solid,a,c,n,[entry.nx,0,entry.nz],CO(trim));
 for(const u of [entry.L*.31,entry.L*.71]){
  const w=2.82,bottom=deck+.10,spring=bottom+2.28,peak=spring+1.12,d=1.02;
  const left=PT(entry,u-w/2,spring,d),right=PT(entry,u+w/2,spring,d),top=PT(entry,u,peak,d);
  const recess='#463c33',wall='#a9977c';
  landing(u,bottom,.14,w-.54,spring-bottom,.12,recess);
  tf(solid,PT(entry,u-w*.39,spring,.22),PT(entry,u+w*.39,spring,.22),
   PT(entry,u,peak-.25,.22),[entry.nx,0,entry.nz],CO(recess));
  for(const side of [-1,1]){
   landing(u+side*(w/2-.11),bottom,.64,.29,spring-bottom,.90,wall);
   const innerBase=PT(entry,u+side*(w/2-.25),spring-.08,d+.01);
   const innerPeak=PT(entry,u,peak-.31,d+.01);
   const outerBase=side<0?left:right;
   ridge(outerBase,top,innerPeak);
   ridge(outerBase,innerPeak,innerBase);
  }
 }
 const y=Y(entry.mx+entry.nx*2.7,entry.mz+entry.nz*2.7);
 landing(entry.L*.52,y-.18,1.65,entry.L*.95,Math.max(.44,deck-y+.18),2.57,'#c7bba3');
 landing(entry.L*.52,deck-.05,1.67,entry.L*.95,.13,2.62,'#beae94');
 historicSash(solid,entry,entry.L*.73,y+.15,3.02,1.35,clamp(deck-y-.06,.35,1.25),3,2,'#e2ddd1','#737972');
 midriseRail(solid,entry,.28,entry.L*.36,deck+.06,2.93,'#504d43');
 for(let i=0;i<8;i++){
  const step=.19*(i+1);
  landing(entry.L*.53,deck-1.52,3.10+i*.25,1.42,1.52-step+.19,.27,'#b3a186');
 }
 for(const frac of [.22,.53,.81]){
  const u=wing.L*frac, sill=deck+.20;
  historicSash(solid,wing,u,sill,.105,1.20,2.04,2,3,'#b9aa90','#435451');
  const glass=['#66746a','#827653','#4c6563'];
  for(let i=0;i<3;i++)midrisePart(solid,wing,u,sill+.14+i*.58,.177,.42,.28,.022,glass[i]);
 }
 const wy=yMinAlong(wing)-.12;
 midrisePart(solid,wing,wing.L/2,wy,2.05,wing.L,Math.max(.46,deck-wy),.34,'#e0dad0');
 midriseRail(solid,wing,.25,wing.L-.25,deck,2.09,'#55554d');
 return true;
}

function nineHundredComplex(b,s){
 const G=gOf(GA,b.cx,b.cz);
 const edges=edgesOf(b.poly,(x,z)=>insideP(b.poly,x,z));
 const garage=s.k==='nineHundredGarage';
 const grade=b.mid,roof=garage?b.roof-2.46:55.10;
 const plaster='#d9c695',trim='#e1d2a9',stone='#c7b895',metal='#8c8880',glass='#627f8b',shadow='#464139';
 const part=(e,u,y,d,w,h,thick,c)=>midrisePart(G,e,u,y,d,w,h,thick,c);
 const south=edges.filter(e=>e.nz>.95).sort((a,c)=>c.L-a.L);
 const street=south.find(e=>garage||e.mx>-780);
 if(!street)return false;
 for(const e of edges){
  const isWing=!garage&&e.mx>-782&&e.mz<-154&&e.mz>-184;
  const cap=isWing?roof:garage?roof:b.roof;
  strip(G,e,b.base,garage?grade+.93:grade+3.54,1,'dosRiosStone',stone,0,()=>0,0);
  strip(G,e,garage?grade+.93:grade+3.54,cap,garage?5:4,'flat',plaster,0,()=>0,0);
  if(e.L<3.2)continue;
  if(garage){
   const count=Math.max(1,Math.round(e.L/(e===street?6.9:5.3))),w=e.L/count;
   const passage=e===street?Math.min(6.42,w*.85):0;
   if(passage)part(e,e.L*.72,grade+.06,.07,passage,2.68,.14,'#373532');
   for(let j=0;j<4;j++){
    const y=grade+3.72+j*2.56;
    for(let i=0;i<count;i++){
     const u=(i+.5)*w;
     part(e,u,y,.046,w-.46,1.15,.075,shadow);
     for(const h of [.19,.53,.85])part(e,u,y+h,.102,w-.46,.047,.045,'#908572');
    }
    part(e,e.L/2,y-.10,.078,e.L,.15,.16,trim);
   }
   part(e,e.L/2,roof-.18,.065,e.L,.43,.17,trim);
   continue;
  }
  const bays=Math.max(1,Math.round(e.L/3.65)),w=e.L/bays;
  for(let j=0;j<(isWing?4:2);j++){
   const y=grade+.50+j*2.93;
   for(let i=0;i<bays;i++){
    const u=(i+.5)*w;
    const balcony=isWing&&e.nz>.92&&i%3===1&&j>0;
    if(balcony){
     part(e,u,y-.12,.28,w*.81,.16,.63,'#a69672');
     part(e,u,y,.10,w*.77,2.30,.14,shadow);
     historicSash(G,e,u,y+.11,.175,w*.48,1.96,2,1,trim,'#657475');
     midriseRail(G,e,u-w*.38,u+w*.38,y-.18,.59,'#635f54');
    }else historicSash(G,e,u,y+.41,.05,w*.65,1.44,2,2,trim,glass);
   }
   part(e,e.L/2,y-.17,.08,e.L,.14,.14,j===0?'#c4ad85':trim);
  }
 }
 fillUp(G,[b.poly],garage?roof-.02:b.roof-.09,CO(garage?'#857f73':'#a7a29a'));
 if(garage){
  const upper=[[-717.6,-212.4],[-690,-209.8],[-691.1,-196.2],[-718.4,-198.9]];
  for(const e of edgesOf(upper,(x,z)=>insideP(upper,x,z)))
   strip(G,e,roof-.05,b.roof,1,'flat',plaster,0,()=>0,0);
  fillUp(G,[upper],b.roof,CO('#817e7a'));
  const u=street.L*.72;
  for(let i=-7;i<=7;i++)part(street,u+i*.37,grade+.11,.152,.049,1.77,.049,'#8d7e69');
  const t=street.L*.28;
  for(const x of [t-1.28,t,t+1.28])historicSash(G,street,x,roof-.92,.072,.77,.53,1,1,'#d8c299','#71828a');
  historicRoof(G,street,t-2.8,t+2.8,.17,-5.25,roof+.08,roof+1.74,1.18,[metal,'#726f69',trim]);
  s._sign=sign(street,street.L*.30,grade+2.78,.49,s.sign.i,s.sign.c,.164);
  return true;
 }

 // The four-story residential bar and its two raised roof lanterns sit over the lower podium.
 const residential=[[-781.8,-182.5],[-724.6,-178.2],[-726.3,-156.5],[-783.7,-161.2]];
 surveyedRoof(G,residential,street,roof-.02,56.38,'side','#a5a5a1');
 const along={...street,ax:-779.2,az:-169.3,ux:.997,uz:.079,nx:-.079,nz:.997};
 const clerestoryBottom=55.56,clerestoryTop=57.02;
 part(along,26.7,clerestoryBottom,0,42.6,clerestoryTop-clerestoryBottom,3.74,trim);
 for(let i=0;i<18;i++)historicSash(G,along,7.3+i*2.27,clerestoryBottom+.66,1.89,.51,.45,1,1,trim,glass);
 for(const u of [6.9,46.9]){
  part(along,u,55.65,1.05,3.7,1.94,5.08,plaster);
  historicSash(G,along,u,56.07,3.62,2.40,1.15,3,1,trim,glass);
  historicRoof(G,along,u-2.14,u+2.14,3.87,-1.73,57.61,58.65,.20,[metal,'#86827d',plaster]);
 }
 return true;
}

function centralWestCampusFlats(b,s){
 const G=gOf(GA,b.cx,b.cz);
 const edges=edgesOf(b.poly,(x,z)=>insideP(b.poly,x,z));
 const sanRemo=s.k==='sanRemo',sanAntonio=s.k==='sanAntonio2008';
 const side=sanRemo?[0,1]:sanAntonio?[1,0]:[-1,0];
 const fronts=edges.filter(e=>e.L>2.6&&e.nx*side[0]+e.nz*side[1]>.94);
 const front=fronts.slice().sort((a,c)=>c.L-a.L)[0];
 if(!front)return false;
 const grade=b.mid,cap=b.roof-(sanAntonio?1.35:2.10);
 const trim=sanRemo?'#ebe0c9':sanAntonio?'#c7c0b5':'#bfb8a3';
 const masonry=sanRemo?'#f2e0bb':sanAntonio?'#cab091':'#d4cab4';
 const glass='#5e7179',frame=sanRemo?'#56554c':'#444c4b';
 const part=(e,u,y,d,w,h,thick,c)=>midrisePart(G,e,u,y,d,w,h,thick,c);
 for(const e of edges){
  strip(G,e,b.base,cap,3,sanRemo?'casaWhiteBrick':'wedgewoodBrick',masonry,0,()=>0,0);
  const main=fronts.includes(e);
  const access=sanRemo&&main&&e.L>5;
  const bays=Math.max(1,Math.round(e.L/(sanRemo?4.18:3.35))),w=e.L/bays;
  if(e.L<2.6)continue;
  for(let floor=0;floor<3;floor++){
   const deck=grade+.13+floor*(sanAntonio?3.05:2.67);
   if(deck+2.3>cap)continue;
   if(access&&floor>0){
    part(e,e.L/2,deck-.16,.56,e.L,.18,1.14,'#b5aa91');
    midriseRail(G,e,.06,e.L-.06,deck,1.11,frame);
   }
   for(let bay=0;bay<bays;bay++){
    const u=(bay+.5)*w,door=access&&bay%2===0&&w>2.8;
    if(door)part(e,u-w*.25,deck,.065,.82,2.07,.12,'#645b50');
    historicSash(G,e,u+(door?w*.105:0),deck+.64,.06,w*(door?.51:.62),1.34,2,2,trim,glass);
    if(!sanRemo&&!sanAntonio&&main&&floor>0&&bay%2===0)midriseRail(G,e,u-w*.33,u+w*.33,deck+.56,.14,frame);
   }
  }
  part(e,e.L/2,cap-.16,.01,e.L,.19,.22,sanAntonio?'#7e6a5b':'#b2a995');
 }
 surveyedRoof(G,b.poly,front,cap,b.roof,sanRemo?'hip':sanAntonio?'front':'side',b.roofColor);
 if(sanRemo){
  for(const [x,w] of [[-878.9,6.1],[-866.5,5.8],[-854.5,5.9]]){
   const north={...front,ax:x,az:-9.4+(x+883.4)*.075,ux:.997,uz:.075,nx:.075,nz:-.997};
   historicRoof(G,north,-w/2,w/2,.14,-4.72,cap-.01,cap+1.70,.20,['#716d63','#656158','#a9a28c']);
  }
  const u=front.L*.56;
  for(let j=0;j<2;j++)for(let i=0;i<13;i++){
   const rise=(i+1)*.205;
   part(front,u-2.10+i*.30,grade+.13+j*2.67+rise-.135,1.47,.31,.135,.69,'#ada18a');
  }
 }else{
  const entry=fronts.find(e=>sanAntonio?e.mz>307&&e.mz<315:e.mz>-63&&e.mz<-54)||front;
  const u=entry.L/2,low=yMinAlong(entry),width=sanAntonio?1.55:3.32;
  part(entry,u,low+.05,.118,width,2.36,.21,'#303434');
  part(entry,u,low+2.38,.18,width+.40,.18,.40,trim);
  for(const x of [u-width*.5-.12,u+width*.5+.12])part(entry,x,low,.18,.18,2.47,.33,trim);
  if(!sanAntonio){
   part(entry,u,low+1.92,.39,width-.12,.16,.056,'#5a9690');
   for(let i=-6;i<=6;i++)part(entry,u+i*.24,low+.10,.34,.035,1.64,.046,frame);
  }
  s._sign=sign(entry,u,low+2.80,.28,s.sign.i,s.sign.c,.27);
 }
 return true;
}

function pearlAndLeonLowRise(b,s){
 const G=gOf(GA,b.cx,b.cz),pearl=s.k==='pearl2509';
 const edges=edgesOf(b.poly,(x,z)=>insideP(b.poly,x,z));
 const street=edges.filter(e=>(pearl?-e.nx:e.nx)>.94).sort((a,c)=>c.L-a.L)[0];
 if(!street)return false;
 const grade=b.mid,eave=b.roof-(pearl?2.02:.68),deck=grade+(pearl?2.52:1.0);
 const stone=pearl?'#d7c2a8':'#afc0c3',frame=pearl?'#9a8979':'#51656a',glass='#586c73';
 const part=(e,u,y,d,w,h,thick,c)=>midrisePart(G,e,u,y,d,w,h,thick,c);
 for(const e of edges){
  const end=e.nx<-.93||e.nx>.93;
  strip(G,e,b.base,deck,1,pearl?'dosRiosStone':'flat',pearl?'#c9b9a3':'#5a5c59',0,()=>0,0);
  strip(G,e,deck,eave,pearl?3:2,pearl?'dosRiosStone':'saladoLaps',stone,0,()=>0,0);
  const bays=Math.max(1,Math.round(e.L/(pearl?3.75:3.04))),w=e.L/bays;
  if(e.L>=2.17&&(!end||e===street)){
   for(let j=0;j<(pearl?3:2);j++){
    const y=deck+.22+j*(pearl?2.59:2.38);
    if(y+1.75>eave)continue;
    for(let i=0;i<bays;i++){
     const u=(i+.5)*w;
     const balcony=pearl&&e===street&&i===1&&j<2;
     if(balcony){
      part(e,u,y-.10,.40,w*.78,.18,.86,'#9c8b75');
      part(e,u,y+.02,.80,w*.80,.71,.12,'#c9b89e');
     }
     historicSash(G,e,u,y+.32,.05,w*(pearl?.55:.66),pearl?1.34:1.16,2,2,frame,glass);
     if(!pearl&&!end&&j===0&&w>2.7){
      part(e,u+w*.35,y-.12,.073,.67,1.91,.11,(i+j)%3?'#728180':'#cbaa50');
     }
    }
   }
  }
  if(!pearl&&end&&e.L>5){
   const y=yMinAlong(e);
   part(e,e.L/2,y+.12,.051,e.L-.38,2.05,.075,'#2e3030');
   for(const u of [.33,e.L/2,e.L-.33])part(e,u,y+.03,.20,.15,2.18,.15,'#a9aba3');
  }
  part(e,e.L/2,eave-.15,.025,e.L,.22,.24,frame);
 }
 if(pearl){
  const y=yMinAlong(street),u=street.L*.51,w=street.L*.63;
  part(street,u,y+.14,.07,w,2.08,.13,'#292f2d');
  part(street,u,y+2.14,.14,w+.28,.22,.27,'#aaa093');
  for(const a of [u-w/2-.12,u+w/2+.12])part(street,a,y,.15,.21,2.28,.28,'#baa890');
  surveyedRoof(G,b.poly,street,eave,b.roof,'hip','#675d56');
  s._sign=sign(street,.25*street.L,y+2.77,.25,s.sign.i,s.sign.c,.17);
 }else{
  const orientation={...street,ax:-931,az:-348.3,ux:.998,uz:.065,nx:-.065,nz:.998};
  for(const [a,c,d,cap] of [[.0,10.4,5.45,43.79],[10.4,23.3,6.31,44],
   [23.3,32.4,5.18,43.83],[32.4,51.5,5.58,43.91]]){
   historicRoof(G,orientation,a,c,d,-d,eave,cap,.60,['#c9cdca','#b4b9ba','#91a2a3']);
  }
  fillUp(G,[b.poly],eave-.03,CO('#bfc4c4'));
 }
 return true;
}

function west26Courtyard(b,s){
 const G=gOf(GA,b.cx,b.cz),edges=edgesOf(b.poly,(x,z)=>insideP(b.poly,x,z));
 const wall='#dcc8a5',trim='#4c6477',metal='#303e40',roof=b.roof,grade=b.mid;
 const part=(e,u,y,d,w,h,thick,c)=>midrisePart(G,e,u,y,d,w,h,thick,c);
 for(const e of edges){
  strip(G,e,b.base,roof,2,'dosRiosStone',wall,0,()=>0,0);
  part(e,e.L/2,roof-.22,.025,e.L,.27,.23,trim);
  const facesCourt=Math.abs(e.nz)<.16&&e.L>12&&Math.abs(e.mx+560)<8&&e.mz<-480;
  if(e.L<4||e.nz<-.93)continue;
  const bays=Math.round(e.L/3.6),w=e.L/bays;
  for(let level=0;level<2;level++){
   const y=grade+.06+level*2.65;
   if(facesCourt&&level){
    part(e,e.L/2,y-.14,.42,e.L,.18,.90,'#b3a28b');
    midriseRail(G,e,.05,e.L-.05,y,.88,metal);
   }
   for(let i=0;i<bays;i++){
    const u=(i+.5)*w;
    if(facesCourt)part(e,u-w*.25,y,.063,.78,2.03,.14,'#6f6654');
    historicSash(G,e,u+(facesCourt?w*.13:0),y+.67,.052,w*.50,1.25,2,2,'#a49378','#657776');
   }
  }
 }
 fillUp(G,[b.poly],roof-.13,CO('#747d89'));
 const cx=-559.4,cz=-492.5,y=Y(cx,cz)+.10;
 const ellipse=(rx,rz)=>Array.from({length:32},(_,i)=>[cx+rx*Math.cos(i*TAU/32),cz+rz*Math.sin(i*TAU/32)]);
 const outside=ellipse(3.02,4.91),water=ellipse(2.60,4.50);
 fillUp(G,[outside,water.slice().reverse()],y+.04,CO('#c4ad8d'));
 fillUp(G,[water],y+.016,CO('#459196'));
 const gate={ax:-564,az:-500.8,mx:-559.5,mz:-500.8,ux:1,uz:0,nx:0,nz:-1,L:9};
 const low=Y(gate.mx,gate.mz);
 for(const u of [.2,8.82])part(gate,u,low-.04,0,.42,1.94,.46,'#b6a38a');
 for(let i=0;i<30;i++)part(gate,.43+i*.286,low+.09,0,.039,1.65,.046,metal);
 for(const h of [.28,1.52])part(gate,gate.L/2,low+h,0,8.55,.062,.060,metal);
 part(gate,gate.L/2,low+.76,-.038,.47,.39,.048,'#64727a');
 s._sign=sign(gate,gate.L/2,low+.96,.145,s.sign.i,s.sign.c,.023);
 return true;
}

function sanPedro2710(b){
 const G=gOf(GA,b.cx,b.cz);
 const edges=edgesOf(b.poly,(x,z)=>insideP(b.poly,x,z)),base=b.mid,eave=b.roof-1.94;
 const east=edges.filter(e=>e.nx>.95).sort((a,c)=>c.L-a.L)[0];
 if(!east)return false;
 const color='#505b5d',frame='#303b39',wood='#9c6e46',glass='#586d64';
 const part=(e,u,y,d,w,h,thick,c)=>midrisePart(G,e,u,y,d,w,h,thick,c);
 for(const e of edges){
  strip(G,e,b.base,base+1.72,1,'flat','#6c6e69',0,()=>0,0);
  strip(G,e,base+1.72,eave,3,'cliffCypress',color,0,()=>0,0);
  if(e.L<3.4)continue;
  const bays=Math.round(e.L/3.44),w=e.L/bays;
  for(let j=0;j<3;j++){
   const deck=base+1.12+j*3.09;
   for(let i=0;i<bays;i++){
    const u=(i+.5)*w,tall=j>0&&i%3===0;
    historicSash(G,e,u,deck+.66,.052,w*(tall?.32:.53),tall?1.96:1.46,1,tall?1:2,frame,glass);
   }
  }
  if(e.nx<-.94&&e.L>7){
   for(const h of [base+1.63,base+4.46]){
    part(e,e.L/2,h-.16,.81,e.L-.54,.18,1.63,wood);
    part(e,e.L/2,h+.02,1.62,e.L-.54,.20,.14,frame);
    for(let j=0;j<5;j++)part(e,e.L/2,h+.22+j*.14,1.68,e.L-.58,.029,.035,frame);
   }
   historicSash(G,e,e.L*.63,base+1.68,.09,1.06,2.17,1,1,frame,glass);
  }
 }
 surveyedRoof(G,b.poly,east,eave,b.roof,'side','#514e4b');
 return true;
}

function parksAnnexB(b){
 const G=gOf(GA,b.cx,b.cz),edges=edgesOf(b.poly,(x,z)=>insideP(b.poly,x,z));
 const fascia='#d2cfbf',roof=b.roof;
 for(const e of edges){
  strip(G,e,b.base,roof,2,'flat','#d0c7b5',0,()=>0,0);
  midrisePart(G,e,e.L/2,roof-.21,.04,e.L,.27,.21,fascia);
 }
 fillUp(G,[b.poly],roof-.13,CO('#c5c4be'));
 for(const [x,z,w,d] of [[-765,-1012.4,1.85,1.15],[-769.3,-1016.2,1.1,1.02],[-765.8,-1006.50,1.23,1.05],[-768.78,-1020.6,1.17,.74]])
  box(G,x,roof-.08,z,w,.59,d,CO('#7d8581'),.075);
 return true;
}

function rioGrandeCorner2826(b,s){
 const G=gOf(GA,b.cx,b.cz);
 const E=edgesOf(b.poly,(x,z)=>insideP(b.poly,x,z));
 const rear=s.k==='rio2826Rear',grade=b.mid,eave=grade+(rear?5.16:3.89);
 const wall=rear?'#c2bfb1':'#b8b6a3',trim=rear?'#858981':'#d5d0c3';
 const blue=rear?'#69544d':'#506f89',stone='#ba9576',dark='#5a5b51';
 const front=E.filter(e=>(rear?e.nz:e.nx)>.94).sort((a,c)=>c.L-a.L)[0];
 if(!front)return false;
 const part=(e,u,y,d,w,h,thick,c)=>midrisePart(G,e,u,y,d,w,h,thick,c);
 for(const e of E){
  strip(G,e,b.base,eave,rear?2:1,'saladoLaps',wall,0,()=>0,0);
  part(e,e.L/2,eave-.13,.036,e.L,.14,.23,trim);
  if(e.L<3.4)continue;
  const n=Math.max(1,Math.round(e.L/3.35));
  for(let i=0;i<n;i++){
   const u=(i+.50)*e.L/n;
   historicSash(G,e,u,grade+(rear?3.10:1.04),.06,Math.min(1.44,e.L/n*.6),1.55,2,2,trim,'#566e71');
  }
  if(!rear&&e.nz>.93&&e.L>=6.4){
   const deck=grade+.25,d=1.24,w=e.L-.23;
   part(e,e.L/2,deck-.28,.54,w,.32,1.22,stone);
   qf(G,PT(e,.10,eave-.22,.014),PT(e,e.L-.1,eave-.22,.014),
    PT(e,e.L-.1,eave-.66,d),PT(e,.10,eave-.66,d),UP,CO(blue));
   for(const u of [.28,e.L*.35,e.L*.66,e.L-.28])
    part(e,u,deck,d-.12,.13,eave-deck-.61,.14,trim);
   midriseRail(G,e,.30,e.L-.31,deck-.06,d-.12,dark);
  }
 }
 surveyedRoof(G,b.poly,front,eave,b.roof,'hip',blue);
 const L=front.L,u=L*(rear?.50:.44);
 if(rear){
  const deck=grade+2.66,w=L-.17;
  part(front,u,grade+.06,.072,w,2.43,.15,'#dedbd0');
  part(front,u,deck-.20,.54,w,.22,1.25,'#a19c8e');
  part(front,u,eave-.18,.50,w+.29,.16,1.34,blue);
  for(const v of [.15,L*.51,L-.19])part(front,v,deck,1.07,.125,eave-deck-.18,.125,trim);
  midriseRail(G,front,.17,L-.20,deck-.05,1.13,dark);
  return true;
 }
 const deck=grade+.21,w=Math.min(4.45,L*.57),fascia=eave-.51;
 part(front,u,deck-.30,.49,w+.4,.33,1.30,stone);
 for(const x of [u-w/2,u+w/2]){
  part(front,x,deck,.83,.51,fascia-deck+.72,.48,stone);
  part(front,x,fascia+.69,.85,.66,.15,.58,'#cab198');
 }
 historicRoof(G,front,u-w/2-.17,u+w/2+.17,1.34,-1.88,fascia,fascia+1.24,.03,[blue,'#5e7e96',blue]);
 part(front,u,deck,.096,1.38,2.62,.15,'#393e3a');
 historicSash(G,front,u,deck+.31,.169,1.18,2.06,2,2,trim,'#4a5e5c');
 s._sign=sign(front,u,fascia-.30,.28,s.sign.i,s.sign.c,1.37);
 return true;
}

function upperRioFlats(b,s){
 const G=gOf(GA,b.cx,b.cz),E=edgesOf(b.poly,(x,z)=>insideP(b.poly,x,z));
 const elms=s.k==='elmsNueces',grade=b.mid,eave=b.roof-(elms?1.40:1.64);
 const brick=elms?'#bf9e7f':'#c08c74',siding=elms?'#d6d3c5':'#b58f7b',trim=elms?'#b8b8ab':'#a7977e';
 const front=E.filter(e=>-e.nx>.93&&e.L>3.6).sort((a,c)=>c.L-a.L)[0];
 if(!front)return false;
 const part=(e,u,y,d,w,h,thick,c)=>midrisePart(G,e,u,y,d,w,h,thick,c);
 for(const e of E){
  strip(G,e,b.base,grade+2.78,1,'wedgewoodBrick',brick,0,()=>0,0);
  strip(G,e,grade+2.78,eave,elms?2:1,elms?'saladoLaps':'wedgewoodBrick',siding,0,()=>0,0);
  part(e,e.L/2,eave-.15,.048,e.L,.16,.20,elms?trim:'#794940');
  if(e.L<3.4)continue;
  const bays=Math.max(1,Math.round(e.L/3.05)),w=e.L/bays;
  for(let j=0;j<(elms?3:2);j++)for(let i=0;i<bays;i++){
   const u=(i+.5)*w,y=grade+.46+2.85*j;
   if(y+1.30>eave)continue;
   historicSash(G,e,u,y,.064,w*.59,1.38,2,2,trim,'#4e6261');
   if(elms&&j===1&&e.L>6&&i%3===1){
    part(e,u,y-.20,.54,w*.97,.18,1.11,'#8f8171');
    midriseRail(G,e,u-w*.47,u+w*.47,y-.22,1.06,'#666960');
   }
  }
 }
 surveyedRoof(G,b.poly,front,eave,b.roof,elms?'hip':'front',b.roofColor);
 if(elms){
  box(G,b.cx+1.26,eave-.29,b.cz-.84,.72,1.88,.64,CO('#bcb8ae'),.085);
 }else{
  const u=front.L*.70,deck=grade+2.79,w=Math.min(2.49,front.L*.35);
  part(front,front.L/2,grade+2.47,.062,front.L,.22,.08,'#d2b59a');
  part(front,u,deck-.13,.57,w,.17,1.22,'#a98f75');
  midriseRail(G,front,u-w/2+.04,u+w/2-.04,deck-.08,1.15,'#604f40');
  for(let i=0;i<13;i++){
   const y=grade+.15+i*.198,at=u+1.30-i*.102,d=2.53-i*.104;
   part(front,at,y,d,.77,.14,.20,'#9f8063');
   for(const shift of [-.41,.41])
    part(front,at+shift,y,d,.035,.84,.034,'#74634f');
  }
  part(front,u+.04,grade+.12,.09,.98,2.05,.13,'#524a40');
  s._sign=sign(front,front.L*.53,grade+2.40,.29,s.sign.i,s.sign.c,.14);
 }
 return true;
}

function caswellTennisClubhouse(b,canopy){
 const G=gOf(GA,b.cx,b.cz),edges=edgesOf(b.poly,(x,z)=>insideP(b.poly,x,z));
 const east=edges.find(e=>e.nx>.9&&e.L>4),south=edges.find(e=>e.nz>.9&&e.L>4);
 if(!east||!south)return false;
 const wall='#bfa87f',steel='#3d595d',trim='#c7c6b5',glass='#526165';
 const roof=b.roof,grade=b.mid;
 if(canopy){
  const underside=roof-.55;
  fillUp(G,[b.poly],roof,CO('#91958b'));
  for(const e of edges){
   midrisePart(G,e,e.L/2,underside,.02,e.L,.55,.12,steel);
   for(const t of [.09,.91]){
    const u=t*e.L,[x,,z]=PT(e,u,0,.05),y=Y(x,z);
    midrisePart(G,e,u,y,.03,.12,underside-y,.14,steel);
   }
  }
  for(let u=.26;u<east.L;u+=.27)
   midrisePart(G,east,u,roof-.045,-south.L/2,.056,.073,south.L,trim);
  return true;
 }
 const floor=roof-2.97,top=roof-.35,west=edges.find(e=>e.nx<-.9&&e.L>8);
 for(const e of edges){
  const lower=yMinAlong(e)-.16;
  strip(G,e,lower,floor,1,'wedgewoodBrick',wall,0,()=>0,0);
  midrisePart(G,e,e.L/2,floor-.18,.08,e.L,.18,.21,trim);
  midrisePart(G,e,e.L/2,top,.08,e.L+.32,.35,.24,steel);
  const bays=Math.max(2,Math.round(e.L/2.77));
  for(let i=0;i<bays;i++){
   const u=(i+.5)*e.L/bays;
   midrisePart(G,e,u,floor,.025,.12,top-floor,.15,steel);
  }
  if(e!==west)strip(G,e,floor,top,1,'wedgewoodBrick',wall,0,()=>0,0);
 }
 fillUp(G,[b.poly],roof,CO('#bbbcb0'));
 historicSash(G,east,east.L*.52,grade-.47,.07,Math.min(5.9,east.L*.54),2.10,5,2,steel,glass);
 historicSash(G,south,south.L*.52,grade-.37,.07,Math.min(3.7,south.L*.61),1.68,3,2,steel,glass);
 if(west){
  const length=west.L*.87,depth=1.42;
  midrisePart(G,west,west.L/2,floor-.23,depth/2,length,.21,depth,trim);
  midriseRail(G,west,(west.L-length)/2,(west.L+length)/2,floor,depth-.10,steel);
  for(const v of [.20,.50,.80])
   midrisePart(G,west,west.L*v,floor,depth-.10,.14,top-floor,.14,steel);
  midrisePart(G,west,west.L/2,top,depth/2,length,.25,depth,steel);
 }
 return true;
}

function neillCochranMuseum(b){
 const G=gOf(GA,b.cx,b.cz),outer=b.poly,edges=edgesOf(outer,(x,z)=>insideP(outer,x,z));
 const front=edges.find(e=>e.nx>.93&&e.L>12);
 if(!front)return false;
 const depth=3.86,wall='#c5b696',trim='#ece8d9',shutter='#333d35',glass='#626b62';
 const grade=Y(front.mx,front.mz),deck=grade+.70,eave=b.roof-1.16,balcony=deck+3.82;
 const along=(x,z)=>(x-front.ax)*front.nx+(z-front.az)*front.nz;
 const clip=(poly,bound,side)=>{
  const result=[];
  for(let i=0;i<poly.length;i++){
   const a=poly[i],c=poly[(i+1)%poly.length],da=side*(along(...a)-bound),dc=side*(along(...c)-bound);
   if(da<=0)result.push(a);
   if((da<0)!==(dc<0))result.push(a.map((v,k)=>lerp(v,c[k],da/(da-dc))));
  }
  return result;
 };
 const seam=-15.9,inner=clip(outer,-depth,1);
 const shell=edgesOf(inner,(x,z)=>insideP(inner,x,z)).flatMap(e=>{
  const d0=along(e.ax,e.az),d1=along(e.ax+e.ux*e.L,e.az+e.uz*e.L);
  const f=(seam-d0)/(d1-d0);
  if(!(f>.02&&f<.98))return [e];
  const segment=(a,c)=>({...e,ax:e.ax+e.ux*e.L*a,az:e.az+e.uz*e.L*a,L:e.L*(c-a),mx:e.ax+e.ux*e.L*(a+c)/2,mz:e.az+e.uz*e.L*(a+c)/2});
  return [segment(0,f),segment(f,1)];
 });
 for(const e of shell){
  const face=e.nx>.93,base=yMinAlong(e)-.15;
  const roof=along(e.mx,e.mz)<seam?eave-2.58:eave;
  strip(G,e,base,roof,2,'wedgewoodBrick',wall,0,()=>0,0);
  if(e.L<4)continue;
  const bays=Math.max(1,Math.round(e.L/3.45));
  const positions=face?[.12,.30,.70,.88]:Array.from({length:bays},(_,i)=>(i+.5)/bays);
  for(const f of positions)for(const [y,height] of [[deck+.19,2.57],[balcony+.25,1.98]]){
   if(y+height>roof-.14)continue;
   const u=e.L*f,width=Math.min(1.21,e.L*.13);
   historicSash(G,e,u,y,.046,width,height,2,3,trim,glass);
   for(const d of [-1,1])
    midrisePart(G,e,u+d*(width*.71+.08),y,.077,width*.43,height,.07,shutter);
  }
  if(face)for(const [y,d,h] of [[deck,2.12,2.89],[balcony,1.83,2.45]]){
   midrisePart(G,e,e.L*.5,y,.058,d+.25,h,.14,trim);
   historicSash(G,e,e.L*.5,y+.16,.139,d,h-.24,3,2,trim,glass);
  }
 }
 const main=clip(outer,seam,-1),rear=clip(outer,seam,1);
 for(const edge of edgesOf(main,(x,z)=>insideP(main,x,z))){
  if(Math.abs(along(edge.mx,edge.mz)-seam)<.03)
   strip(G,edge,eave-2.60,eave,1,'wedgewoodBrick',wall,0,()=>0,0);
 }
 surveyedRoof(G,main,front,eave,b.roof,'hip','#aaa9a0');
 surveyedRoof(G,rear,front,eave-2.58,eave-1.04,'side','#965246');
 const w=front.L,u=w/2;
 for(const [y,h,extra] of [[eave-.52,.46,0],[eave-.07,.16,.21],[eave+.085,.17,.39]])
  midrisePart(G,front,u,y,-depth/2,w+extra,h,depth+extra,trim);
 midrisePart(G,front,u,deck-.20,-depth/2,w,.20,depth+.17,trim);
 for(let i=0;i<6;i++){
  const pos=w*(.052+i*.179),[x,,z]=PT(front,pos,0,-.34),base=Y(x,z);
  midrisePart(G,front,pos,base-.06,-.34,1.14,deck-base+.14,1.16,wall);
  midrisePart(G,front,pos,deck,-.34,.86,.23,.84,trim);
  cyl(G,x,deck+.22,z,.37,.29,eave-deck-.79,CO(trim),16);
  midrisePart(G,front,pos,eave-.61,-.34,.80,.27,.82,trim);
 }
 midrisePart(G,front,u,balcony-.18,-depth+.77,4.20,.26,1.50,trim);
 midriseRail(G,front,u-2.08,u+2.08,balcony,-depth+1.48,trim);
 for(let i=0;i<4;i++)
  midrisePart(G,front,u,grade+i*(deck-grade)/4,-.03-i*.28,2.79,(deck-grade)/4,.35,'#aaa28f');
 return true;
}

function ranchoRioTrailer(b){
 const G=gOf(GA,b.cx,b.cz),ring=b.poly,edges=edgesOf(ring,(x,z)=>insideP(ring,x,z));
 const front=edges.filter(e=>e.L>=2.3)
  .sort((a,c)=>inward(c)-inward(a))[0];
 function inward(e){
  return (e.nx*(-514-e.mx)+e.nz*(-491-e.mz))/Math.max(1,Math.hypot(-514-e.mx,-491-e.mz))+.044*e.L;
 }
 if(!front)return false;
 const grade=Y(b.cx,b.cz),base=grade+.55,roof=grade+3.05,trim='#727b76';
 for(const edge of edges){
  strip(G,edge,base,roof-.11,1,'flat',b.col,0,undefined,0);
  midrisePart(G,edge,edge.L/2,base-.08,.016,edge.L+.06,.14,.08,trim);
  midrisePart(G,edge,edge.L/2,roof-.18,.029,edge.L+.11,.18,.11,'#d4d1c7');
  if(edge.L>3.35)for(const f of [.44,.67])
   midrisePart(G,edge,edge.L*f,base-.38,-.13,.56,.46,.27,'#302e2b');
 }
 fillUp(G,[ring],roof,CO(b.roofColor));
 const center=front.L*.52,width=Math.min(front.L-.27,2.45),counter=base+.73;
 midrisePart(G,front,center,counter-.04,.061,width,1.17,.16,trim);
 midrisePart(G,front,center,counter+.07,.158,width-.18,.95,.05,'#2e3938');
 midrisePart(G,front,center,counter, .28,width+.07,.11,.45,'#b8b1a2');
 midrisePart(G,front,center,counter+1.11,.37,width+.16,.12,.63,b.col);
 if(b.entrance)ranchoRioCourt(G);
 return true;
}

function ranchoRioCourt(G){
 const sails=[
  [[-523.28,-499.08,3.26],[-513.77,-490.08,3.91],[-522.77,-489.10,3.06]],
  [[-517.17,-498.10,3.64],[-503.58,-494.58,4.04],[-513.26,-488.51,3.13]],
  [[-505.45,-498.50,3.49],[-495.60,-496.34,3.88],[-500.02,-485.18,3.08]],
  [[-510.55,-490.86,3.25],[-506.13,-495.56,3.84],[-498.83,-485.18,3.16]],
 ];
 const colors=['#d6c8a7','#cab693','#e0cfaa','#baab91'];
 for(const [i,sail] of sails.entries()){
  const corners=sail.map(([x,z,h])=>{
   const grade=Y(x,z);
   cyl(G,x,grade,z,.058,.058,h,CO('#5f625a'),8);
   return [x,grade+h,z];
  });
  const center=corners.reduce((a,c)=>c.map((v,j)=>a[j]+v/3),[0,-.42,0]);
  for(let j=0;j<3;j++){
   const a=corners[j],b=corners[(j+1)%3];
   tf(G,a,b,center,UP,CO(colors[i]));
   tf(G,a,b,center,[0,-1,0],CO(colors[i]));
  }
 }
 const tables=[[-525.83,-496.54],[-526.85,-493.01],[-521.24,-491.64],[-515.13,-494.19],
  [-512.07,-492.82],[-507.66,-489.88],[-503.58,-490.66],[-499.85,-488.12]];
 for(const [x,z] of tables){
  if(!free(x,z))continue;
  const grade=Y(x,z),wood=CO(x<-522?'#5c8189':'#967956'),frame=CO('#5b5748');
  box(G,x,grade+.74,z,1.62,.070,.70,wood,.08);
  for(const d of [-1,1]){
   box(G,x,grade+.43,z+d*.59,1.63,.07,.25,wood,.08);
   box(G,x+d*.55,grade,z,.11,.74,1.12,frame,.08);
  }
 }
}

function neillCochranOutbuilding(b,quarters){
 const G=gOf(GA,b.cx,b.cz),ring=b.poly,edges=edgesOf(ring,(x,z)=>insideP(ring,x,z));
 const front=edges.find(edge=>edge.nz>.9);
 if(!front)return false;
 const grade=Y(front.mx,front.mz),eave=b.roof-(quarters?.89:.85);
 const stone=quarters?'#eeeae3':'#e9e0cc',trim='#e1dfd6',door='#4d4f48';
 for(const edge of edges)
  strip(G,edge,yMinAlong(edge)-.16,eave,quarters?2:1,'dosRiosStone',stone,0,()=>0,0);
 surveyedRoof(G,ring,front,eave,b.roof,quarters?'hip':'front',b.roofColor,stone);
 const part=(u,y,d,w,h,p,color)=>midrisePart(G,front,u,y,d,w,h,p,color);
 if(!quarters){
  const center=front.L*.50;
  part(center,grade+.04,.066,2.63,2.12,.16,'#c7baa1');
  part(center,grade+.09,.16,2.34,1.93,.07,'#58544a');
  part(center,grade+.09,.205,.042,1.93,.028,'#a09a8c');
  return true;
 }

 const lower=grade+.12,landing=Math.min(grade+2.63,eave-2.09);
 const entry=front.L*.29,n=[front.nx,0,front.nz];
 part(entry,landing,.065,1.04,1.88,.16,trim);
 part(entry,landing+.051,.153,.80,1.73,.07,door);
 part(front.L*.73,lower,.074,.83,1.73,.13,door);
 historicSash(G,front,front.L*.77,landing+.44,.07,.50,.86,2,2,'#7d796c','#535b58');
 const side=edges.find(edge=>edge.nx>.9);
 if(side)historicSash(G,side,side.L*.52,landing+.45,.078,.55,.91,2,2,'#7d796c','#535b58');

 const out=1.23,stair=entry+.55,run=Math.min(3.67,front.L-stair-.05),steps=16;
 part(entry,landing-.11,out*.47,1.10,.16,out,trim);
 for(let i=0;i<steps;i++){
  const height=lerp(landing,lower,i/(steps-1));
  part(stair+run*(i+.50)/steps,height-.11,out*.50,run/steps+.025,.11,1.02,trim);
 }
 for(const depth of [.18,1.18]){
  for(let i=0;i<=4;i++){
   const at=i/4;
   part(stair+run*at,lerp(landing,lower,at),depth,.068,1.01,.068,trim);
  }
  for(const offset of [.48,.93]){
   const a=PT(front,stair,landing+offset,depth),c=PT(front,stair+run,lower+offset,depth);
   qf(G,a,c,[c[0],c[1]-.065,c[2]],[a[0],a[1]-.065,a[2]],n,CO(trim));
  }
 }
 midriseRail(G,front,Math.max(.12,entry-.52),stair,landing+.05,1.18,trim);
 box(G,b.cx-.95,b.roof-.46,b.cz-.62,.68,1.03,.66,CO(stone));
 box(G,b.cx-.95,b.roof+.53,b.cz-.62,.78,.11,.77,CO('#817b71'));
 return true;
}

function surveyedOffsetWings(G,b,eave,divide,profile){
 for(const direction of [-1,1]){
  const ring=[];
  for(let i=0;i<b.poly.length;i++){
   const a=b.poly[i],c=b.poly[(i+1)%b.poly.length];
   const da=direction*(a[1]-divide),dc=direction*(c[1]-divide);
   if(da>=0)ring.push(a);
   if((da<0)!==(dc<0))ring.push([lerp(a[0],c[0],da/(da-dc)),divide]);
  }
  const axis=edgesOf(ring,(x,z)=>insideP(ring,x,z)).filter(e=>direction<0?Math.abs(e.nz)>.8:Math.abs(e.nx)>.8)
   .sort((a,c)=>c.L-a.L)[0];
  if(axis)surveyedRoof(G,ring,axis,eave,b.roof,profile,b.roofColor);
 }
}

function west22Cottages(b){
 const G=gOf(GA,b.cx,b.cz),trim='#eee9dd',glass='#626e68';
 const shingles=gOf(cottagesShingles,b.cx,b.cz);
 const west=b.name.endsWith('West Row'),courtyard=b.name.endsWith('Courtyard Building');
 const [entryX,entryZ]=b.entrance;
 for(const {e:eave,rise,ov:[ring]} of b.tiles){
  const edges=edgesOf(ring,(x,z)=>insideP(ring,x,z));
  const north=edges.filter(e=>e.nz<-.89).sort((a,c)=>c.L-a.L)[0];
  // Keep each wall and roof band closed. Dress only edges on the surveyed perimeter.
  for(const e of edges){
   const exterior=!insideP(b.poly,e.mx+e.nx*.08,e.mz+e.nz*.08);
   const grade=yMinAlong(e)-.14,level=Y(e.mx,e.mz)+.12;
   const tall=eave-level>4.6;
   const cladding=courtyard||(!tall&&e.mz>25)?'flat':'saladoLaps';
   strip(G,e,grade,eave,tall?2:1,cladding,b.col,0,undefined,0);
   if(!exterior||e.L<1.05)continue;
   midrisePart(G,e,e.L/2,eave-.12,.047,e.L,.14,.12,trim);
   const doorAt=(entryX-e.ax)*e.ux+(entryZ-e.az)*e.uz;
   const fromWall=(entryX-e.mx)*e.nx+(entryZ-e.mz)*e.nz;
   const hasDoor=fromWall>-.05&&fromWall<1.04&&doorAt>.43&&doorAt<e.L-.43;
   if(hasDoor){
    const y=Y(entryX,entryZ)+.12;
    midrisePart(G,e,doorAt,y,.07,.96,2.08,.11,trim);
    midrisePart(G,e,doorAt,y+.04,.145,.82,1.97,.06,'#766b5d');
    midrisePart(G,e,doorAt,y-.13,.39,1.07,.17,.71,'#a9a194');
    box(G,...PT(e,doorAt+.29,y+1.03,.194),.045,.045,.042,CO('#b99f63'));
   }
   const bays=Math.max(1,Math.round(e.L/2.80));
   for(let i=0;i<bays;i++){
    const u=(i+.5)*e.L/bays,base=Y(e.ax+u*e.ux,e.az+u*e.uz)+.62;
    const width=Math.min(1.14,e.L/bays*.61);
    if(!hasDoor||Math.abs(u-doorAt)>.95)historicSash(G,e,u,base,.05,width,1.20,1,2,trim,glass);
    if(tall&&base+3.86<eave-.16)historicSash(G,e,u,base+2.62,.05,width,1.24,1,2,trim,glass);
   }
  }
  const longest=edges.reduce((a,c)=>a.L>c.L?a:c);
  const roofFace=north?.L>2.4?north:longest;
  surveyedRoof(G,ring,roofFace,eave,eave+rise,
   roofFace===north?'front':'side',b.roofColor,b.col,shingles);

  // The unit 12 photo shows a raised north landing and white stair with a dark tread.
  if(west&&north&&north.mz<7&&north.L>5){
   const e=north,base=Y(e.mx+e.nx,e.mz+e.nz)+.12,deck=base+2.50,depth=1.04;
   const high=e.ux>0?e.L-.23:.23,top=high+Math.sign(e.L/2-high)*1.25;
   const low=top+Math.sign(e.L/2-high)*3.54,rail=depth-.05;
   midrisePart(G,e,(high+top)/2,deck-.13,depth/2,1.25,.15,depth,trim);
   midrisePart(G,e,(high+top)/2,deck,.047,.87,2.01,.09,trim);
   midrisePart(G,e,(high+top)/2,deck+.05,.113,.73,1.9,.05,'#a99a83');
   midriseRail(G,e,Math.min(high,top),Math.max(high,top),deck,rail,trim);
   for(let i=0;i<14;i++){
    const u=lerp(low,top,(i+.5)/14),y=lerp(base,deck,(i+1)/14);
    midrisePart(G,e,u,y-.11,depth/2,.28,.12,.90,'#8a8277');
    for(const d of [.085,rail]){
     midrisePart(G,e,u,y,d,.046,.86,.055,trim);
     midrisePart(G,e,u,y+.83,d,.28,.068,.069,trim);
    }
   }
  }
 }
 if(west){
  // Leave the central rear gate open where the courtyard path meets the alley.
  const black='#36352e';
  for(const [x0,z0,x1,z1] of [[-1103.35,3.50,-1091.40,4.52],[-1088.64,4.75,-1072.45,6.09]]){
   const length=Math.hypot(x1-x0,z1-z0),count=Math.ceil(length/.155);
   const angle=Math.atan2(z1-z0,x1-x0);
   for(let i=0;i<=count;i++){
    const x=lerp(x0,x1,i/count),z=lerp(z0,z1,i/count),y=Y(x,z),post=i%16===0||i===count;
    box(G,x,y,z,post?.079:.027,post?1.35:1.26,post?.079:.027,CO(black));
    if(i===count)continue;
    for(const h of [.21,1.18])box(G,x+(x1-x0)/count/2,y+h,z+(z1-z0)/count/2,
     length/count+.016,.037,.037,CO(black),angle);
   }
  }
 }
 return true;
}

function westCampusCottages(b){
 const G=gOf(GA,b.cx,b.cz),edges=edgesOf(b.poly,(x,z)=>insideP(b.poly,x,z));
 const street=edges.filter(e=>e.nz<-.88).sort((a,c)=>c.L-a.L)[0];
 if(!street)return false;
 const court=(e)=>e.mx>-823&&e.mx<-811&&e.mz<157&&e.mz>148;
 const center=Y(-817,153)+.19,eave=b.roof-1.72,wall='#777b79',trim='#d8d7cb',door='#507e74';
 for(const e of edges){
  const inner=court(e),grade=yMinAlong(e)-.16;
  strip(G,e,grade,eave,2,'saladoShingles',wall,0,()=>0,0);
  const bays=Math.max(1,Math.round(e.L/2.78));
  for(let j=0;j<bays;j++)for(const y of [center,center+2.58]){
   const u=(j+.5)*e.L/bays;
   if(inner){
    midrisePart(G,e,u,y,.05,.93,1.97,.08,trim);
    midrisePart(G,e,u,y+.055,.112,.80,1.86,.042,door);
   }else historicSash(G,e,u,y+.59,.049,Math.min(1.11,e.L/bays*.62),1.25,2,2,trim,'#5c6561');
  }
  if(!inner)continue;
  const span=e.L-.10,depth=.91,upper=center+2.58;
  midrisePart(G,e,e.L/2,upper-.13,depth/2,span,.15,depth,trim);
  midriseRail(G,e,.09,e.L-.09,upper,depth-.052,trim);
  for(let j=0;j<=bays;j++)
   midrisePart(G,e,clamp(e.L*j/bays,.11,e.L-.11),center,depth-.07,.12,eave-center,.13,trim);
  if(Math.abs(e.nx)>.87&&e.L>5){
   const n=13,run=Math.min(e.L-.35,4.42),dir=e.uz<0?-1:1;
   for(let j=0;j<n;j++){
    const t=.35+run*(j+.5)/n,u=dir>0?t:e.L-t,y=center+j*2.59/n;
    midrisePart(G,e,u,y,depth*.77,run/n+.023,.12,.75,'#a6a69b');
    if(j%3===0)midrisePart(G,e,u,y+.05,depth+ .25,.05,.77,.06,trim);
   }
  }
 }
 surveyedRoof(G,b.poly,street,eave,b.roof,'hip',b.roofColor,wall);
 for(const e of edges.filter(e=>e.nz<-.88&&e.mz<150&&e.L>5))
  historicRoof(G,e,.11,e.L-.11,.075,-4.5,eave-.11,b.roof+.01,0,[b.roofColor,b.roofColor,wall]);
 return true;
}

function wynnWood(b,s){
 const G=gOf(GA,b.cx,b.cz),edges=edgesOf(b.poly,(x,z)=>insideP(b.poly,x,z));
 const gables=edges.filter(e=>e.nx<-.85&&e.mx<-686&&e.L>3.6);
 if(gables.length<2)return false;
 const grade=Y(-685,243),first=grade+.37,upper=first+2.84,top=b.roof,eave=top-1.93;
 const wall='#cdbf9e',stone='#cabfa7',trim='#dfd5ba',blue='#364c5b',glass='#52646a';
 const parkingCeiling=upper-.14;
 for(const e of edges){
  const y=yMinAlong(e)-.19,open=e.mz<236.4&&e.mx>-683&&e.nx>-.82;
  const frontage=gables.includes(e);
  strip(G,e,open?parkingCeiling:y,eave,open?2:3,frontage?'wedgewoodBrick':'saladoLaps',frontage?stone:wall,0,()=>0,0);
  const bays=Math.max(1,Math.round(e.L/3.29));
  if(e.L<2.5||frontage)continue;
  for(let j=0;j<bays;j++)for(const z of [first,upper,upper+2.84]){
   if(open&&z<parkingCeiling)continue;
   const u=(j+.5)*e.L/bays;
   historicSash(G,e,u,z+.66,.066,Math.min(1.36,e.L/bays*.65),1.37,2,2,trim,glass);
  }
  if(e.mx>-681&&e.mx<-670&&e.mz>239&&e.mz<250){
   for(const y of [upper,upper+2.84]){
    midrisePart(G,e,e.L/2,y-.13,.57,e.L-.08,.15,1.15,'#9c947e');
    midriseRail(G,e,.11,e.L-.11,y,1.08,blue);
   }
  }
 }
 const opening=[[-684.57,239.2],[-684.25,232.83],[-670.8,233.6],[-661.4,234.8],[-661.79,240.2],[-670.8,239.65]];
 fillUp(G,[opening],parkingCeiling,CO('#aeaa9d'),[0,-1,0]);
 for(const [x,z] of wynnWoodPosts){
  const y=Y(x,z);
  box(G,x,y,z,.34,parkingCeiling-y,.34,CO('#b3a487'));
 }
 surveyedRoof(G,b.poly,gables[0],eave,top,'hip',b.roofColor,wall);
 for(const e of gables){
  const outerAtStart=(e.mz<b.cz)===(e.uz>0);
  const L=e.L,outer=L*(outerAtStart?.30:.71),inner=L-outer;
  historicRoof(G,e,.06,L-.06,.18,-3.69,eave,top,0,[b.roofColor,b.roofColor,wall]);
  const w=L*.47;
  historicRoof(G,e,outer-w/2,outer+w/2,.38,-2.1,eave-.08,top-.47,0,[b.roofColor,b.roofColor,stone]);
  for(const y of [first,upper,upper+2.84]){
   historicSash(G,e,outer,y+.61,.071,Math.min(1.88,w*.75),1.43,3,2,trim,glass);
   if(y===first)continue;
   midrisePart(G,e,inner,y-.13,.66,w,.14,1.26,'#8c8377');
   historicSash(G,e,inner,y+.085,.075,Math.min(1.29,w*.66),2.01,2,2,blue,glass);
   midriseRail(G,e,inner-w/2+.04,inner+w/2-.04,y,1.19,blue);
  }
  const u=L*(outerAtStart?.88:.12);
  for(const y of [upper,upper+2.84])
   midrisePart(G,e,inner,y+2.12,.39,w,.095,.63,blue);
  midrisePart(G,e,u,first-.15,.21,.67,top-first+.65,.54,stone);
 }
 const edge=gables[0],u=edge.L*.52,y=Y(edge.mx-1.9,edge.mz)+.3;
 midrisePart(G,edge,u,y-.13,1.90,2.24,.59,.15,blue);
 s._sign=sign(edge,u,y+.21,.27,s.sign.i,s.sign.c,1.988);
 sign(edge,u,y-.006,.119,s.entryLabel.i,s.entryLabel.c,1.988);
 return true;
}

function west21GarageApartments(b){
 const G=gOf(GA,b.cx,b.cz),edges=edgesOf(b.poly,(x,z)=>insideP(b.poly,x,z));
 const south=edges.filter(e=>e.nz>.82).sort((a,c)=>c.L-a.L)[0];
 if(!south||south.L<5)return false;
 const entry=south.L*.53,span=south.L*.72,garageBase=Y(south.mx,south.mz)+.03;
 const podium=garageBase+3.18,top=b.roof,cream='#ddd7c7',shade='#a6977b',glass='#59666a';
 for(const e of edges){
  const ground=yMinAlong(e)-.20;
  if(e!==south)strip(G,e,ground,podium,1,'wedgewoodBrick','#b5ac98',0,()=>0,0);
  strip(G,e,podium,top-.28,4,'saladoLaps',cream,0,()=>0,0);
  midrisePart(G,e,e.L/2,top-.28,.048,e.L+.12,.28,.19,'#c7c3ba');
  if(e.L<2.9)continue;
  const bays=Math.max(1,Math.round(e.L/3.25)),step=(top-podium-.64)/4;
  for(let bay=0;bay<bays;bay++){
   const u=e.L*(bay+.5)/bays,width=Math.min(1.90,e.L/bays*.63);
   const accent=e===south&&bay%2===0;
   if(accent)
    midrisePart(G,e,u,podium+.06,.046,width+.27,top-podium-.50,.092,shade);
   for(let f=0;f<4;f++)
    historicSash(G,e,u,podium+.66+step*f,accent?.118:.053,width,1.44,2,1,'#e6e0d0',glass);
   if(e===south&&bay>0)
    midrisePart(G,e,e.L*bay/bays,podium,.097,.26,top-podium-.31,.20,'#e5dfd0');
  }
 }
 const slabTop=garageBase+2.78,n=[south.nx,0,south.nz],L=south.L;
 for(const [start,end] of [[0,entry-span/2],[entry+span/2,L]]){
  const y=garageBase-.17;
  midrisePart(G,south,(start+end)/2,y,-.05,end-start,podium-y,.22,'#b8af9b');
 }
 midrisePart(G,south,entry,slabTop,-.055,span+.28,podium-slabTop,.29,'#c9bfaa');
 // The street opening is recessed behind a closed metal gate.
 const a=entry-span/2,c=entry+span/2,back=-1.04;
 qf(G,PT(south,a,garageBase,back),PT(south,c,garageBase,back),
  PT(south,c,slabTop,back),PT(south,a,slabTop,back),n,CO('#343b3d'));
 for(const u of [a,c])
  midrisePart(G,south,u,garageBase,-.48,.16,slabTop-garageBase,.99,'#969185');
 for(let u=a+.13;u<c;u+=.20)
  midrisePart(G,south,u,garageBase+.07,-.19,.03,slabTop-garageBase-.18,.051,'#575c58');
 for(const y of [garageBase+.13,garageBase+1.40,slabTop-.18])
  midrisePart(G,south,entry,y,-.19,span,.068,.072,'#777973');
 fillUp(G,[b.poly],top-.20,CO(b.roofColor));
 for(const [x,z] of [[-768.4,128.2],[-768.6,130.2],[-768.8,132.2],[-781.5,132.0],[-782.1,121.3]]){
  if(insideP(b.poly,x,z))box(G,x,top-.2,z,.81,.45,.91,CO('#827f78'));
 }
 return true;
}

function preservationWest(b){
 const G=gOf(GA,b.cx,b.cz),edges=edgesOf(b.poly,(x,z)=>insideP(b.poly,x,z));
 const front=edges.filter(e=>e.nz>.82).sort((a,c)=>c.L-a.L)[0];
 if(!front)return false;
 const porch=b.name.endsWith('Porch Wing'),wall=b.col,trim='#e1dbce',glass='#5c686b';
 const roof=b.roof,floor=Y(front.mx,front.mz)+.29,eave=roof-(porch?.34:2.14);
 for(const e of edges){
  const ground=yMinAlong(e)-.16;
  strip(G,e,ground,eave,2,'saladoLaps',wall,0,()=>0,0);
  midrisePart(G,e,e.L/2,eave-.14,.056,e.L+.13,.14,.20,trim);
  if(e.L<2.75)continue;
  const n=Math.max(1,Math.round(e.L/3.06));
  for(let bay=0;bay<n;bay++)for(const offset of [.69,3.39])
   historicSash(G,e,(bay+.5)*e.L/n,floor+offset,.061,Math.min(1.21,e.L/n*.65),1.31,2,2,trim,glass);
 }
 if(porch)fillUp(G,[b.poly],roof-.08,CO(b.roofColor));
 else surveyedRoof(G,b.poly,front,eave,roof,'hip',b.roofColor,wall);
 const center=front.L*.51,width=front.L*(porch?.90:.44),depth=porch?1.17:1.09;
 midrisePart(G,front,center,floor-.18,depth/2,width,.17,depth,'#afa899');
 midrisePart(G,front,center,floor,.063,.92,2.13,.13,'#5d5d51');
 const deck=floor+2.79;
 midrisePart(G,front,center,deck-.14,depth/2,width,.16,depth,trim);
 midriseRail(G,front,center-width/2+.06,center+width/2-.06,deck,depth-.073,trim);
 const ends=porch?[-.47,-.16,.16,.47]:[-.46,.46];
 for(const t of ends)
  midrisePart(G,front,center+width*t,floor,depth-.08,.14,deck-floor,.16,porch?trim:'#74695c');
 if(!porch){
  for(const [x,z] of [[-763,128.7],[-761.9,129.0]]){
   if(!insideP(b.poly,x,z))continue;
   box(G,x,roof-1.05,z,.58,1.72,.61,CO('#bda889'));
   box(G,x,roof+.66,z,.69,.12,.71,CO('#8e7862'));
  }
 }
 return true;
}

function historicWest23(b){
 const G=gOf(GA,b.cx,b.cz),edges=edgesOf(b.poly,(x,z)=>insideP(b.poly,x,z));
 const front=edges.filter(e=>e.nz<-.86&&e.L>5).sort((a,c)=>c.L-a.L)[0];
 if(!front)return false;
 const cottageA=b.name.endsWith('Building A'),cottageB=b.name.endsWith('Building B');
 const rear=!cottageA&&!cottageB,wall=b.col,trim='#cdc6b1',dark='#4e574c',glass='#53615e';
 const floor=Y(front.mx,front.mz)+.21,top=b.roof,eave=top-(rear?1.20:cottageB?1.83:1.57);
 for(const e of edges){
  const ground=yMinAlong(e)-.17;
  strip(G,e,ground,eave,2,'flat',wall,0,()=>0,0);
  midrisePart(G,e,e.L/2,eave-.19,.05,e.L+.10,.17,.24,dark);
  if(e.L<2.7||e===front&&!rear)continue;
  const bays=Math.max(1,Math.round(e.L/(rear?3.6:4.1)));
  for(let j=0;j<bays;j++)for(const off of (rear?[.69,2.98,5.22]:[.77,3.51])){
   const y=floor+off;
   if(y+1.06<eave)
    historicSash(G,e,(j+.5)*e.L/bays,y,.057,Math.min(1.21,e.L/bays*.61),1.08,2,2,trim,glass);
  }
 }
 surveyedRoof(G,b.poly,front,eave,top,cottageB?'front':'hip',b.roofColor,wall);
 if(rear)return true;
 const L=front.L,at=f=>L*(front.ux>0?f:1-f);
 const u=at(cottageA?.69:.53),width=Math.min(L*.86,7.1),depth=cottageA?1.08:1.48;
 midrisePart(G,front,u,floor-.14,depth*.44,Math.min(width,3.0),.17,depth,'#aca99b');
 midrisePart(G,front,u,floor,.075,1.31,2.41,.12,trim);
 historicSash(G,front,u,floor+.20,.181,1.01,2.11,2,3,dark,glass);
 for(const side of [.25,.74]){
  const w=cottageA?1.77:1.06;
  historicSash(G,front,at(side),floor+3.23,.075,w,1.55,cottageA?3:2,2,dark,glass);
  if(Math.abs(at(side)-u)>1.7)
   historicSash(G,front,at(side),floor+.68,.059,w,1.38,2,2,trim,glass);
 }
 if(cottageA){
  const normal=[front.nx,0,front.nz],y=floor+2.30;
  const arc=(j,d)=>PT(front,u+Math.cos(j*Math.PI/12)*1.04,y+Math.sin(j*Math.PI/12)*.43,d);
  for(let j=0;j<12;j++){
   qf(G,arc(j,.045),arc(j+1,.045),arc(j+1,depth),arc(j,depth),UP,CO('#345f50'));
   tf(G,PT(front,u,y,depth),arc(j,depth),arc(j+1,depth),normal,CO('#345f50'));
  }
 }else{
  const center=L/2,y=floor+2.73;
  midrisePart(G,front,center,y,depth*.44,width,.22,depth,'#646e60');
  midriseRail(G,front,center-width/2+.13,center+width/2-.13,y+.23,depth*.88,dark);
  for(const side of [-1,1])
   midrisePart(G,front,center+side*(width*.47),floor,depth*.89,.18,y-floor,.22,trim);
  const span=L*.78,ridge=eave+(top-eave)*.82,normal=[front.nx,0,front.nz];
  const brace=(a,b)=>qf(G,PT(front,a[0],a[1],.062),PT(front,b[0],b[1],.062),
    PT(front,b[0],b[1]+.105,.062),PT(front,a[0],a[1]+.105,.062),normal,CO(dark));
  brace([center-span/2,eave+.01],[center+span/2,eave+.01]);
  for(const side of [-1,1])brace([center+side*span/2,eave+.01],[center,ridge]);
  for(const f of [-.29,-.14,0,.14,.29])
   midrisePart(G,front,center+span*f,eave,.057,.103,(ridge-eave)*(1-2*Math.abs(f)),.08,dark);
 }
 return true;
}

function pearlAccessory(b,s){
 const G=gOf(GA,b.cx,b.cz),edges=edgesOf(b.poly,(x,z)=>insideP(b.poly,x,z));
 const [nx,nz]=s.facing;
 const minimumSpan=s.door===false?.8:2.4;
 const front=edges.find(e=>e.nx*nx+e.nz*nz>.88&&e.L>minimumSpan);
 if(!front)return false;
 const wall=b.col,roof=b.roof,eave=roof-s.rise,trim='#beb7a5';
 for(const e of edges){
  const ground=yMinAlong(e)-.16;
  strip(G,e,ground,eave,1,s.wallStyle||'saladoLaps',wall,0,()=>0,0);
  if(s.fascia!==false)midrisePart(G,e,e.L/2,eave-.127,.055,e.L+.13,s.roof==='flat'?s.rise+.127:.13,.19,trim);
 }
 if(s.roof==='flat')fillUp(G,[b.poly],roof,CO(b.roofColor));
 else surveyedRoof(G,b.poly,front,eave,roof,s.roof,b.roofColor,wall);
 if(s.door===false)return true;
 const grade=Y(front.mx,front.mz),width=Math.min(s.wideEntry?3.4:.94,front.L*.73);
 const h=Math.min(s.wideEntry?2.15:1.91,eave-grade-.16);
 midrisePart(G,front,front.L*.5,grade,.061,width+.14,h+.09,.10,trim);
 midrisePart(G,front,front.L*.5,grade+.035,.115,width,h,.05,'#69665b');
 return true;
}

function pearl2810Rear(b){
 const G=gOf(GA,b.cx,b.cz),edges=edgesOf(b.poly,(x,z)=>insideP(b.poly,x,z));
 const east=edges.find(e=>e.nx>.93&&e.L>5.5);
 if(!east)return false;
 const deck=Y(east.mx,east.mz)+.17,eave=b.roof-1.24;
 const lower='#b78a70',upper='#a98166',trim='#e5ddd0',glass='#536064';
 for(const e of edges){
  const ground=yMinAlong(e)-.16;
  strip(G,e,ground,deck+2.60,1,'kirbyBrick',lower,0,()=>0,0);
  strip(G,e,deck+2.60,eave,1,'saladoLaps',upper,0,()=>0,0);
  midrisePart(G,e,e.L/2,eave-.14,.052,e.L+.13,.15,.21,trim);
  for(const at of [e.L*.21,e.L*.71]){
   historicSash(G,e,at,deck+.54,.058,1.18,1.34,2,1,trim,glass);
   historicSash(G,e,at,deck+3.17,.058,1.24,1.42,2,1,trim,glass);
  }
 }
 surveyedRoof(G,b.poly,east,eave,b.roof,'hip',b.roofColor,upper);
 const u=east.L*.47;
 midrisePart(G,east,u,deck,.071,1.02,2.18,.12,trim);
 historicSash(G,east,u,deck+.73,.13,.62,1.15,1,1,trim,glass);
 for(const f of [.27,.61])
  midrisePart(G,east,east.L*f,deck+2.69,.18,.54,.39,.30,'#c1c0b1');
 const depth=1.16,balcony=deck+2.48;
 midrisePart(G,east,east.L*.75,balcony,depth/2,east.L*.43,.14,depth,'#92735c');
 midriseRail(G,east,east.L*.54,east.L*.96,balcony+.12,depth,'#544b42');
 return true;
}

function pedroCottageC(b,s){
 const G=gOf(GA,b.cx,b.cz),edges=edgesOf(b.poly,(x,z)=>insideP(b.poly,x,z));
 const front=edges.filter(e=>e.nx>.94&&e.L>3.8).sort((a,c)=>c.L-a.L)[0];
 if(!front)return false;
 const grade=Y(front.mx,front.mz),floor=grade+.25,eave=floor+2.63;
 const wall='#b8b8a5',trim='#e8e1d1',brick='#a76f59',glass='#505955',door='#494d3f';
 const inset=1.48,L=front.L;
 for(const e of edges){
  if(e===front)continue;
  const d0=(e.ax-front.ax)*front.nx+(e.az-front.az)*front.nz;
  const dd=e.ux*front.nx+e.uz*front.nz;
  let start=0,end=e.L;
  if(Math.abs(dd)>.05){
   const at=(-inset-d0)/dd;
   if(dd<0)start=clamp(at,0,e.L);else end=clamp(at,0,e.L);
  }else if(d0>-inset)continue;
  if(end-start<.27)continue;
  const piece={...e,L:end-start,ax:e.ax+e.ux*start,az:e.az+e.uz*start};
  const lower=yMinAlong(piece)-.13;
  strip(G,piece,lower,eave,1,'saladoLaps',wall,0,()=>0,0);
  if(piece.L>3.2)for(const k of [.31,.70])
   historicSash(G,piece,piece.L*k,floor+.59,.044,Math.min(1.08,piece.L*.29),1.34,2,2,trim,glass);
 }
 strip(G,front,floor-.16,eave,1,'saladoLaps',wall,0,()=>0,-inset);
 midrisePart(G,front,L/2,grade-.12,-inset/2,L,.37,inset+.07,brick);
 midrisePart(G,front,L*.45,floor,-inset+.032,1.00,2.10,.10,door);
 for(const u of [L*.19,L*.76])
  historicSash(G,front,u,floor+.57,-inset+.045,1.03,1.37,2,2,trim,glass);
 for(const k of [.055,.35,.65,.945]){
  const u=L*k;
  midrisePart(G,front,u,floor,.017,.102,eave-floor,.112,trim);
  midrisePart(G,front,u,floor-.014,.024,.178,.14,.19,trim);
 }
 midrisePart(G,front,L/2,eave-.16,.02,L+.20,.14,.21,trim);
 surveyedRoof(G,b.poly,front,eave,b.roof,'hip',b.roofColor,wall);
 for(let j=0;j<5;j++){
  const [x,,z]=PT(front,L*.45+(j%2?.04:-.09),0,.58+j*.62);
  if(free(x,z))box(G,x,Y(x,z)+.015,z,.49,.035,.39,CO('#b9b4a4'),Math.atan2(front.uz,front.ux));
 }
 s._sign=sign(front,L*.055,floor+1.73,.064,s.sign.i,s.sign.c,.081);
 return true;
}

function gabriel2819(b,s){
 const G=gOf(GA,b.cx,b.cz),edges=edgesOf(b.poly,(x,z)=>insideP(b.poly,x,z));
 const front=edges.find(e=>e.nx<-.93&&e.L>7);
 if(!front)return false;
 const floor=Y(front.mx,front.mz)+.18,eave=floor+2.80,L=front.L;
 const wall='#c4bca5',trim='#bab19f',glass='#505d61',wood='#7b7061';
 for(const e of edges){
  strip(G,e,yMinAlong(e)-.19,eave,1,'wedgewoodBrick',wall,0,()=>0,0);
  const bays=Math.max(1,Math.round(e.L/4.6));
  if(e===front)continue;
  for(let j=0;j<bays;j++)
   historicSash(G,e,(j+.5)*e.L/bays,floor+.70,.043,Math.min(1.42,e.L*.24),1.36,2,1,trim,glass);
 }
 surveyedRoof(G,b.poly,front,eave,b.roof,'hip',b.roofColor,wall);
 const entry=L*.48,depth=1.13,width=Math.min(3.9,L*.48);
 midrisePart(G,front,entry,floor-.17,depth/2,width,.18,depth+.16,'#a6a092');
 midrisePart(G,front,entry,eave-.34,depth/2,width+.19,.24,depth+.21,wood);
 for(const u of [entry-width*.44,entry+width*.44])
  midrisePart(G,front,u,floor,depth-.04,.13,eave-floor-.26,.14,wood);
 midrisePart(G,front,entry,floor,.085,1.05,2.16,.13,trim);
 midrisePart(G,front,entry,floor+.04,.167,.91,2.09,.062,'#8e372c');
 for(const u of [L*.19,L*.77])
  historicSash(G,front,u,floor+.72,.063,Math.min(2.15,L*.29),1.39,3,1,trim,glass);
 s._sign=sign(front,entry-.95,floor+1.61,.19,s.sign.i,s.sign.c,.089);
 return true;
}

function pearlSanPedroApartments(b,s){
 const pearl=s.k==='pearl2800',G=gOf(GA,b.cx,b.cz),edges=edgesOf(b.poly,(x,z)=>insideP(b.poly,x,z));
 const face=edges.filter(e=>e.nz>.87&&e.L>4).sort((a,c)=>c.L-a.L)[0];
 const west=edges.filter(e=>e.nx<-.88&&e.L>4).sort((a,c)=>c.L-a.L)[0];
 if(!face||!west)return false;
 const wall=pearl?'#e0e4e4':'#c9cbc8',trim=pearl?'#eef0eb':'#dad8cd';
 const roof=b.roof,glass='#53646a',rail='#333d40',floor=Y(face.mx,face.mz)+.22;
 for(const e of edges){
  const grade=yMinAlong(e)-.16;
  strip(G,e,grade,roof-.18,2,pearl?'saladoLaps':'flat',wall,0,()=>0,0);
  midrisePart(G,e,e.L/2,roof-.24,.043,e.L+.05,.24,.19,trim);
  if(e.L<2.8)continue;
  const bays=Math.max(1,Math.round(e.L/(pearl?3.68:4.35)));
  for(let j=0;j<bays;j++)for(let level=0;level<2;level++){
   const u=(j+.5)*e.L/bays,y=floor+level*2.87;
   if(pearl&&e===face&&j===0)continue;
   const patio=e===west&&level===1;
   historicSash(G,e,u,y+(patio?.11:.70),.055,Math.min(1.61,e.L/bays*.66),patio?1.96:1.34,2,1,trim,glass);
  }
 }
 fillUp(G,[b.poly],roof,CO(b.roofColor));
 const slab=pearl?1.06:1.19,width=west.L-.38,deck=floor+2.86;
 midrisePart(G,west,west.L/2,deck-.16,slab/2,width,.16,slab,'#a4a19a');
 midriseRail(G,west,.23,west.L-.23,deck,slab,rail);
 for(const u of [.24,west.L-.24])
  midrisePart(G,west,u,floor,slab-.09,.118,deck-floor,.12,rail);
 if(pearl){
  const entry=face.L*.18,at=face.L*.47;
  midrisePart(G,face,entry,floor,.05,1.17,2.45,.085,'#333c42');
  midrisePart(G,face,entry,floor+2.42,.51,1.47,.17,1.05,trim);
  midrisePart(G,face,at,floor+1.20,.107,.94,.52,.064,'#1f628d');
  midrisePart(G,face,at,floor+.84,.107,.94,.24,.064,'#1f628d');
  midrisePart(G,face,at,floor+1.90,.092,.115,.19,.085,'#293842');
  for(const u of [at-.17,at+.17])
   midrisePart(G,face,u,floor+2.21,.077,.14,.125,.08,'#a8a39a');
  midrisePart(G,west,west.L*.48,floor-.12,.47,Math.min(3.2,west.L*.36),.16,.94,'#bab8ad');
  midriseRail(G,west,west.L*.31,west.L*.65,floor,.91,rail);
  s._sign=sign(face,at,floor+1.52,.28,s.sign.i,s.sign.c,.151);
  sign(face,at,floor+1.31,.105,s.entryLabel.i,s.entryLabel.c,.151);
  sign(face,at,floor+.955,.086,s.gate.i,s.gate.c,.151);
 }else{
  const entry=edges.find(e=>e.nx>.84&&e.L>5);
  if(entry){
   const center=entry.L*.54,y=Y(entry.mx,entry.mz)+.13;
   midrisePart(G,entry,center,y,.073,1.58,2.47,.12,'#737b7a');
   historicSash(G,entry,center,y+.06,.16,1.39,2.27,2,1,trim,glass);
   midrisePart(G,entry,center,y+2.44,.52,2.06,.19,1.09,trim);
  }
 }
 return true;
}

function sanPedroPlexes(b){
 const G=gOf(GA,b.cx,b.cz),edges=edgesOf(b.poly,(x,z)=>insideP(b.poly,x,z));
 const north=edges.filter(e=>e.nz<-.82).sort((a,c)=>c.L-a.L)[0];
 if(!north)return false;
 const accessory=b.name.endsWith('Accessory Building'),street=b.name==='2812 San Pedro Street';
 const levels=accessory?1:2,wall=b.col,trim=street?'#ded8cb':'#cec7b9';
 const roof=b.roof,roofColor=b.roofColor,deck=b.base+.31,glass='#586368';
 const roofAt=z=>roof-Math.max(0,z-north.mz)*.026;
 for(const e of edges){
  const ground=yMinAlong(e)-.19,top=Math.min(roofAt(e.az),roofAt(e.az+e.uz*e.L));
  strip(G,e,ground,top-.12,levels,'saladoLaps',wall,0,()=>0,0);
  const a=PT(e,0,roofAt(e.az),0),c=PT(e,e.L,roofAt(e.az+e.uz*e.L),0);
  qf(G,[a[0],top-.14,a[2]],[c[0],top-.14,c[2]],c,a,[e.nx,0,e.nz],CO(trim));
  if(accessory||e.L<3.25)continue;
  const bays=Math.max(2,Math.round(e.L/(street?4.05:4.62)));
  for(let f=0;f<levels;f++)for(let j=0;j<bays;j++){
   const u=(j+.5)*e.L/bays;
   if(f===0&&e===north&&(j===0||street&&j===bays-1)){
    midrisePart(G,e,u,deck,.08,1.03,2.06,.11,trim);
    midrisePart(G,e,u,deck+.06,.147,.85,1.96,.07,glass);
    midrisePart(G,e,u,deck-.13,.28,1.58,.16,.61,'#b4b1a6');
   }else{
    const y=deck+.75+f*2.79;
    if(y+1.35<top)historicSash(G,e,u,y,.06,Math.min(1.52,e.L/bays*.64),1.27,2,1,trim,glass);
   }
  }
 }
 for(const tri of T.ShapeUtils.triangulateShape(b.poly.map(p=>new T.Vector2(...p)),[])){
  const points=tri.map(j=>{const [x,z]=b.poly[j];return[x,roofAt(z),z]});
  tf(G,...points,UP,CO(roofColor));
 }
 if(street){
  const east=edges.find(e=>e.nx>.93&&e.L>7);
  if(east){
   const lo=Math.min(...b.poly.map(p=>p[0])),hi=Math.max(...b.poly.map(p=>p[0]));
   const z0=Math.max(north.az,north.az+north.uz*north.L)+.28;
   const z1=Math.max(east.az,east.az+east.uz*east.L)-.28;
   for(let x=lo+1;x<hi-.55;x+=.46){
    if(!insideP(b.poly,x,z0)||!insideP(b.poly,x,z1))continue;
    const p=(d,z)=>[x+d,roofAt(z)+.014,z];
    qf(G,p(-.022,z0),p(.022,z0),p(.022,z1),p(-.022,z1),UP,CO('#c6c6c3'));
   }
  }
 }
 return true;
}

function west28RearApartment(b){
 const G=gOf(GA,b.cx,b.cz),edges=edgesOf(b.poly,(x,z)=>insideP(b.poly,x,z));
 const south=edges.find(e=>e.nz>.93),east=edges.find(e=>e.nx>.93);
 if(!south||!east)return false;
 const grade=Y(south.mx,south.mz)+.13,deck=grade+2.58,eave=b.roof-1.06;
 const siding='#c9bb9b',trim='#e3dbc6',wood='#8a735d',screen='#67625a',glass='#4e5450';
 for(const e of edges){
  strip(G,e,yMinAlong(e)-.16,eave,2,'saladoLaps',siding,0,()=>0,0);
  if(e===south)continue;
  for(const bay of [.29,.72])for(const y of [grade+.78,deck+.79])
   historicSash(G,e,e.L*bay,y,.052,1.13,1.18,2,2,trim,glass);
 }
 surveyedRoof(G,b.poly,east,eave,b.roof,'front',b.roofColor||'#62584f',siding);
 const width=south.L-.28,depth=1.42,center=south.L/2,top=eave-.12;
 const part=(u,y,d,w,h,t,c)=>midrisePart(G,south,u,y,d,w,h,t,c);
 for(const [y,color] of [[grade-.12,'#b0a493'],[deck-.17,wood],[top,trim]])
  part(center,y,depth/2,width,.15,depth+.08,color);
 for(const bay of [.34,.59,.82])
  historicSash(G,south,south.L*bay,grade+.07,.051,1.36,2.09,2,1,trim,glass);
 for(let i=0;i<5;i++){
  const u=center-width/2+.08+i*(width-.16)/4;
  part(u,grade,depth-.04,.10,top-grade,.12,wood);
 }
 part(center,deck,depth-.09,width-.18,top-deck,.035,screen);
 for(const h of [.14,.65,1.13])part(center,deck+h,depth+.02,width,.057,.069,wood);
 return true;
}

function sanPedro2833(b){
 const G=gOf(GA,b.cx,b.cz),edges=edgesOf(b.poly,(x,z)=>insideP(b.poly,x,z));
 const west=edges.find(e=>e.nx<-.94&&e.L>6);
 if(!west)return false;
 const floor=Y(west.mx,west.mz)+.18,eave=b.roof-1.9;
 const siding='#e0dfd2',trim='#f0e9db',sill='#885149',glass='#566061';
 for(const e of edges){
  strip(G,e,yMinAlong(e)-.18,eave,2,'saladoLaps',siding,0,()=>0,0);
  midrisePart(G,e,e.L/2,eave-.151,.07,e.L+.16,.20,.26,trim);
  if(e===west)continue;
  for(const x of [.24,.76])for(const y of [floor+.86,floor+3.44])
   historicSash(G,e,e.L*x,y,.06,1.14,1.48,2,2,trim,glass);
 }
 // Photo from San Pedro: door below the narrow upper opening and a wider window beside it.
 const side=f=>west.L*(west.uz<0?f:1-f),door=side(.40),window=side(.70);
 midrisePart(G,west,door,floor,.058,.89,2.18,.095,trim);
 midrisePart(G,west,door,floor+2.17,.14,1.20,.093,.18,sill);
 historicSash(G,west,window,floor+.89,.074,1.56,1.19,2,2,trim,glass);
 historicSash(G,west,door,floor+3.55,.074,1.0,1.49,1,2,trim,glass);
 for(const [u,y,w] of [[window,floor+2.15,1.75],[door,floor+5.11,1.21]])
  midrisePart(G,west,u,y,.128,w,.085,.15,sill);
 for(const u of [west.L*.15,west.L*.44,west.L*.62])
  midrisePart(G,west,u,eave-.34,.16,.067,.31,.13,sill);
 surveyedRoof(G,b.poly,west,eave,b.roof,'clipped',b.roofColor,siding);
 return true;
}

function leon25StreetCorner(b,s){
 const office=s.k==='leon2417',north=s.k==='leon2500'||s.k==='west25CompanionNorth';
 const companion=s.k.startsWith('west25Companion');
 const G=gOf(GA,b.cx,b.cz),edges=edgesOf(b.poly,(x,z)=>insideP(b.poly,x,z));
 const pick=filter=>edges.filter(filter).sort((a,c)=>c.L-a.L)[0];
 const front=pick(e=>office?e.nx<-.8:companion?e.nz*(north?1:-1)>.8:e.nx>.8);
 const roofAxis=pick(e=>e.nz>.8);
 if(!front||!roofAxis)return false;
 const base=companion?b.mid+3.35:office?35.0:north?35.83:36.83;
 const eave=b.roof-(office?2.14:north?2.24:2.30);
 const wall=office?'#d9d3bf':north?'#d1c5ad':'#d4cab8';
 const trim=office?'#335574':north?'#c3b9a5':'#827e72',glass='#536268';
 const surface=office?'saladoLaps':north?'flat':'dosRiosStone';
 if(office){
  for(const e of edges)strip(G,e,yMinAlong(e)-.22,base,1,'dosRiosStone','#c5b59c',42,()=>0,0);
 }else{
  fillUp(G,[b.poly],base,CO('#a8a196'),[0,-1,0]);
  for(const [x,z] of b.undercroftPosts||b.poly.filter((_,i)=>i%3===0)){
   const y=Y(x,z)-.08,width=north?.27:2*OPEN_ROOF_POST_HALF;
   box(G,x,y,z,width,base-y+.06,width,CO('#d4cbb8'));
  }
 }
 for(const e of edges){
  const balcony=e===front||north&&e.nz>.88&&e.L>4.1;
  strip(G,e,base,eave,office?3:2,surface,wall,0,()=>0,0);
  midrisePart(G,e,e.L/2,eave-.15,.06,e.L+.13,.18,.20,trim);
  if(e.L<2.3)continue;
  const bays=Math.max(1,Math.round(e.L/3.45)),span=e.L/bays;
  for(let j=0;j<bays;j++)for(let k=0;k<(office?3:2);k++){
   const u=span*(j+.5),floor=base+k*(office?3.1:3.06);
   if(office&&e===front&&k===0)continue;
   historicSash(G,e,u,floor+.72,.07,Math.min(1.35,span*.63),1.39,2,2,trim,glass);
  }
  if(!balcony)continue;
  const y=base+(office?3.08:.02),w=e.L*.76,c=(e.L-w)/2;
  for(const floor of office?[y]:[y,y+3.04]){
   midrisePart(G,e,e.L/2,floor-.15,.46,w,.16,1.03,trim);
   midriseRail(G,e,c,c+w,floor,.96,trim);
  }
 }
 if(office){
  const u=front.L*.55;
  midrisePart(G,front,u,base,.062,Math.min(front.L*.69,4.5),2.54,.08,trim);
  for(const dx of [-1.12,0,1.12])historicSash(G,front,u+dx,base+.17,.116,.84,2.12,1,2,trim,glass);
  const northWall=pick(e=>e.nz<-.85&&e.L>8);
  if(northWall){
   midrisePart(G,northWall,northWall.L*.68,base+.03,.073,2.87,2.19,.12,'#536675');
   const start=northWall.ux>0?.2:northWall.L-3.75;
   midrisePart(G,northWall,start+1.75,base+2.93,.44,3.5,.16,.96,trim);
   midriseRail(G,northWall,start,start+3.5,base+3.09,.89,trim);
  }
  surveyedRoof(G,b.poly,front,eave,b.roof,'front',b.roofColor,wall);
 }else{
  surveyedRoof(G,b.poly,roofAxis,eave,b.roof,'side',b.roofColor,wall);
  if(s.sign){
   midrisePart(G,front,front.L*.50,base+.20,.096,Math.min(4.9,front.L*.7),.67,.095,'#d1c5ad');
   s._sign=sign(front,front.L*.5,base+.55,.32,s.sign.i,s.sign.c,.16);
   const entry=edges.find(e=>e.nz>.85&&e.mx>-971&&e.mx<-964&&e.L>4);
   if(entry){
    const u=clamp((-969.65-entry.ax)*entry.ux,.85,entry.L-.85),run=2.72;
    const [x,,z]=PT(entry,u,0,run),grade=Y(x,z);
    for(let i=0;i<13;i++){
     const d=run*(1-(i+.5)/13),y=lerp(grade,base,(i+1)/13);
     midrisePart(G,entry,u,y-.13,d,1.26,.14,run/13+.025,'#b4a897');
     if(i%3===0)for(const side of [-.65,.65])midrisePart(G,entry,u+side,y,d,.044,.89,.042,'#53504c');
    }
    for(const side of [-.65,.65]){
     const a=PT(entry,u+side,grade+.88,run),c=PT(entry,u+side,base+.88,.04);
     const n=[entry.ux,0,entry.uz];
     qf(G,a,c,[c[0],c[1]-.06,c[2]],[a[0],a[1]-.06,a[2]],n,CO('#53504c'));
    }
   }
  }
 }
 return true;
}

function sanGabrielPlace(b){
 const G=gOf(GA,b.cx,b.cz),siding='#d0c2a0',trim='#ece6d7',dark='#6b6253',glass='#526062';
 const floor=44.79,eave=52.85,level=2.81;
 for(const ring of sanGabrielPlaceGround){
  for(const e of edgesOf(ring,(x,z)=>insideP(ring,x,z))){
   strip(G,e,yMinAlong(e)-.18,floor,1,'saladoLaps',siding,0,()=>0,0);
  }
 }
 fillUp(G,[b.poly],floor,CO('#777266'),[0,-1,0]);
 const edges=edgesOf(b.poly,(x,z)=>insideP(b.poly,x,z));
 for(const e of edges){
  const court=e.nx<-.86&&e.mz>-505.5&&e.mz<-483.3&&e.L>3.8;
  if(court){
   strip(G,e,floor,eave,3,'saladoLaps',siding,0,()=>0,-1.10);
   for(let k=0;k<2;k++){
    const y=floor+level*k;
    strip(G,e,y,y+1.07,1,'saladoLaps',siding,48,()=>0,0);
    midrisePart(G,e,e.L/2,y+1.06,.035,e.L,.078,.12,trim);
    midrisePart(G,e,e.L/2,y-.03,-.50,e.L,.14,1.12,dark);
    for(let u=.34;u<e.L;u+=2.65){
     midrisePart(G,e,u,y+1.04,-.024,.060,level-1.02,.066,trim);
     historicSash(G,e,u+.55,y+.63,-1.035,1.03,1.29,2,1,trim,glass);
    }
   }
   strip(G,e,eave-2.45,eave,1,'saladoLaps',siding,0,()=>0,0);
   for(let u=1.23;u<e.L-1.05;u+=2.71)historicSash(G,e,u,eave-1.17,.06,1.43,.59,2,1,trim,glass);
  }else{
   strip(G,e,floor,eave,3,'saladoLaps',siding,0,()=>0,0);
   if(e.L>3.25){
    const n=Math.max(1,Math.round(e.L/3.29));
    for(let j=0;j<n;j++)for(let k=0;k<2;k++){
     const u=e.L*(j+.5)/n,y=floor+.76+k*level;
     historicSash(G,e,u,y,.065,1.18,1.19,2,1,trim,glass);
    }
   }
  }
  midrisePart(G,e,e.L/2,eave-.13,.045,e.L+.09,.17,.20,dark);
 }
 surveyedOffsetWings(G,b,eave,-503.6,'clipped-side');
 // Low red-brick enclosure along the West 26th Street garden.
 const garden=[[-820.63,-516.57],[-820.16,-520.46],[-798.07,-519.17],[-797.40,-516.21]];
 for(let i=0;i+1<garden.length;i++){
  const a=garden[i],c=garden[i+1],x=(a[0]+c[0])/2,z=(a[1]+c[1])/2;
  const y=Y(x,z),span=Math.hypot(c[0]-a[0],c[1]-a[1]),rot=Math.atan2(c[1]-a[1],c[0]-a[0]);
  if(i===1){
   // Leave the opening from West 26th aligned with the through-bay.
   for(const [from,to] of [[0,.19],[.49,1]]){
    const t=(from+to)/2,px=lerp(a[0],c[0],t),pz=lerp(a[1],c[1],t);
    box(G,px,Y(px,pz)-.12,pz,span*(to-from),.81,.34,CO('#985f4f'),rot);
   }
  }else box(G,x,y-.14,z,span,.81,.34,CO('#985f4f'),rot);
 }
 return true;
}

function escalaAtSanGabriel(b,s){
 const G=gOf(GA,b.cx,b.cz),edges=edgesOf(b.poly,(x,z)=>insideP(b.poly,x,z));
 const aux=s.k==='escalaPoolHouse',south=s.k==='escalaSouth';
 const base=aux?39.04:south?39.78:38.37,eave=aux?41.17:b.roof-2.35;
 const wall='#d0ad68',trim='#82775e',wood='#665d4d',glass='#526261';
 const longest=edges.slice().sort((a,c)=>c.L-a.L)[0];
 const courtFacing=e=>south?e.nz<-.88:e.nz>.88&&e.mz<-594||e.nx<-.88&&e.mz>-592;
 for(const e of edges){
  const grade=yMinAlong(e)-.16;
  if(grade<base-.24)strip(G,e,grade,base,1,'dosRiosStone','#b8ab8b',41,()=>0,0);
  strip(G,e,base,eave,aux?1:2,'saladoLaps',wall,0,()=>0,0);
  midrisePart(G,e,.04,base,.035,.12,eave-base,.13,wood);
  midrisePart(G,e,e.L/2,eave-.16,.04,e.L+.14,.20,.23,wood);
  if(aux||e.L<2.2)continue;
  const gallery=e.L>5&&(courtFacing(e)||south&&e.nz>.88);
  const bays=Math.max(1,Math.round(e.L/3.05)),step=e.L/bays;
  for(let level=0;level<2;level++){
   const floor=base+level*2.74;
   for(let j=0;j<bays;j++){
    const u=step*(j+.5);
    historicSash(G,e,u,floor+.48,.067,Math.min(.94,step*.55),1.63,1,2,'#e0dcca',glass);
    if(gallery&&step>2.2&&j%2===0){
     midrisePart(G,e,u+step*.28,floor+.01,.085,.73,2.11,.09,'#9d7540');
     midrisePart(G,e,u+step*.28,floor+.38,.138,.43,1.16,.05,glass);
    }
   }
  }
  if(!gallery)continue;
  const upper=base+2.74;
  midrisePart(G,e,e.L/2,upper-.19,.61,e.L,.20,1.24,trim);
  midriseRail(G,e,.11,e.L-.11,upper,1.19,wood);
  if(e.L<8.3)continue;
  const at=e.L*.40,length=Math.min(4.75,e.L*.54),depth=1.83;
  const foot=PT(e,at-length/2,0,depth);
  const low=Math.min(upper-2.10,Y(foot[0],foot[2])+.06);
  for(let j=0;j<15;j++){
   const u=at+length*((j+.5)/15-.5),y=lerp(low,upper,(j+1)/15);
   midrisePart(G,e,u,y-.11,depth,length/15+.023,.115,.96,wood);
   for(const side of [depth-.45,depth+.45]){
    midrisePart(G,e,u,y+.93,side,length/15+.025,.058,.058,trim);
    if(j%4===0)midrisePart(G,e,u,y,side,.048,.99,.049,wood);
   }
  }
  midrisePart(G,e,at+length/2,upper-.18,1.42,.78,.18,1.68,trim);
 }
 if(aux){
  surveyedRoof(G,b.poly,longest,eave,b.roof,'hip','#655e55');
  const door=edges.find(e=>e.nz<-.48&&e.nx>.40)||longest;
  midrisePart(G,door,door.L*.48,base,.054,.87,1.99,.09,'#8a6e44');
  midrisePart(G,door,door.L*.83,base+.70,.055,.60,.91,.08,glass);
  return true;
 }
 if(south)surveyedRoof(G,b.poly,longest,eave,b.roof,'side',b.roofColor);
 else{
  surveyedOffsetWings(G,b,eave,-593.75,'side');
 }
 if(!south)return true;
 const pool=[[-817.64,-590.21],[-810.85,-584.08],[-814.51,-580.07],[-821.07,-586.24]];
 const deck=[[-819.14,-592.01],[-808.36,-582.83],[-809.12,-577.84],[-815.36,-576.24],
             [-817.0,-580.81],[-819.24,-584.22],[-822.43,-582.14],[-824.13,-584.23],[-823.42,-589.11]];
 const y=Math.max(...pool.map(p=>Y(...p)))+.16;
 fillUp(G,[deck,pool],y,CO('#b7a48a'));
 fillUp(G,[pool],y-.08,CO('#40aabd'));
 for(const e of edgesOf(pool,(x,z)=>insideP(pool,x,z)))
  midrisePart(G,e,e.L/2,y-.065,0,e.L+.14,.15,.23,'#dac9a8');
 return true;
}

function kappaSigmaLodge(b,s){
 const edges=edgesOf(b.poly,(x,z)=>insideP(b.poly,x,z));
 const north=edges.filter(e=>e.nz<-.85).sort((a,c)=>c.L-a.L)[0];
 const entry=edges.find(e=>e.nz>.85&&e.mz>-570&&e.L>2.8);
 if(!north||!entry)return false;
 const G=gOf(GA,b.cx,b.cz),stone='#dfd3bb',wood='#4a352b',glass='#485457';
 const eave=b.roof,top=b.top,roof=b.roofColor;
 for(const e of edges){
  const grade=yMinAlong(e)-.22;
  strip(G,e,grade,eave,1,'dosRiosStone',stone,0,()=>0,0);
  midrisePart(G,e,e.L/2,eave-.16,.06,e.L+.08,.19,.20,wood);
  if(e===entry||e.nz>.85||e.L<6)continue;
  const bays=Math.round(e.L/3.85);
  for(let i=0;i<bays;i++){
   const u=e.L*(i+.5)/bays,[x,,z]=PT(e,u,0,.22);
   historicSash(G,e,u,Math.min(Y(x,z)+.82,eave-1.95),.068,1.28,1.50,3,3,wood,glass);
  }
 }
 surveyedRoof(G,b.poly,north,eave,top,'front',roof,wood);
 const u=entry.L/2,[x,,z]=PT(entry,u,0,.25),floor=Y(x,z)+.04;
 midrisePart(G,entry,u,floor,.054,2.53,2.35,.09,wood);
 for(const d of [-.77,0,.77]){
  historicSash(G,entry,u+d,floor+.84,.10,.66,1.23,2,3,wood,glass);
 }
 for(const d of [-1.37,1.37]){
  midrisePart(G,entry,u+d,floor+1.63,.13,.11,.34,.18,'#333019');
  midrisePart(G,entry,u+d,floor+1.69,.225,.067,.18,.035,'#d7a55b');
 }
 const a=PT(entry,u-2.32,eave-.46,2.04),c=PT(entry,u+2.32,eave-.46,2.04);
 const peak=PT(entry,u,eave+1.04,2.04),back=PT(entry,u,eave+1.04,-.13);
 qf(G,a,peak,back,PT(entry,u-2.32,eave-.46,-.13),UP,CO(roof));
 qf(G,peak,c,PT(entry,u+2.32,eave-.46,-.13),back,UP,CO(roof));
 tf(G,a,peak,c,[entry.nx,0,entry.nz],CO(wood));
 s._sign=sign(entry,u,eave+1.60,.58,s.sign.i,s.sign.c,.10);
 return true;
}

function sigmaChiDormitory(b){
 const G=gOf(GA,b.cx,b.cz),inside=(x,z)=>insideP(b.poly,x,z),edges=edgesOf(b.poly,inside);
 const south=edges.filter(e=>e.nz>.83).sort((a,c)=>c.L-a.L)[0];
 if(!south)return false;
 const roof=b.roof,eave=roof-4.25,base=42.02;
 const stone='#c2b79e',trim='#d3c8b5',glass='#526364',shingle=b.roofColor||'#605c5a';
 for(const e of edges){
  const grade=yMinAlong(e)-.18;
  strip(G,e,grade,eave,3,'dosRiosStone',stone,0,()=>0,0);
  midrisePart(G,e,e.L/2,eave-.17,.06,e.L+.08,.21,.21,'#908879');
  const bays=Math.max(1,Math.round(e.L/3.18)),spacing=e.L/bays;
  for(let bay=0;bay<bays&&e.L>=2.3;bay++){
   const u=(bay+.5)*spacing;
   const isEntry=e===south&&bay===Math.floor(bays/2);
   for(let floor=0;floor<3;floor++){
    if(isEntry&&floor===0)continue;
    const y=base+.90+floor*3.21,w=Math.min(spacing*.69,1.92);
    historicSash(G,e,u,y,.069,w,1.38,2,2,trim,glass);
    midrisePart(G,e,u,y-.055,.096,w+.16,.09,.15,'#baa995');
   }
  }
 }
 surveyedRoof(G,b.poly,south,eave,roof,'hip',shingle);
 // The orthophoto shows a short cross-hip over the southwest projection.
 const crossHip=[[-272.15,-665.20],[-265.46,-664.62],[-264.40,-676.02],[-271.06,-676.61]];
 const face=edgesOf(crossHip,(x,z)=>insideP(crossHip,x,z)).find(e=>e.nz>.9);
 if(face)surveyedRoof(G,crossHip,face,eave-.12,roof-1.38,'hip',shingle);
 const u=south.L*(Math.floor(Math.round(south.L/3.18)/2)+.5)/Math.round(south.L/3.18);
 midrisePart(G,south,u,base,.12,1.55,2.25,.14,'#424746');
 midrisePart(G,south,u,base+.45,.22,1.17,1.59,.06,glass);
 midrisePart(G,south,u,base+.44,.26,.071,1.66,.06,trim);
 return true;
}

function sigmaChiHouse(b,s){
 const G=gOf(GA,b.cx,b.cz),inside=(x,z)=>insideP(b.poly,x,z),edges=edgesOf(b.poly,inside);
 const front=edges.filter(e=>e.nx<-.88).sort((a,c)=>c.L-a.L)[0];
 if(!front)return false;
 const wall='#c9b58e',trim='#e4dcc6',rail='#43413c',glass='#556165',roof=b.roofColor||'#605a53';
 const deck=b.mid+.18,balcony=deck+2.47,eave=b.roof-1.04;
 for(const e of edges){
  const grade=yMinAlong(e)-.15;
  strip(G,e,grade,eave,2,'wedgewoodBrick',wall,0,()=>0,0);
  midrisePart(G,e,e.L*.5,eave-.13,.065,e.L+.10,.16,.20,trim);
  const bays=Math.max(1,Math.round(e.L/3.12));
  for(let i=0;i<bays;i++){
   const u=(i+.5)*e.L/bays;
   for(const y of [deck+.30,balcony+.33])
    historicSash(G,e,u,y,.045,Math.min(1.47,e.L/bays*.65),1.23,2,2,trim,glass);
  }
 }
 surveyedRoof(G,b.poly,front,eave,b.roof,'hip',roof);
 const L=front.L,lo=L*.08,hi=L*.69,d=1.90,center=(lo+hi)/2,w=hi-lo;
 const part=(u,y,offset,width,height,deep,color)=>midrisePart(G,front,u,y,offset,width,height,deep,color);
 for(const y of [deck-.18,balcony-.19,eave-.22])part(center,y,d/2,w+.42,.21,d+.18,trim);
 for(const f of [0,.34,.67,1]){
  const u=lerp(lo,hi,f);
  for(const [from,to] of [[deck,balcony],[balcony,eave-.13]])
   part(u,from,d-.10,.25,to-from,.23,trim);
 }
 midriseRail(G,front,lo+.06,hi-.06,balcony,d-.13,rail);
 part(center,deck,.10,1.25,2.07,.15,'#424f51');
 for(const u of [center-.76,center+.76])part(u,deck,.12,.24,1.97,.19,glass);
 s._sign=sign(front,L*.83,balcony+.03,.55,s.sign.i,s.sign.c,.19);
 return true;
}

function longviewTerrace(b,s){
 const G=gOf(GA,b.cx,b.cz),edges=edgesOf(b.poly,(x,z)=>insideP(b.poly,x,z));
 const east=edges.find(e=>e.nx>.89);
 if(!east)return false;
 const roof=b.roof,fascia='#dedacf',beam='#c6c5b8',mullion='#667b7a',glass='#4c6264';
 for(const e of edges){
  const lower=yMinAlong(e)-.18,platform=roof-3.64;
  strip(G,e,lower,roof,1,'flat',fascia,0,()=>0,0);
  for(const y of [platform-.15,roof-.48])midrisePart(G,e,e.L*.5,y,.21,e.L+.26,.36,.63,fascia);
  const bays=Math.max(2,Math.round(e.L/3.9)),width=e.L/bays;
  for(let i=0;i<bays;i++){
   const u=(i+.5)*width;
   for(const y of [roof-6.31,roof-3.18]){
    const pt=PT(e,u,0,.1);
    if(y<Y(pt[0],pt[2])-.18)continue;
    historicSash(G,e,u,y,.142,width*.95,2.40,2,1,mullion,glass);
   }
   midrisePart(G,e,u-width*.49,platform,.20,.108,3.13,.14,beam);
  }
 }
 fillUp(G,[b.poly],roof,CO(b.roofColor||'#bdbab0'));
 const w=east.L,u=w*.43,y=roof-3.64;
 midrisePart(G,east,u,y-.13,.74,w*.77,.18,1.52,'#bdb8a8');
 midrisePart(G,east,u,roof-.43,.86,w*.81,.40,1.77,fascia);
 for(const v of [.08,.31,.55,.81])
  midrisePart(G,east,w*v,y,1.56,.19,3.19,.23,beam);
 s._sign=sign(east,w*.59,y+2.67,.43,s.sign.i,s.sign.c,1.84);
 return true;
}

const coop21Decks=[
 [[-647.35,246.85],[-647.55,249.48],1.70],
 [[-632.72,245.60],[-630.41,245.78],1.63],
 [[-638.93,254.02],[-637.75,254.07],1.55],
 [[-609.97,249.29],[-606.84,249.56],1.64],
 [[-596.04,256.90],[-596.24,259.03],1.69],
 [[-613.15,255.37],[-613.35,257.52],1.55],
 [[-627.75,255.81],[-618.20,256.55],2.42,[2.93,4.51]],
];
function coop21Walkways(G,deck){
 const timber='#87523d',rail='#3c5079',support='#3c3831';
 const register=ring=>{
  const xs=ring.map(([x])=>x),zs=ring.map(([,z])=>z);
  return {ring,minX:Math.min(...xs),maxX:Math.max(...xs),minZ:Math.min(...zs),maxZ:Math.max(...zs)};
 };
 const segment=(a,c,width,height,edgeRails,stairOpening)=>{
  const dx=c[0]-a[0],dz=c[1]-a[1],L=Math.hypot(dx,dz);
  const e={ax:a[0],az:a[1],ux:dx/L,uz:dz/L,nx:dz/L,nz:-dx/L,L};
  const ring=[[0,-width/2],[L,-width/2],[L,width/2],[0,width/2]]
   .map(([u,d])=>{const [x,,z]=PT(e,u,0,d);return [x,z]});
  midrisePart(G,e,L/2,height-.19,0,L,.19,width,timber);
  courtyardFloors.push({...register(ring),y:height});
  if(!edgeRails)return;
  for(const side of [-1,1]){
   const d=side*(width/2-.10);
   const spans=side===-1&&stairOpening?[[0,stairOpening[0]],[stairOpening[1],L]]:[[0,L]];
   for(const [start,end] of spans){
    const center=(start+end)/2,length=end-start;
    midrisePart(G,e,center,height+.98,d,length,.11,.11,timber);
    midrisePart(G,e,center,height+.083,d,length,.07,.075,rail);
    const n=Math.ceil(length/.15);
    for(let i=0;i<=n;i++)
     midrisePart(G,e,lerp(start,end,i/n),height+.13,d,.032,.87,.039,rail);
    for(const u of [start+.13,end-.13]){
     const [x,,z]=PT(e,u,0,d),ground=Y(x,z);
     midrisePart(G,e,u,ground,d,.103,height+.99-ground,.11,support);
    }
   }
  }
 };
 for(const [a,c,width,stairOpening] of coop21Decks)segment(a,c,width,deck,true,stairOpening);
 // Ground approach to the commons porch on the courtyard side.
 const a=[-624.03,257.20],end=[-624.20,261.02],floor=Y(...end)+.06,steps=12;
 for(let i=0;i<steps;i++){
  const t0=i/steps,t1=(i+1)/steps;
  const at=t=>a.map((x,j)=>lerp(x,end[j],t));
  segment(at(t0),at(t1),1.36,lerp(deck,floor,t0),false);
 }
}

function coop21Buildings(b){
 const G=gOf(GA,b.cx,b.cz),edges=edgesOf(b.poly,(x,z)=>insideP(b.poly,x,z));
 const commons=b.name==='21st Street Co-op',deck=40.18,upper=deck+2.86;
 const wood='#6b4839',stone='#b5a48d',glass='#526779',sash='#51493c',rail='#3c5079';
 const roof=b.roof,rx=b.cx+622,rz=b.cz-251;
 const slope=(x,z)=>commons?0:Math.max(-.49,Math.min(.11,((x-b.cx)*rx+(z-b.cz)*rz)*.0012));
 const roofY=(x,z)=>roof+slope(x,z);
 const pickEdge=edges.filter(e=>e.nz<-.83&&e.L>7).sort((a,c)=>c.L-a.L)[0];
 for(const e of edges){
  const high=Math.min(roofY(e.ax,e.az),roofY(e.ax+e.ux*e.L,e.az+e.uz*e.L));
  const wallBase=yMinAlong(e)-.11,stoneWall=e.L<5||e===pickEdge&&b.name.endsWith('Northwest');
  strip(G,e,wallBase,high,2,stoneWall?'dosRiosStone':'cliffCypress',stoneWall?stone:wood,0,()=>0,0);
  const edgePoint=(u,y,d)=>PT(e,u,y,d);
  const fascia=(u,d)=>{const [x,,z]=edgePoint(u,0,d);return [x,roofY(x,z),z]};
  const a=fascia(0,.45),c=fascia(e.L,.45),normal=[e.nx,0,e.nz];
  const low=p=>[p[0],p[1]-.15,p[2]];
  qf(G,low(a),low(c),c,a,normal,CO('#4f4e49'));
  qf(G,fascia(0,0),a,c,fascia(e.L,0),UP,CO('#a9a59a'));
  qf(G,edgePoint(0,high,0),edgePoint(e.L,high,0),fascia(e.L,0),fascia(0,0),normal,CO(wood));
  if(e.L<4.4)continue;
  const bays=Math.max(1,Math.round(e.L/3.66)),step=e.L/bays;
  for(let i=0;i<bays;i++){
   const u=(i+.5)*step,w=Math.min(2.43,step*.72),plinth=Math.max(wallBase+1.15,deck-2.69);
   if(!stoneWall&&i%2===0){
    const a=i*step+.30;
    const support={...e,ax:e.ax+e.ux*a,az:e.az+e.uz*a,L:.57};
    strip(G,support,wallBase,high,2,'dosRiosStone',stone,0,()=>0,.076);
   }
   for(const y of [plinth+.37,deck+.18]){
    if(y+2.18>high-.08)continue;
    historicSash(G,e,u,y,.096,w,1.95,2,1,sash,glass);
   }
   if(!commons&&!stoneWall&&i%2===0){
    const balconyW=w+.36,depth=1.02;
    midrisePart(G,e,u,deck-.15,depth/2,balconyW,.16,depth,wood);
    midrisePart(G,e,u,deck+.93,depth,balconyW,.11,.11,'#80513a');
    const n=Math.ceil(balconyW/.16);
    for(let j=0;j<=n;j++)
     midrisePart(G,e,u+balconyW*(j/n-.5),deck+.15,depth,.033,.80,.04,rail);
    for(const side of [-1,1]){
     midrisePart(G,e,u+side*balconyW*.5,deck,.53,.065,.94,.064,rail);
     midrisePart(G,e,u+side*balconyW*.5,deck+.93,depth/2,.10,.10,depth,wood);
    }
   }
  }
  if(!commons&&e.L>9&&high-upper>.31&&e.i%2===0){
   historicSash(G,e,e.L*.6,upper,.047,1.62,Math.min(.42,high-upper-.12),3,1,sash,glass);
  }
 }
 const ring=b.poly.map(([x,z])=>new T.Vector2(x,z));
 const colors=[CO('#a9a59a'),CO('#8d8983')];
 for(const triangle of T.ShapeUtils.triangulateShape(ring,[])){
  const points=triangle.map(i=>ring[i]);
  const sum=points.reduce((s,p)=>s+(p.x-b.cx)*rx+(p.y-b.cz)*rz,0);
  tf(G,...points.map(p=>[p.x,roofY(p.x,p.y),p.y]),UP,colors[commons||sum<0?0:1]);
 }
 if(commons)coop21Walkways(G,deck);
 if(b.name.endsWith('Northwest')&&pickEdge){
  const u=pickEdge.L*.77,y=deck+1.18;
  midrisePart(G,pickEdge,u,y-.77,.10,1.83,1.47,.10,'#674035');
  const mesh=new T.Mesh(new T.PlaneGeometry(1.67,1.33),new T.MeshLambertMaterial({map:canvas(224,176,(g,w,h)=>{
   g.fillStyle='#674035';g.fillRect(0,0,w,h);g.fillStyle='#eee7d3';g.textAlign='center';g.font='bold 38px Georgia';
   ['21ST','STREET','CO-OP'].forEach((line,i)=>g.fillText(line,w/2,49+i*41));
   g.font='bold 16px Arial';g.fillText('707',w/2,158);
  })}));
  mesh.position.set(...PT(pickEdge,u,y,.17));
  mesh.lookAt(mesh.position.x+pickEdge.nx,y,mesh.position.z+pickEdge.nz);
  scene.add(mesh);
 }
 return true;
}

function westMlkGarage(b){
 const G=gOf(GA,b.cx,b.cz),roof=b.roof;
 const solid=(x,z)=>insideP(b.poly,x,z),edges=edgesOf(b.poly,solid);
 const ramp=[[-1157.01,221.83],[-1156.25,219.74],[-1153.40,218.41],
  [-1148.28,217.85],[-1145.24,217.85],[-1143.91,218.79],[-1144.10,220.50],
  [-1146.76,221.64],[-1153.59,222.59]];
 const terrace=[[-1166.54,230.65],[-1130.94,226.76],[-1130.15,231.41],[-1165.78,235.68]];
 const stair=[[-1144.67,222.59],[-1139.92,222.02],[-1139.54,225.81],[-1144.10,226.19]];
 const levels=[roof-11.22,roof-7.54,roof-3.84,roof];
 for(const [i,level] of levels.entries()){
  fillUp(G,i===3?[b.poly,ramp]:[b.poly],level,CO(i===3?'#a39b8c':'#575653'));
  for(const e of edges){
   const grade=yMinAlong(e);
   if(level<grade-.45)continue;
   midrisePart(G,e,e.L/2,level-.45,0,e.L+.16,.55,.36,'#aba89e');
   midrisePart(G,e,e.L/2,level+.10,.01,e.L+.15,i===3?.64:.43,.27,'#a19c91');
   if(i===3||level<grade+.5)continue;
   const bays=Math.max(1,Math.round(e.L/4.5)),spacing=e.L/bays;
   for(let j=0;j<=bays;j++){
    const u=Math.min(e.L-.14,Math.max(.14,j*spacing));
    const [x,,z]=PT(e,u,0,-.13);
    const columnBase=Math.max(level,Y(x,z)-.20);
    if(levels[i+1]-.36>columnBase)
     midrisePart(G,e,u,columnBase,-.13,.43,levels[i+1]-.36-columnBase,.54,'#b1aba0');
   }
  }
 }
 // The aerial fixes the outline of the deck opening. Its lower slope is inferred.
 const rampHeight=x=>roof-1.27+(x+1157.01)*.065;
 const floorRing=ramp.map(([x,z])=>[x,rampHeight(x),z]);
 const center=cenOf(ramp);
 for(let i=0;i<ramp.length;i++){
  const j=(i+1)%ramp.length,a=ramp[i],c=ramp[j];
  tf(G,[...floorRing[i]],[center[0],rampHeight(center[0]),center[1]],floorRing[j],UP,CO('#575653'));
  const dx=c[0]-a[0],dz=c[1]-a[1],L=Math.hypot(dx,dz);
  qf(G,floorRing[i],floorRing[j],[c[0],roof+.18,c[1]],[a[0],roof+.18,a[1]],
   [-dz/L,0,dx/L],CO('#625f58'));
  box(G,(a[0]+c[0])/2,roof+.09,(a[1]+c[1])/2,L+.03,.19,.21,CO('#b7ad9d'),Math.atan2(dz,dx));
 }
 fillUp(G,[terrace],roof+.12,CO('#6d704a'));
 for(const e of edgesOf(terrace,(x,z)=>insideP(terrace,x,z)))
  midrisePart(G,e,e.L/2,roof+.02,0,e.L,.18,.22,'#a39b8b');
 fillUp(G,[stair],roof+.58,CO('#bcb7ab'));
 for(const e of edgesOf(stair,(x,z)=>insideP(stair,x,z)))
  midrisePart(G,e,e.L/2,roof,0,e.L,.58,.23,'#8a857b');

 // The marked rows run along the long north edge and the west return.
 const lines=edges.filter(e=>(e.nz<-.8&&e.L>8)||(e.nx<-.85&&e.L>13));
 for(const e of lines){
  for(let u=1.85;u<e.L-1.55;u+=2.68){
   const ends=[PT(e,u,0,-.60),PT(e,u,0,-4.65)];
   if(ends.every(([x,,z])=>solid(x,z)&&!insideP(terrace,x,z)))
    midrisePart(G,e,u,roof+.014,-2.625,.099,.016,4.05,'#c9c3b3');
  }
 }
 return true;
}

function northLamarFrontage(b,s){
 const G=gOf(GA,b.cx,b.cz),edges=edgesOf(b.poly,(x,z)=>insideP(b.poly,x,z));
 const {style,floors,rise,wall,frame,facing}=s.lamar;
 const front=edges.filter(e=>e.nx*facing[0]+e.nz*facing[1]>.70).sort((a,b)=>b.L-a.L)[0];
 if(!front)return false;
 const loft=style==='loft',residential=style==='residential',design=style==='designOffice';
 const pease=style==='pease',medical=style==='medical';
 const eave=b.roof-rise,roof=b.roof;
 const ceiling=loft?3.13:residential?2.78:design?3.22:3.18;
 const floor=eave-floors*ceiling-(loft?.32:.22);
 const flatTrim=design?'#565a52':loft?'#b2aea6':frame;
 const material=medical?'dosRiosStone':loft||pease||style==='office'||design?'kirbyBrick':'saladoLaps';
 for(const e of edges){
  const base=Math.min(floor-.19,yMinAlong(e)-.24);
  const onStreet=e.nx*facing[0]+e.nz*facing[1]>.68;
  if(floor>base+.20)strip(G,e,base,floor,1,'dosRiosStone',loft?'#b1a698':'#b5ab9a',0,()=>0,0);
  strip(G,e,floor,eave,Math.max(floors,1),material,wall,0,()=>0,0);
  if(pease)strip(G,e,floor+ceiling,eave,floors-1,'saladoLaps','#434544',0,()=>0,.015);
  if(loft&&e.L>5&&!onStreet)
   strip(G,e,floor+ceiling,eave,floors-1,'saladoLaps','#92908b',0,()=>0,.015);
  midrisePart(G,e,e.L/2,eave-.20,.12,e.L+.19,.26,loft?.32:.43,flatTrim);
  if(e.L<2.7)continue;
  const bays=Math.max(1,Math.round(e.L/(loft?3.35:residential?3.64:3.45)));
  const span=e.L/bays;
  for(let level=0;level<floors;level++){
   const y=floor+ceiling*level;
   const glassWall=onStreet&&(!loft&&!residential&&!pease)&&(floors===1||design&&level===1||medical&&e.L>13);
   if(loft&&level>0&&!onStreet&&e.L>6){
    midrisePart(G,e,e.L/2,y-.10,.57,e.L-.16,.19,1.11,'#878581');
    midriseRail(G,e,.18,e.L-.18,y,1.08,'#4e504b');
   }
   if(pease&&level>0&&onStreet){
    for(let i=0;i<bays;i++){
     const u=span*(i+.5),width=Math.min(span*.75,2.94);
     midrisePart(G,e,u,y-.12,.55,width,.18,1.15,'#665848');
     midriseRail(G,e,u-width/2,u+width/2,y,1.08,'#986946');
    }
   }
   for(let i=0;i<bays;i++){
    const u=span*(i+.5),[x,,z]=PT(e,u,0,.12),ground=Y(x,z);
    if(y+1.8<ground)continue;
    const entry=e===front&&level===0&&i===Math.floor(bays/2);
    const width=span*(glassWall?.93:residential?.48:loft?.62:.72);
    if(entry){
     const bottom=Math.max(y+.05,ground);
     midrisePart(G,e,u,bottom,.09,Math.min(width,1.72),2.12,.15,loft?'#9c4034':'#4c5452');
    }else{
     const sill=glassWall?.18:.58;
     historicSash(G,e,u,y+sill,.086,width,glassWall?ceiling-.39:loft?1.79:1.56,glassWall?2:residential?1:2,1,frame,'#48595b');
    }
   }
  }
 }
 if(medical){
  const u=front.L*.51,width=Math.min(front.L*.68,8.3),depth=2.7;
  const [x,,z]=PT(front,u,0,depth),grade=Y(x,z);
  const y=Math.max(grade+.28,floor)+2.57;
  midrisePart(G,front,u,y-.15,depth/2,width,.21,depth,frame);
  for(const side of [-1,1]){
   const post=u+side*(width/2-.20);
   const [px,,pz]=PT(front,post,0,depth-.17),base=Y(px,pz);
   midrisePart(G,front,post,base,depth-.17,.18,y-base,.18,frame);
  }
 }
 if(rise>0)surveyedRoof(G,b.poly,front,eave,roof,'hip',b.roofColor,wall);
 else fillUp(G,[b.poly,...b.holes],roof,CO(b.roofColor));
 return true;
}

function lamar1901(b){
 const G=gOf(GA,b.cx,b.cz),inside=(x,z)=>insideP(b.poly,x,z),edges=edgesOf(b.poly,inside);
 const facade=edges.filter(e=>e.nz>.5&&e.L>6).sort((a,c)=>c.L-a.L)[0];
 if(!facade)return false;
 const roof=b.roof,stone='#c9c4b6',glass='#506265',trim='#bec2bb';
 for(const e of edges){
  const grade=yMinAlong(e)-.14,open=e.nz>.35||e.nx<-.58;
  strip(G,e,grade,roof,1,'flat',stone,0,()=>0,0);
  midrisePart(G,e,e.L/2,roof-.50,.11,e.L+.10,.50,.32,'#cfcbbe');
  if(!open||e.L<4)continue;
  const bays=Math.max(2,Math.round(e.L/2.03)),width=e.L/bays;
  for(let i=0;i<bays;i++){
   const u=(i+.5)*width,base=Math.max(grade+.30,roof-3.56);
   historicSash(G,e,u,base,.10,width*.95,roof-base-.65,1,3,trim,glass);
   if(i===Math.round(bays*.56))
    midrisePart(G,e,u,base,.20,.081,roof-base-.67,.075,'#777c73');
  }
 }
 fillUp(G,[b.poly],roof,CO('#c9c3b8'));
 for(let row=2.7;row<18;row+=2.48)for(let u=1.25;u<facade.L-.7;u+=1.23){
  if(row>5&&row<8)continue;
  const d=-row;
  const corners=[PT(facade,u-.55,0,d-.90),PT(facade,u+.55,0,d-.90),PT(facade,u-.55,0,d+.90),PT(facade,u+.55,0,d+.90)];
  if(corners.every(([x,,z])=>inside(x,z))){
   midrisePart(G,facade,u,roof+.09,d,1.10,.11,1.80,'#33424b');
   midrisePart(G,facade,u,roof+.207,d+.11,1.0,.022,.029,'#64747b');
  }
 }
 // The detached parking cover stands behind the street-front building.
 const cover=[[-1209.1,187.5],[-1196.1,196.0],[-1199.1,199.7],[-1212.3,191.0]];
 const center=cenOf(cover),coverY=Y(...center)+2.68;
 const panel=cover.map(([x,z],i)=>[x,coverY+(i<2?.22:0),z]);
 qf(G,...panel,UP,CO('#9d9d95'));
 for(let i=0;i<panel.length;i++){
  const a=panel[i],c=panel[(i+1)%panel.length],dx=c[0]-a[0],dz=c[2]-a[2],length=Math.hypot(dx,dz);
  const e={ax:a[0],az:a[2],ux:dx/length,uz:dz/length,nx:dz/length,nz:-dx/length,L:length};
  qf(G,[a[0],a[1]-.16,a[2]],[c[0],c[1]-.16,c[2]],c,a,[e.nx,0,e.nz],CO('#7a7d76'));
  if(e.L<10)continue;
  for(const t of [.06,.48,.94]){
   const u=t*e.L,[x,,z]=PT(e,u,0,-.20),y=Y(x,z);
   midrisePart(G,e,u,y,-.20,.12,Math.min(a[1],c[1])-y,.13,'#55594f');
  }
 }
 return true;
}

function westCampusCourtyardCondos(b,s){
 const G=gOf(GA,b.cx,b.cz),inside=(x,z)=>insideP(b.poly,x,z),edges=edgesOf(b.poly,inside);
 const georgian=s.k==='georgianCondos',crest=b.roof,eave=crest-(georgian?1.28:.19);
 const ground=eave-8.10,wall=georgian?'#b6a486':'#c4b7a3',trim=georgian?'#e1ddd1':'#584c49';
 const beams=georgian?'#dedbcf':'#98534e',glazing=georgian?'#536160':'#6f8076';
 const doors=georgian?'#a39b86':'#884240';
 const inCourt=georgian?((x,z)=>x<-657&&x>-671&&z>8&&z<21):((x,z)=>x>-939&&x<-919&&z>-6&&z<9);
 let stairEdge;
 for(const e of edges){
  const lower=yMinAlong(e)-.19;
  const court=inCourt(e.mx+e.nx*.8,e.mz+e.nz*.8);
  if(court&&e.L>7&&(!stairEdge||e.L>stairEdge.L))stairEdge=e;
  strip(G,e,lower,eave,3,'wedgewoodBrick',wall,0,()=>0,0);
  if(!court&&!georgian&&e.L>5)
   strip(G,e,ground+.19,eave-.06,1,'saladoLaps','#c2bfba',0,()=>0,.032);
  if(georgian&&court)strip(G,e,ground+2.59,eave,2,'saladoLaps','#c6bca5',0,()=>0,0);
  const part=(u,y,d,w,h,depth,c)=>midrisePart(G,e,u,y,d,w,h,depth,c);
  part(e.L*.5,eave-.13,.11,e.L+.15,.18,.26,beams);
  if(e.L<3.1)continue;
  const bays=Math.max(1,Math.round(e.L/(court?3.31:4.75))),w=e.L/bays;
  for(let floor=0;floor<3;floor++){
   const y=ground+2.65*floor,depth=georgian?.93:.79;
   if(court&&floor){
    part(e.L/2,y-.17,depth/2,e.L,.18,depth,beams);
    midriseRail(G,e,.08,e.L-.08,y,depth-.04,trim);
   }
   for(let k=0;k<bays;k++){
    const u=(k+.5)*w;
    const y0=Math.max(y+.30,lower+.19);
    if(y0+1.41>eave-.16)continue;
    if(court){
     part(u-w*.23,y,.073,.86,2.04,.12,doors);
     historicSash(G,e,u+w*.13,y0+.24,.059,Math.min(1.75,w*.53),1.41,georgian?3:2,2,trim,glazing);
     if(floor)part(u-w*.488,y-.17,depth-.06,.052,2.64,.064,trim);
    }else{
     historicSash(G,e,u,y0+.10,.079,Math.min(1.25,w*.40),1.59,georgian?3:2,2,trim,glazing);
     if(!georgian)for(const v of [-1,1])part(u+v*.74,y,.114,.065,2.65,.06,beams);
    }
   }
  }
 }
 const roofFront=edges.find(e=>e.nx<-.93&&e.L>5)||edges[0];
 if(georgian)surveyedRoof(G,b.poly,roofFront,eave,crest,'hip',b.roofColor);
 else fillUp(G,[b.poly],crest,CO(b.roofColor));
 if(stairEdge){
  const e=stairEdge,L=Math.min(e.L-.5,4.92),a=.26,offset=georgian?1.31:1.12;
  for(let floor=0;floor<2;floor++){
   const y=ground+floor*2.65;
   for(let i=0;i<13;i++){
    const f=(i+.5)/13,u=a+L*(floor===0?f:1-f),h=y+i*2.65/13;
    midrisePart(G,e,u,h,offset,L/13+.045,.14,.81,beams);
    for(const d of [offset-.37,offset+.37])
     midrisePart(G,e,u,h,d,.036,.98,.041,trim);
   }
   for(const d of [offset-.37,offset+.37]){
    const start=ground+floor*2.65+.98,end=start+2.65;
    qf(G,PT(e,a,floor?end:start,d),PT(e,a+L,floor?start:end,d),
     PT(e,a+L,(floor?start:end)+.06,d),PT(e,a,(floor?end:start)+.06,d),[e.nx,0,e.nz],CO(trim));
   }
  }
 }
 const front=edges.filter(e=>e.nx<-.93).sort((a,c)=>c.L-a.L)[0];
 if(!front)return false;
 const location=georgian?.33:.58;
 s._sign=sign(front,front.L*location,ground+(georgian?2.42:2.52),.43,s.sign.i,s.sign.c,.18);
 return true;
}

function phiKappaPsiEastWing(b){
 const G=gOf(GA,b.cx,b.cz),edges=edgesOf(b.poly,(x,z)=>insideP(b.poly,x,z));
 const eave=b.roof-1.48,wall='#ded1b8',trim='#bc9e7e',frame='#4a453e',glass='#526665';
 const front=edges.filter(e=>e.nx<-.87).sort((a,c)=>c.L-a.L)[0];
 if(!front)return false;
 for(const e of edges){
  const grade=yMinAlong(e)-.10,lower=b.mid+.18;
  strip(G,e,grade,eave,3,'wedgewoodBrick',wall,0,()=>0,0);
  midrisePart(G,e,e.L/2,eave-.21,.38,e.L+.15,.22,.82,trim);
  const bays=Math.max(1,Math.round(e.L/4.05)),w=e.L/bays;
  for(let i=0;i<bays;i++){
   const u=(i+.5)*w;
   if(e===front){
    midrisePart(G,e,u,lower,.06,w*.64,2.28,.12,'#564d43');
    midrisePart(G,e,u,lower+2.27,.38,w*.74,.13,.73,'#7b674f');
   }
   for(let j=e===front?1:0;j<3;j++)historicSash(G,e,u,lower+.64+j*3.05,.058,w*.35,1.65,2,2,frame,glass);
  }
 }
 surveyedRoof(G,b.poly,front,eave,b.roof,'hip','#985d4b');
 return true;
}

function phiKappaPsiCourtDeck(b){
 const G=gOf(GA,b.cx,b.cz),edges=edgesOf(b.poly,(x,z)=>insideP(b.poly,x,z)),roof=b.roof;
 for(const e of edges){
  const grade=yMinAlong(e)-.12;
  strip(G,e,grade,roof,1,'flat','#cbc3b0',0,()=>0,0);
  midrisePart(G,e,e.L/2,roof-.28,.06,e.L+.07,.24,.19,'#bdb6a6');
  if(e.nz>.94&&e.L>9){
   midrisePart(G,e,e.L*.5,grade+.11,.074,e.L*.63,Math.min(2.35,roof-grade-.34),.12,'#5c5a52');
  }
 }
 fillUp(G,[b.poly],roof,CO('#6e6b68'));
 return true;
}

function surveyedLowRiseApartments(b,s){
 const G=gOf(GA,b.cx,b.cz),edges=edgesOf(b.poly,(x,z)=>insideP(b.poly,x,z));
 const leon=s.k==='leon2220',palladian=s.k==='palladian';
 const facing=palladian?[0,1]:leon?[1,0]:[0,-1];
 const front=edges.filter(e=>e.nx*facing[0]+e.nz*facing[1]>.88).sort((a,b)=>b.L-a.L)[0];
 const gallery=leon&&edges.filter(e=>e.nz>.90).sort((a,b)=>b.L-a.L)[0];
 const roof=b.roof,eave=roof-(leon?.18:palladian?1.35:2.13);
 const floorHeight=leon?2.63:palladian?2.72:2.70,base=eave-3*floorHeight-.24;
 const brick=leon?'#817466':palladian?'#a05041':'#884c40';
 const casing=leon?'#ddd7c9':palladian?'#393c3a':'#ccc2ac',glass='#535e62';
 for(const e of edges){
  const ground=yMinAlong(e)-.24;
  strip(G,e,ground,eave,3,'wedgewoodBrick',brick,0,()=>0,0);
  if(leon&&e!==gallery)strip(G,e,base+floorHeight,eave,2,'saladoLaps','#a8a19c',0,()=>0,.025);
  midrisePart(G,e,e.L/2,eave-.16,.09,e.L+.08,.18,.27,leon?'#ddd6c9':'#a59a8b');
  if(e.L<2.25)continue;
  const n=Math.max(1,Math.round(e.L/(palladian?3.42:leon?4.6:3.69))),w=e.L/n;
  for(let level=0;level<3;level++){
   const floor=base+level*floorHeight;
   if(e===gallery){
    const deck=1.23;
    if(level){
     midrisePart(G,e,e.L/2,floor-.12,deck/2,e.L,.16,deck,'#afa398');
     midriseRail(G,e,.07,e.L-.07,floor,deck-.06,casing);
    }
    for(let i=0;i<n;i++){
     const u=(i+.5)*w;
     midrisePart(G,e,u-w*.20,Math.max(ground,floor+.03),.078,.88,2.04,.11,'#75695d');
     if(level<2)midrisePart(G,e,u-w*.47,floor+.01,deck-.07,.072,floorHeight-.12,.075,casing);
    }
    continue;
   }
   for(let i=0;i<n;i++){
    const u=(i+.5)*w,y=floor+(leon?.53:.64);
    if(y+.4<ground||y+1.60>eave-.13)continue;
    const entry=e===front&&level===0&&i===Math.floor(n/2)&&!leon&&floor+.22>=ground;
    const width=Math.min(w*.69,leon?1.07:2.16);
    if(entry)midrisePart(G,e,u,floor+.12,.095,.95,2.03,.13,'#333936');
    else historicSash(G,e,u,y,.09,width,leon?1.54:1.59,leon?1:palladian?3:4,leon?2:3,casing,glass);
    if(palladian){
     midrisePart(G,e,u,y+1.65,.103,width+.20,.20,.17,'#d7d1bf');
     if(!entry)midrisePart(G,e,u,y-.07,.115,width+.18,.07,.21,'#d7d1bf');
    }
   }
  }
 }
 if(leon){
  fillUp(G,[b.poly],roof,CO(b.roofColor));
  if(!gallery)return true;
  const e=gallery,span=Math.min(4.2,e.L*.49),east=e.ux<0;
  const start=east?.46:e.L-.46,end=start+(east?span:-span),railColor=CO(casing);
  for(let level=0;level<2;level++){
   const u0=level===0?start:end,u1=level===0?end:start,y0=base+level*floorHeight;
   for(let i=0;i<13;i++){
    const u=lerp(u0,u1,(i+.5)/13),y=y0+i*floorHeight/13;
    midrisePart(G,e,u,y+.05,1.83,span/13+.035,.13,.91,'#867b70');
    for(const d of [1.39,2.27])midrisePart(G,e,u,y+.2,d,.034,.86,.043,casing);
   }
   midrisePart(G,e,u1,y0+floorHeight-.11,1.72,.84,.16,1.28,'#afa398');
   for(const d of [1.39,2.27]){
    const top0=y0+1.03,top1=top0+floorHeight;
    qf(G,PT(e,u0,top0-.05,d),PT(e,u1,top1-.05,d),PT(e,u1,top1,d),PT(e,u0,top0,d),[e.nx,0,e.nz],railColor);
    qf(G,PT(e,u0,top0,d),PT(e,u1,top1,d),PT(e,u1,top1,d+.045),PT(e,u0,top0,d+.045),UP,railColor);
   }
  }
 }else if(front)surveyedRoof(G,b.poly,front,eave,roof,'hip',b.roofColor);
 else fillUp(G,[b.poly],roof,CO(b.roofColor));
 return true;
}

function lamarSeniorActivityCenter(b,s){
 const G=gOf(GA,b.cx,b.cz);
 const edges=edgesOf(b.poly,(x,z)=>insideP(b.poly,x,z));
 const front=edges.find(e=>e.nx>.92&&e.L>24);
 if(!front)return false;
 const roof=b.roof,eave=roof-3.72,stone='#d6cbb5',timber='#443f3a',trim='#67615a';
 const entry=edges.find(e=>e.nx>.47&&e.nz>.45&&e.L>9&&e.mz>-1242&&e.mz<-1239)||front;
 const entrance=entry.L/2;
 const [ex,,ez]=PT(entry,entrance,0,2.4),entryGrade=Y(ex,ez);
 for(const e of edges){
  const bottom=yMinAlong(e)-.26,exposed=e.nx>.85||e.nx<-.88;
  strip(G,e,bottom,eave,2,'dosRiosStone',stone,0,()=>0,0);
  midrisePart(G,e,e.L/2,eave-.18,.12,e.L+.20,.17,.30,'#65615c');
  if(!exposed||e.L<6.8)continue;
  const bays=Math.max(1,Math.round(e.L/4.85)),w=e.L/bays;
  for(let i=0;i<bays;i++){
   const u=(i+.5)*w;
   if(e===entry&&Math.abs(u-entrance)<3.3)continue;
   const [x,,z]=PT(e,u,0,.3),y=Math.min(Y(x,z)+1.02,eave-1.56);
   if(y>bottom+.22)historicSash(G,e,u,y,.11,Math.min(1.6,w*.59),1.27,2,1,trim,'#4e5654');
  }
 }
 surveyedRoof(G,b.poly,front,eave,roof,'side','#716e6b');
 const e=entry,u=entrance,canopyY=entryGrade+2.77;
 const part=(a,y,d,w,h,dep,c)=>midrisePart(G,e,u+a,y,d,w,h,dep,c);
 part(0,entryGrade+.06,.12,3.56,2.46,.19,'#343532');
 historicSash(G,e,u,entryGrade+.12,.246,2.97,2.05,3,1,'#514b42','#495451');
 part(0,entryGrade+2.31,.23,3.45,.20,.20,timber);
 for(const a of [-2.11,2.11]){
  const [x,,z]=PT(e,u+a,0,2.63),bottom=Y(x,z);
  part(a,bottom,2.63,.20,canopyY-bottom,.21,timber);
  part(a,canopyY-.17,1.34,.22,.25,2.91,timber);
 }
 part(0,canopyY-.13,2.63,4.68,.23,.27,timber);
 for(let i=-7;i<=7;i++)part(i*.31,canopyY+.09,1.38,.09,.13,2.98,timber);
 part(0,canopyY+.20,1.43,4.79,.11,2.95,'#605d56');
 const side=e.uz<0?1:-1;
 for(const a of [-3.28,3.3]){
  const [x,,z]=PT(e,u+a,0,2.08),y=Y(x,z);
  part(a,y,2.0,1.82,.23,1.26,'#c2b69f');
  part(a,y+.21,2.0,1.53,.029,.99,'#676958');
 }
 const [bx,,bz]=PT(e,u+side*3.23,0,3.23),by=Y(bx,bz),steel='#34434a';
 part(side*3.23,by+.40,3.23,1.74,.08,.42,steel);
 for(let i=-6;i<=6;i++)part(side*3.23+i*.13,by+.45,3.01,.085,.49,.045,steel);
 for(const a of [side*3.23-.69,side*3.23+.69])part(a,by,3.23,.072,.43,.45,steel);
 const marker={ax:-850.5,az:-1266.8,ux:1,uz:0,nx:0,nz:1,L:4.1,mx:-848.45,mz:-1266.8};
 const my=Y(marker.mx,marker.mz);
 midrisePart(G,marker,2.05,my+.53,0,4.1,1.03,.17,'#3d4139');
 for(const a of [.73,3.37])midrisePart(G,marker,a,my-.22,0,.12,1.54,.18,'#484940');
 s._sign=sign(marker,2.05,my+1.11,.22,s.sign.i,s.sign.c,.096);

 // Trace both paved areas from the city's aerial without flattening the sloped site.
 const lots=[
  [[-866.3,-1258.8],[-858.8,-1263.4],[-847.0,-1261.7],[-843.9,-1253.7],[-846.1,-1240.5],[-850.6,-1222.1],[-856.4,-1201.6],[-862.6,-1174.6],[-875.5,-1171.8],[-889.0,-1177.5],[-885.8,-1190.0],[-879.5,-1207.4],[-875.2,-1228.3],[-869.4,-1240.2]],
  [[-867.1,-1287.5],[-866.0,-1293.4],[-861.4,-1297.6],[-854.9,-1297.9],[-846.5,-1291.4],[-822.4,-1284.4],[-818.6,-1279.7],[-821.8,-1270.3],[-826.6,-1266.9],[-862.5,-1282.3]],
 ];
 const asphalt=CO('#777672'),paint=CO('#c0bdb0');
 const at=(x,z,raise)=>[x,Y(x,z)+raise,z];
 for(const ring of lots){
  const xx=ring.map(p=>p[0]),zz=ring.map(p=>p[1]);
  for(let x=Math.floor(Math.min(...xx));x<Math.ceil(Math.max(...xx));x++)
   for(let z=Math.floor(Math.min(...zz));z<Math.ceil(Math.max(...zz));z++){
    if(insideP(ring,x+.5,z+.5))
     qf(G,at(x,z,.05),at(x,z+1,.05),at(x+1,z+1,.05),at(x+1,z,.05),UP,asphalt);
   }
 }
 // Rows run along the building and the opposite edge of the lot.
 for(const [ax,az,bx,bz,count,depth] of [
  [-870.8,-1238.7,-885.1,-1186.1,16,5.0],[-853.4,-1255.4,-865.1,-1201.0,17,-4.8],
  [-864.8,-1284.4,-829.1,-1268.9,14,-4.7],[-856.9,-1296.4,-823.7,-1281.7,12,4.7],
 ]){
  const length=Math.hypot(bx-ax,bz-az),ux=(bx-ax)/length,uz=(bz-az)/length;
  for(let i=0;i<=count;i++){
   const t=i/count,x=lerp(ax,bx,t),z=lerp(az,bz,t),dx=uz*depth,dz=-ux*depth;
   for(let j=0;j<5;j++){
    const a=j/5,c=(j+1)/5;
    if(!lots.some(r=>insideP(r,x+dx*(a+c)/2,z+dz*(a+c)/2)))continue;
    qf(G,at(x+dx*a,z+dz*a,.073),at(x+dx*c,z+dz*c,.073),
     at(x+dx*c+ux*.09,z+dz*c+uz*.09,.073),at(x+dx*a+ux*.09,z+dz*a+uz*.09,.073),UP,paint);
   }
  }
 }
 return true;
}

function surveyedWestCampusSmallSites(b,s){
 const G=gOf(GA,b.cx,b.cz),edges=edgesOf(b.poly,(x,z)=>insideP(b.poly,x,z));
 const {facing,brick,trim,roofRise,wallStyle}=s.facade;
 const [nx,nz]=facing;
 const front=edges.filter(e=>e.nx*nx+e.nz*nz>.83).sort((a,b)=>b.L-a.L)[0];
 if(!front)return false;
 const roof=b.roof,eave=roof-roofRise;
 const [fx,,fz]=PT(front,front.L/2,0,.65),grade=Y(fx,fz);
 for(const e of edges){
  const base=yMinAlong(e)-.25;
  strip(G,e,base,eave,2,wallStyle,brick,0,()=>0,0);
  midrisePart(G,e,e.L/2,eave-.21,.12,e.L+.18,.21,.38,trim);
  if(e.L<4)continue;
  const length=e.L,face=e.nx*nx+e.nz*nz>.83;
  if(s.k==='office1111'&&face){
   const y=Math.max(base+.20,eave-5.12),bays=Math.max(2,Math.round(length/4.18)),width=length/bays;
   const glass='#38494c';
   for(let j=0;j<bays;j++){
    const at=(j+.5)*width;
    historicSash(G,e,at,y,.10,width-.22,Math.min(eave-y-.33,4.86),3,3,'#4b504d',glass);
    midrisePart(G,e,j*width+.09,y-.03,.17,.10,eave-y,.10,'#707065');
   }
   const [x,,z]=PT(e,length/2,0,2.24),retaining=Y(x,z);
   midrisePart(G,e,length/2,retaining,2.24,length,.64,.27,'#c5bdac');
   continue;
  }
  if(s.k==='ldsInstitute'){
   const y=Math.min(eave-2.2,Math.max(base+1.2,Y(e.mx,e.mz)+.48));
   const bays=Math.max(2,Math.round(length/3.8)),width=length/bays;
   midrisePart(G,e,length/2,y+2.10,.30,length+.12,.34,.68,'#b7a994');
   if(e===front){
    for(let i=0;i<bays;i++){
     const u=(i+.5)*width;
     const opening=i===1;
     historicSash(G,e,u,opening?y-.34:y+.12,.11,width*.82,opening?2.43:1.79,2,1,'#534d43','#474f4f');
     midrisePart(G,e,i*width+.18,y-.32,.21,.22,2.78,.27,'#9a7e65');
    }
   }else if(e===edges.find(q=>q.nz<-.88))for(let i=0;i<bays;i++){
    const u=(i+.5)*width;
    historicSash(G,e,u,y+.22,.09,width*.52,1.41,2,1,'#5b5347','#535a59');
   }
   continue;
  }
  if(s.k==='shoal2303'&&face){
   const y=Math.max(base+1.11,eave-3.38),bays=Math.max(1,Math.round(length/3.72));
   const width=length/bays;
   for(let i=0;i<bays&&eave-y>=1.48;i++){
    const u=(i+.5)*width;
    historicSash(G,e,u,y,.10,width*.89,1.35,3,1,'#d9d1bd','#53636d');
   }
   if(e===front){
    const low=Y(e.mx,e.mz)-.05,cap=y-.18;
    if(cap-low>1.5){
     midrisePart(G,e,length*.63,low,.10,length*.59,cap-low,.18,'#3c3e37');
     for(const a of [.32,.64,.93])midrisePart(G,e,length*a,low,.23,.16,cap-low,.25,'#827c68');
    }
   }
   continue;
  }
  const bays=face?s.facade.bays:Math.max(2,Math.round(length/4.3));
  const stories=s.facade.stories??2,lower=face?grade:yMaxAlong(e);
  for(let f=0;f<stories;f++)for(let j=0;j<bays;j++){
   const u=(j+.5)*length/bays,y=Math.min(eave-1.63,lower+.69+f*2.84);
   if(y<base+.30||f>0&&Math.abs(y-lower-.69)<.27)continue;
   if(face&&f===0&&j===0){
    midrisePart(G,e,u,grade+.02,.083,1.06,2.13,.15,'#594c40');
    continue;
   }
   const w=Math.min(length/bays*.78,s.k==='west24Office704'?3.38:1.62);
   historicSash(G,e,u,y,.094,w,stories===1?1.52:1.61,stories===1?3:2,2,'#928b76','#435050');
  }
 }
 if(roofRise>.35)surveyedRoof(G,b.poly,front,eave,roof,s.facade.roof??'hip',b.roofColor||'#62615e');
 else fillUp(G,[b.poly,...b.holes],roof,CO(b.roofColor||'#6b665d'));
 if(s.k==='luckyLabWestCampus'){
  const e=front,L=e.L,shade=grade+2.78,depth=3.78,timber='#514037';
  const part=(u,y,d,w,h,len,c)=>midrisePart(G,e,u,y,d,w,h,len,c);
  part(L*.54,grade+.15,.16,L*.39,1.92,.18,'#3e3c35');
  part(L*.54,grade+.92,.53,L*.42,.15,.74,'#795d40');
  for(const f of [.06,.52,.94]){
   const [x,,z]=PT(e,L*f,0,depth),bottom=Y(x,z);
   part(L*f,bottom,depth,.17,shade-bottom,.18,timber);
  }
  part(L/2,shade-.17,depth,L+.21,.24,.27,timber);
  for(let j=0;j<11;j++)part((j+.35)*L/11,shade,depth/2,.10,.14,depth+.16,timber);
  part(L/2,shade+.13,depth/2,L+.28,.09,depth+.18,'#9b876c');
  part(L*.51,grade+2.10,.23,L*.53,.50,.17,'#4d3b31');
  s._sign=sign(e,L*.51,grade+2.35,.24,s.sign.i,s.sign.c,.34);
  for(const f of [.23,.71]){
   const u=L*f,[x,,z]=PT(e,u,0,depth-.85),y=Y(x,z),wood='#84664b';
   part(u,y+.70,depth-.85,1.53,.095,.79,wood);
   for(const d of [depth-1.49,depth-.21])part(u,y+.40,d,1.59,.088,.29,wood);
   for(const a of [-.63,.63])part(u+a,y,depth-.85,.11,.70,1.43,wood);
  }
 }
 return true;
}

function maverickMillerHouse(b){
 const G=gOf(GA,b.cx,b.cz),edges=edgesOf(b.poly,(x,z)=>insideP(b.poly,x,z));
 const south=edges.filter(e=>e.nz>.92).sort((a,b)=>b.L-a.L)[0];
 if(!south)return false;
 const eave=b.roof-1.53,stone='#c8bd9f',trim='#a99e83',glass='#555a51',roofColor='#81574b';
 for(const e of edges){
  const base=yMinAlong(e)-.22;
  strip(G,e,base,eave,1,'dosRiosStone',stone,0,()=>0,0);
  midrisePart(G,e,e.L/2,eave-.17,.13,e.L+.15,.19,.35,'#656053');
  if(e.L<2.85||e===south)continue;
  const n=Math.max(1,Math.round(e.L/3.13));
  for(let i=0;i<n;i++){
   const u=e.L*(i+.5)/n,[x,,z]=PT(e,u,0,.26),y=Math.min(eave-1.43,Y(x,z)+.76);
   if(y>base+.23)historicSash(G,e,u,y,.082,1.02,1.32,2,2,trim,glass);
  }
 }
 surveyedRoof(G,b.poly,south,eave,b.roof,'hip',roofColor);
 const e=south,w=e.L,u=w*.48,[x,,z]=PT(e,u,0,.60),grade=Y(x,z);
 for(const f of [.21,.40,.68,.86])
  historicSash(G,e,w*f,grade+.76,.10,1.05,1.39,2,2,trim,glass);
 const gable=w*.21,span=Math.min(w*.42,3.94);
 historicRoof(G,e,gable-span/2,gable+span/2,1.0,-2.01,eave-.42,
  b.roof-.18,0,[roofColor,roofColor,stone]);
 midrisePart(G,e,gable,grade+.03,.10,1.45,2.18,.16,'#4e5148');
 // The small rear tower rises above the hillside elevation.
 const tower=[[-724.8,-613.8],[-719.2,-613.4],[-719.6,-608.4],[-725.2,-608.8]];
 const top=b.roof+.44;
 const towerEdges=edgesOf(tower,(x,z)=>insideP(tower,x,z));
 for(const edge of towerEdges){
  strip(G,edge,eave-.08,top,1,'dosRiosStone',stone,0,()=>0,0);
  historicSash(G,edge,edge.L/2,eave+.18,.11,1.04,1.29,2,2,trim,glass);
 }
 surveyedRoof(G,tower,towerEdges[0],top,b.roof+1.39,'hip',roofColor);
 return true;
}

function maverickMillerApartments(b,s){
 const G=gOf(GA,b.cx,b.cz),edges=edgesOf(b.poly,(x,z)=>insideP(b.poly,x,z));
 const west=s.k==='maverickWest',eave=b.roof-1.62,level2=eave-2.61,level1=level2-2.87;
 const brick='#b9b4a4',metal='#6e6d69',roofColor=b.roofColor||'#5e5d5a',glass='#536364',trim='#484b45';
 const front=edges.filter(e=>west?e.nz>.91:e.nx>.91).sort((a,b)=>b.L-a.L)[0];
 if(!front)return false;
 for(const e of edges){
  const base=yMinAlong(e)-.19,bays=Math.max(1,Math.round(e.L/3.35)),w=e.L/bays;
  strip(G,e,base,level2,2,'dosRiosStone',brick,0,()=>0,0);
  strip(G,e,level2,eave,1,'flat',metal,0,()=>0,0);
  midrisePart(G,e,e.L/2,level2-.05,.073,e.L,.09,.14,'#807d73');
  for(let u=.21;u<e.L;u+=.37)midrisePart(G,e,u,level2,.039,.025,eave-level2,.04,'#555753');
  if(e.L<2.2)continue;
  const gallery=west?e.nz<-.91&&e.L>12:e.nx<-.90&&e.L>11;
  for(let f=0;f<3;f++){
   const floor=level1+(f-1)*2.81;
   if(gallery&&f>0){
    midrisePart(G,e,e.L/2,floor-.14,.57,e.L,.15,1.15,'#66655d');
    midriseRail(G,e,.07,e.L-.07,floor,1.07,trim);
   }
   for(let i=0;i<bays;i++){
    const u=(i+.5)*w,[x,,z]=PT(e,u,0,.20),baseY=Y(x,z);
    if(floor+.94<baseY)continue;
    if(gallery&&f>0&&i%2===0)midrisePart(G,e,u,floor,.086,.84,2.06,.12,'#534b42');
    else historicSash(G,e,u,floor+.55,.074,Math.min(1.20,w*.60),1.25,2,2,trim,glass);
   }
  }
 }
 // Aerials show a continuous ridge and a row of cross gables along both long sides.
 surveyedRoof(G,b.poly,front,eave+.21,b.roof-.15,'side',roofColor);
 for(const e of edges){
  const aligned=Math.abs(e.nx*front.nx+e.nz*front.nz)>.90;
  if(!aligned||e.L<6.15)continue;
  const n=Math.max(1,Math.round(e.L/6.85)),w=e.L/n;
  for(let i=0;i<n;i++){
   const u=(i+.5)*w,half=w*.43;
   historicRoof(G,e,u-half,u+half,.16,-3.89,eave,b.roof,0,[roofColor,roofColor,metal]);
  }
 }
 if(west){
  // The pool terrace lies between the two buildings, below the historic house.
  const pool=[[-745.1,-629.7],[-732.0,-628.9],[-732.3,-624.1],[-745.3,-625.0]];
  const terrace=[[-746.5,-630.8],[-729.9,-629.9],[-730.7,-619.0],[-747.1,-619.8]];
  const y=Y(-738.4,-626.5)+.08;
  fillUp(G,[terrace,pool],y+.10,CO('#c9c4b4'));
  fillUp(G,[pool],y+.03,CO('#527c82'));
  for(const e of edgesOf(terrace,(x,z)=>insideP(terrace,x,z))){
   const base=yMinAlong(e)-.10;
   if(y>base+.09)strip(G,e,base,y+.09,1,'dosRiosStone',brick,0,()=>0,0);
  }
  for(const e of edgesOf(pool,(x,z)=>insideP(pool,x,z)))
   midrisePart(G,e,e.L/2,y+.08,0,e.L+.18,.13,.23,'#e3dcd0');
 }
 return true;
}

function leon2304Modular(b,s){
 const G=gOf(GA,b.cx,b.cz),edges=edgesOf(b.poly,(x,z)=>insideP(b.poly,x,z));
 const front=edges.filter(e=>e.nx>.91).sort((a,b)=>b.L-a.L)[0];
 const gallery=edges.filter(e=>e.nz<-.90).sort((a,b)=>b.L-a.L)[0];
 if(!front||!gallery)return false;
 const roof=b.roof,grade=roof-9.05,step=2.93,wall='#c5c7bd',trim='#434847',glass='#496574';
 for(const e of edges){
  strip(G,e,yMinAlong(e)-.14,roof-.15,3,'saladoLaps',wall,0,()=>0,0);
  midrisePart(G,e,e.L/2,roof-.18,.07,e.L+.07,.18,.21,'#e0dfd4');
  if(e.L<2.65)continue;
  const n=Math.max(1,Math.round(e.L/(e===front?3.6:3.95))),w=e.L/n;
  for(let f=0;f<3;f++){
   const y=grade+step*f,access=e===gallery;
   if(access&&f){
    const rail=f===1?'#b8c65a':'#3a9cad';
    midrisePart(G,e,e.L/2,y-.17,.68,e.L,.19,1.37,rail);
    midriseRail(G,e,.09,e.L-.09,y,1.32,rail);
   }
   for(let i=0;i<n;i++){
    const u=(i+.5)*w;
    if(access&&i%2===0||e===front&&f===0&&i===n-1)
     midrisePart(G,e,u,y+.08,.086,.87,2.03,.14,'#68726b');
    else historicSash(G,e,u,y+.58,.104,Math.min(w*.72,2.09),1.55,2,2,trim,glass);
   }
  }
 }
 const e=gallery,L=Math.min(e.L*.45,4.94),east=e.ux>0?e.L-.70:.70;
 const other=east+(e.ux>0?-L:L);
 for(let f=0;f<2;f++){
  const start=f?other:east,end=f?east:other,y0=grade+step*f,rail=f?'#459db1':'#a8b856';
  for(let i=0;i<14;i++){
   const u=lerp(start,end,(i+.5)/14),y=y0+i*step/14;
   midrisePart(G,e,u,y,2.03,L/14+.039,.14,1.04,rail);
   for(const d of [1.52,2.53])midrisePart(G,e,u,y+.10,d,.042,1.03,.05,rail);
  }
  midrisePart(G,e,end,y0+step-.13,1.91,.92,.18,1.19,rail);
  for(const d of [1.52,2.53])qf(G,PT(e,start,y0+1.12,d),PT(e,end,y0+step+1.12,d),
   PT(e,end,y0+step+1.18,d),PT(e,start,y0+1.18,d),[e.nx,0,e.nz],CO(rail));
 }
 fillUp(G,[b.poly],roof,CO(b.roofColor||'#c4c5be'));
 s._sign=sign(front,front.L*.54,grade+2.68,.30,s.sign.i,s.sign.c,.143);
 return true;
}

function surveyedResidentialWing(b,s){
 const G=gOf(GA,b.cx,b.cz),edges=edgesOf(b.poly,(x,z)=>insideP(b.poly,x,z));
 const {facade,wall,trim,rail,levels,rise,frontDirection}=s.wing;
 const [nx,nz]=frontDirection,front=edges.filter(e=>e.nx*nx+e.nz*nz>.86).sort((a,c)=>c.L-a.L)[0];
 if(!front)return false;
 const eave=b.roof-rise,step=s.k==='hardinRed'?2.70:2.63,grade=eave-levels*step-.16;
 const annex=s.k==='hardinAnnex',grant=s.k==='hardinGrant',hardinApts=s.k==='hardinApartments';
 const poolFacing=annex||s.k==='hardinRed',gabriel=s.k.startsWith('gabrielWest');
 let stair=null;
 for(const e of edges){
  const base=yMinAlong(e)-.19;
  const parkingSide=gabriel&&(s.k==='gabrielWestNorth'?e.nz>.90:e.nz<-.90);
  const gallery=e.L>7.0&&(parkingSide||annex&&e.nz<-.9||hardinApts&&e.nx>.88);
  const windowOnly=s.k==='hardinRed'||grant||!gallery;
  if(gallery&&(!stair||e.L>stair.L))stair=e;
  strip(G,e,base,eave,levels,facade,wall,0,()=>0,0);
  midrisePart(G,e,e.L/2,eave-.18,.11,e.L+.08,.18,.30,trim);
  if(e.L<2.4)continue;
  if(grant&&e!==front&&grade-base>1.35){
   const bays=Math.max(1,Math.round(e.L/4.1));
   for(let i=0;i<bays;i++)historicSash(G,e,(i+.5)*e.L/bays,base+.78,.087,.99,1.18,2,1,trim,'#505751');
  }
  const span=e.L/Math.max(1,Math.round(e.L/(gallery?3.37:4.14)));
  for(let f=0;f<levels;f++){
   const deck=grade+f*step;
   if(gallery&&f>0){
    const start=gabriel?Math.min(2.45,e.L*.15):.11,end=e.L-start;
    midrisePart(G,e,e.L/2,deck-.16,.60,end-start,.17,1.2,trim);
    midriseRail(G,e,start,end,deck,1.13,rail);
    for(let u=start;u<=end;u+=span)
     midrisePart(G,e,u,deck-step+.04,1.13,.072,step+.05,.091,rail);
   }
   for(let i=0;i<Math.round(e.L/span);i++){
    const u=(i+.5)*span,y=deck+.65;
    if(y+1.44>eave-.15||y+.74<base)continue;
    if(grant&&e===front&&Math.abs(u-e.L*.49)<1.9)continue;
    if(!windowOnly&&i%2===0)
     midrisePart(G,e,u,Math.max(base,deck+.04),.083,.87,1.92,.126,annex?'#325d64':'#c6c1a9');
    else historicSash(G,e,u,y,.088,Math.min(gabriel?1.86:1.59,span*.65),1.28,2,poolFacing?2:1,trim,'#4c5c5d');
   }
  }
 }
 if(rise>.35)surveyedRoof(G,b.poly,front,eave,b.roof,'hip',b.roofColor);
 else fillUp(G,[b.poly,...b.holes],b.roof,CO(b.roofColor));
 if(stair){
  const u0=Math.min(stair.L*.21,2.47),length=Math.min(4.18,stair.L*.56),d=1.37;
  for(let i=0;i<14;i++){
   const u=u0+length*(i+.5)/14,y=grade+i*step/14;
   midrisePart(G,stair,u,y,d,length/14+.030,.114,.88,rail);
   for(const side of [d-.42,d+.42])midrisePart(G,stair,u,y+.11,side,.036,.80,.046,rail);
  }
  midrisePart(G,stair,u0+length,grade+step-.122,1.04,.90,.15,1.32,rail);
 }
 if(grant){
  const e=front,u=e.L*.49,y=eave+.64;
  midrisePart(G,e,u,yMinAlong(e)-.15,.22,Math.min(3.71,e.L*.25),y-yMinAlong(e)+.15,.42,'#b69a62');
  midrisePart(G,e,u,y-.13,.22,Math.min(3.82,e.L*.26),.15,.52,'#bfb196');
  s._sign=sign(e,u,eave-.42,.27,s.sign.i,s.sign.c,.46);
 }
 if(annex){
  const deck=[[-492.2,30.2],[-481.4,30.9],[-481.5,43.5],[-492.8,42.7]];
  const pool=[[-490.1,32.3],[-484.1,32.7],[-484.4,39.5],[-490.6,39.1]];
  const y=Y(-487.4,35.8)+.04;
  fillUp(G,[deck,pool],y+.10,CO('#b58d75'));
  fillUp(G,[pool],y+.035,CO('#4b929b'));
  for(const e of edgesOf(pool,(x,z)=>insideP(pool,x,z)))
   midrisePart(G,e,e.L/2,y+.09,0,e.L+.14,.14,.24,'#d8c2a9');
 }
 return true;
}

function openGardenPavilion(b,rise){
 const G=gOf(GA,b.cx,b.cz),eave=b.roof-rise,underside=eave-.15;
 const peak=[b.cx,b.roof,b.cz],trim=CO(b.col),roof=CO(b.roofColor);
 fillUp(G,[b.poly],underside,trim,[0,-1,0]);
 for(const edge of edgesOf(b.poly,(x,z)=>insideP(b.poly,x,z))){
  const run=(edge.mx-b.cx)*edge.nx+(edge.mz-b.cz)*edge.nz;
  const length=Math.hypot(rise,run);
  const normal=[edge.nx*rise/length,run/length,edge.nz*rise/length];
  tf(G,PT(edge,0,eave,0),PT(edge,edge.L,eave,0),peak,normal,roof);
  midrisePart(G,edge,edge.L/2,underside,0,edge.L,.15,.07,b.col);
 }
 for(const [x,z] of b.openRoofPosts){
  const grade=Y(x,z),width=2*OPEN_ROOF_POST_HALF;
  box(G,x,grade,z,width,underside-grade,width,trim);
 }
 return true;
}

function openParkingCanopy(b){
 const G=gOf(GA,b.cx,b.cz),roof=b.roof,underside=roof-.23;
 const chi=b.name.startsWith('Chi Omega'),trim=chi?'#696962':'#a7a49c',post=chi?'#595956':'#87867e';
 if(b.name==='Delta Delta Delta Parking Canopy'){
  const edges=edgesOf(b.poly,(x,z)=>insideP(b.poly,x,z));
  const north=edges.find(e=>e.nz<-.92&&e.L>50);
  if(!north)return false;
  const rise=.065;
  const at=(x,z)=>roof+rise*((x-north.ax)*north.nx+(z-north.az)*north.nz);
  const ring=b.poly.map(([x,z])=>[x,at(x,z),z]);
  qf(G,...ring,UP,CO(b.roofColor));
  const lower=ring.map(([x,y,z])=>[x,y-.17,z]);
  qf(G,...lower,[0,-1,0],CO('#888a83'));
  for(const e of edges){
   const a=PT(e,0,at(e.ax,e.az),0),c=PT(e,e.L,at(e.ax+e.ux*e.L,e.az+e.uz*e.L),0);
   qf(G,a,c,[c[0],c[1]-.17,c[2]],[a[0],a[1]-.17,a[2]],[e.nx,0,e.nz],CO('#aaa9a0'));
  }
  // Paint the seams in the visible metal deck without closing the parking bays.
  for(let u=.24;u<north.L-.12;u+=.43){
   const A=PT(north,u,roof+.014,-.035),B=PT(north,u+.034,roof+.014,-.035);
   const g=PT(north,u,roof,-5.19),h=PT(north,u+.034,roof,-5.19);
   if(insideP(b.poly,g[0],g[2])&&insideP(b.poly,h[0],h[2])){
    g[1]=at(g[0],g[2])+.014;h[1]=at(h[0],h[2])+.014;
    qf(G,A,B,h,g,UP,CO('#969991'));
   }
  }
  for(const [x,z] of b.openRoofPosts)
   box(G,x,Y(x,z),z,2*OPEN_ROOF_POST_HALF,at(x,z)-.17-Y(x,z),2*OPEN_ROOF_POST_HALF,CO(post));
  return true;
 }
 if(/^(Nob Hill|606 West 28th|281[24] San Pedro)/.test(b.name)){
  const minZ=Math.min(...b.poly.map(p=>p[1])),maxZ=Math.max(...b.poly.map(p=>p[1]));
  const north=b.poly.filter(p=>p[1]<b.cz),south=b.poly.filter(p=>p[1]>=b.cz);
  const height=points=>Math.max(...points.map(p=>Y(...p)))+2.62;
  const y0=height(north),y1=height(south);
  const at=z=>lerp(y0,y1,(z-minZ)/(maxZ-minZ));
  const face=(ring,lift)=>ring.map(([x,z])=>[x,at(z)+lift,z]);
  qf(G,...face(b.poly,0),UP,CO(b.roofColor));
  qf(G,...face(b.poly,-.20),[0,-1,0],CO('#74736c'));
  for(const e of edgesOf(b.poly,(x,z)=>insideP(b.poly,x,z))){
   const a=PT(e,0,at(e.az),0),c=PT(e,e.L,at(e.az+e.uz*e.L),0);
   qf(G,a,c,[c[0],c[1]-.20,c[2]],[a[0],a[1]-.20,a[2]],[e.nx,0,e.nz],CO(trim));
  }
  for(const [x,z] of b.openRoofPosts){
   const y=Y(x,z),width=2*OPEN_ROOF_POST_HALF;
   box(G,x,y,z,width,at(z)-.20-y,width,CO(post));
  }
  return true;
 }
 fillUp(G,[b.poly],roof,CO(b.roofColor));
 fillUp(G,[b.poly],underside,CO('#767470'),[0,-1,0]);
 for(const e of edgesOf(b.poly,(x,z)=>insideP(b.poly,x,z)))
  midrisePart(G,e,e.L/2,underside,0,e.L,.23,.085,trim);
 for(const [x,z] of b.openRoofPosts){
  const y=Y(x,z);
  const width=2*OPEN_ROOF_POST_HALF;
  box(G,x,y,z,width,underside-y,width,CO(post));
 }
 return true;
}

function robbinsBoardwalkPair(b,s){
 const duplex=s.k==='robbins1903',G=gOf(GA,b.cx,b.cz);
 const edges=edgesOf(b.poly,(x,z)=>insideP(b.poly,x,z));
 const longest=filter=>edges.filter(filter).sort((a,c)=>c.L-a.L)[0];
 const front=duplex?longest(e=>e.nz<-.8&&e.mx>-922):longest(e=>e.nx<-.9);
 const stairs=duplex?longest(e=>e.nz<-.8&&e.mx>-929&&e.mx<-922):front;
 if(!front||!stairs)return false;
 const wall=duplex?'#7d813c':'#cfbea4',shadow=duplex?'#656760':'#6a5d51';
 const lime='#93ac34',trim=duplex?'#e5e1cd':'#c6b79f',rail=duplex?'#adada3':'#3d413f';
 const start=duplex?.22:front.L*.56,end=duplex?stairs.L-.30:stairs.L-.58;
 const [gx,,gz]=PT(stairs,(start+end)/2,0,.4),grade=Y(gx,gz)+.05;
 const eave=grade+9.70,top=b.roof;

 const roofs=duplex?[
  [[-913.92,225.25],[-912.86,211.72],[-920.36,211.13],[-920.65,214.84],[-920.16,214.87],
   [-920.34,217.13],[-922.45,216.96],[-922.96,224.74],[-920.76,224.92],[-920.74,224.71]],
  [[-922.45,216.96],[-928.62,216.48],[-928.85,219.38],[-932.45,219.10],[-932.52,219.95],
   [-934.30,219.81],[-934.61,223.83],[-922.96,224.74]],
 ]:[
  [[-952.46,202.70],[-953.71,216.26],[-940.60,217.47],[-940.50,216.45],[-936.49,216.82],
   [-936.37,215.43],[-933.63,215.68],[-933.38,212.96],[-931.32,213.15],[-931.13,211.08],
   [-926.87,211.47],[-926.28,205.11]],
  [[-920.31,203.75],[-919.65,196.58],[-951.63,193.63],[-952.46,202.70],[-926.28,205.11],[-926.11,203.22]],
 ];
 const roofY=(x,z)=>duplex?
  lerp(eave+.40,top,clamp((-x-914)*.125,0,1)):
  lerp(top,eave+1.15,clamp((z-202.7-(x+952.46)*.092)/13.56,0,1));
 const cladding=duplex?'saladoLaps':'dosRiosStone';
 for(const e of edges){
  const floor=yMinAlong(e)-.15,porch=e===stairs;
  const u0=porch?start:0,u1=porch?end:0;
  const sections=porch?[[0,u0,0,wall],[u0,u1,-1.65,shadow],[u1,e.L,0,wall]]:[[0,e.L,0,e===front&&duplex?lime:wall]];
  for(const [a,c,depth,color] of sections){
   const width=c-a;
   if(width<.12)continue;
   const [x,,z]=PT(e,a,0,0),wallEdge={...e,ax:x,az:z,L:width};
   const wallTop=porch&&depth?eave+.59:eave;
   strip(G,wallEdge,floor,wallTop,3,depth?'saladoLaps':cladding,color,0,()=>0,depth);
   if(depth||width<1.5)continue;
   const bays=Math.max(1,Math.round(width/3.0)),span=width/bays;
   for(let j=0;j<bays;j++){
    const u=a+(j+.5)*span;
    for(const y of [grade+3.69,grade+6.77])
     historicSash(G,e,u,y,.078,Math.min(1.53,span*.59),1.36,2,1,trim,'#657575');
    if(e!==front)historicSash(G,e,u,grade+.91,.081,Math.min(1.29,span*.54),1.15,2,1,trim,'#606d6d');
   }
  }
 }
 for(const [i,ring] of roofs.entries()){
  const height=i?()=>eave+.40:roofY;
  const color=CO(i?'#545455':'#4e4c50');
  const vector=ring.map(([x,z])=>new T.Vector2(x,z));
  const point=([x,z])=>[x,height(x,z),z];
  for(const tri of T.ShapeUtils.triangulateShape(vector,[]))
   tf(G,...tri.map(j=>point(ring[j])),UP,color);
  for(const e of edgesOf(ring,(x,z)=>insideP(ring,x,z))){
   const a=point([e.ax,e.az]),c=point([e.ax+e.ux*e.L,e.az+e.uz*e.L]);
   const normal=[e.nx,0,e.nz];
   qf(G,[a[0],eave-.01,a[2]],[c[0],eave-.01,c[2]],c,a,normal,CO(duplex?shadow:wall));
   qf(G,[a[0],a[1]-.16,a[2]],[c[0],c[1]-.16,c[2]],c,a,normal,CO(trim));
  }
 }

 const P=(u,y,d,w,h,t,c)=>midrisePart(G,stairs,u,y,d,w,h,t,c);
 const L=end-start,span=L-.66,center=(start+end)/2;
 for(const u of [start+.14,end-.14])P(u,grade-.06,.28,.34,9.68,.38,duplex?trim:wall);
 // Three switchback flights and upper landings sit in the open stair bay.
 for(let floor=0;floor<3;floor++){
  const y=grade+floor*3.05,d=floor%2===0?.55:-.53,n=15,rise=3.05;
  for(let i=0;i<n;i++){
   const t=(i+.5)/n,u=start+.33+span*(floor%2===0?t:1-t);
   P(u,y+rise*i/n,d,span/n+.04,.125,1.02,duplex?'#a7a69a':'#575955');
   P(u,y+rise*i/n+.12,d+.48,.032,.84,.037,rail);
  }
  for(const side of [-1,1]){
   const a=PT(stairs,start+.32,y+1.02+(floor%2?rise:0),d+side*.49);
   const c=PT(stairs,end-.32,y+1.02+(floor%2?0:rise),d+side*.49);
   const angle=Math.atan2(stairs.uz,stairs.ux);
   const A=PT(stairs,start+.32,a[1]-.052,d+side*.49);
   const C=PT(stairs,end-.32,c[1]-.052,d+side*.49);
   qf(G,A,C,c,a,[Math.sin(angle)*side,0,-Math.cos(angle)*side],CO(rail));
   const A2=PT(stairs,start+.32,a[1],d+side*.49+.035);
   const C2=PT(stairs,end-.32,c[1],d+side*.49+.035);
   qf(G,a,c,C2,A2,UP,CO(rail));
  }
  P(center,y+rise-.14,-1.26,L,.17,.66,duplex?trim:'#777469');
  P(floor%2?start+.41:end-.41,y+rise-.16,.08,.82,.17,1.93,duplex?trim:'#777469');
 }
 P(center,eave-.31,-.42,L+.27,.16,2.38,trim);

 if(duplex){
  for(const t of [.19,.50,.81])historicSash(G,front,front.L*t,grade+1.24,.096,.91,.89,1,1,trim,'#657373');
  const [x,y,z]=PT(front,front.L*.86,grade+7.03,.095);
  const tex=canvas(80,220,(g,w,h)=>{
   g.clearRect(0,0,w,h);g.fillStyle='#eee9d4';g.font='bold 40px Arial';g.textAlign='center';
   '1903'.split('').forEach((n,i)=>g.fillText(n,w/2,44+i*47));
  });
  const sign=new T.Mesh(new T.PlaneGeometry(.56,1.54),new T.MeshLambertMaterial({map:tex,transparent:true,depthWrite:false}));
  sign.position.set(x,y,z);sign.lookAt(x+front.nx,y,z+front.nz);scene.add(sign);
 }else{
  const u=start*.48,gate=start*.80,door=2.48;
  midrisePart(G,front,u,grade+.065,.088,gate,door,.19,'#383939');
  midrisePart(G,front,u,grade+door+.08,.14,gate+.27,.20,.25,'#4b4b45');
  const n=Math.ceil(gate/.22);
  for(let i=0;i<=n;i++)midrisePart(G,front,u+gate*(i/n-.5),grade+.075,.22,.033,door-.05,.039,'#222727');
  for(const y of [.07,1.18,2.38])midrisePart(G,front,u,grade+y,.24,gate,.05,.044,'#262c2b');
 }
 return true;
}

function rioGrandeHalf(b){
 const G=gOf(GA,b.cx,b.cz),edges=edgesOf(b.poly,(x,z)=>insideP(b.poly,x,z));
 const west=edges.find(e=>e.nx<-.9&&e.L>7);
 const court=edges.find(e=>e.nz>.93&&e.L>7);
 if(!west||!court)return false;
 const grade=Y(...b.entrance),deck=grade+2.75,eave=b.roof-1.32;
 const trim='#637c73',door='#41645d',stone='#ba9c77';
 for(const e of edges){
  strip(G,e,yMinAlong(e)-.20,grade+.12,1,'flat','#a19581',0,undefined,0);
  strip(G,e,grade+.12,eave,2,'saladoLaps',b.col,0,undefined,0);
  midrisePart(G,e,e.L*.5,eave-.14,.15,e.L+.20,.20,.48,'#626557');
  if(e.L<2.9)continue;
  const bays=Math.max(1,Math.round(e.L/3.38)),w=e.L/bays;
  for(let i=0;i<bays;i++)for(const y of [grade+.96,deck+.72])
   historicSash(G,e,(i+.53)*w,y,.063,Math.min(w*.60,1.34),1.38,2,2,'#546762','#485652');
 }
 surveyedRoof(G,b.poly,west,eave,b.roof,'side',b.roofColor,b.col);
 const end=court.L-.22,start=.24,depth=1.48,width=end-start;
 const part=(u,y,d,w,h,p,c)=>midrisePart(G,court,u,y,d,w,h,p,c);
 part((start+end)/2,deck-.18,.70,width,.18,1.51,'#706b60');
 for(const at of [start+.14,start+width*.58,end-.16]){
  part(at,grade-.12,1.18,.34,eave-grade,.38,stone);
  for(let y=grade+.2,r=0;y<eave-.1;y+=.21,r++)
   part(at,y,1.38,.26,.024,.035,r%2?'#b7a588':'#e4cdad');
 }
 const leaves=court.L>9?[.29,.72]:[.35,.76];
 for(const f of leaves){
  part(court.L*f,grade+.06,.12,.82,2.04,.19,door);
  part(court.L*f,deck+.04,.12,.82,2.04,.19,door);
 }
 const landing=start+width*.42;
 midriseRail(G,court,start,landing-.38,deck,depth-.06,trim);
 midriseRail(G,court,landing+.73,end,deck,depth-.06,trim);
 // Run the outdoor stair parallel to the porch on the photographed south elevation.
 const from=Math.max(start,landing-3.0),run=landing+.43-from;
 for(let i=0;i<16;i++){
  const u=from+run*(i+.5)/16,y=grade+.12+(deck-grade-.12)*i/16;
  part(u,y,1.96,run/16+.045,.15,1.02,'#787065');
  for(const d of [1.49,2.43])part(u,y+.12,d,.048,.93,.057,trim);
 }
 for(const d of [1.49,2.43]){
  const a=PT(court,from,grade+1.12,d),c=PT(court,landing+.43,deck+1.0,d);
  qf(G,a,c,[c[0],c[1]-.07,c[2]],[a[0],a[1]-.07,a[2]],[court.nx,0,court.nz],CO(trim));
 }
 return true;
}

function boardwalkLeon(b,s){
 const G=gOf(GA,b.cx,b.cz),edges=edgesOf(b.poly,(x,z)=>insideP(b.poly,x,z));
 const front=edges.filter(e=>e.nx<-.92).sort((a,c)=>c.L-a.L)[0];
 if(!front)return false;
 const [x,,z]=PT(front,front.L*.49,0,.65),grade=Y(x,z),deck=grade+2.86;
 const cap=b.roof-2.13,cladding='#d4c092',trim='#427677',wall='#a69983';
 const u=front.L*.49,w=Math.min(6.06,front.L*.62),left=u-w/2,right=u+w/2;
 const [garageX,,garageZ]=PT(front,u,0,-.6),openingFloor=Y(garageX,garageZ);

 for(const e of edges){
  const y=yMinAlong(e)-.22;
  if(e===front){
   towerStorey(G,e,0,left,y,deck-.10,'dosRiosStone',wall,0);
   towerStorey(G,e,right,e.L,y,deck-.10,'dosRiosStone',wall,0);
   towerStorey(G,e,left,right,y,deck-.10,'flat','#403f36',-6.8);
  }else strip(G,e,y,deck-.10,1,'dosRiosStone',wall,0,()=>0,0);
  strip(G,e,deck-.10,cap,2,'saladoLaps',cladding,0,()=>0,0);
  midrisePart(G,e,e.L/2,cap-.16,.086,e.L+.10,.16,.28,trim);
  if(e.L<2.5)continue;
  const n=Math.max(2,Math.round(e.L/3.36)),w=e.L/n;
  for(let f=0;f<2;f++)for(let i=0;i<n;i++){
   const u=(i+.5)*w;
   if(e===front&&f===0&&i===0)midrisePart(G,e,u,deck+.06,.096,.84,2.05,.14,'#526960');
   else historicSash(G,e,u,deck+.58+f*2.55,.091,Math.min(1.39,w*.66),1.42,2,2,trim,'#4d6262');
  }
 }
 surveyedRoof(G,b.poly,front,cap,b.roof,'front',b.roofColor||'#5b5453',cladding);
 const e=front;
 midrisePart(G,e,u,deck-.24,.21,w+.30,.13,.16,'#dab742');
 midrisePart(G,e,u,openingFloor-.07,-3.35,w,.10,7.14,'#77736b');
 midrisePart(G,e,u,deck-.18,-3.35,w,.14,7.14,'#806e55');
 for(const d of [-3.0,-5.5])for(const edge of [left+.17,right-.17])
  midrisePart(G,e,edge,openingFloor,d,.24,deck-openingFloor,.28,wall);
 for(const d of [.70,1.76])
  midrisePart(G,e,u,grade+.025,d,w*.65,.074,.18,'#383831');
 for(const a of [-w*.49,w*.49])midrisePart(G,e,u+a,grade,.15,.14,2.63,.20,'#969587');
 midrisePart(G,e,e.L/2,deck-.19,.67,e.L-.15,.18,1.38,'#7e7568');
 midriseRail(G,e,.10,e.L-.09,deck,1.28,trim);
 const south=e.uz>0?e.L-.34:.34,run=Math.min(3.1,e.L*.32),north=south+Math.sign(e.L/2-south)*run;
 for(let i=0;i<13;i++){
  const u=lerp(south,north,(i+.5)/13),y=grade+(deck-grade)*i/13;
  midrisePart(G,e,u,y,1.77,run/13+.04,.15,.94,'#68685c');
  for(const d of [1.36,2.17])midrisePart(G,e,u,y+.12,d,.04,.95,.06,trim);
 }
 const signAt=e.L*.24,signY=grade-.13;
 midrisePart(G,e,signAt,signY,2.44,2.60,1.12,.22,'#987356');
 midrisePart(G,e,signAt,signY+.18,2.56,2.37,.79,.033,'#e3d5b5');
 s._sign=sign(e,signAt,signY+.63,.22,s.sign.i,s.sign.c,2.59);
 return true;
}

function parksideResidence(b,unit){
 const G=gOf(GA,b.cx,b.cz),ring=b.poly,edges=edgesOf(ring,(x,z)=>insideP(ring,x,z));
 const street=edges.filter(e=>e.nz>.78).sort((a,c)=>c.L-a.L)[0];
 if(!street)return false;
 const base=b.mid,level=base+2.68,roof=b.roof;
 const dark='#454741',wood='#78624c',glass='#53686a',wall=b.col;
 for(const e of edges){
  const grade=yMinAlong(e)-.23,front=e===street;
  const lower=front?(unit===2?-.60:-1.46):0;
  strip(G,e,grade,level,1,'flat',unit===2?dark:'#a59d90',0,undefined,lower);
  strip(G,e,level,roof,2,'flat',wall,0,undefined,0);
  if(e.L>2.7&&e.nz>.7){
   const h=Math.min(2.31,roof-level-1.0),w=Math.min(e.L*.76,7.8),u=e.L*(unit===2?.47:.52);
   historicSash(G,e,u,level+.63,.07,w,h,Math.min(5,Math.ceil(w/1.06)),1,dark,glass);
   if(front){
    midrisePart(G,e,e.L/2,level-.18,-.73,e.L,.18,1.45,'#d7d1c5');
    const column=e.L*.19;
    midrisePart(G,e,column,grade,.02,.13,level-grade,.15,dark);
    const screenStart=e.L*.68,screenEnd=e.L*.93;
    for(let u=screenStart;u<screenEnd;u+=.12)
     midrisePart(G,e,u,level+.61,.165,.053,h+.10,.14,wood);
   }
  }else if(e.L>4.0&&e.nx>.7){
   historicSash(G,e,e.L*.62,level+.87,.068,1.23,2.23,1,1,dark,glass);
   if(unit===2)for(let u=.16;u<e.L-.12;u+=.39)
    midrisePart(G,e,u,level+.06,.068,.049,roof-level-.13,.045,'#565850');
  }
 }
 fillUp(G,[ring],roof,CO(b.roofColor));
 for(const e of edges){
  midrisePart(G,e,e.L*.5,roof-.15,.05,e.L+.08,.31,.13,wall);
  if(e.L<4||e.nz<.78)continue;
  midriseRail(G,e,.17,e.L-.17,roof+.13,-.16,wood);
  for(const u of [e.L*.18,e.L*.79])
   midrisePart(G,e,u,roof+.045,-.62,Math.min(1.66,e.L*.24),.52,.88,wood);
 }
 return true;
}

function waltersOffice(b,s){
 const G=gOf(GA,b.cx,b.cz),edges=edgesOf(b.poly,(x,z)=>insideP(b.poly,x,z));
 const fronts=edges.filter(e=>e.nz>.89&&e.L>4);
 const door=fronts.sort((a,c)=>c.mx-a.mx)[0];
 if(!door)return false;
 const roof=b.roof,entryGrade=Y(door.mx,door.mz);
 const trim='#72868b',glass='#414d4d';
 for(const e of edges){
  const base=yMinAlong(e)-.19;
  strip(G,e,base,roof,1,'flat',b.col,0,undefined,0);
  midrisePart(G,e,e.L*.5,roof-.37,.14,e.L+.11,.32,.36,'#babdbc');
  if(e.L<3)continue;
  if(e===door){
   historicSash(G,e,e.L*.46,entryGrade+.025,.07,2.5,2.47,2,1,'#929a95',glass);
   midrisePart(G,e,e.L*.46,entryGrade-.13,.42,3.2,.15,1.58,'#a6a39a');
  }else if(fronts.includes(e)){
   historicSash(G,e,e.L*.53,base+.62,.046,e.L*.74,2.17,5,1,trim,glass);
   for(const f of [.17,.47,.79]){
    const width=.94,u=e.L*f;
    for(let i=0;i<8;i++)midrisePart(G,e,u-width/2+i*.128,base,.42,.042,roof-base-.52,.094,trim);
    for(let y=base+.34;y<roof-.52;y+=.29)
     midrisePart(G,e,u,y,.42,width,.045,.09,trim);
   }
  }else if(e.L>7)historicSash(G,e,e.L*.54,base+.95,.055,e.L*.63,1.63,4,1,trim,glass);
 }
 fillUp(G,[b.poly],roof,CO(b.roofColor));
 const u=door.L*.46,n=18,r=1.46,y=entryGrade+1.7;
 for(let i=0;i<n;i++){
  const a=i*Math.PI/n,c=(i+1)*Math.PI/n;
  const at=(t,d,radius=r)=>PT(door,u+Math.cos(t)*radius,y+Math.sin(t)*radius,d);
  qf(G,at(a,1.30),at(c,1.30),at(c,1.30,r-.15),at(a,1.30,r-.15),[door.nx,0,door.nz],CO(trim));
  qf(G,at(a,.21),at(c,.21),at(c,1.30),at(a,1.30),[Math.cos((a+c)/2)*door.ux,Math.sin((a+c)/2),Math.cos((a+c)/2)*door.uz],CO(trim));
 }
 for(const edge of [u-r,u+r])midrisePart(G,door,edge,entryGrade,.74,.16,1.76,1.16,trim);
 s._sign=sign(door,door.L*.8,entryGrade+2.16,.22,s.sign.i,s.sign.c,.18);
 return true;
}

function build(b,s){
 if(s.lamar)return northLamarFrontage(b,s);
 if(s.parkside)return parksideResidence(b,s.parkside);
 if(s.k==='waltersOffice')return waltersOffice(b,s);
 if(s.k==='openParkingCanopy')return openParkingCanopy(b);
 if(s.pavilion)return openGardenPavilion(b,s.pavilion.rise);
 if(s.k==='boardwalkLeon')return boardwalkLeon(b,s);
 if(s.k==='rioGrandeHalf')return rioGrandeHalf(b);
 if(s.wing)return surveyedResidentialWing(b,s);
 if(s.k==='maverickHouse')return maverickMillerHouse(b);
 if(s.k==='maverickWest'||s.k==='maverickEast')return maverickMillerApartments(b,s);
 if(s.k==='leon2304Modular')return leon2304Modular(b,s);
 if(s.facade)return surveyedWestCampusSmallSites(b,s);
 if(s.k==='lamarSeniorActivityCenter')return lamarSeniorActivityCenter(b,s);
 if(s.k==='palladian'||s.k==='west22Half905'||s.k==='leon2220')return surveyedLowRiseApartments(b,s);
 if(s.k==="phiKappaPsiCourtDeck")return phiKappaPsiCourtDeck(b);
 if(s.k==='condos2207'||s.k==='georgianCondos')return westCampusCourtyardCondos(b,s);
 if(s.k==='phiKappaPsiEast')return phiKappaPsiEastWing(b);
 if(s.k==='ranchoRioTrailer')return ranchoRioTrailer(b);
 if(s.k==='neillCochranMuseum')return neillCochranMuseum(b);
 if(s.museumOutbuilding!==undefined)return neillCochranOutbuilding(b,s.museumOutbuilding);
 if(s.k==='pearl2800'||s.k==='pedro2816')return pearlSanPedroApartments(b,s);
 if(s.k==='westCampusCottages')return westCampusCottages(b);
 if(s.k==='west22Cottages')return west22Cottages(b);
 if(s.k==='wynnWood')return wynnWood(b,s);
 if(s.k==='west21GarageApartments')return west21GarageApartments(b);
 if(s.k==='preservationWest')return preservationWest(b);
 if(s.k==='historicWest23')return historicWest23(b);
 if(s.k==='pearl2810Rear')return pearl2810Rear(b);
 if(s.yard){
  const built=pearlAccessory(b,s.yard);
  if(built&&s.k==='rear508343'){
   const pool=[[-510.04,-850.96],[-499.0,-850.18],[-499.51,-845.48],[-510.04,-846.26]];
   const G=gOf(GA,b.cx,b.cz);
   const waterY=Y(...pool[0])+.11;
   fillUp(G,[pool],waterY,CO('#469bb0'));
   for(const edge of edgesOf(pool,(x,z)=>insideP(pool,x,z)))
    midrisePart(G,edge,edge.L/2,waterY-.025,.065,edge.L+.12,.07,.17,'#bfb8a6');
  }
  return built;
 }
 if(s.k==='pedroCottageC')return pedroCottageC(b,s);
 if(s.k==='gabriel2819')return gabriel2819(b,s);
 if(s.k==='sanPedroPlexes')return sanPedroPlexes(b);
 if(s.k==='west28RearApartment')return west28RearApartment(b);
 if(s.k==='sanPedro2833')return sanPedro2833(b);
 if(s.k==='leon2410'||s.k==='leon2417'||s.k==='leon2500'||s.k.startsWith('west25Companion'))return leon25StreetCorner(b,s);
 if(s.k==='sanGabrielPlace')return sanGabrielPlace(b);
 if(s.k==='escalaNorth'||s.k==='escalaSouth'||s.k==='escalaPoolHouse')return escalaAtSanGabriel(b,s);
 if(s.k==='kappaSigmaLodge')return kappaSigmaLodge(b,s);
 if(s.k==='sigmaChiDormitory')return sigmaChiDormitory(b);
 if(s.k==='sigmaChiHouse')return sigmaChiHouse(b,s);
 if(s.k==='longviewTerrace')return longviewTerrace(b,s);
 if(s.k==='preservationSquare')return preservationSquare(b);
 if(s.k==='coop21')return coop21Buildings(b);
 if(s.k==='westMlkGarage')return westMlkGarage(b);
 if(s.k==='lamar1901')return lamar1901(b);
 if(s.k==='caswellClubhouse'||s.k==='caswellCanopy')return caswellTennisClubhouse(b,s.k==='caswellCanopy');
 if(s.k==='rio2826Main'||s.k==='rio2826Rear')return rioGrandeCorner2826(b,s);
 if(s.k==='rio2809'||s.k==='elmsNueces')return upperRioFlats(b,s);
 if(s.k==='pearl2509'||s.k==='stCharlesLeon')return pearlAndLeonLowRise(b,s);
 if(s.k==='west26Courtyard')return west26Courtyard(b,s);
 if(s.k==='sanPedro2710')return sanPedro2710(b);
 if(s.k==='parksAnnexB')return parksAnnexB(b);
 if(s.k==='nineHundredGarage'||s.k==='nineHundredApartments')return nineHundredComplex(b,s);
 if(s.k==='sanRemo'||s.k==='sanGabriel2217'||s.k==='sanAntonio2008')return centralWestCampusFlats(b,s);
 if(s.k==='lowerDragRetail')return lowerDragRetail(b);
 if(s.k==='west23Congregational')return west23Congregational(b);
 if(s.k==='david1902Rear')return davidRearHouse(b,s);
 if(s.k==='cliffDuplex')return cliffStreetDuplex(b);
 if(s.k==='cranfillHouse'||s.k==='cliff1911')return cliffModernHouses(b,s);
 if(s.k==='sanGabriel2846')return sanGabriel2846(b);
 if(s.house)return surveyedHouseFront(b,s);
 if(s.k.startsWith('sanGabriel'))return southSanGabrielApartments(b,s);
 if(s.k==='grahamCondos'||s.k==='sabinalCondos')return grahamCondos(b,s);
 if(s.icc)return iccResidence(b,s);
 if(s.k==='tejasClub'||s.k==='houseOfCommons')return rioGrandeHouses(b,s);
 if(s.k==='littlefieldApartments')return littlefieldApartments(b,s);
 if(s.k==='hotelEllaHouse')return hotelEllaHouse(b);
 if(s.k==='hotelEllaWing'||s.k==='hotelEllaBallroom')return hotelEllaAddition(b,s);
 if(s.k==='West Ridge Condominiums')return westRidgeCondos(b,s);
 if(s.k==='Stoneleigh Condominiums')return stoneleighCondos(b,s);
 if(s.k==='Park Terrace')return parkTerrace(b,s);
 if(s.k==='IC2 Institute')return ic2Institute(b,s);
 if(s.k==='ruth22'||s.k==='avon22'||s.k==='savannah22'||s.k==='landmark22')return rebuildWest22Housing(b,s);
 if(s.k==='west22Duplex'||s.k==='west22Hornsby'||s.k==='west22Rear')return west22PearlHouses(b,s);
 if(s.k==='nuecesMosque'||s.k==='nueces1906')return nuecesMosqueHouses(b,s);
 if(s.k==='gerhardSchoch')return gerhardSchochHouse(b);
 if(s.k==='superCoop')return superCoop(b,s);
 if(s.k==='vanderbilt')return vanderbiltCondos(b,s);
 if(s.k==='overlook')return overlookCondos(b);
 if(s.k==='saladoCornerDuplex')return saladoCornerDuplex(b,s);
 if(s.k==='saladoDetachedCarport')return saladoDetachedCarport(b);
 if(s.k==='casaSalado'||s.k==='bigSalado'||s.k==='littleSalado'||s.k==='saladoPlace')return saladoApartmentBlock(b,s);
 if(s.k==='piazzaNavona')return piazzaNavona(b,s);
 if(s.k==='ubcSanctuary'||s.k==='ubcEducation')return universityBaptist(b,s);
 if(s.k==='parkPlace')return parkPlaceApartments(b,s);
 if(s.k==='frenchHouse'||s.k==='twelveOaks'||s.k==='robbins1919'||s.k==='boardwalk1909')return robbinsAndWest21(b,s);
 if(s.k==='robbins1903'||s.k==='robbins1905')return robbinsBoardwalkPair(b,s);
 if(s.k==='buenaVista'||s.k==='hardinMain'||s.k==='robbinsPlace'||s.k==='robbins1904')return southCampusCondos(b,s);
 if(s.k==='financeCommission'||s.k==='texasHillel'||s.k==='kxan')return westCampusCivic(b,s);
 if(s.k==='skyloft')return skyloftTower(b,s);
 if(s.k==='torre')return torreTower(b,s);
 if(s.k==='villasrio')return villasRioTower(b,s);
 if(s.k==='rise')return riseTower(b,s);
 if(s.k==='chiOmega'||s.k==='ely'||s.k==='sandpiper')return rioProperties(b,s);
 if(s.rioFront)return rioApartmentFront(b,s);
 if(s.aptFront)return sanPedroApartments(b,s);
 if(s.k==='texanPearl'||s.k==='vintage')return pearlAndVintage(b,s);
 if(s.k==='saePearl'||s.k==='saeRear')return pearlSae(b,s);
 if(s.gabriel)return gabrielCourts(b,s);
 if(s.k==='icon')return iconTower(b,s);
 if(s.k==='yugoRio'||s.k==='yugoNueces')return yugoRuckus(b,s);
 if(s.k==='sag')return sanAntonioGarage(b,s);
 if(s.k==='rambler')return rambler(b,s);
 if(s.k==='union24')return unionOn24th(b,s);
 if(s.k==='castilian')return castilian(b,s);
 if(s.k==='mark')return markAustin(b,s);
 if(s.k==='block25East'||s.k==='block25West')return blockOn25th(b,s);
 if(s.k==='loneStarLofts')return loneStarLofts(b,s);
 if(s.k==='robbinsGarageRow')return robbinsGarageRow(b);
 if(s.k==='shops915West24')return shopsWest24th915(b);
 if(s.k==='sanGabriel2110')return sanGabriel2110(b);
 if(s.k==='pearl1907')return pearl1907(b,s);
 if(s.k==='villas24')return villasOn24th(b,s);
 if(s.k==='pizzaPress26')return pizzaPress26(b,s);
 if(s.k==='sanPedro2800')return sanPedro2800(b);
 if(s.k==='rioHeights2813')return rioHeights2813(b,s);
 if(s.k==='longview2309')return longview2309(b);
 if(s.k==='markTwain22')return markTwain22(b);
 if(s.gallery)return westCampusLoftGallery(b,s.gallery);
 if(s.k==='continentalFlats')return continentalFlats(b);
 if(s.k==='theChimneys')return theChimneys(b);
 if(s.k==='avalonPointe')return avalonPointe(b);
 if(s.k==='centennial')return centennialCondos(b,s);
 if(s.k==='coopGarage')return coopParkingGarage(b,s);
 if(s.k==='webbHall')return walterWebbHall(b,s);
 if(s.k==='otis')return otisHotel(b,s);
 if(s.k==='pointe')return traditionOnRio(b,s);
 if(s.k==='nineRio')return nineAtRio(b,s);
 if(s.k==='villasnueces')return villasOnNueces(b,s);
 if(s.k==='villas26')return villasOn26th(b,s);
 if(s.k==='texan26')return texan26(b,s);
 if(s.k==='taos')return taosCoop(b,s);
 if(s.k==='dosRios')return dosRios(b,s);
 if(s.k==='carrells'||s.k==='coventry')return upperNuecesApartments(b,s);
 if(s.k==='wedgewood')return wedgewoodCondos(b,s);
 if(s.k==='pendexter'||s.k==='pendexterCottage')return pendexterHouse(b,s.k==='pendexterCottage');
 if(s.k==='west22-901')return west22Porches(b);
 if(s.residence)return surveyedFrontage(b,s.residence);
 if(s.k==='hoft')return hoftInstitute(b,s);
 if(s.k==='lenox')return lenoxCondos(b);
 if(s.k==='stThomas')return stThomasCondos(b,s);
 if(s.k==='theMansion')return texasWomensClub(b);
 if(s.k==='pearlCoop')return pearlStreetCoop(b,s);
 if(s.k==='chiPhi')return chiPhiHouse(b,s);
 if(s.k==='kirbyHall')return kirbyHallSchool(b,s);
 if(s.k==='zta')return zetaTauAlpha(b,s);
 if(s.k==='pearl21')return pearl21(b,s);
 if(s.k==='upc')return universityPresbyterian(b);
 if(s.k==='upcGarden')return universityPresbyterianGarden(b);
 if(s.k==='leon2202')return leonCottage2202(b);
 if(s.k==='seton2505')return setonFourplex(b,s);
 if(s.k==='lowDesignOffice')return lowDesignOffice(b);
 if(s.k==='regents26')return regentsWest26(b,s);
 if(s.k==='texanTower'||s.k==='galileo25')return sanGabrielCondos(b,s);
 if(s.profile==='block')return blockCourtyards(b,s);
 if(s.k.startsWith('quarters')){
  const G=gOf(GA,b.cx,b.cz),edges=edgesOf(b.poly,(x,z)=>insideP(b.poly,x,z));
  if(s.k==='quartersGarage')quartersGarage(b,s,G,edges);
  else quartersCommercial(b,s,G,edges);
  return true;
 }
 const poly=b.poly,holes=b.holes||[],GW=gOf(GA,b.cx,b.cz),yF=b.mid;
 const solid=(x,z)=>insideP(poly,x,z)&&!holes.some(h=>insideP(h,x,z));
 const union=s.k==='uosa',nueces=s.k==='nueces2400';
 const mainTower=s.measuredTower?b.tiers.at(s.mainTier??-1):null;
 const measuredTop=mainTower?.y1??Math.max(b.roof,b.top||0);
 const hMeas=measuredTop-yF;let H=hMeas;
 if(s.fl){const He=s.fl*FH+1;if(H<He*.8)H=He}
 if(H<7&&!s.small&&s.k!=='whitehall')return false;
 if(H>Math.max(b.roof,b.top||0)-yF+.5){b.roof=b.top=yF+H;b.wcsRaised=1}
 const nFl=Math.max(2,Math.round(H/FH));
 const roofY=yF+H;
 let pod=s.pod||0,podTop=0,hasT=false;
 if(pod&&roofY-(yF+RH+(pod-1)*FH)>=2*FH){
  podTop=s.measuredTower?b.roof:yF+RH+(pod-1)*FH;
  hasT=true;
 }else pod=0;
 const topY=roofY,E=edgesOf(poly,solid);
 let front=-1,fl=0;E.forEach((e,i)=>{e.front=frontOf(e);if(e.front&&e.L>fl){fl=e.L;front=i}});
 if(front<0)E.forEach((e,i)=>{const p=PT(e,e.L/2,0,3);if(e.L>fl&&freeRoad(p[0],p[2])){fl=e.L;front=i}});
 const callEntry=s.k==='callaway'?E.find(e=>e.nz<-.9&&e.L>60):null;
 const callDoor=callEntry?(-387.25-callEntry.ax)/callEntry.ux:0;
 if(b.entrance&&['moontower','inspire','rio21'].includes(s.k)){
  const [x,z]=b.entrance;
  const distance=e=>segDist(x,z,[e.ax,e.az,e.ax+e.ux*e.L,e.az+e.uz*e.L])[0];
  const street=E.filter(e=>e.L>=8).sort((a,b)=>distance(a)-distance(b))[0];
  if(street)front=E.indexOf(street);
 }
 const standardEntry=s.k==='standard'?E.find(e=>e.nz<-.92&&e.L>60):null;
 if(standardEntry)front=E.indexOf(standardEntry);
 const unionEntry=union?E.find(e=>e.nx<-.9&&e.L>90):null;
 const nuecesEntry=nueces?E.find(e=>e.nx>.9&&e.mz<-223&&e.mz>-265&&e.L>40):null;
 const pSel=i=>typeof s.psel==='function'?s.psel:s.pcore?(i===front?((j,n)=>Math.abs(j-(n-1)/2)<=s.pcore?1:0):(()=>0)):s.psel==='zero'?(()=>0):undefined;
 /* podium or whole low building: plinth, ground floor, upper floors */
 const lowTop=hasT?podTop:roofY;
 const baseStyle=hasT?s.pst||'garage':(s.baseBrick?'brick':s.tst);
 const baseTint=hasT?s.ptint:s.baseBrick||s.tint;
 E.forEach((e,i)=>{const yg=Math.min(yMaxAlong(e),yF+2.5),yl=yMinAlong(e)-.5;
  if(e!==callEntry)strip(GW,e,yl,yg,1,'flat','#8d8a82');
  const useR=e.front&&e.L>=6&&s.retail!==0&&(hasT||s.retail===1);
  const gTop=Math.min(yg+RH,lowTop);
  if(e===callEntry){
   for(const [from,to] of [[0,callDoor-5.6],[callDoor+5.6,e.L]]){
    const [ax,,az]=PT(e,from,yg,0),span={...e,ax,az,L:to-from};
    strip(GW,span,yl,yg,1,'flat','#8d8a82');
    strip(GW,span,yg,gTop,1,'retail','#cdd9d7',84,()=>0);
   }
  }else if(nueces&&e.nz>.88&&e.mz>-218&&e.L>8){
   nuecesCornerGlass(GW,e,yg,gTop);
  }else if(useR){const nb=Math.max(1,Math.round(e.L/BAY));strip(GW,e,yg,gTop,1,'retail','#ffffff',84,(j,n)=>i===front&&Math.abs(j-(n-1)/2)<=.6?1:0)}
  else if(s.parkingFront&&i===front){
   strip(GW,e,yg,gTop,1,'garage','#ded5c1',0);
   const [x,,z]=PT(e,e.L/2,gTop,.45),rot=Math.atan2(e.uz,e.ux),G=gOf(GS,b.cx,b.cz);
   box(G,x,gTop-.2,z,e.L,.48,1.05,CO('#945840'),rot);
   box(G,x,gTop+.28,z,e.L,.17,.72,CO('#a7684d'),rot);
  }else strip(GW,e,yg,gTop,1,baseStyle,baseTint,0,hasT?pSel(i):selT(s));
  const up=Math.max(0,Math.round((lowTop-gTop)/FH));
  if(lowTop-gTop>.5)strip(GW,e,gTop,lowTop,up||1,hasT?(s.pst||'garage'):s.tst,hasT?s.ptint:s.tint,0,hasT?pSel(i):selT(s))});
 /* tower */
 let ring=null,rings=[poly];
 if(hasT){
  ring=s.measuredTower?mainTower?.s[0]?.[0]:holes.length?null:inset(poly,s.set??4);
  if(ring&&areaR(ring)<areaR(poly)*.25)ring=null;
  const tr=ring||poly,TE=edgesOf(tr,ring?((x,z)=>insideP(ring,x,z)):solid);
  const towerFloor=s.measuredTower&&ring?mainTower.y0:podTop;
  const nt=s.towerFloors??Math.max(1,Math.round((roofY-towerFloor)/FH));
  TE.forEach(e=>strip(GW,e,towerFloor,roofY,nt,s.tst,s.tint,0,selT(s)));
  if(s.measuredTower){
   fillUp(GW,[poly,...holes],podTop+.03,CO('#8b8d8c'));
   for(const tier of b.tiers.filter(tier=>tier!==mainTower))for(const outlines of tier.s){
    for(const outline of outlines){
     const edges=edgesOf(outline,(x,z)=>insideP(outlines[0],x,z)&&!outlines.slice(1).some(hole=>insideP(hole,x,z)));
     for(const edge of edges){
      strip(GW,edge,tier.y0,tier.y1,nueces?2:1,s.tst,s.tint,0,nueces?(()=>2):selT(s));
      if(union)strip(GW,edge,tier.y1,tier.y1+1,1,'flat',s.ctint);
     }
    }
    fillUp(GW,outlines,tier.y1+(union?1:0),CO('#9d978d'));
   }
   if(s.k==='moontower'){
    // Pool and planted deck in the opening between the two wings.
    box(GW,-351.8,podTop+.05,52.5,5.2,.22,11.8,CO('#d3d3c7'),.076);
    box(GW,-351.8,podTop+.27,52.5,4.2,.07,10.8,CO('#55a9b7'),.076);
    for(const x of [-357.1,-355.9])box(GW,x,podTop+.02,53.1,.8,.18,8.3,CO('#527647'),.076);
   }
   if(s.k==='callaway')callawayTerrace(GW,b.tiers[0].y1);
   if(s.k==='standard')standardTerrace(GW,podTop);
   if(union)unionTerrace(GW,podTop);
   if(nueces)nuecesCourts(GW,podTop);
  }else if(ring)fillUp(GW,[poly,...holes,ring],podTop+.03,CO('#8b8d8c'));
  s._ring=tr;s._nt=nt;s._podTop=podTop;
  /* podium deck: parapet is the tower base; a pool and loungers on the deck when it is wide enough */
  if(ring&&s.pool)deckPool(GW,poly,ring,podTop+.03,s.deck)}
 const tr=hasT?(ring||poly):poly,TE2=edgesOf(tr,hasT&&ring?((x,z)=>insideP(ring,x,z)):solid);
 /* parapet and roof */
 TE2.forEach(e=>strip(GW,e,roofY,roofY+1.0,1,'flat',s.ctint&&s.crown==='cap'?s.ctint:'#cfcdc6'));
 if(s.crown==='cap'){TE2.forEach(e=>{const y=roofY+1.0;qf(GW,PT(e,0,y,.2),PT(e,e.L,y,.2),PT(e,e.L,y,.6),PT(e,0,y,.6),UP,CO(s.ctint||'#cfcdc6'));strip(GW,e,roofY+.1,roofY+1.0,1,'flat',s.ctint||'#cfcdc6');})}
 fillUp(GW,[tr,...(hasT&&ring?[]:holes)],roofY+1.0,CO(nueces?'#c0bfba':'#7b7d7e'));
 if(union)unionRoofDetails(GW,TE2,roofY,b.tiers.at(-1).y1);
 if(s.k==='moontower'||s.k==='inspire'){
  // Panel banks visible in the January 2025 aerial. Leave service corridors open.
  const banks=s.k==='moontower'
   ?[[-370,31,5,3],[-370,58,5,5],[-351.5,34,5,4]]
   :[[-469,68,5,4],[-469,84,5,5],[-452,68,5,3]];
  for(const [x,z,wide,deep] of banks)for(let j=0;j<deep;j++)for(let i=0;i<wide;i++){
   const u=x+i*.95,v=z+j*1.4,y=roofY+1.13;
   if(![[u-.4,v],[u+.4,v],[u-.4,v+1.1],[u+.4,v+1.1]].every(([a,b])=>insideP(tr,a,b)))continue;
   qf(GW,[u-.4,y+.18,v],[u+.4,y+.18,v],[u+.4,y,v+1.1],[u-.4,y,v+1.1],UP,
     CO((i+j)%3===0?'#384d60':'#2e4050'));
  }
 }
 if(s.k==='inspire'){
  // The rooftop pool sits at the southeast end under pale steel frames.
  const x=-449.4,z=84.0,y=roofY+1.03,angle=.076;
  box(GW,x,y,z,7.5,.22,12.0,CO('#ded9ce'),angle);
  box(GW,x,y+.22,z,6.05,.07,10.55,CO('#54a4bb'),angle);
  for(const dx of [-3.4,3.4])for(const dz of [-5.4,5.4])
   box(GW,x+dx,y,z+dz,.15,4.4,.15,CO('#dce6e8'));
  for(let j=0;j<5;j++)box(GW,x,y+4.39,z-5.4+j*2.7,7,.12,.14,CO('#dce6e8'),angle);
 }
 const rc=cenOf(tr);
 if(s.crown==='glass'){const r2=inset(tr,3.4);if(r2&&areaR(r2)>120){const ce=edgesOf(r2,(x,z)=>insideP(r2,x,z));ce.forEach(e=>strip(GW,e,roofY+1.0,roofY+1.0+2*FH,2,'glassbox','#ffffff',0));fillUp(GW,[r2],roofY+1.0+2*FH+.25,CO('#2a2e31'));
   ce.forEach(e=>strip(GW,e,roofY+1.0+2*FH,roofY+1.0+2*FH+.25,1,'flat','#2a2e31'))}}
 if(s.crown==='trellis'){const r2=inset(tr,2.2);if(r2){const q=C(s.ctint||'#f4f6f6'),h=4.6;for(const p of r2)box(GW,p[0],roofY+1,p[1],.25,h,.25,q);
   for(let i=0;i<r2.length;i++){const a=r2[i],c=r2[(i+1)%r2.length],L=Math.hypot(c[0]-a[0],c[1]-a[1]);if(L<2)continue;box(GW,(a[0]+c[0])/2,roofY+1+h,(a[1]+c[1])/2,L,.2,.2,q,Math.atan2(c[1]-a[1],c[0]-a[0]))}}}
 if(s.mech){for(const[dx,dz,w,h]of[[-.18,-.1,6,2.6],[.15,.12,4.5,2]]){let px=rc[0]+dx*Math.sqrt(areaR(tr)),pz=rc[1]+dz*Math.sqrt(areaR(tr));if(insideP(tr,px,pz)&&insideP(tr,px+w/2,pz+w/2)&&insideP(tr,px-w/2,pz-w/2))box(GW,px,roofY+1.0,pz,w,h,w*.8,C('#80868a'))}}
 /* retail canopies, entrance portal, garage entry */
 E.forEach((e,i)=>{if(s.measuredTower||!e.front||e.L<6)return;const lowRetail=s.retail!==0&&(hasT||s.retail===1);if(!lowRetail&&i!==front)return;const yg=Math.min(yMaxAlong(e),yF+2.5);
  const p0=PT(e,2,0,1.4),p1=PT(e,e.L-2,0,1.4),pm=PT(e,e.L/2,0,1.4);
  if(!(freeRoad(p0[0],p0[2])&&freeRoad(p1[0],p1[2])&&freeRoad(pm[0],pm[2])))return;
  const pc=PT(e,e.L/2,yg+3.7,.9),rot=Math.atan2(e.uz,e.ux);
  if(lowRetail)box(GW,pc[0],yg+3.7,pc[2],e.L-3,.22,1.8,C('#4a4f52'),rot);
  if(i===front&&e.L>=10&&hasT&&!pois.some(q=>Math.hypot(q[1]-PT(e,e.L/2,0,1)[0],q[2]-PT(e,e.L/2,0,1)[2])<16)){const pe=PT(e,e.L/2,yg+4.2,1.6);if(freeRoad(pe[0],pe[2])){box(GW,pe[0],yg+4.0,pe[2],8,.3,3.2,C('#d9d6cf'),rot);for(const sd of[-3.6,3.6]){const q=PT(e,e.L/2+sd,0,2.8);if(freeRoad(q[0],q[2]))box(GW,q[0],Y(q[0],q[2]),q[2],.35,4.0,.35,C('#c9c6bf'),rot)}}}});
 if(s.windowAwning){
  const color=CO(s.windowAwning);
  for(const e of E){
   if(!e.front||e.L<4||!(e.nx>.6||e.nz>.65))continue;
   const y=Math.min(yMaxAlong(e),yF+2.5)+2.9,bays=Math.max(1,Math.round(e.L/BAY));
   for(let j=0;j<bays;j++){
    const s0=(j+.16)*e.L/bays,s1=(j+.84)*e.L/bays;
    if(![s0,s1].every(u=>{const p=PT(e,u,0,1.05);return freeRoad(p[0],p[2])}))continue;
    qf(GW,PT(e,s0,y+.48,.23),PT(e,s1,y+.48,.23),PT(e,s1,y,1.02),PT(e,s0,y,1.02),UP,color);
   }
  }
 }
 if(s.entry&&front>=0){
  const e=E[front],u=e.L/2,anchor=PT(e,u,0,1),y=Y(anchor[0],anchor[2]),rot=Math.atan2(e.uz,e.ux);
  if(e.L>=5&&freeRoad(anchor[0],anchor[2])){
   const G=gOf(GS,b.cx,b.cz),[x,,z]=PT(e,u,0,.43);
   box(G,x,y,z,2.65,2.7,.19,CO('#536568'),rot);
   for(const offset of[-1.24,0,1.24]){const p=PT(e,u+offset,0,.55);box(G,p[0],y,p[2],.085,2.7,.12,CO(s.entry),rot)}
   const awningHeight=t=>y+2.92+.39*(1-t*t);
   for(let i=0;i<12;i++){const a=i/6-1,b=(i+1)/6-1,ua=u+1.94*a,ub=u+1.94*b;
    qf(G,PT(e,ua,awningHeight(a),.32),PT(e,ub,awningHeight(b),.32),PT(e,ub,awningHeight(b),1.65),PT(e,ua,awningHeight(a),1.65),UP,CO(s.entry));
    qf(G,PT(e,ua,awningHeight(a)-.09,1.65),PT(e,ub,awningHeight(b)-.09,1.65),PT(e,ub,awningHeight(b),1.65),PT(e,ua,awningHeight(a),1.65),[e.nx,0,e.nz],CO(s.entry))}
  }
 }
 if(s.garage!==0&&hasT){let ge=-1,gl=0;E.forEach((e,i)=>{const p=PT(e,e.L/2,0,2);if(i!==front&&e.L>=14&&e.L>gl&&freeRoad(p[0],p[2])){gl=e.L;ge=i}});
  if(ge>=0){const e=E[ge],yg=Math.min(yMaxAlong(e),yF+2.5),c=cellOf('gdoor',0),s0=e.L/2-3.2,s1=e.L/2+3.2;GW.quad(PT(e,s0,yg,.28),PT(e,s0,yg+3.6,.28),PT(e,s1,yg+3.6,.28),PT(e,s1,yg,.28),[e.nx,0,e.nz],CO('#ffffff'),c.uR,c.uL,c.vb,vTop(c,84))}}
 /* balconies on tower walls */
 if(s.bal){const TE=hasT?edgesOf(tr,ring?((x,z)=>insideP(ring,x,z)):solid):E,y0=hasT?podTop:yF+RH,hh=(roofY-y0)/(s.towerFloors??Math.max(1,Math.round((roofY-y0)/FH))),bc=C(s.bal.c);let cnt=0;
  TE.forEach(e=>{if(e.L<8||cnt>420)return;const nb=Math.max(1,Math.round(e.L/BAY)),w=e.L/nb,rot=Math.atan2(e.uz,e.ux);
   for(let j=(e.i%2);j<nb;j+=s.bal.p){const sm=(j+.5)*w,pp=PT(e,sm,0,1.1);if(!okAt(poly,pp[0],pp[2]))continue;
    for(let f=1;f<Math.round((roofY-y0)/hh)-0;f++){const y=y0+f*hh+.05;box(GW,pp[0],y,pp[2],w*.7,.16,1.6,bc,rot);const pr=PT(e,sm,0,1.85);box(GW,pr[0],y+.16,pr[2],w*.7,.95,.06,C('#9fb4c0'),rot);cnt++}}})}
 /* name */
 if(callEntry){const [x,,z]=PT(callEntry,callDoor,0,1);s._sign=callawayEntry(GW,callEntry,s,Y(x,z),callDoor)}
 else if(standardEntry){const [x,,z]=PT(standardEntry,standardEntry.ux>0?7:standardEntry.L-7,0,1);standardStreetCorner(GW,standardEntry,s,Y(x,z));}
 else if(nuecesEntry)nuecesLobby(GW,nuecesEntry,s);
 else if(unionEntry){const [x,,z]=PT(unionEntry,(314-unionEntry.az)/unionEntry.uz,0,1);unionStreetFacade(GW,unionEntry,s,Y(x,z),podTop);}
 else if(s.sign&&front>=0){const e=E[front],sg=s.sign,yg=Math.min(yMaxAlong(e),yF+2.5);
  let ok=false;
  if(sg.on==='roof'){const te=edgesOf(tr,hasT&&ring?((x,z)=>insideP(ring,x,z)):solid);let be=te[0];for(const q of te)if(q.L>be.L&&frontOf(q))be=q;if(be){const h=3.2,sgd=SGN[sg.i],wq=h*sgd.w/SRH;if(wq<be.L-2){const s1=Math.max(0,be.L/2-wq/2),pc=PT(be,be.L/2,0,.5);box(GW,pc[0],roofY+1.0,pc[2],wq+.2,1.0,.35,C('#4a4e50'),Math.atan2(be.uz,be.ux));ok=sign(be,be.L/2,roofY+1.0+1.0+h/2,h,sg.i,sg.c,.5)}}}
  else if(sg.on==='top'&&(hasT||H>14)){const te=hasT?edgesOf(tr,ring?((x,z)=>insideP(ring,x,z)):solid):E;let be=te[0];for(const q of te)if(q.L>be.L&&frontOf(q))be=q;if(be)ok=sign(be,be.L/2,roofY-(hasT?3.6:1.9),hasT?3.2:2.2,sg.i,sg.c)}
  if(sg.on==='entry'){
   const u=b.entrance&&['inspire','rio21'].includes(s.k)?clamp((b.entrance[0]-e.ax)*e.ux+(b.entrance[1]-e.az)*e.uz,2,e.L-2):e.L/2;
   const anchor=PT(e,u,0,1);ok=sign(e,u,Y(anchor[0],anchor[2])+3.65,.65,sg.i,sg.c);
  }
  for(const h of[hasT?2.4:2.1,1.6,1.1]){if(ok)break;ok=sign(e,e.L/2,(hasT?podTop:yg+RH)-1.9,h,sg.i,sg.c)}
  s._sign=ok}
 return true}
/* pool + loungers on the podium deck: first rotated 5x12 box that sits on the deck */
function deckPool(G,poly,ring,y,dk){let best=null;const c=cenOf(poly),R0=Math.sqrt(areaR(poly))/2;
 for(let a=0;a<6&&!best;a++){const ang=a*Math.PI/6;for(let r=R0*.35;r<=R0&&!best;r+=2){for(let k=0;k<12&&!best;k++){const t=k/12*TAU,x=c[0]+Math.cos(t)*r,z=c[1]+Math.sin(t)*r,co=Math.cos(ang),si=Math.sin(ang);
  const crn=[[-6.5,-3],[6.5,-3],[6.5,3],[-6.5,3]].map(([u,v])=>[x+u*co-v*si,z+u*si+v*co]);
  if(crn.every(q=>insideP(poly,q[0],q[1])&&!insideP(ring,q[0],q[1])))best={x,z,ang}}}}
 if(!best)return;const{x,z,ang}=best,co=Math.cos(ang),si=Math.sin(ang);
 const P3=(u,v,yy)=>[x+u*co-v*si,yy,z+u*si+v*co];
 box(G,x,y,z,11.4,.3,5.4,C(dk||'#e3dfd6'),ang);qf(G,P3(-5,-2,y+.34),P3(5,-2,y+.34),P3(5,2,y+.34),P3(-5,2,y+.34),UP,C('#3aa6c4'));
 for(let k=0;k<4;k++){const px=x+(-3.8+k*2.5)*co-(-3.9)*si,pz=z+(-3.8+k*2.5)*si+(-3.9)*co;box(G,px,y,pz,.7,.35,1.8,C('#f2f0ea'),ang)}}
/* ---------------- find and build ---------------- */
const inReg=b=>b.cx>-1010&&b.cx<-248&&b.cz>-212&&b.cz<650;
// The generic shell is suppressed for named models, so all matched models must render.
for(const s of SP){const L=blds.filter(b=>b.name&&s.re.test(b.name)&&!done.has(b)&&!WN.some(p=>insideP(b.poly,p[0],p[1])));if(!L.length)REP.push(s.k+':none');
 for(const b of L){try{if(build(b,s)){done.add(b);nBuilt++;REP.push(s.k+':ok'+(s.sign?(s._sign?'+sign':'-nosign'):'')+(b.wcsRaised?'+raised':''))}}catch(err){console.warn('38m',s.k,err);REP.push(s.k+':err')}}}
/* generic mid and high rises (unnamed, 3+ floors, large footprints) so nothing in the zone stays a plain shell */
for(const b of blds){if(done.has(b)||WN.some(p=>insideP(b.poly,p[0],p[1]))||b.name||b.code||b.house||!inReg(b)||trisOf()>TRI_MAX)continue;const H=Math.max(b.roof,b.top||0)-b.mid;if(H<9.5||areaR(b.poly)<500)continue;
 const g=GEN[hsh(Math.round(b.cx),Math.round(b.cz))%GEN.length];try{if(build(b,Object.assign({},g))){done.add(b);nBuilt++}}catch(err){console.warn('38m gen',err)}}
const builtTriangles=trisOf();
const add=(M0,m)=>{for(const G of M0.values()){if(!G.p.length)continue;const o=new T.Mesh(G.finish(),m);o.castShadow=m===AM;o.receiveShadow=true;scene.add(o)}};
add(GA,AM);add(GS,SM);
if(cottagesShingles.size){
 const map=rep(canvas(128,128,g=>{
  g.fillStyle='#ded9cf';
  g.fillRect(0,0,128,128);
  const tints=['#d2ccc1','#e5dfd4','#dad3c8','#c6beb3'];
  for(let row=0;row<8;row++){
   for(let col=-1;col<4;col++){
    g.fillStyle=tints[(row*5+col+4)%tints.length];
    g.fillRect(col*32+(row%2)*16,row*16,31,15);
   }
   g.fillStyle='#b6afa5';
   g.fillRect(0,row*16+15,128,1);
  }
 }));
 const material=new T.MeshLambertMaterial({map,vertexColors:true});
 for(const G of cottagesShingles.values()){
  const mesh=new T.Mesh(G.finish(),material);
  mesh.castShadow=mesh.receiveShadow=true;
  scene.add(mesh);
 }
}
window.__wcs38m={slots:DRW.length,built:nBuilt,tris:builtTriangles,rep:REP,done:[...done].map(b=>b.name||('@'+Math.round(b.cx)+','+Math.round(b.cz)))};
}catch(e){console.warn('38m wcsouth failed',e)}}
