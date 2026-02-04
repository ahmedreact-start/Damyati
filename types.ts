
export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  category: 'Grills' | 'Starters' | 'Sandwiches' | 'Platters';
  image: string;
  popular?: boolean;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  content: string;
  rating: number;
  image: string;
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
}
