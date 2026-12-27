import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/4491-jenny-rd-doylestown";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/4491-jenny-rd-doylestown/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/4491-jenny-rd-doylestown.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "4491-jenny-rd-doylestown",
  title: "4491 Jenny Rd, Doylestown",
  description:
    "Real estate photography of 4491 Jenny Rd, a white Cape Cod with a stone fireplace on autumn grounds in Doylestown, PA, listed by Jeff Lavine and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "November 2022",
      date: "2022-11-09",
      source: { system: "hdphotohub", siteId: 787875 },
    },
  ],

  address: "4491 Jenny Rd, Doylestown, PA",
  locality: "Doylestown, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Jeff Lavine",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 4491 Jenny Rd in November 2022.",
    "The photos show a dormered white Cape Cod among autumn trees, bright freshly painted rooms, a living room with a stone fireplace and a detached garage.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "White Cape Cod with dormers among autumn trees"),
    image("main", "02-photo-02.jpg", "Entry with a Dutch door and wood staircase"),
    image("main", "03-photo-03.jpg", "Bright room with white walls and large windows"),
    image("main", "04-photo-04.jpg", "Living room with a stone fireplace"),
    image("main", "05-photo-05.jpg", "White room with doorways to adjoining rooms"),
    image("main", "06-photo-06.jpg", "Room with a window and wood trim"),
    image("main", "07-photo-07.jpg", "Open room with white walls and wood door"),
    image("main", "08-photo-08.jpg", "Side of the home with a detached garage"),
  ],
};
