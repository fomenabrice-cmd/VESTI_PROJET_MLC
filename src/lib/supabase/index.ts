import { createClient } from '@supabase/supabase-js';

const supabaseUrl = (import.meta as any).env.VITE_SUPABASE_URL || 'https://iqxdtyceqcxingtrlsva.supabase.co';
const supabaseAnonKey = (import.meta as any).env.VITE_SUPABASE_ANON_KEY || 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImlxeGR0eWNlcWN4aW5ndHJsc3ZhIiwicm9sZSI6ImFub24iLCJpYXQiOjE3Nzc1MzcxNzIsImV4cCI6MjA5MzExMzE3Mn0.k0IRlm9TwconCDiW7Ye8Y0fi1cc_6R-i3giNB9oUWik';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);
