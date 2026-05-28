// Marieht Chocolatier - Shop Page View
import { products, cartStore } from '../utils/state';
import { initScrollReveals } from '../utils/animations';

export const Shop = {
  render(query) {
    // Determine pre-selected category from URL query (e.g. ?category=bonbons)
    const activeCategory = (query && query.category) || 'all';

    return `
      <div class="shop-wrapper container">
        <div class="shop-hero">
          <span class="story-badge">Fine Selection</span>
          <h1 class="display-title gold-text" style="font-size:3rem; margin-top:10px;">The Marieht Chocolate Catalog</h1>
          <p class="story-paragraph" style="max-width: 600px; margin: 15px auto 0 auto; color: var(--color-chocolate-light)">
            Indulge in our collection of hand-crafted bonbons, single-origin chocolate bars, gourmet truffles, and luxury gift hampers. Sourced sustainably, made with passion.
          </p>
        </div>

        <!-- Controls -->
        <div class="shop-controls">
          <!-- Live Search -->
          <div class="search-input-wrap">
            <span class="search-icon-inside">
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>
            </span>
            <input type="text" id="shop-search-field" class="search-field" placeholder="Search chocolates..." />
          </div>

          <!-- Sorting -->
          <div class="filter-sort-wrap">
            <label for="shop-sort" class="form-label" style="margin-bottom:0; font-weight:500;">Sort By:</label>
            <select id="shop-sort" class="select-custom">
              <option value="default">Featured</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
              <option value="rating">Top Rated</option>
            </select>
          </div>
        </div>

        <!-- Categories tags -->
        <div class="category-tags" style="margin-bottom:40px;">
          <button class="category-tag ${activeCategory === 'all' ? 'active' : ''}" data-category="all">All Items</button>
          <button class="category-tag ${activeCategory === 'bonbons' ? 'active' : ''}" data-category="bonbons">Bonbons</button>
          <button class="category-tag ${activeCategory === 'chocolate-bars' ? 'active' : ''}" data-category="chocolate-bars">Bars</button>
          <button class="category-tag ${activeCategory === 'truffles' ? 'active' : ''}" data-category="truffles">Truffles</button>
          <button class="category-tag ${activeCategory === 'gift-hampers' ? 'active' : ''}" data-category="gift-hampers">Hampers</button>
          <button class="category-tag ${activeCategory === 'party-trays' ? 'active' : ''}" data-category="party-trays">Party Trays</button>
          <button class="category-tag ${activeCategory === 'christmas' ? 'active' : ''}" data-category="christmas">Festive</button>
          <button class="category-tag ${activeCategory === 'hot-chocolate' ? 'active' : ''}" data-category="hot-chocolate">Hot Cocoa</button>
          <button class="category-tag ${activeCategory === 'custom' ? 'active' : ''}" data-category="custom">Bespoke</button>
        </div>

        <!-- Catalog Grid -->
        <div class="product-grid" id="shop-product-grid">
          <!-- Filled dynamically by JavaScript -->
        </div>
      </div>
    `;
  },

  init(query) {
    let currentCategory = (query && query.category) || 'all';
    let searchQuery = '';
    let currentSort = 'default';

    // Renders the catalog grid based on state filters
    function renderGrid() {
      const grid = document.getElementById('shop-product-grid');
      if (!grid) return;

      // Filter catalog
      let filtered = products.filter(prod => {
        const matchesCategory = currentCategory === 'all' || prod.category === currentCategory;
        const matchesSearch = prod.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                              prod.shortDescription.toLowerCase().includes(searchQuery.toLowerCase());
        return matchesCategory && matchesSearch;
      });

      // Sort catalog
      if (currentSort === 'price-low') {
        filtered.sort((a, b) => {
          const priceA = typeof a.price === 'number' ? a.price : 999999;
          const priceB = typeof b.price === 'number' ? b.price : 999999;
          return priceA - priceB;
        });
      } else if (currentSort === 'price-high') {
        filtered.sort((a, b) => {
          const priceA = typeof a.price === 'number' ? a.price : 0;
          const priceB = typeof b.price === 'number' ? b.price : 0;
          return priceB - priceA;
        });
      } else if (currentSort === 'rating') {
        filtered.sort((a, b) => b.rating - a.rating);
      }

      if (filtered.length === 0) {
        grid.innerHTML = `
          <div style="grid-column: 1/-1; text-align: center; padding: 60px 0; color: var(--color-chocolate-light)">
            <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" style="opacity:0.4; margin-bottom:15px;"><circle cx="12" cy="12" r="10"></circle><line x1="8" y1="12" x2="16" y2="12"></line></svg>
            <p>No products match your search/filter parameters.</p>
          </div>
        `;
        return;
      }

      grid.innerHTML = filtered.map(prod => {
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
      }).join('');
      
      // Animate cards reveal on grid refresh
      initScrollReveals();
    }

    // Set up search field listener
    const searchField = document.getElementById('shop-search-field');
    if (searchField) {
      searchField.addEventListener('input', (e) => {
        searchQuery = e.target.value;
        renderGrid();
      });
    }

    // Set up sort listener
    const sortSelect = document.getElementById('shop-sort');
    if (sortSelect) {
      sortSelect.addEventListener('change', (e) => {
        currentSort = e.target.value;
        renderGrid();
      });
    }

    // Set up category tags click listeners
    const tags = document.querySelectorAll('.category-tag');
    tags.forEach(tag => {
      tag.addEventListener('click', () => {
        tags.forEach(t => t.classList.remove('active'));
        tag.classList.add('active');
        
        currentCategory = tag.getAttribute('data-category');
        renderGrid();
      });
    });

    // Render initially
    renderGrid();
  }
};

export default Shop;
