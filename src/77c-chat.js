/* ---------- online chat: live only, never stored, filtered when sent and again when received ---------- */
const CHAT={log:[],mute:new Set(),last:0,strikes:0};
const chatBox=mkE('div');chatBox.id='chatb';chatBox.hidden=true;const chatLog=mkE('div');chatLog.id='chatl';chatLog.setAttribute('role','log');chatLog.setAttribute('aria-live','polite');const chatF=mkE('form');chatF.id='chatf';chatF.hidden=true;const chatI=mkE('input');chatI.type='text';chatI.maxLength=120;chatI.placeholder='Say something nice';chatI.autocomplete='off';chatI.setAttribute('aria-label','Chat message');chatI.enterKeyHint='send';const chatS=mkE('button','btn hot','Send');chatS.type='submit';chatF.append(chatI,chatS);const chatO=mkE('button','','Chat');chatO.id='chato';chatO.type='button';chatBox.append(chatLog,chatF,chatO);$('hud').append(chatBox);
{const s=document.createElement('style');s.textContent='#chatb{position:absolute;left:var(--l);bottom:calc(160px + env(safe-area-inset-bottom,0px));width:min(340px,calc(100% - 32px));display:grid;gap:6px;pointer-events:none;justify-items:start}#chatl{display:grid;gap:3px;width:100%}#chatl div{background:rgba(21,35,63,.86);color:#fff;font-size:14px;line-height:1.35;padding:4px 9px;overflow-wrap:anywhere;justify-self:start;max-width:100%}#chatl b{color:#f2b27c;margin-right:6px;cursor:pointer;pointer-events:auto}#chatl div.me b{color:#9fd0ff}#chatl div.sys{font-style:italic;opacity:.92}#chatf{display:flex;gap:6px;width:100%;pointer-events:auto}#chatf input{flex:1;min-width:0;border:2px solid var(--ink);padding:9px 10px;font:400 16px var(--body);background:#fff;border-radius:0;color:var(--ink)}#chatf .btn{flex:none;padding:9px 14px}#chato{pointer-events:auto;border:2px solid var(--ink);background:var(--page);font:700 13px var(--body);padding:7px 12px;cursor:pointer}body.mob #chatb{bottom:calc(150px + env(safe-area-inset-bottom,0px));width:min(250px,calc(100% - 150px))}body.mob #chato{min-height:40px}';document.head.append(s)}
const chatLine=(nm,t,c,key)=>{const d=mkE('div',c||'');if(nm){const b=mkE('b','',nm);if(key){b.title='Mute '+nm;b.onclick=()=>{CHAT.mute.add(key);chatLine('','Muted '+nm+'.','sys');for(const x of[...chatLog.children])if(x.dataset.k===key)x.remove()}}d.append(b)}if(key)d.dataset.k=key;d.append(document.createTextNode(t));chatLog.append(d);while(chatLog.children.length>6)chatLog.firstChild.remove();setTimeout(()=>{d.style.transition='opacity .6s';d.style.opacity='.0';setTimeout(()=>d.remove(),700)},22000)};
function chatOpen(){if(!NET.on||mode!=='play')return;chatF.hidden=false;chatO.hidden=true;release();chatI.focus()}
function chatClose(){chatF.hidden=true;chatO.hidden=false;chatI.blur()}
chatO.onclick=chatOpen;chatI.addEventListener('keydown',e=>{e.stopPropagation();if(e.key==='Escape')chatClose()});
chatF.onsubmit=e=>{e.preventDefault();const t=CLEAN.text(chatI.value);if(!t){chatClose();return}const now=Date.now();if(now<(CHAT.hold||0)){toast('Chat is paused for a moment.',2);return}if(now-CHAT.last<1400){toast('Slow down a little.',1.4);return}
 if(CLEAN.bad(t)){CHAT.strikes++;if(CHAT.strikes>=3){CHAT.hold=now+60000;CHAT.strikes=0;toast('Chat is paused for one minute. Keep it clean.',3)}else toast('Keep it clean, please. That was not sent.',2.6);return}
 if(CLEAN.priv(t)){toast('No links, emails or phone numbers in chat.',2.6);return}
 if(!NET.ready||!netSend({type:'chat',text:t})){toast('Chat is reconnecting. Try again in a moment.',2.6);return}
 CHAT.last=now;chatLine('You',t,'me');write(FUN.b,t);FUN.e=null;CHAT.bub=3.6;chatI.value='';chatClose()};
/* a message from someone else; everything about it is untrusted */
function chatIn(id,name,text,a){
 if(typeof text!=='string'||text.length>120||CHAT.mute.has(id))return;
 const now=Date.now();
 CHAT.log=CHAT.log.filter(t=>now-t<5000);
 if(CHAT.log.length>=8)return;
 const t=CLEAN.text(text);
 if(!t||CLEAN.bad(t)||CLEAN.priv(t))return;
 CHAT.log.push(now);
 chatLine(name,t,'',id);
 if(a){write(a.b,t);a.bt=4.2}
}
function chatTick(dt){const on=NET.on&&mode==='play';chatBox.hidden=!on;if(!on&&!chatF.hidden)chatClose();CHAT.bub=(CHAT.bub||0)-dt;if(CHAT.bub>0&&!FUN.e){FUN.b.s.visible=me.g.visible;FUN.b.s.position.set(me.x,me.y+2.75,me.z);fitB(FUN.b)}}
addEventListener('keydown',e=>{if(/INPUT|SELECT|TEXTAREA/.test(e.target.tagName))return;if((e.key==='t'||e.key==='T'||e.key==='Enter')&&NET.on&&mode==='play'){e.preventDefault();chatOpen()}});
