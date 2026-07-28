const heroesContainer = document.querySelector(".heroes-container");

const getHeroes = async () => {
    try {
        const response = await fetch(
            "https://akabab.github.io/superhero-api/api/all.json"
        );

        const heroes = await response.json();

        showHeroes(heroes);
    } catch (error) {
        heroesContainer.innerHTML = "<p>No se pudieron cargar los superhéroes.</p>";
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

getHeroes();