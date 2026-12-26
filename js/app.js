/**
 * SWATHI PICKLES - CORE APPLICATION & PAGE ROUTER
 * Handles Page Navigation (Home, About, Pickles, Contact), Cart, WhatsApp Orders,
 * Dynamic Weight Pricing, and Modals.
 */

// Application State
let cart = JSON.parse(localStorage.getItem('swathi_pickles_cart')) || [];
let activeCategory = 'all';
let searchQuery = '';
const selectedWeights = {};
const selectedVariants = {};
let initialCheckoutFormHtml = '';
let lastOrderDetails = null;
let pendingWhatsAppRedirectTimer = null;
const FLAT_DELIVERY_CHARGE = 100;
const DELIVERY_TIME_LABEL = 'Up to 24 hours (1 day)';

function isProductAvailable(product) {
  return !(product && product.inStock === false);
}

function pruneUnavailableCartItems(showNotice = false) {
  if (typeof PRODUCTS === 'undefined' || !Array.isArray(cart) || cart.length === 0) return [];
  const removed = [];
  cart = cart.filter(item => {
    const product = PRODUCTS.find(p => p.id === item.productId);
    if (product && !isProductAvailable(product)) {
      removed.push(item.name || product.name);
      return false;
    }
    return true;
  });
  if (removed.length > 0) {
    saveCart();
    updateCartBadge();
    if (showNotice) {
      const uniqueNames = Array.from(new Set(removed)).join(', ');
      showToast(`Removed unavailable item(s) from cart: ${uniqueNames}`);
    }
  }
  return removed;
}

function isFreeDeliveryItem(item) {
  if (!item) return false;
  if (item.freeDelivery) return true;
  if (typeof PRODUCTS !== 'undefined') {
    const prod = PRODUCTS.find(p => p.id === item.productId);
    if (prod && prod.freeDelivery) return true;
  }
  return false;
}

function formatDeliveryFee(fee) {
  return fee === 0 ? 'FREE (₹0)' : `₹${fee}`;
}

function getOrderTotals() {
  const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const hasPaidDeliveryItem = cart.some(item => !isFreeDeliveryItem(item));
  const deliveryFee = subtotal > 0 && hasPaidDeliveryItem ? FLAT_DELIVERY_CHARGE : 0;
  const finalTotal = subtotal + deliveryFee;
  return { subtotal, deliveryFee, finalTotal };
}

// Initialize on DOM loaded
document.addEventListener('DOMContentLoaded', () => {
  pruneUnavailableCartItems(true);
  initProducts();
  applyAvailabilityBadges();
  initCategoryListeners();
  initSearchListener();
  initCartListeners();
  initMobileNavListeners();
  initCheckoutListeners();
  updateCartBadge();
  initContactForms();
  initPageRouter();
});

/**
 * Clean Single-Page Navigation Router (keeps canonical root URL clean for SEO)
 */
function navigateToPage(pageName) {
  const sectionMap = {
    home: 'hero',
    pickles: 'pickles-section',
    about: 'about-section',
    faq: 'faq-section',
    contact: 'contact-section'
  };
  const targetId = sectionMap[pageName] || pageName;
  const targetEl = document.getElementById(targetId);

  if (targetEl) {
    targetEl.scrollIntoView({ behavior: 'smooth' });
  } else if (pageName === 'pickles' && document.getElementById('menu-list-container')) {
    document.getElementById('menu-list-container').scrollIntoView({ behavior: 'smooth' });
  } else if (pageName === 'pickles') {
    window.location.href = '/menu';
  } else {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  if (pageName === 'pickles') {
    renderProducts();
  }
}

function initPageRouter() {
  // Support ?q= search query parameter (for Schema.org SearchAction)
  const params = new URLSearchParams(window.location.search);
  const queryParam = params.get('q');
  if (queryParam) {
    searchQuery = queryParam.trim();
    const searchEl = document.getElementById('search-input');
    if (searchEl) searchEl.value = searchQuery;
    renderProducts();
  }

  // Only scroll if user explicitly navigated with a hash
  const hash = window.location.hash.replace('#', '').toLowerCase();
  if (hash) {
    const targetEl = document.getElementById(hash);
    if (targetEl) {
      setTimeout(() => targetEl.scrollIntoView({ behavior: 'smooth' }), 150);
    } else if (['about', 'pickles', 'contact', 'faq'].includes(hash)) {
      navigateToPage(hash);
    }
  }
}

/**
 * SPLASH SCREEN - Auto-dismiss after 2.5s, also manually skippable
 */
function hideSplashScreen() {
  const splash = document.getElementById('opening-splash');
  if (!splash || splash.classList.contains('splash-hidden')) return;
  
  // Immediately kill pointer events so the page is usable right away
  splash.style.pointerEvents = 'none';
  splash.classList.add('splash-hidden');
  
  // Force display:none after transition ends (700ms safety net)
  setTimeout(() => {
    splash.style.display = 'none';
    splash.setAttribute('aria-hidden', 'true');
  }, 700);
}

// Auto-hide splash after 2.5 seconds
setTimeout(hideSplashScreen, 2500);

/**
 * Initialize default weight for each product
 */
function initProducts() {
  PRODUCTS.forEach(p => {
    if (!selectedWeights[p.id]) {
      selectedWeights[p.id] = p.weights[0].weight;
    }
  });
  renderProducts();
}

/**
 * Render Product Grid in Pickles page
 */
function renderProducts() {
  const container = document.getElementById('products-grid');
  if (!container) return;

  const filtered = PRODUCTS.filter(product => {
    const matchesCategory = 
      activeCategory === 'all' || 
      product.category === activeCategory ||
      (activeCategory === 'veg' && product.type === 'veg') ||
      (activeCategory === 'non-veg' && product.type === 'non-veg');

    const matchesSearch = 
      product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.regionalName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.shortDesc.toLowerCase().includes(searchQuery.toLowerCase());

    return matchesCategory && matchesSearch;
  });

  if (filtered.length === 0) {
    container.innerHTML = `
      <div class="col-span-full text-center py-12 bg-white rounded-2xl border border-dashed border-[#E5D9C5]">
        <div class="text-4xl mb-3">🏺</div>
        <h3 class="text-lg font-bold text-stone-800 font-serif-brand">No Items Found</h3>
        <p class="text-stone-500 text-xs mt-1">Try a different search term or category filter.</p>
        <button onclick="resetFilters()" class="mt-4 btn-ref-orange text-xs">View All Products</button>
      </div>
    `;
    return;
  }

  container.innerHTML = filtered.map(product => {
    const currentWeightStr = selectedWeights[product.id] || product.weights[0].weight;
    const currentWeightObj = product.weights.find(w => w.weight === currentWeightStr) || product.weights[0];
    const discountPercent = Math.round(((currentWeightObj.originalPrice - currentWeightObj.price) / currentWeightObj.originalPrice) * 100);
    const available = isProductAvailable(product);

    const spiceChillies = Array.from({ length: 3 }, (_, i) => 
      `<span class="${i < product.spiceLevel ? 'text-red-600' : 'text-stone-300'} text-xs">🌶️</span>`
    ).join('');

    return `
      <div class="product-card group relative ${available ? '' : 'opacity-90'}" data-id="${product.id}">
        <!-- Image & Badges Container -->
        <div class="relative overflow-hidden aspect-[4/3] bg-stone-100 cursor-pointer" onclick="openQuickView('${product.id}')">
          ${product.image ? `<img 
            src="${product.image}" 
            alt="${product.name}" 
            class="w-full h-full object-cover img-zoom ${available ? '' : 'opacity-60 grayscale-[35%]'}"
            loading="lazy"
          />` : `<div class="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-amber-50 to-orange-100 text-amber-900 p-4 text-center">
            <i class="fa-solid fa-jar text-3xl text-[#D32F2F]/70 mb-2"></i>
            <span class="text-xs font-bold uppercase tracking-wider text-stone-600">Photo Coming Soon</span>
          </div>`}
          <div class="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
            <span class="bg-white/95 text-stone-900 font-bold px-3 py-1.5 rounded-full text-xs shadow-md flex items-center gap-1.5">
              <i class="fa-solid fa-eye text-[#F28C28]"></i> Quick View
            </span>
          </div>

          <!-- Badges -->
          <div class="absolute top-2.5 left-2.5 flex flex-col gap-1 z-10">
            ${!available ? `
              <span class="bg-[#B52222] text-white font-bold px-2 py-0.5 rounded-full text-[10px] shadow tracking-wide">
                Not Available
              </span>
            ` : (product.badge ? `
              <span class="bg-[#FFC928] text-stone-900 font-bold px-2 py-0.5 rounded-full text-[10px] shadow tracking-wide">
                ${product.badge}
              </span>
            ` : '')}
          </div>

          <!-- Veg / Non-Veg Indicator -->
          <div class="absolute top-2.5 right-2.5 z-10 bg-white/90 p-1.5 rounded shadow">
            <div class="${product.type === 'veg' ? 'veg-indicator' : 'non-veg-indicator'}"></div>
          </div>
        </div>

        <!-- Product Body -->
        <div class="p-4 flex-1 flex flex-col justify-between">
          <div>
            <!-- Header & Rating -->
            <div class="flex items-center justify-end text-xs text-stone-500 mb-1">
              <div class="flex items-center gap-1 bg-[#FFF9E5] px-2 py-0.5 rounded-full border border-[#FBEABA]">
                <i class="fa-solid fa-star text-[#FFC928] text-[10px]"></i>
                <span class="font-bold text-stone-800 text-[11px]">${product.rating}</span>
              </div>
            </div>

            <!-- Name -->
            <h3 class="font-serif-brand font-bold text-base text-stone-900 group-hover:text-[#26502B] transition-colors leading-tight mb-1">
              ${product.name}
            </h3>

            <!-- Spice Level -->
            <div class="flex items-center gap-2 mb-2">
              <span class="text-[10px] font-bold text-stone-500">Spice:</span>
              <div class="flex items-center gap-0.5">${spiceChillies}</div>
            </div>

            <p class="text-xs text-stone-600 line-clamp-2 leading-relaxed mb-3">
              ${product.shortDesc}
            </p>
          </div>

          <!-- Weight Selector & Action Area -->
          <div class="pt-3 border-t border-stone-100">
            <div class="mb-2.5">
              <span class="text-[10px] font-bold text-stone-500 block mb-1">Select Weight:</span>
              <div class="flex items-center gap-1.5 flex-wrap">
                ${product.weights.map(w => `
                  <button 
                    type="button"
                    class="weight-pill ${w.weight === currentWeightStr ? 'active' : ''}" 
                    onclick="selectWeight('${product.id}', '${w.weight}')"
                  >
                    ${w.weight}
                  </button>
                `).join('')}
              </div>
            </div>

            <!-- Price & Add Button -->
            <div class="flex items-center justify-between gap-2 mt-2">
              <div>
                <div class="flex items-baseline gap-1">
                  <span class="text-lg font-extrabold text-[#26502B] font-cinzel">₹${currentWeightObj.price}</span>
                  ${currentWeightObj.originalPrice > currentWeightObj.price ? `<span class="text-xs text-stone-400 line-through">₹${currentWeightObj.originalPrice}</span>` : ''}
                </div>
              </div>

              ${available ? `
                <button 
                  type="button"
                  onclick="addToCart('${product.id}')"
                  class="btn-ref-orange text-xs !py-1.5 !px-3 whitespace-nowrap flex items-center gap-1.5"
                  title="Add to Cart"
                >
                  <i class="fa-solid fa-bag-shopping text-xs"></i>
                  <span>ORDER</span>
                </button>
              ` : `
                <button 
                  type="button"
                  disabled
                  class="text-xs py-1.5 px-3 rounded-full bg-stone-200 text-stone-500 font-bold whitespace-nowrap flex items-center gap-1.5 cursor-not-allowed"
                  title="Currently Not Available"
                >
                  <span>Not Available</span>
                </button>
              `}
            </div>
          </div>
        </div>
      </div>
    `;
  }).join('');
}

function selectWeight(productId, weight) {
  selectedWeights[productId] = weight;
  renderProducts();
}

function setCategory(category) {
  activeCategory = category;
  
  document.querySelectorAll('.category-tab-btn').forEach(btn => {
    if (btn.getAttribute('data-cat') === category) {
      btn.classList.add('bg-[#26502B]', 'text-white', 'shadow-sm');
      btn.classList.remove('bg-white', 'text-stone-700');
    } else {
      btn.classList.remove('bg-[#26502B]', 'text-white', 'shadow-sm');
      btn.classList.add('bg-white', 'text-stone-700');
    }
  });

  renderProducts();
}

function resetFilters() {
  activeCategory = 'all';
  searchQuery = '';
  const searchInput = document.getElementById('search-input');
  if (searchInput) searchInput.value = '';
  setCategory('all');
}

function initCategoryListeners() {
  document.querySelectorAll('.category-tab-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const cat = btn.getAttribute('data-cat');
      setCategory(cat);
    });
  });
}

function initSearchListener() {
  const searchInput = document.getElementById('search-input');
  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      searchQuery = e.target.value.trim();
      renderProducts();
    });
  }
}

/**
 * Cart Functionality
 */
function addToCart(productId, customWeight = null, customQty = 1, customVariant = '', openDrawer = true) {
  const product = PRODUCTS.find(p => p.id === productId);
  if (!product) return;
  if (!isProductAvailable(product)) {
    showToast(`${product.name} is currently not available.`);
    return;
  }

  const chosenWeightStr = customWeight || selectedWeights[productId] || product.weights[0].weight;
  const weightObj = product.weights.find(w => w.weight === chosenWeightStr) || product.weights[0];
  const variantConfig = getProductVariantConfig(product);
  const chosenVariant = customVariant || (variantConfig ? (selectedVariants[productId] || variantConfig.options[0]) : '');

  const cartItemId = chosenVariant ? `${productId}_${chosenWeightStr}_${chosenVariant}` : `${productId}_${chosenWeightStr}`;
  const existingIndex = cart.findIndex(item => item.id === cartItemId);

  if (existingIndex > -1) {
    cart[existingIndex].quantity += customQty;
  } else {
    cart.push({
      id: cartItemId,
      productId: product.id,
      name: product.name,
      regionalName: product.regionalName,
      image: product.image,
      weight: chosenWeightStr,
      variant: chosenVariant,
      price: weightObj.price,
      originalPrice: weightObj.originalPrice,
      quantity: customQty,
      type: product.type,
      freeDelivery: Boolean(product.freeDelivery)
    });
  }

  saveCart();
  updateCartBadge();
  const variantSuffix = chosenVariant ? ` · ${chosenVariant}` : '';
  showToast(`Added ${product.name} (${chosenWeightStr}${variantSuffix}) to cart! 🏺`);
  if (openDrawer) {
    openCartDrawer();
  }
}

function buyNowItem(productId, weight, qty, variant = '') {
  const product = typeof PRODUCTS !== 'undefined' ? PRODUCTS.find(p => p.id === productId) : null;
  if (product && !isProductAvailable(product)) {
    showToast(`${product.name} is currently not available.`);
    return;
  }
  addToCart(productId, weight, qty, variant, true);
  closeQuickView();
}

function updateCartItemOption(cartItemId, newWeight, newVariant) {
  const itemIndex = cart.findIndex(i => i.id === cartItemId);
  if (itemIndex === -1) return;

  const current = cart[itemIndex];
  const product = typeof PRODUCTS !== 'undefined' ? PRODUCTS.find(p => p.id === current.productId) : null;
  if (!product) return;

  const chosenWeight = newWeight !== undefined ? newWeight : current.weight;
  const weightObj = product.weights.find(w => w.weight === chosenWeight) || product.weights[0];
  const chosenVariant = newVariant !== undefined ? newVariant : (current.variant || '');
  const nextId = chosenVariant ? `${product.id}_${weightObj.weight}_${chosenVariant}` : `${product.id}_${weightObj.weight}`;

  const duplicateIndex = cart.findIndex((i, idx) => idx !== itemIndex && i.id === nextId);
  if (duplicateIndex > -1) {
    cart[duplicateIndex].quantity += current.quantity;
    cart.splice(itemIndex, 1);
  } else {
    current.id = nextId;
    current.weight = weightObj.weight;
    current.variant = chosenVariant;
    current.price = weightObj.price;
    current.originalPrice = weightObj.originalPrice;
  }

  saveCart();
  renderCartDrawer();
  updateCartBadge();
}

function updateCartQuantity(cartItemId, delta) {
  const itemIndex = cart.findIndex(i => i.id === cartItemId);
  if (itemIndex === -1) return;

  cart[itemIndex].quantity += delta;
  if (cart[itemIndex].quantity <= 0) {
    cart.splice(itemIndex, 1);
  }

  saveCart();
  renderCartDrawer();
  updateCartBadge();
}

function removeCartItem(cartItemId) {
  cart = cart.filter(i => i.id !== cartItemId);
  saveCart();
  renderCartDrawer();
  updateCartBadge();
  showToast('Item removed from cart.');
}

function saveCart() {
  localStorage.setItem('swathi_pickles_cart', JSON.stringify(cart));
}

function updateCartBadge() {
  const totalCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const badges = document.querySelectorAll('.cart-count-badge');
  badges.forEach(badge => {
    badge.textContent = totalCount;
    if (totalCount > 0) {
      badge.classList.remove('hidden');
    } else {
      badge.classList.add('hidden');
    }
  });
}

function initCartListeners() {
  const cartTriggerBtns = document.querySelectorAll('.cart-open-trigger');
  const cartCloseBtns = document.querySelectorAll('.cart-close-trigger');
  const overlay = document.getElementById('cart-drawer-overlay');

  cartTriggerBtns.forEach(btn => {
    btn.addEventListener('click', openCartDrawer);
  });

  cartCloseBtns.forEach(btn => {
    btn.addEventListener('click', closeCartDrawer);
  });

  if (overlay) {
    overlay.addEventListener('click', (e) => {
      if (e.target === overlay) {
        closeCartDrawer();
      }
    });
  }
}

function openCartDrawer() {
  const overlay = document.getElementById('cart-drawer-overlay');
  if (overlay) {
    closeMobileMenu();
    overlay.classList.add('open');
    document.body.style.overflow = 'hidden';
    renderCartDrawer();
  }
}

function closeCartDrawer() {
  const overlay = document.getElementById('cart-drawer-overlay');
  if (overlay) {
    overlay.classList.remove('open');
    if (!document.getElementById('mobile-nav-menu')?.classList.contains('open')) {
      document.body.style.overflow = '';
    }
  }
}

function renderCartDrawer() {
  const itemsContainer = document.getElementById('cart-drawer-items');
  const summaryContainer = document.getElementById('cart-drawer-summary');
  if (!itemsContainer || !summaryContainer) return;

  if (cart.length === 0) {
    itemsContainer.innerHTML = `
      <div class="h-full flex flex-col items-center justify-center text-center p-8">
        <div class="w-16 h-16 bg-[#FFF9E5] rounded-full flex items-center justify-center text-3xl mb-3 border border-[#FFC928]/60">
          🏺
        </div>
        <h4 class="font-serif-brand font-bold text-lg text-stone-800">Your Basket is Empty</h4>
        <p class="text-stone-500 text-xs mt-1 max-w-xs">Explore our authentic Tenali Vari pickles, karam podis & masalas.</p>
        <button onclick="closeCartDrawer(); navigateToPage('pickles');" class="mt-5 btn-ref-orange text-xs">
          Browse Pickles Menu
        </button>
      </div>
    `;
    summaryContainer.classList.add('hidden');
    return;
  }

  summaryContainer.classList.remove('hidden');

  const { subtotal, deliveryFee, finalTotal } = getOrderTotals();

  itemsContainer.innerHTML = `
    <!-- Items List -->
    <div class="space-y-2.5">
      ${cart.map(item => {
        const product = typeof PRODUCTS !== 'undefined' ? PRODUCTS.find(p => p.id === item.productId) : null;
        const variantConfig = product ? getProductVariantConfig(product) : null;
        const safeId = item.id.replace(/'/g, "\\'");

        const weightControl = product && product.weights.length > 1
          ? `<select aria-label="Select weight" onchange="updateCartItemOption('${safeId}', this.value, undefined)" class="bg-white border border-stone-200 px-1.5 py-0.5 rounded text-[10px] font-semibold text-stone-700 cursor-pointer focus:outline-none focus:border-[#477A36]">
              ${product.weights.map(w => `<option value="${w.weight}" ${w.weight === item.weight ? 'selected' : ''}>${w.weight}</option>`).join('')}
            </select>`
          : `<span class="bg-white border border-stone-200 px-1.5 py-0.5 rounded text-[10px] font-semibold text-stone-700">${item.weight}</span>`;

        const variantControl = variantConfig
          ? `<select aria-label="Select style" onchange="updateCartItemOption('${safeId}', undefined, this.value)" class="bg-white border border-stone-200 px-1.5 py-0.5 rounded text-[10px] font-medium text-stone-600 cursor-pointer focus:outline-none focus:border-[#477A36]">
              ${variantConfig.options.map(opt => `<option value="${opt}" ${opt === item.variant ? 'selected' : ''}>${opt}</option>`).join('')}
            </select>`
          : (item.variant ? `<span class="bg-white border border-stone-200 px-1.5 py-0.5 rounded text-[10px] font-medium text-stone-600">${item.variant}</span>` : '');

        return `
        <div class="flex items-center gap-3 p-2.5 bg-stone-50 rounded-xl border border-stone-200">
          <div class="w-11 h-11 rounded-xl border border-[#E8DCC9] bg-[#FFF9EE] flex items-center justify-center flex-shrink-0" aria-hidden="true">
            <div class="${item.type === 'veg' ? 'veg-indicator' : 'non-veg-indicator'}"></div>
          </div>
          <div class="flex-1 min-w-0">
            <h5 class="font-serif-brand font-bold text-xs text-stone-900 truncate">${item.name}</h5>
            <div class="flex items-center flex-wrap gap-1.5 text-xs text-stone-500 mt-1">
              ${weightControl}
              ${variantControl}
              <span class="font-bold text-[#26502B] font-cinzel">₹${item.price}</span>
            </div>
            <div class="flex items-center gap-2 mt-1.5">
              <div class="flex items-center border border-stone-300 rounded bg-white">
                <button type="button" onclick="updateCartQuantity('${safeId}', -1)" class="px-2 py-0.5 text-stone-600 hover:text-stone-900 text-xs font-bold">-</button>
                <span class="px-2 py-0.5 text-xs font-bold text-stone-800">${item.quantity}</span>
                <button type="button" onclick="updateCartQuantity('${safeId}', 1)" class="px-2 py-0.5 text-stone-600 hover:text-stone-900 text-xs font-bold">+</button>
              </div>
              <button type="button" onclick="removeCartItem('${safeId}')" class="text-[11px] text-red-500 hover:text-red-700 font-medium ml-auto">
                Remove
              </button>
            </div>
          </div>
        </div>
        `;
      }).join('')}
    </div>
  `;

  summaryContainer.innerHTML = `
    <!-- Subtotal -->
    <div class="space-y-1 text-xs text-stone-600 pb-2 border-b border-stone-200">
      <div class="flex justify-between">
        <span>Items Subtotal:</span>
        <span class="font-bold text-stone-800">₹${subtotal}</span>
      </div>
      <div class="flex justify-between">
        <span>Delivery Charges:</span>
        <span class="${deliveryFee === 0 ? 'text-[#0E5D44] font-bold' : 'text-stone-800 font-semibold'}">
          ${formatDeliveryFee(deliveryFee)}
        </span>
      </div>
    </div>

    <!-- Grand Total -->
    <div class="flex justify-between items-baseline py-2.5 text-stone-900">
      <span class="font-serif-brand font-bold text-sm">Grand Total:</span>
      <span class="font-cinzel font-extrabold text-xl text-[#26502B]">₹${finalTotal}</span>
    </div>

    <!-- Actions -->
    <div class="space-y-2">
      <button 
        type="button" 
        onclick="openCheckoutModal()" 
        class="w-full btn-ref-orange !py-2.5 justify-center text-xs font-bold shadow-md"
      >
        <i class="fa-solid fa-bag-shopping text-xs"></i>
        <span>Proceed to Checkout &amp; Pay</span>
      </button>
    </div>
  `;
}

function buildWhatsAppUrl(message) {
  const digits = BRAND_CONFIG.whatsappNumber.replace(/[^0-9]/g, '');
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}

let autoWhatsAppCancelled = false;

function cancelAutoWhatsAppRedirect() {
  autoWhatsAppCancelled = true;
  if (pendingWhatsAppRedirectTimer) {
    clearTimeout(pendingWhatsAppRedirectTimer);
    pendingWhatsAppRedirectTimer = null;
  }
}

function openWhatsAppUrl(url, fallbackDelayMs = 350, waitPromise = null) {
  const win = window.open(url, '_blank', 'noopener,noreferrer');
  if (!win && fallbackDelayMs !== null) {
    cancelAutoWhatsAppRedirect();
    autoWhatsAppCancelled = false;
    const minDelay = new Promise((resolve) => {
      pendingWhatsAppRedirectTimer = setTimeout(() => {
        pendingWhatsAppRedirectTimer = null;
        resolve();
      }, fallbackDelayMs);
    });
    if (waitPromise && typeof waitPromise.then === 'function') {
      const maxWaitMs = Math.max(fallbackDelayMs, 2600);
      const maxCap = new Promise((resolve) => setTimeout(resolve, maxWaitMs));
      Promise.all([minDelay, Promise.race([waitPromise, maxCap])]).then(() => {
        if (!autoWhatsAppCancelled) {
          window.location.href = url;
        }
      });
    } else {
      minDelay.then(() => {
        if (!autoWhatsAppCancelled) {
          window.location.href = url;
        }
      });
    }
  }
  return Boolean(win);
}

function postEmailJson(url, payload, headers, extraOptions = {}) {
  return fetch(url, Object.assign({
    method: 'POST',
    keepalive: true,
    headers,
    body: JSON.stringify(payload)
  }, extraOptions))
    .then(async (res) => {
      let data = null;
      try {
        data = await res.json();
      } catch (err) {}
      if (!res.ok || (data && (data.status === 'error' || data.success === false || data.success === 'false'))) {
        console.warn('Order alert email notice:', (data && data.message) || res.status);
        return false;
      }
      return true;
    })
    .catch((err) => {
      console.warn('Order alert email failed:', err);
      return false;
    });
}

function sendEmailAlert(payload) {
  if (typeof fetch !== 'function') {
    return Promise.resolve(false);
  }
  const appsScriptUrl = (BRAND_CONFIG.appsScriptUrl || '').trim();
  if (appsScriptUrl) {
    const body = Object.assign({ _template: 'table', _captcha: 'false' }, payload);
    return postEmailJson(appsScriptUrl, body, { 'Content-Type': 'text/plain;charset=utf-8' }, { redirect: 'follow' });
  }

  const web3Key = (BRAND_CONFIG.web3formsAccessKey || '').trim();
  if (web3Key) {
    const w3Body = Object.assign({}, payload, {
      access_key: web3Key,
      subject: payload._subject || `New Notification - ${BRAND_CONFIG.fullName}`,
      from_name: payload.Customer_Name ? `${payload.Customer_Name} via ${BRAND_CONFIG.name}` : `${BRAND_CONFIG.fullName} Website`
    });
    if (payload._replyto) w3Body.replyto = payload._replyto;
    delete w3Body._template;
    delete w3Body._captcha;
    delete w3Body._subject;
    delete w3Body._replyto;
    delete w3Body.emailStage;
    delete w3Body.sendCustomerConfirmation;
    return postEmailJson('https://api.web3forms.com/submit', w3Body, {
      'Content-Type': 'application/json',
      'Accept': 'application/json'
    });
  }

  if (!BRAND_CONFIG.orderAlertEmail) {
    return Promise.resolve(false);
  }
  const body = Object.assign({ _template: 'table', _captcha: 'false' }, payload);
  return postEmailJson(
    `https://formsubmit.co/ajax/${encodeURIComponent(BRAND_CONFIG.orderAlertEmail)}`,
    body,
    { 'Content-Type': 'application/json', 'Accept': 'application/json' }
  );
}

/**
 * WhatsApp Order Message Generator
 */
function checkoutViaWhatsApp() {
  pruneUnavailableCartItems(true);
  if (cart.length === 0) {
    showToast('Your basket is empty!');
    return;
  }

  const { subtotal, deliveryFee, finalTotal } = getOrderTotals();

  let message = `🌶️ *ORDER REQUEST: SWATHI PICKLES* 🌶️\n`;
  message += `_Tenali Vari Authentic Andhra Pickles & Podis_\n`;
  message += `_Sujatha Nagar, Visakhapatnam_\n\n`;
  message += `*Items Ordered:*\n`;

  const itemsText = cart.map((item, index) => {
    const optLabel = item.variant ? `${item.weight} • ${item.variant}` : item.weight;
    message += `${index + 1}. *${item.name}* (${optLabel})\n   Qty: ${item.quantity} × ₹${item.price} = ₹${item.quantity * item.price}\n`;
    return `${index + 1}. ${item.name} (${optLabel}) x ${item.quantity} = Rs. ${item.price * item.quantity}`;
  }).join('\n');

  message += `\n--------------------------------\n`;
  message += `Subtotal: ₹${subtotal}\n`;
  message += `Delivery Charges: ${formatDeliveryFee(deliveryFee)}\n`;
  message += `*TOTAL PAYABLE: ₹${finalTotal}*\n`;
  message += `Estimated Delivery: ${DELIVERY_TIME_LABEL} from order confirmation\n`;
  message += `--------------------------------\n`;
  message += `Pay Online (Razorpay): ${BRAND_CONFIG.razorpayLink}\n\n`;
  message += `Please confirm my order dispatch. Thank you! 🙏`;

  const emailPromise = sendEmailAlert({
    _subject: `WhatsApp Cart Order Request - Rs. ${finalTotal}`,
    Order_Source: 'Cart WhatsApp Checkout',
    Items_Ordered: itemsText,
    Items_Subtotal: `Rs. ${subtotal}`,
    Delivery_Charges: deliveryFee === 0 ? 'FREE (Rs. 0)' : `Rs. ${deliveryFee}`,
    Total_Amount: `Rs. ${finalTotal}`
  });

  openWhatsAppUrl(buildWhatsAppUrl(message), 350, emailPromise);
}

/**
 * Fast Order / Inquiry from Home Page Form
 */
function sendHomeOrderForm(event) {
  event.preventDefault();
  const name = document.getElementById('home-name')?.value.trim();
  const phone = document.getElementById('home-phone')?.value.trim();
  const items = document.getElementById('home-items')?.value.trim();
  const city = document.getElementById('home-city')?.value.trim() || 'Visakhapatnam';

  if (!name || !phone || !items) {
    showToast('Please fill in your name, phone and items needed.');
    return;
  }

  const emailPromise = sendEmailAlert({
    _subject: `Quick Order Request - ${name} (${phone})`,
    Order_Source: 'Quick Order Form (order.html)',
    Customer_Name: name,
    Customer_Phone: phone,
    Delivery_Area: city,
    Items_Required: items
  });

  let message = `🌶️ *DIRECT ORDER / ENQUIRY - SWATHI PICKLES* 🌶️\n\n`;
  message += `*Customer Name:* ${name}\n`;
  message += `*Phone:* ${phone}\n`;
  message += `*City/Area:* ${city}\n`;
  message += `*Items Required:* ${items}\n\n`;
  message += `Please confirm availability and share payment / delivery instructions. Thank you! 🙏`;

  openWhatsAppUrl(buildWhatsAppUrl(message), 350, emailPromise);
  showToast('Order details saved! Opening WhatsApp...');
}

/**
 * Quick Shop / Quick View Modal (Clean text-first popup without photos)
 */
let quickViewQty = 1;
let quickViewProductId = null;

function getProductVariantConfig(product) {
  if (!product) return null;
  if (product.type === 'non-veg' || product.id === 'lemon-pickle' || product.id === 'garlic-karam-podi') {
    return { label: 'SPICE', options: ['Regular Spice', 'Extra Spicy'] };
  }
  if (product.id === 'sweet-mango-pickle') {
    return { label: 'STYLE', options: ['Without Garlic', 'With Garlic'] };
  }
  if (product.category === 'veg') {
    return { label: 'STYLE', options: ['With Garlic', 'Without Garlic'] };
  }
  if (product.category === 'podi' && product.id !== 'black-seed-powder') {
    return { label: 'STYLE', options: ['With Garlic', 'Without Garlic'] };
  }
  return null;
}

function openQuickView(productId) {
  const product = PRODUCTS.find(p => p.id === productId);
  if (!product) return;

  if (quickViewProductId !== productId) {
    quickViewQty = 1;
    quickViewProductId = productId;
  }

  const modal = document.getElementById('quickview-modal');
  const modalContent = document.getElementById('quickview-content');
  if (!modal || !modalContent) return;

  const currentWeightStr = selectedWeights[product.id] || product.weights[0].weight;
  const currentWeightObj = product.weights.find(w => w.weight === currentWeightStr) || product.weights[0];
  const variantConfig = getProductVariantConfig(product);
  const currentVariant = variantConfig ? (selectedVariants[product.id] || variantConfig.options[0]) : '';
  const available = isProductAvailable(product);

  modalContent.innerHTML = `
    <div class="p-6 sm:p-8 text-left">
      <!-- Product Title -->
      <h2 class="font-sans font-bold text-[17px] sm:text-lg text-[#1E1E1E] leading-snug pr-4">${product.name}</h2>

      <!-- Unit Price -->
      <div class="text-[22px] font-normal text-[#555555] mt-1.5 tracking-tight">
        Rs. ${currentWeightObj.price}.00
      </div>

      ${!available ? `
        <div class="mt-3 rounded-lg border border-[#F3C2C2] bg-[#FFF1F1] px-3 py-2 text-xs font-bold text-[#B52222] flex items-center gap-2">
          <i class="fa-solid fa-circle-info flex-shrink-0" aria-hidden="true"></i>
          <span>Currently Not Available</span>
        </div>
      ` : ''}

      <!-- SIZE Selector -->
      <div class="mt-5">
        <div class="text-xs font-bold uppercase tracking-wide text-[#780B3B] mb-2.5">
          SIZE: ${currentWeightStr.toUpperCase()}
        </div>
        <div class="flex flex-wrap gap-2.5">
          ${product.weights.map(w => {
            const active = w.weight === currentWeightStr;
            return `
              <button
                type="button"
                onclick="selectModalWeight('${product.id}', '${w.weight}')"
                class="px-4 py-2 text-[13px] rounded-[4px] border transition-colors cursor-pointer ${active ? 'bg-[#780B3B] text-white border-[#780B3B]' : 'bg-white text-[#666666] border-[#D4D4D4] hover:border-[#780B3B]'}"
              >
                ${w.weight}
              </button>
            `;
          }).join('')}
        </div>
      </div>

      ${variantConfig ? `
        <!-- STYLE / SPICE Selector -->
        <div class="mt-5">
          <div class="text-xs font-bold uppercase tracking-wide text-[#780B3B] mb-2.5">
            ${variantConfig.label}: ${currentVariant.toUpperCase()}
          </div>
          <div class="flex flex-wrap gap-2.5">
            ${variantConfig.options.map(opt => {
              const active = opt === currentVariant;
              return `
                <button
                  type="button"
                  onclick="selectModalVariant('${product.id}', '${opt}')"
                  class="px-4 py-2 text-[13px] rounded-[4px] border transition-colors cursor-pointer ${active ? 'bg-[#780B3B] text-white border-[#780B3B]' : 'bg-white text-[#666666] border-[#D4D4D4] hover:border-[#780B3B]'}"
                >
                  ${opt}
                </button>
              `;
            }).join('')}
          </div>
        </div>
      ` : ''}

      <!-- Quantity Pill -->
      <div class="mt-6">
        <div class="inline-flex items-center justify-between w-[132px] h-[42px] px-4 rounded-full border border-[#780B3B] bg-white">
          <button
            type="button"
            onclick="changeModalQty('${product.id}', -1)"
            aria-label="Decrease quantity"
            class="text-[#780B3B] hover:opacity-70 text-lg font-medium leading-none cursor-pointer select-none"
          >&minus;</button>
          <span class="text-sm font-semibold text-[#1E1E1E] select-none">${quickViewQty}</span>
          <button
            type="button"
            onclick="changeModalQty('${product.id}', 1)"
            aria-label="Increase quantity"
            class="text-[#780B3B] hover:opacity-70 text-lg font-medium leading-none cursor-pointer select-none"
          >+</button>
        </div>
      </div>

      <!-- Action Button -->
      <div class="mt-5">
        ${available ? `
          <button
            type="button"
            onclick="addToCart('${product.id}', '${currentWeightStr}', ${quickViewQty}, '${currentVariant}'); closeQuickView();"
            class="w-full py-3 px-6 rounded-full bg-[#780B3B] hover:bg-[#5E082E] text-white text-[13px] font-bold uppercase tracking-wider transition-colors cursor-pointer"
          >
            ADD TO CART
          </button>
        ` : `
          <button
            type="button"
            disabled
            class="w-full py-3 px-6 rounded-full bg-stone-200 text-stone-500 text-[13px] font-bold uppercase tracking-wider cursor-not-allowed"
          >
            CURRENTLY NOT AVAILABLE
          </button>
        `}
      </div>
    </div>
  `;

  modal.classList.remove('hidden');
  document.body.style.overflow = 'hidden';
  if (BRAND_CONFIG.razorpayKeyId) {
    preloadRazorpayCheckout();
  }
}

function selectModalVariant(productId, variant) {
  selectedVariants[productId] = variant;
  openQuickView(productId);
}

function changeModalQty(productId, delta) {
  quickViewQty = Math.max(1, quickViewQty + delta);
  openQuickView(productId);
}

function selectModalWeight(productId, weight) {
  selectedWeights[productId] = weight;
  openQuickView(productId);
  renderProducts();
}

function closeQuickView() {
  const modal = document.getElementById('quickview-modal');
  if (modal) {
    modal.classList.add('hidden');
    document.body.style.overflow = '';
  }
}

function getDeliveryNoticeMarkup() {
  return `
          <!-- 24-Hour (1 Day) Delivery Time Notice -->
          <div id="delivery-time-notice" class="rounded-xl border-2 border-[#F28C28] bg-[#FFF4DB] p-3 text-left transition-colors">
            <div class="flex items-start gap-2">
              <i class="fa-solid fa-clock text-[#B52222] text-sm mt-0.5 flex-shrink-0" aria-hidden="true"></i>
              <div class="text-xs leading-relaxed text-stone-800">
                <p class="font-bold text-[#B52222]">Delivery Time Notice: ${DELIVERY_TIME_LABEL}</p>
                <p class="mt-0.5 text-stone-700">Every order is freshly prepared and packed after confirmation. Please allow up to <strong>24 hours (1 day)</strong> for delivery.</p>
              </div>
            </div>
            <label for="delivery-time-ack" class="mt-2.5 pt-2 border-t border-[#F28C28]/40 flex items-start gap-2 cursor-pointer text-xs text-stone-900 font-semibold">
              <input type="checkbox" id="delivery-time-ack" aria-required="true" class="mt-0.5 h-4 w-4 rounded border-stone-400 accent-[#26502B] flex-shrink-0 cursor-pointer" />
              <span>I have read and agree that delivery takes up to <strong>24 hours (1 day)</strong>.</span>
            </label>
            <p id="delivery-time-error" class="hidden mt-1.5 text-[11px] font-bold text-[#B52222]">
              Please read and tick this box before proceeding to payment.
            </p>
          </div>`;
}

function setDeliveryNoticeError(showError) {
  const notice = document.getElementById('delivery-time-notice');
  const errorEl = document.getElementById('delivery-time-error');
  if (notice) {
    notice.classList.toggle('border-[#B52222]', showError);
    notice.classList.toggle('bg-[#FFF0F0]', showError);
    notice.classList.toggle('border-[#F28C28]', !showError);
    notice.classList.toggle('bg-[#FFF4DB]', !showError);
  }
  if (errorEl) {
    errorEl.classList.toggle('hidden', !showError);
  }
}

function ensureDeliveryNoticeInCheckout() {
  const checkoutForm = document.getElementById('checkout-form');
  if (!checkoutForm) return;
  if (!document.getElementById('delivery-time-ack')) {
    const submitBtn = checkoutForm.querySelector('button[type="submit"]');
    const wrapper = document.createElement('div');
    wrapper.innerHTML = getDeliveryNoticeMarkup().trim();
    const noticeEl = wrapper.firstElementChild;
    if (noticeEl) {
      if (submitBtn) {
        checkoutForm.insertBefore(noticeEl, submitBtn);
      } else {
        checkoutForm.appendChild(noticeEl);
      }
    }
  }
  const ack = document.getElementById('delivery-time-ack');
  if (ack && !ack.dataset.bound) {
    ack.dataset.bound = '1';
    ack.addEventListener('change', () => {
      if (ack.checked) setDeliveryNoticeError(false);
    });
  }
}

/**
 * Checkout Modal & Order Submission
 */
function initCheckoutListeners() {
  const checkoutModal = document.getElementById('checkout-modal');
  const closeBtn = document.getElementById('close-checkout-btn');
  ensureDeliveryNoticeInCheckout();
  const checkoutBody = document.getElementById('checkout-form-container');
  if (checkoutBody && !initialCheckoutFormHtml) {
    initialCheckoutFormHtml = checkoutBody.innerHTML;
  }

  if (closeBtn) closeBtn.addEventListener('click', closeCheckoutModal);

  if (checkoutModal) {
    checkoutModal.addEventListener('click', (e) => {
      if (e.target === checkoutModal) closeCheckoutModal();
    });
  }

  const quickviewModal = document.getElementById('quickview-modal');
  if (quickviewModal) {
    quickviewModal.addEventListener('click', (e) => {
      if (e.target === quickviewModal) closeQuickView();
    });
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeQuickView();
      closeCheckoutModal();
      closeCartDrawer();
    }
  });

  const checkoutForm = document.getElementById('checkout-form');
  if (checkoutForm) {
    checkoutForm.addEventListener('submit', handleCheckoutSubmit);
  }
}

function openCheckoutModal() {
  closeCartDrawer();
  const modal = document.getElementById('checkout-modal');
  if (!modal) return;

  const checkoutBody = document.getElementById('checkout-form-container');
  if (checkoutBody && !document.getElementById('checkout-form') && initialCheckoutFormHtml) {
    checkoutBody.innerHTML = initialCheckoutFormHtml;
    const restoredForm = document.getElementById('checkout-form');
    if (restoredForm) restoredForm.addEventListener('submit', handleCheckoutSubmit);
  }
  ensureDeliveryNoticeInCheckout();
  const deliveryAck = document.getElementById('delivery-time-ack');
  if (deliveryAck) deliveryAck.checked = false;
  setDeliveryNoticeError(false);

  const { subtotal, deliveryFee, finalTotal } = getOrderTotals();

  const subtotalEl = document.getElementById('checkout-subtotal');
  if (subtotalEl) subtotalEl.textContent = `₹${subtotal}`;
  const deliveryEl = document.getElementById('checkout-delivery-fee');
  if (deliveryEl) {
    deliveryEl.textContent = formatDeliveryFee(deliveryFee);
    deliveryEl.className = deliveryFee === 0 ? 'font-bold text-[#0E5D44]' : 'font-semibold text-stone-800';
  }
  const totalEl = document.getElementById('checkout-grand-total');
  if (totalEl) totalEl.textContent = `₹${finalTotal}`;

  modal.classList.remove('hidden');
  document.body.style.overflow = 'hidden';
  if (BRAND_CONFIG.razorpayKeyId) {
    preloadRazorpayCheckout();
  }
}

function closeCheckoutModal() {
  cancelAutoWhatsAppRedirect();
  const modal = document.getElementById('checkout-modal');
  if (modal) {
    modal.classList.add('hidden');
    document.body.style.overflow = '';
  }
}

function escapeHtml(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function buildOrderItemsListHtml(items) {
  if (!items || !items.length) return '';
  return `
    <div class="pt-1.5 border-t border-stone-200 space-y-1">
      <div class="text-stone-500 font-semibold">Items Ordered:</div>
      ${items.map(item => {
        const opt = item.variant ? `${item.weight} • ${item.variant}` : item.weight;
        return `
          <div class="flex justify-between gap-2 text-stone-700">
            <span>${escapeHtml(item.name)} <span class="text-stone-500">(${escapeHtml(opt)} × ${item.quantity})</span></span>
            <span class="font-semibold text-stone-800 whitespace-nowrap">₹${item.price * item.quantity}</span>
          </div>
        `;
      }).join('')}
    </div>
  `;
}

function buildOrderSummaryCardHtml(o) {
  return `
    <div class="bg-stone-50 rounded-xl p-3.5 text-left my-4 border border-stone-200 text-xs space-y-1.5">
      <div class="flex justify-between font-bold border-b border-stone-200 pb-1.5">
        <span>Date: ${escapeHtml(o.orderDate)}</span>
        <span>${escapeHtml(o.paymentMethod)}</span>
      </div>
      <div class="py-1">
        <span class="text-stone-500 font-semibold">Delivery To:</span>
        <div class="text-stone-800">${escapeHtml(o.name)} (${escapeHtml(o.phone)})</div>
        ${o.email ? `<div class="text-stone-700">${escapeHtml(o.email)}</div>` : ''}
        <div class="text-stone-800">${escapeHtml(o.address)}, Pincode: ${escapeHtml(o.pincode)}</div>
      </div>
      ${buildOrderItemsListHtml(o.items)}
      <div class="pt-1.5 border-t border-stone-200 space-y-1">
        <div class="flex justify-between text-stone-600">
          <span>Items Subtotal:</span>
          <span class="font-semibold text-stone-800">₹${o.subtotal}</span>
        </div>
        <div class="flex justify-between text-stone-600">
          <span>Delivery Charges:</span>
          <span class="${o.deliveryFee === 0 ? 'font-bold text-[#0E5D44]' : 'font-semibold text-stone-800'}">${formatDeliveryFee(o.deliveryFee)}</span>
        </div>
        <div class="pt-1 flex justify-between font-bold text-sm text-[#26502B]">
          <span>Total ${o.paymentId ? 'Paid' : 'Amount'}:</span>
          <span class="font-cinzel">₹${o.finalTotal}</span>
        </div>
      </div>
    </div>
  `;
}

function showPaymentPendingScreen(o) {
  const checkoutBody = document.getElementById('checkout-form-container');
  if (!checkoutBody) return;
  checkoutBody.innerHTML = `
    <div class="text-center py-3">
      <div class="w-14 h-14 bg-[#EEF4FF] text-[#072654] rounded-full flex items-center justify-center text-2xl mx-auto mb-3 border border-[#C7DAFF]">
        <i class="fa-solid fa-lock"></i>
      </div>
      <span class="text-xs font-bold tracking-widest text-[#F28C28] uppercase">Awaiting Payment</span>
      <h3 class="font-serif-brand font-bold text-xl text-stone-900 mt-0.5">Complete Payment of ₹${o.finalTotal}</h3>
      <p class="text-stone-600 text-xs mt-0.5">Order Reference: <strong class="text-stone-900">#${escapeHtml(o.orderId)}</strong></p>

      ${buildOrderSummaryCardHtml(o)}

      <div class="rounded-xl border border-[#F28C28] bg-[#FFF4DB] px-3 py-2 text-left text-[11px] text-stone-800 mb-3 flex items-start gap-2">
        <i class="fa-solid fa-clock text-[#B52222] mt-0.5 flex-shrink-0" aria-hidden="true"></i>
        <span><strong>Delivery Time:</strong> Please allow <strong>${DELIVERY_TIME_LABEL.toLowerCase()}</strong> from order confirmation for preparation and delivery.</span>
      </div>

      <div class="bg-[#EEF4FF] border border-[#C7DAFF] rounded-xl p-3.5 text-left space-y-2.5">
        <p class="text-[11px] font-bold text-[#072654]">
          <i class="fa-solid fa-arrow-up-right-from-square mr-1"></i> Razorpay opened to complete your ₹${o.finalTotal} payment
        </p>
        <a 
          href="${BRAND_CONFIG.razorpayLink}" 
          target="_blank" 
          rel="noopener noreferrer"
          class="w-full py-2.5 px-4 rounded-full bg-[#072654] hover:bg-[#0b3575] text-white text-xs font-bold flex items-center justify-center gap-2 shadow-md transition-colors"
        >
          <i class="fa-solid fa-credit-card"></i>
          <span>Open Razorpay (₹${o.finalTotal})</span>
        </a>
        <button
          type="button"
          onclick="sendLastOrderReceiptViaWhatsApp(true)"
          class="btn-whatsapp-pill w-full text-xs justify-center py-2.5 cursor-pointer"
        >
          <i class="fa-brands fa-whatsapp text-base"></i> Send Order on WhatsApp (+91 95151 79496)
        </button>
        <p class="text-[10px] text-stone-600 text-center">
          If Razorpay did not open automatically, click Open Razorpay above and enter <strong>₹${o.finalTotal}</strong>.
        </p>
      </div>
    </div>
  `;
}

function notifyOrderByEmail(o, stage = 'paid', failureReason = '') {
  const itemsText = (o.items || [])
    .map((item, idx) => {
      const opt = item.variant ? `${item.weight} • ${item.variant}` : item.weight;
      return `${idx + 1}. ${item.name} (${opt}) x ${item.quantity} = Rs. ${item.price * item.quantity}`;
    })
    .join('\n');

  const stageMeta = {
    checkout_initiated: {
      subject: `[Checkout Started - Payment Pending] Order #${o.orderId} - Rs. ${o.finalTotal} (${o.name})`,
      status: 'Pending (Customer opened Razorpay)',
      paymentId: 'Awaiting payment'
    },
    payment_failed: {
      subject: `[Payment Failed] Order #${o.orderId} - Rs. ${o.finalTotal} (${o.name})`,
      status: `Failed${failureReason ? `: ${failureReason}` : ''}`,
      paymentId: 'Payment failed'
    },
    paid: {
      subject: `Paid Order Confirmation #${o.orderId} - Rs. ${o.finalTotal} (${o.name})`,
      status: 'PAID via Razorpay',
      paymentId: o.paymentId || 'Verified'
    }
  };
  const meta = stageMeta[stage] || stageMeta.paid;

  const emailPayload = {
    _subject: meta.subject,
    emailStage: stage,
    sendCustomerConfirmation: stage === 'paid' && Boolean(o.email),
    Order_ID: `#${o.orderId}`,
    Payment_Status: meta.status,
    Razorpay_Payment_ID: meta.paymentId,
    Order_Date: o.orderDate,
    Customer_Name: o.name,
    Customer_Phone: o.phone,
    Customer_Email: o.email || 'Not provided',
    Delivery_Address: `${o.address}, Pincode: ${o.pincode}`,
    Items_Ordered: itemsText,
    Items_Subtotal: `Rs. ${o.subtotal}`,
    Delivery_Charges: o.deliveryFee === 0 ? 'FREE (Rs. 0)' : `Rs. ${o.deliveryFee}`,
    Total_Amount: `Rs. ${o.finalTotal}`,
    Delivery_Time: DELIVERY_TIME_LABEL,
    Customer_Acknowledged_24hr_Delivery: o.deliveryTimeAcknowledged ? 'Yes' : 'No'
  };
  if (o.email) {
    emailPayload._replyto = o.email;
  }
  return sendEmailAlert(emailPayload);
}

function printLastOrderReceipt() {
  const o = lastOrderDetails;
  if (!o) return;
  const rows = (o.items || []).map(item => {
    const opt = item.variant ? `${item.weight} • ${item.variant}` : item.weight;
    return `<tr><td style="padding:6px 4px;border-bottom:1px solid #eee;">${escapeHtml(item.name)} (${escapeHtml(opt)})</td><td style="padding:6px 4px;border-bottom:1px solid #eee;text-align:center;">${item.quantity}</td><td style="padding:6px 4px;border-bottom:1px solid #eee;text-align:right;">₹${item.price * item.quantity}</td></tr>`;
  }).join('');

  const receiptHtml = `<!doctype html><html><head><meta charset="utf-8"><title>Receipt #${escapeHtml(o.orderId)} - ${escapeHtml(BRAND_CONFIG.fullName)}</title></head><body style="font-family:Arial,sans-serif;max-width:540px;margin:24px auto;padding:20px;color:#222;border:1px solid #ddd;border-radius:12px;"><h2 style="margin:0;color:#26502B;">${escapeHtml(BRAND_CONFIG.fullName)}</h2><p style="margin:4px 0 14px;font-size:12px;color:#666;">${escapeHtml(BRAND_CONFIG.location)} • ${escapeHtml(BRAND_CONFIG.phone)} • ${escapeHtml(BRAND_CONFIG.email || '')}</p><hr style="border:none;border-top:1px solid #eee;margin:12px 0;"><p style="font-size:13px;margin:4px 0;"><strong>Order ID:</strong> #${escapeHtml(o.orderId)}</p>${o.paymentId ? `<p style="font-size:13px;margin:4px 0;"><strong>Razorpay Payment ID:</strong> ${escapeHtml(o.paymentId)}</p>` : ''}<p style="font-size:13px;margin:4px 0;"><strong>Date:</strong> ${escapeHtml(o.orderDate)}</p><p style="font-size:13px;margin:4px 0;"><strong>Customer:</strong> ${escapeHtml(o.name)} (${escapeHtml(o.phone)})</p>${o.email ? `<p style="font-size:13px;margin:4px 0;"><strong>Email:</strong> ${escapeHtml(o.email)}</p>` : ''}<p style="font-size:13px;margin:4px 0 14px;"><strong>Delivery Address:</strong> ${escapeHtml(o.address)}, Pincode: ${escapeHtml(o.pincode)}</p><table style="width:100%;border-collapse:collapse;font-size:13px;"><thead><tr style="background:#f7f5ef;"><th style="padding:8px 4px;text-align:left;">Item</th><th style="padding:8px 4px;text-align:center;">Qty</th><th style="padding:8px 4px;text-align:right;">Price</th></tr></thead><tbody>${rows}</tbody></table><div style="margin-top:12px;font-size:13px;text-align:right;"><div>Subtotal: ₹${o.subtotal}</div><div>Delivery Charges: ${formatDeliveryFee(o.deliveryFee)}</div><div style="font-size:16px;font-weight:bold;color:#26502B;margin-top:6px;">Total Paid: ₹${o.finalTotal}</div><div style="font-size:12px;color:#555;margin-top:6px;">Estimated Delivery: ${escapeHtml(DELIVERY_TIME_LABEL)} from order confirmation</div></div></body></html>`;

  const w = window.open('', '_blank', 'width=620,height=740');
  if (w) {
    w.document.open();
    w.document.write(receiptHtml);
    w.document.close();
    w.focus();
    setTimeout(() => w.print(), 250);
  } else {
    window.print();
  }
}

function showPaymentConfirmedScreen(o, paymentId = '') {
  o.paymentId = paymentId || o.paymentId || '';
  lastOrderDetails = o;
  try {
    localStorage.setItem('swathi_pickles_last_order', JSON.stringify(o));
  } catch (err) {}

  const modal = document.getElementById('checkout-modal');
  if (modal) {
    modal.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
  }
  const checkoutBody = document.getElementById('checkout-form-container');
  if (!checkoutBody) return;
  checkoutBody.innerHTML = `
    <div class="text-center py-3">
      <div class="w-14 h-14 bg-emerald-100 text-[#477A36] rounded-full flex items-center justify-center text-2xl mx-auto mb-3 border border-emerald-300">
        <i class="fa-solid fa-check"></i>
      </div>
      <span class="text-xs font-bold tracking-widest text-[#477A36] uppercase">Payment Successful</span>
      <h3 class="font-serif-brand font-bold text-xl text-stone-900 mt-0.5">Thank You, ${escapeHtml(o.name)}!</h3>
      <p class="text-stone-600 text-xs mt-0.5">
        Order Reference: <strong class="text-stone-900">#${escapeHtml(o.orderId)}</strong>
        ${o.paymentId ? `<br /><span class="text-[11px] text-stone-500">Payment ID: ${escapeHtml(o.paymentId)}</span>` : ''}
      </p>

      ${buildOrderSummaryCardHtml(o)}

      <p class="text-[11px] text-stone-600 bg-stone-50 border border-stone-200 rounded-xl px-3 py-2 mb-2">
        Order confirmation sent for <strong>#${escapeHtml(o.orderId)}</strong>${o.email ? ` • Payment receipt details recorded for <strong>${escapeHtml(o.email)}</strong>` : ''}.
      </p>

      <p class="text-[11px] font-semibold text-stone-800 bg-[#FFF4DB] border border-[#F28C28] rounded-xl px-3 py-2 mb-2">
        <i class="fa-solid fa-clock text-[#B52222] mr-1" aria-hidden="true"></i>
        Estimated Delivery: <strong>${DELIVERY_TIME_LABEL}</strong> from order confirmation.
      </p>

      <p id="whatsapp-auto-status" class="text-[11px] font-semibold text-[#26502B] bg-[#EEF8EC] border border-[#C6E6BF] rounded-xl px-3 py-2 mb-3">
        Opening WhatsApp to send your paid order to Swathi Pickles...
      </p>

      <div class="flex flex-col gap-2 mt-3">
        <button 
          type="button"
          onclick="sendLastOrderReceiptViaWhatsApp(true)" 
          class="btn-whatsapp-pill text-xs justify-center py-2.5 cursor-pointer"
        >
          <i class="fa-brands fa-whatsapp text-base"></i> Send Paid Order to Swathi Pickles (+91 95151 79496)
        </button>
        <button 
          type="button"
          onclick="cancelAutoWhatsAppRedirect(); printLastOrderReceipt()" 
          class="btn-ref-outline text-xs justify-center py-2 cursor-pointer"
        >
          <i class="fa-solid fa-receipt text-xs"></i> Save / Print Receipt
        </button>
      </div>
    </div>
  `;
  cart = [];
  saveCart();
  updateCartBadge();
  const paidEmailPromise = notifyOrderByEmail(o, 'paid');

  const waUrl = buildWhatsAppUrl(buildOrderWhatsAppMessage(o));
  const opened = openWhatsAppUrl(waUrl, 1800, paidEmailPromise);
  const statusEl = document.getElementById('whatsapp-auto-status');
  if (statusEl) {
    statusEl.textContent = opened
      ? 'WhatsApp opened with your paid order! Please tap Send in WhatsApp to confirm.'
      : 'Redirecting to WhatsApp in 2 seconds to send your paid order...';
  }
}

function preloadRazorpayCheckout(onLoaded, onError) {
  if (typeof Razorpay !== 'undefined') {
    if (onLoaded) onLoaded();
    return;
  }
  let script = document.querySelector('script[src="https://checkout.razorpay.com/v1/checkout.js"]');
  if (!script) {
    script = document.createElement('script');
    script.src = 'https://checkout.razorpay.com/v1/checkout.js';
    document.head.appendChild(script);
  }
  if (onLoaded) script.addEventListener('load', onLoaded, { once: true });
  if (onError) script.addEventListener('error', onError, { once: true });
}

function launchRazorpayStandardCheckout(o) {
  const itemsSummary = (o.items || [])
    .map(i => `${i.name} (${i.weight}${i.variant ? ' - ' + i.variant : ''}) x${i.quantity}`)
    .join(', ')
    .slice(0, 250);

  const openModal = () => {
    const rzp = new Razorpay({
      key: BRAND_CONFIG.razorpayKeyId,
      amount: o.finalTotal * 100,
      currency: 'INR',
      name: BRAND_CONFIG.fullName,
      description: `Order #${o.orderId}`,
      prefill: {
        name: o.name,
        email: o.email || '',
        contact: String(o.phone || '').replace(/\s+/g, '')
      },
      notes: {
        order_id: o.orderId,
        customer_name: String(o.name || '').slice(0, 100),
        customer_email: String(o.email || '').slice(0, 100),
        customer_phone: String(o.phone || '').slice(0, 40),
        address: `${o.address}, Pincode: ${o.pincode}`.slice(0, 250),
        delivery_time: DELIVERY_TIME_LABEL,
        items: itemsSummary
      },
      theme: { color: '#26502B' },
      handler: function (response) {
        showPaymentConfirmedScreen(o, response.razorpay_payment_id || '');
      },
      modal: {
        ondismiss: function () {
          showToast('Payment window closed. You can try again anytime.');
        }
      }
    });
    rzp.on('payment.failed', function (resp) {
      const reason = resp && resp.error && resp.error.description ? resp.error.description : 'Payment failed. Please try again.';
      notifyOrderByEmail(o, 'payment_failed', reason);
      showToast(reason);
    });
    rzp.open();
  };

  preloadRazorpayCheckout(openModal, () => {
    window.open(BRAND_CONFIG.razorpayLink, '_blank', 'noopener,noreferrer');
    showPaymentPendingScreen(o);
  });
}

function handleCheckoutSubmit(e) {
  e.preventDefault();

  const name = document.getElementById('cust-name').value.trim();
  const phone = document.getElementById('cust-phone').value.trim();
  const emailEl = document.getElementById('cust-email');
  const email = emailEl ? emailEl.value.trim() : '';
  const address = document.getElementById('cust-address').value.trim();
  const pincode = document.getElementById('cust-pincode').value.trim();
  const paymentMethod = document.querySelector('input[name="payment_method"]:checked')?.value || 'Razorpay Online (UPI / Cards)';

  if (!name || !phone || !address || !pincode || (emailEl && !email)) {
    showToast('Please fill in all delivery details!');
    return;
  }

  ensureDeliveryNoticeInCheckout();
  const deliveryAckEl = document.getElementById('delivery-time-ack');
  if (!deliveryAckEl || !deliveryAckEl.checked) {
    setDeliveryNoticeError(true);
    const noticeEl = document.getElementById('delivery-time-notice');
    if (noticeEl && typeof noticeEl.scrollIntoView === 'function') {
      noticeEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
    if (deliveryAckEl) deliveryAckEl.focus();
    showToast('Please read and tick the 24-hour (1 day) delivery notice before paying.');
    return;
  }
  setDeliveryNoticeError(false);

  const removed = pruneUnavailableCartItems(true);
  if (removed.length > 0 && cart.length === 0) {
    closeCheckoutModal();
    return;
  }

  const orderId = 'SWP-' + Math.floor(100000 + Math.random() * 900000);
  const orderDate = new Date().toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });

  const { subtotal, deliveryFee, finalTotal } = getOrderTotals();

  lastOrderDetails = {
    orderId,
    orderDate,
    name,
    phone,
    email,
    address,
    pincode,
    paymentMethod,
    subtotal,
    deliveryFee,
    finalTotal,
    deliveryTimeAcknowledged: true,
    items: cart.map(item => ({ ...item }))
  };

  notifyOrderByEmail(lastOrderDetails, 'checkout_initiated');

  if (BRAND_CONFIG.razorpayKeyId) {
    launchRazorpayStandardCheckout(lastOrderDetails);
    return;
  }

  const payWin = window.open(BRAND_CONFIG.razorpayLink, '_blank', 'noopener,noreferrer');
  if (!payWin) {
    window.location.href = BRAND_CONFIG.razorpayLink;
    return;
  }
  showPaymentPendingScreen(lastOrderDetails);
}

function buildOrderWhatsAppMessage(o) {
  let message = o.paymentId
    ? `✅ *PAID ORDER CONFIRMED - SWATHI PICKLES* 🙏\n`
    : `Hello Swathi Pickles! 🙏\n`;
  message += `Order ID: *#${o.orderId}*\n`;
  if (o.paymentId) {
    message += `Razorpay Payment ID: *${o.paymentId}*\n`;
  }
  message += `Name: ${o.name}\n`;
  message += `Phone: ${o.phone}\n`;
  if (o.email) {
    message += `Email: ${o.email}\n`;
  }
  message += `Address: ${o.address}, Pincode: ${o.pincode}\n`;
  message += `Payment Method: ${o.paymentMethod}\n`;
  if (o.items && o.items.length > 0) {
    message += `\n*Items:*\n`;
    o.items.forEach((item, idx) => {
      const optLabel = item.variant ? `${item.weight} • ${item.variant}` : item.weight;
      message += `${idx + 1}. ${item.name} (${optLabel}) × ${item.quantity} = ₹${item.price * item.quantity}\n`;
    });
  }
  message += `\nItems Subtotal: ₹${o.subtotal}\n`;
  message += `Delivery Charges: ${formatDeliveryFee(o.deliveryFee)}\n`;
  message += `*${o.paymentId ? 'TOTAL PAID' : 'Total Amount'}: ₹${o.finalTotal}*\n`;
  message += `Estimated Delivery: ${DELIVERY_TIME_LABEL}\n`;
  if (!o.paymentId) {
    message += `Razorpay Link: ${BRAND_CONFIG.razorpayLink}\n`;
  }
  message += `Please confirm my order dispatch. Thank you!`;
  return message;
}

function sendLastOrderReceiptViaWhatsApp(keepModalOpen = false) {
  if (!lastOrderDetails) return;
  cancelAutoWhatsAppRedirect();
  const url = buildWhatsAppUrl(buildOrderWhatsAppMessage(lastOrderDetails));
  openWhatsAppUrl(url, 350);
  if (!keepModalOpen) {
    clearCartAfterOrder();
  }
}

function sendReceiptViaWhatsApp(orderId, name, phone, total) {
  if (lastOrderDetails && lastOrderDetails.orderId === orderId) {
    sendLastOrderReceiptViaWhatsApp();
    return;
  }
  let message = `Hello Swathi Pickles! 🙏\n`;
  message += `I placed order *#${orderId}* on your website.\n`;
  message += `Name: ${name}\n`;
  message += `Phone: ${phone}\n`;
  if (cart.length > 0) {
    message += `\n*Items:*\n`;
    cart.forEach((item, idx) => {
      const optLabel = item.variant ? `${item.weight} • ${item.variant}` : item.weight;
      message += `${idx + 1}. ${item.name} (${optLabel}) × ${item.quantity} = ₹${item.price * item.quantity}\n`;
    });
  }
  message += `\nTotal Amount: ₹${total}\n`;
  message += `Please confirm my order dispatch to Visakhapatnam / address. Thank you!`;

  openWhatsAppUrl(buildWhatsAppUrl(message), 350);
  clearCartAfterOrder();
}

function clearCartAfterOrder() {
  cart = [];
  saveCart();
  updateCartBadge();
  closeCheckoutModal();
}

function sendContactForm(event) {
  event.preventDefault();
  const form = event.target;
  const name = (document.getElementById('contact-name') || form.querySelector('input[type="text"]'))?.value.trim();
  const phone = (document.getElementById('contact-phone') || form.querySelector('input[type="tel"]'))?.value.trim();
  const email = (document.getElementById('contact-email') || form.querySelector('input[type="email"]'))?.value.trim() || '';
  const messageText = (document.getElementById('contact-message') || form.querySelector('textarea'))?.value.trim();

  if (!name || !phone || !messageText) {
    showToast('Please fill in your name, phone number, and message.');
    return;
  }

  const contactPayload = {
    _subject: `Website Contact / Order Enquiry - ${name} (${phone})`,
    Order_Source: 'Contact Form (contact.html)',
    Customer_Name: name,
    Customer_Phone: phone,
    Customer_Email: email || 'Not provided',
    Message_or_Items: messageText
  };
  if (email) {
    contactPayload._replyto = email;
  }
  const emailPromise = sendEmailAlert(contactPayload);

  let waMessage = `📩 *CONTACT / ORDER MESSAGE - SWATHI PICKLES* 📩\n\n`;
  waMessage += `*Customer Name:* ${name}\n`;
  waMessage += `*Phone:* ${phone}\n`;
  if (email) {
    waMessage += `*Email:* ${email}\n`;
  }
  waMessage += `*Message / Items:* ${messageText}\n\n`;
  waMessage += `Please reply / confirm my order. Thank you! 🙏`;

  openWhatsAppUrl(buildWhatsAppUrl(waMessage), 350, emailPromise);
  showToast('Message sent! Opening WhatsApp...');
  form.reset();
}

function initContactForms() {
  const form = document.getElementById('contact-form');
  if (form) {
    form.addEventListener('submit', sendContactForm);
  }

  const homeForm = document.getElementById('home-order-form');
  if (homeForm) {
    homeForm.addEventListener('submit', sendHomeOrderForm);
  }
}

function openMobileMenu() {
  const mobileMenu = document.getElementById('mobile-nav-menu');
  if (!mobileMenu) return;
  closeCartDrawer();
  mobileMenu.classList.add('open');
  mobileMenu.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
}

function closeMobileMenu() {
  const mobileMenu = document.getElementById('mobile-nav-menu');
  if (!mobileMenu) return;
  mobileMenu.classList.remove('open');
  mobileMenu.setAttribute('aria-hidden', 'true');
  if (!document.getElementById('cart-drawer-overlay')?.classList.contains('open')) {
    document.body.style.overflow = '';
  }
}

function toggleMobileMenu() {
  const mobileMenu = document.getElementById('mobile-nav-menu');
  if (!mobileMenu) return;
  if (mobileMenu.classList.contains('open')) {
    closeMobileMenu();
  } else {
    openMobileMenu();
  }
}

function initMobileNavListeners() {
  const mobileBtn = document.getElementById('mobile-menu-btn');
  const closeBtn = document.getElementById('mobile-menu-close');
  const mobileMenu = document.getElementById('mobile-nav-menu');

  if (mobileBtn) mobileBtn.addEventListener('click', toggleMobileMenu);
  if (closeBtn) closeBtn.addEventListener('click', closeMobileMenu);
  if (mobileMenu) {
    mobileMenu.addEventListener('click', (e) => {
      if (e.target === mobileMenu) closeMobileMenu();
    });
  }
  document.querySelectorAll('#mobile-nav-menu .mobile-link').forEach(link => {
    link.addEventListener('click', closeMobileMenu);
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeMobileMenu();
  });
}

function applyAvailabilityBadges() {
  if (typeof PRODUCTS === 'undefined') return;
  const unavailableProducts = PRODUCTS.filter(p => !isProductAvailable(p));
  if (unavailableProducts.length === 0) return;

  const unavailableMap = {};
  unavailableProducts.forEach(p => { unavailableMap[p.id] = p; });

  // 1. Static Product Detail Page (products/*.html)
  const addBtn = document.getElementById('pdp-add-to-cart');
  if (addBtn) {
    const slugMatch = window.location.pathname.match(/\/products\/([^\/?#]+?)(?:\.html)?$/i);
    const slug = slugMatch ? slugMatch[1] : '';
    const pdpProduct = unavailableMap[slug];
    if (pdpProduct) {
      addBtn.disabled = true;
      addBtn.className = 'flex-1 py-3 px-6 rounded-full text-sm font-bold flex items-center justify-center gap-2 bg-stone-200 text-stone-500 cursor-not-allowed';
      addBtn.innerHTML = '<i class="fa-solid fa-ban"></i><span>Not Available</span>';

      const actionRow = addBtn.parentElement;
      if (actionRow && !document.getElementById('pdp-unavailable-notice')) {
        const notice = document.createElement('div');
        notice.id = 'pdp-unavailable-notice';
        notice.className = 'mt-5 rounded-xl border border-[#F3C2C2] bg-[#FFF1F1] px-4 py-2.5 text-xs sm:text-sm font-bold text-[#B52222] flex items-center gap-2';
        notice.innerHTML = '<i class="fa-solid fa-circle-info flex-shrink-0" aria-hidden="true"></i><span>Currently Not Available &mdash; We will update here once back in stock.</span>';
        actionRow.parentElement.insertBefore(notice, actionRow);
      }

      const waEl = document.getElementById('pdp-wa-link');
      if (waEl) {
        const askUrl = buildWhatsAppUrl(`Hello Swathi Pickles! When will ${pdpProduct.name} be available?`);
        waEl.href = askUrl;
        waEl.innerHTML = '<i class="fa-brands fa-whatsapp text-base"></i><span>Ask Availability</span>';
        waEl.className = 'py-3 px-6 rounded-full border border-[#477A36] text-[#26502B] bg-white hover:bg-[#EEF8EC] text-sm font-bold flex items-center justify-center gap-2 transition-colors';
        document.querySelectorAll('.pdp-weight-btn').forEach(btn => {
          btn.addEventListener('click', () => {
            setTimeout(() => { waEl.href = askUrl; }, 0);
          });
        });
      }

      const pdpImg = document.querySelector('main img[fetchpriority="high"]');
      if (pdpImg && pdpImg.parentElement) {
        pdpImg.classList.add('opacity-60', 'grayscale-[35%]');
        if (!pdpImg.parentElement.querySelector('.pdp-unavail-badge')) {
          const badge = document.createElement('span');
          badge.className = 'pdp-unavail-badge absolute bottom-3 left-3 bg-[#B52222] text-white text-xs font-bold px-3 py-1 rounded-full shadow-md';
          badge.textContent = 'Not Available';
          pdpImg.parentElement.appendChild(badge);
        }
      }
    }
  }

  // 2. Category cards on Home page (e.g., Vadiyalu card)
  document.querySelectorAll('#specialties-section a[href^="/menu?cat="]').forEach(card => {
    const match = (card.getAttribute('href') || '').match(/cat=([^&#]+)/);
    if (!match) return;
    const cat = match[1];
    const catItems = PRODUCTS.filter(p => p.category === cat);
    if (catItems.length > 0 && catItems.every(p => !isProductAvailable(p))) {
      const topBadge = card.querySelector('span');
      if (topBadge && !card.querySelector('.cat-unavail-badge')) {
        const pill = document.createElement('span');
        pill.className = 'cat-unavail-badge inline-block bg-[#B52222] text-white text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full ml-1.5 mb-2.5';
        pill.textContent = 'Not Available';
        topBadge.insertAdjacentElement('afterend', pill);
      }
    }
  });

  // 3. Static links & related cards pointing to unavailable product pages
  document.querySelectorAll('a[href^="/products/"]').forEach(link => {
    const match = (link.getAttribute('href') || '').match(/^\/products\/([^\/?#]+)/);
    if (!match || !unavailableMap[match[1]]) return;
    if (link.dataset.unavailTagged) return;
    link.dataset.unavailTagged = '1';

    const media = link.querySelector('.menu-card-media');
    if (media) {
      const img = media.querySelector('img');
      if (img) img.classList.add('opacity-60', 'grayscale-[35%]');
      const badge = document.createElement('span');
      badge.className = 'absolute top-2 left-2 bg-[#B52222] text-white text-[10px] font-bold px-2 py-0.5 rounded-full shadow';
      badge.textContent = 'Not Available';
      media.appendChild(badge);
      return;
    }

    if (link.closest('li')) {
      const rightSpan = link.querySelector('span:last-child');
      if (rightSpan) {
        rightSpan.textContent = 'Not Available';
        rightSpan.className = 'text-[10px] font-bold text-[#B52222] bg-[#FFF0F0] border border-[#FAD4D4] px-1.5 py-0.5 rounded-full whitespace-nowrap';
      }
    } else if (!link.closest('#menu-list-container') && !link.closest('h2') && !link.querySelector('h2')) {
      const note = document.createElement('span');
      note.className = 'ml-1.5 text-[10px] font-bold text-[#B52222]';
      note.textContent = '(Not Available)';
      link.appendChild(note);
    }
  });
}

function showToast(message) {
  let container = document.getElementById('toast-container');
  if (!container) {
    container = document.createElement('div');
    container.id = 'toast-container';
    document.body.appendChild(container);
  }

  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.innerHTML = `
    <span class="text-[#FFC928]">🏺</span>
    <span>${message}</span>
  `;

  container.appendChild(toast);

  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateY(15px)';
    toast.style.transition = 'all 0.3s ease';
    setTimeout(() => toast.remove(), 300);
  }, 3000);
}
