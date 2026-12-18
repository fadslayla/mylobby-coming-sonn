// ==========================================
// LOBBY — SUPABASE CONNECTION
// ==========================================

// Paste your own Supabase details between the quotation marks.

const SUPABASE_URL = "https://uttvxusvfuitsmdsabgt.supabase.co";

const SUPABASE_PUBLISHABLE_KEY = "sb_publishable_HAONxaXlWzdvbQcB7J99Iw_kPvYffW0";


// Create the connection between LOBBY and Supabase.

const lobbySupabase = supabase.createClient(
  SUPABASE_URL,
  SUPABASE_PUBLISHABLE_KEY
);

console.log("LOBBY connected to Supabase");