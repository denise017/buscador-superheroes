const heroesContainer = document.querySelector(".heroes-container");
const searchInput = document.querySelector("#search-input");

let allHeroes = [];

const getHeroes = async () => {
    try {
        const response = await fetch(
            "https://akabab.github.io/superhero-api/api/all.json"
        );

        const heroes = await response.json();

        allHeroes = heroes;

        showHeroes(allHeroes);
    } catch (error) {
        heroesContainer.innerHTML =
            "<p>No se pudieron cargar los superhéroes.</p>";
    }
};

const showHeroes = (heroes) => {
    heroesContainer.innerHTML = "";

    heroes.forEach((hero) => {
        const heroCard = document.createElement("article");

        heroCard.classList.add("hero-card");

        heroCard.innerHTML = `
            <img
                class="hero-image"
                src="${hero.images.md}"
                alt="${hero.name}"
            >
            <h2 class="hero-name">${hero.name}</h2>
        `;

        heroesContainer.appendChild(heroCard);
    });
};

const searchHeroes = () => {
    const searchValue = searchInput.value.toLowerCase();

    const filteredHeroes = allHeroes.filter((hero) => {
        return hero.name.toLowerCase().includes(searchValue);
    });

    showHeroes(filteredHeroes);
};

searchInput.addEventListener("input", searchHeroes);

getHeroes();