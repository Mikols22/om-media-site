import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/1224-s-warnock-st-philadelphia";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/1224-s-warnock-st-philadelphia/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/1224-s-warnock-st-philadelphia.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "1224-s-warnock-st-philadelphia",
  title: "1224 S Warnock St, Philadelphia",
  description:
    "Real estate photography of 1224 S Warnock St, a brick rowhome with a white kitchen, beamed bedroom and rear patio in Philadelphia, PA, listed by JoEllen Musselman and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "June 2023",
      date: "2023-06-20",
      source: { system: "hdphotohub", siteId: 1019120 },
    },
  ],

  address: "1224 S Warnock St, Philadelphia, PA",
  locality: "Philadelphia, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "JoEllen Musselman",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed this Philadelphia listing in June 2023.",
    "The photos show a red-brick front with a window box, an open living room with hardwood floors, a white kitchen with a blue door, a subway-tile bath, a bedroom with exposed beams and a private patio.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Brick rowhomes on a quiet street"),
    image("main", "02-photo-02.jpg", "Front door with window box flowers"),
    image("main", "03-photo-03.jpg", "Living room with hardwood floors and staircase"),
    image("main", "04-photo-04.jpg", "White kitchen with dark counters and blue back door"),
    image("main", "05-photo-05.jpg", "Bathroom with subway tile and white vanity"),
    image("main", "06-photo-06.jpg", "Bedroom with exposed beams and mural wall"),
    image("main", "07-photo-07.jpg", "Basement with storage shelves and laundry"),
    image("main", "08-photo-08.jpg", "Rear patio with grill"),
  ],
};
