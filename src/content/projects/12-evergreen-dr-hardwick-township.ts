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
    "12 Evergreen Dr in Hardwick Township — listing photography for Evelyn Tilney, May 2022.",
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
    "Photographed for Evelyn Tilney's listing in May 2022: the outside first, then the main rooms, the kitchen and baths, and the details buyers ask about.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "12 Evergreen Dr, Hardwick Township — photo 1"),
    image("main", "02-photo-02.jpg", "12 Evergreen Dr, Hardwick Township — photo 2"),
    image("main", "03-photo-03.jpg", "12 Evergreen Dr, Hardwick Township — photo 3"),
    image("main", "04-photo-04.jpg", "12 Evergreen Dr, Hardwick Township — photo 4"),
    image("main", "05-photo-05.jpg", "12 Evergreen Dr, Hardwick Township — photo 5"),
    image("main", "06-photo-06.jpg", "12 Evergreen Dr, Hardwick Township — photo 6"),
    image("main", "07-photo-07.jpg", "12 Evergreen Dr, Hardwick Township — photo 7"),
    image("main", "08-photo-08.jpg", "12 Evergreen Dr, Hardwick Township — photo 8"),
  ],
};
