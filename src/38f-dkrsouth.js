/* ---------- DKR south side: Moncrief-Neuhaus Athletic Center and the South End Zone building get cornice bands, entry canopies, rooftop screens and plain lettering ---------- */
{const G=new Geo(),sol=new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide}),or=C('#bf5700'),cr=C('#e6dfcf'),dk=C('#2b3238');
 const quad=(a,b,y0,y1,o,n,c)=>{const q=(p,y)=>[p[0]+n[0]*o,y,p[1]+n[1]*o];G.quad(q(a,y0),q(b,y0),q(b,y1),q(a,y1),[n[0],0,n[1]],c)};
 const edges=b=>{const p=b.poly,out=[];for(let i=0;i<p.length;i++){const a=p[i],c=p[(i+1)%p.length],L=Math.hypot(c[0]-a[0],c[1]-a[1]);if(L<.5)continue;out.push({a,c,L,n:[(c[1]-a[1])/L,-(c[0]-a[0])/L]})}return out};
 const sign=(txt,x,y,z,w,rotY)=>{const t=canvas(512,96,(g,W,H)=>{g.fillStyle='#bf5700';g.fillRect(0,0,W,H);g.fillStyle='#fff';g.font='800 44px Arial,sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillText(txt,W/2,H/2+2,490)});const m=new T.Mesh(new T.PlaneGeometry(w,w*96/512),new T.MeshLambertMaterial({map:t,side:T.DoubleSide}));m.position.set(x,y,z);m.rotation.y=rotY;scene.add(m)};
 const dress=(b,txt,face)=>{if(!b)return;const E=edges(b);let best=null,bs=-9;for(const e of E){const s=e.n[0]*face[0]+e.n[1]*face[1]+Math.min(e.L,60)/200;if(s>bs){bs=s;best=e}}
  for(const e of E){quad(e.a,e.c,b.roof-1.6,b.roof-.7,.1,e.n,or);quad(e.a,e.c,b.roof-.7,b.roof+.25,.05,e.n,cr);G.quad([e.a[0]+e.n[0]*.05,b.roof+.25,e.a[1]+e.n[1]*.05],[e.c[0]+e.n[0]*.05,b.roof+.25,e.c[1]+e.n[1]*.05],[e.c[0],b.roof+.25,e.c[1]],[e.a[0],b.roof+.25,e.a[1]],UP,cr)}
  if(best){const mx=(best.a[0]+best.c[0])/2,mz=(best.a[1]+best.c[1])/2,n=best.n,rot=Math.atan2(n[0],n[1]),y0=b.mid+.1,cw=12;
   /* entry canopy on posts and a dark glass doorway */
   box(G,mx+n[0]*2.2,y0+4.2,mz+n[1]*2.2,cw,.4,4.6,or,Math.atan2(n[0],-n[1]));for(const s of[-1,1])box(G,mx+n[0]*4.2-n[1]*s*5.4,y0,mz+n[1]*4.2+n[0]*s*5.4,.35,4.3,.35,cr);box(G,mx+n[0]*.15,y0,mz+n[1]*.15,cw-2,3.8,.3,dk,Math.atan2(n[0],-n[1]));
   sign(txt,mx+n[0]*.35,b.roof-4,mz+n[1]*.35,18,rot)}
  /* rooftop screen walls and units */
  for(let i=0;i<3;i++){const q=E[(i*Math.max(1,E.length/3))|0];if(!q)continue;const x=(q.a[0]+q.c[0])/2-q.n[0]*6,z=(q.a[1]+q.c[1])/2-q.n[1]*6;box(G,x,b.roof+.25,z,6,2.2,3.5,C('#9aa0a4'),Math.atan2(q.c[1]-q.a[1],q.c[0]-q.a[0]))}};
 dress(blds.find(b=>b.name==='Moncrief-Neuhaus Athletic Center'),'MONCRIEF-NEUHAUS ATHLETIC CENTER',[-1,0]);
 dress(blds.find(b=>b.name==='South End Zone'),'SOUTH END ZONE',[0,1]);
 if(G.p.length){const m=new T.Mesh(G.build(),sol);m.castShadow=true;scene.add(m)}}
