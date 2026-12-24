import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/a-home-in-philadelphia-august-2023-2";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/a-home-in-philadelphia-august-2023-2/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/a-home-in-philadelphia-august-2023-2.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "a-home-in-philadelphia-august-2023-2",
  title: "A Victorian with Rich Original Woodwork — Philadelphia",
  description:
    "Photography of a Victorian home with rich original woodwork, a blue-walled dining room and a cosy living room in Philadelphia, PA, photographed by OM Media.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "August 2023",
      date: "2023-08-07",
      source: { system: "hdphotohub", siteId: 1060252 },
    },
  ],

  locality: "Philadelphia, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],


  intro: [
    "OM Media photographed this Philadelphia home in August 2023.",
    "The photos show a living room with a teal sofa and carved wood staircase, a wood-panelled vestibule, a dining room with blue walls and dark wainscoting, a closet, a blue bedroom, a family room with a wood mantel and a bathroom.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Living room with a teal sofa and carved wood staircase"),
    image("main", "02-photo-02.jpg", "Wood-panelled vestibule with a front door"),
    image("main", "03-photo-03.jpg", "Dining room with a wood table and kitchen beyond"),
    image("main", "04-photo-04.jpg", "Dining room with blue walls and dark wainscoting"),
    image("main", "05-photo-05.jpg", "Closet with colourful shirts and wood door"),
    image("main", "06-photo-06.jpg", "Bedroom with blue walls and a patterned quilt"),
    image("main", "07-photo-07.jpg", "Family room with a wood mantel and television"),
    image("main", "08-photo-08.jpg", "Bathroom with a tiled tub and wood door"),
  ],
};
