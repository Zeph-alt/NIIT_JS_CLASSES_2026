let textString = "Hello World";
//Methods
/*toUpperCase
toLowerCase
trim*/

// let caps = textString.toUpperCase();
// let lows = textString.toLowerCase();
// let fullen = textString.length();
// let trimmed = textString.trim();
// console.log(caps);
// console.log(lows);
// console.log(fullen);
// console.log(trimmed);
// console.log(trimmedLen);

// let firstname = "Esther"
// letlastName = "Ogbu"
// let fullName = firstname + letlastName
// let sentence = 'Her firstName is ${firstName} and her last name is ${lastName}'
// console.log(fullName)
// console.log(sentence)

// let studentName = "Zephaniah";
// let cource = "Computer Science";
// let tutorName = "Ms Esther";
// let studentSentence = `My name is ${studentName} and I just started ${cource}, I am being taught by ${tutorName}`;
// console.log(studentSentence);


//Split, join, concat
// const myFullName = "Esther, Uzoma, Ogbu"
// let commaSplit = myFullName.split(",")
// let spaceSplit = myFullName.split(" ")
// let dashSplit = myFullName.split("-")
// console.log(myFullName.split(","))
// console.log(myFullName.split(" "))
// console.log(myFullName.split("-"))

// let newString = "She is a nice girl but she can be mean sometimes"
// let splitString = newString.split(" ")
// let joinString = newString.join("-")
// console.log(splitString)
// console.log(joinString)

// let panlidrome = "madam"
// let reverseString = panlidrome.split("").reverse().join("")

// if(panlidrome === reverse){
//     console.log("This is a panlidrome")
// }else{
//     console.log("This is not a panlidrome")
// }
// console.log(reverseString)


// const getPalindrome = (madam) =>{
//     let reverseString = panlidrome.split("").reverse().join("")

//     if (panlidrome === reverseString) {
//         console.log("This is a palindrome")
//     } else {
//         console.log("This is not a palindrome")
//     }

//     console.log(reverseString)
// }

// getPalindrome("madam")


// const getPalindrome = (panlidrome) => {
//     let reverseString = panlidrome.split("").reverse().join("")

//     if (panlidrome === reverseString) {
//         console.log("This is a palindrome")
//     } else {
//         console.log("This is not a palindrome")
//     }

//     console.log(reverseString)
// }
// getPalindrome("madam");

function panlidrome(word){
    let reverse = word.split("").reverse().join("")
    if(word === reverse){
        console.log("This is a panlidrome")
    }else{
        console.log("This is not a panlidrome")
    }
    console,log(reverse)
}

