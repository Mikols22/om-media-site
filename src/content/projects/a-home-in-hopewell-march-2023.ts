import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/a-home-in-hopewell-march-2023";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/a-home-in-hopewell-march-2023/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/a-home-in-hopewell-march-2023.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "a-home-in-hopewell-march-2023",
  title: "A Colourful Split-Level Home — Hopewell",
  description:
    "Real estate photography of a split-level home in Hopewell, NJ, with a wood kitchen, colourful living spaces and a wooded back yard, photographed by OM Media.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "March 2023",
      date: "2023-03-10",
      source: { system: "hdphotohub", siteId: 889504 },
    },
  ],

  locality: "Hopewell, NJ",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],


  intro: [
    "OM Media photographed this Hopewell home in March 2023.",
    "The photos show a split-level with a white front stair, a warm wood kitchen, a living room with bright magenta and blue accents and a lower-level rec room with exposed beams.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Split-level home with white front steps in Hopewell"),
    image("main", "02-photo-02.jpg", "Side of the home with a wooden stair and landscaped beds"),
    image("main", "03-photo-03.jpg", "Kitchen with wood cabinets and stainless-steel appliances"),
    image("main", "04-photo-04.jpg", "Living room with a magenta sofa and blue cushions"),
    image("main", "05-photo-05.jpg", "Bedroom with a colourful quilt and wall art"),
    image("main", "06-photo-06.jpg", "Bathroom with a tub and wood vanity"),
    image("main", "07-photo-07.jpg", "Lower-level rec room with exposed beams and seating"),
    image("main", "08-photo-08.jpg", "Wooded back yard seen from the deck"),
  ],
};
