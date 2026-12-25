import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/white-walnut-kitchen-perkasie-gemmi";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/white-walnut-kitchen-perkasie-gemmi/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/white-walnut-kitchen-perkasie-gemmi.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "white-walnut-kitchen-perkasie-gemmi",
  title: "A White-and-Walnut Kitchen with Garden Views — Perkasie",
  description:
    "Interior photography of a white kitchen with a walnut island, quartz counters and a farmhouse sink in Perkasie, PA, by Gemmi Construction, photographed by OM Media.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "May 2023",
      date: "2023-05-09",
      source: { system: "hdphotohub", siteId: 959810 },
    },
  ],

  locality: "Perkasie, PA",

  industries: ["commercial", "interior-design"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "John Gemmi",
      role: "Builder",
      company: "Gemmi Construction",
    },
  ],

  intro: [
    "OM Media photographed this Perkasie kitchen for Gemmi Construction in May 2023.",
    "The photos show white cabinetry wrapped around a dark walnut island, a sink beneath wide windows, crisp counter edge details and the family dogs settling in.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "White kitchen with walnut island and bar stools"),
    image("main", "02-photo-02.jpg", "Close-up of quartz counter edge on walnut"),
    image("main", "03-photo-03.jpg", "Sink with black faucet under a wide window"),
    image("main", "04-photo-04.jpg", "Doorway with white trim and glass-pane door"),
    image("main", "05-photo-05.jpg", "Close-up of cabinet and counter detail"),
    image("main", "06-photo-06.jpg", "Dog sitting by white kitchen cabinets"),
    image("main", "07-photo-07.jpg", "Dog sitting by the back door"),
    image("main", "08-photo-08.jpg", "Kitchen with walnut island and wall ovens"),
  ],
};
