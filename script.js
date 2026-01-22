const modal = document.getElementById("modal");
const modalBody = document.getElementById("modal-body");

function openModal(platform) {
    modal.style.display = "block";

    const data = {
        netflix: `
        <h2>Netflix</h2>
        <p><b>Tipo:</b> Video</p>
        <p><b>Contenido:</b> Series, películas, documentales</p>
        <p><b>Calidad:</b> HD / 4K</p>
        `,
        spotify: `
        <h2>Spotify</h2>
        <p><b>Tipo:</b> Música</p>
        <p><b>Contenido:</b> Canciones y podcasts</p>
        <p><b>Beneficios:</b> Sin anuncios</p>
        `,
        espn: `
        <h2>ESPN+</h2>
        <p><b>Tipo:</b> Deportes</p>
        <p><b>Eventos:</b> En vivo y repeticiones</p>
        <p><b>Cobertura:</b> Internacional</p>
        `
    };

    modalBody.innerHTML = data[platform];
}

function closeModal() {
    modal.style.display = "none";
}

function filterCategory(category) {
    const cards = document.querySelectorAll(".card");
    cards.forEach(card => {
        card.style.display = 
            category === "all" || card.classList.contains(category)
            ? "block" : "none";
    });
}

document.getElementById("searchInput").addEventListener("keyup", function() {
    const value = this.value.toLowerCase();
    document.querySelectorAll(".card").forEach(card => {
        card.style.display = card.innerText.toLowerCase().includes(value)
            ? "block" : "none";
    });
});
