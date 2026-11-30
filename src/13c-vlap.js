/* Victory Lap (504 W 24th): the mapped outline is the roof over an iron gallery, so the walls sit inside it. Local frame: e = east along the north wall, s = south. Checked against the venue's own photos. */
const VLF={o:[-320.5,-218.7],e:[.996,.0893],s:[-.0893,.996],W:20.3,D:25.4,at(e,s){return[this.o[0]+this.e[0]*e+this.s[0]*s,this.o[1]+this.e[1]*e+this.s[1]*s]}};
{const a=blds.find(b=>b.name==='Victory Lap'),b=blds.find(q=>q.name==='Starbucks'&&Math.hypot(q.cx+307,q.cz+204)<22),g=blds.find(q=>!q.name&&Math.hypot(q.cx+306,q.cz+231)<9);VLF.ok=!!(a&&b);
 const fill=(poly,v)=>{let x0=1e9,x1=-1e9,z0=1e9,z1=-1e9;for(const p of poly){x0=Math.min(x0,p[0]);x1=Math.max(x1,p[0]);z0=Math.min(z0,p[1]);z1=Math.max(z1,p[1])}for(let x=x0;x<=x1+RES;x+=RES)for(let z=z0;z<=z1+RES;z+=RES){const k=gi(x,z);if(k<0)continue;const cx=X0+(Math.floor((x-X0)/RES)+.5)*RES,cz=Z0+(Math.floor((z-Z0)/RES)+.5)*RES;let c=false;for(let i=0,j=poly.length-1;i<poly.length;j=i++){const p=poly[i],q=poly[j];if((p[1]>cz)!==(q[1]>cz)&&cx<(q[0]-p[0])*(cz-p[1])/(q[1]-p[1])+p[0])c=!c}if(c)hgt[k]=v}};VLF.fill=fill;
 if(VLF.ok){for(const q of[a,b])fill(q.poly,-99);const top=Math.max(a.mid,b.mid)+6.7;
  a.poly=[VLF.at(10.2,-.4),VLF.at(10.2,23.2),VLF.at(2.1,23.2),VLF.at(2.1,-.4)];b.poly=[VLF.at(18.2,-.4),VLF.at(18.2,23.2),VLF.at(10.2,23.2),VLF.at(10.2,-.4)];
  for(const q of[a,b]){q.tiers=[];q.tiles=[];q.roof=q.top=top;q.cx=q.cz=0;for(const p of q.poly){q.cx+=p[0]/4;q.cz+=p[1]/4}q.forceSt='vlap';fill(q.poly,top)}
  VLF.top=top;fill([VLF.at(-17.3,21.2),VLF.at(-10.7,21.2),VLF.at(-10.7,24),VLF.at(-17.3,24)],top)}
 if(g){g.name='Lago Vista Film Lab';g.forceSt='black'}
 for(const[e,s]of[[-23.4,3],[-23.3,8],[-9,-5]]){const p=VLF.at(e,s);if(free(p[0],p[1])&&!trees.some(t=>Math.hypot(t[0]-p[0],t[1]-p[1])<4))trees.push([p[0],p[1],7.5,0,2.7,1])}}
