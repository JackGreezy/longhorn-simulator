const dirKind={cafe:'nearby',bakery:'nearby',pastry:'nearby',ice_cream:'nearby',restaurant:'nearby',fast_food:'nearby',pub:'nearby',bar:'nearby',beverages:'nearby',convenience:'shops',variety_store:'shops',department_store:'shops',pharmacy:'shops',chemist:'shops',bank:'shops',clothes:'shops',shoes:'shops',gift:'shops',copyshop:'shops',computer:'shops',electronics:'shops',fuel:'shops',second_hand:'shops',collector:'shops',bicycle:'transit',place_of_worship:'faith',apartments:'offcampus'};
const dirKindText={cafe:'Cafe or coffee shop',bakery:'Bakery',pastry:'Bakery',ice_cream:'Ice cream',restaurant:'Restaurant',fast_food:'Quick food',pub:'Bar or pub',bar:'Bar',beverages:'Drinks',convenience:'Convenience store',variety_store:'Store',department_store:'Store',pharmacy:'Pharmacy',chemist:'Pharmacy and drugstore',bank:'Bank or credit union',clothes:'Clothing store',shoes:'Shoe store',gift:'Gift shop',copyshop:'Copy, print or shipping',computer:'Computer store',electronics:'Electronics shop',fuel:'Gas station',second_hand:'Thrift shop',collector:'Collectibles',bicycle:'Bike shop',place_of_worship:'Place of worship',apartments:'Private student apartments or housing'};
const dirCatName=id=>(DIR_CATS.find(c=>c[0]===id)||[0,id])[1];
const dirUrl=e=>/^https:\/\//.test(e.url)?e.url:'';
const dirRecordLink=(name,coords)=>DIR_OFFICIAL[name.trim().toLowerCase()]||DIR_PLACE_LINKS[name.trim()+'@'+coords.join(',')]||[];
const dirPagePath=e=>'directory/'+e.cat+'/'+e.slug+'/';
function directoryEntries(pois,stops){
  const all=DIR.map((e,i)=>{
    const point=e.loc?.startsWith('p:')&&pois.find(q=>q[3]===e.loc.slice(2));
    const [url,address,desc]=dirRecordLink(e.name,point?point.slice(1,3):[]);
    return {...e,o:i,url:url||e.url,address,desc:desc||e.desc};
  });
  const have=new Set(all.map(e=>e.name.toLowerCase()));
  const seen=new Set();let o=all.length;
  for(const q of pois){
    if(!Array.isArray(q)||q[0]!=='po'||!q[3])continue;const cat=dirKind[q[4]];if(!cat)continue;
    const key=q[3].trim().toLowerCase()+'@'+Math.round(q[1]/30)+','+Math.round(q[2]/30);
    if(seen.has(key))continue;seen.add(key);
    if(all.some(e=>e.pos!==null&&e.loc==='p:'+q[3]))continue;
    if(have.has(q[3].toLowerCase())&&DIR.some(e=>e.loc==='p:'+q[3]))continue;
    const name=q[3].trim(),xz=[q[1],q[2]],apt=cat==='offcampus';
    const [url,address,desc]=dirRecordLink(name,xz);
    all.push({id:'poi:'+q[3].toLowerCase().replace(/[^a-z0-9]+/g,'-')+':'+Math.round(q[1])+','+Math.round(q[2]),cat,name,loc:null,xz,address,where:apt?'Near UT Austin':'Near campus',desc:desc||(dirKindText[q[4]]||'Mapped place')+' near the University of Texas at Austin.',url,checked:DIR_CHECKED,o:o++,t:q[4],dyn:1});
  }
  for(const q of stops){
    if(!q[3])continue;
    all.push({id:'stop:'+Math.round(q[1])+','+Math.round(q[2]),cat:'transit',name:'Bus stop: '+q[3],loc:null,xz:[q[1],q[2]],where:'Mapped CapMetro stop',desc:'Mapped bus stop. Check CapMetro for current routes and arrival times.',url:'https://www.capmetro.org/',checked:DIR_CHECKED,o:o++,t:'bus capmetro stop',dyn:1});
  }
  const slugFor=e=>e.name.normalize('NFKD').replace(/\p{Mark}/gu,'').toLowerCase().replace(/['’]/g,'').replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
  const used=new Set();
  for(const e of all){
    const base=e.slug||slugFor(e);
    e.slug=base;
    if(used.has(dirPagePath(e)))e.slug=base+'-'+(e.xz?.map(Math.round).join('_')||e.o);
    used.add(dirPagePath(e));
  }
  return all;
}
