import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/2623-e-huntingdon-st-philadelphia";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/2623-e-huntingdon-st-philadelphia/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/2623-e-huntingdon-st-philadelphia.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "2623-e-huntingdon-st-philadelphia",
  title: "2623 E Huntingdon St, Philadelphia",
  description:
    "Real estate photography of 2623 E Huntingdon St, a brick rowhome with hardwood floors and bright bedrooms in Philadelphia, PA, listed by Kim Whetzel and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "July 2025",
      date: "2025-07-10",
      source: { system: "hdphotohub", siteId: 2365469 },
    },
  ],

  address: "2623 E Huntingdon St, Philadelphia, PA",
  locality: "Philadelphia, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Kim Whetzel",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 2623 E Huntingdon St in Philadelphia in July 2025.",
    "The photos show the brick façade, sunny rooms with hardwood floors and ceiling fans, an open living space and off-street parking out back.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Brick rowhome façade on a sunny city street"),
    image("main", "02-photo-02.jpg", "Living room with hardwood floors, a ceiling fan and a home office desk"),
    image("main", "03-photo-03.jpg", "Bedroom with hardwood floors, a large bed and two windows"),
    image("main", "04-photo-04.jpg", "Bedroom with a glass-panel wardrobe and patterned bedding"),
    image("main", "05-photo-05.jpg", "Bedroom with a platform bed, open shelving and wood floors"),
    image("main", "06-photo-06.jpg", "Open living room with a teal sectional, ceiling fan and kitchen beyond"),
    image("main", "07-photo-07.jpg", "Living room with teal sofa, keyboard and a television on a stand"),
    image("main", "08-photo-08.jpg", "Rear parking pad beside the home under a blue sky"),
  ],
};
