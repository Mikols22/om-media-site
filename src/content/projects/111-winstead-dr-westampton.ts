import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/111-winstead-dr-westampton";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/111-winstead-dr-westampton/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/111-winstead-dr-westampton.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "111-winstead-dr-westampton",
  title: "111 Winstead Dr, Westampton",
  description:
    "Real estate photography of 111 Winstead Dr, a townhome with a bright living room and private patio in Westampton, NJ, listed by Tara DiBianca of Coldwell Banker Hearthside and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "August 2024",
      date: "2024-08-13",
      source: { system: "hdphotohub", siteId: 1643080 },
    },
  ],

  address: "111 Winstead Dr, Westampton, NJ",
  locality: "Westampton, NJ",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Tara DiBianca-Coldwell Banker Hearthside",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 111 Winstead Dr in August 2024.",
    "The photos show a townhome with a shady front lawn, a bright living room with a fireplace, an open dining area, comfortable bedrooms, refreshed baths and a fenced patio under the trees.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Townhome exterior with a shade tree and driveway"),
    image("main", "02-photo-02.jpg", "Living room with a fireplace, gray sofa and shelving"),
    image("main", "03-photo-03.jpg", "Dining area with a white table and wood-look floors"),
    image("main", "04-photo-04.jpg", "Bedroom with a ceiling fan and white closet doors"),
    image("main", "05-photo-05.jpg", "Bathroom with a wood vanity and sage-green walls"),
    image("main", "06-photo-06.jpg", "Powder room with a pedestal sink"),
    image("main", "07-photo-07.jpg", "Rear of the townhome with a fenced patio"),
    image("main", "08-photo-08.jpg", "Fenced patio with seating beneath tall trees"),
  ],
};
