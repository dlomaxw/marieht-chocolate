// Marieht Chocolatier - Hotels & Corporate Gifts Page
import { initScrollReveals } from '../utils/animations';

export const Corporate = {
  render() {
    return `
      <div class="shop-wrapper container">
        <!-- Banner -->
        <div style="position:relative; height:380px; border-radius:8px; overflow:hidden; margin-bottom:50px; border: var(--border-gold-subtle);">
          <img src="/images/IMG_7774 (1).webp" alt="Corporate Gifts Banner" style="width:100%; height:100%; object-fit:cover; filter:brightness(0.32);" />
          <div style="position:absolute; top:0; left:0; width:100%; height:100%; background:linear-gradient(to top, rgba(0,0,0,0.85), rgba(0,0,0,0.2));"></div>
          <div style="position:absolute; bottom:40px; left:40px; right:40px; color:var(--color-cream-light);">
            <span class="story-badge">B2B Partnerships</span>
            <h1 class="display-title gold-text" style="font-size:3rem; line-height:1.2; margin-top:10px;">Premium Chocolates for Hotels &amp; Corporate Brands</h1>
            <p style="margin-top:10px; max-width:700px; font-size:0.95rem; color:var(--color-cream-warm); font-weight:300;">
              Marieht Chocolatier can create branded chocolate pieces, welcome treats, guest-room chocolates, corporate gift boxes, and customised packaging for hotels, restaurants, companies, and VIP clients.
            </p>
          </div>
        </div>

        <!-- Partnership Options Catalog -->
        <h2 style="font-family:var(--font-serif); font-size:2rem; text-align:center; margin-bottom:10px; color:var(--color-chocolate-dark);">Corporate Partnership Options</h2>
        <p style="text-align:center; color:var(--color-gold-dark); text-transform:uppercase; font-size:0.75rem; letter-spacing:0.15em; margin-bottom:50px;">World-class chocolate branding for your business</p>

        <div class="product-grid" style="margin-bottom:60px; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));">
          <!-- Card 1: Hotel Amenities -->
          <div class="product-card">
            <div class="product-card-img-wrap" style="aspect-ratio: 4/3;">
              <img src="/images/IMG_6218.webp" alt="Hotel room turn-down bars" class="product-card-img" />
              <span class="product-card-badge">Amenities</span>
            </div>
            <div class="product-card-body" style="padding: 20px;">
              <span class="product-card-category">Hotels &amp; Lodges</span>
              <h3 class="product-card-title" style="font-size: 1.25rem;">Turn-down Room Mini-Bars</h3>
              <p class="product-card-text" style="font-size: 0.8rem;">Custom mini-size single-origin chocolate bars wrapped in gold foil and branded sleeves containing your hotel monogram.</p>
              <div class="product-card-price-row">
                <button class="product-card-order-btn select-package-btn" data-package="Hotel Room Turn-down Service Mini-bars" style="width:100%;">Select Category</button>
              </div>
            </div>
          </div>

          <!-- Card 2: Corporate Gift Boxes -->
          <div class="product-card">
            <div class="product-card-img-wrap" style="aspect-ratio: 4/3;">
              <img src="/images/IMG_7774.webp" alt="Corporate VIP Hamper" class="product-card-img" />
              <span class="product-card-badge">Premium</span>
            </div>
            <div class="product-card-body" style="padding: 20px;">
              <span class="product-card-category">VIP Relations</span>
              <h3 class="product-card-title" style="font-size: 1.25rem;">VIP Gift hampers</h3>
              <p class="product-card-text" style="font-size: 0.8rem;">Ultra-premium rigid boxes loaded with assorted bonbons, custom spreads, and hot chocolate flaking jars with matching ribbons.</p>
              <div class="product-card-price-row">
                <button class="product-card-order-btn select-package-btn" data-package="VIP Custom Gift Hampers" style="width:100%;">Select Category</button>
              </div>
            </div>
          </div>

          <!-- Card 3: Event Platters -->
          <div class="product-card">
            <div class="product-card-img-wrap" style="aspect-ratio: 4/3;">
              <img src="/images/IMG_4104.webp" alt="Corporate events platter" class="product-card-img" />
              <span class="product-card-badge">Platters</span>
            </div>
            <div class="product-card-body" style="padding: 20px;">
              <span class="product-card-category">Corporate Events</span>
              <h3 class="product-card-title" style="font-size: 1.25rem;">Meeting &amp; Lounge Platters</h3>
              <p class="product-card-text" style="font-size: 0.8rem;">Premium tasting platters arranged with assorted hand-painted bonbons, ganache truffles, and cocoa bites for lounge service.</p>
              <div class="product-card-price-row">
                <button class="product-card-order-btn select-package-btn" data-package="Branded Event Giveaway Trays" style="width:100%;">Select Category</button>
              </div>
            </div>
          </div>

          <!-- Card 4: Co-branded giveaways -->
          <div class="product-card">
            <div class="product-card-img-wrap" style="aspect-ratio: 4/3;">
              <img src="/images/IMG_6212_9c005e91-9183-47b4-a32b-cae5163d6fad.webp" alt="Co-branded logo chocolates" class="product-card-img" />
              <span class="product-card-badge">Custom</span>
            </div>
            <div class="product-card-body" style="padding: 20px;">
              <span class="product-card-category">Marketing</span>
              <h3 class="product-card-title" style="font-size: 1.25rem;">Co-Branded Retail Sleeves</h3>
              <p class="product-card-text" style="font-size: 0.8rem;">Custom chocolate bars carrying your brand's colors and graphics, or chocolate medallions engraved with corporate logos.</p>
              <div class="product-card-price-row">
                <button class="product-card-order-btn select-package-btn" data-package="Co-Branded Custom Retail Sleeves" style="width:100%;">Select Category</button>
              </div>
            </div>
          </div>
        </div>

        <div class="checkout-grid">
          <!-- Information Column -->
          <div style="display:flex; flex-direction:column; gap:25px; padding-right:10px;">
            <span class="story-badge">Wholesale Logistics</span>
            <h3 style="font-family:var(--font-serif); font-size:1.8rem; color:var(--color-chocolate-dark);">B2B Services &amp; Sourcing</h3>
            
            <div style="display:flex; flex-direction:column; gap:15px; font-size:0.9rem; color:var(--color-chocolate-light);">
              <p>
                <strong>1. Branded Assets Setup:</strong> Provide your logo vectors or brand guidelines. We print custom chocolate boxes and outer sleeves that perfectly match your corporate color palette.
              </p>
              <p>
                <strong>2. Volume Sourcing Sla:</strong> We establish scheduled monthly turn-down service deliveries for hotels and lodges, maintaining constant fresh supplies.
              </p>
              <p>
                <strong>3. Tax Compliant Invoicing:</strong> We provide fully registered tax invoices for corporate accounting, with billing schedules arranged around purchase orders.
              </p>
            </div>
            
            <div style="border-radius:8px; overflow:hidden; border:var(--border-gold-subtle); height:220px; margin-top:10px;">
              <img src="/images/IMG_9107.webp" alt="Gourmet jars detail" style="width:100%; height:100%; object-fit:cover;" />
            </div>
          </div>

          <!-- Proposal Request Form -->
          <div class="checkout-card" id="proposal-form-section">
            <h2 class="checkout-title gold-text">Proposal Request Form</h2>
            <form id="corporate-proposal-form">
              <div class="form-group">
                <label class="form-label" for="c-name">Contact Person Full Name</label>
                <input type="text" id="c-name" class="form-control" placeholder="e.g. David O." required />
              </div>

              <div class="form-group">
                <label class="form-label" for="c-company">Company / Hotel Name</label>
                <input type="text" id="c-company" class="form-control" placeholder="e.g. Serena Hotel Kampala" required />
              </div>

              <div class="form-row">
                <div class="form-group">
                  <label class="form-label" for="c-phone">WhatsApp Number</label>
                  <input type="tel" id="c-phone" class="form-control" placeholder="e.g. +256..." required />
                </div>
                <div class="form-group">
                  <label class="form-label" for="c-email">Work Email Address</label>
                  <input type="email" id="c-email" class="form-control" placeholder="e.g. corporate@hotel.com" required />
                </div>
              </div>

              <div class="form-group">
                <label class="form-label" for="c-option">Partnership Focus Option</label>
                <select id="c-option" class="form-control">
                  <option value="Hotel Room Turn-down Service Mini-bars">Hotel Room Turn-down Service Mini-bars</option>
                  <option value="Corporate Client Gifting Boxes">Corporate Client Gifting Boxes</option>
                  <option value="Branded Event Giveaway Trays">Branded Event Giveaway Trays</option>
                  <option value="VIP Custom Gift Hampers">VIP Custom Gift Hampers</option>
                  <option value="Co-Branded Custom Retail Sleeves">Co-Branded Custom Retail Sleeves</option>
                </select>
              </div>

              <div class="form-group">
                <label class="form-label" for="c-details">Detailed Brief &amp; Sizing requirements</label>
                <textarea id="c-details" class="form-control" rows="4" placeholder="Detail quantity parameters, ribbon configurations, timeline wishes, and custom logo request details..." required></textarea>
              </div>

              <button type="submit" class="btn btn-primary btn-glow" style="width:100%; margin-top:10px;">
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"></path></svg>
                Request Proposal on WhatsApp
              </button>
            </form>
          </div>
        </div>
      </div>
    `;
  },

  init() {
    // 1. Select package button listeners
    const selectBtns = document.querySelectorAll('.select-package-btn');
    const selectDropdown = document.getElementById('c-option');
    const formSection = document.getElementById('proposal-form-section');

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

    // 2. Submit form to WhatsApp
    const form = document.getElementById('corporate-proposal-form');
    if (form) {
      form.addEventListener('submit', (e) => {
        e.preventDefault();

        const name = document.getElementById('c-name').value;
        const company = document.getElementById('c-company').value;
        const phone = document.getElementById('c-phone').value;
        const email = document.getElementById('c-email').value;
        const option = selectDropdown.value;
        const details = document.getElementById('c-details').value;

        let message = `🍫 *MARIEHT CHOCOLATIER - PARTNERSHIP PROPOSAL REQUEST* 🍫\n\n`;
        message += `*Contact Info:*\n`;
        message += `- *Name:* ${name}\n`;
        message += `- *Company/Hotel:* ${company}\n`;
        message += `- *WhatsApp:* ${phone}\n`;
        message += `- *Email:* ${email}\n\n`;

        message += `*Focus Area:*\n`;
        message += `- *Selected Option:* ${option}\n\n`;

        message += `*Partnership specifications:*\n${details}\n\n`;
        message += `Please review and provide customized mockups and wholesale catalog details. Thank you!`;

        const phoneNo = "256772181348";
        const encodedText = encodeURIComponent(message);
        const waLink = `https://wa.me/${phoneNo}?text=${encodedText}`;

        window.open(waLink, '_blank');
      });
    }

    initScrollReveals();
  }
};

export default Corporate;
