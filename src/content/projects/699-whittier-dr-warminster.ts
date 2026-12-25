import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/699-whittier-dr-warminster";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/699-whittier-dr-warminster/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/699-whittier-dr-warminster.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "699-whittier-dr-warminster",
  title: "699 Whittier Dr, Warminster",
  description:
    "Real estate photography of 699 Whittier Dr, a two-storey home with a deck and large yard in Warminster, PA, listed by Cary Simons and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "June 2023",
      date: "2023-06-12",
      source: { system: "hdphotohub", siteId: 1007871 },
    },
  ],

  address: "699 Whittier Dr, Warminster, PA",
  locality: "Warminster, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Cary Simons",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed this Warminster listing in June 2023.",
    "The photos show a home set back on a wide lawn with a long driveway, a bright entry, a wood-panelled family room and a rear deck overlooking the green backyard.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Home on a wide lawn with long driveway"),
    image("main", "02-photo-02.jpg", "Front entry with glass storm door"),
    image("main", "03-photo-03.jpg", "Dining room with chandelier and window"),
    image("main", "04-photo-04.jpg", "Wood-panelled family room"),
    image("main", "05-photo-05.jpg", "Bedroom with window and desk"),
    image("main", "06-photo-06.jpg", "Rear of the home with wooden deck"),
    image("main", "07-photo-07.jpg", "Backyard lawn with trees"),
    image("main", "08-photo-08.jpg", "Front lawn and driveway on a sunny day"),
  ],
};
