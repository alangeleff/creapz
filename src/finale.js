// cReapZ demo finale — plays after the last public act (Crypt Depths II), then the end card.
// Version B from the finale lab (picked 11 Dec 2026): the eight cReapY Stones light up around
// cReaper and Dingbat, a ninth shape flickers above (the Myth stays unexplained), then the end card.
// Driven by engine.js: FINALE.enter(hooks) / frame(dt) / tap(pt) / key(code).
window.FINALE=(function(){
const W=960,H=440;
const L=s=>{const i=new Image();i.src=s;return i};
const SN=['ruby','sapphire','emerald','amethyst','topaz','obsidian','fluorite','chaos'];
const SC=['#ff4b5c','#3f7bff','#33d16b','#a35cff','#ffd23c','#6b6b78','#4fd6c8','#ff5ad1'];
let ST=null,HOLY,REAP,DING,ICON;
function load(){ if(ST) return;
  ST=SN.map(s=>L('./assets/stone_'+s+'.png')); HOLY=L('./assets/stone_holy.png');
  REAP=L('./assets/sprites/chars_default_idle.png'); DING=L('./assets/sprites/chars_dingbat_idle.png'); ICON=L('./assets/bpg_icon_clear.png'); }
const CINE=7.4;                        // cinematic length before the end card (seconds)
const SOURCE='creapz.com', SB='https://ljgbttmvujhjvabtflcu.supabase.co', SBKEY='sb_publishable_NzouBwDj2VSsvH9EpWpP6g_ueDhyp36';
const CONSENT='Joined the Bad People Games mailing list from the cReapZ demo on creapz.com (13+, unsubscribe anytime).';
let ctx,hooks,t=0,endT=-1,btns=[],sel=1,joined=false,form=null;
const ease=x=>x<0?0:x>1?1:x*x*(3-2*x);

function caption(txt,tt,y,font,col){const n=Math.floor(Math.max(0,tt)*34);ctx.save();ctx.textAlign='center';ctx.font=font;ctx.shadowColor='#000';ctx.shadowBlur=10;ctx.fillStyle=col||'#e7d3a0';ctx.fillText(txt.slice(0,n),W/2,y);ctx.restore()}
function sprite(im,fw,frames,x,y,sc,flip){if(!im.complete||!im.naturalWidth)return;const f=Math.floor(t*14)%frames;ctx.save();ctx.translate(x,y);if(flip)ctx.scale(-1,1);ctx.drawImage(im,f*fw,0,fw,im.naturalHeight,-fw*sc/2,-im.naturalHeight*sc,fw*sc,im.naturalHeight*sc);ctx.restore()}
function rr(x,y,w,h,r){ctx.beginPath();if(ctx.roundRect)ctx.roundRect(x,y,w,h,r);else ctx.rect(x,y,w,h)}

function stones(){
  ctx.fillStyle='#06040e';ctx.fillRect(0,0,W,H);
  const cx=W/2,cy=H/2-14,rx=300,ry=118,lit=Math.max(0,Math.min(8,Math.floor((t-1.4)/.45)+1));
  const bg=ctx.createRadialGradient(cx,cy,10,cx,cy,420);bg.addColorStop(0,'rgba(120,60,220,'+(.08+lit*.03)+')');bg.addColorStop(1,'rgba(0,0,0,0)');ctx.fillStyle=bg;ctx.fillRect(0,0,W,H);
  const P=SN.map((_,i)=>{const a=-Math.PI/2+Math.PI/8+i*Math.PI*2/8;return [cx+Math.cos(a)*rx,cy+Math.sin(a)*ry]});
  for(let i=0;i<lit;i++){const j=(i+1)%8;if(j>=lit&&lit!==8)continue;const [x1,y1]=P[i],[x2,y2]=P[j];ctx.strokeStyle=SC[i];ctx.shadowColor=SC[i];ctx.shadowBlur=14;ctx.lineWidth=2.2;ctx.beginPath();ctx.moveTo(x1,y1);
    for(let k=1;k<9;k++){const u=k/9;ctx.lineTo(x1+(x2-x1)*u+(Math.random()-.5)*10,y1+(y2-y1)*u+(Math.random()-.5)*10)}ctx.lineTo(x2,y2);ctx.stroke();ctx.shadowBlur=0}
  P.forEach(([x,y],i)=>{const on=i<lit,im=ST[i];ctx.save();ctx.globalAlpha=on?1:.12;if(on){ctx.shadowColor=SC[i];ctx.shadowBlur=26}const sz=64+(on&&i===lit-1?8*Math.max(0,1-((t-1.4)%.45)/.3):0);if(im.complete&&im.naturalWidth)ctx.drawImage(im,x-sz/2,y-sz/2,sz,sz*.96);ctx.restore()});
  sprite(REAP,119,25,cx-58,cy+62,1,false);sprite(DING,89,25,cx+58,cy+58,1,true);
  if(lit===8){const f=t>5?(.25+.35*(Math.sin(t*9)*.5+.5)*Math.random()):0;ctx.save();ctx.globalAlpha=f;ctx.filter='brightness(0) invert(1)';ctx.shadowColor='#fff';ctx.shadowBlur=30;if(HOLY.complete)ctx.drawImage(HOLY,cx-30,cy-ry-66,60,57);ctx.restore()}
  if(t>4.9)caption('Eight stones. One myth.',t-4.9,H-44,'34px Creepster, sans-serif','#c8fb50');
  if(t>5.7)caption('The hunt has only begun.',t-5.7,H-16,'600 18px system-ui, sans-serif');
  // the act-clear moment that leads in, in the game's own style
  const a=t<1.3?1:1-ease((t-1.3)/.5);
  if(a>0){ctx.globalAlpha=a;ctx.fillStyle='rgba(8,5,18,.82)';ctx.fillRect(0,0,W,H);ctx.textAlign='center';ctx.font='54px Creepster, sans-serif';ctx.fillStyle='#c8fb50';ctx.fillText('ACT II CLEAR',W/2,H/2-6);ctx.font='14px sans-serif';ctx.fillStyle='rgba(200,190,255,.7)';ctx.fillText('Crypt Depths',W/2,H/2+20);ctx.globalAlpha=1}
}
function endCard(){
  const te=t-endT,K=hooks.keyart;
  ctx.fillStyle='#05030c';ctx.fillRect(0,0,W,H);
  if(K&&K.complete&&K.naturalWidth){const s=Math.max(W/K.naturalWidth,H/K.naturalHeight)*1.06;ctx.save();ctx.filter='blur(3px) brightness(.42) saturate(1.1)';ctx.drawImage(K,(W-K.naturalWidth*s)/2,(H-K.naturalHeight*s)*.45,K.naturalWidth*s,K.naturalHeight*s);ctx.restore()}
  ctx.globalAlpha=ease(te/.6);ctx.textAlign='center';
  ctx.font='50px Frijole, Creepster, sans-serif';ctx.fillStyle='rgba(8,5,16,.85)';ctx.fillText('cReapZ',W/2+3,92);ctx.fillStyle='#c8fb50';ctx.fillText('cReapZ',W/2,89);
  ctx.save();ctx.shadowColor='#000';ctx.shadowBlur=7;ctx.font='700 15px system-ui, sans-serif';ctx.fillStyle='#e7d3a0';ctx.fillText('The Myth of Ascension',W/2,114);ctx.restore();
  ctx.font='30px Creepster, sans-serif';ctx.fillStyle='#f1eeff';ctx.fillText('THE DEMO ENDS HERE…',W/2,170);
  ctx.font='16px system-ui, sans-serif';ctx.fillStyle='rgba(225,218,255,.85)';ctx.fillText('…but the Myth doesn’t. Thanks for playing!',W/2,198);
  btns=[];const items=[['Follow @BadPeopleStudio','x'],joined?['You’re on the list ✓','done']:['Join the mischief','join'],['Back to the Realm','back']];
  const bw=230,bh=46,gap=14,x0=W/2-(3*bw+2*gap)/2,by=246;
  items.forEach(([l,k],i)=>{const x=x0+i*(bw+gap),h=sel===i;
    ctx.fillStyle=h?'rgba(200,251,80,.16)':'rgba(155,140,255,.16)';rr(x,by,bw,bh,11);ctx.fill();ctx.strokeStyle=h?'#c8fb50':'rgba(155,140,255,.5)';ctx.lineWidth=h?2:1.2;ctx.stroke();
    ctx.fillStyle=k==='done'?'#c8fb50':'#efeaff';ctx.font='650 16px system-ui, sans-serif';ctx.fillText(l,x+bw/2,by+29);btns.push({x,y:by,w:bw,h:bh,k})});
  ctx.font='13px system-ui, sans-serif';ctx.fillStyle='rgba(200,190,255,.6)';ctx.fillText('Be first to hear when new lands open.',W/2,by+bh+24);
  if(ICON.complete&&ICON.naturalWidth)ctx.drawImage(ICON,W/2-104,H-44,24,24);
  ctx.textAlign='left';ctx.font='600 13px system-ui, sans-serif';ctx.fillStyle='rgba(235,228,255,.75)';ctx.fillText('A Bad People Games production',W/2-74,H-27);
  ctx.globalAlpha=1;ctx.textAlign='center';
}

/* ---- the email box: a real HTML form over the canvas (canvas can't take typing) ---- */
function buildForm(){
  if(form) return form;
  form=document.createElement('form');form.id='finaleMail';form.noValidate=true;
  form.innerHTML='<div class="fm-row"><input type="email" name="email" placeholder="you@email.com" autocomplete="email" enterkeyhint="send"><button type="submit">Join</button></div>'
    +'<input type="text" name="website" tabindex="-1" autocomplete="off" class="fm-hp" aria-hidden="true">'
    +'<p class="fm-fine">13+ only. Unsubscribe anytime. <a href="https://badpeople.games/privacy.html" target="_blank" rel="noopener">Privacy</a></p><p class="fm-err"></p>';
  const st=document.createElement('style');
  st.textContent='#finaleMail{position:fixed;z-index:50;display:none;flex-direction:column;gap:4px;font-family:system-ui,sans-serif}'
    +'#finaleMail .fm-row{display:flex;gap:6px}#finaleMail input[type=email]{flex:1;min-width:0;font:16px system-ui,sans-serif;padding:9px 11px;border-radius:9px;border:1.5px solid #c8fb50;background:rgba(13,10,28,.92);color:#fff;outline:none}'
    +'#finaleMail button{font:700 14px system-ui,sans-serif;padding:9px 14px;border-radius:9px;border:0;background:#c8fb50;color:#14102a;cursor:pointer}'
    +'#finaleMail .fm-fine{margin:0;font-size:11.5px;color:rgba(220,212,255,.75);text-shadow:0 1px 3px #000}#finaleMail .fm-fine a{color:#c8fb50}'
    +'#finaleMail .fm-err{margin:0;font-size:12.5px;color:#ff9aa3;text-shadow:0 1px 3px #000;display:none}#finaleMail .fm-hp{position:absolute;left:-9999px;width:1px;height:1px;opacity:0}';
  document.head.appendChild(st);document.body.appendChild(form);
  const err=form.querySelector('.fm-err'),em=form.querySelector('input[type=email]'),b=form.querySelector('button');
  form.addEventListener('submit',async e=>{e.preventDefault();err.style.display='none';
    const v=em.value.trim(); if(form.website.value){ joined=true; hideForm(); return; }
    if(!/^[^@\s]+@[^@\s]+\.[^@\s]{2,}$/.test(v)){err.textContent='That email doesn’t look quite right.';err.style.display='block';return}
    b.disabled=true;b.textContent='…';
    try{const r=await fetch(SB+'/rest/v1/rpc/join_mailing_list',{method:'POST',headers:{'Content-Type':'application/json',apikey:SBKEY,Authorization:'Bearer '+SBKEY},body:JSON.stringify({p_email:v,p_source:SOURCE,p_consent:CONSENT})});
      if(!(r.ok&&(await r.json())===true)) throw 0;
      joined=true;em.value='';hideForm();hooks.playSfx&&hooks.playSfx('sfx_healthup',0.8);}
    catch(_){err.textContent='Couldn’t join right now. Try again in a moment.';err.style.display='block'}
    finally{b.disabled=false;b.textContent='Join'}});
  addEventListener('resize',()=>{ if(form.style.display==='flex') placeForm(); });
  return form;
}
function placeForm(){const b=btns[1];if(!b)return;const r=hooks.canvas.getBoundingClientRect(),s=r.width/W,sy=r.height/H;
  form.style.left=(r.left+(b.x-24)*s)+'px';form.style.top=(r.top+(b.y+b.h+6)*sy)+'px';form.style.width=Math.max(250,(b.w+48)*s)+'px';}
function showForm(){buildForm();form.style.display='flex';placeForm();setTimeout(()=>{try{form.querySelector('input[type=email]').focus()}catch(e){}},60)}
function hideForm(){if(form)form.style.display='none'}

function act(k){
  if(k==='x'){hooks.playSfx&&hooks.playSfx('sfx_msel');try{window.open('https://x.com/BadPeopleStudio','_blank','noopener')}catch(e){}}
  else if(k==='join'){hooks.playSfx&&hooks.playSfx('sfx_mtog');if(form&&form.style.display==='flex')hideForm();else showForm()}
  else if(k==='back'){hooks.playSfx&&hooks.playSfx('sfx_msel');hideForm();hooks.back()}
}
return {
  enter(o){ hooks=o; ctx=o.ctx; load(); t=0; endT=-1; sel=1; btns=[]; hideForm(); },
  frame(dt){ t+=dt; if(endT<0&&t>=CINE) endT=t; if(endT<0) stones(); else endCard(); },
  tap(pt){ if(endT<0){ endT=t; return; }
    const b=btns.find(b=>pt.x>b.x&&pt.x<b.x+b.w&&pt.y>b.y&&pt.y<b.y+b.h);
    if(!b){ hideForm(); return; } sel=btns.indexOf(b); act(b.k); },
  key(code){ if(endT<0){ if(code==='Enter'||code==='Space'||code==='Escape') endT=t; return; }
    if(code==='ArrowLeft'){ sel=(sel+2)%3; hooks.playSfx&&hooks.playSfx('sfx_mtog'); }
    else if(code==='ArrowRight'){ sel=(sel+1)%3; hooks.playSfx&&hooks.playSfx('sfx_mtog'); }
    else if(code==='Enter'||code==='Space'){ const b=btns[sel]; if(b) act(b.k); }
    else if(code==='Escape'){ hideForm(); hooks.back(); } },
  leave(){ hideForm(); }
};
})();
