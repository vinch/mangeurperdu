<script>
  import Seo from "#lib/components/Seo.svelte";
  import HeroCarousel from "#lib/components/HeroCarousel.svelte";
  import InstagramFeed from "#lib/components/InstagramFeed.svelte";
  import { instagramProfileUrl } from "#lib/instagram/config.js";
  import { SITE_NAME, SITE_URL, YOUTUBE_URL } from "#lib/site.js";
  import {
    BOOK_AUTHOR,
    BOOK_COVER_ALT,
    BOOK_RELEASE_MONTH,
    BOOK_RELEASE_TAGLINE,
    BOOK_SUBTITLE,
    BOOK_TITLE,
  } from "#lib/book.js";

  let { data } = $props();

  const heroSlides = [
    {
      id: "book",
      eyebrow: `Le livre · ${BOOK_RELEASE_MONTH}`,
      title: BOOK_TITLE,
      subtitle: BOOK_SUBTITLE,
      body: BOOK_RELEASE_TAGLINE,
      ctaLabel: "Découvrir le livre",
      ctaHref: "/livre",
      theme: "warm",
      tone: "dark",
      imageSrc: "/cover-3d.webp",
      imageAlt: BOOK_COVER_ALT,
    },
    {
      id: "rebel-food",
      eyebrow: "Application",
      title: "Rebel Food",
      subtitle: "Changer durablement, pas en trois jours.",
      body: "Une app de changement d’habitudes simple, progressive, conçue pour tenir dans la vraie vie.",
      ctaLabel: "Découvrir Rebel Food",
      ctaHref: "https://www.rebelfood.eu",
      ctaExternal: true,
      theme: "purple",
      tone: "light",
      imageSrc: "/phones.png",
      imageAlt: "Aperçu de l’application Rebel Food",
    },
    {
      id: "conferences",
      eyebrow: "Sur scène",
      title: "Conférences",
      subtitle: "C'est toujours mieux de se voir en vrai.",
      body: "Retrouvez les prochaines dates de mes interventions autour de l’alimentation.",
      ctaLabel: "Voir le calendrier",
      ctaHref: "/conferences",
      theme: "neutral",
      tone: "dark",
      imageSrc: "/conference2.jpg",
      imageAlt: "Conférence Mangeur Perdu",
      /* Zoom ancré à gauche : pousse l’orateur dans la zone claire, coupe le rideau. */
      imagePanX: "12%",
    },
  ];
</script>

<Seo
  title="Mangeur Perdu"
  description="Livre, conférences, Rebel Food et ressources pour mieux comprendre comment on mange aujourd’hui."
  jsonLd={{
    "@type": "WebSite",
    name: SITE_NAME,
    url: `${SITE_URL}/`,
    inLanguage: "fr",
    publisher: {
      "@type": "Person",
      name: BOOK_AUTHOR,
      url: `${SITE_URL}/about`,
      sameAs: [instagramProfileUrl, YOUTUBE_URL],
    },
  }}
/>

<div class="home">
  <HeroCarousel slides={heroSlides} />

  <InstagramFeed
    posts={data.instagramPosts}
    loadError={data.instagramLoadError}
  />
</div>

<style>
  .home {
    background: var(--mp-bg);
  }
</style>
