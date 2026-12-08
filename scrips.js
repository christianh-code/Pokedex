async function init() {
    await loadMorePokemon();
}


async function loadMorePokemon() {
    let loadButton = document.getElementById("loadMoreButton");

    if (loadButton.disabled) return;

    loadButton.disabled = true;
    showLoadingSpinner();

    await pokemonList();

    disableLoadingSpinner();
    loadButton.disabled = pokemon.next === null;
}


function checkSearchInput() {
    let searchText = document.getElementById("pokemonSearch").value.trim();
    let searchHint = document.getElementById("searchHint");

    document.getElementById("searchButton").disabled = searchText.length < 3;

    if (searchText.length < 3) {
        searchHint.classList.remove("d-none");
    } else {
        searchHint.classList.add("d-none");
    }
}


function searchPokemon() {
    let searchText = document.getElementById("pokemonSearch").value.trim().toLowerCase();
    if (searchText.length < 3) return;

    let cards = document.querySelectorAll("#PokemonList .cardtemplate");

    for (let index = 0; index < cards.length; index++) {
        let name = cards[index].querySelector("p").textContent.toLowerCase();

        if (name.includes(searchText)) {
            cards[index].style.display = "flex";
        } else {
            cards[index].style.display = "none";
        }
    }
}

function showLoadingSpinner() {
    document.getElementById("loadingSpinner").classList.remove("spinner-hidden");
}

function disableLoadingSpinner() {
    document.getElementById("loadingSpinner").classList.add("spinner-hidden");
}

function openPokemonDialog(pokemonId) {
    for (let index = 0; index < loadedPokemon.length; index++) {
        if (loadedPokemon[index].id === pokemonId) {
            let singlePokemon = loadedPokemon[index];

            document.getElementById("dialogContent").innerHTML =
                getDialogTemplate(singlePokemon);

            document.getElementById("pokemonDialog").showModal();
            return;
        }
    }
}

function closePokemonDialog() {
    document.getElementById("pokemonDialog").close();
}

function showMainTab(pokemonId) {
    for (let index = 0; index < loadedPokemon.length; index++) {
        if (loadedPokemon[index].id === pokemonId) {
            document.getElementById("dialogTabContent").innerHTML =
                getMainTemplate(loadedPokemon[index]);
            return;
        }
    }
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