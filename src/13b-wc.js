/* West Campus data corrections (2026-11-29). Runs right after 13-osm2 and before 14c/14d/20-graph/29/30, so the
   collision grid, walls, targets, labels and facades all see the fixed buildings. The base lidar is the 2017 Austin
   survey, so towers finished 2018-2026 show up short, missing or unnamed. Evidence: data-prep/wc-buildings.md.
   Exports: WC_LABELS [[name,x,z,h,kind]]. */
const WC_LABELS=[];
{
 const pip=(p,x,z)=>{let c=false;for(let i=0,j=p.length-1;i<p.length;j=i++){const a=p[i],b=p[j];if((a[1]>z)!==(b[1]>z)&&x<(b[0]-a[0])*(z-a[1])/(b[1]-a[1])+a[0])c=!c}return c};
 const area=p=>{let a=0;for(let i=0;i<p.length;i++){const q=p[(i+1)%p.length];a+=p[i][0]*q[1]-q[0]*p[i][1]}return a/2};
 /* same mitre inset as 30-world (that file runs later) */
 const inset=(poly,d)=>{const n=poly.length,out=[],N=poly.map((p,i)=>{const q=poly[(i+1)%n],L=Math.hypot(q[0]-p[0],q[1]-p[1])||1;return[(q[1]-p[1])/L,-(q[0]-p[0])/L]});
  for(let i=0;i<n;i++){const a=N[(i+n-1)%n],b=N[i],k=1+a[0]*b[0]+a[1]*b[1];if(k<.25)return null;out.push([poly[i][0]-(a[0]+b[0])/k*d,poly[i][1]-(a[1]+b[1])/k*d])}
  for(let i=0;i<n;i++){const p=poly[i],q=poly[(i+1)%n],r=out[i],s=out[(i+1)%n];if((q[0]-p[0])*(s[0]-r[0])+(q[1]-p[1])*(s[1]-r[1])<0)return null}
  return out};
 const dirty=[];
 const bbox=p=>{let a=1e9,b=-1e9,c=1e9,d=-1e9;for(const q of p){a=Math.min(a,q[0]);b=Math.max(b,q[0]);c=Math.min(c,q[1]);d=Math.max(d,q[1])}return[a,b,c,d]};
 const finish=b=>{b.top=Math.max(b.roof,...b.tiers.map(t=>t.y1),...b.tiles.map(t=>t.e+t.rise));let x=0,z=0;for(const p of b.poly){x+=p[0];z+=p[1]}b.cx=x/b.poly.length;b.cz=z/b.poly.length;dirty.push(bbox(b.poly))};
 /* published heights where known, else 4.8 m podium + 3.1 m per extra storey */
 const HS=n=>4.8+3.1*(n-1);
 /* raise/lower the building containing (x,z) to H metres above its floor; tower!=0 puts a tier of that many metres of inset on a podium */
 const retall=(x,z,H,o={})=>{const b=blds.find(q=>pip(q.poly,x,z));if(!b)return null;
  b.tiles=[];b.tiers=[];
  if(o.pod&&H>o.pod+10){let ring=null;for(const d of[o.inset||8,6,4,3,2])if(!ring){ring=inset(b.poly,d);if(ring&&Math.abs(area(ring))<Math.abs(area(b.poly))*.2)ring=null}
   if(ring){b.roof=b.mid+o.pod;b.tiers=[{y0:b.roof,y1:b.mid+H,s:[[ring]]}]}else b.roof=b.mid+H}
  else b.roof=b.mid+H;
  if(o.name)b.name=o.name;if(o.st)b.forceSt=o.st;if(o.col)b.col=o.col;b.src=(b.src||'')+'+wc';finish(b);return b};

 /* Historic Parker House occupies the tract front. Keep its measured roof. */
 const parker=blds.find(b=>pip(b.poly,-535.15,-274.4));
 if(parker&&!parker.name){parker.name='Parker House';parker.forceSt='parker'}
 const foodies=blds.find(b=>pip(b.poly,-539,-235));
 if(foodies&&!foodies.name)foodies.forceSt='fuelshop';
 /* 1. Noble 2500, 2500 San Gabriel (7 storeys, 2022): an unnamed 21 m box was mapped there */
 retall(-828,-394,HS(7),{name:'Noble 2500',st:'modC'});
 /* 2. Villas on 24th, 2313 Rio Grande: 30 storeys, opened 2025; the mapped box was the 18 m pre-construction state */
 retall(-477,-169,91.4);
 /* 3. Yugo Austin Waterloo (Waterloo Tower), 2400 Seton: 30 storeys, 300 ft, 2022 */
 retall(-454,-238,91.4);
 /* Muze, 2100 Nueces: OSM outline predates the 18-storey student tower. */
 retall(-473,205,HS(18),{name:'Muze',pod:HS(4),inset:4});
 /* 4. Rise at West Campus (Nueces Tower), 2206 Nueces: 26 storeys, 2023/24; podium plus tower */
 retall(-451,35,HS(26),{pod:HS(5),inset:9});
 /* 5. Union on San Antonio, 2011 San Antonio: 29 storeys with the parish below, 2024; lidar saw the old parish lot */
 /* collision grid: clear and re-raster every touched area (10-data filled it before this file ran) */
 for(const bb of dirty){const x0=bb[0]-3,x1=bb[1]+3,z0=bb[2]-3,z1=bb[3]+3;
  for(let j=Math.max(0,(z0-Z0)/RES|0);j<=Math.min(GH-1,(z1-Z0)/RES|0);j++)for(let i=Math.max(0,(x0-X0)/RES|0);i<=Math.min(GW-1,(x1-X0)/RES|0);i++)hgt[j*GW+i]=-99;
  for(const b of blds){if(b.code==='DKR')continue;const c=bbox(b.poly);if(c[1]<x0||c[0]>x1||c[3]<z0||c[2]>z1)continue;
   raster([b.poly,...b.holes],b.roof);for(const t of b.tiers)for(const s of t.s)raster(s,t.y1);for(const t of b.tiles)raster(t.ov,t.e)}}

 /* labels for every apartment, dorm, co-op and church so the minimap and signs can name them */
 const CH=/Church|Chapel|Mosque|Hillel|Chabad|Wesley|Intervarsity|Congregational|Methodist|Baptist|Presbyterian|Christian|Latter|Catholic|Saint Austin|St\. Austin/;
 const CO=/Co-?op|Cooperative|Guild/;
 const DO=/Dormitory|Dorm\b|Residence Hall|Scottish Rite|Kinsolving|Jester|Brackenridge|Blanton Dorm|Hall$/;
 const AP=/Apartment|Nob Hill|Pease Parkside|Axis West Campus|24 Longview|Villas|Yugo|Quarters|Rambler|Castilian|Dobie|Standard|Mark Austin|Union on|Rise at|Moontower|Skyloft|Ion Austin|Callaway|Inspire|^21 |Nine at|Twenty Two|Block on|The Block|Texan|Avia|HillTop|Torre|Pointe|Crest at|Signature|Icon|Noble|Flats|Envoy|Diplomat|Palmetto|Condominium|Nueces House|2400 Nueces|Hardin House|Goodall|Kenney|Folk House|Waterford|Cambridge/;
 for(const b of blds){if(!b.name||/Garage|Scientology/.test(b.name)||b.cx>-250||b.cx<-1170||b.cz<-820||b.cz>565)continue;
  const k=CH.test(b.name)?'church':CO.test(b.name)?'coop':AP.test(b.name)?'apt':DO.test(b.name)?'dorm':null;if(!k)continue;
  WC_LABELS.push([b.name,Math.round(b.cx*10)/10,Math.round(b.cz*10)/10,Math.round((b.top-b.mid)*10)/10,k])}
}
