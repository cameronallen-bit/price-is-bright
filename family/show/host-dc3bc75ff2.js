"use strict";
function HostApp(code){
document.body.classList.add('role-host');
document.title = 'Host console · After Dark';
const app = $('#app');
let overrides ={},room = null,ctl = null,sheetMode = 'edit',pool = null,unsubRoom = null,roomTimer = 0,nowSig = '';
const leaveRoom = () =>{if (unsubRoom){unsubRoom();unsubRoom = null;}clearInterval(roomTimer);room = null;};
const brand = '<div class="h-brand"><span class="l-top">The Price Is</span><span class="l-bright">' + catalogueLetters() + '</span><span class="l-avoya ad-sign" aria-label="After Dark"><span class="ad-a">After</span> <span class="ad-d">Da<span class="ad-f">r</span>k</span></span></div>';
const modeLine = () => 'Demo mode · This room is shared between tabs of this browser.';
store.on(ROOT + '/overrides',o =>{overrides = o ||{};if (ctl) ctl.setOverrides(overrides);paintSheet();paintPool();});
store.on(ROOT + '/encorePool',p =>{pool = p || null;if (ctl) ctl.setPool(pool);paintPool();nowSig = '';if (room && room.meta) paintNow();});
if (!code) startScreen();else route(code);
const deskIcon = d => '<svg viewBox="0 0 24 24" class="icon" aria-hidden="true">' + d + '</svg>';
const DESK_ICON ={
people:deskIcon('<circle cx="9" cy="8" r="3.5" fill="currentColor"/><path d="M2.6 19.6a6.4 6.4 0 0 1 12.8 0Z" fill="currentColor"/><circle cx="17.3" cy="9.2" r="2.7" fill="currentColor" opacity=".7"/><path d="M16.2 14.4a5.2 5.2 0 0 1 5.3 5.2h-3.9a8.2 8.2 0 0 0-1.4-5.2Z" fill="currentColor" opacity=".7"/>'),
book:deskIcon('<path d="M12 6.3C10.2 4.9 7.6 4.3 4 4.5v13.2c3.6-.2 6.2.4 8 1.8 1.8-1.4 4.4-2 8-1.8V4.5c-3.6-.2-6.2.4-8 1.8Z" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round"/><path d="M12 6.3v13.2" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/>'),
sliders:deskIcon('<path d="M4 7h8.6M17.8 7H20M4 12h2.2M11.4 12H20M4 17h9.6M18.8 17H20" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/><circle cx="15.2" cy="7" r="2.4" fill="currentColor"/><circle cx="8.8" cy="12" r="2.4" fill="currentColor"/><circle cx="16.2" cy="17" r="2.4" fill="currentColor"/>')
};
function deskNav(views){
return '<nav class="desk-nav" aria-label="Host workspaces">' + views.map(([id,label,icon],i) =>
'<button type="button" data-desk-view="' + id + '" aria-controls="' + id + '"' +
(i?'':' aria-current="page"') + '>' + (DESK_ICON[icon] || ICON[icon]) + '<span>' + label + '</span></button>').join('') + '</nav>';
}
function deskTools(){
const desk = $('.director-room',app),choices = $$('[data-desk-view]',desk);
function open(id){
choices.forEach(button =>{
const active = button.dataset.deskView === id;
const panel = document.getElementById(button.dataset.deskView);
panel.hidden =!active;
if (active){
button.setAttribute('aria-current','page');
if (panel.tagName === 'DETAILS') panel.open = true;
}else{
button.removeAttribute('aria-current');
if (panel.tagName === 'DETAILS') panel.open = false;
}
});
desk.dataset.view = id;
const workspace = $('.desk-space',desk);
if (workspace) workspace.scrollTop = 0;
}
choices.forEach(button =>{
const panel = document.getElementById(button.dataset.deskView);
button.onclick = () => open(panel.id);
if (panel.tagName === 'DETAILS') panel.addEventListener('toggle',() =>{
if (panel.open && panel.hidden) open(panel.id);
});
});
open(choices[0].dataset.deskView);
return open;
}
function directorHeader(c,async){
return '<header class="director-head"><div class="desk-brand">' + brand + '</div><h1>Director’s desk</h1><div class="desk-roomcode"><span>Room</span><b>' + esc(c) + '</b></div>' +
(async?'<button class="btn small" id="hajoin" type="button">Copy join link</button>':
'<div class="desk-head-keys"><button class="btn soft small" id="hjoin" type="button">Copy join link</button><button class="btn small" id="hdisp" type="button">Open big screen</button></div>') + '</header>';
}
function startScreen(){
leaveRoom();
const last = KV.get('tpibFam24Q:host:last'),recent = recentRooms();
app.innerHTML = `<main class="h-wrap director-entrance"><header class="desk-start-header">${brand}<span>Private host controls</span></header>
      <div class="desk-start-body"><div class="desk-mic-bay"><div class="cue-still-life" aria-hidden="true"></div></div>
        <div class="desk-mode-controls"><h1>Director’s<br><em>desk</em></h1>
          <button id="hnewg" class="launch-key live" type="button"><span class="launch-symbol" aria-hidden="true">${ICON.bell}</span><span><b>New live game</b><small>Run the show on a shared screen</small></span></button>
          <button id="hnewa" class="launch-key" type="button"><span class="launch-symbol" aria-hidden="true">${ICON.clock}</span><span><b>New play-anytime game</b><small>Invite players to play at their own pace</small></span></button>
          ${last?`<button class="host-resume" type="button" id="hres">Resume room ${esc(last)}</button>`:''}
        </div></div>
      <section class="panel h-setup" id="hsetup" hidden></section>
      <div class="start-drawers">
      ${recent.length?`<details class="panel h-recent h-fold"><summary><span class="t">Recent rooms</span></summary><div class="hr-list">${recent.map(r => `<button type="button" class="hr-row" data-room="${esc(r.c)}"><span class="code">${esc(r.c)}</span><span class="k">${r.kind === 'async'?'Play-anytime':'Live game'}</span><span class="s" data-rs="${esc(r.c)}"></span><span class="when">${esc(fmtWhen(r.at))}</span></button>`).join('')}</div></details>`:''}
      <details class="panel h-fold" id="fsheet0"><summary><span class="t">Question book</span><span class="d">Edits save for every game</span></summary><div class="rs" id="hsheet"></div>
      <p class="h-tip">${N_ITEMS} questions • Birthday edition. Edits here apply to new games.</p>${poolBlock()}</details></div>
      ${store.mode === 'firebase'?'':`<div class="h-mode">${modeLine()}</div>`}
      </main>`;
sheetMode = 'edit';buildSheet();buildPool();
$('#hnewg').onclick = createRoom;
$('#hnewa').onclick = showAsyncSetup;
const r = $('#hres');if (r) r.onclick = () => go(last);
$$('.hr-row',app).forEach(b =>{b.onclick = () => go(b.dataset.room);});
recent.forEach(async x =>{
let m = null;try{m = await getWithin(roomPath(x.c) + '/meta',8000);}catch (e){return;}
const cell = $(`[data-rs="${x.c}"]`,app);if (!cell) return;
if (!m){cell.closest('.hr-row').remove();recentDrop(x.c);return;}
cell.innerHTML = m.mode === 'async'?(m.status === 'closed'?'<span class="chip">Closed</span>':'<span class="chip green">Open</span>'):'';
});
}
function recentRooms(){try{const v = JSON.parse(KV.get('tpibFam24Q:host:recent') || '[]');return Array.isArray(v)?v.filter(x => x && /^[A-Z]{4}$/.test(x.c)).slice(0,6):[];}catch (e){return [];}}
function recentAdd(c,kind){const l = recentRooms().filter(x => x.c!== c);l.unshift({c,kind,at:Date.now()});KV.set('tpibFam24Q:host:recent',JSON.stringify(l.slice(0,6)));}
function recentDrop(c){KV.set('tpibFam24Q:host:recent',JSON.stringify(recentRooms().filter(x => x.c!== c)));}
function go(c,key){
const k = key || KV.get('tpibFam24Q:host:key:' + c) || '';
try{history.replaceState(null,'',hostUrl(c) + (k?'&key=' + encodeURIComponent(k):''));}catch (e){}
route(c);
}
async function route(c){
let m = null;
try{m = await getWithin(roomPath(c) + '/meta',4000);}catch (e){}
if (m && m.mode === 'async') openAsyncRoom(c);else openRoom(c);
}
async function newRoomCode(value){
for(let i=0;i<8;i++){
const c=roomCode(),base=roomPath(c);
if(!codeFree(await getWithin(base+'/meta')))continue;
if(store.createRoomIfFree?await store.createRoomIfFree(base,value):await store.set(base,value))return c;
}
throw Error('No available room code. Please try again.')
}
async function createRoom(){
const b = $('#hnewg');if (b){b.disabled = true;b.textContent = 'Creating…';}
try{
const key = rid(8).slice(1);
const c = await newRoomCode({
meta:{created:store.TS,key,v:1,edition:3},
state:{phase:'lobby',index:-1},
settings:{timer:GAME.clockSeconds,movieTimer:GAME.movieClockSeconds,autoStart:GAME.autoStartClock,autoEnd:GAME.autoEndWhenAllIn}
});
KV.set('tpibFam24Q:host:last',c);recentAdd(c,'live');
go(c);
}catch (e){
console.error(e);
toast(e && e.timeout?"Couldn't reach the database. Check the internet connection and the databaseURL in FIREBASE_CONFIG.":"Couldn't create a room. Check the connection and Firebase rules.");
if (b){b.disabled = false;b.textContent = 'New Live Game';}
}
}
function openRoom(c){
leaveRoom();
code = c;ctl = makeController(c);ctl.setOverrides(overrides);ctl.setPool(pool);sheetMode = 'room';nowSig = '';
KV.set('tpibFam24Q:host:last',c);
app.innerHTML = `<main class="h-wrap director-room">
      ${directorHeader(c,false)}
      <div class="desk-interior">
        ${deskNav([['hnow','On stage','eye'],['hplayers','Players','people'],['fsheet','Question book','book'],['fset','Settings','sliders'],['fhow','Guide','question']])}
        <div class="desk-space">
          <section class="desk-live" id="hnow" aria-label="On stage"><p class="muted">Opening the room…</p></section>
          <section class="desk-sheet" id="hplayers" aria-label="Players" hidden></section>
          <details class="panel h-fold desk-sheet" id="fsheet" hidden><summary>Question book</summary><h2>Question book</h2><div class="rs" id="hsheet"></div>${poolBlock()}</details>
          <details class="panel h-fold desk-sheet" id="fset" hidden><summary>Settings</summary><h2>Show settings</h2><div id="hset"></div></details>
          <details class="panel h-fold desk-sheet" id="fhow" hidden><summary>Guide</summary><h2>Host guide</h2><div class="h-how">
            <p>Open the big screen on the TV or share it with computer sound. Click it once for sound, then use Test sound before the opening number. Keep this desk open.</p>
            <p>Send the join link or have players scan the code on the shared screen. Everyone can play on a phone or a laptop.</p>
            <p><kbd>Space</kbd> or <kbd>→</kbd> advances the current cue on this desk. On the big screen, <kbd>E</kbd> ends the clock, <kbd>+</kbd> adds 15 seconds and <kbd>?</kbd> lists the shortcuts.</p>
            <p><b>Start the game</b> opens with The Killers. Five Ryan James Monroe spots run throughout the game. Phones start the spots muted. Roll Mom’s video after question 3 and the news after 9. Before question 16, <b>Ring the phones</b> starts the call. After 16, let everyone rank nicknames for Daisy, Leo and Django. Reveal each result when the ballots are in.</p>
            <p>Question 5 is the road-trip map. Each phone zooms in on one state at a time; players type the names and lock them in. Close spellings count on their own. After the answer, <b>What they typed</b> on this desk shows any answer that didn't count: click it to count it (or click a counted one to take it back), and every score updates.</p>
            <p>After the last question, play the Christmas encore. The podium follows automatically, then you can reveal the Golden Turkey poll.</p>
            <p><button class="btn soft small" id="hdl" type="button">Copy big-screen link</button> <span class="faint">This private link includes host controls.</span></p>
          </div></details>
        </div>
      </div>
      <div class="desk-transport"><div class="desk-feed"><span class="chip h-scr" id="hscr"></span><button class="btn soft small" id="htest" type="button">Test sound</button></div><div id="htransport"></div></div>
      </main>`;
buildPool();
deskTools();
const key = () => (room && room.meta && room.meta.key) || '';
$('#hdisp').onclick = () =>{
const W = Math.min(1600,(screen.availWidth || 1600) - 40),H = Math.min(900,(screen.availHeight || 900) - 60);
const w = window.open(displayUrl(c,key()),'tpib-display-' + c,`popup=yes,width=${W},height=${H}`);
if (!w) toast('Pop-up blocked. Allow pop-ups for this page, or use “Copy big-screen link” under How to run it.');else w.focus();
};
$('#hjoin').onclick = async () => toast(await copyText(liveJoinUrl(c))?'Join link copied. Paste it in the group chat.':liveJoinUrl(c));
$('#hdl').onclick = async () => toast(await copyText(displayUrl(c,key()))?'Big-screen link copied. It includes your host controls, so keep it to yourself.':displayUrl(c,key()));
$('#htransport').addEventListener('click',onNowClick);
$('#hnow').addEventListener('click',onMapFix);
$('#htest').onclick = () =>{
const sc = room && room.screen;
if (!sc) return toast('Open the big screen first, then click it once for sound.');
store.set(roomPath(c) + '/ping',{at:store.TS});
toast(sc.sound === 'on'?'Ringing the shop-door bell on the big screen.':sc.sound === 'muted'?'The big screen is muted: press M on it.':'Click the big screen once for sound, then try again.');
};
if (!window.__hostKeys){
window.__hostKeys = true;
addEventListener('keydown',e =>{
if (e.ctrlKey || e.metaKey || e.altKey || e.repeat) return;
if (e.key!== ' ' && e.key!== 'ArrowRight') return;
const t = e.target,tag = (t && t.tagName) || '';
if (/^(INPUT|TEXTAREA|SELECT)$/.test(tag) || (t && t.isContentEditable)) return;
if (t && t.closest('.desk-nav, .desk-sheet')) return;
if (e.key === ' ' && /^(BUTTON|A|SUMMARY)$/.test(tag)) return;
const b = $('#hprim');if (!b || b.disabled) return;
e.preventDefault();b.click();
});
}
$('#hplayers').addEventListener('click',onPlayersClick);
$('#hset').addEventListener('click',onSetClick);
$('#hset').addEventListener('change',onSetChange);
let seen = false;
unsubRoom = store.on(roomPath(c),r =>{
room = r;ctl.setRoom(r);
if (!r ||!r.meta){
const openStage = $('[data-desk-view="hnow"]',app);if (openStage) openStage.click();
$('#htransport').replaceChildren();
$('#hnow').innerHTML = `<p class="h-lobbyline">Room <b>${esc(c)}</b> doesn't exist${seen?' anymore':''}.</p><div class="h-actions"><button class="btn big block" type="button" id="hfresh">Start a new game</button></div>`;
$('#hfresh').onclick = () =>{try{history.replaceState(null,'',pageUrl() + '?role=host');}catch (e){}code = '';startScreen();};
return;
}
if (isAsync(r)){openAsyncRoom(c);return;}
if (!seen) buildSheet();
seen = true;paintAll();
});
roomTimer = setInterval(() =>{if (room && room.meta){ctl.autoBumper();ctl.autoCall();ctl.autoEnd();paintNow();}},250);
}
let aSecs = GAME.asyncClockSeconds;
function showAsyncSetup(){
const box = $('#hsetup');if (!box) return;
const n = asyncBankIds(pool).length;
box.hidden = false;
app.querySelector('.director-entrance').classList.add('setup-mode');
box.innerHTML = `<h2 tabindex="-1" class="hs-t">New Play-Anytime Game</h2>
      <p class="hs-lede">Everyone plays all ${n} questions whenever they like. You share one link and keep an eye on who's played.</p>
      <div class="set-row"><div class="sl">Questions<small>All ${N_ITEMS} questions in their order; the last one is worth double. Prices are copied from the Question book now, and can be fixed in the game's console later.</small></div><span class="chip green hs-bank">${ICON.check} Main ${N_ITEMS} + Encore ${ENCORE_ITEMS.length} · ${n} questions</span></div>
      <div class="set-row"><div class="sl">Guess clock<small>Each item's own clock starts when the player opens it, so guesses stay gut guesses</small></div><div class="seg" role="group" aria-label="Guess clock" id="hsclock">${GAME.asyncClockChoices.map(v => `<button type="button" data-secs="${v}" class="${v === aSecs?'on':''}" aria-pressed="${v === aSecs}">${v?v + 's':'No timer'}</button>`).join('')}</div></div>
      <div class="set-row"><div class="sl">Close time <span class="faint">(optional)</span><small>Leave it empty and everyone sees the standings so far the moment they finish. Set one and the results drop then (“Results drop Friday at 3 PM”, in each player's own time zone). You can set or change it later.</small></div><div class="hs-close"><input type="datetime-local" id="hsat" class="hs-dt" aria-label="Close time, Eastern"><span class="faint">Eastern</span></div></div>
      <div class="h-actions"><button class="btn mint big block" type="button" id="hscreate">Create the game</button><div class="sub"><span class="hint">You'll get the link and QR code next.</span><button class="btn soft small" type="button" id="hscancel">Cancel</button></div></div>`;
$('#hsclock').onclick = e =>{const b = e.target.closest('[data-secs]');if (!b) return;aSecs = +b.dataset.secs;$$('[data-secs]',box).forEach(x =>{const on = +x.dataset.secs === aSecs;x.classList.toggle('on',on);x.setAttribute('aria-pressed',on);});};
$('#hscancel').onclick = () =>{box.hidden = true;box.innerHTML = '';app.querySelector('.director-entrance').classList.remove('setup-mode');$('#hnewa').focus();};
$('.hs-t',box).focus();
$('#hscreate').onclick = createAsyncRoom;
try{box.scrollIntoView({block:'start',behavior:'smooth'});}catch (e){}
}
async function createAsyncRoom(){
const b = $('#hscreate'),at = $('#hsat')?$('#hsat').value:'';
const closeAt = at?zonedToEpoch(at):null;
if (at &&!(closeAt > clockNow())){toast('Pick a close time in the future, or leave it empty.');return;}
if (b){b.disabled = true;b.textContent = 'Creating…';}
try{
const key = rid(8).slice(1),ids = asyncBankIds(pool);
const c = await newRoomCode({
meta:{created:store.TS,key,v:1,mode:'async',status:'open',closeAt:closeAt || null},
state:{phase:'lobby',index:-1},
async:{list:ids,prices:asyncPriceSnapshot(ids,overrides),settings:{secs:aSecs,bonus:true,lights:GAME.lightShow!== false,hand:!!GAME.mitten},bank:'live+encore'}
});
KV.set('tpibFam24Q:host:key:' + c,key);KV.set('tpibFam24Q:host:last',c);recentAdd(c,'async');
go(c,key);
}catch (e){
console.error(e);
toast(e && e.timeout?"Couldn't reach the database. Check the internet connection.":"Couldn't create the game. Check the connection and Firebase rules.");
if (b){b.disabled = false;b.textContent = 'Create the game';}
}
}
function openAsyncRoom(c){
leaveRoom();
code = c;ctl = null;sheetMode = 'async';
KV.set('tpibFam24Q:host:last',c);
let A2 ={filter:'all',q:'',armed:'',armT:0,kick:'',kickT:0,tallying:false,autoClosedAt:0,sig:{}};
app.innerHTML = `<div class="h-wrap"><div class="panel h-hero" style="max-width:640px;margin:10vh auto 0"><p class="muted">Opening game ${esc(c)}…</p></div></div>`;
let built = false;
unsubRoom = store.on(roomPath(c),r =>{
room = r;
if (!r ||!r.meta){
app.innerHTML = `<div class="h-wrap"><div class="panel h-hero" style="max-width:640px;margin:10vh auto 0"><p class="h-lobbyline">Game <b>${esc(c)}</b> doesn't exist${built?' anymore':''}.</p><div class="h-actions"><button class="btn big block" type="button" id="hfresh">Back to the start</button></div></div></div>`;
$('#hfresh').onclick = () =>{try{history.replaceState(null,'',pageUrl() + '?role=host');}catch (e){}code = '';startScreen();};
built = false;return;
}
if (!isAsync(r)){openRoom(c);return;}
const k = new URLSearchParams(location.search).get('key') || KV.get('tpibFam24Q:host:key:' + c) || '';
if (k!== r.meta.key){
app.innerHTML = `<div class="h-wrap"><div class="panel h-hero" style="max-width:640px;margin:10vh auto 0"><div class="logo">${LOCKUP_BIG()}</div>
          <p>Game <b>${esc(c)}</b> is a play-anytime game. Its console opens from the host link it was created with (the address ends in <b>&amp;key=…</b>), or on the computer that created it.</p>
          <div class="btns"><a class="btn soft" href="${esc(joinUrl(c))}">Play it instead</a><button class="btn soft" type="button" id="hfresh">Back to the start</button></div></div></div>`;
$('#hfresh').onclick = () =>{try{history.replaceState(null,'',pageUrl() + '?role=host');}catch (e){}code = '';startScreen();};
built = false;return;
}
KV.set('tpibFam24Q:host:key:' + c,k);recentAdd(c,'async');
if (!built){buildAsync();built = true;paintAsync();return;}
schedulePaint();
});
let paintT = 0,paintedAt = 0;
function schedulePaint(){
if (paintT) return;
const wait = Math.max(0,350 - (Date.now() - paintedAt));
paintT = setTimeout(() =>{paintT = 0;paintedAt = Date.now();if (room && room.meta && $('#haboard')) paintAsync();},wait);
}
roomTimer = setInterval(() =>{if (room && room.meta && built){autoClose();paintClose();paintBoardTimes();}},1000);
function buildAsync(){
const url = shareJoinUrl(c),n = asyncItems(room).length;
app.innerHTML = `<main class="h-wrap director-room director-async">
        ${directorHeader(c,true)}
        <div class="desk-interior">
        ${deskNav([['desk-monitor','Room monitor','chart'],['desk-invite','Invitations','phone'],['fasheet','Question book','book'],['faset','Settings','sliders'],['fahow','Guide','question']])}
        <div class="desk-space"><section class="desk-monitor" id="desk-monitor"><div class="desk-monitor-head"><div><h2>Room monitor</h2><p class="chip" id="hasince"></p></div><div class="cue-still-life" aria-hidden="true"></div></div>
          <div class="desk-monitor-body"><section class="panel h-side ha-board" id="haboard"></section><section class="panel h-step ha-close" id="haclose"></section></div></section>
          <section class="ha-share desk-sheet" id="desk-invite" hidden><h2>Invitations</h2><div class="desk-invite-stage"><div class="ha-qr" id="haqr">${QR.svg(url)}</div>
            <div class="ha-sh"><div class="lab" id="halab">Share the invite</div><div class="ha-url">${urlBreaks(prettyUrl() + '/?room=' + c)}</div>
            <div class="ha-btns"><button class="btn small" type="button" id="hainv">Copy invite</button><button class="btn soft small" type="button" id="hainv2">Copy short invite</button>
            <button class="btn soft small" type="button" id="hapng">Download QR</button><button class="btn soft small" type="button" id="hascr">Open the invite screen</button></div>
            <pre class="ha-prev" id="haprev"></pre></div></div></section>
          <details class="panel h-fold desk-sheet" id="fasheet" hidden><summary>Question book</summary><h2>Question book</h2><div class="rs" id="hasheet"></div><p class="h-tip">Price corrections rescore this game only.</p></details>
          <details class="panel h-fold desk-sheet" id="faset" hidden><summary>Settings</summary><h2>Game settings</h2><div id="haset"></div></details>
          <details class="panel h-fold desk-sheet" id="fahow" hidden><summary>Guide</summary><h2>Host guide</h2><div class="h-how"><p>Share the invitation or QR code. Everyone plays all ${n} questions at their own pace.</p>
          <p>The Room monitor shows each player’s progress. Copy a reminder from there while the game is open.</p><p>With no close time, players see standings when they finish. With a close time, guessing ends at the deadline and the final board is calculated when the host desk is open.</p>
          <p>After closing, share the results announcement. The original invite opens each player’s result. Choose <b>Reopen</b> to allow more guesses.</p></div></details>
        </div></div></main>`;
deskTools();
const copy = async (text,ok) => toast(await copyText(text)?ok:text);
$('#hajoin').onclick = () => copy(url,'Join link copied.');
$('#hainv').onclick = () => copy(inviteText(c,room.meta,asyncItems(room).length,false),'Invite copied. Paste it in the group chat.');
$('#hainv2').onclick = () => copy(inviteText(c,room.meta,asyncItems(room).length,true),'Short invite copied. Paste it in a text.');
$('#hapng').onclick = () =>{try{const a = document.createElement('a');a.href = QR.png(url,1024);a.download = `price-is-bright-${c}.png`;document.body.appendChild(a);a.click();a.remove();}catch (e){toast("Couldn't make the picture in this browser.");}};
$('#hascr').onclick = () =>{const w = window.open(displayUrl(c),'tpib-display-' + c,'popup=yes,width=1600,height=900');if (!w) toast('Pop-up blocked. Allow pop-ups for this page.');};
$('#haboard').addEventListener('click',onBoardClick);
$('#haboard').addEventListener('input',e =>{if (e.target.id === 'haq'){A2.q = e.target.value.trim().toLowerCase();paintBoard(true);}});
$('#haclose').addEventListener('click',onCloseClick);
$('#haset').addEventListener('click',onASetClick);
$('#haset').addEventListener('change',onASetChange);
buildASheet();
}
function paintAsync(){paintHead();paintBoard();paintClose();paintASettings();paintASheet();}
function paintHead(){
const m = room.meta,el = $('#hasince');if (!el) return;
el.className = 'chip' + (m.status === 'closed'?'':' green');
el.textContent = m.status === 'closed'?'Closed ' + (m.closedAt?fmtWhen(m.closedAt):''):'Open since ' + (m.created?fmtWhen(m.created):'…');
const prev = $('#haprev');if (prev){const t = inviteText(c,m,asyncItems(room).length,false);if (prev.textContent!== t) prev.textContent = t;}
const closed = m.status === 'closed',sh = $('.ha-share');
if (sh) sh.classList.toggle('closed',closed);
const lab = $('#halab');if (lab) lab.textContent = closed?'The link now opens everyone\'s results':'Share it in the chat';
const scr = $('#hascr');if (scr) scr.textContent = closed?'Open the results screen':'Open the invite screen';
}
function liveTally(){
const m = room.meta;if (m.status === 'closed' || m.closeAt) return null;
const key = JSON.stringify([rowsOf().map(r => [r.pid,r.n,r.done,r.total]),asyncPricesOf(room),asyncSettingsOf(room).bonus]);
if (A2.liveKey === key) return A2.live;
const T = asyncTally(room),pl = room.players ||{};
const fin = T.list.filter(e => pl[e.pid] && pl[e.pid].done).map(e => ({pid:e.pid,name:e.name,total:e.total}));
let rk = 0,lastV = null;fin.forEach((e,k) =>{if (e.total!== lastV){rk = k + 1;lastV = e.total;}e.rank = rk;});
const by ={};fin.forEach(e =>{by[e.pid] = e;});
A2.liveKey = key;A2.live ={fin,by};
return A2.live;
}
function rowsOf(){
const N = asyncItems(room).length,gs = room.guesses ||{};
return namedPlayers(room).map(([pid,p]) =>{
let n = 0;for (let k = 0;k < N;k++) if (gs[k] && gs[k][pid]) n++;
const started = typeof p.i === 'number' ||!!p.shownAt;
const at = Math.max(+p.at || 0,+p.joined || 0);
return{pid,name:p.name,done:!!p.done,started,i:typeof p.i === 'number'?p.i:-1,n,total:+p.total || 0,at,kind:p.done?'done':started?'playing':'joined'};
}).sort((a,b) => (b.done - a.done) || (a.done?b.total - a.total:(b.i - a.i) || (b.started - a.started)) || a.name.localeCompare(b.name));
}
function paintBoard(force){
const box = $('#haboard');if (!box) return;
const N = asyncItems(room).length,closed = room.meta.status === 'closed',fin = closed?(room.async && room.async.final):null;
const rows = rowsOf(),lt = closed?null:liveTally(),fp = fin && fin.players?fin.players:lt?lt.by:null;
if (fp) rows.sort((a,b) => ((fp[a.pid]?fp[a.pid].rank:1e9) - (fp[b.pid]?fp[b.pid].rank:1e9)) || (fp[a.pid]?0:(b.i - a.i) || (b.started - a.started)) || a.name.localeCompare(b.name));
const nDone = rows.filter(r => r.done).length,nPlay = rows.filter(r => r.kind === 'playing').length;
const show = rows.filter(r => (A2.filter === 'all' || A2.filter === r.kind || (A2.filter === 'playing' && r.kind === 'joined')) && (!A2.q || r.name.toLowerCase().includes(A2.q)));
const finalOf = pid => (fin && fin.players && fin.players[pid]) || (lt && lt.by[pid]);
const row = r =>{
const played = r.done?N:Math.min(N,Math.max(0,r.i,r.n));
const prog = r.done?'<span class="ha-done">Done</span>':r.started?`<span class="ha-bar" title="${played} of ${N} played"><i style="width:${(played / N * 100).toFixed(1)}%"></i></span><span class="ha-of">${played}/${N}</span>`:'<span class="ha-of ha-new">Just joined</span>';
const fe = finalOf(r.pid),score = fe?`<em>${ordinal(fe.rank)}</em>${fmtPts(fe.total)}`:r.started?fmtPts(r.total):'';
const pm = r.done?'Done':r.started?`${played}/${N}`:'Just joined';
return `<div class="ha-r ${r.kind}"><div class="ha-nm"><span class="n3">${esc(r.name)}</span><span class="ha-sub"><small class="ha-pm${r.done?' done':''}">${pm}</small><small class="ha-t" data-at="${r.at}">${r.at?esc(agoText(r.at)):''}</small></span></div><span class="ha-p">${prog}</span><span class="s3">${score}</span>
          <button class="x${A2.kick === r.pid?' arm':''}" type="button" data-kick="${r.pid}" title="Remove ${esc(r.name)}" aria-label="Remove ${esc(r.name)}">${A2.kick === r.pid?'Remove?':'×'}</button></div>`;
};
const sig = JSON.stringify([rows.map(r => [r.pid,r.name,r.kind,r.i,r.n,r.total,r.at]),A2.filter,A2.q,A2.kick,closed,!!fin,room.meta.talliedAt,lt && lt.fin]);
if (!force && sig === A2.sig.board) return;
A2.sig.board = sig;
if (!$('.ha-list',box)){
box.innerHTML = `<div class="h-side-top"><h3>Players <b data-n></b></h3></div><div class="ha-chips"></div>
          <div class="ha-tools"><div class="seg" role="group" aria-label="Show">${[['all','All'],['playing','Playing'],['done','Done']].map(([k,l]) => `<button type="button" data-filter="${k}">${l}</button>`).join('')}</div>
            <input type="search" id="haq" class="ha-q" placeholder="Find a name" aria-label="Find a player"></div>
          <div class="pl-list ha-list"></div>`;
}
$('[data-n]',box).textContent = rows.length;
$('.ha-chips',box).innerHTML = fin && fin.info
?`<span class="chip green">${fin.info.count} on the board</span><span class="chip">${nDone} finished</span>${nPlay?`<span class="chip gold">${nPlay} didn't finish</span>`:''}`
:`<span class="chip">${rows.length} joined</span><span class="chip green">${nDone} finished</span><span class="chip gold">${nPlay} playing</span>`;
$$('[data-filter]',box).forEach(b =>{const on = b.dataset.filter === A2.filter;b.classList.toggle('on',on);b.setAttribute('aria-pressed',on);});
const l2 = $('.ha-list',box),scroll = l2.scrollTop;
l2.classList.toggle('final',!!(fin && fin.info) ||!!(lt && lt.fin.length));
l2.innerHTML = show.length?show.map(row).join(''):`<div class="pl-empty">${rows.length?'Nobody matches.':'Nobody yet. Paste the invite in the chat.'}</div>`;
l2.scrollTop = scroll;
}
function paintBoardTimes(){$$('#haboard [data-at]').forEach(n =>{const t = +n.dataset.at;const s = t?agoText(t):'';if (n.textContent!== s) n.textContent = s;});}
function onBoardClick(e){
const f = e.target.closest('[data-filter]');if (f){A2.filter = f.dataset.filter;paintBoard(true);return;}
const b = e.target.closest('[data-kick]');if (!b) return;
const pid = b.dataset.kick;
if (A2.kick!== pid){A2.kick = pid;clearTimeout(A2.kickT);A2.kickT = setTimeout(() =>{A2.kick = '';paintBoard(true);},3000);paintBoard(true);return;}
A2.kick = '';clearTimeout(A2.kickT);
const up ={['players/' + pid]:null};
for (let i = 0;i < asyncItems(room).length;i++) up[`guesses/${i}/${pid}`] = null;
store.update(roomPath(c),up).then(ok =>{if (ok && room.meta.status === 'closed') closeGame('removed');});
}
function arm(what){A2.armed = what;clearTimeout(A2.armT);A2.armT = setTimeout(() =>{A2.armed = '';A2.sig.close = '';paintClose();paintASettings(true);},4000);A2.sig.close = '';paintClose();paintASettings(true);}
function paintClose(){
const box = $('#haclose');if (!box ||!room ||!room.meta) return;
const m = room.meta,closed = m.status === 'closed',rows = rowsOf(),playing = rows.filter(r => r.kind === 'playing').length,left = rows.filter(r =>!r.done).length;
const fin = room.async && room.async.final,closing =!closed && m.closeAt && clockNow() >= m.closeAt;
const lt = closed?null:liveTally(),top3 = lt?lt.fin.filter(e => e.rank <= 3):[];
const sig = JSON.stringify([m.status,m.closeAt,m.closedAt,playing,left,A2.armed,!!fin,fin && fin.info && fin.info.count,A2.tallying,closing,fin && fin.board && fin.board.map(e => e.name + e.total),top3.map(e => e.name + e.total + e.rank)]);
if (sig === A2.sig.close) return;A2.sig.close = sig;
if (!closed){
const armedC = A2.armed === 'close';
box.innerHTML = `<div class="st-top"><div class="st-where"><span class="w">Open</span>${closing?'<span class="ph hot">Past the close time</span>':'<span class="ph go">Taking guesses</span>'}</div></div>
          <p class="ha-when">${m.closeAt?`${closing?'Was due to close':'Closes'} <b>${esc(fmtWhen(m.closeAt))}</b>${closing?'. Guessing has stopped on players\' phones: close it to count the board.':'. It closes itself then if this console is open.'}`:'No close time: everyone sees the standings so far the moment they finish. Close it whenever you like to lock in the final board, or set a close time under Settings.'}</p>
          ${lt?`<div class="h-say ha-top3"><div class="lab">Top three so far</div>${top3.map(e => `<div class="co2"><b>${ordinal(e.rank)}</b><span><b>${esc(e.name)}</b> <span class="faint">· ${fmtPts(e.total)} pts</span></span></div>`).join('') || '<p class="faint">Nobody has finished yet.</p>'}</div>`:''}
          <div class="h-actions"><button class="btn ${armedC?'danger':''} big block" type="button" data-act="close"${A2.tallying?' disabled':''}>${A2.tallying?'Counting the board…':armedC?(playing?`Click again to close · ${playing} ${playing === 1?'person is':'people are'} still playing`:'Click again to close and reveal the results'):m.closeAt?'Close the game and reveal results':'Close the game and lock in the results'}</button>
            <div class="sub"><span class="hint">${left?`${left} of ${rows.length} haven't finished`:rows.length?'Everyone who joined has finished':'Nobody has joined yet'}</span><button class="btn soft small" type="button" data-act="remind">Copy a reminder</button></div></div>`;
return;
}
const board = (fin && fin.board?ents(fin.board).map(([,e]) => e):[]),count = fin && fin.info?fin.info.count:0;
box.innerHTML = `<div class="st-top"><div class="st-where"><span class="w">Closed</span><span class="ph">${m.closedAt?esc(fmtWhen(m.closedAt)):''} · ${count} played</span></div></div>
        <div class="h-say ha-top3"><div class="lab">Top three</div>${board.filter(e => e.rank <= 3).map(e => `<div class="co2"><b>${ordinal(e.rank)}</b><span><b>${esc(e.name)}</b> <span class="faint">· ${fmtPts(e.total)} pts</span></span></div>`).join('') || '<p class="faint">Nobody played.</p>'}</div>
        ${trumpHolders(fin && fin.trump).length?`<div class="h-say ha-trump"><div class="lab">The Trump Card</div><div class="co2"><span><b>${esc(trumpHolders(fin.trump).map(h => h.name).join(' & '))}</b> <span class="faint">· closest on the Mugshot Edition bundle</span></span></div></div>`:''}
        <div class="h-actions"><button class="btn mint big block" type="button" data-act="announce">Copy results announcement</button>
          <div class="sub"><span class="hint">Paste it in the same chat as the invite</span><button class="btn soft small" type="button" data-act="screen">Open the results screen</button>
          <button class="btn ${A2.armed === 'reopen'?'danger':'soft'} small" type="button" data-act="reopen">${A2.armed === 'reopen'?'Click again to reopen':'Reopen'}</button></div></div>
        <pre class="ha-prev">${esc(announceText(c,board,fin && fin.trump))}</pre>`;
}
async function onCloseClick(e){
const b = e.target.closest('[data-act]');if (!b || b.disabled) return;
const act = b.dataset.act;
if (act === 'remind'){const left = rowsOf().filter(r =>!r.done).length;toast(await copyText(reminderText(c,room.meta,left))?'Reminder copied. Paste it in the chat.':reminderText(c,room.meta,left));return;}
if (act === 'announce'){const t = announceText(c,ents(room.async && room.async.final && room.async.final.board).map(([,x]) => x),room.async && room.async.final && room.async.final.trump);toast(await copyText(t)?'Announcement copied. Paste it in the chat.':t);return;}
if (act === 'screen'){const w = window.open(displayUrl(c),'tpib-display-' + c,'popup=yes,width=1600,height=900');if (!w) toast('Pop-up blocked. Allow pop-ups for this page.');return;}
if (act === 'close' || act === 'reopen'){
if (A2.armed!== act){arm(act);return;}
A2.armed = '';clearTimeout(A2.armT);
if (act === 'close') await closeGame();else await reopenGame();
}
}
async function closeGame(why){
if (A2.tallying){if (why) A2.again = why;return;}
A2.tallying = true;A2.sig.close = '';paintClose();
try{
const fresh = await getWithin(roomPath(c));
const r = fresh && fresh.meta?fresh:room;
if (why && r.meta.status!== 'closed'){A2.tallying = false;A2.sig.close = '';paintClose();return;}
const{results,final}= asyncTally(r);
const was = r.async && r.async.final && r.async.final.info;
if (why === 'price' || (why && was && was.corrected)) final.info.corrected = true;
const up ={results,'async/final':final,'meta/status':'closed','meta/talliedAt':store.TS};
if (!why) up['meta/closedAt'] = store.TS;
const ok = await store.update(roomPath(c),up);
toast(!ok?"Couldn't count the board. Check the connection and try again."
:why === 'price'?'Counted the board again with the new price.':why === 'removed'?'Counted the board again without them.'
:why === 'bonus'?'Counted the board again with the new bonus setting.':'Closed. Copy the results announcement into the chat.');
}catch (e){console.error(e);toast("Couldn't count the board. Check the connection and try again.");}
A2.tallying = false;A2.sig.close = '';paintClose();
if (A2.again){const w = A2.again;A2.again = '';closeGame(w);}
}
async function reopenGame(){
const past = room.meta.closeAt && clockNow() >= room.meta.closeAt;
const up ={'meta/status':'open','meta/closedAt':null,'async/final':null,results:null};
if (past) up['meta/closeAt'] = null;
A2.autoClosedAt = 0;
const ok = await store.update(roomPath(c),up);
if (ok) toast('Reopened: players are back where they were.' + (past?' Its close time had passed, so it was cleared: set a new one under Settings.':''));
}
function autoClose(){
const m = room.meta;
if (m.status === 'closed' ||!m.closeAt || clockNow() < m.closeAt || A2.tallying || A2.autoClosedAt === m.closeAt) return;
A2.autoClosedAt = m.closeAt;closeGame();
}
function paintASettings(force){
const box = $('#haset');if (!box ||!room) return;
const s = asyncSettingsOf(room),m = room.meta,sig = JSON.stringify([s,m.closeAt,A2.armed]);
if (!force && sig === A2.sig.set) return;A2.sig.set = sig;
box.innerHTML = `<div class="set-row"><div class="sl">Guess clock<small>Each item's own clock. A change applies the next time a player opens the game.</small></div><div class="seg" role="group" aria-label="Guess clock">${GAME.asyncClockChoices.map(v => `<button type="button" data-asecs="${v}" class="${v === s.secs?'on':''}" aria-pressed="${v === s.secs}">${v?v + 's':'No timer'}</button>`).join('')}</div></div>
        <div class="set-row"><div class="sl">Close time<small>${m.closeAt?`Now ${esc(fmtWhen(m.closeAt))} (your time)`:'None set'}. Entered in Eastern time; players see it in their own.</small></div><div class="hs-close"><input type="datetime-local" id="haat" class="hs-dt" value="${m.closeAt?epochToZoned(m.closeAt):''}" aria-label="Close time, Eastern"><button class="btn soft small" type="button" data-aclose="set">Set</button>${m.closeAt?'<button class="btn soft small" type="button" data-aclose="clear">Clear</button>':''}</div></div>
        <div class="set-row"><div class="sl">Closest-guess bonus<small>${fmtPts(GAME.closestBonus)} points for the closest guess on each item (ties share it), added when the game closes</small></div><label class="sw"><input type="checkbox" data-aset="bonus"${s.bonus?' checked':''} aria-label="Closest-guess bonus"><span></span></label></div>
        <div class="set-row"><div class="sl">Light show<small>The wave of lights at the final item and the results</small></div><label class="sw"><input type="checkbox" data-aset="lights"${s.lights?' checked':''} aria-label="Light show"><span></span></label></div>
        <div class="set-row"><div class="sl">Santa's mitten on the reveal<small>Santa’s mitten taps each digit as the price locks</small></div><label class="sw"><input type="checkbox" data-aset="hand"${s.hand?' checked':''} aria-label="Santa's mitten"><span></span></label></div>
        <div class="danger-row"><span class="faint">When it's all over</span><button class="btn ${A2.armed === 'delete'?'danger':'soft'} small" type="button" data-adel>${A2.armed === 'delete'?'Click again: this deletes the game and everyone\'s guesses':'Delete this game'}</button>
          <button class="btn soft small" type="button" data-anew>Start something else</button></div>`;
}
async function onASetClick(e){
const t = e.target.closest('[data-asecs]');if (t){store.set(roomPath(c) + '/async/settings/secs',+t.dataset.asecs);return;}
const cl = e.target.closest('[data-aclose]');
if (cl){
if (cl.dataset.aclose === 'clear'){store.set(roomPath(c) + '/meta/closeAt',null);A2.autoClosedAt = 0;toast('Close time cleared.');return;}
const v = $('#haat').value,at = zonedToEpoch(v);
if (!(at > clockNow())){toast('Pick a close time in the future.');return;}
store.set(roomPath(c) + '/meta/closeAt',at);A2.autoClosedAt = 0;toast('Close time set: ' + fmtWhen(at,GAME.timeZone) + ' ET');return;
}
if (e.target.closest('[data-anew]')){try{history.replaceState(null,'',pageUrl() + '?role=host');}catch (err){}code = '';startScreen();return;}
if (e.target.closest('[data-adel]')){
if (A2.armed!== 'delete'){arm('delete');return;}
A2.armed = '';
const ok = await store.remove(roomPath(c));
if (ok){recentDrop(c);KV.del('tpibFam24Q:host:key:' + c);if (KV.get('tpibFam24Q:host:last') === c) KV.del('tpibFam24Q:host:last');toast(`Game ${c} deleted.`);try{history.replaceState(null,'',pageUrl() + '?role=host');}catch (err){}code = '';startScreen();}
}
}
function onASetChange(e){
const x = e.target.closest('[data-aset]');if (!x) return;
store.set(roomPath(c) + '/async/settings/' + x.dataset.aset,!!x.checked).then(ok =>{if (ok && x.dataset.aset === 'bonus' && room.meta.status === 'closed') closeGame('bonus');});
}
function buildASheet(){
const box = $('#hasheet');if (!box) return;
box.innerHTML = asyncItems(room).map((it,i) => `<div class="rs-row" data-aid="${it.id}">
        <div class="rs-main"><div class="rs-n">${i + 1}</div>
          <div class="rs-name"><span class="t2">${esc(itemTitle(it))}</span><span class="m2"><span>${esc(typeLabel(it))}</span>${it.double?'<span class="flag dbl">2× points</span>':''}<span class="flag edited" data-ed hidden>Edited</span><button class="rs-toggle" type="button" data-more>Details</button></span></div>
          ${rsAnswer(it,'Answer for item ' + (i + 1))}<div class="rs-st"></div></div>
        <div class="rs-more" hidden>
          ${isMovie(it)?rsNotes(it,'source'):''}
          <label>Reveal line (shown on the phones after the ${isMovie(it)?'answer':'price'})<textarea rows="2" data-reveal></textarea></label>
          <label>Fine print under the ${isMovie(it)?'reveal line':'price'}<input type="text" data-fine></label>
          <div class="acts">${isMovie(it)?'':`<span class="p-small">Original answer: ${fmtMoney(it.price)}</span>`}</div></div></div>`).join('');
box.addEventListener('change',onASheetChange);
box.addEventListener('click',e =>{const m = e.target.closest('[data-more]');if (!m) return;const more = $('.rs-more',m.closest('.rs-row'));more.hidden =!more.hidden;m.textContent = more.hidden?'Details':'Hide details';});
box.addEventListener('keydown',e =>{if (e.key === 'Enter' && e.target.matches('[data-price], [data-fine]')) e.target.blur();});
paintASheet();
}
function paintASheet(){
const box = $('#hasheet');if (!box ||!room) return;
const P = asyncPricesOf(room);
$$('.rs-row',box).forEach(row =>{
const id = +row.dataset.aid,it = ITEM_BY_ID[id],v = viewOf(it,P);
const pi = $('[data-price]',row),rv = $('[data-reveal]',row),fi = $('[data-fine]',row);
paintNoPhoto(row,it);
if (pi && document.activeElement!== pi) pi.value = Number(v.price).toLocaleString('en-US',{maximumFractionDigits:2});
if (document.activeElement!== rv) rv.value = v.reveal;
if (document.activeElement!== fi) fi.value = v.fine;
$('[data-ed]',row).hidden =!v.edited;
});
}
async function onASheetChange(e){
const row = e.target.closest('.rs-row');if (!row) return;
const id = +row.dataset.aid,path = roomPath(c) + '/async/prices/' + id + '/';
let ok;
if (e.target.matches('[data-price]')){
const v = parseGuess(e.target.value);
if (!(v > 0)){toast("That price didn't read as a number. Try something like 34.99");paintASheet();return;}
ok = await store.set(path + 'price',v);
}else if (e.target.matches('[data-reveal]')) ok = await store.set(path + 'reveal',e.target.value.trim() || ITEM_BY_ID[id].reveal);
else if (e.target.matches('[data-fine]')) ok = await store.set(path + 'fine',e.target.value.trim());
else return;
if (!ok) return;
toast('Saved for this game');
if (room.meta.status === 'closed') setTimeout(() => closeGame('price'),300);
}
}
function paintAll(){paintNow();paintPlayers();paintSettings();paintSheet();paintPool();paintScreen();}
function paintScreen(){
const n = $('#hscr');if (!n ||!room) return;
const sc = room.screen,s = sc && sc.sound;
const [cls,txt,tip] =!sc?['','Big screen not open','Open the big screen, share it in Teams, then click it once for sound']
:s === 'on'?['green','Big screen sound on','']
:s === 'muted'?['','Big screen muted (press M on it)','']
:['hot','Click the big screen once for sound','Browsers only play sound after a click in that window'];
n.className = 'chip h-scr' + (cls?' ' + cls:'');n.textContent = txt;n.title = tip;
}
const mmss = t => Math.floor(t / 60) + ':' + String(t % 60).padStart(2,'0');
function paintNow(){
const box = $('#hnow');if (!box ||!room ||!room.meta) return;
const st = stateOf(room),now = store.serverNow(),c = clockInfo(st,now),p = ctl.primary(),sec = ctl.secondary();
const enc = st.encore && st.phase!== 'end',items = itemsOf(room,enc),lab = enc?'Encore item':'Item',N = items.length;
const pl = namedPlayers(room),g = st.phase === 'item'?guessesFor(room,st.index,enc):{};
const can = enc?encoreIds(room):pl.map(([pid]) => pid);
const nIn = can.filter(pid => g[pid] && g[pid].v > 0).length;
const res = resultsOf(room,enc)[st.index];
const landing = st.phase === 'reveal' && res && now < revealLandsAt(st,res);
const curIt = items[Math.max(0,st.index)];
const cntHTML = st.phase === 'lobby'?`<b>${pl.length}</b> ${pl.length === 1?'player has':'players have'} joined`
:`<b>${nIn}</b> of ${enc?can.length:pl.length} ${isMovie(curIt)?'answered':'guessed'}${st.allIn?' · everyone is in':''}`;
const sig = JSON.stringify([st.bumper?.k,room.state?.pet,st.phase,enc,st.index,c.mode,landing,p.kind,p.arg,p.label,p.hint,sec.map(s => s.label),!!res,res && res.n,JSON.stringify(overrides[curIt && curIt.id] || null),st.phase === 'evote'?evoteTally(room):null,res && res.map?JSON.stringify(res.scores):0]);
const clockEl = $('#hclock'),cntEl = $('#hcnt');
if (clockEl && c.mode === 'run'){clockEl.textContent = mmss(c.sec) + ' left';clockEl.className = 'h-clock' + (c.sec <= 5?' hot':'');}
if (cntEl && cntEl.innerHTML!== cntHTML) cntEl.innerHTML = cntHTML;
const mediaTime=()=>Math.max(0,Math.ceil(Math.min(st.bumper.dur,st.bumper.dur+(st.bumper.at-now)/1000)));
const counter=$('#airLeft',box);
if(counter&&st.bumper){const text=mmss(mediaTime())+' left';if(counter.textContent!==text)counter.textContent=text}
if (sig === nowSig) return;
nowSig = sig;
const inItem = ['item','reveal','standings'].includes(st.phase);
const it = inItem?itemView(st.index,overrides,room,enc):null;
let where = '',phase = '',extra = '';
if (st.phase === 'lobby'){where = 'Lobby';phase = st.bumper?'<span class="ph">Sponsor spot rolling</span>':'<span class="ph">Waiting for players</span>';}
else if (st.phase === 'item'){
where = `${lab} ${st.index + 1} of ${N}`;
phase = c.mode === 'open'?'<span class="ph">Guesses open</span>':c.mode === 'run'?'<span class="ph go">Guessing</span>':'<span class="ph hot">Time\'s up</span>';
if (c.mode === 'run') extra = `<span class="h-clock${c.sec <= 5?' hot':''}" id="hclock">${mmss(c.sec)} left</span>`;
}else if (st.phase === 'reveal'){where = `${lab} ${st.index + 1} of ${N}`;phase = isMovie(curIt)?(landing?'<span class="ph go">Revealing the answer…</span>':'<span class="ph">Answer revealed</span>'):landing?'<span class="ph go">Revealing the price…</span>':'<span class="ph">Price revealed</span>';}
else if (st.phase === 'standings'){where = `${lab} ${st.index + 1} of ${N}`;phase = '<span class="ph">Leaderboard on screen</span>';}
else if (st.phase === 'efinal'){where = 'Encore champion';}
else if (st.phase === 'evote'){where = 'Encore vote';phase = '<span class="ph go">Voting</span>';}
else where = st.phase === 'final'?'Final results':st.phase === 'poll'?'Poll results':'Wrapped';
if (inItem && st.call) phase = st.call.end?'<span class="ph go">Back to the show</span>':'<span class="ph go">The President is calling</span>';
if (inItem && st.card && st.card.i === st.index) phase = '<span class="ph go">Trump Card on screen</span>';
const R = resultsOf(room,enc);
const dots = items.map((x,k) => `<i class="${k === st.index && inItem?'now':k < st.index || R[k] || (!enc && ['evote','final','poll','end'].includes(st.phase)) || (st.phase === 'efinal' && k <= st.index)?'done':''}${isMovie(x)?' mv':''}"></i>`).join('');
const top3 = list => list.length &&!list.some(e => e.total > 0)?'<p class="faint">Nobody has scored any points.</p>':list.slice(0,3).map(e => `<div class="co2"><b>${ordinal(e.rank)}</b><span><b>${esc(e.name)}</b> <span class="faint">· ${fmtPts(e.total)} pts</span></span></div>`).join('') || '<p class="faint">No players.</p>';
let body = '',say = '';
if (st.phase === 'lobby'){
body = `<div class="cue-opener"><div class="cue-still-life" aria-hidden="true"></div><div><h2>${st.bumper?'Sponsor break':'Doors open'}</h2><p class="h-big" id="hcnt">${cntHTML}</p></div></div>`;
say = st.bumper?`<div class="lab">On air</div><p>The sponsor spot is playing on every screen.</p><ol class="opening-cues"><li>Question 1 starts on its own when it ends.</li><li>Skip the ad to go straight to question 1.</li></ol>`:`<div class="lab">Opening cue</div><p>Bring everyone into the room.</p><ol class="opening-cues"><li>Share the big-screen window with sound.</li><li>Send the join link or have players scan the code on screen.</li></ol>`;
}else if (inItem){
const mv = isMovie(it);
const cover = it.map?`<div class="cue-film cue-map">${roadMapSVG()}</div>`:mv?(it.clue?.card === 'trivia'?`<div class="cue-film">${clueHTML(it)}</div>`:`<div class="art mv-thumb">${MVI.ticket}</div>`):`<div class="art">${artHTML(it)}</div>`;
body = `<div class="h-item">${cover}<div><div class="t">${esc(mv?it.film || 'After Dark trivia':it.name)}${it.double?' <span class="flag dbl">Double points</span>':''}</div>
        <div class="h-ans${mv?' mv':''}">Answer <b>${mv?esc(answerText(it)):fmtMoney(res?res.price:it.price)}</b>${it.recheck &&!it.edited?' <span class="flag">Recheck</span>':''}</div>
        ${st.phase === 'item'?`<div class="cnt" id="hcnt">${cntHTML}</div>`:''}</div></div>`;
if (st.phase === 'item') say = mv
?`<div class="lab">Read aloud</div><p>${esc(it.question)}</p><div class="lab">Optional hint</div><p class="faint">${esc(it.clue?.hint || clueAlt(it.clue))}</p>
          ${it.map?`<div class="lab">The ${it.map.states.length} states, south to north</div><ol class="mv-ch rm-ans">${it.map.states.map((c,k) => `<li class="ok"><b>${k + 1}</b><span>${esc(c)}</span></li>`).join('')}</ol>`:`<div class="lab">The four answers</div><ul class="mv-ch">${(it.choices || []).map((c,k) => `<li${k === rightPick(it) - 1?' class="ok"':''}><b>${LETTERS[k]}</b><span>${esc(c)}</span></li>`).join('')}</ul>`}`
:`<div class="lab">Read aloud</div><p>${esc(it.question)}${it.unit?` <span class="faint">(${esc(it.unit)})</span>`:''}</p>`;
else{
const r = res || computeResult(st.index,room,overrides,enc),cs = calloutsFor(st.index,r,room,enc);
say = `<div class="lab">Reveal line</div><p>${esc(r.reveal)}</p>` + (cs.length
?`<div class="lab">${mv?(it && it.map?'Best on the map':'Who got it'):'Callouts'}</div>` + cs.map(x => `<div class="co2"><b>${esc(x.label)}</b><span>${esc(x.names.length?joinNames(x.names,6):'Nobody')} <span class="faint">· ${esc(x.detail)}</span></span></div>`).join('')
:`<p class="faint">Nobody ${mv?'answered':'guessed'} this one.</p>`) + (it && it.map &&!enc?mapFixHTML(st.index,it,r):'');
}
}else if (st.phase === 'evote'){
const t = evoteTally(room),n = poolList(pool).length;
body = `<div class="h-evote"><div class="hv yes${t.yes > t.no?' lead':''}"><b>${t.yes}</b><span>Yes, encore</span></div><div class="hv no${t.no >= t.yes && t.voted?' lead':''}"><b>${t.no}</b><span>No, results</span></div></div>`;
say = `<div class="lab">Ask the room</div><p>${n} more questions before the final results? Everyone votes on their phone. If you play it, the points carry into the final results.</p>` +
`<p class="faint">${t.voted} of ${Math.max(t.here,t.voted)} ${Math.max(t.here,t.voted) === 1?'has':'have'} voted. The big button follows the room; the other choice is beside it.</p>` +
(t.yesN.length?`<div class="co2"><b>Yes</b><span>${esc(joinNames(t.yesN,8))}</span></div>`:'') + (t.noN.length?`<div class="co2"><b>No</b><span>${esc(joinNames(t.noN,8))}</span></div>`:'');
}else if (st.phase === 'efinal'){
say = `<div class="lab">Encore top three</div>${top3(standings(room,st.index,true))}`;
}else{
say = `<div class="lab">Top three</div>${top3(grandStandings(room))}`;
if ((st.phase === 'poll' || st.phase === 'end') && sec.some(x => x.kind === 'encore')) say += `<div class="lab">If people want more</div><p><b>Play the encore</b> starts ${poolList(pool).length} more items for everyone still here, on a leaderboard of its own. The order is in the Question book.</p>`;
if (st.phase === 'end' && lastRevealed(room,true) >= 0 &&!encoreBefore(room)) say += `<div class="lab">Encore top three</div>${top3(standings(room,lastRevealed(room,true),true))}`;
}
box.dataset.phase = st.phase;
if (st.phase === 'final' || st.phase === 'efinal'){
const finalists = st.phase === 'efinal'?standings(room,st.index,true):grandStandings(room);
const winners = finalists.filter(e => e.rank === 1 && e.total > 0);
body = `<div class="h-award-cue"><div class="award-globe" aria-hidden="true"></div><div><small>After Dark Snow Globe</small><strong>${winners.length?esc(joinNames(winners.map(e => e.name))):'No points scored'}</strong>${winners.length?fmtPts(winners[0].total) + ' points':''}</div></div>`;
}
if(st.bumper){
const b=st.bumper;
where='On air';phase='<span class="ph go">Video playing</span>';
extra='<span class="h-clock" id="airLeft">'+mmss(mediaTime())+' left</span>';
body='<h2>'+esc(spotName(b.k))+'</h2>';
say='<div class="lab">On the big screen and phones</div><p>'+esc(CUTS[b.k][4])+'</p><p>Runs for '+Math.round(b.dur)+' seconds. The show continues automatically.</p>';
}
if(room.state?.pet){
const pet=room.state.pet,k=pet.k,{n,rows}=pet.tally||petStats(room,k);
where='Nickname awards';phase='<span class="ph go">'+(pet.show?'Results':'Voting')+'</span>';
body='<h2>'+PETS[k][0]+' · '+(k+1)+' of 3</h2><p>'+n+(n===1?' ballot received':' ballots received')+'</p>';
say=pet.show?rows.map(z=>'<p>'+esc(z.name)+' · '+z.score+'</p>').join(''):'<p>Tap all four nicknames, favorite first. Lock in your order before the reveal.</p><p>Each ballot gives 4, 3, 2 and 1 points. Ties share a place.</p>';
}
const portrait = body || '<div class="desk-hold-art cue-still-life" aria-hidden="true"></div>';
box.innerHTML = `<div class="st-top"><div class="st-where"><span class="w">${where}</span>${phase}${extra}</div><div class="st-dots" aria-hidden="true">${dots}</div></div>
      <div class="cue-studio"><div class="cue-picture">${portrait}</div><div class="cue-script">${say?'<div class="h-say">' + say + '</div>':''}</div></div>`;
const transport = $('#htransport');
const focusKey = transport.contains(document.activeElement)?document.activeElement.closest('button'):null;
transport.innerHTML = `<div class="h-actions"><div class="transport-secondary">${sec.map(s => `<button class="btn soft small" type="button" data-sec="${s.kind}" data-arg="${s.arg == null?'':s.arg}">${esc(s.label)}</button>`).join('')}</div>
      <div class="transport-cue"><button class="btn big block${p.soft?' soft':''}" type="button" id="hprim" data-kind="${p.kind || ''}" data-arg="${p.arg == null?'':p.arg}"${p.disabled?' disabled':''}>${esc(p.label)}</button>
      ${p.hint?`<span class="hint">${esc(p.hint)}</span>`:''}</div></div>`;
if (focusKey){
const next = focusKey.id === 'hprim'?$('#hprim'):$$('[data-sec]',transport).find(b => b.dataset.sec === focusKey.dataset.sec);
if (next &&!next.disabled) next.focus({preventScroll:true});
}
wireArt(box);
}
function mapFixHTML(i,it,r){
const g = guessesFor(room,i,false),K = it.map.states.length;
const rows = ents(r.scores ||{}).sort((a,b) => String(a[1].n).localeCompare(String(b[1].n))).map(([pid,sc]) =>{
const typed = mapTyped(g[pid],K),auto = mapHits(it,typed),h = String(sc.h || '');
const chips = typed.map((tx,k) =>{
const ok = h[k] === '1',fx = ok!== auto[k];
return `<button type="button" class="mfx-c ${ok?'ok':'no'}${fx?' hcall':''}" data-mfix="${esc(pid)}" data-k="${k}"${tx?'':' disabled'} title="${tx?`${ok?'Counted':'Not counted'}${fx?' (your call)':''}. Click to ${ok?'not count it':'count it'}.`:'Left blank'}"><b>${k + 1}</b><span>${tx?esc(tx):'—'}</span></button>`;
}).join('');
const look = typed.some((tx,k) => tx && h[k]!== '1') ||!!sc.x;
return{look,html:`<div class="mfx-r"><div class="mfx-h"><b>${esc(sc.n)}</b><span>${sc.c} of ${K} · +${fmtPts(sc.p)}</span></div><div class="mfx-cs">${chips}</div></div>`};
});
if (!rows.length) return '';
const look = rows.filter(x => x.look),rest = rows.filter(x =>!x.look);
return `<div class="lab">What they typed</div><p class="faint mfx-note">${look.length?'Close spellings already count. Click an answer to count it or not; scores update everywhere.':'Everything they typed counted.'}</p>` +
(look.length?`<div class="mfx">${look.map(x => x.html).join('')}</div>`:'') +
(rest.length?`<details class="mfx-more"><summary>${look.length?'Everyone whose answers all counted':'See what they typed'} (${rest.length})</summary><div class="mfx">${rest.map(x => x.html).join('')}</div></details>`:'');
}
function onMapFix(e){
const b = e.target.closest('[data-mfix]');if (!b || b.disabled ||!ctl ||!room) return;
const st = stateOf(room);if (st.phase!== 'reveal' && st.phase!== 'standings') return;
b.disabled = true;
Promise.resolve(ctl.mapFix(st.index,b.dataset.mfix,+b.dataset.k)).then(ok =>{if (!ok) b.disabled = false;});
}
function onNowClick(e){
const b = e.target.closest('button');if (!b || b.disabled) return;
const same = (x,kind,arg) => x && x.kind === kind && String(x.arg == null?'':x.arg) === arg;
if (b.id === 'hprim'){
const p = ctl.primary(),st = stateOf(room);
const justLanded = st.phase === 'reveal' && p.kind!== 'skip' && store.serverNow() < revealLandsAt(st,resultsOf(room,st.encore)[st.index]) + 800;
if (justLanded) return;
if (p.kind && same(p,b.dataset.kind,b.dataset.arg)) ctl.act(p.kind,p.arg);else{nowSig = '';paintNow();}
}else if (b.dataset.sec){
const x = ctl.secondary().find(s2 => same(s2,b.dataset.sec,b.dataset.arg || ''));
if (x) ctl.act(x.kind,x.arg);else{nowSig = '';paintNow();}
}
}
let armedKick = '',kickT = 0;
function paintPlayers(){
const box = $('#hplayers');if (!box ||!room) return;
const st = stateOf(room),pres = room.presence ||{};
const enc = st.encore && st.phase!== 'end',board = enc;
let list =!enc && encoreBefore(room) && ['final','poll','end'].includes(st.phase)?grandStandings(room):standings(room,lastRevealed(room));
if (board){
const eb = standings(room,lastRevealed(room,true),true),on = new Set(eb.map(e => e.pid));
list = eb.concat(list.filter(e =>!on.has(e.pid)).map(e => Object.assign({},e,{out:true})));
}
const g = st.phase === 'item'?guessesFor(room,st.index,enc):null;
const nIn = g?list.filter(e =>!e.out && g[e.pid] && g[e.pid].v > 0).length:0;
const online = list.filter(e => pres[e.pid]).length;
const row = e =>{
const mark = g &&!e.out?(g[e.pid]?'✓':'…'):'',mc = g &&!e.out && g[e.pid]?' y':'';
return `<div class="pl-r${e.out?' out':''}"><span class="on${pres[e.pid]?' y':''}" title="${pres[e.pid]?'Online':'Not connected right now'}"></span><span class="n3">${esc(e.name)}</span>
        <span class="g3${mc}">${mark}</span><span class="s3">${e.out?'out':fmtPts(e.total)}</span>
        <button class="x${armedKick === e.pid?' arm':''}" type="button" data-kick="${e.pid}" title="Remove ${esc(e.name)}" aria-label="Remove ${esc(e.name)}">${armedKick === e.pid?'Remove?':'×'}</button></div>`;
};
const html = `<div class="h-side-top"><h3>Players <b>${list.length}</b></h3><span class="faint">${list.length?`${online} online${g?` · ${nIn} guessed`:''}`:''}</span></div>
      ${list.length?`<div class="pl-list">${list.map(row).join('')}</div>`
:'<div class="pl-empty">Nobody yet. Paste the join link in the group chat.</div>'}`;
if (html === box.dataset.html) return;
const scroll = $('.pl-list',box)?$('.pl-list',box).scrollTop:0;
box.innerHTML = html;box.dataset.html = html;
const pl2 = $('.pl-list',box);if (pl2) pl2.scrollTop = scroll;
}
function onPlayersClick(e){
const b = e.target.closest('[data-kick]');if (!b) return;
const pid = b.dataset.kick;
if (armedKick!== pid){armedKick = pid;clearTimeout(kickT);kickT = setTimeout(() =>{armedKick = '';paintPlayers();},3000);paintPlayers();return;}
armedKick = '';clearTimeout(kickT);
const up ={['players/' + pid]:null,['presence/' + pid]:null};
for (let i = 0;i < N_ITEMS;i++) up[`guesses/${i}/${pid}`] = null;
for (let i = 0;i < ENCORE_ITEMS.length;i++) up[`encore/guesses/${i}/${pid}`] = null;
store.update(roomPath(code),up);
}
let setSig = '',armed = '',armT = 0;
function paintSettings(force){
const box = $('#hset');if (!box ||!room) return;
const s = settingsOf(room),sig = JSON.stringify([s,armed]);
if (sig === setSig &&!force) return;setSig = sig;
box.innerHTML = `<div class="set-row"><div class="sl">Price clock<small>Seconds to guess each price</small></div><div class="seg" role="group" aria-label="Price clock length">${GAME.clockChoices.map(v => `<button type="button" data-timer="${v}" class="${v === s.timer?'on':''}" aria-pressed="${v === s.timer}">${v}s</button>`).join('')}</div></div>
      <div class="set-row"><div class="sl">Trivia clock<small>Seconds to answer each trivia question</small></div><div class="seg" role="group" aria-label="Trivia clock length">${GAME.movieClockChoices.map(v => `<button type="button" data-mtimer="${v}" class="${v === s.movieTimer?'on':''}" aria-pressed="${v === s.movieTimer}">${v}s</button>`).join('')}</div></div>
      <div class="set-row"><div class="sl">Start the clock automatically<small>As soon as each item appears</small></div><label class="sw"><input type="checkbox" data-set="autoStart"${s.autoStart?' checked':''} aria-label="Start the clock automatically"><span></span></label></div>
      <div class="set-row"><div class="sl">End early when everyone's in<small>Stops the clock 2 seconds after the last connected player locks in</small></div><label class="sw"><input type="checkbox" data-set="autoEnd"${s.autoEnd?' checked':''} aria-label="End the clock early when everyone has guessed"><span></span></label></div>
      <div class="set-row"><div class="sl">Big TIME'S UP moment<small>Off: the big screen quietly notes time is up and waits for you. On: ticking for the last 10 seconds, a buzzer and a stamp.</small></div><label class="sw"><input type="checkbox" data-set="buzzer"${s.buzzer?' checked':''} aria-label="Big time's up moment with ticking, a buzzer and a stamp"><span></span></label></div>
      <div class="set-row"><div class="sl">Santa's mitten on the reveal<small>Santa’s mitten taps each digit as the price locks</small></div><label class="sw"><input type="checkbox" data-set="hand"${s.hand?' checked':''} aria-label="Show Santa's mitten during the reveal"><span></span></label></div>
      <div class="set-row"><div class="sl">Light show<small>The garland's wave of lights and a warm glow at the big moments: the final item, the champion and the end card. On the big screen and the phones.</small></div><label class="sw"><input type="checkbox" data-set="lights"${s.lights?' checked':''} aria-label="The light show at the big moments"><span></span></label></div>
      <div class="danger-row"><span class="faint">Start over</span><button class="btn ${armed === 'restart'?'danger':'soft'} small" type="button" data-arm="restart">${armed === 'restart'?'Click again to restart':'Restart the game (keeps players)'}</button>
        <button class="btn ${armed === 'new'?'danger':'soft'} small" type="button" data-arm="new">${armed === 'new'?'Click again for a new room':'Start a new room'}</button></div>`;
}
function onSetClick(e){
const t = e.target.closest('[data-timer]');
if (t){store.set(roomPath(code) + '/settings/timer',+t.dataset.timer);return;}
const mt = e.target.closest('[data-mtimer]');
if (mt){store.set(roomPath(code) + '/settings/movieTimer',+mt.dataset.mtimer);return;}
const a = e.target.closest('[data-arm]');if (!a) return;
const what = a.dataset.arm;
if (armed!== what){armed = what;clearTimeout(armT);armT = setTimeout(() =>{armed = '';paintSettings();},3000);paintSettings();return;}
armed = '';clearTimeout(armT);paintSettings();
if (what === 'restart') ctl.act('restart');
else{try{history.replaceState(null,'',pageUrl() + '?role=host');}catch (err){}location.reload();}
}
function onSetChange(e){
const c = e.target.closest('[data-set]');if (!c) return;
store.set(roomPath(code) + '/settings/' + c.dataset.set,!!c.checked);
}
function rsAnswer(it,label){
return isMovie(it)?`<div class="rs-ans" title="The right answer is part of the question, so it can't be edited here">Answer <b>${esc(answerText(it))}</b></div>`
:`<label class="pin"><span>$</span><input type="text" inputmode="decimal" data-price aria-label="${esc(label)}"></label>`;
}
function rsNotes(it,linkWord){return isMovie(it)
?`<div class="faint">Question: ${esc(it.question)}</div><div class="faint">Optional hint: ${esc(it.clue?.hint || clueAlt(it.clue))}</div><div class="faint">Answers: ${it.map?esc(answerText(it)):(it.choices || []).map((c,k) => `${LETTERS[k]} ${esc(c)}`).join(' · ')}</div>
        `
:`${it.recheck?`<div class="note">${esc(it.recheck)}${it.link?` <a href="${esc(it.link)}" target="_blank" rel="noopener">Open the ${linkWord} ↗</a>`:''}</div>`:''}
        ${(it.facts || []).map((f,k) => `<div class="faint">Fun fact ${k + 1} (${esc(f.q)}): ${esc(f.a)}</div>`).join('')}`;}
function rsEdits(it){return `<label>Reveal line (shown on the big screen and the phones after the ${isMovie(it)?'answer':'price'})<textarea rows="2" data-reveal></textarea></label>
        <label>Fine print under the ${isMovie(it)?'reveal line':'price'}<input type="text" data-fine></label>
        <div class="acts"><button class="btn soft small" type="button" data-reset>Restore the original ${isMovie(it)?'text':'price and text'}</button>${isMovie(it)?'':`<span class="p-small">Original answer: ${fmtMoney(it.price)}</span>`}</div>`;}
function paintNoPhoto(row,it){const np = $('[data-noph]',row);if (np) np.hidden = PHOTO_OK[it.id]!== null;}
function buildSheet(){
const box = $('#hsheet');if (!box) return;
box.innerHTML = liveItems(room).map((it,i) => `<div class="rs-row" data-i="${i}">
      <div class="rs-main"><div class="rs-n">${i + 1}</div>
        <div class="rs-name"><span class="t2">${esc(itemTitle(it))}</span><span class="m2"><span>${esc(typeLabel(it))}</span>${it.double?'<span class="flag dbl">2× points</span>':''}${it.recheck?'<span class="flag" data-rf>Recheck</span>':''}<span class="flag edited" data-ed hidden>Edited</span><button class="rs-toggle" type="button" data-more>Details</button></span></div>
        ${rsAnswer(it,'Answer for item ' + (i + 1))}
        <div class="rs-st" data-st></div></div>
      <div class="rs-more" hidden>
        ${rsNotes(it,'listing')}
        ${rsEdits(it)}
      </div></div>`).join('');
box.addEventListener('change',onSheetChange);
box.addEventListener('click',onSheetClick);
box.addEventListener('keydown',e =>{if (e.key === 'Enter' && e.target.matches('[data-price], [data-fine]')) e.target.blur();});
paintSheet();
}
function paintSheet(){
const box = $('#hsheet');if (!box) return;
const st = room?stateOf(room):null;
$$('.rs-row',box).forEach(row =>{
const i = +row.dataset.i,v = itemView(i,overrides,room);
const pi = $('[data-price]',row),rv = $('[data-reveal]',row),fi = $('[data-fine]',row);
paintNoPhoto(row,v);
if (pi && document.activeElement!== pi) pi.value = Number(v.price).toLocaleString('en-US',{maximumFractionDigits:2});
if (document.activeElement!== rv) rv.value = v.reveal;
if (document.activeElement!== fi) fi.value = v.fine;
$('[data-ed]',row).hidden =!v.edited;
const rf = $('[data-rf]',row);if (rf) rf.hidden = v.edited;
const cell = $('[data-st]',row);
if (sheetMode!== 'room' ||!st){cell.innerHTML = '';return;}
const done =!!(room.results && room.results[i]);
const isNow =!st.encore && ['item','reveal','standings'].includes(st.phase) && st.index === i;
row.classList.toggle('now',isNow);row.classList.toggle('done',done &&!isNow);
const sig = isNow?'now':'open';
if (cell.dataset.sig === sig + done) return;
cell.dataset.sig = sig + done;
cell.innerHTML = isNow?'<span class="chip gold">Now</span>':`<button class="btn soft small" type="button" data-jump title="Jump to this item">${done?'✓ Redo':'Open'}</button>`;
});
}
function onSheetChange(e){
const row = e.target.closest('.rs-row');if (!row) return;
const i = +row.dataset.i,it = liveItems(room)[i];
if (e.target.matches('[data-price]')){
const v = parseGuess(e.target.value);
if (!(v > 0)){toast("That price didn't read as a number. Try something like 34.99");paintSheet();return;}
saveOverride(i,'price',Math.abs(v - it.price) < 0.005?null:v);
}else if (e.target.matches('[data-reveal]')){
const t = e.target.value.trim();saveOverride(i,'reveal',!t || t === it.reveal?null:t);
}else if (e.target.matches('[data-fine]')){
const t = e.target.value.trim();saveOverride(i,'fine',t === (it.fine || '')?null:t);
}
}
function saveOverride(i,field,val){saveOverrideFor(liveItems(room)[i].id,field,val,`item ${i + 1}`,() => ctl.rescore(i));}
function saveOverrideFor(id,field,val,label,rescore){
const o = Object.assign({},overrides[id] ||{});
if (val == null) delete o[field];else o[field] = val;
if (Array.isArray(overrides)) overrides = Object.assign({},overrides);
overrides[id] = o;
if (ctl){ctl.setOverrides(overrides);rescore();}
store.set(`${ROOT}/overrides/${id}/${field}`,val).then(ok =>{if (ok) toast(`Saved ${label}`);});
paintSheet();paintPool();nowSig = '';if (room) paintNow();
}
function onSheetClick(e){
const row = e.target.closest('.rs-row');if (!row) return;
const i = +row.dataset.i;
const more = e.target.closest('[data-more]');
if (more){const m = $('.rs-more',row);m.hidden =!m.hidden;more.textContent = m.hidden?'Details':'Hide details';return;}
if (e.target.closest('[data-reset]')){
const id = liveItems(room)[i].id;
if (Array.isArray(overrides)) overrides = Object.assign({},overrides);
delete overrides[id];
if (ctl){ctl.setOverrides(overrides);ctl.rescore(i);}
store.remove(`${ROOT}/overrides/${id}`).then(ok =>{if (ok) toast(`Item ${i + 1} is back to the original`);});
paintSheet();return;
}
const j = e.target.closest('[data-jump]');
if (j && ctl){
if (!j.classList.contains('arm')){
j.classList.add('arm','danger');j.classList.remove('soft');j.textContent = j.textContent.includes('Redo')?'Clear answers and redo?':'Open now?';
setTimeout(() =>{if (j.isConnected && j.classList.contains('arm')){j.parentElement.dataset.sig = '';paintSheet();}},3000);
return;
}
ctl.act('jump',i);
}
}
function poolBlock(){
return `<div class="ep-head"><h4>Encore pool</h4><span class="faint">Played top to bottom if the room votes for the encore after the last question. Untick an item to skip it; the last ticked item is the finale${GAME.encoreFinaleDoubles?' and doubles':''}. Saved for every game.</span></div>
      <div class="rs" id="hpool"></div><p class="h-tip" id="hpooltip" hidden>The encore is running, so its order is locked until it ends. Prices and reveal lines can still be fixed.</p>`;
}
function buildPool(){
const box = $('#hpool');if (!box) return;
box.addEventListener('change',onPoolChange);
box.addEventListener('click',onPoolClick);
box.addEventListener('keydown',e =>{if (e.key === 'Enter' && e.target.matches('[data-price], [data-fine]')) e.target.blur();});
paintPool();
}
function poolRow(it){
return `<div class="rs-row ep" data-id="${it.id}">
      <div class="rs-main ep-main"><label class="ep-on" title="Play this one in the encore"><input type="checkbox" data-on aria-label="Play ${esc(itemTitle(it))} in the encore"></label>
        <div class="rs-n" data-n></div>
        <div class="rs-name"><span class="t2">${esc(itemTitle(it))}</span><span class="m2"><span>${esc(typeLabel(it))}</span><span class="flag dbl" data-fin hidden>Finale · 2× points</span>${it.recheck?'<span class="flag" data-rf>Recheck</span>':''}<span class="flag edited" data-ed hidden>Edited</span><button class="rs-toggle" type="button" data-more>Details</button></span></div>
        ${rsAnswer(it,'Answer for ' + itemTitle(it))}
        <div class="ep-mv"><button type="button" data-up aria-label="Move ${esc(itemTitle(it))} up" title="Move up">▲</button><button type="button" data-down aria-label="Move ${esc(itemTitle(it))} down" title="Move down">▼</button></div>
        <div class="rs-st" data-st></div></div>
      <div class="rs-more" hidden>
        ${rsNotes(it,'source')}
        ${rsEdits(it)}
      </div></div>`;
}
function paintPool(){
const box = $('#hpool');if (!box) return;
const order = poolOrder(pool),off = (pool && pool.off) ||{},on = order.filter(id =>!off[id]);
const st = room && room.meta?stateOf(room):null;
const running =!!(st && st.encore && ['item','reveal','standings','efinal'].includes(st.phase));
const playing = running?itemsOf(room,true).map(it => it.id):[];
if (box.dataset.order!== order.join()){
const rows ={};$$('.ep',box).forEach(r =>{rows[r.dataset.id] = r;});
order.forEach(id =>{let r = rows[id];if (!r){const w = document.createElement('div');w.innerHTML = poolRow(ENCORE_BY_ID[id]);r = w.firstElementChild;}box.appendChild(r);});
box.dataset.order = order.join();
}
const tip = $('#hpooltip');if (tip) tip.hidden =!running;
$$('.ep',box).forEach(row =>{
const id = +row.dataset.id,v = viewOf(ENCORE_BY_ID[id],overrides);
const pi = $('[data-price]',row),rv = $('[data-reveal]',row),fi = $('[data-fine]',row);
paintNoPhoto(row,v);
if (pi && document.activeElement!== pi) pi.value = Number(v.price).toLocaleString('en-US',{maximumFractionDigits:2});
if (document.activeElement!== rv) rv.value = v.reveal;
if (document.activeElement!== fi) fi.value = v.fine;
$('[data-ed]',row).hidden =!v.edited;
const rf = $('[data-rf]',row);if (rf) rf.hidden = v.edited;
const k = on.indexOf(id),pos = order.indexOf(id),box2 = $('[data-on]',row);
box2.checked = k >= 0;box2.disabled = running;
$('[data-n]',row).textContent = k >= 0?k + 1:'–';
$('[data-fin]',row).hidden =!(GAME.encoreFinaleDoubles && k >= 0 && k === on.length - 1);
row.classList.toggle('off',k < 0);
$('[data-up]',row).disabled = running || pos === 0;
$('[data-down]',row).disabled = running || pos === order.length - 1;
const cell = $('[data-st]',row),ek = playing.indexOf(id);
const isNow = ek >= 0 && ['item','reveal','standings'].includes(st.phase) && st.index === ek;
const done = ek >= 0 &&!!resultsOf(room,true)[ek];
const sig =!running || ek < 0?'none':isNow?'now':'open' + done;
row.classList.toggle('now',isNow);row.classList.toggle('done',done &&!isNow);
if (cell.dataset.sig === sig) return;
cell.dataset.sig = sig;
cell.innerHTML = sig === 'none'?'':isNow?'<span class="chip gold">Now</span>':`<button class="btn soft small" type="button" data-ejump title="Jump to this encore item">${done?'✓ Redo':'Open'}</button>`;
});
}
function savePool(path,val){
pool = JSON.parse(JSON.stringify(pool ||{}));
const [k,id] = path.split('/');
if (k === 'order') pool.order = val;else{pool.off = Object.assign({},pool.off ||{});if (val == null) delete pool.off[id];else pool.off[id] = val;}
if (ctl) ctl.setPool(pool);
store.set(`${ROOT}/encorePool/${path}`,val);
paintPool();nowSig = '';if (room && room.meta) paintNow();
}
function onPoolChange(e){
const row = e.target.closest('.ep');if (!row) return;
const id = +row.dataset.id,it = ENCORE_BY_ID[id],label = itemTitle(it);
if (e.target.matches('[data-on]')) savePool('off/' + id,e.target.checked?null:true);
else if (e.target.matches('[data-price]')){
const v = parseGuess(e.target.value);
if (!(v > 0)){toast("That price didn't read as a number. Try something like 34.99");paintPool();return;}
saveOverrideFor(id,'price',Math.abs(v - it.price) < 0.005?null:v,label,() => ctl.rescoreEncore(id));
}else if (e.target.matches('[data-reveal]')){
const t = e.target.value.trim();saveOverrideFor(id,'reveal',!t || t === it.reveal?null:t,label,() => ctl.rescoreEncore(id));
}else if (e.target.matches('[data-fine]')){
const t = e.target.value.trim();saveOverrideFor(id,'fine',t === (it.fine || '')?null:t,label,() => ctl.rescoreEncore(id));
}
}
function onPoolClick(e){
const row = e.target.closest('.ep');if (!row) return;
const id = +row.dataset.id;
const more = e.target.closest('[data-more]');
if (more){const m = $('.rs-more',row);m.hidden =!m.hidden;more.textContent = m.hidden?'Details':'Hide details';return;}
const mv = e.target.closest('[data-up], [data-down]');
if (mv){
const order = poolOrder(pool),k = order.indexOf(id),to = k + (mv.matches('[data-up]')?-1:1);
if (k < 0 || to < 0 || to >= order.length) return;
order.splice(k,1);order.splice(to,0,id);
savePool('order',order);
const again = $(`.ep[data-id="${id}"] ${mv.matches('[data-up]')?'[data-up]':'[data-down]'}`,$('#hpool'));
if (again &&!again.disabled) again.focus();
return;
}
if (e.target.closest('[data-reset]')){
if (Array.isArray(overrides)) overrides = Object.assign({},overrides);
delete overrides[id];
if (ctl){ctl.setOverrides(overrides);ctl.rescoreEncore(id);}
store.remove(`${ROOT}/overrides/${id}`).then(ok =>{if (ok) toast('Back to the original price and text');});
paintPool();return;
}
const j = e.target.closest('[data-ejump]');
if (j && ctl){
if (!j.classList.contains('arm')){
j.classList.add('arm','danger');j.classList.remove('soft');j.textContent = j.textContent.includes('Redo')?'Clear answers and redo?':'Open now?';
setTimeout(() =>{if (j.isConnected && j.classList.contains('arm')){j.parentElement.dataset.sig = '';paintPool();}},3000);
return;
}
const k = itemsOf(room,true).findIndex(it => it.id === id);
if (k >= 0) ctl.act('ejump',k);
}
}
}
