let pokemon = [];
let details = []


async function pokemonList() {

    let response = await fetch ("https://pokeapi.co/api/v2/pokemon?limit=50&offset=0")
    pokemon = await response.json();

    // console.log(pokemon);

    let list = document.getElementById ("PokemonList");
    list.innerHTML = "";

    for (let index = 0; index < pokemon.results.length; index++) {
        list.innerHTML += getCardTemplate(pokemon.results[index],);
        
    }

}

async function pokemonListDetails() {

    let response = await fetch ("https://pokeapi.co/api/v2/pokemon/1")
    details = await response.json();

    let image = document.getElementById ("pokemonList");
    // image.innerHTML += getCardTemplate (details.sprites.front_default)

    console.log(details);

}

