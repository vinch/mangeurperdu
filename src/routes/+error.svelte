<script lang="ts">
  import { page } from "$app/state";
  import SiteLayout from "./(site)/+layout.svelte";

  const notFound = $derived(page.status === 404);

  const suggestions = [
    { href: "/livre", label: "Le livre" },
    { href: "/conferences", label: "Les conférences" },
    { href: "/additives", label: "Les additifs alimentaires" },
    { href: "/fat", label: "Le classement des huiles et graisses" },
  ];
</script>

<svelte:head>
  <title>
    {notFound ? "404 — Encore perdu — Mangeur Perdu" : "Erreur — Mangeur Perdu"}
  </title>
</svelte:head>

<SiteLayout>
  <div class="error-page site-container">
    {#if notFound}
      <img
        src="/logo.jpg"
        class="lost-logo"
        width="208"
        height="208"
        alt="Illustration Mangeur Perdu : personnage préhistorique et points d’interrogation"
      />
    {/if}
    <div class="error-copy">
      <p class="mp-eyebrow">Erreur {page.status}</p>
      {#if notFound}
        <h1>Perdu·e ? Ça tombe bien.</h1>
        <p class="tagline">
          Chez <strong>Mangeur Perdu</strong>, être un peu paumé face à
          l’alimentation moderne, c’est presque le concept.
        </p>
        <p class="tagline">
          Sauf que <em>cette</em> page, elle n’existe vraiment pas — ni ici, ni
          nulle part. Désolé.
        </p>
        <p class="suggestions-title">Pour retrouver votre chemin :</p>
        <ul class="suggestions">
          {#each suggestions as { href, label } (href)}
            <li><a {href}>{label} <span aria-hidden="true">→</span></a></li>
          {/each}
        </ul>
      {:else}
        <h1>Oups, une erreur est survenue</h1>
        <p class="tagline">{page.error?.message || "Veuillez réessayer plus tard."}</p>
      {/if}
      <a href="/" class="btn-dark-lg">Retour à l’accueil</a>
    </div>
  </div>
</SiteLayout>

<style>
  .error-page {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: clamp(2rem, 6vw, 5rem);
    padding-block: clamp(2.5rem, 8vw, 6rem);
  }

  .lost-logo {
    flex: none;
    width: clamp(9rem, 28vw, 19rem);
    height: auto;
    border-radius: var(--mp-radius-xl);
    box-shadow: var(--mp-shadow-lg);
  }

  .error-copy {
    max-width: 38rem;
  }

  h1 {
    margin: 0.5rem 0 1rem;
    font-size: clamp(2rem, 5vw, 3rem);
    line-height: var(--mp-leading-title);
    letter-spacing: -0.03em;
  }

  .tagline {
    margin-bottom: 0.75rem;
  }

  .suggestions-title {
    margin-top: 1.5rem;
    font-weight: 600;
    color: var(--mp-text);
  }

  .suggestions {
    list-style: none;
    margin: 0.5rem 0 1.75rem;
  }

  .suggestions li {
    padding: 0.3rem 0;
  }

  @media (max-width: 720px) {
    .error-page {
      flex-direction: column;
      align-items: flex-start;
      gap: 1.5rem;
    }
  }
</style>
