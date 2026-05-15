import { Router } from 'express';
import { supabase } from '../../lib/supabase';
import jwt from 'jsonwebtoken';
import { JWT_SECRET } from '../../lib/env';

const router = Router();

// Sign In
router.post('/login', async (req, res) => {
  const { email, password } = req.body;
  try {
    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (error) throw error;

    // Get user profile role
    const { data: profile } = await supabase
      .from('profiles')
      .select('role')
      .eq('id', data.user.id)
      .single();

    const token = jwt.sign(
      { id: data.user.id, email: data.user.email, role: profile?.role || 'customer' },
      JWT_SECRET,
      { expiresIn: '24h' }
    );

    res.json({ token, user: data.user, profile });
  } catch (error: any) {
    res.status(401).json({ error: error.message });
  }
});

// Sign Up
router.post('/register', async (req, res) => {
  const { email, password, full_name } = req.body;
  try {
    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: { full_name }
      }
    });

    if (error) throw error;
    if (!data.user) throw new Error('Failed to create user');

    res.json({ user: data.user });
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
});

export default router;
