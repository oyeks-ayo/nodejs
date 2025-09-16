const {readFile, writeFile} = require('fs')
//This is the Async method, which allows a callback function
// same as const fs = require('fs)
// then fs.readFileSync

console.log('Start Task!')

readFile('./content/first.txt','utf8',(err,result)=>{
    if (err){
        console.log(`There was an error: ${err}`)

    return
    }

    const first = result;
    readFile('./content/second.txt','utf8',(err,result)=>{
        if (err){
            console.log(`There was an error: ${err}`)
    
        return
        }
    
        const second = result;
        writeFile('./content/result.async.txt',`Here is the result :  ${first} | ${second}`,{flag:'a'},(err,result)=>{
            if (err){
                console.log(err);
                return;
            }
            console.log('Done with this task!');
        })
    })
})

console.log('Starting a new one!')

// npm init -y (document dependencies and some other stuff)