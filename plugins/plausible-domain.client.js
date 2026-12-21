// Plausible-Seite = Hostname ohne führendes www.
// Läuft vor dem Plausible-Plugin, das sonst den Hostnamen mit www nimmt.
export default defineNuxtPlugin({
  name: "plausible-domain",
  enforce: "pre",
  setup() {
    useRuntimeConfig().public.plausible.domain = window.location.hostname.replace(/^www\./, "");
  },
});
