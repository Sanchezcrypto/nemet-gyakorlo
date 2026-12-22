const subjects=['ich','du','er','sie','es','wir','ihr']
const examplesOfPeople={
 ich:['Ich habe Zeit.','Nekem van időm.','ih hábe cájt'],
 du:['Du hast Zeit.','Neked van időd.','dú haszt cájt'],
 er:['Er hat Zeit.','Neki van ideje. (férfi)','ér hat cájt'],
 sie:['Sie hat Zeit.','Neki van ideje. (nő)','zí hat cájt'],
 es:['Das Kind spielt. Es hat Zeit.','A gyerek játszik. Van ideje.','dasz kint spílt. esz hat cájt'],
 wir:['Wir haben Zeit.','Nekünk van időnk.','vír háben cájt'],
 ihr:['Ihr habt Zeit.','Nektek van időtök.','ír hápt cájt'],
 they:['Sie haben Zeit.','Nekik van idejük.','zí háben cájt'],
 formal:['Haben Sie Zeit?','Van ideje? / Van idejük? (magázva)','háben zí cájt']
}
function subjectInfo(row){
 const [de,hu]=row
 const tokens=norm(de).split(' ')
 const index=tokens.findIndex(t=>t==='er'||t==='sie')
 if(index<0||tokens.length<2)return null
 const word=tokens[index]
 const verb=tokens[index===0?1:index-1]
 if(word==='sie'&&!['liest','nimmt','geht','spielt','hat','trägt'].includes(verb))return null
 const hans=lesson===4
 return {index,word,hans}
}
function personPrompt(row,text){
 const info=subjectInfo(row)
 if(!info||/Pia|Hans|lány|férfi/.test(text))return text
 const label=info.word==='er'?'férfi':'nő'
 return /^ő /i.test(text)?text.replace(/^ő /i,m=>m.trim()+' ('+label+') '):text+' ('+label+')'
}
function peopleExample(key){
 const [de,hu,pr]=examplesOfPeople[key]
 return '<div class="case"><strong>'+de+'</strong><span>'+hu+'</span><em>'+pr+'</em></div>'
}
function personFeedback(row,value){
 const info=subjectInfo(row)
 const target=norm(row[0]),typed=norm(value||'')
 const input=typed.split(' '),expected=target.split(' ')
 if(!info){
 if(row[0]==='Sie'&&value==='sie')return '<p>Ha magázol valakit, nagy S kell. A kisbetűs sie jelentése ő (nő) vagy ők.</p>'+peopleExample('formal')+peopleExample('sie')+peopleExample('they')
 if(!subjects.includes(target)||!subjects.includes(typed)||typed===target)return ''
 const correct=row[0]==='Sie'?'formal':target
 return '<section class="contrast"><h3>Kiről beszélsz?</h3><div class="pair"><div>A te szavad'+peopleExample(typed)+'</div><div>Ide ez kell'+peopleExample(correct)+'</div></div></section>'
 }
 const {index,hans,word}=info
 const chosen=input[index]
 const parallel=subject=>{
 const sentence=row[0].split(' ')
 sentence[index]=index===0?subject==='er'?'Er':'Sie':subject
 const sound=row[2].split(' ')
 sound[index]=subject==='er'?'ér':'zí'
 if(target==='er hat')return peopleExample(subject)
 if(target==='er heißt hans weber'||target==='er heißt')return subject==='er'?'<div class="case">Er heißt Hans.<br>Hans a neve.<br>ér hájszt hansz</div>':'<div class="case">Sie heißt Pia.<br>Pia a neve.<br>zí hájszt pía</div>'
 if(target==='sie nimmt')return '<div class="case">'+(subject==='er'?'Er':'Sie')+' nimmt die U-Bahn.<br>Metróval megy.<br>'+(subject==='er'?'ér':'zí')+' nimt dí úbán</div>'
 const translation=row[1].replace(/ *\(egy lány vagy nő\)/,'').replace('Pia ','Ő ')
 return '<div class="case"><strong>'+sentence.join(' ')+'</strong><span>'+translation+'</span><em>'+sound.join(' ')+'</em></div>'
 }
 const note=hans?'Most Hansról mesélsz. Ő férfi, ezért itt er kell.':word==='er'?'Itt férfiról van szó, ezért er kell.':'Itt nőről van szó, ezért sie kell.'
 const extra=chosen==='es'&&target!=='er geht'?'<p>Ha a gyerekről már tudjuk, hogy róla van szó, az es is jó lehet.</p>'+peopleExample('es'):''
 const plural=target==='er geht'?'<p>Egy embernél az ige <b>geht</b>. Nőre is így mondjuk: <b>sie geht</b>. A <b>sie gehen</b> jelentése „ők mennek”.</p><p>Ha előtte a <b>das Kind</b> (a gyerek) szerepelt, akkor <b>es geht</b> is lehet. A Kind németül semlegesnemű.</p>':target==='er hat'?'<p>És ha többen vannak? A sie ilyenkor azt jelenti, hogy ők. A hat helyére haben kerül.</p>'+peopleExample('they'):''
 const other=subjects.includes(chosen)&&!['er','sie','es'].includes(chosen)?'<p>Ha ezt a személyt választod, az ige is változhat.</p>'+peopleExample(chosen):''
 return '<section class="contrast"><h3>Kiről van szó?</h3><p>'+note+'</p><div class="pair"><div>Férfi · <mark>er</mark>'+parallel('er')+'</div><div>Nő · <mark>sie</mark>'+parallel('sie')+'</div></div>'+plural+extra+other+'</section>'
}
function pronounComparison(value,row){
 const actual=norm(value).split(' '),wanted=norm(row[0]).split(' ')
 const changed=wanted.findIndex((v,i)=>subjects.includes(v)&&subjects.includes(actual[i])&&v!==actual[i])
 if(changed<0||actual.length!==wanted.length)return ''
 if(subjectInfo(row)||wanted.length===1)return ''
 const first=actual[changed],second=wanted[changed]
 const example=key=>peopleExample(key==='sie'&&actual.includes('haben')?'they':key)
 return '<section class="contrast"><h3>Ki csinálja?</h3><p>A kérdésben ezt keresed: '+escapeText(row[1])+'. Figyeld meg a két személyt ugyanabban a példában.</p><div class="pair"><div>A te szavad'+example(first)+'</div><div>A feladatban'+example(second)+'</div></div></section>'
}


