await loading?.phase(49,'Connecting walking routes…');
function segDist(x,z,a){const dx=a[2]-a[0],dz=a[3]-a[1],L=dx*dx+dz*dz||1e-9,t=clamp(((x-a[0])*dx+(z-a[1])*dz)/L,0,1),ex=x-a[0]-dx*t,ez=z-a[1]-dz*t;return[Math.hypot(ex,ez),ex,ez]}
// Caswell's west courts reach the edge of the terrain.
const westWalkBound=(z,margin)=>X0+(z>=-246&&z<=-151?2:margin);
function collide(o,r=.5){
  for(let n=0;n<3;n++){const i=Math.floor(o.x/CS),j=Math.floor(o.z/CS);let hit=false;
    for(let u=-1;u<=1;u++)for(let v=-1;v<=1;v++){const l=segs.get((i+u)*4096+j+v);if(l)for(const s of l){const[d,ex,ez]=segDist(o.x,o.z,s);if(d<r&&d>1e-6){o.x+=ex/d*(r-d);o.z+=ez/d*(r-d);hit=true}}}
    if(!hit)break}
  o.x=clamp(o.x,westWalkBound(o.z,30),X1-30);o.z=clamp(o.z,Z0+30,Z1-30);
}
const polyDist=(b,x,z)=>{let m=1e9;const p=b.poly;for(let i=0;i<p.length;i++){const q=p[(i+1)%p.length];m=Math.min(m,segDist(x,z,[p[i][0],p[i][1],q[0],q[1]])[0])}return m};

/* ---------- walking graph ---------- */
const nodes=[],nmap=new Map();
const node=p=>{const k=p[0].toFixed(1)+','+p[1].toFixed(1);let n=nmap.get(k);if(!n){n={x:p[0],z:p[1],e:[],i:nodes.length};nodes.push(n);nmap.set(k,n)}return n};
const HSEG=[];for(const[l,n,ly,f]of OHWY)for(let i=0;i+3<f.length;i+=2)HSEG.push([f[i],f[i+1],f[i+2],f[i+3]]);const onHwy=(x,z)=>x>700&&HSEG.some(s=>segDist(x,z,s)[0]<7);
let steep=0;for(const w of ways){if(w.w>=14||w.name==='Purple Heart Trail')continue;for(let i=0;i+1<w.p.length;i++){const a=w.p[i],b=w.p[i+1];let ok=true;const L=Math.hypot(b[0]-a[0],b[1]-a[1]);
  for(let t=0;t<=L;t+=2)if(!free(a[0]+(b[0]-a[0])*t/L,a[1]+(b[1]-a[1])*t/L)){ok=false;break}
  if(ok&&!w.br){let y=Y(a[0],a[1]);for(let t=.5;t<=L;t+=.5){const q=Y(a[0]+(b[0]-a[0])*t/L,a[1]+(b[1]-a[1])*t/L);if(Math.abs(q-y)>.62){ok=false;steep++;break}y=q}}
  if(!ok||L<.05)continue;if(w.cls==='r'&&!w.br&&onHwy((a[0]+b[0])/2,(a[1]+b[1])/2))continue;const A=node(a),B=node(b);A.e.push([B,L,w]);B.e.push([A,L,w])}}
/* keep the largest connected part */
{let best=[];const seen=new Set();for(const n of nodes){if(seen.has(n))continue;const st=[n],comp=[];seen.add(n);while(st.length){const c=st.pop();comp.push(c);for(const[e]of c.e)if(!seen.has(e)){seen.add(e);st.push(e)}}if(comp.length>best.length)best=comp}
 const keep=new Set(best);for(const n of nodes)n.ok=keep.has(n)&&n.x>westWalkBound(n.z,30)&&n.x<X1-40&&n.z>Z0+40&&n.z<Z1-40}
const good=nodes.filter(n=>n.ok);
const near=(x,z,f)=>{let b=null,m=1e9;for(const n of good){if(f&&!f(n))continue;const d=(n.x-x)**2+(n.z-z)**2;if(d<m){m=d;b=n}}return b};
function dijkstra(src,stop){ // binary heap
  const D=new Map([[src,0]]),prev=new Map(),H=[[0,src]];
  const pop=()=>{const t=H[0],l=H.pop();if(H.length){H[0]=l;let i=0;for(;;){let c=2*i+1;if(c>=H.length)break;if(c+1<H.length&&H[c+1][0]<H[c][0])c++;if(H[c][0]>=H[i][0])break;[H[c],H[i]]=[H[i],H[c]];i=c}}return t};
  while(H.length){const[d,n]=pop();if(d>D.get(n))continue;if(n===stop)break;for(const[m,L]of n.e){if(!m.ok)continue;const q=d+L;if(q<(D.get(m)??1e9)){D.set(m,q);prev.set(m,n);H.push([q,m]);let i=H.length-1;while(i){const p=i-1>>1;if(H[p][0]<=H[i][0])break;[H[p],H[i]]=[H[i],H[p]];i=p}}}}
  return{D,prev};
}
const targets={},PLACES=[];
{const gc=new Map();for(const n of good){const k=Math.floor(n.x/60)+'|'+Math.floor(n.z/60);(gc.get(k)||gc.set(k,[]).get(k)).push(n)}
for(const b of blds){const key=b.code||b.name;if(!key||targets[key]||/^(Cooling|Chilling|UTM|LS1|CPB)/.test(b.name))continue;let best=null,m=45;const i=Math.floor(b.cx/60),j=Math.floor(b.cz/60);
 let x0=Infinity,x1=-Infinity,z0=Infinity,z1=-Infinity;
 if(b.entrance){x0=x1=b.entrance[0];z0=z1=b.entrance[1]}
 else for(const [x,z] of b.poly){x0=Math.min(x0,x);x1=Math.max(x1,x);z0=Math.min(z0,z);z1=Math.max(z1,z)}
 const left=Math.max(i-3,Math.floor((x0-m)/60)),right=Math.min(i+3,Math.floor((x1+m)/60));
 const top=Math.max(j-3,Math.floor((z0-m)/60)),bottom=Math.min(j+3,Math.floor((z1+m)/60));
 for(let u=left;u<=right;u++)for(let w=top;w<=bottom;w++)for(const n of gc.get(u+'|'+w)||[]){
  if(n.x<x0-m||n.x>x1+m||n.z<z0-m||n.z>z1+m)continue;
  const d=b.entrance?Math.hypot(n.x-b.entrance[0],n.z-b.entrance[1]):polyDist(b,n.x,n.z);
  if(d<m){m=d;best=n}
 }
 if(best){targets[key]={b,n:best,key};PLACES.push({key,label:b.code?b.code+', '+b.name:b.name,code:!!b.code})}}
PLACES.sort((a,b)=>(b.code-a.code)||a.label.localeCompare(b.label))}
// Existing schedules can still identify Tradition on Rio by its former name.
if(targets['Tradition on Rio'])Object.defineProperty(targets,'Pointe on Rio',{value:targets['Tradition on Rio']});
if(targets['House of Audre Lorde'])Object.defineProperty(targets,'Seneca Falls Cooperative',{value:targets['House of Audre Lorde']});
if(targets['Hardin House Red House'])Object.defineProperty(targets,'The Quarters at Hardin House',{value:targets['Hardin House Red House']});
/* ---------- renderer ---------- */
let ren;try{ren=new T.WebGLRenderer({canvas:$('gl'),antialias:!touch,powerPreference:touch?'default':'high-performance'})}catch(e){const message='Turn on browser hardware acceleration to load the 3D campus.';$('start').textContent=message;loading?.fail(message);return}
ren.setPixelRatio(Math.min(devicePixelRatio,touch?1.4:1.75));ren.shadowMap.enabled=true;ren.shadowMap.type=T.PCFSoftShadowMap;
const scene=new T.Scene(),cam=new T.PerspectiveCamera(60,1,.2,2600);scene.fog=new T.Fog('#bfe0ea',260,1500);
const hemi=new T.HemisphereLight('#d4ecff','#b79f78',1.5),sun=new T.DirectionalLight('#fff1d0',2.9);
sun.castShadow=true;sun.shadow.mapSize.setScalar(touch?1024:2048);Object.assign(sun.shadow.camera,{left:-110,right:110,top:110,bottom:-110,near:1,far:520});sun.shadow.bias=-.0006;sun.shadow.normalBias=.5;
scene.add(hemi,sun,sun.target);
const skyM=new T.ShaderMaterial({side:T.BackSide,depthWrite:false,fog:false,uniforms:{a:{value:C('#3d9bd6')},b:{value:C('#cfe9ee')}},vertexShader:'varying vec3 p;void main(){p=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'uniform vec3 a,b;varying vec3 p;void main(){float h=normalize(p).y;gl_FragColor=vec4(mix(b,a,smoothstep(-.02,.5,h)),1.);\n#include <colorspace_fragment>\n}'});
const sky=new T.Mesh(new T.SphereGeometry(2000,24,16),skyM);sky.renderOrder=-20;sky.frustumCulled=false;scene.add(sky);
const clouds=new T.Group();{const g=new T.IcosahedronGeometry(1,1),m=new T.MeshBasicMaterial({color:'#ffffff',fog:false});for(let i=0;i<14;i++){const a=i/14*TAU+rnd(.3),c=new T.Group();for(let k=0;k<5;k++){const s=new T.Mesh(g,m);s.position.set((k-2)*38+rnd(-8,8),rnd(0,14),rnd(-12,12));const q=rnd(22,44)*(1-Math.abs(k-2)*.2);s.scale.set(q*1.3,q*.45,q);c.add(s)}c.position.set(Math.cos(a)*1400,rnd(260,480),Math.sin(a)*1400);c.lookAt(0,c.position.y,0);clouds.add(c)}}scene.add(clouds);


/* tree crowns stop short of walls; trunks inside or touching a wall go */
for(let i=inTrees.length-1;i>=0;i--){const t=inTrees[i],r=t[4];let m=1e9;const a0=Math.floor((t[0]-r)/CS),a1=Math.floor((t[0]+r)/CS),b0=Math.floor((t[1]-r)/CS),b1=Math.floor((t[1]+r)/CS);for(let u=a0;u<=a1;u++)for(let v=b0;v<=b1;v++){const l=segs.get(u*4096+v);if(l)for(const s of l){const d=segDist(t[0],t[1],s)[0];if(d<m)m=d}}if(m<.75){inTrees.splice(i,1);continue}if(m<r+.2){t[4]=Math.max(.9,m-.15);t[2]=Math.min(t[2],Math.max(4,t[4]*4.2))}}
for(let i=inTrees.length-1;i>=0;i--){const t=inTrees[i];let m=1e9;for(const c of CLEAR){const d=Math.hypot(c[0]-t[0],c[1]-t[1]);if(d<m)m=d}if(m<3){inTrees.splice(i,1);continue}if(m<t[4]+1.2){t[4]=Math.max(1.3,m-1.3);t[2]=Math.min(t[2],Math.max(4.5,t[4]*4))}}
/* is this point on the pavement of any street (or on the Speedway mall)? */
const RSEG=new Map();for(const w of ways)if(w.cls==='r'&&w.w<20||w.cls==='p'&&w.name==='Speedway')for(let i=0;i+1<w.p.length;i++){const a=w.p[i],b=w.p[i+1],h=w.w/2,q=[a[0],a[1],b[0],b[1],h];for(let u=Math.floor((Math.min(a[0],b[0])-h-3)/32);u<=Math.floor((Math.max(a[0],b[0])+h+3)/32);u++)for(let v=Math.floor((Math.min(a[1],b[1])-h-3)/32);v<=Math.floor((Math.max(a[1],b[1])+h+3)/32);v++){const k=u+'|'+v;(RSEG.get(k)||RSEG.set(k,[]).get(k)).push(q)}}
const onRoadAt=(x,z,pad=0)=>(RSEG.get(Math.floor(x/32)+'|'+Math.floor(z/32))||[]).some(q=>segDist(x,z,q)[0]<q[4]+pad);

/* no trees on fields, tracks, courts, parking stalls' aisles, building sites or inside any footprint */
{const inR=(p,x,z)=>{let c=false;for(let i=0,j=p.length-1;i<p.length;j=i++){const a=p[i],b=p[j];if((a[1]>z)!==(b[1]>z)&&x<(b[0]-a[0])*(z-a[1])/(b[1]-a[1])+a[0])c=!c}return c},R0=[];for(const q of ground)if((q.k==='p'||q.k==='k')&&q.p.length>2)R0.push(q.p);if(typeof PFX!=='undefined')R0.push(PFX.site);const B=R0.map(p=>[Math.min(...p.map(q=>q[0])),Math.max(...p.map(q=>q[0])),Math.min(...p.map(q=>q[1])),Math.max(...p.map(q=>q[1])),p]);
for(let i=inTrees.length-1;i>=0;i--){const t=inTrees[i];if(B.some(b=>t[0]>b[0]-1&&t[0]<b[1]+1&&t[1]>b[2]-1&&t[1]<b[3]+1&&inR(b[4],t[0],t[1])))inTrees.splice(i,1)}}
