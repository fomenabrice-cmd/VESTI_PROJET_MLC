import { Router } from 'express';
import { supabaseAdmin } from '../../lib/supabase';
import { authenticate, authorize } from '../../middleware/auth.middleware';

const router = Router();

// GET all products
router.get('/', async (req, res) => {
  const { data, error } = await supabaseAdmin
    .from('products')
    .select(`
      *,
      category:categories(name, slug),
      variants:product_variants(*),
      images:product_images(*)
    `)
    .eq('is_active', true);

  if (error) return res.status(500).json({ error: error.message });
  res.json(data);
});

// GET one product
router.get('/:id', async (req, res) => {
  const { data, error } = await supabaseAdmin
    .from('products')
    .select(`
      *,
      category:categories(name, slug),
      variants:product_variants(*),
      images:product_images(*)
    `)
    .eq('id', req.params.id)
    .single();

  if (error) return res.status(404).json({ error: 'Product not found' });
  res.json(data);
});

// Admin routes
router.post('/', authenticate, authorize(['superadmin', 'admin', 'editeur']), async (req, res) => {
  const { data, error } = await supabaseAdmin
    .from('products')
    .insert([req.body])
    .select()
    .single();

  if (error) return res.status(400).json({ error: error.message });
  res.status(201).json(data);
});

router.put('/:id', authenticate, authorize(['superadmin', 'admin', 'editeur']), async (req, res) => {
  const { data, error } = await supabaseAdmin
    .from('products')
    .update(req.body)
    .eq('id', req.params.id)
    .select()
    .single();

  if (error) return res.status(400).json({ error: error.message });
  res.json(data);
});

router.delete('/:id', authenticate, authorize(['superadmin', 'admin', 'editeur']), async (req, res) => {
  const { error } = await supabaseAdmin
    .from('products')
    .delete()
    .eq('id', req.params.id);

  if (error) return res.status(400).json({ error: error.message });
  res.status(204).send();
});

export default router;
