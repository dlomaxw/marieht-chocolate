# Marieht Chocolatier - Premium Redesign

A powerful, premium, animated, and luxury e-commerce and brand presentation platform for **Marieht Chocolatier**, positioning them as the next leading chocolatier in Uganda and East Africa.

---

## ✨ Features & Architecture

* **High-End Styling**: Custom Vanilla CSS variables implementing a color palette of deep chocolates, velvety creams, and champagne gold gradients. Luxury typography loading serif headers (`Playfair Display` and `Cinzel`) and clean modern body text (`Montserrat`).
* **Immersive 3D Parallax Hero**: Mouse-move event listeners calculate cursor depth to shift the background opposite to mouse, move titles with mouse, and float cocoa shapes at layered speeds.
* **Cinematic Story Scroll Timeline**: A custom ScrollTrigger timeline fills with gold, lighting up nodes and sliding narrative cards (left) and media panels (right) on scroll.
* **Tag-Filtered Masonry Gallery**: Full grid showcasing 18 WebP confections assets, complete with staggered animation reveals and click-to-preview lightboxes.
* **Cart & WhatsApp Checkout**: Interactive shopping cart drawer showing items, sizes (with dynamic price recalculation), and quantity counters, feeding into a delivery details checkout form that compiles orders directly into WhatsApp templates.

---

## 🛠️ Technology Stack

* **Build Tool**: Vite v8
* **Logic**: Vanilla ES6 JavaScript
* **Styling**: Vanilla CSS (Custom Properties)
* **Animations**: GSAP (GreenSock Animation Platform) + ScrollTrigger plugin
* **Backdrop**: HTML5 Canvas Particle System

---

## 🚀 Running Locally

Follow these steps to run the development server or compile the production bundle:

### 1. Install Dependencies
```bash
npm install
```

### 2. Start the Local Server
```bash
npm run dev
```
Open the local server URL (usually `http://localhost:5173` or `http://localhost:5174`) in your browser.

### 3. Verify Production Build
```bash
npm run build
```
This compiles all modules into a production-ready, minified static site inside `/dist`.
