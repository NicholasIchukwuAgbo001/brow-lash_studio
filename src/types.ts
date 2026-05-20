export interface Service {
  id: string;
  name: string;
  category: 'threading-waxing' | 'tinting' | 'lashes' | 'facials' | 'body-wax' | 'henna';
  price: number;
  duration: string;
  description: string;
  image: string;
  popular?: boolean;
}

export interface Stylist {
  id: string;
  name: string;
  role: string;
  rating: number;
  reviews: number;
  image: string;
  specialty: string;
  bio: string;
}

export interface Testimonial {
  id: string;
  name: string;
  rating: number;
  text: string;
  service: string;
  date: string;
  image: string;
}

export interface FAQItem {
  question: string;
  answer: string;
  category: 'booking' | 'aftercare' | 'general';
}
