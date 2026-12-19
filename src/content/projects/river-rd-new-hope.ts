import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/river-rd-new-hope";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/river-rd-new-hope/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/river-rd-new-hope.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "river-rd-new-hope",
  title: "River Rd, New Hope",
  description:
    "River Rd in New Hope — listing photography for Louise Williamson, July 2021.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "July 2021",
      date: "2021-07-10",
      source: { system: "hdphotohub", siteId: 308212 },
    },
  ],

  address: "River Rd, New Hope, Penn",
  locality: "New Hope, Penn",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Louise Williamson",
      role: "Listing Agent",
    },
  ],

  intro: [
    "Photographed for Louise Williamson's listing in July 2021: the outside first, then the main rooms, the kitchen and baths, and the details buyers ask about.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "River Rd, New Hope — photo 1"),
    image("main", "02-photo-02.jpg", "River Rd, New Hope — photo 2"),
    image("main", "03-photo-03.jpg", "River Rd, New Hope — photo 3"),
    image("main", "04-photo-04.jpg", "River Rd, New Hope — photo 4"),
    image("main", "05-photo-05.jpg", "River Rd, New Hope — photo 5"),
    image("main", "06-photo-06.jpg", "River Rd, New Hope — photo 6"),
    image("main", "07-photo-07.jpg", "River Rd, New Hope — photo 7"),
    image("main", "08-photo-08.jpg", "River Rd, New Hope — photo 8"),
  ],
};
