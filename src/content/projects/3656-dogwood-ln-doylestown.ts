import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/3656-dogwood-ln-doylestown";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/3656-dogwood-ln-doylestown/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/3656-dogwood-ln-doylestown.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "3656-dogwood-ln-doylestown",
  title: "3656 Dogwood Ln, Doylestown",
  description:
    "Real estate photography of 3656 Dogwood Ln, a stone home on a wooded lot in Doylestown, PA, listed by Cary Simons and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "March 2023",
      date: "2023-03-28",
      source: { system: "hdphotohub", siteId: 907845 },
    },
  ],

  address: "3656 Dogwood Ln, Doylestown, PA",
  locality: "Doylestown, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Cary Simons",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 3656 Dogwood Ln in March 2023.",
    "The listing shows a stone home set among trees, a family room with a stone fireplace wall, a wood kitchen, bright bedrooms and a home gym.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Stone home among trees in Doylestown"),
    image("main", "02-photo-02.jpg", "Family room with a stone fireplace wall and TV"),
    image("main", "03-photo-03.jpg", "Kitchen with wood cabinets, an island and windows"),
    image("main", "04-photo-04.jpg", "Bedroom with a ceiling fan and grey walls"),
    image("main", "05-photo-05.jpg", "Home gym with a weight rack and mirror"),
    image("main", "06-photo-06.jpg", "Bedroom with blue walls and framed art"),
    image("main", "07-photo-07.jpg", "Stone home and patio on the wooded lot"),
    image("main", "08-photo-08.jpg", "Family room with a stone wall, armchairs and built-ins"),
  ],
};
