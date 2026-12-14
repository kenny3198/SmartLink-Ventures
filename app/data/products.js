/**
 * Formats a number into Nigerian Naira currency string (e.g., ₦1,450,000)
 * @param {number} amount
 * @returns {string}
 */
export function formatNaira(amount) {
  return `₦${Number(amount).toLocaleString('en-NG')}`;
}

export const categories = [
  {
    id: 'laptops',
    name: 'Laptops',
    filterKey: 'Laptops',
    count: '42 Products',
    image:
      'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 'phones',
    name: 'Phones',
    filterKey: 'Phones',
    count: '68 Products',
    image:
      'https://images.unsplash.com/photo-1592750475338-74b7b21085ab?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 'chargers',
    name: 'Chargers',
    filterKey: 'Chargers',
    count: '54 Products',
    image:
      'https://images.unsplash.com/photo-1583863788434-e58a36330cf0?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 'power-banks',
    name: 'Power Banks',
    filterKey: 'Accessories',
    count: '31 Products',
    image:
      'https://images.unsplash.com/photo-1609091839311-d5365f9ff1c5?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 'earbuds',
    name: 'Earbuds',
    filterKey: 'Accessories',
    count: '39 Products',
    image:
      'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 'phone-cases',
    name: 'Phone Cases',
    filterKey: 'Accessories',
    count: '95 Products',
    image:
      'https://images.unsplash.com/photo-1601593346740-925612772716?auto=format&fit=crop&w=600&q=80',
  },
];

export const products = [
  {
    id: 1,
    name: 'Apple MacBook Air M2 (13.6-inch, 8GB RAM, 256GB SSD)',
    category: 'Laptops',
    price: 1480000,
    oldPrice: 1750000,
    rating: 4.9,
    image:
      'https://images.unsplash.com/photo-1611186871348-b1ce696e52c9?auto=format&fit=crop&w=800&q=80',
    badge: '-15%',
  },
  {
    id: 2,
    name: 'iPhone 15 Pro Max 256GB - Natural Titanium (Factory Unlocked)',
    category: 'Phones',
    price: 1690000,
    oldPrice: 1890000,
    rating: 4.9,
    image:
      'https://images.unsplash.com/photo-1695048133142-1a20484d2569?auto=format&fit=crop&w=800&q=80',
    badge: 'Best Seller',
  },
  {
    id: 3,
    name: 'Anker 735 GaNPrime 65W 3-Port Fast Wall Charger (UK Plug)',
    category: 'Chargers',
    price: 48500,
    oldPrice: 62000,
    rating: 4.8,
    image:
      'https://images.unsplash.com/photo-1583863788434-e58a36330cf0?auto=format&fit=crop&w=800&q=80',
    badge: '-22%',
  },
  {
    id: 4,
    name: 'Oraimo PowerBox 300 30,000mAh 22.5W Fast Charging Power Bank',
    category: 'Accessories',
    price: 36000,
    oldPrice: 45000,
    rating: 4.7,
    image:
      'https://images.unsplash.com/photo-1609091839311-d5365f9ff1c5?auto=format&fit=crop&w=800&q=80',
    badge: '-20%',
  },
  {
    id: 5,
    name: 'HP EliteBook 840 G8 Core i7 11th Gen (16GB RAM, 512GB SSD)',
    category: 'Laptops',
    price: 785000,
    oldPrice: 920000,
    rating: 4.8,
    image:
      'https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?auto=format&fit=crop&w=800&q=80',
    badge: '-15%',
  },
  {
    id: 6,
    name: 'Samsung Galaxy S24 Ultra 512GB - Titanium Gray (Dual Nano SIM)',
    category: 'Phones',
    price: 1620000,
    oldPrice: 1850000,
    rating: 4.9,
    image:
      'https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?auto=format&fit=crop&w=800&q=80',
    badge: 'Hot Deal',
  },
  {
    id: 7,
    name: 'Apple AirPods Pro (2nd Generation) with MagSafe USB-C Case',
    category: 'Accessories',
    price: 345000,
    oldPrice: 395000,
    rating: 4.9,
    image:
      'https://images.unsplash.com/photo-1606220588913-b3aacb4d2f46?auto=format&fit=crop&w=800&q=80',
    badge: '-13%',
  },
  {
    id: 8,
    name: 'Apple 20W USB-C Power Adapter + 2m Braided Type-C Cable Bundle',
    category: 'Chargers',
    price: 32000,
    oldPrice: 42000,
    rating: 4.7,
    image:
      'https://images.unsplash.com/photo-1615526675159-e248c3021d3f?auto=format&fit=crop&w=800&q=80',
    badge: '-24%',
  },
  {
    id: 9,
    name: 'Dell XPS 13 Plus 9320 OLED Touch (Core i7, 16GB, 1TB SSD)',
    category: 'Laptops',
    price: 1590000,
    oldPrice: 1820000,
    rating: 4.8,
    image:
      'https://images.unsplash.com/photo-1593642632823-8f785ba67e45?auto=format&fit=crop&w=800&q=80',
    badge: '-13%',
  },
  {
    id: 10,
    name: 'Samsung Galaxy A55 5G (8GB RAM, 256GB ROM) - Awesome Navy',
    category: 'Phones',
    price: 565000,
    oldPrice: 640000,
    rating: 4.6,
    image:
      'https://images.unsplash.com/photo-1598327105666-5b89351aff97?auto=format&fit=crop&w=800&q=80',
    badge: '-12%',
  },
  {
    id: 11,
    name: 'Spigen MagSafe Armor Shockproof Case for iPhone 15 Pro Max',
    category: 'Accessories',
    price: 24500,
    oldPrice: 32000,
    rating: 4.8,
    image:
      'https://images.unsplash.com/photo-1601593346740-925612772716?auto=format&fit=crop&w=800&q=80',
    badge: '-23%',
  },
  {
    id: 12,
    name: 'Ugreen Nexode 100W 4-Port GaN Laptop & Phone Fast Charger',
    category: 'Chargers',
    price: 72000,
    oldPrice: 89000,
    rating: 4.9,
    image:
      'https://images.unsplash.com/photo-1612815154858-60aa4c59eaa6?auto=format&fit=crop&w=800&q=80',
    badge: '-19%',
  },
];

export const dealProduct = {
  id: 101,
  name: 'Sony WH-1000XM5 Wireless Noise Cancelling Headphones + Hard Travel Case',
  category: 'Accessories',
  price: 425000,
  oldPrice: 560000,
  rating: 4.9,
  soldPercentage: 75,
  soldCount: 45,
  totalStock: 60,
  image:
    'https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?auto=format&fit=crop&w=900&q=80',
  badge: 'Save ₦135,000',
};