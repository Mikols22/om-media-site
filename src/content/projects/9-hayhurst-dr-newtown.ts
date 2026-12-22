import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/9-hayhurst-dr-newtown";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/9-hayhurst-dr-newtown/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/9-hayhurst-dr-newtown.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "9-hayhurst-dr-newtown",
  title: "9 Hayhurst Dr, Newtown",
  description:
    "Real estate photography of 9 Hayhurst Dr, a home on open farmland with a gazebo and sweeping fall views in Newtown, PA, listed by Lorraine Eastman and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "October 2024",
      date: "2024-10-22",
      source: { system: "hdphotohub", siteId: 1695015 },
    },
  ],

  address: "9 Hayhurst Dr, Newtown, PA",
  locality: "Newtown, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Lorraine Eastman",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 9 Hayhurst Dr in October 2024.",
    "The photos show a country lane setting, a kitchen with open shelving and a stainless range, a bright living room, a wood-lined sauna, a garden gazebo and drone views over autumn fields.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Home set back from a country lane with a split-rail fence"),
    image("main", "02-photo-02.jpg", "Kitchen corner with green cabinets and open wood shelving"),
    image("main", "03-photo-03.jpg", "Kitchen with a stainless range, open shelves and wood floors"),
    image("main", "04-photo-04.jpg", "Bright living room with teal chairs and a white fireplace"),
    image("main", "05-photo-05.jpg", "Wood-lined sauna with a bench"),
    image("main", "06-photo-06.jpg", "Gazebo on a lawn overlooking open fields"),
    image("main", "07-photo-07.jpg", "Row of golden autumn trees beside a path"),
    image("main", "08-photo-08.jpg", "Aerial view of the property and surrounding autumn countryside"),
  ],
};
