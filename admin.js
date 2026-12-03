import { createClient } from "https://esm.sh/@supabase/supabase-js@2";
import { SUPABASE_URL, SUPABASE_ANON_KEY } from "./supabase-config.js";

const status = document.querySelector("#admin-status");
const clients = document.querySelector("#clients");
const configured =
  SUPABASE_URL.startsWith("https://") &&
  !SUPABASE_URL.includes("VOTRE-PROJET") &&
  SUPABASE_ANON_KEY.length > 20 &&
  !SUPABASE_ANON_KEY.includes("VOTRE_CLE");

function message(text) {
  status.textContent = text;
}

if (!configured) {
  message("Base de données non configurée. L'administration restera verrouillée jusqu'à l'activation de Supabase.");
} else {
  const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
  try {
    const { data: { session }, error: sessionError } = await supabase.auth.getSession();
    if (sessionError) throw sessionError;
    if (!session) {
      message("Accès verrouillé. Connectez-vous d'abord depuis l'espace client avec le compte administrateur.");
    } else {
      const { data: profile, error: profileError } = await supabase
        .from("profiles").select("role").eq("id", session.user.id).single();
      if (profileError) throw profileError;
      if (profile?.role !== "admin") {
        message("Accès refusé. Ce compte ne possède pas le rôle administrateur.");
      } else {
        message("Accès administrateur autorisé.");
        const { data, error } = await supabase
          .from("profiles")
          .select("email,role,created_at")
          .order("created_at", { ascending: false });
        if (error) throw error;

        const intro = clients.querySelector("p");
        if (intro) intro.textContent = (data?.length ?? 0) + " compte(s) enregistré(s).";
        const table = document.createElement("table");
        const thead = document.createElement("thead");
        const header = document.createElement("tr");
        for (const label of ["Adresse courriel", "Type de compte", "Date d'inscription"]) {
          const th = document.createElement("th");
          th.textContent = label;
          header.append(th);
        }
        thead.append(header);
        const tbody = document.createElement("tbody");
        for (const row of data ?? []) {
          const tr = document.createElement("tr");
          for (const value of [
            row.email,
            row.role === "admin" ? "Administrateur" : "Client",
            new Date(row.created_at).toLocaleDateString("fr-CA")
          ]) {
            const td = document.createElement("td");
            td.textContent = value ?? "";
            tr.append(td);
          }
          tbody.append(tr);
        }
        table.append(thead, tbody);
        clients.append(table);
      }
    }
  } catch (error) {
    message(error.message || "Impossible de charger le tableau de bord.");
  }
}
