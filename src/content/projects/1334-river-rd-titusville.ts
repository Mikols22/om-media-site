import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/1334-river-rd-titusville";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/1334-river-rd-titusville/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/1334-river-rd-titusville.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "1334-river-rd-titusville",
  title: "1334 River Rd, Titusville",
  description:
    "Real estate photography of 1334 River Rd, a colonial with a wraparound porch and Delaware River views in Titusville, NJ, listed by Revi Haviv and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "June 2023",
      date: "2023-06-29",
      source: { system: "hdphotohub", siteId: 1030468 },
    },
  ],

  address: "1334 River Rd, Titusville, NJ",
  locality: "Titusville, NJ",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Revi Haviv",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed this Titusville listing in June 2023.",
    "The photos show a grey home with a deep front porch, aerial views over the Delaware River, exposed brick and beamed rooms, a white kitchen with navy backsplash and a marble bath with gold accents.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Grey colonial with wraparound porch and lawn"),
    image("main", "02-photo-02.jpg", "Aerial view over the Delaware River and town"),
    image("main", "03-photo-03.jpg", "Covered porch with stone floor"),
    image("main", "04-photo-04.jpg", "Living room with exposed brick wall and hardwood floors"),
    image("main", "05-photo-05.jpg", "Fireplace with brick surround and beamed ceiling"),
    image("main", "06-photo-06.jpg", "White kitchen with navy tile backsplash"),
    image("main", "07-photo-07.jpg", "Bathroom with marble walls and gold mirror"),
    image("main", "08-photo-08.jpg", "Detached garage and yard with tall trees"),
  ],
};
