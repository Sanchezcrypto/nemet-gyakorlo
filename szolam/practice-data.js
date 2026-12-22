const practiceData=[
 [
  "1",
  "Der vagy die?",
  "A der, die és das a német határozott névelők. Tanuld meg őket a főnévvel együtt. Magyarul mindkettő „a” vagy „az” lehet.",
  "der~A Tisch és a Stuhl hímnemű.",
  "die~A Lampe és a Tür nőnemű.",
  "Hier steht # Tisch.=Itt áll az asztal.",
  "Hier steht # Lampe.=Itt áll a lámpa.",
  "Wo ist # Stuhl?=Hol van a szék?",
  "Wo ist # Tür?=Hol az ajtó?"
 ],
 [
  "1",
  "Egy gyerek vagy egy nő?",
  "Az ein és az eine egyaránt azt jelenti, hogy egy. Nézd meg, mi követi.",
  "ein~A Kind és a Haus névelője das.",
  "eine~A Frau és a Katze névelője die.",
  "Da ist # Kind.=Ott egy gyerek.",
  "Da ist # Frau.=Ott egy nő.",
  "Das ist # Haus.=Ez egy ház.",
  "Das ist # Katze.=Ez egy macska."
 ],
 [
  "1",
  "Ki lát kit?",
  "A magyar „férfit” végén hallod a t-t. Németül a Mann előtt változik a névelő.",
  "der~A férfi az, aki lát vagy keres.",
  "den~A férfit látja vagy keresi valaki.",
  "Heute sieht # Mann mich.=Ma a férfi lát engem.",
  "Heute sehe ich # Mann.=Ma látom a férfit.",
  "Jetzt sucht # Mann uns.=Most a férfi keres minket.",
  "Jetzt suchen wir # Mann.=Most keressük a férfit."
 ],
 [
  "1",
  "Én vagy ő?",
  "Az ich jelentése én, az er jelentése ő. A gehen jelentése menni. A végződésből is kiderül, ki megy.",
  "gehe~Az ich mellé itt az -e végű alak kell.",
  "geht~Az er és egy ember neve mellett itt -t áll.",
  "Ich # nach Hause.=Hazamegyek.",
  "Er # nach Hause.=Hazamegy.",
  "Heute # ich ins Kino.=Ma moziba megyek.",
  "Heute # Leo ins Kino.=Leo ma moziba megy."
 ],
 [
  "1",
  "Hol áll az ige?",
  "Kijelentésben az első helyet akár két szó is elfoglalhatja. Az ige közvetlenül ezután jön.",
  "komme ich~A mondat elejét már elfoglalta az időpont.",
  "ich komme~A mondatot az én kezdi. Az und itt két mondatot kapcsol össze.",
  "Heute # später.=Ma később jövök.",
  "Lena bleibt und # später.=Lena marad, én pedig később jövök.",
  "Am Montag # früher.=Hétfőn korábban jövök.",
  "Paul geht und # gleich.=Paul elmegy, én pedig mindjárt jövök."
 ],
 [
  "2",
  "Én tanulok, te tanulsz",
  "A lernen végéről vedd le az en részt. A lern után az -e vagy -st mutatja, ki tanul.",
  "lerne~Én tanulok. Az ich alak vége -e.",
  "lernst~Te tanulsz. A du alak vége -st.",
  "Ich # Deutsch.=Németül tanulok.",
  "Du # Deutsch.=Németül tanulsz.",
  "Heute # ich viel.=Ma sokat tanulok.",
  "Heute # du viel.=Ma sokat tanulsz."
 ],
 [
  "2",
  "Egy ember vagy többen?",
  "Keresd meg, kik laknak valahol. Két név együtt már több ember.",
  "wohnt~Egy név mellé itt -t kerül.",
  "wohnen~Két név vagy a wir mellé itt -en kell.",
  "Mara # hier.=Mara itt lakik.",
  "Mara und Tom # hier.=Mara és Tom itt laknak.",
  "In Köln # Ben.=Ben Kölnben lakik.",
  "In Köln # wir.=Kölnben lakunk."
 ],
 [
  "2",
  "Tegezel vagy magázol?",
  "A kérdésben az ige után is állhat az, akit megszólítasz.",
  "kommst~A du azt jelenti, hogy te.",
  "kommen~A nagybetűs Sie itt Ön vagy Önök.",
  "Woher # du?=Honnan jössz?",
  "Woher # Sie?=Honnan jön Ön?",
  "Wann # du?=Mikor jössz?",
  "Wann # Sie?=Mikor jön Ön?"
 ],
 [
  "2",
  "Mit jelent a sie?",
  "Nézd meg a magyar jelentést. Egy nőről van szó, vagy több emberről?",
  "spielt~Egy nő játszik, az ige végén -t áll.",
  "spielen~Többen játszanak, az ige végén -en áll.",
  "Heute # sie Tennis.=Ma teniszezik a lány.",
  "Heute # sie Tennis.=Ma teniszeznek.",
  "Hier # sie Klavier.=Itt zongorázik a lány.",
  "Hier # sie Klavier.=Itt zongoráznak."
 ],
 [
  "3",
  "Miért van ott egy plusz e?",
  "Az arbeiten töve arbeit. A t és az st közé egy e kerül, így könnyebb kimondani.",
  "arbeitest~Te dolgozol. Az arbeit után itt -est jön.",
  "arbeitet~Az er és az ihr végződése itt -et.",
  "Du # im Café.=Kávézóban dolgozol.",
  "Er # im Café.=Kávézóban dolgozik.",
  "Wann # du?=Mikor dolgozol?",
  "Wann # ihr?=Mikor dolgoztok?"
 ],
 [
  "3",
  "Hová tűnt az s?",
  "A tanzen töve tanz. A z után a du alakban csak t jön. A teljes alak ezért ugyanaz, mint az er mellett.",
  "tanzt~A du és az er mellett egyaránt tanzt áll.",
  "tanzen~A wir és a többes számú sie mellett tanzen áll.",
  "Du # gut.=Jól táncolsz.",
  "Wir # gut.=Jól táncolunk.",
  "Heute # er.=Ma táncol.",
  "Heute # sie.=Ma táncolnak."
 ],
 [
  "3",
  "Miért lesz az a-ból ä?",
  "A fahren szónál a du és az er alakban megváltozik a szó belseje. Az ihr mellett viszont az a marad.",
  "fährt~Egy emberről van szó, er fährt.",
  "fahrt~Több embert tegezel, ihr fahrt.",
  "Er # mit dem Bus.=Busszal megy.",
  "Ihr # mit dem Bus.=Busszal mentek.",
  "Wann # Anna?=Mikor utazik Anna?",
  "Wann # ihr?=Mikor utaztok?"
 ],
 [
  "3",
  "Olvasok vagy olvas?",
  "A lesen szóban az e helyén ie jelenik meg, amikor egy másik emberről beszélsz.",
  "lese~Magadról beszélsz, ich lese.",
  "liest~Egy emberről mesélsz, er vagy sie liest.",
  "Ich # gern.=Szeretek olvasni.",
  "Mia # gern.=Mia szeret olvasni.",
  "Abends # ich.=Esténként olvasok.",
  "Abends # er.=Esténként olvas."
 ],
 [
  "3",
  "Magamról vagy Hansról?",
  "A sprechen alakjában az e helyére i kerül, amikor az ich helyett Hans lesz a mondat alanya.",
  "spreche~Én beszélek, a végén e van.",
  "spricht~Hans egy ember. Ugyanaz az alak kell, mint az er mellett.",
  "Ich # Deutsch.=Beszélek németül.",
  "Hans # Deutsch.=Hans beszél németül.",
  "Heute # ich mit Lea.=Ma Leával beszélek.",
  "Heute # Hans mit Lea.=Hans ma Leával beszél."
 ],
 [
  "4",
  "Vagyok vagy van valamim?",
  "Fáradt vagyok és éhes vagyok. Magyarul mindkétszer „vagyok” a vége. Németül a fáradtságot a bin, az éhséget a habe szóval mondod.",
  "bin~A müde azt jelenti, fáradt. A bin azt is megmutathatja, hol vagy.",
  "habe~A „habe Hunger” jelentése éhes vagyok. A „habe Zeit” azt jelenti, van időm.",
  "Ich # müde.=Fáradt vagyok.",
  "Ich # Hunger.=Éhes vagyok.",
  "Ich # zu Hause.=Otthon vagyok.",
  "Ich # Zeit.=Van időm."
 ],
 [
  "4",
  "Te hogy vagy? Mid van?",
  "A du mellett két rövid alakot tanulj meg együtt, du bist és du hast.",
  "bist~Rólad mondunk valamit, például hol vagy.",
  "hast~Az ein Rad egy bicikli. A Glück szerencse. Mindkettőhöz a hast illik.",
  "Du # hier.=Itt vagy.",
  "Du # ein Rad.=Van egy biciklid.",
  "Heute # du allein.=Ma egyedül vagy.",
  "Heute # du Glück.=Ma szerencséd van."
 ],
 [
  "4",
  "Miért nincs magyarul ige?",
  "A „Lili kedves” mondatban magyarul nem kell a „van”. Németül Lili és a tulajdonság közé kell az ist.",
  "ist~Egy emberről mondod meg, milyen vagy hol van.",
  "hat~Egy embernek van valamije.",
  "Lili # nett.=Lili kedves.",
  "Lili # eine Katze.=Lilinek van egy macskája.",
  "Paul # krank.=Paul beteg.",
  "Paul # Fieber.=Paul lázas."
 ],
 [
  "4",
  "Mi vagy ti?",
  "Ha magadat is beleszámítod, wir. Ha több másik emberhez beszélsz, ihr.",
  "sind~Mi vagyunk, wir sind.",
  "seid~Ti vagytok, ihr seid.",
  "Wir # bereit.=Készen állunk.",
  "Ihr # bereit.=Készen álltok.",
  "Wo # wir?=Hol vagyunk?",
  "Wo # ihr?=Hol vagytok?"
 ],
 [
  "4",
  "Nekünk van vagy nektek van?",
  "A haben többes számban is igazodik ahhoz, kiről beszélsz.",
  "haben~Mi vagy ők. Magázáskor is ezt használod.",
  "habt~Több embert tegezel, vagyis ihr.",
  "Wir # Besuch.=Vendégeink vannak.",
  "Ihr # Besuch.=Vendégeitek vannak.",
  "Wann # Sie Zeit?=Mikor van ideje Önnek?",
  "Wann # ihr Zeit?=Mikor van időtök?"
 ],
 [
  "4",
  "Hogy kérdezzek rá?",
  "Ha igennel vagy nemmel lehet válaszolni, a ragozott igével kezdj.",
  "Hast~A Geld pénzt, a Durst szomjúságot jelent. Mindkettővel a haben igét használd.",
  "Bist~Ahol vagy, vagy amilyen vagy.",
  "# du Geld?=Van pénzed?",
  "# du da?=Ott vagy?",
  "# du Durst?=Szomjas vagy?",
  "# du fertig?=Készen vagy?"
 ],
 [
  "5",
  "Kinyitom vagy becsukom?",
  "A mondat végén lévő kis szó megváltoztatja a machen jelentését.",
  "auf~Az aufmachen azt jelenti, kinyitni.",
  "zu~A zumachen azt jelenti, becsukni.",
  "Ich mache das Fenster #.=Kinyitom az ablakot.",
  "Ich mache das Fenster #.=Becsukom az ablakot.",
  "Mach die Tür #!=Nyisd ki az ajtót!",
  "Mach die Tür #!=Csukd be az ajtót!"
 ],
 [
  "5",
  "Egyben marad vagy szétválik?",
  "Az anrufen jelentése felhívni. A können mellett a teljes anrufen a mondat végén marad.",
  "rufe dich an~Az an külön áll a ragozott rufe után, a mondat végén.",
  "kann dich anrufen~A kann hordozza a személyt, így az anrufen egyben marad.",
  "Ich #.=Felhívlak.",
  "Ich #.=Fel tudlak hívni."
 ],
 [
  "5",
  "Mi kerül a végére?",
  "Keresd a teljes igét. A felkelés aufstehen, a bevásárlás einkaufen.",
  "auf~Az auf az aufstehen elejéről kerül ide.",
  "ein~Az ein az einkaufen elejéről kerül ide.",
  "Ich stehe früh #.=Korán kelek fel.",
  "Ich kaufe heute #.=Ma bevásárolok.",
  "Wann steht ihr #?=Mikor keltek fel?",
  "Wann kauft ihr #?=Mikor vásároltok be?"
 ],
 [
  "6",
  "Egy barát vagy egy társaság?",
  "Tegezéskor a felszólításból kimarad a du vagy az ihr.",
  "Komm~Egy embernek szólsz.",
  "Kommt~Több embert hívsz egyszerre.",
  "# bitte rein!=Gyere be, kérlek!",
  "# bitte rein!=Gyertek be, kérlek!",
  "# mit!=Gyere velem!",
  "# mit!=Gyertek velem!"
 ],
 [
  "6",
  "Hogyan kérjek udvariasan?",
  "Magázáskor mondd ki a Sie névmást az ige után.",
  "Warte~Egy embert tegezel.",
  "Warten Sie~Magázol, ezért a Sie is kell.",
  "# bitte hier!=Várj itt, kérlek!",
  "# bitte hier!=Várjon itt, kérem!"
 ],
 [
  "6",
  "Miért lesz belőle lies?",
  "A lesen egy embernek szóló felszólítása lies. Több embernél az ihr lest alakból indulj ki.",
  "Lies~Egy ember olvasson.",
  "Lest~Több ember olvasson.",
  "# den Text!=Olvasd el a szöveget!",
  "# den Text!=Olvassátok el a szöveget!"
 ],
 [
  "7",
  "Hol vagy hová?",
  "Képzeld el, hogy egy pontra mutatsz vagy egy úti célt adsz meg.",
  "Wo~A helyet kérdezed.",
  "Wohin~Az úti célt kérdezed.",
  "# bist du?=Hol vagy?",
  "# gehst du?=Hová mész?",
  "# wohnt ihr?=Hol laktok?",
  "# fahrt ihr?=Hová utaztok?"
 ],
 [
  "7",
  "Ki vagy mi?",
  "Emberre és dologra más kérdőszóval kérdezünk.",
  "Wer~Egy személyt keresel.",
  "Was~Egy dolgot vagy eseményt kérdezel.",
  "# kommt heute?=Ki jön ma?",
  "# passiert heute?=Mi történik ma?",
  "# ist das?=Ki az?",
  "# ist das?=Mi az?"
 ],
 [
  "7",
  "Kérdés vagy kijelentés?",
  "Ha igen vagy nem a várt válasz, az ige előre kerül.",
  "Du lernst~Közölsz valamit.",
  "Lernst du~Rákérdezel valamire.",
  "# Deutsch.=Németül tanulsz.",
  "# Deutsch?=Németül tanulsz?"
 ],
 [
  "8",
  "Első említés vagy már ismerjük?",
  "A magyar „egy kutya” és „a kutya” közti különbség itt segít.",
  "ein~Még csak annyit tudunk, hogy egy kutya.",
  "der~Már tudjuk, melyik kutya.",
  "Hier schläft # Hund.=Itt alszik egy kutya.",
  "Hier schläft # Hund.=Itt alszik a kutya."
 ],
 [
  "8",
  "Egy asztal vagy egy lámpa?",
  "Alanyként a der és a das mellé ein, a die mellé eine kerül.",
  "ein~A Tisch hímnemű, a Bett semleges.",
  "eine~A Lampe és a Uhr nőnemű.",
  "Hier fehlt # Tisch.=Itt hiányzik egy asztal.",
  "Hier fehlt # Lampe.=Itt hiányzik egy lámpa.",
  "Das ist # Bett.=Ez egy ágy.",
  "Das ist # Uhr.=Ez egy óra."
 ],
 [
  "8",
  "Egy vagy több?",
  "Az ablak egyes és többes számban is Fenster. A névelőt és az igét figyeld.",
  "Das~Egyetlen ablakról van szó.",
  "Die~Több ablakról van szó.",
  "# Fenster ist offen.=Az ablak nyitva van.",
  "# Fenster sind offen.=Az ablakok nyitva vannak."
 ],
 [
  "9",
  "Mit árul el a szó vége?",
  "Az -ung és -heit képzővel alkotott főnevek nőneműek. A kicsinyítő -chen semlegesnemű.",
  "die~Itt az -ung vagy -heit segít.",
  "das~A kicsinyítő -chen alapján válaszd.",
  "# Zeitung=az újság",
  "# Brötchen=a zsemle",
  "# Freiheit=a szabadság",
  "# Mädchen=a lány"
 ],
 [
  "9",
  "Miért nagybetű?",
  "A német főnevet a mondat közepén is nagybetűvel írjuk. Az igét itt kisbetűvel.",
  "Essen~Az étel neve, tehát főnév.",
  "essen~Azt mondja meg, mit csinálunk.",
  "Das # ist fertig.=Kész az étel.",
  "Wir # zusammen.=Együtt eszünk."
 ],
 [
  "9",
  "Hogyan tanuljam meg a nemet?",
  "Ha a szó vége nem ad biztos támpontot, a névelővel együtt idézd fel.",
  "der~A Garten és a Schlüssel hímnemű.",
  "das~A Zimmer és a Messer semlegesnemű.",
  "# Garten=a kert",
  "# Zimmer=a szoba",
  "# Schlüssel=a kulcs",
  "# Messer=a kés"
 ],
 [
  "10",
  "Mi lesz a szó belsejével?",
  "A Buch többes számában az u helyett ü áll, és a szó végére er kerül.",
  "Buch~Egyetlen könyv.",
  "Bücher~Legalább két könyv.",
  "Ein # fehlt.=Egy könyv hiányzik.",
  "Zwei # fehlen.=Két könyv hiányzik."
 ],
 [
  "10",
  "Mikor kell az n?",
  "A Tasche végén már ott az e. Többes számban egy n kerül mögé.",
  "Tasche~Egy táska.",
  "Taschen~Több táska.",
  "Eine # ist rot.=Egy táska piros.",
  "Drei # sind rot.=Három táska piros."
 ],
 [
  "10",
  "Ha a főnév nem változik",
  "A Lehrer szó alakja ugyanaz marad. Az ist vagy sind mutatja a számot.",
  "ist~Egy tanárról van szó.",
  "sind~Több tanárról van szó.",
  "Der Lehrer # hier.=A tanár itt van.",
  "Die Lehrer # hier.=A tanárok itt vannak."
 ],
 [
  "11",
  "Ki lát kit?",
  "A Mann alakja mindkét mondatban ugyanaz. A névelő mutatja a szerepét.",
  "der~Ő végzi a cselekvést.",
  "den~Őt érinti a cselekvés.",
  "Heute grüßt # Mann Mia.=Ma a férfi köszönti Miát.",
  "Heute grüßt Mia # Mann.=Ma Mia köszönti a férfit."
 ],
 [
  "11",
  "Kit vagy kinek?",
  "Látok valakit, de segítek valakinek. A német ige dönti el, melyik névelő kell.",
  "den~Sehen mellett akit látsz, tárgyesetbe kerül.",
  "dem~Helfen mellett akinek segítesz, részes esetbe kerül.",
  "Ich sehe # Mann.=Látom a férfit.",
  "Ich helfe # Mann.=Segítek a férfinak."
 ],
 [
  "11",
  "Kinek adom vagy kié?",
  "A dem egy címzettet, a des itt egy birtokost jelöl.",
  "dem~Neki adsz valamit.",
  "des~Az övé a tárgy. A Kind végén is látszik az es.",
  "Ich gebe # Kind Brot.=Kenyeret adok a gyereknek.",
  "Das ist das Brot # Kindes.=Ez a gyerek kenyere."
 ],
 [
  "12",
  "Ki végzi a cselekvést?",
  "Az alany akkor is alanyesetben áll, ha a mondat közepére kerül.",
  "der~A tanár maga érkezik.",
  "den~Valaki a tanárt látja.",
  "Heute kommt # Lehrer.=Ma jön a tanár.",
  "Heute sehe ich # Lehrer.=Ma látom a tanárt."
 ],
 [
  "12",
  "Ő egy barát vagy keresek egy barátot?",
  "Az ist után megnevezzük, hogy ki ő. A suchen után azt mondjuk meg, kit keresünk.",
  "ein~A sein két oldala ugyanazt az embert jelöli.",
  "einen~A keresés tárgyát nevezed meg.",
  "Das ist # Freund.=Ő egy barát.",
  "Ich suche # Freund.=Egy barátot keresek."
 ],
 [
  "12",
  "Mi hiányzik?",
  "A fehlen mellett a hiányzó dolog az alany. Egyeztesd vele az igét.",
  "fehlt~Egyvalami hiányzik.",
  "fehlen~Több dolog hiányzik.",
  "Mir # ein Euro.=Hiányzik egy euróm.",
  "Mir # zwei Euro.=Hiányzik két euróm."
 ],
 [
  "13",
  "Egy vagy egyet?",
  "Hímnemben az ein tárgyként einen lesz.",
  "ein~A busz az alany.",
  "einen~A buszt látod vagy keresed.",
  "Hier hält # Bus.=Itt megáll egy busz.",
  "Ich sehe # Bus.=Látok egy buszt.",
  "Da kommt # Bus.=Ott jön egy busz.",
  "Wir suchen # Bus.=Egy buszt keresünk."
 ],
 [
  "13",
  "Mi követi a für szót?",
  "A für után tárgyeset kell. A végződés attól függ, milyen nemű a főnév.",
  "meinen~Bruder és Vater hímnemű.",
  "meine~Schwester és Mutter nőnemű.",
  "Das ist für # Bruder.=Ez a fiútestvéremnek van.",
  "Das ist für # Schwester.=Ez a lánytestvéremnek van.",
  "Ein Brief für # Vater.=Egy levél apámnak.",
  "Ein Brief für # Mutter.=Egy levél anyámnak."
 ],
 [
  "13",
  "Der vagy den a mondat elején?",
  "Akit látsz, előre is kerülhet. Figyeld, hogy az ige az ich vagy a Mann alakhoz illik.",
  "Der~A férfi lát. A sieht hozzá igazodik.",
  "Den~A férfit látom. A sehe az ich alakhoz illik.",
  "# Mann sieht mich.=A férfi lát engem.",
  "# Mann sehe ich.=A férfit én látom."
 ],
 [
  "14",
  "Kinek segítesz?",
  "A helfen részes esetet kér. A der és das alakja dem, a die alakja der lesz egyes számban.",
  "dem~A Mann hímnemű, a Kind semleges.",
  "der~A Frau és a Mutter nőnemű.",
  "Ich helfe # Mann.=Segítek a férfinak.",
  "Ich helfe # Frau.=Segítek a nőnek.",
  "Wir helfen # Kind.=Segítünk a gyereknek.",
  "Wir helfen # Mutter.=Segítünk az anyának."
 ],
 [
  "14",
  "Mit adsz és kinek?",
  "A geben mellett két szerepet különböztess meg. Ki kapja, és mi az ajándék?",
  "dem~A fiú kapja a labdát.",
  "den~A labdát adod oda.",
  "Ich gebe # Jungen den Ball.=A fiúnak adom a labdát.",
  "Ich gebe dem Jungen # Ball.=A fiúnak adom a labdát."
 ],
 [
  "14",
  "Hány embernek?",
  "A részes eset többes számában den áll, és a Kinder alakból Kindern lesz.",
  "dem~Egy gyereknek szól.",
  "den~Több gyereknek szól.",
  "Ich danke # Kind.=Köszönetet mondok a gyereknek.",
  "Ich danke # Kindern.=Köszönetet mondok a gyerekeknek."
 ],
 [
  "15",
  "Kié a kulcs?",
  "A birtokos itt a kulcs után áll. Nézd meg, kihez tartozik.",
  "des~Hímnemű birtokos, a Vater végén is van s.",
  "der~Nőnemű birtokos, a Mutter változatlan marad.",
  "der Schlüssel # Vaters=az apa kulcsa",
  "der Schlüssel # Mutter=az anya kulcsa"
 ],
 [
  "15",
  "Mi kerül a név végére?",
  "Ha a birtokos személyneve elöl áll, rendszerint s kerül a végére. Ha ő cselekszik, marad a neve.",
  "Leas~A táska Leáé.",
  "Lea~Lea maga végez valamit.",
  "# Tasche ist neu.=Lea táskája új.",
  "# kauft eine Tasche.=Lea vesz egy táskát."
 ],
 [
  "15",
  "Az én testvéremé",
  "A mein végén ugyanazt a különbséget látod, mint a des és der között.",
  "meines~A Bruder hímnemű. A Bruders végén is s áll.",
  "meiner~A Schwester nőnemű.",
  "das Rad # Bruders=a fiútestvérem biciklije",
  "das Rad # Schwester=a lánytestvérem biciklije"
 ],
 [
  "16",
  "Engem vagy nekem?",
  "Ugyanaz a személy más alakban jelenik meg attól függően, milyen igét használsz.",
  "mich~Engem látnak vagy hallanak.",
  "mir~Nekem segítenek vagy válaszolnak.",
  "Er sieht #.=Lát engem.",
  "Er hilft #.=Segít nekem.",
  "Sie hört #.=Hall engem.",
  "Sie antwortet #.=Válaszol nekem."
 ],
 [
  "16",
  "Téged vagy neked?",
  "A du tárgyként dich, részes esetben dir.",
  "dich~Akit keresek vagy meglátogatok.",
  "dir~Akinek köszönetet mondok vagy segítek.",
  "Ich suche #.=Téged kereslek.",
  "Ich danke #.=Köszönöm neked.",
  "Ich besuche #.=Meglátogatlak.",
  "Ich helfe #.=Segítek neked."
 ],
 [
  "16",
  "Miért er egy tárgy?",
  "A névmást a német főnév neme alapján választjuk.",
  "Er~A der Tisch helyére kerül.",
  "Sie~A die Lampe helyére kerül.",
  "Der Tisch ist neu. # ist rund.=Az asztal új. Kerek.",
  "Die Lampe ist neu. # ist hell.=A lámpa új. Erősen világít."
 ],
 [
  "17",
  "Az enyém vagy a tiéd?",
  "Először nézd meg, kié a dolog. Itt mindkét főnév mellett ugyanaz az alak marad.",
  "mein~Az én tulajdonom.",
  "dein~A te tulajdonod.",
  "Das ist # Rad.=Ez a biciklim.",
  "Das ist # Rad.=Ez a biciklid.",
  "Hier ist # Platz.=Itt a helyem.",
  "Hier ist # Platz.=Itt a helyed."
 ],
 [
  "17",
  "Férfié vagy nőé?",
  "A birtokos határozza meg, hogy sein vagy ihr kell. A tárgy mindkét példában ugyanaz.",
  "sein~Paulé a kutya.",
  "ihr~Leáé a kutya.",
  "Paul sagt, das ist # Hund.=Paul azt mondja, ez az ő kutyája.",
  "Lea sagt, das ist # Hund.=Lea azt mondja, ez az ő kutyája."
 ],
 [
  "17",
  "Mein vagy meinen?",
  "A birtokos ugyanaz. Most a kutya szerepe változik.",
  "Mein~A kutya maga fut.",
  "Meinen~A kutyát keresem.",
  "# Hund läuft.=A kutyám fut.",
  "# Hund suche ich.=A kutyámat keresem."
 ],
 [
  "18",
  "Magamat vagy a kezemet?",
  "Nézd meg, mit mosol. Ha a kezed a tárgy, a magadra utaló szó már mir.",
  "mich~Magamat mosom.",
  "mir~A kezemet vagy az arcomat mosom.",
  "Ich wasche #.=Mosakszom.",
  "Ich wasche # die Hände.=Megmosom a kezem."
 ],
 [
  "18",
  "Ki örül?",
  "A sich freuen névmása igazodik ahhoz, ki örül.",
  "mich~Én örülök.",
  "dich~Te örülsz.",
  "Ich freue #.=Örülök.",
  "Du freust #.=Örülsz.",
  "Heute freue ich #.=Ma örülök.",
  "Heute freust du #.=Ma örülsz."
 ],
 [
  "18",
  "Mi vagy ti találkoztok?",
  "A sich treffen itt kölcsönös cselekvést jelent.",
  "uns~Mi találkozunk.",
  "euch~Ti találkoztok.",
  "Wir treffen # heute.=Ma találkozunk.",
  "Ihr trefft # heute.=Ma találkoztok."
 ],
 [
  "19",
  "Nem vagy nincs?",
  "Egy tulajdonságot itt nicht tagad. Az ein helyére tagadáskor kein kerül.",
  "nicht~A tulajdonságot tagadod.",
  "kein~Azt tagadod, hogy ez egy ilyen dolog.",
  "Das ist # teuer.=Ez nem drága.",
  "Das ist # Auto.=Ez nem autó.",
  "Das ist # kalt.=Ez nem hideg.",
  "Das ist # Wasser.=Ez nem víz."
 ],
 [
  "19",
  "Kein vagy keinen?",
  "A haben után a tárgy nemét nézd. A der alakhoz itt keinen kell.",
  "kein~A Geld és az Auto semlegesnemű.",
  "keinen~A Hund és a Schlüssel hímnemű.",
  "Ich habe # Geld.=Nincs pénzem.",
  "Ich habe # Hund.=Nincs kutyám.",
  "Wir haben # Auto.=Nincs autónk.",
  "Wir haben # Schlüssel.=Nincs kulcsunk."
 ],
 [
  "19",
  "Hanem vagy de?",
  "Ha egy tagadott dolgot másikra javítasz, a sondern segít. Egy váratlan ellentétet az aber is bevezethet.",
  "sondern~Kijavítod, mit kérsz.",
  "aber~Két eltérő állítást kapcsolsz össze.",
  "Ich möchte keinen Tee, # Wasser.=Nem teát szeretnék, hanem vizet.",
  "Ich bin müde, # ich bleibe.=Fáradt vagyok, de maradok."
 ],
 [
  "20",
  "Als vagy wie?",
  "Ha az egyik nagyobb, als kell. Ha egyformák, a so … wie párost használd.",
  "als~Különböző méretet vagy kort hasonlítasz össze.",
  "wie~Ugyanakkora vagy ugyanolyan idős.",
  "Ben ist größer # Tim.=Ben magasabb Timnél.",
  "Ben ist so groß # Tim.=Ben olyan magas, mint Tim.",
  "Eva ist älter # Mia.=Eva idősebb Miánál.",
  "Eva ist so alt # Mia.=Eva egyidős Miával."
 ],
 [
  "20",
  "Jó vagy jobb?",
  "A gut középfoka rendhagyó, a teljes szó megváltozik.",
  "gut~Egyszerűen jónak mondod.",
  "besser~Valaminél jobbnak mondod.",
  "Das klingt #.=Ez jól hangzik.",
  "Das klingt #.=Ez jobban hangzik."
 ],
 [
  "20",
  "Gyorsabb vagy a leggyorsabb?",
  "A gyorsaságot két ember között vagy egy egész csoportban is összevetheted.",
  "schneller~Gyorsabb valakinél.",
  "am schnellsten~Mindenki közül a leggyorsabb.",
  "Eva läuft # als Max.=Eva gyorsabban fut Maxnál.",
  "Eva läuft #.=Eva fut a leggyorsabban."
 ],
 [
  "21",
  "Tudok vagy szabad?",
  "Képességet vagy engedélyt akarsz kifejezni? A második ige mindkét esetben a végén marad.",
  "kann~Képes vagy rá.",
  "darf~Engedélyed van rá.",
  "Ich # schwimmen.=Tudok úszni.",
  "Ich # schwimmen.=Szabad úsznom.",
  "Ich # fahren.=Tudok vezetni.",
  "Ich # fahren.=Vezethetek, megengedték."
 ],
 [
  "21",
  "Kell vagy szeretnék?",
  "A müssen szükségességet, a möchte kívánságot fejez ki.",
  "muss~Muszáj megtenni.",
  "möchte~Meg szeretnéd tenni.",
  "Ich # gehen.=Mennem kell.",
  "Ich # gehen.=Szeretnék elmenni.",
  "Ich # arbeiten.=Dolgoznom kell.",
  "Ich # arbeiten.=Szeretnék dolgozni."
 ],
 [
  "21",
  "Nem kell vagy tilos?",
  "A nicht a segédige jelentését is megváltoztatja. Figyeld meg a két magyar mondat különbségét.",
  "musst~Nem kötelező.",
  "darfst~Nincs rá engedélyed.",
  "Du # nicht warten.=Nem kell várnod.",
  "Du # nicht warten.=Nem szabad várnod.",
  "Du # nicht zahlen.=Nem kell fizetned.",
  "Du # nicht zahlen.=Nem szabad fizetned."
 ],
 [
  "22",
  "Haben vagy sein a múltban?",
  "A warten tevékenység, az ankommen megérkezést jelöl. A múlt idejű alakot a segédigével együtt tanuld.",
  "habe~A warten és a kochen itt haben mellett áll.",
  "bin~Az ankommen és az einschlafen változást fejez ki, sein kell melléjük.",
  "Ich # gewartet.=Vártam.",
  "Ich # früh angekommen.=Korán érkeztem.",
  "Ich # gekocht.=Főztem.",
  "Ich # eingeschlafen.=Elaludtam."
 ],
 [
  "22",
  "Hová kerül a ge?",
  "A kaufen elejére ge kerül. Az einkaufen esetében az ein és a kaufen közé ékelődik.",
  "gekauft~A kaufen múltbeli alakja.",
  "eingekauft~Az einkaufen jelentése bevásárolni.",
  "Ich habe Brot #.=Vettem kenyeret.",
  "Ich habe heute #.=Ma bevásároltam."
 ],
 [
  "22",
  "Ki érkezett meg?",
  "Az angekommen nem változik. A sein alakja mondja meg, ki érkezett.",
  "ist~Egy személy érkezett.",
  "sind~Többen érkeztek.",
  "Lea # angekommen.=Lea megérkezett.",
  "Lea und Max # angekommen.=Lea és Max megérkeztek."
 ],
 [
  "23",
  "Most vagy régen?",
  "A sein múlt idejű alakja egyes szám első személyben war.",
  "bin~Most vagy valahol.",
  "war~Korábban voltál valahol.",
  "Heute # ich hier.=Ma itt vagyok.",
  "Gestern # ich hier.=Tegnap itt voltam."
 ],
 [
  "23",
  "Van vagy volt?",
  "A haben egyszerű múltjában az első és a harmadik személy egyes számban egyaránt hatte.",
  "hat~Most van neki.",
  "hatte~Régebben volt neki.",
  "Er # Zeit.=Van ideje.",
  "Er # Zeit.=Volt ideje.",
  "Mia # Glück.=Miának szerencséje van.",
  "Mia # Glück.=Miának szerencséje volt."
 ],
 [
  "23",
  "Szabályos vagy rendhagyó múlt?",
  "A spielen múltjában ott a te. A gehen szótöve teljesen átalakul.",
  "spielte~A játszani igéből képezzük.",
  "ging~A gehen rendhagyó múltja.",
  "Ben # Klavier.=Ben zongorázott.",
  "Ben # nach Hause.=Ben hazament."
 ],
 [
  "24",
  "Hogyan mondjam el, hogy később?",
  "A werden mellett az eredeti ige főnévi igenév marad. A személyt a werden mutatja.",
  "werde~Én fogom megtenni.",
  "wirst~Te fogod megtenni.",
  "Ich # anrufen.=Telefonálni fogok.",
  "Du # anrufen.=Telefonálni fogsz.",
  "Ich # warten.=Várni fogok.",
  "Du # warten.=Várni fogsz."
 ],
 [
  "24",
  "Egy ember vagy többen fognak valamit csinálni?",
  "Figyeld a nevek számát. A mondat végén a kommen nem változik.",
  "wird~Egy ember fog jönni.",
  "werden~Több ember fog jönni.",
  "Leo # kommen.=Leo jönni fog.",
  "Leo und Mia # kommen.=Leo és Mia jönni fognak."
 ],
 [
  "24",
  "Jelen idejű alak vagy werden?",
  "A morgen már jelzi a jövőt. A németben jelen idővel is beszélhetsz a jövőről. Gyakorold mindkét formát.",
  "arbeite~Ez az egyszerű jelen idejű alak.",
  "werde arbeiten~A werden után a teljes arbeiten áll.",
  "Morgen # ich.=Holnap dolgozom. (jelen idejű alak)",
  "Ich #.=Dolgozni fogok. (werden)"
 ],
 [
  "25",
  "Hol vagy hová?",
  "Az számít, hogy a parkon belül mozogsz-e, vagy a parkba tartasz. A parkban futni is lehet úgy, hogy végig bent vagy.",
  "im~Az im az in dem rövidítése. A parkon belül vagy.",
  "in den~A park a cél, belépsz oda.",
  "Ich laufe # Park.=A parkban futok.",
  "Ich laufe # Park.=Befutok a parkba.",
  "Wir gehen # Park spazieren.=A parkban sétálunk.",
  "Wir gehen # Park.=Bemegyünk a parkba."
 ],
 [
  "25",
  "Kivel vagy ki nélkül?",
  "A mit után részes eset, az ohne után tárgyeset kell.",
  "meinem~A mit után a Bruder mellé meinem kerül.",
  "meinen~Az ohne után a Bruder mellé meinen kerül.",
  "Ich komme mit # Bruder.=A fiútestvéremmel jövök.",
  "Ich komme ohne # Bruder.=A fiútestvérem nélkül jövök."
 ],
 [
  "25",
  "Nálad vagy hozzád?",
  "A bei egy helyet, a zu itt célt jelöl. Mindkettő után dir áll.",
  "bei~Már ott vagyok.",
  "zu~Oda tartok.",
  "Ich bin # dir.=Nálad vagyok.",
  "Ich komme # dir.=Hozzád megyek."
 ],
 [
  "26",
  "Olcsó vagy az olcsó?",
  "Ha a tulajdonság a főnév előtt áll, végződést kap. Az ist után itt nincs végződés.",
  "billig~Az ist után önállóan áll.",
  "billige~A der és a Stift közé kerül.",
  "Der Stift ist #.=A toll olcsó.",
  "Der # Stift ist blau.=Az olcsó toll kék."
 ],
 [
  "26",
  "Der vagy ein után?",
  "A der már jelzi a nemet. Az ein végén nincs ilyen jel, ezért itt a melléknév kapja az er végződést.",
  "alte~A der után itt elég az e.",
  "alter~Az ein mellett a melléknév végén látszik az er.",
  "Der # Mann winkt.=Az idős férfi integet.",
  "Ein # Mann winkt.=Egy idős férfi integet."
 ],
 [
  "26",
  "Miért lesz en a vége?",
  "A hímnemű névelő tárgyesetben den. Itt a melléknév is változik.",
  "rote~A der mellett a busz az alany.",
  "roten~A den mellett a busz a tárgy.",
  "Der # Bus hält.=A piros busz megáll.",
  "Ich sehe den # Bus.=Látom a piros buszt."
 ],
 [
  "27",
  "Hány vagy hányadik?",
  "A darabszám és a sorrend mást fejez ki.",
  "zwei~Darabszámot mondasz.",
  "zweite~A sorban elfoglalt helyet mondod meg.",
  "Ich nehme # Karten.=Két jegyet kérek.",
  "Das ist die # Karte.=Ez a második jegy."
 ],
 [
  "27",
  "Mi a dátum vagy mikor?",
  "Dátumnál az am az an dem rövidítése. A sorszám végén ilyenkor n is van.",
  "erste~Megnevezed a napot a der után.",
  "ersten~Megmondod, melyik napon történik valami.",
  "Heute ist der # Mai.=Ma május elseje van.",
  "Ich komme am # Mai.=Május elsején jövök."
 ],
 [
  "27",
  "Egy óra vagy egykor?",
  "Ha az Uhr szót is kimondod, az ein alakot használd. Ha az egy önállóan áll, eins lesz.",
  "ein~Utána ott van az Uhr.",
  "eins~Az egy önállóan áll.",
  "Es ist # Uhr.=Egy óra van.",
  "Es ist #.=Egy van.",
  "Wir kommen um # Uhr.=Egy órakor jövünk.",
  "Wir kommen um #.=Egykor jövünk."
 ],
 [
  "28",
  "Ok vagy tartalom?",
  "A weil megindokol valamit. A dass megmondja, mit gondolsz vagy mondasz. Mindkét példában az ige kerül a végére.",
  "weil~A miért kérdésre válaszolsz.",
  "dass~A mit mond vagy mit tud kérdésre válaszolsz.",
  "Ich gehe, # ich müde bin.=Elmegyek, mert fáradt vagyok.",
  "Ich sage, # ich müde bin.=Azt mondom, hogy fáradt vagyok.",
  "Sie bleibt, # es regnet.=Marad, mert esik.",
  "Sie weiß, # es regnet.=Tudja, hogy esik."
 ],
 [
  "28",
  "Egyszer történt vagy sokszor?",
  "Ha egyszer történt meg a múltban, als kell. Ha újra és újra megtörtént, wenn.",
  "Als~Egyszeri múltbeli esemény.",
  "Wenn~Minden egyes alkalommal megtörtént.",
  "# ich gestern ankam, schlief Paul.=Amikor tegnap megérkeztem, Paul aludt.",
  "# ich früher ankam, schlief Paul immer.=Régebben valahányszor megérkeztem, Paul mindig aludt."
 ],
 [
  "28",
  "Mi a különbség a denn és a weil között?",
  "Mindkettővel megadhatod az okot. A denn után megmarad a főmondati sorrend, a weil után az írott mintában a végére kerül az ige.",
  "ich bin müde~A denn után az ige a második helyen marad.",
  "ich müde bin~A weil után a bin zárja a tagmondatot.",
  "Ich gehe, denn #.=Elmegyek, mert fáradt vagyok.",
  "Ich gehe, weil #.=Elmegyek, mert fáradt vagyok."
 ],
 [
  "29",
  "Mi foglalja el az első helyet?",
  "Az am Freitag két szó, de egyetlen időpont. Közvetlenül utána jön a ragozott ige.",
  "lerne ich~Az időpont már elfoglalta az első helyet.",
  "ich lerne~Új főmondatban az ich az első, utána jön a lerne.",
  "Am Freitag # Deutsch.=Pénteken németül tanulok.",
  "Tom liest und # Deutsch.=Tom olvas, én pedig németül tanulok."
 ],
 [
  "29",
  "Hol van az ige a mellékmondatban?",
  "A dass után a ragozott ige a példában az utolsó helyre kerül.",
  "du kommst~A dass után a kommst zárja a tagmondatot.",
  "kommst du~Az időhatározó után a főmondatban az ige jön előbb.",
  "Ich weiß, dass #.=Tudom, hogy jössz.",
  "Heute #.=Ma jössz."
 ],
 [
  "29",
  "Mi követi az első vesszőt?",
  "Ha a teljes wenn rész elöl áll, az már betölti a főmondat első helyét. Utána rögtön a ragozott ige jön.",
  "bleiben wir~A wenn rész után rögtön a bleiben következik.",
  "wir bleiben~Az und után itt új főmondat indul a wir szóval.",
  "Wenn es regnet, # hier.=Ha esik, itt maradunk.",
  "Es regnet und # hier.=Esik, és itt maradunk."
 ]
]

