/* Websmith open beacon: one ping after ~3s visible. Opt out: ?nt=1 (this view) or ?owner=1 (this browser, undo ?owner=0). Internal: ?src=hub (Websmith Hub links) or ?internal=1 flags this browser (localStorage ws_internal=1, undo ?internal=0); the ping is sent with i=1 and stored as an owner open, never counted or alerted. */
(function(){try{
var E='https://websmith-ai-receptionist.vercel.app/api/t';
var q=new URLSearchParams(location.search),S=window.localStorage,o=false;
try{if(q.get('owner')==='1')S.setItem('ws_owner','1');if(q.get('owner')==='0')S.removeItem('ws_owner');o=S.getItem('ws_owner')==='1';}catch(e){}
var I=false;try{if(q.get('src')==='hub'||q.get('internal')==='1')S.setItem('ws_internal','1');if(q.get('internal')==='0')S.removeItem('ws_internal');I=S.getItem('ws_internal')==='1'||q.get('src')==='hub';}catch(e){I=q.get('src')==='hub';}
if(o||q.get('nt')==='1'||navigator.webdriver||!navigator.sendBeacon)return;
var seg=location.pathname.split('/').filter(Boolean);if(seg.length&&/^\d{4}-\d{2}(-\d+)?$/.test(seg[0]))seg=seg.slice(1);var demo=seg[0]==='demo',lead=demo?(q.get('r')||''):(seg[0]||'');
if(!demo&&(!lead||/\.(html?)$/.test(lead)))return;
var vis=0,t0=null,sent=false,iv=null;
function tick(){if(t0!==null){vis+=Date.now()-t0;t0=Date.now();}if(!sent&&vis>=3000){sent=true;clearInterval(iv);
var b={l:lead,k:demo?'demo':'preview',s:demo?(seg[1]||''):'',p:location.pathname,r:document.referrer||'',t:(document.title||'').slice(0,120),d:vis,w:screen.width};if(I)b.i=1;
navigator.sendBeacon(E,new Blob([JSON.stringify(b)],{type:'text/plain'}));}}
function v(){if(document.visibilityState==='visible'){if(t0===null)t0=Date.now();}else{tick();t0=null;}}
document.addEventListener('visibilitychange',v);v();iv=setInterval(tick,500);
}catch(e){}})();
