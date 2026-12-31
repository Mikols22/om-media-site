import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/a-home-in-kintnersville-august-2021";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/a-home-in-kintnersville-august-2021/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/a-home-in-kintnersville-august-2021.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "a-home-in-kintnersville-august-2021",
  title: "A Wooded Retreat With a Game Room — Kintnersville",
  description:
    "Real estate photography of a home set in the woods with a game room, checkerboard-floored kitchen and large deck in Kintnersville, PA, photographed by OM Media.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "August 2021",
      date: "2021-08-30",
      source: { system: "hdphotohub", siteId: 350061 },
    },
  ],

  locality: "Kintnersville, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],


  intro: [
    "OM Media photographed this Kintnersville home in August 2021. The photos show a house framed by green woodland, a living room with columns, a kitchen with a black-and-white checkerboard floor, a game room with a pool table and a wide deck.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Home set on a rise surrounded by lush green woods"),
    image("main", "02-photo-02.jpg", "Living room with columns, leather furniture and hardwood floors"),
    image("main", "03-photo-03.jpg", "Kitchen with blue walls and a black-and-white checkerboard floor"),
    image("main", "04-photo-04.jpg", "Bedroom with a wood bed, matching dresser and ceiling fan"),
    image("main", "05-photo-05.jpg", "Bathroom with a wood vanity, vanity lights and window"),
    image("main", "06-photo-06.jpg", "Game room with a pool table and bar area"),
    image("main", "07-photo-07.jpg", "Rear of the home with a large deck under tall trees"),
    image("main", "08-photo-08.jpg", "Paved driveway winding through the woods"),
  ],
};
