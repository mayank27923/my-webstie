/* ============================================
   MERIDIAN BOTANICAL — E-Commerce Store
   Pure HTML / CSS / JavaScript
   ============================================ */

const STORAGE_KEYS = {
  cart: 'meridian_cart',
  wishlist: 'meridian_wishlist',
  reviews: 'meridian_reviews'
};

const TAX_RATE = 0.085;

/** Product catalog with full details for shop & product modal */
const PRODUCTS = [
  {
    id: 'serum',
    name: 'Active Botanical Serum',
    category: 'Step 01 · Treatment',
    image: 'https://images.unsplash.com/photo-1620916564558-54bf8b0d8d1b?w=800&q=80',
    badge: 'Bestseller',
    shortDesc: '22 nutrient-dense botanicals in a proprietary whole-plant infusion. Hydrates, illuminates, and renews in a single drop.',
    description: 'Our signature Active Botanical Serum is the culmination of a three-week whole-plant Phyto Radiance Infusion™. Twenty-two of the world\'s most nutrient-dense botanicals work in harmony to hydrate, illuminate, renew, and balance — replacing an entire shelf of products with a single, luxurious ritual.',
    sizes: [
      { label: '30ml', price: 195, sku: 'MB-ABS-30', stock: 24 },
      { label: '50ml', price: 275, sku: 'MB-ABS-50', stock: 18 },
      { label: '100ml', price: 425, sku: 'MB-ABS-100', stock: 8 }
    ],
    ingredients: [
      'Grape Seed Oil', 'Avocado Oil', 'Rosehip Seed Oil', 'Hazelnut Oil',
      'Carrot Seed Oil', 'Lemon Peel Oil', 'Lavender Flower Oil', 'Neroli Flower Oil',
      'Rose Flower Oil', 'Frankincense Resin Oil', 'Rosemary Leaf Extract',
      'Turmeric Root Extract', 'Calendula Flower Extract', 'Alfalfa Extract',
      'Nettle Leaf Extract', 'Dandelion Extract', 'Grapefruit Peel Oil',
      'German Chamomile Flower Oil', 'Immortelle Flower Oil', 'Sea Buckthorn Oil',
      'Amla Fruit Extract', 'Ashwagandha Root Extract'
    ],
    benefits: [
      'Deep hydration without heaviness',
      'Visible illumination and radiance',
      'Refined pores and improved texture',
      'Reduced appearance of fine lines',
      'Balanced, nourished complexion',
      'Strengthened skin barrier'
    ],
    directions: 'Apply 5–6 drops to cleansed, damp skin morning and evening. Press gently into face, neck, and décolletage. Follow with your preferred moisturizer if desired. Inhale deeply to experience the aromatherapeutic benefits.',
    specifications: {
      'Volume': '30ml / 50ml / 100ml',
      'Texture': 'Lightweight oil serum',
      'Skin Type': 'All skin types',
      'Shelf Life': '12 months after opening',
      'Packaging': 'Recyclable violet glass bottle',
      'Certifications': 'Cruelty-Free, Clean Beauty'
    },
    baseRating: 4.9,
    baseReviewCount: 128
  },
  {
    id: 'essence',
    name: 'Active Treatment Essence',
    category: 'Step 02 · Essence',
    image: 'https://images.unsplash.com/photo-1570194065650-d99fb4b38c20?w=800&q=80',
    badge: null,
    shortDesc: 'A water-light essence delivering 70+ nutrients deep into skin. Plumps, firms, and preps for optimal absorption.',
    description: 'Active Treatment Essence is a transformative water-light formula that floods skin with over 70 nutrients and minerals. It plumps, firms, brightens, and preps skin for optimal absorption of subsequent treatments — the essential second step in your Meridian ritual.',
    sizes: [
      { label: '50ml', price: 225, sku: 'MB-ATE-50', stock: 32 },
      { label: '100ml', price: 350, sku: 'MB-ATE-100', stock: 14 },
      { label: '150ml', price: 475, sku: 'MB-ATE-150', stock: 6 }
    ],
    ingredients: [
      'Aloe Vera Leaf Juice', 'Hyaluronic Acid', 'Niacinamide', 'Vitamin C Ester',
      'White Tea Extract', 'Green Tea Extract', 'Licorice Root Extract',
      'Centella Asiatica Extract', 'Panthenol', 'Saccharomyces Ferment',
      'Bamboo Extract', 'Snow Mushroom Extract', 'Peptide Complex',
      'Ferulic Acid', 'Resveratrol', 'Coenzyme Q10'
    ],
    benefits: [
      'Instant plumping and firming effect',
      'Deep nutrient delivery',
      'Enhanced product absorption',
      'Brighter, more even skin tone',
      'Reduced redness and irritation',
      'Strengthened moisture barrier'
    ],
    directions: 'After cleansing, pour a quarter-sized amount into palms. Press gently into face, neck, and décolletage using patting motions. Allow to absorb fully before applying serum. Use morning and evening.',
    specifications: {
      'Volume': '50ml / 100ml / 150ml',
      'Texture': 'Water-light liquid essence',
      'Skin Type': 'All skin types, especially dry & mature',
      'Shelf Life': '12 months after opening',
      'Packaging': 'Recyclable glass bottle with pump',
      'Certifications': 'Cruelty-Free, Vegan, Clean Beauty'
    },
    baseRating: 4.8,
    baseReviewCount: 96
  },
  {
    id: 'cleanser',
    name: 'Active Renewal Cleanser',
    category: 'Step 03 · Cleanse',
    image: 'https://images.unsplash.com/photo-1556228578-0d85b1a4d571?w=800&q=80',
    badge: 'New',
    shortDesc: 'A gentle yet transformative cleanse that dissolves impurities while nourishing with cold-pressed botanical oils.',
    description: 'Active Renewal Cleanser transforms the act of cleansing into a nourishing ritual. Cold-pressed botanical oils dissolve makeup, SPF, and impurities while maintaining your skin\'s natural moisture barrier — leaving skin soft, clean, and perfectly prepped.',
    sizes: [
      { label: '100ml', price: 65, sku: 'MB-ARC-100', stock: 45 },
      { label: '200ml', price: 110, sku: 'MB-ARC-200', stock: 28 },
      { label: '500ml', price: 225, sku: 'MB-ARC-500', stock: 10 }
    ],
    ingredients: [
      'Jojoba Seed Oil', 'Sweet Almond Oil', 'Olive Fruit Oil',
      'Chamomile Flower Extract', 'Calendula Officinalis Extract',
      'Vitamin E', 'Rosemary Leaf Oil', 'Lavender Flower Oil',
      'Ethically Sourced Beeswax', 'Coconut-Derived Surfactants',
      'Glycerin', 'Aloe Barbadensis Leaf Juice'
    ],
    benefits: [
      'Dissolves makeup and SPF effortlessly',
      'Maintains natural moisture barrier',
      'Soothes and calms sensitive skin',
      'Prepares skin for treatment products',
      'Non-stripping, non-drying formula',
      'Suitable for double cleansing'
    ],
    directions: 'Massage 1–2 pumps onto dry or damp skin using circular motions. Add water to emulsify, then rinse thoroughly with warm water. Use morning and evening as the first step in your ritual.',
    specifications: {
      'Volume': '100ml / 200ml / 500ml',
      'Texture': 'Silky cleansing balm-to-milk',
      'Skin Type': 'All skin types, including sensitive',
      'Shelf Life': '18 months after opening',
      'Packaging': 'Recyclable tube, FSC-certified box',
      'Certifications': 'Cruelty-Free, Clean Beauty'
    },
    baseRating: 4.7,
    baseReviewCount: 54
  },
  {
    id: 'bundle',
    name: 'The Complete Ritual',
    category: 'Gift Set · Full Collection',
    image: 'https://images.unsplash.com/photo-1617897903246-3baf48d4e4e3?w=800&q=80',
    badge: 'Save $15',
    shortDesc: 'All three essentials in one curated set. The definitive Meridian experience at exceptional value.',
    description: 'The Complete Ritual includes our full-size Active Renewal Cleanser (200ml), Active Treatment Essence (100ml), and Active Botanical Serum (50ml) — everything you need for the transformative Meridian evening ritual, beautifully packaged in a gift-ready box.',
    sizes: [
      { label: 'Full Set', price: 485, sku: 'MB-RITUAL-SET', stock: 20 }
    ],
    ingredients: [
      'See individual product ingredient lists',
      'Active Botanical Serum — 22 botanicals',
      'Active Treatment Essence — 70+ nutrients',
      'Active Renewal Cleanser — cold-pressed oils'
    ],
    benefits: [
      'Complete 3-step ritual in one purchase',
      'Save $15 versus individual purchase',
      'Gift-ready luxury packaging',
      'Full-size products for 60+ days of use',
      'Complimentary ritual guide included',
      'Free express shipping'
    ],
    directions: 'Step 1: Cleanse with Active Renewal Cleanser. Step 2: Press Active Treatment Essence into skin. Step 3: Apply 5–6 drops of Active Botanical Serum. Repeat morning and evening.',
    specifications: {
      'Contents': 'Cleanser 200ml + Essence 100ml + Serum 50ml',
      'Value': '$500 individual / $485 set',
      'Packaging': 'FSC-certified gift box with ribbon',
      'Shipping': 'Complimentary express shipping',
      'Gift Message': 'Available at checkout',
      'Certifications': 'Cruelty-Free, Clean Beauty'
    },
    baseRating: 5.0,
    baseReviewCount: 42
  }
];

/** In-memory checkout items (may differ from cart for Buy Now) */
let checkoutItems = [];

/** Currently open product modal state */
let activeProductId = null;
let activeSizeIndex = 0;
let activeQuantity = 1;
let activeReviewRating = 5;

/* ============================================
   STORAGE UTILITIES
   ============================================ */

/** Read and parse JSON from localStorage */
function loadStorage(key, fallback) {
  try {
    const data = localStorage.getItem(key);
    return data ? JSON.parse(data) : fallback;
  } catch {
    return fallback;
  }
}

/** Save JSON to localStorage */
function saveStorage(key, data) {
  localStorage.setItem(key, JSON.stringify(data));
}

/** Get cart from localStorage */
function getCart() {
  return loadStorage(STORAGE_KEYS.cart, []);
}

/** Persist cart to localStorage */
function saveCart(cart) {
  saveStorage(STORAGE_KEYS.cart, cart);
}

/** Get wishlist product IDs */
function getWishlist() {
  return loadStorage(STORAGE_KEYS.wishlist, []);
}

/** Persist wishlist */
function saveWishlist(list) {
  saveStorage(STORAGE_KEYS.wishlist, list);
}

/** Get all reviews keyed by product ID */
function getAllReviews() {
  return loadStorage(STORAGE_KEYS.reviews, {});
}

/** Get reviews for a single product */
function getProductReviews(productId) {
  const all = getAllReviews();
  return all[productId] || [];
}

/** Save a new review for a product */
function saveReview(productId, review) {
  const all = getAllReviews();
  if (!all[productId]) all[productId] = [];
  all[productId].unshift(review);
  saveStorage(STORAGE_KEYS.reviews, all);
}

/* ============================================
   PRODUCT HELPERS
   ============================================ */

/** Find product by ID */
function getProduct(id) {
  return PRODUCTS.find(p => p.id === id);
}

/** Format number as USD currency */
function formatPrice(amount) {
  return '$' + amount.toFixed(2);
}

/** Generate unique cart line key */
function cartLineKey(productId, size) {
  return `${productId}__${size}`;
}

/** Calculate average rating including user reviews */
function getProductRating(productId) {
  const product = getProduct(productId);
  const reviews = getProductReviews(productId);
  if (!reviews.length) return { rating: product.baseRating, count: product.baseReviewCount };

  const userAvg = reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length;
  const totalCount = product.baseReviewCount + reviews.length;
  const weighted = ((product.baseRating * product.baseReviewCount) + (userAvg * reviews.length)) / totalCount;
  return { rating: Math.round(weighted * 10) / 10, count: totalCount };
}

/** Render star characters for a rating */
function renderStars(rating) {
  const full = Math.floor(rating);
  const half = rating % 1 >= 0.5 ? 1 : 0;
  const empty = 5 - full - half;
  return '★'.repeat(full) + (half ? '½' : '') + '☆'.repeat(empty);
}

/** Get stock status label and class */
function getStockInfo(stock) {
  if (stock <= 0) return { label: 'Out of Stock', class: 'stock-out' };
  if (stock <= 5) return { label: `Only ${stock} left`, class: 'stock-low' };
  return { label: 'In Stock', class: 'stock-in' };
}

/* ============================================
   UI HELPERS
   ============================================ */

/** Show toast notification */
function showToast(message) {
  const toast = document.getElementById('toast');
  toast.textContent = message;
  toast.classList.add('show');
  clearTimeout(showToast._timer);
  showToast._timer = setTimeout(() => toast.classList.remove('show'), 3000);
}

/** Show/hide global overlay */
function toggleOverlay(show) {
  const overlay = document.getElementById('overlay');
  overlay.hidden = !show;
  requestAnimationFrame(() => overlay.classList.toggle('active', show));
  document.body.classList.toggle('panel-open', show);
}

/** Open a modal by ID (closes other open panels first) */
function openModal(id) {
  document.querySelectorAll('.drawer.active, .modal.active').forEach(el => {
    if (el.id !== id) {
      el.classList.remove('active');
      el.hidden = true;
    }
  });
  const modal = document.getElementById(id);
  modal.hidden = false;
  toggleOverlay(true);
  requestAnimationFrame(() => modal.classList.add('active'));
}

/** Close a modal by ID */
function closeModal(id) {
  const modal = document.getElementById(id);
  modal.classList.remove('active');
  setTimeout(() => { modal.hidden = true; }, 400);
  if (!document.querySelector('.drawer.active')) {
    toggleOverlay(false);
  }
}

/** Open a slide-out drawer (closes other open panels first) */
function openDrawer(id) {
  document.querySelectorAll('.drawer.active, .modal.active').forEach(el => {
    if (el.id !== id) {
      el.classList.remove('active');
      el.hidden = true;
    }
  });
  const drawer = document.getElementById(id);
  drawer.hidden = false;
  toggleOverlay(true);
  requestAnimationFrame(() => drawer.classList.add('active'));
}

/** Close a slide-out drawer */
function closeDrawer(id) {
  const drawer = document.getElementById(id);
  drawer.classList.remove('active');
  setTimeout(() => { drawer.hidden = true; }, 500);
  if (!document.querySelector('.modal.active')) {
    toggleOverlay(false);
  }
}

/** Close all panels */
function closeAllPanels() {
  document.querySelectorAll('.modal.active, .drawer.active').forEach(el => {
    el.classList.remove('active');
    setTimeout(() => { el.hidden = true; }, 400);
  });
  toggleOverlay(false);
}

/** Update cart and wishlist badge counts in nav */
function updateBadges() {
  const cart = getCart();
  const wishlist = getWishlist();
  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  const cartBadge = document.getElementById('cartCount');
  const wishBadge = document.getElementById('wishlistCount');

  cartBadge.textContent = cartCount;
  cartBadge.classList.toggle('visible', cartCount > 0);

  wishBadge.textContent = wishlist.length;
  wishBadge.classList.toggle('visible', wishlist.length > 0);
}

/* ============================================
   CART MANAGEMENT
   ============================================ */

/** Add item to cart or increase quantity */
function addToCart(productId, sizeLabel, quantity = 1) {
  const product = getProduct(productId);
  const size = product.sizes.find(s => s.label === sizeLabel);
  if (!size || size.stock <= 0) {
    showToast('This size is currently unavailable');
    return false;
  }

  const cart = getCart();
  const key = cartLineKey(productId, sizeLabel);
  const existing = cart.find(item => cartLineKey(item.productId, item.size) === key);

  if (existing) {
    const newQty = existing.quantity + quantity;
    if (newQty > size.stock) {
      showToast(`Only ${size.stock} available in stock`);
      return false;
    }
    existing.quantity = newQty;
  } else {
    cart.push({
      productId,
      size: sizeLabel,
      quantity,
      price: size.price,
      sku: size.sku
    });
  }

  saveCart(cart);
  updateBadges();
  renderCart();
  showToast(`${product.name} added to cart`);
  return true;
}

/** Remove item from cart */
function removeFromCart(productId, size) {
  const cart = getCart().filter(
    item => !(item.productId === productId && item.size === size)
  );
  saveCart(cart);
  updateBadges();
  renderCart();
  showToast('Item removed from cart');
}

/** Update cart item quantity */
function updateCartQuantity(productId, size, delta) {
  const cart = getCart();
  const item = cart.find(i => i.productId === productId && i.size === size);
  if (!item) return;

  const product = getProduct(productId);
  const sizeData = product.sizes.find(s => s.label === size);
  const newQty = item.quantity + delta;

  if (newQty <= 0) {
    removeFromCart(productId, size);
    return;
  }
  if (newQty > sizeData.stock) {
    showToast(`Only ${sizeData.stock} available`);
    return;
  }

  item.quantity = newQty;
  saveCart(cart);
  updateBadges();
  renderCart();
}

/** Clear entire cart */
function clearCart() {
  saveCart([]);
  updateBadges();
  renderCart();
  showToast('Cart cleared');
}

/** Calculate cart/checkout totals */
function calculateTotals(items) {
  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const tax = subtotal * TAX_RATE;
  const total = subtotal + tax;
  return { subtotal, tax, total };
}

/** Render cart drawer contents */
function renderCart() {
  const cart = getCart();
  const cartItems = document.getElementById('cartItems');
  const cartEmpty = document.getElementById('cartEmpty');
  const cartFooter = document.getElementById('cartFooter');

  if (!cart.length) {
    cartItems.innerHTML = '';
    cartEmpty.hidden = false;
    cartFooter.hidden = true;
    return;
  }

  cartEmpty.hidden = true;
  cartFooter.hidden = false;

  cartItems.innerHTML = cart.map(item => {
    const product = getProduct(item.productId);
    return `
      <div class="cart-item" data-id="${item.productId}" data-size="${item.size}">
        <img src="${product.image}" alt="${product.name}">
        <div class="cart-item-info">
          <div class="cart-item-name">${product.name}</div>
          <div class="cart-item-meta">${item.size} · SKU: ${item.sku}</div>
          <div class="cart-item-price">${formatPrice(item.price * item.quantity)}</div>
          <div class="cart-item-controls">
            <div class="cart-item-qty">
              <button class="cart-qty-minus" aria-label="Decrease quantity">−</button>
              <span>${item.quantity}</span>
              <button class="cart-qty-plus" aria-label="Increase quantity">+</button>
            </div>
            <button class="cart-item-remove">Remove</button>
          </div>
        </div>
      </div>
    `;
  }).join('');

  const { subtotal, tax, total } = calculateTotals(cart);
  document.getElementById('cartSubtotal').textContent = formatPrice(subtotal);
  document.getElementById('cartTax').textContent = formatPrice(tax);
  document.getElementById('cartTotal').textContent = formatPrice(total);
}

/* ============================================
   WISHLIST MANAGEMENT
   ============================================ */

/** Toggle product in wishlist */
function toggleWishlist(productId) {
  let list = getWishlist();
  const index = list.indexOf(productId);

  if (index > -1) {
    list.splice(index, 1);
    showToast('Removed from wishlist');
  } else {
    list.push(productId);
    showToast('Added to wishlist');
  }

  saveWishlist(list);
  updateBadges();
  renderWishlist();
  renderProducts();
  if (activeProductId === productId) renderProductModal(productId);
}

/** Check if product is in wishlist */
function isInWishlist(productId) {
  return getWishlist().includes(productId);
}

/** Render wishlist drawer */
function renderWishlist() {
  const list = getWishlist();
  const container = document.getElementById('wishlistItems');
  const empty = document.getElementById('wishlistEmpty');

  if (!list.length) {
    container.innerHTML = '';
    empty.hidden = false;
    return;
  }

  empty.hidden = true;
  container.innerHTML = list.map(id => {
    const product = getProduct(id);
    const size = product.sizes[0];
    const { rating } = getProductRating(id);
    return `
      <div class="wishlist-item" data-id="${id}">
        <img src="${product.image}" alt="${product.name}">
        <div class="wishlist-item-info">
          <div class="wishlist-item-name">${product.name}</div>
          <div class="product-rating-stars">${renderStars(rating)}</div>
          <div class="cart-item-price">${formatPrice(size.price)}</div>
          <div class="wishlist-item-actions">
            <button class="btn btn-outline btn-sm wishlist-add-cart" data-size="${size.label}">Add to Cart</button>
            <button class="btn btn-buy-now btn-sm wishlist-buy-now" data-size="${size.label}">Buy Now</button>
          </div>
          <button class="wishlist-item-remove">Remove</button>
        </div>
      </div>
    `;
  }).join('');
}

/* ============================================
   PRODUCT GRID RENDERING
   ============================================ */

/** Render all product cards in the shop grid */
function renderProducts() {
  const grid = document.getElementById('productsGrid');
  if (!grid) return;

  const shopProducts = PRODUCTS.filter(p => p.id !== 'bundle');

  grid.innerHTML = shopProducts.map(product => {
    const defaultSize = product.sizes[0];
    const { rating, count } = getProductRating(product.id);
    const wishlisted = isInWishlist(product.id);

    return `
      <article class="product-card reveal visible" data-product-id="${product.id}">
        <div class="product-image-wrap">
          <img src="${product.image}" alt="${product.name}" class="product-image">
          ${product.badge ? `<span class="product-badge${product.badge === 'New' ? ' product-badge-new' : ''}">${product.badge}</span>` : ''}
          <button class="product-wishlist${wishlisted ? ' active' : ''}" data-wishlist="${product.id}" aria-label="Add to wishlist">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="${wishlisted ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="1.5"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>
          </button>
        </div>
        <div class="product-info">
          <p class="product-category">${product.category}</p>
          <h3 class="product-name">${product.name}</h3>
          <div class="product-rating">
            <span class="product-rating-stars">${renderStars(rating)}</span>
            <span class="product-rating-count">(${count})</span>
          </div>
          <p class="product-desc">${product.shortDesc}</p>
          <div class="product-footer">
            <div class="product-footer-top">
              <span class="product-price">${formatPrice(defaultSize.price)}</span>
              <span class="product-size-hint">from ${defaultSize.label}</span>
            </div>
            <div class="product-card-actions">
              <button class="btn btn-outline" data-action="view" data-id="${product.id}">View Details</button>
              <button class="btn btn-outline" data-action="add-cart" data-id="${product.id}" data-size="${defaultSize.label}">Add to Cart</button>
              <button class="btn btn-buy-now" data-action="buy-now" data-id="${product.id}" data-size="${defaultSize.label}">Buy Now</button>
            </div>
          </div>
        </div>
      </article>
    `;
  }).join('');
}

/* ============================================
   PRODUCT DETAIL MODAL
   ============================================ */

/** Open product detail modal */
function openProductModal(productId) {
  activeProductId = productId;
  activeSizeIndex = 0;
  activeQuantity = 1;
  renderProductModal(productId);
  openModal('productModal');
}

/** Render full product detail view inside modal */
function renderProductModal(productId) {
  const product = getProduct(productId);
  const container = document.getElementById('productModalContent');
  const size = product.sizes[activeSizeIndex];
  const { rating, count } = getProductRating(productId);
  const stock = getStockInfo(size.stock);
  const reviews = getProductReviews(productId);
  const wishlisted = isInWishlist(productId);

  container.innerHTML = `
    <button class="modal-close" data-close="productModal" aria-label="Close product details">&times;</button>
    <div class="product-detail">
      <div class="product-detail-gallery">
        <img src="${product.image}" alt="${product.name}">
        <button class="product-wishlist product-detail-wishlist${wishlisted ? ' active' : ''}" data-wishlist="${productId}" aria-label="Toggle wishlist">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="${wishlisted ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="1.5"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>
        </button>
      </div>
      <div class="product-detail-info">
        <p class="product-detail-category">${product.category}</p>
        <h2 class="product-detail-name" id="productModalTitle">${product.name}</h2>
        <div class="product-rating">
          <span class="product-rating-stars">${renderStars(rating)}</span>
          <span class="product-rating-count">${rating} · ${count} reviews</span>
        </div>
        <div class="product-detail-meta">
          <span>SKU: <strong>${size.sku}</strong></span>
          <span class="${stock.class}">${stock.label}</span>
        </div>
        <p class="product-detail-desc">${product.description}</p>
        <div class="product-detail-price" id="modalPrice">${formatPrice(size.price)}</div>

        <div class="size-selector">
          <label>Select Size</label>
          <div class="size-options" id="modalSizeOptions">
            ${product.sizes.map((s, i) => `
              <button class="size-option${i === activeSizeIndex ? ' active' : ''}"
                data-size-index="${i}"
                ${s.stock <= 0 ? 'disabled' : ''}>
                ${s.label} — ${formatPrice(s.price)}
              </button>
            `).join('')}
          </div>
        </div>

        <div class="qty-selector">
          <label>Quantity</label>
          <div class="qty-controls">
            <button class="qty-btn" id="modalQtyMinus" aria-label="Decrease">−</button>
            <span class="qty-value" id="modalQtyValue">${activeQuantity}</span>
            <button class="qty-btn" id="modalQtyPlus" aria-label="Increase">+</button>
          </div>
        </div>

        <div class="product-detail-actions">
          <button class="btn btn-outline" id="modalAddCart" ${size.stock <= 0 ? 'disabled' : ''}>Add to Cart</button>
          <button class="btn btn-buy-now" id="modalBuyNow" ${size.stock <= 0 ? 'disabled' : ''}>Buy Now</button>
        </div>

        <div class="product-tabs">
          <div class="product-tab-nav">
            <button class="product-tab-btn active" data-tab="ingredients">Ingredients</button>
            <button class="product-tab-btn" data-tab="benefits">Benefits</button>
            <button class="product-tab-btn" data-tab="directions">Directions</button>
            <button class="product-tab-btn" data-tab="specs">Specifications</button>
          </div>
          <div class="product-tab-panel active" data-panel="ingredients">
            <ul>${product.ingredients.map(i => `<li>${i}</li>`).join('')}</ul>
          </div>
          <div class="product-tab-panel" data-panel="benefits">
            <ul>${product.benefits.map(b => `<li>${b}</li>`).join('')}</ul>
          </div>
          <div class="product-tab-panel" data-panel="directions">
            <p>${product.directions}</p>
          </div>
          <div class="product-tab-panel" data-panel="specs">
            <table class="specs-table">
              ${Object.entries(product.specifications).map(([k, v]) => `
                <tr><td>${k}</td><td>${v}</td></tr>
              `).join('')}
            </table>
          </div>
        </div>

        <div class="product-reviews">
          <h3>Customer Reviews</h3>
          <div id="reviewsList">
            ${reviews.length ? reviews.map(r => `
              <div class="review-card">
                <div class="review-card-header">
                  <span class="review-author">${r.name}</span>
                  <span class="review-date">${r.date}</span>
                </div>
                <div class="review-stars">${renderStars(r.rating)}</div>
                <p class="review-text">${r.text}</p>
              </div>
            `).join('') : '<p class="reviews-empty">No reviews yet. Be the first to share your experience.</p>'}
          </div>
          <form class="review-form" id="reviewForm">
            <h4>Write a Review</h4>
            <div class="star-rating-input" id="starRatingInput">
              ${[1, 2, 3, 4, 5].map(n => `<button type="button" class="${n <= activeReviewRating ? 'active' : ''}" data-star="${n}">★</button>`).join('')}
            </div>
            <div class="form-group">
              <label for="reviewName">Your Name</label>
              <input type="text" id="reviewName" required>
            </div>
            <div class="form-group">
              <label for="reviewText">Your Review</label>
              <textarea id="reviewText" rows="3" required></textarea>
            </div>
            <button type="submit" class="btn btn-outline">Submit Review</button>
          </form>
        </div>
      </div>
    </div>
  `;

  bindProductModalEvents(product);
}

/** Attach event listeners inside product modal */
function bindProductModalEvents(product) {
  const container = document.getElementById('productModalContent');

  container.querySelector('[data-close="productModal"]')?.addEventListener('click', () => closeModal('productModal'));

  container.querySelectorAll('[data-wishlist]').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      toggleWishlist(btn.dataset.wishlist);
    });
  });

  container.querySelectorAll('.size-option').forEach(btn => {
    btn.addEventListener('click', () => {
      activeSizeIndex = parseInt(btn.dataset.sizeIndex, 10);
      activeQuantity = 1;
      renderProductModal(product.id);
    });
  });

  document.getElementById('modalQtyMinus')?.addEventListener('click', () => {
    if (activeQuantity > 1) {
      activeQuantity--;
      document.getElementById('modalQtyValue').textContent = activeQuantity;
    }
  });

  document.getElementById('modalQtyPlus')?.addEventListener('click', () => {
    const size = product.sizes[activeSizeIndex];
    if (activeQuantity < size.stock) {
      activeQuantity++;
      document.getElementById('modalQtyValue').textContent = activeQuantity;
    } else {
      showToast(`Only ${size.stock} available`);
    }
  });

  document.getElementById('modalAddCart')?.addEventListener('click', () => {
    const size = product.sizes[activeSizeIndex];
    if (addToCart(product.id, size.label, activeQuantity)) {
      closeModal('productModal');
    }
  });

  document.getElementById('modalBuyNow')?.addEventListener('click', () => {
    const size = product.sizes[activeSizeIndex];
    buyNow(product.id, size.label, activeQuantity);
    closeModal('productModal');
  });

  container.querySelectorAll('.product-tab-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      container.querySelectorAll('.product-tab-btn').forEach(b => b.classList.remove('active'));
      container.querySelectorAll('.product-tab-panel').forEach(p => p.classList.remove('active'));
      btn.classList.add('active');
      container.querySelector(`[data-panel="${btn.dataset.tab}"]`).classList.add('active');
    });
  });

  container.querySelectorAll('#starRatingInput button').forEach(btn => {
    btn.addEventListener('click', () => {
      activeReviewRating = parseInt(btn.dataset.star, 10);
      container.querySelectorAll('#starRatingInput button').forEach((b, i) => {
        b.classList.toggle('active', i < activeReviewRating);
      });
    });
  });

  document.getElementById('reviewForm')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('reviewName').value.trim();
    const text = document.getElementById('reviewText').value.trim();
    if (!name || !text) return;

    saveReview(product.id, {
      name,
      text,
      rating: activeReviewRating,
      date: new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })
    });

    showToast('Thank you for your review');
    activeReviewRating = 5;
    renderProductModal(product.id);
    renderProducts();
  });
}

/* ============================================
   CHECKOUT
   ============================================ */

/** Initiate Buy Now flow with single product */
function buyNow(productId, sizeLabel, quantity = 1) {
  const product = getProduct(productId);
  const size = product.sizes.find(s => s.label === sizeLabel);
  if (!size || size.stock <= 0) {
    showToast('This item is unavailable');
    return;
  }

  checkoutItems = [{
    productId,
    size: sizeLabel,
    quantity,
    price: size.price,
    sku: size.sku
  }];

  openCheckout();
}

/** Open checkout with cart items */
function openCheckoutFromCart() {
  const cart = getCart();
  if (!cart.length) {
    showToast('Your cart is empty');
    return;
  }
  checkoutItems = cart.map(item => ({ ...item }));
  closeDrawer('cartDrawer');
  openCheckout();
}

/** Open checkout modal and render summary */
function openCheckout() {
  document.getElementById('checkoutFormView').hidden = false;
  document.getElementById('checkoutSuccess').hidden = true;
  document.getElementById('checkoutForm').reset();
  renderCheckoutSummary();
  openModal('checkoutModal');
}

/** Render order summary in checkout */
function renderCheckoutSummary() {
  const container = document.getElementById('checkoutItems');
  container.innerHTML = checkoutItems.map(item => {
    const product = getProduct(item.productId);
    return `
      <div class="checkout-item">
        <img src="${product.image}" alt="${product.name}">
        <div class="checkout-item-info">
          <h4>${product.name}</h4>
          <p>${item.size} · Qty: ${item.quantity} · SKU: ${item.sku}</p>
        </div>
        <span class="checkout-item-price">${formatPrice(item.price * item.quantity)}</span>
      </div>
    `;
  }).join('');

  const { subtotal, tax, total } = calculateTotals(checkoutItems);
  document.getElementById('checkoutSubtotal').textContent = formatPrice(subtotal);
  document.getElementById('checkoutTax').textContent = formatPrice(tax);
  document.getElementById('checkoutTotal').textContent = formatPrice(total);
}

/** Process demo order placement */
function placeOrder(e) {
  e.preventDefault();

  const orderId = 'MB-' + Date.now().toString(36).toUpperCase();
  document.getElementById('checkoutFormView').hidden = true;
  document.getElementById('checkoutSuccess').hidden = false;
  document.getElementById('checkoutOrderId').textContent = `Order ID: ${orderId}`;

  clearCart();
  checkoutItems = [];
  showToast('Order placed successfully');
}

/* ============================================
   SEARCH
   ============================================ */

/** Open search modal */
function openSearch() {
  document.getElementById('searchInput').value = '';
  document.getElementById('searchResults').innerHTML = '';
  openModal('searchModal');
  setTimeout(() => document.getElementById('searchInput').focus(), 300);
}

/** Filter and display search results */
function handleSearch(query) {
  const results = document.getElementById('searchResults');
  const q = query.toLowerCase().trim();

  if (!q) {
    results.innerHTML = '';
    return;
  }

  const matches = PRODUCTS.filter(p =>
    p.name.toLowerCase().includes(q) ||
    p.shortDesc.toLowerCase().includes(q) ||
    p.category.toLowerCase().includes(q)
  );

  if (!matches.length) {
    results.innerHTML = '<p class="search-no-results">No products found</p>';
    return;
  }

  results.innerHTML = matches.map(p => `
    <div class="search-result-item" data-search-id="${p.id}">
      <img src="${p.image}" alt="${p.name}">
      <div class="search-result-info">
        <h4>${p.name}</h4>
        <span>${formatPrice(p.sizes[0].price)}</span>
      </div>
    </div>
  `).join('');

  results.querySelectorAll('.search-result-item').forEach(item => {
    item.addEventListener('click', () => {
      closeModal('searchModal');
      openProductModal(item.dataset.searchId);
    });
  });
}

/* ============================================
   EVENT DELEGATION & INITIALIZATION
   ============================================ */

/** Bind all global event listeners */
function bindEvents() {
  document.getElementById('cartBtn')?.addEventListener('click', () => {
    renderCart();
    openDrawer('cartDrawer');
  });

  document.getElementById('wishlistBtn')?.addEventListener('click', () => {
    renderWishlist();
    openDrawer('wishlistDrawer');
  });

  document.getElementById('searchBtn')?.addEventListener('click', openSearch);

  document.getElementById('overlay')?.addEventListener('click', closeAllPanels);

  document.querySelectorAll('[data-close]').forEach(btn => {
    btn.addEventListener('click', () => {
      const target = btn.dataset.close;
      if (target.includes('Drawer')) closeDrawer(target);
      else closeModal(target);
    });
  });

  document.querySelectorAll('[data-scroll]').forEach(btn => {
    btn.addEventListener('click', () => {
      const target = btn.dataset.scroll;
      closeAllPanels();
      setTimeout(() => {
        document.querySelector(target)?.scrollIntoView({ behavior: 'smooth' });
      }, 300);
    });
  });

  document.getElementById('cartCheckoutBtn')?.addEventListener('click', openCheckoutFromCart);
  document.getElementById('clearCartBtn')?.addEventListener('click', clearCart);
  document.getElementById('checkoutForm')?.addEventListener('submit', placeOrder);

  document.getElementById('bundleBtn')?.addEventListener('click', () => openProductModal('bundle'));

  document.querySelector('[data-action="bundle"]')?.addEventListener('click', (e) => {
    e.preventDefault();
    openProductModal('bundle');
  });

  document.getElementById('searchInput')?.addEventListener('input', (e) => handleSearch(e.target.value));

  document.getElementById('productsGrid')?.addEventListener('click', (e) => {
    const wishBtn = e.target.closest('[data-wishlist]');
    if (wishBtn) {
      e.stopPropagation();
      toggleWishlist(wishBtn.dataset.wishlist);
      return;
    }

    const actionBtn = e.target.closest('[data-action]');
    if (actionBtn) {
      e.stopPropagation();
      const { action, id, size } = actionBtn.dataset;
      if (action === 'view') openProductModal(id);
      else if (action === 'add-cart') addToCart(id, size, 1);
      else if (action === 'buy-now') buyNow(id, size, 1);
      return;
    }

    const card = e.target.closest('.product-card');
    if (card && !e.target.closest('button')) {
      openProductModal(card.dataset.productId);
    }
  });

  document.getElementById('cartItems')?.addEventListener('click', (e) => {
    const item = e.target.closest('.cart-item');
    if (!item) return;
    const { id, size } = item.dataset;

    if (e.target.closest('.cart-qty-minus')) updateCartQuantity(id, size, -1);
    else if (e.target.closest('.cart-qty-plus')) updateCartQuantity(id, size, 1);
    else if (e.target.closest('.cart-item-remove')) removeFromCart(id, size);
  });

  document.getElementById('wishlistItems')?.addEventListener('click', (e) => {
    const item = e.target.closest('.wishlist-item');
    if (!item) return;
    const id = item.dataset.id;

    if (e.target.closest('.wishlist-item-remove')) toggleWishlist(id);
    else if (e.target.closest('.wishlist-add-cart')) {
      addToCart(id, e.target.closest('.wishlist-add-cart').dataset.size, 1);
    } else if (e.target.closest('.wishlist-buy-now')) {
      buyNow(id, e.target.closest('.wishlist-buy-now').dataset.size, 1);
      closeDrawer('wishlistDrawer');
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeAllPanels();
  });
}

/* --- Announcement Bar --- */
function initAnnouncement() {
  const bar = document.getElementById('announcement');
  const closeBtn = document.getElementById('announcementClose');
  if (!bar || !closeBtn) return;

  closeBtn.addEventListener('click', () => {
    bar.classList.add('hidden');
    document.body.classList.add('announcement-hidden');
    setTimeout(() => { bar.style.display = 'none'; }, 400);
  });
}

/* --- Sticky Header --- */
function initHeader() {
  const header = document.getElementById('header');
  const hero = document.getElementById('hero');
  if (!header) return;

  const onScroll = () => {
    const scrollY = window.scrollY;
    const heroHeight = hero ? hero.offsetHeight * 0.15 : 100;
    header.classList.toggle('scrolled', scrollY > heroHeight);

    const announcement = document.getElementById('announcement');
    const announcementHidden = announcement?.classList.contains('hidden') ||
      document.body.classList.contains('announcement-hidden');
    header.classList.toggle('hero-passed', scrollY > 50 || announcementHidden);
  };

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
}

/* --- Mobile Navigation --- */
function initMobileNav() {
  const toggle = document.getElementById('navToggle');
  const menu = document.getElementById('navMenu');
  if (!toggle || !menu) return;

  const closeMenu = () => {
    toggle.classList.remove('active');
    menu.classList.remove('open');
    toggle.setAttribute('aria-expanded', 'false');
    if (!document.body.classList.contains('panel-open')) {
      document.body.style.overflow = '';
    }
  };

  toggle.addEventListener('click', () => {
    const isOpen = menu.classList.toggle('open');
    toggle.classList.toggle('active', isOpen);
    toggle.setAttribute('aria-expanded', isOpen);
    document.body.style.overflow = isOpen ? 'hidden' : '';
  });

  menu.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', closeMenu);
  });

  window.addEventListener('resize', () => {
    if (window.innerWidth > 768) closeMenu();
  });
}

/* --- Scroll Reveal --- */
function initScrollReveal() {
  const reveals = document.querySelectorAll('.reveal:not(.visible)');
  if (!reveals.length) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
  );

  reveals.forEach(el => observer.observe(el));
}

/* --- FAQ Accordion --- */
function initFAQ() {
  const faqList = document.getElementById('faqList');
  if (!faqList) return;

  faqList.querySelectorAll('.faq-item').forEach(item => {
    const question = item.querySelector('.faq-question');
    const answer = item.querySelector('.faq-answer');

    question.addEventListener('click', () => {
      const isActive = item.classList.contains('active');

      faqList.querySelectorAll('.faq-item').forEach(other => {
        other.classList.remove('active');
        other.querySelector('.faq-question').setAttribute('aria-expanded', 'false');
        other.querySelector('.faq-answer').style.maxHeight = null;
      });

      if (!isActive) {
        item.classList.add('active');
        question.setAttribute('aria-expanded', 'true');
        answer.style.maxHeight = answer.scrollHeight + 'px';
      }
    });
  });
}

/* --- Testimonials Slider --- */
function initTestimonials() {
  const track = document.getElementById('testimonialsTrack');
  const prevBtn = document.getElementById('testimonialPrev');
  const nextBtn = document.getElementById('testimonialNext');
  const dotsContainer = document.getElementById('testimonialsDots');
  if (!track || !prevBtn || !nextBtn) return;

  const cards = track.querySelectorAll('.testimonial-card');
  const total = cards.length;
  let current = 0;
  let autoplayTimer;

  cards.forEach((_, i) => {
    const dot = document.createElement('button');
    dot.setAttribute('aria-label', `Go to testimonial ${i + 1}`);
    if (i === 0) dot.classList.add('active');
    dot.addEventListener('click', () => goTo(i));
    dotsContainer.appendChild(dot);
  });

  const dots = dotsContainer.querySelectorAll('button');

  function goTo(index) {
    current = ((index % total) + total) % total;
    track.style.transform = `translateX(-${current * 100}%)`;
    dots.forEach((dot, i) => dot.classList.toggle('active', i === current));
  }

  function next() { goTo(current + 1); }
  function prev() { goTo(current - 1); }

  prevBtn.addEventListener('click', () => { prev(); resetAutoplay(); });
  nextBtn.addEventListener('click', () => { next(); resetAutoplay(); });

  function startAutoplay() { autoplayTimer = setInterval(next, 6000); }
  function resetAutoplay() { clearInterval(autoplayTimer); startAutoplay(); }

  let touchStartX = 0;
  track.addEventListener('touchstart', (e) => {
    touchStartX = e.changedTouches[0].screenX;
  }, { passive: true });

  track.addEventListener('touchend', (e) => {
    const diff = touchStartX - e.changedTouches[0].screenX;
    if (Math.abs(diff) > 50) {
      diff > 0 ? next() : prev();
      resetAutoplay();
    }
  }, { passive: true });

  startAutoplay();
}

/* --- Contact & Newsletter Forms --- */
function initForms() {
  document.getElementById('newsletterForm')?.addEventListener('submit', (e) => {
    e.preventDefault();
    e.target.hidden = true;
    document.getElementById('newsletterSuccess').hidden = false;
    showToast('Welcome to the inner circle');
  });

  document.getElementById('contactForm')?.addEventListener('submit', (e) => {
    e.preventDefault();
    e.target.querySelectorAll('input, select, textarea, button').forEach(el => { el.disabled = true; });
    document.getElementById('contactSuccess').hidden = false;
    showToast('Message sent successfully');
  });
}

/* --- Smooth Anchor Links --- */
function initSmoothAnchors() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
      const targetId = anchor.getAttribute('href');
      if (targetId === '#') return;

      const target = document.querySelector(targetId);
      if (!target) return;

      e.preventDefault();

      const header = document.getElementById('header');
      const headerHeight = header ? header.offsetHeight : 0;
      const announcement = document.getElementById('announcement');
      const announcementHeight = announcement && !announcement.classList.contains('hidden')
        ? announcement.offsetHeight : 0;

      const top = target.getBoundingClientRect().top + window.scrollY - headerHeight - announcementHeight + 1;
      window.scrollTo({ top, behavior: 'smooth' });
    });
  });
}

/* --- App Bootstrap --- */
document.addEventListener('DOMContentLoaded', () => {
  renderProducts();
  renderCart();
  renderWishlist();
  updateBadges();
  bindEvents();
  initAnnouncement();
  initHeader();
  initMobileNav();
  initScrollReveal();
  initFAQ();
  initTestimonials();
  initForms();
  initSmoothAnchors();
});
