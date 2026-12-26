import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/a-home-in-philadelphia-february-2023";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/a-home-in-philadelphia-february-2023/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/a-home-in-philadelphia-february-2023.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "a-home-in-philadelphia-february-2023",
  title: "A Brick Townhome with a Patio — Philadelphia",
  description:
    "Real estate photography of a brick townhome in Philadelphia, PA, with hardwood floors, a dining room with a lantern pendant and a private paved patio, photographed by OM Media.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "February 2023",
      date: "2023-02-14",
      source: { system: "hdphotohub", siteId: 860483 },
    },
  ],

  locality: "Philadelphia, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],


  intro: [
    "OM Media photographed this Philadelphia home in February 2023.",
    "The photos show a brick townhome with a stone-trimmed garage, warm hardwood living and dining rooms, a stately bedroom, a lower-level bar and a paved patio with lounge seating.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Row of brick townhomes in Philadelphia"),
    image("main", "02-photo-02.jpg", "Brick townhome with a garage and stone trim"),
    image("main", "03-photo-03.jpg", "Living room with hardwood floors and a staircase"),
    image("main", "04-photo-04.jpg", "Dining room with a lantern pendant and wood table"),
    image("main", "05-photo-05.jpg", "Bathroom with a shower and tiled floor"),
    image("main", "06-photo-06.jpg", "Bedroom with a dark wood bed and dresser"),
    image("main", "07-photo-07.jpg", "Lower level with a bar and staircase"),
    image("main", "08-photo-08.jpg", "Paved patio with lounge seating and evergreens"),
  ],
};
