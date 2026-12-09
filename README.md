# Pokédex

A browser-based Pokédex for exploring Pokémon, their types, statistics and evolution chains. Built as a training project with HTML, CSS and JavaScript, using PokéAPI for Pokémon data and Chart.js for the statistics chart.

[View the project on GitHub](https://github.com/christianh-code/Pokedex)

## Table of Contents

- [Features](#features)
- [Prerequisites](#prerequisites)
- [Installation](#installation)
- [Configuration](#configuration)
- [Usage](#usage)
- [Project Structure](#project-structure)
- [Troubleshooting](#troubleshooting)

## Features

- Display 30 Pokémon on startup and load up to 30 more with each click on **Load More**.
- Show a loading screen and disable the load button while fetching Pokémon.
- Display Pokémon names, IDs, images and types on cards.
- Search the loaded Pokémon by name with at least three characters.
- Display a message when no matching Pokémon are found.
- Open a detail dialog with **Main**, **Stats** and **Evo Chain** tabs.
- Show height, weight, base experience and abilities in the Main tab.
- Display the six base statistics as a horizontal bar chart.
- Show evolution chains with images and names.
- Navigate between loaded Pokémon using the dialog's arrow buttons.
- Close the dialog with the close button, Escape or a click on the backdrop.
- Use a responsive layout and keyboard-accessible card buttons.

## Prerequisites

- A current web browser, such as Chrome, Firefox, Edge or Safari.
- An internet connection to load Pokémon data, images and Chart.js.
- Git to clone the repository. Alternatively, download the repository as a ZIP file from GitHub and extract it.
- Recommended: Visual Studio Code with the **Live Server** extension.

## Installation

Open a terminal in the folder where you want to store the project:

```bash
git clone https://github.com/christianh-code/Pokedex.git
cd Pokedex
```

Open the project folder in Visual Studio Code. No package installation or build step is required.

## Configuration

No API keys, environment variables or `.env` file are required.

Pokémon data is requested from [PokéAPI](https://pokeapi.co/). Chart.js is loaded through the CDN script in `index.html`.

## Usage

1. In Visual Studio Code, right-click `index.html` and select **Open with Live Server**.
2. Wait for the first 30 Pokémon to load.
3. Click **Load More** to load additional Pokémon.
4. Enter at least three characters, for example `bulba`, and click **Search**. Search only checks Pokémon that have already been loaded.
5. Clear the search field to show all loaded Pokémon again.
6. Click a Pokémon card to open its details. The **Main** tab opens automatically.
7. Select **Stats** to view the chart or **Evo Chain** to view the evolution family.
8. Use the arrow buttons to switch Pokémon. Close the dialog with **X**, **Escape** or a click outside the card.

For keyboard navigation, use **Tab** to select a card and **Enter** to open it.

## Project Structure

| File or folder | Purpose |
| --- | --- |
| `index.html` | Main page, search controls, loading screen and dialog container |
| `Imprint.html` | Imprint page |
| `style.css` | General layout, header, cards, search and footer styles |
| `styles/overlay.css` | Dialog, tabs, evolution chain and navigation styles |
| `scrips.js` | Startup, loading controls, search, dialog navigation and statistics chart |
| `scripts/api.js` | Pokémon list, detail and evolution chain requests |
| `scripts/template.js` | HTML templates for cards, dialog content and search messages |
| `assets/icons/` | Poké Ball logo and navigation arrow icons |
| `README.md` | Project description and setup instructions |


