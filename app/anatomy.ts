export type SystemId = 'skeletal'|'muscular'|'arterial'|'venous'|'nervous'|'digestive'|'respiratory'|'urinary'|'reproductive'|'lymphatic'|'endocrine'|'integumentary'|'connective'|'sensory'|'cardiac';
export const SYSTEMS: {id:SystemId;name:string;color:string;description:string}[] = [
 {id:'skeletal',name:'الهيكل العظمي',color:'#e2d9ba',description:'تكوّن العظام الإطار الداعم للجسم، وتحمي الأعضاء، وترتبط بها العضلات. وتخزن المعادن، وينتج نخاعها خلايا الدم.'},
 {id:'muscular',name:'العضلات',color:'#a85b50',description:'تولّد العضلات الهيكلية الحركة بالشد على مواضع ارتباطها. وهي مع الأوتار تحرك المفاصل وتثبت وضعية الجسم وتنتج الحرارة.'},
 {id:'cardiac',name:'القلب',color:'#b96760',description:'القلب مضخة عضلية من أربع حجرات، وتوجه صماماته الدم في الدورتين الرئوية والجهازية.'},
 {id:'sensory',name:'أعضاء الحس',color:'#b0c8ce',description:'تراكيب تسهم في الحواس الخاصة كالبصر والسمع والاتزان، وتنقل المعلومات مع الجهاز العصبي.'},
 {id:'arterial',name:'الشرايين',color:'#c05245',description:'تنقل الشرايين الدم بعيدًا عن القلب إلى الأنسجة، أو إلى الرئتين في الدورة الرئوية.'},
 {id:'venous',name:'الأوردة',color:'#527c9f',description:'تعيد الأوردة الدم إلى القلب، وتعيد الأوردة الرئوية الدم الغني بالأكسجين من الرئتين.'},
 {id:'nervous',name:'الجهاز العصبي',color:'#d8b565',description:'يحمل الدماغ والحبل الشوكي والأعصاب الطرفية الإشارات ويعالجها، لدعم الإحساس والحركة والتنظيم.'},
 {id:'respiratory',name:'الجهاز التنفسي',color:'#b98991',description:'توصل الممرات الهوائية الهواء إلى الرئتين، حيث يتبادل الأكسجين وثاني أكسيد الكربون مع الدم.'},
 {id:'digestive',name:'الجهاز الهضمي',color:'#b8916b',description:'تهضم القناة الهضمية الطعام وتمتص المغذيات والماء وتطرح الفضلات، وتمدها الأعضاء الملحقة بالصفراء والإنزيمات.'},
 {id:'urinary',name:'الجهاز البولي',color:'#b47961',description:'ترشح الكليتان الدم وتنظمان السوائل والأملاح والتوازن الحمضي القاعدي، ويمر البول بالحالبين إلى المثانة ثم الإحليل.'},
 {id:'lymphatic',name:'الجهاز اللمفي',color:'#879f7c',description:'تعيد الأوعية اللمفية السائل الزائد من الأنسجة إلى الدوران، وتسهم العقد اللمفية في المناعة.'},
 {id:'endocrine',name:'الغدد الصماء',color:'#c5a09a',description:'تفرز الغدد الصماء هرمونات في الدم لتنظيم الأيض والنمو والاستجابة للإجهاد والتكاثر.'},
 {id:'reproductive',name:'الجهاز التناسلي',color:'#bda098',description:'تسهم تراكيب الجهاز التناسلي الذكري في إنتاج الحيوانات المنوية ونضجها ونقلها وإنتاج الهرمونات الجنسية.'},
 {id:'integumentary',name:'سطح الجسم',color:'#ba9b7d',description:'سطح الجسم مرجع تشريحي خارجي. ويشكل الجهاز الغطائي حاجزًا واقيًا ويسهم في الإحساس وتنظيم الحرارة.'},
 {id:'connective',name:'الأنسجة الضامة',color:'#aec3bb',description:'يدعم الغضروف والأربطة والأنسجة الضامة التراكيب ويربطها ويفصلها، وتثبت المفاصل وتوزع الأحمال.'},
];
export interface Part {id:string;name:string;conceptId:string;system:SystemId;chunk:number;positions:number;normals:number;indices:number;vertexCount:number;indexCount:number;bounds:[number[],number[]]}
export interface Concept {id:string;name:string;elements:string[]}
export interface Atlas {version:string;sex?:'male';source?:string;scope?:string;parts:Part[];concepts:Concept[];chunks:{url:string;bytes:number;gzip?:string;gzipBytes?:number}[];triangles:number}
export type View = 'three-quarter'|'front'|'back'|'side';
export interface SceneState {inspectorOpen?:boolean;explode:number;visible:SystemId[];selected:string[];isolate:boolean;view:View;rotate:boolean;reset:number}
export const DEFAULT_VISIBLE:SystemId[] = ['cardiac','sensory','skeletal','muscular','arterial','venous','nervous','respiratory','digestive','urinary','lymphatic','endocrine','reproductive','connective'];
export const EXPLANATIONS:Record<string,string> = {
 'heart':'مضخة عضلية في الصدر، يرسل جانبها الأيمن الدم إلى الرئتين، والأيسر إلى بقية الجسم.',
 'liver':'عضو كبير تحت الحجاب الحاجز في الجهة اليمنى، يعالج المغذيات الممتصة وينتج الصفراء ويصنع كثيرًا من بروتينات الدم.',
 'brain':'العضو المركزي في الجهاز العصبي، تدعم مناطقه الإدراك والحركة والذاكرة واللغة وتنظيم وظائف الجسم.',
 'stomach':'حجرة عضلية بين المريء والأمعاء الدقيقة، تخزن الطعام وتخلطه بالحمض والإنزيمات ثم تدفعه إلى الاثني عشر.',
 'spleen':'عضو لمفي أعلى يسار البطن، يرشح الدم ويزيل خلايا الدم الهرمة ويشارك في المناعة.',
 'pancreas':'عضو في البطن له دور هضمي وهرموني، يمد الأمعاء بالإنزيمات ويفرز الإنسولين والجلوكاجون.',
 'urinary bladder':'مستودع عضلي في الحوض يخزن البول القادم من الكليتين عبر الحالبين.',
 'trachea':'المجرى الهوائي الرئيس بين الحنجرة والشعبتين، وتبقيه حلقاته الغضروفية مفتوحًا.',
 'diaphragm':'عضلة عريضة تفصل الصدر عن البطن، يزيد انقباضها حجم الصدر فيدخل الهواء إلى الرئتين.',
};
export function explanation(name:string,system:SystemId){return EXPLANATIONS[name.toLowerCase()] ?? SYSTEMS.find(s=>s.id===system)?.description ?? '';}
