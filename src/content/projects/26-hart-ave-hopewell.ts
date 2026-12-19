import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/26-hart-ave-hopewell";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/26-hart-ave-hopewell/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/26-hart-ave-hopewell.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "26-hart-ave-hopewell",
  title: "26 Hart Ave, Hopewell",
  description:
    "26 Hart Ave in Hopewell — listing photography for Yael Zakut, June 2022.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "June 2022",
      date: "2022-06-26",
      source: { system: "hdphotohub", siteId: 628552 },
    },
  ],

  address: "26 Hart Ave, Hopewell, NJ",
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
    "Photographed for Yael Zakut's listing in June 2022: the outside first, then the main rooms, the kitchen and baths, and the details buyers ask about.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "26 Hart Ave, Hopewell — photo 1"),
    image("main", "02-photo-02.jpg", "26 Hart Ave, Hopewell — photo 2"),
    image("main", "03-photo-03.jpg", "26 Hart Ave, Hopewell — photo 3"),
    image("main", "04-photo-04.jpg", "26 Hart Ave, Hopewell — photo 4"),
    image("main", "05-photo-05.jpg", "26 Hart Ave, Hopewell — photo 5"),
    image("main", "06-photo-06.jpg", "26 Hart Ave, Hopewell — photo 6"),
    image("main", "07-photo-07.jpg", "26 Hart Ave, Hopewell — photo 7"),
    image("main", "08-photo-08.jpg", "26 Hart Ave, Hopewell — photo 8"),
  ],
};
