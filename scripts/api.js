let pokemon = [];
let details = [];

async function pokemonList() {
    let response = await fetch("https://pokeapi.co/api/v2/pokemon?limit=50&offset=0");
    pokemon = await response.json();

    let list = document.getElementById("PokemonList");
    list.innerHTML = "";

    for (let index = 0; index < pokemon.results.length; index++) {
        let detailResponse = await fetch(pokemon.results[index].url);
        details = await detailResponse.json();

        list.innerHTML += getCardTemplate(
            pokemon.results[index],
            details.sprites.front_default
        );
    }
}
