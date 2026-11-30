// Bundles src/*.js into dist/: web build, single-file build, and a wrapper-less page for artifact hosting.
import{readFileSync as r,writeFileSync as w,mkdirSync,readdirSync,cpSync}from'node:fs';
mkdirSync('dist',{recursive:true});
const guideImages=Object.fromEntries(['classes','activities','routes','utrp-source','hornslink-source'].map(step=>[
  step,'data:image/jpeg;base64,'+r('guide-images/'+step+'.jpg').toString('base64')
]));
const js=readdirSync('src').sort().map((f,i)=>(i>0&&process.env.PROF?`(window.__t=window.__t||[]).push(['${f}',performance.now()|0]);\n`:'')+r('src/'+f,'utf8')).join('\n').replace('/*PLAN_GUIDE_IMAGES*/ {}',()=>JSON.stringify(guideImages));
w('dist/game.check.js',js);
const h=r('index.html','utf8').replace('<script src="game.js"></script>',()=>'<script>'+js+'</'+'script>');
const site='https://longhornsimulator.com/';
const title='Longhorn Simulator | Explore UT Austin in 3D';
const desc='Explore a walkable 3D UT Austin campus. Import classes and HornsLink events, plan the walk between them, and rehearse your route.';
const image=site+'brand/og.jpg';
const imageAlt='Longhorn Simulator title beside an in-game walk along Guadalupe Street at UT Austin.';
const meta=`<title>${title}</title>
<meta name="description" content="${desc}">
<link rel="canonical" href="${site}">
<link rel="icon" href="brand/favicon.ico?v=2" sizes="any">
<link rel="apple-touch-icon" href="brand/apple-touch-icon.png">
<meta property="og:type" content="website">
<meta property="og:site_name" content="Longhorn Simulator">
<meta property="og:title" content="${title}">
<meta property="og:description" content="${desc}">
<meta property="og:url" content="${site}">
<meta property="og:image" content="${image}">
<meta property="og:image:type" content="image/jpeg">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="${imageAlt}">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${title}">
<meta name="twitter:description" content="${desc}">
<meta name="twitter:image" content="${image}">
<meta name="twitter:image:alt" content="${imageAlt}">`;
const doc=b=>'<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">'+meta+'</head><body>'+b.replace(/^<title>Longhorn Simulator<\/title>/,'')+'</body></html>';
const inlineLogo=b=>b.replace('src="brand/logo.png"', 'src="data:image/png;base64,'+r('brand/logo.png').toString('base64')+'"');
w('dist/artifact.html',inlineLogo(h));
w('dist/index.html',doc(h));
cpSync('brand','dist/brand',{recursive:true});
w('dist/favicon.ico',r('brand/favicon.ico'));
w('dist/campus.json',r('campus.json'));
for(const f of['mask.webp','tone.jpg','rooms.json','weather.json'])w('dist/'+f,r(f));
w('dist/passing-period-standalone.html',doc(inlineLogo(h).replace('/*CAMPUS_INLINE*/',()=>'window.GROUND="data:image/webp;base64,'+r('mask.webp').toString('base64')+'";window.TONE="data:image/jpeg;base64,'+r('tone.jpg').toString('base64')+'";window.WXDATA='+r('weather.json','utf8')+';window.ROOMDATA='+r('rooms.json','utf8').replace(/</g,'\\u003c')+';window.CAMPUS='+r('campus.json','utf8').replace(/</g,'\\u003c'))));
