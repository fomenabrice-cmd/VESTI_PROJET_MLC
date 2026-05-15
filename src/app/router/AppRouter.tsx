import React from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import MainLayout from '../layouts/MainLayout';
import ProtectedRoute from '../../modules/auth/guards/ProtectedRoute';

// Lazy loading pages or direct imports for now to match current state
import ShopHome from '../../modules/shop/pages/ShopHome';
import ProductDetail from '../../modules/shop/pages/ProductDetail';
import CartPage from '../../modules/cart/pages/CartPage';
import CheckoutPage from '../../modules/checkout/pages/CheckoutPage';
import AuthPage from '../../modules/auth/pages/AuthPage';
import ProfilePage from '../../modules/customers/pages/ProfilePage';
import AdminDashboard from '../../modules/admin/pages/AdminDashboard';
import AdminProducts from '../../modules/admin/pages/AdminProducts';
import AdminOrders from '../../modules/admin/pages/AdminOrders';
import AdminCustomers from '../../modules/admin/pages/AdminCustomers';
import AdminPromotions from '../../modules/admin/pages/AdminPromotions';
import AdminSettings from '../../modules/admin/pages/AdminSettings';
import AdminUsers from '../../modules/admin/pages/AdminUsers';

export default function AppRouter() {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={location.pathname}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.3 }}
      >
        <Routes location={location}>
          <Route element={<MainLayout />}>
          {/* Public Routes */}
          <Route path="/" element={<ShopHome />} />
          <Route path="/product/:id" element={<ProductDetail />} />
          <Route path="/cart" element={<CartPage />} />
          <Route path="/checkout" element={<CheckoutPage />} />
          <Route path="/auth" element={<AuthPage />} />
          <Route path="/profile" element={<ProfilePage />} />
          
          {/* Admin Routes */}
          <Route 
            path="/admin" 
            element={
              <ProtectedRoute allowedRoles={['superadmin', 'admin', 'editeur']}>
                <AdminDashboard />
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/admin/products" 
            element={
              <ProtectedRoute allowedRoles={['superadmin', 'admin', 'editeur']}>
                <AdminProducts />
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/admin/orders" 
            element={
              <ProtectedRoute allowedRoles={['superadmin', 'admin']}>
                <AdminOrders />
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/admin/customers" 
            element={
              <ProtectedRoute allowedRoles={['superadmin', 'admin']}>
                <AdminCustomers />
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/admin/promotions" 
            element={
              <ProtectedRoute allowedRoles={['superadmin', 'admin', 'editeur']}>
                <AdminPromotions />
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/admin/settings" 
            element={
              <ProtectedRoute allowedRoles={['superadmin']}>
                <AdminSettings />
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/admin/users" 
            element={
              <ProtectedRoute allowedRoles={['superadmin']}>
                <AdminUsers />
              </ProtectedRoute>
            } 
          />
        </Route>
      </Routes>
      </motion.div>
    </AnimatePresence>
  );
}
