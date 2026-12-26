export default {
 async fetch(req,env){
  const url=new URL(req.url)
  if(url.pathname==="/api/mistakes")return save(req,env.DB,url)
  const asset=files[url.pathname==="/"?"/index.html":url.pathname]
  if(!asset)return new Response(null,{status:404})
  const [type,data]=asset
  const png=type==="image/png"
  return new Response(req.method==="HEAD"?null:Uint8Array.from(atob(data),c=>c.charCodeAt(0)),{headers:{
   "Content-Type":type+(png?"":"; charset=utf-8"),"Cache-Control":png?"private, max-age=86400":"no-cache"
  }})
 }
}
async function save(req,db,url){
 const learner=req.headers.get("oai-authenticated-user-id")
 if(!learner||req.method!=="POST"||req.headers.get("origin")!==url.origin||req.headers.get("content-type")!=="application/json")
  return new Response(null,{status:403})
 const v=await req.json().catch(()=>null)
 if(!v||!Number.isInteger(v.lesson)||v.lesson<1||v.lesson>29||
    typeof v.id!=="string"||!/^[a-f0-9-]{36}$/.test(v.id)||
    !["activity","topic","prompt","expected","submitted"].every(k=>typeof v[k]==="string"&&v[k].length<=512)||
    !v.expected.trim()||!v.submitted.trim()||v.expected===v.submitted||
    (v.activity==="writing"&&(v.submitted.match(/[\p{L}\p{N}]/gu)||[]).length<2))
  return new Response(null,{status:400})
 await db.prepare("INSERT OR IGNORE INTO mistakes (id,learner,recorded_at,lesson,activity,topic,prompt,expected,submitted) VALUES (?,?,?,?,?,?,?,?,?)")
  .bind(v.id,learner,Date.now(),v.lesson,v.activity,v.topic,v.prompt,v.expected,v.submitted).run()
 return new Response(null,{status:204})
}
