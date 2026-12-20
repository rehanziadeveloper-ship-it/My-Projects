export interface DestinationPackage {
  id: string;
  country: string;
  cities: string;
  title: string;
  duration: string;
  samplePricePkr: number;
  hotelTier: '4-Star' | '5-Star' | '4-Star & 5-Star';
  visaIncluded: boolean;
  visaType: string;
  highlights: string[];
  imageUrl: string;
  badge: string;
}

export interface ServiceItem {
  id: string;
  name: string;
  details: string;
  iconName: string;
}

export interface VisaDocItem {
  id: string;
  label: string;
  verified: boolean;
}

export type InquiryStage =
  | 'New Inquiry'
  | 'Quote Sent'
  | 'Visa Processing'
  | 'Booked'
  | 'Completed';

export type LeadPriority = 'Hot' | 'Warm' | 'Standard';

export interface ChatMessage {
  role: 'user' | 'assistant';
  content: string;
  timestamp: string;
}

export interface TravelInquiry {
  id: string;
  refCode: string;
  customerName: string;
  phone: string;
  source: 'Web AI Concierge' | 'WhatsApp AI' | 'Office Walk-In';
  destination: string;
  travelers: number;
  travelDates: string;
  budgetPkr: string;
  visaNeeded: boolean;
  stage: InquiryStage;
  priority: LeadPriority;
  notes: string;
  visaDocs: VisaDocItem[];
  chatTranscript: ChatMessage[];
  createdAt: string;
  updatedAt: string;
}

export const COMPANY_INFO = {
  name: 'KeepTravel International',
  shortName: 'keep.travel',
  tagline: 'Licensed & IATA-Registered Travel Agency',
  experience: '10+ Years',
  happyTravelers: '5,000+',
  rating: '4.9 ★',
  officeAddress: 'Umair Plaza, 6th Road, Block A, Satellite Town, Rawalpindi, Pakistan',
  officeHours: 'Monday–Saturday, 10:00 AM–7:00 PM',
  supportHours: '24/7 WhatsApp & Phone Support',
  demoPhone: '+92 300 0000000 (Demo)',
  demoEmail: 'info@keeptravel-demo.pk',
  mission:
    "To deliver exceptional, hassle-free international travel experiences that create lifelong memories at prices that respect customers' budgets.",
};

export const DESTINATIONS: DestinationPackage[] = [
  {
    id: 'azerbaijan-baku',
    country: 'Azerbaijan',
    cities: 'Baku & Shahdag',
    title: 'Baku Heritage & Caspian Escape',
    duration: '5 Days / 4 Nights',
    samplePricePkr: 185000,
    hotelTier: '4-Star',
    visaIncluded: true,
    visaType: 'E-Visa (3–5 Working Days)',
    highlights: [
      'Return Air Ticket & Airport Transfers',
      'Baku Old City, Flame Towers & Nizami Street',
      'Absheron Peninsula & Gobustan Day Tour',
      'Bilingual Guided Sightseeing & Breakfast',
    ],
    imageUrl:
      'https://images.unsplash.com/photo-1596306499317-8490232098fa?auto=format&fit=crop&w=900&q=80',
    badge: 'Most Popular',
  },
  {
    id: 'uae-dubai',
    country: 'UAE',
    cities: 'Dubai & Abu Dhabi',
    title: 'Dubai Luxury & Desert Safari',
    duration: '5 Days / 4 Nights',
    samplePricePkr: 215000,
    hotelTier: '4-Star & 5-Star',
    visaIncluded: true,
    visaType: 'UAE Tourist Visa (30 Days)',
    highlights: [
      'Burj Khalifa 124th Floor & Dubai Mall',
      'Premium Red Dunes Desert Safari + BBQ Dinner',
      'Marina Dhow Cruise & Airport Pickup/Drop',
      'Optional Abu Dhabi Sheikh Zayed Mosque Tour',
    ],
    imageUrl:
      'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=900&q=80',
    badge: 'Family Favorite',
  },
  {
    id: 'turkey-istanbul',
    country: 'Turkey',
    cities: 'Istanbul & Cappadocia',
    title: 'Istanbul & Cappadocia Grand Tour',
    duration: '7 Days / 6 Nights',
    samplePricePkr: 365000,
    hotelTier: '4-Star & 5-Star',
    visaIncluded: false,
    visaType: 'Sticker Visa Assistance Included',
    highlights: [
      'Hagia Sophia, Blue Mosque & Bosphorus Cruise',
      'Cappadocia Hot Air Balloon Sunrise View',
      'Domestic Flight Istanbul ↔ Cappadocia',
      'Personally Vetted Boutique & 5-Star Hotels',
    ],
    imageUrl:
      'https://images.unsplash.com/photo-1524231757912-21f4fe3a7200?auto=format&fit=crop&w=900&q=80',
    badge: 'Best Seller',
  },
  {
    id: 'uzbekistan-silkroad',
    country: 'Uzbekistan',
    cities: 'Tashkent & Samarkand',
    title: 'Silk Road Heritage Discovery',
    duration: '6 Days / 5 Nights',
    samplePricePkr: 245000,
    hotelTier: '4-Star',
    visaIncluded: true,
    visaType: 'E-Visa Assistance Included',
    highlights: [
      'Registan Square & Amir Timur Mausoleum',
      'Afrosiyob High-Speed Bullet Train Transfer',
      'Chorsu Bazaar & Tashkent City Tour',
      'Halal-Friendly Dining & Bilingual Guide',
    ],
    imageUrl:
      'https://images.unsplash.com/photo-1580910051074-3eb694886505?auto=format&fit=crop&w=900&q=80',
    badge: 'Cultural Gem',
  },
  {
    id: 'malaysia-kl',
    country: 'Malaysia',
    cities: 'Kuala Lumpur & Langkawi',
    title: 'Malaysia Twin-City Tropical Retreat',
    duration: '6 Days / 5 Nights',
    samplePricePkr: 260000,
    hotelTier: '4-Star & 5-Star',
    visaIncluded: true,
    visaType: 'Malaysia E-Visa Included',
    highlights: [
      'Petronas Twin Towers & Batu Caves Tour',
      'Genting Highlands Cable Car Experience',
      'Langkawi Island Hopping & SkyCab',
      'Private Airport & Intercity Transfers',
    ],
    imageUrl:
      'https://images.unsplash.com/photo-1596422846543-75c6fc197f07?auto=format&fit=crop&w=900&q=80',
    badge: 'Honeymoon Pick',
  },
  {
    id: 'thailand-phuket',
    country: 'Thailand',
    cities: 'Bangkok & Phuket',
    title: 'Thailand Islands & City Escape',
    duration: '6 Days / 5 Nights',
    samplePricePkr: 275000,
    hotelTier: '4-Star',
    visaIncluded: false,
    visaType: 'Thailand Sticker/E-Visa Guidance',
    highlights: [
      'Phi Phi Island Speedboat & Snorkeling Tour',
      'Chao Phraya Dinner Cruise in Bangkok',
      'Patong Beach & Coral Island Excursion',
      '4-Star Resort Stay with Daily Breakfast',
    ],
    imageUrl:
      'https://images.unsplash.com/photo-1552465011-b4e21bf6e79a?auto=format&fit=crop&w=900&q=80',
    badge: 'Island Escape',
  },
  {
    id: 'georgia-tbilisi',
    country: 'Georgia',
    cities: 'Tbilisi & Gudauri',
    title: 'Caucasus Mountains & Tbilisi',
    duration: '5 Days / 4 Nights',
    samplePricePkr: 235000,
    hotelTier: '4-Star',
    visaIncluded: false,
    visaType: 'Georgia E-Visa Guidance',
    highlights: [
      'Tbilisi Old Town & Narikala Cable Car',
      'Gudauri & Kazbegi Mountain Day Trip',
      'Private Chauffeur-Driven SUV Transport',
      'Curated Halal & Local Dining Spots',
    ],
    imageUrl:
      'https://images.unsplash.com/photo-1565008576549-57569a49371d?auto=format&fit=crop&w=900&q=80',
    badge: 'Scenic Alps',
  },
  {
    id: 'egypt-cairo',
    country: 'Egypt',
    cities: 'Cairo & Sharm El Sheikh',
    title: 'Pyramids & Red Sea Expedition',
    duration: '7 Days / 6 Nights',
    samplePricePkr: 340000,
    hotelTier: '5-Star',
    visaIncluded: false,
    visaType: 'Egypt Visa Assistance Included',
    highlights: [
      'Great Pyramids of Giza & Sphinx Tour',
      'Grand Egyptian Museum & Nile Dinner Cruise',
      'Sharm El Sheikh Red Sea Resort Relaxation',
      'Professional Egyptologist Tour Guide',
    ],
    imageUrl:
      'https://images.unsplash.com/photo-1539768942893-daf53e448371?auto=format&fit=crop&w=900&q=80',
    badge: 'Bucket List',
  },
];

export const SERVICES: ServiceItem[] = [
  {
    id: 'tour-packages',
    name: 'Tour Packages',
    details: 'Group and private international tours across Asia, Central Asia & Middle East.',
    iconName: 'Globe',
  },
  {
    id: 'customized-tours',
    name: 'Customized Tours',
    details: 'Personalized itineraries tailored to your family, honeymoon, or corporate budget.',
    iconName: 'Sparkles',
  },
  {
    id: 'airline-tickets',
    name: 'Airline Tickets',
    details: 'IATA-accredited flight bookings, group fares & flexible date ticketing.',
    iconName: 'Plane',
  },
  {
    id: 'visa-assistance',
    name: 'Visa Assistance',
    details: 'Complete visa guidance, file preparation, and embassy application support.',
    iconName: 'FileCheck2',
  },
  {
    id: 'hotel-bookings',
    name: 'Hotel Bookings',
    details: 'Personally vetted 4-star and 5-star hotel accommodations worldwide.',
    iconName: 'Building2',
  },
  {
    id: 'airport-transfers',
    name: 'Airport Transfers',
    details: 'Reliable private airport pickup and drop-off at every destination.',
    iconName: 'CarFront',
  },
  {
    id: 'transportation',
    name: 'Transportation',
    details: 'Comfortable in-country intercity travel and private transport arrangements.',
    iconName: 'Bus',
  },
  {
    id: 'tour-guides',
    name: 'Tour Guides',
    details: 'Trained, professional bilingual tour guides for smooth sightseeing.',
    iconName: 'UserCheck',
  },
  {
    id: 'customer-support',
    name: 'Customer Support',
    details: '24/7 assistance through WhatsApp and phone before and during your trip.',
    iconName: 'Headphones',
  },
];

export const DEFAULT_VISA_DOCS = (destination: string): VisaDocItem[] => [
  { id: 'passport', label: 'Valid Passport (6+ Months Validity)', verified: false },
  { id: 'cnic', label: 'CNIC Copy (Front & Back)', verified: false },
  { id: 'photo', label: '2x Passport Size Photos (White BG)', verified: false },
  { id: 'bank', label: '6-Month Bank Statement & Maintenance Letter', verified: false },
  {
    id: 'employment',
    label: `${destination} Employment / Business Proof & FRC`,
    verified: false,
  },
];
