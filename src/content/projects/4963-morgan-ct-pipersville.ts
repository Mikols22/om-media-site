import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/4963-morgan-ct-pipersville";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/4963-morgan-ct-pipersville/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/4963-morgan-ct-pipersville.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "4963-morgan-ct-pipersville",
  title: "4963 Morgan Ct, Pipersville",
  description:
    "Real estate photography of 4963 Morgan Ct, a colonial with a front porch, in-ground pool and pergola dining in Pipersville, PA, listed by Jeff Lavine and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "June 2023",
      date: "2023-06-19",
      source: { system: "hdphotohub", siteId: 1016673 },
    },
  ],

  address: "4963 Morgan Ct, Pipersville, PA",
  locality: "Pipersville, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Jeff Lavine",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed this Pipersville listing in June 2023.",
    "Highlights include a porch-front colonial with landscaped beds, a formal dining room with china cabinet, a cherry kitchen, a four-poster bedroom and a backyard pool with a covered pavilion.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Colonial with front porch and landscaped beds"),
    image("main", "02-photo-02.jpg", "Dining room with china cabinet and chandelier"),
    image("main", "03-photo-03.jpg", "Kitchen with cherry cabinets and island"),
    image("main", "04-photo-04.jpg", "Bedroom with checked bedding and hutch"),
    image("main", "05-photo-05.jpg", "Staircase with wood railing"),
    image("main", "06-photo-06.jpg", "Bedroom with four-poster bed and blue walls"),
    image("main", "07-photo-07.jpg", "Covered pavilion with dining set beside the pool"),
    image("main", "08-photo-08.jpg", "In-ground pool and backyard"),
  ],
};
