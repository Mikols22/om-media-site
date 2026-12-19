import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/19-bridge-st-stockton";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/19-bridge-st-stockton/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/19-bridge-st-stockton.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "19-bridge-st-stockton",
  title: "19 Bridge St, Stockton",
  description:
    "19 Bridge St in Stockton — listing photography for Ali Jankowski, May 2023.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "May 2023",
      date: "2023-05-25",
      source: { system: "hdphotohub", siteId: 988515 },
    },
    {
      id: "s583445",
      label: "May 2022",
      date: "2022-05-17",
      source: { system: "hdphotohub", siteId: 583445 },
    },
  ],

  address: "19 Bridge St, Stockton, NJ",
  locality: "Stockton, NJ",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Ali Jankowski",
      role: "Listing Agent",
    },
  ],

  intro: [
    "Photographed for Ali Jankowski's listing in May 2023: the outside first, then the main rooms, the kitchen and baths, and the details buyers ask about.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "19 Bridge St, Stockton — photo 1"),
    image("main", "02-photo-02.jpg", "19 Bridge St, Stockton — photo 2"),
    image("main", "03-photo-03.jpg", "19 Bridge St, Stockton — photo 3"),
    image("main", "04-photo-04.jpg", "19 Bridge St, Stockton — photo 4"),
    image("main", "05-photo-05.jpg", "19 Bridge St, Stockton — photo 5"),
    image("main", "06-photo-06.jpg", "19 Bridge St, Stockton — photo 6"),
    image("main", "07-photo-07.jpg", "19 Bridge St, Stockton — photo 7"),
    image("main", "08-photo-08.jpg", "19 Bridge St, Stockton — photo 8"),
    image("s583445", "01-photo-01.jpg", "19 Bridge St, Stockton — photo 1"),
    image("s583445", "02-photo-02.jpg", "19 Bridge St, Stockton — photo 2"),
    image("s583445", "03-photo-03.jpg", "19 Bridge St, Stockton — photo 3"),
    image("s583445", "04-photo-04.jpg", "19 Bridge St, Stockton — photo 4"),
    image("s583445", "05-photo-05.jpg", "19 Bridge St, Stockton — photo 5"),
    image("s583445", "06-photo-06.jpg", "19 Bridge St, Stockton — photo 6"),
    image("s583445", "07-photo-07.jpg", "19 Bridge St, Stockton — photo 7"),
    image("s583445", "08-photo-08.jpg", "19 Bridge St, Stockton — photo 8"),
  ],
};
