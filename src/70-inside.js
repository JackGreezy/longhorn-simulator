/* ---------- building interiors ---------- */
let ins=null,stadiumEntryPrompt=()=>null;
const FL=r=>{const m=/(\d)/.exec(r);return m?+m[1]:1};
function floorsOf(k){const f={};for(const r of ROOMS[k]||[])(f[FL(r)]??=[]).push(r);return f}
const CUSTOM_IN={};

const entryLabels={DKR:'Explore stadium preview',PCL:'Enter PCL Level 2'};
const canEnterBuilding=key=>Object.hasOwn(entryLabels,key)&&Object.hasOwn(CUSTOM_IN,key);
const publicFloorPlans={
  DKR:'https://texaslonghorns.com/sports/2026/9/2/DKRmap',
  PCL:'https://www.lib.utexas.edu/visit-us/locations/pcl/floor-plan',
  MAI:'https://www.lib.utexas.edu/visit-us/locations/life-science/call-numbers-ada-information',
  UNB:'https://universityunions.utexas.edu/visit/texas-union/floor-plan-maps',
  WCP:'https://universityunions.utexas.edu/visit/wcp',
};
function enter(k){
  if(!canEnterBuilding(k)||!targets[k])return false;
  return CUSTOM_IN[k]()!==false;
}
function dispose(){ins.scene.traverse(o=>{if(o===me.g||me.g.getObjectById(o.id))return;if(o.geometry)o.geometry.dispose();const m=o.material;if(m)for(const x of[].concat(m)){if(x.map)x.map.dispose();x.dispose()}});scene.add(me.g)}
function leave(){if(!ins)return;const o=ins.out;dispose();ins=null;$('mini').hidden=false;me.x=o.x;me.z=o.z;me.y=o.y;me.yaw=o.yaw+Math.PI;camYaw=me.yaw;me.v=0;collide(me)}
function insCollide(){for(let n=0;n<3;n++)for(const a of ins.segs){const[d,ex,ez]=segDist(me.x,me.z,a);if(d<.45&&d>1e-6){me.x+=ex/d*(.45-d);me.z+=ez/d*(.45-d)}}}
function insTick(){
  if(ins&&ins.tick)return ins.tick();
  return null;
}
