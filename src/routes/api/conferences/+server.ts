import type { RequestHandler } from "./$types";
import { loadConferences } from "#lib/server/conferences.js";

export const prerender = false;

export const GET: RequestHandler = async () => {
  const payload = await loadConferences();

  if (payload.error) {
    const status = payload.error.includes("Configuration Supabase")
      ? 503
      : 502;
    return Response.json(payload, { status });
  }

  return Response.json(payload);
};
