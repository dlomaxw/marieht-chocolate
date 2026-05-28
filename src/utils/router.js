// Marieht Chocolatier - Client-side SPA Router
import gsap from 'gsap';

class Router {
  constructor() {
    this.routes = {};
    this.container = null;
    this.currentPath = null;
    this.currentQuery = {};
    
    // Listen to hash change
    window.addEventListener('hashchange', () => this.handleRouting());
    window.addEventListener('DOMContentLoaded', () => this.handleRouting());
  }

  init(containerId) {
    this.container = document.getElementById(containerId);
    if (!this.container) {
      console.error("Router root container not found");
    }
  }

  // Register route
  register(path, pageComponent) {
    this.routes[path] = pageComponent;
  }

  // Parse path and query parameters from hash
  parseHash() {
    const hash = window.location.hash || '#/';
    // Separate path and query parameters
    const [pathPart, queryPart] = hash.split('?');
    
    // Normalize path
    let path = pathPart.replace(/^#/, '');
    if (!path.startsWith('/')) {
      path = '/' + path;
    }
    if (path.length > 1 && path.endsWith('/')) {
      path = path.slice(0, -1);
    }

    // Parse query
    const query = {};
    if (queryPart) {
      const pairs = queryPart.split('&');
      pairs.forEach(pair => {
        const [key, value] = pair.split('=');
        if (key) {
          query[decodeURIComponent(key)] = decodeURIComponent(value || '');
        }
      });
    }

    return { path, query };
  }

  // Navigate to path
  navigate(hashString) {
    window.location.hash = hashString;
  }

  async handleRouting() {
    const { path, query } = this.parseHash();
    this.currentPath = path;
    this.currentQuery = query;

    // Route matching
    let page = this.routes[path];
    
    // Fallback/Wildcard check
    if (!page) {
      // Check if it's a dynamic path or fallback to Home
      page = this.routes['/'] || {
        render: () => '<div style="padding: 100px; text-align: center;"><h2>Page Not Found</h2><a href="#/">Return Home</a></div>',
        init: () => {}
      };
    }

    // Smooth page transition out
    if (this.container.children.length > 0) {
      // Fade out
      await gsap.to(this.container, {
        opacity: 0,
        y: 15,
        duration: 0.25,
        ease: 'power2.inOut'
      });
    }

    // Render HTML content
    this.container.innerHTML = page.render(query);
    
    // Scroll smoothly to top
    window.scrollTo({ top: 0, behavior: 'instant' });

    // Custom tracking (Google Analytics / Pixel helper stubs)
    if (window.gtag) {
      window.gtag('config', 'G-XXXXXXXXXX', { page_path: path });
    }
    if (window.fbq) {
      window.fbq('track', 'PageView');
    }

    // Initialize scripts/event listeners on the newly rendered page
    if (page.init) {
      try {
        page.init(query);
      } catch (err) {
        console.error(`Error in page.init() for route ${path}:`, err);
      }
    }

    // Re-bind general page events (e.g. hash links intercept if needed)
    this.bindGlobalEvents();

    // Fade in
    gsap.fromTo(this.container, 
      { opacity: 0, y: 15 },
      { opacity: 1, y: 0, duration: 0.35, ease: 'power2.out' }
    );
  }

  bindGlobalEvents() {
    // Re-highlight active links in navbar
    const navLinks = document.querySelectorAll('a[href^="#"]');
    const hash = window.location.hash || '#/';
    
    navLinks.forEach(link => {
      const href = link.getAttribute('href');
      // Highlight exact matches, or highlight shop for categories
      if (href === hash) {
        link.classList.add('active');
      } else if (hash.startsWith('#/category') && href === '#/shop') {
        link.classList.add('active');
      } else {
        link.classList.remove('active');
      }
    });
  }
}

export const router = new Router();
export default router;
