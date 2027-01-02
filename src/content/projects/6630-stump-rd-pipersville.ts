import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/6630-stump-rd-pipersville";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/6630-stump-rd-pipersville/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/6630-stump-rd-pipersville.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "6630-stump-rd-pipersville",
  title: "6630 Stump Rd, Pipersville",
  description:
    "Real estate photography of 6630 Stump Rd, a farmhouse with beamed ceilings, antique-filled rooms and a green-cabinet laundry in Pipersville, PA, listed by Doug Pearson. Photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "February 2021",
      date: "2021-02-04",
      source: { system: "hdphotohub", siteId: 203317 },
    },
  ],

  address: "6630 Stump Rd, Pipersville, PA",
  locality: "Pipersville, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Doug Pearson",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 6630 Stump Rd for Doug Pearson in February 2021.",
    "The photos show the farmhouse and outbuilding in the snow, rooms with exposed beams and oriental rugs, and charming antique-styled bedrooms.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Farmhouse and outbuilding on a snowy lot"),
    image("main", "02-photo-02.jpg", "Yellow outbuilding beside the pool area"),
    image("main", "03-photo-03.jpg", "Sitting room with a staircase, wood furniture and oriental rug"),
    image("main", "04-photo-04.jpg", "Dining room with exposed beams and a long wood table"),
    image("main", "05-photo-05.jpg", "Bedroom with an iron bed and framed art"),
    image("main", "06-photo-06.jpg", "Bedroom with white bedding and antique furniture"),
    image("main", "07-photo-07.jpg", "Laundry room with green cabinets and washer-dryer"),
    image("main", "08-photo-08.jpg", "Bathroom with a pedestal sink and framed mirror"),
  ],
};
