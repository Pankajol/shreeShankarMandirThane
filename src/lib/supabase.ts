import { createClient } from '@supabase/supabase-js';

// Environment variables ko access karna
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;

// Client ko initialize aur export karna (Ye 'export' hona zaroori hai)
export const supabase = createClient(supabaseUrl, supabaseAnonKey);