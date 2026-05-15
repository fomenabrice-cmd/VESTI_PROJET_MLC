import { Router } from 'express';
import { supabaseAdmin } from '../../lib/supabase';
import { authenticate, authorize } from '../../middleware/auth.middleware';

const router = Router();

// Get dashboard statistics (Admin only)
router.get('/stats', authenticate, authorize(['superadmin', 'admin', 'editeur']), async (req, res) => {
  try {
    // Basic stats aggregation
    const { count: ordersCount } = await supabaseAdmin.from('orders').select('*', { count: 'exact', head: true });
    const { count: customersCount } = await supabaseAdmin.from('customers').select('*', { count: 'exact', head: true });
    const { count: productsCount } = await supabaseAdmin.from('products').select('*', { count: 'exact', head: true });
    
    const { data: recentOrders } = await supabaseAdmin
      .from('orders')
      .select('total_amount')
      .order('created_at', { ascending: false });

    const totalRevenue = recentOrders?.reduce((acc, o) => acc + (o.total_amount || 0), 0) || 0;

    res.json({
      revenue: totalRevenue,
      orders: ordersCount || 0,
      customers: customersCount || 0,
      products: productsCount || 0
    });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

export default router;
