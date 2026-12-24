import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/living-room-new-hope-kate-lee";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/living-room-new-hope-kate-lee/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/living-room-new-hope-kate-lee.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "living-room-new-hope-kate-lee",
  title: "A Neutral Living Room — New Hope",
  description:
    "Interior design photography of a soft, neutral living room, dining room and entry in New Hope, PA, designed by Kate Lee Designs and photographed by OM Media.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "August 2023",
      date: "2023-08-16",
      source: { system: "hdphotohub", siteId: 1024125 },
    },
  ],

  locality: "New Hope, PA",

  industries: ["interior-design"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Kate Lee",
      role: "Interior Designer",
      company: "Kate Lee Designs",
    },
  ],

  intro: [
    "OM Media photographed this New Hope project for Kate Lee Designs in August 2023.",
    "The photos show a white entry with a round table, a dining room with upholstered chairs, a living room with a coffered ceiling and stone fireplace, layered neutral textiles and a lower-level lounge with a navy bar.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "White entry with a round table and black-framed doors"),
    image("main", "02-photo-02.jpg", "Dining room with upholstered chairs and a wood table"),
    image("main", "03-photo-03.jpg", "Living room with a coffered ceiling and stone fireplace"),
    image("main", "04-photo-04.jpg", "Corner of the living room with a grey armchair"),
    image("main", "05-photo-05.jpg", "Sofa with patterned pillows and a round coffee table"),
    image("main", "06-photo-06.jpg", "Neutral sectional with textured pillows"),
    image("main", "07-photo-07.jpg", "Lower-level lounge with a navy bar and ceiling fan"),
    image("main", "08-photo-08.jpg", "Console table with flowers beneath a television"),
  ],
};
