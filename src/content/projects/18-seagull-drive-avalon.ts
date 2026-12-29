import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/18-seagull-drive-avalon";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/18-seagull-drive-avalon/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/18-seagull-drive-avalon.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "18-seagull-drive-avalon",
  title: "18 Seagull Drive, Avalon",
  description:
    "Real estate photography of 18 Seagull Drive, a modern coastal home with a vaulted great room, white kitchen and bunk-loft bedroom in Avalon, NJ, listed by Nicholas Giuffre. Photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "April 2022",
      date: "2022-04-26",
      source: { system: "hdphotohub", siteId: 556786 },
    },
  ],

  address: "18 Seagull Drive, Avalon, NJ",
  locality: "Avalon, NJ",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Nicholas Giuffre",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 18 Seagull Drive in April 2022.",
    "The photos show a playful loft bunk room, a vaulted living room with a linear fireplace and walls of glass, and a bright kitchen with a curved-chair dining table.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Bedroom with twin beds beneath a built-in loft bunk and ladder"),
    image("main", "02-photo-02.jpg", "Vaulted living room with a linear fireplace, grey sofas and tall windows"),
    image("main", "03-photo-03.jpg", "Open kitchen with grey cabinets and a dining table with curved white chairs"),
    image("main", "04-photo-04.jpg", "Great room with exposed beams, a sputnik chandelier and water views"),
  ],
};
