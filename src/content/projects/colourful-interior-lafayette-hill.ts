import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/colourful-interior-lafayette-hill";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/colourful-interior-lafayette-hill/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/colourful-interior-lafayette-hill.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "colourful-interior-lafayette-hill",
  title: "A Colourful Interior — Lafayette Hill",
  description:
    "A teal-tiled bath and an eclectic living room in Lafayette Hill, by JasperMoon Interiors.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "December 2025",
      date: "2025-12-16",
      source: { system: "hdphotohub", siteId: 2662459 },
    },
  ],

  locality: "Lafayette Hill, PA",

  industries: ["interior-design"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "JasperMoon Interiors",
      role: "Interior Designer",
    },
  ],

  intro: [
    "Glazed teal tile, brass fittings and a living room full of colour and pattern.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "A Colourful Interior — Lafayette Hill — photo 1"),
    image("main", "02-photo-02.jpg", "A Colourful Interior — Lafayette Hill — photo 2"),
    image("main", "03-photo-03.jpg", "A Colourful Interior — Lafayette Hill — photo 3"),
    image("main", "04-photo-04.jpg", "A Colourful Interior — Lafayette Hill — photo 4"),
    image("main", "05-photo-05.jpg", "A Colourful Interior — Lafayette Hill — photo 5"),
    image("main", "06-photo-06.jpg", "A Colourful Interior — Lafayette Hill — photo 6"),
    image("main", "07-photo-07.jpg", "A Colourful Interior — Lafayette Hill — photo 7"),
    image("main", "08-photo-08.jpg", "A Colourful Interior — Lafayette Hill — photo 8"),
  ],
};
