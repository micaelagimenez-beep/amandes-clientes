const SUPABASE_URL = "https://pchpyzlignaidvlcvvpk.supabase.co";
const SUPABASE_PUBLISHABLE_KEY = "sb_publishable_41CWzPnVzhmP9_e_1VvAyg_t6cckxoy";
const sbClient = window.supabase.createClient(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY);

/* REEMPLAZÁ ESTE NÚMERO POR EL WHATSAPP DE TU AMIGA (con 549 + código de área sin 0 + número sin 15) */
const AMANDES_WHATSAPP_NUMBER = "2213606564";
const AMANDES_ALIAS = "AMANDES.PASTELERIA";

function formatARS(num) {
  return "$" + Math.round(Number(num) || 0).toLocaleString("es-AR");
}

function buildWhatsAppUrl(messageText) {
  const cleanPhone = String(AMANDES_WHATSAPP_NUMBER).replace(/\D/g, "");
  return `https://wa.me/${cleanPhone}?text=${encodeURIComponent(messageText)}`;
}

const TORTA_FILLINGS = [
  "Dulce de leche",
  "Ganache de chocolate blanco",
  "Ganache de chocolate negro",
  "Crema Bariloche",
  "Crema Bon o Bon",
  "Dulce de leche con chips",
  "Dulce de leche con almendras",
  "Dulce de leche con nueces",
  "Dulce de leche con merenguitos secos",
  "Dulce de leche con Oreos",
  "Dulce de leche con Rocklets",
  "Dulce de leche con brownie"
];

const SHOTS_FLAVORS = [
  "Chocotorta",
  "Oreo",
  "Lemon Pie",
  "Bon o Bon",
  "Crema Bariloche",
  "Frutos Rojos"
];

const CATALOG_PRODUCTS = [
  /* ===== 1. TORTAS ===== */
  {
    id: "torta_bizcochuelo_vainilla",
    category: "tortas",
    name: "Torta Bizcochuelo de Vainilla",
    basePrice: 63000,
    badge: "14 a 60 porciones · 2 o 3 rellenos",
    description: "Bizcochuelo esponjoso de vainilla húmedo con rellenos artesanales a elección y presentación en bandeja de madera y caja.",
    configType: "torta_bizcochuelo",
    adminIds: { "16": "torta_vai_16", "20": "torta_vai_20", "24": "torta_vai_24" }
  },
  {
    id: "torta_bizcochuelo_chocolate",
    category: "tortas",
    name: "Torta Bizcochuelo de Chocolate",
    basePrice: 63000,
    badge: "14 a 60 porciones · 2 o 3 rellenos",
    description: "Bizcochuelo intenso de cacao alpino con rellenos a elección, presentado en bandeja de madera y caja.",
    configType: "torta_bizcochuelo",
    adminIds: { "16": "torta_choco_16", "20": "torta_choco_20", "24": "torta_choco_24" }
  },
  {
    id: "torta_hamburgues",
    category: "tortas",
    name: "Torta Budín Hamburgués (Sin relleno)",
    basePrice: 68000,
    badge: "20 a 60 porciones · Con oporto, nuez y chocolate",
    description: "Clásico budín hamburgués húmedo con oporto, nueces partidas y chocolate semiamargo. Sin relleno, en bandeja de madera y caja.",
    configType: "torta_hamburgues",
    adminIds: { "16": "torta_hamburg_16", "20": "torta_hamburg_20", "24": "torta_hamburg_24" }
  },
  {
    id: "rogel",
    category: "tortas",
    name: "Torta Rogel",
    basePrice: 55000,
    badge: "Capas crocantes + Dulce de leche + Merengue",
    description: "Capas finas de masa crocante intercaladas con abundante dulce de leche y coronadas con merengue italiano.",
    configType: "simple",
    adminProductId: "rogel"
  },

  /* ===== 2. TARTAS ===== */
  {
    id: "pastaflora",
    category: "tartas",
    name: "Pastaflora Artesanal",
    basePrice: 30000,
    badge: "500g de dulce · En caja de tarta",
    description: "Masa tierna con toque de limón y vainilla, rellena con 500g de dulce de membrillo o batata a elección.",
    configType: "select_single",
    optionLabel: "Elegí el dulce:",
    options: ["Membrillo", "Batata"],
    adminProductId: "pastaflora"
  },
  {
    id: "cheesecake",
    category: "tartas",
    name: "Cheesecake con Frutos Rojos",
    basePrice: 58000,
    badge: "Base Lincoln + Queso crema + Salsa frutos rojos",
    description: "Base crocante de galletitas Lincoln con manteca, crema horneada suave de queso crema y cobertura de salsa de frutos rojos.",
    configType: "simple",
    adminProductId: "cheesecake"
  },
  {
    id: "brownie",
    category: "tartas",
    name: "Tarta Brownie",
    basePrice: 35000,
    badge: "Chocolate semiamargo + DDL + Merengue",
    description: "Base húmeda de brownie con chocolate semiamargo, dulce de leche y merengue italiano.",
    configType: "select_single",
    optionLabel: "Agregado arriba (opcional):",
    options: ["Clásico (DDL + Merengue)", "Con Rocklets (100g)", "Con Nueces (100g)", "Con Almendras (100g)"],
    adminProductId: "brownie"
  },
  {
    id: "tarta_lemon_pie",
    category: "tartas",
    name: "Tarta Lemon Pie",
    basePrice: 35000,
    badge: "Masa sablée + Crema de limón + Merengue",
    description: "Masa sablée de vainilla, crema cítrica de limón natural y merengue italiano.",
    configType: "simple",
    adminProductId: "tarta_lemon_pie"
  },
  {
    id: "tarta_tofi",
    category: "tartas",
    name: "Tarta Tofi",
    basePrice: 29000,
    badge: "Masa sablée + DDL + Ganache semiamargo",
    description: "Base sablée crocante rellena de dulce de leche y cubierta con ganache de chocolate semiamargo.",
    configType: "simple",
    adminProductId: "tarta_tofi"
  },
  {
    id: "tarta_frutilla",
    category: "tartas",
    name: "Tarta de Frutilla",
    basePrice: 29000,
    badge: "Masa sablée + DDL + Crema + Frutillas frescas",
    description: "Masa sablée de vainilla con dulce de leche, crema chantilly y frutillas frescas.",
    configType: "simple",
    adminProductId: "tarta_frutilla"
  },
  {
    id: "tarta_coco",
    category: "tartas",
    name: "Tarta de Coco",
    basePrice: 29000,
    badge: "Dulce de leche + Cubierta húmeda de coco",
    description: "Masa tierna con toque cítrico, relleno de dulce de leche y cubierta horneada de coco rallado y crema.",
    configType: "simple",
    adminProductId: "tarta_coco"
  },
  {
    id: "tarta_durazno",
    category: "tartas",
    name: "Tarta de Durazno",
    basePrice: 29000,
    badge: "Masa sablée + DDL + Crema + Duraznos",
    description: "Masa sablée con dulce de leche, crema suave y gajos de durazno en almíbar.",
    configType: "simple",
    adminProductId: "tarta_durazno"
  },
  {
    id: "tarta_mix_frutal",
    category: "tartas",
    name: "Tarta Mix Frutal",
    basePrice: 29000,
    badge: "Masa sablée + DDL + Crema + Frutas de estación",
    description: "Masa sablée de vainilla, dulce de leche, crema y selección de frutas frescas.",
    configType: "simple",
    adminProductId: "tarta_mix_frutal"
  },
  {
    id: "tarta_merengada",
    category: "tartas",
    name: "Tarta Merengada",
    basePrice: 29000,
    badge: "Masa sablée + 200g DDL + Merengue italiano",
    description: "Base sablée crocante con abundante dulce de leche y copos de merengue italiano.",
    configType: "simple",
    adminProductId: "tarta_merengada"
  },
  {
    id: "tarta_oreo",
    category: "tartas",
    name: "Tarta Oreo",
    basePrice: 35000,
    badge: "Masa sablée + DDL + Crema + Galletitas Oreo",
    description: "Masa sablée con dulce de leche, crema y galletitas Oreo trituradas y enteras.",
    configType: "simple",
    adminProductId: "tarta_oreo"
  },
  {
    id: "tarta_chocotorta",
    category: "tartas",
    name: "Tarta Chocotorta",
    basePrice: 35000,
    badge: "Masa sablée + Queso crema + DDL + Chocolinas",
    description: "Base sablée con relleno cremoso de queso crema, dulce de leche y galletitas Chocolinas.",
    configType: "simple",
    adminProductId: "tarta_chocotorta"
  },
  {
    id: "tarta_bonobon",
    category: "tartas",
    name: "Tarta Bon o Bon",
    basePrice: 35000,
    badge: "Masa sablée + DDL + Pasta Bon o Bon + Ganache",
    description: "Masa sablée con dulce de leche, pasta Bon o Bon, ganache de chocolate y bombón Bon o Bon.",
    configType: "simple",
    adminProductId: "tarta_bonobon"
  },
  {
    id: "tarta_banofi",
    category: "tartas",
    name: "Tarta Banofi",
    basePrice: 35000,
    badge: "Sablée chocolate + DDL + Banana + Chips + Crema",
    description: "Masa sablée de cacao con dulce de leche, banana fresca, chips de chocolate y crema.",
    configType: "simple",
    adminProductId: "tarta_banofi"
  },
  {
    id: "tarta_cata",
    category: "tartas",
    name: "Tarta Cata",
    basePrice: 35000,
    badge: "Sablée chocolate + DDL + Sal marina + Chocotorta + Ganache",
    description: "Masa sablée de cacao con dulce de leche, toque de sal marina, crema chocotorta y ganache semiamargo.",
    configType: "simple",
    adminProductId: "tarta_cata"
  },
  {
    id: "tarta_franui",
    category: "tartas",
    name: "Tarta Franui",
    basePrice: 35000,
    badge: "Sablée vainilla + DDL + Ganache blanco y negro + Franui",
    description: "Masa sablée de vainilla, dulce de leche, doble ganache de chocolate blanco y negro y frambuesas bañadas Franui.",
    configType: "simple",
    adminProductId: "tarta_franui"
  },

  /* ===== 3. BUDINES ===== */
  {
    id: "b_limon",
    category: "budines",
    name: "Budín de Limón",
    basePrice: 24000,
    badge: "Húmedo con crema + Glaseado de limón",
    description: "Budín artesanal elaborado con crema de leche y manteca, ralladura natural de limón y glaseado cítrico.",
    configType: "simple",
    adminProductId: "b_limon"
  },
  {
    id: "b_naranja",
    category: "budines",
    name: "Budín de Naranja",
    basePrice: 24000,
    badge: "Húmedo con crema + Glaseado de naranja",
    description: "Budín húmedo con ralladura fresca de naranja y glaseado de azúcar impalpable.",
    configType: "simple",
    adminProductId: "b_naranja"
  },
  {
    id: "b_vai_chips",
    category: "budines",
    name: "Budín con Chips de Chocolate",
    basePrice: 24000,
    badge: "200g de chips de chocolate",
    description: "Budín esponjoso de vainilla cargado con 200g de chips de chocolate semiamargo.",
    configType: "simple",
    adminProductId: "b_vai_chips"
  },
  {
    id: "b_marmola",
    category: "budines",
    name: "Budín Marmolado",
    basePrice: 24000,
    badge: "Vainilla y cacao alpino + Baño de chocolate",
    description: "Combinación clásica de masa de vainilla y cacao alpino con cobertura de baño de chocolate.",
    configType: "simple",
    adminProductId: "b_marmola"
  },
  {
    id: "b_coco",
    category: "budines",
    name: "Budín de Coco",
    basePrice: 24000,
    badge: "Dulce de leche + Baño de chocolate + Coco",
    description: "Budín húmedo coronado con dulce de leche, baño de chocolate y lluvia de coco rallado.",
    configType: "simple",
    adminProductId: "b_coco"
  },
  {
    id: "b_choco",
    category: "budines",
    name: "Budín de Chocolate",
    basePrice: 26000,
    badge: "Cacao alpino + Baño de chocolate",
    description: "Budín intenso de cacao alpino cubierto con baño de chocolate semiamargo.",
    configType: "simple",
    adminProductId: "b_choco"
  },
  {
    id: "b_oreo",
    category: "budines",
    name: "Budín Oreo",
    basePrice: 26000,
    badge: "Galletitas Oreo + Baño de chocolate",
    description: "Budín artesanal con trozos de galletitas Oreo y cobertura de baño de chocolate.",
    configType: "simple",
    adminProductId: "b_oreo"
  },
  {
    id: "b_manzana",
    category: "budines",
    name: "Budín de Manzana",
    basePrice: 24000,
    badge: "Con manzanas frescas horneadas",
    description: "Budín húmedo de crema y manteca con trozos de manzana fresca.",
    configType: "simple",
    adminProductId: "b_manzana"
  },
  {
    id: "b_hamburg",
    category: "budines",
    name: "Budín Hamburgués",
    basePrice: 26000,
    badge: "Oporto + Nuez + Chocolate semiamargo",
    description: "Budín tradicional con oporto, nueces partidas y trozos de chocolate semiamargo.",
    configType: "simple",
    adminProductId: "b_hamburg"
  },

  /* ===== 4. CANDY BAR ===== */
  {
    id: "cajita_trufas_15",
    category: "candybar",
    name: "Cajita de Trufas x15 unidades",
    basePrice: 9000,
    badge: "15 trufas artesanales",
    description: "Trufas suaves de bizcochuelo y dulce de leche rebozadas, presentadas en cajita x15 unidades.",
    configType: "simple",
    adminProductId: "cajita_trufas_15"
  },
  {
    id: "paleta_trufa",
    category: "candybar",
    name: "Paleta Trufa (Por unidad)",
    basePrice: 2000,
    badge: "Ideal mesa dulce / Candy Bar",
    description: "Paleta de bizcochuelo y dulce de leche bañada en chocolate.",
    configType: "simple",
    adminProductId: "paleta_trufa"
  },
  {
    id: "popcake",
    category: "candybar",
    name: "Popcake (Por unidad)",
    basePrice: 1500,
    badge: "Ideal mesa dulce / Candy Bar",
    description: "Esfera de bizcochuelo húmedo y dulce de leche bañada en chocolate en palito.",
    configType: "simple",
    adminProductId: "popcake"
  },
  {
    id: "oreos_banadas",
    category: "candybar",
    name: "Oreos Bañadas (Por unidad)",
    basePrice: 2000,
    badge: "Galletita Oreo bañada en chocolate",
    description: "Galletita Oreo entera sumergida en baño de chocolate.",
    configType: "simple",
    adminProductId: "oreos_banadas"
  },

  /* ===== 5. BOCADITOS ===== */
  {
    id: "bocaditos_24",
    category: "bocaditos",
    name: "Bocaditos Dulces x24 unidades",
    basePrice: 30000,
    badge: "24 unidades · Masa sablée + Relleno a elección",
    description: "Bandeja de 24 bocaditos individuales sobre masa sablée con el sabor que elijas.",
    configType: "select_single",
    optionLabel: "Elegí el sabor:",
    options: ["Lemon Pie", "Oreo", "Chocotorta", "Bon o Bon", "Banatofi", "Cata", "Franui", "Coco", "Tofi", "Frutal"],
    adminProductId: "bocaditos_24"
  },
  {
    id: "bocadito_brownie",
    category: "bocaditos",
    name: "Bocaditos Brownie x24 unidades",
    basePrice: 30000,
    badge: "24 bocaditos · Brownie + DDL + Merengue",
    description: "24 cuadraditos de brownie intenso con dulce de leche y copo de merengue italiano.",
    configType: "simple",
    adminProductId: "bocadito_brownie"
  },
  {
    id: "bocadito_brownie_limon",
    category: "bocaditos",
    name: "Bocaditos Brownie Limón x24 unidades",
    basePrice: 30000,
    badge: "24 bocaditos · Cítrico húmedo de limón",
    description: "24 cuadraditos húmedos y cítricos de limón natural.",
    configType: "simple",
    adminProductId: "bocadito_brownie_limon"
  },

  /* ===== 6. ALFAJORCITOS ===== */
  {
    id: "alfa_maicena",
    category: "alfajorcitos",
    name: "Alfajorcitos de Maicena x24 unidades",
    basePrice: 17000,
    badge: "24 unidades · Dulce de leche + Coco",
    description: "Tapitas tiernas de maicena con toque de limón y vainilla, rellenas con dulce de leche y coco rallado.",
    configType: "simple",
    adminProductId: "alfa_maicena"
  },
  {
    id: "alfa_chocolate",
    category: "alfajorcitos",
    name: "Alfajorcitos de Chocolate x12 unidades",
    basePrice: 15000,
    badge: "12 unidades · Cacao + DDL + Baño chocolate",
    description: "Tapitas suaves de cacao y maicena rellenas con dulce de leche y bañadas en chocolate.",
    configType: "simple",
    adminProductId: "alfa_chocolate"
  },

  /* ===== 7. COOKIES ===== */
  {
    id: "galle_deco",
    category: "cookies",
    name: "Galletitas Decoradas (Por Docena)",
    basePrice: 30000,
    badge: "12 unidades · Forradas con Pasta Ballina",
    description: "Cookies artesanales de vainilla y manteca decoradas a mano con Pasta Ballina, presentadas en caja.",
    configType: "simple",
    adminProductId: "galle_deco"
  },

  /* ===== 8. MUFFINS ===== */
  {
    id: "cupcakes_20",
    category: "muffins",
    name: "Cupcakes / Muffins x20 unidades",
    basePrice: 40000,
    badge: "20 unidades ($2.000 c/u)",
    description: "Muffins esponjosos de vainilla con decoración artesanal. Pedido por tanda de 20 unidades.",
    configType: "simple",
    adminProductId: "cupcakes_20"
  },

  /* ===== 9. SHOTS ===== */
  {
    id: "shot_unidad",
    category: "shots",
    name: "Shots Postres en Vasito (Por unidad)",
    basePrice: 3000,
    badge: "100g de relleno · Elegí hasta 3 gustos",
    description: "Vasitos individuales de 100g. Podés combinar hasta 3 sabores distintos en tu pedido.",
    configType: "shots_multi",
    adminProductId: "shot_unidad"
  }
];

/* ================= ESTADO Y RENDERIZADO ================= */
let activeCategory = "tortas";
let searchQuery = "";
let cart = [];

let selectedProduct = null;
let modalQty = 1;
let selectedShotsFlavors = ["Chocotorta"];

const productsListEl = document.getElementById("products-list");
const bottomCartBar = document.getElementById("bottom-cart-bar");
const cartCountLabel = document.getElementById("cart-count-label");
const cartTotalLabel = document.getElementById("cart-total-label");

const productModal = document.getElementById("product-modal");
const pmTitle = document.getElementById("pm-title");
const pmDesc = document.getElementById("pm-desc");
const pmDynamicOptions = document.getElementById("pm-dynamic-options");
const pmNotes = document.getElementById("pm-notes");
const pmQtyVal = document.getElementById("pm-qty-val");
const pmSubtotal = document.getElementById("pm-subtotal");

const checkoutModal = document.getElementById("checkout-modal");
const cartReviewStep = document.getElementById("cart-review-step");
const checkoutPaymentForm = document.getElementById("checkout-payment-form");
const checkoutSuccessStep = document.getElementById("checkout-success-step");

function initWhatsAppLinks() {
  const defaultMsg = "Hola! Te escribo desde la tienda web de AMANDES para hacerte una consulta.";
  const headerWa = document.getElementById("header-wa-btn");
  const checkoutWa = document.getElementById("checkout-wa-link");
  if (headerWa) headerWa.href = buildWhatsAppUrl(defaultMsg);
  if (checkoutWa) checkoutWa.href = buildWhatsAppUrl("Hola! Estoy armando mi pedido en AMANDES y tengo una consulta.");
}

function renderCatalog() {
  if (!productsListEl) return;
  const q = searchQuery.trim().toLowerCase();
  const filtered = CATALOG_PRODUCTS.filter(p => {
    if (q) {
      return p.name.toLowerCase().includes(q) || p.description.toLowerCase().includes(q);
    }
    return p.category === activeCategory;
  });

  if (filtered.length === 0) {
    productsListEl.innerHTML = `<div class="product-card"><p class="product-desc">No encontramos productos con "${searchQuery}".</p></div>`;
    return;
  }

  productsListEl.innerHTML = "";
  filtered.forEach(prod => {
    const pricePrefix = prod.configType === "torta_bizcochuelo" ? "Desde " : "";
    const card = document.createElement("article");
    card.className = "product-card";
    card.innerHTML = `
      <div class="product-card-top">
        <h3>${prod.name}</h3>
        <span class="product-price-tag">${pricePrefix}${formatARS(prod.basePrice)}</span>
      </div>
      <span class="product-meta-badge">${prod.badge}</span>
      <p class="product-desc">${prod.description}</p>
      <button type="button" class="btn-select-product">Elegir / Agregar</button>
    `;
    card.querySelector(".btn-select-product").addEventListener("click", () => openProductModal(prod));
    productsListEl.appendChild(card);
  });
}

document.querySelectorAll("#category-tabs .cat-tab").forEach(btn => {
  btn.addEventListener("click", () => {
    document.querySelectorAll("#category-tabs .cat-tab").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    activeCategory = btn.dataset.cat;
    searchQuery = "";
    const searchInput = document.getElementById("client-search");
    if (searchInput) searchInput.value = "";
    renderCatalog();
  });
});

document.getElementById("client-search")?.addEventListener("input", (e) => {
  searchQuery = e.target.value;
  renderCatalog();
});

/* ================= MODAL DE PRODUCTO ================= */
function getTortaBizcochueloPrice(size, fillingsCount) {
  const table = {
    "16": { "2": 63000, "3": 70000 },
    "20": { "2": 78000, "3": 85000 },
    "24": { "2": 95000, "3": 110000 }
  };
  return table[size]?.[fillingsCount] || 63000;
}

function getTortaHamburguesPrice(size) {
  const table = { "16": 68000, "20": 83000, "24": 100000 };
  return table[size] || 68000;
}

function getCurrentModalUnitPrice() {
  if (!selectedProduct) return 0;
  if (selectedProduct.configType === "torta_bizcochuelo") {
    const size = document.getElementById("opt-torta-size")?.value || "16";
    const fCount = document.getElementById("opt-fillings-count")?.value || "2";
    return getTortaBizcochueloPrice(size, fCount);
  }
  if (selectedProduct.configType === "torta_hamburgues") {
    const size = document.getElementById("opt-hamburg-size")?.value || "16";
    return getTortaHamburguesPrice(size);
  }
  return selectedProduct.basePrice;
}

function updateModalSubtotal() {
  if (pmQtyVal) pmQtyVal.textContent = String(modalQty);
  const total = getCurrentModalUnitPrice() * modalQty;
  if (pmSubtotal) pmSubtotal.textContent = formatARS(total);
}

function renderFillingSelects(count) {
  const wrap = document.getElementById("fillings-selects-wrap");
  if (!wrap) return;
  const n = Number(count || 2);
  let html = "";
  for (let i = 1; i <= n; i++) {
    html += `
      <div class="form-group">
        <label for="opt-filling-${i}">Relleno ${i}:</label>
        <select id="opt-filling-${i}">
          ${TORTA_FILLINGS.map(f => `<option value="${f}">${f}</option>`).join("")}
        </select>
      </div>
    `;
  }
  wrap.innerHTML = html;
}

function openProductModal(prod) {
  selectedProduct = prod;
  modalQty = 1;
  selectedShotsFlavors = ["Chocotorta"];
  if (pmTitle) pmTitle.textContent = prod.name;
  if (pmDesc) pmDesc.textContent = prod.description;
  if (pmNotes) pmNotes.value = "";
  if (!pmDynamicOptions) return;

  pmDynamicOptions.innerHTML = "";

  if (prod.configType === "torta_bizcochuelo") {
    pmDynamicOptions.innerHTML = `
      <div class="form-group">
        <label for="opt-torta-size">Medida y Porciones:</label>
        <select id="opt-torta-size">
          <option value="16">N° 16 (14/15 porciones)</option>
          <option value="20">N° 20 (20/21 porciones)</option>
          <option value="24">N° 24 (40/60 porciones)</option>
        </select>
      </div>
      <div class="form-group">
        <label for="opt-fillings-count">Cantidad de Rellenos:</label>
        <select id="opt-fillings-count">
          <option value="2">2 Rellenos</option>
          <option value="3">3 Rellenos</option>
        </select>
      </div>
      <div id="fillings-selects-wrap"></div>
    `;
    renderFillingSelects(2);
    document.getElementById("opt-torta-size")?.addEventListener("change", updateModalSubtotal);
    document.getElementById("opt-fillings-count")?.addEventListener("change", (e) => {
      renderFillingSelects(e.target.value);
      updateModalSubtotal();
    });
  } else if (prod.configType === "torta_hamburgues") {
    pmDynamicOptions.innerHTML = `
      <div class="form-group">
        <label for="opt-hamburg-size">Medida y Porciones (Sin relleno):</label>
        <select id="opt-hamburg-size">
          <option value="16">N° 16 · 20 porciones ($68.000)</option>
          <option value="20">N° 20 · 25 porciones ($83.000)</option>
          <option value="24">N° 24 · 60 porciones ($100.000)</option>
        </select>
      </div>
    `;
    document.getElementById("opt-hamburg-size")?.addEventListener("change", updateModalSubtotal);
  } else if (prod.configType === "select_single") {
    pmDynamicOptions.innerHTML = `
      <div class="form-group">
        <label for="opt-single-choice">${prod.optionLabel || "Elegí una opción:"}</label>
        <select id="opt-single-choice">
          ${(prod.options || []).map(o => `<option value="${o}">${o}</option>`).join("")}
        </select>
      </div>
    `;
  } else if (prod.configType === "shots_multi") {
    pmDynamicOptions.innerHTML = `
      <div class="form-group">
        <label>Elegí hasta 3 gustos para tus Shots (<span id="shots-sel-count">1</span>/3):</label>
        <div class="shots-chips-grid" id="shots-chips-container"></div>
      </div>
    `;
    const chipsContainer = document.getElementById("shots-chips-container");
    SHOTS_FLAVORS.forEach(flavor => {
      const chip = document.createElement("button");
      chip.type = "button";
      chip.className = `shot-chip ${selectedShotsFlavors.includes(flavor) ? "selected" : ""}`;
      chip.textContent = flavor;
      chip.addEventListener("click", () => {
        if (selectedShotsFlavors.includes(flavor)) {
          if (selectedShotsFlavors.length > 1) {
            selectedShotsFlavors = selectedShotsFlavors.filter(f => f !== flavor);
            chip.classList.remove("selected");
          }
        } else {
          if (selectedShotsFlavors.length >= 3) {
            alert("Podés elegir hasta 3 gustos por pedido de shots.");
            return;
          }
          selectedShotsFlavors.push(flavor);
          chip.classList.add("selected");
        }
        const countEl = document.getElementById("shots-sel-count");
        if (countEl) countEl.textContent = String(selectedShotsFlavors.length);
      });
      chipsContainer?.appendChild(chip);
    });
  }

  updateModalSubtotal();
  productModal?.classList.remove("hidden");
}

document.getElementById("pm-qty-minus")?.addEventListener("click", () => {
  if (modalQty > 1) {
    modalQty--;
    updateModalSubtotal();
  }
});

document.getElementById("pm-qty-plus")?.addEventListener("click", () => {
  modalQty++;
  updateModalSubtotal();
});

document.getElementById("close-product-btn")?.addEventListener("click", () => productModal?.classList.add("hidden"));
document.getElementById("close-product-backdrop")?.addEventListener("click", () => productModal?.classList.add("hidden"));

document.getElementById("pm-add-to-cart")?.addEventListener("click", () => {
  if (!selectedProduct) return;
  const unitPrice = getCurrentModalUnitPrice();
  const totalPrice = unitPrice * modalQty;
  const notes = pmNotes?.value.trim() || "";

  let title = selectedProduct.name;
  let details = "";
  let adminProductId = selectedProduct.adminProductId || null;

  if (selectedProduct.configType === "torta_bizcochuelo") {
    const size = document.getElementById("opt-torta-size")?.value || "16";
    const fCount = Number(document.getElementById("opt-fillings-count")?.value || 2);
    const chosenFillings = [];
    for (let i = 1; i <= fCount; i++) {
      const val = document.getElementById(`opt-filling-${i}`)?.value;
      if (val) chosenFillings.push(val);
    }
    adminProductId = selectedProduct.adminIds?.[size] || "torta_vai_16";
    title = `${selectedProduct.name} N° ${size}`;
    details = `${fCount} rellenos: ${chosenFillings.join(" + ")}`;
  } else if (selectedProduct.configType === "torta_hamburgues") {
    const size = document.getElementById("opt-hamburg-size")?.value || "16";
    adminProductId = selectedProduct.adminIds?.[size] || "torta_hamburg_16";
    title = `Torta Budín Hamburgués N° ${size}`;
    details = "Sin relleno (con oporto, nuez y chocolate)";
  } else if (selectedProduct.configType === "select_single") {
    const choice = document.getElementById("opt-single-choice")?.value || "";
    details = `${selectedProduct.optionLabel || "Opción"} ${choice}`;
  } else if (selectedProduct.configType === "shots_multi") {
    details = `Gustos (${selectedShotsFlavors.length}/3): ${selectedShotsFlavors.join(", ")}`;
  }

  if (notes) {
    details = details ? `${details}\nObs: ${notes}` : `Obs: ${notes}`;
  }

  cart.push({
    cartItemId: "CI-" + Date.now() + "-" + Math.random().toString(36).slice(2, 6),
    productId: adminProductId,
    title,
    qty: modalQty,
    unitPrice,
    totalPrice,
    details,
    notes
  });

  productModal?.classList.add("hidden");
  updateBottomCartBar();
});

function updateBottomCartBar() {
  const totalQty = cart.reduce((acc, i) => acc + i.qty, 0);
  const totalMoney = cart.reduce((acc, i) => acc + i.totalPrice, 0);
  if (totalQty === 0) {
    bottomCartBar?.classList.add("hidden");
    return;
  }
  bottomCartBar?.classList.remove("hidden");
  if (cartCountLabel) cartCountLabel.textContent = `${totalQty} ${totalQty === 1 ? "producto" : "productos"}`;
  if (cartTotalLabel) cartTotalLabel.textContent = formatARS(totalMoney);
}

/* ================= CHECKOUT: RETIRO (7 DÍAS) Y PAGO ================= */
function getMinPickupDateISO() {
  const d = new Date();
  d.setDate(d.getDate() + 7);
  const yyyy = d.getFullYear();
  const mm = String(d.getMonth() + 1).padStart(2, "0");
  const dd = String(d.getDate()).padStart(2, "0");
  return `${yyyy}-${mm}-${dd}`;
}

function renderCartReview() {
  const listEl = document.getElementById("cart-items-list");
  const totalEl = document.getElementById("review-total-amount");
  const finalPayEl = document.getElementById("final-pay-amount");
  if (!listEl) return;

  const totalMoney = cart.reduce((acc, i) => acc + i.totalPrice, 0);
  if (totalEl) totalEl.textContent = formatARS(totalMoney);
  if (finalPayEl) finalPayEl.textContent = formatARS(totalMoney);

  if (cart.length === 0) {
    listEl.innerHTML = `<p style="text-align:center; color:var(--text-muted); padding:18px 0;">Tu carrito está vacío.</p>`;
    return;
  }

  listEl.innerHTML = "";
  cart.forEach(item => {
    const row = document.createElement("div");
    row.className = "cart-item-row";
    row.innerHTML = `
      <div>
        <h4>${item.qty}x ${item.title}</h4>
        <p>${String(item.details || "").replace(/\n/g, " · ")}</p>
        <strong style="font-size:0.9rem; color:var(--olive-dark);">${formatARS(item.totalPrice)}</strong>
      </div>
      <button type="button" class="btn-remove-item">Quitar</button>
    `;
    row.querySelector(".btn-remove-item").addEventListener("click", () => {
      cart = cart.filter(x => x.cartItemId !== item.cartItemId);
      updateBottomCartBar();
      renderCartReview();
      if (cart.length === 0) checkoutModal?.classList.add("hidden");
    });
    listEl.appendChild(row);
  });
}

document.getElementById("open-cart-btn")?.addEventListener("click", () => {
  document.getElementById("checkout-step-title").textContent = "Tu Pedido";
  cartReviewStep?.classList.remove("hidden");
  checkoutPaymentForm?.classList.add("hidden");
  checkoutSuccessStep?.classList.add("hidden");
  renderCartReview();
  checkoutModal?.classList.remove("hidden");
});

document.getElementById("go-to-payment-btn")?.addEventListener("click", () => {
  if (cart.length === 0) return;
  const minISO = getMinPickupDateISO();
  const dateInput = document.getElementById("cli-date");
  const dateHint = document.getElementById("cli-date-hint");
  if (dateInput) {
    dateInput.min = minISO;
    if (!dateInput.value || dateInput.value < minISO) {
      dateInput.value = minISO;
    }
  }
  if (dateHint) {
    dateHint.textContent = `Primera fecha disponible (7 días de anticipación): ${minISO.split("-").reverse().join("/")}`;
  }
  const aliasEl = document.getElementById("amandes-alias-text");
  if (aliasEl) aliasEl.textContent = AMANDES_ALIAS;

  document.getElementById("checkout-step-title").textContent = "Retiro y Pago";
  cartReviewStep?.classList.add("hidden");
  checkoutPaymentForm?.classList.remove("hidden");
});

document.getElementById("back-to-cart-btn")?.addEventListener("click", () => {
  document.getElementById("checkout-step-title").textContent = "Tu Pedido";
  checkoutPaymentForm?.classList.add("hidden");
  cartReviewStep?.classList.remove("hidden");
});

document.getElementById("cli-payment")?.addEventListener("change", (e) => {
  const transferBox = document.getElementById("transfer-info-box");
  if (transferBox) {
    transferBox.classList.toggle("hidden", e.target.value !== "Transferencia Bancaria");
  }
});

document.getElementById("close-checkout-btn")?.addEventListener("click", () => checkoutModal?.classList.add("hidden"));
document.getElementById("close-checkout-backdrop")?.addEventListener("click", () => checkoutModal?.classList.add("hidden"));

function fileToBase64(file) {
  return new Promise((resolve) => {
    if (!file) return resolve(null);
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = () => resolve(null);
    reader.readAsDataURL(file);
  });
}

checkoutPaymentForm?.addEventListener("submit", async (e) => {
  e.preventDefault();
  if (cart.length === 0) return;

  const confirmBtn = document.getElementById("confirm-pay-btn");
  if (confirmBtn) {
    confirmBtn.disabled = true;
    confirmBtn.textContent = "Enviando pedido...";
  }

  const dateISO = document.getElementById("cli-date")?.value || getMinPickupDateISO();
  const dateLabel = dateISO.split("-").reverse().join("/");
  const slot = document.getElementById("cli-slot")?.value || "MAÑANA (10 a 13 hs)";
  const clientName = document.getElementById("cli-name")?.value.trim() || "";
  const clientPhone = document.getElementById("cli-phone")?.value.trim() || "";
  const paymentMethod = document.getElementById("cli-payment")?.value || "Transferencia Bancaria";
  const receiptFile = document.getElementById("cli-receipt")?.files?.[0] || null;
  const receiptData = await fileToBase64(receiptFile);

  const finalTotal = cart.reduce((acc, i) => acc + i.totalPrice, 0);
  const orderId = "WEB-" + Date.now().toString().slice(-6);

  const newOrder = {
    id: orderId,
    createdAt: new Date().toISOString(),
    deliveryDateISO: dateISO,
    deliveryDateLabel: dateLabel,
    deliverySlot: slot,
    clientName,
    clientPhone,
    items: cart.map(i => ({
      productId: i.productId,
      title: i.title,
      qty: i.qty,
      totalPrice: i.totalPrice,
      details: i.details,
      notes: i.notes
    })),
    finalTotal,
    paymentMethod,
    receiptData,
    status: "Pendiente",
    stockDeducted: false
  };

  const { error } = await sbClient
    .from("amandes_orders_inbox")
    .insert({
      id: orderId,
      order_data: newOrder
    });

  if (confirmBtn) {
    confirmBtn.disabled = false;
    confirmBtn.textContent = "Confirmar y Enviar Pedido";
  }

  if (error) {
    alert("Hubo un problema al enviar el pedido. Por favor intentá de nuevo o escribinos por WhatsApp.");
    console.error("Error enviando pedido:", error.message);
    return;
  }

  const itemsText = cart.map(i => `• ${i.qty}x ${i.title} (${i.details})`).join("\n");
  const waMsg = `Hola AMANDES! Hice el pedido *${orderId}* desde la web:\n\n${itemsText}\n\n📅 Retiro: ${dateLabel} - ${slot}\n💳 Pago: ${paymentMethod}\n💰 Total: ${formatARS(finalTotal)}\n👤 Nombre: ${clientName}`;

  const successWaBtn = document.getElementById("success-wa-btn");
  if (successWaBtn) successWaBtn.href = buildWhatsAppUrl(waMsg);

  const summaryEl = document.getElementById("success-order-summary");
  if (summaryEl) {
    summaryEl.innerHTML = `Código: <strong>${orderId}</strong><br>Retiro: <strong>${dateLabel} (${slot})</strong><br>Total: <strong>${formatARS(finalTotal)}</strong>`;
  }

  cart = [];
  updateBottomCartBar();
  document.getElementById("checkout-step-title").textContent = "¡Pedido Confirmado!";
  checkoutPaymentForm?.classList.add("hidden");
  checkoutSuccessStep?.classList.remove("hidden");
});

document.getElementById("new-order-btn")?.addEventListener("click", () => {
  checkoutModal?.classList.add("hidden");
});

initWhatsAppLinks();
renderCatalog();