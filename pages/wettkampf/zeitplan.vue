<script setup>
useSeitenMeta({
  title: "Zeitplan",
  description: "Was, wann & wo stattfindet",
});
</script>

<template>
  <section class="section">
    <div class="container is-max-desktop">
      <PageIntro title="Das Zeitliche" />

      <div class="content">
        <p>
          Machen wir's kurz: Freitag, 22. Mai 2026 auf dem Münsterplatz Ulm.
          Start für die Feuerwehr-Wertung ist ab ca. 18:00 Uhr (nachdem die
          Sportler gelaufen sind)
        </p>

        <p>
          Es startet alle 30 Sekunden ein Teilnehmer,
          <NuxtLink to="/wettkampf/regeln">alles weitere in den Regeln</NuxtLink>.
        </p>
      </div>
    </div>
  </section>
</template>
