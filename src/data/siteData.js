export const initialProperties = [
  {
    id: 1,
    title: 'Luxury Mountain Villa',
    location: 'Nathia Gali',
    fullLocation: 'Miranjani Ridge, Nathia Gali, Pakistan',
    price: 45000000,
    priceLabel: 'PKR 45,000,000',
    status: 'For Sale',
    type: 'Villa',
    beds: 4,
    baths: 4,
    area: '5000 Sq Ft',
    image: '/images/luxury-villa.jpg',
    description:
      'Set amidst century-old deodar pines in Nathia Gali, this architectural stone-and-cedar villa features insulated panoramic glazing, central hearth heating, landscaped mountain terraces, and uninterrupted Galiyat valley views.',
  },
  {
    id: 2,
    title: 'Wooden Cottage',
    location: 'Dunga Gali',
    fullLocation: 'Pipeline Road, Dunga Gali, Pakistan',
    price: 18000000,
    priceLabel: 'PKR 18,000,000',
    status: 'For Sale',
    type: 'Cottage',
    beds: 3,
    baths: 2,
    area: '2500 Sq Ft',
    image: '/images/dream-villa.jpg',
    description:
      'Handcrafted cedar timber mountain cottage nestled in the cool pine forests of Dunga Gali, featuring pitched snow-grade slate roof, warm stone fireplace lounge, private veranda, and year-round solar backup.',
  },
  {
    id: 3,
    title: 'Mountain View House',
    location: 'Ayubia',
    fullLocation: 'Ayubia National Park Belt, Pakistan',
    price: 32000000,
    priceLabel: 'PKR 32,000,000',
    status: 'For Sale',
    type: 'House',
    beds: 3,
    baths: 3,
    area: '3500 Sq Ft',
    image: '/images/modern-house.jpg',
    description:
      'Contemporary glass-and-slate residence in Ayubia with double-height timber living space, private forest lawn, heated bedrooms, and sweeping sunrise vistas over the pine hills.',
  },
  {
    id: 4,
    title: 'Miranjani Pine Estate',
    location: 'Nathia Gali',
    fullLocation: 'Miranjani Peak Approach, Nathia Gali, Pakistan',
    price: 62000000,
    priceLabel: 'PKR 62,000,000',
    status: 'For Sale',
    type: 'Villa',
    beds: 6,
    baths: 5,
    area: '5800 Sq Ft',
    image: '/images/nathia-manor.jpg',
    description:
      'Grand ridge-top stone and walnut-timber residence near Miranjani crest, offering manicured gardens, gated stone drive, double-glazed thermal walls, and panoramic Himalayan mist views.',
  },
  {
    id: 5,
    title: 'Dunga Gali Timber Lodge',
    location: 'Dunga Gali',
    fullLocation: 'Dunga Gali Pine Slope, Galiyat, Pakistan',
    price: 48000000,
    priceLabel: 'PKR 48,000,000',
    status: 'For Sale',
    type: 'Villa',
    beds: 5,
    baths: 4,
    area: '4400 Sq Ft',
    image: '/images/dunga-gali-lodge.jpg',
    description:
      'Surrounded by tall pine groves in Dunga Gali, offering seamless indoor-outdoor timber decks, double-glazed thermal comfort, private caretaker quarters, and valley mist views.',
  },
  {
    id: 6,
    title: 'Lalazar Pine-View Suite',
    location: 'Nathia Gali',
    fullLocation: 'Lalazar Track, Nathia Gali, Pakistan',
    price: 220000,
    priceLabel: 'PKR 220,000/mo',
    status: 'For Rent',
    type: 'Apartment',
    beds: 2,
    baths: 2,
    area: '1400 Sq Ft',
    image: '/images/luxury-apartment.jpg',
    description:
      'Refined mountain-slope serviced apartment near Lalazar offering heated timber flooring, private cedar viewing balcony, 24/7 caretaker concierge, and serene forest views.',
  },
  {
    id: 7,
    title: 'Governor Road Sky Penthouse',
    location: 'Nathia Gali',
    fullLocation: 'Governor House Road, Nathia Gali, Pakistan',
    price: 350000,
    priceLabel: 'PKR 350,000/mo',
    status: 'For Rent',
    type: 'Apartment',
    beds: 3,
    baths: 3,
    area: '2200 Sq Ft',
    image: '/images/pine-penthouse.jpg',
    description:
      'Top-floor mountain penthouse overlooking the forested slopes of Governor House Road, appointed with walnut ceiling beams, stone fireplace, heated veranda, and private parking.',
  },
  {
    id: 8,
    title: 'Changla Peak Heritage Loft',
    location: 'Changla Gali',
    fullLocation: 'Changla Gali Crest, Galiyat, Pakistan',
    price: 28500000,
    priceLabel: 'PKR 28,500,000',
    status: 'For Sale',
    type: 'House',
    beds: 4,
    baths: 3,
    area: '3100 Sq Ft',
    image: '/images/ayubia-loft.jpg',
    description:
      'Thoughtfully crafted hillside residence at Changla Gali crest featuring sculpted hardwood paneling, central hearth, double-insulated glass walls, and crisp mountain air.',
  },
];

export const map3DPins = [
  {
    id: 'nathia-gali',
    name: 'Nathia Gali',
    x: 34,
    y: 44,
    elevation: '8,200 ft',
    avgPrice: 'PKR 45M – 62M',
    listingsCount: 4,
    summary: 'Flagship hill station along Governor House Road, Miranjani Ridge & Lalazar.',
    image: '/images/luxury-villa.jpg',
  },
  {
    id: 'ayubia',
    name: 'Ayubia',
    x: 56,
    y: 26,
    elevation: '8,000 ft',
    avgPrice: 'PKR 28M – 40M',
    listingsCount: 2,
    summary: 'Lush protected National Park pine reserve with sweeping sunrise views.',
    image: '/images/modern-house.jpg',
  },
  {
    id: 'dunga-gali',
    name: 'Dunga Gali',
    x: 78,
    y: 35,
    elevation: '8,100 ft',
    avgPrice: 'PKR 18M – 48M',
    listingsCount: 2,
    summary: 'Famous Pipeline Track & serene timber cottages shaded by deodar pines.',
    image: '/images/dream-villa.jpg',
  },
  {
    id: 'changla-gali',
    name: 'Changla Gali',
    x: 73,
    y: 57,
    elevation: '8,400 ft',
    avgPrice: 'PKR 28.5M – 55M',
    listingsCount: 1,
    summary: 'High-altitude quiet ridge retreats with panoramic Himalayan winter snow.',
    image: '/images/nathia-manor.jpg',
  },
];

export const agents = [
  {
    id: 1,
    name: 'Hamza Tariq',
    role: 'Principal Galiyat Broker',
    deals: '140+ Properties Sold',
    phone: '+92 314 6801274',
    email: 'hamza@wholdings.pk',
    avatar:
      'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=400&h=400&q=80',
    specialty: 'Nathia Gali Villas & Chalets',
  },
  {
    id: 2,
    name: 'Ayesha Khan',
    role: 'Senior Hill-Station Advisor',
    deals: '95+ Prime Leases',
    phone: '+92 314 6801274',
    email: 'ayesha@wholdings.pk',
    avatar:
      'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=400&h=400&q=80',
    specialty: 'Serviced Suites & Holiday Homes',
  },
  {
    id: 3,
    name: 'Zain Alvi',
    role: 'Investment Portfolio Director',
    deals: 'PKR 12B+ Closed Volume',
    phone: '+92 314 6801274',
    email: 'zain@wholdings.pk',
    avatar:
      'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=400&h=400&q=80',
    specialty: 'Ridge Estates & Overseas Buyers',
  },
];

export const testimonials = [
  {
    id: 1,
    name: 'Kamran & Sana Qureshi',
    location: 'F-6, Islamabad',
    quote:
      'W Holdings made our Nathia Gali pine villa purchase completely transparent. From GDA title verification to winter heating upgrades, every step was handled with precision.',
    rating: 5,
    tag: 'Nathia Gali Villa',
  },
  {
    id: 2,
    name: 'Faisal Mahmood',
    location: 'Gulberg III, Lahore',
    quote:
      'Outstanding guidance for overseas and domestic buyers alike. Zain and the team secured a ridge-view chalet near Mushkpuri that has become our family retreat.',
    rating: 5,
    tag: 'Mountain Investment',
  },
  {
    id: 3,
    name: 'Nadia & Bilal Sheikh',
    location: 'Clifton, Karachi',
    quote:
      'From live video tours to verified transfer papers within 10 days. The level of integrity and local Nathia Gali expertise they bring is unmatched in Pakistan.',
    rating: 5,
    tag: 'Holiday Residence',
  },
];

export const articles = [
  {
    id: 1,
    title: 'Stone & Deodar Architecture Shaping Modern Nathia Gali Villas',
    category: 'Architecture',
    date: 'Oct 28, 2026',
    readTime: '4 min read',
    image: '/images/luxury-villa.jpg',
    snippet:
      'Explore how pitched snow-load roofs, native Galiyat stone masonry, and double-glazed timber facades deliver year-round mountain luxury.',
  },
  {
    id: 2,
    title: 'Why Nathia Gali & Galiyat Lead Pakistan’s Holiday Villa Yields',
    category: 'Market Trends',
    date: 'Oct 22, 2026',
    readTime: '6 min read',
    image: '/images/about-city.jpg',
    snippet:
      'Analyzing seasonal occupancy, infrastructure upgrades along the Murree–Abbottabad corridor, and long-term land appreciation in Northern Pakistan.',
  },
  {
    id: 3,
    title: 'Winter-Ready Smart Heating & Insulation for Mountain Chalets',
    category: 'Lifestyle',
    date: 'Oct 15, 2026',
    readTime: '5 min read',
    image: '/images/pine-penthouse.jpg',
    snippet:
      'From hydronic floor heating to hybrid solar-battery reserves, discover what discerning Pakistani families expect in a 4-season mountain home.',
  },
];

export const globalOffices = [
  {
    city: 'Nathia Gali',
    region: 'Flagship Hill Office',
    address: 'Main Governor House Road, Near Miranjani Point, Nathia Gali, KPK, Pakistan',
    phone: '+92 314 6801274',
    email: 'nathiagali@wholdings.pk',
    hours: 'Mon – Sun • 9:00 AM – 7:00 PM PKT',
  },
  {
    city: 'Islamabad',
    region: 'Capital Advisory Desk',
    address: 'Super Market, F-6 Markaz, Islamabad, Pakistan',
    phone: '+92 314 6801274',
    email: 'islamabad@wholdings.pk',
    hours: 'Mon – Sat • 9:30 AM – 6:30 PM PKT',
  },
  {
    city: 'Lahore',
    region: 'Punjab Private Office',
    address: 'MM Alam Road, Gulberg III, Lahore, Pakistan',
    phone: '+92 314 6801274',
    email: 'lahore@wholdings.pk',
    hours: 'Mon – Sat • 10:00 AM – 7:00 PM PKT',
  },
  {
    city: 'Karachi',
    region: 'Southern Advisory',
    address: 'Khayaban-e-Iqbal, Clifton Block 4, Karachi, Pakistan',
    phone: '+92 314 6801274',
    email: 'karachi@wholdings.pk',
    hours: 'Mon – Sat • 10:00 AM – 6:30 PM PKT',
  },
];

export const initialLeads = [
  {
    id: 'LD-1041',
    clientName: 'Usman Farooq',
    phone: '+92 300 5550194',
    email: 'usman.farooq@capitalpk.com',
    propertyTitle: 'Luxury Mountain Villa',
    interest: 'Buying a property',
    budget: 'PKR 45,000,000',
    status: 'Tour Scheduled',
    advisor: 'Hamza Tariq',
    source: 'Direct Website',
    date: '2026-12-01',
    notes: 'In-person Nathia Gali site tour confirmed for Friday at 2:30 PM.',
  },
  {
    id: 'LD-1042',
    clientName: 'Hira & Saad Mansoor',
    phone: '+92 321 4821190',
    email: 'hira.mansoor@lahoreholdings.pk',
    propertyTitle: 'Mountain View House',
    interest: 'Investment consultation',
    budget: 'PKR 32,000,000',
    status: 'Negotiating',
    advisor: 'Zain Alvi',
    source: 'Affiliate: WH-PARTNER-884',
    date: '2026-11-29',
    notes: 'Reviewing GDA mutation schedule and winter furnishing package in Ayubia.',
  },
  {
    id: 'LD-1043',
    clientName: 'Omer Javed',
    phone: '+92 333 9003120',
    email: 'omer.javed@isbcorp.pk',
    propertyTitle: 'Lalazar Pine-View Suite',
    interest: 'Renting a property',
    budget: 'PKR 220,000/mo',
    status: 'Contacted',
    advisor: 'Ayesha Khan',
    source: 'Direct Website',
    date: '2026-11-28',
    notes: 'Requested annual corporate retreat lease terms.',
  },
  {
    id: 'LD-1044',
    clientName: 'Mariam Raza',
    phone: '+92 345 8845091',
    email: 'mariam@karachiventures.pk',
    propertyTitle: 'Wooden Cottage',
    interest: 'Buying a property',
    budget: 'PKR 18,000,000',
    status: 'New',
    advisor: 'Ayesha Khan',
    source: 'Affiliate: WH-PARTNER-412',
    date: '2026-12-02',
    notes: 'Seeking site map and road access details in Dunga Gali.',
  },
];

export const initialAppointments = [
  {
    id: 'APT-301',
    propertyId: 1,
    propertyTitle: 'Luxury Mountain Villa',
    location: 'Nathia Gali, Pakistan',
    date: '2026-12-12',
    time: '02:30 PM',
    format: 'Private In-Person Tour',
    advisor: 'Hamza Tariq',
    status: 'Confirmed',
  },
  {
    id: 'APT-302',
    propertyId: 3,
    propertyTitle: 'Mountain View House',
    location: 'Ayubia, Pakistan',
    date: '2026-12-15',
    time: '11:00 AM',
    format: 'Live Architectural Video Walkthrough',
    advisor: 'Zain Alvi',
    status: 'Pending Confirmation',
  },
];

export const initialClientDocuments = [
  {
    id: 'DOC-1',
    title: 'Luxury Mountain Villa (Nathia Gali) — Architectural Dossier & Site Survey',
    category: 'Property Dossier',
    updated: 'Dec 01, 2026',
    size: '4.8 MB PDF',
    status: 'Verified',
  },
  {
    id: 'DOC-2',
    title: 'Galiyat Development Authority (GDA) Title & Transfer Summary',
    category: 'Legal & Title',
    updated: 'Nov 29, 2026',
    size: '1.2 MB PDF',
    status: 'Ready for Review',
  },
  {
    id: 'DOC-3',
    title: 'Client Representation & Brokerage Mandate (Pakistan)',
    category: 'Agreement',
    updated: 'Nov 24, 2026',
    size: '840 KB PDF',
    status: 'Signed',
  },
];

export const initialAffiliates = [
  {
    id: 'AFF-884',
    name: 'Zainab Malik',
    company: 'Margalla Wealth & Property Advisors',
    code: 'WH-PARTNER-884',
    tier: 'Premier Partner',
    commissionRate: 3.5,
    clicks: 1420,
    referrals: 18,
    closedDeals: 3,
    totalEarned: 3850000,
    pendingPayout: 1120000,
    status: 'Active',
  },
  {
    id: 'AFF-412',
    name: 'Bilal Ahmed',
    company: 'Lahore Private Client Desk',
    code: 'WH-PARTNER-412',
    tier: 'Associate Partner',
    commissionRate: 2.5,
    clicks: 685,
    referrals: 9,
    closedDeals: 1,
    totalEarned: 950000,
    pendingPayout: 450000,
    status: 'Active',
  },
  {
    id: 'AFF-905',
    name: 'Sanaullah Qazi',
    company: 'Overseas Pakistani Estates Network',
    code: 'WH-PARTNER-905',
    tier: 'Executive Partner',
    commissionRate: 5.0,
    clicks: 2190,
    referrals: 26,
    closedDeals: 5,
    totalEarned: 7400000,
    pendingPayout: 1850000,
    status: 'Active',
  },
];

export const initialAffiliateReferrals = [
  {
    id: 'REF-701',
    clientName: 'Hira & Saad Mansoor',
    propertyTitle: 'Mountain View House (Ayubia)',
    dealValue: 32000000,
    commission: 1120000,
    stage: 'Under Contract',
    channel: 'Private Network',
    date: '2026-11-29',
  },
  {
    id: 'REF-702',
    clientName: 'Daniyal Khawaja',
    propertyTitle: 'Wooden Cottage (Dunga Gali)',
    dealValue: 18000000,
    commission: 630000,
    stage: 'Closed Won',
    channel: 'LinkedIn',
    date: '2026-11-14',
  },
  {
    id: 'REF-703',
    clientName: 'Salman Humayun',
    propertyTitle: 'Luxury Mountain Villa (Nathia Gali)',
    dealValue: 45000000,
    commission: 1575000,
    stage: 'Viewing Scheduled',
    channel: 'Email Intro',
    date: '2026-11-26',
  },
  {
    id: 'REF-704',
    clientName: 'Mehwish Jahangir',
    propertyTitle: 'Miranjani Pine Estate (Nathia Gali)',
    dealValue: 62000000,
    commission: 2170000,
    stage: 'Consultation Booked',
    channel: 'Private Network',
    date: '2026-12-01',
  },
];

export const initialPayoutHistory = [
  {
    id: 'PAY-9012',
    date: '2026-11-18',
    method: 'Bank IBFT / Wire •••• 4821',
    amount: 630000,
    reference: 'Daniyal Khawaja — Dunga Gali Closing',
    status: 'Paid',
  },
  {
    id: 'PAY-8874',
    date: '2026-10-09',
    method: 'Bank IBFT / Wire •••• 4821',
    amount: 1575000,
    reference: 'Nathia Gali Villa Q3 Referral',
    status: 'Paid',
  },
  {
    id: 'PAY-9104',
    date: '2026-12-01',
    method: 'Bank IBFT / Wire •••• 4821',
    amount: 1120000,
    reference: 'Ayubia Mountain House Escrow Tranche #1',
    status: 'Pending Approval',
  },
];

export const imageLibraryOptions = [
  { label: 'Miranjani Pine Villa', url: '/images/luxury-villa.jpg' },
  { label: 'Kalabagh Cedar Residence', url: '/images/modern-house.jpg' },
  { label: 'Lalazar Mountain Suites', url: '/images/luxury-apartment.jpg' },
  { label: 'Mushkpuri Mist Chalet', url: '/images/dream-villa.jpg' },
  { label: 'Dunga Gali Timber Lodge', url: '/images/dunga-gali-lodge.jpg' },
  { label: 'Governor Road Sky Penthouse', url: '/images/pine-penthouse.jpg' },
  { label: 'Ayubia Heritage Loft', url: '/images/ayubia-loft.jpg' },
  { label: 'Changla Peak Manor', url: '/images/nathia-manor.jpg' },
];

export const galiyatZones = [
  {
    name: 'Miranjani Ridge',
    elevation: '8,200 – 9,800 ft',
    tag: 'Panoramic Pine Crest',
    access: '12 min from Main Nathia Gali Bazaar',
    highlights: 'Uninterrupted ridge vistas, old-growth deodar forest, ultra-low density private villas.',
    image: '/images/luxury-villa.jpg',
    filterKey: 'Miranjani',
  },
  {
    name: 'Governor House Road',
    elevation: '8,150 ft',
    tag: 'Heritage Promenade',
    access: 'Direct carpeted all-weather road',
    highlights: 'Premier paved frontage, historic hill-station estates, proximity to dining & walks.',
    image: '/images/pine-penthouse.jpg',
    filterKey: 'Governor',
  },
  {
    name: 'Lalazar Pine Track',
    elevation: '8,400 ft',
    tag: 'Serene Forest Living',
    access: '5 min off main Abbottabad–Murree highway',
    highlights: 'Secluded cedar groves, boutique mountain suites, peaceful morning mist trails.',
    image: '/images/luxury-apartment.jpg',
    filterKey: 'Lalazar',
  },
  {
    name: 'Mushkpuri Trail',
    elevation: '8,600 – 9,200 ft',
    tag: 'Alpine Meadow Slope',
    access: 'Private gated hillside approach',
    highlights: 'High-altitude chalets bordering wildflower slopes and crisp winter snowfall.',
    image: '/images/dream-villa.jpg',
    filterKey: 'Mushkpuri',
  },
  {
    name: 'Dunga Gali',
    elevation: '8,100 ft',
    tag: 'Pipeline Walk Belt',
    access: '10 min south of Nathia Gali',
    highlights: 'Cool shaded valleys, family timber lodges, strong summer holiday occupancy.',
    image: '/images/dunga-gali-lodge.jpg',
    filterKey: 'Dunga Gali',
  },
  {
    name: 'Ayubia & Changla Gali',
    elevation: '8,350 ft',
    tag: 'National Park Gateway',
    access: '15–18 min via scenic forest corridor',
    highlights: 'Protected pine reserves, expansive ridge manors, rising land appreciation.',
    image: '/images/nathia-manor.jpg',
    filterKey: 'Changla',
  },
];

export const nathiaStandardsSteps = [
  {
    step: '01',
    badge: 'Site Selection & Ecology',
    title: 'High-Altitude Pine & Sunlight Orientation',
    description:
      'Every estate in our Nathia Gali portfolio is evaluated for southern winter sunlight exposure, natural drainage gradient, wind shelter, and protected deodar pine views.',
    highlights: [
      'South-facing terraces to maximize winter solar warmth',
      'Preserved natural pine buffer zones around structures',
      'Verified year-round water supply & snow-cleared road access',
    ],
    image: '/images/luxury-villa.jpg',
  },
  {
    step: '02',
    badge: 'Title & GDA Compliance',
    title: 'Verified Fard, Mutation & GDA NOC Review',
    description:
      'Hill-station property ownership in Pakistan demands rigorous record checks. Our legal desk completes Galiyat Development Authority (GDA) and revenue validation prior to listing.',
    highlights: [
      'Certified Fard & Khasra boundary demarcation audit',
      'GDA building plan & hill-slope stability NOC check',
      'Protected milestone escrow for overseas & local buyers',
    ],
    image: '/images/about-city.jpg',
  },
  {
    step: '03',
    badge: 'Four-Season Engineering',
    title: 'Mountain Stone, Cedar & Thermal Glazing',
    description:
      'Built for crisp mountain summers and snowy January winters alike — combining native Galiyat stone masonry, heavy-gauge pitched roofs, and double-glazed thermal envelopes.',
    highlights: [
      'Snow-load pitched slate & standing-seam steel roofing',
      'Hydronic radiant heating, stone hearths & insulated piping',
      'Hybrid solar-lithium reserve for uninterrupted power',
    ],
    image: '/images/dream-villa.jpg',
  },
  {
    step: '04',
    badge: 'Stewardship & Rental Yield',
    title: 'Full-Time Caretaker & Holiday Leasing Care',
    description:
      'Owning in Nathia Gali should feel effortless even from Islamabad, Lahore, Karachi, or abroad. W Holdings manages caretakers, seasonal upkeep, and vetted family holiday stays.',
    highlights: [
      '24/7 trained on-site caretaker & security coordination',
      'Seasonal deep-cleaning, wood-stocking & winter de-icing',
      'Optional managed holiday leasing with owner statements',
    ],
    image: '/images/pine-penthouse.jpg',
  },
];

export const seasonalDemandStats = [
  {
    season: 'Spring (Mar – May)',
    value: '78% Avg',
    label: 'Blossom valley retreats & weekend family escapes from Islamabad',
  },
  {
    season: 'Summer (Jun – Aug)',
    value: '96% Peak',
    label: 'Cool 22°C mountain sanctuary driving peak holiday villa yields',
  },
  {
    season: 'Autumn (Sep – Nov)',
    value: '74% Steady',
    label: 'Golden pine foliage, corporate offsites & quiet writer stays',
  },
  {
    season: 'Winter (Dec – Feb)',
    value: '85% Snow',
    label: 'Heated fireplace chalets & snowfall getaways in high demand',
  },
];

export const winterSpecs = [
  {
    title: 'Snow-Load Structural Roofing',
    detail: '35°–42° pitched steel & mountain slate roofs engineered to shed heavy January snowfall cleanly.',
  },
  {
    title: 'Double-Glazed Thermal Envelopes',
    detail: 'Argon-filled UPVC & thermally broken aluminum frames cutting heat loss by over 48%.',
  },
  {
    title: 'Multi-Zone Heating & Hearths',
    detail: 'Central gas/hydronic radiators paired with wood-burning stone fireplaces in main lounges.',
  },
  {
    title: 'Freeze-Protected Plumbing',
    detail: 'Insulated indoor PEX manifolds and heated cistern rooms preventing winter pipe bursts.',
  },
  {
    title: 'Hybrid Solar & Battery Bank',
    detail: 'Dedicated kVA lithium storage and silent backup ensuring warm lighting through mountain storms.',
  },
];

export const companyMilestones = [
  {
    year: '2019',
    title: 'Nathia Gali Hill Desk Founded',
    detail: 'Opened our first advisory office on Governor House Road to bring transparent documentation to Galiyat estates.',
  },
  {
    year: '2021',
    title: 'GDA Verification Standard & Engineering Panel',
    detail: 'Introduced 28-point structural, slope, and revenue-record due diligence for every listed chalet and plot.',
  },
  {
    year: '2023',
    title: 'Islamabad, Lahore & Karachi Client Desks',
    detail: 'Expanded private client offices across Pakistan’s major cities plus remote video walkthroughs for overseas buyers.',
  },
  {
    year: '2026',
    title: 'W Holdings Digital Portals Suite',
    detail: 'Launched dedicated Client, Affiliate Partner, and Executive Admin portals connecting live inventory, escrow, and commissions.',
  },
];

