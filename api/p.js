// Xocial share landing + per-post Open Graph preview.
// Zero dependencies. Serves HTML for /api/p?id=<postId>&d=<payload>
// and /api/p?u=<uid>&d=<payload> for profiles.
function esc(s){
  return String(s==null?'':s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
}
module.exports = function (req,res){
  var q={};
  try{
    var u=new URL(req.url,'https://xocial.vercel.app');
    q.id=u.searchParams.get('id')||'';
    q.u=u.searchParams.get('u')||'';
    q.d=u.searchParams.get('d')||'';
  }catch(e){}
  var d=null;
  try{ if(q.d) d=JSON.parse(q.d); }catch(e){ d=null; }
  var name=(d&&d.n)?String(d.n).slice(0,60):'';
  var text=(d&&d.x)?String(d.x).slice(0,600):'';
  var isProfile=!!q.u;
  var title=isProfile
    ? (name? (name+' على Xocial') : 'بروفايل على Xocial')
    : (text? text.replace(/\s+/g,' ').slice(0,90) : 'منشور على Xocial');
  var desc=isProfile
    ? 'شوف بروفايل '+(name||'المستخدم')+' على Xocial — منصة مصرية مجانية.'
    : (text? text.replace(/\s+/g,' ').slice(0,180) : 'افتح المنشور جوه تطبيق Xocial.');
  var app='https://xocial.vercel.app/';
  var openUrl = q.id ? (app+'#post='+encodeURIComponent(q.id)) : (q.u ? (app+'#u='+encodeURIComponent(q.u)) : app);
  var ogUrl='https://xocial.vercel.app/api/p?'+(q.id?('id='+encodeURIComponent(q.id)):('u='+encodeURIComponent(q.u)));
  var when='';
  try{ if(d&&d.t) when=new Date(d.t).toLocaleString('ar-EG',{dateStyle:'medium',timeStyle:'short'}); }catch(e){}
  var initial=(name.trim().charAt(0)||'✕');
  var ogImg='https://xocial.vercel.app/og.png';
  try{ var _mm=(d&&d.m)?String(d.m):''; if(!isProfile&&_mm&&!/36621aa9ea9b47c5ace7655806fa68db|3c1e3d583e9d4b81bc07169918f6f207/.test(_mm)&&/\.(jpe?g|png|webp|gif|avif)$/i.test(_mm)){ ogImg='https://zrztpsecsdvcmgkbygeu.supabase.co/storage/v1/object/public/pubimg/'+_mm.split('/').map(encodeURIComponent).join('/'); } }catch(e){}
  var html='<!DOCTYPE html>\n<html lang="ar" dir="rtl"><head><meta charset="utf-8">'
   +'<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">'
   +'<title>'+esc(title)+'</title>'
   +'<meta name="theme-color" content="#0b1220">'
   +'<meta property="og:type" content="'+(isProfile?'profile':'article')+'">'
   +'<meta property="og:site_name" content="Xocial">'
   +'<meta property="og:title" content="'+esc(title)+'">'
   +'<meta property="og:description" content="'+esc(desc)+'">'
   +'<meta property="og:url" content="'+esc(ogUrl)+'">'
   +'<meta property="og:image" content="'+esc(ogImg)+'">'
   +(ogImg.indexOf('pubimg')>0?'':'<meta property="og:image:width" content="1200"><meta property="og:image:height" content="630">')
   +'<meta property="og:locale" content="ar_EG">'
   +'<meta name="twitter:card" content="summary_large_image">'
   +'<meta name="twitter:title" content="'+esc(title)+'">'
   +'<meta name="twitter:description" content="'+esc(desc)+'">'
   +'<meta name="twitter:image" content="'+esc(ogImg)+'">'
   +'<link rel="icon" href="/favicon.ico">'
   +'<style>:root{--bg:#0b1220;--card:#141c2b;--line:#243044;--tx:#eaf0f8;--tx2:#9aa8bd;--acc:#6c5ce7;--acc2:#2ecc9b}'
   +'*{box-sizing:border-box}body{margin:0;background:var(--bg);color:var(--tx);font-family:system-ui,-apple-system,"Segoe UI",Tahoma,sans-serif;min-height:100vh;display:flex;align-items:center;justify-content:center;padding:18px}'
   +'.wrap{width:100%;max-width:520px}.brand{display:flex;align-items:center;gap:10px;justify-content:center;margin-bottom:16px;font-weight:700;font-size:20px}'
   +'.brand .dot{width:30px;height:30px;border-radius:9px;background:linear-gradient(135deg,var(--acc),var(--acc2));display:flex;align-items:center;justify-content:center;font-size:16px}'
   +'.card{background:var(--card);border:1px solid var(--line);border-radius:18px;padding:16px}.who{display:flex;align-items:center;gap:10px;margin-bottom:10px}'
   +'.av{width:42px;height:42px;border-radius:50%;background:linear-gradient(135deg,#6c5ce7,#2ecc9b);display:flex;align-items:center;justify-content:center;font-weight:700;color:#fff;flex:0 0 auto}'
   +'.who b{display:block;font-size:15px}.who small{color:var(--tx2);font-size:12px}'
   +'.txt{font-size:16px;line-height:1.9;white-space:pre-wrap;word-break:break-word;margin:6px 0 4px}'
   +'.cta{display:block;text-align:center;text-decoration:none;margin-top:16px;padding:14px;border-radius:14px;background:linear-gradient(135deg,var(--acc),#8b7bf0);color:#fff;font-weight:700;font-size:16px}'
   +'.hint{color:var(--tx2);font-size:13px;line-height:1.7;margin:12px 2px 0;text-align:center}'
   +'.foot{text-align:center;color:var(--tx2);font-size:12px;margin-top:18px;line-height:1.7}</style></head><body>'
   +'<div class="wrap"><div class="brand"><span class="dot">✕</span><span>Xocial · اكسوشيال</span></div>'
   +'<div class="card"><div class="who"><div class="av">'+esc(initial)+'</div><div><b>'+esc(name||(isProfile?'بروفايل على Xocial':'منشور على Xocial'))+'</b><small>'+esc(when)+'</small></div></div>'
   +'<div class="txt">'+esc(text||(isProfile?'شوف البروفايل جوه التطبيق.':'افتح المنشور جوه تطبيق Xocial.'))+'</div>'+(ogImg.indexOf('pubimg')>0?('<div style="margin-top:12px"><img src="'+esc(ogImg)+'" alt="" style="width:100%;border-radius:14px;display:block"></div>'):'')+'</div>'
   +'<a class="cta" href="'+esc(openUrl)+'">افتح في التطبيق</a>'
   +'<div class="hint">لو مش عندك حساب، سجّل في ثانية — مجاني ومن غير رقم تليفون.</div>'
   +'<div class="foot">Xocial — تواصل، شارك، كن أنت.</div></div></body></html>';
  res.statusCode=200;
  res.setHeader('Content-Type','text/html; charset=utf-8');
  res.setHeader('Cache-Control','public, max-age=300, s-maxage=86400');
  res.end(html);
};
