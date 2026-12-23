import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/6111-wismer-rd-pipersville";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/6111-wismer-rd-pipersville/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/6111-wismer-rd-pipersville.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "6111-wismer-rd-pipersville",
  title: "6111 Wismer Rd, Pipersville",
  description:
    "Real estate photography of 6111 Wismer Rd, a farmhouse-style home with a chef's kitchen and in-ground pool on rural acreage in Pipersville, PA, listed by Mary Ellen O'Brien and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "May 2024",
      date: "2024-05-10",
      source: { system: "hdphotohub", siteId: 1470792 },
    },
  ],

  address: "6111 Wismer Rd, Pipersville, PA",
  locality: "Pipersville, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Mary Ellen O'Brien",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 6111 Wismer Rd in May 2024.",
    "The photos show warm hardwood floors and a white staircase, a kitchen with a farmhouse sink and professional range, a bright bath, a finished lower level and an in-ground pool on green countryside acreage.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Living room with hardwood floors, a checkered rug and a view to the stairs"),
    image("main", "02-photo-02.jpg", "Open living area with a white staircase and hardwood floors"),
    image("main", "03-photo-03.jpg", "Kitchen with a farmhouse sink, dark counters and white cabinets"),
    image("main", "04-photo-04.jpg", "Bathroom with white fixtures and a framed sign"),
    image("main", "05-photo-05.jpg", "Aerial view of the property among fields and woods"),
    image("main", "06-photo-06.jpg", "Lower-level room with a wood island and windows"),
    image("main", "07-photo-07.jpg", "Home with a red-leaf tree beside the lawn"),
    image("main", "08-photo-08.jpg", "In-ground pool and lawn behind the home"),
  ],
};
