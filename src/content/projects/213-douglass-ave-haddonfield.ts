import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/213-douglass-ave-haddonfield";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/213-douglass-ave-haddonfield/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/213-douglass-ave-haddonfield.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "213-douglass-ave-haddonfield",
  title: "213 Douglass Ave, Haddonfield",
  description:
    "Real estate photography of 213 Douglass Ave, a renovated two-story home with a front porch and new hardwood floors in Haddonfield, NJ, listed by Allen Kravitz and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "November 2021",
      date: "2021-11-30",
      source: { system: "hdphotohub", siteId: 427318 },
    },
  ],

  address: "213 Douglass Ave, Haddonfield, NJ",
  locality: "Haddonfield, NJ",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Allen Kravitz",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 213 Douglass Ave for Allen Kravitz in November 2021. The listing shows a grey two-story home with a covered front porch, bright open rooms with new honey-toned floors and a freshly finished lower level.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Grey two-story home with a covered front porch"),
    image("main", "02-photo-02.jpg", "Front yard with large trees"),
    image("main", "03-photo-03.jpg", "Open living area with new hardwood floors"),
    image("main", "04-photo-04.jpg", "Living room with a chandelier and white kitchen cabinets"),
    image("main", "05-photo-05.jpg", "Staircase with white balusters and wood treads"),
    image("main", "06-photo-06.jpg", "Hallway with white doors and hardwood floors"),
    image("main", "07-photo-07.jpg", "Bathroom with a white vanity and oval mirror"),
    image("main", "08-photo-08.jpg", "Finished lower level with wood-look floors"),
  ],
};
