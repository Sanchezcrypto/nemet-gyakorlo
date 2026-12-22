const app=document.querySelector('#app'),nav=document.querySelector('#nav')
let key='szolam-1', day=86400000
let historyMap=JSON.parse(localStorage.getItem(key)||'{}')
let page=0,mode=0,queue=[],done=0,limit=0,answer=null,reverse=false
let category='';const modes=['Kártyák','Írd le!','Miért?']
const id=item=>mode+'-'+(mode===0&&reverse?'hu':'de')+item[0]
function begin(all=false){
 const pool=practicePool()
 queue=pool.filter(x=>all||!(historyMap[id(x)]?.due>Date.now()))
 queue.sort((a,b)=>(historyMap[id(a)]?.due||Infinity)-(historyMap[id(b)]?.due||Infinity))
 if(all)queue.sort(()=>Math.random()-.5)
 if(mode!==1)queue=queue.slice(0,8)
 limit=queue.length
 done=0
 answer=null
 draw()
}
function recordResult(ok){
 const k=id(queue[0])
 const level=ok?Math.min((historyMap[k]?.level||0)+1,6):0
 historyMap[k]={level,completed:ok||Boolean(historyMap[k]?.completed||historyMap[k]?.level),due:Date.now()+[0,1,3,7,14,30,60][level]*day}
 try{localStorage.setItem(key,JSON.stringify(historyMap))}catch{document.querySelector('#save').textContent='A böngésző nem engedi a mentést.'}
}
function saveResult(ok){
 if(mode===0||answer===null)recordResult(ok)
 const item=queue.shift()
 if(!ok)queue.splice(Math.min(3,queue.length),0,item)
 else done++
 answer=null
 draw()
}
function check(v){
 const item=queue[0]
 const clean=x=>x.trim().toLowerCase().replace(/[.!?]/g,'').replace(/\s+/g,' ')
 answer=mode===1?acceptWriting(v,item):clean(v)===clean(item[1])

 recordResult(answer)
 draw(v)
}
function practicePool(){
 const all=mode===2?rules:mode===1?writingTasks():words; return category&&mode!==2?all.filter(x=>isPhrase(x)===(category==='phrase')):all
}
function resetProgress(){
 for(let n=1;n<=titles.length;n++)localStorage.removeItem("szolam-"+n)
 historyMap={}
 localStorage.removeItem('szolam-more');extraHistory={};
 document.querySelector("#reset").close()
 document.querySelector("#save").textContent="Az összes eredményt töröltem. Újrakezdheted a gyakorlást."
 hub()
}
window.addEventListener("storage",event=>{
 if(event.key===key){
 historyMap=JSON.parse(localStorage.getItem(key)||"{}")
 begin()
 }
})
function draw(submitted=null){
 nav.innerHTML=['Gyakorlás','Szótár','Haladás','Tananyag'].map((name,i)=>`<button class="${i===page?'active':''}" onclick="hub(${i})">${name}</button>`).join('')
 if(page===3){app.innerHTML=guide();return}
 if(page===1){glossary();return}
 let head='<button onclick="hub()">Leckék és feladatok</button>'
 if(page===2){
 let items=Object.values(historyMap)
 app.innerHTML=head+`<h1>Haladásom</h1><article><h2>${items.length}</h2>kipróbált feladat vagy kártyairány<p>${items.filter(x=>x.level>=3).length} már háromszor egymás után sikerült.</p>${['Németből magyarra','Magyarból németre','Írás','Nyelvtan'].map((name,i)=>{
 const prefix=['0-de','0-hu','1-de','2-de'][i]
 let keys=Object.keys(historyMap).filter(k=>k.startsWith(prefix))
 return `<p class="row"><b>${name}</b>${keys.filter(k=>historyMap[k].due<=Date.now()).length} ismétlendő<button onclick="page=0;mode=${[0,0,1,2][i]};reverse=${i===1};begin()">Gyakorlás</button></p>`
 }).join('')}</article><h3>Mikor ismételj?</h3>Ha elakadsz, ugyanabban a körben újra próbálhatod. Siker után 1, 3, 7, 14, 30, majd 60 nap múlva tér vissza a feladat. Az új kártyák előtt az esedékeseket kapod.<details><summary>Miért így gyakorlunk?</summary><p>Először próbáld felidézni a választ. Ha tévedsz, nézd meg a javítást, majd próbáld újra. A szabályt mondd el saját szavaiddal is. Az időközök gyakorlati beállítások.</p><a href="https://doi.org/10.1111/lang.12479">Időben elosztott nyelvtanulás</a> · <a href="https://doi.org/10.1007/s10648-018-9434-x">Önálló magyarázat</a></details>`
 return
 }
 let html=head+'<h1>'+titles[lesson].replace(/^\S+ /,'')+'</h1><div class="row"><div class="tabs">'+modes.map((n,i)=>`<button class="${mode===i?'active':''}" onclick="category='';mode=${i};begin()">${n}</button>`).join('')+'</div>'+(mode===0?`<select aria-label="Kártyák iránya" onchange="reverse=this.selectedIndex===1;begin()"><option>Németből magyarra</option><option ${reverse?'selected':''}>Magyarból németre</option></select>`:'')+'</div>'
 if(mode===1){
 const total=practicePool().length
 html+=`<p class="hint">Összesen ${total} írásfeladat. Először az új és ismétlendő feladatokat kapod. Bármikor megállhatsz, a kész válaszokat megjegyzem.</p>`
 }
 const pool=practicePool()
 const completed=pool.filter(x=>historyMap[id(x)]?.completed||historyMap[id(x)]?.level).length
 html+=`<p class="row"><b>Már sikerült</b><span>${completed} / ${pool.length}</span></p>`
 if(!queue.length){
 app.innerHTML=html+`<article><h2>${limit?'Kész a kör!':'Most nincs esedékes feladat.'}</h2><p>${limit?done+' sikeres válasz.':''}</p><div class="actions"><button class="primary" onclick="begin()">Esedékes és új feladatok</button><button onclick="begin(true)">${mode===1?"Az összes írásfeladat újra":"Vegyes gyakorlás"}</button></div></article>`
 return
 }
 const x=queue[0], grammar=mode===2, hidden=mode===1||(!mode&&reverse)
 const [de,hu,pron]=grammar?x.slice(5):x
 html+=`<div class="row"><small>${mode===0?'Szókártyák':mode===1?'Helyesírás':'Nyelvtan'}</small><small>${done} / ${limit} kész</small></div><div class="bar"><div style="width:${100*done/limit}%"></div></div><article aria-live="polite">`
 if(mode===1&&done>0&&done%8===0&&answer===null)html+=`<p class="hint">Már ${done} feladat sikerült. Folytathatod itt, vagy tarthatsz egy kis szünetet.</p>`
 const blank=mode===1?blanks[de]:null
 if(!blank)html+=picture(de,hu,answer!==null)
 if(mode===1&&subjectInfo(x)?.hans&&!writingPrompt(x).includes("férfi"))html+="<p>Hansról beszélsz. Ő férfi.</p>"
 html+=`<h2 style="${grammar?'font-size:30px':''}">${blank?blank[0]:grammar?x[0]:mode===1?writingPrompt(x):hidden?personPrompt(x,hu):de}</h2>`
 if(answer===null){
 if(!mode)html+=`<p class="hint">${reverse?'Mondd ki németül, a névelővel együtt.':'Mit jelent magyarul? Mondd ki, mielőtt megnézed.'}</p><div class="actions"><button class="primary" onclick="answer=true;draw()">Megfordítom</button></div>`
 if(mode===1){
 if(blank)html+=`<h3>${blank[1]}</h3>`
 const instruction=blank?"Csak a hiányzó német szót írd be.":x[5]?"Írd be németül a teljes kifejezést vagy mondatot.":/^(der|die|das) /.test(de)
   ? 'Írd be németül mindkét szót. Az „a” vagy „az” német megfelelőjét is írd elé.'
   : 'Írd be a fenti szöveget németül.'
 html+=`<form onsubmit="event.preventDefault();check(this.elements[0].value)">
 <label for="translation">${instruction}</label>
 <div class="actions"><input id="translation" autocomplete="off" placeholder="Német válasz" required>
 <button class="primary">Ellenőrzés</button></div>
 <details><summary>Német betűk beírása</summary>
 <p>Ha egy betű hiányzik a billentyűzetedről, koppints rá itt. A kurzor helyére kerül.</p>
 <div class="actions">${['ä','ö','ü','ß'].map(letter=>`<button type="button" onclick="insertLetter(this)">${letter}</button>`).join('')}</div>
 <p>Az ä, ö és ü kétpontos magánhangzók. A ß neve eszcett, magyarul „sz” hangot jelöl.</p>
 </details></form>`
 }
 if(grammar)html+='<p>Mondd el magadnak, miért ezt választod.</p><div class="actions">'+[1,2,3].sort(()=>Math.random()-.5).map(i=>`<button onclick="check(queue[0][${i}])">${x[i]}</button>`).join('')+'</div>'
 if(mode)html+='<p><button onclick="const typed=document.getElementById(&quot;translation&quot;)?.value;if(typed?.trim()){check(typed)}else{answer=false;recordResult(false);draw(null)}">Mutasd a megoldást</button></p>'
 }else{
 const submittedText=mode===1&&submitted!==null&&answer===false
 const correction=submittedText?`<div class="typed"><b>Te ezt írtad</b><div>${escapeText(submitted)}</div><b>Helyes válasz</b><div>${escapeText(de)}</div></div>`:""
 const personBox=mode===1?(personFeedback(x,submitted)||(answer?"":pronounComparison(submitted||"",x))):""
 const comparisonBox=mode&&answer===false&&submitted!==null?comparison(submitted,x,grammar):""
 html+=`<div class="feedback">${mode?answer?'Helyes!':'Ezt még gyakoroljuk.':''}${correction}${mode===1?writingHelp(x,submitted,answer):""}${personBox}${comparisonBox}${personBox&&subjectInfo(x)?"<h3>Az egyik példa szavanként</h3>":submittedText&&!blank?"":`<h3>${blank?blank[1].replace("___",de):de}</h3>`}${blank?blank[0]:hu}${mode===1&&x[5]?writtenParts(x):(lesson||(!grammar&&firstWords.indexOf(x)>=translations.length))?extraParts(x,grammar):breakdown(x,grammar)}${why.panel(de,hu)}</div><div class="actions">${mode?`<button class="primary" onclick="saveResult(answer)">Tovább</button>`:'<button onclick="saveResult(false)">Még gyakorlom</button><button class="primary" onclick="saveResult(true)">Tudtam</button>'}</div>`
 }
 app.innerHTML=html+'</article>'
}
function insertLetter(button){
 const input=button.form.elements[0]
 input.setRangeText(button.textContent,input.selectionStart,input.selectionEnd,'end')
 input.focus()
}
function filterWords(value){
 document.querySelector('tbody').innerHTML=words.filter(x=>x.slice(0,3).join(' ').toLowerCase().includes(value.toLowerCase())).map(x=>'<tr>'+x.slice(0,3).map(v=>'<td>'+v+'</td>').join('')+'</tr>').join('')
}
document.querySelector('#save').textContent='A haladásod ebben a böngészőben mentődik.'
loadLesson()
















