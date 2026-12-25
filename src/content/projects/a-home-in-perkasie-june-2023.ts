import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/a-home-in-perkasie-june-2023";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/a-home-in-perkasie-june-2023/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/a-home-in-perkasie-june-2023.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "a-home-in-perkasie-june-2023",
  title: "A Classic Colonial on a Leafy Lot — Perkasie",
  description:
    "Photography of a classic colonial home with a brick fireplace, sky-blue bedrooms and a large green yard in Perkasie, PA, photographed by OM Media.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "June 2023",
      date: "2023-06-28",
      source: { system: "hdphotohub", siteId: 1026242 },
    },
  ],

  locality: "Perkasie, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],


  intro: [
    "OM Media photographed this Perkasie home in June 2023.",
    "The photos show a white colonial framed by mature trees, a family room with a full brick fireplace, a wood-panelled den, soft blue bedrooms and a spacious lower level with plenty of room to grow.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Front of the home with brick and white siding among trees"),
    image("main", "02-photo-02.jpg", "White colonial on a wide green lawn"),
    image("main", "03-photo-03.jpg", "Family room with full-wall brick fireplace"),
    image("main", "04-photo-04.jpg", "Den with wood-panelled walls and sliding door"),
    image("main", "05-photo-05.jpg", "Entry hall with staircase and chandelier"),
    image("main", "06-photo-06.jpg", "Sky-blue bedroom with window"),
    image("main", "07-photo-07.jpg", "Blue bedroom with wood closet doors"),
    image("main", "08-photo-08.jpg", "Open lower level with staircase"),
  ],
};
