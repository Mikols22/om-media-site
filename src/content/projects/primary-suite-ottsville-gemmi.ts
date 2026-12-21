import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/primary-suite-ottsville-gemmi";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/primary-suite-ottsville-gemmi/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/primary-suite-ottsville-gemmi.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "primary-suite-ottsville-gemmi",
  title: "A Primary Suite — Ottsville",
  description:
    "Interior photography of a serene primary suite with a lit tray ceiling, a floating wood double vanity and a freestanding tub in Ottsville, PA, built by Gemmi Construction with interiors by Interior Design Studio, photographed by OM Media.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "March 2025",
      date: "2025-03-17",
      source: { system: "hdphotohub", siteId: 2058237 },
    },
    {
      id: "s1924829",
      label: "January 2025",
      date: "2025-01-27",
      source: { system: "hdphotohub", siteId: 1924829 },
    },
  ],

  locality: "Ottsville, PA",

  industries: ["commercial", "interior-design"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "John Gemmi",
      role: "Builder",
      company: "Gemmi Construction",
    },
    {
      name: "Interior Design Studio",
      role: "Interior Designer",
    },
  ],

  intro: [
    "OM Media photographed this primary suite in Ottsville in January and March 2025.",
    "The photos show a bedroom under a softly lit tray ceiling, a bath with a floating walnut-toned vanity and brass sconces, a sculptural freestanding tub with a floor-mounted filler and custom closet details.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Bedroom with a lit tray ceiling, upholstered bed and windows on two walls"),
    image("main", "02-photo-02.jpg", "Closet door with a leather bag hanging from a hook"),
    image("main", "03-photo-03.jpg", "Bedside table and upholstered bed beside a doorway"),
    image("main", "04-photo-04.jpg", "Bath with a floating wood double vanity, tall mirrors and brass sconces"),
    image("main", "05-photo-05.jpg", "Glass-front closet with shelving and a chandelier"),
    image("main", "06-photo-06.jpg", "Bath with a freestanding tub, vanity and window views"),
    image("main", "07-photo-07.jpg", "Freestanding tub with a brass floor-mounted filler"),
    image("s1924829", "01-photo-01.jpg", "Bedroom with a tray ceiling, bench and console beneath a painting"),
    image("s1924829", "02-photo-02.jpg", "Upholstered bed with a small dog resting on it"),
    image("s1924829", "03-photo-03.jpg", "Sitting nook with an armchair by a window"),
    image("s1924829", "04-photo-04.jpg", "Brass handles on mirrored closet doors"),
    image("s1924829", "05-photo-05.jpg", "Shoes and a handbag on a white closet shelf"),
    image("s1924829", "06-photo-06.jpg", "Bath with a floating vanity and walk-in shower"),
    image("s1924829", "07-photo-07.jpg", "Freestanding tub beneath a wide window"),
    image("s1924829", "08-photo-08.jpg", "Bath with a freestanding tub and vanity seen from the doorway"),
  ],
};
