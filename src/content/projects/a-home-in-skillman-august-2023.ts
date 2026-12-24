import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/a-home-in-skillman-august-2023";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/a-home-in-skillman-august-2023/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/a-home-in-skillman-august-2023.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "a-home-in-skillman-august-2023",
  title: "A Gracious Colonial with Garden Grounds — Skillman",
  description:
    "Photography of a gracious white colonial with a two-storey foyer, garden grounds and a finished game room in Skillman, NJ, photographed by OM Media.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "August 2023",
      date: "2023-08-23",
      source: { system: "hdphotohub", siteId: 1105632 },
    },
  ],

  locality: "Skillman, NJ",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],


  intro: [
    "OM Media photographed this Skillman home in August 2023.",
    "The photos show a white colonial on a sweeping lawn, a foyer with a green front door and wood staircase, bright rooms with hardwood floors, an open kitchen, a balcony landing, landscaped gardens and a lower-level game room with a pool table.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "White colonial on a sweeping lawn among trees"),
    image("main", "02-photo-02.jpg", "Foyer with a green front door and wood staircase"),
    image("main", "03-photo-03.jpg", "Bright room with hardwood floors and large windows"),
    image("main", "04-photo-04.jpg", "Open kitchen with a pendant light and hardwood floors"),
    image("main", "05-photo-05.jpg", "Balcony landing with wood railings and a ceiling fan"),
    image("main", "06-photo-06.jpg", "Bedroom with soft pink walls and carpet"),
    image("main", "07-photo-07.jpg", "Landscaped backyard garden behind the home"),
    image("main", "08-photo-08.jpg", "Lower-level game room with a pool table"),
  ],
};
