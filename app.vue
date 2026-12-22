<template>
  <NuxtLayout>
    <NuxtPage />
  </NuxtLayout>
</template>

<style>
/* Bulma primary = dunkles Grau #1f1c1c aus dem Logo (das Logo ist rein grau), weiße Schrift darauf */
:root {
  --bulma-primary-h: 0deg;
  --bulma-primary-s: 5%;
  --bulma-primary-l: 12%;
  --bulma-primary-invert-l: 100%;
}

/* Hero-Bild (hochkant): mobil etwas oberhalb der Mitte, Desktop ganz oben,
   damit das Münster mit Turmspitze groß im Bild steht.
   Überschreibt background-position aus CompetitionsHero des Layers. */
.hero-column .hero-image {
  background-position: 50% 20%;
}
.hero-column .hero-image.is-hidden-touch {
  background-position: 50% 0%;
}
</style>
