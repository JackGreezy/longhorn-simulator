/* ---------- 59h: patrons and passers-by at the hand-built businesses of 38p (Scholz Garten, Texas Chili Parlor, Clay Pit, Old Bakery and Emporium).
   Original lines, gentle, nothing about anyone's real tragedies. Patrons stand or sit at the tables and doors 38p drew. ---------- */
Object.assign(LN,{
scholz:`Opened in 1866. The live oaks have heard everybody's plans.|The Saengerrunde built that hall in 1879 for singing. We mostly sing along.|Grab the long table before the game crowd gets here.|Pretzel first, thesis second.|Those string lights come on right when the sky turns orange.|The lyre on the roof is for the singing society, not a harp.|These brick pavers are the best floor on this side of the river.|Sit under the big oak. The shade is worth an acorn on the head.|Bring a jacket, it gets cool out here after four.|German flag, American flag, and our burnt orange flag is in the car.|Somebody save me a seat by the white fence.`.split('|'),
chili:`Bowl of red, extra jalapeños, and keep the crackers coming.|The big pepper out front is how I find it without a map.|Lawmakers eat here and so do students. Nobody argues about the chili.|That oak out front is older than my lease and my patience.|Table for four on the sidewalk, please. I want the shade.|Plank walls, a long bar, and the UT game on. Perfect.|Everybody says it is not too hot until the second bite.|It's a short walk from the Capitol, so the lunch line is real.|I ordered the mild. I regret nothing and also nothing is mild.`.split('|'),
claypit:`This building is from 1886. The garlic naan came later.|Teal doors, tall windows, and I'm already hungry.|The old limestone looks even better when it's lit at night.|Naan or rice? Why not both.|Reserve the table by the second-floor windows if you can.|I always stop on the terrace to look at the stonework.|It's on the National Register. I'm on the waitlist.|You can smell the cumin from the corner of 16th.`.split('|'),
bakery:`This was a bakery in 1876. Now it's local art and handmade gifts.|Look at that white iron lace on the balcony.|One hundred fifty years on Congress and the door still opens.|The little eagle on top has the best view on the avenue.|Local crafts, local artists. I bought a hand-poured candle.|Holiday Stroll is the sixth. I'm in for the sing-along.|You'd miss it if you didn't look up. Please look up.|A small gallery two blocks from the Capitol, and nobody knows.`.split('|')
});
try{const S=SHCW,P=[],cl=['#bf5700','#ffffff','#1f1f22','#e9dcc0','#2f5c9e','#3f6138'];let k=0;
 const put=(x,z,tx,tz,o={},y)=>{k++;const m=M(x,y===undefined?Y(x,z)+.1:y,z,1,1,1,0,-yawTo(x,z,tx,tz),0);P.push(...put3(folk({sh:cl[k%6],long:k%2,skirt:k%4===1?'#2d3f5e':0,hat:k%5===0?'cap':0,up:k%7===0?2:0,...o}),m));return[x,z]};
 const ok=(x,z)=>free(x,z)&&!onRoadAt(x,z,.4);
 const talk=(pool,q,g,col)=>says(pool,q[0],Y(q[0],q[1]),q[1],{grp:g,col});
 const flush=F=>{if(P.length){const c=F.at(F.L/2,6);cluster(P.splice(0),c[0],c[1],150)}};
 const stand=(F,list,pool,g,col,o)=>{list.forEach(([e,d,te,td],i)=>{const p=F.at(e,d),t=F.at(te,td);if(!ok(p[0],p[1]))return;const q=put(p[0],p[1],t[0],t[1],o||{});if(i===0)talk(pool,q,g,col)})};
 if(S.ok.scholz){const F=S.frames.scholz;
  (S.tables.scholz||[]).forEach(([x,z,r],i)=>{const qx=-Math.sin(r),qz=Math.cos(r);for(const s of[-1,1]){const px=x+qx*s*1.02,pz=z+qz*s*1.02;if(!ok(px,pz))continue;const q=put(px,pz,x,z,{up:i%5===0?1:0},Y(px,pz)+.02);if(i<8&&s<0)talk('scholz',q,'scz'+i,'#8a5a34')}});
  stand(F,[[9.2,3.6,10.6,3.0],[10.4,3.2,9.4,2.6],[14.4,4.2,15.2,3.0]],'scholz','scz9','#8a5a34');flush(F)}
 if(S.ok.chili){const F=S.frames.chili;
  stand(F,[[4.4,1.8,5.8,.2],[5.3,2.3,5.8,.2],[6.4,1.6,5.8,.2]],'chili','chi0','#b73a2c',{sh:'#e9e4d8',pt:'#2c2c30'});
  (S.tables.chili||[]).forEach(([x,z,r],i)=>{for(const s of[-1,1]){const px=x+Math.cos(r)*s*.95,pz=z+Math.sin(r)*s*.95;if(!ok(px,pz))continue;const q=put(px,pz,x,z,{},Y(px,pz)+.42);if(s>0)talk('chili',q,'chi'+(i+1),'#b73a2c')}});flush(F)}
 if(S.ok.clay&&S.frames.claySouth&&S.frames.claySouth.ter!==undefined){const F=S.frames.claySouth,t=F.ter+.05;
  for(const[e,d,te,td]of[[7.4,1.1,7.4,0],[8.5,1.2,8.5,0],[12.6,1.0,12.6,0]]){const p=F.at(e,d),q0=F.at(te,td);if(ok(p[0],p[1])){const q=put(p[0],p[1],q0[0],q0[1],{},t);if(e===7.4)talk('claypit',q,'cpt0','#2e6f66')}}flush(F)}
 if(S.ok.bakery){const F=S.frames.bakery;stand(F,[[2.6,3.2,3.2,.5],[4.0,3.4,3.2,.5]],'bakery','bak0','#5d7a43');flush(F)}
}catch(e){console.error('shopsC people',e)}
