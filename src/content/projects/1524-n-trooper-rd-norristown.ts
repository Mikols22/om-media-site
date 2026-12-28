import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/1524-n-trooper-rd-norristown";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/1524-n-trooper-rd-norristown/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/1524-n-trooper-rd-norristown.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "1524-n-trooper-rd-norristown",
  title: "1524 N Trooper Rd, Norristown",
  description:
    "Real estate photography of 1524 N Trooper Rd, a stone estate set on rolling lawns behind a gated drive in Norristown, PA, listed by Wendie Steffens and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "July 2022",
      date: "2022-07-21",
      source: { system: "hdphotohub", siteId: 665230 },
    },
  ],

  address: "1524 N Trooper Rd, Norristown, PA",
  locality: "Norristown, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Wendie Steffens",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 1524 N Trooper Rd in July 2022.",
    "The photos show the home across open meadows, a stone-pillared gated entrance, a grand staircase, warm wood millwork and a stone-arched shower.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Stone estate across rolling meadows"),
    image("main", "02-photo-02.jpg", "Gated entrance with stone pillars and a long drive"),
    image("main", "03-photo-03.jpg", "Foyer with a wood staircase and arched doorway"),
    image("main", "04-photo-04.jpg", "Kitchen with wood cabinetry and pendant lights"),
    image("main", "05-photo-05.jpg", "Hallway with wainscoting and a long runner"),
    image("main", "06-photo-06.jpg", "Bathroom vanity with a wood-framed mirror"),
    image("main", "07-photo-07.jpg", "Shower with stone walls and a window band"),
    image("main", "08-photo-08.jpg", "Arched front entry with white flowers in planters"),
  ],
};
