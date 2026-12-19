import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/196-reservoir-rd-hopewell";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/196-reservoir-rd-hopewell/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/196-reservoir-rd-hopewell.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "196-reservoir-rd-hopewell",
  title: "196 Reservoir Rd, Hopewell",
  description:
    "196 Reservoir Rd in Hopewell — listing photography for Yael Zakut, April 2022.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "April 2022",
      date: "2022-04-08",
      source: { system: "hdphotohub", siteId: 529544 },
    },
  ],

  address: "196 Reservoir Rd, Hopewell, NJ",
  locality: "Hopewell, NJ",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Yael Zakut",
      role: "Listing Agent",
    },
  ],

  intro: [
    "Photographed for Yael Zakut's listing in April 2022: the outside first, then the main rooms, the kitchen and baths, and the details buyers ask about.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "196 Reservoir Rd, Hopewell — photo 1"),
    image("main", "02-photo-02.jpg", "196 Reservoir Rd, Hopewell — photo 2"),
    image("main", "03-photo-03.jpg", "196 Reservoir Rd, Hopewell — photo 3"),
    image("main", "04-photo-04.jpg", "196 Reservoir Rd, Hopewell — photo 4"),
    image("main", "05-photo-05.jpg", "196 Reservoir Rd, Hopewell — photo 5"),
    image("main", "06-photo-06.jpg", "196 Reservoir Rd, Hopewell — photo 6"),
    image("main", "07-photo-07.jpg", "196 Reservoir Rd, Hopewell — photo 7"),
    image("main", "08-photo-08.jpg", "196 Reservoir Rd, Hopewell — photo 8"),
  ],
};
