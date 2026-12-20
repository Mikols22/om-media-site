import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/a-home-in-willow-grove-september-2025";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/a-home-in-willow-grove-september-2025/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/a-home-in-willow-grove-september-2025.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "a-home-in-willow-grove-september-2025",
  title: "A Bright Split-Level Home — Willow Grove",
  description:
    "Real estate photography of a bright split-level family home in Willow Grove, PA, photographed by OM Media in September 2025.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "September 2025",
      date: "2025-09-09",
      source: { system: "hdphotohub", siteId: 2522105 },
    },
  ],

  locality: "Willow Grove, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],


  intro: [
    "OM Media photographed this Willow Grove home in September 2025.",
    "Hardwood floors, a white kitchen, sliding doors to the yard and a big shaded lawn make it an easy family home.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Split-level home with a two-car garage"),
    image("main", "02-photo-02.jpg", "Bright room with sliding doors and hardwood"),
    image("main", "03-photo-03.jpg", "Living room with a fireplace"),
    image("main", "04-photo-04.jpg", "White kitchen with stainless appliances"),
    image("main", "05-photo-05.jpg", "Bedroom with a ceiling fan"),
    image("main", "06-photo-06.jpg", "Finished lower level"),
    image("main", "07-photo-07.jpg", "Shaded backyard with a large tree"),
    image("main", "08-photo-08.jpg", "Patio and side yard"),
  ],
};
