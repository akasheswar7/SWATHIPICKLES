/**
 * SWATHI PICKLES (TENALI VARI SWATHI PICKLES) - OFFICIAL CATALOG DATA
 * Authentic items and prices directly from Swathi Pickles official menu.
 * Phone: +91 95151 79496 | Location: Visakhapatnam, Sujathanagar
 */

const PRODUCTS = [
  // --- NON-VEG PICKLES ---
  {
    id: "chicken-boneless",
    name: "Chicken Boneless Pickle",
    regionalName: "చికెన్ బోన్‌లెస్ పచ్చడి",
    category: "non-veg",
    type: "non-veg",
    spiceLevel: 3,
    badge: "Bestseller",
    rating: 5.0,
    reviewsCount: 340,
    image: "https://images.unsplash.com/photo-1589302168068-964664d93dc0?auto=format&fit=crop&w=800&q=80",
    shortDesc: "Juicy fried tender boneless chicken morsels tossed in Grandma's authentic roasted garam masala.",
    description: "Prepared fresh with farm-reared boneless chicken chunks, golden fried and steeped in traditional Tenali stone-ground spices and pure unrefined oil.",
    ingredients: ["Fresh Boneless Chicken", "Cold-pressed Groundnut Oil", "Fresh Ginger-Garlic Paste", "Guntur Red Chilli", "Tenali Special Garam Masala", "Lemon Juice", "Rock Salt"],
    shelfLife: "6 Months",
    weights: [
      { weight: "250g", price: 320, originalPrice: 380 },
      { weight: "500g", price: 620, originalPrice: 700 },
      { weight: "1KG", price: 1200, originalPrice: 1400 }
    ]
  },
  {
    id: "chicken-with-bone",
    name: "Chicken With Bone Pickle",
    regionalName: "చికెన్ విత్ బోన్ పచ్చడి",
    category: "non-veg",
    type: "non-veg",
    spiceLevel: 3,
    badge: "Authentic Flavor",
    rating: 4.9,
    reviewsCount: 215,
    image: "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=800&q=80",
    shortDesc: "Traditional homestyle bone-in chicken pickle infused with roasted Andhra spices and rich oil.",
    description: "Bone-in cuts that impart deep marrow flavor to the spicy pickle gravy. A quintessential Andhra feast favorite.",
    ingredients: ["Tender Bone-in Chicken", "Wood-pressed Oil", "Stone-ground Garam Masala", "Red Chilli", "Ginger-Garlic", "Lemon", "Salt"],
    shelfLife: "6 Months",
    weights: [
      { weight: "250g", price: 280, originalPrice: 330 },
      { weight: "500g", price: 520, originalPrice: 600 },
      { weight: "1KG", price: 1000, originalPrice: 1200 }
    ]
  },
  {
    id: "mutton-boneless",
    name: "Mutton Boneless Pickle",
    regionalName: "మటన్ బోన్‌లెస్ పచ్చడి",
    category: "non-veg",
    type: "non-veg",
    spiceLevel: 3,
    badge: "Royal Special",
    rating: 5.0,
    reviewsCount: 198,
    image: "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=800&q=80",
    shortDesc: "Melt-in-mouth tender boneless mutton simmered in fragrant roasted spices and pure gingelly oil.",
    description: "Premium baby lamb boneless cubes, slow-cooked in cold-pressed oil with freshly crushed cloves, cardamom, coriander seeds, and Guntur chillies.",
    ingredients: ["Tender Boneless Mutton", "Cold-pressed Oil", "Signature Tenali Spices", "Garlic", "Ginger", "Lemon Juice", "Sea Salt"],
    shelfLife: "6 Months",
    weights: [
      { weight: "250g", price: 480, originalPrice: 550 },
      { weight: "500g", price: 920, originalPrice: 1050 },
      { weight: "1KG", price: 1800, originalPrice: 2100 }
    ]
  },
  {
    id: "mutton-with-bone",
    name: "Mutton With Bone Pickle",
    regionalName: "మటన్ విత్ బోన్ పచ్చడి",
    category: "non-veg",
    type: "non-veg",
    spiceLevel: 3,
    badge: "Rich & Fiery",
    rating: 4.8,
    reviewsCount: 165,
    image: "https://images.unsplash.com/photo-1559742811-822873691df8?auto=format&fit=crop&w=800&q=80",
    shortDesc: "Bone-in tender mutton marinated in rich house-roasted masala paste and pure cold-pressed oil.",
    description: "Traditional Telugu ceremonial style mutton pickle prepared with juicy bone cuts and deep aromatic red gravy.",
    ingredients: ["Tender Bone-in Mutton", "Cold-pressed Groundnut Oil", "Hand-crushed Masala", "Red Chilli", "Ginger", "Garlic", "Salt"],
    shelfLife: "6 Months",
    weights: [
      { weight: "250g", price: 430, originalPrice: 500 },
      { weight: "500g", price: 820, originalPrice: 950 },
      { weight: "1KG", price: 1600, originalPrice: 1850 }
    ]
  },
  {
    id: "prawn-pickle",
    name: "Coastal Prawn Pickle",
    regionalName: "రొయ్యల పచ్చడి",
    category: "non-veg",
    type: "non-veg",
    spiceLevel: 3,
    badge: "Seafood Star",
    rating: 4.9,
    reviewsCount: 240,
    image: "https://images.unsplash.com/photo-1559742811-822873691df8?auto=format&fit=crop&w=800&q=80",
    shortDesc: "Fresh sea prawns crisp-fried and seasoned in aromatic coastal spices and tangy lemon brine.",
    description: "Locally caught Vizag coastal prawns cleaned, deveined, pan-fried to crisp perfection, and steeped in aromatic spices.",
    ingredients: ["Fresh Sea Prawns", "Cold-pressed Oil", "Coriander-Cumin-Clove Masala", "Red Chilli", "Turmeric", "Lemon Juice", "Sea Salt"],
    shelfLife: "6 Months",
    weights: [
      { weight: "250g", price: 380, originalPrice: 440 },
      { weight: "500g", price: 720, originalPrice: 820 },
      { weight: "1KG", price: 1400, originalPrice: 1600 }
    ]
  },
  {
    id: "gongura-prawn",
    name: "Gongura Prawn Pickle",
    regionalName: "గోంగూర రొయ్యల పచ్చడి",
    category: "non-veg",
    type: "non-veg",
    spiceLevel: 3,
    badge: "Unique Recipe",
    rating: 5.0,
    reviewsCount: 185,
    image: "https://images.unsplash.com/photo-1559742811-822873691df8?auto=format&fit=crop&w=800&q=80",
    shortDesc: "Irresistible fusion of tangy country red sorrel leaves and crisp juicy coastal prawns.",
    description: "The ultimate Andhra seafood indulgence! Tart red stem gongura leaves slow-cooked with fresh coastal prawns in unrefined oil.",
    ingredients: ["Fresh Prawns", "Farm-fresh Gongura Leaves", "Wood-pressed Oil", "Guntur Chillies", "Garlic", "Spices", "Salt"],
    shelfLife: "6 Months",
    weights: [
      { weight: "250g", price: 380, originalPrice: 440 },
      { weight: "500g", price: 720, originalPrice: 820 },
      { weight: "1KG", price: 1400, originalPrice: 1600 }
    ]
  },
  {
    id: "gongura-chicken",
    name: "Gongura Chicken Pickle",
    regionalName: "గోంగూర చికెన్ పచ్చడి",
    category: "non-veg",
    type: "non-veg",
    spiceLevel: 3,
    badge: "Customer Favorite",
    rating: 4.9,
    reviewsCount: 275,
    image: "https://images.unsplash.com/photo-1589302168068-964664d93dc0?auto=format&fit=crop&w=800&q=80",
    shortDesc: "Tangy red sorrel (gongura) leaves blended with juicy fried chicken and roasted spices.",
    description: "Tender chicken pieces simmered into rich tangy gongura gravy, tempered with whole garlic pods and dry red chillies.",
    ingredients: ["Fresh Chicken", "Red Gongura Leaves", "Cold-pressed Oil", "Whole Garlic", "Dry Chillies", "Garam Masala", "Salt"],
    shelfLife: "6 Months",
    weights: [
      { weight: "250g", price: 320, originalPrice: 380 },
      { weight: "500g", price: 620, originalPrice: 700 },
      { weight: "1KG", price: 1200, originalPrice: 1400 }
    ]
  },
  {
    id: "naatu-kodi",
    name: "Naatu Kodi Chicken Pickle (Country Chicken)",
    regionalName: "నాటుకోడి పచ్చడి",
    category: "non-veg",
    type: "non-veg",
    spiceLevel: 3,
    badge: "Village Heritage",
    rating: 5.0,
    reviewsCount: 160,
    image: "https://images.unsplash.com/photo-1589302168068-964664d93dc0?auto=format&fit=crop&w=800&q=80",
    shortDesc: "Authentic free-range country chicken (Naatu Kodi) with rustic Andhra spices and cold-pressed oil.",
    description: "Prepared from authentic desi country chicken having firm, richly flavored meat. Slow-marinated in hand-crushed whole spices.",
    ingredients: ["Country Chicken (Naatu Kodi)", "Wood-pressed Groundnut Oil", "Ginger Garlic Paste", "Guntur Chillies", "Spices", "Lemon", "Salt"],
    shelfLife: "6 Months",
    weights: [
      { weight: "250g", price: 630, originalPrice: 720 },
      { weight: "500g", price: 1220, originalPrice: 1350 },
      { weight: "1KG", price: 2400, originalPrice: 2700 }
    ]
  },

  // --- VEG PICKLES ---
  {
    id: "avakaya-mango",
    name: "Classic Avakaya (Mango Pickle)",
    regionalName: "ఆవకాయ పచ్చడి",
    category: "veg",
    type: "veg",
    spiceLevel: 3,
    badge: "Traditional King",
    rating: 5.0,
    reviewsCount: 420,
    image: "https://images.unsplash.com/photo-1626777552726-4a6b54c97e46?auto=format&fit=crop&w=800&q=80",
    shortDesc: "Handcut raw mango cubes, freshly stone-ground mustard, fiery red chillies and pure sesame oil.",
    description: "The crown jewel of Swathi Pickles. Crisp green raw mango cubes cured with stone-pounded yellow mustard powder and pure gingelly oil.",
    ingredients: ["Raw Mango Cubes", "Stone-ground Mustard Seeds", "Guntur Red Chilli", "Wood-pressed Sesame Oil", "Sea Salt", "Garlic", "Fenugreek"],
    shelfLife: "12 Months",
    weights: [
      { weight: "250g", price: 150, originalPrice: 180 },
      { weight: "500g", price: 270, originalPrice: 320 },
      { weight: "1KG", price: 500, originalPrice: 600 }
    ]
  },
  {
    id: "tomato-pickle",
    name: "Tomato Pickle (Tomato Nilva Pachadi)",
    regionalName: "టొమాటో నిల్వ పచ్చడి",
    category: "veg",
    type: "veg",
    spiceLevel: 2,
    badge: "Homestyle Favorite",
    rating: 4.8,
    reviewsCount: 230,
    image: "https://images.unsplash.com/photo-1592924357228-91a4daadcfea?auto=format&fit=crop&w=800&q=80",
    shortDesc: "Sun-ripened farm tomatoes slow-simmered with garlic, tamarind & aromatic tempering until rich and jammy.",
    description: "Prepared from juicy ripe vine tomatoes, sun-dried gently and cooked in pure groundnut oil with aromatic mustard, garlic cloves, and cumin.",
    ingredients: ["Farm Tomatoes", "Garlic Cloves", "Tamarind", "Red Chilli", "Cold-pressed Oil", "Mustard & Cumin", "Sea Salt"],
    shelfLife: "9 Months",
    weights: [
      { weight: "250g", price: 120, originalPrice: 150 },
      { weight: "500g", price: 220, originalPrice: 260 },
      { weight: "1KG", price: 400, originalPrice: 480 }
    ]
  },
  {
    id: "lemon-pickle",
    name: "Country Lemon Pickle (Nimmakaya)",
    regionalName: "నిమ్మకాయ పచ్చడి",
    category: "veg",
    type: "veg",
    spiceLevel: 2,
    badge: "Digestive Wonder",
    rating: 4.9,
    reviewsCount: 210,
    image: "https://images.unsplash.com/photo-1534432182912-63863115e106?auto=format&fit=crop&w=800&q=80",
    shortDesc: "Juicy thin-skinned country lemons sun-cured naturally with rock salt, turmeric and roasted fenugreek.",
    description: "Aged in sunlight until the peel turns naturally tender. Helps soothe digestion and pairs marvelously with curd rice and upma.",
    ingredients: ["Fresh Farm Lemons", "Organic Turmeric", "Roasted Methi Powder", "Kashmiri Chilli", "Rock Salt", "Pure Sesame Oil"],
    shelfLife: "12 Months",
    weights: [
      { weight: "250g", price: 170, originalPrice: 200 },
      { weight: "500g", price: 320, originalPrice: 380 },
      { weight: "1KG", price: 600, originalPrice: 700 }
    ]
  },
  {
    id: "karam-thokkudu",
    name: "Karam Thokkudu Pachadi (Pandu Mirchi)",
    regionalName: "కారం తొక్కుడు పచ్చడి",
    category: "veg",
    type: "veg",
    spiceLevel: 3,
    badge: "Fiery Village Taste",
    rating: 4.9,
    reviewsCount: 195,
    image: "https://images.unsplash.com/photo-1588252303782-cb80119abd6d?auto=format&fit=crop&w=800&q=80",
    shortDesc: "Bright red ripe chillies coarsely pounded in stone mortar with aged tamarind, garlic & pure oil.",
    description: "Authentic Tenali style ripe red chilli pounding with aged sour tamarind, garlic, and rock salt. An explosion of spicy village flavors.",
    ingredients: ["Ripe Red Chillies", "Aged Tamarind Pulp", "Garlic Pods", "Fenugreek Seeds", "Pure Sesame Oil", "Salt"],
    shelfLife: "12 Months",
    weights: [
      { weight: "250g", price: 150, originalPrice: 180 },
      { weight: "500g", price: 270, originalPrice: 320 },
      { weight: "1KG", price: 500, originalPrice: 600 }
    ]
  },

  // --- KARAM PODI (100 GRAMS) ---
  {
    id: "idly-karam-podi",
    name: "Idly Karam Podi",
    regionalName: "ఇడ్లీ కారం పొడి",
    category: "podi",
    type: "veg",
    spiceLevel: 2,
    badge: "Tiffin Essential",
    rating: 4.9,
    reviewsCount: 180,
    image: "images/menu_karam_podi.png",
    shortDesc: "Roasted lentils, cumin, garlic, and red chillies coarse-ground for hot idlis & dosas.",
    description: "Signature South Indian tiffin gunpowder. Mix with pure desi ghee or sesame oil over steaming hot idlis.",
    ingredients: ["Chana Dal", "Urad Dal", "Dry Chillies", "Cumin", "Garlic", "Salt"],
    shelfLife: "9 Months",
    weights: [
      { weight: "100g", price: 55, originalPrice: 70 },
      { weight: "250g", price: 130, originalPrice: 160 },
      { weight: "500g", price: 250, originalPrice: 300 }
    ]
  },
  {
    id: "dosa-karam-podi",
    name: "Dosa Karam Podi",
    regionalName: "దోస కారం పొడి",
    category: "podi",
    type: "veg",
    spiceLevel: 2,
    badge: "Crispy Dosa Pair",
    rating: 4.8,
    reviewsCount: 160,
    image: "images/menu_karam_podi.png",
    shortDesc: "Aromatic spicy podi sprinkled directly on hot ghee dosas for street-style flavor.",
    description: "Hand-blended spice powder crafted specifically to sprinkle over golden crispy roast dosas with ghee or butter.",
    ingredients: ["Roasted Dal", "Red Chillies", "Garlic", "Curry Leaves", "Hing", "Salt"],
    shelfLife: "9 Months",
    weights: [
      { weight: "100g", price: 55, originalPrice: 70 },
      { weight: "250g", price: 130, originalPrice: 160 },
      { weight: "500g", price: 250, originalPrice: 300 }
    ]
  },
  {
    id: "kandi-podi",
    name: "Kandi Podi (Gunpowder)",
    regionalName: "కంది పొడి",
    category: "podi",
    type: "veg",
    spiceLevel: 1,
    badge: "Ghee Lover's Pick",
    rating: 5.0,
    reviewsCount: 290,
    image: "images/menu_karam_podi.png",
    shortDesc: "Roasted toor dal, cumin, garlic, and dry chillies coarse-ground into golden podi.",
    description: "Piping hot rice, a generous spoonful of pure desi ghee, and Swathi's Kandi Podi is the ultimate comfort meal.",
    ingredients: ["Roasted Toor Dal", "Roasted Chana Dal", "Cumin", "Dry Chillies", "Garlic", "Hing", "Salt"],
    shelfLife: "9 Months",
    weights: [
      { weight: "100g", price: 65, originalPrice: 80 },
      { weight: "250g", price: 150, originalPrice: 180 },
      { weight: "500g", price: 290, originalPrice: 340 }
    ]
  },
  {
    id: "garlic-karam-podi",
    name: "Garlic Karam Podi (Vellulli Karam)",
    regionalName: "వెల్లుల్లి కారం పొడి",
    category: "podi",
    type: "veg",
    spiceLevel: 3,
    badge: "Bold & Aromatic",
    rating: 4.9,
    reviewsCount: 220,
    image: "images/menu_karam_podi.png",
    shortDesc: "Fresh whole peeled garlic pods pounded with roasted red chillies and cumin.",
    description: "Warm, pungent, and intensely flavorful. Superb for vegetable fry seasoning or hot rice and ghee.",
    ingredients: ["Fresh Garlic", "Dry Red Chillies", "Cumin Seeds", "Coriander", "Rock Salt"],
    shelfLife: "9 Months",
    weights: [
      { weight: "100g", price: 130, originalPrice: 160 },
      { weight: "250g", price: 300, originalPrice: 360 }
    ]
  },
  {
    id: "karivepaku-karam",
    name: "Karivepaku Karam (Curry Leaf Podi)",
    regionalName: "కరివేపాకు కారం",
    category: "podi",
    type: "veg",
    spiceLevel: 2,
    badge: "Iron & Health",
    rating: 4.9,
    reviewsCount: 175,
    image: "images/menu_karam_podi.png",
    shortDesc: "Fresh dark organic curry leaves slow-roasted with lentils and dry spices.",
    description: "Packed with natural iron and antioxidants. A nutritious, aromatic daily companion for health-conscious food lovers.",
    ingredients: ["Fresh Curry Leaves", "Urad Dal", "Chana Dal", "Garlic", "Dry Chillies", "Tamarind", "Salt"],
    shelfLife: "9 Months",
    weights: [
      { weight: "100g", price: 60, originalPrice: 75 },
      { weight: "250g", price: 140, originalPrice: 175 }
    ]
  },
  {
    id: "munagaku-podi",
    name: "Munagaku Podi (Drumstick/Moringa Leaf)",
    regionalName: "మునగాకు పొడి",
    category: "podi",
    type: "veg",
    spiceLevel: 2,
    badge: "Superfood",
    rating: 4.9,
    reviewsCount: 145,
    image: "images/menu_karam_podi.png",
    shortDesc: "Tender moringa drumstick leaves roasted with lentils, cumin, and garlic.",
    description: "Known in Ayurveda as a supreme superfood for vitality. Adds delicious herbal flavor to warm rice and tiffins.",
    ingredients: ["Fresh Moringa Drumstick Leaves", "Roasted Lentils", "Garlic", "Cumin", "Chillies", "Salt"],
    shelfLife: "9 Months",
    weights: [
      { weight: "100g", price: 95, originalPrice: 120 },
      { weight: "250g", price: 220, originalPrice: 260 }
    ]
  },
  {
    id: "pallila-podi",
    name: "Pallila Podi (Peanut Chutney Podi)",
    regionalName: "పల్లీల పొడి",
    category: "podi",
    type: "veg",
    spiceLevel: 2,
    badge: "Nutty Crunch",
    rating: 4.8,
    reviewsCount: 160,
    image: "images/menu_karam_podi.png",
    shortDesc: "Golden roasted groundnuts blended with dry chillies, garlic, and cumin.",
    description: "Crunchy, nutty, and savory spice mix. Pairs deliciously with hot rotis, dosas, and steamed rice.",
    ingredients: ["Roasted Peanuts (Pallilu)", "Dry Chillies", "Garlic", "Cumin", "Salt"],
    shelfLife: "6 Months",
    weights: [
      { weight: "100g", price: 80, originalPrice: 100 },
      { weight: "250g", price: 190, originalPrice: 230 }
    ]
  },
  {
    id: "nalla-karam",
    name: "Nalla Karam Podi",
    regionalName: "నల్ల కారం పొడి",
    category: "podi",
    type: "veg",
    spiceLevel: 3,
    badge: "Heritage Guntur",
    rating: 4.9,
    reviewsCount: 205,
    image: "images/menu_karam_podi.png",
    shortDesc: "Traditional roasted black lentil and chilli blend with rich tamarind and garlic.",
    description: "Ancient Andhra village recipe made with skin-on urad dal and sun-dried chillies for intense flavor and deep dark color.",
    ingredients: ["Whole Black Urad Dal", "Dry Red Chillies", "Garlic", "Cumin", "Tamarind", "Salt"],
    shelfLife: "9 Months",
    weights: [
      { weight: "100g", price: 80, originalPrice: 100 },
      { weight: "250g", price: 190, originalPrice: 230 }
    ]
  },
  {
    id: "coconut-karam-podi",
    name: "Coconut Karam Podi (Kobbari Karam)",
    regionalName: "కొబ్బరి కారం పొడి",
    category: "podi",
    type: "veg",
    spiceLevel: 2,
    badge: "Sweet & Spicy",
    rating: 4.8,
    reviewsCount: 135,
    image: "images/menu_karam_podi.png",
    shortDesc: "Dried coconut copra roasted with fragrant lentils, garlic, and dry chillies.",
    description: "Rich natural coconut sweetness balanced with toasted chillies and garlic. Incredible on hot rice with ghee.",
    ingredients: ["Dry Coconut (Endu Kobbari)", "Chana Dal", "Urad Dal", "Red Chillies", "Garlic", "Salt"],
    shelfLife: "6 Months",
    weights: [
      { weight: "100g", price: 80, originalPrice: 100 },
      { weight: "250g", price: 190, originalPrice: 230 }
    ]
  },
  {
    id: "multivitamin-karam-podi",
    name: "Multivitamin Karam Podi",
    regionalName: "మల్టీవిటమిన్ కారం పొడి",
    category: "podi",
    type: "veg",
    spiceLevel: 2,
    badge: "Wellness Mix",
    rating: 4.9,
    reviewsCount: 120,
    image: "images/menu_karam_podi.png",
    shortDesc: "Nutritious blend of flax seeds, sesame, curry leaves, and roasted lentils.",
    description: "Specially formulated with wellness seeds, lentils, and leaves to provide natural vitamins, calcium, and protein.",
    ingredients: ["Flax Seeds", "Sesame Seeds", "Curry Leaves", "Roasted Dals", "Cumin", "Chillies", "Salt"],
    shelfLife: "6 Months",
    weights: [
      { weight: "100g", price: 95, originalPrice: 120 },
      { weight: "250g", price: 220, originalPrice: 260 }
    ]
  },
  {
    id: "black-seed-powder",
    name: "Black Seed Powder (Kalonji Podi)",
    regionalName: "బ్లాక్ సీడ్ పొడి",
    category: "podi",
    type: "veg",
    spiceLevel: 2,
    badge: "Immunity Booster",
    rating: 4.8,
    reviewsCount: 95,
    image: "images/menu_karam_podi.png",
    shortDesc: "Medicinal black nigella seeds (Kalonji) blended with gentle digestive spices.",
    description: "Known as the miraculous healing seed. Strengthens immunity, aids digestion, and promotes general wellbeing.",
    ingredients: ["Kalonji (Black Seed)", "Cumin", "Roasted Dal", "Garlic", "Mild Chillies", "Salt"],
    shelfLife: "9 Months",
    weights: [
      { weight: "100g", price: 95, originalPrice: 120 },
      { weight: "250g", price: 220, originalPrice: 260 }
    ]
  },
  {
    id: "daniyalu-karam-podi",
    name: "Daniyalu Karam Podi (Coriander Podi)",
    regionalName: "ధనియాల కారం పొడి",
    category: "podi",
    type: "veg",
    spiceLevel: 2,
    badge: "Cooling & Tangy",
    rating: 4.8,
    reviewsCount: 110,
    image: "images/menu_karam_podi.png",
    shortDesc: "Roasted coriander seeds, cumin, garlic, and tamarind coarsely pounded.",
    description: "Cooling on the stomach and intensely fragrant. Renowned in Andhra households for calming gut acidity.",
    ingredients: ["Whole Coriander Seeds", "Cumin", "Dry Chillies", "Garlic", "Tamarind", "Salt"],
    shelfLife: "9 Months",
    weights: [
      { weight: "100g", price: 80, originalPrice: 100 },
      { weight: "250g", price: 190, originalPrice: 230 }
    ]
  },

  // --- MASALA POWDERS ---
  {
    id: "chicken-masala-powder",
    name: "Chicken Masala Powder",
    regionalName: "చికెన్ మసాలా పౌడర్",
    category: "masala",
    type: "veg",
    spiceLevel: 3,
    badge: "Curry Essential",
    rating: 4.9,
    reviewsCount: 190,
    image: "images/menu_masalas.png",
    shortDesc: "House-roasted whole aromatic spices ground specifically for Andhra chicken curries and fry.",
    description: "Gives rich golden color, irresistible aroma, and traditional restaurant/homestyle flavor to chicken dishes.",
    ingredients: ["Coriander", "Cumin", "Cloves", "Cardamom", "Cinnamon", "Star Anise", "Black Pepper", "Dry Ginger"],
    shelfLife: "12 Months",
    weights: [
      { weight: "100g", price: 120, originalPrice: 150 },
      { weight: "250g", price: 280, originalPrice: 340 }
    ]
  },
  {
    id: "mutton-masala-powder",
    name: "Mutton Masala Powder",
    regionalName: "మటన్ మసాలా పౌడర్",
    category: "masala",
    type: "veg",
    spiceLevel: 3,
    badge: "Rich & Warm",
    rating: 4.9,
    reviewsCount: 140,
    image: "images/menu_masalas.png",
    shortDesc: "Heavy aromatic whole spices roasted on low flame for tender mutton curries and chops.",
    description: "Slow-roasted spices with mace, nutmeg, and black cardamom that tenderize mutton and release royal gravy aroma.",
    ingredients: ["Black Cardamom", "Nutmeg", "Mace", "Cloves", "Cinnamon", "Fennel", "Black Pepper"],
    shelfLife: "12 Months",
    weights: [
      { weight: "100g", price: 140, originalPrice: 170 },
      { weight: "250g", price: 330, originalPrice: 390 }
    ]
  },
  {
    id: "dum-biryani-masala",
    name: "Dum Biryani Masala",
    regionalName: "దమ్ బిర్యానీ మసాలా",
    category: "masala",
    type: "veg",
    spiceLevel: 2,
    badge: "Biryani Special",
    rating: 5.0,
    reviewsCount: 210,
    image: "images/menu_masalas.png",
    shortDesc: "Authentic royal Hyderabadi & coastal Andhra dum biryani fragrance in every pinch.",
    description: "Stone-ground blend of shahi jeera, star anise, rose petals, and whole aromatic spices for authentic biryani.",
    ingredients: ["Shahi Jeera", "Green Cardamom", "Cloves", "Cinnamon", "Bay Leaves", "Star Anise", "Kasturi Methi"],
    shelfLife: "12 Months",
    weights: [
      { weight: "100g", price: 130, originalPrice: 160 },
      { weight: "250g", price: 300, originalPrice: 360 }
    ]
  },
  {
    id: "garam-masala-powder",
    name: "Garam Masala Powder",
    regionalName: "గరం మసాలా పౌడర్",
    category: "masala",
    type: "veg",
    spiceLevel: 3,
    badge: "All-Rounder",
    rating: 4.9,
    reviewsCount: 165,
    image: "images/menu_masalas.png",
    shortDesc: "Tenali Vari signature blend of 14 roasted whole spices for curries and gravies.",
    description: "A pinch stirred at the end of cooking transforms any veg or non-veg dish into an aromatic masterpiece.",
    ingredients: ["Cloves", "Cardamom", "Cinnamon", "Mace", "Black Pepper", "Cumin", "Coriander Seeds"],
    shelfLife: "12 Months",
    weights: [
      { weight: "100g", price: 140, originalPrice: 170 },
      { weight: "250g", price: 330, originalPrice: 390 }
    ]
  },
  {
    id: "rasam-powder",
    name: "Aromatic Rasam Powder",
    regionalName: "చారు / రసం పొడి",
    category: "masala",
    type: "veg",
    spiceLevel: 2,
    badge: "Everyday Staple",
    rating: 4.9,
    reviewsCount: 180,
    image: "images/menu_masalas.png",
    shortDesc: "Black pepper, cumin, toor dal, and coriander roasted for soothing piping hot Andhra Charu.",
    description: "Guarantees that comforting, soul-nourishing pepper-cumin aroma for everyday Andhra tomato charu / rasam.",
    ingredients: ["Black Peppercorns", "Cumin Seeds", "Toor Dal", "Coriander", "Curry Leaves", "Dry Chillies", "Hing"],
    shelfLife: "12 Months",
    weights: [
      { weight: "100g", price: 95, originalPrice: 120 },
      { weight: "250g", price: 220, originalPrice: 260 }
    ]
  },
  {
    id: "sambar-powder",
    name: "Traditional Sambar Powder",
    regionalName: "సాంబారు పొడి",
    category: "masala",
    type: "veg",
    spiceLevel: 2,
    badge: "Tiffin & Feast",
    rating: 4.8,
    reviewsCount: 155,
    image: "images/menu_masalas.png",
    shortDesc: "Roasted lentils, fenugreek, coriander, and mild red chillies for rich fragrant sambar.",
    description: "Lends supreme body, gentle spice, and temple-style aroma to everyday lentil vegetable sambar.",
    ingredients: ["Coriander", "Chana Dal", "Urad Dal", "Toor Dal", "Fenugreek", "Cumin", "Red Chillies", "Turmeric"],
    shelfLife: "12 Months",
    weights: [
      { weight: "100g", price: 90, originalPrice: 110 },
      { weight: "250g", price: 210, originalPrice: 250 }
    ]
  },
  {
    id: "dhanya-jeera-powder",
    name: "Dhanya & Jeera Powder",
    regionalName: "ధనియాలు & జీలకర్ర పొడి",
    category: "masala",
    type: "veg",
    spiceLevel: 1,
    badge: "Daily Cooking",
    rating: 4.8,
    reviewsCount: 130,
    image: "images/menu_masalas.png",
    shortDesc: "Slow dry-roasted whole coriander and cumin seeds ground into fine fragrant powder.",
    description: "The fundamental base of all Indian gravies and curries. Promotes gut health and enhances flavor.",
    ingredients: ["Cleaned Coriander Seeds (60%)", "Cumin Seeds (40%)"],
    shelfLife: "12 Months",
    weights: [
      { weight: "100g", price: 95, originalPrice: 120 },
      { weight: "250g", price: 220, originalPrice: 260 }
    ]
  },
  {
    id: "dhaniya-powder",
    name: "Pure Dhaniya Powder (Coriander)",
    regionalName: "ధనియాల పొడి",
    category: "masala",
    type: "veg",
    spiceLevel: 1,
    badge: "Pure & Fragrant",
    rating: 4.8,
    reviewsCount: 120,
    image: "images/menu_masalas.png",
    shortDesc: "100% unadulterated farm coriander seeds gently roasted and freshly ground.",
    description: "Free from any added starches or colors. Pure fragrant coriander powder for daily healthy cooking.",
    ingredients: ["100% Whole Coriander Seeds"],
    shelfLife: "12 Months",
    weights: [
      { weight: "100g", price: 75, originalPrice: 95 },
      { weight: "250g", price: 175, originalPrice: 210 }
    ]
  }
];

// Brand & Business Details (Directly from official menu cards)
const BRAND_CONFIG = {
  name: "SWATHI PICKLES",
  prefix: "TENALI VARI",
  fullName: "TENALI VARI SWATHI PICKLES",
  tagline: "Authentic Homemade Andhra Pickles & Podis",
  phone: "+91 95151 79496",
  phoneRaw: "9515179496",
  whatsappNumber: "+919515179496",
  whatsappDisplay: "+91 95151 79496",
  location: "Visakhapatnam, Sujathanagar, Andhra Pradesh, India",
  instagram: "https://instagram.com",
  facebook: "https://facebook.com",
  deliveryPromise: "Orders can be delivered upto Visakhapatnam & Express Courier across India."
};
