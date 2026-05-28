// Marieht Chocolatier - About Page View
import { initScrollReveals } from '../utils/animations';

export const About = {
  render() {
    return `
      <div class="shop-wrapper container">
        <!-- Story Intro Row -->
        <div class="about-row" style="margin-bottom:80px;">
          <div style="display:flex; flex-direction:column; gap:20px;">
            <span class="story-badge">Our Legacy</span>
            <h1 class="display-title gold-text" style="font-size:3rem; line-height:1.2;">A Fusion of Passion and Creativity</h1>
            <p class="story-paragraph" style="color:var(--color-chocolate-light)">
              Marieht Chocolatier was born in Kampala, Uganda, from the beautiful synergy of a mother’s culinary passion and a daughter’s creative spark. What started as experimentation in a family kitchen has grown into Uganda's premier luxury chocolatier.
            </p>
            <p class="story-paragraph" style="color:var(--color-chocolate-light); font-size:0.95rem; opacity:0.9;">
              Our founder wanted to create chocolate that does not compromise standards for volume. Rather than just a basic bean-to-bar manufacturer, Marieht focuses on premium value-addition *after* the bar is tempered, combining meticulous hand-painted details with complex local infusions.
            </p>
          </div>
          <div class="about-img-frame">
            <img src="/images/IMG_6186.webp" alt="Mother and Daughter Spark" class="about-img" />
          </div>
        </div>

        <!-- farmer Sourcing Details Split -->
        <div class="about-row" style="flex-direction:row-reverse; margin-bottom:80px;">
          <div style="display:flex; flex-direction:column; gap:20px; padding-left:20px;">
            <span class="story-badge">Sustainable Roots</span>
            <h2 style="font-family:var(--font-serif); font-size:2.2rem; color:var(--color-chocolate-dark);">Organic Sourcing from Bundibugyo</h2>
            <p class="story-paragraph" style="color:var(--color-chocolate-light)">
              We source organic, pesticide-free cocoa beans directly from farming cooperatives in Bundibugyo, Western Uganda. Sourcing locally ensures we can pay our farmers a premium above standard market rates, fostering economic growth in local communities.
            </p>
            <p class="story-paragraph" style="color:var(--color-chocolate-light); font-size:0.95rem; opacity:0.9;">
              By introducing Makerere University's single-box fermentation device innovations to our farming partners, we achieve a high 90% fermentation rate, developing cocoa beans containing natural profiles of robust plum and warm citrus, attractive to premium global buyers.
            </p>
          </div>
          <div class="about-img-frame">
            <img src="/images/IMG_6266.webp" alt="Cocoa Fermentation and sourcing" class="about-img" />
          </div>
        </div>

        <!-- Metric Counter Section -->
        <div class="counter-grid">
          <div class="counter-card">
            <div class="counter-val" data-target="100">100%</div>
            <div class="counter-label">Organic Sourcing</div>
          </div>
          <div class="counter-card">
            <div class="counter-val" data-target="350">350+</div>
            <div class="counter-label">Farmers Supported</div>
          </div>
          <div class="counter-card">
            <div class="counter-val" data-target="5000">5000</div>
            <div class="counter-label">Weekly Bar Capacity</div>
          </div>
          <div class="counter-card">
            <div class="counter-val" data-target="12">12+</div>
            <div class="counter-label">Signature Flavours</div>
          </div>
        </div>

        <!-- Regional Sights Panel -->
        <div style="margin-top:100px; padding:60px 40px; background-color:var(--color-chocolate-deep); border-radius:8px; border:var(--border-gold-subtle); color:var(--color-cream-light); text-align:center;">
          <span class="story-badge">The Horizon</span>
          <h2 class="gold-text" style="font-family:var(--font-serif); font-size:2.5rem; margin-top:10px; margin-bottom:20px;">Expanding Across East Africa &amp; Beyond</h2>
          <p style="max-width:700px; margin:0 auto; font-size:1rem; line-height:1.7; color:var(--color-cream-dark); font-weight:300;">
            With a solid reputation established in Kampala, Marieht is executing a strategic expansion into Nairobi, Kigali, and Dar es Salaam, ultimately placing premium Ugandan single-origin chocolate bars and hand-painted bonbons in luxury boutiques and gourmet shops globally.
          </p>
          <a href="#/shop" class="btn btn-primary btn-glow" style="margin-top:30px;">Discover the Taste</a>
        </div>
      </div>
    `;
  },

  init() {
    // Stat Counters Animation using simple intervals or GSAP
    const counters = document.querySelectorAll('.counter-val');
    counters.forEach(counter => {
      const target = parseInt(counter.getAttribute('data-target'));
      let current = 0;
      const step = Math.ceil(target / 50); // Increment size
      const timer = setInterval(() => {
        current += step;
        if (current >= target) {
          clearInterval(timer);
          counter.innerText = target + (counter.innerText.includes('+') ? '+' : (counter.innerText.includes('%') ? '%' : ''));
        } else {
          counter.innerText = current + (counter.innerText.includes('+') ? '+' : (counter.innerText.includes('%') ? '%' : ''));
        }
      }, 30);
    });

    initScrollReveals();
  }
};

export default About;
