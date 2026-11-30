/* ---------- arriving by teleport: a tap on a building that can be entered puts you inside it, any other building puts you at its edge on a walkable spot ---------- */
const bldAt=(x,z)=>{let best=null;for(const b of blds){if(Math.abs(b.cx-x)>170||Math.abs(b.cz-z)>170)continue;if(insideP(b.poly,x,z)&&!(b.holes||[]).some(h=>insideP(h,x,z))&&(!best||b.roof>best.roof))best=b}return best};
/* a spot is safe when it is off every footprint and clear of walls */
const safeSpot=(x,z)=>{if(free(x,z)&&!bldAt(x,z)&&!wallAt(x,z,.7,Y(x,z)+1))return{x,z};for(let r=2;r<14;r+=2)for(let a=0;a<12;a++){const X=x+Math.cos(a/12*TAU)*r,Z=z+Math.sin(a/12*TAU)*r;if(X>westWalkBound(Z,20)&&X<X1-20&&Z>Z0+20&&Z<Z1-20&&free(X,Z)&&!bldAt(X,Z)&&!wallAt(X,Z,.7,Y(X,Z)+1))return{x:X,z:Z}}const n=near(x,z);return{x:n.x,z:n.z}};
const GYM_IN=new Set(['GRE','BEL','AHG','MOODY','Recreational Sports Center','Lee and Joe Jamail Texas Swimming Center','Basketball and Rowing Training Facility','Moncrief-Neuhaus Athletic Center']);
/* returns a function that takes you inside b, or null */
function wayIn(b){if(!b)return null;const k=Object.keys(targets).find(q=>targets[q].b===b);
 if(/^Texas State Capitol/.test(b.name||'')&&typeof CAPDOORS!=='undefined'&&CAPDOORS[0]){const d=CAPDOORS[0];return{x:d.x,z:d.z,go:()=>enterCapitol(d.k)}}
 if(typeof DORMS!=='undefined')for(const q in DORMS)if(DORMS[q].b===b)return{x:DORMS[q].x+DORMS[q].nx*2.4,z:DORMS[q].z+DORMS[q].nz*2.4,go:()=>enterDorm(q)};
 const c=b.code||b.name;if(CUSTOM_IN[c]&&!targets[c])return{x:b.cx,z:b.cz,go:()=>CUSTOM_IN[c]()};
 if(!k)return null;const d=b.door||(b.doors&&b.doors[0]),s=d?{x:d[0],z:d[1]}:targets[k].n;
 if(GYM_IN.has(k))return{...s,go:()=>enterGym(k)};if(CUSTOM_IN[k]||d||(b.code&&b.code!=='DKR'&&!b.garage))return{...s,go:()=>enter(k)};return null}
/* used by the map pin: x,z is the spot that was tapped */
function arrive(x,z,bb){const b=bb||bldAt(x,z),w=b&&!st.leg&&!(b.code==='DKR'&&!CUSTOM_IN.DKR)?wayIn(b):null;if(ins)leave();if(!w){teleport(x,z);return}
 const o=safeSpot(w.x,w.z);teleport(o.x,o.z);try{w.go()}catch(e){console.warn('arrive',e)}if(!ins)toast('You are at the door of '+(b.name||'the building')+'.',2)}
