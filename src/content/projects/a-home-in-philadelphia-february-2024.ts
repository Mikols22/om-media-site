import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/a-home-in-philadelphia-february-2024";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/a-home-in-philadelphia-february-2024/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/a-home-in-philadelphia-february-2024.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "a-home-in-philadelphia-february-2024",
  title: "A Colorful Brick Rowhome — Philadelphia",
  description:
    "Real estate photography of a colorful brick rowhome with a roof deck in Philadelphia, PA, photographed by OM Media.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "February 2024",
      date: "2024-02-27",
      source: { system: "hdphotohub", siteId: 1330660 },
    },
  ],

  locality: "Philadelphia, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],


  intro: [
    "OM Media photographed this Philadelphia home in February 2024.",
    "The photos show a classic brick rowhome, a roof deck with city views, an elegant bedroom, a bold red powder room, a teal dining room, a paneled wood door and a finished lower level with a built-in bar.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Brick rowhomes along a city street"),
    image("main", "02-photo-02.jpg", "Roof deck with views over the neighborhood"),
    image("main", "03-photo-03.jpg", "Bedroom with antique furniture and green walls"),
    image("main", "04-photo-04.jpg", "Powder room with red walls and a gilded mirror"),
    image("main", "05-photo-05.jpg", "Balcony overlooking brick homes and trees"),
    image("main", "06-photo-06.jpg", "Dining room with teal walls and a chandelier"),
    image("main", "07-photo-07.jpg", "Tall paneled wood door"),
    image("main", "08-photo-08.jpg", "Lower level with a wood bar and seating"),
  ],
};
