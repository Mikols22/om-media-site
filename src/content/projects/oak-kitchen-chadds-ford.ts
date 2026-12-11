import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/oak-kitchen-chadds-ford";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/oak-kitchen-chadds-ford/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/oak-kitchen-chadds-ford.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project cmnnbtf6m00sr3mnpu9omipu2. */
export const project: Project = {
  slug: "oak-kitchen-chadds-ford",
  title: "White Oak & Soapstone Kitchen — Chadds Ford",
  description:
    "A white oak kitchen with soapstone counters and a hammered copper sink, photographed for the designer in natural light.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      date: "2026-01-19",
      source: { system: "crm", projectId: "cmnnbtf6m00sr3mnpu9omipu2" },
    },
  ],

  locality: "Chadds Ford, PA",

  industries: ["interior-design"],
  services: ["Interior photography", "Detail photography"],


  intro: [
    "White oak, soapstone and unlacquered brass, in a room with good windows on two sides. Shot almost entirely on daylight — soapstone goes dead under artificial light and the copper needs the warmth.",
    "Half the selection is close work. Brass tarnishes, copper patinas and oak moves; those are the things a client is buying and they only read at this distance.",
  ],

  images: [
    image("main", "01-kitchen-lanterns.jpg", "Oak kitchen with a central island under black lanterns"),
    image("main", "02-kitchen-stools.jpg", "The island from the dining end with black leather stools"),
    image("main", "03-plaster-hood.jpg", "Plaster hood over the range between oak cabinets"),
    image("main", "04-range-soapstone.jpg", "The range with a soapstone splashback and brass fittings"),
    image("main", "05-copper-sink.jpg", "Hammered copper basin with a brass bridge tap above"),
    image("main", "06-pot-filler.jpg", "Brass pot filler folded against the soapstone wall"),
    image("main", "07-brass-pull-oak.jpg", "Detail of a brass pull on a white oak drawer"),
    image("main", "08-sink-run.jpg", "The sink run with a gooseneck tap and plants on the sill"),
    image("main", "09-kitchen-from-dining.jpg", "The kitchen seen from the dining room through the opening"),
    image("main", "10-light-on-soapstone.jpg", "Raking light across soapstone and oak"),
  ],
};
