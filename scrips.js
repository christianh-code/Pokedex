let statsChart = null;
let currentPokemonIndex = 0;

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

    let matches = filterPokemonCards(searchText);
    let searchMessage = document.getElementById("searchMessage");
    searchMessage.innerHTML = "";

    if (matches === 0) {
        searchMessage.innerHTML = getNotFoundTemplate();
    }
}

function filterPokemonCards(searchText) {
    let cards = document.querySelectorAll("#PokemonList .cardtemplate");
    let matches = 0;
    for (let index = 0; index < cards.length; index++) {
        let name = cards[index].querySelector(".pokemon-name").textContent.toLowerCase();
        cards[index].style.display = "none";
        if (name.includes(searchText)) {
            cards[index].style.display = "flex";
            matches++;
        }
    }
    return matches;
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
            currentPokemonIndex = index;
            let singlePokemon = loadedPokemon[index];

            document.getElementById("dialogContent").innerHTML =
                getDialogTemplate(singlePokemon);

            document.body.classList.add("dialog-open");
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



function getAbilitiesTemplate(abilities) {
    let abilitiesHTML = "";

    for (let index = 0; index < abilities.length; index++) {
        abilitiesHTML += `<li>${abilities[index].ability.name}</li>`;
    }

    return abilitiesHTML;
}

function getStatsValues(singlePokemon) {
    let statsValues = [];

    for (let index = 0; index < singlePokemon.stats.length; index++) {
        statsValues.push(singlePokemon.stats[index].base_stat);
    }

    return statsValues;
}
function showStatsTab(pokemonId) {
    for (let index = 0; index < loadedPokemon.length; index++) {
        if (loadedPokemon[index].id === pokemonId) {
            document.getElementById("dialogTabContent").innerHTML =
                getStatsTemplate();

            renderStatsChart(loadedPokemon[index]);
            return;
        }
    }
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

async function showEvolutionTab(pokemonId) {
    for (let index = 0; index < loadedPokemon.length; index++) {
        if (loadedPokemon[index].id === pokemonId) {
            let evolutionChain =
                await loadEvolutionChain(loadedPokemon[index]);

            document.getElementById("dialogTabContent").innerHTML =
                `<ul class="evolution-chain">${getEvolutionTemplate(evolutionChain)}</ul>`;
            return;
        }
    }
}

function restorePageScroll() {
    document.body.classList.remove("dialog-open");
} 

function closeOnBackgroundClick(event) {
    let dialog = document.getElementById("pokemonDialog");

    if (event.target === dialog) {
        closePokemonDialog();
    }
}

function changePokemon(direction) {
    currentPokemonIndex = currentPokemonIndex + direction;

    if (currentPokemonIndex < 0) {
        currentPokemonIndex = loadedPokemon.length - 1;
    }

    if (currentPokemonIndex >= loadedPokemon.length) {
        currentPokemonIndex = 0;
    }

    openPokemonDialog(loadedPokemon[currentPokemonIndex].id);
}