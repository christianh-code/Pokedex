function getCardTemplate(singlePokemon, imgPokemon) {
    return `<div class = cardtemplate>
        <p>${singlePokemon.name.charAt(0).toUpperCase() + singlePokemon.name.slice(1)}</p>
        <img src="${imgPokemon}" alt="${singlePokemon.name}">
    </div>`;
}