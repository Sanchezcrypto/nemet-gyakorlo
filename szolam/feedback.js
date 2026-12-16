const norm=s=>s.toLowerCase().replace(/[.,!?]/g,'').trim().replace(/\s+/g,' ')
const escapeText=s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')
const demo=new Map()
function register(key,de,hu,pr,why=''){
 demo.set(norm(key),{de,hu,pr,why})
}
const peopleDE=['Wir','Ich','Du','Er','Ihr']
const peopleHU=['Mi','Én','Te','Ő','Ti']
const peoplePR=['vír','ih','dú','ér','ír']
const verbExamples=`kommen kom jövünk jövök jössz jön jöttök
wohnen vón lakunk lakom laksz lakik laktok
lernen lern tanulunk tanulok tanulsz tanul tanultok
arbeiten árbájt dolgozunk dolgozom dolgozol dolgozik dolgoztok
trinken trink iszunk iszom iszol iszik isztok
essen esz/isz eszünk eszem eszel eszik esztek
tanzen tanc táncolunk táncolok táncolsz táncol táncoltok
fahren fár/fér utazunk utazom utazol utazik utaztok
gehen gé megyünk megyek mész megy mentek
sprechen spreh/sprih beszélünk beszélek beszélsz beszél beszéltek
schwimmen svim úszunk úszom úszol úszik úsztok
schlafen sláf/sléf alszunk alszom alszol alszik alszotok
reisen rájz utazunk utazom utazol utazik utaztok
schreiben srájb írunk írok írsz ír írtok
singen zing énekelünk énekelek énekelsz énekel énekeltek
joggen dzsog kocogunk kocogok kocogsz kocog kocogtok
jobben dzsob dolgozunk dolgozom dolgozol dolgozik dolgoztok
bleiben blájb maradunk maradok maradsz marad maradtok
lesen léz/lísz olvasunk olvasok olvasol olvas olvastok
stehen sté állunk állok állsz áll álltok
laufen lauf/lojf futunk futok futsz fut futtok
studieren studír tanulunk tanulok tanulsz tanul tanultok
shoppen sop vásárolunk vásárolok vásárolsz vásárol vásároltok
skypen szkájp Skype-olunk Skype-olok Skype-olsz Skype-ol Skype-oltok
leben léb élünk élek élsz él éltek
helfen helf/hilf segítünk segítek segítesz segít segítetek
spielen spíl játszunk játszom játszol játszik játszotok
denken denk gondolkodunk gondolkodom gondolkodsz gondolkodik gondolkodtok
liegen líg fekszünk fekszem fekszel fekszik fekszetek
reden réd beszélünk beszélek beszélsz beszél beszéltek
wandern vander túrázunk túrázom túrázol túrázik túráztok
atmen átm lélegzünk lélegzem lélegzel lélegzik lélegeztek
twittern tvitter posztolunk posztolok posztolsz posztol posztoltok
googeln gúgel keresünk keresek keresel keres kerestek
machen mah csinálunk csinálok csinálsz csinál csináltok|Sport|sport|sportot
hören hőr hallgatunk hallgatok hallgatsz hallgat hallgattok|Musik|muzík|zenét
verstehen fersté értünk értek értesz ért értetek|Deutsch|dojcs|németül
sehen zé/zí látjuk látom látod látja látjátok|den Hund|dén hunt|a kutyát
öffnen öfn kinyitjuk kinyitom kinyitod kinyitja kinyitjátok|die Tür|dí tűr|az ajtót
waschen vas/ves mossuk mosom mosod mossa mossátok|das Hemd|dasz hemt|az inget
nehmen ném/nim megyünk megyek mész megy mentek|die U-Bahn|dí úbán|metróval
tragen trág/trég viselünk viselek viselsz visel viseltek|ein T-Shirt|ájn tísört|egy pólót
treffen tref/trif találkozunk találkozom találkozol találkozik találkoztok|Nadine|nadín|Nadine-nal
geben géb/gib adunk adok adsz ad adtok|dir Zeit|dír cájt|neked időt
heißen hájsz vagyunk vagyok vagy ő vagytok|Schmidt|smit|Schmidt
beißen bájsz harapunk harapok harapsz harap haraptok
empfehlen empfél/empfíl ajánljuk ajánlom ajánlod ajánlja ajánljátok|das Buch|dasz búh|a könyvet
werfen verf/virf eldobjuk eldobom eldobod eldobja eldobjátok|den Ball|dén bal|a labdát
fallen fal/fel elesünk elesem elesel elesik elestek
bügeln bűgel vasalunk vasalok vasalsz vasal vasaltok
küssen küsz csókolózunk csókolózom csókolózol csókolózik csókolóztok
mixen miksz keverünk keverek keversz kever kevertek
funktionieren funkcionír működünk működöm működsz működik működtök`
const families=[]
for(const line of verbExamples.split('\n')){
 const [baseInfo,end='',sound='',obj='']=line.split('|')
 const [base,phon,...hu]=baseInfo.split(' ')
 const v=verbList.find(x=>x.base===base)
 const forms=v.forms.slice()
 if(base==='waschen')forms[2]='wäschst'
 if(base==='öffnen')forms.splice(2,3,'öffnest','öffnet','öffnet')
 if(base==='tanzen')forms[2]='tanzt'
 families.push(forms)
 forms.forEach((f,i)=>{
 const root=i===2||i===3?v.root:v.stem
 const stemSound=phon.split('/')[+(i===2||i===3)]||phon.split('/')[0]
 let pr=stemSound+f.slice(root.length).replace('st','szt')
 if(i===1&&base.endsWith('eln'))pr=stemSound.replace('el','le')
 pr=pr.replace(/b(?=szt|t)/,'p').replace(/g(?=szt|t)/,'k').replace(/z(?=t)/,'sz').replace('ssz','sz')
 const de=peopleDE[i]+' '+f+(end?' '+end:'')+'.'
 const meaning=base==='heißen'?['A vezetéknevünk Schmidt.','A vezetéknevem Schmidt.','A vezetékneved Schmidt.','A vezetékneve Schmidt.','A vezetéknevetek Schmidt.'][i]:peopleHU[i]+' '+hu[i]+(obj?' '+obj:'')+'.'
 const pronunciation=peoplePR[i]+' '+pr+(sound?' '+sound:'')
 const why=peopleDE[i]+' = '+peopleHU[i].toLowerCase()+'. Ehhez itt a „'+f+'” illik.'
 register(peopleDE[i]+' '+f,de,meaning,pronunciation,why)
 if(!demo.has(f))register(f,de,meaning,pronunciation,why)
 })
}

const specific=`mein|Mein Vater kommt.|Az apám jön.|májn fáter komt|Ki jön? Az apám.
meinen|Ich sehe meinen Vater.|Látom az apámat.|ih zée májnen fáter|Kit látok? Az apámat.
meine|Meine Mutter kommt.|Az anyám jön.|májne muter komt|Az anya előtt meine áll.
meinem|Ich helfe meinem Vater.|Segítek az apámnak.|ih helfe májnem fáter|Kinek segítek? Az apámnak.
meiner|Ich helfe meiner Mutter.|Segítek az anyámnak.|ih helfe májner muter
meines|Das ist das Haus meines Vaters.|Ez az apám háza.|dasz iszt dasz hausz májnesz fátersz
der|Der Hund kommt.|A kutya jön.|dér hunt komt|Ki jön? A kutya.
den|Ich sehe den Hund.|Látom a kutyát.|ih zée dén hunt|Kit látok? A kutyát.
die|Die Tür ist neu.|Az ajtó új.|dí tűr iszt noj
das|Das Fenster ist neu.|Az ablak új.|dasz fenszter iszt noj
dem|Ich helfe dem Mann.|Segítek a férfinak.|ih helfe dém man
des|Das ist der Hund des Mannes.|Ez a férfi kutyája.|dasz iszt dér hunt desz manesz
ein|Ein Mann kommt.|Egy férfi jön.|ájn man komt
eine|Eine Frau kommt.|Egy nő jön.|ájne frau komt
einen|Ich sehe einen Mann.|Látok egy férfit.|ih zée ájnen man
einem|Ich helfe einem Mann.|Segítek egy férfinak.|ih helfe ájnem man
einer|Ich helfe einer Frau.|Segítek egy nőnek.|ih helfe ájner frau
eines|Das ist der Hund eines Mannes.|Ez egy férfi kutyája.|dasz iszt dér hunt ájnesz manesz
hast|Du hast Zeit.|Van időd.|dú haszt cájt
hat|Er hat Zeit.|Van ideje.|ér hat cájt
habe|Ich habe Zeit.|Van időm.|ih hábe cájt
haben|Wir haben Zeit.|Van időnk.|vír háben cájt
habt|Ihr habt Zeit.|Van időtök.|ír hápt cájt
regnet|Es regnet.|Esik az eső.|esz régnet
regnen|Es kann regnen.|Eshet az eső.|esz kan régnen
ich fahre|Ich fahre morgen nach Paris.|Holnap Párizsba utazom.|ih fáre morgen náh parísz|Ha az én szóval kezdesz, rögtön utána jön az utazom.
fahre ich|Morgen fahre ich nach Paris.|Holnap Párizsba utazom.|morgen fáre ih náh parísz
arbeitete|Ich arbeitete gestern.|Tegnap dolgoztam.|ih árbájtete gesztern
gearbeitet|Ich habe gearbeitet.|Dolgoztam.|ih hábe geárbájtet
a → ä|Er schläft.|Ő alszik.|ér sléft|schlafen → schläft
e → i|Er hilft.|Ő segít.|ér hilft|helfen → hilft
e → ie|Er liest.|Ő olvas.|ér líszt|lesen → liest
A férfi|Der Mann beißt den Hund.|A férfi harapja meg a kutyát.|dér man bájszt dén hunt
A férfit|Der Hund beißt den Mann.|A kutya harapja meg a férfit.|dér hunt bájszt dén man
Mindketten|Beide beißen.|Mindketten harapnak.|bájde bájszen
Senkit|Der Hund beißt niemanden.|A kutya senkit sem harap meg.|dér hunt bájszt nímanden
Csak most.|Ich arbeite gerade.|Éppen most dolgozom.|ih árbájte geráde|A gerade mondja meg, hogy éppen most.
Csak rendszeresen.|Ich arbeite jeden Tag.|Mindennap dolgozom.|ih árbájte jéden ták
Csak az ich arbeitete|Ich arbeitete gestern.|Tegnap dolgoztam.|ih árbájtete gesztern
Csak az ich habe gearbeitet|Ich habe gestern gearbeitet.|Tegnap dolgoztam.|ih hábe gesztern geárbájtet
Mert egy emberről van szó.|Du hast Zeit.|Van időd.|dú haszt cájt|A du miatt hast kell. A kérdés miatt kerül előre.
Mert a táblagép semlegesnemű.|Das Tablet ist neu.|A táblagép új.|dasz teblet iszt noj|A das a táblagéphez tartozik. A kérdés szórendjéről nem dönt.
ist|Er ist hier.|Ő itt van.|ér iszt hír
war|Er war hier.|Ő itt volt.|ér vár hír
bin|Ich bin hier.|Itt vagyok.|ih bin hír
bist|Du bist hier.|Itt vagy.|dú biszt hír
sind|Wir sind hier.|Itt vagyunk.|vír zint hír
seid|Ihr seid hier.|Itt vagytok.|ír zájt hír
sein|Ich will hier sein.|Itt akarok lenni.|ih vil hír zájn
kann|Ich kann kommen.|El tudok jönni.|ih kan kommen
kannst|Du kannst kommen.|El tudsz jönni.|dú kanszt kommen
können|Wir können kommen.|El tudunk jönni.|vír könen kommen
könnt|Ihr könnt kommen.|El tudtok jönni.|ír könt kommen`
for(const row of specific.split('\n'))register(...row.split('|'))
families.push(...formGroups.slice(0,3),['bin','bist','ist','sind','seid','war','sein'],['habe','hast','hat','haben','habt'],['kann','kannst','können','könnt'],['regnen','regnet'],['arbeite','arbeitete','gearbeitet','arbeiten'])
for(const [adj,phon,hu] of [['intelligent','inteligent','intelligens'],['neu','noj','új'],['schön','sőn','szép'],['alt','alt','idős'],['klassisch','klaszis','klasszikus']]){
 const family=[]
 for(const [suffix,phrase,translation,sound] of [
 ['','Die Frau ist @.','A nő @.','dí frau iszt @'],
 ['e','Eine @ Frau kommt.','Egy @ nő jön.','ájne @ frau komt'],
 ['er','Ein @ Mann kommt.','Egy @ férfi jön.','ájn @ man komt'],
 ['es','Ein @ Kind kommt.','Egy @ gyerek jön.','ájn @ kint komt'],
 ['en','Ich sehe einen @ Mann.','Látok egy @ férfit.','ih zée ájnen @ man'],
 ['em','Mit @ Blick sieht er die Welt.','@ szemmel nézi a világot.','mit @ blik zít ér dí velt']]){
 const word=adj+suffix
 family.push(word)
 register(word,phrase.replace('@',word),translation.replace('@',hu),sound.replace('@',phon+suffix.replace('s','sz')),suffix==='e'?'Eine Frau = egy nő. Az eine és a Frau közé itt e végű szó kerül.':suffix==='er'?'Ein Mann = egy férfi. Itt -er a szó vége.':suffix==='es'?'Ein Kind = egy gyerek. Itt -es a szó vége.':'')
 }
 families.push(family)
}

for(const [prefix,sound,description] of [['dein','dájn','te'],['ihr','ír','ő'],['sein','zájn','ő'],['unser','unzer','mi']]){
 const family=[]
 for(const [suffix,tail,meaning,pr] of [['','Vater kommt.','apád jön.','fáter komt'],['e','Mutter kommt.','anyád jön.','muter komt'],['en','Vater.','apádat.','fáter'],['em','Vater.','apádnak.','fáter'],['er','Mutter.','anyádnak.','muter'],['es','Vaters.','apád háza.','fátersz']]){
 const word=prefix+suffix
 family.push(word)
 const [deStart,hStart,pStart]=({en:['Ich sehe ','Látom ','ih zée '],em:['Ich helfe ','Segítek ','ih helfe '],er:['Ich helfe ','Segítek ','ih helfe '],es:['Das ist das Haus ','Ez ','dasz iszt dasz hausz ']})[suffix]||['','','']
 const name=description==='te'?meaning:meaning.replace('apád',description==='mi'?'apánk':'apja').replace('anyád',description==='mi'?'anyánk':'anyja').replace('apjaat','apját').replace('anyjanak','anyjának').replace('apjanak','apjának')
 register(word,deStart+(deStart?word:word[0].toUpperCase()+word.slice(1))+' '+tail,hStart+'a '+description+' '+name,pStart+sound+suffix.replace('s','sz')+' '+pr)
 }
 families.push(family)
}
const errors=new Map(Object.entries({
 arbeitst:'Az arbeit már t-re végződik. Tegyél egy e-t az st elé: arbeit + e + st.',
 tanzst:'A tanz végén z van. A te alakhoz csak t kell.',
 heißst:'Az ß után csak t kell. A plusz s kimarad.',
 reisst:'Utazásnál a reis után csak t kell. A reisst svájci írásban egy másik igéhez tartozhat.',
 regnt:'A regn és a t közé kell egy e: regn + e + t.',
 'ich fahren':'Az ich azt jelenti, hogy én. Az utazom így hangzik: ich fahre.'
}))
function exampleBox(label,entry,focus){
 const words=entry.de.split(' ')
 const marked=words.map(word=>norm(word)===norm(focus)?'<mark>'+escapeText(word)+'</mark>':escapeText(word)).join(' ')
 return '<div><b>'+label+'</b><div class="case"><strong>'+marked+'</strong><span>'+escapeText(entry.hu)+'</span><em>'+escapeText(entry.pr)+'</em>'+escapeText(entry.why||'')+'</div></div>'
}
function comparison(input,item,quiz){
 const expected=quiz?item[1]:item[0]
 const typed=norm(input),goal=norm(expected)
 if(!typed||typed===goal)return ''
 const parts=typed.split(' '),targets=goal.split(' ')
 const pairs=[]
 if(quiz)pairs.push([typed,goal])
 else if(parts.length===targets.length){
 for(let i=0;i<targets.length;i++){
 if(parts[i]===targets[i])continue
 if(!families.some(g=>g.includes(parts[i])&&g.includes(targets[i]))&&!invalidPair(parts[i],targets[i]))return ''
 pairs.push([parts[i],targets[i]])
 }
 }
 let html=''
 for(const [bad,good] of pairs){
 let right=demo.get(good)
 if(quiz&&['a → ä','e → i','e → ie'].includes(goal))right=demo.get(goal)
 else if(quiz&&item[5]&&item[5].split(' ').length>1&&/[.!?]$/.test(item[5])&&!['intelligente','schönes','neuer'].includes(good))right={de:item[5],hu:item[6],pr:item[7],why:item[4]}
 else if(!quiz&&targets.length>1&&item[0].includes(' '))right={de:item[0],hu:item[1],pr:item[2],why:item[3]}
 const wrong=demo.get(bad)
 const tip=errors.get(bad)
 if(!wrong&&!tip&&!quiz)continue
 if(!quiz&&targets.length>1&&!/[.!?]$/.test(item[0])&&demo.has(good))right=demo.get(good)
 if(!right)right={de:quiz?item[5]:item[0],hu:quiz?item[6]:item[1],pr:quiz?item[7]:item[2],why:quiz?item[4]:''}
 let why=quiz?item[4]:''
 if([bad,good].every(x=>x==='mein'||x==='meinen'))why='Ki jön? Az apám. Kit látok? Az apámat. Magyarul az apám végén hallod a változást. Németül a Vater előtt: mein → meinen.'
 if(good==='intelligente')why='Nézd a két szélső szót: eine … Frau. A középső szó végére itt egy e kerül. Az egész együtt: egy intelligens nő.'
 if(good==='schönes')why='A ház németül das Haus. Az ein és a Haus között itt -es kerül a szép végére.'
 if(good==='neuer')why='Az asztal németül der Tisch. Az ein és a Tisch között itt -er kerül az új végére.'
 if(!quiz&&targets.length>1&&families.some(g=>g.includes(good)&&g.includes(bad))&&verbList.some(v=>v.forms.includes(good)))why='A feladatban ezt kell kifejezned: '+item[1]+'. Nézd meg, ki csinálja a két mondatban.'
 if(!why)why=demo.get(good)?.why||'Nézd meg, melyik szó áll a kiemelt rész mellett.'
 const left=wrong&&!tip?exampleBox('A te alakod itt jó',wrong,bad):'<div><b>'+escapeText(input)+'</b><p>'+escapeText(tip||'Ez a válasz itt nem illik a kérdéshez.')+'</p></div>'
 html+='<section class="contrast">'+(quiz?'<h3>Ezt választottad: '+escapeText(input)+'</h3>':'')+'<p>'+escapeText(why)+'</p><div class="pair">'+left+exampleBox('A feladathoz ez illik',right,good)+'</div></section>'
 }
 return html
}


families.push(['kostet','kosten','koste','kostest'],['freund','freunde','freunden'],['film','filme','filmen'],['bruder','brüder','brüdern'],['tag','tage','tagen'],['leute','leuten'],['kriminalroman','kriminalromane'],['buch','bücher'],['tisch','tische'],['hund','hunde'],['mann','männer'],['frau','frauen'])
const commonExamples=`kostet|Das Ticket kostet fünf Euro.|A jegy öt euróba kerül.|dasz tiket kosztet fünf ojró
kosten|Die Tickets kosten fünf Euro.|A jegyek öt euróba kerülnek.|dí tiketsz koszten fünf ojró
koste|Ich koste die Suppe.|Megkóstolom a levest.|ih koszte dí zupe
kostest|Du kostest die Suppe.|Megkóstolod a levest.|dú koszteszt dí zupe
freund|Mein Freund kommt.|Jön a barátom.|májn frojnt komt
freunde|Meine Freunde kommen.|Jönnek a barátaim.|májne frojnde kommen
freunden|Ich helfe meinen Freunden.|Segítek a barátaimnak.|ih helfe májnen frojnden
film|Der Film beginnt.|A film elkezdődik.|dér film begint
filme|Ich sehe Filme.|Filmeket nézek.|ih zée filme
filmen|Er spielt in Filmen.|Filmekben játszik.|ér spílt in filmen
bruder|Mein Bruder kommt.|Jön a fiútestvérem.|májn brúder komt
brüder|Meine Brüder kommen.|Jönnek a fiútestvéreim.|májne brűder kommen
brüdern|Ich helfe meinen Brüdern.|Segítek a fiútestvéreimnek.|ih helfe májnen brűdern
tag|Ich bleibe einen Tag.|Egy napig maradok.|ih blájbe ájnen ták
tage|Ich bleibe zwei Tage.|Két napig maradok.|ih blájbe cváj táge
tagen|In zwei Tagen komme ich.|Két nap múlva jövök.|in cváj tágen komme ih
leute|Die Leute kommen.|Jönnek az emberek.|dí loj­te kommen
leuten|Ich helfe den Leuten.|Segítek az embereknek.|ih helfe dén lojten
kriminalroman|Ich lese einen Kriminalroman.|Egy krimit olvasok.|ih léze ájnen kriminálromán
kriminalromane|Ich lese Kriminalromane.|Krimiket olvasok.|ih léze kriminálrománe
buch|Ich lese ein Buch.|Egy könyvet olvasok.|ih léze ájn búh
bücher|Ich lese Bücher.|Könyveket olvasok.|ih léze bűher
tisch|Der Tisch ist neu.|Az asztal új.|dér tis iszt noj
tische|Die Tische sind neu.|Az asztalok újak.|dí tise zint noj
hund|Der Hund schläft.|A kutya alszik.|dér hunt sléft
hunde|Die Hunde schlafen.|A kutyák alszanak.|dí hunde sláfen
mann|Der Mann liest.|A férfi olvas.|dér man líszt
männer|Die Männer lesen.|A férfiak olvasnak.|dí mener lézen
frau|Die Frau liest.|A nő olvas.|dí frau líszt
frauen|Die Frauen lesen.|A nők olvasnak.|dí frauen lézen
geht|Er geht nach Hause.|Hazamegy.|ér gét náh hauze
googelt|Er googelt alles.|Mindenre rákeres a Google-ben.|ér gúgelt alesz
google|Ich google alles.|Mindenre rákeresek a Google-ben.|ih gúgle alesz
googelst|Du googelst alles.|Mindenre rákeresel a Google-ben.|dú gúgelszt alesz`
for(const row of commonExamples.split('\n'))register(...row.split('|'))
errors.set('regne','Ha az időjárásról beszélsz, az es mellé regnet kell.')
errors.set('regnest','Esik az eső. Ezt németül az es szóval kezdjük, így a regnet illik ide.')
for(const row of `Tür Türen ajtó ajtók tűr tűren
Haus Häuser ház házak hausz hojzer
Laptop Laptops laptop laptopok leptop leptopsz
Tablet Tablets táblagép táblagépek teblet tebletsz
Hemd Hemden ing ingek hemt hemden
Kaffeehaus Kaffeehäuser kávéház kávéházak kaféhausz kaféhojzer
Ticket Tickets jegy jegyek tiket tiketsz
Radio Radios rádió rádiók rádió rádiósz
Gitarre Gitarren gitár gitárok gitáre gitáren
Ball Bälle labda labdák bal bele
T-Shirt T-Shirts póló pólók tísört tísörtsz
Pizza Pizzen pizza pizzák pica picen
U-Bahn U-Bahnen metró metrók úbán úbánen
Wochenende Wochenenden hétvége hétvégék vohenende vohenenden
Abend Abende este esték ábent ábende
Freundin Freundinnen barátnő barátnők frojndin frojndinen
Sprache Sprachen nyelv nyelvek spráhe spráhen
Vater Väter apa apák fáter féter`.split('\n')){
 const [one,many,hu,s,pr,p]=row.split(' ')
 families.push([norm(one),norm(many)])
 register(one,'Das ist '+(['Tür','Gitarre','Pizza','U-Bahn','Freundin','Sprache'].includes(one)?'eine ':'ein ')+one+'.','Ez egy '+hu+'.','dasz iszt '+(['Tür','Gitarre','Pizza','U-Bahn','Freundin','Sprache'].includes(one)?'ájne ':'ájn ')+pr,'Egy van belőle.')
 register(many,'Das sind zwei '+many+'.','Ez két '+hu+'.','dasz zint cváj '+p,'Kettő van belőle. Többes számban: '+s+'.')
}

function invalidPair(wrong,right){
 const corrections={arbeitst:'arbeitest',tanzst:'tanzt',heißst:'heißt',reisst:'reist',regnt:'regnet'}
 return corrections[wrong]===right
}

