import { redirect } from "@sveltejs/kit";
import { BOOK_AMAZON_BY_COUNTRY, BOOK_AMAZON_DEFAULT } from "#lib/book.js";
import type { RequestHandler } from "./$types";

export const prerender = false;

/** Envoie le visiteur sur l’Amazon de son pays, sinon sur amazon.fr. */
export const GET: RequestHandler = ({ request, setHeaders }) => {
  // Fourni par Vercel ; absent en local.
  const country = request.headers.get("x-vercel-ip-country")?.toUpperCase() ?? "";
  // La réponse dépend du visiteur : ne pas la mettre en cache.
  setHeaders({ "cache-control": "private, no-store" });
  redirect(302, BOOK_AMAZON_BY_COUNTRY[country] ?? BOOK_AMAZON_DEFAULT, {
    external: true,
  });
};
