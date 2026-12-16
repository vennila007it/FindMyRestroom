
// FIND MY RESTROOM - JAVASCRIPT

// Sample restroom locations in Chennai
const restrooms = [
    {
        name: "T Nagar Public Restroom",
        area: "T Nagar, Chennai",
        lat: 13.0418,
        lng: 80.2341,
        water: true,
        accessible: true,
        open: true
    },
    {
        name: "Marina Beach Restroom",
        area: "Marina Beach, Chennai",
        lat: 13.0500,
        lng: 80.2824,
        water: true,
        accessible: false,
        open: true
    },
    {
        name: "Egmore Public Restroom",
        area: "Egmore, Chennai",
        lat: 13.0732,
        lng: 80.2609,
        water: false,
        accessible: true,
        open: true
    },
    {
        name: "Guindy Public Restroom",
        area: "Guindy, Chennai",
        lat: 13.0067,
        lng: 80.2206,
        water: true,
        accessible: false,
        open: false
    },
    {
        name: "Adyar Public Restroom",
        area: "Adyar, Chennai",
        lat: 13.0012,
        lng: 80.2565,
        water: true,
        accessible: true,
        open: true
    }
];

// Initialize map
const map = L.map("map").setView([13.0827, 80.2707], 12);

L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
    attribution: "&copy; OpenStreetMap contributors"
}).addTo(map);

// Map markers
const markers = [];

restrooms.forEach(place => {
    const marker = L.marker([place.lat, place.lng])
        .addTo(map)
        .bindPopup(`<b>${place.name}</b><br>${place.area}`);

    markers.push({ marker, place });
});

// HTML elements
const restroomList = document.getElementById("restroomList");
const resultCount = document.getElementById("resultCount");
const searchInput = document.getElementById("searchInput");
const statusMessage = document.getElementById("statusMessage");

// Display restroom cards
function displayRestrooms(data) {

    restroomList.innerHTML = "";

    resultCount.textContent = data.length + " Places";

    if (data.length === 0) {
        restroomList.innerHTML =
            "<p>No demo locations found. Try another area.</p>";
        return;
    }

    data.forEach(place => {

        const card = document.createElement("div");
        card.className = "restroom-card";

        card.innerHTML = `
            <h3>🚻 ${place.name}</h3>
            <p>📍 ${place.area}</p>
            <p>💧 Water: ${place.water ? "Available (sample)" : "Not listed"}</p>
            <p>♿ Accessible: ${place.accessible ? "Yes (sample)" : "Not listed"}</p>
            <p>🕒 Status: ${place.open ? "Demo: Open" : "Demo: Closed"}</p>
            <button type="button">View on Map</button>
        `;

        card.querySelector("button").addEventListener("click", () => {
            map.setView([place.lat, place.lng], 16);
            const found = markers.find(item => item.place === place);
            if (found) found.marker.openPopup();
        });

        restroomList.appendChild(card);
    });
}

// Initial display
displayRestrooms(restrooms);

// Search function
document.getElementById("searchBtn").addEventListener("click", () => {

    const searchValue = searchInput.value.toLowerCase().trim();

    if (!searchValue) {
        displayRestrooms(restrooms);
        map.setView([13.0827, 80.2707], 12);
        statusMessage.textContent = "Showing all demo locations.";
        return;
    }

    const filtered = restrooms.filter(place =>
        place.name.toLowerCase().includes(searchValue) ||
        place.area.toLowerCase().includes(searchValue)
    );

    displayRestrooms(filtered);

    if (filtered.length > 0) {
        map.setView(
            [filtered[0].lat, filtered[0].lng],
            14
        );
        statusMessage.textContent = "Demo locations found!";
    } else {
        statusMessage.textContent =
            "No matching demo locations found.";
    }
});

// Search on Enter key
searchInput.addEventListener("keydown", event => {
    if (event.key === "Enter") {
        document.getElementById("searchBtn").click();
    }
});

// Filter buttons
document.querySelectorAll(".filter-btn").forEach(button => {

    button.addEventListener("click", () => {

        document.querySelectorAll(".filter-btn")
            .forEach(btn => btn.classList.remove("active"));

        button.classList.add("active");

        const filter = button.dataset.filter;

        let filtered = restrooms;

        if (filter === "water") {
            filtered = restrooms.filter(place => place.water);
        }

        if (filter === "accessible") {
            filtered = restrooms.filter(place => place.accessible);
        }

        if (filter === "open") {
            filtered = restrooms.filter(place => place.open);
        }

        displayRestrooms(filtered);
    });
});

// Current location
document.getElementById("locationBtn")
    .addEventListener("click", () => {

        if (!navigator.geolocation) {
            statusMessage.textContent =
                "Location is not supported by this browser.";
            return;
        }

        statusMessage.textContent = "Finding your location...";

        navigator.geolocation.getCurrentPosition(
            position => {

                const lat = position.coords.latitude;
                const lng = position.coords.longitude;

                map.setView([lat, lng], 15);

                L.marker([lat, lng])
                    .addTo(map)
                    .bindPopup("Your current location")
                    .openPopup();

                statusMessage.textContent =
                    "Your location found successfully!";
            },

            () => {
                statusMessage.textContent =
                    "Unable to access location. Allow browser location permission and try again.";
            }
        );
    });
