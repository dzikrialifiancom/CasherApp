
import { Product, Category } from './types';

export const INITIAL_PRODUCTS: Product[] = [
  { id: 'p1', name: 'Whole Chicken (Grade A)', category: 'Fresh Poultry', price: 15.50, stock: 120, sku: 'WC-A-01', unit: 'pcs', image: 'https://images.unsplash.com/photo-1587593810167-a84920ea0781?auto=format&fit=crop&q=80&w=200' },
  { id: 'p2', name: 'Chicken Breast (Boneless)', category: 'Fresh Poultry', price: 8.75, stock: 45, sku: 'CB-02', unit: 'kg', image: 'https://images.unsplash.com/photo-1604503468506-a8da13d82791?auto=format&fit=crop&q=80&w=200' },
  { id: 'p3', name: 'Chicken Wings', category: 'Fresh Poultry', price: 6.20, stock: 80, sku: 'CW-03', unit: 'kg', image: 'https://images.unsplash.com/photo-1527477396000-e27163b481c2?auto=format&fit=crop&q=80&w=200' },
  { id: 'p4', name: 'Whole Duck', category: 'Specialty', price: 24.00, stock: 30, sku: 'WD-04', unit: 'pcs', image: 'https://images.unsplash.com/photo-1623910398698-33067f917208?auto=format&fit=crop&q=80&w=200' },
  { id: 'p5', name: 'Giblets Pack', category: 'Offal', price: 3.50, stock: 100, sku: 'GB-05', unit: 'pcs', image: 'https://images.unsplash.com/photo-1516467508483-a7212febe31a?auto=format&fit=crop&q=80&w=200' },
  { id: 'p6', name: 'Slaughter Service (Bulk)', category: 'Services', price: 2.00, stock: 9999, sku: 'SRV-06', unit: 'pcs', image: 'https://images.unsplash.com/photo-1550583724-b2692b85b150?auto=format&fit=crop&q=80&w=200' },
  { id: 'p7', name: 'Free-Range Broiler', category: 'Fresh Poultry', price: 18.90, stock: 15, sku: 'FR-07', unit: 'pcs', image: 'https://images.unsplash.com/photo-1587593810167-a84920ea0781?auto=format&fit=crop&q=80&w=200' },
  { id: 'p8', name: 'Egg Tray (30pcs)', category: 'Specialty', price: 12.00, stock: 50, sku: 'EG-08', unit: 'pcs', image: 'https://images.unsplash.com/photo-1506976785307-8732e854ad03?auto=format&fit=crop&q=80&w=200' },
];

export const CATEGORIES: Category[] = [
  { id: 'all', name: 'All Products', icon: '🐔' },
  { id: 'fresh poultry', name: 'Fresh Poultry', icon: '🍗' },
  { id: 'specialty', name: 'Specialty', icon: '🦆' },
  { id: 'offal', name: 'Offal', icon: '🥓' },
  { id: 'services', name: 'Services', icon: '⚙️' },
];

export const TAX_RATE = 0.10; // 10% VAT for Slaughterhouse
