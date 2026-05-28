// Marieht Chocolatier - Category Landing Page
import { products, cartStore } from '../utils/state';
import { initScrollReveals } from '../utils/animations';

export const Category = {
  render(query) {
    const categoryType = (query && query.type) || 'bonbons';
    
    // Category Details Mapping
    const categoryMeta = {
      'bonbons': {
        title: "Artisanal Bonbons",
        desc: "Individually hand-painted Belgian-style chocolate gems, filled with local Ugandan fruits, salted caramel, coffee ganache, and natural infusions.",
        image: "/images/IMG_6172.webp"
      },
      'chocolate-bars': {
        title: "Single-Origin Chocolate Bars",
        desc: "Crafted directly from organic cocoa beans sourced from Western Uganda, highlighting the volcanic soil and natural terroir profiles.",
        image: "/images/IMG_6218.webp"
      },
      'truffles': {
        title: "Gourmet Truffles",
        desc: "Velvety dark chocolate ganache rolled in unsweetened organic cocoa powder or dusted in luxurious edible gold.",
        image: "/images/IMG_6200.webp"
      },
      'gift-hampers': {
        title: "Bespoke Gift Hampers",
        desc: "Unforgettable gift hampers wrapped with custom satin ribbons, containing signature box arrangements and artisan spreads.",
        image: "/images/IMG_7774.webp"
      },
      'party-trays': {
        title: "Elegant Party Trays",
        desc: "Large banquet platters arranged with assorted bonbons and truffles. Perfect for corporate lounges, weddings, and celebrations.",
        image: "/images/IMG_5865.webp"
      },
      'christmas': {
        title: "Christmas &amp; Festive Collection",
        desc: "Special seasonal chocolates including hollow gold-dusted baubles and warm holiday ginger-spiced bars.",
        image: "/images/IMG_8312.webp"
      },
      'hot-chocolate': {
        title: "Signature Hot Chocolate",
        desc: "Premium shaved dark chocolate flakes with real vanilla and cinnamon spices, creating thick European-style drinking chocolate.",
        image: "/images/IMG_9107.webp"
      },
      'custom': {
        title: "Bespoke &amp; Custom Chocolates",
        desc: "Chocolates custom-shaped, branded, and packaged for weddings, birthdays, corporate gifts, and luxury VIP events.",
        image: "/images/IMG_6212_9c005e91-9183-47b4-a32b-cae5163d6fad.webp"
      }
    };

    const currentMeta = categoryMeta[categoryType] || categoryMeta['bonbons'];
    
    // Filter matching products
    const catProducts = products.filter(p => p.category === categoryType);

    return `
      <div class="shop-wrapper container">
        <div style="position:relative; height:320px; border-radius:8px; overflow:hidden; margin-bottom:40px; border: var(--border-gold-subtle);">
          <img src="${currentMeta.image}" alt="${currentMeta.title}" style="width:100%; height:100%; object-fit:cover; filter:brightness(0.5);" />
          <div style="position:absolute; top:0; left:0; width:100%; height:100%; background:linear-gradient(to top, rgba(0,0,0,0.8), rgba(0,0,0,0.2));"></div>
          <div style="position:absolute; bottom:40px; left:40px; right:40px; color:var(--color-cream-light);">
            <a href="#/shop" style="font-size:0.75rem; text-transform:uppercase; letter-spacing:0.15em; color:var(--color-gold-primary); display:flex; align-items:center; gap:5px; margin-bottom:10px;">
              <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><line x1="19" y1="12" x2="5" y2="12"></line><polyline points="12 19 5 12 12 19"></polyline></svg>
              Back to Catalog
            </a>
            <h1 class="display-title gold-text" style="font-size:2.8rem;">${currentMeta.title}</h1>
            <p style="margin-top:10px; max-width:700px; font-size:0.95rem; color:var(--color-cream-warm); font-weight:300;">${currentMeta.desc}</p>
          </div>
        </div>

        <!-- Products Grid -->
        <h2 style="font-family:var(--font-serif); font-size:1.8rem; margin-bottom:30px; border-bottom:1px solid var(--color-cream-dark); padding-bottom:10px;">Collection Offerings</h2>
        
        ${catProducts.length === 0 ? `
          <div style="text-align:center; padding:60px 0; color:var(--color-chocolate-light)">
            <p>Our seasonal kitchen is currently preparing new additions. Contact us for custom commissions!</p>
            <a href="#/contact" class="btn btn-secondary" style="margin-top:20px;">Contact Boutique</a>
          </div>
        ` : `
          <div class="product-grid" id="cat-product-grid">
            ${catProducts.map(prod => {
              const priceText = typeof prod.price === 'number' ? `UGX ${prod.price.toLocaleString()}` : 'Quote Request';
              return `
                <div class="product-card" data-product-id="${prod.id}">
                  <div class="product-card-img-wrap">
                    <img src="${prod.image}" alt="${prod.name}" class="product-card-img" />
                    <div class="product-card-overlay">
                      <button class="product-card-btn quick-view-trigger" data-id="${prod.id}" aria-label="Quick View">
                        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path><circle cx="12" cy="12" r="3"></circle></svg>
                      </button>
                      <button class="product-card-btn add-to-cart-trigger" data-id="${prod.id}" aria-label="Add to Cart">
                        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="21" r="1"></circle><circle cx="20" cy="21" r="1"></circle><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path></svg>
                      </button>
                    </div>
                  </div>
                  <div class="product-card-body">
                    <span class="product-card-category">${prod.category.replace('-', ' ')}</span>
                    <h3 class="product-card-title">${prod.name}</h3>
                    <p class="product-card-text">${prod.shortDescription}</p>
                    <div class="product-card-price-row">
                      <span class="product-card-price">${priceText}</span>
                      <button class="product-card-order-btn add-to-cart-trigger" data-id="${prod.id}">Add To Cart</button>
                    </div>
                  </div>
                </div>
              `;
            }).join('')}
          </div>
        `}
      </div>
    `;
  },

  init(query) {
    // Re-initialize ScrollTrigger reveals for category page cards
    initScrollReveals();
  }
};

export default Category;
