import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/two-tone-kitchen-doylestown-freedom";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/two-tone-kitchen-doylestown-freedom/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/two-tone-kitchen-doylestown-freedom.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "two-tone-kitchen-doylestown-freedom",
  title: "A Two-Tone Kitchen — Doylestown",
  description:
    "A kitchen in Doylestown by Freedom General Contractors — oak and white cabinetry, a waterfall island and a soapstone-look top.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "June 2025",
      date: "2025-06-06",
      source: { system: "hdphotohub", siteId: 2246992 },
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
    "Warm oak lowers, white uppers and a marble-veined island, photographed down to the hardware.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "A Two-Tone Kitchen — Doylestown — photo 1"),
    image("main", "02-photo-02.jpg", "A Two-Tone Kitchen — Doylestown — photo 2"),
    image("main", "03-photo-03.jpg", "A Two-Tone Kitchen — Doylestown — photo 3"),
    image("main", "04-photo-04.jpg", "A Two-Tone Kitchen — Doylestown — photo 4"),
    image("main", "05-photo-05.jpg", "A Two-Tone Kitchen — Doylestown — photo 5"),
    image("main", "06-photo-06.jpg", "A Two-Tone Kitchen — Doylestown — photo 6"),
    image("main", "07-photo-07.jpg", "A Two-Tone Kitchen — Doylestown — photo 7"),
    image("main", "08-photo-08.jpg", "A Two-Tone Kitchen — Doylestown — photo 8"),
  ],
};
