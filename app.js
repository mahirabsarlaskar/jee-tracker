const done=new Map(),open=new Set();let last=null,subject=0;
const $=s=>document.querySelector(s);
const leaves=x=>x.items||(x.topics||x.chapters).flatMap(leaves);
const stat=list=>{const n=list.filter(i=>done.has(i.id)).length;return{n,t:list.length,p:n==list.length?100:Math.floor(100*n/list.length)}};
function el(tag,props={},...kids){const e=Object.assign(document.createElement(tag),props);e.append(...kids);return e;}
function box(list,label){const s=stat(list);const b=el('input',{type:'checkbox',checked:s.n==s.t,indeterminate:s.n>0&&s.n<s.t,ariaLabel:label});
 b.onclick=e=>{e.stopPropagation();toggle(list,b.checked);};return b;}
async function apply(add,remove){
 try{await saveDone(add,remove);add.forEach(x=>done.set(x.id,x));remove.forEach(id=>done.delete(id));return true;}
 catch(e){alert('Could not save. Free some storage and try again.');return false;}finally{render();}}
async function toggle(list,on){
 const changed=list.filter(i=>done.has(i.id)!=on);
 const add=on?changed.map(i=>({id:i.id,at:Date.now()})):[],remove=on?[]:changed.map(i=>i.id),old=remove.map(id=>done.get(id));
 if(await apply(add,remove)){last={add:old,remove:add.map(x=>x.id),n:changed.length};render();}}
$('#undo').onclick=async()=>{const u=last;if(u&&await apply(u.add,u.remove)){last=null;render();}};
function node(key,title,list,body){const s=stat(list);
 const d=el('details',{open:open.has(key)},el('summary',{},box(list,'Mark all of '+title),el('span',{className:'name',textContent:title}),el('span',{textContent:s.p+'%'})),el('progress',{max:s.t,value:s.n}),...body);
 d.ontoggle=()=>d.open?open.add(key):open.delete(key);return d;}
function render(){
 const all=stat(SYLLABUS.flatMap(leaves));
 $('#overall').textContent=`${all.p}% complete, ${all.n} of ${all.t} subtopics done, ${all.t-all.n} left`;
 $('#tabs').replaceChildren(...SYLLABUS.map((s,i)=>{const b=el('button',{type:'button',textContent:`${s.name} ${stat(leaves(s)).p}%`,ariaPressed:String(i==subject)});b.dataset.subjectIndex=String(i);return b;}));
 const ch=SYLLABUS[subject].chapters;
 $('#count').textContent=`${ch.filter(c=>stat(leaves(c)).p==100).length} of ${ch.length} chapters complete`;
 $('#list').replaceChildren(...ch.map(c=>node(c.code,c.name,leaves(c),c.topics.map(t=>node(c.code+t.name,t.name,t.items,
  t.items.map(i=>el('label',{},box([i],i.name),i.name)))))));
 $('#undo').hidden=!last;
 if(last)$('#undo').textContent=`Undo last change (${last.n})`;
 filterSyllabus();
}
$('#tabs').addEventListener('click',e=>{const button=e.target.closest('button[data-subject-index]');if(!button||!$('#tabs').contains(button))return;const next=Number(button.dataset.subjectIndex);if(Number.isInteger(next)&&next>=0&&next<SYLLABUS.length&&next!==subject){subject=next;render();}});
function filterSyllabus(){const q=($('#syllabusSearch')?.value||'').trim().toLowerCase(),f=$('#syllabusFilter')?.value||'all';document.querySelectorAll('#list>details').forEach(d=>{const p=d.querySelector('progress'),v=p?Number(p.value):0,max=p?Number(p.max):0,match=!q||d.textContent.toLowerCase().includes(q),state=f==='all'||(f==='not'&&v===0)||(f==='progress'&&v>0&&v<max)||(f==='done'&&max>0&&v===max);d.hidden=!(match&&state);});}
$('#syllabusSearch')?.addEventListener('input',filterSyllabus);$('#syllabusFilter')?.addEventListener('change',filterSyllabus);
render(); // Show the syllabus immediately; saved progress can hydrate afterward.
loadDone().then(r=>{r.forEach(x=>done.set(x.id,x));render();navigator.storage?.persist?.();})
 .catch(()=>{$('#overall').textContent='Progress storage is unavailable. Your syllabus is still available; try reloading or checking browser storage settings.';render();});
