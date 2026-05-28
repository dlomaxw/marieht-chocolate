// Marieht Chocolatier - Weddings & Events Page
import { initScrollReveals } from '../utils/animations';

export const Events = {
  render() {
    return `
      <div class="shop-wrapper container">
        <!-- Banner -->
        <div style="position:relative; height:380px; border-radius:8px; overflow:hidden; margin-bottom:50px; border: var(--border-gold-subtle);">
          <img src="/images/IMG_5865.webp" alt="Weddings and Events Banner" style="width:100%; height:100%; object-fit:cover; filter:brightness(0.35);" />
          <div style="position:absolute; top:0; left:0; width:100%; height:100%; background:linear-gradient(to top, rgba(0,0,0,0.85), rgba(0,0,0,0.2));"></div>
          <div style="position:absolute; bottom:40px; left:40px; right:40px; color:var(--color-cream-light);">
            <span class="story-badge">Celebration Design</span>
            <h1 class="display-title gold-text" style="font-size:3rem; line-height:1.2; margin-top:10px;">Chocolates for Weddings &amp; Special Events</h1>
            <p style="margin-top:10px; max-width:700px; font-size:0.95rem; color:var(--color-cream-warm); font-weight:300;">
              Make your most memorable events stand out with luxury artisan treats. From customized guest favours with your monograms to grand dessert banquet platters, we coordinate with your theme.
            </p>
          </div>
        </div>

        <!-- Visual Collection Catalog -->
        <h2 style="font-family:var(--font-serif); font-size:2rem; text-align:center; margin-bottom:10px; color:var(--color-chocolate-dark);">Our Event Offerings</h2>
        <p style="text-align:center; color:var(--color-gold-dark); text-transform:uppercase; font-size:0.75rem; letter-spacing:0.15em; margin-bottom:50px;">Hand-crafted beauty for your guests</p>

        <div class="product-grid" style="margin-bottom:60px; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));">
          <!-- Card 1: Custom Wedding Favours -->
          <div class="product-card">
            <div class="product-card-img-wrap" style="aspect-ratio: 4/3;">
              <img src="/images/IMG_6212_9c005e91-9183-47b4-a32b-cae5163d6fad.webp" alt="Wedding guest favors" class="product-card-img" />
              <span class="product-card-badge">Customized</span>
            </div>
            <div class="product-card-body" style="padding: 20px;">
              <span class="product-card-category">Favours</span>
              <h3 class="product-card-title" style="font-size: 1.25rem;">Wedding Guest Favours</h3>
              <p class="product-card-text" style="font-size: 0.8rem;">Bespoke boxes of 2 or 4 confections wrapped with custom tags, initials, and satin ribbons matching your palette.</p>
              <div class="product-card-price-row">
                <button class="product-card-order-btn select-event-btn" data-package="Individual Favor Boxes (2 confections each)" style="width:100%;">Select Package</button>
              </div>
            </div>
          </div>

          <!-- Card 2: Bridal Showers -->
          <div class="product-card">
            <div class="product-card-img-wrap" style="aspect-ratio: 4/3;">
              <img src="/images/IMG_6172.webp" alt="Bridal Shower Chocolates" class="product-card-img" />
              <span class="product-card-badge">Vibrant</span>
            </div>
            <div class="product-card-body" style="padding: 20px;">
              <span class="product-card-category">Bridal Shower</span>
              <h3 class="product-card-title" style="font-size: 1.25rem;">Bridal Shower Bonbons</h3>
              <p class="product-card-text" style="font-size: 0.8rem;">Glistening hand-painted chocolate gems in pastels, pinks, and gold dust, filled with champagne or wild fruit purees.</p>
              <div class="product-card-price-row">
                <button class="product-card-order-btn select-event-btn" data-package="Individual Favor Boxes (4 confections each)" style="width:100%;">Select Package</button>
              </div>
            </div>
          </div>

          <!-- Card 3: Grand Dessert Buffets -->
          <div class="product-card">
            <div class="product-card-img-wrap" style="aspect-ratio: 4/3;">
              <img src="/images/IMG_5865.webp" alt="Dessert Buffet Platter" class="product-card-img" />
              <span class="product-card-badge">Banquets</span>
            </div>
            <div class="product-card-body" style="padding: 20px;">
              <span class="product-card-category">Buffet Service</span>
              <h3 class="product-card-title" style="font-size: 1.25rem;">Grand Banquet Platters</h3>
              <p class="product-card-text" style="font-size: 0.8rem;">Spectacular gold-plated serving trays arranged with assorted bonbons, dusted truffles, and chocolate clusters.</p>
              <div class="product-card-price-row">
                <button class="product-card-order-btn select-event-btn" data-package="Grand Buffet Serving Trays" style="width:100%;">Select Package</button>
              </div>
            </div>
          </div>

          <!-- Card 4: VIP Gifts -->
          <div class="product-card">
            <div class="product-card-img-wrap" style="aspect-ratio: 4/3;">
              <img src="/images/IMG_7774 (1).webp" alt="VIP Anniversary Hampers" class="product-card-img" />
              <span class="product-card-badge">Hampers</span>
            </div>
            <div class="product-card-body" style="padding: 20px;">
              <span class="product-card-category">VIP Guests</span>
              <h3 class="product-card-title" style="font-size: 1.25rem;">Anniversary &amp; VIP Gifts</h3>
              <p class="product-card-text" style="font-size: 0.8rem;">Luxury gift baskets containing chocolate flakes, spreads, and signature boxes to thank special wedding guests or event sponsors.</p>
              <div class="product-card-price-row">
                <button class="product-card-order-btn select-event-btn" data-package="Bespoke Curated Gift Hampers for VIPs" style="width:100%;">Select Package</button>
              </div>
            </div>
          </div>
        </div>

        <div class="checkout-grid">
          <!-- Information Column -->
          <div style="display:flex; flex-direction:column; gap:25px; padding-right:10px;">
            <span class="story-badge">Event Logistics</span>
            <h3 style="font-family:var(--font-serif); font-size:1.8rem; color:var(--color-chocolate-dark);">How We Coordinate Your Event</h3>
            
            <div style="display:flex; flex-direction:column; gap:15px; font-size:0.9rem; color:var(--color-chocolate-light);">
              <p>
                <strong>1. Initial Design Consultation:</strong> Submit the inquiry form. We will arrange a consultation call or WhatsApp session to review colors, ribbons, monogram vectors, and flavor wishes.
              </p>
              <p>
                <strong>2. Flavor Selection &amp; Customization:</strong> Select from our signature ganaches or request a unique flavor (e.g. coffee caramel, passion fruit glaze) matching your cake or event styling.
              </p>
              <p>
                <strong>3. Temperature-Safe Delivery:</strong> We coordinate directly with your wedding coordinator or venue manager to deliver chocolates in cooled insulation carriers directly to the venue in Kampala.
              </p>
            </div>
            <div style="border-radius:8px; overflow:hidden; border:var(--border-gold-subtle); height:220px; margin-top:10px;">
              <img src="/images/IMG_4103.webp" alt="Table Favours Detail" style="width:100%; height:100%; object-fit:cover;" />
            </div>
          </div>

          <!-- Event Inquiry Form -->
          <div class="checkout-card" id="event-form-section">
            <h2 class="checkout-title gold-text">Event Inquiry Form</h2>
            <form id="event-inquiry-form">
              <div class="form-group">
                <label class="form-label" for="e-name">Your Full Name</label>
                <input type="text" id="e-name" class="form-control" placeholder="e.g. Sandra N." required />
              </div>

              <div class="form-row">
                <div class="form-group">
                  <label class="form-label" for="e-phone">WhatsApp Number</label>
                  <input type="tel" id="e-phone" class="form-control" placeholder="e.g. +256..." required />
                </div>
                <div class="form-group">
                  <label class="form-label" for="e-date">Event Date</label>
                  <input type="date" id="e-date" class="form-control" required />
                </div>
              </div>

              <div class="form-row">
                <div class="form-group">
                  <label class="form-label" for="e-type">Celebration Type</label>
                  <select id="e-type" class="form-control">
                    <option value="Wedding Day">Wedding Day</option>
                    <option value="Bridal Shower">Bridal Shower</option>
                    <option value="Birthday Gala">Birthday Gala</option>
                    <option value="Baby Shower">Baby Shower</option>
                    <option value="Anniversary Party">Anniversary Party</option>
                  </select>
                </div>
                <div class="form-group">
                  <label class="form-label" for="e-guests">Approx. Guest Count</label>
                  <input type="text" id="e-guests" class="form-control" placeholder="e.g. 150 guests" required />
                </div>
              </div>

              <div class="form-group">
                <label class="form-label" for="e-products">Desired Chocolate Presentation</label>
                <select id="e-products" class="form-control">
                  <option value="Individual Favor Boxes (2 confections each)">Individual Favor Boxes (2 confections each)</option>
                  <option value="Individual Favor Boxes (4 confections each)">Individual Favor Boxes (4 confections each)</option>
                  <option value="Grand Buffet Serving Trays">Grand Buffet Serving Trays</option>
                  <option value="Bespoke Curated Gift Hampers for VIPs">Bespoke Curated Gift Hampers for VIPs</option>
                  <option value="Bespoke Assorted Platters & Boxes Mix">Bespoke Assorted Platters &amp; Boxes Mix</option>
                </select>
              </div>

              <div class="form-group">
                <label class="form-label" for="e-details">Theme Details (Color scheme, ribbon matching, name tags)</label>
                <textarea id="e-details" class="form-control" rows="4" placeholder="Detail your event colors, specific font/text wishes, and custom ribbon needs..." required></textarea>
              </div>

              <button type="submit" class="btn btn-primary btn-glow" style="width:100%; margin-top:10px;">
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"></path></svg>
                Plan Event on WhatsApp
              </button>
            </form>
          </div>
        </div>
      </div>
    `;
  },

  init() {
    // 1. Select package buttons listener
    const selectBtns = document.querySelectorAll('.select-event-btn');
    const selectDropdown = document.getElementById('e-products');
    const formSection = document.getElementById('event-form-section');

    selectBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        const pkgValue = btn.getAttribute('data-package');
        if (selectDropdown) {
          selectDropdown.value = pkgValue;
        }
        
        // Scroll smoothly to form section
        if (formSection) {
          formSection.scrollIntoView({ behavior: 'smooth' });
          
          // Flash border effect
          formSection.style.borderColor = '#D4AF37';
          formSection.style.boxShadow = '0 0 15px rgba(212, 175, 55, 0.4)';
          setTimeout(() => {
            formSection.style.borderColor = '';
            formSection.style.boxShadow = '';
          }, 1500);
        }
      });
    });

    // 2. Submit form
    const form = document.getElementById('event-inquiry-form');
    if (form) {
      form.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const name = document.getElementById('e-name').value;
        const phone = document.getElementById('e-phone').value;
        const date = document.getElementById('e-date').value;
        const type = document.getElementById('e-type').value;
        const guests = document.getElementById('e-guests').value;
        const productSelection = selectDropdown.value;
        const details = document.getElementById('e-details').value;

        let message = `🍫 *MARIEHT CHOCOLATIER - EVENT ORDER PLANNER* 🍫\n\n`;
        message += `*Contact Info:*\n`;
        message += `- *Name:* ${name}\n`;
        message += `- *WhatsApp:* ${phone}\n\n`;
        
        message += `*Event Specifications:*\n`;
        message += `- *Date:* ${date}\n`;
        message += `- *Type:* ${type}\n`;
        message += `- *Guests count:* ${guests}\n`;
        message += `- *Requested Package:* ${productSelection}\n\n`;
        
        message += `*Custom styling brief:*\n${details}\n\n`;
        message += `Please review and provide details regarding delivery options and custom pricing. Thank you!`;

        const phoneNo = "256772181348";
        const encodedText = encodeURIComponent(message);
        const waLink = `https://wa.me/${phoneNo}?text=${encodedText}`;

        window.open(waLink, '_blank');
      });
    }
    
    initScrollReveals();
  }
};

export default Events;
