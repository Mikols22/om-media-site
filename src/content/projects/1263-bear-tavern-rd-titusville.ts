import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/1263-bear-tavern-rd-titusville";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/1263-bear-tavern-rd-titusville/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/1263-bear-tavern-rd-titusville.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "1263-bear-tavern-rd-titusville",
  title: "1263 Bear Tavern Rd, Titusville",
  description:
    "Real estate photography of 1263 Bear Tavern Rd, a brick colonial with a brick fireplace and a wooded backyard in Titusville, NJ, listed by Stefan Dahlmark and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "January 2023",
      date: "2023-01-12",
      source: { system: "hdphotohub", siteId: 828102 },
    },
  ],

  address: "1263 Bear Tavern Rd, Titusville, NJ",
  locality: "Titusville, NJ",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Stefan Dahlmark",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 1263 Bear Tavern Rd in January 2023.",
    "The photos show a brick colonial on a corner lawn, a family room with a brick fireplace, a white kitchen with a mosaic backsplash and windows looking onto the trees.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Brick colonial home on a broad lawn"),
    image("main", "02-photo-02.jpg", "Family room with a brick fireplace and a grey sofa"),
    image("main", "03-photo-03.jpg", "Dining room with a white table and chandelier"),
    image("main", "04-photo-04.jpg", "Kitchen with a mosaic tile backsplash, cooktop and stainless hood"),
    image("main", "05-photo-05.jpg", "Bathroom with a dark vanity and framed mirror"),
    image("main", "06-photo-06.jpg", "Windows looking out to the backyard lawn and trees"),
    image("main", "07-photo-07.jpg", "Bedroom with wood built-ins and grey carpet"),
    image("main", "08-photo-08.jpg", "Backyard patio beneath tall trees"),
  ],
};
