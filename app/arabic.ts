// أسماء عربية لأشهر التراكيب التشريحية. ما ليس هنا يبقى باسمه العلمي الإنجليزي حفاظًا على الدقة.
// [الاسم العربي، مؤنث؟]
const N:Record<string,[string,boolean?]>={
heart:['القلب'],brain:['الدماغ'],liver:['الكبد'],stomach:['المعدة',true],spleen:['الطحال'],pancreas:['البنكرياس'],'urinary bladder':['المثانة البولية',true],trachea:['القصبة الهوائية',true],diaphragm:['الحجاب الحاجز'],
esophagus:['المريء'],'small intestine':['الأمعاء الدقيقة',true],'large intestine':['الأمعاء الغليظة',true],duodenum:['الاثنا عشر'],jejunum:['الصائم'],ileum:['اللفائفي'],colon:['القولون'],rectum:['المستقيم'],appendix:['الزائدة الدودية',true],'gallbladder':['المرارة',true],tongue:['اللسان'],pharynx:['البلعوم'],larynx:['الحنجرة',true],
'spinal cord':['الحبل الشوكي'],cerebellum:['المخيخ'],cerebrum:['المخ'],'medulla oblongata':['النخاع المستطيل'],pons:['القنطرة',true],hypothalamus:['تحت المهاد'],thalamus:['المهاد'],
skull:['الجمجمة',true],mandible:['الفك السفلي'],sternum:['عظم القص'],sacrum:['العجز'],coccyx:['العصعص'],'vertebral column':['العمود الفقري'],femur:['عظم الفخذ'],tibia:['عظم الظنبوب'],fibula:['عظم الشظية'],patella:['الرضفة',true],humerus:['عظم العضد'],radius:['عظم الكعبرة'],ulna:['عظم الزند'],clavicle:['الترقوة',true],scapula:['لوح الكتف'],'hip bone':['عظم الورك'],rib:['الضلع'],
kidney:['الكلية',true],ureter:['الحالب'],urethra:['الإحليل'],lung:['الرئة',true],eyeball:['مقلة العين',true],eye:['العين',true],ear:['الأذن',true],nose:['الأنف'],skin:['الجلد'],
'thyroid gland':['الغدة الدرقية',true],'pituitary gland':['الغدة النخامية',true],'adrenal gland':['الغدة الكظرية',true],thymus:['الغدة الزعترية',true],prostate:['البروستاتا',true],testis:['الخصية',true],
aorta:['الشريان الأورطي'],'superior vena cava':['الوريد الأجوف العلوي'],'inferior vena cava':['الوريد الأجوف السفلي'],
'biceps brachii':['العضلة ذات الرأسين العضدية',true],'triceps brachii':['العضلة ثلاثية الرؤوس العضدية',true],deltoid:['العضلة الدالية',true],'pectoralis major':['العضلة الصدرية الكبرى',true],'gluteus maximus':['العضلة الألوية الكبرى',true],'sartorius':['العضلة الخياطية',true],'trapezius':['العضلة شبه المنحرفة',true],
};
export function arName(name:string):string{
 const k=name.toLowerCase(); if(N[k])return N[k][0];
 const m=k.match(/^(left|right) (.+)$/);
 if(m&&N[m[2]]){const [ar,f]=N[m[2]];return `${ar} ${m[1]==='left'?(f?'اليسرى':'الأيسر'):(f?'اليمنى':'الأيمن')}`;}
 return name;
}
