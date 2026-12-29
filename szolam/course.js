const descriptions=[
 'Nézd meg a szót, idézd fel a párját, majd fordítsd meg a kártyát.',
 'Fordítsd le fejben a mondatot, majd ellenőrizd a kártyán.',
 'Írd be németül a magyar szó megfelelőjét. Főnévnél figyelj a névelőre.',
 'Fordítsd le a kifejezést vagy a mondatot németre.',
 'Koppints a szavakra a helyes sorrendben.',
 null,
 'Válaszd ki a helyes alakot, majd olvasd el a magyarázatot.',
 'Olvasd el a szabályokat és a példamondatokat.',
 'Kártyák, írás és mondatépítés egy körben.',
 'Nézd meg a két példát, majd válaszd ki vagy írd be a hiányzó részt.',
 'Gyakorold tovább a lecke nyelvtanát új mondatpárokkal.'
]
const directions=['Németből magyarra','Magyarból németre']
const sectionsDE=[
 ['Írd le!',[2,3]],['Kártyák',[0,1]],['Nyelvtan',[7,9,10,6]],['Mondatalkotás',[4]],['Összefoglalás',[8]]
]
function progressDE(m,r=false){
 const tasks=tasksDE(m,r),result=tasks.map(z=>(z.old?historyMap:extraHistory)[z.k])
 return {total:tasks.length,n:result.filter(x=>x?.completed||x?.level).length,due:result.filter(x=>x?.due<=Date.now()).length}
}
function progressLine({n,total,due},label=''){
 const pct=Math.round(100*n/total)
 return '<span class="progressLine"><span>'+label+n+' / '+total+' sikerült</span><span>'+pct+'%</span></span>'+meter(pct)+(due?'<small class="due">'+due+' most ismételhető</small>':'')
}
function lessonTitle(){return unit===3?titles[lesson]:unit+'. lecke · '+unitNames[unit]}
function resumeKey(){return 'szolam-last-'+unit+'-'+(unit===3?lesson:0)}
function courseDE(statsOnly){
 const stats=acts.map((_,m)=>m===7||m>=9?null:progressDE(m))
 const [n,total]=drill.stats()
 stats[9]={n,total}
 const [plus,all]=drill.stats(true)
 stats[10]={n:plus,total:all}
 const card=(m)=>{
  if(m===7&&statsOnly||m!==7&&!stats[m].total)return ''
  const head='<span class="taskIcon">'+(m===9?icon(0):m===10?icon(2):icon(m+1))+'</span><span class="taskCopy"><b>'+acts[m]+'</b>'+(!statsOnly?'<small>'+descriptions[m]+'</small>':'')+'</span>'
  const command=m===7?'hub(3)':m===9?'drill.menu()':m===10?'drill.menu(-1,true)':'launchDE('+m+')'
  if(m<2)return '<div class="taskItem">'+head+'<div class="directionList">'+directions.map((d,i)=>buttonDE('<b>'+d+'</b>'+progressLine(i?progressDE(m,true):stats[m]),'launchDE('+m+','+!!i+')')).join('')+'</div></div>'
  return buttonDE(head+'<span class="taskStat">'+(m===7?'Tananyag':progressLine(stats[m]))+'</span>',command,'taskItem')
 }
 const blocks=sectionsDE.map(([title,ids])=>{
  const rows=ids.map(card).join('')
  return rows?'<section class="taskGroup"><h2>'+title+'</h2><div>'+rows+'</div></section>':''
 }).join('')
 let lead=''
 if(statsOnly)lead='<h2>Haladásom ebben a leckében</h2><p>A „sikerült” azt jelenti, hogy legalább egyszer helyesen válaszoltál. Egy ilyen feladat később újra esedékes lehet. A kártyák két irányát és a vegyes gyakorlást külön számoljuk.</p>'
 else{
  const [last,dir]=(localStorage[resumeKey()]||'').split(',')
  const recent=last===''||last==='5'?null:Number(last)
  const pending=s=>s?.total&&(s.n<s.total||s.due)
  const resume=recent!==null&&pending(progressDE(recent,dir==='true'))
  const m=resume?recent:[2,3,6,4,0,1,8].find(j=>pending(stats[j]))
  const r=resume&&dir==='true',s=m===undefined?null:r?progressDE(m,true):stats[m]
  lead='<div class="nextTask"><div><small>'+(resume?'Itt tartottál':s?'Javasolt feladat':'Ismétlés')+'</small><h2>'+(s?acts[m]+(m<2?' · '+directions[+r]:''):'Okos ismétlés')+'</h2><span>'+(s?s.n+' / '+s.total+' sikerült'+(s.due?' · '+s.due+' most ismételhető':''):'A lecke korábbi feladatai.')+'</span></div>'+buttonDE(s?.n||resume?'Folytatom':'Kezdem',s?'launchDE('+m+','+r+')':'review.menu()','primary')+'</div>'
 }
 return lead+blocks+'<section class="taskGroup"><h2>Ismétlés ebből a leckéből</h2>'+review.tile()+'</section>'
}
function activityDE(m,r,finished,size){
 if(review.active)return review.header()+'<h3>'+acts[m]+'</h3>'
 const stats=progressDE(m,r)
 let html='<div class="row taskBack">'+buttonDE('Vissza a feladatokhoz','hub()')+'<small>'+lessonTitle()+'</small></div><h1>'+acts[m]+'</h1>'
 if(m<2)html+='<div class="tabs">'+directions.map((d,i)=>buttonDE(d,'launchDE('+m+','+!!i+')',!!i===r?'active':'')).join('')+'</div>'
 html+='<div class="taskProgress"><div><small>'+ (m<2?'Ebben az irányban':'Ebben a feladattípusban')+'</small><b>'+stats.n+' / '+stats.total+' sikerült</b>'+meter(100*stats.n/stats.total)+'</div>'
 if(size)html+='<div><small>Aktuális kör</small><b>'+finished+' / '+size+' kész</b>'+meter(100*finished/size)+'</div>'
 html+='</div>'
 if(m<2)html+='<div class="quickWrite">'+buttonDE('Írd le! · '+acts[m+2],'launchDE('+(m+2)+')')+'</div>'
 return html
}
function endDE(m,r,finished){
 const s=progressDE(m,r),more=s.n<s.total||s.due
 return '<article><h2>'+(finished?'Kész a kör!':'Most nincs esedékes feladat.')+'</h2><div class="actions">'+(more?buttonDE('Következő kör','launchDE('+m+','+r+')','primary'):'')+buttonDE('Szabad gyakorlás','launchDE('+m+','+r+',true)')+buttonDE('Vissza a feladatokhoz','hub()')+'</div></article>'
}
