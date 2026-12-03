import { createClient } from "https://esm.sh/@supabase/supabase-js@2";
import { SUPABASE_URL, SUPABASE_ANON_KEY } from "./supabase-config.js";

const status = document.querySelector("#status");
const signupForm = document.querySelector("#signup-form");
const loginForm = document.querySelector("#login-form");
const accountPanel = document.querySelector("#account-panel");
const accountEmail = document.querySelector("#account-email");
const logoutButton = document.querySelector("#logout-button");

const configured =
  SUPABASE_URL.startsWith("https://") &&
  !SUPABASE_URL.includes("VOTRE-PROJET") &&
  SUPABASE_ANON_KEY.length > 20 &&
  !SUPABASE_ANON_KEY.includes("VOTRE_CLE");

function showAccount(user) {
  if (!user) {
    accountPanel.hidden = true;
    return;
  }
  accountPanel.hidden = false;
  accountEmail.textContent = "Connecté avec : " + user.email;
  status.textContent = "Connexion réussie. Votre session est active sur cet appareil.";
}

if (!configured) {
  status.textContent = "Portail en attente : créez le projet Supabase puis ajoutez son URL et sa clé publique anon dans supabase-config.js. N'ajoutez jamais de clé secrète.";
  signupForm.querySelector("button").disabled = true;
  loginForm.querySelector("button").disabled = true;
} else {
  const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

  async function runAuth(form, mode) {
    if (!form.reportValidity()) return;
    const email = form.querySelector('input[type="email"]').value.trim();
    const password = form.querySelector('input[type="password"]').value;
    status.textContent = "Traitement en cours…";
    const button = form.querySelector('button[type="submit"]');
    button.disabled = true;
    try {
      const result = mode === "signup"
        ? await supabase.auth.signUp({ email, password })
        : await supabase.auth.signInWithPassword({ email, password });
      if (result.error) throw result.error;
      if (mode === "signup" && !result.data.session) {
        status.textContent = "Compte créé. Consultez votre boîte courriel pour confirmer votre adresse avant de vous connecter.";
      } else if (result.data.user) {
        showAccount(result.data.user);
      }
    } catch (error) {
      status.textContent = error.message || "Une erreur est survenue. Réessayez.";
    } finally {
      button.disabled = false;
    }
  }

  signupForm.addEventListener("submit", event => {
    event.preventDefault();
    runAuth(signupForm, "signup");
  });
  loginForm.addEventListener("submit", event => {
    event.preventDefault();
    runAuth(loginForm, "login");
  });
  logoutButton.addEventListener("click", async () => {
    status.textContent = "Déconnexion…";
    const { error } = await supabase.auth.signOut();
    status.textContent = error ? error.message : "Vous êtes déconnecté.";
    showAccount(null);
  });

  const { data: { session } } = await supabase.auth.getSession();
  showAccount(session?.user ?? null);
  supabase.auth.onAuthStateChange((_event, sessionNow) => {
    showAccount(sessionNow?.user ?? null);
  });
}
