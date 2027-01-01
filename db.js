// IndexedDB connection with explicit failure handling (never leave the UI loading forever).
const DB=new Promise((ok,no)=>{
 let settled=false;
 const fail=e=>{if(!settled){settled=true;no(e instanceof Error?e:new Error(String(e||'IndexedDB unavailable')))}};
 let r;
 try{r=indexedDB.open('jee-tracker',1)}catch(e){fail(e);return}
 const timeout=setTimeout(()=>fail(new Error('Database connection timed out. Close other JEE Tracker tabs and reload.')),8000);
 r.onupgradeneeded=()=>{['done','sessions','meta'].forEach(s=>{if(!r.result.objectStoreNames.contains(s))r.result.createObjectStore(s,{keyPath:'id'})})};
 r.onsuccess=()=>{if(settled){r.result.close();return}settled=true;clearTimeout(timeout);ok(r.result)};
 r.onerror=()=>{clearTimeout(timeout);fail(r.error||new Error('Could not open study database'))};
 r.onblocked=()=>{clearTimeout(timeout);fail(new Error('Database is blocked by another open JEE Tracker tab. Close other tabs and reload.'))};
});
const loadDone=async()=>{const d=await DB;return new Promise((ok,no)=>{const q=d.transaction('done').objectStore('done').getAll();q.onsuccess=()=>ok(q.result);q.onerror=()=>no(q.error||new Error('Could not read completed topics'))})};
const saveDone=async(add,remove)=>{const d=await DB;return new Promise((ok,no)=>{const t=d.transaction('done','readwrite'),s=t.objectStore('done');add.forEach(x=>s.put(x));remove.forEach(id=>s.delete(id));t.oncomplete=ok;t.onerror=()=>no(t.error);t.onabort=()=>no(t.error||new Error('Could not save topic progress'))})};
