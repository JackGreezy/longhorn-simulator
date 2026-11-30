/* ---------- 13e: leafy trees for the rebuilt fraternity houses (38k2-frats.js). Positions are in each house's front frame (R right of the front as seen from the street, S outward), pushed into `trees` like 13c-vlap does: [x,z,height,0,crown radius,1]. Oaks follow the photographs; see data-prep/frats.md. ---------- */
{try{
const pipP=(p,x,z)=>{let c=false;for(let i=0,j=p.length-1;i<p.length;j=i++){const a=p[i],b=p[j];if((a[1]>z)!==(b[1]>z)&&x<(b[0]-a[0])*(z-a[1])/(b[1]-a[1])+a[0])c=!c}return c};
const onRd=(x,z)=>ways.some(w=>{if(w.cls!=='r')return false;for(let i=0;i+1<w.p.length;i++){const a=w.p[i],c=w.p[i+1];if(Math.abs(x-(a[0]+c[0])/2)>Math.abs(c[0]-a[0])/2+w.w||Math.abs(z-(a[1]+c[1])/2)>Math.abs(c[1]-a[1])/2+w.w)continue;if(hsd(x,z,a,c)<w.w/2+1)return true}return false});
/* name, anchor + front hint (same as 38k2), trees [R,S,height,crown radius] */
const GT=[
 ['Sigma Alpha Mu',-928.5,-396.9,0,1,[[-4,4.2,3.4,1.3],[-1.6,5,3.0,1.1],[3,5.2,2.8,1.0],[22,5.4,3.0,1.1],[37,2,11,5.0],[-10.5,-6,10,4.2]]],
 ['Kappa Alpha Order',-912.7,-494.8,-1,0,[[-4,14,12,6.0],[24,13,12,6.2],[-9,-3,10,4.5]]],
 ['Phi Gamma Delta',-130.3,-676.4,0,1,[[-9,12,13,6.2],[29,10,12,6.0],[12,-24,11,5.0]]],
 ['Kappa Sigma',-877.7,-559.0,0,1,[[-6,5,10,4.5]]],
 ['Phi Kappa Psi',-328.5,-392.7,-1,0,[[4,3.9,4.4,1.6],[12.5,3.9,4.4,1.6],[21,3.9,4.4,1.6],[29.5,3.9,4.4,1.6],[38,3.9,4.4,1.6]]],
 ['Beta Upsilon Chi',-1145.1,-237.1,-1,0,[[-5,6,6,2.6],[-5,22,6,2.6]]],
 ['Theta Chi',677.8,-368.3,0,1,[[-2.5,6,6.5,2.4],[14.5,5,6.5,2.4]]]];
let n=0;
for(const[name,ax,az,hx_,hz_,list]of GT){const h=HOUSES.find(q=>q.n===name);if(!h||!h.b||!h.b.poly)continue;const P=h.b.poly;let be=null,bl=-1;
 P.forEach((a,i)=>{const c=P[(i+1)%P.length],L=Math.hypot(c[0]-a[0],c[1]-a[1]);if(L<3)return;let nx=(c[1]-a[1])/L,nz=-(c[0]-a[0])/L;if(pipP(P,(a[0]+c[0])/2+nx*.6,(a[1]+c[1])/2+nz*.6)){nx=-nx;nz=-nz}if(nx*hx_+nz*hz_<.8)return;if(hsd(ax,az,a,c)>4)return;if(L>bl){bl=L;be=[nx,nz]}});
 if(!be)continue;const sx=be[0],sz=be[1],rx=sz,rz=-sx;
 for(const[R,S,ht,r]of list){const x=ax+rx*R+sx*S,z=az+rz*R+sz*S;if(!free(x,z)||onRd(x,z)||trees.some(t=>Math.hypot(t[0]-x,t[1]-z)<3))continue;trees.push([x,z,ht,0,r,1]);n++}}
console.log('13e greek trees',n)}catch(e){console.warn('13e greek trees skipped',e)}}
