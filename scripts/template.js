function getCardTemplate(singlePokemon, imgPokemon, pokemonTypes, pokemonId) {
    return `
        <li class="cardtemplate type-${pokemonTypes[0].type.name}">
            <button
                class="card-button"
                type="button"
                data-id="card"
                aria-label="Open details for ${singlePokemon.name}"
                onclick="openPokemonDialog(${pokemonId})"
            >
                <span class="card-heading">
                    <span class="pokemon-id">#${pokemonId}</span>
                    <span class="pokemon-name">
                        ${singlePokemon.name.charAt(0).toUpperCase() + singlePokemon.name.slice(1)}
                    </span>
                </span>

                <img src="${imgPokemon}" alt="${singlePokemon.name}" data-id="card-image">

                <span class="pokemon-types">
                    ${getTypesTemplate(pokemonTypes)}
                </span>
            </button>
        </li>
    `;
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
            data-id="dialog-image">

        <div class="pokemon-types">
            ${getTypesTemplate(singlePokemon.types)}
        </div>

        <div class="dialog-tabs">
            <button
                type="button"
                aria-label="Show Pokémon main details"
                onclick="showMainTab(${singlePokemon.id})"
            >
                Main
            </button>

            <button
                type="button"
                aria-label="Show Pokémon stats"
                onclick="showStatsTab(${singlePokemon.id})"
            >
                Stats
            </button>

            <button
                type="button"
                aria-label="Show Pokémon evolution chain"
                onclick="showEvolutionTab(${singlePokemon.id})"
            >
                Evo Chain
            </button>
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

function getAbilitiesTemplate(abilities) {
    let abilitiesHTML = "";

    for (let index = 0; index < abilities.length; index++) {
        abilitiesHTML += `<li>${abilities[index].ability.name}</li>`;
    }

    return abilitiesHTML;
}

function getStatsTemplate() {
    return `
        <div class="stats-chart">
            <canvas id="pokemonStatsChart"></canvas>
        </div>
    `;
}

function getEvolutionTemplate(chain) {
    let pokemonId = chain.species.url.split("/")[6];
    let name = chain.species.name;

    let evolutionHTML = `
        <li class="evolution-pokemon">
            <img
                class="evolution-image"
                src="https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${pokemonId}.png"
                alt="${name}"
            >
            <span>${name.charAt(0).toUpperCase() + name.slice(1)}</span>
        </li>
    `;

    for (let index = 0; index < chain.evolves_to.length; index++) {
        evolutionHTML += getEvolutionTemplate(chain.evolves_to[index]);
    }

    return evolutionHTML;
}

function getNotFoundTemplate() {
    return `
        <p class="not-found" data-id="not-found">
            No Pokémon found.
        </p>
    `;
}
