import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/a-home-in-pipersville-april-2022-2";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/a-home-in-pipersville-april-2022-2/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/a-home-in-pipersville-april-2022-2.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "a-home-in-pipersville-april-2022-2",
  title: "A Sunlit Ranch with a Patio — Pipersville",
  description:
    "Photography of a ranch-style home with a vaulted wood ceiling, warm maple kitchen and sunroom patio in Pipersville, PA, photographed by OM Media.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "April 2022",
      date: "2022-04-18",
      source: { system: "hdphotohub", siteId: 542590 },
    },
  ],

  locality: "Pipersville, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],


  intro: [
    "OM Media photographed this Pipersville home in April 2022.",
    "Standouts include a living room under a tongue-and-groove wood ceiling, a maple kitchen with a breakfast area, a bedroom with a bold blue rug and a stone patio off the sunroom.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Ranch-style home with a two-car garage and long driveway"),
    image("main", "02-photo-02.jpg", "Living room with a vaulted wood ceiling and white sofa"),
    image("main", "03-photo-03.jpg", "Maple kitchen with stainless appliances and a breakfast table"),
    image("main", "04-photo-04.jpg", "Bedroom with a blue rug, ceiling fan and checked bedding"),
    image("main", "05-photo-05.jpg", "Bathroom with a tub and shower"),
    image("main", "06-photo-06.jpg", "Rear of the home with a patio and green lawn"),
    image("main", "07-photo-07.jpg", "Sunroom and patio with outdoor furniture"),
    image("main", "08-photo-08.jpg", "Tree-lined driveway entrance with a mailbox"),
  ],
};
