const genderGuide = (() => {
  const lex = new Map()
  const labels = {der:'hímnem', die:'nőnem', das:'semlegesnem', plural:'többes szám'}
  const plurals = new Set('Brüder Tage Freunde Leute Kriminalromane Filme E-Books Hunde Katzen Kinder Bücher Fensterplätze'.split(' '))
  function add(article,name) {
    lex.set(name, plurals.has(name) ? 'plural' : article)
  }
  for(const rows of dictionary) for(const row of rows) {
    for(const part of String(row[1]).split(' / ')) {
      const match = part.match(/^(der|die|das) ([A-ZÄÖÜ][\p{L}-]*)$/u)
      if(match) add(match[1],match[2])
    }
  }
  for(const [art,list] of Object.entries({
    der:'Hund Tisch Laptop Mann Vater Bruder Lehrer Apfel Zug Bus Bahnhof Stuhl Garten Morgen Freund Montag Hunger Besuch Durst Text Schlüssel Brief Junge Platz Tee Stift Mai Freitag',
    die:'Katze Tür Frau Mutter Tasche Schule Stadt Lampe Strasse Arbeit Schwester Küche Zeitung Wohnung Zeit Freiheit Karte',
    das:'Kind Haus Fenster Tablet Auto Mädchen Wasser Brot Kino Zimmer Fahrrad Handy Essen Klavier Café Rad Glück Fieber Geld Bett Brötchen Messer',
    plural:'Hunde Katzen Kinder Bücher Leuten Freunden Kindern Hunden Taschen Hände Karten'
  })) list.split(' ').forEach(n=>add(art,n))
  const line=(art,n,example='')=>'<div class="gender-line"><b>'+labels[art]+'</b> · <span lang="de">'+(art==='plural'?'':art+' ')+n+'</span>'+(example?' → <span lang="de">'+example+'</span>':'')+'</div>'
  return text=>{
    const tokens=String(text).match(/[\p{L}-]+/gu)||[]
    const lines=new Set()
    tokens.forEach((n,i)=>{
      if(n==='Morgen'&&i===0&&tokens.length>1)return
      if(n==='Uhr'&&/^(ein|zwei|drei|elf|[0-9]+)$/i.test(tokens[i-1]))return
      n=({Kindes:'Kind',Vaters:'Vater',Bruders:'Bruder',Jungen:'Junge'})[n]||n
      if(!lex.has(n))return
      const prev=tokens[i-1]||''
      if(n==='Essen'&&!/^(das|ein|mein|zum)$/i.test(prev))return
      if(n==='Morgen'&&/^(heute|gestern|morgen)$/i.test(prev))return
      if(n==='Laptop'){
        const adj=/^neu(er|es)$/i.test(prev)
        const pair=[line('der',n,adj?'neu<b>er</b>':''),line('das',n,adj?'neu<b>es</b>':'')]
        if(/^(neues|das)$/i.test(prev))pair.reverse()
        pair.forEach(l=>lines.add(l))
        return
      }
      const adj=prev.match(/^(neu|schön|intelligent|klassisch|alt|klein|groß|gut|weiß|rot|jung)(en|em|er|es|e)$/i)
      const art=n==='Fenster'&&/^(die|meine|deine|zwei|neue)$/i.test(prev)?'plural':lex.get(n)
      lines.add(line(art,n,adj?adj[1]+'<b>'+adj[2]+'</b>':''))
    })
    return lines.size?'<div class="gender-guide">'+[...lines].join('')+'</div>':''
  }
})()
