
// ============================================
// JCD CONTACT PAGE - LEAFLET MAP
// Displays locations from caampus-map.json
// ============================================


// 1. CREATE THE MAP
const map = L.map("map").setView([8.360, 124.868], 16);


// 2. CREATE THE OPENSTREETMAP LAYER
const openStreetMap = L.tileLayer(
    "https://tile.openstreetmap.org/{z}/{x}/{y}.png",
    {
        maxZoom: 19,
        attribution: '&copy; OpenStreetMap contributors'
    }
);


// 3. CREATE THE SATELLITE LAYER
const satellite = L.tileLayer(
    "https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}",
    {
        attribution: "Tiles &copy; Esri and its contributors"
    }
);


// Display satellite view by default.
satellite.addTo(map);


// 4. LOAD THE LOCATION DATA
// The path starts from pages/contact.html.
// ../ means go back to the main project folder.

fetch("../data/caampus-map.json")

    .then(function(response) {

        // Check if the JSON file exists.
        if (!response.ok) {
            throw new Error(
                "Could not find caampus-map.json. Check the data folder and filename."
            );
        }

        return response.json();
    })

    .then(function(data) {

        // Store all marker coordinates.
        const markerPositions = [];

        // Get the location list from the HTML.
        const locationList = document.getElementById("location-list");


        // 5. CREATE MARKERS FOR EACH LOCATION
        data.forEach(function(pin) {

            // Create a marker using the latitude and longitude.
            const marker = L.marker([pin.lat, pin.lng]).addTo(map);


            // Create the popup content.
            const popup = document.createElement("div");

            const title = document.createElement("strong");
            title.textContent = pin.title;

            const name = document.createElement("p");
            name.textContent = pin.name;

            popup.appendChild(title);
            popup.appendChild(name);


            // Add an image only if one is provided in the JSON.
            if (pin.img) {

                const image = document.createElement("img");

                image.src = pin.img;
                image.alt = pin.title;
                image.className = "popup-image";

                popup.appendChild(image);
            }

            // Attach the popup to the marker.
            marker.bindPopup(popup);


            // Save marker coordinates.
            markerPositions.push([pin.lat, pin.lng]);


            // 6. CREATE THE LOCATION LIST ITEM
            const item = document.createElement("div");

            item.className = "location";
            item.textContent = pin.title;


            // 7. MAKE THE LOCATION ITEM CLICKABLE
            item.addEventListener("click", function() {

                // Remove the active style from other locations.
                document.querySelectorAll(".location").forEach(function(location) {
                    location.classList.remove("active");
                });

                // Highlight the selected location.
                item.classList.add("active");

                // Move the map to the selected location.
                map.flyTo([pin.lat, pin.lng], 18);

                // Open the marker popup.
                marker.openPopup();
            });


            // Add the item to the location list.
            locationList.appendChild(item);

        });


        // 8. ADD MAP LAYER CONTROL
        const baseMaps = {
            "OpenStreetMap": openStreetMap,
            "Satellite": satellite
        };

        L.control.layers(baseMaps).addTo(map);


        // 9. SHOW ALL MARKERS
        if (markerPositions.length > 0) {

            const markerBounds = L.latLngBounds(markerPositions);

            map.fitBounds(markerBounds, {
                padding: [30, 30],
                maxZoom: 16
            });
        }


        // Refresh the map display after loading.
        setTimeout(function() {
            map.invalidateSize();
        }, 300);

    })

    .catch(function(error) {

        // Show the error in the browser console.
        console.error("Leaflet loading error:", error);

        // Show an error message on the page.
        document.getElementById("location-list").textContent =
            "Unable to load locations. Check your JSON file and folder path.";
    });
