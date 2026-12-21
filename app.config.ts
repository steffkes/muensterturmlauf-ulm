// Was der Münsterturmlauf anders macht als die Vorgaben im Competitions-Layer
// (github:steffkes/competitions-layer, Branch competitions-template, app.config.ts).
export default defineAppConfig({
  competition: {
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
