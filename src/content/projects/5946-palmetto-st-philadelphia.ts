import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/5946-palmetto-st-philadelphia";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/5946-palmetto-st-philadelphia/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/5946-palmetto-st-philadelphia.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "5946-palmetto-st-philadelphia",
  title: "5946 Palmetto St, Philadelphia",
  description:
    "Real estate photography of 5946 Palmetto St, a refreshed brick rowhome in Philadelphia, PA, listed by Juliana Martell and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "April 2023",
      date: "2023-04-06",
      source: { system: "hdphotohub", siteId: 917200 },
    },
  ],

  address: "5946 Palmetto St, Philadelphia, PA",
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
    "OM Media photographed 5946 Palmetto St in April 2023.",
    "The listing shows a brick rowhome with a front porch, freshly painted rooms with new carpet, a white kitchen and a clean modern bathroom.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Brick rowhomes with front porches on Palmetto Street in Philadelphia"),
    image("main", "02-photo-02.jpg", "Living room with grey walls, new carpet and a staircase"),
    image("main", "03-photo-03.jpg", "Bright room with blue-grey walls and carpet"),
    image("main", "04-photo-04.jpg", "White kitchen with a window and dark appliances"),
    image("main", "05-photo-05.jpg", "Bedroom with beige walls and carpet"),
    image("main", "06-photo-06.jpg", "Bathroom with a white vanity and tiled shower"),
    image("main", "07-photo-07.jpg", "Lower level with stairs and a laundry area"),
    image("main", "08-photo-08.jpg", "Rear driveway behind the row of brick homes"),
  ],
};
