import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/147-ealer-hill-rd-kintnersville";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/147-ealer-hill-rd-kintnersville/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/147-ealer-hill-rd-kintnersville.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "147-ealer-hill-rd-kintnersville",
  title: "147 Ealer Hill Rd, Kintnersville",
  description:
    "Real estate photography of 147 Ealer Hill Rd, a country home on wooded acreage in Kintnersville, PA, listed by Beth Danese and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "March 2023",
      date: "2023-03-26",
      source: { system: "hdphotohub", siteId: 903074 },
    },
  ],

  address: "147 Ealer Hill Rd, Kintnersville, PA",
  locality: "Kintnersville, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Beth Danese",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 147 Ealer Hill Rd in March 2023.",
    "The listing shows a home on a wooded hillside, a dining area with a wood stove, a bright family room, updated bathrooms and aerial views over the surrounding countryside.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Home with a front lawn and trees in Kintnersville"),
    image("main", "02-photo-02.jpg", "Bedroom with white furniture and a window"),
    image("main", "03-photo-03.jpg", "Dining area with a wood stove and hardwood floors"),
    image("main", "04-photo-04.jpg", "Family room with a red sofa and ceiling fan"),
    image("main", "05-photo-05.jpg", "Bathroom with a glass shower and white vanity"),
    image("main", "06-photo-06.jpg", "Bedroom with a TV and patterned throw"),
    image("main", "07-photo-07.jpg", "Aerial view of the property in the wooded hills"),
    image("main", "08-photo-08.jpg", "Aerial view of the home and flowering trees"),
  ],
};
