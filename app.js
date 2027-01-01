const done=new Map(),open=new Set();let last=null,subject=0;
const $=s=>document.querySelector(s), leaves=x=>x.items||(x.topics||x.chapters).flatMap(leaves);
const stat=list=>{const n=list.filter(i=>done.has(i.id)).length;return{n,t:list.length,p:list.length?Math.floor(100*n/list.length):0}};
function el(tag,props={},...kids){const e=Object.assign(document.createElement(tag),props);e.append(...kids);return e;}
const metaKey='jee-topic-meta-v1',readMeta=()=>{try{return JSON.parse(localStorage.getItem(metaKey)||'{}')}catch(e){return{}}},writeMeta=m=>localStorage.setItem(metaKey,JSON.stringify(m));
let topicMeta=readMeta();
async function apply(add,remove){try{await saveDone(add,remove);add.forEach(x=>done.set(x.id,x));remove.forEach(id=>done.delete(id));return true}catch(e){alert('Could not save this change.');return false}finally{render();}}
async function toggle(item,on){const old=done.has(item.id);if(old===on)return;if(await apply(on?[{id:item.id,at:Date.now()}]:[],on?[]:[item.id])){last={add:on?[]:[{id:item.id,at:Date.now()}],remove:on?[item.id]:[]};render();}}
$('#undo').onclick=async()=>{if(last&&await apply(last.add,last.remove))last=null;};
function render(){
 const all=stat(SYLLABUS.flatMap(leaves));$('#overall').textContent=`${all.p}% complete · ${all.n} of ${all.t} subtopics completed`;
 $('#subjectCards').replaceChildren(...SYLLABUS.map((s,i)=>{const st=stat(leaves(s));return el('button',{className:'subject-card',onclick:()=>{subject=i;render()}},el('strong',{textContent:s.name}),el('small',{textContent:`${st.n} / ${st.t} · ${st.p}%`}),el('progress',{max:100,value:st.p}));}));
 $('#tabs').replaceChildren(...SYLLABUS.map((s,i)=>el('button',{textContent:s.name,ariaPressed:String(i===subject),onclick:()=>{subject=i;render()}})));
 const q=($('#syllabusSearch').value||'').trim().toLowerCase(),filter=$('#syllabusFilter').value;
 const chapters=SYLLABUS[subject].chapters.filter(c=>{const items=leaves(c),st=stat(items),m=items.some(x=>topicMeta[x.id]?.priority);return(!q||c.name.toLowerCase().includes(q)||items.some(x=>x.name.toLowerCase().includes(q)))&&(filter==='all'||filter==='todo'&&st.n===0||filter==='progress'&&st.n>0&&st.n<st.t||filter==='done'&&st.p===100||filter==='priority'&&m);});
 $('#count').textContent=`${chapters.length} chapters · ${SYLLABUS[subject].chapters.filter(c=>stat(leaves(c)).p===100).length} completed`;
 $('#list').replaceChildren(...chapters.map(c=>{
  const items=leaves(c),st=stat(items),card=el('article',{className:'chapter-card'});
  const head=el('div',{className:'chapter-head'});
  const openBtn=el('button',{className:'chapter-open',textContent:c.name,ariaExpanded:String(open.has(c.code)),onclick:()=>{open.has(c.code)?open.delete(c.code):open.add(c.code);render()}});
  head.append(openBtn,el('span',{className:'chapter-percent',textContent:st.p+'%'}));card.append(head,el('progress',{max:100,value:st.p}));
  if(open.has(c.code)){const body=el('div',{className:'chapter-body'});c.topics.forEach(t=>{const group=el('div',{className:'topic-group'},el('div',{className:'topic-title',textContent:t.name}));t.items.forEach(item=>{const m=topicMeta[item.id]||{},checked=done.has(item.id),row=el('label',{className:'topic-item'+(checked?' done':'')});row.append(el('input',{type:'checkbox',checked,onchange:e=>toggle(item,e.target.checked)}),el('span',{textContent:item.name}),el('small',{className:'topic-meta',textContent:m.revision?'R'+m.revision:''}));const actions=el('div',{className:'topic-actions'});const priority=el('button',{textContent:m.priority?'★':'☆',title:'Toggle revision priority',onclick:()=>{topicMeta[item.id]={...m,priority:!m.priority};writeMeta(topicMeta);render()}});const rev=el('button',{textContent:'Revise',title:'Record a revision',onclick:()=>{topicMeta[item.id]={...m,revision:(m.revision||0)+1,lastRevision:Date.now()};writeMeta(topicMeta);render()}});actions.append(priority,rev);row.append(actions);group.append(row)});body.append(group)});card.append(body)}
  return card;
 }));
 $('#undo').hidden=!last;if(last)$('#undo').textContent='Undo last change';
}
$('#syllabusSearch').addEventListener('input',render);$('#syllabusFilter').addEventListener('change',render);
async function loadSyllabusProgress(){const status=$('#overall'),list=$('#list');status.textContent='Loading syllabus progress…';list.replaceChildren();try{const r=await loadDone();done.clear();r.forEach(x=>done.set(x.id,x));render();navigator.storage?.persist?.()}catch(e){console.error('Syllabus progress load failed:',e);status.textContent='Could not load saved syllabus progress.';list.replaceChildren(el('article',{className:'panel wide'},el('h2',{textContent:'Syllabus could not load'}),el('p',{className:'muted',textContent:e?.message||'The local study database could not be read. Your saved progress has not been deleted.'}),el('button',{className:'primary',textContent:'Retry loading syllabus',onclick:loadSyllabusProgress})))}}loadSyllabusProgress();
