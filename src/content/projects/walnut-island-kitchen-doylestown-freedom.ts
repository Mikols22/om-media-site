import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/walnut-island-kitchen-doylestown-freedom";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/walnut-island-kitchen-doylestown-freedom/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/walnut-island-kitchen-doylestown-freedom.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "walnut-island-kitchen-doylestown-freedom",
  title: "A Walnut-Island Kitchen — Doylestown",
  description:
    "Interior photography of a white kitchen with a walnut-topped island in Doylestown, PA by Freedom General Contractors.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "January 2026",
      date: "2026-01-05",
      source: { system: "hdphotohub", siteId: 2735375 },
    },
  ],

  locality: "Doylestown, PA",

  industries: ["commercial", "interior-design"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Freedom General Contractors",
      role: "General Contractor",
    },
  ],

  intro: [
    "OM Media photographed this kitchen for Freedom General Contractors in January 2026.",
    "White cabinetry, a copper-toned hood and a warm walnut island top make the room both bright and inviting.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "White kitchen with a copper hood"),
    image("main", "02-photo-02.jpg", "Walnut-topped island and white cabinetry"),
    image("main", "03-photo-03.jpg", "Kitchen island facing the range"),
    image("main", "04-photo-04.jpg", "Island with seating and pendant lights"),
    image("main", "05-photo-05.jpg", "Overhead view of the cooktop and walnut counter"),
    image("main", "06-photo-06.jpg", "Organised pantry drawers from above"),
  ],
};
