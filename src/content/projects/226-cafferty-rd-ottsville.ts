import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/226-cafferty-rd-ottsville";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/226-cafferty-rd-ottsville/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/226-cafferty-rd-ottsville.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "226-cafferty-rd-ottsville",
  title: "226 Cafferty Rd, Ottsville",
  description:
    "Real estate photography of 226 Cafferty Rd, a rancher with a pond and wooded acreage in Ottsville, PA, listed by Jay Spaziano.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "August 2025",
      date: "2025-08-11",
      source: { system: "hdphotohub", siteId: 2451433 },
    },
  ],

  address: "226 Cafferty Rd, Ottsville, PA",
  locality: "Ottsville, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Jay Spaziano",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed this Ottsville property in August 2025.",
    "A sprawling ranch home on a private, wooded lot with a pond, gardens and a twilight-lit exterior.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Ranch home at twilight"),
    image("main", "02-photo-02.jpg", "Aerial view of the pond and woods"),
    image("main", "03-photo-03.jpg", "Bedroom with garden views"),
    image("main", "04-photo-04.jpg", "Rear of the home among trees"),
    image("main", "05-photo-05.jpg", "Ranch home and front lawn"),
    image("main", "06-photo-06.jpg", "Bath with wood cabinets"),
    image("main", "07-photo-07.jpg", "Bath with patterned tile"),
    image("main", "08-photo-08.jpg", "Bath with a window"),
  ],
};
