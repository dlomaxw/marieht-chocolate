// Marieht Chocolatier - Main Application Entry
import { router } from './utils/router';
import { cartStore, products } from './utils/state';
import { initBackgroundParticles, hidePreloader, initScrollReveals } from './utils/animations';

// Import Styling System (Vite gathers and bundles these)
import './styles/global.css';
import './styles/hero.css';
import './styles/story.css';
import './styles/pages.css';

// Import Page Views
import Home from './pages/Home';
import Shop from './pages/Shop';
import Category from './pages/Category';
import Bespoke from './pages/Bespoke';
import Events from './pages/Events';
import Corporate from './pages/Corporate';
import About from './pages/About';
import Gallery from './pages/Gallery';
import Contact from './pages/Contact';
import Cart from './pages/Cart';
import Terms from './pages/Terms';
import Product from './pages/Product';

// ==========================================================================
// 1. Register SPA Routes
// ==========================================================================
router.register('/', Home);
router.register('/shop', Shop);

// Direct Custom Category Routes (Satisfies requirements for direct pages)
router.register('/bonbons', {
  render: () => Category.render({ type: 'bonbons' }),
  init: () => Category.init({ type: 'bonbons' })
});
router.register('/chocolate-bars', {
  render: () => Category.render({ type: 'chocolate-bars' }),
  init: () => Category.init({ type: 'chocolate-bars' })
});
router.register('/truffles', {
  render: () => Category.render({ type: 'truffles' }),
  init: () => Category.init({ type: 'truffles' })
});
router.register('/gift-hampers', {
  render: () => Category.render({ type: 'gift-hampers' }),
  init: () => Category.init({ type: 'gift-hampers' })
});
router.register('/party-trays', {
  render: () => Category.render({ type: 'party-trays' }),
  init: () => Category.init({ type: 'party-trays' })
});
router.register('/christmas', {
  render: () => Category.render({ type: 'christmas' }),
  init: () => Category.init({ type: 'christmas' })
});
router.register('/hot-chocolate', {
  render: () => Category.render({ type: 'hot-chocolate' }),
  init: () => Category.init({ type: 'hot-chocolate' })
});

// Dynamic Query Router Endpoint
router.register('/category', Category);

// Specialities and Utilities
router.register('/custom-orders', Bespoke);
router.register('/weddings-events', Events);
router.register('/corporate-hotels', Corporate);
router.register('/about', About);
router.register('/gallery', Gallery);
router.register('/contact', Contact);
router.register('/checkout', Cart);
router.register('/terms', Terms);
router.register('/product', Product);

// ==========================================================================
// 2. Cart Drawer Render Logic
// ==========================================================================
function updateCartDrawerUI(store) {
  // Update Navbar & Mobile Bar badges
  const count = store.getItemCount();
  const badges = document.querySelectorAll('#cart-count-badge, #cart-count-badge-mobile');
  badges.forEach(b => {
    b.innerText = count;
    b.style.display = count > 0 ? 'flex' : 'none';
  });

  const cartBody = document.getElementById('cart-drawer-body');
  const cartTotalVal = document.getElementById('cart-total-value');
  const checkoutBtn = document.getElementById('cart-checkout-btn');

  if (!cartBody) return;

  const items = store.items;
  
  if (items.length === 0) {
    cartBody.innerHTML = `
      <div class="empty-cart-view">
        <span class="empty-cart-icon">🍫</span>
        <h3>Your selection is empty</h3>
        <p style="font-size:0.85rem; text-align:center; max-width:240px; margin-top:5px;">Indulge in our collection to find your favorite chocolates.</p>
      </div>
    `;
    if (cartTotalVal) cartTotalVal.innerText = 'UGX 0';
    if (checkoutBtn) {
      checkoutBtn.style.pointerEvents = 'none';
      checkoutBtn.style.opacity = '0.5';
    }
    return;
  }

  if (checkoutBtn) {
    checkoutBtn.style.pointerEvents = 'auto';
    checkoutBtn.style.opacity = '1';
  }

  // Populate list
  cartBody.innerHTML = items.map(item => {
    const itemPrice = typeof item.price === 'number' ? `UGX ${(item.price * item.quantity).toLocaleString()}` : 'Quote Request';
    return `
      <div class="cart-item">
        <img src="${item.image}" alt="${item.name}" class="cart-item-image" />
        <div class="cart-item-info">
          <h4 class="cart-item-name">${item.name}</h4>
          <span class="cart-item-size">${item.size}</span>
          <span class="cart-item-price">${itemPrice}</span>
          <div class="cart-item-actions">
            <div class="qty-selector">
              <button class="qty-btn drawer-qty-minus" data-id="${item.id}" data-size="${item.size}">-</button>
              <span class="qty-val">${item.quantity}</span>
              <button class="qty-btn drawer-qty-plus" data-id="${item.id}" data-size="${item.size}">+</button>
            </div>
            <button class="remove-item-btn drawer-remove-btn" data-id="${item.id}" data-size="${item.size}">
              Remove
            </button>
          </div>
        </div>
      </div>
    `;
  }).join('');

  if (cartTotalVal) {
    cartTotalVal.innerText = `UGX ${store.getTotal().toLocaleString()}`;
  }

  // Bind events within Drawer
  bindDrawerEvents();
}

function bindDrawerEvents() {
  const minusBtns = document.querySelectorAll('.drawer-qty-minus');
  const plusBtns = document.querySelectorAll('.drawer-qty-plus');
  const removeBtns = document.querySelectorAll('.drawer-remove-btn');

  minusBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const id = btn.getAttribute('data-id');
      const size = btn.getAttribute('data-size');
      const item = cartStore.items.find(i => i.id === id && i.size === size);
      if (item) cartStore.updateQuantity(id, size, item.quantity - 1);
    });
  });

  plusBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const id = btn.getAttribute('data-id');
      const size = btn.getAttribute('data-size');
      const item = cartStore.items.find(i => i.id === id && i.size === size);
      if (item) cartStore.updateQuantity(id, size, item.quantity + 1);
    });
  });

  removeBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const id = btn.getAttribute('data-id');
      const size = btn.getAttribute('data-size');
      cartStore.removeItem(id, size);
    });
  });
}

// ==========================================================================
// 3. Quick View Modal Implementation
// ==========================================================================
function openQuickView(productId) {
  const product = products.find(p => p.id === productId);
  if (!product) return;

  const modal = document.getElementById('quickview-modal');
  const modalBody = document.getElementById('quickview-modal-body');
  if (!modal || !modalBody) return;

  const priceText = typeof product.price === 'number' ? `UGX ${product.price.toLocaleString()}` : 'Quote Request';

  modalBody.innerHTML = `
    <div class="product-detail-layout" style="gap:30px;">
      <div class="main-product-img-container">
        <img src="${product.image}" alt="${product.name}" class="main-product-img" />
      </div>
      <div class="product-detail-info" style="gap:15px;">
        <span class="product-card-category">${product.category.replace('-', ' ')}</span>
        <h2 class="display-title gold-text" style="font-size:1.8rem; line-height:1.2;">${product.name}</h2>
        <div class="product-rating">★★★★★</div>
        <div class="product-detail-price" id="modal-price-display">${priceText}</div>
        <p style="font-size:0.85rem; line-height:1.6; color:var(--color-chocolate-light);">${product.shortDescription}</p>
        
        <!-- Options selection -->
        ${product.sizes && product.sizes.length > 1 ? `
          <div>
            <label class="form-label" style="font-size:0.8rem; font-weight:600;">Choose Option:</label>
            <div class="category-tags" style="margin-top:4px; margin-bottom:4px; overflow-x:auto;">
              ${product.sizes.map((size, idx) => `
                <button class="category-tag modal-size-btn ${idx === 0 ? 'active' : ''}" data-size="${size}" style="padding:6px 12px; font-size:0.75rem;">${size}</button>
              `).join('')}
            </div>
          </div>
        ` : ''}

        <!-- Qty and actions -->
        <div class="product-action-row" style="gap:10px; margin-top:5px;">
          <div class="qty-selector">
            <button class="qty-btn" id="modal-qty-minus">-</button>
            <span class="qty-val" id="modal-qty-value">1</span>
            <button class="qty-btn" id="modal-qty-plus">+</button>
          </div>
          <button class="btn btn-primary btn-glow" id="modal-add-btn" style="padding:10px 20px; font-size:0.75rem; flex:1;">
            Add To Selection
          </button>
          <a href="#/product?id=${product.id}" class="btn btn-secondary" id="modal-view-full-btn" style="padding:10px 15px; font-size:0.75rem;">
            Full Page
          </a>
        </div>
      </div>
    </div>
  `;

  modal.classList.add('active');

  // Bind modal inner actions
  let selectedSize = (product.sizes && product.sizes[0]) || 'Standard';
  let qty = 1;

  const sizeBtns = modalBody.querySelectorAll('.modal-size-btn');
  sizeBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      sizeBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      selectedSize = btn.getAttribute('data-size');

      // Adjust price for sizes
      const priceDisplay = document.getElementById('modal-price-display');
      if (priceDisplay && typeof product.price === 'number') {
        let multiplier = 1;
        if (selectedSize.includes('24') || selectedSize.includes('20') || selectedSize.includes('Large')) multiplier = 1.8;
        if (selectedSize.includes('6') || selectedSize.includes('Small')) multiplier = 0.6;
        const adjustedPrice = Math.round(product.price * multiplier);
        priceDisplay.innerText = `UGX ${adjustedPrice.toLocaleString()}`;
      }
    });
  });

  const minus = document.getElementById('modal-qty-minus');
  const plus = document.getElementById('modal-qty-plus');
  const val = document.getElementById('modal-qty-value');

  if (minus && plus && val) {
    minus.addEventListener('click', () => {
      qty = Math.max(1, qty - 1);
      val.innerText = qty;
    });
    plus.addEventListener('click', () => {
      qty += 1;
      val.innerText = qty;
    });
  }

  const addBtn = document.getElementById('modal-add-btn');
  if (addBtn) {
    addBtn.addEventListener('click', () => {
      cartStore.addItem(product.id, qty, selectedSize);
      
      // Feedback UI
      addBtn.innerText = 'Added!';
      setTimeout(() => {
        modal.classList.remove('active');
        // Open Cart Drawer
        const drawer = document.getElementById('cart-drawer-overlay');
        if (drawer) drawer.classList.add('active');
      }, 500);
    });
  }
}

// ==========================================================================
// 4. Global Page Interceptors
// ==========================================================================
function bindGlobalPageInterceptors() {
  document.addEventListener('click', (e) => {
    // 1. Intercept Quick View buttons
    const quickViewBtn = e.target.closest('.quick-view-trigger');
    if (quickViewBtn) {
      const id = quickViewBtn.getAttribute('data-id');
      openQuickView(id);
      return;
    }

    // 2. Intercept Add to Cart buttons
    const addToCartBtn = e.target.closest('.add-to-cart-trigger');
    if (addToCartBtn) {
      const id = addToCartBtn.getAttribute('data-id');
      cartStore.addItem(id, 1);
      
      // Open Cart Drawer
      const drawer = document.getElementById('cart-drawer-overlay');
      if (drawer) drawer.classList.add('active');
      return;
    }
  });
}

// ==========================================================================
// 5. Initial App Setup
// ==========================================================================
document.addEventListener('DOMContentLoaded', () => {
  // Initialize Router
  router.init('app');

  // Start background canvas particles
  initBackgroundParticles();

  // Hide preloader smoothly
  hidePreloader();

  // Bind global page actions
  bindGlobalPageInterceptors();

  // Subscribe cart drawer rendering to state changes
  cartStore.subscribe(updateCartDrawerUI);
  updateCartDrawerUI(cartStore); // Initial render

  // 1. Cart Drawer toggles
  const cartOverlay = document.getElementById('cart-drawer-overlay');
  const openCartBtns = document.querySelectorAll('#open-cart-btn, #open-cart-btn-mobile');
  const closeCartBtn = document.getElementById('close-cart-btn');
  const continueShoppingBtn = document.getElementById('continue-shopping-btn');
  const checkoutBtn = document.getElementById('cart-checkout-btn');

  if (cartOverlay) {
    openCartBtns.forEach(btn => {
      btn.addEventListener('click', () => cartOverlay.classList.add('active'));
    });
    
    const closeDrawer = () => cartOverlay.classList.remove('active');
    
    if (closeCartBtn) closeCartBtn.addEventListener('click', closeDrawer);
    if (continueShoppingBtn) continueShoppingBtn.addEventListener('click', closeDrawer);
    if (checkoutBtn) checkoutBtn.addEventListener('click', closeDrawer);
    
    // Close on clicking overlay background
    cartOverlay.addEventListener('click', (e) => {
      if (e.target === cartOverlay) closeDrawer();
    });
  }

  // 2. Quick View Modal close toggles
  const quickViewModal = document.getElementById('quickview-modal');
  const closeQuickViewBtn = document.getElementById('close-quickview-btn');
  if (quickViewModal && closeQuickViewBtn) {
    const closeModal = () => quickViewModal.classList.remove('active');
    closeQuickViewBtn.addEventListener('click', closeModal);
    quickViewModal.addEventListener('click', (e) => {
      if (e.target === quickViewModal) closeModal();
    });
  }

  // 3. Gallery Lightbox close toggles
  const lightbox = document.getElementById('gallery-lightbox');
  const closeLightboxBtn = document.getElementById('close-lightbox-btn');
  if (lightbox && closeLightboxBtn) {
    const closeLightbox = () => lightbox.classList.remove('active');
    closeLightboxBtn.addEventListener('click', closeLightbox);
    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox) closeLightbox();
    });
  }

  // 4. Mobile hamburger drawer menu toggle
  const menuBtn = document.getElementById('menu-toggle-btn');
  const navMenu = document.getElementById('nav-menu');
  if (menuBtn && navMenu) {
    menuBtn.addEventListener('click', () => {
      navMenu.classList.toggle('active');
      
      // Toggle button SVG between hamburger and close
      menuBtn.innerHTML = navMenu.classList.contains('active') 
        ? `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>`
        : `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="3" y1="12" x2="21" y2="12"></line><line x1="3" y1="6" x2="21" y2="6"></line><line x1="3" y1="18" x2="21" y2="18"></line></svg>`;
    });

    // Close mobile menu on clicking any navigation links
    navMenu.querySelectorAll('.nav-link').forEach(link => {
      link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        menuBtn.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="3" y1="12" x2="21" y2="12"></line><line x1="3" y1="6" x2="21" y2="6"></line><line x1="3" y1="18" x2="21" y2="18"></line></svg>`;
      });
    });
  }

  // 5. Sticky header and Back to Top scroll listeners
  const header = document.getElementById('main-header');
  const backToTopBtn = document.getElementById('back-to-top-btn');

  window.addEventListener('scroll', () => {
    const scrollPos = window.scrollY;
    
    // Header scrolled state
    if (header) {
      if (scrollPos > 40) {
        header.classList.add('scrolled');
      } else {
        header.classList.remove('scrolled');
      }
    }

    // Back to top button visibility
    if (backToTopBtn) {
      if (scrollPos > 300) {
        backToTopBtn.classList.add('visible');
      } else {
        backToTopBtn.classList.remove('visible');
      }
    }
  });

  if (backToTopBtn) {
    backToTopBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // 6. Footer Newsletter submission
  const newsletterForm = document.getElementById('newsletter-form-elem');
  if (newsletterForm) {
    newsletterForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const input = newsletterForm.querySelector('input');
      
      // Sweet notification feedback
      const email = input.value;
      input.value = '';
      alert(`Thank you for joining our VIP list! Custom offers will be sent to: ${email}`);
    });
  }
});
