import { createClient } from '@supabase/supabase-js'

// TODO: replace with your Supabase project URL and anon key
const SUPABASE_URL = 'https://kzyljcirumkixjexawwt.supabase.co'
const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imt6eWxqY2lydW1raXhqZXhhd3d0Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjQ5MjI5NjUsImV4cCI6MjA4MDQ5ODk2NX0.niGZXDYrXwWJV4KwE_BrZx6jCm7NFtLW54N2GVAdRIs'

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY)

  