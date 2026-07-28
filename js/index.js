const heroesContainer = document.querySelector(".heroes-container");
const searchInput = document.querySelector("#search-input");
const genderFilter = document.querySelector("#gender-filter");
const alignmentFilter = document.querySelector("#alignment-filter");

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

const filterHeroes = () => {
    const searchValue = searchInput.value.toLowerCase();
    const genderValue = genderFilter.value;
    const alignmentValue = alignmentFilter.value;

    const filteredHeroes = allHeroes.filter((hero) => {
        const matchesName = hero.name
            .toLowerCase()
            .includes(searchValue);

        const matchesGender =
            genderValue === "" ||
            hero.appearance.gender === genderValue;

        const matchesAlignment =
            alignmentValue === "" ||
            hero.biography.alignment === alignmentValue;

        return matchesName && matchesGender && matchesAlignment;
    });

    showHeroes(filteredHeroes);
};

searchInput.addEventListener("input", filterHeroes);
genderFilter.addEventListener("change", filterHeroes);
alignmentFilter.addEventListener("change", filterHeroes);

getHeroes();