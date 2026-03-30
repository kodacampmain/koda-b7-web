const form = document.querySelector("main form")
// form.addEventListener("submit", async function (e) {
//     e.preventDefault()
//     const formInput = {
//         title: e.target.title.value,
//         body: e.target.body.value,
//         userId: 1
//     }
//     // console.log(formInput)
//     try {
//         const response = await fetch('https://jsonplaceholder.typicode.com/posts', {
//             method: "POST",
//             body: JSON.stringify(formInput),
//             headers: {
//                 'Content-Type': "application/json; charset=UTF-8"
//             }
//         })
//         if (!response.ok) {
//             throw new Error(`${response.status}: ${response.statusText}`)
//         }
//         const data = await response.json()
//         console.log(data)
//     } catch (error) {
//         console.log(error)
//     }
// })

form.addEventListener("submit", async function (e) {
    e.preventDefault()
    const formInput = {
        title: e.target.title.value,
        body: e.target.body.value,
        userId: 1
    }
    try {
        const response = await axios.post("https://jsonplaceholder.typicode.com/posts", formInput, {
            headers: {
                'Content-Type': "application/json; charset=UTF-8"
            }
        })
        console.log(response.data)
    } catch (error) {
        console.log(error)
    }
})