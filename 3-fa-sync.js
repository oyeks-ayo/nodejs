const {readFileSync, writeFileSync} = require('fs')
// same as const fs = require('fs)
// then fs.readFileSync

const first = readFileSync('./content/first.txt','utf8')
const second = readFileSync('./content/second.txt','utf8')

console.log(first, second)

//if there is a text in the document before, this will overwrite what's there before
writeFileSync('./content/result-sync.txt',`Here is the result: ${first}, ==> second: ${second}`)

//To append instead just add a third argument {flag: 'a'}
writeFileSync('./content/result-sync.txt',`Here is the result: ${first}, ==> second: ${second}`,{flag: 'a'})
