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
  title: "A White-and-Walnut Kitchen — Perkasie",
  description:
    "A white kitchen with a walnut island in Perkasie by Gemmi Construction.",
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
    "Bright white cabinets, a dark-stained island and a glass-front hutch, photographed in morning light.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "A White-and-Walnut Kitchen — Perkasie — photo 1"),
    image("main", "02-photo-02.jpg", "A White-and-Walnut Kitchen — Perkasie — photo 2"),
    image("main", "03-photo-03.jpg", "A White-and-Walnut Kitchen — Perkasie — photo 3"),
    image("main", "04-photo-04.jpg", "A White-and-Walnut Kitchen — Perkasie — photo 4"),
    image("main", "05-photo-05.jpg", "A White-and-Walnut Kitchen — Perkasie — photo 5"),
    image("main", "06-photo-06.jpg", "A White-and-Walnut Kitchen — Perkasie — photo 6"),
    image("main", "07-photo-07.jpg", "A White-and-Walnut Kitchen — Perkasie — photo 7"),
    image("main", "08-photo-08.jpg", "A White-and-Walnut Kitchen — Perkasie — photo 8"),
  ],
};
