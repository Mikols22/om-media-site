import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/2200-arch-st-philadelphia";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/2200-arch-st-philadelphia/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/2200-arch-st-philadelphia.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "2200-arch-st-philadelphia",
  title: "2200 Arch St, Philadelphia",
  description:
    "Real estate photography of a loft-style condo at 2200 Arch St in Philadelphia, PA, with floor-to-ceiling windows and city views, listed by Team Whetzel and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "March 2023",
      date: "2023-03-30",
      source: { system: "hdphotohub", siteId: 899205 },
    },
  ],

  address: "2200 Arch St, Philadelphia, PA",
  locality: "Philadelphia, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Team Whetzel",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 2200 Arch St in March 2023.",
    "The listing shows an open loft with floor-to-ceiling windows, an open kitchen and living area, sunset views of the Philadelphia skyline and a stacked washer and dryer.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Open loft living and kitchen area with track lighting"),
    image("main", "02-photo-02.jpg", "Living area with a sofa and floor-to-ceiling windows"),
    image("main", "03-photo-03.jpg", "Philadelphia skyline at dusk through tall windows"),
    image("main", "04-photo-04.jpg", "Breakfast counter with stools and wall art"),
    image("main", "05-photo-05.jpg", "Kitchen with stainless-steel appliances and city view"),
    image("main", "06-photo-06.jpg", "Living area with a wall-mounted TV and armchair"),
    image("main", "07-photo-07.jpg", "Stacked washer and dryer beside a glass shower"),
    image("main", "08-photo-08.jpg", "Open loft seen from the living area"),
  ],
};
