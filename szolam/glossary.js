function glossaryTabs(lessonView=false){
 return '<div class="tabs">'+buttonDE('Német szótár','hub(1)',lessonView?'':'active')+
 buttonDE('Leckék szótára','hub(4)',lessonView?'active':'')+'</div>'
}

function showGlossary(){
 app.innerHTML=glossaryTabs()+
 '<div class="lex"><div class="row"><h1>Német szótár</h1><button id="expandLex">Mindet kinyitom</button></div>'+
 '<input type="search" aria-label="Keresés a teljes szótárban" placeholder="Német szó, magyar jelentés, kiejtés vagy téma">'+
 '<p role="status"></p><div id="topics"></div></div>'
 const root=app.querySelector('.lex'), topics=root.querySelector('#topics')
 const toggle=root.querySelector('button'), input=root.querySelector('input')
 const fold=s=>s.toLowerCase().normalize('NFD').replace(/\p{M}/gu,'').replaceAll('ß','ss').replace(/\s+/g,' ').trim()
 const add=(parent,tag,value)=>{
  const el=document.createElement(tag)
  if(value)el.textContent=value
  parent.append(el)
  return el
 }
 const groups=germanGlossary.map((topic,i)=>{
  const box=add(topics,'details')
  box.open=i===0
  add(box,'summary',topic.title)
  if(topic.note)add(box,'p',topic.note)
  const tables=topic.tables.map(data=>{
   const block=add(box,'div')
   if(data.title)add(block,'h3',data.title)
   const table=add(block,'table')
   table.setAttribute('aria-label',data.title||topic.title)
   const head=add(table,'thead'),body=add(table,'tbody')
   let parents=[]
   const rows=data.rows.map(({cells,bg,level},index)=>{
    const tr=add(index?body:head,'tr')
    if(bg)tr.style.backgroundColor=bg
    const merged=level&&cells.slice(1).every(c=>c.join('').trim()==='')
    const words=[]
    for(const runs of merged?cells.slice(0,1):cells){
     const cell=add(tr,index?'td':'th')
     if(merged)cell.colSpan=cells.length
     let word=''
     for(const run of runs){
      const value=run.mark??run.b??run
      if(typeof run==='string')cell.append(value)
      else add(cell,run.mark?'mark':'b',value)
      word+=value
     }
     words.push(word)
    }
    const key=fold(words.join(' '))
    if(level){parents=parents.slice(0,level-1);parents.push({tr,key})}
    return {tr,level,parents,key}
   }).slice(1)
   return {block,rows,key:fold(data.title||'')}
  })
  return {box,tables,key:fold(topic.title+' '+(topic.note||''))}
 })
 const visible=()=>groups.filter(g=>!g.box.hidden)
 function updateToggle(){
  toggle.hidden=!visible().length
  toggle.textContent=visible().every(g=>g.box.open)?'Mindet becsukom':'Mindet kinyitom'
 }
 topics.addEventListener('toggle',updateToggle,true)
 toggle.onclick=()=>{
  const open=visible().some(g=>!g.box.open)
  visible().forEach(g=>g.box.open=open)
 }
 let previous
 input.oninput=()=>{
  const q=fold(input.value)
  if(q&&!previous)previous=groups.map(g=>g.box.open)
  groups.forEach(({box,tables,key},i)=>{
   for(const table of tables){
    const all=key.includes(q)||table.key.includes(q)
    let found=false
    for(const row of table.rows){
     row.tr.hidden=true
     if(row.level)continue
     if(all||row.key.includes(q)||row.parents.some(p=>p.key.includes(q))){
      row.tr.hidden=false
      row.parents.forEach(p=>p.tr.hidden=false)
      found=true
     }
    }
    table.block.hidden=!found
   }
   box.hidden=tables.every(t=>t.block.hidden)
   box.open=q?!box.hidden:previous?.[i]??box.open
  })
  if(!q)previous=null
  root.querySelector('[role=status]').textContent=!q?'':visible().length?'Találat '+visible().length+' témában':'Nincs találat. Próbálj rövidebb szórészletet.'
  updateToggle()
 }
 scrollTo(0,0)
}
