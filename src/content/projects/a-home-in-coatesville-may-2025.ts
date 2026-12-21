import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/a-home-in-coatesville-may-2025";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/a-home-in-coatesville-may-2025/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/a-home-in-coatesville-may-2025.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "a-home-in-coatesville-may-2025",
  title: "A Renovated Home with a Modern Kitchen — Coatesville",
  description:
    "Real estate photography of a renovated home with a stone fireplace, a grey-and-white kitchen and a spacious lower level in Coatesville, PA, photographed by OM Media.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "May 2025",
      date: "2025-05-19",
      source: { system: "hdphotohub", siteId: 2191655 },
    },
  ],

  locality: "Coatesville, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],


  intro: [
    "OM Media photographed this Coatesville home in May 2025.",
    "The photos show a hilltop setting, a dark front door, a living room with a stone fireplace, a two-tone kitchen with an island and a large finished lower level.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Home on a green hillside above a quiet road"),
    image("main", "02-photo-02.jpg", "Entry with a dark wood front door and stone fireplace beside it"),
    image("main", "03-photo-03.jpg", "Bright room with a ceiling fan and dark wood floors"),
    image("main", "04-photo-04.jpg", "Living room with a stone fireplace and windows"),
    image("main", "05-photo-05.jpg", "Bathroom with a glass-door shower and white tub"),
    image("main", "06-photo-06.jpg", "Kitchen with white upper and grey lower cabinets and stainless appliances"),
    image("main", "07-photo-07.jpg", "Kitchen island with a white quartz top and pendant lights"),
    image("main", "08-photo-08.jpg", "Spacious lower level with a black ceiling and grey floor"),
  ],
};
