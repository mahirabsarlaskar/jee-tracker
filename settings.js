{
const store={get:k=>{try{return localStorage[k]||''}catch(e){return ''}},set:(k,v)=>{try{localStorage[k]=v}catch(e){}}};
const req=q=>new Promise((ok,no)=>{q.onsuccess=()=>ok(q.result);q.onerror=()=>no(q.error);});
$('#theme').value=store.get('theme');
$('#theme').onchange=e=>{store.set('theme',e.target.value);document.documentElement.dataset.theme=e.target.value;};
async function info(){$('#backupInfo').textContent=store.get('backup')?'Last export: '+store.get('backup'):'No backup exported yet.';
 const safe=await navigator.storage?.persisted?.();
 $('#appInfo').textContent=(safe?'The browser has marked your data as protected from automatic cleanup.':'The browser may clear data if storage runs low, so export often.')+' Daily target: 60 minutes.';}
$('#export').onclick=async()=>{try{
 const d=await DB,sessions=await req(d.transaction('sessions').objectStore('sessions').getAll()),ticks=await loadDone();
 const a=el('a',{href:URL.createObjectURL(new Blob([JSON.stringify({app:'jee-tracker',version:1,done:ticks,sessions})],{type:'application/json'})),download:`jee-backup-${dayKey(Date.now())}.json`});
 document.body.append(a);a.click();a.remove();store.set('backup',dayKey(Date.now()));info();
}catch(e){alert('Export failed. Reload and try again.');}};
$('#import').onclick=()=>$('#file').click();
const validSession=s=>s&&typeof s.id=='string'&&typeof s.subject=='string'&&typeof s.chapter=='string'&&Array.isArray(s.segments)&&s.segments.length&&s.segments.every(p=>Array.isArray(p)&&Number.isFinite(p[0])&&Number.isFinite(p[1])&&p[1]>=p[0]&&p[1]-p[0]<=864e5*31);
$('#file').onchange=async e=>{const f=e.target.files[0];e.target.value='';if(!f)return;
 try{const data=JSON.parse(await f.text());
  if(data.app!='jee-tracker'||!Array.isArray(data.done)||!Array.isArray(data.sessions)||!data.sessions.every(validSession))throw 0;
  const known=new Set(SYLLABUS.flatMap(leaves).map(i=>i.id)),d=await DB;let added=0,ticked=0;
  await new Promise((ok,no)=>{const x=d.transaction(['sessions','done'],'readwrite'),s=x.objectStore('sessions'),m=x.objectStore('done');
   data.sessions.forEach(n=>{const q=s.get(n.id);q.onsuccess=()=>{if(!q.result){s.put({...n,ms:total(n.segments)});added++;}};});
   data.done.filter(n=>known.has(n?.id)&&Number.isFinite(n.at)).forEach(n=>{const q=m.get(n.id);q.onsuccess=()=>{if(!q.result){m.put({id:n.id,at:n.at});ticked++;}};});
   x.oncomplete=ok;x.onabort=()=>no(x.error);});
  alert(`Imported ${added} new sessions and ${ticked} new ticks.`);location.reload();
 }catch(err){alert('This file could not be imported. Choose a backup exported from this app. Nothing was changed.');}};
let prompt_;
addEventListener('beforeinstallprompt',e=>{e.preventDefault();prompt_=e;$('#install').hidden=false;});
$('#install').onclick=()=>{prompt_?.prompt();$('#install').hidden=true;};
function openSettings(){
 $('#settings').hidden=false;
 ['home','syllabus','timer','calendar','analytics'].forEach(v=>{$('#'+v).hidden=true;$('#to'+v[0].toUpperCase()+v.slice(1)).ariaPressed='false';});
 $('#toSettings').ariaPressed='true';
 document.querySelectorAll('[data-target]').forEach(b=>{const active=b.dataset.target==='toSettings';b.classList.toggle('active',active);b.setAttribute('aria-current',active?'page':'false');});
 info();
}
window.openJeeSettings=openSettings;
$('#toSettings').addEventListener('click',openSettings);
}
