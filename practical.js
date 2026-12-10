// 1

// const B = require('events');

// const obj = new B();

// obj.on('std event', (name, rollNo) => {
//     console.log(`Welcome to the class ${name}`);
//     console.log(`Welcome to class, Roll No: ${rollNo}`);
// });

// obj.emit('std event', 'Aaditya', 101);

// 2

// console.log("start")
// setTimeout(()=>{
//     console.log("timeout")
// }, 2000)

// setImmediate(()=>{
//     console.log("immediate")
// })

// process.nextTick(()=>{
//     console.log("next tick")

// })
// console.log("exit")

// 3

const fs= require('fs')
fs.writeFile("practice.txt", "Name: Aaditya", (err) => {
    if(err){
        console.log(err)
    }
    else{
        console.log("File created successfully")
    }
})

fs.appendFile(
    "practice.txt",
    "\nAge: 19",
    (err,data) => {
        if(err){
            console.log(err)
        }
        else{
            console.log("Data appended successfully")
        }
    }
)
fs.readFile("practice.txt", "utf-8", (err,data) => {
    if(err){
        console.log(err)
    }
    else{
        console.log(data)
    }
})