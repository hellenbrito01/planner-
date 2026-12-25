// Configuração do Supabase para o Hellen Planner.
// Use somente a Publishable key (sb_publishable_...). Nunca coloque sb_secret_ aqui.
const SUPABASE_URL = "https://dpvxjtzdlrqdyzhaezth.supabase.co";
const SUPABASE_PUBLISHABLE_KEY = "sb_publishable_5nJGAHzWZxuMXFs_orwzcg_w9CMUY8-";

if (!window.supabase?.createClient) {
  console.error("Biblioteca do Supabase não foi carregada.");
} else if (SUPABASE_PUBLISHABLE_KEY.startsWith("sb_publishable_") ) {
  window.supabaseClient = window.supabase.createClient(
    SUPABASE_URL,
    SUPABASE_PUBLISHABLE_KEY
  );
} else {
  console.warn("Informe sua Publishable key no arquivo supabase.js.");
}
