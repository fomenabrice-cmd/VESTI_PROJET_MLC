import { createClient } from '@supabase/supabase-js';
import { env } from './env';

// Service role client for backend use (bypasses RLS)
export const supabaseAdmin = createClient(
  env.SUPABASE_URL || '',
  env.SUPABASE_SERVICE_ROLE_KEY || ''
);

// Anon client for public data if needed
export const supabase = createClient(
  env.SUPABASE_URL || '',
  env.SUPABASE_ANON_KEY || ''
);
