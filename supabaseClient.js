const SUPABASE_URL = "https://cgbycarjtduoonrvtczd.supabase.co";
const SUPABASE_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImNnYnljYXJqdGR1b29ucnZ0Y3pkIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzYzNDE3NzEsImV4cCI6MjA5MTkxNzc3MX0.1VlEdyRT8x5Stc0ppubF_l_UWiLDdZixkwh0wEAdVEI";

const supabaseClient = supabase.createClient(
  SUPABASE_URL,
  SUPABASE_KEY
);