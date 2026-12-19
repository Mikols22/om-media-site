import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/548-longfellow-ln-harleysville";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/548-longfellow-ln-harleysville/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/548-longfellow-ln-harleysville.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "548-longfellow-ln-harleysville",
  title: "548 Longfellow Ln, Harleysville",
  description:
    "548 Longfellow Ln in Harleysville — listing photography for Cary Simons, March 2023.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "March 2023",
      date: "2023-03-06",
      source: { system: "hdphotohub", siteId: 885481 },
    },
  ],

  address: "548 Longfellow Ln, Harleysville, PA",
  locality: "Harleysville, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Cary Simons",
      role: "Listing Agent",
    },
  ],

  intro: [
    "Photographed for Cary Simons's listing in March 2023: the outside first, then the main rooms, the kitchen and baths, and the details buyers ask about.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "548 Longfellow Ln, Harleysville — photo 1"),
    image("main", "02-photo-02.jpg", "548 Longfellow Ln, Harleysville — photo 2"),
    image("main", "03-photo-03.jpg", "548 Longfellow Ln, Harleysville — photo 3"),
    image("main", "04-photo-04.jpg", "548 Longfellow Ln, Harleysville — photo 4"),
    image("main", "05-photo-05.jpg", "548 Longfellow Ln, Harleysville — photo 5"),
    image("main", "06-photo-06.jpg", "548 Longfellow Ln, Harleysville — photo 6"),
    image("main", "07-photo-07.jpg", "548 Longfellow Ln, Harleysville — photo 7"),
    image("main", "08-photo-08.jpg", "548 Longfellow Ln, Harleysville — photo 8"),
  ],
};
