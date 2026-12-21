// Titel und Beschreibung einer Seite, für Suche und Teilen-Vorschau zugleich.
// Ohne description gilt die Beschreibung aus event.js.
import { event } from "../event";

export const useSeitenMeta = ({ title, description }) => {
  const teilenTitel = title.includes(event.name)
    ? title
    : `${event.name} · ${title}`;

  useSeoMeta({
    title,
    ogTitle: teilenTitel,
    twitterTitle: teilenTitel,
    ...(description && {
      description,
      ogDescription: description,
      twitterDescription: description,
    }),
  });
};
