import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/93-woosamonsa-rd-pennington";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/93-woosamonsa-rd-pennington/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/93-woosamonsa-rd-pennington.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "93-woosamonsa-rd-pennington",
  title: "93 Woosamonsa Rd, Pennington",
  description:
    "93 Woosamonsa Rd in Pennington — listing photography for Dave Marcolla, June 2021.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "June 2021",
      date: "2021-06-17",
      source: { system: "hdphotohub", siteId: 283312 },
    },
  ],

  address: "93 Woosamonsa Rd, Pennington, NJ",
  locality: "Pennington, NJ",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Dave Marcolla",
      role: "Listing Agent",
    },
  ],

  intro: [
    "Photographed for Dave Marcolla's listing in June 2021: the outside first, then the main rooms, the kitchen and baths, and the details buyers ask about.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "93 Woosamonsa Rd, Pennington — photo 1"),
    image("main", "02-photo-02.jpg", "93 Woosamonsa Rd, Pennington — photo 2"),
    image("main", "03-photo-03.jpg", "93 Woosamonsa Rd, Pennington — photo 3"),
    image("main", "04-photo-04.jpg", "93 Woosamonsa Rd, Pennington — photo 4"),
    image("main", "05-photo-05.jpg", "93 Woosamonsa Rd, Pennington — photo 5"),
    image("main", "06-photo-06.jpg", "93 Woosamonsa Rd, Pennington — photo 6"),
    image("main", "07-photo-07.jpg", "93 Woosamonsa Rd, Pennington — photo 7"),
    image("main", "08-photo-08.jpg", "93 Woosamonsa Rd, Pennington — photo 8"),
  ],
};
