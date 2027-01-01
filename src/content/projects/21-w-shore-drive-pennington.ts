import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/21-w-shore-drive-pennington";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/21-w-shore-drive-pennington/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/21-w-shore-drive-pennington.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "21-w-shore-drive-pennington",
  title: "21 W. Shore Drive, Pennington",
  description:
    "Real estate photography of 21 W Shore Drive, a blue home with a wood staircase, island kitchen and wooded lawn in Pennington, NJ, listed by Dave Marcolla.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "April 2021",
      date: "2021-04-08",
      source: { system: "hdphotohub", siteId: 232767 },
    },
  ],

  address: "21 W. Shore Drive, Pennington, NJ",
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
    "OM Media photographed 21 W Shore Drive in Pennington in April 2021.",
    "A blue-sided home with stone walls, a bright wood staircase, a white kitchen with a dark island and a wide lawn under mature trees stand out.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Blue home with a stone retaining wall"),
    image("main", "02-photo-02.jpg", "Wood staircase in a bright white entry"),
    image("main", "03-photo-03.jpg", "White kitchen with a dark island and pendant"),
    image("main", "04-photo-04.jpg", "Home behind a low stone wall and trees"),
    image("main", "05-photo-05.jpg", "Wide lawn under mature trees"),
    image("main", "06-photo-06.jpg", "Upstairs landing with wood railings"),
    image("main", "07-photo-07.jpg", "Bright attic room with wood floors"),
    image("main", "08-photo-08.jpg", "Detached garage with a long driveway"),
  ],
};
