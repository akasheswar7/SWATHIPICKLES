/**
 * THEE SWATHI PICKLES - PRODUCT CATALOG DATA
 * All products are easily editable here (prices, weights, descriptions, images).
 */

const PRODUCTS = [
  {
    id: "mango-pickle",
    name: "Classic Mango Pickle (Avakaya)",
    regionalName: "ఆవకాయ పచ్చడి",
    category: "pickles",
    type: "veg",
    spiceLevel: 3,
    badge: "Bestseller",
    rating: 4.9,
    reviewsCount: 384,
    image: "https://images.unsplash.com/photo-1626777552726-4a6b54c97e46?auto=format&fit=crop&w=800&q=80",
    shortDesc: "Traditional Andhra raw mango pickle made with freshly pounded mustard, red chillies & cold-pressed sesame oil.",
    description: "The crown jewel of traditional Indian households. Prepared with handpicked crisp Ramkela mangoes, freshly stone-ground mustard seeds, hot Guntur red chillies, and wood-churned cold-pressed sesame oil. Perfect balance of sour, spicy, and pungent aroma.",
    ingredients: ["Handpicked Raw Mango Cubes", "Stone-ground Mustard Powder", "Sun-dried Red Chilli Powder", "Wood-pressed Sesame Oil", "Pure Rock Salt", "Garlic Cloves", "Methi (Fenugreek) Seeds"],
    shelfLife: "12 Months (Store in cool, dry place)",
    weights: [
      { weight: "250g", price: 199, originalPrice: 240 },
      { weight: "500g", price: 379, originalPrice: 450 },
      { weight: "1kg", price: 699, originalPrice: 850 }
    ]
  },
  {
    id: "gongura-pickle",
    name: "Royal Gongura Pickle",
    regionalName: "గోంగూర పచ్చడి",
    category: "pickles",
    type: "veg",
    spiceLevel: 3,
    badge: "Heritage Special",
    rating: 4.9,
    reviewsCount: 295,
    image: "https://images.unsplash.com/photo-1596797038530-2c107229654b?auto=format&fit=crop&w=800&q=80",
    shortDesc: "Authentic red sorrel leaves slow-cooked in cold-pressed groundnut oil with roasted spices & whole garlic.",
    description: "Referred to as the Queen of Andhra pickles. Tender tangy sorrel leaves (Gongura) harvested from local farms, slow simmered in unrefined groundnut oil, tempered with roasted cumin, coriander, and charred whole red chillies.",
    ingredients: ["Fresh Red Stem Gongura Leaves", "Wood-pressed Groundnut Oil", "Whole Dry Chillies", "Garlic Cloves", "Cumin & Coriander", "Rock Salt", "Fenugreek"],
    shelfLife: "9 Months",
    weights: [
      { weight: "250g", price: 189, originalPrice: 230 },
      { weight: "500g", price: 359, originalPrice: 420 },
      { weight: "1kg", price: 669, originalPrice: 800 }
    ]
  },
  {
    id: "lemon-pickle",
    name: "Tangy Country Lemon Pickle",
    regionalName: "నిమ్మకాయ పచ్చడి",
    category: "flavours",
    type: "veg",
    spiceLevel: 2,
    badge: "Digestive Wonder",
    rating: 4.8,
    reviewsCount: 215,
    image: "https://images.unsplash.com/photo-1534432182912-63863115e106?auto=format&fit=crop&w=800&q=80",
    shortDesc: "Juicy, thin-skinned country lemons sun-cured naturally with rock salt, turmeric and roasted fenugreek.",
    description: "Sun-cured for weeks until the lemon peel turns succulent and naturally soft. Enhanced with roasted fenugreek seeds, mild chilli, and a touch of asafoetida. An ancient grandma recipe known for soothing digestion.",
    ingredients: ["Fresh Farm Lemons", "Organic Turmeric", "Roasted Methi Powder", "Kashmiri Chilli", "Rock Salt", "Pure Mustard Oil"],
    shelfLife: "12 Months",
    weights: [
      { weight: "250g", price: 169, originalPrice: 210 },
      { weight: "500g", price: 319, originalPrice: 380 },
      { weight: "1kg", price: 599, originalPrice: 720 }
    ]
  },
  {
    id: "red-chilli-pickle",
    name: "Fiery Red Chilli Pickle (Pandu Mirchi)",
    regionalName: "పండు మిరపకాయ పచ్చడి",
    category: "spicy",
    type: "veg",
    spiceLevel: 3,
    badge: "Fiery Hot",
    rating: 4.9,
    reviewsCount: 268,
    image: "https://images.unsplash.com/photo-1588252303782-cb80119abd6d?auto=format&fit=crop&w=800&q=80",
    shortDesc: "Ripe crimson chillies pounded with aged tamarind and garlic. An explosion of traditional village flavor.",
    description: "Handcrafted from seasonal bright crimson chillies, coarsely pounded in stone mortars with aged tamarind, sea salt, garlic, and cold-pressed oil. An unforgettable companion to warm rice, ghee, and curd rice.",
    ingredients: ["Fresh Ripe Red Chillies", "Aged Tamarind Pulp", "Garlic", "Fenugreek Powder", "Mustard Seeds", "Cold-pressed Sesame Oil", "Salt"],
    shelfLife: "12 Months",
    weights: [
      { weight: "250g", price: 189, originalPrice: 230 },
      { weight: "500g", price: 359, originalPrice: 420 },
      { weight: "1kg", price: 669, originalPrice: 800 }
    ]
  },
  {
    id: "tomato-pickle",
    name: "Homestyle Tomato Pickle (Thokku)",
    regionalName: "టొమాటో నిల్వ పచ్చడి",
    category: "pickles",
    type: "veg",
    spiceLevel: 2,
    badge: "Family Favorite",
    rating: 4.8,
    reviewsCount: 310,
    image: "https://images.unsplash.com/photo-1592924357228-91a4daadcfea?auto=format&fit=crop&w=800&q=80",
    shortDesc: "Sun-ripened farm tomatoes slow-simmered with garlic, tamarind & aromatic tempering until rich and jammy.",
    description: "Prepared from juicy ripe vine tomatoes, sun-dried gently and cooked in pure groundnut oil with aromatic mustard, cumin seeds, garlic cloves, and a hint of jaggery to round out the tang.",
    ingredients: ["Ripe Vine Tomatoes", "Garlic Cloves", "Tamarind", "Red Chilli", "Wood-pressed Groundnut Oil", "Mustard & Cumin", "Sea Salt"],
    shelfLife: "9 Months",
    weights: [
      { weight: "250g", price: 179, originalPrice: 220 },
      { weight: "500g", price: 339, originalPrice: 400 },
      { weight: "1kg", price: 629, originalPrice: 750 }
    ]
  },
  {
    id: "amla-pickle",
    name: "Traditional Amla Pickle (Usirikaya)",
    regionalName: "ఉసిరికాయ పచ్చడి",
    category: "flavours",
    type: "veg",
    spiceLevel: 2,
    badge: "Vitamin-C Rich",
    rating: 4.9,
    reviewsCount: 188,
    image: "https://images.unsplash.com/photo-1509358271058-acd22cc93898?auto=format&fit=crop&w=800&q=80",
    shortDesc: "Whole wild gooseberries (Indian Amla) gently pan-steamed and infused with mustard and lemon spice paste.",
    description: "Handpicked whole wild Amla fruit, seasoned with ancestral spices and cold-pressed oil. Packed with natural Vitamin C, it offers an incredible burst of astringent, tangy, and mildly spiced flavors.",
    ingredients: ["Whole Wild Amla (Gooseberry)", "Mustard Powder", "Red Chilli Powder", "Fenugreek", "Wood-pressed Oil", "Turmeric", "Rock Salt"],
    shelfLife: "12 Months",
    weights: [
      { weight: "250g", price: 189, originalPrice: 230 },
      { weight: "500g", price: 359, originalPrice: 420 },
      { weight: "1kg", price: 669, originalPrice: 800 }
    ]
  },
  {
    id: "garlic-pickle",
    name: "Spiced Garlic Pickle (Vellulli)",
    regionalName: "వెల్లుల్లి పచ్చడి",
    category: "spicy",
    type: "veg",
    spiceLevel: 3,
    badge: "Aromatic & Bold",
    rating: 4.8,
    reviewsCount: 242,
    image: "https://images.unsplash.com/photo-1615485500704-8e990f9900f7?auto=format&fit=crop&w=800&q=80",
    shortDesc: "Whole peeled desi garlic pods slow-steeped in hot spiced oil with tamarind and toasted mustard seeds.",
    description: "Every garlic pod remains whole, juicy, and infused with savory spices. Boosts immunity, warms the body, and adds an irresistible punch to parathas, dosas, and rice bowls.",
    ingredients: ["Desi Garlic Cloves", "Tamarind Pulp", "Red Chilli Powder", "Mustard Oil & Groundnut Oil", "Fenugreek", "Asafoetida (Hing)", "Salt"],
    shelfLife: "12 Months",
    weights: [
      { weight: "250g", price: 199, originalPrice: 240 },
      { weight: "500g", price: 379, originalPrice: 450 },
      { weight: "1kg", price: 699, originalPrice: 850 }
    ]
  },
  {
    id: "mixed-pickle",
    name: "Grandma's Mixed Veg Pickle",
    regionalName: "మిక్స్‌డ్ వెజిటబుల్ పచ్చడి",
    category: "flavours",
    type: "veg",
    spiceLevel: 2,
    badge: "All-Rounder",
    rating: 4.7,
    reviewsCount: 195,
    image: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=800&q=80",
    shortDesc: "A colorful medley of carrots, cauliflower, green chillies, raw mango and lemon in spicy mustard brine.",
    description: "Crunchy seasonal vegetables hand-chopped and cured in mustard-rich brine with aromatic spices. The perfect accompaniment to everyday dal-chawal, rotis, and travel lunchboxes.",
    ingredients: ["Carrots", "Raw Mango", "Green Chillies", "Lemon", "Cauliflower Florets", "Mustard & Fenugreek", "Pure Sesame Oil", "Salt"],
    shelfLife: "9 Months",
    weights: [
      { weight: "250g", price: 169, originalPrice: 210 },
      { weight: "500g", price: 319, originalPrice: 380 },
      { weight: "1kg", price: 599, originalPrice: 720 }
    ]
  },
  {
    id: "chicken-pickle",
    name: "Spicy Boneless Chicken Pickle",
    regionalName: "బోన్‌లెస్ చికెన్ పచ్చడి",
    category: "spicy",
    type: "non-veg",
    spiceLevel: 3,
    badge: "Non-Veg Star",
    rating: 5.0,
    reviewsCount: 520,
    image: "https://images.unsplash.com/photo-1589302168068-964664d93dc0?auto=format&fit=crop&w=800&q=80",
    shortDesc: "Succulent boneless chicken morsels crisp-fried and tossed in Grandma's roasted garam masala & ginger garlic.",
    description: "Made to order in small batches. Tender boneless chicken pieces fried to golden perfection, bathed in freshly roasted spices, fragrant ginger-garlic paste, and unrefined groundnut oil.",
    ingredients: ["Fresh Boneless Chicken", "Cold-pressed Groundnut Oil", "Ginger Garlic Paste", "Guntur Chilli Powder", "Roasted Garam Masala", "Fresh Lemon", "Sea Salt"],
    shelfLife: "6 Months",
    weights: [
      { weight: "250g", price: 299, originalPrice: 350 },
      { weight: "500g", price: 569, originalPrice: 650 },
      { weight: "1kg", price: 1049, originalPrice: 1200 }
    ]
  },
  {
    id: "prawns-pickle",
    name: "Coastal Andhra Prawns Pickle",
    regionalName: "రొయ్యల పచ్చడి",
    category: "spicy",
    type: "non-veg",
    spiceLevel: 3,
    badge: "Coastal Specialty",
    rating: 4.9,
    reviewsCount: 210,
    image: "https://images.unsplash.com/photo-1559742811-822873691df8?auto=format&fit=crop&w=800&q=80",
    shortDesc: "Sea-caught prawns shallow-fried and pickled in rich spicy gravy with aromatic coastal spices.",
    description: "Fresh coastal prawns cleaned and fried until tender, infused with secret ancestral Andhra spice blend and pure oil. An absolute treat for seafood and pickle lovers.",
    ingredients: ["Fresh Sea Prawns", "Cold-pressed Oil", "Coastal Masala Blend", "Lemon Juice", "Red Chilli", "Garlic", "Salt"],
    shelfLife: "6 Months",
    weights: [
      { weight: "250g", price: 349, originalPrice: 399 },
      { weight: "500g", price: 649, originalPrice: 750 },
      { weight: "1kg", price: 1199, originalPrice: 1400 }
    ]
  },
  {
    id: "bellam-avakaya",
    name: "Sweet & Spicy Bellam Avakaya",
    regionalName: "బెల్లం ఆవకాయ",
    category: "flavours",
    type: "veg",
    spiceLevel: 1,
    badge: "Mild & Sweet",
    rating: 4.8,
    reviewsCount: 165,
    image: "https://images.unsplash.com/photo-1505253758473-96b3015f240a?auto=format&fit=crop&w=800&q=80",
    shortDesc: "A delicious blend of raw mangoes, organic jaggery, mild mustard and wood-pressed oil.",
    description: "The sweet cousin of traditional Avakaya. Handcrafted using organic village jaggery (bellam), raw mangoes, and mild mustard. Adored by children and elders alike.",
    ingredients: ["Raw Mango", "Organic Country Jaggery", "Mustard Powder", "Mild Chilli", "Sesame Oil", "Rock Salt"],
    shelfLife: "12 Months",
    weights: [
      { weight: "250g", price: 199, originalPrice: 240 },
      { weight: "500g", price: 379, originalPrice: 450 },
      { weight: "1kg", price: 699, originalPrice: 850 }
    ]
  },
  {
    id: "kandi-podi",
    name: "Royal Andhra Kandi Podi (Gunpowder)",
    regionalName: "కంది పొడి",
    category: "flavours",
    type: "veg",
    spiceLevel: 2,
    badge: "Ghee Essential",
    rating: 4.9,
    reviewsCount: 310,
    image: "https://images.unsplash.com/photo-1615485290382-441e4d049cb5?auto=format&fit=crop&w=800&q=80",
    shortDesc: "Roasted toor dal, chana dal, cumin, garlic, and dry chillies coarse-ground into golden podi.",
    description: "Traditional roasted dal powder prepared with unadulterated spices. Spoon two tablespoons over piping hot rice, add a generous ladle of pure melted desi ghee, and enjoy supreme comfort food.",
    ingredients: ["Roasted Toor Dal", "Chana Dal", "Cumin", "Garlic", "Dry Red Chillies", "Hing", "Salt"],
    shelfLife: "9 Months",
    weights: [
      { weight: "250g", price: 149, originalPrice: 180 },
      { weight: "500g", price: 279, originalPrice: 330 },
      { weight: "1kg", price: 519, originalPrice: 620 }
    ]
  }
];

// Placeholder for business and contact info (easily editable)
const BRAND_CONFIG = {
  name: "THEE SWATHI PICKLES",
  tagline: "Every Jar Tells a Story of Tradition!",
  headline: "Authentic Pickles, Traditional Taste & Homemade Love!",
  whatsappNumber: "+919876543210", // Editable WhatsApp number for orders
  whatsappDisplay: "+91 98765 43210",
  email: "orders@theeswathipickles.com",
  kitchenAddress: "Swathi Homemade Foods, Heritage Kitchen, Near Temple Road, Andhra Pradesh, India - 520001",
  fssaiNumber: "FSSAI Lic. No: 13624014000123 (Applied/Registered)",
  deliveryPromise: "Pan-India express delivery in 3-5 days. International courier options available."
};
