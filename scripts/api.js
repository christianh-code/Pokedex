let pokemon = [];


async function pokemonList() {

    let response = await fetch ("https://pokeapi.co/api/v2/pokemon?limit=50&offset=0")
    pokemon = await response.json();

    console.log(pokemon);

    let list = document.getElementById ("pokemonList");
    list.innerHTML = "";

    for (let index = 0; index < pokemon.results.length; index++) {
        list.innerHTML += getCardTemplate(pokemon.results[index]);
        
    }

}
