import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/1-cedar-st-frenchtown";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/1-cedar-st-frenchtown/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/1-cedar-st-frenchtown.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "1-cedar-st-frenchtown",
  title: "1 Cedar St, Frenchtown",
  description:
    "Real estate photography of 1 Cedar St, a stone farmhouse with a front porch and autumn gardens in Frenchtown, NJ, listed by Dana Lansing and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "November 2022",
      date: "2022-11-10",
      source: { system: "hdphotohub", siteId: 791641 },
    },
  ],

  address: "1 Cedar St, Frenchtown, NJ",
  locality: "Frenchtown, NJ",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Dana Lansing",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 1 Cedar St in November 2022.",
    "The photos show a stone farmhouse among autumn trees, wooden double front doors, sunny rooms with hardwood floors and a bright bedroom.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Stone farmhouse with a front porch among autumn trees"),
    image("main", "02-photo-02.jpg", "Wooden double doors and an orb pendant in the entry"),
    image("main", "03-photo-03.jpg", "Sunny office with a desk and a view into the kitchen"),
    image("main", "04-photo-04.jpg", "Bedroom with blue accents and hardwood floors"),
    image("main", "05-photo-05.jpg", "Open living space with a wood table and woven pendant"),
    image("main", "06-photo-06.jpg", "Stone farmhouse above a stone retaining wall"),
    image("main", "07-photo-07.jpg", "Front of the farmhouse framed by autumn foliage"),
    image("main", "08-photo-08.jpg", "Side view of the farmhouse and its wraparound porch"),
  ],
};
