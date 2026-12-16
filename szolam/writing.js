function writingTasks(){
 const tasks=new Map(words.map(row=>[row[0].toLowerCase(),row]))
 function add(de,hu,pr,parts,reason){
  const key=de.toLowerCase().replace(/[.!?]$/,'')
  if(!tasks.has(key))tasks.set(key,[de,hu,pr,reason,'✍️',parts])
 }
 if(lesson===0){
 const nouns=[
 ['der','Tisch','asztal','asztalt','tis'],['die','Tür','ajtó','ajtót','tűr'],
 ['das','Fenster','ablak','ablakot','fenszter'],['der','Hund','kutya','kutyát','hunt'],
 ['der','Mann','férfi','férfit','man'],['die','Frau','nő','nőt','frau'],
 ['das','Haus','ház','házat','hausz'],['der','Laptop','laptop','laptopot','leptop'],
 ['das','Tablet','táblagép','táblagépet','teblet']]
 for(const [article,noun,meaning,object,sound] of nouns){
 const hu=/^[aá]/.test(meaning)?'az':'a'
 const [one,newWord,the,oneObject,pron,newPron,thePron,objPron]={
 der:['ein','neuer','den','einen','ájn','nojer','dén','ájnen'],
 die:['eine','neue','die','eine','ájne','noje','dí','ájne'],
 das:['ein','neues','das','ein','ájn','nojesz','dasz','ájn']
 }[article]
 const reason=article==='der'?'Kit vagy mit látok? A der helyére den, az ein helyére einen kerül.':'A „kit?” vagy „mit?” kérdésnél ennél a szónál megmarad a névelő.'
 add(one+' '+noun,'egy '+meaning,pron+' '+sound,['egy',meaning],'A névelővel együtt tanuld meg: '+article+' '+noun+'.')
 if(!['Hund','Mann','Frau'].includes(noun))add(one+' '+newWord+' '+noun,'egy új '+meaning,pron+' '+newPron+' '+sound,['egy','új',meaning],'Az „új” vége a főnévhez igazodik: '+article+' '+noun+'.')
 add('Ich sehe '+the+' '+noun+'.','Látom '+hu+' '+object+'.','ih zée '+thePron+' '+sound,['én','látom',hu,object],reason)
 add('Ich sehe '+oneObject+' '+noun+'.','Látok egy '+object+'.','ih zée '+objPron+' '+sound,['én','látok','egy',object],reason)
 }
 }
 for(const r of rules){
 if(r[5].includes('/')||!r[5].includes(' '))continue
 if(lesson===0&&r[5]==='Den Hund beißt der Mann.')continue
 const parts=lesson===0?examples[rules.indexOf(r)].split('|'):r[8]
 if(!parts||parts.length!==r[5].split(' ').length)continue
 add(r[5],r[6],r[7],parts,r[4])
 }
 return [...tasks.values()]
}
function writtenParts(row){
 const sounds=row[2].replace('ő fíruntcvancih','ő fíruntcvancih').replace('manh mál','manh mál').split(' ')
 return '<div class="parts">'+row[0].split(' ').map((word,i)=>'<div><b>'+word+'</b><span>'+row[5][i]+'</span><em>'+sounds[i]+'</em></div>').join('')+'</div>'
}
