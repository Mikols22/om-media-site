import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/blue-white-interior-newtown-kate-lee";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/blue-white-interior-newtown-kate-lee/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/blue-white-interior-newtown-kate-lee.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "blue-white-interior-newtown-kate-lee",
  title: "A Blue-and-White Interior — Newtown",
  description:
    "Interior design photography of a blue-and-white home in Newtown, PA, designed by Kate Lee Designs and photographed by OM Media.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "April 2023",
      date: "2023-04-10",
      source: { system: "hdphotohub", siteId: 876589 },
    },
  ],

  locality: "Newtown, PA",

  industries: ["interior-design"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Kate Lee",
      role: "Interior Designer",
      company: "Kate Lee Designs",
    },
  ],

  intro: [
    "OM Media photographed this Newtown interior for Kate Lee Designs in April 2023.",
    "Navy doors with brass hardware, a herringbone-floored bar, a gold sunburst mirror and light-filled white living spaces define the design.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "White hallway with a doorway and wood floor"),
    image("main", "02-photo-02.jpg", "Navy double doors with long brass handles"),
    image("main", "03-photo-03.jpg", "Brass wall sconce on a dark wall"),
    image("main", "04-photo-04.jpg", "Living room with a white sofa, round coffee table and framed art"),
    image("main", "05-photo-05.jpg", "Bar with dark cabinetry and a herringbone floor"),
    image("main", "06-photo-06.jpg", "Gold sunburst mirror on a white wall"),
    image("main", "07-photo-07.jpg", "Bright kitchen and seating area with a pendant light"),
    image("main", "08-photo-08.jpg", "White living room open to the kitchen and stairs"),
  ],
};
