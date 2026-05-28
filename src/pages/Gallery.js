// Marieht Chocolatier - Gallery Page View
import { initScrollReveals } from '../utils/animations';

export const Gallery = {
  render() {
    const galleryItems = [
      { img: "/images/IMG_4103.webp", cat: "events", title: "VIP Event Display Platter" },
      { img: "/images/IMG_4104.webp", cat: "events", title: "Corporate Confection Tray" },
      { img: "/images/IMG_5865.webp", cat: "events", title: "Wedding Dessert Banquet" },
      { img: "/images/IMG_6165.webp", cat: "truffles", title: "Champagne Truffles" },
      { img: "/images/IMG_6172.webp", cat: "bonbons", title: "Hand-painted Bonbons Detail" },
      { img: "/images/IMG_6176.webp", cat: "bonbons", title: "Artisan Chocolate Shells" },
      { img: "/images/IMG_6186.webp", cat: "bonbons", title: "Master Chocolatier Selection" },
      { img: "/images/IMG_6197.webp", cat: "bonbons", title: "Artisan Box of 6" },
      { img: "/images/IMG_6200.webp", cat: "truffles", title: "Cocoa Dusted Truffles" },
      { img: "/images/IMG_6212_9c005e91-9183-47b4-a32b-cae5163d6fad.webp", cat: "seasonal", title: "Bespoke Monogram Designs" },
      { img: "/images/IMG_6218.webp", cat: "bars", title: "Bundibugyo 80% Cocoa Bar" },
      { img: "/images/IMG_6266.webp", cat: "bars", title: "Ugandan 70% Dark Cocoa Bar" },
      { img: "/images/IMG_6356_be6fff31-d20c-484b-b9c8-b77e79922239.webp", cat: "bonbons", title: "Luxury Bonbons Box" },
      { img: "/images/IMG_7774 (1).webp", cat: "hampers", title: "Celebration Gift Box" },
      { img: "/images/IMG_7774.webp", cat: "hampers", title: "Signature Royal Hamper" },
      { img: "/images/IMG_8312.webp", cat: "seasonal", title: "Festive Chocolate Ornaments" },
      { img: "/images/IMG_8342.webp", cat: "seasonal", title: "Gingerbread Holiday Bar" },
      { img: "/images/IMG_9107.webp", cat: "bonbons", title: "Signature Chocolate Flakes Jar" }
    ];

    return `
      <div class="shop-wrapper container">
        <div class="shop-hero" style="margin-bottom:30px;">
          <span class="story-badge">Visual Indulgence</span>
          <h1 class="display-title gold-text" style="font-size:3rem; margin-top:10px;">The Gallery</h1>
          <p class="story-paragraph" style="max-width: 600px; margin: 15px auto 0 auto; color: var(--color-chocolate-light)">
            A visual showcase of our artisanal chocolates, packaging designs, and luxury event presentations.
          </p>
        </div>

        <!-- Tag Filters -->
        <div class="category-tags" style="justify-content: center; margin-bottom: 40px;">
          <button class="category-tag active" data-filter="all">All Photos</button>
          <button class="category-tag" data-filter="bonbons">Bonbons</button>
          <button class="category-tag" data-filter="bars">Bars</button>
          <button class="category-tag" data-filter="truffles">Truffles</button>
          <button class="category-tag" data-filter="hampers">Hampers</button>
          <button class="category-tag" data-filter="events">Events &amp; Trays</button>
          <button class="category-tag" data-filter="seasonal">Bespoke &amp; Seasonal</button>
        </div>

        <!-- Masonry Grid -->
        <div class="gallery-grid" id="main-gallery-grid">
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
    `;
  },

  init() {
    // 1. Tag filters
    const filterBtns = document.querySelectorAll('.category-tags button');
    const galleryGrid = document.getElementById('main-gallery-grid');
    
    if (filterBtns && galleryGrid) {
      const items = galleryGrid.querySelectorAll('.gallery-item');
      
      filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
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
        });
      });
    }

    // 2. Lightbox preview triggers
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

    initScrollReveals();
  }
};

export default Gallery;
