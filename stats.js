const GOAL=36e5;

function streaks(days,today){
  const nums=Object.keys(days).filter(k=>days[k]>=GOAL).map(k=>Date.parse(k+'T00:00:00')/864e5).sort((a,b)=>a-b);
  let longest=0,run=0,prev;
  for(const n of nums){run=n-prev===1?run+1:1;prev=n;longest=Math.max(longest,run);}
  const t=Date.parse(today+'T00:00:00')/864e5;
  return{current:prev>=t-1?run:0,longest,success:nums.length};
}

if(typeof document!=='undefined'){
  let month=new Date(),picked=dayKey(Date.now()),view='home';
  const mins=ms=>Math.floor(ms/6e4);
  const name=s=>[s.subject,s.chapter,s.topic,s.item].filter(Boolean).join(' > ');

  async function read(){
    const d=await DB,x=d.transaction(['sessions','meta']);
    const get=q=>new Promise((ok,no)=>{q.onsuccess=()=>ok(q.result);q.onerror=()=>no(q.error);});
    const [list,t]=await Promise.all([
      get(x.objectStore('sessions').getAll()),
      get(x.objectStore('meta').get('timer'))
    ]);
    if(t){
      const s=segs(t,Date.now());
      if(total(s))list.push({...t,id:t.sid,segments:s,ms:total(s)});
    }
    const days={},byDate={};
    list.sort((a,b)=>(b.segments?.[0]?.[0]||0)-(a.segments?.[0]?.[0]||0))
      .forEach(s=>Object.entries(byDay(s.segments||[])).forEach(([k,ms])=>{
        days[k]=(days[k]||0)+ms;
        (byDate[k]??=[]).push({s,ms});
      }));
    return{list,days,byDate};
  }

  const lines=rows=>el('ul',{},...rows.map(([s,ms])=>el('li',{textContent:`${hms(ms)} ${name(s)}`})));
  const dateKey=d=>dayKey(d);
  const addDays=(date,n)=>{const d=new Date(date);d.setDate(d.getDate()+n);return d;};
  const duration=ms=>`${Math.floor(ms/36e5)}h ${Math.floor(ms/6e4%60)}m`;

  function makeHeatmap(days){
    const wrap=el('section',{className:'study-heatmap'});
    const heading=el('div',{className:'study-section-heading'},
      el('h2',{textContent:'Study activity'}),
      el('span',{className:'study-muted',textContent:'Last 12 weeks'}));
    const grid=el('div',{className:'study-heat-grid','aria-label':'Study activity over the last 12 weeks'});
    const today=new Date();today.setHours(0,0,0,0);
    const monday=addDays(today,-((today.getDay()+6)%7)-77);
    for(let i=0;i<84;i++){
      const d=addDays(monday,i),key=dateKey(d),ms=days[key]||0;
      const level=ms===0?0:ms<GOAL?1:ms<2*GOAL?2:ms<4*GOAL?3:4;
      const cell=el('span',{className:`study-heat-cell level-${level}`,
        title:`${key}: ${mins(ms)} minutes studied`,
        role:'img','aria-label':`${key}: ${mins(ms)} minutes studied`});
      grid.append(cell);
    }
    const legend=el('div',{className:'study-heat-legend'},
      el('span',{textContent:'Less'}),
      ...[0,1,2,3,4].map(n=>el('i',{className:`study-heat-cell level-${n}`})),
      el('span',{textContent:'More'}));
    wrap.append(heading,grid,legend);
    return wrap;
  }

  function makeWeeklyChart(days){
    const wrap=el('section',{className:'study-weekly'});
    const today=new Date();today.setHours(0,0,0,0);
    const monday=addDays(today,-((today.getDay()+6)%7));
    const rows=[];
    for(let i=0;i<7;i++){
      const d=addDays(monday,i),key=dateKey(d),ms=days[key]||0;
      rows.push({label:d.toLocaleDateString('en-IN',{weekday:'short'}),ms,key});
    }
    const max=Math.max(GOAL,...rows.map(x=>x.ms));
    const totalWeek=rows.reduce((a,x)=>a+x.ms,0);
    const head=el('div',{className:'study-section-heading'},
      el('h2',{textContent:'This week'}),
      el('strong',{className:'study-week-total',textContent:duration(totalWeek)}));
    const chart=el('div',{className:'study-bar-chart','aria-label':'Daily study time this week'});
    rows.forEach(r=>{
      const col=el('div',{className:'study-bar-column'});
      const value=el('span',{className:'study-bar-value',textContent:r.ms?mins(r.ms)+'m':'—'});
      const track=el('div',{className:'study-bar-track'});
      const bar=el('span',{className:'study-bar-fill'});
      bar.style.height=`${Math.max(r.ms?4:0,Math.min(100,r.ms/max*100))}%`;
      if(r.key===dateKey(today))bar.classList.add('today');
      track.append(bar);
      col.append(value,track,el('span',{className:'study-bar-label',textContent:r.label}));
      chart.append(col);
    });
    wrap.append(head,chart);
    return wrap;
  }

  async function dash(){
    const {list,days}=await read();
    const now=dayKey(Date.now()),k=streaks(days,now),today=days[now]||0;
    const all=stat(SYLLABUS.flatMap(leaves)),ticked=(await loadDone()).length;
    const pct=Math.min(100,Math.round(today/GOAL*100));
    const remaining=Math.max(0,GOAL-today);
    const ring=el('div',{className:'study-ring',role:'img',
      'aria-label':`${mins(today)} of 60 minutes studied today, ${pct} percent`});
    ring.style.setProperty('--study-progress',`${pct}%`);
    ring.append(el('div',{className:'study-ring-inner'},
      el('strong',{textContent:duration(today)}),
      el('span',{textContent:'studied today'})));
    const dailyCard=el('section',{className:'study-daily-card'},
      el('div',{className:'study-daily-copy'},
        el('span',{className:'study-eyebrow',textContent:'DAILY GOAL'}),
        el('h2',{textContent:today>=GOAL?'Daily target reached':'Your daily progress'}),
        el('p',{textContent:today>=GOAL?'Excellent work. Keep your momentum going.':`${mins(remaining)} minutes left to reach your 60-minute target.`}),
        el('div',{className:'study-progress-meta'},
          el('strong',{textContent:`${pct}%`}),
          el('span',{textContent:'of 60 minutes'}))),
      ring);
    const stats=el('div',{className:'stats study-mini-stats'},
      el('div',{},el('b',{textContent:k.current+' days'}),'Current streak'),
      el('div',{},el('b',{textContent:k.longest+' days'}),'Longest streak'),
      el('div',{},el('b',{textContent:k.success}), 'Successful study days'),
      el('div',{},el('b',{textContent:(total(list.flatMap(s=>s.segments||[]))/36e5).toFixed(1)+' h'}),'Total study time'));
    const actions=el('div',{className:'row study-actions'},
      el('button',{textContent:'Start studying',onclick:()=>go('timer')}),
      el('button',{textContent:'Open syllabus',onclick:()=>go('syllabus')}));
    const progress=el('section',{className:'study-syllabus-summary'},
      el('div',{className:'study-section-heading'},
        el('h2',{textContent:'Syllabus progress'}),
        el('strong',{textContent:`${Math.floor(100*ticked/all.t)}%`})),
      el('p',{textContent:`${ticked} of ${all.t} subtopics completed`}),
      el('progress',{max:all.t,value:ticked}));
    const recent=el('section',{className:'study-recent'},
      el('h2',{textContent:'Recent sessions'}),
      list.length?lines(list.slice(0,5).map(s=>[s,s.ms||total(s.segments||[])])):
        el('p',{textContent:'No sessions yet. Press Start studying to begin.'}));
    $('#dash').replaceChildren(dailyCard,actions,makeWeeklyChart(days),makeHeatmap(days),stats,progress,recent);
  }

  async function cal(){
    const {days,byDate}=await read(),y=month.getFullYear(),m=month.getMonth();
    $('#month').textContent=month.toLocaleDateString('en-IN',{month:'long',year:'numeric'});
    const cells=['Mo','Tu','We','Th','Fr','Sa','Su'].map(d=>el('span',{textContent:d}));
    for(let i=(new Date(y,m,1).getDay()+6)%7;i;i--)cells.push(el('span'));
    for(let d=1;d<=new Date(y,m+1,0).getDate();d++){
      const key=dateKey(new Date(y,m,d)),ms=days[key]||0;
      const b=el('button',{className:'l'+(!ms?0:ms<GOAL?1:ms<2*GOAL?2:ms<4*GOAL?3:4),
        ariaPressed:String(key===picked),onclick:()=>{picked=key;cal();}},
        String(d),el('br'),ms?mins(ms)+'m':'');
      cells.push(b);
    }
    $('#grid').replaceChildren(...cells);
    const rows=byDate[picked]||[];
    $('#day').replaceChildren(
      el('h3',{textContent:`${picked}: ${mins(days[picked]||0)} min`}),
      rows.length?lines(rows.map(x=>[x.s,x.ms])):el('p',{textContent:'No sessions on this day.'}));
  }

  const draw=()=>(view==='home'?dash():view==='calendar'?cal():Promise.resolve())
    .catch(()=>$('#dash').textContent='Could not read your data. Reload the page.');

  function go(id){
    view=id;
    for(const v of ['home','syllabus','timer','calendar']){
      $('#'+v).hidden=v!==id;
      const b=$('#to'+v[0].toUpperCase()+v.slice(1));
      b.ariaPressed=String(v===id);
      b.onclick=()=>go(v);
    }
    draw();
  }
  const shift=n=>{month=new Date(month.getFullYear(),month.getMonth()+n,1);cal();};
  $('#prev').onclick=()=>shift(-1);
  $('#next').onclick=()=>shift(1);
  go('home');
  setInterval(draw,15000);
  document.addEventListener('visibilitychange',draw);
}
