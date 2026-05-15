import { Router } from 'express';
import { supabaseAdmin } from '../../lib/supabase';
import { authenticate, authorize } from '../../middleware/auth.middleware';

const router = Router();

// Get all coupons (Admin only)
router.get('/', authenticate, authorize(['superadmin', 'admin', 'editeur']), async (req, res) => {
  try {
    const { data, error } = await supabaseAdmin
      .from('discount_codes')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) throw error;
    res.json(data);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

export default router;
