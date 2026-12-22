import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/a-home-in-yardley-may-2025-2";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/a-home-in-yardley-may-2025-2/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/a-home-in-yardley-may-2025-2.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "a-home-in-yardley-may-2025-2",
  title: "A Wooded Colonial with a Covered Porch — Yardley",
  description:
    "Real estate photography of a colonial home behind a white picket fence on a wooded lot in Yardley, PA, with a deep covered porch and lush lawn, photographed by OM Media.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "May 2025",
      date: "2025-05-09",
      source: { system: "hdphotohub", siteId: 2208168 },
    },
  ],

  locality: "Yardley, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],


  intro: [
    "OM Media photographed this Yardley home in May 2025, capturing it from the ground and the air.",
    "The photos highlight a white picket fence, a long covered porch looking into the woods, and a private, tree-lined setting.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Front of a colonial home with a white picket fence and a long driveway"),
    image("main", "02-photo-02.jpg", "Sunlit wooded side yard with a lawn path between tall trees"),
    image("main", "03-photo-03.jpg", "Covered porch with white posts looking out to the trees"),
    image("main", "04-photo-04.jpg", "Rear of the house and lawn backed by a wall of green trees"),
    image("main", "05-photo-05.jpg", "Front elevation of the home with a manicured lawn and picket fence"),
    image("main", "06-photo-06.jpg", "Aerial view of the property tucked into a thick canopy of trees"),
    image("main", "07-photo-07.jpg", "Aerial view of the home and driveway surrounded by woodland"),
    image("main", "08-photo-08.jpg", "Side view of the home with its garage and green lawn"),
  ],
};
