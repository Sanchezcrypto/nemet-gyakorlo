const visualCues=[
 [/tisch/,'table'],[/hund/,'🐕'],[/tür/,'🚪'],[/fenster/,'🪟'],[/laptop/,'💻'],[/tablet/,'📱'],[/kaffeehaus/,'☕👥'],[/haus/,'🏠'],[/brüder/,'👦👦'],[/bruder/,'👦'],[/frau/,'👩'],[/mann\b/,'👨'],[/kaffee/,'☕'],[/pizza/,'🍕'],[/sushi/,'🍣'],[/kriminalromane?|buch|lies|lese|olvas/,'📖'],[/schreib|írsz/,'✍'],[/tennis/,'🎾'],[/fußball/,'⚽'],[/badminton/,'🏸'],[/schwimm|úsz/,'🏊'],[/\bski\b|síel/,'🎿'],[/gitarre/,'🎸'],[/musik/,'🎧🎵'],[/sing|énekel/,'🎤'],[/film|berg/,'🎬'],[/radio/,'📻'],[/u-bahn/,'🚇'],[/paris/,'🚆🗼'],[/fahr|fähr|vezet/,'🚗'],[/reis|utaz/,'🧳✈'],[/schlaf|schläf|alsz|alud/,'🛌💤'],[/regne|esik az eső/,'🌧'],[/arbeit|dolgoz/,'💼'],[/hemd|t-shirt|träg|visel/,'👕'],[/wasch|wäsch|mosol/,'🧼💧'],[/jogg|laufen|futni/,'🏃'],[/park/,'🌳'],[/fitness|sport/,'🏋'],[/einkauf|shopp/,'🛒'],[/physik/,'🔬'],[/chemie/,'🧪'],[/medizin/,'🩺'],[/studier|egyetem/,'🎓'],[/lern|tanul/,'📚'],[/hör|hallg/,'🎧'],[/kellner|restaurant|jobb/,'🍽'],[/trink|iszol|iszom|inni/,'💧'],[/esse|isst|enni/,'🍎'],[/freund|treff|triff|találkoz/,'🤝'],[/alten leuten/,'👵👴'],[/helf|hilf|segít/,'🤝'],[/skyp/,'💻💬'],[/sprech|sprich|beszél/,'🗣'],[/tanz/,'💃'],[/google/,'🔎'],[/seh|sieh|lát/,'👀'],[/beiß/,'🦷'],[/denk/,'💡'],[/abend/,'🌙'],[/wochenende|morgen|heute|gestern|tage/,'📆'],[/moment|jetzt|oft|manchmal|lange|gerade|meistens/,'⏰'],[/stadt|berlin|wien|london|frankfurt|köln|basel/,'🏙'],[/woher|wo\b|hier|drüben|aus\b|nach\b/,'📍'],[/komm|jöv/,'🚶🏠'],[/wohn|leb/,'🏠'],[/geht|gehen|gehe|gehst/,'🚶'],[/geb|gib|adni/,'🎁'],[/nehm|nimm/,'✋'],[/steh|állni/,'🧍'],[/bleib/,'🏠'],[/heiß|nevem/,'👋'],[/sprache|deutsch|englisch|spanisch/,'🌍💬'],[/vater/,'👨'],[/^er\b/,'👨'],[/^sie\b/,'👩'],[/^(wir|ihr)\b/,'👥']]
function cueImage(symbol){
 if(symbol==='table')return '<div class="art"><span class="wood"></span><span class="plant">🪴</span></div>'
 const id=symbol.codePointAt(0).toString(16).toUpperCase()
 return '<img src="pics/'+id+'.png" alt="">'
}
function picture(de,hu,solved){
 const text=(de+' '+hu).toLowerCase()
 if(text.includes('beißt')&&text.includes('hund')){
 const dogFirst=de.toLowerCase().includes('der hund')
 const left=dogFirst?'🐕':'👨',right=dogFirst?'👨':'🐕'
 return '<div class="bite"><div>'+cueImage(left)+(solved?'<strong>'+(dogFirst?'A kutya':'A férfi')+'</strong>':'')+'</div><div><b>harap</b><span>⟶</span></div><div>'+cueImage(right)+(solved?'<strong>'+(dogFirst?'a férfit':'a kutyát')+'</strong>':'')+'</div></div>'
 }
 const match=visualCues.find(([pattern])=>pattern.test(de.toLowerCase()))||visualCues.find(([pattern])=>pattern.test(text))
 if(!match){const scene=sceneForSmallWord(de);return !solved ? '<details class=pal><summary>Képes segítség</summary>'+scene+'</details>':scene}
 const symbol=match[1]
 const art=symbol==='table'?cueImage(symbol):'<div class="illustration">'+Array.from(symbol).map(cueImage).join('')+'</div>'
 if(!solved&&mode===0&&!reverse)return '<details class="reveal"><summary>Képes segítség</summary>'+art+'</details>'
 return art
}

const smallScenes=[
 [/^(der|den|ein|einen|mein|meinen|einem|dein)$/,'🐕','Hund'],
 [/^(die|eine|einer|meine|Ihre)$/,'🚪','Tür'],
 [/^(das|es)$/,'🪟','Fenster'],
 [/^(neu|neue|neues)$/,'⭐💻','új'],
 [/^(ich|du|Herr|Peter|Tim|Maier)$/,'👨',''],
 [/^(Julia|Carla|Sophia|Ulrike|Pia|Magda|Nadine)$/,'👩',''],
 [/^(und|mit|zusammen|auch|aber auch)$/,'👩👨','+'],
 [/^(die Leute|Leuten)$/,'👥',''],
 [/^(in|im|ins|bei|da|zu)$/,'📍🏠',''],
 [/^(der Mittag|zu Mittag)$/,'🌞🍽','12:00'],
 [/^(am|bis|gleich|war|ist)$/,'⏰',''],
 [/^(Österreich|Italien)$/,'🌍📍',''],
 [/beruflich|Siemens|^als$/,'💼',''],
 [/mach/,'🎨',''],
 [/^twittern$/,'📱💬',''],
 [/^(was|welche|wie|wirklich)$/,'💬','?'],
 [/^(nicht|nein|nicht gern)$/,'✋','✕'],
 [/^(ja|ich kann)$/,'⭐','✓'],
 [/gern|glücklich/,'❤',''],
 [/^(haben|habe)$/,'👨📱',''],
 [/^(heftig|wütend)$/,'💬','!'],
 [/^runter$/,'🍎','↓'],
 [/^(viel|alles)$/,'🍎🍎🍎','…'],
 [/^(aber|weil)$/,'💬','…'],
 [/^weiß$/,'👕','']
]
function sceneForSmallWord(de){
 const count={zwei:2,drei:3,fünf:5,elf:11,vierundzwanzig:24}[de]
 if(typeof count==='number')return '<div class="countScene">'+cueImage('🍎').repeat(count)+'</div>'
 const found=smallScenes.find(([pattern])=>pattern.test(de))
 if(!found)return ''
 const [,icons,label]=found
 return '<div class="illustration">'+Array.from(icons).map(cueImage).join('')+'<b>'+label+'</b></div>'
}


