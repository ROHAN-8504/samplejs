// // 25% discount   18% gst   print the final price
// let mrp=10000
// let discount=mrp*0.25
// let price=mrp-discount
// let finalprice=price*1.18
// console.log("FINAL_PRICE:-",finalprice)     

//LOGIN VALIDATOR
let email="chrohankumar@8504gmail"
let password="123456788"

let isemailvalid=email.includes('@')
let isvalidpassword=password.length>=8

let isVerified=isemailvalid && isvalidpassword

if(isVerified){
    console.log("user is valid")
}
else{
    console.log("user is invalid")
}

