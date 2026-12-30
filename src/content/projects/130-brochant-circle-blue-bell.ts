import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/130-brochant-circle-blue-bell";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/130-brochant-circle-blue-bell/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/130-brochant-circle-blue-bell.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "130-brochant-circle-blue-bell",
  title: "130 Brochant Circle, Blue Bell",
  description:
    "Real estate photography of 130 Brochant Circle, a stucco colonial with a white kitchen and a brick fireplace in Blue Bell, PA, listed by Rachel Crowl-McGrath and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "November 2021",
      date: "2021-11-19",
      source: { system: "hdphotohub", siteId: 423677 },
    },
  ],

  address: "130 Brochant Circle, Blue Bell, PA",
  locality: "Blue Bell, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Rachel Crowl-McGrath",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 130 Brochant Circle for Rachel Crowl-McGrath in November 2021. The listing shows a two-story colonial among autumn trees, a white kitchen with a gas range, a sunny family room and a primary bath with a jetted tub and glass shower.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Two-story colonial with a manicured lawn and autumn trees"),
    image("main", "02-photo-02.jpg", "Aerial view of the home and neighbourhood in autumn colour"),
    image("main", "03-photo-03.jpg", "White kitchen with a gas range and tile floor"),
    image("main", "04-photo-04.jpg", "Family room with navy velvet armchairs and a wood table"),
    image("main", "05-photo-05.jpg", "Primary bath with a jetted tub, glass shower and skylight"),
    image("main", "06-photo-06.jpg", "Bedroom with hardwood floors and a ceiling fan"),
    image("main", "07-photo-07.jpg", "Brick fireplace with a white mantel and decorative screen"),
    image("main", "08-photo-08.jpg", "Jetted tub with folded white towels"),
  ],
};
