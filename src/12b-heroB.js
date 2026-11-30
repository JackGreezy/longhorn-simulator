/* Hand-built fronts on the Drag (shopsB): 38o-shopsB.js draws them, 59g-shopsB.js adds the people. Names here are skipped by the generic/chain sign agent (36e-shops.js reads __HEROB or SHOP_HERO).
   The mapped CVS Pharmacy at the old Varsity Theatre is renamed with a trailing space so the other CVS (by Target) keeps its generic sign. Evidence: data-prep/shops-B.md. */
window.__HEROB=new Set(['University Co-op','Hole in the Wall','CVS Pharmacy ','Target','CVS Pharmacy  ','Einstein Bros. Bagels']);
window.__HEROB_AT=[['University Co-op',-257.3,-8.3,25],['Hole in the Wall',-213.1,-437,25],['CVS Pharmacy ',-240.5,-197,30],['Target',-207.2,280.6,40],['CVS Pharmacy  ',-211.6,282.8,40],['Einstein Bros. Bagels',-223.2,-206.3,15]];
{
 if(typeof pois!=='undefined'&&Array.isArray(pois))for(const q of pois)if(Array.isArray(q)&&q[0]==='po'&&q[3]==='CVS Pharmacy'&&Math.hypot(q[1]+240.5,q[2]+197)<12)q[3]='CVS Pharmacy ';else if(Array.isArray(q)&&q[0]==='po'&&q[3]==='CVS Pharmacy'&&Math.hypot(q[1]+211.6,q[2]-282.8)<12)q[3]='CVS Pharmacy  ';
 for(const S of[typeof SHOP_SKIP!=='undefined'?SHOP_SKIP:null,typeof SHOP_HERO!=='undefined'?SHOP_HERO:null])if(S)for(const n of window.__HEROB)S.add(n);
 /* old Varsity Theatre block (2402 Guadalupe): base volume is lowered 2 m so 38o can build the stepped parapet of the real wall */
 const inP=(p,x,z)=>{let c=false;for(let i=0,j=p.length-1;i<p.length;j=i++){const a=p[i],b=p[j];if((a[1]>z)!==(b[1]>z)&&x<(b[0]-a[0])*(z-a[1])/(b[1]-a[1])+a[0])c=!c}return c};
 const v=blds.find(b=>inP(b.poly,-246,-198));
 if(v&&v.roof-v.mid>8&&!v.code){v.__roof0=v.roof;v.roof=v.top=v.roof-2}
}
