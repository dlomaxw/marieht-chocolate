// Marieht Chocolatier - Contact Page View
import { initScrollReveals } from '../utils/animations';

export const Contact = {
  render() {
    return `
      <div class="shop-wrapper container">
        <div class="checkout-grid">
          <!-- Contact Info -->
          <div style="display:flex; flex-direction:column; gap:25px;">
            <span class="story-badge">Get In Touch</span>
            <h1 class="display-title gold-text" style="font-size:3rem; line-height:1.2;">Visit or Connect With Our Boutique</h1>
            <p class="story-paragraph" style="color:var(--color-chocolate-light)">
              Whether you want to place a personal order, schedule a corporate tasting session, or plan custom favours for an upcoming wedding, we would love to hear from you.
            </p>

            <div style="display:flex; flex-direction:column; gap:20px; margin-top:10px;">
              <div style="display:flex; gap:15px; align-items:start;">
                <span style="font-size:1.3rem; background-color:var(--color-cream-warm); width:36px; height:36px; border-radius:50%; display:flex; align-items:center; justify-content:center; flex-shrink:0;">📍</span>
                <div>
                  <h4 style="font-family:var(--font-serif); color:var(--color-chocolate-dark);">Boutique Kitchen Location</h4>
                  <p style="font-size:0.85rem; color:var(--color-chocolate-light); margin-top:4px;">Kampala, Uganda, East Africa</p>
                </div>
              </div>

              <div style="display:flex; gap:15px; align-items:start;">
                <span style="font-size:1.3rem; background-color:var(--color-cream-warm); width:36px; height:36px; border-radius:50%; display:flex; align-items:center; justify-content:center; flex-shrink:0;">📞</span>
                <div>
                  <h4 style="font-family:var(--font-serif); color:var(--color-chocolate-dark);">Direct Phone Line</h4>
                  <p style="font-size:0.85rem; color:var(--color-chocolate-light); margin-top:4px;"><a href="tel:+256772181348">+256 772 181 348</a> (Calling &amp; WhatsApp)</p>
                </div>
              </div>

              <div style="display:flex; gap:15px; align-items:start;">
                <span style="font-size:1.3rem; background-color:var(--color-cream-warm); width:36px; height:36px; border-radius:50%; display:flex; align-items:center; justify-content:center; flex-shrink:0;">✉️</span>
                <div>
                  <h4 style="font-family:var(--font-serif); color:var(--color-chocolate-dark);">Email Correspondence</h4>
                  <p style="font-size:0.85rem; color:var(--color-chocolate-light); margin-top:4px;"><a href="mailto:hello@mariehtchocolate.com">hello@mariehtchocolate.com</a></p>
                </div>
              </div>
            </div>

            <!-- Social Links -->
            <div style="margin-top:10px;">
              <h4 style="font-family:var(--font-serif); margin-bottom:12px;">Follow our Creations</h4>
              <div style="display:flex; gap:10px;">
                <a href="https://instagram.com" target="_blank" rel="noopener" class="btn btn-secondary" style="padding:10px 15px; font-size:0.75rem;">Instagram</a>
                <a href="https://tiktok.com" target="_blank" rel="noopener" class="btn btn-secondary" style="padding:10px 15px; font-size:0.75rem;">TikTok</a>
                <a href="https://facebook.com" target="_blank" rel="noopener" class="btn btn-secondary" style="padding:10px 15px; font-size:0.75rem;">Facebook</a>
              </div>
            </div>
          </div>

          <!-- Contact Form -->
          <div class="checkout-card">
            <h2 class="checkout-title gold-text">Send Us A Message</h2>
            <form id="contact-message-form">
              <div class="form-group">
                <label class="form-label" for="ct-name">Your Full Name</label>
                <input type="text" id="ct-name" class="form-control" placeholder="e.g. Kenneth K." required />
              </div>

              <div class="form-row">
                <div class="form-group">
                  <label class="form-label" for="ct-phone">WhatsApp Number</label>
                  <input type="tel" id="ct-phone" class="form-control" placeholder="e.g. +256..." required />
                </div>
                <div class="form-group">
                  <label class="form-label" for="ct-email">Email Address</label>
                  <input type="email" id="ct-email" class="form-control" placeholder="e.g. mail@domain.com" required />
                </div>
              </div>

              <div class="form-group">
                <label class="form-label" for="ct-subject">Inquiry Subject</label>
                <select id="ct-subject" class="form-control">
                  <option value="General Question">General Question</option>
                  <option value="Product Order Inquiry">Product Order Inquiry</option>
                  <option value="Hotel & Corporate partnerships">Hotel &amp; Corporate Partnerships</option>
                  <option value="Wedding Favours & event Planning">Wedding Favours &amp; Event Planning</option>
                  <option value="Custom Flavor Request">Custom Flavor Request</option>
                </select>
              </div>

              <div class="form-group">
                <label class="form-label" for="ct-message">Your Message</label>
                <textarea id="ct-message" class="form-control" rows="5" placeholder="Write your comments or questions here..." required></textarea>
              </div>

              <button type="submit" class="btn btn-primary btn-glow" style="width:100%; margin-top:10px;">
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"></path></svg>
                Send Message via WhatsApp
              </button>
            </form>
          </div>
        </div>
      </div>
    `;
  },

  init() {
    const form = document.getElementById('contact-message-form');
    if (form) {
      form.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const name = document.getElementById('ct-name').value;
        const phone = document.getElementById('ct-phone').value;
        const email = document.getElementById('ct-email').value;
        const subject = document.getElementById('ct-subject').value;
        const messageText = document.getElementById('ct-message').value;

        let message = `🍫 *MARIEHT CHOCOLATIER - NEW INQUIRY* 🍫\n\n`;
        message += `*Sender Details:*\n`;
        message += `- *Name:* ${name}\n`;
        message += `- *WhatsApp:* ${phone}\n`;
        message += `- *Email:* ${email}\n\n`;
        
        message += `*Subject:* ${subject}\n\n`;
        message += `*Message Content:*\n${messageText}\n\n`;
        message += `Please review and follow up with me as soon as possible. Thank you!`;

        const phoneNo = "256772181348";
        const encodedText = encodeURIComponent(message);
        const waLink = `https://wa.me/${phoneNo}?text=${encodedText}`;

        window.open(waLink, '_blank');
      });
    }
    
    initScrollReveals();
  }
};

export default Contact;
