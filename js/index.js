const heroesContainer = document.querySelector(".heroes-container");
const searchInput = document.querySelector("#search-input");
const genderFilter = document.querySelector("#gender-filter");
const alignmentFilter = document.querySelector("#alignment-filter");
const publisherFilter = document.querySelector("#publisher-filter");

const previousButton = document.querySelector(
    ".pagination .button:first-child"
);
const nextButton = document.querySelector(
    ".pagination .button:last-child"
);
const pageText = document.querySelector(".page");
const pageSelect = document.querySelector("#page-select");

const modal = document.querySelector(".modal");
const modalBody = document.querySelector(".modal-body");
const closeButton = document.querySelector(".close-button");

const themeButton = document.querySelector("#theme-button");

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
       loadPublishers();
       showCurrentPage();

    } catch (error) {
        heroesContainer.innerHTML =
            "<p>No se pudieron cargar los superhéroes.</p>";
    }
};

const loadPublishers = () => {
    publisherFilter.innerHTML =
        '<option value="">Todas las editoriales</option>';

    const validPublishers = [
        "Marvel Comics",
        "DC Comics",
        "Dark Horse Comics",
        "Image Comics",
        "NBC - Heroes",
        "George Lucas",
        "HarperCollins",
        "IDW Publishing",
        "Icon Comics",
        "J. K. Rowling",
        "Shueisha",
        "SyFy",
        "Team Epic TV",
        "Titan Books",
        "Universal Studios",
        "Wildstorm",
        "ABC Studios"
    ];

    validPublishers.forEach((publisher) => {
        if (
            allHeroes.some(
                (hero) => hero.biography.publisher === publisher
            )
        ) {
            const option = document.createElement("option");

            option.value = publisher;
            option.textContent = publisher;

            publisherFilter.appendChild(option);
        }
    });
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
            <p><strong>Alias:</strong> ${hero.biography.aliases.join(", ") || "Desconocido"}</p>
            <p><strong>Lugar de nacimiento:</strong> ${hero.biography.placeOfBirth || "Desconocido"}</p>
            <p><strong>Ocupación:</strong> ${hero.work.occupation || "Desconocida"}</p>
            <p><strong>Altura:</strong> ${hero.appearance.height[1]}</p>
            <p><strong>Peso:</strong> ${hero.appearance.weight[1]}</p>
            <p><strong>Afiliaciones:</strong> ${hero.connections.groupAffiliation || "Desconocidas"}</p>

            <h3>Estadísticas</h3>

            <p><strong>Inteligencia:</strong> ${hero.powerstats.intelligence}</p>
            <p><strong>Fuerza:</strong> ${hero.powerstats.strength}</p>
            <p><strong>Velocidad:</strong> ${hero.powerstats.speed}</p>
            <p><strong>Durabilidad:</strong> ${hero.powerstats.durability}</p>
            <p><strong>Poder:</strong> ${hero.powerstats.power}</p>
            <p><strong>Combate:</strong> ${hero.powerstats.combat}</p>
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

const updatePageSelect = (totalPages) => {
    pageSelect.innerHTML = "";

    for (let page = 1; page <= totalPages; page++) {
        const option = document.createElement("option");

        option.value = page;
        option.textContent = `Página ${page}`;

        pageSelect.appendChild(option);
    }

    pageSelect.value = currentPage;
    pageSelect.disabled = totalPages === 0;
};

const showCurrentPage = () => {
    const startIndex = (currentPage - 1) * heroesPerPage;
    const endIndex = startIndex + heroesPerPage;

    const heroesToShow = filteredHeroes.slice(startIndex, endIndex);

    showHeroes(heroesToShow);

    const totalPages = Math.ceil(
        filteredHeroes.length / heroesPerPage
    );

updatePageSelect(totalPages);

    pageText.textContent = `Página ${currentPage} de ${totalPages}`;

    previousButton.disabled = currentPage === 1;

    nextButton.disabled =
        currentPage === totalPages || totalPages === 0;

        pageSelect.addEventListener("change", () => {
    currentPage = Number(pageSelect.value);
    showCurrentPage();
});
};

const filterHeroes = () => {
    const searchValue = searchInput.value.toLowerCase();
    const genderValue = genderFilter.value;
    const alignmentValue = alignmentFilter.value;
    const publisherValue = publisherFilter.value;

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

        const matchesPublisher =
            publisherValue === "" ||
            hero.biography.publisher === publisherValue;

        return (
            matchesName &&
            matchesGender &&
            matchesAlignment &&
            matchesPublisher
        );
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

const closeModal = () => {
    modal.classList.remove("show");
};

searchInput.addEventListener("input", filterHeroes);
genderFilter.addEventListener("change", filterHeroes);
alignmentFilter.addEventListener("change", filterHeroes);
publisherFilter.addEventListener("change", filterHeroes);

previousButton.addEventListener("click", goToPreviousPage);
nextButton.addEventListener("click", goToNextPage);

closeButton.addEventListener("click", closeModal);

modal.addEventListener("click", (event) => {
    if (event.target === modal) {
        closeModal();
    }
});

const updateThemeButton = () => {
    if (document.body.classList.contains("dark-mode")) {
        themeButton.textContent = "☀️";
    } else {
        themeButton.textContent = "🌙";
    }
};

const savedTheme = localStorage.getItem("theme");

if (savedTheme === "dark") {
    document.body.classList.add("dark-mode");
}

updateThemeButton();

themeButton.addEventListener("click", () => {
    document.body.classList.toggle("dark-mode");

    if (document.body.classList.contains("dark-mode")) {
        localStorage.setItem("theme", "dark");
    } else {
        localStorage.setItem("theme", "light");
    }

    updateThemeButton();
});

getHeroes();