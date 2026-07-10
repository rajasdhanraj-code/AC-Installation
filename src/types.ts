export type Page =
  | 'home'
  | 'about'
  | 'services'
  | 'service-areas'
  | 'gallery'
  | 'testimonials'
  | 'faq'
  | 'contact'
  | 'privacy'
  | 'terms';

export interface ServiceItem {
  id: string;
  title: string;
  category: 'repair' | 'installation' | 'cleaning' | 'hvac' | 'duct' | 'heating';
  shortDesc: string;
  longDesc: string;
  benefits: string[];
  imageUrl: string;
  isPopular?: boolean;
}

export interface ReviewItem {
  id: string;
  author: string;
  rating: number;
  date: string;
  text: string;
  avatarUrl?: string;
  isGoogleVerified: boolean;
}

export interface FAQItem {
  question: string;
  answer: string;
  category: 'repair' | 'installation' | 'pricing' | 'general' | 'hvac' | 'cleaning';
}

export interface ServiceArea {
  name: string;
  zipCode?: string;
  deliveryTime: string; // e.g., "Within 45 mins"
  status: 'active' | 'busy';
}

export interface BookingData {
  name: string;
  phone: string;
  service: string;
  area: string;
  date: string;
  message?: string;
}
