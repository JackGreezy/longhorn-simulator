/* ---------- night: lit windows, lamp glow, Tower lighting. NIGHT and TW are driven by skyTick in 79-sky.js ---------- */
const NIGHT={value:0},TW={value:new T.Vector4(0,0,0,0)}; /* TW = Tower: top white, top orange, shaft orange, number 1 */
const NIGHTFX=[];
{
const TC={value:new T.Vector4(TX,TZ,TR,TG)};
const HEAD='uniform float uN;uniform vec4 uTW;uniform vec4 uTC;varying vec3 vWP;float h21(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}';
const towerBit=(shaft)=>`
  {vec2 d=vWP.xz-uTC.xy;float cs=cos(uTC.z),sn=sin(uTC.z);vec2 l=vec2(d.x*cs+d.y*sn,-d.x*sn+d.y*cs);float rel=vWP.y-uTC.w;float box=max(abs(l.x),abs(l.y));
   if(uN>.3&&box<12.6&&rel>28.&&rel<97.){
    vec3 org=vec3(1.,.40,.08);
    ${shaft?`if(rel<66.5&&uTW.z>.001){float lm=dot(gTx,vec3(.3,.59,.11));gEm+=org*uTW.z*(.22+.7*lm);
      float c=abs(l.x)>abs(l.y)?l.y:l.x;float hh=rel-38.;
      float stem=step(abs(c),.95)*step(0.,hh)*step(hh,18.);
      float hl=13.5+(c+3.4)*1.73;float flag=step(-3.5,c)*step(c,-.7)*step(abs(hh-hl),1.1);
      float base=step(abs(c),2.7)*step(0.,hh)*step(hh,1.7);
      gEm+=vec3(1.,.97,.9)*uTW.w*1.25*clamp(stem+flag+base,0.,1.);}`:''}
    if(rel>=66.){float up=smoothstep(66.,90.,rel);gEm+=vec3(1.,.95,.85)*uTW.x*(.35+.5*up)+org*uTW.y*(.4+.5*up);}
   }}`;
const patch=(m,glass,tower,key)=>{const prev=m.onBeforeCompile;
  m.onBeforeCompile=(s,r)=>{if(prev)prev.call(m,s,r);
    s.uniforms.uN=NIGHT;s.uniforms.uTW=TW;s.uniforms.uTC=TC;
    s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 vWP;').replace('#include <project_vertex>','#include <project_vertex>\nvWP=(modelMatrix*vec4(transformed,1.)).xyz;');
    let f=s.fragmentShader.replace('#include <common>','#include <common>\n'+HEAD);
    f=f.replace('#include <map_fragment>',`#include <map_fragment>
      vec3 gTx=diffuseColor.rgb;vec3 gEm=vec3(0.);
      ${glass?`#ifdef USE_MAP
      if(uN>.01){float lm=dot(gTx,vec3(.2126,.7152,.0722));
        if(gTx.b>gTx.r*1.06&&lm<.22){float h=h21(floor(vMapUv*2.)+floor(vWP.xz*.0417)*3.7+floor(vWP.y*.0417)*11.3);
          if(h<.4){float k=h21(vec2(h*91.7,3.1));gEm+=mix(vec3(1.,.72,.36),vec3(1.,.86,.6),k)*(.7+.6*k)*uN;}}}
      #endif`:''}
      ${tower?towerBit(glass):''}`);
    f=f.replace('#include <emissivemap_fragment>','#include <emissivemap_fragment>\ntotalEmissiveRadiance+=gEm;');
    s.fragmentShader=f};
  m.customProgramCacheKey=()=>key;m.needsUpdate=true};
for(const k in mats){if(k==='r'||k==='roof')continue;patch(mats[k],true,k==='towerS','night-'+(k==='towerS'?'T':'G'))}
patch(mats.r,false,true,'night-R');
}
/* lamp globes and ground glow, visible only at night */
{const L=window.__lamps||[];if(L.length){
  const gm=new T.MeshBasicMaterial({color:'#ffd9a0'}),globes=new T.InstancedMesh(new T.SphereGeometry(.4,8,6),gm,L.length);
  const tex=canvas(64,64,(g,w,h)=>{const q=g.createRadialGradient(32,32,0,32,32,32);q.addColorStop(0,'rgba(255,255,255,.9)');q.addColorStop(.35,'rgba(255,255,255,.35)');q.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=q;g.fillRect(0,0,w,h)});tex.colorSpace=T.NoColorSpace;
  const dm=new T.MeshBasicMaterial({map:tex,color:'#ffb35c',transparent:true,opacity:0,blending:T.AdditiveBlending,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),
   disc=new T.InstancedMesh(new T.CircleGeometry(1,20).rotateX(-Math.PI/2),dm,L.length);
  L.forEach((p,i)=>{const y=Y(p[0],p[1]);globes.setMatrixAt(i,M(p[0],y+4.05,p[1],1,1.2,1));disc.setMatrixAt(i,M(p[0],y+.15,p[1],6.5,1,6.5))});
  globes.frustumCulled=disc.frustumCulled=false;globes.visible=disc.visible=false;disc.renderOrder=3;scene.add(globes,disc);NIGHTFX.push({o:globes,m:gm},{o:disc,m:dm})}}
