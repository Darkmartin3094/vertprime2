import { createClient } from "https://esm.sh/@supabase/supabase-js@2";
import { SUPABASE_URL, SUPABASE_ANON_KEY } from "./supabase-config.js";
const status=document.querySelector("#status"),signup=document.querySelector("#signup-form"),login=document.querySelector("#login-form"),panel=document.querySelector("#account-panel"),emailLabel=document.querySelector("#account-email"),logout=document.querySelector("#logout");
const ready=SUPABASE_URL.startsWith("https://")&&!SUPABASE_URL.includes("VOTRE-PROJET")&&SUPABASE_ANON_KEY.length>20&&!SUPABASE_ANON_KEY.includes("VOTRE_CLE");
function say(s,bad=false){status.textContent=s;status.style.borderLeftColor=bad?"#df8d82":"var(--green)"}
if(!ready){say("Portail en attente : configurez l'URL et la clé publique anon dans supabase-config.js, puis exécutez supabase-schema.sql dans Supabase.",true);signup.querySelector("button").disabled=true;login.querySelector("button").disabled=true}
else{
 const db=createClient(SUPABASE_URL,SUPABASE_ANON_KEY);
 async function sync(){const {data:{session},error}=await db.auth.getSession();if(error){say(error.message,true);return}const active=!!session;signup.closest("article").hidden=active;login.closest("article").hidden=active;panel.hidden=!active;if(active){emailLabel.textContent="Connecté avec : "+session.user.email;say("Votre session est active.")}else say("Le portail est prêt. Créez un compte ou connectez-vous.")}
 signup.addEventListener("submit",async e=>{e.preventDefault();if(!signup.reportValidity())return;say("Création du compte…");const {error}=await db.auth.signUp({email:document.querySelector("#signup-email").value.trim(),password:document.querySelector("#signup-password").value});if(error)say(error.message,true);else say("Inscription reçue. Consultez votre courriel pour confirmer votre adresse avant de vous connecter.")});
 login.addEventListener("submit",async e=>{e.preventDefault();if(!login.reportValidity())return;say("Connexion…");const {error}=await db.auth.signInWithPassword({email:document.querySelector("#login-email").value.trim(),password:document.querySelector("#login-password").value});if(error)say(error.message,true);else await sync()});
 logout.addEventListener("click",async()=>{const {error}=await db.auth.signOut();if(error)say(error.message,true);else await sync()});
 db.auth.onAuthStateChange(()=>sync());await sync();
}