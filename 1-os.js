const os = require('os')
const user = os.userInfo()
console.log(user)

const uptime = os.uptime()
console.log(`The system uptime is ${uptime} seconds`)

const currentOs = {
    name:os.type(),
    release:os.release(),
    totalmem:os.totalmem(),
    freemem:os.freemem(),
}

console.log(currentOs)