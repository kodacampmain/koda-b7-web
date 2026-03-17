console.log("==================")

const title = document.getElementById("title")
console.log(title.textContent)
console.log(title.innerText)
console.log(title.innerHTML)
// title.innerText += "<i> Bagus</i>"
title.innerHTML += "<i> Bagus</i>"

const texts = document.getElementsByClassName("text")
// console.log(texts)
// texts[0].style = "color: brown"
texts[0].setAttribute("style", "color: brown")
// texts[1].id = "list-page"
texts[1].setAttribute("id", "list-page")

const tblNilai = document.querySelector("ul li:nth-child(2)")
// tblNilai.className += " second"
// tblNilai.className = tblNilai.className + " second"
tblNilai.classList.add("second", "third")

const li = document.querySelectorAll("ul li")
console.log(li)
li[4].style = "list-style: none"
for (let i = 0; i < li.length; i++) {
    const a = li[i].querySelector("a")
    console.log(a.getAttribute("href"))
    if (i == 4) {
        li[i].remove()
    }
}

const txtInput = document.querySelector("form input[type=text]")
txtInput.onchange = function (event) {
    console.log(event.target.value)
}