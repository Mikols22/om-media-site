import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/130-e-court-st-doylestown";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/130-e-court-st-doylestown/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/130-e-court-st-doylestown.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "130-e-court-st-doylestown",
  title: "130 E Court St, Doylestown",
  description:
    "Real estate photography of 130 E Court St, a brick townhome with a garden in Doylestown, PA, listed by Lisa Povlow and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "February 2023",
      date: "2023-02-21",
      source: { system: "hdphotohub", siteId: 858459 },
    },
  ],

  address: "130 E Court St, Doylestown, PA",
  locality: "Doylestown, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Lisa Povlow",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 130 E Court St in February 2023.",
    "The listing shows a red-brick facade on a leafy street, an entry opening to a fireplace sitting room, classical columns, a garden lawn and an aerial view of the neighbourhood.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Red-brick townhomes on East Court Street in Doylestown"),
    image("main", "02-photo-02.jpg", "Entry doors opening to a sitting room with a fireplace"),
    image("main", "03-photo-03.jpg", "Brick wall and window detail"),
    image("main", "04-photo-04.jpg", "Staircase with white walls"),
    image("main", "05-photo-05.jpg", "Garden lawn with flowering shrubs behind the home"),
    image("main", "06-photo-06.jpg", "White Ionic column detail"),
    image("main", "07-photo-07.jpg", "Bathroom with a dark vanity and granite counter"),
    image("main", "08-photo-08.jpg", "Aerial view of the brick townhomes and street"),
  ],
};
