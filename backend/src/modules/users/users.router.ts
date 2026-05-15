import { Router } from 'express';
import { supabaseAdmin } from '../../lib/supabase';
import { authenticate, authorize } from '../../middleware/auth.middleware';

const router = Router();

// Get all profiles (Superadmin only)
router.get('/', authenticate, authorize(['superadmin']), async (req, res) => {
  try {
    const { data, error } = await supabaseAdmin
      .from('profiles')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) throw error;
    res.json(data);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

// Update profile role (Superadmin only)
router.put('/:id/role', authenticate, authorize(['superadmin']), async (req, res) => {
  const { id } = req.params;
  const { role } = req.body;
  try {
    const { data, error } = await supabaseAdmin
      .from('profiles')
      .update({ role })
      .eq('id', id)
      .select()
      .single();

    if (error) throw error;
    res.json(data);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

export default router;
