import {useState} from 'react';
import {GROUPS} from './animals';
const KINDS=['الكل','لافقاريات','حبليات لافقارية','فقاريات'];
export default function Animals(){
 const [kind,setKind]=useState('الكل'),[q,setQ]=useState('');
 const list=GROUPS.filter(x=>(kind==='الكل'||x.kind===kind)&&(x.name+x.latin+x.examples).toLowerCase().includes(q.trim().toLowerCase()));
 return <section className="animals" aria-label="مملكة الحيوان"><div className="animals-inner">
  <h2>مملكة الحيوان</h2><p>مراجعة لمجموعات الحيوان في مقرر الأحياء للمرحلة الثانوية، من الأبسط إلى الأكثر تعقيدًا. اضغط على المجموعة لعرض خصائصها.</p>
  <div className="animals-tools">{KINDS.map(k=><button key={k} aria-pressed={kind===k} onClick={()=>setKind(k)}>{k}</button>)}<input value={q} onChange={e=>setQ(e.target.value)} placeholder="ابحث: الأخطبوط، الجمل…" aria-label="ابحث عن حيوان"/></div>
  {list.map(x=><details key={x.name}><summary><span aria-hidden="true">{x.icon}</span><strong>{x.name}</strong><bdi>{x.latin}</bdi></summary><p>{x.summary}</p><dl>{x.facts.map(([a,b])=><div key={a}><dt>{a}</dt><dd>{b}</dd></div>)}<div><dt>أمثلة</dt><dd>{x.examples}</dd></div></dl></details>)}
  {!list.length&&<p>لا توجد نتائج. جرّب اسمًا آخر أو اختر «الكل».</p>}
  <footer>التعريب وإضافة قسم الحيوان: <a href="https://github.com/Ramzilahaq" target="_blank" rel="noreferrer">Ramzilahaq</a></footer>
 </div></section>;
}
