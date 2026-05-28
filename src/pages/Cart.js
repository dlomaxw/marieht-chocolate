// Marieht Chocolatier - Cart & Checkout Page View
import { cartStore } from '../utils/state';
import { initScrollReveals } from '../utils/animations';

export const Cart = {
  render() {
    const items = cartStore.items;
    const total = cartStore.getTotal();

    return `
      <div class="shop-wrapper container">
        <h1 class="display-title gold-text" style="font-size:3rem; margin-bottom:40px; text-align:center;">Shopping Cart &amp; Checkout</h1>
        
        ${items.length === 0 ? `
          <div style="text-align:center; padding:100px 0; background-color:var(--color-white); border-radius:8px; box-shadow:var(--shadow-light); border:var(--border-gold-subtle)">
            <svg xmlns="http://www.w3.org/2000/svg" width="60" height="60" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1" stroke-linecap="round" stroke-linejoin="round" style="color:var(--color-cream-dark); margin-bottom:20px;"><circle cx="9" cy="21" r="1"></circle><circle cx="20" cy="21" r="1"></circle><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path></svg>
            <h2 style="font-family:var(--font-serif); font-size:1.8rem; margin-bottom:10px;">Your Selection is Empty</h2>
            <p style="color:var(--color-chocolate-light); margin-bottom:25px;">Go ahead and explore our luxurious chocolate catalog to fill your box.</p>
            <a href="#/shop" class="btn btn-primary btn-glow">Browse Chocolates</a>
          </div>
        ` : `
          <div class="checkout-grid">
            <!-- Cart Items List -->
            <div class="checkout-card" style="display:flex; flex-direction:column; gap:20px;">
              <h2 class="checkout-title gold-text">1. Review Items</h2>
              <div style="display:flex; flex-direction:column; gap:20px;" id="checkout-items-list">
                ${items.map(item => `
                  <div class="cart-item" data-id="${item.id}" data-size="${item.size}" style="align-items:center;">
                    <img src="${item.image}" alt="${item.name}" class="cart-item-image" style="width:70px; height:70px;" />
                    <div class="cart-item-info" style="gap:2px;">
                      <h4 class="cart-item-name">${item.name}</h4>
                      <span class="cart-item-size">${item.size}</span>
                      <span class="cart-item-price" style="font-size:0.85rem; opacity:0.8;">UGX ${item.price.toLocaleString()} each</span>
                    </div>
                    <div style="display:flex; flex-direction:column; align-items:flex-end; gap:10px;">
                      <div class="qty-selector">
                        <button class="qty-btn checkout-qty-minus" data-id="${item.id}" data-size="${item.size}">-</button>
                        <span class="qty-val">${item.quantity}</span>
                        <button class="qty-btn checkout-qty-plus" data-id="${item.id}" data-size="${item.size}">+</button>
                      </div>
                      <button class="remove-item-btn checkout-remove-btn" data-id="${item.id}" data-size="${item.size}">
                        <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path></svg>
                        Remove
                      </button>
                    </div>
                  </div>
                `).join('')}
              </div>

              <!-- Order Summary Row -->
              <div class="summary-total-row">
                <span>Subtotal</span>
                <span>UGX ${total.toLocaleString()}</span>
              </div>
            </div>

            <!-- Delivery & Checkout Form -->
            <div class="checkout-card">
              <h2 class="checkout-title gold-text">2. Delivery Details</h2>
              <form id="checkout-delivery-form">
                <div class="form-group">
                  <label class="form-label" for="ch-name">Recipient Name</label>
                  <input type="text" id="ch-name" class="form-control" placeholder="Your name or recipient's name" required />
                </div>

                <div class="form-group">
                  <label class="form-label" for="ch-phone">Phone Number (Calling / WhatsApp)</label>
                  <input type="tel" id="ch-phone" class="form-control" placeholder="e.g. +256 772 181 348" required />
                </div>

                <div class="form-group">
                  <label class="form-label">Fulfillment Method</label>
                  <div class="radio-group">
                    <label class="radio-label">
                      <input type="radio" name="fulfillment" value="Delivery" checked /> Delivery in Kampala
                    </label>
                    <label class="radio-label">
                      <input type="radio" name="fulfillment" value="Pickup" /> Boutique Kitchen Pickup
                    </label>
                  </div>
                </div>

                <div class="form-group" id="address-form-group">
                  <label class="form-label" for="ch-address">Delivery Address</label>
                  <input type="text" id="ch-address" class="form-control" placeholder="Street, Apartment, Area in Kampala" required />
                </div>

                <div class="form-group">
                  <label class="form-label" for="ch-notes">Delivery Instructions / Card Message</label>
                  <textarea id="ch-notes" class="form-control" rows="3" placeholder="Add custom ribbon requests or message to print on greeting card..."></textarea>
                </div>

                <!-- Pickup note -->
                <div style="background-color:rgba(212,175,55,0.08); padding:15px; border-radius:4px; margin-bottom:20px; font-size:0.8rem; border: var(--border-gold-subtle); display:none;" id="pickup-note-box">
                  <strong>📍 Boutique Pickup Info:</strong> Pickups are available at our Kampala kitchen. We will coordinate your completion timing and send directions on WhatsApp once we receive this message.
                </div>

                <button type="submit" class="btn btn-primary btn-glow" style="width:100%;">
                  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"></path></svg>
                  Confirm &amp; Place Order on WhatsApp
                </button>
              </form>
            </div>
          </div>
        `}
      </div>
    `;
  },

  init() {
    // 1. Radio button toggle for delivery address field visibility
    const radios = document.querySelectorAll('input[name="fulfillment"]');
    const addressGroup = document.getElementById('address-form-group');
    const addressField = document.getElementById('ch-address');
    const pickupBox = document.getElementById('pickup-note-box');

    if (radios && addressGroup) {
      radios.forEach(radio => {
        radio.addEventListener('change', (e) => {
          if (e.target.value === 'Pickup') {
            addressGroup.style.display = 'none';
            addressField.removeAttribute('required');
            if (pickupBox) pickupBox.style.display = 'block';
          } else {
            addressGroup.style.display = 'block';
            addressField.setAttribute('required', 'true');
            if (pickupBox) pickupBox.style.display = 'none';
          }
        });
      });
    }

    // 2. Quantity adjustments
    const minusBtns = document.querySelectorAll('.checkout-qty-minus');
    const plusBtns = document.querySelectorAll('.checkout-qty-plus');
    const removeBtns = document.querySelectorAll('.checkout-remove-btn');

    minusBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        const id = btn.getAttribute('data-id');
        const size = btn.getAttribute('data-size');
        const item = cartStore.items.find(i => i.id === id && i.size === size);
        if (item) {
          cartStore.updateQuantity(id, size, item.quantity - 1);
          // Re-render hash page
          window.location.reload();
        }
      });
    });

    plusBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        const id = btn.getAttribute('data-id');
        const size = btn.getAttribute('data-size');
        const item = cartStore.items.find(i => i.id === id && i.size === size);
        if (item) {
          cartStore.updateQuantity(id, size, item.quantity + 1);
          window.location.reload();
        }
      });
    });

    removeBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        const id = btn.getAttribute('data-id');
        const size = btn.getAttribute('data-size');
        cartStore.removeItem(id, size);
        window.location.reload();
      });
    });

    // 3. Checkout Form submission to WhatsApp
    const checkoutForm = document.getElementById('checkout-delivery-form');
    if (checkoutForm) {
      checkoutForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const name = document.getElementById('ch-name').value;
        const phone = document.getElementById('ch-phone').value;
        const delivery = document.querySelector('input[name="fulfillment"]:checked').value;
        const address = delivery === 'Delivery' ? document.getElementById('ch-address').value : 'N/A (Boutique Pickup)';
        const notes = document.getElementById('ch-notes').value || 'None';

        const customerData = { name, phone, delivery, address, notes };
        const link = cartStore.generateWhatsAppLink(customerData);

        // Optional: clear cart since order is sent
        cartStore.clear();

        // Open WhatsApp
        window.open(link, '_blank');
      });
    }

    initScrollReveals();
  }
};

export default Cart;
