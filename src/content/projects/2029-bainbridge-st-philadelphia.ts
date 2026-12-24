import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/2029-bainbridge-st-philadelphia";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/2029-bainbridge-st-philadelphia/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/2029-bainbridge-st-philadelphia.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "2029-bainbridge-st-philadelphia",
  title: "2029 Bainbridge St, Philadelphia",
  description:
    "Real estate photography of 2029 Bainbridge St, a red-brick rowhome with wood floors and a roof deck in Philadelphia, PA, listed by Allen Kravitz and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "September 2023",
      date: "2023-09-25",
      source: { system: "hdphotohub", siteId: 1146784 },
    },
    {
      id: "s470975",
      label: "February 2022",
      date: "2022-02-08",
      source: { system: "hdphotohub", siteId: 470975 },
    },
  ],

  address: "2029 Bainbridge St, Philadelphia, PA",
  locality: "Philadelphia, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Allen Kravitz",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 2029 Bainbridge St in September 2023 and February 2022.",
    "The photos show bright rooms with golden wood floors and fireplaces, a white galley kitchen, tiled bathrooms, a wooden roof deck, a carved staircase and the classic red-brick facade.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Room with wood floors and a fireplace"),
    image("main", "02-photo-02.jpg", "White galley kitchen with a gas range"),
    image("main", "03-photo-03.jpg", "Room with wood floors and a wood-framed doorway"),
    image("main", "04-photo-04.jpg", "Bathroom with grey-and-white tile and a pedestal sink"),
    image("main", "05-photo-05.jpg", "Bright room with wood floors and a window"),
    image("main", "06-photo-06.jpg", "Room with wood floors and a step up to a door"),
    image("main", "07-photo-07.jpg", "Wooden roof deck under a blue sky"),
    image("main", "08-photo-08.jpg", "Roof deck with a privacy fence"),
    image("s470975", "01-photo-01.jpg", "Red-brick rowhome facade on Bainbridge Street"),
    image("s470975", "02-photo-02.jpg", "Living area with a fireplace and built-in shelves"),
    image("s470975", "03-photo-03.jpg", "White bathroom with a tub"),
    image("s470975", "04-photo-04.jpg", "Room with a fireplace and white walls"),
    image("s470975", "05-photo-05.jpg", "Kitchen with a gas range and white cabinets"),
    image("s470975", "06-photo-06.jpg", "Carved wooden staircase newel post"),
    image("s470975", "07-photo-07.jpg", "Rear brick wall with a window"),
    image("s470975", "08-photo-08.jpg", "Narrow side passage beside the home"),
  ],
};
