import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/new-house-wayne-colonial";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/new-house-wayne-colonial/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/new-house-wayne-colonial.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "new-house-wayne-colonial",
  title: "A New House — Wayne",
  description:
    "Construction photography of a new house in Wayne, PA, built by Colonial Construction, from the open timber frame to the finished home at dusk, photographed by OM Media.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "January 2023",
      date: "2023-01-27",
      source: { system: "hdphotohub", siteId: 846146 },
    },
  ],

  locality: "Wayne, PA",

  industries: ["commercial"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Colonial Construction",
      role: "Builder",
    },
  ],

  intro: [
    "OM Media photographed this Colonial Construction house in January 2023.",
    "The photos follow the build from the timber frame and roof trusses to the finished home with its front porch, glowing at dusk.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Finished new house with a front porch and landscaping"),
    image("main", "02-photo-02.jpg", "Front of the new house with a gabled roofline"),
    image("main", "03-photo-03.jpg", "New house lit up at dusk"),
    image("main", "04-photo-04.jpg", "House under construction with sheathing and a front porch frame"),
    image("main", "05-photo-05.jpg", "Construction site with the house taking shape"),
    image("main", "06-photo-06.jpg", "Interior timber framing with a staircase"),
    image("main", "07-photo-07.jpg", "Framed staircase inside the new house"),
    image("main", "08-photo-08.jpg", "Roof trusses seen from below"),
  ],
};
