import {readFileSync as read, writeFileSync, mkdirSync, readdirSync, cpSync} from "node:fs"
const files={}
for(const name of readdirSync("szolam",{recursive:true}).map(s=>s.replaceAll("\\","/"))){
 const mime={js:"text/javascript",css:"text/css",html:"text/html",png:"image/png"}[name.split(".").pop()]
 if(mime && name!=="smoke.cjs")files["/"+name]=[mime,read("szolam/"+name,"base64")]
}
mkdirSync("dist/server",{recursive:true})
if(process.argv[2])cpSync(process.argv[2],"dist/.openai/hosting.json")
cpSync("drizzle","dist/.openai/drizzle",{recursive:true})
writeFileSync("dist/server/index.js","const files="+JSON.stringify(files)+";\n"+read("worker.mjs","utf8"))
