/* Moody Center: shared entrance frame and live oaks. The exterior itself is src/38q-moody.js. Door and frame come from the mapped door (15-doors) on the north-west face, the face the plaza, steps and cantilevered roof corner all open to in the venue's own photos. */
const MDY={ok:false};
try{const b=blds.find(q=>q.code==='MOODY');if(b&&b.poly.length>8){const D=[791.8,520.8],l=Math.hypot(.697,.717),n=[-.697/l,-.717/l];Object.assign(MDY,{ok:true,b,D,n,t:[-n[1],n[0]],LF:(a,c)=>[D[0]-n[1]*a+n[0]*c,D[1]+n[0]*a+n[1]*c]});
 /* clear mapped trees out of the steps and the door lane, then plant live oaks and young shade trees around the plaza */
 const inLane=(x,z)=>{const u=x-D[0],v=z-D[1],a=-n[1]*u+n[0]*v,c=n[0]*u+n[1]*v;return Math.abs(a)<17&&c>-1&&c<17};
 for(let i=trees.length-1;i>=0;i--)if(inLane(trees[i][0],trees[i][1]))trees.splice(i,1);
 for(const[a,c,h,r]of[[-24,21,12.5,6],[29,19,11.5,5.4],[-47,29,10.5,4.8],[42,31,9.5,4.4],[-35,7,5.6,2.3],[35,7.5,5.6,2.3],[-18,27,5.8,2.4],[20,28,5.8,2.4],[-11,39,8.5,3.6]]){const p=MDY.LF(a,c);if(free(p[0],p[1])&&!trees.some(q=>Math.hypot(q[0]-p[0],q[1]-p[1])<4.5))trees.push([p[0],p[1],h,0,r,0])}}}
catch(e){console.error('moody13',e)}
