const title = document.querySelector("#title")
title.textContent = "welcome!"
title.stylecolor = "purple"
title.style.backgroundColor = "white"
title.classList.add("big")
title.classList.remove("big")
title.classList.toggle("hidden")
title.innerHTML = "<b>Bold</b> welcome"

const note1 = document.querySelector(".note1")
// const notes = document.querySelectorAll(".note1")
note1.style.color = "red"
note1.style.backgroundColor = "green"

const note2 = document.querySelector(".note2")
note2.style.color = "pink"
note2.style.backgroundColor = "blue"

const btn = document.querySelector("#btn")
btn.style.backgroundColor = "lightgray"
btn.style.color = "black"
btn.style.borderRadius = "10px"
btn.style.width = "170px"
btn.style.height = "70px"
btn.style.fontsize = "18px"
btn.addEventListener("click", function (){
    alert("You clicked me")
})


const input = document.querySelector("#nameInput")
const output = document.querySelector("#ouput")

document.querySelector("#hiBtn").addEventListener("click", () =>{
    output.textContent = `Hello, ${inputValue}!`
})

