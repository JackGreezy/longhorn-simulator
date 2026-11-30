/* Real trees for the sorority houses rebuilt in 38k1 (pushed early so they join inTrees): six Italian cypress in front of the Delta Gamma arcade, two crepe myrtles on the Tri Delta lawn. Positions from the photos (see data-prep/sororities.md). */
{const put=(x,z,h,r)=>{if(free(x,z)&&!trees.some(t=>Math.hypot(t[0]-x,t[1]-z)<1.2))trees.push([x,z,h,0,r,1])};
 for(const e of[-9.2,-4.4,-.7,2.4,5.8,10])put(-486.5-e*.09,-315+e,6.6,.8);
 for(const[e,h]of[[-4.4,5.4],[4.6,5.8]])put(-285-e,-637,h,1.7)}
