await loading?.phase(62,'Paving streets and sidewalks…');
/* ---------- crisp streets: asphalt, curbs, gutters and walks as geometry, so edges run straight ---------- */
{const step=(p,d)=>{const q=[];for(let i=0;i+1<p.length;i++){const L=Math.hypot(p[i+1][0]-p[i][0],p[i+1][1]-p[i][1]),n=Math.max(1,Math.ceil(L/d));for(let k=0;k<n;k++)q.push([lerp(p[i][0],p[i+1][0],k/n),lerp(p[i][1],p[i+1][1],k/n)])}q.push(p.at(-1));return q};
 /* join split ways of the same street so bends and widths stay continuous */
 const R0=ways.filter(w=>w.cls==='r'&&w.w>=5&&w.w<14&&!w.deck&&!w.br&&w.name!=='Purple Heart Trail'&&w.p.length>1&&!onHwy(w.p[0][0],w.p[0][1]));
 const K=p=>p[0].toFixed(0)+','+p[1].toFixed(0),ends=new Map();for(const w of R0)if(w.name)for(const e of[w.p[0],w.p.at(-1)]){const k=w.name+'|'+Math.round(w.w)+'|'+K(e);(ends.get(k)||ends.set(k,[]).get(k)).push(w)}
 const used=new Set(),RUN=[];for(const w of R0){if(used.has(w))continue;used.add(w);let p=w.p.slice();if(w.name)for(let dir=0;dir<2;dir++){for(let g=0;g<60;g++){const e=p.at(-1),n=(ends.get(w.name+'|'+Math.round(w.w)+'|'+K(e))||[]).find(o=>!used.has(o));if(!n)break;used.add(n);const q=K(n.p[0])===K(e)?n.p:n.p.slice().reverse();p=p.concat(q.slice(1))}p.reverse()}RUN.push({w:w.w,name:w.name,p})}
 /* smooth only real kinks: drop points that wobble less than 0.6 m off the line */
 const simp=(p,e)=>{if(p.length<3)return p;let m=0,k=0;const a=p[0],b=p.at(-1);for(let i=1;i+1<p.length;i++){const d=segDist(p[i][0],p[i][1],[a[0],a[1],b[0],b[1]])[0];if(d>m){m=d;k=i}}return m>e?[...simp(p.slice(0,k+1),e).slice(0,-1),...simp(p.slice(k),e)]:[a,b]};
 const A=new Map(),Cb=new Map(),Wk=new Map(),cell2=(M,x,z)=>{const k=Math.floor(x/280)+'|'+Math.floor(z/280);return M.get(k)||M.set(k,new Geo()).get(k)};
 const asp=C('#74777b'),cur=C('#c9c5bb'),wlk=C('#d8d1c2'),inB=(x,z)=>x>X0+4&&x<X1-4&&z>Z0+4&&z<Z1-4;
 /* strip between offsets a and b, with mitred joints */
 const strip=(M,p,a,b,col,lift,tu,cells=1)=>{const q=step(p,2.4);let pr=null,acc=0;for(let i=0;i<q.length;i++){const u=q[Math.max(0,i-1)],v=q[Math.min(q.length-1,i+1)];let dx=v[0]-u[0],dz=v[1]-u[1];const l=Math.hypot(dx,dz)||1;dx/=l;dz/=l;if(i)acc+=Math.hypot(q[i][0]-q[i-1][0],q[i][1]-q[i-1][1]);if(!inB(q[i][0],q[i][1])){pr=null;continue}const row=[];for(let k=0;k<=cells;k++){const t=lerp(a,b,k/cells),x=q[i][0]-dz*t,z=q[i][1]+dx*t;row.push([x,Y(x,z)+lift,z,t/tu,acc/tu,free(x,z)])}
   if(pr){const G=cell2(M,q[i][0],q[i][1]);for(let k=0;k<cells;k++){const P=pr[k],Q=pr[k+1],R=row[k+1],S=row[k];if(!P[5]&&!Q[5]&&!R[5]&&!S[5])continue;if(Math.max(P[1],Q[1],R[1],S[1])-Math.min(P[1],Q[1],R[1],S[1])>2.2)continue;const a3=v=>[v[0],v[1],v[2]],u2=v=>[v[3],v[4]];G.tri(a3(P),a3(Q),a3(R),UP,col,u2(P),u2(Q),u2(R));G.tri(a3(P),a3(R),a3(S),UP,col,u2(P),u2(R),u2(S))}}pr=row}};
 for(let run=0;run<RUN.length;run++){
  if(run%32===0&&loading?.frameDue())await loading.phase(62+5*run/RUN.length,'Paving streets and sidewalks…');
  const r=RUN[run],p=simp(r.p,.55),h=r.w/2,off=r.p[0][0]<-185||r.p[0][1]>440||/Guadalupe|Martin Luther|Lavaca|Nueces|Rio Grande|San Antonio/.test(r.name||'');strip(A,p,-h,h,asp,.085,4,Math.max(2,Math.round(r.w/3)));
  // The mapped Old 19th access lane has isolated driveway aprons on the hillside.
  if(r.name==='Old 19th Street')continue;
  for(const c of runs(p))for(const s of[-1,1]){strip(Cb,c,s>0?h-.02:-h-.28,s>0?h+.28:-h+.02,cur,.17,1);if(off&&r.name)strip(Wk,c,s>0?h+.28:-h-2.5,s>0?h+2.5:-h-.28,wlk,.13,1.5)}}
 /* intersections: one clean pad each, with rounded corners */
 for(const L of JUNC.values())for(const j of L){const r=j.w/2+1.4;if(!inB(j.x-r,j.z-r)||!inB(j.x+r,j.z+r)||onHwy(j.x,j.z))continue;const G=cell2(A,j.x,j.z),n=20,y=(x,z)=>Y(x,z)+.095;for(let k=0;k<n;k++){const a=k/n*TAU,b=(k+1)/n*TAU,P=[j.x+Math.cos(a)*r,j.z+Math.sin(a)*r],Q=[j.x+Math.cos(b)*r,j.z+Math.sin(b)*r],m=[j.x+Math.cos(a)*r*.5,j.z+Math.sin(a)*r*.5],o=[j.x+Math.cos(b)*r*.5,j.z+Math.sin(b)*r*.5],v=q=>[q[0],y(q[0],q[1]),q[1]],t=q=>[q[0]/4,q[1]/4],c=[j.x,j.z];G.tri(v(c),v(o),v(m),UP,asp,t(c),t(o),t(m));G.tri(v(m),v(o),v(Q),UP,asp,t(m),t(o),t(Q));G.tri(v(m),v(Q),v(P),UP,asp,t(m),t(Q),t(P))}}
 const put=(M,mat)=>{for(const G of M.values())if(G.p.length){const m=new T.Mesh(G.build(),mat);m.receiveShadow=true;scene.add(m)}};
 put(Wk,gmat(rep(canvas(128,128,(g,w,h)=>{g.fillStyle='#fff';g.fillRect(0,0,w,h);for(let i=0;i<600;i++){g.fillStyle=`rgba(60,55,45,${R()*.08})`;g.fillRect(R()*w,R()*h,2,2)}g.fillStyle='rgba(80,72,58,.35)';g.fillRect(0,0,w,2);g.fillRect(0,0,2,h)})),3));
 put(A,gmat(noiseTex('#ffffff',.2,1400),4));put(Cb,gmat(null,5))}
