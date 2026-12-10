let statsChart = null;
let currentPokemonIndex = 0;
let visiblePokemon = [];


async function init() {
    await loadMorePokemon();
}

async function loadMorePokemon() {

    let loadButton = document.getElementById("loadMoreButton");
    if (loadButton.disabled) return;
    loadButton.disabled = true;
    showLoadingSpinner();
    await pokemonList();
    resetSearch();
    disableLoadingSpinner();
    loadButton.disabled = pokemon.next === null;

}

function showLoadingSpinner() {

    document.getElementById("loadingSpinner").classList.remove("spinner-hidden");
}
function disableLoadingSpinner() {

    document.getElementById("loadingSpinner").classList.add("spinner-hidden");
}

function checkSearchInput() {

    let searchText = document.getElementById("pokemonSearch").value.trim();
    let searchHint = document.getElementById("searchHint");
    document.getElementById("searchButton").disabled = searchText.length < 3;
    if (searchText.length < 3) {
        searchHint.classList.remove("d-none");
    } else {
        searchHint.classList.add("d-none");}
    if (searchText.length === 0) {
    resetSearch();
    }
}

function searchPokemon() {

    let searchText = document.getElementById("pokemonSearch").value.trim().toLowerCase();
    if (searchText.length < 3) return;
    document.getElementById("loadMoreButton").classList.add("search-hidden");
    document.getElementById("resetSearchButton").classList.remove("reset-hidden");
    let matches = filterPokemonCards(searchText);
    let searchMessage = document.getElementById("searchMessage");
    searchMessage.innerHTML = "";
    if (matches === 0) {
        searchMessage.innerHTML = getNotFoundTemplate();}
}

function filterPokemonCards(searchText) {

    visiblePokemon = loadedPokemon.filter(singlePokemon =>
        singlePokemon.name.toLowerCase().includes(searchText));
    let cards = document.querySelectorAll("#PokemonList .cardtemplate");

    for (let index = 0; index < cards.length; index++) {
        let name = cards[index].querySelector(".pokemon-name").textContent.toLowerCase();
        cards[index].style.display = "none";

        if (name.includes(searchText)) {
            cards[index].style.display = "flex";}
        }
    return visiblePokemon.length;
}

function resetSearch() {
    document.getElementById("pokemonSearch").value = "";
    document.getElementById("searchButton").disabled = true;
    document.getElementById("searchHint").classList.add("d-none");
    document.getElementById("searchMessage").innerHTML = "";
    document.getElementById("resetSearchButton").classList.add("reset-hidden");
    document.getElementById("loadMoreButton").classList.remove("search-hidden");
    currentPokemonIndex = 0;
    filterPokemonCards("");
}

function getAbilitiesTemplate(abilities) {
    let abilitiesHTML = "";

    for (let index = 0; index < abilities.length; index++) {
        abilitiesHTML += `<li>${abilities[index].ability.name}</li>`;
    }

    return abilitiesHTML;
}

function openPokemonDialog(pokemonId) {

    for (let index = 0; index < visiblePokemon.length; index++) {
        if (visiblePokemon[index].id === pokemonId) {
            currentPokemonIndex = index;
            let singlePokemon = visiblePokemon[index];
            document.getElementById("dialogContent").innerHTML =getDialogTemplate(singlePokemon);
            showMainTab(pokemonId);
            document.body.classList.add("dialog-open");
            document.getElementById("pokemonDialog").showModal();
            return;}}
}

function closePokemonDialog() {
    document.getElementById("pokemonDialog").close();
}

function closeOnBackgroundClick(event) {

    let dialog = document.getElementById("pokemonDialog");
    if (event.target === dialog) {
        closePokemonDialog();}
}

function restorePageScroll() {
    document.body.classList.remove("dialog-open");
}

function changePokemon(direction) {
    if (visiblePokemon.length === 0) return;
    currentPokemonIndex = currentPokemonIndex + direction;
    if (currentPokemonIndex < 0) {
        currentPokemonIndex = visiblePokemon.length - 1;}
    if (currentPokemonIndex >= visiblePokemon.length) {
        currentPokemonIndex = 0;}
    openPokemonDialog(visiblePokemon[currentPokemonIndex].id);
}

function showStatsTab(pokemonId) {
    for (let index = 0; index < loadedPokemon.length; index++) {
        if (loadedPokemon[index].id === pokemonId) {
            document.getElementById("dialogTabContent").innerHTML =
                getStatsTemplate();

            renderStatsChart(loadedPokemon[index]);
            return;}
    }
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

async function showEvolutionTab(pokemonId) {
    for (let index = 0; index < loadedPokemon.length; index++) {
        if (loadedPokemon[index].id === pokemonId) {
            let evolutionChain =
                await loadEvolutionChain(loadedPokemon[index]);

            document.getElementById("dialogTabContent").innerHTML =
                `<ul class="evolution-chain">${getEvolutionTemplate(evolutionChain)}</ul>`;
            return;}
    }
}

function getStatsValues(singlePokemon) {
    let statsValues = [];
    for (let index = 0; index < singlePokemon.stats.length; index++) {
        statsValues.push(singlePokemon.stats[index].base_stat);}
    return statsValues;
}

function renderStatsChart(singlePokemon) {
    if (statsChart !== null) {
        statsChart.destroy();
    }
    let canvas = document.getElementById("pokemonStatsChart");

    statsChart = new Chart(canvas, {
        type: "bar",
        data: {
            labels: [
                "HP", "Attack", "Defense",
                "Special Attack", "Special Defense", "Speed"
            ],
            datasets: [{
                label: "Base Stats",
                data: getStatsValues(singlePokemon),
                backgroundColor: "#ef5350"
            }]
        },
        options: {
            indexAxis: "y",
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    display: false
                }
            },
            scales: {
                x: {
                    beginAtZero: true,
                    ticks: {
                        color: "white"
                    }
                },
                y: {
                    ticks: {
                        color: "white"
                    }
                }
            }
        }
    });
}
