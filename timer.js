const LIMIT=3*36e5,WARN=10*6e4;
// Only timestamps are stored, so refreshing or closing the app cannot reset the time.
const segs=(t,now)=>t.run?[...t.segments,[t.run,Math.min(now,t.check+LIMIT)]]:t.segments;
const total=list=>list.reduce((a,[s,e])=>a+Math.max(0,e-s),0);
const dayKey=ms=>{const d=new Date(ms);return [d.getFullYear(),d.getMonth()+1,d.getDate()].map(n=>String(n).padStart(2,'0')).join('-');};
function byDay(list){const out={};for(let [s,e] of list)while(s<e){const m=new Date(s);m.setHours(24,0,0,0);const end=Math.min(e,m.getTime());out[dayKey(s)]=(out[dayKey(s)]||0)+end-s;s=end;}return out;}
const hms=ms=>[ms/36e5,ms/6e4%60,ms/1e3%60].map(n=>String(Math.floor(n)).padStart(2,'0')).join(':');

if(typeof document!='undefined'){
let cur=null;
// One transaction per action: double taps or two open tabs cannot save a session twice.
async function act(change){const d=await DB;return new Promise((ok,no)=>{
 const x=d.transaction(['meta','sessions'],'readwrite'),m=x.objectStore('meta'),q=m.get('timer');let next;
 q.onsuccess=()=>{next=q.result||null;const now=Date.now();
  const end=t=>{const s=segs(t,now);if(total(s)>0)x.objectStore('sessions').put({id:t.sid,subject:t.subject,chapter:t.chapter,topic:t.topic,item:t.item,segments:s,ms:total(s)});m.delete('timer');next=null;};
  if(next&&next.run&&now>=next.check+LIMIT){end(next);setTimeout(()=>tell('Timer stopped at the 3-hour limit and the session was saved.'));}
  else if(change){const r=change(next,now,end);if(r){next=r;m.put(r);}}};
 x.oncomplete=()=>{cur=next;ok();};x.onabort=()=>no(x.error);});}
const run=change=>act(change).then(()=>{paint();history_();}).catch(()=>$('#msg').textContent='Could not save. Free some storage and try again.');
async function tell(text){$('#msg').textContent=text;navigator.vibrate?.(500);history_();
 if(window.Notification?.permission!='granted')return;
 try{const r=await navigator.serviceWorker?.getRegistration();r?await r.showNotification('JEE Study Tracker',{body:text,tag:'timer'}):new Notification(text);}catch(e){}}
const sel=[0,1,2,3].map(i=>$('#s'+i));
const fill=(i,list)=>sel[i].replaceChildren(...list.map((x,n)=>el('option',{value:n,textContent:x.name})));
const chapter=()=>SYLLABUS[sel[0].value].chapters[sel[1].value];
function cascade(from){
 if(from<1)fill(1,SYLLABUS[sel[0].value].chapters);
 if(from<2)fill(2,chapter().topics);
 fill(3,[{name:'Whole topic'},...chapter().topics[sel[2].value].items]);}
const topicChoice=$('#focusTopicChoice'),subjectTabs=$('#focusSubjectTabs');
const topicControl=el('div',{className:'topic-control'}),topicButton=el('button',{type:'button',className:'topic-trigger','aria-haspopup':'listbox','aria-expanded':'false'}),topicMenu=el('div',{className:'topic-menu',hidden:true}),topicSearch=el('input',{type:'search',className:'topic-search',placeholder:'Search chapters or topics','aria-label':'Search chapters or topics'}),topicOptions=el('div',{className:'topic-options',role:'listbox','aria-label':'Choose a topic'});
let currentTopicOptions=[];topicMenu.append(topicSearch,topicOptions);topicControl.append(topicButton,topicMenu);topicChoice.insertAdjacentElement('afterend',topicControl);topicChoice.classList.add('visually-hidden-select');
function closeTopicMenu(){topicMenu.hidden=true;topicButton.setAttribute('aria-expanded','false');}
function updateTopicMenu(options){
 currentTopicOptions=options;const selected=topicChoice.value;topicButton.textContent=options.find(o=>o.value===selected)?.text||'Choose a topic';
 const q=topicSearch.value.trim().toLowerCase(),filtered=options.filter(o=>!q||o.text.toLowerCase().includes(q));
 topicOptions.replaceChildren(...filtered.map(o=>el('button',{type:'button',className:'topic-option'+(o.value===selected?' selected':''),role:'option','aria-selected':String(o.value===selected),textContent:o.text,onclick:()=>{topicChoice.value=o.value;topicChoice.dispatchEvent(new Event('change'));closeTopicMenu();}})));
 if(!filtered.length)topicOptions.append(el('p',{className:'topic-no-results',textContent:'No matching topics'}));
}
topicSearch.oninput=()=>updateTopicMenu(currentTopicOptions);
topicButton.onclick=()=>{const open=topicMenu.hidden;topicMenu.hidden=!open;topicButton.setAttribute('aria-expanded',String(open));};
document.addEventListener('click',e=>{if(!topicControl.contains(e.target))closeTopicMenu();});
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeTopicMenu();});
function syncFocusPicker(){
 const subject=SYLLABUS[Number(sel[0].value)];
 subjectTabs.replaceChildren(...SYLLABUS.map((s,i)=>el('button',{type:'button',textContent:s.name,ariaPressed:String(i===Number(sel[0].value)),onclick:()=>{sel[0].value=String(i);cascade(0);syncFocusPicker();}})));
 const options=[];
 subject.chapters.forEach((c,ci)=>c.topics.forEach((t,ti)=>{
  options.push({value:ci+':'+ti+':0',text:c.name+' · '+t.name+' · Whole topic'});
  t.items.forEach((item,ii)=>options.push({value:ci+':'+ti+':'+(ii+1),text:c.name+' · '+t.name+' · '+item.name}));
 }));
 topicChoice.replaceChildren(...options.map(o=>el('option',{value:o.value,textContent:o.text})));
 topicChoice.value=[sel[1].value,sel[2].value,sel[3].value].join(':');
 updateTopicMenu(options);
}
fill(0,SYLLABUS);cascade(0);syncFocusPicker();
topicChoice.onchange=()=>{const [c,t,i]=topicChoice.value.split(':');sel[1].value=c;cascade(1);sel[2].value=t;cascade(2);sel[3].value=i;syncFocusPicker();};
sel.slice(0,3).forEach((s,i)=>s.onchange=()=>{cascade(i);syncFocusPicker();});
const label=t=>[t.subject,t.chapter,t.topic,t.item].filter(Boolean).join(' > ');
function paint(){const now=Date.now();
 $('#clock').textContent=hms(cur?total(segs(cur,now)):0);
 $('#what').textContent=cur?label(cur):'';$('#pick').hidden=!!cur;
 $('#start').hidden=!!cur;$('#pause').hidden=!cur?.run;$('#resume').hidden=!cur||!!cur.run;$('#finish').hidden=!cur;
 $('#cont').hidden=!(cur?.run&&now>=cur.check+LIMIT-WARN);}
async function history_(){const d=await DB,q=d.transaction('sessions').objectStore('sessions').getAll();
 q.onsuccess=()=>{const days={};
  q.result.sort((a,b)=>b.segments[0][0]-a.segments[0][0]).forEach(s=>Object.entries(byDay(s.segments)).forEach(([k,ms])=>(days[k]??=[]).push({s,ms})));
  $('#history').replaceChildren(...Object.keys(days).sort().reverse().map(k=>el('div',{},el('h3',{textContent:`${k}: ${Math.floor(total(days[k].map(x=>[0,x.ms]))/6e4)} min`}),el('ul',{},...days[k].map(x=>el('li',{textContent:`${hms(x.ms)}  ${label(x.s)}`}))))));
  if(!q.result.length)$('#history').textContent='No sessions yet. Pick a topic and press Start.';};}
$('#start').onclick=()=>{window.Notification?.requestPermission();$('#msg').textContent='';
 const c=chapter(),t=c.topics[sel[2].value],i=sel[3].value;
 run((old,now)=>old?null:{id:'timer',sid:now+'-'+Math.random().toString(36).slice(2),subject:SYLLABUS[sel[0].value].name,chapter:c.name,topic:t.name,item:i>0?t.items[i-1].name:'',segments:[],run:now,check:now});};
$('#pause').onclick=()=>run((t,now)=>t?.run?{...t,segments:segs(t,now),run:null}:null);
$('#resume').onclick=()=>run((t,now)=>t&&!t.run?{...t,run:now,check:now,warned:false}:null);
$('#finish').onclick=()=>run((t,now,end)=>{if(t)end(t);});
$('#cont').onclick=()=>{$('#msg').textContent='';run((t,now)=>t?.run?{...t,check:now,warned:false}:null);};
setInterval(async()=>{paint();if(!cur?.run)return;const left=cur.check+LIMIT-Date.now();
 if(left<=0)run();else if(left<=WARN&&!cur.warned){cur.warned=true;await run(t=>t?.run?{...t,warned:true}:null);tell('The timer stops in 10 minutes or less. Tap Continue studying to keep it running.');}},1000);
const show=id=>{['syllabus','timer'].forEach(v=>{$('#'+v).hidden=v!=id;});$('#to'+id[0].toUpperCase()+id.slice(1)).ariaPressed='true';$(id=='timer'?'#toSyllabus':'#toTimer').ariaPressed='false';};
$('#toSyllabus').onclick=()=>show('syllabus');$('#toTimer').onclick=()=>show('timer');show('syllabus');
document.onvisibilitychange=()=>{if(!document.hidden)run();};
navigator.serviceWorker?.register('sw.js').catch(()=>{});
run();
}
