import type { PageServerLoad } from "./$types";
import { getSupabaseServer } from "#lib/server/supabase.js";
import { getAdditives } from "#lib/server/additives.js";
import { categoryLabel } from "#lib/additives/labels.js";

export const prerender = false;

export const load: PageServerLoad = async ({ setHeaders }) => {
  const supabase = getSupabaseServer();
  if (!supabase) {
    return {
      items: [],
      categories: [],
      loadError:
        "Configuration Supabase manquante (SUPABASE_URL / SUPABASE_ANON_KEY).",
    };
  }

  // Toute la liste est chargée : les filtres (lus dans l'adresse) s'appliquent dans la page,
  // instantanément côté client et aussi au rendu serveur (sans JS).
  const { items, error } = await getAdditives(supabase);

  if (!error) {
    setHeaders({
      "cache-control": "public, max-age=0, s-maxage=600, stale-while-revalidate=86400",
    });
  }

  const categories = [...new Set(items.map((i) => i.category))].sort((a, b) =>
    categoryLabel(a).localeCompare(categoryLabel(b), "fr"),
  );

  return {
    items,
    categories,
    loadError: error ? "Impossible de charger les additifs pour le moment." : null,
  };
};
