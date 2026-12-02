// let names = ["Ayomi", "Ayo", "Vicctor", "Juwon", "Praise"];

// console.log(names[3]);
// console.log(name.length);

//array methods
/*pop, push, shift, unshift */
// console.log(names.pop());
// console.log(names.push("Juwon"));
// console.log(names.unshift("Jeff"));
// console.log(names.shift());
// console.log("this is the new names list : " + names);

//Higher order array methods
const products = [
    {name: "Rice", price: 45000, inStock: true},
    {name: "Beans", price: 12000, inStock: false},
    {name: "Garri", price: 8000, inStock: true},
    {name: "Yam", price: 6500, inStock: true},
]

// products.forEach(p => {
//     console.log(p.name)
// })

// products.forEach(p =>{
//     console.log(p.inStock === true)
// })

// products.forEach((p, i) => {
//   console.log(`${i + 1}. ${p.name}`)
// })

// let arrOfNums = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]
// arrOfNums.forEach(num => {
//     console.log(num * 2)
// })


//MAP METHODS
const getAllNameOfProducts = products.map(p => p.name)
const getAllPriceOfProducts = products.map(p =>{
    return p.price
})
console.log(gatAllNameOfProducts)
console.log(getAllPriceOfProducts)

const multiply = arrOfNums.map(num => num * 2)
console.log(multiply)


const names = ["Esther", "Blessing", "Steph", "Aanu"]
const appendAllName = names.map(name => `NIIT_IKD ${name}`)
console.log(appendAllName)

const places = [{city: "Lagos", population: 230000},
                {city: "Abuja", population: 100000},
                {city: "Abia", population: 50000},
                {city: "Ibadan", population: 12000}
]

const cities = places.map(p => p.city)
console.log(cities)

const populations = places.map(p => p.population)
console.log(populations)

const NigerianCities = places.map(p => `Nigeria ${p.city}`)
console.log(NigerianCities)

//Filter Method
const inStockproducts = products.filter(p => p.inStock === true)
console.log(inStockproducts)

const populatedCity = places.filter((el)=>{
    return el.population >= 300000
})
console.log(populatedCity)

const cheap = products.filter(p => p.price < 10000)
const available = products.filter(p => p.inStock)
const results = products.filter(p => p.name.toLowerCase().includes(search.toLowerCase()))

console.log(available)
console.log(cheap)
console.log(results)

console.log("this is me testing git!!!")