// Single source of truth for business facts, services and page copy.
// Facts come from the existing site (a1bullerautocollision.com). Anything not
// confirmed there is deliberately NOT included (see README "Unconfirmed items").
import { readFileSync } from 'node:fs';

const root = new URL('..', import.meta.url);
const json = (p) => JSON.parse(readFileSync(new URL(p, root), 'utf8'));
export const serviceData = json('data/services.json');
export const blogPosts = json('data/blog.json');

export const SITE = {
  name: 'A1 Buller Auto Collision',
  legalName: 'A1 Buller Auto Collision Ltd.',
  url: 'https://www.a1bullerautocollision.com',
  phone: '(604) 423-4524',
  phoneHref: 'tel:+16044234524',
  whatsapp: 'https://wa.me/16044234524?text=Hello%2C%20I%20want%20your%20A1%20Auto%20Buller%20services.',
  email: 'a1bullerautocollision@gmail.com',
  street: '7055 Buller Ave',
  city: 'Burnaby',
  region: 'BC',
  postal: 'V5J 4S1',
  geo: { lat: 49.21916, lng: -122.9779 },
  hours: 'Mon–Sat: 9:00 AM–6:00 PM',
  hoursSun: 'Sun: by appointment',
  map: 'https://www.google.com/maps/search/?api=1&query=7055%20Buller%20Ave%2C%20Burnaby%2C%20BC%20V5J%204S1',
  mapEmbed: 'https://www.google.com/maps?q=7055+Buller+Ave,+Burnaby,+BC+V5J+4S1&output=embed',
  facebook: 'https://facebook.com/a1bullerautocollision',
  instagram: 'https://instagram.com/a1bullerautocollision',
  areas: ['Burnaby', 'Vancouver', 'New Westminster', 'Richmond', 'Coquitlam'],
};

export const CERTS = [
  { id: 'icbc', name: 'ICBC Repair Network', short: 'ICBC', text: 'Repair-network participation that supports eligible claim handling, estimating, documentation, and repairs under current ICBC requirements.' },
  { id: 'icar', name: 'I-CAR Gold Class – Aluminum', short: 'I-CAR', text: 'Listed on I-CAR’s “Aluminum and Gold Class shops near you” locator. I-CAR is the industry’s collision-repair training body; Gold Class recognises role-relevant training across the shop.' },
  { id: 'dif', name: 'BC Designated Inspection Facility', short: 'DIF S20167', text: 'Authorised under Commercial Vehicle Safety and Enforcement (CVSE) to carry out vehicle safety inspections. Facility number S20167.' },
  { id: 'toyota', name: 'Toyota Certified Collision', short: 'Toyota', text: 'Approved procedures, OEM parts, and factory-standard repairs for Toyota and Lexus vehicles.' },
  { id: 'kia', name: 'Kia Certified Collision', short: 'Kia', text: 'Manufacturer-approved structural and refinishing work that protects your Kia warranty.' },
  { id: 'hyundai', name: 'Hyundai Certified Collision', short: 'Hyundai', text: 'OEM repair protocols and genuine parts for Hyundai and Genesis models.' },
  { id: 'nissan', name: 'Nissan Certified', short: 'Nissan', text: 'Factory-certified repairs using Nissan-approved repair procedures, genuine OEM parts, and advanced equipment to restore your vehicle to manufacturer standards.' },
  { id: 'aluminum', name: 'Aluminum Repair Certified', short: 'Aluminum Repair', text: 'Isolated aluminum bay, dedicated tooling, and welders trained for aluminum-bodied vehicles.' },
  { id: 'oec', name: 'OEC', short: 'OEC', text: 'Original Equipment Certified repairs using OEM parts, manufacturer-approved procedures, and advanced repair technology to ensure factory-quality results.' },
];

// Image map: swap a file here (or just replace the file) to change a slot.
export const IMG = {
  hero: '/assets/images/a1-buller-hero-final.webp',
  heroMid: '/assets/images/a1-buller-hero-final-1280.webp',
  heroMobile: '/assets/images/a1-buller-hero-final-mobile.webp',
  // HD stock photography (Unsplash licence) — illustrative, not A1 Buller jobs
  collision: '/assets/images/p-collision.webp',
  icbc: '/assets/images/p-icbc.webp',
  paint: '/assets/images/p-paint.webp',
  frame: '/assets/images/p-frame.webp',
  ev: '/assets/images/p-ev.webp',
  pdr: '/assets/images/p-pdr.webp',
  dent: '/assets/images/p-dent.webp',
  scratch: '/assets/images/p-scratch.webp',
  hail: '/assets/images/p-hail.webp',
  bumper: '/assets/images/p-bumper.webp',
  brakes: '/assets/images/p-brakes.webp',
  tires: '/assets/images/p-tires.webp',
  align: '/assets/images/p-align.webp',
  ac: '/assets/images/p-ac.webp',
  diag: '/assets/images/p-diag.webp',
  sanding: '/assets/images/p-sanding.webp',
  finish: '/assets/images/p-finish.webp',
  bay: '/assets/images/p-bay.webp',
  advisor: '/assets/images/p-advisor.webp',
  trim: '/assets/images/p-trim.webp',
  featureCar: '/assets/images/feature-red-car.webp',
  ctaCar: '/assets/images/cta-banner-car.webp',
  blogBody: '/assets/images/blog-auto-body.webp',
  blogInspect: '/assets/images/blog-inspection.webp',
  blogSteer: '/assets/images/blog-steering.webp',
  // legacy keys used by inner pages
  car: '/assets/images/p-collision.webp',
  tools: '/assets/images/p-bay.webp',
  polish: '/assets/images/p-scratch.webp',
};

// ---------------------------------------------------------------- services
const sd = serviceData;
const clean = (s) => s.replace(/ and a lifetime workmanship warranty/i, '');

export const SERVICES = [
  // Collision & structural
  { id: 'body', group: 'collision', name: 'Auto Body & Collision Repair', nav: 'Auto Body & Collision Repair', url: '/services/auto-body-repair/burnaby', icon: 'car', img: IMG.collision,
    short: 'Collision, dent, and panel repairs restored to pre-accident condition, with insurance claim support.', key: 'auto-body-repair' },
  { id: 'icbc', group: 'collision', name: 'ICBC Collision Repair', url: '/services/icbc-collision-repair/burnaby', icon: 'shield', img: IMG.icbc,
    short: 'ICBC Repair Network facility with a documented repair plan and clear updates.', key: 'icbc-collision-repair' },
  { id: 'paint', group: 'collision', name: 'Painting & Refinishing', url: '/auto-paint-repair', icon: 'spray', img: IMG.paint,
    short: 'Computerized colour matching and a downdraft spray booth for a factory-grade finish.' },
  { id: 'frame', group: 'collision', name: 'Frame Racking & Straightening', url: '/services/frame-racking/burnaby', icon: 'ruler', img: IMG.frame,
    short: 'Computerized laser measuring and unibody pulling that restore structural dimensions.', key: 'frame-racking' },
  { id: 'tesla', group: 'collision', name: 'Tesla & Aluminum Repair', url: '/services/tesla-aluminum-repair/burnaby', icon: 'bolt', img: IMG.ev,
    short: 'Dedicated aluminum bay, OEM-specific tooling and EV high-voltage safe handling.', key: 'tesla-aluminum-repair' },
  { id: 'pdr', group: 'collision', name: 'Paintless Dent Repair', url: '/paintless-dent-repair', icon: 'dent', img: IMG.pdr,
    short: 'Reshape suitable dents while preserving the original finish.' },
  { id: 'dent', group: 'collision', name: 'Car Dent Repair', url: '/car-dent-repair', icon: 'dent', img: IMG.dent,
    short: 'Door dings, parking-lot dents and creases, repaired and colour matched.' },
  { id: 'scratch', group: 'collision', name: 'Scratch Repair', url: '/scratch-repair', icon: 'scratch', img: IMG.scratch,
    short: 'From clear-coat marks to deep scratches, matched to depth and finish.' },
  { id: 'hail', group: 'collision', name: 'Hail Damage Repair', url: '/hail-damage-repair', icon: 'hail', img: IMG.hail,
    short: 'Multi-panel hail inspection with paintless or conventional repair planning.' },
  { id: 'bumper', group: 'collision', name: 'Bumper Repair', url: '/bumper-repair', icon: 'bumper', img: IMG.bumper,
    short: 'Cracks, scuffs, mounts and sensor-equipped bumpers, repaired where it is safe.' },
  // Mechanical
  { id: 'mech', group: 'mechanical', name: 'Mechanical Services', url: '/mechanical-services', icon: 'wrench', img: IMG.diag,
    short: 'Diagnostics, brakes, tires, alignment, A/C and maintenance under one roof.' },
  { id: 'brakes', group: 'mechanical', name: 'Brake Services', url: '/services/brake-repair/burnaby', icon: 'brake', img: IMG.brakes,
    short: 'Pads, rotors, fluid flushes and ABS diagnostics with a safety inspection.', key: 'brake-repair' },
  { id: 'tires', group: 'mechanical', name: 'Tire & Wheel Services', url: '/services/tire-services/burnaby', icon: 'tire', img: IMG.tires,
    short: 'Tire sales, road-force balancing, rotations and flat repair.', key: 'tire-services' },
  { id: 'align', group: 'mechanical', name: 'Wheel Alignment', url: '/services/wheel-alignment/burnaby', icon: 'align', img: IMG.align,
    short: 'Laser four-wheel alignment for camber, caster and toe.', key: 'wheel-alignment' },
  { id: 'ac', group: 'mechanical', name: 'Air Conditioning Services', url: '/services/ac-repair/burnaby', icon: 'snow', img: IMG.ac,
    short: 'Full diagnostics, leak detection and refrigerant recharge.', key: 'ac-repair' },
];
export const svc = (id) => SERVICES.find((s) => s.id === id);

// Detail ("service in Burnaby") pages built from the scraped existing content
export const DETAIL_PAGES = Object.entries(sd).map(([key, d]) => {
  const s = SERVICES.find((x) => x.key === key);
  const why = d.why.map((w) => (/lifetime workmanship/i.test(w) ? 'Clear estimate before work begins' : w));
  return {
    ...d, key, service: s, url: s.url, name: s.name,
    h1: s.name === 'Auto Body & Collision Repair' ? 'Auto Body & Collision Repair in Burnaby, BC' : `${key === 'frame-racking' ? 'Frame Racking & Straightening' : s.name} in Burnaby, BC`,
    intro: clean(d.intro), why,
    related: SERVICES.filter((x) => x.key && x.group === s.group && x.key !== key).slice(0, 3),
  };
});

// ------------------------------------------------------------ landing pages
const photoList = ['Photos help us prepare, but the final recommendation follows an in-person inspection.'];
export const LANDINGS = {
  '/auto-paint-repair': {
    title: 'Auto Paint Repair in Burnaby | A1 Buller Auto Collision',
    desc: 'Auto paint repair in Burnaby for scratches, chips, fading, and damaged clear coat, with computerized colour matching and controlled refinishing.',
    eyebrow: 'Burnaby · Downdraft Spray Booth', h1: 'Painting & Refinishing in Burnaby',
    lead: 'Scratches, chips, fading, and peeling clear coat — refinished with computerized colour matching so the repair blends with your original paint.',
    badges: ['Computerized colour match', 'Downdraft booth', 'Free estimate', 'Photo estimates'],
    why: [['Accurate colour match', 'We read your paint code and match the panel, accounting for age and sun fade — not just the factory formula.'], ['Clean booth finish', 'Refinishing happens in a downdraft spray booth, so the finish is smooth and free of dust.'], ['Scratches to full panels', 'From a single key scratch or stone chip to a complete resprayed panel — the same standard either way.'], ['Clear estimate first', 'Send a photo and we reply with a clear, no-obligation estimate — usually within one business day.']],
    form: ['Get your free paint repair estimate', 'Send a photo of the affected area and we will quote it — usually within one business day.', 'Tell us about the paint damage'],
    img: IMG.paint, imgAlt: 'Spray booth in a collision repair workshop',
    faqs: [['Do you match the colour exactly?', 'Technicians account for paint code, colour variant, age, finish and the surrounding panels, then blend so the repair sits naturally against the original paint.'], ['Does the whole panel need painting?', 'It depends on the damage, colour, panel, finish and repair method. The estimator explains the refinishing area after inspecting the vehicle.']],
    related: ['scratch', 'bumper', 'body'],
  },
  '/paintless-dent-repair': {
    title: 'Paintless Dent Repair Burnaby | A1 Buller Auto Collision',
    desc: 'Paintless dent repair in Burnaby for suitable door dings, shallow dents, and some hail damage. Send photos for an initial PDR assessment.',
    eyebrow: 'Dent assessment · Burnaby, BC', h1: 'Paintless Dent Repair in Burnaby',
    lead: 'When the paint and panel condition allow it, paintless dent repair can reshape a dent while preserving the original finish. Send photos for an initial assessment.',
    badges: ['Original paint preserved when suitable', 'Door dings', 'Minor dents', 'Photo assessment'],
    why: [['Repairability checked first', 'Panel access, paint condition, dent depth, creases, edges and previous repairs all affect whether PDR is appropriate.'], ['Original finish retained', 'A suitable PDR repair reshapes the metal without conventional filler and refinishing.'], ['Conventional repair when needed', 'Cracked paint, stretched metal, sharp creases or structural damage may require body repair and refinishing instead.'], ['Photos help with triage', 'Reflections and several angles help, but the final recommendation follows a hands-on inspection.']],
    form: ['Request a dent assessment', 'Send one wide photo and several angled close-ups so the dent shape and paint condition are easier to see.', 'Dent location and vehicle details'],
    panels: [{ h: 'Good PDR candidates', p: 'PDR is commonly considered for damage where the finish remains intact and the metal can be accessed and reshaped.', list: ['Shallow door dings', 'Minor parking-lot dents', 'Some hail dents', 'Flexible, unbroken paint', 'Panels without severe stretching'] }, { h: 'When conventional repair is better', p: 'Body repair may be more appropriate when paint is cracked, the panel is torn or heavily creased, metal is stretched, corrosion is present, or access is restricted.' }],
    faqs: [['Can every dent be repaired without paint?', 'No. The paint, dent shape, metal stretch, location, access and vehicle construction determine whether PDR is suitable.'], ['Can you assess a dent from a photo?', 'Photos can support an initial opinion, but reflections can hide low spots and damage. The final method should be confirmed in person.']],
    related: ['dent', 'hail', 'body'],
  },
  '/car-dent-repair': {
    title: 'Car Dent Repair in Burnaby | A1 Buller Auto Collision',
    desc: 'Car dent repair in Burnaby for door dings, creases, hail damage, and damaged paint. Send photos for a clear, no-obligation estimate.',
    eyebrow: 'Burnaby · ICBC Repair Network', h1: 'Car Dent Repair in Burnaby',
    lead: 'Door dings, parking-lot dents, creases and hail damage — repaired and refinished so the panel looks right again. Send photos for a free estimate.',
    badges: ['ICBC Repair Network', 'Free estimate', 'Colour matching', 'Photo estimates'],
    why: [['Paintless where possible', 'If the paint is not broken, we can reshape the metal — faster, and the factory finish stays untouched.'], ['Colour match', 'Computerized colour matching and a downdraft booth help refinished panels blend with the original paint.'], ['ICBC claims handled', 'We are part of the ICBC Repair Network, so one shop can discuss the claim and the repair with you.'], ['Clear, no-obligation quote', 'Send a couple of photos and we will come back with an estimate, usually within one business day.']],
    form: ['Get your free dent repair estimate', 'Send a photo of the damage and we will quote it — usually within one business day.', 'What happened?'],
    faqs: [['Can every dent be repaired without paint?', 'No. Paint condition, dent shape, metal stretch, location and access decide whether paintless repair is suitable. Otherwise conventional body repair and refinishing is used.'], ['Do you provide an estimate before work starts?', 'Yes. The visible damage is documented first, then the shop explains the repair plan and estimate. Hidden damage can sometimes only be found after disassembly.']],
    related: ['pdr', 'hail', 'bumper'],
  },
  '/scratch-repair': {
    title: 'Car Scratch Repair in Burnaby | A1 Buller Auto Collision',
    desc: 'Car scratch repair in Burnaby for scuffs, clear-coat marks, deep scratches, and damaged paint. Send photos for an initial assessment.',
    eyebrow: 'Paint and body repair · Burnaby, BC', h1: 'Car Scratch Repair in Burnaby',
    lead: 'From clear-coat marks to scratches that expose primer or metal, the right repair depends on depth, location, finish, and panel condition.',
    badges: ['Damage-depth assessment', 'Colour matching', 'Panel refinishing', 'Photo estimates'],
    why: [['Repair matched to depth', 'A surface transfer is treated differently from damage that penetrates colour, primer, or the underlying panel.'], ['Colour and finish evaluation', 'Technicians account for paint code, colour variant, age, finish, and surrounding panels.'], ['Corrosion risk considered', 'Scratches that expose metal should be assessed before moisture and road contamination lead to corrosion.'], ['Adjacent damage checked', 'Bumper or panel scratches can accompany cracks, dents, broken mounts, or sensor-area damage.']],
    form: ['Request a scratch repair estimate', 'Send a full-panel photo plus close views in natural light when possible.', 'Scratch location and vehicle details'],
    panels: [{ h: 'What affects the repair', p: 'The estimator considers more than the visible line.', list: ['Scratch depth and length', 'Panel material and shape', 'Paint type and colour', 'Dents, cracks, or torn bumper material', 'Previous repairs and corrosion'] }, { h: 'Why touch-up is not always enough', p: 'Touch-up can protect a small chip but may not create an even cosmetic finish on a long or deep scratch. Sanding, repair, primer, colour, and clear coat may be required.' }],
    faqs: [['How can I tell how deep a scratch is?', 'The visible colour and whether a fingernail catches can provide clues, but cleaning and inspection are the reliable way to identify the affected coating layers.'], ['Does the whole panel need painting?', 'It depends on the damage, colour, panel, finish, and repair method. The estimator should explain the refinishing area after inspecting the vehicle.']],
    img: IMG.polish, imgAlt: 'Technician polishing a vehicle panel',
    related: ['paint', 'bumper', 'dent'],
  },
  '/hail-damage-repair': {
    title: 'Hail Damage Repair in Burnaby | A1 Buller Auto Collision',
    desc: 'Hail damage repair in Burnaby for dented roofs, hoods, trunks, and panels. Send photos for an initial paintless or conventional repair assessment.',
    eyebrow: 'Hail dent assessment · Burnaby, BC', h1: 'Hail Damage Repair in Burnaby',
    lead: 'Hail can leave dozens of dents across the roof, hood, trunk, rails, and trim. We assess panel condition, paint damage, access, and the right repair method.',
    badges: ['PDR assessment', 'Paint condition check', 'Multi-panel inspection', 'Insurance information welcome'],
    why: [['Complete walk-around', 'Lighting and reflections help reveal dents that may be difficult to see in ordinary conditions.'], ['Panel-by-panel planning', 'Different areas of the same vehicle may need different repair methods based on access and damage severity.'], ['Glass and trim checked', 'A hail inspection should include mouldings, lamps, glass, roof rails, and other exterior parts.'], ['Claim details organized', 'If the damage is connected to an insurance claim, include the claim number and any instructions you received.']],
    form: ['Request a hail damage assessment', 'Send well-lit photos of the roof, hood, trunk, and both sides. Reflections across the panels help reveal dents.', 'Hail event and vehicle details'],
    panels: [{ h: 'Possible repair methods', p: 'Paintless dent repair may preserve the original finish where paint remains intact and the metal is repairable. Cracked paint, severe stretching, sharp damage, or inaccessible areas may need conventional body repair or panel replacement.' }, { h: 'What to document', p: 'Record the date and location of the event before cleaning or repairing the vehicle.', list: ['Wide photos of every affected side', 'Close photos using reflected light', 'Cracked glass or damaged lamps', 'Any paint chips or sharp creases', 'Claim number when applicable'] }],
    faqs: [['Can hail dents be fixed with paintless dent repair?', 'Many can, but suitability depends on paint condition, dent depth, metal stretch, access, and the number and location of dents.'], ['Should I wash the vehicle before an inspection?', 'A clean surface can make dents and paint damage easier to see, provided washing is safe and does not disturb broken glass or loose parts.']],
    related: ['pdr', 'dent', 'paint'],
  },
  '/bumper-repair': {
    title: 'Bumper Repair in Burnaby | A1 Buller Auto Collision',
    desc: 'Bumper repair in Burnaby for cracks, scuffs, damaged mounts, paint, and sensor-equipped bumpers. Send photos for a repair assessment.',
    eyebrow: 'Burnaby · ICBC Repair Network', h1: 'Bumper Repair in Burnaby',
    lead: 'Cracked, scuffed, or hanging bumper? We repair rather than replace wherever it is safe to, with a finish matched to the factory paint.',
    badges: ['Repair before replace', 'ICBC Repair Network', 'Sensor-aware', 'Free estimate'],
    why: [['Repair, not replace', 'Many plastic bumpers can be repaired and refinished. We will tell you honestly which yours needs.'], ['Scuffs blended', 'Computerized colour matching and a downdraft booth help the repaired area blend into the original paint.'], ['Sensors and cameras protected', 'Parking sensors, cameras, and radar units are removed, protected, and refitted so driver aids stay correctly positioned.'], ['Realistic timing', 'We will give you a realistic completion date up front, once the damage has been inspected.']],
    form: ['Get your free bumper repair quote', 'Send a photo of the bumper and we will quote it — usually within one business day.', 'What happened?'],
    faqs: [['Should a damaged bumper be repaired or replaced?', 'Many scuffs, small punctures, limited cracks and localized distortions can be repaired. Replacement may be recommended for major tears, damaged mounting points or distortion that prevents correct fit.'], ['Can damage hide behind the bumper cover?', 'Yes. The cover can spring back after impact while the absorber, reinforcement, brackets or sensors are damaged, which is why an in-person inspection matters.']],
    related: ['scratch', 'paint', 'body'],
  },
};

// --------------------------------------------------------------- home FAQ
export const HOME_FAQS = [
  ['What should I bring for an ICBC collision repair assessment?', 'Bring your claim number, vehicle registration details, and any photos or information about the incident. The shop can then inspect the damage and explain the repair process. Claim requirements can change, so also follow the current instructions from ICBC.'],
  ['How do I request an estimate?', 'Use the estimate form to send your vehicle details and photos of the damage, or call (604) 423-4524. The team can advise whether an in-person inspection is the right next step.'],
  ['Can photos show all collision damage?', 'No. Bumper covers, trim, panels and assemblies can hide damage, so an in-person inspection and sometimes disassembly are required for a complete repair plan. Photos help us prepare.'],
  ['How do you check for frame or structural damage?', 'The vehicle is measured against the manufacturer’s dimensions using a computerized measuring system, which produces a pre-repair report. After straightening, it is measured again to confirm the result.'],
  ['Can dents and scratches be repaired without repainting?', 'Sometimes. Paintless dent repair can suit shallow dents where the paint is intact and the metal is accessible. Cracked paint, stretched metal or deep scratches usually need body repair and refinishing.'],
  ['Why does aluminum or EV repair need dedicated equipment?', 'Aluminum reacts differently from steel and can be contaminated by steel dust. Dedicated tools and a separated work area help technicians follow the correct joining, measuring and corrosion-protection procedures.'],
  ['Do you offer mechanical services as well?', 'Yes. Brakes, tires and wheels, wheel alignment, A/C, engine diagnostics, and routine maintenance are available at the same Burnaby facility.'],
  ['What are your opening hours?', 'Monday to Saturday, 9:00 AM to 6:00 PM. Sunday is by appointment. Call (604) 423-4524 or send a request to arrange a time.'],
];

export const PROCESS = [
  ['Contact us', 'Tell us what happened. Call, message on WhatsApp or send photos through the estimate form.'],
  ['Inspection', 'Our team assesses the damage and documents what the repair involves.'],
  ['Repair', 'You receive a clear repair plan, and the appropriate work is carried out once you authorize it.'],
  ['Back on the road', 'The work is checked and explained before you collect your vehicle.'],
];

export const REPAIR_TYPES = ['Collision repair', 'ICBC claim repair', 'Dent repair', 'Paintless dent repair', 'Bumper repair', 'Scratch / paint repair', 'Hail damage', 'Frame / structural repair', 'Tesla / aluminum / EV repair', 'Brakes, tires or alignment', 'Other / not sure'];
