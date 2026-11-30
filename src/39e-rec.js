/* ---------- 39e: recreation outdoors. Gregory Aquatic Complex (outdoor lap pool, leisure pool, event pool, spa, sun deck, fence, loungers, umbrellas, lifeguard chairs). Position is estimated from the pool equipment building in OSM; see data-prep/gyms.md ---------- */
{const EQ=blds.find(b=>b.name==='Gregory Aquatic Pool Equipment Building'),GRb=blds.find(b=>b.code==='GRE');
 if(EQ&&GRb){
  const x0=Math.max(...EQ.poly.map(p=>p[0]))+2,x1=x0+70,z0=Math.max(...EQ.poly.map(p=>p[1]))-26,z1=z0+25;
  /* check the footprint: count blocked samples; if it collides with a real building, report and skip (never edit others) */
  let bad=0,n=0,yMax=-99,yMin=99;for(let x=x0;x<=x1;x+=3)for(let z=z0;z<=z1;z+=3){n++;if(!free(x,z))bad++;const y=Y(x,z);yMax=Math.max(yMax,y);yMin=Math.min(yMin,y)}
  if(bad>n*.12){console.warn('39e-rec: Gregory Aquatic deck overlaps buildings ('+bad+'/'+n+' samples); skipped')}
  else{
   const G=new Geo(),yd=yMax+.07,col=h=>C(h),WT=.18;
   const COP=col('#e9e4d6'),DECK=col('#d8cdb8'),BED=col('#8fd6e3'),BEDD=col('#59b3cf'),LN1=col('#1c2a3a'),OR=col('#bf5700'),WHT=col('#f4f1ea'),DK=col('#3b3f44');
   const wat=[];/* water polygons */
   /* deck slab with a skirt down to the lowest ground so it never floats */
   box(G,(x0+x1)/2,yMin-.6,(z0+z1)/2,x1-x0,yd-yMin+.6-.04,z1-z0,DECK);
   /* gently paved top (slightly lighter checker strips) */
   for(let x=x0;x<x1;x+=7)box(G,x+3.5,yd-.03,(z0+z1)/2,.12,.03,z1-z0,col('#c9bfa9'));
   /* rectangular pool: coping, bed, lane stripes */
   const rect=(px0,pz0,px1,pz1,lanes,dir)=>{const w=px1-px0,d=pz1-pz0,h=.2;
    for(const[a,b,c,e]of[[px0-.5,pz0-.5,w+1,.5],[px0-.5,pz1,w+1,.5],[px0-.5,pz0,.5,d],[px1,pz0,.5,d]])box(G,a+c/2,yd,b+e/2,c,h,e,COP);
    G.quad([px0,yd+.02,pz0],[px0,yd+.02,pz1],[px1,yd+.02,pz1],[px1,yd+.02,pz0],UP,BED);wat.push([px0,pz0,px1,pz1]);
    const ld=dir==='x'?d:w,ll=dir==='x'?w:d,lw=ld/lanes;
    for(let i=0;i<lanes;i++){const c=(dir==='x'?pz0:px0)+(i+.5)*lw;if(dir==='x'){box(G,(px0+px1)/2,yd+.021,c,ll-1.4,.005,.2,LN1);box(G,px0+.4,yd+.021,c,.12,.005,.9,LN1);box(G,px1-.4,yd+.021,c,.12,.005,.9,LN1)}else{box(G,c,yd+.021,(pz0+pz1)/2,.2,.005,ll-1.4,LN1);box(G,c,yd+.021,pz0+.4,.9,.005,.12,LN1);box(G,c,yd+.021,pz1-.4,.9,.005,.12,LN1)}}
    for(let i=1;i<lanes;i++){const c=(dir==='x'?pz0:px0)+i*lw,seg=Math.floor(ll/2);for(let k=0;k<seg;k++){const u=(dir==='x'?px0:pz0)+(k+.5)*(ll/seg);const cc=k%2?OR:WHT;if(dir==='x')box(G,u,yd+.1,c,ll/seg-.03,.07,.08,cc);else box(G,c,yd+.1,u,.08,.07,ll/seg-.03,cc)}}};
   /* free-form pool from a polygon (fan) */
   const blob=(cx,cz,rx,rz,wob,seed,deep)=>{const N=36,P=[];for(let i=0;i<N;i++){const a=i/N*TAU,r=1+wob*Math.sin(a*2+seed)+wob*.6*Math.sin(a*3+seed*2);P.push([cx+Math.cos(a)*rx*r,cz+Math.sin(a)*rz*r])}
    for(let i=0;i<N;i++){const a=P[i],b=P[(i+1)%N],L=Math.hypot(b[0]-a[0],b[1]-a[1]),r=Math.atan2(b[1]-a[1],b[0]-a[0]);box(G,(a[0]+b[0])/2,yd,(a[1]+b[1])/2,L+.05,.2,.6,COP,r)}
    for(let i=0;i<N;i++){const a=P[i],b=P[(i+1)%N];G.tri([cx,yd+.02,cz],[a[0],yd+.02,a[1]],[b[0],yd+.02,b[1]],UP,deep?BEDD:BED);G.tri([cx,yd+.021,cz],[cx+(a[0]-cx)*.45,yd+.021,cz+(a[1]-cz)*.45],[cx+(b[0]-cx)*.45,yd+.021,cz+(b[1]-cz)*.45],UP,BEDD)}return P};
   const pools=[];
   /* 1. 12-lane outdoor lap pool, 25 yards (22.86 m) long, lanes drawn 1.75 m wide */
   const lx0=x0+2,lz0=z0+2;rect(lx0,lz0,lx0+22.86,lz0+21,12,'x');pools.push('lap');
   /* 2. leisure pool, about 515 m2 (5,549 sq ft) free-form */
   const lcx=lx0+22.86+14,lcz=z0+12.5;const lp=blob(lcx,lcz,12,10.5,.07,1.3,false);pools.push('leisure');
   /* 3. event pool, about 197 m2 (2,117 sq ft) */
   const ex0=lcx+13.5,ez0=z0+3;rect(ex0,ez0,ex0+14,ez0+14,1,'x');pools.push('event');
   /* 4. spa, 20 people, 3 ft 6 in deep, raised ring */
   const sx=ex0+7,sz=ez0+14+5;{const N=20;for(let i=0;i<N;i++){const a=i/N*TAU,b=(i+1)/N*TAU;G.quad([sx+Math.cos(a)*3,yd,sz+Math.sin(a)*3],[sx+Math.cos(a)*3,yd+.55,sz+Math.sin(a)*3],[sx+Math.cos(b)*3,yd+.55,sz+Math.sin(b)*3],[sx+Math.cos(b)*3,yd,sz+Math.sin(b)*3],[Math.cos((a+b)/2),0,Math.sin((a+b)/2)],col('#a88b66'));G.tri([sx,yd+.5,sz],[sx+Math.cos(a)*2.9,yd+.5,sz+Math.sin(a)*2.9],[sx+Math.cos(b)*2.9,yd+.5,sz+Math.sin(b)*2.9],UP,col('#4fa7c0'))}wat.push(['c',sx,sz,2.9,yd+.5])}
   /* loungers (white pad, orange edge), umbrellas, lifeguard chairs */
   const lounge=(x,z,r)=>{box(G,x,yd+.12,z,1.9,.1,.65,WHT,r);box(G,x+Math.cos(r)*.1,yd+.02,z+Math.sin(r)*.1,1.6,.1,.5,DK,r);const dx=Math.cos(r)*.75,dz=Math.sin(r)*.75;box(G,x-dx,yd+.2,z-dz,.7,.1,.62,WHT,r+.0)};
   const loungeP=[];for(let i=0;i<9;i++)loungeP.push([lx0+1.5+i*2.3,z1-2.2]);for(let i=0;i<5;i++)loungeP.push([lcx-7+i*3,z1-1.6]);for(let i=0;i<4;i++)loungeP.push([ex0+1+i*3.4,z1-1.2]);
   const okp=(x,z)=>!wat.some(w=>w.length===4&&x>w[0]-1&&x<w[2]+1&&z>w[1]-1&&z<w[3]+1);
   for(const[x,z]of loungeP)if(okp(x,z)&&z<z1-.6)lounge(x,z,0);
   const umb=(x,z,c)=>{cyl(G,x,yd,z,.04,.04,2.3,DK,5);for(let i=0;i<8;i++){const a=i/8*TAU,b=(i+1)/8*TAU,k=i%2?WHT:c;G.tri([x,yd+2.55,z],[x+Math.cos(a)*1.3,yd+2.2,z+Math.sin(a)*1.3],[x+Math.cos(b)*1.3,yd+2.2,z+Math.sin(b)*1.3],[0,1,0],k)}};
   [[lx0+4,z1-5],[lx0+11,z1-5],[lx0+18,z1-5],[lcx-8,z1-4],[lcx,z1-3.5],[lcx+8,z1-4],[ex0+3,z1-4],[ex0+11,z1-4]].forEach(([x,z],i)=>umb(x,z,i%2?OR:col('#2f6bb0')));
   const guard=(x,z,r)=>{for(const[a,b]of[[-.45,-.45],[.45,-.45],[-.45,.45],[.45,.45]])box(G,x+a,yd,z+b,.07,1.9,.07,WHT);box(G,x,yd+1.9,z,1.2,.08,1.2,OR);box(G,x,yd+2.0,z-.5*Math.cos(r),1.2,.5,.08,OR);for(let k=0;k<5;k++)box(G,x-.55,yd+.3+k*.35,z+.5,.04,.04,.7,WHT)};
   guard(lx0+11,z0+.8,0);guard(lcx+9,z0+1.5,0);guard(ex0+7,ez0-1.5,0);
   /* fence on the north, east, west sides; the south side is Gregory's own wall. Open gate gaps at the west end */
   const fx=(a,b,c,e)=>{const L=Math.hypot(c-a,e-b),n=Math.max(1,Math.round(L/3)),r=Math.atan2(e-b,c-a);for(let i=0;i<=n;i++)box(G,a+(c-a)*i/n,yd,b+(e-b)*i/n,.1,2.2,.1,DK);box(G,(a+c)/2,yd+2.15,(b+e)/2,L,.07,.07,DK,r);box(G,(a+c)/2,yd+.05,(b+e)/2,L,.05,.05,DK,r);return[a,b,c,e,L,r]};
   const FN=[fx(x0,z0,x1,z0),fx(x1,z0,x1,z1),fx(x0+8,z0,x0,z0),fx(x0,z0,x0,z1-9)];
   addG(G,mats.r);
   /* chain-link panels (transparent) */
   const NG=new Geo(),NC=col('#9aa3a8');for(const[a,b,c,e]of[[x0,z0,x1,z0],[x1,z0,x1,z1],[x0,z0,x0,z1-9]]){NG.quad([a,yd+.1,b],[a,yd+2.15,b],[c,yd+2.15,e],[c,yd+.1,e],[0,1,0],NC)}
   const nm=new T.Mesh(NG.build(),new T.MeshLambertMaterial({vertexColors:true,transparent:true,opacity:.28,side:T.DoubleSide,depthWrite:false}));scene.add(nm);
   /* water: one translucent sheet per pool */
   const WM=new T.MeshLambertMaterial({color:'#4db9d3',transparent:true,opacity:.62,depthWrite:false,side:T.DoubleSide}),WG=new Geo();
   for(const w of wat){if(w.length===4){WG.quad([w[0],yd+.12,w[1]],[w[0],yd+.12,w[3]],[w[2],yd+.12,w[3]],[w[2],yd+.12,w[1]],UP,WH)}else{const[,cx,cz,r,y]=w;for(let i=0;i<20;i++){const a=i/20*TAU,b=(i+1)/20*TAU;WG.tri([cx,y+.03,cz],[cx+Math.cos(a)*r,y+.03,cz+Math.sin(a)*r],[cx+Math.cos(b)*r,y+.03,cz+Math.sin(b)*r],UP,WH)}}}
   for(let i=0;i<lp.length;i++){const a=lp[i],b=lp[(i+1)%lp.length];WG.tri([lcx,yd+.12,lcz],[a[0],yd+.12,a[1]],[b[0],yd+.12,b[1]],UP,WH)}
   const wm=new T.Mesh(WG.build(),WM);wm.renderOrder=2;scene.add(wm);
   /* sign on the fence */
   const sg=new T.Mesh(new T.PlaneGeometry(9,1.5),new T.MeshBasicMaterial({map:signTex('GREGORY AQUATIC COMPLEX','#15233f','#ffffff')}));sg.position.set((x0+x1)/2-10,yd+3.1,z0-.15);sg.rotation.y=Math.PI;sg.scale.set(1,1,1);scene.add(sg);
   const sg2=sg.clone();sg2.position.z=z0+.15;sg2.rotation.y=0;scene.add(sg2);
   window.__aqua={x0,x1,z0,z1,yd,pools,door:[x0-1,z1-6]};
  }}
 else if(!EQ)console.warn('39e-rec: pool equipment building not found; aquatic complex not drawn')}
