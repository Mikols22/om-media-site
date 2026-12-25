import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/207-goat-hill-rd-lambertville";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/207-goat-hill-rd-lambertville/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/207-goat-hill-rd-lambertville.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "207-goat-hill-rd-lambertville",
  title: "207 Goat Hill Rd, Lambertville",
  description:
    "Real estate photography of 207 Goat Hill Rd, a stone colonial with dormers, a glass greenhouse and hillside gardens in Lambertville, NJ, listed by Revi Haviv and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "June 2023",
      date: "2023-06-02",
      source: { system: "hdphotohub", siteId: 992803 },
    },
  ],

  address: "207 Goat Hill Rd, Lambertville, NJ",
  locality: "Lambertville, NJ",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Revi Haviv",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed this Lambertville listing in June 2023.",
    "The photos show a stone and white colonial with black shutters, a gracious front entry, a garden greenhouse, aerial views of the wooded hillside and a carriage-house garage.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Stone colonial with white wing and dormers"),
    image("main", "02-photo-02.jpg", "Front lawn with sign and stone home"),
    image("main", "03-photo-03.jpg", "Front entry with columns and black shutters"),
    image("main", "04-photo-04.jpg", "Close-up of the roofline and dormers"),
    image("main", "05-photo-05.jpg", "Glass greenhouse in the garden"),
    image("main", "06-photo-06.jpg", "Aerial view of the home on a wooded hillside"),
    image("main", "07-photo-07.jpg", "Colonial with landscaped front beds"),
    image("main", "08-photo-08.jpg", "Carriage-house garage with dormer"),
  ],
};
