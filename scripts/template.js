function getCardTemplate(singlePokemon, imgPokemon) {
    return `<div class = cardtemplate>
        <p>${singlePokemon.name}</p>
        <img src="${imgPokemon}" alt="${singlePokemon.name}">
    </div>`;
}