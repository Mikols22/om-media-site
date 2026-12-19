import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/15-henley-dr-glen-mills";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/15-henley-dr-glen-mills/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/15-henley-dr-glen-mills.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "15-henley-dr-glen-mills",
  title: "15 Henley Dr, Glen Mills",
  description:
    "15 Henley Dr in Glen Mills — listing photography for Jason Kravitz, June 2022.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "June 2022",
      date: "2022-06-22",
      source: { system: "hdphotohub", siteId: 628409 },
    },
  ],

  address: "15 Henley Dr, Glen Mills, PA",
  locality: "Glen Mills, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Jason Kravitz",
      role: "Listing Agent",
    },
  ],

  intro: [
    "Photographed for Jason Kravitz's listing in June 2022: the outside first, then the main rooms, the kitchen and baths, and the details buyers ask about.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "15 Henley Dr, Glen Mills — photo 1"),
    image("main", "02-photo-02.jpg", "15 Henley Dr, Glen Mills — photo 2"),
    image("main", "03-photo-03.jpg", "15 Henley Dr, Glen Mills — photo 3"),
    image("main", "04-photo-04.jpg", "15 Henley Dr, Glen Mills — photo 4"),
    image("main", "05-photo-05.jpg", "15 Henley Dr, Glen Mills — photo 5"),
    image("main", "06-photo-06.jpg", "15 Henley Dr, Glen Mills — photo 6"),
    image("main", "07-photo-07.jpg", "15 Henley Dr, Glen Mills — photo 7"),
    image("main", "08-photo-08.jpg", "15 Henley Dr, Glen Mills — photo 8"),
  ],
};
