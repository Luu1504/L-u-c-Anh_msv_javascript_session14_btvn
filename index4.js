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

function formatCurrency(number) {
    return Number(number).toLocaleString('en-US') + " VND";
}

function createProductItem(name, price) {
    const li = document.createElement("li");
    li.className = "product-item";

    const infoSpan = document.createElement("span");
    infoSpan.textContent = name + " - " + formatCurrency(price);
    li.appendChild(infoSpan);

    const editBtn = document.createElement("button");
    editBtn.className = "edit-price-btn";
    editBtn.textContent = "Sửa giá";

    editBtn.addEventListener("click", function () {
        const newPrice = prompt("Nhập giá mới (VND):", price);
        if (newPrice !== null && newPrice !== "") {
            infoSpan.textContent = name + " - " + formatCurrency(newPrice);
        }
    });

    const deleteBtn = document.createElement("button");
    deleteBtn.className = "delete-btn";
    deleteBtn.textContent = "Xóa";

    deleteBtn.addEventListener("click", function () {
        const confirmDelete = confirm("Bạn có chắc muốn xóa sản phẩm này?");
        if (confirmDelete) {
            li.remove();
        }
    });

    li.appendChild(editBtn);
    li.appendChild(deleteBtn);

    return li;
}

for (let i = 0; i < products.length; i++) {
    const item = createProductItem(products[i].name, products[i].price);
    productList.appendChild(item);
}

productForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const nameValue = nameInput.value;
    const priceValue = priceInput.value;

    const newItem = createProductItem(nameValue, priceValue);
    productList.appendChild(newItem);

    nameInput.value = "";
    priceInput.value = "";
});