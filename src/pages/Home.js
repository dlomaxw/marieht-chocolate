// Marieht Chocolatier - Home Page View
import { products, cartStore } from '../utils/state';
import { initScrollReveals, animateGalleryItems } from '../utils/animations';

export const Home = {
  render() {
    // Pick 4 featured products to show
    const featured = products.slice(0, 4);

    // Pick a few gallery items to show
    const galleryItems = [
      { img: "/images/IMG_6172.webp", cat: "bonbons", title: "Hand-painted Gems" },
      { img: "/images/IMG_6218.webp", cat: "bars", title: "Bundibugyo 80% Cocoa Bar" },
      { img: "/images/IMG_6200.webp", cat: "truffles", title: "Cocoa Dust Truffles" },
      { img: "/images/IMG_7774.webp", cat: "hampers", title: "Royal Gifting Box" },
      { img: "/images/IMG_5865.webp", cat: "events", title: "Grand Event Platter" },
      { img: "/images/IMG_6212_9c005e91-9183-47b4-a32b-cae5163d6fad.webp", cat: "seasonal", title: "Bespoke Monograms" },
      { img: "/images/IMG_8312.webp", cat: "seasonal", title: "Festive Baubles" },
      { img: "/images/IMG_9107.webp", cat: "bonbons", title: "Artisan Chocolate Jar" },
    ];

    return `
      <!-- 1. Hero Section -->
      <section class="hero">
        <div class="hero-bg-wrapper">
          <img src="/images/IMG_7774.webp" alt="Marieht Chocolates Background" class="hero-bg" />
        </div>
        <div class="hero-overlay"></div>
        <div class="floating-elements">
          <img src="/images/logo_-_transparent_-_MARIEHT_CHOCOLATIER.webp" alt="" class="floating-leaf floating-leaf-1" style="border-radius: 50%; opacity: 0.1;" />
          <img src="/images/logo_-_transparent_-_MARIEHT_CHOCOLATIER.webp" alt="" class="floating-leaf floating-leaf-2" style="border-radius: 50%; opacity: 0.1;" />
          <img src="/images/IMG_6172.webp" alt="" class="floating-chocolate floating-choc-1" style="border-radius: 8px; max-width: 60px;" />
          <img src="/images/IMG_6200.webp" alt="" class="floating-chocolate floating-choc-2" style="border-radius: 8px; max-width: 80px;" />
        </div>
        <div class="hero-content">
          <span class="hero-subtitle">Ugandan Luxury Chocolatier</span>
          <h1 class="hero-title">Bespoke Chocolates, Crafted for Every Occasion</h1>
          <p class="hero-description">
            Discover luxury chocolate collections made with passion, creativity, and premium ingredients in Uganda. From elegant gifts to custom event pieces, Marieht Chocolatier brings beauty, flavour, and indulgence together.
          </p>
          <div class="hero-actions">
            <a href="#/shop" class="btn btn-primary btn-glow">Shop Collection</a>
            <a href="https://wa.me/256772181348?text=Hello%20Marieht%20Chocolatier%2C%20I%20would%20like%20to%20order%20chocolates." target="_blank" rel="noopener" class="btn btn-secondary">Order on WhatsApp</a>
            <a href="#/custom-orders" class="btn btn-dark">Custom Request</a>
          </div>
        </div>
        <div class="scroll-indicator-wrap" id="scroll-to-story">
          <span class="scroll-text">Scroll Down</span>
          <div class="scroll-mouse">
            <div class="scroll-wheel"></div>
          </div>
        </div>
      </section>

      <!-- 2. Brand Introduction & Storytelling -->
      <section class="section" id="story-intro">
        <div class="container brand-intro-split">
          <div class="brand-intro-text">
            <span class="story-badge">Artisan Story</span>
            <h2 class="story-heading">Born from Passion,<br/>Perfected in Kampala</h2>
            <p class="story-paragraph">
              Step into the delicious world of Marieht Chocolatier — where tradition meets playful innovation. Born from a mother’s passion and a daughter’s creative spark, every chocolate is crafted to make gifting, celebrations, and indulgent moments unforgettable.
            </p>
            <p class="story-paragraph" style="opacity: 0.8; font-size: 0.95rem;">
              We believe in value addition after the cocoa is harvested. By using premium, organic Ugandan beans and hand-crafting every recipe, we create pieces that represent the beauty and warmth of East Africa.
            </p>
            <div>
              <a href="#/about" class="btn btn-secondary" style="margin-top: 10px;">Read Our Full Journey</a>
            </div>
          </div>
          <div class="brand-intro-visual">
            <img src="/images/IMG_6186.webp" alt="Painting Bonbons" class="intro-img" />
          </div>
        </div>
      </section>

      <!-- Story Scroll Section -->
      <section class="section section-dark story-section">
        <div class="container">
          <h2 class="section-title">Crafting the Ascent</h2>
          <p class="section-subtitle">How a mother-daughter dream is redefining African luxury</p>
          
          <div class="story-scroll-wrapper">
            <div class="story-timeline-track">
              <div class="story-timeline-progress"></div>
            </div>
            
            <!-- Block 1 -->
            <div class="story-scroll-block">
              <div class="story-scroll-node"></div>
              <div class="story-scroll-card">
                <div class="story-step-num">01</div>
                <h3 class="story-step-title">The Spark of Creation</h3>
                <p class="story-step-desc">
                  Our journey started in a small family kitchen. A mother's lifetime recipes combined with a daughter's creative artistic drive. We set out to prove that world-class chocolates could be crafted locally in Uganda, blending premium confectionery standards with local heritage.
                </p>
              </div>
              <div class="story-scroll-media">
                <img src="/images/IMG_6197.webp" alt="The Spark" class="story-media-img" />
              </div>
            </div>

            <!-- Block 2 -->
            <div class="story-scroll-block">
              <div class="story-scroll-node"></div>
              <div class="story-scroll-card">
                <div class="story-step-num">02</div>
                <h3 class="story-step-title">Organic Ugandan Roots</h3>
                <p class="story-step-desc">
                  We source organic, pesticide-free cocoa beans from smallholder farmers in the Bundibugyo region. Through sustainable boxes fermentation innovation, we unlock the beans' deep, natural notes of plum and warm spices, ensuring our farmers earn 50% premiums.
                </p>
              </div>
              <div class="story-scroll-media">
                <img src="/images/IMG_6266.webp" alt="Organic Roots" class="story-media-img" />
              </div>
            </div>

            <!-- Block 3 -->
            <div class="story-scroll-block">
              <div class="story-scroll-node"></div>
              <div class="story-scroll-card">
                <div class="story-step-num">03</div>
                <h3 class="story-step-title">The Hand-Painted Finish</h3>
                <p class="story-step-desc">
                  Every single bonbon is hand-painted in our kitchen using pure, colored cocoa butter. This detailed process takes hours, transforming every chocolate shell into a sparkling gemstone filled with custom local fruit ganaches, coffee caramel, or cream.
                </p>
              </div>
              <div class="story-scroll-media">
                <img src="/images/IMG_6172.webp" alt="Hand Painting" class="story-media-img" />
              </div>
            </div>

            <!-- Block 4 -->
            <div class="story-scroll-block">
              <div class="story-scroll-node"></div>
              <div class="story-scroll-card">
                <div class="story-step-num">04</div>
                <h3 class="story-step-title">To the Borders of East Africa</h3>
                <p class="story-step-desc">
                  From a boutique Kampala brand, we are expanding our wings. Marieht is scaling up production capacity to supply five-star hotel lounges, international airports, corporate VIP clients, and bespoke weddings across Uganda, Kenya, Rwanda, and beyond.
                </p>
              </div>
              <div class="story-scroll-media">
                <img src="/images/IMG_6212_9c005e91-9183-47b4-a32b-cae5163d6fad.webp" alt="Regional Growth" class="story-media-img" />
              </div>
            </div>

          </div>
        </div>
      </section>

      <!-- 3. Product Collections Section -->
      <section class="section">
        <div class="container">
          <h2 class="section-title">The Collections</h2>
          <p class="section-subtitle">Exquisite recipes made for pure indulgence</p>
          
          <div class="product-grid">
            <!-- Card 1 -->
            <div class="product-card">
              <div class="product-card-img-wrap">
                <img src="/images/IMG_6172.webp" alt="Artisan Bonbons" class="product-card-img" />
              </div>
              <div class="product-card-body">
                <span class="product-card-category">Luxury Ganache</span>
                <h3 class="product-card-title">Artisan Bonbons</h3>
                <p class="product-card-text">Individually hand-painted chocolate gems filled with vibrant, silky fillings and local fruits.</p>
                <div class="product-card-price-row">
                  <span class="product-card-price">From UGX 35,000</span>
                  <a href="#/category?type=bonbons" class="product-card-order-btn">View Range</a>
                </div>
              </div>
            </div>

            <!-- Card 2 -->
            <div class="product-card">
              <div class="product-card-img-wrap">
                <img src="/images/IMG_6218.webp" alt="Chocolate Bars" class="product-card-img" />
              </div>
              <div class="product-card-body">
                <span class="product-card-category">Single-Origin</span>
                <h3 class="product-card-title">Chocolate Bars</h3>
                <p class="product-card-text">Pure, organic single-origin chocolate bars showing the volcanic terroir of Western Uganda.</p>
                <div class="product-card-price-row">
                  <span class="product-card-price">UGX 18,000</span>
                  <a href="#/category?type=chocolate-bars" class="product-card-order-btn">View Range</a>
                </div>
              </div>
            </div>

            <!-- Card 3 -->
            <div class="product-card">
              <div class="product-card-img-wrap">
                <img src="/images/IMG_6200.webp" alt="Truffles" class="product-card-img" />
              </div>
              <div class="product-card-body">
                <span class="product-card-category">Velvet Dusted</span>
                <h3 class="product-card-title">Gourmet Truffles</h3>
                <p class="product-card-text">Rich whipped chocolate ganache rolled in pure raw cocoa powder or luxurious gold dust.</p>
                <div class="product-card-price-row">
                  <span class="product-card-price">From UGX 50,000</span>
                  <a href="#/category?type=truffles" class="product-card-order-btn">View Range</a>
                </div>
              </div>
            </div>

            <!-- Card 4 -->
            <div class="product-card">
              <div class="product-card-img-wrap">
                <img src="/images/IMG_7774.webp" alt="Gift Hampers" class="product-card-img" />
              </div>
              <div class="product-card-body">
                <span class="product-card-category">Curated Gifts</span>
                <h3 class="product-card-title">Gift Hampers</h3>
                <p class="product-card-text">Splendid gift hampers wrapped with custom ribbons, spreads, and signature boxes.</p>
                <div class="product-card-price-row">
                  <span class="product-card-price">From UGX 220,000</span>
                  <a href="#/category?type=gift-hampers" class="product-card-order-btn">View Range</a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- 4. Featured Products Section -->
      <section class="section" style="background-color: var(--color-cream-warm);">
        <div class="container">
          <h2 class="section-title">Featured Creations</h2>
          <p class="section-subtitle">Our master chocolatier's recommendations</p>
          
          <div class="product-grid">
            ${featured.map(prod => {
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
        </div>
      </section>

      <!-- 5. Bespoke Chocolate Experience Section -->
      <section class="section section-dark">
        <div class="container brand-intro-split">
          <div class="brand-intro-visual">
            <img src="/images/IMG_6212_9c005e91-9183-47b4-a32b-cae5163d6fad.webp" alt="Bespoke Chocolates" class="intro-img" />
          </div>
          <div class="brand-intro-text">
            <span class="story-badge">Custom Services</span>
            <h2 class="story-heading">Create Your Own Chocolate Experience</h2>
            <p class="story-paragraph">
              Whether you are organizing a luxury product launch, celebrating a milestone, or seeking personalized guest treats, Marieht Chocolatier brings your brand or dream to life in sweet, edible form.
            </p>
            <div style="margin: 15px 0; display: flex; flex-direction: column; gap: 10px;">
              <div style="display:flex; align-items:center; gap:10px;">
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="color:var(--color-gold-primary)"><polyline points="20 6 9 17 4 12"></polyline></svg>
                <span>Bespoke monograms and initials printed on chocolates</span>
              </div>
              <div style="display:flex; align-items:center; gap:10px;">
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="color:var(--color-gold-primary)"><polyline points="20 6 9 17 4 12"></polyline></svg>
                <span>Custom flavor profiles reflecting brand ingredients</span>
              </div>
              <div style="display:flex; align-items:center; gap:10px;">
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="color:var(--color-gold-primary)"><polyline points="20 6 9 17 4 12"></polyline></svg>
                <span>Bespoke color ribbon detailing and luxury slide packaging</span>
              </div>
            </div>
            <div class="hero-actions" style="justify-content: flex-start; margin-top: 15px;">
              <a href="#/custom-orders" class="btn btn-primary btn-glow">Request Custom Design</a>
              <a href="https://wa.me/256772181348?text=Hello%20Marieht%20Chocolatier%2C%20I%20would%20like%20to%20request%20a%20custom%20chocolate%20order." target="_blank" rel="noopener" class="btn btn-whatsapp">
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"></path></svg>
                Chat on WhatsApp
              </a>
            </div>
          </div>
        </div>
      </section>

      <!-- 6. Hotel & Corporate Partnerships -->
      <section class="section" style="background-color: var(--color-cream-light);">
        <div class="container">
          <h2 class="section-title">Hotel &amp; Corporate Partnerships</h2>
          <p class="section-subtitle">Make your brand unforgettable through fine chocolate</p>
          
          <div class="benefits-grid">
            <div class="benefit-card" style="background-color: var(--color-white); color: var(--color-chocolate-dark);">
              <div class="benefit-icon">🏢</div>
              <h3 class="benefit-title">Amenity &amp; Turn-down Service</h3>
              <p class="benefit-desc" style="color:var(--color-chocolate-light)">
                Custom mini branded chocolates for luxury hotel rooms, suites, and airport lounge check-ins. Leave a memorable impression.
              </p>
            </div>
            
            <div class="benefit-card" style="background-color: var(--color-white); color: var(--color-chocolate-dark);">
              <div class="benefit-icon">🎁</div>
              <h3 class="benefit-title">Branded Corporate Gifts</h3>
              <p class="benefit-desc" style="color:var(--color-chocolate-light)">
                Bespoke chocolate boxes containing company ribbons and printed cards for client appreciation, VIP rewards, and events.
              </p>
            </div>
            
            <div class="benefit-card" style="background-color: var(--color-white); color: var(--color-chocolate-dark);">
              <div class="benefit-icon">✈️</div>
              <h3 class="benefit-title">Airlines &amp; Regional VIPs</h3>
              <p class="benefit-desc" style="color:var(--color-chocolate-light)">
                Premium chocolate gift boxes containing custom tasting menus suited for regional and international airline guests.
              </p>
            </div>
          </div>
          
          <div style="text-align: center; margin-top: 50px;">
            <a href="#/corporate-hotels" class="btn btn-secondary">Request Partnership Proposal</a>
          </div>
        </div>
      </section>

      <!-- 7. Weddings & Events Section -->
      <section class="section section-dark" style="background-image: linear-gradient(rgba(18, 10, 7, 0.9), rgba(18, 10, 7, 0.9)), url('/images/IMG_5865.webp'); background-size: cover; background-position: center;">
        <div class="container" style="text-align: center; max-width: 800px;">
          <span class="story-badge">Celebrations</span>
          <h2 class="section-title" style="margin-top: 15px; font-size: 3rem;">Elegant Chocolates for Weddings &amp; Special Events</h2>
          <p class="story-paragraph" style="margin-bottom: 40px; font-size: 1.1rem; color: var(--color-cream-warm);">
            From beautiful guest favors designed around your table settings to monumental chocolate banquets, Marieht Chocolatier adds absolute sweetness and visual perfection to your weddings, showers, and birthdays in Uganda.
          </p>
          <div class="hero-actions">
            <a href="#/weddings-events" class="btn btn-primary btn-glow">Plan My Event Order</a>
            <a href="https://wa.me/256772181348?text=Hello%20Marieht%20Chocolatier%2C%20I%20would%20like%20chocolates%20for%20an%20event%2Fwedding." target="_blank" rel="noopener" class="btn btn-whatsapp">
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"></path></svg>
              Discuss Event on WhatsApp
            </a>
          </div>
        </div>
      </section>

      <!-- 8. Testimonials Section -->
      <section class="section">
        <div class="container">
          <h2 class="section-title">Loved by Connoisseurs</h2>
          <p class="section-subtitle">What our clients say about Marieht</p>
          
          <div class="benefits-grid" style="grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));">
            <div class="benefit-card" style="background-color: var(--color-white); color: var(--color-chocolate-dark); border: var(--border-gold-subtle); padding: 40px 30px;">
              <div class="product-rating" style="margin-bottom: 15px;">★★★★★</div>
              <p class="story-paragraph" style="font-style: italic; font-size: 0.95rem; color:var(--color-chocolate-light)">
                "We commissioned Marieht for our daughter's wedding favors. The customized boxes with gold ribbons perfectly matched the decor, and the bonbons were so delicious our guests are still asking where they can get them!"
              </p>
              <h4 style="margin-top: 20px; font-size: 1rem; color:var(--color-chocolate-dark)">- Fiona N., Kampala</h4>
            </div>

            <div class="benefit-card" style="background-color: var(--color-white); color: var(--color-chocolate-dark); border: var(--border-gold-subtle); padding: 40px 30px;">
              <div class="product-rating" style="margin-bottom: 15px;">★★★★★</div>
              <p class="story-paragraph" style="font-style: italic; font-size: 0.95rem; color:var(--color-chocolate-light)">
                "The corporate gift boxes Marieht created for our end-of-year partners were incredible. Every detail, from the gold embossing of our company logo to the unique coffee ganache, screamed luxury."
              </p>
              <h4 style="margin-top: 20px; font-size: 1rem; color:var(--color-chocolate-dark)">- Denis M., Tech Executive</h4>
            </div>

            <div class="benefit-card" style="background-color: var(--color-white); color: var(--color-chocolate-dark); border: var(--border-gold-subtle); padding: 40px 30px;">
              <div class="product-rating" style="margin-bottom: 15px;">★★★★★</div>
              <p class="story-paragraph" style="font-style: italic; font-size: 0.95rem; color:var(--color-chocolate-light)">
                "Their 80% Dark Chocolate Bar is easily the best chocolate in East Africa. Bold, organic, naturally fruit-infused notes that tell you it's pure Ugandan single-origin cocoa. Absolutely recommend!"
              </p>
              <h4 style="margin-top: 20px; font-size: 1rem; color:var(--color-chocolate-dark)">- Sophie L., Pastry Chef</h4>
            </div>
          </div>
        </div>
      </section>

      <!-- 9. Rich Gallery Section with Filters -->
      <section class="section" style="background-color: var(--color-cream-warm);">
        <div class="container">
          <h2 class="section-title">Visual Indulgence</h2>
          <p class="section-subtitle">Browse our craft chocolate gallery</p>
          
          <!-- Category Filters -->
          <div class="category-tags" style="justify-content: center; margin-bottom: 30px;">
            <button class="category-tag active" data-filter="all">All Photos</button>
            <button class="category-tag" data-filter="bonbons">Bonbons</button>
            <button class="category-tag" data-filter="bars">Bars</button>
            <button class="category-tag" data-filter="truffles">Truffles</button>
            <button class="category-tag" data-filter="hampers">Hampers</button>
            <button class="category-tag" data-filter="events">Events &amp; Trays</button>
            <button class="category-tag" data-filter="seasonal">Bespoke &amp; Seasonal</button>
          </div>

          <!-- Masonry Gallery -->
          <div class="gallery-grid" id="home-gallery-grid">
            ${galleryItems.map(item => `
              <div class="gallery-item" data-category="${item.cat}" data-src="${item.img}" data-caption="${item.title}">
                <img src="${item.img}" alt="${item.title}" class="gallery-img" />
                <div class="gallery-overlay">
                  <h4 class="gallery-overlay-title">${item.title}</h4>
                  <span class="gallery-overlay-cat">${item.cat}</span>
                </div>
              </div>
            `).join('')}
          </div>
        </div>
      </section>

      <!-- 10. Final CTA Section -->
      <section class="section section-dark" style="background-image: linear-gradient(rgba(18, 10, 7, 0.85), rgba(18, 10, 7, 0.85)), url('/images/IMG_7774 (1).webp'); background-size: cover; background-position: center; padding: 120px 0;">
        <div class="container" style="text-align: center; max-width: 750px;">
          <h2 class="section-title" style="font-size: 3rem; color:var(--color-cream-light)">Ready to Taste Something Beautiful?</h2>
          <p class="story-paragraph" style="margin-bottom: 40px; color:var(--color-cream-warm)">
            Step into our boutique shop or custom design kitchen. Treat yourself, surprise a loved one, or leave a lasting impression on your wedding guests and business clients.
          </p>
          <div class="hero-actions">
            <a href="#/shop" class="btn btn-primary btn-glow">Shop Now</a>
            <a href="https://wa.me/256772181348?text=Hello%20Marieht%20Chocolatier%2C%20I%20would%20like%20to%20order%20chocolates." target="_blank" rel="noopener" class="btn btn-whatsapp">
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"></path></svg>
              Order on WhatsApp
            </a>
            <a href="#/custom-orders" class="btn btn-secondary">Request Custom Chocolates</a>
          </div>
        </div>
      </section>
    `;
  },

  init() {
    // 1. Scroll down indicator click
    const scrollIndicator = document.getElementById('scroll-to-story');
    if (scrollIndicator) {
      scrollIndicator.addEventListener('click', () => {
        const intro = document.getElementById('story-intro');
        if (intro) {
          intro.scrollIntoView({ behavior: 'smooth' });
        }
      });
    }

    // 2. Set up Gallery tagging filters
    const filterBtns = document.querySelectorAll('.category-tags button');
    const galleryGrid = document.getElementById('home-gallery-grid');
    
    if (filterBtns && galleryGrid) {
      const items = galleryGrid.querySelectorAll('.gallery-item');
      
      filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
          // Remove active class
          filterBtns.forEach(b => b.classList.remove('active'));
          btn.classList.add('active');
          
          const filter = btn.getAttribute('data-filter');
          
          items.forEach(item => {
            const category = item.getAttribute('data-category');
            if (filter === 'all' || category === filter) {
              item.style.display = 'block';
            } else {
              item.style.display = 'none';
            }
          });

          // Trigger stagger animation for filtered gallery items
          animateGalleryItems();
        });
      });
    }

    // 3. Set up Lightbox click triggers for gallery items
    const galleryItems = document.querySelectorAll('.gallery-item');
    const lightbox = document.getElementById('gallery-lightbox');
    const lightboxImg = document.getElementById('lightbox-image');
    const lightboxCaption = document.getElementById('lightbox-caption');
    
    if (galleryItems && lightbox && lightboxImg) {
      galleryItems.forEach(item => {
        item.addEventListener('click', () => {
          const src = item.getAttribute('data-src');
          const caption = item.getAttribute('data-caption');
          
          lightboxImg.src = src;
          lightboxCaption.innerText = caption;
          lightbox.classList.add('active');
        });
      });
    }

    // 4. Set up ScrollReveals & Timeline progress in animations
    initScrollReveals();

    // 5. Initial gallery entrance stagger
    animateGalleryItems();
  }
};

export default Home;

