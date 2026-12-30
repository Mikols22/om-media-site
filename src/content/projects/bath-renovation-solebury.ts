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
    "Photography of a bath and primary suite renovation in Solebury, PA — mosaic tile, a stained-glass window, a linear fireplace and twin vessel sinks — photographed by OM Media.",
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
    "OM Media photographed this Solebury renovation in January 2022. The photos show a shower with a mosaic accent strip, an arched stained-glass window over a black vanity, a primary bedroom with a linear fireplace and a double vanity with copper vessel sinks.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Shower with a vertical mosaic accent strip and chrome fixtures"),
    image("main", "02-photo-02.jpg", "Shower with a rain head against charcoal and white tile"),
    image("main", "03-photo-03.jpg", "Arched stained-glass window above a black vanity with brass pulls"),
    image("main", "04-photo-04.jpg", "Primary bedroom with a linear fireplace wall, mounted TV and a burnt orange throw"),
    image("main", "05-photo-05.jpg", "Black double vanity with a round mirror and brass sconces"),
    image("main", "06-photo-06.jpg", "Double vanity with copper vessel sinks, plants and a blue accent wall"),
  ],
};
