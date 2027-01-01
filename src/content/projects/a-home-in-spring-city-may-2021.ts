import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/a-home-in-spring-city-may-2021";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/a-home-in-spring-city-may-2021/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/a-home-in-spring-city-may-2021.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "a-home-in-spring-city-may-2021",
  title: "A Colourful Brick Twin with a Porch — Spring City",
  description:
    "Photography of a brick twin home with a covered front porch and boldly coloured rooms in Spring City, PA, photographed by OM Media.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "May 2021",
      date: "2021-05-20",
      source: { system: "hdphotohub", siteId: 274945 },
    },
  ],

  locality: "Spring City, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],


  intro: [
    "OM Media photographed this Spring City home in May 2021.",
    "A raspberry-red dining room, a long covered porch, bright bedrooms with ceiling fans and cheerful accent colours throughout stand out.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Brick twin home with a covered porch above a sloping front yard"),
    image("main", "02-photo-02.jpg", "Dining room with raspberry-red walls and a wood table"),
    image("main", "03-photo-03.jpg", "White stairwell with a window"),
    image("main", "04-photo-04.jpg", "Covered front porch with a stone wall and railing"),
    image("main", "05-photo-05.jpg", "Hallway with a patterned runner and wall hooks"),
    image("main", "06-photo-06.jpg", "Bedroom with lavender walls and a ceiling fan"),
    image("main", "07-photo-07.jpg", "Bedroom with yellow curtains and grey walls"),
    image("main", "08-photo-08.jpg", "Bathroom with a window and warm tan walls"),
  ],
};
