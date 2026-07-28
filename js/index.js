const heroesContainer = document.querySelector(".heroes-container");
const searchInput = document.querySelector("#search-input");
const genderFilter = document.querySelector("#gender-filter");
const alignmentFilter = document.querySelector("#alignment-filter");

const previousButton = document.querySelector(".pagination .button:first-child");
const nextButton = document.querySelector(".pagination .button:last-child");
const pageText = document.querySelector(".page");

const modal = document.querySelector(".modal");
const modalBody = document.querySelector(".modal-body");
const closeButton = document.querySelector(".close-button");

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

const openModal = (hero) => {
    modalBody.innerHTML = `
        <img
            class="modal-image"
            src="${hero.images.md}"
            alt="${hero.name}"
        >

        <div class="modal-info">
            <h2>${hero.name}</h2>
            <p><strong>Nombre completo:</strong> ${hero.biography.fullName || "Desconocido"}</p>
            <p><strong>Editorial:</strong> ${hero.biography.publisher || "Desconocida"}</p>
            <p><strong>Género:</strong> ${hero.appearance.gender || "Desconocido"}</p>
            <p><strong>Alineación:</strong> ${hero.biography.alignment || "Desconocida"}</p>
            <p><strong>Raza:</strong> ${hero.appearance.race || "Desconocida"}</p>
        </div>
    `;

    modal.classList.add("show");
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

        heroCard.addEventListener("click", () => {
    openModal(hero);
});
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

const closeModal = () => {
    modal.classList.remove("show");
};

closeButton.addEventListener("click", closeModal);

modal.addEventListener("click", (event) => {
    if (event.target === modal) {
        closeModal();
    }
});


getHeroes();