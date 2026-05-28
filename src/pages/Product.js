// Marieht Chocolatier - Single Product Detail Page
import { products, cartStore } from '../utils/state';
import { initScrollReveals } from '../utils/animations';

export const Product = {
  render(query) {
    const id = (query && query.id) || '';
    const product = products.find(p => p.id === id);

    if (!product) {
      return `
        <div class="shop-wrapper container" style="text-align:center; padding:100px 0;">
          <h2 style="font-family:var(--font-serif); font-size:2rem; margin-bottom:15px;">Chocolate Creation Not Found</h2>
          <a href="#/shop" class="btn btn-primary btn-glow">Return to Catalog</a>
        </div>
      `;
    }

    const priceText = typeof product.price === 'number' ? `UGX ${product.price.toLocaleString()}` : 'Quote Request';
    const related = products.filter(p => p.category === product.category && p.id !== product.id).slice(0, 3);

    return `
      <div class="shop-wrapper container">
        <div class="product-detail-layout" style="margin-bottom:80px;">
          
          <!-- Image Gallery Grid -->
          <div class="product-gallery-wrap">
            <div class="main-product-img-container">
              <img src="${product.image}" alt="${product.name}" class="main-product-img" id="product-detail-main-img" />
            </div>
            
            ${product.images && product.images.length > 1 ? `
              <div class="thumbnail-row">
                ${product.images.map((imgSrc, idx) => `
                  <button class="thumbnail-btn ${idx === 0 ? 'active' : ''}" data-src="${imgSrc}" aria-label="View Image ${idx + 1}">
                    <img src="${imgSrc}" alt="Thumbnail ${idx}" class="thumbnail-img" />
                  </button>
                `).join('')}
              </div>
            ` : ''}
          </div>

          <!-- Product Specifications -->
          <div class="product-detail-info">
            <span class="product-card-category">${product.category.replace('-', ' ')}</span>
            <h1 class="product-detail-title display-title gold-text">${product.name}</h1>
            
            <div class="product-rating">
              ★★★★★ <span>(5.0 rating)</span>
            </div>

            <div class="product-detail-price" id="detail-price-display">${priceText}</div>

            <p class="product-detail-desc">${product.description}</p>

            <!-- Size Selector -->
            ${product.sizes && product.sizes.length > 1 ? `
              <div style="margin-top:10px;">
                <label class="form-label" style="font-weight:600;">Choose Option / Size:</label>
                <div class="category-tags" style="margin-top:5px; margin-bottom:5px;">
                  ${product.sizes.map((size, idx) => `
                    <button class="category-tag size-select-btn ${idx === 0 ? 'active' : ''}" data-size="${size}">${size}</button>
                  `).join('')}
                </div>
              </div>
            ` : ''}

            <!-- Quantity & Actions -->
            <div class="product-action-row">
              <div class="qty-selector">
                <button class="qty-btn" id="detail-qty-minus">-</button>
                <span class="qty-val" id="detail-qty-value">1</span>
                <button class="qty-btn" id="detail-qty-plus">+</button>
              </div>

              <button class="btn btn-primary btn-glow" id="detail-add-to-cart-btn" style="flex:1;">
                Add To Selection
              </button>

              <button class="btn btn-whatsapp" id="detail-whatsapp-direct-btn">
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"></path></svg>
                Order Direct
              </button>
            </div>

            <!-- Detail Tabs -->
            <div class="product-meta-tabs">
              <div class="tab-headers">
                <button class="tab-header-btn active" data-tab="details">Details</button>
                <button class="tab-header-btn" data-tab="ingredients">Ingredients</button>
                <button class="tab-header-btn" data-tab="packaging">Packaging</button>
              </div>
              <div class="tab-content" id="product-tab-content-body">
                ${product.deliveryNote ? `<p style="margin-bottom:10px;"><strong>Delivery note:</strong> ${product.deliveryNote}</p>` : ''}
                <p>Enjoy luxury chocolates hand-crafted from pesticide-free raw cocoa beans. Every batch is tempered carefully to deliver a smooth shine and a rich melt-in-your-mouth finish.</p>
              </div>
            </div>

          </div>
        </div>

        <!-- Related products section -->
        ${related.length > 0 ? `
          <h2 style="font-family:var(--font-serif); font-size:2rem; margin-bottom:30px; border-bottom:1px solid var(--color-cream-dark); padding-bottom:10px;">You Might Also Indulge In</h2>
          <div class="product-grid" style="margin-bottom:40px;">
            ${related.map(prod => {
              const relPriceText = typeof prod.price === 'number' ? `UGX ${prod.price.toLocaleString()}` : 'Quote Request';
              return `
                <div class="product-card" data-product-id="${prod.id}">
                  <div class="product-card-img-wrap">
                    <img src="${prod.image}" alt="${prod.name}" class="product-card-img" />
                    <div class="product-card-overlay">
                      <a href="#/product?id=${prod.id}" class="product-card-btn" aria-label="View Product">
                        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path><circle cx="12" cy="12" r="3"></circle></svg>
                      </a>
                    </div>
                  </div>
                  <div class="product-card-body">
                    <span class="product-card-category">${prod.category.replace('-', ' ')}</span>
                    <h3 class="product-card-title">${prod.name}</h3>
                    <p class="product-card-text">${prod.shortDescription}</p>
                    <div class="product-card-price-row">
                      <span class="product-card-price">${relPriceText}</span>
                      <a href="#/product?id=${prod.id}" class="product-card-order-btn">View Details</a>
                    </div>
                  </div>
                </div>
              `;
            }).join('')}
          </div>
        ` : ''}

      </div>
    `;
  },

  init(query) {
    const id = (query && query.id) || '';
    const product = products.find(p => p.id === id);
    if (!product) return;

    let selectedSize = (product.sizes && product.sizes[0]) || 'Standard';
    let currentQty = 1;

    // 1. Thumbnail toggle
    const thumbnails = document.querySelectorAll('.thumbnail-btn');
    const mainImg = document.getElementById('product-detail-main-img');
    
    thumbnails.forEach(btn => {
      btn.addEventListener('click', () => {
        thumbnails.forEach(t => t.classList.remove('active'));
        btn.classList.add('active');
        const src = btn.getAttribute('data-src');
        if (mainImg) mainImg.src = src;
      });
    });

    // 2. Size select
    const sizeBtns = document.querySelectorAll('.size-select-btn');
    sizeBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        sizeBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        selectedSize = btn.getAttribute('data-size');
        
        // Dynamic price update simulation
        const priceDisplay = document.getElementById('detail-price-display');
        if (priceDisplay && typeof product.price === 'number') {
          let multiplier = 1;
          if (selectedSize.includes('24') || selectedSize.includes('20') || selectedSize.includes('Large')) multiplier = 1.8;
          if (selectedSize.includes('6') || selectedSize.includes('Small')) multiplier = 0.6;
          const adjustedPrice = Math.round(product.price * multiplier);
          priceDisplay.innerText = `UGX ${adjustedPrice.toLocaleString()}`;
        }
      });
    });

    // 3. Qty adjuster
    const qtyMinus = document.getElementById('detail-qty-minus');
    const qtyPlus = document.getElementById('detail-qty-plus');
    const qtyVal = document.getElementById('detail-qty-value');

    if (qtyMinus && qtyPlus && qtyVal) {
      qtyMinus.addEventListener('click', () => {
        currentQty = Math.max(1, currentQty - 1);
        qtyVal.innerText = currentQty;
      });
      
      qtyPlus.addEventListener('click', () => {
        currentQty += 1;
        qtyVal.innerText = currentQty;
      });
    }

    // 4. Add to cart action
    const addBtn = document.getElementById('detail-add-to-cart-btn');
    if (addBtn) {
      addBtn.addEventListener('click', () => {
        cartStore.addItem(product.id, currentQty, selectedSize);
        
        // Button feedback click animation
        addBtn.innerText = 'Added to selection!';
        addBtn.classList.remove('btn-primary');
        addBtn.style.backgroundColor = '#1C1C1C';
        addBtn.style.color = '#FFFFFF';
        
        setTimeout(() => {
          addBtn.innerText = 'Add To Selection';
          addBtn.classList.add('btn-primary');
          addBtn.style.backgroundColor = '';
          addBtn.style.color = '';
          
          // Open cart drawer for feedback
          const drawer = document.getElementById('cart-drawer-overlay');
          if (drawer) drawer.classList.add('active');
        }, 1200);
      });
    }

    // 5. WhatsApp direct single item order
    const waBtn = document.getElementById('detail-whatsapp-direct-btn');
    if (waBtn) {
      waBtn.addEventListener('click', () => {
        const itemPrice = typeof product.price === 'number' ? `UGX ${product.price.toLocaleString()}` : 'Quote Request';
        let message = `Hello Marieht Chocolatier, I would like to order this product: *${product.name}*\n- *Size/Option:* ${selectedSize}\n- *Quantity:* ${currentQty}\n- *Individual Price:* ${itemPrice}\n\nPlease confirm availability and payment/delivery options!`;
        
        const phoneNo = "256772181348";
        const link = `https://wa.me/${phoneNo}?text=${encodeURIComponent(message)}`;
        window.open(link, '_blank');
      });
    }

    // 6. Meta tabs switcher
    const tabBtns = document.querySelectorAll('.tab-header-btn');
    const tabContent = document.getElementById('product-tab-content-body');
    
    tabBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        tabBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        
        const tab = btn.getAttribute('data-tab');
        if (tab === 'details') {
          tabContent.innerHTML = `
            ${product.deliveryNote ? `<p style="margin-bottom:10px;"><strong>Delivery note:</strong> ${product.deliveryNote}</p>` : ''}
            <p>Enjoy luxury chocolates hand-crafted from pesticide-free raw cocoa beans. Every batch is tempered carefully to deliver a smooth shine and a rich melt-in-your-mouth finish.</p>
          `;
        } else if (tab === 'ingredients') {
          tabContent.innerHTML = `
            <p><strong>Ingredients:</strong> ${product.ingredients || 'Organic cocoa mass, cocoa butter, cane sugar, dairy cream.'}</p>
            <p style="margin-top:10px; font-size:0.8rem; color:var(--color-gold-dark);">Allergen warning: May contain traces of tree nuts, dairy, and soy lecithin.</p>
          `;
        } else if (tab === 'packaging') {
          tabContent.innerHTML = `
            <p><strong>Packaging detail:</strong> ${product.packaging || 'Packed in signature gold-foil slide box.'}</p>
          `;
        }
      });
    });

    initScrollReveals();
  }
};

export default Product;
