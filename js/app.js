/**
 * THEE SWATHI PICKLES - CORE APPLICATION JAVASCRIPT
 * Handles Cart, Product Filtering, Dynamic Weight Pricing, WhatsApp Orders,
 * Quick View Modals, and Checkout System.
 */

// Application State
let cart = JSON.parse(localStorage.getItem('thee_swathi_cart')) || [];
let activeCategory = 'all';
let searchQuery = '';
let activeDiscount = 0; // percentage
let appliedCouponCode = '';
// Keep track of user selected weight for each product card
const selectedWeights = {};

// Initialize application on DOM loaded
document.addEventListener('DOMContentLoaded', () => {
  initProducts();
  initCategoryListeners();
  initSearchListener();
  initCartListeners();
  initCheckoutListeners();
  updateCartBadge();
  initContactForm();
});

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
 * Render Product Grid based on active category & search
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
      <div class="col-span-full text-center py-16 bg-white rounded-2xl border border-dashed border-stone-300">
        <div class="text-5xl mb-4">🏺</div>
        <h3 class="text-xl font-bold text-stone-800 font-serif-brand">No Pickles Found</h3>
        <p class="text-stone-500 mt-2">Try a different search term or category filter.</p>
        <button onclick="resetFilters()" class="mt-4 btn-primary text-sm">View All Pickles</button>
      </div>
    `;
    return;
  }

  container.innerHTML = filtered.map(product => {
    const currentWeightStr = selectedWeights[product.id] || product.weights[0].weight;
    const currentWeightObj = product.weights.find(w => w.weight === currentWeightStr) || product.weights[0];
    const discountPercent = Math.round(((currentWeightObj.originalPrice - currentWeightObj.price) / currentWeightObj.originalPrice) * 100);

    // Spice chillies
    const spiceChillies = Array.from({ length: 3 }, (_, i) => 
      `<span class="${i < product.spiceLevel ? 'text-red-600' : 'text-stone-300'} text-xs">🌶️</span>`
    ).join('');

    return `
      <div class="product-card group relative" data-id="${product.id}">
        <!-- Image & Badges Container -->
        <div class="relative overflow-hidden aspect-[4/3] bg-stone-100 cursor-pointer" onclick="openQuickView('${product.id}')">
          <img 
            src="${product.image}" 
            alt="${product.name}" 
            class="w-full h-full object-cover img-zoom"
            loading="lazy"
          />
          <div class="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
            <span class="bg-white/95 text-stone-900 font-bold px-4 py-2 rounded-full text-xs shadow-lg backdrop-blur flex items-center gap-1.5 transform translate-y-3 group-hover:translate-y-0 transition-transform">
              <i class="fa-solid fa-eye text-amber-600"></i> Quick View
            </span>
          </div>

          <!-- Top Badges -->
          <div class="absolute top-3 left-3 flex flex-col gap-1.5 z-10">
            ${product.badge ? `
              <span class="bg-amber-500 text-stone-900 font-bold px-2.5 py-1 rounded-full text-[11px] shadow tracking-wide">
                ${product.badge}
              </span>
            ` : ''}
            <span class="bg-white/90 backdrop-blur text-stone-800 text-[11px] font-semibold px-2 py-0.5 rounded shadow">
              Save ${discountPercent}%
            </span>
          </div>

          <!-- Veg / Non-Veg Indicator -->
          <div class="absolute top-3 right-3 z-10 bg-white/90 p-1.5 rounded-md shadow">
            <div class="${product.type === 'veg' ? 'veg-indicator' : 'non-veg-indicator'}"></div>
          </div>
        </div>

        <!-- Product Body -->
        <div class="p-5 flex-1 flex flex-col justify-between">
          <div>
            <!-- Header & Rating -->
            <div class="flex items-center justify-between text-xs text-stone-500 mb-1.5">
              <span class="font-serif-brand text-amber-700 font-medium">${product.regionalName}</span>
              <div class="flex items-center gap-1 bg-amber-50 px-2 py-0.5 rounded-full border border-amber-200">
                <i class="fa-solid fa-star text-amber-500 text-[11px]"></i>
                <span class="font-bold text-stone-800">${product.rating}</span>
                <span class="text-stone-400">(${product.reviewsCount})</span>
              </div>
            </div>

            <!-- Name -->
            <h3 class="font-serif-brand font-bold text-lg text-stone-900 group-hover:text-primary-green transition-colors leading-tight mb-1.5">
              ${product.name}
            </h3>

            <!-- Spice Level & Short Desc -->
            <div class="flex items-center gap-2 mb-2">
              <span class="text-[11px] font-semibold text-stone-500">Spice:</span>
              <div class="flex items-center gap-0.5">${spiceChillies}</div>
            </div>

            <p class="text-xs text-stone-600 line-clamp-2 leading-relaxed mb-4">
              ${product.shortDesc}
            </p>
          </div>

          <!-- Weight Selector & Action Area -->
          <div class="pt-3 border-t border-stone-100">
            <!-- Weight Options -->
            <div class="mb-3">
              <div class="flex items-center justify-between text-[11px] font-semibold text-stone-500 mb-1.5">
                <span>Select Weight:</span>
                <span class="text-amber-800">Fresh Batch</span>
              </div>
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
            <div class="flex items-center justify-between gap-3 mt-3">
              <div>
                <div class="flex items-baseline gap-1.5">
                  <span class="text-xl font-extrabold text-stone-900 font-cinzel">₹${currentWeightObj.price}</span>
                  <span class="text-xs text-stone-400 line-through">₹${currentWeightObj.originalPrice}</span>
                </div>
                <span class="text-[10px] text-green-700 font-semibold">Taxes included</span>
              </div>

              <button 
                type="button"
                onclick="addToCart('${product.id}')"
                class="btn-ref-orange text-xs !py-2 !px-3.5 whitespace-nowrap flex items-center gap-1.5"
                title="Add to Cart"
              >
                <i class="fa-solid fa-bag-shopping text-xs"></i>
                <span>ORDER NOW</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    `;
  }).join('');
}

/**
 * Handle Weight Selection on card
 */
function selectWeight(productId, weight) {
  selectedWeights[productId] = weight;
  renderProducts();
}

/**
 * Filter by Category
 */
function setCategory(category) {
  activeCategory = category;
  
  // Update active pill UI
  document.querySelectorAll('.category-tab-btn').forEach(btn => {
    if (btn.getAttribute('data-cat') === category) {
      btn.classList.add('bg-[#26502B]', 'text-white', 'shadow-sm');
      btn.classList.remove('bg-white', 'text-stone-700', 'hover:bg-[#EEF8EC]', 'hover:bg-[#FFF2E7]', 'hover:bg-[#FFF9E5]', 'hover:bg-stone-100');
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

/**
 * Category & Search Listeners
 */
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
function addToCart(productId, customWeight = null, customQty = 1) {
  const product = PRODUCTS.find(p => p.id === productId);
  if (!product) return;

  const chosenWeightStr = customWeight || selectedWeights[productId] || product.weights[0].weight;
  const weightObj = product.weights.find(w => w.weight === chosenWeightStr) || product.weights[0];

  // Cart item key incorporates weight
  const cartItemId = `${productId}_${chosenWeightStr}`;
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
      price: weightObj.price,
      originalPrice: weightObj.originalPrice,
      quantity: customQty,
      type: product.type
    });
  }

  saveCart();
  updateCartBadge();
  showToast(`Added ${product.name} (${chosenWeightStr}) to cart! 🏺`);
  openCartDrawer();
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
  localStorage.setItem('thee_swathi_cart', JSON.stringify(cart));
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

/**
 * Cart Drawer Slide-over
 */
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
    overlay.classList.add('open');
    document.body.style.overflow = 'hidden';
    renderCartDrawer();
  }
}

function closeCartDrawer() {
  const overlay = document.getElementById('cart-drawer-overlay');
  if (overlay) {
    overlay.classList.remove('open');
    document.body.style.overflow = '';
  }
}

function renderCartDrawer() {
  const itemsContainer = document.getElementById('cart-drawer-items');
  const summaryContainer = document.getElementById('cart-drawer-summary');
  if (!itemsContainer || !summaryContainer) return;

  if (cart.length === 0) {
    itemsContainer.innerHTML = `
      <div class="h-full flex flex-col items-center justify-center text-center p-8">
        <div class="w-20 h-20 bg-amber-50 rounded-full flex items-center justify-center text-3xl mb-4 border border-amber-200">
          🏺
        </div>
        <h4 class="font-serif-brand font-bold text-xl text-stone-800">Your Cart is Empty</h4>
        <p class="text-stone-500 text-sm mt-2 max-w-xs">Looks like you haven't added any authentic pickles yet. Taste tradition today!</p>
        <button onclick="closeCartDrawer(); document.getElementById('products-section').scrollIntoView({behavior: 'smooth'})" class="mt-6 btn-primary text-xs">
          Explore Our Pickles
        </button>
      </div>
    `;
    summaryContainer.classList.add('hidden');
    return;
  }

  summaryContainer.classList.remove('hidden');

  // Subtotal calculation
  const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const discountAmount = Math.round(subtotal * (activeDiscount / 100));
  const freeShippingThreshold = 799;
  const isFreeShipping = subtotal >= freeShippingThreshold;
  const deliveryFee = isFreeShipping ? 0 : 60;
  const finalTotal = subtotal - discountAmount + deliveryFee;

  // Free shipping progress bar
  const progressPercent = Math.min(100, Math.round((subtotal / freeShippingThreshold) * 100));
  const amountNeeded = freeShippingThreshold - subtotal;

  itemsContainer.innerHTML = `
    <!-- Free Shipping Bar -->
    <div class="bg-amber-50 p-3.5 rounded-xl border border-amber-200 mb-4">
      <div class="flex items-center justify-between text-xs font-semibold mb-1.5">
        <span class="text-stone-800 flex items-center gap-1.5">
          <i class="fa-solid fa-truck-fast text-amber-600"></i>
          ${isFreeShipping ? '🎉 Congratulations! You unlocked FREE Delivery' : `Add ₹${amountNeeded} more for FREE Delivery!`}
        </span>
        <span class="text-amber-800">${progressPercent}%</span>
      </div>
      <div class="w-full h-2 bg-amber-200/60 rounded-full overflow-hidden">
        <div class="h-full bg-emerald-600 transition-all duration-500 rounded-full" style="width: ${progressPercent}%"></div>
      </div>
    </div>

    <!-- Items List -->
    <div class="space-y-3">
      ${cart.map(item => `
        <div class="flex items-center gap-3 p-3 bg-stone-50 rounded-xl border border-stone-200/70">
          <img src="${item.image}" alt="${item.name}" class="w-16 h-16 object-cover rounded-lg border border-stone-200 flex-shrink-0" />
          <div class="flex-1 min-w-0">
            <h5 class="font-serif-brand font-bold text-sm text-stone-900 truncate">${item.name}</h5>
            <div class="flex items-center gap-2 text-xs text-stone-500 mt-0.5">
              <span class="bg-stone-200/80 px-2 py-0.5 rounded text-[11px] font-medium text-stone-700">${item.weight}</span>
              <span class="font-semibold text-stone-900 font-cinzel">₹${item.price}</span>
            </div>
            <!-- Quantity Controls -->
            <div class="flex items-center gap-2 mt-2">
              <div class="flex items-center border border-stone-300 rounded-md bg-white">
                <button type="button" onclick="updateCartQuantity('${item.id}', -1)" class="px-2 py-0.5 text-stone-600 hover:text-stone-900 text-xs font-bold">-</button>
                <span class="px-2.5 py-0.5 text-xs font-bold text-stone-800">${item.quantity}</span>
                <button type="button" onclick="updateCartQuantity('${item.id}', 1)" class="px-2 py-0.5 text-stone-600 hover:text-stone-900 text-xs font-bold">+</button>
              </div>
              <button type="button" onclick="removeCartItem('${item.id}')" class="text-xs text-red-500 hover:text-red-700 font-medium ml-auto">
                <i class="fa-regular fa-trash-can"></i> Remove
              </button>
            </div>
          </div>
        </div>
      `).join('')}
    </div>
  `;

  // Update Summary HTML
  summaryContainer.innerHTML = `
    <!-- Coupon Box -->
    <div class="mb-4">
      <div class="flex gap-2">
        <input 
          type="text" 
          id="coupon-input" 
          placeholder="Coupon (e.g. SWATHI10)" 
          value="${appliedCouponCode}" 
          class="flex-1 px-3 py-2 text-xs border border-stone-300 rounded-lg focus:outline-none focus:border-primary-green uppercase"
        />
        <button type="button" onclick="applyCoupon()" class="px-4 py-2 bg-stone-800 text-white rounded-lg text-xs font-bold hover:bg-stone-900">
          Apply
        </button>
      </div>
      ${activeDiscount > 0 ? `
        <div class="flex items-center justify-between mt-1 text-[11px] text-emerald-700 font-semibold">
          <span>✓ ${activeDiscount}% Off Applied (${appliedCouponCode})</span>
          <button onclick="removeCoupon()" class="text-red-500 hover:underline">Remove</button>
        </div>
      ` : ''}
    </div>

    <!-- Price Calculation -->
    <div class="space-y-1.5 text-xs text-stone-600 pb-3 border-b border-stone-200">
      <div class="flex justify-between">
        <span>Items Subtotal:</span>
        <span class="font-bold text-stone-800">₹${subtotal}</span>
      </div>
      ${activeDiscount > 0 ? `
        <div class="flex justify-between text-emerald-600 font-medium">
          <span>Special Discount:</span>
          <span>-₹${discountAmount}</span>
        </div>
      ` : ''}
      <div class="flex justify-between">
        <span>Estimated Delivery:</span>
        <span class="${deliveryFee === 0 ? 'text-emerald-700 font-bold' : 'text-stone-800'}">
          ${deliveryFee === 0 ? 'FREE' : '₹' + deliveryFee}
        </span>
      </div>
    </div>

    <!-- Total -->
    <div class="flex justify-between items-baseline py-3 text-stone-900">
      <span class="font-serif-brand font-bold text-base">Grand Total:</span>
      <div class="text-right">
        <span class="font-cinzel font-extrabold text-2xl text-stone-900">₹${finalTotal}</span>
        <div class="text-[10px] text-stone-400">All taxes included</div>
      </div>
    </div>

    <!-- Action Buttons -->
    <div class="space-y-2 mt-2">
      <!-- WhatsApp Order Button -->
      <button 
        type="button" 
        onclick="checkoutViaWhatsApp()" 
        class="w-full btn-whatsapp-pill !py-3 justify-center text-xs font-bold shadow-md"
      >
        <i class="fa-brands fa-whatsapp text-lg"></i>
        <span>Order Directly on WhatsApp</span>
      </button>

      <!-- Online Form Checkout -->
      <button 
        type="button" 
        onclick="openCheckoutModal()" 
        class="w-full btn-ref-orange !py-3 justify-center text-xs font-bold shadow-md"
      >
        <i class="fa-solid fa-bag-shopping text-sm"></i>
        <span>Proceed to Checkout</span>
      </button>
    </div>
  `;
}

/**
 * Coupon Codes
 */
function applyCoupon() {
  const input = document.getElementById('coupon-input');
  if (!input) return;
  const code = input.value.trim().toUpperCase();

  if (code === 'SWATHI10' || code === 'TRADITION10') {
    activeDiscount = 10;
    appliedCouponCode = code;
    showToast('Coupon applied! 10% discount added 🎉');
    renderCartDrawer();
  } else if (code === 'WELCOME50') {
    activeDiscount = 15;
    appliedCouponCode = code;
    showToast('Special Welcome discount 15% applied! ✨');
    renderCartDrawer();
  } else {
    showToast('Invalid coupon code. Try SWATHI10 or TRADITION10');
  }
}

function removeCoupon() {
  activeDiscount = 0;
  appliedCouponCode = '';
  renderCartDrawer();
}

/**
 * WhatsApp Order Message Builder
 */
function checkoutViaWhatsApp() {
  if (cart.length === 0) {
    showToast('Your cart is empty!');
    return;
  }

  const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const discountAmount = Math.round(subtotal * (activeDiscount / 100));
  const deliveryFee = subtotal >= 799 ? 0 : 60;
  const finalTotal = subtotal - discountAmount + deliveryFee;

  let message = `🌶️ *ORDER REQUEST: SWATHI PICKLES* 🌶️\n`;
  message += `_Tenali Vari Authentic Andhra Pickles & Podis_\n\n`;
  message += `*Items Ordered:*\n`;

  cart.forEach((item, index) => {
    message += `${index + 1}. *${item.name}* (${item.weight})\n   Qty: ${item.quantity} × ₹${item.price} = ₹${item.quantity * item.price}\n`;
  });

  message += `\n--------------------------------\n`;
  message += `Subtotal: ₹${subtotal}\n`;
  if (activeDiscount > 0) {
    message += `Discount (${appliedCouponCode}): -₹${discountAmount}\n`;
  }
  message += `Delivery: ${deliveryFee === 0 ? 'FREE' : '₹' + deliveryFee}\n`;
  message += `*TOTAL PAYABLE: ₹${finalTotal}*\n`;
  message += `--------------------------------\n\n`;
  message += `Please confirm availability and share payment / delivery instructions. Thank you! 🙏`;

  const encodedUrl = `https://wa.me/${BRAND_CONFIG.whatsappNumber.replace(/[^0-9]/g, '')}?text=${encodeURIComponent(message)}`;
  window.open(encodedUrl, '_blank');
}

/**
 * Direct WhatsApp Custom Inquiry (e.g. from Hero or Contact)
 */
function sendWhatsAppInquiry(topic = 'general') {
  let message = `Hello Swathi Pickles team! 👋\n`;
  if (topic === 'order') {
    message += `I would like to place an order for your homemade pickles / podis. Could you please share details?`;
  } else if (topic === 'catering') {
    message += `I am interested in custom spice levels or bulk gift packs for an event. Please share details!`;
  } else {
    message += `I would like to inquire about your authentic pickles, podis, and delivery in Visakhapatnam.`;
  }

  const encodedUrl = `https://wa.me/${BRAND_CONFIG.whatsappNumber.replace(/[^0-9]/g, '')}?text=${encodeURIComponent(message)}`;
  window.open(encodedUrl, '_blank');
}

/**
 * Quick View Modal
 */
function openQuickView(productId) {
  const product = PRODUCTS.find(p => p.id === productId);
  if (!product) return;

  const modal = document.getElementById('quickview-modal');
  const modalContent = document.getElementById('quickview-content');
  if (!modal || !modalContent) return;

  const currentWeightStr = selectedWeights[product.id] || product.weights[0].weight;
  const currentWeightObj = product.weights.find(w => w.weight === currentWeightStr) || product.weights[0];

  const spiceChillies = Array.from({ length: 3 }, (_, i) => 
    `<span class="${i < product.spiceLevel ? 'text-red-600' : 'text-stone-300'} text-base">🌶️</span>`
  ).join('');

  modalContent.innerHTML = `
    <div class="grid grid-cols-1 md:grid-cols-2 gap-6 p-6">
      <!-- Image Column -->
      <div class="rounded-2xl overflow-hidden bg-stone-100 relative aspect-square border border-stone-200">
        <img src="${product.image}" alt="${product.name}" class="w-full h-full object-cover" />
        <div class="absolute top-4 left-4">
          <span class="bg-amber-500 text-stone-900 font-bold px-3 py-1 rounded-full text-xs shadow">
            ${product.badge || 'Homemade'}
          </span>
        </div>
      </div>

      <!-- Details Column -->
      <div class="flex flex-col justify-between">
        <div>
          <div class="flex items-center justify-between text-xs text-stone-500 mb-1">
            <span class="text-amber-800 font-bold font-serif-brand text-sm">${product.regionalName}</span>
            <div class="${product.type === 'veg' ? 'veg-indicator' : 'non-veg-indicator'}"></div>
          </div>

          <h2 class="font-serif-brand font-bold text-2xl text-stone-900 mb-2">${product.name}</h2>

          <div class="flex items-center gap-3 mb-3">
            <div class="flex items-center gap-1 text-amber-500 text-sm">
              <i class="fa-solid fa-star"></i>
              <span class="font-bold text-stone-800 text-xs">${product.rating}</span>
              <span class="text-stone-400 text-xs">(${product.reviewsCount} reviews)</span>
            </div>
            <div class="w-1 h-1 rounded-full bg-stone-300"></div>
            <div class="flex items-center gap-1 text-xs">
              <span class="text-stone-500 font-medium">Spice:</span>
              <div class="flex">${spiceChillies}</div>
            </div>
          </div>

          <p class="text-stone-600 text-xs leading-relaxed mb-4">
            ${product.description}
          </p>

          <!-- Ingredients List -->
          <div class="mb-4 bg-stone-50 p-3.5 rounded-xl border border-stone-200">
            <h5 class="text-xs font-bold text-stone-900 uppercase tracking-wider mb-2 flex items-center gap-1.5">
              <i class="fa-solid fa-leaf text-emerald-600"></i> Pure Ingredients
            </h5>
            <div class="flex flex-wrap gap-1.5">
              ${product.ingredients.map(ing => `
                <span class="text-[11px] bg-white border border-stone-200 text-stone-700 px-2 py-0.5 rounded-full font-medium">
                  ${ing}
                </span>
              `).join('')}
            </div>
          </div>

          <!-- Shelf Life & Storage -->
          <div class="text-[11px] text-stone-500 space-y-1 mb-4">
            <div><strong class="text-stone-700">Shelf Life:</strong> ${product.shelfLife}</div>
            <div><strong class="text-stone-700">Storage Tip:</strong> Use a dry spoon only. Ensure a layer of oil stays on top for maximum freshness.</div>
          </div>

          <!-- Weight Selection in Modal -->
          <div class="mb-5">
            <label class="block text-xs font-bold text-stone-700 mb-2">Select Quantity:</label>
            <div class="flex gap-2">
              ${product.weights.map(w => `
                <button 
                  type="button" 
                  class="weight-pill !py-2 !px-4 text-xs ${w.weight === currentWeightStr ? 'active' : ''}"
                  onclick="selectModalWeight('${product.id}', '${w.weight}')"
                >
                  ${w.weight} - ₹${w.price}
                </button>
              `).join('')}
            </div>
          </div>
        </div>

        <!-- Price & Action -->
        <div class="pt-4 border-t border-stone-200 flex items-center justify-between gap-4">
          <div>
            <div class="flex items-baseline gap-2">
              <span class="text-2xl font-extrabold text-stone-900 font-cinzel">₹${currentWeightObj.price}</span>
              <span class="text-sm text-stone-400 line-through">₹${currentWeightObj.originalPrice}</span>
            </div>
            <span class="text-[11px] text-emerald-700 font-semibold">100% Homemade Guarantee</span>
          </div>

          <button 
            type="button" 
            onclick="addToCart('${product.id}', '${currentWeightStr}'); closeQuickView();" 
            class="btn-ref-orange flex items-center gap-2 text-xs !px-5"
          >
            <i class="fa-solid fa-bag-shopping"></i>
            <span>Add to Cart</span>
          </button>
        </div>
      </div>
    </div>
  `;

  modal.classList.remove('hidden');
  document.body.style.overflow = 'hidden';
}

function selectModalWeight(productId, weight) {
  selectedWeights[productId] = weight;
  openQuickView(productId); // re-render modal with active selection
  renderProducts(); // update main grid sync
}

function closeQuickView() {
  const modal = document.getElementById('quickview-modal');
  if (modal) {
    modal.classList.add('hidden');
    document.body.style.overflow = '';
  }
}

/**
 * Checkout Modal & Order Submission
 */
function initCheckoutListeners() {
  const checkoutModal = document.getElementById('checkout-modal');
  const closeBtn = document.getElementById('close-checkout-btn');

  if (closeBtn) {
    closeBtn.addEventListener('click', closeCheckoutModal);
  }

  if (checkoutModal) {
    checkoutModal.addEventListener('click', (e) => {
      if (e.target === checkoutModal) closeCheckoutModal();
    });
  }

  const checkoutForm = document.getElementById('checkout-form');
  if (checkoutForm) {
    checkoutForm.addEventListener('submit', handleCheckoutSubmit);
  }
}

function openCheckoutModal() {
  closeCartDrawer();
  const modal = document.getElementById('checkout-modal');
  if (!modal) return;

  const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const discountAmount = Math.round(subtotal * (activeDiscount / 100));
  const deliveryFee = subtotal >= 799 ? 0 : 60;
  const finalTotal = subtotal - discountAmount + deliveryFee;

  const totalEl = document.getElementById('checkout-grand-total');
  if (totalEl) totalEl.textContent = `₹${finalTotal}`;

  modal.classList.remove('hidden');
  document.body.style.overflow = 'hidden';
}

function closeCheckoutModal() {
  const modal = document.getElementById('checkout-modal');
  if (modal) {
    modal.classList.add('hidden');
    document.body.style.overflow = '';
  }
}

function handleCheckoutSubmit(e) {
  e.preventDefault();

  const name = document.getElementById('cust-name').value.trim();
  const phone = document.getElementById('cust-phone').value.trim();
  const address = document.getElementById('cust-address').value.trim();
  const pincode = document.getElementById('cust-pincode').value.trim();
  const paymentMethod = document.querySelector('input[name="payment_method"]:checked')?.value || 'UPI / Online';

  if (!name || !phone || !address || !pincode) {
    showToast('Please fill in all delivery details!');
    return;
  }

  const orderId = 'SWP-' + Math.floor(100000 + Math.random() * 900000);
  const orderDate = new Date().toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric'
  });

  const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const discountAmount = Math.round(subtotal * (activeDiscount / 100));
  const deliveryFee = subtotal >= 799 ? 0 : 60;
  const finalTotal = subtotal - discountAmount + deliveryFee;

  // Build receipt modal
  const checkoutBody = document.getElementById('checkout-form-container');
  if (checkoutBody) {
    checkoutBody.innerHTML = `
      <div class="text-center py-6">
        <div class="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center text-3xl mx-auto mb-4 border border-emerald-300">
          <i class="fa-solid fa-check"></i>
        </div>
        <span class="text-xs font-bold tracking-widest text-amber-700 uppercase">Order Confirmed</span>
        <h3 class="font-serif-brand font-bold text-2xl text-stone-900 mt-1">Thank You, ${name}!</h3>
        <p class="text-stone-600 text-xs mt-1">Your order has been recorded with reference <strong class="text-stone-900">#${orderId}</strong>.</p>
        
        <div class="bg-stone-50 rounded-xl p-4 text-left my-5 border border-stone-200 text-xs space-y-2">
          <div class="flex justify-between font-bold border-b border-stone-200 pb-2">
            <span>Order Date: ${orderDate}</span>
            <span>Method: ${paymentMethod}</span>
          </div>
          <div class="py-1">
            <span class="text-stone-500 font-semibold">Delivery To:</span>
            <div class="text-stone-800">${address}, Pincode: ${pincode}</div>
            <div class="text-stone-800">Phone: ${phone}</div>
          </div>
          <div class="pt-2 border-t border-stone-200 flex justify-between font-bold text-sm text-stone-900">
            <span>Total Amount Paid / Payable:</span>
            <span class="text-primary-green font-cinzel">₹${finalTotal}</span>
          </div>
        </div>

        <p class="text-xs text-stone-500 mb-5">
          Our team is hand-packing your fresh batch. We will message you tracking updates on <strong>${phone}</strong>.
        </p>

        <div class="flex flex-col sm:flex-row gap-3">
          <button 
            type="button"
            onclick="sendReceiptViaWhatsApp('${orderId}', '${name}', '${phone}', '${finalTotal}')" 
            class="flex-1 btn-whatsapp text-xs justify-center"
          >
            <i class="fa-brands fa-whatsapp text-base"></i> Send Confirmation on WhatsApp
          </button>
          <button 
            type="button" 
            onclick="closeCheckoutModal(); clearCartAfterOrder();" 
            class="flex-1 btn-secondary text-xs justify-center"
          >
            Back to Home
          </button>
        </div>
      </div>
    `;
  }
}

function sendReceiptViaWhatsApp(orderId, name, phone, total) {
  let message = `Hello Swathi Pickles! 🙏\n`;
  message += `I placed order *#${orderId}* on your website.\n`;
  message += `Name: ${name}\n`;
  message += `Phone: ${phone}\n`;
  message += `Total Amount: ₹${total}\n`;
  message += `Please confirm my order dispatch to Visakhapatnam / address. Thank you!`;

  const encodedUrl = `https://wa.me/${BRAND_CONFIG.whatsappNumber.replace(/[^0-9]/g, '')}?text=${encodeURIComponent(message)}`;
  window.open(encodedUrl, '_blank');
  clearCartAfterOrder();
}

function clearCartAfterOrder() {
  cart = [];
  saveCart();
  updateCartBadge();
  closeCheckoutModal();
}

/**
 * Recipes & Video Modal Trigger
 */
function openRecipeModal() {
  const modal = document.getElementById('recipe-modal');
  if (modal) {
    modal.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
  }
}

function closeRecipeModal() {
  const modal = document.getElementById('recipe-modal');
  if (modal) {
    modal.classList.add('hidden');
    document.body.style.overflow = '';
  }
}

/**
 * Contact Form Submission
 */
function initContactForm() {
  const form = document.getElementById('contact-form');
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      showToast('Thank you! Your message has been sent. We will reply soon! 🌿');
      form.reset();
    });
  }
}

/**
 * Custom Toast Notification System
 */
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
    <span class="text-amber-400">✨</span>
    <span>${message}</span>
  `;

  container.appendChild(toast);

  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateY(15px)';
    toast.style.transition = 'all 0.3s ease';
    setTimeout(() => toast.remove(), 300);
  }, 3200);
}
