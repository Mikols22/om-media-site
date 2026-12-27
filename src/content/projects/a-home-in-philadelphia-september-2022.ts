import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/a-home-in-philadelphia-september-2022";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/a-home-in-philadelphia-september-2022/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/a-home-in-philadelphia-september-2022.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "a-home-in-philadelphia-september-2022",
  title: "A Classic Brick Rowhome — Philadelphia",
  description:
    "Real estate photography of a brick rowhome with hardwood floors and skyline views in Philadelphia, PA, photographed by OM Media.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "September 2022",
      date: "2022-09-23",
      source: { system: "hdphotohub", siteId: 745935 },
    },
  ],

  locality: "Philadelphia, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],


  intro: [
    "OM Media photographed this Philadelphia, PA home in September 2022.",
    "The photos show a red-brick rowhome with a teal door, aerial views toward the Center City skyline and bright rooms with hardwood floors.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Brick rowhome with a teal door on a city street"),
    image("main", "02-photo-02.jpg", "Aerial view of the neighborhood and skyline"),
    image("main", "03-photo-03.jpg", "White bathroom with a toilet and sink"),
    image("main", "04-photo-04.jpg", "Room with hardwood floors and a staircase"),
    image("main", "05-photo-05.jpg", "Unfinished basement with exposed joists"),
    image("main", "06-photo-06.jpg", "Bright room with hardwood floors and a window"),
    image("main", "07-photo-07.jpg", "Bedroom with hardwood floors and a ceiling fan"),
    image("main", "08-photo-08.jpg", "Street view of the brick rowhome"),
  ],
};
