import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/6548-cuttalossa-rd-new-hope";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/6548-cuttalossa-rd-new-hope/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/6548-cuttalossa-rd-new-hope.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "6548-cuttalossa-rd-new-hope",
  title: "6548 Cuttalossa Rd, New Hope",
  description:
    "Real estate photography of 6548 Cuttalossa Rd, a wooded hillside home with a timber-beamed living space in New Hope, PA, listed by Louise Williamson and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "April 2024",
      date: "2024-04-29",
      source: { system: "hdphotohub", siteId: 1439041 },
    },
  ],

  address: "6548 Cuttalossa Rd, New Hope, PA",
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
    "OM Media photographed 6548 Cuttalossa Rd in April 2024.",
    "The photos show a home tucked into lush woods, a kitchen with wood cabinets and a center island, a dramatic room with exposed timber beams and quiet wooded paths and lawns.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Hillside home surrounded by trees"),
    image("main", "02-photo-02.jpg", "Green lawn and gardens around the property"),
    image("main", "03-photo-03.jpg", "Kitchen with dark wood cabinets and white appliances"),
    image("main", "04-photo-04.jpg", "Kitchen with wood cabinets and a white island"),
    image("main", "05-photo-05.jpg", "Wooded garden with lush greenery"),
    image("main", "06-photo-06.jpg", "Living space with exposed timber beams and wide windows"),
    image("main", "07-photo-07.jpg", "Path through tall green trees"),
    image("main", "08-photo-08.jpg", "Open lawn at the edge of the woods"),
  ],
};
