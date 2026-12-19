import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/305-williams-rd-fort-washington";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/305-williams-rd-fort-washington/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/305-williams-rd-fort-washington.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "305-williams-rd-fort-washington",
  title: "305 Williams Rd, Fort Washington",
  description:
    "305 Williams Rd in Fort Washington — listing photography for Wendie Steffens, September 2021.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "September 2021",
      date: "2021-09-16",
      source: { system: "hdphotohub", siteId: 372646 },
    },
  ],

  address: "305 Williams Rd, Fort Washington, PA",
  locality: "Fort Washington, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Wendie Steffens",
      role: "Listing Agent",
    },
  ],

  intro: [
    "Photographed for Wendie Steffens's listing in September 2021: the outside first, then the main rooms, the kitchen and baths, and the details buyers ask about.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "305 Williams Rd, Fort Washington — photo 1"),
    image("main", "02-photo-02.jpg", "305 Williams Rd, Fort Washington — photo 2"),
    image("main", "03-photo-03.jpg", "305 Williams Rd, Fort Washington — photo 3"),
    image("main", "04-photo-04.jpg", "305 Williams Rd, Fort Washington — photo 4"),
    image("main", "05-photo-05.jpg", "305 Williams Rd, Fort Washington — photo 5"),
    image("main", "06-photo-06.jpg", "305 Williams Rd, Fort Washington — photo 6"),
    image("main", "07-photo-07.jpg", "305 Williams Rd, Fort Washington — photo 7"),
    image("main", "08-photo-08.jpg", "305 Williams Rd, Fort Washington — photo 8"),
  ],
};
