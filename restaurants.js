const restaurants = [
  {
    id: 1,
    name: "Paradise Biryani",
    cuisine: "Biryani",
    rating: 4.5,
    price: 350,
    location: "Hyderabad",
    image: "https://images.unsplash.com/photo-1563379091339-03246963d96c?w=500",
    isOpen: true
  },
  {
    id: 2,
    name: "Pizza Corner",
    cuisine: "Italian",
    rating: 4.2,
    price: 450,
    location: "Bangalore",
    image: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=500",
    isOpen: true
  },
  {
    id: 3,
    name: "Burger House",
    cuisine: "American",
    rating: 4.1,
    price: 250,
    location: "Chennai",
    image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=500",
    isOpen: false
  },
  {
    id: 4,
    name: "Dosa Palace",
    cuisine: "South Indian",
    rating: 4.6,
    price: 150,
    location: "Visakhapatnam",
    image: "https://images.unsplash.com/photo-1630383249896-424e482df921?w=500",
    isOpen: true
  },
  {
    id: 5,
    name: "The Noodle Bar",
    cuisine: "Chinese",
    rating: 3.9,
    price: 280,
    location: "Mumbai",
    image: "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=500",
    isOpen: true
  },
  {
    id: 6,
    name: "Punjabi Dhaba",
    cuisine: "North Indian",
    rating: 4.4,
    price: 320,
    location: "Delhi",
    image: "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=500",
    isOpen: false
  },
  {
    id: 7,
    name: "Green Bowl",
    cuisine: "Healthy Food",
    rating: 4.3,
    price: 300,
    location: "Bangalore",
    image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=500",
    isOpen: true
  },
  {
    id: 8,
    name: "Pasta Street",
    cuisine: "Italian",
    rating: 4.7,
    price: 500,
    location: "Hyderabad",
    image: "https://images.unsplash.com/photo-1473093295043-cdd812d0e601?w=500",
    isOpen: true
  },
  {
    id: 9,
    name: "Sweet Spot",
    cuisine: "Desserts",
    rating: 4.0,
    price: 200,
    location: "Chennai",
    image: "https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=500",
    isOpen: false
  },
  {
    id: 10,
    name: "Cafe Bliss",
    cuisine: "Cafe",
    rating: 4.8,
    price: 350,
    location: "Visakhapatnam",
    image: "https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?w=500",
    isOpen: true
  }
];

for(let i=0;i<restaurants.length;i++){
    if(restaurants[i].location=="Chennai" &&
         restaurants[i].rating>=3 &&
          restaurants[i].isOpen==false  ){
        console.log(restaurants[i].name)
    }
}