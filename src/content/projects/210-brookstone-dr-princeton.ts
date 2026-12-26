import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/210-brookstone-dr-princeton";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/210-brookstone-dr-princeton/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/210-brookstone-dr-princeton.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "210-brookstone-dr-princeton",
  title: "210 Brookstone Dr, Princeton",
  description:
    "Real estate photography of 210 Brookstone Dr, a brick colonial on landscaped grounds in Princeton, NJ, listed by Yael Zakut and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "March 2023",
      date: "2023-03-27",
      source: { system: "hdphotohub", siteId: 880449 },
    },
  ],

  address: "210 Brookstone Dr, Princeton, NJ",
  locality: "Princeton, NJ",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Yael Zakut",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 210 Brookstone Dr in March 2023.",
    "The listing shows a red-brick colonial on a leafy lot, a sunroom with green armchairs, a modern bath, a bright living room with built-ins and a broad lawn.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Brick colonial among trees in Princeton"),
    image("main", "02-photo-02.jpg", "Red-brick facade with a landscaped front walk"),
    image("main", "03-photo-03.jpg", "Sunroom with green armchairs and tall windows"),
    image("main", "04-photo-04.jpg", "Modern bathroom with a white vanity and glass shower"),
    image("main", "05-photo-05.jpg", "Back garden with a lawn and mature trees"),
    image("main", "06-photo-06.jpg", "Living room with a white sectional and built-in shelves"),
    image("main", "07-photo-07.jpg", "Sitting room with French doors and wood bookcases"),
    image("main", "08-photo-08.jpg", "Brick colonial set back on a broad lawn"),
  ],
};
