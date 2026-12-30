import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/151-sullivan-rd-wayne";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/151-sullivan-rd-wayne/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/151-sullivan-rd-wayne.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "151-sullivan-rd-wayne",
  title: "151 Sullivan Rd, Wayne",
  description:
    "Real estate photography of 151 Sullivan Rd, a brick ranch with a green front door, a detached garage and wide lawns in Wayne, PA, listed by Ali Ogelsby and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "November 2021",
      date: "2021-11-23",
      source: { system: "hdphotohub", siteId: 426204 },
    },
  ],

  address: "151 Sullivan Rd, Wayne, PA",
  locality: "Wayne, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Ali Ogelsby",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 151 Sullivan Rd for Ali Ogelsby in November 2021. The listing shows a brick ranch with a green front door on broad lawns with autumn trees, a cheerful red powder room and a kitchen with a wood island.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Brick ranch home across a wide lawn"),
    image("main", "02-photo-02.jpg", "Garden shed and lawn with mature trees"),
    image("main", "03-photo-03.jpg", "Brick home and walkway framed by autumn trees"),
    image("main", "04-photo-04.jpg", "Brick entry with a green front door"),
    image("main", "05-photo-05.jpg", "Powder room with red walls and white wainscoting"),
    image("main", "06-photo-06.jpg", "Bedroom with a floral bedspread and a red rug"),
    image("main", "07-photo-07.jpg", "Kitchen with a wood island and white cabinets"),
    image("main", "08-photo-08.jpg", "Detached red garage and autumn trees"),
  ],
};
