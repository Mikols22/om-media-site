import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/2525-parrish-st-philadelphia";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/2525-parrish-st-philadelphia/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/2525-parrish-st-philadelphia.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "2525-parrish-st-philadelphia",
  title: "2525 Parrish St, Philadelphia",
  description:
    "Real estate photography of 2525 Parrish St, a brick rowhome with a green front door, built-in shelving and a storage-rich basement in Philadelphia, PA, listed by Team Whetzel and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "February 2022",
      date: "2022-02-01",
      source: { system: "hdphotohub", siteId: 466987 },
    },
  ],

  address: "2525 Parrish St, Philadelphia, PA",
  locality: "Philadelphia, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Team Whetzel",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 2525 Parrish St for Team Whetzel in February 2022. The listing shows a brick facade with a green front door, a living room lined with built-in shelving, a white kitchen with stainless appliances and a clever under-stair reading nook.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Brick facade with a green front door and black iron railing"),
    image("main", "02-photo-02.jpg", "Living room with a white sofa and built-in grey shelving around the TV"),
    image("main", "03-photo-03.jpg", "Dining room with a wood table opening to the living room"),
    image("main", "04-photo-04.jpg", "White kitchen with stainless appliances and dark counters"),
    image("main", "05-photo-05.jpg", "Bedroom with grey bedding and green curtains"),
    image("main", "06-photo-06.jpg", "Bathroom with a toilet, tiled tub and patterned shower curtain"),
    image("main", "07-photo-07.jpg", "Under-stair reading nook with built-in drawers beside a yellow door"),
    image("main", "08-photo-08.jpg", "Basement workshop with a workbench and storage shelves"),
  ],
};
