import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/8-cedar-hill-rd-bordentown";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/8-cedar-hill-rd-bordentown/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/8-cedar-hill-rd-bordentown.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "8-cedar-hill-rd-bordentown",
  title: "8 Cedar Hill Rd, Bordentown",
  description:
    "Real estate photography of 8 Cedar Hill Rd, a split-level home with a garden patio and deck in Bordentown, NJ, listed by Yael Zakut and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "March 2024",
      date: "2024-03-28",
      source: { system: "hdphotohub", siteId: 1383183 },
    },
  ],

  address: "8 Cedar Hill Rd, Bordentown, NJ",
  locality: "Bordentown, NJ",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Yael Zakut",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 8 Cedar Hill Rd in March 2024.",
    "The photos show a home with landscaped beds, an open living and dining area, a cheerful bath with floating shelves, a bedroom with golden accents, ample storage and a backyard with a garden path, deck and umbrella-shaded table.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Split-level home with landscaped front beds"),
    image("main", "02-photo-02.jpg", "Living area with a staircase rail and television"),
    image("main", "03-photo-03.jpg", "Dining area with a chandelier and white cabinetry"),
    image("main", "04-photo-04.jpg", "Bathroom with a patterned shower curtain, round mirror and floating shelves with plants"),
    image("main", "05-photo-05.jpg", "Bedroom with a gold throw"),
    image("main", "06-photo-06.jpg", "Storage area with shelving and bins"),
    image("main", "07-photo-07.jpg", "Backyard with a stepping-stone garden path"),
    image("main", "08-photo-08.jpg", "Deck with a patio umbrella and table"),
  ],
};
