export const products = [
  {
    id: 'uae-001',
    name: 'Premium Travel Backpack',
    category: 'Bags',
    price: 129,
    oldPrice: 159,
    rating: 4.8,
    badge: 'Best Seller',
    stock: 25,
    image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=900&q=80',
    description: 'A clean, durable everyday backpack for work, study and travel across the UAE.'
  },
  {
    id: 'uae-002',
    name: 'Smart Desk Organizer',
    category: 'Office',
    price: 79,
    oldPrice: 99,
    rating: 4.7,
    badge: 'Popular',
    stock: 31,
    image: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=900&q=80',
    description: 'Minimal desktop organization for modern offices and home workspaces.'
  },
  {
    id: 'uae-003',
    name: 'Premium Home Storage Set',
    category: 'Home',
    price: 149,
    oldPrice: 179,
    rating: 4.9,
    badge: 'New',
    stock: 18,
    image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=900&q=80',
    description: 'Practical storage pieces designed for neat, modern UAE homes.'
  },
  {
    id: 'uae-004',
    name: 'Business Travel Pouch',
    category: 'Travel',
    price: 59,
    oldPrice: 69,
    rating: 4.6,
    badge: 'Value',
    stock: 40,
    image: 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&w=900&q=80',
    description: 'Compact storage for cables, cards and travel essentials.'
  },
  {
    id: 'uae-005',
    name: 'Executive Notebook Set',
    category: 'Office',
    price: 49,
    oldPrice: 59,
    rating: 4.8,
    badge: 'Trending',
    stock: 50,
    image: 'https://images.unsplash.com/photo-1517842645767-c639042777db?auto=format&fit=crop&w=900&q=80',
    description: 'Premium stationery for meetings, planning and daily notes.'
  },
  {
    id: 'uae-006',
    name: 'Everyday Utility Basket',
    category: 'Home',
    price: 89,
    oldPrice: 109,
    rating: 4.5,
    badge: 'Offer',
    stock: 22,
    image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=900&q=80',
    description: 'Simple and useful home storage for everyday organization.'
  }
];

export const categories = ['All', ...new Set(products.map((product) => product.category))];
