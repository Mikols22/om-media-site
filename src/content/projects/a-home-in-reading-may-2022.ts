import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/a-home-in-reading-may-2022";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/a-home-in-reading-may-2022/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/a-home-in-reading-may-2022.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "a-home-in-reading-may-2022",
  title: "A Corner Laundromat & Rowhome Block — Reading",
  description:
    "Photography and aerial views of a brick corner building with a bright laundromat on a colorful rowhome block in Reading, PA, photographed by OM Media.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "May 2022",
      date: "2022-05-05",
      source: { system: "hdphotohub", siteId: 563678 },
    },
  ],

  locality: "Reading, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],


  intro: [
    "OM Media photographed this Reading corner property in May 2022.",
    "The photos show the laundromat's rows of washers, a service counter and seating area, plus drone views over Reading's painted rowhomes and hillsides.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Red brick corner building with storefront windows"),
    image("main", "02-photo-02.jpg", "Service counter with a mirror and wall shelving"),
    image("main", "03-photo-03.jpg", "Rows of front-loading washers along a tiled laundromat floor"),
    image("main", "04-photo-04.jpg", "Folding counter beneath posted signs in the laundromat"),
    image("main", "05-photo-05.jpg", "Seating area with blue chairs beside washers"),
    image("main", "06-photo-06.jpg", "Aerial view over Reading's rowhome streets toward the hills"),
    image("main", "07-photo-07.jpg", "Aerial view of the corner building among colorful rowhomes"),
    image("main", "08-photo-08.jpg", "Aerial view of the block's brightly painted rooftops and facades"),
  ],
};
