// MY MONEY - SUPABASE DATABASE

const SUPABASE_URL = "https://qyxkebwcmllqchoabfso.supabase.co";
const SUPABASE_ANON_KEY = "sb_publishable_zPElRQPc1UtrzYh0FWxUcQ_SlatW7aJ";

const supabaseClient = window.supabase.createClient(
  SUPABASE_URL,
  SUPABASE_ANON_KEY
);

async function testConnection() {
  const { data, error } = await supabaseClient
    .auth.getSession();

  if (error) {
    console.error("Supabase error:", error.message);
    return;
  }

  console.log("SUPABASE CLIENT INITIALIZED ♡");
  console.log("Login status:", data.session ? "Logged in" : "Not logged in");
}

testConnection();
