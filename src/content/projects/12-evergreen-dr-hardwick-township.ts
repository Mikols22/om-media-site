import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/12-evergreen-dr-hardwick-township";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/12-evergreen-dr-hardwick-township/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/12-evergreen-dr-hardwick-township.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "12-evergreen-dr-hardwick-township",
  title: "12 Evergreen Dr, Hardwick Township",
  description:
    "Real estate photography of 12 Evergreen Dr, a grey colonial on a wooded hillside lot with a stone fireplace and games room in Hardwick Township, NJ, listed by Evelyn Tilney. Photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "May 2022",
      date: "2022-05-04",
      source: { system: "hdphotohub", siteId: 512265 },
    },
  ],

  address: "12 Evergreen Dr, Hardwick Township, NJ",
  locality: "Hardwick Township, NJ",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Evelyn Tilney",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 12 Evergreen Dr in May 2022.",
    "The photos show aerial views over the surrounding forest, a stone fireplace in the family room, a lower-level games room and a deck overlooking the trees.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Aerial view of the home within a forested landscape"),
    image("main", "02-photo-02.jpg", "Grey colonial with a covered entry and white trim"),
    image("main", "03-photo-03.jpg", "Family room with a stone fireplace and ceiling fan"),
    image("main", "04-photo-04.jpg", "Laundry room with front-loading machines and shelving"),
    image("main", "05-photo-05.jpg", "Bedroom with a ceiling fan, blue bedding and wood furniture"),
    image("main", "06-photo-06.jpg", "Lower-level games room with a foosball table"),
    image("main", "07-photo-07.jpg", "Lower-level space with a large aquarium and wood cabinets"),
    image("main", "08-photo-08.jpg", "Deck view over the treetops of the wooded lot"),
  ],
};
