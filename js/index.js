const heroesContainer = document.querySelector(".heroes-container");
const searchInput = document.querySelector("#search-input");
const genderFilter = document.querySelector("#gender-filter");
const alignmentFilter = document.querySelector("#alignment-filter");

const previousButton = document.querySelector(".pagination .button:first-child");
const nextButton = document.querySelector(".pagination .button:last-child");
const pageText = document.querySelector(".page");

let allHeroes = [];
let filteredHeroes = [];
let currentPage = 1;

const heroesPerPage = 20;

const getHeroes = async () => {
    try {
        const response = await fetch(
            "https://akabab.github.io/superhero-api/api/all.json"
        );

        const heroes = await response.json();

        allHeroes = heroes;
        filteredHeroes = heroes;

        showCurrentPage();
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

const showCurrentPage = () => {
    const startIndex = (currentPage - 1) * heroesPerPage;
    const endIndex = startIndex + heroesPerPage;

    const heroesToShow = filteredHeroes.slice(startIndex, endIndex);

    showHeroes(heroesToShow);

    const totalPages = Math.ceil(filteredHeroes.length / heroesPerPage);

    pageText.textContent = `Página ${currentPage} de ${totalPages}`;

    previousButton.disabled = currentPage === 1;
    nextButton.disabled =
        currentPage === totalPages || totalPages === 0;
};

const filterHeroes = () => {
    const searchValue = searchInput.value.toLowerCase();
    const genderValue = genderFilter.value;
    const alignmentValue = alignmentFilter.value;

    filteredHeroes = allHeroes.filter((hero) => {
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

    currentPage = 1;

    showCurrentPage();
};

const goToPreviousPage = () => {
    if (currentPage > 1) {
        currentPage--;
        showCurrentPage();
    }
};

const goToNextPage = () => {
    const totalPages = Math.ceil(
        filteredHeroes.length / heroesPerPage
    );

    if (currentPage < totalPages) {
        currentPage++;
        showCurrentPage();
    }
};

searchInput.addEventListener("input", filterHeroes);
genderFilter.addEventListener("change", filterHeroes);
alignmentFilter.addEventListener("change", filterHeroes);

previousButton.addEventListener("click", goToPreviousPage);
nextButton.addEventListener("click", goToNextPage);

getHeroes();