
import React from 'react';
import { 
  Smartphone, 
  Monitor, 
  Watch, 
  Camera, 
  Headphones, 
  Gamepad,
  Truck,
  Headset,
  ShieldCheck
} from 'lucide-react';
import { Product, Category, NavItem } from './types';

export const NAV_ITEMS: NavItem[] = [
  { label: 'Home', href: '/' },
  { label: 'Contact', href: '/contact' },
  { label: 'About', href: '/about' },
  { label: 'Sign Up', href: '/signup' },
];

export const CATEGORIES: Category[] = [
  { id: '1', name: 'Phones', icon: 'Smartphone' },
  { id: '2', name: 'Computers', icon: 'Monitor' },
  { id: '3', name: 'SmartWatch', icon: 'Watch' },
  { id: '4', name: 'Camera', icon: 'Camera' },
  { id: '5', name: 'Headphones', icon: 'Headphones' },
  { id: '6', name: 'Gaming', icon: 'Gamepad' },
];

export const FLASH_SALES: Product[] = [
  {
    id: 'p1',
    name: 'HAVIT HV-G92 Gamepad',
    price: 120,
    oldPrice: 160,
    discount: 40,
    rating: 5,
    reviews: 88,
    image: 'https://picsum.photos/seed/gamepad/400/400',
    category: 'Gaming'
  },
  {
    id: 'p2',
    name: 'AK-900 Wired Keyboard',
    price: 960,
    oldPrice: 1160,
    discount: 35,
    rating: 4,
    reviews: 75,
    image: 'https://picsum.photos/seed/keyboard/400/400',
    category: 'Computers'
  },
  {
    id: 'p3',
    name: 'IPS LCD Gaming Monitor',
    price: 370,
    oldPrice: 400,
    discount: 30,
    rating: 5,
    reviews: 99,
    image: 'https://picsum.photos/seed/monitor/400/400',
    category: 'Computers'
  },
  {
    id: 'p4',
    name: 'S-Series Comfort Chair',
    price: 375,
    oldPrice: 400,
    discount: 25,
    rating: 4.5,
    reviews: 99,
    image: 'https://picsum.photos/seed/chair/400/400',
    category: 'Furniture'
  }
];

export const BEST_SELLING: Product[] = [
  {
    id: 'p5',
    name: 'The north coat',
    price: 260,
    oldPrice: 360,
    rating: 5,
    reviews: 65,
    image: 'https://picsum.photos/seed/coat/400/400',
    category: 'Fashion'
  },
  {
    id: 'p6',
    name: 'Gucci duffle bag',
    price: 960,
    oldPrice: 1160,
    rating: 4.5,
    reviews: 65,
    image: 'https://picsum.photos/seed/bag/400/400',
    category: 'Fashion'
  },
  {
    id: 'p7',
    name: 'RGB Liquid CPU Cooler',
    price: 160,
    oldPrice: 170,
    rating: 4.5,
    reviews: 65,
    image: 'https://picsum.photos/seed/cooler/400/400',
    category: 'Computers'
  },
  {
    id: 'p8',
    name: 'Small BookShelf',
    price: 360,
    rating: 5,
    reviews: 65,
    image: 'https://picsum.photos/seed/shelf/400/400',
    category: 'Furniture'
  }
];

export const EXPLORE_PRODUCTS: Product[] = [
  {
    id: 'p9',
    name: 'Breed Dry Dog Food',
    price: 100,
    rating: 3,
    reviews: 35,
    image: 'https://picsum.photos/seed/dogfood/400/400',
    category: 'Pets'
  },
  {
    id: 'p10',
    name: 'CANON EOS DSLR Camera',
    price: 360,
    rating: 4,
    reviews: 95,
    image: 'https://picsum.photos/seed/canon/400/400',
    category: 'Camera'
  },
  {
    id: 'p11',
    name: 'ASUS FHD Gaming Laptop',
    price: 700,
    rating: 5,
    reviews: 325,
    image: 'https://picsum.photos/seed/laptop/400/400',
    category: 'Computers'
  },
  {
    id: 'p12',
    name: 'Curology Product Set',
    price: 500,
    rating: 4,
    reviews: 145,
    image: 'https://picsum.photos/seed/curology/400/400',
    category: 'Beauty'
  },
  {
    id: 'p13',
    name: 'Kids Electric Car',
    price: 960,
    rating: 5,
    reviews: 65,
    image: 'https://picsum.photos/seed/toycar/400/400',
    category: 'Toys',
    isNew: true,
    colors: ['#db4444', '#000000']
  },
  {
    id: 'p14',
    name: 'Jr. Zoom Soccer Cleats',
    price: 1160,
    rating: 5,
    reviews: 35,
    image: 'https://picsum.photos/seed/cleats/400/400',
    category: 'Sports',
    colors: ['#fbbf24', '#db4444']
  },
  {
    id: 'p15',
    name: 'GP11 Shooter USB Gamepad',
    price: 660,
    rating: 4.5,
    reviews: 55,
    image: 'https://picsum.photos/seed/gamepad2/400/400',
    category: 'Gaming',
    isNew: true,
    colors: ['#000000', '#db4444']
  },
  {
    id: 'p16',
    name: 'Quilted Satin Jacket',
    price: 660,
    rating: 4.5,
    reviews: 55,
    image: 'https://picsum.photos/seed/jacket/400/400',
    category: 'Fashion',
    colors: ['#115e59', '#db4444']
  }
];

export const SERVICE_HIGHLIGHTS = [
  {
    icon: <Truck className="w-10 h-10" />,
    title: 'FREE AND FAST DELIVERY',
    desc: 'Free delivery for all orders over $140'
  },
  {
    icon: <Headset className="w-10 h-10" />,
    title: '24/7 CUSTOMER SERVICE',
    desc: 'Friendly 24/7 customer support'
  },
  {
    icon: <ShieldCheck className="w-10 h-10" />,
    title: 'MONEY BACK GUARANTEE',
    desc: 'We return money within 30 days'
  }
];
