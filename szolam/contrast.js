const blanks={
 mein:['Az apám itt van.','___ Vater ist hier.','az apám','májn fáter'],
 meinen:['Látom az apámat.','Ich sehe ___ Vater.','az apámat','májnen fáter'],
 meine:['Az anyám itt van.','___ Mutter ist hier.','az anyám','májne muter'],
 dein:['Az apád itt van.','___ Vater ist hier.','az apád','dájn fáter'],
 der:['A kutya harap.','___ Hund beißt.'],
 den:['Látom a kutyát.','Ich sehe ___ Hund.'],
 die:['Az ajtó itt van.','___ Tür ist hier.'],
 das:['Az ablak itt van.','___ Fenster ist hier.'],
 ein:['Egy férfi jön.','___ Mann kommt.'],
 einen:['Látok egy férfit.','Ich sehe ___ Mann.'],
 eine:['Egy nő jön.','___ Frau kommt.'],
 einer:['Egy bárban dolgozom.','Ich arbeite in ___ Bar.'],
 einem:['Egy focimeccsre megyünk.','Wir gehen zu ___ Fußballspiel.'],
 neuer:['Egy új asztal','ein ___ Tisch'],
 neue:['Egy új ajtó','eine ___ Tür'],
 neues:['Egy új ablak','ein ___ Fenster']
}
const examplesByForm={
 mein:['Ki van itt?','mein Vater','az apám','májn fáter'],
 meinen:['Kit látok?','meinen Vater','az apámat','májnen fáter'],
 meine:['Ki van itt?','meine Mutter','az anyám','májne muter'],
 meinem:['Kinek segítek?','meinem Vater','az apámnak','májnem fáter'],
 meiner:['Kinek segítek?','meiner Mutter','az anyámnak','májner muter'],
 meines:['Kinek a háza?','das Haus meines Vaters','az apám háza','dasz hausz májnesz fátersz'],
 der:['Ki harap?','der Hund','a kutya','dér hunt'],
 den:['Kit látok?','den Hund','a kutyát','dén hunt'],
 die:['Mi van itt?','die Tür','az ajtó','dí tűr'],
 das:['Mi van itt?','das Fenster','az ablak','dasz fenszter'],
 dem:['Kinek segítek?','dem Mann','a férfinak','dém man'],
 des:['Kinek a háza?','das Haus des Mannes','a férfi háza','dasz hausz desz manesz'],
 ein:['Ki jön?','ein Mann','egy férfi','ájn man'],
 einen:['Kit látok?','einen Mann','egy férfit','ájnen man'],
 eine:['Ki jön?','eine Frau','egy nő','ájne frau'],
 einer:['Hol dolgozom?','in einer Bar','egy bárban','in ájner bár'],
 einem:['Hová megyünk?','zu einem Fußballspiel','egy focimeccsre','cú ájnem fúszbalspíl'],
 eines:['Kinek a háza?','das Haus eines Mannes','egy férfi háza','dasz ájn esz manesz'],
 neu:['Milyen az asztal?','Der Tisch ist neu.','Az asztal új.','dér tis iszt noj'],
 neuer:['Mi új?','ein neuer Tisch','egy új asztal','ájn nojer tis'],
 neue:['Mi új?','eine neue Tür','egy új ajtó','ájne noje tűr'],
 neues:['Mi új?','ein neues Fenster','egy új ablak','ájn nojesz fenszter'],
 neuen:['Mit látok?','einen neuen Tisch','egy új asztalt','ájnen nojen tis'],
 neuem:['Mivel?','mit neuem Mut','új bátorsággal','mit nojem mút']
}
const formGroups=['mein meinen meine meinem meiner meines','der den die das dem des','ein einen eine einer einem eines','neu neuer neue neues neuen neuem'].map(s=>s.split(' '))
const verbsForErrors=[...verbList,{forms:['haben','habe','hast','hat','habt']},{forms:['sein','bin','bist','ist','seid','sind']},{forms:['können','kann','kannst','kann','könnt']}]
function formHint(word,other,context){
 const group=formGroups.find(g=>g.includes(word)&&g.includes(other))
 if(group){
 const [q,de,hu,sound]=examplesByForm[word]
 return '<div class="case"><b>'+q+'</b><span>'+de.replace(word,'<mark>'+word+'</mark>')+'</span><span>'+hu+'</span><em>'+sound+'</em></div>'
 }
 const verb=verbsForErrors.find(v=>v.forms.includes(word)&&v.forms.includes(other))
 if(!verb)return ''
 const persons=['mi, ők, Ön, Önök','én','te','ő','ti','mi, ők, Ön, Önök']
 if(verb.forms[0]==='sein')persons[0]='lenni'
 if(verb.forms[0]!=='sein')persons[0]='szótári alak, mi, ők, Ön, Önök'
 const valid=persons.filter((_,i)=>verb.forms[i]===word)
 return '<div class="case"><b>'+valid.join(' vagy ')+'</b><mark>'+word+'</mark></div>'
}
function compareForms(given,target){
 const split=s=>s.toLowerCase().trim().replace(/[.,!?]/g,'').split(/\s+/)
 const wrong=split(given),right=split(target)
 if(wrong.length!==right.length)return ''
 let result=''
 for(let i=0;i<right.length;i++){
 const a=wrong[i],b=right[i]
 if(a===b)continue
 const left=formHint(a,b)
 let rightBox=formHint(b,a)
 if(left&&rightBox&&right.length>1&&formGroups.some(g=>g.includes(a)&&g.includes(b))){
 const safe=target.split(/\s+/).map((token,j)=>j===i?'<mark>'+token+'</mark>':token).join(' ')
 rightBox='<div class="case"><b>A feladatban</b>'+safe+'</div>'
 }
 if(!left||!rightBox)return ''
 let tip='Nézd meg, ki csinálja. A két szó ugyanazt a cselekvést jelenti, de más személyhez illik.'
 if(formGroups.some(g=>g.includes(a)&&g.includes(b)))tip='Figyeld meg a példákban a kiemelt szót és azt, ami utána áll.'
 if([a,b].sort().join(' ')==='mein meinen')tip='Ha apu van itt, magyarul azt mondod: az apám. Ha őt látod: az apáma<mark>t</mark>. A németben a Vater marad, és a mein végére kerül az <mark>en</mark>.'
 if(right.length===1&&[a,b].sort().join(' ')==='den der')tip='A kutya harap. A kutyá<mark>t</mark> látom. A Hund előtt a der ilyenkor den lesz.'
 result+='<section class="contrast"><h3>Mi a különbség?</h3><div class="pair"><div>Te ezt írtad'+left+'</div><div>Ide ez kell'+rightBox+'</div></div><p>'+tip+'</p></section>'
 }
 return result
}



