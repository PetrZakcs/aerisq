// Public Supabase project settings for browser-side calls that the legacy site already makes with the
// anon key (it is embedded in index.html and protected by RLS / bucket policies, not secrecy).
export const PUBLIC_SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL || "https://kwgpwbpgpxztcndhvixe.supabase.co";
export const PUBLIC_SUPABASE_ANON_KEY =
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ||
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imt3Z3B3YnBncHh6dGNuZGh2aXhlIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzA1Mzg3MjksImV4cCI6MjA4NjExNDcyOX0.9zYItaDCfpeKKDFaAZ_VAL4useWNWrsez2EKMwrEm9c";
