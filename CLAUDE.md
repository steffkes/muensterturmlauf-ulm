# Münsterturmlauf Ulm – Website

Nuxt 3 + Bulma 1. Gemeinsame Basis ist der [Competitions-Layer](https://github.com/steffkes/competitions-layer),
Anleitung in dessen README (Branch `competitions-template`).
Das Vorschaubild `public/og.jpg` entsteht nach den Vorgaben im README des Layers, Abschnitt „Vorschaubild“.
Dev-Server nur über Docker: `docker compose up app`, der Port steht in der `docker-compose.yml`. Kein npm/node auf dem Host.

## Grundregeln fürs Bauen

1. **Komponente vor Eigenbau.** Wiederkehrende oder in sich geschlossene Bausteine sind Komponenten in `components/`,
   Unterschiede laufen über Props. Vor neuem Markup erst nachsehen, was es schon gibt: im Projekt, im Layer und in den
   Schwesterseiten (vor allem Eskalation Frankfurt). Passt etwas fast, um eine Prop erweitern statt eine zweite Version
   zu bauen.
2. **Bulma vor eigenem CSS.** Alles, was Bulma sein kann, ist Bulma (columns, grid, level, image, button, Abstände,
   Text- und Farb-Helfer …). Eigenes CSS nur, wo Bulma nichts hat, dann `scoped`. Akzentfarbe über `--bulma-primary`
   (in `app.vue`), nicht als fester Farbwert. Beim Anfassen vorhandenen Code gleich mit umbauen.
3. **Daten an einer Stelle.** Name, Ort, Datum und Kontakt stehen in `event.js`, Navigation und die Schalter
   für die Allgemeinen Bedingungen in `app.config.ts`. Titel und Beschreibung einer Seite setzt `useSeitenMeta`.
4. **Texte** folgen dem Styleguide `../../eskalation-frankfurt/styleguide-kommunikation.md`.

## Komponenten

Keine zentrale Liste, die veraltet. Jede neue Komponente beschreibt sich im Kommentar ganz oben: wofür sie da ist und
welche Props sie nimmt. Wer eine Komponente ändert, hält diesen Kopf aktuell.
