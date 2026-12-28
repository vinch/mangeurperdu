import { defineEnvVars } from "@sveltejs/kit/env";

// Sans validateur, SvelteKit refuse de démarrer quand la variable manque. Ici
// elles restent facultatives : chaque page affiche alors son propre message.
const optional = (value: string | undefined) => value;

export const variables = defineEnvVars({
  SUPABASE_URL: { schema: optional },
  SUPABASE_ANON_KEY: { schema: optional },
  BEHOLD_FEED_URL: {
    description: "Remplace le flux Instagram par défaut (src/lib/instagram/config.ts).",
    schema: optional,
  },
});
