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
    "Real estate photography of 548 Longfellow Ln, a brick colonial on a landscaped lot in Harleysville, PA, listed by Cary Simons and photographed by OM Media.",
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
    "OM Media photographed 548 Longfellow Ln in March 2023.",
    "The listing shows a brick-front colonial, a sunlit breakfast room with a chandelier, a spacious primary bedroom, a curved wood staircase and aerial views of the neighbourhood.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Aerial view of the brick colonial and landscaping in Harleysville"),
    image("main", "02-photo-02.jpg", "Brick-front colonial with a lawn at sunset"),
    image("main", "03-photo-03.jpg", "Breakfast room with a chandelier and bay windows"),
    image("main", "04-photo-04.jpg", "Dining and family area with a wood table"),
    image("main", "05-photo-05.jpg", "Primary bedroom with a dresser and sitting area"),
    image("main", "06-photo-06.jpg", "Bathroom with green walls and a shower curtain"),
    image("main", "07-photo-07.jpg", "Curved wood staircase with white balusters"),
    image("main", "08-photo-08.jpg", "Aerial view over the neighbourhood"),
  ],
};
