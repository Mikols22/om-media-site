import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/3450-glengariff-ln-riegelsville";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/3450-glengariff-ln-riegelsville/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/3450-glengariff-ln-riegelsville.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "3450-glengariff-ln-riegelsville",
  title: "3450 Glengariff Ln, Riegelsville",
  description:
    "Real estate photography of 3450 Glengariff Ln, a stone cottage with an outdoor fireplace, beamed living room and wooded setting in Riegelsville, PA, listed by Petrina Unger.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "April 2021",
      date: "2021-04-05",
      source: { system: "hdphotohub", siteId: 221795 },
    },
  ],

  address: "3450 Glengariff Ln, Riegelsville, PA",
  locality: "Riegelsville, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Petrina Unger",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 3450 Glengariff Ln in Riegelsville in April 2021.",
    "A storybook stone cottage, a flagstone patio with an outdoor stone fireplace, a white-beamed living room with a fireplace and skylights stand out.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Wooded grounds with a stone outbuilding"),
    image("main", "02-photo-02.jpg", "Stone cottage with a covered entry"),
    image("main", "03-photo-03.jpg", "Garden path beside the cottage and trellis"),
    image("main", "04-photo-04.jpg", "Living room with white beams and a fireplace"),
    image("main", "05-photo-05.jpg", "Bathroom with a skylight and tub"),
    image("main", "06-photo-06.jpg", "Open living space with a chandelier and stairs"),
    image("main", "07-photo-07.jpg", "Flagstone patio with an outdoor stone fireplace"),
    image("main", "08-photo-08.jpg", "Sunlit trellis beside the cottage"),
  ],
};
