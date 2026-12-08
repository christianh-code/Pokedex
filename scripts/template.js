function getCardTemplate(singlePokemon, imgPokemon, pokemonTypes, pokemonId) {
    return `<li class="cardtemplate type-${pokemonTypes[0].type.name}" onclick="openPokemonDialog(${pokemonId})">
        <div class="card-heading">
            <span class="pokemon-id">#${pokemonId}</span>
            <p>${singlePokemon.name.charAt(0).toUpperCase() + singlePokemon.name.slice(1)}</p>
        </div>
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

function getDialogTemplate(singlePokemon) {
    return `
        <span class="dialog-pokemon-id">#${singlePokemon.id}</span>

        <h2>${singlePokemon.name.charAt(0).toUpperCase() + singlePokemon.name.slice(1)}</h2>

        <img
            class="type-${singlePokemon.types[0].type.name}"
            src="${singlePokemon.sprites.other["official-artwork"].front_default}"
            alt="${singlePokemon.name}"
            data-id="dialog-image"
        >

        <div class="pokemon-types">
            ${getTypesTemplate(singlePokemon.types)}
        </div>

        <div class="dialog-tabs">
            <button type="button" onclick="showMainTab(${singlePokemon.id})">Main</button>
            <button type="button" onclick="showStatsTab(${singlePokemon.id})">Stats</button>
            <button type="button">Evo Chain</button>
        </div>

        <div id="dialogTabContent"></div>
    `;
}

function getMainTemplate(singlePokemon) {
    return `
        <div class="main-property">
            <span>Height:</span>
            <span>${singlePokemon.height / 10} m</span>
        </div>
        <div class="main-property">
            <span>Weight:</span>
            <span>${singlePokemon.weight / 10} kg</span>
        </div>
        <div class="main-property">
            <span>Base Experience:</span>
            <span>${singlePokemon.base_experience}</span>
        </div>
        <div class="main-property">
            <span>Abilities:</span>
            <ul>${getAbilitiesTemplate(singlePokemon.abilities)}</ul>
        </div>
    `;
}

function getStatsTemplate() {
    return `
        <div class="stats-chart">
            <canvas id="pokemonStatsChart"></canvas>
        </div>
    `;
}