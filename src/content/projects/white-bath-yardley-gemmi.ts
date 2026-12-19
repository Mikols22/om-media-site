import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/white-bath-yardley-gemmi";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/white-bath-yardley-gemmi/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/white-bath-yardley-gemmi.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "white-bath-yardley-gemmi",
  title: "A White Bath — Yardley",
  description:
    "A white bath in Yardley by Gemmi Construction — shiplap, a glass shower and nickel fittings.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "November 2024",
      date: "2024-11-15",
      source: { system: "hdphotohub", siteId: 1841940 },
    },
  ],

  locality: "Yardley, PA",

  industries: ["commercial"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "John Gemmi",
      role: "Builder",
      company: "Gemmi Construction",
    },
  ],

  intro: [
    "A crisp, simple bath, photographed in detail down to the trim.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "A White Bath — Yardley — photo 1"),
    image("main", "02-photo-02.jpg", "A White Bath — Yardley — photo 2"),
    image("main", "03-photo-03.jpg", "A White Bath — Yardley — photo 3"),
    image("main", "04-photo-04.jpg", "A White Bath — Yardley — photo 4"),
    image("main", "05-photo-05.jpg", "A White Bath — Yardley — photo 5"),
    image("main", "06-photo-06.jpg", "A White Bath — Yardley — photo 6"),
    image("main", "07-photo-07.jpg", "A White Bath — Yardley — photo 7"),
    image("main", "08-photo-08.jpg", "A White Bath — Yardley — photo 8"),
  ],
};
