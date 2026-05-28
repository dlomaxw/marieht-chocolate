// Marieht Chocolatier - Global State & Product Database

// Product Catalog
export const products = [
  // Bonbons
  {
    id: "bonbon-classic-12",
    name: "Artisanal Painted Bonbons (Box of 12)",
    category: "bonbons",
    price: 65000, // UGX
    rating: 5,
    image: "/images/IMG_6172.webp",
    images: ["/images/IMG_6172.webp", "/images/IMG_6186.webp", "/images/IMG_6197.webp"],
    shortDescription: "Hand-painted Belgian-style bonbons filled with local Ugandan flavours.",
    description: "Every bonbon is a work of art, individually hand-painted with colored cocoa butter and filled with silky ganaches. This selection features a mix of dark, milk, and white chocolate shells with bespoke fillings: Salted Caramel, Passion Fruit, Ugandan Coffee, and Wild Hibiscus (Luwombo).",
    ingredients: "Organic Cocoa Butter, Organic Cocoa Beans, Ugandan Sugar, Milk Powder, Fresh Cream, Butter, Coffee Infusion, Passion Fruit Puree, Hibiscus Tea.",
    packaging: "Signature gold-embossed Marieht slide box with a protective velvet insert and brand story insert.",
    sizes: ["Box of 6", "Box of 12", "Box of 24"],
    deliveryNote: "Requires temperature-controlled storage. Same-day delivery available in Kampala."
  },
  {
    id: "bonbon-signature-24",
    name: "Marieht Signature Bonbon Box (Box of 24)",
    category: "bonbons",
    price: 120000,
    rating: 5,
    image: "/images/IMG_6186.webp",
    images: ["/images/IMG_6186.webp", "/images/IMG_6197.webp", "/images/IMG_6172.webp"],
    shortDescription: "Our ultimate showcase of hand-crafted artisan bonbons.",
    description: "The crown jewel of our chocolate collections. An assortment of 24 hand-selected, painted bonbons offering the full spectrum of our flavour creations. Perfect for luxury corporate gifting, VIP welcomes, or ultimate celebrations.",
    ingredients: "Organic Cocoa Butter, Cocoa Mass, Sugar, Cream, Butter, Coffee, Cardamom, Mango Pulp, Vanilla, Hibiscus.",
    packaging: "Ultra-premium gold rigid box wrapped in textured dark brown paper with gold foil accents.",
    sizes: ["Box of 24"],
    deliveryNote: " Kampala delivery only. Packed with reusable cold gel packs."
  },
  {
    id: "bonbon-gift-6",
    name: "Luxury Bonbon Gift Box (Box of 6)",
    category: "bonbons",
    price: 35000,
    rating: 4.8,
    image: "/images/IMG_6197.webp",
    images: ["/images/IMG_6197.webp", "/images/IMG_6172.webp", "/images/IMG_6186.webp"],
    shortDescription: "An elegant, compact box of 6 exquisite hand-painted chocolates.",
    description: "A perfect token of appreciation or sweet self-indulgence. Contains our six most requested flavours, each painted by hand to look like little gemstones.",
    ingredients: "Organic Cocoa Butter, Cocoa Beans, Sugar, Dairy Cream, Natural Fruit Purees, Coffee Extract.",
    packaging: "Elegantly slim cream-and-gold sleeve container.",
    sizes: ["Box of 6"],
    deliveryNote: "Kampala delivery or boutique pickup."
  },
  
  // Chocolate Bars
  {
    id: "bar-dark-80",
    name: "Ugandan Single-Origin Dark Chocolate (80% Cocoa)",
    category: "chocolate-bars",
    price: 18000,
    rating: 4.9,
    image: "/images/IMG_6218.webp",
    images: ["/images/IMG_6218.webp", "/images/IMG_6266.webp"],
    shortDescription: "Intense dark chocolate crafted from organic Bundibugyo cocoa beans.",
    description: "Our signature single-origin dark chocolate bar. Sourced from the volcanic soils of Bundibugyo, Western Uganda, it yields a naturally sweet profile with notes of dried plums, robust red fruits, and a buttery cocoa finish. Minimally processed to preserve organic qualities.",
    ingredients: "Organic Ugandan Cocoa Beans (80%), Organic Cane Sugar, Cocoa Butter.",
    packaging: "Gold foil wrapped, housed in a luxurious eco-friendly card sleeve highlighting Ugandan farmer sourcing.",
    sizes: ["80g Bar"],
    deliveryNote: "Available for nationwide and regional shipping."
  },
  {
    id: "bar-dark-70",
    name: "Single-Origin Dark Chocolate (70% Cocoa)",
    category: "chocolate-bars",
    price: 18000,
    rating: 5,
    image: "/images/IMG_6266.webp",
    images: ["/images/IMG_6266.webp", "/images/IMG_6218.webp"],
    shortDescription: "Smooth dark chocolate with a perfect balance of fruitiness and rich cocoa.",
    description: "A smoother, approachable 70% dark chocolate bar. It features citrus notes and a long, nutty finish. Perfect for daily indulgence or pairing with rich coffees and red wines.",
    ingredients: "Organic Ugandan Cocoa Beans (70%), Organic Cane Sugar, Cocoa Butter.",
    packaging: "Premium textured sleeve wrapper with custom gold embossing.",
    sizes: ["80g Bar"],
    deliveryNote: "Available for shipping across East Africa."
  },
  
  // Truffles
  {
    id: "truffle-cocoa-dust",
    name: "Classic Cocoa Dusted Truffles",
    category: "truffles",
    price: 50000,
    rating: 4.9,
    image: "/images/IMG_6200.webp",
    images: ["/images/IMG_6200.webp", "/images/IMG_6165.webp"],
    shortDescription: "Velvety dark chocolate ganache rolled in premium raw cocoa powder.",
    description: "Our classic French-style truffles are made with an ultra-smooth dark chocolate ganache infused with Ugandan vanilla bean and fresh organic cream, then hand-rolled in rich, unsweetened cocoa powder. They melt instantly and luxuriously on the tongue.",
    ingredients: "Dark Chocolate (70%), Cream, Butter, Raw Cocoa Powder, Real Vanilla Bean.",
    packaging: "Bespoke gold metallic round tin with internal divider.",
    sizes: ["Box of 12", "Box of 20"],
    deliveryNote: "Store in a cool dry place. Keep out of direct sunlight."
  },
  {
    id: "truffle-champagne-gold",
    name: "Champagne & Gold Dust Truffles",
    category: "truffles",
    price: 75000,
    rating: 5,
    image: "/images/IMG_6165.webp",
    images: ["/images/IMG_6165.webp", "/images/IMG_6200.webp"],
    shortDescription: "Luxury truffles infused with champagne and dusted in edible 24k gold.",
    description: "Created for pure indulgence and VIP gifting. These milk chocolate truffles are whipped with premium champagne ganache and delicately hand-painted with shimmering edible gold dust.",
    ingredients: "Milk Chocolate (45%), Cocoa Butter, Sugar, Champagne Reduction, Dairy Cream, Edible Gold Luster.",
    packaging: "Luxury slide-out velvet tray box with black satin ribbon ribbon drawer pull.",
    sizes: ["Box of 9", "Box of 18"],
    deliveryNote: "Perfect for VIP corporate gifting or bridal showers."
  },
  
  // Gift Hampers
  {
    id: "hamper-royal",
    name: "The Marieht Royal Hamper",
    category: "gift-hampers",
    price: 350000,
    rating: 5,
    image: "/images/IMG_7774.webp",
    images: ["/images/IMG_7774.webp", "/images/IMG_7774 (1).webp"],
    shortDescription: "The ultimate luxury curation of Marieht chocolates, spreads, and hot cocoa.",
    description: "Our most popular corporate and seasonal hamper. It contains a Box of 24 Signature Bonbons, a Box of 12 Cocoa Dusted Truffles, two Single-Origin Dark Chocolate Bars (70% & 80%), a jar of Artisan Hazelnut Chocolate Spread, and our rich Hot Chocolate blend. Formatted in a premium hand-woven Ugandan basket with gold ribbons.",
    ingredients: "Various (refer to individual products). Contains dairy, nuts, and soy.",
    packaging: "Extra-large hand-woven luxury basket with satin gold ribbons and personalized calligraphy card.",
    sizes: ["Standard Royal size"],
    deliveryNote: "Requires 24-hour notice. Hand-delivered in Kampala."
  },
  {
    id: "hamper-celebration",
    name: "Luxury Celebration Gift Basket",
    category: "gift-hampers",
    price: 220000,
    rating: 4.8,
    image: "/images/IMG_7774 (1).webp",
    images: ["/images/IMG_7774 (1).webp", "/images/IMG_7774.webp"],
    shortDescription: "A beautiful premium selection for anniversaries, birthdays, and events.",
    description: "An elegant, mid-size luxury hamper presenting a Box of 12 Painted Bonbons, a Box of 9 Champagne Truffles, one Dark Chocolate Bar, and one Milk Chocolate Bar. Wrapped beautifully in clear premium cellophane with a thick gold bow.",
    ingredients: "Various. Refer to individual items.",
    packaging: "Structured cream paperboard gift tray with gold foil lining.",
    sizes: ["Standard size"],
    deliveryNote: "Requires 12-hour preparation time."
  },

  // Party Trays
  {
    id: "tray-grand-party",
    name: "Grand Chocolate Banquet Tray",
    category: "party-trays",
    price: 250000,
    rating: 5,
    image: "/images/IMG_5865.webp",
    images: ["/images/IMG_5865.webp", "/images/IMG_4103.webp", "/images/IMG_4104.webp"],
    shortDescription: "A spectacular presentation of bonbons and truffles for event tables.",
    description: "Designed specifically for weddings, corporate galas, high-tea parties, and VIP events. Features 45-50 curated items including hand-painted bonbons, ganache truffles, chocolate-covered nuts, and custom chocolate bark arranged on a beautiful, reusable gold-plated serving tray.",
    ingredients: "Assorted chocolates, ganaches, and pralines.",
    packaging: "Delivered fully arranged on a luxury reusable gold tray, securely shrink-wrapped with cold insulation.",
    sizes: ["Medium (45-50 pcs)", "Large (90-100 pcs)"],
    deliveryNote: "Special delivery via cooled courier. Best consumed within 3 days."
  },
  {
    id: "tray-events-gold",
    name: "VIP Corporate Event Platter",
    category: "party-trays",
    price: 180000,
    rating: 4.9,
    image: "/images/IMG_4103.webp",
    images: ["/images/IMG_4103.webp", "/images/IMG_4104.webp", "/images/IMG_5865.webp"],
    shortDescription: "An elegant display of artisanal bites for business meetings or lounge amenities.",
    description: "Impress your clients or event guests with a professional curation of bite-sized luxury. Features a range of dark chocolate medallions, hand-painted bonbons, and cocoa-dusted truffles that pair perfectly with high-end coffee or tea service.",
    ingredients: "Assorted chocolates. Contains tree nuts, milk.",
    packaging: "Tiered premium gold board box with clear lid.",
    sizes: ["30-35 pieces"],
    deliveryNote: "Same-day delivery available in Kampala for orders placed before 10 AM."
  },
  {
    id: "tray-festive-assortment",
    name: "Marieht Luxury Tasting Tray",
    category: "party-trays",
    price: 150000,
    rating: 5,
    image: "/images/IMG_4104.webp",
    images: ["/images/IMG_4104.webp", "/images/IMG_4103.webp", "/images/IMG_5865.webp"],
    shortDescription: "Bespoke chocolate assortment arranged on a luxury serving tray.",
    description: "A gorgeous collection of chocolate clusters, bonbons, and dark cocoa treats. Perfect for hosting intimate gatherings, bridal showers, or family Sunday brunches.",
    ingredients: "Assorted milk, dark, and white chocolate confections.",
    packaging: "Sleek round gold tray inside protective carrier box.",
    sizes: ["Standard size (approx 30 confections)"],
    deliveryNote: " Kampala delivery or boutique pickup."
  },

  // Christmas / Seasonal Collection
  {
    id: "christmas-baubles",
    name: "Festive Chocolate Ornaments",
    category: "christmas",
    price: 45000,
    rating: 4.7,
    image: "/images/IMG_8312.webp",
    images: ["/images/IMG_8312.webp", "/images/IMG_8342.webp"],
    shortDescription: "Hand-sculpted hollow chocolate baubles filled with mini surprise treats.",
    description: "Bring luxury to your festive season. These hollow ornaments are crafted from creamy milk and rich dark chocolate, dusted with gold highlights, and filled with miniature chocolate-coated raisins and nuts. A beautiful table centerpiece or stocking filler.",
    ingredients: "Cocoa mass, sugar, whole milk powder, vanilla, gold dust, glaze.",
    packaging: "Clear high-gloss box with gold card bottom and red satin tie.",
    sizes: ["Set of 3 baubles"],
    deliveryNote: "Seasonal availability only (November - December)."
  },
  {
    id: "christmas-spiced-bar",
    name: "Holiday Spiced Gingerbread Bar",
    category: "christmas",
    price: 20000,
    rating: 5,
    image: "/images/IMG_8342.webp",
    images: ["/images/IMG_8342.webp", "/images/IMG_8312.webp"],
    shortDescription: "Milk chocolate infused with cinnamon, ginger, clove, and crunchy gingerbread crumbs.",
    description: "A cozy winter taste crafted in warm Uganda. Creamy milk chocolate combined with aromatic spices and bits of house-baked crunchy gingerbread. The ultimate comfort treat for the holiday season.",
    ingredients: "Milk Chocolate (38%), Flour, Ginger, Cinnamon, Nutmeg, Cloves, Sugar, Butter.",
    packaging: "Bespoke festive sleeve in deep pine green and foil gold patterns.",
    sizes: ["80g Bar"],
    deliveryNote: "Seasonal availability only."
  },

  // Hot Chocolate
  {
    id: "hot-chocolate-signature",
    name: "Signature Gourmet Hot Chocolate (250g)",
    category: "hot-chocolate",
    price: 25000,
    rating: 5,
    image: "/images/IMG_9107.webp", // Mapped to 9107 showing a jar/drink shape
    images: ["/images/IMG_9107.webp", "/images/IMG_6212_9c005e91-9183-47b4-a32b-cae5163d6fad.webp"],
    shortDescription: "Shaved premium dark chocolate flakes with real vanilla and spices.",
    description: "Not your ordinary cocoa powder. This is real chocolate, shaved into fine flakes that melt into milk or water for a thick, luxurious, European-style drinking chocolate. Naturally rich in cocoa butter for a silky mouthfeel.",
    ingredients: "Organic Shaved Dark Chocolate (70%), Cane Sugar, Cinnamon, Ugandan Vanilla Bean Powder.",
    packaging: "Luxury air-tight container with wood-pattern lid and gold labeling.",
    sizes: ["250g canister"],
    deliveryNote: "Nationwide shipping available."
  },

  // Custom / Bespoke Chocolates
  {
    id: "bespoke-wedding-favors",
    name: "Bespoke Event & Wedding Favours",
    category: "custom",
    price: "Quote", // Requires inquiry
    rating: 5,
    image: "/images/IMG_6212_9c005e91-9183-47b4-a32b-cae5163d6fad.webp", // Mapped to customized monogrammed/shapes
    images: ["/images/IMG_6212_9c005e91-9183-47b4-a32b-cae5163d6fad.webp", "/images/IMG_9107.webp"],
    shortDescription: "Customized boxes, logo-printed chocolates, and custom flavours for your special events.",
    description: "Make your celebrations truly memorable. We design customized packaging with your wedding theme, monograms, initials, or corporate logos printed directly on the chocolate or boxes. Select your own custom flavours and shape profiles.",
    ingredients: "Bespoke configuration.",
    packaging: "Fully customized with client names, logos, event dates, and selected color ribbons.",
    sizes: ["Boxes of 2, 4, 6 or 12 confections"],
    deliveryNote: "Minimum order 50 units. Requires 2-3 weeks notice."
  }
];

// Shopping Cart State
class CartStore {
  constructor() {
    this.items = [];
    this.wishlist = [];
    this.listeners = [];
    this.loadFromStorage();
  }

  // Load cart from localStorage
  loadFromStorage() {
    try {
      const savedCart = localStorage.getItem("marieht_cart");
      if (savedCart) {
        this.items = JSON.parse(savedCart);
      }
      const savedWishlist = localStorage.getItem("marieht_wishlist");
      if (savedWishlist) {
        this.wishlist = JSON.parse(savedWishlist);
      }
    } catch (e) {
      console.error("Error loading cart from storage", e);
    }
  }

  // Save cart to localStorage
  saveToStorage() {
    try {
      localStorage.setItem("marieht_cart", JSON.stringify(this.items));
      localStorage.setItem("marieht_wishlist", JSON.stringify(this.wishlist));
      this.notifyListeners();
    } catch (e) {
      console.error("Error saving cart to storage", e);
    }
  }

  // Subscribe to changes
  subscribe(callback) {
    this.listeners.push(callback);
    return () => {
      this.listeners = this.listeners.filter(l => l !== callback);
    };
  }

  notifyListeners() {
    this.listeners.forEach(callback => callback(this));
  }

  // Cart Operations
  addItem(productId, quantity = 1, selectedSize = null) {
    const product = products.find(p => p.id === productId);
    if (!product) return;

    // Resolve size
    const size = selectedSize || (product.sizes && product.sizes[0]) || "Standard";
    
    // Find existing item
    const existingIndex = this.items.findIndex(item => item.id === productId && item.size === size);
    
    if (existingIndex > -1) {
      this.items[existingIndex].quantity += quantity;
    } else {
      this.items.push({
        id: product.id,
        name: product.name,
        price: product.price,
        image: product.image,
        category: product.category,
        size: size,
        quantity: quantity
      });
    }
    
    this.saveToStorage();
  }

  removeItem(productId, size) {
    this.items = this.items.filter(item => !(item.id === productId && item.size === size));
    this.saveToStorage();
  }

  updateQuantity(productId, size, quantity) {
    const item = this.items.find(item => item.id === productId && item.size === size);
    if (item) {
      item.quantity = Math.max(1, quantity);
      this.saveToStorage();
    }
  }

  clear() {
    this.items = [];
    this.saveToStorage();
  }

  // Wishlist Operations
  toggleWishlist(productId) {
    const index = this.wishlist.indexOf(productId);
    if (index > -1) {
      this.wishlist.splice(index, 1);
    } else {
      this.wishlist.push(productId);
    }
    this.saveToStorage();
  }

  isInWishlist(productId) {
    return this.wishlist.includes(productId);
  }

  // Calculations
  getItemCount() {
    return this.items.reduce((sum, item) => sum + item.quantity, 0);
  }

  getTotal() {
    return this.items.reduce((sum, item) => {
      const price = typeof item.price === "number" ? item.price : 0;
      return sum + (price * item.quantity);
    }, 0);
  }

  // Generate WhatsApp Order Link
  generateWhatsAppLink(customerData) {
    const phoneNumber = "256772181348"; // Placeholder phone number (Marieht Uganda country code 256)
    let orderText = `🍫 *MARIEHT CHOCOLATIER - NEW ORDER* 🍫\n\n`;
    orderText += `*Customer Details:*\n`;
    orderText += `- *Name:* ${customerData.name}\n`;
    orderText += `- *Phone:* ${customerData.phone}\n`;
    orderText += `- *Delivery Method:* ${customerData.delivery}\n`;
    if (customerData.delivery === "Delivery") {
      orderText += `- *Address:* ${customerData.address}\n`;
    }
    orderText += `- *Additional Note:* ${customerData.notes || 'None'}\n\n`;
    
    orderText += `*Ordered Items:*\n`;
    
    this.items.forEach(item => {
      const priceStr = typeof item.price === "number" ? `UGX ${item.price.toLocaleString()}` : "Quote Required";
      orderText += `• *${item.quantity}x* ${item.name} (_${item.size}_) - ${priceStr}\n`;
    });
    
    orderText += `\n*Total Amount:* UGX ${this.getTotal().toLocaleString()}\n\n`;
    orderText += `Please confirm my order and send payment details. Thank you!`;
    
    const encodedText = encodeURIComponent(orderText);
    return `https://wa.me/${phoneNumber}?text=${encodedText}`;
  }
}

export const cartStore = new CartStore();
