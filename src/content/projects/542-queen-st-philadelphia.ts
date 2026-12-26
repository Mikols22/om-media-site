import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/542-queen-st-philadelphia";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/542-queen-st-philadelphia/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/542-queen-st-philadelphia.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "542-queen-st-philadelphia",
  title: "542 Queen St, Philadelphia",
  description:
    "Real estate photography of 542 Queen St, a brick townhome with a garage and courtyard in Philadelphia, PA, listed by Franz Rabauer and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "March 2023",
      date: "2023-03-31",
      source: { system: "hdphotohub", siteId: 916167 },
    },
  ],

  address: "542 Queen St, Philadelphia, PA",
  locality: "Philadelphia, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Franz Rabauer",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 542 Queen St in March 2023.",
    "The listing shows a brick facade with a courtyard dining area, an elegant study, a white kitchen with a wine fridge, a yellow living room with a fireplace and a wood-panelled den.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Brick townhome with a black door and courtyard dining set in Philadelphia"),
    image("main", "02-photo-02.jpg", "Study with a wood desk and gilded mirror"),
    image("main", "03-photo-03.jpg", "Private garage with a parked car"),
    image("main", "04-photo-04.jpg", "White kitchen with glass-front cabinets and a wine refrigerator"),
    image("main", "05-photo-05.jpg", "Yellow living room with a fireplace and patterned sofas"),
    image("main", "06-photo-06.jpg", "Bedroom with an upholstered bed and arched windows"),
    image("main", "07-photo-07.jpg", "Entry hall with a lantern pendant"),
    image("main", "08-photo-08.jpg", "Wood-panelled den with a fireplace and armchairs"),
  ],
};
