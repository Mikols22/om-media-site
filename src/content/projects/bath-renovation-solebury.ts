import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/bath-renovation-solebury";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/bath-renovation-solebury/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/bath-renovation-solebury.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "bath-renovation-solebury",
  title: "A Beautifully Renovated Bath — Solebury",
  description:
    "A bath renovation in Solebury — hexagon mosaic, a freestanding tub and a stained-glass panel.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "January 2022",
      date: "2022-01-02",
      source: { system: "hdphotohub", siteId: 447618 },
    },
  ],

  locality: "Solebury, PA",

  industries: ["interior-design"],
  services: ["Architectural photography", "Interior photography"],


  intro: [
    "A small project with careful materials: honed stone, a mosaic floor and a tub set under a coloured-glass window.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "A Beautifully Renovated Bath — Solebury — photo 1"),
    image("main", "02-photo-02.jpg", "A Beautifully Renovated Bath — Solebury — photo 2"),
    image("main", "03-photo-03.jpg", "A Beautifully Renovated Bath — Solebury — photo 3"),
    image("main", "04-photo-04.jpg", "A Beautifully Renovated Bath — Solebury — photo 4"),
    image("main", "05-photo-05.jpg", "A Beautifully Renovated Bath — Solebury — photo 5"),
    image("main", "06-photo-06.jpg", "A Beautifully Renovated Bath — Solebury — photo 6"),
  ],
};
