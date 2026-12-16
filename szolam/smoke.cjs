const fs = require('node:fs')
const vm = require('node:vm')
const assert = require('node:assert/strict')
const html = fs.readFileSync('index.html','utf8')
const scripts = [...html.matchAll(/<script(?: src="([^"]+)")?>([\s\S]*?)<\/script>/g)]
assert(scripts.length)
for (const [,file,inline] of scripts) {
  const code = file ? fs.readFileSync(file,'utf8') : inline
  new vm.Script(code)
  assert(!/\d{4}-\d{2}-\d{2}|appgprj_|data:image\/\w+;base64,\w{80}/.test(code))
}
