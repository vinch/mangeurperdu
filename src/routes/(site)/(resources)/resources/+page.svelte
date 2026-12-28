<script lang="ts">
  import Seo from "#lib/components/Seo.svelte";
</script>

<Seo
  title="Ressources — Mangeur Perdu"
  description="Ressources : étude sur les graisses et huiles, base additifs, liste de courses FIFTY."
/>

<div class="resources">
  <header class="content-head">
    <p class="mp-eyebrow">Outils</p>
    <h1>Ressources</h1>
    <p class="content-intro">
      Outils et bases de données pour creuser les sujets abordés sur le compte.
    </p>
  </header>

  <ul class="content-list">
    <li>
      <a class="row" href="/fat">
        <span class="label">Méthode de classement des huiles et graisses</span>
        <span class="hint"
          >Scores, pondérations et détail des critères par usage.</span
        >
        <span class="arrow" aria-hidden="true">→</span>
      </a>
    </li>
    <li>
      <a class="row" href="/additives">
        <span class="label">Base de données des additifs</span>
        <span class="hint"
          >Une compilation exhaustive des additifs alimentaires, et de leur
          dangerosité potentielle.</span
        >
        <span class="arrow" aria-hidden="true">→</span>
      </a>
    </li>
    <li>
      <a
        class="row"
        href="https://fifty.mangeurperdu.com"
        target="_blank"
        rel="noopener noreferrer"
      >
        <span class="label">FIFTY</span>
        <span class="hint"
          >Liste de courses minimaliste : cinquante essentiels, rien de
          plus.</span
        >
        <span class="arrow" aria-hidden="true">→</span>
      </a>
    </li>
  </ul>
</div>
