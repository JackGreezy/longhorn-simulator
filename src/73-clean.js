/* ---------- clean-language filter (word list is rot13 so the source stays readable) ---------- */
const CLEAN=(()=>{const rot=s=>s.replace(/[a-z]/g,c=>String.fromCharCode((c.charCodeAt(0)-97+13)%26+97));
 const strong=rot('shpx shx sphx fuvg ovgpu ovngpu nffubyr nffung phag avttre avttn snttbg chffl juber ergneq cbea xvyylbhefrys anmv uvgyre genaal jrgonpx ornare wvmm qvyqb pbpxfhpx qvpxurnq onfgneq tbqqnza zbgureshp fpuyhg').split(' ');
 const exact=new Set(rot('nff nffrf qnza qnzz uryy penc qvpx pbpx gjng snt fyhg cvff cvffrq gvg gvgf gvggl obbo obbof obbovr cravf intvan frk frkl encr encrq encvfg xvxr fcvp puvax qlxr pbba phz phzzvat jnax xlf qbhpur cevpx ubr ubrf gubg fgsh jgs yzsnb zvys arteb tbbx cnxv unaqwbo oybjwbo be gl ahqr ahqrf urebva zrgu ohgguber ohgguby wrexbss nany anal juberf snavax').split(' ').filter(w=>w.length>2));
 const leet={'0':'o','1':'i','!':'i','|':'i','3':'e','4':'a','@':'a','5':'s','$':'s','7':'t','+':'t','8':'b','9':'g','€':'e','£':'l'};
 const norm=s=>s.normalize('NFKD').replace(/[̀-ͯ]/g,'').toLowerCase().replace(/[013457891!|@$+€£]/g,c=>leet[c]||c);
 const squeeze=s=>s.replace(/(.)\1+/g,'$1');
 const badWord=w=>{const v=[w,squeeze(w),w.replace(/v/g,'u'),w.replace(/ph/g,'f'),w.replace(/k/g,'ck'),w.replace(/q/g,'g'),squeeze(w.replace(/v/g,'u'))];for(const x of v){if(x.length<2)continue;if(exact.has(x)||x.endsWith('s')&&exact.has(x.slice(0,-1)))return true;if(x.length>=3)for(const t of strong)if(t.length>3?x.includes(t):x===t)return true}return false};
 /* f*ck style: stars stand for any letter */
 const star=w=>{if(!/[*#_.-]/.test(w)||w.replace(/[^a-z]/g,'').length<2)return false;const re=new RegExp('^'+w.replace(/[^a-z*#_.-]/g,'').replace(/[*#_.-]/g,'[a-z]')+'$');for(const t of[...strong,...exact])if(re.test(t)||re.test(t+'ing')||re.test(t+'er')||re.test(t+'s'))return true;return false};
 const bad=s=>{const n=norm(String(s??''));const raw=n.split(/\s+/).filter(Boolean);let run='';for(const r of raw){if(star(r.replace(/^[^a-z*]+|[^a-z*]+$/g,'')))return true;const w=r.replace(/[^a-z]/g,'');if(w&&badWord(w))return true;for(const p of r.split(/[^a-z]+/))if(p.length>1&&badWord(p))return true;if(w.length===1)run+=w;else{if(run.length>2&&badWord(run))return true;run=''}}if(run.length>2&&badWord(run))return true;const j=n.replace(/[^a-z]/g,'');return['killyourself'].some(t=>j.includes(t))};
 const priv=s=>/https?:|www\.|\b[a-z0-9-]+\.(com|net|org|io|gg|edu|co|me|ly|app|xyz|tv)\b|@\w+\.\w|\b(?:\+?1[ .-]?)?\(?\d{3}\)?[ .-]?\d{3}[ .-]?\d{4}\b|\d{9,}/i.test(String(s??''));
 const text=s=>String(s??'').replace(/[\u0000-\u001f\u007f​-‏‪-‮⁠-⁩﻿]/g,' ').replace(/\s+/g,' ').trim().slice(0,120);
 return{bad,priv,text}})();
