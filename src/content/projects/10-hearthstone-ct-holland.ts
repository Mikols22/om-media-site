import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/10-hearthstone-ct-holland";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/10-hearthstone-ct-holland/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/10-hearthstone-ct-holland.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "10-hearthstone-ct-holland",
  title: "10 Hearthstone Ct, Holland",
  description:
    "Real estate photography of 10 Hearthstone Ct, a colonial with a wood stove family room, formal dining room and backyard patio in Holland, PA, listed by Clinton Polchan. Photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "April 2022",
      date: "2022-04-13",
      source: { system: "hdphotohub", siteId: 531209 },
    },
  ],

  address: "10 Hearthstone Ct, Holland, PA",
  locality: "Holland, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Clinton Polchan",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 10 Hearthstone Ct in April 2022.",
    "The photos show a foyer with a red front door, a dining room with a china cabinet, a two-story family room with a wood stove and a stone patio off the back of the house.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Colonial home across a broad green lawn"),
    image("main", "02-photo-02.jpg", "Foyer with wood floors, staircase and a red front door"),
    image("main", "03-photo-03.jpg", "Dining room with a wood table and china cabinet"),
    image("main", "04-photo-04.jpg", "Family room with a wood stove, tall windows and leather sofas"),
    image("main", "05-photo-05.jpg", "Door opening to a garden patio"),
    image("main", "06-photo-06.jpg", "Bedroom with a ceiling fan, blue bedding and wood floors"),
    image("main", "07-photo-07.jpg", "Bathroom with a vanity and dark-tiled shower"),
    image("main", "08-photo-08.jpg", "Rear patio with outdoor furniture and lawn"),
  ],
};
