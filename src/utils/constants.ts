import { getCategoryImage } from './images';

export const CATEGORIES = [
  {
    id: 'cadet-uniforms',
    name: 'Cadet Uniforms',
    slug: 'cadet-uniforms',
    description: 'Complete uniform sets for military cadets',
    imageUrl: getCategoryImage('cadet-uniforms'),
    subcategories: ['Dress Uniforms', 'Field Uniforms', 'Training Uniforms'],
  },
  {
    id: 'police-uniforms',
    name: 'Police Uniforms',
    slug: 'police-uniforms',
    description: 'Professional police and law enforcement uniforms',
    imageUrl: getCategoryImage('police-uniforms'),
    subcategories: ['Patrol Uniforms', 'Dress Blues', 'Tactical Uniforms'],
  },
  {
    id: 'tactical-outerwear',
    name: 'Tactical Outerwear',
    slug: 'tactical-outerwear',
    description: 'Durable tactical jackets and outerwear',
    imageUrl: getCategoryImage('tactical-outerwear'),
    subcategories: ['Tactical Jackets', 'Rain Gear', 'Winter Coats'],
  },
  {
    id: 'boots-footwear',
    name: 'Boots & Footwear',
    slug: 'boots-footwear',
    description: 'Military and tactical boots for all conditions',
    imageUrl: getCategoryImage('boots-footwear'),
    subcategories: ['Combat Boots', 'Dress Shoes', 'Tactical Boots'],
  },
  {
    id: 'headwear',
    name: 'Headwear',
    slug: 'headwear',
    description: 'Military caps, berets, and tactical headwear',
    imageUrl: getCategoryImage('headwear'),
    subcategories: ['Military Caps', 'Berets', 'Tactical Hats'],
  },
  {
    id: 'rank-insignia',
    name: 'Rank Insignia & Patches',
    slug: 'rank-insignia',
    description: 'Official rank insignia and unit patches',
    imageUrl: getCategoryImage('rank-insignia'),
    subcategories: ['Rank Insignia', 'Unit Patches', 'Name Tapes'],
  },
  {
    id: 'belts-holsters',
    name: 'Belts & Holsters',
    slug: 'belts-holsters',
    description: 'Duty belts and tactical holsters',
    imageUrl: getCategoryImage('belts-holsters'),
    subcategories: ['Duty Belts', 'Tactical Holsters', 'Belt Accessories'],
  },
  {
    id: 'training-accessories',
    name: 'Training Accessories',
    slug: 'training-accessories',
    description: 'Essential training and field accessories',
    imageUrl: getCategoryImage('training-accessories'),
    subcategories: ['Field Gear', 'Training Equipment', 'Accessories'],
  },
  {
    id: 'formal-dress',
    name: 'Formal Dress Uniform Items',
    slug: 'formal-dress',
    description: 'Formal dress uniform components and accessories',
    imageUrl: getCategoryImage('formal-dress'),
    subcategories: ['Dress Shirts', 'Formal Accessories', 'Ceremonial Items'],
  },
  {
    id: 'clearance',
    name: 'Clearance',
    slug: 'clearance',
    description: 'Discounted military and tactical gear',
    imageUrl: getCategoryImage('clearance'),
    subcategories: ['Uniforms', 'Accessories', 'Footwear'],
  },
];

export const PAYMENT_METHODS = [
  {
    id: 'esewa',
    name: 'eSewa',
    type: 'esewa' as const,
    icon: '💳',
    description: 'Pay securely with your eSewa digital wallet',
  },
  {
    id: 'khalti',
    name: 'Khalti',
    type: 'khalti' as const,
    icon: '📱',
    description: 'Quick payment through Khalti digital wallet',
  },
  {
    id: 'card',
    name: 'Credit/Debit Card',
    type: 'card' as const,
    icon: '💳',
    description: 'Pay with your credit or debit card',
  },
  {
    id: 'cod',
    name: 'Cash on Delivery',
    type: 'cod' as const,
    icon: '💵',
    description: 'Pay when your order is delivered',
  },
];

export const SORT_OPTIONS = [
  { value: 'featured', label: 'Featured' },
  { value: 'price_low', label: 'Price: Low to High' },
  { value: 'price_high', label: 'Price: High to Low' },
  { value: 'newest', label: 'Newest First' },
  { value: 'rating', label: 'Best Rating' },
  { value: 'name', label: 'Name A-Z' },
];

export const SIZES = ['XS', 'S', 'M', 'L', 'XL', 'XXL', 'XXXL'];

export const COLORS = [
  'Black',
  'Navy',
  'Olive Drab',
  'Khaki',
  'Woodland Camo',
  'Desert Tan',
  'White',
  'Gray',
];

export const DEMO_CREDENTIALS = {
  customer: {
    email: 'customer@thecadetshop.com',
    password: 'Cadet1234',
  },
  admin: {
    email: 'admin@thecadetshop.com',
    password: 'Admin1234',
  },
};

export const SHIPPING_METHODS = [
  {
    id: 'standard',
    name: 'Standard Shipping',
    description: '5-7 business days',
    price: 9.99,
  },
  {
    id: 'express',
    name: 'Express Shipping',
    description: '2-3 business days',
    price: 19.99,
  },
  {
    id: 'overnight',
    name: 'Overnight Shipping',
    description: 'Next business day',
    price: 39.99,
  },
];

export const TAX_RATE = 0.08; // 8% tax rate