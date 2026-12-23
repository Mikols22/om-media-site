import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/1012-s-randolph-st-philadelphia";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/1012-s-randolph-st-philadelphia/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/1012-s-randolph-st-philadelphia.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "1012-s-randolph-st-philadelphia",
  title: "1012 S Randolph St, Philadelphia",
  description:
    "Real estate photography of 1012 S Randolph St, a modern brick townhome with a sleek kitchen in Philadelphia, PA, listed by Melanie Stecura and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "December 2023",
      date: "2023-12-06",
      source: { system: "hdphotohub", siteId: 1231755 },
    },
  ],

  address: "1012 S Randolph St, Philadelphia, PA",
  locality: "Philadelphia, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Melanie Stecura",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 1012 S Randolph St in December 2023.",
    "The photos show a brick-and-panel facade, an open living space with wood floors, a dark-cabinet kitchen with white counters, a floating staircase with metal railings and a private walkway behind the home.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Modern brick townhome with a black front door"),
    image("main", "02-photo-02.jpg", "Open living space with wood floors and a dark kitchen"),
    image("main", "03-photo-03.jpg", "Bathroom with a white tub and wide mirror"),
    image("main", "04-photo-04.jpg", "Staircase with wood treads and metal railings"),
    image("main", "05-photo-05.jpg", "Bright room with a window"),
    image("main", "06-photo-06.jpg", "Kitchen with dark cabinets and white counters"),
    image("main", "07-photo-07.jpg", "Private walkway beside the brick home"),
    image("main", "08-photo-08.jpg", "Alley walkway between modern townhomes"),
  ],
};
