const review=(()=>{
 const intervals=[0,1,3,7,14,30,60]
 let round=null, groups=[], origin, side, started
 const lastOf=h=>h.last??h.due-intervals[h.level]*day
 const weight=(h,time)=> (h.weight??Math.max(1,h.level))*2**(-Math.max(0,time-lastOf(h))/(7*day))
 function update(h,ok,skip=false){
  const time=Date.now(),level=ok?Math.min((h?.level||0)+1,6):0
  const base={level,completed:ok||Boolean(h?.completed||h?.level),due:time+intervals[level]*day}
  if(skip)return {...base,skippedAt:time,count:h?.count||0,last:h?lastOf(h):0,weight:h?(h.weight??Math.max(1,h.level)):0}
  return {...base,count:(h?.count||0)+1,last:time,weight:1+(h?weight(h,time):0)}
 }
 function catalog(){
  const oldUnit=unit,oldLesson=lesson,found=new Map(),time=Date.now()
  function add(row,h,uid){
   if(!h||!lastOf(h)||found.has(uid))return
   const age=Math.max(0,time-lastOf(h))
   found.set(uid,{...row,uid,u:unit,l:lesson,age,skipped:h.skippedAt||0,count:h.count||0,value:weight(h,time),stale:age>=14*day})
  }
  try{
   for(let i=0;i<titles.length+unitNames.length-4;i++){
    unit=i<titles.length?Math.min(3,i+1):4+i-titles.length
    if(unit<4){lesson=i;loadLesson()}
    for(const m of [0,1,2,3,4,5,6,8])for(const r of m<2?[false,true]:[false]){
     for(const z of tasksDE(m,r)){
      const h=(z.old?historyMap:extraHistory)[z.k]
      if(h)add({z,r,m,label:acts[z.m]+(z.m<2?(r?' · HU–DE':' · DE–HU'):'')+(m===8?' · vegyes':''),text:z.d},h,(z.old?key+'/':'')+z.k)
     }
    }
   }
   for(const t of drill.topics)for(const c of t.cases)for(let k=0;k<3;k++){
    const uid='drill_'+c.tag+'_'+k
    unit=t.u
    add({t,c,k,label:t.title+' · '+['Válassz','Írd be','Mondd ki'][k],text:c.sentence.replace('#',c.word)},extraHistory[uid],uid)
   }
  }finally{unit=oldUnit;lesson=oldLesson;loadLesson()}
  return [...found.values()]
 }
 function rank(list){
  list.sort((a,b)=>b.value-a.value||a.age-b.age||a.uid.localeCompare(b.uid))
  const top=list.filter(x=>!x.stale&&x.value>1).slice(0,Math.ceil(list.length/2))
  const strong=new Set(top)
  const rest=list.filter(x=>!strong.has(x)).sort((a,b)=>Number(b.stale)-Number(a.stale)||(a.stale?b.age-a.age:a.value-b.value)||b.age-a.age)
  return [top,rest]
 }
 const tile=()=>buttonDE('<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M3 11a9 9 0 1 1 2 7M3 4v7h7M12 7v5l4 2"/></svg>Okos ismétlés<div><small>Mind a 29 leckéből · Két csoport</small></div>','review.menu()','tile reviewTile')
 const pct=(n,total)=>total?(100*n/total).toLocaleString('hu-HU',{maximumFractionDigits:2})+'%':'–'
 function menu(finished=false){
  if(round){unit=origin.u;lesson=origin.l;loadLesson()}
  round=null
  origin={u:unit,l:lesson}
  const items=catalog(), total=items.reduce((s,x)=>s+x.count,0)
  groups=rank(items)
  const stale=groups[1].filter(x=>x.stale).length
  const moved=finished?groups[0].filter(x=>started.has(x.uid)).length:0
  const cards=groups.map((list,i)=>{
   const count=list.reduce((s,x)=>s+x.count,0)
   return '<section class="panel"><small>'+list.length+' feladat · '+pct(list.length,items.length)+'</small><h2>'+['Sokat gyakorolt','Ismétlésre vár'][i]+'</h2>'+meter(items.length?list.length/items.length*100:0)+'<p>'+(i?stale+' feladat legalább két hete nem került sorra.':'A közelmúltban legtöbbször gyakorolt feladatok.')+'</p>'+
    (list.length?buttonDE((i?'Ismétlek':'Gyakorlok')+' · '+Math.min(10,list.length)+' feladat','review.start('+i+')',i?'primary':''):'<small>'+(i?'Most nincs elmaradás.':'Ismétléssel ide kerülhetnek a feladataid.')+'</small>')+
    (list.length?'<details><summary>Feladatok és arányok</summary><p>'+count+' alkalom · részesedés '+pct(count,total)+'</p>'+list.map(x=>'<div class="entry"><small>'+x.u+'. lecke · '+escapeText(x.label)+'</small><div>'+escapeText(x.text)+'</div><small>'+(x.count?x.count+' alkalom · '+pct(x.count,total):'Korábbi mentés')+' · '+(x.age<day?'24 órán belül':Math.floor(x.age/day)+' napja')+'</small></div>').join('')+'</details>':'')+'</section>'
  }).join('')
  app.innerHTML=buttonDE('Leckék és feladatok','hub()')+'<h1>Okos ismétlés</h1>'+
   (finished?'<p class="ok" role="status">Kész a kör! '+(side===1?moved+' feladat került át a sokat gyakoroltak közé.':'Frissült a sorrend.')+'</p>':'')+
   (items.length?'<p>'+items.length+' már gyakorolt feladat az összes leckéből. A ritkán látottakat az „Ismétlésre vár” csoportban találod.</p><div class="grid reviewGrid">'+cards+'</div>':'<div class="panel">Gyakorolj először valamelyik leckében. Az itt megoldott feladatokból áll majd össze az ismétlés.</div>')+
   '<details class="panel"><summary>Hogyan változik a sorrend?</summary><p>Minden gyakorlás egy pontot ér. Egy hét elteltével a pont értéke a felére csökken. A legtöbb pontot gyűjtő feladatok közül legfeljebb a mezőny fele kerülhet az első csoportba, ehhez egy pontnál több kell. Két hét kihagyás után mindenképpen újra sorra kerül a feladat.</p><p>A kártyákon a feladatok arányát látod. A listában a százalék azt mutatja, az újonnan számolt gyakorlások mekkora része jutott az adott feladatra. A régi mentésekből az ismétlési szint és az utolsó gyakorlás ideje segít a besorolásban. A haladás ebben a böngészőben marad.</p></details>'
  scrollTo(0,0)
 }
 function start(i){
  side=i
  const list=groups[i].slice()
  if(!i)list.sort((a,b)=>b.age-a.age)
  // Give other tasks a turn after a pass without counting it as practice.
  const recent=x=>x.skipped>Date.now()-day?x.skipped:0
  list.sort((a,b)=>recent(a)-recent(b))
  round=list.slice(0,10)
  started=new Set(round.map(x=>x.uid))
  next()
 }
 function header(){
  return '<div class="row">'+buttonDE('Okos ismétlés','review.menu()')+'<b>'+unit+'. lecke · '+(started.size-round.length)+' / '+started.size+'</b></div>'+meter(100*(started.size-round.length-1)/started.size)
 }
 function next(){
  const x=round.shift()
  if(!x)return menu(true)
  unit=x.u;page=0;scrollTo(0,0)
  if(unit<4){lesson=x.l;loadLesson()}
  if(x.t)return drill.repeat(x.t,x.c,x.k)
  act=x.m;backwards=x.r
  if(x.z.old){
   mode=act===6?2:act<2?0:1;reverse=x.r;category=mode===2?'':act%2?'phrase':'word'
   queue=[practicePool().find(item=>id(item)===x.z.k)]
   done=0;limit=1;answer=null;draw()
  }else{
   deck=[{...x.z}];score=0;maxCount=1;nextDE()
  }
 }
 return {tile,menu,start,header,next,update,rank,catalog,get active(){return !!round},cancel(){round=null}}
})()
