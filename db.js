// Version 1 creates all stores now, so later stages won't need to touch your data.
const DB=new Promise((ok,no)=>{const r=indexedDB.open('jee-tracker',1);
 r.onupgradeneeded=()=>['done','sessions','meta'].forEach(s=>r.result.createObjectStore(s,{keyPath:'id'}));
 r.onsuccess=()=>ok(r.result);r.onerror=()=>no(r.error);});
const loadDone=async()=>{const d=await DB;return new Promise((ok,no)=>{const q=d.transaction('done').objectStore('done').getAll();q.onsuccess=()=>ok(q.result);q.onerror=()=>no(q.error);});};
const saveDone=async(add,remove)=>{const d=await DB;return new Promise((ok,no)=>{const t=d.transaction('done','readwrite'),s=t.objectStore('done');
 add.forEach(x=>s.put(x));remove.forEach(id=>s.delete(id));t.oncomplete=ok;t.onabort=()=>no(t.error);});};
