import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/965-7-oaks-rd-chester-springs";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/965-7-oaks-rd-chester-springs/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/965-7-oaks-rd-chester-springs.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "965-7-oaks-rd-chester-springs",
  title: "965 7 Oaks Rd, Chester Springs",
  description:
    "Real estate photography of 965 7 Oaks Rd, a stone-and-brick country home with beamed fireplace rooms on rolling acreage in Chester Springs, PA, listed by Franz Rabauer and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "August 2023",
      date: "2023-08-14",
      source: { system: "hdphotohub", siteId: 1071524 },
    },
  ],

  address: "965 7 Oaks Rd, Chester Springs, PA",
  locality: "Chester Springs, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Franz Rabauer",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 965 7 Oaks Rd in August 2023.",
    "The photos show an aerial view of the green acreage, the stone-and-brick home, rooms with wide-plank floors and fireplaces, a beamed living room with a crackling fire, a winding staircase and a stone-walled lower level.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Aerial view of the home on rolling green acreage"),
    image("main", "02-photo-02.jpg", "Stone-and-brick home with landscaped lawn"),
    image("main", "03-photo-03.jpg", "Room with a fireplace and wide-plank floors"),
    image("main", "04-photo-04.jpg", "Beamed living room with a crackling fire"),
    image("main", "05-photo-05.jpg", "Bright room with wide-plank floors"),
    image("main", "06-photo-06.jpg", "Hallway with wood doors"),
    image("main", "07-photo-07.jpg", "Narrow winding staircase"),
    image("main", "08-photo-08.jpg", "Lower level with stone walls and exposed beams"),
  ],
};
