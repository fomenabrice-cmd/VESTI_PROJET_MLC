export type UserRole = 'superadmin' | 'admin' | 'editeur' | 'client';

export interface UserProfile {
  id: string;
  email: string;
  role: UserRole;
  full_name?: string;
  avatar_url?: string;
  created_at: string;
}

export interface Product {
  id: string;
  name: string;
  price: number;
  category: string;
  stock: number;
  description: string;
  image: string;
}

export interface Coupon {
  id: string;
  code: string;
  discount: number;
  type: 'percent' | 'fixed';
  active: boolean;
}

export interface Order {
  id: string;
  customerName: string;
  date: string;
  total: number;
  status: string;
  items: number;
  itemsList?: CartItem[];
  paymentMethod?: 'online' | 'delivery';
}

export interface Customer {
  id: string;
  name: string;
  email: string;
  totalSpent: number;
  orders: number;
}

export interface CartItem extends Product {
  quantity: number;
}

export interface StoreSettings {
  storeName: string;
  primaryColor: string;
  accentColor: string;
  fontFamily: string;
}
