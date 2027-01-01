const done=new Map(),open=new Set();let last=null,subject=0;
const $=s=>document.querySelector(s), leaves=x=>x.items||(x.topics||x.chapters).flatMap(leaves);
const stat=list=>{const n=list.filter(i=>done.has(i.id)).length;return{n,t:list.length,p:list.length?Math.floor(100*n/list.length):0}};
function el(tag,props={},...kids){const e=Object.assign(document.createElement(tag),props);e.append(...kids);return e;}
const metaKey='jee-topic-meta-v1',readMeta=()=>{try{return JSON.parse(localStorage.getItem(metaKey)||'{}')}catch(e){return{}}},writeMeta=m=>localStorage.setItem(metaKey,JSON.stringify(m));
let topicMeta=readMeta();
async function apply(add,remove){try{await saveDone(add,remove);add.forEach(x=>done.set(x.id,x));remove.forEach(id=>done.delete(id));return true}catch(e){alert('Could not save this change.');return false}finally{render();}}
let revising=false;
async function toggle(list,on){
 const changed=list.filter(i=>done.has(i.id)!==on);
 const add=on?changed.map(i=>({id:i.id,at:Date.now()})):[],remove=on?[]:changed.map(i=>i.id),old=remove.map(id=>done.get(id));
 if(await apply(add,remove)){last={add:old,remove:add.map(x=>x.id)};render();}}
$('#undo').onclick=async()=>{const u=last;if(u&&await apply(u.add,u.remove)){last=null;render();}};
const tick=(list,label)=>{const s=stat(list);return el('input',{type:'checkbox',checked:s.n===s.t,indeterminate:s.n>0&&s.n<s.t,ariaLabel:label,onchange:e=>toggle(list,e.target.checked)});};
const reviseButton=el('button',{className:'revise-mode',onclick:()=>{revising=!revising;render()}});
$('#syllabusFilter').after(reviseButton);
function subtopic(item){
 const m=topicMeta[item.id]||{},save=patch=>{topicMeta[item.id]={...m,...patch};writeMeta(topicMeta);render()};
 const row=el('div',{className:'sub-row'},el('label',{},tick([item],item.name),el('span',{textContent:item.name+(m.revision?` (revised ${m.revision}×)`:'')})));
 if(revising)row.append(el('button',{textContent:'+1 revision',onclick:()=>save({revision:(m.revision||0)+1,lastRevision:Date.now()})}));
 if(revising||m.priority)row.append(el('button',{textContent:m.priority?'★':'☆',ariaLabel:'Revision priority',onclick:()=>save({priority:!m.priority})}));
 return row;}
function render(){
 const all=stat(SYLLABUS.flatMap(leaves));$('#overall').textContent=`${all.p}% complete · ${all.n} of ${all.t} subtopics`;
 $('#subjectCards').replaceChildren(...SYLLABUS.map((s,i)=>{const st=stat(leaves(s));return el('button',{className:'subject-card',ariaPressed:String(i===subject),onclick:()=>{subject=i;render()}},el('strong',{textContent:s.name==='Mathematics'?'Maths':s.name}),el('small',{textContent:st.p+'%'}),el('progress',{max:100,value:st.p}));}));
 reviseButton.textContent=revising?'Done revising':'Revision tools';
 const q=$('#syllabusSearch').value.trim().toLowerCase(),filter=$('#syllabusFilter').value,hit=x=>x.name.toLowerCase().includes(q);
 const chapters=SYLLABUS[subject].chapters.filter(c=>{const items=leaves(c),st=stat(items);return(!q||hit(c)||items.some(hit))&&(filter==='all'||filter==='todo'&&st.n===0||filter==='progress'&&st.n>0&&st.n<st.t||filter==='done'&&st.n===st.t||filter==='priority'&&items.some(x=>topicMeta[x.id]?.priority));});
 $('#count').textContent=chapters.length?`${chapters.length} chapters · tap a name to open`:'Nothing matches.';
 $('#list').replaceChildren(...chapters.map(c=>{
  const items=leaves(c),st=stat(items),isOpen=open.has(c.code)||!!q&&items.some(hit);
  const card=el('article',{className:'chapter-card'},el('div',{className:'chapter-head'},tick(items,'Mark all of '+c.name),
   el('button',{className:'chapter-open',ariaExpanded:String(isOpen),onclick:()=>{open.has(c.code)?open.delete(c.code):open.add(c.code);render()}},el('span',{textContent:c.name}),el('small',{textContent:`${st.n}/${st.t} · ${st.p}% ${isOpen?'▲':'▼'}`}))),el('progress',{max:100,value:st.p}));
  if(isOpen)card.append(el('div',{className:'chapter-body'},...c.topics.map(t=>el('div',{className:'topic-group'},el('label',{className:'topic-title'},tick(t.items,'Mark all of '+t.name),t.name),...t.items.map(subtopic)))));
  return card;}));
 $('#undo').hidden=!last;if(last)$('#undo').textContent='Undo last change';
}
$('#syllabusSearch').addEventListener('input',render);$('#syllabusFilter').addEventListener('change',render);
async function loadSyllabusProgress(){const status=$('#overall'),list=$('#list');status.textContent='Loading syllabus progress…';list.replaceChildren();try{const r=await loadDone();done.clear();r.forEach(x=>done.set(x.id,x));render();navigator.storage?.persist?.()}catch(e){console.error('Syllabus progress load failed:',e);status.textContent='Could not load saved syllabus progress.';list.replaceChildren(el('article',{className:'panel wide'},el('h2',{textContent:'Syllabus could not load'}),el('p',{className:'muted',textContent:e?.message||'The local study database could not be read. Your saved progress has not been deleted.'}),el('button',{className:'primary',textContent:'Retry loading syllabus',onclick:loadSyllabusProgress})))}}loadSyllabusProgress();
