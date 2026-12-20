import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/1504-springfield-ct-jamison";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/1504-springfield-ct-jamison/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/1504-springfield-ct-jamison.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "1504-springfield-ct-jamison",
  title: "1504 Springfield Ct, Jamison",
  description:
    "Real estate photography of 1504 Springfield Ct, a home in Jamison, PA, listed by Martin Millner.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "October 2025",
      date: "2025-10-07",
      source: { system: "hdphotohub", siteId: 2586531 },
    },
  ],

  address: "1504 Springfield Ct, Jamison, PA",
  locality: "Jamison, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Martin Millner",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed this Jamison home in October 2025.",
    "Spacious bedrooms, a white kitchen, a game room and a patio overlooking the common grounds round out the set.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Home at 1504 Springfield Ct"),
    image("main", "02-photo-02.jpg", "Spacious bedroom with neutral carpet"),
    image("main", "03-photo-03.jpg", "Bedroom with a floral bedspread"),
    image("main", "04-photo-04.jpg", "White kitchen with black counters"),
    image("main", "05-photo-05.jpg", "Staircase with built-in shelves"),
    image("main", "06-photo-06.jpg", "Patio with garden mums"),
    image("main", "07-photo-07.jpg", "Game room with a red carpet"),
    image("main", "08-photo-08.jpg", "Community parking and grounds"),
  ],
};
