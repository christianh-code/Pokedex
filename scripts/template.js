function getCardTemplate(singlePokemon, imgPokemon) {
    return `<div>
        <p>${singlePokemon.name}</p>
        <img src="${imgPokemon}" alt="${singlePokemon.name}">
    </div>`;
}