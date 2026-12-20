import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/205-strykers-rd-phillipsburg";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/205-strykers-rd-phillipsburg/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/205-strykers-rd-phillipsburg.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "205-strykers-rd-phillipsburg",
  title: "205 Strykers Rd, Phillipsburg",
  description:
    "Multifamily photography of a Larken Associates apartment and townhome community at 205 Strykers Rd, Phillipsburg, NJ — aerials, buildings and the playground.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "November 2022",
      date: "2022-11-03",
      source: { system: "hdphotohub", siteId: 773302 },
    },
  ],

  address: "205 Strykers Rd, Phillipsburg, NJ",
  locality: "Phillipsburg, NJ",

  industries: ["real-estate", "communities-multi-family"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Larken Associates",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed this Phillipsburg community for Larken Associates in November 2022.",
    "Drone views of the apartment and townhome buildings among the hills of Warren County, the playground and the grounds.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Aerial view of the community in autumn"),
    image("main", "02-photo-02.jpg", "Apartment building with parking"),
    image("main", "03-photo-03.jpg", "Playground among the apartment buildings"),
    image("main", "04-photo-04.jpg", "Four-storey apartment building"),
    image("main", "05-photo-05.jpg", "Townhomes with garages"),
    image("main", "06-photo-06.jpg", "Aerial view of the buildings and clubhouse"),
    image("main", "07-photo-07.jpg", "Clubhouse across the parking area"),
    image("main", "08-photo-08.jpg", "Clubhouse building and trees"),
  ],
};
