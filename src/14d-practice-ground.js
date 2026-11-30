/* ---------- football training complex site: two terraces cut into the slope (built in 35c); the old practice bubble is rebuilt there as an inflated dome, so drop its plain box ---------- */
const PFX={site:[[598,532],[711,562],[691,633],[695,643],[680,674],[534,632],[574,586]],deg:105.5,cx:640.43,cz:608.86};
{const th=PFX.deg*Math.PI/180,a=[Math.cos(th),Math.sin(th)],b=[-a[1],a[0]];
 PFX.a=a;PFX.b=b;
 PFX.w=(u,v)=>[PFX.cx+a[0]*u+b[0]*v,PFX.cz+a[1]*u+b[1]*v];
 PFX.loc=(x,z)=>[(x-PFX.cx)*a[0]+(z-PFX.cz)*a[1],(x-PFX.cx)*b[0]+(z-PFX.cz)*b[1]];
 const med=p=>{const q=[];for(let u=p.u0;u<=p.u1;u+=6)for(let v=p.v0;v<=p.v1;v+=6){const c=PFX.w(u,v);q.push(Y(c[0],c[1]))}q.sort((x,y)=>x-y);return q[q.length>>1]};
 /* One podium: the outdoor field sits on a four-level garage deck level with the indoor hall floor (garage-style doors join them); the deck is cut into the hill on the east side and stands on a retaining/garage wall on the San Jacinto (west) side. */
 PFX.deck={u0:-60,u1:51,v0:-55,v1:60};PFX.hall={u0:-60,u1:51,v0:-55,v1:-4};PFX.field={u0:-60,u1:51,v0:-4,v1:60};
 PFX.deck.y=med({u0:-60,u1:51,v0:-55,v1:-25})+.2;PFX.hall.y=PFX.field.y=PFX.deck.y;
 {const p=PFX.deck,uc=(p.u0+p.u1)/2,vc=(p.v0+p.v1)/2,hl=(p.u1-p.u0)/2,hw=(p.v1-p.v0)/2,S=1.5;
  for(let j=Math.max(1,(PFX.cz-Z0-140)/HS|0);j<=Math.min(HZ-2,(PFX.cz-Z0+140)/HS|0);j++)for(let i=Math.max(1,(PFX.cx-X0-170)/HS|0);i<=Math.min(HX-2,(PFX.cx-X0+170)/HS|0);i++){
   const q=PFX.loc(X0+i*HS,Z0+j*HS),dd=Math.hypot(Math.max(Math.abs(q[0]-uc)-hl,0),Math.max(Math.abs(q[1]-vc)-hw,0));
   if(dd<S){let t=1-dd/S;t=t*t*(3-2*t);HT[j*HX+i]=HT[j*HX+i]*(1-t)+p.y*t}}}
 const ib=blds.findIndex(q=>q.name==='Indoor Practice Facility');if(ib>=0)blds.splice(ib,1)}
