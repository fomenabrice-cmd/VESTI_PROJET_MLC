// src/lib/api.ts
import { Product, Category, Order, Customer, Coupon, StoreSettings } from '../shared/types';

const API_BASE = '/api';

async function request<T>(path: string, options: RequestInit = {}): Promise<T> {
  const token = localStorage.getItem('token');
  const response = await fetch(`${API_BASE}${path}`, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...(token ? { 'Authorization': `Bearer ${token}` } : {}),
      ...options.headers,
    },
  });

  if (!response.ok) {
    const error = await response.json().catch(() => ({ error: 'An unknown error occurred' }));
    throw new Error(error.error || 'Request failed');
  }

  if (response.status === 204) return {} as T;
  return response.json();
}

export const api = {
  // Products
  getProducts: () => request<Product[]>('/products'),
  getProduct: (id: string) => request<Product>(`/products/${id}`),
  createProduct: (data: Partial<Product>) => request<Product>('/products', { method: 'POST', body: JSON.stringify(data) }),
  updateProduct: (id: string, data: Partial<Product>) => request<Product>(`/products/${id}`, { method: 'PUT', body: JSON.stringify(data) }),
  deleteProduct: (id: string) => request<void>(`/products/${id}`, { method: 'DELETE' }),

  // Categories
  getCategories: () => request<Category[]>('/categories'),

  // Orders
  getOrders: () => request<Order[]>('/orders'),
  createOrder: (data: any) => request<Order>('/orders', { method: 'POST', body: JSON.stringify(data) }),
  updateOrderStatus: (id: string, status: string) => request<Order>(`/orders/${id}/status`, { method: 'PUT', body: JSON.stringify({ status }) }),

  // Customers
  getCustomers: () => request<Customer[]>('/customers'),

  // Promotions
  getPromotions: () => request<Coupon[]>('/coupons'),
  createDiscountCode: (data: Partial<Coupon>) => request<Coupon>('/coupons', { method: 'POST', body: JSON.stringify(data) }),
  validatePromotion: (code: string) => request<{ valid: boolean, discount: any }>('/coupons/validate', { method: 'POST', body: JSON.stringify({ code }) }),

  // Payments
  initiatePayment: (data: any) => request<any>('/payments/initiate', { method: 'POST', body: JSON.stringify(data) }),

  // Emails
  sendEmailCampaign: (data: any) => request<any>('/emails/campaign', { method: 'POST', body: JSON.stringify(data) }),
  
  // Dashboard
  getDashboardStats: () => request<any>('/dashboard/stats'),

  // Auth
  login: (credentials: any) => request<any>('/auth/login', { method: 'POST', body: JSON.stringify(credentials) }),
  register: (data: any) => request<any>('/auth/register', { method: 'POST', body: JSON.stringify(data) }),

  // Users Management
  getProfiles: () => request<UserProfile[]>('/users'),
  updateUserRole: (id: string, role: string) => request<UserProfile>(`/users/${id}/role`, { method: 'PUT', body: JSON.stringify({ role }) }),
};
