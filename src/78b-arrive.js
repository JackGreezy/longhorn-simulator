/* ---------- arriving by teleport: a tap on a building that can be entered puts you inside it, any other building puts you at its edge on a walkable spot ---------- */
const bldAt=(x,z)=>{let best=null;for(const b of blds){if(Math.abs(b.cx-x)>170||Math.abs(b.cz-z)>170)continue;if(insideP(b.poly,x,z)&&!(b.holes||[]).some(h=>insideP(h,x,z))&&(!best||b.roof>best.roof))best=b}return best};
/* a spot is safe when it is off every footprint and clear of walls */
const safeSpot=(x,z)=>{if(free(x,z)&&!bldAt(x,z)&&!wallAt(x,z,.7,Y(x,z)+1))return{x,z};for(let r=2;r<14;r+=2)for(let a=0;a<12;a++){const X=x+Math.cos(a/12*TAU)*r,Z=z+Math.sin(a/12*TAU)*r;if(X>westWalkBound(Z,20)&&X<X1-20&&Z>Z0+20&&Z<Z1-20&&free(X,Z)&&!bldAt(X,Z)&&!wallAt(X,Z,.7,Y(X,Z)+1))return{x:X,z:Z}}const n=near(x,z);return{x:n.x,z:n.z}};
/* Only advertised, explicitly enabled interiors can be entered from a pin. */
function wayIn(b){
 if(!b||!canEnterBuilding(b.code)||targets[b.code]?.b!==b)return null;
 const door=b.door||b.doors?.[0],spot=door?{x:door[0],z:door[1]}:targets[b.code].n;
 return {...spot,go:()=>enter(b.code)};
}
/* used by the map pin: x,z is the spot that was tapped */
function arrive(x,z,bb){const b=bb||bldAt(x,z),w=b&&!st.leg?wayIn(b):null;if(ins)leave();if(!w){teleport(x,z);return}
 const o=safeSpot(w.x,w.z);teleport(o.x,o.z);try{w.go()}catch(e){console.warn('arrive',e)}if(!ins)toast('You are at the door of '+(b.name||'the building')+'.',2)}
