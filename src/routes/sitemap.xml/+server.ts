import type { RequestHandler } from "./$types";
import { getAdditiveUpdates } from "#lib/server/additives.js";
import { getSupabaseServer } from "#lib/server/supabase.js";
import { SITE_URL } from "#lib/site.js";

export const prerender = false;

/** Toutes les pages du site, sauf celles à paramètre : /additives/[e_number]. */
const PAGES = Object.keys(import.meta.glob("/src/routes/**/+page.svelte"))
  .filter((file) => !file.includes("["))
  .map((file) => file.replace(/^\/src\/routes|\/\([^)]+\)|\/\+page\.svelte$/g, "") || "/")
  .sort();

export const GET: RequestHandler = async () => {
  const supabase = getSupabaseServer();
  const { rows, error } = supabase
    ? await getAdditiveUpdates(supabase)
    : { rows: [], error: "Configuration Supabase manquante." };

  // Plutôt aucune réponse qu'un plan amputé de 315 pages : Google réessaie.
  if (error) return new Response("Plan du site indisponible.", { status: 503 });

  const urls = [
    ...PAGES.map((path) => `<url><loc>${SITE_URL}${path}</loc></url>`),
    ...rows.map(
      ({ e_number, updated_at }) =>
        `<url><loc>${SITE_URL}/additives/${encodeURIComponent(e_number)}</loc>` +
        `<lastmod>${new Date(updated_at).toISOString()}</lastmod></url>`,
    ),
  ];

  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?>\n` +
      `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join("\n")}\n</urlset>\n`,
    {
      headers: {
        "content-type": "application/xml; charset=utf-8",
        "cache-control": "public, max-age=0, s-maxage=3600, stale-while-revalidate=86400",
      },
    },
  );
};
