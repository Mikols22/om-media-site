import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/3425-limekiln-pike-chalfont";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/3425-limekiln-pike-chalfont/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/3425-limekiln-pike-chalfont.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "3425-limekiln-pike-chalfont",
  title: "3425 Limekiln Pike, Chalfont",
  description:
    "Commercial real estate photography of 3425 Limekiln Pike, a stone-and-siding professional office building with bright, flexible suites in Chalfont, PA, listed by Clinton Polchan and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "May 2025",
      date: "2025-05-21",
      source: { system: "hdphotohub", siteId: 2222320 },
    },
  ],

  address: "3425 Limekiln Pike, Chalfont, PA",
  locality: "Chalfont, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Clinton Polchan",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 3425 Limekiln Pike in Chalfont in May 2025.",
    "The photos show the stone-fronted building with landscaped parking, and open office suites with carpet, drop ceilings and plenty of natural light.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Office building with stone and cream siding beside a landscaped parking lot"),
    image("main", "02-photo-02.jpg", "Stone gable front with French doors and a lamppost"),
    image("main", "03-photo-03.jpg", "Office suite with desks, shelving and a window"),
    image("main", "04-photo-04.jpg", "Office with a sofa, desk and industrial shelving"),
    image("main", "05-photo-05.jpg", "Office with light blue walls, a mounted screen and a work table"),
    image("main", "06-photo-06.jpg", "Blue-walled office with an orange door and work surfaces"),
    image("main", "07-photo-07.jpg", "Empty open office space with carpet and ceiling lights"),
    image("main", "08-photo-08.jpg", "Second open office space with carpet and white walls"),
  ],
};
