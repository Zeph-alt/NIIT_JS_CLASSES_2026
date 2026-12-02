// let x = 50;
// let y = 10;

// console.log(x - y);
// console.log(x + y);
// console.log(x / y);
// console.log(x * y);
// console.log(x % y);
// console.log(typeof ("5" + 2))

// let num = "42px"
// console.log(Number("42"))
// console.log(Number(num))
// console.log(parseInt(num))
// console.log(parseFloat("3.5kg"))
// console.log(String(42))



// console.log(3.14159.toFixed(2))
// console.log((1250000).toLocaleString())
// console.log(Number.isInteger(4.2))
// console.log((42).toString())


Math.round(4.5)
Math.floor(4.9)
Math.ceil(4.1)
Math.trunc(-4.7)
Math.abs(-7)
Math.max(3, 9, 2)
Math.min(3, 9, 2)

console.log(Math.round)
console.log(Math.floor)
console.log(Math.ceil)
console.log(Math.abs)
console.log(Math.max)
console.log(Math.min)


// A dice roll: 1 to 6
const roll = Math.floor(Math.random() * 6) * 1
console.log("thus is the dice num " * roll)

// A random item from an array 
const tips = ["Drin water", "Take a braek", "strech"]
const pick = tips[Math.floor(Math.random() * tips.length)]
