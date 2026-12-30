import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/30-alyssa-dr-newtown";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/30-alyssa-dr-newtown/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/30-alyssa-dr-newtown.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "30-alyssa-dr-newtown",
  title: "30 Alyssa Dr, Newtown",
  description:
    "Real estate photography of 30 Alyssa Dr, a stone farmhouse with a long covered porch and a pergola garden in Newtown, PA, listed by Dave Marcolla and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "January 2022",
      date: "2022-01-26",
      source: { system: "hdphotohub", siteId: 456946 },
    },
  ],

  address: "30 Alyssa Dr, Newtown, PA",
  locality: "Newtown, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Dave Marcolla",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 30 Alyssa Dr for Dave Marcolla in January 2022. The listing shows a stone farmhouse with a long front porch, a dining room with an exposed stone wall, a jetted soaking tub and a wooden pergola walkway.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Stone farmhouse on a rolling lawn with a long front porch"),
    image("main", "02-photo-02.jpg", "Covered porch with white railings along the stone facade"),
    image("main", "03-photo-03.jpg", "Bar sink with a granite counter and glass shelving"),
    image("main", "04-photo-04.jpg", "Dining room with an exposed stone wall, chandelier and Persian rug"),
    image("main", "05-photo-05.jpg", "Staircase with white risers and wood treads"),
    image("main", "06-photo-06.jpg", "Bathroom with a black jetted tub and a double vanity"),
    image("main", "07-photo-07.jpg", "Home office with a wood executive desk and leather chair"),
    image("main", "08-photo-08.jpg", "Wooden pergola walkway beside the stone house"),
  ],
};
