// function doHomework(subject, whenDone){
//     console.log(`Doing ${subject} homework...`)
//     whenDone()
// }

// function celebrate(){
//     console.log("Done! Time to play.")
// }

// doHomework("math", celebrate)

// doHomework("English", () => console.log("Yay!"))


function calculate(a, b, c, operation){
    return operation(a, b, c) 
}
console.log(calculate(5, 3, 2,(x, y, z) => x + y - z))
console.log(calculate(5, 3, 2,(x, y, z) => x / y * z))
console.log(calculate(5, 3, 2,(x, y, z) => x - y % z))


// function appendName(name, append){
//     return append(name)
// }

// console.log(appendName("Esther", ()=>"NIIT.IKD" + "Esther"))
// console.log(appendName("Titi", ()=>"NIIT.IKD" + "Titi"))
// console.log(appendName("Sunday", ()=>"NIIT.IKD" + "Sunday"))