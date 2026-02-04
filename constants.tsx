
import { MenuItem, Testimonial } from './types';

export const MENU_ITEMS: MenuItem[] = [
  {
    id: '1',
    name: 'Iskandaron Lamb Chops',
    description: 'Our house specialty. Succulent Egyptian-style lamb chops marinated in a secret blend of 12 spices and grilled over natural charcoal.',
    price: 68,
    category: 'Grills',
    image: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&q=80&w=800',
    popular: true
  },
  {
    id: '2',
    name: 'Truffle-Infused Hummus',
    description: 'A modern twist on a classic. Velvety smooth chickpeas blended with premium tahini and a hint of white truffle oil.',
    price: 28,
    category: 'Starters',
    image: 'dnm.jpg',
    popular: true
  },
  {
    id: '3',
    name: 'Royal Mixed Grill',
    description: 'The ultimate feast: Lamb chops, beef kofta, shish taouk, meat arayes, and grilled quails. Served with house bread and dips.',
    price: 145,
    category: 'Platters',
    image: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&q=80&w=800',
    popular: true
  },
  {
    id: '4',
    name: 'Beirut Style Falafel',
    description: 'Ultra-crispy handmade falafel infused with fresh herbs, served with pickled turnip and zesty tarator sauce.',
    price: 22,
    category: 'Starters',
    image: 'crs.jpg'
  },
  {
    id: '5',
    name: 'Arayes Meat Grilled',
    description: 'Pita bread stuffed with spiced minced meat, grilled until crispy and juicy. A Karama favorite.',
    price: 35,
    category: 'Sandwiches',
    image: 'https://images.unsplash.com/photo-1626700051175-6818013e1d4f?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: '6',
    name: 'Egyptian Molokhia with Chicken',
    description: 'Authentic green soup served with roasted chicken and vermicelli rice. The soul of Egyptian dining.',
    price: 55,
    category: 'Platters',
    image: 'egp.jpg'
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: '1',
    name: 'Sarah Ahmed',
    role: 'Dubai Food Guide',
    content: 'The new Iskandaron branding matches the food quality perfectly. Still the best lamb chops in Dubai, now with an atmosphere to match.',
    rating: 5,
    image: 'https://i.pravatar.cc/150?u=sarah'
  },
  {
    id: '2',
    name: 'Michael Chen',
    role: 'Gastronomy Critic',
    content: 'Incredible value for a premium experience. The mixed grill platter is a masterclass in charcoal grilling.',
    rating: 5,
    image: 'https://i.pravatar.cc/150?u=michael'
  },
  {
    id: '3',
    name: 'Omar Khalil',
    role: 'Local Legend',
    content: 'I have been coming here for 20 years. The taste is exactly as I remember it from Cairo. Simply authentic.',
    rating: 5,
    image: 'https://i.pravatar.cc/150?u=omar'
  }
];
