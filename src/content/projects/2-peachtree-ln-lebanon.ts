import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/2-peachtree-ln-lebanon";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/2-peachtree-ln-lebanon/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/2-peachtree-ln-lebanon.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "2-peachtree-ln-lebanon",
  title: "2 Peachtree Ln, Lebanon",
  description:
    "Real estate photography of 2 Peachtree Ln, a white colonial with a covered porch, a sunny breakfast room, a jetted tub and an in-ground pool in Lebanon, NJ, listed by Stefan Dahlmark. Photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "March 2022",
      date: "2022-03-25",
      source: { system: "hdphotohub", siteId: 492072 },
    },
  ],

  address: "2 Peachtree Ln, Lebanon, NJ",
  locality: "Lebanon, NJ",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Stefan Dahlmark",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 2 Peachtree Ln in March 2022.",
    "Highlights include a breakfast room with a crystal chandelier, a living room with a white fireplace, a bath with a black-and-white checkered floor and a pool visible from the upstairs windows.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "White colonial with a covered porch set on a broad lawn"),
    image("main", "02-photo-02.jpg", "Breakfast room with a crystal chandelier and windows to the yard"),
    image("main", "03-photo-03.jpg", "Living room with a white fireplace and decorative plates"),
    image("main", "04-photo-04.jpg", "Laundry room with front-loading machines and cabinets"),
    image("main", "05-photo-05.jpg", "Bathroom with a jetted tub and black-and-white checkered floor"),
    image("main", "06-photo-06.jpg", "View from an upstairs window down to the in-ground pool"),
    image("main", "07-photo-07.jpg", "Lower-level kitchenette with white cabinets and blue tile"),
    image("main", "08-photo-08.jpg", "Bedroom with an arched window and patterned bedding"),
  ],
};
