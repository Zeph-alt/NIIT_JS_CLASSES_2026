// function greet(){
//     alert("Hello World")
//     console.log("Hello World")
// }

// greet()

// //function eith parameters
// function greeting(name){
//     alert(`Hello ${name}`)
//     console.log(`Hello $(name)`)
// }
// greeting("Juwon")

// function addTwoNumbers(x,y){
//     console.log(x + y)
// }
// addTwoNumbers(10,20)
// addTwoNumbers(2,3)
// addTwoNumbers(25,30)

// //Classwork
// function multiplication(a, b) {
//     console.log(a * b);
// }

// function modulo(a, b) {
//     console.log(a % b);
// }

// function subtraction(a, b) {
//     console.log(a - b);
// }

// function division(a, b) {
//     console.log(a / b);
// }

// multiplication(15, 3);
// modulo(15, 3);
// subtraction(15, 3);
// division(15, 3);

//Arrow function
// const arrFunc = (name,course)=>{
//     console.log(`My name is ${name} and i am taking ${course}`)
// }
// arrFunc("Ife", "Javascript")

// const getGrade = (sore) =>{
//     if(score >= 70){
//         console.log(`with your score of $(score), your grade is A`)
//     }else if(score >= 60){
//          console.log(`with your score of $(score), your grade is B`)
//     }else if(score >= 50){
//          console.log(`with your score of $(score), your grade is c`)
//     }else{
//         console.log("Please retake the exams")
//     }
// }
// getGrade(20)
// getGrade(60)
// getGrade(15)

// const getJavaScriptGrade = (name, score) => {
//      if(score >= 70){
//         console.log(`Your name is ${name}. with your score of ${score}, your grade is A`)
//     }else if(score >= 60){
//          console.log(`Your name is ${name}. with your score of ${score}, your grade is B`)
//     }else if(score >= 50){
//          console.log(`Your name is ${name}. with your score of ${score}, your grade is c`)
//     }else{
//         console.log("Please retake the exams")
//     }
// }
// getJavaScriptGrade("Zeph", 90)

//ClassWork
for (let i = 1; 1 <= 10; i++) {
  console.log(1);
}

for (let i = 2; i <= 20; i += 2) {
  if (i % 2 === 0) {
    console.log(i);
  }
}

for (let i = 10; i >= 1; i--) {
  console.log(i);
}

let sum = 0;
for (let i = 1; 1 <= 50; i += 2) {
  sum += 1;
}
console.log(sum);

for (let i = 1; i <= 12; i++) {
  console.log(`5 x $(i) = ${5 * i}`);
}
