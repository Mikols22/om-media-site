import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/326-w-brookhaven-road-brookhaven";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/326-w-brookhaven-road-brookhaven/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/326-w-brookhaven-road-brookhaven.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "326-w-brookhaven-road-brookhaven",
  title: "326 W. Brookhaven Road, Brookhaven",
  description:
    "Real estate photography of 326 W. Brookhaven Road, a renovated cape with hardwood floors and a detached garage in Brookhaven, PA, listed by Katerina Dimitriadis and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "May 2023",
      date: "2023-05-11",
      source: { system: "hdphotohub", siteId: 961175 },
    },
  ],

  address: "326 W. Brookhaven Road, Brookhaven, PA",
  locality: "Brookhaven, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Katerina Dimitriadis",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed this Brookhaven listing in May 2023.",
    "The photos show a navy-sided cape with a red door, freshly painted rooms with hardwood floors, a white staircase, a turquoise bedroom and a detached garage with a basketball court.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Navy-sided cape with red front door"),
    image("main", "02-photo-02.jpg", "Staircase with white risers and hardwood floors"),
    image("main", "03-photo-03.jpg", "Open living space with hardwood floors"),
    image("main", "04-photo-04.jpg", "Room with grey walls and ceiling fan"),
    image("main", "05-photo-05.jpg", "Bathroom with white vanity and patterned tile"),
    image("main", "06-photo-06.jpg", "Turquoise bedroom with window"),
    image("main", "07-photo-07.jpg", "Lower level with stair and dining set"),
    image("main", "08-photo-08.jpg", "Detached garage with basketball hoop"),
  ],
};
