import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/3307-windy-bush-rd-new-hope";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/3307-windy-bush-rd-new-hope/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/3307-windy-bush-rd-new-hope.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "3307-windy-bush-rd-new-hope",
  title: "3307 Windy Bush Rd, New Hope",
  description:
    "Real estate photography of 3307 Windy Bush Rd, a classic farmhouse with a pool in New Hope, PA, listed by Revi Haviv.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "October 2025",
      date: "2025-10-02",
      source: { system: "hdphotohub", siteId: 2575714 },
    },
  ],

  address: "3307 Windy Bush Rd, New Hope, PA",
  locality: "New Hope, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Revi Haviv",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed this New Hope property in October 2025.",
    "A white farmhouse on green lawns, a fenced pool, a stone patio and a modern barn studio sit on a private wooded lot.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Aerial view of the house among trees"),
    image("main", "02-photo-02.jpg", "Fenced pool and lawn from above"),
    image("main", "03-photo-03.jpg", "Living room with a fireplace"),
    image("main", "04-photo-04.jpg", "Bedroom with a sunny window"),
    image("main", "05-photo-05.jpg", "Marble shower"),
    image("main", "06-photo-06.jpg", "White farmhouse across the lawn"),
    image("main", "07-photo-07.jpg", "Stone patio and pool garden"),
    image("main", "08-photo-08.jpg", "Barn studio with a grey roof"),
  ],
};
