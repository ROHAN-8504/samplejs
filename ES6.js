// // //template literals
// // names="rohan"
// // age=105
// // greet="hello"

// // console.log(`my name is ${names} and age is ${age}`)
// // console.log(`${greet},Sreya`)

// // //my name is rohan and age is 105


// //Default parameters. Allow you to initialize function parameters
// //  with default values 
// // if no argument or undefined is passed.
// // let greet=(name='Guest')=>{
// //     return `Welcome ${name}`
// // }
// // console.log(greet('rohan'))

// //Destructuring.
// //  Lets you unpack values from arrays or properties
// //  from objects 
// // into distinct variables in a single line
// //  (e.g., const { name, age } = user;).


// //  const product={
// //     "id": 1,
// //     "title": "Fjallraven - Foldsack No. 1 Backpack, Fits 15 Laptops",
// //     "price": 109.95,
// //     "description": "Your perfect pack for everyday use and walks in the forest. Stash your laptop (up to 15 inches) in the padded sleeve, your everyday",
// //     "category": "men's clothing",
// //     "image": "https://fakestoreapi.com/img/81fPKd-2AYL._AC_SL1500_t.png",
// //     "rating": {
// //       "rate": 3.9,
// //       "count": 120
// //     }
// //   }


// //   const names=["rohan","kumar","ch"]
// //   const [,,sv]=names
// //   console.log(sv)



// const Places=["Bangalore", "Belgavi", "Hampi"]
// const[,sv,]=Places
// console.log(sv)




// const movies={name:"kgf",rating:4.6}
// const {rating}=movies
// console.log(rating)




// //  const {price}= product
// //   console.log(price)

//SPREAD AND REST OPERATORS

let oddnumbers=[1,3,5,7,9]
let evennumbers=[2,4,6,8,10]


console.log(...evennumbers,12)




