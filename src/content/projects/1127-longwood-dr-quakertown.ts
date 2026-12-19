import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/1127-longwood-dr-quakertown";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/1127-longwood-dr-quakertown/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/1127-longwood-dr-quakertown.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "1127-longwood-dr-quakertown",
  title: "1127 Longwood Dr, Quakertown",
  description:
    "1127 Longwood Dr in Quakertown — listing photography for Clinton Polchan, September 2023.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "September 2023",
      date: "2023-09-11",
      source: { system: "hdphotohub", siteId: 1122350 },
    },
  ],

  address: "1127 Longwood Dr, Quakertown, PA",
  locality: "Quakertown, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Clinton Polchan",
      role: "Listing Agent",
    },
  ],

  intro: [
    "Photographed for Clinton Polchan's listing in September 2023: the outside first, then the main rooms, the kitchen and baths, and the details buyers ask about.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "1127 Longwood Dr, Quakertown — photo 1"),
    image("main", "02-photo-02.jpg", "1127 Longwood Dr, Quakertown — photo 2"),
    image("main", "03-photo-03.jpg", "1127 Longwood Dr, Quakertown — photo 3"),
    image("main", "04-photo-04.jpg", "1127 Longwood Dr, Quakertown — photo 4"),
    image("main", "05-photo-05.jpg", "1127 Longwood Dr, Quakertown — photo 5"),
    image("main", "06-photo-06.jpg", "1127 Longwood Dr, Quakertown — photo 6"),
    image("main", "07-photo-07.jpg", "1127 Longwood Dr, Quakertown — photo 7"),
    image("main", "08-photo-08.jpg", "1127 Longwood Dr, Quakertown — photo 8"),
  ],
};
