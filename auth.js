
async function signInWithGoogle() {
  const { error } = await supabaseClient.auth.signInWithOAuth({
    provider: "google",
    options: {
      redirectTo: window.location.origin
    }
  });

  if (error) {
    console.error("Google Login Error:", error.message);
    alert("Login gagal: " + error.message);
  }
}

async function checkLoginStatus() {
  const { data, error } = await supabaseClient.auth.getSession();

  if (error) {
    console.error(error.message);
    return;
  }

  const status = document.getElementById("loginStatus");
  const button = document.getElementById("googleLoginButton");

  if (data.session) {
    status.textContent = "Logged in successfully ♡";
    button.textContent = "Google Account Connected ♡";
    button.disabled = true;
  }
}

checkLoginStatus();
