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
async function dash(){const {list,days}=await read(),now=dayKey(Date.now()),k=streaks(days,now),today=days[now]||0,all=stat(SYLLABUS.flatMap(leaves)),ticked=(await loadDone()).length,goal=GOAL;
 const card=(title,...children)=>el('article',{className:'card'},el('div',{className:'cardhead'},el('h2',{textContent:title})),...children);
 const ring=el('div',{className:'goal-ring',style:`--p:${Math.min(100,Math.round(today/goal*100))}`},el('div',{className:'ring-inner'},el('strong',{textContent:mins(today)+'m'}),el('small',{textContent:'of 60 min'})));
 const goalCard=card("Today's focus",el('div',{className:'goal-hero'},ring,el('div',{},el('h3',{textContent:today>=goal?'Daily goal reached':'Keep your momentum'}),el('p',{className:'muted',textContent:today>=goal?'You have completed today’s 60-minute target.':`${mins(Math.max(0,goal-today))} minutes left to reach today’s target.`}),el('button',{className:'primary',textContent:'Start studying',onclick:()=>go('timer')}))));
 const miles=el('div',{className:'milestones'},...[7,14,30,50,100].map(n=>el('div',{className:'mile'+(k.longest>=n?' done':'')},el('b',{textContent:String(n)}),'days')));
 const streakCard=card('Consistency',el('div',{className:'streak-line'},el('span',{className:'flame',textContent:'🔥'}),el('div',{},el('strong',{textContent:k.current+' days'}),el('small',{textContent:'Current streak · Best '+k.longest+' days'}))),miles);
 const weekly=Array.from({length:7},(_,i)=>{const d=new Date();d.setDate(d.getDate()-(6-i));const key=dayKey(d),ms=days[key]||0;return{label:d.toLocaleDateString('en-IN',{weekday:'short'}),ms};});
 const max=Math.max(GOAL,...weekly.map(x=>x.ms));
 const weeklyCard=card('Weekly study rhythm',el('div',{className:'week-bars'},...weekly.map(x=>el('div',{className:'week-col'},el('div',{className:'week-track'},el('i',{style:`height:${Math.max(2,100*x.ms/max)}%`})),el('small',{textContent:x.label}),el('b',{textContent:mins(x.ms)+'m'})))));
 const heat=el('div',{className:'activity-heat'});for(let i=83;i>=0;i--){const d=new Date();d.setDate(d.getDate()-i);const ms=days[dayKey(d)]||0,level=ms>=4*goal?4:ms>=2*goal?3:ms>=goal?2:ms>0?1:0;heat.append(el('i',{className:'heat-cell l'+level,title:`${dayKey(d)} · ${mins(ms)} min`}));}
 const heatCard=card('Study activity · 12 weeks',heat,el('p',{className:'hint',textContent:'Darker squares represent more study time.'}));
 const subjects=SYLLABUS.map(s=>{const n=stat(leaves(s));return el('div',{className:'subjectline'},el('span',{textContent:s.name}),el('div',{className:'track'},el('i',{style:`width:${n.p}%`})),el('b',{textContent:n.p+'%'}));});
 const progressCard=card('Syllabus progress',...subjects,el('p',{className:'hint',textContent:`${all.n} of ${all.t} subtopics completed · ${Math.floor(100*all.n/Math.max(1,all.t))}% overall`}));
 const totalMs=total(list.flatMap(s=>s.segments));
 const snapshot=card('Your study snapshot',el('div',{className:'stats'},cardMetric('This week',mins(weekly.reduce((a,x)=>a+x.ms,0))+' min'),cardMetric('Total study',(totalMs/36e5).toFixed(1)+' h'),cardMetric('Sessions',String(list.length)),cardMetric('Topics done',String(ticked))));
 const recent=card('Recent sessions',list.length?lines(list.slice(0,5).map(s=>[s,s.ms])):el('p',{className:'muted',textContent:'No sessions yet. Start your first focus session.'}));
 $('#dash').replaceChildren(goalCard,streakCard,weeklyCard,heatCard,progressCard,snapshot,recent);
}
function cardMetric(label,value){return el('div',{},el('b',{textContent:value}),el('small',{textContent:label}));}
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
function go(id){view=id;for(const v of ['home','syllabus','timer','calendar','analytics','settings']){$('#'+v).hidden=v!=id;const b=$('#to'+v[0].toUpperCase()+v.slice(1));if(b){b.ariaPressed=String(v==id);b.onclick=()=>go(v);}}draw();}
const shift=n=>{month=new Date(month.getFullYear(),month.getMonth()+n,1);cal();};
$('#prev').onclick=()=>shift(-1);$('#next').onclick=()=>shift(1);
go('home');setInterval(draw,15000);document.addEventListener('visibilitychange',draw);
}
