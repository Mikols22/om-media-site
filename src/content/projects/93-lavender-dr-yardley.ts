import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/93-lavender-dr-yardley";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/93-lavender-dr-yardley/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/93-lavender-dr-yardley.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "93-lavender-dr-yardley",
  title: "93 Lavender Dr, Yardley",
  description:
    "Real estate photography of 93 Lavender Dr, a carriage home in a newly built community in Yardley, PA, listed by Martin Millner and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "July 2022",
      date: "2022-07-05",
      source: { system: "hdphotohub", siteId: 642048 },
    },
  ],

  address: "93 Lavender Dr, Yardley, PA",
  locality: "Yardley, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Martin Millner",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 93 Lavender Dr in July 2022.",
    "The photos show a white-sided home with a garage, a dining room with a chandelier, a white kitchen with an island, a glass shower, a finished lower level and an aerial view of the community.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "White-sided home with a garage and front walk"),
    image("main", "02-photo-02.jpg", "Dining room with a chandelier and wood table"),
    image("main", "03-photo-03.jpg", "White kitchen with an island and open living area"),
    image("main", "04-photo-04.jpg", "Bathroom with a glass shower and double vanity"),
    image("main", "05-photo-05.jpg", "Finished lower level with a sectional"),
    image("main", "06-photo-06.jpg", "Bedroom beside a walk-in closet"),
    image("main", "07-photo-07.jpg", "Aerial view of the community and surrounding fields"),
  ],
};
