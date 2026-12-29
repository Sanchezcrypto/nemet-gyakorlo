// Hungarian reading aids for the words in practice-data.js.
const drillSounds={
 schon:'són', spielst:'spílszt', nimmst:'nimszt', frei:'fráj', licht:'liht', aus:'ausz', macht:'maht', radio:'rádió', machen:'mahen', her:'hér', warum:'varum', ab:'ap', lernt:'lernt', wartet:'vartet', dort:'dort', wohnung:'vónung', übung:'űbung', häuschen:'hojszhen', stühle:'stűle',
 sehen:'zéen', von:'fon', kaufen:'kaufen', sprechen:'sprehen', lehrerin:'lérerin', lehrers:'lérersz', ihn:'ín', ihm:'ím', oft:'oft', unser:'unzer', unsere:'unzere', über:'űber', besonders:'bezondersz', keine:'kájne', schnell:'snel', müssen:'müszen', aufstehen:'aufstéen', gelernt:'gelernt', gekommen:'gekommen', gearbeitet:'gearbájtet', fuß:'fúsz', gegangen:'gegangen', gespielt:'gespílt', gefahren:'gefáren', warst:'várszt', hattest:'hateszt', lernen:'lernen', neuer:'nojer', neues:'nojesz', singt:'zingt',
 abends:'ábentsz', aber:'áber', allein:'alájn', als:'alsz', alt:'alt', alte:'alte', alter:'alter', am:'am', an:'an', angekommen:'angekommen', ankam:'ankám', anna:'anna', anrufen:'anrúfen', antwortet:'antvortet', arbeite:'arbájte', arbeiten:'arbájten', arbeitest:'arbájteszt', arbeitet:'arbájtet', auf:'auf', auto:'autó',
 ball:'bal', bei:'báj', ben:'ben', bereit:'berájt', besser:'beszer', besuch:'bezúh', besuche:'bezúhe', bett:'bet', billig:'bilih', billige:'bilige', bin:'bin', bist:'biszt', bitte:'bite', blau:'blau', bleibe:'blájbe', bleiben:'blájben', bleibt:'blájpt', brief:'bríf', brot:'brót', bruder:'brúder',
 bruders:'brúdersz', brötchen:'brőthen', buch:'búh', bus:'busz', bücher:'bűher', café:'kafé', da:'dá', danke:'danke', darf:'darf', darfst:'darfszt', das:'dasz', dass:'dasz', dein:'dájn', dem:'dém', den:'dén', denn:'den', der:'dér', des:'desz', deutsch:'dojcs', dich:'dih',
 die:'dí', dir:'dír', drei:'dráj', du:'dú', durst:'durszt', ein:'ájn', eine:'ájne', einen:'ájnen', eingekauft:'ájngekauft', eingeschlafen:'ájngesláfen', eins:'ájnsz', er:'ér', erste:'érszte', ersten:'érszten', es:'esz', essen:'eszen', euch:'ojh', euro:'ojró', eva:'éva', fahren:'fáren',
 fahrt:'fárt', fehlen:'félen', fehlt:'félt', fenster:'fenszter', fertig:'fertih', fieber:'fíber', frau:'frau', freiheit:'frájhájt', freitag:'frájták', freue:'froje', freund:'frojnt', freust:'frojszt', früh:'frű', früher:'frűer', fährt:'fért', für:'fűr', garten:'garten', gebe:'gébe', gehe:'gée', gehen:'géen',
 gehst:'gészt', geht:'gét', gekauft:'gekauft', gekocht:'gekoht', geld:'gelt', gern:'gern', gestern:'gesztern', gewartet:'gevartet', ging:'ging', gleich:'glájh', glück:'glük', groß:'grósz', größer:'grőszer', grüßt:'grűszt', gut:'gút', habe:'hábe', haben:'háben', habt:'hápt', hans:'hansz', hast:'haszt',
 hat:'hat', hatte:'hate', haus:'hausz', hause:'hauze', helfe:'helfe', helfen:'helfen', hell:'hel', heute:'hojte', hier:'hír', hilft:'hilft', hund:'hunt', hunger:'hunger', hält:'helt', hände:'hende', hört:'hőrt', ich:'ih', ihr:'ír', im:'im', immer:'immer', in:'in',
 ins:'insz', ist:'iszt', jetzt:'ject', jungen:'jungen', kalt:'kalt', kann:'kan', karte:'karte', karten:'karten', katze:'kace', kaufe:'kaufe', kauft:'kauft', kein:'kájn', keinen:'kájnen', kind:'kint', kindern:'kindern', kindes:'kindesz', kino:'kínó', klavier:'klavír', klingt:'klingt', komm:'kom',
 komme:'komme', kommen:'kommen', kommst:'komszt', kommt:'komt', krank:'krank', köln:'köln', lampe:'lampe', laufe:'laufe', lea:'léa', leas:'léasz', lehrer:'lérer', lena:'léna', leo:'léó', lerne:'lerne', lernst:'lernszt', lese:'léze', lest:'lészt', lies:'lísz', liest:'líszt', lili:'lili',
 läuft:'lojft', mach:'mah', mache:'mahe', mai:'máj', mann:'man', mara:'mára', max:'maksz', mein:'májn', meine:'májne', meinem:'májnem', meinen:'májnen', meiner:'májner', meines:'májnesz', messer:'meszer', mia:'mía', mich:'mih', mir:'mír', mit:'mit', montag:'mónták', morgen:'morgen',
 muss:'musz', musst:'muszt', mutter:'muter', mädchen:'médhen', möchte:'möhte', müde:'műde', nach:'náh', nehme:'néme', nett:'net', neu:'noj', nicht:'niht', offen:'ofen', ohne:'óne', park:'park', passiert:'paszírt', paul:'paul', platz:'plac', rad:'rát', regnet:'régnet', rein:'rájn',
 rot:'rót', rote:'róte', roten:'róten', rufe:'rúfe', rund:'runt', sage:'záge', sagt:'zákt', schlief:'slíf', schläft:'sléft', schlüssel:'slüszel', schneller:'sneller', schnellsten:'snelszten', schwester:'sveszter', schwimmen:'svimmen', sehe:'zée', seid:'zájt', sein:'zájn', sie:'zí', sieht:'zít', sind:'zint',
 so:'zó', sondern:'zondern', spazieren:'spacíren', spielen:'spílen', spielt:'spílt', spielte:'spílte', spreche:'sprehe', spricht:'spriht', später:'spéter', stehe:'stée', steht:'stét', stift:'stift', stuhl:'stúl', suche:'zúhe', suchen:'zúhen', sucht:'zúht', tanzen:'tancen', tanzt:'tanct', tasche:'tase', taschen:'tasen',
 tee:'té', tennis:'tenisz', teuer:'tojer', text:'tekszt', tim:'tim', tisch:'tis', tom:'tom', treffen:'trefen', trefft:'treft', tür:'tűr', uhr:'úr', um:'um', und:'unt', uns:'unsz', vater:'fáter', vaters:'fátersz', viel:'fíl', wann:'van', war:'vár', warte:'varte',
 warten:'varten', was:'vasz', wasche:'vase', wasser:'vaszer', weil:'vájl', weiß:'vájsz', wenn:'ven', wer:'vér', werde:'vérde', werden:'vérden', wie:'ví', winkt:'vinkt', wir:'vír', wird:'virt', wirst:'virszt', wo:'vó', woher:'vohér', wohin:'vohin', wohnen:'vónen', wohnt:'vónt',
 zahlen:'cálen', zeit:'cájt', zeitung:'cájtung', zimmer:'cimer', zu:'cú', zusammen:'cuzammen', zwei:'cváj', zweite:'cvájte', älter:'elter'
}
function drillReading(text){
 return text.replace(/\p{L}+/gu,w=>drillSounds[w.toLowerCase()]??w)
}
function soundsLike(text){
 const reading=drillReading(text)
 return '<div class="drillSound" lang="hu"><span>Kiejtés</span> '+escapeText(reading)+'</div>'
}
function drillOption(text){
 return '<span lang="de">'+escapeText(text)+'</span><span class="optionSound" lang="hu">'+escapeText(drillReading(text))+'</span>'
}
