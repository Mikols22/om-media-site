import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/904-fairview-ave-trevose-feasterville";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/904-fairview-ave-trevose-feasterville/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/904-fairview-ave-trevose-feasterville.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "904-fairview-ave-trevose-feasterville",
  title: "904 Fairview Ave, Trevose-Feasterville",
  description:
    "Real estate photography of 904 Fairview Ave, a cape-style home with a coffered kitchen, fireplace living room and string-lit patio in Trevose-Feasterville, PA, listed by Martin Millner.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "April 2021",
      date: "2021-04-20",
      source: { system: "hdphotohub", siteId: 250620 },
    },
  ],

  address: "904 Fairview Ave, Trevose-Feasterville, PA",
  locality: "Trevose-Feasterville, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Martin Millner",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 904 Fairview Ave in Trevose-Feasterville in April 2021.",
    "A blooming front yard, a living room with a fireplace, a coffered-ceiling kitchen with an island and a string-lit backyard patio at night stand out.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Cape-style home with a flowering tree and lawn"),
    image("main", "02-photo-02.jpg", "Living room with a fireplace and white sofas"),
    image("main", "03-photo-03.jpg", "Kitchen with a coffered ceiling and dark island"),
    image("main", "04-photo-04.jpg", "Bonus room with a projection screen"),
    image("main", "05-photo-05.jpg", "Laundry room with red front-loading machines"),
    image("main", "06-photo-06.jpg", "Bathroom with a patterned shower curtain"),
    image("main", "07-photo-07.jpg", "Patio with a fire pit and lawn beyond"),
    image("main", "08-photo-08.jpg", "Backyard patio under string lights at night"),
  ],
};
