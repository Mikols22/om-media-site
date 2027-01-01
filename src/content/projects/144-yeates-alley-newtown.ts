import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/144-yeates-alley-newtown";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/144-yeates-alley-newtown/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/144-yeates-alley-newtown.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "144-yeates-alley-newtown",
  title: "144 Yeates Alley, Newtown",
  description:
    "Real estate photography of 144 Yeates Alley, a brick colonial with an open kitchen, finished lower level and corner soaking tub in Newtown, PA, listed by Gina Spaziano.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "May 2021",
      date: "2021-05-27",
      source: { system: "hdphotohub", siteId: 279127 },
    },
  ],

  address: "144 Yeates Alley, Newtown, PA",
  locality: "Newtown, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Gina Spaziano",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 144 Yeates Alley in Newtown in May 2021.",
    "A brick facade, an open kitchen with an island and pendant lights, a covered patio and a finished lower level with a bar stand out.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Brick colonial with black shutters behind a wide lawn"),
    image("main", "02-photo-02.jpg", "Living room with a leather sofa and blue rug"),
    image("main", "03-photo-03.jpg", "Open kitchen with an island, pendant lights and stools"),
    image("main", "04-photo-04.jpg", "Covered patio with outdoor seating"),
    image("main", "05-photo-05.jpg", "Finished lower level with a bar and colourful rug"),
    image("main", "06-photo-06.jpg", "Bedroom with white bedding and light walls"),
    image("main", "07-photo-07.jpg", "Primary bath with a corner soaking tub and glass shower"),
    image("main", "08-photo-08.jpg", "Landscaped circular walkway in the yard"),
  ],
};
