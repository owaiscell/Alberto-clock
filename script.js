// 1. Visitor Counter
let visitors = 120;
visitors++;
document.getElementById("visitor-count").textContent = visitors;

// 2. Watch Search (With Empty Heading Hide)
let searchInput = document.getElementById("watch-search");
let watchContainers = document.querySelectorAll(".watch-container-2");

searchInput.addEventListener("input", function () {
    let searchValue = searchInput.value.toLowerCase();
    let totalFound = 0;

    watchContainers.forEach(function (container) {
        let cards = container.querySelectorAll(".watch-card");
        let sectionFound = 0;

        cards.forEach(function (card) {
            let watchName = card.querySelector("h2").textContent.toLowerCase();

            if (watchName.includes(searchValue)) {
                card.style.display = "flex";
                sectionFound++;
                totalFound++;
            } else {
                card.style.display = "none";
            }
        });

        
        let heading = container.previousElementSibling;

        if (sectionFound === 0) {
            heading.style.display = "none";
            container.style.display = "none";
        } else {
            heading.style.display = "block";
            container.style.display = "grid";
        }
    });

    // Agar pooray page par koi watch na mile
    let noWatchMsg = document.getElementById("no-watch");
    if (noWatchMsg) {
        if (totalFound === 0) {
            noWatchMsg.style.display = "block";
        } else {
            noWatchMsg.style.display = "none";
        }
    }
});

// 4. Watch Details Popup
function openDetails(name, price, info) {
    document.getElementById("popup-title").textContent = name;
    document.getElementById("popup-price").textContent = price;
    document.getElementById("popup-desc").textContent = info;
    document.getElementById("details-popup").style.display = "flex";
}

function closeDetails() {
    document.getElementById("details-popup").style.display = "none";
}

// 5. Price List Popup
function openPriceList() {
    document.getElementById("pricelist-popup").style.display = "flex";
}

function closePriceList() {
    document.getElementById("pricelist-popup").style.display = "none";
}

// 6. Live Date, Time & Geolocation Ticker
let userLocation = "Karachi, Pakistan";

if (navigator.geolocation) {
    navigator.geolocation.getCurrentPosition(function (position) {
        let lat = position.coords.latitude.toFixed(2);
        let lon = position.coords.longitude.toFixed(2);
        userLocation = "Location: " + lat + ", " + lon;
    });
}

function updateTicker() {
    let now = new Date();
    let date = now.toDateString();
    let time = now.toLocaleTimeString();

    document.getElementById("live-ticker").textContent =
        "Date: " + date + "  |  Time: " + time + "  |  " + userLocation;
}

updateTicker();
setInterval(updateTicker, 1000);

// 7. Contact Form
function sendMessage() {
    let form = document.querySelector(".contact-form form");
    let name = form.querySelector("input[type='text']");
    let email = form.querySelector("input[type='email']");
    let subject = form.querySelectorAll("input[type='text']")[1];
    let message = form.querySelector("textarea");
    let output = document.getElementById("message");

    if (
        name.value.trim() === "" ||
        email.value.trim() === "" ||
        subject.value.trim() === "" ||
        message.value.trim() === ""
    ) {
        output.textContent = "Please fill all fields!";
        output.style.color = "red";
    } else {
        output.textContent = "Thank you! Your message has been received.";
        output.style.color = "#C6A15B";
        form.reset();
    }
}