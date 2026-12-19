import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/2249-honeysuckle-rd-allentown";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/2249-honeysuckle-rd-allentown/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/2249-honeysuckle-rd-allentown.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "2249-honeysuckle-rd-allentown",
  title: "2249 Honeysuckle Rd, Allentown",
  description:
    "2249 Honeysuckle Rd in Allentown — listing photography for Sky Kiziltug, June 2021.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "June 2021",
      date: "2021-06-21",
      source: { system: "hdphotohub", siteId: 299826 },
    },
  ],

  address: "2249 Honeysuckle Rd, Allentown, PA",
  locality: "Allentown, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Sky Kiziltug",
      role: "Listing Agent",
    },
  ],

  intro: [
    "Photographed for Sky Kiziltug's listing in June 2021: the outside first, then the main rooms, the kitchen and baths, and the details buyers ask about.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "2249 Honeysuckle Rd, Allentown — photo 1"),
    image("main", "02-photo-02.jpg", "2249 Honeysuckle Rd, Allentown — photo 2"),
    image("main", "03-photo-03.jpg", "2249 Honeysuckle Rd, Allentown — photo 3"),
    image("main", "04-photo-04.jpg", "2249 Honeysuckle Rd, Allentown — photo 4"),
    image("main", "05-photo-05.jpg", "2249 Honeysuckle Rd, Allentown — photo 5"),
    image("main", "06-photo-06.jpg", "2249 Honeysuckle Rd, Allentown — photo 6"),
    image("main", "07-photo-07.jpg", "2249 Honeysuckle Rd, Allentown — photo 7"),
    image("main", "08-photo-08.jpg", "2249 Honeysuckle Rd, Allentown — photo 8"),
  ],
};
