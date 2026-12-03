// =========================================================================
// 1. CONFIGURACIÓN EDITABLE DE SEDES, CATEGORÍAS, PRODUCTOS Y ADICIONES
// (Aquí puedes editar precios, descripciones, agregar fotos o adiciones)
// =========================================================================
const OFFICIAL_WHATSAPP = '573115191478';

const BRANCHES = [
  { id: 'calle80', name: 'Sede Calle 80', address: 'Calle 80 #14-18, Bogotá' },
  { id: 'carrera24', name: 'Sede Carrera 24', address: 'Carrera 24 #39-22, Bogotá' }
];

const CATEGORIES = [
  {
    id: 'hamburguesas',
    name: 'Hamburguesas',
    icon: '🍔',
    subtitle: 'Carne artesanal jugosa, pan suave y combinaciones sin rodeos a <strong class="text-ember-500 font-bold">$30.500</strong>. Pide tu término favorito y súmale papas si quieres subir el nivel.'
  },
  {
    id: 'compartir',
    name: 'Para compartir',
    icon: '🔥',
    subtitle: 'Entradas y platos cargados de la carta de Rústica DC ideales para compartir.'
  }
];

// Adiciones editables (cuando nos pases la lista oficial y sus precios, las actualizamos aquí)
const ADDONS_BURGER = [
  { id: 'carne-extra', name: 'Carne adicional', price: 9000 },
  { id: 'tocineta', name: 'Tocineta ahumada extra', price: 5000 },
  { id: 'queso-extra', name: 'Queso extra', price: 4000 },
  { id: 'cebolla-caramelizada', name: 'Cebolla caramelizada', price: 3000 }
];

// Grupos de opciones estándar para las hamburguesas de carne
const STANDARD_BURGER_GROUPS = [
  {
    id: 'termino',
    title: 'Término de la carne',
    options: [
      { label: '3/4 Jugosa (Recomendado)', extra: 0 },
      { label: 'Término medio', extra: 0 },
      { label: 'Bien cocida', extra: 0 }
    ]
  },
  {
    id: 'papas_acompanamiento',
    title: '¿Deseas acompañar con papas?',
    options: [
      { label: 'Solo hamburguesa', extra: 0 },
      { label: 'Con Papas Francesas', extra: 6000 },
      { label: 'Con Papas Criollas', extra: 6000 }
    ]
  }
];

// Catálogo completo basado en rdchamburgueseria.com.co
const PRODUCTS = [
  // ==================== 13 HAMBURGUESAS ($30.500) ====================
  {
    id: 'bacon-fire',
    category: 'hamburguesas',
    name: 'Bacon Fire',
    price: 30500,
    desc: 'Pan artesanal, carne de res 100% artesanal, doble queso, tocineta ahumada crocante, cebolla caramelizada y salsa ahumada de la casa.',
    image: 'img/bacon_fire.webp',
    burgerMasterBadge: 'img/bm-2025.webp',
    hasAddons: true,
    requiredGroups: STANDARD_BURGER_GROUPS
  },
  {
    id: 'rustica',
    category: 'hamburguesas',
    name: 'Rústica',
    price: 30500,
    desc: 'La clásica de la casa: carne artesanal jugosa, queso fundido, vegetales frescos seleccionados y nuestra salsa especial Rústica DC.',
    image: 'img/rustica.webp',
    burgerMasterBadge: 'img/bm-2017.webp',
    hasAddons: true,
    requiredGroups: STANDARD_BURGER_GROUPS
  },
  {
    id: 'philadelphia',
    category: 'hamburguesas',
    name: 'Philadelphia',
    price: 30500,
    desc: 'Carne artesanal de res bañada en cremoso queso Philadelphia, tocineta crocante y cebolla caramelizada en pan brioche.',
    image: 'img/philadelphia.webp',
    burgerMasterBadge: 'img/bm-2019.webp',
    hasAddons: true,
    requiredGroups: STANDARD_BURGER_GROUPS
  },
  {
    id: 'parcera',
    category: 'hamburguesas',
    name: 'Parcera',
    price: 30500,
    desc: 'Inspiración colombiana con carne artesanal, queso fundido, tocineta, maduritos/hogao artesanal y toque de la casa.',
    image: 'img/parcera.webp',
    burgerMasterBadge: 'img/bm-2022.webp',
    hasAddons: true,
    requiredGroups: STANDARD_BURGER_GROUPS
  },
  {
    id: 'brooklyn',
    category: 'hamburguesas',
    name: 'Brooklyn',
    price: 30500,
    desc: 'Estilo neoyorquino con carne artesanal a la parrilla, queso cheddar fundido, pepinillos, cebolla grille y salsa especial.',
    image: 'img/brooklyn.webp',
    burgerMasterBadge: 'img/bm-2026.webp',
    hasAddons: true,
    requiredGroups: STANDARD_BURGER_GROUPS
  },
  {
    id: 'tenesse',
    category: 'hamburguesas',
    name: 'Tenesse',
    price: 30500,
    desc: 'Carne artesanal glaseada con salsa BBQ estilo Tennessee, tocineta ahumada, aros de cebolla crocantes y queso cheddar.',
    image: 'img/tenesse.webp',
    burgerMasterBadge: 'img/bm-2024.webp',
    hasAddons: true,
    requiredGroups: STANDARD_BURGER_GROUPS
  },
  {
    id: 'rancho',
    category: 'hamburguesas',
    name: 'Rancho',
    price: 30500,
    desc: 'Carne de res artesanal, queso fundido, tocineta, maicitos dulces salteados y salsa cremosa de la casa.',
    image: 'img/rancho.webp',
    hasAddons: true,
    requiredGroups: STANDARD_BURGER_GROUPS
  },
  {
    id: 'vegetariana',
    category: 'hamburguesas',
    name: 'Vegetariana',
    price: 30500,
    desc: 'Proteína artesanal vegetariana (falafel / vegetales especiados), queso fundido, vegetales frescos y salsa de la casa.',
    image: 'img/vegetariana.webp',
    hasAddons: true,
    requiredGroups: [
      {
        id: 'termino',
        title: 'Preparación',
        options: [
          { label: 'No aplica / Proteína Vegetariana', extra: 0 }
        ]
      },
      {
        id: 'papas_acompanamiento',
        title: '¿Deseas acompañar con papas?',
        options: [
          { label: 'Solo hamburguesa', extra: 0 },
          { label: 'Con Papas Francesas', extra: 6000 },
          { label: 'Con Papas Criollas', extra: 6000 }
        ]
      }
    ]
  },
  {
    id: 'extra-queso',
    category: 'hamburguesas',
    name: 'Extra Queso',
    price: 30500,
    desc: 'Para amantes del queso: carne artesanal cubierta con generosa mezcla de quesos fundidos y salsa cremosa en pan brioche.',
    image: 'img/extra_queso.webp',
    hasAddons: true,
    requiredGroups: STANDARD_BURGER_GROUPS
  },
  {
    id: 'doble',
    category: 'hamburguesas',
    name: 'Doble',
    price: 30500,
    desc: 'Doble porción de carne artesanal jugosa, doble queso fundido, tocineta y salsa especial Rústica DC.',
    image: 'img/doble.webp',
    hasAddons: true,
    requiredGroups: STANDARD_BURGER_GROUPS
  },
  {
    id: 'chicago',
    category: 'hamburguesas',
    name: 'Chicago',
    price: 30500,
    desc: 'Carne artesanal a la parrilla, champiñones salteados, queso fundido, cebolla caramelizada y salsa de la casa.',
    image: 'img/chicago.webp',
    hasAddons: true,
    requiredGroups: STANDARD_BURGER_GROUPS
  },
  {
    id: 'monumental',
    category: 'hamburguesas',
    name: 'Monumental',
    price: 30500,
    desc: 'Creación especial de competencia: carne artesanal seleccionada, combinación de quesos, tocineta crocante y reducción especial.',
    image: 'img/monumental.webp',
    hasAddons: true,
    requiredGroups: STANDARD_BURGER_GROUPS
  },
  {
    id: 'deluxe',
    category: 'hamburguesas',
    name: 'Deluxe',
    price: 30500,
    desc: 'Carne artesanal premium, queso fundido, tocineta ahumada, vegetales frescos y aderezo gourmet Rústica DC.',
    image: 'img/deluxe.webp',
    burgerMasterBadge: 'img/bm-2018.webp',
    hasAddons: true,
    requiredGroups: STANDARD_BURGER_GROUPS
  },

  // ==================== PAPAS ($6.000) ====================
  {
    id: 'papas-francesas',
    category: 'papas',
    name: 'Papas Francesas',
    price: 6000,
    desc: 'Porción individual de papas a la francesa doradas y crocantes al momento.',
    image: '',
    hasAddons: false,
    requiredGroups: []
  },
  {
    id: 'papas-criollas',
    category: 'papas',
    name: 'Papas Criollas',
    price: 6000,
    desc: 'Porción individual de papas criollas colombianas doradas por fuera y suaves por dentro.',
    image: '',
    hasAddons: false,
    requiredGroups: []
  },

  // ==================== PARA COMPARTIR (DE LA CARTA RDC) ====================
  {
    id: 'golden-fries',
    category: 'compartir',
    name: 'Golden Fries',
    price: 16000,
    desc: 'Papas doradas sazonadas de la carta Rústica DC ideales para abrir el apetito.',
    image: '',
    hasAddons: false,
    requiredGroups: []
  },
  {
    id: 'papas-cheddar-tocineta',
    category: 'compartir',
    name: 'Papas Cheddar y Tocineta',
    price: 19000,
    desc: 'Papas crocantes bañadas en salsa de queso cheddar fundido y trozos de tocineta ahumada.',
    image: 'img/papas_cheddar.webp',
    hasAddons: false,
    requiredGroups: []
  },
  {
    id: 'picadita',
    category: 'compartir',
    name: 'Picadita',
    price: 26000,
    desc: 'Selección mixta de la casa con carnes, papas y acompañamientos para picar entre varios.',
    image: 'img/picadita.webp',
    hasAddons: false,
    requiredGroups: []
  },
  {
    id: 'papas-bravas',
    category: 'compartir',
    name: 'Papas Bravas',
    price: 17000,
    desc: 'Papas rústicas crocantes con salsa brava ligeramente picante y aderezo de la casa.',
    image: 'img/papas_bravas.webp',
    hasAddons: false,
    requiredGroups: []
  },
  {
    id: 'papas-ajo-parmesano',
    category: 'compartir',
    name: 'Papas Ajo Parmesano',
    price: 18000,
    desc: 'Papas recién salidas de freidora salteadas con mantequilla de ajo, queso parmesano y perejil.',
    image: 'img/papas_ajo.webp',
    hasAddons: false,
    requiredGroups: []
  }
];

// =========================================================================
// 2. ESTADO DE LA APLICACIÓN
// =========================================================================
let selectedBranchId = 'calle80';
let activeCategory = 'hamburguesas';
let cart = [];
let cartStep = 'order'; // 'order' (Paso 1: pedido OK + botón ok) | 'delivery' (Paso 2: datos entrega + WhatsApp)
let selectedPaymentMethod = 'QR';
let storeWhatsApp = localStorage.getItem('rustica_dc_whatsapp') || OFFICIAL_WHATSAPP;

// Estado de la tarjeta girada y alargada
let flippedCardState = {
  productId: null,
  selectedRequired: {},
  addonsQty: {},
  qty: 1,
  notes: '',
  isClosing: false
};
let flipCloseTimeout = null;

// =========================================================================
// 3. UTILIDADES
// =========================================================================
function formatCOP(value) {
  return '$' + Number(value).toLocaleString('es-CO');
}

function escapeAttr(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function showToast(message, type = 'success') {
  const container = document.getElementById('toast-container');
  if (!container) return;
  const toast = document.createElement('div');
  const bgClass = type === 'error'
    ? 'bg-ember-700 text-cream-50 border-ember-500'
    : 'bg-charcoal-900 text-cream-50 border-ember-500/50';

  toast.className = `pointer-events-auto flex items-center gap-2.5 px-4 py-3 rounded-2xl shadow-xl border text-xs sm:text-sm font-medium animate-pop-in ${bgClass}`;
  toast.innerHTML = `<span>${type === 'error' ? '⚠️' : '✅'}</span><span>${message}</span>`;
  container.appendChild(toast);

  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateY(-6px)';
    toast.style.transition = 'all 0.35s cubic-bezier(0.22, 1, 0.36, 1)';
    setTimeout(() => toast.remove(), 350);
  }, 3000);
}

// =========================================================================
// 4. SEDE ACTIVA Y CATEGORÍAS
// =========================================================================
function syncBranchLabel() {
  const activeBranch = BRANCHES.find(b => b.id === selectedBranchId) || BRANCHES[0];
  const branchLabel = document.getElementById('cart-branch-label');
  if (activeBranch && branchLabel) {
    branchLabel.textContent = `${activeBranch.name} · ${activeBranch.address}`;
  }
}

function renderCategoryTabs() {
  const container = document.getElementById('category-tabs');
  if (!container) return;

  container.innerHTML = CATEGORIES.map(cat => {
    const isActive = cat.id === activeCategory;
    return `
      <button type="button" onclick="selectCategory('${cat.id}')"
        class="shrink-0 inline-flex items-center gap-2 px-4 py-2.5 rounded-2xl text-xs sm:text-sm font-bold transition duration-300 cursor-pointer ${
          isActive
            ? 'bg-ember-500 text-charcoal-950 shadow-md shadow-ember-500/15'
            : 'bg-charcoal-900 text-[#B5ADA0] hover:bg-charcoal-800 hover:text-cream-50 border border-charcoal-700'
        }">
        <span>${cat.icon}</span>
        <span>${cat.name}</span>
      </button>
    `;
  }).join('');
}

function smoothScrollToY(targetY, duration = 780) {
  const startY = window.scrollY;
  const diff = targetY - startY;
  if (Math.abs(diff) < 2) return;

  const startTime = performance.now();

  function easeInOutQuart(t) {
    return t < 0.5
      ? 8 * t * t * t * t
      : 1 - Math.pow(-2 * t + 2, 4) / 2;
  }

  function step(now) {
    const elapsed = now - startTime;
    const progress = Math.min(1, elapsed / duration);
    window.scrollTo(0, startY + diff * easeInOutQuart(progress));
    if (progress < 1) {
      requestAnimationFrame(step);
    }
  }

  requestAnimationFrame(step);
}

let categorySwitchTimer = null;
let currentSlideDirection = null;

function ensureMenuSlideStyles() {
  let style = document.getElementById('rdc-menu-slide-styles');
  if (!style) {
    style = document.createElement('style');
    style.id = 'rdc-menu-slide-styles';
    document.head.appendChild(style);
  }

  style.textContent = `
    @keyframes rdcSlideOutLeft {
      0% { opacity: 1; transform: translateX(0); }
      100% { opacity: 0; transform: translateX(-44px); }
    }
    @keyframes rdcSlideInFromRight {
      0% { opacity: 0; transform: translateX(44px); }
      100% { opacity: 1; transform: translateX(0); }
    }
    @keyframes rdcSlideOutRight {
      0% { opacity: 1; transform: translateX(0); }
      100% { opacity: 0; transform: translateX(44px); }
    }
    @keyframes rdcSlideInFromLeft {
      0% { opacity: 0; transform: translateX(-44px); }
      100% { opacity: 1; transform: translateX(0); }
    }
    .rdc-out-left {
      animation: rdcSlideOutLeft 320ms cubic-bezier(0.22, 1, 0.36, 1) forwards;
    }
    .rdc-in-left {
      animation: rdcSlideInFromLeft 460ms cubic-bezier(0.22, 1, 0.36, 1) both;
    }
    .rdc-out-right {
      animation: rdcSlideOutRight 320ms cubic-bezier(0.22, 1, 0.36, 1) forwards;
    }
    .rdc-in-right {
      animation: rdcSlideInFromRight 460ms cubic-bezier(0.22, 1, 0.36, 1) both;
    }

    /* En escritorio (PC): columnas verticales independientes (.rdc-desktop-col)
       para que al crecer una tarjeta solo empuje a la que está debajo de ella en su propia columna,
       sin mover tarjetas de otras columnas ni empujar toda una fila entera hacia abajo. */
    @media (min-width: 640px) {
      #products-grid.rdc-desktop-columns {
        display: flex !important;
        flex-direction: row !important;
        align-items: flex-start !important;
        gap: 1rem !important;
      }
      #products-grid.rdc-desktop-columns > .rdc-desktop-col {
        flex: 1 1 0% !important;
        min-width: 0 !important;
        display: flex !important;
        flex-direction: column !important;
        gap: 1rem !important;
      }
    }

    .rdc-flip-scene {
      perspective: 1600px;
      align-self: start;
      width: 100%;
    }
    .rdc-flip-inner {
      position: relative;
      width: 100%;
      transform-style: preserve-3d;
      transition: transform 0.85s cubic-bezier(0.22, 1, 0.36, 1), height 0.75s cubic-bezier(0.22, 1, 0.36, 1), min-height 0.75s cubic-bezier(0.22, 1, 0.36, 1);
    }
    .rdc-flip-scene.is-flipped .rdc-flip-inner {
      transform: rotateY(180deg);
    }

    .rdc-card-face {
      backface-visibility: hidden;
      -webkit-backface-visibility: hidden;
    }

    /* Giro 3D real en todos los tamaños (PC y teléfono) sin parpadeos negros */
    .rdc-card-face {
      transform: translateZ(0);
    }
    .rdc-card-front {
      position: relative;
      width: 100%;
      min-height: 410px;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      transition: opacity 0.45s cubic-bezier(0.22, 1, 0.36, 1);
    }
    .rdc-flip-scene.is-flipped:not(.is-closing) .rdc-card-front {
      opacity: 0;
      pointer-events: none;
    }
    .rdc-card-back {
      position: absolute;
      top: 0;
      left: 0;
      width: 100%;
      min-height: 580px;
      height: auto;
      transform: rotateY(180deg) translateZ(0);
      background-color: #151515;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      overflow: hidden;
      opacity: 0;
      transition: opacity 0.45s cubic-bezier(0.22, 1, 0.36, 1);
    }
    .rdc-flip-scene.is-flipped .rdc-card-back {
      opacity: 1;
    }
    .rdc-flip-scene.is-closing .rdc-card-back {
      opacity: 0;
      transition: opacity 0.4s cubic-bezier(0.22, 1, 0.36, 1);
    }
    @media (max-width: 639px) {
      .rdc-card-back {
        min-height: 520px;
      }
    }

    .rdc-card-back-scroll::-webkit-scrollbar {
      width: 5px;
    }
    .rdc-card-back-scroll::-webkit-scrollbar-thumb {
      background: rgba(217, 155, 38, 0.38);
      border-radius: 9999px;
    }

    /* Efecto Hero: mantiene el diseño original intacto arriba y difumina/oscurece al bajar */
    .rdc-hero-blur-target {
      transition: filter 120ms linear, opacity 120ms linear;
      will-change: filter, opacity;
    }
    .rdc-hero-scroll-shadow {
      position: absolute;
      inset: 0;
      pointer-events: none;
      background: linear-gradient(
        to bottom,
        rgba(10, 9, 8, 0) 0%,
        rgba(10, 9, 8, 0.25) 55%,
        rgba(10, 9, 8, 0.88) 100%
      );
      opacity: 0;
      transition: opacity 120ms linear;
      will-change: opacity;
    }

    /* Fondo sólido detrás del panel lateral */
    #rdc-cart-backdrop {
      position: fixed;
      inset: 0;
      z-index: 65;
      background-color: rgba(10, 9, 8, 0.85);
      transition: opacity 0.35s cubic-bezier(0.22, 1, 0.36, 1);
    }
    #rdc-cart-backdrop.hidden {
      display: none !important;
    }

    /* Ventana compacta centrada en pantalla con giro 3D limpio (0 -> 90deg cambio -> 0deg) y sin barra fea */
    #order-panel.rdc-cart-modal {
      position: fixed !important;
      top: 50% !important;
      left: 50% !important;
      right: auto !important;
      bottom: auto !important;
      transform: translate(-50%, -50%) !important;
      z-index: 70 !important;
      width: 92vw !important;
      max-width: 400px !important;
      height: auto !important;
      max-height: calc(100dvh - 28px) !important;
      margin: 0 !important;
      padding: 0 !important;
      display: flex !important;
      flex-direction: column !important;
      background-color: transparent !important;
      border: none !important;
      box-shadow: none !important;
      overflow: visible !important;
      perspective: 1600px !important;
    }
    #order-panel.rdc-cart-modal.hidden {
      display: none !important;
    }
    #order-panel.rdc-cart-modal > .rdc-cart-sheet {
      width: 100% !important;
      max-height: calc(100dvh - 28px) !important;
      display: flex !important;
      flex-direction: column !important;
      overflow-y: auto !important;
      overflow-x: hidden !important;
      scrollbar-width: none !important;
      -ms-overflow-style: none !important;
      background-color: #161513 !important;
      border: 1px solid #35312c !important;
      border-radius: 24px !important;
      box-shadow: 0 22px 60px rgba(0, 0, 0, 0.85) !important;
      transform-origin: center center;
      transform: rotateY(0deg) scale(1);
      transition: transform 0.3s cubic-bezier(0.22, 1, 0.36, 1);
      will-change: transform;
    }
    #order-panel.rdc-cart-modal.is-flip-out-forward > .rdc-cart-sheet {
      transform: rotateY(90deg) scale(0.96) !important;
      transition: transform 0.26s cubic-bezier(0.4, 0, 1, 1) !important;
    }
    #order-panel.rdc-cart-modal.is-flip-out-back > .rdc-cart-sheet {
      transform: rotateY(-90deg) scale(0.96) !important;
      transition: transform 0.26s cubic-bezier(0.4, 0, 1, 1) !important;
    }
    #order-panel.rdc-cart-modal.is-flip-prep-forward > .rdc-cart-sheet {
      transform: rotateY(-90deg) scale(0.96) !important;
      transition: none !important;
    }
    #order-panel.rdc-cart-modal.is-flip-prep-back > .rdc-cart-sheet {
      transform: rotateY(90deg) scale(0.96) !important;
      transition: none !important;
    }
    #order-panel.rdc-cart-modal > .rdc-cart-sheet::-webkit-scrollbar {
      display: none !important;
      width: 0 !important;
      height: 0 !important;
    }
    #order-panel.rdc-cart-modal * {
      scrollbar-width: none !important;
      -ms-overflow-style: none !important;
    }
    #order-panel.rdc-cart-modal *::-webkit-scrollbar {
      display: none !important;
      width: 0 !important;
      height: 0 !important;
    }
    @media (min-width: 640px) {
      #order-panel.rdc-cart-modal {
        width: 410px !important;
        max-width: 410px !important;
        max-height: calc(100dvh - 44px) !important;
      }
      #order-panel.rdc-cart-modal > .rdc-cart-sheet {
        max-height: calc(100dvh - 44px) !important;
      }
    }
  `;
}

function applyDesktopGridFlow(grid) {
  if (!grid) return;
  const isDesktop = window.innerWidth >= 640;

  if (!isDesktop) {
    if (grid.classList.contains('rdc-desktop-columns')) {
      const scenes = Array.from(grid.querySelectorAll('[data-product-scene]'));
      grid.classList.remove('rdc-desktop-columns');
      grid.className = 'grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4 items-start';
      grid.replaceChildren(...scenes);
    }
    return;
  }

  const existingCols = Array.from(grid.querySelectorAll(':scope > .rdc-desktop-col'));
  const scenes = existingCols.length
    ? Array.from(grid.querySelectorAll('[data-product-scene]'))
    : Array.from(grid.querySelectorAll(':scope > [data-product-scene]'));

  if (!scenes.length) return;

  const colsCount = window.innerWidth >= 1280 ? 3 : 2;
  grid.classList.remove('grid', 'grid-cols-1', 'sm:grid-cols-2', 'xl:grid-cols-3', 'gap-4', 'items-start');
  grid.classList.add('rdc-desktop-columns');

  const colContainers = [];
  for (let c = 0; c < colsCount; c++) {
    const colEl = existingCols[c] || document.createElement('div');
    colEl.className = 'rdc-desktop-col';
    colContainers.push(colEl);
  }

  // Distribución en columnas verticales contiguas:
  // Columna 0: tarjetas 0, 1, 2... (si una crece, solo empuja la siguiente debajo dentro de esa columna)
  const rowsPerCol = Math.ceil(scenes.length / colsCount);
  scenes.forEach((scene, idx) => {
    const colIdx = Math.min(colsCount - 1, Math.floor(idx / rowsPerCol));
    colContainers[colIdx].appendChild(scene);
  });

  grid.replaceChildren(...colContainers);
}

function selectCategory(categoryId) {
  if (categoryId === activeCategory) return;

  ensureMenuSlideStyles();
  resetFlippedCardState();

  const prevIndex = CATEGORIES.findIndex(c => c.id === activeCategory);
  const nextIndex = CATEGORIES.findIndex(c => c.id === categoryId);
  const dir = nextIndex < prevIndex ? 'left' : 'right';
  currentSlideDirection = dir;

  activeCategory = categoryId;
  renderCategoryTabs();

  const target = document.getElementById('category-title')?.closest('div.relative') || document.getElementById('menu-section');
  if (target) {
    const stickyNav = document.querySelector('nav.sticky');
    const offset = (stickyNav ? stickyNav.offsetHeight : 56) + 12;
    const top = Math.max(0, target.getBoundingClientRect().top + window.scrollY - offset);
    smoothScrollToY(top, 780);
  }

  const grid = document.getElementById('products-grid');
  if (!grid) {
    renderProducts();
    return;
  }

  if (categorySwitchTimer) {
    clearTimeout(categorySwitchTimer);
  }

  grid.style.opacity = '';
  grid.style.transform = '';
  grid.style.transition = '';
  grid.classList.remove('rdc-out-left', 'rdc-in-left', 'rdc-out-right', 'rdc-in-right');
  void grid.offsetWidth;
  grid.classList.add(dir === 'left' ? 'rdc-out-left' : 'rdc-out-right');

  categorySwitchTimer = setTimeout(() => {
    renderProducts();
    grid.classList.remove('rdc-out-left', 'rdc-in-left', 'rdc-out-right', 'rdc-in-right');
    void grid.offsetWidth;
    grid.classList.add(dir === 'left' ? 'rdc-in-left' : 'rdc-in-right');
  }, 300);
}

// =========================================================================
// 5. TARJETA CON FLIP SUAVE SIN PARPADEO Y ALARGAMIENTO INDIVIDUAL EN PC
// =========================================================================
function resetFlippedCardState() {
  if (flipCloseTimeout) {
    clearTimeout(flipCloseTimeout);
    flipCloseTimeout = null;
  }
  flippedCardState = {
    productId: null,
    selectedRequired: {},
    addonsQty: {},
    qty: 1,
    notes: '',
    isClosing: false
  };
}

function syncSceneHeight(scene) {
  if (!scene) return;
  const inner = scene.querySelector('.rdc-flip-inner');
  const front = scene.querySelector('.rdc-card-front');
  const back = scene.querySelector('.rdc-card-back');
  if (!inner || !front) return;

  const isFlipped = scene.classList.contains('is-flipped') && !scene.classList.contains('is-closing');
  const frontHeight = front.offsetHeight || 410;
  const minBackHeight = window.innerWidth < 640 ? 520 : 580;

  if (isFlipped && back) {
    const backHeight = Math.max(back.scrollHeight || 0, minBackHeight);
    inner.style.minHeight = `${backHeight}px`;
    inner.style.height = `${backHeight}px`;
  } else {
    inner.style.minHeight = `${frontHeight}px`;
    inner.style.height = `${frontHeight}px`;
  }
}

function calculateFlippedUnitPrice(product) {
  if (!product) return 0;
  let unit = product.price;

  (product.requiredGroups || []).forEach(group => {
    const idx = flippedCardState.selectedRequired[group.id] ?? 0;
    const opt = group.options[idx];
    if (opt) unit += opt.extra;
  });

  if (product.hasAddons) {
    ADDONS_BURGER.forEach(addon => {
      const count = flippedCardState.addonsQty[addon.id] || 0;
      unit += addon.price * count;
    });
  }

  return unit;
}

function buildCardBackHTML(product) {
  const catObj = CATEGORIES.find(c => c.id === product.category);
  const categoryUpper = (catObj ? catObj.name : product.category || '').toUpperCase();
  const unitPrice = calculateFlippedUnitPrice(product);
  const totalPrice = unitPrice * flippedCardState.qty;

  const requiredHTML = (product.requiredGroups || []).map(group => {
    const selectedIdx = flippedCardState.selectedRequired[group.id] ?? 0;
    const optionsHTML = group.options.map((opt, idx) => {
      const isSelected = idx === selectedIdx;
      const extraLabel = opt.extra > 0
        ? `+${formatCOP(opt.extra)}`
        : (isSelected ? 'Incluido' : '');

      return `
        <button type="button" data-flip-group="${group.id}" data-flip-opt="${idx}"
          onclick="event.stopPropagation(); selectFlipRequiredOption('${product.id}', '${group.id}', ${idx})"
          class="w-full flex items-center justify-between px-3 py-2 rounded-xl border text-left transition duration-200 cursor-pointer ${
            isSelected
              ? 'border-ember-500 bg-ember-500/15 text-cream-50 font-semibold'
              : 'border-charcoal-700 bg-charcoal-800 hover:bg-charcoal-700/70 text-[#B5ADA0]'
          }">
          <div class="flex items-center gap-2 min-w-0 pr-2">
            <span data-radio-circle class="w-3.5 h-3.5 rounded-full border flex items-center justify-center shrink-0 transition duration-200 ${
              isSelected ? 'border-ember-500 bg-ember-500' : 'border-[#B5ADA0]/50'
            }">${isSelected ? '<span class="w-1.5 h-1.5 rounded-full bg-charcoal-950"></span>' : ''}</span>
            <span class="text-xs leading-snug">${opt.label}</span>
          </div>
          <span data-extra-label class="text-[11px] font-bold shrink-0 ${opt.extra > 0 ? 'text-ember-600' : 'text-[#B5ADA0]/75'}">${extraLabel}</span>
        </button>
      `;
    }).join('');

    return `
      <div class="space-y-1.5">
        <div class="flex items-center justify-between gap-2">
          <h4 class="text-xs font-bold text-cream-50">${group.title}</h4>
          <span class="text-[10px] font-bold px-2 py-0.5 rounded-full bg-ember-500/15 text-ember-600 border border-ember-500/30 shrink-0">Obligatorio</span>
        </div>
        <div class="space-y-1.5">${optionsHTML}</div>
      </div>
    `;
  }).join('');

  const addonsHTML = product.hasAddons
    ? `
      <div class="space-y-1.5">
        <div class="flex items-center justify-between gap-2">
          <h4 class="text-xs font-bold text-cream-50">Adiciones (próximamente precios oficiales)</h4>
          <span class="text-[10px] font-medium px-2 py-0.5 rounded-full bg-charcoal-800 text-[#B5ADA0] border border-charcoal-700 shrink-0">Opcional</span>
        </div>
        <div class="space-y-1.5">
          ${ADDONS_BURGER.map(addon => {
            const count = flippedCardState.addonsQty[addon.id] || 0;
            return `
              <div data-addon-row="${addon.id}" class="flex items-center justify-between px-3 py-2 rounded-xl border transition duration-200 ${count > 0 ? 'border-ember-500 bg-ember-500/10' : 'border-charcoal-700 bg-charcoal-800'}">
                <div class="min-w-0 pr-2">
                  <p class="text-xs font-semibold text-cream-50 leading-tight">${addon.name}</p>
                  <p class="text-[11px] font-bold text-ember-600">+${formatCOP(addon.price)}</p>
                </div>
                <div class="flex items-center gap-1.5 shrink-0">
                  <button type="button" data-addon-minus="${addon.id}" onclick="event.stopPropagation(); changeFlipAddonQty('${product.id}', '${addon.id}', -1)"
                    class="w-6 h-6 rounded-lg border border-charcoal-700 bg-charcoal-900 hover:bg-charcoal-700 font-bold text-xs text-cream-50 flex items-center justify-center transition cursor-pointer ${count === 0 ? 'opacity-40' : ''}">−</button>
                  <span data-addon-qty="${addon.id}" class="w-4 text-center text-xs font-extrabold text-cream-50">${count}</span>
                  <button type="button" data-addon-plus="${addon.id}" onclick="event.stopPropagation(); changeFlipAddonQty('${product.id}', '${addon.id}', 1)"
                    class="w-6 h-6 rounded-lg border border-charcoal-700 bg-charcoal-900 hover:bg-charcoal-700 font-bold text-xs text-cream-50 flex items-center justify-center transition cursor-pointer">+</button>
                </div>
              </div>
            `;
          }).join('')}
        </div>
      </div>
    `
    : '';

  return `
    <div onclick="event.stopPropagation()" class="rdc-card-face rdc-card-back bg-charcoal-900 rounded-3xl border border-ember-500/60 shadow-2xl">
      <div class="px-4 py-3 bg-charcoal-800 border-b border-charcoal-700 flex items-start justify-between gap-2 shrink-0">
        <div class="min-w-0">
          <span class="block text-[10px] font-bold uppercase tracking-wider text-ember-600">${categoryUpper}</span>
          <h3 class="font-display text-lg font-bold text-cream-50 leading-snug truncate">${product.name}</h3>
          <p class="text-[11px] text-[#B5ADA0]">Precio base: ${formatCOP(product.price)}</p>
        </div>
        <button type="button" onclick="event.stopPropagation(); closeFlippedCard()"
          aria-label="Volver a la tarjeta del producto"
          title="Volver"
          class="p-1.5 rounded-xl bg-charcoal-900 hover:bg-charcoal-700 text-[#B5ADA0] hover:text-cream-50 transition duration-200 cursor-pointer shrink-0">
          <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/></svg>
        </button>
      </div>

      <div class="p-3.5 overflow-y-auto flex-1 space-y-3.5 rdc-card-back-scroll">
        <p class="text-xs text-[#B5ADA0] leading-relaxed bg-charcoal-800/90 p-3 rounded-2xl border border-charcoal-700">
          ${product.desc}
        </p>

        ${requiredHTML ? `<div class="space-y-3">${requiredHTML}</div>` : ''}
        ${addonsHTML}

        <div>
          <label for="flip-item-notes-${product.id}" class="block text-xs font-bold text-cream-50 mb-1">Observaciones para este producto</label>
          <input id="flip-item-notes-${product.id}" type="text"
            value="${escapeAttr(flippedCardState.notes)}"
            oninput="flippedCardState.notes = this.value"
            placeholder="Ej: Sin cebolla, sin pepinillos, salsas aparte..."
            class="w-full rounded-xl border border-charcoal-700 bg-charcoal-800 px-3 py-2 text-xs text-cream-50 placeholder:text-[#B5ADA0]/45 focus:outline-none focus:ring-2 focus:ring-ember-500 focus:bg-charcoal-950 transition" />
        </div>
      </div>

      <div class="p-3 bg-charcoal-800 border-t border-charcoal-700 flex items-center gap-2 shrink-0">
        <div class="flex items-center bg-charcoal-900 border border-charcoal-700 rounded-2xl p-0.5 shrink-0">
          <button type="button" onclick="event.stopPropagation(); changeFlipQty('${product.id}', -1)"
            class="w-8 h-8 rounded-xl hover:bg-charcoal-800 font-bold text-base text-cream-50 flex items-center justify-center transition cursor-pointer">−</button>
          <span data-flip-qty class="w-6 text-center font-extrabold text-xs text-cream-50">${flippedCardState.qty}</span>
          <button type="button" onclick="event.stopPropagation(); changeFlipQty('${product.id}', 1)"
            class="w-8 h-8 rounded-xl hover:bg-charcoal-800 font-bold text-base text-cream-50 flex items-center justify-center transition cursor-pointer">+</button>
        </div>

        <button type="button" onclick="event.stopPropagation(); confirmFlippedCardToCart('${product.id}')"
          class="flex-1 py-2.5 px-3 rounded-2xl bg-ember-500 hover:bg-ember-600 active:scale-[0.99] text-charcoal-950 font-extrabold text-xs sm:text-sm shadow-lg shadow-ember-500/20 transition duration-200 flex items-center justify-center gap-1.5 cursor-pointer">
          <span>Agregar al pedido</span>
          <span>·</span>
          <span data-flip-total>${formatCOP(totalPrice)}</span>
        </button>
      </div>
    </div>
  `;
}

function updateFlipCardInPlace(productId) {
  const scene = document.querySelector(`[data-product-scene="${productId}"]`);
  const product = PRODUCTS.find(p => p.id === productId);
  if (!scene || !product) return false;

  const back = scene.querySelector('.rdc-card-back');
  if (!back) return false;

  // Actualizar grupos obligatorios (término / papas) sin destruir ni animar el DOM
  (product.requiredGroups || []).forEach(group => {
    const selectedIdx = flippedCardState.selectedRequired[group.id] ?? 0;
    group.options.forEach((opt, idx) => {
      const btn = back.querySelector(`[data-flip-group="${group.id}"][data-flip-opt="${idx}"]`);
      if (!btn) return;
      const isSelected = idx === selectedIdx;
      const extraLabel = opt.extra > 0
        ? `+${formatCOP(opt.extra)}`
        : (isSelected ? 'Incluido' : '');

      btn.className = `w-full flex items-center justify-between px-3 py-2 rounded-xl border text-left transition duration-150 cursor-pointer ${
        isSelected
          ? 'border-ember-500 bg-ember-500/15 text-cream-50 font-semibold'
          : 'border-charcoal-700 bg-charcoal-800 hover:bg-charcoal-700/70 text-[#B5ADA0]'
      }`;

      const circle = btn.querySelector('[data-radio-circle]');
      if (circle) {
        circle.className = `w-3.5 h-3.5 rounded-full border flex items-center justify-center shrink-0 transition duration-150 ${
          isSelected ? 'border-ember-500 bg-ember-500' : 'border-[#B5ADA0]/50'
        }`;
        circle.innerHTML = isSelected ? '<span class="w-1.5 h-1.5 rounded-full bg-charcoal-950"></span>' : '';
      }

      const extraEl = btn.querySelector('[data-extra-label]');
      if (extraEl) {
        extraEl.textContent = extraLabel;
        extraEl.className = `text-[11px] font-bold shrink-0 ${opt.extra > 0 ? 'text-ember-600' : 'text-[#B5ADA0]/75'}`;
      }
    });
  });

  // Actualizar adiciones en su lugar
  if (product.hasAddons) {
    ADDONS_BURGER.forEach(addon => {
      const count = flippedCardState.addonsQty[addon.id] || 0;
      const row = back.querySelector(`[data-addon-row="${addon.id}"]`);
      if (row) {
        row.className = `flex items-center justify-between px-3 py-2 rounded-xl border transition duration-150 ${
          count > 0 ? 'border-ember-500 bg-ember-500/10' : 'border-charcoal-700 bg-charcoal-800'
        }`;
      }
      const minusBtn = back.querySelector(`[data-addon-minus="${addon.id}"]`);
      if (minusBtn) {
        minusBtn.classList.toggle('opacity-40', count === 0);
      }
      const qtyEl = back.querySelector(`[data-addon-qty="${addon.id}"]`);
      if (qtyEl) {
        qtyEl.textContent = String(count);
      }
    });
  }

  // Actualizar cantidad y precio total
  const qtyDisplay = back.querySelector('[data-flip-qty]');
  if (qtyDisplay) {
    qtyDisplay.textContent = String(flippedCardState.qty);
  }

  const totalDisplay = back.querySelector('[data-flip-total]');
  if (totalDisplay) {
    const unitPrice = calculateFlippedUnitPrice(product);
    totalDisplay.textContent = formatCOP(unitPrice * flippedCardState.qty);
  }

  syncSceneHeight(scene);
  return true;
}

function refreshFlippedCardDOM(productId) {
  const scene = document.querySelector(`[data-product-scene="${productId}"]`);
  const product = PRODUCTS.find(p => p.id === productId);
  if (!scene || !product) return;

  const inner = scene.querySelector('.rdc-flip-inner');
  if (!inner) return;

  if (updateFlipCardInPlace(productId)) {
    return;
  }

  const oldBack = inner.querySelector('.rdc-card-back');
  if (oldBack) oldBack.remove();
  inner.insertAdjacentHTML('beforeend', buildCardBackHTML(product));
  syncSceneHeight(scene);
}

function collapseSceneImmediately(scene) {
  if (!scene) return;
  scene.classList.remove('is-flipped', 'is-closing');
  const inner = scene.querySelector('.rdc-flip-inner');
  const front = scene.querySelector('.rdc-card-front');
  const back = scene.querySelector('.rdc-card-back');
  if (back) back.remove();
  if (inner && front) {
    const frontHeight = front.offsetHeight || 410;
    inner.style.minHeight = `${frontHeight}px`;
    inner.style.height = `${frontHeight}px`;
  }
}

function flipProductCard(productId) {
  const product = PRODUCTS.find(p => p.id === productId);
  if (!product) return;

  ensureMenuSlideStyles();

  if (flipCloseTimeout) {
    clearTimeout(flipCloseTimeout);
    flipCloseTimeout = null;
  }

  const previousId = flippedCardState.productId;
  const selectedRequired = {};
  (product.requiredGroups || []).forEach(group => {
    selectedRequired[group.id] = 0;
  });

  flippedCardState = {
    productId,
    selectedRequired,
    addonsQty: {},
    qty: 1,
    notes: '',
    isClosing: false
  };

  if (previousId && previousId !== productId) {
    const prevScene = document.querySelector(`[data-product-scene="${previousId}"]`);
    if (prevScene) {
      collapseSceneImmediately(prevScene);
    }
  }

  const scene = document.querySelector(`[data-product-scene="${productId}"]`);
  if (!scene) {
    renderProducts();
    return;
  }

  scene.classList.remove('is-closing');
  const inner = scene.querySelector('.rdc-flip-inner');
  const oldBack = inner?.querySelector('.rdc-card-back');
  if (oldBack) oldBack.remove();
  inner?.insertAdjacentHTML('beforeend', buildCardBackHTML(product));
  syncSceneHeight(scene);

  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      scene.classList.add('is-flipped');
      syncSceneHeight(scene);
    });
  });
}

function closeFlippedCard() {
  const currentId = flippedCardState.productId;
  if (!currentId) return;

  if (flipCloseTimeout) {
    clearTimeout(flipCloseTimeout);
    flipCloseTimeout = null;
  }

  const scene = document.querySelector(`[data-product-scene="${currentId}"]`);
  flippedCardState = {
    productId: null,
    selectedRequired: {},
    addonsQty: {},
    qty: 1,
    notes: '',
    isClosing: false
  };

  if (!scene) return;

  scene.classList.add('is-closing');
  scene.classList.remove('is-flipped');
  syncSceneHeight(scene);

  flipCloseTimeout = setTimeout(() => {
    collapseSceneImmediately(scene);
    flipCloseTimeout = null;
  }, 860);
}

function selectFlipRequiredOption(productId, groupId, optionIndex) {
  if (flippedCardState.productId !== productId) return;
  const notesInput = document.getElementById(`flip-item-notes-${productId}`);
  if (notesInput) flippedCardState.notes = notesInput.value;
  flippedCardState.selectedRequired[groupId] = optionIndex;
  refreshFlippedCardDOM(productId);
}

function changeFlipAddonQty(productId, addonId, delta) {
  if (flippedCardState.productId !== productId) return;
  const notesInput = document.getElementById(`flip-item-notes-${productId}`);
  if (notesInput) flippedCardState.notes = notesInput.value;
  const current = flippedCardState.addonsQty[addonId] || 0;
  const next = Math.max(0, Math.min(5, current + delta));
  if (next === 0) delete flippedCardState.addonsQty[addonId];
  else flippedCardState.addonsQty[addonId] = next;
  refreshFlippedCardDOM(productId);
}

function changeFlipQty(productId, delta) {
  if (flippedCardState.productId !== productId) return;
  const notesInput = document.getElementById(`flip-item-notes-${productId}`);
  if (notesInput) flippedCardState.notes = notesInput.value;
  flippedCardState.qty = Math.max(1, Math.min(20, flippedCardState.qty + delta));
  refreshFlippedCardDOM(productId);
}

function confirmFlippedCardToCart(productId) {
  const p = PRODUCTS.find(prod => prod.id === productId);
  if (!p) return;

  const notesInput = document.getElementById(`flip-item-notes-${productId}`);
  const notes = (notesInput ? notesInput.value : flippedCardState.notes || '').trim();
  const unitPrice = calculateFlippedUnitPrice(p);

  const chosenOptions = [];
  (p.requiredGroups || []).forEach(group => {
    const idx = flippedCardState.selectedRequired[group.id] ?? 0;
    const opt = group.options[idx];
    if (opt) chosenOptions.push(`${group.title}: ${opt.label}`);
  });

  const chosenAddons = [];
  if (p.hasAddons) {
    ADDONS_BURGER.forEach(addon => {
      const count = flippedCardState.addonsQty[addon.id] || 0;
      if (count > 0) chosenAddons.push(`${count}x ${addon.name}`);
    });
  }

  const signature = JSON.stringify({
    id: p.id,
    chosenOptions,
    chosenAddons,
    notes
  });

  const addedQty = flippedCardState.qty;
  const existing = cart.find(item => item.signature === signature);
  if (existing) {
    existing.qty += addedQty;
  } else {
    cart.push({
      uid: Date.now() + Math.random().toString(16).slice(2),
      signature,
      productId: p.id,
      name: p.name,
      unitPrice,
      qty: addedQty,
      chosenOptions,
      chosenAddons,
      notes
    });
  }

  closeFlippedCard();
  renderCart();
  showToast(`Agregaste ${addedQty}x ${p.name}`);
}

function openProductModal(productId) {
  flipProductCard(productId);
}

function closeProductModal() {
  closeFlippedCard();
}

function renderProducts() {
  ensureMenuSlideStyles();

  const catInfo = CATEGORIES.find(c => c.id === activeCategory) || CATEGORIES[0];
  const filtered = PRODUCTS.filter(p => p.category === activeCategory);

  const titleEl = document.getElementById('category-title');
  const subtitleEl = document.getElementById('category-subtitle');
  const countEl = document.getElementById('category-count');

  if (titleEl) titleEl.textContent = catInfo.name;
  if (subtitleEl) subtitleEl.innerHTML = catInfo.subtitle;
  if (countEl) countEl.textContent = `${filtered.length} ${filtered.length === 1 ? 'opción' : 'opciones'}`;

  const grid = document.getElementById('products-grid');
  if (!grid) return;

  grid.className = 'grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4 items-start';
  grid.innerHTML = filtered.map((product, idx) => {

    const hasPhoto = Boolean(product.image);

    const hasBurgerMaster = Boolean(product.burgerMasterBadge);
    const burgerMasterLogoHTML = hasBurgerMaster
      ? `
        <img
          data-burger-master-logo="${product.id}"
          src="${product.burgerMasterBadge}"
          alt="Logo Burger Master - ${product.name}"
          title="Participante Burger Master"
          onerror="this.style.display='none'"
          class="w-16 h-16 sm:w-20 sm:h-20 object-contain drop-shadow-[0_6px_14px_rgba(0,0,0,0.75)] select-none pointer-events-none transition-transform duration-300 group-hover:scale-105"
        />
      `
      : '';

    const topMediaHTML = hasPhoto
      ? `
        <div class="relative w-full h-52 sm:h-56 shrink-0">
          <div class="w-full h-full bg-charcoal-950 rounded-t-3xl overflow-hidden">
            <img
              src="${product.image}"
              alt="${product.name}"
              onerror="this.closest('.relative').style.display='none'"
              class="w-full h-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-105"
            />
          </div>
          <div class="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-charcoal-900 via-charcoal-900/65 to-transparent pointer-events-none"></div>
          ${hasBurgerMaster ? `<div class="absolute -top-3 -right-2.5 sm:-top-3.5 sm:-right-3 z-20">${burgerMasterLogoHTML}</div>` : ''}
        </div>
      `
      : `
        <div class="relative p-4 pb-1 flex items-start justify-between gap-2">
          <div class="w-12 h-12 rounded-2xl bg-charcoal-800 border border-charcoal-700 flex items-center justify-center text-ember-500 shrink-0 group-hover:scale-105 group-hover:border-ember-500/50 transition-all duration-300">
            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" d="M4 12h16M5 8h14a3 3 0 00-3-3H8a3 3 0 00-3 3zm0 8h14a2 2 0 012 2H3a2 2 0 012-2z"/></svg>
          </div>
          ${hasBurgerMaster ? `<div class="-mt-5 -mr-4 sm:-mt-6 sm:-mr-5 z-20">${burgerMasterLogoHTML}</div>` : ''}
        </div>
      `;

    const cardDelay = Math.min(idx * 35, 220);
    const dirClass = currentSlideDirection === 'left'
      ? 'rdc-in-left'
      : (currentSlideDirection === 'right' ? 'rdc-in-right' : '');
    const cardStyle = currentSlideDirection
      ? `style="animation-delay: ${cardDelay}ms;"`
      : '';

    const isFlipped = flippedCardState.productId === product.id && !flippedCardState.isClosing;

    return `
      <div data-product-scene="${product.id}" ${cardStyle}
        class="${dirClass} rdc-flip-scene ${isFlipped ? 'is-flipped' : ''}">
        <div class="rdc-flip-inner">
          <article onclick="flipProductCard('${product.id}')"
            class="rdc-card-face rdc-card-front relative group bg-charcoal-900 rounded-3xl border border-charcoal-700 hover:border-ember-500/70 shadow-sm hover:shadow-lg transition-all duration-300 min-h-[410px] cursor-pointer">
            <div>
              ${topMediaHTML}
              <div class="${hasPhoto ? 'px-3.5 sm:px-4 pt-2' : 'p-3.5 sm:p-4 pt-2.5'}">
                <h3 class="font-display text-base sm:text-[17px] font-bold text-cream-50 group-hover:text-ember-600 transition-colors duration-300 leading-snug">
                  ${product.name}
                </h3>
                <p class="text-xs text-[#B5ADA0] mt-1 leading-relaxed">
                  ${product.desc}
                </p>
              </div>
            </div>

            <div class="mx-3.5 sm:mx-4 mt-4 mb-3.5 sm:mb-4 pt-3 border-t border-charcoal-700/80 flex items-center justify-between gap-2">
              <div>
                <span class="block text-[10px] uppercase tracking-wider font-semibold text-[#B5ADA0]/80">Precio</span>
                <span class="font-extrabold text-sm sm:text-base text-cream-50">${formatCOP(product.price)}</span>
              </div>

              <button type="button" onclick="event.stopPropagation(); flipProductCard('${product.id}')"
                class="inline-flex items-center gap-1 px-3.5 py-2 rounded-2xl bg-charcoal-800 group-hover:bg-ember-500 text-cream-50 group-hover:text-charcoal-950 border border-charcoal-700 group-hover:border-ember-500 font-bold text-xs transition duration-300 cursor-pointer">
                <span>Elegir</span>
                <span class="text-sm leading-none font-extrabold">+</span>
              </button>
            </div>
          </article>

          ${isFlipped ? buildCardBackHTML(product) : ''}
        </div>
      </div>
    `;
  }).join('');

  applyDesktopGridFlow(grid);

  requestAnimationFrame(() => {
    grid.querySelectorAll('[data-product-scene]').forEach(scene => {
      syncSceneHeight(scene);
    });
  });
}

// =========================================================================
// 6. CARRITO EN 2 PASOS CON GIRO 3D (1: PEDIDO OK + BOTÓN OK | 2: DATOS ENTREGA)
// =========================================================================
let cartStepFlipTimer = null;

function getCartSubtotal() {
  return cart.reduce((acc, item) => acc + item.unitPrice * item.qty, 0);
}

function getCartTotalCount() {
  return cart.reduce((acc, item) => acc + item.qty, 0);
}

function ensureCartStepControls() {
  const panel = document.getElementById('order-panel');
  if (!panel) return null;

  const form = panel.querySelector('#checkout-form');
  if (!form) return null;

  const itemsContainer = panel.querySelector('#cart-items-container');
  const subtotalBox = panel.querySelector('#cart-subtotal')?.closest('div.pt-3\\.5') ||
    Array.from(form.parentElement?.children || []).find(el => el.querySelector('#cart-subtotal'));

  let step1Footer = panel.querySelector('#rdc-step1-footer');
  if (!step1Footer) {
    step1Footer = document.createElement('div');
    step1Footer.id = 'rdc-step1-footer';
    step1Footer.className = 'pt-3 border-t border-charcoal-700 space-y-2.5 rdc-cart-step-content';
    step1Footer.innerHTML = `
      <div class="flex items-center justify-between gap-2 px-3 py-2 rounded-xl bg-emerald-500/10 border border-emerald-500/35 text-emerald-400 text-xs font-bold">
        <span>✓ Pedido listo y verificado</span>
        <span id="rdc-step1-count">0 ítems</span>
      </div>
      <button type="button" id="rdc-confirm-order-ok-btn" onclick="goToDeliveryStep()"
        class="w-full py-3 px-4 rounded-2xl bg-[#16a34a] hover:bg-[#15803d] active:scale-[0.99] text-white font-extrabold text-sm shadow-lg shadow-emerald-600/25 transition duration-200 flex items-center justify-center gap-2 cursor-pointer">
        <span>ok</span>
      </button>
    `;
    if (subtotalBox && subtotalBox.parentElement) {
      subtotalBox.insertAdjacentElement('afterend', step1Footer);
    } else {
      form.insertAdjacentElement('beforebegin', step1Footer);
    }
  }

  let step2Header = panel.querySelector('#rdc-step2-header');
  if (!step2Header) {
    step2Header = document.createElement('div');
    step2Header.id = 'rdc-step2-header';
    step2Header.className = 'hidden items-center justify-between gap-2 pb-2.5 mb-2 border-b border-charcoal-700';
    step2Header.innerHTML = `
      <button type="button" onclick="backToOrderStep()"
        class="inline-flex items-center gap-1.5 text-xs font-bold text-ember-500 hover:text-ember-600 transition duration-200 cursor-pointer">
        <span>← Volver a mi pedido</span>
      </button>
      <span id="rdc-step2-summary" class="text-xs font-extrabold text-cream-50">$0</span>
    `;
    form.insertAdjacentElement('afterbegin', step2Header);
  }

  if (itemsContainer) itemsContainer.classList.add('rdc-cart-step-content');
  if (subtotalBox) subtotalBox.classList.add('rdc-cart-step-content');
  form.classList.add('rdc-cart-step-content');

  return { form, itemsContainer, subtotalBox, step1Footer, step2Header };
}

function applyCartStepView() {
  const refs = ensureCartStepControls();
  if (!refs) return;

  const { form, itemsContainer, subtotalBox, step1Footer, step2Header } = refs;
  const totalCount = getCartTotalCount();
  const subtotal = getCartSubtotal();

  if (cart.length === 0) {
    cartStep = 'order';
  }

  const countBadge = document.getElementById('rdc-step1-count');
  if (countBadge) {
    countBadge.textContent = `${totalCount} ${totalCount === 1 ? 'producto' : 'productos'}`;
  }

  const step2Summary = document.getElementById('rdc-step2-summary');
  if (step2Summary) {
    step2Summary.textContent = `Subtotal: ${formatCOP(subtotal)}`;
  }

  const okBtn = document.getElementById('rdc-confirm-order-ok-btn');
  if (okBtn) {
    okBtn.disabled = cart.length === 0;
    okBtn.classList.toggle('opacity-45', cart.length === 0);
    okBtn.classList.toggle('cursor-not-allowed', cart.length === 0);
    okBtn.classList.toggle('cursor-pointer', cart.length > 0);
  }

  if (cartStep === 'order') {
    if (itemsContainer) itemsContainer.classList.remove('hidden');
    if (subtotalBox) subtotalBox.classList.remove('hidden');
    if (step1Footer) step1Footer.classList.remove('hidden');
    if (form) {
      form.classList.add('hidden');
      form.style.display = 'none';
    }
    if (step2Header) {
      step2Header.classList.add('hidden');
      step2Header.classList.remove('flex');
    }
  } else {
    if (itemsContainer) itemsContainer.classList.add('hidden');
    if (subtotalBox) subtotalBox.classList.add('hidden');
    if (step1Footer) step1Footer.classList.add('hidden');
    if (form) {
      form.classList.remove('hidden');
      form.style.display = '';
    }
    if (step2Header) {
      step2Header.classList.remove('hidden');
      step2Header.classList.add('flex');
    }
  }

  const sheet = form?.parentElement;
  if (sheet) sheet.scrollTop = 0;
}

function resetCartFlipClasses(panel) {
  if (!panel) return;
  panel.classList.remove(
    'is-step-flipping',
    'is-flip-out-forward',
    'is-flip-out-back',
    'is-flip-prep-forward',
    'is-flip-prep-back'
  );
  const sheet = panel.querySelector('.rdc-cart-sheet');
  if (sheet) {
    sheet.style.transition = '';
    sheet.style.transform = '';
  }
}

function triggerCartStepFlip(targetStep) {
  if (cartStep === targetStep) return;
  const panel = document.getElementById('order-panel');
  if (!panel) {
    cartStep = targetStep;
    applyCartStepView();
    return;
  }

  prepareCartModalLayout(panel);
  if (cartStepFlipTimer) {
    clearTimeout(cartStepFlipTimer);
    cartStepFlipTimer = null;
  }

  const isForward = targetStep === 'delivery';
  resetCartFlipClasses(panel);
  panel.classList.add(isForward ? 'is-flip-out-forward' : 'is-flip-out-back');

  cartStepFlipTimer = setTimeout(() => {
    cartStep = targetStep;
    applyCartStepView();

    panel.classList.remove('is-flip-out-forward', 'is-flip-out-back');
    panel.classList.add(isForward ? 'is-flip-prep-forward' : 'is-flip-prep-back');
    void panel.offsetWidth;

    requestAnimationFrame(() => {
      panel.classList.remove('is-flip-prep-forward', 'is-flip-prep-back');
    });

    cartStepFlipTimer = null;
  }, 270);
}

function goToDeliveryStep() {
  if (cart.length === 0) {
    showToast('Agrega al menos un producto primero.', 'error');
    return;
  }
  triggerCartStepFlip('delivery');
}

function backToOrderStep() {
  triggerCartStepFlip('order');
}

function renderCart() {
  const container = document.getElementById('cart-items-container');
  const clearBtn = document.getElementById('clear-cart-btn');
  const subtotalEl = document.getElementById('cart-subtotal');
  const floatingBadge = document.getElementById('floating-cart-badge');

  const subtotal = getCartSubtotal();
  const totalCount = getCartTotalCount();

  if (subtotalEl) subtotalEl.textContent = formatCOP(subtotal);
  if (floatingBadge) floatingBadge.textContent = totalCount;

  if (!container) return;

  if (cart.length === 0) {
    cartStep = 'order';
    if (clearBtn) clearBtn.classList.add('hidden');
    container.innerHTML = `
      <div class="text-center py-6 px-4 bg-charcoal-800 rounded-2xl border border-dashed border-charcoal-700">
        <div class="text-3xl mb-2">🍔</div>
        <p class="text-sm font-bold text-cream-50">Tu pedido está vacío</p>
        <p class="text-xs text-[#B5ADA0] mt-1">Toca <strong class="text-ember-600">"Elegir +"</strong> en cualquier producto de Rústica DC para armar tu domicilio.</p>
      </div>
    `;
  } else {
    if (clearBtn) clearBtn.classList.remove('hidden');
    container.innerHTML = cart.map(item => {
      const details = [];
      if (item.chosenOptions.length > 0) {
        details.push(item.chosenOptions.map(o => o.split(': ')[1] || o).join(' · '));
      }
      if (item.chosenAddons.length > 0) {
        details.push(`+ ${item.chosenAddons.join(', ')}`);
      }

      return `
        <div class="bg-charcoal-800 border border-charcoal-700 rounded-2xl p-3.5">
          <div class="flex items-start justify-between gap-2">
            <div class="flex-1 min-w-0">
              <h5 class="text-xs sm:text-sm font-bold text-cream-50 leading-snug">${item.name}</h5>
              ${details.length > 0 ? `<p class="text-[11px] text-[#B5ADA0] mt-0.5 leading-relaxed">${details.join(' · ')}</p>` : ''}
              ${item.notes ? `<p class="text-[11px] text-ember-600 italic mt-1">Nota: "${item.notes}"</p>` : ''}
            </div>
            <button type="button" onclick="removeCartItem('${item.uid}')" class="text-[#B5ADA0]/60 hover:text-ember-700 p-1 transition cursor-pointer" title="Eliminar">
              <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"/></svg>
            </button>
          </div>

          <div class="mt-3 pt-2.5 border-t border-charcoal-700 flex items-center justify-between">
            <div class="flex items-center bg-charcoal-900 border border-charcoal-700 rounded-xl p-0.5">
              <button type="button" onclick="updateCartItemQty('${item.uid}', -1)" class="w-7 h-7 rounded-lg hover:bg-charcoal-800 font-bold text-sm text-cream-50 flex items-center justify-center cursor-pointer">−</button>
              <span class="w-7 text-center text-xs font-extrabold text-cream-50">${item.qty}</span>
              <button type="button" onclick="updateCartItemQty('${item.uid}', 1)" class="w-7 h-7 rounded-lg hover:bg-charcoal-800 font-bold text-sm text-cream-50 flex items-center justify-center cursor-pointer">+</button>
            </div>
            <span class="font-extrabold text-sm text-ember-600">${formatCOP(item.unitPrice * item.qty)}</span>
          </div>
        </div>
      `;
    }).join('');
  }

  applyCartStepView();
}

function updateCartItemQty(uid, delta) {
  const idx = cart.findIndex(i => i.uid === uid);
  if (idx === -1) return;
  cart[idx].qty += delta;
  if (cart[idx].qty <= 0) cart.splice(idx, 1);
  renderCart();
}

function removeCartItem(uid) {
  cart = cart.filter(i => i.uid !== uid);
  renderCart();
}

function clearCart() {
  cart = [];
  cartStep = 'order';
  renderCart();
  showToast('Pedido vaciado');
}

function ensureCartBackdrop() {
  let backdrop = document.getElementById('rdc-cart-backdrop');
  if (!backdrop) {
    backdrop = document.createElement('div');
    backdrop.id = 'rdc-cart-backdrop';
    backdrop.className = 'hidden';
    backdrop.addEventListener('click', closeCartDrawer);
    document.body.appendChild(backdrop);
  }
  return backdrop;
}

function prepareCartModalLayout(panel) {
  ensureMenuSlideStyles();
  ensureCartBackdrop();
  panel.classList.add('rdc-cart-modal');

  const sheetEl = panel.querySelector('form')?.parentElement || panel.firstElementChild;
  if (sheetEl && sheetEl.parentElement === panel && !sheetEl.classList.contains('rdc-cart-sheet')) {
    sheetEl.classList.add('rdc-cart-sheet');
  }
}

function isCartDrawerOpen() {
  const panel = document.getElementById('order-panel');
  return Boolean(panel && !panel.classList.contains('hidden'));
}

function openCartDrawer() {
  const panel = document.getElementById('order-panel');
  if (!panel) return;

  if (cartStepFlipTimer) {
    clearTimeout(cartStepFlipTimer);
    cartStepFlipTimer = null;
  }

  cartStep = 'order';
  resetCartFlipClasses(panel);
  prepareCartModalLayout(panel);
  applyCartStepView();

  const backdrop = ensureCartBackdrop();
  backdrop.classList.remove('hidden');

  const legacyBackdrop = document.getElementById('cart-drawer-backdrop');
  if (legacyBackdrop) {
    legacyBackdrop.classList.add('hidden');
  }

  panel.classList.remove('hidden', 'lg:hidden', 'lg:block', 'translate-x-full', 'translate-x-0');
  panel.classList.add('flex');
  panel.style.display = 'flex';
  panel.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
}

function closeCartDrawer() {
  const panel = document.getElementById('order-panel');
  if (!panel) return;

  if (cartStepFlipTimer) {
    clearTimeout(cartStepFlipTimer);
    cartStepFlipTimer = null;
  }

  resetCartFlipClasses(panel);
  panel.classList.add('hidden');
  panel.classList.remove('flex');
  panel.style.display = 'none';
  panel.setAttribute('aria-hidden', 'true');

  const backdrop = document.getElementById('rdc-cart-backdrop');
  if (backdrop) {
    backdrop.classList.add('hidden');
  }

  const legacyBackdrop = document.getElementById('cart-drawer-backdrop');
  if (legacyBackdrop) {
    legacyBackdrop.classList.add('hidden');
  }

  const previewModal = document.getElementById('preview-modal');
  const otherOpen = Boolean(previewModal && !previewModal.classList.contains('hidden'));

  if (!otherOpen) {
    document.body.style.overflow = '';
  }
}

function toggleCartDrawer() {
  if (isCartDrawerOpen()) {
    closeCartDrawer();
  } else {
    openCartDrawer();
  }
}

function scrollToOrderPanel() {
  openCartDrawer();
}

// =========================================================================
// 7. FORMA DE PAGO (SOLO QR, TRANSFERENCIA POR LLAVE BRE-B Y LINK DE PAGO)
// =========================================================================
function selectPaymentMethod(method) {
  selectedPaymentMethod = method;

  document.querySelectorAll('.payment-btn').forEach(btn => {
    const isTarget = btn.getAttribute('data-method') === method;

    btn.className = isTarget
      ? 'payment-btn text-left px-3.5 py-2.5 rounded-xl border text-xs font-semibold transition duration-200 flex items-center justify-between gap-2 cursor-pointer border-ember-500 bg-ember-500/15 text-cream-50'
      : 'payment-btn text-left px-3.5 py-2.5 rounded-xl border text-xs font-semibold transition duration-200 flex items-center justify-between gap-2 cursor-pointer border-charcoal-700 bg-charcoal-800 text-[#B5ADA0] hover:bg-charcoal-700/80 hover:text-cream-50';

    const statusLabel = btn.querySelector('[data-role="status"]');
    if (statusLabel) {
      statusLabel.textContent = 'Seleccionado';
      statusLabel.className = isTarget
        ? 'text-[11px] text-ember-600 font-bold'
        : 'text-[11px] opacity-0 pointer-events-none';
    }
  });
}

// =========================================================================
// 8. MENSAJE ESTRUCTURADO PARA CAJA Y ENVÍO POR WHATSAPP
// =========================================================================
function formatOrderItemDetailsForWhatsApp(item) {
  const lines = [];
  const rawOptions = Array.isArray(item.chosenOptions) ? item.chosenOptions : [];

  rawOptions.forEach(entry => {
    const sepIdx = entry.indexOf(':');
    const groupTitle = sepIdx !== -1 ? entry.slice(0, sepIdx).trim() : '';
    const optionValue = sepIdx !== -1 ? entry.slice(sepIdx + 1).trim() : entry.trim();

    if (/t[eé]rmino/i.test(groupTitle) || /3\/4/i.test(optionValue)) {
      if (!optionValue || /3\/4|no aplica/i.test(optionValue)) {
        return;
      }
      lines.push(`   • Término: ${optionValue}`);
      return;
    }

    if (/papas|acompa[ñn]ar/i.test(groupTitle)) {
      if (!optionValue || /solo hamburguesa|no aplica|sin papas/i.test(optionValue)) {
        return;
      }
      const cleanPapas = optionValue.replace(/^con\s+/i, '').trim();
      lines.push(`   • ${cleanPapas}`);
      return;
    }

    if (optionValue) {
      lines.push(`   • ${entry}`);
    }
  });

  if (Array.isArray(item.chosenAddons) && item.chosenAddons.length > 0) {
    lines.push(`   • Adiciones: ${item.chosenAddons.join(', ')}`);
  }

  if (item.notes) {
    lines.push(`   • _Nota ítem: ${item.notes}_`);
  }

  return lines;
}

function buildWhatsAppMessage() {
  const branch = BRANCHES.find(b => b.id === selectedBranchId) || BRANCHES[0];
  const name = document.getElementById('customer-name').value.trim();
  const address = document.getElementById('customer-address').value.trim();
  const neighborhood = document.getElementById('customer-neighborhood').value.trim();
  const phone = document.getElementById('customer-phone').value.trim();
  const notes = document.getElementById('order-notes').value.trim();
  const subtotal = getCartSubtotal();

  const lines = [];
  lines.push(`🍔 *PEDIDO DOMICILIO — RÚSTICA DC* 🔥`);
  lines.push(`🏪 *Sede:* ${branch.name}`);
  lines.push(`────────────────────`);
  lines.push(`*PRODUCTOS:*`);

  cart.forEach((item, index) => {
    lines.push(`${index + 1}. *${item.qty}x ${item.name}* — ${formatCOP(item.unitPrice * item.qty)}`);
    lines.push(...formatOrderItemDetailsForWhatsApp(item));
  });

  lines.push(`────────────────────`);
  lines.push(`💰 *Subtotal productos:* ${formatCOP(subtotal)}`);
  lines.push(`🛵 *Domicilio:* Por confirmar según dirección`);
  lines.push(`────────────────────`);
  lines.push(`📍 *DATOS DE ENTREGA:*`);
  lines.push(`• *Cliente:* ${name}`);
  lines.push(`• *Dirección:* ${address}`);
  lines.push(`• *Barrio / Ref:* ${neighborhood}`);
  lines.push(`• *Celular:* ${phone}`);
  lines.push(`• *Forma de pago:* ${selectedPaymentMethod}`);

  if (notes) {
    lines.push(`• *Obs. general:* ${notes}`);
  }

  lines.push(`────────────────────`);
  lines.push(`Quedo atento a confirmación y valor del envío 🙌`);

  return lines.join(String.fromCharCode(10));
}

function validateOrderBeforeSend() {
  if (cart.length === 0) {
    showToast('Agrega al menos un producto al pedido.', 'error');
    return false;
  }
  const name = document.getElementById('customer-name').value.trim();
  const address = document.getElementById('customer-address').value.trim();
  const neighborhood = document.getElementById('customer-neighborhood').value.trim();
  const phone = document.getElementById('customer-phone').value.trim();

  if (!name || !address || !neighborhood || !phone) {
    showToast('Completa nombre, dirección, barrio y celular.', 'error');
    return false;
  }
  return true;
}

function getWhatsAppOrderUrl() {
  const message = buildWhatsAppMessage();
  const cleanNumber = storeWhatsApp.replace(/\D/g, '');
  return `https://wa.me/${cleanNumber}?text=${encodeURIComponent(message)}`;
}

function handleSendWhatsApp(event) {
  event.preventDefault();
  if (!validateOrderBeforeSend()) return;

  const url = getWhatsAppOrderUrl();
  window.open(url, '_blank', 'noopener,noreferrer');
  showToast('Abriendo WhatsApp con el pedido listo...');
}

// =========================================================================
// 9. MODAL DE VISTA PREVIA DEL MENSAJE
// =========================================================================
function openPreviewMessageModal() {
  if (!validateOrderBeforeSend()) return;
  document.getElementById('preview-message-text').textContent = buildWhatsAppMessage();
  const modal = document.getElementById('preview-modal');
  modal.classList.remove('hidden');
  modal.classList.add('flex');
}

function closePreviewModal() {
  const modal = document.getElementById('preview-modal');
  modal.classList.add('hidden');
  modal.classList.remove('flex');
  if (!isCartDrawerOpen()) {
    document.body.style.overflow = '';
  }
}

async function copyMessageToClipboard() {
  const text = document.getElementById('preview-message-text')?.textContent || '';
  if (!text) return;

  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
    } else {
      const textarea = document.createElement('textarea');
      textarea.value = text;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
    }
    showToast('Mensaje copiado al portapapeles');
  } catch (err) {
    showToast('No se pudo copiar el mensaje', 'error');
  }
}

function sendDirectlyFromPreview() {
  const url = getWhatsAppOrderUrl();
  closePreviewModal();
  window.open(url, '_blank', 'noopener,noreferrer');
}

['product-modal', 'preview-modal'].forEach(modalId => {
  const modalEl = document.getElementById(modalId);
  if (!modalEl) return;
  modalEl.addEventListener('click', (e) => {
    if (e.target.id === modalId) {
      if (modalId === 'product-modal') closeProductModal();
      if (modalId === 'preview-modal') closePreviewModal();
    }
  });
});

document.addEventListener('click', (e) => {
  const panel = document.getElementById('order-panel');
  if (!panel || !isCartDrawerOpen()) return;
  if (e.target === panel) {
    closeCartDrawer();
  }
});

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    if (flippedCardState.productId) {
      closeFlippedCard();
    } else if (isCartDrawerOpen()) {
      closeCartDrawer();
    }
  }
});

window.addEventListener('resize', () => {
  const grid = document.getElementById('products-grid');
  if (grid) applyDesktopGridFlow(grid);
  const currentId = flippedCardState.productId;
  if (currentId) {
    const scene = document.querySelector(`[data-product-scene="${currentId}"]`);
    if (scene) syncSceneHeight(scene);
  }
});

// =========================================================================
// 10. HERO: IMAGEN QUIETA Y DIFUMINACIÓN PROGRESIVA AL HACER SCROLL
// =========================================================================
let rdcHeroSection = null;
let rdcHeroBgEl = null;
let rdcHeroShadowEl = null;
let rdcHeroScrollRaf = null;

function detectHeroSection() {
  const explicit = [
    document.getElementById('hero-section'),
    document.getElementById('hero'),
    document.querySelector('[data-hero]'),
    document.querySelector('section.hero'),
    document.querySelector('header.hero')
  ].filter(Boolean);
  if (explicit.length) return explicit[0];

  // Buscar solo una sección o bloque que NO sea el contenedor principal de la app ni el menú
  const menuSection = document.getElementById('menu-section') || document.getElementById('products-grid');
  const sections = Array.from(document.querySelectorAll('section, header'));
  for (const sec of sections) {
    if (menuSection && (sec === menuSection || sec.contains(menuSection))) continue;
    if (sec.querySelector('#products-grid') || sec.querySelector('#category-tabs')) continue;
    const rect = sec.getBoundingClientRect();
    const cs = window.getComputedStyle(sec);
    const hasImg = Boolean(sec.querySelector('img'));
    const hasBg = cs.backgroundImage && cs.backgroundImage !== 'none';
    if ((hasImg || hasBg) && rect.height >= 180 && rect.height <= window.innerHeight * 1.15) {
      return sec;
    }
  }
  return null;
}

function initHeroBlurOnScroll() {
  const hero = detectHeroSection();
  if (!hero) return;

  rdcHeroSection = hero;
  const img = hero.querySelector('img');
  if (img) {
    rdcHeroBgEl = img;
    rdcHeroBgEl.classList.add('rdc-hero-blur-target');
    const parent = img.parentElement;
    if (parent && !parent.querySelector('.rdc-hero-scroll-shadow')) {
      const pStyle = window.getComputedStyle(parent);
      if (pStyle.position === 'static') {
        parent.style.position = 'relative';
      }
      const veil = document.createElement('div');
      veil.className = 'rdc-hero-scroll-shadow';
      parent.appendChild(veil);
      rdcHeroShadowEl = veil;
    }
  }

  applyHeroScrollBlur();
}

function applyHeroScrollBlur() {
  rdcHeroScrollRaf = null;
  if (!rdcHeroSection) return;

  const rect = rdcHeroSection.getBoundingClientRect();
  const h = Math.max(rdcHeroSection.offsetHeight || 400, 1);
  const scrolled = Math.max(0, -rect.top);

  // Sin scroll (arriba del todo): 100% igual al estado original
  if (scrolled <= 1) {
    if (rdcHeroBgEl) {
      rdcHeroBgEl.style.filter = '';
      rdcHeroBgEl.style.opacity = '';
      rdcHeroBgEl.style.transform = '';
    }
    if (rdcHeroShadowEl) {
      rdcHeroShadowEl.style.opacity = '0';
    }
    return;
  }

  const ratio = Math.min(1, scrolled / (h * 0.75));
  const blurVal = (ratio * 10).toFixed(2);
  const opacityVal = Math.max(0.15, 1 - ratio * 0.75).toFixed(3);

  if (rdcHeroBgEl) {
    // Mantiene la imagen quieta compensando el scroll y aplica difuminación progresiva
    rdcHeroBgEl.style.transform = `translate3d(0, ${scrolled.toFixed(1)}px, 0)`;
    rdcHeroBgEl.style.filter = `blur(${blurVal}px)`;
    rdcHeroBgEl.style.opacity = opacityVal;
  }

  if (rdcHeroShadowEl) {
    rdcHeroShadowEl.style.opacity = Math.min(1, ratio * 1.15).toFixed(3);
  }
}

function onHeroScrollTick() {
  if (!rdcHeroScrollRaf) {
    rdcHeroScrollRaf = requestAnimationFrame(applyHeroScrollBlur);
  }
}

window.addEventListener('scroll', onHeroScrollTick, { passive: true });

window.addEventListener('DOMContentLoaded', () => {
  ensureMenuSlideStyles();
  ensureCartBackdrop();
  const panel = document.getElementById('order-panel');
  if (panel) {
    prepareCartModalLayout(panel);
    ensureCartStepControls();
    panel.classList.add('hidden');
    panel.style.display = 'none';
  }
  syncBranchLabel();
  renderCategoryTabs();
  renderProducts();
  renderCart();
  initHeroBlurOnScroll();
});
