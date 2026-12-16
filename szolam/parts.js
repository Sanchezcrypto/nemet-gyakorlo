const translations = [
 'az|asztal','az|ajtó','az|ablak','a|kutya','a|férfi','a|nő','a|ház','a|laptop','a|táblagép','a|fiútestvér','két|fiútestvér',
 'én|megyek','ő|megy','ők|mennek','én|látok','harap','holnap','én|utazom','-ba|Párizs','mert','nem','jönni','én|tudok','én|dolgozom','-nél|Google','ott|odaát','egy|új|laptop','egy|intelligens|nő','egy|szép|ház','ő|van neki','van|neked|egy|táblagéped','nyissa ki|Ön|az|ablakot','van|az|egy|férfi','egy|férfit'
]
const examples = [
 'az|ajtó','én|látom|az|asztalt','a|kutya|megharapja|a|férfit','a|kutyát|megharapja|a|férfi','ott|odaát|látok|én|egy|férfit','egy|szép|ház','egy|intelligens|nő','egy|új|asztal','ő|van neki|két|fiútestvére','holnap|utazom|én|-ba|Párizs','mert|én|-ba|Párizs|utazom','van|neked|egy|táblagéped','nyissa ki|Ön|az|ablakot','én|dolgozom|-nél|Google','én|a múlt idő jele|dolgoztam|/|én|dolgoztam'
]
function breakdown(item, grammar) {
 const [de,,pron]=grammar?item.slice(5):item
 const meanings=(grammar?examples[rules.indexOf(item)]:translations[words.indexOf(item)]).split('|')
 const sounds=pron.split(' ')
 return '<div class="parts">'+de.split(' ').map((word,i)=>word==='/'?'<hr>':
 '<div><b>'+word+'</b><span>'+meanings[i]+'</span><em>'+sounds[i]+'</em></div>').join('')+'</div>'
}
