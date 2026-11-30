/* ---------- Museums, walkable interiors. Runs after 70-inside.js. Same `ins` fields as 71-capitol.js (scene, segs, n, out, hi, tick).
   Blanton (BMA) and its Austin chapel, Harry Ransom Center (HRC), LBJ Library (LBJ), Texas Science and Natural History Museum (TMM),
   Bass Concert Hall (PAC), Hogg Auditorium, Bullock Texas State History Museum (only if the map reaches it).
   Rooms are made up from public descriptions; every painting and sculpture is an original abstract stand-in. Notes: data-prep/interiors-museums.md ---------- */
let museumAct=()=>null;
LN.museum='Please admire with your eyes. The art has had a long week.|If you step back three paces the painting gets clearer. Ten paces and you are in the gift shop.|Notice how the blue sits back and the orange leans forward. Color is sneaky like that.|Take your time. The painting has been waiting a while and is not in a hurry.|Most people give a work only a few seconds. Try a full minute. It is surprisingly long.|Abstract art asks a question. You are allowed to answer, I like the green.|That one is called Untitled. So is the next one. Artists get tired of naming things.|Whispering is lovely. Whisper-shouting is not.|The best seat in the gallery is the bench. Sit, look, repeat.|I came for the quiet and stayed for the air conditioning.|Is that a sculpture or a coat rack? Asking for a friend. It is a sculpture.|The label tells you what it is. The painting tells you what it is like.|Look at the edges. That is where painters keep their secrets.|I do not understand this one, which is how I know it is working.|Please stay an arm and a half from the wall. We measured. Arms vary.|A museum is a library where the books are on the walls.|Slow down. The paintings are not going anywhere. Several of them cannot.|My favorite room is whichever one has a bench.|Light is kept low in here because strong light fades pigments over the years.|Did you know a conservator can clean a painting with a swab smaller than a pencil eraser?|Hold still and look at the red for ten seconds. Then look at the white wall. Your eyes will argue.|Welcome. Walking is encouraged. Sprinting is a performance piece.|The wall label usually lists the artist, the title, the year, and the materials, in that order or close.|If you are lost, find the biggest room and wait. Everyone ends up there.|Sorry, I was staring at a rectangle. It was a good rectangle.|I tried to take a selfie with a painting and the painting won.|Kids see more in abstract art than adults do. Ask a kid what that shape is.|Look closer at the brushwork. You can see where the painter changed their mind.|Museums keep a lot more in storage than they hang on the walls.|There is no wrong answer in here, except touching the sculpture.|The guard and I have an agreement. I do not touch things, and he does not sigh at me.|Every frame is a small decision about where the painting ends and the wall begins.|I like a quiet room. I like a quiet room with a bench more.|That sculpture is about shape and balance. Also gravity, which is doing its job.|A good gallery makes you walk slower. Notice your feet.|Drawing in a museum is welcome with a pencil. Pens are for the gift shop receipt.|My knees say the bench is a masterpiece.|If a painting is huge, the artist probably had a ladder. Ask me how I know.|Look for the one thing in a picture that does not belong. That is usually the point.|Squint at a painting and it turns into a map of light and dark.|The floor creaks here. It is an old-building feature and not a review.|Oil paint dries slowly. A painter could rework one corner for days.|Acrylic dries in minutes, which suits impatient painters and people on a bus schedule.|Gentle reminder: this is an indoor voice kind of place.|I love when a room has just one thing in it and it is very sure of itself.|Happy to point you to the next gallery, the restrooms, or a quiet corner for staring.|Texture is part of the picture. If it looks bumpy, it is bumpy on purpose.|A print can be made many times. Each pull from the plate is called an impression.|The thing about marble is that it stays cool, so the building does too.|Stand close for the details and far for the whole. Do both. Dance a little.|Someone once asked me which painting was the most valuable. I said the one you are looking at.|Look up. Half the good stuff in a museum is on the ceiling.|I counted the benches. Then I sat on one. Both were worthwhile.|Please keep your elbows in a safe place, and your bag in a safer one.|Yes, you can ask me anything. No, I do not know where the 1980s went.|Gallery light is kind. It makes everyone look like a portrait.|Come back at a different time of day. The same room feels different with a new light.|Pretend each painting is a window. What is outside?|It is okay to like what you like. It is also okay to be unsure for a while.|Fun fact: the quietest sound in any museum is somebody reading a label and nodding.'.split('|');
{
const PI=Math.PI,CCc={},cc=h=>CCc[h]||(CCc[h]=C(h)),B=(G,x,y,z,w,h,d,c,r=0)=>box(G,x,y,z,w,h,d,cc(c),r),Cy=(G,x,y,z,r0,r1,h,c,n=10)=>cyl(G,x,y,z,r0,r1,h,cc(c),n);
const srng=s=>()=>(s=(s*16807)%2147483647)/2147483647,SHIRT=['#bf5700','#2d6a4f','#2d4a73','#8a3d2e','#6a4c93','#c9a24a','#3a6f8f'],PANT=['#2d3f5e','#4b4b4f','#6b5a3e','#33403a'];
const PALS=[['#f1ead8','#c8452f','#1f3b73','#e8b830'],['#25324a','#e9d8a6','#d4572b','#7aa6a1'],['#d9d2c0','#2e2a28','#b3364a','#f0c75e'],['#e8e0ec','#5b4a9a','#2c8c7c','#e86f3c'],['#cfdde0','#16324f','#e5a53a','#a63d40'],['#f4efe2','#3b6b4a','#d46a8a','#222222']];
/* original abstract stand-ins: 16 cells in one atlas */
const atlas=seed=>canvas(512,512,g=>{const r=srng(seed*97+5);for(let k=0;k<16;k++){const cx=(k%4)*128,cy=(k>>2)*128,p=PALS[(k+seed)%PALS.length],m=k%4;g.save();g.beginPath();g.rect(cx,cy,128,128);g.clip();g.fillStyle=p[0];g.fillRect(cx,cy,128,128);
 for(let i=0,n=4+(r()*4|0);i<n;i++){g.fillStyle=p[1+(r()*3|0)];g.strokeStyle=g.fillStyle;if(m===0)g.fillRect(cx+r()*100,cy+r()*100,20+r()*70,20+r()*70);else if(m===1){g.beginPath();g.arc(cx+r()*128,cy+r()*128,10+r()*40,0,TAU);g.fill()}else if(m===2){g.lineWidth=4+r()*10;g.beginPath();g.moveTo(cx+r()*128,cy+r()*128);g.quadraticCurveTo(cx+r()*128,cy+r()*128,cx+r()*128,cy+r()*128);g.stroke()}else{g.save();g.translate(cx+64,cy+64);g.rotate(r()*PI);g.fillRect(-60+r()*30,-8+r()*40,80+r()*40,10+r()*30);g.restore()}}g.restore()}});
const bwAtlas=()=>canvas(512,512,g=>{for(let k=0;k<16;k++){const cx=(k%4)*128,cy=(k>>2)*128,m=k%5;g.save();g.beginPath();g.rect(cx,cy,128,128);g.clip();g.fillStyle=k%2?'#f2f0ea':'#1d1d1f';g.fillRect(cx,cy,128,128);g.fillStyle=k%2?'#1d1d1f':'#f2f0ea';
 if(m===0){g.beginPath();g.arc(cx+64,cy+64,16+k*3,0,TAU);g.fill()}else if(m===1)for(let i=0;i<4;i++)g.fillRect(cx+10+i*30,cy,14,128);else if(m===2){g.beginPath();g.moveTo(cx,cy+128);g.lineTo(cx+128,cy);g.lineTo(cx+128,cy+128);g.fill()}else if(m===3){g.beginPath();g.arc(cx,cy+128,90,0,TAU);g.fill()}else g.fillRect(cx+20,cy+20+k*2,88,50);g.restore()}});
const pgTex=()=>canvas(256,128,g=>{g.fillStyle='#efe3c4';g.fillRect(0,0,128,128);g.fillStyle='#3a2f28';for(let c=0;c<2;c++)for(let i=0;i<14;i++)g.fillRect(10+c*54,12+i*7.5,i%5===4?26:44,3);g.fillStyle='#b3362c';g.fillRect(10,12,10,10);g.fillStyle='#2e3238';g.fillRect(128,0,128,128);g.fillStyle='#8e939a';g.beginPath();g.moveTo(138,100);g.lineTo(170,60);g.lineTo(200,84);g.lineTo(226,50);g.lineTo(246,100);g.closePath();g.fill();g.fillStyle='#d8dadc';g.fillRect(150,30,60,12)});
const etchTex=()=>canvas(256,512,g=>{g.fillStyle='#dfeaf0';g.fillRect(0,0,256,512);g.strokeStyle='#ffffff';g.lineWidth=2;const r=srng(41);for(let i=0;i<60;i++){g.beginPath();g.arc(r()*256,r()*512,6+r()*26,0,TAU);g.stroke()}for(let i=0;i<14;i++){g.beginPath();g.moveTo(r()*256,r()*512);g.lineTo(r()*256,r()*512);g.stroke()}});
const tube=(G,a,b,r0,r1,col,n=6)=>{const d=[b[0]-a[0],b[1]-a[1],b[2]-a[2]],L=Math.hypot(...d)||1,f=d.map(v=>v/L),cr=(p,q)=>[p[1]*q[2]-p[2]*q[1],p[2]*q[0]-p[0]*q[2],p[0]*q[1]-p[1]*q[0]];let s=cr(Math.abs(f[1])>.9?[1,0,0]:[0,1,0],f);const sl=Math.hypot(...s)||1;s=s.map(v=>v/sl);const w=cr(f,s),c=cc(col),P=(t,r,e)=>[e[0]+(s[0]*Math.cos(t)+w[0]*Math.sin(t))*r,e[1]+(s[1]*Math.cos(t)+w[1]*Math.sin(t))*r,e[2]+(s[2]*Math.cos(t)+w[2]*Math.sin(t))*r];
 for(let i=0;i<n;i++){const t0=i/n*TAU,t1=(i+1)/n*TAU,tm=(t0+t1)/2;G.quad(P(t1,r0,a),P(t1,r1,b),P(t0,r1,b),P(t0,r0,a),[s[0]*Math.cos(tm)+w[0]*Math.sin(tm),s[1]*Math.cos(tm)+w[1]*Math.sin(tm),s[2]*Math.cos(tm)+w[2]*Math.sin(tm)],c)}};
const bub=()=>{const c=document.createElement('canvas');c.width=512;c.height=144;const s=new T.Sprite(new T.SpriteMaterial({map:Object.assign(new T.CanvasTexture(c),{colorSpace:T.SRGBColorSpace}),fog:false,depthTest:false}));s.scale.set(3.6,1.01,1);s.renderOrder=9;s.userData.c=c;s.visible=false;return s};
const sayTo=(s,txt)=>{const c=s.userData.c,g=c.getContext('2d');g.clearRect(0,0,512,144);g.fillStyle='rgba(255,255,255,.96)';g.strokeStyle='#15233f';g.lineWidth=4;g.beginPath();g.roundRect(4,4,504,122,18);g.fill();g.stroke();g.fillStyle='#15233f';g.font='600 25px "Public Sans",Arial';g.textAlign='left';g.textBaseline='top';let ln='';const L=[];for(const q of txt.split(' ')){if(ln&&g.measureText(ln+' '+q).width>470){L.push(ln);ln=q}else ln=ln?ln+' '+q:q}L.push(ln);L.slice(0,3).forEach((l,i)=>g.fillText(l,20,14+i*33));s.material.map.needsUpdate=true;s.visible=true};
const VF=['Museums keep gallery light fairly low because strong light fades pigments and paper over the years.','Many museums hang a picture with its center near 57 inches (145 cm) above the floor, about eye level for most adults.','Conservators clean paintings with tiny swabs, often under a microscope.','Abstract painting does not need a subject; color, shape and edge can carry the whole picture.','A wall label usually gives the artist, title, date, materials and size.','Oil paint dries slowly, so a painter can rework a patch for days. Acrylic dries in minutes.','A frame protects a canvas\'s edges and sets the picture apart from the wall.','The pictures and sculptures in this game are original abstract stand-ins; no real artwork is reproduced.'];
/* ---- kit: one scene, one merged mesh, helpers for walls, art, cases, people ---- */
const kit=o=>{const sc=new T.Scene();sc.background=cc(o.bg||'#d9d6cd');sc.add(new T.HemisphereLight(o.sky||'#fffaf0',o.gnd||'#d2c7b4',o.li||3.3));const dl=new T.DirectionalLight('#fff',.55);dl.position.set(3,9,4);sc.add(dl);
 const V=new Geo(),GL=new Geo(),K={s:sc,V,GL,PT:{},segs:[],trig:[],looks:[],cells:[],npcs:[],ups:[],t:0,sp:2,cur:null,H:o.H||4.5,wc:o.wc||'#ece6d8',dk:o.dk||'#6a4630',frame:o.frame||'#3a2f26',pm:{},meshes:[]};
 K.wall=(x0,z0,x1,z1,gaps=[],h=K.H,c=K.wc,solid=true)=>{const Ln=Math.hypot(x1-x0,z1-z0);if(Ln<.05)return;const r=Math.atan2(z1-z0,x1-x0),dx=(x1-x0)/Ln,dz=(z1-z0)/Ln,pc=(a,b,y,hh,sg)=>{if(b-a<.04||hh<.04)return;const m=(a+b)/2;B(V,x0+dx*m,y,z0+dz*m,b-a,hh,.3,c,r);if(sg){if(solid)K.segs.push([x0+dx*a,z0+dz*a,x0+dx*b,z0+dz*b]);B(V,x0+dx*m,0,z0+dz*m,b-a,.14,.36,K.dk,r)}};let p=0;for(const[a,b]of gaps.slice().sort((q,w)=>q[0]-w[0])){pc(p,a,0,h,1);pc(a,b,2.7,h-2.7,0);p=b}pc(p,Ln,0,h,1)};
 K.room=(x0,z0,x1,z1,doors=[],h=K.H,c=K.wc)=>{const g=(s,st)=>doors.filter(d=>d[0]===s).map(d=>[d[1]-(d[2]||1.6)-st,d[1]+(d[2]||1.6)-st]);K.wall(x0,z0,x1,z0,g('N',x0),h,c);K.wall(x0,z1,x1,z1,g('S',x0),h,c);K.wall(x0,z0,x0,z1,g('W',z0),h,c);K.wall(x1,z0,x1,z1,g('E',z0),h,c)};
 K.floor=(x0,z0,x1,z1,c,y=0)=>V.quad([x0,y,z0],[x0,y,z1],[x1,y,z1],[x1,y,z0],UP,cc(c));
 K.ceil=(x0,z0,x1,z1,y,c)=>V.quad([x0,y,z0],[x1,y,z0],[x1,y,z1],[x0,y,z1],[0,-1,0],cc(c));
 K.tiles=(x0,z0,x1,z1,c1,c2,s)=>{let i=0;for(let x=x0;x<x1-1e-6;x+=s,i++){let j=0;for(let z=z0;z<z1-1e-6;z+=s,j++)K.floor(x,z,Math.min(x+s,x1),Math.min(z+s,z1),(i+j)%2?c2:c1)}};
 K.blk=(x0,z0,x1,z1)=>{K.segs.push([x0,z0,x1,z0],[x1,z0,x1,z1],[x1,z1,x0,z1],[x0,z1,x0,z0])};
 K.plate=(t,x,y,z,nx,nz,w=2.4,bg='#15233f',fg='#fff')=>{const k=t+bg+fg,m=new T.Mesh(new T.PlaneGeometry(w,w*96/512),K.pm[k]||(K.pm[k]=new T.MeshBasicMaterial({map:signTex(t,bg,fg)})));m.position.set(x+nx*.06,y,z+nz*.06);m.rotation.y=Math.atan2(nx,nz);sc.add(m)};
 K.look=(x,z,r,name,text)=>K.looks.push({x,z,r,name,text});
 K.cell=(x0,z0,x1,z1,name,msg)=>K.cells.push({x0:Math.min(x0,x1),x1:Math.max(x0,x1),z0:Math.min(z0,z1),z1:Math.max(z0,z1),name,msg});
 K.pt=k=>K.PT[k]||(K.PT[k]=new Geo());
 K.art=(x,y,z,nx,nz,w,h,i,k='A')=>{const rx=nz,rz=-nx,G=K.pt(k),u0=(i%4)/4+.004,u1=(i%4+1)/4-.004,v0=1-((i>>2)+1)/4+.004,v1=1-(i>>2)/4-.004,p=(s,t)=>[x+nx*.07+rx*s*w/2,y+t*h/2,z+nz*.07+rz*s*w/2];B(V,x+nx*.03,y-h/2-.06,z+nz*.03,w+.12,h+.12,.07,K.frame,Math.atan2(rz,rx));G.quad(p(-1,-1),p(-1,1),p(1,1),p(1,-1),[nx,0,nz],WH,u0,u1,v0,v1)};
 K.hang=(x0,z0,x1,z1,doors=[],o2={})=>{const st=o2.step||4.4,rr=srng(7+(Math.abs(x0*13+z0*7)|0)),sides=[['N',x0,z0,1,0,0,1,x1-x0],['S',x0,z1,1,0,0,-1,x1-x0],['W',x0,z0,0,1,1,0,z1-z0],['E',x1,z0,0,1,-1,0,z1-z0]];let n=0;
  for(const[sd,sx,sz,dx,dz,nx,nz,len]of sides)for(let t=2.4;t<len-1.6;t+=st){const px=sx+dx*t+nx*.15,pz=sz+dz*t+nz*.15,al=dx?px:pz;if(doors.some(d=>d[0]===sd&&Math.abs(al-d[1])<(d[2]||1.6)+1.1))continue;const w=1.5+rr()*1.4,h=1.3+rr()*1.2;K.art(px,1.85,pz,nx,nz,w,h,rr()*16|0,o2.k||'A');if(n++%3===1)K.look(px+nx*1.5,pz+nz*1.5,1.7,(w>2.3?'A large':'A small')+' abstract painting',VF[(n*3+(x0|0))%VF.length&7]||VF[0])}};
 K.bench=(x,z,w=1.8,rot=0)=>{B(V,x,0,z,w,.46,.5,K.dk,rot);B(V,x,.46,z,w+.04,.06,.54,'#a58a64',rot)};
 K.ped=(x,z,w=.9,h=.9,c='#f1eee6')=>{B(V,x,0,z,w,h,w,c);K.blk(x-w/2-.2,z-w/2-.2,x+w/2+.2,z+w/2+.2)};
 K.sculpt=(x,z,kind,c1,c2,name)=>{const y=.9;K.ped(x,z);if(kind===0)for(let i=0;i<4;i++)B(V,x,y+i*.42,z,.7-i*.1,.4,.5,i%2?c2:c1,i*.5);else if(kind===1){Cy(V,x,y,z,.01,.5,.5,c1,8);Cy(V,x,y+.5,z,.5,.01,.5,c1,8);Cy(V,x+.3,y+1.0,z,.01,.3,.3,c2,8);Cy(V,x+.3,y+1.3,z,.3,.01,.3,c2,8)}else if(kind===2)for(let i=0;i<9;i++){const a=i/9*PI*1.7;B(V,x+Math.cos(a)*.45,y+.1+Math.sin(a)*.5+.5,z,.14,.34,.14,i%2?c1:c2,a)}else{B(V,x-.12,y,z,.12,1.7,.12,c1,0);B(V,x+.14,y,z,.12,1.3,.12,c2,.3);B(V,x,y+1.3,z,.7,.1,.14,c1,.2)}K.look(x,z,2,name||'An abstract sculpture',VF[(x*3+z|0)&7]||VF[3])};
 K.case=(x,z,w,d,tall=0)=>{B(V,x,0,z,w,.8,d,'#3b3a3a');B(GL,x,.8,z,w,.4+tall,d,'#cfe6f2');K.blk(x-w/2-.15,z-d/2-.15,x+w/2+.15,z+d/2+.15)};
 K.page=(x,y,z,w,d,i)=>{const G=K.pt('P'),u0=i*.5+.004,u1=i*.5+.496;G.quad([x-w/2,y,z+d/2],[x-w/2,y,z-d/2],[x+w/2,y,z-d/2],[x+w/2,y,z+d/2],UP,WH,u0,u1,.004,.996)};
 K.seats=(x0,x1,z0,z1,dx,dz,c='#7a2a2e')=>{for(let z=z0;z<=z1+1e-6;z+=dz)for(let x=x0;x<=x1+1e-6;x+=dx){B(V,x,0,z,dx*.82,.42,.5,c);B(V,x,.42,z+.2,dx*.82,.5,.1,c)}K.blk(x0-dx/2,z0-.4,x1+dx/2,z1+.4)};
 K.spin=(G,x,z,fn)=>{const m=new T.Mesh(G.build(),new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide}));m.position.set(x,0,z);sc.add(m);K.ups.push(t=>fn(m,t));return m};
 K.npc=(o2,path,ex={})=>K.npcs.push(Object.assign({o:o2,path,x:0,z:0,yaw:0,say:0},ex));
 K.vis=path=>K.npc({sh:pick(SHIRT),pt:pick(PANT),hat:pick([null,null,'cap','visor'])},path);
 K.doc=(x,z,sh='#2d4a73')=>K.npc({sh,pt:'#2f3340',specs:true,hat:null},{fixed:[x,z]},{guide:1});
 K.exit=(x,z,label='E  Go outside')=>K.trig.push({x,z,r:2.3,label,fn:()=>leave()});
 K.done=hi=>{K.mat=new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide});sc.add(new T.Mesh(V.build(),K.mat));
  for(const k in K.PT)sc.add(new T.Mesh(K.PT[k].build(),new T.MeshLambertMaterial({map:k==='A'?atlas(o.seed||3):k==='B'?bwAtlas():pgTex(),side:T.DoubleSide})));
  if(GL.p.length)sc.add(new T.Mesh(GL.build(),new T.MeshBasicMaterial({vertexColors:true,transparent:true,opacity:.28,depthWrite:false,side:T.DoubleSide})));
  for(const n of K.npcs){n.m=new T.Mesh(mergeS(folk(n.o)),vmL);sc.add(n.m);n.b=bub();sc.add(n.b)}K.hiAt=hi||(()=>K.H-.6);return K};
 return K};
/* light patches and glass panes for Austin: unlit, colored, see-through */
const glassMesh=(G,op,z)=>new T.Mesh(G.build(),new T.MeshBasicMaterial({vertexColors:true,transparent:true,opacity:op,depthWrite:false,side:T.DoubleSide}));
const qd=(G,a,b,c,d,n,col)=>G.quad(a,b,c,d,n,cc(col));
const MU={};
/* ===== Blanton Museum of Art ===== */
MU.BMA={name:'Blanton Museum of Art',starts:{d:[0,13.8,0]},hi:11.4,hint:'Blanton Museum of Art. The atrium opens to galleries on both sides. The pictures are original stand-ins.',
 build(){const K=kit({bg:'#d8d4ca',H:12,wc:'#ebe6da',dk:'#7a5a3a',seed:11}),V=K.V,zs=[-38,-27,-16,-5,6];
  K.tiles(-12,-38,12,16,'#dcd5c4','#d0c8b6',3);K.ceil(-12,-38,12,16,12,'#f1ece0');for(let i=0;i<5;i++)K.ceil(-6+i*2.6-.3,-37,-6+i*2.6+.3,15,11.96,'#fffbe8');
  for(const s of[-1,1]){const a=s>0?12:-34,b=s>0?34:-12;K.tiles(a,-38,b,16,'#a98458','#9d7a50',5.5);K.ceil(a,-38,b,16,5.2,'#f1ece0')}
  K.wall(-34,-38,-12,-38,[],5.2);K.wall(-12,-38,12,-38,[],12);K.wall(12,-38,34,-38,[],5.2);K.wall(-34,16,-12,16,[],5.2);K.wall(-12,16,12,16,[[9.5,14.5]],12);K.wall(12,16,34,16,[],5.2);
  const RN=[['Gallery of large paintings','The Blanton holds more than 22,000 objects. Most are in storage, and a few thousand take turns on the walls.'],['Gallery of works on paper','Paper is sensitive to light, so drawings and prints rotate off the wall to rest.'],['Sculpture room','Walk all the way around a sculpture. It has a back, and the back has opinions.'],['Gallery of color','The main building opened in 2006, and the Edgar A. Smith Building next door joined it in 2008.']];
  for(const s of[-1,1]){K.wall(s*34,-38,s*34,16,[],5.2);for(const z of[-27,-16,-5,6])K.wall(s*34,z,s*12,z,[],5.2);
   for(let k=0;k<4;k++){const m=(zs[k]+zs[k+1])/2,x0=s>0?12:-34,x1=s>0?34:-12;K.wall(s*12,zs[k],s*12,zs[k+1],[[m-1.8-zs[k],m+1.8-zs[k]]],12);K.plate(RN[(k+(s>0?2:0))%4][0].toUpperCase(),s*11.82,3.3,m,-s,0,3.6);
    K.hang(x0,zs[k],x1,zs[k+1],[[s>0?'W':'E',m,1.8]],{step:4.1});K.sculpt(s*23,m,(k+(s>0?1:0))%4,['#c8452f','#1f3b73','#e8b830','#2c8c7c'][k],'#2e2a28','An abstract sculpture');K.bench(s*17,m+3.2,2,PI/2);
    K.cell(x0,zs[k],x1,zs[k+1],RN[(k+(s>0?2:0))%4][0],RN[(k+(s>0?2:0))%4][1]);
    K.vis({pace:1,x0:x0+4,z0:m-3.5,x1:x1-4,z1:m+3.5,w:.14+k*.03})}
   K.wall(s*12,6,s*12,16,[[2,8]],12);K.plate(s<0?'MUSEUM SHOP':'CAFE',s*11.82,3.3,11,-s,0,3,'#6b2f22','#f4e9cf');
   for(let i=0;i<3;i++)for(let j=0;j<2;j++){const x=s*(17+i*5.2),z=9+j*4;B(V,x,0,z,2,.8,1.2,s<0?'#8a6140':'#e8dcc4');for(let q=0;q<4;q++)B(V,x-.7+q*.45,.8,z,.3,.25,.3,['#c8452f','#1f3b73','#e8b830','#2c8c7c'][q])}
   K.cell(s*12,6,s*34,16,s<0?'Museum shop':'Cafe',s<0?'Postcards of paintings that are not in this game. Very lifelike.':'Coffee and a pastry. Please keep crumbs away from the sculpture.')}
  for(const z of[-27,-16,-5])for(const s of[-1,1])K.art(s*11.84,3.4,z,-s,0,4.2,3.0,((z+40)*3+s*5&15),'A');
  for(let i=0;i<12;i++)B(V,0,0,-31.3-i*.58,12,.33*(i+1),.58,'#cfc7b6');K.blk(-6,-31,6,-38);K.plate('UPPER GALLERIES',0,5.2,-37.8,0,1,4);
  K.look(0,-28.5,3,'The grand stair','The stair leads toward the upper galleries, which are closed in this game. The real museum is bigger than this plan.');
  const G=new Geo();Cy(G,0,8.2,0,.04,.04,3.8,'#444',4);for(let i=0;i<8;i++){const a=i/8*TAU,r=1.2+i%3*.7,y=6+(i%4)*.9;B(G,Math.cos(a)*r*.5,y+.3,Math.sin(a)*r*.5,r,.03,.03,'#444',-a);Cy(G,Math.cos(a)*r,y-.4,Math.sin(a)*r,.55+(i%3)*.2,.55+(i%3)*.2,.06,['#c8452f','#e8b830','#1f3b73','#2c8c7c'][i%4],14);Cy(G,Math.cos(a)*r,y-.4,Math.sin(a)*r,.02,.02,.7,'#555',3)}
  K.spin(G,0,-14,(m,t)=>{m.rotation.y=t*.15});K.look(0,-10,3.5,'A hanging mobile of colored discs','A large abstract mobile, an original stand-in. Real mobiles turn on tiny air currents, and so does this one.');
  K.bench(-7,-20,2.4,PI/2);K.bench(7,-20,2.4,PI/2);K.bench(-7,-8,2.4,PI/2);K.bench(7,-8,2.4,PI/2);
  B(V,-5,0,11,3.6,1,1.2,'#7c6149');B(V,-5,0,11.8,3.6,1,.4,'#5a3a24');K.blk(-6.9,10.3,-3.1,11.9);K.plate('INFORMATION',-5,2.4,10.4,0,1,2);
  K.look(0,15,3,'The Austin building','Ellsworth Kelly\'s Austin is a separate small stone building on the museum grounds. It opened on February 18, 2018.');
  K.doc(-5,12.4);K.vis({c:[0,-14],r:5.2,w:.14,ph:0});K.vis({c:[0,-14],r:6.2,w:-.12,ph:2});K.vis({pace:1,x0:-9,z0:-3,x1:9,z1:6,w:.17});K.npc({sh:'#1b2a4a',pt:'#1b2a4a',hat:'band',hatc:'#1b2a4a'},{fixed:[8,13]});
  K.cell(-12,-38,12,16,'Rapoport Atrium','Light pours down from the ceiling slots. Look up, then look down: the floor is the quiet part.');K.exit(0,14.6);
  return K.done(x=>Math.abs(x)<11.6?11.4:4.6)}};
/* ===== Austin: a small chapel-like building with colored glass ===== */
MU.AUS={name:'Austin (Ellsworth Kelly)',starts:{W:[-9.4,0,PI/2],N:[0,-7.7,PI],S:[0,7.7,0]},hint:'Austin. Stand still and watch the colored light cross the floor. The glass patterns here are an original arrangement.',
 build(){const K=kit({bg:'#e8eef2',H:6.2,wc:'#f6f3ec',dk:'#cfc9bc',li:3.5,seed:5}),V=K.V,hx=11,hz=9.5,a=3.2,Hw=6.2,Rr=1.9,gl=new Geo(),pa=new Geo(),pb=new Geo(),pc2=new Geo();
  K.floor(-hx,-a,hx,a,'#e4e0d6');K.floor(-a,-hz,a,hz,'#e4e0d6');
  const P=[[-hx,-a],[-a,-a],[-a,-hz],[a,-hz],[a,-a],[hx,-a],[hx,a],[a,a],[a,hz],[-a,hz],[-a,a],[-hx,a]],gp=[[1.9,4.5]];
  for(let i=0;i<12;i++){const p=P[i],q=P[(i+1)%12];K.wall(p[0],p[1],q[0],q[1],[2,8,11].includes(i)?gp:[],Hw,'#f6f3ec')}
  for(const[sx,sz,d]of[[-1,0,0],[0,-1,1],[0,1,1]])K.plate('WAY OUT',sx*(hx-.3),3.4,sz*(hz-.3),-sx,-sz,1.6,'#2a2724','#f2efe6');
  /* gabled ceilings: lower surface wins, so the crossing reads as a groin vault */
  for(const s of[-1,1]){const w=cc('#fbf9f3');V.quad([-hx,Hw,s*a],[-hx,Hw+Rr,0],[hx,Hw+Rr,0],[hx,Hw,s*a],[0,-1,s*.9],w);V.quad([s*a,Hw,-hz],[0,Hw+Rr,-hz],[0,Hw+Rr,hz],[s*a,Hw,hz],[-s*.9,-1,0],w);V.tri([s*hx,Hw,-a],[s*hx,Hw+Rr,0],[s*hx,Hw,a],[-s,0,0],cc('#f6f3ec'));V.tri([-a,Hw,s*hz],[0,Hw+Rr,s*hz],[a,Hw,s*hz],[0,0,-s],cc('#f6f3ec'))}
  /* east end: arched spectrum window, my own color order */
  const SP=['#27b5a6','#e2412f','#f2c230','#6a4cc0','#7cc24a','#f08a2c','#2f78d8','#d1428f'],ex=hx-.17;
  for(let i=0;i<8;i++){const z0=-2.2+i*.55;qd(gl,[ex,.6,z0],[ex,3.6,z0],[ex,3.6,z0+.55],[ex,.6,z0+.55],[-1,0,0],SP[i]);qd(pa,[hx-4.2,.04,z0*1.15],[hx-1.2,.04,z0*1.15],[hx-1.2,.04,(z0+.55)*1.15],[hx-4.2,.04,(z0+.55)*1.15],UP,SP[i]);const t0=PI*i/8,t1=PI*(i+1)/8;gl.tri([ex,3.6,0],[ex,3.6+Math.sin(t0)*2.2,Math.cos(t0)*2.2],[ex,3.6+Math.sin(t1)*2.2,Math.cos(t1)*2.2],[-1,0,0],cc(SP[7-i]))}
  /* north wall of the east arm: a grid of small panes */
  const PL=['#2f78d8','#f2c230','#e2412f','#27b5a6','#d1428f','#7cc24a'],r=srng(19);
  for(let i=0;i<6;i++)for(let j=0;j<3;j++){const x=a+1+i*1.2,y=1.5+j*1.4,c=PL[(r()*6)|0];qd(gl,[x,y,-a+.17],[x,y+1.1,-a+.17],[x+.95,y+1.1,-a+.17],[x+.95,y,-a+.17],[0,0,1],c);qd(pb,[x-j*.3,.04,-a+.4+j*.9+i*.07],[x-j*.3+.95,.04,-a+.4+j*.9+i*.07],[x-j*.3+.95,.04,-a+1.3+j*.9],[x-j*.3,.04,-a+1.3+j*.9],UP,c)}
  /* south wall of the east arm: tall staggered panes graded warm to cool */
  const GR=['#e2412f','#ee6a2b','#f2a62f','#f2d23a','#9ad04a','#27b5a6','#2f78d8'];
  for(let i=0;i<7;i++){const x=a+.9+i*1.3,y=.9+(i%3)*.7,h=2.4+(i%2)*1.6;qd(gl,[x,y,a-.17],[x,y+h,a-.17],[x+.6,y+h,a-.17],[x+.6,y,a-.17],[0,0,-1],GR[i]);qd(pc2,[x+.3,.04,a-.5],[x+.9,.04,a-.5],[x+.9+h*.15,.04,a-1.3-h*.4],[x+.3+h*.15,.04,a-1.3-h*.4],UP,GR[i])}
  K.s.add(glassMesh(gl,.96,0));const pts=[pa,pb,pc2].map((g,i)=>{const m=glassMesh(g,.38,0);K.s.add(m);return m});K.ups.push(t=>{pts[0].position.set(Math.sin(t*.07)*.6,0,0);pts[1].position.set(0,0,Math.sin(t*.05+1)*.5);pts[2].position.set(Math.sin(t*.06)*.4,0,Math.cos(t*.06)*.2)});
  /* original black and white panel stand-ins on the west arm and a tall wooden post */
  for(const s of[-1,1])for(let i=0;i<5;i++)K.art(-hx+2+i*1.4,2.3,s*(a-.15),0,-s,1.1,2.3,(i*3+s*7+16)&15,'B');
  for(let i=0;i<6;i++)B(V,0,i*.75,-7,.4-i*.03,.75,.4-i*.03,'#7a5a3a',i*.35);K.blk(-.5,-7.5,.5,-6.5);
  K.look(-6,2.2,2.6,'Black and white panels','Austin holds a series of black-and-white marble panels. The panels here are original stand-ins, not copies.');K.look(0,-5.2,2.3,'A tall wooden post','A tall wooden totem-like sculpture stands in the real building. This one is an original stand-in.');K.look(7.5,0,3.2,'Colored glass','The colored glass makes colored light that crosses the floor as the sun moves. Kelly\'s only building opened on February 18, 2018.');K.look(0,0,2.2,'The crossing','The plan is a cross with a gabled roof on each arm. The window patterns here are an original arrangement.');
  K.bench(-6.5,0,1.8,PI/2);K.doc(4.8,1.6,'#2f3340');K.vis({c:[0,0],r:1.7,w:.13,ph:1});K.cell(-hx,-hz,hx,hz,'Austin','Quiet please. The light does the talking.');
  K.exit(-hx+.9,0);K.exit(0,-hz+.9);K.exit(0,hz-.9);return K.done(()=>Hw-.8)}};
/* ===== Harry Ransom Center ===== */
MU.HRC={name:'Harry Ransom Center',starts:{d:[0,13.8,0]},hint:'Harry Ransom Center. The lobby cases, the reading room and two galleries. Contents are original stand-ins.',
 build(){const K=kit({bg:'#d9d3c6',H:6.5,wc:'#e9e1cf',dk:'#5a4330',seed:23}),V=K.V,gl=new Geo();
  K.tiles(-11,-4,11,16,'#d8cdb4','#cabf9f',2.5);K.ceil(-11,-4,11,16,6.5,'#f1ead8');K.tiles(-14,-30,14,-4,'#8a6a46','#7e5f3e',3.5);K.ceil(-14,-30,14,-4,8,'#efe6d0');
  K.tiles(11,-2,31,14,'#c9bda0','#bdb190',3.3);K.ceil(11,-2,31,14,5,'#f1ead8');K.tiles(-31,-2,-11,14,'#c9bda0','#bdb190',3.3);K.ceil(-31,-2,-11,14,5,'#f1ead8');
  K.wall(-11,16,11,16,[[8.5,13.5]],6.5);K.wall(-14,-4,14,-4,[[11,17]],8);K.wall(-11,-4,-11,16,[[8.2,11.8]],6.5);K.wall(11,-4,11,16,[[8.2,11.8]],6.5);
  K.wall(-14,-30,14,-30,[],8);K.wall(-14,-30,-14,-4,[],8);K.wall(14,-30,14,-4,[],8);
  K.wall(11,-2,31,-2,[],5);K.wall(11,14,31,14,[],5);K.wall(31,-2,31,14,[],5);K.wall(-31,-2,-11,-2,[],5);K.wall(-31,14,-11,14,[],5);K.wall(-31,-2,-31,14,[],5);
  {const em=new T.MeshBasicMaterial({map:etchTex()});for(const s of[-1,1])for(const z of[.5,12.3]){const g=new T.Mesh(new T.PlaneGeometry(4,4.4),em);g.position.set(s*10.82,3.1,z);g.rotation.y=-s*PI/2;K.s.add(g)}}
  K.plate('RANSOM CENTER',0,5.5,15.8,0,-1,4.4,'#15233f','#fff');
  /* lobby cases */
  K.case(-4.5,6,1.8,1.2);K.page(-4.5,1.21,6,1.2,.9,0);B(V,-4.5,1.2,6.45,.3,.02,.02,'#222');K.plate('PRINTED BIBLE',-4.5,2.2,6,0,1,1.8,'#2d4a73','#fff');
  K.case(4.5,6,1.8,1.2);K.page(4.5,1.21,6,.9,.7,1);K.plate('EARLY PHOTOGRAPH',4.5,2.2,6,0,1,2.2,'#2d4a73','#fff');
  K.look(-4.5,6,2.6,'The Gutenberg Bible','The center\'s complete copy of the Gutenberg Bible, printed around 1455, came in 1978. It is one of about 21 complete copies known. The page in this case is a stand-in.');
  K.look(4.5,6,2.6,'The first photograph','Nicephore Niepce\'s view from his window, made around 1826 or 1827, is the earliest surviving photograph from nature. The plate in this case is a stand-in.');
  B(V,0,0,12.5,3,1,1,'#7c6149');K.blk(-1.6,12,1.6,13);K.doc(0,13.6,'#8a3d2e');K.bench(-8,12,2,0);K.bench(8,12,2,0);
  K.look(-10.2,2,2.5,'Etched windows','The tall glass windows of the Ransom Center were sandblasted with images from its collections in a 2003 renovation. The patterns here are made up.');
  K.cell(-11,-4,11,16,'The lobby','The Ransom Center began in 1957 as the Humanities Research Center, and took its present name in 1983.');
  /* reading room */
  for(const z of[-12,-18,-24])for(const s of[-1,1]){B(V,s*6.5,.74,z,2.2,.07,5,'#8a6140');B(V,s*6.5,0,z,.1,.74,4.6,'#5a3a24');for(let k=0;k<3;k++){Cy(V,s*6.5,.8,z-1.4+k*1.4,.08,.08,.35,'#c9a24a',6);Cy(V,s*6.5,1.1,z-1.4+k*1.4,.22,.05,.18,'#2f7a4f',8)}K.blk(s*6.5-1.2,z-2.6,s*6.5+1.2,z+2.6)}
  for(const s of[-1,1])for(let q=0;q<9;q++){B(V,s*13.4,0,-8-q*2.4,.5,3.6,2,'#5a3a24');for(let y=0;y<6;y++)B(V,s*13.1,.2+y*.55,-8-q*2.4,.08,.45,1.8,['#8a1f24','#1b3a73','#2f7a3c','#c9a24a','#5a3a24','#6a4c93'][(q+y)%6])}
  for(let q=0;q<9;q++){B(V,-10.8+q*2.7,0,-29.4,2.2,3.6,.5,'#5a3a24');for(let y=0;y<6;y++)B(V,-10.8+q*2.7,.2+y*.55,-29.1,1.8,.45,.08,['#8a1f24','#1b3a73','#2f7a3c','#c9a24a','#5a3a24','#6a4c93'][(q+y)%6])}
  B(V,0,0,-7,5,1,1,'#6a4630');K.blk(-2.6,-7.5,2.6,-6.5);K.plate('READING AND VIEWING ROOM',0,5.2,-3.9,0,-1,5,'#15233f','#fff');K.plate('PLEASE CHECK YOUR BAGS',3.5,2.2,-3.9,0,-1,2.4,'#6b2f22','#f4e9cf');
  K.doc(-1.5,-8.6,'#2f3340');K.vis({pace:1,x0:-4,z0:-28,x1:4,z1:-10,w:.1});K.vis({fixed:[-6.5,-18]});
  K.look(0,-18,3,'The reading room','Researchers here handle manuscripts, letters and photographs one folder at a time, with pencils only. The room is a made-up stand-in for the real one.');
  K.cell(-14,-30,14,-4,'Reading and viewing room','Quiet please. Pencils only. The lamps are for reading, not for dramatic poses.');
  /* galleries */
  for(const s of[-1,1]){K.hang(s>0?11:-31,-2,s>0?31:-11,14,[[s>0?'W':'E',6,1.8]],{step:4.8,k:s>0?'A':'B'});for(let i=0;i<3;i++){K.case(s*(16+i*5),6,2.4,1.4);K.page(s*(16+i*5),1.21,6,1.4,1,i%2)}
   K.sculpt(s*27,10,s>0?2:3,'#2c8c7c','#c8452f','An abstract sculpture');K.bench(s*20,11.8,2,0);K.vis({pace:1,x0:s*14,z0:1.5,x1:s*28,z1:11,w:.15+s*.02})}
  K.look(16,6,3,'A manuscript in a case','Archives show a first draft: crossed-out words, notes in margins. The Ransom Center collects literature, photography, film and the performing arts.');
  K.cell(11,-2,31,14,'Exhibition gallery','Galleries here show changing exhibitions from the collections.');K.cell(-31,-2,-11,14,'Collection gallery','Cases of letters and manuscripts. Please do not breathe on the glass; it fogs your own reflection.');
  K.exit(0,14.8);return K.done((x,z)=>z<-4?7.4:Math.abs(x)>11?4.4:5.9)}};
/* ===== LBJ Presidential Library ===== */
MU.LBJ={name:'LBJ Presidential Library',starts:{d:['g',0,10.8,0]},hint:'LBJ Library. The Great Hall has the wall of red archive boxes. The elevator goes up to the Oval Office replica.',
 build(lv){return lv==='o'?MU.LBJ.top():MU.LBJ.hall()},
 hall(){const K=kit({bg:'#d9d4c6',H:14,wc:'#e6dcc2',dk:'#7a6648',seed:31}),V=K.V;K.tiles(-14,-34,14,12,'#d9cfb4','#cdc2a4',3.5);K.ceil(-14,-34,14,12,14,'#efe8d6');
  K.wall(-14,12,-3,12,[],14);K.wall(3,12,14,12,[],14);K.wall(-14,-34,14,-34,[],14);K.wall(-14,-34,-14,12,[],14,'#e6dcc2',true);K.wall(14,-34,14,12,[[34,38]],14);
  const R=['#9e2b27','#b3342e','#a02e29'];for(let i=0;i<22;i++)for(let j=0;j<11;j++)B(V,-10.5+i*.96,1.3+j*1.05,-33.5,.88,.9,.38,R[(i*3+j*2)%3]);K.plate('THE ARCHIVE WALL',0,13,-33.2,0,1,6,'#6b2f22','#f4e9cf');
  for(let i=0;i<5;i++){B(V,-12.8,0,-28+i*10,.8,13.6,.8,'#d8cdb1');B(V,12.8,0,-28+i*10,.8,13.6,.8,'#d8cdb1')}
  K.look(0,-30,3.5,'The wall of red boxes','Rows of archive boxes rise behind glass in the Great Hall. The library holds tens of millions of pages of documents, and the boxes here are a stand-in for them.');
  K.bench(-5,-18,3,0);K.bench(5,-18,3,0);K.doc(-3,6,'#6b2f22');K.vis({c:[0,-18],r:7,w:.1,ph:0});K.vis({c:[0,-18],r:9,w:-.09,ph:2});K.vis({pace:1,x0:-8,z0:-10,x1:8,z1:6,w:.15});
  K.plate('ELEVATOR',13.7,3.6,-26,-1,0,1.6,'#8c8f92','#15233f');B(V,13.55,0,-26,.3,2.6,2.2,'#8c8f92');K.trig.push({x:12,z:-26,r:2.6,label:'E  Elevator up to the Oval Office replica',fn:()=>MUS_GO('o',10.5,8,-PI/2)});
  /* east gallery: the 1960s, in panels, a TV and a sofa */
  K.tiles(14,-8,34,12,'#c9bda0','#bdb190',3.3);K.ceil(14,-8,34,12,5,'#f1ead8');K.wall(14,-8,34,-8,[],5);K.wall(14,12,34,12,[],5);K.wall(34,-8,34,12,[],5);
  K.hang(14,-8,34,12,[['W',2,2]],{step:5,k:'B'});B(V,28,0,0,2.4,.8,1,'#7a5a3a');B(V,28,.8,0,1.2,.9,.9,'#2b2b2e');B(V,22,0,6,3,.5,1,'#2d6a4f');B(V,22,.5,6.3,3,.6,.3,'#2d6a4f');K.blk(26.6,-.7,29.4,.7);
  K.look(28,0,3,'A 1960s living room','Television brought the presidency into the living room in the 1960s. This corner is a made-up stand-in.');K.cell(14,-8,34,12,'The 1960s gallery','Photo panels, a television and a sofa. The panels are generic stand-ins.');
  K.vis({pace:1,x0:17,z0:-4,x1:31,z1:8,w:.16});K.cell(-14,-34,14,12,'The Great Hall','The library was dedicated on May 22, 1971. Its archive holds the papers of the Johnson years.');
  K.exit(0,10.4);return K.done(x=>13.4)},
 top(){const K=kit({bg:'#d9d4c6',H:5,wc:'#e9e1cf',dk:'#5a4330',seed:37}),V=K.V,cz=-20.5,ax=4.8,bz=3.85;
  K.tiles(-14,-14,14,12,'#c9bda0','#bdb190',3.5);K.ceil(-14,-14,14,12,5,'#f1ead8');K.room(-14,-14,14,12,[['N',0,2.4]],5);
  K.hang(-14,-14,14,12,[['N',0,3],['E',8,2.4]],{step:5.2,k:'B'});K.wall(-6.5,-27,6.5,-27,[],4.5);K.wall(-6.5,-27,-6.5,-14,[],4.5);K.wall(6.5,-27,6.5,-14,[],4.5);K.wall(-2.5,-14,-2.5,-17.2,[],4.5);K.wall(2.5,-14,2.5,-17.2,[],4.5);K.floor(-6.5,-27,6.5,-14,'#bdb190');K.ceil(-6.5,-27,6.5,-14,4.5,'#f1ead8');
  /* the Oval Office replica: 7/8 scale, original furnishings */
  const n=36,rg=new Geo();for(let i=0;i<n;i++){const t0=i/n*TAU,t1=(i+1)/n*TAU,x0=Math.cos(t0)*ax,z0=cz+Math.sin(t0)*bz,x1=Math.cos(t1)*ax,z1=cz+Math.sin(t1)*bz,m=(t0+t1)/2,mx=(x0+x1)/2;
   if(Math.abs(mx)<2.5&&Math.sin(m)>0)continue;V.quad([x0,0,z0],[x0,3.3,z0],[x1,3.3,z1],[x1,0,z1],[-Math.cos(m),0,-Math.sin(m)],cc(i%2?'#efe6cf':'#e6dbc0'));B(V,mx,0,(z0+z1)/2,Math.hypot(x1-x0,z1-z0),.12,.1,'#6a4630',Math.atan2(z1-z0,x1-x0));K.segs.push([x0,z0,x1,z1]);}
  K.segs.push([-2.5,cz+bz-.4,2.5,cz+bz-.4]);
  for(let i=0;i<n;i++){const t0=i/n*TAU,t1=(i+1)/n*TAU;V.tri([0,3.3,cz],[Math.cos(t0)*ax,3.3,cz+Math.sin(t0)*bz],[Math.cos(t1)*ax,3.3,cz+Math.sin(t1)*bz],[0,-1,0],cc(i%2?'#f6f0e0':'#fbf6ea'))}
  for(let i=0;i<24;i++){const t0=i/24*TAU,t1=(i+1)/24*TAU;V.tri([0,.02,cz],[Math.cos(t1)*3.2,.02,cz+Math.sin(t1)*2.6],[Math.cos(t0)*3.2,.02,cz+Math.sin(t0)*2.6],UP,cc(i%2?'#7e6a8e':'#6e5b80'))}
  for(const k of[-1,0,1]){qd(V,[k*1.6-.6,.5,cz-bz+.45],[k*1.6-.6,3,cz-bz+.45],[k*1.6+.6,3,cz-bz+.45],[k*1.6+.6,.5,cz-bz+.45],[0,0,1],'#bfe0f2');B(V,k*1.6-.9,.2,cz-bz+.55,.3,3,.2,'#c9a24a');B(V,k*1.6+.9,.2,cz-bz+.55,.3,3,.2,'#c9a24a')}
  B(V,0,0,cz-1.7,2.2,.78,1,'#5a3a24');B(V,0,.78,cz-1.7,2.3,.06,1.1,'#3f2a1a');B(V,0,0,cz-2.8,.7,.55,.7,'#2f3340');B(V,0,.5,cz-3,.7,.55,.1,'#2f3340');
  for(const s of[-1,1]){B(V,s*3.2,0,cz+.2,.9,.45,2.4,'#7a5a3a');B(V,s*3.55,.45,cz+.2,.25,.55,2.4,'#7a5a3a');B(V,s*4.45,0,cz-.5,.3,1.1,1.8,'#a89a88')}
  for(let i=0;i<2;i++)for(const s of[-1,1]){Cy(V,s*2.4,0,cz-2.6,.04,.04,2.4,'#c9a24a',4)}
  K.look(0,cz+bz+.7,2.4,'The Oval Office replica','The library\'s Oval Office is a replica at 7/8 scale, set up as it was in Johnson\'s time. The furniture here is original stand-in work and the rope keeps it that way.');
  K.trig.push({x:11,z:9,r:2.6,label:'E  Elevator down to the Great Hall',fn:()=>MUS_GO('g',11.2,-25.5,-PI/2)});K.plate('ELEVATOR',13.7,3,8,-1,0,1.6,'#8c8f92','#15233f');
  K.doc(-6,2,'#6b2f22');K.vis({pace:1,x0:-10,z0:-8,x1:10,z1:8,w:.13});K.vis({fixed:[2.6,-11.8]});K.plate('OVAL OFFICE REPLICA, 7/8 SCALE',0,3.6,-13.8,0,1,4.4,'#6b2f22','#f4e9cf');
  K.cell(-14,-14,14,12,'The top floor','A hallway of panels, and the Oval Office replica at the far end.');K.cell(-6.5,-27,6.5,-14,'Oval Office replica','Please do not sit in the chair. The chair has been told the same.');return K.done(()=>4.4)}};
/* ===== Texas Science and Natural History Museum (Texas Memorial Museum) ===== */
MU.TMM={name:'Texas Science and Natural History Museum',starts:{d:[0,11.8,0]},hint:'Texas Memorial Museum, now the Texas Science and Natural History Museum. The Great Hall has a hanging pterosaur cast.',
 build(){const K=kit({bg:'#d8d2c2',H:11,wc:'#e4d9bf',dk:'#6a4a30',seed:41}),V=K.V,wg=new Geo();
  K.tiles(-12,-38,12,14,'#d4c8aa','#c6b998',3.5);K.ceil(-12,-38,12,14,11,'#ece3cc');K.wall(-12,14,-2.6,14,[],11);K.wall(2.6,14,12,14,[],11);K.wall(-12,-38,12,-38,[],11);
  K.wall(-12,-38,-12,14,[[18,22]],11);K.wall(12,-38,12,14,[],11);for(let i=0;i<6;i++){B(V,-11.6,0,-34+i*8,.5,10,1,'#d8cdb1');B(V,11.6,0,-34+i*8,.5,10,1,'#d8cdb1')}
  /* Quetzalcoatlus cast, hung: about 11 m across, head toward the door */
  const g=new Geo(),bd='#8f7f69',wm='#a8957a';tube(g,[0,0,2.6],[0,.3,-1.8],.22,.5,bd,8);tube(g,[0,.3,-1.8],[0,.2,-3.4],.5,.2,bd,8);tube(g,[0,.1,2.6],[0,.25,6.6],.14,.07,'#9a8a74',6);tube(g,[0,.25,6.6],[0,.15,8.8],.12,.02,'#9a8a74',6);tube(g,[0,.8,2.4],[0,1.4,2.4],.07,.05,bd,4);
  for(const s of[-1,1]){tube(g,[s*.4,.2,-.4],[s*3.2,.7,-.9],.1,.08,bd,5);tube(g,[s*3.2,.7,-.9],[s*5.6,.5,-2.6],.08,.04,bd,5);qd(g,[s*.4,.2,-.4],[s*3.2,.7,-.9],[s*5.6,.5,-2.6],[s*.4,.1,-3.2],[0,1,0],wm);qd(g,[s*.4,.1,-3.2],[s*5.6,.5,-2.6],[s*5.5,.4,-3.4],[s*.4,.0,-3.4],[0,1,0],'#8c7a62');tube(g,[s*.4,0,-1.6],[s*.7,3.6,-1.2],.04,.04,'#444',3)}
  K.spin(g,0,-14,(m,t)=>{m.position.y=7.2+Math.sin(t*.4)*.06;m.rotation.y=Math.sin(t*.2)*.04});
  K.look(0,-14,5,'Quetzalcoatlus','Quetzalcoatlus was a giant pterosaur with a wingspan around 10 or 11 meters. Its first fossils turned up in Big Bend, Texas, in 1971. The cast in the Great Hall hangs from the ceiling.');
  K.plate('GREAT HALL',0,9.3,13.8,0,-1,4,'#6b4a2f','#f2e9d2');K.plate('QUETZALCOATLUS: A PTEROSAUR, NOT A DINOSAUR',0,2.4,-37.8,0,1,6,'#3a2f26','#f2e9d2');
  for(const s of[-1,1])for(let i=0;i<3;i++){K.case(s*7.5,-4-i*4.5,1.8,1.2);for(let q=0;q<4;q++)B(V,s*7.5-.5+q*.35,1.21,-4-i*4.5,.22,.2+q*.05,.22,['#8a5a3a','#c9a24a','#6b7a8a','#a63d40'][q],q)}
  K.look(7.5,-8.5,2.6,'A case of Texas rocks','Texas rocks run from ancient seabeds to volcanic stone. The specimens in these cases are stand-in shapes.');
  /* west alcove: a mosasaur, hung, marine reptile of the Late Cretaceous */
  K.tiles(-32,-30,-12,-6,'#cdbf9f','#c2b390',3.3);K.ceil(-32,-30,-12,-6,6,'#ece3cc');K.wall(-32,-30,-12,-30,[],6);K.wall(-32,-6,-12,-6,[],6);K.wall(-32,-30,-32,-6,[],6);
  const m2=new Geo();for(let i=0;i<34;i++){const t=i/33,x=-8+t*16,z=Math.sin(t*5)*.7,r=.18*(1-Math.abs(t-.35)*.85)+.06;B(m2,x,2.4+Math.sin(t*5)*.2,z,.22,r*2,.2,'#d9ceb6',0);if(i>4&&i<26&&i%2){B(m2,x,2.4,z+.45,.06,.1,.5,'#d9ceb6');B(m2,x,2.4,z-.45,.06,.1,.5,'#d9ceb6')}}
  tube(m2,[-8.9,2.45,0],[-7.6,2.3,0],.05,.24,'#d9ceb6',6);tube(m2,[-7.6,2.3,.1],[-6.8,2.35,.1],.24,.18,'#d9ceb6',6);B(m2,-4,1.9,.9,1.2,.05,.4,'#cfc3aa',.3);B(m2,-4,1.9,-.9,1.2,.05,.4,'#cfc3aa',-.3);B(m2,7.6,2.1,0,.2,.9,.05,'#cfc3aa',0);
  K.spin(m2,-22,-18,(m,t)=>{});K.look(-22,-18,6,'A mosasaur','Mosasaurs were big marine reptiles of the Late Cretaceous, when a sea covered much of Texas. A mosasaur skeleton found along Onion Creek is part of the museum\'s story. This one is a stand-in.');
  K.plate('SEAS OVER TEXAS',-12.2,3.6,-18,1,0,2.8,'#2d4a73','#fff');K.cell(-32,-30,-12,-6,'Marine reptiles','Seas once covered much of what is now Texas. The fossils here are stand-in shapes.');
  K.doc(-2.4,11,'#2d6a4f');K.vis({c:[0,-14],r:6.2,w:.12,ph:0});K.vis({c:[0,-14],r:7.6,w:-.1,ph:2});K.vis({pace:1,x0:-26,z0:-26,x1:-16,z1:-10,w:.14});K.vis({pace:1,x0:-8,z0:-30,x1:8,z1:6,w:.15});
  K.cell(-12,-38,12,14,'The Great Hall','Opened in 1939, built ahead of the Texas Centennial. After a 2022 renovation it reopened in September 2023.');K.exit(0,12.6);return K.done(x=>x<-12?5.4:10.4)}};
/* ===== seating halls: Bass Concert Hall, Hogg Auditorium ===== */
const hall=(o)=>{const K=kit({bg:'#cfc9c0',H:o.H,wc:o.wc,dk:o.dk,seed:o.seed,li:3.1}),V=K.V,hw=o.hw,zA=o.zA,zB=o.zB,zS=o.zS;
 K.tiles(-o.lw,o.lz0,o.lw,o.lz1,o.fl[0],o.fl[1],4);K.ceil(-o.lw,o.lz0,o.lw,o.lz1,o.LH,o.cl);K.tiles(-hw,zB,hw,zA,'#6d5a52','#625048',3);K.ceil(-hw,zB,hw,zA,o.H,'#2e2a2c');
 K.wall(-o.lw,o.lz1,-3,o.lz1,[],o.LH);K.wall(3,o.lz1,o.lw,o.lz1,[],o.LH);K.wall(-o.lw,o.lz0,-o.lw,o.lz1,[],o.LH);K.wall(o.lw,o.lz0,o.lw,o.lz1,[],o.LH);
 K.wall(-hw,zA,hw,zA,o.doors.map(c=>[c+hw-1.2,c+hw+1.2]),o.H,o.wc);K.wall(-hw,zA,-hw,zB,[],o.H,'#4d4044');K.wall(hw,zA,hw,zB,[],o.H,'#4d4044');K.wall(-hw,zB,hw,zB,[],o.H,'#3a2f33');
 /* seats in three blocks, stay in the aisles */
 const zf=zA-3-(o.rows-1)*1.1,sx=o.sx;K.seats(-hw+1.2,-sx,zf,zA-3,.64,1.1);K.seats(sx,hw-1.2,zf,zA-3,.64,1.1);K.seats(-o.cx,o.cx,zf,zA-3,.64,1.1);
 /* stage, proscenium, curtains */
 B(V,0,0,(zS+zB)/2,hw*2-.4,1.2,zB<zS?(zS-zB):1,'#5a3a24');K.segs.push([-hw,zS,hw,zS]);for(const s of[-1,1]){B(V,s*(hw-2.2),0,zS+.1,4.4,o.H,.6,'#3a2f33');qd(V,[s*(hw-4.4),1.2,zS-.2],[s*(hw-4.4),o.H-1.5,zS-.2],[s*(hw-8),o.H-1.5,zS-.2],[s*(hw-8),1.2,zS-.2],[0,0,1],'#7a1f2b')}B(V,0,o.H-1.6,zS+.1,hw*2,1.6,.6,'#3a2f33');qd(V,[-hw+1,1.2,zB+.4],[-hw+1,o.H-2,zB+.4],[hw-1,o.H-2,zB+.4],[hw-1,1.2,zB+.4],[0,0,1],'#2b2630');
 K.art(0,o.H*.62,zB+.45,0,1,o.mw||6,o.mh||3,5,'A');K.plate(o.title,0,o.H-2.4,zS+.4,0,1,5,'#6b2f22','#f4e9cf');
 for(let i=0;i<6;i++)B(V,-hw+3+i*(hw*2-6)/5,o.H-.3,(zA+zS)/2,.8,.12,.8,'#fff3c8');
 K.look(0,zS+2.6,3,o.stageName,o.stageText);K.look(0,zA-7,3,'Seats','Theater seats fold up when empty and the rows are staggered, so everyone gets a sightline between two heads.');
 K.doc(-o.lw+3,o.lz1-2,'#6b2f22');K.vis({pace:1,x0:-(sx+o.cx)/2,z0:zA-4,x1:-(sx+o.cx)/2,z1:zf-1.5,w:.13});K.vis({fixed:[-sx+1,zA-5]});
 K.cell(-hw,zB,hw,zA,o.hn,o.hm);K.cell(-o.lw,o.lz0,o.lw,o.lz1,o.ln,o.lm);K.exit(0,o.lz1-1.4);return K};
MU.PAC={name:'Bass Concert Hall',starts:{d:[0,20.5,0]},hint:'Bass Concert Hall. The lobby rises through several levels; the hall holds about 2,900 seats.',
 build(){const K=hall({H:16,LH:18,hw:24,lw:22,lz0:-6,lz1:22,zA:-6,zB:-52,zS:-38,wc:'#d9d2c4',dk:'#3a2f33',fl:['#bfb8aa','#b3ac9c'],cl:'#ece6d8',doors:[-12,-6,0,6,12],rows:20,sx:9,cx:6.5,seed:51,title:'BASS CONCERT HALL',stageName:'The stage',stageText:'The stage is for professionals. The hall has about 2,900 seats and an orchestra pit big enough for roughly 100 musicians.',hn:'The hall',hm:'Bass Concert Hall opened in 1981 on the old Clark Field baseball site. Please stay in the aisles.',ln:'The lobby',lm:'The lobby was widened in a renovation that began in 2007; it now rises through five levels.'}),V=K.V;
  for(const y of[5,9,13])for(const s of[-1,1]){B(V,s*20.5,y,8,3,.3,26,'#cfc7b6');B(V,s*19,y+.3,8,.1,1,26,'#4d4044')}B(V,0,0,16,8,1.1,1.6,'#7c6149');K.blk(-4.2,15.2,4.2,16.8);B(V,-14,0,-2,5,1.1,1.4,'#7c6149');K.blk(-16.6,-2.7,-11.4,-1.3);
  for(let i=0;i<6;i++){const x=-15+i*6;Cy(V,x,0,18,.5,.45,17,'#e8e0cf',12)}K.plate('PERFORMING ARTS CENTER',0,8,21.8,0,-1,8,'#15233f','#fff');K.look(0,18,3.5,'The lobby','Climb the balconies with your eyes only. The upper levels are decoration in this game.');
  K.bench(-8,12,2.6,0);K.bench(8,12,2.6,0);return K.done((x,z)=>z<-6?15.4:17.4)}};
MU.HOG={name:'Hogg Memorial Auditorium',starts:{d:[0,10.8,0]},hint:'Hogg Auditorium. A small lobby and a hall of about 1,200 seats, in a made-up plan.',
 build(){const K=hall({H:11,LH:5.5,hw:16,lw:10,lz0:-2,lz1:12,zA:-2,zB:-34,zS:-24,wc:'#e1d6bb',dk:'#5a3a24',fl:['#cdbf9f','#c0b28f'],cl:'#efe6d0',doors:[-5,0,5],rows:15,sx:5,cx:4,seed:61,mw:7,mh:3.4,title:'HOGG AUDITORIUM',stageName:'The stage',stageText:'Hogg Memorial Auditorium opened in 1933 and was the first theater on campus. A renovation finished in 2023.',hn:'The auditorium',hm:'About 1,200 seats. The balcony is quiet and the first rows are for people who like to see eyebrows.',ln:'The lobby',lm:'Paul Cret, the architect, designed the building. The lobby here is a made-up stand-in.'}),V=K.V;
  B(V,0,4.4,-6,31,.3,7,'#5a3a24');B(V,0,4.7,-2.5,31,1,.12,'#3a2f33');for(const x of[-14,-7,0,7,14])B(V,x,0,-2.3,.5,4.4,.5,'#e1d6bb');K.plate('HOGG',0,4.2,11.8,0,-1,3,'#15233f','#fff');K.bench(-6,8,2.4,0);K.bench(6,8,2.4,0);return K.done((x,z)=>z>-2?5:10.4)}};
/* ===== Bullock Texas State History Museum: only exists when the map reaches Congress Avenue ===== */
MU.BUL={name:'Bullock Texas State History Museum',starts:{d:[0,15.8,0]},hint:'Bullock Texas State History Museum. The ship hull is a stand-in; the plan is made up.',
 build(){const K=kit({bg:'#d9d1bf',H:9,wc:'#e1d5b8',dk:'#6a4630',seed:71}),V=K.V,ssh=new Geo();K.tiles(-20,-30,20,18,'#d2c4a4','#c4b592',4);K.ceil(-20,-30,20,18,9,'#efe6d0');K.room(-20,-30,20,18,[['S',0,2.8]],9);
  for(let i=0;i<10;i++){const a=-PI/2+i*PI/5,b=a+PI/5,m=(a+b)/2;V.tri([0,.02,4],[Math.cos(a)*(i%2?2:5),.02,4+Math.sin(a)*(i%2?2:5)],[Math.cos(b)*(i%2?5:2),.02,4+Math.sin(b)*(i%2?5:2)],UP,cc('#8a6a3a'))}
  K.look(0,4,4,'The star floor','A big star in the floor, as in the building\'s front plaza. Texas is called the Lone Star State.');
  for(let i=0;i<14;i++){const t=i/13,x=-8+t*16,h=Math.sin(t*PI)*1.8+.3;B(ssh,x,.3,-16,1.2,h,2.4-Math.abs(t-.5),'#6a4630');B(ssh,x,.3,-16,1.0,h+.05,2.2-Math.abs(t-.5),'#7a5a3a')}
  K.spin(ssh,0,0,()=>{});K.blk(-8.8,-17.5,8.8,-14.5);K.look(0,-13.5,3.5,'A ship hull','La Salle\'s ship La Belle, a wooden French ship that sank in 1686 in Matagorda Bay, has a preserved hull at the museum. The hull here is a made-up shape.');
  K.plate('BECOMING TEXAS',0,5.2,-29.6,0,1,5,'#6b2f22','#f4e9cf');K.hang(-20,-30,20,18,[['S',0,2.8]],{step:5.6,k:'B'});K.doc(-4,13,'#6b2f22');K.vis({c:[0,-8],r:6,w:.12,ph:0});K.vis({pace:1,x0:-14,z0:6,x1:14,z1:0,w:.15});
  K.plate('THEATERS',12,3.2,17.6,0,-1,2.4,'#2d4a73','#fff');K.cell(-20,-30,20,18,'The first floor','The museum opened on April 28, 2001, on Congress Avenue. Its main gallery covers more than 16,000 years of Texas history.');K.exit(0,16.4);return K.done(()=>8.4)}};
/* ---- loop: tick, level change, entering, leaving ---- */
const tick=()=>{const L=ins.mu.L,now=performance.now()/1000,dt=Math.min(.1,L.t?now-L.t:.016);L.t=now;ins.hi=L.hiAt(me.x,me.z);for(const f of L.ups)f(now);let near=null,nd=4.6;
 for(const n of L.npcs){const p=n.path;if(p.fixed){n.x=p.fixed[0];n.z=p.fixed[1];const dx=me.x-n.x,dz=me.z-n.z;if(Math.hypot(dx,dz)<9)n.yaw=Math.atan2(dx,-dz)}else if(p.pace){const q=(1-Math.cos(now*p.w+(p.ph||0)))/2;n.x=lerp(p.x0,p.x1,q);n.z=lerp(p.z0,p.z1,q);n.yaw=Math.atan2(p.x1-p.x0,-(p.z1-p.z0))+(Math.sin(now*p.w)<0?PI:0)}else{const a=p.ph+now*p.w,sg=Math.sign(p.w);n.x=p.c[0]+Math.cos(a)*p.r;n.z=p.c[1]+Math.sin(a)*p.r;n.yaw=Math.atan2(-Math.sin(a)*sg,-Math.cos(a)*sg)}
  n.m.position.set(n.x,Math.abs(Math.sin(now*3+n.x))*.03,n.z);n.m.rotation.y=-n.yaw;n.b.position.set(n.x,2.55,n.z);const d=Math.hypot(me.x-n.x,me.z-n.z);if(d<nd){nd=d;near=n}n.say-=dt;if(n.say<=0)n.b.visible=false}
 L.sp-=dt;if(near&&L.sp<=0&&nd<4.4){sayTo(near.b,deal('museum'));near.say=6;L.sp=9}
 const c=L.cells.find(c=>me.x>c.x0&&me.x<c.x1&&me.z>c.z0&&me.z<c.z1);if(c&&L.cur!==c){L.cur=c;toast(c.name+'. '+c.msg,5)}else if(!c)L.cur=null;
 for(const t of L.trig)if(Math.hypot(t.x-me.x,t.z-me.z)<t.r)return[t.label,t.fn];
 if(near&&near.guide&&nd<2.8)return['E  Ask the docent about this room',()=>{const q=L.cur?L.cur.msg:VF[Math.random()*VF.length|0];toast(q,7);sayTo(near.b,q);near.say=7}];
 let lb=null,ld=1e9;for(const o of L.looks){const d=Math.hypot(o.x-me.x,o.z-me.z);if(d<o.r&&d<ld){ld=d;lb=o}}if(lb)return['E  Look closer: '+lb.name,()=>toast(lb.text,8)];return null};
const MUS_GO=(lvl,x,z,yaw)=>{const id=ins.mu.id,L=MU[id].build(lvl);if(ins.scene)dispose();ins.scene=L.s;ins.segs=L.segs;ins.mu.L=L;ins.mu.lvl=lvl;L.s.add(me.g);me.x=x;me.z=z;me.y=0;me.vy=0;me.v=0;me.yaw=camYaw=yaw;ins.hi=L.hiAt(x,z);toast(lvl==='o'?'Top floor.':'The Great Hall.',2.4)};
const enterMuseum=(id,key)=>{const S=MU[id];if(!S)return false;const st0=S.starts[key]||S.starts.d,lvl=typeof st0[0]==='string'?st0[0]:null,xs=lvl?st0.slice(1):st0,L=S.build(lvl||undefined),keep=ins?ins.out:{x:me.x,z:me.z,yaw:me.yaw,y:me.y};
 if(ins)dispose();hideBubbles();st.fly=false;speedUi();ins={k:id,b:{name:S.name},f:{},list:[1],out:keep,want:null,n:1,segs:L.segs,cells:[],hi:L.hiAt(xs[0],xs[1]),tick,scene:L.s,mu:{id,L,lvl}};st.ride=0;me.sc.visible=false;$('mini').hidden=true;L.s.add(me.g);me.x=xs[0];me.z=xs[1];me.y=0;me.vy=0;me.v=0;me.yaw=camYaw=xs[2];toast(S.hint,6)};
for(const k of['BMA','HRC','LBJ','TMM','PAC'])CUSTOM_IN[k]=()=>{enterMuseum(k)};
/* buildings without a code: found by name when the map has them */
const MD=[['HOG',/Hogg Memorial/],['BUL',/Bullock Texas State History|State History Museum/]],found=[];
for(const[id,re]of MD){const b=blds.find(q=>re.test(q.name||''));if(b){found.push({id,b});CUSTOM_IN[b.code||b.name]=()=>{enterMuseum(id)}}}
for(const k of['BMA','HRC','LBJ','TMM','PAC'])if(targets[k])found.push({id:k,b:targets[k].b});
const pins=window.__pins||[],au=pins.find(p=>/Austin \(Ellsworth/.test(p.s)),AD=au?[['W',au.x-11,au.z],['N',au.x,au.z-9.5],['S',au.x,au.z+9.5]]:[];
museumAct=()=>{if(ins||st.leg||st.fly)return null;
 for(const{id,b}of found){const ds=b.doors||(b.door?[b.door]:null);let ok=false;if(ds)ok=ds.some(d=>Math.hypot(d[0]-me.x,d[1]-me.z)<4&&Math.abs((d[2]??me.y)-me.y)<5);else if(b.poly&&Math.hypot(b.cx-me.x,b.cz-me.z)<90){const P=b.poly;for(let i=0;i<P.length&&!ok;i++){const q=P[(i+1)%P.length];ok=segDist(me.x,me.z,[P[i][0],P[i][1],q[0],q[1]])[0]<3.2&&Math.abs(me.y-Y(me.x,me.z))<3}}
  if(ok)return['E  Go inside '+MU[id].name,()=>enterMuseum(id)]}
 for(const[k,x,z]of AD)if(Math.hypot(x-me.x,z-me.z)<3.4&&Math.abs(me.y-Y(me.x,me.z))<3)return['E  Go inside Austin, the Kelly building',()=>enterMuseum('AUS',k)];return null};
window.__mus={MU,enterMuseum,museumAct:()=>museumAct()};
}
