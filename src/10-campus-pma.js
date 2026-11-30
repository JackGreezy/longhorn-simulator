// City of Austin January 2025 orthophoto, northwest corner (211, -400), 7 pixels per meter.
const pmaPoint=(east,south)=>[211+east/7,-400+south/7];
const pmaOutline=points=>points.map(([east,south])=>pmaPoint(east,south));
const PMA_PARKING=pmaOutline([
 [148,1040],[150,918],[154,833],[151,735],[153,679],[166,650],[156,616],
 [162,573],[177,550],[177,518],[195,491],[225,475],[249,473],[274,484],
 [291,503],[298,525],[297,555],[287,581],[294,603],[284,654],[270,702],
 [266,762],[256,809],[250,873],[249,949],[238,1000],[232,1046],
]);
const PMA_COURT=pmaOutline([[432,647],[651,668],[630,869],[411,850]]);
const PMA_LAWNS=[
 [[300,950],[371,958],[367,1007],[302,1001]],
 [[390,960],[612,981],[606,1032],[383,1012]],
 [[638,986],[779,998],[771,1044],[630,1033]],
].map(pmaOutline);

function insideGroundRing(ring,x,z){
 let inside=false;
 for(let i=0,j=ring.length-1;i<ring.length;j=i++){
  const [ax,az]=ring[i],[bx,bz]=ring[j];
  if((az>z)!==(bz>z)&&x<(bx-ax)*(z-az)/(bz-az)+ax)inside=!inside;
 }
 return inside;
}

function pmaOpenPavement(x,z){
 if(x<230||x>305||z< -333||z> -246)return false;
 return [PMA_PARKING,PMA_COURT].some(loop=>insideGroundRing(loop,x,z));
}
