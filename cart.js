// 1. Saved cart load karna
let cart = JSON.parse(localStorage.getItem("albertoCart")) || [];

function getWatchPrice(card) {
    let priceElement = card.querySelector(".price");
    if (!priceElement) return null;

    let price = Number(priceElement.textContent.replace(/[^\d.]/g, ""));
    return Number.isFinite(price) && price > 0 ? price : null;
}

function repairCartPrices() {
    let cards = document.querySelectorAll(".watch-card");
    let repaired = false;

    cart.forEach(function (item) {
        if (typeof item.price === "number" && Number.isFinite(item.price)) return;

        for (let i = 0; i < cards.length; i++) {
            let title = cards[i].querySelector("h2");
            if (title && title.textContent.trim() === item.name) {
                let price = getWatchPrice(cards[i]);
                if (price !== null) {
                    item.price = price;
                    repaired = true;
                }
                break;
            }
        }
    });

    if (repaired) {
        localStorage.setItem("albertoCart", JSON.stringify(cart));
    }
}
repairCartPrices();

function updateCount() {
    let countSpan = document.getElementById("cart-count");
    if (countSpan) {
        countSpan.textContent = cart.length;
    }
}
updateCount();

// 2. Watch cart mein add karna
function addCart(watchName) {
    let cards = document.querySelectorAll(".watch-card");
    let itemToAdd = null;

    for (let i = 0; i < cards.length; i++) {
        let title = cards[i].querySelector("h2");

        if (title && title.textContent.trim() === watchName) {
            let img = cards[i].querySelector("img").src;
            let desc = cards[i].querySelector("p").textContent;
            let price = getWatchPrice(cards[i]);

            if (price === null) {
                alert("Could not read the price for " + watchName + ".");
                return;
            }

            itemToAdd = {
                name: watchName,
                detail: desc,
                image: img,
                price: price
            };
            break;
        }
    }

    if (!itemToAdd) {
        alert("Could not find " + watchName + " in the product list.");
        return;
    }

    cart.push(itemToAdd);
    localStorage.setItem("albertoCart", JSON.stringify(cart));
    updateCount();
    alert(watchName + " added to cart!");
}

// 3. Cart page par watches aur total dikhana
function showCartPage() {
    let box = document.getElementById("cart-items-box");
    let totalText = document.getElementById("grand-total");

    if (!box) return;

    if (cart.length === 0) {
        box.innerHTML = "<p style='color:#AAA;'>Your cart is empty.</p>";
        totalText.textContent = "Rs 0";
        return;
    }

    box.innerHTML = "";
    let total = 0;
    let hasUnavailablePrice = false;

    for (let i = 0; i < cart.length; i++) {
        let priceIsValid = typeof cart[i].price === "number" && Number.isFinite(cart[i].price);
        if (priceIsValid) {
            total += cart[i].price;
        } else {
            hasUnavailablePrice = true;
        }

        box.innerHTML +=
            '<div class="cart-item-card">' +
            '<img src="' + cart[i].image + '">' +
            '<div class="cart-item-info">' +
            '<h3>' + cart[i].name + '</h3>' +
            '<p>' + cart[i].detail + '</p>' +
            '<span class="cart-item-price">' + (priceIsValid ? 'Rs ' + cart[i].price : 'Price unavailable - return to the shop and add this item again') + '</span>' +
            '</div>' +
            '<button class="remove-btn" onclick="removeWatch(' + i + ')">Remove</button>' +
            '</div>';
    }

    totalText.textContent = "Rs " + total + (hasUnavailablePrice ? " (some prices unavailable)" : "");
}
showCartPage();

// 4. Watch remove karna
function removeWatch(index) {
    cart.splice(index, 1);
    localStorage.setItem("albertoCart", JSON.stringify(cart));
    updateCount();
    showCartPage();
}

// 5. Payment option show/hide karna
function togglePayment() {
    let cardRadio = document.getElementById("demo-card");
    let cardBox = document.getElementById("card-details-box");

    if (cardRadio.checked) {
        cardBox.style.display = "block";
    } else {
        cardBox.style.display = "none";
    }
}

// 6. Order place karna
function placeOrder() {
    let name = document.getElementById("cust-name").value;
    let phone = document.getElementById("cust-phone").value;
    let address = document.getElementById("cust-address").value;
    let msg = document.getElementById("order-msg");

    if (cart.length === 0) {
        msg.textContent = "Your cart is empty!";
        msg.style.color = "red";
        return;
    }

    if (name === "" || phone === "" || address === "") {
        msg.textContent = "Please fill Name, Phone and Address!";
        msg.style.color = "red";
        return;
    }

    let payment = document.querySelector("input[name='payment']:checked").value;

    if (payment === "Demo Card Payment") {
        let cardNum = document.getElementById("card-number").value;
        if (cardNum === "") {
            msg.textContent = "Please enter Demo Card Number!";
            msg.style.color = "red";
            return;
        }
    }

    msg.innerHTML = "Order Placed Successfully! Payment: <b>" + payment + "</b>";
    msg.style.color = "#C6A15B";

    cart = [];
    localStorage.setItem("albertoCart", JSON.stringify(cart));
    updateCount();
    showCartPage();
}