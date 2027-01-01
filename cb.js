//callback functions
//functions which is passed as an argument to 
//another function
function sum(a,b){
    return a+b
}
function diff(a,b){
    return a-b
}
function mul(a,b){
    return a*b
}
function div(a,b){
    return a/b
}

function calculator(cb){
   return cb;
}

console.log(calculator(sum(1,3)))