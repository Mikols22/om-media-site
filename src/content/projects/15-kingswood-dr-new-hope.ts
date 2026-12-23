import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/15-kingswood-dr-new-hope";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/15-kingswood-dr-new-hope/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/15-kingswood-dr-new-hope.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "15-kingswood-dr-new-hope",
  title: "15 Kingswood Dr, New Hope",
  description:
    "Real estate photography of 15 Kingswood Dr, a brick colonial with a grand entry and wooded backyard in New Hope, PA, listed by Louise Williamson and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "February 2024",
      date: "2024-02-26",
      source: { system: "hdphotohub", siteId: 1309975 },
    },
  ],

  address: "15 Kingswood Dr, New Hope, PA",
  locality: "New Hope, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Louise Williamson",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 15 Kingswood Dr in February 2024.",
    "The photos show a brick home with an arched entry, a living room with a fireplace and staircase, a family room with built-ins, a sitting area with a blue accent wall, a bath with a soaking tub and a wooded lot.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Arched front entry with columns and double doors"),
    image("main", "02-photo-02.jpg", "Living room with a fireplace and staircase"),
    image("main", "03-photo-03.jpg", "Family room with built-ins and a red leather chair"),
    image("main", "04-photo-04.jpg", "Sitting area with a blue accent wall"),
    image("main", "05-photo-05.jpg", "Upstairs landing with wood railings"),
    image("main", "06-photo-06.jpg", "Bathroom with a navy double vanity and soaking tub"),
    image("main", "07-photo-07.jpg", "Brick home with a deck and landscaping"),
    image("main", "08-photo-08.jpg", "Wooded backyard"),
  ],
};
