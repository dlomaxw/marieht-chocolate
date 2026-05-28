// Marieht Chocolatier - Premium UI Animations & Background Effects
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

// Initialize Background Particles Canvas
export function initBackgroundParticles() {
  const canvas = document.getElementById('particles-bg');
  if (!canvas) return;

  const ctx = canvas.getContext('2d');
  let animationFrameId;
  let particles = [];

  function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }
  
  window.addEventListener('resize', resizeCanvas);
  resizeCanvas();

  // Create Cocoa Seed/Leaf shape particles
  class Particle {
    constructor() {
      this.reset();
      this.y = Math.random() * canvas.height;
    }

    reset() {
      this.x = Math.random() * canvas.width;
      this.y = canvas.height + 20;
      this.size = Math.random() * 5 + 2; // Size of cocoa particle
      this.speedY = -(Math.random() * 0.4 + 0.1); // Slow drift up
      this.speedX = Math.random() * 0.2 - 0.1;
      this.opacity = Math.random() * 0.35 + 0.05;
      this.wobble = Math.random() * 2 * Math.PI;
      this.wobbleSpeed = Math.random() * 0.02 + 0.005;
    }

    update() {
      this.y += this.speedY;
      this.x += this.speedX + Math.sin(this.wobble) * 0.15;
      this.wobble += this.wobbleSpeed;
      
      if (this.y < -20 || this.x < -20 || this.x > canvas.width + 20) {
        this.reset();
      }
    }

    draw() {
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(212, 175, 55, ${this.opacity})`; // Gold glow
      ctx.fill();
    }
  }

  // Populate particles
  const particleCount = Math.min(45, Math.floor(window.innerWidth / 30));
  for (let i = 0; i < particleCount; i++) {
    particles.push(new Particle());
  }

  function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles.forEach(p => {
      p.update();
      p.draw();
    });
    animationFrameId = requestAnimationFrame(animate);
  }

  animate();

  return () => {
    cancelAnimationFrame(animationFrameId);
    window.removeEventListener('resize', resizeCanvas);
  };
}

// Hide Preloader
export function hidePreloader() {
  const preloader = document.getElementById('preloader');
  if (!preloader) return;

  gsap.to(preloader, {
    opacity: 0,
    duration: 0.6,
    delay: 0.8,
    ease: 'power2.inOut',
    onComplete: () => {
      preloader.style.display = 'none';
      triggerEntranceAnimations();
    }
  });
}

// Global Entrance Animations (Navbar, Hero split text & Zoom)
export function triggerEntranceAnimations() {
  // Animate Header
  gsap.fromTo('#main-header', 
    { y: -80, opacity: 0 },
    { y: 0, opacity: 1, duration: 0.8, ease: 'power3.out' }
  );

  // 1. Ken Burns Focus-In Camera Zoom on Hero Image
  const heroBg = document.querySelector('.hero-bg');
  if (heroBg) {
    gsap.fromTo(heroBg,
      { scale: 1.15, filter: 'brightness(0.3) blur(10px)' },
      { scale: 1.03, filter: 'brightness(0.45) blur(0px)', duration: 2.2, ease: 'power2.out', delay: 0.1 }
    );
  }

  // 2. Split Text & Stagger reveal on Hero title
  const heroTitle = document.querySelector('.hero-title');
  if (heroTitle) {
    const text = heroTitle.innerText;
    // Split by words
    heroTitle.innerHTML = text.split(' ').map(word => 
      `<span style="display:inline-block; overflow:hidden; vertical-align:bottom;">
        <span class="hero-word" style="display:inline-block; transform:translateY(100%); opacity:0;">${word}&nbsp;</span>
      </span>`
    ).join('');

    const timeline = gsap.timeline();
    
    timeline.fromTo('.hero-subtitle', 
      { y: 20, opacity: 0 }, 
      { y: 0, opacity: 1, duration: 0.6, ease: 'power3.out', delay: 0.2 }
    );
    
    timeline.fromTo('.hero-word', 
      { translateY: '100%', opacity: 0 },
      { translateY: '0%', opacity: 1, duration: 0.8, stagger: 0.08, ease: 'power3.out' },
      '-=0.4'
    );
    
    timeline.fromTo('.hero-description', 
      { y: 20, opacity: 0 }, 
      { y: 0, opacity: 1, duration: 0.8, ease: 'power3.out' }, 
      '-=0.6'
    );
    
    timeline.fromTo('.hero-actions', 
      { y: 20, opacity: 0 }, 
      { y: 0, opacity: 1, duration: 0.6, ease: 'power3.out' }, 
      '-=0.5'
    );
    
    timeline.fromTo('.scroll-indicator-wrap', 
      { opacity: 0 }, 
      { opacity: 0.7, duration: 0.5 }, 
      '-=0.2'
    );
  }

  // 3. Immersive Mouse Move Parallax
  initHeroParallax();
}

function initHeroParallax() {
  const hero = document.querySelector('.hero');
  const bg = document.querySelector('.hero-bg');
  const floating = document.querySelectorAll('.floating-leaf, .floating-chocolate');
  const content = document.querySelector('.hero-content');

  if (hero && bg) {
    hero.addEventListener('mousemove', (e) => {
      const { clientX, clientY } = e;
      const xOffset = (clientX / window.innerWidth - 0.5);
      const yOffset = (clientY / window.innerHeight - 0.5);
      
      // Move background opposite to mouse
      gsap.to(bg, {
        x: xOffset * -25,
        y: yOffset * -25,
        duration: 1.2,
        ease: 'power2.out'
      });

      // Move text content slightly with mouse
      if (content) {
        gsap.to(content, {
          x: xOffset * 10,
          y: yOffset * 10,
          duration: 1.2,
          ease: 'power2.out'
        });
      }

      // Move floating bits at layered speeds for 3D depth
      floating.forEach((el, idx) => {
        const speed = (idx + 1) * 15;
        gsap.to(el, {
          x: xOffset * speed,
          y: yOffset * speed,
          rotation: xOffset * (idx % 2 === 0 ? 10 : -10),
          duration: 1.5,
          ease: 'power2.out'
        });
      });
    });
  }
}

// Staggered reveal for Gallery items
export function animateGalleryItems() {
  const items = document.querySelectorAll('.gallery-item');
  if (items.length > 0) {
    gsap.killTweensOf(items);
    gsap.fromTo(items,
      { scale: 0.88, opacity: 0, y: 35 },
      {
        scale: 1,
        opacity: 1,
        y: 0,
        duration: 0.6,
        stagger: 0.04,
        ease: 'power3.out',
        overwrite: 'auto'
      }
    );
  }
}

// Scroll Triggers (For Scroll-reveals across pages)
export function initScrollReveals() {
  ScrollTrigger.getAll().forEach(trigger => trigger.kill());

  // Titles Reveal
  const titles = document.querySelectorAll('.section-title, .section-subtitle');
  titles.forEach(title => {
    gsap.fromTo(title,
      { y: 35, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.6,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: title,
          start: 'top 85%',
          toggleActions: 'play none none none'
        }
      }
    );
  });

  // Product cards stagger reveal
  const cards = document.querySelectorAll('.product-card');
  if (cards.length > 0) {
    gsap.fromTo(cards,
      { y: 50, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.6,
        stagger: 0.08,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: cards[0],
          start: 'top 85%'
        }
      }
    );
  }

  // Dynamic Story Timeline blocks slide-ins
  const storyBlocks = document.querySelectorAll('.story-scroll-block');
  storyBlocks.forEach(block => {
    const card = block.querySelector('.story-scroll-card');
    const media = block.querySelector('.story-scroll-media');
    
    if (card && media) {
      gsap.fromTo(card,
        { x: -70, opacity: 0 },
        {
          x: 0,
          opacity: 1,
          duration: 0.85,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: block,
            start: 'top 75%'
          }
        }
      );
      
      gsap.fromTo(media,
        { x: 70, opacity: 0 },
        {
          x: 0,
          opacity: 1,
          duration: 0.85,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: block,
            start: 'top 75%'
          }
        }
      );
    }
  });

  // Parallax background images
  const parallaxWraps = document.querySelectorAll('.hero-bg-wrapper');
  parallaxWraps.forEach(wrap => {
    const img = wrap.querySelector('img');
    if (!img) return;
    gsap.to(img, {
      yPercent: 15,
      ease: 'none',
      scrollTrigger: {
        trigger: wrap,
        start: 'top top',
        end: 'bottom top',
        scrub: true
      }
    });
  });

  // Story Scroll Timeline progress track fill
  const progressLine = document.querySelector('.story-timeline-progress');
  const track = document.querySelector('.story-timeline-track');
  if (progressLine && track) {
    gsap.to(progressLine, {
      height: '100%',
      ease: 'none',
      scrollTrigger: {
        trigger: track,
        start: 'top 30%',
        end: 'bottom 70%',
        scrub: true
      }
    });
  }

  // Active state nodes
  const blocks = document.querySelectorAll('.story-scroll-block');
  blocks.forEach(block => {
    ScrollTrigger.create({
      trigger: block,
      start: 'top 50%',
      end: 'bottom 50%',
      onEnter: () => block.classList.add('active'),
      onLeave: () => block.classList.remove('active'),
      onEnterBack: () => block.classList.add('active'),
      onLeaveBack: () => block.classList.remove('active')
    });
  });
}

// Page transitions
export function animatePageTransition() {
  const app = document.getElementById('app');
  if (!app) return;
  
  gsap.fromTo(app,
    { opacity: 0, y: 15 },
    { opacity: 1, y: 0, duration: 0.4, ease: 'power2.out' }
  );
}
