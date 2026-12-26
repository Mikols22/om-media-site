import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/630-pierce-st-philadelphia";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/630-pierce-st-philadelphia/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/630-pierce-st-philadelphia.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "630-pierce-st-philadelphia",
  title: "630 Pierce St, Philadelphia",
  description:
    "Real estate photography of 630 Pierce St, a modern rowhome with a private patio in Philadelphia, PA, listed by Team Whetzel and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "April 2023",
      date: "2023-04-12",
      source: { system: "hdphotohub", siteId: 923811 },
    },
  ],

  address: "630 Pierce St, Philadelphia, PA",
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
    "OM Media photographed 630 Pierce St in April 2023.",
    "The listing shows a modern facade, an open dining area beside a floating staircase, a soft lilac bedroom, a navy built-in office and a fenced patio for outdoor dining.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Modern rowhome facade on Pierce Street in Philadelphia"),
    image("main", "02-photo-02.jpg", "Dining area beside a staircase with black railings"),
    image("main", "03-photo-03.jpg", "Kitchen and dining space with grey floors"),
    image("main", "04-photo-04.jpg", "Bedroom with lilac bedding and a window"),
    image("main", "05-photo-05.jpg", "Nursery with a white crib and recliner"),
    image("main", "06-photo-06.jpg", "Office with navy built-in shelving and a desk"),
    image("main", "07-photo-07.jpg", "Fenced back patio with steps and outdoor dining"),
    image("main", "08-photo-08.jpg", "Patio with an umbrella, table and wood fence"),
  ],
};
