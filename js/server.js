// 1. via attribute
const btn1 = document.querySelector("div button:nth-child(1)")
btn1.onclick = function (e) {
    document.body.style = "background-color: lightblue;"
    e.stopPropagation();
}

// 2. menggunakan addEventListener method
const btn2 = document.querySelector("div button:nth-child(2)")
const changeBg = function (e) {
    document.body.style = "background-color: beige;"
    console.log("merubah bg")
    // e.stopPropagation()
    e.stopImmediatePropagation()
}
btn2.addEventListener("click", changeBg)
btn2.addEventListener("click", function (e) {
    console.log("btn 2 ditekan")
})

// remove event listener
const btn3 = document.querySelector("div button:nth-child(3)")
btn3.addEventListener("click", function () {
    btn2.removeEventListener("click", changeBg)
    console.log("btn 3 ditekan")
})

const btnWrapper = document.querySelector("div:has(button)")
btnWrapper.addEventListener("click", function (e) {
    console.log("div ditekan")
    btnWrapper.setAttribute("style", "border: 2px solid red")
    e.stopPropagation()
}, { capture: true })