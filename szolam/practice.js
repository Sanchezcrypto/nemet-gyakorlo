const drill=(()=>{
const topics=practiceData.map(([u,title,rule,a,b,...lines],id)=>{
const opts=[a.split('~'),b.split('~')]
const cases=lines.map((l,i)=>{const [sentence,hu]=l.split('='),side=i%2;return {sentence,hu,side,word:opts[side][0],tag:id+'_'+i}})
return {u:+u,title,rule,opts,cases,id}})
const labels=['Válassz','Írd be','Mondd ki']
let skipped=false,roundSize,topic,step,waiting,now,tally,errors,checked=false
const stored=(c,k)=>extraHistory['drill_'+c.tag+'_'+k]
const done=(c,k)=>Boolean(stored(c,k)?.completed||stored(c,k)?.level)
const pool=()=>topics.filter(t=>t.u===unit)
const count=arr=>{const list=arr.flatMap(t=>t.cases),n=list.reduce((s,c)=>s+labels.filter((_,k)=>done(c,k)).length,0);return [n,list.length*3]}
const btn=buttonDE
const show=(text,word)=>text.replace('#','<mark>'+word+'</mark>')
const panel=(t,side)=>{const c=t.cases[side];return '<div class="dexample"><div lang="de">'+show(c.sentence,c.word)+'</div><div>'+c.hu+'</div><small>'+t.opts[side][1]+'</small></div>'}
function tile(){const [n,total]=count(pool());return btn('<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M3 19h6v-5h6V9h6V4M3 8l3 3 6-7"/></svg>Lépésről lépésre'+meter(100*n/total)+'<div class="row"><small>'+pool().length+' téma · '+n+' / '+total+'</small><small>'+Math.round(100*n/total)+'%</small></div>','drill.menu()','tile')}
function menu(selected=-1){
page=0;nav.querySelectorAll('button').forEach((b,i)=>b.classList.toggle('active',i===0))
const list=pool(),[n,total]=count(list)
let open=selected<0?(list.find(t=>count([t])[0]<count([t])[1])||list[0]).id:selected
app.innerHTML='<div class="drill">'+homeDE()+'<h1>Lépésről lépésre</h1><b>Összesen '+n+' / '+total+' sikerült</b><p>Válassz egy kérdést. Nézd meg a két példát, majd próbáld ki segítség nélkül.</p>'+list.map(t=>{
const [c,all]=count([t]);const mistakes=labels.map((_,k)=>t.cases.filter(z=>stored(z,k)?.level===0).length)
return '<details class="dtopic" name="drill" '+(t.id===open?'open':'')+'><summary>'+t.title+' <small>'+c+' / '+all+'</small></summary><p>'+t.rule+'</p>'+mistakes.map((v,k)=>v?btn(labels[k]+' · '+v+' hibás válasz újra','drill.start('+t.id+','+k+',true)','active'):'').join('')+'<div class="examples">'+panel(t,0)+panel(t,1)+'</div><div class="dsteps">'+labels.map((v,k)=>{let complete=t.cases.filter(c=>done(c,k)).length;return btn(v+' · '+complete+'/'+t.cases.length,'drill.start('+t.id+','+k+')',k===0?'primary':'')}).join('')+'</div></details>'}).join('')+'</div>'
scrollTo(0,0);if(selected>=0)app.querySelector('details[open]').scrollIntoView({block:'nearest'})}
function start(i,k,miss=false){topic=topics[i];step=k;waiting=shuffleDE(topic.cases).sort((a,b)=>Number(done(a,k))-Number(done(b,k)));if(miss)waiting=waiting.filter(c=>stored(c,k)?.level===0);errors=[];roundSize=waiting.length;tally=0;next()}
function next(){
checked=false;now=waiting.shift();scrollTo(0,0)
const header=review.active?'<div class="drill">'+review.header()+'<h3>'+topic.title+'</h3>':'<div class="drill"><div class="row">'+btn('Témák','drill.menu('+topic.id+')')+'<small>'+unit+'. lecke · '+labels[step]+'</small></div><h1>'+topic.title+'</h1>'
if(!now){
const other=pool().find(t=>t.id>topic.id)
app.innerHTML=header+'<article><h2>'+tally+' / '+roundSize+' sikerült</h2>'+(errors.length?'<p>A nehéz mondatokat külön is újrapróbálhatod.</p>'+btn('Csak a hibákat','drill.retry()','primary'):roundSize<topic.cases.length?btn('Vissza a témákhoz','drill.menu('+topic.id+')','primary'):step<2?btn('Következő lépés · '+labels[step+1],'drill.start('+topic.id+','+(step+1)+')','primary'):other?btn('Következő téma','drill.menu('+other.id+')','primary'):btn('Leckék és feladatok','hub()','primary'))+btn('Még egyszer','drill.start('+topic.id+','+step+')')+'</article></div>';return}
let action=step===0?shuffleDE([0,1]).map(i=>btn(topic.opts[i][0],'drill.check('+i+')')).join(''):step===1?'<form onsubmit="event.preventDefault();drill.check(this.elements[0].value)"><input aria-label="Hiányzó rész" required autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="Hiányzó rész"><div>'+[...'äöüßÄÖÜ'].map(c=>'<button type="button" onclick="insertLetter(this)">'+c+'</button>').join('')+'</div><button class="primary">Ellenőrzés</button></form>':btn('Mutasd a mondatot','drill.check(null)','primary')
app.innerHTML=header+meter(100*(tally+errors.length)/roundSize)+'<article><small>'+(tally+errors.length+1)+' / '+roundSize+' · '+['Melyik illik a mondatba?','Írd be a hiányzó részt.','Mondd ki németül a teljes mondatot.'][step]+'</small><h2>'+now.hu+'</h2>'+(step===2?'':'<div class="dprompt" lang="de">'+show(now.sentence,'_____')+'</div>')+'<div id="danswer" aria-live="polite">'+action+'<details><summary>Segítség</summary><p>'+topic.rule+'</p>'+topic.opts.map(o=>'<p><b>'+o[0]+'</b> · '+o[1]+'</p>').join('')+'</details>'+(step===1?btn('Nem tudom','drill.check(\'\')'):'')+'</div></article></div>'}
function check(v){
if(checked)return;checked=true
const a=now.side,b=1-a,raw=typeof v==='number'?topic.opts[v][0]:v,ok=raw!==null&&raw.trim().replace(/\s+/g,' ').normalize()===now.word.normalize(),other=topic.cases[topic.cases.indexOf(now)^1]
skipped=step===1&&!ok&&shortAttempt(raw)
if(!ok&&raw){
 rememberMistake(step===1?"writing":"choice",topic.title,now.sentence+" · "+now.hu,now.word,raw)
}
document.querySelector('#danswer').innerHTML=(step===2?'':ok?'<h3 class="ok">Helyes!</h3>':'<h3 class="bad">'+(raw?'A válaszod: '+escapeText(raw):'Nézd meg a mintát!')+'</h3>')+'<div class="dcorrect"><div lang="de">'+show(now.sentence,now.word)+'</div>'+genderGuide(now.sentence.replace('#',now.word))+topic.opts[a][1]+'</div>'+(step!==2&&!ok?'<div class="dother"><b>Mikor jó a másik alak?</b><div lang="de">'+show(other.sentence,other.word)+'</div>'+genderGuide(other.sentence.replace('#',other.word))+other.hu+'<br><small>'+topic.opts[b][1]+'</small></div>':'')
showAdvance(step===2?null:'drill.grade('+ok+')','drill.grade')}
function grade(ok){if(!checked)return;saveDE('drill_'+now.tag+'_'+step,ok,skipped);if(review.active)return review.next();if(ok)tally++;else errors.push(now);next()}
function retry(){waiting=shuffleDE(errors);roundSize=waiting.length;tally=0;errors=[];next()}
function repeat(t,c,k){topic=t;step=k;waiting=[c];errors=[];roundSize=1;tally=0;next()}
return {tile,menu,start,check,grade,retry,topics,repeat,stats:()=>count(pool())}
})()
hub()


