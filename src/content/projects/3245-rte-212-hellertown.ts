import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/3245-rte-212-hellertown";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/3245-rte-212-hellertown/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/3245-rte-212-hellertown.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "3245-rte-212-hellertown",
  title: "3245 Rte 212, Hellertown",
  description:
    "Real estate photography of 3245 Rte 212, a historic-style farmhouse with a covered porch in Hellertown, PA, listed by Beth Danese and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "April 2023",
      date: "2023-04-16",
      source: { system: "hdphotohub", siteId: 929818 },
    },
  ],

  address: "3245 Rte 212, Hellertown, PA",
  locality: "Hellertown, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Beth Danese",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 3245 Rte 212 in April 2023.",
    "The listing shows a farmhouse with red shutters and a front porch, a beamed dining room, a white kitchen with exposed brick and bright, airy bedrooms.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Farmhouse with red shutters and a covered front porch in Hellertown"),
    image("main", "02-photo-02.jpg", "Dining room with exposed beams, a wood table and chandelier"),
    image("main", "03-photo-03.jpg", "White kitchen with exposed brick and open shelving"),
    image("main", "04-photo-04.jpg", "Stacked washer and dryer beside a window"),
    image("main", "05-photo-05.jpg", "Living room with a grey sofa and patterned rug"),
    image("main", "06-photo-06.jpg", "Nursery with a white crib and wall art"),
    image("main", "07-photo-07.jpg", "Hallway with hardwood floors and a window"),
    image("main", "08-photo-08.jpg", "Rear view of the home with a detached garage"),
  ],
};
