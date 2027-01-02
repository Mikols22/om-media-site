import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/a-home-in-philadelphia-february-2021";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/a-home-in-philadelphia-february-2021/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/a-home-in-philadelphia-february-2021.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "a-home-in-philadelphia-february-2021",
  title: "A City Condo with Skyline Views — Philadelphia",
  description:
    "Photography of a city condo with a navy dining wall, a walk-in closet and views of neighbouring towers in Philadelphia, PA, photographed by OM Media.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "February 2021",
      date: "2021-02-24",
      source: { system: "hdphotohub", siteId: 213515 },
    },
  ],

  locality: "Philadelphia, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],


  intro: [
    "OM Media photographed this Philadelphia condo in February 2021.",
    "The photos show an elegant building lobby, a dining area with a navy accent wall, a generous walk-in closet and windows framing the surrounding skyline.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Home fitness corner with an exercise bike and patterned rug"),
    image("main", "02-photo-02.jpg", "Walk-in closet with hanging rails and shoe shelving"),
    image("main", "03-photo-03.jpg", "Window view of neighbouring high-rise towers"),
    image("main", "04-photo-04.jpg", "Dining area with a navy accent wall"),
    image("main", "05-photo-05.jpg", "Staircase with white balusters and a wood handrail"),
    image("main", "06-photo-06.jpg", "Building corridor with wood panelling and a long runner"),
    image("main", "07-photo-07.jpg", "Building facade with red awnings"),
    image("main", "08-photo-08.jpg", "Building entrance with glass doors and lighting"),
  ],
};
