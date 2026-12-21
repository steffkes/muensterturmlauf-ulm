<script setup>
// Gerüst, Navigation und Footer kommen aus dem Competitions-Layer
// (CompetitionsLayout). Hier steht nur, was der Münsterturmlauf anders macht:
// das Web-App-Manifest und das 96er-Favicon.
const { event, subline } = await useEvent();

useHead({
  link: [
    { rel: "icon", type: "image/png", href: "/favicon-96x96.png", sizes: "96x96" },
    { rel: "manifest", href: "/site.webmanifest" },
  ],
});
</script>

<template>
  <CompetitionsLayout :event="event" :subline="subline">
    <slot />
  </CompetitionsLayout>
</template>
