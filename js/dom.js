/**
 * 1. Buat elemen nya dulu
 * 2. Sisipkan ke elemen yang existing
 */

/** 
 * creating subtitle element
 * */
const subtitle = document.createElement("h2")
subtitle.textContent = "Todo List"
subtitle.setAttribute("style", "color: goldenrod")

/**
 * Injecting element into existing document
 */
const main = document.querySelector("main")
main.appendChild(subtitle)

const todos = [{
    id: 1,
    title: "job 1",
    isFinished: false
}, {
    id: 2,
    title: "job 2",
    isFinished: false
}, {
    id: 3,
    title: "job 3",
    isFinished: true
},
]

const todoWrapper = document.createElement("section")
for (const todo of todos) {
    const card = document.createElement("article")
    const todoTitle = document.createElement("p")
    todoTitle.textContent = todo.title
    const todoStatus = document.createElement("p")
    todoStatus.textContent = todo.isFinished ? "Finished" : "Unfinished"
    todoStatus.classList.add(`${todo.isFinished ? "finished" : "unfinished"}`)
    card.append(todoTitle, todoStatus)
    card.addEventListener("click", () => {
        window.location.href = `${todo.isFinished ? "/pages/grid.html" : "/pages/score.html"}`
    })
    todoWrapper.appendChild(card)
}
main.append(todoWrapper)

/**
 * create table subtitle
 */

const tableSubtitle = document.createElement("h2")
tableSubtitle.textContent = "Creating Table using DOM"
main.appendChild(tableSubtitle)

/**
 * create table using dom
 */

const scores = [{
    name: "Robby",
    score: {
        chem: 76,
        phys: 80,
        bio: 81
    }
}, {
    name: "Rendi",
    score: {
        chem: 84,
        phys: 70,
        bio: 75
    }
}, {
    name: "Alfian",
    score: {
        chem: 96,
        phys: 70,
        bio: 71
    }
}]

const table = document.createElement("table")

const caption = document.createElement("caption")
caption.textContent = "Hasil Ujian Akhir Semester 2"

const thead = document.createElement("thead")
const tableMainHeader = document.createElement("tr")

const nameHeader = document.createElement("th")
nameHeader.setAttribute("rowspan", 2)
nameHeader.setAttribute("scope", "col")
nameHeader.textContent = "Nama"

const nilaiHeader = document.createElement("th")
nilaiHeader.setAttribute("colspan", 3)
nilaiHeader.setAttribute("scope", "colgroup")
nilaiHeader.textContent = "Nilai"

tableMainHeader.append(nameHeader, nilaiHeader)

const tableSubHeader = document.createElement("tr")
const subjects = ["Kimia", "Fisika", "Biologi"]
subjects.forEach((subject) => {
    const th = document.createElement("th")
    th.setAttribute("scope", "col")
    th.textContent = subject
    tableSubHeader.appendChild(th)
})

thead.append(tableMainHeader, tableSubHeader)

const tbody = document.createElement("tbody")
scores.forEach(datum => {
    const row = document.createElement("tr")
    const name = document.createElement("td")
    name.textContent = datum.name
    const chem = document.createElement("td")
    chem.textContent = datum.score.chem
    const phys = document.createElement("td")
    phys.textContent = datum.score.phys
    const bio = document.createElement("td")
    bio.textContent = datum.score.bio
    row.append(name, chem, phys, bio)
    tbody.append(row)
})

table.append(caption, thead, tbody)
main.append(table)

const btn = document.createElement("button")
btn.textContent = "Go to Top"
btn.addEventListener("click", () => {
    window.scrollTo(0, 0)
})
main.append(btn)

const form = document.createElement("form")
const inputWrapper = document.createElement("div")
inputWrapper.setAttribute("style", "display: flex; flex-direction:column; gap: 5px")
const label = document.createElement("label")
label.textContent = "Content"
label.setAttribute("for", "content")
const input = document.createElement("input")
input.setAttribute("type", "text")
input.setAttribute("id", "content")
input.setAttribute("name", "content")
const submit = document.createElement("button")
submit.setAttribute("type", "submit")
submit.textContent = "Save"
inputWrapper.append(label, input)
form.append(inputWrapper, submit)
form.addEventListener("submit", (event) => {
    event.preventDefault()
    const content = event.target.content.value
    const base64Content = btoa(content)
    const data = {
        content: base64Content
    }
    window.localStorage.setItem("data", JSON.stringify(data))
})

main.prepend(form)