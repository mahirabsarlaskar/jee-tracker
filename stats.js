const GOAL=36e5;
function streaks(days,today){
 const nums=Object.keys(days).filter(k=>days[k]>=GOAL).map(k=>Date.parse(k)/864e5).sort((a,b)=>a-b);
 let longest=0,run=0,prev;
 for(const n of nums){run=n-prev==1?run+1:1;prev=n;longest=Math.max(longest,run);}
 const t=Date.parse(today)/864e5;
 // Today doesn't break the streak until it is over.
 return{current:prev>=t-1?run:0,longest,success:nums.length};}

if(typeof document!='undefined'){
let month=new Date(),picked=dayKey(Date.now()),view='home';
const mins=ms=>Math.floor(ms/6e4);
const name=s=>[s.subject,s.chapter,s.topic,s.item].filter(Boolean).join(' > ');
async function read(){const d=await DB,x=d.transaction(['sessions','meta']);
 const get=q=>new Promise((ok,no)=>{q.onsuccess=()=>ok(q.result);q.onerror=()=>no(q.error);});
 const [list,t]=await Promise.all([get(x.objectStore('sessions').getAll()),get(x.objectStore('meta').get('timer'))]);
 if(t){const s=segs(t,Date.now());if(total(s))list.push({...t,id:t.sid,segments:s,ms:total(s)});}
 const days={},byDate={};
 list.sort((a,b)=>b.segments[0][0]-a.segments[0][0]).forEach(s=>Object.entries(byDay(s.segments)).forEach(([k,ms])=>{days[k]=(days[k]||0)+ms;(byDate[k]??=[]).push({s,ms});}));
 return{list,days,byDate};}
const lines=rows=>el('ul',{},...rows.map(([s,ms])=>el('li',{textContent:`${hms(ms)}  ${name(s)}`})));
async function dash(){const {list,days}=await read(),now=dayKey(Date.now()),k=streaks(days,now),today=days[now]||0,all=stat(SYLLABUS.flatMap(leaves)),ticked=(await loadDone()).length;
 const card=(label,v)=>el('div',{},el('b',{textContent:v}),label);
 $('#dash').replaceChildren(
  el('p',{className:'big',textContent:`${k.current}-day streak`}),
  el('p',{textContent:`Today: ${mins(today)} of 60 min`+(today>=GOAL?', target reached':'')}),
  el('progress',{max:GOAL,value:Math.min(today,GOAL)}),
  el('div',{className:'row'},el('button',{textContent:'Start studying',onclick:()=>go('timer')}),el('button',{textContent:'Open syllabus',onclick:()=>go('syllabus')})),
  el('div',{className:'stats'},card('Longest streak',k.longest+' days'),card('Successful days',k.success),card('Total study time',(total(list.flatMap(s=>s.segments))/36e5).toFixed(1)+' h'),card('Subtopics done',`${ticked} of ${all.t}`),card('Syllabus complete',Math.floor(100*ticked/all.t)+'%')),
  el('h2',{textContent:'Recent sessions'}),list.length?lines(list.slice(0,5).map(s=>[s,s.ms])):el('p',{textContent:'No sessions yet. Press Start studying.'}));}
async function cal(){const {days,byDate}=await read(),y=month.getFullYear(),m=month.getMonth();
 $('#month').textContent=month.toLocaleDateString('en-IN',{month:'long',year:'numeric'});
 const cells=['Mo','Tu','We','Th','Fr','Sa','Su'].map(d=>el('span',{textContent:d}));
 for(let i=(new Date(y,m,1).getDay()+6)%7;i;i--)cells.push(el('span'));
 for(let d=1;d<=new Date(y,m+1,0).getDate();d++){const k=dayKey(new Date(y,m,d)),ms=days[k]||0;
  const b=el('button',{className:'l'+(!ms?0:ms<GOAL?1:ms<2*GOAL?2:ms<4*GOAL?3:4),ariaPressed:String(k==picked),onclick:()=>{picked=k;cal();}},String(d),el('br'),ms?mins(ms)+'m':'');cells.push(b);}
 $('#grid').replaceChildren(...cells);
 const rows=byDate[picked]||[];
 $('#day').replaceChildren(el('h3',{textContent:`${picked}: ${mins(days[picked]||0)} min`}),rows.length?lines(rows.map(x=>[x.s,x.ms])):el('p',{textContent:'No sessions on this day.'}));}
const draw=()=>(view=='home'?dash():view=='calendar'?cal():Promise.resolve()).catch(()=>$('#dash').textContent='Could not read your data. Reload the page.');
function go(id){view=id;for(const v of ['home','syllabus','timer','calendar']){$('#'+v).hidden=v!=id;const b=$('#to'+v[0].toUpperCase()+v.slice(1));b.ariaPressed=String(v==id);b.onclick=()=>go(v);}draw();}
const shift=n=>{month=new Date(month.getFullYear(),month.getMonth()+n,1);cal();};
$('#prev').onclick=()=>shift(-1);$('#next').onclick=()=>shift(1);
go('home');setInterval(draw,15000);document.addEventListener('visibilitychange',draw);
}
