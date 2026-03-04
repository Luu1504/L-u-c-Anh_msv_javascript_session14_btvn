const products = [
    { id: 1, name: "Bánh Chưng", price: 150000 },
    { id: 2, name: "Giò Lụa", price: 180000 },
    { id: 3, name: "Cành Đào", price: 500000 },
    { id: 4, name: "Mứt Tết", price: 120000 },
    { id: 5, name: "Bao Lì Xì", price: 25000 },
    { id: 6, name: "Dưa Hấu Tết", price: 80000 }
];

const productList = document.getElementById("product-list");
const productForm = document.getElementById("product-form");
const nameInput = document.getElementById("product-name");
const priceInput = document.getElementById("product-price");

for (let i = 0; i < products.length; i++) {
    const productItem = document.createElement("li");
    productItem.className = "product-item";
    productItem.textContent = products[i].name + " - " + products[i].price + " VND";
    productList.appendChild(productItem);
}

productForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const newProduct = {
        id: products.length + 1,
        name: nameInput.value,
        price: priceInput.value
    };

    products.push(newProduct);

    const newListItem = document.createElement("li");
    newListItem.className = "product-item";
    newListItem.textContent = newProduct.name + " - " + newProduct.price + " VND";

    productList.appendChild(newListItem);

    nameInput.value = "";
    priceInput.value = "";
});