import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/a-home-in-levittown-may-2022";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/a-home-in-levittown-may-2022/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/a-home-in-levittown-may-2022.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "a-home-in-levittown-may-2022",
  title: "A Cheerful Ranch Home — Levittown",
  description:
    "Photography of a cheerful single-story ranch home with an open kitchen, playful kids' rooms and a fenced backyard patio in Levittown, PA, photographed by OM Media.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "May 2022",
      date: "2022-05-11",
      source: { system: "hdphotohub", siteId: 572909 },
    },
  ],

  locality: "Levittown, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],


  intro: [
    "OM Media photographed this Levittown ranch home in May 2022.",
    "The photos show a long driveway, a warm wood kitchen with a breakfast bar, colorful bedrooms and a patio set up for grilling.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Single-story ranch home with a long driveway and green front lawn"),
    image("main", "02-photo-02.jpg", "Living room with a leather sofa, wood floors and framed art"),
    image("main", "03-photo-03.jpg", "Kitchen with wood cabinets, stainless appliances and a breakfast bar"),
    image("main", "04-photo-04.jpg", "Bedroom with a clothing rack and colorful wall art"),
    image("main", "05-photo-05.jpg", "Kids' room with bunk beds and bright bedding"),
    image("main", "06-photo-06.jpg", "Backyard patio with an umbrella table and grill"),
    image("main", "07-photo-07.jpg", "Side of the home and a shed across the fenced lawn"),
    image("main", "08-photo-08.jpg", "Rear of the home facing the grassy fenced yard"),
  ],
};
