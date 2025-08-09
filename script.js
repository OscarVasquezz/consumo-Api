
const API_URL = "https://www.thecocktaildb.com/api/json/v1/1/search.php?s=margarita";

document.addEventListener("DOMContentLoaded", () => {
    fetchData();
});

async function fetchData() {
    try {
        const response = await fetch(API_URL);
        const data = await response.json();

        // Verificamos que hay resultados
        if (data.drinks && data.drinks.length > 0) {
            renderCocktails(data.drinks.slice(0, 5)); // Solo mostramos 5
        } else {
            document.getElementById("cocktail-container").innerHTML = "<p>No se encontraron cócteles.</p>";
        }
    } catch (error) {
        console.error("Error al obtener datos:", error);
    }
}

function renderCocktails(cocktails) {
    const container = document.getElementById("cocktail-container");
    container.innerHTML = "";

    cocktails.forEach(drink => {
        const col = document.createElement("div");
        col.className = "col-12 col-md-6 col-lg-4";

        col.innerHTML = `
            <div class="card h-100 shadow cocktail-card">
                <img src="${drink.strDrinkThumb}" class="card-img-top" alt="${drink.strDrink}">
                <div class="card-body">
                    <h5 class="card-title">${drink.strDrink}</h5>
                    <p class="card-text">
                        <strong>Categoria:</strong> ${drink.strCategory} <br>
                        <strong>Alcohol:</strong> ${drink.strAlcoholic}
                    </p>
                </div>
            </div>
        `;
        container.appendChild(col);
    });
}
