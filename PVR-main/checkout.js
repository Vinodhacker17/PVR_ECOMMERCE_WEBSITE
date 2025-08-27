var noOfItems = document.getElementById("items__in__cart");
var cartLogo = document.getElementById("cart-logo");
var cartIcon = document.getElementById("cart-icon");
cartLogo.addEventListener("click", function (e) {
    cartIcon.href = "./cart.html";
});

localStorage.getItem("cartItemNo") ? noOfItems.innerHTML += localStorage.getItem("cartItemNo") : noOfItems.innerHTML = 0;

var listTotalWrapper = document.getElementById("list-amount-wrapper");
var list = document.getElementById("List");
var totalSumPrice = document.getElementById("Total");
var totalitems = document.getElementById("Total_Items");
var placeOrder = document.getElementById("placeOrder");

function renderProductToBuy(data, index) {
    list.innerHTML += `
    <div class="items-list-card" data-index="${index}">
        <div class="image-section">
            <img src="${data.preview}" alt="">
        </div>
        <div class="details-section">
            <h3 class="product_name">${data.name}</h3>
            <p class="quantity">x${data.quantity}</p>
            <p class="amount">Rs ${data.totalprice}</p>
            <button class="delete-item" onclick="deleteItem(${index})">Delete</button>
        </div>
    </div>`;
}

function renderCardInLocalStorage() {
    var fromLocalStorage = localStorage.getItem("productData");
    if (fromLocalStorage !== null && fromLocalStorage !== undefined) {
        fromLocalStorage = JSON.parse(fromLocalStorage);
        total = 0;
        totalItems = 0;
        list.innerHTML = ''; // Clear existing items
        for (var i = 0; i < fromLocalStorage.length; i++) {
            renderProductToBuy(fromLocalStorage[i], i);
            total += fromLocalStorage[i].totalprice;
            totalItems += fromLocalStorage[i].quantity;
        }
        totalSumPrice.innerHTML = "Total Amount: " + "Rs " + total;
        totalitems.innerHTML = "Total Items: " + totalItems;
    }
}

function deleteItem(index) {
    var fromLocalStorage = JSON.parse(localStorage.getItem("productData"));
    var cartItemNo = parseInt(localStorage.getItem("cartItemNo"), 10);

    if (fromLocalStorage && fromLocalStorage.length > index) {
        cartItemNo -= fromLocalStorage[index].quantity;
        fromLocalStorage.splice(index, 1);
        localStorage.setItem("productData", JSON.stringify(fromLocalStorage));
        localStorage.setItem("cartItemNo", cartItemNo);
        noOfItems.innerHTML = cartItemNo; // Update cart item count
        renderCardInLocalStorage();
    }
}

renderCardInLocalStorage();

placeOrder.addEventListener("click", function(e) {
    if (localStorage.getItem("cartItemNo") === null || localStorage.getItem("cartItemNo") === undefined || localStorage.getItem("cartItemNo") === "0") {
        alert("No Items In the Cart");
    } else {
        window.location.href = "./checkout.html";
        removeCardFromLocalStorage();
        localStorage.setItem("cartItemNo", JSON.stringify(0));
    }
});

function removeCardFromLocalStorage() {
    var fromLocalStorage = localStorage.getItem("productData");
    if (fromLocalStorage !== null && fromLocalStorage !== undefined) {
        fromLocalStorage = JSON.parse(fromLocalStorage);
        fromLocalStorage.splice(0, fromLocalStorage.length);
        localStorage.setItem("productData", JSON.stringify(fromLocalStorage));
    }
}
