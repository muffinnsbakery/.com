'use strict';
/* =============================================================================
   MUFFINNS SWEETS & BAKERS  ·  script.js  (shared by all 6 pages)
   -----------------------------------------------------------------------------
   PART 1 – CONFIG : menu, prices, branch prices, branches, images, settings.
                     Edit ONLY this object to update the website.
   PART 2 – ENGINE : layout, branch picker, cart, WhatsApp checkout, cake
                     builder, menu, forms and animations. Works without
                     GSAP/Lenis (they only add extra smoothness when loaded).
   ============================================================================= */

const UNSPLASH = id => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=900&q=70`;

const CONFIG = {
  /* ---------- BRAND ---------- */
  brand: {
    name: 'Muffinns Sweets & Bakers',
    subBrand: 'Patashay by Muffinns Bakers',
    positioning: "Where South Punjab's sweet traditions meet modern baking",
    taglines: ['Fresh Cakes • Pure Mithai • Every Day', 'Har Khushi Ka Meetha Saathi', 'Baked Fresh, Made with Love'],
    email: 'muffinnscafegrill@gmail.com',
    otherNumbers: ['0331-6567774', '0308-6567774'],
    priceRange: 'Rs. 70 – Rs. 3,120',
    copyright: '© 2026 Muffinns Sweets & Bakers, Bahawalpur. All Rights Reserved.'
  },

  /* ---------- ONLINE PRESENCE ---------- */
  social: {
    facebook: 'https://www.facebook.com/muffinnssweetsbwp',
    facebookLodhran: 'https://www.facebook.com/MuffinnsSweetsBakerLdr',
    instagram: 'https://www.instagram.com/patashay_muffins',
    foodpanda: 'https://www.foodpanda.pk/city/bahawalpur' // change to the exact Muffinns foodpanda page if you have it
  },
  stats: { facebookFollowers: 8.8, foodpandaReviews: 4000 },

  /* ---------- SETTINGS ---------- */
  settings: {
    defaultBranch: 'rafi-qamar',
    timeZone: 'Asia/Karachi',
    orderLeadMinutes: 30,            // earliest pickup/delivery after "now"
    cakeMinNoticeHours: 6,           // custom cake minimum notice
    slotMinutes: 30,                 // time-slot step
    orderDaysAhead: 7,
    cakeDaysAhead: 30,
    unknownHoursWindow: { open: '09:00', close: '22:00' }, // used for slots when a branch's hours are not confirmed
    morningBadge: { from: 6, to: 10 },
    recentOrdersMax: 5,
    cakeMessageMax: 30,
    weights: [ { label: '250 g', kg: 0.25 }, { label: '500 g', kg: 0.5 }, { label: '1 kg', kg: 1 }, { label: '2 kg', kg: 2 } ]
  },

  /* ---------- IMAGES: key: [local path, fallback key] ---------- */
  images: {
    logo: ['images/logo.png', null],
    shopFront: ['images/shop-front.jpg', 'shop'],
    shopInside: ['images/shop-inside.jpg', 'shop'],
    modelTown: ['images/model-town.jpg', 'shop'],
    mithaiCounter: ['images/mithai-counter.jpg', 'mithai'],
    cakeCounter: ['images/cake-counter.jpg', 'chocCake'],
    threeMilkCake: ['images/three-milk-cake.jpg', 'threeMilk'],
    lotusCake: ['images/lotus-cake.jpg', 'lotus'],
    caramelCake: ['images/caramel-cake.jpg', 'cake'],
    kitkatCake: ['images/kitkat-cake.jpg', 'chocCake'],
    blackForestCake: ['images/black-forest-cake.jpg', 'chocCake'],
    honeyCake: ['images/honey-cake.jpg', 'cake'],
    malteserCake: ['images/malteser-cake.jpg', 'chocCake'],
    bentoCake: ['images/bento-cake.jpg', 'cake'],
    redVelvetCake: ['images/red-velvet-cake.jpg', 'cake'],
    nutellaCake: ['images/nutella-cake.jpg', 'chocCake'],
    ferreroCake: ['images/ferrero-cake.jpg', 'chocCake'],
    milkCakeCups: ['images/milk-cake-cups.jpg', 'threeMilk'],
    sundaeCups: ['images/sundae-cups.jpg', 'cake'],
    pastries: ['images/pastries.jpg', 'pastries'],
    brownies: ['images/brownies.jpg', 'brownies'],
    muffins: ['images/muffins.jpg', 'muffins'],
    cookies: ['images/cookies.jpg', 'cookies'],
    tarts: ['images/tarts.jpg', 'pastries'],
    mixSweets: ['images/mix-sweets.jpg', 'mithai'],
    chandiWark: ['images/chandi-wark-sweets.jpg', 'mithai'],
    halwa: ['images/halwa.jpg', 'halwa'],
    gulabJamun: ['images/gulab-jamun.jpg', 'gulabJamun'],
    panjeeri: ['images/panjeeri.jpg', 'mithai'],
    phoolPateesa: ['images/phool-pateesa.jpg', 'mithai'],
    rasMalai: ['images/ras-malai.jpg', 'mithai'],
    biscuits: ['images/biscuits.jpg', 'cookies'],
    cakeRusk: ['images/cake-rusk.jpg', 'bread'],
    bread: ['images/bread.jpg', 'bread'],
    croissant: ['images/croissant.jpg', 'croissant'],
    samosaPatties: ['images/samosa-patties.jpg', 'samosa'],
    sandwiches: ['images/sandwiches.jpg', 'sandwich'],
    coffee: ['images/coffee.jpg', 'coffee'],
    chai: ['images/chai.jpg', 'chai'],
    gallery1: ['images/gallery-1.jpg', 'chocCake'], gallery2: ['images/gallery-2.jpg', 'pastries'],
    gallery3: ['images/gallery-3.jpg', 'mithai'], gallery4: ['images/gallery-4.jpg', 'threeMilk'],
    gallery5: ['images/gallery-5.jpg', 'muffins'], gallery6: ['images/gallery-6.jpg', 'cookies'],
    gallery7: ['images/gallery-7.jpg', 'bread'], gallery8: ['images/gallery-8.jpg', 'croissant'],
    gallery9: ['images/gallery-9.jpg', 'brownies'], gallery10: ['images/gallery-10.jpg', 'coffee'],
    gallery11: ['images/gallery-11.jpg', 'chai'], gallery12: ['images/gallery-12.jpg', 'cake']
  },

  /* ---------- UNSPLASH FALLBACKS (used only if a local photo is missing) ---------- */
  fallbacks: {
    chocCake: UNSPLASH('photo-1578985545062-69928b1d9587'),
    cake: UNSPLASH('photo-1565958011703-44f9829ba187'),
    threeMilk: UNSPLASH('photo-1571115177098-24ec42ed204d'),
    lotus: UNSPLASH('photo-1586985289688-ca3cf47d3e6e'),
    pastries: UNSPLASH('photo-1517433670267-08bbd4be890f'),
    brownies: UNSPLASH('photo-1606313564200-e75d5e30476c'),
    muffins: UNSPLASH('photo-1607958996333-41aef7caefaa'),
    cookies: UNSPLASH('photo-1499636136210-6f4ee915583e'),
    mithai: UNSPLASH('photo-1605197788044-5a32c7078486'),
    gulabJamun: UNSPLASH('photo-1666190092159-3171cf0fbb12'),
    halwa: UNSPLASH('photo-1589301760014-d929f3979dbc'),
    croissant: UNSPLASH('photo-1555507036-ab1f4038808a'),
    bread: UNSPLASH('photo-1509440159596-0249088772ff'),
    samosa: UNSPLASH('photo-1601050690597-df0568f70950'),
    sandwich: UNSPLASH('photo-1528735602780-2552fd46c7af'),
    coffee: UNSPLASH('photo-1509042239860-f550ce710b93'),
    chai: UNSPLASH('photo-1571934811356-5cc061b6821f'),
    shop: UNSPLASH('photo-1517433670267-08bbd4be890f')
  },

  gallery: [
    ['gallery1', 'Cakes on display at Muffinns'], ['gallery2', 'Fresh pastries in the counter'],
    ['gallery3', 'Mithai trays at Muffinns'], ['gallery4', 'Three Milk cake'],
    ['gallery5', 'Freshly baked muffins'], ['gallery6', 'Cookies from the Muffinns bakery'],
    ['gallery7', 'Fresh bread loaves'], ['gallery8', 'Butter croissants'],
    ['gallery9', 'Chocolate brownies'], ['gallery10', 'Coffee at Muffinns'],
    ['gallery11', 'Machine chai'], ['gallery12', 'Celebration cake']
  ],

  /* ---------- BRANCHES (openingHours: null = "please call to confirm") ---------- */
  branches: [
    { id: 'rafi-qamar', name: 'Rafi Qamar Road', area: 'Kanju', city: 'Bahawalpur', badge: '',
      address: 'Rafi Qamar Road, Chowk, Muslim Town Kanju, Bahawalpur 63100 (opposite Mushtaq Pharmacy)',
      street: 'Rafi Qamar Road, Chowk, Muslim Town Kanju', postalCode: '63100',
      phone: '0332-6567774', tel: '+923326567774', whatsapp: '923326567774',
      openingHours: { open: '07:00', close: '23:00' }, geo: { lat: 29.39169, lng: 71.70790 },
      mapQuery: 'Muffinns Sweets & Bakers Rafi Qamar Road Bahawalpur',
      ratings: [ { site: 'Google', score: 4.1, reviews: '257 reviews' }, { site: 'foodpanda', score: 4.9, reviews: '1000+ reviews' } ],
      features: [], image: 'shopFront', facebook: null },
    { id: 'model-town', name: 'Model Town A', area: 'Flagship', city: 'Bahawalpur', badge: 'Flagship',
      address: '28 Aziz Bhatti Shaheed Road, Model Town A, Bahawalpur',
      street: '28 Aziz Bhatti Shaheed Road, Model Town A', postalCode: '',
      phone: '0302-6567774', tel: '+923026567774', whatsapp: '923026567774',
      openingHours: { open: '06:00', close: '23:55' }, geo: null,
      mapQuery: 'Muffinns Sweets Bakers Model Town A Bahawalpur',
      ratings: [ { site: 'Google', score: 4.2, reviews: '621 reviews' }, { site: 'foodpanda', score: 4.9, reviews: '3000+ reviews' } ],
      features: ['Parking available'], image: 'modelTown', facebook: null },
    { id: 'circular-road', name: 'Circular Road', area: 'Trust Colony', city: 'Bahawalpur', badge: '',
      address: 'Circular Road, Trust Colony, Bahawalpur', street: 'Circular Road, Trust Colony', postalCode: '',
      phone: '0302-6567774', tel: '+923026567774', whatsapp: '923026567774',
      openingHours: null, geo: null, mapQuery: 'Muffinns Circular Road Trust Colony Bahawalpur',
      ratings: [ { site: 'Google', score: 4.2, reviews: '780 reviews' } ], features: [], image: null, facebook: null },
    { id: 'yazman-road', name: 'Yazman Road', area: 'Near City School', city: 'Bahawalpur', badge: '',
      address: 'Yazman Road, near City School, Bahawalpur', street: 'Yazman Road, near City School', postalCode: '',
      phone: '0302-6567774', tel: '+923026567774', whatsapp: '923026567774',
      openingHours: { open: '07:00', close: '23:00' }, geo: null, mapQuery: 'Muffinns Yazman Road Bahawalpur',
      ratings: [ { site: 'foodpanda', score: 4.8, reviews: '' } ], features: [], image: null, facebook: null },
    { id: 'faisal-colony', name: 'Faisal Colony (Patashay)', area: 'Girls College Road', city: 'Bahawalpur', badge: 'Patashay',
      address: 'Girls College Road, near Comprehensive School, Faisal Colony, Bahawalpur',
      street: 'Girls College Road, near Comprehensive School, Faisal Colony', postalCode: '',
      phone: '0302-6567774', tel: '+923026567774', whatsapp: '923026567774',
      openingHours: null, geo: null, mapQuery: 'Patashay Muffinns Faisal Colony Bahawalpur',
      ratings: [], features: [], image: null, facebook: null },
    { id: 'lodhran', name: 'Lodhran', area: 'GPO Chowk', city: 'Lodhran', badge: '',
      address: 'GPO Chowk, Lodhran', street: 'GPO Chowk', postalCode: '',
      phone: '0327-6567774', tel: '+923276567774', whatsapp: '923276567774', // confirm this number uses WhatsApp
      openingHours: null, geo: null, mapQuery: 'Muffinns Sweets Bakers GPO Chowk Lodhran',
      ratings: [], features: [], image: null, facebook: 'https://www.facebook.com/MuffinnsSweetsBakerLdr' }
  ],

  /* ---------- BRANCH PRICE OVERRIDES (only the changed prices) ---------- */
  priceOverrides: {
    'rafi-qamar': {
      'mix-sweets': { perKg: 1620 },
      'shawarma-roll': { price: 220 },
      'dry-almond-cake': { sizes: { '2 lb': 2040 } },
      'white-bread': { sizes: { Small: 120, Large: 190 } },
      'milky-bread': { sizes: { Small: 170, Large: 260 } },
      'brown-bread': { sizes: { Small: 170, Large: 280 } },
      'lemon-tart': { price: 95 }
    }
  },

  /* ---------- MENU CATEGORIES ---------- */
  categories: [
    { id: 'mithai', name: 'Mithai', icon: '🍬', gold: true },
    { id: 'cups', name: 'Milk Cake & Sundae Cups', icon: '🥛' },
    { id: 'cakes', name: 'Cakes', icon: '🎂' },
    { id: 'dry-cakes', name: 'Dry Cakes', icon: '🍰' },
    { id: 'pastries', name: 'Pastries', icon: '🍫' },
    { id: 'brownies', name: 'Brownies', icon: '🟫' },
    { id: 'muffins', name: 'Muffins', icon: '🧁' },
    { id: 'cookies', name: 'Cookies', icon: '🍪' },
    { id: 'biscuits', name: 'Biscuits & Tarts', icon: '🥧' },
    { id: 'bread', name: 'Bread, Rusk & Buns', icon: '🍞' },
    { id: 'savouries', name: 'Savouries', icon: '🥟' },
    { id: 'sandwiches', name: 'Sandwiches', icon: '🥪' },
    { id: 'drinks', name: 'Coffee & Tea', icon: '☕' }
  ],

  /* ---------- MENU ----------
     price: fixed price · perKg: price per kg (weights 250 g–2 kg) · perLb + lbs: per-lb cakes
     sizes: { label: price } · unit: shown under price · from: true = "final price confirmed on WhatsApp"
     choice: [..] choose one · fillings: true = Build Your Own · tags: badges */
  menu: [
    // MITHAI
    { id: 'arabic-sweets', cat: 'mithai', name: 'Arabic Sweets', perKg: 2400, img: 'mixSweets', desc: 'Rich, nutty Arabic-style sweets, sold by weight.' },
    { id: 'mix-sweets', cat: 'mithai', name: 'Mix Sweets', perKg: 1560, img: 'mixSweets', desc: 'A colourful assortment of our classic mithai.' },
    { id: 'mix-sweets-chandi', cat: 'mithai', name: 'Mix Sweets (Chandi Wark)', perKg: 3000, img: 'chandiWark', tags: ['Premium ✨'], chandi: true, desc: 'Assorted mithai topped with shimmering silver leaf.' },
    { id: 'special-mix-sweets', cat: 'mithai', name: 'Special Mix Sweets', perKg: 1740, img: 'mixSweets', desc: 'Our special selection of assorted mithai.' },
    { id: 'burfi', cat: 'mithai', name: 'Burfi', perKg: 1860, img: 'mixSweets', desc: 'Soft, milky burfi cut into neat squares.' },
    { id: 'brown-burfi', cat: 'mithai', name: 'Brown Burfi', perKg: 1860, img: 'mixSweets', desc: 'Golden-brown burfi with a deep, milky taste.' },
    { id: 'akhroti-halwa', cat: 'mithai', name: 'Akhroti Halwa', perKg: 2400, img: 'halwa', desc: 'Walnut halwa – rich, nutty and warming.' },
    { id: 'badaam-halwa', cat: 'mithai', name: 'Badaam Halwa', perKg: 1560, img: 'halwa', desc: 'Almond halwa, smooth and indulgent.' },
    { id: 'gajar-halwa', cat: 'mithai', name: 'Gajar Halwa', perKg: 1780, img: 'halwa', tags: ['Seasonal'], desc: 'Seasonal carrot halwa, a winter favourite.' },
    { id: 'rass-gulla', cat: 'mithai', name: 'Rass Gulla / Gulab Jaman', perKg: 1560, img: 'gulabJamun', choice: ['Rass Gulla', 'Gulab Jaman'], desc: 'Soft, syrupy rounds – choose Rass Gulla or Gulab Jaman.' },
    { id: 'panjeeri', cat: 'mithai', name: 'Panjeeri', perKg: 2640, img: 'panjeeri', desc: 'Traditional panjeeri, nutty and wholesome.' },
    { id: 'panjeeri-box', cat: 'mithai', name: 'Panjeeri Box', price: 660, unit: '250 g box', img: 'panjeeri', desc: 'Traditional panjeeri in a handy 250 g box.' },
    { id: 'phool-pateesa', cat: 'mithai', name: 'Phool Pateesa', price: 140, unit: '80 g', img: 'phoolPateesa', tags: ['Customer Favourite'], desc: 'Flaky, melt-in-the-mouth patheesa.' },
    { id: 'flavoured-milk', cat: 'mithai', name: 'Flavoured Milk Bottle', price: 170, unit: '300 ml', img: 'rasMalai', desc: 'Chilled flavoured milk in a handy bottle.' },
    { id: 'ras-malai', cat: 'mithai', name: 'Ras Malai', price: 260, unit: 'per cup', img: 'rasMalai', desc: 'Soft ras malai in creamy, chilled milk.' },
    { id: 'kheer', cat: 'mithai', name: 'Kheer', price: 290, unit: '250 g', img: 'rasMalai', desc: 'Creamy, comforting rice kheer.' },
    // CUPS
    { id: 'three-milk-cake-cup', cat: 'cups', name: 'Three Milk Cake Cup', price: 480, img: 'milkCakeCups', tags: ['Bestseller'], desc: 'Soaked, creamy three milk cake in a cup.' },
    { id: 'three-milk-cup', cat: 'cups', name: 'Three Milk Cup', price: 490, img: 'milkCakeCups', desc: 'Silky three milk dessert, ready to spoon.' },
    { id: 'lotus-milk-cake-cup', cat: 'cups', name: 'Lotus Milk Cake Cup', price: 480, img: 'milkCakeCups', desc: 'Milk cake with caramel-biscuit Lotus flavour.' },
    { id: 'caramel-crunch-cup', cat: 'cups', name: 'Caramel Crunch Milk Cake Cup', price: 480, img: 'milkCakeCups', desc: 'Milk cake with caramel and a crunchy finish.' },
    { id: 'sundae-three-milk', cat: 'cups', name: 'Sundae Three Milk Cup', price: 420, img: 'sundaeCups', desc: 'Layered sundae with three milk goodness.' },
    { id: 'sundae-nutella', cat: 'cups', name: 'Sundae Nutella Cup', price: 420, img: 'sundaeCups', desc: 'Layered sundae with rich Nutella.' },
    { id: 'sundae-lotus', cat: 'cups', name: 'Sundae Lotus Cup', price: 420, img: 'sundaeCups', desc: 'Layered sundae with Lotus biscuit flavour.' },
    // CAKES
    { id: 'caramel-cake', cat: 'cakes', name: 'Caramel Cake', sizes: { '1 lb': 960, '2 lb': 1920 }, img: 'caramelCake', desc: 'Soft sponge layered with smooth caramel cream.' },
    { id: 'kitkat-cake', cat: 'cakes', name: 'KitKat Cake', sizes: { '1 lb': 960, '2 lb': 1920 }, img: 'kitkatCake', desc: 'Chocolate cake loaded with KitKat crunch.' },
    { id: 'fudge-cake', cat: 'cakes', name: 'Fudge Cake', perLb: 960, lbs: [1, 2, 3], img: 'cakeCounter', desc: 'Dense, fudgy chocolate cake.' },
    { id: 'pineapple-cake', cat: 'cakes', name: 'Pineapple Cake', sizes: { '1 lb': 900 }, img: 'cakeCounter', desc: 'Light sponge with fruity pineapple cream.' },
    { id: 'black-forest-cake', cat: 'cakes', name: 'Black Forest Cake', sizes: { '2 lb': 1800 }, img: 'blackForestCake', desc: 'Chocolate sponge, fresh cream and cherries.' },
    { id: 'honey-cake', cat: 'cakes', name: 'Honey Cake', sizes: { '2 lb': 2640 }, img: 'honeyCake', desc: 'Golden layers with sweet honey cream.' },
    { id: 'coffee-walnut-cake', cat: 'cakes', name: 'Coffee Walnut Cake', sizes: { '2 lb': 2040 }, img: 'cakeCounter', desc: 'Coffee sponge with crunchy walnuts.' },
    { id: 'red-velvet-cake', cat: 'cakes', name: 'Red Velvet Cake', sizes: { '2 lb': 2520 }, img: 'redVelvetCake', desc: 'Velvety red layers with creamy frosting.' },
    { id: 'rich-cake', cat: 'cakes', name: 'Rich Cake', sizes: { '2 lb': 2640 }, img: 'cakeCounter', desc: 'An indulgent, richly layered celebration cake.' },
    { id: 'nutella-cake', cat: 'cakes', name: 'Nutella Cake', sizes: { '2 lb': 2640 }, img: 'nutellaCake', desc: 'Chocolate cake layered with Nutella.' },
    { id: 'ferrero-cake', cat: 'cakes', name: 'Ferrero Cake', sizes: { '2 lb': 2880 }, img: 'ferreroCake', desc: 'Hazelnut-chocolate cake inspired by Ferrero.' },
    { id: 'kitkat-special-cake', cat: 'cakes', name: 'KitKat Special Cake', price: 2880, img: 'kitkatCake', desc: 'Our special KitKat-loaded chocolate cake.' },
    { id: 'special-vanilla-cake', cat: 'cakes', name: 'Special Vanilla Cake', price: 2400, img: 'cakeCounter', desc: 'Fluffy vanilla sponge with fresh cream.' },
    { id: 'malt-cake', cat: 'cakes', name: 'Malt Cake', price: 2160, img: 'malteserCake', desc: 'Chocolate cake with a malty twist.' },
    { id: 'three-milk-cake', cat: 'cakes', name: '3 Milk Cake', price: 2460, unit: 'standard', img: 'threeMilkCake', tags: ['Bestseller'], desc: 'Our famous milk-soaked, melt-in-the-mouth cake.' },
    { id: 'lotus-three-milk-cake', cat: 'cakes', name: 'Lotus Three Milk Cake', price: 2700, unit: 'standard', img: 'lotusCake', tags: ['Signature'], desc: 'Three milk cake crowned with Lotus Biscoff.' },
    { id: 'lotus-cake', cat: 'cakes', name: 'LOTUS Cake', price: 3120, unit: 'standard', img: 'lotusCake', tags: ['Signature'], desc: 'Caramel-biscuit Lotus layers, top to bottom.' },
    { id: 'malteser-cake', cat: 'cakes', name: 'Malteser Cake', price: 2400, unit: 'standard', img: 'malteserCake', desc: 'Chocolate cake topped with crunchy Maltesers.' },
    { id: 'pina-colada-cake', cat: 'cakes', name: 'Pina Colada Cake', price: 1440, unit: 'standard', img: 'cakeCounter', desc: 'Tropical pineapple and coconut flavours.' },
    { id: 'bento-cake', cat: 'cakes', name: 'Bento Cake', price: 1200, unit: 'mini', img: 'bentoCake', tags: ['Trending'], desc: 'A cute mini cake, perfect for one or two.' },
    { id: 'bento-lotus-cake', cat: 'cakes', name: 'Bento Lotus Cake', price: 1200, unit: 'mini', img: 'bentoCake', tags: ['Trending'], desc: 'Mini bento cake with Lotus flavour.' },
    { id: 'lotus-slice-cheese', cat: 'cakes', name: 'Lotus Slice Cheese', price: 420, unit: 'slice', img: 'lotusCake', desc: 'A creamy Lotus cheesecake slice.' },
    // DRY CAKES
    { id: 'pastry-dry-cake', cat: 'dry-cakes', name: 'Pastry Dry Cake', price: 120, unit: 'piece', img: 'cakeRusk', desc: 'A soft dry cake piece, great with chai.' },
    { id: 'fruit-piece', cat: 'dry-cakes', name: 'Fruit Piece', price: 290, unit: 'piece', img: 'cakeRusk', desc: 'Fruity dry cake piece, studded and soft.' },
    { id: 'dry-almond-cake', cat: 'dry-cakes', name: 'Dry Almond Cake', sizes: { '1 lb': 900, '2 lb': 1800 }, img: 'cakeRusk', desc: 'Buttery dry cake with almonds.' },
    { id: 'dry-honey-cake', cat: 'dry-cakes', name: 'Dry Honey Cake', sizes: { '2 lb': 2040 }, img: 'cakeRusk', desc: 'Honey-sweet dry cake for tea time.' },
    { id: 'dry-cake', cat: 'dry-cakes', name: 'Dry Cake', sizes: { '1 lb': 1020, '2 lb': 2040 }, img: 'cakeRusk', desc: 'Classic tea-time dry cake.' },
    // PASTRIES
    { id: 'death-chocolate-pastry', cat: 'pastries', name: 'Death Chocolate Pastry', price: 260, unit: 'piece', img: 'pastries', desc: 'Layer upon layer of intense chocolate.' },
    { id: 'chocolate-fudge-pastry', cat: 'pastries', name: 'Chocolate Fudge Pastry', price: 260, unit: 'piece', img: 'pastries', desc: 'Soft chocolate sponge with fudgy cream.' },
    { id: 'chocolate-chip-pastry', cat: 'pastries', name: 'Chocolate Chip Pastry', price: 260, unit: 'piece', img: 'pastries', desc: 'Creamy pastry dotted with chocolate chips.' },
    { id: 'chocolate-crumble-pastry', cat: 'pastries', name: 'Chocolate Crumble Pastry', price: 260, unit: 'piece', img: 'pastries', desc: 'Chocolate pastry with a crumbly topping.' },
    { id: 'caramel-pastry', cat: 'pastries', name: 'Caramel Pastry', price: 260, unit: 'piece', img: 'pastries', tags: ['Customer Favourite'], desc: 'Soft sponge with silky caramel cream.' },
    { id: 'belgian-chocolate-pastry', cat: 'pastries', name: 'Belgian Chocolate Pastry', price: 290, unit: 'piece', img: 'pastries', desc: 'Rich Belgian-style chocolate pastry.' },
    { id: 'mocha-java-pastry', cat: 'pastries', name: 'Mocha Java Pastry', price: 290, unit: 'piece', img: 'pastries', desc: 'Coffee and chocolate in every bite.' },
    { id: 'nutella-pastry', cat: 'pastries', name: 'Nutella Pastry', price: 290, unit: 'piece', img: 'pastries', desc: 'Soft pastry with creamy Nutella.' },
    { id: 'pineapple-banello-pastry', cat: 'pastries', name: 'Pineapple Banello Pastry', price: 220, unit: 'piece', img: 'pastries', desc: 'Light, fruity pineapple pastry.' },
    // BROWNIES
    { id: 'chocolate-fudge-brownie', cat: 'brownies', name: 'Chocolate Fudge Brownie', price: 260, unit: 'piece', img: 'brownies', desc: 'Gooey, fudgy chocolate brownie.' },
    { id: 'chocolate-walnut-brownie', cat: 'brownies', name: 'Chocolate Walnut Brownie', price: 260, unit: 'piece', img: 'brownies', desc: 'Chocolate brownie with crunchy walnuts.' },
    { id: 'kitkat-brownie', cat: 'brownies', name: 'KitKat Brownie', price: 260, unit: 'piece', img: 'brownies', desc: 'Fudgy brownie with KitKat crunch.' },
    // MUFFINS
    { id: 'dairy-milk-muffin', cat: 'muffins', name: 'Dairy Milk Muffin', price: 200, unit: 'piece', img: 'muffins', desc: 'Soft muffin with melty Dairy Milk.' },
    { id: 'lotus-muffin', cat: 'muffins', name: 'Lotus Muffin', price: 200, unit: 'piece', img: 'muffins', tags: ['Customer Favourite'], desc: 'Fluffy muffin with caramel-biscuit Lotus.' },
    { id: 'fudge-muffin', cat: 'muffins', name: 'Fudge Muffin', price: 200, unit: 'piece', img: 'muffins', desc: 'Chocolate muffin with a fudgy heart.' },
    { id: 'chocolate-chip-muffin', cat: 'muffins', name: 'Chocolate Chip Muffin', price: 200, unit: 'piece', img: 'muffins', desc: 'Classic muffin packed with chocolate chips.' },
    { id: 'honey-muffin', cat: 'muffins', name: 'Honey Muffin', price: 195, unit: 'piece', img: 'muffins', desc: 'Golden muffin with a touch of honey.' },
    { id: 'red-velvet-muffin', cat: 'muffins', name: 'Red Velvet Muffin', price: 195, unit: 'piece', img: 'muffins', desc: 'Soft red velvet in muffin form.' },
    // COOKIES
    { id: 'choco-chip-cookie', cat: 'cookies', name: 'Choco Chip Cookie', price: 240, unit: 'piece', img: 'cookies', desc: 'Chewy cookie with chocolate chips.' },
    { id: 'walnut-cookie', cat: 'cookies', name: 'Walnut Cookie', price: 240, unit: 'piece', img: 'cookies', desc: 'Buttery cookie with crunchy walnuts.' },
    { id: 'nutella-cookie', cat: 'cookies', name: 'Nutella Cookie', price: 240, unit: 'piece', img: 'cookies', desc: 'Soft cookie with a Nutella centre.' },
    { id: 'dairy-milk-cookie', cat: 'cookies', name: 'Dairy Milk Cookie', price: 240, unit: 'piece', img: 'cookies', desc: 'Cookie loaded with Dairy Milk chunks.' },
    // BISCUITS & TARTS
    { id: 'plain-mix-biscuits', cat: 'biscuits', name: 'Plain Mix Biscuits', perKg: 2160, img: 'biscuits', desc: 'An assortment of classic plain biscuits.' },
    { id: 'khatai-biscuits', cat: 'biscuits', name: 'Khatai Biscuits', perKg: 2160, img: 'biscuits', desc: 'Crumbly, buttery traditional khatai.' },
    { id: 'sugar-free-biscuits', cat: 'biscuits', name: 'Sugar Free Biscuits', perKg: 2160, img: 'biscuits', tags: ['Sugar Free'], desc: 'Crisp biscuits made sugar free.' },
    { id: 'special-biscuits', cat: 'biscuits', name: 'Special Biscuits', perKg: 2160, img: 'biscuits', desc: 'Our special assortment of tea-time biscuits.' },
    { id: 'coconut-biscuits', cat: 'biscuits', name: 'Coconut Biscuits', perKg: 2400, img: 'biscuits', desc: 'Golden biscuits with toasted coconut.' },
    { id: 'bakarkhani-biscuits', cat: 'biscuits', name: 'Bakarkhani Biscuits', perKg: 2400, img: 'biscuits', desc: 'Flaky, layered bakarkhani-style biscuits.' },
    { id: 'cookies-assorted', cat: 'biscuits', name: 'Cookies (assorted)', perKg: 2760, img: 'cookies', desc: 'A mix of our cookies, sold by weight.' },
    { id: 'cake-rusk', cat: 'biscuits', name: 'Cake Rusk', price: 1080, from: true, img: 'cakeRusk', tags: ['Customer Favourite'], desc: 'Crunchy, golden cake rusk – perfect for chai.' },
    { id: 'fruit-cake', cat: 'biscuits', name: 'Fruit Cake', price: 310, from: true, img: 'cakeRusk', desc: 'Soft fruit cake, packed with fruity bits.' },
    { id: 'cream-roll-biscuits', cat: 'biscuits', name: 'Cream Roll Biscuits', price: 170, unit: 'packet', img: 'biscuits', desc: 'Flaky rolls filled with sweet cream.' },
    { id: 'donuts-biscuits', cat: 'biscuits', name: 'Donuts Biscuits', price: 220, unit: 'packet', img: 'biscuits', desc: 'Fun donut-shaped biscuits.' },
    { id: 'lemon-tart', cat: 'biscuits', name: 'Lemon Tart', price: 100, unit: 'piece', img: 'tarts', tags: ['Customer Favourite'], desc: 'Zesty lemon filling in a crisp tart shell.' },
    { id: 'chocolate-tart', cat: 'biscuits', name: 'Chocolate Tart', price: 100, unit: 'piece', img: 'tarts', desc: 'Smooth chocolate in a crisp tart shell.' },
    // BREAD, RUSK & BUNS
    { id: 'white-bread', cat: 'bread', name: 'White Bread', sizes: { Small: 130, Large: 220 }, img: 'bread', desc: 'Soft, fresh white bread.' },
    { id: 'milky-bread', cat: 'bread', name: 'Milky Bread', sizes: { Small: 190, Large: 300 }, img: 'bread', desc: 'Soft, slightly sweet milk bread.' },
    { id: 'brown-bread', cat: 'bread', name: 'Brown Bread', sizes: { Small: 190, Large: 300 }, img: 'bread', desc: 'Wholesome, fresh brown bread.' },
    { id: 'multi-grain-bread', cat: 'bread', name: 'Multi Grain Bread', price: 360, unit: 'loaf', img: 'bread', desc: 'Hearty loaf full of grains.' },
    { id: 'half-cut-rusk', cat: 'bread', name: 'Half Cut Rusk', price: 420, unit: 'packet', img: 'cakeRusk', desc: 'Crunchy rusk, made for dunking.' },
    { id: 'burger-rusk', cat: 'bread', name: 'Burger Rusk', price: 320, unit: 'packet', img: 'cakeRusk', desc: 'Round, crunchy rusk for tea time.' },
    { id: 'slice-rusk', cat: 'bread', name: 'Slice Rusk', price: 320, unit: 'packet', img: 'cakeRusk', desc: 'Crisp, golden rusk slices.' },
    { id: 'candy-rusk', cat: 'bread', name: 'Candy Rusk', price: 320, unit: 'packet', img: 'cakeRusk', desc: 'Sweet, crunchy candy rusk.' },
    { id: 'goal-rusk', cat: 'bread', name: 'Goal (Round) Rusk', price: 320, unit: 'packet', img: 'cakeRusk', desc: 'Round rusk with a satisfying crunch.' },
    { id: 'brown-rusk', cat: 'bread', name: 'Brown Rusk', price: 170, unit: 'packet', img: 'cakeRusk', desc: 'Toasty brown rusk.' },
    { id: 'croissant-butter', cat: 'bread', name: 'Croissant Butter', price: 310, unit: 'piece', img: 'croissant', desc: 'Flaky, buttery croissant.' },
    { id: 'croissant-nutella', cat: 'bread', name: 'Croissant Nutella', price: 400, unit: '2 pieces', img: 'croissant', desc: 'Flaky croissants with Nutella.' },
    { id: 'burger-bun-round', cat: 'bread', name: 'Burger Bun Round', price: 200, unit: '4 pieces', img: 'bread', desc: 'Soft round buns for burgers.' },
    { id: 'burger-bun-long', cat: 'bread', name: 'Burger Bun Long', price: 180, unit: '3 pieces', img: 'bread', desc: 'Soft long buns for rolls and burgers.' },
    // SAVOURIES
    { id: 'chicken-samosa', cat: 'savouries', name: 'Chicken Samosa', price: 70, img: 'samosaPatties', desc: 'Crispy samosa with spiced chicken.' },
    { id: 'crispy-samosa', cat: 'savouries', name: 'Crispy Samosa', price: 100, img: 'samosaPatties', desc: 'Extra-crispy, golden samosa.' },
    { id: 'chicken-patties', cat: 'savouries', name: 'Chicken Patties', price: 170, img: 'samosaPatties', desc: 'Flaky puff pastry with chicken filling.' },
    { id: 'veggie-patties', cat: 'savouries', name: 'Veggie Patties', price: 120, img: 'samosaPatties', desc: 'Flaky puff pastry with vegetable filling.' },
    { id: 'chicken-spread-sandwich', cat: 'savouries', name: 'Chicken Spread Sandwich', sizes: { Single: 80, Double: 140 }, img: 'sandwiches', desc: 'Soft bread with creamy chicken spread.' },
    { id: 'club-sandwich-bakery', cat: 'savouries', name: 'Club Sandwich (bakery)', price: 300, img: 'sandwiches', desc: 'Layered bakery-style club sandwich.' },
    { id: 'panini-sandwich-bakery', cat: 'savouries', name: 'Panini Sandwich (bakery)', price: 260, img: 'sandwiches', desc: 'Pressed bakery panini.' },
    { id: 'grilled-burger', cat: 'savouries', name: 'Grilled Burger', price: 130, img: 'sandwiches', desc: 'A quick, tasty grilled burger.' },
    { id: 'bakery-pizza-mini', cat: 'savouries', name: 'Bakery Pizza Mini', price: 200, img: 'samosaPatties', desc: 'Mini bakery-style pizza.' },
    { id: 'bread-pizza', cat: 'savouries', name: 'Bread Pizza', price: 300, img: 'samosaPatties', desc: 'Pizza toppings on soft baked bread.' },
    { id: 'shawarma-roll', cat: 'savouries', name: 'Shawarma Roll', price: 190, img: 'samosaPatties', desc: 'Wrapped shawarma roll, ready to go.' },
    { id: 'chicken-roll', cat: 'savouries', name: 'Chicken Roll', price: 180, img: 'samosaPatties', desc: 'Soft roll with savoury chicken.' },
    { id: 'tikka-stick', cat: 'savouries', name: 'Tikka Stick', price: 280, img: 'samosaPatties', desc: 'Chicken tikka on a stick.' },
    { id: 'drum-stick', cat: 'savouries', name: 'Drum Stick', price: 220, img: 'samosaPatties', desc: 'Crispy chicken drumstick.' },
    { id: 'fried-sandwich-half', cat: 'savouries', name: 'Fried Sandwich Half', price: 160, img: 'sandwiches', desc: 'Golden fried sandwich, half portion.' },
    // SANDWICHES (café range)
    { id: 'chicken-fajita-sandwich', cat: 'sandwiches', name: 'Chicken Fajita Sandwich', price: 580, img: 'sandwiches', desc: 'Chicken fajita filling in toasted bread.' },
    { id: 'chicken-club-sandwich', cat: 'sandwiches', name: 'Chicken Club Sandwich', price: 580, img: 'sandwiches', desc: 'A hearty, layered chicken club.' },
    { id: 'chicken-tikka-sandwich', cat: 'sandwiches', name: 'Chicken Tikka Sandwich', price: 580, img: 'sandwiches', desc: 'Spicy chicken tikka sandwich.' },
    { id: 'chicken-bbq-sandwich', cat: 'sandwiches', name: 'Chicken BBQ Sandwich', price: 580, img: 'sandwiches', desc: 'Smoky BBQ chicken sandwich.' },
    { id: 'smoked-chicken-sandwich', cat: 'sandwiches', name: 'Smoked Chicken Sandwich', price: 580, img: 'sandwiches', desc: 'Smoked chicken in soft bread.' },
    { id: 'chicken-malai-sandwich', cat: 'sandwiches', name: 'Chicken Malai Sandwich', price: 580, img: 'sandwiches', desc: 'Creamy chicken malai sandwich.' },
    { id: 'build-your-own-sandwich', cat: 'sandwiches', name: 'Build Your Own Sandwich', price: 580, fillings: true, img: 'sandwiches', desc: 'Tell us your fillings – we\'ll make it your way.' },
    { id: 'chicken-panini-sandwich', cat: 'sandwiches', name: 'Chicken Panini Sandwich', price: 660, img: 'sandwiches', desc: 'Pressed panini with chicken filling.' },
    // COFFEE & TEA
    { id: 'cappuccino', cat: 'drinks', sub: 'Hot Coffee', name: 'Cappuccino', price: 749, img: 'coffee', desc: 'Espresso topped with velvety foam.' },
    { id: 'cafe-latte', cat: 'drinks', sub: 'Hot Coffee', name: 'Cafe Latte', price: 749, img: 'coffee', desc: 'Smooth espresso with steamed milk.' },
    { id: 'americano', cat: 'drinks', sub: 'Hot Coffee', name: 'Americano', price: 580, img: 'coffee', desc: 'Bold espresso with hot water.' },
    { id: 'simple-green-tea', cat: 'drinks', sub: 'Tea', name: 'Simple Green Tea', price: 96, img: 'chai', desc: 'Light, refreshing green tea.' },
    { id: 'flavoured-green-tea', cat: 'drinks', sub: 'Tea', name: 'Flavoured Green Tea', price: 120, img: 'chai', desc: 'Green tea with a fragrant twist.' },
    { id: 'cardamom-tea', cat: 'drinks', sub: 'Tea', name: 'Cardamom Tea', price: 240, img: 'chai', desc: 'Warm chai with aromatic cardamom.' },
    { id: 'doodh-patti', cat: 'drinks', sub: 'Tea', name: 'Doodh Patti', price: 260, img: 'chai', tags: ['Machine Chai favourite'], desc: 'Strong, milky doodh patti chai.' }
  ],

  home: {
    bestsellers: ['three-milk-cake', 'lotus-cake', 'caramel-pastry', 'lotus-muffin', 'mix-sweets-chandi', 'phool-pateesa', 'lemon-tart', 'cake-rusk'],
    mithai: ['mix-sweets', 'mix-sweets-chandi', 'burfi', 'akhroti-halwa', 'rass-gulla', 'panjeeri']
  },

  /* ---------- CUSTOM CAKE BUILDER ----------
     perLb: price × weight · listed: fixed price (lb: null when size is "standard"/"mini") */
  cakeBuilder: {
    sizes: [1, 2, 3, 4],
    standardCakeLb: 2,   // weight assumed for cakes listed as "standard" (used to estimate other sizes) – change if the real standard size differs
    occasions: ['Birthday', 'Anniversary', 'Wedding', 'Eid', 'Graduation', 'Other'],
    flavours: [
      { id: 'three-milk', name: 'Three Milk', listed: { label: 'standard', lb: null, price: 2460 }, img: 'threeMilkCake', c: ['#F3E2BF', '#FFF8EE', '#E9CF9C'] },
      { id: 'lotus-three-milk', name: 'Lotus Three Milk', listed: { label: 'standard', lb: null, price: 2700 }, img: 'lotusCake', c: ['#F0DBB4', '#FFF3DF', '#B9773A'] },
      { id: 'lotus', name: 'Lotus', listed: { label: 'standard', lb: null, price: 3120 }, img: 'lotusCake', c: ['#E7C493', '#FFF1DA', '#A8652B'] },
      { id: 'caramel', name: 'Caramel', perLb: 960, img: 'caramelCake', c: ['#E9C48E', '#FFF0D6', '#C8843A'] },
      { id: 'kitkat', name: 'KitKat', perLb: 960, img: 'kitkatCake', c: ['#6B3E26', '#F1DDBF', '#3B1F14'] },
      { id: 'fudge', name: 'Fudge', perLb: 960, img: 'cakeCounter', c: ['#5A321F', '#8B5A3C', '#2E170E'] },
      { id: 'black-forest', name: 'Black Forest', listed: { label: '2 lb', lb: 2, price: 1800 }, img: 'blackForestCake', c: ['#4A2618', '#FFFFFF', '#3B1F14'] },
      { id: 'red-velvet', name: 'Red Velvet', listed: { label: '2 lb', lb: 2, price: 2520 }, img: 'redVelvetCake', c: ['#A3213A', '#FFF6EC', '#FFF6EC'] },
      { id: 'nutella', name: 'Nutella', listed: { label: '2 lb', lb: 2, price: 2640 }, img: 'nutellaCake', c: ['#6E3F22', '#E7CFAE', '#4B2A18'] },
      { id: 'ferrero', name: 'Ferrero', listed: { label: '2 lb', lb: 2, price: 2880 }, img: 'ferreroCake', c: ['#5C341F', '#E6C79A', '#D4A437'] },
      { id: 'malteser', name: 'Malteser', listed: { label: 'standard', lb: null, price: 2400 }, img: 'malteserCake', c: ['#7A4A2B', '#EAD2B0', '#5A321F'] },
      { id: 'honey', name: 'Honey', listed: { label: '2 lb', lb: 2, price: 2640 }, img: 'honeyCake', c: ['#EBB861', '#FFF4DC', '#D49B2E'] },
      { id: 'coffee-walnut', name: 'Coffee Walnut', listed: { label: '2 lb', lb: 2, price: 2040 }, img: 'cakeCounter', c: ['#8A5A3B', '#E9D3B5', '#6B3E26'] },
      { id: 'pineapple', name: 'Pineapple', perLb: 900, img: 'cakeCounter', c: ['#F5E3A6', '#FFFFFF', '#F2C744'] },
      { id: 'special-vanilla', name: 'Special Vanilla', listed: { label: 'standard', lb: null, price: 2400 }, img: 'cakeCounter', c: ['#F7E9C8', '#FFFFFF', '#EBD3A2'] },
      { id: 'pina-colada', name: 'Pina Colada', listed: { label: 'standard', lb: null, price: 1440 }, img: 'cakeCounter', c: ['#F6E8B4', '#FFFFFF', '#E8D27A'] },
      { id: 'bento', name: 'Bento', miniOnly: true, listed: { label: 'mini', lb: null, price: 1200 }, img: 'bentoCake', c: ['#F3D9DF', '#FFF8EE', '#E86A8C'] },
      { id: 'bento-lotus', name: 'Bento Lotus', miniOnly: true, listed: { label: 'mini', lb: null, price: 1200 }, img: 'bentoCake', c: ['#E7C493', '#FFF8EE', '#A8652B'] }
    ]
  }
};

/* =============================================================================
   PART 2 – ENGINE
   ============================================================================= */
(function () {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const S = CONFIG.settings;
  const RM = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const FINE = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  const MOBILE = () => window.innerWidth < 768;
  const rs = n => 'Rs. ' + Math.round(n).toLocaleString('en-US');
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const pad = n => String(n).padStart(2, '0');
  const store = {
    get(k, d) { try { const v = localStorage.getItem(k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } },
    set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* storage full or blocked */ } }
  };
  const ss = {
    get(k) { try { return sessionStorage.getItem(k); } catch (e) { return null; } },
    set(k, v) { try { sessionStorage.setItem(k, v); } catch (e) { /* ignore */ } }
  };

  /* ---------- early classes (before paint) ---------- */
  const html = document.documentElement;
  html.classList.add('js');
  if (RM) html.classList.add('reduced');
  if (!FINE) html.classList.add('touch');
  if (!RM && ss.get('mf_trans') === '1') html.classList.add('mf-arriving');
  const SHOW_LOADER = !RM && !ss.get('mf_loaded');
  if (SHOW_LOADER) { html.classList.add('mf-loader'); setTimeout(() => html.classList.remove('mf-loader'), 3000); }

  /* ---------- time (Asia/Karachi) ---------- */
  function nowPK() {
    const p = new Intl.DateTimeFormat('en-GB', { timeZone: S.timeZone, year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' }).formatToParts(new Date());
    const g = t => +(p.find(x => x.type === t) || { value: 0 }).value;
    return { y: g('year'), m: g('month'), d: g('day'), h: g('hour') % 24, min: g('minute') };
  }
  const todayStr = () => { const n = nowPK(); return `${n.y}-${pad(n.m)}-${pad(n.d)}`; };
  const nowMin = () => { const n = nowPK(); return n.h * 60 + n.min; };
  const toMin = hm => { const [h, m] = hm.split(':').map(Number); return h * 60 + m; };
  const fmtTime = min => { const h = Math.floor(min / 60) % 24, m = min % 60; return `${h % 12 || 12}:${pad(m)} ${h >= 12 ? 'PM' : 'AM'}`; };
  function addDays(ds, n) { const [y, m, d] = ds.split('-').map(Number); const t = new Date(Date.UTC(y, m - 1, d + n)); return `${t.getUTCFullYear()}-${pad(t.getUTCMonth() + 1)}-${pad(t.getUTCDate())}`; }
  function fmtDate(ds) { const [y, m, d] = ds.split('-').map(Number); return new Date(Date.UTC(y, m - 1, d)).toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' }); }
  function earliestFrom(leadMin) { let t = nowMin() + leadMin, date = todayStr(); while (t >= 1440) { t -= 1440; date = addDays(date, 1); } return { date, min: t }; }

  /* ---------- branches ---------- */
  const branchById = id => CONFIG.branches.find(b => b.id === id);
  let branchId = store.get('mf_branch', null);
  if (!branchById(branchId)) branchId = S.defaultBranch;
  const getBranch = () => branchById(branchId);
  function branchStatus(b) {
    if (!b.openingHours) return { state: 'unknown', text: 'Call to confirm hours' };
    const o = toMin(b.openingHours.open), c = toMin(b.openingHours.close), n = nowMin();
    if (n >= o && n < c) return { state: 'open', text: 'Open now', until: fmtTime(c) };
    return { state: 'closed', text: 'Closed', opensAt: fmtTime(o) };
  }
  const hoursText = b => b.openingHours ? `Daily ${fmtTime(toMin(b.openingHours.open))} – ${fmtTime(toMin(b.openingHours.close))}` : 'Please call to confirm';
  function statusBadge(b) {
    const s = branchStatus(b);
    if (s.state === 'open') return `<span class="status open"><i class="dot"></i>Open now<span class="st-x"> · until ${s.until}</span></span>`;
    if (s.state === 'closed') return `<span class="status closed"><span class="sleepy" aria-hidden="true">🧁<b>z</b></span>Closed<span class="st-x"> · opens ${s.opensAt}</span></span>`;
    return `<span class="status unknown">☎️ Call to confirm hours</span>`;
  }
  const mapsSearch = q => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(q)}`;
  const directions = b => `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(b.geo ? `${b.geo.lat},${b.geo.lng}` : b.mapQuery)}`;
  const mapEmbed = b => `https://maps.google.com/maps?q=${encodeURIComponent(b.geo ? `${b.geo.lat},${b.geo.lng}` : b.mapQuery)}&z=15&output=embed`;
  const waLink = (num, text) => `https://wa.me/${num}${text ? '?text=' + encodeURIComponent(text) : ''}`;
  const ratingUrl = (b, r) => r.site === 'Google' ? mapsSearch(b.mapQuery) : CONFIG.social.foodpanda;

  /* ---------- images ---------- */
  const PLACEHOLDER = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#FFF3E0"/><stop offset="1" stop-color="#F3DDB8"/></linearGradient></defs><rect width="400" height="300" fill="url(#g)"/><g transform="translate(160 95)"><path d="M10 50h60l-8 50H18z" fill="#C8843A"/><path d="M4 52c0-28 16-46 36-46s36 18 36 46z" fill="#6B3E26"/><circle cx="40" cy="4" r="7" fill="#E86A8C"/></g><text x="200" y="250" text-anchor="middle" font-family="Georgia,serif" font-size="20" fill="#6B3E26">Muffinns</text></svg>');
  function imgSrc(key) { const e = CONFIG.images[key]; if (!e) return { src: PLACEHOLDER, fb: '' }; return { src: e[0], fb: e[1] ? (CONFIG.fallbacks[e[1]] || '') : '' }; }
  function imgHTML(key, alt, cls = '', eager = false) {
    const { src, fb } = imgSrc(key);
    return `<img src="${src}" data-fb="${fb}" alt="${esc(alt)}" class="${cls}" ${eager ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async" onload="this.classList.add('loaded')" onerror="MF.imgErr(this)">`;
  }
  function imgErr(img) {
    if (img.dataset.logo) { img.replaceWith(textLogoEl()); return; }
    const st = +(img.dataset.stage || 0);
    if (st === 0 && img.dataset.fb) { img.dataset.stage = 1; img.src = img.dataset.fb; }
    else { img.onerror = null; img.dataset.stage = 2; img.src = PLACEHOLDER; }
  }
  function hydrateImages(root = document) {
    $$('img[data-img]', root).forEach(img => {
      if (img.dataset.done) return; img.dataset.done = 1;
      const key = img.dataset.img, { src, fb } = imgSrc(key);
      if (key === 'logo') img.dataset.logo = 1;
      img.dataset.fb = fb;
      img.onload = () => img.classList.add('loaded');
      img.onerror = () => imgErr(img);
      if (!img.hasAttribute('loading') && !img.dataset.eager) img.loading = 'lazy';
      img.decoding = 'async';
      img.src = src;
    });
  }
  const CAKE_ICON = `<svg class="tl-icon" viewBox="0 0 48 48" aria-hidden="true"><ellipse cx="24" cy="42" rx="20" ry="3.5" fill="#D4A437"/><rect x="8" y="22" width="32" height="19" rx="4" fill="#6B3E26"/><path d="M8 26c3 4 5 4 8 0s5 4 8 0 5 4 8 0 5 4 8 0v-3H8z" fill="#3B1F14"/><path d="M7 23c0-3 2-5 4.3-5s4.2 2 4.2 5c0-3 2-5 4.3-5s4.2 2 4.2 5c0-3 2-5 4.3-5s4.2 2 4.2 5c0-3 2-5 4.3-5S41 20 41 23z" fill="#FFF8EE"/><circle cx="24" cy="13" r="4" fill="#E86A8C"/><path d="M24 9c1-3 3-4 5-4" stroke="#9CB86E" stroke-width="1.6" fill="none"/></svg>`;
  function textLogoEl() { const s = document.createElement('span'); s.className = 'text-logo'; s.innerHTML = textLogo(); return s; }
  const textLogo = () => `${CAKE_ICON}<span class="tl-words"><span class="tl-name">Muffinns</span><span class="tl-sub">SWEETS &amp; BAKERS</span></span>`;

  /* ---------- menu & pricing ---------- */
  const itemById = id => CONFIG.menu.find(i => i.id === id);
  const round10 = n => Math.round(n / 10) * 10;
  function effItem(item, bid = branchId) {
    const o = (CONFIG.priceOverrides[bid] || {})[item.id];
    if (!o) return item;
    const m = Object.assign({}, item, o);
    if (o.sizes) m.sizes = Object.assign({}, item.sizes, o.sizes);
    return m;
  }
  function itemOptions(item, bid = branchId) {
    const it = effItem(item, bid);
    if (it.perKg) return S.weights.map(w => ({ label: w.label, price: round10(it.perKg * w.kg) }));
    if (it.perLb) return it.lbs.map(n => ({ label: `${n} lb`, price: it.perLb * n }));
    if (it.sizes) return Object.entries(it.sizes).map(([label, price]) => ({ label, price }));
    return [{ label: '', price: it.price }];
  }
  const defaultOpt = item => item.perKg ? 2 : 0;
  const minPrice = item => Math.min(...itemOptions(item).map(o => o.price));
  function unitLabel(item) {
    const it = effItem(item);
    if (it.perKg) return `${rs(it.perKg)} / kg`;
    if (it.perLb) return `${rs(it.perLb)} / lb`;
    return '';
  }
  const tagClass = t => /Bestseller|Celebration|Trending/.test(t) ? 'pink' : /Sugar Free|Seasonal/.test(t) ? 'green' : /Premium|Signature/.test(t) ? 'gold' : 'caramel';
  const isChoc = i => /chocolate|choco|fudge|nutella|kitkat|brownie|dairy milk|ferrero|malteser|mocha|black forest|belgian|malt/i.test(i.name);
  const isLotus = i => /lotus/i.test(i.name);
  const popScore = i => (i.tags || []).reduce((s, t) => s + (/Bestseller/.test(t) ? 3 : /Signature|Customer Favourite|Premium/.test(t) ? 2 : /Trending|favourite/.test(t) ? 1 : 0), 0);

  /* ---------- cart ---------- */
  let cart = store.get('mf_cart', []);
  const cartCount = () => cart.reduce((s, l) => s + l.qty, 0);
  const cartTotal = () => cart.reduce((s, l) => s + l.price * l.qty, 0);
  function saveCart() { store.set('mf_cart', cart); renderCart(); }
  function addLine(line) {
    const key = [line.id, line.opt, line.choice || '', line.fillings || '', line.note || ''].join('|');
    const ex = !line.custom && cart.find(l => l.key === key);
    if (ex) ex.qty += line.qty; else cart.push(Object.assign({ key: line.custom ? 'cake-' + Date.now() : key }, line));
    saveCart();
  }
  function addItem(id, optIndex, qty = 1, extra = {}) {
    const item = itemById(id); if (!item) return;
    const opts = itemOptions(item), o = opts[optIndex] || opts[0];
    addLine({ id, name: item.choice && extra.choice ? extra.choice : item.name, opt: o.label, price: o.price, qty, img: item.img, from: !!item.from, choice: extra.choice || '', fillings: extra.fillings || '', note: extra.note || '' });
  }
  function repriceCart() {
    let changed = false;
    cart.forEach(l => {
      if (l.custom) return;
      const item = itemById(l.id); if (!item) return;
      const o = itemOptions(item).find(x => x.label === l.opt);
      if (o && o.price !== l.price) { l.price = o.price; changed = true; }
    });
    return changed;
  }
  function lineLabel(l) {
    const item = itemById(l.id);
    let s;
    if (l.custom) s = `${l.name} (${l.opt})`;
    else if (item && item.perKg) s = `${l.opt} ${l.name}`;
    else if (l.opt) s = `${l.name} (${l.opt})`;
    else s = l.name + (item && item.unit && !/^(piece|per piece)$/.test(item.unit) ? ` (${item.unit})` : '');
    if (l.choice && l.name !== l.choice) s += ` – ${l.choice}`;
    return (l.qty > 1 ? `${l.qty} x ` : '') + s;
  }

  /* ---------- order numbers ---------- */
  function orderNo() { const n = nowPK(); return `MF-${pad(n.d)}${pad(n.m)}${String(n.y).slice(2)}-${String(Math.floor(Math.random() * 10000)).padStart(4, '0')}`; }

  /* =========================================================================
     LAYOUT (header, footer, drawer, overlays)
     ========================================================================= */
  const PAGES = [['index.html', 'Home', 'home'], ['about.html', 'About Us', 'about'], ['menu.html', 'Menu', 'menu'], ['cakes.html', 'Custom Cakes', 'cakes'], ['branches.html', 'Branches', 'branches'], ['contact.html', 'Contact', 'contact']];
  const ICONS = {
    fb: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M13.5 22v-8h2.7l.4-3.2h-3.1V8.8c0-.9.3-1.5 1.6-1.5h1.7V4.4c-.3 0-1.3-.1-2.5-.1-2.4 0-4.1 1.5-4.1 4.2v2.3H7.5V14h2.7v8z"/></svg>',
    ig: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 7.3a4.7 4.7 0 1 0 0 9.4 4.7 4.7 0 0 0 0-9.4zm0 7.7a3 3 0 1 1 0-6 3 3 0 0 1 0 6zm6-7.9a1.1 1.1 0 1 1-2.2 0 1.1 1.1 0 0 1 2.2 0zM21.9 8c-.1-1.6-.4-3-1.6-4.2S17.6 2.2 16 2.1C14.3 2 9.7 2 8 2.1 6.4 2.2 5 2.5 3.8 3.7S2.2 6.4 2.1 8C2 9.7 2 14.3 2.1 16c.1 1.6.4 3 1.6 4.2s2.6 1.5 4.2 1.6c1.7.1 6.3.1 8 0 1.6-.1 3-.4 4.2-1.6s1.5-2.6 1.6-4.2c.1-1.7.1-6.3 0-8zm-2.1 9.8a3.2 3.2 0 0 1-1.8 1.8c-1.3.5-4.3.4-5.6.4s-4.4.1-5.6-.4a3.2 3.2 0 0 1-1.8-1.8c-.5-1.3-.4-4.3-.4-5.6s-.1-4.4.4-5.6a3.2 3.2 0 0 1 1.8-1.8c1.3-.5 4.3-.4 5.6-.4s4.4-.1 5.6.4a3.2 3.2 0 0 1 1.8 1.8c.5 1.3.4 4.3.4 5.6s.1 4.4-.4 5.6z"/></svg>',
    wa: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M17.5 14.4c-.3-.1-1.8-.9-2-1s-.5-.1-.7.1-.8 1-.9 1.2-.3.2-.6.1a8 8 0 0 1-2.4-1.5 9 9 0 0 1-1.6-2c-.2-.3 0-.5.1-.6l.4-.5.3-.5v-.5l-.9-2.2c-.2-.6-.5-.5-.7-.5h-.6a1.2 1.2 0 0 0-.8.4 3.5 3.5 0 0 0-1.1 2.6 6 6 0 0 0 1.3 3.2 13.8 13.8 0 0 0 5.3 4.7c2.6 1 2.6.7 3.1.6a2.6 2.6 0 0 0 1.7-1.2 2.1 2.1 0 0 0 .2-1.2c-.1-.1-.3-.2-.6-.3zM12 21.8a9.8 9.8 0 0 1-5-1.4l-.4-.2-3.7 1 1-3.6-.2-.4A9.8 9.8 0 1 1 12 21.8zM12 0a12 12 0 0 0-10.3 18L0 24l6.2-1.6A12 12 0 1 0 12 0z"/></svg>',
    phone: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.2 11.4 11.4 0 0 0 3.6.6 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.2.2 2.4.6 3.6a1 1 0 0 1-.3 1z"/></svg>',
    mail: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M20 4H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2zm0 4-8 5-8-5V6l8 5 8-5z"/></svg>',
    pin: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 2a7 7 0 0 0-7 7c0 5.3 7 13 7 13s7-7.7 7-13a7 7 0 0 0-7-7zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5z"/></svg>'
  };
  const socialLinks = (cls = '') => `<div class="socials ${cls}">
      <a href="${CONFIG.social.facebook}" target="_blank" rel="noopener" aria-label="Facebook">${ICONS.fb}</a>
      <a href="${CONFIG.social.instagram}" target="_blank" rel="noopener" aria-label="Instagram">${ICONS.ig}</a>
      <a href="#" data-b="wa-link" target="_blank" rel="noopener" aria-label="WhatsApp">${ICONS.wa}</a></div>`;
  const CART_BOX = `<svg class="cakebox" viewBox="0 0 40 40" aria-hidden="true"><g class="box-lid"><path d="M5 13h30v5H5z" fill="#C8843A"/><path d="M19 13h2v5h-2z" fill="#E86A8C"/><path d="M20 13c-3-5-8-5-7-1M20 13c3-5 8-5 7-1" stroke="#E86A8C" stroke-width="2" fill="none"/></g><path d="M7 18h26v17a2 2 0 0 1-2 2H9a2 2 0 0 1-2-2z" fill="#FFF8EE" stroke="#C8843A" stroke-width="2"/><path d="M19 18h2v19h-2z" fill="#E86A8C"/></svg>`;

  function buildLayout() {
    const page = document.body.dataset.page;
    const links = PAGES.map(([href, label, id]) => `<a href="${href}" class="${id === page ? 'active' : ''}" ${id === page ? 'aria-current="page"' : ''}>${label}</a>`).join('');
    const hdr = $('#mf-header');
    if (hdr) hdr.outerHTML = `
    <a class="skip" href="#main">Skip to content</a>
    <div class="topbar"><div class="wrap topbar-in">
      <div class="tb-left">
        <button class="tb-branch" data-branch-open type="button">${ICONS.pin}<span data-b="name"></span></button>
        <span data-b="status"></span>
        <span class="tb-hours" data-b="hours"></span>
      </div>
      <div class="tb-right">
        <a class="tb-call" data-b="call">${ICONS.phone}<span>Call <span data-b="phone"></span></span></a>
        ${socialLinks('sm')}
      </div>
    </div></div>
    <div class="morning" hidden><span class="loaf" aria-hidden="true"><svg viewBox="0 0 40 30"><path class="steam s1" d="M13 9c-2-3 2-4 0-7"/><path class="steam s2" d="M20 9c-2-3 2-4 0-7"/><path class="steam s3" d="M27 9c-2-3 2-4 0-7"/><path d="M4 28V18c0-5 7-8 16-8s16 3 16 8v10z" fill="#C8843A"/><path d="M12 14l2 4M20 13l1 4M28 14l-1 4" stroke="#8a5523" stroke-width="2"/></svg></span>☀️ Fresh bread &amp; rusk – baked this morning!</div>
    <header class="nav" id="top"><div class="wrap nav-in">
      <a href="index.html" class="logo" aria-label="Muffinns Sweets & Bakers – Home"><img data-img="logo" data-eager="1" alt="Muffinns Sweets & Bakers logo" class="logo-img" width="150" height="56"></a>
      <nav class="nav-links" aria-label="Main navigation">${links}</nav>
      <div class="nav-actions">
        <button class="branch-pill" data-branch-open type="button" aria-label="Change branch">📍 <span data-b="name"></span> ▾</button>
        <div class="recent-wrap">
          <button class="icon-btn" data-recent-toggle type="button" aria-label="My recent orders" aria-expanded="false">🧾</button>
          <div class="recent-drop" hidden></div>
        </div>
        <a href="menu.html" class="btn btn-caramel btn-sm btn-magnetic order-now">Order Now</a>
        <button class="cart-btn" data-cart-open type="button" aria-label="Open cart">${CART_BOX}<span class="cart-count">0</span></button>
        <button class="burger" type="button" aria-label="Open menu" aria-expanded="false"><span></span><span></span><span></span></button>
      </div>
    </div>
    <div class="mobile-menu" hidden>
      <nav aria-label="Mobile navigation">${links}</nav>
      <button class="btn btn-outline" data-branch-open type="button">📍 Branch: <span data-b="name"></span></button>
      <button class="btn btn-outline" data-recent-mobile type="button">🧾 My Recent Orders</button>
      <a href="menu.html" class="btn btn-caramel">Order Now</a>
    </div></header>`;

    const ftr = $('#mf-footer');
    const cats = CONFIG.categories.map(c => `<li><a href="menu.html#cat-${c.id}">${c.name}</a></li>`).join('');
    const brs = CONFIG.branches.map(b => `<li><strong>${esc(b.name)}</strong><br><a href="tel:${b.tel}">${b.phone}</a></li>`).join('');
    if (ftr) ftr.outerHTML = `
    <footer class="footer">
      <div class="drip drip-footer" aria-hidden="true"></div>
      <div class="wrap footer-grid">
        <div class="f-brand">
          <a href="index.html" class="logo logo-footer"><img data-img="logo" alt="Muffinns Sweets & Bakers logo" class="logo-img" width="150" height="56"></a>
          <p class="script">${CONFIG.brand.taglines[1]}</p>
          <p>${CONFIG.brand.taglines[0]}<br>${CONFIG.brand.taglines[2]}</p>
          <p class="small">${CONFIG.brand.subBrand}</p>
          ${socialLinks()}
        </div>
        <div><h4>Quick Links</h4><ul>${PAGES.map(([h, l]) => `<li><a href="${h}">${l}</a></li>`).join('')}</ul></div>
        <div><h4>Menu</h4><ul class="cols2">${cats}</ul></div>
        <div><h4>Our Branches</h4><ul class="f-branches">${brs}</ul>
          <p class="small">Also: ${CONFIG.brand.otherNumbers.map(n => `<a href="tel:+92${n.replace(/\D/g, '').slice(1)}">${n}</a>`).join(' • ')}</p>
          <p><a href="mailto:${CONFIG.brand.email}">${ICONS.mail} ${CONFIG.brand.email}</a></p>
        </div>
      </div>
      <div class="copy">${CONFIG.brand.copyright}</div>
    </footer>`;

    document.body.insertAdjacentHTML('beforeend', `
    <aside class="drawer" id="cart-drawer" aria-label="Your cart" aria-hidden="true">
      <div class="drawer-head"><h2>Your Cake Box 🎂</h2><button class="x" data-cart-close type="button" aria-label="Close cart">×</button></div>
      <p class="drawer-branch">Ordering from <strong data-b="name"></strong> · <button class="link" data-branch-open type="button">change</button></p>
      <div class="drawer-body" data-lenis-prevent></div>
      <div class="drawer-foot">
        <div class="sub-row"><span>Subtotal</span><strong class="cart-sub">Rs. 0</strong></div>
        <p class="tiny">Prices may vary slightly by branch. Your final price is confirmed on WhatsApp.</p>
        <button class="btn btn-caramel btn-block" data-checkout type="button">Checkout on WhatsApp</button>
        <div class="drawer-row"><button class="link" data-clear-cart type="button">Clear Cart</button><a class="link" href="${CONFIG.social.foodpanda}" target="_blank" rel="noopener">Prefer foodpanda? Order there</a></div>
      </div>
    </aside>
    <div class="scrim" data-cart-close></div>
    <div class="sticky-cart" hidden><button data-cart-open type="button">🛒 View Cart • <span class="sc-count">0 items</span> • <strong class="sc-total">Rs. 0</strong></button></div>
    <a class="wa-float" data-b="wa-link" target="_blank" rel="noopener" aria-label="Chat on WhatsApp">${ICONS.wa}<span class="ring r1"></span><span class="ring r2"></span><span class="wa-tip" hidden>Order on WhatsApp 👋</span></a>
    <button class="to-top" type="button" aria-label="Back to top"><svg viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="21" class="tt-track"/><circle cx="24" cy="24" r="21" class="tt-prog"/><g class="donut"><circle cx="24" cy="24" r="13" fill="#C8843A"/><circle cx="24" cy="24" r="12" fill="#E86A8C"/><circle cx="24" cy="24" r="4.5" fill="#FFF8EE"/><g stroke-width="2" stroke-linecap="round"><path d="M17 18l2 1" stroke="#FFF8EE"/><path d="M29 17l-1 2" stroke="#D4A437"/><path d="M31 27l-2 0" stroke="#9CB86E"/><path d="M18 30l1-2" stroke="#FFF8EE"/><path d="M24 33l1-1" stroke="#D4A437"/></g></g></svg></button>
    <div class="toast" role="status" aria-live="polite"></div>
    <div class="cursor" aria-hidden="true"><span class="c-dot"></span><span class="c-ring"><b>Add</b></span></div>
    <div class="page-drip" aria-hidden="true"></div>
    ${SHOW_LOADER ? `<div class="loader" aria-hidden="true"><svg viewBox="0 0 200 200" class="ld-cake">
        <ellipse cx="100" cy="168" rx="70" ry="9" fill="#D4A437" class="ld-plate"/>
        <rect x="45" y="110" width="110" height="55" rx="10" fill="#6B3E26" class="ld-sponge"/>
        <rect x="45" y="96" width="110" height="18" rx="9" fill="#FFF8EE" class="ld-cream"/>
        <path class="ld-drip" d="M45 104h110v8c-6 0-6 16-12 16s-6-16-12-16-6 22-12 22-6-22-12-22-6 12-12 12-6-12-12-12-6 18-12 18-6-18-12-18-6 10-12 10-6-10-14-10z" fill="#3B1F14"/>
        <circle cx="100" cy="84" r="11" fill="#E86A8C" class="ld-cherry"/></svg>
        <div class="ld-logo">${textLogo()}</div></div>` : ''}
    <div class="modal" id="mf-modal" hidden><div class="modal-card" role="dialog" aria-modal="true" data-lenis-prevent><button class="x modal-x" type="button" aria-label="Close">×</button><div class="modal-body"></div></div></div>
    <div class="lightbox" hidden><button class="x" type="button" aria-label="Close photo">×</button><img alt=""><p class="lb-cap"></p></div>`);
    hydrateImages();
  }

  function updateBranchUI() {
    const b = getBranch();
    $$('[data-b="name"]').forEach(e => e.textContent = b.name);
    $$('[data-b="phone"]').forEach(e => e.textContent = b.phone);
    $$('[data-b="hours"]').forEach(e => e.textContent = hoursText(b));
    $$('[data-b="status"]').forEach(e => e.innerHTML = statusBadge(b));
    $$('[data-b="call"]').forEach(e => e.href = `tel:${b.tel}`);
    $$('[data-b="wa-link"]').forEach(e => e.href = waLink(b.whatsapp, `Assalam o Alaikum Muffinns ${b.name}! I'd like to place an order.`));
    $$('[data-b="address"]').forEach(e => e.textContent = b.address);
    $$('[data-b="directions"]').forEach(e => e.href = directions(b));
    $$('iframe[data-b="map"]').forEach(f => { const u = mapEmbed(b); if (f.dataset.src !== u) { f.dataset.src = u; f.src = u; } });
    const h = nowPK().h, mb = $('.morning');
    if (mb) mb.hidden = !(h >= S.morningBadge.from && h < S.morningBadge.to);
    branchListeners.forEach(fn => fn());
  }
  const branchListeners = [];

  function setBranch(id, quiet) {
    if (!branchById(id)) return;
    const prev = branchId;
    branchId = id; store.set('mf_branch', id); store.set('mf_branch_asked', true);
    const changed = repriceCart();
    saveCart();
    updateBranchUI();
    if (!quiet && prev !== id) toast(cart.some(l => !l.custom) ? `Prices updated for ${getBranch().name}` : `📍 ${getBranch().name} selected`);
    else if (!quiet && changed) toast(`Prices updated for ${getBranch().name}`);
  }

  /* ---------- toast ---------- */
  let toastT;
  function toast(msg) { const t = $('.toast'); if (!t) return; t.textContent = msg; t.classList.add('show'); clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove('show'), 2800); }

  /* ---------- modal ---------- */
  let modalClose = null;
  function openModal(inner, cls = '', onClose) {
    const m = $('#mf-modal'); const card = $('.modal-card', m);
    card.className = 'modal-card ' + cls;
    $('.modal-body', m).innerHTML = inner;
    m.hidden = false; requestAnimationFrame(() => m.classList.add('open'));
    document.body.classList.add('locked'); lenisStop(true);
    modalClose = onClose || null;
    hydrateImages(m);
    setTimeout(() => { const f = $('input:not([type=hidden]):not([type=radio]):not([type=checkbox]),select,button:not(.modal-x)', card); if (f && FINE) f.focus({ preventScroll: true }); }, 60);
    return $('.modal-body', m);
  }
  function closeModal() {
    const m = $('#mf-modal'); if (!m || m.hidden) return;
    m.classList.remove('open');
    setTimeout(() => { m.hidden = true; }, 220);
    if (!$('#cart-drawer.open')) { document.body.classList.remove('locked'); lenisStop(false); }
    const fn = modalClose; modalClose = null; if (fn) fn();
  }

  /* ---------- branch picker ---------- */
  function openBranchPicker(after) {
    const cards = CONFIG.branches.map(b => `
      <button type="button" class="bp-card ${b.id === branchId ? 'sel' : ''}" data-pick="${b.id}">
        <span class="bp-top"><strong>${esc(b.name)}</strong>${b.badge ? `<span class="tag gold">${b.badge}</span>` : ''}</span>
        <span class="bp-area">${esc(b.area)} · ${esc(b.city)}</span>
        <span class="bp-meta">${statusBadge(b)}</span>
        <span class="bp-hours">🕖 ${hoursText(b)} · ☎️ ${b.phone}</span>
      </button>`).join('');
    const body = openModal(`<div class="bp-head"><span class="bp-pin">📍</span><h2>Choose your nearest Muffinns branch</h2><p>Your branch sets the WhatsApp number, prices and opening hours for your order.</p></div><div class="bp-grid">${cards}</div>`, 'wide', () => store.set('mf_branch_asked', true));
    $$('[data-pick]', body).forEach(btn => btn.addEventListener('click', () => {
      $$('.bp-card', body).forEach(c => c.classList.remove('sel')); btn.classList.add('sel');
      setBranch(btn.dataset.pick);
      setTimeout(() => { closeModal(); if (typeof after === 'function') after(); }, 280);
    }));
  }

  /* ---------- product cards ---------- */
  function tagsHTML(item) { return (item.tags || []).map(t => `<span class="tag ${tagClass(t)}">${esc(t)}</span>`).join(''); }
  function cardHTML(item, i = 0) {
    const opts = itemOptions(item), sel = defaultOpt(item), o = opts[sel] || opts[0];
    const kind = item.cat === 'muffins' ? 'muffin' : item.cat === 'drinks' ? 'steamy' : (item.cat === 'cakes' || item.cat === 'pastries' || item.cat === 'brownies' || item.cat === 'cups') ? 'cakey' : '';
    return `<article class="card product-card ${item.cat === 'mithai' ? 'mithai-card' : ''} ${item.chandi ? 'chandi' : ''} ${kind}" data-id="${item.id}" data-sel="${sel}" data-reveal style="--d:${i % 8}">
      <div class="card-img img-wrap" data-open role="button" tabindex="0" aria-label="Options for ${esc(item.name)}">${imgHTML(item.img, item.name + ' – Muffinns Sweets & Bakers')}<span class="card-drip" aria-hidden="true"></span><div class="tags">${tagsHTML(item)}</div>${kind === 'steamy' ? '<span class="steam-wrap" aria-hidden="true"><i></i><i></i><i></i></span>' : ''}</div>
      <div class="card-body">
        <h3 data-open>${esc(item.name)}</h3>
        <p class="desc">${esc(item.desc || '')}</p>
        ${opts.length > 1 ? `<div class="chips" role="group" aria-label="Choose size">${opts.map((x, k) => `<button type="button" class="chip ${k === sel ? 'on' : ''}" data-opt="${k}" aria-pressed="${k === sel}">${x.label}</button>`).join('')}</div>` : ''}
        <div class="card-foot">
          <div class="price"><span class="roll"><span class="price-val">${rs(o.price)}</span></span><small>${item.from ? 'from · ' : ''}${item.unit && opts.length === 1 ? esc(item.unit) : unitLabel(item)}</small></div>
          <button type="button" class="btn btn-add" data-add><span class="ba-txt">Add to Cart</span><span class="ba-donut" aria-hidden="true"></span></button>
        </div>
        ${item.from ? '<p class="from-note">Final price confirmed on WhatsApp</p>' : ''}
      </div></article>`;
  }
  function rollPrice(el, val) {
    if (!el) return;
    if (RM) { el.textContent = val; return; }
    el.classList.remove('rolling'); void el.offsetWidth; el.textContent = val; el.classList.add('rolling');
  }

  /* ---------- item option popup ---------- */
  function openItemModal(id, sel) {
    const item = itemById(id); if (!item) return;
    const opts = itemOptions(item); let s = sel == null ? defaultOpt(item) : +sel; let qty = 1;
    const body = openModal(`
      <div class="im">
        <div class="im-img img-wrap">${imgHTML(item.img, item.name)}</div>
        <div class="im-info">
          <div class="tags static">${tagsHTML(item)}</div>
          <h2>${esc(item.name)}</h2><p class="desc">${esc(item.desc || '')}</p>
          ${opts.length > 1 ? `<p class="lbl">${item.perKg ? 'Weight' : item.perLb || /lb/.test(opts[0].label) ? 'Cake size' : 'Size'}</p><div class="chips">${opts.map((o, k) => `<button type="button" class="chip ${k === s ? 'on' : ''}" data-mopt="${k}">${o.label} · ${rs(o.price)}</button>`).join('')}</div>` : ''}
          ${item.choice ? `<p class="lbl">Choose one</p><div class="chips">${item.choice.map((c, k) => `<label class="chip radio"><input type="radio" name="im-choice" value="${esc(c)}" ${k === 1 ? 'checked' : ''}> ${esc(c)}</label>`).join('')}</div>` : ''}
          ${item.fillings ? `<div class="field"><textarea id="im-fill" placeholder=" " rows="2" maxlength="200" required></textarea><label for="im-fill">Tell us your fillings</label><small class="err-msg"></small></div>` : ''}
          <div class="field"><input id="im-note" placeholder=" " maxlength="120"><label for="im-note">Note (optional)</label></div>
          <div class="im-foot">
            <div class="qty"><button type="button" data-q="-1" aria-label="Less">−</button><span class="q">1</span><button type="button" data-q="1" aria-label="More">+</button></div>
            <button type="button" class="btn btn-caramel" data-im-add>Add · <span class="roll"><span class="im-total">${rs(opts[s].price)}</span></span></button>
          </div>
          ${item.from ? '<p class="from-note">Final price confirmed on WhatsApp</p>' : ''}
          <p class="tiny">Prices for <strong>${esc(getBranch().name)}</strong>. Final price confirmed on WhatsApp.</p>
        </div>
      </div>`, 'wide');
    const upd = () => rollPrice($('.im-total', body), rs(opts[s].price * qty));
    $$('[data-mopt]', body).forEach(b => b.addEventListener('click', () => { s = +b.dataset.mopt; $$('[data-mopt]', body).forEach(x => x.classList.toggle('on', x === b)); upd(); pop($('.im-img img', body)); }));
    $$('[data-q]', body).forEach(b => b.addEventListener('click', () => { qty = Math.max(1, Math.min(50, qty + +b.dataset.q)); $('.q', body).textContent = qty; upd(); }));
    $('[data-im-add]', body).addEventListener('click', e => {
      const extra = { note: $('#im-note', body).value.trim() };
      if (item.choice) extra.choice = ($('input[name=im-choice]:checked', body) || {}).value || item.choice[0];
      if (item.fillings) { const f = $('#im-fill', body); if (!f.value.trim()) { fieldError(f, 'Please tell us your fillings'); return; } extra.fillings = f.value.trim(); }
      addItem(item.id, s, qty, extra);
      flyToCart($('.im-img img', body));
      burst(e);
      closeModal(); toast(`✓ Added ${qty > 1 ? qty + ' x ' : ''}${item.name}`);
    });
  }
  function pop(el) { if (!el || RM || !el.animate) return; el.animate([{ transform: 'scale(1)' }, { transform: 'scale(1.06)' }, { transform: 'scale(1)' }], { duration: 380, easing: 'ease-out' }); }

  /* ---------- cart drawer ---------- */
  function renderCart() {
    const n = cartCount(), t = cartTotal();
    $$('.cart-count').forEach(e => { if (e.textContent !== String(n)) { e.textContent = n; e.classList.remove('bump'); void e.offsetWidth; e.classList.add('bump'); } });
    const sc = $('.sticky-cart');
    if (sc) { sc.hidden = n === 0; $('.sc-count', sc).textContent = `${n} item${n === 1 ? '' : 's'}`; $('.sc-total', sc).textContent = rs(t); document.body.classList.toggle('has-sticky', n > 0); }
    const body = $('#cart-drawer .drawer-body'); if (!body) return;
    $('#cart-drawer .cart-sub').textContent = rs(t);
    $('#cart-drawer [data-checkout]').disabled = n === 0;
    if (!cart.length) { body.innerHTML = `<div class="empty"><div class="empty-ico">🧁</div><p>Your cake box is empty.</p><a href="menu.html" class="btn btn-caramel btn-sm">Browse the menu</a></div>`; return; }
    body.innerHTML = cart.map((l, i) => `
      <div class="cart-line" data-key="${esc(l.key)}" style="--i:${i}">
        <div class="cl-img img-wrap">${l.custom ? '<span class="cl-cake">🎂</span>' : imgHTML(l.img, l.name)}</div>
        <div class="cl-info">
          <strong>${esc(l.name)}</strong>
          <small>${[l.opt, l.choice].filter(Boolean).map(esc).join(' · ')}${l.from ? ' · final price on WhatsApp' : ''}</small>
          ${l.fillings ? `<small>Fillings: ${esc(l.fillings)}</small>` : ''}${l.note ? `<small class="cl-note">${esc(l.note)}</small>` : ''}
          <div class="cl-row"><div class="qty sm"><button type="button" data-cq="-1" aria-label="Less">−</button><span>${l.qty}</span><button type="button" data-cq="1" aria-label="More">+</button></div><span class="cl-price">${rs(l.price * l.qty)}</span></div>
        </div>
        <button type="button" class="x sm" data-remove aria-label="Remove ${esc(l.name)}">×</button>
      </div>`).join('');
    hydrateImages(body);
  }
  function openCart() {
    const d = $('#cart-drawer'); d.classList.add('open'); d.setAttribute('aria-hidden', 'false');
    $('.scrim').classList.add('show'); document.body.classList.add('locked'); lenisStop(true);
    $$('.cart-line', d).forEach(el => { el.classList.remove('stack'); void el.offsetWidth; el.classList.add('stack'); });
  }
  function closeCart() {
    const d = $('#cart-drawer'); if (!d) return; d.classList.remove('open'); d.setAttribute('aria-hidden', 'true');
    $('.scrim').classList.remove('show');
    if ($('#mf-modal').hidden) { document.body.classList.remove('locked'); lenisStop(false); }
  }

  /* ---------- forms ---------- */
  const PK_PHONE = /^(?:\+92|0092|92|0)?3\d{9}$/;
  const cleanPhone = v => v.replace(/[\s\-()]/g, '');
  function field(id, label, type = 'text', attrs = '') {
    if (type === 'textarea') return `<div class="field"><textarea id="${id}" name="${id}" placeholder=" " rows="3" ${attrs}></textarea><label for="${id}">${label}</label><span class="tick" aria-hidden="true">✓</span><small class="err-msg"></small></div>`;
    return `<div class="field"><input id="${id}" name="${id}" type="${type}" placeholder=" " ${attrs}><label for="${id}">${label}</label><span class="tick" aria-hidden="true">✓</span><small class="err-msg"></small></div>`;
  }
  function selectField(id, label, options, attrs = '') {
    return `<div class="field select"><select id="${id}" name="${id}" ${attrs}>${options}</select><label for="${id}">${label}</label><small class="err-msg"></small></div>`;
  }
  const branchOptions = () => CONFIG.branches.map(b => `<option value="${b.id}" ${b.id === branchId ? 'selected' : ''}>${esc(b.name)}</option>`).join('');
  function fieldError(el, msg) {
    const f = el.closest('.field') || el.parentElement; f.classList.add('err'); f.classList.remove('ok');
    const m = $('.err-msg', f); if (m) m.textContent = msg;
    if (!RM) { f.classList.remove('shake'); void f.offsetWidth; f.classList.add('shake'); }
    return false;
  }
  function fieldOk(el) { const f = el.closest('.field') || el.parentElement; f.classList.remove('err'); if (el.value.trim()) f.classList.add('ok'); const m = $('.err-msg', f); if (m) m.textContent = ''; return true; }
  function validate(el, rule) {
    const v = el.value.trim();
    if (rule === 'name') return v.length >= 2 ? fieldOk(el) : fieldError(el, 'Please enter your name');
    if (rule === 'phone') return PK_PHONE.test(cleanPhone(v)) ? fieldOk(el) : fieldError(el, 'Enter a Pakistani mobile number, e.g. 0300-1234567');
    if (rule === 'req') return v ? fieldOk(el) : fieldError(el, 'This field is required');
    if (rule === 'opt') { if (v) fieldOk(el); return true; }
    return true;
  }
  function liveValidate(form, rules) {
    Object.entries(rules).forEach(([id, rule]) => { const el = $('#' + id, form); if (el) { el.addEventListener('blur', () => { if (el.value.trim() || el.closest('.field').classList.contains('err')) validate(el, rule); }); el.addEventListener('input', () => { if (el.closest('.field').classList.contains('err')) validate(el, rule); }); } });
  }

  /* ---------- time-slot helpers ---------- */
  function slotsFor(b, ds, earliest) {
    const win = b.openingHours || S.unknownHoursWindow;
    const o = toMin(win.open), c = toMin(win.close), step = S.slotMinutes;
    if (ds < earliest.date) return [];
    let start = o;
    if (ds === earliest.date) start = Math.max(o, Math.ceil(earliest.min / step) * step);
    const out = []; for (let t = start; t < c; t += step) out.push(t);
    return out;
  }
  function firstDateWithSlots(b, earliest, days) { let d = earliest.date; for (let i = 0; i <= days; i++) { if (slotsFor(b, d, earliest).length) return d; d = addDays(d, 1); } return earliest.date; }
  function fillTimeSelect(sel, b, ds, earliest, allowAsap) {
    const slots = slotsFor(b, ds, earliest);
    const asap = allowAsap && ds === todayStr() && branchStatus(b).state === 'open';
    sel.innerHTML = (asap ? '<option value="ASAP">ASAP (as soon as possible)</option>' : '') +
      (slots.length ? slots.map(t => `<option value="${fmtTime(t)}">${fmtTime(t)}</option>`).join('') : (asap ? '' : '<option value="">No times left – pick another date</option>'));
  }

  /* ---------- checkout ---------- */
  function openCheckout() {
    if (!cart.length) { toast('Your cart is empty'); return; }
    closeCart();
    const b = getBranch(), st = branchStatus(b);
    const earliest = earliestFrom(S.orderLeadMinutes);
    const firstDate = firstDateWithSlots(b, earliest, S.orderDaysAhead);
    const body = openModal(`
      <div class="co">
        <h2>Checkout</h2>
        <p class="co-branch">Ordering from <strong>${esc(b.name)}</strong> (${b.phone}) · <button type="button" class="link" data-co-branch>change</button></p>
        ${st.state === 'closed' ? `<div class="notice closed">😴 We're closed now – opens at ${st.opensAt}. You can schedule your order within opening hours below.</div>` : ''}
        ${st.state === 'unknown' ? `<div class="notice">☎️ This branch's hours aren't listed – we'll confirm your time on WhatsApp, or call ${b.phone}.</div>` : ''}
        <form id="co-form" novalidate>
          <div class="grid2">${field('co-name', 'Your name', 'text', 'autocomplete="name" required')}${field('co-phone', 'Phone (e.g. 0300-1234567)', 'tel', 'autocomplete="tel" inputmode="tel" required')}</div>
          <p class="lbl">Order type</p>
          <div class="seg"><label><input type="radio" name="co-type" value="Pickup from branch" checked><span>🛍️ Pickup from branch</span></label><label><input type="radio" name="co-type" value="Home Delivery"><span>🛵 Home Delivery</span></label></div>
          <div class="co-delivery" hidden><div class="grid2">${field('co-addr', 'Delivery address', 'text', 'autocomplete="street-address"')}${field('co-land', 'Nearest landmark')}</div></div>
          <div class="grid2">
            <div class="field select"><input id="co-date" type="date" min="${earliest.date}" max="${addDays(todayStr(), S.orderDaysAhead)}" value="${firstDate}" required><label for="co-date">Date</label><small class="err-msg"></small></div>
            ${selectField('co-time', 'Time', '')}
          </div>
          <p class="lbl">Payment</p>
          <div class="seg"><label><input type="radio" name="co-pay" value="Pay at Counter" checked><span>💵 Pay at Counter</span></label><label><input type="radio" name="co-pay" value="Cash on Delivery"><span>🏠 Cash on Delivery</span></label></div>
          ${field('co-notes', 'Notes (optional)', 'textarea', 'maxlength="300"')}
          <div class="co-sum"><span>${cartCount()} item${cartCount() === 1 ? '' : 's'}</span><strong>${rs(cartTotal())}</strong></div>
          <button type="submit" class="btn btn-whatsapp btn-block">${ICONS.wa} Send Order on WhatsApp</button>
          <p class="tiny center">Delivery charges (if any) are confirmed on WhatsApp. <a href="${CONFIG.social.foodpanda}" target="_blank" rel="noopener">Prefer foodpanda? Order there</a></p>
        </form>
      </div>`, 'wide');
    const form = $('#co-form', body), dateEl = $('#co-date', form), timeEl = $('#co-time', form);
    const saved = store.get('mf_customer', {});
    if (saved.name) $('#co-name', form).value = saved.name;
    if (saved.phone) $('#co-phone', form).value = saved.phone;
    fillTimeSelect(timeEl, b, dateEl.value, earliest, true);
    dateEl.addEventListener('change', () => { if (dateEl.value < earliest.date) dateEl.value = earliest.date; fillTimeSelect(timeEl, b, dateEl.value, earliest, true); });
    $$('input[name=co-type]', form).forEach(r => r.addEventListener('change', () => {
      const del = $('input[name=co-type]:checked', form).value === 'Home Delivery';
      $('.co-delivery', form).hidden = !del;
      $(`input[name=co-pay][value="${del ? 'Cash on Delivery' : 'Pay at Counter'}"]`, form).checked = true;
    }));
    $('[data-co-branch]', body).addEventListener('click', () => openBranchPicker(openCheckout));
    liveValidate(form, { 'co-name': 'name', 'co-phone': 'phone', 'co-addr': 'req', 'co-land': 'req' });
    form.addEventListener('submit', e => {
      e.preventDefault();
      const type = $('input[name=co-type]:checked', form).value, del = type === 'Home Delivery';
      let ok = validate($('#co-name', form), 'name') & validate($('#co-phone', form), 'phone');
      if (del) ok = ok & validate($('#co-addr', form), 'req') & validate($('#co-land', form), 'req');
      if (!timeEl.value) ok = fieldError(timeEl, 'Please choose a time') && false;
      if (!ok) { const f = $('.field.err', form); if (f) f.scrollIntoView({ block: 'center', behavior: RM ? 'auto' : 'smooth' }); return; }
      const no = orderNo();
      const name = $('#co-name', form).value.trim(), phone = $('#co-phone', form).value.trim();
      store.set('mf_customer', { name, phone });
      const when = timeEl.value === 'ASAP' ? 'ASAP (today)' : `${fmtDate(dateEl.value)}, ${timeEl.value}`;
      const lines = [
        `🧁 NEW ORDER #${no} – Muffinns ${b.name}`, '',
        `Name: ${name}`, `Phone: ${phone}`, `Order Type: ${type}`,
        ...(del ? [`Address: ${$('#co-addr', form).value.trim()}`, `Landmark: ${$('#co-land', form).value.trim()}`] : []),
        `Date & Time: ${when}`, `Payment: ${$('input[name=co-pay]:checked', form).value}`, '', 'Items:',
        ...cart.map(l => `• ${lineLabel(l)} – ${rs(l.price * l.qty)}${l.from ? ' (final price confirmed on WhatsApp)' : ''}` + (l.fillings ? `\n   ↳ Fillings: ${l.fillings}` : '') + (l.note ? `\n   ↳ Note: ${l.note}` : '')),
        '', `Subtotal: ${rs(cartTotal())}`, `TOTAL: ${rs(cartTotal())}${del ? ' + delivery charges' : ''}`,
        ...($('#co-notes', form).value.trim() ? ['', `Notes: ${$('#co-notes', form).value.trim()}`] : []),
        '', 'Please confirm my order and delivery charges. Thank you!'
      ];
      const msg = lines.join('\n'), url = waLink(b.whatsapp, msg);
      window.open(url, '_blank', 'noopener');
      const orders = store.get('mf_orders', []);
      orders.unshift({ no, at: Date.now(), branch: b.name, branchId: b.id, total: cartTotal(), items: JSON.parse(JSON.stringify(cart)) });
      store.set('mf_orders', orders.slice(0, S.recentOrdersMax));
      renderRecent();
      showOrderSuccess(no, b, url, 'order');
    });
  }
  function showOrderSuccess(no, b, url, kind) {
    const isCake = kind === 'cake';
    const body = openModal(`
      <div class="success">
        ${isCake ? `<div class="success-cake">${cakeSVG({ flavour: CONFIG.cakeBuilder.flavours[0], lbs: 2, candles: 5, lit: true })}<span class="happy">Happy</span></div>` : `<svg class="check" viewBox="0 0 80 80" aria-hidden="true"><circle cx="40" cy="40" r="36"/><path d="M24 41l11 11 22-24"/></svg>`}
        <h2>${isCake ? 'Cake booking sent! 🎂' : 'Order sent! 🧁'}</h2>
        <p>Your ${isCake ? 'booking' : 'order'} number</p>
        <p class="order-no" data-final="${no}">${no}</p>
        <p class="small">WhatsApp has opened with your ${isCake ? 'booking' : 'order'} for <strong>${esc(b.name)}</strong>. Press <strong>Send</strong> in WhatsApp and our team will confirm${isCake ? ' your cake' : ' the price and delivery charges'}.</p>
        <div class="btn-row">
          <a class="btn btn-whatsapp" href="${url}" target="_blank" rel="noopener">${ICONS.wa} Open WhatsApp again</a>
          <a class="btn btn-outline" href="tel:${b.tel}">📞 Didn't go through? Call ${b.phone}</a>
        </div>
        ${!isCake && cart.length ? `<div class="btn-row"><button type="button" class="btn btn-caramel" data-success-clear>Clear cart</button><button type="button" class="link" data-success-close>Keep items in cart</button></div>` : `<button type="button" class="link" data-success-close>Close</button>`}
      </div>`, 'success-card');
    const clr = $('[data-success-clear]', body); if (clr) clr.addEventListener('click', () => { cart = []; saveCart(); closeModal(); toast('Cart cleared'); });
    const cl = $('[data-success-close]', body); if (cl) cl.addEventListener('click', closeModal);
    scrambleIn($('.order-no', body));
    confetti();
  }
  function scrambleIn(el) {
    if (!el || RM) return;
    const final = el.dataset.final, chars = '0123456789'; let f = 0;
    const iv = setInterval(() => {
      f++; el.textContent = final.split('').map((c, i) => (/\d/.test(c) && i > f / 1.5 + 2) ? chars[Math.floor(Math.random() * 10)] : c).join('');
      if (f > final.length * 1.6 + 4) { clearInterval(iv); el.textContent = final; }
    }, 40);
  }

  /* ---------- recent orders ---------- */
  function recentHTML() {
    const orders = store.get('mf_orders', []);
    if (!orders.length) return '<p class="empty-sm">No recent orders yet.</p>';
    return `<h4>My Recent Orders</h4>` + orders.map((o, i) => `
      <div class="ro"><div><strong>#${esc(o.no)}</strong><small>${new Date(o.at).toLocaleDateString('en-GB', { day: 'numeric', month: 'short' })} · ${esc(o.branch)} · ${rs(o.total)}</small><small>${o.items.length} item${o.items.length === 1 ? '' : 's'}</small></div><button type="button" class="btn btn-sm btn-outline" data-reorder="${i}">Reorder</button></div>`).join('');
  }
  function renderRecent() { const d = $('.recent-drop'); if (d) d.innerHTML = recentHTML(); }
  function reorder(i) {
    const o = store.get('mf_orders', [])[i]; if (!o) return;
    o.items.forEach(l => {
      if (l.custom) { addLine(Object.assign({}, l)); return; }
      const item = itemById(l.id); if (!item) return;
      const op = itemOptions(item).find(x => x.label === l.opt) || itemOptions(item)[0];
      addLine(Object.assign({}, l, { price: op.price, opt: op.label }));
    });
    $('.recent-drop').hidden = true; closeModal(); openCart();
    toast(`Added to cart · prices for ${getBranch().name}`);
  }

  /* =========================================================================
     CAKE SVG (builder, banner, success)
     ========================================================================= */
  function cakeSVG({ flavour, lbs = 2, message = '', candles = 0, lit = false }) {
    const [sponge, cream, drip] = flavour.c;
    const layers = Math.max(1, Math.min(4, lbs)), LH = 30, gap = 7, baseY = 262;
    const h = layers * LH + (layers - 1) * gap, top = baseY - h;
    let g = '';
    for (let i = 0; i < layers; i++) {
      const y = baseY - (i + 1) * LH - i * gap;
      g += `<rect x="50" y="${y}" width="200" height="${LH}" rx="6" fill="${sponge}"/>`;
      if (i < layers - 1) g += `<rect x="50" y="${y - gap}" width="200" height="${gap}" fill="${cream}"/>`;
    }
    let drips = `M50 ${top}h200v10`;
    for (let x = 250; x > 50; x -= 20) { const d = 8 + ((x * 7) % 19); drips += `c0 0 -2 ${d} -5 ${d}s-5 -${d} -5 -${d}c-3 0 -4 4 -5 4s-3 -4 -5 -4`; }
    drips += 'z';
    const n = Math.min(+candles || 0, 9);
    let cnd = '';
    for (let i = 0; i < n; i++) {
      const x = 150 + (i - (n - 1) / 2) * 20;
      cnd += `<g class="candle" style="--ci:${i}"><rect x="${x - 3}" y="${top - 36}" width="6" height="28" rx="2" fill="${i % 2 ? '#E86A8C' : '#9CB86E'}"/><path d="M${x - 3} ${top - 28}l6 -4M${x - 3} ${top - 19}l6 -4" stroke="#fff" stroke-width="1.5"/><ellipse class="flame ${lit ? 'lit' : ''}" cx="${x}" cy="${top - 42}" rx="4" ry="7" fill="#FFC94A"/></g>`;
    }
    const fs = message.length > 20 ? 15 : message.length > 12 ? 19 : 23;
    return `<svg class="cake-svg" viewBox="0 0 300 300" role="img" aria-label="${esc(flavour.name)} cake preview">
      <ellipse cx="150" cy="${baseY + 10}" rx="128" ry="13" fill="#E9DCC6"/><ellipse cx="150" cy="${baseY + 6}" rx="118" ry="9" fill="#D4A437" opacity=".55"/>
      <g class="cake-body">${g}
      <path d="${drips}" fill="${drip}"/>
      <ellipse cx="150" cy="${top}" rx="100" ry="16" fill="${cream}"/>
      ${flavour.id === 'black-forest' ? `<circle cx="110" cy="${top - 4}" r="6" fill="#B3122E"/><circle cx="190" cy="${top - 4}" r="6" fill="#B3122E"/>` : ''}
      ${[70, 100, 130, 160, 190, 220].map(x => `<circle cx="${x}" cy="${top + 3}" r="5" fill="${cream}" stroke="${drip}" stroke-opacity=".25"/>`).join('')}
      <text class="cake-msg" x="150" y="${top + 6}" text-anchor="middle" font-size="${fs}" fill="${flavour.id === 'red-velvet' ? '#A3213A' : (drip === '#FFF6EC' || drip === '#FFFFFF' ? '#6B3E26' : drip)}">${esc(message)}</text>
      ${cnd}</g></svg>`;
  }

  /* =========================================================================
     ANIMATIONS
     ========================================================================= */
  function flyToCart(img) {
    const target = $('.cart-btn'); if (!target) return;
    target.classList.remove('open'); void target.offsetWidth; target.classList.add('open'); setTimeout(() => target.classList.remove('open'), 900);
    if (RM || !img || !img.animate) return;
    const a = img.getBoundingClientRect(), t = target.getBoundingClientRect();
    if (!a.width) return;
    const tgt = (getComputedStyle(target).display === 'none' || !t.width) ? ($('.sticky-cart:not([hidden])') || target).getBoundingClientRect() : t;
    const f = document.createElement('img'); f.src = img.currentSrc || img.src; f.className = 'flyer'; f.alt = '';
    const sz = 64; Object.assign(f.style, { left: a.left + a.width / 2 - sz / 2 + 'px', top: a.top + a.height / 2 - sz / 2 + 'px', width: sz + 'px', height: sz + 'px' });
    document.body.appendChild(f);
    const dx = tgt.left + tgt.width / 2 - (a.left + a.width / 2), dy = tgt.top + tgt.height / 2 - (a.top + a.height / 2);
    f.animate([
      { transform: 'translate(0,0) scale(1)', opacity: 1 },
      { transform: `translate(${dx * 0.5}px, ${dy * 0.5 - 120}px) scale(.7)`, opacity: 1, offset: 0.5 },
      { transform: `translate(${dx}px, ${dy}px) scale(.2)`, opacity: 0.4 }
    ], { duration: 750, easing: 'cubic-bezier(.4,.1,.3,1)' }).onfinish = () => f.remove();
  }
  const SPR = ['#E86A8C', '#D4A437', '#9CB86E', '#C8843A', '#FFF8EE', '#6B3E26'];
  function burst(e) {
    if (RM || !e || !document.body.animate || e.clientX == null || (e.clientX === 0 && e.clientY === 0)) return;
    for (let i = 0; i < 9; i++) {
      const s = document.createElement('i'); s.className = 'spr-burst';
      s.style.cssText = `left:${e.clientX}px;top:${e.clientY}px;background:${SPR[i % SPR.length]}`;
      document.body.appendChild(s);
      const ang = (Math.PI * 2 * i) / 9, d = 26 + Math.random() * 22;
      s.animate([{ transform: `translate(-50%,-50%) rotate(${ang}rad) translateX(0)`, opacity: 1 }, { transform: `translate(-50%,-50%) rotate(${ang}rad) translateX(${d}px)`, opacity: 0 }], { duration: 520, easing: 'cubic-bezier(.2,.7,.3,1)' }).onfinish = () => s.remove();
    }
  }
  function confetti() {
    if (RM || !document.body.animate) return;
    const n = MOBILE() ? 28 : 55, W = window.innerWidth, H = window.innerHeight;
    for (let i = 0; i < n; i++) {
      const s = document.createElement('i'); const cup = i % 7 === 0;
      s.className = cup ? 'conf-cup' : 'conf';
      if (cup) s.textContent = '🧁'; else s.style.background = SPR[i % SPR.length];
      s.style.left = Math.random() * W + 'px'; s.style.top = '-30px';
      document.body.appendChild(s);
      s.animate([{ transform: `translateY(0) rotate(0)`, opacity: 1 }, { transform: `translate(${(Math.random() - 0.5) * 200}px, ${H + 60}px) rotate(${Math.random() * 720}deg)`, opacity: 0.9 }], { duration: 1600 + Math.random() * 1400, delay: Math.random() * 300, easing: 'cubic-bezier(.25,.6,.4,1)' }).onfinish = () => s.remove();
    }
  }
  function sprinkles(container) {
    if (RM || !container) return;
    const n = MOBILE() ? 10 : 25; let h = '';
    for (let i = 0; i < n; i++) h += `<i style="left:${Math.random() * 100}%;background:${SPR[i % 5]};--r:${Math.floor(Math.random() * 180)}deg;animation-duration:${6 + Math.random() * 6}s;animation-delay:-${Math.random() * 10}s"></i>`;
    container.insertAdjacentHTML('beforeend', `<div class="sprinkles" aria-hidden="true">${h}</div>`);
  }
  function splitLetters(el) {
    if (!el || el.dataset.split) return; el.dataset.split = 1;
    const label = el.textContent; el.setAttribute('aria-label', label);
    let i = 0;
    el.innerHTML = label.split(' ').map(w => `<span class="word" aria-hidden="true">${w.split('').map(c => `<span class="ch" style="--i:${i++}">${esc(c)}</span>`).join('')}</span>`).join(' ');
  }
  function counters(root) {
    $$('[data-count]', root).forEach(el => {
      if (el.dataset.counted) return; el.dataset.counted = 1;
      const to = parseFloat(el.dataset.count), dec = +(el.dataset.dec || 0), pre = el.dataset.pre || '', suf = el.dataset.suf || '';
      const fmt = v => pre + (dec ? v.toFixed(dec) : Math.round(v).toLocaleString('en-US')) + suf;
      if (RM) { el.textContent = fmt(to); return; }
      const t0 = performance.now(), D = 1400;
      const step = t => { const p = Math.min(1, (t - t0) / D), e = 1 - Math.pow(1 - p, 3); el.textContent = fmt(to * e); if (p < 1) requestAnimationFrame(step); };
      requestAnimationFrame(step);
    });
  }
  function setupReveal() {
    const els = $$('[data-reveal], .drip, .piping, .h-pipe, .filigree, .counter-wrap, .stars, .pin-drop, .split-left, .split-right');
    if (RM || !('IntersectionObserver' in window)) { els.forEach(e => e.classList.add('in')); counters(document); return; }
    const io = new IntersectionObserver(entries => entries.forEach(en => {
      if (en.isIntersecting) { const t = en.target; t.classList.add('in'); counters(t); io.unobserve(t); if (t.matches('[data-reveal]')) setTimeout(() => { t.style.transitionDelay = '0s'; }, 1300); }
    }), { rootMargin: '0px 0px -8% 0px', threshold: 0.12 });
    els.forEach(e => { if (!e.classList.contains('in')) io.observe(e); });
    window.__mfIO = io;
  }
  function observeNew(root) {
    const els = $$('[data-reveal]:not(.in)', root);
    if (RM || !window.__mfIO) { els.forEach(e => e.classList.add('in')); return; }
    els.forEach(e => window.__mfIO.observe(e));
  }
  function heroSlider() {
    const slides = $$('.hero-slide'); if (slides.length < 2) return;
    let i = 0;
    setInterval(() => { slides[i].classList.remove('active'); i = (i + 1) % slides.length; slides[i].classList.add('active'); }, 5500);
  }
  function marquee() {
    const m = $('.marquee-track'); if (!m || RM) return;
    let last = window.scrollY, rate = 1;
    const anims = () => (m.getAnimations ? m.getAnimations() : []);
    window.addEventListener('scroll', () => { const v = Math.abs(window.scrollY - last); last = window.scrollY; rate = Math.min(4, 1 + v / 18); anims().forEach(a => a.playbackRate = rate); }, { passive: true });
    setInterval(() => { rate = Math.max(1, rate * 0.9); anims().forEach(a => a.playbackRate = rate); }, 120);
  }
  function desktopFX() {
    if (!FINE || RM) return;
    // custom cursor
    const cur = $('.cursor'), dot = $('.c-dot'), ring = $('.c-ring');
    document.body.classList.add('has-cursor');
    let rx = 0, ry = 0, mx = 0, my = 0;
    window.addEventListener('mousemove', e => { mx = e.clientX; my = e.clientY; dot.style.transform = `translate(${mx}px,${my}px)`; cur.classList.add('on'); }, { passive: true });
    const loop = () => { rx += (mx - rx) * 0.18; ry += (my - ry) * 0.18; ring.style.transform = `translate(${rx}px,${ry}px)`; requestAnimationFrame(loop); }; loop();
    document.addEventListener('mouseover', e => {
      const card = e.target.closest('.product-card'), btn = e.target.closest('a,button,select,input,textarea,label');
      cur.classList.toggle('grow', !!btn); cur.classList.toggle('add', !!card && !btn);
    });
    document.addEventListener('mouseleave', () => cur.classList.remove('on'));
    // tilt
    document.addEventListener('mousemove', e => {
      const c = e.target.closest('.product-card, .tile'); if (!c) return;
      const r = c.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
      c.style.setProperty('--ry', (x * 6).toFixed(2) + 'deg'); c.style.setProperty('--rx', (-y * 6).toFixed(2) + 'deg');
    }, { passive: true });
    document.addEventListener('mouseout', e => { const c = e.target.closest('.product-card, .tile'); if (c && !c.contains(e.relatedTarget)) { c.style.setProperty('--rx', '0deg'); c.style.setProperty('--ry', '0deg'); } });
    // magnetic
    $$('.btn-magnetic').forEach(b => {
      b.addEventListener('mousemove', e => { const r = b.getBoundingClientRect(); b.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * 0.25}px, ${(e.clientY - r.top - r.height / 2) * 0.35}px)`; });
      b.addEventListener('mouseleave', () => { b.style.transform = ''; });
    });
  }
  function backToTop() {
    const b = $('.to-top'), prog = $('.tt-prog', b), donut = $('.donut', b), C = 2 * Math.PI * 21;
    prog.style.strokeDasharray = C;
    const upd = () => {
      const max = document.documentElement.scrollHeight - innerHeight, p = max > 0 ? scrollY / max : 0;
      b.classList.toggle('show', scrollY > 500);
      prog.style.strokeDashoffset = C * (1 - p);
      donut.style.transform = `rotate(${p * 360}deg)`;
      $('.nav') && $('.nav').classList.toggle('scrolled', scrollY > 20);
    };
    window.addEventListener('scroll', upd, { passive: true }); upd();
    b.addEventListener('click', () => scrollToY(0));
  }
  let lenis = null;
  function lenisStop(stop) { if (lenis) stop ? lenis.stop() : lenis.start(); }
  function scrollToY(y) { if (lenis) lenis.scrollTo(y); else window.scrollTo({ top: y, behavior: RM ? 'auto' : 'smooth' }); }
  function scrollToEl(el, offset = 0) { if (!el) return; const y = el.getBoundingClientRect().top + scrollY - offset; scrollToY(y); }
  function libs() {
    if (RM || !FINE) return;
    try {
      if (window.Lenis) {
        lenis = new window.Lenis({ lerp: 0.12, smoothWheel: true });
        const raf = t => { lenis.raf(t); requestAnimationFrame(raf); }; requestAnimationFrame(raf);
      }
      if (window.gsap && window.ScrollTrigger) {
        gsap.registerPlugin(ScrollTrigger);
        if (lenis) lenis.on('scroll', ScrollTrigger.update);
        $$('[data-parallax]').forEach(el => gsap.to(el, { yPercent: +(el.dataset.parallax || 12), ease: 'none', scrollTrigger: { trigger: el.closest('section') || el, start: 'top top', end: 'bottom top', scrub: true } }));
        $$('.ph-zoom img').forEach(img => gsap.fromTo(img, { scale: 1.12 }, { scale: 1, ease: 'none', scrollTrigger: { trigger: img, start: 'top bottom', end: 'bottom top', scrub: true } }));
      }
    } catch (err) { /* libraries are optional */ }
  }
  function pageTransitions() {
    if (html.classList.contains('mf-arriving')) { ss.set('mf_trans', '0'); setTimeout(() => html.classList.remove('mf-arriving'), 700); }
    window.addEventListener('pageshow', e => { if (e.persisted) { $('.page-drip') && $('.page-drip').classList.remove('cover'); html.classList.remove('mf-arriving'); } });
    if (RM) return;
    document.addEventListener('click', e => {
      const a = e.target.closest('a[href]'); if (!a || e.defaultPrevented) return;
      const href = a.getAttribute('href');
      if (!href || a.target === '_blank' || e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0 || !/\.html(#.*)?$/.test(href) || /^https?:/.test(href)) return;
      const url = new URL(href, location.href);
      if (url.pathname === location.pathname) return;
      e.preventDefault();
      ss.set('mf_trans', '1');
      $('.page-drip').classList.add('cover');
      setTimeout(() => { location.href = href; }, 420);
    });
  }
  function loader() {
    if (!SHOW_LOADER) return;
    ss.set('mf_loaded', '1');
    setTimeout(() => { html.classList.remove('mf-loader'); const l = $('.loader'); if (l) { l.classList.add('done'); setTimeout(() => l.remove(), 500); } }, 1200);
  }
  function lightbox() {
    const lb = $('.lightbox'); if (!lb) return; const big = $('img', lb), cap = $('.lb-cap', lb);
    document.addEventListener('click', e => {
      const t = e.target.closest('[data-lightbox] img'); if (!t) return;
      big.src = t.currentSrc || t.src; big.alt = t.alt; cap.textContent = t.alt;
      lb.hidden = false; lb.classList.add('open'); document.body.classList.add('locked'); lenisStop(true);
      if (!RM && big.animate) {
        const r = t.getBoundingClientRect();
        requestAnimationFrame(() => { const b = big.getBoundingClientRect(); if (!b.width) return; big.animate([{ transform: `translate(${r.left - b.left}px, ${r.top - b.top}px) scale(${r.width / b.width}, ${r.height / b.height})`, transformOrigin: '0 0' }, { transform: 'none', transformOrigin: '0 0' }], { duration: 420, easing: 'cubic-bezier(.2,.8,.2,1)' }); });
      }
    });
    const close = () => { lb.classList.remove('open'); lb.hidden = true; document.body.classList.remove('locked'); lenisStop(false); };
    lb.addEventListener('click', e => { if (e.target === lb || e.target.closest('.x')) close(); });
    document.addEventListener('keydown', e => { if (e.key === 'Escape' && !lb.hidden) close(); });
  }
  function waTooltip() {
    if (store.get('mf_wa_tip', false)) return;
    const tip = $('.wa-tip'); if (!tip) return;
    setTimeout(() => { tip.hidden = false; tip.classList.add('show'); store.set('mf_wa_tip', true); setTimeout(() => tip.classList.remove('show'), 4500); }, 4000);
  }

  /* =========================================================================
     GLOBAL EVENTS
     ========================================================================= */
  function globalEvents() {
    document.addEventListener('click', e => {
      const t = e.target;
      if (t.closest('.btn')) burst(e);
      if (t.closest('[data-branch-open]')) { e.preventDefault(); closeMobileMenu(); openBranchPicker(); return; }
      if (t.closest('[data-cart-open]')) { closeMobileMenu(); openCart(); return; }
      if (t.closest('[data-cart-close]')) { closeCart(); return; }
      if (t.closest('[data-checkout]')) { openCheckout(); return; }
      if (t.closest('[data-clear-cart]')) { if (cart.length && confirm('Remove all items from your cart?')) { cart = []; saveCart(); toast('Cart cleared'); } return; }
      if (t.closest('.modal-x') || t.id === 'mf-modal') { closeModal(); return; }
      if (t.closest('[data-reorder]')) { reorder(+t.closest('[data-reorder]').dataset.reorder); return; }
      if (t.closest('[data-recent-toggle]')) { const d = $('.recent-drop'); d.hidden = !d.hidden; t.closest('[data-recent-toggle]').setAttribute('aria-expanded', String(!d.hidden)); renderRecent(); return; }
      if (t.closest('[data-recent-mobile]')) { closeMobileMenu(); openModal(`<div class="recent-modal">${recentHTML()}</div>`); return; }
      if (!t.closest('.recent-wrap')) { const d = $('.recent-drop'); if (d) d.hidden = true; }
      if (t.closest('.burger')) { const m = $('.mobile-menu'), b = t.closest('.burger'); const open = m.hidden; m.hidden = !open; b.classList.toggle('x-on', open); b.setAttribute('aria-expanded', String(open)); return; }
      // cart lines
      const line = t.closest('.cart-line');
      if (line) {
        const l = cart.find(x => x.key === line.dataset.key); if (!l) return;
        if (t.closest('[data-cq]')) { l.qty = Math.max(1, Math.min(50, l.qty + +t.closest('[data-cq]').dataset.cq)); saveCart(); return; }
        if (t.closest('[data-remove]')) {
          const done = () => { cart = cart.filter(x => x !== l); saveCart(); };
          if (RM || !line.animate) done(); else line.animate([{ transform: 'none', opacity: 1 }, { transform: 'translateX(110%)', opacity: 0 }], { duration: 280, easing: 'ease-in' }).onfinish = done;
          return;
        }
      }
      // product cards
      const card = t.closest('.product-card');
      if (card) {
        const item = itemById(card.dataset.id); if (!item) return;
        const chip = t.closest('[data-opt]');
        if (chip) {
          const k = +chip.dataset.opt; card.dataset.sel = k;
          $$('[data-opt]', card).forEach(c => { c.classList.toggle('on', c === chip); c.setAttribute('aria-pressed', String(c === chip)); });
          rollPrice($('.price-val', card), rs(itemOptions(item)[k].price)); pop($('.card-img img', card));
          return;
        }
        if (t.closest('[data-add]')) {
          const btn = t.closest('[data-add]');
          if (item.choice || item.fillings) { openItemModal(item.id, card.dataset.sel); return; }
          addItem(item.id, +card.dataset.sel, 1);
          flyToCart($('.card-img img', card));
          btn.classList.add('loading');
          setTimeout(() => { btn.classList.remove('loading'); btn.classList.add('done'); $('.ba-txt', btn).textContent = '✓ Added'; }, RM ? 0 : 450);
          setTimeout(() => { btn.classList.remove('done'); $('.ba-txt', btn).textContent = 'Add to Cart'; }, 1700);
          return;
        }
        if (t.closest('[data-open]')) { openItemModal(item.id, card.dataset.sel); return; }
      }
    });
    document.addEventListener('keydown', e => {
      if (e.key === 'Escape') { closeModal(); closeCart(); closeMobileMenu(); }
      if ((e.key === 'Enter' || e.key === ' ') && e.target.matches('.card-img[data-open]')) { e.preventDefault(); const c = e.target.closest('.product-card'); openItemModal(c.dataset.id, c.dataset.sel); }
    });
    // keep the open/closed badges fresh
    setInterval(updateBranchUI, 60000);
  }
  function closeMobileMenu() { const m = $('.mobile-menu'); if (m && !m.hidden) { m.hidden = true; const b = $('.burger'); b.classList.remove('x-on'); b.setAttribute('aria-expanded', 'false'); } }

  /* =========================================================================
     PAGES
     ========================================================================= */
  function renderGrid(el, ids) {
    if (!el) return;
    const draw = () => { el.innerHTML = ids.map((id, i) => { const it = itemById(id); return it ? cardHTML(it, i) : ''; }).join(''); hydrateImages(el); observeNew(el); };
    draw(); branchListeners.push(() => { draw(); $$('[data-reveal]', el).forEach(x => x.classList.add('in')); });
  }
  function branchCard(b, compact) {
    const ratings = b.ratings.map(r => `<a class="rating" href="${ratingUrl(b, r)}" target="_blank" rel="noopener">${r.site === 'Google' ? 'Google' : 'foodpanda'} <b>${r.score}★</b>${r.reviews ? ` <small>(${r.reviews})</small>` : ''}</a>`).join('');
    return `<article class="branch-card ${b.id === branchId ? 'current' : ''}" data-reveal>
      <div class="bc-img img-wrap">${b.image ? imgHTML(b.image, `Muffinns ${b.name} branch`) : `<div class="bc-illus" aria-hidden="true"><span>📍</span><b>${esc(b.name)}</b></div>`}${b.badge ? `<span class="tag gold">${b.badge}</span>` : ''}${b.id === branchId ? '<span class="tag pink mine">My branch</span>' : ''}</div>
      <div class="bc-body">
        <h3>${esc(b.name)}</h3>
        <p class="bc-addr">${ICONS.pin} ${esc(b.address)}</p>
        <p>${statusBadge(b)}</p>
        <p class="small">🕖 ${hoursText(b)}${b.features.length ? ' · 🅿️ ' + b.features.join(', ') : ''}</p>
        ${compact ? '' : `<div class="ratings">${ratings || '<small>Ratings coming soon</small>'}</div>`}
        <div class="bc-actions">
          ${b.id === branchId ? '<span class="btn btn-sm btn-ghost">✓ My branch</span>' : `<button type="button" class="btn btn-sm btn-outline" data-set-branch="${b.id}">Set as my branch</button>`}
          <a class="btn btn-sm btn-whatsapp" href="${waLink(b.whatsapp, `Assalam o Alaikum Muffinns ${b.name}! I'd like to place an order.`)}" target="_blank" rel="noopener">${ICONS.wa} Order</a>
          <a class="btn btn-sm btn-outline" href="tel:${b.tel}">📞 Call</a>
          <a class="btn btn-sm btn-outline" href="${directions(b)}" target="_blank" rel="noopener">🧭 Directions</a>
          ${b.facebook ? `<a class="btn btn-sm btn-outline" href="${b.facebook}" target="_blank" rel="noopener">Facebook</a>` : ''}
        </div>
      </div></article>`;
  }
  document.addEventListener('click', e => { const s = e.target.closest('[data-set-branch]'); if (s) setBranch(s.dataset.setBranch); });

  function ratingsStrip(el) {
    if (!el) return;
    const g = id => CONFIG.branches.find(b => b.id === id);
    const items = [
      { score: 4.2, label: 'Google · Model Town', sub: '621 reviews', url: mapsSearch(g('model-town').mapQuery) },
      { score: 4.2, label: 'Google · Circular Road', sub: '780 reviews', url: mapsSearch(g('circular-road').mapQuery) },
      { score: 4.1, label: 'Google · Rafi Qamar Road', sub: '257 reviews', url: mapsSearch(g('rafi-qamar').mapQuery) },
      { score: 4.9, label: 'foodpanda', sub: '4,000+ reviews across branches', url: CONFIG.social.foodpanda }
    ];
    el.innerHTML = items.map((r, i) => `
      <div class="rate-card" data-reveal style="--d:${i}">
        <div class="counter-wrap"><span class="big" data-count="${r.score}" data-dec="1">0.0</span><span class="big">★</span></div>
        <div class="stars" style="--fill:${(r.score / 5) * 100}%" aria-label="${r.score} out of 5">${'<i>★</i>'.repeat(5)}</div>
        <p><strong>${r.label}</strong><br><small>${r.sub}</small></p>
        <a href="${r.url}" target="_blank" rel="noopener" class="link">Read reviews →</a>
      </div>`).join('') + `
      <div class="rate-card" data-reveal style="--d:4">
        <div class="counter-wrap"><span class="big" data-count="${CONFIG.stats.facebookFollowers}" data-dec="1" data-suf="K">0</span></div>
        <div class="fb-ico">${ICONS.fb}</div>
        <p><strong>Facebook followers</strong><br><small>Muffinns Sweets Bahawalpur</small></p>
        <a href="${CONFIG.social.facebook}" target="_blank" rel="noopener" class="link">Read reviews →</a>
      </div>`;
  }
  function gallery(el, count) {
    if (!el) return;
    el.innerHTML = CONFIG.gallery.slice(0, count).map(([k, alt], i) => `<figure class="g-item img-wrap" data-lightbox data-reveal style="--d:${i}">${imgHTML(k, alt)}</figure>`).join('');
  }

  function pageHome() {
    $$('.hero-slide img').forEach((img, i) => { if (i === 0) img.dataset.eager = 1; });
    splitLetters($('.pop-letters'));
    sprinkles($('.hero')); sprinkles($('.cake-banner'));
    heroSlider(); marquee();
    renderGrid($('#bestsellers'), CONFIG.home.bestsellers);
    renderGrid($('#mithai-grid'), CONFIG.home.mithai);
    renderGrid($('#cups-grid'), CONFIG.menu.filter(i => i.cat === 'cups').map(i => i.id));
    ratingsStrip($('#ratings'));
    gallery($('#gallery'), 6);
    const near = $('#near-branches');
    const drawNear = () => { const list = [getBranch(), ...CONFIG.branches.filter(b => b.id !== branchId)].slice(0, 3); near.innerHTML = list.map(b => branchCard(b, true)).join(''); hydrateImages(near); $$('[data-reveal]', near).forEach(x => x.classList.add('in')); };
    if (near) { drawNear(); branchListeners.push(drawNear); }
    $$('[data-branch-count]').forEach(e => e.textContent = CONFIG.branches.length);
    // animated cake in the banner
    const prev = $('#banner-cake');
    if (prev) {
      const fl = CONFIG.cakeBuilder.flavours; let k = 0;
      const draw = () => { prev.innerHTML = cakeSVG({ flavour: fl[k % fl.length], lbs: 1 + (k % 3), message: 'Happy Birthday', candles: 3 + (k % 3), lit: true }); k++; };
      draw(); if (!RM) setInterval(draw, 2600);
    }
  }

  function pageMenu() {
    const wrap = $('#menu-sections'), tabs = $('#menu-tabs'), search = $('#menu-search'), sortSel = $('#menu-sort');
    let filter = 'all', q = '', sort = 'popular';
    tabs.innerHTML = CONFIG.categories.map(c => `<a href="#cat-${c.id}" data-tab="${c.id}" class="${c.gold ? 'gold' : ''}">${c.icon} ${c.name}</a>`).join('');
    const match = i => {
      if (q && !(i.name + ' ' + (i.desc || '') + ' ' + (i.tags || []).join(' ') + ' ' + (i.sub || '')).toLowerCase().includes(q)) return false;
      if (filter === 'bestseller') return (i.tags || []).some(t => /Bestseller/.test(t));
      if (filter === 'favourite') return (i.tags || []).some(t => /Customer Favourite|favourite/i.test(t));
      if (filter === 'lotus') return isLotus(i);
      if (filter === 'chocolate') return isChoc(i);
      if (filter === 'sugarfree') return (i.tags || []).includes('Sugar Free');
      if (filter === 'under300') return minPrice(i) < 300;
      return true;
    };
    const sorter = (a, b) => sort === 'low' ? minPrice(a) - minPrice(b) : sort === 'high' ? minPrice(b) - minPrice(a) : popScore(b) - popScore(a);
    function draw() {
      let total = 0;
      wrap.innerHTML = CONFIG.categories.map(c => {
        let items = CONFIG.menu.filter(i => i.cat === c.id && match(i));
        items = items.map((x, idx) => [x, idx]).sort((A, B) => sorter(A[0], B[0]) || A[1] - B[1]).map(x => x[0]);
        total += items.length;
        if (!items.length) return '';
        const subs = c.id === 'drinks' && sort === 'popular' && !q && filter === 'all';
        const grid = subs ? ['Hot Coffee', 'Tea'].map(sn => `<h3 class="sub-h">${sn === 'Tea' ? '🫖' : '☕'} ${sn}</h3><div class="grid products">${items.filter(i => i.sub === sn).map(cardHTML).join('')}</div>`).join('') : `<div class="grid products">${items.map(cardHTML).join('')}</div>`;
        return `<section class="menu-cat ${c.gold ? 'gold-section' : ''}" id="cat-${c.id}" data-cat="${c.id}">
          ${c.gold ? '<svg class="filigree" viewBox="0 0 100 100" aria-hidden="true"><path d="M4 60V20Q4 4 20 4h40M4 36q14 0 18-14t14-18M14 50q0-20 18-26"/></svg><svg class="filigree fr" viewBox="0 0 100 100" aria-hidden="true"><path d="M4 60V20Q4 4 20 4h40M4 36q14 0 18-14t14-18M14 50q0-20 18-26"/></svg>' : ''}
          <div class="cat-head"><h2 class="h-pipe">${c.icon} ${c.name}</h2>${c.id === 'bread' ? '<span class="morning-inline" hidden>☀️ Baked this morning</span>' : ''}${c.id === 'mithai' || c.id === 'biscuits' ? '<p class="small">Per-kg items: choose 250 g, 500 g, 1 kg or 2 kg.</p>' : ''}</div>
          ${grid}</section>`;
      }).join('') || `<div class="no-results"><p>🧁 No items match “${esc(q)}”. Try another word or <button type="button" class="link" data-reset>show all</button>.</p></div>`;
      hydrateImages(wrap);
      $$('.h-pipe, .filigree', wrap).forEach(e => e.classList.add('in'));
      observeNew(wrap);
      $('#menu-count').textContent = `${total} item${total === 1 ? '' : 's'}`;
      $$('[data-tab]', tabs).forEach(t => t.classList.toggle('hidden', !$('#cat-' + t.dataset.tab)));
      const h = nowPK().h; $$('.morning-inline', wrap).forEach(e => e.hidden = !(h >= S.morningBadge.from && h < S.morningBadge.to));
      spy();
    }
    search.addEventListener('input', () => { q = search.value.trim().toLowerCase(); draw(); });
    sortSel.addEventListener('change', () => { sort = sortSel.value; draw(); });
    $$('[data-filter]').forEach(ch => ch.addEventListener('click', () => { filter = ch.dataset.filter; $$('[data-filter]').forEach(x => { x.classList.toggle('on', x === ch); x.setAttribute('aria-pressed', String(x === ch)); }); draw(); }));
    wrap.addEventListener('click', e => { if (e.target.closest('[data-reset]')) { q = ''; search.value = ''; filter = 'all'; $$('[data-filter]').forEach(x => x.classList.toggle('on', x.dataset.filter === 'all')); draw(); } });
    const offset = () => ($('.nav') ? $('.nav').offsetHeight : 0) + tabs.offsetHeight + 10;
    tabs.addEventListener('click', e => { const a = e.target.closest('[data-tab]'); if (!a) return; e.preventDefault(); scrollToEl($('#cat-' + a.dataset.tab), offset()); });
    let spyIO;
    function spy() {
      if (spyIO) spyIO.disconnect();
      if (!('IntersectionObserver' in window)) return;
      spyIO = new IntersectionObserver(ents => ents.forEach(en => {
        if (en.isIntersecting) { $$('[data-tab]', tabs).forEach(t => t.classList.toggle('active', t.dataset.tab === en.target.dataset.cat)); const act = $('[data-tab].active', tabs); if (act) tabs.scrollTo({ left: act.offsetLeft - 20, behavior: RM ? 'auto' : 'smooth' }); }
      }), { rootMargin: '-35% 0px -60% 0px' });
      $$('.menu-cat', wrap).forEach(s => spyIO.observe(s));
    }
    draw();
    branchListeners.push(() => { draw(); $$('[data-reveal]', wrap).forEach(x => x.classList.add('in')); });
    if (location.hash) setTimeout(() => scrollToEl($(location.hash), offset()), 350);
  }

  function pageCakes() {
    const CB = CONFIG.cakeBuilder, F = CB.flavours;
    const state = { f: F[0], lbs: 2, occasion: 'Birthday', msg: '', candles: false, nCandles: 1, type: 'Pickup from branch' };
    const root = $('#cake-builder'); if (!root) return;
    $('#cb-flavours').innerHTML = F.map((f, i) => `<button type="button" class="flav ${i === 0 ? 'on' : ''}" data-flav="${f.id}" style="--c1:${f.c[0]};--c2:${f.c[2]}"><span class="sw"></span>${esc(f.name)}<small>${f.perLb ? rs(f.perLb) + ' / lb' : rs(f.listed.price) + ' · ' + f.listed.label}</small></button>`).join('');
    $('#cb-occasions').innerHTML = CB.occasions.map((o, i) => `<button type="button" class="chip ${i === 0 ? 'on' : ''}" data-occ="${o}">${o}</button>`).join('');
    $('#cb-branch').innerHTML = branchOptions();
    const msgEl = $('#cb-msg'); msgEl.maxLength = S.cakeMessageMax;
    function est() {
      const f = state.f;
      if (f.perLb) return { price: f.perLb * state.lbs, exact: true, note: `${state.lbs} lb × ${rs(f.perLb)}` };
      if (f.miniOnly) return { price: f.listed.price, exact: true, note: 'Mini bento cake' };
      const baseLb = f.listed.lb || CB.standardCakeLb || 2;
      const perLb = f.listed.price / baseLb;
      const exact = !!f.listed.lb && f.listed.lb === state.lbs;
      if (exact) return { price: f.listed.price, exact, note: `Listed price for ${f.listed.label}` };
      return { price: round10(perLb * state.lbs), exact: false, note: `Estimate: ${state.lbs} lb × about ${rs(round10(perLb))} / lb (from the listed ${f.listed.label} price)` };
    }
    const sizeLabel = () => state.f.miniOnly ? 'Mini' : `${state.lbs} lb`;
    function renderSizes() {
      const box = $('#cb-sizes');
      if (state.f.miniOnly) { box.innerHTML = '<button type="button" class="chip on" disabled>Mini (bento)</button>'; return; }
      box.innerHTML = CB.sizes.map(n => `<button type="button" class="chip ${n === state.lbs ? 'on' : ''}" data-lbs="${n}">${n} lb</button>`).join('');
    }
    function drawCake() {
      $('#cb-preview').innerHTML = cakeSVG({ flavour: state.f, lbs: state.f.miniOnly ? 1 : state.lbs, message: state.msg, candles: state.candles ? state.nCandles : 0, lit: false });
      const svg = $('#cb-preview svg'); if (svg && !RM) svg.classList.add('grow');
    }
    function updMsg() {
      const t = $('#cb-preview .cake-msg'); if (!t) return; t.textContent = state.msg;
      const fs = state.msg.length > 20 ? 15 : state.msg.length > 12 ? 19 : 23; t.setAttribute('font-size', fs);
      t.classList.remove('writing'); void t.getBBox; requestAnimationFrame(() => t.classList.add('writing'));
      $('#cb-count').textContent = `${state.msg.length}/${S.cakeMessageMax}`;
    }
    function summary() {
      const e = est(), b = branchById($('#cb-branch').value) || getBranch();
      $('#cb-summary').innerHTML = `
        <h3>Your cake</h3>
        <dl><dt>Flavour</dt><dd>${esc(state.f.name)}</dd><dt>Size</dt><dd>${sizeLabel()}</dd><dt>Occasion</dt><dd>${esc(state.occasion)}</dd>
        <dt>Message</dt><dd>${state.msg ? '“' + esc(state.msg) + '”' : '—'}</dd><dt>Candles</dt><dd>${state.candles ? state.nCandles : 'No'}</dd>
        <dt>Branch</dt><dd>${esc(b.name)}</dd><dt>${state.type === 'Home Delivery' ? 'Delivery' : 'Pickup'}</dt><dd>${$('#cb-date').value ? fmtDate($('#cb-date').value) : '—'}${$('#cb-time').value ? ', ' + $('#cb-time').value : ''}</dd></dl>
        <div class="est"><span>Estimated price</span><strong class="roll"><span class="cb-price">${e.exact ? '' : '≈ '}${rs(e.price)}</span></strong></div>
        <p class="tiny">${esc(e.note)}. Final price confirmed on WhatsApp.</p>`;
    }
    // date/time
    const dateEl = $('#cb-date'), timeEl = $('#cb-time');
    function setupDates() {
      const b = branchById($('#cb-branch').value) || getBranch();
      const earliest = earliestFrom(S.cakeMinNoticeHours * 60);
      dateEl.min = earliest.date; dateEl.max = addDays(todayStr(), S.cakeDaysAhead);
      if (!dateEl.value || dateEl.value < earliest.date || !slotsFor(b, dateEl.value, earliest).length) dateEl.value = firstDateWithSlots(b, earliest, S.cakeDaysAhead);
      fillTimeSelect(timeEl, b, dateEl.value, earliest, false);
      $('#cb-hours').innerHTML = `${statusBadge(b)} · ${hoursText(b)} · Minimum notice ${S.cakeMinNoticeHours} hours`;
      summary();
    }
    root.addEventListener('click', e => {
      const fl = e.target.closest('[data-flav]'), sz = e.target.closest('[data-lbs]'), oc = e.target.closest('[data-occ]');
      if (fl) { state.f = F.find(f => f.id === fl.dataset.flav); $$('[data-flav]', root).forEach(x => x.classList.toggle('on', x === fl)); renderSizes(); drawCake(); summary(); rollPrice($('.cb-price'), $('.cb-price').textContent); }
      if (sz) { state.lbs = +sz.dataset.lbs; $$('[data-lbs]', root).forEach(x => x.classList.toggle('on', x === sz)); drawCake(); summary(); rollPrice($('.cb-price'), $('.cb-price').textContent); }
      if (oc) { state.occasion = oc.dataset.occ; $$('[data-occ]', root).forEach(x => x.classList.toggle('on', x === oc)); summary(); }
    });
    msgEl.addEventListener('input', () => { state.msg = msgEl.value.slice(0, S.cakeMessageMax); updMsg(); summary(); });
    $$('input[name=cb-candles]').forEach(r => r.addEventListener('change', () => { state.candles = r.value === 'yes' && r.checked; $('#cb-ncandles-wrap').hidden = !state.candles; drawCake(); summary(); }));
    $('#cb-ncandles').addEventListener('input', e => { state.nCandles = Math.max(1, Math.min(20, +e.target.value || 1)); drawCake(); summary(); });
    $$('input[name=cb-type]').forEach(r => r.addEventListener('change', () => { state.type = $('input[name=cb-type]:checked').value; $('#cb-delivery').hidden = state.type !== 'Home Delivery'; summary(); }));
    $('#cb-branch').addEventListener('change', () => { setBranch($('#cb-branch').value); setupDates(); });
    dateEl.addEventListener('change', () => { const b = branchById($('#cb-branch').value); const earliest = earliestFrom(S.cakeMinNoticeHours * 60); if (dateEl.value < earliest.date) dateEl.value = earliest.date; fillTimeSelect(timeEl, b, dateEl.value, earliest, false); summary(); });
    timeEl.addEventListener('change', summary);
    branchListeners.push(() => { if ($('#cb-branch').value !== branchId) { $('#cb-branch').value = branchId; setupDates(); } });
    const form = $('#cb-form');
    liveValidate(form, { 'cb-name': 'name', 'cb-phone': 'phone', 'cb-addr': 'req' });
    const saved = store.get('mf_customer', {}); if (saved.name) $('#cb-name').value = saved.name; if (saved.phone) $('#cb-phone').value = saved.phone;
    function check() {
      let ok = validate($('#cb-name'), 'name') & validate($('#cb-phone'), 'phone');
      if (state.type === 'Home Delivery') ok = ok & validate($('#cb-addr'), 'req');
      if (!timeEl.value) ok = fieldError(timeEl, 'Please choose a time') && false;
      if (!ok) { const f = $('.field.err', form); if (f) f.scrollIntoView({ block: 'center', behavior: RM ? 'auto' : 'smooth' }); }
      return ok;
    }
    function details() {
      const e = est(), b = branchById($('#cb-branch').value);
      return { e, b, when: `${fmtDate(dateEl.value)}, ${timeEl.value}` };
    }
    form.addEventListener('submit', ev => {
      ev.preventDefault(); if (!check()) return;
      const { e, b, when } = details(), no = orderNo();
      store.set('mf_customer', { name: $('#cb-name').value.trim(), phone: $('#cb-phone').value.trim() });
      const lines = [
        `🎂 CAKE BOOKING #${no} – Muffinns ${b.name}`, '',
        `Name: ${$('#cb-name').value.trim()}`, `Phone: ${$('#cb-phone').value.trim()}`, '',
        `Flavour: ${state.f.name}`, `Size: ${sizeLabel()}`, `Occasion: ${state.occasion}`,
        `Message on cake: ${state.msg ? '"' + state.msg + '"' : '(none)'}`, `Candles: ${state.candles ? state.nCandles : 'No'}`, '',
        `${state.type}`, ...(state.type === 'Home Delivery' ? [`Address: ${$('#cb-addr').value.trim()}`] : []),
        `Date & Time: ${when}`,
        ...($('#cb-notes').value.trim() ? [`Design notes: ${$('#cb-notes').value.trim()}`] : []),
        ...($('#cb-photo').checked ? ['📷 I\'ll send a reference photo on WhatsApp'] : []), '',
        `Estimated price: ${rs(e.price)} (${e.note})`, '',
        'Please confirm my cake booking and the final price. Thank you!'
      ];
      const url = waLink(b.whatsapp, lines.join('\n'));
      window.open(url, '_blank', 'noopener');
      showOrderSuccess(no, b, url, 'cake');
      const sc = $('.success-cake .cake-svg'); if (sc) sc.outerHTML = cakeSVG({ flavour: state.f, lbs: state.f.miniOnly ? 1 : state.lbs, message: state.msg, candles: state.candles ? state.nCandles : 3, lit: true });
    });
    $('#cb-add-cart').addEventListener('click', ev => {
      const e = est();
      const note = [state.occasion, state.msg ? `Message: "${state.msg}"` : '', state.candles ? `Candles: ${state.nCandles}` : '', $('#cb-notes').value.trim()].filter(Boolean).join(' · ');
      addLine({ id: 'custom-cake', custom: true, name: `Custom ${state.f.name} Cake`, opt: sizeLabel(), price: e.price, qty: 1, from: !e.exact, note, img: state.f.img });
      flyToCart($('#cb-preview svg')); burst(ev); toast('🎂 Cake added to cart');
    });
    // flavour gallery
    $('#flavour-gallery').innerHTML = F.map((f, i) => `<article class="fg-card" data-reveal style="--d:${i % 6}"><div class="img-wrap" data-lightbox>${imgHTML(f.img, f.name + ' cake at Muffinns')}</div><div><h3>${esc(f.name)}</h3><p class="price">${f.perLb ? rs(f.perLb) + ' / lb' : rs(f.listed.price) + ' <small>(' + f.listed.label + ')</small>'}</p><button type="button" class="link" data-pick-flav="${f.id}">Choose this flavour ↑</button></div></article>`).join('');
    hydrateImages($('#flavour-gallery'));
    $('#flavour-gallery').addEventListener('click', e => { const p = e.target.closest('[data-pick-flav]'); if (!p) return; $(`[data-flav="${p.dataset.pickFlav}"]`).click(); scrollToEl(root, 90); });
    // FAQ
    $$('.faq-q').forEach(q => q.addEventListener('click', () => { const open = q.getAttribute('aria-expanded') === 'true'; q.setAttribute('aria-expanded', String(!open)); q.nextElementSibling.hidden = open; }));
    $$('[data-notice]').forEach(e => e.textContent = S.cakeMinNoticeHours);
    sprinkles($('.page-hero'));
    renderSizes(); drawCake(); updMsg(); setupDates();
  }

  function pageBranches() {
    const list = $('#branch-list');
    const draw = () => {
      list.innerHTML = CONFIG.branches.map(b => branchCard(b)).join(''); hydrateImages(list); observeNew(list);
      $('#map-title').textContent = `Map – ${getBranch().name}`;
    };
    draw(); branchListeners.push(() => { draw(); $$('[data-reveal]', list).forEach(x => x.classList.add('in')); });
  }

  function pageAbout() {
    const pins = $('#bwp-pins');
    if (pins) {
      const pos = [[38, 58], [56, 40], [48, 68], [66, 62], [30, 36], [16, 20]];
      pins.innerHTML = CONFIG.branches.map((b, i) => `<div class="pin-drop" style="left:${pos[i % pos.length][0]}%;top:${pos[i % pos.length][1]}%;--d:${i}"><span class="pin">${ICONS.pin}</span><span class="ripple"></span><span class="pin-lbl">${esc(b.name.replace(' (Patashay)', ''))}</span></div>`).join('');
      $$('.pin-drop', pins).forEach(p => window.__mfIO ? window.__mfIO.observe(p) : p.classList.add('in'));
    }
    const bwp = CONFIG.branches.filter(b => b.city === 'Bahawalpur').length, ldr = CONFIG.branches.length - bwp;
    $$('[data-count-bwp]').forEach(e => e.dataset.count = bwp);
    $$('[data-count-ldr]').forEach(e => e.dataset.count = ldr);
    ratingsStrip($('#about-ratings'));
  }

  function pageContact() {
    const fb = $('#fb-form'), bulk = $('#bulk-form');
    $$('.branch-select').forEach(s => { s.innerHTML = branchOptions(); s.addEventListener('change', () => setBranch(s.value)); });
    branchListeners.push(() => $$('.branch-select').forEach(s => s.value = branchId));
    const cards = $('#contact-cards');
    const drawCards = () => {
      const b = getBranch();
      cards.innerHTML = `
        <div class="c-card" data-reveal><span class="c-ico">${ICONS.phone}</span><h3>Call ${esc(b.name)}</h3><a href="tel:${b.tel}" class="big-link">${b.phone}</a><p class="small">Other numbers: ${CONFIG.brand.otherNumbers.join(' • ')}</p></div>
        <div class="c-card" data-reveal style="--d:1"><span class="c-ico wa">${ICONS.wa}</span><h3>WhatsApp</h3><a href="${waLink(b.whatsapp)}" target="_blank" rel="noopener" class="big-link">Chat with ${esc(b.name)}</a><p class="small">Orders, cake bookings &amp; feedback</p></div>
        <div class="c-card" data-reveal style="--d:2"><span class="c-ico">${ICONS.pin}</span><h3>Visit us</h3><p>${esc(b.address)}</p><a href="${directions(b)}" target="_blank" rel="noopener" class="link">Get directions →</a><p class="small">🕖 ${hoursText(b)}</p></div>
        <div class="c-card" data-reveal style="--d:3"><span class="c-ico">${ICONS.mail}</span><h3>Email</h3><a href="mailto:${CONFIG.brand.email}" class="big-link sm">${CONFIG.brand.email}</a>${socialLinks('dark')}</div>`;
      $$('[data-b="wa-link"]', cards).forEach(e => e.href = waLink(b.whatsapp)); observeNew(cards); $$('[data-reveal]', cards).forEach(x => x.classList.add('in'));
    };
    drawCards(); branchListeners.push(drawCards);
    liveValidate(fb, { 'fb-name': 'name', 'fb-phone': 'phone', 'fb-msg': 'req' });
    fb.addEventListener('submit', e => {
      e.preventDefault();
      const ok = validate($('#fb-name'), 'name') & validate($('#fb-phone'), 'phone') & validate($('#fb-msg'), 'req');
      if (!ok) return;
      const b = branchById($('#fb-branch').value);
      const msg = [`📝 FEEDBACK – Muffinns ${b.name}`, '', `Name: ${$('#fb-name').value.trim()}`, `Phone: ${$('#fb-phone').value.trim()}`, `Type: ${$('#fb-type').value}`,
        ...($('#fb-order').value.trim() ? [`Order number: ${$('#fb-order').value.trim()}`] : []), '', `Message: ${$('#fb-msg').value.trim()}`, '', 'Thank you!'].join('\n');
      window.open(waLink(b.whatsapp, msg), '_blank', 'noopener'); confetti(); toast('📝 Feedback opened in WhatsApp – press Send');
    });
    liveValidate(bulk, { 'bk-name': 'name', 'bk-phone': 'phone', 'bk-date': 'req', 'bk-items': 'req', 'bk-qty': 'req' });
    const bd = $('#bk-date'); bd.min = todayStr();
    bulk.addEventListener('submit', e => {
      e.preventDefault();
      const ok = validate($('#bk-name'), 'name') & validate($('#bk-phone'), 'phone') & validate(bd, 'req') & validate($('#bk-items'), 'req') & validate($('#bk-qty'), 'req');
      if (!ok) return;
      const b = branchById($('#bk-branch').value);
      const msg = [`🎉 BULK / EVENT ORDER – Muffinns ${b.name}`, '', `Name: ${$('#bk-name').value.trim()}`, `Phone: ${$('#bk-phone').value.trim()}`, `Event: ${$('#bk-event').value}`, `Event date: ${fmtDate(bd.value)}`,
        `Items wanted: ${$('#bk-items').value.trim()}`, `Quantity / weight: ${$('#bk-qty').value.trim()}`, ...($('#bk-notes').value.trim() ? [`Notes: ${$('#bk-notes').value.trim()}`] : []), '', 'Please share pricing and availability. Thank you!'].join('\n');
      window.open(waLink(b.whatsapp, msg), '_blank', 'noopener'); confetti(); toast('🎉 Bulk order opened in WhatsApp – press Send');
    });
  }


  /* ---------- decorative SVG injection (piping dividers, gold filigree) ---------- */
  const FIL = '<svg class="filigree" viewBox="0 0 100 100" aria-hidden="true"><path d="M4 60V20Q4 4 20 4h40M4 36q14 0 18-14t14-18M14 50q0-20 18-26"/></svg>';
  function decorate() {
    const wave = 'M0 20 ' + 'q25 -16 50 0 t50 0 '.repeat(24);
    $$('.piping').forEach(p => { if (!p.innerHTML.trim()) p.innerHTML = `<svg viewBox="0 0 1200 40" preserveAspectRatio="none" aria-hidden="true"><path d="${wave}"/></svg>`; });
    $$('.gold-frame').forEach(g => { if (!g.querySelector('.filigree')) g.insertAdjacentHTML('afterbegin', FIL + FIL.replace('class="filigree"', 'class="filigree fr"') + FIL.replace('class="filigree"', 'class="filigree bl"') + FIL.replace('class="filigree"', 'class="filigree br"')); });
  }

  /* =========================================================================
     INIT
     ========================================================================= */
  function init() {
    buildLayout();
    globalEvents();
    renderCart(); renderRecent();
    const page = document.body.dataset.page;
    ({ home: pageHome, menu: pageMenu, cakes: pageCakes, branches: pageBranches, about: pageAbout, contact: pageContact }[page] || (() => {}))();
    $$('[data-branch-count]').forEach(e => e.textContent = CONFIG.branches.length);
    decorate();
    hydrateImages();
    updateBranchUI();
    setupReveal();
    backToTop(); lightbox(); desktopFX(); pageTransitions(); loader(); waTooltip();
    if (!store.get('mf_branch_asked', false)) setTimeout(() => { if ($('#mf-modal').hidden) openBranchPicker(); }, SHOW_LOADER ? 1500 : 600);
  }
  window.addEventListener('load', libs);
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();

  window.MF = { imgErr, CONFIG, setBranch, openCart, openCheckout, openBranchPicker, addItem };
})();
