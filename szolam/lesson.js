let words = `der Tisch|az asztal|dér tis|A névelőt is jegyezd meg. Ha látod az asztalt, így változik: den Tisch.|table
die Tür|az ajtó|dí tűr|Az „ajtó” előtt a die áll. Egy új ajtó: eine neue Tür.|🚪
das Fenster|az ablak|dasz fenszter|A „das” is azt jelenti itt, hogy „az”. Tanuld együtt a két szót.|🪟
der Hund|a kutya|dér hunt|Ha ő harap, der Hund. Ha őt harapják meg, den Hund.|🐕
der Mann|a férfi|dér man|Ha őt látod, „den Mann” lesz. Magyarul a férfi szó végére kerül a t.|👨
die Frau|a nő|dí frau|Egy nő: eine Frau. Figyeld meg a szó végi e-t az eine végén.|👩
das Haus|a ház|dasz hausz|Egy szép ház: ein schönes Haus.|🏠
der Laptop|a laptop|dér leptop|A leckében hímnemű. Az „új” itt -er végű: ein neuer Laptop.|💻
das Tablet|a táblagép|dasz teblet|A kérdésben „ein Tablet” marad, mert semlegesnemű.|📱
der Bruder|a fiútestvér|dér brúder|Több fiútestvérnél az u ü-re változik: Brüder.|👦
zwei Brüder|két fiútestvér|cváj brűder|A szám után németül többes számban mondjuk a fiútestvért.|👬
ich gehe|én megyek|ih gé-e|Magadról beszélsz, ezért az ige vége -e.|🚶
er geht|ő megy|ér gét|Egy férfiról beszélsz, itt a szó vége -t.|🚶
sie gehen|ők mennek|zí gé-en|Több emberről beszélsz, ezért -en a vége.|🚶‍♀️
ich sehe|én látok|ih zé-e|Akit látok, arra a „kit?” kérdés illik.|👀
beißt|harap|bájszt|A példában egy kutya harap. A szó végén t hangzik.|🐶
morgen|holnap|morgen|Ha ezzel kezdesz, rögtön utána jön a ragozott ige.|📅
ich fahre|utazom|ih fáre|Járművel mész. A „holnap” mellett is jó ez az alak.|🚆
nach Paris|Párizsba|náh parísz|A magyar -ba helyén itt külön szó áll a város előtt.|🗼
weil|mert|vájl|Az okot mondod el utána. A ragozott ige a tagmondat végére kerül.|💬
nicht|nem|niht|Tagadásra használod. A „nicht kommen” jelentése: nem jönni.|✋
kommen|jönni|kommen|A „tudok” mellett így marad: Ich kann kommen. El tudok jönni.|🚶
ich kann|tudok|ih kan|Ezt követheti például az, hogy jönni.|💡
ich arbeite|dolgozom|ih árbájte|Most is dolgozhatok, vagy ez lehet a rendszeres munkám.|💼
bei Google|a Google-nél|báj gúgl|A bei itt a munkahelyet mutatja.|💼
da drüben|amott|dá drűben|A két szó együtt egy távolabbi helyet mutat.|👉
ein neuer Laptop|egy új laptop|ájn nojer leptop|Az „új” a tanult példában -er végű.|💻
eine intelligente Frau|egy intelligens nő|ájne inteligente frau|A nő előtt az „egy” és az „intelligens” is e-re végződik.|👩
ein schönes Haus|egy szép ház|ájn sőnesz hausz|A semlegesnemű ház előtt az ein után az „es” jelzi a nemet.|🏡
er hat|neki van|ér hat|Birtoklást fejez ki. Például két fiútestvére van.|👬
Hast du ein Tablet?|Van táblagéped?|haszt dú ájn teblet|Igen vagy nem lehet a válasz. Az ige előre kerül.|📱
Öffnen Sie das Fenster!|Nyissa ki az ablakot!|öfnen zí dasz fenszter|Udvarias kérés. A cselekvést jelentő szó van elöl.|🪟
Ist das ein Mann?|Az egy férfi?|iszt dasz ájn man|Itt megnevezed, ki az. Ezért marad „ein”.|👤
einen Mann|egy férfit|ájnen man|Kit látok? Egy férfit. Az ein végére -en kerül.|👤`.split('\n').map(line=>line.split('|'))
let rules = `___ Tür|die|der|das|Az ajtó névelője die. Ezt a kettőt együtt jegyezd meg.|die Tür|az ajtó|dí tűr
Ich sehe ___ Tisch.|den|der|die|Mit látok? Az asztalt. A der helyére den kerül, ahogy a magyarban az asztal végére t.|Ich sehe den Tisch.|Látom az asztalt.|ih zé-e dén tis
Der Hund beißt den Mann. Ki harap?|A kutya|A férfi|Mindketten|A der Hund jelöli azt, aki harap. A den Mann azt, akit megharapnak.|Der Hund beißt den Mann.|A kutya megharapja a férfit.|dér hunt bájszt dén man
Den Hund beißt der Mann. Kit harapnak meg?|A kutyát|A férfit|Senkit|A den Hund most elöl áll, de továbbra is őt harapják meg. A der Mann mutatja, ki harap.|Den Hund beißt der Mann.|A kutyát a férfi harapja meg.|dén hunt bájszt dér man
Da drüben sehe ich ___ Mann.|einen|ein|eine|Kit látok? Egy férfit. Ezért lesz az ein végén -en.|Da drüben sehe ich einen Mann.|Amott látok egy férfit.|dá drűben zé-e ih ájnen man
Ein ___ Haus|schönes|schöner|schöne|A ház névelője das. Az ein után az -es kerül a szép végére.|ein schönes Haus|egy szép ház|ájn sőnesz hausz
Eine ___ Frau|intelligente|intelligentes|intelligenter|A nő névelője die. Az eine után itt -e kerül a tulajdonság végére.|eine intelligente Frau|egy intelligens nő|ájne inteligente frau
Ein ___ Tisch|neuer|neues|neue|A Tisch névelője der. Az ein után az új szó végén az -er mutatja ezt.|ein neuer Tisch|egy új asztal|ájn nojer tis
Er ___ zwei Brüder.|hat|hast|haben|Ő az, akinek van két fiútestvére. Az er mellé itt hat kell.|Er hat zwei Brüder.|Két fiútestvére van.|ér hat cváj brűder
Morgen ___ nach Paris.|fahre ich|ich fahre|ich fahren|A holnap elfoglalja az első helyet. A másodikra az utazom kerül, aztán az én.|Morgen fahre ich nach Paris.|Holnap Párizsba utazom.|morgen fáre ih náh parísz
… weil ich nach Paris ___.|fahre|fahren|fährst|A mert után itt az utazom a végére kerül. Magamról beszélek, ezért -e a vége.|weil ich nach Paris fahre|mert Párizsba utazom|vájl ih náh parísz fáre
Miért a Hast az első szó? Hast du ein Tablet?|Igen vagy nem lehet a válasz.|Mert egy emberről van szó.|Mert a táblagép semlegesnemű.|Ha arra kérdezel rá, van-e valakinek valamije, a ragozott ige áll elöl.|Hast du ein Tablet?|Van táblagéped?|haszt dú ájn teblet
___ Sie das Fenster!|Öffnen|Öffnest|Öffnet|Udvariasan kérsz valakit. Előre kerül a cselekvés, utána jön az Ön.|Öffnen Sie das Fenster!|Nyissa ki az ablakot!|öfnen zí dasz fenszter
Ich arbeite. Ez mikor lehet igaz?|Most és rendszeresen is.|Csak most.|Csak rendszeresen.|Ugyanazt az alakot használod mindkettőre. A körülményekből derül ki, melyikre gondolsz.|Ich arbeite bei Google.|A Google-nél dolgozom.|ih árbájte báj gúgl
Melyik jelenti azt, hogy dolgoztam?|Mindkettő|Csak az ich arbeitete|Csak az ich habe gearbeitet|Mindkettő múlt idő. Beszélgetésben gyakori a két szóból álló forma, történetekben az egyszavas.|Ich habe gearbeitet. / Ich arbeitete.|Dolgoztam.|ih hábe geárbájtet / ih árbájtete`.split('\n').map(line=>line.split('|'))

