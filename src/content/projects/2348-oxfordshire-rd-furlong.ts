import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/2348-oxfordshire-rd-furlong";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/2348-oxfordshire-rd-furlong/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/2348-oxfordshire-rd-furlong.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "2348-oxfordshire-rd-furlong",
  title: "2348 Oxfordshire Rd, Furlong",
  description:
    "Real estate photography of 2348 Oxfordshire Rd, a two-storey home with a formal garden walkway and open grounds in Furlong, PA, listed by Jay Spaziano. Photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "March 2021",
      date: "2021-03-27",
      source: { system: "hdphotohub", siteId: 235596 },
    },
  ],

  address: "2348 Oxfordshire Rd, Furlong, PA",
  locality: "Furlong, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Jay Spaziano",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 2348 Oxfordshire Rd for Jay Spaziano in March 2021.",
    "The photos show a bright two-storey living room, a cosy fireplace family room, a navy nursery and a garden path leading across the lawn.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Two-storey home with a front porch and two-car garage"),
    image("main", "02-photo-02.jpg", "Two-storey living room with tall windows and neutral seating"),
    image("main", "03-photo-03.jpg", "Family room with a fireplace, built-in shelves and beige sofas"),
    image("main", "04-photo-04.jpg", "Primary bedroom with a tufted headboard and ceiling fan"),
    image("main", "05-photo-05.jpg", "Nursery with navy walls, a crib and name lettering on the wall"),
    image("main", "06-photo-06.jpg", "Lower-level family room with a sectional and framed posters"),
    image("main", "07-photo-07.jpg", "Backyard lawn bordered by trees"),
    image("main", "08-photo-08.jpg", "Brick garden path lined with shrubs across the lawn"),
  ],
};
