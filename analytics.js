function cumulative(amounts,today){
 const keys=Object.keys(amounts).sort(),out=[0];if(!keys.length)return out;
 let sum=0;for(let n=Date.parse(keys[0]);n<=Date.parse(today);n+=864e5){sum+=amounts[new Date(n).toISOString().slice(0,10)]||0;out.push(sum);}
 return out;}
// Compares two complete 7-day periods; today is left out because it isn't over.
function trend(now,before){return now>before*1.1?'Improving':now<before*.9?'Declining':'Steady';}

if(typeof document!='undefined'){
const view=$('#analytics');
const ago=n=>{const d=new Date();d.setDate(d.getDate()-n);return dayKey(d);};
const dur=ms=>`${Math.floor(ms/36e5)}h ${Math.floor(ms/6e4%60)}m`;
const h=text=>el('h2',{textContent:text}),p=text=>el('p',{textContent:text});
const bars=rows=>{const max=Math.max(1,...rows.map(r=>r[1]));return el('div',{},...rows.map(([label,v,text])=>{const b=el('progress',{max,value:v,ariaLabel:label});return el('div',{},el('small',{textContent:`${label}: ${text}`}),b);}));};
function line(values,label){const ns='http://www.w3.org/2000/svg',svg=document.createElementNS(ns,'svg'),path=document.createElementNS(ns,'polyline'),max=Math.max(...values)||1;
 svg.setAttribute('viewBox','0 -3 300 106');svg.setAttribute('role','img');svg.setAttribute('aria-label',label);
 const pts=values.length>1?values:[0,0];
 path.setAttribute('points',pts.map((v,i)=>`${i*300/(pts.length-1)},${100-v/max*100}`).join(' '));
 path.setAttribute('fill','none');path.setAttribute('stroke','var(--ok)');path.setAttribute('stroke-width','3');svg.append(path);
 return el('div',{},svg,el('small',{textContent:label}));}
async function paintStats(){
 const d=await DB,x=d.transaction(['sessions','meta']);
 const get=q=>new Promise((ok,no)=>{q.onsuccess=()=>ok(q.result);q.onerror=()=>no(q.error);});
 const [list,t]=await Promise.all([get(x.objectStore('sessions').getAll()),get(x.objectStore('meta').get('timer'))]);
 const ticks=await loadDone();
 if(t)list.push({...t,segments:segs(t,Date.now())});
 const days={},subj={};
 list.forEach(s=>Object.entries(byDay(s.segments)).forEach(([k,ms])=>{days[k]=(days[k]||0)+ms;subj[s.subject]=(subj[s.subject]||0)+ms;}));
 // sum(a,b): days from a days ago to b days ago
 const sum=(a,b)=>{let s=0;for(let i=b;i<=a;i++)s+=days[ago(i)]||0;return s;};
 const good=(a,b)=>{let s=0;for(let i=b;i<=a;i++)s+=(days[ago(i)]||0)>=GOAL;return s;};
 const now=new Date(),wd=(now.getDay()+6)%7,month=i=>new Date(now.getFullYear(),now.getMonth()-i,1);
 const inMonth=i=>{const pre=dayKey(month(i)).slice(0,7);return Object.keys(days).filter(k=>k.startsWith(pre)).reduce((a,k)=>a+days[k],0);};
 const all=Object.values(days).reduce((a,b)=>a+b,0),first=Object.keys(days).sort()[0];
 const last=sum(7,1),prev=sum(14,8);
 const row=(label,ms)=>[label,ms,dur(ms)];
 const daily=[...Array(14).keys()].reverse().map(i=>row(ago(i).slice(5),days[ago(i)]||0));
 const weekly=[...Array(8).keys()].reverse().map(w=>row('Week of '+ago(wd+7*w).slice(5),sum(wd+7*w,Math.max(0,wd+7*w-6))));
 const monthly=[...Array(6).keys()].reverse().map(i=>row(month(i).toLocaleDateString('en-IN',{month:'short',year:'numeric'}),inMonth(i)));
 const every=SYLLABUS.flatMap(leaves),total_=stat(every),chapters=SYLLABUS.flatMap(s=>s.chapters);
 const perDay={};ticks.forEach(i=>{const k=dayKey(i.at);perDay[k]=(perDay[k]||0)+1;});
 const pct=(label,list)=>{const s=stat(list);return[label,s.p,`${s.p}% (${s.n} of ${s.t})`];};
 const fixed=rows=>{const b=bars(rows);b.querySelectorAll('progress').forEach(e=>{const v=e.value;e.max=100;e.value=v;});return b;};
 const open=view.querySelector('details')?.open;
 view.replaceChildren(el('h1',{textContent:'Analytics'}),
  p(`Today ${dur(days[ago(0)]||0)}. This week ${dur(sum(wd,0))}. This month ${dur(inMonth(0))}. All time ${dur(all)}.`),
  h('Consistency'),p(first&&first<=ago(14)?`${trend(last,prev)}: ${dur(last)} and ${good(7,1)} streak days in the last 7 full days, against ${dur(prev)} and ${good(14,8)} before that.`:'A trend appears after two weeks of records.'),
  p(`This week ${dur(sum(wd,0))}, last week ${dur(sum(wd+7,wd+1))}. This month ${dur(inMonth(0))}, last month ${dur(inMonth(1))}. Current periods are still in progress.`),
  h('Daily study time'),bars(daily),h('Weekly'),bars(weekly),h('Monthly'),bars(monthly),
  h('Subjects'),fixed(SYLLABUS.map(s=>{const ms=subj[s.name]||0,q=all?Math.round(100*ms/all):0;return[s.name,q,`${dur(ms)}, ${q}% of study time`];})),
  h('Syllabus progress'),p(`${total_.n} subtopics done, ${total_.t-total_.n} left. ${chapters.filter(c=>stat(leaves(c)).p==100).length} of ${chapters.length} chapters complete.`),
  fixed([pct('Overall',every),...SYLLABUS.map(s=>pct(s.name,leaves(s)))]),
  el('details',{open:!!open},el('summary',{textContent:'Chapter-wise progress'}),fixed(chapters.map(c=>pct(c.name,leaves(c))))),
  h('Total study hours over time'),line(cumulative(days,ago(0)),`${(all/36e5).toFixed(1)} h since ${first||'today'}`),
  h('Subtopics completed over time'),line(cumulative(perDay,ago(0)),`${ticks.length} ticked so far`));}
$('#bar').addEventListener('click',e=>{const on=e.target.id=='toAnalytics';view.hidden=!on;$('#toAnalytics').ariaPressed=String(on);
 if(!on)return;['home','syllabus','timer','calendar'].forEach(v=>{$('#'+v).hidden=true;$('#to'+v[0].toUpperCase()+v.slice(1)).ariaPressed='false';});
 paintStats().catch(()=>view.textContent='Could not read your data. Reload the page.');});
}
