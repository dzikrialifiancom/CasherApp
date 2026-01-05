
export enum AppView {
  DASHBOARD = 'dashboard',
  REGISTER = 'register',
  INVENTORY = 'inventory',
  REPORTS = 'reports',
  AI_ASSISTANT = 'ai_assistant'
}

export interface Product {
  id: string;
  name: string;
  category: string;
  price: number;
  stock: number;
  image: string;
  sku: string;
  unit?: 'pcs' | 'kg'; // Added unit to distinguish weight-based products
}

export interface CartItem extends Product {
  quantity: number; // For kg, this acts as the weight
}

export interface Sale {
  id: string;
  timestamp: number;
  items: CartItem[];
  total: number;
  tax: number;
  paymentMethod: 'cash' | 'qris';
  customerName?: string; // Track customer name
}

export interface Category {
  id: string;
  name: string;
  icon: string;
}
