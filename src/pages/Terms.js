// Marieht Chocolatier - Terms & Policies View
import { initScrollReveals } from '../utils/animations';

export const Terms = {
  render() {
    return `
      <div class="shop-wrapper container" style="max-width:800px;">
        <h1 class="display-title gold-text" style="font-size:3rem; margin-bottom:40px; text-align:center;">Terms &amp; Store Policies</h1>
        
        <div style="display:flex; flex-direction:column; gap:35px; line-height:1.8; color:var(--color-chocolate-light);">
          
          <section>
            <h2 style="font-family:var(--font-serif); color:var(--color-chocolate-dark); font-size:1.5rem; margin-bottom:12px; border-bottom:1px solid var(--color-cream-dark); padding-bottom:5px;">1. Shipping &amp; Temperature-Controlled Delivery</h2>
            <p>
              Chocolates are highly sensitive to temperature and humidity. To preserve quality:
            </p>
            <ul style="margin-left:20px; margin-top:10px; display:flex; flex-direction:column; gap:8px;">
              <li>Deliveries inside Kampala are fulfilled using cooled transport packaging or temperature-shielded delivery boxes.</li>
              <li>Ensure someone is available to receive the chocolates immediately at the delivery location to avoid heat damage in outdoor settings.</li>
              <li>Store your chocolates in a cool, dark place (ideally between 15°C and 18°C). Avoid putting them directly in refrigerators unless they are wrapped in air-tight bags to prevent condensation and cocoa bloom.</li>
            </ul>
          </section>

          <section>
            <h2 style="font-family:var(--font-serif); color:var(--color-chocolate-dark); font-size:1.5rem; margin-bottom:12px; border-bottom:1px solid var(--color-cream-dark); padding-bottom:5px;">2. Returns &amp; Replacement Policy</h2>
            <p>
              Due to the hand-made and perishable nature of our products, we are unable to accept standard returns or exchanges once orders have left our Kampala kitchen.
            </p>
            <p style="margin-top:10px;">
              However, in the rare event of receiving damaged goods or incorrect product choices, please contact us immediately on WhatsApp (+256 772 181 348) within 2 hours of delivery with photographic details, and we will issue a replacement or voucher.
            </p>
          </section>

          <section>
            <h2 style="font-family:var(--font-serif); color:var(--color-chocolate-dark); font-size:1.5rem; margin-bottom:12px; border-bottom:1px solid var(--color-cream-dark); padding-bottom:5px;">3. Custom &amp; Bespoke Timelines</h2>
            <p>
              Bespoke collections, printed corporate gifts, and wedding favour arrays require careful preparation and detail:
            </p>
            <ul style="margin-left:20px; margin-top:10px; display:flex; flex-direction:column; gap:8px;">
              <li><strong>Small Custom Orders (50-200 units):</strong> Require a minimum of 7-10 business days lead time.</li>
              <li><strong>Grand Weddings &amp; Events (200+ units):</strong> Require 14-21 business days lead time from deposit confirmation.</li>
              <li><strong>Hotels &amp; B2B Annual Supply contracts:</strong> Managed via formal service-level agreements and monthly scheduled deliveries.</li>
            </ul>
          </section>

          <section>
            <h2 style="font-family:var(--font-serif); color:var(--color-chocolate-dark); font-size:1.5rem; margin-bottom:12px; border-bottom:1px solid var(--color-cream-dark); padding-bottom:5px;">4. Payments &amp; Confirmation</h2>
            <p>
              Because our chocolates are made to order, production only begins after payment confirmation. For custom and bespoke requests, a non-refundable 50% deposit is required upon layout signoff, with the balance due before delivery or collection. We support Mobile Money transfers and bank payments.
            </p>
          </section>

        </div>
      </div>
    `;
  },

  init() {
    initScrollReveals();
  }
};

export default Terms;
