import { ServiceItem, ReviewItem, FAQItem, ServiceArea } from './types';

export const BRANDS = [
  { name: 'Daikin', logoUrl: 'https://images.unsplash.com/photo-1542282088-fe8426682b8f?auto=format&fit=crop&q=80&w=120' }, // premium mock brand references
  { name: 'LG' },
  { name: 'Samsung' },
  { name: 'Voltas' },
  { name: 'Blue Star' },
  { name: 'Carrier' },
  { name: 'Hitachi' },
  { name: 'Panasonic' },
  { name: 'Lloyd' },
  { name: 'Whirlpool' },
  { name: 'Godrej' },
  { name: 'Haier' },
  { name: 'IFB' },
  { name: 'O General' },
  { name: 'Mitsubishi' }
];

export const SERVICES: ServiceItem[] = [
  {
    id: 'ac-repair',
    title: 'AC Repair & Troubleshooting',
    category: 'repair',
    shortDesc: 'Expert diagnostic & repair of all AC models in Pune. Instant relief from cooling issues and noise.',
    longDesc: 'Our certified HVAC technicians diagnose and repair all AC brands. Whether your AC is blowing warm air, making strange noises, or leaking water, we have the right tools and original spare parts to fix it on the spot.',
    benefits: ['On-spot troubleshooting', 'Use of 100% original spare parts', '30-day service warranty', 'Highly skilled local technicians'],
    imageUrl: 'https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&q=80&w=600',
    isPopular: true
  },
  {
    id: 'emergency-ac-repair',
    title: 'Emergency AC Repair',
    category: 'repair',
    shortDesc: '24/7 emergency AC repair services across Pune. Get your cooling back in no time.',
    longDesc: 'AC breakdown in the middle of a hot Pune afternoon or night? Our emergency standby team is ready to deploy to your doorstep. We prioritize emergency calls to restore comfort as quickly as possible.',
    benefits: ['Response within 45 minutes', 'Available 24/7/365', 'No hidden emergency charges', 'Covers all major Pune suburbs'],
    imageUrl: '/Image1.jpg',
    isPopular: true
  },
  {
    id: 'same-day-repair',
    title: 'Same Day AC Repair',
    category: 'repair',
    shortDesc: 'Book before 4 PM and get guaranteed doorstep AC repair on the very same day.',
    longDesc: 'We understand that waiting for AC repair is uncomfortable. Our wide network of technicians across Pune enables us to offer guaranteed same-day doorstep repair visits to fix any air conditioner issue quickly.',
    benefits: ['Guaranteed same-day service', 'Flexible booking slots', 'Pre-visit call from technician', 'Quick turnaround time'],
    imageUrl: 'https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?auto=format&fit=crop&q=80&w=600'
  },
  {
    id: 'ac-installation',
    title: 'AC Installation (Split & Window)',
    category: 'installation',
    shortDesc: 'Professional, leak-free installation of brand new or old split and window ACs.',
    longDesc: 'Incorrect installation can reduce AC life by 50% and cause gas leaks. Our professionals ensure flawless copper pipe fitting, outdoor unit mounting, drainage routing, and initial testing for maximum cooling efficiency.',
    benefits: ['Vibration-free heavy duty brackets', 'Vacuuming of pipes to prevent future leaks', 'Perfect indoor unit leveling', 'Post-installation cleanup & demo'],
    imageUrl: '/AC Install.jpg',
    isPopular: true
  },
  {
    id: 'ac-uninstallation-shifting',
    title: 'AC Uninstallation & Shifting',
    category: 'installation',
    shortDesc: 'Safe dismantling, secure transit, and reinstallation of your AC from one place to another.',
    longDesc: 'Relocating your home or office in Pune? We provide complete AC shifting services. We safely pump down and save the refrigerant gas, uninstall the indoor and outdoor units, pack them carefully, transport, and reinstall them seamlessly.',
    benefits: ['Zero gas loss pump-down technique', 'Secure transit packaging', 'Includes both Split & Window ACs', 'Hassle-free single service booking'],
    imageUrl: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&q=80&w=600'
  },
  {
    id: 'ac-gas-filling',
    title: 'AC Gas Filling & Leak Fixes',
    category: 'repair',
    shortDesc: 'Identification of leaks, nitrogen testing, repair, and full refrigerant gas top-up.',
    longDesc: 'Is your AC running but not cooling? It might have low refrigerant gas due to micro-leaks. We do not just refill gas; we find the copper pipe leaks, braze them professionally, perform pressure testing, and then refill the precise gas (R32, R410, or R22).',
    benefits: ['Leak detection & repair first', 'Accurate gas charge using digital gauges', 'R32, R410A, and R22 eco-friendly gases', 'Improves AC cooling instantly'],
    imageUrl: 'https://images.unsplash.com/photo-1605647540924-852290f6b0d5?auto=format&fit=crop&q=80&w=600',
    isPopular: true
  },
  {
    id: 'water-leakage-repair',
    title: 'AC Water Leakage Repair',
    category: 'repair',
    shortDesc: 'Stop water dripping from your indoor unit instantly. Unclog drain lines and fix insulation.',
    longDesc: 'Water dripping down your bedroom wall can ruin paint and wallpaper. This is usually caused by a choked drain pipe, icy evaporator coils, or cracked drain trays. We flush the drain line with high-pressure air and solve leaks permanently.',
    benefits: ['Immediate response', 'Deep drain pipe flush', 'Replacement of worn-out insulation', 'Prevents wall paint damage'],
    imageUrl: '/Water.jpg'
  },
  {
    id: 'pcb-compressor-repair',
    title: 'PCB & Compressor Repair',
    category: 'repair',
    shortDesc: 'Advanced motherboard (PCB) repairing and compressor replacement services.',
    longDesc: 'Inverter ACs rely heavily on electronic PCBs (Motherboards) that can malfunction due to voltage fluctuations. We specialize in advanced chip-level PCB repair and professional compressor diagnosis, rebuilding, or replacement.',
    benefits: ['Chip-level electronic PCB repair', 'Genuine brand-matching compressors', 'Voltage & load testing', 'Cost-effective alternative to replacement'],
    imageUrl: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&q=80&w=600'
  },
  {
    id: 'ac-deep-jet-cleaning',
    title: 'AC Jet Cleaning & Deep Washing',
    category: 'cleaning',
    shortDesc: 'High-pressure water jet wash for deep cleaning of coils, filters, and blowers.',
    longDesc: 'Standard dry servicing only cleans surface dust. Our advanced AC Jet Service uses a specialized waterproof service jacket and a high-pressure power-washer to flush deep-seated mold, dirt, and bacteria from both indoor and outdoor coils.',
    benefits: ['Up to 40% improvement in cooling', 'Reduces monthly electricity bills', 'Removes stale odors and mold', 'Clean mess-free indoor operation'],
    imageUrl: 'https://images.unsplash.com/photo-1527689368864-3a821dbccc34?auto=format&fit=crop&q=80&w=600',
    isPopular: true
  },
  {
    id: 'annual-maintenance-amc',
    title: 'Annual Maintenance Contract (AMC)',
    category: 'cleaning',
    shortDesc: 'Year-round worry-free cooling with custom commercial and residential AC AMC.',
    longDesc: 'Keep your cooling systems running seamlessly with our annual maintenance contracts. Includes regular wet/dry servicing visits, unlimited emergency breakdown calls, priority service booking, and major discounts on spare parts.',
    benefits: ['Includes 2-4 wet/dry servicing visits', 'Priority 2-hour breakdown support', 'Saves money compared to individual visits', 'Extended life for all AC units'],
    imageUrl: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&q=80&w=600'
  },
  {
    id: 'hvac-systems',
    title: 'HVAC Solutions (Repair & Install)',
    category: 'hvac',
    shortDesc: 'Design, installation, and maintenance for Central ACs, VRF/VRV, and Cassette units.',
    longDesc: 'For showrooms, large offices, corporate hubs, and premium residences in Pune, we deliver complete HVAC solutions. From design blueprints to duct routing and VRF/VRV system integration, we ensure precise climate control.',
    benefits: ['Dedicated HVAC project manager', 'Custom duct layouts & thermal load calculation', 'Commissioning and balancing of air flows', 'Corporate AMC packages with SLA guarantees'],
    imageUrl: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&q=80&w=600'
  },
  {
    id: 'duct-cleaning-services',
    title: 'Duct Cleaning, Install & Repair',
    category: 'duct',
    shortDesc: 'Professional air duct cleaning and duct leak sealing for commercial premises.',
    longDesc: 'Clean ducts are crucial for healthy indoor air quality (IAQ) and system efficiency. We offer motorized rotary brush cleaning, vacuuming of air ducts, sanitization, and professional sheet-metal or canvas duct repair.',
    benefits: ['Improves indoor air purity', 'Removes commercial allergen buildups', 'Duct leak seal testing to save energy', 'Minimal disruption to business hours'],
    imageUrl: 'https://images.unsplash.com/photo-1605810230434-7631ac76ec81?auto=format&fit=crop&q=80&w=600'
  },
  {
    id: 'heating-system-repair',
    title: 'Heating System Installation & Repair',
    category: 'heating',
    shortDesc: 'Professional maintenance of heating modules, heat pumps, and hot-cold hybrid units.',
    longDesc: 'While Pune is famous for its warm weather, the winter nights require fully operational heating cycles and heat pumps. We install and repair hybrid hot-cold split systems, heavy-duty heater elements, and thermostat regulators.',
    benefits: ['Thermocouple & heating element replacement', 'Thermostat sensor calibration', 'Energy-efficiency audits', 'Safe electrical connection verification'],
    imageUrl: 'https://images.unsplash.com/photo-1517646287270-a5a9ca602e5c?auto=format&fit=crop&q=80&w=600'
  },
  {
    id: 'commercial-hvac',
    title: 'Commercial HVAC Contracting',
    category: 'hvac',
    shortDesc: 'Comprehensive climate control systems for offices, IT parks, retail, and hotels.',
    longDesc: 'As a trusted HVAC contractor in Pune, we serve commercial facilities, restaurants, banquet halls, and multi-story IT hubs in Hinjewadi, Kharadi, and PCMC. We deploy certified commercial technicians for high-tonnage chiller, VRF, and duct repair.',
    benefits: ['Compliance with national building codes', 'Energy audit & energy-saving recommendations', 'Scheduled non-intrusive night maintenance', 'Corporate invoice processing'],
    imageUrl: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=600'
  }
];

export const SERVICE_AREAS: ServiceArea[] = [
  { name: 'Shivajinagar', zipCode: '411005', deliveryTime: 'Doorstep in 30 mins', status: 'active' },
  { name: 'Baner', zipCode: '411045', deliveryTime: 'Doorstep in 45 mins', status: 'active' },
  { name: 'Aundh', zipCode: '411007', deliveryTime: 'Doorstep in 45 mins', status: 'active' },
  { name: 'Kothrud', zipCode: '411038', deliveryTime: 'Doorstep in 30 mins', status: 'active' },
  { name: 'Pashan', zipCode: '411008', deliveryTime: 'Doorstep in 45 mins', status: 'active' },
  { name: 'Wakad', zipCode: '411057', deliveryTime: 'Doorstep in 60 mins', status: 'active' },
  { name: 'Hinjewadi', zipCode: '411057', deliveryTime: 'Doorstep in 60 mins', status: 'active' },
  { name: 'Kharadi', zipCode: '411014', deliveryTime: 'Doorstep in 60 mins', status: 'active' },
  { name: 'Viman Nagar', zipCode: '411014', deliveryTime: 'Doorstep in 45 mins', status: 'active' },
  { name: 'Hadapsar', zipCode: '411028', deliveryTime: 'Doorstep in 60 mins', status: 'active' },
  { name: 'Magarpatta', zipCode: '411013', deliveryTime: 'Doorstep in 45 mins', status: 'active' },
  { name: 'Warje', zipCode: '411058', deliveryTime: 'Doorstep in 45 mins', status: 'active' },
  { name: 'Camp', zipCode: '411001', deliveryTime: 'Doorstep in 30 mins', status: 'active' },
  { name: 'Erandwane', zipCode: '411004', deliveryTime: 'Doorstep in 30 mins', status: 'active' },
  { name: 'Bavdhan', zipCode: '411021', deliveryTime: 'Doorstep in 45 mins', status: 'active' },
  { name: 'Koregaon Park', zipCode: '411001', deliveryTime: 'Doorstep in 45 mins', status: 'active' },
  { name: 'PCMC', zipCode: '411018', deliveryTime: 'Doorstep in 60 mins', status: 'active' }
];

export const REVIEWS: ReviewItem[] = [
  {
    id: 'rev-1',
    author: 'Amit Patil',
    rating: 5,
    date: '3 weeks ago',
    text: 'Excellent service, quality work and helpful staff. Highly recommend Shree Air Conditioner Services for AC repairs in Pune. They came within 40 minutes of calling, repaired the split AC water leak on the spot, and charged exactly what was quoted.',
    avatarUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=100',
    isGoogleVerified: true
  },
  {
    id: 'rev-2',
    author: 'Sneha Kulkarni',
    rating: 5,
    date: '2 weeks ago',
    text: 'Very professional and reliable. Strongly recommended. They did a fantastic split AC deep cleaning (Jet Service) at my flat in Shivajinagar. The cooling is incredibly fast now and the bad odor has completely gone.',
    avatarUrl: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=100',
    isGoogleVerified: true
  },
  {
    id: 'rev-3',
    author: 'Rahul Mehta',
    rating: 5,
    date: '1 month ago',
    text: 'A single phone call and they attended immediately. Our Samsung inverter AC had a PCB failure and zero cooling. The technician repaired the circuit board in a day and recharged R32 gas. Extremely professional work at a reasonable price.',
    avatarUrl: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=100',
    isGoogleVerified: true
  },
  {
    id: 'rev-4',
    author: 'Priya Sharma',
    rating: 5,
    date: '2 months ago',
    text: 'Excellent Daikin AC installation done in Kothrud. The copper piping was fitted neatly inside the casing and vacuuming was performed before starting. Standard agency quality work! Will definitely book again.',
    avatarUrl: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&q=80&w=100',
    isGoogleVerified: true
  },
  {
    id: 'rev-5',
    author: 'Rohan Deshmukh',
    rating: 5,
    date: '2 months ago',
    text: 'We hired them for commercial cassette AC repairs at our software firm in Hinjewadi. Outstanding performance, professional billing, on-time response, and genuine diagnosis. They saved us thousands in potential replacements.',
    avatarUrl: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=100',
    isGoogleVerified: true
  }
];

export const FAQS: FAQItem[] = [
  {
    category: 'pricing',
    question: 'How much does AC repair service cost in Pune?',
    answer: 'Our standard doorstep inspection/visiting charge is just ₹299, which is completely adjusted/waived off if you go ahead with the repair. AC Deep Jet Cleaning starts at ₹599, and Split AC installation starts at ₹1,199. All pricing is fully transparent with upfront quotes before work begins.'
  },
  {
    category: 'general',
    question: 'Do you provide emergency AC repair services in Pune?',
    answer: 'Yes! We offer 24/7 Emergency AC repair services across Pune, including Shivajinagar, Baner, Kothrud, Hinjewadi, and Kharadi. Our average response time for emergency calls is under 45 minutes.'
  },
  {
    category: 'installation',
    question: 'How long does AC installation take?',
    answer: 'A standard Split AC installation takes approximately 1.5 to 2 hours, while a Window AC installation takes about 45 to 60 minutes. This includes proper wall-mounting, core drilling, copper pipe layout, electrical connections, vacuuming, and complete testing.'
  },
  {
    category: 'repair',
    question: 'Do you repair Inverter AC motherboards (PCBs)?',
    answer: 'Absolutely. Inverter ACs have complex electronic PCBs that are prone to damage from voltage fluctuations. Our technicians are experts in chip-level PCB diagnostics and repairing, saving you from buying expensive new motherboard replacements.'
  },
  {
    category: 'repair',
    question: 'What are the charges for AC gas filling in Pune?',
    answer: 'AC gas filling charges depend on the AC tonnage (e.g., 1 Ton, 1.5 Ton, 2 Ton) and the type of refrigerant gas (R32, R410A, or R22). Our service starts from ₹1,800 and includes finding & fixing the copper pipe leaks, nitrogen testing, vacuuming, and fully filling the gas.'
  },
  {
    category: 'general',
    question: 'Which AC brands do you repair and service?',
    answer: 'We service and repair ALL major air conditioner brands including Daikin, Voltas, LG, Samsung, Blue Star, Carrier, Hitachi, Panasonic, Lloyd, Whirlpool, O General, Mitsubishi, Godrej, Haier, and IFB.'
  },
  {
    category: 'hvac',
    question: 'Do you offer Annual Maintenance Contracts (AMC) for homes & offices?',
    answer: 'Yes, we provide highly flexible and affordable AMC packages for both residential and commercial clients in Pune. Residential AMCs start at just ₹1,999/year and include unlimited breakdown visits and 2-4 wet/dry services.'
  },
  {
    category: 'general',
    question: 'How often should I get my air conditioner serviced?',
    answer: 'We highly recommend getting your AC serviced twice a year. An early summer dry/wet service ensures maximum cooling and removes allergens, and a post-monsoon maintenance clean helps keep the coils dust-free during the off-season, saving energy.'
  },
  {
    category: 'repair',
    question: 'Why is my AC running but not cooling the room?',
    answer: 'This is usually caused by: 1) Choked air filters or dirty condenser coils blocking airflow, 2) Low refrigerant gas due to a micro-leak, 3) A faulty compressor or starter capacitor, or 4) A faulty motherboard/sensor. Our ₹299 diagnostic visit will pin-point the exact issue.'
  },
  {
    category: 'repair',
    question: 'Why is water dripping from my indoor split AC unit?',
    answer: 'Indoor unit water leakage is almost always due to a clogged or choked condensate drain line, which backs up water and overflows the internal drain pan. It can also be due to poor pipe insulation or ice buildup. We can flush the drain line with high pressure and fix this in 15 minutes.'
  },
  {
    category: 'installation',
    question: 'Do you provide AC shifting and uninstallation?',
    answer: 'Yes, we offer comprehensive AC shifting services in Pune. We carefully pump down and save the existing refrigerant gas, dismantle both units safely, help package/transport them to your new location, and reinstall them with leak testing.'
  },
  {
    category: 'hvac',
    question: 'Do you work on commercial HVAC systems like Cassettes or VRF?',
    answer: 'Yes, commercial HVAC is one of our primary specializations. We service, repair, and install high-capacity Cassette ACs, Ductable ACs, VRV/VRF centralized systems, and chillers for offices, restaurants, retail shops, and IT buildings in Hinjewadi, Magarpatta, and Kharadi.'
  },
  {
    category: 'cleaning',
    question: 'What is the difference between normal service and AC Jet service?',
    answer: 'Normal service uses dry air or low pressure spray to clean basic filter dust. Our premium AC Jet Service uses high-pressure power washing with a specialized service jacket that collects all dirty water. It flushes out deep mold, fungi, soot, and mud from the deep metal fins, improving cooling by up to 40%.'
  },
  {
    category: 'pricing',
    question: 'Are there any hidden charges on your services?',
    answer: 'No, we believe in 100% transparent pricing. Our technician inspects the AC, explains the issue, and gives you a clear written quote before touching anything. You pay exactly what was agreed upon—no surprises.'
  },
  {
    category: 'repair',
    question: 'Do you provide any warranty on AC repairs?',
    answer: 'Yes, we stand behind our workmanship. We provide a 30-day warranty on our services and up to 90 days warranty on any original spare parts replaced by our team.'
  },
  {
    category: 'general',
    question: 'Are your technicians certified and verified?',
    answer: 'Yes, all our service technicians are background-verified, local experts with technical HVAC certification and minimum 5 years of field experience in repairing premium inverter AC brands.'
  },
  {
    category: 'hvac',
    question: 'Do you offer duct cleaning and duct sealing services?',
    answer: 'Yes, we provide professional duct cleaning, sanitization, and leak repair for commercial premises, restaurants, and central AC systems to ensure healthy indoor air quality and zero cold air wastage.'
  },
  {
    category: 'installation',
    question: 'Do you provide heavy-duty wall brackets for the outdoor unit?',
    answer: 'Yes, we supply premium, anti-rust powder-coated heavy-duty metal brackets for mounting the AC outdoor unit. These are engineered to eliminate vibration noise and handle up to 100 kg load safely.'
  },
  {
    category: 'repair',
    question: 'How do I know if my AC compressor is faulty?',
    answer: 'Common symptoms of a failing compressor include: 1) The indoor fan runs but there is no cooling at all, 2) A loud humming or screeching noise from the outdoor unit when starting, 3) The main circuit breaker (MCB) trips immediately when the AC compressor tries to turn on, 4) The outdoor unit fan spins but the compressor does not click on.'
  },
  {
    category: 'pricing',
    question: 'Can I book a service online?',
    answer: 'Yes! You can use our online "Book Service" or "Request Callback" form on this website, or click to chat with us instantly on WhatsApp at +91 91728 77559. We will confirm your slot within 10 minutes.'
  },
  {
    category: 'general',
    question: 'What are your working hours?',
    answer: 'Our standard working hours are from 8:00 AM to 9:00 PM, every day of the week. However, our emergency AC repair lines are open 24 hours a day, 7 days a week for urgent cooling breakdowns.'
  },
  {
    category: 'cleaning',
    question: 'Will AC servicing reduce my electricity bill?',
    answer: 'Yes, significantly. A dirty AC compressor and clogged filter have to work twice as hard to cool the same room, consuming up to 30% more electricity. Regular AC Jet washing removes this strain, dropping your monthly power bills immediately.'
  },
  {
    category: 'general',
    question: 'Where is your physical service center located in Pune?',
    answer: 'Our main office is located at S No. 281 Gala, Shashikant Building, Near Congress House Road, Shivajinagar, Pune, Maharashtra - 411005. From this central hub, we deploy mobile technician teams to all surrounding areas of Pune.'
  },
  {
    category: 'general',
    question: 'Do you accept online payments like UPI, GPay, or Paytm?',
    answer: 'Yes, we accept all payment methods including cash, Google Pay, PhonePe, Paytm, BHIM UPI, net banking, and debit/credit cards. We provide dynamic digital invoices on completion.'
  },
  {
    category: 'repair',
    question: 'Can you fix minor water leakage during a standard servicing?',
    answer: 'Yes, during our premium AC deep servicing, we routinely clear and clean the drainage pipe and trays. Minor water leakages are fixed as part of the service, with no additional charges.'
  }
];
