const titles=['1. Német alapok','2. Jelen idő és hétköznapi igék','3.1 Végződések','3.2 Betűcsere az igékben','3.3 Hans bemutatkozik','3.4 Mondatok fordítása']
const decks=[[],[["kommen","jönni; jövünk, jönnek; Ön jön, Önök jönnek","kommen"],["komme","jövök","komme"],["kommst","jössz","komszt"],["kommt","jön; jöttök","komt"],["wohnen","lakni; lakunk, laknak; Ön lakik, Önök laknak","vónen"],["wohne","lakom","vóne"],["wohnst","laksz","vónszt"],["wohnt","lakik; laktok","vónt"],["hören","hallani; hallunk, hallanak; Ön hall, Önök hallanak; zenét hallgatni; Ön hallgat","hőren"],["höre","hallok; zenét hallgatok","hőre"],["hörst","hallasz; zenét hallgatsz","hőrszt"],["hört","hall; hallotok","hőrt"],["lernen","tanulni; a példában tanulunk; Ön tanul","lernen"],["lerne","tanulok","lerne"],["lernst","tanulsz","lernszt"],["studieren","egyetemen tanulni; Ön egyetemen tanul","studíren"],["studiere","egyetemen tanulok","studíre"],["studierst","egyetemen tanulsz","studírszt"],["denken","gondolni, gondolkodni","denken"],["arbeitete","dolgoztam vagy dolgozott","árbájtete"],["gearbeitet","a „dolgozni” múlt idejű mondatban használt alakja","geárbájtet"],["ich habe gearbeitet","dolgoztam","ih hábe geárbájtet"],["jobben","alkalmi munkát végezni; itt: egyetem mellett dolgozni; Ön dolgozik","dzsobben"],["jobbe","dolgozom (itt: egyetem mellett)","dzsobbe"],["jobbst","dolgozol (itt: egyetem mellett)","dzsopszt"],["leben","élni","lében"],["lebe","élek (én)","lébe"],["schlafen","aludni","sláfen"],["waschen","mosni","vasen"],["essen","enni","eszen"],["trinken","inni; Ön iszik","trinken"],["trinke","iszom","trinke"],["trinkst","iszol","trinkszt"],["trinkt","iszik (ő), isztok (ti)","trinkt"],["morgen","holnap","morgen"],["heute","ma","hojte"],["heute Morgen","ma reggel","hojte morgen"],["gestern","tegnap","gesztern"],["gerade","éppen most","geráde"],["zwei","kettő, két","cváj"],["und","és","unt"],["weil","mert","vájl"],["nicht","nem","niht"],["jetzt","most","ject"],["der Moment","a pillanat","dér momént"],["im","a …-ban, a …-ben; két szó összevonva","im"],["im Moment","jelenleg, most","im momént"],["gern","szívesen, örömmel","gern"],["nicht gern","nem szívesen","niht gern"],["ja","igen","já"],["als","-ként; például pincérként","alsz"]],[["arbeiten","dolgozni","árbájten"],["du arbeitest","te dolgozol","dú árbájteszt"],["er arbeitet","ő dolgozik","ér árbájtet"],["tanzen","táncolni","tancen"],["du tanzt","te táncolsz","dú tanct"],["heißen","valamilyen nevet viselni","hájszen"],["du heißt","téged hívnak","dú hájszt"],["reisen","utazni","rájzen"],["du reist","te utazol","dú rájszt"],["googeln","Google-ben keresni","gúgeln"],["ich google","én rákeresek","ih gúgle"]],[["fahren","utazni","fáren"],["du fährst","te utazol","dú férszt"],["er fährt","ő utazik","ér fért"],["schlafen","aludni","sláfen"],["du schläfst","te alszol","dú sléfszt"],["er schläft","ő alszik","ér sléft"],["tragen","vinni, viselni","trágen"],["du trägst","te viselsz","dú trékszt"],["er trägt","ő visel","ér trékt"],["waschen","mosni","vasen"],["du wäschst","te mosol","dú vest"],["er wäscht","ő mos","ér vest"],["essen","enni","eszen"],["du isst","te eszel","dú iszt"],["er isst","ő eszik","ér iszt"],["geben","adni","gében"],["du gibst","te adsz","dú gipszt"],["er gibt","ő ad","ér gipt"],["helfen","segíteni","helfen"],["du hilfst","te segítesz","dú hilfszt"],["er hilft","ő segít","ér hilft"],["nehmen","venni, elvenni","némen"],["du nimmst","te veszel","dú nimszt"],["er nimmt","ő vesz","ér nimt"],["sprechen","beszélni","sprehen"],["du sprichst","te beszélsz","dú sprihszt"],["er spricht","ő beszél","ér spriht"],["treffen","találkozni","treffen"],["du triffst","te találkozol","dú trifszt"],["er trifft","ő találkozik","ér trift"],["lesen","olvasni","lézen"],["du liest","te olvasol","dú líszt"],["er liest","ő olvas","ér líszt"],["sehen","látni","zéen"],["du siehst","te látsz","dú zíszt"],["er sieht","ő lát","ér zít"],["gehen","menni; megyünk, mennek","géen"],["bleiben","maradni","blájben"],["stehen","állni","stéen"],["schreiben","írni","srájben"],["trinken","inni; Ön iszik","trinken"],["schwimmen","úszni","svimmen"],["singen","énekelni","zingen"],["kommen","jönni; jövünk, jönnek; Ön jön, Önök jönnek","kommen"]],[["heißen","valamilyen nevet viselni","hájszen"],["ich heiße","engem úgy hívnak, hogy…","ih hájsze"],["er heißt","őt úgy hívják, hogy…","ér hájszt"],["ich komme aus Wien","Bécsből jövök","ih komme ausz vín"],["er kommt aus Wien","Bécsből jön","ér komt ausz vín"],["ich arbeite","dolgozom","ih árbájte"],["er arbeitet","dolgozik","ér árbájtet"],["ich esse","eszem","ih esze"],["er isst","eszik","ér iszt"],["ich spreche","beszélek","ih sprehe"],["er spricht","beszél","ér spriht"],["ich lese","olvasok","ih léze"],["er liest","olvas","ér líszt"],["Ski fahren","síelni","sí fáren"],["ich fahre Ski","síelek","ih fáre sí"],["er fährt Ski","síel","ér fért sí"],["ich schwimme","úszom","ih svimme"],["er schwimmt","úszik","ér svimt"],["ich sehe Filme","filmeket nézek","ih zée filme"],["er sieht Filme","filmeket néz","ér zít filme"],["ich schlafe","alszom","ih sláfe"],["er schläft","alszik","ér sléft"],["reisen","utazni","rájzen"],["ich reise","utazom","ih rájze"],["er reist","utazik","ér rájszt"],["ich treffe","találkozom valakivel","ih trefe"],["er trifft","találkozik valakivel","ér trift"],["ich helfe","segítek","ih helfe"],["er hilft","segít","ér hilft"],["Hans Homann","a műsorvezető neve","hansz hóman"],["Wien","Bécs","vín"],["das Radio","a rádió","dasz rádió"],["Radio Ö24","az Ö24 rádióadó","rádió ő fíruntcvancih"],["bei Radio Ö24","az Ö24 rádiónál","báj rádió ő fíruntcvancih"],["Englisch","angolul, angol nyelv","englis"],["Michael Keaton","a színész neve","májkel kíten"],["das Kaffeehaus","a kávéház","dasz kaféhausz"],["im Kaffeehaus","a kávéházban","im kaféhausz"],["der Mittag","a dél, a nap közepe","dér miták"],["zu Mittag","ebédre, ebédidőben","cú miták"],["meistens","legtöbbször, általában","májsztensz"],["oft","gyakran","oft"],["lange","sokáig","lange"],["am","időpont előtt itt az „an dem” rövid alakja","am"],["der Abend","az este","dér ábent"],["am Abend","este, esténként","am ábent"],["das Wochenende","a hétvége","dasz vohenende"],["am Wochenende","hétvégén","am vohenende"],["manchmal","néha","manh mál"],["das Sushi","a szusi","dasz szúsi"],["der Kriminalroman","a krimi, a bűnügyi regény","dér kriminálromán"],["die Kriminalromane","a krimik, a mondatban krimiket","dí kriminálrománe"],["der Ski","a síléc","dér sí"],["der Film","a film","dér film"],["die Filme","a filmek, a mondatban filmeket","dí filme"],["der Freund","a barát","dér frojnt"],["die Freunde","a barátok","dí frojnde"],["Freunde treffen","barátokkal találkozni","frojnde treffen"],["alt / alten","idős / idős, amikor azt mondjuk, kinek segítünk","alt / alten"],["die Leute","az emberek","dí lojte"],["Leuten","embereknek","lojten"],["alten Leuten helfen","idős embereknek segíteni","alten lojten helfen"],["natürlich","természetesen","natűrlih"],["aber","de","áber"],["auch","is","auh"],["aber auch","de … is","áber auh"],["viel","sok, sokat","fíl"],["mit","-val, -vel","mit"],["Filme mit Michael Keaton","filmek, amelyekben Michael Keaton szerepel","filme mit májkel kíten"]],[["sie liest","ő olvas (egy lány vagy nő)","zí líszt"],["Peter spricht","Péter beszél","péter spriht"],["wir sprechen","mi beszélünk","vír sprehen"],["Magda isst gern","Magda szívesen eszik","magda iszt gern"],["ich treffe Nadine","találkozom Nadine-nal","ih trefe nadín"],["sie nimmt","ő igénybe veszi, itt metróval megy","zí nimt"],["die U-Bahn nehmen","metróval menni","dí úbán némen"],["er trägt","ő visel valamit","ér trékt"],["regnen","esni (az eső)","régnen"],["es regnet","esik az eső","esz régnet"],["das Buch","a könyv","dasz búh"],["ein Buch lesen","egy könyvet olvasni","ájn búh lézen"],["die Pizza","a pizza","dí pica"],["gern Pizza essen","szeretni pizzát enni","gern pica eszen"],["die U-Bahn","a metró","dí úbán"],["das T-Shirt","a póló","dasz tísört"],["ein T-Shirt tragen","egy pólót viselni","ájn tísört trágen"],["Peter","Péter","péter"],["Magda","Magda","magda"],["Nadine","Nadine (női név)","nadín"]]]
const firstWords=words,firstRules=rules
const tasks=[
[],
['Ich ___ in Berlin.|wohne|wohnst|wohnt|Magadról beszélsz, ezért -e a vége.|én/lakom/-ben/Berlin|ih/vóne/in/berlín|Berlinben lakom.',
'Wo ___ du?|wohnst|wohnt|wohne|Te laksz, ezért -st kell.|hol/laksz/te|vó/vónszt/dú|Hol laksz?',
'Wir ___ Deutsch.|lernen|lernt|lernst|Mi tanulunk, ezért -en kell.|mi/tanulunk/németül|vír/lernen/dojcs|Németül tanulunk.'],
['Du ___ viel.|arbeitest|arbeitst|arbeitet|A t után plusz e kell az -st elé.|te/dolgozol/sokat|dú/árbájteszt/fíl|Sokat dolgozol.',
'Du ___ gern.|tanzt|tanzst|tanze|A z után már csak t kell.|te/táncolsz/szívesen|dú/tanct/gern|Szeretsz táncolni.',
'Wie ___ du?|heißt|heißst|heißen|Az ß után csak t kell.|hogyan/hívnak/téged|ví/hájszt/dú|Hogy hívnak?',
'Du ___ oft.|reist|reisst|reise|A szótő s-re végződik, csak t kell.|te/utazol/gyakran|dú/rájszt/oft|Gyakran utazol.',
'Ich ___ alles.|google|googelt|googelst|Az én alakban kiesik a belső e.|én/rákeresek/mindenre|ih/gúgle/alesz|Mindenre rákeresek.'],
[],
['Er ___ Hans Homann.|heißt|heiße|heißen|Egy férfiról mesélsz. A heiß után t kell.|ő/a neve/Hans/Homann|ér/hájszt/hansz/hóman|Hans Homann a neve.',
'Er ___ aus Wien.|kommt|komme|kommst|Hans egy ember, ezért t kell.|ő/jön/-ből/Bécs|ér/komt/ausz/vín|Bécsből jön.',
'Er ___ bei Radio Ö24.|arbeitet|arbeite|arbeitest|Az arbeit végén t van, ezért -et kell.|ő/dolgozik/-nál/rádió/Ö24|ér/árbájtet/báj/rádió/ő fíruntcvancih|Az Ö24 rádiónál dolgozik.',
'Er ___ zu Mittag meistens Sushi.|isst|esse|esst|Az essen elején az e i-re változik.|ő/eszik/-re/ebéd/legtöbbször/szusit|ér/iszt/cú/miták/májsztensz/szúsi|Ebédre legtöbbször szusit eszik.',
'Er ___ natürlich Deutsch, aber auch Englisch und Spanisch.|spricht|spreche|sprecht|Az ő alakban e helyett i van.|ő/beszél/természetesen/németül/de/is/angolul/és/spanyolul|ér/spriht/natűrlih/dojcs/áber/auh/englis/unt/spánis|Természetesen beszél németül, de angolul és spanyolul is.',
'Er ___ gern Kriminalromane.|liest|lese|lest|Az e helyére ie kerül.|ő/olvas/szívesen/krimiket|ér/líszt/gern/kriminálrománe|Szeret krimiket olvasni.',
'Er ___ auch gern Ski und schwimmt viel.|fährt|fahre|fahrt|Az a helyére ä kerül. A síelést két szóval mondod.|ő/megy/is/szívesen/síelni/és/úszik/sokat|ér/fért/auh/gern/sí/unt/svimt/fíl|Síelni is szeret, és sokat úszik.',
'Er ___ viel.|schwimmt|schwimme|schwimmen|A szó belseje marad, az ő alak végére t kerül.|ő/úszik/sokat|ér/svimt/fíl|Sokat úszik.',
'Er ___ gern Filme mit Michael Keaton.|sieht|sehe|seht|Az e helyére ie kerül.|ő/néz/szívesen/filmeket/-val/Michael/Keaton|ér/zít/gern/filme/mit/májkel/kíten|Szereti Michael Keaton filmjeit.',
'Er ___ oft lange.|schläft|schlafe|schlaft|Az a helyére ä kerül.|ő/alszik/gyakran/sokáig|ér/sléft/oft/lange|Gyakran sokáig alszik.',
'Er ___ gern.|reist|reise|reisen|A reis után t kell.|ő/utazik/szívesen|ér/rájszt/gern|Szeret utazni.',
'Am Abend ___ er oft Freunde im Kaffeehaus.|trifft|treffe|trefft|Az este áll elöl. Utána az ige jön, benne e helyett i.|az adott időben/este/találkozik/ő/gyakran/barátokkal/a …-ban/kávéház|am/ábent/trift/ér/oft/frojnde/im/kaféhausz|Este gyakran találkozik barátokkal a kávéházban.',
'Am Wochenende ___ er manchmal alten Leuten.|hilft|helfe|helft|Az ő alakban e helyett i áll.|a …-n/hétvége/segít/ő/néha/idős/embereknek|am/vohenende/hilft/ér/manh mál/alten/lojten|Hétvégén néha idős embereknek segít.'],
['Sie ___ ein Buch.|liest|lese|lesen|Egy nőről van szó. Az e helyére ie kerül.|ő/olvas/egy/könyvet|zí/líszt/ájn/búh|Egy könyvet olvas.',
'Peter ___ Deutsch und Englisch.|spricht|sprechen|sprecht|Péter egy ember, ezért e helyett i áll.|Péter/beszél/németül/és/angolul|péter/spriht/dojcs/unt/englis|Péter németül és angolul beszél.',
'Wir ___ Deutsch und Spanisch.|sprechen|spricht|sprecht|A mi alakban megmarad az e.|mi/beszélünk/németül/és/spanyolul|vír/sprehen/dojcs/unt/spánis|Németül és spanyolul beszélünk.',
'Magda ___ gern Pizza.|isst|esse|esst|Magda egy ember. Az e i-re változik.|Magda/eszik/szívesen/pizzát|magda/iszt/gern/pica|Magda szeret pizzát enni.',
'Ich ___ Nadine.|treffe|trifft|treffen|Az én alakban az e megmarad.|én/találkozom/Nadine-nal|ih/trefe/nadín|Találkozom Nadine-nal.',
'Sie ___ die U-Bahn.|nimmt|nehme|nehmt|Az ő alakban a nehm helyére nimm kerül.|ő/igénybe veszi/a/metrót|zí/nimt/dí/úbán|Metróval megy.',
'Er ___ ein T-Shirt.|trägt|trage|tragt|Az a helyére ä kerül.|ő/visel/egy/pólót|ér/trékt/ájn/tísört|Egy pólót visel.',
'Es ___.|regnet|regnt|regnen|A regn után egy e segít kimondani a t-t.|időjárást jelöl/esik az eső|esz/régnet|Esik az eső.']
]
let lesson=Number(localStorage.getItem('selectedLesson'))||0
function selectLesson(n){
 lesson=n
 localStorage.setItem('selectedLesson',n)
 mode=0
 reverse=false
 page=0
 loadLesson()
 begin()
}
function loadLesson(){
 key='szolam-'+(lesson+1)
 historyMap=JSON.parse(localStorage.getItem(key)||'{}')
 words=lesson?decks[lesson].map(x=>[...x,'','📖']):firstWords
 extendCards()
 rules=lesson?tasks[lesson].map(line=>{
 const [q,a,b,c,why,meaning,sound,hu]=line.split('|')
 const de=q.split(' (')[0].replace('___',a)
 return [lesson===5?hu+' '+q:q,a,b,c,why,de,hu,sound.replaceAll('/',' '),meaning.split('/'),sound.split('/')]
 }):firstRules
 if(lesson===3)rules=words.filter(x=>x[0].startsWith('du ')).map((x,i)=>{
 const base=words[i*3],shift=i<4?'a → ä':i<10?'e → i':'e → ie'
 return [base[0]+' – '+x[1]+'. Mi változik?',shift,...['a → ä','e → i','e → ie'].filter(y=>y!==shift),base[0]+' és '+x[0]+'. Figyeld a szó belsejét.',...x.slice(0,3),['te',x[1].slice(3)],x[2].split(' ')]
 })
 if(lesson===3){
 const stable=['bleibst','schreibst','gehst','schwimmst','singst','stehst','trinkst','kommst']
 const sounds=['blájpszt','srájpszt','gészt','svimszt','zingszt','stészt','trinkszt','komszt']
 const meanings=['maradsz','írsz','mész','úszol','énekelsz','állsz','iszol','jössz']
 words.slice(36,44).sort((a,b)=>stable.indexOf(a[0].slice(0,-2)+'st')-stable.indexOf(b[0].slice(0,-2)+'st')).forEach((x,i)=>rules.splice(2*i,0,[x[0]+' – du '+stable[i]+'. Mi változik a szó belsejében?','Semmi','e → i','a → ä','A szó vége változik, a belső magánhangzó marad.','du '+stable[i],'te '+meanings[i],'dú '+sounds[i],['te',meanings[i]],['dú',sounds[i]]]))
 }
}
function picker(){
 return '<label>Gyakorlás kiválasztása <select onchange="selectLesson(this.selectedIndex)">'+titles.map((t,i)=>'<option '+(i===lesson?'selected':'')+'>'+t+'</option>').join('')+'</select></label>'
}

function extraParts(x,grammar){
 const de=grammar?x[5]:x[0]
 if(!grammar&&!de.includes(' '))return '<div class="parts"><em>'+x[2]+'</em></div>'
 const map={ich:'én',du:'te',er:'ő',sie:'ő',wir:'mi',die:'a',das:'a',der:'a',ein:'egy',aus:'-ből',Wien:'Bécs',komme:'jövök',kommt:'jön',fahre:'megyek',fährt:'megy',Ski:'síelni',sehe:'nézek',sieht:'néz',Filme:'filmeket',zu:'-re',Mittag:'ebéd',am:'a …-n',Abend:'este',Wochenende:'hétvége',im:'a …-ban',Kaffeehaus:'kávéház',Freunde:'barátokkal',treffen:'találkozni',alten:'idős',Leuten:'embereknek',helfen:'segíteni',aber:'de',auch:'is',mit:'-val',isst:'eszik',gern:'szívesen',treffe:'találkozom',Nadine:'Nadine-nal',nehmen:'igénybe venni','U-Bahn':'metrót',Buch:'könyvet',lesen:'olvasni',Pizza:'pizzát',essen:'enni',tragen:'viselni','T-Shirt':'pólót',es:'az',regnet:'esik az eső',bei:'-nál',Radio:'rádió',nicht:'nem',in:'-ben',Berlin:'Berlin',heute:'ma',Morgen:'reggel',Sport:'sportot',machen:'csinálni',als:'-ként',Kellner:'pincér'}
 const tokens=de.split(' ')
 const sounds=grammar?x[9]:x[2].replace('ő fíruntcvancih','ő fíruntcvancih').split(' ')
 const hu=grammar?x[8]:tokens.map((t,i)=>map[t]||((i===1&&tokens.length===2)?x[1].replace(/^(te |ő |én |mi )/,''):t))
 return '<div class="parts">'+tokens.map((t,i)=>'<div><b>'+t+'</b><span>'+hu[i]+'</span><em>'+(sounds[i]||'')+'</em></div>').join('')+'</div>'
}






