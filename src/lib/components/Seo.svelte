<script lang="ts">
  import { page } from "$app/state";
  import { SITE_NAME, SITE_URL } from "#lib/site.js";

  let {
    title,
    description,
    shareDescription = description,
    image = "/social.jpg",
    type = "website",
    jsonLd,
  }: {
    title: string;
    description: string;
    /** Texte affiché dans un partage, s'il diffère de la description. */
    shareDescription?: string;
    image?: string;
    type?: "website" | "book";
    /** Données structurées schema.org. */
    jsonLd?: Record<string, unknown>;
  } = $props();

  // Sans les paramètres : une liste filtrée reste la même page pour Google.
  const url = $derived(SITE_URL + page.url.pathname);

  // « < » échappé : un texte ne peut pas fermer la balise script.
  const jsonLdTag = $derived(
    jsonLd &&
      `<script type="application/ld+json">${JSON.stringify({
        "@context": "https://schema.org",
        ...jsonLd,
      }).replaceAll("<", "\\u003c")}</` + "script>",
  );
</script>

<svelte:head>
  <title>{title}</title>
  <meta name="description" content={description} />
  <link rel="canonical" href={url} />
  <meta property="og:type" content={type} />
  <meta property="og:url" content={url} />
  <meta property="og:title" content={title} />
  <meta property="og:description" content={shareDescription} />
  <meta property="og:image" content={SITE_URL + image} />
  <meta property="og:site_name" content={SITE_NAME} />
  <meta property="og:locale" content="fr_FR" />
  <meta name="twitter:card" content="summary_large_image" />
  {#if jsonLdTag}
    {@html jsonLdTag}
  {/if}
</svelte:head>
