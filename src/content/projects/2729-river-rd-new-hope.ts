import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/2729-river-rd-new-hope";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/2729-river-rd-new-hope/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/2729-river-rd-new-hope.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "2729-river-rd-new-hope",
  title: "2729 River Rd, New Hope",
  description:
    "Real estate photography of 2729 River Rd, a stone home with a wood-ceilinged great room near the Delaware River in New Hope, PA, listed by Beth Danese and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "November 2022",
      date: "2022-11-03",
      source: { system: "hdphotohub", siteId: 782546 },
    },
  ],

  address: "2729 River Rd, New Hope, PA",
  locality: "New Hope, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Beth Danese",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 2729 River Rd in November 2022.",
    "The photos show stone walls and a stone carriage house, a great room with a vaulted wood ceiling, bright baths and aerial views toward the river.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Great room with a vaulted wood ceiling and kitchen"),
    image("main", "02-photo-02.jpg", "White bathroom with a window"),
    image("main", "03-photo-03.jpg", "Stone home and stone wall among autumn trees"),
    image("main", "04-photo-04.jpg", "Bathroom with a vanity and framed artwork"),
    image("main", "05-photo-05.jpg", "Bathroom with a shower curtain and window"),
    image("main", "06-photo-06.jpg", "Stone carriage house with a gabled roof"),
    image("main", "07-photo-07.jpg", "Aerial view of the stone buildings and lawn"),
    image("main", "08-photo-08.jpg", "Aerial view of the property and the river"),
  ],
};
