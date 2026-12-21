<script setup>
useSeitenMeta({ title: "Bestzeiten" });

// Aus firefighter-competitions-data/data/results/260522_recanVcyBiGQJIMUI_ulm.jsonl
// (Platz 1 je Kategorie). Gelaufen wird nur mit PA und im Einzelstart.
const wertungen = [
  { name: "Männer", zeit: "00:04:49,2", person: "🇩🇪 Ferdinand Oser" },
  { name: "Frauen", zeit: "00:06:52,8", person: "🇩🇪 Julia Steppacher" },
];
</script>

<template>
  <section class="section">
    <div class="container is-max-desktop">
      <PageIntro title="Die Bestzeiten" />

      <div class="tabs">
        <ul>
          <li class="is-active">
            <a><span>2026</span></a>
          </li>
        </ul>
      </div>

      <div class="table-container">
        <table class="table is-fullwidth is-striped">
          <thead>
            <tr>
              <th>&nbsp;</th>
              <th>Mit PA</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="w in wertungen" :key="w.name">
              <th>{{ w.name }}</th>
              <td>
                <time>{{ w.zeit }}</time>
                <span class="is-block has-text-grey">{{ w.person }}</span>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </section>
</template>

<style scoped>
/* Bulma hat keinen Helfer für gleich breite Ziffern */
time {
  font-variant-numeric: tabular-nums;
}
</style>
