// Xocial media gate: serves a pubimg object only while it is currently public.
// Checks public.is_public_media(path) with the publishable key, then streams the bytes.
// No service key anywhere.
var SB='https://zrztpsecsdvcmgkbygeu.supabase.co';
var KEY='sb_publishable_28bD3Cskc7i6OumNHFeIAg_i8TQy6x7';
module.exports=async function(req,res){
  var p='';
  try{ var u=new URL(req.url,'https://xocial.vercel.app'); p=u.searchParams.get('p')||''; }catch(e){}
  p=p.replace(/^\/+/,'');
  if(!p || p.indexOf('..')>=0 || !/^[A-Za-z0-9_-]+\/[A-Za-z0-9._-]+$/.test(p)){ res.statusCode=404; return res.end('not found'); }
  var H={'apikey':KEY,'Authorization':'Bearer '+KEY};
  try{
    var c=await fetch(SB+'/rest/v1/rpc/is_public_media',{method:'POST',headers:Object.assign({'Content-Type':'application/json'},H),body:JSON.stringify({object_name:p})});
    var ok=await c.json().catch(function(){return false});
    if(ok!==true){ res.statusCode=404; res.setHeader('Cache-Control','public, max-age=30'); return res.end('not public'); }
    var bucket=process.env.XBUCKET||'media';
    var g=await fetch(SB+'/storage/v1/object/authenticated/'+bucket+'/'+p.split('/').map(encodeURIComponent).join('/'),{headers:H});
    if(!g.ok){ res.statusCode=404; return res.end('not found'); }
    var buf=Buffer.from(await g.arrayBuffer());
    res.statusCode=200;
    res.setHeader('Content-Type',g.headers.get('content-type')||'image/jpeg');
    res.setHeader('Cache-Control','public, max-age=300, s-maxage=3600');
    res.setHeader('Content-Length',String(buf.length));
    return res.end(buf);
  }catch(e){ res.statusCode=502; return res.end('upstream'); }
};
