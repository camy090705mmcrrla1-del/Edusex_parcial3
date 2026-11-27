/* CONFIGURACIÓN: reemplaza estos dos valores por los de tu proyecto Supabase.
   Project Settings > API > Project URL y anon/public key.
   Nunca coloques aquí la service_role key. */
const SUPABASE_URL = "https://mwqhqytilzejlunzxlnd.supabase.co";
const SUPABASE_ANON_KEY = "sb_publishable_BnVvp3IRid26-kOLK90Oaw_aUPQleUj";
const supabaseConfigured = /^https:\/\/[a-z0-9-]+\.supabase\.co$/i.test(SUPABASE_URL) && (SUPABASE_ANON_KEY.startsWith("eyJ") || SUPABASE_ANON_KEY.startsWith("sb_publishable_"));
const supabaseClient = supabaseConfigured ? window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY) : null;
