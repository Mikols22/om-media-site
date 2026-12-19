import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/563-cherry-valley-rd-princeton";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/563-cherry-valley-rd-princeton/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/563-cherry-valley-rd-princeton.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "563-cherry-valley-rd-princeton",
  title: "563 Cherry Valley Rd, Princeton",
  description:
    "563 Cherry Valley Rd in Princeton — listing photography for Yael Zakut, October 2023.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "October 2023",
      date: "2023-10-15",
      source: { system: "hdphotohub", siteId: 1161729 },
    },
  ],

  address: "563 Cherry Valley Rd, Princeton, NJ",
  locality: "Princeton, NJ",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Yael Zakut",
      role: "Listing Agent",
    },
  ],

  intro: [
    "Photographed for Yael Zakut's listing in October 2023: the outside first, then the main rooms, the kitchen and baths, and the details buyers ask about.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "563 Cherry Valley Rd, Princeton — photo 1"),
    image("main", "02-photo-02.jpg", "563 Cherry Valley Rd, Princeton — photo 2"),
    image("main", "03-photo-03.jpg", "563 Cherry Valley Rd, Princeton — photo 3"),
    image("main", "04-photo-04.jpg", "563 Cherry Valley Rd, Princeton — photo 4"),
    image("main", "05-photo-05.jpg", "563 Cherry Valley Rd, Princeton — photo 5"),
    image("main", "06-photo-06.jpg", "563 Cherry Valley Rd, Princeton — photo 6"),
    image("main", "07-photo-07.jpg", "563 Cherry Valley Rd, Princeton — photo 7"),
    image("main", "08-photo-08.jpg", "563 Cherry Valley Rd, Princeton — photo 8"),
  ],
};
