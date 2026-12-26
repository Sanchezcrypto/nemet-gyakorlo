function shortAttempt(value){
 return (value.normalize().match(/[\p{L}\p{N}]/gu)||[]).length<2
}
function rememberMistake(activity,topic,prompt,expected,value){
 if(!value?.trim()||activity==="writing"&&shortAttempt(value))return
 const submitted=value.trim().normalize().replace(/\s+/g," ")
 const plain=s=>s.normalize().toLowerCase().replace(/\p{P}/gu,"").trim().replace(/\s+/g," ")
 if(plain(submitted)===plain(expected)||submitted.length>512)return
 try{
  const body=JSON.stringify({id:crypto.randomUUID(),lesson:unit,activity,topic,prompt,expected,submitted})
  const send=()=>fetch("/api/mistakes",{method:"POST",headers:{"Content-Type":"application/json"},body,keepalive:true})
  send().then(r=>{if(r.status>=500)throw Error()}).catch(()=>setTimeout(()=>send().catch(()=>{}),2500))
 }catch{}
}
