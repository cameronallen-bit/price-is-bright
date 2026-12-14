"use strict";
function DisplayApp(code,key){
document.body.classList.add('role-display');
document.title = 'Big screen' + (code?' ' + code:'') + ' · After Dark';
const app = $('#app');
app.innerHTML = `
    <div class="stage" id="stage"></div>
    <div class="d-ctrl" id="dctrl"><button type="button" id="snd"></button><button type="button" id="fsb">${ICON.full}<span>Full screen</span></button></div>
    <div class="keyhelp off" id="keyhelp" aria-hidden="true"></div>`;
const stage = $('#stage');
const fit = () =>{
const W = innerWidth || 1600,H = innerHeight || 900,s = Math.min(W / 1600,H / 900),set = (k,v) => stage.style.setProperty(k,v);
set('--s',s.toFixed(5));set('--sw',(W / s).toFixed(2) + 'px');set('--sh',(H / s).toFixed(2) + 'px');
set('--px',((W / s - 1600) / 2).toFixed(2) + 'px');set('--py',((H / s - 900) / 2).toFixed(2) + 'px');
};
addEventListener('resize',fit);fit();
let fitWH = innerWidth + 'x' + innerHeight;
setInterval(() =>{const k = innerWidth + 'x' + innerHeight;if (k!== fitWH){fitWH = k;fit();}},1000);
preloadPhotos();
let room = null,ctl = null,cur = null,curKey = '',soundTold = '';
const timers = [];
const later = (ms,fn) => timers.push(setTimeout(fn,Math.max(0,ms)));
const clearLater = () =>{while (timers.length) clearTimeout(timers.pop());};
function fitText(n,min){
n.style.fontSize = '';n.style.overflowWrap = '';
let px = parseFloat(getComputedStyle(n).fontSize);
while (n.scrollWidth > n.clientWidth + 1 && px > min){px -= 2;n.style.fontSize = px + 'px';}
if (n.scrollWidth > n.clientWidth + 1) n.style.overflowWrap = 'anywhere';
}
const waitHTML = (t,p) => `<div class="d-wait"><div class="logo"><span class="l-top" style="font-size:44px">The Price Is</span><span class="l-bright">${catalogueLetters()}</span><span class="l-avoya ad-sign" style="font-size:23px" aria-label="After Dark"><span class="ad-a">After</span> <span class="ad-d">Da<span class="ad-f">r</span>k</span></span></div><h2>${t}</h2><p>${p}</p></div>`;
setupChrome();
if (!code){stage.innerHTML = `<div class="screen">${waitHTML('No room code','Open the big screen from the host console so it knows which game to show.')}</div>`;return;}
let pingAt = null;
reactScreen(code,pid => room && room.players && room.players[pid] && room.players[pid].name);
store.on(roomPath(code),r =>{
room = r;
const pa = r && r.ping && r.ping.at;
if (pa && pingAt!== null && pa!== pingAt && Math.abs(store.serverNow() - pa) < 10000) Sfx.doorBell();
pingAt = pa || 0;
if (!ctl && key && r && r.meta && r.meta.key === key &&!isAsync(r)) becomeHost();
if (ctl) ctl.setRoom(r?.meta?.key===key&&!isAsync(r)?r:null);
Bumper.room(r);PetShow.update(r);TrumpLine.room(r,'screen');TrumpCard.room(r,'screen');
if (r && r.meta) Glow.on = isAsync(r)?asyncSettingsOf(r).lights:settingsOf(r).lights;
render();
reportSound();
});
function reportSound(force){
if (!room ||!room.meta) return;
const st =!Sfx.on?'muted':Sfx.ready?'on':'click';
if (st === soundTold &&!force) return;
soundTold = st;store.set(roomPath(code) + '/screen',{sound:st,at:store.TS});
}
store.onConnected(c =>{if (c){store.onDisconnectRemove(roomPath(code) + '/screen');soundTold = '';reportSound();}});
(function frame(){if (cur && cur.tick) cur.tick(store.serverNow());requestAnimationFrame(frame);})();
function render(){
let k,build;
if (!room ||!room.meta){k = 'missing';build = () => ({el:mk('screen',waitHTML(`Can't find room ${esc(code)}`,'Start a new game from the host console, then open the big screen from there.'))});}
else if (isAsync(room)){
const fin = room.async && room.async.final,closed = room.meta.status === 'closed';
k = 'async:' + (closed?(fin && fin.info?'res:' + JSON.stringify(fin.board):'wait'):'open');
build = () =>!closed?BUILD.ainvite():fin && fin.info?BUILD.aresults(fin):{el:mk('screen',waitHTML('The results are in!','Counting up the board…'))};
}
else{
const st = stateOf(room);
const scene = st.phase === 'item' || st.phase === 'reveal';
k = st.phase === 'lobby'?'lobby':(st.encore?'e':'') + (scene?'scene:' + st.index + ':' + st.shownAt:st.phase + ':' + st.index);
build = () => scene?BUILD.scene(st):(BUILD[st.phase] || BUILD.end)(st);
}
if (k!== curKey){
clearLater();if (cur && cur.destroy) cur.destroy();
curKey = k;cur = build();
stage.innerHTML = '';stage.appendChild(cur.el);
Effects.enter(cur.el,room && room.meta?(isAsync(room)?'async':stateOf(room).phase):'missing');
if (cur.mounted) cur.mounted();
}else if (cur && cur.update) cur.update();
}
function studioHeader(segment,index,enc = false){
const n = index == null?'':'<span class="studio-index">' + (enc?'Encore ':'') + (index + 1) + ' / ' + itemsOf(room,enc).length + '</span>';
void n;return '<header class="studio-header" aria-label="' + esc(segment) + '"><div class="studio-brand d-mini">' + LOCKUP_SM() + '</div></header>';
}
function studioStatus(movie){
return '<div class="pdp-low broadcast-status"><div class="deal"><div class="sc-count"><span class="ic">' + ICON.gift + '</span><span class="n"></span><span class="state"></span><span class="bar"><i></i></span></div><div class="sc-clock"><span class="ic">' + ICON.clock + '</span><span class="sec"></span><span class="state"></span></div>' +
(movie?'<div class="sc-got"><span class="ic">' + MVI.check + '</span><span class="n"></span><span class="state"></span><span class="who"></span></div>':'') +
'</div>' + countdownHTML() + '</div>';
}
function studioNote(){
return '<div class="pnote sc-line"><div class="tx"><p></p><div class="src"></div></div></div>';
}
function fitStudioQuestion(el,width,height,maximum,minimum){
if (!el) return;
el.style.width = width + 'px';
let size = maximum;
el.style.fontSize = size + 'px';
while (el.offsetHeight > height && size > minimum) el.style.fontSize = (--size) + 'px';
}
let ambTimer = 0;
function startAmbient(){stopAmbient();}
function stopAmbient(){clearTimeout(ambTimer);}
function fitBubbleBox(box){
if (!box ||!box.clientHeight) return;
const old = $('.pb-more',box);if (old) old.remove();
const nodes = $$('.pb',box);nodes.forEach(n =>{n.hidden = false;});
box.classList.toggle('many',nodes.length > 16);box.classList.remove('lots');
const over = () => box.scrollHeight > box.clientHeight + 1;
if (!over()) return;
box.classList.add('many','lots');
if (!over()) return;
const more = mk('pb pb-more','');box.appendChild(more);
for (let k = nodes.length - 1,n = 0;k > 0 && over();k--){nodes[k].hidden = true;n++;more.textContent = `+${n} more`;}
}
function placeBulbs(box){
if (!box) return;
$$('.bulb',box).forEach(b => b.remove());
const w = box.offsetWidth,h = box.offsetHeight,r = 34,sw = w - 2 * r,sh = h - 2 * r,q = Math.PI * r / 2;
const segs = [
[sw,t => [r + t,0]],[q,t =>{const a = -Math.PI / 2 + t / r;return [w - r + r * Math.cos(a),r + r * Math.sin(a)];}],
[sh,t => [w,r + t]],[q,t =>{const a = t / r;return [w - r + r * Math.cos(a),h - r + r * Math.sin(a)];}],
[sw,t => [w - r - t,h]],[q,t =>{const a = Math.PI / 2 + t / r;return [r + r * Math.cos(a),h - r + r * Math.sin(a)];}],
[sh,t => [0,h - r - t]],[q,t =>{const a = Math.PI + t / r;return [r + r * Math.cos(a),r + r * Math.sin(a)];}]];
const per = segs.reduce((s,x) => s + x[0],0),n = Math.max(12,Math.round(per / 32) & ~1);
let html = '';
for (let k = 0;k < n;k++){
let d = k * per / n,pt = [r,0];
for (const [len,f] of segs){if (d <= len){pt = f(d);break;}d -= len;}
html += `<i class="bulb ${k % 2?'a':'b'}" style="left:${pt[0].toFixed(1)}px;top:${pt[1].toFixed(1)}px"></i>`;
}
box.insertAdjacentHTML('beforeend',html);
}
const BUILD ={
ainvite(){
const n = asyncItems(room).length,m = room.meta;
const el = mk('screen studio-set studio-lobby s-lobby s-ainvite enter',`
        <div class="lobby-host" aria-hidden="true"></div>
        <div class="lobby-marquee" id="mq">${catalogueMark()}</div>
        <div class="on-air-count"><strong>Play anytime</strong><div class="ai-sub" id="aisub"></div></div>
        <section class="joincard lobby-kiosk"><h2>Get on the list</h2><div class="qrbox">${QR.svg(shareJoinUrl(code))}</div>
          <div class="scan">Scan or visit</div><div class="url">${urlBreaks(shareJoinUrl(code).replace(/^https?:\/\//i,''))}</div>
          <div class="codelab">${n} questions</div><div class="bigcode">${esc(code)}</div></section>
        <div class="cast-floor"><div class="lob-players"><h3 id="lpc"></h3><div class="pbubbles" id="pbs"></div></div></div>`);
const shown = new Map();
let shut = null;
const paintSub = () =>{const m2 = room.meta ||{};$('#aisub',el).textContent = shut?'Closed for guesses. Results soon!':m2.closeAt?'Results drop ' + fmtDrop(m2.closeAt):'See where you rank the moment you finish';};
function update(){
const pl = namedPlayers(room).filter(([,p]) => p.shownAt || typeof p.i === 'number' || p.done).sort((a,b) => (a[1].joined || 0) - (b[1].joined || 0));
const fin = pl.filter(([,p]) => p.done).length;
$('#lpc',el).innerHTML = pl.length?`<span>${pl.length}</span> ${pl.length === 1?'has':'have'} played${fin?` · <span>${fin}</span> finished`:''}`:'Be the first to play!';
shut =!!(room.meta.closeAt && store.serverNow() >= room.meta.closeAt);paintSub();
const box = $('#pbs',el),ids = new Set(pl.map(([q]) => q));
for (const [q,nd] of shown) if (!ids.has(q)){nd.remove();shown.delete(q);}
for (const [q,p] of pl){
let nd = shown.get(q);
if (!nd){nd = mk('pb',joinIcon(p) + '<span>' + esc(p.name) + '</span>');box.prepend(nd);shown.set(q,nd);}
nd.classList.toggle('done',!!p.done);
}
fitBubbleBox(box);
}
return{
el,update,
tick(now){const sh =!!(room.meta && room.meta.closeAt && now >= room.meta.closeAt);if (sh!== shut){shut = sh;paintSub();}},
mounted(){update();startAmbient();requestAnimationFrame(() => fitBubbleBox($('#pbs',el)));if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => fitBubbleBox($('#pbs',el)));},
destroy:stopAmbient
};
},
aresults(fin){
const board = ents(fin.board).map(([,e]) => e).filter(e => e && e.name),count = (fin.info && fin.info.count) || board.length;
const pd = podium('screen s-final enter',board,'Final results',`${count} ${count === 1?'player':'players'} · ${asyncItems(room).length} questions · play-anytime`,{at:store.serverNow() + 600});
const tw = trumpHolders(fin.trump);
if (tw.length) pd.el.insertAdjacentHTML('beforeend',`<div class="a-trump-corner"><div class="atc-lab">The Trump Card</div><div class="tcd-static">${trumpCardHTML(tw)}</div></div>`);
return pd;
},
lobby(){
const el = mk('screen studio-set studio-lobby s-lobby enter',`
        <div class="lobby-host" aria-hidden="true"></div>
        <div class="lobby-marquee" id="mq">${catalogueMark()}</div>
        <div class="on-air-count" id="lpc"></div>
        <section class="joincard live lobby-kiosk"><h2>Get on the list</h2>
          <div class="qrbox">${QR.svg(liveJoinUrl(code))}</div>
          <div class="scan">Scan or visit</div><div class="url">${urlBreaks(prettyUrl())}</div>
          <div class="codelab">Room code</div><div class="bigcode">${esc(code)}</div></section>
        <div class="cast-floor cast-tags"><div class="pbubbles" id="pbs"></div></div>`);
let ready = false,seen = new Set(),sig = '';
function update(){
const pl = namedPlayers(room).sort((a,b) => (a[1].joined || 0) - (b[1].joined || 0)),n = pl.length;
$('#lpc',el).innerHTML = n?`<span>${n}</span> ${n === 1?'player is':'players are'} in`:'Waiting for the first player…';
const s2 = pl.map(([pid,p]) => pid + ':' + p.name + ':' + iconOf(p)).join('|');
if (s2 === sig) return;
sig = s2;
const added = ready?pl.filter(([pid]) =>!seen.has(pid)).length:0;
const box = $('#pbs',el);
box.innerHTML = pl.map(([pid,p]) => `<div class="pb${ready &&!seen.has(pid)?' fresh':''}">${joinIcon(p)}<span>${esc(p.name)}</span></div>`).join('');
fitBubbleBox(box);
seen = new Set(pl.map(([pid]) => pid));
if (added) Sfx.pop();
}
let amb = null;
return{
el,update,
mounted(){
update();ready = true;
if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => fitBubbleBox($('#pbs',el)));
amb = Glow.every(40000,80000,{quiet:true});
},
destroy(){if (amb) amb();}
};
},
scene(st){
if (isMovie(itemsOf(room,st.encore)[st.index])) return BUILD.movie(st);
const i = st.index,enc = st.encore,items = itemsOf(room,enc),N = items.length,it = items[i];
const here = s => s.index === i &&!!s.encore === enc;
const el = mk('screen studio-set studio-price s-scene' + (enc?' enc':'') + ' enter',studioHeader('Price check',i,enc) + `
        <div class="show-turntable" aria-hidden="true"></div>
        <figure class="stall prize-prop"><div class="pdp-img">${it.double?'<span class="sticker">Double points</span>':''}<div class="art">${artHTML(it,st.shownAt)}</div></div></figure>
        <div class="pdp-info prize-copy">
          <h2 class="sc-name">${esc(it.name)}</h2><div class="pdp-by">${esc(it.subtitle)}</div>
          <p class="pdp-q">${esc(it.question)}</p>
          <div class="tag-wrap"><div class="tagbox"><div class="pdp-pl">Price${it.unit?`<em>${esc(it.unit)}</em>`:''}</div><div class="pdp-price"><div class="pmyst" role="img" aria-label="Price hidden"><span class="cur">$</span><span class="q">???</span></div></div></div></div>
          ${studioNote()}
        </div>
        <div class="show-desk">
          ${factBoxHTML(it,i)}
          <section class="contestant-count"><h3 class="go-cue">Guess on your phone</h3>${studioStatus(false)}</section>
          <div class="pdp-band"><div class="sc-callbox"><div class="sc-calls"></div></div></div>
        </div>`);
wireArt(el);
const row = PriceRow(DRUM_DOLLARS,{bits:true});
$('.pdp-price',el).appendChild(row.el);
const clock = $('.sc-clock',el),sec = $('.sec',clock),cic = $('.ic',clock),stt = $('.state',clock);
const count = $('.sc-count',el),cn = $('.n',count),nbar = $('.bar i',count),cstt = $('.state',count),calls = $('.sc-calls',el);
let mode = null,lastSec = null,sawRun = false,started = false,done = false,plan = null,landedSig = '';
const mmss = t => t >= 60?Math.floor(t / 60) + ':' + String(t % 60).padStart(2,'0'):String(t);
function fitAll(){
fitStudioQuestion($('.pdp-q',el),1220,124,44,26);
fitText($('.sc-name',el),20);
}
let popsOn = false;
function schedulePops(){
const s = stateOf(room);if (popsOn || s.phase!== 'item' ||!here(s)) return;
popsOn = true;
runFacts($('.facts',el),it,i,s.shownAt,later,() => stateOf(room).phase === 'item',() => Sfx.ding());
}
function update(){
const s = stateOf(room);
if (s.phase === 'item' && here(s)){
schedulePops();
const pl = namedPlayers(room),g = guessesFor(room,i,enc),pres = room.presence ||{};
const n = pl.filter(([pid]) => g[pid] && g[pid].v > 0).length;
const den = pl.filter(([pid]) => pres[pid] || (g[pid] && g[pid].v > 0)).length;
const full = den > 0 && n >= den;
cn.textContent = full ||!den?'':`${n} of ${den}`;
nbar.style.transform = `scaleX(${den?Math.min(1,n / den):0})`;
count.classList.toggle('full',full);
cstt.textContent = inPop(count,pl,g,update) || (full?"Everyone's in!":den?'night owls have guessed':'Waiting for the night owls');
el.classList.toggle('loud',settingsOf(room).buzzer);
tick(store.serverNow(),true);
}else if (s.phase === 'reveal' && here(s)){
if (!started) startReveal(s);
else if (!done && s.skipAt && s.skipAt >= s.revealAt) land(resultsOf(room,enc)[i],'skip');
else refix();
}
}
function tick(now,force){
const s = stateOf(room);if (s.phase!== 'item' ||!here(s)) return;
const c = clockInfo(s,now),loud = settingsOf(room).buzzer;
paintCountdown($('.pdp-low .cdl',el),c,s.secs || clockSecsFor(it,settingsOf(room)));
if (c.mode!== mode){
if (c.mode === 'up' && mode === 'run' && sawRun){
if (loud){el.appendChild(mk('stamp',"TIME'S UP!"));Sfx.buzzer();}else Sfx.shopChime();
}
el.classList.toggle('ready',c.mode === 'up');
clock.classList.remove('warn','hot');lastSec = null;
}
if (c.mode!== mode || force){
if (c.mode === 'run') sawRun = true;
mode = c.mode;
if (c.mode === 'open'){cic.innerHTML = ICON.clock;sec.textContent = '';sec.dataset.s = s.secs;stt.textContent = 'Guessing is open';}
if (c.mode === 'run'){cic.innerHTML = ICON.clock;stt.textContent = 'left to guess';}
if (c.mode === 'up'){cic.innerHTML = ICON.lock;sec.textContent = '';sec.dataset.s = 0;stt.textContent = "Time's up! Guesses are locked";}
}
if (c.mode === 'run' && c.sec!== lastSec){
sec.textContent = mmss(c.sec);sec.dataset.s = c.sec;
clock.classList.toggle('warn',c.sec <= 10 && c.sec > 5);clock.classList.toggle('hot',c.sec <= 5);
if (loud && lastSec!= null && c.sec <= 10) Sfx.tick(c.sec <= 5);
lastSec = c.sec;
}
}
function startReveal(s){
const res = resultsOf(room,enc)[i];if (!res ||!(s.revealAt > 0)) return;
started = true;
Effects.revealing(el);
$$('.stamp',el).forEach(n => n.remove());
const elapsed = store.serverNow() - s.revealAt;
if (elapsed > 900) el.classList.add('snap');
el.classList.add('ready','revealing');
if (elapsed > 900){void el.offsetWidth;requestAnimationFrame(() => el.classList.remove('snap'));}
plan = planFor(s,res);
if (plan.lead + 1 > row.nD) row.resize(plan.lead + 1);
$('.sc-line p',el).textContent = res.reveal || '';
$('.sc-line .src',el).textContent = res.fine?'Source: ' + res.fine:'';
const calm = calmMotion();
if (s.skipAt && s.skipAt >= s.revealAt) return land(res,'skip');
if (elapsed >= plan.land) return land(res,'restore');
if (calm){later(plan.land - elapsed,() => land(res,'restore'));return;}
row.play(plan,{elapsed,withHand:settingsOf(room).hand});
later(plan.land - elapsed,() =>{Glow.wave();if (res.mult > 1) Glow.burst({big:true});});
later(plan.land + 300 - elapsed,() =>{santaLooksIn($('.tagbox',el));Sfx.santa();});
later(plan.line - elapsed,() => el.classList.add('lined'));
later(plan.rise - elapsed,() => showCalls(res,false));
later(plan.done - elapsed,() =>{done = true;landedSig = JSON.stringify(res);refix();});
}
function refix(){
const res = resultsOf(room,enc)[i];if (!done ||!res) return;
const sig = JSON.stringify(res);if (sig === landedSig) return;
landedSig = sig;
plan = planFor(stateOf(room),res);
if (plan.lead + 1 > row.nD) row.resize(plan.lead + 1);
row.finish(plan);
$('.sc-line p',el).textContent = res.reveal || '';
$('.sc-line .src',el).textContent = res.fine?'Source: ' + res.fine:'';
showCalls(res,true);
}
function land(res,how){
if (!res ||!plan) return;
done = true;clearLater();landedSig = JSON.stringify(res);
row.finish(plan,{withFlare:how === 'skip'});
Glow.wave();santaLooksIn($('.tagbox',el),how!== 'skip');
if (how === 'skip' && res.mult > 1) Glow.burst({big:true});
el.classList.add('lined');
if (how === 'skip') later(700,() => showCalls(res,false));else showCalls(res,true);
}
function showCalls(res,instant){
Effects.landed(el,res,instant);
const list = calloutsFor(i,res,room,enc);
if (!res.n) list.push({kind:'none',label:'No guesses',names:['Nobody guessed!'],detail:'Not a creature was guessing on this one'});
const h = Math.max(0,list.findIndex(c => c.kind === 'bull' || c.kind === 'close'));
const ordered = [list[h],...list.filter((_,k) => k!== h)];
calls.innerHTML = ordered.map(c =>{
const ic ={close:ICON.target,none:ICON.target,high:ICON.up,bull:ICON.star,beyond:ICON.rocket}[c.kind];
return `<div class="rc c-${c.kind}${c === list[h]?' hero':''}"><div class="ic">${ic}</div><div class="tx"><div class="k">${esc(c.label)}</div><div class="who2${c.names.length && joinNames(c.names).length > 22?' long':''}">${c.names.length?whoWithIcons(c,room):'Nobody'}</div><div class="d">${esc(c.detail)}</div></div></div>`;
}).join('');
el.classList.add('calls');
const cards = $$('.rc',calls);
if (instant){cards.forEach(n =>{n.style.transition = 'none';n.classList.add('up');});el.classList.add('risen');return;}
requestAnimationFrame(() => requestAnimationFrame(() =>{
cards.forEach((n,k) => later(k * 220,() => n.classList.add('up')));
later(900,() => el.classList.add('risen'));
}));
if (res.n) Sfx.chime();
}
return{
el,update,tick,
mounted(){
fitAll();fitArt(el);
if (document.fonts && document.fonts.ready) document.fonts.ready.then(fitAll);
update();
const s = stateOf(room),e = store.serverNow() - (s.shownAt || 0);
if (s.phase === 'item' &&!el.classList.contains('ready')) Sfx.whoosh();
const card = it.double?[enc?'Encore finale':'Last call','Double points']:enc && i === 0?['Encore!',`${N} more ${N === 1?'item':'items'}`]:null;
if (card && s.phase === 'item' && e < 2200){
const fb = mk('fin-banner' + (enc?' enc':''),`<div class="fb"><div class="t1">${card[0]}</div><div class="t2">${card[1]}</div></div>`);
fb.style.animationDelay = fb.firstElementChild.style.animationDelay = (-e) + 'ms';
el.appendChild(fb);
later(2800 - e,() => fb.remove());
if (e < 700) later(260 - e,() =>{Glow.burst({big:true});Sfx.sting();});
}
},
destroy(){row.stop();}
};
},
movie(st){
const i = st.index,enc = st.encore,items = itemsOf(room,enc),N = items.length,it = items[i],kc = kindCount(items,i);
const MAP =!!(it && it.map),MK = MAP?it.map.states.length:0;
const here = s => s.index === i &&!!s.encore === enc;
const el = mk('screen studio-set studio-movie s-scene mv' + (MAP?' mapq':'') + (enc?' enc':'') + ' enter',studioHeader(MAP?'Road trip':'Trivia round',i,enc) + `
        <figure class="stall film-projection${MAP?' map-stall':''}"><div class="pdp-img clue-bay${MAP?' map-bay':''}">${MAP?roadMapSVG({big:true}):clueHTML(it,st.shownAt)}${it.double?'<span class="sticker">Double points</span>':''}</div></figure>
        <div class="pdp-info film-copy">
          ${MAP?`<div class="mv-kick">${MVI.ticket}<span>Road trip quiz</span><small>${MK} states</small></div>`:`<div class="mv-kick">${MVI.ticket}<span>After Dark trivia</span><small>${kc.at} of ${kc.n}</small></div>`}
          <p class="pdp-q">${esc(it.question)}</p>
          <p class="go-cue">${MAP?'Type the states on your phone':TRAVEL.tests[it.id]?'Tap a pin on your phone':'Tap your answer on your phone'}</p>
          ${studioStatus(true)}${studioNote()}
        </div>
        ${MAP?`<div class="answer-lecterns map-key"><div class="answers mk-row">${it.map.states.map((s,k) => `<div class="mk-slot" data-k="${k}" style="--d:${k}"><span class="mk-n">${k + 1}</span><span class="mk-name"><i>?</i><b>${esc(s)}</b></span><span class="mk-st"><b></b><i class="mk-bar"><i></i></i></span></div>`).join('')}</div></div>`:`<div class="answer-lecterns">${answersHTML(it.choices,true)}</div>`}`);
wireArt(el);
const bay = $('.pdp-img',el),box = $('.answers',el);
if(TRAVEL.has(it.id))TRAVEL.bind(el,box,false);
const clock = $('.sc-clock',el),sec = $('.sec',clock),cic = $('.ic',clock),stt = $('.state',clock);
const count = $('.sc-count',el),cn = $('.n',count),nbar = $('.bar i',count),cstt = $('.state',count),got = $('.sc-got',el);
let mode = null,lastSec = null,sawRun = false,started = false,done = false,stage = 0,landedSig = '';
let mapRK = 0,dcam = null;
const dCamTo = (k,ms) =>{const sv = $('.rmap',el);if (!sv) return;if (!dcam) dcam = mapCam(sv);if (dcam) dcam.go(k >= 0?dcam.state(k,ROAD_MAP.w / ROAD_MAP.h):dcam.all(),ms);};
const mmss = t => t >= 60?Math.floor(t / 60) + ':' + String(t % 60).padStart(2,'0'):String(t);
$$('.postcard img',el).forEach(img => img.addEventListener('load',() =>{syncCredit(el,stage >= 2);fitClue(bay,true);}));
function fitAll(){
fitStudioQuestion($('.pdp-q',el),1220,124,44,26);
fitClue(bay,true);
}
function paint(snap){
if (MAP) return paintMapScreen();
const s = stateOf(room),res = resultsOf(room,enc)[i];
paintAnswers(box,{picked:-1,locked:s.phase === 'reveal' || clockInfo(s,store.serverNow()).mode === 'up',stage,answer:res && stage?res.answer - 1:-1,counts:res && stage?res.picks:null,snap});
}
function paintMapScreen(){
const res = resultsOf(room,enc)[i],named =!!res && stage >= 2,revK =!named?0:done || stage >= 3?MK:Math.max(1,mapRK);
paintRoadMap($('.rmap',el),{named,on:named?revK:null,spot:named && stage < 3 &&!done?revK - 1:-1});
$$('.mk-slot',el).forEach((n,k) =>{
const on = named && k < revK;
n.classList.toggle('named',on);
n.classList.toggle('spot',on && stage < 3 &&!done && k === revK - 1);
$('.mk-st b',n).textContent = on && res.n?`${res.per[k]} of ${res.n}`:'';
$('.mk-bar i',n).style.transform = `scaleX(${on && res.n?res.per[k] / res.n:0})`;
n.classList.toggle('counted',on);
});
}
function paintGot(res){
if (MAP){
const top = calloutsFor(i,res,room,enc)[0];
$('.n',got).textContent = res.n?(res.ok?`${res.ok} of ${res.n}`:`${res.best} of ${res.K}`):'';
$('.state',got).textContent =!res.n?'No answers on this one':res.ok?`named all ${res.K}`:'was the best anyone did';
$('.who',got).innerHTML =!res.n?'':top && top.names.length?(res.ok?'All of them: ':'Best: ') + whoWithIcons(top,room):'Nobody named a state';
$('.sc-line p',el).textContent = res.reveal || '';
$('.sc-line .src',el).textContent = srcLine(res.fine || '');
return;
}
const names = calloutsFor(i,res,room,enc)[0];
$('.n',got).textContent = res.n?`${res.ok} of ${res.n}`:'';
$('.state',got).textContent =!res.n?'No answers on this one':res.ok?`got it · +${fmtPts(GAME.moviePoints * res.mult)} each`:'got it';
$('.who',got).innerHTML = (!res.n?'':names && names.names.length?'Got it: ' + whoWithIcons(names,room):'Nobody got this one') +
(res.fast?`<span class="qk">⚡ Quickest: <b>${esc(res.fast.n)}</b> · ${res.fast.s.toFixed(1)} s</span>`:'');
$('.sc-line p',el).textContent = res.reveal || '';
$('.sc-line .src',el).textContent = srcLine(res.fine || '');
}
function update(){
const s = stateOf(room);
if (s.phase === 'item' && here(s)){
const pl = namedPlayers(room),g = guessesFor(room,i,enc),pres = room.presence ||{};
const n = pl.filter(([pid]) => g[pid] && g[pid].v > 0).length;
const den = pl.filter(([pid]) => pres[pid] || (g[pid] && g[pid].v > 0)).length;
const full = den > 0 && n >= den;
cn.textContent = full ||!den?'':`${n} of ${den}`;
nbar.style.transform = `scaleX(${den?Math.min(1,n / den):0})`;
count.classList.toggle('full',full);
cstt.textContent = inPop(count,pl,g,update) || (full?"Everyone's in!":den?'have answered':'Waiting for players');
el.classList.toggle('loud',settingsOf(room).buzzer);
tick(store.serverNow(),true);
}else if (s.phase === 'reveal' && here(s)){
if (!started) startReveal(s);
else if (!done && s.skipAt && s.skipAt >= s.revealAt) land(resultsOf(room,enc)[i],'skip');
else refix();
}
}
function tick(now,force){
const s = stateOf(room);if (s.phase!== 'item' ||!here(s)) return;
const c = clockInfo(s,now),loud = settingsOf(room).buzzer;
paintCountdown($('.pdp-low .cdl',el),c,s.secs || clockSecsFor(it,settingsOf(room)));
if (c.mode!== mode){
if (c.mode === 'up' && mode === 'run' && sawRun){
if (loud){el.appendChild(mk('stamp',"TIME'S UP!"));Sfx.buzzer();}else Sfx.shopChime();
}
el.classList.toggle('ready',c.mode === 'up');
clock.classList.remove('warn','hot');lastSec = null;
}
if (c.mode!== mode || force){
if (c.mode === 'run') sawRun = true;
mode = c.mode;
if (c.mode === 'open'){cic.innerHTML = ICON.clock;sec.textContent = '';sec.dataset.s = s.secs;stt.textContent = 'Answers are open';}
if (c.mode === 'run'){cic.innerHTML = ICON.clock;stt.textContent = 'left to answer';}
if (c.mode === 'up'){cic.innerHTML = ICON.lock;sec.textContent = '';sec.dataset.s = 0;stt.textContent = "Time's up! Answers are locked";paint();}
}
if (c.mode === 'run' && c.sec!== lastSec){
sec.textContent = mmss(c.sec);sec.dataset.s = c.sec;
clock.classList.toggle('warn',c.sec <= 10 && c.sec > 5);clock.classList.toggle('hot',c.sec <= 5);
if (loud && lastSec!= null && c.sec <= 10) Sfx.tick(c.sec <= 5);
lastSec = c.sec;
}
}
function startReveal(s){
const res = resultsOf(room,enc)[i];if (!res ||!(s.revealAt > 0)) return;
started = true;
$$('.stamp',el).forEach(n => n.remove());
const e = store.serverNow() - s.revealAt,P = MAP?mapPlan(MK):MOVIE_PLAN;
el.classList.add('ready','revealing');
cic.innerHTML = ICON.lock;sec.textContent = '';stt.textContent = MAP?'And the states are…':'And the answer is…';
paintGot(res);paint();
if (s.skipAt && s.skipAt >= s.revealAt) return land(res,'skip');
if (e >= (MAP?P.bars:P.land) - 150) return land(res,'restore');
if (calmMotion()){later(P.land - e,() => land(res,'restore'));return;}
later(P.dim - e,() =>{stage = Math.max(stage,1);paint();});
if (MAP){
later(P.land - e,() =>{stage = Math.max(stage,2);el.classList.add('touring');syncCredit(el,true);});
for (let k = 0;k < MK;k++) later(P.land + k * P.step - e,() =>{mapRK = Math.max(mapRK,k + 1);paint();dCamTo(k,k?850:1000);Sfx.ding();});
later(P.bars - e,() =>{stage = 3;mapRK = MK;el.classList.remove('touring');paint();dCamTo(-1,1100);el.classList.add('lit');Glow.wave();if (res.ok){Sfx.chime();if (!calmMotion()) confetti(2600,90);}});
}else{
later(P.land - e,() =>{stage = Math.max(stage,2);paint();el.classList.add('lit');syncCredit(el,true);Glow.wave();Sfx.sting();if (res.mult > 1) Glow.burst({big:true});});
later(P.bars - e,() =>{stage = 3;paint();if (res.ok) Sfx.chime();});
}
later(P.line - e,() => el.classList.add('lined'));
later(P.done - e,() =>{done = true;landedSig = JSON.stringify(res);refix();});
}
function land(res,how){
if (!res) return;
done = true;clearLater();landedSig = JSON.stringify(res);
stage = 3;if (MAP){mapRK = MK;el.classList.remove('touring');dCamTo(-1,how === 'skip'?700:0);}
paintGot(res);paint(how!== 'skip');
el.classList.add('lit','lined');syncCredit(el,true);Glow.wave();
if (how === 'skip'){Sfx.sting();if (res.mult > 1) Glow.burst({big:true});}
}
function refix(){
const res = resultsOf(room,enc)[i];if (!done ||!res) return;
const sig = JSON.stringify(res);if (sig === landedSig) return;
landedSig = sig;paintGot(res);paint(true);
}
return{
el,update,tick,
mounted(){
fitAll();
if (document.fonts && document.fonts.ready) document.fonts.ready.then(() =>{if (el.isConnected) fitAll();});
update();
const s = stateOf(room),e = store.serverNow() - (s.shownAt || 0);
if (s.phase === 'item' &&!el.classList.contains('ready')) Sfx.whoosh();
const card = it.double?[enc?'Encore finale':'Last call','Double points']:enc && i === 0?['Encore!',`${N} more ${N === 1?'question':'questions'}`]:null;
if (card && s.phase === 'item' && e < 2200){
const fb = mk('fin-banner' + (enc?' enc':''),`<div class="fb"><div class="t1">${card[0]}</div><div class="t2">${card[1]}</div></div>`);
fb.style.animationDelay = fb.firstElementChild.style.animationDelay = (-e) + 'ms';
el.appendChild(fb);
later(2800 - e,() => fb.remove());
if (e < 700) later(260 - e,() =>{Glow.burst({big:true});Sfx.sting();});
}
}
};
},
standings(st){
const enc = st.encore,upto = Math.max(st.index,lastRevealed(room,enc));
const list = standings(room,upto,enc,st.index),top = list.slice(0,8),max = Math.max(1,...list.map(e => e.total));
const rows = top.map((e,k) =>{
const mv = upto > 0?e.prevRank - e.rank:0;
const mvs = upto === 0?'':mv > 0?`<span class="mv up">▲ ${mv}</span>`:mv < 0?`<span class="mv down">▼ ${-mv}</span>`:'<span class="mv">–</span>';
return `<div class="st-row r${e.rank}" style="animation-delay:${k * 90}ms"><div class="rk">${e.rank}</div><div class="nm">${esc(e.name)}</div>
          <div class="trk"><i style="width:${(e.total / max * 100).toFixed(1)}%;animation-delay:${250 + k * 90}ms"></i></div>
          <div class="tot">${fmtPts(e.total)}</div>${mvs || '<span class="mv"></span>'}<div class="rd">+${fmtPts(e.last)} this round</div></div>`;
}).join('');
const el = mk('screen studio-set studio-scores s-standings' + (enc?' enc':'') + ' enter',studioHeader('Scoreboard',st.index,enc) + `
        <div class="st-title"><h2>${enc?'Encore standings':'Standings'}</h2><span>after item ${upto + 1} of ${itemsOf(room,enc).length}</span></div>
        <div class="standings-spot" aria-hidden="true"></div><div class="st-list">${rows || '<div class="d-wait"><p>No players yet.</p></div>'}</div>
        ${list.length > 8?`<div class="st-more">…and ${list.length - 8} more. Your rank is on your phone.</div>`:''}`);
return{el,mounted(){Sfx.whoosh();}};
},
evote(st){
const n = (room.state && room.state.en) || ENCORE_ITEMS.length;
const el = mk('screen studio-set studio-evote s-evote enter',studioHeader('Encore vote') + `
        <div class="ev-spot" aria-hidden="true"></div>
        <div class="ev-title"><p class="ev-kick">Before the final results</p><h2>Encore?</h2><p class="ev-sub">${n} more ${n === 1?'question':'questions'} · your points carry over · vote on your phone</p></div>
        <div class="ev-sides">
          <div class="ev-side yes"><div class="ev-label"><span class="ev-ic" aria-hidden="true">${ICON.star}</span><span>Yes, encore!</span></div><div class="ev-count"><b>0</b><small>votes</small></div><div class="ev-meter"><i></i></div><div class="ev-names"></div></div>
          <div class="ev-or" aria-hidden="true">or</div>
          <div class="ev-side no"><div class="ev-label"><span class="ev-ic" aria-hidden="true">${ICON.gift}</span><span>Show the results</span></div><div class="ev-count"><b>0</b><small>votes</small></div><div class="ev-meter"><i></i></div><div class="ev-names"></div></div>
        </div>
        <div class="ev-foot"><span class="ev-in"></span></div>`);
let seen = -1;
const tagOf = ([q,p]) => `<span class="ev-tag" data-p="${esc(q)}">${joinIcon(p)}<span>${esc(p.name)}</span></span>`;
function paint(){
const t = evoteTally(room),tot = Math.max(t.here,t.voted,1);
for (const [cls,k,who] of [['yes',t.yes,t.yesP],['no',t.no,t.noP]]){
const side = $('.ev-side.' + cls,el),b = $('.ev-count b',side);
if (b.textContent!== String(k)){b.textContent = k;restartClass(b,'bump');}
$('.ev-count small',side).textContent = k === 1?'vote':'votes';
$('.ev-meter i',side).style.width = (k / tot * 100).toFixed(1) + '%';
const box = $('.ev-names',side),shown = who.slice(0,14),have = new Set($$('.ev-tag',box).map(x => x.dataset.p));
$$('.ev-tag',box).forEach(x =>{if (!shown.some(([q]) => q === x.dataset.p)) x.remove();});
shown.forEach(w =>{if (!have.has(w[0])) box.insertAdjacentHTML('beforeend',tagOf(w).replace('class="ev-tag"','class="ev-tag fresh"'));});
const more = $('.ev-more',box);if (more) more.remove();
if (who.length > shown.length) box.insertAdjacentHTML('beforeend',`<span class="ev-tag ev-more">+${who.length - shown.length}</span>`);
side.classList.toggle('lead',k > 0 && t.yes!== t.no && k === Math.max(t.yes,t.no));
}
$('.ev-in',el).textContent = `${t.voted} of ${Math.max(t.here,t.voted)} ${Math.max(t.here,t.voted) === 1?'has':'have'} voted`;
if (seen >= 0 && t.voted > seen) Sfx.pop();
seen = t.voted;
}
return{el,update:paint,mounted(){paint();Sfx.whoosh();}};
},
final(st){
const list = grandStandings(room),nq = grandCount(room);
return podium('screen s-final enter',list,'Final results',`${list.length} ${list.length === 1?'player':'players'} · ${nq} questions`,st);
},
efinal(st){
const list = standings(room,st.index,true),played = st.index + 1;
if (!list.length) return{el:mk('screen s-efinal enter',waitHTML('The store is closed','Nobody played the encore this time.')),mounted:startAmbient,destroy:stopAmbient};
return podium('screen s-final s-efinal enter',list,'Encore champion',`${list.length} player${list.length === 1?'':'s'} · ${played} encore item${played === 1?'':'s'}${played < itemsOf(room,true).length?' (ended early)':''}`,st);
},
poll(st){
const votes = POLL.options.map((label,k) => ({label,k,names:[]}));
namedPlayers(room).forEach(([,p]) =>{if (typeof p.poll === 'number' && votes[p.poll]) votes[p.poll].names.push(p.name);});
const total = votes.reduce((s,v) => s + v.names.length,0),max = Math.max(1,...votes.map(v => v.names.length));
const sorted = [...votes].sort((a,b) => b.names.length - a.names.length || a.k - b.k);
const rows = sorted.map((v,k) =>{
const n = v.names.length,top = total && n === max;
return `<div class="pl-row${top?' top':''}" data-k="${k}"><div class="lb">${esc(v.label)}${top?'<span class="tp">Top pick</span>':''}</div>
          <div class="ct">${n}<small>${total?Math.round(n / total * 100):0}%</small></div>
          <div class="trk"><i style="width:${(n / max * 100).toFixed(1)}%"></i></div>
          <div class="names">${n?esc(v.names.slice(0,9).join(', ')) + (n > 9?` and ${n - 9} more`:''):'No takers'}</div></div>`;
}).join('');
const el = mk('screen studio-set studio-poll s-poll enter',studioHeader('Audience poll') + `<div class="poll-spot" aria-hidden="true"></div><div class="pl-title"><h2>${esc(POLL.question)}</h2><p>${total?`${total} ${total === 1?'person':'people'} answered in the lobby`:'Nobody answered the poll this time'}</p></div><div class="pl-rows">${rows}</div>`);
return{
el,mounted(){
const elapsed = store.serverNow() - (st.at || 0);
$$('.pl-row',el).forEach((r,k) =>{if (elapsed > 5000) r.classList.add('on');else later(500 + k * 450 - elapsed,() =>{r.classList.add('on');Sfx.pop();});});
}
};
},
end(){
const list = grandStandings(room),champs = list.filter(e => e.rank === 1 && e.total > 0);
const eUpto = lastRevealed(room,true),elist = eUpto >= 0 &&!encoreBefore(room)?standings(room,eUpto,true):[],echamps = elist.filter(e => e.rank === 1 && e.total > 0);
const both = echamps.length > 0,names = l => esc(joinNames(l.map(e => e.name)));
const result = both
?`<div class="champs2"><div class="c2"><span>Game champion</span><b>${champs.length?names(champs):'—'}</b>${champs.length?`<em>${fmtPts(champs[0].total)} pts</em>`:''}</div>
            <div class="c2 enc"><span>Encore champion</span><b>${names(echamps)}</b><em>${fmtPts(echamps[0].total)} pts</em></div></div>`
:champs.length?`<div class="champ">Congratulations, <b>${names(champs)}</b>!</div>`:'';
const fit = () => $$('.champs2 b',el).forEach(n => fitText(n,22));
const champ = champs.length?joinNames(champs.map(e => e.name)):list.length?list[0].name:'';
const others = list.filter(e =>!champs.includes(e) && e.name!== champ).map(e => e.name);
const el = mk('screen studio-set studio-end s-end enter',studioHeader('Curtain call') + `<div class="hcard">
          <div class="lob-swag">${BART.garland(1600,74,5,9,{drop:20})}</div>
          ${BART.ground(1600,110).replace('class="ground"','class="hc-snow"')}
          ${list.length?BART.nameTree([champ].concat(others),696,630,champ):''}
          <div class="hc-mid"><div class="logo">${LOCKUP_BIG()}</div><h2>Happy birthday!</h2><div class="from">We love you, Mom</div><div class="date"><span class="scrim">The Price Is Bright: After Dark · Holiday 2026</span></div>
            ${both?result:''}</div>
          ${BART.santa({wave:true,cls:'hc-santa'})}
        </div>`);
let amb = null;
return{
el,destroy(){if (amb) amb();},
mounted(st2){
fit();if (document.fonts && document.fonts.ready) document.fonts.ready.then(fit);
const e = store.serverNow() - ((room && room.state && room.state.at) || 0);
const card = $('.hcard',el),names = $$('.nt-name',el).reverse(),ch = $('.nt-champ',el);
if (!calmMotion() && e < 1500){card.classList.add('rise');names.forEach((n,k) =>{n.style.animationDelay = (k * 60) + 'ms';});if (ch) ch.style.animationDelay = (names.length * 60 + 200) + 'ms';}
if (e < 2500) later(700 - e,() =>{if (!Glow.burst({big:true})) Glow.wave();});
}
};
}
};
function podium(cls,list,title,sub,st){
const el = mk(cls + ' studio-set studio-award award-page',studioHeader(title) + awardStage(list,title,sub) +
'<div class="stage-curtains" aria-hidden="true"><i class="cur l"></i><i class="cur r"></i><b class="cur-spot"></b></div><div class="stage-front" aria-hidden="true"></div>');
return{el,mounted(){curtainCall(el,store.serverNow() - (st.at || 0),later,true);openAward(el,list,st,later,{sound:true,lead:CURTAIN.lead});}};
}
function setupChrome(){
const snd = $('#snd'),fsb = $('#fsb'),dctrl = $('#dctrl');
const paint = () =>{
snd.innerHTML = Sfx.on && Sfx.ready?ICON.soundOn + '<span>Sound on</span>':ICON.soundOff + '<span>Sound off</span>';
if (code) reportSound();
};
const toggleSound = () =>{Sfx.on =!(Sfx.on && Sfx.ready);Bumper.setMuted(!Sfx.on);setTimeout(paint,150);};
const wake = e =>{
if (e.composedPath().includes(snd) || e.key?.toLowerCase() === 'm') return;
if (Sfx.on &&!Sfx.ready){Sfx.unlock();setTimeout(paint,150);}
};
snd.addEventListener('click',e =>{e.stopPropagation();toggleSound();});
const full = () =>{
const d = document,el = d.documentElement,ok = r =>{if (r && r.catch) r.catch(() =>{});};
if (d.fullscreenElement || d.webkitFullscreenElement){const x = d.exitFullscreen || d.webkitExitFullscreen;if (x) ok(x.call(d));}
else{const q = el.requestFullscreen || el.webkitRequestFullscreen;if (q) ok(q.call(el));}
};
fsb.addEventListener('click',e =>{e.stopPropagation();fsb.blur();full();});
addEventListener('pointerdown',wake);addEventListener('keydown',wake);
addEventListener('keydown',e =>{
if (e.repeat || e.ctrlKey || e.metaKey || e.altKey) return;
if (e.key === 'm' || e.key === 'M') toggleSound();
if (e.key === 'f' || e.key === 'F') full();
});
let idle = 0;
const poke = () =>{dctrl.classList.remove('quiet');document.body.classList.remove('hide-cursor');clearTimeout(idle);idle = setTimeout(() =>{dctrl.classList.add('quiet');document.body.classList.add('hide-cursor');},3000);};
addEventListener('mousemove',poke);poke();paint();
}
function becomeHost(){
ctl = makeController(code);
setInterval(()=>{
if(!room?.meta||room.meta.key!==key||isAsync(room)||!store.cueChange||document.hidden)return;
ctl.autoBumper(1500);ctl.autoCall(1500)
},400);
store.on(ROOT + '/overrides',o => ctl.setOverrides(o));
store.on(ROOT + '/encorePool',p => ctl.setPool(p));
const help = $('#keyhelp');
help.innerHTML = '<div><kbd>Space</kbd>Next step (also → or a clicker)</div><div><kbd>E</kbd>End the clock now</div><div><kbd>+</kbd>Add 15 seconds</div><div><kbd>S</kbd>Standings / back</div><div><kbd>M</kbd>Sound on or off</div><div><kbd>F</kbd>Full screen</div><div><kbd>?</kbd>Show or hide these keys</div>';
let helpT = 0;
const showHelp = ms =>{help.classList.remove('off');clearTimeout(helpT);if (ms) helpT = setTimeout(() => help.classList.add('off'),ms);};
if (stateOf(room).phase === 'lobby') showHelp(7000);
let last = 0;
addEventListener('keydown',e =>{
if (!room?.meta || room.meta.key!==key || isAsync(room) || e.defaultPrevented || e.repeat || e.ctrlKey || e.metaKey || e.altKey || e.target?.closest?.('button, a, input, select, textarea, [contenteditable="true"]')) return;
const k = e.key,st = stateOf(room),now = Date.now();
const go = (kind,arg) =>{if (now - last < 700) return;last = now;ctl.act(kind,arg);};
if (k === ' ' || k === 'Enter' || k === 'ArrowRight' || k === 'PageDown'){
e.preventDefault();
const p = ctl.primary();
if (st.phase === 'reveal' && p.kind!== 'skip' && store.serverNow() < revealLandsAt(st,resultsOf(room,st.encore)[st.index]) + 800) return;
if (p.kind) go(p.kind,p.arg);
}
else if (k === 'e' || k === 'E'){if (clockInfo(st,store.serverNow()).mode === 'run') go('stop');}
else if (k === '+' || k === '='){if (ctl.secondary().some(x => x.kind === 'extend')) go('extend');}
else if (k === 's' || k === 'S'){const sec = ctl.secondary();if (sec.some(x => x.kind === 'standings')) go('standings');else if (sec.some(x => x.kind === 'back')) go('back');}
else if (k === '?' || k === '/' || k === 'h' || k === 'H'){if (help.classList.contains('off')) showHelp(0);else help.classList.add('off');}
});
}
}
