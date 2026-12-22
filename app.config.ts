// Was der Münsterturmlauf anders macht als die Vorgaben im Competitions-Layer
// (github:steffkes/competitions-layer, Branch competitions-template, app.config.ts).
export default defineAppConfig({
  competition: {
    // Das Logo bringt mit der weißen Scheibe seinen eigenen Grund mit
    hero: {
      verlauf: { desktop: false },
      // helles Foto ohne Verlauf: Datum in dunkler Schrift
      schrift: { desktop: "dunkel" },
    },

    navigation: [
      { to: "/", label: "Startseite" },
      {
        label: "Wettkampf",
        children: [
          { to: "/wettkampf/bestzeiten", label: "Bestzeiten" },
          { to: "/wettkampf/zeitplan", label: "Zeitplan" },
          { to: "/wettkampf/regeln", label: "Regeln" },
        ],
      },
    ],

    bedingungen: {
      atemschutz: "mit",
    },
  },
});
