// Fitmedics cloud edition - connection settings.
// Supabase dashboard > your project > Project Settings > API Keys (and Data API for the URL).
// Paste the Project URL and the publishable key (or the older "anon public" key). Both are safe to be public;
// the database functions decide what each signed-in user may do. NEVER put the secret / service_role key here.
window.FITMEDICS_CONFIG = {
  supabaseUrl: 'https://YOUR-PROJECT.supabase.co',
  supabaseKey: 'YOUR-PUBLISHABLE-OR-ANON-KEY'
};
