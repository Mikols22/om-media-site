import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/a-home-in-philadelphia-september-2023";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/a-home-in-philadelphia-september-2023/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/a-home-in-philadelphia-september-2023.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "a-home-in-philadelphia-september-2023",
  title: "A Stylish Loft Residence — Philadelphia",
  description:
    "Photography of a stylish loft residence in a brick building with a walk-in closet and an airy living room in Philadelphia, PA, photographed by OM Media.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "September 2023",
      date: "2023-09-19",
      source: { system: "hdphotohub", siteId: 1135297 },
    },
  ],

  locality: "Philadelphia, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],


  intro: [
    "OM Media photographed this Philadelphia residence in September 2023.",
    "The photos show a red-brick building on a tree-lined corner, tall black-framed windows, a navy accent wall with sconces, a custom walk-in closet, a bedroom with bold abstract art and a white curved sofa in the living room.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Red-brick building on a tree-lined street corner"),
    image("main", "02-photo-02.jpg", "Hallway leading to a bright living space"),
    image("main", "03-photo-03.jpg", "Tall black-framed windows looking onto trees"),
    image("main", "04-photo-04.jpg", "Window seat with cushions and tall windows"),
    image("main", "05-photo-05.jpg", "Room with a navy accent wall and wall sconces"),
    image("main", "06-photo-06.jpg", "Walk-in closet with white shelving and hanging clothes"),
    image("main", "07-photo-07.jpg", "Bedroom with a grey wall and colourful abstract art"),
    image("main", "08-photo-08.jpg", "Living room with a curved white sofa and dining area"),
  ],
};
