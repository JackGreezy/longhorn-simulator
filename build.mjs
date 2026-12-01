// Bundles src/*.js into dist/: web build, single-file build, and a wrapper-less page for artifact hosting.
import{readFileSync as r,writeFileSync as w,mkdirSync,readdirSync,cpSync}from'node:fs';
import{createHash}from'node:crypto';
import { extname } from 'node:path';

import {buildDirectory} from './build-directory.mjs';
mkdirSync('dist',{recursive:true});
const guideSteps=['classes','activities','routes','utrp-source','hornslink-source'];
const inlineGuide=Object.fromEntries(guideSteps.map(step=>[
  step,'data:image/jpeg;base64,'+r('guide-images/'+step+'.jpg').toString('base64')
]));
const webGuide=Object.fromEntries(guideSteps.map(step=>[step,'guide-images/'+step+'.jpg']));
const source=readdirSync('src').sort().map((f,i)=>(i>0&&process.env.PROF?`(window.__t=window.__t||[]).push(['${f}',performance.now()|0]);\n`:'')+r('src/'+f,'utf8')).join('\n');
const withGuide=images=>source.replace('/*PLAN_GUIDE_IMAGES*/ {}',()=>JSON.stringify(images));
const campusFiles=['campus.json','mask.webp','mask-preview.webp','tone.jpg'];
const campusAssets=Object.fromEntries(campusFiles.map(file=>{
 const content=r(file);
 const extension=extname(file);
 const hash=createHash('sha256').update(content).digest('hex').slice(0,16);
 const name=file.slice(0,-extension.length)+'.'+hash+extension;
 w('dist/'+name,content);
 return [file,name];
}));
const game=withGuide(webGuide).replace('/*CAMPUS_ASSET_URLS*/ {}',()=>JSON.stringify(campusAssets));
const webBundle='game.'+createHash('sha256').update(game).digest('hex').slice(0,16)+'.js';
w('dist/'+webBundle,game);
w('dist/game.js',game);
w('dist/game.check.js',game);
const script=body=>'<script>'+body+'</'+'script>';
const template=r('index.html','utf8').replace('<script src="loading.js"></script>',()=>script(r('loading.js','utf8')));
const entry='<script data-campus-startup src="game.js"></script>';
const h=template.replace(entry,()=>script(withGuide(inlineGuide)));
const web=template
  .replace('data-campus-startup src="https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.min.js"', 'data-campus-startup defer src="vendor/three-r160.min.js"')
  .replace(entry,`<script data-campus-startup defer src="${webBundle}"></script>`);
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
const preloads='<link rel="preload" as="fetch" href="'+campusAssets['campus.json']+'" crossorigin>'+
  '<link rel="preload" as="image" href="'+campusAssets['mask-preview.webp']+'" crossorigin data-terrain-preview>';
const doc=(b,isWeb=false)=>'<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">'+meta+(isWeb?preloads:'')+'</head><body>'+b.replace(/^<title>Longhorn Simulator<\/title>/,'')+'</body></html>';
const inlineLogo=b=>b.replace('src="brand/logo.png"', 'src="data:image/png;base64,'+r('brand/logo.png').toString('base64')+'"');
w('dist/artifact.html',inlineLogo(h));
w('dist/index.html',doc(web,true));
cpSync('vendor','dist/vendor',{recursive:true});
cpSync('guide-images','dist/guide-images',{recursive:true});
cpSync('brand','dist/brand',{recursive:true});
w('dist/favicon.ico',r('brand/favicon.ico'));
w('dist/campus.json',r('campus.json'));
for(const f of['mask.webp','mask-preview.webp','tone.jpg','rooms.json','weather.json'])w('dist/'+f,r(f));
w('dist/passing-period-standalone.html',doc(inlineLogo(h).replace('/*CAMPUS_INLINE*/',()=>'window.GROUND="data:image/webp;base64,'+r('mask.webp').toString('base64')+'";window.TONE="data:image/jpeg;base64,'+r('tone.jpg').toString('base64')+'";window.WXDATA='+r('weather.json','utf8')+';window.ROOMDATA='+r('rooms.json','utf8').replace(/</g,'\\u003c')+';window.CAMPUS='+r('campus.json','utf8').replace(/</g,'\\u003c'))));

console.log('Built '+buildDirectory()+' campus directory pages.');
