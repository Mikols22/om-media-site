import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/338-n-ithan-ave-bryn-mawr";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/338-n-ithan-ave-bryn-mawr/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/338-n-ithan-ave-bryn-mawr.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "338-n-ithan-ave-bryn-mawr",
  title: "338 N Ithan Ave, Bryn Mawr",
  description:
    "338 N Ithan Ave in Bryn Mawr — listing photography for Ali Ogelsby, October 2022.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "October 2022",
      date: "2022-10-06",
      source: { system: "hdphotohub", siteId: 756074 },
    },
  ],

  address: "338 N Ithan Ave, Bryn Mawr, PA",
  locality: "Bryn Mawr, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Ali Ogelsby",
      role: "Listing Agent",
    },
  ],

  intro: [
    "Photographed for Ali Ogelsby's listing in October 2022: the outside first, then the main rooms, the kitchen and baths, and the details buyers ask about.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "338 N Ithan Ave, Bryn Mawr — photo 1"),
    image("main", "02-photo-02.jpg", "338 N Ithan Ave, Bryn Mawr — photo 2"),
    image("main", "03-photo-03.jpg", "338 N Ithan Ave, Bryn Mawr — photo 3"),
    image("main", "04-photo-04.jpg", "338 N Ithan Ave, Bryn Mawr — photo 4"),
    image("main", "05-photo-05.jpg", "338 N Ithan Ave, Bryn Mawr — photo 5"),
    image("main", "06-photo-06.jpg", "338 N Ithan Ave, Bryn Mawr — photo 6"),
    image("main", "07-photo-07.jpg", "338 N Ithan Ave, Bryn Mawr — photo 7"),
    image("main", "08-photo-08.jpg", "338 N Ithan Ave, Bryn Mawr — photo 8"),
  ],
};
