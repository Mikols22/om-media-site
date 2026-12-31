import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/8500-seminole-st-philadelphia";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/8500-seminole-st-philadelphia/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/8500-seminole-st-philadelphia.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "8500-seminole-st-philadelphia",
  title: "8500 Seminole St, Philadelphia",
  description:
    "Real estate photography of 8500 Seminole St, a stone home with a pool and parklike gardens in Philadelphia, PA, listed by Nina Furia and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "July 2021",
      date: "2021-07-07",
      source: { system: "hdphotohub", siteId: 310635 },
    },
  ],

  address: "8500 Seminole St, Philadelphia, PA",
  locality: "Philadelphia, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Nina Furia",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed this Philadelphia listing in July 2021. The photos show a pool beside a garden, a stone home at dusk with a courtyard, sunlit interiors and sweeping lawns under mature trees.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Pool and lawn beside the house"),
    image("main", "02-photo-02.jpg", "Stone home and courtyard at dusk"),
    image("main", "03-photo-03.jpg", "Sitting room with a fireplace and window seat"),
    image("main", "04-photo-04.jpg", "Garden path beneath tall trees"),
    image("main", "05-photo-05.jpg", "Bright sitting room with blue accents"),
    image("main", "06-photo-06.jpg", "Sweeping lawn bordered by mature trees"),
    image("main", "07-photo-07.jpg", "Large shade tree on the lawn"),
    image("main", "08-photo-08.jpg", "Stone home lit at dusk"),
  ],
};
