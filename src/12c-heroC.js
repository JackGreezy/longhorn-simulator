/* 12c: businesses outside West Campus that 38p-shopsC.js builds by hand (evidence: data-prep/shops-C.md).
   window.__HEROC = names the generic storefront pass (36-street.js, 36e-shops.js) must leave alone.
   The mapped footprints are lowered to their real wall tops here, so the hand-built gables and parapets in 38p sit on them. */
window.__HEROC=new Set(['Scholz Garten','Texas Chili Parlor','Clay Pit','The Old Bakery and Emporium','Waterloo Records']);
{try{for(const S of[typeof SHOP_SKIP!=='undefined'?SHOP_SKIP:null,typeof SHOP_HERO!=='undefined'?SHOP_HERO:null])if(S)for(const n of window.__HEROC)S.add(n)}catch(e){console.warn('12c',e)}
 /* [name, x, z, wall height above ground]; ground = highest ground under the footprint */
 for(const[nm,x,z,h]of[['Scholz Garten',298,937,4.1],['Texas Chili Parlor',-247,1014,3.9],[null,-273,784,8.0],['The Old Bakery and Emporium',-222,1543,8.4]])try{
  const b=blds.find(q=>(nm===null?!q.name:q.name===nm)&&Math.hypot(q.cx-x,q.cz-z)<(nm===null?14:30));if(!b)continue;
  let g=-1e9;for(const p of b.poly)g=Math.max(g,Y(p[0],p[1]));
  b.roof=b.top=g+h;b.tiers=[];b.tiles=[];b.heroC=nm||'Clay Pit'}catch(e){console.warn('12c',e)}
 /* one new live oak on the Lavaca St sidewalk in front of the Chili Parlor (the photo shows it spreading over the whole front) */
 try{if(blds.some(q=>q.name==='Texas Chili Parlor'))trees.push([-255.8,1011.6,11.5,0,5.2,0])}catch(e){}}
