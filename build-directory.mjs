import {mkdirSync,readFileSync,writeFileSync} from 'node:fs';
import {runInNewContext} from 'node:vm';

const origin='https://longhornsimulator.com/';
const html=value=>String(value??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

export function buildDirectory(){
  const rows=JSON.parse(readFileSync('campus.json','utf8'));
  const pois=rows.filter(r=>r[0]==='po');
  const stops=rows.filter(r=>r[0]==='bs');
  const scripts=['00-head','12-shops','12b-heroB','76-directory-data','76a-directory-links','76b-directory-entries'];
  const code=scripts.map(name=>{
    const source=readFileSync('src/'+name+'.js','utf8');
    return name==='00-head'?source.match(/^const X0=.*$/m)[0]:source;
  }).join('\n');
  const {entries,categories}=runInNewContext(code+'\n({entries:directoryEntries(pois,stops),categories:DIR_CATS})',
    {pois,stops,LN:{},blds:[],window:{}});
  const buildings=new Map();
  for(const row of rows){
    if(row[0]!=='b')continue;
    const points=row[7][0], count=points.length/2;
    const position=row[14]||[
      points.filter((_,i)=>i%2===0).reduce((a,b)=>a+b,0)/count,
      points.filter((_,i)=>i%2===1).reduce((a,b)=>a+b,0)/count
    ];
    if(row[1])buildings.set(row[1],position);
    if(row[2])buildings.set(row[2],position);
  }
  const places=new Map(pois.map(([,x,z,name])=>[name,[x,z]]));
  const names=new Map(categories);
  const paths=['','directory/'];
  const byName=(a,b)=>a.name.localeCompare(b.name,'en');
  const list=entries.slice().sort(byName);
  const coords=e=>e.xz||(e.loc?.startsWith('p:')?places.get(e.loc.slice(2)):buildings.get(e.loc));
  const pageLink=(entry,prefix='')=>`<a href="${prefix}${entry.cat}/${entry.slug}/">${html(entry.name)}</a>`;
  const xml='<?xml version="1.0" encoding="UTF-8"?>';
  const save=(path,markup)=>{
    mkdirSync('dist/'+path,{recursive:true});
    writeFileSync('dist/'+path+'index.html',markup);
    if(path!=='directory/')paths.push(path);
  };
  const page=(path,title,description,root,main)=>`<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${html(title)} | Longhorn Simulator</title><meta name="description" content="${html(description)}">
<link rel="canonical" href="${origin+path}"><meta property="og:type" content="website">
<meta property="og:title" content="${html(title)}"><meta property="og:description" content="${html(description)}">
<meta property="og:url" content="${origin+path}"><meta property="og:image" content="${origin}brand/og.jpg">
<link rel="icon" href="${root}brand/favicon.ico"><link rel="stylesheet" href="${root}directory/directory.css">
</head><body><header><nav aria-label="Site"><a class="brand" href="${root}"><img src="${root}brand/logo.png" width="32" height="32" alt="">Longhorn Simulator</a><a href="${root}directory/">Campus directory</a></nav></header>
<main>${main}</main><footer>Independent UT Austin campus guide. Map data © <a href="https://www.openstreetmap.org/copyright">OpenStreetMap contributors</a>.</footer></body></html>`;
  const groups=categories.filter(([cat])=>list.some(e=>e.cat===cat));
  const hubs=groups.map(([cat,label])=>`<section id="${cat}"><h2>${html(label)}</h2><ul class="list">${list.filter(e=>e.cat===cat).map(e=>'<li>'+pageLink(e)+(e.address?`<span>${html(e.address)}</span>`:'')+'</li>').join('')}</ul></section>`).join('');
  save('directory/',page('directory/','UT Austin Campus Directory','Find UT Austin buildings, West Campus housing, restaurants, shops and recreation. Open a place in the 3D campus map.','../',
    `<h1>UT Austin campus directory</h1><p>Find places around the Forty Acres and West Campus. Open a listing for its location, official website when available, and a shortcut to the 3D map.</p><nav class="jump" aria-label="Categories">${groups.map(([cat,label])=>`<a href="#${cat}">${html(label)}</a>`).join('')}</nav>${hubs}`));
  for(const e of list){
    const path='directory/'+e.cat+'/'+e.slug+'/';
    const point=coords(e);
    const address=e.address||e.where;
    const nearby=(point?list.filter(other=>other!==e&&coords(other)&&other.cat!=='transit').map(other=>[other,Math.hypot(...coords(other).map((v,i)=>v-point[i]))]).sort((a,b)=>a[1]-b[1]).slice(0,4).map(([other])=>other):list.filter(other=>other!==e&&other.cat===e.cat).slice(0,4));
    const actions=[
      point&&`<a class="button primary" href="../../../?place=${encodeURIComponent(e.cat+'/'+e.slug)}">Find in the 3D simulator</a>`,
      /^https:\/\//.test(e.url)&&`<a class="button" href="${html(e.url)}">Official page</a>`
    ].filter(Boolean).join('');
    const title=e.name+' at or near UT Austin';
    save(path,page(path,title,e.desc,'../../../',`
<p class="crumb"><a href="../../">Campus directory</a> / <a href="../../#${e.cat}">${html(names.get(e.cat))}</a></p>
<h1>${html(e.name)}</h1>
${address?`<p class="address">${html(address)} · Austin, TX</p>`:''}
<p>${html(e.desc)}</p>
${actions?`<div class="actions">${actions}</div>`:''}
${nearby.length?`<section><h2>${point?'Nearby places':'More in '+html(names.get(e.cat))}</h2><ul class="list">${nearby.map(other=>'<li>'+pageLink(other,'../../')+'</li>').join('')}</ul></section>`:''}`));
  }
  writeFileSync('dist/directory/directory.css',`
:root{color-scheme:light;--ink:#14223d;--paper:#ecf4fa;--accent:#9e420b}*{box-sizing:border-box}
body{margin:0;background:var(--paper);color:var(--ink);font:1rem/1.55 system-ui,sans-serif}
header{border-bottom:2px solid var(--ink);background:#d8e7f1}
nav[aria-label=Site],main,footer{width:min(68rem,calc(100% - 2rem));margin:auto}
nav[aria-label=Site]{display:flex;justify-content:space-between;align-items:center;gap:1rem;padding:.85rem 0;flex-wrap:wrap}
main{padding:clamp(1.75rem,5vw,4rem) 0}footer{border-top:1px solid #9bb0c2;padding:1.5rem 0 2rem;font-size:.9rem}
.brand{display:inline-flex;align-items:center;gap:.65rem;color:inherit;font-weight:800;text-decoration:none}.brand img{border-radius:.4rem}
h1,h2{font-family:Georgia,serif;line-height:1.08}h1{font-size:clamp(2.4rem,6vw,4.8rem);max-width:19ch;margin:0 0 1rem}
h2{font-size:clamp(1.55rem,3vw,2.2rem);margin:0 0 .9rem}p{max-width:67ch}a{color:#193c68;text-underline-offset:.15em}
section{margin-top:2.7rem}.address,.crumb{color:#384d65}.crumb{margin:0 0 1.15rem;font-size:.9rem}
.list{list-style:none;margin:0;padding:0;display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,16rem),1fr));gap:.55rem}
.list li{border:1px solid #a8bac9;background:#fff;padding:.65rem .85rem}.list a{font-weight:700}.list span{display:block;font-size:.9rem}
.actions,.jump{display:flex;gap:.6rem;flex-wrap:wrap;margin-top:1.35rem}
.button,.jump a{display:inline-block;border:2px solid var(--ink);padding:.5rem .8rem;color:var(--ink);font-weight:750;text-decoration:none;background:#fff}
.primary{background:var(--accent);color:#fff}a:hover{text-decoration:underline}a:focus-visible{outline:3px solid #bf5700;outline-offset:3px}
`);
  writeFileSync('dist/sitemap.xml',xml+'\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'+paths.map(p=>`<url><loc>${origin+p}</loc></url>`).join('\n')+'\n</urlset>\n');
  writeFileSync('dist/robots.txt','User-agent: *\nAllow: /\nSitemap: '+origin+'sitemap.xml\n');
  return list.length;
}
