/* ---------- phones and tablets: every keyboard action has a thumb button ---------- */
const MOB=touch||matchMedia('(max-width:560px)').matches;
if(MOB){document.body.classList.add('mob');
 const s=document.createElement('style');s.textContent=`
body.mob #tools{display:flex;flex-wrap:nowrap;max-width:none;gap:6px;transform:none}body.mob #tools>*{display:none}body.mob #tools>.mk{display:grid}
body.mob #tools button{width:46px;height:46px}
body.mob #lcol{display:flex;flex-direction:column;gap:6px;position:absolute;top:calc(10px + env(safe-area-inset-top,0px));left:var(--l);width:min(210px,calc(100% - 196px))}
body.mob #slip{position:static;width:auto;padding:7px 10px;box-shadow:3px 3px 0 var(--ink)}body.mob #slip .k{font-size:12px}body.mob #slip .code{font-size:26px}body.mob #bell{font-size:17px}body.mob #marks{margin-top:5px}body.mob #marks i{height:16px;font-size:10px;line-height:12px}
body.mob #topc{position:static;transform:none;align-items:flex-start;max-width:none;text-align:left;gap:4px}body.mob #wxhud{padding:3px 8px;box-shadow:none}body.mob #wxt{font-size:14px}body.mob #wxs{font-size:11px}
body.mob #tools{top:calc(10px + env(safe-area-inset-top,0px))}
body.mob #mini{top:calc(90px + env(safe-area-inset-top,0px));bottom:auto;width:104px;transform:none;box-shadow:2px 2px 0 var(--ink)}body.mob #street{font-size:11px;padding:2px 4px}
body.mob #heat{bottom:auto;top:calc(212px + env(safe-area-inset-top,0px));left:auto;right:var(--r);width:104px;gap:5px;transform:none;flex-direction:row;align-items:center;font-size:11px}body.mob #tube{width:10px;height:44px}
body.mob #prompt{bottom:calc(178px + env(safe-area-inset-bottom,0px));padding:13px 18px;font-size:16px;max-width:min(300px,calc(100% - 40px))}
body.mob #toast{top:30%;font-size:15px}
#pad{position:absolute;right:calc(var(--r) + 2px);bottom:calc(26px + env(safe-area-inset-bottom,0px));display:grid;grid-template-columns:64px 72px;gap:10px;pointer-events:auto;touch-action:none;align-items:end;justify-items:end}
#pad button{width:60px;height:60px;border-radius:50%;border:2px solid var(--ink);background:rgba(238,245,250,.92);font:800 13px/1.05 var(--body);padding:0;touch-action:none;-webkit-tap-highlight-color:transparent}
#pad .big{grid-column:2;width:72px;height:72px;font-size:15px;background:var(--burnt);color:#fff}#pad button[aria-pressed=true]{background:var(--burnt);color:#fff}#pad button:active{filter:brightness(.88)}
#hint{position:absolute;left:calc(var(--l) + 6px);bottom:calc(30px + env(safe-area-inset-bottom,0px));width:104px;height:104px;border:2px dashed rgba(255,255,255,.75);border-radius:50%;display:grid;place-items:center;color:#fff;font:700 12px var(--body);text-shadow:0 1px 3px var(--ink);text-align:center}
#draw{position:fixed;z-index:30}#draw>div{width:min(460px,100%)}.dgrid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px}.dgrid button{min-height:58px;border:2px solid var(--ink);background:#fff;font:700 14px/1.15 var(--body);padding:6px;color:var(--ink)}.dgrid button[aria-pressed=true]{background:var(--burnt);color:#fff}
body.mob .sheet>div{padding:16px 14px}body.mob .sheet h2{font-size:25px}body.mob .btn{min-height:46px}body.mob .btn.sm{min-height:38px}body.mob .opts button{min-height:40px}body.mob .fopt button{min-height:40px}body.mob .fopt .fsw{width:40px;height:40px}body.mob #bigc{max-height:calc(100dvh - 260px)}body.mob .srow{grid-template-columns:1fr}
@media(max-height:480px){body.mob #slip .code{font-size:20px}body.mob #lcol{width:190px}body.mob #mini{width:88px;top:calc(62px + env(safe-area-inset-top,0px))}body.mob #heat{top:calc(160px + env(safe-area-inset-top,0px))}body.mob #prompt{bottom:100px}#pad{bottom:10px}#hint{bottom:12px;width:84px;height:84px}}
`;document.head.appendChild(s);
 const mkB=(t,id,l,c)=>{const b=mkE('button',c||'',t);b.type='button';b.id=id;b.setAttribute('aria-label',l);return b};
 /* top bar: map, emotes, menu */
 const menu=mkE('button','mk');menu.id='bmenu';menu.setAttribute('aria-label','Menu');menu.innerHTML='<svg viewBox="0 0 24 24"><path d="M4 7h16M4 12h16M4 17h16"/></svg>';$('tools').append(menu);$('bmap').classList.add('mk');const bf=$('bfun');if(bf)bf.classList.add('mk');$('tools').append(menu);
 /* thumb pad */
 const pad=mkE('div');pad.id='pad';const jp=mkB('Jump','pjump','Jump','big'),rn=mkB('Run','prun','Run'),up=mkB('Up','pup','Fly up'),dn=mkB('Down','pdn','Fly down'),cm=mkB('View','pcam','Change camera');pad.append(up,cm,rn,jp);up.hidden=true;dn.hidden=true;pad.insertBefore(dn,cm);$('hud').append(pad);$('bjump').hidden=true;
 const hold=(b,on,off)=>{b.addEventListener('pointerdown',e=>{e.preventDefault();try{b.setPointerCapture(e.pointerId)}catch{}on()});for(const t of['pointerup','pointercancel','lostpointercapture'])b.addEventListener(t,off);b.addEventListener('contextmenu',e=>e.preventDefault())};
 hold(jp,()=>{if(st.fly)upHold=true;else{jump();if(st.wings>0)key[' ']=true}},()=>{upHold=false;key[' ']=false});hold(up,()=>upHold=true,()=>upHold=false);hold(dn,()=>key.control=true,()=>key.control=false);
 let run=false;rn.onclick=()=>{run=!run;key.shift=run;rn.setAttribute('aria-pressed',run)};cm.onclick=()=>camCycle();
 const hint=mkE('div','','Drag here to walk');hint.id='hint';$('hud').append(hint);cv0.addEventListener('pointerdown',()=>{hint.hidden=true});
 /* pinch to zoom the camera */
 {const P=new Map();let d0=0,c0=1;cv0.addEventListener('pointerdown',e=>{P.set(e.pointerId,[e.clientX,e.clientY])});cv0.addEventListener('pointermove',e=>{if(!P.has(e.pointerId))return;P.set(e.pointerId,[e.clientX,e.clientY]);if(P.size===2&&!stick){const[a,b]=[...P.values()],d=Math.hypot(a[0]-b[0],a[1]-b[1]);if(!d0){d0=d;c0=SET.d.camDist}else SET.d.camDist=clamp(c0*d0/d,.6,1.8)}});const f=e=>{P.delete(e.pointerId);if(P.size<2)d0=0};for(const t of['pointerup','pointercancel'])cv0.addEventListener(t,f)}
 /* menu drawer */
 const dr=mkE('div','sheet');dr.id='draw';dr.hidden=true;const di=mkE('div');dr.append(di);document.body.append(dr);const shut=()=>{dr.hidden=true;if(mode==='card')mode='play'};dr.onclick=e=>{if(e.target===dr)shut()};addEventListener('keydown',e=>{if(e.key==='Escape'&&!dr.hidden){e.stopImmediatePropagation();shut()}},true);
 const openDraw=()=>{if(mode!=='play')return;mode='card';release();const g=mkE('div','dgrid'),add2=(t,f,on,keep)=>{const b=mkE('button','',t);b.type='button';if(on!==undefined)b.setAttribute('aria-pressed',!!on);b.onclick=()=>{shut();f()};g.append(b)};
  add2('Rooms nearby',()=>{const b=nearBuilding();if(b)openRooms(b);else toast('No classroom building close by.',1.8)});add2('2x speed',()=>fastBtn(2),st.fast===2);add2('5x speed',()=>fastBtn(5),st.fast===5);add2(st.fly?'Stop flying':'Fly',()=>flyBtn(),st.fly);if(st.wander)add2('Time of day',()=>skyCycle());add2('Camera view',()=>camCycle());add2('Swap shoulder',()=>camSwap());add2('First person',()=>camFirstToggle());add2('Emotes',()=>openFun());if(NET.on)add2('Chat',()=>chatOpen());add2('Character',()=>openChar());add2('Share',()=>openShare());add2('Feedback',()=>openFeedback());add2('My week',()=>{openPlan()});add2('Directory',()=>openDirectory());add2('Traditions',()=>openTraditions());
  if(st.ride>0)add2('Leave scooter',()=>useScooter(),true);if(Math.hypot(me.x-FC[0],me.z-FC[1])<170)add2('Game day',()=>STAD.toggle(),STAD.on);if(rivalNear())add2('Hook ’em',()=>hookEm());add2(snd?'Mute':'Sound on',()=>$('bsnd').onclick());add2('Settings',()=>openSettings('play'));add2('Pause',()=>pause());
  const h=mkE('div','fhead'),x=mkE('button','btn','Close');x.onclick=shut;h.append(mkE('h2','','Menu'),x);di.replaceChildren(h,g);dr.hidden=false};menu.onclick=openDraw;
 var mobTick=()=>{const p=mode==='play';pad.hidden=!p;if(!p)hint.hidden=hint.hidden;const f=!!st.fly&&!ins;up.hidden=!f;dn.hidden=!f;jp.textContent=f?'Rise':'Jump';cm.hidden=f;if(run&&!key.shift&&p)key.shift=true}}
