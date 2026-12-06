export const COMPANY_INFO = {
  brandShort: 'HIND',
  brandWorld: 'HindKitchen World',
  fullName: 'HIND COMMERCIAL KITCHEN EQUIPMENT MANUFACTURER',
  tagline: 'Professional Kitchen Designer • Kitchen Equipment Manufacture',
  serviceLabel: 'Hospitality Services',
  address: 'Balanagar, Hyderabad, Telangana - 18, India',
  phones: ['8297181555', '9490908785'],
  emails: ['info.hckem@gmail.com', 'commercialequipments@gmail.com'],
  aboutText:
    'At Hyderabad (Telangana, India), "HIND COMMERCIAL KITCHEN EQUIPMENT" is a leading name in the domain of manufacturing and supplying superior quality Stainless Steel Commercial Kitchen Equipment. Our products are esteemed for their consistent performance, high precision, robust construction, compact designs, and longer service life—crafted using the latest technology and optimum quality raw material.',
  capabilities: [
    {
      id: 'autocad',
      code: '01 / CAD PLANNING',
      title: 'AutoCAD Kitchen Design',
      description:
        'We plan and engineer AutoCAD kitchen layouts for higher productivity, ergonomic workflow, and optimum usage of space.',
    },
    {
      id: 'multi-fuel',
      code: '02 / MULTI-OPERATED',
      title: 'LPG, Steam & Electrical',
      description:
        'Precision-fabricated equipment engineered for LPG, Steam, and Electrical operation with heavy-duty stainless steel construction.',
    },
    {
      id: 'turnkey',
      code: '03 / TURNKEY INSTALL',
      title: 'Manufacture & Installation',
      description:
        'Complete commercial kitchen fabrication, bakery display counters, refrigeration systems, and industrial exhaust installation.',
    },
  ],
  industries: [
    'Hotels & Resorts',
    'Industrial Canteens',
    'Restaurants & Banquets',
    'Bakeries & Patisseries',
    'Hospitals & Healthcare',
    'Educational Institutions',
    'Clubs & Hospitality',
    'Armed Forces Messes',
  ],
};

export const SIGNATURE_PRODUCT_IDS = [
  'bk-01', // Triple Deck Oven
  'ck-03', // 4 Burner Continental Range with Underdeck Electrical Oven
  'ck-01', // 3 Burner North Indian Range
  'ws-03', // 3 Sink Unit
  'dp-04', // Cake Display Counter
  'cl-06', // Vertical Deep Freezer 4 Doors
];

export const CATEGORIES = [
  { id: 'all', label: 'All Equipment' },
  { id: 'bakery', label: 'Bakery & General Counter' },
  { id: 'cooking', label: 'Cooking Equipments' },
  { id: 'washing', label: 'Washing Equipments' },
  { id: 'display', label: 'Display Counters' },
  { id: 'tables', label: 'Tables & Chairs' },
  { id: 'cooling', label: 'Cooling System' },
  { id: 'trolleys', label: 'Trolleys' },
  { id: 'arabian', label: 'Arabian Foods & Bulk' },
];

export const EQUIPMENT_LIST = [
  // 1. Bakery Equipment & General Counter (Page 1)
  {
    id: 'bk-01',
    name: 'Triple Deck Oven',
    category: 'bakery',
    power: 'Electrical / Gas',
    spec: '3-deck independent thermal control',
    description:
      'Commercial Bakery Oven engineered for high-volume baking across bakeries, restaurants, hotels, and catering kitchens. Built with a durable stainless-steel body, 3 independent baking decks with heat-retaining chambers, individual deck temperature and timer controls, uniform heat distribution, and heavy-duty mobility wheels.',
    highlights: [
      '3 independent baking decks with viewing windows',
      'Precision individual deck temperature & timer controls',
      'Uniform heat distribution & heat-retaining baking chambers',
      'Durable stainless-steel body with heavy-duty mobility wheels',
    ],
    landingImage: '/images/bk-01-landing.jpg',
    gallery: [
      '/images/bk-01-landing.jpg',
      '/images/bk-01-4.jpg',
      '/images/bk-01-5.jpg',
    ],
    realUnit: {
      image: '/images/bk-01-real.webp',
      eyebrow: 'ACTUAL FACTORY UNIT',
      title: 'Built at Our Balanagar, Hyderabad Facility',
      description:
        'Photographed directly on our factory floor prior to dispatch—this Triple Deck Oven is fabricated using heavy-gauge brushed stainless steel engineered for continuous high-volume commercial baking.',
      extraDescription:
        'Every deck is wired and tested independently for uniform heat retention, accurate rotary thermostat control, and smooth door balance before being protective-wrapped on industrial caster wheels for site delivery.',
      points: [
        'Heavy-gauge brushed stainless-steel outer cladding',
        'Twin tempered glass viewing windows on each baking deck',
        'Independent deck rotary thermostats, timers & power switches',
        'Tested at our Balanagar unit and dispatched with protective wrap',
      ],
    },
  },
  { id: 'bk-02', name: 'Double Deck Oven', category: 'bakery', power: 'Electrical / Gas', spec: 'Heavy-duty insulated baking chambers' },
  { id: 'bk-03', name: 'Single Deck Oven', category: 'bakery', power: 'Electrical / Gas', spec: 'Compact precision deck baking' },
  { id: 'bk-04', name: 'Rotary Oven', category: 'bakery', power: 'Electrical / Diesel / Gas', spec: 'High-volume uniform rack rotation' },
  { id: 'bk-05', name: 'Bread Slicer', category: 'bakery', power: 'Electrical', spec: 'SS blades for uniform loaf slicing' },
  { id: 'bk-06', name: 'Dough Mixer', category: 'bakery', power: 'Electrical', spec: 'Heavy-duty bowl & spiral hook' },
  { id: 'bk-07', name: 'Planetary Mixer', category: 'bakery', power: 'Electrical', spec: 'Multi-speed whip, beat & knead' },
  { id: 'bk-08', name: 'Spiral Mixer', category: 'bakery', power: 'Electrical', spec: 'Commercial bakery dough kneading' },
  { id: 'bk-09', name: 'Deep Fat Fryer (Electric)', category: 'bakery', power: 'Electrical', spec: 'Thermostatic oil temperature control' },
  { id: 'bk-10', name: 'Double Deck Pizza Oven', category: 'bakery', power: 'Electrical / Gas', spec: 'High-heat stone/deck pizza baking' },
  { id: 'bk-11', name: 'Waffle Maker', category: 'bakery', power: 'Electrical', spec: 'Commercial non-stick waffle plates' },
  { id: 'bk-12', name: 'Double Deck Stone Base Pizza Oven', category: 'bakery', power: 'Electrical / Gas', spec: 'Refractory stone hearth decks' },
  { id: 'bk-13', name: 'Wet Grinder', category: 'bakery', power: 'Electrical', spec: 'Tilting SS drum commercial grinder' },
  { id: 'bk-14', name: 'Pulverizer', category: 'bakery', power: 'Electrical', spec: 'Heavy-duty spice & grain milling' },
  { id: 'bk-15', name: 'Vegetables Cutter', category: 'bakery', power: 'Electrical', spec: 'High-output multi-disc SS cutter' },
  { id: 'bk-16', name: 'Potato Peeler', category: 'bakery', power: 'Electrical', spec: 'Abrasive drum rapid peeling' },
  { id: 'bk-17', name: 'Tea Counter', category: 'bakery', power: 'LPG / Electrical', spec: 'Custom SS beverage & tea station' },
  { id: 'bk-18', name: 'Chat Counter', category: 'bakery', power: 'SS Fabricated', spec: 'Hygienic glass-guarded street food counter' },
  { id: 'bk-19', name: 'Chinese Fast Food Counter', category: 'bakery', power: 'LPG', spec: 'Integrated wok burner & prep counter' },
  { id: 'bk-20', name: 'Shawarma with Grill Chicken', category: 'bakery', power: 'LPG / Electrical', spec: 'Combo vertical rotisserie & grill' },

  // 2. Cooking Equipments (Page 2)
  { id: 'ck-01', name: '3 Burner North Indian Range', category: 'cooking', power: 'LPG', spec: 'High-pressure cast iron burners' },
  { id: 'ck-02', name: '2+1 Burner Chinese Range with Stockpot', category: 'cooking', power: 'LPG', spec: 'High-flame wok rings + stockpot' },
  { id: 'ck-03', name: '4 Burner Continental Range with Underdeck Electrical Oven', category: 'cooking', power: 'LPG + Electrical', spec: '4-burner top with baking oven base' },
  { id: 'ck-04', name: '5 Burner Biryani Range', category: 'cooking', power: 'LPG', spec: 'Heavy-gauge bulk biryani line' },
  { id: 'ck-05', name: 'Single Burner', category: 'cooking', power: 'LPG', spec: 'Heavy-duty standalone stock burner' },
  { id: 'ck-06', name: 'Single Burner With Ring Type Grid', category: 'cooking', power: 'LPG', spec: 'Reinforced ring grid for heavy vessels' },
  { id: 'ck-07', name: '2 Burner Bulk Cooking', category: 'cooking', power: 'LPG', spec: 'Low-height bulk vessel cooking range' },
  { id: 'ck-08', name: 'Dum Biryani Range', category: 'cooking', power: 'LPG / Charcoal', spec: 'Controlled slow-simmer dum setup' },
  { id: 'ck-09', name: 'Tandoor Char Coal / Tandoor Gas', category: 'cooking', power: 'Charcoal / LPG', spec: 'Insulated SS outer drum clay tandoor' },
  { id: 'ck-10', name: 'Hot Plate with Puffer', category: 'cooking', power: 'LPG / Electrical', spec: 'MS griddle plate + chapati puffer' },
  { id: 'ck-11', name: 'Idly Box with Steam Generator', category: 'cooking', power: 'Steam / Gas / Elec', spec: 'Multi-tray hygienic steam cooking' },
  { id: 'ck-12', name: 'Dosa Plate', category: 'cooking', power: 'LPG / Electrical', spec: 'Thick polished MS plate with grease channel' },

  // 3. Washing Equipments (Page 2)
  { id: 'ws-01', name: 'Single Sink', category: 'washing', power: 'SS-304', spec: 'Deep drawn bowl with backsplash' },
  { id: 'ws-02', name: 'Double Sink', category: 'washing', power: 'SS-304', spec: 'Dual compartment commercial wash unit' },
  { id: 'ws-03', name: '3 Sink Unit', category: 'washing', power: 'SS-304', spec: 'Wash, rinse & sanitize 3-bay sink' },
  { id: 'ws-04', name: 'Hand Wash Sink', category: 'washing', power: 'SS-304', spec: 'Wall/pedestal mounted hygiene sink' },
  { id: 'ws-05', name: 'Storage Rack', category: 'washing', power: 'SS-304', spec: '4/5-tier slotted or solid SS shelving' },
  { id: 'ws-06', name: 'Pot Rack', category: 'washing', power: 'SS-304', spec: 'Heavy-duty slatted rack for cookware' },
  { id: 'ws-07', name: 'Sink Table', category: 'washing', power: 'SS-304', spec: 'Integrated sink with prep drainboard' },
  { id: 'ws-08', name: 'Tank Type Dish Landing Table', category: 'washing', power: 'SS-304', spec: 'Pre-rinse landing table with scrap hole' },

  // 4. Display Counters (Page 2)
  { id: 'dp-01', name: 'Straight Glass Bakery Display', category: 'display', power: 'Refrigerated / Ambient', spec: 'Tempered glass & LED shelf lighting' },
  { id: 'dp-02', name: 'Cool Bakery Display', category: 'display', power: 'Refrigerated', spec: '2°C–8°C forced-air pastry chiller' },
  { id: 'dp-03', name: 'Hot Bakery Display', category: 'display', power: 'Electrical', spec: 'Heated showcase for puffs & snacks' },
  { id: 'dp-04', name: 'Cake Display Counter', category: 'display', power: 'Refrigerated', spec: 'Multi-tier crystal clear cake showcase' },

  // 5. Tables and Chairs (Page 2)
  { id: 'tb-01', name: 'Banquet Foldable Table', category: 'tables', power: 'SS / Steel', spec: 'Space-saving heavy banquet frame' },
  { id: 'tb-02', name: 'Work Table With Overhead Shelf', category: 'tables', power: 'SS-304', spec: 'Prep table + 2-tier overshelf' },
  { id: 'tb-03', name: 'Work Table', category: 'tables', power: 'SS-304', spec: 'Reinforced under-shelf kitchen prep table' },
  { id: 'tb-04', name: 'Pick Up Counter', category: 'tables', power: 'SS-304', spec: 'Pass-through counter with gantry shelf' },
  { id: 'tb-05', name: '4 Sitting Folding Table', category: 'tables', power: 'SS-304', spec: 'Canteen integrated 4-seater dining' },
  { id: 'tb-06', name: '8 Sitting Folding Table', category: 'tables', power: 'SS-304', spec: 'Industrial canteen 8-seater unit' },
  { id: 'tb-07', name: 'Restaurant Table', category: 'tables', power: 'SS / Custom', spec: 'Durable commercial dining table' },
  { id: 'tb-08', name: 'Hi-Rise Table SS Top', category: 'tables', power: 'SS-304', spec: 'Standing bistro/cafe stainless top table' },

  // 6. Cooling System (Page 2)
  { id: 'cl-01', name: 'Bar Counter', category: 'cooling', power: 'Refrigerated', spec: 'Underbar chiller & ice bin workstation' },
  { id: 'cl-02', name: 'Water Cooler Double Tap', category: 'cooling', power: 'Electrical', spec: 'SS body rapid-chill drinking water' },
  { id: 'cl-03', name: 'Table Top Refrigerator', category: 'cooling', power: 'Electrical', spec: 'Under-counter chilled prep storage' },
  { id: 'cl-04', name: 'Vertical Deep Freezer 2 Doors', category: 'cooling', power: 'Electrical', spec: 'Upright SS reach-in deep freezer' },
  { id: 'cl-05', name: 'Vertical Deep Freezer 3 Doors', category: 'cooling', power: 'Electrical', spec: 'High-capacity 3-door upright freezer' },
  { id: 'cl-06', name: 'Vertical Deep Freezer 4 Doors', category: 'cooling', power: 'Electrical', spec: '4-door commercial cold storage unit' },
  { id: 'cl-07', name: 'Chest Top Freezer', category: 'cooling', power: 'Electrical', spec: 'Heavy-duty horizontal deep freezer' },
  { id: 'cl-08', name: 'Salad Fridge', category: 'cooling', power: 'Electrical', spec: 'GN pan refrigerated topping counter' },

  // 7. Trolleys (Page 2)
  { id: 'tr-01', name: 'Masala Trolley', category: 'trolleys', power: 'SS-304', spec: 'Multi-container mobile spice station' },
  { id: 'tr-02', name: 'Multi Purpose Trolley', category: 'trolleys', power: 'SS-304', spec: '3-tier heavy-duty utility service cart' },
  { id: 'tr-03', name: 'Soiled Plate Trolley', category: 'trolleys', power: 'SS-304', spec: 'Dish collection bin & tray transport' },
  { id: 'tr-04', name: 'Platform Trolley', category: 'trolleys', power: 'SS-304', spec: 'Heavy-load bulk ingredient mover' },

  // 8. Arabian Foods & Bulk Catering (Page 2)
  { id: 'ar-01', name: 'Al Faham Grill', category: 'arabian', power: 'Charcoal / Gas', spec: 'Heavy-duty Arabian charcoal grill' },
  { id: 'ar-02', name: 'Shawarma Machine', category: 'arabian', power: 'LPG / Electrical', spec: 'Vertical rotating skewer burner unit' },
  { id: 'ar-03', name: 'Grill Chicken 15 Birds', category: 'arabian', power: 'LPG / Electrical', spec: 'Glass-front planetary rotisserie oven' },
  { id: 'ar-04', name: 'Barbeque', category: 'arabian', power: 'Charcoal / LPG', spec: 'Commercial outdoor/indoor BBQ pit' },
  { id: 'ar-05', name: 'Curry Counter with Acrylic Top', category: 'arabian', power: 'Electrical / Steam', spec: 'Sneeze-guard heated serving counter' },
  { id: 'ar-06', name: 'Food Serving Bain Marie', category: 'arabian', power: 'Electrical / Gas', spec: 'GN pan hot water-bath serving unit' },
  { id: 'ar-07', name: 'Food Trolley', category: 'arabian', power: 'Electrical / Insulated', spec: 'Heated mobile banquet food transport' },
  { id: 'ar-08', name: 'Curry Counters', category: 'arabian', power: 'Electrical / Steam', spec: 'Multi-well hot food service line' },
  { id: 'ar-09', name: 'Long Body Round Container BM', category: 'arabian', power: 'Electrical / Gas', spec: 'Extended multi-pot Bain Marie' },
  { id: 'ar-10', name: '6 Round Container BM', category: 'arabian', power: 'Electrical / Gas', spec: '6-pot round vessel Bain Marie' },
  { id: 'ar-11', name: '4 Round Container BM', category: 'arabian', power: 'Electrical / Gas', spec: '4-pot round vessel Bain Marie' },
  { id: 'ar-12', name: 'Table Top BM', category: 'arabian', power: 'Electrical', spec: 'Countertop Bain Marie warmer' },
  { id: 'ar-13', name: 'Rice Vessels', category: 'arabian', power: 'Steam / Gas', spec: 'Large-capacity SS steam/rice kettles' },
  { id: 'ar-14', name: 'Steamer', category: 'arabian', power: 'Steam / Gas / Elec', spec: 'Commercial bulk pressureless steamer' },
  { id: 'ar-15', name: 'Chapating Making Machine', category: 'arabian', power: 'Electrical / Gas', spec: 'Automated high-output chapati press' },
  { id: 'ar-16', name: 'Commercial Rice Cooker', category: 'arabian', power: 'Gas / Electrical', spec: 'Bulk automatic commercial rice cooker' },
];

