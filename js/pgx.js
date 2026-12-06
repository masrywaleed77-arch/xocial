
/* ===== Pages & Groups — Xocial v56 (معاينة) ===== */
window.XPages=(function(){
const UC={};
const D={pages:{},pgm:{},groups:{},gm:{},gp:{},gcm:{},grx:{},loaded:false};
const cur={pg:null,gr:null,ptab:'discover',gtab:'discover',pq:'',gq:''};
const CATS=['عام','متجر','مطعم','تعليم','صحة','رياضة','تصميم','تقنية','مجتمع','ترفيه'];
function norm(s){return String(s||'').replace(/[\u064B-\u065F\u0670\u06D6-\u06ED]/g,'').replace(/[أإآٱ]/g,'ا').replace(/ى/g,'ي').replace(/ة/g,'ه').replace(/\s+/g,' ').trim().toLowerCase()}
let PFILE=null;

/* ---------- أدوات ---------- */
function murl(id){if(!id)return '';if(UC[id])return UC[id];
 sb.storage.from('media').createSignedUrl(id,3600).then(r=>{if(!r.error&&r.data&&r.data.signedUrl){UC[id]=r.data.signedUrl;rerender()}}).catch(()=>{});return ''}
function putDoc(col,id,data){return sb.from('docs').upsert({col:col,id:id,uid:me.id,ts:data.ts||Date.now(),data:data})}
async function rpcCall(name,args){if(DEMO)return{error:null};const r=await sb.rpc(name,args);if(r&&r.error)toast('مش مسموح');return r||{error:null}}
function delDoc(col,id){return sb.from('docs').delete().eq('col',col).eq('id',id)}
function pname(uid){if(uid===me.id)return me.name||'أنا';try{if(typeof N!=='undefined'&&N[uid]&&N[uid].name)return N[uid].name}catch(e){}return 'مستخدم'}
function pcolor(s){let h=0;for(let i=0;i<s.length;i++)h=(h*31+s.charCodeAt(i))>>>0;return ['#6a4cff','#e91e63','#2d88ff','#00a884','#ff9800','#8b5cf6'][h%6]}
function avHtml(name,av,cls){const u=murl(av);if(u)return '<img class="'+cls+'" src="'+u+'" alt="">';
 return '<span class="'+cls+' pgx-avl" style="background:'+pcolor(name||'؟')+'">'+esc(ini(name))+'</span>'}
function ini(n){var t=String(n==null?'':n);for(var i=0;i<t.length;i++){var c=t.charAt(i);if(/[A-Za-z\u0621-\u064A\u066E-\u06D3]/.test(c))return c}return '•'}
function ago(ts){const d=Date.now()-(ts||0);if(d<6e4)return 'الآن';if(d<36e5)return Math.floor(d/6e4)+' د';if(d<864e5)return Math.floor(d/36e5)+' س';return Math.floor(d/864e5)+' يوم'}
const VMAX=50*1024*1024;let UPERR='';
function mb(n){return (n/1048576).toFixed(1).replace(/\.0$/,'')}
async function upMedia(f){const ext=((f.type||'').split('/')[1]||'jpg').replace(/[^a-z0-9]/gi,'').slice(0,5)||'jpg';
 const path=me.id+'/'+rid()+'.'+ext;UPERR='';
 let r;try{r=await sb.storage.from('media').upload(path,f,{contentType:f.type})}catch(e){r={error:e}}
 if(r&&r.error){const t=((r.error.message||'')+' '+(r.error.statusCode||r.error.status||'')).toLowerCase();UPERR=/exceed|maximum|too large|413/.test(t)?'size':(/mime|type|unsupported/.test(t)?'type':'other');return null}
 return {id:path,k:(f.type||'').startsWith('video')?'v':'i'}}
function snd2(x){try{if(typeof snd==='function')snd(x)}catch(e){}}

/* ---------- تحميل ---------- */
async function loadAll(){
 const map={pg:'pages',pgm:'pgm',gr:'groups',gm:'gm',gp:'gp',gcm:'gcm',grx:'grx'};
 await Promise.all(Object.keys(map).map(async function(c){
  try{const r=await sb.from('docs').select('id,data').eq('col',c).order('ts',{ascending:false}).limit(500);const o={};(r.data||[]).forEach(x=>o[x.id]=x.data);D[map[c]]=o;}catch(e){if(!D[map[c]])D[map[c]]={}}
 }));
 const uids=new Set();
 Object.values(D.pages).forEach(p=>uids.add(p.uid));
 Object.values(D.pgm).forEach(m=>uids.add(m.uid));
 Object.values(D.groups).forEach(g=>uids.add(g.uid));
 Object.values(D.gm).forEach(m=>uids.add(m.uid));
 Object.values(D.gp).forEach(p=>uids.add(p.uid));
 Object.values(D.gcm).forEach(c=>uids.add(c.uid));
 try{if(typeof need==='function')await need([...uids])}catch(e){}
 D.loaded=true;
 if(DEMO){await seed();try{D.pages.pg1.cv='democv1';D.pages.pg2.cv='democv2'}catch(e){}}
if(DEMO){['u:00000000-0000-4000-8000-0000000000a1','u:00000000-0000-4000-8000-0000000000b2','p:pg1','pl:fk100113','pl:osmn570069165'].forEach(function(k){VFY.add(k)})}else{vfyLoad()}
if(DEMO){ISADM=true;window.__IS_ADMIN=true;VREQ['vd1']={id:'vd1',target:'u:00000000-0000-4000-8000-0000000000c3',kind:'u',uid:'00000000-0000-4000-8000-0000000000c3',st:'pending',ts:Date.now()-36e5};VREQ['vd2']={id:'vd2',target:'p:pg2',kind:'p',uid:me.id,st:'pending',ts:Date.now()-72e5};VREQ['vd3']={id:'vd3',target:'pl:fk173',kind:'pl',uid:'00000000-0000-4000-8000-0000000000a1',st:'pending',ts:Date.now()-108e5};VREQ['vd4']={id:'vd4',target:'u:00000000-0000-4000-8000-0000000000a1',kind:'u',uid:'00000000-0000-4000-8000-0000000000a1',st:'approved',ts:Date.now()-864e5*2,by:me.id,tsx:Date.now()-864e5*2+36e5};vreqMenuSync()}else{vreqLoad()}
}
async function seed(){
 if(Object.keys(D.pages).length||Object.keys(D.groups).length)return;
 const now=Date.now(),H=36e5;
 UC['democv1']='data:image/svg+xml;base64,PHN2ZyB4bWxucz0naHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmcnIHdpZHRoPScxMjAwJyBoZWlnaHQ9JzQwMCc+PGRlZnM+PGxpbmVhckdyYWRpZW50IGlkPSdnJyB4MT0nMCcgeTE9JzAnIHgyPScxJyB5Mj0nMSc+PHN0b3Agb2Zmc2V0PScwJyBzdG9wLWNvbG9yPScjMGVhNWE0Jy8+PHN0b3Agb2Zmc2V0PScxJyBzdG9wLWNvbG9yPScjNmQyOGQ5Jy8+PC9saW5lYXJHcmFkaWVudD48L2RlZnM+PHJlY3Qgd2lkdGg9JzEyMDAnIGhlaWdodD0nNDAwJyBmaWxsPSd1cmwoI2cpJy8+PGNpcmNsZSBjeD0nOTgwJyBjeT0nNzAnIHI9JzE1MCcgZmlsbD0ncmdiYSgyNTUsMjU1LDI1NSwuMDgpJy8+PGNpcmNsZSBjeD0nMjIwJyBjeT0nMzQwJyByPScxMTAnIGZpbGw9J3JnYmEoMjU1LDI1NSwyNTUsLjA2KScvPjwvc3ZnPg==';UC['democv2']='data:image/svg+xml;base64,PHN2ZyB4bWxucz0naHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmcnIHdpZHRoPScxMjAwJyBoZWlnaHQ9JzQwMCc+PGRlZnM+PGxpbmVhckdyYWRpZW50IGlkPSdnJyB4MT0nMCcgeTE9JzAnIHgyPScxJyB5Mj0nMSc+PHN0b3Agb2Zmc2V0PScwJyBzdG9wLWNvbG9yPScjZjU5ZTBiJy8+PHN0b3Agb2Zmc2V0PScxJyBzdG9wLWNvbG9yPScjZWY0NDQ0Jy8+PC9saW5lYXJHcmFkaWVudD48L2RlZnM+PHJlY3Qgd2lkdGg9JzEyMDAnIGhlaWdodD0nNDAwJyBmaWxsPSd1cmwoI2cpJy8+PGNpcmNsZSBjeD0nOTgwJyBjeT0nNzAnIHI9JzE1MCcgZmlsbD0ncmdiYSgyNTUsMjU1LDI1NSwuMDgpJy8+PGNpcmNsZSBjeD0nMjIwJyBjeT0nMzQwJyByPScxMTAnIGZpbGw9J3JnYmEoMjU1LDI1NSwyNTUsLjA2KScvPjwvc3ZnPg==';UC['demoimg1']='data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI4MDAiIGhlaWdodD0iNTAwIj48ZGVmcz48bGluZWFyR3JhZGllbnQgaWQ9ImciIHgxPSIwIiB5MT0iMCIgeDI9IjEiIHkyPSIxIj48c3RvcCBvZmZzZXQ9IjAiIHN0b3AtY29sb3I9IiMyNTYzZWIiLz48c3RvcCBvZmZzZXQ9IjEiIHN0b3AtY29sb3I9IiM4YjVjZjYiLz48L2xpbmVhckdyYWRpZW50PjwvZGVmcz48cmVjdCB3aWR0aD0iODAwIiBoZWlnaHQ9IjUwMCIgZmlsbD0idXJsKCNnKSIvPjx0ZXh0IHg9IjQwMCIgeT0iMjMwIiBmaWxsPSIjZmZmIiBmb250LXNpemU9IjQyIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmb250LWZhbWlseT0ic2Fucy1zZXJpZiI+2LXZiNix2Kkg2KrYrNix2YrYqNmK2Kk8L3RleHQ+PHRleHQgeD0iNDAwIiB5PSIyOTAiIGZpbGw9IiNkYmVhZmUiIGZvbnQtc2l6ZT0iMjQiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGZvbnQtZmFtaWx5PSJzYW5zLXNlcmlmIj7Yp9i22LrYtyDYudmE2YrZh9inINiq2YPYqNixPC90ZXh0Pjwvc3ZnPg==';
 const a='00000000-0000-4000-8000-0000000000a1',b='00000000-0000-4000-8000-0000000000b2';
 const rows=[
  ['pg','pg1',{uid:a,name:'مطبخ سارة',desc:'وصفات بيتي سهلة وسريعة كل يوم 🍲',cat:'مطعم',ts:now-40*H}],
  ['pg','pg2',{uid:me.id,name:'صفحتي التجريبية',desc:'أول صفحة أعملها على Xocial',cat:'عام',ts:now-20*H}],
  ['pgm','pg1_'+kk(me.id),{pg:'pg1',uid:me.id,role:'follower',st:'ok',ts:now-10*H}],
  ['pgm','pg1_'+kk(b),{pg:'pg1',uid:b,role:'follower',st:'ok',ts:now-9*H}],
  ['pgm','pg2_'+kk(b),{pg:'pg2',uid:b,role:'follower',st:'ok',ts:now-8*H}],
  ['posts','pp1',{uid:a,pg:'pg1',x:'وصفة النهارده: مكرونة بالصلصة والفراخ في ٢٠ دقيقة 🍝',ts:now-8*H}],
  ['posts','pp2',{uid:a,pg:'pg1',x:'طريقة الكنافة بالقشطة على أصولها',ts:now-5*H}],
  ['posts','pp3',{uid:me.id,pg:'pg2',x:'أول منشور على صفحتي 👋',ts:now-2*H}],
  ['gr','gr1',{uid:a,name:'أهل الشرقية',desc:'جروب عام لأهل الشرقية، أخبار ونقاشات وفرص شغل',priv:'public',ts:now-30*H}],
  ['gr','gr2',{uid:b,name:'جروب مغلق تجريبي',desc:'جروب خاص للتجربة، الانضمام بطلب',priv:'private',ts:now-28*H}],
  ['gm','gr1_'+kk(a),{gr:'gr1',uid:a,role:'owner',st:'ok',ts:now-30*H}],
  ['gm','gr1_'+kk(me.id),{gr:'gr1',uid:me.id,role:'member',st:'ok',ts:now-25*H}],
  ['gm','gr1_'+kk(b),{gr:'gr1',uid:b,role:'member',st:'ok',ts:now-24*H}],
  ['gm','gr2_'+kk(b),{gr:'gr2',uid:b,role:'owner',st:'ok',ts:now-28*H}],
  ['gm','gr2_'+kk(me.id),{gr:'gr2',uid:me.id,role:'member',st:'pending',ts:now-3*H}],
  ['gr','gr3',{uid:me.id,name:'جروبي الخاص',desc:'جروب خاص أملكه للتجربة',priv:'private',ts:now-26*H}],
  ['gm','gr3_'+kk(me.id),{gr:'gr3',uid:me.id,role:'owner',st:'ok',ts:now-26*H}],
  ['gm','gr3_'+kk(b),{gr:'gr3',uid:b,role:'member',st:'pending',ts:now-2*H}],
  ['gm','gr3_'+kk(a),{gr:'gr3',uid:a,role:'member',st:'ok',ts:now-20*H}],
  ['gp','gp1',{uid:a,gr:'gr1',x:'حد عنده ترشيح لكهربائي كويس في الزقازيق؟',ts:now-7*H}],
  ['gp','gp2',{uid:b,gr:'gr1',x:'مبارك التعادل النهارده ⚽',ts:now-4*H}],
  ['gp','gp3',{uid:me.id,gr:'gr1',x:'بوست تجريبي بصورة، دوس على الصورة تكبر 👇',m:{k:'i',id:'demoimg1'},ts:now-1*H}],
  ['gcm','gc1',{pid:'gp1',uid:me.id,x:'أبعتلك رقم واحد ممتاز',ts:now-6*H}],
  ['gcm','gc2',{pid:'gp1',uid:a,x:'عندي واحد بيشغل في الساحل كمان',ts:now-5*H}],
  ['grx','gp1_'+kk(me.id),{pid:'gp1',uid:me.id,e:'👍',ts:now-6*H}],
  ['grx','gc2_'+kk(b),{pid:'gc2',uid:b,e:'😂',ts:now-4*H}],
  ['cm','cmpp2',{pid:'pp2',uid:b,x:'تسلم إيدك، هجربها على طول 👌',ts:now-4*H}],
  ['rx','cmpp2_'+kk(a),{pid:'cmpp2',uid:a,e:'❤️',ts:now-3*H}],
   ['ms','pm1',{from:a,to:'pg:pg2',x:'مساء الخير، عندكم توصيل للمعادي؟',ts:now-25*60000}],
   ['ms','pm2',{from:'pg:pg2',to:a,x:'أهلاً بيك ؟ بنوصل لكل القاهرة حتى 11 بالليل',ts:now-20*60000}]
 ];
 for(const r of rows){
  await putDoc(r[0],r[1],r[2]);
  const map={pg:'pages',pgm:'pgm',gr:'groups',gm:'gm',gp:'gp',gcm:'gcm',grx:'grx',posts:'posts',cm:'cm',rx:'rx',ms:'ms'}[r[0]];
  if(map==='posts'){S.posts[r[1]]=r[2]}else if(map==='cm'||map==='rx'||map==='ms'){S[map][r[1]]=r[2]}else{D[map][r[1]]=r[2]}
 }
}

/* ---------- صلاحيات ---------- */
function pgFollowers(pid){return Object.keys(D.pgm).filter(k=>D.pgm[k].pg===pid)}
function pgMyRole(pid){const p=D.pages[pid];if(!p)return null;if(p.uid===me.id)return 'owner';const m=D.pgm[pid+'_'+kk(me.id)];return m?m.role:null}
function sharePage(pid){const p=D.pages[pid];if(!p)return;const url=location.origin+location.pathname+'#page='+pid;try{navigator.clipboard.writeText(url).then(function(){toast('اتنسخ رابط الصفحة')},function(){prompt('رابط الصفحة:',url)})}catch(e){prompt('رابط الصفحة:',url)}}
function pageStats(pid){const p=D.pages[pid];if(!p)return;const n=pgFollowers(pid).length;const ps=Object.entries(S.posts||{}).filter(function(e){return e[1].pg===pid});const ids=ps.map(function(e){return e[0]});const rx=Object.values(S.rx||{}).filter(function(r){return ids.indexOf(r.pid)>=0}).length;const cm=Object.values(S.cm||{}).filter(function(c){return ids.indexOf(c.pid)>=0}).length;const un=window.pgUnreadCount?window.pgUnreadCount(pid):0;
 const o=document.createElement('div');o.className='rpov';o.innerHTML='<div class="rpbx"><b>لوحة '+esc(p.name)+'</b><div class="pgst"><div><b>'+n+'</b><span>متابع</span></div><div><b>'+ps.length+'</b><span>منشور</span></div><div><b>'+rx+'</b><span>تفاعل</span></div><div><b>'+cm+'</b><span>تعليق</span></div><div><b>'+un+'</b><span>رسالة جديدة</span></div></div><button class="btn primary" id="pgstX">تمام</button></div>';
 document.body.appendChild(o);o.onclick=function(e){if(e.target===o||e.target.id==='pgstX')o.remove()}}
function openPageById(pid){if(!D.pages[pid])return false;cur.pg=pid;cur.ptab2='posts';go('page');renderPageDetail();return true}
window.XPLPAGE=function(placeId,ownerUid){
 try{
  let best=null;
  for(const k of Object.keys(D.pages)){const p=D.pages[k];if(!p)continue;if(String(p.pl||'')===String(placeId)){best=k;break}}
  if(!best&&ownerUid){for(const k of Object.keys(D.pages)){const p=D.pages[k];if(!p)continue;if(String(p.uid||'')===String(ownerUid)){if(!best||(p.ts||0)>(D.pages[best].ts||0))best=k}}}
  return best||null;
 }catch(e){return null}
};
window.XPLLINK=function(pid,placeId){
 try{const p=D.pages[pid];if(!p||!placeId)return false;if(String(p.pl||'')===String(placeId))return false;
  p.pl=String(placeId);try{putDoc('pg',pid,p).catch(function(){})}catch(e){};return true}catch(e){return false}
};
window.XPLMYPG=function(uid){
 try{const out=[];for(const k of Object.keys(D.pages)){const p=D.pages[k];if(p&&String(p.uid||'')===String(uid))out.push({id:k,name:p.name||'',ts:p.ts||0})}
  out.sort(function(a,b){return b.ts-a.ts});return out}catch(e){return []}
};
window.XPLOPEN=function(pid){try{return openPageById(pid)}catch(e){return false}};
window.XPLPGFORM=function(pre){try{pageForm(null,pre||null)}catch(e){}};
window.XPLOV=function(html){try{openOv(html)}catch(e){}};
window.XPLCV=function(){try{closeOv()}catch(e){}};
window.XPGINFO=function(pid){try{const p=D.pages[pid]||{};return {name:p.name||'',ts:p.ts||0,uid:p.uid||'',fol:pgFollowers(pid).length}}catch(e){return null}};
window.PGMSG={name:pid=>{const p=D.pages[pid];return p?p.name:''},av:pid=>{const p=D.pages[pid];return p?p.av:''},mine:pid=>{const r=pgMyRole(pid);return r==='owner'||r==='admin'},open:openPageById};
function pgFollowing(pid){return pgMyRole(pid)!==null}
function gmMembers(gid){return Object.keys(D.gm).filter(k=>D.gm[k].gr===gid&&D.gm[k].st==='ok')}
function gmPending(gid){return Object.keys(D.gm).filter(k=>D.gm[k].gr===gid&&D.gm[k].st==='pending')}
function gmMyRole(gid){const g=D.groups[gid];if(!g)return null;if(g.uid===me.id)return 'owner';const m=D.gm[gid+'_'+kk(me.id)];return m&&m.st==='ok'?m.role:null}
function gmMyState(gid){const g=D.groups[gid];if(!g)return null;if(g.uid===me.id)return 'owner';const m=D.gm[gid+'_'+kk(me.id)];return m?m.st:null}
function canManageGroup(gid){const r=gmMyRole(gid);return r==='owner'||r==='admin'}
function canModerate(gid){const r=gmMyRole(gid);return r==='owner'||r==='admin'||r==='mod'}

/* ---------- قوائم ---------- */
function pageCard(pid){const p=D.pages[pid];const n=pgFollowers(pid).length;
 const role=pgMyRole(pid);
 const btn=role==='owner'?'<span class="pgx-own">صفحتك</span>':(role?'<button class="pgx-btn2" data-pguf="'+pid+'">إلغاء المتابعة</button>':'<button class="pgx-btn" data-pgf="'+pid+'">متابعة</button>');
 const _un=(role==='owner'||role==='admin')?(window.pgUnreadCount?window.pgUnreadCount(pid):0):0;
 return '<div class="pgx-card" data-pg="'+pid+'">'+avHtml(p.name,p.av,'pgx-av')+
  '<div class="pgx-info"><b>'+esc(p.name)+'</b>'+vbn(pid,'p')+'<small>'+esc(p.cat||'عام')+' · '+n+' متابع</small></div>'+(_un?'<span class="pgnum"></span>':'')+btn+'</div>'}
function renderPages(){
 const el=$('#pgList');if(!el)return;
 let ids=Object.keys(D.pages);
 if(cur.pq){const q=norm(cur.pq);ids=ids.filter(id=>norm(D.pages[id].name).includes(q)||norm(D.pages[id].desc).includes(q)||norm(D.pages[id].cat).includes(q))}
 if(cur.ptab==='mine')ids=ids.filter(id=>pgFollowing(id));
 ids.sort((x,y)=>pgFollowers(y).length-pgFollowers(x).length||(D.pages[y].ts-D.pages[x].ts));
 el.innerHTML=ids.length?ids.map(pageCard).join(''):('<div class="pgx-empty">'+(cur.pq?('مفيش صفحة فيها "'+esc(cur.pq)+'"')+'<div style="margin-top:10px"><button class="pgx-btn" data-pgnew="1">اعمل صفحة جديدة</button></div>':'مفيش صفحات هنا. ابدأ واعمل أول صفحة!')+'</div>');
 $$('#pgxTabsP button').forEach(b=>b.classList.toggle('on',b.dataset.pt===cur.ptab));
}
function groupCard(gid){const g=D.groups[gid];const n=gmMembers(gid).length;
 const st=gmMyState(gid);
 let btn;
 if(st==='owner')btn='<span class="pgx-own">جروبك</span>';
 else if(st==='ok')btn='<button class="pgx-btn2" data-grlv="'+gid+'">خروج</button>';
 else if(st==='pending')btn='<button class="pgx-btn2" data-grlv="'+gid+'">إلغاء الطلب</button>';
 else if(g.priv==='private')btn='<button class="pgx-btn" data-grj="'+gid+'">طلب انضمام</button>';
 else btn='<button class="pgx-btn" data-grj="'+gid+'">انضمام</button>';
 return '<div class="pgx-card" data-gr="'+gid+'">'+avHtml(g.name,g.av,'pgx-av')+
  '<div class="pgx-info"><b>'+esc(g.name)+(g.priv==='private'?' 🔒':'')+'</b><small>'+(g.priv==='private'&&st!=='ok'&&st!=='owner'?'جروب خاص':n+' عضو')+(g.area?' · '+esc(g.area):'')+'</small></div>'+btn+'</div>'}
function renderGroups(){
 const el=$('#grList');if(!el)return;
 let ids=Object.keys(D.groups);
 if(cur.gq)ids=ids.filter(id=>(D.groups[id].name||'').includes(cur.gq)||(D.groups[id].desc||'').includes(cur.gq)||(D.groups[id].area||'').includes(cur.gq));
 if(cur.gtab==='mine')ids=ids.filter(id=>gmMyState(id)!=null);
 ids.sort((x,y)=>gmMembers(y).length-gmMembers(x).length||(D.groups[y].ts-D.groups[x].ts));
 if(!D.loaded){setTimeout(renderGroups,700);return}el.innerHTML=ids.length?ids.map(groupCard).join(''):'<div class="pgx-empty">'+(cur.gq?'مفيش جروبات بالاسم أو المنطقة دي.':'مفيش جروبات هنا. ابدأ واعمل أول جروب!')+'</div>';
 $$('#pgxTabsG button').forEach(b=>b.classList.toggle('on',b.dataset.gt===cur.gtab));
}

/* ---------- منشورات ---------- */
let CMOPEN={};
function postCard(pid,p,isGroup,canInteract){
 if(canInteract===undefined)canInteract=true;
 const likes=isGroup?Object.values(D.grx).filter(r=>r.pid===pid):Object.values(S.rx||{}).filter(r=>r.pid===pid);
 const cms=isGroup?Object.entries(D.gcm).filter(([,c])=>c.pid===pid):Object.entries(S.cm||{}).filter(([,c])=>c.pid===pid);
 const liked=(isGroup?D.grx:S.rx)[pid+'_'+kk(me.id)];
 const emos=(typeof E!=='undefined'&&E)?E:['👍','❤️','😂','😮','😢','😡'];
 let author;
 if(!isGroup&&p.pg&&D.pages[p.pg])author=avHtml(D.pages[p.pg].name,D.pages[p.pg].av,'pgx-pav')+'<div><b>'+esc(D.pages[p.pg].name)+'</b><small>'+ago(p.ts)+' \u00b7 \u0635\u0641\u062d\u0629</small></div>';
 else author='<span class="pgx-ulink" data-uopen="'+esc(p.uid)+'">'+avHtml(pname(p.uid),null,'pgx-pav')+'</span><div class="pgx-ulink" data-uopen="'+esc(p.uid)+'"><b>'+esc(pname(p.uid))+'</b><small>'+ago(p.ts)+'</small></div>';
 let media='';
 if(p.m&&p.m.id){const u=murl(p.m.id);if(u)media=p.m.k==='v'?'<video class="pgx-media" src="'+u+'" controls></video>':'<img class="pgx-media" src="'+u+'" alt="">'}
 const canDel=p.uid===me.id||(isGroup&&canModerate(cur.gr));
 const ic=function(h){return '<svg class="si s20" viewBox="0 0 24 24"><use href="'+h+'"/></svg>'};
 const cmHtml=cms.sort((a,b)=>(a[1].ts||0)-(b[1].ts||0)).map(function(en){const cid=en[0],c=en[1];const store2=isGroup?D.grx:S.rx;const clk=cid+'_'+kk(me.id);const cln=Object.values(store2).filter(function(r){return r.pid===cid}).length;const myr=store2[clk];return '<div class="cmp"><span class="pgx-ulink" data-uopen="'+esc(c.uid)+'">'+avHtml(pname(c.uid),null,'pgx-cav')+'<b>'+esc(pname(c.uid))+'</b>'+vbn(c.uid,'u')+'</span> '+rich(c.x)+(canInteract?'<button class="cmlk'+(myr?' on':'')+'" data-cpk="'+esc(cid)+'" data-g="'+(isGroup?1:0)+'" aria-label="تفاعل">'+(myr?'<span class="emo">'+myr.e+'</span>':ic('#i-thumb'))+(cln?'<b class="n">'+cln+'</b>':'')+'</button><span class="cmrxs" hidden>'+emos.map(function(e){return '<button data-ce="'+esc(cid)+'" data-e="'+e+'" data-g="'+(isGroup?1:0)+'"'+(myr&&myr.e===e?' class="on"':'')+'>'+e+'</button>'}).join('')+'</span>':'')+'</div>'}).join('');
 return '<div class="pgx-post">'+author+
  (p.x?'<p>'+rich(p.x)+'</p>':'')+media+
  '<div class="pgx-rxs" hidden>'+emos.map(function(e){return '<button data-pe="'+pid+'" data-e="'+e+'" data-g="'+(isGroup?1:0)+'"'+(liked&&liked.e===e?' class="on"':'')+'>'+e+'</button>'}).join('')+'</div>'+
  '<div class="pgx-actions">'+(canInteract?'<button class="'+(liked?'on':'')+'" data-pk="'+pid+'" data-g="'+(isGroup?1:0)+'">'+(liked?'<span class="emo">'+liked.e+'</span>':ic('#i-thumb'))+'<span>'+(liked?(typeof rxName==='function'?rxName(liked.e):'\u062a\u0641\u0627\u0639\u0644\u062a'):'\u062a\u0641\u0627\u0639\u0644')+'</span>'+(likes.length?'<b class="n">'+likes.length+'</b>':'')+'</button>':'<span class="pgx-stat">'+ic('#i-thumb')+likes.length+'</span>')+
  '<button data-cmt="'+pid+'">'+ic('#i-comment')+'<span>\u062a\u0639\u0644\u064a\u0642</span>'+(cms.length?'<b class="n">'+cms.length+'</b>':'')+'</button>'+(!isGroup&&canInteract?'<button data-rpshare="'+pid+'">'+ic('#i-share')+'<span>\u0645\u0634\u0627\u0631\u0643\u0629</span></button>':'')+(canDel?'<button class="pgx-del" data-pdel="'+pid+'" data-g="'+(isGroup?1:0)+'">'+ic('#i-trash')+'</button>':'')+'</div>'+
  '<div class="pgx-cms"'+(CMOPEN[pid]?'':' hidden')+'>'+cmHtml+'</div>'+
  (canInteract?'<div class="pgx-cmrow"><input id="cmi-'+pid+'" placeholder="\u0627\u0643\u062a\u0628 \u062a\u0639\u0644\u064a\u0642\u064b\u0627..."><button data-cms="'+pid+'" data-g="'+(isGroup?1:0)+'">\u0625\u0631\u0633\u0627\u0644</button></div>':'')+'</div>'}
async function reactPost(pid,isGroup,em){
 const col=isGroup?'grx':'rx',store=isGroup?D.grx:S.rx,k=pid+'_'+kk(me.id);
 if(store[k]&&store[k].e===em){await delDoc(col,k);delete store[k]}
 else{const v={pid:pid,uid:me.id,e:em,ts:Date.now()};await putDoc(col,k,v);store[k]=v}
 snd2('like');rerender();
}
async function reactComment(cid,isGroup,em){
 const col=isGroup?'grx':'rx',store=isGroup?D.grx:S.rx,k=cid+'_'+kk(me.id);
 if(store[k]&&store[k].e===em){await delDoc(col,k);delete store[k]}
 else{const v={pid:cid,uid:me.id,e:em,ts:Date.now()};const r=await putDoc(col,k,v);if(r.error){toast('تعذّر التفاعل');return}store[k]=v}
 snd2('like');rerender();
}
async function sendComment(pid,isGroup,card){
 const inp=(card&&card.querySelector('.pgx-cmrow input'))||$('#cmi-'+CSS.escape(pid));if(!inp)return;const v=(inp.value||'').trim();if(!v)return;
 const col=isGroup?'gcm':'cm',store=isGroup?D.gcm:S.cm,id=rid();
 const d={pid:pid,uid:me.id,x:v,ts:Date.now()};
 const r=await putDoc(col,id,d);if(r.error){toast('تعذّر إرسال التعليق');return}
 store[id]=d;CMOPEN[pid]=true;snd2('send');rerender();
}
async function deletePost(pid,isGroup){
 if(isGroup&&!DEMO){const r=await sb.rpc('gp_delete',{p_id:pid});if(r&&r.error){toast('مش مسموح');return}}
 if(DEMO||!isGroup){
  const cms=isGroup?D.gcm:S.cm,rx=isGroup?D.grx:S.rx;
  for(const k of Object.keys(cms))if(cms[k].pid===pid){await delDoc(isGroup?'gcm':'cm',k)}
  for(const k of Object.keys(rx))if(rx[k].pid===pid){await delDoc(isGroup?'grx':'rx',k)}
  await delDoc(isGroup?'gp':'posts',pid);
 }
 const cms2=isGroup?D.gcm:S.cm,rx2=isGroup?D.grx:S.rx;
 for(const k of Object.keys(cms2))if(cms2[k].pid===pid)delete cms2[k];
 for(const k of Object.keys(rx2))if(rx2[k].pid===pid)delete rx2[k];
 delete (isGroup?D.gp:S.posts)[pid];
 toast('اتحذف المنشور');rerender();
}

/* ---------- تفاصيل صفحة ---------- */
function renderPageDetail(){
 const el=$('#pgDetail');if(!el)return;const p=D.pages[cur.pg];if(!p){el.innerHTML='';return}
 const role=pgMyRole(cur.pg),n=pgFollowers(cur.pg).length;
 const cover=murl(p.cv);
 let head='<div class="pgx-cover'+(cover?'':' nocv')+'" style="'+(cover?'background-image:url('+cover+')':'')+'"></div>'+
  '<div class="pgx-dhead">'+avHtml(p.name,p.av,'pgx-dav')+'<div><h2>'+esc(p.name)+vbn(cur.pg,'p','lg')+'</h2><small>'+esc(p.cat||'عام')+' · '+n+' متابع</small></div></div>'+
  '<div class="pgx-stats"><b>'+n+'</b> متابع · <b>'+Object.values(S.posts||{}).filter(function(x){return x.pg===cur.pg}).length+'</b> منشور · منذ '+esc(new Date(p.ts||Date.now()).toLocaleDateString('ar-EG',{month:'long',year:'numeric'}))+'</div>'+
  (p.desc?'<p class="pgx-desc">'+esc(p.desc)+'</p>':'')+pgMerchantHtml(p)+((D.pages[cur.pg]&&D.pages[cur.pg].uid===me.id)?vreqBoxHtml('p',cur.pg):'');
 let acts='<div class="pgx-dacts">';
 if(role==='owner'||role==='admin')acts+='<button class="pgx-btn" id="pgEdit">تعديل الصفحة</button>';
 acts+='<button class="pgx-btn" id="pgAdmins">المتابعون</button>';
 if(role==='owner')acts+='<button class="pgx-btn2 pgx-danger" id="pgDelete">حذف الصفحة</button>';
 if(role&&role!=='owner')acts+='<button class="pgx-btn2" data-pguf="'+cur.pg+'">إلغاء المتابعة</button>';
 else if(!role)acts+='<button class="pgx-btn" data-pgf="'+cur.pg+'">متابعة</button>';
 const _unb=((role==='owner'||role==='admin')&&window.pgUnreadCount)?window.pgUnreadCount(cur.pg):0;
 acts+='<button class="pgx-btn" id="pgShare">مشاركة</button>';
 if(role==='owner'||role==='admin')acts+='<button class="pgx-btn" id="pgStats">لوحة الصفحة</button>';
 else acts+='<button class="pgx-btn" data-pgmsg="'+cur.pg+'">رسالة</button>';
 acts+='</div>';
 let composer='';
 if(role==='owner'||role==='admin')composer='<div class="pgx-composer"><textarea id="pgxTxt" placeholder="انشر باسم '+esc(p.name)+'..."></textarea>'+
  '<div class="pgx-crow"><button id="pgxImg">📷 صورة / 🎬 فيديو</button><span id="pgxPrev"></span><button class="pgx-btn" id="pgxPub">نشر</button></div><small class="pgx-vhint">الفيديو (لحد 50 ميجا) بيظهر في الريلز لأن الصفحة عامة.</small></div>';
 const posts=Object.entries(S.posts||{}).filter(([,x])=>x.pg===cur.pg).sort((a,b)=>(b[1].ts||0)-(a[1].ts||0));
 const _mgr=(role==='owner'||role==='admin');
 const _tab=cur.ptab2||'posts';
 const _tabs='<div class="pgtabs">'+[['posts','المنشورات'],(_mgr?['msgs','الرسائل'+(_unb?' ('+_unb+')':'')]:null),['about','حول']].filter(Boolean).map(function(t){return '<button data-pgt="'+t[0]+'" class="'+(t[0]===_tab?'on':'')+'">'+t[1]+'</button>'}).join('')+'</div>';
 let _body='';
 if(_tab==='msgs'&&_mgr){const _th=[];const _tt=(window.pgThreads?window.pgThreads(cur.pg):{});Object.keys(_tt).forEach(function(k){const uid=k.split('|')[1];if(!uid||uid===me.id)return;_th.push({uid:uid,ts:_tt[k]})});_th.sort(function(a,b){return b.ts-a.ts});
  _body=_th.length?('<div class="pgth">'+_th.map(function(t){const lm=Object.values(S.ms).filter(function(m){return (m.from===t.uid&&m.to==='pg:'+cur.pg)||(m.from==='pg:'+cur.pg&&m.to===t.uid)}).sort(function(a,b){return (b.ts||0)-(a.ts||0)})[0]||{};const un=window.pgUnread?window.pgUnread(cur.pg,t.uid):false;return '<div class="row" data-pgn="'+esc(cur.pg)+'" data-pgu="'+esc(t.uid)+'">'+av(t.uid)+'<div><b>'+esc(nm(t.uid))+'</b><small>'+esc(lm.x||'مرفق')+'</small></div><span class="pgtt">'+(function(ts){var m=((Date.now()-(ts||0))/6e4)|0;return !ts?'':m<1?'الآن':m<60?m+' د':m<1440?((m/60)|0)+' س':((m/1440)|0)+' ي'})(t.ts)+'</span>'+(un?'<span class="pgnum"></span>':'')+'</div>'}).join('')+'</div>'):'<div class="pgx-empty">مفيش رسائل لسه — الزوار هيقدروا يراسلوا الصفحة من زرار "رسالة".</div>'}
 else if(_tab==='about'){_body='<div class="pgabout"><div class="row"><span>التصنيف</span><span>'+esc(p.cat||'عام')+'</span></div><div class="row"><span>المتابعون</span><span>'+n+'</span></div><div class="row"><span>المنشورات</span><span>'+posts.length+'</span></div><div class="row"><span>أنشئت</span><span>'+esc(new Date(p.ts||Date.now()).toLocaleDateString('ar-EG'))+'</span></div><div class="row"><span>المالك</span><span>'+esc(nm(p.uid))+'</span></div><p class="lgn" style="margin:12px">'+esc(p.desc||'مفيش وصف للصفحة.')+'</p></div>'}
 else {_body=composer+(posts.length?posts.map(function(en){return postCard(en[0],en[1],false)}).join(''):'<div class="pgx-empty">مفيش منشورات لسه</div>')}
 el.innerHTML='<button class="pgx-back" id="pgBack">→ رجوع</button>'+head+acts+_tabs+_body;
}
async function toggleFollowPage(pid){
 const k=pid+'_'+kk(me.id);
 if(D.pgm[k]){await delDoc('pgm',k);delete D.pgm[k]}
 else{const d={pg:pid,uid:me.id,role:'follower',st:'ok',ts:Date.now()};await putDoc('pgm',k,d);D.pgm[k]=d;snd2('like');try{XPush.nudge()}catch(e){}}
 rerender();
}

/* ---------- تفاصيل جروب ---------- */
function renderGroupDetail(){
 const el=$('#grDetail');if(!el)return;const g=D.groups[cur.gr];if(!g){el.innerHTML='';return}
 const role=gmMyRole(cur.gr),st=gmMyState(cur.gr),n=gmMembers(cur.gr).length,pend=gmPending(cur.gr);
 const cover=murl(g.cv);
 let head='<div class="pgx-cover" style="'+(cover?'background-image:url('+cover+')':'')+'"></div>'+
  '<div class="pgx-dhead">'+avHtml(g.name,g.av,'pgx-dav')+'<div><h2>'+esc(g.name)+'</h2><small>'+(g.priv==='private'?'جروب خاص 🔒':'جروب عام')+' · '+(g.priv==='private'&&st!=='ok'&&st!=='owner'?'جروب خاص':n+' عضو')+(g.area?' · '+esc(g.area):'')+'</small></div></div>'+
  (g.desc?'<p class="pgx-desc">'+esc(g.desc)+'</p>':'');
 let acts='<div class="pgx-dacts">';
 if(canManageGroup(cur.gr))acts+='<button class="pgx-btn" id="grEdit">تعديل الجروب</button>';
 if(role==='owner')acts+='<button class="pgx-btn" id="grMembers">الأعضاء</button><button class="pgx-btn2 pgx-danger" id="grDelete">حذف الجروب</button>';
 else if(st==='ok'||canManageGroup(cur.gr))acts+='<button class="pgx-btn" id="grMembers">الأعضاء</button>';
 if(canManageGroup(cur.gr)&&pend.length)acts+='<button class="pgx-btn" id="grReqs">طلبات الانضمام ('+pend.length+')</button>';
 acts+='<button class="pgx-btn2" data-grshare="'+cur.gr+'">مشاركة الجروب</button>';
    if(st==='ok')acts+='<button class="pgx-btn2" data-grlv="'+cur.gr+'">خروج من الجروب</button>';
 else if(st==='pending')acts+='<button class="pgx-btn2" data-grlv="'+cur.gr+'">إلغاء الطلب</button>';
 else if(!st&&g.priv==='private')acts+='<button class="pgx-btn" data-grj="'+cur.gr+'">طلب انضمام</button>';
 else if(!st)acts+='<button class="pgx-btn" data-grj="'+cur.gr+'">انضمام</button>';
 acts+='</div>';
 const member=(st==='ok'||st==='owner'),canSee=member||g.priv!=='private';
 let body='';
 if(member){
  body='<div class="pgx-composer"><textarea id="pgxTxt" placeholder="اكتب منشور في الجروب..."></textarea>'+
   '<div class="pgx-crow"><button id="pgxImg">📷 صورة / 🎬 فيديو</button><span id="pgxPrev"></span><button class="pgx-btn" id="pgxPub">نشر</button></div><small class="pgx-vhint">'+(g.priv==='private'?'الفيديو (لحد 50 ميجا) بيظهر لأعضاء الجروب بس، ومش بيظهر في الريلز لأن الجروب مقفول.':'الفيديو (لحد 50 ميجا) بيظهر في الريلز لأن الجروب عام.')+'</small></div>';
 }
 if(canSee){
  const posts=Object.entries(D.gp).filter(([,x])=>x.gr===cur.gr).sort((a,b)=>(b[1].ts||0)-(a[1].ts||0));
  body+=(member?'':'<div class="pgx-empty">انضم للجروب عشان تشارك بالنشر والتعليق.</div>')+
   (posts.length?posts.map(function(en){return postCard(en[0],en[1],true,member)}).join(''):'<div class="pgx-empty">مفيش منشورات لسه</div>');
 }else{
  body='<div class="pgx-empty">ده جروب خاص. محتواه بيظهر للأعضاء بس بعد قبول طلب الانضمام.</div>';
 }
 el.innerHTML='<button class="pgx-back" id="grBack">→ رجوع</button>'+head+acts+body;
}
async function joinGroup(gid){
 const g=D.groups[gid];const k=gid+'_'+kk(me.id);
 const d={gr:gid,uid:me.id,role:'member',st:g.priv==='private'?'pending':'ok',ts:Date.now()};
 await putDoc('gm',k,d);D.gm[k]=d;
 if(g.priv==='private'){try{var pj0=JSON.parse(localStorage.getItem('xs_pj')||'{}');pj0[gid]=Date.now();localStorage.setItem('xs_pj',JSON.stringify(pj0))}catch(e){}}toast(g.priv==='private'?'اتبعت طلب الانضمام':'انضممت للجروب');snd2('send');rerender();
}
function grShare(gid){
    var link=location.origin+location.pathname+'?gr='+gid;
    function done(){try{toast('تم نسخ لينك الجروب')}catch(e){}}
    function copy(){
      try{if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(link).then(done,function(){try{prompt('انسخ لينك الجروب',link)}catch(e){}});return}}catch(e){}
      try{prompt('انسخ لينك الجروب',link)}catch(e){}
    }
    try{if(navigator.share){navigator.share({title:'جروب على Xocial',url:link}).then(function(){},function(){copy()});return}}catch(e){}
    copy();
  }
  async function leaveGroup(gid){
 const k=gid+'_'+kk(me.id);
 if(D.gm[k]){await delDoc('gm',k);delete D.gm[k];toast('خرجت من الجروب')}
 rerender();
}

/* ---------- نشر ---------- */
async function publish(){
 const inp=$('#pgxTxt');const v=(inp.value||'').trim();
 if(!v&&!PFILE)return;
 let m=null;
 const pb=$('#pgxPub');if(pb&&pb.disabled)return;
 if(PFILE){const isV=(PFILE.type||'').startsWith('video');if(pb){pb.disabled=true;pb.textContent=isV?'جاري رفع الفيديو...':'جاري الرفع...'}
  m=await upMedia(PFILE);
  if(!m){if(pb){pb.disabled=false;pb.textContent='نشر'}toast(UPERR==='size'?'الملف أكبر من الحد المسموح (50 ميجا). قصّه أو اختار أصغر':(UPERR==='type'?'نوع الملف مش مدعوم':'فشل رفع الملف. جرّب تاني'));return}}
 const d={uid:me.id,x:v,ts:Date.now()};if(m)d.m=m;
 const id=rid();
 const onPage=$('#v-page')&&!$('#v-page').hidden;
 if(onPage&&cur.pg){d.pg=cur.pg;const r=await putDoc('posts',id,d);if(r.error){toast('تعذّر النشر');return}S.posts[id]=d}
 else if(cur.gr){d.gr=cur.gr;const r=await putDoc('gp',id,d);if(r.error){toast('تعذّر النشر');return}D.gp[id]=d}
 PFILE=null;RL.t=0;snd2('post');toast('تم النشر');rerender();
}

/* ---------- نوافذ (إنشاء/تعديل/إدارة) ---------- */
function openOv(html){let o=$('#pgxOv');if(!o){o=document.createElement('div');o.id='pgxOv';document.body.appendChild(o)}o.innerHTML='<div class="pgx-ovbox">'+html+'</div>';o.classList.add('show')}
function closeOv(){const o=$('#pgxOv');if(o)o.classList.remove('show')}
let FAV=null,FCV=null;
function fileRow(lbl,id){return '<div class="pgx-frow"><button type="button" data-file="'+id+'">📷 '+lbl+'</button><span id="'+id+'Name"></span></div>'}
function catOptions(sel){return CATS.map(c=>'<option '+(c===sel?'selected':'')+'>'+c+'</option>').join('')}
function pgLocal(v){var d=String(v==null?'':v).replace(/[^0-9]/g,'');if(d.indexOf('0020')===0)d=d.slice(2);if(d.indexOf('20')===0&&d.length===12)d='0'+d.slice(2);if(d.length===10&&d.charAt(0)=='1')d='0'+d;return d}
function pgTel(p){
 var raw=String(p.ph==null?'':p.ph).split(/[;,\u060C]/)[0];
 var d=pgLocal(raw);if(!d)return null;
 if(/^19\d{3}$/.test(d))return 'tel:'+d;
 if(/^0\d{9,10}$/.test(d))return 'tel:+20'+d.slice(1);
 if(/^20\d{9}$/.test(d))return 'tel:+'+d;
 if(/^0\d{8}$/.test(d))return 'tel:+20'+d.slice(1);
 if(/^1\d{9}$/.test(d))return 'tel:+20'+d;
 return null;
}
function pgWa(p){
 var raw=String(p.wa==null?'':p.wa).split(/[;,\u060C]/)[0]||p.ph;
 var d=pgLocal(raw);if(!/^01\d{9}$/.test(d))return null;
 return 'https://wa.me/20'+d.slice(1)+'?text='+encodeURIComponent('السلام عليكم، وصلت ليكم من Xocial بخصوص '+(p.n||''));
}
function pgPrice(v){var t=String(v==null?'':v).trim();if(!t)return '';var n=Number(t.replace(/[^0-9.]/g,''));if(!isFinite(n)||n<=0)return '';return (n%1?n.toFixed(2):String(n))+' ج.م'}
function pgMerchantHtml(p){
 let out='';
 let rows='';
 if(p.addr)rows+='<div class="pgi-row"><div><b>العنوان</b><small>'+esc(p.addr)+'</small></div></div>';
 if(p.hrs)rows+='<div class="pgi-row"><div><b>المواعيد</b><small>'+esc(p.hrs)+'</small></div></div>';
 if(rows)out+='<div class="pgi-box">'+rows+'</div>';
 const tel=pgTel(p),wa=pgWa(p);
 if(tel||wa)out+='<div class="pgi-acts">'+(tel?'<a href="'+esc(tel)+'"><svg class="si" style="width:17px;height:17px"><use href="#i-phone"/></svg>اتصال</a>':'')+(wa?'<a class="wa" href="'+esc(wa)+'" target="_blank" rel="noopener"><svg class="si" style="width:17px;height:17px"><use href="#i-send"/></svg>واتساب</a>':'')+'</div>';
 const pr=(p.prods||[]).filter(function(x){return x&&x.n});
 if(pr.length)out+='<div class="pgi-prods"><b>المنتجات والأسعار</b>'+pr.map(function(x){const pp=pgPrice(x.p);return '<div class="pgi-prod"><span>'+esc(x.n)+'</span>'+(pp?'<i>'+esc(pp)+'</i>':'<i style="color:var(--tx2)">السعر عند السؤال</i>')+'</div>'}).join('')+'</div>';
 const im=(p.imgs||[]).filter(Boolean);
 if(im.length)out+='<div class="pp-photos">'+im.map(function(u){return '<img alt="" src="'+esc(murl(u))+'" loading="lazy">'}).join('')+'</div>';
 return out;
}
function pgProdRow(n,pp){
 return '<div class="pf-prow"><input class="ppn" placeholder="اسم المنتج" value="'+esc(n||'')+'"><input class="ppp" inputmode="decimal" placeholder="السعر" value="'+esc(pp||'')+'"><button type="button" class="pf-del" aria-label="مسح">×</button></div>';
}
function pgProdsEditor(p){
 const pr=(p&&p.prods)||[];
 return '<div id="pfProds">'+pr.map(function(x){return pgProdRow(x.n,x.p)}).join('')+'</div>'+
  '<button type="button" class="pgx-btn2" id="pfAddProd">+ أضف منتج</button>';
}
function pgReadProds(){
 return [].slice.call(document.querySelectorAll('#pfProds .pf-prow')).map(function(r){
  const a=r.querySelector('.ppn'),b=r.querySelector('.ppp');
  return {n:(a&&a.value||'').trim(),p:(b&&b.value||'').trim()};
 }).filter(function(x){return x.n});
}
function pgImgsEditor(p){
 const im=(p&&p.imgs)||[];window.__pgImgs=im.slice();
 return '<div class="pf-imgs" id="pfImgsBox">'+im.map(function(u,i){return '<span data-i="'+i+'"><img alt="" src="'+E(murl(u))+'"><button type="button" class="pf-imgx" data-i="'+i+'">×</button></span>'}).join('')+'</div>'+
  '<input type="file" id="pfImgIn" accept="image/*" multiple style="font-size:12px">';
}
function pageForm(p,pre){
 FAV=null;FCV=null;
 openOv('<h3>'+(p?'تعديل الصفحة':'إنشاء صفحة جديدة')+'</h3>'+
  '<input id="pfName" placeholder="اسم الصفحة" value="'+(p?esc(p.name):'')+'">'+
  '<textarea id="pfDesc" placeholder="وصف الصفحة">'+(p?esc(p.desc||''):'')+'</textarea>'+
  '<label class="pgx-lbl">التصنيف</label><select id="pfCat">'+catOptions(p?p.cat:'عام')+'</select>'+
  '<label class="pgx-lbl">العنوان</label><input id="pfAddr" placeholder="العنوان" value="'+(p?esc(p.addr||''):'')+'">'+
  '<label class="pgx-lbl">تليفون</label><input id="pfPh" inputmode="tel" placeholder="01xxxxxxxxx" value="'+(p?esc(p.ph||''):'')+'">'+
  '<label class="pgx-lbl">واتساب</label><input id="pfWa" inputmode="tel" placeholder="لو سيبتها فاضية بنستخدم التليفون" value="'+(p?esc(p.wa||''):'')+'">'+
  '<label class="pgx-lbl">المواعيد</label><textarea id="pfHrs" placeholder="مثال: كل يوم من 9 الصبح لـ 11 بالليل، الجمعة أجازة">'+(p?esc(p.hrs||''):'')+'</textarea>'+
  '<label class="pgx-lbl">المنتجات والأسعار</label>'+pgProdsEditor(p)+
  '<label class="pgx-lbl">صور المحل</label>'+pgImgsEditor(p)+
  fileRow('صورة الصفحة','pfAv')+fileRow('صورة الغلاف','pfCv')+
  '<div class="pgx-orow"><button class="pgx-btn" id="pfSave">'+(p?'حفظ':'إنشاء')+'</button><button class="pgx-btn2" id="pfCancel">إلغاء</button></div>');
 $('#pfSave').dataset.pid=p?cur.pg:'';
 window.__pgPre=(!p&&pre)?pre:null;
 if(!p&&pre){if(pre.name){var _pn=$('#pfName');if(_pn)_pn.value=pre.name}
  if(pre.addr){var _pa=$('#pfAddr');if(_pa)_pa.value=pre.addr}
  if(pre.ph){var _pp2=$('#pfPh');if(_pp2)_pp2.value=pre.ph}}
 var _ap=$('#pfAddProd');if(_ap)_ap.onclick=function(){var b=$('#pfProds');if(b)b.insertAdjacentHTML('beforeend',pgProdRow('',''))};
 var _pb=$('#pfProds');if(_pb)_pb.onclick=function(e){var d=e.target.closest('.pf-del');if(d){var r=d.closest('.pf-prow');if(r)r.remove()}};
 var _ib=$('#pfImgsBox');if(_ib)_ib.onclick=function(e){var d=e.target.closest('.pf-imgx');if(d){var i=+d.dataset.i;window.__pgImgs=(window.__pgImgs||[]).filter(function(_,k){return k!==i});var sp=d.closest('span');if(sp)sp.remove();}};
}
function groupForm(g){
 FAV=null;FCV=null;
 openOv('<h3>'+(g?'تعديل الجروب':'إنشاء جروب جديد')+'</h3>'+
  '<input id="gfName" placeholder="اسم الجروب" value="'+(g?esc(g.name):'')+'">'+
  '<textarea id="gfDesc" placeholder="وصف الجروب">'+(g?esc(g.desc||''):'')+'</textarea>'+'<input id="gfArea" placeholder="المنطقة أو الحي (مثال: المعادي — القاهرة)" value="'+(g?esc(g.area||''):'')+'">'+
  '<label class="pgx-lbl">الخصوصية</label><select id="gfPriv"><option value="public" '+(g&&g.priv!=='private'?'selected':'')+'>عام — أي حد يشوف وينضم</option><option value="private" '+(g&&g.priv==='private'?'selected':'')+'>خاص — الانضمام بطلب والمحتوى للأعضاء بس</option></select>'+
  fileRow('صورة الجروب','gfAv')+fileRow('صورة الغلاف','gfCv')+
  '<div class="pgx-orow"><button class="pgx-btn" id="gfSave">'+(g?'حفظ':'إنشاء')+'</button><button class="pgx-btn2" id="gfCancel">إلغاء</button></div>');
 $('#gfSave').dataset.gid=g?cur.gr:'';
}
async function savePage(pid){
 const name=($('#pfName').value||'').trim();if(!name){toast('اكتب اسم الصفحة');return}
 const d=pid?{...D.pages[pid]}:{uid:me.id,ts:Date.now()};
 d.name=name;d.desc=($('#pfDesc').value||'').trim();d.cat=$('#pfCat').value;
 const gv=function(id){const el=$('#'+id);return el?String(el.value||'').trim():''};
 d.addr=gv('pfAddr');d.ph=gv('pfPh');d.wa=gv('pfWa')||d.ph;d.hrs=gv('pfHrs');
 d.prods=pgReadProds();
 d.imgs=(window.__pgImgs||[]).slice();
 const _fi=$('#pfImgIn');
 if(_fi&&_fi.files&&_fi.files.length){
  for(const f of [].slice.call(_fi.files)){
   try{const r=await upMedia(f);if(r&&r.id)d.imgs.push(r.id)}catch(e){}
  }
  window.__pgImgs=d.imgs.slice();
 }
 if(!pid&&window.__pgPre&&window.__pgPre.pl)d.pl=String(window.__pgPre.pl);
 if(FAV){const r=await upMedia(FAV);if(r)d.av=r.id}
 if(FCV){const r=await upMedia(FCV);if(r)d.cv=r.id}
 const id=pid||rid();
 const r=await putDoc('pg',id,d);if(r.error){toast('تعذّر الحفظ: '+r.error.message);return}
 window.__pgPre=null;
 D.pages[id]=d;
 if(!pid){const k=id+'_'+kk(me.id);const m={pg:id,uid:me.id,role:'follower',st:'ok',ts:Date.now()};await putDoc('pgm',k,m);D.pgm[k]=m}
 closeOv();toast(pid?'اتحفظت التعديلات':'اتعملت الصفحة');cur.pg=id;go('page');renderPageDetail();
}
async function saveGroup(gid){
 const name=($('#gfName').value||'').trim();if(!name){toast('اكتب اسم الجروب');return}
 const d=gid?{...D.groups[gid]}:{uid:me.id,ts:Date.now()};
 d.name=name;d.desc=($('#gfDesc').value||'').trim();d.priv=$('#gfPriv').value;d.area=(($('#gfArea')||{}).value||'').trim();
 if(FAV){const r=await upMedia(FAV);if(r)d.av=r.id}
 if(FCV){const r=await upMedia(FCV);if(r)d.cv=r.id}
 const id=gid||rid();
 const r=await putDoc('gr',id,d);if(r.error){toast('تعذّر الحفظ: '+r.error.message);return}
 D.groups[id]=d;
 if(!gid){const k=id+'_'+kk(me.id);const m={gr:id,uid:me.id,role:'owner',st:'ok',ts:Date.now()};await putDoc('gm',k,m);D.gm[k]=m}
 closeOv();toast(gid?'اتحفظت التعديلات':'اتعمل الجروب');cur.gr=id;go('group');renderGroupDetail();
}
async function deletePage(){
 if(!(await xcf('تحذف الصفحة؟','كل منشورات الصفحة هتتحذف، ومفيش رجوع.','احذف الصفحة')))return;
 if(!DEMO){const r=await sb.rpc('pg_delete_page',{p_pg:cur.pg});if(r&&r.error){toast('مش مسموح');return}}
 else{
  for(const k of pgFollowers(cur.pg)){await delDoc('pgm',k)}
  for(const k of Object.keys(S.posts))if(S.posts[k].pg===cur.pg){await delDoc('posts',k)}
  await delDoc('pg',cur.pg);
 }
 for(const k of pgFollowers(cur.pg))delete D.pgm[k];
 for(const k of Object.keys(S.posts))if(S.posts[k].pg===cur.pg)delete S.posts[k];
 delete D.pages[cur.pg];cur.pg=null;
 toast('اتحذفت الصفحة');go('pages');renderPages();
}
async function deleteGroup(){
 if(!(await xcf('تحذف الجروب؟','كل منشورات الجروب هتتحذف، ومفيش رجوع.','احذف الجروب')))return;
 if(!DEMO){const r=await sb.rpc('gr_delete_group',{p_gr:cur.gr});if(r&&r.error){toast('مش مسموح');return}}
 else{
  for(const k of Object.keys(D.gm))if(D.gm[k].gr===cur.gr){await delDoc('gm',k)}
  for(const k of Object.keys(D.gp))if(D.gp[k].gr===cur.gr){await delDoc('gp',k)}
  await delDoc('gr',cur.gr);
 }
 for(const k of Object.keys(D.gm))if(D.gm[k].gr===cur.gr)delete D.gm[k];
 for(const k of Object.keys(D.gp))if(D.gp[k].gr===cur.gr)delete D.gp[k];
 delete D.groups[cur.gr];cur.gr=null;
 toast('اتحذف الجروب');go('groups');renderGroups();
}
function pageAdmins(){
 const pid=cur.pg;
 const isOwner=D.pages[pid]&&D.pages[pid].uid===me.id;
 const rows=pgFollowers(pid).map(function(k){const m=D.pgm[k];
  return '<div class="pgx-mrow"><b class="pgx-ulink" data-uopen="'+esc(m.uid)+'">'+esc(pname(m.uid))+'</b>'+vbn(m.uid,'u')+'<small>'+(m.role==='admin'?'مشرف':'متابع')+'</small>'+
  (!isOwner?'':m.role==='admin'?'<button class="pgx-btn2" data-pgunadm="'+k+'">إلغاء الإشراف</button>':'<button class="pgx-btn" data-pgadm="'+k+'">تعيين مشرف</button>')+'</div>'}).join('');
 const own=D.pages[pid]?D.pages[pid].uid:null;
 const head=own?'<div class="pgx-mrow"><b class="pgx-ulink" data-uopen="'+esc(own)+'">'+esc(pname(own))+'</b>'+vbn(own,'u')+'<small>المالك</small></div>':'';
 openOv('<h3>متابعو الصفحة</h3>'+head+(rows||'<div class="pgx-empty">مفيش متابعين لسه</div>')+
  '<div class="pgx-orow"><button class="pgx-btn2" id="ovClose">إغلاق</button></div>');
}
function groupMembers(){
 const gid=cur.gr;
 const rows=gmMembers(gid).map(function(k){const m=D.gm[k];const isMe=m.uid===me.id;const isOwnerRow=D.groups[gid].uid===m.uid;
  let btns='';
  if(gmMyRole(gid)==='owner'&&!isOwnerRow){
   btns='<select data-grole="'+k+'"><option value="member" '+(m.role==='member'?'selected':'')+'>عضو</option><option value="mod" '+(m.role==='mod'?'selected':'')+'>مشرف</option><option value="admin" '+(m.role==='admin'?'selected':'')+'>أدمن</option></select>';
  }
  if(canManageGroup(gid)&&!isOwnerRow&&!isMe)btns+='<button class="pgx-btn2 pgx-danger" data-grm="'+k+'">إزالة</button>';
  return '<div class="pgx-mrow"><b class="pgx-ulink" data-uopen="'+esc(m.uid)+'">'+esc(pname(m.uid))+(isMe?' (أنت)':'')+'</b><small>'+({owner:'المالك',admin:'أدمن',mod:'مشرف',member:'عضو'}[m.role]||m.role)+'</small>'+btns+'</div>'}).join('');
 openOv('<h3>أعضاء الجروب ('+gmMembers(gid).length+')</h3>'+rows+
  '<div class="pgx-orow"><button class="pgx-btn2" id="ovClose">إغلاق</button></div>');
}
function groupReqs(){
 const gid=cur.gr;
 const rows=gmPending(gid).map(function(k){const m=D.gm[k];
  return '<div class="pgx-mrow"><b class="pgx-ulink" data-uopen="'+esc(m.uid)+'">'+esc(pname(m.uid))+'</b><small>طلب انضمام</small>'+
  '<button class="pgx-btn" data-gracc="'+k+'">قبول</button><button class="pgx-btn2 pgx-danger" data-grdec="'+k+'">رفض</button></div>'}).join('');
 openOv('<h3>طلبات الانضمام</h3>'+(rows||'<div class="pgx-empty">مفيش طلبات</div>')+
  '<div class="pgx-orow"><button class="pgx-btn2" id="ovClose">إغلاق</button></div>');
}

async function loadReq(){try{var r=await sb.from('docs').select('id,data').eq('col','gm').eq('data->>st','pending').limit(200);var rows=r.data||[];var miss=[];rows.forEach(function(x){if(x&&x.data){D.gm[x.id]=x.data;if(!D.groups[x.data.gr])miss.push(x.data.gr)}});if(miss.length){var g=await sb.from('docs').select('id,data').eq('col','gr').in('id',miss);(g.data||[]).forEach(function(x){D.groups[x.id]=x.data})}try{if(typeof need==='function')need(rows.map(function(x){return x.data&&x.data.uid}))}catch(e){}window.__grPending=rows.length;try{var bi=document.querySelector('#bellBtn i');if(bi){var tot=(window.__ntsN||0)+rows.length;bi.textContent=tot?String(tot):'';bi.hidden=!tot}}catch(e){}
try{var pj=JSON.parse(localStorage.getItem('xs_pj')||'{}');var kk2=Object.keys(pj);if(kk2.length){var mine=await sb.from('docs').select('id,data').eq('col','gm').eq('data->>uid',me.id).limit(200);var stm={};(mine.data||[]).forEach(function(x){stm[x.data.gr]=x.data.st});var ch=false;var todo=[];kk2.forEach(function(gid){var s=stm[gid];if(s==='ok'||!s){ch=true;todo.push({gid:gid,ok:s==='ok'});delete pj[gid]}});if(ch)localStorage.setItem('xs_pj',JSON.stringify(pj));todo.forEach(function(it){setTimeout(async function(){try{var nm=(D.groups[it.gid]||{}).name;if(!nm){var q=await sb.from('docs').select('id,data').eq('col','gr').eq('id',it.gid).limit(1);if(q.data&&q.data[0]){nm=q.data[0].data.name;D.groups[it.gid]=q.data[0].data}}toast(it.ok?('تم قبولك في جروب '+(nm||'')):('طلب انضمامك لـ '+(nm||'جروب')+' اترفض'))}catch(e){}},900)})}}catch(e){}
return rows.length}catch(e){return -1}}
function grReqAll(){var out=[];Object.keys(D.gm).forEach(function(k){var m=D.gm[k];if(!m||m.st!=='pending')return;var g=D.groups[m.gr];if(!g)return;var mine=false;Object.keys(D.gm).forEach(function(k2){var m2=D.gm[k2];if(m2&&m2.gr===m.gr&&m2.uid===me.id&&(m2.role==='owner'||m2.role==='admin'))mine=true});if(mine)out.push({k:k,m:m,g:g})});return out}
function grReqBox(box){if(!box)return;var list=grReqAll();if(!list.length){if(!D.reqLoad){D.reqLoad=1;loadReq().then(function(){D.reqLoad=0;try{if(grReqAll().length)grReqBox(box)}catch(e){}})}box.innerHTML='';return}var h=`<div class='card'><b>طلبات انضمام للجروبات (${list.length})</b>`;list.forEach(function(o){h+=`<div style='display:flex;align-items:center;gap:8px;padding:8px 0;border-top:1px solid var(--line)'><b style='flex:1;font-size:13px'>${esc(pname(o.m.uid))}</b><small style='color:var(--tx2);font-size:11px'>${esc(o.g.name||'')}</small><button class='pgx-btn' data-nacc='${o.k}'>قبول</button><button class='pgx-btn2 pgx-danger' data-ndec='${o.k}'>رفض</button></div>`});h+=`</div>`;box.innerHTML=h;box.querySelectorAll('[data-nacc]').forEach(function(b){b.onclick=async function(){var k=b.getAttribute('data-nacc');var m=D.gm[k];if(!m)return;var rr=await rpcCall('gr_respond',{p_gr:m.gr,p_member:m.uid,p_accept:true});if(rr&&rr.error){toast('مش مسموح');return}m.st='ok';grReqBox(box);try{rerender()}catch(e){}}});box.querySelectorAll('[data-ndec]').forEach(function(b){b.onclick=async function(){var k=b.getAttribute('data-ndec');var m=D.gm[k];if(!m)return;var rr=await rpcCall('gr_respond',{p_gr:m.gr,p_member:m.uid,p_accept:false});if(rr&&rr.error){toast('مش مسموح');return}delete D.gm[k];grReqBox(box);try{rerender()}catch(e){}}});}
/* ---------- إعادة الرسم ---------- */
function rerender(){
 if($('#v-page')&&!$('#v-page').hidden)renderPageDetail();
 else if($('#v-group')&&!$('#v-group').hidden)renderGroupDetail();
 if($('#v-pages')&&!$('#v-pages').hidden)renderPages();
 if($('#v-groups')&&!$('#v-groups').hidden)renderGroups();
}

/* ---------- الأحداث ---------- */
function bind(){
 $$('nav button[data-t="pages"],.mi[data-t="pages"]').forEach(b=>b.addEventListener('click',async()=>{if(!D.loaded)await loadAll();cur.pg=null;renderPages()}));
 $$('nav button[data-t="groups"],.mi[data-t="groups"]').forEach(b=>b.addEventListener('click',async()=>{if(!D.loaded)await loadAll();cur.gr=null;renderGroups()}));
 const pc=$('#pgCreate');if(pc)pc.onclick=()=>pageForm(null);
 const gc=$('#grCreate');if(gc)gc.onclick=()=>groupForm(null);
 const ps=$('#pgSearch');if(ps)ps.oninput=e=>{cur.pq=e.target.value.trim();renderPages()};
 const gs=$('#grSearch');if(gs)gs.oninput=e=>{cur.gq=e.target.value.trim();renderGroups()};
 $$('#pgxTabsP button').forEach(b=>b.onclick=()=>{cur.ptab=b.dataset.pt;renderPages()});
 $$('#pgxTabsG button').forEach(b=>b.onclick=()=>{cur.gtab=b.dataset.gt;renderGroups()});
 document.addEventListener('click',async e=>{
  const t=e.target;let x;
  if(x=t.closest('[data-pgf]')){await toggleFollowPage(x.dataset.pgf)}
  else if(x=t.closest('[data-pguf]')){await toggleFollowPage(x.dataset.pguf)}
  else if(x=t.closest('[data-grj]')){await joinGroup(x.dataset.grj)}
  else if(x=t.closest('[data-grlv]')){await leaveGroup(x.dataset.grlv)}
    else if(x=t.closest('[data-grshare]')){grShare(x.dataset.grshare)}
  else if(x=t.closest('[data-cpk]')){const cmp=x.closest('.cmp');const r=cmp&&cmp.querySelector('.cmrxs');if(r)r.hidden=!r.hidden}
  else if(x=t.closest('[data-ce]')){await reactComment(x.dataset.ce,x.dataset.g==='1',x.dataset.e)}
  else if(x=t.closest('[data-cmt]')){const pid2=x.dataset.cmt;CMOPEN[pid2]=!CMOPEN[pid2];const card=x.closest('.pgx-post');const list=card&&card.querySelector('.pgx-cms');if(list){list.hidden=!CMOPEN[pid2];if(CMOPEN[pid2]){const inp=card.querySelector('.pgx-cmrow input');inp&&inp.focus()}}}
  else if(x=t.closest('[data-pk]')){const card=x.closest('.pgx-post');const r=card&&card.querySelector('.pgx-rxs');if(r)r.hidden=!r.hidden}
  else if(x=t.closest('[data-pe]')){await reactPost(x.dataset.pe,x.dataset.g==='1',x.dataset.e)}
  else if(x=t.closest('[data-cms]')){await sendComment(x.dataset.cms,x.dataset.g==='1',x.closest('.pgx-post'))}
  else if(x=t.closest('[data-pdel]')){if(await xcf('تحذف المنشور؟','مش هتقدر ترجعه تاني.','احذف المنشور'))await deletePost(x.dataset.pdel,x.dataset.g==='1')}
  else if(x=t.closest('[data-pgadm]')){const k=x.dataset.pgadm;const r=await rpcCall('pg_set_role',{p_pg:cur.pg,p_member:D.pgm[k].uid,p_role:'admin'});if(r.error)return;D.pgm[k].role='admin';if(DEMO)await putDoc('pgm',k,D.pgm[k]);pageAdmins()}
  else if(x=t.closest('[data-pgunadm]')){const k=x.dataset.pgunadm;const r=await rpcCall('pg_set_role',{p_pg:cur.pg,p_member:D.pgm[k].uid,p_role:'follower'});if(r.error)return;D.pgm[k].role='follower';if(DEMO)await putDoc('pgm',k,D.pgm[k]);pageAdmins()}
  else if(x=t.closest('[data-gracc]')){const k=x.dataset.gracc;const r=await rpcCall('gr_respond',{p_gr:cur.gr,p_member:D.gm[k].uid,p_accept:true});if(r.error)return;D.gm[k].st='ok';if(DEMO)await putDoc('gm',k,D.gm[k]);snd2('like');groupReqs();renderGroupDetail()}
  else if(x=t.closest('[data-grdec]')){const k=x.dataset.grdec;const r=await rpcCall('gr_respond',{p_gr:cur.gr,p_member:D.gm[k].uid,p_accept:false});if(r.error)return;if(DEMO)await delDoc('gm',k);delete D.gm[k];groupReqs();renderGroupDetail()}
  else if(x=t.closest('[data-grm]')){const k=x.dataset.grm;const r=await rpcCall('gr_remove_member',{p_gr:cur.gr,p_member:D.gm[k].uid});if(r.error)return;if(DEMO)await delDoc('gm',k);delete D.gm[k];groupMembers();renderGroupDetail()}
  else if(x=t.closest('#pgBack')){cur.pg=null;go('pages');renderPages()}
  else if(x=t.closest('#grBack')){cur.gr=null;go('groups');renderGroups()}
  else if(x=t.closest('#pgEdit')){pageForm(D.pages[cur.pg])}
  else if(x=t.closest('#grEdit')){groupForm(D.groups[cur.gr])}
  else if(x=t.closest('[data-pgt]')){cur.ptab2=x.dataset.pgt;renderPageDetail()}
  else if(x=t.closest('#pgShare')){sharePage(cur.pg)}
  else if(x=t.closest('#pgStats')){pageStats(cur.pg)}
  else if(x=t.closest('[data-pgnew]')){pageForm(null)}
  else if(x=t.closest('#pgInbox')){if(window.openPageInbox)window.openPageInbox(cur.pg)}
  else if(x=t.closest('[data-pgmsg]')){if(window.openPageChat)window.openPageChat(x.dataset.pgmsg)}
  else if(x=t.closest('#pgAdmins')){pageAdmins()}
  else if(x=t.closest('#grMembers')){groupMembers()}
  else if(x=t.closest('#grReqs')){groupReqs()}
  else if(x=t.closest('#pgDelete')){await deletePage()}
  else if(x=t.closest('#grDelete')){await deleteGroup()}
  else if(x=t.closest('#pfSave')){await savePage(x.dataset.pid||null)}
  else if(x=t.closest('#gfSave')){await saveGroup(x.dataset.gid||null)}
  else if(x=t.closest('#pfCancel,#gfCancel,#ovClose')){closeOv()}
  else if(x=t.closest('#pgxPub')){await publish()}
  else if(x=t.closest('#pgxImg')){pickFile(f=>{const ty=f.type||'',isV=ty.startsWith('video'),isI=ty.startsWith('image');
   if(!isV&&!isI){toast('اختار صورة أو فيديو');return}
   if(isV&&!/^video\/(mp4|webm|quicktime)$/.test(ty)){toast('صيغة الفيديو مش مدعومة. استخدم MP4 أو MOV أو WebM');return}
   if(f.size>VMAX){toast('الملف أكبر من 50 ميجا ('+mb(f.size)+' ميجا). قصّه أو اختار أصغر');return}
   PFILE=f;$('#pgxPrev').textContent=(isV?'🎬 ':'🖼️ ')+f.name+' · '+mb(f.size)+' ميجا'})}
  else if(x=t.closest('[data-file]')){pickFile(f=>{if(x.dataset.file==='pfAv'||x.dataset.file==='gfAv')FAV=f;else FCV=f;const s=$('#'+x.dataset.file+'Name');if(s)s.textContent=f.name})}
  else if(x=t.closest('.pgx-card[data-pg]')){cur.pg=x.dataset.pg;go('page');renderPageDetail()}
  else if(x=t.closest('.pgx-card[data-gr]')){cur.gr=x.dataset.gr;go('group');renderGroupDetail()}
 },true);
 document.addEventListener('change',async e=>{
  const t=e.target;
  if(t.matches('[data-grole]')){const k=t.dataset.grole;const r=await rpcCall('gr_set_role',{p_gr:cur.gr,p_member:D.gm[k].uid,p_role:t.value});if(r.error){groupMembers();return}D.gm[k].role=t.value;if(DEMO)await putDoc('gm',k,D.gm[k]);toast('اتغير الدور');groupMembers()}
 },true);
}
function pickFile(cb){const i=document.createElement('input');i.type='file';i.accept='image/*,video/*';i.onchange=()=>{if(i.files&&i.files[0]){const f=i.files[0];(window.xvPrep?window.xvPrep(f):Promise.resolve(f)).then(g=>{if(g)cb(g)})}};i.click()}


/* ---------- دمج الرئيسية: منشورات الصفحات المتابَعة والجروبات المنضم إليها (v56) ---------- */
function myPageFollows(){const s=new Set();Object.values(D.pgm).forEach(m=>{if(m.uid===me.id&&m.pg)s.add(m.pg)});Object.keys(D.pages).forEach(id=>{if(D.pages[id].uid===me.id)s.add(id)});return s}
function myGroups(){const s=new Set();Object.values(D.gm).forEach(m=>{if(m.uid===me.id&&m.gr&&(m.st==='ok'||m.st==='owner'))s.add(m.gr)});Object.keys(D.groups).forEach(id=>{if(D.groups[id].uid===me.id)s.add(id)});return s}
function pgFeedCard(pid,p){
 const wrap=document.createElement('div');wrap.className='pgx-feedcard';wrap.setAttribute('data-pid',pid);wrap.setAttribute('data-gpts',p.ts);
 const body=document.createElement('div');body.innerHTML=postCard(pid,p,false,true);
 const post=body.firstElementChild;
 if(post){const av=post.querySelector('.pgx-pav');const nd=av&&av.nextElementSibling;
  if(av&&nd){const h=document.createElement('div');h.className='pgx-fhead';h.setAttribute('data-pgopen',p.pg);
   post.insertBefore(h,av);h.appendChild(av);h.appendChild(nd)}}
 wrap.appendChild(body);return wrap;
}
function grpFeedCard(pid,p){
 const g=D.groups[p.gr]||{name:'جروب'};
 const wrap=document.createElement('div');wrap.className='pgx-feedcard';wrap.setAttribute('data-pid',pid);wrap.setAttribute('data-gpts',p.ts);
 const h=document.createElement('div');h.className='pgx-fhead pgx-ghead';h.setAttribute('data-gropen',p.gr);
 h.innerHTML=avHtml(g.name,g.av,'pgx-pav')+'<div><b>'+esc(g.name)+'</b><small>جروب · '+ago(p.ts)+'</small></div>';
 wrap.appendChild(h);
 const mem=document.createElement('div');mem.className='pgx-memline';mem.innerHTML='\u{1F464} <span class="pgx-ulink" data-uopen="'+esc(p.uid)+'">'+esc(pname(p.uid))+'</span>';
 wrap.appendChild(mem);
 const body=document.createElement('div');body.innerHTML=postCard(pid,p,true,true);
 const post=body.firstElementChild;
 if(post){const av=post.querySelector('.pgx-pav');const nd=av&&av.nextElementSibling;if(av)av.remove();if(nd)nd.remove()}
 wrap.appendChild(body);return wrap;
}
function insertCard(feed,wrap,ts){
 let ref=null;const kids=feed.children;
 for(let i=0;i<kids.length;i++){const k=kids[i];let kts=null;
  if(k.dataset&&k.dataset.id&&S.posts[k.dataset.id])kts=S.posts[k.dataset.id].ts;
  else if(k.dataset&&k.dataset.gpts)kts=+k.dataset.gpts;
  if(kts!==null&&kts<ts){ref=k;break}}
 feed.insertBefore(wrap,ref);
}
function feedAugment(){
 const feed=$('#feed');if(!feed||!D.loaded)return;
 const fpg=myPageFollows(),mgr=myGroups();
 const isFw=(typeof FEED!=='undefined'&&FEED==='fw');
 const blocked=function(uid){try{return typeof BLK!=='undefined'&&BLK.has(uid)}catch(e){return false}};
 const canSee=function(p){return !blocked(p.uid)&&!(p.exp&&p.exp<Date.now())&&(p.ts<=Date.now()||p.uid===me.id)};
 Array.from(feed.querySelectorAll('article[data-id]')).forEach(a=>{
  const p=S.posts[a.dataset.id];if(!p||!p.pg)return;
  if(!fpg.has(p.pg)&&p.uid!==me.id){a.remove();return}
  a.replaceWith(pgFeedCard(a.dataset.id,p));
 });
 Array.from(feed.querySelectorAll('.pgx-feedcard[data-pid]')).forEach(a=>{
  const p=S.posts[a.dataset.pid];if(!p||!p.pg)return;
  if(!fpg.has(p.pg)&&p.uid!==me.id){a.remove();return}
  a.replaceWith(pgFeedCard(a.dataset.pid,p));
 });
 if(isFw){
  Object.keys(S.posts).forEach(pid=>{const p=S.posts[pid];
   if(!p||!p.pg||!fpg.has(p.pg)||!canSee(p))return;
   if(feed.querySelector('[data-pid="'+pid+'"]'))return;
   insertCard(feed,pgFeedCard(pid,p),p.ts);
  });
  return;
 }
 const gps=Object.entries(D.gp).filter(function(en){const p=en[1];return p&&p.gr&&mgr.has(p.gr)&&canSee(p)});
 if(gps.length&&feed.children.length===1&&!feed.querySelector('article')&&!feed.querySelector('.pgx-feedcard'))feed.innerHTML='';
 gps.sort((a,b)=>b[1].ts-a[1].ts).forEach(function(en){
  const pid=en[0],p=en[1];
  const old=feed.querySelector('.pgx-feedcard[data-pid="'+pid+'"]');if(old)old.remove();
  insertCard(feed,grpFeedCard(pid,p),p.ts);
 });
}
const _rr=rerender;rerender=function(){_rr();try{feedAugment()}catch(e){}};
document.addEventListener('click',async e=>{const t=e.target;let x;
 if(x=t.closest('[data-pgopen]')){if(!D.loaded)await loadAll();cur.pg=x.getAttribute('data-pgopen');go('page');renderPageDetail()}
 else if(x=t.closest('[data-gropen]')){if(!D.loaded)await loadAll();cur.gr=x.getAttribute('data-gropen');go('group');renderGroupDetail()}
 else if(x=t.closest('[data-rpshare]')){if(window.XRepost)window.XRepost(x.getAttribute('data-rpshare'))}
 else if(x=t.closest('[data-uopen]')){if(typeof openUser==='function')openUser(x.getAttribute('data-uopen'))}
},true);

/* ---------- تشغيل ---------- */
function init(){
 window.__pgName=function(pid){const p=D.pages[pid];return p?p.name:null};
 const secP=$('#v-pages'),secG=$('#v-groups');
 if(secP)secP.innerHTML='<div class="pgx-head"><h2>الصفحات</h2><button class="pgx-btn" id="pgCreate">+ إنشاء صفحة</button></div>'+
  '<input id="pgSearch" class="pgx-search" placeholder="ابحث عن صفحة...">'+
  '<div class="pgx-tabs" id="pgxTabsP"><button data-pt="discover" class="on">اكتشف</button><button data-pt="mine">صفحاتي</button></div>'+
  '<div id="pgList"></div>';
 if(secG)secG.innerHTML='<div class="pgx-head"><h2>الجروبات</h2><button class="pgx-btn" id="grCreate">+ إنشاء جروب</button></div>'+
  '<input id="grSearch" class="pgx-search" placeholder="ابحث عن جروب...">'+
  '<div class="pgx-tabs" id="pgxTabsG"><button data-gt="discover" class="on">اكتشف</button><button data-gt="mine">جروباتي</button></div>'+
  '<div id="grList"></div>';
 if(!$('#v-page')){const s=document.createElement('section');s.className='view';s.id='v-page';s.hidden=true;s.innerHTML='<div id="pgDetail"></div>';secP?secP.after(s):document.body.appendChild(s)}
 if(!$('#v-group')){const s=document.createElement('section');s.className='view';s.id='v-group';s.hidden=true;s.innerHTML='<div id="grDetail"></div>';$('#v-page')?$('#v-page').after(s):document.body.appendChild(s)}
 bind();
 if(typeof window.paint==='function'&&!window.paint.__pgx){const _p=window.paint;const w=function(force){_p.call(this,force);try{feedAugment()}catch(e){}};w.__pgx=1;window.paint=w}
 setTimeout(async()=>{try{if(!D.loaded)await loadAll();if(typeof draw==='function')draw();feedAugment()}catch(e){}},800);
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();

/* ===== ريلز حقيقي (v89 معاينة): فيديوهات عامة فقط ===== */
const RL={items:[],t:0,sound:(function(){try{return localStorage.getItem('xrlsnd')==='1'}catch(e){return false}})(),obs:null,cmPid:'',cmG:false,cmCard:null,tapT:null,tapN:0};
async function seedVideos(){
 if(D.gp.gpv1)return;
 const now=Date.now(),H=36e5,a='00000000-0000-4000-8000-0000000000a1',b='00000000-0000-4000-8000-0000000000b2';
 if(!D.pages.pg1||!D.groups.gr1)return;
 const rows=[
  ['posts','ppv1',{uid:a,pg:'pg1',x:'ريل من صفحة عامة (بيانات تجريبية)',m:{k:'v',id:'demovid1'},ts:now-3*H}],
  ['gp','gpv1',{uid:b,gr:'gr1',x:'ريل من جروب عام (بيانات تجريبية)',m:{k:'v',id:'demovid2'},ts:now-2*H}],
  ['gp','gpv2',{uid:me.id,gr:'gr3',x:'فيديو جروب مقفول: لازم ما يظهرش في الريلز',m:{k:'v',id:'demovid1'},ts:now-1*H}],
  ['gp','gpv3',{uid:b,gr:'gr2',x:'فيديو جروب مقفول تاني: لازم ما يظهرش في الريلز',m:{k:'v',id:'demovid2'},ts:now-1*H}],
  ['posts','upv1',{uid:b,x:'فيديو من بروفايل عام (بيانات تجريبية) — ده كابشن طويل شوية عشان تشوف زر «المزيد» وهو بيفتح النص كله بدل ما يقطع سطرين.',m:{k:'v',id:'demovid2'},visibility:'public',ts:now-4*H}],
  ['posts','upv2',{uid:b,x:'فيديو للمتابعين بس: لازم ما يظهرش في الريلز',m:{k:'v',id:'demovid1'},visibility:'followers',ts:now-4*H}]
 ];
 for(const r of rows){await putDoc(r[0],r[1],r[2]);if(r[0]==='posts')S.posts[r[1]]=r[2];else if(r[0]==='cm')S.cm[r[1]]=r[2];else if(r[0]==='gcm')D.gcm[r[1]]=r[2];else D.gp[r[1]]=r[2]}
 const dmc1={pid:'ppv1',uid:b,x:'ريل تحفة 🔥',ts:now-30*60000},dmc2={pid:'ppv1',uid:me.id,x:'تسلم إيدك 👌',ts:now-20*60000},dmc3={pid:'gpv1',uid:a,x:'أحلى ريل في الجروب',ts:now-25*60000};
 await putDoc('cm','cmpv1',dmc1);S.cm.cmpv1=dmc1;await putDoc('cm','cmpv2',dmc2);S.cm.cmpv2=dmc2;await putDoc('gcm','gcmpv1',dmc3);D.gcm.gcmpv1=dmc3;
}
function sigUrl(id){
 if(window.DEMO_MEDIA&&DEMO_MEDIA[id])return Promise.resolve(DEMO_MEDIA[id]);
 if(UC[id])return Promise.resolve(UC[id]);
 return sb.storage.from('media').createSignedUrl(id,3600).then(r=>{if(r.error||!r.data||!r.data.signedUrl)return '';UC[id]=r.data.signedUrl;return UC[id]}).catch(()=>'');
}
async function rlCollect(){
 let posts=[],gps=[],grs={};
 if(DEMO){posts=Object.entries(S.posts||{}).map(([id,p])=>({id,p}));gps=Object.entries(D.gp).map(([id,p])=>({id,p}));grs=D.groups}
 else{
  const _rl=await Promise.all([
   sb.from('docs').select('id,data').eq('col','posts').eq('data->m->>k','v').order('ts',{ascending:false}).limit(40),
   sb.from('docs').select('id,data').eq('col','gp').eq('data->m->>k','v').order('ts',{ascending:false}).limit(40)
  ]);
  const a=_rl[0],b=_rl[1];
  posts=(a.data||[]).map(x=>({id:x.id,p:x.data}));gps=(b.data||[]).map(x=>({id:x.id,p:x.data}));
  const gids=[...new Set(gps.map(x=>x.p.gr).filter(Boolean))];
  if(gids.length){const g=await sb.from('docs').select('id,data').eq('col','gr').in('id',gids);(g.data||[]).forEach(x=>{grs[x.id]=x.data;D.groups[x.id]=x.data})}
 }
 const now=Date.now(),out=[];
 posts.forEach(({id,p})=>{if(!p||!p.m||p.m.k!=='v'||!p.m.id)return;if((p.visibility||'public')!=='public')return;if(p.exp&&Number(p.exp)<=now)return;if(p.ts>now)return;out.push({id,g:0,p,src:p.pg?{t:'pg',id:p.pg}:{t:'u',id:p.uid}})});
 gps.forEach(({id,p})=>{if(!p||!p.m||p.m.k!=='v'||!p.m.id)return;const g=grs[p.gr];if(!g||g.priv!=='public')return;out.push({id,g:1,p,src:{t:'gr',id:p.gr}})});
 out.sort((x,y)=>(y.p.ts||0)-(x.p.ts||0));
 try{if(typeof need==='function')await need([...new Set(out.map(i=>i.p.uid))])}catch(e){}
 return out.slice(0,30);
}
async function rlCounts(items){
 if(DEMO||!items.length)return;
 const i0=items.filter(i=>!i.g).map(i=>i.id),i1=items.filter(i=>i.g).map(i=>i.id);
 if(i0.length){const r=await sb.from('docs').select('id,data').eq('col','rx').in('data->>pid',i0);(r.data||[]).forEach(x=>S.rx[x.id]=x.data)}
 if(i1.length){const r=await sb.from('docs').select('id,data').eq('col','grx').in('data->>pid',i1);(r.data||[]).forEach(x=>D.grx[x.id]=x.data)}
 if(i0.length){const c=await sb.from('docs').select('id,data').eq('col','cm').in('data->>pid',i0);(c.data||[]).forEach(x=>S.cm[x.id]=x.data)}
 if(i1.length){const c=await sb.from('docs').select('id,data').eq('col','gcm').in('data->>pid',i1);(c.data||[]).forEach(x=>D.gcm[x.id]=x.data)}
}
function rlFwState(kind,tid){
 if(!tid)return 'own';
 if(kind==='pg'){try{const r=(typeof pgMyRole==='function')?pgMyRole(tid):null;if(r==='owner'||r==='admin')return 'own';return D.pgm[tid+'_'+kk(me.id)]?'ok':'none'}catch(e){return 'none'}}
 if(tid===me.id)return 'own';
 const d=S.fw[kk(me.id)+'_'+kk(tid)];return !d?'none':(d.st==='pending'?'pending':'ok');
}
function rlIsPriv(uid){try{if(uid===me.id)return !!(me&&me.private);const p=(typeof N!=='undefined'&&N[uid])||null;return !!(p&&p.private)}catch(e){return false}}
function rlFwBtn(kind,tid){
 const st=rlFwState(kind,tid);
 if(st==='own')return '';
 if(st==='ok')return '<span class="rl-fw2 on">متابع ✓</span>';
 return '<button class="rl-fw2'+(st==='pending'?' pend':'')+'" data-rlfw="1" data-rlfk="'+esc(kind)+'" data-rlft="'+esc(tid)+'">'+(st==='pending'?'تم الطلب':'متابعة')+'</button>';
}
function rlFwSync(kind,tid){
 try{
  const q='.rl-fws[data-rlfk="'+kind+'"][data-rlft="'+tid+'"]';
  document.querySelectorAll(q).forEach(function(s){s.innerHTML=rlFwBtn(kind,tid)});
 }catch(e){}
}
async function rlFollow(btn){
 const kind=btn.dataset.rlfk,tid=btn.dataset.rlft;if(!kind||!tid)return;
 try{
  if(kind==='pg'){
   const k=tid+'_'+kk(me.id);
   if(D.pgm[k]){await delDoc('pgm',k);delete D.pgm[k];toast('اتلغت متابعة الصفحة')}
   else{const g=rlGate('fw');if(!g.ok){toast('استنى لحظة قبل ما تتابع حد تاني');return}const d={pg:tid,uid:me.id,role:'follower',st:'ok',ts:Date.now()};const r=await putDoc('pgm',k,d);if(r&&r.error){toast('تعذّر الحفظ');return}D.pgm[k]=d;toast('بقيت بتتابع الصفحة');snd2('like')}
  }else{
   const k=kk(me.id)+'_'+kk(tid);
   if(S.fw[k]){await delDoc('fw',k);delete S.fw[k];toast('اتلغت المتابعة')}
   else{
    const g=rlGate('fw');if(!g.ok){toast('استنى لحظة قبل ما تتابع حد تاني');return}
    const v={a:me.id,b:tid,ts:Date.now()};
    if(rlIsPriv(tid))v.st='pending';
    const r=await putDoc('fw',k,v);if(r&&r.error){toast('تعذّر الحفظ');return}
    S.fw[k]=v;
    toast(v.st==='pending'?'اتبعت طلب متابعة لـ'+pname(tid):'بقيت بتتابع '+pname(tid));snd2('like');
   }
  }
 }catch(e){toast('تعذّر الحفظ')}
 rlFwSync(kind,tid);
}
function rlCard(it){
 const p=it.p,store=it.g?D.grx:S.rx,mine=store[it.id+'_'+kk(me.id)];
 const cnt=Object.values(store).filter(r=>r.pid===it.id).length;
 const cstore=it.g?D.gcm:S.cm,ccnt=Object.values(cstore||{}).filter(r=>r.pid===it.id).length;
 let name,sub='',av='',fk='',ft='';
 if(it.src.t==='pg'){const pg=D.pages[it.src.id];name=pg?pg.name:'صفحة';av=pg&&(pg.av||pg.avatar||pg.img);fk='pg';ft=it.src.id}
 else if(it.src.t==='gr'){const gr=D.groups[it.src.id];name=pname(it.p.uid);sub='في '+((gr&&gr.name)||'جروب');const pr2=(typeof N!=='undefined'&&N[it.p.uid])||{};av=pr2.av||pr2.avatar||pr2.img;fk='u';ft=it.p.uid}
 else{name=pname(it.p.uid);const pr=(typeof N!=='undefined'&&N[it.p.uid])||{};av=pr.av||pr.avatar||pr.img;fk='u';ft=it.p.uid}
 let avh='';try{avh=(typeof avHtml==='function')?avHtml(name,av,'rl-av'):''}catch(e){avh=''}
 const longx=p.x&&String(p.x).length>64;
 const cap=p.x?('<p data-xcap="1">'+esc(p.x)+'</p>'+(longx?'<button class="xr-more" data-xmore="1">المزيد</button>':'')):'';
 return '<div class="reel xreel" data-xid="'+esc(it.id)+'" data-xg="'+it.g+'" data-xst="'+it.src.t+'" data-xsi="'+esc(it.src.id)+'"><video class="xr-v" muted loop playsinline preload="none" data-mid="'+esc(p.m.id)+'"></video><div class="xr-ld">جاري التحميل…</div><div class="rl-prog"><i></i></div><button class="xr-snd" data-xsnd="1" aria-label="الصوت">'+(RL.sound?'🔊':'🔇')+'</button><div class="rl-rail"><button data-xrl="1" class="'+(mine?'on':'')+'">'+(mine?esc(mine.e):'❤️')+'<small>'+cnt+'</small></button><button data-xcm="1"><svg class="si"><use href="#i-comment"/></svg><small>'+(ccnt||'')+'</small></button><button data-xsh="1"><svg class="si"><use href="#i-share"/></svg><small>شير</small></button><button data-xrs="1"><svg class="si"><use href="#i-globe"/></svg><small>المصدر</small></button></div><div class="rl-cap"><div class="rl-au"><span class="rl-avw" data-xrs="1">'+avh+'</span><span class="rl-aui" data-xrs="1"><b>'+esc(name)+'</b>'+vbn(ft,fk==='pg'?'p':'u')+'<small class="xr-sub">'+esc([sub,ago(p.ts)].filter(Boolean).join(' · '))+'</small></span>'+'<span class="rl-fws" data-rlfk="'+esc(fk)+'" data-rlft="'+esc(ft)+'">'+rlFwBtn(fk,ft)+'</span>'+'</div>'+cap+'</div></div>';
}
function rlObserve(root){
 if(RL.obs)RL.obs.disconnect();
 var cards=[].slice.call(root.querySelectorAll('.xreel'));
 function release(v){try{v.pause();v.removeAttribute('src');v.load()}catch(e){}}
 RL.obs=new IntersectionObserver(function(es){es.forEach(async function(e){
  var card=e.target,v=card.querySelector('video');if(!v)return;
  if(e.isIntersecting&&e.intersectionRatio>=.6){
   var idx=cards.indexOf(card);
   cards.forEach(function(c,i){
     var cv=c.querySelector('video');if(!cv||cv===v)return;
     cv.pause();
     if(Math.abs(i-idx)>1)release(cv);
   });
   if(!v.getAttribute('src')){const u=await sigUrl(v.dataset.mid);if(!u){var ld=card.querySelector('.xr-ld');if(ld)ld.textContent='الفيديو مش متاح';return}v.src=u}
   v.muted=!RL.sound;if(!v.dataset.up){try{await v.play()}catch(er){}}
   var nxt=cards[idx+1];
   if(nxt){var nv=nxt.querySelector('video');if(nv&&!nv.getAttribute('src')){sigUrl(nv.dataset.mid).then(function(u){if(u&&!nv.getAttribute('src')&&Math.abs(cards.indexOf(nxt)-idx)<=1)nv.src=u}).catch(function(){})}}
  }else v.pause();
 })},{root:root,threshold:[0,.6,1]});
 cards.forEach(function(c){RL.obs.observe(c)});
 RL.items.slice(0,2).forEach(function(it){try{sigUrl(it.p.m.id)}catch(e){}});
}
async function rlShow(){
 const root=$('#v-reels');if(!root)return;
 if(!D.loaded){try{loadAll().catch(function(){})}catch(e){}}
 if(!RL.items.length||Date.now()-RL.t>20000){
  root.innerHTML='<div class="xr-empty">جاري تحميل الريلز…</div>';
  var _rlDone=false;
  var _rlGuard=setTimeout(function(){
    if(_rlDone)return;
    var r=document.getElementById('v-reels');
    if(r&&!r.querySelector('.xreel')){r.innerHTML='<div class="xr-empty"><b>التحميل واخد وقت</b><p>النت بطيء شوية.</p><button class="btn g" id="rlRetry" style="margin-top:10px">جرّب تاني</button></div>';var b=document.getElementById('rlRetry');if(b)b.onclick=function(){try{rlShow()}catch(e){}}}
  },9000);
  try{RL.items=await rlCollect();await rlCounts(RL.items)}catch(e){_rlDone=true;clearTimeout(_rlGuard);RL.items=[];root.innerHTML='<div class="xr-empty">تعذّر تحميل الريلز. جرّب تاني.</div>';return}
  _rlDone=true;clearTimeout(_rlGuard);
  RL.t=Date.now();
 }
 if($('#v-reels').hidden)return;
 root.innerHTML=RL.items.length?RL.items.map(rlCard).join(''):'<div class="xr-empty"><div class="xre-ic"><svg class="si"><use href="#i-film"/></svg></div><b>لسه مفيش ريلز</b><p>انشر فيديو من حسابك (عام) أو من صفحة أو جروب عام، وهيظهر هنا.</p></div>';
 root.scrollTop=0;if(RL.items.length)rlObserve(root);
 rlCmMount();
}
function rlStop(){const root=$('#v-reels');if(RL.obs)RL.obs.disconnect();if(root)root.querySelectorAll('video').forEach(v=>v.pause());try{rlCmClose()}catch(e){}}
async function rlReact(card){
 const id=card.dataset.xid,g=card.dataset.xg==='1',col=g?'grx':'rx',store=g?D.grx:S.rx,k=id+'_'+kk(me.id);
 if(store[k]){await delDoc(col,k);delete store[k]}
 else{const v={pid:id,uid:me.id,e:'❤️',ts:Date.now()};const r=await putDoc(col,k,v);if(r.error){toast('تعذّر التفاعل');return}store[k]=v}
 const it=RL.items.find(i=>i.id===id&&(i.g?1:0)===(g?1:0));const b=card.querySelector('[data-xrl]');
 if(b&&it){const m=store[k],n=Object.values(store).filter(r=>r.pid===id).length;b.className=m?'on':'';b.innerHTML=(m?esc(m.e):'❤️')+'<small>'+n+'</small>'}
 snd2('like');
}
function rlOpenSrc(card){
 const t=card.dataset.xst,id=card.dataset.xsi;
 if(t==='pg'){cur.pg=id;go('page');renderPageDetail()}
 else if(t==='gr'){cur.gr=id;go('group');renderGroupDetail()}
 else{const s=document.createElement('span');s.setAttribute('data-uopen',id);s.style.display='none';document.body.appendChild(s);s.click();s.remove()}
}
function rlCmStore(g){return g?D.gcm:S.cm}
function rlCmCount(pid,g){const st=rlCmStore(g)||{};return Object.values(st).filter(c=>c&&c.pid===pid).length}
function rlCmMount(){
 if(document.getElementById('xrcm'))return;
 const sh=document.createElement('div');sh.className='xrcm';sh.id='xrcm';sh.hidden=true;
 sh.innerHTML='<div class="xrcmb"><div class="xrcmh"><b>التعليقات</b><button class="xrcmx" aria-label="إغلاق">✕</button></div><div class="xrcml"></div><div class="xrcmi"><input placeholder="اكتب تعليقًا..." maxlength="300"><button class="xrcms">إرسال</button></div></div>';
 document.body.appendChild(sh);
 sh.addEventListener('click',ev=>{if(ev.target===sh)rlCmClose()});
 sh.querySelector('.xrcmx').onclick=rlCmClose;
 sh.querySelector('.xrcms').onclick=rlCmSend;
 sh.querySelector('input').addEventListener('keydown',ev=>{if(ev.key==='Enter'){ev.preventDefault();rlCmSend()}});
}
function rlCmPaint(){
 const sheet=document.getElementById('xrcm');if(!sheet||!RL.cmPid)return;
 const st=rlCmStore(RL.cmG)||{},list=sheet.querySelector('.xrcml');
 let rows=Object.entries(st).filter(([,c])=>c&&c.pid===RL.cmPid);
 try{if(typeof BLK!=='undefined')rows=rows.filter(([,c])=>!BLK.has(c.uid))}catch(e){}
 rows.sort((a,b)=>(a[1].ts||0)-(b[1].ts||0));
 list.innerHTML=rows.length?rows.map(([cid,c])=>'<div class="xrcmr"><b>'+esc(pname(c.uid))+'</b>'+vbn(c.uid,'u')+'<span>'+esc(c.x)+'</span><small>'+ago(c.ts)+'</small></div>').join(''):'<div class="xrcme">لسه مفيش تعليقات. كون أول واحد 👇</div>';
 const t=sheet.querySelector('.xrcmh b');if(t)t.textContent='التعليقات · '+rows.length;
}
function rlCmOpen(pid,g){
 RL.cmPid=pid;RL.cmG=!!g;
 try{RL.cmCard=document.querySelector('.xreel[data-xid="'+pid+'"]')}catch(e){RL.cmCard=null}
 rlCmMount();const sheet=document.getElementById('xrcm');if(!sheet)return;
 rlCmPaint();sheet.hidden=false;
 const root=$('#v-reels');if(root)root.querySelectorAll('video').forEach(v=>{try{v.pause()}catch(e){}});
 setTimeout(()=>{const i=sheet.querySelector('input');if(i)i.focus()},140);
}
function rlCmClose(){
 const sheet=document.getElementById('xrcm');if(sheet)sheet.hidden=true;
 if(RL.cmCard){const v=RL.cmCard.querySelector('video');if(v){v.muted=!RL.sound;v.play().catch(()=>{})}}
 RL.cmPid='';RL.cmCard=null;
}
function rlCmBadge(pid,g){
 let card=null;try{card=document.querySelector('.xreel[data-xid="'+pid+'"]')}catch(e){}
 if(!card)return;const b=card.querySelector('[data-xcm]');if(!b)return;
 const n=rlCmCount(pid,g);b.innerHTML='<svg class="si"><use href="#i-comment"/></svg><small>'+(n||'')+'</small>';
}
async function rlCmSend(){
 const sheet=document.getElementById('xrcm');if(!sheet||!RL.cmPid)return;
 const inp=sheet.querySelector('input');if(!inp)return;
 const v=(inp.value||'').trim();if(!v)return;
 const col=RL.cmG?'gcm':'cm',st=rlCmStore(RL.cmG);
 try{const gt=(typeof rlGate==='function')?rlGate('cm'):{ok:true};if(!gt.ok){toast(gt.msg);return}}catch(e){}
 const id=(typeof rid==='function')?rid():('c'+Date.now()+Math.random().toString(36).slice(2,7));
 const d={pid:RL.cmPid,uid:me.id,x:v,ts:Date.now()};
 let r;try{r=await putDoc(col,id,d)}catch(e){r={error:e}}
 if(r&&r.error){toast('تعذّر إرسال التعليق، جرّب تاني');return}
 st[id]=d;inp.value='';rlCmPaint();rlCmBadge(RL.cmPid,RL.cmG);snd2('send');
}
async function rlShare(card){
 const id=card.dataset.xid,t=card.dataset.xst;
 const it=RL.items.find(i=>i.id===id);const txt=(it&&it.p&&it.p.x)?it.p.x:'ريل على Xocial';
 const url=t==='u'?(location.origin+location.pathname+'#post='+encodeURIComponent(id)):'';
 try{
  if(navigator.share){await navigator.share(url?{title:'Xocial',text:txt,url:url}:{title:'Xocial',text:txt});snd2('share');return}
  if(url&&navigator.clipboard&&navigator.clipboard.writeText){await navigator.clipboard.writeText(url);toast('اتنسخ لينك الريل');snd2('share');return}
  toast('المشاركة مش متاحة على المتصفح ده');
 }catch(e){
  try{if(url&&navigator.clipboard&&navigator.clipboard.writeText){await navigator.clipboard.writeText(url);toast('اتنسخ لينك الريل');snd2('share')}else toast('المشاركة مش متاحة على المتصفح ده')}catch(er2){}
 }
}
function rlHeart(card){
 const d=document.createElement('div');d.className='xr-heart';d.textContent='❤️';card.appendChild(d);
 setTimeout(()=>{try{d.remove()}catch(e){}},720);
}
function rlBind(){
 const root0=$('#v-reels');if(root0&&!RL.cleared){root0.innerHTML='';RL.cleared=true}
 rlCmMount();
 const og=window.go;
 if(typeof og==='function'&&!og._xr){window.go=function(t){const r=og.apply(this,arguments);try{if(t==='reels')rlShow();else rlStop()}catch(e){}return r};window.go._xr=1}
 document.addEventListener('click',e=>{
  const root=$('#v-reels');if(!root||!root.contains(e.target))return;
  const card=e.target.closest('.xreel');if(!card)return;
  const fw3=e.target.closest('[data-rlfw]');if(fw3){rlFollow(fw3);return}
  if(e.target.closest('[data-xrl]')){rlReact(card);return}
  if(e.target.closest('[data-xrs]')){rlOpenSrc(card);return}
  if(e.target.closest('[data-xcm]')){rlCmOpen(card.dataset.xid,card.dataset.xg==='1');return}
  if(e.target.closest('[data-xsh]')){rlShare(card);return}
  if(e.target.closest('[data-xmore]')){const pp=card.querySelector('[data-xcap]'),bb=e.target.closest('[data-xmore]');if(pp){pp.classList.toggle('exp');bb.textContent=pp.classList.contains('exp')?'أقل':'المزيد'}return}
  if(e.target.closest('[data-xsnd]')){RL.sound=!RL.sound;try{localStorage.setItem('xrlsnd',RL.sound?'1':'0')}catch(er){}root.querySelectorAll('video').forEach(v=>{v.muted=!RL.sound});root.querySelectorAll('[data-xsnd]').forEach(b=>b.textContent=RL.sound?'🔊':'🔇');return}
  const v=card.querySelector('video');
  if(v&&e.target.closest('video')){
   const nw=Date.now();
   if(RL.tapT){clearTimeout(RL.tapT);RL.tapT=null}
   if(nw-(RL.tapN||0)<330){
    RL.tapN=0;rlHeart(card);
    const gg=card.dataset.xg==='1',st2=gg?D.grx:S.rx,k2=card.dataset.xid+'_'+kk(me.id);
    if(!st2[k2])rlReact(card);
    return;
   }
   RL.tapN=nw;
   RL.tapT=setTimeout(()=>{RL.tapT=null;if(v.paused){delete v.dataset.up;v.play().catch(()=>{})}else{v.dataset.up='1';v.pause()}},260);
  }
 },true);
 document.addEventListener('timeupdate',e=>{const v=e.target;if(!v||!v.classList||!v.classList.contains('xr-v'))return;const i=v.closest('.xreel').querySelector('.rl-prog i');if(i&&v.duration)i.style.width=(v.currentTime/v.duration*100)+'%';const l=v.closest('.xreel').querySelector('.xr-ld');if(l)l.style.display='none'},true);
 document.addEventListener('error',e=>{const v=e.target;if(v&&v.classList&&v.classList.contains('xr-v')){const l=v.closest('.xreel').querySelector('.xr-ld');if(l){l.style.display='flex';l.textContent='الفيديو مش متاح أو الصيغة مش مدعومة'}}},true);
}
window.XReelsDbg=function(){return RL.items.map(i=>i.id)};

async function openGroupDeepLink(gid){
 try{
  if(!gid)return false;
  if(!D.loaded){try{await loadAll()}catch(e){}}
  if(!D.groups[gid])return false;
  cur.gr=gid;go('groups');go('group');renderGroupDetail();
  var el=document.getElementById('grDetail');
  return !!(el&&el.innerHTML.length>50);
 }catch(e){return false}
}
rlBind();
return{loadAll:loadAll,reels:{show:rlShow,stop:rlStop},rerender:rerender,renderGroups:renderGroups,renderPages:renderPages,grReqBox:grReqBox,loadReq:loadReq,openGroupDeepLink:openGroupDeepLink};
})();

