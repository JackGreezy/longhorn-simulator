/* mark garages and the buildings that get their own fronts */
const insideP=(p,x,z)=>{let c=false;for(let i=0,j=p.length-1;i<p.length;j=i++){const a=p[i],b=p[j];if((a[1]>z)!==(b[1]>z)&&x<(b[0]-a[0])*(z-a[1])/(b[1]-a[1])+a[0])c=!c}return c};
for(const[n,x,z]of OGAR)for(const b of blds)if(Math.abs(b.cx-x)<70&&Math.abs(b.cz-z)<70&&insideP(b.poly,x,z)&&b.code!=='DKR'){b.garage=b.garage||n||'Parking garage'}
for(const b of blds){if(/Garage/.test(b.name))b.garage=b.name;if(b.garage)b.forceSt='garD';if(/^AT&T Exec/.test(b.name)){b.forceSt='att';b.tiers=b.tiers.slice(0,1)}if(b.code==='MOODY')b.forceSt='moody'}
const GARS=blds.filter(b=>b.garage&&Math.abs(areaOf(b.poly))>350);

/* roof decks measured from lidar; four stored heights were wrong */
for(const[re,r]of[[/^Manor Garage/,41.4],[/^27th Street Garage/,49.9],[/^Brazos Garage/,40.4],[/^East Campus Garage/,55.5],[/^Trinity Garage/,27.5]]){const b=blds.find(b=>re.test(b.name));if(!b)continue;b.roof=b.top=r;b.tiers=[];b.tiles=[];let x0=1e9,x1=-1e9,z0=1e9,z1=-1e9;for(const p of b.poly){x0=Math.min(x0,p[0]);x1=Math.max(x1,p[0]);z0=Math.min(z0,p[1]);z1=Math.max(z1,p[1])}for(let x=x0;x<=x1;x+=RES)for(let z=z0;z<=z1;z+=RES){const k=gi(x,z);if(k>=0&&hgt[k]>-90&&insideP(b.poly,X0+(Math.floor((x-X0)/RES)+.5)*RES,Z0+(Math.floor((z-Z0)/RES)+.5)*RES))hgt[k]=r}}
for(const b of blds)if(b.garage){b.tiers=b.tiers.filter(t=>t.y1-b.roof<4);b.tiles=[]}
for(const b of blds)if(/Moncrief|Neuhaus/.test(b.name))b.forceSt='stad';
