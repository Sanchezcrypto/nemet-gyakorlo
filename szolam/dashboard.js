const isPhrase=x=>/\s/.test(x[0].replace(/^(der|die|das) /i,'').trim())
let extraHistory=JSON.parse(localStorage['szolam-more']||'{}')
const unitNames=['','Német alapok','Jelen idő','Különleges igék',...Object.values(extra).map(t=>t.name)]
const acts=['Szókártyák','Mondatkártyák','Szavak írása','Mondatok írása','Mondatépítés','Beszédgyakorlás','Miért?','Nyelvtani szabályok','Vegyes gyakorlás','Lépésről lépésre']
let unit=Number(localStorage.deChapter)||Math.min(3,lesson+1),act,deck,current,backwards,score,maxCount,tokens,chosen
const buttonDE=(s,c,k='')=>'<button class="'+k+'" onclick="'+c+'">'+s+'</button>',meter=(v)=>'<div class="bar"><div style="width:'+v+'%"></div></div>',homeDE=()=>'<div class="row">'+buttonDE('Leckék és feladatok','hub()')+'<b>'+unit+'. '+unitNames[unit]+'</b></div>'
const shuffleDE=a=>a.map(v=>[Math.random(),v]).sort((a,b)=>a[0]-b[0]).map(t=>t[1])
function tasksDE(m,r=false){
if(m===8)return [0,1,2,3,4,5].flatMap(j=>tasksDE(j)).map(z=>({...z,old:false,k:'mix'+unit+z.k}))
let old=unit<4,base=old?m===6?rules:m===2||m===3?writingTasks():words:m===0||m===2?extra[unit].vocab:extra[unit].sentences
let prefix=old&&[0,1,2,3,6].includes(m)?m===6?'2-de':m>=2?'1-de':r?'0-hu':'0-de':'u'+unit+'-'+m+'-'+Number(r)+'-'
return base.filter(x=>!old||m===6||isPhrase(x)===![0,2].includes(m)).map(([d,h])=>({d,h,k:prefix+d,m,old:prefix[0]!=='u'}))}
function hub(t=0,u=unit,sub){
unit=u;localStorage.deChapter=u;category='';page=t
if(unit<4){lesson=sub??(u===3?Math.max(lesson,2):u-1);localStorage.selectedLesson=lesson;loadLesson()}
nav.innerHTML=['Gyakorlás','Szótár','Haladás','Tananyag'].map((s,i)=>buttonDE(s,'hub('+i+')',t===i?'active':'')).join('')
let left='<aside><h3>Leckeválasztó</h3>'+unitNames.map((s,i)=>i?buttonDE('<b class="num">'+i+'</b>'+s,'hub('+t+','+i+')',i===unit?'active':''):'').join('')+'</aside>'
let html='<div class="hero">'+unit+'. lecke · Német<h1>'+unitNames[unit]+'</h1></div>'
if(unit===3&&[0,2].includes(t))html+='<div class="tabs">'+titles.slice(2).map((s,i)=>buttonDE(s,'hub('+t+',3,'+(i+2)+')',lesson===i+2?'active':'')).join('')+'</div>'
if(t===0||t===2){
html+=(t===2?'<h3>Haladásom</h3><p>Ismétlés 1, 3, 7, 14, 30 és 60 nap múlva. A kártyák két iránya külön számít.</p>':'<h3>Válassz feladatot</h3>')+'<div class="grid">'+acts.map((s,i)=>{
if(i===9)return drill.tile();if(i===7)return buttonDE(icon(8)+s+'<p><small>Magyarázat és példák</small></p>','hub(3)','tile');let a=tasksDE(i);if(i<2)a.push(...tasksDE(i,true));if(!a.length)return ''
let stats=a.map(z=>(z.old?historyMap:extraHistory)[z.k]),c=stats.filter(z=>z?.level||z?.completed).length,v=Math.round(100*c/a.length),due=stats.filter(z=>z?.due<=Date.now()).length
return buttonDE(icon(i+1)+s+meter(v)+'<div class="row"><small>'+c+' / '+a.length+(due?' · '+due+' ismétlés':'')+'</small><small>'+v+'%</small></div>','launchDE('+i+')','tile')
}).join('')+'</div>'
}else if(t===3)html+='<div class="panel">'+buttonDE('Vissza a feladatokhoz','hub()')+(u<4?guide():'<h3>'+unitNames[u]+'</h3><p>'+extra[u].hint+'</p><p>'+extra[u].note+'</p>'+buttonDE('Gyakorlom a szabályt','launchDE(6)','primary')+'<h3>Példamondatok</h3>'+extra[u].sentences.map(([d,h,j])=>'<div class="entry">'+d.split(' ').map((w,i)=>i===j?'<b style="color:#5141bf">'+w+'</b>':w).join(' ')+'<br>'+h+'</div>').join(''))+'</div>'
else html+='<div class="panel"><input style="width:100%" placeholder="Keresés magyarul vagy németül" oninput="lookupDE(this.value)"><div id="entries"></div></div>'
app.innerHTML='<div class="layout">'+left+'<section>'+html+'</section></div>'
if(t===1)lookupDE('')
let a=app.querySelector('aside');a.scrollTop=a.querySelector('.active').offsetTop-a.offsetTop-70;scrollTo(0,0)}
function lookupDE(v){if(unit<4){showEntries(v);return}
document.querySelector('#entries').innerHTML=[...extra[unit].vocab,...extra[unit].sentences].filter(x=>x.join(' ').toLowerCase().includes(v.toLowerCase())).map(x=>'<div class="entry"><b>'+x[0]+'</b><br>'+x[1]+'</div>').join('')||'Nincs találat.'}
function launchDE(m,r=false,all=false){
if(m===7)return hub(3);page=0;act=m;backwards=r;scrollTo(0,0)
if(unit<4&&[0,1,2,3,6].includes(m)){loadLesson();mode=m===6?2:m<2?0:1;category=m===6?'':m%2?'phrase':'word';reverse=r;begin(all);return}
let pool=shuffleDE(tasksDE(m,r).map(z=>({...z,old:false,k:z.k})))
deck=pool.filter(z=>all||!(extraHistory[z.k]?.due>Date.now())).sort((a,b)=>(extraHistory[a.k]?.due||Infinity)-(extraHistory[b.k]?.due||Infinity)).slice(0,12)
score=0;maxCount=deck.length;nextDE()}
function nextDE(){
scrollTo(0,0);current=deck.shift()
let html=homeDE()+'<h3>'+acts[act]+'</h3>'+(act<2?['Németből magyarra','Magyarból németre'].map((s,i)=>buttonDE(s,'launchDE(act,'+!!i+')',backwards===!!i?'active':'')).join(''):'')
if(!current){app.innerHTML=html+'<article><h2>'+(score?'Kész a kör!':'Nincs esedékes feladat.')+'</h2>'+buttonDE('Következő kör','launchDE(act,backwards)','primary')+buttonDE('Szabad gyakorlás','launchDE(act,backwards,true)')+'</article>';return}
let {d,h,m}=current
html+=meter(score/maxCount*100)+'<small>'+score+' / '+maxCount+' kész</small><article><small>'+acts[m]+'</small><h2>'+((m<2&&!backwards)?d:h)+'</h2>'
if(m<2||m===5)html+='<p>'+(m===5||backwards?'Mondd ki németül!':'Mit jelent magyarul?')+'</p>'+buttonDE('Megfordítom','revealDE(null)','primary')
else{
if(m===2||m===3)html+='<form onsubmit="event.preventDefault();revealDE(this.elements[0].value)"><input aria-label="Német válasz" placeholder="Német válasz" style="width:100%" autocomplete="off" required><p>'+[...'äöüßÄÖÜ'].map(c=>'<button type="button" onclick="insertLetter(this)">'+c+'</button>').join('')+'</p><button class="primary">Ellenőrzés</button></form>'
if(m===4){tokens=shuffleDE(d.split(' '));chosen=[];html+='<p>Rakd sorrendbe a szavakat.</p><div id="order"></div>'+buttonDE('Ellenőrzés','revealDE(chosen.map(i=>tokens[i]).join(\' \'))','primary')}
if(m===6){let pool=extra[unit].sentences,v=d.split(' '),j=pool.find(z=>z[0]===d)[2],tail=v[j].match(/[.,?!]$/)?.[0]||'';current.missing=v[j].replace(/[.,?!]$/,'');v[j]='___'+tail;let opts=pool.map(([str,,i])=>str.split(' ')[i].replace(/[.,?!]$/,''));let options=shuffleDE([...new Set([current.missing,...shuffleDE(opts),...shuffleDE(pool.flatMap(z=>z[0].split(' '))).filter(s=>!/[.!?,]/.test(s))])].slice(0,3));current.options=options;html+='<h2>'+v.join(' ')+'</h2>'+options.map((s,i)=>buttonDE(s,'revealDE(current.options['+i+'])')).join('')}
html+='<p>'+buttonDE('Mutasd a megoldást',"revealDE('')")+'</p>'}
app.innerHTML=html+'</article>';if(m===4)orderDE()}
function orderDE(){document.querySelector('#order').innerHTML='<div style="min-height:70px;background:#f4f4fc;border-radius:12px;padding:8px">'+chosen.map((i,j)=>buttonDE(tokens[i],'chosen.splice('+j+',1);orderDE()')).join('')+'</div><p>'+tokens.map((s,i)=>chosen.includes(i)?'':buttonDE(s,'chosen.push('+i+');orderDE()')).join('')+'</p>'}
function revealDE(value){let {d,h,missing}=current,clean=s=>s.trim().replace(/\s+/g,' ').replace(/[.!?]$/,'');let ok=value!==null&&(clean(value)===clean(missing||d)||(!missing&&d.startsWith('Das ')&&clean(value)===clean(d.replace(/^Das /,'Dies '))))
document.querySelector('article').innerHTML=(value===null?'':ok?'<h3 class="ok">Helyes!</h3>':'<p class="bad">Ezt még gyakoroljuk.</p>'+(value?'A válaszod: '+escapeText(value):''))+'<h2>'+d+'</h2><h3>'+h+'</h3>'+(extra[unit]?'<p>'+extra[unit].hint+'</p><p>'+extra[unit].note+'</p>':'')+(value===null?buttonDE('Még gyakorlom','advanceDE(false)')+buttonDE('Tudtam','advanceDE(true)','primary'):buttonDE('Tovább','advanceDE('+ok+')','primary'))}
function saveDE(k,ok){let level=ok?Math.min(6,(extraHistory[k]?.level||0)+1):0;extraHistory[k]={level,completed:ok||extraHistory[k]?.completed,due:Date.now()+[0,1,3,7,14,30,60][level]*day};localStorage['szolam-more']=JSON.stringify(extraHistory)}
function advanceDE(ok){saveDE(current.k,ok);if(!ok&&!current.retry){current.retry=true;deck.splice(3,0,current)}else score++;nextDE()}


