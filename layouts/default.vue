<script setup>
// Gerüst, Navigation und Footer kommen aus dem Competitions-Layer
// (CompetitionsLayout). Hier steht nur, was der Münsterturmlauf anders macht:
// Plausible (über die Rewrites in vercel.json) und das Web-App-Manifest.
const { event, subline } = await useEvent();

useHead({
  script: [
    {
      src: "/pl/script.js",
      "data-api": "/pl/event",
      "data-domain": new URL(event.url).hostname,
      defer: true,
    },
  ],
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
