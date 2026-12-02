// A1
const name = " Chidinma Okafor "
console.log(name.trim())

// A2
const word = "javascript"
console.log(word.toUpperCase())
console.log(word.length)

// A3
const city = "Lagos"
console.log(city.charAt(0))
console.log(city.at(-1))

// A4
const message = "Welcome to TechCrush"
console.log(message.includes("Tech"))

// A5
const file = "resume.pdf"
console.log(file.endsWith(".pdf"))
console.log(file.startsWith("cv"))

// A6
const phrase = "I love coding"
console.log(phrase.indexOf("love"))

// A7
console.log("Ha".repeat(3))

// A8
const text = "JavaScript"
console.log(text.slice(4))
console.log(text.substring(0, 4))

// A9
const email = " esther.ogbu@gmail.com "
const cleanEmail = email.trim().toLowerCase()
console.log(cleanEmail)

// A10
const fullNameA10 = "Ngozi Adaeze Bello"
const namesA10 = fullNameA10.split(" ")
const username = namesA10[0].toLowerCase() + "_" + namesA10.at(-1).toLowerCase()
console.log(username)

// A11
const fullNameA11 = "Tunde Bakare"
const namesA11 = fullNameA11.split(" ")
const initials = namesA11[0].charAt(0) + namesA11[1].charAt(0)
console.log(initials)

// A12
const msgA12 = "I am a fronted developer"
const newMsgA12 = msgA12.replace("fronted", "frontend")
console.log(newMsgA12)

// A13
const phoneA13 = "0803-123-4567"
const newPhoneA13 = phoneA13.replaceAll("-", "")
console.log(newPhoneA13)

// A15
const sentenceA15 = "Backend development is fun"
const wordsA15 = sentenceA15.split(" ")
console.log(wordsA15.length)

// A16
const wordA16 = "hello"
const reversedA16 = wordA16.split("").reverse().join("")
console.log(reversedA16)

// A17
const lowerA17 = "nigeria"
const resultA17 = lowerA17.charAt(0).toUpperCase() + lowerA17.slice(1)
console.log(resultA17)

// A18
const bioA18 = "I am a software engineer who loves building products"
const resultA18 = bioA18.slice(0, 17) + "..."
console.log(resultA18)

// A19
function isPalindrome(str) {
    const cleaned = str.toLowerCase().replaceAll(" ", "")
    const reversed = cleaned.split("").reverse().join("")
    return cleaned === reversed
}
console.log(isPalindrome("Level"))
console.log(isPalindrome("Nurses Run"))
console.log(isPalindrome("Lagos"))

// A20
function toTitleCase(str) {
    return str.split(" ").map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(" ")
}
console.log(toTitleCase("i love node and react"))

// A21
function countVowels(str) {
    const vowels = "aeiou"
    let count = 0
    for (let char of str.toLowerCase()) {
        if (vowels.includes(char)) {
            count++
        }
    }
    return count
}
console.log(countVowels("TechCrush"))

// A22
function longestWord(sentence) {
    const words = sentence.split(" ")
    let longest = ""
    for (let word of words) {
        if (word.length > longest.length) {
            longest = word
        }
    }
    return longest
}
console.log(longestWord("I enjoy programming in JavaScript"))
