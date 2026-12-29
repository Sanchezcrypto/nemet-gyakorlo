// One short reason per exercise. Reuse a pair only when both contexts share the same cue.
const shortReasons=`
0|Az „asztal” németül der Tisch. A der is a szóhoz tartozik.|A „lámpa” németül die Lampe. A die is a szóhoz tartozik.|A széket így jegyezd meg együtt a névelővel: der Stuhl.|Az „ajtó” németül die Tür. A die szót is tanuld hozzá.
1|Das Kind jelentése „a gyerek”. Egy gyerek így lesz ein Kind.|Die Frau jelentése „a nő”. Egy nő így lesz eine Frau.|A Haus elé das jár, ezért „egy ház” németül ein Haus.|A Katze elé die jár, ezért „egy macska” németül eine Katze.
2|Ki lát engem? A férfi, vagyis der Mann.|Kit látok? A férfit. A der Mann ilyenkor den Mann lesz.|Ki keres minket? A férfi, vagyis der Mann.|Kit keresünk? A férfit, ezért den Mann kell.
3|Én megyek, ezért ich gehe.|Ő megy, ezért er geht.|A „megyek” szóban benne van az én. Az ich mellé gehe kell.|Leo egyedül megy. A nevéhez a geht alak illik.
4|A Heute már az első helyen áll. Utána az ige jön, ezért komme ich.|Az und után új mondat kezdődik. „Én jövök” németül ich komme.|Az Am Montag már az első helyen áll. Utána az ige jön, ezért komme ich.|Az und után az „én” jön először, ezért ich komme.
5|Én tanulok, ezért az ige vége -e.|Te tanulsz, ezért az ige vége -st.
6|Mara egyedül lakik itt, ezért wohnt.|Mara és Tom ketten vannak, ezért wohnen.|Ben egy ember, ezért wohnt.|A wir jelentése „mi”. Hozzá a wohnen alak illik.
7|A du tegezés. A kommen vége ilyenkor -st.|A nagybetűs Sie magázás. Az ige marad kommen.
8|Egy nő játszik. A sie itt „ő”, ezért spielt.|Többen játszanak. A sie itt „ők”, ezért spielen.
9|Az arbeit t-re végződik. A du miatt -st kell, elé még egy e kerül.|Er mellett a végződés -et, így lesz arbeitet.|A du mellett az arbeit végére -est kerül.|Az ihr jelentése „ti”. Itt az arbeit végére -et kerül.
10|A tanz végén már van z, ezért du mellett csak t kerül hozzá.|A wir mellett a tanzen alak kell.|Er egy embert jelöl, így a tanz végére t kerül.|Itt többen táncolnak. Az „ők táncolnak” németül sie tanzen.
11|Er mellett a fahren a betűje ä lesz, így kapod a fährt alakot.|Az ihr mellett marad az a. „Ti utaztok” németül ihr fahrt.|Anna egy ember, ezért ugyanaz az alak kell, mint a sie fährt kifejezésben.|A kérdésben is ihr a „ti”, ezért fahrt kell.
12|Én olvasok, ezért ich lese.|Mia egyedül olvas. A lesen ilyenkor liest lesz.|Az ich mellett lese kell, akkor is, ha az Abends áll elöl.|Az „ő olvas” németül er liest.
13|Az ich mellett a sprechen vége -e lesz.|Hansról van szó. A sprechen első e-je i lesz, így kapod a spricht alakot.
14|A müde azt mondja meg, milyen vagyok. „Fáradt vagyok” németül ich bin müde.|Az „éhes vagyok” németül ich habe Hunger. Ezt így együtt tanuld meg.|A zu Hause azt mondja meg, hol vagyok. A „vagyok” itt bin.|A „van időm” németül ich habe Zeit.
15|„Itt vagy” németül du bist hier.|Van egy biciklid. A „van valamid” németül du hast.|Azt mondod, hogy egyedül vagy. A „vagy” itt bist.|A „szerencséd van” németül du hast Glück.
16|Lili kedves. A német mondatban a „kedves” elé kell az ist.|Lilinek van egy macskája. A „van neki” itt hat.|Paul beteg. A németben a név és a krank közé kell az ist.|Paulnak láza van. A „láza van” németül hat Fieber.
17|Wir azt jelenti, hogy „mi”. A „vagyunk” hozzá sind.|Ihr azt jelenti, hogy „ti”. A „vagytok” hozzá seid.
18|A „vendégünk van” németül wir haben Besuch.|A „vendégetek van” németül ihr habt Besuch.|A nagybetűs Sie magázás, ezért haben kell.|Az ihr jelentése „ti”, ezért habt kell.
19|A „van pénzed?” kérdésben a du hast sorrendje megfordul.|Az „ott vagy?” kérdésben a du bist sorrendje megfordul.|A „szomjas vagy” németül du hast Durst. Kérdésben a Hast kerül előre.|A „készen vagy” németül du bist fertig. Kérdésben a Bist kerül előre.
20|Az aufmachen jelentése kinyitni. Az auf a mondat végére kerül.|A zumachen jelentése becsukni. A zu a mondat végére kerül.
21|A „felhívlak” igéje az anrufen. Az an itt a mondat végére kerül.|A „tudlak” miatt kann kell. Utána az anrufen egyben marad.
22|A „felkelni” németül aufstehen. Az auf kerül a mondat végére.|A „bevásárolni” németül einkaufen. Az ein kerül a mondat végére.
23|Egy embernek szólsz. A „gyere” németül komm.|Több embernek szólsz. A „gyertek” németül kommt.
24|Egy embert tegezel. A „várj” németül warte.|Magázol, ezért a „várjon” németül warten Sie.
25|Egy embernek mondod, hogy olvass. A lesen ilyenkor lies lesz.|Több embert kérsz. Az „olvassatok” németül lest.
26|Azt kérdezed, hol van valaki. A „hol” németül wo.|A célra kérdezel rá. A „hová” németül wohin.|A lakóhelyre kérdezel rá. A „hol” németül wo.|Az úti célra kérdezel rá, ezért wohin kell.
27|Személyre kérdezel. A „ki” németül wer.|Azt kérdezed, mi történik. A „mi” itt was.|Egy emberre kérdezel rá, ezért wer kell.|Egy dologra kérdezel rá, ezért was kell.
28|A pont jelzi, hogy kijelentesz valamit. Elöl áll a du.|Eldöntendő kérdésben az ige kerül előre, ezért Lernst du.
29|„Egy kutya” németül ein Hund. Most említed először.|„A kutya” németül der Hund. Már tudjuk, melyik kutyáról van szó.
30|Der Tisch mellett az „egy” alakja ein.|Die Lampe mellett az „egy” alakja eine.|Das Bett mellett az „egy” alakja ein.|Die Uhr mellett az „egy” alakja eine.
31|Az ist mutatja, hogy egy ablakról van szó. Egyes számban das Fenster.|A sind mutatja, hogy több ablakról van szó. Többes számban die Fenster.
32|A Zeitung -ung végű főnév, ezért die jár elé.|A Brötchen végén a -chen miatt das kell.|A Freiheit végén a -heit miatt die kell.|A Mädchen végén a -chen miatt das kell.
33|Az Essen itt az ételt jelenti. Főnév, ezért nagy E-vel kezdődik.|Az essen itt azt jelenti, hogy eszünk. Ige, ezért kis e-vel kezdődik.
34|A „kert” németül der Garten. Ezt együtt jegyezd meg.|A „szoba” németül das Zimmer. Ezt együtt jegyezd meg.|A „kulcs” németül der Schlüssel. Ezt együtt jegyezd meg.|A „kés” németül das Messer. Ezt együtt jegyezd meg.
35|Az ein egyetlen könyvet jelent, ezért Buch kell.|A zwei kettőt jelent. Többes számban Buch helyett Bücher áll.
36|Az eine egyetlen táskát jelöl, ezért Tasche kell.|Három táskáról van szó. A Tasche többes száma Taschen.
37|Der Lehrer egy tanár. Egy emberhez ist kell.|Die Lehrer több tanár. Több emberhez sind kell.
38|Ki köszönti Miát? A férfi, tehát der Mann.|Kit köszönt Mia? A férfit, tehát den Mann.
39|Kit látok? A férfit. A der Mann alakja itt den Mann.|Kinek segítek? A férfinak. A der Mann alakja itt dem Mann.
40|Kinek adok kenyeret? A gyereknek, ezért dem Kind.|Kié a kenyér? A gyereké, ezért des Kindes.
41|Ki jön? A tanár, ezért der Lehrer.|Kit látok? A tanárt, ezért den Lehrer.
42|Azt mondod meg, hogy ki ő. „Egy barát” németül ein Freund.|Kit keresek? Egy barátot. Az ein itt einen lesz.
43|Egy euró hiányzik, ezért fehlt.|Két euró hiányzik. A németben többes szám kell, ezért fehlen.
44|A busz áll meg, ezért ein Bus.|Mit látok? Egy buszt, ezért einen Bus.|A busz jön, ezért ein Bus.|Mit keresünk? Egy buszt, ezért einen Bus.
45|A für után a mein Bruder alakja meinen Bruder lesz.|A für után a meine Schwester változatlan marad.|A für után a mein Vater alakja meinen Vater lesz.|A für után a meine Mutter változatlan marad.
46|A férfi lát engem. Ő végzi a cselekvést, ezért Der Mann.|Én látom a férfit. Őt látom, ezért Den Mann, még a mondat elején is.
47|Kinek segítek? A férfinak. A der Mann itt dem Mann lesz.|Kinek segítek? A nőnek. A die Frau itt der Frau lesz.|Kinek segítünk? A gyereknek. A das Kind itt dem Kind lesz.|Kinek segítünk? Az anyának. A die Mutter itt der Mutter lesz.
48|Kinek adom a labdát? A fiúnak, ezért dem Jungen.|Mit adok a fiúnak? A labdát, ezért den Ball.
49|Egy gyereknek mondok köszönetet, ezért dem Kind.|Több gyereknek mondok köszönetet, ezért den Kindern.
50|Kié a kulcs? Az apáé. A der Vater ilyenkor des Vaters lesz.|Kié a kulcs? Az anyáé. A die Mutter ilyenkor der Mutter lesz.
51|A táska Leáé. A név végére s kerül, így lesz Leas Tasche.|Lea vásárol. Most ő cselekszik, ezért a neve nem kap s-t.
52|A bicikli a fiútestvéremé. A mein Bruder itt meines Bruders lesz.|A bicikli a lánytestvéremé. A meine Schwester itt meiner Schwester lesz.
53|Kit lát? Engem, vagyis mich.|Kinek segít? Nekem, vagyis mir.|Kit hall? Engem, vagyis mich.|Kinek válaszol? Nekem, vagyis mir.
54|Kit keresek? Téged, vagyis dich.|Kinek mondok köszönetet? Neked, vagyis dir.|Kit látogatok meg? Téged, vagyis dich.|Kinek segítek? Neked, vagyis dir.
55|Az asztal névelője der. Ha a Tisch szót helyettesíted, er kell.|A lámpa névelője die. Ha a Lampe szót helyettesíted, sie kell.
56|Az enyém, ezért mein kell.|A tiéd, ezért dein kell.
57|A kutya Paulé. A „kutyája” itt sein Hund.|A kutya Leáé. A „kutyája” itt ihr Hund.
58|A kutyám fut. Ő cselekszik, ezért mein Hund.|Kit keresek? A kutyámat, ezért meinen Hund.
59|Kit mosok? Magamat. Ezért mich kell.|A kezemet mosom. A saját kezemről van szó, ezért mir die Hände.
60|Én örülök. Ezt együtt jegyezd meg, ich freue mich.|Te örülsz. Ezt együtt jegyezd meg, du freust dich.
61|Mi találkozunk egymással. A wir párja itt uns.|Ti találkoztok egymással. Az ihr párja itt euch.
62|A „drága” tulajdonságot tagadod. A „nem drága” németül nicht teuer.|Az „egy autó” ein Auto. Tagadva kein Auto.|A „hideg” tulajdonságot tagadod, ezért nicht kalt.|Azt mondod, hogy ez nem víz. A Wasser elé kein kell.
63|A Geld névelője das. A „nincs pénzem” kifejezésben kein Geld áll.|A Hund névelője der. A habe után a kein itt keinen lesz.|Az Auto névelője das. A haben után itt kein Auto áll.|A Schlüssel névelője der. A haben után itt keinen Schlüssel áll.
64|Kijavítod, mit kérsz. A „hanem” németül sondern.|Fáradt vagy, mégis maradsz. A „de” németül aber.
65|A größer azt jelenti, hogy magasabb. Utána a „mint” németül als.|A so groß azt jelenti, hogy ugyanolyan magas. A so párja wie.|Az älter azt jelenti, hogy idősebb. Utána als kell.|A so alt azt jelenti, hogy ugyanannyi idős. A so párja wie.
66|A „jól hangzik” kifejezésben a „jól” németül gut.|A „jobban hangzik” kifejezésben a „jobban” németül besser.
67|Maxhoz hasonlítod Évát. A „gyorsabban” németül schneller.|Éva fut a leggyorsabban. A „leggyorsabban” németül am schnellsten.
68|Képes vagy rá. A „tudok” itt kann.|Engedélyed van rá. A „szabad” itt darf.
69|Meg kell tenned. A „kell” itt muss.|Szeretnéd megtenni. A „szeretnék” németül möchte.
70|Nem kötelező megtenned. A „nem kell” itt musst nicht.|Tilos megtenned. A „nem szabad” itt darfst nicht.
71|A warten múlt idejét így tanuld meg, ich habe gewartet.|A „megérkeztem” németül ich bin angekommen.|A „főztem” németül ich habe gekocht.|Az „elaludtam” németül ich bin eingeschlafen.
72|A kaufen jelentése venni. A „vettem” alak habe gekauft.|Az einkaufen jelentése bevásárolni. Az ein megmarad az eingekauft elején.
73|Lea egyedül érkezett, ezért ist angekommen.|Lea és Max ketten érkeztek, ezért sind angekommen.
74|A heute azt jelenti, hogy ma. A „vagyok” itt bin.|A gestern azt jelenti, hogy tegnap. A „voltam” itt war.
75|Most van ideje. A „van neki” itt hat.|Korábban volt ideje. A hat múlt ideje hatte.|Most van szerencséje, ezért hat Glück.|Korábban volt szerencséje, ezért hatte Glück.
76|A spielen múlt idejében a spiel végére -te kerül.|A gehen múlt idejét külön jegyezd meg. A „ment” németül ging.
77|Én fogom csinálni, ezért ich werde.|Te fogod csinálni, ezért du wirst.
78|Leo egy ember. A „jönni fog” itt wird kommen.|Leo és Mia ketten vannak. A „jönni fognak” itt werden kommen.
79|A Morgen már jelzi, hogy holnap lesz. Az arbeite közvetlenül utána áll.|A „dolgozni fogok” németül ich werde arbeiten.
80|A parkon belül futok. A „parkban” németül im Park.|A parkba futok be. A „parkba” németül in den Park.|A parkon belül sétálunk, ezért im Park.|A park a célunk, ezért in den Park.
81|A mit után a mein Bruder alakja meinem Bruder lesz.|Az ohne után a mein Bruder alakja meinen Bruder lesz.
82|Már nálad vagyok. A „nálad” németül bei dir.|Hozzád tartok. A „hozzád” németül zu dir.
83|Az ist után az olcsó szó önmagában áll, ezért billig.|A „billig” a Stift előtt áll. A der után itt kap egy e-t.
84|A der már jelzi a hímnemet. Az alt végére itt csak e kerül.|Az ein nem mutatja, hogy a Mann hímnemű. Ezt az alter végén az -er jelzi.
85|A busz áll meg. A der után itt rote áll.|A buszt látom. A den után a rot végére -en kerül.
86|Hány jegyet? Kettőt, vagyis zwei.|Melyik jegy? A második, vagyis die zweite Karte.
87|A dátumot mondod meg. A der után erste áll.|Mikor jövök? Május elsején. Az am után ersten áll.
88|Az Uhr előtt az „egy” alakja ein.|Az Uhr nincs kiírva, ezért az „egy” itt eins.
89|Az okot mondod el. A „mert” németül weil.|Mit mondok? Azt, hogy fáradt vagyok. A „hogy” itt dass.|Az eső az oka annak, hogy marad. A „mert” itt weil.|Mit tud? Azt, hogy esik. A „hogy” itt dass.
90|Egyszer történt tegnap. A múltbeli egyszeri „amikor” itt als.|Az immer jelzi, hogy többször megtörtént. A „valahányszor” itt wenn.
91|A denn után marad a megszokott sorrend, ich bin müde.|A weil után a bin a végére kerül, ezért ich müde bin.
92|Az Am Freitag már az első helyen áll. Utána a lerne jön, majd az ich.|Az und után új mondat indul. Az „én tanulok” németül ich lerne.
93|A dass után a kommst a végére kerül, ezért du kommst.|A Heute után rögtön az ige jön, ezért kommst du.
94|A Wenn es regnet már elfoglalja az első helyet. A vessző után a bleiben jön.|Az und után új mondat indul. A „mi maradunk” németül wir bleiben.
`.trim().split(/\r?\n/).map(line=>line.split('|').slice(1))
const plusReasons=`
0|A szék németül der Stuhl. A der szót is jegyezd meg.|Az ágy németül das Bett. A das szót is jegyezd meg.|Az asztal németül der Tisch.|Az ablak németül das Fenster.|A labda németül der Ball.|A könyv németül das Buch.
1|A könyv das Buch. Egy könyv így lesz ein Buch.|A táska die Tasche. Egy táska így lesz eine Tasche.|A das Bett elé az „egy” helyén ein kell.|A die Lampe elé az „egy” helyén eine kell.|A der Stuhl elé az „egy” helyén ein kell.|A die Katze elé az „egy” helyén eine kell.
2|Mit keresek? A labdát. A der Ball itt den Ball lesz.|A táska die Tasche. Ha keresem, akkor is die Tasche marad.|Mit keres Anna? A kulcsot. A der Schlüssel itt den Schlüssel lesz.|A macska die Katze. Ha Anna keresi, akkor is die Katze marad.|Mit keresünk? A tollat. A der Stift itt den Stift lesz.|Az újság die Zeitung. Ha keressük, akkor is die Zeitung marad.
3|Az „én vagyok” németül ich bin.|A „te vagy” németül du bist.
4|A Heute már az első helyen áll. Utána rögtön a lerne jön.|Az und után az „én tanulok” sorrendje ich lerne.|Az Am Freitag már az első helyen áll. Utána rögtön a lerne jön.|Az und után az „én tanulok” sorrendje ich lerne.|Az Am Montag már az első helyen áll. Utána rögtön a lerne jön.|Az und után az „én tanulok” sorrendje ich lerne.
5|A du miatt a spiel végére -st kerül.|A wir miatt a spiel végére -en kerül.
6|Az „én veszem” németül ich nehme.|A du mellett a nehmen eleje is változik. Együtt tanuld meg, du nimmst.
7|Egy emberről van szó, ezért hat kell.|Két név van az und két oldalán. Ketten vannak, ezért haben kell.
8|A felkapcsolás igéje anmachen. Az an a végére kerül.|A lekapcsolás igéje ausmachen. Az aus a végére kerül.|A rádiót bekapcsolja, ezért a macht párja an.|A rádiót kikapcsolja, ezért a macht párja aus.|A lámpát felkapcsoljuk, ezért a machen párja an.|A lámpát lekapcsoljuk, ezért a machen párja aus.
9|Egy embert hívsz. A „gyere” németül komm.|Két embert hívsz. A „gyertek” németül kommt.
10|Az időpontot kérdezed. A „mikor” németül wann.|Az okot kérdezed. A „miért” németül warum.
11|Ki vár? A kutya, vagyis der Hund.|Kit látok? A kutyát, ezért den Hund.|Ki dolgozik? A férfi, vagyis der Mann.|Kit lát Anna? A férfit, ezért den Mann.|Ki áll ott? A tanár, vagyis der Lehrer.|Kit keres Paul? A tanárt, ezért den Lehrer.
12|A Zeitung -ung végű főnév, ezért die kell.|A Brötchen végén a -chen miatt das kell.|A Wohnung -ung végű főnév, ezért die kell.|A Mädchen végén a -chen miatt das kell.|Az Übung -ung végű főnév, ezért die kell.|A Häuschen végén a -chen miatt das kell.
13|A das Buch egy könyv, ezért ist kell.|A die Bücher több könyv, ezért sind kell.|A der Stuhl egy szék, ezért ist kell.|A die Stühle több szék, ezért sind kell.|A Tasche egy táska, ezért ist kell.|A Taschen több táska, ezért sind kell.
14|Kit látok? A férfit. A der Mann itt den Mann lesz.|Kinek segítek? A férfinak. A der Mann itt dem Mann lesz.|Kit lát Anna? A tanárt, ezért den Lehrer.|Kinek segít Anna? A tanárnak, ezért dem Lehrer.|Kit látunk? Paul fiútestvérét, ezért den Bruder.|Kinek segítünk? Paul fiútestvérének, ezért dem Bruder.
15|Ki vár? A tanár németül der Lehrer.|Ki vár? Az anya németül die Mutter.|Ki áll ott? A fiútestvér németül der Bruder.|Ki áll ott? A lánytestvér németül die Schwester.|Ki jön? A férfi németül der Mann.|Ki jön? A nő németül die Frau.
16|A labda der Ball. Ha egyet veszek, ein helyett einen kell.|A könyv das Buch. Ha egyet veszek, marad az ein.|Az asztal der Tisch. Ha Anna egyet vesz, ein helyett einen kell.|A kenyér das Brot. Ha Anna egyet vesz, marad az ein.|A szék der Stuhl. Ha egyet veszünk, ein helyett einen kell.|Az ágy das Bett. Ha egyet veszünk, marad az ein.
17|Kivel? A tanárral. A mit után der Lehrer helyett dem Lehrer áll.|Kivel? Az anyával. A mit után die Mutter helyett der Mutter áll.|Kivel? A férfival. A mit után der Mann helyett dem Mann áll.|Kivel? A nővel. A mit után die Frau helyett der Frau áll.|Kivel? Az apával. A mit után der Vater helyett dem Vater áll.|Kivel? A tanárnővel. A mit után die Lehrerin helyett der Lehrerin áll.
18|Kié a táska? A tanáré, ezért des Lehrers.|Kié a táska? A tanárnőé, ezért der Lehrerin.|Kié a bicikli? Az apáé, ezért des Vaters.|Kié a bicikli? Az anyáé, ezért der Mutter.|Kié a kulcs? A fiútestvéré, ezért des Bruders.|Kié a kulcs? A lánytestvéré, ezért der Schwester.
19|Kit? Őt. Egy férfiról van szó, ezért ihn kell.|Kinek? Neki. Egy férfiról van szó, ezért ihm kell.
20|A ház das Haus. A „házunk” németül unser Haus.|A lakás die Wohnung. A „lakásunk” németül unsere Wohnung.|A kutya der Hund. A „kutyánk” németül unser Hund.|A macska die Katze. A „macskánk” németül unsere Katze.|A könyv das Buch. A „könyvünk” németül unser Buch.|A táska die Tasche. A „táskánk” németül unsere Tasche.
21|Én örülök, ezért a freue mellé mich kell.|Te örülsz, ezért a freust mellé dich kell.
22|A táska die Tasche, ezért a „nincs táskám” kifejezésben keine Tasche áll.|A kulcs der Schlüssel, ezért a habe után keinen Schlüssel áll.|Az újság die Zeitung, ezért a hat után keine Zeitung áll.|A toll der Stift, ezért a hat után keinen Stift áll.|A jegy die Karte, ezért a haben után keine Karte áll.|A labda der Ball, ezért a haben után keinen Ball áll.
23|A so groß jelentése „ugyanolyan magas”. A so párja wie.|A größer jelentése „magasabb”. Utána als kell.|A so alt jelentése „ugyanannyi idős”. A so párja wie.|Az älter jelentése „idősebb”. Utána als kell.|A so schnell jelentése „ugyanolyan gyorsan”. A so párja wie.|A schneller jelentése „gyorsabban”. Utána als kell.
24|Nekem kell megtennem. Az ich mellé muss kell.|Nekünk kell megtennünk. A wir mellé müssen kell.
25|A „tanultam” németül ich habe gelernt.|A „hazajöttem” németül ich bin nach Hause gekommen.|A „dolgoztam” németül ich habe gearbeitet.|A „gyalog mentem” németül ich bin zu Fuß gegangen.|A „játszottam” németül ich habe gespielt.|Az „utaztam” itt ich bin gefahren.
26|Beteg voltál. A „voltál” németül du warst.|Lázad volt. A „volt valamid” itt du hattest.|Otthon voltál. A „voltál” németül du warst.|Időd volt. A „volt valamid” itt du hattest.|Fáradt voltál. A „voltál” németül du warst.|Az „éhes voltál” németül du hattest Hunger.
27|Én fogom csinálni, ezért ich werde.|Te fogod csinálni, ezért du wirst.
28|Hol? A parkban, ezért im Park.|Hová? A parkba, ezért in den Park.|Hol? A kertben, ezért im Garten.|Hová? A kertbe, ezért in den Garten.|Hol várunk? A parkban, ezért im Park.|Hová megyünk? A parkba, ezért in den Park.
29|A der Tisch miatt a neu itt -er végződést kap.|A das Bett miatt a neu itt -es végződést kap.|A der Stuhl miatt a neu itt -er végződést kap.|A das Buch miatt a neu itt -es végződést kap.|A der Ball miatt a neu itt -er végződést kap.|A das Rad miatt a neu itt -es végződést kap.
30|Hány óra van? Két óra, vagyis zwei Uhr.|Mikor? Két órakor, vagyis um zwei Uhr.
31|A két dolgot az „és” köti össze. Ennek a német párja und.|A „de” ellentétet jelez. Németül aber.
32|A Heute már az első helyen áll. Utána a bin jön, majd az ich.|Az und után az „én vagyok” sorrendje ich bin.|A Jetzt már elfoglalja az első helyet. Utána bin ich áll.|Az und után az „én vagyok” sorrendje ich bin.|Az Am Montag egy időpont. Utána a bin jön, majd az ich.|Az und után az „én vagyok” sorrendje ich bin.
`.trim().split(/\r?\n/).map(line=>line.split('|').slice(1))
// Match the sentence itself so shuffled rounds, cards and review use the same explanation.
const lessonReasons=new Map()
const reasonRows=`
4|A „fáradt vagyok” németül ich bin müde.|Mi vagyunk a kertben. A wir mellé sind kell.|Norának van egy kutyája. A „van neki” itt hat.|A „szabadnapotok van” németül ihr habt frei.|A „már itt vagy” németül du bist schon da.|Az „éhes vagyok” németül ich habe Hunger.
5|A „felhív” igéje anrufen. A ruft után az an a mondat végére kerül.|A „rendet rakni” németül aufräumen. Az auf kerül a végére.|A bevásárlás igéje einkaufen. Az ein kerül a végére.|A „visszajönni” németül zurückkommen. A zurück kerül a végére.|A lekapcsolás igéje ausmachen. Az aus kerül a végére.|Az „elindulni” itt losfahren. A los kerül a végére.
6|Egy embert kérsz, hogy várjon. A „várj” németül warte.|Több embert hívsz. A „gyertek” németül kommt.|Magázol, ezért az ige után Sie áll. A „mutassa meg” itt zeigen Sie.|A lesen felszólító alakja egy embernek lies.|A nehmen felszólító alakja egy embernek nimm.|Több embert kérsz. A „beszéljetek” németül sprecht.
7|A kezdés időpontját kérdezed. A „mikor” németül wann.|A sál helyét keresed. A „hol” németül wo.|Az úti cél érdekel. A „hová” németül wohin.|Arra vagy kíváncsi, ki főz. A „ki” németül wer.|Azt kérdezed, jön-e Rita. Az ige kerül előre, ezért Kommt Rita…?|A nevetés okát kérdezed. A „miért” németül warum.
8|Egy bicikliről van szó. A das Fahrrad mellett az „egy” alakja ein.|Már tudjuk, melyik bicikliről van szó. A névelője das.|A macska die Katze. Egy macska így lesz eine Katze.|Egy konkrét macskáról van szó. A névelője die.|A kulcs der Schlüssel. Egy kulcs így lesz ein Schlüssel.|Egy konkrét kulcsról van szó. A névelője der.
9|A Wohnung -ung végű főnév, ezért die kell.|A Brötchen végén a -chen miatt das kell.|Az esőt a névelőjével együtt tanuld meg, der Regen.|A Freiheit végén a -heit miatt die kell.|A Kätzchen végén a -chen miatt das kell.|A nyár németül der Sommer. A der szót is jegyezd meg.
10|Több könyvről van szó. A Buch többes száma Bücher.|A drei hármat jelent. A Kind többes száma Kinder.|Két egér van. A Maus többes száma Mäuse.|Több táskáról van szó, ezért a Tasche végére n kerül.|A sind több ablakot jelez. A Fenster szó alakja ugyanaz marad.|Négy vonatról van szó. A Zug többes száma Züge.
11|Ki alszik? A kutya, vagyis der Hund.|Kit látok? A kutyát. A der Hund itt den Hund lesz.|Kinek adok vizet? A kutyának, ezért dem Hund.|Kié a labda? A kutyáé, ezért des Hundes.|Ki mosolyog? A tanárnő, vagyis die Lehrerin.|Kinek mondunk köszönetet? A tanárnőnek, ezért der Lehrerin.
12|Ki jön? Az orvos. Az Arzt névelője der.|Mi áll a ház előtt? Egy taxi. A das Taxi mellé ein kell.|A nagynéni die Tante. A „nagynéném” németül meine Tante.|Az orvosnő die Ärztin. Egy orvosnő így lesz eine Ärztin.|A nagybácsi der Onkel. A „nagybátyám” németül mein Onkel.|Mi kezdődik? Az iskola, vagyis die Schule.
13|Mit keres Lena? Egy tollat. Az ein Stift itt einen Stift lesz.|Kit látogatunk meg? A nagybácsit. A der Onkel itt den Onkel lesz.|Mit nyit ki? Az ajtót. A die Tür névelője marad die.|Mit veszek el? A kenyeret. A das Brot névelője marad das.|Mit rendel? Egy teát. Az ein Tee itt einen Tee lesz.|Mit festek? Egy képet. A das Bild miatt az ein változatlan marad.
14|Kinek segítünk? A szakácsnak. A der Koch itt dem Koch lesz.|Kinek mondok köszönetet? Az orvosnőnek, ezért der Ärztin.|Kihez tartozik a labda? A gyerekhez. A das Kind itt dem Kind lesz.|Kiknek integet Mila? A vendégeknek, ezért den Gästen.|Kinek válaszolsz? Apádnak. A dein Vater itt deinem Vater lesz.|A folgen után a „követek egy macskát” kifejezésben einer Katze áll.
15|Minek a teteje? A házé. A das Haus itt des Hauses lesz.|Minek az ajtaja? A konyháé. A die Küche itt der Küche lesz.|Minek a vége? A filmé. A der Film itt des Films lesz.|Kiknek a nevei? A vendégeké. A die Gäste itt der Gäste lesz.|A kabát Leáé. A név végére s kerül, ezért Leas.|Kiké a kert? A szüleimé. A meine Eltern itt meiner Eltern lesz.
16|Kit lát Paul? Engem, vagyis mich.|Kinek segít Lina? Nekem, vagyis mir.|Kit hallok? Téged, vagyis dich.|Kinek mondunk köszönetet? Egy férfinak. A „neki” itt ihm.|A csomag egy nőé. A gehören mellett a „neki” itt ihr.|Kiket látogat meg? Minket, vagyis uns.
17|A kutyám ugat. A der Hund mellett „az én” alakja mein.|A kutyámat hívom. A mein Hund itt meinen Hund lesz.|A táska die Tasche. A „táskád” németül deine Tasche.|Több kulcsot keresünk. A „kulcsaink” itt unsere Schlüssel.|Mia saját nagymamájáról van szó. A die Oma elé ihre kerül.|Ben a saját fiútestvérével megy. A mit után sein Bruder helyett seinem Bruder áll.
18|Kit mosok? Magamat, ezért mich.|A kezemet mosom. Németül a saját kezemre így utalok, mir die Hände.|A „te örülsz” németül du freust dich.|Mi találkozunk egymással. A wir párja itt uns.|Ti ültök le. Az ihr párja itt euch.|Eva saját maga emlékszik. Az erinnert mellé itt sich kell.
19|A kulcs der Schlüssel. A habe után a tagadó alak keinen Schlüssel.|A „forró” tulajdonságot tagadod. A „nem forró” németül nicht heiß.|A segítség die Hilfe. Tagadva keine Hilfe.|Az alvást tagadod. A „nem alszik” németül schläft nicht.|A só das Salz. A „nem só” itt kein Salz.|Azt tagadod, hogy ma jössz. A nicht a mondat végére kerül.
20|A busz lassabb. A langsam végére -er kerül.|A warm középfoka wärmer. Az a betűből ä lesz.|A „jobban” németül besser. Ezt külön tanuld meg a gut mellé.|Leo a leggyorsabb. A „leggyorsabban” németül am schnellsten.|A két bicikli ugyanannyiba kerül. A so teuer mellé wie kell.|A rövid németül kurz. A „rövidebb” alak kürzer.
21|Tudok úszni. A képességet itt a kann jelzi.|Engedélyt kérsz. A „szabad nekem?” németül darf ich?|Mennünk kell. A wir mellé müssen kell.|Maja utazni akar. Az „akar” itt will.|Nektek mondták, hogy várjatok. Az ihr mellé sollt kell.|Engedélyt kapsz a maradásra. A du mellé darfst kell.
22|A „megérkeztünk” németül wir sind angekommen.|A „vártam” németül ich habe gewartet.|A „Ben elaludt” németül Ben ist eingeschlafen.|A „Mia sütött” németül Mia hat gebacken.|A „játszottatok” németül ihr habt gespielt.|A „futottál” németül du bist gelaufen.
23|A „voltam” németül ich war.|A „szerencsénk volt” németül wir hatten Glück.|Az öffnen múlt idejében az öffne után -te áll.|A finden múlt ideje rendhagyó. A „megtalálta” itt fand.|A wegfliegen múlt ideje flog weg. A weg a végén marad.|A „voltatok” németül ihr wart.
24|Én fogok telefonálni. Az ich mellé werde kell.|Te fogsz nevetni. A du mellé wirst kell.|Lara egy ember. A „főzni fog” itt wird kochen.|Mi fogunk fizetni. A wir mellé werden kell.|Ti fogjátok látni. Az ihr mellé werdet kell.|A vendégek többen vannak. A „maradni fognak” itt werden bleiben.
25|Hol ülök? A kertben. Az in dem röviden im.|Hová megyek? A kertbe, vagyis in den Garten.|Mivel utazunk? Vonattal, vagyis mit dem Zug.|Az erdőn át fut. Az „át” itt durch.|Az ajándék neked szól. A „neked” itt für dich.|Honnan jövök? Az irodából. A „-ból” itt aus.
26|A das már jelzi a hajó nemét. A klein itt csak egy e-t kap.|Az ein nem mutatja, hogy a Boot semlegesnemű. Ezt az -es jelzi a kleines végén.|A den után az alt itt -en végződést kap.|A Brot semlegesnemű. Nincs előtte névelő, ezért a frisch végére -es kerül.|Az eine után a grün itt egy e-t kap.|A mit dem után a neu itt -en végződést kap.
27|Hányadika van? Másodika. A der után zweite áll.|Mikor jövünk? Harmadikán. Az am után dritten áll.|Mikor ér véget? Tizedikén. Az am után zehnten áll.|Hány óra van? Nyolc. A nyolc németül acht.|Hány órája? Két órája. A kettő németül zwei.|Hányadika lesz? Elseje. A der után erste áll.
28|A fáradtság az oka, hogy maradok. A „mert” németül weil.|Mit mond Leo? Azt, hogy jön. A „hogy” itt dass.|Két tevékenységet kötsz össze. Az „és” németül und.|Esik, mégis kimegyünk. A „de” németül aber.|Akkor telefonálok, amikor megérkezem. A jövőbeli „amikor” itt wenn.|Egy konkrét múltbeli érkezésről van szó. Az „amikor” itt als.
29|Az Am Abend az első helyen áll. Utána rögtön a liest jön, majd Pia.|A Nach dem Kurs már az első helyet foglalja el. Utána trinken wir áll.|A Wenn es schneit után az ige következik, ezért bleibe ich.|Igen vagy nem lehet a válasz. A du hast sorrendje a kérdésben Hast du lesz.|A dass után az arbeitest a mondat végére kerül.|A Morgen után holen wir áll. Az abholen másik része, az ab a végére kerül.
`.trim().split(/\r?\n/)
for(const line of reasonRows){
 const [u,...notes]=line.split('|')
 extra[u].sentences.forEach(([de],i)=>lessonReasons.set(u+'|'+de,notes[i]))
}
const blankNotes={
 mein:'Az „apám” németül mein Vater. Ő van itt, ezért mein kell.',
 meinen:'Kit látok? Az apámat. A mein Vater itt meinen Vater lesz.',
 meine:'Az anya die Mutter. Az „anyám” németül meine Mutter.',
 dein:'A te apádról van szó, ezért dein Vater kell.',
 der:'Ki harap? A kutya, vagyis der Hund.',
 den:'Kit látok? A kutyát. A der Hund itt den Hund lesz.',
 die:'Az ajtó németül die Tür. A die szót is jegyezd meg.',
 das:'Az ablak németül das Fenster. A das szót is jegyezd meg.',
 ein:'Ki jön? Egy férfi, vagyis ein Mann.',
 einen:'Kit látok? Egy férfit. Az ein Mann itt einen Mann lesz.',
 eine:'A nő die Frau. Egy nő így lesz eine Frau.',
 einer:'Hol dolgozom? Egy bárban. Az in után itt eine Bar helyett einer Bar áll.',
 einem:'A zu után az ein Fußballspiel alakja einem Fußballspiel lesz.',
 neuer:'A Tisch névelője der. Az ein után az -er jelzi ezt a neuer végén.',
 neue:'A Tür névelője die. Az eine után a neu itt egy e-t kap.',
 neues:'A Fenster névelője das. Az ein után az -es jelzi ezt a neues végén.'
}
function drillNote(t,c){
 const lines=t.plus?plusReasons[t.id-practiceData.length]:shortReasons[t.id]
 return lines[t.cases.indexOf(c)%lines.length]
}
function simpleReason(de,row,grammar,blank){
 if(blank)return blankNotes[de]
 if(grammar)return row[4]
 const note=lessonReasons.get(unit+'|'+de)
 if(note)return note
 const article=de.match(/^(der|die|das) ([\p{L}-]+)$/u)
 if(article)return 'A '+article[2]+' névelője '+article[1]+'. A két szót együtt jegyezd meg.'
 const obj=de.match(/^Ich sehe (den|einen|die|eine|das|ein) (\w+)\.$/)
 if(obj){
  const [,a,n]=obj
  if(a==='den'||a==='einen')return 'Mit vagy kit látok? A '+(a==='den'?'der':'ein')+' '+n+' itt '+a+' '+n+' lesz.'
  return 'A '+n+' előtt a „'+a+'” akkor is megmarad, ha ezt látom.'
 }
 const adj=de.match(/^ein(?:e)? neu(er|es|e) (\p{L}+)$/u)
 if(adj)return 'A főnév névelője '+({er:'der',es:'das',e:'die'})[adj[1]]+'. Ezért itt a neu végére -'+adj[1]+' kerül.'
 if(row?.[5]&&typeof row[3]==='string'&&row[3].length<=125)return row[3]
 const specific={'zwei Brüder':'Két testvérről van szó. A Bruder többes száma Brüder.', 'nach Paris':'A nach itt azt jelenti, hogy Párizsba mész.', 'einen Mann':'Kit? Egy férfit. Az ein Mann ilyenkor einen Mann lesz.', 'er hat':'Ha neki van valamije, az er mellé hat kerül.'}
 if(specific[de])return specific[de]
 if(row&&de.includes(' ')&&/[?!]$/.test(de))return row[3]||''
 const phrase=de.match(/^(ich|du|er|sie|wir|ihr) (\p{L}+)$/u)
 if(phrase){
  const [,who,verb]=phrase
  const root=({fährst:'fahren',schläfst:'schlafen',trägst:'tragen',wäschst:'waschen',isst:'essen',gibst:'geben',hilfst:'helfen',nimmst:'nehmen',liest:'lesen',siehst:'sehen',sprichst:'sprechen',sieht:'sehen',spricht:'sprechen',fährt:'fahren',nimmt:'nehmen',hilft:'helfen'})[verb]
  if(root)return 'A '+root+' itt így változik meg: '+de+'.'
  if(who==='du'&&verb.endsWith('est'))return 'A du miatt itt -est kerül az ige végére.'
  if(who==='du'&&verb.endsWith('st'))return 'A du miatt az ige végére -st kerül.'
  if(who==='ich'&&verb.endsWith('e'))return 'Magadról beszélsz, ezért az ige végére -e kerül.'
  if(who==='sie'&&verb.endsWith('en')&&row?.[1]?.includes('ők'))return 'Itt a sie jelentése „ők”. Ezért az ige vége -en.'
  if((who==='er'||who==='sie')&&verb.endsWith('t'))return 'Egy emberről van szó, ezért itt -t az ige vége.'
 }
 return ''
}
function shortFeedback({de,hu,v,ok,grammar=false,blank=null,row=null,pron='',card=false,missing='',parts=''}){
 const typed=typeof v==='string'&&v.trim()&&(!shortAttempt(v)||grammar||missing)
 const match=ok&&typed&&row&&!grammar?matchWriting(v,alternatives(row).forms):null
 const expected=match||(!row&&ok&&/^Dies /.test(v)&&de.startsWith("Das ")?de.replace(/^Das /,"Dies "):de)
 const changed=expected!==de
 const answerText=blank?blank[1].replace('___',expected):expected
 const solution=grammar?row[1]:missing||expected
 const word=blank||grammar||missing?solution:''
 const escaped=escapeText(answerText)
 const shown=word&&answerText.split(' ').some(s=>s.replace(/[.?!,]$/,'')===word)?escaped.replace(new RegExp('(^| )'+escapeText(word).replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+'(?=[.,!?]?( |$))'),'$1<mark>'+escapeText(word)+'</mark>'):escaped
 const hint=changed?'':simpleReason(de,row,grammar,blank)
 const status=card?'':ok?'<b class="ok">Helyes!</b>':typed?'<div class="bad">A válaszod: '+escapeText(v)+'</div>':''
 const title=grammar&&shown===escaped?'<b>Megoldás: '+escapeText(solution)+'</b>':''
 const spelling=ok&&typed&&!grammar&&v.trim()!==expected&&v.toLowerCase().replace(/[\s\p{P}]/gu,'')===expected.toLowerCase().replace(/[\s\p{P}]/gu,'')?'<small>Figyeld a minta írásmódját.</small>':''
 const sound=pron&&!changed?'<div class="drillSound">Kiejtés · '+escapeText(pron)+'</div>':''
 const trans=card||grammar?'<div>'+escapeText(hu)+'</div>':''
 return '<div class="answerBrief">'+status+title+'<h2 lang="de">'+shown+'</h2>'+sound+trans+spelling+(hint?'<p>'+escapeText(hint)+'</p>':'')+(!changed&&parts?'<details><summary>Szavanként</summary>'+parts+'</details>':'')+'</div>'
}
