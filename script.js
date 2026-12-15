// ==========================================
// GSTAR ACCOMMODATION FINDER
// Frontend JavaScript
// ==========================================

// Sample property listings
const properties = [
    {
        id: 1,
        name: "Modern Apartment in Nairobi",
        location: "Westlands, Nairobi",
        price: 3500,
        type: "Apartment",
        bedrooms: 2,
        image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c",
        description: "A beautiful modern apartment located in Westlands, Nairobi.",
        phone: "254712345678"
    },
    {
        id: 2,
        name: "Luxury Villa in Mombasa",
        location: "Nyali, Mombasa",
        price: 8500,
        type: "Villa",
        bedrooms: 4,
        image: "https://images.unsplash.com/photo-1613490493576-7fde63acd811",
        description: "A spacious luxury villa perfect for families and holiday stays.",
        phone: "254712345679"
    },
    {
        id: 3,
        name: "Affordable Bedsitter",
        location: "Kisumu, Kenya",
        price: 1200,
        type: "Bedsitter",
        bedrooms: 1,
        image: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267",
        description: "An affordable and comfortable bedsitter.",
        phone: "254712345680"
    },
    {
        id: 4,
        name: "Executive Furnished Apartment",
        location: "Kilimani, Nairobi",
        price: 5000,
        type: "Apartment",
        bedrooms: 3,
        image: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0",
        description: "Fully furnished executive apartment with modern facilities.",
        phone: "254712345681"
    },
    {
        id: 5,
        name: "Cozy Cottage",
        location: "Nakuru, Kenya",
        price: 2500,
        type: "Cottage",
        bedrooms: 2,
        image: "https://images.unsplash.com/photo-1449158743715-0a90ebb6d2d8",
        description: "A cozy cottage suitable for short stays and vacations.",
        phone: "254712345682"
    },
    {
        id: 6,
        name: "Beachfront Holiday House",
        location: "Diani, Kenya",
        price: 10000,
        type: "Holiday Home",
        bedrooms: 4,
        image: "https://images.unsplash.com/photo-1499793983690-e29da59ef1c2",
        description: "Enjoy a peaceful holiday in this beautiful beachfront house.",
        phone: "254712345683"
    }
];

// Select HTML elements
const propertyContainer = document.getElementById("property-list");
const searchForm = document.getElementById("search-form");
const locationInput = document.getElementById("location");
const propertyTypeInput = document.getElementById("property-type");
const maxPriceInput = document.getElementById("max-price");

// ==========================================
// DISPLAY PROPERTIES
// ==========================================

function displayProperties(propertyArray) {
    if (!propertyContainer) return;

    propertyContainer.innerHTML = "";

    if (propertyArray.length === 0) {
        propertyContainer.innerHTML = `
            <div class="no-properties">
                <h3>No properties found</h3>
                <p>Try changing your search filters.</p>
            </div>
        `;
        return;
    }

    propertyArray.forEach(property => {
        const propertyCard = document.createElement("div");

        propertyCard.className = "property-card";

        propertyCard.innerHTML = `
            <img
                src="${property.image}"
                alt="${property.name}"
                class="property-image"
                onerror="this.src='https://placehold.co/600x400?text=Gstar+Property'"
            >

            <div class="property-info">
                <h3>${property.name}</h3>

                <p class="property-location">
                    📍 ${property.location}
                </p>

                <p class="property-type">
                    ${property.type} • ${property.bedrooms} bedroom(s)
                </p>

                <h4 class="property-price">
                    KSh ${property.price.toLocaleString()} / night
                </h4>

                <button
                    class="view-property-btn"
                    onclick="viewProperty(${property.id})"
                >
                    View Details
                </button>
            </div>
        `;

        propertyContainer.appendChild(propertyCard);
    });
}

// ==========================================
// SEARCH PROPERTIES
// ==========================================

function searchProperties() {
    const location = locationInput
        ? locationInput.value.toLowerCase().trim()
        : "";

    const propertyType = propertyTypeInput
        ? propertyTypeInput.value
        : "";

    const maxPrice = maxPriceInput
        ? Number(maxPriceInput.value)
        : 0;

    const filteredProperties = properties.filter(property => {
        const matchesLocation =
            property.location.toLowerCase().includes(location);

        const matchesType =
            propertyType === "" || property.type === propertyType;

        const matchesPrice =
            maxPrice === 0 || property.price <= maxPrice;

        return matchesLocation && matchesType && matchesPrice;
    });

    displayProperties(filteredProperties);
}

// ==========================================
// SEARCH FORM EVENT
// ==========================================

if (searchForm) {
    searchForm.addEventListener("submit", function(event) {
        event.preventDefault();
        searchProperties();
    });
}

// ==========================================
// VIEW PROPERTY DETAILS
// ==========================================

function viewProperty(propertyId) {
    const property = properties.find(item => item.id === propertyId);

    if (!property) return;

    const modal = document.getElementById("property-modal");
    const modalContent = document.getElementById("modal-content");

    if (!modal || !modalContent) {
        alert(
            property.name + "\n\n" +
            property.location + "\n\n" +
            property.description + "\n\n" +
            "Price: KSh " + property.price.toLocaleString() + " per night"
        );

        return;
    }

    modalContent.innerHTML = `
        <img
            src="${property.image}"
            alt="${property.name}"
            class="modal-property-image"
        >

        <h2>${property.name}</h2>

        <p>📍 ${property.location}</p>

        <p>🏠 ${property.type}</p>

        <p>🛏 ${property.bedrooms} bedroom(s)</p>

        <h3>KSh ${property.price.toLocaleString()} / night</h3>

        <p>${property.description}</p>

        <a
            href="https://wa.me/${property.phone}?text=${encodeURIComponent(
                "Hello, I found your property on Gstar Accommodation Finder. I would like to make an inquiry about " + property.name
            )}"
            target="_blank"
            rel="noopener noreferrer"
            class="whatsapp-button"
        >
            Contact Owner on WhatsApp
        </a>
    `;

    modal.style.display = "flex";
}

// ==========================================
// CLOSE PROPERTY MODAL
// ==========================================

const closeModalButton = document.getElementById("close-modal");
const propertyModal = document.getElementById("property-modal");

if (closeModalButton && propertyModal) {
    closeModalButton.addEventListener("click", function() {
        propertyModal.style.display = "none";
    });
}

if (propertyModal) {
    propertyModal.addEventListener("click", function(event) {
        if (event.target === propertyModal) {
            propertyModal.style.display = "none";
        }
    });
}

// ==========================================
// PROPERTY SUBMISSION FORM
// ==========================================

const propertyForm = document.getElementById("property-form");

if (propertyForm) {
    propertyForm.addEventListener("submit", function(event) {
        event.preventDefault();

        const propertyName = document.getElementById("property-name").value;
        const propertyLocation = document.getElementById("property-location").value;
        const propertyPrice = Number(document.getElementById("property-price").value);
        const propertyType = document.getElementById("property-type-submit").value;
        const propertyBedrooms = Number(document.getElementById("property-bedrooms").value);
        const propertyDescription = document.getElementById("property-description").value;
        const propertyPhone = document.getElementById("property-phone").value;
        const propertyImage = document.getElementById("property-image").value;

        const newProperty = {
            id: Date.now(),
            name: propertyName,
            location: propertyLocation,
            price: propertyPrice,
            type: propertyType,
            bedrooms: propertyBedrooms,
            description: propertyDescription,
            phone: propertyPhone,
            image: propertyImage || "https://placehold.co/600x400?text=Gstar+Property"
        };

        properties.push(newProperty);

        displayProperties(properties);

        propertyForm.reset();

        alert(
            "Your property has been added to the demo listings!\n\n" +
            "Note: This is a frontend prototype. The listing will disappear when the page is refreshed."
        );
    });
}

// ==========================================
// INITIALIZE WEBSITE
// ==========================================

document.addEventListener("DOMContentLoaded", function() {
    displayProperties(properties);
});

// Display properties immediately if the DOM is already loaded
displayProperties(properties);
