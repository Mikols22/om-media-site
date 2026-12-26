import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/a-home-in-hatfield-february-2023";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/a-home-in-hatfield-february-2023/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/a-home-in-hatfield-february-2023.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "a-home-in-hatfield-february-2023",
  title: "A Classic Colonial with a Gazebo — Hatfield",
  description:
    "Real estate photography of a colonial home in Hatfield, PA, with a brick front walk, a red-cabinet kitchen and a garden gazebo, photographed by OM Media.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "February 2023",
      date: "2023-02-13",
      source: { system: "hdphotohub", siteId: 853121 },
    },
  ],

  locality: "Hatfield, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],


  intro: [
    "OM Media photographed this Hatfield home in February 2023.",
    "The photos show a colonial with a brick walkway, a carved fireplace mantel, a kitchen with red cabinets and stainless appliances, an updated bath and a backyard gazebo.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Colonial home with a brick front walk in Hatfield"),
    image("main", "02-photo-02.jpg", "Carved fireplace mantel with a decorative screen"),
    image("main", "03-photo-03.jpg", "Kitchen with red cabinets and stainless-steel appliances"),
    image("main", "04-photo-04.jpg", "Bathroom with a glass shower and white vanity"),
    image("main", "05-photo-05.jpg", "Room with two-tone walls and a ceiling fan"),
    image("main", "06-photo-06.jpg", "Home office with a desk and window"),
    image("main", "07-photo-07.jpg", "Glass shower with a handheld shower head"),
    image("main", "08-photo-08.jpg", "Back yard with a wooden gazebo"),
  ],
};
