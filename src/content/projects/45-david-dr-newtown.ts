import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/45-david-dr-newtown";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/45-david-dr-newtown/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/45-david-dr-newtown.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "45-david-dr-newtown",
  title: "45 David Dr, Newtown",
  description:
    "Real estate photography of 45 David Dr, a brick-front townhome with a gourmet kitchen and a rear deck in Newtown, PA, listed by Martin Millner and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "December 2021",
      date: "2021-12-09",
      source: { system: "hdphotohub", siteId: 437086 },
    },
  ],

  address: "45 David Dr, Newtown, PA",
  locality: "Newtown, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Martin Millner",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 45 David Dr for Martin Millner in December 2021. The listing shows a brick-front townhome with a two-car garage, an elegant living room with hardwood floors, a kitchen with espresso cabinets and a farmhouse sink, and a primary suite with a glass shower.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Brick-front townhome with a two-car garage under a blue sky"),
    image("main", "02-photo-02.jpg", "Rear of the townhomes with a deck and lawn"),
    image("main", "03-photo-03.jpg", "Living room with hardwood floors, a navy rug and leather sofa"),
    image("main", "04-photo-04.jpg", "Kitchen with espresso cabinets, a farmhouse sink and stainless wall ovens"),
    image("main", "05-photo-05.jpg", "Primary bath with a frosted glass shower and a soaking tub"),
    image("main", "06-photo-06.jpg", "Primary bedroom with white bedding and a walk-in closet"),
    image("main", "07-photo-07.jpg", "Aerial view of the brick-front townhome and driveway"),
    image("main", "08-photo-08.jpg", "Aerial view of the townhome row and landscaping"),
  ],
};
