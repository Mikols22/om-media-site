import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/6859-phillips-mill-rd-new-hope";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/6859-phillips-mill-rd-new-hope/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/6859-phillips-mill-rd-new-hope.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "6859-phillips-mill-rd-new-hope",
  title: "6859 Phillips Mill Rd, New Hope",
  description:
    "Real estate photography of 6859 Phillips Mill Rd, a farmhouse with historic barns on rolling open land in New Hope, PA, listed by Jay Spaziano and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "June 2025",
      date: "2025-06-19",
      source: { system: "hdphotohub", siteId: 2321088 },
    },
  ],

  address: "6859 Phillips Mill Rd, New Hope, PA",
  locality: "New Hope, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Jay Spaziano",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 6859 Phillips Mill Rd in New Hope in June 2025.",
    "The photos show sweeping aerial views of green fields, a long lane lined with old trees, a deep covered porch, a white farmhouse and weathered stone-and-timber barns.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Aerial view of rolling green fields with a path cutting through the meadow"),
    image("main", "02-photo-02.jpg", "Wide aerial view of open countryside and tree lines"),
    image("main", "03-photo-03.jpg", "Gravel lane beneath a large sycamore with a barn in the distance"),
    image("main", "04-photo-04.jpg", "Covered porch with columns overlooking the trees and fields"),
    image("main", "05-photo-05.jpg", "Weathered timber barn with stone foundation in an open field"),
    image("main", "06-photo-06.jpg", "White farmhouse framed by bare-branched trees and lawn"),
    image("main", "07-photo-07.jpg", "Historic barn and outbuildings across a grassy field"),
    image("main", "08-photo-08.jpg", "Gravel farm lane running through golden meadow grasses"),
  ],
};
