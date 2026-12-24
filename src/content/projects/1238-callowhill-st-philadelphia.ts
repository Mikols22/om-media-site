import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/1238-callowhill-st-philadelphia";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/1238-callowhill-st-philadelphia/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/1238-callowhill-st-philadelphia.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "1238-callowhill-st-philadelphia",
  title: "1238 Callowhill St, Philadelphia",
  description:
    "Real estate photography of 1238 Callowhill St, a light-filled loft-style home with a spiral staircase and skylights in Philadelphia, PA, listed by Franz Rabauer and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "October 2023",
      date: "2023-10-14",
      source: { system: "hdphotohub", siteId: 1159775 },
    },
  ],

  address: "1238 Callowhill St, Philadelphia, PA",
  locality: "Philadelphia, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Franz Rabauer",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 1238 Callowhill St in October 2023.",
    "The photos show bright white rooms full of art, a large walk-in wardrobe, a spiral staircase, a skylit bedroom and a living room with tall windows and hardwood floors.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Bright entry room with white walls and wood floors"),
    image("main", "02-photo-02.jpg", "Bedroom with a colourful bedspread and eclectic decor"),
    image("main", "03-photo-03.jpg", "Large walk-in wardrobe lined with clothing and shoes"),
    image("main", "04-photo-04.jpg", "Living area with a spiral staircase, patterned rug and tall windows"),
    image("main", "05-photo-05.jpg", "Skylit bedroom with a blue bedspread and decorative vases"),
    image("main", "06-photo-06.jpg", "Bathroom with a tub and colourful textiles"),
    image("main", "07-photo-07.jpg", "Living room with sofas, tall windows and hardwood floors"),
  ],
};
