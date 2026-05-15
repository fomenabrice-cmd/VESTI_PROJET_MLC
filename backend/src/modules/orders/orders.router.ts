import { Router } from 'express';
import { supabaseAdmin } from '../../lib/supabase';
import { authenticate, authorize } from '../../middleware/auth.middleware';

const router = Router();

// Create order
router.post('/', async (req, res) => {
  const { items, customer, discountCode, totalAmount, shippingAddress } = req.body;

  // 1. Start transaction (Supabase doesn't have multi-table transactions easily in JS, would use RPC for complex ones)
  // For now, simple implementation
  const { data: order, error: orderError } = await supabaseAdmin
    .from('orders')
    .insert([{
      customer_id: customer?.id || null,
      order_number: `ORD-${Date.now()}`,
      status: 'En attente',
      total_amount: totalAmount,
      shipping_address: shippingAddress.address,
      shipping_name: shippingAddress.name,
      payment_status: 'pending'
    }])
    .select()
    .single();

  if (orderError) return res.status(400).json({ error: orderError.message });

  const orderItems = items.map((item: any) => ({
    order_id: order.id,
    product_id: item.product_id,
    variant_id: item.variant_id,
    quantity: item.quantity,
    unit_price: item.price,
    total_price: item.price * item.quantity
  }));

  const { error: itemsError } = await supabaseAdmin.from('order_items').insert(orderItems);

  if (itemsError) return res.status(400).json({ error: itemsError.message });

  res.status(201).json(order);
});

// Admin: Get all orders
router.get('/', authenticate, authorize(['superadmin', 'admin']), async (req, res) => {
  const { data, error } = await supabaseAdmin
    .from('orders')
    .select(`
      *,
      customer:customers(email, full_name),
      items:order_items(*)
    `)
    .order('created_at', { ascending: false });

  if (error) return res.status(500).json({ error: error.message });
  res.json(data);
});

export default router;
