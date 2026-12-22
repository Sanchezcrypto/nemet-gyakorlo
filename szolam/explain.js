const verbList=`kommen jönni
wohnen lakni
hören hallani
lernen tanulni
studieren egyetemen_tanulni
denken gondolkodni
jobben alkalmi_munkát_vállalni
leben élni
schlafen aludni schläf
waschen mosni wäsch
essen enni iss
trinken inni
machen csinálni
bleiben maradni
skypen Skype-on_beszélgetni
heißen valamilyen_nevet_viselni
schwimmen úszni
gehen menni
fahren utazni fähr
arbeiten dolgozni
tanzen táncolni
reisen utazni
googeln a_Google-ben_keresni
twittern a_Twitteren_írni
tragen viselni träg
geben adni gib
helfen segíteni hilf
nehmen elvenni nimm
sprechen beszélni sprich
treffen találkozni triff
lesen olvasni lies
sehen látni sieh
stehen állni
schreiben írni
singen énekelni
regnen esni
liegen feküdni
verstehen érteni
shoppen vásárolgatni
spielen játszani
joggen kocogni
laufen futni läuf
beißen harapni
öffnen kinyitni
kosten kerülni
wandern túrázni
reden beszélni
empfehlen ajánlani empfiehl
atmen lélegezni
bügeln vasalni
küssen csókolni
mixen keverni
werfen dobni wirf
fallen esni fäll
funktionieren működni`.split('\n').map(line=>{
 const [base,meaning,changed]=line.split(' '),stem=base.replace(/e?n$/,'')
 const root=changed||stem,extra=/[dt]$|[fg t]n$|tm$/.test(root)?'e':''
 const you=extra+(/[sßxz]$/.test(root)?'t':'st')
 return {base,meaning:meaning.replaceAll('_',' '),stem,root,extra,you,forms:[base,(base.endsWith('eln')?stem.replace(/el$/,'l'):stem)+'e',root+you,root+extra+'t',stem+extra+'t']}
})

// A step is one question followed by the reasoning needed to answer it.
const why=(()=>{
const norm=s=>s.toLowerCase().replace(/[.,!?]/g,'').trim().replace(/\s+/g,' ')
const step=(q,a)=>[q,a]
const group=step('Mit árul el a der, a die vagy a das?','Magyarul az asztal, az ajtó és az ablak előtt is „az” áll. Németül *der Tisch*, *die Tür*, *das Fenster*. A tárgy neve a főnév, az előtte álló kis szó a névelő. A szótárban ez mutatja a főnév csoportját. A három csoport neve hímnem (der), nőnem (die) és semlegesnem (das). A tárgy kinézetéből ezt nem tudod biztosan kitalálni. A két szót együtt tanuld meg.')
const one=step('Mit változtat az, hogy „egy”?','Képzeld el, hogy egy szobát mutatsz meg. „Van itt egy asztal.” Még nem tudom, melyik. „Az asztal új.” Most már tudom, melyikről beszélsz. Amikor csak megnevezel egy dolgot, így váltasz át az „egy” szóra.\n*der Tisch → ein Tisch* (egy asztal)\n*die Tür → eine Tür* (egy ajtó)\n*das Fenster → ein Fenster* (egy ablak)\nAz ablak az ein mellett is a das csoportban marad.')
const role=step('Miért lesz a der helyett den?','A férfi lát engem. Én látom a férfi*t*. Magyarul a -t jelzi, kit látok. Németül itt a névelő változik. *Der Mann* sieht mich. → Ich sehe *den Mann*. Aki lát, arra azt kérdezed, hogy ki (alanyeset, Nominativ). Akit lát, arra azt, hogy kit (tárgyeset, Akkusativ).')
const object=step('Mindig változik valami, ha azt kérdezed, hogy „kit?” vagy „mit?”','Magyarul látok egy asztal*t*, egy ajtó*t*, egy ablak*ot*. Németül ezek közül csak a der csoportban látszik a váltás.\n*der → den* és *ein → einen* (Tisch)\n*die → die* és *eine → eine* (Tür)\n*das → das* és *ein → ein* (Fenster)\nAz ajtó és az ablak ugyanúgy az, amit látok. Csak az alakjukon ez nem látszik.')
const dog=[role,step('Melyikük harap?','*Der Hund* beißt *den Mann*. A kutya harapja meg a férfit.\n*Den Hund* beißt *der Mann*. A kutyát harapja meg a férfi.\nElőször keresd meg a der szót. Akit az utána álló szó jelöl, az harap. A den után találod azt, akit megharap. Ez itt akkor is működik, ha a mondat a den szóval kezdődik.'),step('Mi változna, ha csak a sorrendet cserélnéd fel?','*Den Mann beißt der Hund.* A férfit harapja meg a kutya. A der még mindig a Hund előtt van, tehát továbbra is a kutya harap.')]
const adjIntro=step('Miért változhat az „új”, ha a jelentése ugyanaz?','Magyarul „új asztal”, „új ajtó”, „új ablak”. Az „új” megmondja, milyen a dolog. Az ilyen szót hívjuk melléknévnek. Németül az alapszó *neu* (noj). Ha közvetlenül a dolog neve elé teszed, a végére betűk kerülnek. Ezt jelenti itt a ragozás. A plusz betűket nem kell külön lefordítanod.')
const adjChart=step('Miért lesz hol neue, hol neuer, hol neues?','Hasonlítsd össze ugyanazt a három tárgyat. Balra „az új”, jobbra „egy új” áll.\n*der* neu*e* Tisch → ein neu*er* Tisch\n*die* neu*e* Tür → eine neu*e* Tür\n*das* neu*e* Fenster → ein neu*es* Fenster\nBalra a névelő már jelzi a csoportot. Itt mindháromszor elég az -e. Jobbra az ein az asztalnál és az ablaknál ugyanaz. A neu vége mutatja a különbséget. Az -er a der, az -es a das csoportot jelöli. Az eine végén már ott az e, mellette neue áll. A pontos végződéseket egyszer meg kell tanulni, utána más tulajdonságokkal is működnek.')
const nouns={Tisch:'der asztal',Laptop:'der laptop',Mann:'der férfi',Hund:'der kutya',Frau:'die nő',Tür:'die ajtó',Haus:'das ház',Fenster:'das ablak',Tablet:'das táblagép'}
function adjective(d){
 const noun=d.match(/Tisch|Laptop|Frau|Tür|Haus|Fenster|Tablet/)?.[0]||(/neuer/.test(d)?'Tisch':/intelligent/.test(d)?'Frau':d==='neue'?'Tür':/schön/.test(d)?'Haus':'Fenster')
 const [art,h]=nouns[noun].split(' '),[det,end]={der:['ein','er'],die:['eine','e'],das:['ein','es']}[art]
 const [word,m]=/intelligent/.test(d)?['intelligent','okos']:/schön/.test(d)?['schön','szép']:['neu','új']
 return [adjIntro,group,one,adjChart,step('Hogyan rakod össze azt, hogy „egy '+m+' '+h+'”?','Amit tudnod kell fejből → *'+art+' '+noun+'* és *'+word+'* ('+m+').\nAz „egy” miatt '+art+' helyett *'+det+'* kell.\nEhhez a csoporthoz itt *-'+end+'* jár.\n'+word+' + '+end+' = *'+word+end+'*\nEgyütt → *'+det+' '+word+end+' '+noun+'*.'),step('Mikor marad el a végződés?','*Das Fenster ist neu.* Az ablak új. Itt már megnevezted az ablakot, és utána állítasz róla valamit. Ezért simán neu.\n*Das ist ein neues Fenster.* Ez egy új ablak. Itt az „új” az ablak neve előtt áll, ezért kap végződést.'),step('Próbáld ki egy másik szóval','A klein jelentése kicsi. Hogy mondanád, hogy „egy kis '+h+'”? A tárgy és a névelő ugyanaz maradt, így a végződés is.\n*'+det+' klein'+end+' '+noun+'*.')]
}
function nounSteps(d){
 const n=d.split(' ').pop(),[art,h]=nouns[n].split(' '),det=art==='die'?'eine':'ein',specific=/den |die |das /.test(d),see=d.startsWith('Ich sehe')
 const before=specific?art:det,after=art==='der'?(specific?'den':'einen'):before
 return [step('Mi az, amit fejből kell tudnod?',(/^[aáeéiíoóöőuúüű]/.test(h)?'Az ':'A ')+h+' németül *'+art+' '+n+'*. A névelő (*'+art+'*) mutatja, melyik sorban keresd a szót. Ha csak a '+n+' jut eszedbe, a szótárban nézd meg az előtte álló szót is.'),group,one,...see?[role,object,step('Hogyan áll össze a mondat?','*Ich* = én. A sehen (látni) én mellett *sehe*. A „mit vagy kit látok?” kérdésre válaszolsz. '+(specific?'Egy ismert dologról vagy személyről van szó.':'Egyet említesz, ezért az „egy” alakjából indulj ki.')+' Ebben a csoportban '+(before===after?'marad a '+before:before+' helyett '+after+' kell')+'.\n*Ich sehe '+after+' '+n+'.*')]:[step('Hogyan használod ezt a szót?',art+' '+n+' → *'+det+' '+n+'* (egy '+h+'). Ha csak megnevezed, ennyi elég. Ha azt mondod, mit látsz, '+(art==='der'?'az ein helyére einen kerül':'az „egy” alakja itt sem változik')+'.\n*Ich sehe '+(art==='der'?'einen':det)+' '+n+'.*')]]
}
const person=step('Miért kell külön szó arra, hogy ki?','A „lakom” végéből hallod, hogy én. A németben általában külön is kimondod, hogy *ich* (én). Azután a cselekvést vagy állapotot kifejező szót, az igét is hozzá igazítod. „Én lakom” → *ich wohne*. „Te laksz” → *du wohnst*.')
const regular=step('Honnan jönnek a betűk?','A szótárban *wohnen* = lakni. Vedd le a végéről az -en részt. A megmaradt *wohn-* a szótő. Ehhez illeszd a megfelelő véget.\n*ich* wohn*e* – én lakom\n*du* wohn*st* – te laksz\n*er / sie / es* wohn*t* – ő lakik\n*wir* wohn*en* – mi lakunk\n*ihr* wohn*t* – ti laktok\n*sie* wohn*en* – ők laknak\n*Sie* wohn*en* – Ön lakik, Önök laknak\nEzt a mintát tanuld meg egyszer. Utána sok igénél csak a wohn részt kell kicserélned.')
const sie=step('Hogyan döntöd el, kit jelent a „zí”?','*Sie wohnt hier.* Ő itt lakik. A wohnt egy emberre utal, itt egy nőre.\n*Sie wohnen hier.* Ők itt laknak. Vagy azt mondom Önnek, hogy Ön itt lakik.\nMondat elején mindig nagy a kezdőbetű. A wohnen alakból sem tudod eldönteni, hogy több emberről mesélek, vagy magázok valakit. Ehhez tudnod kell, kivel beszélek és kiről van szó.')
const order=step('Hová kerül az ige?','*Ich fahre morgen nach Paris.* Holnap Párizsba utazom. Kezdd inkább azzal, hogy mikor.\n*Morgen | fahre | ich | nach Paris.*\nA fahre a második helyen marad, így az ich mögé kerül. Egy hely több szó is lehet. Az *am Abend* (este) együtt válaszol arra, hogy mikor.')
const ask=step('Mitől lesz kérdés?','*Du wohnst hier.* Itt laksz. Ha igen vagy nem a várt válasz, az ige előremegy. *Wohnst du hier?* Itt laksz? Ha a hely hiányzik, tedd elé a kérdőszót. *Wo wohnst du?* Hol laksz? A du miatt mindháromszor ugyanaz a wohnst kell.')
const past=step('Miért van kétféle „dolgoztam”?','*Ich arbeite.* Dolgozom. A jelen időt hívják Präsensnek.\n*Ich arbeitete.* Dolgoztam. A dolgozás és a múlt egyetlen szóban van. Ez a Präteritum, gyakori elbeszélésekben. Az arbeit után a könnyebb kiejtéshez e, majd a múltat jelző te jön.\n*Ich habe gearbeitet.* Dolgoztam. Beszédben gyakran ezt hallod. Ez a Perfekt. A habe az ich mellé igazodik, a gearbeitet a mondat végére kerül. Itt a habe szót nem fordítjuk külön.')
const pastBuild=step('Hogyan lesz az arbeiten szóból gearbeitet?','*arbeiten* (dolgozni) → vedd le az -en végét → *arbeit*. Sok egyszerű igénél ge- kerül előre és -t a végére. A két t közé itt e kell.\n*ge + arbeit + e + t = gearbeitet*.\nA machen (csinálni) esetében elég *ge + mach + t = gemacht*. Ez egy gyakori minta. A kivételeket az igével együtt tanuld, például sehen → gesehen (látni → látott).')
const change=step('Honnan tudod, hogy a szó közepe is változik-e?','*kommen* (jönni) → er kommt, de *sprechen* (beszélni) → er spricht. A magyar jelentésből nem derül ki, melyik vált. Jegyezd meg párban a szótári alakot és az „ő” alakot. Ha itt vált a magánhangzó, ezeknél az igéknél a „te” alak is vált. A „mi” és a „ti” visszatér az eredeti tőhöz.')
const names=step('Mit csinálsz, ha név áll az ich vagy az er helyén?','Péter egy ember. *Peter wohnt hier* és *er wohnt hier* ugyanazt az igealakot kapja. Ha Péter és Anna együtt laknak itt, róluk azt mondhatod, hogy „ők”. Ezért *Peter und Anna wohnen hier*. A név helyére csak gondolatban tedd a névmást.')


const quick=step('Miért kell még egy e?','Az *arbeiten* végéről levágod az -en részt. Marad az arbeit. Ha rögtön hozzátennéd az -st végét, nehéz lenne kimondani. A t után ezért egy e segít.\n*du arbeit + e + st* → du arbeitest (dolgozol)\n*er arbeit + e + t* → er arbeitet (dolgozik)\n*ihr arbeitet* → dolgoztok. A du, er vagy ihr továbbra is ugyanazt a személyt jelöli.')
const hiss=step('Miért nincs még egy s?','A *wohnen* esetében du wohn + st = wohnst. A *tanzen* (táncolni) töve tanz, a z kiejtve „c”, a végén már hallasz egy sz hangot. Ilyen vég után a du mellé csak t kerül. *Du tanzt* = táncolsz. *Er tanzt* = táncol. A két alak azonos, a du és az er különbözteti meg őket.')
const short=step('Mi történik, ha nincs -en a végén?','A *wandern* (túrázni) és a *googeln* (rákeresni valamire) végéről csak az n kerül le. Marad wander és googel. Én túrázom → *ich wandere*. Az -eln végű igéknél az ich alakból a belső e rendszerint kiesik. *googel → googl + e → ich google*. A du mellett megmarad → *du googelst*.')
const have=step('Kinek van valamije?','Magyarul azt mondod, „van egy könyvem”. A könyv*em* végéből hallom, hogy az enyém. Németül azt mondod, *ich habe ein Buch*. Az ich habe együtt jelzi, hogy nekem van. Ezt a három alakot külön tanuld meg.\n*ich habe* – nekem van\n*du hast* – neked van\n*er hat / sie hat* – neki van\nA haben a szótári alak. Az er hat alakot az egyszerű végződési szabályból nem lehet kitalálni.')
const help=step('Miért Leuten, ha az emberek szó Leute?','A *helfen* azt jelenti, segíteni. Kinek segítek? Embereknek. A németben a helfen mellé azt az alakot kell tenni, amit részes esetnek (Dativ) hívnak. Többes számban itt egy n jön a végére. *Leute → Leuten*. Az alt (idős) ilyenkor -en véget kap. *alten Leuten helfen* = idős embereknek segíteni.')
const when=step('Hogyan választasz a helyet jelölő szavak közül?','*Wo?* Hol? → *in Berlin* (Berlinben).\n*Woher?* Honnan? → *aus Berlin* (Berlinből).\n*Wohin?* Hová? → *nach Berlin* (Berlinbe).\nMagyarul a városnév végén váltasz ragot. Németül a név elé teszel másik szót. Ez a minta a névelő nélkül használt városnevekre jó.')
const table={}
function note(keys,q,body){for(const k of keys.split('|'))table[k]=step(q,body)}
note('morgen|heute Morgen|heute|gestern|gerade|jetzt','Melyik napra gondolsz?','*gestern* = tegnap, *heute* = ma, *morgen* = holnap. A reggel egy napszak, németül *der Morgen*. Ezért *heute Morgen* = ma reggel. A *jetzt* (most) és a *gerade* (éppen) a pillanatot jelöli. *Ich arbeite gerade.* Éppen dolgozom.')
note('weil|weil ich nach Paris fahre','Mit változtat a „mert”?','*Ich fahre nach Paris.* Párizsba utazom. Miért nem vagyok itthon? *Weil ich nach Paris fahre.* Mert Párizsba utazom. A weil indítja az indokot, ebben a részben a személyhez igazított ige a végére kerül. A fahre végén az e marad, hiszen továbbra is én utazom.')
note('ja|nein|nicht','Válaszolsz vagy egy állítást tagadsz?','Kérdés → *Kommst du?* Jössz? Egy szóval válaszolhatsz. *Ja.* Igen. *Nein.* Nem. Ha azt is elmondod, mit nem csinálsz, a mondatba *nicht* kerül. *Nein, ich komme nicht.* Nem, nem jövök.')
note('da|drüben|da drüben|hier','Mire mutatsz rá?','Ahol állsz, az *hier* (itt). Ha rámutatsz valamire, mondhatod, hogy *da* (ott). A *drüben* azt teszi hozzá, hogy odaát. *Da drüben ist ein Haus.* Amott van egy ház. A két szó együtt egyetlen helyet jelöl.')
note('bei|bei Google|bei Radio Nord|Google|Siemens|Radio Nord','Kinek dolgozol?','A magyar „Google-nél” végén van a -nél. Németül a cég neve elé tedd a *bei* szót. *Ich arbeite bei Google.* A Google-nél dolgozom. Ha munkahelyet váltasz, csak a nevet cseréld ki. *Ich arbeite bei Siemens.* A Siemensnél dolgozom.')
note('zwei|drei|fünf|elf|vierundzwanzig','Miért ilyen sorrendben mondod a számot?','A kis számokat külön tanuld meg. *zwei* = kettő, *drei* = három, *fünf* = öt, *elf* = tizenegy. A 24 magyarul húsz meg négy. Németül fordítva, négy meg húsz → *vier + und + zwanzig*. Egybeírva *vierundzwanzig*.')
note('zwei Brüder|der Bruder / die Brüder|der Bruder','Miért változik meg az u?','Magyarul egy fiútestvér és két fiútestvér. Németül a szám után is többes alakot használsz. *der Bruder* = a fiútestvér, *die Brüder* = a fiútestvérek. Ezt a párt együtt tanuld meg, az u → ü váltás nem minden szónál történik meg. A zwei már jelzi, hányan vannak → *zwei Brüder*.')
note('mein|meinen|sein|meine|Ihre|dein','Kinek a dolgáról beszélsz?','Az én apám → *mein Vater*. A te apád → *dein Vater*. Az ő apja, ha egy férfiról mesélsz → *sein Vater*. Második lépésként nézd meg, mi az övé. A die Freundin mellett e kerül a végére → *meine Freundin* (a barátnőm), *Ihre Freundin* (az Ön barátnője). Ha apámat látom, a der Vater miatt ein → einen mintára mein → *meinen Vater*. A sein igeként azt is jelenti, hogy lenni.')
note('ein Mann|Ist das ein Mann?','Mit jelent itt a das?','*Das ist ein Mann.* Ez egy férfi. Itt a das önállóan mutat rá valakire, azt jelenti, hogy „ez”. A Mann szó továbbra is der csoportú. Az ist (van) után megnevezed, ki az illető, így *ein Mann* marad. Kérdésben az ist előremegy → *Ist das ein Mann?* Ez egy férfi?')
note('war|ist','Hol van a „van” a magyar mondatban?','„Péter fáradt.” Magyarul itt elhagyjuk a „van” szót. Németül kell az ige → *Peter ist müde*. Tegnapról beszélve → *Peter war müde*. Péter fáradt volt. A *sein* (lenni) rendhagyó, ezért együtt jegyezd meg → *er ist* (ő van), *er war* (ő volt), *ich war* (én voltam).')
note('ich kann|können / kann','Mit tudsz megtenni?','A *können* azt fejezi ki, hogy képes vagy valamire. Az „én tudok” külön megtanulandó alakja *ich kann*. Mit tudok? *schwimmen* = úszni. Csak a kann igazodik hozzám, az úszni a végén marad → *Ich kann schwimmen.* Tudok úszni.')
note('Öffnen Sie das Fenster!|öffnen / Öffnen Sie!','Kinek szól a kérés?','Ha magázol valakit, az „Ön” németül *Sie* (zí). Az *öffnen* jelentése kinyitni. „Ön kinyitja” → *Sie öffnen*. Ha megkéred rá, cseréld meg a sorrendet → *Öffnen Sie!* Nyissa ki! Mit? Az ablakot. A das Fenster alakja itt változatlan → *Öffnen Sie das Fenster!*')
note('einer|einem','Miért nem elég az ein?','Két gyakori helyzetben egy másik szóalak kell, a neve részes eset (Dativ). A *zu* után mindig ez jön. *das Fußballspiel → ein Fußballspiel → zu einem Fußballspiel* (egy focimeccsre). Az in után is ez kell, ha azt mondod, hol vagy. *die Bar → eine Bar → in einer Bar* (egy bárban). Itt a der és a das mellé einem, a die mellé einer kerül.')
note('wo|woher|nach|nach Paris|in|aus|in Berlin|aus Berlin|Paris|Wien|Köln|Basel|Berlin|London|Frankfurt|Italien|Österreich|Süddeutschland',...when)
note('was|wie|welche','Milyen adat hiányzik?','A dologra kérdezel → *Was hörst du?* Mit hallgatsz? A fajtájára → *Welche Musik hörst du?* Milyen zenét hallgatsz? A die Musik miatt itt welche kell. A módra → *Wie?* Hogyan? A német a nevedre is így kérdez → *Wie heißt du?* Hogy hívnak?')
note('im|ins|im Kaffeehaus|die Schweiz','Ott vagy már, vagy oda mész?','*Das Kaffeehaus* = a kávéház. Hol vagyok? A hely megadásakor itt das helyett dem kell. *in dem → im Kaffeehaus* (a kávéházban). Hová megyek? *in das → ins Kaffeehaus* (a kávéházba). Svájc neve előtt die áll. A „hol?” mellett ebből der lesz → *in der Schweiz* (Svájcban).')
note('zu|zu viel|zu Mittag','Mi áll a zu után?','A *zu* több dolgot jelenthet. *zu einem Spiel* = egy meccsre, itt a célt mutatja. *zu viel* = túl sok, itt azt jelzi, hogy több a kelleténél. A *zu Mittag essen* kifejezést egyben tanuld meg → ebédelni.')
note('zu Hause|nach Hause','Otthon vagy hazafelé?','*Ich bin zu Hause.* Otthon vagyok. Hol? → *zu Hause*.\n*Ich gehe nach Hause.* Hazamegyek. Hová? → *nach Hause*. A Hause végi e ezekben a régi, rögzült kifejezésekben maradt meg. A ház önmagában *das Haus*.')
note('und|aber|auch|aber auch','Hozzáadsz valamit vagy ellentétet jelzel?','*Deutsch und Englisch* = német és angol. Az *und* két dolgot kapcsol össze. *Ich lerne auch Englisch.* Angolul is tanulok. Az *auch* jelenti az „is” szót. Az *aber* egy fordulatot jelez. *Er spricht Deutsch, aber auch Englisch.* Németül beszél, de angolul is.')
note('am|am Abend|am Wochenende|der Mittag|der Abend|das Wochenende|im Moment','Mikor történik?','A német több helyen külön szót tesz az idő elé. *der Abend* = az este, *am Abend* = este. *das Wochenende* = a hétvége, *am Wochenende* = hétvégén. Az *am* az an dem rövidítése. *im Moment* = jelenleg, itt az in dem rövidül. Ezeket a párokat együtt tanuld meg.')
note('gern|sehr gern|nicht gern|sehr|wirklich','Hogyan mondod, hogy szeretsz valamit csinálni?','*Ich lese.* Olvasok. Tedd hozzá, hogy szívesen → *Ich lese gern.* Szeretek olvasni. *Sehr gern* = nagyon szívesen, *nicht gern* = nem szívesen. A *wirklich* azt emeli ki, hogy tényleg → *Liest du wirklich gern?* Tényleg szeretsz olvasni?')
note('oft|viel|oft / viel / auch|manchmal|meistens|lange|jeden Tag','Milyen gyakran, mennyit vagy meddig?','*Ich lese oft.* Gyakran olvasok, akár csak tíz percet. *Ich lese viel.* Sokat olvasok, akár egyetlen nap alatt. *Ich lese lange.* Sokáig olvasok. Gyakoriságot jelöl a *manchmal* (néha), *meistens* (legtöbbször) és *jeden Tag* (minden nap) is. Az utóbbiban a der Tag az ismétlődő időt jelöli, ezért a den Tag mintájára jeden Tag lesz.')
note('bis|bis elf Uhr|die Uhr','Hogyan jelölöd, meddig tart valami?','*elf* = tizenegy. Az időpontnál tedd utána az Uhr szót → *elf Uhr*, tizenegy óra. A magyar -ig a végére kerül, a német *bis* az elejére → *bis elf Uhr*, tizenegy óráig.')
note('als|beruflich|der Kellner','Mit dolgozol?','*Was machen Sie beruflich?* Mivel foglalkozik? A beruflich jelzi, hogy a munkádról van szó. A magyar „pincérként” végén van a -ként. Németül tedd az *als* szót a foglalkozás elé → *Ich arbeite als Kellner.* Pincérként dolgozom. Itt nem kell a der.')
note('mit|zusammen|Filme mit Jonas Berg','Együtt vagy valakivel?','*Wir lernen zusammen.* Együtt tanulunk. Ha megnevezed, kivel, a név elé *mit* kerül → *Ich lerne mit Anna.* Annával tanulok. A filmeknél *Filme mit Jonas Berg* olyan filmeket jelent, amelyekben ő szerepel.')
note('schon / wieder|gleich|runter','Mit tesz hozzá egyetlen szó?','*Er kommt.* Jön. *Er kommt schon.* Már jön. *Er kommt wieder.* Újra jön. *Er kommt gleich.* Mindjárt jön. *Er kommt runter.* Lejön. Az első három kiegészítés az időről vagy ismétlődésről szól, a runter az irányt adja meg.')
note('doch / oder?','Egyetértesz a tagadással?','*Du kommst nicht, oder?* Nem jössz, ugye? Az oder a végén megerősítést kér. Ha mégis mész, a tagadást így fordítod meg → *Doch, ich komme!* De igen, megyek!')
note('alles|natürlich|heftig','Mit változtat a mondaton?','*Ich verstehe alles.* Mindent értek. Mit? → alles. *Natürlich verstehe ich das.* Persze, hogy értem. A natürlich itt a beszélő véleménye. *Es regnet heftig.* Hevesen esik. Hogyan? → heftig. Ezekben a példákban nem a személyhez kell igazítani ezeket a szavakat.')
note('glücklich|wütend|weiß|klassisch / klassische','Egy név előtt áll a tulajdonság?','*Die Musik ist klassisch.* A zene klasszikus. A klassisch itt önmagában áll. *Klassische Musik* = klasszikus zene. Itt a die Musik elé kerül a tulajdonság, ezért kap e betűt. Az ist után az alapalakot használod → *Er ist glücklich* (boldog), *er ist wütend* (dühös), *das Hemd ist weiß* (az ing fehér).')
note('alten Leuten helfen|Leuten|alt / alten',...help)
note('Deutsch|Spanisch|Englisch|Deutsch / Englisch / Spanisch','Mit tanulsz, milyen nyelven beszélsz?','Magyarul „németül beszélek”. A németben itt elég a nyelv neve → *Ich spreche Deutsch.* Ha a nyelvet cseréled ki, az ige nem változik. *Ich spreche Englisch* (angolul beszélek), *ich spreche Spanisch* (spanyolul beszélek). A nyelv nevét itt nagybetűvel írd.')


const phrases={
'tennis spielen':'Tennis = tenisz, spielen = játszani. A német szó szerint „teniszt játszani” formában mondja, hogy teniszezni.',
'fußball spielen':'Fußball = foci. A focizni két szó → Fußball spielen, szó szerint focit játszani.',
'sport machen':'Sport = sport, machen = csinálni. A sportolni megfelelője itt két szó, Sport machen.',
'schwimmen gehen':'Az úszni és a menni két külön ige. A gehen igazodik hozzád, a schwimmen a végére kerül → Ich gehe schwimmen. Úszni megyek.',
'freunde treffen':'A treffen jelentése itt találkozni. Magyarul barátokkal, németül közvetlenül a barátokat nevezed meg, mit nélkül. Ich treffe Freunde.',
'die u-bahn nehmen':'A nehmen jelentése itt közlekedési eszközt választani. A die U-Bahn a metró. A kettő együtt annyit tesz, hogy metróval menni.',
'ein bad nehmen':'A das Bad egy fürdő. Az ein Bad nehmen egészben fürdőt venni. Az ein változatlan, mert a Bad a das csoportba tartozik.',
'ski fahren':'A Ski síléc, a fahren itt haladni. A kettő együtt síelni. Mondatban a fahren változik, a Ski marad → Ich fahre Ski.',
'ein buch lesen':'Mit olvasol? Egy könyvet. A das Buch miatt ein Buch marad akkor is, ha a könyvet olvasod.',
'ein t-shirt tragen':'Mit viselsz? Egy pólót. A das T-Shirt miatt itt is ein marad. A tragen ruhánál viselni.',
'gern pizza essen':'Az essen az evés, a Pizza az étel. A gern azt mutatja, hogy szívesen csinálod. Ich esse gern Pizza. Szeretek pizzát enni.'
}
const specials={
'Der Hund beißt den Mann.':dog,'Den Hund beißt der Mann.':dog,'beißt':dog,
'Er hat zwei Brüder.':[have,table['zwei Brüder']],
'Hast du ein Tablet?':[have,ask,step('Miért ein Tablet?','A táblagép *das Tablet*. Mi az, amid van? Egy táblagép. A das csoportban az ein itt is ein marad. A du miatt hast kell, a kérdés miatt ez kerül előre.')],
'Da drüben sehe ich einen Mann.':[table.da,order,role,object],
'Morgen fahre ich nach Paris.':[order,when],
'Basel liegt in der Schweiz.':[table.im],
'Wir gehen zu einem Fußballspiel.':[table.einem],
'Am Wochenende hilft er manchmal alten Leuten.':[order,help],
'Am Abend trifft er oft Freunde im Kaffeehaus.':[order,table.im],
'Er spricht natürlich Deutsch, aber auch Englisch und Spanisch.':[table.und,table.Deutsch],
'Er fährt auch gern Ski und schwimmt viel.':[step('Hány dolgot csinál Hans?','Kettőt. Síel és úszik. Az *und* (és) után ugyanarról az emberről beszélsz, ezért az er szót elég egyszer kimondani. A fahren és a schwimmen viszont külön-külön az er alakját kapja. *gern* = szívesen, *viel* = sokat.')],
'Wir joggen oft im Park und gehen auch oft schwimmen.':[step('Miért van három ige?','*Wir joggen* = kocogunk. *Wir gehen schwimmen* = úszni megyünk. Ugyanaz a csapat, ezért az und után elhagyhatod a második wir szót. A joggen és a gehen a mi alakja. A schwimmen azt mondja meg, mit megyünk csinálni.')],
'Es regnet.':[step('Ki csinálja, ha esik?','Magyarul elég annyi, hogy „esik”. A német időjárásról szóló mondatban a ki helyére egy *es* kerül. Ezt nem kell külön lefordítanod. Az es ugyanazt az igealakot kapja, mint az er.')],
'Nein, meine Freundin jobbt nicht im Moment.':[table.nein,table.mein,table.am],
'Jobbt Ihre Freundin auch?':[table.mein,ask],
'Was macht dein Bruder?':[table.dein,ask],
'Ich arbeite bei Google.':[table.bei],'Er arbeitet bei Radio Nord.':[table.bei],
'Sie geht sehr gern ins Fitnessstudio.':[table.gern,table.ins],
'Er isst zu Mittag meistens Sushi.':[table.zu,table.oft],
'Er sieht gern Filme mit Jonas Berg.':[table.mit,table.gern]
}
const pronouns=['ich','du','er','sie','es','wir','ihr','Sie','ich / er / sie']
const verbs=verbList.map(v=>{
 const {base,stem,root}=v
 const extra=/[dt]$|[fg]n$|tm$/.test(stem)?'e':''
 const du=root+extra+(/[sßxz]$/.test(root)?'t':'st')
 return {...v,extra,forms:[base,(base.endsWith('eln')?stem.slice(0,-2)+'l':stem)+'e',du,root+extra+'t',stem+extra+'t']}
})
function verbSteps(d,h){
 const tokens=norm(d).replaceAll('heissen','heißen').split(' ')
 const v=tokens.map(t=>verbs.find(v=>v.forms.includes(t))).find(Boolean)
 if(!v)return []
 const {base,meaning,root,stem,forms,extra}=v
 const pos=tokens.findIndex(t=>forms.includes(t)),f=tokens[pos]
 const plural=tokens.includes('wir')||tokens.includes('und')&&/^(carla|timo|sarah)/.test(tokens[0])||d.includes('Sie')&&f===base||d==='sie gehen'
 const i=phrases[norm(d)]?0:tokens.includes('ihr')?4:tokens.includes('du')?2:tokens.includes('ich')?1:plural?0:f===forms[3]&&tokens.length>1?3:forms.indexOf(f)
 const isList=d.includes(' / '),isBase=i===0&&!plural
 const reason=step('Miből indulsz ki?', '*'+base+'* = '+meaning+'. Ez a szótári alak. '+(isBase?'Ha csak a „mit csinálni?” kérdésre válaszolsz, ennyi elég. ':'')+'Vedd le a végéről a -'+base.slice(stem.length)+' részt. Marad *'+stem+'-*. Ezt a részt hívjuk tőnek.')
 const lines=[reason,step('Mi alapján választasz végződést?','Először azt kérdezd, ki végzi a cselekvést. A magyar szó vége is segít. „Lakom” → én (ich), „laksz” → te (du), „lakik” → ő (er, sie vagy es), „laktok” → ti (ihr). Ha csak egy név áll ott, keresd az ő alakját, több névnél az ők alakját.')]
 if(/^(Peter|Carla|Sarah|Timo|Magda)|Freundin|dein Bruder|Basel/.test(d))lines.push(names)
 if(f===base&&tokens.length===1)lines.push(step('Miért lehet több jó fordítás?', 'Az alapalak és a mi, ők, Ön mellett használt alak itt egyformán néz ki. *'+base+'* önmagában a szótári alak. A *wir '+base+'* már azt mondja el, mit teszünk mi.'))
 if(!i&&!isBase)lines.push(step('Miért pont ez az alak?',(tokens.includes('wir')?'A wir jelentése mi.':d.includes('Sie')?'A nagybetűs Sie itt magázás.':'Itt több emberről beszélsz.')+' A mi, ők és a magázó Ön mellett az alak itt megegyezik a szótári alakkal → *'+base+'*.'))
 if(extra)lines.push(quick)
 if(/[sßxz]$/.test(root))lines.push(hiss)
 if(/e[rl]n$/.test(base))lines.push(short)
 if(root!==stem)lines.push(change,step('Mi változik ennél a szónál?','Tanuld meg párban → *'+base+' – er '+forms[3]+'*. A du és az er mellett *'+stem+' → '+root+'*. Az ich és az ihr mellett az eredeti '+stem+' marad.'))
 const formsText=['ich','du','er','ihr'].map((p,j)=>{
 const s=j===0?forms[1].slice(0,-1):j===3?stem:root
 const end=forms[j+1].slice(s.length)
 return p+' → '+s+' + '+end+' = *'+p+' '+forms[j+1]+'*'
 })
 lines.push(step('Hogyan áll össze a szó?',(i>0&&!isList&&tokens.length>1?'Itt ezt keresd → '+['','én (ich)','te (du)','ő (er, sie, es)','ti (ihr)'][i]+'. ':'')+'A szokásos végek sorrendben -e, -st, -t, -t. Nézd meg, itt mi marad meg belőlük.\n'+formsText.join('\n')+'\nMi, ők, Ön → *wir, sie, Sie '+base+'*.'))
 if(forms[2]===forms[3]||forms[3]===forms[4])lines.push(step('Elég csak a szó végét nézned?',forms[2]===forms[3]?'A *du '+forms[2]+'* és az *er '+forms[3]+'* ugyanúgy hangzik az ige helyén. A du vagy az er dönti el, kiről van szó.':'Az *er '+forms[3]+'* és az *ihr '+forms[4]+'* igéje azonos. A személyt a mellette álló szó vagy a magyar feladat árulja el.'))
 return lines
}
function build(d,h){
 if(/^(neu|ein.* (neu|schön|intelligent)|-er|intelligent|schön|das Adjektiv)/.test(d))return adjective(d)
 if(/^(ein(e)? |Ich sehe |d(er|ie|as) )/.test(d)&&nouns[d.split(' ').pop()]&&d!=='ein Mann')return nounSteps(d)
 if(/arbeitete|gearbeitet|Perfekt|Präteritum|^ge-/.test(d))return [past,pastBuild]
 if(/^(der|die|das|der Artikel|das Nomen|ein|eine)$/.test(d))return [group,one,object]
 if(/^(einen|den|einen Mann|der Nominativ|der Akkusativ)$/.test(d))return [group,role,object,step('Hogyan mondod, hogy „látok egy férfit”?','A férfi *der Mann*. Egy férfi → *ein Mann*. Kit látok? A der csoport miatt ein → einen. A látok németül ich sehe. Együtt → *Ich sehe einen Mann.*')]
 if(/^(ich habe|haben|hat \/ hast|habe|er hat)$/.test(d))return [have,past]
 if(pronouns.includes(d))return [person,regular,sie,step('Miért es?', 'A *das Fenster* helyett mondhatod, hogy *es*. Das Fenster ist neu. Es ist neu. Az ablak új. Új. Az es itt az ablakra utal.')]
 if(/^(-|komm-|leb-|das Verb|das Präsens|der Infinitiv|der Stamm|die Endung|die finite)/.test(d))return [person,regular,step('Mit jelentenek ezek a nevek?','A *wohnen* (lakni) egy ige, németül Verb. A szótári alak neve Infinitiv. A *wohn-* a tő (Stamm). A *du wohnst* végén az -st a végződés (Endung). A személyhez már hozzáigazított wohnst a ragozott igealak (finite Verbform). A jelen idő neve Präsens.'),...['-est','-et'].includes(d)?[quick]:d.includes('-n')||d.includes('-ern')?[short]:[]]
 if(/^(es regnet|regnen)[.]?$/i.test(d))return [...specials['Es regnet.'],step('Honnan jön az -et?', 'A *regnen* jelentése esni, ha az esőről beszélünk. Levesszük az -en részt → regn. Az es mellé t kell. A gn után közbeiktatunk egy e betűt a kiejtés miatt → *regn + e + t*. Együtt *Es regnet.* Esik az eső.')]
 if(d==='ich / er / sie')return [person,regular,sie]
 if(d==='ein Mann')return [group,one,table[d]]
 if(d==='sie gehen')return [person,regular,sie,step('Melyik illik a „mennek” szóhoz?','A gehen jelentése menni. Egy nő esetén *sie geht*, több embernél *sie gehen*. A magyar többes szám dönti el, melyikre van szükséged.')]
 if(d==='doch / oder?')return [table[d],ask]
 if(d==='die Schweiz')return [group,table.im,step('Miért nem egyszerűen in Schweiz?','Az országok többsége névelő nélkül áll → *in Italien* (Olaszországban). Svájc kivétel. Együtt jegyezd meg → *die Schweiz*, *in der Schweiz*.')]
 if(d==='die Straße / die Strasse'||d==='heißen / heissen')return [step('Miért látod kétféleképpen leírva?','Németországban és Ausztriában *Straße* (utca) és *heißen* (valahogy hívják). Svájcban a ß helyén ss áll → *Strasse*, *heissen*. Ugyanazt jelentik. A ß kiejtése magyar sz.'),...d.startsWith('die')?[group]:verbSteps(d,h)]
 if(d.startsWith('der Tag /')||d.startsWith('das E-Book /')||/^die (Freunde|Leute|Kriminalromane|Filme)$/.test(d)){
 const pair={'die Freunde':'der Freund → die Freunde','die Leute':'egy ember → ein Mensch, emberek → Leute','die Filme':'der Film → die Filme','die Kriminalromane':'der Kriminalroman → die Kriminalromane'}[d]||d.replace(' / ',' → ')
 return [step('Egy vagy több?', '*'+pair+'*. Az első egyet jelöl, a második többet. A Leute szót eleve több emberre használjuk.'),step('Miért die?','Egyetlen dolognál a die a nőnemet mutathatja. Több dolog megnevezésekor mindhárom csoporthoz die jár. A szó végét külön tanuld meg, például *der Film → die Filme*, de *das E-Book → die E-Books*.')]
 }
 const result=[...(specials[d]||[])]
 if(table[d])result.push(table[d])
 if(d==='weil'||d.startsWith('weil '))result.unshift(order)
 if(d==='meinen')result.unshift(role)
 if(['mein','meinen','meine','dein','Ihre','sein','einer','einem'].includes(d))result.unshift(group,one)
 if(d==='wo'||d==='woher'||d==='was'||d==='wie'||d==='welche')result.push(ask)
 if(d==='alten Leuten helfen')result.push(...verbSteps('helfen',h))
 if(d==='Öffnen Sie das Fenster!')result.push(object)

 if(['Wien','Basel','Köln','Berlin','Paris','London','Frankfurt','Österreich','Italien','Süddeutschland'].includes(d))result.push(step('Hogyan használod ezt a nevet?', '*in '+d+'* → hol vagyok?\n*aus '+d+'* → honnan jövök?\n*nach '+d+'* → hová utazom? A név mindháromszor azonos.'))
 if(/^d(er|ie|as) [^ ]+$/.test(d)){
 const [a,n]=d.split(' '),det=a==='die'?'eine':'ein'
 return [...result,group,step('Mit használhatsz fel ebből később?','*'+d+'* → a '+a+' csoportba tartozik. '+(/Sport|Tennis|Badminton|Fußball$|Physik|Chemie|Medizin|Musik|Schweiz|Leute/.test(n)?'A szótári névelőt nem kell minden mondatban kimondani. Például *Ich spiele Tennis* (teniszezem), *ich studiere Medizin* (orvostanhallgató vagyok).':'Amikor csak egyet nevezel meg, '+a+' helyett '+det+' kell → *'+det+' '+n+'*. Ha már tudjuk, melyikről van szó, visszatér a *'+a+'*.')),one]
 }
 if(phrases[norm(d)])result.push(step('Miért több szó magyarul vagy németül?',phrases[norm(d)]))
 if(d.endsWith('?'))result.push(ask)
 if(d==='Und was machen Sie beruflich?')result.push(table.beruflich)
 if(d.includes('im Stadtzentrum'))result.push(table.im)
 if(d==='Er studiert Medizin.'||d==='Ich studiere Physik.')result.push(step('Miért nincs itt a die?', 'A szótárban *die Medizin* és *die Physik* áll. Amikor azt mondod meg, mit tanulsz az egyetemen, a szak nevét névelő nélkül tedd a studieren mellé. *Ich studiere Medizin.* Orvosnak tanulok.'))
 if(/^(Wo|Und wo)|aus (Wien|Süddeutschland|London)|in Berlin/.test(d))result.push(when)
 if(d.includes('heiß')||d.includes('heißen'))result.push(step('Miért nem szó szerint fordítjuk a „hívnak” szót?', 'Magyarul azt kérdezed, hogy téged hogyan hívnak. Németül te vagy az, aki a nevet viseli. Ezért *Wie heißt du?* A válaszban már magamról beszélek → *Ich heiße Anna.* Annának hívnak.'))
 if(d.includes('U-Bahn')&&d.includes('nimmt'))result.push(step('Miért a nehmen kell ide?',phrases['die u-bahn nehmen']))
 if(d.includes('drei Tage'))result.push(step('Miért Tage?', 'Egy nap → der Tag. Több nap → die Tage. A német a három után is megtartja a többes alakot → *drei Tage*. Itt az egész kifejezés a „meddig?” kérdésre válaszol.'))
 if(/gern/.test(d)&&!result.length)result.push(table.gern)
 if(/^(Sie |sie )/.test(d))result.push(sie)
 if(d==='Sie spielen Tennis.'||d==='Sie spielt Tennis.')result.push(step('Miért kell a spielen?',phrases['tennis spielen']))
 if(d.includes('spielen Fußball'))result.push(step('Miért kell a spielen?',phrases['fußball spielen']))
 if(d==='Er trägt ein T-Shirt.')result.push(step('Mit visel?',phrases['ein t-shirt tragen']))
 if(d==='Sie liest ein Buch.')result.push(step('Miért ein?',phrases['ein buch lesen']))
 if(d==='er fährt Ski'||d==='ich fahre Ski')result.push(step('Mit jelent a Ski a fahren mellett?',phrases['ski fahren']))
 if(!table[d]&&!dog.includes(result[0])&&!d.startsWith('Hast'))result.push(...verbSteps(d,h))
 if(result.length)return [...new Set(result)]
 return [step('Honnan tudod, hogy ez egy név?',d==='Herr'||d==='Maier'?'A Herr jelentése úr, a Maier családnév. Magyarul Maier úr, németül megfordul → *Herr Maier*. Ha róla beszélsz, egy emberről van szó.':'A példában a név megmondja, kiről van szó. A nevet egyben jegyezd meg. A nagy kezdőbetű önmagában kevés a felismeréshez, mert a tárgyak nevét is nagybetűvel írjuk.'),names,step('Hogy próbáld ki?', '*'+(d==='Herr'?'Herr Maier':d.split(' / ')[0])+' wohnt hier.* Egy ember lakik itt, ezért a wohnen végéről levesszük az -en részt, és t kerül a helyére.')]
}



const chapters=[
 [[group,one],[person,regular],dog,[group,one,role,object],adjective('ein neues Fenster'),[order,ask,table.weil],[table.heute,past,pastBuild]],
 [[person,regular],[ask,step('Hogyan válaszolj?','*Wo wohnst du?* Hol laksz? A kérdező téged szólít meg. Amikor magadról válaszolsz, a du helyére ich kerül. Ezzel együtt az -st helyett -e kell → *Ich wohne in Berlin.* Berlinben lakom.'),when],[names,person,regular],[person,sie,regular],[person,regular,step('Próbáld meg előbb magadtól','A trinken jelentése inni. Hogyan mondod, hogy „ti isztok”? Először keresd meg a „ti” szót → ihr. Vedd le az -en végét → trink. Az ihr mellett t kell → *ihr trinkt*.')]],
 [[person,regular,quick],[person,regular,hiss],[person,short],[person,change,...verbSteps('er spricht').slice(-2)],[names,...build('Er fährt auch gern Ski und schwimmt viel.'),step('És az úszás?', 'A schwimmen töve schwimm. Ennél nincs betűcsere, csak hozzáteszed a t végződést → *er schwimmt*. Együtt → *Er fährt auch gern Ski und schwimmt viel.* Szívesen síel is, és sokat úszik.')],[order,...build('Am Wochenende hilft er manchmal alten Leuten.'),step('Rakd össze az egészet','Mikor? Am Wochenende. Mit csinál? Hilft. Ki? Er. Milyen gyakran? Manchmal. Kinek? Alten Leuten.\n*Am Wochenende hilft er manchmal alten Leuten.* Hétvégén néha idős embereknek segít.')]]
]
function render(title,steps){
 const rich=s=>escapeText(s).replace(/\*([^*]+)\*/g,'<strong>$1</strong>').replaceAll('\n','<br>')
 return '<details class="plain"><summary>'+escapeText(title)+'</summary><div class="simple">'+[...new Set(steps)].map(([q,a],i)=>'<p><b>'+(i+1)+'. '+escapeText(q)+'</b>'+rich(a)+'</p>').join('')+'</div></details>'
}
function panel(d,h,title='Miért így van?'){
 const steps=build(d,h)
 const meaning=String(h).split('\n')[0]
 if(steps.length===1){
 const [q,a]=steps[0]
 const pieces=a.split(/(?<=\.) (?=[A-ZÁÉÍÓÖŐÚÜŰ])/u)
 if(pieces.length>1&&!pieces[0].endsWith('?'))steps.splice(0,1,step(q,pieces.shift()),step('Hogyan használod?',pieces.join(' ')))
 }
 return render(title,[...steps,step('Mit vigyél magaddal ebből a példából?', '*'+d+'* – '+meaning)])
}
return {panel,build,chapter:(n,i)=>render('Magyarázat hétköznapi nyelven',chapters[n][i])}
})()
