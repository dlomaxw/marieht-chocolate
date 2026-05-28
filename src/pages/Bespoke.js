// Marieht Chocolatier - Bespoke Orders Page
import { initScrollReveals } from '../utils/animations';

export const Bespoke = {
  render() {
    return `
      <div class="shop-wrapper container">
        <div class="checkout-grid">
          <!-- Story / Information -->
          <div style="display:flex; flex-direction:column; gap:25px; padding-right:20px;">
            <span class="story-badge">Custom Masterpieces</span>
            <h1 class="display-title gold-text" style="font-size:3rem; line-height:1.2;">Bespoke Chocolate Commissioning</h1>
            <p class="story-paragraph" style="color:var(--color-chocolate-light)">
              At Marieht Chocolatier, we believe chocolates should be as unique as the moments they celebrate. Our custom design service allows individuals and luxury event planners to co-create chocolates tailored to a specific theme.
            </p>
            
            <div style="margin:10px 0; display:flex; flex-direction:column; gap:15px;">
              <div style="display:flex; gap:15px; align-items:start;">
                <span style="font-size:1.5rem; background-color:var(--color-cream-warm); width:40px; height:40px; border-radius:50%; display:flex; align-items:center; justify-content:center; flex-shrink:0;">🍫</span>
                <div>
                  <h4 style="font-size:1.1rem; color:var(--color-chocolate-dark); font-family:var(--font-serif);">Custom Flavors &amp; Shapes</h4>
                  <p style="font-size:0.85rem; color:var(--color-chocolate-light); margin-top:4px;">Incorporate local Ugandan spices, custom coffee strengths, or organic fruit purees in unique shell structures.</p>
                </div>
              </div>

              <div style="display:flex; gap:15px; align-items:start;">
                <span style="font-size:1.5rem; background-color:var(--color-cream-warm); width:40px; height:40px; border-radius:50%; display:flex; align-items:center; justify-content:center; flex-shrink:0;">🖌️</span>
                <div>
                  <h4 style="font-size:1.1rem; color:var(--color-chocolate-dark); font-family:var(--font-serif);">Monograms &amp; Prints</h4>
                  <p style="font-size:0.85rem; color:var(--color-chocolate-light); margin-top:4px;">Print monograms, names, event dates, or logos directly onto the chocolate shell surfaces using colored cocoa butter.</p>
                </div>
              </div>

              <div style="display:flex; gap:15px; align-items:start;">
                <span style="font-size:1.5rem; background-color:var(--color-cream-warm); width:40px; height:40px; border-radius:50%; display:flex; align-items:center; justify-content:center; flex-shrink:0;">📦</span>
                <div>
                  <h4 style="font-size:1.1rem; color:var(--color-chocolate-dark); font-family:var(--font-serif);">Luxury Bespoke Packaging</h4>
                  <p style="font-size:0.85rem; color:var(--color-chocolate-light); margin-top:4px;">Select drawer slides, velvet-padded boxes, custom hot foil stamp colors, and satin ribbon styles.</p>
                </div>
              </div>
            </div>
            
            <div style="border-radius:8px; overflow:hidden; border:var(--border-gold-subtle); height:220px;">
              <img src="/images/IMG_6212_9c005e91-9183-47b4-a32b-cae5163d6fad.webp" alt="Chocolates" style="width:100%; height:100%; object-fit:cover;" />
            </div>
          </div>

          <!-- Commission Request Form -->
          <div class="checkout-card">
            <h2 class="checkout-title gold-text">Custom Inquiry Form</h2>
            <form id="bespoke-request-form">
              <div class="form-group">
                <label class="form-label" for="b-name">Your Full Name</label>
                <input type="text" id="b-name" class="form-control" placeholder="e.g. Marie A." required />
              </div>

              <div class="form-row">
                <div class="form-group">
                  <label class="form-label" for="b-phone">WhatsApp Number</label>
                  <input type="tel" id="b-phone" class="form-control" placeholder="e.g. +256..." required />
                </div>
                <div class="form-group">
                  <label class="form-label" for="b-email">Email Address</label>
                  <input type="email" id="b-email" class="form-control" placeholder="e.g. mail@example.com" required />
                </div>
              </div>

              <div class="form-row">
                <div class="form-group">
                  <label class="form-label" for="b-type">Event Type</label>
                  <select id="b-type" class="form-control">
                    <option value="Wedding">Wedding</option>
                    <option value="Corporate Event">Corporate Event</option>
                    <option value="Private Dinner">Private Dinner</option>
                    <option value="Birthday Celebration">Birthday Celebration</option>
                    <option value="Bespoke Gift Gift Box">Luxury Personal Gift</option>
                  </select>
                </div>
                <div class="form-group">
                  <label class="form-label" for="b-qty">Estimated Quantity</label>
                  <input type="text" id="b-qty" class="form-control" placeholder="e.g. 50 boxes of 4" required />
                </div>
              </div>

              <div class="form-group">
                <label class="form-label" for="b-flavor">Preferred Flavors / Hues</label>
                <input type="text" id="b-flavor" class="form-control" placeholder="e.g. Dark Salted Caramel, Gold/Rose-gold paints" />
              </div>

              <div class="form-group">
                <label class="form-label" for="b-monogram">Custom Initials / Logo Details</label>
                <input type="text" id="b-monogram" class="form-control" placeholder="e.g. Monogram 'M & K' on Bonbons" />
              </div>

              <div class="form-group">
                <label class="form-label" for="b-details">Specific Brief / Ideas</label>
                <textarea id="b-details" class="form-control" rows="4" placeholder="Describe the design style, colors, ribbon requirements or event theme..." required></textarea>
              </div>

              <button type="submit" class="btn btn-primary btn-glow" style="width:100%; margin-top:10px;">
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"></path></svg>
                Send Request via WhatsApp
              </button>
            </form>
          </div>
        </div>
      </div>
    `;
  },

  init() {
    const form = document.getElementById('bespoke-request-form');
    if (form) {
      form.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Collect form data
        const name = document.getElementById('b-name').value;
        const phone = document.getElementById('b-phone').value;
        const email = document.getElementById('b-email').value;
        const type = document.getElementById('b-type').value;
        const qty = document.getElementById('b-qty').value;
        const flavor = document.getElementById('b-flavor').value || 'Standard selection';
        const monogram = document.getElementById('b-monogram').value || 'None';
        const details = document.getElementById('b-details').value;

        // Format message for WhatsApp
        let message = `🍫 *MARIEHT CHOCOLATIER - CUSTOM COMMISSION REQUEST* 🍫\n\n`;
        message += `*Customer Info:*\n`;
        message += `- *Name:* ${name}\n`;
        message += `- *WhatsApp:* ${phone}\n`;
        message += `- *Email:* ${email}\n\n`;
        
        message += `*Project Details:*\n`;
        message += `- *Event Type:* ${type}\n`;
        message += `- *Est. Quantity:* ${qty}\n`;
        message += `- *Flavours/Colors:* ${flavor}\n`;
        message += `- *Monogram/Logo:* ${monogram}\n\n`;
        
        message += `*Client Brief:*\n${details}\n\n`;
        message += `Please review and provide a quotation and visual mockup. Thank you!`;

        const phoneNo = "256772181348"; // Marieht business phone number
        const encodedText = encodeURIComponent(message);
        const waLink = `https://wa.me/${phoneNo}?text=${encodedText}`;

        // Redirect to WhatsApp
        window.open(waLink, '_blank');
      });
    }
    
    initScrollReveals();
  }
};

export default Bespoke;
