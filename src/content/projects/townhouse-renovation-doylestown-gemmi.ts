import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/townhouse-renovation-doylestown-gemmi";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/townhouse-renovation-doylestown-gemmi/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/townhouse-renovation-doylestown-gemmi.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "townhouse-renovation-doylestown-gemmi",
  title: "A Blue-and-Gold Townhouse Renovation — Doylestown",
  description:
    "Photography of a townhouse renovation in Doylestown, PA, by Gemmi Construction — soft blue rooms, a golden-yellow attic bedroom and built-in storage — photographed by OM Media.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "November 2021",
      date: "2021-11-17",
      source: { system: "hdphotohub", siteId: 403536 },
    },
  ],

  locality: "Doylestown, PA",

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
    "OM Media photographed this Doylestown townhouse for John Gemmi of Gemmi Construction in November 2021. The photos show rooms painted a calm slate blue with white trim, a marble counter dressed with plants and a sunny yellow attic room lined with built-in drawers.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Blue-painted study with a window and a ceiling fan"),
    image("main", "02-photo-02.jpg", "Blue room with a writing desk beside a window"),
    image("main", "03-photo-03.jpg", "Marble counter with potted plants"),
    image("main", "04-photo-04.jpg", "Attic nook with yellow walls and built-in cabinets"),
    image("main", "05-photo-05.jpg", "Blue room with a ceiling fan and built-in shelving"),
    image("main", "06-photo-06.jpg", "Doorway into a blue room with a bright green painting"),
    image("main", "07-photo-07.jpg", "Blue bedroom with a dark wood bed, ceiling fan and green artwork"),
    image("main", "08-photo-08.jpg", "Yellow attic room with a long run of built-in drawers"),
  ],
};
