const productContainer = document.getElementById("products");
const searchInput = document.getElementById("search");

let products = [];

async function loadProducts() {

    try {

        const response = await fetch("products.json");

        if(!response.ok){
            throw new Error("Unable to load products");
        }

        const data = await response.json();

        products = data;

        displayProducts(products);

    }
    catch(error){

        productContainer.innerHTML =
        `<h2>${error.message}</h2>`;
    }
}

function displayProducts(productList){

    productContainer.innerHTML = "";

    productList.forEach(product => {

        const card = document.createElement("div");

        card.classList.add("card");

        card.innerHTML = `
            <img src="${product.image}" alt="${product.name}" loading="lazy">
            <h3>${product.name}</h3>
            <p class="price">₹${product.price}</p>
            <button>View Product</button>
        `;

        productContainer.appendChild(card);
    });
}

searchInput.addEventListener("keyup", () => {

    const searchValue =
    searchInput.value.toLowerCase();

    const filteredProducts =
    products.filter(product =>
        product.name
        .toLowerCase()
        .includes(searchValue)
    );

    displayProducts(filteredProducts);
});

loadProducts();