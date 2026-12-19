import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/62-midwood-terrace-madison";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/62-midwood-terrace-madison/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/62-midwood-terrace-madison.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "62-midwood-terrace-madison",
  title: "62 Midwood Terrace, Madison",
  description:
    "62 Midwood Terrace in Madison — listing photography for Kathleen Boyd, October 2021.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "October 2021",
      date: "2021-10-28",
      source: { system: "hdphotohub", siteId: 408040 },
    },
  ],

  address: "62 Midwood Terrace, Madison, NJ",
  locality: "Madison, NJ",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Kathleen Boyd",
      role: "Listing Agent",
    },
  ],

  intro: [
    "Photographed for Kathleen Boyd's listing in October 2021: the outside first, then the main rooms, the kitchen and baths, and the details buyers ask about.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "62 Midwood Terrace, Madison — photo 1"),
    image("main", "02-photo-02.jpg", "62 Midwood Terrace, Madison — photo 2"),
    image("main", "03-photo-03.jpg", "62 Midwood Terrace, Madison — photo 3"),
    image("main", "04-photo-04.jpg", "62 Midwood Terrace, Madison — photo 4"),
    image("main", "05-photo-05.jpg", "62 Midwood Terrace, Madison — photo 5"),
    image("main", "06-photo-06.jpg", "62 Midwood Terrace, Madison — photo 6"),
    image("main", "07-photo-07.jpg", "62 Midwood Terrace, Madison — photo 7"),
    image("main", "08-photo-08.jpg", "62 Midwood Terrace, Madison — photo 8"),
  ],
};
