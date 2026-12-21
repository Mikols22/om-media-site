import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/a-home-in-philadelphia-april-2025-2";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/a-home-in-philadelphia-april-2025-2/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/a-home-in-philadelphia-april-2025-2.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "a-home-in-philadelphia-april-2025-2",
  title: "A Storybook Stone Cottage — Philadelphia",
  description:
    "Real estate photography of a storybook stone home with arched doors, a chef's kitchen and terracotta floors in Philadelphia, PA, photographed by OM Media.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "April 2025",
      date: "2025-04-14",
      source: { system: "hdphotohub", siteId: 2118665 },
    },
  ],

  locality: "Philadelphia, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],


  intro: [
    "OM Media photographed this Philadelphia home in April 2025.",
    "The photos show the stone façade behind a garden wall, arched interior doors, tall French windows, a kitchen with a black hood and terracotta tile, a cosy family room and an original architectural drawing of the house.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Storybook stone home with steep rooflines behind a stone wall"),
    image("main", "02-photo-02.jpg", "Hallway with an arched wood door and white walls"),
    image("main", "03-photo-03.jpg", "Tall French windows overlooking the garden"),
    image("main", "04-photo-04.jpg", "Kitchen with a black range hood, stainless ovens and terracotta floor"),
    image("main", "05-photo-05.jpg", "Doorway view into the kitchen"),
    image("main", "06-photo-06.jpg", "Family room with a built-in media wall and leather sofa"),
    image("main", "07-photo-07.jpg", "Bedroom with white bedding and wood floors"),
    image("main", "08-photo-08.jpg", "Framed architectural elevation drawing of the house"),
  ],
};
