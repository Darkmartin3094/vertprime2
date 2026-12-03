import { createClient } from "https://esm.sh/@supabase/supabase-js@2";
import { SUPABASE_URL, SUPABASE_ANON_KEY } from "./supabase-config.js";
const status=document.querySelector("#admin-status"),clients=document.querySelector("#clients");
const ready=SUPABASE_URL.startsWith("https://")&&!SUPABASE_URL.includes("VOTRE-PROJET")&&SUPABASE_ANON_KEY.length>20&&!SUPABASE_ANON_KEY.includes("VOTRE_CLE");
function say(s,bad=false){status.textContent=s;status.style.borderLeftColor=bad?"#df8d82":"var(--green)"}
if(!ready)say("Base de données non configurée. Ajoutez les paramètres publics Supabase et exécutez le schéma SQL.",true);
else{
 const db=createClient(SUPABASE_URL,SUPABASE_ANON_KEY);
 async function load(){clients.hidden=true;const {data:{session},error:se}=await db.auth.getSession();if(se||!session){say("Accès verrouillé. Connectez-vous depuis l'espace client avec le compte administrateur.",true);return}
  const {data:profile,error:pe}=await db.from("profiles").select("role").eq("id",session.user.id).single();
  if(pe||profile?.role!=="admin"){say("Accès refusé. Ce compte ne possède pas le rôle administrateur.",true);return}
  const {data,error}=await db.from("profiles").select("email,role,created_at").order("created_at",{ascending:false});
  if(error){say("Erreur de chargement : "+error.message,true);return}
  const intro=clients.querySelector("p");if(intro)intro.textContent=(data?.length||0)+" compte(s) enregistré(s).";
  const old=clients.querySelector("table");if(old)old.remove();
  const table=document.createElement("table"),head=document.createElement("thead"),hr=document.createElement("tr");
  for(const label of ["Adresse courriel","Type de compte","Inscription"]){const th=document.createElement("th");th.textContent=label;hr.append(th)}head.append(hr);
  const body=document.createElement("tbody");for(const row of data||[]){const tr=document.createElement("tr");for(const value of [row.email,row.role==="admin"?"Administrateur":"Client",new Date(row.created_at).toLocaleDateString("fr-CA")]){const td=document.createElement("td");td.textContent=value??"";tr.append(td)}body.append(tr)}table.append(head,body);clients.append(table);
  let out=document.querySelector("#admin-logout");if(!out){out=document.createElement("button");out.id="admin-logout";out.className="btn";out.type="button";out.textContent="Déconnexion";clients.prepend(out);out.addEventListener("click",async()=>{const {error}=await db.auth.signOut();if(error)say(error.message,true);else{clients.hidden=true;say("Session fermée.")}})}
  clients.hidden=false;say("Accès administrateur autorisé. Les données proviennent de Supabase.");
 }
 db.auth.onAuthStateChange(()=>load());await load();
}