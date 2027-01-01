// //template literals
// names="rohan"
// age=105
// greet="hello"

// console.log(`my name is ${names} and age is ${age}`)
// console.log(`${greet},Sreya`)

// //my name is rohan and age is 105


//Default parameters. Allow you to initialize function parameters
//  with default values 
// if no argument or undefined is passed.
let greet=(name='Guest')=>{
    return `Welcome ${name}`
}
console.log(greet('rohan'))