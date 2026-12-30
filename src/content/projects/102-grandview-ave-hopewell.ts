import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/102-grandview-ave-hopewell";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/102-grandview-ave-hopewell/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/102-grandview-ave-hopewell.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "102-grandview-ave-hopewell",
  title: "102 Grandview Ave, Hopewell",
  description:
    "Real estate photography of 102 Grandview Ave, an elegant home with a library, a curved iron staircase and a gourmet kitchen in Hopewell, NJ, listed by Yael Zakut and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "October 2021",
      date: "2021-10-07",
      source: { system: "hdphotohub", siteId: 387653 },
    },
  ],

  address: "102 Grandview Ave, Hopewell, NJ",
  locality: "Hopewell, NJ",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Yael Zakut",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 102 Grandview Ave for Yael Zakut in October 2021. The listing shows a two-story library with a fireplace and balcony, a curved staircase with an ornate iron railing, a kitchen with a granite island and a foyer with an arched wood door and crystal chandelier.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Two-story library with bookshelves, a fireplace and balcony"),
    image("main", "02-photo-02.jpg", "Dining room with hardwood floors opening to the living room"),
    image("main", "03-photo-03.jpg", "Kitchen with a granite island, range hood and wall ovens"),
    image("main", "04-photo-04.jpg", "Curved staircase with an ornate iron railing"),
    image("main", "05-photo-05.jpg", "Crystal chandelier against a green wall"),
    image("main", "06-photo-06.jpg", "Close-up of an ornate carved stone counter edge"),
    image("main", "07-photo-07.jpg", "Kitchen range hood framed by cream cabinetry"),
    image("main", "08-photo-08.jpg", "Foyer with an arched wood door, crystal chandelier and curved staircase"),
  ],
};
