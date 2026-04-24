// Static vehicle data powers the GitHub Pages demo without PHP or MySQL.
const vehicles = [
  {
    id: 1,
    brand: "Toyota",
    model: "Axio",
    year: 2018,
    price: 1450000,
    stock: 3,
    powertrain: "Fuel",
    fuelType: "Petrol",
    cylinders: "4 Cylinders",
    engineCapacity: "1.5L",
    drivetrain: "FWD",
    seating: "5 Seater",
    doors: "4 Door",
    features: "Touch infotainment, reverse camera, climate control",
    image: "./assets/images/axio.jpg",
    alt: "Toyota Axio showroom view"
  },
  {
    id: 2,
    brand: "Mazda",
    model: "CX-5",
    year: 2019,
    price: 2850000,
    stock: 2,
    powertrain: "Fuel",
    fuelType: "Diesel",
    cylinders: "4 Cylinders",
    engineCapacity: "2.2L",
    drivetrain: "AWD",
    seating: "5 Seater",
    doors: "4 Door",
    features: "Leather trim, radar cruise, power tailgate",
    image: "./assets/images/cx5.avif",
    alt: "Mazda CX-5 showroom view"
  },
  {
    id: 3,
    brand: "Nissan",
    model: "Note",
    year: 2017,
    price: 980000,
    stock: 4,
    powertrain: "Hybrid",
    fuelType: "Petrol",
    cylinders: "3 Cylinders",
    engineCapacity: "1.2L",
    drivetrain: "FWD",
    seating: "5 Seater",
    doors: "4 Door",
    features: "Compact city package, eco drive mode, smart key",
    image: "./assets/images/note.avif",
    alt: "Nissan Note showroom view"
  },
  {
    id: 4,
    brand: "Subaru",
    model: "Forester",
    year: 2020,
    price: 3350000,
    stock: 1,
    powertrain: "Hybrid",
    fuelType: "Petrol",
    cylinders: "4 Cylinders",
    engineCapacity: "2.0L",
    drivetrain: "AWD",
    seating: "5 Seater",
    doors: "4 Door",
    features: "EyeSight assist, panoramic roof, terrain select",
    image: "./assets/images/forester.avif",
    alt: "Subaru Forester showroom view"
  }
];

// Cache key DOM nodes once so rerendering stays lightweight.
const catalogGrid = document.getElementById("catalog-grid");
const selectedImage = document.getElementById("selected-image");
const selectedName = document.getElementById("selected-name");
const selectedTitle = document.getElementById("selected-title");
const selectedSummary = document.getElementById("selected-summary");
const selectedPrice = document.getElementById("selected-price");
const selectedStock = document.getElementById("selected-stock");
const specGrid = document.getElementById("spec-grid");
const imageStrip = document.getElementById("image-strip");
const sameBrandRow = document.getElementById("same-brand-row");
const similarPriceRow = document.getElementById("similar-price-row");
const cheaperRow = document.getElementById("cheaper-row");
const stockCount = document.getElementById("stock-count");
const brandCount = document.getElementById("brand-count");
const jumpAlternatives = document.getElementById("jump-alternatives");

let activeVehicleId = vehicles[0].id;

function formatPrice(value) {
  return new Intl.NumberFormat("en-KE", {
    style: "currency",
    currency: "KES",
    maximumFractionDigits: 0
  }).format(value);
}

function createTag(text) {
  return `<span class="tag">${text}</span>`;
}

// Catalog cards act as the main vehicle selector for the demo.
function renderCatalog() {
  catalogGrid.innerHTML = vehicles.map((vehicle) => `
    <article class="catalog-card">
      <button type="button" data-select-vehicle="${vehicle.id}">
        <div class="catalog-image">
          <img src="${vehicle.image}" alt="${vehicle.alt}">
        </div>
        <div class="catalog-content">
          <div class="catalog-title-row">
            <h3 class="catalog-title">${vehicle.brand} ${vehicle.model}</h3>
            <p class="catalog-price">${formatPrice(vehicle.price)}</p>
          </div>
          <p class="catalog-meta">
            ${vehicle.year} • ${vehicle.powertrain}${vehicle.fuelType ? ` • ${vehicle.fuelType}` : ""}<br>
            ${vehicle.engineCapacity} • ${vehicle.drivetrain} • ${vehicle.seating}
          </p>
          <div class="tag-row">
            ${createTag(vehicle.doors)}
            ${createTag(`${vehicle.stock} in stock`)}
            ${createTag("View Specs")}
          </div>
        </div>
      </button>
    </article>
  `).join("");
}

function buildSpecItems(vehicle) {
  const items = [
    ["Brand", vehicle.brand],
    ["Model", vehicle.model],
    ["Year", String(vehicle.year)],
    ["Powertrain", vehicle.powertrain],
    ["Fuel Type", vehicle.fuelType],
    ["Cylinders", vehicle.cylinders],
    ["Engine Capacity", vehicle.engineCapacity],
    ["Drivetrain", vehicle.drivetrain],
    ["Seating", vehicle.seating],
    ["Doors", vehicle.doors]
  ];

  return items.map(([label, value]) => `
    <div class="spec-item">
      <dl>
        <dt>${label}</dt>
        <dd>${value}</dd>
      </dl>
    </div>
  `).join("");
}

// The image strip lets the user jump across vehicles from the detail panel.
function renderImageStrip() {
  imageStrip.innerHTML = vehicles.map((vehicle) => `
    <button
      class="image-button ${vehicle.id === activeVehicleId ? "is-active" : ""}"
      type="button"
      data-select-vehicle="${vehicle.id}"
      aria-pressed="${vehicle.id === activeVehicleId ? "true" : "false"}"
    >
      <span class="image-thumb">
        <img src="${vehicle.image}" alt="${vehicle.alt}">
      </span>
      <span>
        <strong>${vehicle.brand} ${vehicle.model}</strong>
        <span>${vehicle.year} • ${formatPrice(vehicle.price)}</span>
      </span>
    </button>
  `).join("");
}

function createRecommendationCard(vehicle) {
  return `
    <article class="recommend-card">
      <button type="button" data-select-vehicle="${vehicle.id}">
        <div class="recommend-image">
          <img src="${vehicle.image}" alt="${vehicle.alt}">
        </div>
        <div class="recommend-content">
          <div class="recommend-title-row">
            <h3 class="recommend-title">${vehicle.brand} ${vehicle.model}</h3>
            <p class="recommend-price">${formatPrice(vehicle.price)}</p>
          </div>
          <p class="recommend-meta">
            ${vehicle.year} • ${vehicle.powertrain}${vehicle.fuelType ? ` • ${vehicle.fuelType}` : ""}<br>
            ${vehicle.engineCapacity} • ${vehicle.drivetrain}
          </p>
          <div class="tag-row">
            ${createTag(vehicle.seating)}
            ${createTag("See This Car")}
          </div>
        </div>
      </button>
    </article>
  `;
}

function renderRecommendationRow(container, items, emptyText) {
  if (items.length === 0) {
    container.innerHTML = `<div class="empty-state">${emptyText}</div>`;
    return;
  }

  container.innerHTML = items.map(createRecommendationCard).join("");
}

// Recommendation logic mirrors the PHP app in a front-end-only way.
function renderRecommendations(currentVehicle) {
  const sameBrand = vehicles.filter((vehicle) =>
    vehicle.id !== currentVehicle.id && vehicle.brand === currentVehicle.brand
  );

  const similarPrice = vehicles.filter((vehicle) =>
    vehicle.id !== currentVehicle.id &&
    Math.abs(vehicle.price - currentVehicle.price) <= 700000
  );

  const cheaper = vehicles.filter((vehicle) =>
    vehicle.id !== currentVehicle.id && vehicle.price < currentVehicle.price
  );

  renderRecommendationRow(
    sameBrandRow,
    sameBrand,
    "No extra vehicles from this brand are in the current sample stock."
  );
  renderRecommendationRow(
    similarPriceRow,
    similarPrice,
    "No other cars are sitting in this price band right now."
  );
  renderRecommendationRow(
    cheaperRow,
    cheaper,
    "There are no cheaper alternatives than this vehicle in the current sample."
  );
}

function renderSelectedVehicle() {
  const vehicle = vehicles.find((item) => item.id === activeVehicleId) || vehicles[0];

  selectedImage.src = vehicle.image;
  selectedImage.alt = vehicle.alt;
  selectedName.textContent = `${vehicle.brand} ${vehicle.model}`;
  selectedTitle.textContent = `${vehicle.brand} ${vehicle.model} • ${vehicle.year}`;
  selectedSummary.textContent = vehicle.features;
  selectedPrice.textContent = formatPrice(vehicle.price);
  selectedStock.textContent = `${vehicle.stock} remaining`;
  specGrid.innerHTML = buildSpecItems(vehicle);

  renderImageStrip();
  renderRecommendations(vehicle);
}

function updateSummary() {
  const totalBrands = new Set(vehicles.map((vehicle) => vehicle.brand)).size;
  stockCount.textContent = `${vehicles.length} Cars`;
  brandCount.textContent = String(totalBrands);
}

// Event delegation keeps interactions simple for both desktop and mobile cards.
document.addEventListener("click", (event) => {
  const button = event.target.closest("[data-select-vehicle]");
  if (button) {
    const nextId = Number(button.getAttribute("data-select-vehicle"));
    if (Number.isFinite(nextId)) {
      activeVehicleId = nextId;
      renderSelectedVehicle();
      document.getElementById("viewer").scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }
});

jumpAlternatives.addEventListener("click", () => {
  document.getElementById("alternatives").scrollIntoView({ behavior: "smooth", block: "start" });
});

renderCatalog();
renderSelectedVehicle();
updateSummary();
