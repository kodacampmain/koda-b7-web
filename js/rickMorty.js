const getCharactersBtn = document.querySelector("section button")
getCharactersBtn.addEventListener("click", async function () {
    try {
        const response = await fetch("https://rickandmortyapi.com/api/character")
        if (!response.ok) {
            throw new Error(`${response.status}: ${response.statusText}`)
        }
        const data = await response.json()
        showCharacters(data)
    } catch (error) {
        console.log(error)
    }
})
const showCharacters = (data) => {
    const charactersSection = document.querySelector("section.characters")
    const fragment = new DocumentFragment()
    data.results.forEach((character) => {
        const card = document.createElement("article")
        const cardImage = document.createElement("img")
        cardImage.setAttribute("src", character.image)
        const cardName = document.createElement("p")
        cardName.textContent = character.name
        const cardGender = document.createElement("p")
        cardGender.textContent = character.gender
        const cardStatus = document.createElement("p")
        cardStatus.textContent = character.status
        card.append(cardImage, cardName, cardGender, cardStatus)
        // charactersSection.append(card)
        fragment.append(card)
    })
    charactersSection.append(fragment)
}