import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/254-us-202-206-bedminster";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/254-us-202-206-bedminster/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/254-us-202-206-bedminster.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "254-us-202-206-bedminster",
  title: "254 US-202 #206, Bedminster",
  description:
    "Real estate photography of 254 US-202 #206, a red-brick professional building with office suites in Bedminster, NJ, listed by Devon LeCompte and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "January 2023",
      date: "2023-01-11",
      source: { system: "hdphotohub", siteId: 829551 },
    },
  ],

  address: "254 US-202 #206, Bedminster, NJ",
  locality: "Bedminster, NJ",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Devon LeCompte",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 254 US-202 #206 in January 2023.",
    "The photos show the brick building and its streetscape, a blue-doored entry with exposed beams and bright white office rooms.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Street view of the red-brick building and neighboring offices"),
    image("main", "02-photo-02.jpg", "Parking area in front of the brick building"),
    image("main", "03-photo-03.jpg", "Entry with a blue door and exposed wooden beams"),
    image("main", "04-photo-04.jpg", "Small room with a wood vanity and white walls"),
    image("main", "05-photo-05.jpg", "Bright office with a window and coffered ceiling"),
    image("main", "06-photo-06.jpg", "Roadside directory sign in front of the building"),
    image("main", "07-photo-07.jpg", "Street view along the road past the building"),
    image("main", "08-photo-08.jpg", "Tenant directory sign beside the brick building"),
  ],
};
