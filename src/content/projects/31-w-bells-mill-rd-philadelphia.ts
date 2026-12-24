import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/31-w-bells-mill-rd-philadelphia";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/31-w-bells-mill-rd-philadelphia/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/31-w-bells-mill-rd-philadelphia.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "31-w-bells-mill-rd-philadelphia",
  title: "31 W Bells Mill Rd, Philadelphia",
  description:
    "Real estate photography of 31 W Bells Mill Rd, a fieldstone home with a stone sunroom and a wooded lot in Philadelphia, PA, listed by Team Whetzel and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "September 2023",
      date: "2023-09-27",
      source: { system: "hdphotohub", siteId: 1139783 },
    },
  ],

  address: "31 W Bells Mill Rd, Philadelphia, PA",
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
    "OM Media photographed 31 W Bells Mill Rd in September 2023.",
    "The photos show a fieldstone facade with blue shutters, bright rooms with hardwood floors and a fireplace, a sunroom with stone walls and a leafy yard.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Fieldstone home with blue shutters and front steps"),
    image("main", "02-photo-02.jpg", "Hallway with hardwood floors and glass doors"),
    image("main", "03-photo-03.jpg", "Living room with a white fireplace and hardwood floors"),
    image("main", "04-photo-04.jpg", "Sunroom with whitewashed stone walls and windows"),
    image("main", "05-photo-05.jpg", "Room with yellow walls and hardwood floors"),
    image("main", "06-photo-06.jpg", "Side of the stone home with a driveway"),
    image("main", "07-photo-07.jpg", "Wooded backyard lawn"),
    image("main", "08-photo-08.jpg", "Stone entrance with a gabled porch"),
  ],
};
