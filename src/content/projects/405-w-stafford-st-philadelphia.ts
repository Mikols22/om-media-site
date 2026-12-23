import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/405-w-stafford-st-philadelphia";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/405-w-stafford-st-philadelphia/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/405-w-stafford-st-philadelphia.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "405-w-stafford-st-philadelphia",
  title: "405 W Stafford St, Philadelphia",
  description:
    "Real estate photography of 405 W Stafford St, a home with colorful rooms and an enclosed front porch in Philadelphia, PA, listed by Juliana Martell and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "December 2023",
      date: "2023-12-04",
      source: { system: "hdphotohub", siteId: 1229140 },
    },
  ],

  address: "405 W Stafford St, Philadelphia, PA",
  locality: "Philadelphia, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Juliana Martell",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 405 W Stafford St in December 2023.",
    "The photos show a living room with a bright yellow accent wall, a kitchen with wood cabinets, a teal-walled bedroom, a white staircase and an enclosed front porch on a leafy autumn street.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Living room with a yellow accent wall"),
    image("main", "02-photo-02.jpg", "Kitchen with wood cabinets"),
    image("main", "03-photo-03.jpg", "Bedroom with teal walls"),
    image("main", "04-photo-04.jpg", "White staircase with wood railing"),
    image("main", "05-photo-05.jpg", "Bedroom with purple curtains"),
    image("main", "06-photo-06.jpg", "Enclosed front porch with a red door"),
    image("main", "07-photo-07.jpg", "Historic homes along the street"),
    image("main", "08-photo-08.jpg", "Home on a tree-lined street in autumn"),
  ],
};
