import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/1858-brooke-dr-new-hope";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/1858-brooke-dr-new-hope/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/1858-brooke-dr-new-hope.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "1858-brooke-dr-new-hope",
  title: "1858 Brooke Dr, New Hope",
  description:
    "1858 Brooke Dr in New Hope — listing photography for Dana Lansing, September 2022.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "September 2022",
      date: "2022-09-27",
      source: { system: "hdphotohub", siteId: 747359 },
    },
  ],

  address: "1858 Brooke Dr, New Hope, PA",
  locality: "New Hope, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Dana Lansing",
      role: "Listing Agent",
    },
  ],

  intro: [
    "Photographed for Dana Lansing's listing in September 2022: the outside first, then the main rooms, the kitchen and baths, and the details buyers ask about.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "1858 Brooke Dr, New Hope — photo 1"),
    image("main", "02-photo-02.jpg", "1858 Brooke Dr, New Hope — photo 2"),
    image("main", "03-photo-03.jpg", "1858 Brooke Dr, New Hope — photo 3"),
    image("main", "04-photo-04.jpg", "1858 Brooke Dr, New Hope — photo 4"),
    image("main", "05-photo-05.jpg", "1858 Brooke Dr, New Hope — photo 5"),
    image("main", "06-photo-06.jpg", "1858 Brooke Dr, New Hope — photo 6"),
    image("main", "07-photo-07.jpg", "1858 Brooke Dr, New Hope — photo 7"),
    image("main", "08-photo-08.jpg", "1858 Brooke Dr, New Hope — photo 8"),
  ],
};
