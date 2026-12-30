// Optional Supabase configuration stub.
// BloomMarket runs seamlessly in local Demo Mode using localStorage
// when VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY are not set.

export const isSupabaseConfigured = Boolean(
  import.meta.env.VITE_SUPABASE_URL && import.meta.env.VITE_SUPABASE_ANON_KEY
);

export const DATA_MODE_LABEL = isSupabaseConfigured
  ? 'Connected to Supabase'
  : 'Local Demo Mode (Sample Data & Browser Persistence)';
