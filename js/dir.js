
/* ===== دليل الأماكن — كفر صقر، الشرقية (بيانات من أدلة عامة) ===== */
(function(){
  'use strict';
  var E=function(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})};
  var $=function(s,r){return (r||document).querySelector(s)};
  var $$=function(s,r){return [].slice.call((r||document).querySelectorAll(s))};

  /* مركز المدينة — كفر صقر، محافظة الشرقية */
  var AREA={name:'محافظة الشرقية'};
  var CITIES=[{k:'cai_1',t:'مصر الجديدة',g:'cai'},{k:'cai_2',t:'مدينة نصر',g:'cai'},{k:'cai_3',t:'المعادي',g:'cai'},{k:'cai_4',t:'حلوان',g:'cai'},{k:'cai_5',t:'شبرا',g:'cai'},{k:'cai_6',t:'وسط البلد',g:'cai'},{k:'cai_7',t:'الزمالك',g:'cai'},{k:'cai_8',t:'المقطم',g:'cai'},{k:'cai_9',t:'القاهرة الجديدة',g:'cai'},{k:'cai_10',t:'السيدة زينب',g:'cai'},{k:'cai_11',t:'عابدين',g:'cai'},{k:'cai_12',t:'بولاق',g:'cai'},{k:'cai_13',t:'الشرابية',g:'cai'},{k:'cai_14',t:'حدائق القبة',g:'cai'},{k:'cai_15',t:'منشية ناصر',g:'cai'},{k:'cai_16',t:'المرج',g:'cai'},{k:'cai_17',t:'شبرا الخيمة',g:'cai'},{k:'giz_1',t:'البدرشين',g:'giz'},{k:'giz_2',t:'الصف',g:'giz'},{k:'giz_3',t:'أطفيح',g:'giz'},{k:'giz_4',t:'العياط',g:'giz'},{k:'giz_5',t:'منشأة القناطر',g:'giz'},{k:'giz_6',t:'أوسيم',g:'giz'},{k:'giz_7',t:'كرداسة',g:'giz'},{k:'giz_8',t:'أبو النمرس',g:'giz'},{k:'alx_1',t:'برج العرب',g:'alx'},{k:'alx_2',t:'العجمي',g:'alx'},{k:'alx_3',t:'المنتزه',g:'alx'},{k:'alx_4',t:'سيدي جابر',g:'alx'},{k:'alx_5',t:'العطارين',g:'alx'},{k:'alx_6',t:'محرم بك',g:'alx'},{k:'alx_7',t:'الجمرك',g:'alx'},{k:'alx_8',t:'العامرية',g:'alx'},{k:'alx_9',t:'أبو قير',g:'alx'},{k:'alx_10',t:'المندرة',g:'alx'},{k:'alx_11',t:'كرموز',g:'alx'},{k:'alx_12',t:'سموحة',g:'alx'},{k:'red_1',t:'الغردقة',g:'red'},{k:'red_2',t:'سفاجا',g:'red'},{k:'red_3',t:'القصير',g:'red'},{k:'red_4',t:'مرسى علم',g:'red'},{k:'red_5',t:'رأس غارب',g:'red'},{k:'red_6',t:'حلايب',g:'red'},{k:'red_7',t:'الشلاتين',g:'red'},{k:'ssi_1',t:'شرم الشيخ',g:'ssi'},{k:'ssi_2',t:'دهب',g:'ssi'},{k:'ssi_3',t:'نويبع',g:'ssi'},{k:'ssi_4',t:'طابا',g:'ssi'},{k:'ssi_5',t:'سانت كاترين',g:'ssi'},{k:'ssi_6',t:'أبو رديس',g:'ssi'},{k:'ssi_7',t:'رأس سدر',g:'ssi'},{k:'ssi_8',t:'الطور',g:'ssi'},{k:'ssi_9',t:'أبو زنيمة',g:'ssi'},{k:'dak_1',t:'المنصورة',g:'dak'},{k:'dak_2',t:'طلخا',g:'dak'},{k:'dak_3',t:'ميت غمر',g:'dak'},{k:'dak_4',t:'دكرنس',g:'dak'},{k:'dak_5',t:'أجا',g:'dak'},{k:'dak_6',t:'منية النصر',g:'dak'},{k:'dak_7',t:'السنبلاوين',g:'dak'},{k:'dak_8',t:'بني عبيد',g:'dak'},{k:'dak_9',t:'المنزلة',g:'dak'},{k:'dak_10',t:'تمي الأمديد',g:'dak'},{k:'dak_11',t:'الجمالية',g:'dak'},{k:'dak_12',t:'شربين',g:'dak'},{k:'dak_13',t:'المطرية',g:'dak'},{k:'dak_14',t:'بلقاس',g:'dak'},{k:'dak_15',t:'ميت سلسيل',g:'dak'},{k:'dak_16',t:'محلة دمنة',g:'dak'},{k:'dak_17',t:'نبروه',g:'dak'},{k:'ks',t:'كفر صقر',g:'shr'},{k:'zag',t:'الزقازيق',g:'shr'},{k:'mq',t:'منيا القمح',g:'shr'},{k:'bil',t:'بلبيس',g:'shr'},{k:'ram',t:'العاشر من رمضان',g:'shr'},{k:'faq',t:'فاقوس',g:'shr'},{k:'abk',t:'أبو كبير',g:'shr'},{k:'hah',t:'ههيا',g:'shr'},{k:'dn',t:'ديرب نجم',g:'shr'},{k:'hus',t:'الحسينية',g:'shr'},{k:'ah',t:'أبو حماد',g:'shr'},{k:'ibr',t:'الإبراهيمية',g:'shr'},{k:'os',t:'أولاد صقر',g:'shr'},{k:'msh',t:'مشتول السوق',g:'shr'},{k:'shr_15',t:'صان الحجر',g:'shr'},{k:'shr_16',t:'منشأة أبو عمر',g:'shr'},{k:'asw_1',t:'أسوان',g:'asw'},{k:'asw_2',t:'دراو',g:'asw'},{k:'asw_3',t:'كوم أمبو',g:'asw'},{k:'asw_4',t:'نصر النوبة',g:'asw'},{k:'asw_5',t:'إدفو',g:'asw'},{k:'qal_1',t:'بنها',g:'qal'},{k:'qal_2',t:'قليوب',g:'qal'},{k:'qal_3',t:'القناطر الخيرية',g:'qal'},{k:'qal_4',t:'الخانكة',g:'qal'},{k:'qal_5',t:'كفر شكر',g:'qal'},{k:'qal_6',t:'طوخ',g:'qal'},{k:'qal_7',t:'شبين القناطر',g:'qal'},{k:'lux_1',t:'الزينية',g:'lux'},{k:'lux_2',t:'البياضية',g:'lux'},{k:'lux_3',t:'الطود',g:'lux'},{k:'lux_4',t:'القرنة',g:'lux'},{k:'lux_5',t:'أرمنت',g:'lux'},{k:'lux_6',t:'إسنا',g:'lux'},{k:'lux_7',t:'الأقصر',g:'lux'},{k:'soh_1',t:'سوهاج',g:'soh'},{k:'soh_2',t:'أخميم',g:'soh'},{k:'soh_3',t:'البلينا',g:'soh'},{k:'soh_4',t:'المراغة',g:'soh'},{k:'soh_5',t:'المنشأة',g:'soh'},{k:'soh_6',t:'دار السلام',g:'soh'},{k:'soh_7',t:'جرجا',g:'soh'},{k:'soh_8',t:'جهينة',g:'soh'},{k:'soh_9',t:'ساقلته',g:'soh'},{k:'soh_10',t:'طما',g:'soh'},{k:'soh_11',t:'طهطا',g:'soh'},{k:'soh_12',t:'جزيرة شندويل',g:'soh'},{k:'mat_1',t:'مرسى مطروح',g:'mat'},{k:'mat_2',t:'العلمين',g:'mat'},{k:'mat_3',t:'الحمام',g:'mat'},{k:'mat_4',t:'الضبعة',g:'mat'},{k:'mat_5',t:'سيدي براني',g:'mat'},{k:'mat_6',t:'السلوم',g:'mat'},{k:'mat_7',t:'النجيلة',g:'mat'},{k:'mat_8',t:'سيوة',g:'mat'},{k:'beh_1',t:'دمنهور',g:'beh'},{k:'beh_2',t:'كفر الدوار',g:'beh'},{k:'beh_3',t:'رشيد',g:'beh'},{k:'beh_4',t:'إدكو',g:'beh'},{k:'beh_5',t:'أبو المطامير',g:'beh'},{k:'beh_6',t:'أبو حمص',g:'beh'},{k:'beh_7',t:'الدلنجات',g:'beh'},{k:'beh_8',t:'المحمودية',g:'beh'},{k:'beh_9',t:'الرحمانية',g:'beh'},{k:'beh_10',t:'إيتاي البارود',g:'beh'},{k:'beh_11',t:'حوش عيسى',g:'beh'},{k:'beh_12',t:'شبراخيت',g:'beh'},{k:'beh_13',t:'كوم حمادة',g:'beh'},{k:'beh_14',t:'بدر',g:'beh'},{k:'beh_15',t:'وادي النطرون',g:'beh'},{k:'asy_1',t:'أسيوط',g:'asy'},{k:'asy_2',t:'ديروط',g:'asy'},{k:'asy_3',t:'منفلوط',g:'asy'},{k:'asy_4',t:'القوصية',g:'asy'},{k:'asy_5',t:'أبنوب',g:'asy'},{k:'asy_6',t:'أبو تيج',g:'asy'},{k:'asy_7',t:'الغنايم',g:'asy'},{k:'asy_8',t:'ساحل سليم',g:'asy'},{k:'asy_9',t:'البداري',g:'asy'},{k:'asy_10',t:'صدفا',g:'asy'},{k:'asy_11',t:'الفتح',g:'asy'},{k:'dam_1',t:'دمياط',g:'dam'},{k:'dam_2',t:'فارسكور',g:'dam'},{k:'dam_3',t:'كفر سعد',g:'dam'},{k:'dam_4',t:'الزرقا',g:'dam'},{k:'dam_5',t:'كفر البطيخ',g:'dam'},{k:'gha_1',t:'طنطا',g:'gha'},{k:'gha_2',t:'المحلة الكبرى',g:'gha'},{k:'gha_3',t:'كفر الزيات',g:'gha'},{k:'gha_4',t:'زفتى',g:'gha'},{k:'gha_5',t:'السنطة',g:'gha'},{k:'gha_6',t:'قطور',g:'gha'},{k:'gha_7',t:'بسيون',g:'gha'},{k:'gha_8',t:'سمنود',g:'gha'},{k:'min_1',t:'المنيا',g:'min'},{k:'min_2',t:'العدوة',g:'min'},{k:'min_3',t:'مغاغة',g:'min'},{k:'min_4',t:'بني مزار',g:'min'},{k:'min_5',t:'مطاي',g:'min'},{k:'min_6',t:'سمالوط',g:'min'},{k:'min_7',t:'أبو قرقاص',g:'min'},{k:'min_8',t:'ملوي',g:'min'},{k:'min_9',t:'دير مواس',g:'min'},{k:'suz_1',t:'الأربعين',g:'suz'},{k:'suz_2',t:'عتاقة',g:'suz'},{k:'suz_3',t:'السويس',g:'suz'},{k:'suz_4',t:'الجناين',g:'suz'},{k:'suz_5',t:'فيصل',g:'suz'},{k:'mon_1',t:'شبين الكوم',g:'mon'},{k:'mon_2',t:'السادات',g:'mon'},{k:'mon_3',t:'منوف',g:'mon'},{k:'mon_4',t:'أشمون',g:'mon'},{k:'mon_5',t:'الباجور',g:'mon'},{k:'mon_6',t:'قويسنا',g:'mon'},{k:'mon_7',t:'بركة السبع',g:'mon'},{k:'mon_8',t:'تلا',g:'mon'},{k:'mon_9',t:'الشهداء',g:'mon'},{k:'qen_1',t:'قنا',g:'qen'},{k:'qen_2',t:'أبو تشت',g:'qen'},{k:'qen_3',t:'نجع حمادي',g:'qen'},{k:'qen_4',t:'دشنا',g:'qen'},{k:'qen_5',t:'الوقف',g:'qen'},{k:'qen_6',t:'قفط',g:'qen'},{k:'qen_7',t:'نقادة',g:'qen'},{k:'qen_8',t:'قوص',g:'qen'},{k:'qen_9',t:'فرشوط',g:'qen'},{k:'bns_1',t:'بني سويف',g:'bns'},{k:'bns_2',t:'الواسطى',g:'bns'},{k:'bns_3',t:'ناصر',g:'bns'},{k:'bns_4',t:'إهناسيا',g:'bns'},{k:'bns_5',t:'ببا',g:'bns'},{k:'bns_6',t:'سمسطا',g:'bns'},{k:'bns_7',t:'الفشن',g:'bns'},{k:'wad_1',t:'باريس',g:'wad'},{k:'wad_2',t:'الداخلة',g:'wad'},{k:'wad_3',t:'الفرافرة',g:'wad'},{k:'wad_4',t:'بلاط',g:'wad'},{k:'wad_5',t:'الخارجة',g:'wad'},{k:'pts_1',t:'الشرق',g:'pts'},{k:'pts_2',t:'المناخ',g:'pts'},{k:'pts_3',t:'الزهور',g:'pts'},{k:'pts_4',t:'الجنوب',g:'pts'},{k:'pts_5',t:'بورفؤاد',g:'pts'},{k:'pts_6',t:'غرب',g:'pts'},{k:'kfs_1',t:'كفر الشيخ',g:'kfs'},{k:'kfs_2',t:'دسوق',g:'kfs'},{k:'kfs_3',t:'فوه',g:'kfs'},{k:'kfs_4',t:'مطوبس',g:'kfs'},{k:'kfs_5',t:'البرلس',g:'kfs'},{k:'kfs_6',t:'الحامول',g:'kfs'},{k:'kfs_7',t:'بيلا',g:'kfs'},{k:'kfs_8',t:'الرياض',g:'kfs'},{k:'kfs_9',t:'سيدي سالم',g:'kfs'},{k:'kfs_10',t:'قلين',g:'kfs'},{k:'fay_1',t:'الفيوم',g:'fay'},{k:'fay_2',t:'طامية',g:'fay'},{k:'fay_3',t:'سنورس',g:'fay'},{k:'fay_4',t:'إطسا',g:'fay'},{k:'fay_5',t:'إبشواي',g:'fay'},{k:'fay_6',t:'يوسف الصديق',g:'fay'},{k:'fay_7',t:'الشواشنة',g:'fay'},{k:'fay_8',t:'سنهور القبلية',g:'fay'},{k:'ism_1',t:'الإسماعيلية',g:'ism'},{k:'ism_2',t:'فايد',g:'ism'},{k:'ism_3',t:'القنطرة شرق',g:'ism'},{k:'ism_4',t:'القنطرة غرب',g:'ism'},{k:'ism_5',t:'التل الكبير',g:'ism'},{k:'ism_6',t:'أبو صوير',g:'ism'},{k:'ism_7',t:'القصاصين',g:'ism'},{k:'nsi_1',t:'العريش',g:'nsi'},{k:'nsi_2',t:'بئر العبد',g:'nsi'},{k:'nsi_3',t:'الشيخ زويد',g:'nsi'},{k:'nsi_4',t:'رفح',g:'nsi'},{k:'nsi_5',t:'الحسنة',g:'nsi'},{k:'nsi_6',t:'نخل',g:'nsi'}];var GOVC={cai:[['cai_1','مصر الجديدة'],['cai_2','مدينة نصر'],['cai_3','المعادي'],['cai_4','حلوان'],['cai_5','شبرا'],['cai_6','وسط البلد'],['cai_7','الزمالك'],['cai_8','المقطم'],['cai_9','القاهرة الجديدة'],['cai_10','السيدة زينب'],['cai_11','عابدين'],['cai_12','بولاق'],['cai_13','الشرابية'],['cai_14','حدائق القبة'],['cai_15','منشية ناصر'],['cai_16','المرج'],['cai_17','شبرا الخيمة']],giz:[['giz_1','البدرشين'],['giz_2','الصف'],['giz_3','أطفيح'],['giz_4','العياط'],['giz_5','منشأة القناطر'],['giz_6','أوسيم'],['giz_7','كرداسة'],['giz_8','أبو النمرس']],alx:[['alx_1','برج العرب'],['alx_2','العجمي'],['alx_3','المنتزه'],['alx_4','سيدي جابر'],['alx_5','العطارين'],['alx_6','محرم بك'],['alx_7','الجمرك'],['alx_8','العامرية'],['alx_9','أبو قير'],['alx_10','المندرة'],['alx_11','كرموز'],['alx_12','سموحة']],red:[['red_1','الغردقة'],['red_2','سفاجا'],['red_3','القصير'],['red_4','مرسى علم'],['red_5','رأس غارب'],['red_6','حلايب'],['red_7','الشلاتين']],ssi:[['ssi_1','شرم الشيخ'],['ssi_2','دهب'],['ssi_3','نويبع'],['ssi_4','طابا'],['ssi_5','سانت كاترين'],['ssi_6','أبو رديس'],['ssi_7','رأس سدر'],['ssi_8','الطور'],['ssi_9','أبو زنيمة']],dak:[['dak_1','المنصورة'],['dak_2','طلخا'],['dak_3','ميت غمر'],['dak_4','دكرنس'],['dak_5','أجا'],['dak_6','منية النصر'],['dak_7','السنبلاوين'],['dak_8','بني عبيد'],['dak_9','المنزلة'],['dak_10','تمي الأمديد'],['dak_11','الجمالية'],['dak_12','شربين'],['dak_13','المطرية'],['dak_14','بلقاس'],['dak_15','ميت سلسيل'],['dak_16','محلة دمنة'],['dak_17','نبروه']],shr:[['ks','كفر صقر'],['zag','الزقازيق'],['mq','منيا القمح'],['bil','بلبيس'],['ram','العاشر من رمضان'],['faq','فاقوس'],['abk','أبو كبير'],['hah','ههيا'],['dn','ديرب نجم'],['hus','الحسينية'],['ah','أبو حماد'],['ibr','الإبراهيمية'],['os','أولاد صقر'],['msh','مشتول السوق'],['shr_15','صان الحجر'],['shr_16','منشأة أبو عمر']],asw:[['asw_1','أسوان'],['asw_2','دراو'],['asw_3','كوم أمبو'],['asw_4','نصر النوبة'],['asw_5','إدفو']],qal:[['qal_1','بنها'],['qal_2','قليوب'],['qal_3','القناطر الخيرية'],['qal_4','الخانكة'],['qal_5','كفر شكر'],['qal_6','طوخ'],['qal_7','شبين القناطر']],lux:[['lux_1','الزينية'],['lux_2','البياضية'],['lux_3','الطود'],['lux_4','القرنة'],['lux_5','أرمنت'],['lux_6','إسنا'],['lux_7','الأقصر']],soh:[['soh_1','سوهاج'],['soh_2','أخميم'],['soh_3','البلينا'],['soh_4','المراغة'],['soh_5','المنشأة'],['soh_6','دار السلام'],['soh_7','جرجا'],['soh_8','جهينة'],['soh_9','ساقلته'],['soh_10','طما'],['soh_11','طهطا'],['soh_12','جزيرة شندويل']],mat:[['mat_1','مرسى مطروح'],['mat_2','العلمين'],['mat_3','الحمام'],['mat_4','الضبعة'],['mat_5','سيدي براني'],['mat_6','السلوم'],['mat_7','النجيلة'],['mat_8','سيوة']],beh:[['beh_1','دمنهور'],['beh_2','كفر الدوار'],['beh_3','رشيد'],['beh_4','إدكو'],['beh_5','أبو المطامير'],['beh_6','أبو حمص'],['beh_7','الدلنجات'],['beh_8','المحمودية'],['beh_9','الرحمانية'],['beh_10','إيتاي البارود'],['beh_11','حوش عيسى'],['beh_12','شبراخيت'],['beh_13','كوم حمادة'],['beh_14','بدر'],['beh_15','وادي النطرون']],asy:[['asy_1','أسيوط'],['asy_2','ديروط'],['asy_3','منفلوط'],['asy_4','القوصية'],['asy_5','أبنوب'],['asy_6','أبو تيج'],['asy_7','الغنايم'],['asy_8','ساحل سليم'],['asy_9','البداري'],['asy_10','صدفا'],['asy_11','الفتح']],dam:[['dam_1','دمياط'],['dam_2','فارسكور'],['dam_3','كفر سعد'],['dam_4','الزرقا'],['dam_5','كفر البطيخ']],gha:[['gha_1','طنطا'],['gha_2','المحلة الكبرى'],['gha_3','كفر الزيات'],['gha_4','زفتى'],['gha_5','السنطة'],['gha_6','قطور'],['gha_7','بسيون'],['gha_8','سمنود']],min:[['min_1','المنيا'],['min_2','العدوة'],['min_3','مغاغة'],['min_4','بني مزار'],['min_5','مطاي'],['min_6','سمالوط'],['min_7','أبو قرقاص'],['min_8','ملوي'],['min_9','دير مواس']],suz:[['suz_1','الأربعين'],['suz_2','عتاقة'],['suz_3','السويس'],['suz_4','الجناين'],['suz_5','فيصل']],mon:[['mon_1','شبين الكوم'],['mon_2','السادات'],['mon_3','منوف'],['mon_4','أشمون'],['mon_5','الباجور'],['mon_6','قويسنا'],['mon_7','بركة السبع'],['mon_8','تلا'],['mon_9','الشهداء']],qen:[['qen_1','قنا'],['qen_2','أبو تشت'],['qen_3','نجع حمادي'],['qen_4','دشنا'],['qen_5','الوقف'],['qen_6','قفط'],['qen_7','نقادة'],['qen_8','قوص'],['qen_9','فرشوط']],bns:[['bns_1','بني سويف'],['bns_2','الواسطى'],['bns_3','ناصر'],['bns_4','إهناسيا'],['bns_5','ببا'],['bns_6','سمسطا'],['bns_7','الفشن']],wad:[['wad_1','باريس'],['wad_2','الداخلة'],['wad_3','الفرافرة'],['wad_4','بلاط'],['wad_5','الخارجة']],pts:[['pts_1','الشرق'],['pts_2','المناخ'],['pts_3','الزهور'],['pts_4','الجنوب'],['pts_5','بورفؤاد'],['pts_6','غرب']],kfs:[['kfs_1','كفر الشيخ'],['kfs_2','دسوق'],['kfs_3','فوه'],['kfs_4','مطوبس'],['kfs_5','البرلس'],['kfs_6','الحامول'],['kfs_7','بيلا'],['kfs_8','الرياض'],['kfs_9','سيدي سالم'],['kfs_10','قلين']],fay:[['fay_1','الفيوم'],['fay_2','طامية'],['fay_3','سنورس'],['fay_4','إطسا'],['fay_5','إبشواي'],['fay_6','يوسف الصديق'],['fay_7','الشواشنة'],['fay_8','سنهور القبلية']],ism:[['ism_1','الإسماعيلية'],['ism_2','فايد'],['ism_3','القنطرة شرق'],['ism_4','القنطرة غرب'],['ism_5','التل الكبير'],['ism_6','أبو صوير'],['ism_7','القصاصين']],nsi:[['nsi_1','العريش'],['nsi_2','بئر العبد'],['nsi_3','الشيخ زويد'],['nsi_4','رفح'],['nsi_5','الحسنة'],['nsi_6','نخل']]};var CITYTXT={};CITIES.forEach(function(c){CITYTXT[c.k]=c.t});
  var GOVS=[{k:'cai',t:'القاهرة'},{k:'giz',t:'الجيزة'},{k:'alx',t:'الإسكندرية'},{k:'red',t:'البحر الأحمر'},{k:'ssi',t:'جنوب سيناء'},{k:'dak',t:'الدقهلية'},{k:'shr',t:'الشرقية'},{k:'asw',t:'أسوان'},{k:'qal',t:'القليوبية'},{k:'lux',t:'الأقصر'},{k:'soh',t:'سوهاج'},{k:'mat',t:'مطروح'},{k:'beh',t:'البحيرة'},{k:'asy',t:'أسيوط'},{k:'dam',t:'دمياط'},{k:'gha',t:'الغربية'},{k:'min',t:'المنيا'},{k:'suz',t:'السويس'},{k:'mon',t:'المنوفية'},{k:'qen',t:'قنا'},{k:'bns',t:'بني سويف'},{k:'wad',t:'الوادي الجديد'},{k:'pts',t:'بورسعيد'},{k:'kfs',t:'كفر الشيخ'},{k:'fay',t:'الفيوم'},{k:'ism',t:'الإسماعيلية'},{k:'nsi',t:'شمال سيناء'}];var GOVN={};GOVS.forEach(function(g){GOVN[g.k]=g.t});var GOVBYT={};GOVS.forEach(function(g){GOVBYT[norm(g.t)]=g.k});var govCode=function(t){var n=norm(t).replace(/^محافظه/,'').trim();if(!n)return '';if(GOVN[n])return n;if(GOVBYT[n])return GOVBYT[n];for(var k in GOVBYT){if(n.indexOf(k)>=0)return GOVBYT[k]}return ''};window.__govCode=govCode;var SHC={};CITIES.forEach(function(c){SHC[c.k]=1});var cityOf=function(k){for(var i=0;i<CITIES.length;i++)if(CITIES[i].k===k)return CITIES[i];if(GOVN[k])return {k:k,t:GOVN[k]};var _t=String(k==null?'':k).trim();return {k:k,t:(_t&&_t!=='all'&&_t!=='shr'&&!/^[a-z]{2,3}$/i.test(_t))?_t:'الشرقية'}};var DIRV='v136-clean1';var CURVER='';try{CURVER=localStorage.getItem('xdirVer')||''}catch(e){}
var DIRCACHE='xdir-'+DIRV;var __ds={net:0,cache:0,mem:0};var MEMMAP={};
function cacheOpen(n){try{return ('caches' in window)?caches.open(n||DIRCACHE):null}catch(e){return null}}
function execTxt(t){var s=document.createElement('script');s.text=t;document.head.appendChild(s)}
function storeIn(c,src,t){try{if(c)c.put(src,new Response(t,{headers:{'Content-Type':'application/javascript; charset=utf-8'}}))}catch(e){}}
function loadScriptText(src,cb,fail){if(MEMMAP[src]!==undefined){__ds.mem++;execTxt(MEMMAP[src]);cb&&cb();return}
function fromNet(){fetch(src,{cache:'no-store'}).then(function(r){if(!r.ok){var co0=cacheOpen();if(co0&&co0.then)co0.then(function(c){try{if(c)c.put(src,new Response('',{status:404}))}catch(e){}});throw 0}return r.text()}).then(function(t){__ds.net++;MEMMAP[src]=t;execTxt(t);var co=cacheOpen();if(co&&co.then)co.then(function(c){storeIn(c,src,t)});cb&&cb()}).catch(function(){fail&&fail()})}
var co=cacheOpen();if(co&&co.then){co.then(function(c){return c.match(src)}).then(function(m){if(m){if(!m.ok){__ds.cache++;fail&&fail();return}__ds.cache++;return m.text().then(function(t){MEMMAP[src]=t;execTxt(t);cb&&cb()})}fromNet()}).catch(fromNet)}else{fromNet()}}
function prefetch(){try{fetch('dir-manifest.json?cb='+Date.now(),{cache:'no-store'}).then(function(r){return r.json()}).then(function(j){if(!j||!j.v||j.v===CURVER||!j.files||!j.files.length)return;
var name='xdir-'+j.v;cacheOpen(name).then(function(c){if(!c)return;var i=0;function step(){if(i>=j.files.length){try{localStorage.setItem('xdirVer',j.v)}catch(e){}DIRCACHE=name;return}
var f=j.files[i++];c.match(f).then(function(m){if(m){step();return}return fetch(f,{cache:'no-store'}).then(function(r){return r.ok?r.text():null}).then(function(t){if(t)storeIn(c,f,t);step()}).catch(function(){step()})})}step()})}).catch(function(){})}catch(e){}}
function cleanOld(){try{if(!('caches' in window))return;var cur='xdir-'+(CURVER||DIRV);caches.keys().then(function(ks){ks.forEach(function(k){if(k.indexOf('xdir-')===0&&k!==cur)caches.delete(k)})})}catch(e){}}
cleanOld();
function loadPart(code,n){window.XDIR_EG=window.XDIR_EG||{};var k='_p_'+code+'_'+n;if(window.XDIR_EG[k])return;window.XDIR_EG[k]=1;loadScriptText('dir-eg-'+code+'-'+n+'.js',function(){mergeGov(code);render();loadPart(code,n+1)},function(){})}function mergeGov(code){var rows=(window.XDIR_EG||{})[code]||[];var seen={};PLACES.forEach(function(p){seen[p.id]=1});var add=0;rows.forEach(function(p){if(!seen[p.id]&&keepP(p)){PLACES.push(p);seen[p.id]=1;add++}});return add}function mergeLegacy(){var arr=[].concat(window.XDIR1||[],window.XDIR2||[]);if(!arr.length)return 0;var seen={};PLACES.forEach(function(p){seen[p.id]=1});var add=0;arr.forEach(function(p){if(p&&p.id&&!seen[p.id]&&keepP(p)){PLACES.push(p);seen[p.id]=1;add++}});return add}function loadLegacy(f){window.XDIR_EG=window.XDIR_EG||{};var k='_lg_'+f;if(window.XDIR_EG[k])return;window.XDIR_EG[k]=1;loadScriptText(f,function(){mergeLegacy();try{render()}catch(e){}},function(){window.XDIR_EG[k]=0})}function ensureLegacy(){var a=mergeLegacy();window.__dirEnsure=ensureLegacy;if(!(window.XDIR1||[]).length)loadLegacy('dir-data1.js');if(!(window.XDIR2||[]).length)loadLegacy('dir-data2.js');return a}function loadGov(code){window.XDIR_EG=window.XDIR_EG||{};if((window.XDIR_EG[code]||[]).length)return;if(window.XDIR_EG['_l_'+code])return;window.XDIR_EG['_l_'+code]=1;loadScriptText('dir-eg-'+code+'.js',function(){mergeGov(code);render();loadPart(code,1)},function(){window.XDIR_EG['_l_'+code]=0;try{toast('مش قادرين نحمّل بيانات المحافظة، جرب تاني')}catch(e){}})}

  var CATS=[
    {k:'food',t:'مطاعم',c:'#f97316'},
    {k:'cafe',t:'كافيهات',c:'#b45309'},
    {k:'pharm',t:'صيدليات',c:'#10b981'},
    {k:'clinic',t:'عيادات',c:'#ef4444'},
    {k:'shop',t:'محلات',c:'#3b82f6'},
    {k:'hotel',t:'فنادق',c:'#0ea5e9'},
    {k:'fuel',t:'بنزينات',c:'#eab308'},
    {k:'school',t:'مدارس',c:'#6366f1'},
    {k:'fun',t:'ترفيه',c:'#ec4899'},
    {k:'gov',t:'حكومة',c:'#64748b'},
    {k:'craft',t:'صنايعية',c:'#8b5cf6'},
    {k:'service',t:'خدمات',c:'#14b8a6'},
    {k:'other',t:'غير مصنف',c:'#94a3b8'}
  ];
  var catOf=function(k){for(var i=0;i<CATS.length;i++)if(CATS[i].k===k)return CATS[i];return {k:k,t:k,c:'#64748b'}};

  var NEWP=[];
  var NEWSRC={};
  var SRC={"fk":{"n":"دليل فاقوس","u":"https://fakous.com/"},"osm":{"n":"OpenStreetMap","u":"https://www.openstreetmap.org/copyright"},"ov":{"n":"Overture Maps","u":"https://overturemaps.org/"}};

  /* كل مكان هنا مصدره مذكور: s يشاور على SRC، ولو فيه su فده لينك صفحة المكان نفسها عند المصدر. الحقول اللي مش متأكدين منها سايبينها فاضية بدل ما نخترعها. */
  /* فلتر أسماء الأماكن: بيرمي السجلات اللي اسمها مش اسم حقيقي (أرقام بس، فيها =، أو اسم عام زي Coffee Shop 007) */
var NFD=0,NFS={};
var NGEN=['مطعم','مطاعم','كافيه','كافية','كوفي شوب','كوفي','قهوة','مقهى','محل','سوبر ماركت','ماركت','بقالة','صيدلية','مخبز','فرن','فندق','مدرسة','مسجد','بنزينة','محطة وقود','جيم','صالون','حلاق','مغسلة','مكتب','شركة','مركز','عيادة','مستشفى','بوتيك','متجر','حديقة','مشويات','كشري','فول','ساندوتش','restaurant','cafe','coffee shop','coffee','shop','store','market','supermarket','pharmacy','bakery','hotel','school','mosque','gas station','fuel','gym','salon','barber','laundry','office','company','clinic','hospital','boutique','park','leisure','place','location','poi'];
var NJUNK=['unknown','untitled','null','none','n/a','na','test','xxx','n.a.','-','--'];
var NJR=/=/;
function okName(n){
  if(!n)return false;
  var t=String(n).replace(/\s+/g,' ').trim();
  if(t.length<2)return false;
  if(NJR.test(t))return false;
  if(!t.replace(/[\d\s\-_.,#\/\\'\"()]+/g,''))return false;
  var lc=t.toLowerCase().replace(/^[ .!|\\]+|[ .!|\\]+$/g,'');
  if(NJUNK.indexOf(lc)>-1)return false;
  for(var i=0;i<NGEN.length;i++){
    if(lc===NGEN[i])return false;
    var re=new RegExp('^'+NGEN[i].replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+'\\s*[\\-\u2013#:]?\\s*\\d{1,5}$');
    if(re.test(lc))return false;
  }
  return true;
}
function keepP(p){if(!p)return false;if(okName(p.n))return true;NFD++;var s=p.s||'?';NFS[s]=(NFS[s]||0)+1;return false}
window.__nf=function(){return {drop:NFD,bySrc:NFS,kept:PLACES.length}};
   var PLACES=[];
  var NEWDATA=[].concat(window.XDIR1||[],window.XDIR2||[]);
  NEWDATA.forEach(function(p){if(keepP(p))PLACES.push(p)});
  var LS=window.localStorage;
  function lsGet(k,d){try{return JSON.parse(LS.getItem(k))||d}catch(e){return d}}
  function lsSet(k,v){try{LS.setItem(k,JSON.stringify(v));return true}catch(e){return false}}
  lsGet('xdir_user',[]).forEach(function(p){PLACES.push(p)});
  var st={cat:'all',q:'',sort:'name',city:'all',lim:60};

  function norm(s){return String(s||'').toLowerCase().replace(/[\u064B-\u0652\u0670\u0640]/g,'').replace(/[أإآا]/g,'ا').replace(/ى/g,'ي').replace(/ة/g,'ه').replace(/\s+/g,' ').trim()}
  function mono(p){var n=(p.n||'?').replace(/^د\.\s*/,'').trim();var m=n.match(/[A-Za-z0-9\u0600-\u06FF]/);return m?m[0]:n.charAt(0)}

  var SYN={'مطعم':'مطاعم','كافيه':'كافيهات','كافي':'كافيهات','صيدليه':'صيدليات','عياده':'عيادات','دكتور':'عيادات','طبيب':'عيادات','صنايعي':'صنايعيه','محل':'محلات','خدمه':'خدمات'};
  function tokHit(hay,q){var ts=q.split(' ');for(var i=0;i<ts.length;i++){var t=ts[i];if(!t)continue;if(hay.indexOf(t)>-1)continue;var s=SYN[t];if(s&&hay.indexOf(s)>-1)continue;if(t.length>3&&t.indexOf('ال')===0&&hay.indexOf(t.slice(2))>-1)continue;return false}return true}
  window.dirSearch=function(q){var n=norm(q);if(n.length<2)return[];var out=[];for(var i=0;i<PLACES.length&&out.length<8;i++){var p=PLACES[i];var hay=norm(cityOf(p.c).t+' '+p.n+' '+catOf(p.k).t+' '+(p.tg||'')+' '+(p.ad||''));if(tokHit(hay,n))out.push({id:p.id,n:p.n,k:catOf(p.k).t,c:cityOf(p.c).t})}return out};
  window.dirFetchGov=function(code,cb){try{window.XDIR_EG=window.XDIR_EG||{};if((window.XDIR_EG[code]||[]).length){if(cb)cb();return}window.__govBusy=window.__govBusy||{};if(window.__govBusy[code]){window.__govQ=(window.__govQ||[]).concat([cb]);return}window.__govBusy[code]=1;loadScriptText('dir-eg-'+code+'.js',function(){window.__govBusy[code]=0;try{mergeGov(code)}catch(e){}try{if(cb)cb()}catch(e){}var q=window.__govQ||[];window.__govQ=[];for(var i=0;i<q.length;i++){try{q[i]()}catch(e){}}},function(){window.__govBusy[code]=0;try{if(cb)cb()}catch(e){}})}catch(e){try{if(cb)cb()}catch(e2){}}};window.dirOpenPlace=function(id){if(window.go)window.go('dir');var _has=false;try{for(var _i=0;_i<PLACES.length;_i++)if(PLACES[_i].id===id){_has=true;break}}catch(e){}var _x=null;if(!_has&&window.xqById){_x=window.xqById(id);if(_x){try{PLACES.push({id:_x.id,n:_x.name,k:_x.cat,c:_x.gov,s:'osm',__xq:1})}catch(e){}}}
if(!_has){try{var _eg=window.XDIR_EG||{};for(var _gk in _eg){var _arr=_eg[_gk]||[];for(var _z=0;_z<_arr.length;_z++){if(_arr[_z].id===id){PLACES.push(_arr[_z]);_has=true;break}}if(_has)break}}catch(e){}}setTimeout(function(){openPlace(id);if(_x&&_x.gov&&window.dirFetchGov){window.dirFetchGov(_x.gov,function(){var _rows=(window.XDIR_EG||{})[_x.gov]||[];var _real=null;for(var _r=0;_r<_rows.length;_r++)if(_rows[_r].id===id){_real=_rows[_r];break}if(!_real)return;var _pp=document.getElementById('pp');if(!_pp||_pp.hidden)return;var _sc=_pp.querySelector('.pp-scroll');var _top=_sc?_sc.scrollTop:0;var _done=false;for(var _p=0;_p<PLACES.length;_p++){if(PLACES[_p].id===id&&PLACES[_p].__xq){PLACES[_p]=_real;_done=true;break}}if(!_done)return;openPlace(id);var _pp2=document.getElementById('pp');var _sc2=_pp2?_pp2.querySelector('.pp-scroll'):null;if(_sc2)_sc2.scrollTop=_top})}},60)};
  window.XPLSHARE=function(placeId,name){
    try{
      var url=location.origin+location.pathname+'#place='+String(placeId);
      var txt='مكان «'+String(name||'')+'» على Xocial:\n'+url;
      window.open('https://wa.me/?text='+encodeURIComponent(txt),'_blank');
      return true;
    }catch(e){return false}
  };
  window.dirName=function(id){for(var i=0;i<PLACES.length;i++)if(PLACES[i].id===id)return PLACES[i].n;return ''};
  window.dirInfo=function(id){for(var i=0;i<PLACES.length;i++)if(PLACES[i].id===id)return {n:PLACES[i].n,ad:PLACES[i].ad||'',im:(PLACES[i].im||[]).length,c:cityOf(PLACES[i].c).t};return null};
  function filtered(){
    var q=norm(st.q);
    var list=PLACES.filter(function(p){
      if(st.cat!=='all'&&p.k!==st.cat)return false;
      if(st.city!=='all'){if(st.city==='shr'){if(!(p.c==='shr'||SHC[p.c]))return false}else if(p.c!==st.city)return false}
      if(q){var hay=norm(cityOf(p.c).t+' '+p.n+' '+catOf(p.k).t+' '+(p.tg||'')+' '+(p.ad||''));if(!tokHit(hay,q))return false}
      return true;
    });
    list.sort(function(a,b){
      var pa=a.pr?1:0,pb=b.pr?1:0; if(pa!==pb) return pb-pa;
      if(st.sort==='cat'){var x=catOf(a.k).t,y=catOf(b.k).t;return x===y?a.n.localeCompare(b.n,'ar'):x.localeCompare(y,'ar')}
      return a.n.localeCompare(b.n,'ar')});
    return list;
  }

  /* اسم الفئة بالعربي بدل التاج الخام (amenity=bus_station ...) */
var TAGAR={bus_station:'موقف أتوبيس',bus_stop:'موقف أتوبيس',taxi:'موقف تاكسي',parking:'جراج',apartment:'شقق فندقية',apartments:'شقق فندقية',car_repair:'ورشة سيارات',repair:'ورشة',workshop:'ورشة',tyres:'محل كاوتش',car_wash:'مغسلة سيارات',car_parts:'قطع غيار سيارات',car_dealer:'معرض سيارات',
restaurant:'مطعم',fast_food_restaurant:'مطعم وجبات سريعة',food_court:'فود كورت',food_truck:'عربية أكل',cafe:'كافيه',coffee_shop:'كافيه',coffee:'كافيه',juice_bar:'عصير',tea_room:'قهوة',bar:'بار',nightclub:'نايت كلوب',bakery:'مخبز',butcher:'جزار',fishmonger:'بائع سمك',greengrocer:'خضار',kiosk:'كشك',market:'سوق',supermarket:'سوبر ماركت',grocery_store:'بقالة',convenience_store:'بقالة',department_store:'مول',shopping:'مركز تجاري',
pharmacy:'صيدلية',drugstore:'صيدلية',hospital:'مستشفى',clinic:'عيادة',doctors_office:'عيادة',medical_clinic:'عيادة',dental_clinic:'عيادة أسنان',dentist:'دكتور أسنان',doctor:'دكتور',veterinarian:'طبيب بيطري',optometrist:'نظارات',laboratory:'معمل',health_and_medical:'خدمات طبية',nursing_home:'دار رعاية',social_facility:'دار رعاية',
school:'مدرسة',preschool:'حضانة',kindergarten:'حضانة',college_university:'جامعة',university:'جامعة',college:'كلية',library:'مكتبة عامة',driving_school:'مدرسة سواقة',language_school:'مدرسة لغات',education:'تعليم',training:'مركز تدريب',research:'معهد',
mosque:'مسجد',church:'كنيسة',place_of_worship:'دار عبادة',
hotel:'فندق',motel:'موتيل',guest_house:'بيت ضيافة',hostel:'هوستل',resort:'منتجع',chalet:'شاليه',campsite:'كامب',
gas_station:'بنزينة',fuel:'بنزينة',charging_station:'شاحن كهرباء',atm:'ماكينة صراف',bank:'بنك',post_office:'مكتب بريد',police_station:'قسم شرطة',fire_station:'مطافي',city_hall:'مبنى حكومي',government_office:'مكتب حكومي',courthouse:'محكمة',embassy:'سفارة',public_and_government_association:'هيئة حكومية',
gym:'جيم',fitness_center:'جيم',swimming_pool:'حمام سباحة',park:'حديقة',playground:'ملعب أطفال',museum:'متحف',movie_theater:'سينما',stadium:'استاد',sports_complex:'مركز رياضي',amusement_park:'مدينة ملاهي',theme_park:'مدينة ملاهي',zoo:'حديقة حيوان',attraction:'مكان جذاب',viewpoint:'مكان مشاهدة',leisure:'ترفيه',
beauty_salon:'صالون تجميل',hair_salon:'صالون',barber:'حلاق',spa:'سبا',laundry:'مغسلة',tailor:'ترزي',plumber:'سباك',electrician:'كهربائي',painter:'نقاش',locksmith:'صنايعي أقفال',contractor:'مقاول',real_estate_service:'مكتب عقارات',travel_service:'مكتب سفريات',lawyer:'محامي',accountant:'محاسب',insurance_agency:'تأمين',courier:'شحن',storage:'مخزن',professional_service:'خدمات',event_service:'تنظيم مناسبات',party_and_event_planning:'تنظيم مناسبات',service:'خدمات',
clothing_store:'محل ملابس',womens_clothing_store:'محل ملابس حريمي',mens_clothing_store:'محل ملابس رجالي',shoe_store:'محل أحذية',jewelry_store:'محل مجوهرات',furniture_store:'محل أثاث',electronics_store:'محل إلكترونيات',mobile_phone_store:'محل موبايلات',hardware_store:'محل أدوات',book_store:'مكتبة',florist:'محل زهور',toy_store:'محل ألعاب',gift_shop:'محل هدايا',cosmetics_store:'محل كوزمتيك',home_goods_store:'أدوات منزلية',sporting_goods_store:'أدوات رياضية',pet_store:'مستلزمات حيوانات',store:'متجر',shop:'محل'};
function tagLabel(tg,c){
  if(!tg)return '';
  var v=String(tg).toLowerCase().trim();
  if(v.indexOf('=')>-1)v=v.split('=').pop().trim();
  v=v.replace(/\s+/g,'_');
  var out=TAGAR[v]||'';
  if(!out)return '';
  if(c&&out===c.t)return '';
  return out;
}
   function card(p){
    var c=catOf(p.k);
    return '<button class="dircard" data-p="'+E(p.id)+'" style="--c:'+c.c+'">'+
      '<div class="dcph"'+(p.im&&p.im[0]?' style="background-image:linear-gradient(180deg,rgba(0,0,0,.05),rgba(0,0,0,.55)),url('+E(p.im[0])+');background-size:cover;background-position:center"':'')+'>'+(p.im&&p.im[0]?'':'<span class="dcmono">'+E(mono(p))+'</span>')+
        '<span class="dcbadge"><i></i>'+E(c.t)+'</span>'+(p.u?'<span class="dcpend">بانتظار المراجعة</span>':'')+'</div>'+
      '<div class="dcb"><b>'+E(p.n)+(window.vbPl?window.vbPl(p.id):'')+'</b>'+
        (tagLabel(p.tg,c)?'<div class="dcmeta"><span class="dctag">'+E(tagLabel(p.tg,c))+'</span></div>':'')+
        '<small>'+E(cityOf(p.c).t)+(p.ad?' · '+E(p.ad):' · العنوان مش متاح')+'</small></div></button>';
  }

  function renderChips(){
    var box=$('#dirChips');
    if(!box.firstChild){
      var h='<button data-c="all">الكل</button>';
      CATS.forEach(function(c){h+='<button data-c="'+c.k+'"><span class="dot" style="--c:'+c.c+'"></span>'+c.t+'</button>'});
      box.innerHTML=h;
      $$('button',box).forEach(function(b){b.onclick=function(){st.cat=b.dataset.c;st.lim=60;render()}});
    }
    $$('button',box).forEach(function(b){b.classList.toggle('on',b.dataset.c===st.cat)});
  }

  function emptyFor(cat){
    var t=cat==='all'?'الأماكن':catOf(cat).t;
    return '<div class="dirempty"><b>مفيش بيانات لسه في '+E(t)+'</b>دورت في الأدلة العامة (كشوفات، دليل مصر، الدكتورز، شوية) وملقتش أماكن موثّقة في '+E(t)+(st.city==='all'?' في الشرقية':' في '+E(cityOf(st.city).t))+'. مش هنحط أسماء من عندنا.</div>';
  }

  function render(){
    if(!$('#dirList'))return;
    try{if(window.XPLACES&&window.XPLACES.length){window.XPLACES.forEach(function(_p){var _f=false;for(var _i=0;_i<PLACES.length;_i++)if(PLACES[_i].id===_p.id){_f=true;break}if(!_f)PLACES.push(_p)})}}catch(e){}
    var list=filtered();
    var _pg=0;try{var _ge=window.XDIR_EG||{};for(var _k in _ge){if(_k.indexOf('_l_')!==0&&_ge[_k]&&_ge[_k].length)_pg++;}}catch(e){}
    var _partial=(st.city==='all'&&_pg<27);
    $('#dirCount').textContent=list.length?(list.length+' مكان'+(_partial&&!st.q?' · بيحمّل باقي المحافظات…':'')):'';
    var shown=list.slice(0,st.lim);$('#dirList').innerHTML=list.length?shown.map(card).join('')+(list.length>shown.length?'<button class="dirmore" id="dirMore">عرض المزيد ('+(list.length-shown.length)+')</button>':''):((st.cat!=='all'||st.city!=='all')&&!st.q?emptyFor(st.cat==='all'?'all':st.cat):
      '<div class="dirempty"><b>مفيش نتايج</b>جرّب كلمة تانية أو اختار فئة مختلفة.</div>');
    renderChips();
    var mb=$('#dirMore');if(mb)mb.onclick=function(){st.lim+=60;render()};
    $$('#dirList .dircard').forEach(function(b){b.onclick=function(){var _i=b.dataset.p;if(window.dirOpenPlace)window.dirOpenPlace(_i);else openPlace(_i)}});
  }

  function build(){
    if($('#v-dir')&&!$('#dirList')){
      $('#v-dir').innerHTML=
        '<div class="dirhead">'+
          '<div class="dirtitle"><b>دليل الأماكن</b><button id="dirSrc" class="dirsrc">المصادر</button><small>'+E(st.city==='all'?'مصر كلها':(GOVN[st.city]||AREA.name))+'</small><button class="diradd" id="dirAdd"><svg class="si" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg>أضف مكانك</button></div>'+
          '<div class="dirsearch" id="dirSearchWrap"><svg class="si"><use href="#i-search"/></svg>'+
            '<input id="dirQ" type="search" inputmode="search" placeholder="ابحث باسم المكان أو النشاط" aria-label="بحث في الأماكن">'+
            '<button class="dx" id="dirX" aria-label="مسح البحث"><svg class="si"><use href="#i-close"/></svg></button></div>'+
          '<label class="dircity"><svg class="si"><use href="#i-compass"/></svg><select id="dirCity" aria-label="المدينة أو المركز"></select></label>'+
          '<div class="dirchips" id="dirChips"></div>'+
          '<div class="dirtools">'+
            '<div class="dirsort" id="dirSort"><button data-s="name" class="on">بالاسم</button><button data-s="cat">بالفئة</button></div>'+
          '</div>'+
          
        '</div>'+
        '<div class="dircount" id="dirCount"></div>'+
        '<div class="dirlist" id="dirList"></div>'+'<button class="dircredit" id="dirCredit" type="button">بيانات © مساهمو OpenStreetMap و Overture Maps</button>';
      var cs=$('#dirCity');cs.innerHTML='<option value="all">كل مصر</option>'+GOVS.map(function(g){return '<option value="'+g.k+'">'+E(g.t)+'</option>'}).join('');       if(cs.value!==st.city)cs.value=st.city;       cs.onchange=function(){st.city=cs.value;st.lim=60;var sm=document.querySelector('.dirtitle small');if(sm)sm.textContent=(cs.value==='all'?'مصر كلها':(GOVN[cs.value]||AREA.name));if(cs.value!=='all')loadGov(cs.value);render()};
      $('#dirAdd').onclick=function(){openAdd()};var __cr=$('#dirCredit');if(__cr)__cr.onclick=function(){var __sb=$('#dirSrc');if(__sb)__sb.click()}
    var srcBtn=$('#dirSrc');if(srcBtn)srcBtn.onclick=function(){
      var d=addSheet();
      d.innerHTML='<div class="ap-top"><button class="pp-back2" id="srcBack" aria-label="رجوع"><svg class="si" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 5l7 7-7 7"/></svg></button><b>مصادر البيانات</b></div>'+
        '<div class="ap-scroll" style="padding:14px 16px;font-size:13.5px;line-height:1.95;color:var(--tx2,#94a3b8)">'+
        '<b style="color:var(--tx,#e5e7eb)">دليل فاقوس</b><br>أماكن من دليل فاقوس بإذن مكتوب من صاحب الدليل.<br><br>'+'<b style="color:var(--tx,#e5e7eb)">© المساهمين في OpenStreetMap</b><br>بيانات الأماكن من OpenStreetMap تحت رخصة ODbL. '+
        '<a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener" style="color:var(--vb1,#2563EB)">التفاصيل</a><br><br>'+
        '<b style="color:var(--tx,#e5e7eb)">Overture Maps</b><br>بيانات أماكن إضافية من Overture Maps Foundation تحت رخصة CDLA-Permissive-2.0 و Apache-2.0، '+
        'ومصادرها: Meta، Microsoft، BrightQuery، Uberall، PinMeTo، DAC، Krick، OpenTravel، Birdeye، RenderSEO. '+
        '<a href="https://overturemaps.org/" target="_blank" rel="noopener" style="color:var(--vb1,#2563EB)">overturemaps.org</a><br><br>'+
        '<b style="color:var(--tx,#e5e7eb)">Foursquare</b><br>بعض الأماكن (8 سجلات في الشرقية) من بيانات Foursquare. حقوق النشر 2024 Foursquare Labs, Inc. كل الحقوق محفوظة. متاحة تحت رخصة Apache 2.0، وبيانات Foursquare اتحولت لصيغة Overture. تاريخ التغيير: 2026-03-18. '+'<a href="NOTICE.txt" target="_blank" rel="noopener" style="color:var(--vb1,#2563EB)">NOTICE</a> · <a href="LICENSE-APACHE-2.0.txt" target="_blank" rel="noopener" style="color:var(--vb1,#2563EB)">نص Apache-2.0</a><br><br>'+'<b style="color:var(--tx,#e5e7eb)">ملفات التراخيص</b><br><a href="NOTICE.txt" target="_blank" rel="noopener" style="color:var(--vb1,#2563EB)">NOTICE.txt</a> · <a href="LICENSE-APACHE-2.0.txt" target="_blank" rel="noopener" style="color:var(--vb1,#2563EB)">LICENSE-APACHE-2.0.txt</a></div>'+
        '<div class="ap-foot"><button class="ap-send" id="srcOk">تمام</button></div>';
      d.hidden=false;document.body.style.overflow='hidden';
      function srcClose(){d.hidden=true;d.innerHTML='';document.body.style.overflow=''}
      $('#srcBack').onclick=srcClose;$('#srcOk').onclick=srcClose;
    };
      var q=$('#dirQ');
      q.addEventListener('input',function(){st.q=q.value;st.lim=60;$('#dirSearchWrap').classList.toggle('has',!!q.value);render()});
      $('#dirX').onclick=function(){q.value='';st.q='';$('#dirSearchWrap').classList.remove('has');render();q.focus()};
      $$('#dirSort button').forEach(function(b){b.onclick=function(){st.sort=b.dataset.s;$$('#dirSort button').forEach(function(x){x.classList.toggle('on',x===b)});render()}});
    }
    render();
  }

  /* ===== صفحة المكان ===== */
  function placePage(){
    var d=document.getElementById('pp');
    if(d)return d;
    d=document.createElement('div');d.id='pp';d.hidden=true;
    document.body.appendChild(d);
    return d;
  }
  function openPlace(id){
    var p=null;for(var i=0;i<PLACES.length;i++)if(PLACES[i].id===id)p=PLACES[i];
    if(!p){if(window.xqById){var _x=window.xqById(id);if(_x){p={id:_x.id,n:_x.name,k:_x.cat,c:_x.gov,s:'osm',__xq:1};try{PLACES.push(p)}catch(e){}if(_x.gov&&window.dirFetchGov){window.dirFetchGov(_x.gov,function(){var _r=(window.XDIR_EG||{})[_x.gov]||[];for(var _i2=0;_i2<_r.length;_i2++){if(_r[_i2].id===id){for(var _j=0;_j<PLACES.length;_j++){if(PLACES[_j].id===id&&PLACES[_j].__xq){PLACES[_j]=_r[_i2];break}}openPlace(id);break}}})}}}if(!p)return;}
    var d=placePage(),c=catOf(p.k),src=SRC[p.s]||null;if(p.u)src=null;else if(p.su&&src&&/^https:\/\//.test(p.su))src={n:src.n,u:p.su};
    var tel=p.ph?(/^19\d{3}$/.test(p.ph)?'tel:'+p.ph:'tel:+2'+p.ph.replace(/^0?/,'0')):null;
    var wn=p.wa||p.ph;var wa=wn&&/^0?1\d{9}$/.test(wn)?'https://wa.me/2'+wn.replace(/^0?/,'0')+'?text='+encodeURIComponent('السلام عليكم، وصلت ليكم من Xocial بخصوص '+p.n):null;
    var ct=cityOf(p.c).t;var nav='https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(p.n+' '+ct+' مصر');
    d.innerHTML=
      '<div class="pp-scroll">'+
        '<div class="pp-hero" style="--c:'+c.c+'"><span class="ppmono">'+E(mono(p))+'</span>'+
          '<button class="pp-share" id="ppShare" aria-label="مشاركة المكان"><svg class="si"><use href="#i-share"/></svg></button>'+
          '<button class="pp-back" id="ppBack" aria-label="رجوع"><svg class="si" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 5l7 7-7 7"/></svg></button>'+
          '<div class="pp-hname"><b>'+E(p.n)+(window.vbPl?window.vbPl(p.id,20):'')+'</b><span><i></i>'+E(c.t)+(tagLabel(p.tg,catOf(p.k))?' · '+E(tagLabel(p.tg,catOf(p.k))):'')+'</span></div>'+
        '</div>'+
        '<div class="pp-body">'+
          '<div class="pp-stats">'+
            '<span class="pp-pill"><svg class="si"><use href="#i-compass"/></svg>'+E(ct)+'</span>'+
            '<span class="pp-pill">التقييم مش متاح</span>'+vreqBoxHtml('pl',p.id)+
          '</div>'+
          (function(){var _pid=(/^ps_/.test(String(p.id))&&window.XPLPAGE)?window.XPLPAGE(String(p.id).slice(3),null):null;return _pid?'<div class="pp-row" id="ppStore" data-ppstore="'+E(_pid)+'" style="cursor:pointer"><svg class="si"><use href="#i-globe"/></svg><div><b>صفحة المتجر</b><small>بوستات وعروض ورسايل صاحب المكان</small></div></div>':''})()+'<div class="pp-row"><svg class="si"><use href="#i-compass"/></svg><div><b>العنوان</b><small>'+(p.ad?E(p.ad)+'، '+E(ct):'مش متاح في الدليل — تأكد قبل ما تروح')+'</small></div></div>'+
          '<div class="pp-row"><svg class="si"><use href="#i-phone"/></svg><div><b>التليفون</b><small dir="ltr">'+(p.ph?E(p.ph):'مش متاح')+'</small></div></div>'+
          '<div class="pp-row"><svg class="si"><use href="#i-clock"/></svg><div><b>المواعيد</b><small>'+(p.hr?E(p.hr):'مش متاحة في الدليل')+'</small></div></div>'+(p.ds?'<div class="pp-row"><svg class="si"><use href="#i-globe"/></svg><div><b>نبذة</b><small>'+E(p.ds)+'</small></div></div>':'')+(p.im&&p.im.length?'<div class="pp-photos">'+p.im.map(function(u){return '<img alt="" src="'+E(u)+'">'}).join('')+'</div>':'')+(p.u?'<div class="pp-pendbox">المكان ده اتضاف من صاحبه وبانتظار المراجعة. مش ظاهر للناس لحد ما يتراجع.</div>':'')+
          '<div id="ppMerch"></div><div id="ppRev"></div>'+(src?'<div class="pp-row pp-src"><svg class="si"><use href="#i-globe"/></svg><div><b>المصدر</b><small><a href="'+E(src.u)+'" target="_blank" rel="noopener nofollow">'+E(src.n)+'</a> — البيانات من دليل عام ومحتاجة تأكيد ميداني.</small></div></div>':'')+
        '</div>'+
      '</div>'+
      '<div class="pp-foot">'+
        (tel?'<a href="'+E(tel)+'"><svg class="si"><use href="#i-phone"/></svg>اتصال</a>':'<button disabled><svg class="si"><use href="#i-phone"/></svg>اتصال</button>')+
        (wa?'<a class="wa" href="'+E(wa)+'" target="_blank" rel="noopener"><svg class="si"><use href="#i-send"/></svg>واتساب</a>':'<button class="wa" disabled><svg class="si"><use href="#i-send"/></svg>واتساب</button>')+
        '<a class="nav" href="'+E(nav)+'" target="_blank" rel="noopener"><svg class="si"><use href="#i-compass"/></svg>الاتجاهات</a>'+
      '</div>';
    d.hidden=false;
    document.body.style.overflow='hidden';
    try{
      var _mp=document.getElementById('ppMerch');
      var _pgid=window.XPLPAGE?window.XPLPAGE(p.id,null):null;
      if(_mp){
        if(_pgid){var _pd=window.XPGINFO?window.XPGINFO(_pgid):null;var _own=_pd&&me&&String(_pd.uid)===String(me.id);
          _mp.innerHTML='<button class="pp-merch" id="ppGoPg">'+(_own?'صفحة محلك — عدّلها':'صفحة المحل')+'</button>';
          document.getElementById('ppGoPg').onclick=function(){closePlace();try{window.XPLOPEN&&window.XPLOPEN(_pgid)}catch(e){}};
        } else if(me&&me.id){
          _mp.innerHTML='<button class="pp-merch" id="ppClaim">أنا صاحب المكان — اعمل صفحة لمحلك</button>';
          document.getElementById('ppClaim').onclick=function(){closePlace();try{window.XPLPGFORM&&window.XPLPGFORM({name:p.n,pl:p.id,addr:p.ad||'',ph:p.ph||''})}catch(e){}};
        }
      }
    }catch(e){}
    $('#ppBack').onclick=closePlace;
    var _psh=$('#ppShare'); if(_psh)_psh.onclick=function(){ var _sid=String(p.id); if(_sid.indexOf('ps_')===0)_sid=_sid.slice(3); if(window.XPLSHARE)window.XPLSHARE(_sid,p.n) };
    var _pps=d.querySelector('[data-ppstore]'); if(_pps)_pps.onclick=function(){var _pg=_pps.getAttribute('data-ppstore'); if(window.XPLOPEN)window.XPLOPEN(_pg)};
    renderRev(p);
    d.querySelector('.pp-scroll').scrollTop=0;
  }
  function closePlace(){
    var d=document.getElementById('pp');
    if(d){d.hidden=true;d.innerHTML=''}
    document.body.style.overflow='';
  }


  /* ===== التقييمات (محلية) ===== */
  function revs(id){return lsGet('xdir_rev',{})[id]||[]}
  function stars(n){var h='';for(var i=1;i<=5;i++)h+='<span class="'+(i<=Math.round(n)?'on':'')+'">★</span>';return h}
  function revList(p,cb){
    var local=revs(p.id);
    try{
      if(typeof sb==='undefined'||!sb||!sb.from){cb(local,false);return}
      var pid=String(p.id);
      var done=false; function fin(list,live){ if(done)return; done=true; cb(list,live); }
      setTimeout(function(){ fin(local,false) },7000);
      sb.from('docs').select('id,data').eq('col','prt').limit(1000).then(function(r){
        if(r&&!r.error&&r.data){
          var out=r.data.map(function(x){var d=x.data||{};return {r:+d.v||0,t:d.x||'',uid:d.uid||'',id:x.id,pid:String(d.pid||'')}})
                        .filter(function(x){return x.pid===pid&&x.r>=1&&x.r<=5});
          fin(out,true);
        }else fin(local,false);
      }).catch(function(){fin(local,false)});
    }catch(e){cb(local,false)}
  }
  function renderRev(p){
    var box=$('#ppRev');if(!box)return;
    box.innerHTML='<div class="rv"><div class="rvh"><b>التقييمات</b><small>بتحمّل…</small></div></div>';
    revList(p,function(list,live){paintRev(p,list,live)});
  }
  function paintRev(p,list,live){
    var box=$('#ppRev');if(!box)return;
    var sum=0;list.forEach(function(r){sum+=r.r});
    var avg=list.length?sum/list.length:0,pick=0,mine=null;
    try{list.forEach(function(r){if(me&&me.id&&r.uid===me.id)mine=r})}catch(e){}
    box.innerHTML='<div class="rv"><div class="rvh"><b>التقييمات</b>'+(list.length?'<span class="rvavg"><i>★</i>'+avg.toFixed(1).replace(/\.0$/,'.0')+' <small>('+list.length+')</small></span>':'<small>لسه مفيش تقييمات</small>')+'</div>'+
      (live?'<div class="rvnote">تقييمات حقيقية من زوار Xocial.</div>':'<div class="rvnote">التقييمات على جهازك بس (مش متصلة بالسيرفر دلوقتي).</div>')+
      list.slice().reverse().slice(0,5).map(function(r){return '<div class="rvi"><div class="rvs">'+stars(r.r)+'</div>'+(r.t?'<p>'+E(r.t)+'</p>':'')+'</div>'}).join('')+
      '<div class="rvform"><div class="rvpick" id="rvPick" role="radiogroup" aria-label="تقييمك">'+[1,2,3,4,5].map(function(i){return '<button type="button" data-v="'+i+'" aria-label="'+i+' من 5">★</button>'}).join('')+'</div>'+
      '<textarea id="rvT" maxlength="140" rows="2" placeholder="رأيك في المكان (اختياري، 140 حرف)">'+(mine&&mine.t?E(mine.t):'')+'</textarea>'+
      '<button class="rvsend" id="rvSend" disabled>'+(mine?'حدّث تقييمك':'أضف تقييمك')+'</button></div></div>';
    var btns=$$('#rvPick button');
    if(mine)btns.forEach(function(b){b.classList.toggle('on',+b.dataset.v<=mine.r)});
    btns.forEach(function(b){b.onclick=function(){pick=+b.dataset.v;btns.forEach(function(x){x.classList.toggle('on',+x.dataset.v<=pick)});$('#rvSend').disabled=false}});
    $('#rvSend').onclick=async function(){
      if(!pick)return;
      var txt=($('#rvT').value||'').trim().slice(0,140);
      if(!live||!me||!me.id||me.id==='local'){
        var all=lsGet('xdir_rev',{});(all[p.id]=all[p.id]||[]).push({r:pick,t:txt,ts:Date.now()});lsSet('xdir_rev',all);renderRev(p);return;
      }
      var btn=$('#rvSend');btn.disabled=true;btn.textContent='بيتحفظ…';
      try{
        var row={col:'prt',id:String(p.id)+'_'+me.id,ts:Date.now(),uid:me.id,data:{pid:String(p.id),uid:me.id,v:pick,x:txt,ts:Date.now()}};
        var u=await sb.from('docs').upsert(row,{onConflict:'col,id'});
        if(u&&u.error)throw u.error;
        toast('تم حفظ تقييمك');renderRev(p);
      }catch(e){btn.disabled=false;btn.textContent=mine?'حدّث تقييمك':'أضف تقييمك';toast('تعذّر حفظ التقييم: '+((e&&(e.message||e.code))||''))}
    };
  }

  /* ===== أضف مكانك ===== */
  function addSheet(){var d=document.getElementById('ap');if(d)return d;d=document.createElement('div');d.id='ap';d.hidden=true;document.body.appendChild(d);return d}
  function normPh(v){v=String(v||'').replace(/[\u0660-\u0669]/g,function(c){return c.charCodeAt(0)-1632}).replace(/[\s\-]/g,'');return v}
  function shrink(file,cb){
    var fr=new FileReader();fr.onload=function(){var im=new Image();im.onload=function(){
      var m=640,r=Math.min(1,m/Math.max(im.width,im.height)),c=document.createElement('canvas');c.width=Math.round(im.width*r);c.height=Math.round(im.height*r);
      c.getContext('2d').drawImage(im,0,0,c.width,c.height);cb(c.toDataURL('image/jpeg',.72))};im.onerror=function(){cb(null)};im.src=fr.result};
    fr.onerror=function(){cb(null)};fr.readAsDataURL(file)}
  async function upPhoto(dataUrl){
    try{
      if(!me||!me.id||me.id==='local')return null;
      var res=await fetch(dataUrl);var blob=await res.blob();
      var path=me.id+'/'+Date.now()+'-'+Math.random().toString(36).slice(2,8)+'.jpg';
      var up=null;
      for(var a=0;a<2;a++){
        try{ up=await sb.storage.from('places').upload(path,blob,{contentType:'image/jpeg',upsert:true}); if(up&&!up.error)break; }catch(e){ up=null }
        await new Promise(function(r){setTimeout(r,700)});
      }
      if(!up||up.error)throw (up&&up.error)||new Error('upload_failed');
      var pub=sb.storage.from('places').getPublicUrl(path);
      return (pub&&pub.data&&pub.data.publicUrl)||null;
    }catch(e){return null}
  }
  function openAdd(){
    var d=addSheet(),photos=[];
    d.innerHTML='<div class="ap-top"><button class="pp-back2" id="apBack" aria-label="رجوع"><svg class="si" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 5l7 7-7 7"/></svg></button><b>أضف مكانك</b></div>'+
      '<div class="ap-scroll"><form id="apForm" novalidate>'+
      '<p class="ap-lead">املا بيانات مكانك. هتظهر عندنا «بانتظار المراجعة» لحد ما تتراجع.</p>'+
      '<label class="fl"><span>اسم المكان *</span><input name="n" maxlength="60" autocomplete="off"><em></em></label>'+
      '<label class="fl"><span>الفئة *</span><select name="k"><option value="">اختار الفئة</option>'+CATS.filter(function(c){return c.k!=='other'}).map(function(c){return '<option value="'+c.k+'">'+c.t+'</option>'}).join('')+'</select><em></em></label>'+
      '<label class="fl"><span>المحافظة *</span><select name="g"><option value="">اختار المحافظة</option>'+GOVS.map(function(g){return '<option value="'+g.k+'">'+g.t+'</option>'}).join('')+'</select><em></em></label>'+'<label class="fl"><span>المدينة / المركز *</span><select name="c"><option value="">اختار المحافظة الأول</option></select><em></em></label>'+'<label class="fl" id="apCxW" hidden><span>اسم المدينة / المركز *</span><input name="cx" maxlength="40" autocomplete="off" placeholder="اكتب اسم المدينة أو المركز"><em></em></label>'+
      '<label class="fl"><span>العنوان *</span><input name="ad" maxlength="120" autocomplete="off" placeholder="الشارع أو أقرب علامة"><em></em></label>'+
      '<label class="fl"><span>التليفون *</span><input name="ph" inputmode="tel" dir="ltr" placeholder="01XXXXXXXXX" autocomplete="off"><em></em></label>'+
      '<label class="fl"><span>واتساب (اختياري)</span><input name="wa" inputmode="tel" dir="ltr" placeholder="لو مختلف عن التليفون" autocomplete="off"><em></em></label>'+
      '<label class="fl"><span>مواعيد العمل *</span><input name="hr" maxlength="80" placeholder="مثال: يوميًا 9 ص - 11 م"><em></em></label>'+
      '<label class="fl"><span>نبذة قصيرة (اختياري)</span><textarea name="ds" maxlength="200" rows="3"></textarea><em></em></label>'+
      '<div class="fl"><span>صور (لحد 3)</span><div class="ap-ph" id="apPh"><label class="ap-addph"><input type="file" accept="image/*" multiple hidden id="apFile"><svg class="si" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg></label></div></div>'+
      '</form></div>'+
      '<div class="ap-foot"><button class="ap-send" id="apSend">ابعت للمراجعة</button></div>';
    d.hidden=false;document.body.style.overflow='hidden';
    var form=$('#apForm');
    var __g=form.elements.g,__c=form.elements.c,__cx=form.elements.cx,__cxw=$('#apCxW');function fillCities(keep){var list=(typeof GOVC!=='undefined'&&GOVC[__g.value])||[];__c.innerHTML='<option value="">اختار المدينة / المركز</option>'+list.map(function(p){return '<option value="'+p[0]+'">'+p[1]+'</option>'}).join('')+'<option value="__other">أخرى (اكتبها)</option>';if(keep){__c.value=keep}__cxw.hidden=(__c.value!=='__other');}fillCities();__g.onchange=function(){fillCities();__c.parentNode.classList.remove('bad');};__c.onchange=function(){__cxw.hidden=(__c.value!=='__other');if(!__cxw.hidden)setTimeout(function(){try{__cx.focus()}catch(e){}},80)};
    function drawPh(){$$('#apPh .ap-ph1').forEach(function(x){x.remove()});var add=$('#apPh .ap-addph');
      photos.forEach(function(u,i){var w=document.createElement('div');w.className='ap-ph1';w.innerHTML='<img alt="" src="'+u+'"><button type="button" aria-label="حذف الصورة">×</button>';w.querySelector('button').onclick=function(){photos.splice(i,1);drawPh()};$('#apPh').insertBefore(w,add)});
      add.style.display=photos.length>=3?'none':''}
    $('#apFile').onchange=function(){var fs=[].slice.call(this.files).slice(0,3-photos.length);var n=fs.length;if(!n)return;fs.forEach(function(f){shrink(f,function(u){if(u)photos.push(u);if(--n===0)drawPh()})});this.value=''};
    function err(name,msg){var f=form.elements[name];var em=f.parentNode.querySelector('em');em.textContent=msg||'';f.parentNode.classList.toggle('bad',!!msg);return !msg}
    function validate(){
      var v=function(n){return (form.elements[n].value||'').trim()};var ok=true;
      ok=err('n',v('n').length<2?'اكتب اسم المكان':'')&&ok;
      ok=err('k',v('k')?'':'اختار الفئة')&&ok;
      ok=err('g',v('g')?'':'اختار المحافظة')&&ok;ok=err('c',v('c')?'':'اختار المدينة / المركز')&&ok;ok=err('cx',(v('c')==='__other'&&v('cx').length<2)?'اكتب اسم المدينة أو المركز':'')&&ok;
      ok=err('ad',v('ad').length<4?'اكتب العنوان':'')&&ok;
      ok=err('ph',/^(0?1[0125]\d{8}|0\d{8,9}|19\d{3})$/.test(normPh(v('ph')))?'':'رقم غير صحيح (مثال 01012345678)')&&ok;
      var w=normPh(v('wa'));ok=err('wa',!w||/^0?1[0125]\d{8}$/.test(w)?'':'رقم واتساب غير صحيح')&&ok;
      ok=err('hr',v('hr').length<3?'اكتب مواعيد العمل':'')&&ok;
      return ok}
    $('#apSend').onclick=function(){
      if(!validate()){var b=form.querySelector('.bad');if(b)b.scrollIntoView({block:'center'});return}
      var v=function(n){return (form.elements[n].value||'').trim()};
      var ph=normPh(v('ph')),wa=normPh(v('wa'))||ph;
      var pl={id:'u'+Date.now(),u:1,c:v('g'),n:v('n'),k:v('k'),ad:v('ad'),ph:ph,wa:wa,hr:v('hr'),ds:v('ds'),im:photos.slice(),s:''};
      var all=lsGet('xdir_user',[]);all.push(pl);
      if(!lsSet('xdir_user',all)){pl.im=[];all[all.length-1]=pl;lsSet('xdir_user',all)}
      PLACES.push(pl);
      var hasPh=pl.im.length>0;
      function finish(ok){
        var msg=ok?'حالته «بانتظار المراجعة». هنراجعه وننشره قريب.':'اتحفظ على جهازك، بس مقدرناش نبعته للسيرفر دلوقتي. جرّب تبعته تاني بعد شوية.';
        var upN=(row&&row.photos&&row.photos.length)||0;
        var phMsg=upN?' وصورك اترفعت مع الطلب.':(hasPh?' الصور محفوظة على جهازك بس مقدرناش نرفعها دلوقتي.':'');
        d.innerHTML='<div class="ap-done"><div class="ap-ok"><svg class="si" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg></div><b>اتسجل مكانك</b><p>'+msg+phMsg+'</p><button class="ap-send" id="apOk">تمام</button></div>';
        $('#apOk').onclick=function(){closeAdd();st.cat='all';st.city=pl.c;var cs=$('#dirCity');if(cs)cs.value=pl.c;render()};
      }
      var __cityName=(v('c')==='__other'?v('cx'):(CITYTXT[v('c')]||''));var __govTxt=(GOVN[v('g')]||'');var __addr=((__cityName&&__cityName!==__govTxt)?__cityName+' — ':'')+v('ad');      var row={id:pl.id,gov:(GOVN[v('g')]||v('g')),name:pl.n,cat:pl.k,addr:__addr,phone:pl.ph,wa:pl.wa,hours:pl.hr,about:pl.ds,photos:[]};
      if(typeof DEMO!=='undefined'&&DEMO){finish(true);return}
      var cli=(typeof sb!=='undefined'&&sb&&sb.from)?sb:(window.xsb||null);
      if(!cli||!cli.from){finish(false);return}
      var sbtn=$('#apSend');if(sbtn){sbtn.disabled=true;sbtn.textContent='بيتبعت…'}
      (async function(){
        try{
          if(photos.length){
            var ups=[];for(var i=0;i<photos.length;i++){var u=await upPhoto(photos[i]);if(u)ups.push(u)}
            row.photos=ups;hasPh=ups.length>0;
          }
        }catch(e){}
        cli.from('place_subs').insert(row).then(function(r){finish(!(r&&r.error))}).catch(function(){finish(false)});
      })();
    };
    $('#apBack').onclick=closeAdd;
  }
  function closeAdd(){var d=document.getElementById('ap');if(d){d.hidden=true;d.innerHTML=''}document.body.style.overflow=''}

  try{window.__dirRender=render}catch(e){}
  var GOVQ=null,GOVI=0;
  function stepGov(){
    if(!GOVQ||GOVI>=GOVQ.length)return;
    var code=GOVQ[GOVI++];
    try{loadGov(code)}catch(e){}
    setTimeout(stepGov,300);
  }
  function loadAllGovs(){
    if(GOVQ)return;
    try{GOVQ=Object.keys(GOVN||{})}catch(e){GOVQ=[]}
    GOVI=0;stepGov();
  }
  var og=window.go;
  window.go=function(t,k){
    var r=og?og.apply(this,arguments):undefined;
    if(t==='dir'){try{ensureLegacy()}catch(e){}build();loadAllGovs();try{prefetch()}catch(e){}}
    return r;
  };
  window.dirOpen=function(){if(window.go)window.go('dir')};

  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',build);
  else build();
})();

