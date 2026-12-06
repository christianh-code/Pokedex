function getCardTemplate(singlePokemon, imgPokemon, pokemonTypes) {
    return `<li class="cardtemplate">
        <p>${singlePokemon.name.charAt(0).toUpperCase() + singlePokemon.name.slice(1)}</p>
        <img src="${imgPokemon}" alt="${singlePokemon.name}">
        <div class="pokemon-types">
            ${getTypesTemplate(pokemonTypes)}
        </div>
    </li>`;
}

function getTypesTemplate(pokemonTypes) {
    let typesHTML = "";

    for (let index = 0; index < pokemonTypes.length; index++) {
        typesHTML += `<span class="pokemon-type">${pokemonTypes[index].type.name}</span>`;
    }

    return typesHTML;
}