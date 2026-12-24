import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/4928-cedar-ave-philadelphia";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/4928-cedar-ave-philadelphia/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/4928-cedar-ave-philadelphia.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "4928-cedar-ave-philadelphia",
  title: "4928 Cedar Ave, Philadelphia",
  description:
    "Real estate photography of 4928 Cedar Ave, a Victorian twin with a covered porch and a garden patio in Philadelphia, PA, listed by Team Whetzel and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "August 2023",
      date: "2023-08-15",
      source: { system: "hdphotohub", siteId: 1093165 },
    },
  ],

  address: "4928 Cedar Ave, Philadelphia, PA",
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
    "OM Media photographed 4928 Cedar Ave in August 2023.",
    "The photos show a brick Victorian with a wide front porch among trees, a porch with turquoise chairs, a garden patio with stone steps and planters, and the rear of the brick home.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Brick Victorian with a front porch among trees"),
    image("main", "02-photo-02.jpg", "Victorian facade and porch from the street"),
    image("main", "03-photo-03.jpg", "Porch with turquoise chairs and curtains"),
    image("main", "04-photo-04.jpg", "Garden patio with stone steps and planters"),
    image("main", "05-photo-05.jpg", "Side passage beside the brick home"),
    image("main", "06-photo-06.jpg", "Rear of the brick home with bay windows"),
    image("main", "07-photo-07.jpg", "Aerial view of the backyard garden"),
    image("main", "08-photo-08.jpg", "Covered porch with turquoise seating"),
  ],
};
