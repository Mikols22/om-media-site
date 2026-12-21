import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/4285-applebutter-rd-perkasie";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/4285-applebutter-rd-perkasie/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/4285-applebutter-rd-perkasie.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "4285-applebutter-rd-perkasie",
  title: "4285 Applebutter Rd, Perkasie",
  description:
    "Real estate photography of 4285 Applebutter Rd, a brick colonial with an in-ground pool, a historic bank barn and fenced pastures in Perkasie, PA, listed by Jay Spaziano and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "May 2025",
      date: "2025-05-19",
      source: { system: "hdphotohub", siteId: 2213230 },
    },
  ],

  address: "4285 Applebutter Rd, Perkasie, PA",
  locality: "Perkasie, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Jay Spaziano",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 4285 Applebutter Rd in Perkasie in May 2025.",
    "The photos show the brick colonial and fenced paddocks, a white kitchen with a blue-stooled island, a primary bedroom, an in-ground pool and a stone-and-red bank barn.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Brick colonial with a stone wing and green lawn"),
    image("main", "02-photo-02.jpg", "Fenced paddock with lawn and a red barn in the distance"),
    image("main", "03-photo-03.jpg", "White kitchen with a long island, blue bar stools and pendant lights"),
    image("main", "04-photo-04.jpg", "Bedroom with a wood bed and wood floors"),
    image("main", "05-photo-05.jpg", "In-ground pool with the home behind"),
    image("main", "06-photo-06.jpg", "Oval in-ground pool with patio and pool house"),
    image("main", "07-photo-07.jpg", "Stone-and-red-sided bank barn"),
    image("main", "08-photo-08.jpg", "Driveway curving past a white house and young trees"),
  ],
};
