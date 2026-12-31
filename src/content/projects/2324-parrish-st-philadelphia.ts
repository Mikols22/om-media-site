import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/2324-parrish-st-philadelphia";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/2324-parrish-st-philadelphia/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/2324-parrish-st-philadelphia.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "2324-parrish-st-philadelphia",
  title: "2324 Parrish St, Philadelphia",
  description:
    "Real estate photography of 2324 Parrish St, a brick rowhome with a spiral staircase, exposed brick and bay windows in Philadelphia, PA, listed by Sky Kiziltug and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "August 2021",
      date: "2021-08-09",
      source: { system: "hdphotohub", siteId: 339623 },
    },
  ],

  address: "2324 Parrish St, Philadelphia, PA",
  locality: "Philadelphia, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Sky Kiziltug",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed this Philadelphia listing in August 2021. The photos show a classic brick exterior, an open living space with a black spiral staircase and exposed brick, and teal-walled rooms with bright bay windows.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Brick rowhome entry with a pale green door"),
    image("main", "02-photo-02.jpg", "Bedroom with knotty pine cabinetry and a green bedspread"),
    image("main", "03-photo-03.jpg", "Open living area with exposed brick, a black spiral staircase and track lighting"),
    image("main", "04-photo-04.jpg", "Sitting room with teal walls, a bay window and ceiling fan"),
    image("main", "05-photo-05.jpg", "Brick corner exterior on a neighbourhood street"),
    image("main", "06-photo-06.jpg", "Teal room with a bay window and a reading chair"),
    image("main", "07-photo-07.jpg", "Kitchen with wood cabinets and white appliances"),
    image("main", "08-photo-08.jpg", "Living room with guitars on the wall and a leather chair"),
  ],
};
