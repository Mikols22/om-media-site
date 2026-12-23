import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/a-home-in-lumberville-february-2024";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/a-home-in-lumberville-february-2024/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/a-home-in-lumberville-february-2024.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "a-home-in-lumberville-february-2024",
  title: "A Stone Hillside Retreat in the Snow — Lumberville",
  description:
    "Winter real estate photography of a stone hillside home overlooking wooded valleys in Lumberville, PA, photographed by OM Media.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "February 2024",
      date: "2024-02-13",
      source: { system: "hdphotohub", siteId: 1316965 },
    },
  ],

  locality: "Lumberville, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],


  intro: [
    "OM Media photographed this Lumberville home in February 2024.",
    "The photos show a stone-and-glass home with decks set into a snowy hillside, a creek running through the woods and aerial views across rolling wooded hills.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Stone home with wide decks on a snowy hillside"),
    image("main", "02-photo-02.jpg", "Stone home with a gabled entry and snowy steps"),
    image("main", "03-photo-03.jpg", "Snow-covered woods around the property"),
    image("main", "04-photo-04.jpg", "Creek winding through snowy woods"),
    image("main", "05-photo-05.jpg", "Sun shining through snowy trees"),
    image("main", "06-photo-06.jpg", "Aerial view of snow-dusted wooded hills"),
  ],
};
