let movie={
    name:"kgf",
    actor:'yash',
    director:'prasanth neel',
    andhracollection:[18000,15000,30000],
    karnatakacollection:[{name:"rohan",age:173,mutual:['vinod']},
                         {name:"mohan",age:174,mutual:['kishore']},
                         {name:"vihan",age:175,mutual:['vijay']}]
}
console.log(movie.karnatakacollection[1].mutual[0])