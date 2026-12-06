
/* ============================================================
   Xocial UI v2 — عارض الصور + عارض القصص + لمسات الواجهة
   يعتمد على الدوال العامة الموجودة في التطبيق (S, me, MU, nm, grads, ago)
   ============================================================ */
(function(){
'use strict';
var q=function(s,r){return (r||document).querySelector(s)},
    qq=function(s,r){return [].slice.call((r||document).querySelectorAll(s))};
var REDUCED=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
function buzz(ms){try{navigator.vibrate&&navigator.vibrate(ms)}catch(e){}}
function T(fn,ms){return setTimeout(fn,ms)}

/* ---------- أيقونات SVG ---------- */
var P={
 heart:'<path d="M12 20.5s-7.5-4.7-7.5-9.4A4.1 4.1 0 0 1 12 8.4a4.1 4.1 0 0 1 7.5 2.7c0 4.7-7.5 9.4-7.5 9.4z"/>',
 comment:'<path d="M21 11.5a8.4 8.4 0 0 1-9 8.4 9 9 0 0 1-3.3-.7L3 21l1.9-5A8.4 8.4 0 1 1 21 11.5z"/>',
 share:'<path d="M4 12v7a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-7"/><path d="M12 15V3"/><path d="M7.5 7.5 12 3l4.5 4.5"/>',
 spark:'<path d="M12 3l1.8 4.9L18.7 9.7 13.8 11.5 12 16.4 10.2 11.5 5.3 9.7l4.9-1.8z"/><path d="M18.5 15.5l.8 2.2 2.2.8-2.2.8-.8 2.2-.8-2.2-2.2-.8 2.2-.8z"/>',
 image:'<rect x="3" y="4" width="18" height="16" rx="3"/><circle cx="9" cy="10" r="2"/><path d="M21 16.5 16.5 12 8 20"/>',
 x:'<path d="M6 6l12 12M18 6L6 18"/>',
 down:'<path d="M12 3v12"/><path d="M7 11l5 5 5-5"/><path d="M4 20h16"/>',
 up:'<path d="M12 21V9"/><path d="M7 13l5-5 5 5"/><path d="M4 4h16"/>',
 chevR:'<path d="M9 5l7 7-7 7"/>',
 chevL:'<path d="M15 5l-7 7 7 7"/>',
 dots:'<circle cx="5" cy="12" r="1.6"/><circle cx="12" cy="12" r="1.6"/><circle cx="19" cy="12" r="1.6"/>'
};
function ic(n){return '<svg viewBox="0 0 24 24" aria-hidden="true">'+(P[n]||P.dots)+'</svg>'}

/* ============================================================
   ١) عارض الصور
   ============================================================ */
var XV=null,XI={list:[],i:0,s:1,x:0,y:0,px:0,py:0,swiping:false,st:null,moved:0};
function xvBuild(){
  if(XV)return XV;
  XV=document.createElement('div');XV.id='xv';XV.hidden=true;
  XV.innerHTML=
   '<div class="stage"><div class="ldr"></div><img alt="" draggable="false"></div>'+
   '<div class="top"><span class="cnt">1 / 1</span><div class="tb">'+
     '<button class="dl" aria-label="تنزيل">'+ic('down')+'</button>'+
     '<button class="sh" aria-label="مشاركة">'+ic('share')+'</button>'+
     '<button class="x" aria-label="إغلاق">'+ic('x')+'</button></div></div>'+
   '<button class="arw prev" aria-label="السابق">'+ic('chevR')+'</button>'+
   '<button class="arw next" aria-label="التالي">'+ic('chevL')+'</button>'+
   '<div class="xvbar" hidden><span class="xvrx"></span><b class="xrn"></b><button class="xvcm">💬 تعليق <b class="xn"></b></button></div>'+
  '<div class="xvcs" hidden><div class="xvcsb"><div class="xvh"><b>التعليقات</b><button class="xvx" aria-label="إغلاق">✕</button></div><div class="xvl2"></div><div class="xvi"><input type="text" placeholder="اكتب تعليقًا..." maxlength="500"><button class="xvs">إرسال</button></div></div></div>'+
  '<div class="hint">اسحب للتقلب · دبل تاب للزوم · Esc للإغلاق</div>';
  document.body.appendChild(XV);
  var img=XV.querySelector('img'), stage=XV.querySelector('.stage');
  XV.querySelector('.x').onclick=function(){xvClose()};
  XV.querySelector('.xvx').onclick=function(){XV.querySelector('.xvcs').hidden=true};
  XV.querySelector('.xvcs').addEventListener('click',function(e){if(e.target===XV.querySelector('.xvcs'))XV.querySelector('.xvcs').hidden=true});
  XV.querySelector('.xvcm').onclick=function(){var s2=XV.querySelector('.xvcs');s2.hidden=!s2.hidden;if(!s2.hidden)xvCmsFill()};
  XV.querySelector('.xvs').onclick=xvSend;
  XV.querySelector('.xvi input').addEventListener('keydown',function(e){if(e.key==='Enter')xvSend()});
  XV.querySelector('.prev').onclick=function(){xvGo(XI.i-1)};
  XV.querySelector('.next').onclick=function(){xvGo(XI.i+1)};
  XV.querySelector('.dl').onclick=function(){xvDownload()};
  XV.querySelector('.sh').onclick=function(){xvShare()};
  img.addEventListener('load',function(){var l=XV.querySelector('.ldr');if(l)l.style.display='none'});
  img.addEventListener('error',function(){var l=XV.querySelector('.ldr');if(l)l.style.display='none'});

  /* عجلة الزوم */
  stage.addEventListener('wheel',function(e){
    e.preventDefault();
    var d=e.deltaY<0?1.14:1/1.14;
    XI.s=Math.min(6,Math.max(1,XI.s*d));
    if(XI.s===1){XI.x=0;XI.y=0}
    xvApply();
  },{passive:false});

  /* سحب / زوم بالإصبع */
  var pts={},startDist=0,startS=1;
  stage.addEventListener('pointerdown',function(e){
    if(e.pointerType==='mouse'&&e.button!==0)return;
    pts[e.pointerId]={x:e.clientX,y:e.clientY};
    var k=Object.keys(pts);
    if(k.length===1){XI.px=e.clientX;XI.py=e.clientY;XI.moved=0;XI.swiping=true;stage.classList.add('drag')}
    if(k.length===2){
      XI.swiping=false;
      var a=pts[k[0]],b=pts[k[1]];
      startDist=Math.hypot(a.x-b.x,a.y-b.y);startS=XI.s;
    }
  });
  stage.addEventListener('pointermove',function(e){
    if(!pts[e.pointerId])return;
    var k=Object.keys(pts);
    if(k.length===2){
      pts[e.pointerId]={x:e.clientX,y:e.clientY};
      var a=pts[k[0]],b=pts[k[1]],d=Math.hypot(a.x-b.x,a.y-b.y);
      if(startDist>0){XI.s=Math.min(6,Math.max(1,startS*(d/startDist)));xvApply()}
      return;
    }
    var dx=e.clientX-XI.px, dy=e.clientY-XI.py;
    XI.moved=Math.max(XI.moved,Math.abs(dx)+Math.abs(dy));
    if(XI.s>1){XI.x+=dx;XI.y+=dy;XI.px=e.clientX;XI.py=e.clientY;xvApply()}
    else if(XI.swiping){
      XV.querySelector('img').style.transform='translate3d('+(dx*0.35)+'px,'+(dy*0.35)+'px,0) scale(1)';
    }
  });
  function up(e){
    var dx=e.clientX-XI.px, dy=e.clientY-XI.py, k=Object.keys(pts);
    delete pts[e.pointerId];
    if(k.length>=2){XI.swiping=false;stage.classList.remove('drag');return}
    stage.classList.remove('drag');
    if(XI.s>1){xvApply();return}
    XV.querySelector('img').style.transform='';
    if(XI.moved>70&&Math.abs(dx)>Math.abs(dy)&&Math.abs(dx)>60){ dx<0?xvGo(XI.i+1):xvGo(XI.i-1); }
    else if(dy>110&&Math.abs(dy)>Math.abs(dx)){ xvClose(); }
    XI.swiping=false;
  }
  stage.addEventListener('pointerup',up);
  stage.addEventListener('pointercancel',function(e){delete pts[e.pointerId];stage.classList.remove('drag');xvApply()});

  /* دبل تاب */
  var lastTap=0;
  stage.addEventListener('click',function(e){
    var now=Date.now();
    if(now-lastTap<300){
      XI.s=XI.s>1?1:2.6;
      if(XI.s===1){XI.x=0;XI.y=0}
      xvApply();lastTap=0;return;
    }
    lastTap=now;
  });

  /* كيبورد */
  document.addEventListener('keydown',function(e){
    if(XV.hidden)return;
    if(e.key==='Escape'){xvClose()}
    else if(e.key==='ArrowLeft'){xvGo(XI.i+1)}
    else if(e.key==='ArrowRight'){xvGo(XI.i-1)}
    else if(e.key==='+'||e.key==='='){XI.s=Math.min(6,XI.s*1.2);xvApply()}
    else if(e.key==='-'){XI.s=Math.max(1,XI.s/1.2);if(XI.s===1){XI.x=0;XI.y=0}xvApply()}
  });
  return XV;
}
function xvRxFill(){
  var box=XV.querySelector('.xvrx');box.innerHTML='';
  var emos=(typeof E!=='undefined')?E:['👍','❤️','😂','😮','😢','😡'];
  emos.forEach(function(em){
    var b=document.createElement('button');b.type='button';b.dataset.e=em;b.textContent=em;
    b.onclick=function(){
      if(!XI.pid||typeof S==='undefined'||typeof put!=='function')return;
      var k=XI.pid+'_'+(typeof kk==='function'?kk(me.id):me.id);
      if(S.rx[k]&&S.rx[k].e===em)del('rx',k);else put('rx',k,{pid:XI.pid,uid:me.id,e:em,ts:Date.now()});
      setTimeout(xvBarRefresh,90);
    };
    box.appendChild(b);
  });
}
function xvBarRefresh(){
  if(!XV||!XI.pid||typeof S==='undefined')return;
  var pid=XI.pid,k=pid+'_'+(typeof kk==='function'?kk(me.id):me.id),my=S.rx[k];
  XV.querySelectorAll('.xvrx button').forEach(function(b){b.classList.toggle('on',!!(my&&my.e===b.dataset.e))});
  var n=Object.values(S.rx).filter(function(r){return r.pid===pid}).length;
  XV.querySelector('.xrn').textContent=n?(''+n):'';
  var cn=Object.values(S.cm).filter(function(c){return c.pid===pid}).length;
  XV.querySelector('.xvcm .xn').textContent=cn?(''+cn):'';
}
function xvCmsFill(){
  var l=XV.querySelector('.xvl2');if(!XI.pid)return;
  var h=(typeof cmx==='function')?cmx(XI.pid):'';
  l.innerHTML=h||'<div style="text-align:center;color:#8b98a5;padding:18px">مفيش تعليقات لسه — كن أول واحد يعلق</div>';
}
function xvSend(){
  var inp=XV.querySelector('.xvi input'),v=(inp.value||'').trim();
  if(!v||!XI.pid||typeof sendCm!=='function')return;
  sendCm(XI.pid,v);inp.value='';
  setTimeout(function(){xvBarRefresh();xvCmsFill()},90);
}
function xvApply(){
  var img=XV.querySelector('img');
  img.style.transform='translate3d('+XI.x+'px,'+XI.y+'px,0) scale('+XI.s+')';
  img.style.cursor=XI.s>1?'grab':'zoom-in';
}
function xvFill(){
  var img=XV.querySelector('img'), it=XI.list[XI.i]||{};
  var l=XV.querySelector('.ldr'); if(l)l.style.display='';
  img.style.transform='';XI.s=1;XI.x=0;XI.y=0;
  img.src=it.src;
  XV.querySelector('.cnt').textContent=(XI.i+1)+' / '+XI.list.length;
  XV.querySelector('.prev').style.display=XI.list.length>1?'':'none';
  XV.querySelector('.next').style.display=XI.list.length>1?'':'none';
  XV.querySelector('.hint').style.display=(XI.list.length>1&&!XI.pid)?'':'none';
  var nx=XI.list[XI.i+1],pv=XI.list[XI.i-1];
  if(nx){var a=new Image();a.src=nx.src}
  if(pv){var b=new Image();b.src=pv.src}
}
function xvGo(i){
  if(!XI.list.length)return;
  if(i<0||i>=XI.list.length)return;
  XI.i=i;xvFill();
}
function xvOpen(list,start,opts){
  if(!list||!list.length)return;
  xvBuild();
  try{var _pb=XV.querySelector('.xvpub');if(_pb)_pb.remove()}catch(e){}
  XI.list=list;XI.i=Math.max(0,Math.min(start||0,list.length-1));
  if(opts&&opts.simple)XV.classList.add('simple');else XV.classList.remove('simple');
  XI.pid=(opts&&opts.pid)||null;
  var bar=XV.querySelector('.xvbar');
  if(XI.pid&&typeof S!=='undefined'&&typeof put==='function'&&typeof me!=='undefined'&&me.id){bar.hidden=false;xvRxFill();xvBarRefresh()}else{bar.hidden=true}
  XV.querySelector('.xvcs').hidden=true;
  XV.hidden=false;
  document.body.style.overflow='hidden';
  requestAnimationFrame(function(){XV.classList.add('on')});
  xvFill();
}
function xvClose(){
  if(!XV||XV.hidden)return;
  XV.classList.remove('on');
  document.body.style.overflow='';
  T(function(){XV.hidden=true;XV.querySelector('img').src=''},180);
}
function xvName(){
  var it=XI.list[XI.i]||{};return it.name||('xocial-'+Date.now()+'.jpg');
}
function xvDownload(){
  var src=(XI.list[XI.i]||{}).src;if(!src)return;
  fetch(src,{mode:'cors'}).then(function(r){return r.blob()}).then(function(b){
    var u=URL.createObjectURL(b),a=document.createElement('a');
    a.href=u;a.download=xvName();document.body.appendChild(a);a.click();a.remove();
    T(function(){URL.revokeObjectURL(u)},5000);
    if(window.toast)toast('تم تنزيل الصورة');
  }).catch(function(){window.open(src,'_blank')});
}
function xvShare(){
  var src=(XI.list[XI.i]||{}).src;if(!src)return;
  if(navigator.share){navigator.share({url:src}).catch(function(){});return}
  if(navigator.clipboard){navigator.clipboard.writeText(src);if(window.toast)toast('تم نسخ رابط الصورة')}
}

/* جمع صور المنشور / الألبوم */
function imgsOfArticle(a){
  return qq('img',a).filter(function(im){return im.closest('.md')}).map(function(im){
    return {src:im.currentSrc||im.src,name:(im.src.split('/').pop()||'').split('?')[0]||'xocial.jpg'};
  });
}
function imgsOfAlbum(){
  return qq('#album>div').map(function(d){
    var m=/url\(["']?(.*?)["']?\)/.exec(d.getAttribute('style')||'');
    return m?{src:m[1],name:(m[1].split('/').pop()||'').split('?')[0]}:null;
  }).filter(Boolean);
}
document.addEventListener('click',function(e){
  var _t=e.target;if(!_t||!_t.closest)return;
  var _xv=document.getElementById('xv');if(_xv&&!_xv.hidden)return;
  var im=_t.closest('.md img,img.pgx-media');
  if(!im){var _b=_t.closest('.md');if(_b)im=_b.querySelector('img')}
  if(im){
    var a=im.closest('article');
    var list=a?imgsOfArticle(a):[{src:im.currentSrc||im.src,name:'xocial.jpg'}];
    var idx=Math.max(0,list.findIndex(function(x){return x.src===(im.currentSrc||im.src)}));
    e.preventDefault();e.stopPropagation();xvOpen(list,idx,a&&a.dataset&&a.dataset.id?{pid:a.dataset.id}:null);buzz(6);return;
  }
  var al=e.target.closest&&e.target.closest('#album>div[data-a]');
  if(al){
    var ap=(typeof S!=='undefined'&&S.posts)?S.posts[al.dataset.a]:null;
    if(ap&&ap.m&&ap.m.k==='i'){
      var asrc=(typeof MU==='function')?MU(ap.m.id):'';
      if(asrc){e.preventDefault();e.stopPropagation();xvOpen([{src:asrc,name:'xocial.jpg'}],0,{pid:al.dataset.a});buzz(6);return}
    }
    /* فيديو أو صورة مش متاحة: يسيبها لمعالج التطبيق (#sv) */
  }
},true);

/* ============================================================
   ٢) عارض القصص
   ============================================================ */
var SV=null,SI={groups:[],g:0,i:0,t0:0,dur:6000,paused:false,raf:0,longT:0,wasLong:false,down:null};
function svBuild(){
  if(SV)return SV;
  SV=document.createElement('div');SV.id='stv';SV.hidden=true;
  SV.innerHTML='<div class="frame"><div class="bgimg"></div><div class="grad"></div>'+
   '<div class="bars"></div>'+
   '<div class="hd"><div class="av"></div><div><b></b><small></small></div><button class="cl" aria-label="إغلاق">×</button></div>'+
   '<div class="tap l"></div><div class="tap r"></div><div class="cap"></div><div class="sact" hidden></div><div class="svws" hidden></div>'+
   '<div class="hold">مثبّت للإيقاف المؤقت</div></div>';
  document.body.appendChild(SV);
  var f=SV.querySelector('.frame');
  SV.querySelector('.cl').onclick=function(e){e.stopPropagation();svClose()};
  [SV.querySelector('.sact'),SV.querySelector('.svws')].forEach(function(el){
    ['pointerdown','pointerup','click'].forEach(function(ev){el.addEventListener(ev,function(e){e.stopPropagation()})});
  });
  if(window.visualViewport){var vvf=function(){if(!SV||SV.hidden)return;var fr=SV.querySelector('.frame');var ae=document.activeElement;
    if(ae&&ae.id==='svInp'){fr.style.height=visualViewport.height+'px'}else{fr.style.height=''}};
    visualViewport.addEventListener('resize',vvf);visualViewport.addEventListener('scroll',vvf)}

  f.addEventListener('pointerdown',function(e){
    SI.down={x:e.clientX,y:e.clientY,t:Date.now()};
    SI.wasLong=false;
    clearTimeout(SI.longT);
    SI.longT=T(function(){SI.wasLong=true;svPause(true);buzz(8)},200);
  });
  f.addEventListener('pointerup',function(e){
    clearTimeout(SI.longT);
    if(!SI.down)return;
    var dx=e.clientX-SI.down.x, dy=e.clientY-SI.down.y, dt=Date.now()-SI.down.t;
    SI.down=null;
    if(SI.wasLong){svPause(false);return}
    if(Math.abs(dx)>55&&Math.abs(dx)>Math.abs(dy)){dx<0?svNext():svPrev();return}
    if(dy>90&&Math.abs(dy)>Math.abs(dx)){svClose();return}
    if(Math.abs(dx)<12&&Math.abs(dy)<12&&dt<400){
      var r=f.getBoundingClientRect();
      (e.clientX-r.left)<r.width*0.38?svNext():svPrev();
    }
  });
  f.addEventListener('pointercancel',function(){clearTimeout(SI.longT);if(SI.wasLong)svPause(false);SI.down=null});
  document.addEventListener('keydown',function(e){
    if(SV.hidden)return;
    if(e.target&&/^(INPUT|TEXTAREA)$/.test(e.target.tagName))return;
    if(e.key==='Escape')svClose();
    else if(e.key==='ArrowLeft')svNext();
    else if(e.key==='ArrowRight')svPrev();
    else if(e.key===' '){e.preventDefault();svPause(!SI.paused)}
  });
  document.addEventListener('visibilitychange',function(){if(document.hidden&&!SV.hidden)svPause(true)});
  return SV;
}
function storyGroups(){
  var tiles=qq('#stories .st[data-s]'),out=[],cur=null;
  tiles.forEach(function(t){
    var id=t.dataset.s;
    var s=(typeof S!=='undefined'&&S.st&&S.st[id])||null;
    var uid=s?s.uid:('t:'+t.textContent.trim());
    if(!cur||cur.uid!==uid){cur={uid:uid,items:[]};out.push(cur)}
    cur.items.push({id:id,s:s,el:t});
  });
  return out;
}
function svName(uid){try{return typeof nm==='function'?nm(uid):''}catch(e){return ''}}
function svAgo(ts){try{return typeof ago==='function'?ago(ts):''}catch(e){return ''}}
function svAvatar(uid){
  var el=SV.querySelector('.hd .av');
  var tile=qq('#stories .st[data-s]').filter(function(t){
    var s=(typeof S!=='undefined'&&S.st&&S.st[t.dataset.s]);
    return s&&s.uid===uid;
  })[0];
  var r=tile&&tile.querySelector('.r');
  var bg=r?(r.style.backgroundImage||''):'';
  if(bg&&bg!=='none'){el.style.background=bg+' center/cover';el.textContent=''}
  else{el.style.background='linear-gradient(135deg,#2563eb,#8b5cf6)';el.textContent=(svName(uid)||'؟')[0]}
}
function svRender(){
  svBuild();
  var g=SI.groups[SI.g];if(!g)return svClose();
  var it=g.items[SI.i];if(!it){return svNext()}
  var s=it.s||{};
  var frame=SV.querySelector('.frame');
  var pic=SV.querySelector('.pic'),vid=SV.querySelector('video');
  if(vid){vid.pause();vid.remove()}
  var url=(s.m&&s.m.id&&typeof MU==='function')?MU(s.m.id):'';
  var grad=(typeof grads!=='undefined'&&grads)?grads[(s.g|0)||0]:'linear-gradient(160deg,#2563eb,#8b5cf6)';
  var bg=SV.querySelector('.bgimg'), gr=SV.querySelector('.grad');
  /* شريط التقدم */
  var bars=SV.querySelector('.bars');bars.innerHTML='';
  g.items.forEach(function(_,k){
    var b=document.createElement('div');b.className='bar'+(k<SI.i?' done':'');
    b.innerHTML='<i></i>';bars.appendChild(b);
  });
  /* الهيدر */
  SV.querySelector('.hd b').textContent=svName(g.uid)||it.el.textContent.trim();
  SV.querySelector('.hd small').textContent=svAgo(s.ts||Date.now());
  svAvatar(g.uid);
  /* المحتوى */
  if(pic){pic.remove()}
  if(url&&s.m.k==='v'){
    bg.style.backgroundImage='';gr.style.background=grad;
    var v=document.createElement('video');
    v.src=url;v.autoplay=true;v.muted=true;v.playsInline=true;
    v.style.cssText='position:absolute;inset:0;width:100%;height:100%;object-fit:contain;z-index:2';
    v.onended=function(){svNext()};
    frame.appendChild(v);
    SV.querySelector('.cap').textContent=s.x||'';
  }else if(url){
    bg.style.backgroundImage='url("'+url+'")';
    gr.style.background='';
    var p=document.createElement('div');p.className='pic';p.style.backgroundImage='url("'+url+'")';
    frame.appendChild(p);
    SV.querySelector('.cap').textContent=s.x||'';
  }else{
    bg.style.backgroundImage='';gr.style.background=grad;
    gr.textContent=s.x||'';
    SV.querySelector('.cap').textContent='';
  }
  /* تحميل مسبق */
  var nx=g.items[SI.i+1]||(SI.groups[SI.g+1]&&SI.groups[SI.g+1].items[0]);
  if(nx&&nx.s&&nx.s.m&&nx.s.m.k==='i'&&typeof MU==='function'){var pre=new Image();pre.src=MU(nx.s.m.id)}
  SI.dur=url?(s.m.k==='v'?15000:6000):8000;
  svAct(g,it);
  svStart();
}
function svStart(){
  cancelAnimationFrame(SI.raf);
  SI.t0=performance.now();SI.paused=false;SV.classList.remove('paused');
  var bars=SV.querySelectorAll('.bar i');
  var cur=bars[SI.i];
  function tick(now){
    if(SI.paused)return;
    var p=Math.min(1,(now-SI.t0)/SI.dur);
    if(cur)cur.style.width=(p*100)+'%';
    if(p>=1){svNext();return}
    SI.raf=requestAnimationFrame(tick);
  }
  SI.raf=requestAnimationFrame(tick);
}
function svPause(v){
  SI.paused=v;
  SV.classList.toggle('paused',v);
  if(v)cancelAnimationFrame(SI.raf);
  else{
    var bars=SV.querySelectorAll('.bar i'),cur=bars[SI.i];
    var w=cur?parseFloat(cur.style.width||'0'):0;
    SI.t0=performance.now()-SI.dur*(w/100);
    function tick(now){
      if(SI.paused)return;
      var p=Math.min(1,(now-SI.t0)/SI.dur);
      if(cur)cur.style.width=(p*100)+'%';
      if(p>=1){svNext();return}
      SI.raf=requestAnimationFrame(tick);
    }
    SI.raf=requestAnimationFrame(tick);
  }
}
function svNext(){
  var g=SI.groups[SI.g];if(!g)return svClose();
  if(SI.i<g.items.length-1){SI.i++;svRender();return}
  if(SI.g<SI.groups.length-1){SI.g++;SI.i=0;svRender();return}
  svClose();
}
function svPrev(){
  if(SI.i>0){SI.i--;svRender();return}
  if(SI.g>0){SI.g--;SI.i=Math.max(0,SI.groups[SI.g].items.length-1);svRender();return}
  svRender();
}
function svOpen(tile){
  SI.groups=storyGroups();
  if(!SI.groups.length)return;
  var id=tile.dataset.s;
  SI.g=0;SI.i=0;
  SI.groups.forEach(function(g,gi){g.items.forEach(function(it,ii){if(it.id===id){SI.g=gi;SI.i=ii}})});
  svBuild();SV.hidden=false;
  document.body.style.overflow='hidden';
  requestAnimationFrame(function(){SV.classList.add('on')});
  svRender();buzz(6);
}
function svClose(){
  if(!SV||SV.hidden)return;
  cancelAnimationFrame(SI.raf);
  var v=SV.querySelector('video');if(v)v.pause();
  SV.classList.remove('on');
  document.body.style.overflow='';
  T(function(){SV.hidden=true},200);
}
function svAct(g,it){
  var s=it.s||{},id=it.id,uid=g.uid;
  var act=SV.querySelector('.sact'),vws=SV.querySelector('.svws');
  vws.hidden=true;vws.innerHTML='';act.innerHTML='';
  if(!it.s){act.hidden=true;SV.classList.remove('actv');return}
  SV.classList.add('actv');
  var isMe=(typeof me!=='undefined'&&me&&uid===me.id);
  if(!isMe){
    if(!SI.seen)SI.seen={};
    if(!SI.seen[id]){SI.seen[id]=1;try{put('sv',kk(id)+'_'+kk(me.id),{sid:id,uid:me.id,ts:Date.now()})}catch(e){}}
  }
  if(isMe){
    var vs=Object.keys(S.sv||{}).map(function(k){return S.sv[k]}).filter(function(v){return v.sid===id});
    var rx=Object.keys(S.rx||{}).map(function(k){return S.rx[k]}).filter(function(r){return r.pid===id});
    act.hidden=false;
    act.innerHTML='<button class="svwsb">👁 '+vs.length+' مشاهدة'+(rx.length?' · '+rx.length+' تفاعل':'')+'</button>';
    act.querySelector('.svwsb').onclick=function(e){e.stopPropagation();svPause(true);svVwsList(id)};
  }else{
    var my=(S.rx||{})[id+'_'+kk(me.id)];
    act.hidden=false;
    act.innerHTML='<div class="semo">'+['❤️','😂','😮','😢','👏','🔥'].map(function(e){return '<button class="se'+(my&&my.e===e?' on':'')+'" data-e="'+e+'">'+e+'</button>'}).join('')+'</div>'+
     '<div class="srp"><input id="svInp" placeholder="رد على القصة..." maxlength="500"><button class="ssnd">إرسال</button></div>';
    act.querySelectorAll('.se').forEach(function(b){
      b.onclick=function(e){
        e.stopPropagation();
        var em=b.dataset.e,k=id+'_'+kk(me.id),old=S.rx[k];
        if(old&&old.e===em){del('rx',k);svAct(g,it);return}
        put('rx',k,{pid:id,uid:me.id,e:em,ts:Date.now()});
        put('ms',rid(),{from:me.id,to:uid,x:em+' على قصتك'+(s.x?': '+String(s.x).slice(0,60):''),ts:Date.now()});
        svAct(g,it);
        try{toast('اتبعت تفاعلك لـ'+nm(uid))}catch(e){}
      };
    });
    var inp=act.querySelector('#svInp');
    inp.addEventListener('focus',function(){svPause(true)});
    inp.addEventListener('blur',function(){svPause(false)});
    act.querySelector('.ssnd').onclick=function(e){
      e.stopPropagation();
      var v=inp.value.trim();if(!v)return;
      inp.value='';
      put('ms',rid(),{from:me.id,to:uid,x:v,rp:{u:uid,x:'قصتك'+(s.x?': '+String(s.x).slice(0,60):'')},ts:Date.now()});
      try{toast('اتبعت ردك لـ'+nm(uid))}catch(e){}
    };
    inp.onkeydown=function(e){if(e.key==='Enter'){e.preventDefault();act.querySelector('.ssnd').click()}};
  }
}
function svVwsList(id){
  var vws=SV.querySelector('.svws');
  var vs=Object.keys(S.sv||{}).map(function(k){return S.sv[k]}).filter(function(v){return v.sid===id}).sort(function(a,b){return b.ts-a.ts});
  vws.innerHTML='<div class="svwh">المشاهدات<button class="svwx">×</button></div>'+
   (vs.length?vs.map(function(v){var r=S.rx[id+'_'+kk(v.uid)];return '<div class="svwr">'+av(v.uid,'xs')+' <b>'+esc(nm(v.uid))+'</b>'+(r?' <span>'+r.e+'</span>':'')+'</div>'}).join(''):'<div class="svwr">لسه مفيش مشاهدات</div>');
  vws.hidden=false;
  vws.querySelector('.svwx').onclick=function(e){e.stopPropagation();vws.hidden=true;svPause(false)};
}
document.addEventListener('click',function(e){
  var t=e.target.closest&&e.target.closest('#stories .st[data-s], #mst .st[data-s], .chrav[data-s]');
  if(!t)return;
  e.preventDefault();e.stopPropagation();
  svOpen(t);
},true);

/* ============================================================
   ٣) لمسات الواجهة
   ============================================================ */
var ICO={lk:'heart',cmb:'comment',shr:'share',sm:'spark'};
function decorate(){
  /* إخفاء بادجات الأصفار */
  qq('.badge i').forEach(function(i){
    var n=(i.textContent||'').trim();
    if(i.dataset.x0!==n){i.dataset.x0=n;i.hidden=(n===''||n==='0')}
  });
  qq('.act button').forEach(function(b){
    var raw=(b.textContent||'').trim();
    if(!raw||b.dataset.xr===raw)return;
    b.dataset.xr=raw;
    var label=raw.replace(/^[^\p{L}\p{N}]+/u,'').trim()||raw;
    var name='dots';
    Object.keys(ICO).forEach(function(c){if(b.classList.contains(c))name=ICO[c]});
    var _em=b.querySelector('.emo'),_et=_em?_em.textContent:'';b.innerHTML=_et?'<span class="emo"></span>':ic(name);if(_et)b.firstChild.textContent=_et;var sp=document.createElement('span');var mm=label.match(/^(.*?)(\d+)$/);if(mm&&mm[1]){sp.textContent=mm[1];b.appendChild(sp);var bn=document.createElement('b');bn.className='n';bn.textContent=mm[2];b.appendChild(bn)}else{sp.textContent=label;b.appendChild(sp)}
  });
  /* اسم القصة تحت الدائرة: تغليفه في span لقصّه لو طويل */
  qq('#stories .st[data-s]').forEach(function(t){
    if(t.dataset.xn)return;
    var last=t.lastChild;
    if(last&&last.nodeType===3){
      var sp=document.createElement('span');sp.className='nm';sp.textContent=(last.textContent||'').trim();
      t.replaceChild(sp,last);t.dataset.xn='1';
    }
  });
  /* v90.3: تجميع الاسم والوصف جانب الأفاتار */
  var _pg=document.querySelector('#v-profile .glass');
  if(_pg){
    var _pn=_pg.querySelector(':scope>h2'),_ps=_pg.querySelector(':scope>.psub');
    if(_pn&&_ps&&!_pg.querySelector(':scope>.pfid')){
      var _pw=document.createElement('div');_pw.className='pfid';
      _pg.insertBefore(_pw,_pn);_pw.appendChild(_pn);_pw.appendChild(_ps);
    }
  }
  /* أزرار البروفايل: إزالة الإيموجي من العناوين مع إبقاء النص */
  qq('.pf .btn').forEach(function(b){
    var raw=(b.textContent||'').trim();
    if(!raw||b.dataset.xb===raw)return;
    b.dataset.xb=raw;
    var label=raw.replace(/^[^\p{L}\p{N}＋]+/u,'').trim()||raw;
    if(label!==raw){b.innerHTML='';var sp2=document.createElement('span');sp2.textContent=label;b.appendChild(sp2)}
  });
}

/* سكيلتون */
function skelCard(){
  return '<div class="skc"><div class="l"><div class="a sk"></div><div style="flex:1"><div class="n sk"></div><div class="m sk"></div></div></div>'+
   '<div class="t sk s1"></div><div class="t sk s2"></div><div class="b sk"></div></div>';
}
var firstFeed=true;
function skeletons(){
  var f=q('#feed');if(!f)return;
  var has=f.querySelector('article');
  var cur=f.querySelector('#xsk');
  if(has){firstFeed=false;if(cur)cur.remove();return}
  if(firstFeed&&!cur){
    var d=document.createElement('div');d.id='xsk';
    d.innerHTML=skelCard()+skelCard();
    f.appendChild(d);
  }
}

/* حالات فاضية مفهومة */
var EMPTIES=[
 {re:/^لا توجد محادثات/,icon:'comment',t:'مفيش محادثات لسه',s:'لما تبدأ تكلم حد أو حد يبعتلك رسالة، المحادثة هتظهر هنا.'},
 {re:/^لا توجد صور بعد$/,icon:'image',t:'مفيش صور لسه',s:'أي صورة تنزلها في منشور هتتجمع هنا في الألبوم.'},
 {re:/^لا توجد إشعارات/,icon:'heart',t:'مفيش إشعارات',s:'تفاعلات الناس مع منشوراتك هتوصل هنا.'},
  {re:/^لا توجد رسائل صفحات/,icon:'comment',t:'مفيش رسائل صفحات',s:'رسايل الناس على صفحاتك هتوصل هنا.'},
 {re:/^لا توجد نتائج/,icon:'image',t:'مفيش نتائج',s:'جرّب كلمة تانية أو شوف حد من المقترحين.'}
];
function empties(){
  qq('.card, #album>div, #chList>div, #notifs>div').forEach(function(el){
    if(el.dataset.xe)return;
    if(el.classList.contains('skc'))return;
    var txt=(el.textContent||'').trim();
    if(txt.length>90)return;
    var m=EMPTIES.filter(function(e){return e.re.test(txt)})[0];
    if(!m)return;
    el.dataset.xe='1';
    el.classList.add('empty');
    el.innerHTML='<div class="er">'+ic(m.icon)+'</div><b>'+m.t+'</b><p>'+m.s+'</p>';
  });
}

/* تفاعل: نبضة + اهتزاز خفيف */
document.addEventListener('click',function(e){
  var b=e.target.closest&&e.target.closest('.act .lk');
  if(!b)return;
  b.classList.add('pop');T(function(){b.classList.remove('pop')},380);buzz(9);
},true);

/* تشغيل */
function run(){decorate();skeletons();empties();fxScan()}
var dt=0;
function schedule(){clearTimeout(dt);dt=T(run,70)}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',schedule);
else schedule();
try{
  new MutationObserver(schedule).observe(document.body,{childList:true,subtree:true});
}catch(e){}
/* عند تغيير التاب نرجّع السكيلتون لو القائمة فاضية */
document.addEventListener('click',function(e){
  var c=e.target.closest&&e.target.closest('nav button,.chips button');
  if(!c)return;
  firstFeed=true;T(run,80);T(run,400);
},true);

/* شارة "تكبير" على صور المنشورات + لافتة النسخة */
function xbadges(){
  return; /* v75: شارة التكبير اتشالت — الضغط على الصورة نفسها يفتح العارض */
  qq('.md').forEach(function(m){
    if(m.dataset.xb==='1')return;
    if(!m.querySelector('img'))return;
    m.dataset.xb='1';
    var b=document.createElement('span');b.className='xexp';
    b.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9V4h5M20 15v5h-5M15 4h5v5M9 20H4v-5"/></svg>';
    m.appendChild(b);
  });
}
function xboot(){
  try{xbadges()}catch(e){}
  try{
    if(DEMO&&!sessionStorage.getItem('xv8')){
      sessionStorage.setItem('xv8','1');
      var t=document.createElement('div');t.className='xver';
      var _hx=document.querySelector('.xprev');var _vs=_hx?String(_hx.textContent||'').split('·')[0].trim():'';t.textContent=(_vs?_vs+' · ':'')+'التصميم الجديد على كل التطبيق';
      document.body.appendChild(t);
      T(function(){t.classList.add('out')},3600);
      T(function(){t.remove()},4300);
    }
  }catch(e){}
}
try{new MutationObserver(function(){try{xbadges()}catch(e){}}).observe(document.body,{childList:true,subtree:true})}catch(e){}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',function(){T(xboot,400)});else T(xboot,400);
window.XPROV='v79.1';
let _lsY=0;addEventListener('scroll',()=>{const y=window.scrollY||0;document.body.classList.toggle('hdhide',y>56&&y>_lsY);_lsY=y},{passive:true});
/* الضغط على الصورة الشخصية في البروفايل يكبّرها */
document.addEventListener('click',function(e){
  var p=e.target.closest&&e.target.closest('#pav');
  if(!p)return;
  try{
    var pu=(typeof VU!=='undefined'&&VU)||(typeof me!=='undefined'&&me&&me.id);
    if(!pu)return;
    var a=(typeof avatarOf==='function')?avatarOf(pu):'';
    if(!a)return;
    var avp=null;
    try{var PS=(typeof S!=='undefined'&&S.posts)||{};
      var en=Object.keys(PS).filter(function(k){return PS[k].uid===pu&&PS[k].kind==='avatar'&&!PS[k].rp}).sort(function(x,y){return PS[y].ts-PS[x].ts})[0];
      if(en)avp=en;
    }catch(x2){}
    if(window.XV)window.XV([{src:a,name:'profile-photo.jpg'}],0,avp?{pid:avp}:{simple:true});
  }catch(x){}
},true);
window.XV=xvOpen; /* للاختبار */
})();

/* ============================================================
   Push (Web Push) — v91: إذن + اشتراك + تخزين + فتح الشاشة من الإشعار
   ============================================================ */
(function(){
  var FN='https://zrztpsecsdvcmgkbygeu.supabase.co/functions/v1/push';
  var LSKEY='xpk1', LSASK='xpush_ask', PK='';
  var BELL='<svg class="si s20"><use href="#i-bell"/></svg>';
  function $(s){return document.querySelector(s)}
  function isIOS(){return /iphone|ipad|ipod/i.test(navigator.userAgent)}
  function standalone(){return (window.matchMedia&&matchMedia('(display-mode: standalone)').matches)||navigator.standalone===true}
  function supported(){return ('serviceWorker' in navigator)&&('PushManager' in window)&&(typeof Notification!=='undefined')}
  function b64u(k){var p='='.repeat((4-k.length%4)%4),b=atob((k+p).replace(/-/g,'+').replace(/_/g,'/')),u=new Uint8Array(b.length);for(var i=0;i<b.length;i++)u[i]=b.charCodeAt(i);return u}
  function same(a,b){if(!a||!b||a.length!==b.length)return false;for(var i=0;i<a.length;i++)if(a[i]!==b[i])return false;return true}
  function state(){
    if(!supported())return 'unsup';
    if(isIOS()&&!standalone())return 'ios-install';
    return Notification.permission; /* default | granted | denied */
  }
  function t_(m){try{if(window.toast)toast(m)}catch(e){}}

  async function pk(){
    try{
      var r=await fetch(FN,{method:'GET',headers:{apikey:(typeof SUPA_KEY!=='undefined'?SUPA_KEY:'')}});
      if(r.ok){var j=await r.json();if(j&&j.publicKey){PK=j.publicKey;try{localStorage.setItem(LSKEY,PK)}catch(e){};return PK}}
    }catch(e){}
    if(PK)return PK;
    try{var c=localStorage.getItem(LSKEY);if(c){PK=c;return PK}}catch(e){}
    throw new Error('no push key');
  }
  async function reg(){
    var r=await navigator.serviceWorker.register('sw.js');
    try{await navigator.serviceWorker.ready}catch(e){}
    return r;
  }
  /* بيضمن إن الجهاز ده مشترك ومحفوظ في الداتابيز — بيتنادى بعد الدخول وفي كل مرة يفتح التطبيق */
  async function ensure(){
    if(!supported()||Notification.permission!=='granted')return false;
    if(typeof DEMO!=='undefined'&&DEMO)return false;
    if(typeof me==='undefined'||!me||!me.id)return false;
    if(typeof sb==='undefined'||!sb)return false;
    var key=await pk(), kb=b64u(key), r=await reg();
    var sub=await r.pushManager.getSubscription();
    if(sub){
      var cur=sub.options&&sub.options.applicationServerKey?new Uint8Array(sub.options.applicationServerKey):null;
      if(cur&&!same(cur,kb)){try{await sub.unsubscribe()}catch(e){}sub=null}
    }
    if(!sub)sub=await r.pushManager.subscribe({userVisibleOnly:true,applicationServerKey:kb});
    var j=sub.toJSON(),k=j.keys||{};
    var up=await sb.from('push_subscriptions').upsert({user_id:me.id,endpoint:sub.endpoint,p256dh:k.p256dh,auth:k.auth,user_agent:(navigator.userAgent||'').slice(0,200),last_seen:new Date().toISOString()},{onConflict:'endpoint'});
    window._pushErr=up.error?(up.error.message||up.error.code||'?'):'';
    window._pushSaved=!up.error;
    return !up.error;
  }
  async function ask(){
    var s=state();
    if(s==='unsup'){t_('المتصفح ده مش بيدعم الإشعارات');return false}
    if(s==='ios-install'){t_('على آيفون: ضيف التطبيق للشاشة الرئيسية الأول (مشاركة ← Add to Home Screen) وبعدين فعّل الإشعارات من هنا');return false}
    if(s==='denied'){t_('الإشعارات مقفولة من إعدادات المتصفح للموقع ده');return false}
    var p=await Notification.requestPermission();
    if(p!=='granted'){paint();return false}
    try{var ok=await ensure();t_(ok?'الإشعارات اتفعّلت ✅':'الإشعارات اتفعّلت بس الحفظ في السيرفر فشل')}
    catch(e){t_('مش قادر أفعّل الإشعارات: '+((e&&e.message)||''))}
    paint();return p==='granted';
  }
  async function testPush(){
    try{
      var s=await sb.auth.getSession(), t=s&&s.data&&s.data.session&&s.data.session.access_token;
      if(!t)return t_('سجّل دخول الأول');
      t_('بيبعت إشعار تجريبي...');
      var r=await fetch(FN,{method:'POST',headers:{'Content-Type':'application/json','Authorization':'Bearer '+t,'apikey':SUPA_KEY},body:'{}'});
      var j={};try{j=await r.json()}catch(e){}
      if(!r.ok)return t_('فشل: '+(j.error||r.status));
      if(!j.subs)return t_('مفيش أجهزة مشتركة — دوس تفعيل تاني');
      t_(j.sent?'اتبعث الإشعار ✅':'مفيش إشعار اتبعت (جرّب تفعيل من جديد)');
    }catch(e){t_('فشل: '+((e&&e.message)||''))}
  }
  /* الشريط جوه شاشة الإشعارات */
  function paint(){
    var v=$('#v-notifs');if(!v)return;
    var b=$('#pushBar');
    if(!b){
      b=document.createElement('div');b.id='pushBar';b.className='pushbar';
      v.insertBefore(b,v.firstChild);
    }
    var st=state();
    if(st==='unsup'){if(!b.hidden)b.hidden=true;return}
    if(b.dataset.st===st&&!b.hidden)return;
    b.dataset.st=st;b.hidden=false;
    if(st==='ios-install'){b.innerHTML='<div class="pb-t"><b>'+BELL+' الإشعارات</b><small>على آيفون: ضيف التطبيق للشاشة الرئيسية الأول (مشاركة ← Add to Home Screen) وبعدين فعّل الإشعارات من هنا</small></div>';return}
    if(st==='denied'){b.innerHTML='<div class="pb-t"><b>'+BELL+' الإشعارات مقفولة</b><small>فعّلها من إعدادات المتصفح للموقع ده لو حابب توصلك</small></div>';return}
    if(st==='granted'){b.innerHTML='<div class="pb-t"><b>'+BELL+' الإشعارات مفعّلة على جهازك ✅</b><small>هتوصلك المكالمات والرسايل والتعليقات وطلبات المتابعة على شريط الموبايل</small></div><button class="btn g" id="pushTest">جرّب إشعار</button>';
      var t1=b.querySelector('#pushTest');if(t1)t1.onclick=testPush;return}
    b.innerHTML='<div class="pb-t"><b>'+BELL+' فعّل الإشعارات</b><small>توصلك رسايلك ومكالماتك حتى والتطبيق مقفول</small></div><button class="btn primary" id="pushGo">تفعيل</button>';
    var go=b.querySelector('#pushGo');
    if(go)go.onclick=function(){ask()};
  }
  /* طلب الإذن أول ما الشخص يدخل — مرة واحدة، وبزرار */
  function firstRun(){
    var st=state();
    if(st==='unsup'||st==='granted'||st==='denied')return;
    try{if(localStorage.getItem(LSASK)==='no')return}catch(e){}
    try{if(localStorage.getItem('xpush_seen')==='1')return;localStorage.setItem('xpush_seen','1')}catch(e){}
    if(document.getElementById('pushOv'))return;
    var ios=st==='ios-install';
    var o=document.createElement('div');o.className='rpov';o.id='pushOv';
    o.innerHTML='<div class="rpbx"><b>'+BELL+' '+(ios?'ثبّت التطبيق الأول':'متضيّعش رسايلك')+'</b><small>'+(ios?'على آيفون الإشعارات بتشتغل بعد ما تضيف Xocial للشاشة الرئيسية: من سفاري دوس مشاركة ← Add to Home Screen، وافتحه من الأيقونة.':'فعّل الإشعارات عشان توصلك المكالمات والرسايل على شريط الموبايل حتى والتطبيق مقفول.')+'</small><div class="rpbt">'+(ios?'<button class="btn primary" id="pushOvOk">تمام</button>':'<button class="btn primary" id="pushOvGo">تفعيل الإشعارات</button>')+'<button class="btn g" id="pushOvNo">مش دلوقتي</button></div></div>';
    document.body.appendChild(o);
    o.addEventListener('click',function(e){if(e.target===o){try{localStorage.setItem(LSASK,'no')}catch(x){}o.remove()}});
    var g=o.querySelector('#pushOvGo');if(g)g.onclick=function(){o.remove();ask()};
    var k=o.querySelector('#pushOvOk');if(k)k.onclick=function(){o.remove()};
    o.querySelector('#pushOvNo').onclick=function(){try{localStorage.setItem(LSASK,'no')}catch(e){}o.remove()};
  }
  /* فتح الشات أو المكالمة من الإشعار */
  async function openChatWith(u){
    if(!u||typeof sb==='undefined'||!sb)return;
    try{await need([u])}catch(e){}
    cur=u;$('#chat').hidden=false;$('#chList').hidden=true;$('#chThread').hidden=false;
    $('#chTitle').textContent=nm(cur);chPaint();
    try{$('#chMsgs').scrollTop=1e9}catch(e){}
  }
  async function pickupCall(u,cid){
    try{
      var x=await sb.from('docs').select('id,ts,data').eq('col','sg').gt('ts',Date.now()-90000).order('ts',{ascending:false}).limit(40);
      (x.data||[]).reverse().forEach(function(r){var d=r.data;if(d&&d.from===u&&d.t==='offer'&&(!cid||d.cid===cid))handleSg(r,false)});
    }catch(e){}
  }
  function route(d){
    if(!d||!d.t)return;
    if(d.t==='call'&&d.f){openChatWith(d.f);setTimeout(function(){pickupCall(d.f,d.c)},400);if(d.a==='answer')setTimeout(function(){try{if(CALL&&CALL.role==='in')acceptCall()}catch(e){}},1800);else if(d.a==='decline')setTimeout(function(){try{if(CALL&&CALL.role==='in')endCall(true)}catch(e){}},1500);return}
    if(d.t==='msg'&&d.f){openChatWith(d.f);return}
    if(d.t==='post'&&d.p){try{openPostFromNotif(d.p,d.m||'')}catch(e){}return}     if(d.t==='place'||d.t==='renew'){try{go('myplace');return}catch(e){}}
    try{go('notifs')}catch(e){}
  }
  function deepLink(){
    var h=location.hash||'',i=h.indexOf('#n=');
    if(i<0)return;
    var raw=h.slice(i+3),d=null;
    try{d=JSON.parse(decodeURIComponent(escape(atob(raw.replace(/-/g,'+').replace(/_/g,'/')))))}catch(e){}
    try{history.replaceState(history.state,'',location.pathname+location.search)}catch(e){}
    if(!d)return;
    setTimeout(function(){try{route(d)}catch(e){}},900);
  }
  addEventListener('hashchange',function(){try{deepLink()}catch(e){}});
  if(navigator.serviceWorker)try{navigator.serviceWorker.addEventListener('message',function(e){var d=e.data||{};if(d.xpush==='resub')ensure().catch(function(){})})}catch(e){}
  var mo=new MutationObserver(function(){var v=$('#v-notifs');if(v&&!v.hidden)paint()});
  try{mo.observe(document.body,{childList:true,subtree:true,attributes:true,attributeFilter:['hidden']})}catch(e){}
  window.XPush={
    ask:ask,ensure:ensure,paint:paint,state:state,test:testPush,nudge:firstRun,
    onLogin:function(){setTimeout(function(){paint();ensure().catch(function(){})},1200)},
    err:function(){return window._pushErr||''}
  };
  function boot(){
    setTimeout(paint,600);
    deepLink();
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',boot);else boot();
})();

/* v90 preview — حسّن صياغتي (Edge Function ai-rewrite على Cloudflare Workers AI) */
(function(){
  var $=function(s){return document.querySelector(s)};
  var AIC='<svg class="si s20"><use href="#i-spark"/></svg> حسّن صياغتي';
  var busy=false;
  function msg(code,max){
    var m={short:'اكتب نص أطول شوية الأول',user_limit:'خلّصت محاولات النهارده ('+(max||10)+'). جرب بكرة',global_limit:'الخدمة وصلت حدها لليوم. جرب بكرة',auth:'سجّل دخول الأول',not_configured:'الخدمة لسه مش متفعّلة',upstream:'الخدمة مش متاحة دلوقتي، جرب بعد شوية'};
    return m[code]||'حصلت مشكلة، جرب تاني';
  }
  function demoRewrite(v){
    return v.replace(/\s+/g,' ').replace(/([!؟?.،,])\1+/g,'$1').trim();
  }
  var b=$('#aiBtn'),u=$('#undoAi');
  if(!b)return;
  b.onclick=async function(){
    if(busy)return;
    var ta=$('#newTxt'),v=(ta.value||'').trim();
    if(!v)return window.toast('اكتب فكرتك الأول');
    if(v.length<8)return window.toast(msg('short'));
    busy=true;b.disabled=true;b.textContent='جاري التحسين...';
    var t=null;
    try{
      if(DEMO){
        await new Promise(function(r){setTimeout(r,500)});
        t=demoRewrite(v);window.toast('وضع تجريبي: النتيجة محاكاة بسيطة، مش ذكاء اصطناعي حقيقي');
      }else{
        var r=await sb.functions.invoke('ai-rewrite',{body:{text:v.slice(0,2000)}});
        if(r.error){
          var code='',mx=0;
          try{var j=await r.error.context.json();code=j.code;mx=j.max}catch(e){}
          window.toast(msg(code,mx));
        }else if(r.data&&r.data.text){t=r.data.text}
        else window.toast(msg('upstream'));
      }
    }catch(e){window.toast(msg('upstream'))}
    busy=false;b.disabled=false;b.innerHTML=AIC;
    if(t&&t!==v){window._aiOrig=v;ta.value=t;u.hidden=false}
    else if(t===v&&!DEMO)window.toast('النص كويس زي ما هو');
  };
  u.onclick=function(){$('#newTxt').value=window._aiOrig||'';u.hidden=true};
})();


/* ---------- v90.1: البحث العام بيشمل الأماكن ---------- */
(function(){
  function wrap(){
    var o=window.srRes;if(typeof o!=='function'||o._xp)return;
    var w=function(srv){
      o.apply(this,arguments);
      try{
        var q=document.querySelector('#srq'),r=document.querySelector('#srr');if(!q||!r||!window.dirSearch)return;
        var list=window.dirSearch(q.value);
        if(!list.length){
          var wq=q.value;
          var wh=document.createElement('div');wh.className='card xsrp-w';wh.style.color='var(--tx2)';wh.style.fontSize='12px';wh.textContent='بيدوّر في الأماكن…';r.appendChild(wh);
          (function(){
            var k=1;
            function paint(res){
              var hh=r.querySelector('.xsrp-w');if(hh)hh.remove();
              if(!res.length)return;
              var bx=document.createElement('div');bx.className='xsrp';
              var hd=document.createElement('div');hd.className='card';var bb=document.createElement('b');bb.textContent='أماكن';hd.appendChild(bb);bx.appendChild(hd);
              res.forEach(function(pp){
                var bt=document.createElement('button');bt.className='xsrp-i';bt.type='button';bt.dataset.pid=pp.id;
                var nn=document.createElement('b');nn.textContent=pp.name;
                var ss=document.createElement('small');ss.textContent=(window.xqCat?xqCat(pp.cat):'')+' · '+(window.xqGov?xqGov(pp.gov):'');
                bt.appendChild(nn);bt.appendChild(ss);bx.appendChild(bt);
              });
              r.appendChild(bx);
            }
            function step(){
              if(k>4){var hh=r.querySelector('.xsrp-w');if(hh)hh.remove();return}
              if(!window.xqLoad){var hh2=r.querySelector('.xsrp-w');if(hh2)hh2.remove();return}
              window.xqLoad(k,function(){
                var qq=document.querySelector('#srq');
                if(!qq||qq.value.trim()!==wq){var hh3=r.querySelector('.xsrp-w');if(hh3)hh3.remove();return}
                var res=window.xqSearch?window.xqSearch(wq):[];
                if(res.length){paint(res);return}
                k++;step();
              });
            }
            step();
          })();
          return;
        }
        var no=r.querySelector('.card[style*="tx2"]');if(no&&/مفيش نتائج/.test(no.textContent))no.remove();
        var box=document.createElement('div');box.className='xsrp';
        var h=document.createElement('div');h.className='card';var b=document.createElement('b');b.textContent='أماكن';h.appendChild(b);box.appendChild(h);
        list.forEach(function(p){var bt=document.createElement('button');bt.className='xsrp-i';bt.type='button';bt.dataset.pid=p.id;
          var n=document.createElement('b');n.textContent=p.n;try{if(window.vbPl){var _v=window.vbPl(p.id);if(_v)n.insertAdjacentHTML('beforeend',_v)}}catch(e){}var s=document.createElement('small');s.textContent=((window.xqCat&&xqCat(p.k))?xqCat(p.k):p.k)+' · '+((window.xqGov&&xqGov(p.c))?xqGov(p.c):p.c);bt.appendChild(n);bt.appendChild(s);box.appendChild(bt)});
        r.appendChild(box);
      }catch(e){}
    };
    w._xp=1;window.srRes=w;
  }
  wrap();
  document.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('.xsrp-i');if(!b)return;
    try{var back=document.querySelector('#pg .x,#pgClose');}catch(x){}
    var pgx=document.querySelector('#pg');if(pgx)pgx.hidden=true;if(window.closeAll)try{window.closeAll()}catch(x){}
    window.dirOpenPlace&&window.dirOpenPlace(b.dataset.pid)},true);
})();


/* ---------- v90.2: الضغط على الغلاف يفتحه زي بوست (تفاعل وتعليقات) ---------- */
(function(){
  function coverSrc(c){var cv=c.querySelector('.cvimg');if(cv){if(cv.tagName==='IMG'&&cv.src)return cv.src;var b2=cv.style.backgroundImage||'';var m2=/url\(["']?(.+?)["']?\)/.exec(b2);if(m2)return m2[1].replace(/\\"/g,'"')}var bg=c.style.backgroundImage||getComputedStyle(c).backgroundImage||'';var m=/url\(["']?(.+?)["']?\)/.exec(bg);return m?m[1].replace(/\\"/g,'"'):''}
  function findPost(pu){try{var PS=S.posts||{};return Object.keys(PS).filter(function(k){return PS[k].uid===pu&&PS[k].kind==='cover'&&!PS[k].rp}).sort(function(a,b){return PS[b].ts-PS[a].ts})[0]||null}catch(e){return null}}
  function addPub(src){
    var X=window.XVEL&&window.XVEL();if(!X)return;
    var old=X.querySelector('.xvpub');if(old)old.remove();
    var b=document.createElement('button');b.type='button';b.className='xvpub';b.textContent='📢 انشر الغلاف كمنشور عشان الناس تتفاعل معاه';
    b.onclick=async function(){
      b.disabled=true;b.textContent='جاري النشر...';
      try{
        var mid;
        if(typeof DEMO!=='undefined'&&DEMO){mid='democv-'+Date.now();window.DEMO_MEDIA=window.DEMO_MEDIA||{};DEMO_MEDIA[mid]=src}
        else{var bl=await (await fetch(src)).blob();var up=await as.upload(bl);mid=up.id}
        var pid=findPost(me.id)||rid();
        put('posts',pid,{uid:me.id,ts:Date.now(),x:'',kind:'cover',m:{k:'i',id:mid},visibility:(me&&me.private?'followers':'public')});
        try{toast('اتنشر الغلاف كمنشور')}catch(e){}
        b.remove();
        setTimeout(function(){window.XV([{src:src,name:'cover.jpg'}],0,{pid:pid})},250);
      }catch(e){b.disabled=false;b.textContent='📢 انشر الغلاف كمنشور عشان الناس تتفاعل معاه';try{toast('تعذّر النشر، جرّب تاني')}catch(x){}}
    };
    X.appendChild(b);
  }
  document.addEventListener('click',function(e){
    var c=e.target.closest&&e.target.closest('#v-profile .cover');
    if(!c||e.target.closest('#cvBtn,#pback,#pav,.av,button,input'))return;
    var src=coverSrc(c);if(!src)return;
    var pu=(typeof VU!=='undefined'&&VU)||(typeof me!=='undefined'&&me&&me.id);if(!pu)return;
    var pid=findPost(pu),own=typeof me!=='undefined'&&pu===me.id;
    if(pid){window.XV([{src:src,name:'cover.jpg'}],0,{pid:pid})}
    else{window.XV([{src:src,name:'cover.jpg'}],0,{simple:true});if(own)addPub(src)}
  },true);
  window.XVEL=function(){return document.querySelector('.xv,#xv,[class*="xviewer"]')};
})();

