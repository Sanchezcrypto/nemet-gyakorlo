const {acceptWriting,writingHelp,writingPrompt,alternatives,matchWriting}=(()=>{
const hints={
 Ulrike:'Női név · U… (ulríke)',Pia:'Női név · P… (pía)',Siemens:'Cégnév · S… (zímensz)',Maier:'Családnév · M… (máj­er, ai-val)', 'Jonas Berg':'A színész neve (jónász berk)','Hans Weber':'A műsorvezető neve (hansz véber)',
 nicht:'nem · amikor tagadod, hogy valamit csinálsz',sein:'lenni (a szótári alak)', ist:'ő van · csak az igét írd le (mindhárom nemnél azonos)',gearbeitet:'dolgoztam · mi hiányzik? Ich habe ___ .',Ihre:'Az Ön anyja · ___ Mutter (magázva)', 'alt / alten':'idős / idős embereknek · írd be mindkét hiányzó szót sorrendben! Er ist ___. Ich helfe ___ Leuten.',
 'ich kann':'tudok, képes vagyok rá','sie nimmt':'ő elvesz valamit · a „venni” szóval', 'ich google':'én rákeresek a Google-ben', 'ich treffe':'találkozom valakivel · a „találkozni” szóval', 'er nimmt':'ő elvesz valamit', 'du nimmst':'te elveszel valamit', 'Sie hören':'Ön hall, hallgat valamit', 'Sie geht sehr gern ins Fitnessstudio.':'Pia nagyon szeret edzőterembe járni.','Skypen Sie?':'Szokott Skype-olni? (Ön)', 'Und was machen Sie beruflich?':'És mivel foglalkozik Ön?', 'Sie wohnen':'Ön lakik valahol', 'Ich google alles.':'Mindenre rákeresek a Google-ben.', 'sie gehen':'ők mennek', 'er trägt':'ő visel valamit', 'es':'ez, az (semlegesnemű) · például amikor egy gyerekről beszélsz (das Kind)', 'da':'ott', 'zu':'-hoz, -hez, -höz · amikor valakihez mész', 'welche':'milyen? · ___ Musik?', 'nach':'Párizsba · ___ Paris', 'im':'a …-ban, a …-ben (összevonva)', 'ins':'a …-ba, a …-be (összevonva)', 'am':'este · ___ Abend (összevonva)'
}
function writingPrompt([de,hu]){
 return personPrompt([de,hu],hints[de]||hu)
}
const variantNotes={
 home:['A wohnen azt mondja meg, hol laksz. A leben azt is jelentheti, hogy ott élsz.','Ich wohne in Berlin.|Berlinben lakom.|ih vóne in berlín','Ich lebe in Berlin.|Berlinben élek.|ih lébe in berlín'],
 trip:['A reisen az utazást jelenti. A fahren arra is utal, hogy járművel mész.','Ich reise nach Wien.|Bécsbe utazom.|ih rájze náh vín','Ich fahre nach Wien.|Járművel megyek Bécsbe.|ih fáre náh vín'],
 job:['Az arbeiten bármilyen munkára jó. A jobben általában alkalmi vagy tanulás melletti munkát jelent.','Ich arbeite hier.|Itt dolgozom.|ih árbájte hír','Ich jobbe hier.|Itt vállalok alkalmi munkát.|ih dzsobe hír'],
 name:['Ugyanazt a nevet többféleképpen megadhatod.','Ich heiße Pia.|Piának hívnak.|ih hájsze pía','Ich bin Pia.|Pia vagyok.|ih bin pía','Mein Name ist Pia.|A nevem Pia.|májn náme iszt pía'],
 laptop:['A Laptop előtt a der és a das is helyes. Figyeld meg, hogyan változik az „új” vége.','Das ist ein neuer Laptop.|Ez egy új laptop.|dasz iszt ájn nojer leptop','Das ist ein neues Laptop.|Ez egy új laptop.|dasz iszt ájn nojesz leptop'],
 order:['Amit kiemelsz, azt előre teheted. Figyeld meg, hogy a sehe után ekkor az ich jön.','Ich sehe den Hund.|Látom a kutyát.|ih zée dén hunt','Den Hund sehe ich.|A kutyát látom.|dén hunt zée ih'],
 gern:['A gern és a gerne ugyanazt jelenti. A végén az e halk.','Ich lese gern.|Szeretek olvasni.|ih léze gern','Ich lese gerne.|Szeretek olvasni.|ih léze gerne'],
 ss:['Svájcban a ß helyén ss áll. Mindkét írásmódot elfogadjuk.','Ich heiße Tim.|Timnek hívnak.|ih hájsze tim','Ich heisse Tim.|Timnek hívnak.|ih hájsze tim'],
 time:['A jetzt azt mondja, hogy most. A gerade és az im Moment azt emeli ki, hogy éppen most.','Ich lerne jetzt.|Most tanulok.|ih lerne ject','Ich lerne gerade.|Éppen tanulok.|ih lerne geráde','Ich lerne im Moment.|Jelenleg tanulok.|ih lerne im momént'],
 past:['Mindkettő múlt idő. Beszédben gyakori a két szóból álló változat.','Ich arbeitete.|Dolgoztam.|ih árbájtete','Ich habe gearbeitet.|Dolgoztam.|ih hábe geárbájtet'],
 short:['Ha csak az ige alakját kérjük, elég az egy szó. Egy teljes mondatban azt is mondd meg, ki csinálja.','Ich komme.|Jövök.|ih kome','Du kommst.|Jössz.|dú komszt'],
}
const sets=[]
function group(words,note,...examples){sets.push([words.split('|'),examples.length?[note,...examples]:variantNotes[note]])}
for(const pair of ['wohnen|leben','wohne|lebe','wohnst|lebst','wohnt|lebt','ich wohne|ich lebe','du wohnst|du lebst','Sie wohnen|Sie leben','Wo wohnst du|Wo lebst du','Wo wohnen Sie|Wo leben Sie','Wo wohnt ihr|Wo lebt ihr','Ich wohne in Berlin|Ich lebe in Berlin|In Berlin wohne ich|In Berlin lebe ich','Peter wohnt im Stadtzentrum|Peter lebt im Stadtzentrum|Peter wohnt im Zentrum|Peter lebt im Zentrum|Peter wohnt in der Innenstadt|Peter lebt in der Innenstadt|Im Stadtzentrum wohnt Peter|Im Stadtzentrum lebt Peter'])group(pair,'home')
for(const pair of ['fahren|reisen','ich fahre|ich reise','du fährst|du reist','er fährt|er reist','Morgen fahre ich nach Paris|Ich fahre morgen nach Paris|Ich reise morgen nach Paris|Morgen reise ich nach Paris','weil ich nach Paris fahre|weil ich nach Paris reise|da ich nach Paris fahre|da ich nach Paris reise'])group(pair,'trip')
for(const pair of ['ich jobbe|ich arbeite','du jobbst|du arbeitest','Sie jobben|Sie arbeiten','er arbeitet|er jobbt','Jobbt Ihre Freundin auch|Arbeitet Ihre Freundin auch|Arbeitet auch Ihre Freundin|Jobbt auch Ihre Freundin','Nein meine Freundin jobbt nicht im Moment|Nein meine Freundin jobbt im Moment nicht|Nein meine Freundin arbeitet im Moment nicht|Nein im Moment arbeitet meine Freundin nicht|Nein im Moment jobbt meine Freundin nicht'])group(pair,'job')
for(const n of ['Ulrike','Petra Schmidt'])group('Ich heiße '+n+'|Ich bin '+n+'|Mein Name ist '+n,'name')
group('Er heißt Hans Weber|Sein Name ist Hans Weber|Er ist Hans Weber','name')
group('Wie heißt du|Wie ist dein Name|Wie lautet dein Name','name')
group('Wie heißen Sie|Wie ist Ihr Name|Wie lautet Ihr Name','name')
for(const p of ['der Laptop|das Laptop','ein neuer Laptop|ein neues Laptop','Ich sehe den Laptop|Ich sehe das Laptop','Ich sehe einen Laptop|Ich sehe ein Laptop'])group(p,'laptop')
group('gerade|jetzt|im Moment|zurzeit|momentan','time')
group('arbeitete|ich arbeitete|er arbeitete|sie arbeitete|es arbeitete|ich habe gearbeitet|er hat gearbeitet|sie hat gearbeitet|es hat gearbeitet','past')
group('ich habe gearbeitet|ich arbeitete','past')
group('nicht|nein','A magyar „nem” kétféle. A nein önálló válasz. A nicht a mondaton belül tagad.','Nein, danke.|Nem, köszönöm.|nájn danke','Ich komme nicht.|Nem jövök.|ih kome niht')
group('da|dort','Mindkettő jelentheti azt, hogy ott. A dort egyértelműen távolabbra mutat.','Er ist da.|Ott van, megérkezett.|ér iszt dá','Er ist dort.|Amott van.|ér iszt dort')
group('da drüben|dort drüben|drüben','A drüben önmagában is azt jelenti, hogy odaát.','Er ist drüben.|Odaát van.|ér iszt drűben','Er ist da drüben.|Ott van odaát.|ér iszt dá drűben')
group('weil|da|denn','Mindhárom okot mond. A weil és a da után itt a végére kerül a lerne.','Ich bleibe, weil ich lerne.|Maradok, mert tanulok.|ih blájbe vájl ih lerne','Ich bleibe, denn ich lerne.|Maradok, mert tanulok.|ih blájbe den ih lerne','Da ich lerne, bleibe ich.|Mivel tanulok, maradok.|dá ih lerne blájbe ih')
group('Öffnen Sie das Fenster|Machen Sie das Fenster auf|Öffnen Sie bitte das Fenster|Machen Sie bitte das Fenster auf|Öffnen Sie das Fenster bitte|Machen Sie das Fenster bitte auf','Az aufmachen kettéválik. Az auf a végére kerül. A bitte annyi, hogy kérem.','Öffnen Sie das Fenster!|Nyissa ki az ablakot!|öfnen zí dasz fenszter','Machen Sie das Fenster auf!|Nyissa ki az ablakot!|mahen zí dasz fenszter auf')
group('die U-Bahn nehmen|mit der U-Bahn fahren','A nehmen szó szerint azt jelenti, hogy veszi. A mit der azt mondja meg, mivel utazik.','Sie nimmt die U-Bahn.|Metróval megy.|zí nimt dí úbán','Sie fährt mit der U-Bahn.|Metróval megy.|zí fért mit dér úbán')
group('Sie nimmt die U-Bahn|Sie fährt mit der U-Bahn|Sie fährt U-Bahn|Sie nimmt die U-Bahn','Mindkettővel elmondhatod, hogy metróval megy. A mit után die helyett der áll.','Sie nimmt die U-Bahn.|Metróval megy.|zí nimt dí úbán','Sie fährt mit der U-Bahn.|Metróval megy.|zí fért mit dér úbán')
group('Freunde treffen|sich mit Freunden treffen','A mit azt jelenti, hogy valakivel. Ilyenkor a Freunde végére n kerül.','Ich treffe Freunde.|Barátokkal találkozom.|ih trefe frojnde','Ich treffe mich mit Freunden.|Barátokkal találkozom.|ih trefe mih mit frojnden')
group('ich treffe Nadine|ich treffe mich mit Nadine|Nadine treffe ich','A másodikban külön kimondod, hogy kivel találkozol.','Ich treffe Nadine.|Találkozom Nadine-nal.|ih trefe nadín','Ich treffe mich mit Nadine.|Nadine-nal találkozom.|ih trefe mih mit nadín')
group('Der Hund beißt den Mann|Den Mann beißt der Hund','A der Hund harap mindkét mondatban. A den Mann azt mutatja, kit harap meg.','Der Hund beißt den Mann.|A kutya megharapja a férfit.|dér hunt bájszt dén man','Den Mann beißt der Hund.|A férfit a kutya harapja meg.|dén man bájszt dér hunt')
group('Er hat zwei Brüder|Zwei Brüder hat er','Előre teheted, amit kiemelsz. A hat a második helyen marad.','Er hat zwei Brüder.|Két fiútestvére van.|ér hat cváj brűder','Zwei Brüder hat er.|Két fiútestvére van.|cváj brűder hat ér')
group('Sie geht sehr gern ins Fitnessstudio|Pia geht sehr gern ins Fitnessstudio|Pia geht sehr gern ins Fitnesscenter|Sie geht sehr gern ins Fitnesscenter','Ha tudjuk, hogy Piáról beszélünk, elég a sie.','Pia geht ins Fitnessstudio.|Pia edzőterembe megy.|pía gét insz fitneszstúdio','Sie geht ins Fitnessstudio.|Ő edzőterembe megy.|zí gét insz fitneszstúdio')
const pairs=`oft|häufig|oftmals;Ich lese oft.|Ich lese häufig.;Gyakran olvasok.;ih léze oft|ih léze hojfih
manchmal|ab und zu|gelegentlich;Ich lese manchmal.|Ich lese ab und zu.;Néha olvasok.;ih léze manhmál|ih léze ap unt cú
zusammen|gemeinsam;Wir lernen zusammen.|Wir lernen gemeinsam.;Együtt tanulunk.;vír lernen cuzamen|vír lernen gemájnzám
wirklich|tatsächlich|echt;Ist das wirklich so?|Ist das echt so?;Tényleg így van?;iszt dasz virklik zó|iszt dasz eht zó
wütend|sauer|ärgerlich|zornig|böse;Er ist wütend.|Er ist sauer.;Mérges.;ér iszt vütent|ér iszt zauer
am Abend|abends;Ich lese am Abend.|Ich lese abends.;Este olvasok.;ih léze am ábent|ih léze ábenc
meistens|meist|in der Regel;Ich lese meistens.|Ich lese meist.;Többnyire olvasok.;ih léze májsztensz|ih léze májszt
natürlich|selbstverständlich|klar;Natürlich helfe ich.|Klar helfe ich.;Persze, hogy segítek.;natűrlih helfe ih|klár helfe ih
runter|hinunter|herunter;Ich gehe runter.|Ich gehe hinunter.;Lemegyek.;ih gée runter|ih gée hinunter
der Kriminalroman|der Krimi;Ich lese einen Kriminalroman.|Ich lese einen Krimi.;Krimit olvasok.;ih léze ájnen kriminálromán|ih léze ájnen krími
die Kriminalromane|die Krimis;Ich lese Kriminalromane.|Ich lese Krimis.;Krimiket olvasok.;ih léze kriminálrománe|ih léze krímisz
das Kaffeehaus|das Café|das Cafe;Ich bin im Kaffeehaus.|Ich bin im Café.;Kávéházban vagyok.;ih bin im kaféhausz|ih bin im kafé
im Kaffeehaus|im Café|im Cafe;Wir sind im Kaffeehaus.|Wir sind im Café.;Kávéházban vagyunk.;vír zint im kaféhausz|vír zint im kafé
der Ski|der Schi;Das ist der Ski.|Das ist der Schi.;Ez a síléc.;dasz iszt dér sí|dasz iszt dér sí
laufen|rennen;Ich laufe.|Ich renne.;Futok.;ih laufe|ih rene
sprechen|reden;Wir sprechen.|Wir reden.;Beszélünk.;vír sprehen|vír réden
die Leute|die Menschen;Die Leute kommen.|Die Menschen kommen.;Jönnek az emberek.;dí lojte komen|dí mensen komen
alten Leuten helfen|alten Menschen helfen|älteren Menschen helfen|älteren Leuten helfen;Ich helfe alten Leuten.|Ich helfe alten Menschen.;Idős embereknek segítek.;ih helfe alten lojten|ih helfe alten mensen
Basel liegt in der Schweiz|Basel ist in der Schweiz;Basel liegt in der Schweiz.|Basel ist in der Schweiz.;Bázel Svájcban van.;bázel líkt in dér svájc|bázel iszt in dér svájc
Und was machen Sie beruflich|Was sind Sie von Beruf|Und was sind Sie von Beruf|Was machen Sie beruflich;Was machen Sie beruflich?|Was sind Sie von Beruf?;Mi a foglalkozása?;vasz mahen zí berúflih|vasz zint zí fon berúf
Und shoppst du oft|Shoppst du oft|Gehst du oft shoppen|Und gehst du oft shoppen|Gehst du oft einkaufen|Und gehst du oft einkaufen;Shoppst du oft?|Gehst du oft einkaufen?;Gyakran vásárolsz?;sopszt dú oft|gészt dú oft ájnkaufen`
for(const line of pairs.split('\n')){
 const [list,sent,hu,sound]=line.split(';')
 const why={'am Abend':'Az abends általában visszatérő szokást jelöl.','laufen':'A rennen gyorsabb futást jelent.','wütend':'A sauer hétköznapibb, a wütend erősebb dühöt jelez.','der Ski':'A Schi főleg Ausztriában gyakori. A kiejtés azonos.','Basel liegt in der Schweiz':'A liegt azt jelenti, hogy fekszik. Az ist egyszerűen annyi, hogy van.','runter':'A runter rövid, beszélt nyelvi alak. A hinunter lefelé, a beszélőtől távolodva értendő.'}
 group(list,why[list.split('|')[0]]||'Itt ugyanazt mondhatod el más szavakkal. Figyeld meg, mi változik.',...sent.split('|').map((s,i)=>[s,hu,sound.split('|')[i]].join('|')))
}
const prefixes={
 'ich':'habe gehe fahre komme wohne lebe höre lerne studiere jobbe trinke mache arbeite reise',
 'du':'gehst kommst wohnst lebst hörst lernst studierst jobbst trinkst machst skypst arbeitest',
 'er sie es':'ist beißt geht kommt wohnt lebt hört trinkt macht',
 'ihr':'geht kommt wohnt lebt hört trinkt macht',
 'wir sie Sie':'gehen kommen wohnen leben hören machen',
 'Sie':'lernen studieren trinken jobben skypen',
 'ich er sie es':'war'
}
const moveNote=['Az időt előre is teheted. Ilyenkor a cselekvés után mondod meg, ki csinálja.','Ich lerne heute.|Ma tanulok.|ih lerne hojte','Heute lerne ich.|Ma tanulok.|hojte lerne ih']
const otherForms=`Da drüben sehe ich einen Mann|Ich sehe da drüben einen Mann|Ich sehe dort drüben einen Mann|Dort drüben sehe ich einen Mann|Drüben sehe ich einen Mann|Ich sehe drüben einen Mann|Ich sehe einen Mann da drüben
Ich arbeite bei Google|Bei Google arbeite ich|Ich arbeite für Google
Wir lernen Deutsch|Deutsch lernen wir
Wir bleiben drei Tage|Drei Tage bleiben wir
Wir gehen zu einem Fußballspiel|Wir gehen auf ein Fußballspiel|Wir gehen zu einem Fussballspiel
Er trinkt Kaffee|Kaffee trinkt er
Sie spielt Tennis|Tennis spielt sie
Sie liest ein Buch|Ein Buch liest sie
Er trägt ein T-Shirt|Ein T-Shirt trägt er|Er hat ein T-Shirt an
Er studiert Medizin|Medizin studiert er
Ich studiere Physik|Physik studiere ich
Er arbeitet bei Radio Nord|Bei Radio Nord arbeitet er|Er arbeitet für Radio Nord
Er isst zu Mittag meistens Sushi|Er isst meistens Sushi zu Mittag|Er isst meistens zu Mittag Sushi|Zu Mittag isst er meistens Sushi|Meistens isst er Sushi zu Mittag|Er isst mittags meistens Sushi
Er spricht natürlich Deutsch aber auch Englisch und Spanisch|Natürlich spricht er Deutsch aber auch Englisch und Spanisch
Er schläft oft lange|Oft schläft er lange
Am Abend trifft er oft Freunde im Kaffeehaus|Er trifft am Abend oft Freunde im Kaffeehaus|Er trifft oft am Abend Freunde im Kaffeehaus|Er trifft abends oft Freunde im Kaffeehaus|Abends trifft er oft Freunde im Kaffeehaus|Am Abend trifft er sich oft mit Freunden im Kaffeehaus|Er trifft sich abends oft mit Freunden im Kaffeehaus
Am Wochenende hilft er manchmal alten Leuten|Er hilft am Wochenende manchmal alten Leuten|Er hilft manchmal am Wochenende alten Leuten|Manchmal hilft er am Wochenende alten Leuten
Wir joggen oft im Park und gehen auch oft schwimmen|Wir joggen oft im Park und gehen oft schwimmen|Wir joggen oft im Park und gehen oft auch schwimmen|Wir joggen oft im Park und wir gehen auch oft schwimmen
Wir kommen aus Süddeutschland|Aus Süddeutschland kommen wir|Wir sind aus Süddeutschland
Ich komme aus Wien|Ich bin aus Wien|Aus Wien komme ich
Er kommt aus Wien|Er ist aus Wien|Aus Wien kommt er
Woher kommst du|Wo kommst du her
Woher kommen Sie|Wo kommen Sie her
Und woher kommt ihr|Und wo kommt ihr her|Woher kommt ihr|Wo kommt ihr her
Und wo wohnt ihr|Wo wohnt ihr|Wo lebt ihr|Und wo lebt ihr
Ich sehe Filme|Ich schaue Filme|Ich schaue mir Filme an
Er sieht Filme|Er schaut Filme|Er schaut sich Filme an
Er sieht gern Filme mit Jonas Berg|Er schaut gern Filme mit Jonas Berg|Er schaut sich gern Filme mit Jonas Berg an
Ich google|Ich googele
Ich google alles|Ich googele alles
nicht gern|ungern
ich spreche|ich rede
du sprichst|du redest
er spricht|er redet
ich heiße|mein Name ist
er heißt|sein Name ist
du heißt|dein Name ist
treffen|sich treffen
ich treffe|ich treffe mich
du triffst|du triffst dich
er trifft|er trifft sich
der Moment|der Augenblick
gleich|sofort
Leuten|Menschen
ich fahre Ski|ich laufe Ski
das Tablet|der Tabletcomputer|der Tablet-Computer
ein T-Shirt tragen|ein T-Shirt anhaben
alt / alten|alt alten`
const extras=`Tablet;A Tabletcomputer hosszabban nevezi meg ugyanazt az eszközt.;Das ist ein Tablet.|Das ist ein Tabletcomputer.;Ez egy táblagép.;dasz iszt ájn teblet|dasz iszt ájn tebletkompjúter
da drüben;Az amott kerülhet előre vagy a mondat belsejébe.;Da drüben sehe ich einen Mann.|Ich sehe da drüben einen Mann.;Amott látok egy férfit.;dá drűben zée ih ájnen man|ih zée dá drűben ájnen man
bei Google|bei Radio;A bei a munkahelyet nevezi meg. A für azt mondja meg, kinek dolgozol.;Ich arbeite bei Google.|Ich arbeite für Google.;A Google-nak dolgozom.;ih árbájte báj gúgel|ih árbájte fűr gúgel
der Moment;Az Augenblick is egy rövid pillanat.;Einen Moment, bitte!|Einen Augenblick, bitte!;Egy pillanatot kérek!;ájnen momént bite|ájnen augenblik bite
Wir lernen Deutsch|Ich studiere Physik|Sie liest ein Buch|Er trinkt Kaffee|Sie spielt Tennis|Er studiert Medizin;Előre teheted azt is, amit kiemelsz. Figyeld meg, hová kerül a wir.;Wir lernen Deutsch.|Deutsch lernen wir.;Németül tanulunk.;vír lernen dojcs|dojcs lernen vír
woher;A woher egyben és két részre bontva is működik. Külön írva a her a végére kerül.;Woher kommst du?|Wo kommst du her?;Honnan jössz?;vohér komszt dú|vó komszt dú hér
aus Wien|aus Süddeutschland;A komme azt mondja, hogy onnan jövök. A bin azt, hogy onnan való vagyok.;Ich komme aus Wien.|Ich bin aus Wien.;Bécsből jövök.;ih kome ausz vín|ih bin ausz vín
ich google;A google rövidebb, a googele közepén még egy e hallatszik.;Ich google das.|Ich googele das.;Rákeresek erre.;ih gúgle dasz|ih gúgele dasz
sprichst|ich spreche|er spricht;A reden általában beszélgetést jelent. Ha nyelvet nevezel meg, használd a sprechen szót.;Ich spreche Deutsch.|Ich rede mit Tim.;Németül beszélek. / Timmel beszélgetek.;ih sprehe dojcs|ih réde mit tim
treffen|triffst|ich treffe|er trifft;A mich mellé a mit kerül, ez mutatja meg, kivel találkozom.;Ich treffe Tim.|Ich treffe mich mit Tim.;Találkozom Timmel.;ih trefe tim|ih trefe mih mit tim
sehe Filme|sieht Filme;A schauen inkább a nézést emeli ki. Az anschauen végéről az an külön kerül.;Ich sehe Filme.|Ich schaue mir Filme an.;Filmeket nézek.;ih zée filme|ih saue mír filme an
alt / alten;Ha csak azt mondod, hogy idős, elég az alt. Az „idős embereknek” kifejezésben kell az en is.;Er ist alt.|Ich helfe alten Leuten.;Ő idős. / Idős embereknek segítek.;ér iszt alt|ih helfe alten lojten
Leuten;A Leuten hétköznapi, a Menschen általánosabban jelenti az embereket.;Ich helfe Leuten.|Ich helfe Menschen.;Embereknek segítek.;ih helfe lojten|ih helfe mensen
gleich;A gleich azt jelenti, hogy mindjárt. A sofort sürgősebb, azonnalt jelent.;Ich komme gleich.|Ich komme sofort.;Mindjárt jövök. / Azonnal jövök.;ih kome glájh|ih kome zofort
T-Shirt tragen|Er trägt ein T-Shirt;A tragen azt jelenti, hogy visel. Az anhaben azt, hogy rajta van. Az an a végére kerül.;Er trägt ein T-Shirt.|Er hat ein T-Shirt an.;Pólót visel.;ér trékt ájn tísört|ér hat ájn tísört an`
for(const line of extras.split('\n')){
 const [keys,why,de,hu,pr]=line.split(';')
 const tip=[why,...de.split('|').map((s,i)=>[s,hu.split(' / ')[i]||hu,pr.split('|')[i]].join('|'))]
 for(const key of keys.split('|'))variantNotes[key]=tip
}
function alternatives(row){
 const de=row[0],goal=norm(de),forms=new Set([de]),tips=new Set()
 const add=(s,t)=>{forms.add(s);if(t)tips.add(t)}
 for(const [list,t] of sets){
 if((goal==='leben'||goal==='lebe')&&list[0].startsWith('wohn'))continue
 if(list.includes('nein')||list.includes('nicht'))continue
 if(list[0]==='arbeitete'&&goal!=='arbeitete')continue
 if(list.some(x=>norm(x)===goal))for(const s of list)add(s,t)
 }
 for(const line of otherForms.split('\n')){
 const list=line.split('|')
 if(norm(list[0])===goal)for(const s of list)add(s)
 }
 if(goal==='nicht'||goal==='nein')tips.add(sets.find(([l])=>l.includes('nein'))[1])
 const transform=(regex,repl,tip)=>{for(const s of [...forms])if(regex.test(s))add(s.replace(regex,repl),tip)}
 transform(/^Ich sehe ((?:den|das|die|ein|eine|einen) [^ .]+)\.?$/,(_,a)=>a[0].toUpperCase()+a.slice(1)+' sehe ich.',variantNotes.order)
 transform(/\bgern\b/,'gerne',variantNotes.gern)
 transform(/ß/g,'ss',variantNotes.ss)
 transform(/\bSki\b/,'Schi',sets.find(([l])=>l.includes('der Schi'))[1])
 for(const [from,to] of [['oft','häufig'],['zusammen','gemeinsam'],['wirklich','tatsächlich'],['Kriminalromane','Krimis'],['alten Leuten','alten Menschen'],['Kaffeehaus','Café'],['meistens','meist'],['im Moment','gerade'],['im Moment','jetzt']]){
 if(!goal.includes(' '))continue
 transform(new RegExp('\\b'+from+'\\b'),to,sets.find(([l])=>l.some(v=>v.includes(from))&&l.some(v=>v.includes(to)))?.[1])
 }
 for(const [names,verbs] of Object.entries(prefixes))if(verbs.split(' ').includes(goal))for(const n of names.split(' '))add(n+' '+de,variantNotes.short)
 if(goal==='fahre')add('reise',variantNotes.trip)
 if(goal==='jobbe'||goal==='jobbst')add(goal==='jobbe'?'arbeite':'arbeitest',variantNotes.job)
 if(goal==='fahre')add('ich reise',variantNotes.trip)
 if(goal==='jobbe'||goal==='jobbst')add(goal==='jobbe'?'ich arbeite':'du arbeitest',variantNotes.job)
 if(goal==='arbeitete')tips.delete(variantNotes.short)
 if(/^(Morgen |Am |Er schläft|Wir bleiben|Er isst zu)/i.test(de)&&goal.includes(' ' )&&forms.size>1)tips.add(moveNote)
 if(tips.has(variantNotes.short)){
 const tip=[variantNotes.short[0]]
 for(const s of forms){
 const [p,v]=s.split(' ')
 if(!v||v!==de)continue
 const pron={ich:'ih',du:'dú',er:'ér',sie:'zí',Sie:'zí',es:'esz',wir:'vír',ihr:'ír'}[p]
 const meaning=({ich:'én',du:'te',er:'ő (férfi)',sie:de.endsWith('en')?'ők':'ő (nő)',Sie:'Ön / Önök',es:'ő (pl. a gyerek)',wir:'mi',ihr:'ti'})[p]
 const full={habe:[' Zeit',' cájt','Van időm.'],war:[' hier',' hír',p==='ich'?'Itt voltam.':'Itt volt.'],ist:[' hier',' hír','Itt van.'],macht:[' das',' dasz',p==='ihr'?'Ezt csináljátok.':'Ezt csinálja.'],hört:[' Musik',' muzík',p==='ihr'?'Zenét hallgattok.':'Zenét hallgat.']}[de]
 const parts=row[1].split(/[;,]/).map(s=>s.trim())
 const trans=full?.[2]||(p==='wir'?parts[1]:p==='sie'&&de.endsWith('en')?parts[2]:p==='Sie'?parts.find(a=>a.includes('Ön')):p==='ihr'?parts[1]:parts[0])||parts[0]
 tip.push(s[0].toUpperCase()+s.slice(1)+(full?.[0]||'')+'.|'+meaning+' · '+trans+'|'+pron+' '+row[2]+(full?.[1]||''))
 }
 if(tip.length>1){tips.delete(variantNotes.short);tips.add(tip)}
 }
 if(forms.size>1&&!tips.size){
 if(goal==='und wo wohnt ihr')tips.add(variantNotes.home)
 else for(const [key,t] of Object.entries(variantNotes))if(key.length>4&&goal.includes(norm(key))){tips.add(t);break}
 }
 const unique=new Map()
 for(const form of forms){
 const key=form.startsWith("Sie ")?"S"+norm(form):norm(form)
 if(!unique.has(key))unique.set(key,form)
 }
 return {forms:[...unique.values()],tips:[...tips]}
}

const tidy=s=>s.normalize('NFC').trim().replace(/\s+/gu,' ')
const letters=s=>tidy(s.replace(/\p{P}/gu,''))
const keyOf=s=>letters(s).toLowerCase()
function matchWriting(v,forms){
 const input=tidy(v),key=keyOf(input)
 if(!key)return
 const matches=forms.filter(s=>keyOf(s)===key)
 return matches.find(s=>tidy(s)===input)||matches.find(s=>letters(s)===letters(input))||matches[0]
}
function acceptWriting(v,row){
 return Boolean(matchWriting(v,alternatives(row).forms))
}
function spellingNote(v,forms){
 const expected=matchWriting(v,forms)
 if(!expected||tidy(v)===tidy(expected))return ''
 const caps=letters(v)!==letters(expected)
 const punctuation=s=>tidy(s).toLowerCase().replace(/\s*([\p{P}])\s*/gu,'$1')
 const marks=punctuation(v)!==punctuation(expected)
 if(!caps&&!marks)return ''
 const hint=caps?(marks?'a kis- és nagybetűkre és az írásjelekre':'a kis- és nagybetűkre'):'az írásjelekre'
 const typed=Array.from(tidy(v).replace(/[\p{P}\s]/gu,''))
 let i=0
 const sample=Array.from(expected,c=>{
 const highlight=/\p{P}/u.test(c)?marks:!(/\s/u.test(c))&&typed[i++]!==c
 return highlight?'<mark>'+escapeText(c)+'</mark>':escapeText(c)
 }).join('')
 return '<p>Figyelj '+hint+'!</p><p>Helyes írásmód<br><strong>'+sample+'</strong></p>'
}
function writingHelp(row,v,ok){
 const {forms,tips}=alternatives(row)
 const success=ok&&v?'<p>Elfogadva · <strong>'+escapeText(v)+'</strong></p>':''
 const extra=forms.filter(s=>norm(s)!==norm(row[0])&&(!subjectInfo(row)||!/^es /i.test(s)))
 const show=extra.length?'<p><b>Így is jó</b><br>'+extra.map(escapeText).join(' · ')+'</p>':''
 const tipHtml=tips.map(([label,...sentences],i)=>{
 const body='<p>'+label+'</p><div class="pair">'+sentences.map(s=>'<div class="case">'+s.split('|').map((p,j)=>['<strong>','<span>','<em>'][j]+p+['</strong>','</span>','</em>'][j]).join('')+'</div>').join('')+'</div>'
 return i?'<details><summary>'+label.split('.')[0]+'</summary>'+body+'</details>':body
 }).join('')
 return success+(ok&&v?spellingNote(v,forms):'')+show+tipHtml+(ok&&v&&norm(v)!==norm(row[0])?'<p><b>A könyv példája szavanként</b></p>':'')
}

return {acceptWriting,writingHelp,writingPrompt,alternatives,matchWriting}})();
