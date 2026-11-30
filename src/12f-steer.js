/* original longhorn emblem for fields and courts: flat steer head with leaf ears and a lone star cut out of the forehead. Units: y up, about 2.5 wide and 1.5 tall, centred near 0,0.
   drawSteer(g, fill, star, line): star = colour inside the star (false for none), line = outline colour (false for none) */
const drawSteer=(g,fill,star,line,lw=.05)=>{
 const side=s=>{const X=v=>v*s;
  /* horn: long, rising, thick at the root and fine at the tip */
  g.moveTo(X(.10),.40);g.bezierCurveTo(X(.34),.47,X(.58),.33,X(.82),.36);g.bezierCurveTo(X(1.02),.38,X(1.16),.52,X(1.27),.83);g.bezierCurveTo(X(1.29),.52,X(1.20),.24,X(1.00),.14);g.bezierCurveTo(X(.80),.05,X(.56),.13,X(.33),.15);g.lineTo(X(.10),.12);g.closePath();
  /* ear: a leaf hanging under the horn */
  g.moveTo(X(.30),.075);g.bezierCurveTo(X(.42),.10,X(.62),.04,X(.70),-.15);g.bezierCurveTo(X(.55),-.16,X(.38),-.13,X(.285),-.04);g.closePath()};
 const head=()=>{g.moveTo(0,.46);g.bezierCurveTo(.12,.46,.22,.43,.30,.36);g.bezierCurveTo(.31,.22,.285,.05,.275,-.08);g.bezierCurveTo(.26,-.24,.19,-.36,.165,-.50);g.bezierCurveTo(.155,-.56,.20,-.60,.205,-.67);g.bezierCurveTo(.21,-.79,.11,-.86,0,-.86);g.bezierCurveTo(-.11,-.86,-.21,-.79,-.205,-.67);g.bezierCurveTo(-.20,-.60,-.155,-.56,-.165,-.50);g.bezierCurveTo(-.19,-.36,-.26,-.24,-.275,-.08);g.bezierCurveTo(-.285,.05,-.31,.22,-.30,.36);g.bezierCurveTo(-.22,.43,-.12,.46,0,.46);g.closePath()};
 g.lineJoin='round';g.lineCap='round';
 const parts=()=>{for(const f of[()=>side(1),()=>side(-1),head]){g.beginPath();f();yieldPart()}};let yieldPart;
 if(line){g.strokeStyle=line;g.lineWidth=lw*2;yieldPart=()=>g.stroke();parts()}
 g.fillStyle=fill;yieldPart=()=>g.fill('nonzero');parts();
 if(star){g.fillStyle=star;g.beginPath();for(let i=0;i<10;i++){const a=Math.PI/2+i*Math.PI/5,r=i%2?.054:.14,x=Math.cos(a)*r,y=.17+Math.sin(a)*r;i?g.lineTo(x,y):g.moveTo(x,y)}g.closePath();g.fill();
  /* nostrils */for(const s of[-1,1]){g.beginPath();g.ellipse(s*.085,-.70,.022,.045,s*.5,0,Math.PI*2);g.fill()}}};
