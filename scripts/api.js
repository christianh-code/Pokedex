let pokemon = [];
let details = [];
let pokemonLimit = 30;
let pokemonOffset = 0;
let loadedPokemon = [];


async function pokemonList() {
    let response = await fetch(
    `https://pokeapi.co/api/v2/pokemon?limit=${pokemonLimit}&offset=${pokemonOffset}`
    );
    pokemon = await response.json();

    let list = document.getElementById("PokemonList");
    

    for (let index = 0; index < pokemon.results.length; index++) {
         let detailResponse = await fetch(pokemon.results[index].url);
         details = await detailResponse.json();
         loadedPokemon.push(details);

        list.innerHTML += getCardTemplate(pokemon.results[index], details.sprites.other["official-artwork"].front_default, details.types, details.id);
        
    }

    pokemonOffset += pokemon.results.length;
}

async function loadEvolutionChain(singlePokemon) {
    let speciesResponse = await fetch(singlePokemon.species.url);
    let species = await speciesResponse.json();

    let evolutionResponse = await fetch(species.evolution_chain.url);
    let evolution = await evolutionResponse.json();

    return evolution.chain;
}

