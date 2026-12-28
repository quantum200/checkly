import { createClient } from '@supabase/supabase-js';
import { authStorageAdapter } from './storageService';

const supabaseUrl = process.env.EXPO_PUBLIC_SUPABASE_URL || '';
const supabasePublishableKey = process.env.EXPO_PUBLIC_SUPABASE_PUBLISHABLE_KEY || '';

export const isSupabaseConfigured = Boolean(supabaseUrl && supabasePublishableKey);

export const supabase = isSupabaseConfigured
    ? createClient(supabaseUrl, supabasePublishableKey, {
          auth: {
              storage: authStorageAdapter,
              autoRefreshToken: true,
              persistSession: true,
              detectSessionInUrl: false,
          },
      })
    : null;
