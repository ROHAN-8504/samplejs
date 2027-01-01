let ETA=(distance,istraffic)=>{
let dpt=distance*2
let basetime=15
let traffic=istraffic?15:0
let total=dpt+basetime+traffic
return total
}
let result=ETA(2,true)
console.log(`YOUR ORDER WILL BE DELIVERED IN ${result} MINUTES`)
//YOUR ORDER WILL BE DELIVERED IN X MINUTES