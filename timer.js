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
const chapterHost=$('#focusChapterControl'),topicHost=$('#focusTopicControl');
function makePicker(host,ariaLabel){
 const wrap=el('div',{className:'topic-control'});
 const button=el('button',{type:'button',className:'topic-trigger','aria-haspopup':'listbox','aria-expanded':'false','aria-label':ariaLabel});
 const menu=el('div',{className:'topic-menu',hidden:true});
 const options=el('div',{className:'topic-options',role:'listbox','aria-label':ariaLabel});
 menu.append(options);wrap.append(button,menu);host.append(wrap);
 button.onclick=()=>{const open=menu.hidden;menu.hidden=!open;button.setAttribute('aria-expanded',String(open));};
 return {wrap,button,menu,options};
}
const chapterPicker=makePicker(chapterHost,'Choose chapter');
const topicPicker=makePicker(topicHost,'Choose topic');
function closePickers(except){
 [chapterPicker,topicPicker].forEach(p=>{if(p!==except){p.menu.hidden=true;p.button.setAttribute('aria-expanded','false');}});
}
document.addEventListener('click',e=>{[chapterPicker,topicPicker].forEach(p=>{if(!p.wrap.contains(e.target)){p.menu.hidden=true;p.button.setAttribute('aria-expanded','false');}});});
document.addEventListener('keydown',e=>{if(e.key==='Escape')closePickers(null);});
function optionButton(text,selected,onClick){
 return el('button',{type:'button',className:'topic-option'+(selected?' selected':''),role:'option','aria-selected':String(selected),textContent:text,onclick:onClick});
}
function syncFocusPicker(){
 const subject=SYLLABUS[Number(sel[0].value)];
 subjectTabs.replaceChildren(...SYLLABUS.map((s,i)=>el('button',{type:'button',textContent:s.name,ariaPressed:String(i===Number(sel[0].value)),onclick:()=>{sel[0].value=String(i);cascade(0);syncFocusPicker();}})));
 const chapters=subject.chapters;
 const selectedChapter=chapters[Number(sel[1].value)]||chapters[0];
 chapterPicker.button.textContent=selectedChapter.code+' · '+selectedChapter.name;
 chapterPicker.options.replaceChildren(...chapters.map((ch,i)=>optionButton(ch.code+' · '+ch.name,i===Number(sel[1].value),()=>{
  sel[1].value=String(i);cascade(1);sel[2].value='0';cascade(2);sel[3].value='0';syncFocusPicker();closePickers(null);
 })));
 const options=[];
 selectedChapter.topics.forEach((t,ti)=>{
  options.push({value:ti+':0',text:t.name+' — Whole topic'});
  t.items.forEach((item,ii)=>options.push({value:ti+':'+(ii+1),text:t.name+' — '+item.name}));
 });
 topicChoice.replaceChildren(...options.map(o=>el('option',{value:o.value,textContent:o.text})));
 const selectedValue=sel[2].value+':'+sel[3].value;
 topicChoice.value=options.some(o=>o.value===selectedValue)?selectedValue:(options[0]?.value||'0:0');
 const [topicIndex,itemIndex]=topicChoice.value.split(':');
 sel[2].value=topicIndex;cascade(2);sel[3].value=itemIndex;
 const selected=options.find(o=>o.value===topicChoice.value);
 topicPicker.button.textContent=selected?.text||'Choose a topic';
 topicPicker.options.replaceChildren(...options.map(o=>optionButton(o.text,o.value===topicChoice.value,()=>{
  const [ti,ii]=o.value.split(':');sel[2].value=ti;cascade(2);sel[3].value=ii;topicChoice.value=o.value;topicPicker.button.textContent=o.text;closePickers(null);
 })));
}
fill(0,SYLLABUS);cascade(0);syncFocusPicker();
sel.slice(0,2).forEach((s,i)=>s.onchange=()=>{cascade(i);syncFocusPicker();});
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
