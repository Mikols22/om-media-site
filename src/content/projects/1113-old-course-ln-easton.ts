import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/1113-old-course-ln-easton";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/1113-old-course-ln-easton/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/1113-old-course-ln-easton.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "1113-old-course-ln-easton",
  title: "1113 Old Course Ln, Easton",
  description:
    "Real estate photography of 1113 Old Course Ln, a condominium in a community with a clubhouse and open green views in Easton, PA, listed by Devon LeCompte and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "October 2022",
      date: "2022-10-14",
      source: { system: "hdphotohub", siteId: 765348 },
    },
  ],

  address: "1113 Old Course Ln, Easton, PA",
  locality: "Easton, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Devon LeCompte",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 1113 Old Course Ln in October 2022.",
    "The photos show the stone-and-siding condominium buildings, a wood kitchen with stainless appliances, bright rooms with hardwood floors and a white clubhouse overlooking rolling lawns.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Condominium building with stone accents and landscaping"),
    image("main", "02-photo-02.jpg", "Condominium buildings with garages and parking"),
    image("main", "03-photo-03.jpg", "Kitchen with wood cabinets and stainless appliances"),
    image("main", "04-photo-04.jpg", "Bright room with hardwood floors and a window"),
    image("main", "05-photo-05.jpg", "Entry with a white door and bathroom vanity"),
    image("main", "06-photo-06.jpg", "Room with hardwood floors and a double closet"),
    image("main", "07-photo-07.jpg", "White clubhouse with a cupola and hedged walkway"),
    image("main", "08-photo-08.jpg", "Rolling green lawn under blue sky"),
  ],
};
