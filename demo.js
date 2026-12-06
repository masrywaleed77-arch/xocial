/* Xocial demo-only data. Loaded only when DEMO (file:// or #demo). */
function demoClient(){
 const now=Date.now(),H=3600000,U={me:'00000000-0000-4000-8000-000000000001',a:'00000000-0000-4000-8000-0000000000a1',b:'00000000-0000-4000-8000-0000000000b2',c:'00000000-0000-4000-8000-0000000000c3'};
 const prof=[{id:U.a,name:'سارة',color:'#e91e63',avatar:'data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7',loc:'الزقازيق، الشرقية',joined:'2025-12-20T10:00:00Z',bio:'بحب الطبخ والوصفات السريعة 🍲'},{id:U.b,name:'أحمد',color:'#00a884',loc:'المنصورة، الدقهلية',joined:'2026-02-10T10:00:00Z'},{id:U.c,name:'ليلى',color:'#9c27b0',joined:'2026-03-01T10:00:00Z'}],docs=[];
 const add=(col,id,d)=>docs.push({col,id,ts:d.ts,data:d});
 add('posts','p1',{uid:U.me,ts:now-5*H,x:'أول منشور تجريبي ليّا ✨',visibility:'public'});
 add('posts','p2',{uid:U.a,ts:now-3*H,x:'صباح الخير يا جماعة ☀️',visibility:'public'});
 add('posts','p3',{uid:U.me,ts:now-2*H,x:'منشور تاني للتجربة',visibility:'public'});
 add('posts','p4',{uid:U.me,ts:now-100*60000,x:'تجربة تصميم جديدة للبروفايل 🎨',visibility:'public',m:{k:'i',id:'dimg1'}});
 add('posts','p5',{uid:U.me,ts:now-80*60000,x:'لقطة من شغل الأسبوع ده',visibility:'public',m:{k:'i',id:'dimg2'}});
 add('posts','p6',{uid:U.me,ts:now-60*60000,x:'واحدة تالتة للشبكة',visibility:'public',m:{k:'i',id:'dimg3'}});
 add('posts','p7',{uid:U.me,ts:now-25*60000,x:'',visibility:'public',rp:'p2'});
 add('posts','p8',{uid:U.me,ts:now-90*60000,x:'شغل نور وليل 🌙',visibility:'public',m:{k:'i',id:'dimg4'}});
 add('posts','p9',{uid:U.me,ts:now-70*60000,x:'تجربة ألوان جديدة',visibility:'public',m:{k:'i',id:'dimg5'}});
 add('posts','p10',{uid:U.me,ts:now-50*60000,x:'لمسة أخيرة للشبكة',visibility:'public',m:{k:'i',id:'dimg6'}});
 add('posts','p11',{uid:U.b,ts:now-4*H,x:'أول تجربة ليّا على إكسوشيال 🙌',visibility:'public'});
 add('posts','p12',{uid:U.c,ts:now-90*60000,x:'مساء الخير يا جدعان 🌙',visibility:'public'});
 add('posts','pav1',{uid:U.me,ts:now-3*H,x:'',kind:'avatar',m:{k:'i',id:'dav1'},visibility:'public'});
 add('rx','rav1',{pid:'pav1',uid:U.a,e:'❤️',ts:now-150*60000});add('rx','rav2',{pid:'pav1',uid:U.b,e:'👍',ts:now-140*60000});
 add('cm','cav1',{pid:'pav1',uid:U.a,x:'صورة جميلة 😍',ts:now-130*60000});
 add('saves',kk(U.me)+'_p3',{pid:'p3',uid:U.me,ts:now-20*60000});
 var D4='data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI0IiBoZWlnaHQ9IjQiPjxyZWN0IHdpZHRoPSI0IiBoZWlnaHQ9IjQiIGZpbGw9IiMyYTJhM2EiLz48L3N2Zz4=',D5='data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI0IiBoZWlnaHQ9IjQiPjxyZWN0IHdpZHRoPSI0IiBoZWlnaHQ9IjQiIGZpbGw9IiMyYTJhM2EiLz48L3N2Zz4=',D6='data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI0IiBoZWlnaHQ9IjQiPjxyZWN0IHdpZHRoPSI0IiBoZWlnaHQ9IjQiIGZpbGw9IiMyYTJhM2EiLz48L3N2Zz4=';
var DAv='data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7';
 window.DEMO_MEDIA={dimg1:D1,dimg2:D2,dimg3:D3,dimg4:D4,dimg5:D5,dimg6:D6,dav1:DAv};;
 add('rx','r1',{pid:'p1',uid:U.a,e:'❤️',ts:now-4*H});add('rx','r2',{pid:'p1',uid:U.b,e:'👍',ts:now-90*60000});add('rx','r3',{pid:'p3',uid:U.c,e:'😂',ts:now-30*60000});
 add('cm','c1',{pid:'p1',uid:U.b,x:'منشور حلو!',ts:now-3*H});add('cm','c2',{pid:'p3',uid:U.a,x:'ههه جميل',ts:now-20*60000});
 add('cm','c3',{pid:'p1',uid:U.a,x:'فعلًا، الشكل الجديد جامد',rp:'c1',ts:now-2*H});
 add('rx','cl1',{pid:'c1',uid:U.a,e:'👍',ts:now-100*60000});add('rx','cl2',{pid:'c1',uid:U.c,e:'❤️',ts:now-95*60000});add('rx','cl3',{pid:'c3',uid:U.b,e:'👍',ts:now-90*60000});
 add('ms','m1',{from:U.a,to:U.me,x:'أهلاً! عامل إيه؟',ts:now-H});
 add('ms','m2',{from:U.me,to:U.a,x:'تمام الحمد لله، بجرب الشكل الجديد',ts:now-55*60000});
 add('ms','m3',{from:U.a,to:U.me,x:'شكله حلو أوي بصراحة 👌',ts:now-50*60000});
 add('ms','m4',{from:U.me,to:U.a,x:'لسه فيه حاجات جاية كمان 😉',ts:now-45*60000});
 add('st','s1',{uid:U.a,ts:now-H,x:'يوم جميل',g:1});add('fw',kk(U.me)+'_'+kk(U.a),{a:U.me,b:U.a,ts:now-6*H});
 add('ms','m5',{from:U.b,to:U.me,x:'أهلًا! شفت البروفايل بتاعك 👋',ts:now-30*60000});
 add('fw',kk(U.b)+'_'+kk(U.me),{a:U.b,b:U.me,ts:now-2*H,st:'pending'});add('fw',kk(U.me)+'_'+kk(U.c),{a:U.me,b:U.c,ts:now-3*H,st:'ok',ats:now-H});
 add('st','s0',{uid:U.me,ts:now-2*H,x:'قصة تجريبية من حسابي ✨',g:2});
 add('saves',kk(U.me)+'_p2',{pid:'p2',uid:U.me,ts:now-40*60000});
 add('sv','s0_'+kk(U.b),{sid:'s0',uid:U.b,ts:now-90*60000});add('sv','s0_'+kk(U.c),{sid:'s0',uid:U.c,ts:now-80*60000});add('sv','s0_'+kk(U.a),{sid:'s0',uid:U.a,ts:now-70*60000});
 add('rx','s0_'+kk(U.a),{pid:'s0',uid:U.a,e:'❤️',ts:now-65*60000});
 class Q{constructor(t){this.t=t;this.f=[];this.op='select';this.pl=null;this.lim=1e9}
  select(){return this}eq(k,v){this.f.push(x=>x[k]===v);return this}neq(k,v){this.f.push(x=>x[k]!==v);return this}in(k,a){this.f.push(x=>a.includes(x[k]));return this}
  order(){return this}limit(n){this.lim=n;return this}upsert(p){this.op='up';this.pl=p;return this}update(p){this.op='upd';this.pl=p;return this}maybeSingle(){this.single=1;return this}delete(){this.op='del';return this}
  then(a,b){return Promise.resolve(this.run()).then(a,b)}
  run(){if(this.t==='profiles'){const all=[meRow,...prof],rows=all.filter(p=>this.f.every(f=>f(p)));if(this.op==='up')return{error:null};if(this.op==='upd'){rows.forEach(r=>Object.assign(r,this.pl));return{data:rows.map(r=>({id:r.id})),error:null}}return this.single?{data:rows[0]||null,error:null}:{data:rows.slice(0,this.lim),error:null}}
   if(this.op==='up'){const r={col:this.pl.col,id:this.pl.id,ts:this.pl.ts,data:this.pl.data},i=docs.findIndex(d=>d.col===r.col&&d.id===r.id);i>=0?docs[i]=r:docs.push(r);return{error:null}}
   const rows=docs.filter(d=>this.f.every(f=>f(d)));if(this.op==='del'){rows.forEach(r=>docs.splice(docs.indexOf(r),1));return{data:rows.map(r=>({id:r.id})),error:null}}
   rows.sort((x,y)=>y.ts-x.ts);return{data:rows.slice(0,this.lim).map(r=>({id:r.id,data:r.data})),error:null}}}
 const files={},meRow={id:U.me,name:'مستخدم تجريبي',color:'#6a4cff',avatar:DAv,loc:'الزقازيق، الشرقية',joined:'2026-01-15T10:00:00Z',bio:'حساب تجريبي للمعاينة'},ch={on(){return ch},subscribe(){return ch}},no=async()=>({error:{message:'الرفع غير متاح في الوضع المحلي'}});
 return{auth:{getSession:async()=>({data:{session:{user:{id:U.me,email:'demo@local',user_metadata:{full_name:'مستخدم تجريبي'}}}}}),signInWithOAuth:async()=>{},signOut:async()=>{},onAuthStateChange:()=>({data:{subscription:{unsubscribe(){}}}})},
  from:t=>new Q(t),channel:()=>ch,removeChannel(){},storage:{from:b=>({createSignedUrl:async p=>files[b+p]?{data:{signedUrl:files[b+p]},error:null}:{data:null,error:{message:'demo'}},getPublicUrl:p=>({data:{publicUrl:files[b+p]||''}}),upload:async(p,blob)=>(files[b+p]=URL.createObjectURL(blob),{error:null}),remove:async()=>({error:null})})}}}

async function seed(){
 if(Object.keys(D.pages).length||Object.keys(D.groups).length)return;
 const now=Date.now(),H=36e5;
 UC['democv1']='data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI0IiBoZWlnaHQ9IjQiPjxyZWN0IHdpZHRoPSI0IiBoZWlnaHQ9IjQiIGZpbGw9IiMyYTJhM2EiLz48L3N2Zz4=';UC['democv2']='data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI0IiBoZWlnaHQ9IjQiPjxyZWN0IHdpZHRoPSI0IiBoZWlnaHQ9IjQiIGZpbGw9IiMyYTJhM2EiLz48L3N2Zz4=';UC['demoimg1']='data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI0IiBoZWlnaHQ9IjQiPjxyZWN0IHdpZHRoPSI0IiBoZWlnaHQ9IjQiIGZpbGw9IiMyYTJhM2EiLz48L3N2Zz4=';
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
