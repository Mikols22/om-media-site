import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/1516-pine-st-philadelphia";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/1516-pine-st-philadelphia/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/1516-pine-st-philadelphia.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "1516-pine-st-philadelphia",
  title: "1516 Pine St, Philadelphia",
  description:
    "Real estate photography of 1516 Pine St, a residence in a classic brick rowhouse block with bold red-accented modern interiors in Philadelphia, PA, listed by Kristen Foote. Photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "February 2022",
      date: "2022-02-21",
      source: { system: "hdphotohub", siteId: 482507 },
    },
    {
      id: "s480385",
      label: "February 2022",
      date: "2022-02-15",
      source: { system: "hdphotohub", siteId: 480385 },
    },
  ],

  address: "1516 Pine St, Philadelphia, PA",
  locality: "Philadelphia, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Kristen Foote",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 1516 Pine St in February 2022.",
    "The photos pair crisp modern interiors with red accents, a skylit stair and a sleek bath with the stately brick facades and stoops of the Pine Street block.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Pop-art portrait painting beside a doorway"),
    image("main", "02-photo-02.jpg", "Skylit space with a white railing and red accent ceiling"),
    image("main", "03-photo-03.jpg", "Open living area with red accents and a patterned rug"),
    image("main", "04-photo-04.jpg", "Modern bathroom with a floating vanity and dark door"),
    image("main", "05-photo-05.jpg", "Dining nook with a brick wall and chairs"),
    image("main", "06-photo-06.jpg", "Tall window looking out to neighboring buildings"),
    image("main", "07-photo-07.jpg", "Glass shower with white tile"),
    image("main", "08-photo-08.jpg", "Long block of brick rowhouses on Pine Street under a blue sky"),
    image("s480385", "01-photo-01.jpg", "Brick rowhouse facades with trees and parked cars"),
    image("s480385", "02-photo-02.jpg", "Corner view of the brick rowhouse block"),
    image("s480385", "03-photo-03.jpg", "Street view of the rowhouses and sidewalk"),
    image("s480385", "04-photo-04.jpg", "Rowhouse facade with arched windows and front stoop"),
    image("s480385", "05-photo-05.jpg", "Angled view down the line of brick facades"),
    image("s480385", "06-photo-06.jpg", "Front entrance with stone steps and iron railings"),
    image("s480385", "07-photo-07.jpg", "Wide view of the Pine Street rowhouse block"),
    image("s480385", "08-photo-08.jpg", "Brick rowhouses lining the street with bare trees"),
  ],
};
