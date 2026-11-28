// Seed content for a brand-new database (from Catalog.docx, the original site and W.pdf).
// Used only on first start, or when the admin clicks "Restore defaults".

const img = (n) => `/images/image${n}.jpg`

export const PRODUCT_CATEGORIES = ['Blocks & Bricks', 'Walls & Frames', 'Outdoors & Infra', 'Sanitation']
export const GALLERY_CATEGORIES = ['Products', 'Projects', 'Events']
export const EVENT_TYPES = ['Training', 'Demonstration', 'Seminar', 'Workshop', 'Exhibition', 'Site Visit']
export const ANNOUNCEMENT_TAGS = ['Research', 'Technology', 'Products', 'Training', 'Notice']
export const ENQUIRY_INTERESTS = [
  'House construction',
  'Compound / boundary wall',
  'Blocks & bricks',
  'Pavers, kerbs & drains',
  'Sanitation units',
  'Training programme',
  'Other',
]

export const defaultSettings = {
  siteName: 'Building Centre Srinagar',
  shortName: 'BCS',
  department: 'Housing & Urban Development Department, UT of Jammu & Kashmir',
  tagline: 'A Centre for Promoting Cost-effective, Eco-friendly Construction Technology & Materials',
  heroTitle: 'Build smarter. Spend up to 40% less.',
  heroSubtitle:
    'Tested, eco-friendly building materials and trained artisans from a Government of J&K centre that has been moving technology from Lab to Land since 1990.',
  phone: '0194-2956163',
  whatsapp: '',
  email: 'buildingcentresgr@gmail.com',
  website: 'www.buildingcentresrinagar.co.in',
  address: 'Near Tanawai Ghar, HIG Colony, Bemina, Srinagar, J&K',
  hours: 'Mon – Sat · 10:00 AM – 5:00 PM',
  mapQuery: 'Tanawai Ghar, HIG Colony, Bemina, Srinagar',
}

export const defaultProducts = [
  {
    id: 'p1', category: 'Blocks & Bricks', name: 'Hollow Concrete Blocks', image: img(10), featured: true,
    short: 'M10 to M20 grade. Less mortar, better insulation, no plaster needed.',
    description:
      'Manufactured from lean cement-concrete mixes and extruded on block-making machines. They need less mortar and build much faster than brick masonry. The cavity gives better thermal protection, and the blocks do not need external or internal plastering. On a 1,100–1,200 sq ft house they cut about 240 quintals of dead weight.',
    specs: 'M10 strength: 50–55 kg/cm²\nM15 strength: 60–65 kg/cm²\nM20 strength: 70–75 kg/cm²\n16″×8″×4″: 0.2896 cft ≈ 4.5 bricks\n16″×8″×6″: 0.4389 cft ≈ 7 bricks\n16″×8″×8″: 0.5793 cft ≈ 9.5 bricks',
    highlights: 'Speedy construction\nThermal insulation\nNo plaster required\n240 qtl less dead load',
  },
  {
    id: 'p2', category: 'Blocks & Bricks', name: 'Solid Concrete Blocks', image: img(37), featured: true,
    short: 'Stone-like strength at lower cost. Ideal where good clay is scarce.',
    description:
      'Made to the same dimensions as stone blocks, but from graded coarse and fine aggregate with cement instead of large stone pieces. Their properties compare well with other masonry blocks and traditional stone. They are cheaper, build faster and suit areas where good clay for brick-making is not available.',
    specs: 'Grades: M10 / M15 / M20\nSizes: 16″×8″×4″, 6″, 8″',
    highlights: 'Excellent strength\nCheaper than stone\nFaster to lay',
  },
  {
    id: 'p3', category: 'Blocks & Bricks', name: 'Interlocking Blocks', image: img(13), featured: false,
    short: 'Hollow or solid, with interlocking faces for neat, fast walling.',
    description:
      'Cement-concrete interlocking blocks, hollow or solid, in a range of sizes and designs. The interlocking faces keep walls aligned and cut down on mortar and skilled labour.',
    specs: '16″×8″×6″ interlock: 0.4389 cft ≈ 7 bricks',
    highlights: 'Self-aligning\nLess mortar\nClean finish',
  },
  {
    id: 'p4', category: 'Blocks & Bricks', name: 'Fly Ash Bricks & Blocks', image: img(55), featured: false,
    short: 'Self-cementing, frost-durable and often 20% cheaper than clay brick.',
    description:
      'Masonry units made from class C or class F fly ash and water, compressed at 28 MPa, steam-cured and toughened with an air-entraining agent. They can last more than 100 freeze-thaw cycles. Making them saves energy, reduces mercury pollution and often costs about 20% less than clay-brick manufacture.',
    specs: 'Compression: 28 MPa\nFreeze–thaw: 100+ cycles',
    highlights: 'Environment-friendly\nLightweight\nFire resistant\nSound insulation',
  },
  {
    id: 'p5', category: 'Blocks & Bricks', name: 'CLC Lightweight Blocks', image: img(19), featured: true,
    short: 'Cellular lightweight concrete. Fire resistant, termite-proof, thermally efficient.',
    description:
      'Cellular Lightweight Concrete blocks are a cement-bonded material: stable pre-formed foam made on site is injected into cement slurry to make foam concrete. Air pockets give high fire resistance, thermal and acoustic insulation, and resistance to termites and frost.',
    specs: '24″×8″×8″ block: 23 kg\nEquivalent 14 bricks: 42 kg',
    highlights: 'Lightweight\nFire resistant\nThermal insulation\nUses industrial waste',
  },
  {
    id: 'p6', category: 'Blocks & Bricks', name: 'Stabilised Mud Blocks', image: img(25), featured: false,
    short: 'Mud with 5% cement, machine-compacted and never burnt.',
    description:
      'Mud stabilised with 5% cement or lime and compacted in a block-making machine, with no burning. A walling material as good as burnt brick that is economical, stronger, energy-saving and simple to make. An ideal substitute for costly bricks in rural areas.',
    specs: 'Stabiliser: 5% cement / lime\nNo firing required',
    highlights: 'Energy saving\nEconomical\nRural-friendly',
  },
  {
    id: 'p7', category: 'Walls & Frames', name: 'Rat-Trap Bond Masonry', image: img(22), featured: true,
    short: '20–25% fewer bricks and about 54% less mortar.',
    description:
      'Bricks are laid on edge rather than flat, forming a cavity inside the wall. Popularised by architect Laurie Baker in Kerala, it lowers cost and material use and improves thermal comfort without losing strength.',
    specs: 'Bricks per m³: 400 (vs 500)\nMortar saving: ~54%\nDead load: 20% lower',
    highlights: 'Fewer bricks\nLess mortar\nThermally comfortable\nLighter foundation',
  },
  {
    id: 'p8', category: 'Walls & Frames', name: 'Pre-cast Compound Walls', image: img(24), featured: true,
    short: 'No plaster, no mortar, about 50% less labour.',
    description:
      'Boundary walls made off-site in standard sections and installed on site. They cost less than stone or brick walls, allow designs that masonry cannot and go up quickly. About 100 running ft at 6 ft height is completed in 3 days by 1 mason and 2 labourers.',
    specs: 'Panel: 1′×6′×1½″\nPillar: 8′×6″×6″\nCorner pillar: 8′×8″×8″',
    highlights: 'No plaster\nEasy to install\nLabour cut by 50%\n100 rft in 3 days',
  },
  {
    id: 'p9', category: 'Walls & Frames', name: 'RCC Door & Window Frames', image: img(26), featured: false,
    short: 'Termite-proof and about 40% cheaper than timber.',
    description:
      'Cheaper and stronger than timber, fire- and termite-resistant, and stable through temperature and humidity changes. An effective replacement for wooden frames.',
    specs: 'Saving vs timber: ~40%',
    highlights: 'Termite proof\nFire resistant\nWeather stable',
  },
  {
    id: 'p10', category: 'Outdoors & Infra', name: 'Pavers & Tiles', image: img(41), featured: true,
    short: 'Cement-concrete pavers and tiles in many shapes and colours.',
    description:
      'Cement-concrete tiles and pavers in a range of sizes, shapes and colours for driveways, lanes, courtyards and pathways.',
    specs: 'Multiple shapes & colours',
    highlights: 'Durable\nDecorative\nEasy to relay',
  },
  {
    id: 'p11', category: 'Outdoors & Infra', name: 'Kerb Stones', image: img(33), featured: false,
    short: 'Kerb stones in many sizes and designs for Smart City works.',
    description: 'Pre-cast kerb stones in various sizes and designs, used widely in Smart City projects for roads and footpaths.',
    specs: 'Various sizes and profiles',
    highlights: 'Smart City grade\nUniform finish',
  },
  {
    id: 'p12', category: 'Outdoors & Infra', name: 'Bollards & Garden Benches', image: img(36), featured: false,
    short: 'Pre-cast bollard poles, benches and street furniture.',
    description: 'Pre-cast garden benches, driveway pavers and bollard poles used in Smart City and landscaping projects.',
    specs: 'Custom designs on request',
    highlights: 'Weatherproof\nLow maintenance',
  },
  {
    id: 'p13', category: 'Outdoors & Infra', name: 'Drains & RCC Covers', image: img(27), featured: false,
    short: 'Pre-cast drains and covers, laid quickly with no shuttering.',
    description:
      'Cement-concrete drains and RCC drain covers in various sizes for roads, lanes and premises, for surface run-off and household wastewater. They are laid quickly without any shuttering.',
    specs: 'Various sizes',
    highlights: 'No shuttering\nFast installation',
  },
  {
    id: 'p14', category: 'Sanitation', name: 'Household Latrines (IHHL)', image: img(29), featured: false,
    short: 'Pre-cast RCC unit under Swachh Bharat Mission. About ₹20,000 installed.',
    description:
      'A pre-cast individual household latrine. Side walls are pre-cast RCC slabs with steel mesh and nut-bolts, the top is overlapped RCC slabs, frames are MS angle and channel, with a V-trap manhole and twin 1 m³ soak pits.',
    specs: 'Walls: pre-cast RCC slabs\nDoor frame: MS angles\nTwin soak pits: 2 × 1 m³\nCost: ₹20,000 per unit (installed)',
    highlights: 'Swachh Bharat Mission\nQuick to install',
  },
  {
    id: 'p15', category: 'Sanitation', name: 'Bio-Toilets', image: img(30), featured: false,
    short: 'A bio-digester treats waste at source with about 0.5 L per flush.',
    description:
      'Anaerobic bacteria that work from −5 °C to 50 °C convert human waste into water, methane and carbon dioxide inside a digester tank, with no external energy. A flush uses about half a litre of water instead of 10–15 L. Units come with a reed bed and two washrooms, two WCs, two washbasins and two urinals.',
    specs: 'Operating range: −5 °C to 50 °C\nFlush: ~0.5 L\nCost: ₹10.50 lakh per unit (installed)',
    highlights: 'Saves water\nPathogen-free outflow\nNo external energy',
  },
]

export const defaultGallery = [
  { id: 'g1', category: 'Projects', image: img(54), caption: 'Column-structured private house built with hollow blocks, Bemina' },
  { id: 'g2', category: 'Projects', image: img(53), caption: 'Delhi Public School Budgam: frame structure in solid and hollow blocks' },
  { id: 'g3', category: 'Products', image: img(10), caption: 'Hollow concrete blocks' },
  { id: 'g4', category: 'Projects', image: img(56), caption: 'Private house in BCS hollow and solid blocks' },
  { id: 'g5', category: 'Products', image: img(41), caption: 'Colourful cement-concrete pavers' },
  { id: 'g6', category: 'Products', image: img(22), caption: 'Rat-trap bond masonry' },
  { id: 'g7', category: 'Events', image: img(4), caption: 'Training session for artisans' },
  { id: 'g8', category: 'Products', image: img(24), caption: 'Pre-cast compound wall' },
  { id: 'g9', category: 'Projects', image: img(51), caption: 'Second storey in C.C. bricks, Balgarden' },
  { id: 'g10', category: 'Products', image: img(34), caption: 'Concrete bollards' },
  { id: 'g11', category: 'Events', image: img(9), caption: 'Seminar presentation' },
  { id: 'g12', category: 'Products', image: img(33), caption: 'Kerb stones' },
  { id: 'g13', category: 'Projects', image: img(55), caption: 'Compound wall in BCS hollow blocks, Victory House' },
  { id: 'g14', category: 'Products', image: img(36), caption: 'Pre-cast garden bench' },
  { id: 'g15', category: 'Events', image: img(5), caption: 'Field demonstration' },
  { id: 'g16', category: 'Products', image: img(30), caption: 'Bio-toilet unit' },
  { id: 'g17', category: 'Products', image: img(42), caption: 'Paver patterns' },
  { id: 'g18', category: 'Products', image: img(26), caption: 'RCC door and window frames' },
  { id: 'g19', category: 'Events', image: img(7), caption: 'Community gathering' },
  { id: 'g20', category: 'Products', image: img(37), caption: 'Stacked solid blocks' },
]

export const defaultEvents = [
  { id: 'e1', type: 'Training', title: 'Training programmes for artisans', date: '', location: 'BCS Campus, Bemina', image: img(4), description: 'Hands-on training in cost-effective, eco-friendly building for masons and carpenters.' },
  { id: 'e2', type: 'Demonstration', title: 'Field demonstrations', date: '', location: 'Production yard', image: img(5), description: 'Practical demonstrations of block-making, mixing and construction techniques.' },
  { id: 'e3', type: 'Seminar', title: 'Seminars on green housing', date: '', location: 'Srinagar', image: img(9), description: 'Seminars for engineers, technocrats and students on green housing technology.' },
  { id: 'e4', type: 'Workshop', title: 'Workshops & exhibitions', date: '', location: 'Various venues', image: img(6), description: 'Open sessions and exhibitions bringing local builders and officials together.' },
  { id: 'e5', type: 'Exhibition', title: 'Community meets', date: '', location: 'Across Kashmir', image: img(7), description: 'Large gatherings where new materials and technologies are shared.' },
  { id: 'e6', type: 'Site Visit', title: 'Site visits', date: '', location: 'Demonstration units', image: img(8), description: 'Visits to building sites and demonstration units with field experts.' },
]

export const defaultAnnouncements = [
  { id: 'a1', tag: 'Research', date: '2024-03-01', pinned: true, title: 'Waste ash from brick kilns in building materials', body: 'Research and field survey on using kiln ash to produce blocks and other building materials.' },
  { id: 'a2', tag: 'Research', date: '2024-02-01', pinned: false, title: 'Plastic waste turned into pavers', body: 'A study on making pavers from plastic waste to help reduce pollution.' },
  { id: 'a3', tag: 'Research', date: '2023-11-01', pinned: false, title: 'Glass and demolition waste in concrete', body: 'Using waste glass and construction & demolition waste in cement-concrete bricks and blocks.' },
  { id: 'a4', tag: 'Technology', date: '2023-08-01', pinned: false, title: 'Cellular lightweight (CLC) construction for J&K', body: 'A survey of CLC technology suited to the Union Territory of Jammu & Kashmir.' },
  { id: 'a5', tag: 'Products', date: '2023-05-01', pinned: false, title: 'Pre-cast sanitation units available', body: 'Household latrines and bio-toilets under Swachh Bharat Mission, completed on site.' },
  { id: 'a6', tag: 'Training', date: '2023-01-15', pinned: false, title: 'Training for masons, carpenters and engineers', body: 'Ask about workshops on cost-effective, eco-friendly green housing technology.' },
]

// Illustrative savings table from the catalogue
export const defaultSavings = [
  { id: 's1', group: 'Foundations', innovative: 'Cement-concrete solid blocks / kerb stone', conventional: 'Traditional stone', saving: '30–40' },
  { id: 's2', group: 'Walling', innovative: '230 mm wall in lower floors', conventional: '330 mm brick wall', saving: '5' },
  { id: 's3', group: 'Walling', innovative: '180 mm brick wall', conventional: '230 mm brick wall', saving: '13' },
  { id: 's4', group: 'Walling', innovative: '150/200 mm stone block masonry', conventional: 'Random rubble ashlar masonry', saving: '30' },
  { id: 's5', group: 'Walling', innovative: 'Stabilised mud blocks', conventional: 'Burnt brick walls', saving: '20' },
  { id: 's6', group: 'Walling', innovative: 'FaL-G block masonry', conventional: 'Clay brick walls', saving: '20' },
  { id: 's7', group: 'Walling', innovative: 'Fly ash brick walls', conventional: 'Clay brick walls', saving: '25' },
  { id: 's8', group: 'Walling', innovative: 'Rat-trap bond walls', conventional: 'English / Flemish bond', saving: '25' },
  { id: 's9', group: 'Walling', innovative: 'Hollow block walls', conventional: 'Solid masonry', saving: '25–30' },
  { id: 's10', group: 'Roofing', innovative: '85 mm thick sloping roof', conventional: '110 mm RCC', saving: '30' },
  { id: 's11', group: 'Roofing', innovative: 'Tiles over RCC rafters', conventional: 'Tiles over timber rafters', saving: '25' },
  { id: 's12', group: 'Roofing', innovative: 'Brick panel with joists', conventional: 'RCC', saving: '20–25' },
  { id: 's13', group: 'Roofing', innovative: 'RCC planks over RCC joists', conventional: 'RCC', saving: '10' },
  { id: 's14', group: 'Roofing', innovative: 'Ferro-cement shell roofing', conventional: 'RCC', saving: '40' },
  { id: 's15', group: 'Roofing', innovative: 'Pre-cast blocks over inverted T-beam', conventional: 'RCC', saving: '25' },
  { id: 's16', group: 'Others', innovative: 'RCC door frames', conventional: 'Timber frames', saving: '30' },
]

// Static narrative content (shown on About page)
export const AIMS = [
  ['Field studies', 'Develop appropriate low-cost materials and make construction cost-effective.'],
  ['Entrepreneurship', 'Help people make, use and market low-cost building components.'],
  ['Knowledge sharing', 'Collect and share low-cost technologies developed by many institutions.'],
  ['Training artisans', 'Train and organise masons, carpenters and construction workers.'],
  ['Local design', 'Designs that suit local needs and vernacular architecture.'],
  ['Demonstration', 'Show low-cost house-building technologies in practice.'],
  ['Quality control', 'Standardise modular practices with testing and quality control.'],
  ['Practical learning', 'Construction works that give trainees real site experience.'],
]

export const RESEARCH = [
  'Waste ash from brick kilns in building materials',
  'Cellular lightweight construction for J&K',
  'Glass waste in cement-concrete bricks and blocks',
  'Burnt bricks and brickbats from kilns',
  'Construction & demolition waste in materials',
  'Pre-cast compound walling',
  'Plastic waste in pavers',
  'Funicular shells in stone, brick, tile, waste marble and kota stone',
  'Rat-trap bond in house construction',
]

export const TIMELINE = [
  ['1988', 'The Government of India and HUDCO launch the “Lab to Land” national network of Building Centres.'],
  ['Oct 1990', 'Building Centre Srinagar is established and registered under the Societies Registration Act.'],
  ['1998', 'The Indian Building Centre movement enters the UN-Habitat Best Practices Global 100 list.'],
  ['2021–24', 'Research on kiln ash, glass, plastic and demolition waste in building materials.'],
  ['Today', 'One of the leading functional Building Centres in north India.'],
]

/* ---------- Added from the client's site mock-up (W.pdf) ---------- */
export const NOTICE_WINGS = ['Srinagar Wing', 'Jammu Wing', 'HUDD J&K UT']
export const NOTICE_TYPES = ['Tender', 'EoI', 'Circular', 'Notice', 'Registration']
export const LEADER_GROUPS = ['Dignitary', 'Director']

export const defaultNotices = [
  { id: 'n1', wing: 'Srinagar Wing', type: 'Tender', date: '2026-11-15', isNew: true, ticker: false, file: '', link: '',
    title: 'e-NIT for Supply of Precast Concrete Paver Blocks & Kerb Stones for Urban Development Works in Srinagar' },
  { id: 'n2', wing: 'Jammu Wing', type: 'EoI', date: '2026-11-10', isNew: false, ticker: false, file: '', link: '',
    title: 'Expression of Interest (EoI) for Skill Development Training Batch in Earthquake-Resistant Masonry at Jammu' },
  { id: 'n3', wing: 'HUDD J&K UT', type: 'Circular', date: '2026-10-20', isNew: false, ticker: false, file: '', link: '',
    title: 'Revised Schedule of Rates (SoR) for Eco-Friendly & Prefabricated Building Components across UT of J&K' },
  { id: 'n4', wing: 'HUDD J&K UT', type: 'Notice', date: '2026-11-05', isNew: false, ticker: true, file: '', link: '',
    title: 'Empanelment of Architects & Structural Engineers for Sustainable Housing Projects in J&K UT' },
  { id: 'n5', wing: 'Srinagar Wing', type: 'Registration', date: '2026-11-01', isNew: false, ticker: true, file: '', link: '',
    title: 'Registration open for Mason & Artisan Skill Upgradation Programme' },
]

export const defaultLeadership = [
  { id: 'l1', group: 'Dignitary', name: 'Shri Manoj Sinha', role: "Hon'ble Lieutenant Governor", org: 'Union Territory of J&K', wing: '', email: '', photo: '/images/leader-manoj-sinha.jpg', photoCredit: 'Photo: J&K Raj Bhavan (GODL-India)' },
  { id: 'l2', group: 'Dignitary', name: 'Shri Omar Abdullah', role: "Hon'ble Chief Minister", org: 'Union Territory of J&K', wing: '', email: '', photo: '/images/leader-omar-abdullah.jpg', photoCredit: "Photo: Prime Minister's Office / PIB (GODL-India)" },
  { id: 'l3', group: 'Dignitary', name: 'Dr. Sajjan Singh Yadav, IAS', role: 'Chief Secretary', org: 'Government of J&K UT', wing: '', email: '', photo: '/images/leader-sajjan-singh-yadav.jpg', photoCredit: 'Photo courtesy: PSU Watch' },
  { id: 'l4', group: 'Dignitary', name: 'Ms. Mandeep Kaur, IAS', role: 'Commissioner / Secretary', org: 'Housing & Urban Development Dept., J&K UT', wing: '', email: '', photo: '/images/leader-mandeep-kaur.jpg', photoCredit: 'Photo courtesy: WikiIAS' },
  { id: 'l5', group: 'Director', name: 'Ar. Kafeel Ahmed Ferozi', role: 'Director, Building Centre Srinagar', org: 'Housing & Urban Development Department, Government of Jammu & Kashmir', wing: 'Srinagar Wing', email: 'director-bcsgr@jk.gov.in', photo: '' },
  { id: 'l6', group: 'Director', name: 'Ar. Satish Chander Bhagat', role: 'Director, Building Centre Jammu', org: 'Housing & Urban Development Department, Government of Jammu & Kashmir', wing: 'Jammu Wing', email: 'director-bcjmu@jk.gov.in', photo: '' },
]

export const FUNCTIONS = [
  ['Production of cost-effective building components', 'Interlocking paver blocks, hollow load-bearing blocks, precast RCC lintels, ferro-cement roofing channels and kerb stones.'],
  ['Architectural & engineering consultancy', 'Turnkey planning, structural design and execution of civic amenities, urban parks, community halls and public housing under HUDD schemes.'],
  ['Artisan & mason skill upgradation', 'Hands-on certification for local masons, bar-benders, carpenters and plumbers in disaster-safe construction practices.'],
]

Object.assign(defaultSettings, {
  srinagarAddress: 'Building Centre Complex, Sanat Nagar / Bemina, Srinagar, J&K – 190005',
  srinagarEmail: 'director-bcsgr@jk.gov.in',
  jammuAddress: 'Building Centre Complex, Roop Nagar / Bahu Plaza, Jammu, J&K – 180013',
  jammuEmail: 'director-bcjmu@jk.gov.in',
  portals: 'J&K UT Official Portal | https://jk.gov.in\nHousing & Urban Development Dept. | https://jkhudd.gov.in\nJ&K e-Procurement Portal | https://jktenders.gov.in\nHUDCO | https://www.hudco.org.in',
})
