"use strict";
const DISPLAY_SCRIPT="show/screen-4fd477944a.js",HOST_SCRIPT="show/host-dc3bc75ff2.js";
const FIREBASE_CONFIG ={
apiKey:"AIzaSyDpjhZiKzruP39nxkz4Nh1dugNVrY3UoFE",
authDomain:"price-is-fright.firebaseapp.com",
databaseURL:"https://price-is-fright-default-rtdb.firebaseio.com",
projectId:"price-is-fright",
storageBucket:"price-is-fright.firebasestorage.app",
messagingSenderId:"50442167214",
appId:"1:50442167214:web:be0b386c4f1f40318e5e3f"
};
const GAME ={
dbRoot:"priceIsBright/allenBirthday2026v2",
siteUrl:"",
clockSeconds:45,
clockChoices:[20,30,45,60,90],
movieClockSeconds:30,
movieClockChoices:[15,20,30,45,60],
autoStartClock:true,
autoEndWhenAllIn:true,
bigTimesUp:false,
mitten:true,
lightShow:true,
myString:true,
joinIcons:false,
sponsorBumper:true,
sponsorSeconds:15.1,
trumpCall:true,
trumpCard:false,
santaLooksIn:true,
countdownBulbs:true,
snow:true,
maxPoints:1000,
zeroAtRatio:10,
closestBonus:500,
moviePoints:1000,
encoreFinaleDoubles:true,
encoreFromZero:true,
asyncClockSeconds:45,
asyncClockChoices:[0,30,45,60,90],
asyncPollSeconds:10,
timeZone:"America/New_York",
debugClockOffset:0
};
const POLL ={"question":"Who gets the Golden Turkey for car trouble?","options":["The Audi mirror","Mom’s flat tire","The dashboard lights","The undead Acura"]};
const AFTER_DARK = (function (s,k){
try{
var b = atob(s),u = new Uint8Array(b.length);
for (var i = 0;i < b.length;i++) u[i] = b.charCodeAt(i) ^ k.charCodeAt(i % k.length);
return JSON.parse(new TextDecoder().decode(u));
}catch (e){console.error('[after dark] could not read the questions',e);return{main:[],encore:[]};}
})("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","family-special/dec26");
const ITEMS = AFTER_DARK.main;
const ENCORE_ITEMS = AFTER_DARK.encore;
const BENCH = [];
;
(function (){
var root = document.documentElement,w0 = 0,h0 = 0;
function typing(){var a = document.activeElement;return!!a && /^(INPUT|TEXTAREA|SELECT)$/.test(a.tagName) &&!a.readOnly && a.inputMode!== "none";}
function measure(){
var w = window.innerWidth,h = window.innerHeight;
if (w!== w0 ||!typing()) h0 = h;else h0 = Math.max(h0,h);
w0 = w;
root.style.setProperty("--app-h",h0 + "px");
root.setAttribute("data-shape",w0 < h0?"tall":"wide");
root.setAttribute("data-roomy",h0 >= 680?"1":"0");
root.setAttribute("data-short",h0 < 600?"1":"0");
root.setAttribute("data-kbd",typing() && h < h0 - 120?"1":"0");
}
measure();
addEventListener("resize",measure);
addEventListener("orientationchange",function (){setTimeout(measure,350);});
document.addEventListener("focusout",function (){setTimeout(measure,400);});
})();
;
"use strict";
const $ = (s,r = document) => r.querySelector(s);
const $$ = (s,r = document) => Array.from(r.querySelectorAll(s));
const esc = s => String(s == null?'':s).replace(/[&<>"']/g,c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const clamp = (v,a,b) => Math.max(a,Math.min(b,v));
const URLP = new URLSearchParams(location.search);
const ents = o => (o && typeof o === 'object')?Object.entries(o).filter(([,v]) => v!= null):[];
function trimNum(n,dp){return String(Number(n.toFixed(dp)));}
function fmtMoney(v){
if (v == null ||!isFinite(v)) return '—';
const c = Math.round(v * 100) / 100;
if (Math.abs(c - Math.round(c)) < 0.001) return '$' + Math.round(c).toLocaleString('en-US');
return '$' + c.toLocaleString('en-US',{minimumFractionDigits:2,maximumFractionDigits:2});
}
function inUnits(v,units,dp){
const a = Math.abs(v);
for (let k = 0;k < units.length;k++){
const [n,u,from = n] = units[k];
if (a < from) continue;
const t = trimNum(v / n,dp);
if (k > 0 && Math.abs(+t) >= 1000) return [trimNum(v / units[k - 1][0],dp),units[k - 1][1]];
return [t,u];
}
return null;
}
function fmtWords(v){
const r = inUnits(v,[[1e12,'trillion'],[1e9,'billion'],[1e6,'million'],[1e3,'thousand',1e4]],3);
return r?r[0] + ' ' + r[1]:'';
}
function fmtShort(v){
const r = inUnits(v,[[1e12,'T'],[1e9,'B'],[1e6,'M']],2);
return r?'$' + r[0] + r[1]:fmtMoney(v);
}
function fmtOff(g,p,f = fmtMoney){
const d = g - p;
if (Math.abs(d) < 0.005) return 'right on the money';
return f(Math.abs(d)) + (d > 0?' over':' under');
}
const fmtPts = n => Math.round(n || 0).toLocaleString('en-US');
function ordinal(n){const s = ['th','st','nd','rd'],v = n % 100;return n + (s[(v - 20) % 10] || s[v] || s[0]);}
function parseGuess(raw){
if (raw == null) return NaN;
const s = String(raw).toLowerCase().replace(/[\s$_]/g,'').replace(/dollars?|bucks|usd/g,'');
const m = s.match(/^([\d.,]+)(k|thousand|m|mil|mill|million|mm|b|bn|billion|t|trillion)?$/);
if (!m) return NaN;
let amount = m[1];
if (/^(?:\d*|\d{1,3}(?:\.\d{3})+),\d{1,2}$/.test(amount)){
amount = amount.replace(/\./g,'').replace(',','.');
}else if (/^\d{1,3}(?:,\d{3})+(?:\.\d*)?$/.test(amount)){
amount = amount.replace(/,/g,'');
}
if (!/^(?:\d*\.\d+|\d+\.?)$/.test(amount)) return NaN;
const mult ={k:1e3,thousand:1e3,m:1e6,mil:1e6,mill:1e6,million:1e6,mm:1e6,b:1e9,bn:1e9,billion:1e9,t:1e12,trillion:1e12}[m[2]] || 1;
return Math.round(Number(amount) * mult * 100) / 100;
}
const GUESS_MAX = 1e12;
function rid(n = 10){
const a = 'abcdefghijkmnpqrstuvwxyz23456789',b = new Uint8Array(n);
(window.crypto || window.msCrypto).getRandomValues(b);
let s = 'p';for (let i = 0;i < n;i++) s += a[b[i] % a.length];return s;
}
function roomCode(){
const a = 'BCDFGHJKLMNPQRSTVWXZ',b = new Uint8Array(4);
crypto.getRandomValues(b);return Array.from(b,x => a[x % a.length]).join('');
}
const KV = (() =>{
const mem ={};
const pick = t =>{try{const s = window[t],k = '__tpib';s.setItem(k,'1');s.removeItem(k);return s;}catch (e){return null;}};
const L = pick('localStorage'),S = pick('sessionStorage');
const st = sess => sess?S:L;
return{
get(k,sess){try{const s = st(sess);const v = s?s.getItem(k):mem[(sess?'s:':'l:') + k];return v == null?null:v;}catch (e){return null;}},
set(k,v,sess){try{const s = st(sess);if (s) s.setItem(k,v);else mem[(sess?'s:':'l:') + k] = v;}catch (e){mem[(sess?'s:':'l:') + k] = v;}},
del(k,sess){try{const s = st(sess);if (s) s.removeItem(k);delete mem[(sess?'s:':'l:') + k];}catch (e){}},
hasLocal:!!L
};
})();
let toastTimer = 0;
function toast(msg){
const t = $('#toast');if (!t) return;
t.textContent = msg;t.classList.add('on');
clearTimeout(toastTimer);toastTimer = setTimeout(() => t.classList.remove('on'),clamp(String(msg).length * 60,2200,8000));
}
async function copyText(text){
try{await navigator.clipboard.writeText(text);return true;}catch (e){}
try{
const ta = document.createElement('textarea');ta.value = text;ta.setAttribute('readonly','');
ta.style.cssText = 'position:fixed;left:-9999px;top:0';document.body.appendChild(ta);ta.select();
const ok = document.execCommand('copy');ta.remove();return ok;
}catch (e){return false;}
}
const pageUrl = () => location.href.split(/[?#]/)[0];
const joinUrl = code => pageUrl() + '?room=' + code;
const displayUrl = (code,key) => pageUrl() + '?room=' + code + '&role=display' + (key?'&key=' + key:'');
const hostUrl = code => pageUrl() + '?role=host&room=' + code;
function shareBase(){
const u = pageUrl(),served = /^https?:\/\//i.test(u) &&!/^https?:\/\/(localhost|127\.0\.0\.1|\[::1\])(:|\/|$)/i.test(u);
return served ||!GAME.siteUrl?u:GAME.siteUrl;
}
const shareJoinUrl = code => shareBase() + '?room=' + code;
const liveJoinUrl = code => shareJoinUrl(code)+'&live=1';
const urlBreaks = s => esc(s).replace(/([/.])/g,'$1<wbr>');
const prettyUrl = () => shareBase().replace(/^https?:\/\//,'').replace(/^file:\/\/\/?/,'').replace(/index\.html?$/i,'').replace(/\/$/,'');
const TYPE_LABEL ={retail:'Retail price',receipt:'Late-night receipt',trip:'Red-eye trip',stay:'Late check-in',movie:'Trivia question'};
const TYPE_INTRO ={retail:'The actual retail price is',receipt:'The actual price was',trip:'The actual price is',stay:'The actual price is'};
const ICON ={
question:'<svg viewBox="0 0 24 24" class="icon" aria-hidden="true"><circle cx="12" cy="12" r="9.5" fill="none" stroke="currentColor" stroke-width="2.2"/><path d="M9.3 9.4a2.8 2.8 0 1 1 3.9 2.6c-.8.4-1.2 1-1.2 1.9v.4" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/><circle cx="12" cy="17.3" r="1.3" fill="currentColor"/></svg>',
bell:'<svg viewBox="0 0 24 24" class="icon" aria-hidden="true"><path d="M6 16.5V11a6 6 0 0 1 12 0v5.5l1.7 2.2H4.3Z" fill="currentColor"/><path d="M10 20.6a2.2 2.2 0 0 0 4 0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',
chart:'<svg viewBox="0 0 24 24" class="icon" aria-hidden="true"><path d="M3.5 20h17" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><path d="M5 16l4.5-4.6 3.5 3.1 6-7" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/><circle cx="19" cy="7.5" r="1.9" fill="currentColor"/></svg>',
phone:'<svg viewBox="0 0 24 24" class="icon" aria-hidden="true"><rect x="6" y="2.5" width="12" height="19" rx="2.6" fill="none" stroke="currentColor" stroke-width="2.2"/><path d="M10.5 18.2h3" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg>',
search:'<svg viewBox="0 0 24 24" class="icon" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.5" fill="none" stroke="currentColor" stroke-width="2.2"/><path d="M15.5 15.5 20.5 20.5" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>',
heart:'<svg viewBox="0 0 24 24" class="icon" aria-hidden="true"><path d="M12 20.3S3.5 15 3.5 8.9A4.4 4.4 0 0 1 12 7a4.4 4.4 0 0 1 8.5 1.9C20.5 15 12 20.3 12 20.3Z" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round"/></svg>',
cart:'<svg viewBox="0 0 24 24" class="icon" aria-hidden="true"><path d="M2.5 3.5h3l2.2 11.2h10.6l2-8H6.6" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/><circle cx="9.2" cy="19.2" r="1.7" fill="currentColor"/><circle cx="17" cy="19.2" r="1.7" fill="currentColor"/></svg>',
check:'<svg viewBox="0 0 24 24" class="icon" aria-hidden="true"><path d="M5 12.5l4.2 4.2L19 7" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>',
clock:'<svg viewBox="0 0 24 24" class="icon" aria-hidden="true"><circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" stroke-width="2.2"/><path d="M12 7v5.2l3.4 2.1" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
lock:'<svg viewBox="0 0 24 24" class="icon" aria-hidden="true"><rect x="5" y="10.5" width="14" height="10" rx="2.5" fill="currentColor"/><path d="M8 10.5V8a4 4 0 0 1 8 0v2.5" fill="none" stroke="currentColor" stroke-width="2.4"/></svg>',
target:'<svg viewBox="0 0 24 24" class="icon" aria-hidden="true"><circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" stroke-width="2.4"/><circle cx="12" cy="12" r="5" fill="none" stroke="currentColor" stroke-width="2.4"/><circle cx="12" cy="12" r="1.8" fill="currentColor"/></svg>',
up:'<svg viewBox="0 0 24 24" class="icon" aria-hidden="true"><path d="M12 20V5M5.5 11.5 12 5l6.5 6.5" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/></svg>',
star:'<svg viewBox="0 0 24 24" class="icon" aria-hidden="true"><path fill="currentColor" d="M12 2.2l2.7 6.2 6.7.6-5.1 4.5 1.5 6.6L12 16.6l-5.8 3.5 1.5-6.6-5.1-4.5 6.7-.6Z"/></svg>',
rocket:'<svg viewBox="0 0 24 24" class="icon" aria-hidden="true"><path d="M3.5 17.5l6-6 4 4 7-7.5" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/><path d="M14.5 8h6v6" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg>',
soundOn:'<svg viewBox="0 0 24 24" class="icon" aria-hidden="true"><path fill="currentColor" d="M4 9.5h3.5L12 5.5v13l-4.5-4H4Z"/><path d="M15.5 9a4 4 0 0 1 0 6M18 6.5a7.5 7.5 0 0 1 0 11" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',
soundOff:'<svg viewBox="0 0 24 24" class="icon" aria-hidden="true"><path fill="currentColor" d="M4 9.5h3.5L12 5.5v13l-4.5-4H4Z"/><path d="M16 9.5l5 5M21 9.5l-5 5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',
eye:'<svg viewBox="0 0 24 24" class="icon" aria-hidden="true"><path d="M2 12s3.6-6.5 10-6.5S22 12 22 12s-3.6 6.5-10 6.5S2 12 2 12Z" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="12" cy="12" r="3.2" fill="currentColor"/></svg>',
full:'<svg viewBox="0 0 24 24" class="icon" aria-hidden="true"><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
};
const FIREBASE_SDK = '12.19.0';
const clockNow = () => Date.now() + (+GAME.debugClockOffset || 0);
const ROOT = GAME.dbRoot;
const roomPath = code => `${ROOT}/rooms/${code}`;
function firebaseConfigured(){
if (location.protocol==='file:') return false;
const u = (FIREBASE_CONFIG && FIREBASE_CONFIG.databaseURL) || '';
return /^https:\/\//i.test(u) &&!/your-project/i.test(u);
}
function loadScript(src,ms=10000){
return new Promise((resolve,reject)=>{
const tag=document.createElement('script');
const fail=()=>{clearTimeout(timer);tag.remove();reject(new Error('Could not load '+src))};
const timer=setTimeout(fail,ms);
tag.async=true;tag.src=src;tag.onerror=fail;
tag.onload=()=>{clearTimeout(timer);resolve()};
document.head.appendChild(tag);
});
}
function preloadScript(src){
const l=document.createElement('link');l.rel='preload';l.as='script';l.href=src;document.head.appendChild(l)
}
const DB_ERR ={shown:false};
function showDbError(err){
const msg = String((err && (err.code || err.message)) || err || '');
console.error('[database]',err);
if (DB_ERR.shown) return;DB_ERR.shown = true;
const b = document.createElement('div');b.className = 'sys-banner';
if (/permission/i.test(msg)){
b.innerHTML = '<b>The database said no (permission denied).</b> In the Firebase console, open Realtime Database → Rules and allow reads and writes under <b>' + esc(ROOT) + '</b>. The setup notes at the top of the game\'s HTML file have a rules snippet you can paste.';
}else{
b.innerHTML = '<b>Database problem:</b> ' + esc(msg || 'unknown error') + '. Check your connection and the Firebase config, then reload.';
}
document.body.appendChild(b);
}
function fbShape(v){
if (v === null || typeof v!== 'object') return v;
const keys = Object.keys(v);let allInt = keys.length > 0,max = 0;
for (const k of keys){
v[k] = fbShape(v[k]);
if (allInt && /^(0|[1-9]\d*)$/.test(k)) max = Math.max(max,+k);else allInt = false;
}
if (allInt && max < 2 * keys.length){const a = [];for (const k of keys) a[+k] = v[k];return a;}
return v;
}
function createDemoStore(){
const P = 'tpibFam24Qdb:';
const mem = new Map();
let ls = null;
try{ls = window.localStorage;const t = P + '__t';ls.setItem(t,'1');ls.removeItem(t);}catch (e){ls = null;}
const S = ls?{
keys(){const out = [];for (let i = 0;i < ls.length;i++){const k = ls.key(i);if (k && k.startsWith(P)) out.push(k.slice(P.length));}return out;},
get(k){const v = ls.getItem(P + k);return v == null?undefined:JSON.parse(v);},
set(k,v){ls.setItem(P + k,JSON.stringify(v));},
del(k){ls.removeItem(P + k);}
}:{keys:() => [...mem.keys()],get:k => mem.get(k),set:(k,v) => mem.set(k,v),del:k => mem.delete(k)};
const norm = p => String(p).split('/').filter(Boolean).join('/');
const subs = new Map();let sid = 0;const pending = new Set();let timer = 0;
const leaveOps = [];
function read(path){
path = norm(path);
const exact = S.get(path);
if (exact!== undefined) return exact;
const pre = path + '/';let root = null;
for (const k of S.keys()){
if (!k.startsWith(pre)) continue;
const rel = k.slice(pre.length).split('/');root = root ||{};let o = root;
for (let j = 0;j < rel.length - 1;j++){if (!o[rel[j]] || typeof o[rel[j]]!== 'object') o[rel[j]] ={};o = o[rel[j]];}
o[rel[rel.length - 1]] = S.get(k);
}
return fbShape(root);
}
function flatten(path,v,out){
if (v === null || v === undefined) return;
if (typeof v === 'object'){
if (v['.sv'] === 'timestamp'){out[path] = clockNow();return;}
for (const k of Object.keys(v)) flatten(path + '/' + k,v[k],out);
return;
}
out[path] = v;
}
function writeOne(path,value,changed){
path = norm(path);
const segs = path.split('/');
for (let i = 1;i < segs.length;i++){const a = segs.slice(0,i).join('/');if (S.get(a)!== undefined) S.del(a);}
const pre = path + '/';
for (const k of S.keys()) if (k === path || k.startsWith(pre)) S.del(k);
const flat ={};flatten(path,value,flat);
for (const k in flat) S.set(k,flat[k]);
changed.add(path);
}
const affects = (sub,ch) =>!ch || sub === ch || sub.startsWith(ch + '/') || ch.startsWith(sub + '/');
function queue(paths){paths.forEach(p => pending.add(p));if (!timer) timer = setTimeout(flush,30);}
function flush(){
timer = 0;const ch = [...pending];pending.clear();
for (const s of subs.values()){
if (!ch.some(p => affects(s.path,p))) continue;
const v = read(s.path),j = JSON.stringify(v);
if (j === s.last) continue;
s.last = j;try{s.cb(v);}catch (e){console.error(e);}
}
}
window.addEventListener('storage',e =>{
if (e.key === null) queue(['']);
else if (e.key.startsWith(P)) queue([e.key.slice(P.length)]);
});
const runLeave = () =>{const ch = new Set();leaveOps.forEach(op =>{try{writeOne(op.path,op.value,ch);}catch (e){}});};
window.addEventListener('pagehide',runLeave);
return{
mode:'demo',
TS:{'.sv':'timestamp'},
on(path,cb){
const id = ++sid,p = norm(path),s ={path:p,cb,last:undefined};subs.set(id,s);
setTimeout(() =>{if (!subs.has(id)) return;const v = read(p);s.last = JSON.stringify(v);try{cb(v);}catch (e){console.error(e);}},0);
return () => subs.delete(id);
},
async set(path,value){const ch = new Set();writeOne(path,value,ch);queue(ch);return true;},
async update(path,obj){const ch = new Set();for (const k of Object.keys(obj)) writeOne(path + '/' + k,obj[k],ch);queue(ch);return true;},
async remove(path){return this.set(path,null);},
async get(path){return read(path);},
async claim(path,id,stale){const cur = read(path);if (cur && cur.id!== id &&!(stale && stale(cur))) return false;const ch = new Set();writeOne(path,{id,at:clockNow()},ch);queue(ch);return true;},
async release(path,id){const cur = read(path);if (cur && cur.id === id){const ch = new Set();writeOne(path,null,ch);queue(ch);}return true;},
onDisconnectRemove(path){leaveOps.push({path,value:null});},
cancelDisconnect(path){const p = norm(path);for (let i = leaveOps.length - 1;i >= 0;i--) if (norm(leaveOps[i].path) === p) leaveOps.splice(i,1);},
onConnected(cb){setTimeout(() => cb(true),0);},
serverNow:clockNow
};
}
function createFireStore(){
const app = firebase.apps && firebase.apps.length?firebase.app():firebase.initializeApp(FIREBASE_CONFIG);
const db = firebase.database(app);
let offset = 0;
db.ref('.info/serverTimeOffset').on('value',s =>{offset = Number(s.val()) || 0;});
const ok = p => p.then(() => true,e =>{showDbError(e);return false;});
return{
mode:'firebase',
async createRoomIfFree(path,value){
const result=await db.ref(path).transaction(current=>{
if(!current || codeFree(current.meta))return value;
},undefined,false);
return!!result.committed;
},
async cueChange(path,expected,change){
const r=await db.ref(path+'/state').transaction(st=>{
if(!st||cueSignature(st)!==expected)return;
if(change.state)return change.state;
if(change['state/bumper'])return{...st,bumper:change['state/bumper']};
if(change['state/call/end']&&st.call&&!st.call.end)return{...st,call:{...st.call,end:change['state/call/end']}};
},undefined,false);
return!!r.committed;
},
TS:firebase.database.ServerValue.TIMESTAMP,
on(path,cb){
const ref = db.ref(path);
const fn = s =>{try{cb(s.val());}catch (e){console.error(e);}};
ref.on('value',fn,showDbError);
return () => ref.off('value',fn);
},
set:(path,v) => ok(db.ref(path).set(v)),
update:(path,obj) => ok(db.ref(path).update(obj)),
remove:path => ok(db.ref(path).remove()),
get:path => db.ref(path).once('value').then(s => s.val(),e =>{showDbError(e);throw e;}),
claim:(path,id,stale) => db.ref(path).transaction(cur => (!cur || cur.id === id || (stale && stale(cur)))?{id,at:firebase.database.ServerValue.TIMESTAMP}:undefined)
.then(r =>!!(r.committed && r.snapshot.val() && r.snapshot.val().id === id),e =>{showDbError(e);return false;}),
release:(path,id) => db.ref(path).transaction(cur => cur && cur.id === id?null:undefined).then(() => true,() => true),
onDisconnectRemove(path){db.ref(path).onDisconnect().remove().catch(showDbError);},
cancelDisconnect(path){db.ref(path).onDisconnect().cancel().catch(() =>{});},
onConnected(cb){db.ref('.info/connected').on('value',s => cb(!!s.val()));},
serverNow:() => clockNow() + offset
};
}
function restBase(){return String(GAME.restUrl || (FIREBASE_CONFIG && FIREBASE_CONFIG.databaseURL) || '').replace(/[?#].*$/,'').replace(/\/+$/,'');}
function createRestStore(){
const base = restBase(),ns = (String((FIREBASE_CONFIG && FIREBASE_CONFIG.databaseURL) || '').match(/[?&]ns=([^&#]+)/) || [])[1] || '';
const norm = p => String(p).split('/').filter(Boolean).map(encodeURIComponent).join('/');
const url = (p,silent,extra) =>{const q = [ns?'ns=' + ns:'',silent?'print=silent':'',extra || ''].filter(Boolean).join('&');return base + '/' + norm(p) + '.json' + (q?'?' + q:'');};
let online = true;const conn = [];
const setOnline = v =>{if (v === online) return;online = v;conn.forEach(cb =>{try{cb(v);}catch (e){}});};
const stats ={reqs:0,bytesIn:0,bytesOut:0,readAt:0};
async function req(method,path,body,silent,extra){
const ctrl = typeof AbortController === 'function'?new AbortController():null;
const t = setTimeout(() =>{if (ctrl) ctrl.abort();},15000);
try{
const b = body === undefined?undefined:JSON.stringify(body);
stats.reqs++;if (b) stats.bytesOut += b.length;
const r = await fetch(url(path,silent,extra),{method,body:b,cache:'no-store',signal:ctrl?ctrl.signal:undefined});
const txt = await r.text();stats.bytesIn += txt.length;
if (r.ok && method === 'GET') stats.readAt = Date.now();
setOnline(true);
if (!r.ok){const e = new Error('HTTP ' + r.status + ' ' + txt.slice(0,120));e.code = r.status === 401 || r.status === 403?'PERMISSION_DENIED':'HTTP_' + r.status;throw e;}
return txt?JSON.parse(txt):null;
}catch (e){
if (!e.code){setOnline(false);if (e.name === 'AbortError') e.timeout = true;}
throw e;
}finally{clearTimeout(t);}
}
const ok = p => p.then(() => true,e =>{if (e && e.code === 'PERMISSION_DENIED') showDbError(e);else console.warn('[database]',e);return false;});
return{
mode:'rest',
stats,
TS:{'.sv':'timestamp'},
on(path,cb,opts ={}){
let live = true,last,timer = 0,busy = null;
const every = Math.max(5,opts.every || GAME.asyncPollSeconds || 30) * 1000;
const pull = () =>{
if (!live) return Promise.resolve();
if (busy) return busy;
busy = (async () =>{
try{const v = await req('GET',path);const j = JSON.stringify(v);if (live && j!== last){last = j;try{cb(v);}catch (e){console.error(e);}}}
catch (e){console.warn('[database] poll',e);}
finally{busy = null;}
})();
return busy;
};
const loop = () =>{clearTimeout(timer);timer = setTimeout(async () =>{if (!document.hidden) await pull();if (live) loop();},every);};
const wake = () =>{if (!document.hidden && live){pull();loop();}};
document.addEventListener('visibilitychange',wake);addEventListener('online',wake);
pull();loop();
const off = () =>{live = false;clearTimeout(timer);document.removeEventListener('visibilitychange',wake);removeEventListener('online',wake);};
off.now = pull;
return off;
},
set:(path,v) => ok(req('PUT',path,v,true)),
update:(path,obj) => ok(req('PATCH',path,obj,true)),
remove:path => ok(req('DELETE',path,undefined,true)),
get:path => req('GET',path),
async claim(path,id,stale){try{const cur = await req('GET',path);if (cur && cur.id!== id &&!(stale && stale(cur))) return false;await req('PUT',path,{id,at:clockNow()},true);return true;}catch (e){return false;}},
async release(path,id){try{const cur = await req('GET',path);if (cur && cur.id === id) await req('DELETE',path,undefined,true);}catch (e){}return true;},
query:(path,q) => req('GET',path,undefined,false,q),
onDisconnectRemove(){},
cancelDisconnect(){},
onConnected(cb){conn.push(cb);setTimeout(() => cb(online),0);},
serverNow:clockNow
};
}
let store = null;
async function initStore(){
if (!firebaseConfigured()){store = createDemoStore();return store;}
const bases = [`https://www.gstatic.com/firebasejs/${FIREBASE_SDK}/`,`https://cdn.jsdelivr.net/npm/firebase@${FIREBASE_SDK}/`];
for (const b of bases){
try{
const dbPath=b+'firebase-database-compat.js';
if(!window.firebase?.database)preloadScript(dbPath);
if(!window.firebase?.initializeApp)await loadScript(b+'firebase-app-compat.js',6500);
if(!window.firebase?.database)await loadScript(dbPath,6500);
store = createFireStore();return store;
}catch (e){console.warn('[firebase] load failed from',b,e);}
}
throw new Error('Could not load the Firebase SDK. Check your internet connection and reload.');
}
function getWithin(path,ms = 15000){
let t = 0;
return Promise.race([store.get(path),new Promise((_,no) =>{t = setTimeout(() => no(Object.assign(new Error('timeout'),{timeout:true})),ms);})])
.finally(() => clearTimeout(t));
}
function watchConnection(){
let pill = null,t = 0,seen = false;
store.onConnected(c =>{
clearTimeout(t);
if (c){seen = true;if (pill){pill.remove();pill = null;}return;}
t = setTimeout(() =>{
if (pill) return;
pill = document.createElement('div');pill.className = 'offline-pill';
pill.textContent = seen?'Reconnecting…':'Connecting…';document.body.appendChild(pill);
},seen?2500:6000);
});
}
const QR = (() =>{
const ECC_CW = [-1,10,16,26,18,24,16,18,22,22,26,30,22,22,24,24,28,28,26,26,26,26,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28];
const BLOCKS = [-1,1,1,1,2,2,4,4,4,5,5,5,8,9,9,10,10,11,13,14,16,17,17,18,20,21,23,25,26,28,29,31,33,35,37,38,40,43,45,47,49];
const FORMAT_BITS_M = 0;
const rawModules = v =>{let r = (16 * v + 128) * v + 64;if (v >= 2){const n = Math.floor(v / 7) + 2;r -= (25 * n - 10) * n - 55;if (v >= 7) r -= 36;}return r;};
const dataCodewords = v => Math.floor(rawModules(v) / 8) - ECC_CW[v] * BLOCKS[v];
const mul = (x,y) =>{let z = 0;for (let i = 7;i >= 0;i--){z = (z << 1) ^ ((z >>> 7) * 0x11D);z ^= ((y >>> i) & 1) * x;}return z;};
function divisor(deg){
const r = new Array(deg).fill(0);r[deg - 1] = 1;let root = 1;
for (let i = 0;i < deg;i++){for (let j = 0;j < deg;j++){r[j] = mul(r[j],root);if (j + 1 < deg) r[j] ^= r[j + 1];}root = mul(root,2);}
return r;
}
function remainder(data,div){
const r = div.map(() => 0);
for (const b of data){const f = b ^ r.shift();r.push(0);div.forEach((c,i) =>{r[i] ^= mul(c,f);});}
return r;
}
function penalty(M,n){
let p = 0;
for (let y = 0;y < n;y++){let run = 1;for (let x = 1;x < n;x++){if (M[y][x] === M[y][x - 1]){run++;if (run === 5) p += 3;else if (run > 5) p++;}else run = 1;}}
for (let x = 0;x < n;x++){let run = 1;for (let y = 1;y < n;y++){if (M[y][x] === M[y - 1][x]){run++;if (run === 5) p += 3;else if (run > 5) p++;}else run = 1;}}
for (let y = 0;y < n - 1;y++) for (let x = 0;x < n - 1;x++){const c = M[y][x];if (c === M[y][x + 1] && c === M[y + 1][x] && c === M[y + 1][x + 1]) p += 3;}
const finderLike = get =>{
let s = 0;
for (let i = 0;i + 6 < n;i++){
if (get(i) &&!get(i + 1) && get(i + 2) && get(i + 3) && get(i + 4) &&!get(i + 5) && get(i + 6)){
const light = (a,b) =>{for (let k = a;k <= b;k++) if (k >= 0 && k < n && get(k)) return false;return true;};
if (light(i - 4,i - 1) || light(i + 7,i + 10)) s += 40;
}
}
return s;
};
for (let y = 0;y < n;y++) p += finderLike(i => M[y][i]);
for (let x = 0;x < n;x++) p += finderLike(i => M[i][x]);
let dark = 0;for (let y = 0;y < n;y++) for (let x = 0;x < n;x++) if (M[y][x]) dark++;
const t = n * n;p += Math.max(0,Math.ceil(Math.abs(dark * 20 - t * 10) / t) - 1) * 10;
return p;
}
function make(text){
const bytes = Array.from(new TextEncoder().encode(text));
let ver = 1,cap = 0;
for (;ver <= 40;ver++){cap = dataCodewords(ver) * 8;if (4 + (ver < 10?8:16) + bytes.length * 8 <= cap) break;}
if (ver > 40) throw new Error('QR: text too long');
const bits = [],put = (val,len) =>{for (let i = len - 1;i >= 0;i--) bits.push((val >>> i) & 1);};
put(4,4);put(bytes.length,ver < 10?8:16);bytes.forEach(b => put(b,8));
put(0,Math.min(4,cap - bits.length));put(0,(8 - bits.length % 8) % 8);
for (let pad = 0xEC;bits.length < cap;pad ^= 0xEC ^ 0x11) put(pad,8);
const data = [];for (let i = 0;i < bits.length;i += 8){let b = 0;for (let j = 0;j < 8;j++) b = (b << 1) | bits[i + j];data.push(b);}
const nb = BLOCKS[ver],eccLen = ECC_CW[ver],raw = Math.floor(rawModules(ver) / 8);
const nShort = nb - raw % nb,shortLen = Math.floor(raw / nb),div = divisor(eccLen),blocks = [];
for (let i = 0,k = 0;i < nb;i++){
const dat = data.slice(k,k + shortLen - eccLen + (i < nShort?0:1));k += dat.length;
const ecc = remainder(dat,div);if (i < nShort) dat.push(0);blocks.push(dat.concat(ecc));
}
const cw = [];
for (let i = 0;i < blocks[0].length;i++) blocks.forEach((b,j) =>{if (i!== shortLen - eccLen || j >= nShort) cw.push(b[i]);});
const size = ver * 4 + 17;
const M = Array.from({length:size},() => new Array(size).fill(false));
const F = Array.from({length:size},() => new Array(size).fill(false));
const setF = (x,y,d) =>{M[y][x] = d;F[y][x] = true;};
for (let i = 0;i < size;i++){setF(6,i,i % 2 === 0);setF(i,6,i % 2 === 0);}
const finder = (cx,cy) =>{for (let dy = -4;dy <= 4;dy++) for (let dx = -4;dx <= 4;dx++){const x = cx + dx,y = cy + dy;if (x >= 0 && x < size && y >= 0 && y < size){const d = Math.max(Math.abs(dx),Math.abs(dy));setF(x,y,d!== 2 && d!== 4);}}};
finder(3,3);finder(size - 4,3);finder(3,size - 4);
if (ver > 1){
const na = Math.floor(ver / 7) + 2,step = Math.floor((ver * 8 + na * 3 + 5) / (na * 4 - 4)) * 2,pos = [6];
for (let p = size - 7;pos.length < na;p -= step) pos.splice(1,0,p);
for (let i = 0;i < na;i++) for (let j = 0;j < na;j++){
if ((i === 0 && j === 0) || (i === 0 && j === na - 1) || (i === na - 1 && j === 0)) continue;
for (let dy = -2;dy <= 2;dy++) for (let dx = -2;dx <= 2;dx++) setF(pos[i] + dx,pos[j] + dy,Math.max(Math.abs(dx),Math.abs(dy))!== 1);
}
}
const drawFormat = mask =>{
const d = FORMAT_BITS_M << 3 | mask;let rem = d;
for (let i = 0;i < 10;i++) rem = (rem << 1) ^ ((rem >>> 9) * 0x537);
const b = (d << 10 | rem) ^ 0x5412,bit = i => ((b >>> i) & 1) === 1;
for (let i = 0;i <= 5;i++) setF(8,i,bit(i));
setF(8,7,bit(6));setF(8,8,bit(7));setF(7,8,bit(8));
for (let i = 9;i < 15;i++) setF(14 - i,8,bit(i));
for (let i = 0;i < 8;i++) setF(size - 1 - i,8,bit(i));
for (let i = 8;i < 15;i++) setF(8,size - 15 + i,bit(i));
setF(8,size - 8,true);
};
drawFormat(0);
if (ver >= 7){
let rem = ver;for (let i = 0;i < 12;i++) rem = (rem << 1) ^ ((rem >>> 11) * 0x1F25);
const b = ver << 12 | rem;
for (let i = 0;i < 18;i++){const d = ((b >>> i) & 1) === 1,a = size - 11 + i % 3,c = Math.floor(i / 3);setF(a,c,d);setF(c,a,d);}
}
let i = 0;
for (let right = size - 1;right >= 1;right -= 2){
if (right === 6) right = 5;
for (let vert = 0;vert < size;vert++) for (let j = 0;j < 2;j++){
const x = right - j,up = ((right + 1) & 2) === 0,y = up?size - 1 - vert:vert;
if (!F[y][x] && i < cw.length * 8){M[y][x] = ((cw[i >>> 3] >>> (7 - (i & 7))) & 1) === 1;i++;}
}
}
const masks = [
(x,y) => (x + y) % 2 === 0,(x,y) => y % 2 === 0,(x,y) => x % 3 === 0,(x,y) => (x + y) % 3 === 0,
(x,y) => (Math.floor(x / 3) + Math.floor(y / 2)) % 2 === 0,(x,y) => x * y % 2 + x * y % 3 === 0,
(x,y) => (x * y % 2 + x * y % 3) % 2 === 0,(x,y) => ((x + y) % 2 + x * y % 3) % 2 === 0];
const apply = m =>{for (let y = 0;y < size;y++) for (let x = 0;x < size;x++) if (!F[y][x] && masks[m](x,y)) M[y][x] =!M[y][x];};
let best = 0,bestP = Infinity;
for (let m = 0;m < 8;m++){apply(m);drawFormat(m);const p = penalty(M,size);if (p < bestP){bestP = p;best = m;}apply(m);}
apply(best);drawFormat(best);
return{size,M};
}
function svg(text,dark = '#140a24',light = '#ffffff',quiet = 2){
const{size,M}= make(text),n = size + quiet * 2;let d = '';
for (let y = 0;y < size;y++) for (let x = 0;x < size;){
if (!M[y][x]){x++;continue;}
let x2 = x;while (x2 < size && M[y][x2]) x2++;
d += `M${x + quiet} ${y + quiet}h${x2 - x}v1h-${x2 - x}z`;x = x2;
}
return `<svg viewBox="0 0 ${n} ${n}" xmlns="http://www.w3.org/2000/svg" shape-rendering="crispEdges" role="img" aria-label="QR code that opens the join page"><rect width="${n}" height="${n}" fill="${light}"/><path d="${d}" fill="${dark}"/></svg>`;
}
function png(text,px = 1024,quiet = 4){
const{size,M}= make(text),n = size + quiet * 2,cell = Math.max(2,Math.floor(px / n)),w = cell * n;
const cv = document.createElement('canvas');cv.width = cv.height = w;
const c = cv.getContext('2d');c.fillStyle = '#ffffff';c.fillRect(0,0,w,w);c.fillStyle = '#000000';
for (let y = 0;y < size;y++) for (let x = 0;x < size;x++) if (M[y][x]) c.fillRect((x + quiet) * cell,(y + quiet) * cell,cell,cell);
return cv.toDataURL('image/png');
}
return{make,svg,png};
})();
const ART ={};
const XART = (() =>{
const f1 = n => +n.toFixed(1);
const RED = '#d5232f',RED_DEEP = '#8f1220';
const O = '#220c2a';
const S = `stroke="${O}" stroke-linejoin="round" stroke-linecap="round"`;
function starPath(cx,cy,R,r,n,rot){
let d = '';const a0 = (rot == null?-90:rot) * Math.PI / 180;
for (let k = 0;k < n * 2;k++){const rr = k % 2?r:R,a = a0 + k * Math.PI / n;d += (k?'L':'M') + f1(cx + rr * Math.cos(a)) + ' ' + f1(cy + rr * Math.sin(a));}
return d + 'Z';
}
const star = starPath;
function holly(x,y,s,rot){
const leaf = 'M0 0C6 -9 14 -9 18 -15C22 -9 30 -10 34 -3C30 0 31 6 26 9C20 6 14 10 8 6C4 6 2 3 0 0Z';
return `<g transform="translate(${x} ${y}) rotate(${rot || 0}) scale(${s || 1})"><g stroke="#0a3f28" stroke-width="2" stroke-linejoin="round">` +
`<path d="${leaf}" fill="#1f8a4c" transform="rotate(-150)"/><path d="${leaf}" fill="#27a35b" transform="rotate(-28)"/></g>` +
`<path d="M3 0L24 -3" stroke="#0a3f28" stroke-width="1.5" fill="none" transform="rotate(-28)"/><path d="M3 0L24 -3" stroke="#0a3f28" stroke-width="1.5" fill="none" transform="rotate(-150)"/>` +
`<g stroke="${RED_DEEP}" stroke-width="2"><circle cx="-3" cy="4" r="6.5" fill="#e5383b"/><circle cx="6" cy="-4" r="6.5" fill="${RED}"/><circle cx="7" cy="8" r="6.5" fill="#e5383b"/></g>` +
`<g fill="#fff" opacity=".8"><circle cx="-5" cy="2" r="1.6"/><circle cx="4" cy="-6" r="1.6"/><circle cx="5" cy="6" r="1.6"/></g></g>`;
}
const open = '<svg viewBox="0 0 400 400" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">';
const defs = '<defs><clipPath id="fbc"><circle cx="200" cy="208" r="168"/></clipPath><radialGradient id="fbg"><stop offset="0" stop-color="#ffc93c" stop-opacity="1"/><stop offset="1" stop-color="#ffc93c" stop-opacity="0"/></radialGradient></defs>';
const pine = defs + '<circle cx="200" cy="208" r="168" fill="#12402f"/>' +
'<g fill="#fff" opacity=".8"><circle cx="92" cy="120" r="3"/><circle cx="308" cy="92" r="2.5"/><circle cx="336" cy="180" r="2"/><circle cx="72" cy="212" r="2"/><circle cx="146" cy="70" r="2.2"/><circle cx="256" cy="60" r="1.8"/><circle cx="330" cy="244" r="1.6"/><circle cx="110" cy="172" r="1.6"/></g>';
const berry = defs + '<circle cx="200" cy="208" r="168" fill="#b01c28"/><g fill="#fff" opacity=".55"><circle cx="96" cy="124" r="4"/><circle cx="310" cy="100" r="3.5"/><circle cx="334" cy="190" r="3"/><circle cx="70" cy="220" r="3"/><circle cx="150" cy="72" r="3"/><circle cx="262" cy="62" r="2.6"/></g>';
const mint = defs + '<circle cx="200" cy="208" r="168" fill="#d6ecdc"/>';
const cream = defs + '<circle cx="200" cy="208" r="168" fill="#ffe7b0"/>';
const drift = c => `<path d="M53.4 290Q126 258 200 282T346.6 290A168 168 0 0 1 53.4 290Z" fill="${c || '#f6f1f8'}"/>`;
const glow = (cx,cy,r,o) => `<circle cx="${cx}" cy="${cy}" r="${r}" fill="url(#fbg)" opacity="${(o || .16) * 2.2}" clip-path="url(#fbc)"/>`;
function snowflakeArms(cx,cy,R,w,col){
let d = '';
for (let k = 0;k < 6;k++){
const a = k * Math.PI / 3 - Math.PI / 2,ux = Math.cos(a),uy = Math.sin(a),px = -uy,py = ux;
d += `M${f1(cx)} ${f1(cy)}L${f1(cx + ux * R)} ${f1(cy + uy * R)}`;
for (const [t,len] of [[.48,.26],[.74,.2]]){
const bx = cx + ux * R * t,by = cy + uy * R * t;
d += `M${f1(bx + (ux * .7 + px) * R * len)} ${f1(by + (uy * .7 + py) * R * len)}L${f1(bx)} ${f1(by)}L${f1(bx + (ux * .7 - px) * R * len)} ${f1(by + (uy * .7 - py) * R * len)}`;
}
}
return `<path d="${d}" fill="none" stroke="${col}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
}
function paperStar(cx,cy,R,r){
let s = '';
for (let k = 0;k < 10;k++){
const a0 = -Math.PI / 2 + k * Math.PI / 5,a1 = a0 + Math.PI / 5,r0 = k % 2?r:R,r1 = k % 2?R:r;
s += `<path d="M${cx} ${cy}L${f1(cx + r0 * Math.cos(a0))} ${f1(cy + r0 * Math.sin(a0))}L${f1(cx + r1 * Math.cos(a1))} ${f1(cy + r1 * Math.sin(a1))}Z" fill="${k % 2?'#ffc93c':'#ffe08a'}"/>`;
}
return s + `<path d="${star(cx,cy,R,r,5)}" fill="none" ${S} stroke-width="8"/>`;
}
function burst(cx,cy,r0,r1,n,col,w){
let d = '',dots = '';
for (let k = 0;k < n;k++){
const a = k * 2 * Math.PI / n - Math.PI / 2,c = Math.cos(a),s = Math.sin(a);
d += `M${f1(cx + c * r0)} ${f1(cy + s * r0)}L${f1(cx + c * r1)} ${f1(cy + s * r1)}`;
dots += `<circle cx="${f1(cx + c * (r1 + w * 1.6))}" cy="${f1(cy + s * (r1 + w * 1.6))}" r="${f1(w * .62)}" fill="${col}"/>`;
}
return `<path d="${d}" fill="none" stroke="${col}" stroke-width="${w}" stroke-linecap="round"/>${dots}`;
}
const smallTree = (cx,top,s) => `<g transform="translate(${cx} ${top}) scale(${s})"><rect ${S} stroke-width="8" x="-16" y="216" width="32" height="36" rx="4" fill="#8a5a33"/>
      <path ${S} stroke-width="8" fill="#1f8a4c" d="M0 0l66 92h-34l58 78h-40l58 60h-216l58-60h-40l58-78h-34Z"/>
      <path d="M0 0l34 48c-16-10-22 8-34-2s-20 8-34 2Z" fill="#fff"/><path d="M-32 92h64l30 40c-18-12-26 10-40 0s-24 10-40 0-30 12-44 0Z" fill="#fff"/>
      <path fill="none" ${S} stroke-width="8" d="M0 0l66 92h-34l58 78h-40l58 60h-216l58-60h-40l58-78h-34Z"/>
      <g ${S} stroke-width="5"><circle cx="-40" cy="150" r="13" fill="${RED}"/><circle cx="30" cy="146" r="13" fill="#ffc93c"/><circle cx="-70" cy="212" r="13" fill="#ffc93c"/><circle cx="-6" cy="206" r="13" fill="#fff"/><circle cx="62" cy="212" r="13" fill="${RED}"/><circle cx="4" cy="74" r="11" fill="${RED}"/></g>
      <path d="${star(0,-8,30,13,5)}" fill="#ffc93c" ${S} stroke-width="7"/></g>`;
const FALLBACK ={
present:open + pine + glow(200,250,150,.12) + drift() +
`<rect ${S} stroke-width="8" x="104" y="198" width="192" height="126" rx="8" fill="${RED}"/>
      <g fill="#ff6b5e"><circle cx="134" cy="232" r="7"/><circle cx="160" cy="278" r="7"/><circle cx="130" cy="304" r="7"/><circle cx="250" cy="236" r="7"/><circle cx="272" cy="284" r="7"/><circle cx="240" cy="304" r="7"/></g>
      <rect ${S} stroke-width="8" x="180" y="198" width="40" height="126" fill="#fffaf0"/>
      <rect ${S} stroke-width="8" x="90" y="162" width="220" height="44" rx="10" fill="#e5383b"/>
      <rect ${S} stroke-width="8" x="180" y="162" width="40" height="44" fill="#fffaf0"/>
      <path ${S} stroke-width="8" fill="#ffc93c" d="M200 162c-16-46-70-56-86-30-13 22 22 38 86 30Z"/>
      <path ${S} stroke-width="8" fill="#ffc93c" d="M200 162c16-46 70-56 86-30 13 22-22 38-86 30Z"/>
      <ellipse ${S} stroke-width="8" cx="200" cy="158" rx="17" ry="14" fill="#ffe08a"/></svg>`,
santahat:open + pine + glow(200,210,150,.1) + drift() +
`<g ${S} stroke-width="8"><path d="M96 252C100 150 160 84 236 90C262 130 286 190 300 252Z" fill="${RED}"/><path d="M206 94C262 78 314 118 322 192L288 200C282 158 262 134 232 132Z" fill="${RED}"/>
      <circle cx="312" cy="212" r="30" fill="#fff"/><rect x="70" y="234" width="248" height="56" rx="28" fill="#fff"/></g>
      <path d="M126 196C140 150 176 118 218 114" fill="none" stroke="#ff6b5e" stroke-width="12" stroke-linecap="round" opacity=".7"/></svg>`,
elfhat:open + berry +
`<g ${S} stroke-width="8"><path d="M96 262C112 170 180 96 300 70C270 116 264 172 300 262Z" fill="#1f8a4c"/>
      <path d="M78 300l22-42h200l22 42-36-18-36 18-36-18-36 18-36-18Z" fill="${RED}" stroke="#fffaf0"/><path d="M78 300l22-42h200l22 42-36-18-36 18-36-18-36 18-36-18Z" fill="none"/>
      <circle cx="304" cy="66" r="24" fill="#ffc93c"/></g><circle cx="298" cy="60" r="6" fill="#fff" opacity=".8"/>
      <path d="M150 220C170 170 206 134 250 110" fill="none" stroke="#2fa866" stroke-width="12" stroke-linecap="round"/></svg>`,
cookie:open + mint +
`<g ${S} stroke-width="8" fill="#b5713c"><circle cx="200" cy="124" r="50"/>
      <path d="M92 196a26 26 0 0 1 26-26h164a26 26 0 0 1 0 52h-40v36l34 62a26 26 0 0 1-46 24l-30-52-30 52a26 26 0 0 1-46-24l34-62v-36h-40a26 26 0 0 1-26-26Z"/></g>
      <g fill="none" stroke="#fffaf0" stroke-width="8" stroke-linecap="round"><path d="M104 196q8-10 16 0t16 0"/><path d="M264 196q8-10 16 0t16 0"/><path d="M146 326q8-10 16 0t16 0"/><path d="M222 326q8-10 16 0t16 0"/><path d="M180 136q20 18 40 0"/></g>
      <g fill="${O}"><circle cx="182" cy="112" r="7"/><circle cx="218" cy="112" r="7"/></g><g ${S} stroke-width="5"><circle cx="200" cy="204" r="11" fill="${RED}"/><circle cx="200" cy="244" r="11" fill="#1f8a4c"/></g></svg>`,
candycane:open + pine + glow(200,210,150,.1) +
`<g transform="rotate(14 200 210)"><path d="M168 340V150a56 56 0 0 1 112 0v24" fill="none" stroke="${O}" stroke-width="62" stroke-linecap="round"/>
      <path d="M168 340V150a56 56 0 0 1 112 0v24" fill="none" stroke="#fffaf0" stroke-width="46" stroke-linecap="round"/>
      <path d="M168 340V150a56 56 0 0 1 112 0v24" fill="none" stroke="${RED}" stroke-width="46" stroke-dasharray="26 30"/>
      <path d="M154 330V150a70 70 0 0 1 60-69" fill="none" stroke="#fff" stroke-width="8" stroke-linecap="round" opacity=".55"/></g>` +
`<g transform="translate(176 262) scale(1.5)" ${S} stroke-width="5" fill="#1f8a4c"><path d="M0 0C-12-26-44-30-50-14C-56 2-30 14 0 0Z"/><path d="M0 0C12-26 44-30 50-14C56 2 30 14 0 0Z"/><ellipse cx="0" cy="0" rx="9" ry="8" fill="#27a35b"/></g></svg>`,
tree:open + mint + drift('#ffffff') + smallTree(200,84,1) + '</svg>',
snowman:open + pine + drift() +
`<g ${S} stroke-width="8"><path d="M132 228L88 196M268 228l44-32" fill="none" stroke="#6b4226" stroke-width="10"/>
      <circle cx="200" cy="262" r="70" fill="#fff"/><circle cx="200" cy="162" r="50" fill="#fff"/>
      <path d="M154 190q46 22 92 0l-4 22q-42 18-84 0Z" fill="${RED}"/><path d="M226 204l16 52-26 4-8-50Z" fill="${RED}"/>
      <rect x="160" y="74" width="80" height="52" rx="6" fill="#0f3327"/><rect x="140" y="116" width="120" height="16" rx="8" fill="#0f3327"/><rect x="160" y="98" width="80" height="14" fill="${RED}"/>
      <path d="M200 164l40 10-40 8Z" fill="#ff8a2a"/></g>
      <g fill="${O}"><circle cx="182" cy="152" r="6.5"/><circle cx="218" cy="152" r="6.5"/><circle cx="200" cy="244" r="7"/><circle cx="200" cy="274" r="7"/><circle cx="200" cy="304" r="7"/></g></svg>`,
reindeer:open + berry +
`<g fill="none" stroke="${O}" stroke-width="26" stroke-linecap="round" stroke-linejoin="round"><path d="M150 160C118 148 100 118 102 80M124 144L84 136M108 108L92 76"/><path d="M250 160c32-12 50-42 48-80M276 144l40-8M292 108l16-32"/></g>
      <g fill="none" stroke="#c99a5b" stroke-width="12" stroke-linecap="round" stroke-linejoin="round"><path d="M150 160C118 148 100 118 102 80M124 144L84 136M108 108L92 76"/><path d="M250 160c32-12 50-42 48-80M276 144l40-8M292 108l16-32"/></g>
      <g ${S} stroke-width="8"><path d="M140 196L92 176L128 228Z" fill="#8a5a33"/><path d="M260 196l48-20-36 52Z" fill="#8a5a33"/>
      <path d="M200 150c46 0 74 30 74 74 0 28-10 54-22 76a58 58 0 0 1-104 0c-12-22-22-48-22-76 0-44 28-74 74-74Z" fill="#a8703f"/>
      <ellipse cx="200" cy="296" rx="44" ry="36" fill="#e3c9a0"/><ellipse cx="200" cy="278" rx="22" ry="16" fill="#3a2416"/></g>
      <g fill="${O}"><circle cx="170" cy="220" r="9"/><circle cx="230" cy="220" r="9"/></g><g fill="#fff"><circle cx="173" cy="217" r="3"/><circle cx="233" cy="217" r="3"/></g><path d="M186 312q14 10 28 0" fill="none" stroke="${O}" stroke-width="5" stroke-linecap="round"/></svg>`,
stocking:open + pine + glow(200,220,150,.1) +
`<g ${S} stroke-width="8"><path d="M150 138h100v96l46 32a44 44 0 0 1 12 60l-2 3a44 44 0 0 1-62 12l-74-52a48 48 0 0 1-20-40Z" fill="${RED}"/>
      <path d="M282 258a44 44 0 0 1 24 68l-2 3a44 44 0 0 1-40 19c22-22 30-60 18-90Z" fill="#1f8a4c"/><path d="M150 262c18 2 32 14 38 32l-18-12a48 48 0 0 1-20-20Z" fill="#1f8a4c"/>
      <rect x="134" y="92" width="132" height="58" rx="18" fill="#fff"/><path d="M236 92c0-26 34-26 34 0" fill="none" stroke="#ffc93c"/></g>
      <g fill="#fff" opacity=".9"><circle cx="186" cy="190" r="7"/><circle cx="222" cy="214" r="7"/><circle cx="184" cy="238" r="7"/></g></svg>`,
star:open + pine + glow(200,224,150,.14) + glow(200,224,92,.16) +
`<path d="M200 40v64" stroke="#a9d0bc" stroke-width="5" stroke-linecap="round"/>` + paperStar(200,228,128,54) + '</svg>',
mug:open + cream +
`<g fill="none" stroke="#d9a868" stroke-width="8" stroke-linecap="round" opacity=".9"><path d="M150 112c-14-16 14-26 0-44"/><path d="M188 104c-14-16 14-26 0-44"/></g>
      <path d="M284 196h22c40 0 40 76 0 76h-26" fill="none" ${S} stroke-width="26"/><path d="M284 196h22c40 0 40 76 0 76h-26" fill="none" stroke="${RED}" stroke-width="11" stroke-linecap="round"/>
      <g transform="rotate(16 250 110)"><path d="M250 170V96a22 22 0 0 1 44 0v8" fill="none" stroke="${O}" stroke-width="26" stroke-linecap="round"/><path d="M250 170V96a22 22 0 0 1 44 0v8" fill="none" stroke="#fffaf0" stroke-width="14" stroke-linecap="round"/><path d="M250 170V96a22 22 0 0 1 44 0v8" fill="none" stroke="${RED}" stroke-width="14" stroke-dasharray="12 14"/></g>
      <path ${S} stroke-width="8" fill="${RED}" d="M104 150h188v132c0 30-22 50-50 50h-88c-28 0-50-20-50-50Z"/>
      <ellipse ${S} stroke-width="8" cx="198" cy="150" rx="94" ry="20" fill="#6b3f22"/>
      <g ${S} stroke-width="6" fill="#fffdf6"><rect x="140" y="134" width="34" height="22" rx="7" transform="rotate(-10 157 145)"/><rect x="184" y="140" width="34" height="22" rx="7" transform="rotate(8 201 151)"/></g>` +
snowflakeArms(198,244,44,7,'#fffaf0') + '</svg>',
snowflake:open + pine + snowflakeArms(200,208,124,17,'#fffaf0') +
`<path d="${star(200,208,30,26,6,0)}" fill="#12402f" stroke="#fffaf0" stroke-width="12" stroke-linejoin="round"/>` +
snowflakeArms(96,110,22,5,'#c9fbe0') + snowflakeArms(318,300,18,4.5,'#c9fbe0') + '</svg>'
};
FALLBACK.gift = FALLBACK.present;
FALLBACK.record = open + pine + glow(200,214,160,.13) +
`<circle ${S} stroke-width="8" cx="200" cy="212" r="122" fill="#ffc93c"/>
    <g fill="none" stroke="#d99a1c" stroke-width="4"><circle cx="200" cy="212" r="106"/><circle cx="200" cy="212" r="92"/><circle cx="200" cy="212" r="78"/><circle cx="200" cy="212" r="64"/></g>
    <path d="M118 150a104 104 0 0 1 60-38" fill="none" stroke="#fff3c9" stroke-width="12" stroke-linecap="round" opacity=".85"/>
    <path d="M282 274a104 104 0 0 1-60 38" fill="none" stroke="#fff3c9" stroke-width="8" stroke-linecap="round" opacity=".5"/>
    <circle ${S} stroke-width="7" cx="200" cy="212" r="46" fill="#fffaf0"/><circle cx="200" cy="212" r="34" fill="none" stroke="${RED}" stroke-width="6"/>
    <circle cx="200" cy="212" r="9" fill="${O}"/>` + holly(118,300,2.5,10) + '</svg>';
function photoPlaceholder(label){
return `<svg viewBox="0 0 400 260" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${label || 'Photo placeholder'}">
      <rect width="400" height="260" fill="#cfdccf"/><path d="M0 260V178l70-58 62 48 84-84 104 86 80-42v132Z" fill="#b1c7b6"/><path d="M0 260v-40l96-48 90 40 100-56 114 60v44Z" fill="#97b3a0"/><circle cx="312" cy="62" r="24" fill="#f3f7f1"/></svg>`;
}
const P = inner => `<svg viewBox="0 0 120 120" aria-hidden="true">${inner}</svg>`;
const PICTO ={
train:P(`<g fill="currentColor"><circle cx="90" cy="20" r="8" opacity=".75"/><circle cx="103" cy="11" r="5.5" opacity=".55"/><circle cx="77" cy="26" r="5" opacity=".9"/>
      <path d="M68 34h20l-3 9H71Z"/><rect x="72" y="42" width="12" height="14"/><circle cx="55" cy="52" r="8"/>
      <rect x="12" y="34" width="32" height="48" rx="4"/><rect x="36" y="52" width="56" height="30" rx="9"/><rect x="8" y="80" width="88" height="9" rx="2"/><path d="M92 76l20 16H92Z"/>
      <circle cx="28" cy="97" r="13"/><circle cx="58" cy="97" r="13"/><circle cx="86" cy="100" r="9.5"/><rect x="4" y="110" width="112" height="4" rx="2"/></g>
      <g style="fill:var(--pane)"><rect x="18" y="41" width="20" height="16" rx="2"/><circle cx="28" cy="97" r="4.5"/><circle cx="58" cy="97" r="4.5"/><circle cx="86" cy="100" r="3.5"/></g>`),
ticket:P(`<g transform="rotate(-10 60 60)"><path fill="currentColor" d="M10 36h100v15a9 9 0 0 0 0 18v15H10V69a9 9 0 0 0 0-18Z"/>
      <g style="fill:var(--pane)"><path d="${star(32,60,10.5,4.5,5)}"/><rect x="50" y="42" width="3.5" height="6" rx="1.7"/><rect x="50" y="54" width="3.5" height="6" rx="1.7"/><rect x="50" y="66" width="3.5" height="6" rx="1.7"/><rect x="62" y="48" width="38" height="6" rx="3"/><rect x="62" y="60" width="28" height="6" rx="3"/><rect x="62" y="72" width="34" height="5" rx="2.5"/></g></g>`),
bell:P(`<path fill="none" stroke="currentColor" stroke-width="6" d="M60 22a8 8 0 1 0 0-16 8 8 0 0 0 0 16Z"/>
      <path fill="currentColor" d="M60 18c-22 0-32 18-32 42v20l-12 14h88L92 80V60c0-24-10-42-32-42Z"/><circle cx="60" cy="104" r="10" fill="currentColor"/>
      <path d="M40 64c0-16 6-28 16-32" fill="none" style="stroke:var(--pane)" stroke-width="6" stroke-linecap="round"/><rect x="24" y="80" width="72" height="5" rx="2" style="fill:var(--pane)" opacity=".9"/>`)
};
Object.assign(PICTO,{
punched:P(`<g transform="rotate(-10 60 60)"><path fill="currentColor" d="M10 36h100v15a9 9 0 0 0 0 18v15H10V69a9 9 0 0 0 0-18Z"/>
      <g style="fill:var(--pane)"><rect x="40" y="42" width="3.5" height="6" rx="1.7"/><rect x="40" y="54" width="3.5" height="6" rx="1.7"/><rect x="40" y="66" width="3.5" height="6" rx="1.7"/><rect x="21" y="56" width="12" height="6" rx="3"/>
      <circle cx="58" cy="50" r="5"/><circle cx="76" cy="47" r="5"/><circle cx="93" cy="52" r="5"/><circle cx="66" cy="68" r="5"/><circle cx="85" cy="69" r="5"/></g></g>`),
mug:P(`<g fill="none" stroke="currentColor" stroke-width="6" stroke-linecap="round"><path d="M40 32c-8-9 8-14 0-24"/><path d="M62 32c-8-9 8-14 0-24"/></g>
      <path fill="currentColor" d="M20 42h64v42c0 14-10 24-24 24H44c-14 0-24-10-24-24Z"/><path d="M84 54h8c16 0 16 30 0 30h-8" fill="none" stroke="currentColor" stroke-width="9" stroke-linecap="round"/>
      <ellipse cx="52" cy="53" rx="24" ry="5" style="fill:var(--pane)"/><rect x="12" y="110" width="82" height="5" rx="2.5" fill="currentColor"/>`),
sleighbell:P(`<path d="M60 26a10 10 0 1 0 0-20 10 10 0 0 0 0 20Z" fill="none" stroke="currentColor" stroke-width="6"/><circle cx="60" cy="68" r="42" fill="currentColor"/>
      <g style="fill:var(--pane)"><rect x="30" y="73" width="60" height="8" rx="4"/><circle cx="34" cy="77" r="8"/><circle cx="86" cy="77" r="8"/><rect x="56.5" y="77" width="7" height="24" rx="3.5"/></g>
      <path d="M36 50c6-10 16-16 28-16" fill="none" style="stroke:var(--pane)" stroke-width="5" stroke-linecap="round" opacity=".9"/>`),
pumpkin:P(`<path fill="currentColor" d="M54 32c0-12 5-20 15-24l6 8c-7 3-10 8-10 16Z"/><ellipse cx="60" cy="70" rx="48" ry="38" fill="currentColor"/>
      <g fill="none" style="stroke:var(--pane)" stroke-width="5" stroke-linecap="round"><path d="M60 38c-9 12-9 52 0 64"/><path d="M38 44c-14 14-14 38 0 52"/><path d="M82 44c14 14 14 38 0 52"/></g>`),
treedoor:P(`<path fill="currentColor" d="M36 6h48c-3 28-1 52 8 74l14 28H14l14-28c9-22 11-46 8-74Z"/><path fill="currentColor" d="M36 34L8 18l6-9 28 16Z"/><path fill="currentColor" d="M84 46l28-20-7-8-27 18Z"/>
      <path style="fill:var(--pane)" d="M45 104V72a15 15 0 0 1 30 0v32Z"/><circle cx="68" cy="88" r="3.4" fill="currentColor"/><path d="M60 58v46" fill="none" stroke="currentColor" stroke-width="2.5"/>
      <rect x="4" y="106" width="112" height="6" rx="3" fill="currentColor"/>`),
santahat:P(`<g transform="translate(4 -2) scale(4.8)"><path d="M5.2 15.2C5.6 9 9.4 4.2 14 4.4c3 .1 5 2.2 5.6 5.4l-2.2.8c-.5-2-1.6-3-2.9-2.9.2 2.3 1.3 4.8 3.3 7.5Z" fill="currentColor"/><circle cx="19.6" cy="11.8" r="2.5" fill="currentColor"/><rect x="2.8" y="16.5" width="17" height="4.6" rx="2.3" fill="currentColor"/>
      <path d="M4 15.85h14.6" fill="none" style="stroke:var(--pane)" stroke-width=".9"/></g>`),
gift:P(`<rect x="20" y="60" width="80" height="50" rx="4" fill="currentColor"/><rect x="13" y="40" width="94" height="22" rx="5" fill="currentColor"/>
      <path fill="currentColor" d="M60 42C52 18 30 12 24 24c-5 10 10 20 36 18Z"/><path fill="currentColor" d="M60 42c8-24 30-30 36-18 5 10-10 20-36 18Z"/>
      <g style="fill:var(--pane)"><rect x="54" y="40" width="12" height="70"/><rect x="13" y="59.5" width="94" height="3.5"/><path d="M51 35c-6-9-15-12-18-8-2 4 5 9 18 8Z"/><path d="M69 35c6-9 15-12 18-8 2 4-5 9-18 8Z"/></g>
      <circle cx="60" cy="39" r="7.5" fill="currentColor"/>`),
bat:P(`<path transform="translate(60 62) scale(1.14) translate(-50.5 -23)" fill="currentColor" d="M50 14c-2-4-3-7-3-7l-2 5c-3-1-6 0-8 2-6-6-16-9-26-6 6 3 9 8 9 13-5-2-11-2-16 1 7 2 11 7 12 13 4-4 10-6 16-5 3 2 6 6 7 10 2-2 6-4 11-4h1c5 0 9 2 11 4 1-4 4-8 7-10 6-1 12 1 16 5 1-6 5-11 12-13-5-3-11-3-16-1 0-5 3-10 9-13-10-3-20 0-26 6-2-2-5-3-8-2l-2-5s-1 3-3 7Z"/>`),
crown:P(`<path fill="currentColor" d="M20 84L12 36l24 20 24-34 24 34 24-20-8 48Z"/><rect x="18" y="88" width="84" height="13" rx="4" fill="currentColor"/>
      <g fill="currentColor"><circle cx="12" cy="31" r="7"/><circle cx="60" cy="17" r="7"/><circle cx="108" cy="31" r="7"/></g>
      <g style="fill:var(--pane)"><circle cx="60" cy="71" r="5.5"/><circle cx="38" cy="74" r="4"/><circle cx="82" cy="74" r="4"/></g>`),
glove:P(`<g fill="currentColor"><rect x="31" y="22" width="13" height="46" rx="6.5"/><rect x="46" y="10" width="13" height="56" rx="6.5"/><rect x="61" y="13" width="13" height="54" rx="6.5"/><rect x="76" y="25" width="13" height="44" rx="6.5"/>
      <path d="M31 54h58v24c0 13-9 21-21 21H52c-12 0-21-8-21-21Z"/><path d="M34 74L17 56c-5-5-12 1-9 8l15 23c3 5 10 6 14 2Z"/><rect x="36" y="97" width="48" height="17" rx="5"/></g>
      <path d="M36 97h48" fill="none" style="stroke:var(--pane)" stroke-width="3.5"/>`),
snowflake:P(snowflakeArms(60,60,50,7,'currentColor') + `<circle cx="60" cy="60" r="8" fill="currentColor"/>`),
carrot:P(`<g transform="rotate(38 60 60)"><path fill="currentColor" d="M60 116C48 88 42 60 44 40c1-12 31-12 32 0 2 20-4 48-16 76Z"/>
      <g fill="none" style="stroke:var(--pane)" stroke-width="4" stroke-linecap="round"><path d="M48 54h13"/><path d="M61 70h11"/><path d="M51 86h9"/></g>
      <g fill="none" stroke="currentColor" stroke-width="7" stroke-linecap="round"><path d="M60 34V6"/><path d="M53 34C49 22 40 15 30 13"/><path d="M67 34c4-12 13-19 23-21"/></g></g>`)
});
const PICTO_NAMES ={'punched ticket':'punched','ticket':'ticket','mug of hot chocolate':'mug','sleigh bell':'sleighbell','bell':'bell','steam train':'train','train':'train',
'pumpkin':'pumpkin','door in a tree trunk':'treedoor','santa hat':'santahat','gift box':'gift','bat':'bat','crown':'crown','glove':'glove','snowflake':'snowflake','carrot':'carrot'};
const cinemaProps ={
punched:`<g transform="rotate(-18 50 51)"><path fill="#773e37" d="M8 33h85v12c-9 2-9 12 0 14v12H8V59c9-2 9-12 0-14z"/><path fill="#efb563" stroke="#fff1b2" d="M8 29h85v12c-9 2-9 12 0 14v12H8V55c9-2 9-12 0-14z"/><path fill="none" stroke="#ab653e" d="M15 35h71v5m0 16v5H15v-5m0-16v-5m52 0v26" stroke-dasharray="3 2"/><path d="M22 40h28m-28 16h28" fill="none" stroke="#a05c38"/><g fill="#584b44"><circle cx="27" cy="48" r="3"/><circle cx="37" cy="48" r="3"/><circle cx="47" cy="48" r="3"/></g><path d="m76 41 2 4 5 1-4 3 1 5-4-2-4 2 1-5-4-3 5-1z" fill="#884936"/></g>`,
mug:`<ellipse cx="51" cy="79" rx="35" ry="5" fill="#cca866"/><path d="M66 44c24-11 31 24 3 27" fill="none" stroke="#fbd5a8" stroke-width="8"/><path d="M22 42q24-12 52-2l-4 27c-3 17-39 19-45 0z" fill="#ac473d" stroke="#783e3c"/><path d="M27 53q21 8 43 0l-1 9q-19 8-41 1z" fill="#f5e2b9"/><ellipse cx="47" cy="41" rx="26" ry="7" fill="#f0d3ac"/><ellipse cx="47" cy="41" rx="21" ry="4.2" fill="#694238"/><path d="M34 40l4-3 6 2-3 3zm14-1 4-2 6 2-2 2z" fill="#fff2db"/><path d="M36 31c-10-8 7-10 0-19m14 17c-7-8 8-10 2-19" stroke="#ffe8c2" stroke-width="2.3" fill="none"/>`,
sleighbell:`<g transform="rotate(-13 50 52)"><path d="M43 26v-6c0-12 15-12 16 0v6" fill="none" stroke="#a66f3a" stroke-width="5"/><path d="M51 20c9-10 14-11 24-9l-6 11-14 4 14 6-2 6-17-12z" fill="#a53641"/><circle cx="50" cy="54" r="30" fill="#c28b42" stroke="#875c39"/><path d="M22 52c4-22 18-29 33-28 13 3 23 13 24 27-15-8-42-7-57 1z" fill="#f5cd79"/><path d="M22 54q27-11 56-1" fill="none" stroke="#fff0b1" stroke-width="4"/><path d="M38 61q12 19 25-2m-13 11v9" stroke="#58473a" stroke-width="4" fill="none"/><g fill="#58473a"><circle cx="37" cy="60" r="4"/><circle cx="63" cy="59" r="4"/></g><path d="m37 30 1.5 5 5 1-5 1.5-1.5 5-1-5-5-1.5 5-1z" fill="#fff8cf"/></g>`,
train:`<path d="M24 30c-7-3-4-9 2-9-1-7 8-11 14-7 1-6 9-7 14-2 6-3 12-1 15 3-10-1-10 4-19 4-5 5-9 5-14 5-3 5-9 6-12 6z" fill="#e5d7bd"/><path d="M20 32h12l-2 15h-8z" fill="#32494c"/><path d="M17 31h17v4H17z" fill="#dcba73"/><path d="M21 47h43v22H19q-8-10 2-22z" fill="#637969" stroke="#2b4544"/><path d="M28 48v20m21-20v20" stroke="#d7ad67" stroke-width="4"/><path d="M57 38h23v32H57z" fill="#a9473e" stroke="#6a3d37"/><path d="M62 43h12v12H62z" fill="#ffd78d"/><path d="M53 34h30l3 5H52z" fill="#405051"/><path d="M16 66h68v8H12l-7 4 9-14z" fill="#a66b43"/><g fill="#343e3c" stroke="#e2b766" stroke-width="2.5"><circle cx="25" cy="73" r="7"/><circle cx="44" cy="73" r="7"/><circle cx="68" cy="73" r="10"/></g><path d="m26 74 39-6" stroke="#f1cd86" stroke-width="3"/><path d="M11 84h77" stroke="#8a7863" stroke-width="3"/>`,
crown:`<path d="m13 34 19 12 17-28 18 28 19-16-9 42q-26 11-52 1z" fill="#e0ac54" stroke="#986941"/><path d="m20 38 14 20 15-29 14 29 16-19-6 24H27z" fill="#913b50"/><path d="M25 68q24 7 52-1l-1 9q-23 8-50 0z" fill="#f7d990" stroke="#a77d48"/><g fill="#ffe9a5"><circle cx="14" cy="31" r="4"/><circle cx="49" cy="17" r="5"/><circle cx="86" cy="28" r="4"/></g><path d="m46 53 5-6 5 6-5 7z" fill="#487e79"/>`,
glove:`<g transform="rotate(-16 50 52)"><path d="m31 67-11-16q-4-10 2-12 4-1 12 10l-3-27q0-9 7-6l6 23-3-29q3-6 8-2l6 30 1-24q3-6 8-1l3 28 3-16q4-6 8-1l-3 31q-1 12-11 20l-28 1z" fill="#80b8c2" stroke="#3e6874"/><path d="m33 68 33 3-3 16-32-3z" fill="#ede5ce"/><path d="m37 76 23 3m-17-32 13 13m-5-20 8 10" fill="none" stroke="#d6e5d8" stroke-width="2"/></g>`,
snowflake:Array.from({length:6},(_,i) => `<g transform="rotate(${60*i} 50 50)" stroke-linejoin="round"><path d="M50 50V12m0 20L39 21m11 11 11-11m-11 21L34 29m16 13 16-13" fill="none" stroke="#679bb2" stroke-width="5"/><path d="M49 46V14m0 15-8-8m9 18 12-10" fill="none" stroke="#e6f5ec" stroke-width="2"/></g>`).join('') + '<path d="m50 42 7 8-7 8-7-8z" fill="#c9e6e3"/>',
carrot:`<g transform="rotate(35 50 50)"><path d="M48 35c-16-11-17-20-17-26 7 2 15 12 17 18-2-13 2-20 6-24l4 8-4 17 12-17 6-1c-2 9-7 19-17 26z" fill="#568359" stroke="#3c674f"/><path d="M32 37q16-12 32 0c3 12-5 33-15 53-3 6-4 2-6-5-6-16-13-40-11-48z" fill="#df874e" stroke="#a35c40"/><path d="M35 43l9 2m16 6-10 3m-12 6 7 2m8 8-6 3" fill="none" stroke="#ac603e" stroke-width="2"/><path d="M36 37q10-6 16-3" stroke="#f5b775" fill="none" stroke-width="3"/></g>`,
pumpkin:`<path d="M46 40c1-13 1-17-6-20l5-5c11 4 14 13 11 25" fill="#6d8151"/><g fill="#ce7944" stroke="#92573b" stroke-width="1.5"><ellipse cx="34" cy="56" rx="19" ry="23"/><ellipse cx="63" cy="55" rx="21" ry="25"/><ellipse cx="49" cy="56" rx="18" ry="25"/></g><path fill="#56443b" d="m28 55 8-11 6 11zm27-2 8-11 7 10zm-27 8 12 4 3-3 7 5 8-5 4 2 11-6c-5 17-33 22-45 3z"/>`,
treedoor:`<path d="M16 83c12-11 15-30 14-49l-9-16 15 9 3-17 22-3 3 20 14-12-7 24c-3 19 2 34 11 43z" fill="#8b6447" stroke="#5d513d"/><path d="M31 78V59c0-29 35-33 36-2v22z" fill="#423c35" stroke="#c19564" stroke-width="3"/><path d="M37 76V57c0-12 5-18 11-19l10 7v32z" fill="#57786a" stroke="#334f47"/><circle cx="52" cy="61" r="2.4" fill="#eac782"/><path d="m30 32 7 11m22-24 1 11m12 36 4 11" stroke="#bb9267" fill="none"/>`,
santahat:`<path d="M18 64c9-22 16-49 38-47 11 0 19 6 24 20l6 13-8 6c-7-14-12-18-18-18l3 19z" fill="#bc484b" stroke="#863748"/><path d="M30 48q11-27 26-25" fill="none" stroke="#e87b64" stroke-width="3"/><path d="M15 61q24-12 49-6l7 10-4 7c-15-4-34 0-48 8l-6-5z" fill="#f6e4bf" stroke="#b5a68c"/><circle cx="84" cy="55" r="9" fill="#f4e7cc" stroke="#b5a68c"/>`,
gift:`<path d="m16 40 34-13 34 10-34 13z" fill="#70a396"/><path d="m18 43 31 10v31L19 71z" fill="#467b72"/><path d="m49 53 33-12-1 30-32 13z" fill="#315f5c"/><path d="m14 38 35 11 36-13 1 8-36 14-36-12z" fill="#78a89a" stroke="#426c64"/><g fill="#efbc74"><path d="m31 45 8 3v32l-8-3zm33 5 7-3v28l-7 3z"/><path d="m28 33 7-2 34 10-8 3z"/></g><path d="M50 35c-11-18-29-19-21-5 4 6 17 6 21 5 1-11 13-22 17-15 3 8-11 14-17 15z" fill="none" stroke="#edbb75" stroke-width="4"/>`,
bat:`<path d="M7 37q18-9 32 9l6-4 1-11 8 7 7-8-1 13 5 5c8-11 19-15 30-13-7 5-8 13-6 20-9-4-17 1-17 10-8-6-16-4-20 8-4-11-13-13-20-7 0-9-8-12-16-9 2-9 0-15-9-20z" fill="#63577a" stroke="#3f3c59"/><path d="M16 38q16 5 23 18m46-18q-15 6-18 16" fill="none" stroke="#a69ab2"/><circle cx="48" cy="44" r="1.4" fill="#f9ca7d"/><circle cx="55" cy="44" r="1.4" fill="#f9ca7d"/>`
};
function picto(name){
const key = String(name || '').toLowerCase();
const prop = PICTO_NAMES[key] || key;
const drawing = cinemaProps[prop];
return drawing?`<svg class="film-prop prop-${prop}" viewBox="0 0 100 100" aria-hidden="true" stroke-linecap="round" stroke-linejoin="round">${drawing}</svg>`:PICTO[prop] || '';
}
const I = (inner,vb) => `<svg viewBox="${vb || '0 0 24 24'}" class="icon" aria-hidden="true">${inner}</svg>`;
const SK = 'fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"';
const ICON ={
check:I(`<path d="M5 12.5l4.2 4.2L19 7" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>`),
x:I(`<path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"/>`),
lock:I(`<rect x="5" y="10.5" width="14" height="10" rx="2.5" fill="currentColor"/><path d="M8 10.5V8a4 4 0 0 1 8 0v2.5" fill="none" stroke="currentColor" stroke-width="2.4"/>`),
clock:I(`<circle cx="12" cy="12" r="9" ${SK}/><path d="M12 7v5.2l3.4 2.1" ${SK}/>`),
ticket:I(`<path d="M3 7.5A1.5 1.5 0 0 1 4.5 6h15A1.5 1.5 0 0 1 21 7.5v2.3a2.2 2.2 0 0 0 0 4.4v2.3a1.5 1.5 0 0 1-1.5 1.5h-15A1.5 1.5 0 0 1 3 16.5v-2.3a2.2 2.2 0 0 0 0-4.4Z" ${SK}/><path d="M14.5 6.5v11" fill="none" stroke="currentColor" stroke-width="1.8" stroke-dasharray="1.6 2.4" stroke-linecap="round"/>`),
mitten:I(`<path d="M8.3 16.8v-3.2L5.7 11a1.9 1.9 0 0 1 2.7-2.7l.9.9V7.3a4.4 4.4 0 0 1 8.8 0v9.5Z" fill="currentColor"/><rect x="7.3" y="18.3" width="11.8" height="3.4" rx="1.4" fill="currentColor"/>`),
gift:I(`<rect x="3.5" y="8.5" width="17" height="4.2" rx="1" ${SK}/><path d="M5.2 12.7h13.6v7.2a1.3 1.3 0 0 1-1.3 1.3H6.5a1.3 1.3 0 0 1-1.3-1.3ZM12 8.5v12.7" ${SK}/><path d="M12 8.5C10.8 5 8.3 3.3 6.9 4.3S7 8.5 12 8.5ZM12 8.5c1.2-3.5 3.7-5.2 5.1-4.2S17 8.5 12 8.5Z" ${SK}/>`),
tree:I(`<path d="M12 2.2l4.3 5.6h-2.1l4 5.3h-2.3l4.3 5.7H3.8l4.3-5.7H5.8l4-5.3H7.7Z" fill="currentColor"/><rect x="10.4" y="19.4" width="3.2" height="3" rx=".6" fill="currentColor"/>`),
star:I(`<path fill="currentColor" d="${starPath(12,12.6,10.2,4.3,5)}"/>`)
};
return{FALLBACK,PICTO,PICTO_NAMES,picto,ICON,photoPlaceholder,starPath};
})();
Object.assign(ART,XART.FALLBACK,{postcard:XART.photoPlaceholder()});
const BART = (() =>{
const __R ={BRIGHT_DATA:{"w":812,"h":290,"d":"M30 40L30 200M30 40L74 40A38 38 0 0 1 74 116L30 116M30 116L80 116A42 42 0 0 1 80 200L30 200M188 100L188 200M188 142A42 42 0 0 1 230 100L244 100M312 100L312 200M474 150A48 48 0 1 0 378 150A48 48 0 1 0 474 150M474 100L474 216A46 46 0 0 1 394 247M540 40L540 200M540 144A44 44 0 0 1 628 144L628 200M724 56L724 164A36 36 0 0 0 760 200L768 200M694 100L764 100","dot":[312,52],"snowB":"M11.5 20L15.5 15.5L19.5 11.4L23.5 7.5L27.5 4.1L31.5 1.7L35.5 0.2L40 -0.7L44 -1L48 -0.9L52 -0.4L56 0.3L60 1L64 1.6L68 1.8L72 1.7L76 1.7L80 2L84 3.6L88 4.7L92.5 7.4L96.5 9.7L100.5 13.3L104.5 17L108.5 20.7L112.5 25L116.5 29L116.5 29L112.5 26.4L108.5 23.9L104.5 24.2L100.5 23.5L96.5 19.8L92.5 19.3L88 18.3L84 18L80 17.2L76 22L72 22L68 17.3L64 17.4L60 17.6L56 17.9L52 18.1L48 24L44 24.1L40 18.3L35.5 17.9L31.5 17.4L27.5 16.4L23.5 15.8L19.5 17.9L15.5 18.2L11.5 20ZM169.5 80L173.5 75.5L177.5 71.3L181.5 67.3L185.5 64L189.5 62.4L193.5 63.4L197.5 66.5L201.5 68.8L205.5 67.6L209.5 66.1L213.5 65.2L218 64.1L222 63.8L226 62.7L230 62.3L234 62.3L238 62.1L242 62.2L246 63.3L250 66.2L254 70.2L258 75L262 80L262 80L258 77.8L254 76.8L250 76.3L246 76.7L242 77.1L238 81.7L234 81.5L230 77.1L226 77L222 77.2L218 77.8L213.5 78.8L209.5 83.9L205.5 85.4L201.5 79.5L197.5 78.3L193.5 77.4L189.5 77.1L185.5 76.5L181.5 78.4L177.5 77.9L173.5 77.6L169.5 80ZM293.5 80L297.5 74.6L301.5 69.7L305.5 65.8L309.5 62.9L314 62.3L318 64.6L322 68.7L326 74.2L330 80L330 80L326 78.1L322 77.4L318 76.9L314 77.1L309.5 81L305.5 79.6L301.5 77L297.5 77.9L293.5 80ZM376.5 93.5L380.5 89.1L384.5 85.7L388.5 82.3L392.5 78.9L396.5 76.2L400.5 73.4L404.5 70.3L408.5 67.6L412.5 64.9L416.5 62.9L420.5 61.2L424.5 60.5L428.5 61L432.5 63L436 64.8L440 66.8L444 69.2L448 71.1L452 72.9L456 74.9L460 71.8L464 68.3L468 64.6L472 62.9L476 63.6L480 66.7L484 70.8L488 75.4L492 80L492 80L488 77.6L484 76.6L480 76.1L476 76.6L472 81L468 80.6L464 77.6L460 78.3L456 81.3L452 82.7L448 81.3L444 84.1L440 84.2L436 84.9L432.5 80.3L428.5 80.4L424.5 80.6L420.5 80.3L416.5 80.4L412.5 84.8L408.5 84.5L404.5 80.9L400.5 81.8L396.5 82.8L392.5 83.9L388.5 86L384.5 88.9L380.5 90.7L376.5 93.5ZM521.5 20L525.5 14L529.5 8.6L533.5 4.6L537.5 2.4L542 2.9L546 5.8L550 9.8L554 14.7L558 20L558 20L554 18.9L550 19.2L546 19.6L542 16.9L537.5 17.1L533.5 16.9L529.5 17.5L525.5 19.4L521.5 20ZM569.5 74.5L573.5 69.2L577 65.2L581 62.4L585 60.3L588.5 59.9L592.5 60.9L596.5 62L600.5 64L604 66.5L608 69.9L612 73.1L615.5 75.9L619.5 79.1L623.5 82.9L627 86.9L631 91L631 91L627 88.8L623.5 86.7L619.5 83.8L615.5 82.3L612 81.3L608 80.4L604 79.6L600.5 83.7L596.5 83.6L592.5 78.4L588.5 78.1L585 77.9L581 77.1L577 76L573.5 77.8L569.5 74.5ZM675.5 80L679 74.1L683 67.9L686.5 65.1L690.5 65.7L694 73L694 73L690.5 78.8L686.5 77.4L683 77.7L679 78.8L675.5 80ZM705.5 36L709.5 30.6L713.5 25.7L717.5 21.8L721.5 18.9L726 18.2L730 20.5L734 24.6L738 30.1L742 36L742 36L738 34.1L734 36.1L730 36.7L726 33.1L721.5 32.9L717.5 32.5L713.5 33L709.5 33.9L705.5 36ZM753.5 73L757.5 63.1L761.5 59.2L765.5 59L770 62.6L774 67.9L778 74.2L782 80L782 80L778 78.1L774 77.7L770 77.7L765.5 78.4L761.5 78.3L757.5 80.9L753.5 73Z"}};
(function (root){
'use strict';
let uid = 0;
const id = p => p + (++uid);
const f1 = n => +n.toFixed(1);
function seeded(seed){
let a = seed >>> 0;
return () =>{a = (a + 0x6D2B79F5) >>> 0;let t = a;t = Math.imul(t ^ (t >>> 15),t | 1);t ^= t + Math.imul(t ^ (t >>> 7),t | 61);return ((t ^ (t >>> 14)) >>> 0) / 4294967296;};
}
const BULBS = ['#ff4438','#ffc93c','#2fd67b','#ff8a2a','#fff3d6'];
const RED = '#d5232f',RED_DEEP = '#8f1220',SNOW = '#ffffff',SNOW_SH = '#decfe3',PINE = '#220c2a';
function holly(x,y,s,rot){
const leaf = 'M0 0C6 -9 14 -9 18 -15C22 -9 30 -10 34 -3C30 0 31 6 26 9C20 6 14 10 8 6C4 6 2 3 0 0Z';
return `<g transform="translate(${x} ${y}) rotate(${rot || 0}) scale(${s || 1})"><g stroke="#0a3f28" stroke-width="2" stroke-linejoin="round">` +
`<path d="${leaf}" fill="#1f8a4c" transform="rotate(-150)"/><path d="${leaf}" fill="#27a35b" transform="rotate(-28)"/></g>` +
`<path d="M3 0L24 -3" stroke="#0a3f28" stroke-width="1.5" fill="none" transform="rotate(-28)"/><path d="M3 0L24 -3" stroke="#0a3f28" stroke-width="1.5" fill="none" transform="rotate(-150)"/>` +
`<g stroke="${RED_DEEP}" stroke-width="2"><circle cx="-3" cy="4" r="6.5" fill="#e5383b"/><circle cx="6" cy="-4" r="6.5" fill="${RED}"/><circle cx="7" cy="8" r="6.5" fill="#e5383b"/></g>` +
`<g fill="#fff" opacity=".8"><circle cx="-5" cy="2" r="1.6"/><circle cx="4" cy="-6" r="1.6"/><circle cx="5" cy="6" r="1.6"/></g></g>`;
}
function santaHat(x,y,s,rot){
return `<g transform="translate(${x} ${y}) rotate(${rot || 0}) scale(${s || 1})" stroke="${PINE}" stroke-width="3.5" stroke-linejoin="round">` +
`<path d="M-40 -8C-36 -46 -8 -72 22 -70C34 -52 42 -30 46 -8Z" fill="${RED}"/><path d="M10 -68C38 -76 62 -54 66 -22L50 -18C46 -40 36 -52 20 -52Z" fill="${RED}"/>` +
`<path d="M-30 -30C-22 -50 -4 -62 14 -62" fill="none" stroke="#ff6b5e" stroke-width="5" stroke-linecap="round" opacity=".7"/>` +
`<circle cx="60" cy="-16" r="13" fill="#fff"/>` +
`<rect x="-48" y="-16" width="100" height="22" rx="11" fill="#fff"/></g>`;
}
const D = root.BRIGHT_DATA;
D.script ={"w":585,"h":290,"d":"M103.9 188.5Q103.9 190.7 104.4 192.5Q104.8 194.4 106 195.8Q107.3 197.2 109.5 198.1Q111.6 198.9 115.1 198.9Q120.2 198.9 124.5 196Q128.8 193.1 131.8 188.5Q134.9 183.9 136.5 178.2Q138.2 172.5 138.2 166.9Q138.2 158.4 135.9 152Q133.7 145.6 129.6 141.1Q125.5 136.7 120 134.2Q114.4 131.8 107.9 131.4L109.8 126.7Q113.9 126.9 117.6 125.6Q121.3 124.3 124.1 121Q126.9 117.8 128.6 112.3Q130.2 106.8 130.2 98.4Q130.2 92.8 128.8 88.3Q127.5 83.7 125.2 80.6Q122.9 77.5 119.9 75.9Q116.9 74.2 113.8 74.2Q111.8 74.2 110 74.7Q108.2 75.1 106.9 76.2Q105.5 77.3 104.7 79.1Q103.9 81 103.9 83.6ZM105.8 66.6Q132.6 66.6 145.3 75Q157.9 83.4 157.9 99.4Q157.9 103.4 157 106.7Q156.2 110 154.8 112.8Q153.4 115.5 151.6 117.6Q149.9 119.7 148 121.3Q143.7 125.1 138.2 127.2V128.6Q146.8 129.6 153.7 133.8Q156.5 135.6 159.3 138.2Q162.1 140.8 164.3 144.6Q166.4 148.3 167.8 153.3Q169.1 158.3 169.1 164.6Q169.1 174.4 165.6 182.1Q162.1 189.9 155.1 195.3Q148.2 200.7 137.8 203.6Q127.5 206.5 113.8 206.5Q101.1 206.5 93.1 204.9Q85.2 203.3 80.7 200.3Q76.3 197.3 74.6 193.1Q73 188.8 73 183.4V82.2Q73 77.1 66 77.1Q60.9 77.1 55.7 78.6Q50.4 80.1 46.2 82.8Q42 85.4 39.3 89.1Q36.6 92.7 36.6 97Q36.6 99.9 37.4 101.7Q38.2 103.4 39.2 104.3Q40.3 105.2 41.3 105.4Q42.4 105.7 42.8 105.7Q45.2 105.7 46.6 104.9Q48.1 104.1 49.3 103.2Q50.5 102.3 51.6 101.6Q52.7 100.8 54 100.8Q55.2 100.8 56.4 101.3Q57.7 101.8 58.7 102.9Q59.8 104 60.5 105.8Q61.3 107.6 61.3 110.2Q61.3 113.9 59.8 116.6Q58.4 119.3 56.1 121.1Q53.9 122.9 50.9 123.8Q48 124.6 45.2 124.6Q40.7 124.6 37.2 123.1Q33.6 121.6 31.1 118.9Q28.6 116.2 27.3 112.6Q26 109 26 104.9Q26 97.2 28.9 91.4Q31.7 85.5 37 81.2Q42.2 77 49.5 74.1Q56.8 71.3 65.7 69.7Q74.6 68 84.7 67.3Q94.9 66.6 105.8 66.6ZM213.2 128.4Q216.7 123.1 220.7 118.7Q222.3 116.9 224.3 115.1Q226.2 113.4 228.3 112Q230.4 110.6 232.6 109.7Q234.8 108.9 237.1 108.9Q241.8 108.9 244.5 111.7Q247.2 114.6 247.2 119.6Q247.2 122.8 246.6 125.7Q246.1 128.6 244.7 132.8H242.1Q241.5 129.9 239.5 128Q237.4 126.1 233.5 126.1Q230.7 126.1 227.9 127.2Q225.1 128.3 222.5 129.8Q219.8 131.4 217.5 133.3Q215.1 135.1 213.2 136.8V196.9Q213.2 198.1 212.8 199.7Q212.4 201.4 211 202.9Q209.6 204.4 206.7 205.4Q203.9 206.5 199 206.5Q194.1 206.5 191.3 205.3Q188.5 204.2 187 202.6Q185.5 201 185.1 199.4Q184.8 197.7 184.8 196.7V125.2Q184.8 122.5 183.5 120.5Q182.3 118.5 179.3 118.5Q177.7 118.5 176.6 119.1Q175.5 119.6 174.2 120.7L172.3 118.4Q174.4 116.6 177 114.9Q179.7 113.2 182.7 111.9Q185.8 110.6 189.3 109.7Q192.8 108.9 196.7 108.9Q200.7 108.9 203.5 110Q206.3 111 208.1 112.8Q209.9 114.5 211 116.6Q212 118.7 212.5 120.9Q213 123.1 213.1 125.1Q213.2 127.1 213.2 128.4ZM287.5 196.7Q287.5 197.9 287.1 199.6Q286.7 201.3 285.2 202.8Q283.6 204.4 280.8 205.4Q277.9 206.5 273 206.5Q268.1 206.5 265.3 205.3Q262.5 204.2 261.1 202.6Q259.7 201 259.4 199.4Q259.1 197.7 259.1 196.7V125.2Q259.1 122.5 257.8 120.5Q256.6 118.5 253.6 118.5Q252.1 118.5 251 119.1Q249.8 119.6 248.5 120.7L246.6 118.4Q248.7 116.6 251.4 114.9Q254 113.2 257.1 111.9Q260.1 110.6 263.6 109.7Q267.2 108.9 271 108.9Q277.1 108.9 280.4 110.5Q283.7 112.1 285.3 114.5Q286.9 116.9 287.2 119.6Q287.5 122.2 287.5 124.3ZM256.2 87.8Q256.2 85.2 257.4 82.9Q258.5 80.5 260.6 78.7Q262.7 77 265.4 76Q268.2 74.9 271.4 74.9Q274.6 74.9 277.3 76Q280 77 282.1 78.7Q284.1 80.5 285.2 82.9Q286.4 85.2 286.4 87.8Q286.4 90.5 285.2 92.8Q284.1 95.1 282.1 96.8Q280 98.5 277.3 99.6Q274.6 100.6 271.4 100.6Q268.2 100.6 265.4 99.6Q262.7 98.5 260.6 96.8Q258.5 95.1 257.4 92.8Q256.2 90.5 256.2 87.8ZM306.9 146.8Q306.9 137.3 310.2 130.2Q313.4 123.2 319 118.4Q324.5 113.6 331.9 111.3Q339.2 108.9 347.2 108.9Q355.3 108.9 362.5 111Q369.7 113.2 375.3 117.6Q377 114.9 378.1 112Q379.3 109 379.3 106Q379.3 102.2 377.2 99.8Q375.1 97.5 371.9 97.5V94.8Q373.9 94.2 375.5 93.7Q377 93.2 378.3 92.9Q379.6 92.6 380.9 92.5Q382.2 92.3 383.8 92.3Q388.1 92.3 390.5 95Q392.8 97.7 392.8 102.4Q392.8 105.2 391.5 107.9Q390.2 110.7 388.2 113.2Q386.3 115.7 383.9 117.9Q381.6 120.1 379.4 121.8Q383.3 126.2 385.5 132.1Q387.6 138.1 387.6 145.7Q387.6 155.2 384.3 162.5Q381 169.8 375.5 174.8Q369.9 179.8 362.6 182.4Q355.3 184.9 347.2 184.9Q342.5 184.9 338 184.1Q333.4 183.2 329.5 181.7Q328 182.8 326.9 184.4Q325.8 186.1 325.8 188.2Q325.8 191.6 328.8 193.2Q331.8 194.9 336.7 195.7Q341.6 196.4 347.8 196.6Q354 196.8 360.5 197.2Q367 197.6 373.2 198.8Q379.4 199.9 384.3 202.5Q389.3 205.2 392.2 209.7Q395.2 214.3 395.2 221.5Q395.2 226.8 393 231Q390.7 235.2 387 238.4Q383.2 241.6 378.3 243.8Q373.3 246.1 367.8 247.5Q362.3 249 356.6 249.6Q350.9 250.3 345.7 250.3Q336.3 250.3 328.8 249.3Q321.2 248.3 315.9 246.3Q310.7 244.3 307.8 241Q304.9 237.8 304.9 233.2Q304.9 230 306.4 227.3Q307.9 224.5 310.3 222.3Q312.8 220 315.8 218.2Q318.9 216.4 322 214.8Q317.4 212.9 314.3 208.9Q311.2 205 311.2 198.5Q311.2 195.1 312.4 192.2Q313.6 189.3 315.5 186.8Q317.4 184.4 319.7 182.4Q322 180.4 324.1 179Q320.3 176.8 317.1 173.6Q313.9 170.4 311.6 166.4Q309.4 162.3 308.1 157.4Q306.9 152.5 306.9 146.8ZM359.7 146Q359.7 140.7 359.2 135.6Q358.6 130.5 357.2 126.5Q355.8 122.5 353.4 120.1Q351 117.6 347.2 117.6Q343.4 117.6 341 120.2Q338.6 122.7 337.2 126.8Q335.8 130.9 335.3 136.2Q334.7 141.4 334.7 146.8Q334.7 152.2 335.3 157.5Q335.8 162.8 337.2 167Q338.6 171.1 341 173.7Q343.4 176.2 347.2 176.2Q351 176.2 353.4 173.5Q355.8 170.8 357.2 166.5Q358.6 162.2 359.2 156.9Q359.7 151.5 359.7 146ZM373.8 228.9Q373.8 225.9 371.5 224Q369.2 222.1 365.4 221Q361.7 219.8 356.9 219.2Q352.1 218.6 347.2 218.3Q342.3 218 337.7 217.7Q333.1 217.4 329.6 216.9Q327.7 218.3 325.9 220Q324.1 221.6 322.7 223.4Q321.4 225.2 320.6 227.2Q319.7 229.2 319.7 231.2Q319.7 234.7 321.8 237.1Q323.8 239.4 327.3 240.8Q330.7 242.2 335.3 242.8Q339.9 243.3 345 243.3Q351.8 243.3 357.1 242.2Q362.5 241 366.2 239Q369.9 237 371.9 234.4Q373.8 231.8 373.8 228.9ZM435.2 126.5Q438.6 121.6 442.9 117.7Q444.7 116 446.9 114.5Q449.1 112.9 451.5 111.6Q454 110.4 456.7 109.7Q459.4 108.9 462.3 108.9Q468.5 108.9 473.4 111.3Q478.3 113.7 481.6 119.4Q485 125 486.7 134.3Q488.5 143.6 488.5 157.4Q488.5 170.8 486.1 180.7Q483.7 190.7 479.8 197.6Q475.9 204.5 471 208.9Q466.1 213.3 461.1 215.8Q456.1 218.3 451.5 219.3Q446.8 220.3 443.5 220.4L442.6 216.6Q446.7 215.6 450 212.8Q453.2 210 455.4 203.7Q457.7 197.3 458.8 186.6Q460 175.8 460 158.9Q460 147.2 458.9 140.2Q457.9 133.3 456.1 129.6Q454.4 125.9 452.3 124.8Q450.1 123.6 447.9 123.6Q445.2 123.6 443.1 125.1Q441.1 126.5 439.6 128.3Q438 130.2 437 132.1Q435.9 133.9 435.2 134.8V196.7Q435.2 197.9 434.8 199.6Q434.4 201.3 433 202.8Q431.6 204.4 428.7 205.4Q425.9 206.5 421 206.5Q416.1 206.5 413.2 205.3Q410.4 204.2 408.9 202.6Q407.5 201 407.1 199.4Q406.8 197.7 406.8 196.7V77.2Q406.8 74.6 405.5 72.6Q404.3 70.6 401.3 70.6Q399.7 70.6 398.6 71.1Q397.4 71.6 396.1 72.6L394.3 70.4Q396.4 68.6 399 66.9Q401.6 65.2 404.7 63.9Q407.8 62.6 411.3 61.8Q414.8 61 418.7 61Q424.7 61 428 62.6Q431.4 64.2 432.9 66.6Q434.5 68.9 434.8 71.6Q435.2 74.2 435.2 76.2ZM537.1 116.9V185.3Q537.1 190.2 538.9 192.1Q540.8 194 544 194Q546.5 194 548.5 192.6Q550.4 191.2 551.8 189.4Q553.5 187.5 554.7 184.9L557.6 186.2Q556.2 189.2 554.3 192.7Q552.4 196.2 549.2 199.2Q546.1 202.2 541.3 204.3Q536.5 206.3 529.3 206.3Q525.2 206.3 521.5 205.1Q517.7 203.9 514.8 201.3Q511.9 198.7 510.2 194.8Q508.4 190.9 508.4 185.5V116.9H498V110.2Q500.6 110.2 505.2 108.9Q509.9 107.5 514.7 104.4Q519.6 101.2 523.8 95.9Q527.9 90.7 529.7 82.9H537.1V110.2H552.2Q559.6 110.2 559.6 107.7Q559.6 106.8 558.7 106.5Q557.7 106.1 556.6 105.6Q555.4 105.1 554.5 104.2Q553.6 103.3 553.6 101.1Q553.6 98.5 555.2 97.1Q556.8 95.6 559.4 95.6Q561.1 95.6 562.3 96.3Q563.6 97 564.4 98.1Q565.2 99.3 565.7 100.8Q566.1 102.2 566.1 103.7Q566.1 109.7 562.6 113.3Q559.1 116.9 551.4 116.9Z"};
function brightWord(variant,size){
variant = variant || 'A';
const sm = size === 'sm',C = variant === 'C',W = C?D.script.w:D.w,H = D.h;
const P = `d="${C?D.script.d:D.d}"`,RJ = 'fill="none" stroke-linecap="round" stroke-linejoin="round"',[dx,dy] = D.dot;
let s = `<svg class="bright-word bw-${variant}${sm?' bw-sm':''}" viewBox="0 0 ${W} ${H}" role="img" aria-label="Bright">`;
const snow = d => sm?'':`<path d="${d}" fill="${SNOW_SH}" transform="translate(0 3)"/><path d="${d}" fill="${SNOW}"/>`;
if (variant === 'A'){
s += `<path ${P} ${RJ} stroke="#03120d" stroke-opacity=".55" stroke-width="48" transform="translate(0 7)"/>` +
`<path ${P} ${RJ} stroke="#03120d" stroke-width="46"/>` +
`<path ${P} ${RJ} stroke="#1a7446" stroke-width="40"/>` +
`<path ${P} fill="none" stroke="#35a868" stroke-width="40" stroke-dasharray="2.5 7.5"/>` +
`<path ${P} ${RJ} stroke="#1a7446" stroke-width="22"/>`;
if (sm){
const per = 27.5 * BULBS.length;
s += BULBS.map((c,k) => `<path ${P} fill="none" stroke="${c}" stroke-width="24" stroke-linecap="round" stroke-dasharray="0.1 ${f1(per - .1)}" stroke-dashoffset="${f1(-27.5 * k)}"/>`).join('') +
`<circle cx="${dx}" cy="${dy}" r="21" fill="#03120d"/><circle cx="${dx}" cy="${dy}" r="17" fill="${BULBS[1]}"/>`;
}else{
const g = id('bh'),hl = id('bl');
s += `<defs><radialGradient id="${g}"><stop offset="0" stop-color="#ffe08a" stop-opacity=".8"/><stop offset="1" stop-color="#ffc93c" stop-opacity="0"/></radialGradient>` +
`<radialGradient id="${hl}" cx="36%" cy="32%" r="60%"><stop offset="0" stop-color="#fff" stop-opacity=".85"/><stop offset=".55" stop-color="#fff" stop-opacity="0"/></radialGradient></defs>`;
const all = D.bulbs.map((b,k) => [b[0],b[1],BULBS[k % BULBS.length]]);
s += '<g class="bw-halo">' + all.map(b => `<circle cx="${b[0]}" cy="${b[1]}" r="21" fill="${b[2]}" opacity=".15"/>`).join('') + '</g>';
const grp = odd => all.filter((b,k) => (k % 2 === 1) === odd).map(b => `<circle cx="${b[0]}" cy="${b[1]}" r="11.5" fill="${b[2]}" stroke="#03120d" stroke-width="1.5"/><circle cx="${b[0]}" cy="${b[1]}" r="11" fill="url(#${hl})"/>`).join('');
s += `<g class="tw-a">${grp(false)}</g><g class="tw-b">${grp(true)}</g>` +
`<circle cx="${dx}" cy="${dy}" r="46" fill="url(#${g})" opacity=".7"/><path d="${starPath(dx,dy + 1,25,10.5,5)}" fill="${BULBS[1]}" stroke="#03120d" stroke-width="1.5" stroke-linejoin="round"/><path d="${starPath(dx,dy + 1,12,5,5)}" fill="#fff6d6"/>`;
}
s += snow(D.snowA);
}else if (variant === 'B'){
const pt = id('cs');
s += `<defs><pattern id="${pt}" width="34" height="34" patternUnits="userSpaceOnUse" patternTransform="rotate(-45)"><rect width="34" height="34" fill="#fffaf0"/><rect width="34" height="13" fill="${RED}"/><rect y="20" width="34" height="4" fill="${RED}"/></pattern></defs>` +
`<path ${P} ${RJ} stroke="#03120d" stroke-opacity=".5" stroke-width="58" transform="translate(0 8)"/>` +
`<path ${P} ${RJ} stroke="${RED_DEEP}" stroke-width="56"/>` +
`<path ${P} ${RJ} stroke="url(#${pt})" stroke-width="47"/>` +
`<path ${P} ${RJ} stroke="#fff" stroke-opacity=".3" stroke-width="8" transform="translate(-8 -8)"/>`;
if (sm) s += `<circle cx="${dx}" cy="${dy}" r="24" fill="${RED}" stroke="${RED_DEEP}" stroke-width="5"/>`;
else s += snow(D.snowB) + holly(dx - 2,dy + 2,1.5,0) + santaHat(42,20,.92,-16);
}else{
const g = id('sc');
s += `<defs><linearGradient id="${g}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f0453f"/><stop offset="1" stop-color="#b81c28"/></linearGradient></defs>` +
`<path ${P} fill="#03120d" stroke="#03120d" stroke-opacity=".5" fill-opacity=".5" stroke-width="15" stroke-linejoin="round" transform="translate(0 8)"/>` +
`<path ${P} fill="#fffaf0" stroke="#fffaf0" stroke-width="${sm?15:12}" stroke-linejoin="round"/>` +
`<path ${P} fill="url(#${g})" stroke="${RED_DEEP}" stroke-width="1.5"/>`;
if (!sm) s += snow(D.script.snow) + holly(W - 40,204,1.25,20);
}
return s + '</svg>';
}
function logo(variant,cls){
return `<div class="logo${cls?' ' + cls:''}"><span class="l-top">The Price Is</span><span class="l-bright">${brightWord(variant)}</span><span class="l-avoya ad-sign" aria-label="After Dark"><span class="ad-a">After</span> <span class="ad-d">Da<span class="ad-f">r</span>k</span></span></div>`;
}
function mini(kind,variant){
return `<div class="${kind}"><span class="l-top">The Price Is</span><span class="l-bright">${brightWord(variant,'sm')}</span><span class="l-avoya ad-sign" aria-label="After Dark"><span class="ad-a">After</span> <span class="ad-d">Da<span class="ad-f">r</span>k</span></span></div>`;
}
const I = (inner,vb) => `<svg viewBox="${vb || '0 0 24 24'}" class="icon" aria-hidden="true">${inner}</svg>`;
const SK = 'fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"';
function starPath(cx,cy,R,r,n,rot){
let d = '';const a0 = (rot == null?-90:rot) * Math.PI / 180;
for (let k = 0;k < n * 2;k++){const rr = k % 2?r:R,a = a0 + k * Math.PI / n;d += (k?'L':'M') + f1(cx + rr * Math.cos(a)) + ' ' + f1(cy + rr * Math.sin(a));}
return d + 'Z';
}
const ICON ={
question:I(`<circle cx="12" cy="12" r="9.5" ${SK}/><path d="M9.3 9.4a2.8 2.8 0 1 1 3.9 2.6c-.8.4-1.2 1-1.2 1.9v.4" ${SK}/><circle cx="12" cy="17.3" r="1.3" fill="currentColor"/>`),
phone:I(`<rect x="6" y="2.5" width="12" height="19" rx="2.6" ${SK}/><path d="M10.5 18.2h3" ${SK}/>`),
check:I(`<path d="M5 12.5l4.2 4.2L19 7" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>`),
x:I(`<path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"/>`),
clock:I(`<circle cx="12" cy="12" r="9" ${SK}/><path d="M12 7v5.2l3.4 2.1" ${SK}/>`),
lock:I(`<rect x="5" y="10.5" width="14" height="10" rx="2.5" fill="currentColor"/><path d="M8 10.5V8a4 4 0 0 1 8 0v2.5" fill="none" stroke="currentColor" stroke-width="2.4"/>`),
target:I(`<circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" stroke-width="2.4"/><circle cx="12" cy="12" r="5" fill="none" stroke="currentColor" stroke-width="2.4"/><circle cx="12" cy="12" r="1.8" fill="currentColor"/>`),
up:I(`<path d="M12 20V5M5.5 11.5 12 5l6.5 6.5" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/>`),
bulb:I(`<path d="M12 2.8a6.3 6.3 0 0 0-3.7 11.4c.7.5 1.1 1.3 1.1 2.1v.5h5.2v-.5c0-.8.4-1.6 1.1-2.1A6.3 6.3 0 0 0 12 2.8Z" fill="currentColor"/><path d="M9.8 19.4h4.4M10.7 21.6h2.6" ${SK}/>`),
ticket:I(`<path d="M3 7.5A1.5 1.5 0 0 1 4.5 6h15A1.5 1.5 0 0 1 21 7.5v2.3a2.2 2.2 0 0 0 0 4.4v2.3a1.5 1.5 0 0 1-1.5 1.5h-15A1.5 1.5 0 0 1 3 16.5v-2.3a2.2 2.2 0 0 0 0-4.4Z" ${SK}/><path d="M14.5 6.5v11" fill="none" stroke="currentColor" stroke-width="1.8" stroke-dasharray="1.6 2.4" stroke-linecap="round"/>`),
mitten:I(`<path d="M8.3 16.8v-3.2L5.7 11a1.9 1.9 0 0 1 2.7-2.7l.9.9V7.3a4.4 4.4 0 0 1 8.8 0v9.5Z" fill="currentColor"/><rect x="7.3" y="18.3" width="11.8" height="3.4" rx="1.4" fill="currentColor"/>`),
snowflake:I(`<path d="M12 2.5v19M3.8 7.2l16.4 9.6M20.2 7.2 3.8 16.8M9.6 4.3 12 6.5l2.4-2.2M9.6 19.7 12 17.5l2.4 2.2M4 10.5l3.2-.8-.9-3.1M20 13.5l-3.2.8.9 3.1M4 13.5l3.2.8-.9 3.1M20 10.5l-3.2-.8.9-3.1" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>`),
santahat:I(`<path d="M5.2 15.2C5.6 9 9.4 4.2 14 4.4c3 .1 5 2.2 5.6 5.4l-2.2.8c-.5-2-1.6-3-2.9-2.9.2 2.3 1.3 4.8 3.3 7.5Z" fill="currentColor"/><circle cx="19.6" cy="11.8" r="2.3" fill="currentColor"/><rect x="2.8" y="16.3" width="17" height="4.4" rx="2.2" fill="currentColor"/>`),
elfhat:I(`<path d="M4.8 15.4C6.6 9.8 10.8 5.4 17.2 3.4c-1.8 2.9-2 5.9-.6 8.6.6 1.2 1.4 2.3 2.4 3.4Z" fill="currentColor"/><circle cx="18.6" cy="3.8" r="2" fill="currentColor"/><path d="M3 20.6l1.8-3.6h14.4L21 20.6l-3 -1.5-3 1.5-3-1.5-3 1.5-3-1.5Z" fill="currentColor"/>`),
cookie:I(`<circle cx="12" cy="6" r="3.7" fill="currentColor"/><path d="M4.2 10.4a1.9 1.9 0 0 1 1.9-1.9h11.8a1.9 1.9 0 0 1 0 3.8h-2.4v2.6l2.3 4.3a1.9 1.9 0 0 1-3.4 1.8L12 16.5 9.6 21a1.9 1.9 0 0 1-3.4-1.8l2.3-4.3v-2.6H6.1a1.9 1.9 0 0 1-1.9-1.9Z" fill="currentColor"/>`),
candycane:I(`<path d="M8.5 21V9.2a4.7 4.7 0 0 1 9.4 0V11" fill="none" stroke="currentColor" stroke-width="4.6" stroke-linecap="round" stroke-dasharray="3.4 1.7"/>`),
gift:I(`<rect x="3.5" y="8.5" width="17" height="4.2" rx="1" ${SK}/><path d="M5.2 12.7h13.6v7.2a1.3 1.3 0 0 1-1.3 1.3H6.5a1.3 1.3 0 0 1-1.3-1.3ZM12 8.5v12.7" ${SK}/><path d="M12 8.5C10.8 5 8.3 3.3 6.9 4.3S7 8.5 12 8.5ZM12 8.5c1.2-3.5 3.7-5.2 5.1-4.2S17 8.5 12 8.5Z" ${SK}/>`),
tree:I(`<path d="M12 2.2l4.3 5.6h-2.1l4 5.3h-2.3l4.3 5.7H3.8l4.3-5.7H5.8l4-5.3H7.7Z" fill="currentColor"/><rect x="10.4" y="19.4" width="3.2" height="3" rx=".6" fill="currentColor"/>`),
snowman:I(`<path fill-rule="evenodd" d="M9.3 3h5.4v3.2h1.5v1.5h-1.3a4.2 4.2 0 0 1-.6 4.3 5.8 5.8 0 1 1-4.6 0 4.2 4.2 0 0 1-.6-4.3H7.8V6.2h1.5ZM10.7 9a.8.8 0 1 0 0 1.6.8.8 0 0 0 0-1.6Zm2.6 0a.8.8 0 1 0 0 1.6.8.8 0 0 0 0-1.6ZM12 14.2a.9.9 0 1 0 0 1.8.9.9 0 0 0 0-1.8Zm0 3.2a.9.9 0 1 0 0 1.8.9.9 0 0 0 0-1.8Z" fill="currentColor"/>`),
reindeer:I(`<path d="M8.6 9.4C6.4 8.6 5 6.7 5 4.2M6.8 8.4 3.6 8M7.2 5.8 5.8 2.8M15.4 9.4c2.2-.8 3.6-2.7 3.6-5.2M17.2 8.4l3.2-.4M16.8 5.8l1.4-3" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"/><path fill-rule="evenodd" d="M12 8.8c2.6 0 4.4 1.7 4.4 4.3 0 1.6-.5 3-1.2 4.2a3.5 3.5 0 0 1-6.4 0c-.7-1.2-1.2-2.6-1.2-4.2 0-2.6 1.8-4.3 4.4-4.3Zm-1.8 3.4a.9.9 0 1 0 0 1.8.9.9 0 0 0 0-1.8Zm3.6 0a.9.9 0 1 0 0 1.8.9.9 0 0 0 0-1.8ZM12 16a1.7 1.4 0 1 0 0 2.8A1.7 1.4 0 0 0 12 16Z" fill="currentColor"/><path d="M7.8 11.2 5.2 10M16.2 11.2l2.6-1.2" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/>`),
stocking:I(`<rect x="7" y="2.6" width="9.6" height="4.4" rx="1.5" fill="currentColor"/><path d="M8 8.4h7.6v6.2l3.3 2.2a3 3 0 0 1 .8 4.1l-.1.2a3 3 0 0 1-4.2.8L9.5 18A3.4 3.4 0 0 1 8 15.2Z" fill="currentColor"/>`),
star:I(`<path fill="currentColor" d="${starPath(12,12.6,10.2,4.3,5)}"/>`),
mug:I(`<path d="M4.5 10h11v7.5a3 3 0 0 1-3 3h-5a3 3 0 0 1-3-3Z" fill="currentColor"/><path d="M15.5 11.8h1.7a2.6 2.6 0 0 1 0 5.2h-1.7" ${SK}/><path d="M7.5 7.3c-1-1.3 1-2 0-3.5M11.5 7.3c-1-1.3 1-2 0-3.5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>`),
ornament:I(`<path fill-rule="evenodd" d="M12 6a8 8 0 1 1 0 16 8 8 0 0 1 0-16Zm-3.1 3.5a1.8 1.8 0 1 0 0 3.6 1.8 1.8 0 0 0 0-3.6Z" fill="currentColor"/><rect x="9.8" y="3.3" width="4.4" height="3.3" rx=".8" fill="currentColor"/><circle cx="12" cy="2.1" r="1.15" fill="none" stroke="currentColor" stroke-width="1.3"/>`),
bell:I(`<path d="M12 4.2c-3.3 0-5.5 2.6-5.5 6v3.4c0 .9-.4 1.8-1 2.5l-1.1 1.4h15.2l-1.1-1.4c-.6-.7-1-1.6-1-2.5v-3.4c0-3.4-2.2-6-5.5-6Z" fill="currentColor"/><path d="M9.8 19.1a2.2 2.2 0 0 0 4.4 0Z" fill="currentColor"/><path d="M12 4.2 9.3 2.3v3.6Zm0 0 2.7-1.9v3.6Z" fill="currentColor"/>`),
wreath:I(`<circle cx="12" cy="10.6" r="6.6" fill="none" stroke="currentColor" stroke-width="3.8"/><path d="M12 17.4 7.7 15v4.8Zm0 0 4.3-2.4v4.8Z" fill="currentColor"/><path d="M11.2 18 9.6 22.2M12.8 18l1.6 4.2" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/>`),
sled:I(`<rect x="3.6" y="8.6" width="13.6" height="3.4" rx="1.2" fill="currentColor"/><path d="M6.8 12v4.2M14 12v4.2" fill="none" stroke="currentColor" stroke-width="2.2"/><path d="M2.6 17h15.2a3.4 3.4 0 0 0 3.4-3.4V11" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round"/>`),
skate:I(`<path d="M5.6 2.8h6.6v7.4c0 .7.5 1.4 1.2 1.6l4 1.1c1.5.4 2.5 1.7 2.5 3.2V17H5.6Z" fill="currentColor"/><path d="M8.4 17v3M16.4 17v3" fill="none" stroke="currentColor" stroke-width="2"/><path d="M3.8 20.4h14.4c1.6 0 2.8-.9 3.2-2.3" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>`),
penguin:I(`<path fill-rule="evenodd" d="M12 1.8c3.7 0 6 3 6 7.4v6.6c0 3.4-2.7 6.2-6 6.2s-6-2.8-6-6.2V9.2c0-4.4 2.3-7.4 6-7.4Zm0 6.6c-1.9 0-3.4 1.7-3.4 4.4v3.1c0 2.1 1.5 3.6 3.4 3.6s3.4-1.5 3.4-3.6v-3.1c0-2.7-1.5-4.4-3.4-4.4ZM10.2 4.6a.9.9 0 1 0 0 1.8.9.9 0 0 0 0-1.8Zm3.6 0a.9.9 0 1 0 0 1.8.9.9 0 0 0 0-1.8Z" fill="currentColor"/><path d="M10.8 7.1h2.4L12 8.9Z" fill="currentColor"/>`),
holly:I(`<path d="M10.9 12.2C9.5 8 5.6 5.6 2 6.7c1 1.2.8 2.7.2 4 1.6.2 2.7 1.1 3.2 2.6 1.6-1 3.4-1.3 5.5-1.1Z" fill="currentColor"/><path d="M13.1 12.2c1.4-4.2 5.3-6.6 8.9-5.5-1 1.2-.8 2.7-.2 4-1.6.2-2.7 1.1-3.2 2.6-1.6-1-3.4-1.3-5.5-1.1Z" fill="currentColor"/><circle cx="12" cy="15.4" r="2.3" fill="currentColor"/><circle cx="8.9" cy="18.9" r="2.2" fill="currentColor"/><circle cx="15.1" cy="18.9" r="2.2" fill="currentColor"/>`),
candle:I(`<rect x="8.6" y="10.2" width="6.8" height="10.2" rx="1.2" fill="currentColor"/><path d="M12 1.8c2 2.1 3 3.8 3 5.3a3 3 0 0 1-6 0c0-1.5 1-3.2 3-5.3Z" fill="currentColor"/><path d="M5.4 21.6h13.2" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/>`),
house:I(`<path d="M12 2.4 1.6 11.1l1.5 1.8L12 5.5l8.9 7.4 1.5-1.8Z" fill="currentColor"/><path fill-rule="evenodd" d="M4.6 12.4 12 6.6l7.4 5.8v8.8H4.6Zm5.8 3.2h3.2v5.6h-3.2ZM6.6 13.8h2.3v2.3H6.6Zm8.5 0h2.3v2.3h-2.3Z" fill="currentColor"/>`),
globe:I(`<circle cx="12" cy="9.6" r="7.3" fill="none" stroke="currentColor" stroke-width="2"/><path d="M12 4.8l3 4.3h-1.5l2 3.1H8.5l2-3.1H9Z" fill="currentColor"/><circle cx="8.2" cy="7.4" r=".9" fill="currentColor"/><circle cx="15.9" cy="6.6" r=".9" fill="currentColor"/><path d="M6 16.2h12l1.4 5.2H4.6Z" fill="currentColor"/>`),
train:I(`<path fill-rule="evenodd" d="M2.6 15.6V8.4h8.2V5.2h3.6v3.2h1.8V6h2.4v2.4h1.6c.6 0 1.2.5 1.2 1.1v6.1ZM5 10.4h3.6v3H5Z" fill="currentColor"/><circle cx="6" cy="18.4" r="2.2" fill="currentColor"/><circle cx="11.6" cy="18.4" r="2.2" fill="currentColor"/><circle cx="17.2" cy="18.4" r="2.2" fill="currentColor"/>`),
minus:I(`<path d="M6 12h12" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"/>`)
};
const JOIN_ICONS = ['santahat','elfhat','cookie','candycane','gift','tree','snowman','reindeer','stocking','star','mug','snowflake','mitten','ornament','bell','wreath','sled','skate','penguin','holly','candle','house','globe','train'];
const MY_HUES = ['#ff5d50','#ffb81f','#2fd67b','#ff8a2a'];
const MY_DIM = ['#8a2e28','#8a6410','#1a7a47','#8a4a16'];
function myBulb(kind,state,big,hue){
const c = MY_HUES[(hue || 0) % MY_HUES.length],cd = MY_DIM[(hue || 0) % MY_DIM.length],cy = 16,R = big?7.4:6.2;
const full = state === 'lv2' || state === 'lv3' || state === 'bull';
const glass = state === 'bull'?'#fffdf2':full?c:state === 'right'?'#ffe08a':state === 'now'?'#1a0620':'#290d32';
const edge = state === 'now'?'#ffffff':state === 'bull' || state === 'right'?'#ffffff':full?'#0e0312':state === 'wrong' || state === 'none'?'#b78fc4':state === 'todo'?'#844f95':state === 'lv0'?cd:c;
const sw = state === 'now'?2.2:full?1:state === 'lv1'?2:1.5;
const halo ={lv2:4,lv3:8.5,bull:11,right:9}[state];
let s = `<svg class="mb mb-${kind} mb-${state}${big?' mb-big':''}" viewBox="0 0 24 30" aria-hidden="true">`;
if (halo){const g = id('mg');const hc = state === 'right'?'#ffc93c':state === 'bull'?'#ffe08a':c;s += `<defs><radialGradient id="${g}"><stop offset="0" stop-color="${hc}" stop-opacity=".8"/><stop offset="1" stop-color="${hc}" stop-opacity="0"/></radialGradient></defs><circle cx="12" cy="${cy}" r="${halo + 4.5}" fill="url(#${g})"/>`;}
s += `<path d="M12 0v4" stroke="#2f7d60" stroke-width="1.5"/><rect x="9" y="3.5" width="6" height="4.2" rx="1.2" fill="#b9914a"/>`;
if (kind === 'movie') s += `<path d="${starPath(12,cy + .6,8.6,4.2,5)}" fill="${glass}" stroke="${edge}" stroke-width="${sw}" stroke-linejoin="round"/>`;
else s += `<circle cx="12" cy="${cy}" r="${R}" fill="${glass}" stroke="${edge}" stroke-width="${sw}"/>`;
if (state === 'lv0') s += `<circle cx="12" cy="${cy}" r="1.7" fill="${c}"/>`;
if (state === 'lv1') s += `<circle cx="12" cy="${cy}" r="3.7" fill="${c}"/>`;
if (state === 'lv3') s += `<circle cx="12" cy="${cy}" r="${f1(R * .56)}" fill="#fffdf2"/>`;
if (state === 'bull') s += `<path d="M12 5v2.6M12 24.4V27M1.5 16h2.6M19.9 16h2.6M4.6 8.6l1.9 1.9M17.5 21.5l1.9 1.9M19.4 8.6l-1.9 1.9M6.5 21.5l-1.9 1.9" stroke="#fffdf2" stroke-width="1.6" stroke-linecap="round"/><path d="${starPath(12,cy + .3,4.2,1.8,5)}" fill="#c8202c"/>`;
if (state === 'right') s += `<path d="M8.7 16.6l2.3 2.3 4.3-4.6" fill="none" stroke="#0c2a20" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>`;
if (state === 'wrong') s += `<path d="M9.7 14.2l4.6 4.6M14.3 14.2l-4.6 4.6" stroke="#cfe6da" stroke-width="1.7" stroke-linecap="round"/>`;
if (state === 'none') s += `<path d="M9.2 16h5.6" stroke="#cfe6da" stroke-width="1.7" stroke-linecap="round"/>`;
return s + '</svg>';
}
const MOVIE_AT = (typeof ITEMS!== 'undefined'?ITEMS:[]).map((it,k) => it && it.kind === 'movie'?k + 1:0).filter(Boolean);
function myString(states,cls){
const cells = states.map((st,k) => `<i>${myBulb(MOVIE_AT.includes(k + 1)?'movie':'price',st,k === 14,k)}</i>`).join('');
return `<div class="mystring${cls?' ' + cls:''}" role="img" aria-label="Your string of lights">${cells}</div>`;
}
function countdown(total,left,cls){
let s = `<div class="cdl${cls?' ' + cls:''}" role="img" aria-label="${left} of ${total} lights left">`;
for (let k = 0;k < total;k++) s += `<i class="${k < left?'on':'off'}" style="--c:${BULBS[k % BULBS.length]}"></i>`;
return s + '</div>';
}
function garland(w,h,spans,per,opts ={}){
const drop = opts.drop || h * .4,top = 8,seg = w / spans;
const bulbPaint = id('glass'),halo = id('bloom');
let branch = '',needles = '',bulbs = '',knots = '';
for (let span = 0;span < spans;span++){
const x0 = span * seg;
const heightAt = t => top + 4 * drop * t * (1 - t);
branch += `M${f1(x0)} ${top}q${f1(seg/2)} ${f1(2*drop)} ${f1(seg)} 0`;
const n = Math.ceil(seg / 8);
for (let j = 0;j < n;j++){
const t = j / n,x = f1(x0 + t * seg),y = f1(heightAt(t));
const tilt = f1(Math.atan(4 * drop * (1 - 2*t)/seg)*180/Math.PI);
const flip = j % 2?1:-1;
needles += `<g transform="translate(${x} ${y}) rotate(${tilt}) scale(${flip} 1)"><path d="M-10 0q9 -1 21 -9M-7 1q8 1 16 -5M-4 2q6 2 17 -1" fill="none" stroke="${j%3?'#623770':'#795485'}" stroke-width="1.65"/><path d="M-8 1q10 0 17 8M-6 1q8 2 11 8" fill="none" stroke="#164930" stroke-width="2"/></g>`;
}
for (let j=0;j<per;j++){
const k=span*per+j,t=(j+.5)/per,x=f1(x0+t*seg),y=f1(heightAt(t)+3);
bulbs += `<g class="sb" transform="translate(${x} ${y}) rotate(${(k%5-2)*5})" style="--i:${k};--c:${BULBS[k%BULBS.length]}"><circle class="sb-h" cy="10" r="14" style="fill:url(#${halo})"/><path d="M-3 2h6c1 5 4.6 8.3 2.4 13C4 18 1.2 20 0 21c-1.3-1-4.3-3-5.5-6C-7.1 10.5-4 7-3 2Z" class="sb-g"/><path d="M-3 2h6c1 5 4.6 8.3 2.4 13C4 18 1.2 20 0 21c-1.3-1-4.3-3-5.5-6C-7.1 10.5-4 7-3 2Z" fill="url(#${bulbPaint})"/><path d="M-2.5 8q-2 4 -1 6" fill="none" stroke="#fff7d6" stroke-width="1.35" stroke-linecap="round"/><rect x="-3.8" y="-2" width="7.6" height="6.8" rx="1.4" fill="#887449"/><path d="M-3 -.5h6m-6 2h6" stroke="#d7b97a" stroke-width=".9"/></g>`;
}
if (!opts.nobows && span) knots += bow(x0,top+2,.43);
}
return `<svg class="garland${opts.cls?' '+opts.cls:''}" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" aria-hidden="true"><defs><radialGradient id="${halo}"><stop stop-color="#ffde8c" stop-opacity=".7"/><stop offset="1" stop-color="#ffd068" stop-opacity="0"/></radialGradient><linearGradient id="${bulbPaint}" x2="100%" y2="30%"><stop stop-color="#012319" stop-opacity=".54"/><stop offset=".38" stop-color="#fff9df" stop-opacity=".25"/><stop offset=".62" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#201b11" stop-opacity=".5"/></linearGradient></defs><path d="${branch}" fill="none" stroke="#0e3528" stroke-width="9"/>${needles}${bulbs}${knots}</svg>`;
}
function bow(x,y,s,col){
const c = col || RED;
return `<g transform="translate(${f1(x)} ${f1(y)}) scale(${s || 1})" fill="${c}" stroke-linejoin="round">
      <path d="M-4 1C-12 11 -19 20 -38 23L-28 25L-30 34Q-9 29 3 6ZM3 0C10 11 19 15 31 15L28 24L35 30Q12 28 -1 7Z"/>
      <path d="M-4 1C-12 11 -19 20 -38 23L-28 25L-30 34Q-9 29 3 6ZM3 0C10 11 19 15 31 15L28 24L35 30Q12 28 -1 7Z" fill="url(#gift-satin)"/>
      <path d="M2 1C-17 -6 -32 -31 -48 -26C-60 -22 -58 -6 -48 0Q-33 10 -2 6ZM-1 4C14 -9 34 -31 49 -24C60 -19 57 -6 49 0C38 8 17 11 2 7Z"/>
      <path d="M2 1C-17 -6 -32 -31 -48 -26C-60 -22 -58 -6 -48 0Q-33 10 -2 6ZM-1 4C14 -9 34 -31 49 -24C60 -19 57 -6 49 0C38 8 17 11 2 7Z" fill="url(#gift-satin)"/>
      <path d="M-52 -19C-48 -26 -38 -19 -28 -9Q-45 -16 -51 -8Q-56 -11 -52 -19ZM52 -18Q47 -26 29 -9Q44 -15 51 -8Q55 -11 52 -18Z" fill="#391c20" opacity=".65"/>
      <path d="M-48 -25Q-37 -28 -18 -10M11 -5Q33 -25 45 -25M-35 24Q-19 23 -10 13M10 13Q18 21 28 21" fill="none" stroke="#ffe7a1" stroke-width="1.5" opacity=".88"/>
      <path d="M-9 -6Q-2 -10 7 -7L9 5Q1 11 -7 7Z"/><path d="M-9 -6Q-2 -10 7 -7L9 5Q1 11 -7 7Z" fill="url(#gift-satin)"/>
      <path d="M-5 -5Q0 -7 5 -5M-5 -3L-3 5" fill="none" stroke="#fff0b9" stroke-width="1.6" opacity=".7"/></g>`;
}
function awning(w,h,n){
const sw = w / n,hem = h * .61,deep = h * .23,cloth = id('cloth'),snow = id('frost');
let fabric = '',stitches = '';
for (let k=0;k<n;k++){
const x=f1(k*sw),end=f1((k+1)*sw),mid=f1(x+sw/2);
const shape=`M${x} 1H${end}V${f1(hem)}Q${end} ${f1(hem+deep)} ${mid} ${f1(hem+deep)}T${x} ${f1(hem)}Z`;
fabric+=`<path d="${shape}" fill="${k%2?'#f0d9af':'#a12d3b'}"/><path d="${shape}" fill="url(#${cloth})"/>`;
stitches+=`<path d="M${f1(x+2.5)} ${f1(hem-1)}Q${f1(x+3)} ${f1(hem+deep-3)} ${mid} ${f1(hem+deep-3)}T${f1(end-2.5)} ${f1(hem-1)}" fill="none" stroke="${k%2?'#947646':'#f3bd8b'}" stroke-dasharray="2 2" stroke-width="1"/>`;
}
let drift='M-5 1';const rnd=seeded(w+n);
for(let x=-5;x<w+5;){const len=Math.min(w+5-x,22+rnd()*40);drift+=`q${f1(len*.52)} ${f1(-4-rnd()*8)} ${f1(len)} 0`;x+=len;}
return `<svg class="awning" viewBox="-7 -12 ${w+14} ${h+10}" preserveAspectRatio="none" aria-hidden="true"><defs><linearGradient id="${cloth}"><stop stop-color="#542126" stop-opacity=".36"/><stop offset=".25" stop-color="#fff7dc" stop-opacity=".09"/><stop offset=".6" stop-color="#fff8d6" stop-opacity=".22"/><stop offset="1" stop-color="#511f25" stop-opacity=".28"/></linearGradient><linearGradient id="${snow}" x2="0" y2="1"><stop stop-color="#fffffa"/><stop offset=".65" stop-color="#f9f9ed"/><stop offset="1" stop-color="#bdd2c4"/></linearGradient></defs>${fabric}${stitches}<path d="M0 10h${w}" stroke="#44201e" opacity=".28" stroke-width="5"/><path d="${drift}v5q-${f1(w*.5)} 7 -${w+10} 1Z" fill="url(#${snow})"/></svg>`;
}
function snowTile(seed,n,rmin,rmax,w,h){
const rnd = seeded(seed);let c = '';
for (let k = 0;k < n;k++) c += `<circle cx='${f1(rnd() * w)}' cy='${f1(rnd() * h)}' r='${f1(rmin + rnd() * (rmax - rmin))}' opacity='${f1(.4 + rnd() * .5)}'/>`;
return `url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='${w}' height='${h}'><g fill='white'>${c}</g></svg>")`;
}
function sky(cls){
return `<div class="sky${cls?' ' + cls:''}" aria-hidden="true"><div class="stars"></div><div class="snow s1"></div><div class="snow s2"></div><div class="snow s3"></div></div>`;
}
function flake(size,cls,style){
return `<svg class="flake${cls?' ' + cls:''}" style="width:${size}px;height:${size}px;${style || ''}" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2v20M3.3 7l17.4 10M20.7 7 3.3 17M9.5 3.8 12 6l2.5-2.2M9.5 20.2 12 18l2.5 2.2" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
}
function glint(size,cls,style){
return `<svg class="glint${cls?' ' + cls:''}" style="width:${size}px;height:${size}px;${style || ''}" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 1c.9 6.2 3.8 9.1 11 11-7.2 1.9-10.1 4.8-11 11-.9-6.2-3.8-9.1-11-11 7.2-1.9 10.1-4.8 11-11Z" fill="currentColor"/></svg>`;
}
function bauble(size,cls,style,col){
return `<svg class="bauble${cls?' ' + cls:''}" style="width:${size}px;height:${size}px;${style || ''}" viewBox="0 0 24 24" aria-hidden="true"><rect x="9.5" y="1.5" width="5" height="4" rx="1" fill="#b9914a"/><circle cx="12" cy="14" r="8.5" fill="${col || RED}" stroke="${PINE}" stroke-width="1.2"/><path d="M4 12.5q8 4 16 0" fill="none" stroke="#fff" stroke-opacity=".8" stroke-width="1.6"/><circle cx="9" cy="10.5" r="1.7" fill="#fff" opacity=".7"/></svg>`;
}
function cane(size,cls,style){
return `<svg class="cane${cls?' ' + cls:''}" style="width:${size}px;height:${size}px;${style || ''}" viewBox="0 0 24 24" aria-hidden="true"><path d="M8.5 21V9.2a4.7 4.7 0 0 1 9.4 0V11" fill="none" stroke="${RED_DEEP}" stroke-width="6" stroke-linecap="round"/><path d="M8.5 21V9.2a4.7 4.7 0 0 1 9.4 0V11" fill="none" stroke="#fff" stroke-width="4.2" stroke-linecap="round"/><path d="M8.5 21V9.2a4.7 4.7 0 0 1 9.4 0V11" fill="none" stroke="${RED}" stroke-width="4.2" stroke-dasharray="3 3.4"/></svg>`;
}
root.ART ={id,f1,seeded,BULBS,RED,RED_DEEP,PINE,BRIGHT:D,brightWord,logo,mini,holly,santaHat,bow,ICON,JOIN_ICONS,I,SK,starPath,myBulb,myString,MY_HUES,MOVIE_AT,countdown,garland,awning,snowTile,sky,flake,glint,bauble,cane};
})(__R);
(function (root){
'use strict';
const A = root.ART,f1 = A.f1,star = A.starPath,RED = A.RED,RED_DEEP = A.RED_DEEP;
const O = '#220c2a';
const S = `stroke="${O}" stroke-linejoin="round" stroke-linecap="round"`;
const SKIN = '#e9b48d',SKIN_2 = '#b8784e';
function santaInner(wave){
const uid = A.id('claus');
const paint = name => `url(#${uid}-${name})`;
return `<defs>
      <linearGradient id="${uid}-velvet" x1="0" x2=".9" y2="1" gradientUnits="objectBoundingBox"><stop stop-color="#fa7663"/><stop offset=".27" stop-color="#ce4247"/><stop offset=".64" stop-color="#a52636"/><stop offset="1" stop-color="#641b2c"/></linearGradient>
      <linearGradient id="${uid}-fur" x2=".7" y2="1"><stop stop-color="#fff9df"/><stop offset=".45" stop-color="#f5e8c8"/><stop offset=".75" stop-color="#dccfb6"/><stop offset="1" stop-color="#a7b6ad"/></linearGradient>
      <radialGradient id="${uid}-skin" cx="42%" cy="33%" r="76%"><stop stop-color="#ffdfb2"/><stop offset=".57" stop-color="#f4b286"/><stop offset="1" stop-color="#ce7966"/></radialGradient>
      <radialGradient id="${uid}-cheek"><stop stop-color="#e98976"/><stop offset="1" stop-color="#ed9d7d" stop-opacity="0"/></radialGradient>
      <linearGradient id="${uid}-boot" x2=".3" y2="1"><stop stop-color="#71524d"/><stop offset=".5" stop-color="#413a38"/><stop offset="1" stop-color="#252a2a"/></linearGradient>
      <linearGradient id="${uid}-brass" x2=".6" y2="1"><stop stop-color="#fff2b0"/><stop offset=".55" stop-color="#e0ad5d"/><stop offset="1" stop-color="#946c42"/></linearGradient>
      <linearGradient id="${uid}-lens" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#0b0912"/><stop offset=".6" stop-color="#22162f"/><stop offset="1" stop-color="#3a2050"/></linearGradient>
    </defs>
    <g stroke-linecap="round" stroke-linejoin="round">
      <ellipse cx="118" cy="256" rx="78" ry="6" fill="#102f28" opacity=".23"/>
      <g stroke="#322c30" stroke-width="2.3" fill="${paint('boot')}">
        <path d="M72 217l39 3-4 30c-2 7-12 8-29 8l-22-1c-10-1-12-6-7-10 5-5 17-5 21-10z"/>
        <path d="M125 220l35-4 6 21c5 5 18 6 23 12 4 6-1 8-11 9l-37-1c-8-1-12-4-13-10z"/>
      </g>
      <g fill="none" stroke="#bf9980" stroke-width="1.6" opacity=".75"><path d="M52 249q10-4 17-4m-19 8q23 3 52 0M168 244q10 0 15 6m-49 3q20 3 50 0"/></g>
      <path fill="${paint('velvet')}" stroke="#66323b" stroke-width="2" d="M88 107c-15 4-24 17-28 39-6 34-14 54-15 73 12 16 50 21 79 17 27-2 46-8 55-19-3-16-7-33-10-55-4-29-8-43-28-51z"/>
      <path fill="#721f37" opacity=".52" d="M77 158c-1 19-4 33-10 47 8-8 17-20 19-31l-3 40 14-14 1-32zm64-27c2 26 11 45 24 59l-7-28z"/>
      <path fill="${paint('fur')}" stroke="#a6997c" stroke-width="1.2" d="M109 127l12-1 7 97-14 6c0-36-3-70-5-102z"/>
      <path fill="${paint('fur')}" stroke="#9c8877" stroke-width="1.4" d="M45 213c29 11 93 12 132-3l4 10-5 2-2 4-5-1c-14 10-40 14-63 14l-4-2-5 2c-19 0-42-4-54-12l1-3-3-2z"/>
      <path fill="none" stroke="#e6b767" stroke-width="1.4" d="M48 206q61 21 126-4m-125 0 4 2m4 1 4 2m5 1 4 1m5 1 4 1m5 0 4 1m6 0 4 1m38-2 4-1m6-1 4-1m5-1 4-1m4-1 4-1"/>
      <path fill="${paint('boot')}" stroke="#473331" stroke-width="1.8" d="M56 168c33 10 77 9 113-3l2 12c-33 15-87 17-118 4z"/>
      <path fill="${paint('brass')}" stroke="#805334" stroke-width="1.3" fill-rule="evenodd" d="M103 174l24-1 2 15-25 1z m5 4 .5 7 16-.6-.9-7z"/>
      <path d="M121 181l8-.5" stroke="#f2d68a" stroke-width="2"/>
      <path d="M75 114c-16-1-31 12-37 31-4 11-1 20 7 27l21-10c-1-5 7-19 17-25z" fill="${paint('velvet')}" stroke="#76313b" stroke-width="1.8"/>
      <path d="M40 164q10-12 22-13l8 10-1 5q-15 3-21 12l-6-2z" fill="${paint('fur')}" stroke="#ae9580" stroke-width="1.5"/>
      <path d="M53 167c6-7 13-10 17-12 4-1 6 1 4 5l-3 4c3-2 6-2 7 1 1 8-9 20-17 20-8 0-14-8-8-18z" fill="#824338" stroke="#643635" stroke-width="1.6"/>
      ${wave?`<g class="claus-wave">
        <path d="M150 113c10-5 19 1 26 9 6-5 10-16 14-26l18 9c-4 21-10 43-27 48-15 4-27-9-34-21z" fill="${paint('velvet')}" stroke="#71313c" stroke-width="2.1"/>
        <path d="M168 133q15 9 25-12m-19 10q2-6 2-9" fill="none" stroke="#953041" stroke-width="3"/>
        <g class="claus-hand">
          <path d="M190 99c-8-6-12-15-13-20-1-5 4-8 8-5l5 4c-1-8-3-18 1-22 6-6 15-3 20 5 7 12 6 26-4 40z" fill="#ad5240" stroke="#673739" stroke-width="2"/>
          <path d="M193 59q7-5 13 7m-17 15 3 7" fill="none" stroke="#e49a72" stroke-width="2.5"/>
          <path d="M185 91q14-1 27 9l-2 11-4 1-2 3c-7-6-14-9-23-9l1-4-2-3z" fill="${paint('fur')}" stroke="#af9680" stroke-width="1.5"/>
        </g></g>`:''}
      <g class="claus-head">
        <path d="M68 72c-13 6-16 22-9 31l-6-1c1 10 9 16 18 18l80-4c17-8 22-23 13-36l3 1c-2-13-11-19-25-20z" fill="${paint('fur')}" stroke="#958b7a" stroke-width="1.4"/>
        <path d="M77 64c11-14 43-18 63-6 16 9 20 25 14 40-7 14-24 24-45 22-24-2-42-14-43-30-1-10 3-20 11-26z" fill="${paint('skin')}"/>
        <ellipse cx="85" cy="95" rx="15" ry="12" fill="${paint('cheek')}"/><ellipse cx="142" cy="91" rx="13" ry="11" fill="${paint('cheek')}"/>
        <g fill="#fbf0d3" stroke="#ab937f" stroke-width=".7"><path d="M80 81c6-11 14-14 22-9l2 5c-6-2-10-1-13 1l-8 5 1-4z"/><path d="M126 71c8-7 18-4 23 4l-4-1 2 3c-8-4-12-5-19-2z"/></g>
        <g stroke="#5c4941" stroke-width="1.4" fill="none"><path d="M86 86q7-8 15-5m25-3q8-6 14 0"/></g>
        <g class="claus-eyes" fill="#343a35"><ellipse cx="96" cy="85" rx="3" ry="3.8"/><ellipse cx="135" cy="80.5" rx="2.8" ry="3.7"/><g fill="#fff9e7"><circle cx="96.7" cy="83.8" r=".9"/><circle cx="135.6" cy="79.2" r=".9"/></g></g>
        <g fill="none" stroke="#826249" stroke-width="1.35"><path d="M71 85l12 5m27 0q5-6 12-2m24-4 9-6"/><ellipse cx="96.5" cy="91" rx="13" ry="9" transform="rotate(-7 96.5 91)"/><ellipse cx="134" cy="86.5" rx="12" ry="8.5" transform="rotate(-7 134 86.5)"/></g>
        <g fill="none" stroke="#fff0bf" stroke-width="1.5"><path d="M87 87q5-5 11-4m25 2q3-6 10-6"/></g>
        <path d="M68 91c-7 17-4 28 4 36l-1-6c5 15 11 21 21 24l-3-7c7 14 22 22 35 22l-5-5c16 2 28-8 33-17l-4 2c11-10 14-22 12-31l-3 4c4-10 2-17-2-22-9 14-25 18-42 19-10-1-20-9-27-16l1 7c-8-1-14-4-19-10z" fill="${paint('fur')}" stroke="#aa9d86" stroke-width="1.2"/>
        <path d="M73 108c1 10 5 15 11 19m7 1c2 8 12 17 18 18m2-10c2 6 8 10 14 11m17-24c-1 7-6 14-11 17m22-35c0 7-3 12-6 16" fill="none" stroke="#c6bca6" stroke-width="1.6"/>
        <path d="M106 111q11 2 22-5c-3 8-7 12-13 12-3 0-7-3-9-7z" fill="#7d433c"/><path d="M111 115q6-4 11-3-6 7-11 3z" fill="#d98173"/>
        <path d="M115 100c-9-6-16-3-22 3-5 6-11 7-16 4 5 10 16 11 24 7 9-4 12-8 15-10 8 8 18 9 27 3 4-2 7-6 7-10-4 4-8 6-14 3-8-4-12-6-21 0z" fill="#fff5d9" stroke="#bbab91" stroke-width="1.1"/>
        <path d="M106 96c0-6 4-10 10-10 6 0 10 4 10 8 0 6-5 8-11 8-4 0-8-2-9-6z" fill="#e49a81"/><path d="M110 91q4-3 8-2" fill="none" stroke="#f8c8a0" stroke-width="2"/>
        <g class="claus-shades" transform="translate(115.5 85.2) rotate(-6.6)">
          <path d="M-35 -6 L-46 -9 M35 -6 L44 -9" stroke="#121014" stroke-width="2.6" fill="none"/>
          <rect x="-35" y="-8.5" width="30.5" height="19.5" rx="6" fill="url(#${uid}-lens)" stroke="#121014" stroke-width="2.6"/>
          <rect x="4.5" y="-8.5" width="30.5" height="19.5" rx="6" fill="url(#${uid}-lens)" stroke="#121014" stroke-width="2.6"/>
          <path d="M-4.5 -4.5 Q0 -8.5 4.5 -4.5" stroke="#121014" stroke-width="2.8" fill="none"/>
          <path d="M-31 5 L-24 -6 L-20 -6 L-27 5 Z M8.5 5 L15.5 -6 L19.5 -6 L12.5 5 Z" fill="#fff" opacity=".28" stroke="none"/>
          <ellipse cx="-12" cy="6" rx="4.5" ry="1.6" fill="#ff4fbf" opacity=".55" stroke="none"/><ellipse cx="27" cy="6" rx="4" ry="1.4" fill="#ff4fbf" opacity=".5" stroke="none"/>
          <ellipse cx="-17" cy="8.2" rx="2.6" ry=".9" fill="#5fe6ff" opacity=".5" stroke="none"/>
        </g>
        <path d="M63 69c-1-16 8-36 25-49 11-9 32-13 48-8 11 4 19 15 32 19 10 4 17 14 14 26-3 9-8 15-14 21l-12-8c5-13-4-18-15-18-14-1-44 5-78 17z" fill="${paint('velvet')}" stroke="#74313c" stroke-width="2"/>
        <path d="M79 47q11-25 37-27m-11 29q17-20 39-18" fill="none" stroke="#f67d68" stroke-width="2" opacity=".7"/>
        <path d="M146 39q22 1 27 11c3 8-1 15-7 21 1-13-8-19-20-19z" fill="#822238"/>
        <path d="M60 65c27-15 56-21 87-17l4 3 4 0c5 3 7 11 5 16-24-3-63 2-91 18l-5-1-3 2c-5-4-7-13-5-18z" fill="${paint('fur')}" stroke="#a99a82" stroke-width="1.5"/>
        <path d="M62 69c24-11 57-18 84-17m-78 25 4-4m8 1 4-5m56-15 3 3" fill="none" stroke="#fff8dc" stroke-width="2.4"/>
        <path d="M163 67l4-5 4 1 5-2 3 3 5 0 1 4 4 3-2 4 1 5-4 2-3 5-4-1-4 2-3-3-5-1v-4l-3-3 2-4z" fill="${paint('fur')}" stroke="#a89b82" stroke-width="1.2"/>
        <g transform="translate(74 57) rotate(-13)"><path d="M0 3q-10-10-9-15l6 2 2-4q6 6 5 14M4 1q4-13 14-13l-1 5 5 2Q14 4 4 3" fill="#406c4f" stroke="#2c533e" stroke-width="1"/><g fill="#ad3c39"><circle cx="1" cy="2" r="3.3"/><circle cx="6" cy="3" r="2.8"/></g><circle cx="0" cy="1" r=".8" fill="#ffd79a"/></g>
      </g>
    </g>`;
}
function santa(opts){
opts = opts ||{};
return `<svg class="santa${opts.cls?' ' + opts.cls:''}" style="${opts.style || ''}" viewBox="26 3 201 263" role="img" aria-label="Santa">${santaInner(!!opts.wave)}</svg>`;
}
function santaFace(cls,style){
const c = A.id('sf');
return `<svg class="santa-face${cls?' ' + cls:''}" style="${style || ''}" viewBox="0 0 240 240" role="img" aria-label="Santa"><defs><clipPath id="${c}"><circle cx="120" cy="120" r="108"/></clipPath></defs>` +
`<circle cx="120" cy="120" r="116" fill="#b68d53"/><circle cx="120" cy="120" r="111" fill="#234a40"/><g clip-path="url(#${c})"><g transform="translate(-43 4) scale(1.4)">${santaInner(false)}</g></g>` +
`<circle cx="120" cy="120" r="110" fill="none" stroke="#fae0a0" stroke-width="2"/><circle cx="120" cy="120" r="113" fill="none" stroke="#fce0a5" stroke-width="1.7" stroke-dasharray="1.4 4"/></svg>`;
}
const ELF = `<svg viewBox="0 0 120 120" role="img" aria-label="An elf"><g ${S} stroke-width="3">` +
`<path d="M20 124C22 102 40 94 60 94C80 94 98 102 100 124Z" fill="#1f8a4c"/><path d="M40 97L50 110L60 99L70 110L80 97" fill="none" stroke="${RED}" stroke-width="6"/>` +
`<path d="M34 64L15 52L31 82Z" fill="${SKIN_2}"/><path d="M86 64L105 52L89 82Z" fill="${SKIN_2}"/>` +
`<circle cx="60" cy="68" r="28" fill="${SKIN_2}"/>` +
`<path d="M30 54C36 26 60 8 94 6C84 20 82 34 90 52Z" fill="#1f8a4c"/><path d="M27 52Q59 40 91 49L93 60Q59 51 29 63Z" fill="${RED}"/><circle cx="95" cy="8" r="7" fill="#ffc93c"/></g>` +
`<g fill="${O}"><circle cx="50" cy="72" r="3.6"/><circle cx="70" cy="72" r="3.6"/></g><path d="M50 82Q60 91 70 82" fill="none" stroke="${O}" stroke-width="3" stroke-linecap="round"/>` +
`<g fill="#e0705e" opacity=".55"><circle cx="43" cy="80" r="5"/><circle cx="77" cy="80" r="5"/></g></svg>`;
const MITTEN = `<svg viewBox="0 0 76 112" aria-hidden="true"><g transform="rotate(-16 40 60)">
    <path ${S} stroke-width="4" fill="${RED}" d="M22 70C8 66 0 52 6 44c5-6 13-3 16 6Z"/>
    <path ${S} stroke-width="4" fill="${RED}" d="M20 86V44C20 20 32 8 44 8s24 12 24 36v42Z"/>
    <path d="M58 30c3 8 3 18 3 26v24" fill="none" stroke="#a8141f" stroke-width="7" stroke-linecap="round"/>
    <path d="M32 30c2-8 7-13 13-14" fill="none" stroke="#ff6b5e" stroke-width="5" stroke-linecap="round" opacity=".7"/>
    <path ${S} stroke-width="4" fill="#fff" d="M12 96c-4-8 2-16 10-14 4-6 12-6 16-1 5-5 13-4 16 1 6-4 14 0 14 8 6 4 4 14-4 14H18c-6 0-9-4-6-8Z"/></g></svg>`;
const open = '<svg viewBox="0 0 400 400" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">';
const defs = '<defs><clipPath id="fbc"><circle cx="200" cy="208" r="168"/></clipPath><radialGradient id="fbg"><stop offset="0" stop-color="#ffc93c" stop-opacity="1"/><stop offset="1" stop-color="#ffc93c" stop-opacity="0"/></radialGradient></defs>';
const pine = defs + '<circle cx="200" cy="208" r="168" fill="#12402f"/>' +
'<g fill="#fff" opacity=".8"><circle cx="92" cy="120" r="3"/><circle cx="308" cy="92" r="2.5"/><circle cx="336" cy="180" r="2"/><circle cx="72" cy="212" r="2"/><circle cx="146" cy="70" r="2.2"/><circle cx="256" cy="60" r="1.8"/><circle cx="330" cy="244" r="1.6"/><circle cx="110" cy="172" r="1.6"/></g>';
const berry = defs + '<circle cx="200" cy="208" r="168" fill="#b01c28"/><g fill="#fff" opacity=".55"><circle cx="96" cy="124" r="4"/><circle cx="310" cy="100" r="3.5"/><circle cx="334" cy="190" r="3"/><circle cx="70" cy="220" r="3"/><circle cx="150" cy="72" r="3"/><circle cx="262" cy="62" r="2.6"/></g>';
const mint = defs + '<circle cx="200" cy="208" r="168" fill="#d6ecdc"/>';
const cream = defs + '<circle cx="200" cy="208" r="168" fill="#ffe7b0"/>';
const drift = c => `<path d="M53.4 290Q126 258 200 282T346.6 290A168 168 0 0 1 53.4 290Z" fill="${c || '#f6f1f8'}"/>`;
const glow = (cx,cy,r,o) => `<circle cx="${cx}" cy="${cy}" r="${r}" fill="url(#fbg)" opacity="${(o || .16) * 2.2}" clip-path="url(#fbc)"/>`;
function snowflakeArms(cx,cy,R,w,col){
let d = '';
for (let k = 0;k < 6;k++){
const a = k * Math.PI / 3 - Math.PI / 2,ux = Math.cos(a),uy = Math.sin(a),px = -uy,py = ux;
d += `M${f1(cx)} ${f1(cy)}L${f1(cx + ux * R)} ${f1(cy + uy * R)}`;
for (const [t,len] of [[.48,.26],[.74,.2]]){
const bx = cx + ux * R * t,by = cy + uy * R * t;
d += `M${f1(bx + (ux * .7 + px) * R * len)} ${f1(by + (uy * .7 + py) * R * len)}L${f1(bx)} ${f1(by)}L${f1(bx + (ux * .7 - px) * R * len)} ${f1(by + (uy * .7 - py) * R * len)}`;
}
}
return `<path d="${d}" fill="none" stroke="${col}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
}
function paperStar(cx,cy,R,r){
let s = '';
for (let k = 0;k < 10;k++){
const a0 = -Math.PI / 2 + k * Math.PI / 5,a1 = a0 + Math.PI / 5,r0 = k % 2?r:R,r1 = k % 2?R:r;
s += `<path d="M${cx} ${cy}L${f1(cx + r0 * Math.cos(a0))} ${f1(cy + r0 * Math.sin(a0))}L${f1(cx + r1 * Math.cos(a1))} ${f1(cy + r1 * Math.sin(a1))}Z" fill="${k % 2?'#ffc93c':'#ffe08a'}"/>`;
}
return s + `<path d="${star(cx,cy,R,r,5)}" fill="none" ${S} stroke-width="8"/>`;
}
function burst(cx,cy,r0,r1,n,col,w){
let d = '',dots = '';
for (let k = 0;k < n;k++){
const a = k * 2 * Math.PI / n - Math.PI / 2,c = Math.cos(a),s = Math.sin(a);
d += `M${f1(cx + c * r0)} ${f1(cy + s * r0)}L${f1(cx + c * r1)} ${f1(cy + s * r1)}`;
dots += `<circle cx="${f1(cx + c * (r1 + w * 1.6))}" cy="${f1(cy + s * (r1 + w * 1.6))}" r="${f1(w * .62)}" fill="${col}"/>`;
}
return `<path d="${d}" fill="none" stroke="${col}" stroke-width="${w}" stroke-linecap="round"/>${dots}`;
}
const smallTree = (cx,top,s) => '<g transform="translate('+(cx-124*s)+' '+(top-36*s)+') scale('+s+')">'+bigTree(248,294,{tiers:4,seed:84})+'</g>';
const FALLBACK ={
present:open + pine + glow(200,250,150,.12) + drift() +
`<rect ${S} stroke-width="8" x="104" y="198" width="192" height="126" rx="8" fill="${RED}"/>
      <g fill="#ff6b5e"><circle cx="134" cy="232" r="7"/><circle cx="160" cy="278" r="7"/><circle cx="130" cy="304" r="7"/><circle cx="250" cy="236" r="7"/><circle cx="272" cy="284" r="7"/><circle cx="240" cy="304" r="7"/></g>
      <rect ${S} stroke-width="8" x="180" y="198" width="40" height="126" fill="#fffaf0"/>
      <rect ${S} stroke-width="8" x="90" y="162" width="220" height="44" rx="10" fill="#e5383b"/>
      <rect ${S} stroke-width="8" x="180" y="162" width="40" height="44" fill="#fffaf0"/>
      <path ${S} stroke-width="8" fill="#ffc93c" d="M200 162c-16-46-70-56-86-30-13 22 22 38 86 30Z"/>
      <path ${S} stroke-width="8" fill="#ffc93c" d="M200 162c16-46 70-56 86-30 13 22-22 38-86 30Z"/>
      <ellipse ${S} stroke-width="8" cx="200" cy="158" rx="17" ry="14" fill="#ffe08a"/></svg>`,
santahat:open + pine + glow(200,210,150,.1) + drift() +
`<g ${S} stroke-width="8"><path d="M96 252C100 150 160 84 236 90C262 130 286 190 300 252Z" fill="${RED}"/><path d="M206 94C262 78 314 118 322 192L288 200C282 158 262 134 232 132Z" fill="${RED}"/>
      <circle cx="312" cy="212" r="30" fill="#fff"/><rect x="70" y="234" width="248" height="56" rx="28" fill="#fff"/></g>
      <path d="M126 196C140 150 176 118 218 114" fill="none" stroke="#ff6b5e" stroke-width="12" stroke-linecap="round" opacity=".7"/></svg>`,
elfhat:open + berry +
`<g ${S} stroke-width="8"><path d="M96 262C112 170 180 96 300 70C270 116 264 172 300 262Z" fill="#1f8a4c"/>
      <path d="M78 300l22-42h200l22 42-36-18-36 18-36-18-36 18-36-18Z" fill="${RED}" stroke="#fffaf0"/><path d="M78 300l22-42h200l22 42-36-18-36 18-36-18-36 18-36-18Z" fill="none"/>
      <circle cx="304" cy="66" r="24" fill="#ffc93c"/></g><circle cx="298" cy="60" r="6" fill="#fff" opacity=".8"/>
      <path d="M150 220C170 170 206 134 250 110" fill="none" stroke="#2fa866" stroke-width="12" stroke-linecap="round"/></svg>`,
cookie:open + mint +
`<g ${S} stroke-width="8" fill="#b5713c"><circle cx="200" cy="124" r="50"/>
      <path d="M92 196a26 26 0 0 1 26-26h164a26 26 0 0 1 0 52h-40v36l34 62a26 26 0 0 1-46 24l-30-52-30 52a26 26 0 0 1-46-24l34-62v-36h-40a26 26 0 0 1-26-26Z"/></g>
      <g fill="none" stroke="#fffaf0" stroke-width="8" stroke-linecap="round"><path d="M104 196q8-10 16 0t16 0"/><path d="M264 196q8-10 16 0t16 0"/><path d="M146 326q8-10 16 0t16 0"/><path d="M222 326q8-10 16 0t16 0"/><path d="M180 136q20 18 40 0"/></g>
      <g fill="${O}"><circle cx="182" cy="112" r="7"/><circle cx="218" cy="112" r="7"/></g><g ${S} stroke-width="5"><circle cx="200" cy="204" r="11" fill="${RED}"/><circle cx="200" cy="244" r="11" fill="#1f8a4c"/></g></svg>`,
candycane:open + pine + glow(200,210,150,.1) +
`<g transform="rotate(14 200 210)"><path d="M168 340V150a56 56 0 0 1 112 0v24" fill="none" stroke="${O}" stroke-width="62" stroke-linecap="round"/>
      <path d="M168 340V150a56 56 0 0 1 112 0v24" fill="none" stroke="#fffaf0" stroke-width="46" stroke-linecap="round"/>
      <path d="M168 340V150a56 56 0 0 1 112 0v24" fill="none" stroke="${RED}" stroke-width="46" stroke-dasharray="26 30"/>
      <path d="M154 330V150a70 70 0 0 1 60-69" fill="none" stroke="#fff" stroke-width="8" stroke-linecap="round" opacity=".55"/></g>` +
`<g transform="translate(176 262) scale(1.5)" ${S} stroke-width="5" fill="#1f8a4c"><path d="M0 0C-12-26-44-30-50-14C-56 2-30 14 0 0Z"/><path d="M0 0C12-26 44-30 50-14C56 2 30 14 0 0Z"/><ellipse cx="0" cy="0" rx="9" ry="8" fill="#27a35b"/></g></svg>`,
tree:open + mint + drift('#ffffff') + smallTree(200,84,1) + '</svg>',
snowman:open + pine + drift() +
`<g ${S} stroke-width="8"><path d="M132 228L88 196M268 228l44-32" fill="none" stroke="#6b4226" stroke-width="10"/>
      <circle cx="200" cy="262" r="70" fill="#fff"/><circle cx="200" cy="162" r="50" fill="#fff"/>
      <path d="M154 190q46 22 92 0l-4 22q-42 18-84 0Z" fill="${RED}"/><path d="M226 204l16 52-26 4-8-50Z" fill="${RED}"/>
      <rect x="160" y="74" width="80" height="52" rx="6" fill="#0f3327"/><rect x="140" y="116" width="120" height="16" rx="8" fill="#0f3327"/><rect x="160" y="98" width="80" height="14" fill="${RED}"/>
      <path d="M200 164l40 10-40 8Z" fill="#ff8a2a"/></g>
      <g fill="${O}"><circle cx="182" cy="152" r="6.5"/><circle cx="218" cy="152" r="6.5"/><circle cx="200" cy="244" r="7"/><circle cx="200" cy="274" r="7"/><circle cx="200" cy="304" r="7"/></g></svg>`,
reindeer:open + berry +
`<g fill="none" stroke="${O}" stroke-width="26" stroke-linecap="round" stroke-linejoin="round"><path d="M150 160C118 148 100 118 102 80M124 144L84 136M108 108L92 76"/><path d="M250 160c32-12 50-42 48-80M276 144l40-8M292 108l16-32"/></g>
      <g fill="none" stroke="#c99a5b" stroke-width="12" stroke-linecap="round" stroke-linejoin="round"><path d="M150 160C118 148 100 118 102 80M124 144L84 136M108 108L92 76"/><path d="M250 160c32-12 50-42 48-80M276 144l40-8M292 108l16-32"/></g>
      <g ${S} stroke-width="8"><path d="M140 196L92 176L128 228Z" fill="#8a5a33"/><path d="M260 196l48-20-36 52Z" fill="#8a5a33"/>
      <path d="M200 150c46 0 74 30 74 74 0 28-10 54-22 76a58 58 0 0 1-104 0c-12-22-22-48-22-76 0-44 28-74 74-74Z" fill="#a8703f"/>
      <ellipse cx="200" cy="296" rx="44" ry="36" fill="#e3c9a0"/><ellipse cx="200" cy="278" rx="22" ry="16" fill="#3a2416"/></g>
      <g fill="${O}"><circle cx="170" cy="220" r="9"/><circle cx="230" cy="220" r="9"/></g><g fill="#fff"><circle cx="173" cy="217" r="3"/><circle cx="233" cy="217" r="3"/></g><path d="M186 312q14 10 28 0" fill="none" stroke="${O}" stroke-width="5" stroke-linecap="round"/></svg>`,
stocking:open + pine + glow(200,220,150,.1) +
`<g ${S} stroke-width="8"><path d="M150 138h100v96l46 32a44 44 0 0 1 12 60l-2 3a44 44 0 0 1-62 12l-74-52a48 48 0 0 1-20-40Z" fill="${RED}"/>
      <path d="M282 258a44 44 0 0 1 24 68l-2 3a44 44 0 0 1-40 19c22-22 30-60 18-90Z" fill="#1f8a4c"/><path d="M150 262c18 2 32 14 38 32l-18-12a48 48 0 0 1-20-20Z" fill="#1f8a4c"/>
      <rect x="134" y="92" width="132" height="58" rx="18" fill="#fff"/><path d="M236 92c0-26 34-26 34 0" fill="none" stroke="#ffc93c"/></g>
      <g fill="#fff" opacity=".9"><circle cx="186" cy="190" r="7"/><circle cx="222" cy="214" r="7"/><circle cx="184" cy="238" r="7"/></g></svg>`,
star:open + pine + glow(200,224,150,.14) + glow(200,224,92,.16) +
`<path d="M200 40v64" stroke="#a9d0bc" stroke-width="5" stroke-linecap="round"/>` + paperStar(200,228,128,54) + '</svg>',
mug:open + cream +
`<g fill="none" stroke="#d9a868" stroke-width="8" stroke-linecap="round" opacity=".9"><path d="M150 112c-14-16 14-26 0-44"/><path d="M188 104c-14-16 14-26 0-44"/></g>
      <path d="M284 196h22c40 0 40 76 0 76h-26" fill="none" ${S} stroke-width="26"/><path d="M284 196h22c40 0 40 76 0 76h-26" fill="none" stroke="${RED}" stroke-width="11" stroke-linecap="round"/>
      <g transform="rotate(16 250 110)"><path d="M250 170V96a22 22 0 0 1 44 0v8" fill="none" stroke="${O}" stroke-width="26" stroke-linecap="round"/><path d="M250 170V96a22 22 0 0 1 44 0v8" fill="none" stroke="#fffaf0" stroke-width="14" stroke-linecap="round"/><path d="M250 170V96a22 22 0 0 1 44 0v8" fill="none" stroke="${RED}" stroke-width="14" stroke-dasharray="12 14"/></g>
      <path ${S} stroke-width="8" fill="${RED}" d="M104 150h188v132c0 30-22 50-50 50h-88c-28 0-50-20-50-50Z"/>
      <ellipse ${S} stroke-width="8" cx="198" cy="150" rx="94" ry="20" fill="#6b3f22"/>
      <g ${S} stroke-width="6" fill="#fffdf6"><rect x="140" y="134" width="34" height="22" rx="7" transform="rotate(-10 157 145)"/><rect x="184" y="140" width="34" height="22" rx="7" transform="rotate(8 201 151)"/></g>` +
snowflakeArms(198,244,44,7,'#fffaf0') + '</svg>',
snowflake:open + pine + snowflakeArms(200,208,124,17,'#fffaf0') +
`<path d="${star(200,208,30,26,6,0)}" fill="#12402f" stroke="#fffaf0" stroke-width="12" stroke-linejoin="round"/>` +
snowflakeArms(96,110,22,5,'#c9fbe0') + snowflakeArms(318,300,18,4.5,'#c9fbe0') + '</svg>'
};
FALLBACK.gift = FALLBACK.present;
function photoPlaceholder(label){
return `<svg viewBox="0 0 400 260" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${label || 'Photo placeholder'}">
      <rect width="400" height="260" fill="#cfdccf"/><path d="M0 260V178l70-58 62 48 84-84 104 86 80-42v132Z" fill="#b1c7b6"/><path d="M0 260v-40l96-48 90 40 100-56 114 60v44Z" fill="#97b3a0"/><circle cx="312" cy="62" r="24" fill="#f3f7f1"/></svg>`;
}
const P = inner => `<svg viewBox="0 0 120 120" aria-hidden="true">${inner}</svg>`;
const PICTO ={
train:P(`<g fill="currentColor"><circle cx="90" cy="20" r="8" opacity=".75"/><circle cx="103" cy="11" r="5.5" opacity=".55"/><circle cx="77" cy="26" r="5" opacity=".9"/>
      <path d="M68 34h20l-3 9H71Z"/><rect x="72" y="42" width="12" height="14"/><circle cx="55" cy="52" r="8"/>
      <rect x="12" y="34" width="32" height="48" rx="4"/><rect x="36" y="52" width="56" height="30" rx="9"/><rect x="8" y="80" width="88" height="9" rx="2"/><path d="M92 76l20 16H92Z"/>
      <circle cx="28" cy="97" r="13"/><circle cx="58" cy="97" r="13"/><circle cx="86" cy="100" r="9.5"/><rect x="4" y="110" width="112" height="4" rx="2"/></g>
      <g style="fill:var(--pane)"><rect x="18" y="41" width="20" height="16" rx="2"/><circle cx="28" cy="97" r="4.5"/><circle cx="58" cy="97" r="4.5"/><circle cx="86" cy="100" r="3.5"/></g>`),
ticket:P(`<g transform="rotate(-10 60 60)"><path fill="currentColor" d="M10 36h100v15a9 9 0 0 0 0 18v15H10V69a9 9 0 0 0 0-18Z"/>
      <g style="fill:var(--pane)"><path d="${star(32,60,10.5,4.5,5)}"/><rect x="50" y="42" width="3.5" height="6" rx="1.7"/><rect x="50" y="54" width="3.5" height="6" rx="1.7"/><rect x="50" y="66" width="3.5" height="6" rx="1.7"/><rect x="62" y="48" width="38" height="6" rx="3"/><rect x="62" y="60" width="28" height="6" rx="3"/><rect x="62" y="72" width="34" height="5" rx="2.5"/></g></g>`),
bell:P(`<path fill="none" stroke="currentColor" stroke-width="6" d="M60 22a8 8 0 1 0 0-16 8 8 0 0 0 0 16Z"/>
      <path fill="currentColor" d="M60 18c-22 0-32 18-32 42v20l-12 14h88L92 80V60c0-24-10-42-32-42Z"/><circle cx="60" cy="104" r="10" fill="currentColor"/>
      <path d="M40 64c0-16 6-28 16-32" fill="none" style="stroke:var(--pane)" stroke-width="6" stroke-linecap="round"/><rect x="24" y="80" width="72" height="5" rx="2" style="fill:var(--pane)" opacity=".9"/>`)
};
const BOW = `<svg class="bow" viewBox="-60 -38 120 78" aria-hidden="true">${A.bow(0,0,1,'var(--rib)')}</svg>`;
const HAT = `<svg class="champ-hat" viewBox="-56 -80 132 92" aria-hidden="true">${A.santaHat(0,0,1,-6)}</svg>`;
const HOLLY = `<svg class="tag-holly" viewBox="-44 -36 88 72" aria-hidden="true">${A.holly(0,0,1.5,12)}</svg>`;
function bigTree(w,h,opts ={}){
const id = A.id('fir'),rnd = A.seeded(opts.seed || 77);
const title = opts.cls?' ' + opts.cls:'';
const foliage = [
['#26102e','#3b2044','#4e3556','#674871'],
['#33153d','#472353','#5e386b','#759277'],
['#40204a','#573064','#775483','#9caa88']
];
const leafDefs = foliage.map((colors,variant) =>{
const shoots = Array.from({length:15},(_,i) =>{
const u = (i + .4) / 15,x = u * 103,y = 26 * Math.sin(Math.PI * u) + 7 * u;
const reach = 11 + 18 * Math.sin(Math.PI * u);
return [-1,1].map(side =>{
const dx = reach * (.45 + rnd() * .34),dy = side * reach * (.72 + rnd() * .36);
const tx = x + dx,ty = y + dy;
let needles = '';
for (let k = 0;k < 6;k++){
const p = (k + .2) / 6,px = x + dx * p,py = y + dy * p;
const length = (7 + 7 * (1 - p)) * (.75 + rnd() * .5);
for (const direction of [-1,1]){
const nx = length * (.72 + direction * side * .59),ny = length * (side * .63 - direction * .67);
needles += 'M'+f1(px)+' '+f1(py)+'q'+f1(nx*.38-ny*.15)+' '+f1(ny*.55+nx*.15)+' '+f1(nx)+' '+f1(ny)+'q'+f1(-nx*.47+ny*.08)+' '+f1(-ny*.55-nx*.08)+' '+f1(-nx)+' '+f1(-ny)+'Z';
}
}
return '<g fill="'+colors[(i + variant + (side === 1?1:0)) % 4]+'"><path d="M'+f1(x-1)+' '+f1(y)+'Q'+f1(x+dx*.65)+' '+f1(y+dy*.33)+' '+f1(tx)+' '+f1(ty)+'Q'+f1(x+dx*.58)+' '+f1(y+dy*.6)+' '+f1(x-1)+' '+f1(y)+'Z"/><path d="'+needles+'"/></g>';
}).join('');
}).join('');
return '<g id="'+id+'spray'+variant+'"><path d="M0 0C28 23 65 40 106 7C75 49 35 31 0 5Z" fill="'+colors[0]+'"/>'+shoots+'</g>';
}).join('');
const foil = ['#e3a74c','#fff2b1','#c78432','#f8cc76','#b47532','#ffd786','#e0a142','#fff3c0','#ce8c37','#f2c873'];
let starArt = '';
for (let p = 0;p < 10;p++){
const point = k =>{
const a = k * Math.PI / 5 - Math.PI / 2,r = k % 2?13:30;
return f1(250 + r * Math.cos(a))+' '+f1(36 + r * Math.sin(a));
};
starArt += '<path d="M250 36L'+point(p)+' '+point(p+1)+'Z" fill="'+foil[p]+'"/>';
}
const baubles = [['#fff0bb','#eebd59','#77441d'],['#ffd7aa','#b63e3f','#531a2e'],['#fff9db','#dbdfc4','#72597b']];
const ballDefs = baubles.map(([hi,mid,lo],i) => '<radialGradient id="'+id+'ball'+i+'" cx="33%" cy="24%" r="83%"><stop stop-color="'+hi+'"/><stop offset=".34" stop-color="'+mid+'"/><stop offset="1" stop-color="'+lo+'"/></radialGradient>').join('');
const defs = '<defs>'+leafDefs+ballDefs+
'<linearGradient id="'+id+'trunk"><stop stop-color="#573b2c"/><stop offset=".35" stop-color="#98704a"/><stop offset=".73" stop-color="#65432f"/><stop offset="1" stop-color="#342e29"/></linearGradient>'+
'<radialGradient id="'+id+'glow"><stop stop-color="#fff2a8" stop-opacity=".9"/><stop offset=".19" stop-color="#ffcc65" stop-opacity=".48"/><stop offset="1" stop-color="#ffbc52" stop-opacity="0"/></radialGradient>'+
'<g id="'+id+'snow"><path d="M11 8Q22 11 29 12l2-2q12 10 20 8l3 2 8 .6q8-4 15-3.6l5-2 3 1q10-3 20-9-8 13-20 16-3 0-5 3-3 4-7 1-3-2-6 1-5 4-10-1-5 0-8-4-9-2-15-8Z" fill="#bcd3cb"/><path d="M11 7Q25 11 32 14l1-2 6 4 6 .6q6 5 12 4.4l6 1 5-3 5 .5q8 0 13-3.7l3 .6 9-5.4q-8 10-17 10l-7 3q-4 3-8-.3l-6 2q-8 0-13-3.8q-9-6-13-6Z" fill="#fbf7e6"/></g></defs>';
let branches = '',garlands = '',ornaments = '',lights = ['',''];
const layerCount = (opts.tiers || 5) + 7;
for (let layer = layerCount - 1;layer >= 0;layer--){
const u = (layer + 1) / layerCount,rootY = 25 + 464 * Math.pow(u,1.02);
const spread = 222 * Math.pow(u,.89),droop = 4 + 30 * Math.sqrt(u);
for (const side of [-1,1]){
for (let depth = 0;depth < 3;depth++){
const k = [1,.87,.51][depth] * (.93 + rnd() * .1) * spread / 116;
const baseX = 250 + side * (rnd() * 8 - 4);
const baseY = rootY + depth * (5 + u * 5) + rnd() * 7;
const transform = 'translate('+f1(baseX)+' '+f1(baseY)+') scale('+side+' 1) rotate('+f1((5 + depth * 12 + rnd()*7) * (1.25 - .35*u))+') scale('+f1(k)+' '+f1((droop / 38 + .12) * (.88 + depth*.06))+')';
const leaf = depth === 0?0:(layer + (side > 0?0:1) + depth) % 3;
branches += '<g transform="'+transform+'"><use href="#'+id+'spray'+leaf+'"/>' +
(depth === 1 && (layer + (side > 0?2:0)) % 3!== 0?'<use href="#'+id+'snow" opacity="'+(side < 0?'.96':'.81')+'"/>':'')+'</g>';
}
}
}
const strings = opts.quiet?3:6;
for (let row = 0;row < strings;row++){
const u = (row + 1) / (strings + .5),radius = 198 * Math.pow(u,.93),y = 52 + u * 476;
const arc = t => [250 + (t*2-1)*radius,y + Math.sin(Math.PI*t) * (12+u*15) + (t-.5)*u*22];
const [x0,y0]=arc(0),[x1,y1]=arc(1);
garlands += '<path d="M'+f1(x0)+' '+f1(y0)+'Q250 '+f1(y + 25 + u*29)+' '+f1(x1)+' '+f1(y1)+'" fill="none" stroke="#cea665" stroke-width="1.25" opacity=".78"/>';
const count = 4 + row * 2;
for (let j = 0;j < count;j++){
const [x,ly] = arc((j + .4) / count);
lights[(j+row)%2] += '<g transform="translate('+f1(x)+' '+f1(ly)+')"><circle r="'+(opts.quiet?'9':'15')+'" fill="url(#'+id+'glow)"/><ellipse rx="1.7" ry="2.6" fill="#fff0ba"/></g>';
}
}
const jewels = [[.22,-.18,0],[.32,.54,1],[.43,-.52,1],[.46,.22,0],[.60,.64,2],[.57,-.19,0],[.73,-.67,0],[.78,.17,1],[.87,.68,0],[.87,-.32,2],[.93,-.80,1],[.94,.35,0]];
for (const [u,p,c] of jewels){
const x = 250 + p * 221 * u,y = 63 + 478 * u,r = 5 + u * 4;
if (opts.quiet && Math.abs(p) < .4) continue;
ornaments += '<g transform="translate('+f1(x)+' '+f1(y)+') scale('+f1(r/9)+')"><path d="M0 -18v12" stroke="#bf9c67" fill="none" stroke-width="1"/><rect x="-2.5" y="-10" width="5" height="4" rx="1" fill="#dfb66c"/><ellipse cy="1" rx="8.8" ry="10" fill="url(#'+id+'ball'+c+')"/><path d="M-6 0q0-4 3-5" stroke="#fffbe1" fill="none" stroke-width="1.7" stroke-linecap="round"/><path d="M-8 2q8 5 16 0" fill="none" stroke="#f9cb78" opacity=".62" stroke-width=".9"/></g>';
}
const trunk = '<path d="M249 51L237 607Q245 613 263 607L252 51Z" fill="url(#'+id+'trunk)"/><path d="M240 582l-1 24m8-31l2 33m8-25 3 23" stroke="#bd956c" opacity=".65" fill="none" stroke-width="1.5"/>';
const core = '<path d="M250 53C237 163 208 238 193 293Q177 358 135 431Q113 483 84 516Q157 551 252 543Q347 553 416 516Q371 461 339 378Q307 318 288 232Q264 144 250 53Z" fill="#193d34"/>';
const topper = '<g fill="#547964"><path d="M250 47q0 14-13 22q10-1 13-7q-2 13-15 18 12-2 16-11 3 7 13 9-8-6-12-18 2 5 10 5-9-4-12-18Z"/></g><circle cx="250" cy="36" r="65" fill="url(#'+id+'glow)"/><path d="M250 57v18" stroke="#b99150" stroke-width="3"/>'+starArt+'<circle cx="249" cy="34" r="2" fill="#fff7ca"/>';
return '<svg class="bigtree'+title+'" viewBox="0 0 500 620" width="'+w+'" height="'+h+'" preserveAspectRatio="none" aria-hidden="true">'+defs+trunk+core+branches+garlands+ornaments+'<g class="tl-a">'+lights[0]+'</g><g class="tl-b">'+lights[1]+'</g>'+topper+'</svg>';
}
function skyline(w,h,seed){
const rnd = A.seeded(seed || 5),id = A.id('town');
const defs = '<defs><linearGradient id="'+id+'roof" x2=".22" y2="1"><stop stop-color="#f9f1d8"/><stop offset=".52" stop-color="#d1e2dc"/><stop offset="1" stop-color="#7caca8"/></linearGradient><linearGradient id="'+id+'glass" x2=".3" y2="1"><stop stop-color="#ffedb7"/><stop offset=".45" stop-color="#f4be71"/><stop offset="1" stop-color="#bd763d"/></linearGradient><radialGradient id="'+id+'lamp"><stop stop-color="#ffd998" stop-opacity=".63"/><stop offset="1" stop-color="#f6bb73" stop-opacity="0"/></radialGradient></defs>';
let distance = '',street = '',lamps = '';
for (let x = -16;x < 1640;x += 21 + rnd() * 35){
const y = 126 + 10 * Math.sin(x / 140) + rnd() * 15,ht = 18 + rnd() * 24;
distance += '<path d="M'+f1(x)+' '+f1(y-ht)+'l-6 14h3l-8 13h5l-10 14h32l-10-15h5l-8-12h3Z" fill="#375959"/>';
}
const window = (x,y,ww,hh,div,light=true) => '<g transform="translate('+x+' '+y+')"><rect x="-2" y="-2" width="'+(ww+4)+'" height="'+(hh+4)+'" fill="#243c3a"/><rect width="'+ww+'" height="'+hh+'" fill="'+(light?'url(#'+id+'glass)':'#6b5971')+'"/><path d="M'+ww/2+' 0v'+hh+'M0 '+div+'h'+ww+'" stroke="#514a3e" stroke-width="1.7"/><rect x="-3" y="'+hh+'" width="'+(ww+6)+'" height="2.5" rx="1" fill="#c7c6b4"/></g>';
function cottage(x,base,scale,type){
const walls = ['#896158','#715879','#88745f','#ad7e62','#6c7979'];
const facade = walls[type % walls.length];
const shop = type % 3 === 0;
const timber = type % 3 === 1?'<path d="M4 73h89M49 40v29M20 63l15 11m28 0 15-12" stroke="#544e43" fill="none" stroke-width="2"/>':'';
const windows = window(19,79,13,20,8) + window(64,79,13,20,8,type % 4!== 1);
const shopfront = shop?'<rect x="8" y="109" width="82" height="43" fill="#343f39"/><rect x="11" y="113" width="77" height="6" fill="#cab47f"/>'+window(14,125,21,22,6)+window(61,125,21,22,6)+'<path d="M9 124h79l-4-5H14Z" fill="#a54444"/>':window(14,117,18,26,8) + window(65,117,18,26,8);
const doors = '<path d="M39 153v-24a9 9 0 0 1 18 0v24Z" fill="#35433d"/><path d="M42 132v-4a6 6 0 0 1 12 0v4Z" fill="#f2ca82"/><circle cx="53" cy="141" r="1.1" fill="#eac87e"/>';
const gable = '<path d="M4 74L47 28L95 73V155H4Z" fill="'+facade+'"/><path d="M95 72l30-7v90H95Z" fill="#4e5550"/><path d="M47 27l34-4 49 40-34 12Z" fill="url(#'+id+'roof)"/><path d="M99 72l29-8" stroke="#788e89" stroke-width="3"/><path d="M0 77L47 26L99 73" fill="none" stroke="#514b42" stroke-width="6"/><path d="M-2 74Q24 50 46 25Q69 43 98 71" fill="none" stroke="#f6f3e1" stroke-linecap="round" stroke-width="6"/><path d="M78 23V11h8v20Z" fill="#705f55"/><path d="M76 10h12" stroke="#dfe3d4" stroke-width="4"/><path d="M42 58a6 6 0 0 1 12 0v5H42Z" fill="#f5cf89"/>'+timber;
const dormer = '<path d="M55 50V30l10-10 13 12v21Z" fill="#ab9580"/><path d="M51 34l14-16 16 14" fill="none" stroke="#e5e6d1" stroke-width="4"/>'+window(61,33,9,12,5);
const mansard = '<path d="M4 72L19 36H83L99 71v84H4Z" fill="'+facade+'"/><path d="M96 71l29-9v93H96Z" fill="#515b55"/><path d="M-1 76L16 35h68l19 39Z" fill="#47605e"/><path d="M82 35l23-3 26 32-30 11Z" fill="#819993"/><path d="M-1 74q18 3 39 0t42 0l22-1M17 35l61-1 28-3" fill="none" stroke="#e1e4d6" stroke-width="4"/><g transform="translate(-32 0)">'+dormer+'</g>'+dormer;
const parapet = '<path d="M3 63h91v92H3Z" fill="'+facade+'"/><path d="M94 64l30-9v100H94Z" fill="#515b55"/><path d="M2 67V57h10v-5h18v-9h11v-8h15v8h11v9h20v5h10v10Z" fill="'+facade+'"/><path d="M1 57h12v-5h18v-9h11v-8h14v8h11v9h19v5h11m-94 9h93" stroke="#e7e7d3" stroke-width="4" fill="none"/><path d="M16 72h63M25 54h48" stroke="#b6ac93" stroke-width="2"/>';
const roof = type%5===2?mansard:type%5===3?parapet:gable;
return '<g transform="translate('+f1(x)+' '+f1(base)+') scale('+f1(scale)+') translate(0 -154)">'+roof+windows+shopfront+doors+'<path d="M95 110l30-5" stroke="#b4a994" opacity=".45"/><path d="M99 133v13l6-1v-14zm15-3v13l5-1v-13z" fill="#d6b074" opacity=".7"/></g>';
}
let x = -40,index = 0;
while (x < 1610){
const scale = .72 + rnd() * .26;
street += cottage(x,185+rnd()*8,scale,index++);
x += scale*121 + 7 + rnd()*9;
}
const tower = '<g transform="translate(658 -4)"><path d="M4 188V94h32v94Z" fill="#916f5b"/><path d="M37 188V93l11-5v100Z" fill="#584e44"/><path d="M2 95l19-29 17 29Z" fill="url(#'+id+'roof)"/><path d="M10 82V54h20v28l-10-13Z" fill="#7f6c56"/><path d="M7 55L20 13l14 42Z" fill="#bdcabb"/><path d="M20 13v-9m-3 4h7" fill="none" stroke="#efd59b" stroke-width="1.5"/><path d="M20 14l1 40h13Z" fill="#5a7978"/><ellipse cx="20" cy="108" rx="10" ry="11" fill="#514e40"/><circle cx="20" cy="107" r="8.2" fill="#e5d6a4"/><path d="M20 102v5l4 2" fill="none" stroke="#53493b" stroke-width="1.4"/><path d="M12 68v-5a3 3 0 0 1 6 0v5zm10 0v-5a3 3 0 0 1 6 0v5z" fill="#374c45"/></g>';
for (let i=0;i<9;i++){
const x = 45 + i*193,y = 151 + (i%3)*4;
lamps += '<g transform="translate('+x+' '+y+')"><circle cy="-5" r="21" fill="url(#'+id+'lamp)"/><path d="M0 3v34m-4 0h8M-4-11h8l-1 11h-6Z" stroke="#34473c" stroke-width="2" fill="#f5cc7e"/><path d="M-6-11l6-6 6 6Z" fill="#49645a"/><path d="M-4-12l4-4 4 4" stroke="#e1e4cf" fill="none" stroke-width="1.2"/></g>';
}
return '<svg class="skyline" viewBox="0 0 1600 195" width="'+w+'" height="'+h+'" preserveAspectRatio="none" aria-hidden="true">'+defs+'<path d="M0 153Q160 84 387 127T734 127Q870 67 1040 109T1390 124Q1540 91 1600 114V195H0Z" fill="#456560"/>'+distance+tower+street+lamps+'</svg>';
}
function ground(w,h){
const id = A.id('snowfield'),rnd = A.seeded(19);
let tracks = '',crystals = '';
for (let k=0;k<110;k++){
const x=rnd()*1600,y=55+rnd()*155,sz=2+rnd()*12;
tracks += 'M'+f1(x)+' '+f1(y)+'q'+f1(sz*.46)+' -1 '+f1(sz)+' -1 ';
}
for (let i=0;i<34;i++){
const x=rnd()*1600,y=50+rnd()*160,r=1+rnd()*1.8;
crystals+='<path d="M'+f1(x-r)+' '+f1(y)+'q'+f1(r)+' -.4 '+f1(r)+' -'+f1(r*2)+'q0 '+f1(r*2)+' '+f1(r)+' '+f1(r*2)+'q-'+f1(r)+' 0 -'+f1(r)+' '+f1(r*2)+'q0 -'+f1(r*2)+' -'+f1(r)+' -'+f1(r*2)+'Z" fill="#fffef3"/>';
}
return '<svg class="ground" viewBox="0 0 1600 230" width="'+w+'" height="'+h+'" preserveAspectRatio="none" aria-hidden="true"><defs><linearGradient id="'+id+'" x1="0" y1="0" x2=".25" y2="1"><stop stop-color="#fbf0d4"/><stop offset=".33" stop-color="#eef0e4"/><stop offset="1" stop-color="#95bbb9"/></linearGradient></defs><path d="M0 61Q165-3 333 32T653 40Q820 29 941 44T1214 43Q1373 74 1600 29V230H0Z" fill="url(#'+id+')"/><path d="M0 94Q207 48 391 73Q189 63 0 111ZM647 95Q816 72 943 86Q797 83 647 98ZM1190 113Q1417 64 1600 69V78Q1440 71 1190 117Z" fill="#aac7c4" opacity=".57"/><path d="'+tracks+'" fill="none" stroke="#809fa2" opacity=".38" stroke-linecap="round" stroke-width="1.2"/>'+crystals+'</svg>';
}
function sleigh(cls){
const deer = (x,y) => `<g transform="translate(${x} ${y})"><ellipse cx="0" cy="0" rx="17" ry="7.5"/><path d="M11 -4L22 -18" stroke-width="7"/><ellipse cx="25" cy="-20" rx="7" ry="4.6" transform="rotate(-18 25 -20)"/>` +
`<path d="M22 -24L18 -34M22 -24L26 -35M19 -30L14 -32M25 -31L30 -33" stroke-width="2.2"/><path d="M11 5L22 16M7 6L4 19M-11 5L-22 14M-8 6L-6 19" stroke-width="3.2"/><path d="M-16 -3L-22 -7" stroke-width="3"/></g>`;
return `<svg class="pod-sleigh${cls?' ' + cls:''}" viewBox="0 0 330 96" aria-hidden="true"><g transform="rotate(-7 165 48)" fill="currentColor" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="0">` +
deer(40,40) + deer(104,44) + deer(168,48) +
`<path d="M58 38L250 56" fill="none" stroke-width="1.6"/>` +
`<path d="M236 46C236 62 246 70 262 70H296C310 70 316 60 316 48L306 50C304 58 300 60 294 60H280V38H258C246 38 238 40 236 46Z"/>` +
`<path d="M232 78H304C316 78 322 72 322 64" fill="none" stroke-width="3.6"/><path d="M252 70V78M292 70V78" fill="none" stroke-width="3"/>` +
`<circle cx="282" cy="28" r="9"/><path d="M273 24C276 10 288 6 298 12L292 20Z"/><circle cx="299" cy="12" r="3.6"/><path d="M270 38H296V50H270Z"/></g></svg>`;
}
Object.assign(A,{santa,santaFace,ELF,MITTEN,FALLBACK,PICTO,BOW,HAT,HOLLY,photoPlaceholder,snowflakeArms,paperStar,burst,bigTree,skyline,ground,sleigh});
})(__R);
(function (root){
'use strict';
const A = root.ART,f1 = A.f1;
const esc = s => String(s).replace(/[&<>"']/g,c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const STEPS = [
{max:6,rows:[6],bw:220,bh:150,fs:26,gap:26,cls:'p-xl'},
{max:14,rows:[7,7],bw:190,bh:104,fs:21,gap:22,cls:'p-lg'},
{max:27,rows:[9,9,9],bw:150,bh:76,fs:17,gap:16,cls:'p-md'},
{max:42,rows:[14,14,14],bw:100,bh:64,fs:14,gap:10,cls:'p-sm'},
{max:1e9,rows:[16,16,16,16],bw:88,bh:50,fs:12.5,gap:9,cls:'p-xs'}
];
function parcelColor(key){
let hash = 0;
for (const ch of String(key)) hash = (hash * 31 + ch.codePointAt(0)) >>> 0;
return hash % 5;
}
function parcelPrint(paper){
const motif = ['botanical','tartan','stars','stripe','fan'][paper];
return `<svg class="parcel-print" viewBox="0 0 160 110" preserveAspectRatio="none" aria-hidden="true"><rect width="160" height="110" fill="url(#wrap-${motif})"/><path d="M143 0L160 6V110H144Z" fill="#271712" opacity=".15"/><path d="M143 1V108M1 108L19 90M143 108L159 94" fill="none" stroke="#ffe5aa" stroke-width=".65" opacity=".54"/></svg>`;
}
function presents(players,W,H,treeX){
W = W || 1600;H = H || 290;treeX = treeX == null?1010:treeX;
const n = players.length,st0 = STEPS.find(s => n <= s.max),span = st0.rows[0] * st0.bw + (st0.rows[0] - 1) * st0.gap + (st0.rows.length > 1?(st0.bw + st0.gap) / 2:0),fit = Math.min(1,(W - 8) / span),st = fit < 1?Object.assign({},st0,{bw:Math.floor(st0.bw * fit),gap:Math.floor(st0.gap * fit)}):st0,rnd = A.seeded(900 + st.rows.length * 7 + st.rows[0]),slots = [];
st.rows.forEach((cnt,r) =>{
const rw = cnt * st.bw + (cnt - 1) * st.gap,x0 = (W - rw) / 2 + (r % 2?1:-1) * (st.rows.length > 1?(st.bw + st.gap) / 4:0),bottom = H - 10 - r * (st.bh * .9 + 8);
for (let k = 0;k < cnt;k++){const h = Math.round(st.bh * (.9 + rnd() * .2));slots.push({r,x:x0 + k * (st.bw + st.gap),y:bottom - h,h,wrap:Math.floor(rnd() * 5),k});}
});
const order = slots.slice().sort((a,b) => a.r - b.r || Math.abs(a.x + st.bw / 2 - treeX) - Math.abs(b.x + st.bw / 2 - treeX));
const over = Math.max(0,n - slots.length),at = new Map();
players.slice(0,slots.length - (over?1:0)).forEach((p,k) => at.set(order[k],p));
if (over) at.set(order[slots.length - 1],{name:'+' + (over + 1) + ' more',more:true});
let html = '';
slots.slice().sort((a,b) => b.r - a.r || a.x - b.x).forEach((s,i) =>{
const p = at.get(s);if (!p) return;
const paper = parcelColor(p.pid || p.name);
html += `<div class="present wrap-${paper}${p.fresh?' fresh':''}${p.more?' more':''}" style="left:${f1(s.x)}px;top:${s.y}px;width:${st.bw}px;height:${s.h}px;font-size:${st.fs}px">${parcelPrint(paper)}<i class="lid"></i>${A.BOW}` +
`<span class="tag">${p.icon?A.ICON[p.icon]:''}<span>${esc(p.name)}</span></span></div>`;
});
return `<div class="presents ${st.cls}" style="width:${W}px;height:${H}px">${html}</div>`;
}
function pileHeight(n){
const st = STEPS.find(s => n <= s.max),rows = Math.max(1,Math.min(st.rows.length,Math.ceil(n / st.rows[0])));
return Math.round(10 + (rows - 1) * (st.bh * .9 + 8) + st.bh);
}
function rowSizes(N,cap){
if (!N) return [];
let R = 1,tot = 0;const c = k => Math.min(k + 1,cap);
while (true){tot = 0;for (let k = 1;k <= R;k++) tot += c(k);if (tot >= N) break;R++;}
const sizes = [];for (let k = 1;k <= R;k++) sizes.push(c(k));
let extra = tot - N,idx = 0,guard = 0;
while (extra > 0 && guard++ < 999){
const prev = idx?sizes[idx - 1]:1;
if (sizes[idx] > 1 && sizes[idx] - 1 >= prev){sizes[idx]--;extra--;}
idx = (idx + 1) % R;
}
return sizes;
}
function nameTree(names,W,H,champ){
W = W || 860;H = H || 790;
const rest = names.filter(nm => nm!== champ),N = rest.length,cap = N <= 10?4:N <= 22?6:8;
const sizes = N?rowSizes(N,cap):[],R = sizes.length,cx = W / 2;
const champLines = Math.min(3,Math.max(1,Math.ceil(String(champ || '').length / 24))),top = Math.max(H * .22,92 + 46 * champLines + 34),bot = H * .89,rows = Math.max(R,4),rowSp = (bot - top)/rows;
const slotW = Math.min(210,(W - 90)/cap),fs = Math.max(15,Math.min(30,rowSp*.44,slotW/6.4));
let labels='',i=0;
sizes.forEach((cnt,r) =>{
const row = Math.round((r+1)*rows/R)-1;
const y = top + (row+.6)*rowSp;
const sw = Math.min(slotW,(W*(.2+ .76*(y/bot)) - 22)/cnt);
for(let j=0;j<cnt;j++){
const x=cx+(j-(cnt-1)/2)*sw;
const longest=Math.max(1,...String(rest[i]).split(/[\s-]+/).map(w=>w.length)),nfs=Math.max(Math.min(fs,12),fs*Math.min(1,(sw-fs*1.6)/(longest*fs*.7)));
labels+='<span class="nt-name" style="left:'+f1(x)+'px;top:'+f1(y)+'px;font-size:'+f1(nfs)+'px;--c:'+A.BULBS[i%A.BULBS.length]+';--w:'+f1(sw-fs*1.6)+'px"><em>'+esc(rest[i])+'</em></span>';
i++;
}
});
const svg = A.bigTree(W,H,{cls:'nt-art',tiers:6,seed:41,quiet:true});
return '<div class="ntree" style="width:'+W+'px;height:'+H+'px">'+svg+'<div class="nt-champ" style="left:'+cx+'px;top:92px"><b>'+esc(champ)+'</b><small>Champion</small></div>'+labels+'</div>';
}
Object.assign(A,{presents,parcelColor,parcelPrint,pileHeight,nameTree,rowSizes,esc});
})(__R);
return __R.ART;
})();
const catalogueLetters = () =>{
const letterPath = BART.id('masthead');
return `<svg class="bright-word bw-C bw-sm" viewBox="0 20 585 246" role="img" aria-label="Bright"><defs><path id="${letterPath}" d="${BART.BRIGHT.script.d}"/></defs><g stroke-linejoin="round"><use href="#${letterPath}" fill="#a77d43" stroke="#a77d43" opacity=".77" stroke-width="6" transform="translate(0 8)"/><use href="#${letterPath}" fill="#fff2ce" stroke="#fff2ce" stroke-width="6"/><use href="#${letterPath}" fill="#b12d2c" stroke="#912724" stroke-width="1.2"/></g></svg>`;
};
const LOCKUP_BIG = () => `<span class="l-top">The Price Is</span><span class="l-bright">${catalogueLetters()}</span><span class="l-avoya ad-sign" aria-label="After Dark"><span class="ad-a">After</span> <span class="ad-d">Da<span class="ad-f">r</span>k</span></span>`;
const LOCKUP_SM = () => `<span class="l-top">The Price Is</span><span class="l-bright">${catalogueLetters()}</span><span class="l-avoya ad-sign" aria-label="After Dark"><span class="ad-a">After</span> <span class="ad-d">Da<span class="ad-f">r</span>k</span></span>`;
document.body.insertAdjacentHTML('afterbegin',`<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>
  <linearGradient id="gift-satin" x1="0" x2=".28" y1="0" y2="1"><stop stop-color="#35111c" stop-opacity=".5"/><stop offset=".23" stop-color="#fff5d2" stop-opacity=".54"/><stop offset=".42" stop-color="#fff0b5" stop-opacity=".1"/><stop offset=".75" stop-color="#42101c" stop-opacity=".08"/><stop offset="1" stop-color="#37101d" stop-opacity=".6"/></linearGradient>
  <pattern id="wrap-botanical" width="45" height="47" patternUnits="userSpaceOnUse" patternTransform="rotate(-15)"><g fill="none" stroke="#ffd598" stroke-linecap="round" opacity=".7"><path d="M6 44Q7 29 27 7M10 34Q3 32 2 23Q9 24 10 34ZM14 27Q8 21 10 15Q16 20 14 27ZM19 20Q16 12 19 8Q23 13 19 20ZM10 33Q14 24 22 26Q19 32 10 33ZM16 24Q23 16 29 19Q25 25 16 24ZM22 15Q25 7 32 6Q31 12 22 15Z" stroke-width=".85"/></g><g fill="#ffe6b4" opacity=".6"><circle cx="36" cy="35" r="1.4"/><circle cx="39" cy="32" r=".8"/><circle cx="33" cy="31" r="1"/></g></pattern>
  <pattern id="wrap-tartan" width="35" height="35" patternUnits="userSpaceOnUse"><path d="M10 0V35M0 10H35" stroke="#0c2832" opacity=".55" stroke-width="8"/><path d="M17 0V35M0 17H35" stroke="#a7222e" stroke-width="3" opacity=".85"/><path d="M23 0V35M0 23H35" stroke="#f9d183" stroke-width=".8" opacity=".9"/></pattern>
  <pattern id="wrap-stars" width="34" height="34" patternUnits="userSpaceOnUse"><g fill="#fff0b4" opacity=".85"><path d="M9 3L10.3 8L15 9.5L10.3 11L9 16L7.7 11L3 9.5L7.7 8Z"/><path d="M26 22L27 25L30 26L27 27L26 30L25 27L22 26Z"/><circle cx="27" cy="8" r=".8"/><circle cx="8" cy="27" r="1"/></g></pattern>
  <pattern id="wrap-stripe" width="23" height="23" patternUnits="userSpaceOnUse" patternTransform="rotate(34)"><path d="M4 0V23" stroke="#a81e32" stroke-width="5"/><path d="M9 0V23M20 0V23" stroke="#a67935" stroke-width="1"/></pattern>
  <pattern id="wrap-fan" width="26" height="24" patternUnits="userSpaceOnUse"><g fill="none" stroke="#ffe19c" opacity=".62" stroke-width=".7"><path d="M-13 12Q0 12 0 0Q0 12 13 12Q26 12 26 0Q26 12 39 12M0 24Q13 24 13 12Q13 24 26 24M-13 12L0 0L13 12L26 0L39 12M0 24L13 12L26 24"/></g><circle cx="13" cy="15" r="1" fill="#ffe19c"/></pattern>
  <symbol id="bart-bow" viewBox="-60 -38 120 78">${BART.bow(0,0,1,'var(--rib)')}</symbol></defs></svg>`);
BART.BOW = '<svg class="bow" viewBox="-60 -38 120 78" aria-hidden="true"><use href="#bart-bow" x="-60" y="-38" width="120" height="78"/></svg>';
(function snowTiles(){
const r = document.documentElement.style;
r.setProperty('--snow-1',BART.snowTile(11,12,1.8,3.1,300,600));
r.setProperty('--snow-2',BART.snowTile(23,20,1,1.9,300,600));
r.setProperty('--snow-3',BART.snowTile(37,26,.7,1.3,300,600));
if (GAME.snow === false) document.documentElement.classList.add('no-snow');
})();
const JOIN_ICONS = BART.JOIN_ICONS;
const JOIN_LABEL ={santahat:'Santa hat',elfhat:'Elf hat',cookie:'Cookie',candycane:'Candy cane',gift:'Present',tree:'Tree',snowman:'Snowman',reindeer:'Reindeer',stocking:'Stocking',star:'Star',mug:'Cocoa',
snowflake:'Snowflake',mitten:'Mitten',ornament:'Ornament',bell:'Bell',wreath:'Wreath',sled:'Sled',skate:'Ice skate',penguin:'Penguin',holly:'Holly',candle:'Candle',house:'Gingerbread house',globe:'Snow globe',train:'Toy train'};
const iconOf = p => GAME.joinIcons!== false && p && JOIN_ICONS.includes(p.icon)?p.icon:'';
const joinIcon = p =>{const k = iconOf(p);return k?BART.ICON[k]:'';};
function bulbState(r,pid){
const s = r && r.scores && r.scores[pid];
if (r && r.map) return mapBulb(s,r.K);
if (isMovieRes(r)) return!s?'none':s.g === r.answer?'right':'wrong';
if (!s ||!(s.g > 0)) return 'none';
if (r.bull && r.bull[pid]) return 'bull';
const p = (s.p || 0) / (r.mult || 1);
return p >= 800?'lv3':p >= 500?'lv2':p >= 250?'lv1':'lv0';
}
function stringStates(room,pid,enc,now = -1,hide = -1){
const items = itemsOf(room,enc),R = resultsOf(room,enc);
return items.map((it,i) => R[i] && i!== hide?bulbState(R[i],pid):i === now?'now':'todo');
}
const BULB_WORDS ={todo:'not played yet',now:'playing now',none:'no answer',lv0:'far off',lv1:'dim',lv2:'bright',lv3:'very close',bull:'bullseye',right:'right',wrong:'wrong'};
const stringLabel = (states,who) => `${who || 'Your'} string of lights: ` + states.map((s,k) => `${k + 1} ${BULB_WORDS[s] || s}`).join(', ');
function bulbLine(st,movie){
if (movie) return st === 'right'?'A lit star for your string.':'This star stays dark.';
return{lv0:'A faint glow for your string.',lv1:'A dim bulb for your string.',lv2:'A steady bulb for your string.',lv3:'A bright bulb for your string.',bull:'Bullseye! Your brightest bulb.',none:'No guess, so this bulb stays dark.'}[st] || '';
}
function stringHTML(items,states,o ={}){
const kinds = items.map(x => isMovie(x) &&!x.map?'movie':'price'),dbl = items.findIndex(x => x.double);
const label = esc(stringLabel(states,o.who));
if (!o.one) return `<div class="mystring${o.cls?' ' + o.cls:''}" role="img" aria-label="${label}">` + states.map((st,k) => `<i>${BART.myBulb(kinds[k],st,k === dbl,k)}</i>`).join('') + '</div>';
const cw = 24,W = states.length * cw;
const inner = states.map((st,k) => `<g transform="translate(${k * cw} 0)">${BART.myBulb(kinds[k],st,k === dbl,k).replace(/^<svg[^>]*>/,'').replace(/<\/svg>$/,'')}</g>`).join('');
return `<svg class="mstr${o.cls?' ' + o.cls:''}" viewBox="0 -1 ${W} 33" role="img" aria-label="${label}"><path d="M0 0H${W}" stroke="#2f7d60" stroke-width="2"/>${inner}</svg>`;
}
const countdownHTML = cls => BART.countdown(15,15,cls);
function paintCountdown(box,c,secs){
if (!box) return;
const per = Math.max(.001,(secs || 45) / 15);
const left = c.mode === 'run'?clamp(Math.ceil(c.sec / per - 1e-6),0,15):c.mode === 'open'?15:0;
if (box.dataset.left === String(left) && box.dataset.mode === c.mode) return;
box.dataset.left = String(left);box.dataset.mode = c.mode;
$$('i',box).forEach((b,k) =>{b.className = k < left?'on':'off';});
box.classList.toggle('hot',c.mode === 'run' && c.sec <= 5 && c.sec > 0);
box.setAttribute('aria-label',c.mode === 'up'?"Time's up":`${left} of 15 lights left`);
}
const Glow = (() =>{
let on = GAME.lightShow!== false,last = 0;
function wave(){
$$('.garland').forEach(g =>{g.classList.remove('dim');if (!calmMotion()) restartClass(g,'wave');});
}
function burst({big = true,sound = true,quiet = false}={}){
if (!on || document.hidden) return false;
const t = performance.now();if (t - last < 2000) return false;last = t;
wave();
if (quiet) return true;
if (!calmMotion()){
const w = mk('glow-wash','');w.setAttribute('aria-hidden','true');document.body.appendChild(w);
try{w.animate([{opacity:0},{opacity:big?.9:.5,offset:.35},{opacity:0}],{duration:1700,easing:'ease-in-out',fill:'forwards'});}catch (e){}
setTimeout(() => w.remove(),1800);
}
if (sound) Sfx.lightsOn(big);
return true;
}
function every(minMs,maxMs,opts){
let tm = 0,live = true;
const next = () =>{tm = setTimeout(() =>{if (!live) return;burst(opts);next();},minMs + Math.random() * (maxMs - minMs));};
next();
return () =>{live = false;clearTimeout(tm);};
}
return{burst,wave,every,get on(){return on;},set on(v){on =!!v;}};
})();
function burstHTML(x0,x1,seed){
const r = seeded(seed || 31),w = Math.max(80,x1 - x0);let fx = '';
for (let k = 0;k < 24;k++){
const x = x0 + r() * w,y = -6 + r() * 112,s = 12 + r() * 20;
const st = `left:${x.toFixed(0)}px;top:${y.toFixed(0)}px;--dx:${((r() - .5) * 60).toFixed(0)}px;--dy:${(20 + r() * 50).toFixed(0)}px;animation-delay:${(r() * .5).toFixed(2)}s`;
fx += k % 6 === 4?BART.bauble(s + 6,'fx-drift',st,[BART.RED,'#ffc93c','#2fd67b'][k % 3]):k % 6 === 1?BART.cane(s + 8,'fx-drift',st):(k % 3?BART.flake:BART.glint)(s,'fx-drift',st);
}
return fx;
}
function santaLooksIn(host,still){
if (!host || GAME.santaLooksIn === false || $('.santa-pop',host)) return;
host.classList.add('santa-in');
host.insertAdjacentHTML('beforeend',BART.santaFace('santa-pop' + (still?' still':''),''));
}
Object.assign(ICON,{gift:BART.ICON.gift,snowflake:BART.ICON.snowflake,mitten:BART.ICON.mitten});
const TAG_STRING = '<svg class="tag-string" viewBox="0 0 52 96" aria-hidden="true"><g fill="none" stroke-linecap="round"><path d="M31 92C20 70 30 40 12 12" stroke="#fffaf0" stroke-width="3.5"/><path d="M31 92C20 70 30 40 12 12" stroke="#c8202c" stroke-width="3.5" stroke-dasharray="5 5"/></g><circle cx="12" cy="10" r="5" fill="#ffc93c"/></svg>';
if (GAME.countdownBulbs === false) document.documentElement.classList.add('no-cdl');
const Sfx = (() =>{
let ctx = null,master = null,noiseBuf = null;
let key = 'tpibFam24Q:sound',on = KV.get(key)!== 'off';
function ensure(){
if (!ctx){
const AC = window.AudioContext || window.webkitAudioContext;if (!AC) return null;
ctx = new AC();master = ctx.createGain();master.gain.value = 0.42;master.connect(ctx.destination);
}
if (ctx.state === 'suspended') ctx.resume().catch(() =>{});
return ctx;
}
const live = () => on && ctx && ctx.state === 'running';
function tone({f = 440,f2 = 0,t = 0,d = .2,type = 'sine',v = .2,a = .006,lp = 0}){
if (!live()) return;
const now = ctx.currentTime + t,o = ctx.createOscillator(),g = ctx.createGain();
o.type = type;o.frequency.setValueAtTime(f,now);
if (f2) o.frequency.exponentialRampToValueAtTime(f2,now + d);
g.gain.setValueAtTime(0.0001,now);g.gain.exponentialRampToValueAtTime(v,now + a);g.gain.exponentialRampToValueAtTime(0.0001,now + d);
let n = o;if (lp){const b = ctx.createBiquadFilter();b.type = 'lowpass';b.frequency.value = lp;o.connect(b);n = b;}
n.connect(g);g.connect(master);o.start(now);o.stop(now + d + .05);
}
function noise({t = 0,d = .1,v = .2,hp = 800,lp = 6000}){
if (!live()) return;
if (!noiseBuf){noiseBuf = ctx.createBuffer(1,ctx.sampleRate,ctx.sampleRate);const c = noiseBuf.getChannelData(0);for (let i = 0;i < c.length;i++) c[i] = Math.random() * 2 - 1;}
const now = ctx.currentTime + t,s = ctx.createBufferSource();s.buffer = noiseBuf;
const h = ctx.createBiquadFilter();h.type = 'highpass';h.frequency.value = hp;
const l = ctx.createBiquadFilter();l.type = 'lowpass';l.frequency.value = lp;
const g = ctx.createGain();g.gain.setValueAtTime(v,now);g.gain.exponentialRampToValueAtTime(0.0001,now + d);
s.connect(h);h.connect(l);l.connect(g);g.connect(master);s.start(now);s.stop(now + d + .05);
}
function bell(t = 0,v = .05){
noise({t,d:.07,v,hp:6000,lp:10000});
[2600,4100,5300].forEach(f => tone({f,t,d:.09,v:v * .6,a:.002}));
}
function shake(n,v0,v1,t0 = 0,span = 0){
for (let k = 0;k < n;k++) bell(t0 + (span?span * k / Math.max(1,n - 1):k * .06) + Math.random() * .015,v0 + (v1 - v0) * (n > 1?k / (n - 1):0));
}
function struck(f,t,d,v,pv){tone({f,t,d,v,a:.004});tone({f:f * 2.76,t,d:d * .6,v:pv,a:.003});}
return{
unlock(){ensure();},
ring(){[0,.9].forEach(o => [659.25,987.77,1318.5,987.77].forEach((f,i) =>{tone({f,t:o + i * .12,d:.34,v:.12});tone({f:f * 2,t:o + i * .12,d:.12,v:.025});}));},
hangup(){tone({f:620,d:.16,type:'triangle',v:.09});tone({f:465,t:.2,d:.22,type:'triangle',v:.09});},
get ready(){return!!ctx && ctx.state === 'running';},
get on(){return on;},
set on(v){on =!!v;KV.set(key,on?'on':'off');if (on) ensure();},
useKey(k){key = k;on = KV.get(k)!== 'off';},
pop(){bell(0,.05);},
whoosh(){struck(1568,0,.5,.09,.03);struck(1318.5,.16,.5,.09,.03);},
doorBell(){struck(1568,0,.5,.09,.03);struck(1318.5,.16,.5,.09,.03);},
tick(hot){tone({f:hot?3000:2400,d:.05,type:'triangle',v:.05});noise({d:.02,v:.02,hp:5000,lp:9000});},
buzzer(){tone({f:110,d:.6,type:'triangle',v:.1,lp:700});tone({f:116,d:.6,type:'triangle',v:.1,lp:700});},
drumroll(sec = 1.5){const n = Math.floor(sec * 18);for (let i = 0;i < n;i++) bell(i / 18 + Math.random() * .01,.015 + .045 * (i / Math.max(1,n - 1)));},
sting(){
[196,293.66,392,587.33].forEach(f =>{tone({f,d:1.4,type:'triangle',v:.05,a:.01});tone({f:f * 2,d:1.2,type:'triangle',v:.025,a:.01});});
shake(4,.05,.04,.12);
},
chime(){[784,988,1319].forEach((f,i) => tone({f,t:i * .09,d:.55,v:.11}));},
rise(){tone({f:220,f2:660,d:.7,type:'triangle',v:.08});},
creak(){[0,.06,.13].forEach(t => noise({t,d:.18,v:.06,hp:1800,lp:5000}));},
whir(sec){
if (!live() ||!(sec > 0)) return;
if (!noiseBuf){noiseBuf = ctx.createBuffer(1,ctx.sampleRate,ctx.sampleRate);const c = noiseBuf.getChannelData(0);for (let i = 0;i < c.length;i++) c[i] = Math.random() * 2 - 1;}
const now = ctx.currentTime,src = ctx.createBufferSource();src.buffer = noiseBuf;src.loop = true;
const bp = ctx.createBiquadFilter();bp.type = 'bandpass';bp.frequency.value = 900;bp.Q.value = 1.4;
const g = ctx.createGain();g.gain.setValueAtTime(.0001,now);g.gain.exponentialRampToValueAtTime(.07,now + .3);g.gain.setValueAtTime(.07,now + Math.max(.35,sec * .45));g.gain.exponentialRampToValueAtTime(.0001,now + sec);
src.connect(bp);bp.connect(g);g.connect(master);src.start(now);src.stop(now + sec + .05);
},
clunk(level){
const f = level === 2?196:level === 1?330:262;
tone({f,f2:f * .45,d:level === 2?.3:.17,v:level === 2?.3:.2,a:.002});
tone({f:level === 2?1047:1568,d:.25,v:.05,a:.003});
noise({d:.03,v:.08,hp:3000,lp:12000});
},
tickSoft(){tone({f:2400,d:.03,type:'triangle',v:.03});},
ding(){tone({f:2093,d:.4,v:.05});tone({f:5777,d:.15,v:.015});},
shopChime(){
[[1,2.4,.06],[2,2,.04],[3,1.6,.025],[4.2,1.2,.015]].forEach(([m,d,v]) => tone({f:330 * m,d,v,a:.005}));
},
slam(){
tone({f:82,f2:40,d:.4,v:.24,a:.002});
noise({d:.3,v:.12,hp:30,lp:500});
noise({t:.04,d:.5,v:.03,hp:3000,lp:8000});
},
flutter(){shake(12,.04,.01,0,.7);},
santa(){bell(0,.05);bell(.12,.05);},
drop(){tone({f:196,f2:147,d:.18,v:.08});},
fanfare(){
[[392,0],[523.25,.14],[659.25,.28],[783.99,.42],[659.25,.62],[783.99,.74]].forEach(([f,t]) =>{struck(f,t,.34,.06,.02);tone({f:f / 2,t,d:.34,type:'triangle',v:.05});});
struck(1046.5,.9,1.2,.06,.02);tone({f:523.25,t:.9,d:1.2,type:'triangle',v:.05});
},
lightsOn(big = true){
const v = big?1:.5;
for (let k = 0;k < 12;k++){const t = k * .8 / 11;tone({f:900 + (2400 - 900) * k / 11,t,d:.03,type:'triangle',v:.03 * v});noise({t,d:.02,v:.03 * v,hp:3000,lp:9000});}
tone({f:110,t:.8,d:.6,v:.04 * v,a:.05});
},
swell(sec = 2.5){
[98,146.83,196].forEach(f => tone({f,d:sec + .3,type:'triangle',v:.03,a:sec * .85,lp:900}));
},
boom(t = 0){
noise({t,d:.32,v:.13,hp:120,lp:2200});tone({f:150,f2:55,t,d:.32,v:.11,a:.003});
for (let k = 0;k < 9;k++) noise({t:t + .22 + k * .045 + Math.random() * .03,d:.03,v:.035,hp:2600,lp:8000});
}
};
})();
function hash32(...parts){
let h = 2166136261 >>> 0;
for (const ch of parts.join('|')){h ^= ch.charCodeAt(0);h = Math.imul(h,16777619);}
return h >>> 0;
}
function seeded(seed){
let a = seed >>> 0;
return () =>{a = (a + 0x6D2B79F5) >>> 0;let t = a;t = Math.imul(t ^ (t >>> 15),t | 1);t ^= t + Math.imul(t ^ (t >>> 7),t | 61);return ((t ^ (t >>> 14)) >>> 0) / 4294967296;};
}
const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
const calmMotion = () => motionQuery.matches;
const Effects = (() =>{
const active = new Set();
let announceTimer = 0;
function animate(node,frames,options,remove = false){
if (!node ||!node.isConnected || calmMotion() || document.hidden ||!node.animate){if (remove && node) node.remove();return;}
const a = node.animate(frames,{duration:550,easing:'cubic-bezier(.16,1,.3,1)',...options});
const clean = () =>{active.delete(a);if (remove) node.remove();};
a.onfinish = clean;a.oncancel = clean;active.add(a);
return a;
}
function clear(){
[...active].forEach(a => a.cancel());
$$('.confetti, .fireworks, .glow-wash').forEach(n => n.remove());
}
function sync(){
const reduced = calmMotion();
document.documentElement.dataset.effects = reduced?'reduced':'full';
if (reduced){
clear();
$$('.show-spark, .confetti, .fireworks, .glow-wash').forEach(n => n.remove());
}
}
function init(role){
const status = mk('show-sr','');status.id = 'show-status';status.setAttribute('role','status');status.setAttribute('aria-live','polite');status.setAttribute('aria-atomic','true');document.body.appendChild(status);
if (motionQuery.addEventListener) motionQuery.addEventListener('change',sync);
const visibility = () =>{document.documentElement.dataset.pageHidden = String(document.hidden);if (document.hidden) clear();};
document.addEventListener('visibilitychange',visibility);visibility();sync();
}
function enter(el,phase){
clear();document.body.dataset.showPhase = phase || '';
el.classList.add('fx-entered');
animate(el,[{opacity:.25},{opacity:1}],{duration:320});
const scene = el.matches('.p-scene, .s-scene');
const targets = scene?$$('.pi-left, .pi-q, .pi-buy, .pdp-img, .sc-name, .pdp-q, .pdp-buy',el)
:Array.from(el.children).filter(n =>!n.matches('.fin-banner, .pf-stage, .pf-you, .pf-rest'));
targets.slice(0,8).forEach((n,k) =>{
if (n.matches('.podium, .rest, .spot, .hushlay, .champ-q, .dim, .studio-award > :is(.award-mast, .award-spread, .stage-curtains, .stage-front)')) return;
animate(n,[{opacity:0,transform:'translateY(16px)'},{opacity:1,transform:'translateY(0)'}],{duration:600,delay:Math.min(k * 65,260),fill:'backwards'});
});
}
function announce(text){
const status = $('#show-status');if (!status) return;
clearTimeout(announceTimer);status.textContent = '';
announceTimer = setTimeout(() =>{status.textContent = text;},80);
}
function sparkle(node,count = 10){
if (!node || calmMotion() || document.hidden) return;
const r = node.getBoundingClientRect();
if (r.bottom < 0 || r.top > innerHeight) return;
const x = clamp(r.left + r.width / 2,20,innerWidth - 20),y = clamp(r.top + r.height / 2,20,innerHeight - 20);
for (let k = 0;k < Math.min(count,innerWidth < 600?12:20);k++){
const n = mk('show-spark',k % 3?ICON.star:ICON.snowflake);n.setAttribute('aria-hidden','true');
n.style.left = x + 'px';n.style.top = y + 'px';n.style.color = ['#ffe08a','#ffffff','#ff6b5e'][k % 3];
document.body.appendChild(n);
const a = (k / count * 2 * Math.PI),d = 35 + k % 4 * 14;
animate(n,[{opacity:0,transform:'translate(-50%,-50%) scale(.3)'},{opacity:1,offset:.15},
{opacity:0,transform:`translate(${Math.cos(a) * d}px,${Math.sin(a) * d - 20}px) scale(.4) rotate(${k * 32}deg)`}],{duration:650 + k % 3 * 100,easing:'cubic-bezier(.15,.6,.3,1)'},true);
}
}
function label(el,text){
const n = $('.pi-pl, .pdp-pl',el);
if (n && n.firstChild) n.firstChild.textContent = text;
}
function revealing(el){label(el,'Revealing the price…');}
function landed(el,res,instant = false){
label(el,'The actual price');
if (!instant) sparkle($('.pi-price, .pdp-price',el),14);
}
return{init,enter,animate,sparkle,announce,revealing,landed,clear};
})();
const FINE_POINTER =!!(window.matchMedia && matchMedia('(hover: hover) and (pointer: fine)').matches);
const restartClass = (node,cls) =>{if (!node) return;node.classList.remove(cls);void node.offsetWidth;node.classList.add(cls);};
const activeCounts = new WeakMap();
function countUp(node,from,to,ms = 900){
if (!node) return;
activeCounts.get(node)?.();
if (calmMotion() || document.hidden ||!(to > from)){node.textContent = fmtPts(to);return;}
const t0 = performance.now();
let frame = 0;
const timer = setTimeout(finish,ms);
function finish(){
clearTimeout(timer);
cancelAnimationFrame(frame);
node.textContent = fmtPts(to);
activeCounts.delete(node);
}
activeCounts.set(node,finish);
(function step(t){
if (t >= t0 + ms ||!node.isConnected){finish();return;}
const k = clamp((t - t0) / ms,0,1),e = 1 - Math.pow(1 - k,3);
node.textContent = fmtPts(from + (to - from) * e);
frame = requestAnimationFrame(step);
})(t0);
}
function factBoxHTML(it,i){
const [f1,f2] = (!isMovie(it) && it.facts) || [];
if (!f1) return '';
return i % 2 === 0
?`<div class="wdg facts chatw" aria-live="polite"><div class="hd"><span class="av">${BART.ELF}</span><span class="hn">Night-shift elf</span><i class="dot"></i><small>up late</small></div>
        <div class="bd"><div class="typing t1"><i></i><i></i><i></i></div><p class="msg m1"><b>Psst, between us:</b> ${esc(f1.a)}</p>${f2?`<div class="typing t2"><i></i><i></i><i></i></div><p class="msg m2">${esc(f2.a)}</p>`:''}</div></div>`
:`<div class="wdg facts qaw" aria-live="polite"><div class="hd"><span class="av q">${ICON.question}</span><span class="hn">Customer questions</span></div>
        <div class="bd"><div class="qa m1"><div class="q">${esc(f1.q)}</div><p>${esc(f1.a)}</p></div>${f2?`<div class="qa m2"><div class="q">${esc(f2.q)}</div><p>${esc(f2.a)}</p></div>`:''}</div></div>`;
}
function runFacts(box,it,i,shownAt,later,isGuessing,onSay){
if (!box) return;
const chat = i % 2 === 0,f2 = (it.facts || [])[1];
const e = store.serverNow() - (shownAt || store.serverNow());
const at = (ms,fn) =>{
if (ms - e <= -400) fn(true);
else later(ms - e,() =>{if (isGuessing()) fn(false);});
};
const say = (cls,late) =>{box.classList.add(cls);if (!late && onSay) onSay();};
at(3500,() => box.classList.add('on'));
if (chat){at(4800,late => say('s1',late));if (f2){at(9000,() => box.classList.add('w2'));at(10300,late => say('s2',late));}}
else{at(3700,late => say('s1',late));if (f2) at(10000,late => say('s2',late));}
}
function factDock(scene,box){
if (!box) return null;
const chat = box.classList.contains('chatw');
const dock = document.createElement('div');
dock.className = 'fact-dock';
dock.innerHTML = `<button type="button" class="fact-fab${chat?'':' q'}" aria-expanded="false" aria-controls="fact-pop" hidden>
    <span class="av" aria-hidden="true">${chat?BART.ELF:ICON.question}</span><span class="fab-label">${chat?'Night-shift elf':'Customer questions'}</span><span class="badge" aria-hidden="true"></span></button>`;
const fab = dock.firstElementChild;
box.id = 'fact-pop';
const hd = box.querySelector('.hd');
if (hd) hd.insertAdjacentHTML('beforeend','<button type="button" class="fact-x" aria-label="Close"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"/></svg></button>');
dock.appendChild(box);
let seen = 0,open = false;
const said = () => (box.classList.contains('s1')?1:0) + (box.classList.contains('s2')?1:0);
const paint = () =>{
const live = box.classList.contains('on') &&!box.classList.contains('gone') &&!scene.classList.contains('revealing');
if (!live) open = false;
if (open) seen = said();
const fresh = open?0:said() - seen;
fab.hidden =!live;
box.classList.toggle('open',open);dock.classList.toggle('open',open);
fab.classList.toggle('new',fresh > 0);
fab.querySelector('.badge').textContent = fresh > 0?String(fresh):'';
fab.setAttribute('aria-expanded',String(open));
fab.setAttribute('aria-label',(chat?'Night-shift elf':'Customer questions') + (fresh > 0?`: ${fresh} new`:'') + (open?' (open)':''));
};
fab.addEventListener('click',() =>{open =!open;paint();});
box.addEventListener('click',e =>{if (e.target.closest('.fact-x')){open = false;paint();fab.focus();}});
const mo = new MutationObserver(paint);
mo.observe(box,{attributes:true,attributeFilter:['class']});
mo.observe(scene,{attributes:true,attributeFilter:['class']});
paint();
return{mount(){document.body.appendChild(dock);paint();},remove(){mo.disconnect();dock.remove();}};
}
function confetti(dur = 6500,count = 170){
if (calmMotion() || document.hidden) return;
const cv = document.createElement('canvas');cv.className = 'confetti';document.body.appendChild(cv);
const c = cv.getContext('2d'),dpr = Math.min(2,window.devicePixelRatio || 1);
cv.width = innerWidth * dpr;cv.height = innerHeight * dpr;
const cols = ['#e5383b','#ffc93c','#2fd67b','#fff6e3','#c8202c','#ffe08a'];
count = Math.min(count,innerWidth < 600?110:180);
const P = Array.from({length:count},() => ({x:Math.random() * cv.width,y:-Math.random() * cv.height * .7,vx:(Math.random() - .5) * 2.2 * dpr,vy:(2 + Math.random() * 3) * dpr,
a:Math.random() * 6.3,va:(Math.random() - .5) * .2,s:(7 + Math.random() * 9) * dpr,flake:Math.random() < .3,col:cols[Math.floor(Math.random() * cols.length)]}));
const t0 = performance.now();let previousFrame = t0;
(function frame(t){
if (!cv.isConnected || calmMotion() || document.hidden){cv.remove();return;}
const dt = Math.min(2,(t - previousFrame) / (1000 / 60));previousFrame = t;
c.clearRect(0,0,cv.width,cv.height);c.globalAlpha = clamp((dur - (t - t0)) / 1200,0,1);
for (const p of P){
p.x += p.vx * dt;p.y += p.vy * dt;p.vy += .03 * dpr * dt;p.a += p.va * dt;
c.save();c.translate(p.x,p.y);c.rotate(p.a);
if (p.flake){
const s = p.s * .5;c.strokeStyle = '#ffffff';c.lineWidth = Math.max(1,s * .22);c.lineCap = 'round';c.beginPath();
for (let k = 0;k < 3;k++){const a = k * Math.PI / 3;c.moveTo(-Math.cos(a) * s,-Math.sin(a) * s);c.lineTo(Math.cos(a) * s,Math.sin(a) * s);}
c.stroke();
}else{c.fillStyle = p.col;c.fillRect(-p.s / 2,-p.s / 4,p.s,p.s / 2);}
c.restore();
}
if (t - t0 < dur) requestAnimationFrame(frame);else cv.remove();
})(t0);
}
function fireworks(points,dur = 3200){
if (calmMotion() || document.hidden ||!points.length) return;
const cv = document.createElement('canvas');cv.className = 'fireworks';document.body.appendChild(cv);
const c = cv.getContext('2d'),dpr = Math.min(2,window.devicePixelRatio || 1),sz = clamp(innerWidth / 1100,.6,1.6);
cv.width = innerWidth * dpr;cv.height = innerHeight * dpr;
const cols = ['#ffc93c','#ff4438','#2fd67b','#fff3d6','#ffe08a','#ff8a2a'],P = [];
points.forEach(([x,y,delay],k) =>{
const c1 = cols[k % cols.length],c2 = cols[(k + 2) % cols.length];
for (let n = 0;n < (innerWidth < 600?48:80);n++){
const a = Math.random() * Math.PI * 2,sp = (1.8 + Math.random() * 4.4) * dpr * sz;
P.push({x:x * dpr,y:y * dpr,vx:Math.cos(a) * sp,vy:Math.sin(a) * sp,life:1,decay:.011 + Math.random() * .012,col:Math.random() < .72?c1:c2,at:delay || 0,r:(1.3 + Math.random() * 1.9) * dpr * sz});
}
});
const t0 = performance.now();let previousFrame = t0;
(function frame(t){
if (!cv.isConnected || calmMotion() || document.hidden){cv.remove();return;}
const el = t - t0,dt = Math.min(2,(t - previousFrame) / (1000 / 60));previousFrame = t;
c.globalCompositeOperation = 'destination-out';c.fillStyle = 'rgba(0,0,0,.28)';c.fillRect(0,0,cv.width,cv.height);
c.globalCompositeOperation = 'lighter';
for (const p of P){
if (el < p.at || p.life <= 0) continue;
p.x += p.vx * dt;p.y += p.vy * dt;p.vx *= Math.pow(.984,dt);p.vy = p.vy * Math.pow(.984,dt) + .05 * dpr * sz * dt;p.life -= p.decay * dt;
c.globalAlpha = Math.max(0,p.life);c.fillStyle = p.col;c.beginPath();c.arc(p.x,p.y,p.r,0,6.283);c.fill();
}
if (el < dur) requestAnimationFrame(frame);else cv.remove();
})(t0);
}
function momentOf(res,pid){
if (!res || isMovieRes(res) ||!res.scores ||!res.scores[pid] ||!(res.scores[pid].g > 0) ||!(res.price > 0)) return null;
if (res.bull && res.bull[pid]) return 'bull';
if (res.closest && res.closest[pid]) return 'close';
const gs = ents(res.scores).filter(([,s]) => s.g > 0);
if (gs.length < 3) return null;
const off = g => Math.abs(Math.log(g / res.price)),far = Math.max(...gs.map(([,s]) => off(s.g)));
return far > 0 && off(res.scores[pid].g) >= far - 1e-9?'far':null;
}
const COAL_SVG = '<svg class="mm-coal" viewBox="0 0 140 104" aria-hidden="true">' +
'<path d="M16 66 L26 34 L50 16 L80 12 L108 22 L126 46 L120 76 L94 94 L56 96 L28 86 Z" fill="#1d1e23"/>' +
'<path d="M26 34 L50 16 L60 44 L34 56 Z" fill="#3b3d46"/><path d="M50 16 L80 12 L74 40 L60 44 Z" fill="#4a4c57"/>' +
'<path d="M80 12 L108 22 L92 46 L74 40 Z" fill="#33353d"/><path d="M108 22 L126 46 L104 58 L92 46 Z" fill="#26272e"/>' +
'<path d="M34 56 L60 44 L66 70 L40 78 Z" fill="#2b2c33"/><path d="M60 44 L74 40 L92 46 L88 70 L66 70 Z" fill="#363842"/>' +
'<path d="M92 46 L104 58 L120 76 L94 94 L88 70 Z" fill="#202127"/><path d="M16 66 L34 56 L40 78 L28 86 Z" fill="#17181c"/>' +
'<path d="M40 78 L66 70 L88 70 L94 94 L56 96 Z" fill="#141519"/>' +
'<path d="M54 22 L64 20 M83 18 L95 23 M38 40 L44 36 M70 48 L78 47" stroke="#9aa0ad" stroke-width="2.4" stroke-linecap="round" opacity=".75"/>' +
'<circle cx="62" cy="27" r="2.2" fill="#fff" opacity=".85"/><circle cx="100" cy="36" r="1.6" fill="#fff" opacity=".7"/></svg>';
function meMoment(kind,opt ={}){
if (!kind || document.hidden) return;
$$('.me-moment').forEach(n => n.remove());
const calm = calmMotion();
const words = kind === 'far'?[opt.soFar?'Furthest off so far!':'Furthest off!',"Santa's leaving you a lump of coal."]
:kind === 'bull'?['Bullseye!','Right on the money' + (opt.bonus?' · +' + fmtPts(opt.bonus) + ' bonus':'')]
:kind === 'fast'?['Quickest draw!','The fastest right answer · ' + (+opt.secs || 0).toFixed(1) + ' s']
:opt.soFar?['Closest so far!',"Nobody's been closer yet"]
:['Closest guess!',opt.bonus?'+' + fmtPts(opt.bonus) + ' bonus':'Nobody was closer'];
const art = kind === 'far'
?'<div class="mm-coal-drop">' + COAL_SVG + '<i class="mm-soot s1"></i><i class="mm-soot s2"></i><i class="mm-soot s3"></i></div>'
:'<div class="mm-rays"></div><div class="mm-badge"><svg class="mm-star" viewBox="0 0 24 24" aria-hidden="true"><path d="' + BART.starPath(12,12.6,11.4,4.8,5) + '"/></svg></div>';
const n = mk('me-moment mm-' + kind + (calm?' calm':''),'<div class="mm-glow"></div>' + art + '<div class="mm-words"><b>' + esc(words[0]) + '</b><span>' + esc(words[1]) + '</span></div>');
n.setAttribute('aria-hidden','true');
document.body.appendChild(n);
Effects.announce(words[0] + ' ' + words[1]);
setTimeout(() => n.remove(),3100);
if (calm || kind === 'far') return;
setTimeout(() =>{
if (!n.isConnected) return;
confetti(kind === 'bull'?2600:1900,kind === 'bull'?90:60);
if (kind === 'bull') fireworks([[innerWidth / 2,innerHeight * .34,0],[innerWidth * .24,innerHeight * .42,260],[innerWidth * .76,innerHeight * .4,480]],2000);
},380);
}
function winMoment({name,icon,pts,shared}){
if (document.hidden) return;
$$('.win-moment').forEach(n => n.remove());
const r = seeded(hash32('snow globe',name));
const flakes = Array.from({length:36},() => '<i style="--x:' + (6 + r() * 88).toFixed(1) + '%;--s:' + (2.5 + r() * 4.5).toFixed(1) + 'px;--d:' + (2.6 + r() * 2.8).toFixed(2) + 's;--w:' + (-r() * 5).toFixed(2) + 's;--dx:' + Math.round(r() * 34 - 17) + 'px"></i>').join('');
const n = mk('win-moment','<div class="wm-dim"></div><div class="wm-spot"></div><div class="wm-rays"></div>' +
'<div class="wm-stage"><div class="wm-globe"><div class="wm-glow"></div><div class="wm-art"></div><div class="wm-snow"><div class="wm-fl">' + flakes + '</div></div><div class="wm-shine"></div></div>' +
'<div class="wm-words"><p class="wm-kick">' + (shared?'You share':'You won') + '</p><h2 class="wm-title">The After Dark<br>Snow Globe</h2>' +
'<p class="wm-name">' + (icon?'<i class="wm-ic" aria-hidden="true">' + icon + '</i>':'') + '<b>' + esc(name) + '</b></p><p class="wm-pts">' + fmtPts(pts) + ' points</p></div></div>' +
'<button type="button" class="wm-close">Tap to continue</button>');
n.setAttribute('role','dialog');n.setAttribute('aria-label',(shared?'You share':'You won') + ' the After Dark Snow Globe');
if (calmMotion()) n.classList.add('calm');
document.body.appendChild(n);
Effects.announce((shared?'You share':'You won') + ' the After Dark Snow Globe!');
let closed = false;
const close = () =>{if (closed) return;closed = true;n.classList.add('out');setTimeout(() => n.remove(),650);};
n.addEventListener('click',close);
setTimeout(close,8600);
if (calmMotion()) return;
setTimeout(() =>{
if (!n.isConnected || closed) return;
const g = $('.wm-globe',n).getBoundingClientRect(),x = g.left + g.width / 2,y = g.top + g.height * .3;
fireworks([[x,y - g.height * .25,0],[x - g.width * .6,y + g.height * .05,320],[x + g.width * .6,y - g.height * .05,620],[x - g.width * .2,y - g.height * .55,980],[x + g.width * .3,y - g.height * .5,1300]],3400);
confetti(5600,120);
},1750);
}
function awardStage(list,title,sub,live = false){
const winners = list.filter(entry => entry.rank === 1 && entry.total > 0);
const names = winners.map(entry => entry.name);
const plural = names.length > 1;
const label = live?(plural?'Sharing the lead':'Currently in the lead')
:plural?'Sharing the After Dark Snow Globe':'The After Dark Snow Globe goes to';
const headline = names.length?joinNames(names,3):list.length?'No points scored':'No players this time';
const waiting = live?'Counting the scores…':'And the champion is…';
const PAPER = [[2,'stars'],[0,'botanical'],[1,'tartan']];
const print = k => `<svg class="pod-print" aria-hidden="true"><g transform="scale(1.9)"><rect width="100%" height="100%" fill="url(#wrap-${PAPER[k][1]})"/></g></svg>`;
const top = list.slice(0,3),solo = winners.length === 1;
const step = (e,k) =>!e?'':`<div class="pod-step p${k + 1}" data-rank="${e.rank}" hidden><div class="pod-who">${e.icon && BART.ICON[e.icon]?'<i class="pod-ic" aria-hidden="true">' + BART.ICON[e.icon] + '</i>':''}<b class="pod-name">${esc(e.name)}</b><span class="pod-pts">${fmtPts(e.total)} <small>pts</small></span></div><div class="pod-block wrap-${PAPER[k][0]}">${print(k)}<i class="pod-lid">${print(k)}</i>${BART.BOW}<span class="pod-place">${ordinal(e.rank)}</span></div></div>`;
const podium = top.length?`<div class="pod${top.length < 3?' n' + top.length:''}${solo?' solo':''}">${step(top[1],1)}${step(top[0],0)}${step(top[2],2)}</div>`:'';
return `<div class="award-mast fn-title"><h2>${esc(title)}</h2><p>${esc(sub)}</p></div>${podium}
    <div class="award-spread"><div class="award-globe" role="img" aria-label="A golden star lights up a snow-covered Christmas village inside a painted prize snow globe."><i aria-hidden="true"></i></div>
    <div class="award-citation"><div class="award-wait"><p>${waiting}</p></div>
    <div class="award-winner" hidden><p class="award-kicker">${names.length?label:'After Dark Snow Globe'}</p>
      <h3${headline.length > 28?' class="many-names"':headline.length > 11?' class="long-name"':''}>${solo && winners[0].icon && BART.ICON[winners[0].icon]?'<i class="aw-ic" aria-hidden="true">' + BART.ICON[winners[0].icon] + '</i>':''}${esc(headline)}</h3>
      ${winners.length?`<p class="award-tally"><b>${fmtPts(winners[0].total)}</b> points${plural?' each':''}</p>`:''}</div></div></div>`;
}
function awardBoard(list,limit,personal,count = list.length){
const shown = list.slice(0,limit);
if (personal &&!shown.some(entry => entry.pid === personal.pid)) shown.push(personal);
if (count <= 1 ||!shown.length) return '';
return `<section class="award-board"><h3>Honor roll</h3><ol>${shown.map(e =>
`<li class="award-standing" data-rank="${e.rank}" data-total="${e.total}" hidden>
      <span class="award-place">${ordinal(e.rank)}</span><b class="award-name">${esc(e.name)}</b>
      <span class="award-score">${fmtPts(e.total)} <small>pts</small></span></li>`).join('')}</ol>
    ${count > shown.length?`<p class="award-more">Showing ${shown.length} of ${count} players</p>`:''}</section>`;
}
function openAward(el,list,st,later,{sound = false,onWin,live = false,lead = 0}={}){
const elapsed = store.serverNow() - (st.at || 0),plan = podiumPlan(list.length,lead);
const rankIsIn = rank => $$('.award-standing[data-rank="' + rank + '"], .pod-step[data-rank="' + rank + '"]',el).length > 0;
const at = (ms,callback) =>{
if (elapsed >= ms) callback(true);
else later(ms - elapsed,() => callback(false));
};
const revealRank = rank =>{
$$('.award-standing[data-rank="' + rank + '"], .pod-step[data-rank="' + rank + '"]',el).forEach(n =>{n.hidden = false;});
};
const lower = $$('.award-standing',el).filter(n => Number(n.dataset.rank) > 3);
lower.forEach(n => at(plan.restAt,() =>{n.hidden = false;}));
for (const [rank,time] of [[3,plan.third],[2,plan.second]]){
at(time,late =>{
revealRank(rank);
if (!late && sound && rankIsIn(rank)) Sfx.ding();
});
}
at(plan.hush,late =>{
if (elapsed >= plan.champ) return;
el.classList.add('award-hush');
if (!late && sound && list.length) Sfx.swell((plan.champ - plan.hush) / 1000);
});
at(plan.champ,late =>{
el.classList.remove('award-hush');
el.classList.add('crowned');
revealRank(1);
$('.award-wait',el).hidden = true;
$('.award-winner',el).hidden = false;
const mine = $('.pf-you',el);
if (mine) mine.hidden = false;
const names = list.filter(e => e.rank === 1 && e.total > 0).map(e => e.name);
if (late ||!names.length) return;
Effects.announce(`${live?'Currently leading':'After Dark Snow Globe'}: ${joinNames(names)}. ${fmtPts(list[0].total)} points.`);
if (sound) Sfx.fanfare();
if (calmMotion()) return;
Glow.burst({big:true,sound:false});
const r = $('.award-globe',el).getBoundingClientRect(),x = r.left + r.width * .51,y = r.top + r.height * .22;
fireworks([[x,y,0],[x - r.width * .22,y + r.height * .12,350],[x + r.width * .23,y + r.height * .07,650]],2200);
confetti(3800,innerWidth < 600?55:120);
if (onWin) onWin();
});
}
const CURTAIN ={close:800,open:1900,done:2900,lead:2600};
function curtainCall(el,elapsed,later,sound){
const at = (ms,fn) =>{if (elapsed >= ms) fn(true);else later(ms - elapsed,() => fn(false));};
at(CURTAIN.close,() => el.classList.add('cur-set'));
if (calmMotion() || elapsed >= CURTAIN.done) return;
el.style.setProperty('--cur-at',-elapsed + 'ms');
el.classList.add('cur-run');
at(CURTAIN.done + 60,() => el.classList.remove('cur-run'));
if (!sound) return;
if (elapsed < 300) later(Math.max(0,-elapsed),() => Sfx.flutter());
at(CURTAIN.close,late =>{if (!late) Sfx.drumroll((CURTAIN.open - CURTAIN.close) / 1000);});
at(CURTAIN.open,late =>{if (!late) Sfx.sting();});
}
function podiumPlan(n,lead = 0){
const rest = clamp(n - 3,0,3),restAt = 420 + lead,step = 180;
const third = restAt + rest * step + (rest?500:300),second = third + (n >= 3?1500:0);
const hush = second + (n > 1?650:0),champ = hush + 1450;
return{rest,restAt,step,third,second,hush,champ,done:champ + 1800};
}
function verdictHTML(g,p){
if (!(g > 0)) return "You didn't guess this one.";
const d = g - p;
if (Math.abs(d) < 0.005) return '<span class="hot">Right on the money!</span>';
return `<b>${esc(fmtMoney(Math.abs(d)))}</b> ${d > 0?'over':'under'} the price`;
}
const N_ITEMS = ITEMS.length;
const ORIGINAL_FAMILY=ITEMS.filter(it=>it.id<725);
const isMovie = it =>!!it && it.kind === 'movie';
const LETTERS = 'ABCD';
const itemTitle = it =>!it?'':it.map?'Map: ' + it.film:isMovie(it)?'Trivia: ' + it.film:it.name;
const typeLabel = it => it && it.map?'Map question':isMovie(it)?TYPE_LABEL.movie:TYPE_LABEL[it.type] || '';
const pickOf = g =>{const v = g && +g.v;return Number.isInteger(v) && v >= 1 && v <= 4?v:0;};
const rightPick = it => (it && Number.isInteger(it.answer)?clamp(it.answer,0,3):0) + 1;
const answerText = it => it && it.map?it.map.states.map((s,k) => (k + 1) + ' ' + s).join(' · '):LETTERS[rightPick(it) - 1] + ' · ' + ((it.choices || [])[rightPick(it) - 1] || '');
const kindCount = (items,i) =>{const mv = isMovie(items[i]);let n = 0,at = 0;items.forEach((x,k) =>{if (isMovie(x) === mv){n++;if (k <= i) at = n;}});return{at,n};};
const clockSecsFor = (it,set) => isMovie(it)?(it.map?Math.max(set.movieTimer || 0,it.map.secs || 90):set.movieTimer):set.timer;
function closeness(guess,price){
if (!(guess > 0) ||!(price > 0)) return 0;
const r = Math.abs(Math.log(guess / price));
return Math.round(GAME.maxPoints * Math.max(0,1 - r / Math.log(GAME.zeroAtRatio)));
}
const ENCORE_BY_ID ={};
ENCORE_ITEMS.forEach(it =>{ENCORE_BY_ID[it.id] = it;});
const RETIRED_ROOM_ITEMS ={
15:{
id:15,kind:"price",type:"retail",
name:"6-Foot Aluminum Festivus Pole",
subtitle:"Floor model with base · The Wagner Companies",
question:"What does the maker charge for a 6-foot aluminum Festivus pole?",
price:80.6,
facts:[
{q:"Where does Festivus come from?",a:"Frank Costanza put up the plain pole in a 1997 episode of Seinfeld. Festivus is celebrated on December 23."},
{q:"Who makes these?",a:"The Wagner Companies of Milwaukee started selling Festivus poles online in 2005."}
],
reveal:"It's six feet of bare aluminum, 6.5 pounds, base included. The 32-inch tabletop model is $35.88.",
fine:"Wagner Companies listing, Nov 18, 2026",
recheck:"Reload the Wagner listing and read 'List Price'. It was $80.60 each on Nov 18, 2026. Ignore the bulk prices for 25 or more.",
link:"https://shop.wagnercompanies.com/festivus-pole-fest21940-72",
photo:"img/15-festivus-pole.jpg",photoFit:"contain",
alt:"A plain aluminum pole standing upright on a small metal base",
art:"snowflake",
band:"$20 to $200",film:null
},
112:{
"id":112,
"kind":"movie",
"difficulty":"easy",
"film":"The Santa Clause",
"year":1994,
"question":"In which movie does Scott Calvin put on Santa’s suit after a Christmas Eve mishap?",
"clue":{
"card":"trivia",
"picture":112,
"alt":"A folded red Santa suit, brass buckle and an envelope.",
"hint":"Tim Allen plays Scott in this 1994 film."
},
"choices":[
"The Santa Clause",
"Home Alone",
"Jingle All the Way",
"National Lampoon's Christmas Vacation"
],
"answer":0,
"reveal":"Disney says makeup and padded suits took Tim Allen from a 32-inch waist to a 53-inch one for the role.",
"fine":"Sources: D23 (Disney), Santa Clause, The (film); Wikipedia, The Santa Clause. Checked Nov 18, 2026."
},
113:{
"id":113,
"kind":"movie",
"difficulty":"medium",
"film":"It's a Wonderful Life",
"year":1946,
"question":"In which film does the angel Clarence leave George Bailey a copy of Tom Sawyer?",
"clue":{
"card":"trivia",
"picture":120,
"alt":"Liberty Films publicity photograph of Henry Travers and James Stewart as Clarence and George.",
"hint":"The story takes place in the town of Bedford Falls.",
"credit":"Liberty Films publicity photograph",
"photoSource":"https://commons.wikimedia.org/wiki/File:Guardian_angel_clarence.jpg"
},
"choices":[
"Miracle on 34th Street",
"White Christmas",
"A Christmas Story",
"It's a Wonderful Life"
],
"answer":3,
"reveal":"The crew made a quiet new fake snow for this film, with soap flakes and sugar in the mix. Older movie snow was cornflakes, and it crunched too loudly.",
"fine":"Sources: Wikipedia, It's a Wonderful Life; Filmsite (Tim Dirks). Checked Nov 18, 2026."
},
103:{
"id":103,
"kind":"movie",
"difficulty":"easy",
"film":"Die Hard",
"year":1988,
"question":"In which movie does John McClane visit his wife’s office Christmas party in Los Angeles?",
"clue":{
"card":"trivia",
"picture":103,
"alt":"A two-way radio with a red and green Christmas bow.",
"hint":"The company hosting the party is Nakatomi."
},
"choices":[
"Lethal Weapon",
"Die Hard",
"Trading Places",
"Office Christmas Party"
],
"answer":1,
"reveal":"The tower is real. It's Fox Plaza in Century City, Los Angeles, and it was still under construction when the film was shot there.",
"fine":"Wikipedia, Die Hard; Die Hard Wiki synopsis for the bare feet and the vents. Opened Nov 18, 2026."
},
108:{
"id":108,
"kind":"movie",
"difficulty":"easy",
"film":"National Lampoon's Christmas Vacation",
"year":1989,
"question":"In which movie does Clark Griswold cover his house in Christmas lights?",
"clue":{
"card":"trivia",
"picture":108,
"alt":"A tangled string of red, green and gold Christmas lights.",
"hint":"Cousin Eddie arrives with his family in an RV."
},
"choices":[
"Christmas with the Kranks",
"Deck the Halls",
"National Lampoon's Christmas Vacation",
"Four Christmases"
],
"answer":2,
"reveal":"The film grew out of Christmas '59, a short story John Hughes wrote for National Lampoon magazine in 1980.",
"fine":"Wikipedia, National Lampoon's Christmas Vacation. Opened Nov 18, 2026."
},
114:{
"id":114,
"kind":"movie",
"difficulty":"medium",
"film":"Love Actually",
"year":2003,
"question":"Which film follows Karen, Harry and other Londoners in the weeks before Christmas?",
"clue":{
"card":"trivia",
"picture":114,
"alt":"A gold heart necklace in an open velvet jewelry box.",
"hint":"The stories intersect in London at Christmas."
},
"choices":[
"The Holiday",
"Love Actually",
"When Harry Met Sally",
"Last Holiday"
],
"answer":1,
"reveal":"For the school play scene, the director's daughter was offered the part of an angel or a lobster. She played Lobster number 2.",
"fine":"Sources: Wikipedia, Love Actually; Houston Press, Nov 6, 2003; IndieWire; HuffPost UK. Checked Nov 18, 2026."
},
116:{
"id":116,
"kind":"movie",
"difficulty":"easy",
"film":"Miracle on 34th Street",
"year":1947,
"question":"In which movie does this store's Santa end up in court, trying to prove he's the real Santa Claus?",
"clue":{
"card":"trivia",
"picture":116,
"alt":"Macy’s flagship store in Manhattan at Christmas.",
"hint":"Natalie Wood plays young Susan in the original."
},
"choices":[
"Miracle on 34th Street",
"Elf",
"Jingle All the Way",
"White Christmas"
],
"answer":0,
"reveal":"That's Macy's on 34th Street. Macy's turned down the 1994 remake, so that version used a made-up store called Cole's.",
"fine":"Wikipedia, Miracle on 34th Street and its 1994 remake. Checked Nov 19, 2026."
},
106:{
"id":106,
"kind":"movie",
"difficulty":"easy",
"film":"When Harry Met Sally",
"year":1989,
"question":"Which movie made this deli famous?",
"clue":{
"card":"trivia",
"picture":106,
"alt":"Katz’s Delicatessen on a New York City street corner.",
"hint":"Billy Crystal and Meg Ryan play the title characters."
},
"choices":[
"Sleepless in Seattle",
"You've Got Mail",
"Serendipity",
"When Harry Met Sally"
],
"answer":3,
"reveal":"The movie ends at a New Year's Eve party. Katz's still hangs a sign over the table where the deli scene was filmed.",
"fine":"Wikipedia, When Harry Met Sally... Opened Nov 18, 2026."
},
7:{
"id":7,
"kind":"price",
"type":"retail",
"name":"Gaudy Garland Ugly Christmas Sweater",
"subtitle":"Men's · Tipsy Elves",
"question":"What is the regular price of the best-selling men's ugly Christmas sweater at Tipsy Elves?",
"price":59.95,
"unit":"regular price",
"facts":[
{
"q":"What makes it so ugly?",
"a":"It is one of the brand's 3D knits, with tinsel and ornaments sewn onto the sweater."
},
{
"q":"Who is Tipsy Elves?",
"a":"The company has made ugly Christmas sweaters since 2011 and took an investment from Robert Herjavec on Shark Tank in 2013."
}
],
"reveal":"The company says it has more than 3 million customers. This sweater was on sale for $39.95 when we checked.",
"fine":"TipsyElves.com regular price, Nov 18, 2026",
"recheck":"Reload the Tipsy Elves product page. Use the regular (crossed-out) price, not the sale price. On Nov 18 it showed regular $59.95 and sale $39.95. If the sale has ended, drop the second sentence of the reveal.",
"link":"https://www.tipsyelves.com/products/mens-ugly-garland-christmas-sweater",
"photo":"img/07-ugly-sweater.jpg",
"photoFit":"contain",
"alt":"A man in a green ugly Christmas sweater decorated with tinsel garland and ornaments.",
"art":"present",
"band":"$20 to $200",
"film":null
},
111:{
id:111,kind:"movie",difficulty:"easy",film:"The Polar Express",year:2004,
question:"Which Christmas film used Pere Marquette 1225 as the model for its train?",
clue:{"card":"trivia","picture":115,"alt":"Pere Marquette 1225 in the Michigan snow.","hint":"The passengers are children headed north on Christmas Eve."},
choices:["Elf","Frozen","The Polar Express","How the Grinch Stole Christmas"],answer:2,
reveal:"Tom Hanks plays six roles in this movie, including the conductor.",fine:"Sources: Wikipedia, The Polar Express (film); Looper, Dec 9, 2021. Checked Nov 18, 2026."
},
107:{
id:107,kind:"movie",difficulty:"easy",film:"The Nightmare Before Christmas",year:1993,
question:"In which stop-motion musical does Jack Skellington try to take Santa’s place?",
clue:{"card":"trivia","picture":112,"alt":"A folded Santa suit with a brass belt buckle and an envelope.","hint":"The director was Henry Selick. Danny Elfman wrote the songs."},
choices:["The Nightmare Before Christmas","Gremlins","How the Grinch Stole Christmas","Edward Scissorhands"],answer:0,
reveal:"Tim Burton came up with the story and produced the film, but the director was Henry Selick.",fine:"Wikipedia, The Nightmare Before Christmas; Filmsite for the gifts. Opened Nov 18, 2026."
}
};
const SAVED_ENCORE_BY_ID ={...RETIRED_ROOM_ITEMS,...Object.fromEntries(ITEMS.map(it => [it.id,it])),...ENCORE_BY_ID};
function poolOrder(pool){
const ids = ENCORE_ITEMS.map(it => it.id);
const saved = [...new Set(ents(pool && pool.order).map(([,id]) => +id).filter(id => ENCORE_BY_ID[id]))];
return saved.length === ids.length?saved:ids;
}
function poolList(pool){const off = (pool && pool.off) ||{};return poolOrder(pool).filter(id =>!off[id]);}
let encMemo ={key:null,items:[]};
function encoreItems(room){
const ids = ents(room && room.encore && room.encore.list).map(([,id]) => +id).filter(id => SAVED_ENCORE_BY_ID[id]);
const key = ids.join(',');
if (key!== encMemo.key){
const last = ids.length - 1;
encMemo ={key,items:ids.map((id,k) => Object.assign({},SAVED_ENCORE_BY_ID[id],{double:k === last &&!!GAME.encoreFinaleDoubles}))};
}
return encMemo.items;
}
const ITEM_BY_ID ={...RETIRED_ROOM_ITEMS};
BENCH.concat(ITEMS,ENCORE_ITEMS).forEach(it =>{ITEM_BY_ID[it.id] = it;});
const isAsync = room =>!!(room && room.meta && room.meta.mode === 'async');
let asyncMemo ={key:null,items:[]};
function asyncItems(room){
const ids = ents(room && room.async && room.async.list).map(([,id]) => +id).filter(id => ITEM_BY_ID[id]);
const key = ids.join(',');
if (key!== asyncMemo.key){
const last = ids.length - 1;
const fin = ITEMS[ITEMS.length - 1].id;
asyncMemo ={key,items:ids.map((id,k) => Object.assign({},ITEM_BY_ID[id],{double:id === fin || (k === last &&!!GAME.encoreFinaleDoubles)}))};
}
return asyncMemo.items;
}
const asyncBankIds = pool => ITEMS.map(it => it.id).concat(poolList(pool));
function asyncSplit(room){
const ids = asyncItems(room).map(x => x.id);
return ids.length > ITEMS.length && ITEMS.every((it,k) => ids[k] === it.id)?ITEMS.length:0;
}
function kickOf(room,i,N,enc,movie){
const sp = enc?0:asyncSplit(room),e = enc || (sp > 0 && i >= sp);
const k = sp > 0 && i >= sp?i - sp:i,n = sp > 0?(i >= sp?N - sp:sp):N;
return movie?`${e?'Encore trivia':'After Dark trivia'} · ${k + 1} of ${n}`:`${e?'Encore item':'Item'} ${k + 1} of ${n}`;
}
const PREVIOUS_LIVE = [1,2,115,3,4,112,5,6,113,7,8,103,9,108,10].map(id => ITEM_BY_ID[id]);
function liveItems(room){
if(room?.meta?.edition===2)return ORIGINAL_FAMILY;
return room && room.meta && room.meta.v === 1 &&!room.meta.edition?PREVIOUS_LIVE:ITEMS;
}
const itemsOf = (room,enc) => enc?encoreItems(room):isAsync(room)?asyncItems(room):liveItems(room);
const resultsOf = (room,enc) => (enc?room && room.encore && room.encore.results:room && room.results) ||{};
function encoreIds(room){
const pres = (room && room.presence) ||{},played = new Set();
ents(room && room.encore && room.encore.guesses).forEach(([,g]) => ents(g).forEach(([pid]) => played.add(pid)));
return namedPlayers(room).filter(([pid]) => pres[pid] || played.has(pid)).map(([pid]) => pid);
}
const encoreBefore = room =>!!(room && room.encore && room.encore.before);
const canEncoreVote = (room,pool) => poolList(pool).length > 0 &&!(room && room.encore && room.encore.list);
function evoteTally(room){
const v = (room && room.evote) ||{},pres = (room && room.presence) ||{},yesP = [],noP = [];
let here = 0;
for (const [pid,p] of namedPlayers(room)){
if (v[pid] === 1) yesP.push([pid,p]);else if (v[pid] === 2) noP.push([pid,p]);
if (pres[pid] || v[pid] === 1 || v[pid] === 2) here++;
}
const byName = (a,b) => String(a[1].name).localeCompare(String(b[1].name));
yesP.sort(byName);noP.sort(byName);
return{yes:yesP.length,no:noP.length,voted:yesP.length + noP.length,here,yesP,noP,yesN:yesP.map(x => x[1].name),noN:noP.map(x => x[1].name)};
}
function grandStandings(room){
const main = standings(room,liveItems(room).length - 1);
if (!encoreBefore(room)) return main;
const add ={},upto = lastRevealed(room,true);
for (const [k,r] of ents(resultsOf(room,true))){if (+k > upto) continue;for (const [pid,s] of ents(r.scores)) add[pid] = (add[pid] || 0) + (s.p || 0) + (s.b || 0);}
const list = main.map(e => Object.assign({},e,{prev:e.total,last:add[e.pid] || 0,total:e.total + (add[e.pid] || 0)}));
const byName = (a,b) => a.name.localeCompare(b.name);
list.sort((a,b) => b.total - a.total || byName(a,b));
let r = 0,lastV = null;
list.forEach((e,k) =>{if (e.total!== lastV){r = k + 1;lastV = e.total;}e.rank = r;});
const prev = [...list].sort((a,b) => b.prev - a.prev || byName(a,b));
r = 0;lastV = null;
prev.forEach((e,k) =>{if (e.prev!== lastV){r = k + 1;lastV = e.prev;}e.prevRank = r;});
return list;
}
const grandCount = room => liveItems(room).length + (encoreBefore(room)?lastRevealed(room,true) + 1:0);
function viewOf(it,overrides){
if (!it) return null;
const o = (overrides && overrides[it.id]) ||{};
const price = isMovie(it)?undefined:(typeof o.price === 'number' && o.price > 0)?o.price:it.price;
const reveal = (typeof o.reveal === 'string' && o.reveal.trim())?o.reveal.trim():it.reveal;
const fine = (typeof o.fine === 'string')?o.fine.trim():(it.fine || '');
return Object.assign({},it,{price,reveal,fine,edited:price!== it.price || reveal!== it.reveal || fine!== (it.fine || '')});
}
function itemView(i,overrides,room,enc){return viewOf(itemsOf(room,enc)[i],overrides);}
function stateOf(room){
const s = (room && room.state) ||{};
const index = typeof s.index === 'number'?s.index:-1,encore =!!s.encore,list = itemsOf(room,encore);
const badItem = ['item','reveal','standings'].includes(s.phase) &&!list[index];
return{
phase:badItem?'lobby':(s.phase || 'lobby'),index:badItem?-1:index,encore:badItem?false:encore,
total:badItem?N_ITEMS:list.length,
endsAt:s.endsAt || 0,secs:s.secs || GAME.clockSeconds,revealAt:s.revealAt || 0,
shownAt:s.shownAt || 0,allIn:!!s.allIn,at:s.at || 0,skipAt:s.skipAt || 0,extAt:s.extAt || 0,bumper:s.bumper && s.bumper.at?s.bumper:null,
call:s.call && s.call.at?s.call:null,card:s.card && s.card.at?s.card:null
};
}
function settingsOf(room){
const s = (room && room.settings) ||{};
return{
timer:s.timer || GAME.clockSeconds,
movieTimer:s.movieTimer || GAME.movieClockSeconds,
autoStart:s.autoStart!= null?!!s.autoStart:GAME.autoStartClock,
autoEnd:s.autoEnd!= null?!!s.autoEnd:GAME.autoEndWhenAllIn,
buzzer:s.buzzer!= null?!!s.buzzer:GAME.bigTimesUp,
hand:s.hand!= null?!!s.hand:GAME.mitten,
lights:s.lights!= null?!!s.lights:GAME.lightShow!== false
};
}
function clockInfo(st,now){
if (st.phase!== 'item') return{mode:'none'};
if (!st.endsAt) return{mode:'open'};
const left = st.endsAt - now,full = st.secs * 1000;
if (left > 0) return{mode:'run',left,full,sec:Math.ceil(Math.min(left,full) / 1000),frac:clamp(left / full,0,1)};
return{mode:'up'};
}
const MOVIE_PLAN ={dim:1400,land:1800,bars:2100,line:2700,done:3300};
const isMovieRes = res =>!!res && res.kind === 'movie';
const DRUM_DOLLARS = Math.max(1,...ITEMS.concat(ENCORE_ITEMS).filter(it =>!isMovie(it)).map(it => String(Math.floor(Math.round(it.price * 100) / 100)).length));
function teaseOf(st){
const n = Math.max(1,st.total || 1),p = n > 1?clamp(st.index / (n - 1),0,1):1;
const r = seeded(hash32(st.revealAt || 0,st.index,st.encore?'e':'m'));
return{p,a:r(),b:r(),c:r(),d:r()};
}
function pricePlan(price,dbl,tz){
tz = tz ||{p:.5,a:.5,b:.5,c:.5,d:.5};
const cents = Math.round(price * 100),dollars = Math.floor(cents / 100),cc = cents % 100;
const lead = String(dollars).length - 1,leadDigit = Math.floor(dollars / Math.pow(10,lead)) % 10;
const digitAt = p => Math.floor(dollars / Math.pow(10,p)) % 10;
const gap = dbl?560:430;
const lo = dbl?1900:900 + 500 * tz.p,hi = dbl?2400:1500 + 400 * tz.p;
const creep = Math.round(lo + (hi - lo) * tz.a);
const tease ={roll:3 + Math.min(2,Math.floor(tz.b * 3)),hold:+(.3 + .26 * tz.c).toFixed(3),nudges:tz.d < .45?1:2};
const locks = [];
let t = 1000;
locks.push({slot:'c1',at:t,d:cc % 10});t += 300;
locks.push({slot:'c0',at:t,d:Math.floor(cc / 10)});
for (let p = 0;p < lead;p++){t += gap;locks.push({slot:'d' + p,at:t,d:digitAt(p)});}
const empties = Math.max(DRUM_DOLLARS,lead + 1) - (lead + 1);
const slam = t + 420,settle = slam + 160;
const creepAt = settle + (empties?380:120),land = creepAt + creep,flare = land + 280;
return{cents,dollars,cc,lead,leadDigit,whole:cc === 0,gap,locks,empties,slam,settle,creepAt,creep,tease,land,flare,
line:flare + 250,rise:flare + 800,done:flare + 1800};
}
function planFor(st,res){return pricePlan(res.price,res.mult > 1,teaseOf(st));}
function revealLandsAt(st,res){
if (!res) return Infinity;
if (st.skipAt && st.skipAt >= st.revealAt) return st.skipAt + 300;
return st.revealAt + (res.map?mapPlan(res.K,!!res.async).bars:isMovieRes(res)?MOVIE_PLAN.land:planFor(st,res).flare);
}
const namedPlayers = room => ents(room && room.players).filter(([,p]) => p && p.name);
const guessesFor = (room,i,enc) =>{const g = enc?room && room.encore && room.encore.guesses:room && room.guesses;return (g && g[i]) ||{};};
function onlineIds(room,enc){
const pres = (room && room.presence) ||{};
return (enc?encoreIds(room):namedPlayers(room).map(([pid]) => pid)).filter(pid => pres[pid]);
}
function movieResult(it,guesses,players,t0){
if (it.map) return mapResult(it,guesses,players);
const mult = it.double?2:1,right = rightPick(it),picks = [0,0,0,0];
let fast = null;
const res ={kind:'movie',answer:right,film:it.film || '',reveal:it.reveal || '',fine:it.fine || '',mult,n:0,ok:0,picks,scores:{}};
for (const [pid,g] of guesses){
const v = pickOf(g);if (!v ||!players[pid] ||!players[pid].name) continue;
res.scores[pid] ={n:players[pid].name,g:v,p:v === right?GAME.moviePoints * mult:0,b:0};
picks[v - 1]++;res.n++;if (v === right) res.ok++;
if (v === right && t0 > 0 && typeof g.t === 'number' && g.t >= t0){const s = Math.round((g.t - t0) / 100) / 10;if (!fast || s < fast.s) fast ={pid,n:players[pid].name,s};}
}
if (fast && res.ok >= 2) res.fast = fast;
return res;
}
function computeResult(i,room,overrides,enc){
const it = itemView(i,overrides,room,enc),price = it.price,mult = it.double?2:1;
const players = (room && room.players) ||{};
const st0 = room && room.state;
if (isMovie(it)) return movieResult(it,ents(guessesFor(room,i,enc)),players,!enc && st0 && st0.index === i &&!st0.encore?st0.shownAt:0);
const gs = ents(guessesFor(room,i,enc)).filter(([pid,g]) => g && g.v > 0 && players[pid] && players[pid].name);
let best = Infinity,hi = -Infinity;
for (const [,g] of gs){best = Math.min(best,Math.abs(g.v - price));hi = Math.max(hi,g.v);}
const res ={price,reveal:it.reveal,fine:it.fine,mult,n:gs.length,scores:{},closest:{},highest:{},bull:{},beyond:{}};
for (const [pid,g] of gs){
const d = Math.abs(g.v - price),isClose = d <= best + 1e-6;
res.scores[pid] ={n:players[pid].name,g:g.v,p:closeness(g.v,price) * mult,b:isClose?GAME.closestBonus * mult:0};
if (isClose) res.closest[pid] = true;
if (g.v >= hi - 1e-6) res.highest[pid] = true;
if (d < 0.005) res.bull[pid] = true;
if (it.beyond && g.v > it.beyond.value) res.beyond[pid] = true;
}
return res;
}
function standings(room,upto,enc,cur = upto,hide = -1){
const tot ={},keep = enc?new Set(encoreIds(room)):null;
for (const [pid,p] of namedPlayers(room)) if (!keep || keep.has(pid)) tot[pid] ={pid,name:p.name,icon:iconOf(p),total:0,last:0,prev:0};
if (enc && (!GAME.encoreFromZero || encoreBefore(room))) standings(room,lastRevealed(room)).forEach(e =>{if (tot[e.pid]){tot[e.pid].total = e.total;tot[e.pid].prev = e.total;}});
for (const [k,r] of ents(resultsOf(room,enc))){
const i = +k;if ((upto!= null && i > upto) || i === hide) continue;
for (const [pid,s] of ents(r.scores)){
if (!tot[pid]) continue;
const v = (s.p || 0) + (s.b || 0);
tot[pid].total += v;
if (i === cur) tot[pid].last = v;else tot[pid].prev += v;
}
}
const byName = (a,b) => a.name.localeCompare(b.name);
const list = Object.values(tot).sort((a,b) => b.total - a.total || byName(a,b));
let r = 0,lastV = null;
list.forEach((e,k) =>{if (e.total!== lastV){r = k + 1;lastV = e.total;}e.rank = r;});
const prev = [...list].sort((a,b) => b.prev - a.prev || byName(a,b));
r = 0;lastV = null;
prev.forEach((e,k) =>{if (e.prev!== lastV){r = k + 1;lastV = e.prev;}e.prevRank = r;});
return list;
}
const lastRevealed = (room,enc) =>{let m = -1;for (const [k] of ents(resultsOf(room,enc))) m = Math.max(m,+k);return m;};
const nameList = (ids,res) => ids.map(pid => (res.scores[pid] && res.scores[pid].n) || '?');
function joinNames(names,max = 3){
if (names.length <= max) return names.length > 1?names.slice(0,-1).join(', ') + ' & ' + names[names.length - 1]:(names[0] || '');
return names.slice(0,max).join(', ') + ' & ' + (names.length - max) + ' more';
}
function whoWithIcons(c,room,max = 3){
const ids = c.ids || [],names = c.names || [];
const one = (n,k) =>{const p = room && room.players && ids[k]?room.players[ids[k]]:null,ic = joinIcon(p);return `<span class="wi">${ic?'<i class="wic">' + ic + '</i>':''}${esc(n)}</span>`;};
const shown = names.slice(0,max).map(one);
if (names.length <= max) return shown.length > 1?shown.slice(0,-1).join(', ') + ' &amp; ' + shown[shown.length - 1]:(shown[0] || '');
return shown.join(', ') + ' &amp; ' + (names.length - max) + ' more';
}
function calloutsFor(i,res,room,enc,plain = false){
const it = itemsOf(room,enc)[i],out = [];
if (!res ||!res.n) return out;
if (res.map){
const top = ents(res.scores).filter(([,s]) => s.c === res.best && s.c > 0).sort((a,b) => String(a[1].n).localeCompare(String(b[1].n)));
out.push({kind:'got',label:res.best === res.K?'Named all seven':top.length?'Most states':'Nobody named one',names:top.map(([,s]) => s.n),ids:top.map(([k]) => k),
detail:`${res.best} of ${res.K} states${top.length?' · +' + fmtPts(top[0][1].p):''}`});
return out;
}
if (isMovieRes(res)){
const gotE = ents(res.scores).filter(([,s]) => s.g === res.answer).sort((a,b) => String(a[1].n).localeCompare(String(b[1].n)));
const got = gotE.map(([,s]) => s.n);
out.push({kind:'got',label:got.length?'Got it':'Nobody got it',names:got,ids:gotE.map(([k]) => k),detail:`${got.length} of ${res.n} · +${fmtPts(GAME.moviePoints * res.mult)} each`});
if (res.fast) out.push({kind:'fast',label:'Quickest right answer',names:[res.fast.n],ids:[res.fast.pid],detail:res.fast.s.toFixed(1) + ' s'});
return out;
}
const close = Object.keys(res.closest ||{}),high = Object.keys(res.highest ||{}),bull = Object.keys(res.bull ||{}),beyond = Object.keys(res.beyond ||{});
const bonus = '+' + fmtPts(GAME.closestBonus * res.mult) + ' bonus';
if (bull.length) out.push({kind:'bull',label:bull.length > 1?'Bullseyes!':'Bullseye!',names:nameList(bull,res),ids:bull,detail:'Right on the money · ' + bonus + (bull.length > 1?' each':'')});
if (close.length &&!bull.length){
const gs = [...new Set(close.map(p => res.scores[p].g))].sort((a,b) => a - b),off = Math.abs(gs[0] - res.price);
const detail = gs.length > 1?gs.map(fmtShort).join(' & ') + ' · ' + fmtShort(off) + ' off':fmtShort(gs[0]) + ' · ' + fmtOff(gs[0],res.price,fmtShort);
out.push({kind:'close',label:close.length > 1?'Closest guesses (tie)':'Closest guess',names:nameList(close,res),ids:close,detail:detail + ' · ' + bonus + (close.length > 1?' each':'')});
}
const sameAsClose = high.length === close.length && high.every(p => res.closest[p]);
if (high.length &&!sameAsClose){
const g = res.scores[high[0]].g,x = g / res.price;
out.push({kind:'high',label:'Highest guess',names:nameList(high,res),ids:high,detail:fmtShort(g) + (x >= 1.95 &&!plain?' · ' + (x >= 10?Math.round(x).toLocaleString('en-US'):trimNum(x,1)) + '× the price':' · ' + fmtOff(g,res.price,fmtShort))});
}
if (it && it.beyond){
out.push({kind:'beyond',label:it.beyond.label,names:beyond.length?nameList(beyond,res):[],detail:beyond.length?(beyond.length === 1?'Dreaming bigger than the advisers':beyond.length + ' people out-dreamed the advisers'):'Everyone stayed under it'});
}
return out;
}
function cueSignature(s){
return JSON.stringify([s.phase,s.index,s.shownAt,s.revealAt,s.bumper?.k,s.bumper?.at,s.bumper?.to,s.bumper?.j,s.call?.at,s.call?.end,s.call?.to,s.pet?.at])
}
function makeController(code){
const base = roomPath(code);
let room = null,overrides ={},pool = null,busy = 0,callAll = 0,callShown = 0;
let moving=false;
async function advance(change,guarded){
if(!guarded||!store.cueChange)return store.update(base,change);
if(moving||!room?.state)return false;
const signature=cueSignature(room.state);
moving=true;
try{return await store.cueChange(base,signature,change)}
catch(e){showDbError(e);return false}
finally{moving=false}
}
const ctl ={
base,
setRoom(r){room = r;ctl.autoEnd();ctl.rescoreMapLate();},
setOverrides(o){overrides = o ||{};},
setPool(p){pool = p || null;},
get room(){return room;},
get overrides(){return overrides;},
get pool(){return pool;},
primary(){
const{CUTLIST,PET_AT,N_ITEMS}=programFor(liveItems(room));
const st = stateOf(room),set = settingsOf(room),c = clockInfo(st,store.serverNow()),i = st.index;
const enc = st.encore,items = itemsOf(room,enc),N = items.length,show = enc?'eshow':'show';
const finish = enc?(encoreBefore(room)?{kind:'final',label:'Show the final results'}:{kind:'efinal',label:'Show the encore champion'})
:canEncoreVote(room,pool)?{kind:'evote',label:'Ask the room: encore?',hint:poolList(pool).length + ' more questions before the final results'}:{kind:'final',label:'Show the final results'};
const done = resultsOf(room,enc);
let nx = -1;for (let k = i + 1;k < N;k++) if (!done[k]){nx = k;break;}
const b=st.bumper,pet=room.state?.pet;
if(b) return{...afterCut(b),soft:true,hint:spotName(b.k)+' · advances automatically'};
if(pet){
const k=pet.k,tally=petStats(room,k);
if(!pet.show)return{kind:'petResults',arg:k,label:'Reveal '+PETS[k][0]+'’s rankings',hint:tally.n+(tally.n===1?' ballot in · ':' ballots in · ')+onlineIds(room,false).length+' connected'};
if(k<2)return{kind:'petStart',arg:k+1,label:'Rank '+PETS[k+1][0]+'’s nicknames'};
return{kind:'show',arg:pet.to,label:'Back to question '+(pet.to+1)};
}
const next0 = () => nx < 0?finish:nx < N - 1?{kind:show,arg:nx,label:`Next question (${nx + 1} of ${N})`}
:{kind:show,arg:nx,label:(enc?'Encore finale':'Last call') + (items[nx].double?': double points':'')};
const next = () =>{
const dest=nx<0?N_ITEMS:nx;
if(!enc&&dest===PET_AT)return{kind:'petStart',arg:0,label:'Start the nickname awards',hint:'Three ranked votes · no trivia points'};
if(!enc&&CUTLIST[dest]&&GAME.sponsorBumper)return{kind:'roll',arg:dest,label:dest===3?'Show Mom’s video':CUTLIST[dest][0]==='franklin'?'Break for news':dest===N_ITEMS?'Play the Christmas encore':'Roll sponsor spot',hint:spotName(CUTLIST[dest][0])};
const n = next0();
if (enc || nx < 0 ||!items[nx] ||!items[nx].call || GAME.trumpCall === false || typeof CALL_MP4!== 'string') return n;
if (st.call && st.call.to === nx){
if (st.call.end) return Object.assign({},n,{hint:'Starts on its own in a moment',soft:true});
const t = callTally(room);
return{kind:'endcall',label:'End the call',hint:!t.n?'Then question ' + (nx + 1) + ' · nobody is connected':t.done >= t.n?'Everyone is off the call · question ' + (nx + 1) + ' is next'
:`${t.up} of ${t.n} picked up · ends on its own once everyone hangs up`,soft:t.done < t.n};
}
if (room && room.call && room.call.rang === nx) return n;
return{kind:'call',arg:nx,label:'Ring the phones',hint:'The President video-calls every phone, then question ' + (nx + 1) + ' of ' + N};
};
const award = () =>{
const it = items[i];
if (enc ||!it ||!it.trumpCard || GAME.trumpCard === false || (st.card && st.card.i === i)) return null;
const w = cardWinners(room,i);if (!w.length) return null;
return{kind:'card',label:'Hand out the Trump Card',hint:'Closest guess: ' + w.map(x => x.name).join(' & ')};
};
const mv = isMovie(items[i]);
switch (st.phase){
case 'lobby':
if(GAME.sponsorBumper)return{kind:'roll',arg:0,label:'Start the game',hint:'The Killers, then Ryan James Monroe and question 1'};
return{kind:'show',arg:0,label:'Start the game',hint:'Shows question 1 of ' + N_ITEMS};
case 'item':
if (c.mode === 'open') return{kind:'start',label:'Start the clock',hint:clockSecsFor(items[i],set) + (mv?' seconds to answer':' seconds to guess')};
if (c.mode === 'run') return{kind:'stop',label:'End the clock now',hint:mv?'Locks answers early':'Locks guesses early',soft:true};
if (mv) return{kind:'reveal',label:'Reveal the answer',hint:'Answer: ' + answerText(items[i])};
return{kind:'reveal',label:'Reveal the price',hint:'Answer: ' + fmtMoney(itemView(i,overrides,room,enc).price)};
case 'reveal':{
const res = resultsOf(room,enc)[i];
if (res && store.serverNow() < revealLandsAt(st,res)) return mv?{kind:'skip',label:'Skip to the answer',hint:'Lights it up right away',soft:true}
:{kind:'skip',label:'Skip to the price',hint:'Lands the number right away',soft:true};
return award() || next();
}
case 'standings':return award() || next();
case 'evote':{
const t = evoteTally(room),n = poolList(pool).length,hint = t.voted?`${t.yes} yes · ${t.no} no`:'Nobody has voted yet';
return n && t.yes > t.no?{kind:'encore',label:`Play the encore (${n} more)`,hint}:{kind:'final',label:'Show the final results',hint};
}
case 'final':return{kind:'poll',label:'Reveal the poll results'};
case 'poll':return{kind:'end',label:'Closing time'};
case 'efinal':return{kind:'end',label:'Closing time'};
default:return{kind:null,label:"That's a wrap!",disabled:true};
}
},
secondary(){
const st = stateOf(room),c = clockInfo(st,store.serverNow()),out = [],enc = st.encore,N = itemsOf(room,enc).length;
if(st.bumper)return [];
if(room?.state?.pet)return [{kind:'show',arg:room.state.pet.to,label:'Skip remaining votes'}];
const landed = st.phase === 'reveal' && store.serverNow() >= revealLandsAt(st,resultsOf(room,enc)[st.index]);
if (st.phase === 'item' && (c.mode === 'run' || c.mode === 'up')) out.push({kind:'extend',label:c.mode === 'run'?'+15 seconds':'Reopen for 15 seconds'});
if (landed && st.index < N - 1) out.push({kind:'standings',label:'Show the leaderboard'});
if (landed &&!enc && st.index === N - 1 && canEncoreVote(room,pool)) out.push({kind:'final',label:'Skip the vote: final results'});
if (st.phase === 'evote'){
const t = evoteTally(room),n = poolList(pool).length;
if (n && t.yes > t.no) out.push({kind:'final',label:'No encore: final results'});
else if (n) out.push({kind:'encore',label:`Play the encore anyway (${n} more)`});
out.push({kind:'back',label:'Back to the last question'});
}
if (st.phase === 'poll') out.push({kind:'unpoll',label:'Back to the final results'});
if (st.phase === 'standings') out.push({kind:'back',label:'Back to the reveal'});
if (enc && (landed || st.phase === 'standings') && st.index < N - 1) out.push({kind:'endshow',label:'End the encore'});
return out;
},
async act(kind,arg,automatic=false){
const{CUTLIST,PET_AT,N_ITEMS}=programFor(liveItems(room));
if (!room ||!kind) return false;
if ((kind === 'show' || kind === 'jump' || kind === 'call') &&!(Number.isInteger(arg) && arg >= 0 && arg < N_ITEMS)) return false;
if ((kind === 'eshow' || kind === 'ejump') &&!(Number.isInteger(arg) && arg >= 0 && arg < itemsOf(room,true).length)) return false;
if (kind === 'encore' &&!poolList(pool).length) return false;
const t = Date.now();if (t - busy < 400) return false;busy = t;
if(kind==='roll'||kind==='rollNext'){
const old=room.state?.bumper;
if(kind==='rollNext'&&!old)return false;
const dest=kind==='roll'?arg:old.to,j=kind==='roll'?0:old.j+1;
if(!CUTLIST[dest]?.[j])return false;
Sfx.unlock();
return advance({'state/bumper':cueFor(dest,j,CUTLIST)},automatic||kind==='rollNext');
}
if(kind==='petStart'){
if(!PETS[arg])return false;
return store.update(base,{'state/pet':{at:store.serverNow(),k:arg,to:PET_AT,show:false},['pets/'+arg]:null});
}
if(kind==='petResults'){
const p=room.state?.pet;
if(!p||p.k!==arg)return false;
return store.update(base,{'state/pet/show':true,'state/pet/tally':petStats(room,arg)});
}
const st = stateOf(room),set = settingsOf(room),now = store.serverNow(),up ={};
const pre = st.encore?'encore/':'',eLast = lastRevealed(room,true);
const T = kind === 'show' || kind === 'jump'?clockSecsFor(liveItems(room)[arg],set):kind === 'eshow' || kind === 'ejump'?clockSecsFor(itemsOf(room,true)[arg],set)
:kind === 'encore'?clockSecsFor(ENCORE_BY_ID[poolList(pool)[0]],set):clockSecsFor(itemsOf(room,st.encore)[st.index],set);
switch (kind){
case 'show':
up.state ={phase:'item',index:arg,shownAt:now,secs:T,endsAt:set.autoStart?now + 2000 + T * 1000:0,revealAt:0,allIn:false};
up['results/' + arg] = null;
Sfx.unlock();
break;
case 'eshow':case 'ejump':
up.state ={phase:'item',encore:true,index:arg,shownAt:now,secs:T,endsAt:kind === 'eshow' && set.autoStart?now + 2000 + T * 1000:0,revealAt:0,allIn:false};
if(kind==='ejump')up['encore/guesses/'+arg]=null;
up['encore/results/' + arg] = null;
if (kind === 'eshow') Sfx.unlock();
break;
case 'start':up['state/endsAt'] = now + T * 1000;up['state/secs'] = T;up['state/allIn'] = false;up['state/extAt'] = null;break;
case 'stop':up['state/endsAt'] = now;break;
case 'extend':{
const from = Math.max(now,st.endsAt || now),end = from + 15000;
up['state/endsAt'] = end;up['state/secs'] = Math.max(st.secs,Math.ceil((end - now) / 1000));up['state/allIn'] = false;
up['state/extAt'] = now;
break;
}
case 'reveal':
up[pre + 'results/' + st.index] = computeResult(st.index,room,overrides,st.encore);
up['state/revealAt'] = now;up['state/skipAt'] = null;
if (!st.endsAt || st.endsAt > now) up['state/endsAt'] = now;
up['state/phase'] = 'reveal';
break;
case 'skip':up['state/skipAt'] = now;break;
case 'call':up['state/call'] ={at:now + 600,to:arg};up.call ={rang:arg,at:now};Sfx.unlock();break;
case 'endcall':if (!st.call || st.call.end) return false;up['state/call/end'] = now + 250;break;
case 'card':up['state/card'] ={i:st.index,at:now + 400};Sfx.unlock();break;
case 'standings':up['state/phase'] = 'standings';break;
case 'back':up['state/phase'] = 'reveal';up['state/revealAt'] = now - 60000;break;
case 'final':up.state ={phase:'final',index:N_ITEMS - 1,at:now};break;
case 'poll':up['state/phase'] = 'poll';up['state/at'] = now;break;
case 'evote':up['state/phase'] = 'evote';up['state/at'] = now;up['state/en'] = poolList(pool).length;up.evote = null;break;
case 'unpoll':up['state/phase'] = 'final';up['state/at'] = now - 60000;break;
case 'end':up['state/phase'] = 'end';up['state/at'] = now;break;
case 'encore':
up.encore ={list:poolList(pool),at:now,before:!['poll','end'].includes(st.phase)};
up.state ={phase:'item',encore:true,index:0,shownAt:now,secs:T,endsAt:set.autoStart?now + 2000 + T * 1000:0,revealAt:0,allIn:false};
Sfx.unlock();
break;
case 'efinal':up.state ={phase:'efinal',encore:true,index:eLast,at:now};break;
case 'endshow':
if (encoreBefore(room)) up.state ={phase:'final',index:N_ITEMS - 1,at:now};
else if (eLast >= 0) up.state ={phase:'efinal',encore:true,index:eLast,at:now};
else{up['state/phase'] = 'end';up['state/at'] = now;}
break;
case 'jump':up['guesses/'+arg]=null;up.state ={phase:'item',index:arg,shownAt:now,secs:T,endsAt:0,revealAt:0,allIn:false};up['results/' + arg] = null;break;
case 'restart':up.state ={phase:'lobby',index:-1};up.guesses = null;up.results = null;up.encore = null;up.evote = null;up.call = null;up.pets=null;break;
default:return false;
}
return advance(up,automatic||((st.bumper||st.call)&&['show','final','endcall'].includes(kind)));
},
autoBumper(grace=0){
const b=room?.state?.bumper;
if(!moving&&b?.at&&store.serverNow()>=b.at+b.dur*1000+grace){const next=afterCut(b);ctl.act(next.kind,next.arg,true)}
},
autoCall(grace=0){
if(moving)return;
const s = room && room.state,c = s && s.call;
if (!c ||!c.at ||!['reveal','standings'].includes(s.phase)){callAll = 0;return;}
const now = store.serverNow();
if (c.end){if (now >= c.end + CALL_OUTRO + grace && callShown!== c.end){callShown = c.end;Promise.resolve(ctl.act('show',c.to,true)).then(ok =>{if (!ok) callShown = 0;});}return;}
const t = callTally(room);
if (!t.n || t.done < t.n){callAll = 0;return;}
if (!callAll) callAll = now;else if (now - callAll > 1200+grace){callAll = 0;ctl.act('endcall',undefined,true);}
},
autoEnd(){
if (!room) return;
const st = stateOf(room),set = settingsOf(room),now = store.serverNow();
if (!set.autoEnd || st.phase!== 'item' ||!st.endsAt || st.allIn || st.endsAt - now < 2600) return;
const on = onlineIds(room,st.encore);if (!on.length) return;
const g = guessesFor(room,st.index,st.encore);
if (!on.every(pid => g[pid] && g[pid].v > 0 &&!g[pid].e)) return;
if (st.extAt &&!on.some(pid => (g[pid].t || 0) > st.extAt)) return;
store.update(base,{'state/endsAt':now + 2000,'state/allIn':true});
},
rescore(i){
if (room && room.results && room.results[i]) store.set(base + '/results/' + i,computeResult(i,room,overrides));
},
mapFix(i,pid,k){
const st = room?stateOf(room):null,it = room && itemsOf(room,false)[i];
if (!room || st.encore ||!it ||!it.map ||!(room.results && room.results[i])) return false;
const g = guessesFor(room,i,false)[pid],K = it.map.states.length;
if (!g ||!(+g.v > 0) ||!(k >= 0 && k < K) ||!mapTyped(g,K)[k]) return false;
const auto = mapHits(it,mapTyped(g,K)),cur = mapHitsFor(it,g);
cur[k] =!cur[k];
const x = cur.every((h,j) => h === auto[j])?null:cur.map(h => h?'1':'0').join('');
const g2 = Object.assign({},g);if (x) g2.x = x;else delete g2.x;
const G = Object.assign({},room.guesses ||{});G[i] = Object.assign({},G[i] ||{},{[pid]:g2});
return store.update(base,{[`guesses/${i}/${pid}/x`]:x,[`results/${i}`]:computeResult(i,Object.assign({},room,{guesses:G}),overrides)});
},
rescoreMapLate(){
const st = room?stateOf(room):null;if (!st || st.encore || st.phase!== 'reveal' ||!(st.revealAt > 0)) return;
const it = itemsOf(room,false)[st.index],res = room.results && room.results[st.index];
if (!it ||!it.map ||!res || store.serverNow() - st.revealAt > 20000) return;
const sig = r => ents((r && r.scores) ||{}).map(([k,v]) => k + ':' + v.h + ':' + v.p).sort().join('|') + '#' + (r && r.n);
const fresh = computeResult(st.index,room,overrides);
if (sig(fresh)!== sig(res)) store.set(base + '/results/' + st.index,fresh);
},
rescoreEncore(id){
const k = itemsOf(room,true).findIndex(it => it.id === id);
if (room && k >= 0 && resultsOf(room,true)[k]) store.set(base + '/encore/results/' + k,computeResult(k,room,overrides,true));
}
};
return ctl;
}
function codeFree(m){
if (!m) return true;
const now = store.serverNow();
if (m.mode === 'async') return m.status === 'closed' && now - (m.closedAt || m.created || now) > 60 * 864e5;
return typeof m.created === 'number' && now - m.created > 12 * 3600e3;
}
function asyncSettingsOf(room){
const s = (room && room.async && room.async.settings) ||{};
return{
secs:typeof s.secs === 'number' && s.secs >= 0?s.secs:GAME.asyncClockSeconds,
bonus:s.bonus!== false,
lights:s.lights!= null?!!s.lights:GAME.lightShow!== false,
hand:s.hand!= null?!!s.hand:GAME.mitten
};
}
const asyncPricesOf = room => (room && room.async && room.async.prices) ||{};
function asyncPriceSnapshot(ids,overrides){
const out ={};
ids.forEach(id =>{
const it = ITEM_BY_ID[id],v = viewOf(it,overrides);
out[id] = isMovie(it)?{reveal:v.reveal,fine:v.fine || ''}:{price:v.price,reveal:v.reveal,fine:v.fine || ''};
});
return out;
}
function tzOffset(ms,tz){
try{
const p = new Intl.DateTimeFormat('en-US',{timeZone:tz,hourCycle:'h23',year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit',second:'2-digit'}).formatToParts(new Date(ms));
const g = t => +(p.find(x => x.type === t) ||{value:0}).value;
return Date.UTC(g('year'),g('month') - 1,g('day'),g('hour') % 24,g('minute'),g('second')) - Math.floor(ms / 1000) * 1000;
}catch (e){return -new Date(ms).getTimezoneOffset() * 60000;}
}
function zonedToEpoch(str,tz = GAME.timeZone){
const m = String(str || '').match(/^(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2})/);if (!m) return NaN;
const wall = Date.UTC(+m[1],+m[2] - 1,+m[3],+m[4],+m[5]);
let t = wall;for (let k = 0;k < 3;k++) t = wall - tzOffset(t,tz);
return t;
}
function epochToZoned(ms,tz = GAME.timeZone){
const d = new Date(ms + tzOffset(ms,tz)),p = n => String(n).padStart(2,'0');
return `${d.getUTCFullYear()}-${p(d.getUTCMonth() + 1)}-${p(d.getUTCDate())}T${p(d.getUTCHours())}:${p(d.getUTCMinutes())}`;
}
function fmtClock(ms,tz){
const o ={hour:'numeric',minute:'2-digit'};if (tz) o.timeZone = tz;
return new Date(ms).toLocaleTimeString('en-US',o).replace(/[\u202f\u00a0]/g,' ').replace(/:00(?= )/,'');
}
function fmtWhen(ms,tz){
const o ={weekday:'short',month:'short',day:'numeric'};if (tz) o.timeZone = tz;
return new Date(ms).toLocaleDateString('en-US',o) + ' at ' + fmtClock(ms,tz);
}
function fmtDrop(ms,tz){
const now = clockNow(),dayOf = t =>{const d = new Date(t + (tz?tzOffset(t,tz):-new Date(t).getTimezoneOffset() * 60000));return Math.floor(d.getTime() / 864e5);};
const diff = dayOf(ms) - dayOf(now),o = tz?{timeZone:tz}:{};
const day = diff === 0?'today':diff === 1?'tomorrow':diff > 1 && diff < 7?new Date(ms).toLocaleDateString('en-US',Object.assign({weekday:'long'},o))
:new Date(ms).toLocaleDateString('en-US',Object.assign({month:'short',day:'numeric'},o));
return day + ' at ' + fmtClock(ms,tz);
}
function agoText(ms){
const s = Math.max(0,Math.round((clockNow() - ms) / 1000));
if (s < 50) return 'just now';
if (s < 3600) return Math.round(s / 60) + ' min ago';
if (s < 86400) return Math.round(s / 3600) + ' hr ago';
return Math.round(s / 86400) + (s < 172800?' day ago':' days ago');
}
function tileOf(g,price){
if (!(g > 0) ||!(price > 0)) return '⬛';
if (Math.abs(g - price) < 0.005) return '🎯';
const c = closeness(g,price);
return c >= 800?'🟩':c >= 400?'🟨':c >= 1?'🟧':'⬛';
}
const tileFor = (it,g,price) => it && it.map?'🗺️':isMovie(it)?(pickOf({v:g}) === rightPick(it)?'⭐':'⬛'):tileOf(g,price);
function shareCardText({name,total,place,of,tiles,url,closed,live,shut,fun}){
const rows = [];for (let k = 0;k < tiles.length;k += 10) rows.push(tiles.slice(k,k + 10).join(''));
const who = name?name + ' · ':'';
const line = fun?`${who}${fmtPts(total)} pts · played just for fun`
:closed && place?`${who}${ordinal(place)} of ${of} · ${fmtPts(total)} pts`
:live && place?`${who}${ordinal(place)} of ${of} so far · ${fmtPts(total)} pts`
:shut?`${who}${fmtPts(total)} pts · results coming soon`
:`${who}${fmtPts(total)} pts · waiting on the rest of you`;
return ['🎄 The Price Is Bright: After Dark',line].concat(rows,[(closed || (shut &&!fun)?'See the results: ':'Play it: ') + url]).join('\n');
}
function inviteText(code,meta,n,short){
const url = shareJoinUrl(code),when = meta && meta.closeAt?fmtDrop(meta.closeAt,GAME.timeZone) + ' ET':'';
return short
?`🎄 After Dark is open. ${n} after-hours questions: guess the price, nail the trivia, play whenever: ${url}${when?` Results ${when}.`:''}`
:`🎄 The Price Is Bright: After Dark is open! ${n} after-hours questions: guess the price, nail the trivia. Play whenever you've got a few minutes: ${url}${when?` — results drop ${when}.`:' — see where you rank the moment you finish.'}`;
}
function reminderText(code,meta,left){
const url = shareJoinUrl(code),when = meta && meta.closeAt?fmtDrop(meta.closeAt,GAME.timeZone) + ' ET':'';
const who = left > 0?`${left} of you haven't finished After Dark.`:"Still time to play After Dark.";
return `🎄 ${who} ${when?`Results drop ${when}!`:'Play it and see where you rank!'} ${url}`;
}
function announceText(code,board,trump){
const medal = ['🥇','🥈','🥉'],top = (board || []).filter(e => e.rank <= 3).slice(0,5);
const list = top.map(e => `${medal[e.rank - 1]} ${e.name} ${fmtPts(e.total)}`).join(' · ');
const tc = trumpHolders(trump).map(h => h.name);
return `🎄 The results are in!${list?' ' + list + '.':''}${tc.length?` 🃏 The Trump Card: ${tc.join(' & ')}.`:''} See where you landed: ${shareJoinUrl(code)}`;
}
function asyncResult(it,view,me,name,g,others,txt){
if (it && it.map) return mapResultOne(it,view,me,name,g,txt);
if (isMovie(it)){
const v = pickOf({v:g}),right = rightPick(it),m2 = it.double?2:1,picks = [0,0,0,0];
const r ={kind:'movie',answer:right,film:it.film || '',reveal:view.reveal || '',fine:view.fine || '',mult:m2,n:v?1:0,ok:v === right?1:0,picks,scores:{},async:true};
if (v){picks[v - 1] = 1;r.scores[me] ={n:name,g:v,p:v === right?GAME.moviePoints * m2:0,b:0};}
return r;
}
const price = view.price,mult = it.double?2:1;
const res ={price,reveal:view.reveal,fine:view.fine,mult,n:(g > 0?1:0) + others.length,scores:{},closest:{},highest:{},bull:{},beyond:{},others,async:true};
if (g > 0){
res.scores[me] ={n:name,g,p:closeness(g,price) * mult,b:0};
if (Math.abs(g - price) < 0.005) res.bull[me] = true;
if (it.beyond && g > it.beyond.value) res.beyond[me] = true;
}
return res;
}
function medianGuess(vals){
const logs = vals.filter(v => v > 0).map(v => Math.log(v)).sort((a,b) => a - b),n = logs.length;
return n?Math.exp(n % 2?logs[(n - 1) / 2]:(logs[n / 2 - 1] + logs[n / 2]) / 2):null;
}
function asyncPlayed(room){
const out = new Set();
namedPlayers(room).forEach(([pid,p]) =>{if (p.shownAt || typeof p.i === 'number' || p.done) out.add(pid);});
ents(room && room.guesses).forEach(([,g]) => ents(g).forEach(([pid]) =>{if (room.players && room.players[pid]) out.add(pid);}));
return out;
}
function asyncTally(room){
const items = asyncItems(room),set = asyncSettingsOf(room),prices = asyncPricesOf(room),results ={};
const m = (room && room.meta) ||{},cut = m.status === 'closed' && typeof m.closedAt === 'number'?m.closedAt + 3000:0;
if (cut && room.guesses){
const gs ={};
ents(room.guesses).forEach(([i,byPid]) =>{const keep ={};ents(byPid).forEach(([q,g]) =>{if (!(g && typeof g.t === 'number' && g.t > cut)) keep[q] = g;});gs[i] = keep;});
room = Object.assign({},room,{guesses:gs});
}
let trump = null;
items.forEach((it,i) =>{
const r = computeResult(i,room,prices,false);
if (it.trumpCard && GAME.trumpCard!== false) trump ={i,price:r.price,holders:Object.keys(r.closest ||{}).map(q => r.scores[q] &&{pid:q,name:r.scores[q].n,g:r.scores[q].g}).filter(h => h && h.name && h.g > 0)};
if (!set.bonus){r.closest ={};Object.values(r.scores).forEach(s =>{s.b = 0;});}
results[i] = r;
});
const played = asyncPlayed(room);
if (trump){trump.holders = trump.holders.filter(h => played.has(h.pid)).sort((a,b) => a.name.localeCompare(b.name));if (!trump.holders.length) trump = null;}
const list = standings(Object.assign({},room,{results}),items.length - 1).filter(e => played.has(e.pid));
let rk = 0,lastV = null;
list.forEach((e,k) =>{if (e.total!== lastV){rk = k + 1;lastV = e.total;}e.rank = rk;});
const players ={};
list.forEach(e =>{
const closest = [];let bonus = 0;
items.forEach((_,i) =>{const s = results[i].scores[e.pid];if (s && s.b){closest.push(i);bonus += s.b;}});
players[e.pid] ={rank:e.rank,total:e.total,bonus,closest};
});
const votes = POLL.options.map(() => ({n:0,names:[]}));
list.forEach(e =>{const p = room.players[e.pid];if (p && typeof p.poll === 'number' && votes[p.poll]){votes[p.poll].n++;if (votes[p.poll].names.length < 6) votes[p.poll].names.push(p.name);}});
const crowd = items.map((it,i) =>{
if (isMovie(it)) return{m:0,n:results[i].n,ok:results[i].ok,mv:1};
const v = ents(results[i].scores).map(([,s]) => s.g).filter(x => x > 0);return{m:v.length?Math.round(medianGuess(v) * 100) / 100:0,n:v.length};
});
const final ={
info:{at:store.TS,count:list.length,items:items.length,bonus:set.bonus},
board:list.slice(0,10).map(e => Object.assign({pid:e.pid,name:e.name,total:e.total,rank:e.rank},e.icon?{icon:e.icon}:{})),
poll:votes,players,crowd,trump,petResults:PETS.map((_,i)=>petStats(room,i))
};
return{results,final,list};
}
const PHOTO_OK ={};
const photoChain = it => [photosIn()?ITEM_PHOTOS[it.id]:'',isMovie(it)?it.clue && it.clue.photo:it.photo,it.photoUrl].filter(Boolean);
let preloadLater = null;
let upNextImage=null;
function preloadPhotos(list = []){
if(document.hidden||navigator.connection?.saveData)return;
const first=list[0] && PHOTO_REELS?.[list[0].id]?.[0];
if(first &&!first.startsWith('data:') && upNextImage?.getAttribute('src')!==first){
const im=upNextImage=new Image();im.decoding='async';im.fetchPriority='low';im.src=first;
}
if (!photosIn()){preloadLater = (preloadLater || []).concat(list);return;}
list.forEach(it =>{
if (it.id in PHOTO_REELS || it.id in PHOTO_OK || (WINDOW_PRINTS[it.id] &&!it.photoFirst) || isMovie(it)) return;
const chain = photoChain(it);
if (!chain.length){PHOTO_OK[it.id] = null;return;}
let k = 0;
const next = () =>{
if (k >= chain.length){PHOTO_OK[it.id] = null;return;}
const im = new Image(),src = chain[k++];
im.referrerPolicy = 'no-referrer';
im.onload = () =>{PHOTO_OK[it.id] = src;};
im.onerror = next;im.src = src;
};
next();
});
}
const QUESTION_PHOTOS ={};
const MOVIE_PRINTS ={};
const MOVIE_VIGNETTES ={};
const WINDOW_PRINTS ={};
const WIDE_PHOTOS = new Set([6]);
let wideFx = 0;
function itemIllustration(id,art,label){
const print = QUESTION_PHOTOS[id] || WINDOW_PRINTS[id];
if (!print || art === 'postcard') return ART[art] || '';
const href = 'data:image/webp;base64,' + print,wide = WIDE_PHOTOS.has(+id),fid = wide?'wpb' + (++wideFx):'';
return '<svg class="catalogue-print' + (wide?' wide-photo':'') + '" viewBox="0 0 400 400" role="img" aria-label="'+esc(label || 'Item illustration')+'">' + (wide?'<defs><filter id="' + fid + '" x="-15%" y="-15%" width="130%" height="130%" color-interpolation-filters="sRGB"><feGaussianBlur stdDeviation="14"/><feColorMatrix type="saturate" values="1.1"/><feComponentTransfer><feFuncR type="linear" slope=".62"/><feFuncG type="linear" slope=".62"/><feFuncB type="linear" slope=".62"/></feComponentTransfer></filter></defs>' +
'<image x="-36" y="-36" width="472" height="472" href="' + href + '" preserveAspectRatio="xMidYMid slice" filter="url(#' + fid + ')"/>':'') + '<image width="400" height="400" href="' + href + '"/></svg>';
}
function reelFigure(it,reel,t0,label){
const alt = esc(label || ''),slides = reel.map((p,k) =>{
const src = p,on = k?'':' on',soft = SOFT.get(it.id + ':' + k);
return '<img fetchpriority="'+(k?'auto':'high')+'" class="trivia-image reel-img' + on + '" data-k="' + k + '" src="' + src + '" alt="' + (k?'':alt) + '"' + (k?' aria-hidden="true"':'') + ' decoding="async">' +
(typeof soft === 'string' && soft?'<img class="trivia-bd reel-img soft' + on + '" data-k="' + k + '" src="' + soft + '" alt="" aria-hidden="true">'
:'<img class="trivia-bd reel-img' + on + '" data-k="' + k + '" src="' + src + '" alt="" aria-hidden="true" decoding="async">');
}).join('');
return '<figure class="trivia-plate trivia-photo trivia-reel art-reel" data-item="' + it.id + '" data-n="' + reel.length + '" data-k="0"' + (t0 > 0?' data-t0="' + t0 + '"':'') + routePoster(it) + '>' + slides + routeArtHTML(it) + '</figure>';
}
function artHTML(it,t0){
const reel = typeof reelOf === 'function'?reelOf(it.id):null;
if (reel && reel.length) return reelFigure(it,reel,t0,it.alt || it.name);
if (typeof PHOTO_REELS!== 'object') return '<i class="reel-wait" hidden data-item="' + it.id + '"' + (t0 > 0?' data-t0="' + t0 + '"':'') + '></i>' + itemIllustration(it.id,it.art,it.alt || it.name);
if ((QUESTION_PHOTOS[it.id] || WINDOW_PRINTS[it.id]) &&!(it.photoFirst && PHOTO_OK[it.id])) return itemIllustration(it.id,it.art,it.alt || it.name);
const known = PHOTO_OK[it.id];
const list = known?[known]:known === null?[]:photoChain(it);
if (!list.length) return itemIllustration(it.id,it.art,it.name);
const fit = ['cover','poster'].includes(it.photoFit)?it.photoFit:'contain';
const img = `<img class="ph-${fit}" src="${esc(list[0])}" data-id="${it.id}" data-chain="${esc(list.slice(1).join('|'))}" data-art="${esc(it.art)}" alt="${esc(it.alt || it.name)}" referrerpolicy="no-referrer" decoding="async">`;
return fit === 'contain'?img:`<img class="ph-bd${fit === 'poster'?' keep':''}" src="${esc(list[0])}" data-id="${it.id}" alt="" aria-hidden="true" referrerpolicy="no-referrer" decoding="async" onerror="this.style.visibility='hidden'">` + img;
}
function fitOne(img){
const a = img.parentElement;if (!a ||!img.naturalWidth ||!/\bph-(cover|poster)\b/.test(img.className)) return;
const w = a.clientWidth,h = a.clientHeight;if (!w ||!h) return;
const fr = w / h,ir = img.naturalWidth / img.naturalHeight;
a.classList.toggle('fit',img.classList.contains('ph-poster') || 1 - Math.min(fr / ir,ir / fr) > .1);
}
const fitArt = (root = document) => $$('.art > img.ph-cover, .art > img.ph-poster',root).forEach(fitOne);
let fitRaf = 0;
addEventListener('resize',() =>{cancelAnimationFrame(fitRaf);fitRaf = requestAnimationFrame(() => fitArt());});
const photosIn = () => typeof ITEM_PHOTOS === 'object' &&!!ITEM_PHOTOS;
function toArt(img){
if (!img.dataset.art){img.remove();return;}
const w = document.createElement('div');w.innerHTML = itemIllustration(img.dataset.id,img.dataset.art,img.alt);
const n = w.firstElementChild;
if (n && n.getAttribute('role') === 'img' && img.alt) n.setAttribute('aria-label',img.alt);
if (n) img.replaceWith(n);else img.remove();
}
function photosArrived(){
if (!photosIn()) return;
for (const id in ITEM_PHOTOS) if (ITEM_PHOTOS[id]) PHOTO_OK[id] = ITEM_PHOTOS[id];
if (preloadLater){const l = preloadLater;preloadLater = null;preloadPhotos(l);}
$$('img[data-id]').forEach(img =>{
const src = ITEM_PHOTOS[img.dataset.id];
if (src){
if (img.getAttribute('src')!== src){img.dataset.chain = '';img.src = src;}
img.style.visibility = '';delete img.dataset.wait;
}else if (img.dataset.wait) toArt(img);
});
}
function wireArt(root){
$$('img[data-art]',root).forEach(img =>{
if (img.dataset.wired) return;img.dataset.wired = '1';
img.addEventListener('load',() => fitOne(img));
img.addEventListener('error',() =>{
const rest = (img.dataset.chain || '').split('|').filter(Boolean);
if (rest.length){img.dataset.chain = rest.slice(1).join('|');img.src = rest[0];return;}
if (!photosIn()){img.dataset.wait = '1';img.style.visibility = 'hidden';return;}
toArt(img);
});
});
}
function mk(cls,html){const d = document.createElement('div');d.className = cls;d.innerHTML = html;return d;}
function fitLine(n,min = 16){
if (!n ||!n.isConnected) return;
n.style.fontSize = '';n.style.whiteSpace = 'nowrap';
let px = parseFloat(getComputedStyle(n).fontSize) || 0;
while (px > min && n.scrollWidth > n.clientWidth + 1){px -= 1;n.style.fontSize = px + 'px';}
}
function PriceRow(nD,opt ={}){
const DH = 124;
const TIP_X = 30,TIP_Y = 9;
const el = document.createElement('div');el.className = 'prow';
let slots ={},commas ={},sign,hand,anims = [],timers = [];
const panels = Array.from({length:30},(_,k) => `<div class="pan k${k % 10}">${k % 10}</div>`).join('');
const drum = (s,small) => `<div class="pdg${small?' sm':''}" data-slot="${s}"><div class="pwin"><div class="strip">${panels}</div><div class="blur"></div><div class="lit"></div><div class="flash"></div></div></div>`;
const panelH = s => s.classList.contains('sm')?70:DH;
function build(){
let h = '<div class="psign">$</div>';
for (let p = nD - 1;p >= 0;p--){h += drum('d' + p);if (p > 0 && p % 3 === 0) h += `<div class="pcomma" data-comma="${p}">,</div>`;}
h += `<div class="pcents">${drum('c0',true)}${drum('c1',true)}</div>`;
h += `<div class="phand"><div class="hov"><div class="tapper">${BART.MITTEN}</div></div></div>`;
el.innerHTML = h;
slots ={};$$('.pdg',el).forEach(d =>{slots[d.dataset.slot] = d;});
commas ={};$$('.pcomma',el).forEach(c =>{commas[c.dataset.comma] = c;});
sign = $('.psign',el);hand = $('.phand',el);
}
build();
const at = (ms,fn) => timers.push(setTimeout(fn,Math.max(0,ms)));
const restart = (node,cls) =>{node.classList.remove(cls);void node.offsetWidth;node.classList.add(cls);};
function fx(cls,html){const n = document.createElement('div');n.className = 'fx ' + cls;if (html) n.innerHTML = html;el.appendChild(n);return n;}
function fly(node,frames,opts){const a = node.animate(frames,Object.assign({fill:'forwards'},opts));a.onfinish = () => node.remove();anims.push(a);return a;}
function stop(){
timers.forEach(clearTimeout);timers = [];
anims.forEach(a =>{try{a.cancel();}catch (e){}});anims = [];
$$('.fx',el).forEach(n => n.remove());
}
const centerX = s => s.offsetLeft + s.offsetWidth / 2;
function lock(s,digit,big){
s.classList.remove('spin','creep','hold');
$('.lit',s).textContent = digit;
restart(s,'locked');restart(s,'pop');
s.classList.add('used');
Sfx.clunk(big?2:s.dataset.slot[0] === 'c'?1:0);
}
function placeHand(s,cls){
if (!hand) return;
const x = (centerX(s) - TIP_X).toFixed(1),y = (s.offsetTop + s.offsetHeight - 10 - TIP_Y).toFixed(1);
if (cls === 'enter'){
hand.style.transition = 'none';hand.className = 'phand';
hand.style.transform = `translate(${x}px, ${+y + 130}px)`;void hand.offsetWidth;
hand.style.transition = '';cls = '';
}
hand.className = 'phand on' + (cls?' ' + cls:'');
hand.style.transform = `translate(${x}px, ${y}px)`;
}
function tapHand(){if (hand) restart($('.tapper',hand),'tap');}
function dropHand(){if (hand){hand.className = 'phand sweep';hand.style.transform += ' translateY(150px)';}}
function rollIn(s,d,dur){
if (calmMotion()) return;
s.classList.remove('spin','locked');s.classList.add('creep');
const ph = panelH(s),a = 10 + d - 3,b = 10 + d;
anims.push($('.strip',s).animate([{transform:`translateY(${-a * ph}px)`},{transform:`translateY(${-b * ph}px)`}],
{duration:dur,easing:'cubic-bezier(.22,1.45,.45,1)',fill:'forwards'}));
}
function creep(s,d,dur,tz){
if (calmMotion()) return;
tz = tz ||{roll:4,hold:.48,nudges:2};
s.classList.remove('spin');s.classList.add('creep');
const y = k => -(10 + k) * DH,n = tz.roll,rollEnd = 1 - tz.hold;
const w = Array.from({length:n},(_,j) => Math.pow(1.3,j)),wsum = w.reduce((a,b) => a + b,0);
const frames = [{transform:`translateY(${y(d - 1 - n)}px)`,offset:0,easing:'cubic-bezier(.2,.7,.3,1)'}],ticks = [];
let acc = 0;
for (let j = 0;j < n;j++){
acc += w[j] / wsum * rollEnd;const off = +Math.min(rollEnd,acc).toFixed(4);ticks.push(off);
frames.push({transform:`translateY(${y(d - n + j)}px)`,offset:off,easing:j === n - 1?'ease-in-out':'cubic-bezier(.2,.7,.3,1)'});
}
const hang = tz.nudges > 1?[[-9,.19],[2,.34],[-16,.58],[1,.77]]:[[-14,.42],[1,.76]];
hang.forEach(([dy,f],k) => frames.push({transform:`translateY(${y(d - 1) + dy}px)`,offset:+(rollEnd + tz.hold * f).toFixed(4),easing:k === hang.length - 1?'cubic-bezier(.5,0,.4,1.6)':'ease-in-out'}));
frames.push({transform:`translateY(${y(d)}px)`,offset:1});
anims.push($('.strip',s).animate(frames,{duration:dur,fill:'forwards'}));
ticks.forEach(o => at(o * dur,() => Sfx.tickSoft()));
at(rollEnd * dur,() => s.classList.add('hold'));
}
function puff(s){
if (calmMotion()) return;
const x = centerX(s),y = s.offsetTop + s.offsetHeight - 30;
for (let k = 0;k < 2;k++){
const p = fx('puff');p.style.left = (x + (k?22:-18)) + 'px';p.style.top = y + 'px';
fly(p,[{transform:'translateY(0) scale(.3)',opacity:.9},{transform:`translate(${k?26:-26}px, -50px) scale(1.6)`,opacity:0}],{duration:1000 + k * 200,easing:'cubic-bezier(.2,.7,.3,1)'});
}
}
function flare(){
if (calmMotion()) return;
restart(el,'flare');
const c1 = slots.c1,x0 = sign.offsetLeft,x1 = c1.offsetLeft + c1.offsetWidth;
const b = fx('burst');
const w = x1 - x0 + 300;b.style.width = w + 'px';b.style.height = '380px';b.style.left = (x0 - 150) + 'px';b.style.top = '-126px';
fly(b,[{transform:'scale(.55)',opacity:0},{opacity:1,offset:.25},{transform:'scale(1.3)',opacity:0}],{duration:1500,easing:'ease-out'});
if (opt.bits){
const bits = fx("bits",burstHTML(x1 + 30,x1 + 360,Math.round(x1)));
setTimeout(() => bits.remove(),3400);
}
Sfx.sting();Sfx.flutter();
}
const unusedSlots = plan =>{const out = [];for (let p = plan.lead + 1;p < nD;p++) out.push(slots['d' + p]);return out;};
function slam(plan){
const dead = unusedSlots(plan);
dead.forEach(s =>{s.classList.remove('spin','creep');s.classList.add('dead');puff(s);});
if (dead.length){restart(el,'quake');Sfx.slam();}
}
function settle(plan){
unusedSlots(plan).forEach(s => s.classList.add('gone'));
Object.entries(commas).forEach(([p,c]) =>{if (+p > plan.lead) c.classList.add('gone');});
}
return{
el,
get nD(){return nD;},
resize(n){stop();nD = n;build();},
reset(){stop();build();},
play(plan,{elapsed = 0,withHand = true}={}){
stop();
const T = (ms,fn) => at(ms - elapsed,fn);
const all = Object.values(slots);
T(0,() =>{all.forEach(s => setTimeout(() => s.classList.add('open'),Math.random() * 90));Sfx.creak();});
T(240,() =>{all.forEach(s =>{const b = $('.blur',s);b.style.animationDuration = (.17 + Math.random() * .08).toFixed(3) + 's';b.style.animationDelay = (-Math.random()).toFixed(2) + 's';s.classList.add('spin');});Sfx.whir((plan.creepAt - 240) / 1000);});
if (withHand) T(380,() => placeHand(slots.c1,'enter'));
plan.locks.forEach(L =>{
const s = slots[L.slot];
if (withHand){T(L.at - 210,() => placeHand(s));T(L.at - 30,tapHand);}
T(L.at - 240,() => rollIn(s,L.d,240));
T(L.at,() =>{
lock(s,L.d);
const p = +L.slot.slice(1);
if (L.slot[0] === 'd' && commas[p]) commas[p].classList.add('lit');
});
});
T(plan.slam,() => slam(plan));
T(plan.settle,() => settle(plan));
const leadSlot = slots['d' + plan.lead];
const closing = plan.empties > 0,back = Math.max(plan.creepAt - 210,plan.settle + 560);
if (withHand && closing) T(plan.slam - 40,dropHand);
if (withHand){T(closing?back:plan.creepAt - 210,() => placeHand(leadSlot,closing?'enter':''));T(Math.max(plan.creepAt + 60,closing?back + 280:0),() => placeHand(leadSlot,'hover'));}
T(plan.creepAt,() =>{creep(leadSlot,plan.leadDigit,plan.creep,plan.tease);if (commas[plan.lead]) commas[plan.lead].classList.add('lit');});
if (withHand){T(plan.land - 200,() => placeHand(leadSlot));T(plan.land - 30,tapHand);T(plan.land + 320,dropHand);}
T(plan.land,() =>{lock(leadSlot,plan.leadDigit,true);restart(el,'quake');sign.classList.add('lit');});
T(plan.flare,() => flare());
},
finish(plan,{withFlare = false}={}){
stop();
el.classList.add('instant');
Object.values(slots).forEach(s =>{
s.classList.remove('spin','creep','hold','pop','locked','open','dead','gone','used');
const slot = s.dataset.slot,p = slot[0] === 'c'?null:+slot.slice(1);
if (p!= null && p > plan.lead){s.classList.add('dead','gone');return;}
const d = slot === 'c0'?Math.floor(plan.cc / 10):slot === 'c1'?plan.cc % 10:Math.floor(plan.dollars / Math.pow(10,p)) % 10;
$('.lit',s).textContent = d;s.classList.add('open','locked','used');
});
Object.entries(commas).forEach(([p,c]) =>{c.classList.toggle('lit',+p <= plan.lead);c.classList.toggle('gone',+p > plan.lead);});
sign.classList.add('lit');
if (hand) hand.className = 'phand';
void el.offsetWidth;el.classList.remove('instant');
if (withFlare){Sfx.slam();flare();}
},
stop
};
}
const MVI = XART.ICON;
const MV_TWINE = '<svg class="twine" viewBox="0 0 110 70" aria-hidden="true"><g fill="none" stroke-linecap="round"><path d="M92 56C70 30 40 60 8 18" stroke="#fffaf0" stroke-width="5"/><path d="M92 56C70 30 40 60 8 18" stroke="#c8202c" stroke-width="5" stroke-dasharray="6 6"/><path d="M92 60C66 44 38 30 4 40" stroke="#fffaf0" stroke-width="4.5"/><path d="M92 60C66 44 38 30 4 40" stroke="#c8202c" stroke-width="4.5" stroke-dasharray="6 6"/></g></svg>';
const srcLine = f =>!f?'':/^sources?\b/i.test(f)?f:'Source: ' + f;
function clueAlt(c){
if (!c) return '';
if (c.alt) return c.alt;
if (c.card === 'icons') return c.label || (c.icons || []).join(', ');
if (c.card === 'receipt') return `A store receipt from ${c.store}. Items: ${(c.lines || []).join('. ')}.${c.footer?' Footer: ' + c.footer:''}`;
if (c.card === 'tag') return `A gift tag. To: ${c.to}. From: ${c.from}. Inside: ${c.inside}`;
if (c.card === 'review') return `A one-star customer review titled ${c.title}. It reads: ${c.body} Signed: ${c.reviewer}.`;
return '';
}
function theaterFrame(){
const id = BART.id('theater');
const drape = `<path d="M0 0h103C88 15 68 41 47 57 39 64 29 69 20 71c8 12 11 27 12 45H0z" fill="url(#${id}-velvet)"/>
    <g fill="none" stroke-linecap="round"><path d="M6-2q11 39 11 66m15-67q1 38-13 69M61-4Q49 30 23 63m65-66Q66 29 28 61M13 78q4 19 0 37m6-39q6 20 6 37" stroke="#7c3949" stroke-width="2.3" opacity=".78"/>
    <path d="M22 0q6 34-5 65M49 0Q43 31 21 63m53-62Q55 32 25 61" stroke="#efab82" stroke-width=".8" opacity=".83"/>
    <path d="M0 71q9 1 22-6m-21 9q12 0 22-6m-2 2c8 2 12 4 11 8l-3 3" stroke="#e6bf7f" stroke-width="1.5"/>
    <path d="m29 82-2 5m3-5-1 6m2-6v6" stroke="#e7c38c" stroke-width="1"/></g>`;
return `<svg class="theater-frame" viewBox="0 0 400 300" preserveAspectRatio="none" aria-hidden="true"><defs>
    <linearGradient id="${id}-velvet" x2="1" y2=".2"><stop stop-color="#482333"/><stop offset=".16" stop-color="#9c4a53"/><stop offset=".31" stop-color="#703341"/><stop offset=".44" stop-color="#a55058"/><stop offset=".6" stop-color="#6a3241"/><stop offset=".78" stop-color="#914653"/><stop offset="1" stop-color="#5d2d3d"/></linearGradient>
    <linearGradient id="${id}-brass" x2="0" y2="1"><stop stop-color="#f6da97"/><stop offset=".36" stop-color="#b58a59"/><stop offset=".66" stop-color="#816144"/><stop offset="1" stop-color="#efce8f"/></linearGradient></defs>
    <g transform="scale(1 2.61)"><g class="theater-curtain">${drape}</g></g><g transform="translate(400) scale(-1 2.61)"><g class="theater-curtain">${drape}</g></g>
    <path d="M0 0h400v12h-22l-6 4H248l-8-4h-80l-8 4H28l-6-4H0z" fill="#273c40" stroke="url(#${id}-brass)" stroke-width="1.6"/>
    <path d="M0 4h400M8 7h110m164 0h111" fill="none" stroke="#f4d58f" stroke-width="1"/>
    <g fill="#e1b977"><path d="m178 6 16 2-3 2zm44 0-16 2 3 2zM200 4l5 4-5 4-5-4z"/></g>
    <path d="M0 291q200 5 400 0v9H0z" fill="url(#${id}-brass)"/></svg>`;
}
const OWN_PICS ={};
function checkOwnPics(){
ITEMS.concat(ENCORE_ITEMS).forEach(it =>{
const f = isMovie(it) && it.clue && it.clue.card === 'trivia' && it.clue.photo;if (!f || f in OWN_PICS) return;
OWN_PICS[f] = undefined;
const im = new Image();im.onload = () =>{OWN_PICS[f] = true;};im.onerror = () =>{OWN_PICS[f] = false;};im.src = f;
});
}
function ownPicMissing(img){
const f = img.dataset.own;if (f) OWN_PICS[f] = false;
const fig = img.closest('figure');if (!fig) return;
const id = fig.dataset.pic,print = QUESTION_PHOTOS[id] || MOVIE_PRINTS[id] || MOVIE_VIGNETTES[id];
img.onerror = null;img.removeAttribute('data-own');
if (print) img.src = 'data:image/webp;base64,' + print;
if (!QUESTION_PHOTOS[id]){fig.classList.remove('trivia-photo');const bd = fig.querySelector('.trivia-bd');if (bd) bd.remove();}
}
const REEL ={poster:4500,scene:3500};
const reelOf = id => (typeof PHOTO_REELS === 'object' && PHOTO_REELS && PHOTO_REELS[id]) || null;
const SOFT = new Map();
function softCopy(key,src,done){
const have = SOFT.get(key);
if (typeof have === 'string'){done(have);return;}
if (have){have.push(done);return;}
const waiting = [done];SOFT.set(key,waiting);
const finish = url =>{SOFT.set(key,url);waiting.forEach(f =>{try{f(url);}catch (e){}});};
const im = new Image();
im.onload = () =>{
try{
const W = im.naturalWidth,H = im.naturalHeight;if (!W ||!H) return finish('');
let cur = im,cw = W,ch = H;
while (cw > 72){
const t = document.createElement('canvas');t.width = Math.max(18,Math.round(cw / 2));t.height = Math.max(1,Math.round(t.width * H / W));
const c = t.getContext('2d');c.imageSmoothingEnabled = true;if ('imageSmoothingQuality' in c) c.imageSmoothingQuality = 'high';
c.drawImage(cur,0,0,t.width,t.height);cur = t;cw = t.width;ch = t.height;
}
const tiny = document.createElement('canvas');tiny.width = 18;tiny.height = Math.max(1,Math.round(18 * H / W));
const c1 = tiny.getContext('2d');c1.imageSmoothingEnabled = true;c1.drawImage(cur,0,0,tiny.width,tiny.height);
const out = document.createElement('canvas');out.width = 72;out.height = Math.max(1,Math.round(72 * H / W));
const c2 = out.getContext('2d');c2.imageSmoothingEnabled = true;if ('imageSmoothingQuality' in c2) c2.imageSmoothingQuality = 'high';
c2.drawImage(tiny,0,0,out.width,out.height);
c2.fillStyle = 'rgba(0,0,0,.45)';c2.fillRect(0,0,out.width,out.height);
finish(out.toDataURL('image/jpeg',.85));
}catch (e){finish('');}
};
im.onerror = () => finish('');
im.src = src;
}
function softenReel(el){
if (el._soft) return;el._soft = true;
const bds = Array.from(el.querySelectorAll('img.trivia-bd'));
let left = bds.length;
const ready = () => el.classList.add('soft-ready');
if (!left) ready();
setTimeout(ready,1500);
bds.forEach(img => softCopy(el.dataset.item + ':' + img.dataset.k,img.getAttribute('src'),url =>{
if (url){img.src = url;img.classList.add('soft');}
if (--left <= 0) ready();
}));
el.querySelectorAll('img').forEach(img =>{if (img.decode) img.decode().catch(() =>{});});
}
const CUTS={
mirror:[9,0,24.95,'Opening number','The Killers','Live from the men’s room','Happy birthday, Mom!'],
a:[8,1.4,14.7,'Sponsored • 1 / 5','You asked for it.','A Christmas special','One night only  ✦  Your living room'],
b:[6,0,9.3,'Sponsored • 2 / 5','You’ve seen the suit.','One man. One microphone.','The dress code is beige.'],
c:[7,29,42.2,'Sponsored • 3 / 5','A very special guest','Back by his own request','All seats are front row.'],
d:[6,32.5,43.6,'Sponsored • 4 / 5','The Perfect Christmas','The fourth farewell tour','One more encore guaranteed.'],
e:[7,60.6,82.4,'Sponsored • 5 / 5','The grand finale','The Christmas encore','Happy birthday, Mom!'],
franklin:[0,0,58.8,'Breaking news','Benjamin Franklin arrested','Philadelphia  •  Special report','More on this as it develops'],
pink:[-1,0,4.2,'Instant replay','Pretty in pink','New York City','From Mom’s camera roll']
};
const CUTLIST={0:['mirror','a'],3:['pink'],5:['b'],10:['franklin'],12:['c'],19:['d'],[N_ITEMS]:['e']};
const OLD_CUTS={0:['mirror','a'],3:['pink'],5:['b'],9:['franklin'],11:['c'],18:['d'],24:['e']};
const PET_AT=17;
const programFor=items=>items?.length===24?{CUTLIST:OLD_CUTS,PET_AT:16,N_ITEMS:24}:{CUTLIST,PET_AT,N_ITEMS:items?.length||N_ITEMS};
const spotName=k=>k==='mirror'?'The Killers • Opening number':k==='franklin'?'Breaking news • Benjamin Franklin':k==='pink'?'Mom’s New York video':'Ryan James Monroe • '+CUTS[k][3];
const durationFor=k=>CUTS[k][2]-CUTS[k][1];
const cueFor=(to,j=0,program=CUTLIST)=>{const k=program[to][j];return{k,to,j,at:store.serverNow()+(j?300:1050),dur:durationFor(k)}};
const afterCut=b=>b.k==='mirror'?{kind:'rollNext',label:'Skip to sponsor'}:b.k==='e'?{kind:'final',label:'Skip to results'}:{kind:'show',arg:b.to,label:'Skip to question '+(b.to+1)};
const POSTERS={"mirror":"show/still-mirror-ad9e864d32.webp","a":"show/still-a-7465dae926.webp","b":"show/still-b-6b221d7930.webp","c":"show/still-c-e54a9dcc4c.webp","d":"show/still-d-f1b7307fea.webp","e":"show/still-e-a3ff96148d.webp","franklin":"show/still-franklin-4abd4d9e59.webp"};
const Bumper=(()=>{
let active=null,prepared=null,prepTimer=0,planned='',sky=null,phoneMuted=true;
function drop(){
if(prepared){prepared.v.removeAttribute('src');prepared.v.load();prepared=null}
}
function schedule(k,delay=900){
if(!k||k===planned||k===active?.k)return;
if(navigator.connection?.saveData||document.hidden)return;
clearTimeout(prepTimer);planned=k;
prepTimer=setTimeout(()=>{
if(document.hidden){planned='';return}
if(k==='call'){TrumpLine.warm();return}
if(k==='pink'){sky=new Image();sky.fetchPriority='low';sky.src=FAMILY_SKY;return}
if(!FAMILY_VIDEO[k])return;
drop();
const v=document.createElement('video');
v.muted=true;v.playsInline=true;v.preload='auto';
prepared={k,v};v.poster=POSTERS[k];v.src=FAMILY_VIDEO[k];
},delay)
}
function ahead(index,items=ITEMS,phone=true){
const{CUTLIST}=programFor(items);
if(index<0)return;
if(GAME.sponsorBumper&&CUTLIST[index+1])schedule(CUTLIST[index+1][0]);
else if(phone&&items[index+1]?.call&&GAME.trumpCall!==false)schedule('call');
}
function close(){
const a=active;if(!a)return;active=null;clearInterval(a.interval);
if(a.v){a.v.onended=a.v.onloadedmetadata=null;a.v.onpause=a.v.onerror=a.v.onplaying=null;a.v.pause();a.v.removeAttribute('src');a.v.load();if(a.url)URL.revokeObjectURL(a.url)}
a.el.remove();
}
function play(b,done,phone){
if(active?.at===b.at&&active.k===b.k)return;
close();
clearTimeout(prepTimer);planned='';
if(prepared&&(prepared.k!==b.k||prepared.v.error))drop();
const start=0,stop=b.dur,[id,,,tag,headline,sub,tail]=CUTS[b.k],ad=id>=6&&id<=8,news=id===0,still=id===-1;
const el=mk('ad-break family-air '+(ad?'rjm':news?'bulletin':still?'dolly':'mirror'),
`<div class="ab-top"><span class="ab-tag">${tag}</span><span class="ab-title">${ad?'The Perfect Christmas':news?'Allen Family News':'Allen family • After Dark'}</span><span class="ab-count"><b></b>s</span></div>
    <div class="broadcast"><div class="footage">${still?'<img alt="The Empire State Building in pink" src="'+FAMILY_SKY+'">':'<video playsinline preload="auto"></video>'}</div>
    <div class="copy"><small>${sub}</small>${ad?'<h2>Ryan James<br><i>Monroe</i></h2>':'<h2>'+headline+'</h2>'}
    ${ad?'<div class="adLine">'+headline+'</div>':''}<p>${tail}</p></div></div>
    <div class="airTools">${still?'':'<button type="button" class="ab-sound">Sound on</button>'}${done?'<button type="button" class="ab-sound skip">Skip</button>':''}</div>`);
el.setAttribute('role','dialog');el.setAttribute('aria-label',spotName(b.k));document.body.appendChild(el);
if(prepared&&!still)$('video',el).replaceWith(prepared.v);
const v=still?null:$('video',el),sound=still?null:$('.ab-sound:not(.skip)',el),count=$('.ab-count b',el);
const a=active={el,v,k:b.k,at:b.at,phone,solo:!!done};
const clock=done?()=>Date.now():()=>store.serverNow();
const finish=()=>{if(active!==a)return;close();if(done)done()};
if(done) $('.skip',el).onclick=finish;
let launched=false,attempting=false,buffering=false;
const solo=!!done;
const soundText=a.paint=()=>{
if(!sound||active!==a)return;
const label=v.error?'Tap to retry':buffering&&!v.paused?'Loading…':launched&&v.paused&&!v.ended?'Tap to play':v.muted?'Sound on':'Mute';
if(sound.textContent!==label)sound.textContent=label;
sound.setAttribute('aria-label',label)
};
async function run(){
if(!v||attempting||active!==a)return;
attempting=true;
try{await v.play()}catch(e){
if(active===a&&!v.muted&&!v.error&&e?.name!=='AbortError'){
v.muted=true;try{await v.play()}catch{}
}
}finally{attempting=false;soundText()}
}
if(v){
v.muted=phone&&!solo?phoneMuted:!Sfx.on;
if(!prepared){v.poster=POSTERS[b.k];v.src=FAMILY_VIDEO[b.k]}
prepared=null;
if(b.k==='mirror')schedule('a',4800);
if(b.k==='a')preloadPhotos([ITEMS[0]]);
v.onloadedmetadata=()=>{const t=(clock()-b.at)/1000;if(!solo&&t>.2)v.currentTime=Math.min(stop-.05,t)};
v.onplaying=v.onpause=v.onerror=()=>{buffering=false;soundText()};
if(solo)v.onended=finish;
v.addEventListener('waiting',()=>{buffering=true;soundText()});
sound.onclick=()=>{
if(active!==a)return;
const retry=!!v.error;
if(retry){attempting=false;buffering=false;v.load()}
else if(!launched||!v.paused)v.muted=!v.muted;
else if(v.muted)v.muted=false;
if(phone&&!solo)phoneMuted=v.muted;
if(launched||retry){launched=true;run()}
soundText()
};
soundText()
}
function tick(){
if(active!==a)return;
const elapsed=(clock()-b.at)/1000;
const t=solo&&v?(v.currentTime||0):elapsed;
if((solo&&v?v.ended:t>=b.dur))return finish();
const left=String(Math.max(0,Math.min(Math.ceil(b.dur),Math.ceil(b.dur-t))));
if(count.textContent!==left)count.textContent=left;
el.classList.toggle('lastBar',t>b.dur-3.8);
if(elapsed<0||!v)return;
if(!launched){launched=true;run()}
if(!solo&&v.readyState>=2&&!v.seeking&&!v.paused&&Math.abs(v.currentTime-t)>.65)v.currentTime=Math.min(stop-.05,t);
if(!v.paused)v.volume=Math.max(.01,Math.min(1,(b.dur-t)*2,.2+t*4));
}
a.interval=setInterval(tick,125);tick();
}
return{ahead,setMuted(muted){if(active?.v&&!active.phone){active.v.muted=muted;active.paint()}},
room(r,phone=false){
const st=r?.state,b=st?.bumper;
if(b&&CUTS[b.k]&&store.serverNow()<b.at+b.dur*1000){play(b,null,phone);return}
close();
if(!st||st.phase==='end'){clearTimeout(prepTimer);planned='';drop();return}
if(!b&&st.phase==='lobby'&&!isAsync(r)&&GAME.sponsorBumper)schedule('mirror',750);
if(!b&&(st.phase==='item'||st.phase==='reveal'||st.phase==='standings')&&!st.call&&!st.pet){
const items=liveItems(r);ahead(st.index,items,phone);
if(items[st.index+1])preloadPhotos([items[st.index+1]]);
}
},
solo(k,done){play({k,at:Date.now()+300,dur:durationFor(k)},done,false)}};
})();
const PETS=[
['Daisy',['Daisy Doozers','Dingy Dong Dangy','Daze','Baby Daze']],
['Leo',['Leo Shmeo','Itty Bitty Leo Shmeroni','Little Baby Boy Itty Bitty Leo Shmeorone','Shmeroner']],
['Django',['Djaaaaannnnnnngggggg','Old-Man-Djang','Pervert','Janga']]
];
const validVote=v=>typeof v==='string'&&v.length===4&&v.split('').sort().join('')==='0123';
function petStats(r,k){
const ballots=namedPlayers(r).map(([id])=>r.pets?.[k]?.[id]).filter(validVote);
const rows=PETS[k][1].map((name,i)=>({name,score:ballots.reduce((s,b)=>s+4-b.indexOf(String(i)),0)})).sort((x,y)=>y.score-x.score);
return{rows,n:ballots.length};
}
const PetShow=(()=>{
let box,key='',draft='',sent='',sending=false,latest,problem=false;
function clear(){box?.remove();box=null;key='';sent=draft='';sending=false;problem=false}
function update(r,base,pid,onDone){
const state=r?.state?.pet;
if(!state||!PETS[state.k]||(pid&&!r.players?.[pid]))return clear();
const k=state.k,[pet,names]=PETS[k],id=[base,pid,state.at,k,state.show].join('|'),{rows,n}=state.tally||petStats(r,k);
latest=r;
if(id!==key){clear();key=id;box=mk('ad-break nickshow','');box.setAttribute('role','dialog');box.setAttribute('aria-label',pet+' nickname vote');document.body.append(box)}
const vote=r.pets?.[k]?.[pid];
if(!sending&&!problem&&validVote(vote)&&vote!==sent){sent=vote;draft=vote}
const locked=!!sent,result=state.show,voting=pid&&!result&&!locked;
let html=`<section class="petSheet"><div class="nickTop">✦ &nbsp; The nickname awards &nbsp; • &nbsp; ${k+1} / 3 &nbsp; ✦</div>
   <h2>${pet}<i>’s</i> ${result?'results':'nicknames'}</h2>`;
if(result){
html+=`<p>${n?n+' ballot'+(n===1?'':'s')+' · 4, 3, 2, 1 points in order':'No ballots this time'}</p><div class="nickList">`+rows.map((v,i)=>`<div class="nickRow ${n&&v.score===rows[0].score?'golden':''}" style="--delay:${(3-i)*.19}s;--fill:${100*v.score/Math.max(1,4*n)}%"><b>${n?rows.findIndex(z=>z.score===v.score)+1:'–'}</b><span>${v.name}</span><strong>${v.score}</strong></div>`).join('')+'</div>';
}else{
html+=`<p role="status" aria-live="polite">${!pid?'Rank all four on your phone, favorite first.':locked?'Your ranking is in!':problem?'Couldn’t save. Check your connection and lock in your order again.':sending?'Saving your ranking…':draft.length===4?'Check your order, then lock it in.':'Tap your favorite first, then the rest in order.'}</p><div class="nickList">`;
const indices=locked?[...sent].map(Number):[0,1,2,3];
html+=indices.map(i=>{const rank=draft.indexOf(String(i))+1,tag=voting?'button':'div';return `<${tag} class="nickRow ${rank?'chosen':''}" ${voting?'type="button" data-pick="'+i+'" aria-pressed="'+!!rank+'"':''}><b>${rank||'✦'}</b><span>${names[i]}</span></${tag}>`}).join('')+'</div>';
if(voting)html+=`<div class="nickActions"><button type="button" data-reset>Reset</button><button class="btn" type="button" data-lock ${draft.length<4||sending?'disabled':''}>${sending?'Saving…':'Lock in '+draft.length+'/4'}</button></div>`;
else html+=`<p class="nickCount">${n} ${n===1?'ballot':'ballots'} in · No trivia points</p>`;
if(onDone)html+='<button type="button" data-pass>Skip this vote</button>';
}
html+='</section>';
if(box._html===html)return;
box._html=html;box.innerHTML=html;
if(!voting)return;
const refresh=()=>{if(key===id)update(latest,base,pid,onDone)};
box.onclick=async e=>{
const b=e.target.closest('button');if(!b||sending||key!==id||sent)return;
if(b.hasAttribute('data-pass')){clear();onDone('');return}
problem=false;
if(b.hasAttribute('data-reset'))draft='';
if(b.hasAttribute('data-pick')){const a=b.dataset.pick;draft=draft.includes(a)?draft.replace(a,''):draft+a}
if(b.hasAttribute('data-lock')&&validVote(draft)){
const value=draft;
if(onDone){clear();onDone(value);return}
sending=true;refresh();
let ok=false;
try{ok=await store.set(base+'/pets/'+k+'/'+pid,value)}catch{}
if(key!==id)return;
sending=false;problem=!ok;sent=ok?value:'';
}
refresh();
if(e.detail===0&&box&&key===id&&!sent){
const selector=b.hasAttribute('data-pick')?'[data-pick="'+b.dataset.pick+'"]':b.hasAttribute('data-lock')?'[data-lock]':'[data-reset]';
box.querySelector(selector)?.focus({preventScroll:true});
}
};
}
return{update,clear};
})();
function petSummary(results){
return PETS.map(([name],i)=>{const st=results?.[i];if(!st?.n)return '';return `<article class="panel p-card"><div class="lab2">${name} · ${st.n} ${st.n===1?'vote':'votes'}</div>${st.rows.map(v=>`<p class="p-p"><b>${esc(v.name)}</b> · ${v.score} pts</p>`).join('')}</article>`}).join('');
}
const ROUTE_ART ={203:{poster:7600,from:[263,614],to:[1234,629],bend:-150}};
const routePoster = it => ROUTE_ART[it && it.id]?' data-poster="' + ROUTE_ART[it.id].poster + '"':'';
function routeArtHTML(it){
const r = ROUTE_ART[it && it.id];if (!r) return '';
const [x1,y1] = r.from,[x2,y2] = r.to,cx = (x1 + x2) / 2,cy = (y1 + y2) / 2 + r.bend;
const d = 'M' + x1 + ' ' + y1 + ' Q' + cx + ' ' + cy + ' ' + x2 + ' ' + y2;
const pin = (x,y,cls,name,dy) => '<g class="ra-pin ' + cls + '"><circle class="ra-ring" cx="' + x + '" cy="' + y + '" r="16"/><circle class="ra-dot" cx="' + x + '" cy="' + y + '" r="10"/>' +
'<g class="ra-tag" transform="translate(' + x + ' ' + (y + dy) + ')"><rect x="-108" y="-27" width="216" height="46" rx="23"/><text y="6">' + name + '</text></g></g>';
return '<svg class="reel-img route-art on" data-k="0" viewBox="0 0 1600 960" preserveAspectRatio="xMidYMid meet" aria-hidden="true">' +
'<path class="ra-glow" d="' + d + '"/><path class="ra-line" d="' + d + '"/>' +
pin(x1,y1,'from','SAN MARCOS',-58) + pin(x2,y2,'to','CHARLESTON',-58) +
'<g class="ra-crow"><path d="M20 0 L11 -3 L5 -4 C1 -14 -6 -26 -15 -31 C-11 -19 -9 -11 -9 -4 L-17 -3 L-26 -9 L-23 0 L-26 9 L-17 3 L-9 4 C-9 11 -11 19 -15 31 C-6 26 1 14 5 4 L11 3 Z"/></g></svg>';
}
function animRoutes(){
const els = document.getElementsByClassName('route-art');
if (!els.length) return;
const now = performance.now(),still = typeof calmMotion === 'function' && calmMotion();
for (let i = 0;i < els.length;i++){
const el = els[i];
if (!el.classList.contains('on')){el._t = 0;continue;}
const line = el.querySelector('.ra-line'),glow = el.querySelector('.ra-glow'),crow = el.querySelector('.ra-crow');
if (!line) continue;
if (!el._t){el._t = now;try{el._L = line.getTotalLength();}catch (e){el._L = 0;}}
const L = el._L || 1,p = still?1:Math.min(1,Math.max(0,(now - el._t - 500) / 2800));
const e = p < .5?2 * p * p:1 - Math.pow(-2 * p + 2,2) / 2;
line.style.strokeDasharray = glow.style.strokeDasharray = L + ' ' + L;
line.style.strokeDashoffset = glow.style.strokeDashoffset = String(L * (1 - e));
try{
const a = line.getPointAtLength(L * e),b = line.getPointAtLength(Math.min(L,L * e + 3)),c = e > .995?line.getPointAtLength(L - 3):a;
const ang = Math.atan2(b.y - c.y || .01,b.x - c.x || .01) * 180 / Math.PI;
crow.setAttribute('transform','translate(' + a.x.toFixed(1) + ' ' + a.y.toFixed(1) + ') rotate(' + ang.toFixed(1) + ') scale(1.7 ' + (1.7 * (.72 + .28 * Math.sin(now / 70))).toFixed(3) + ')');
}catch (err){}
crow.style.opacity = p > 0 && p < 1?'1':'0';
el.classList.toggle('arrived',p >= 1);
}
}
setInterval(animRoutes,33);
function callTally(room){
const on = onlineIds(room,false),ans = (room && room.call && room.call.ans) ||{};
let up = 0,done = 0,tried = 0;
on.forEach(pid =>{const a = ans[pid] || 0;if (a >= 2) up++;if (a >= 3) done++;if (a === 1) tried++;});
return{n:on.length,up,done,tried,on,ans};
}
function cardWinners(room,i){
const r = resultsOf(room,false)[i];
if (!r ||!r.closest ||!r.scores) return [];
return Object.keys(r.closest).filter(pid => r.scores[pid]).map(pid =>{
const s = r.scores[pid];return{pid,name:s.n,g:s.g,off:Math.abs(s.g - r.price),price:r.price};
}).sort((a,b) => a.name.localeCompare(b.name));
}
const CALL_WHO = 'President Donald J Trump';
const CALL_ICON ={
cam:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M17 10.5V7c0-.55-.45-1-1-1H4c-.55 0-1 .45-1 1v10c0 .55.45 1 1 1h12c.55 0 1-.45 1-1v-3.5l4 4v-11l-4 4z"/></svg>',
phone:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z"/></svg>',
micOff:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M19 11h-1.7c0 .74-.16 1.43-.43 2.05l1.23 1.23c.56-.98.9-2.09.9-3.28zm-4.02.17c0-.06.02-.11.02-.17V5c0-1.66-1.34-3-3-3S9 3.34 9 5v.18l5.98 5.99zM4.27 3 3 4.27l6.01 6.01V11c0 1.66 1.33 3 2.99 3 .22 0 .44-.03.65-.08l1.66 1.66c-.71.33-1.5.52-2.31.52-2.76 0-5.3-2.1-5.3-5.1H5c0 3.41 2.72 6.23 6 6.72V21h2v-3.28c.91-.13 1.77-.45 2.54-.9L19.73 21 21 19.73 4.27 3z"/></svg>',
camOff:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M21 6.5l-4 4V7c0-.55-.45-1-1-1H9.82L21 17.18V6.5zM3.27 2 2 3.27 4.73 6H4c-.55 0-1 .45-1 1v10c0 .55.45 1 1 1h12c.21 0 .39-.08.54-.18L19.73 21 21 19.73 3.27 2z"/></svg>',
vol:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02zM14 3.23v2.06c2.89.86 5 3.54 5 6.71s-2.11 5.85-5 6.71v2.06c4.01-.91 7-4.49 7-8.77s-2.99-7.86-7-8.77z"/></svg>',
volOff:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M16.5 12c0-1.77-1.02-3.29-2.5-4.03v2.21l2.45 2.45c.03-.2.05-.41.05-.63zm2.5 0c0 .94-.2 1.82-.54 2.64l1.51 1.51C20.63 14.91 21 13.5 21 12c0-4.28-2.99-7.86-7-8.77v2.06c2.89.86 5 3.54 5 6.71zM4.27 3 3 4.27 7.73 9H3v6h4l5 5v-6.73l4.25 4.25c-.67.52-1.42.93-2.25 1.18v2.06c1.38-.31 2.63-.95 3.69-1.81L19.73 21 21 19.73l-9-9L4.27 3zM12 4 9.91 6.09 12 8.18V4z"/></svg>',
play:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg>'
};
const callAvatar = () => typeof CALL_AVATAR === 'string'?CALL_AVATAR:'';
const CALL_SEGUE = 1500,CALL_OUTRO = 4300;
const TrumpLine = (() =>{
const NAG = 'Your president needs you! Pick up the phone.';
let url = '',vid = null,box = null,cur = 0,role = '',view = '',base = '',me = null,room = null;
let ringT = 0,clockT = 0,nagT = 0,waitT = 0,watchT = 0,t0 = 0,secs = 0,how = 0,endAt = 0,endTs = [];
let muted = false,forced = false,lastT = -1,stuck = 0;
let soloCall = null,soloDone = null,soloName = '',soloT = 0;
const nowMs = () => soloCall?Date.now():store.serverNow();
function src(){return CALL_MP4;}
function video(){
if (vid) return vid;
const s = src();if (!s) return null;
vid = document.createElement('video');
vid.setAttribute('playsinline','');vid.setAttribute('webkit-playsinline','');vid.playsInline = true;
vid.setAttribute('disablepictureinpicture','');vid.disableRemotePlayback = true;
vid.preload = 'auto';vid.className = 'tc-video';vid.src = s;
vid.addEventListener('ended',() =>{if (box && view === 'live') hangUp(3);});
vid.addEventListener('pause',() =>{if (box && view === 'live' &&!vid.ended) resumeBtn('Paused');});
vid.addEventListener('playing',() =>{resumeBtn('');stuck = 0;});
vid.addEventListener('error',() =>{if (box && view === 'live') resumeBtn("Couldn't play it");});
vid.addEventListener('volumechange',paintMute);
try{vid.load();}catch (e){}
return vid;
}
const mm = s =>{s = Math.max(0,Math.floor(s));return String(Math.floor(s / 60)).padStart(2,'0') + ':' + String(s % 60).padStart(2,'0');};
const ansOf = () => (room && room.call && room.call.ans && me && room.call.ans[me]) || 0;
const callOf = () =>{if (soloCall) return soloCall;const s = room && room.state;return s && s.call;};
function write(v){
if (role!== 'phone' ||!me ||!base) return;
const was = ansOf();if (v <= was) return;
if (room){room.call = room.call ||{};room.call.ans = Object.assign({},room.call.ans,{[me]:v});}
store.set(base + '/call/ans/' + me,v);
}
function buzz(p){try{if (role === 'phone' && navigator.vibrate && (!navigator.userActivation || navigator.userActivation.hasBeenActive)) navigator.vibrate(p);}catch (e){}}
function stopRing(){const was = ringT;clearInterval(ringT);ringT = 0;if (was) buzz(0);}
function ring(){
stopRing();
const go = () =>{
if (!box || (role === 'phone' && view!== 'ring') || (role === 'screen' && view!== 'screen')) return stopRing();
if (role === 'screen'){const t = callTally(room);if (t.n && t.up >= t.n) return;}
Sfx.ring();buzz([500,250,500]);
};
go();ringT = setInterval(go,2600);
}
let playAttempt=0,hasMediaSession=false;
function stopVideo(){
playAttempt++;
if(hasMediaSession){
try{navigator.mediaSession.setActionHandler('play',null);navigator.mediaSession.setActionHandler('pause',null);navigator.mediaSession.metadata=null}catch{}
hasMediaSession=false
}
clearInterval(watchT);watchT = 0;if (vid){try{vid.pause();}catch (e){}}}
function clearTimers(){stopRing();clearInterval(clockT);clearTimeout(nagT);clearTimeout(waitT);endTs.forEach(clearTimeout);endTs = [];}
function close(){
const was = view;
cur = 0;view = '';endAt = 0;clearTimers();stopVideo();
if (box){const b = box;box = null;b.classList.add('bye');if (was === 'segue') b.classList.add('into');setTimeout(() => b.remove(),900);}
}
const who = big => '<div class="tc-ava' + (big?' big':'') + '"><span class="tc-pulse p1"></span><span class="tc-pulse p2"></span><span class="tc-pulse p3"></span>' +
(callAvatar()?'<img src="' + callAvatar() + '" alt="">':'<b>DT</b>') + '</div>';
const nextNo = () =>{const c = callOf();return c?c.to + 1:0;};
function ringView(){
view = 'ring';
box.className = 'tcall phone ring';
box.innerHTML = '<div class="tc-bg"' + (callAvatar()?' style="background-image:url(' + callAvatar() + ')"':'') + '></div>' +
'<div class="tc-top"><span class="tc-app">' + CALL_ICON.cam + 'Incoming video call</span></div>' +
'<div class="tc-who">' + who(false) + '<h2 class="tc-name">' + CALL_WHO + '</h2><p class="tc-sub">is calling you…</p></div>' +
'<div class="tc-nag" role="status" aria-live="assertive"></div>' +
'<div class="tc-btns"><div class="tc-act"><button type="button" class="tc-btn no" aria-label="Decline">' + CALL_ICON.phone + '</button><span>Decline</span></div>' +
'<div class="tc-act"><button type="button" class="tc-btn yes" aria-label="Accept with video">' + CALL_ICON.cam + '</button><span>Accept</span></div></div>';
let tried=false;
box.querySelector('.tc-btn.no').onclick=e=>{
if(tried){stopRing();t0=0;hangUp(4);return}
tried=true;nag(e.currentTarget);write(1);
e.currentTarget.setAttribute('aria-label','Decline call');
const caption=e.currentTarget.nextElementSibling;if(caption)caption.textContent='Decline call';
};
box.querySelector('.tc-btn.yes').onclick = accept;
ring();
}
function nag(btn){
const n = box && box.querySelector('.tc-nag');if (!n) return;
n.textContent = NAG;n.classList.remove('show');void n.offsetWidth;n.classList.add('show');
if (btn){btn.classList.remove('shake');void btn.offsetWidth;btn.classList.add('shake');}
clearTimeout(nagT);nagT = setTimeout(() => n.classList.remove('show'),3200);
try{Sfx.unlock();Sfx.buzzer();}catch (e){}
buzz([90,60,90]);
}
function initials(){
const p = room && room.players && me && room.players[me],n = soloName || (p && p.name) || 'You';
return n.split(/\s+/).filter(Boolean).slice(0,2).map(w => w[0]).join('').toUpperCase() || 'Y';
}
function accept(){
try{Sfx.unlock();}catch (e){}
const v = video();
stopRing();
view = 'live';
box.className = 'tcall phone live';
box.innerHTML = '<div class="tc-bar"><span class="tc-rec"></span><b>' + CALL_WHO + '</b><span class="tc-clock">00:00</span></div>' +
'<div class="tc-screen"><button type="button" class="tc-resume" hidden><i>' + CALL_ICON.play + '</i><span>Paused</span><em>Tap to keep watching</em></button></div>' +
'<div class="tc-self"><span>' + esc(initials()) + '</span><em>You</em></div>' +
'<div class="tc-ctrls"><div class="tc-act"><button type="button" class="tc-c tc-mute" aria-pressed="false" aria-label="Mute">' + CALL_ICON.vol + '</button><span>Mute</span></div>' +
'<div class="tc-act"><button type="button" class="tc-btn no small" aria-label="Hang up">' + CALL_ICON.phone + '</button><span>Hang up</span></div></div>';
box.querySelector('.tc-btn.no').onclick = () => hangUp(4);
box.querySelector('.tc-mute').onclick = toggleMute;
box.querySelector('.tc-resume').onclick = resume;
write(2);
t0 = Date.now();
const clk = box.querySelector('.tc-clock');
clearInterval(clockT);clockT = setInterval(() =>{if (clk.isConnected) clk.textContent = mm((Date.now() - t0) / 1000);},500);
if (!v){resumeBtn("Couldn't play it");return;}
box.querySelector('.tc-screen').appendChild(v);
try{v.currentTime = 0;}catch (e){}
start(true);
lastT = -1;stuck = 0;clearInterval(watchT);
watchT = setInterval(() =>{
if (!box || view!== 'live' ||!vid) return;
if (vid.paused || vid.ended){stuck = 0;lastT = vid.currentTime;return;}
if (Math.abs(vid.currentTime - lastT) < .01) stuck++;else stuck = 0;
lastT = vid.currentTime;
if (stuck >= 3) resumeBtn('Stuck');
},1000);
try{
if ('mediaSession' in navigator){
hasMediaSession=true;
navigator.mediaSession.metadata = new MediaMetadata({title:'Video call',artist:CALL_WHO,artwork:callAvatar()?[{src:callAvatar(),sizes:'440x440',type:'image/webp'}]:[]});
navigator.mediaSession.setActionHandler('play',() => resume());
navigator.mediaSession.setActionHandler('pause',() =>{if (vid) vid.pause();});
}
}catch (e){}
}
async function start(first){
const v=vid;if(!v||!box||view!=='live')return;
const attempt=++playAttempt,stillHere=()=>attempt===playAttempt&&box&&view==='live'&&v===vid;
if(v.error){try{v.load()}catch{}}
v.muted=muted;
if(first)paintMute();
try{await v.play()}catch(error){
if(!stillHere()||error?.name==='AbortError')return;
if(!v.muted&&!v.error){
v.muted=true;forced=true;paintMute();
try{await v.play();return}catch{}
}
if(stillHere())resumeBtn(v.error?'Tap to retry':'Tap to play')
}
}
function resume(){
if (!box || view!== 'live' ||!vid) return;
resumeBtn('');
if (stuck >= 3){try{vid.currentTime = Math.max(0,vid.currentTime - .25);}catch (e){}}
stuck = 0;
if (vid.ended&&!vid.error) return hangUp(3);
start(false);
}
function resumeBtn(why){
const b = box && box.querySelector('.tc-resume');if (!b) return;
b.hidden =!why;
if (why) b.querySelector('span').textContent = why;
}
function toggleMute(){
if (!vid) return;
if (forced){forced = false;muted = false;}else muted =!muted;
vid.muted = muted;
if (!muted && vid.paused &&!vid.ended) start(false);
paintMute();
}
function paintMute(){
const b = box && box.querySelector('.tc-mute');if (!b ||!vid) return;
const off = vid.muted;
b.innerHTML = off?CALL_ICON.volOff:CALL_ICON.vol;
b.setAttribute('aria-pressed',off?'true':'false');
b.setAttribute('aria-label',off?'Unmute':'Mute');
b.classList.toggle('on',off);b.classList.toggle('hint',forced && off);
const lab = b.nextElementSibling;if (lab) lab.textContent = forced && off?'Tap for sound':off?'Unmute':'Mute';
}
function hangUp(h){
how = h;
secs = t0?(Date.now() - t0) / 1000:0;
clearInterval(clockT);
view = 'done';
stopVideo();
if (h >= 3) write(h);
try{Sfx.hangup();}catch (e){}
if (soloCall &&!soloCall.end) soloCall.end = Date.now() + 300;
box.className = 'tcall phone done';
const title = h === -1?'Missed call':h === 4?(t0?'You hung up':'Call declined'):'Call ended';
const meta = h === -1?CALL_WHO:h === 0?CALL_WHO + ' left the call · ' + mm(secs):CALL_WHO + ' · ' + mm(secs);
box.innerHTML = '<div class="tc-endcard">' + (callAvatar()?'<img class="tc-ava-sm" src="' + callAvatar() + '" alt="">':'') +
'<h2>' + title + '</h2><p class="tc-meta">' + meta + '</p><p class="tc-wait" role="status"></p></div>';
paintDone();
if (soloCall && soloCall.end) schedule(soloCall);
}
function paintDone(){
const w = box && view === 'done' && box.querySelector('.tc-wait');if (!w) return;
if (soloCall){w.innerHTML = 'Back to the show…';return;}
const c = callOf(),t = callTally(room),left = Math.max(0,t.n - t.done);
w.innerHTML = c && c.end?'Back to the show…':left?'<i></i>Waiting on ' + left + ' more ' + (left === 1?'person':'people') + ' to finish the call'
:'<i></i>Everyone is off the call';
}
function screenView(){
view = 'screen';
box.className = 'tcall screen';
box.innerHTML = '<div class="tc-win"><div class="tc-winbar"><span class="tc-app">' + CALL_ICON.cam + '<span class="tc-state">Incoming video call</span></span><span class="tc-dots"><i></i><i></i><i></i></span></div>' +
'<div class="tc-winbody">' + who(true) + '<h2 class="tc-name">' + CALL_WHO + '</h2><p class="tc-sub"></p>' +
'<div class="tc-btns deco"><span class="tc-btn no">' + CALL_ICON.phone + '</span><span class="tc-btn yes">' + CALL_ICON.cam + '</span></div>' +
'<div class="tc-roster"><h3></h3><ul></ul></div></div></div>';
paintScreen();
ring();
}
function paintScreen(){
if (!box || role!== 'screen' || (view!== 'screen' && view!== 'ended')) return;
const t = callTally(room),nx = nextNo();
const sub = box.querySelector('.tc-sub'),h = box.querySelector('.tc-roster h3'),ul = box.querySelector('.tc-roster ul'),st = box.querySelector('.tc-state');
if (view === 'ended'){sub.innerHTML = 'Call ended. <b>Question ' + nx + ' is next.</b>';st.textContent = 'Call ended';}
else{
st.textContent = t.n && t.up >= t.n?'On a video call':'Incoming video call';
sub.innerHTML =!t.n?'is calling… nobody is connected':t.done >= t.n?'Everyone is off the call.'
:t.up >= t.n?'Everyone picked up. Watch it on your phone.':'is calling everyone. <b>Pick up on your phone.</b>';
}
h.innerHTML = '<b>' + t.up + '</b> of ' + t.n + ' picked up';
const names = t.on.map(pid => ({pid,name:(room.players[pid] && room.players[pid].name) || '',a:t.ans[pid] || 0})).sort((a,b) => a.name.localeCompare(b.name));
ul.innerHTML = names.map(x =>{
const s2 = x.a === 4?['hung','Hung up']:x.a === 3?['done','Watched it']:x.a === 2?(view === 'ended'?['done','Call ended']:['live','On the call']):x.a === 1?['dodge','Tried to hang up']:[view === 'ended'?'miss':'ring',view === 'ended'?'Missed it':'Ringing…'];
return '<li class="' + s2[0] + '"><b>' + esc(x.name) + '</b><span>' + s2[1] + '</span></li>';
}).join('');
box.classList.toggle('answered',t.n > 0 && t.up >= t.n);
}
function ending(){
if (!box) return;
if (role === 'screen'){
stopRing();view = 'ended';box.classList.add('ended');
try{Sfx.hangup();}catch (e){}
paintScreen();
}else if (view === 'ring'){stopRing();hangUp(-1);}
else if (view === 'live') hangUp(0);
else paintDone();
}
function segue(){
if (!box) return;
clearTimers();stopVideo();
const c = callOf(),list = itemsOf(room,false),it = c && list[c.to],n = list.length;
const line = (it && it.callSegue) || 'Back to the questions…';
const kind = it && isMovie(it)?'Trivia round':'Price check';
view = 'segue';
box.classList.add('segue');
const left = Math.max(600,(endAt + CALL_OUTRO) - nowMs());
const layer = document.createElement('div');
layer.className = 'tc-segue';
layer.innerHTML = '<p class="tc-seg-kick">Back to the show</p><h2 class="tc-seg-title">' + esc(line) + '</h2>' +
'<p class="tc-seg-sub">Question ' + (c?c.to + 1:'') + ' of ' + n + ' · ' + kind + '</p><div class="tc-seg-bar"><i style="animation-duration:' + left + 'ms"></i></div>';
box.appendChild(layer);
if (role === 'screen'){try{Sfx.rise();}catch (e){}}
}
function schedule(c){
if (endAt === c.end) return;
endAt = c.end;endTs.forEach(clearTimeout);endTs = [];
const now = nowMs();
if (soloCall){clearTimeout(soloT);soloT = setTimeout(soloFinish,Math.max(0,c.end + CALL_OUTRO - now));}
if (now >= c.end + CALL_SEGUE){if (view!== 'done' && view!== 'ended' && role === 'phone') ending();return segue();}
if (now >= c.end) ending();else endTs.push(setTimeout(ending,c.end - now));
endTs.push(setTimeout(segue,c.end + CALL_SEGUE - now));
}
function open(c){
cur = c.at;
box = document.createElement('div');
box.setAttribute('role','dialog');box.setAttribute('aria-label','Incoming video call from ' + CALL_WHO);
document.body.appendChild(box);
if(role==='phone'&&ansOf()<3)video();
if (role === 'screen') screenView();
else if (ansOf() >= 3){t0 = 0;hangUp(ansOf());}
else ringView();
}
function update(){
const c = callOf(),s = room && room.state;
const on = c && c.at && ['reveal','standings'].includes(s.phase) && GAME.trumpCall!== false;
if (!on) return close();
if (cur!== c.at ||!box){
close();
const wait = c.at - store.serverNow();
if (wait > 0){clearTimeout(waitT);waitT = setTimeout(() =>{if (!box) update();},wait);return;}
open(c);
}
if (c.end) schedule(c);
else if (role === 'screen') paintScreen();
else paintDone();
}
function soloFinish(){
clearTimeout(soloT);soloT = 0;
const d = soloDone;soloDone = null;
close();soloCall = null;
if (d) setTimeout(d,120);
}
function solo(o,done){
if (GAME.trumpCall === false || typeof CALL_MP4!== 'string'){done();return;}
close();clearTimeout(soloT);
room = o.room || room;role = 'phone';me = null;base = '';soloName = o.name || '';
soloCall ={at:Date.now(),to:o.to};soloDone = done;
video();
open(soloCall);
}
return{
room(r,as,b,pid){if (soloCall) return;room = r;role = as;if (b) base = b;if (pid) me = pid;update();},
solo,
cancel(){clearTimeout(soloT);soloCall=soloDone=null;room=null;close()},
warm(){if(GAME.trumpCall!==false)video()},
ready(){
document.querySelectorAll('img[data-tc-avatar]').forEach(i =>{if (callAvatar()){i.src = callAvatar();i.removeAttribute('data-tc-avatar');}});
}
};
})();
function trumpHolders(t){
if (!t || GAME.trumpCard === false) return [];
const price = +t.price;
return ents(t.holders).map(([,h]) => h).filter(h => h && h.name && h.g > 0).map(h => ({pid:h.pid,name:h.name,g:+h.g,off:Math.abs(h.g - price),price}));
}
function trumpCardHTML(w){
const names = w.map(x => esc(x.name)).join(' &amp; ');
const one = w.length === 1,x = w[0];
const stat =!x?'':one?'Guessed ' + fmtMoney(x.g) + ' · ' + (x.off < 0.005?'dead on':fmtMoney(x.off) + (x.g < x.price?' under':' over'))
:'Tied at ' + fmtMoney(x.off) + ' off';
return '<div class="tcd-card"><div class="tcd-inner">' +
'<div class="tcd-face tcd-back"><div class="tcd-back-in"><span>★ ★ ★</span><b>TRUMP</b><em>Digital Trading Card</em><span>★ ★ ★</span></div></div>' +
'<div class="tcd-face tcd-front"><div class="tcd-head"><span>The</span><b>Trump Card</b></div>' +
'<div class="tcd-photo"><img ' + (callAvatar()?'src="' + callAvatar() + '"':'data-tc-avatar') + ' alt=""><i class="tcd-foil"></i></div>' +
'<div class="tcd-ed">Mugshot Edition · 1 of 1</div><div class="tcd-name' + (names.length > 18?' long':'') + '">' + names + '</div>' +
'<div class="tcd-stat">' + stat + '</div></div></div></div>';
}
const TrumpCard = (() =>{
let box = null,cur = 0,role = '',me = null,room = null,t1 = 0,t2 = 0,gone = 0;
function close(){
cur = 0;clearTimeout(t1);clearTimeout(t2);
if (box){const b = box;box = null;b.classList.add('bye');setTimeout(() => b.remove(),600);}
}
function open(c){
const w = cardWinners(room,c.i);if (!w.length) return;
cur = c.at;
const mine = role === 'phone' && w.some(x => x.pid === me),price = w[0].price;
box = document.createElement('div');
box.className = 'tcard ' + (role === 'screen'?'screen':'phone') + (mine?' mine':'');
box.setAttribute('role','dialog');box.setAttribute('aria-label','The Trump Card');
const title = 'The Trump Card goes to…';
box.innerHTML = '<div class="tcd-stage"><p class="tcd-kick">After Dark special award</p><h2 class="tcd-title">' + title + '</h2>' + trumpCardHTML(w) +
'<p class="tcd-foot">Closest guess on the Mugshot Edition bundle (' + fmtMoney(price) + ')</p>' +
(role === 'phone'?'<button type="button" class="tcd-close">Back to the game</button>':'') + '</div>';
document.body.appendChild(box);
const back = box.querySelector('.tcd-close');if (back) back.onclick = () =>{gone = cur;close();};
const won = () =>{if (mine) box.querySelector('.tcd-title').textContent = 'You got the Trump Card!';};
const flipAt = c.at + 2300,now = store.serverNow();
const flip = () =>{
if (!box) return;
box.classList.add('flipped');won();
if (role === 'screen' || mine){try{Sfx.fanfare();}catch (e){}}
};
if (now >= flipAt){box.classList.add('flipped','instant');won();}
else{
if (role === 'screen'){try{Sfx.drumroll(Math.max(.4,(flipAt - now) / 1000 - .1));}catch (e){}}
t1 = setTimeout(flip,flipAt - now);
}
}
function update(){
const s = room && room.state,c = s && s.card;
const on = c && c.at && ['reveal','standings'].includes(s.phase) && c.i === s.index && GAME.trumpCard!== false;
if (!on){gone = 0;return close();}
if (gone === c.at || (cur === c.at && box)) return;
close();
const wait = c.at - store.serverNow();
if (wait > 0){t2 = setTimeout(() =>{if (!box) update();},wait);return;}
open(c);
}
return{room(r,as,pid){room = r;role = as;if (pid) me = pid;update();}};
})();
const ROAD_MAP ={"w":1000,"h":428.8,"ctx":{},"ends":[],"tgt":[{"k":0,"x":95,"y":296,"code":"FL","d":"M11.4,241.2 63.0,235.9 66.6,242.3 120.2,238.5 123.7,242.9 125.0,239.4 128.7,233.0 134.2,233.1 136.7,242.4 144.2,257.8 152.4,270.6 159.7,283.7 166.0,296.7 176.7,316.1 178.0,330.0 178.6,346.3 175.8,356.1 165.5,359.0 157.4,355.6 143.2,340.2 131.7,326.7 122.2,312.8 121.3,305.9 116.6,294.9 113.3,278.9 104.9,270.6 94.1,257.9 85.4,254.3 78.0,259.9 66.6,267.2 58.0,263.5 46.1,256.5 34.7,253.0 14.4,257.8Z","name":"Florida","stop":"The Villages","nd":2.0,"bb":[2,216,186,178]},{"k":1,"x":230,"y":136,"code":"GA","d":"M170.0,80.2 199.2,76.8 226.5,73.0 223.1,80.5 229.6,85.4 234.8,88.9 243.4,100.6 252.5,107.8 259.2,112.6 268.1,125.5 275.6,135.8 283.9,147.3 290.0,148.4 284.5,154.3 283.3,161.6 283.4,170.2 281.8,179.0 282.4,187.2 275.8,187.1 271.3,194.8 269.8,199.0 265.6,193.7 201.2,198.2 196.8,190.5 192.5,174.0 191.9,162.7 192.0,148.5 186.6,138.7Z","name":"Georgia","stop":"Savannah","nd":2.0,"bb":[137,56,186,178]},{"k":2,"x":365,"y":296,"code":"SC","d":"M288.2,249.3 313.7,237.3 355.3,233.0 359.2,234.4 366.0,245.1 402.2,239.9 446.6,271.6 436.1,281.9 428.4,295.9 424.2,311.2 413.4,319.4 408.1,324.4 400.4,334.1 393.0,341.6 386.7,350.1 380.8,359.0 371.9,357.4 359.9,340.7 348.9,325.7 335.9,306.9 326.2,299.9 312.9,289.5 300.3,272.4 292.7,267.3 283.4,260.2Z","name":"South Carolina","stop":"Edisto","nd":2.0,"bb":[272,216,186,178]},{"k":3,"x":500,"y":136,"code":"NC","d":"M414.5,163.7 438.3,160.4 453.5,153.3 478.4,150.7 480.7,151.5 484.7,157.9 506.3,154.8 532.9,173.7 545.3,170.2 547.4,159.7 559.4,148.6 569.0,145.4 576.7,133.6 585.5,128.0 582.6,114.7 571.7,98.3 460.5,117.6 456.1,130.5 428.8,148.0Z","name":"North Carolina","stop":"Charlotte","nd":2.0,"bb":[407,56,186,178]},{"k":4,"x":635,"y":296,"code":"VA","d":"M549.5,345.2 565.9,331.1 575.3,313.6 582.3,317.1 599.9,307.7 609.2,291.3 622.1,289.0 631.5,269.1 640.9,273.7 647.9,246.8 666.6,257.3 664.3,262.0 676.0,266.7 674.8,273.7 692.4,284.3 685.4,289.0 693.6,293.7 688.9,298.3 697.1,304.2 688.9,305.4 695.9,311.2 690.0,314.7 701.8,315.9 707.6,326.5 651.4,334.7 599.9,340.5Z M712.3,284.3 720.5,283.1 708.8,307.7Z","name":"Virginia","stop":"Dulles","nd":2.0,"bb":[542,216,186,178]},{"k":5,"x":770,"y":136,"code":"MD","d":"M684.5,121.9 827.4,104.6 832.8,142.5 855.5,142.5 849.0,164.1 827.4,167.4 824.1,162.0 815.5,157.6 810.0,146.8 814.4,146.8 807.9,137.1 812.2,130.6 809.0,121.9 801.4,133.8 805.7,155.5 800.3,151.2 803.6,160.9 773.2,149.0 774.3,140.3 779.7,137.1 773.2,130.6 770.0,133.8 754.8,126.3 741.9,118.7 739.7,131.7 728.9,126.3 721.3,129.5 709.4,125.2 684.5,146.8Z","name":"Maryland","stop":"Annapolis","nd":2.0,"bb":[677,56,186,178]},{"k":6,"x":905,"y":296,"code":"NY","d":"M819.5,338.5 832.7,324.1 831.5,312.1 826.7,306.2 833.8,300.2 853.0,295.4 879.3,296.6 892.4,287.0 891.2,276.3 884.1,273.9 899.6,260.7 912.8,242.8 942.7,234.4 946.3,255.9 953.4,272.7 952.2,293.0 957.0,320.5 957.0,340.8 951.0,352.8 963.0,348.0 990.5,333.7 975.0,349.2 948.6,357.6 943.9,349.2 923.5,340.8 912.8,328.9 906.8,328.9 904.4,325.3 824.3,340.8 820.7,344.4Z","name":"New York","stop":"Manhattan","nd":2.0,"bb":[812,216,186,178]}],"route":"M95,296 L230,136 L365,296 L500,136 L635,296 L770,136 L905,296"};
const US_STATES = ['Alabama','Alaska','Arizona','Arkansas','California','Colorado','Connecticut','Delaware','Florida','Georgia','Hawaii','Idaho','Illinois','Indiana','Iowa','Kansas','Kentucky','Louisiana','Maine','Maryland','Massachusetts','Michigan','Minnesota','Mississippi','Missouri','Montana','Nebraska','Nevada','New Hampshire','New Jersey','New Mexico','New York','North Carolina','North Dakota','Ohio','Oklahoma','Oregon','Pennsylvania','Rhode Island','South Carolina','South Dakota','Tennessee','Texas','Utah','Vermont','Virginia','Washington','West Virginia','Wisconsin','Wyoming'];
const US_ABBR = 'AL AK AZ AR CA CO CT DE FL GA HI ID IL IN IA KS KY LA ME MD MA MI MN MS MO MT NE NV NH NJ NM NY NC ND OH OK OR PA RI SC SD TN TX UT VT VA WA WV WI WY'.split(' ');
const US_ALIAS ={ala:'Alabama',bama:'Alabama',alas:'Alaska',ariz:'Arizona',zona:'Arizona',ark:'Arkansas',cal:'California',cali:'California',calif:'California',colo:'Colorado',conn:'Connecticut',del:'Delaware',fla:'Florida',ill:'Illinois',ind:'Indiana',kan:'Kansas',kans:'Kansas',mass:'Massachusetts',mich:'Michigan',minn:'Minnesota',miss:'Mississippi',mont:'Montana',neb:'Nebraska',nebr:'Nebraska',nev:'Nevada',nmex:'New Mexico',nmexico:'New Mexico',mexico:'New Mexico',ncar:'North Carolina',ndak:'North Dakota',okla:'Oklahoma',ore:'Oregon',oreg:'Oregon',penn:'Pennsylvania',penna:'Pennsylvania',scar:'South Carolina',sdak:'South Dakota',tenn:'Tennessee',tex:'Texas',tejas:'Texas',wash:'Washington',wva:'West Virginia',wis:'Wisconsin',wisc:'Wisconsin',wyo:'Wyoming'};
const normState = s => String(s || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'').replace(/\b(the|state|of)\b/g,'').replace(/[^a-z]/g,'');
const US_NORM = US_STATES.map(normState);
function editDist(a,b){
const m = a.length,n = b.length,d = [];
for (let i = 0;i <= m;i++){d[i] = [i];for (let j = 1;j <= n;j++) d[i][j] = i?0:j;}
for (let i = 1;i <= m;i++) for (let j = 1;j <= n;j++){
const c = a[i - 1] === b[j - 1]?0:1;
d[i][j] = Math.min(d[i - 1][j] + 1,d[i][j - 1] + 1,d[i - 1][j - 1] + c);
if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) d[i][j] = Math.min(d[i][j],d[i - 2][j - 2] + 1);
}
return d[m][n];
}
const stateGuessMemo ={};
function stateGuess(s){
const t = normState(s);if (!t) return '';
if (t in stateGuessMemo) return stateGuessMemo[t];
let out = '';
if (t.length === 2){const k = US_ABBR.indexOf(t.toUpperCase());if (k >= 0) out = US_STATES[k];}
if (!out && US_ALIAS[t]) out = US_ALIAS[t];
if (!out && t.length >= 4){
const pre = US_NORM.filter(nm => nm.startsWith(t));
if (pre.length === 1) out = US_STATES[US_NORM.indexOf(pre[0])];
else if (pre.length > 1) return (stateGuessMemo[t] = '');
}
if (!out && t.length >= 3){
let best = -1,bd = 1e9,br = 1e9,tie = false;
US_NORM.forEach((nm,k) =>{
const d = editDist(t,nm),r = d / Math.max(nm.length,t.length);
if (r < br - 1e-9){br = r;bd = d;best = k;tie = false;}else if (Math.abs(r - br) < 1e-9 && d > 0) tie = true;
});
const L = best >= 0?US_NORM[best].length:0,tol = Math.max(1,Math.min(Math.round(L * .3),Math.round(t.length * .4)));
out = best >= 0 && bd <= tol &&!tie?US_STATES[best]:'';
}
return (stateGuessMemo[t] = out);
}
function stateRead(s){
if (!normState(s)) return '';
return stateGuess(s) || null;
}
const mapTyped = (g,K) =>{const a = String((g && g.s) || '').split('|');return Array.from({length:K},(_,k) => (a[k] || '').trim());};
const mapHits = (it,typed) => it.map.states.map((st,k) => stateGuess(typed[k]) === st);
const mapFixOf = (g,K) => g && typeof g.x === 'string' && g.x.length === K && /^[01]+$/.test(g.x)?g.x:'';
const mapHitsFor = (it,g) =>{const K = it.map.states.length,x = mapFixOf(g,K);return x?x.split('').map(c => c === '1'):mapHits(it,mapTyped(g,K));};
const mapBulb = (sc,K) =>!sc?'none':sc.c >= K?'bull':sc.c / K >= .8?'lv3':sc.c / K >= .5?'lv2':sc.c / K >= .25?'lv1':'lv0';
const MAP_BULB_LINE ={lv0:'A faint glow for your string.',lv1:'A dim bulb for your string.',lv2:'A steady bulb for your string.',lv3:'A bright bulb for your string.',bull:'All of them! Your brightest bulb.',none:'No answer, no bulb this time.'};
const mapPts = it => (it.map.pts || 150) * (it.double?2:1);
const mapPack = arr => arr.map(x => String(x || '').replace(/\|/g,' ').trim().slice(0,40)).join('|');
function mapResult(it,guesses,players){
const K = it.map.states.length,mult = it.double?2:1,per = Array(K).fill(0);
const res ={kind:'movie',map:1,K,answer:-1,film:it.film || '',reveal:it.reveal || '',fine:it.fine || '',mult,n:0,ok:0,best:0,per,picks:[0,0,0,0],scores:{}};
for (const [pid,g] of guesses){
if (!g ||!(+g.v > 0) ||!players[pid] ||!players[pid].name) continue;
const hits = mapHitsFor(it,g),c = hits.filter(Boolean).length;
hits.forEach((h,k) =>{if (h) per[k]++;});
res.scores[pid] = Object.assign({n:players[pid].name,g:1,p:c * (it.map.pts || 150) * mult,b:0,c,h:hits.map(h => h?1:0).join('')},mapFixOf(g,K)?{x:1}:{});
res.n++;if (c === K) res.ok++;res.best = Math.max(res.best,c);
}
return res;
}
function mapResultOne(it,view,me,name,g,txt){
const players ={[me]:{name:name || 'You'}},guesses = g > 0?[[me,{v:1,s:txt || ''}]]:[];
return Object.assign(mapResult(Object.assign({},it,{reveal:view.reveal || it.reveal,fine:view.fine || it.fine}),guesses,players),{async:true});
}
let rmapN = 0;
function roadMapSVG(o ={}){
const M = ROAD_MAP;if (!M) return '';
const u = 'rm' + (++rmapN);
const ctx = Object.keys(M.ctx).map(k => `<path d="${M.ctx[k]}"/>`).join('');
const ends = M.ends.map(e => `<path class="rm-end" d="${e.d}"/>`).join('');
const R = o.big?19:23,NY = o.big?42:46;
const tgt = M.tgt.map(t => `<path class="rm-t" data-k="${t.k}" style="--d:${t.k}" d="${t.d}"/>`).join('');
const labs = M.ends.map(e => `<g class="rm-sl" data-x="${e.lx}" data-y="${e.ly}" transform="translate(${e.lx} ${e.ly})"><text class="rm-state">${esc(e.name)}</text></g>`).join('');
const pins = M.ends.map((e,k) => `<g class="rm-pin" data-x="${e.px}" data-y="${e.py}" transform="translate(${e.px} ${e.py})"><circle r="8"/><circle class="in" r="3.2"/><text class="rm-city" x="${k?(M.w - 4 - e.px).toFixed(1):0}" y="27" text-anchor="${k?'end':'middle'}">${esc(e.city)}</text></g>`).join('');
const badges = M.tgt.map(t => `<g class="rm-b" data-k="${t.k}" data-x="${t.x}" data-y="${t.y}" style="--d:${t.k}" transform="translate(${t.x} ${t.y})"><circle class="rm-ring" r="${R + 7}"/><circle class="rm-bc" r="${R}"/><text class="rm-bn" dy=".36em">${t.k + 1}</text><text class="rm-stop" y="84" dy=".36em">${esc(t.stop)}</text><text class="rm-nm" y="${t.nd * NY}" dy=".36em">${esc(t.name)}</text><text class="rm-my" dy=".36em"></text></g>`).join('');
return `<svg class="rmap${o.big?' big':''}${o.cam?' cam':''}" viewBox="0 0 ${M.w} ${M.h}" role="img" aria-label="Seven East Coast stops numbered from south to north">
    <defs><linearGradient id="${u}g" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="0" y2="${(M.h * .16).toFixed(1)}"><stop offset="0" stop-color="#000"/><stop offset="1" stop-color="#fff"/></linearGradient>
    <mask id="${u}m" maskUnits="userSpaceOnUse" x="-500" y="0" width="${M.w + 1000}" height="${M.h + 500}"><rect x="-500" width="${M.w + 1000}" height="${M.h + 500}" fill="url(#${u}g)"/></mask></defs>
    <g mask="url(#${u}m)"><g class="rm-ctx">${ctx}</g><g class="rm-ends">${ends}</g><g class="rm-tgts">${tgt}</g></g>
    <path class="rm-road glow" d="${M.route}"/><path class="rm-road" d="${M.route}"/>
    ${labs}${pins}<g class="rm-badges">${badges}</g></svg>`;
}
function mapCam(svg){
const M = ROAD_MAP;if (!svg ||!M) return null;
const marks = [...svg.querySelectorAll('[data-x]')].map(n => ({n,x:+n.dataset.x,y:+n.dataset.y}));
let v = [0,0,M.w,M.h],raf = 0;
function put(w){
v = w.slice();
svg.setAttribute('viewBox',w.map(q => (+q).toFixed(2)).join(' '));
const z = Math.max(1,M.w / w[2]),sc = Math.pow(z,-.8);
marks.forEach(m => m.n.setAttribute('transform',`translate(${m.x} ${m.y})${sc < .999?` scale(${sc.toFixed(3)})`:''}`));
svg.classList.toggle('zoomed',z > 1.15);
}
const ease = t => t < .5?4 * t * t * t:1 - Math.pow(-2 * t + 2,3) / 2;
function go(to,ms = 800){
cancelAnimationFrame(raf);
if (!(ms > 0) || (typeof calmMotion === 'function' && calmMotion()) || document.hidden){put(to);return;}
const a = v.slice(),t0 = performance.now();
const ac = [a[0] + a[2] / 2,a[1] + a[3] / 2],bc = [to[0] + to[2] / 2,to[1] + to[3] / 2],aA = a[2] / a[3],bA = to[2] / to[3];
const rise = Math.min(.8,Math.hypot(bc[0] - ac[0],bc[1] - ac[1]) / Math.max(a[2],to[2]) * .45);
const step = now =>{
const t = Math.min(1,(now - t0) / ms),e = ease(t);
const w = a[2] * Math.pow(to[2] / a[2],e) * (1 + rise * Math.sin(Math.PI * t)),h = w / (aA + (bA - aA) * e);
const cx = ac[0] + (bc[0] - ac[0]) * e,cy = ac[1] + (bc[1] - ac[1]) * e;
put([cx - w / 2,cy - h / 2,w,h]);
if (t < 1) raf = requestAnimationFrame(step);
};
raf = requestAnimationFrame(step);
}
function state(k,A){
const t = M.tgt[k];if (!t) return [0,0,M.w,M.h];
const [x,y,w,h] = t.bb,vw = Math.min(M.w,Math.max(w * 1.55,h * 1.55 * A,280)),vh = vw / A;
const cx = x + w / 2,cy = y + h / 2;
return [Math.max(-30,Math.min(M.w + 30 - vw,cx - vw / 2)),cy - vh / 2,vw,vh];
}
return{put,go,state,all:() => [0,0,M.w,M.h],view:() => v.slice(),stop:() => cancelAnimationFrame(raf)};
}
function mapThumbSVG(k){
const M = ROAD_MAP,t = M && M.tgt[k];if (!t) return '';
const [x,y,w,h] = t.bb,p = Math.max(w,h) * .08;
return `<svg class="rm-thumb" viewBox="${x - p} ${y - p} ${w + 2 * p} ${h + 2 * p}" aria-hidden="true"><path d="${t.d}"/></svg>`;
}
function mapCardHTML(it){
const K = it && it.map?it.map.states.length:0;
const dots = Array.from({length:K},(_,k) => `<button type="button" data-k="${k}" aria-label="State ${k + 1}">${k + 1}</button>`).join('');
return `<div class="mt-card">
      <div class="mt-tour">
        <div class="mt-head"><span class="mt-k">Which state is number <b class="mt-n">1</b>?</span><span class="mt-clk" aria-hidden="true"></span></div>
        <div class="mt-dots" role="group" aria-label="The ${K} states">${dots}</div>
        <div class="mt-field"><input class="mt-in" type="text" autocomplete="off" autocorrect="off" autocapitalize="words" spellcheck="false" maxlength="40" enterkeyhint="next" placeholder="Type its name" aria-label="State 1 on the map"><button class="btn mt-next" type="button">Skip</button></div>
        <div class="mt-rd" aria-live="polite"></div>
        <div class="mt-foot"><button class="mt-back" type="button">Back</button><span class="mt-sub">Spelling doesn't count</span><button class="mt-all" type="button">See all ${K}</button></div>
      </div>
      <div class="mt-sum"><p class="mt-st"></p><p class="hint"></p><button class="btn block mv-lock" type="button" id="mvlock">Lock it in</button></div>
    </div>`;
}
function paintRoadMap(svg,o){
if (!svg) return;
svg.classList.toggle('named',!!o.named);
svg.classList.toggle('touring',o.cur!= null && o.cur >= 0);
$$('[data-k]',svg).forEach(n =>{
const k = +n.dataset.k,my = o.my?o.my[k] || '':'';
n.classList.toggle('ok',!!(o.hits && o.hits[k] === 1));
n.classList.toggle('no',!!(o.hits && o.hits[k] === 0));
n.classList.toggle('on',o.on == null || k < o.on);
n.classList.toggle('cur',o.cur === k);
n.classList.toggle('spot',o.spot === k);
n.classList.toggle('my',!!my);
const t = n.classList.contains('rm-b') && n.querySelector('.rm-my');
if (t && t.textContent!== my) t.textContent = my;
});
}
const REACTS = ['🔥','😂','😱','👏','💀','🎄'];
const REACT_PHASES = ['lobby','reveal','standings','final','poll','end'];
function reactBar(code,pid){
const el = document.createElement('div');
el.className = 'rx-bar';el.hidden = true;el.setAttribute('role','group');el.setAttribute('aria-label','React on the big screen');
el.innerHTML = REACTS.map((e,k) => `<button type="button" data-rx="${k}" aria-label="React ${e}">${e}</button>`).join('');
const path = ROOT + '/reacts/' + code + '/' + pid;
let last = 0,burst = [];
el.addEventListener('click',ev =>{
const b = ev.target.closest('[data-rx]');if (!b) return;
const now = Date.now();burst = burst.filter(t => now - t < 5000);
if (now - last < 380 || burst.length >= 8){b.classList.remove('no');void b.offsetWidth;b.classList.add('no');return;}
last = now;burst.push(now);
store.set(path,{e:+b.dataset.rx,n:now,at:store.TS});
try{if (navigator.vibrate) navigator.vibrate(8);}catch (e){}
const r = b.getBoundingClientRect(),f = document.createElement('span');
f.className = 'rx-fly';f.textContent = REACTS[+b.dataset.rx];
f.style.left = (r.left + r.width / 2) + 'px';f.style.top = r.top + 'px';
document.body.appendChild(f);setTimeout(() => f.remove(),1100);
});
return{
el,
show(on){if (el.hidden ===!on) return;el.hidden =!on;document.body.classList.toggle('rx-on',!!on);},
remove(){el.remove();document.body.classList.remove('rx-on');}
};
}
function reactScreen(code,nameOf){
const layer = document.createElement('div');layer.className = 'rx-layer';layer.setAttribute('aria-hidden','true');
document.body.appendChild(layer);
const seen ={};let first = true,side = 0;
store.on(ROOT + '/reacts/' + code,all =>{
const list = all && typeof all === 'object'?Object.entries(all):[];
for (const [pid,r] of list){
if (!r || typeof r.n!== 'number') continue;
const was = seen[pid];seen[pid] = r.n;
if (first || was === r.n ||!(r.e >= 0 && r.e < REACTS.length)) continue;
if (typeof r.at === 'number' && Math.abs(store.serverNow() - r.at) > 8000) continue;
if (layer.childElementCount >= 28) continue;
const b = document.createElement('div');b.className = 'rx-bub';
const right = (side++ % 2) === 0,x = right?86 + Math.random() * 10:2 + Math.random() * 10;
b.style.left = x + 'vw';b.style.setProperty('--sway',((Math.random() * 2 - 1) * 2.2).toFixed(2) + 'vw');b.style.setProperty('--dur',(3 + Math.random() * .9).toFixed(2) + 's');
b.innerHTML = `<span class="rx-e">${REACTS[r.e]}</span><span class="rx-n">${esc(String(nameOf(pid) || '').slice(0,14))}</span>`;
layer.appendChild(b);setTimeout(() => b.remove(),4200);
}
first = false;
});
return layer;
}
function inPop(box,pl,g,again){
const st = box.__inPop || (box.__inPop ={seen:null,until:0,text:'',t:0});
const ids = pl.filter(([pid]) => g[pid] && g[pid].v > 0).map(([pid]) => pid);
if (st.seen){
const fresh = ids.filter(pid =>!st.seen.has(pid));
if (fresh.length){
const p = (pl.find(([q]) => q === fresh[fresh.length - 1]) || [])[1] ||{};
st.text = fresh.length > 1?`${p.name} + ${fresh.length - 1} more are in!`:`${p.name} is in!`;
st.until = Date.now() + 1900;
box.classList.remove('in-pop');void box.offsetWidth;box.classList.add('in-pop');
const host = box.closest('.studio-set') || box.parentElement;
if (host &&!(box.classList.contains('full') && host.classList.contains('studio-price'))){
let tag = host.querySelector(':scope > .in-tag');
if (!tag){tag = document.createElement('div');tag.className = 'in-tag';tag.setAttribute('aria-hidden','true');host.appendChild(tag);}
tag.innerHTML = '<span class="it-lock">🔒</span><span>' + esc(st.text) + '</span>';
tag.classList.remove('on');void tag.offsetWidth;tag.classList.add('on');
clearTimeout(st.t2);st.t2 = setTimeout(() => tag.classList.remove('on'),1800);
}
try{Sfx.pop();}catch (e){}
clearTimeout(st.t);st.t = setTimeout(() =>{box.classList.remove('in-pop');if (again) again();},1950);
}
}
st.seen = new Set(ids);
return Date.now() < st.until?st.text:'';
}
const MAP_STEP = 1100,MAP_STEP_SOLO = 550;
function mapPlan(K,solo){
const step = solo?MAP_STEP_SOLO:MAP_STEP,end = MOVIE_PLAN.land + K * step;
return{dim:MOVIE_PLAN.dim,land:MOVIE_PLAN.land,step,bars:end,line:end + 700,done:end + 1300};
}
function mapRevK(st,K,now,solo){
if (!st ||!(st.revealAt > 0)) return 0;
if (st.skipAt && st.skipAt >= st.revealAt) return K;
const t = now - st.revealAt - MOVIE_PLAN.land;
return t < 0?0:Math.min(K,Math.floor(t / (solo?MAP_STEP_SOLO:MAP_STEP)) + 1);
}
document.addEventListener('error',event=>{
const img=event.target;
if(!img?.matches?.('img.trivia-image.reel-img')||img.dataset.retried||!img.getAttribute('src')?.startsWith('show/'))return;
img.dataset.retried='1';
setTimeout(()=>{if(img.isConnected&&!img.naturalWidth)img.src=img.getAttribute('src')},900);
},true);
function tickReels(){
if(document.hidden) return;
TRAVEL.tick();
const reels = document.getElementsByClassName('trivia-reel');
if (!reels.length) return;
const server = typeof store === 'object' && store && store.serverNow?store.serverNow():Date.now();
for (let r = 0;r < reels.length;r++){
const el = reels[r],n = +el.dataset.n || 1;
softenReel(el);
if (n < 2) continue;
if (!el._seen) el._seen = Date.now();
const t0 = +el.dataset.t0 || 0,e = t0?server - t0:Date.now() - el._seen;
const travel=TRAVEL.trips[el.dataset.item] && t0>0;
const P = travel?5700:(+el.dataset.poster || REEL.poster);
const cycle = P + (n - 1) * REEL.scene;
const scene=travel&&el.closest?.('.s-scene,.p-scene');
const hasTrip=scene&&!scene.classList.contains('revealing')&&!scene.querySelector('.at-wrap')?.dataset.manual;
const mapTime=hasTrip?Math.floor(Math.max(e,0)/21000)*5300+Math.max(0,Math.min(5300,(e%21000)-5700)):0;
const t=e>0?(e-mapTime)%cycle:0;
const k = t < P?0:Math.min(n - 1,1 + Math.floor((t - P) / REEL.scene));
const frames = el._frames||(el._frames=Array.from(el.querySelectorAll('img.trivia-image')));
const ok=img=>!!img?.complete&&img.naturalWidth>0;
let target=k;
if(!ok(frames[target])){
if(ok(frames[+el.dataset.k]))continue;
target=frames.findIndex(ok);
if(target<0)continue;
}
if(el.dataset.k===String(target))continue;
el.dataset.k=String(target);
for(const img of el.children)img.classList.toggle('on',img.dataset.k===String(target));
}
}
setInterval(tickReels,100);
function reelsArrived(){
$$('i.reel-wait[data-item]').forEach(w =>{
const box = w.parentElement,it = ITEM_BY_ID[w.dataset.item];
if (box && it && reelOf(it.id)) box.innerHTML = artHTML(it,+w.dataset.t0 || 0);
});
$$('.trivia-plate[data-item]:not(.trivia-reel)').forEach(fig =>{
const it = ITEM_BY_ID[fig.dataset.item],fit = fig.closest('.clue-fit');
if (!it ||!fit ||!reelOf(it.id)) return;
const w = document.createElement('div');w.innerHTML = clueHTML(it,+fig.dataset.t0 || 0);
if (w.firstElementChild) fit.replaceWith(w.firstElementChild);
});
tickReels();
}
const TRAVEL=(()=>{
const maps={
mx:{title:'Mexico',cx:-102,cy:23.6,x:20,y:17.2,
land:[[-117.15,32.53],[-114.8,32.7],[-111,31.34],[-108.2,31.34],[-108.2,31.78],[-106.5,31.78],[-105.4,30.9],[-104.6,29.7],[-103.2,28.98],[-102.8,29.8],[-102.3,29.9],[-101.4,29.8],[-100.5,28.7],[-99.5,27.5],[-99.1,26.45],[-97.2,25.95],[-97.8,24],[-97.8,22.3],[-97.4,20.7],[-96.16,19.2],[-94.55,18.2],[-92,18.63],[-90.63,19.76],[-90.3,21.1],[-89,21.5],[-87.1,21.6],[-86.8,21],[-87.55,19.6],[-87.85,18.15],[-88.5,18.48],[-89.18,17.82],[-90.97,17.82],[-91.4,17.14],[-90.45,16.53],[-91.8,16.04],[-92.25,14.6],[-93.93,15.91],[-94.8,16.17],[-96.4,15.68],[-98.6,16.52],[-100,16.86],[-102.1,17.94],[-103.6,18.3],[-105.7,20.4],[-105.2,20.8],[-105.3,21.5],[-107.4,24.4],[-109.35,25.7],[-111.04,27.9],[-112.3,29.15],[-113.05,31.2],[-114.78,31.75],[-114.67,30.7],[-112.8,28.65],[-111.58,26.8],[-110.6,24.85],[-109.4,23.57],[-109.98,22.9],[-111.97,24.57],[-112.5,26.17],[-114.48,27.27],[-115,27.73],[-114,28.47],[-115.6,29.7],[-116.5,31],[-117.15,32.53]],
water:[['PACIFIC',183,303],['GULF OF MEXICO',606,187]]},
ie:{title:'Island of Ireland',cx:-8.1,cy:53.4,x:52,y:84,
land:[[-10.4,51.65],[-9.45,51.65],[-9.83,51.44],[-8.54,51.59],[-8.22,51.83],[-7.47,52.08],[-6.38,52.16],[-6.32,52.56],[-6.04,52.92],[-6.06,53.2],[-6.26,53.33],[-6.06,53.39],[-6.39,53.9],[-6.13,54.03],[-5.97,54.01],[-5.43,54.38],[-5.57,54.67],[-5.89,54.62],[-5.78,54.85],[-6.04,55.21],[-6.92,55.18],[-7.16,55.05],[-6.94,55.25],[-7.38,55.38],[-7.63,55.14],[-8.2,55.15],[-8.4,54.94],[-8.77,54.65],[-8.21,54.62],[-8.38,54.48],[-8.71,54.3],[-9.03,54.32],[-9.37,54.2],[-10.02,54.33],[-9.87,53.88],[-10.23,53.95],[-10.04,53.75],[-9.66,53.79],[-10.16,53.49],[-9.9,53.31],[-9,53.27],[-8.95,53.14],[-9.5,52.95],[-9.93,52.56],[-9.1,52.62],[-9.86,52.35],[-10.43,52.16],[-9.9,52.08],[-10.43,51.79],[-9.64,51.87]],
water:[['ATLANTIC',147,190],['IRISH SEA',653,189]]},
ca:{title:'California',cx:-119.7,cy:37.3,x:29,y:36.6,
land:[[-124.2,42],[-120,42],[-120,39],[-114.62,35],[-114.57,34.4],[-114.3,34.2],[-114.6,33.5],[-114.47,32.73],[-117.13,32.54],[-117.43,33.29],[-118.26,33.72],[-118.52,34.04],[-119.6,34.4],[-120.45,34.45],[-120.7,35.1],[-121.59,36],[-121.86,36.61],[-121.81,36.91],[-122.38,37.17],[-122.52,37.78],[-122.02,37.51],[-122.38,37.99],[-122.7,38.1],[-123.02,38.02],[-123.81,38.94],[-124,39.76],[-124.4,40.43],[-124.16,40.83],[-124.09,41.5]],
water:[['PACIFIC',156,283],['NEVADA',585,107]]},
east:{title:'East Coast',cx:-78.5,cy:36.5,x:23.4,y:29,
land:[[-102,44],[-83.1,44],[-82.4,42.62],[-82.95,41.76],[-81.4,41.5],[-79,42.8],[-79.05,43.33],[-77.7,43.33],[-76.3,43.54],[-75.6,44.87],[-72.2,45],[-71.3,45.3],[-70.4,45.85],[-69.23,47.45],[-67.8,47.12],[-67.08,44.95],[-68.75,44.3],[-70.18,43.67],[-70.81,42.83],[-70.98,42.35],[-70.54,41.72],[-70.1,41.76],[-70.02,42],[-69.95,41.6],[-71.2,41.51],[-72.83,41.25],[-73.87,40.82],[-71.89,41.02],[-73.95,40.57],[-74.1,40.7],[-74.05,40.13],[-74.95,38.93],[-75.35,39.6],[-75.07,38.33],[-75.96,37.11],[-76.22,38.5],[-76.02,39.5],[-76.55,39.06],[-76.26,37],[-75.96,36.89],[-75.5,35.3],[-76.5,34.77],[-77.95,33.86],[-78.6,33.86],[-79.97,32.72],[-81.1,31.97],[-81.46,30.86],[-81.36,30.21],[-80.5,28.6],[-80.04,26.93],[-80.29,25.19],[-81.17,25.19],[-81.93,26.48],[-82.84,27.88],[-82.65,28.85],[-83.6,29.72],[-84.32,30.1],[-85.1,29.76],[-86.16,30.29],[-88.92,30.36],[-89.45,29.66],[-90.75,29.36],[-92,29.63],[-97.1,27.5],[-102,27.5]],
water:[['ATLANTIC',651,238]]},
bay:{title:'San Francisco Bay',cx:-122.442,cy:37.831,x:4210,y:5320,
land:[[-122.54,37.87],[-122.50,37.87],[-122.49,37.861],[-122.478,37.867],[-122.485,37.855],[-122.478,37.845],[-122.475,37.837],[-122.499,37.829],[-122.51,37.82],[-122.535,37.829]],
extra:[[[-122.535,37.791],[-122.51,37.791],[-122.51,37.78],[-122.486,37.787],[-122.477,37.81],[-122.467,37.806],[-122.448,37.808],[-122.436,37.806],[-122.416,37.809],[-122.4,37.806],[-122.385,37.79],[-122.38,37.78],[-122.535,37.78]],[[-122.448,37.869],[-122.439,37.865],[-122.416,37.863],[-122.419,37.853],[-122.434,37.852],[-122.447,37.858]],[[-122.427,37.828],[-122.418,37.825],[-122.422,37.824],[-122.429,37.826]]],
water:[['PACIFIC',100,295],['BAY',683,163]]}
};
const stops={
sav:['Savannah',-81.1,32.08],edi:['Edisto',-80.31,32.51],chs:['Charleston',-79.93,32.78],wando:['Wando River',-79.83,32.92],ramp:['Gadsdenville',-79.75,32.87],ny:['Manhattan',-73.98,40.75],iad:['Dulles',-77.46,38.95],ann:['Annapolis',-76.49,38.98],
sf:['San Francisco',-122.43,37.78],la:['Los Angeles',-118.25,34.05],sf2:['Golden Gate',-122.478,37.819],bay:['San Francisco',-122.43,37.805],
mx:['Mexico City',-99.13,19.43],tj:['Tijuana',-117.03,32.51],mt:['Monterrey',-100.31,25.69],me:['Mérida',-89.62,20.97],gu:['Guadalajara',-103.35,20.67],
dub:['Dublin',-6.26,53.35],gc:['Galway',-9.05,53.27],cc:['Cork',-8.47,51.9],dg:['Donegal',-8.11,54.65],dl:['Doolin',-9.38,53.02]
};
const trips={701:['east','ny','sav'],702:['ca','la','sf'],703:['east','chs','ny'],704:['east','iad','ramp'],715:['east','ann','ramp'],709:['east','ann','ny'],710:['east','ny','wando'],711:['mx','me','mx'],712:['east','ann','edi'],713:['bay','sf2','bay'],714:['east','ny','iad'],716:['east','iad','ny'],717:['mx','tj','mx'],718:['east','ny','edi'],721:['ie','dl','dub'],725:['ca','sf','la']};
const tests={726:['mx','tj','mt','mx','me'],727:['ie','gc','dub','cc','dg']};
const has=id=>!!(tests[id]||trips[id]);
let serial=0;
function html(it,t0){
const id=it.id,quiz=!!tests[id],solo=quiz||id===725;
if(!has(id))return '';
const [key,...keys]=tests[id]||trips[id],m=maps[key],uid='atlas'+(++serial);
const project=([a,b])=>[Math.round(400+(a-m.cx)*m.x),Math.round(200-(b-m.cy)*m.y)];
const dots=keys.map(k=>{const [name,...coords]=stops[k];return{name,p:project(coords)}});
const shape=[m.land,...m.extra||[]].map(pts=>'M'+pts.map(p=>project(p).join(',')).join('L')+'Z').join(' ');
const states=key!=='east'?'':`<g fill="none" stroke="#ffdfbd" stroke-width="1.8" opacity=".46">${[
[[-102,35],[-90,35],[-85.6,35],[-84.32,35],[-83.1,35],[-81.1,35.16],[-80.8,34.8],[-79.7,34.8],[-78.6,33.86]],
[[-81.1,31.97],[-81.52,33.06],[-82.3,33.83],[-83.36,34.81],[-83.1,35]],
[[-81.46,30.86],[-82.1,30.58],[-84.86,30.73],[-87.6,30.99],[-88.45,31.0]],
[[-84.86,30.73],[-85.01,32.3],[-85.6,35]],
[[-84.32,35],[-82.52,35.89],[-81.7,36.59],[-75.9,36.56]],
[[-81.7,36.59],[-89.54,36.5],[-89.64,35.4],[-90,35],[-90.86,32.28],[-91.2,31.1]],
[[-80.5,42.28],[-80.5,39.72],[-75.7,39.72],[-75.15,39.83],[-74.77,40.33],[-75.2,41],[-74.69,41.35],[-74.02,40.99]],
[[-79.7,42.02],[-75.34,42.02],[-74.69,41.35]],
[[-77.14,39.71],[-77.5,39.3],[-77.03,38.91],[-77.31,38.4],[-76.3,38]],
[[-79.47,39.72],[-79.47,39.2],[-78.44,39.66],[-77.5,39.3]],
[[-79.47,39.2],[-80.14,37.6],[-81.61,37.29],[-83.65,36.59]],
[[-85.6,35],[-87.4,35],[-87.62,30.99]],[[-88.45,31],[-88.24,35]]
].map(path=>'<polyline points="'+path.map(v=>project(v).join(',')).join(' ')+'"/>').join('')}</g>`;
const line=()=>{const [[x,y],[a,b]]=dots.map(d=>d.p);let d=`M${x},${y} Q${(x+a)/2+Math.min(80,Math.abs(b-y)*.4)},${Math.max(22,(y+b)/2-55)} ${a},${b}`;return `<path class="at-trail" d="${d}"/><path class="at-flight" pathLength="1" d="${d}"/><circle class="at-spark" r="8" fill="#fffde5" style="offset-path:path('${d}')"/>`};
let labels=dots.map(({name,p:[x,y]},j)=>{
const dir=quiz?(key==='mx'?(j===0||j===2?-1:1):j===1||j===2?1:-1):key==='bay'?(j?-1:1):key==='ca'?(j?1:-1):key==='ie'?(j?1:-1):key==='mx'?(j?-1:1):key==='east'&&(!j||keys[j]==='iad')?-1:1;
const w=Math.max(104,name.length*16+32),tx=Math.max(w/2+8,Math.min(792-w/2,x+dir*(w/2+(quiz?52:35))));
let ty=Math.min(370,Math.max(30,y));
if(quiz&&key==="mx"&&j===0)ty=102;
if(quiz&&key==='mx'&&j===2)ty=299;
if(quiz&&key==='mx'&&j===1)ty=125;
if(quiz&&key==='mx'&&j===3)ty=322;
if(key==='mx'&&!quiz&&keys[j]==='tj')ty=100;
if(quiz&&key==='ie'&&j===3)ty=83;
return `<g class="at-label at-label-${j}"><path d="M${x} ${y} L${tx} ${ty}" stroke="#ffdc87" stroke-width="2"/><rect x="${tx-w/2}" y="${ty-23}" width="${w}" height="46" rx="13" fill="#190a28" stroke="#feeabe" stroke-width="2"/><text x="${tx}" y="${ty+9}">${name}</text></g>`
}).join('');
const pins=dots.map(({name,p:[x,y]},j)=>{
const letter=LETTERS[j];
return `<button type="button" class="at-pin" data-pin="${j}" aria-label="${quiz?'Choose pin '+letter:'Explore '+name}" aria-pressed="false" style="--x:${x/8}%;--y:${y/4}%;--delay:${j*.105}s"><span>${quiz?letter:'✦'}</span></button>`
}).join('');
const board=`<div class="at-geo">
 <svg class="at-svg" viewBox="0 0 800 400" aria-hidden="true">
 <defs><pattern id="${uid}grid" width="44" height="44" patternUnits="userSpaceOnUse"><path d="M44 0H0V44" fill="none" stroke="#c3adfc" stroke-width="1.5" opacity=".18"/></pattern>
 <linearGradient id="${uid}land" x2=".6" y2="1"><stop stop-color="#b65dae"/><stop offset="1" stop-color="#602e87"/></linearGradient>
 <path id="${uid}coast" d="${shape}"/></defs>
 <g class="at-map"><use href="#${uid}coast" fill="#502367" stroke="#d54bb6" stroke-width="15" opacity=".2"/><use href="#${uid}coast" fill="url(#${uid}land)" stroke="#ffda92" stroke-width="3.5" stroke-linejoin="round"/>
 <path fill="url(#${uid}grid)" d="M0 0H800V400H0Z"/>
 ${m.water.map(([txt,x,y])=>`<text class="at-water" x="${x}" y="${y}">${txt}</text>`).join('')}
 <g transform="translate(728 72)" fill="#ffdb96"><path d="M0-25L12 14L0 5L-12 14Z"/><path d="M0-25L0 5L-12 14Z" fill="#fa8dc5"/><text class="at-n" y="-32">N</text></g>
 ${states}${quiz?'':line()}${labels}
 </g></svg>${pins}</div>`;
return `<div class="at-wrap${quiz?' at-quiz':''}${solo?' at-only':''}${solo?' at-open':''}" data-item-id="${id}" data-origin="${t0||0}" role="group" aria-label="${esc(m.title)} map"><div class="at-board">${board}<div class="at-kicker">${quiz?'Pick a pin':m.title}</div></div>
 ${solo?'':'<button class="at-switch" type="button" aria-expanded="false"><span>Map</span></button>'}</div>`
}
function open(w,on){
if(!w||w.classList.contains('at-only'))return;
w.classList.toggle('at-open',on);
const sw=w.querySelector('.at-switch');if(sw){sw.setAttribute('aria-expanded',String(on));sw.firstChild.textContent=on?'Photo':'Map'}
}
function go(w,k){
const geo=w.querySelector('.at-geo'),pins=Array.from(w.querySelectorAll('.at-pin'));
const same=w.dataset.spot===String(k);
w.dataset.spot=same?'':String(k);
geo.style.transformOrigin=pins[k].style.getPropertyValue('--x')+' '+pins[k].style.getPropertyValue('--y');
geo.classList.toggle('at-near',!same);
pins.forEach((p,j)=>{p.classList.toggle('at-focus',j===k&&!same);p.setAttribute('aria-pressed',String(j===k&&!same))});
w.classList.toggle('at-nearby',!same);
if(same)delete w.dataset.place;
else w.dataset.place=stops[trips[w.dataset.itemId][k+1]][0];
}
function bind(el,box,phone){
const w=el.querySelector('.at-wrap');if(!w)return;
box._atlas=w;
const quiz=w.classList.contains('at-quiz');
if(!phone){w.querySelectorAll('button').forEach(b=>b.tabIndex=-1);return}
w.addEventListener('click',e=>{
e.stopPropagation();const b=e.target.closest('button');
if(!b){if(w.classList.contains('at-nearby'))go(w,+w.dataset.spot);return}
if(b.matches('.at-switch')){
w.dataset.manual='1';
if(w.classList.contains('at-nearby'))go(w,+w.dataset.spot);
open(w,!w.classList.contains('at-open'));return
}
if(!b.matches('.at-pin'))return;
const k=+b.dataset.pin;
if(quiz){
if(!b.disabled)box.querySelector('.ans[data-k="'+k+'"]')?.click();
}else{w.dataset.manual='1';go(w,k)}
});
}
function update(box,o){
const w=box._atlas;if(!w||!w.classList.contains('at-quiz'))return;
const revealed=o.stage>=2&&o.answer>=0;
w.classList.toggle('at-solved',revealed);
w.querySelectorAll('.at-pin').forEach((p,k)=>{
const yes=revealed&&k===o.answer;
p.disabled=!!o.locked||!!o.stage;p.setAttribute('aria-pressed',String(k===o.picked));
p.classList.toggle('at-win',yes);p.classList.toggle('at-picked',k===o.picked);
if(revealed)p.setAttribute('aria-label',LETTERS[k]+' · '+stops[tests[w.dataset.itemId][k+1]][0]+(yes?', correct':''));
});
}
function tick(){
const wraps=document.getElementsByClassName('at-wrap');if(!wraps.length)return;
const now=store?.serverNow?store.serverNow():Date.now();
for(const w of wraps){
if(!w.dataset.origin||w.dataset.origin==='0'||w.dataset.manual||w.classList.contains('at-only'))continue;
const sc=w.closest('.p-scene,.s-scene');if(!sc)continue;if(document.querySelector('.zoom-view'))continue;
const t=Math.max(0,now-Number(w.dataset.origin))%21000;
const desired=!sc.classList.contains('revealing')&&t>=5700&&t<11000;
if(desired!==w.classList.contains('at-open'))open(w,desired);
}
}
return{has,html,bind,update,tick,tests,trips};
})();
function clueHTML(it,t0){
if(!TRAVEL.has(it?.id))return classicClue(it,t0);
const solo=TRAVEL.tests[it.id]||it.id===725;
return (solo?'<div class="clue-fit trivia-fit"><div class="trivia-plate"></div></div>':classicClue(it,t0))+TRAVEL.html(it,t0);
}
function classicClue(it,t0){
const c = (it && it.clue) ||{},alt = esc(clueAlt(c));
const reel = reelOf(it.id);
if (reel && reel.length){
const slides = reel.map((p,k) =>{
const src = p,on = k?'':' on';
return '<img fetchpriority="'+(k?'auto':'high')+'" class="trivia-image reel-img' + on + '" data-k="' + k + '" src="' + src + '" alt="' + (k?'':alt) + '"' + (k?' aria-hidden="true"':'') + ' decoding="async">' +
(typeof SOFT.get(it.id + ':' + k) === 'string' && SOFT.get(it.id + ':' + k)
?'<img class="trivia-bd reel-img soft' + on + '" data-k="' + k + '" src="' + SOFT.get(it.id + ':' + k) + '" alt="" aria-hidden="true">'
:'<img class="trivia-bd reel-img' + on + '" data-k="' + k + '" src="' + src + '" alt="" aria-hidden="true" decoding="async">');
}).join('');
return '<div class="clue-fit trivia-fit"><figure class="trivia-plate trivia-photo trivia-reel" data-item="' + it.id + '" data-n="' + reel.length + '" data-k="0"' + (t0 > 0?' data-t0="' + t0 + '"':'') + routePoster(it) + '>' + slides + routeArtHTML(it) + '</figure></div>';
}
const picture = c.picture || it.id;
const photo = QUESTION_PHOTOS[picture];
const print = photo || MOVIE_PRINTS[picture] || MOVIE_VIGNETTES[picture];
if (c.card === 'trivia' && print){
const builtIn = (c.photo && photosIn() && ITEM_PHOTOS[it.id]) || '';
const file =!builtIn && c.photo && OWN_PICS[c.photo] === true?c.photo:'';
const own = builtIn || file;
const src = own || 'data:image/webp;base64,' + print,isPhoto =!!(own || photo);
const credit = c.credit &&!own?'<figcaption>' + esc(c.credit) + '</figcaption>':'';
const bd = isPhoto?'<img class="trivia-bd" src="' + esc(src) + '" alt="" aria-hidden="true">':'';
return '<div class="clue-fit trivia-fit"><figure class="trivia-plate' + (isPhoto?' trivia-photo':'') + '" data-pic="' + esc(String(picture)) + '" data-item="' + it.id + '"' + (t0 > 0?' data-t0="' + t0 + '"':'') + '><img class="trivia-image" src="' + esc(src) + '" alt="' + alt + '"' + (file?' data-own="' + esc(file) + '" onerror="ownPicMissing(this)"':'') + '>' + bd + credit + '</figure></div>';
}
const vignette = print?'<img class="clue-vignette" alt="" src="data:image/webp;base64,' + print + '">':'';
if (c.card === 'receipt') return `<div class="clue-fit" role="img" aria-label="${alt}"><div class="clue receipt">${vignette}<div class="store">${esc(c.store)}</div><div class="meta">Receipt</div>
      <ul>${(c.lines || []).map(l => `<li><span>${esc(l)}</span><i></i><b>1</b></li>`).join('')}</ul>
      <div class="tot"><span>Items</span><span>${(c.lines || []).length}</span></div>${c.footer?`<div class="foot">${esc(c.footer)}</div>`:''}</div></div>`;
if (c.card === 'tag') return `<div class="clue-fit" role="img" aria-label="${alt}"><div class="tag-outer">${MV_TWINE}<div class="clue tag">${vignette}<div class="trow"><span>To</span><b>${esc(c.to)}</b></div><div class="trow"><span>From</span><b>${esc(c.from)}</b></div><div class="trow"><span>Inside</span><b>${esc(c.inside)}</b></div></div></div></div>`;
if (c.card === 'review') return `<div class="clue-fit" role="img" aria-label="${alt}"><div class="clue review">${vignette}<div class="rstars">${MVI.star}${MVI.star.replace('class="icon"','class="icon off"').repeat(4)}<span>1 out of 5</span></div>
      <h5>${esc(c.title)}</h5><p>&ldquo;${esc(c.body)}&rdquo;</p><div class="by">${esc(c.reviewer)}</div></div></div>`;
if (c.card === 'postcard' || c.card === 'frame'){
return `<div class="clue-fit"><div class="clue postcard"><div class="pph"><img class="postcard-print" src="data:image/webp;base64,${print}" alt="${alt}"></div>
      <div class="cap"><div><small>Greetings from</small><b>${esc(c.place || '')}</b></div><span class="pstamp">${MVI.tree}</span></div></div></div>`;
}
if (c.card === 'icons'){
const n = (c.icons || []).length;
return `<div class="clue-fit${n === 4?' icons4':''}"><div class="clue icons${n >= 4?' n' + Math.min(n,5):''}" role="img" aria-label="${alt}">${(c.icons || []).map(k => `<div class="pane">${XART.picto(k)}</div>`).join('')}</div></div>`;
}
return '';
}
function syncCredit(root,revealed){
const cr = $('.clue-credit',root);if (!cr) return;
const img = $('.postcard .pph > img',root);
cr.hidden =!(revealed && img && img.complete && img.naturalWidth > 0 && img.style.visibility!== 'hidden');
}
function fitClue(bay,tall){
const fit = bay && $('.clue-fit',bay);if (!fit) return;
if (fit.classList.contains('trivia-fit')) return;
fit.style.removeProperty('--z');
const z0 = parseFloat(getComputedStyle(fit).getPropertyValue('--z')) || 1;
const b = bay.getBoundingClientRect(),cs = getComputedStyle(bay);if (!b.width) return;
const sc = bay.offsetWidth?b.width / bay.offsetWidth:1;
const availW = b.width - (parseFloat(cs.paddingLeft) + parseFloat(cs.paddingRight)) * sc - 16 * sc;
const availH = tall?b.height - (parseFloat(cs.paddingTop) + parseFloat(cs.paddingBottom)) * sc - 36 * sc:Infinity;
let l = Infinity,r = -Infinity,t = Infinity,bt = -Infinity;
[fit].concat($$('.clue, .twine, .clue-credit:not([hidden])',fit)).forEach(n =>{const q = n.getBoundingClientRect();if (!q.width) return;l = Math.min(l,q.left);r = Math.max(r,q.right);t = Math.min(t,q.top);bt = Math.max(bt,q.bottom);});
if (!(r > l)) return;
const k = Math.min(1,availW / (r - l),availH / (bt - t));
if (k < .995) fit.style.setProperty('--z',(z0 * k).toFixed(3));
}
function answersHTML(choices,big){
const tag = big?'div':'button';
return `<div class="answers${big?' big':''}"${big?'':' role="group" aria-label="Answers"'}>` + (choices || []).map((c,k) =>
`<${tag}${big?'':' type="button" aria-pressed="false"'} class="ans${['🤩','😉','😎','👌'].includes(c)?' emoji-answer':''}${String(c).length > 32?' xlong':String(c).length > 23?' long':''}" data-k="${k}"><span class="k">${LETTERS[k]}</span><span class="t">${esc(c)}</span><span class="st"></span><span class="split"><span class="bar"><i></i></span><span class="pc"></span></span></${tag}>`).join('') + '</div>';
}
function paintAnswers(box,o){
if (!box) return;
TRAVEL.update(box,o);
const st = o.stage || 0,counts = o.counts && o.counts.length?o.counts:null,tot = counts?counts.reduce((a,b) => a + (+b || 0),0):0;
box.classList.toggle('snap',!!o.snap);
box.classList.toggle('locked',!!o.locked &&!st);
const was = box.classList.contains('revealed');
box.classList.toggle('revealed',st >= 3 &&!!counts);
if (!was && st >= 3 && counts &&!o.snap) void box.offsetWidth;
$$('.ans',box).forEach(n =>{
const k = +n.dataset.k,mine = o.picked === k,right = k === o.answer;
const lit = right && st >= 2,dim =!right && st >= 1,picked = mine &&!lit &&!dim;
n.classList.toggle('picked',picked);n.classList.toggle('right',lit);n.classList.toggle('wrong',dim);n.classList.toggle('mine',mine && (lit || dim));
const mark = lit?'right':dim?'x':picked?(o.locked || st?'lock':'pick'):'';
const stN = $('.st',n);
if (stN.dataset.m!== mark){
stN.dataset.m = mark;
stN.innerHTML = mark === 'right'?MVI.check + '<span>Right answer</span>':mark === 'x'?MVI.x + '<span class="show-sr">Not the answer</span>':mark === 'lock'?MVI.lock + '<span>Your pick</span>':mark === 'pick'?MVI.mitten + '<span>Your pick</span>':'';
}
let me = $('.me',n);const wantMe = mine && (lit || dim);
if (wantMe &&!me) $('.split',n).insertAdjacentHTML('beforebegin',`<span class="me">${MVI.mitten}Your pick</span>`);
if (!wantMe && me) me.remove();
if (n.tagName === 'BUTTON'){n.setAttribute('aria-pressed',String(mine));n.setAttribute('aria-disabled',String(!!o.locked || st > 0));}
const cnt = counts?+counts[k] || 0:0,pc = tot?Math.round(cnt / tot * 100):0;
$('.pc',n).textContent = counts?(o.pctOnly?pc + '%':`${cnt} picked · ${pc}%`):'';
$('.bar i',n).style.width = st >= 3 && counts?pc + '%':'0%';
});
}
function catalogueMark(maker = true){
const letters = catalogueLetters();
return `<h1 class="ink-wordmark" aria-label="The Price Is Bright: After Dark"><span class="ink-topline">The Price Is</span><span class="ink-lettering">${letters}</span><span class="ink-maker ad-sign" aria-label="After Dark"><span class="ad-a">After</span> <span class="ad-d">Da<span class="ad-f">r</span>k</span></span></h1>`;
}
function LandingApp(){
document.body.classList.add('role-landing');
const app = $('#app');
const base = pageUrl(),joinUrl = base + '?role=join',hostUrl = base + '?role=host';
const hostKnown = () => KV.get('tpibFam24Q:host:ok') === '1' ||!!KV.get('tpibFam24Q:host:last');
app.innerHTML = `<main class="show-title p-land">
    <div class="title-scenery" aria-hidden="true"></div><div class="bdayTitle">✦ &nbsp; Happy birthday, Mom! &nbsp; ✦</div>
    <div class="title-bill">${catalogueMark(false)}<div class="title-controls"></div></div>
  </main>`;
const stage = $('.show-title',app),controls = $('.title-controls',stage);
let lastChoice = 'ljoin';
const faceFromURL = () => ['#join','#host'].includes(location.hash)?location.hash.slice(1):'menu';
function setChoice(id){
if (!['ljoin','lhost'].includes(id)) return;
lastChoice = id;
$$('.title-choice',controls).forEach(a => a.classList.toggle('current',a.id === id));
}
function openFace(face){
history.pushState({titleMenu:true},'','#' + face);
render(true);
}
function goBack(){
if (history.state?.titleMenu){history.back();return;}
history.replaceState(null,'',base);
render(true);
}
function ordinaryClick(e){
return!e.metaKey &&!e.altKey &&!e.shiftKey &&!e.ctrlKey && e.button === 0;
}
function render(focus){
const face = faceFromURL();
stage.dataset.face = face;
if (face === 'menu'){
controls.innerHTML = `<nav class="title-menu" aria-label="Game menu">
        <a class="title-choice" id="ljoin" href="${esc(joinUrl)}"><span aria-hidden="true" class="menu-star">✦</span>Join game</a>
        <a class="title-choice" id="lhost" href="${esc(hostUrl)}"><span aria-hidden="true" class="menu-star">✦</span>Host game</a>
      </nav>`;
$$('.title-choice',controls).forEach(link =>{
link.addEventListener('focus',() => setChoice(link.id));
link.addEventListener('pointerenter',() => setChoice(link.id));
link.addEventListener('click',e =>{
if (!ordinaryClick(e) || (link.id === 'lhost' && hostKnown())) return;
e.preventDefault();setChoice(link.id);openFace(link.id === 'lhost'?'host':'join');
});
});
setChoice(lastChoice);
if (focus) $('#' + lastChoice,controls).focus({preventScroll:true});
return;
}
if (face === 'join'){
controls.innerHTML = `<form class="title-code" id="title-code-form" action="${esc(base)}" method="get" novalidate>
        <label for="title-code">Enter your room code</label>
        <div class="title-code-line"><input id="title-code" name="room" maxlength="4" autocapitalize="characters" autocomplete="off" spellcheck="false" aria-label="Four-letter room code" aria-describedby="title-code-error" placeholder="ABCD">
        <button type="submit" class="title-enter">Join game</button></div>
        <span id="title-code-error" class="title-code-error" role="status"></span>
        <button type="button" class="title-back">Back to menu</button>
      </form>`;
const input = $('#title-code',controls),error = $('#title-code-error',controls);
input.addEventListener('input',() =>{
input.value = input.value.toUpperCase().replace(/[^A-Z]/g,'');
input.removeAttribute('aria-invalid');error.textContent = '';
});
$('#title-code-form',controls).addEventListener('submit',e =>{
e.preventDefault();
const roomCode = input.value.toUpperCase().trim();
if (!/^[A-Z]{4}$/.test(roomCode)){
error.textContent = 'Enter the four letters from your host.';
input.setAttribute('aria-invalid','true');input.focus();return;
}
location.assign(base + '?room=' + roomCode);
});
if (focus) input.focus({preventScroll:true});
}else{
controls.innerHTML = `<section class="title-host" role="alertdialog" aria-labelledby="lwh" aria-describedby="lwp">
        <h2 id="lwh">Take the host’s seat?</h2><p id="lwp">The director’s desk shows the answers. Open it on the device you’ll use to run the game.</p>
        <a class="title-enter" href="${esc(hostUrl)}" id="lgo">Open host desk</a>
        <a class="title-back" href="${esc(joinUrl)}" id="lback">Join as a player</a>
      </section>`;
$('#lgo',controls).addEventListener('click',() => KV.set('tpibFam24Q:host:ok','1'));
$('#lback',controls).addEventListener('click',e =>{
if (!ordinaryClick(e)) return;e.preventDefault();lastChoice='ljoin';
history.replaceState(history.state,'','#join');render(true);
});
if (focus) $('#lgo',controls).focus({preventScroll:true});
}
const back = $('button.title-back',controls);
if (back) back.addEventListener('click',goBack);
}
window.addEventListener('popstate',() => render(true));
window.addEventListener('keydown',e =>{
if (e.defaultPrevented || e.metaKey || e.altKey || e.ctrlKey) return;
const face = stage.dataset.face;
if (face!== 'menu'){if (e.key === 'Escape'){e.preventDefault();goBack();}return;}
if (e.key === 'ArrowUp' || e.key === 'ArrowDown'){
e.preventDefault();const id = lastChoice === 'ljoin'?'lhost':'ljoin';
$('#' + id,controls).focus({preventScroll:true});return;
}
if (e.key === 'Enter' && (e.target === document.body || e.target === document.documentElement)){
e.preventDefault();$('#' + lastChoice,controls).click();
}
});
render(false);
}
function PlayerApp(code0,asyncMeta,pending=null){
document.body.classList.add('role-player');
const ASYNC =!!asyncMeta;
if (ASYNC) document.body.classList.add('async-play');
document.addEventListener('click',e =>{
const st2 = e.target.closest && e.target.closest('#pwrap .p-scene .pi-stall'),sc2 = st2 && st2.closest('.p-scene');
const ph = st2 &&!sc2.classList.contains('touring') && (!sc2.classList.contains('revealing') || st2.querySelector('.map-bay'))?st2:null;
if (!ph || ph.querySelector('.at-open') || document.querySelector('.zoom-view')) return;
const scene = ph.closest('.p-scene');
const pic = ph.querySelector('.trivia-reel img.trivia-image.on') || ph.querySelector('img.trivia-image') || ph.querySelector('.art > img:not(.ph-bd)') || ph.querySelector('.art > svg') || ph.querySelector('svg.rmap');
if (!pic) return;
const z = document.createElement('div');
z.className = 'zoom-view' + (pic.classList.contains('rmap')?' zv-map':'');z.setAttribute('role','dialog');z.setAttribute('aria-modal','true');z.setAttribute('aria-label','The picture, bigger');
z.innerHTML = '<button class="zv-x" type="button" aria-label="Close the picture">×</button><figure></figure>';
const fig = z.querySelector('figure');
fig.appendChild(pic.tagName === 'IMG'?Object.assign(new Image(),{src:pic.currentSrc || pic.src,alt:pic.alt || pic.closest('.trivia-reel')?.querySelector('img.trivia-image')?.alt || ''}):pic.cloneNode(true));
const q = scene && scene.querySelector('.pi-q'),qc = q && q.cloneNode(true);
if (qc) qc.querySelectorAll('.qb').forEach(n => n.remove());
if (qc && qc.textContent.trim()){const c = document.createElement('figcaption');c.textContent = qc.textContent.trim();fig.appendChild(c);}
document.body.appendChild(z);requestAnimationFrame(() => z.classList.add('on'));
let mo = null,tick = 0;
const key = ev =>{if (ev.key === 'Escape') close();};
const close = () =>{
if (!z.isConnected) return;
z.classList.remove('on');setTimeout(() => z.remove(),220);
if (mo) mo.disconnect();clearInterval(tick);document.removeEventListener('keydown',key);
};
z.addEventListener('click',close);document.addEventListener('keydown',key);
const rev0 =!!scene && scene.classList.contains('revealing');
if (scene){mo = new MutationObserver(() =>{if (!rev0 && scene.classList.contains('revealing')) close();});mo.observe(scene,{attributes:true,attributeFilter:['class']});}
tick = setInterval(() =>{if (!scene ||!scene.isConnected) close();},400);
z.querySelector('.zv-x').focus({preventScroll:true});
});
const app = $('#app');
const clean = s => String(s || '').toUpperCase().replace(/[^A-Z]/g,'').slice(0,4);
const persistId =!!pending || store.mode === 'firebase' || store.mode === 'rest';
const idKey = c => 'tpibFam24Q:pid:' + c;
const loadId = c => KV.get(idKey(c),true) || (persistId?KV.get(idKey(c)):null);
const saveId = (c,id) =>{KV.set(idKey(c),id,true);if (persistId) KV.set(idKey(c),id);};
const dropId = c =>{KV.del(idKey(c),true);KV.del(idKey(c));};
let code = clean(code0),pid = null,room = null,unsub = null,seenMe = false,active = false;
let screen = '',cur = null,ticker = 0,ambTimer = 0;
const drafts ={};
let iconTaken ={},iconUnsub = null;
const stopIconWatch = () =>{if (iconUnsub){iconUnsub();iconUnsub = null;}};
let A = null;
const timers = [];
const later = (ms,fn) => timers.push(setTimeout(fn,Math.max(0,ms)));
const clearLater = () =>{while (timers.length) clearTimeout(timers.pop());};
const buzz = p =>{if (navigator.vibrate){try{navigator.vibrate(p);}catch (e){}}};
const plainNum = v => Number(v).toLocaleString('en-US',{maximumFractionDigits:2});
const bindPresence=()=>store.onConnected(c =>{
if (ASYNC ||!c ||!active ||!pid) return;
const p = roomPath(code) + '/presence/' + pid;
store.onDisconnectRemove(p);store.set(p,true);
});
if (pending) pending.then(ok=>{if(ok)bindPresence()});else bindPresence();
if (ASYNC) setTimeout(() => asyncBoot(asyncMeta),0);
else if (code && loadId(code)) resume();else showJoin();
function cleanup(){
if (rxBar){rxBar.remove();rxBar = null;}
active = false;if (unsub){unsub();unsub = null;}stopIconWatch();
clearInterval(ticker);clearLater();if (cur && cur.destroy) cur.destroy();
clearTimeout(ambTimer);screen = '';cur = null;room = null;seenMe = false;
}
async function resume(){
const id = loadId(code);
app.innerHTML = `<div class="paper-loading" role="status"><strong>The Price Is Bright: After Dark</strong><small>Reconnecting to room ${esc(code)}…</small></div>`;
try{
const p = await getWithin(roomPath(code) + '/players/' + id,9500);
if (p && p.name){pid = id;enter();return;}
}catch (e){
console.warn(e);
showJoin('Connection interrupted. Try joining again with the same name.');return;
}
dropId(code);showJoin();
}
function showJoin(err){
cleanup();
const savedName = KV.get('tpibFam24Q:name') || '';
let savedIcon = KV.get('tpibFam24Q:icon') || '';if (!JOIN_ICONS.includes(savedIcon)) savedIcon = '';
const codeKnown = code.length === 4 &&!err;
app.innerHTML = `<div class="p-wrap arrival-wrap station-entrance"><main class="p-join arrival-sheet entry-station">
      <div class="entry-scene"><div class="logo">${LOCKUP_BIG()}</div><div class="admission-portrait" aria-hidden="true"></div></div>
      <div class="arrival-fields entry-counter"><h1>Get on the list</h1>
      <form class="panel p-card p-stack${codeKnown?' code-known':''}" id="jf" novalidate>
        <div class="field jc-field"${codeKnown?' hidden':''}><label for="jc">Room code</label><input id="jc" class="input code" maxlength="4" autocomplete="off" autocapitalize="characters" spellcheck="false" placeholder="ABCD" value="${esc(code)}"></div>
        <div class="field jn-field"><label for="jn">Your name</label><input id="jn" class="input" maxlength="18" autocomplete="nickname" placeholder="First name + last initial" value="${esc(savedName)}"></div>
        ${GAME.joinIcons!== false?`<fieldset class="field entry-icons pick-open"><legend id="jil">Pick your icon</legend><div class="icon-pick" role="group" aria-labelledby="jil">${JOIN_ICONS.map(k => `<button type="button" data-icon="${k}" aria-pressed="${k === savedIcon}" aria-label="${JOIN_LABEL[k]}" title="${JOIN_LABEL[k]}">${BART.ICON[k]}</button>`).join('')}</div></fieldset>`:''}
        <p class="p-err" id="jerr" role="alert">${esc(err || '')}</p>
        <button class="btn block big" type="submit" id="jb">Get me in</button>
      </form>
    </div></main></div>`;
Effects.enter($('.p-join',app),'join');
const jc = $('#jc'),jn = $('#jn');
const paintIcons = () =>{
$$('.icon-pick button[data-icon]',app).forEach(b =>{
const k = b.dataset.icon,who = iconTaken[k];
b.disabled =!!who;b.classList.toggle('taken',!!who);
b.setAttribute('aria-label',JOIN_LABEL[k] + (who?', taken by ' + who:''));
b.title = JOIN_LABEL[k] + (who?' · taken by ' + who:'');
if (who && savedIcon === k){
savedIcon = '';b.setAttribute('aria-pressed','false');
const err = $('#jerr');if (err) err.textContent = `${who} just took the ${JOIN_LABEL[k].toLowerCase()}. Pick another icon.`;
}
});
};
let watching = null;
const watchIcons = () =>{
const c = clean(jc.value);if (c === watching) return;
watching = c;stopIconWatch();iconTaken ={};paintIcons();
if (c.length!== 4 || GAME.joinIcons === false) return;
const mine = loadId(c);
iconUnsub = store.on(roomPath(c) + '/players',pl =>{
iconTaken ={};
for (const [k,p] of ents(pl)) if (k!== mine && p && p.name && JOIN_ICONS.includes(p.icon)) iconTaken[p.icon] = p.name;
paintIcons();
});
};
jc.addEventListener('input',() =>{const v = clean(jc.value);if (v!== jc.value) jc.value = v;watchIcons();});
(code?jn:jc).focus();
$$('.icon-pick button',app).forEach(b => b.addEventListener('click',() =>{
if (b.disabled) return;
savedIcon = b.dataset.icon;
$$('.icon-pick button',app).forEach(x => x.setAttribute('aria-pressed',String(x === b)));
const err = $('#jerr');if (err && /icon/.test(err.textContent)) err.textContent = '';
}));
watchIcons();
$('#jf').addEventListener('submit',e =>{e.preventDefault();join(clean(jc.value),jn.value,GAME.joinIcons!== false?savedIcon:'');});
}
async function join(c,name,icon){
icon = JOIN_ICONS.includes(icon)?icon:'';
const errEl = $('#jerr'),btn = $('#jb');if(!btn||btn.disabled)return;
const fail = m =>{errEl.textContent = m;btn.disabled = false;btn.textContent = 'Get me in';};
const askCode = () =>{const f = $('.jc-field'),jf = $('#jf');if (f && f.hidden){f.hidden = false;if (jf) jf.classList.remove('code-known');}const jc = $('#jc');if (jc){jc.focus();jc.select();}};
name = Array.from(String(name || '').replace(/\s+/g,' ').trim()).slice(0,18).join('').trim();
if (c.length!== 4){askCode();return fail('Room codes are 4 letters. Check the big screen.');}
if (!name) return fail('Add your name so we know who to cheer for.');
if (GAME.joinIcons!== false &&!icon && JOIN_ICONS.some(k =>!iconTaken[k])) return fail('Pick an icon so everyone can spot you on the big screen.');
btn.disabled = true;btn.textContent = 'Joining…';
if(pending&&!(await pending))return;
try{
const base = roomPath(c);
const linked=URLP.get('live')==='1' && c===code0;
const checks=()=>Promise.all([getWithin(base+'/players'),getWithin(base+'/presence')]);
const [meta,known]=await Promise.all([getWithin(base+'/meta'),linked?checks():null]);
if (!meta){askCode();return fail(`We can't find room ${c}. Check the code on the big screen.`);}
if (meta.mode === 'async'){KV.set('tpibFam24Q:name',name);location.replace(joinUrl(c));return;}
const [players,pres] = known || await checks();
let id = null;
for (const [k,p] of ents(players)){
if (!p ||!p.name || p.name.toLowerCase()!== name.toLowerCase()) continue;
if (pres && pres[k]) return fail(`Someone named ${p.name} is already playing. Add a last initial?`);
id = k;
}
const isNew =!id;if (isNew) id = rid();
if (icon){
const other = ents(players).find(([k,p]) => k!== id && p && p.name && p.icon === icon);
if (other){iconTaken[icon] = other[1].name;return fail(`${other[1].name} already has the ${JOIN_LABEL[icon].toLowerCase()}. Pick another icon.`);}
const live = new Set(ents(players).filter(([,p]) => p && p.name).map(([k]) => k));
const got = await store.claim(base + '/icons/' + icon,id,h =>!live.has(h.id) && store.serverNow() - (h.at || 0) > 30000);
if (!got){iconTaken[icon] = iconTaken[icon] || 'Someone';return fail(`Someone just took the ${JOIN_LABEL[icon].toLowerCase()}. Pick another icon.`);}
}
if (isNew){
const rec ={name,joined:store.TS};if (icon) rec.icon = icon;
const ok = await store.set(base + '/players/' + id,rec);
if (!ok) return fail("Couldn't join. Check your connection and try again.");
}else{
const was = players && players[id] && players[id].icon;
if (was && was!== icon) store.release(base + '/icons/' + was,id);
store.set(base + '/players/' + id + '/icon',icon || null);
}
KV.set('tpibFam24Q:name',name);KV.set('tpibFam24Q:icon',icon);
code = c;pid = id;saveId(c,id);
if (URLP.get('room')!== c){try{history.replaceState(null,'',joinUrl(c));}catch (e){}}
stopIconWatch();
enter();
}catch (e){console.error(e);fail(e && e.timeout?"Couldn't reach the game. Check your connection and try again.":'Something went wrong joining. Check your connection and try again.');}
}
var rxBar = null;
function enter(){
active = true;seenMe = false;screen = '';
if (!ASYNC){if (rxBar) rxBar.remove();rxBar = reactBar(code,pid);document.body.appendChild(rxBar.el);}
const base = roomPath(code);
const p = base + '/presence/' + pid;
store.onDisconnectRemove(p);store.set(p,true);
unsub = store.on(base,r =>{room = r;render();if(!active||!pid||!room?.players?.[pid])return;Bumper.room(r,true);PetShow.update(r,base,pid);TrumpLine.room(r,'phone',base,pid);TrumpCard.room(r,'phone',pid);});
clearInterval(ticker);ticker = setInterval(() =>{if (cur && cur.tick) cur.tick(store.serverNow());},200);
startAmbient();
}
function kicked(msg){
const was = code;
Bumper.room(null);PetShow.clear();TrumpLine.cancel();
if (pid) store.cancelDisconnect(roomPath(code) + '/presence/' + pid);
cleanup();dropId(was);pid = null;
app.innerHTML = `<div class="p-wrap"><div class="panel p-card p-center" style="margin-top:12vh"><div class="p-spin">${ICON.snowflake}</div><h2 class="p-h">${esc(msg.title)}</h2><p class="p-p">${esc(msg.text)}</p><button class="btn block" id="rj" style="margin-top:18px">${ASYNC?'Back to the game page':'Join a game'}</button></div></div>`;
$('#rj').onclick = () =>{if (ASYNC) location.replace(joinUrl(was));else showJoin();};
}
function startAmbient(){clearTimeout(ambTimer);}
const liveSubmissions=new Map();
function submitLive(path,guess,st,retry){
const token={};
liveSubmissions.set(path,token);
const finish=ok=>{
if(liveSubmissions.get(path)!==token)return;
liveSubmissions.delete(path);
if(ok||!active||!room?.state||room.state.shownAt!==st.shownAt||room.state.index!==st.index)return;
if(room.state.phase==='item' && clockInfo(room.state,store.serverNow()).mode!=='up'){
if(retry)retry();
toast('Your answer didn’t save. Try again.');
}else toast('Your answer didn’t save before the round closed.');
};
try{Promise.resolve(store.set(path,guess)).then(finish,()=>finish(false))}catch{finish(false)}
}
function answerShortcut(label,panel,inputSelector){
const button = document.createElement('button');
button.type = 'button';
button.className = 'p-gopill';
button.hidden = true;
button.innerHTML = `${ICON.cart}<span>${label}</span>`;
button.onclick = () =>{
panel.querySelector(inputSelector)?.focus({preventScroll:true});
panel.scrollIntoView({block:'start',behavior:'instant'});
};
return button;
}
function bidKeys(){
const keys = ['1','2','3','4','5','6','7','8','9','.','0','erase'];
return `<div class="bid-keys" role="group" aria-label="Price keypad">${keys.map(key =>
`<button type="button" data-bid-key="${key}"${key === 'erase'?' aria-label="Delete last digit"':key === '.'?' aria-label="Decimal point"':''}>${key === 'erase'?'⌫':key}</button>`).join('')}</div>`;
}
function wireBidKeys(keys,input){
keys.addEventListener('pointerdown',e =>{if (e.target.closest('button') && document.activeElement === input) e.preventDefault();});
keys.addEventListener('click',e =>{
const key = e.target.closest('[data-bid-key]')?.dataset.bidKey;
if (!key) return;
let start = input.selectionStart??input.value.length;
const end = input.selectionEnd??start;
let digit = key;
if (key === 'erase'){digit = '';if (start === end) start = Math.max(0,start - 1);}
if (input.value.length - (end - start) + digit.length > input.maxLength) return;
input.setRangeText(digit,start,end,'end');
input.dispatchEvent(new Event('input',{bubbles:true}));
});
}
function shell(){
let m = $('#pmain');
if (!m){
app.innerHTML = `<div class="p-wrap contestant-station" id="pwrap"><div class="p-head station-head"><div class="p-mini">${LOCKUP_SM()}</div><div class="p-me" id="pme"></div></div><div class="p-string" id="pstr"></div><div class="p-stack" id="pmain"></div></div>`;
m = $('#pmain');
}
return m;
}
function shownTotals(st,enc){
const all = lastRevealed(room,enc);
if (!!st.encore!==!!enc) return standings(room,all,enc);
const hold = st.phase === 'item' || (st.phase === 'reveal' && store.serverNow() < revealLandsAt(st,resultsOf(room,enc)[st.index]) + 300);
return standings(room,all,enc,all,hold?st.index:-1);
}
function render(){
if (!active) return;
if (ASYNC) return renderAsync();
if (isAsync(room)){const m = room.meta;cleanup();PlayerApp(code,m);return;}
if (!room ||!room.meta){if (seenMe) kicked({title:'This game has ended',text:`Room ${code} isn't running anymore.`});else{cleanup();dropId(code);showJoin(`We can't find room ${code}.`);}return;}
const me = room.players && room.players[pid];
if (!me ||!me.name){if (seenMe) kicked({title:"You've left the game",text:'The host removed you from this room. If that was a mistake, you can join again.'});return;}
seenMe = true;
Glow.on = settingsOf(room).lights;
const st = stateOf(room),scene = st.phase === 'item' || st.phase === 'reveal';
const key = st.phase === 'lobby'?'lobby':(st.encore?'e':'') + (scene?'scene:' + st.index + ':' + st.shownAt:st.phase + ':' + st.index);
if (key!== screen){
clearLater();if (cur && cur.destroy) cur.destroy();
if (screen){$$('.me-moment').forEach(n => n.remove());$$('.win-moment').forEach(n =>{n.classList.add('out');setTimeout(() => n.remove(),650);});}
screen = key;
const main = shell();
$('#pwrap').classList.toggle('wide',scene);$('#pwrap').dataset.screen = scene?'scene':st.phase;
cur = (scene?BUILD.scene:(BUILD[st.phase] || BUILD.end))(st,me);
main.innerHTML = '';main.appendChild(cur.el);
Effects.enter(cur.el,st.phase);
toTop();
if (cur.mounted) cur.mounted();
}else if (cur && cur.update) cur.update(me);
paintMe();
if (rxBar) rxBar.show(REACT_PHASES.includes(st.phase));
}
function toTop(){
const go = () =>{try{window.scrollTo({top:0,left:0,behavior:'instant'});}catch (e){window.scrollTo(0,0);}};
go();requestAnimationFrame(go);setTimeout(go,350);
}
function paintMe(){
const pme = $('#pme');if (!pme ||!room) return;
const me = room.players && room.players[pid];if (!me) return;
const st = stateOf(room),enc = st.encore && st.phase!== 'end';
const list =!enc && encoreBefore(room) && ['final','poll','end'].includes(st.phase)?grandStandings(room):shownTotals(st,enc),mine = list.find(e => e.pid === pid);
const tot = ASYNC && A && A.headTotal!= null?A.headTotal
:(mine?mine.total:0) + (ASYNC && A && A.fun && A.fun.on?A.fun.plus || 0:0);
paintString(st,enc);
const sig = me.name + '|' + iconOf(me) + '|' + enc + '|' + tot;
if (pme.dataset.sig === sig) return;
const was = pme.dataset.enc === String(enc) && pme.dataset.tot?+pme.dataset.tot:null;
pme.dataset.sig = sig;pme.dataset.tot = tot;pme.dataset.enc = String(enc);
pme.innerHTML = `<span class="nm">${joinIcon(me)}<span>${esc(me.name)}</span></span><span class="sc${enc?' enc':''}" title="${enc?'Your encore points':'Your points'}">${enc?'<i>Encore</i>':''}<span class="v">${fmtPts(was!= null && tot > was?was:tot)}</span></span>`;
if (was!= null && tot > was){const sc = $('.sc',pme);restartClass(sc,'bump');countUp($('.v',sc),was,tot,1000);}
}
function paintString(st,enc){
const box = $('#pstr');if (!box) return;
let html = '';
if (GAME.myString!== false && room && st.phase!== 'lobby' && st.phase!== 'await'){
try{
const items = itemsOf(room,enc),scene = st.phase === 'item' || st.phase === 'reveal';
const hold = scene &&!!st.encore ===!!enc && (st.phase === 'item' || store.serverNow() < revealLandsAt(st,resultsOf(room,enc)[st.index]) + 300)?st.index:-1;
const states = stringStates(room,pid,enc,scene &&!!st.encore ===!!enc?st.index:-1,hold);
const sig = (enc?'e':'') + states.join(',');
if (box.dataset.sig === sig) return;
box.dataset.sig = sig;
html = items.length?stringHTML(items,states):'';
}catch (e){html = '';}
}else if (box.dataset.sig === '') return;
if (!html) box.dataset.sig = '';
box.innerHTML = html;
}
function pollCard(me,title = 'While you wait',note = 'Results come after the final scores.'){
const sel = typeof me.poll === 'number'?me.poll:-1;
return `<div class="panel p-card" id="pollc"><h3 class="p-h" style="font-size:24px">${esc(title)}</h3><p class="p-p">${esc(POLL.question)}</p>
      <div class="opts">${POLL.options.map((o,k) => `<button type="button" class="opt${k === sel?' on':''}" data-opt="${k}" aria-pressed="${k === sel}"><span class="tick">${ICON.check}</span>${esc(o)}</button>`).join('')}</div>
      ${note == null?'':`<p class="p-small" style="margin:12px 0 0">You can change your answer. ${esc(note)}</p>`}</div>`;
}
function wirePoll(root){
$$('[data-opt]',root).forEach(b => b.addEventListener('click',() =>{
const k = +b.dataset.opt;
$$('[data-opt]',root).forEach(x =>{const on = +x.dataset.opt === k;x.classList.toggle('on',on);x.setAttribute('aria-pressed',on);});
if (ASYNC && A && pid && pid!== 'pfun') queueWrite({[`players/${pid}/poll`]:k});
else store.set(roomPath(code) + '/players/' + pid + '/poll',k);
if (ASYNC && room && room.players && room.players[pid]) room.players[pid].poll = k;
}));
}
function syncPoll(root,me){
$$('[data-opt]',root).forEach(b =>{const on = +b.dataset.opt === me.poll;b.classList.toggle('on',on);b.setAttribute('aria-pressed',on);});
}
function admission(name,message){
return `<header class="seat-scene"><div class="admission-portrait" aria-hidden="true"></div><div class="seat-label"><span>Room ${esc(code)}</span><h1>${esc(name)}</h1><p>${message}</p></div></header>`;
}
function boardRow(e,k,opts ={}){
const mv = opts.moves?e.prevRank - e.rank:0;
const mvs =!opts.moves?'':mv > 0?`<span class="up">▲ ${mv}</span>`:mv < 0?`<span class="down">▼ ${-mv}</span>`:'';
const sub = opts.round?`<small><span>+${fmtPts(e.last)} this round</span>${mvs}</small>`:'';
return `<div class="br r${e.rank}${e.pid === pid?' me':''}" style="animation-delay:${k * 70}ms"><div class="rk">${e.rank}</div><div class="nm"><b>${esc(e.name)}${e.pid === pid?' (you)':''}</b>${sub}</div><div class="tot">${fmtPts(e.total)}</div></div>`;
}
const BUILD ={
lobby(st,me){
const el = mk('p-stack p-lobby',`
        <div class="panel p-card p-hello"><div class="p-santa" aria-hidden="true"></div><h2 class="p-h">You're in, ${esc(me.name)}!</h2></div>
        ${pollCard(me,'While you wait',null)}
        <div class="panel p-who"><h3 class="pwc"></h3><div class="pbubbles"></div></div>`);
wirePoll(el);
const shown = new Map();
function who(){
const pl = namedPlayers(room).sort((a,b) => (a[1].joined || 0) - (b[1].joined || 0)),box = $('.pbubbles',el);
$('.pwc',el).innerHTML = `<span>${pl.length}</span> ${pl.length === 1?'player':'players'} here`;
const ids = new Set(pl.map(([q]) => q));
for (const [q,n] of shown) if (!ids.has(q)){n.remove();shown.delete(q);}
for (const [q,p] of pl){
if (shown.has(q)){$('span',shown.get(q)).textContent = p.name;continue;}
const n = mk('pb' + (q === pid?' me':''),joinIcon(p) + '<span>' + esc(p.name) + '</span>');box.appendChild(n);shown.set(q,n);
}
}
let amb = null;
return{
el,update(me2){syncPoll(el,me2);who();},
mounted(){who();amb = Glow.every(35000,70000,{big:false,sound:false});},
destroy(){if (amb) amb();}
};
},
scene(st0){
if (isMovie(itemsOf(room,st0.encore)[st0.index])) return BUILD.movie(st0);
const i = st0.index,enc = st0.encore,items = itemsOf(room,enc),N = items.length,it = items[i];
const here = s => (s.phase === 'item' || s.phase === 'reveal') && s.index === i &&!!s.encore === enc;
const dk = (enc?'e':'') + i + (ASYNC?'':':'+st0.shownAt);
const R = resultsOf(room,enc);
const dots = items.map((x,k) => `<i class="${k === i?'now':k < i || R[k]?'done':''}${x.double?' dbl':''}${isMovie(x)?' mv':''}"></i>`).join('');
const el = mk('p-scene station-round' + (enc?' enc':'') + (N > 12?' many':'') + (ASYNC?' async':''),`
        <div class="pi-left station-stage">
          <div class="pi-top"><span class="kick">${kickOf(room,i,N,enc)}</span><span class="pi-dots" aria-hidden="true">${dots}</span></div>
          <div class="pi-stall">${BART.awning(374,46,11)}<div class="pi-photo${it.photoFit === 'poster'?' tall':''}">${it.double?'<span class="sticker">Double points</span>':''}<div class="art">${artHTML(it,st0.shownAt)}</div></div></div>
          <h2 class="pi-reveal-name">${esc(it.name)}</h2>
          <p class="pi-q" id="piq" role="heading" aria-level="2"><span class="qb" aria-hidden="true">?</span><span>${esc(it.question)}</span></p>
        </div>
        <div class="pi-right station-console">
          <div class="pi-buy">
            <div class="pi-pl">Price${it.unit?`<em>${esc(it.unit)}</em>`:''}${BART.HOLLY}</div>
            <div class="pi-price"><div class="pi-myst" role="img" aria-label="Price hidden"><span class="cur">$</span><span class="q">???</span></div><div class="pi-rowfit"></div></div>
            <div class="pi-deal" aria-live="off"><div class="cnt"><span class="ic">${ICON.gift}</span><b></b><span class="st"></span><span class="bar"><i></i></span></div><div class="clk"><span class="ic">${ICON.clock}</span><b></b><span class="st2"></span></div></div>
            <div class="pi-act"></div>
          </div>
          ${factBoxHTML(it,i)}
          <div class="pi-after"></div>
        </div>`);
wireArt(el);
const act = $('.pi-act',el),after = $('.pi-after',el),fbox = $('.facts',el),priceBox = $('.pi-price',el),fitBox = $('.pi-rowfit',el);
const pill = answerShortcut('Make your guess',act,'#gi');
const dock = factDock(el,fbox);
const boxSeen = () =>{
const n = $('#gi',act) || act,r = n.getBoundingClientRect();
return Math.min(innerHeight,r.bottom) - Math.max(0,r.top) >= Math.min(34,r.height * .6);
};
const paintPill = () => pill.toggleAttribute('hidden',!actSig.startsWith('form|') ||!!mine() || boxSeen());
const io = 'IntersectionObserver' in window?new IntersectionObserver(() => paintPill(),{threshold:Array.from({length:21},(_,k) => k / 20)}):null;
const deal = $('.pi-deal',el),cnt = $('.cnt',deal),clk = $('.clk',deal);
const row = PriceRow(DRUM_DOLLARS);
fitBox.appendChild(row.el);
let settled = false;
const onResize = () => fitRow(settled,true);
const maxScale = () => (innerWidth >= 760?.9:.62);
const rowW = lead => 146 + (lead + 1) * 78 + Math.floor(lead / 3) * 28;
let trackRaf = 0;
function trackFit(ms){
cancelAnimationFrame(trackRaf);
const t0 = performance.now();
settled =!!plan;
fitBox.style.transition = 'none';priceBox.style.transition = 'none';
const step = t =>{
const avail = priceBox.clientWidth,w = row.el.offsetWidth;
if (avail && w){
const s = Math.min(maxScale(),avail / w);
fitBox.style.transform = `scale(${s.toFixed(4)})`;
priceBox.style.height = Math.ceil(124 * s + 6) + 'px';
}
if (t - t0 < ms && fitBox.isConnected) trackRaf = requestAnimationFrame(step);
else{fitBox.style.transition = '';priceBox.style.transition = '';}
};
trackRaf = requestAnimationFrame(step);
}
function fitRow(isSettled,instant){
const avail = priceBox.clientWidth;if (!avail) return;
settled =!!(isSettled && plan);
const w = settled?rowW(Math.max(plan.lead,0)):rowW(row.nD - 1);
const s = Math.min(maxScale(),avail / w);
if (instant){fitBox.style.transition = 'none';priceBox.style.transition = 'none';}
fitBox.style.transform = `scale(${s.toFixed(4)})`;
priceBox.style.height = Math.ceil(124 * s + 6) + 'px';
if (instant){void fitBox.offsetWidth;fitBox.style.transition = '';priceBox.style.transition = '';}
}
const mine = () => guessesFor(room,i,enc)[pid];
const mine0 = mine();
let editing = drafts[dk]!= null &&!!mine0 && Math.abs(parseGuess(drafts[dk]) - mine0.v) >= 0.005;
let actSig = '',factsOn = false,started = false,done = false,plan = null,landedSig = '',clockSig = '',autoFocused = false;
function paintAct(){
const s = stateOf(room);if (!here(s)) return;
let want;
if (s.phase === 'reveal') want = done?'landed':'reveal';
else want = clockInfo(s,store.serverNow()).mode === 'up'?'up':(mine() &&!editing?'locked':'form');
const m = mine(),sig = want + '|' + (m?m.v:'');
if (want === 'form' && actSig.startsWith('form|')){actSig = sig;lockHint();paintPill();return;}
if (sig === actSig) return;
const prev = actSig;
actSig = sig;
paintPill();
const gi = $('#gi',act);if (gi && document.activeElement === gi && want!== 'form') gi.blur();
if (want === 'form') return buildForm();
if (want === 'locked'){
act.innerHTML = `<div class="p-locked"><span class="lk">${ICON.check}</span><div><div class="lab">Locked in</div><div class="v">${fmtMoney(m.v)}</div></div><button type="button" class="btn soft small" id="gchg">Change</button></div>`;
fitLine($('.v',act));
if (prev.startsWith('form|')){Effects.sparkle($('.lk',act),9);Effects.announce('Guess locked in: ' + fmtMoney(m.v));}
$('#gchg',act).onclick = () =>{editing = true;drafts[dk] = plainNum(m.v);actSig = '';paintAct();const g2 = $('#gi',act);if (g2){g2.focus();g2.select();}};
return;
}
if (want === 'up'){
act.innerHTML = `<div class="p-upbox"><span class="lk">${ICON.lock}</span><div><div class="lab">Time's up! Guesses are locked</div>${m?`<div class="v">Your guess: ${fmtMoney(m.v)}</div>`:`<div class="v none">You didn't get a guess in this time.</div>`}</div></div>`;
if (m) fitLine($('.v',act));
if (prev){buzz(60);if (ASYNC) Sfx.shopChime();}
return;
}
if (want === 'reveal'){
act.innerHTML = `<div class="p-mine"><span class="lk">${ICON.mitten}</span><div><div class="lab">Your guess</div>${m?`<div class="v">${fmtMoney(m.v)}</div>`:`<div class="v none" style="font-family:var(--ui);font-size:16px;font-weight:600">No guess this time</div>`}</div></div>`;
if (m) fitLine($('.v',act));
return;
}
if (!act.firstElementChild || calmMotion()){act.innerHTML = '';return;}
act.style.height = act.offsetHeight + 'px';
requestAnimationFrame(() =>{act.classList.add('bye');later(480,() =>{act.classList.remove('bye');act.removeAttribute('style');act.innerHTML = '';});});
}
function buildForm(){
act.innerHTML = `<div class="panel p-guess"><div class="gtime" aria-hidden="true">${countdownHTML()}</div><form id="gf" autocomplete="off" novalidate>
            <div class="station-readout"><label class="money"><span class="cur">$</span><input id="gi" type="text" inputmode="none" enterkeyhint="done" placeholder="Your guess" aria-label="Your guess in dollars" aria-describedby="piq" maxlength="24"></label>
            <div class="p-preview" id="gp" aria-live="polite"></div><p class="p-keep" id="gkeep" hidden></p></div>
            ${bidKeys()}<button class="btn bid-submit" type="submit" id="gb">Lock it in</button>
          </form></div>`;
const gi = $('#gi',act),m = mine();
wireBidKeys($('.bid-keys',act),gi);
gi.value = drafts[dk]!= null?drafts[dk]:(m?plainNum(m.v):'');
gi.addEventListener('input',() =>{drafts[dk] = gi.value;preview();});
$('#gf',act).addEventListener('submit',e =>{
e.preventDefault();
const v = parseGuess(gi.value),s = stateOf(room);
if (!gi.value.trim()){const gp = $('#gp',act);gp.className = 'p-preview bad';gp.textContent = 'Type a price first.';gi.focus();return;}
if (!(v > 0) || v > GUESS_MAX){preview();gi.focus();return;}
if (!here(s) || s.phase!== 'item' || clockInfo(s,store.serverNow()).mode === 'up') return;
gi.value = plainNum(v);drafts[dk] = null;editing = false;
if (ASYNC){gi.blur();buzz(25);asyncLock(i,v);return;}
submitLive(roomPath(code)+(enc?'/encore':'')+'/guesses/'+i+'/'+pid,{v,t:store.TS},s,()=>{
if(!el.isConnected||drafts[dk]!=null)return;
drafts[dk]=plainNum(v);editing=true;actSig='';paintAct()
});
gi.blur();buzz(25);
});
if (ASYNC &&!stateOf(room).endsAt) $('.gtime',act).hidden = true;
preview();lockHint();paintTimer(stateOf(room),store.serverNow());
if (!autoFocused && FINE_POINTER &&!m && document.visibilityState === 'visible'){autoFocused = true;try{gi.focus({preventScroll:true});}catch (e){}}
}
function paintTimer(s,now){
const bar = $('.gtime',act);if (!bar) return;
paintCountdown($('.cdl',bar),clockInfo(s,now),s.secs || clockSecsFor(it,settingsOf(room)));
}
function preview(){
const gi = $('#gi',act),gp = $('#gp',act);if (!gi ||!gp) return;
const raw = gi.value.trim();
gp.className = 'p-preview';gp.textContent = '';
if (!raw) return;
const v = parseGuess(raw);
if (!(v > 0)){gp.className = 'p-preview bad';gp.textContent = "That doesn't look like a price yet.";return;}
if (v > GUESS_MAX){gp.className = 'p-preview bad';gp.textContent = 'Easy there. Keep it under a trillion.';return;}
if (v >= 1000 || /[a-z]/i.test(raw)){const w = fmtWords(v);gp.innerHTML = '<b>' + fmtMoney(v) + '</b>' + (w?' · ' + esc(w):'');}
}
function lockHint(){
const keep = $('#gkeep',act),gb = $('#gb',act);if (!keep ||!gb) return;
const m = mine();
keep.hidden =!m;
if (m){
const html = `Locked in now: <b>${fmtMoney(m.v)}</b> · <button type="button" class="linkbtn" id="gk">Keep it</button>`;
if (keep.dataset.v!== String(m.v)){
keep.innerHTML = html;keep.dataset.v = String(m.v);
$('#gk',act).onclick = () =>{editing = false;drafts[dk] = null;actSig = '';paintAct();};
}
}
gb.textContent = m?'Update my guess':'Lock it in';
}
function paintDeal(s,now){
if (ASYNC) return paintDealAsync(s,now);
const pl = namedPlayers(room),g = guessesFor(room,i,enc),pres = room.presence ||{};
const can = enc?new Set(encoreIds(room)):null;
const who = pl.filter(([q]) =>!can || can.has(q));
const n = who.filter(([q]) => g[q] && g[q].v > 0).length,den = who.filter(([q]) => pres[q] || (g[q] && g[q].v > 0)).length;
const full = den > 0 && n >= den;
const cs = `${n}/${den}/${full}`;
if (cnt.dataset.s!== cs){
cnt.dataset.s = cs;
$('b',cnt).textContent = full ||!den?'':`${n} of ${den}`;
$('.st',cnt).textContent = full?"Everyone's in!":den?'guessed':'Waiting for the night owls';
$('.bar i',cnt).style.transform = `scaleX(${den?Math.min(1,n / den):0})`;
cnt.classList.toggle('full',full);
}
const c = clockInfo(s,now);
el.classList.toggle('hurry',c.mode === 'run' && c.sec <= 10 &&!mine());
const sig = c.mode + (c.mode === 'run'?c.sec:'');
if (sig === clockSig) return;
clockSig = sig;
clk.className = 'clk' + (c.mode === 'run'?(c.sec <= 5?' hot':c.sec <= 10?' warn':''):c.mode === 'up'?' up':'');
$('.ic',clk).innerHTML = c.mode === 'up'?ICON.lock:ICON.clock;
$('b',clk).textContent = c.mode === 'run'?Math.floor(c.sec / 60) + ':' + String(c.sec % 60).padStart(2,'0'):'';
$('.st2',clk).textContent = c.mode === 'run'?'left':c.mode === 'up'?"Time's up":'Guessing is open';
}
function paintDealAsync(s,now){
if (cnt.dataset.s!== 'a'){cnt.dataset.s = 'a';$('b',cnt).textContent = '';$('.st',cnt).textContent = i < N - 1?`${N - 1 - i} more to go`:'Last one: double points';$('.bar',cnt).hidden = true;}
const c = clockInfo(s,now);
el.classList.toggle('hurry',c.mode === 'run' && c.sec <= 10 &&!mine());
const sig = c.mode + (c.mode === 'run'?c.sec:'');
if (sig === clockSig) return;
if (clockSig && c.mode === 'run' && c.sec <= 5 && c.sec > 0 &&!mine()) Sfx.tick(true);
clockSig = sig;
clk.className = 'clk' + (c.mode === 'run'?(c.sec <= 5?' hot':c.sec <= 10?' warn':''):c.mode === 'up'?' up':'');
$('.ic',clk).innerHTML = c.mode === 'up'?ICON.lock:ICON.clock;
$('b',clk).textContent = c.mode === 'run'?Math.floor(c.sec / 60) + ':' + String(c.sec % 60).padStart(2,'0'):'';
$('.st2',clk).textContent = c.mode === 'run'?'to guess':c.mode === 'up'?"Time's up":'';
clk.style.display = s.endsAt?'':'none';
}
function startReveal(s){
const res = resultsOf(room,enc)[i];if (!res ||!(s.revealAt > 0)) return;
started = true;
Effects.revealing(el);
const elapsed = store.serverNow() - s.revealAt;
plan = planFor(s,res);
if (plan.lead + 1 > row.nD) row.resize(plan.lead + 1);
el.classList.add('revealing');
fitRow(false,true);
paintAct();
if (fbox) later(350,() => fbox.classList.add('gone'));
if (s.skipAt && s.skipAt >= s.revealAt) return land(res,'skip');
if (elapsed >= plan.land) return land(res,'restore');
if (calmMotion()){later(plan.land - elapsed,() => land(res,'restore'));return;}
const r = priceBox.getBoundingClientRect();
if (r.top < 60 || r.bottom > innerHeight - 40){try{priceBox.scrollIntoView({block:'center',behavior:'smooth'});}catch (e){}}
row.play(plan,{elapsed,withHand:settingsOf(room).hand});
later(plan.settle - elapsed,() => trackFit(800));
later(plan.land - elapsed,() =>{buzz([25,40,70]);if (res.mult > 1) Glow.burst({big:true,sound:ASYNC});});
later(plan.flare + 320 - elapsed,() =>{done = true;landedSig = JSON.stringify(res);showResult(res,false);refix();});
}
function land(res,how){
if (!res ||!plan) return;
done = true;clearLater();landedSig = JSON.stringify(res);
if (fbox) fbox.classList.add('gone');
fitRow(true,true);
row.finish(plan,{withFlare:how === 'skip'});
if (how === 'skip' && res.mult > 1) Glow.burst({big:true,sound:ASYNC});
if (how === 'skip') later(400,() => showResult(res,false));else showResult(res,true);
later(Math.max(380,revealLandsAt(stateOf(room),res) + 320 - store.serverNow()),paintMe);
}
function refix(){
const res = resultsOf(room,enc)[i];if (!done ||!res) return;
const sig = JSON.stringify(res);if (sig === landedSig) return;
landedSig = sig;
plan = planFor(stateOf(room),res);
if (plan.lead + 1 > row.nD) row.resize(plan.lead + 1);
fitRow(true,true);row.finish(plan);
showResult(res,true);
}
function tileMoney(v,other){
const full = fmtMoney(v),sh = fmtShort(v);
const txt = full.length <= 9 || (other > 0 && sh === fmtShort(other) && Math.abs(v - other) >= .005)?full:sh;
return `<span class="v${txt.length > 9?' long':''}">${txt}</span>`;
}
async function soFarMoment(g,p){
try{
const t0 = Date.now(),path = abase() + '/guesses/' + i,LIM = 120;
const all = store.query?await store.query(path,'orderBy="$key"&limitToFirst=' + LIM):await store.get(path);
if (!after.isConnected || Date.now() - t0 > 2500 || document.hidden) return;
const off = v => Math.abs(Math.log(v / p)),mine = off(g),others = [];
ents(all).forEach(([q,x]) =>{const v = x && x.v;if (q!== pid && v > 0) others.push(off(v));});
const kind =!others.length?null:mine <= Math.min(...others) + 1e-9?'close'
:others.length >= 2 && mine > 0 && mine >= Math.max(...others) - 1e-9?'far':null;
if (kind){meMoment(kind,{soFar:true});if (kind === 'far') buzz([90,60,160]);else buzz([30,50,90]);}
}catch (e){console.warn('[so far]',e);}
}
function showResult(res,instant){
Effects.landed(el,res,instant);
actSig = '';paintAct();
const s = res.scores && res.scores[pid],g = s?s.g:null,p = res.price;
const list = standings(room,Math.max(i,lastRevealed(room,enc)),enc),meRow = list.find(e => e.pid === pid);
const xOf = v => (50 + 50 * clamp(Math.log10(v / p),-1,1)).toFixed(2) + '%';
const edge = v =>{const x = parseFloat(xOf(v));return x < 8?' at-l':x > 92?' at-r':'';};
const logs = ents(res.scores).map(([,sc]) => sc.g).filter(v => v > 0).map(v => Math.log(v)).sort((a,b) => a - b),nl = logs.length;
let avg = nl >= 2?Math.exp(nl % 2?logs[(nl - 1) / 2]:(logs[nl / 2 - 1] + logs[nl / 2]) / 2):null;
const off = v => Math.abs(Math.log(v / p));
const others = ents(res.scores).filter(([q,sc]) => q!== pid && sc.g > 0);
const beat = g?others.filter(([,sc]) => off(sc.g) > off(g) + 1e-9).length:0;
let crowd = avg?`Crowd's guess <b>${esc(fmtShort(avg))}</b>${g && others.length &&!(res.closest && res.closest[pid]) && beat?` · you beat ${beat} of ${others.length} ${others.length === 1?'other':'others'}`:''}`:'';
if (ASYNC){avg = null;crowd = '';}
const chips = [];
if (s && res.bull && res.bull[pid]) chips.push(`<span class="bonus gold">${ICON.star} Bullseye!${ASYNC?' Right on the money':` +${fmtPts(s.b)} bonus`}</span>`);
else if (s && s.b) chips.push(`<span class="bonus">${ICON.target} Closest guess · +${fmtPts(s.b)} bonus</span>`);
if (s && res.highest && res.highest[pid] &&!(res.closest && res.closest[pid]) && res.n > 1) chips.push(`<span class="bonus gold">${ICON.up} Highest guess of the round</span>`);
if (s && res.beyond && res.beyond[pid] && it.beyond) chips.push(`<span class="bonus gold">${ICON.rocket} ${esc(it.beyond.label)}</span>`);
const gain = s?s.p + s.b:0;
const closeLine = (() =>{
if (ASYNC) return '';
if (!res.n) return `${ICON.snowflake}<span>Nobody guessed this one</span>`;
const bull = Object.keys(res.bull ||{}),best = bull.length?bull:Object.keys(res.closest ||{});
const rest = best.filter(q => q!== pid);if (!rest.length) return '';
const nm = (a => a.length > 3?a.slice(0,2).join(', ') + ` & ${a.length - 2} more`:a.length > 1?a.slice(0,-1).join(', ') + ' & ' + a[a.length - 1]:a[0])(nameList(rest,res).map(n => `<b>${esc(n)}</b>`));
if (bull.length) return `<i class="gold">${ICON.star}</i><span>${rest.length < best.length?'Also right on the money':'Right on the money'}: ${nm}</span>`;
if (rest.length < best.length) return `${ICON.target}<span>Tied for closest with ${nm}</span>`;
const gs = [...new Set(rest.map(q => res.scores[q].g))];
return `${ICON.target}<span>Closest: ${nm}${gs.length === 1?' · ' + esc(fmtShort(gs[0])):''}</span>`;
})();
after.innerHTML = `<section class="panel pi-res pr2">
            <div class="pi-verdict">${verdictHTML(g,p)}</div>
            ${res.n && g?`<div class="meter m2" aria-hidden="true"><div class="trk"></div><span class="mid"></span><span class="mpin${edge(g)}" data-x="${xOf(g)}"><b>You · ${esc(fmtShort(g))}</b><i></i><u></u></span><div class="ends"><span>Too low</span><span>The price</span><span>Too high</span></div></div>`:''}
            <div class="pi-gain${gain?'':' zero'}">+<span class="gv">${fmtPts(instant?gain:0)}</span><small> pts</small></div>
            ${chips.length?`<div class="chips2">${chips.join('')}</div>`:''}
            ${res.mult > 1?`<div class="dbl2">Double points on the ${enc?'encore ':''}finale</div>`:''}
            ${ASYNC?asyncTotHTML(res,i,N):`<div class="tot2"><b>${fmtPts(meRow?meRow.total:0)}</b> ${enc &&!encoreBefore(room)?'encore ':''}total · <b>${meRow?ordinal(meRow.rank):'—'}</b> of ${list.length}</div>`}
          </section>
          ${res.reveal || res.fine?`<aside class="pi-note"><span class="ic santa-av" aria-hidden="true"></span><div><div class="pn-k">Santa's after-hours fact</div>${res.reveal?`<p>${esc(res.reveal)}</p>`:''}${res.fine?`<div class="src">${esc(srcLine(res.fine))}</div>`:''}</div></aside>`:''}
          ${ASYNC?asyncNextHTML(i,N):''}`;
if (ASYNC){wireAsyncNext(after);if (!instant &&!funOn()) pullMeta();}
const resultCard = $('.pi-res',after);
resultCard.classList.toggle('is-bull',!!(res.bull && res.bull[pid]));
resultCard.classList.toggle('is-close',!!(res.closest && res.closest[pid]));
const mo = instant?null:ASYNC?(s && res.bull && res.bull[pid]?'bull':null):momentOf(res,pid);
if (mo) later(120,() => meMoment(mo,{bonus:s?s.b:0}));
else if (ASYNC &&!instant && s && s.g > 0) soFarMoment(s.g,p);
Effects.announce('The price is ' + fmtMoney(p) + '. You earned ' + fmtPts(gain) + ' points.');
if (!instant && s && s.b &&!(res.bull && res.bull[pid])) Effects.sparkle($('.pi-gain',after),12);
const pins = $$('.meter .mpin, .meter .mavg',after);
if (instant){
$$('.pi-after > *, .pi-res .bonus, .pi-gain',el).forEach(n =>{n.style.animation = 'none';});
pins.forEach(n =>{n.style.transition = 'none';n.style.left = n.dataset.x;});
}else{
requestAnimationFrame(() => requestAnimationFrame(() => pins.forEach(n =>{n.style.left = n.dataset.x;})));
countUp($('.gv',after),0,gain,1100);
if (s && res.bull && res.bull[pid]){buzz([40,60,40,60,120]);if (ASYNC) Sfx.fanfare();}
else if (s && s.b) buzz([30,50,90]);
else if (mo === 'far') buzz([90,60,160]);
else if (ASYNC && gain > 0) Sfx.chime();
later(450,() =>{const r = after.getBoundingClientRect();if (r.top > innerHeight * .62){try{window.scrollBy({top:r.top - innerHeight * .38,behavior:'smooth'});}catch (e){}}});
}
paintMe();
}
const onVis = () =>{
if (document.hidden ||!started || done ||!room) return;
const s = stateOf(room),res = resultsOf(room,enc)[i];
if (here(s) && s.phase === 'reveal' && res && store.serverNow() > revealLandsAt(s,res)) land(res,'restore');
};
document.addEventListener('visibilitychange',onVis);
function update(){
const s = stateOf(room);if (!here(s)) return;
if (s.phase === 'item'){
if (!factsOn){factsOn = true;runFacts(fbox,it,i,s.shownAt,later,() => stateOf(room).phase === 'item',ASYNC?() => Sfx.ding():null);}
paintDeal(s,store.serverNow());paintAct();
}else if (s.phase === 'reveal'){
if (!started) startReveal(s);
else if (!done && s.skipAt && s.skipAt >= s.revealAt) land(resultsOf(room,enc)[i],'skip');
else refix();
}
}
return{
el,update,
tick(now){const s = stateOf(room);if (here(s) && s.phase === 'item'){paintDeal(s,now);paintAct();paintTimer(s,now);}},
mounted(){
fitRow(false,true);fitArt(el);addEventListener('resize',onResize);
document.body.appendChild(pill);if (io) io.observe(act);if (dock) dock.mount();
if (items[i + 1]) preloadPhotos([items[i + 1]]);
update();
const s = stateOf(room),e = store.serverNow() - (s.shownAt || 0);
const card = it.double?[enc?'Encore finale':'Last call','Double points']:enc && i === 0?['Encore!',`${N} more ${N === 1?'item':'items'}`]:null;
if (card && s.phase === 'item' && e < 2200){
const fb = mk('fin-banner p-fbanner' + (enc?' enc':''),`<div class="fb"><div class="t1">${card[0]}</div><div class="t2">${card[1]}</div></div>`);
fb.style.animationDelay = fb.firstElementChild.style.animationDelay = (-e) + 'ms';
document.body.appendChild(fb);
setTimeout(() => fb.remove(),2800 - e);
if (e < 700) later(260 - e,() =>{Glow.burst({big:true,sound:ASYNC});if (ASYNC) Sfx.sting();});
}
if (ASYNC && s.phase === 'item' && e < 1500) Sfx.whoosh();
},
destroy(){cancelAnimationFrame(trackRaf);row.stop();removeEventListener('resize',onResize);document.removeEventListener('visibilitychange',onVis);if (io) io.disconnect();pill.remove();if (dock) dock.remove();$$('.p-fbanner').forEach(n => n.remove());}
};
},
movie(st0){
const i = st0.index,enc = st0.encore,items = itemsOf(room,enc),N = items.length,it = items[i];
const MAP =!!(it && it.map),MK = MAP?it.map.states.length:0;
const here = s => (s.phase === 'item' || s.phase === 'reveal') && s.index === i &&!!s.encore === enc;
const dk = (enc?'e':'') + i + (ASYNC?'':':'+st0.shownAt);
const R = resultsOf(room,enc);
const dots = items.map((x,k) => `<i class="${k === i?'now':k < i || R[k]?'done':''}${x.double?' dbl':''}${isMovie(x)?' mv':''}"></i>`).join('');
const el = mk('p-scene mv station-round' + (enc?' enc':'') + (N > 12?' many':'') + (ASYNC?' async':''),`
        <div class="pi-left station-stage">
          <div class="pi-top"><span class="kick">${MVI.ticket}${MAP?'Road trip · ' + (i + 1) + ' of ' + N:kickOf(room,i,N,enc,true)}</span><span class="pi-dots" aria-hidden="true">${dots}</span></div>
          ${MAP?`<div class="pi-stall"><div class="pi-photo clue-bay map-bay">${roadMapSVG({cam:true})}</div></div>${mapCardHTML(it)}`:`<div class="pi-stall"><div class="pi-photo clue-bay">${theaterFrame()}${it.double?'<span class="sticker">Double points</span>':''}${clueHTML(it,st0.shownAt)}</div></div>`}
          <p class="pi-q" id="piq" role="heading" aria-level="2"><span class="qb" aria-hidden="true">?</span><span>${esc(it.question)}</span></p>
        </div>
        <div class="pi-right station-console">
          <div class="pi-buy">
            <div class="pi-deal" aria-live="off"><div class="cnt"><span class="ic">${ICON.gift}</span><b></b><span class="st"></span><span class="bar"><i></i></span></div><div class="clk"><span class="ic">${ICON.clock}</span><b></b><span class="st2"></span></div></div>
            ${MAP?`<div class="panel p-answer p-map"><div class="answers map-ins">${it.map.states.map((_,k) => `<button type="button" class="mi-row empty" data-k="${k}"><span class="mi-n">${k + 1}</span>${mapThumbSVG(k)}<span class="mi-box"><span class="mi-tx">Not named yet</span><span class="mi-ans"></span></span><span class="mi-mark" aria-hidden="true"></span></button>`).join('')}</div>
              </div>`:`<div class="panel p-answer">${answersHTML(it.choices,false)}
              <p class="hint"></p>${ASYNC?'<button class="btn block mv-lock" type="button" id="mvlock" disabled>Lock it in</button>':''}</div>`}
          </div>
          <div class="pi-after"></div>
        </div>`);
wireArt(el);
const bay = $('.clue-bay',el),panel = $('.p-answer',el),box = $('.answers',el),hint = $('.hint',el),after = $('.pi-after',el),lockBtn = $('#mvlock',el);
const deal = $('.pi-deal',el),cnt = $('.cnt',deal),clk = $('.clk',deal);
if(TRAVEL.has(it.id))TRAVEL.bind(el,box,true);
const mine = () => pickOf(guessesFor(room,i,enc)[pid]);
const draft = () => (ASYNC &&!mine()?pickOf({v:drafts[dk]}):0);
let started = false,done = false,stage = 0,landedSig = '',clockSig = '',hintSig = '',wasUp = false,crowd = null;
const pill = answerShortcut(MAP?'Name the states':'Pick your answer',MAP?$('.mt-card',el):panel,MAP?'.mt-in':'.ans');
const boxSeen = () =>{const r = box.getBoundingClientRect();return Math.min(innerHeight,r.bottom) - Math.max(0,r.top) >= Math.min(120,r.height * .5);};
const canPick = s => here(s) && s.phase === 'item' && clockInfo(s,store.serverNow()).mode!== 'up' &&!(ASYNC && mine());
const paintPill = () => pill.toggleAttribute('hidden',MAP ||!canPick(stateOf(room)) ||!!mine() ||!!draft() || boxSeen());
const io = 'IntersectionObserver' in window?new IntersectionObserver(() => paintPill(),{threshold:Array.from({length:11},(_,k) => k / 10)}):null;
const onResize = () => fitClue(bay,false);
$$('.postcard img',el).forEach(img => img.addEventListener('load',() =>{syncCredit(el,stage >= 2);fitClue(bay,false);}));
function paint(snap){
if (MAP) return paintMapQ();
const s = stateOf(room);if (!here(s)) return;
const res = resultsOf(room,enc)[i],c = clockInfo(s,store.serverNow()),up = s.phase === 'reveal' || c.mode === 'up';
const counts =!stage ||!res?null:ASYNC?(crowd && crowd.n >= 2?crowd.picks:null):res.picks;
paintAnswers(box,{picked:(mine() || draft()) - 1,locked:up || (ASYNC && mine() > 0),stage,answer:res && stage?res.answer - 1:-1,counts,pctOnly:!!(crowd && crowd.sampled),snap});
if (lockBtn){lockBtn.disabled =!draft() || up;lockBtn.hidden = s.phase === 'reveal' || mine() > 0;}
let h;
if (done) h = '';
else if (s.phase === 'reveal') h = MVI.lock + '<span>And the answer is…</span>';
else if (c.mode === 'up') h = MVI.lock + "<span>Time's up. Answers are locked.</span>";
else if (ASYNC) h = 'Tap your answer, then lock it in.';
else h = mine()?'Tap another to change your pick.':TRAVEL.tests[it.id]?'Tap a pin or its matching tile.':'Tap your answer.';
if (h!== hintSig){hintSig = h;hint.innerHTML = h;hint.hidden =!h;}
if (up &&!wasUp && s.phase === 'item'){buzz(60);if (ASYNC) Sfx.shopChime();}
wasUp = up;
paintPill();
}
box.addEventListener('click',e =>{
const b = e.target.closest('.ans');if (!b ||!box.contains(b)) return;
const s = stateOf(room),v = +b.dataset.k + 1;
if (!canPick(s)) return;
if (ASYNC){drafts[dk] = v;paint();return;}
if (mine() === v) return;
submitLive(roomPath(code)+(enc?'/encore':'')+'/guesses/'+i+'/'+pid,{v,t:store.TS},s);
buzz(25);Effects.announce(`Your pick: ${LETTERS[v - 1]}, ${it.choices[v - 1]}`);
});
if (lockBtn) lockBtn.onclick = () =>{const v = draft();if (!v ||!canPick(stateOf(room))) return;drafts[dk] = null;buzz(25);asyncLock(i,v);};
let mapEdit = false,mapLate = false,tourK = -1,cam = null,readT = 0,tourT = 0,mapRK = 0;
const vals = Array.from({length:MK},() => '');
const mCard = MAP?$('.mt-card',el):null,mIn = MAP?$('.mt-in',el):null,mRd = MAP?$('.mt-rd',el):null;
const mSvg = MAP?$('.map-bay .rmap',el):null,mRows = MAP?$$('.mi-row',el):[];
const gPath = roomPath(code) + (enc?'/encore':'') + '/guesses/' + i + '/' + pid;
const typedNow = () => vals.slice();
const named = k =>!!String(vals[k] || '').trim();
const mapKey = 'tpibFam24Q:mapd:' + code + ':' + dk + ':' + pid + (ASYNC?':'+st0.shownAt:'');
const saveTyped = a =>{try{if (a) sessionStorage.setItem(mapKey,JSON.stringify(a));else sessionStorage.removeItem(mapKey);}catch (e){}};
const savedTyped = () =>{try{const a = JSON.parse(sessionStorage.getItem(mapKey) || 'null');return Array.isArray(a)?a:null;}catch (e){return null;}};
const canType = () =>{const s = stateOf(room);return here(s) && s.phase === 'item' && clockInfo(s,store.serverNow()).mode!== 'up' && (!mine() || mapEdit);};
const readingOf = v =>{const r = stateRead(v);return r || (r === null?String(v).trim().slice(0,16) + '?':'');};
function paintRead(now){
if (!mRd) return;
const v = tourK >= 0?mIn.value:'',r = stateRead(v),typing =!now && document.activeElement === mIn;
const txt = r?(normState(r) === normState(v)?'':'Reads as ' + r):r === null &&!typing?'Not a state name we know':'';
if (mRd.textContent!== txt) mRd.textContent = txt;
mRd.classList.toggle('q',!r &&!!txt);
}
const TOUR_A = 1.32;
const camTo = (k,ms) =>{if (cam) cam.go(k >= 0?cam.state(k,TOUR_A):cam.all(),ms);};
const nextOf = k =>{for (let j = k + 1;j < MK;j++) if (!named(j)) return j;return -1;};
function tourTo(k,o ={}){
if (!(k >= 0 && k < MK) ||!canType()) return;
clearTimeout(tourT);
const was = tourK;tourK = k;
mIn.value = vals[k] || '';
mIn.setAttribute('aria-label',`State ${k + 1} on the map`);
camTo(k,o.ms!= null?o.ms:was < 0?900:700);
clearTimeout(readT);paintRead(true);
paintMapQ();
if (o.focus){try{mIn.focus({preventScroll:true});if (mIn.value) mIn.select();}catch (e){}keepInView();}
if (was!== k) Effects.announce(`State ${k + 1} of ${MK}`);
}
function tourNext(){const j = nextOf(tourK);if (j >= 0) tourTo(j,{focus:true});else tourEnd();}
function tourEnd(ms){
if (tourK < 0) return;
tourK = -1;clearTimeout(tourT);
if (document.activeElement === mIn) try{mIn.blur();}catch (e){}
camTo(-1,ms!= null?ms:900);
paintMapQ();
}
function keepInView(){
later(340,() =>{
const top = $('.pi-top',el),vv = window.visualViewport;if (!top ||!el.isConnected || document.activeElement!== mIn) return;
const vTop = vv?vv.offsetTop:0,vH = vv?vv.height:innerHeight,a = top.getBoundingClientRect(),b = mIn.getBoundingClientRect();
if (a.top >= vTop - 2 && b.bottom <= vTop + vH - 4) return;
const dy = b.bottom - a.top <= vH - 10?a.top - vTop - 4:b.bottom - (vTop + vH) + 8;
try{window.scrollBy({top:dy,behavior:'smooth'});}catch (e){}
});
}
if (MAP){
const g0 = mine()?mapTyped(guessesFor(room,i,enc)[pid],MK):null;
const editingSaved=!ASYNC&&g0&&guessesFor(room,i,enc)[pid]?.e;
const d0 = drafts[dk] || (!g0||editingSaved?savedTyped():null) || g0;
if(editingSaved){mapEdit=true;drafts[dk]=d0.slice()}
if (d0) d0.slice(0,MK).forEach((v,k) =>{vals[k] = String(v || '');});
if (d0 &&!g0) drafts[dk] = vals.slice();
cam = mapCam(mSvg);
mIn.addEventListener('input',() =>{
if (tourK < 0 ||!canType()) return;
vals[tourK] = mIn.value;drafts[dk] = vals.slice();saveTyped(drafts[dk]);
if (mRd.classList.contains('q')){mRd.textContent = '';mRd.classList.remove('q');}
clearTimeout(readT);readT = setTimeout(() => paintRead(),650);
paintMapQ();
});
mIn.addEventListener('keydown',e =>{if (e.key!== 'Enter') return;e.preventDefault();if (tourK >= 0 && canType()) tourNext();});
mIn.addEventListener('blur',() =>{clearTimeout(readT);paintRead(true);});
mIn.addEventListener('focus',() => keepInView());
let wasIn = false;
$$('.mt-tour button',mCard).forEach(b => b.addEventListener('pointerdown',e =>{wasIn = document.activeElement === mIn;if (wasIn) e.preventDefault();}));
const keep = () =>{const k = wasIn || document.activeElement === mIn;wasIn = false;return k;};
$('.mt-next',mCard).onclick = () =>{if (tourK >= 0 && canType()) tourNext();};
$('.mt-back',mCard).onclick = () =>{if (tourK > 0) tourTo(tourK - 1,{focus:keep()});};
$('.mt-all',mCard).onclick = () => tourEnd();
$$('.mt-dots button',mCard).forEach(b =>{b.onclick = () => tourTo(+b.dataset.k,{focus:keep()});});
mRows.forEach(r =>{r.onclick = () => tourTo(+r.dataset.k,{focus:true});});
mSvg.addEventListener('click',e =>{
const n = e.target.closest && e.target.closest('[data-k]');if (!n ||!canType()) return;
e.stopPropagation();tourTo(+n.dataset.k,{focus:true});
});
lockBtn.onclick = () =>{
const s = stateOf(room);if (!here(s) || s.phase!== 'item' || clockInfo(s,store.serverNow()).mode === 'up') return;
if (mine() &&!mapEdit){
if (ASYNC) return;
mapEdit = true;drafts[dk]=vals.slice();saveTyped(drafts[dk]);store.set(gPath + '/e',1);paintMapQ();return;
}
const t = typedNow();
if (!t.some(x => x.trim())){hintSig = '';hint.innerHTML = 'Name at least one state first.';hint.hidden = false;return;}
mapSend(t,false);
};
cam.put(cam.all());
const s0 = stateOf(room),e0 = store.serverNow() - (s0.shownAt || 0),k0 = nextOf(-1);
if (canType() &&!mine() && k0 >= 0){
tourK = k0;mIn.value = vals[k0] || '';mIn.setAttribute('aria-label',`State ${k0 + 1} on the map`);
tourT = setTimeout(() =>{if (el.isConnected && tourK >= 0 && canType()) camTo(tourK,1000);},Math.max(150,1400 - e0));
}
}
function mapSend(t,late){
const txt = mapPack(t);drafts[dk] = null;saveTyped(null);mapEdit = false;buzz(25);
if (tourK >= 0) tourEnd();else if (document.activeElement === mIn) try{mIn.blur();}catch (e){}
if (ASYNC){asyncLock(i,1,late,txt);return;}
submitLive(gPath,{v:1,s:txt,t:store.TS},stateOf(room),()=>{
if(!el.isConnected||drafts[dk]!=null)return;
mapEdit=!!mine();drafts[dk]=vals.slice();saveTyped(drafts[dk]);paintMapQ()
});
Effects.announce('Your states are locked in.');
paintMapQ();
}
function paintMapQ(){
const s = stateOf(room);if (!here(s)) return;
const res = resultsOf(room,enc)[i],c = clockInfo(s,store.serverNow()),up = s.phase === 'reveal' || c.mode === 'up';
if (c.mode!== 'up') mapLate = false;
if (!ASYNC &&!mapLate && c.mode === 'up' && s.phase === 'item' && (!mine() || mapEdit) && drafts[dk] && drafts[dk].some(x => x && x.trim())){mapLate = true;mapSend(drafts[dk],true);return;}
if (tourK >= 0 &&!canType()){tourEnd();return;}
const revealed =!!res && stage >= 2,sc = revealed && res.scores?res.scores[pid]:null;
const revK =!revealed?0:done || stage >= 3?MK:Math.max(1,mapRK);
const hits = sc?(sc.h?sc.h.split('').map((h,k) => k < revK?+h:null):Array.from({length:MK},(_,k) => k < revK?0:null)):null;
const gm = guessesFor(room,i,enc)[pid];
const shown = revealed?(gm && +gm.v > 0?mapTyped(gm,MK):Array(MK).fill('')):vals;
const auto = hits && sc.x?mapHits(it,mapTyped(gm,MK)):null;
const open = canType();
mRows.forEach((r,k) =>{
const v = String(shown[k] || '').trim(),ok =!!hits && hits[k] === 1,no =!!hits && hits[k] === 0,fx =!!auto && k < revK && auto[k]!== ok;
r.classList.toggle('ok',ok);r.classList.toggle('no',no);r.classList.toggle('hcall',fx);
const said = revealed && k < revK;
r.classList.toggle('empty',!v);r.classList.toggle('cur',k === tourK);r.classList.toggle('told',said &&!hits);
r.classList.toggle('spot',revealed &&!done && stage < 3 && k === revK - 1);
r.disabled =!open;
const tv = v || (revealed?'No answer':'Not named yet'),tx = $('.mi-tx',r);if (tx.textContent!== tv) tx.textContent = tv;
const an =!said || ok?(fx && ok?'Counted by the host':''):it.map.states[k] + (fx?" (the host's call)":'');
const ae = $('.mi-ans',r);if (ae.textContent!== an) ae.textContent = an;
});
paintRoadMap(mSvg,{named:revealed,hits,on:revealed?revK:null,spot:revealed &&!done && stage < 3?revK - 1:-1,cur:revealed?-1:tourK,my:revealed?null:vals.map(readingOf)});
const touring = tourK >= 0;
el.classList.toggle('touring',touring);mCard.classList.toggle('tour',touring);
if (touring){
const nt = String(tourK + 1),nn = $('.mt-n',mCard);if (nn.textContent!== nt) nn.textContent = nt;
$$('.mt-dots button',mCard).forEach((b,k) =>{b.classList.toggle('on',k === tourK);b.classList.toggle('done',named(k));});
const last = nextOf(tourK) < 0,nb = $('.mt-next',mCard),nl = named(tourK)?(last?'Done':'Next'):'Skip';
if (nb.textContent!== nl) nb.textContent = nl;
$('.mt-back',mCard).disabled = tourK === 0;
mIn.enterKeyHint = last?'done':'next';
}
const ck = $('.mt-clk',mCard),ct = c.mode === 'run'?Math.floor(c.sec / 60) + ':' + String(c.sec % 60).padStart(2,'0'):'';
if (ck.textContent!== ct) ck.textContent = ct;
ck.classList.toggle('hot',c.mode === 'run' && c.sec <= 10);
const filled = vals.filter(v => v.trim()).length;
const sumT = revealed || up || (mine() &&!mapEdit)?'':filled === MK?`All ${MK} named. Tap one to change it.`:filled?`${filled} of ${MK} named. Tap a state to fill it in.`:'Tap a state to name it.';
const sm = $('.mt-st',mCard);if (sm.textContent!== sumT) sm.textContent = sumT;
sm.hidden =!sumT;
if (lockBtn){
lockBtn.hidden = s.phase === 'reveal' || up || (ASYNC &&!!mine());
const lt = mine() &&!mapEdit?'Change answers':filled && filled < MK?`Lock in ${filled} of ${MK}`:'Lock it in';
if (lockBtn.textContent!== lt) lockBtn.textContent = lt;
lockBtn.classList.toggle('soft',!!mine() &&!mapEdit);
}
let h;
if (done) h = '';
else if (s.phase === 'reveal') h = MVI.lock + '<span>And the states are…</span>';
else if (c.mode === 'up') h = MVI.lock + "<span>Time's up. Answers are locked.</span>";
else if (mine() &&!mapEdit) h = 'Locked in. You can change them until time runs out.';
else if (mapEdit) h = 'Tap a state to change it, then lock them in again.';
else h = ASYNC?"Locking in is final. Spelling doesn't count.":"Spelling doesn't count.";
if (h!== hintSig){hintSig = h;hint.innerHTML = h;hint.hidden =!h;}
mCard.classList.toggle('bare',!touring &&!sumT &&!h && (!lockBtn || lockBtn.hidden));
if (up &&!wasUp && s.phase === 'item'){buzz(60);if (ASYNC) Sfx.shopChime();}
if (wasUp &&!up && s.phase === 'item' && tourK < 0 && canType() && nextOf(-1) >= 0){clearTimeout(tourT);tourT = setTimeout(() =>{if (el.isConnected && tourK < 0 && canType() && nextOf(-1) >= 0) tourTo(nextOf(-1),{ms:900});},300);}
wasUp = up;
el.classList.toggle('locked-in',!!mine() &&!mapEdit);
paintPill();
}
function mapShowResult(res,instant){
paint(instant);
const sc = res.scores && res.scores[pid],n = sc?sc.c:0,gain = sc?sc.p:0,all = n === res.K,bs = bulbState(res,pid);
const list = standings(room,Math.max(i,lastRevealed(room,enc)),enc),meRow = list.find(x => x.pid === pid);
const got = ASYNC?'':!res.n?'Nobody answered this one':res.ok?`<b>${res.ok} of ${res.n}</b> named all ${res.K}`:`The best anyone did: <b>${res.best} of ${res.K}</b>`;
after.innerHTML = `<div class="panel pi-res mv ${n?'ok is-close':'no'}">
            <div class="verd">${n?MVI.check + `<span>${all?`All ${res.K}!`:`${n} of ${res.K} states`}</span>`:MVI.x + `<span>${sc?'None this time':'No answer this time'}</span>`}</div>
            <div class="pi-gain${gain?'':' zero'}">+<span class="gv">${fmtPts(instant?gain:0)}</span><small> pts</small></div>
            ${res.mult > 1?`<div class="dbl2">Double points on the finale</div>`:''}
            <div class="pi-crowd" data-crowd>${got}</div>
            ${GAME.myString!== false?`<div class="newbulb">${BART.myBulb('price',bs,!!it.double,i)}<span>${MAP_BULB_LINE[bs] || ''}</span></div>`:''}
            ${ASYNC?asyncTotHTML(res,i,N):`<div class="tot2"><b>${fmtPts(meRow?meRow.total:0)}</b> total · <b>${meRow?ordinal(meRow.rank):'—'}</b> of ${list.length}</div>`}
          </div>
          ${res.reveal?`<div class="pi-note"><span class="ic santa-av" aria-hidden="true"></span><div><div class="pn-k">Santa's after-hours fact</div><p>${esc(res.reveal)}</p>${res.fine?`<div class="src">${esc(srcLine(res.fine))}</div>`:''}</div></div>`:''}
          ${ASYNC?asyncNextHTML(i,N):''}`;
if (ASYNC){wireAsyncNext(after);if (!instant &&!funOn()) pullMeta();mapCrowd();}
Effects.announce(`The states are ${it.map.states.join(', ')}. You named ${n} of ${res.K} and earned ${fmtPts(gain)} points.`);
if (instant) $$('.pi-after > *, .pi-gain',el).forEach(x =>{x.style.animation = 'none';});
else{
countUp($('.gv',after),0,gain,1100);
if (n){buzz([30,50,90]);Effects.sparkle($('.pi-gain',after),12);if (ASYNC) Sfx.chime();}
if (all &&!calmMotion()) later(250,() => confetti(2200,80));
else if (ASYNC && sc) Sfx.drop();
later(1500,() =>{const r = after.getBoundingClientRect();if (r.top > innerHeight * .62){try{window.scrollBy({top:r.top - innerHeight * .38,behavior:'smooth'});}catch (e){}}});
}
paintMe();
}
async function mapCrowd(){
try{
const path = abase() + '/guesses/' + i,LIM = 120;
const all = store.query?await store.query(path,'orderBy="$key"&limitToFirst=' + LIM):await store.get(path);
const node = $('[data-crowd]',after);if (!node ||!node.isConnected) return;
let n = 0,sum = 0;
const add = g =>{sum += mapHitsFor(it,g).filter(Boolean).length;n++;};
ents(all).forEach(([q,g]) =>{if (q!== pid && g && +g.v > 0) add(g);});
const mg = guessesFor(room,i,enc)[pid];if (mg && +mg.v > 0) add(mg);
node.innerHTML = n >= 2?`Players so far named <b>${(sum / n).toFixed(1)} of ${MK}</b> on average`:mg?"You're the first to try this one":'';
}catch (e){console.warn('[crowd]',e);}
}
function paintDeal(s,now){
const c = clockInfo(s,now);
if (ASYNC){
if (cnt.dataset.s!== 'a'){cnt.dataset.s = 'a';$('b',cnt).textContent = '';$('.st',cnt).textContent = i < N - 1?`${N - 1 - i} more to go`:'Last one: double points';$('.bar',cnt).hidden = true;}
}else{
const pl = namedPlayers(room),g = guessesFor(room,i,enc),pres = room.presence ||{};
const can = enc?new Set(encoreIds(room)):null,who = pl.filter(([q]) =>!can || can.has(q));
const n = who.filter(([q]) => g[q] && g[q].v > 0).length,den = who.filter(([q]) => pres[q] || (g[q] && g[q].v > 0)).length;
const full = den > 0 && n >= den,cs = `${n}/${den}/${full}`;
if (cnt.dataset.s!== cs){
cnt.dataset.s = cs;
$('b',cnt).textContent = full ||!den?'':`${n} of ${den}`;
$('.st',cnt).textContent = full?"Everyone's in!":den?'answered':'Waiting for players';
$('.bar i',cnt).style.transform = `scaleX(${den?Math.min(1,n / den):0})`;
cnt.classList.toggle('full',full);
}
}
el.classList.toggle('hurry',c.mode === 'run' && c.sec <= 10 &&!mine() &&!draft());
const sig = c.mode + (c.mode === 'run'?c.sec:'');
if (sig === clockSig) return;
if (ASYNC && clockSig && c.mode === 'run' && c.sec <= 5 && c.sec > 0 &&!mine()) Sfx.tick(true);
clockSig = sig;
clk.className = 'clk' + (c.mode === 'run'?(c.sec <= 5?' hot':c.sec <= 10?' warn':''):c.mode === 'up'?' up':'');
$('.ic',clk).innerHTML = c.mode === 'up'?ICON.lock:ICON.clock;
$('b',clk).textContent = c.mode === 'run'?Math.floor(c.sec / 60) + ':' + String(c.sec % 60).padStart(2,'0'):'';
$('.st2',clk).textContent = c.mode === 'run'?(ASYNC?'to answer':'left'):c.mode === 'up'?"Time's up":ASYNC?'':'Answers are open';
if (ASYNC) clk.style.display = s.endsAt?'':'none';
}
function startReveal(s){
const res = resultsOf(room,enc)[i];if (!res ||!(s.revealAt > 0)) return;
started = true;el.classList.add('revealing');
const e = store.serverNow() - s.revealAt,P = MAP?mapPlan(MK,ASYNC):MOVIE_PLAN;
paint();
if (s.skipAt && s.skipAt >= s.revealAt) return land(res,'skip');
if (e >= (MAP?P.bars:P.land) - 150) return land(res,'restore');
if (calmMotion()){later(P.land - e,() => land(res,'restore'));return;}
const r = box.getBoundingClientRect(),tp = MAP?$('.pi-top',el):null;
if (tp){const q = tp.getBoundingClientRect();if (q.top < 0 || q.top > innerHeight * .35) try{tp.scrollIntoView({block:'start',behavior:'smooth'});}catch (x){}}
else if (r.top < 60 || r.bottom > innerHeight - 40){try{panel.scrollIntoView({block:'center',behavior:'smooth'});}catch (x){}}
later(P.dim - e,() =>{stage = Math.max(stage,1);paint();});
later(P.land - e,() =>{stage = Math.max(stage,2);paint();syncCredit(el,true);buzz([25,40,70]);if (res.mult > 1) Glow.burst({big:true,sound:ASYNC});});
if (MAP) for (let k = 0;k < MK;k++) later(P.land + k * P.step - e,() =>{mapRK = Math.max(mapRK,k + 1);paint();if (k) buzz(12);});
later(P.bars - e,() =>{stage = 3;paint();});
later(P.line - e,() =>{done = true;const r2 = resultsOf(room,enc)[i] || res;landedSig = JSON.stringify(r2);showResult(r2,false);});
}
function land(res,how){
if (!res) return;
done = true;clearLater();landedSig = JSON.stringify(res);
stage = 3;paint(how!== 'skip');syncCredit(el,true);
if (how === 'skip' && res.mult > 1) Glow.burst({big:true,sound:ASYNC});
if (how === 'skip') later(350,() => showResult(res,false));else showResult(res,true);
later(Math.max(380,revealLandsAt(stateOf(room),res) + 320 - store.serverNow()),paintMe);
}
function refix(){
const res = resultsOf(room,enc)[i];if (!done ||!res) return;
const sig = JSON.stringify(res);if (sig === landedSig) return;
landedSig = sig;paint(true);showResult(res,true);
}
function showResult(res,instant){
if (MAP) return mapShowResult(res,instant);
paint(instant);
const s = res.scores && res.scores[pid],v = s?s.g:0,ok =!!s && v === res.answer,gain = s?s.p:0;
const list = standings(room,Math.max(i,lastRevealed(room,enc)),enc),meRow = list.find(x => x.pid === pid);
const ansText = it.choices[res.answer - 1] || '';
const got = ASYNC?'':res.n?`<b>${res.ok} of ${res.n}</b> got it`:'Nobody answered this one';
after.innerHTML = `<div class="panel pi-res mv ${ok?'ok is-close':'no'}">
            <div class="verd">${ok?MVI.check + '<span>Right answer</span>':MVI.x + `<span>${v?'Not this time':'No answer this time'}</span>`}</div>
            ${ok?'':`<div class="was">The answer was <b>${esc(ansText)}</b>.</div>`}
            <div class="pi-gain${gain?'':' zero'}">+<span class="gv">${fmtPts(instant?gain:0)}</span><small> pts</small></div>
            ${res.mult > 1?`<div class="dbl2">Double points on the ${enc?'encore ':''}finale</div>`:''}
            <div class="pi-crowd" data-crowd>${got}</div>
            ${GAME.myString!== false?`<div class="newbulb">${BART.myBulb('movie',bulbState(res,pid),!!it.double,i)}<span>${bulbLine(bulbState(res,pid),true)}</span></div>`:''}
            ${ASYNC?asyncTotHTML(res,i,N):`<div class="tot2"><b>${fmtPts(meRow?meRow.total:0)}</b> ${enc &&!encoreBefore(room)?'encore ':''}total · <b>${meRow?ordinal(meRow.rank):'—'}</b> of ${list.length}</div>`}
          </div>
          ${res.reveal?`<div class="pi-note"><span class="ic santa-av" aria-hidden="true"></span><div><div class="pn-k">Santa's after-hours fact</div><p>${esc(res.reveal)}</p>${res.fine?`<div class="src">${esc(srcLine(res.fine))}</div>`:''}</div></div>`:''}
          ${ASYNC?asyncNextHTML(i,N):''}`;
if (ASYNC){wireAsyncNext(after);if (!instant &&!funOn()) pullMeta();loadCrowd();}
Effects.announce(`The answer is ${LETTERS[res.answer - 1]}, ${ansText}. ${ok?'You got it. ':''}You earned ${fmtPts(gain)} points.`);
if (!instant && ok && res.fast && res.fast.pid === pid) later(160,() => meMoment('fast',{secs:res.fast.s}));
if (instant) $$('.pi-after > *, .pi-gain',el).forEach(n =>{n.style.animation = 'none';});
else{
countUp($('.gv',after),0,gain,1100);
if (ok){buzz([30,50,90]);Effects.sparkle($('.pi-gain',after),12);if (ASYNC) Sfx.chime();}
else if (ASYNC && v) Sfx.drop();
later(450,() =>{const r = after.getBoundingClientRect();if (r.top > innerHeight * .62){try{window.scrollBy({top:r.top - innerHeight * .38,behavior:'smooth'});}catch (e){}}});
}
paintMe();
}
async function loadCrowd(){
try{
const path = abase() + '/guesses/' + i,LIM = 120;
const all = store.query?await store.query(path,'orderBy="$key"&limitToFirst=' + LIM):await store.get(path);
const node = $('[data-crowd]',after);if (!node ||!node.isConnected) return;
const picks = [0,0,0,0],right = rightPick(it),myV = pickOf({v:prog().g[i]});let n = 0,okN = 0,seen = 0;
ents(all).forEach(([q,g]) =>{seen++;if (q === pid) return;const v = pickOf(g);if (v){picks[v - 1]++;n++;if (v === right) okN++;}});
if (myV){picks[myV - 1]++;n++;if (myV === right) okN++;}
crowd ={picks,n,sampled:seen >= LIM};
node.innerHTML = n >= 2?`<b>${Math.round(okN / n * 100)}%</b> of players so far got this one`:myV?"You're the first to answer this one":'';
paint(true);
}catch (e){console.warn('[crowd]',e);}
}
const onVis = () =>{
if (document.hidden ||!started || done ||!room) return;
const s = stateOf(room),res = resultsOf(room,enc)[i];
if (here(s) && s.phase === 'reveal' && res && store.serverNow() > revealLandsAt(s,res)) land(res,'restore');
};
document.addEventListener('visibilitychange',onVis);
function update(){
const s = stateOf(room);if (!here(s)) return;
if (s.phase === 'item'){paintDeal(s,store.serverNow());paint();}
else if (s.phase === 'reveal'){
if (!started) startReveal(s);
else if (!done && s.skipAt && s.skipAt >= s.revealAt) land(resultsOf(room,enc)[i],'skip');
else refix();
}
}
return{
el,update,
tick(now){const s = stateOf(room);if (here(s) && s.phase === 'item'){paintDeal(s,now);paint();}},
mounted(){
fitClue(bay,false);addEventListener('resize',onResize);
if (document.fonts && document.fonts.ready) document.fonts.ready.then(() =>{if (el.isConnected) fitClue(bay,false);});
document.body.appendChild(pill);if (io) io.observe(panel);
if (items[i + 1]) preloadPhotos([items[i + 1]]);
update();
const s = stateOf(room),e = store.serverNow() - (s.shownAt || 0);
const card = it.double?[enc?'Encore finale':'Last call','Double points']:enc && i === 0?['Encore!',`${N} more ${N === 1?'question':'questions'}`]:null;
if (card && s.phase === 'item' && e < 2200){
const fb = mk('fin-banner p-fbanner' + (enc?' enc':''),`<div class="fb"><div class="t1">${card[0]}</div><div class="t2">${card[1]}</div></div>`);
fb.style.animationDelay = fb.firstElementChild.style.animationDelay = (-e) + 'ms';
document.body.appendChild(fb);
setTimeout(() => fb.remove(),2800 - e);
if (e < 700) later(260 - e,() =>{Glow.burst({big:true,sound:ASYNC});if (ASYNC) Sfx.sting();});
}
if (ASYNC && s.phase === 'item' && e < 1500) Sfx.whoosh();
},
destroy(){removeEventListener('resize',onResize);document.removeEventListener('visibilitychange',onVis);if (io) io.disconnect();pill.remove();$$('.p-fbanner').forEach(n => n.remove());}
};
},
standings(st,me){
const enc = st.encore,up = Math.max(st.index,lastRevealed(room,enc)),N = itemsOf(room,enc).length;
const list = standings(room,up,enc,st.index),e = list.find(x => x.pid === pid);
let line = '';
if (e){
const leaders = list.filter(x => x.rank === 1).length;
if (e.rank === 1) line = list.length === 1?"You're the only one here. Undefeated!":leaders > 1?"You're tied for the lead!":"You're in the lead!";
else{const ahead = list.filter(x => x.total > e.total).pop();line = `${fmtPts(ahead.total - e.total)} points behind ${esc(ahead.name)}`;}
}
const mv = e && up > 0?e.prevRank - e.rank:0;
const top = list.slice(0,5),mineIn = top.some(x => x.pid === pid);
const rows = top.map((x,k) => boardRow(x,k,{round:true,moves:up > 0})).join('') + (e &&!mineIn?`<div class="br-gap">···</div>` + boardRow(e,5,{round:true,moves:up > 0}):'');
const el = mk('p-stack score-stage',`
        <div class="panel p-card p-mine-rank"><div class="lab2">${enc?'Encore · ':''}After item ${up + 1} of ${N}</div>
          <div class="p-rank">${e?e.rank:'—'}<small>${e?ordinal(e.rank).replace(/^\d+/,''):''}</small></div>
          <p class="p-p">of ${list.length} · <b>${fmtPts(e?e.total:0)}</b> points</p>
          ${mv?`<span class="mv2 ${mv > 0?'up':'down'}">${mv > 0?'▲':'▼'} ${Math.abs(mv)} ${Math.abs(mv) === 1?'place':'places'}</span>`:''}
          ${line?`<h2 class="p-h" style="margin-top:12px;font-size:22px">${line}</h2>`:''}</div>
        <div class="panel p-board${enc?' enc':''}"><div class="hd"><h2>${enc?'Encore standings':'Standings'}</h2><span>${list.length} ${list.length === 1?'player':'players'}</span></div>${rows || '<p class="p-small" style="margin:6px 4px">No players yet.</p>'}</div>
        ${!enc && typeof me.poll!== 'number'?pollCard(me):''}`);
wirePoll(el);
return{el,update(me2){syncPoll(el,me2);}};
},
evote(st,me){
const n = (room.state && room.state.en) || ENCORE_ITEMS.length;
const el = mk('p-stack p-evote',`<section class="panel p-card ev-card" aria-labelledby="evq">
          <p class="ev-kick">Before the final results</p>
          <h2 class="ev-q" id="evq">Encore?</h2>
          <p class="ev-sub">${n} more ${n === 1?'question':'questions'}. Your points carry over.</p>
          <div class="ev-opts" role="group" aria-labelledby="evq">
            <button type="button" class="ev-btn yes" data-ev="1" aria-pressed="false"><span class="ev-ic" aria-hidden="true">${ICON.star}</span><b>Yes, encore!</b><small>Keep playing</small><em class="ev-mine">Your vote</em></button>
            <button type="button" class="ev-btn no" data-ev="2" aria-pressed="false"><span class="ev-ic" aria-hidden="true">${ICON.gift}</span><b>No thanks</b><small>Show the results</small><em class="ev-mine">Your vote</em></button>
          </div>
          <div class="ev-tally"><div class="ev-bar" aria-hidden="true"><i class="y"></i><i class="n"></i></div><p class="ev-line" aria-live="polite"></p></div>
        </section>`);
let local = 0;
const mine = () =>{const v = room && room.evote && room.evote[pid];return local || (v === 1 || v === 2?v:0);};
function paint(){
const t = evoteTally(room),v = mine(),tot = Math.max(t.here,t.voted,1),left = Math.max(0,t.here - t.voted);
$$('[data-ev]',el).forEach(b =>{const on = +b.dataset.ev === v;b.classList.toggle('on',on);b.setAttribute('aria-pressed',String(on));});
$('.ev-bar .y',el).style.width = (t.yes / tot * 100).toFixed(1) + '%';
$('.ev-bar .n',el).style.width = (t.no / tot * 100).toFixed(1) + '%';
$('.ev-line',el).innerHTML = `<b>${t.yes}</b> yes · <b>${t.no}</b> no${left?` · ${left} still deciding`:''}`;
el.classList.toggle('voted',!!v);
}
$$('[data-ev]',el).forEach(b => b.addEventListener('click',() =>{
if (stateOf(room).phase!== 'evote') return;
const v = +b.dataset.ev;local = v;buzz(25);
paint();Effects.sparkle($('.ev-ic',b),8);
store.set(roomPath(code) + '/evote/' + pid,v);
}));
return{el,update(){paint();},mounted(){paint();}};
},
final(st,me){
const list = grandStandings(room),nq = grandCount(room);
return podiumScreen(st,me,list,'Final results',`${list.length} ${list.length === 1?'player':'players'} · ${nq} questions`,false);
},
efinal(st,me){
const list = standings(room,st.index,true),played = st.index + 1;
if (!list.length) return{el:mk('p-stack',`<div class="panel p-card p-center"><div class="p-spin">${ICON.snowflake}</div><h2 class="p-h">The store is closed</h2><p class="p-p">Nobody played the encore this time.</p></div>`)};
return podiumScreen(st,me,list,'Encore champion',`${list.length} ${list.length === 1?'player':'players'} · ${played} encore item${played === 1?'':'s'}${played < itemsOf(room,true).length?' (ended early)':''}`,true);
},
poll(st,me){
const votes = POLL.options.map((label,k) => ({label,k,names:[]}));
namedPlayers(room).forEach(([,p]) =>{if (typeof p.poll === 'number' && votes[p.poll]) votes[p.poll].names.push(p.name);});
const total = votes.reduce((s,v) => s + v.names.length,0),max = Math.max(1,...votes.map(v => v.names.length));
const sorted = [...votes].sort((a,b) => b.names.length - a.names.length || a.k - b.k);
const rows = sorted.map(v =>{
const n = v.names.length,top = total && n === max,mineV = me.poll === v.k;
return `<div class="prw${top?' top':''}"><div class="lb"><span>${esc(v.label)}${top?'<span class="tp">Top pick</span>':''}${mineV?'<span class="yp">Your pick</span>':''}</span><span class="n">${n}<small>${total?Math.round(n / total * 100):0}%</small></span></div>
          <div class="trk"><i style="width:${(n / max * 100).toFixed(1)}%"></i></div>${n?`<div class="nms">${esc(v.names.slice(0,6).join(', '))}${n > 6?` and ${n - 6} more`:''}</div>`:''}</div>`;
}).join('');
const el = mk('p-stack',`<div class="panel p-card p-poll"><div class="lab2">Poll results</div><h2 class="p-h" style="margin-top:8px;font-size:26px">${esc(POLL.question)}</h2>
        <p class="p-small" style="margin:0">${total?`${total} ${total === 1?'person':'people'} answered`:'Nobody answered the poll this time'}</p>${rows}</div>`);
return{
el,mounted(){
const e = store.serverNow() - (st.at || 0);
$$('.prw',el).forEach((r,k) =>{if (e > 5000) r.classList.add('on');else later(500 + k * 450 - e,() => r.classList.add('on'));});
}
};
},
end(st){
const list = grandStandings(room),champs = list.filter(e => e.rank === 1 && e.total > 0),mineL = list.find(e => e.pid === pid);
const eUpto = lastRevealed(room,true),elist = eUpto >= 0 &&!encoreBefore(room)?standings(room,eUpto,true):[],echamps = elist.filter(e => e.rank === 1 && e.total > 0),mineE = elist.find(e => e.pid === pid);
const names = l => esc(joinNames(l.map(e => e.name)));
const champName = champs.length?joinNames(champs.map(x => x.name)):'';
const others = list.filter(x =>!champs.includes(x)).map(x => x.name);
const el = mk('p-stack',`<div class="hcard-p p-end">${BART.garland(390,44,3,6,{drop:11,nobows:true})}
          <div class="logo">${LOCKUP_BIG()}</div><h2>Happy birthday!</h2><div class="from">We love you, Mom</div>
          ${champs.length?`<div class="champ"><svg class="cstar" viewBox="0 0 24 24" aria-hidden="true"><path d="${BART.starPath(12,12.6,11,4.6,5)}" fill="#ffc93c" stroke="#03120d" stroke-width="1"/></svg><b>${esc(champName)}</b><small>${echamps.length?'Game champion':'Champion'}</small></div>`:''}
          ${echamps.length?`<div class="champ enc"><b>${names(echamps)}</b><small>Encore champion</small></div>`:''}
          <div class="hc-names">${others.map((nm,k) => `<span style="--c:${BART.BULBS[k % BART.BULBS.length]}"><em>${esc(nm)}</em></span>`).join('')}</div>
          <div class="date">The Price Is Bright: After Dark · Holiday 2026</div>
          <div class="mine2">${mineL?`<span>You: ${ordinal(mineL.rank)} of ${list.length} · ${fmtPts(mineL.total)} pts</span>`:''}${mineE?`<span class="enc">Encore: ${ordinal(mineE.rank)} of ${elist.length} · ${fmtPts(mineE.total)} pts</span>`:''}</div>
          <p class="p-small">You can close this tab whenever you like.</p></div>`);
let amb = null;
return{
el,
mounted(){
const e = store.serverNow() - (st.at || 0);
if (e < 2500) later(700 - e,() => Glow.burst({big:true,sound:false}));
amb = Glow.every(30000,60000,{big:false,sound:false});
},
destroy(){if (amb) amb();}
};
}
};
function podiumScreen(st,me,list,title,sub,enc,opts ={}){
const e = list.find(entry => entry.pid === pid) || opts.me;
const of = opts.of || list.length;
const items = enc?itemsOf(room,true):ASYNC?A.items:liveItems(room);
const tied = e && list.some(entry => entry.pid!== e.pid && entry.rank === e.rank);
const ownLabel =!e?'':!e.total && list[0]?.total === 0?'Your final score'
:e.rank!== 1?(opts.live?'Your place so far':'You finished') + ' ' + ordinal(e.rank)
:opts.live?(tied?'Tied for the lead!':"You're in the lead!"):(tied?'Tied for the win!':'You won!');
const string = e &&!ASYNC && GAME.myString!== false?stringHTML(items,stringStates(room,e.pid,opts.stringEnc!= null?opts.stringEnc:enc),{one:false,who:'Your'}):'';
const winners = list.filter(x => x.rank === 1 && x.total > 0);
const won =!!e &&!opts.live && winners.some(w => w.pid === e.pid);
const parts = document.createElement('div');parts.innerHTML = awardStage(list,title,sub,opts.live);
const kick = $('.award-kicker',parts);
if (kick && winners.length) kick.textContent = opts.live?(winners.length > 1?'Sharing the lead':'In the lead'):winners.length > 1?'Shared by':'Goes to';
const piece = s =>{const n = $(s,parts);return n?n.outerHTML:'';};
const rnd = seeded(hash32('globe',list.length,title));
const flakes = Array.from({length:20},() => `<i style="--x:${(4 + rnd() * 92).toFixed(1)}%;--s:${(2 + rnd() * 3.4).toFixed(1)}px;--d:${(3.2 + rnd() * 3.4).toFixed(2)}s;--w:${(-rnd() * 6).toFixed(2)}s;--dx:${Math.round(rnd() * 22 - 11)}px"></i>`).join('');
const hero = `<section class="f2-hero" aria-label="${opts.live?'Who leads so far':'The After Dark Snow Globe'}"><div class="f2-spot" aria-hidden="true"></div><div class="f2-rays" aria-hidden="true"></div>
        <div class="award-globe f2-globe" role="img" aria-label="The After Dark Snow Globe: a painted snow globe with a lit Christmas village inside"><span class="f2-snow" aria-hidden="true"><span class="f2-fl">${flakes}</span></span><span class="f2-shine" aria-hidden="true"></span></div>
        <div class="f2-ribbon" aria-hidden="true"><span>${opts.live?'So far':'The After Dark Snow Globe'}</span></div>
        ${piece('.award-citation')}</section>`;
const line = `${fmtPts(e?e.total:0)} points · ${e && ownLabel.endsWith(' ' + ordinal(e.rank))?of + ' players':e?ordinal(e.rank) + ' of ' + of:''}`;
const tag = e?`<div class="f2-tagwrap"><svg class="f2-twine" viewBox="0 0 64 80" aria-hidden="true"><path d="M50 70 C 38 50, 30 30, 8 6" fill="none" stroke="#d9b679" stroke-width="3" stroke-linecap="round"/><path d="M50 70 C 44 52, 40 34, 26 10" fill="none" stroke="#b8955a" stroke-width="2" stroke-linecap="round"/></svg><section class="pf-you award-personal f2-tag${won?' won':''}" hidden><i class="tag-hole" aria-hidden="true"></i>
        <p class="tag-to">To: <b>${esc(e.name)}</b></p><div class="tag-main"><h3>${esc(ownLabel)}</h3><p>${line}</p>${won?`<p class="tag-prize">${tied?'You share':'You won'} the After Dark Snow Globe</p>`:''}</div>${string}
        <p class="tag-from">From: Santa</p></section></div>`:'';
const el = mk('p-fin award-page player-award fin2' + (enc?' enc':'') + (won?' i-won':'') + (opts.live?' live':''),
piece('.award-mast') + hero + piece('.pod') + tag +
(list.length > 1?'<details class="station-honor"><summary>Honor roll</summary>' + awardBoard(list,10,e,of) + '</details>':'') + (!enc &&!opts.noPoll && typeof me.poll!== 'number'?pollCard(me,'Last call for the poll'):''));
wirePoll(el);
const lead = ASYNC || opts.live?0:CURTAIN.lead;
let moved = false;const mark = () =>{moved = true;};
const onWin = won?() =>{buzz([60,50,60,50,240]);winMoment({name:e.name,icon:e.icon && BART.ICON[e.icon]?BART.ICON[e.icon]:'',pts:e.total,shared:winners.length > 1});}:null;
return{
el,update(me2){syncPoll(el,me2);},
mounted(){
openAward(el,list,st,later,{onWin,sound:!!opts.sfx,live:!!opts.live,lead});
const plan = podiumPlan(list.length,lead),elapsed = store.serverNow() - (st.at || 0);
const show = (sel,block) =>{
if (moved || calmMotion()) return;
const n = $(sel,el);if (!n ||!n.isConnected) return;
const r = n.getBoundingClientRect(),top = 70;
if (r.top >= top && r.bottom <= innerHeight - 8) return;
const dy = block === 'top'?r.top - top:Math.min(r.top - top,r.bottom - innerHeight + 16);
if (Math.abs(dy) > 4){try{window.scrollBy({top:dy,behavior:'smooth'});}catch (e2){window.scrollBy(0,dy);}}
};
const first = list.length >= 3?plan.third:plan.second;
if (elapsed < first) later(first - elapsed + 150,() => show('.pod','nearest'));
if (elapsed < plan.hush) later(plan.hush - elapsed,() => show('.f2-hero','top'));
addEventListener('touchstart',mark,{passive:true});addEventListener('wheel',mark,{passive:true});addEventListener('keydown',mark);
},
destroy(){removeEventListener('touchstart',mark);removeEventListener('wheel',mark);removeEventListener('keydown',mark);}
};
}
const abase = () => roomPath(code);
const progKey = () => 'tpibFam24Q:async:' + code + ':' + pid;
const blankProg = () => ({i:null,shownAt:0,g:{},lk:{},rv:{},done:false});
const prog = () => (A.fun && A.fun.on?A.fun:A.prog);
const funOn = () =>!!(A && A.fun && A.fun.on);
const viewAt = k => viewOf(A.items[k],A.prices);
const isClosed = () =>!!(A.meta && A.meta.status === 'closed');
const closingNow = () =>!isClosed() &&!!(A.meta && A.meta.closeAt) && clockNow() >= A.meta.closeAt;
const openEnded = () =>!!A &&!isClosed() &&!(A.meta && A.meta.closeAt);
function saveProg(){
if (!pid ||!A) return;
try{KV.set(progKey(),JSON.stringify({prog:A.prog,pend:A.pend,fun:A.fun || null}));}catch (e){}
}
addEventListener('storage',e =>{
if (!A ||!pid ||!room || funOn() ||!e.key || e.key!== progKey() ||!e.newValue) return;
let v = null;try{v = JSON.parse(e.newValue);}catch (x){return;}
const inc = v && v.prog,P = A.prog;if (!inc) return;
const ii = inc.i == null?-1:inc.i,pi = P.i == null?-1:P.i;
const ahead = (inc.done &&!P.done) || ii > pi || (ii === pi && ii >= 0 && ((inc.g && inc.g[ii] > 0 &&!(P.g[pi] > 0)) || (inc.rv && inc.rv[ii] &&!P.rv[pi])));
if (!ahead) return;
A.prog = Object.assign(blankProg(),inc);['g','lk','rv'].forEach(k =>{A.prog[k] = Object.assign({},inc[k] ||{});});
if (v.pend) Object.assign(A.pend,v.pend);
asyncRoute();
});
function readProg(){
try{const v = JSON.parse(KV.get(progKey()) || 'null');return v && typeof v === 'object'?v:null;}catch (e){return null;}
}
function asyncTotal(){
let t = funOn()?A.fun.plus || 0:0;
for (const [,r] of ents(room && room.results)){const s = r.scores && r.scores[pid];if (s) t += s.p || 0;}
return t;
}
function playedCount(P){let n = 0;for (let k = 0;k < A.n;k++) if (P.g[k] > 0 || P.rv[k]) n++;return n;}
async function asyncBoot(meta){
active = true;screen = '';
A ={meta,res:{},pend:{},prog:blankProg(),fun:null,final:null,mine:null,live:null,liveMine:null,headTotal:null,board:null,joinedCount:0,screenN:0,notify:false};
setupSound();
app.innerHTML = `<div class="paper-loading" role="status"><strong>The Price Is Bright: After Dark</strong><small>Loading the family show…</small></div>`;
try{
const b = abase();
const [list,prices,set] = await Promise.all([getWithin(b + '/async/list'),getWithin(b + '/async/prices'),getWithin(b + '/async/settings')]);
A.list = ents(list).map(([,id]) => +id).filter(id => ITEM_BY_ID[id]);
A.prices = prices ||{};
A.set = asyncSettingsOf({async:{settings:set}});
}catch (e){
console.error(e);
app.innerHTML = `<div class="p-wrap"><div class="panel p-card p-center" style="margin-top:14vh"><div class="p-spin">${ICON.snowflake}</div><h2 class="p-h">Can't reach the game</h2><p class="p-p">Check your connection and try again.</p><button class="btn block" style="margin-top:16px" onclick="location.reload()">Try again</button></div></div>`;
return;
}
room ={meta,async:{list:A.list},settings:{hand:A.set.hand,lights:A.set.lights},players:{},presence:{},guesses:{},results:{},state:{phase:'await',index:-1}};
A.items = asyncItems(room);A.n = A.items.length;
if (!A.n){app.innerHTML = `<div class="p-wrap"><div class="panel p-card p-center" style="margin-top:14vh"><h2 class="p-h">This game has no items</h2><p class="p-p">Ask the host for a new link.</p></div></div>`;return;}
clearInterval(ticker);ticker = setInterval(asyncTick,200);
const id = loadId(code);
if (id){
try{
const p = await getWithin(abase()+'/players/'+id,10500);
if(p?.name)await loadProgress(id,p);else dropId(code);
}catch(e){
clearInterval(ticker);
app.innerHTML=`<div class="p-wrap"><div class="panel p-card p-center" style="margin-top:12vh"><h2 class="p-h">Couldn’t restore your game</h2><p class="p-p">Check your connection and try again. Your saved place is still here.</p><button type="button" class="btn block" id="retryRestore">Try again</button></div></div>`;
$('#retryRestore').onclick=()=>location.reload();return;
}
}
unsub = store.on(abase() + '/meta',onMeta);
if (!pid &&!isClosed() &&!closingNow()) showAsyncJoin();
else asyncRoute();
}
async function loadProgress(id,p){
pid = id;saveId(code,id);
const local = readProg() ||{};
const P = Object.assign(blankProg(),local.prog ||{});
['g','lk','rv'].forEach(k =>{P[k] = Object.assign({},P[k] ||{});});
const si = typeof p.i === 'number'?p.i:null;
P.t=Object.assign({},P.t||{});
if (si!= null && (P.i == null || si > P.i)){P.i = si;P.shownAt = p.shownAt || clockNow();}
if (p.done){P.done = true;P.i = Math.max(P.i == null?0:P.i,A.n);}
const need=[];
for(let k=0;k<=Math.min(P.i??-1,A.n-1);k++){
const pending=local.pend?.['guesses/'+k+'/'+id];
if(pending?.v>0){
P.g[k]=pending.v;
if(pending.s!=null)P.t[k]=pending.s;
}
if((!(P.g[k]>0)&&!P.rv[k]) || (A.items[k]?.map && P.g[k]>0 && P.t[k]==null))need.push(k);
}
if(need.length){
const got=await Promise.all(need.map(k=>getWithin(abase()+'/guesses/'+k+'/'+id,10500)));
got.forEach((g,j)=>{
const k=need[j];
if(g?.v>0){
P.g[k]=g.v;P.lk[k]=P.lk[k]||1;
if(g.s!=null)P.t[k]=g.s;
delete P.rv[k];
}else if(k<P.i&&!(P.g[k]>0))P.rv[k]=P.rv[k]||1;
});
}
A.prog = P;A.pend = Object.assign({},local.pend ||{});
if (local.fun && typeof local.fun === 'object') A.fun = local.fun;
room.players ={[id]:p.icon?{name:p.name,poll:p.poll,icon:p.icon}:{name:p.name,poll:p.poll}};
stopIconWatch();
rebuildResults();
saveProg();
if (Object.keys(A.pend).length) flushWrites();
}
function rebuildResults(){
const P = prog(),me = room.players[pid] ||{},played = P.i == null?-1:P.i;
room.guesses ={};room.results ={};
for (let k = 0;k < A.n;k++){
const g = P.g[k];
if (g > 0) room.guesses[k] ={[pid]:Object.assign({v:g,t:P.lk[k] || 0},P.t && P.t[k]!= null?{s:P.t[k]}:{})};
if (k < played || g > 0 || P.rv[k]){
const r = asyncResult(A.items[k],viewAt(k),pid,me.name,g,[],P.t && P.t[k]);
r.g = g;A.res[k] = r;room.results[k] = r;
}
}
}
function setItemState(k){
Bumper.ahead(k,A.items);
const P = prog(),shownAt = P.shownAt || clockNow(),mit = A.items[k],secs = A.set.secs && mit && mit.map?Math.max(A.set.secs,mit.map.secs || 90):A.set.secs;
room.state ={phase:'item',index:k,shownAt,secs:secs || GAME.clockSeconds,endsAt:secs?shownAt + secs * 1000:0,revealAt:0};
rebuildResults();
if (P.g[k] > 0 || P.rv[k]){room.state.phase = 'reveal';room.state.revealAt = P.lk[k] || P.rv[k] || shownAt;}
}
function asyncRoute(){
A.defer = false;
if ((A.fun || A.carry && pid) &&!isClosed() &&!closingNow()) adoptFun();
if (funOn()){
const F = A.fun;
if (F.done) room.state ={phase:'udone',index:-1};
else setItemState(F.i);
return render();
}
if (isClosed()){
if (!A.final){room.state ={phase:'await',index:-1};render();loadFinal();return;}
rebuildResults();A.headTotal = A.mine?A.mine.total:null;room.state ={phase:'aresults',index:-1};return render();
}
if (!pid){if (!closingNow()) return showAsyncJoin();room.state ={phase:'aclosing',index:-1};return render();}
const P = A.prog;
if (P.done && openEnded()){
rebuildResults();
if (!A.live){A.headTotal = null;room.state ={phase:'alive',index:-1};render();loadLive();return;}
A.headTotal = A.liveMine?A.liveMine.total:null;room.state ={phase:'aresults',index:-1};return render();
}
if (P.done){rebuildResults();A.headTotal = null;A.live = null;A.liveMine = null;room.state ={phase:'adone',index:-1};render();loadBoard();return;}
if (closingNow()){rebuildResults();room.state ={phase:'aclosing',index:-1};return render();}
if (P.i == null){room.state ={phase:'aintro',index:-1};return render();}
setItemState(P.i);render();
}
function renderAsync(){
if (!room) return;
const st = room.state ||{phase:'await'},ph = st.phase,scene = ph === 'item' || ph === 'reveal';
const key = scene?(funOn()?'f':'') + 'scene:' + st.index + ':' + st.shownAt:ph + ':' + A.screenN;
const me = (room.players && room.players[pid]) ||{name:''};
Glow.on = A.set.lights;
if (key!== screen){
clearLater();if (cur && cur.destroy) cur.destroy();
if (screen){$$('.me-moment').forEach(n => n.remove());$$('.win-moment').forEach(n =>{n.classList.add('out');setTimeout(() => n.remove(),650);});}
screen = key;
const main = shell();
$('#pwrap').classList.toggle('wide',scene);$('#pwrap').dataset.screen = scene?'scene':st.phase;
cur = (scene?BUILD.scene:(BUILD[ph] || BUILD.await))(stateOf(room),me);
main.innerHTML = '';main.appendChild(cur.el);
Effects.enter(cur.el,st.phase);
toTop();
if (cur.mounted) cur.mounted();
if (!ambTimer) startAmbient();
}else if (cur && cur.update) cur.update(me);
paintMe();
}
function asyncTick(){
if (!active ||!room ||!A) return;
const now = clockNow(),s = room.state ||{};
if (s.phase === 'item'){
if (!funOn() && (isClosed() || closingNow())){asyncRoute();return;}
if (s.endsAt && now >= s.endsAt &&!(prog().g[s.index] > 0)){
const md = A.items[s.index] && A.items[s.index].map && drafts[String(s.index)];
if (md && md.some(x => x && x.trim())){drafts[String(s.index)] = null;asyncLock(s.index,1,true,mapPack(md));return;}
const dv = isMovie(A.items[s.index])?pickOf({v:drafts[String(s.index)]}):0;
if (dv){drafts[String(s.index)] = null;asyncLock(s.index,dv,true);return;}
if (!A.upAt) A.upAt = now;
else if (now - A.upAt >= 1800){
A.upAt = 0;
const P = prog();P.rv[s.index] = now;saveProg();
if (!funOn()) queueWrite({[`players/${pid}/at`]:store.TS});
rebuildResults();
room.state = Object.assign({},s,{phase:'reveal',revealAt:now});
checkIn();render();return;
}
}else A.upAt = 0;
}else if (s.phase === 'reveal'){if (!funOn()) markNext();}
else if (s.phase === 'adone' && cur && cur.closing!== undefined && cur.closing!== closingNow()) cur.update(room.players[pid] ||{});
if (cur && cur.tick) cur.tick(now);
}
function asyncLock(i,v,late,txt){
const s = room.state;if (!s || s.phase!== 'item' || s.index!== i) return;
if (!funOn() && (isClosed() || closingNow())) return asyncRoute();
if (!late && s.endsAt && clockNow() >= s.endsAt) return;
const P = prog(),now = clockNow();
P.g[i] = v;P.lk[i] = now;if (txt!= null){P.t = P.t ||{};P.t[i] = txt;}saveProg();
rebuildResults();
room.state = Object.assign({},s,{phase:'reveal',revealAt:now});
if (!funOn()){
const t = asyncTotal();
queueWrite({[`guesses/${i}/${pid}`]:Object.assign({v,t:store.TS},txt!= null?{s:txt}:{}),[`players/${pid}/total`]:t,[`players/${pid}/at`]:store.TS});
}
checkIn();
render();
}
async function checkIn(){
if (funOn() ||!pid || pid === 'pfun') return;
pullMeta();
try{const nm = await store.get(abase() + '/players/' + pid + '/name');if (nm === null && active && A &&!funOn()) removedByHost();}
catch (e){console.warn('[check-in]',e);}
}
async function pullMeta(){
if (unsub && unsub.now){try{await unsub.now();}catch (e){}}
}
let flushing = false,retryT = 0,retryMs = 2000,savingT = 0,savingPill = null;
function queueWrite(obj){Object.assign(A.pend,obj);saveProg();flushWrites();}
async function flushWrites(){
if (flushing ||!A ||!Object.keys(A.pend).length) return;
flushing = true;clearTimeout(retryT);
const session=A,author=pid,body={...A.pend};
clearTimeout(savingT);savingT = setTimeout(() =>{if(A===session&&pid===author)showSaving(true)},2500);
let ok=false;
try{
ok=await store.update(abase(),body);
if(!ok&&pid===author&&A===session&&await sdkInstead())ok=await store.update(abase(),body);
}catch(e){console.warn('Save pending',e)}
finally{flushing=false}
if(A!==session||pid!==author||!active){clearTimeout(savingT);return}
if(ok){
for(const [path,val] of Object.entries(body))if(A.pend[path]===val)delete A.pend[path];
retryMs=2000;saveProg();
if(Object.keys(A.pend).length)flushWrites();
else{clearTimeout(savingT);showSaving(false)}
}else{
saveProg();showSaving(true);
retryT=setTimeout(flushWrites,retryMs);retryMs=Math.min(30000,retryMs*2);
}
}
function showSaving(on){
if (on &&!savingPill){savingPill = document.createElement('div');savingPill.className = 'offline-pill saving';savingPill.textContent = 'Saving…';document.body.appendChild(savingPill);}
if (!on && savingPill){savingPill.remove();savingPill = null;}
}
addEventListener('online',() =>{if (A){retryMs = 2000;flushWrites();}});
function asyncNext(){
const P = prog(),s = room.state ||{},k = (typeof s.index === 'number'?s.index:-1) + 1;
if (!funOn() && (isClosed() || closingNow())) return asyncRoute();
if (asyncInterlude(k)) return;
if (k >= A.n) return asyncFinish();
P.i = k;P.shownAt = clockNow();saveProg();
if (funOn() &&!isClosed() &&!closingNow()) return asyncRoute();
if (!funOn()) queueWrite({[`players/${pid}/i`]:k,[`players/${pid}/shownAt`]:P.shownAt,[`players/${pid}/at`]:store.TS});
setItemState(k);render();
}
const breakKey = () => 'tpibFam24Q:abreak:' + code + ':' + (pid || 'new');
function asyncInterlude(k){
if (!active || A.inBreak) return true;
let seen ={};try{seen = JSON.parse(KV.get(breakKey()) || '{}') ||{};}catch (e){seen ={};}
const it = A.items[k];
const after = w => () =>{seen[w] = 1;try{KV.set(breakKey(),JSON.stringify(seen));}catch (e){}A.inBreak = false;if (active && A) asyncNext();};
const{CUTLIST,PET_AT}=programFor(A.items);
const spot=(CUTLIST[k]||[]).find(name=>!seen['clip'+name]);
if(spot&&GAME.sponsorBumper){A.inBreak=true;Bumper.solo(spot,after('clip'+spot));return true}
if(k===PET_AT){
const i=PETS.findIndex((x,j)=>!seen['pet'+j]);
if(i>=0){
A.inBreak=true;
PetShow.update({state:{pet:{k:i,at:Date.now()}},players:{[pid]:{name:'You'}}},abase(),pid,v=>{
if(v&&!funOn()&&pid&&pid!=='pfun')queueWrite({['pets/'+i+'/'+pid]:v});
after('pet'+i)();
});return true
}
}
if (it && it.call &&!seen.call && GAME.trumpCall!== false && typeof CALL_MP4 === 'string' && CALL_MP4){
A.inBreak = true;TrumpLine.solo({to:k,room,name:(room.players && room.players[pid] && room.players[pid].name) || ''},after('call'));return true;
}
return false;
}
function asyncFinish(){
const P = prog();
P.done = true;P.i = A.n;saveProg();
if (funOn() &&!isClosed() &&!closingNow()) return asyncRoute();
if (funOn()){room.state ={phase:'udone',index:-1};return render();}
const t = asyncTotal();
queueWrite({[`players/${pid}/done`]:true,[`players/${pid}/i`]:A.n,[`players/${pid}/at`]:store.TS,[`players/${pid}/total`]:t});
asyncRoute();
}
function asyncNextHTML(i,N){
const last = i >= N - 1,shut = shutLabel();
const tnote =!shut && A.items[i] && A.items[i].trumpCard && GAME.trumpCard!== false?`<p class="p-small a-tnote">The closest guess on this one gets the Trump Card. It's handed out with the results.</p>`:'';
if (shut) return `<div class="a-next">${shut.note}<button class="btn big block" type="button" data-anext>${shut.label}</button></div>`;
return `<div class="a-next">${tnote}<button class="btn big block" type="button" data-anext>${last?(funOn()?'See your score':'See how you did'):asyncSplit(room) === i + 1?`On to the encore · ${N - i - 1} more`:`Next question (${i + 2} of ${N})`}</button>${last || i > 0?'':`<p class="p-small">${A.set.secs?'Each clock starts when you tap. ':''}You can stop after any question and come back with the same link.</p>`}</div>`;
}
function shutLabel(){
if (funOn() ||!(isClosed() || closingNow())) return null;
return isClosed()?{label:'See the results',note:`<p class="a-shut">${ICON.lock}<span>The host just closed the game. Your guesses so far are in.</span></p>`}
:{label:'Continue',note:`<p class="a-shut">${ICON.lock}<span>The game has closed for guesses. Your guesses so far are in.</span></p>`};
}
function markNext(){
const shut = shutLabel(),sig = shut?shut.label:'';
if (A.marked === sig) return;
const btns = $$('#pmain [data-anext]');if (!btns.length) return;
A.marked = sig;
const i = room.state.index,last = i >= A.n - 1;
const plain = last?(funOn()?'See your score':'See how you did'):asyncSplit(room) === i + 1?`On to the encore · ${A.n - i - 1} more`:`Next question (${i + 2} of ${A.n})`;
btns.forEach(b =>{b.textContent = shut?shut.label:plain;});
const box = btns[0].closest('.a-next'),old = box && $('.a-shut',box);
if (old) old.remove();
if (shut && box){box.insertAdjacentHTML('afterbegin',shut.note);$$('.p-small',box).forEach(n => n.remove());}
}
function wireAsyncNext(root){
$$('[data-anext]',root).forEach(b =>{
b.onclick = async () =>{
if (b.disabled||!active||A.inBreak) return;b.disabled = true;
const from=screen;
if (!funOn() && unsub && unsub.now) await Promise.race([pullMeta(),new Promise(ok => setTimeout(ok,1200))]);
if(active&&A&&from===screen&&b.isConnected)asyncNext();
};
if (FINE_POINTER && document.visibilityState === 'visible' && b.closest('.a-next')){try{b.focus({preventScroll:true});}catch (e){}}
});
}
function asyncTotHTML(res,i,N){
const left = N - 1 - i;
const tail = left > 0?`<b>${left}</b> ${left === 1?'question':'questions'} to go`:funOn()?'just for fun':'all done!';
return `<div class="tot2"><b>${fmtPts(asyncTotal())}</b> ${left > 0?'so far':'total'} · ${tail}</div>`;
}
function onMeta(m){
if (!active ||!A) return;
if (!m){kicked({title:'This game has ended',text:`The host has taken game ${code} down.`});return;}
const was = A.meta ||{};
A.meta = m;room.meta = m;
const flipped = (was.status === 'closed')!== (m.status === 'closed');
if (flipped){A.live = null;A.liveMine = null;}
if (m.status!== 'closed'){A.final = null;A.mine = null;if (!(A.liveMine && openEnded())) A.headTotal = null;}
else if (!flipped && m.talliedAt!== was.talliedAt && A.final){
A.final = null;
if (!funOn() && ['aresults','await'].includes(room.state && room.state.phase)){A.screenN++;asyncRoute();return;}
}
if (flipped && m.status === 'closed') notifyClosed();
if (funOn()){
if (flipped && m.status!== 'closed' && room.state && room.state.phase === 'udone'){A.fun.on = false;saveProg();A.screenN++;asyncRoute();}
return;
}
const ph = room.state && room.state.phase;
if (!flipped && pid && A.prog.done && ((ph === 'adone' && openEnded()) || ((ph === 'aresults' || ph === 'alive') &&!isClosed() &&!openEnded()))){A.screenN++;asyncRoute();return;}
if (ph === 'reveal' && (flipped || closingNow())){A.defer = true;markNext();return;}
if (flipped || ph === 'item' && closingNow() || ['aintro','adone','aclosing','await'].includes(ph)){
if (flipped || ph === 'item' || ph === 'aintro' && closingNow()) asyncRoute();
else if (cur && cur.update) cur.update(room.players[pid] ||{});
}
}
async function loadFinal(){
const b = abase() + '/async/final';
try{
const [info,board,poll,mine,crowd,trump,petResults] = await Promise.all([store.get(b + '/info'),store.get(b + '/board'),store.get(b + '/poll'),pid?store.get(b + '/players/' + pid):Promise.resolve(null),store.get(b + '/crowd'),store.get(b + '/trump').catch(() => null),store.get(b+'/petResults').catch(()=>null)]);
if (!info){setTimeout(() =>{if (active && isClosed() &&!A.final) loadFinal();},5000);return;}
A.final ={info,petResults,board:ents(board).map(([,e]) => e).filter(e => e && e.name),poll:POLL.options.map((_,k) => (poll && poll[k]) ||{n:0,names:[]}),crowd:crowd || null,trump:trump || null};
A.mine = mine && typeof mine.rank === 'number'?mine:null;
A.headTotal = A.mine?A.mine.total:null;
if (isClosed() &&!funOn()) asyncRoute();
}catch (e){console.warn('[final]',e);setTimeout(() =>{if (active && isClosed() &&!A.final) loadFinal();},8000);}
}
let liveBusy = false;
async function loadLive(manual){
if (liveBusy ||!A ||!pid) return;
liveBusy = true;
try{
const r = await getWithin(abase(),20000);
if (!active ||!A) return;
if (!r ||!r.meta) return;
if (!r.players ||!r.players[pid] ||!r.players[pid].name) return removedByHost();
const P = A.prog,gs ={},pl = Object.assign({},r.players);
ents(r.guesses).forEach(([k,byPid]) =>{gs[k] = Object.assign({},byPid);});
for (let k = 0;k < A.n;k++) if (P.g[k] > 0){gs[k] = gs[k] ||{};gs[k][pid] ={...gs[k][pid],v:P.g[k],...(P.t?.[k]?{s:P.t[k]}:{}),t:(gs[k][pid] && gs[k][pid].t) || 0};}
pl[pid] = Object.assign({},pl[pid],{done:true,i:A.n});
if (r.async && r.async.prices) A.prices = r.async.prices;
const pets={...r.pets};
for(let j=0;j<PETS.length;j++){
const vote=A.pend['pets/'+j+'/'+pid];
if(validVote(vote))pets[j]={...pets[j],[pid]:vote};
}
const T = asyncTally(Object.assign({},r,{guesses:gs,players:pl,pets}));
const fin = T.list.filter(e => pl[e.pid] && pl[e.pid].done).map(e => Object.assign({},e));
let rk = 0,lastV = null;fin.forEach((e,k) =>{if (e.total!== lastV){rk = k + 1;lastV = e.total;}e.rank = rk;});
const me = fin.find(e => e.pid === pid),mp = T.final.players[pid];
A.live ={info:{live:true,count:fin.length,items:A.n,bonus:T.final.info.bonus,playing:T.list.length - fin.length,at:clockNow()},
board:fin.slice(0,10).map(e => Object.assign({pid:e.pid,name:e.name,total:e.total,rank:e.rank},e.icon?{icon:e.icon}:{})),poll:T.final.poll,petResults:T.final.petResults,crowd:T.final.crowd,trump:T.final.trump || null};
A.liveMine = me && mp?{rank:me.rank,total:me.total,bonus:mp.bonus,closest:mp.closest}:null;
rebuildResults();
if (openEnded() && A.prog.done &&!funOn()){A.screenN++;asyncRoute();}
}catch (e){
console.warn('[standings]',e);
if (manual) toast("Couldn't refresh the standings. Check your connection and try again.");
else if (!A.live) setTimeout(() =>{if (active && A && openEnded() &&!A.live) loadLive();},8000);
}finally{liveBusy = false;}
}
let sndBtn = null;
function setupSound(){
if (sndBtn) return;
Sfx.useKey('tpibFam24Q:psound');
const wake = () =>{if (Sfx.on &&!Sfx.ready) Sfx.unlock();};
['pointerdown','touchend','keydown'].forEach(t => addEventListener(t,wake,{capture:true,passive:true}));
sndBtn = document.createElement('button');sndBtn.type = 'button';sndBtn.className = 'p-snd';
sndBtn.addEventListener('click',e =>{e.stopPropagation();Sfx.on =!Sfx.on;Bumper.setMuted(!Sfx.on);if (Sfx.on) setTimeout(() => Sfx.pop(),60);paintSnd();});
document.body.appendChild(sndBtn);document.body.classList.add('has-snd');
paintSnd();
}
function paintSnd(){
if (!sndBtn) return;
sndBtn.innerHTML = Sfx.on?ICON.soundOn:ICON.soundOff;
sndBtn.classList.toggle('off',!Sfx.on);
sndBtn.setAttribute('aria-pressed',String(!Sfx.on));
sndBtn.setAttribute('aria-label','Mute sound');sndBtn.title = Sfx.on?'Sound on: tap to mute':'Sound off: tap to turn it on';
}
function notifyClosed(){
if (!A.notify ||!('Notification' in window) || Notification.permission!== 'granted') return;
try{new Notification('The Price Is Bright: After Dark',{body:'The results are in! Come see where you landed.',tag:'tpib-' + code});}catch (e){}
}
let sdkTried = false;
async function sdkInstead(){
if (sdkTried ||!store || store.mode!== 'rest' ||!store.stats || Date.now() - store.stats.readAt > 30000) return false;
try{await store.get(abase() + '/meta');}catch (e){return false;}
sdkTried = true;
const old = store;
try{
await initStore();
if (store.mode!== 'firebase') throw new Error('no SDK');
console.warn('[database] writes were refused over plain requests: using the Firebase SDK on this page');
if (unsub){unsub();unsub = store.on(abase() + '/meta',onMeta);}
return true;
}catch (e){console.warn('[database] SDK fallback failed',e);store = old;sdkTried = false;return false;}
}
function removedByHost(){
if (!A ||!pid || pid === 'pfun') return;
A.pend ={};clearTimeout(retryT);clearTimeout(savingT);showSaving(false);
const up ={['players/' + pid]:null};
for (let k = 0;k < A.n;k++) up[`guesses/${k}/${pid}`] = null;
store.update(abase(),up);
KV.del(progKey());
kicked({title:"You've left the game",text:'The host removed you from this game. If that was a mistake, you can join again.'});
}
let boardT = 0,boardN = 0,boardAt = 0;
async function loadBoard(){
clearTimeout(boardT);boardN++;boardAt = Date.now();
try{
const pl = await store.get(abase() + '/players');
if (!active ||!A) return;
const all = ents(pl).filter(([,p]) => p && p.name);
if (pid &&!all.some(([q]) => q === pid)) return removedByHost();
const fin = all.filter(([q,p]) => p.done || q === pid).map(([q,p]) => ({pid:q,name:p.name,total:q === pid?asyncTotal():(+p.total || 0)}));
fin.sort((a,b) => b.total - a.total || a.name.localeCompare(b.name));
let r = 0,lastV = null;fin.forEach((e,k) =>{if (e.total!== lastV){r = k + 1;lastV = e.total;}e.rank = r;});
A.board ={fin,played:all.filter(([,p]) => p.shownAt || typeof p.i === 'number').length};
if (cur && cur.board) cur.board();
}catch (e){console.warn('[board]',e);}
if (room && room.state && room.state.phase === 'adone' && boardN < 10) boardT = setTimeout(() =>{if (!document.hidden) loadBoard();},60000);
}
document.addEventListener('visibilitychange',() =>{if (!document.hidden && A && room && room.state && room.state.phase === 'adone' && Date.now() - boardAt > 300000) loadBoard();});
function scorebookPage(label,contents,cls = ''){
return contents?`<details name="anytime-scorebook" class="score-leaf ${cls}"><summary>${label}</summary><div class="score-leaf-in">${contents}</div></details>`:'';
}
function scorebook(...pages){
const body = pages.join('');
return body?`<section class="scorebook" aria-label="Scorebook">${body}</section>`:'';
}
function myShareText(){
const P = prog(),closed = isClosed() &&!!A.mine &&!funOn();
const live =!closed &&!funOn() && openEnded() && A.prog.done &&!!A.liveMine &&!!A.live;
const tiles = A.items.map((it,k) => tileFor(it,P.g[k],viewAt(k).price));
const name = (room.players[pid] ||{}).name || '';
return shareCardText({name,tiles,url:shareJoinUrl(code),closed,live,shut:isClosed() || closingNow(),fun:funOn(),
total:closed?A.mine.total:live?A.liveMine.total:asyncTotal(),place:closed?A.mine.rank:live?A.liveMine.rank:0,
of:closed && A.final?A.final.info.count:live?A.live.info.count:0});
}
async function shareText(text){
if (navigator.share &&!FINE_POINTER){
try{await navigator.share({text});return;}catch (e){if (e && e.name === 'AbortError') return;}
}
toast(await copyText(text)?'Copied. Paste it in the chat.':'Copy this: ' + text);
}
const shareBlock = title => `<div class="panel p-card a-share"><h3 class="p-h a-h3">${title}</h3><pre class="a-card" data-card></pre>
      <button class="btn block" type="button" data-share>${ICON.phone}Share my result</button><p class="p-small">No prices or item names, so it won't spoil it for anyone.</p></div>`;
function wireShare(root){
const paint = () =>{$$('[data-card]',root).forEach(n =>{n.textContent = myShareText();});};
paint();
$$('[data-share]',root).forEach(b =>{b.onclick = () => shareText(myShareText());});
return paint;
}
function recapHTML(){
const P = prog();
return `<div class="a-recap">${A.items.map((it,k) =>{
const v = viewAt(k),g = P.g[k],pts = g > 0 &&!isMovie(it)?closeness(g,v.price) * (it.double?2:1):0,bull = g > 0 &&!isMovie(it) && Math.abs(g - v.price) < 0.005;
const seen = g > 0 || P.rv[k] || k < (P.i == null?0:P.i);
if (it.map){
const r = seen?mapResultOne(it,v,pid,'',g,P.t && P.t[k]):null,sc = r && r.scores[pid];
return `<div class="ar mv"><span class="n">${k + 1}</span><span class="t">${seen?esc(itemTitle(it)):'Map question'}</span><span class="g">${seen?(sc?sc.c + '/' + r.K:'—'):''}</span><span class="pr">${seen?r.K + '/' + r.K:''}</span><span class="pt">${seen?fmtPts(sc?sc.p:0):''}</span></div>`;
}
if (isMovie(it)){
const pv = pickOf({v:g}),rp = rightPick(it),ok = pv === rp;
return `<div class="ar mv"><span class="n">${k + 1}</span><span class="t">${seen?esc(itemTitle(it)):'Trivia question'}</span>
          <span class="g">${seen?(pv?LETTERS[pv - 1] + (ok?' ✓':' ✗'):'—'):''}</span><span class="pr">${seen?LETTERS[rp - 1]:''}</span><span class="pt">${seen?fmtPts(ok?GAME.moviePoints * (it.double?2:1):0):''}</span></div>`;
}
return `<div class="ar${bull?' bull':''}"><span class="n">${k + 1}</span><span class="t">${esc(it.name)}</span>
        <span class="g">${seen?(g > 0?fmtShort(g):'—'):''}</span><span class="pr">${seen?fmtShort(v.price):''}</span><span class="pt">${seen?(bull?'🎯 ':'') + fmtPts(pts):''}</span></div>`;
}).join('')}</div>`;
}
function waitLine(){
const m = A.meta ||{};
if (closingNow()) return '<b>Closed.</b> The host will post the results soon.';
return m.closeAt?`Results drop <b>${esc(fmtDrop(m.closeAt))}</b>.`:'See where you rank the moment you finish.';
}
const resultsNote = () => openEnded()?'The poll results are with the standings when you finish.':'Results come when the game closes.';
function showAsyncJoin(err){
if (cur && cur.destroy) cur.destroy();
clearLater();screen = '';cur = null;
const savedName = KV.get('tpibFam24Q:name') || '';
let savedIcon = KV.get('tpibFam24Q:icon') || '';if (!JOIN_ICONS.includes(savedIcon)) savedIcon = '';
app.innerHTML = `<div class="p-wrap arrival-wrap station-entrance"><main class="p-join arrival-sheet entry-station">
      <div class="entry-scene"><div class="logo">${LOCKUP_BIG()}</div><div class="admission-portrait" aria-hidden="true"></div></div>
      <div class="arrival-fields entry-counter"><h1>Get on the list</h1>
      <form class="panel p-card p-stack code-known" id="ajf" novalidate>
        <div class="field jn-field"><label for="ajn">Your name</label><input id="ajn" class="input" maxlength="18" autocomplete="nickname" placeholder="First name + last initial" value="${esc(savedName)}"></div>
        ${GAME.joinIcons!== false?`<fieldset class="field entry-icons pick-open"><legend id="jil">Pick your icon</legend><div class="icon-pick" role="group" aria-labelledby="jil">${JOIN_ICONS.map(k => `<button type="button" data-icon="${k}" aria-pressed="${k === savedIcon}" aria-label="${JOIN_LABEL[k]}" title="${JOIN_LABEL[k]}">${BART.ICON[k]}</button>`).join('')}</div></fieldset>`:''}
        <p class="p-err" id="jerr" role="alert">${esc(err || '')}</p>
        <button class="btn block big" type="submit" id="jb">Get me in</button>
      </form>
    </div></main></div>`;
Effects.enter($('.p-join',app),'join');
const jn = $('#ajn');jn.focus();
const paintIcons = () =>{
$$('.icon-pick button[data-icon]',app).forEach(b =>{
const k = b.dataset.icon,who = iconTaken[k];
b.disabled =!!who;b.classList.toggle('taken',!!who);
b.setAttribute('aria-label',JOIN_LABEL[k] + (who?', taken by ' + who:''));
b.title = JOIN_LABEL[k] + (who?' · taken by ' + who:'');
if (who && savedIcon === k){
savedIcon = '';b.setAttribute('aria-pressed','false');
const er = $('#jerr');if (er) er.textContent = `${who} just took the ${JOIN_LABEL[k].toLowerCase()}. Pick another icon.`;
}
});
};
stopIconWatch();iconTaken ={};
if (GAME.joinIcons!== false) iconUnsub = store.on(abase() + '/players',pl =>{
iconTaken ={};
for (const [,p] of ents(pl)) if (p && p.name && JOIN_ICONS.includes(p.icon)) iconTaken[p.icon] = p.name;
paintIcons();
});
$$('.icon-pick button',app).forEach(b => b.addEventListener('click',() =>{
if (b.disabled) return;
savedIcon = b.dataset.icon;
$$('.icon-pick button',app).forEach(x => x.setAttribute('aria-pressed',String(x === b)));
const er = $('#jerr');if (er && /icon/.test(er.textContent)) er.textContent = '';
}));
$('#ajf').addEventListener('submit',e =>{e.preventDefault();A.joinIcon = GAME.joinIcons!== false?savedIcon:'';asyncJoin(jn.value);});
}
const cleanName = n => Array.from(String(n || '').replace(/\s+/g,' ').trim()).slice(0,18).join('').trim();
async function asyncJoin(name,fresh){
const errEl = $('#jerr'),btn = $('#jb'),label0 = btn?btn.textContent:'';if(btn?.disabled)return;
const fail = m =>{if (errEl) errEl.textContent = m;if (btn){btn.disabled = false;btn.textContent = label0;}};
name = cleanName(name);
if (!name) return fail('Add your name so we know who to cheer for.');
const icon = JOIN_ICONS.includes(A.joinIcon)?A.joinIcon:'';
if (GAME.joinIcons!== false &&!icon && JOIN_ICONS.some(k =>!iconTaken[k])) return fail('Pick an icon so everyone can spot you on the podium.');
if (btn){btn.disabled = true;btn.textContent = 'Joining…';}
try{
const players = await getWithin(abase() + '/players');
const all = ents(players).filter(([,p]) => p && p.name);
A.joinedCount = all.filter(([,p]) => p.shownAt || typeof p.i === 'number').length;
const same = all.find(([,p]) => p.name.toLowerCase() === name.toLowerCase());
if (same &&!fresh) return sameName(same,name);
if (same) return fail(`There's a ${same[1].name} in this game too. Try another initial?`);
const id = rid();
if (icon){
const other = all.find(([,p]) => p.icon === icon);
if (other){iconTaken[icon] = other[1].name;return fail(`${other[1].name} already has the ${JOIN_LABEL[icon].toLowerCase()}. Pick another icon.`);}
const here = new Set(all.map(([k]) => k));
const got = await store.claim(abase() + '/icons/' + icon,id,h =>!here.has(h.id) && store.serverNow() - (h.at || 0) > 30000);
if (!got){iconTaken[icon] = iconTaken[icon] || 'Someone';return fail(`Someone just took the ${JOIN_LABEL[icon].toLowerCase()}. Pick another icon.`);}
}
const rec ={name,joined:store.TS,at:store.TS};if (icon) rec.icon = icon;
let ok = await store.set(abase() + '/players/' + id,rec);
if (!ok && await sdkInstead()) ok = await store.set(abase() + '/players/' + id,rec);
if (!ok) return fail("Couldn't join. Check your connection and try again.");
KV.set('tpibFam24Q:name',name);KV.set('tpibFam24Q:icon',icon);
stopIconWatch();
pid = id;saveId(code,id);
A.prog = blankProg();A.pend ={};room.players ={[id]:icon?{name,icon}:{name}};
saveProg();asyncRoute();
}catch (e){console.error(e);fail(e && e.timeout?"Couldn't reach the game. Check your connection and try again.":'Something went wrong joining. Check your connection and try again.');}
}
function sameName([id,p],name){
const first = esc(p.name);
app.innerHTML = `<div class="p-wrap"><div class="p-join">
      <div class="logo">${LOCKUP_BIG()}</div>
      <div class="panel p-card p-stack a-same">
        <h2 class="p-h">There's already a ${first} in this game.</h2><p class="p-p">Is that you?</p>
        <button class="btn block big" type="button" id="asy">Yes, continue my game</button>
        <button class="btn soft block" type="button" id="asn">No, I'm a different ${first}</button>
        <form id="asf" class="p-stack" hidden novalidate>
          <div class="field"><label for="asi">Add your last initial</label><input id="asi" class="input" maxlength="2" autocomplete="off" autocapitalize="characters" placeholder="R"></div>
          <p class="p-err" id="jerr" role="alert"></p>
          <button class="btn block" type="submit" id="jb">Join</button>
        </form>
      </div></div></div>`;
$('#asy').onclick = async () =>{
const b = $('#asy');b.disabled = true;b.textContent = 'Picking up your game…';
try{const p2 = await getWithin(abase() + '/players/' + id);if(!p2?.name){showAsyncJoin('That spot is no longer available. Please join again.');return}await loadProgress(id,p2);KV.set('tpibFam24Q:name',p.name);asyncRoute();}
catch (e){console.error(e);b.disabled = false;b.textContent = 'Yes, continue my game';toast("Couldn't reach the game. Try again.");}
};
$('#asn').onclick = () =>{$('#asf').hidden = false;$('#asn').hidden = true;$('#asi').focus();};
const ini = $('#asi'),base0 = name.split(' ')[0],base = base0.charAt(0).toUpperCase() + base0.slice(1);
const joinAs = () => cleanName(base + ' ' + ini.value.trim() + '.');
ini.addEventListener('input',() =>{const v = ini.value.replace(/[^A-Za-z]/g,'').slice(0,1).toUpperCase();if (v!== ini.value) ini.value = v;$('#jb').textContent = v?'Join as ' + joinAs():'Join';});
$('#asf').addEventListener('submit',e =>{e.preventDefault();const v = ini.value.trim();if (!v){$('#jerr').textContent = 'Add an initial, like R.';return;}asyncJoin(joinAs(),true);});
}
BUILD.await = () => ({el:mk('p-stack',`<div class="panel p-card p-center" style="margin-top:8vh"><div class="p-spin">${ICON.snowflake}</div><h2 class="p-h">The results are in!</h2><p class="p-p">Counting up the board…</p></div>`)});
BUILD.aintro = (st,me) =>{
const n = A.joinedCount,secs = A.set.secs,m = A.meta ||{};
const el = mk('p-stack p-lobby a-lobby',`<div class="panel p-card p-hello"><div class="p-santa" aria-hidden="true"></div><h2 class="p-h">You're in, ${esc(me.name)}!</h2>
      <p class="p-p a-pace">All ${A.n} questions, at your own pace.</p>
      <div class="a-go"><button class="btn big block a-start" type="button" data-anext>Start question 1</button><details class="program-rules"><summary>How to play</summary>
        <dl><div><dt>3 price questions</dt><dd>Type a price and lock it in. Earn up to 1,000 points for accuracy${A.set.bonus?` and ${fmtPts(GAME.closestBonus)} for the closest guess${m.closeAt?' when the game closes':''}`:''}.</dd></div>
        ${A.items.some(x => isMovie(x) &&!x.map)?`<div><dt>${A.items.filter(x => isMovie(x) &&!x.map).length} trivia questions</dt><dd>Choose one of four answers and lock it in for ${fmtPts(GAME.moviePoints)} points if correct.</dd></div>`:''}
        ${A.items.filter(x => x.map).map(x => `<div><dt>1 map question</dt><dd>The map zooms in on each of ${x.map.states.length} numbered states: type its name, then lock them all in. Spelling doesn't count. ${fmtPts(x.map.pts || 150)} points for each one.</dd></div>`).join('')}
        <div><dt>${asyncSplit(room)?'The finales':'The finale'}</dt><dd>${asyncSplit(room)?`Question ${asyncSplit(room)}, the meeting game's last, and the encore's last are worth double.`:'The last question is worth double.'} ${secs?`Each question gives you ${secs} seconds. `:''}You can pause between questions.</dd></div></dl>
        </details><p class="p-small a-sub">${n?`${n} ${n === 1?'person has':'people have'} played so far · `:''}${waitLine()}</p></div></div>
      ${pollCard(me,'The holiday ballot',resultsNote())}`);
wirePoll(el);wireAsyncNext(el);
return{el,update(me2){syncPoll(el,me2);$('.a-sub',el).innerHTML = (n?`${n} ${n === 1?'person has':'people have'} played so far · `:'') + waitLine();}};
};
BUILD.aclosing = (st,me) =>{
const P = A.prog,n = playedCount(P);
const el = mk('p-stack',`<div class="panel p-card p-center"><div class="p-spin">${ICON.lock}</div><h2 class="p-h">Closed for guesses</h2>
      <p class="p-p">The host will post the results soon. Keep this open and they'll appear here, or come back with the same link.</p>
      ${n?`<p class="p-small" style="margin-top:12px">Your ${n === 1?'first item counts':`first ${n} items count`}: <b>${fmtPts(asyncTotal())}</b> points so far.</p>`:''}</div>
      ${scorebook(scorebookPage('Share your result',n?shareBlock('Share your result'):''),
scorebookPage('Holiday ballot',pid && me && me.name && typeof me.poll!== 'number'?pollCard(me,'The holiday ballot','Results come with the final scores.'):''))}`);
if (n) wireShare(el);
wirePoll(el);
return{el,update(me2){if (me2) syncPoll(el,me2);}};
};
BUILD.adone = (st,me) =>{
const total = asyncTotal();
const notifyOK = 'Notification' in window && FINE_POINTER && Notification.permission!== 'denied';
const el = mk('p-stack',`
      <div class="panel p-card p-center a-done"><div class="p-spin">${ICON.snowflake}</div><h2 class="p-h">You're done, ${esc(me.name)}!</h2>
        <div class="a-tot"><b>${fmtPts(total)}</b><small> points</small></div>
        <p class="p-p a-place" data-place>Counting up the board…</p></div>
      <div class="panel p-card a-wait"><p class="p-p" data-wait></p><p class="p-small">Keep this open and they'll appear here, or come back with the same link.</p>
        ${notifyOK?`<p class="p-small a-notify" data-notify></p>`:''}</div>
      ${scorebook(scorebookPage('Standings so far',`<div class="panel p-board a-board"><div class="hd"><h2>The board so far</h2><span data-n></span></div><div data-board><p class="p-small" style="margin:6px 4px">Loading…</p></div>
        <p class="p-small a-note">Just the people who've finished. Closest-guess bonuses are added when the game closes, so places can still change.</p></div>`),
scorebookPage('See my guesses',recapHTML(),'a-rcp'),scorebookPage('Share your result',shareBlock('Share your result')),
scorebookPage('Holiday ballot',typeof me.poll!== 'number'?pollCard(me,'The holiday ballot',resultsNote()):''))}`);
wirePoll(el);
const paintCard = wireShare(el);
const out ={el,closing:closingNow()};
const paintWait = () =>{out.closing = closingNow();$('[data-wait]',el).innerHTML = waitLine();};
const paintNotify = () =>{
const n = $('[data-notify]',el);if (!n) return;
if (Notification.permission === 'granted'){A.notify = true;n.innerHTML = `${ICON.bell} We'll pop up a note here when the results are in (while this tab is open).`;return;}
n.innerHTML = `<button type="button" class="linkbtn">Tell me when the results are in</button>`;
$('button',n).onclick = () =>{try{Promise.resolve(Notification.requestPermission()).then(paintNotify);}catch (e){}};
};
out.board = () =>{
const B = A.board;if (!B) return;
const e = B.fin.find(x => x.pid === pid),top = B.fin.slice(0,5),mineIn = top.some(x => x.pid === pid);
$('[data-place]',el).innerHTML = e?`<b>${ordinal(e.rank)}</b> of ${B.fin.length} who've finished so far`:'';
$('[data-n]',el).textContent = `${B.fin.length} done · ${B.played} played`;
$('[data-board]',el).innerHTML = top.map((x,k) => boardRow(x,k)).join('') + (e &&!mineIn?`<div class="br-gap">···</div>` + boardRow(e,5):'');
};
out.update = me2 =>{syncPoll(el,me2);paintWait();paintCard();};
out.mounted = () =>{
paintWait();paintNotify();out.board();
const k = 'tpibFam24Q:adone:' + code + ':' + pid;
if (!KV.get(k)){KV.set(k,'1');later(250,() =>{confetti(3800,110);buzz([30,50,30,50,90]);Sfx.fanfare();});}
};
out.destroy = () => clearTimeout(boardT);
return out;
};
BUILD.udone = (st,me) =>{
const el = mk('p-stack',`<div class="panel p-card p-center a-done"><div class="p-spin">${ICON.snowflake}</div><h2 class="p-h">All ${A.n} played!</h2>
        <div class="a-tot"><b>${fmtPts(asyncTotal())}</b><small> points</small></div><p class="p-p">Just for fun: the board's already final.</p>
        <button class="btn soft block" type="button" id="aback" style="margin-top:14px">Back to the results</button></div>
      ${scorebook(scorebookPage('See my guesses',recapHTML(),'a-rcp'),scorebookPage('Share your score',shareBlock('Share your score')))}`);
wireShare(el);
$('#aback',el).onclick = () =>{A.fun.on = false;saveProg();A.screenN++;asyncRoute();};
return{el};
};
function crowdCardHTML(crowd,live){
if (!crowd || typeof crowd!== 'object') return '';
const P = prog(),N = A.n,W = 340,H = 196,L = 4,R = 4,T = 8,B = 22,cw = (W - L - R) / N,ph = H - T - B,mid = T + ph / 2;
let span = Math.log10(2);
for (let k = 0;k < N;k++){const p = viewAt(k).price,c = crowd[k] ||{};[P.g[k],c.n > 0?+c.m:0].forEach(v =>{if (v > 0 && p > 0) span = Math.max(span,Math.abs(Math.log10(v / p)) * 1.12);});}
span = Math.min(1,span);
const yOf = (v,p) => (T + (1 - (clamp(Math.log10(v / p) / span,-1,1) + 1) / 2) * ph).toFixed(1);
const off = (v,p) => Math.abs(Math.log(v / p));
let beat = 0,comp = 0,art = '',hits = '',stars = '',mvN = 0,mvOk = 0,mapLn = '';
for (let k = 0;k < N;k++){
const p = viewAt(k).price,g = P.g[k] > 0?P.g[k]:0,c = crowd[k] ||{},cm = c.n > 0 && c.m > 0?+c.m:0;
const x0 = L + k * cw,xc = (x0 + cw / 2).toFixed(1);
if (isMovie(A.items[k])){
const mr = A.items[k].map && g > 0?mapResultOne(A.items[k],viewAt(k),pid,'',g,P.t && P.t[k]):null;
const pv = pickOf({v:g}),ok = mr?mr.ok > 0:pv > 0 && pv === rightPick(A.items[k]);
if (A.items[k].map) mapLn = `The map: you named <b>${mr?mr.scores[pid].c:0} of ${A.items[k].map.states.length}</b>`;else{mvN++;if (ok) mvOk++;}
if (k % 2) art += `<rect x="${x0.toFixed(1)}" y="${T}" width="${cw.toFixed(1)}" height="${ph}" class="cc-st"/>`;
if (pv) stars += `<path d="${XART.starPath(+xc,mid,Math.min(6.5,cw * .46),Math.min(2.8,cw * .2),5)}" class="cc-mv${ok?' ok':''}"/>`;
art += `<text x="${xc}" y="${H - 7}" class="cc-n${A.items[k].double?' dbl':''}">${k + 1}</text>`;
hits += `<rect x="${x0.toFixed(1)}" y="0" width="${cw.toFixed(1)}" height="${H}" class="cc-hit" data-k="${k}"/>`;
continue;
}
let win = false;
if (cm && c.n - (g?1:0) >= 1){comp++;if (g && off(g,p) < off(cm,p) - 1e-9){beat++;win = true;}}
if (k % 2) art += `<rect x="${x0.toFixed(1)}" y="${T}" width="${cw.toFixed(1)}" height="${ph}" class="cc-st"/>`;
if (g && cm) art += `<line x1="${xc}" x2="${xc}" y1="${yOf(g,p)}" y2="${yOf(cm,p)}" class="cc-ln${win?' win':''}"/>`;
if (cm){const y = +yOf(cm,p);art += `<path d="M${xc} ${(y - 5.5).toFixed(1)}L${(+xc + 5.5).toFixed(1)} ${y}L${xc} ${(y + 5.5).toFixed(1)}L${(+xc - 5.5).toFixed(1)} ${y}Z" class="cc-cr"/>`;}
if (g) art += `<circle cx="${xc}" cy="${yOf(g,p)}" r="4.6" class="cc-me${win?' win':''}"/>`;
art += `<text x="${xc}" y="${H - 7}" class="cc-n${A.items[k].double?' dbl':''}">${k + 1}</text>`;
hits += `<rect x="${x0.toFixed(1)}" y="0" width="${cw.toFixed(1)}" height="${H}" class="cc-hit" data-k="${k}"/>`;
}
const head = comp?`You beat the crowd on ${beat} of ${comp} ${comp === 1?'price':'prices'}`:"You're the whole crowd so far!";
return `<div class="panel p-card a-crowd"><div class="lab2">You vs. the crowd</div><h3 class="p-h a-h3">${head}</h3>
      ${mvN || mapLn?`<p class="p-small cc-mvl">${[mvN?`Trivia questions: you got <b>${mvOk} of ${mvN}</b>`:'',mapLn].filter(Boolean).join(' · ')}</p>`:''}
      <svg class="cc-svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="Your guess and the crowd's guess on each price, against the price${mvN?', and a star for each trivia question you got':''}">
        <rect x="${L}" y="${T}" width="${W - L - R}" height="${ph}" rx="6" class="cc-bg"/>${art}
        <line x1="${L}" x2="${W - R}" y1="${mid}" y2="${mid}" class="cc-mid"/>${stars}
        <text x="${L + 6}" y="${T + 13}" class="cc-lab">TOO HIGH</text><text x="${L + 6}" y="${T + ph - 6}" class="cc-lab">TOO LOW</text>
        <rect class="cc-sel" x="0" y="${T}" width="${cw.toFixed(1)}" height="${ph}" rx="3" style="display:none"/>${hits}</svg>
      <div class="cc-key"><span><i class="k-me"></i>You</span><span><i class="k-cr"></i>The crowd</span><span><i class="k-pr"></i>The price</span>${mvN?'<span><i class="k-mv"></i>Trivia you got</span>':''}</div>
      <p class="p-small cc-cap" data-cap>The crowd is the middle guess of everyone who's played${live?' so far':''}. Tap an item for the numbers.</p></div>`;
}
function wireCrowd(root,crowd){
const svg = $('.cc-svg',root);if (!svg) return;
svg.addEventListener('click',e =>{
const h = e.target.closest('[data-k]');if (!h) return;
const k = +h.dataset.k,p = viewAt(k).price,g = prog().g[k] > 0?prog().g[k]:0,c = crowd[k] ||{},cm = c.n > 0 && c.m > 0?+c.m:0;
const sel = $('.cc-sel',svg);sel.setAttribute('x',h.getAttribute('x'));sel.style.display = '';
if (isMovie(A.items[k])){
const mit = A.items[k],pv = pickOf({v:g}),mr = mit.map && g > 0?mapResultOne(mit,viewAt(k),pid,'',g,prog().t && prog().t[k]):null,ok = mr?mr.ok > 0:pv === rightPick(mit);
$('[data-cap]',root).innerHTML = `<b>${k + 1}. ${esc(itemTitle(mit))}</b><br>You <b class="c-me">${mit.map?(mr?'named ' + mr.scores[pid].c + ' of ' + mr.K:'no answer'):pv?(ok?'got it':'picked ' + esc(mit.choices[pv - 1])):'no answer'}</b>${c.n > 0?` · <b class="c-cr">${Math.round((+c.ok || 0) / c.n * 100)}%</b> of players ${mit.map?'named all ' + mit.map.states.length:'got it'}`:''}`;
return;
}
$('[data-cap]',root).innerHTML = `<b>${k + 1}. ${esc(A.items[k].name)}</b><br>You <b class="c-me">${g?esc(fmtShort(g)):'no guess'}</b> · Crowd <b class="c-cr">${cm?esc(fmtShort(cm)):'—'}</b> · Price <b class="c-pr">${esc(fmtShort(p))}</b>`;
});
}
BUILD.alive = () => ({el:mk('p-stack',`<div class="panel p-card p-center" style="margin-top:8vh"><div class="p-spin">${ICON.snowflake}</div><h2 class="p-h">You're done!</h2><p class="p-p">Counting up the standings…</p></div>`)});
BUILD.aresults = (st,me) =>{
const live =!isClosed();
const F = live?A.live:A.final,I = F.info ||{},count = I.count || F.board.length,mine = live?A.liveMine:A.mine,P = A.prog;
const seenKey = 'tpibFam24Q:aseen' + (live?'live:':':') + code + ':' + (pid || 'new'),fresh = A.replay ||!KV.get(seenKey);
A.replay = false;
const me2 = Object.assign({},me,{poll:typeof me.poll === 'number'?me.poll:-1});
const meE = mine?{pid,name:me.name,total:mine.total,rank:mine.rank,icon:iconOf(me)}:null;
const sub = live?`${count} finished${I.playing?` · ${I.playing} still playing`:''}`:`${count} ${count === 1?'player':'players'} · ${A.n} questions`;
const pod = podiumScreen({at:fresh?clockNow() + 2400:0},me2,F.board,live?'Standings so far':'Final results',sub,false,{me:meE,of:count,live,sfx:true});
const played = playedCount(P),partial =!live &&!!pid && mine &&!P.done;
const cl = mine?ents(mine.closest).map(([,k]) => +k):[];
const FOLD = cl.length > 8?7:cl.length;
const bonusHTML =!mine || I.bonus === false?'':`<div class="panel p-card a-bonus"><div class="lab2">Closest-guess bonuses${live?' so far':''}</div>${cl.length
?`<h3 class="p-h a-h3">Closest guess on ${cl.length === 1?'1 item':cl.length + ' items'}: +${fmtPts(mine.bonus)}</h3><ul class="a-bl">${cl.map((k,j) => `<li${j >= FOLD?' hidden':''}>${esc(A.items[k]?A.items[k].name:'Item ' + (k + 1))}${A.items[k] && A.items[k].double?' <span class="flag dbl">2×</span>':''}</li>`).join('')}${FOLD < cl.length?`<li class="more"><button type="button" class="linkbtn" data-blmore>+${cl.length - FOLD} more</button></li>`:''}</ul>${live?'<p class="p-small" style="margin:10px 0 0">Someone who plays later could still get closer.</p>':''}`
:`<p class="p-p" style="margin-top:6px">${live?'No closest guesses so far. Someone always got there first!':'No closest guesses this time. Someone always got there first!'}</p>`}</div>`;
const votes = F.poll || [],vt = votes.reduce((s,v) => s + (v.n || 0),0),vmax = Math.max(1,...votes.map(v => v.n || 0));
const pollHTML = `<div class="panel p-card p-poll a-poll"><div class="lab2">Poll results${live?' so far':''}</div><h2 class="p-h" style="margin-top:8px;font-size:24px">${esc(POLL.question)}</h2>
      <p class="p-small" style="margin:0">${vt?`${vt} ${vt === 1?'person':'people'} answered`:'Nobody answered the poll this time'}</p>${POLL.options.map((o,k) => ({o,k,v:votes[k] ||{n:0,names:[]}})).sort((a,b) => (b.v.n || 0) - (a.v.n || 0) || a.k - b.k).map(({o,k,v}) =>{
const n = v.n || 0,top = vt && n === vmax;
return `<div class="prw on${top?' top':''}"><div class="lb"><span>${esc(o)}${top?'<span class="tp">Top pick</span>':''}${me.poll === k?'<span class="yp">Your pick</span>':''}</span><span class="n">${n}<small>${vt?Math.round(n / vt * 100):0}%</small></span></div>
          <div class="trk"><i style="width:${(n / vmax * 100).toFixed(1)}%"></i></div>${n?`<div class="nms">${esc(ents(v.names).map(([,x]) => x).join(', '))}${n > ents(v.names).length?` and ${n - ents(v.names).length} more`:''}</div>`:''}</div>`;
}).join('')}</div>`;
const el = mk('p-stack','');
if (partial) el.appendChild(mk('panel p-card a-partial',`<p class="p-p">The game closed while you were playing: your ${played === 1?'first item':`first ${played} items`} counted.</p>${played < A.n?`<button class="btn soft block" type="button" data-fun style="margin-top:12px">Finish the rest for fun</button>`:''}`));
if (!mine &&!live) el.appendChild(mk('panel p-card a-partial',`<h2 class="p-h" style="font-size:24px">${pid && me.name?'The game closed before you got to play.':'This game has closed.'}</h2><p class="p-p">Here's how it went.</p><button class="btn block" type="button" data-fun style="margin-top:14px">Play it just for fun</button><p class="p-small" style="margin:8px 0 0">Your score won't go on the board.</p>`));
el.appendChild(pod.el);
const tw = trumpHolders(F.trump);
if (tw.length){
const mineT =!!pid && tw.some(h => h.pid === pid),names = tw.map(h => esc(h.name)).join(' &amp; ');
el.insertAdjacentHTML('beforeend',`<div class="panel p-card a-trump"><div class="lab2">The Trump Card${live?' so far':''}</div>
        <h3 class="p-h a-h3">${mineT?(tw.length > 1?'You share the Trump Card!':'You hold the Trump Card!'):names + (tw.length > 1?' share':' holds') + ' the Trump Card'}</h3>
        <p class="p-small">Closest guess on the Mugshot Edition bundle (${fmtMoney(tw[0].price)}).${live?' It can change hands until everyone has played.':''}</p>
        <div class="tcd-static">${trumpCardHTML(tw)}</div></div>`);
}
if (live) el.insertAdjacentHTML('beforeend',`<div class="panel p-card a-live"><p class="p-p">The game's still open, so places can change as more people finish.</p>
      <button class="btn soft block" type="button" data-refresh>Refresh the standings</button><p class="p-small">Counted ${esc(fmtClock(I.at || clockNow()))}</p></div>`);
if (I.corrected) el.insertAdjacentHTML('beforeend',`<p class="p-small a-corr">A price was corrected after the game closed, and the board was counted again with the right one.</p>`);
const crowd = pid && played?crowdCardHTML(F.crowd,live):'';
const ballot = live && typeof me.poll!== 'number'?pollCard(me,'The holiday ballot','Your answer joins the poll results next time you refresh.'):'';
el.insertAdjacentHTML('beforeend',scorebook(
scorebookPage('See my guesses',pid && played?recapHTML():'','a-rcp'),
scorebookPage('Closest-guess bonuses',bonusHTML),
scorebookPage('You vs. the crowd',crowd,'score-crowd'),
scorebookPage('Holiday ballot',ballot + (vt?pollHTML:'')),scorebookPage('Nickname awards',petSummary(F.petResults)),
scorebookPage('Share your result',mine?shareBlock('Share your result'):'')
) + `<button type="button" class="score-replay" data-replay>Replay the podium</button>`);
if (mine) wireShare(el);
wirePoll(el);wireCrowd(el,F.crowd ||{});
$$('[data-fun]',el).forEach(b =>{b.onclick = () => startFun();});
$$('[data-blmore]',el).forEach(b =>{b.onclick = () =>{$$('.a-bl li[hidden]',el).forEach(li =>{li.hidden = false;});b.closest('li').remove();};});
$('[data-replay]',el).onclick = () =>{A.replay = true;A.screenN++;asyncRoute();};
$$('[data-refresh]',el).forEach(b =>{b.onclick = async () =>{b.disabled = true;b.textContent = 'Counting…';await loadLive(true);if (b.isConnected){b.disabled = false;b.textContent = 'Refresh the standings';}};});
return{
el,update(me3){syncPoll(el,me3);},
mounted(){
KV.set(seenKey,'1');
if (fresh){
const fb = mk('fin-banner p-fbanner',live?`<div class="fb"><div class="t1">You're done!</div><div class="t2">Here's the board so far</div></div>`
:`<div class="fb"><div class="t1">The results are in</div><div class="t2">${count} ${count === 1?'player':'players'}</div></div>`);
document.body.appendChild(fb);later(2800,() => fb.remove());
later(260,() =>{Glow.burst({big:true,sound:true});Sfx.sting();});
}
pod.mounted();
},
destroy(){$$('.p-fbanner').forEach(n => n.remove());}
};
};
function adoptFun(){
const F = A.carry && pid?A.carry:A.fun;A.fun = null;A.carry = null;
if (!F) return;
if (!pid || pid === 'pfun'){
pid = null;room.players ={};A.prog = blankProg();A.carry = Object.assign({},F,{shownAt:0});
if (Object.values(F.g ||{}).some(v => v > 0)) setTimeout(() => toast('The host reopened the game! Join, and the guesses you just made will count.'),600);
return;
}
const P = A.prog,up ={},g = F.g ||{},lk = F.lk ||{},rv = F.rv ||{};
let got = 0;
for (let k = 0;k < A.n;k++){
if (P.g[k] > 0 || P.rv[k]) continue;
if (g[k] > 0){P.g[k] = g[k];P.lk[k] = lk[k] || clockNow();const tx = F.t && F.t[k]!= null?F.t[k]:null;if (tx!= null){P.t = P.t ||{};P.t[k] = tx;}up[`guesses/${k}/${pid}`] = Object.assign({v:g[k],t:store.TS},tx!= null?{s:tx}:{});got++;}
else if (rv[k]) P.rv[k] = rv[k];
}
const fi = F.done?A.n:F.i == null?-1:F.i,pi = P.done?A.n:P.i == null?-1:P.i;
if (fi > pi){if (fi >= A.n){P.done = true;P.i = A.n;}else{P.i = fi;P.shownAt = F.shownAt || clockNow();}}
rebuildResults();
Object.assign(up,{[`players/${pid}/i`]:P.i == null?0:P.i,[`players/${pid}/total`]:asyncTotal(),[`players/${pid}/at`]:store.TS});
if (P.shownAt) up[`players/${pid}/shownAt`] = P.shownAt;
if (P.done) up[`players/${pid}/done`] = true;
A.headTotal = null;queueWrite(up);
if (got) setTimeout(() => toast(`The host reopened the game, so your ${got === 1?'just-for-fun guess counts':`${got} just-for-fun guesses count`} now.`),600);
}
function startFun(){
const P = A.prog,me = room.players[pid];
if (!pid ||!me){pid = pid || 'pfun';room.players ={[pid]:{name:KV.get('tpibFam24Q:name') || ''}};}
const from = pid!== 'pfun' && P.i!= null?Math.min(P.i,A.n - 1):0;
A.fun = null;rebuildResults();
const plus = A.mine && pid!== 'pfun'?Math.max(0,A.mine.total - asyncTotal()):0;
A.fun = Object.assign(pid!== 'pfun'?JSON.parse(JSON.stringify(P)):blankProg(),{on:true,done:false,plus});
A.fun.i = from;A.fun.shownAt = clockNow();
A.headTotal = null;saveProg();A.screenN++;
asyncRoute();
}
}
async function boot(){
const role = (URLP.get('role') || '').toLowerCase();
const code = (URLP.get('room') || '').toUpperCase().replace(/[^A-Z]/g,'').slice(0,4);
Effects.init(role);
if (!role &&!code){LandingApp();return;}
const player =!['host','display','screen'].includes(role);
let restSaid;
const live=URLP.get('live')==='1';
if(player&&code&&firebaseConfigured()&&!live){
const rest=createRestStore();
const probe=window.__roomProbe || rest.get(roomPath(code)+'/meta').then(v=>({v}),()=>undefined);
restSaid=await Promise.race([probe,new Promise(resolve=>setTimeout(resolve,2700))]);
const meta=restSaid?.v;
if(meta?.mode==='async'){store=rest;watchConnection();PlayerApp(code,meta);return}
}
const cannotConnect=e=>{
$('#app').innerHTML=`<div class="p-wrap"><div class="panel p-card p-center" style="margin-top:14vh"><h2 class="p-h">Can’t connect</h2><p class="p-p">Check your connection and try again.</p><button class="btn block" style="margin-top:16px" onclick="location.reload()">Try again</button></div></div>`;
console.warn(e);return false
};
const idKey='tpibFam24Q:pid:'+code;
if(player&&firebaseConfigured()&&GAME.joinIcons===false&&(!code||live||restSaid)&&
(!code||!(KV.get(idKey,true)||KV.get(idKey)))){
const ready=initStore().then(()=>{watchConnection();return true}).catch(cannotConnect);
PlayerApp(code,null,ready);
return;
}
try{await Promise.all([initStore(),player?Promise.resolve():loadScript(role==='host'?HOST_SCRIPT:DISPLAY_SCRIPT,15000)])}
catch(e){cannotConnect(e);return}
if (store.mode === 'demo'){
const r = document.createElement('div');r.className = 'demo-ribbon';
r.textContent = 'Rehearsal • Same browser only. Serve index.html for phone play.';
document.body.appendChild(r);
}
watchConnection();
if (role === 'host') HostApp(code);
else if (role === 'display' || role === 'screen') DisplayApp(code,URLP.get('key') || '');
else{
let meta = null;
if (code && (store.mode === 'demo' || (!live &&!restSaid))){try{meta = await getWithin(roomPath(code) + '/meta',5000);}catch (e){}}
PlayerApp(code,meta && meta.mode === 'async'?meta:null);
}
}
;
var FAMILY_STILLS={"701":"show/cue-701-bf258f71a3.webp","10":"show/photo-10-6130a4fb94.webp","11":"show/photo-11-f4890f2482.webp","65":"show/photo-65-8ea787734a.webp","42":"show/photo-42-3350ddabe1.webp","44":"show/photo-44-69cbd7245d.webp","27":"show/photo-27-d750b3501f.webp","67":"show/photo-67-9cb57e5c41.webp","23":"show/photo-23-c5bbf20bfa.webp","707":"show/cue-707-cc986e5c81.webp","51":"show/photo-51-75874969e5.webp","24":"show/photo-24-142d880ec4.webp","40":"show/photo-40-42efe9ff1a.webp","710":"show/cue-710-90d58b8519.webp","20":"show/photo-20-fc746d40e2.webp","14":"show/photo-14-ecd79de8c1.webp","712":"show/cue-712-e5e2ff0798.webp","22":"show/photo-22-45bfca9561.webp","6":"show/photo-6-1a6bc43420.webp","714":"show/cue-714-5b8871d9c0.webp","26":"show/photo-26-0a4e8cb24d.webp","25":"show/photo-25-bd8e1311af.webp","716":"show/cue-716-48b26c914e.webp","17":"show/photo-17-e6e369ac3d.webp","3":"show/photo-3-b44df4b807.webp","4":"show/photo-4-d0f5370ba3.webp","53":"show/photo-53-48c7b6b1b4.webp","719":"show/cue-719-c208e936e2.webp","52":"show/photo-52-e968f96824.webp","720":"show/cue-720-d56aa364b5.webp","721":"show/cue-721-9d060647f5.webp","66":"show/photo-66-1ce5fe5945.webp"};
if(Math.min(innerWidth,innerHeight)<=820&&!/^(screen|display)$/i.test(URLP.get("role")||""))Object.assign(FAMILY_STILLS,{"27":"show/small-27-07f33f9290.webp","67":"show/small-67-ceb13f75e9.webp","23":"show/small-23-133000049c.webp","24":"show/small-24-836d9874c6.webp","40":"show/small-40-7fb3a0a2b3.webp","26":"show/small-26-ea7b843a33.webp","25":"show/small-25-5b148f97a8.webp","17":"show/small-17-b55cb4b480.webp","3":"show/small-3-9d4c63a104.webp","4":"show/small-4-4dd060f97e.webp","53":"show/small-53-7d6aff1419.webp","52":"show/small-52-0748c5ee38.webp"});
var PHOTO_REELS=Object.fromEntries(Object.entries({"701":[701],"702":[10,11],"703":[65,42,44],"704":[27],"706":[67,23],"707":[707,51],"708":[24],"709":[40],"710":[710],"711":[20,14],"712":[712],"713":[22,6],"714":[714],"715":[26,25],"716":[716],"717":[17,3,4],"718":[53],"719":[719,52],"720":[720],"721":[721,66]}).map(([id,ids])=>[id,ids.map(i=>FAMILY_STILLS[i])]));
function autoCue(id,top,title,sub,foot,accent){
const canvas=document.createElement('canvas');canvas.width=1200;canvas.height=840;
const c=canvas.getContext('2d');if(!c)return;
const g=c.createLinearGradient(0,0,1200,840);g.addColorStop(0,'#39173c');g.addColorStop(1,'#0e0921');
c.fillStyle=g;c.fillRect(0,0,1200,840);
c.strokeStyle=accent;c.lineWidth=5;c.shadowColor=accent;c.shadowBlur=16;
c.strokeRect(35,35,1130,770);c.shadowBlur=0;
c.textAlign='center';
function line(txt,y,font,color){c.font=font;c.fillStyle=color;c.fillText(txt,600,y,1040)}
line('✦     '+top+'     ✦',151,'bold 41px Helvetica, Arial',accent);
for(let i=0;i<2;i++){c.fillStyle=accent;c.fillRect(111,211+i*431,978,3)}
if(id===722){
for(let i=0;i<=44;i++){let t=Math.PI*(1+i/44);c.strokeStyle=i>37?'#ff5875':accent;c.lineWidth=i%4===0?9:4;c.beginPath();c.moveTo(600+315*Math.cos(t),590+312*Math.sin(t));c.lineTo(600+280*Math.cos(t),590+280*Math.sin(t));c.stroke()}
}
line(title,465,id===722?'bold 90px Menlo, monospace':'italic bold 136px Georgia, serif','#fff4d6');
line(sub,568,'bold 48px Helvetica, Arial',accent);
line(foot,743,'bold 38px Helvetica, Arial','#fff9ee');
PHOTO_REELS[id]=[canvas.toDataURL('image/png')];
}
Object.defineProperty(PHOTO_REELS,722,{configurable:true,enumerable:true,get(){delete PHOTO_REELS[722];autoCue(722,'MOM’S DASHBOARD','2:19 PM','ALL CLEAR','“I spoke too soon”  •  How much later?','#65f9d9');return PHOTO_REELS[722];}});
Object.defineProperty(PHOTO_REELS,723,{configurable:true,enumerable:true,get(){delete PHOTO_REELS[723];autoCue(723,'SHOWROOM  /  2014','Lexus ES 350','V6   •   BASE MODEL','ORIGINAL MSRP      $ ?','#ffc96d');return PHOTO_REELS[723];}});
Object.defineProperty(PHOTO_REELS,724,{configurable:true,enumerable:true,get(){delete PHOTO_REELS[724];autoCue(724,'CERTIFIED MAIL','Tow Yard','ACURA   /   STORAGE NOTICE','DAILY RATE      $ ?','#ff86bc');return PHOTO_REELS[724];}});
if(typeof reelsArrived==='function')reelsArrived();
;
var CALL_AVATAR="show/caller-321a1b898c.webp";
var CALL_MP4="show/call-7e7dd6bebe.mp4";
if (typeof TrumpLine === "object") TrumpLine.ready();
;
var FAMILY_SKY="show/sky-0c0cbb7247.webp";
var FAMILY_VIDEO={"mirror":"show/mirror-110f54ad2e.mp4","a":"show/christmas-a-661f1b7100.mp4","b":"show/christmas-b-839246b72c.mp4","c":"show/christmas-c-bdfd9345d9.mp4","d":"show/christmas-d-7660be5bd9.mp4","e":"show/christmas-e-a362c31327.mp4","franklin":"show/franklin-8aea1b8c3b.mp4"};
var ITEM_PHOTOS ={
};
if (typeof photosArrived === "function") photosArrived();
;window.__familyStart=()=>boot().catch(window.__gameError);
window.__stylesReady.then(window.__familyStart,window.__gameError);