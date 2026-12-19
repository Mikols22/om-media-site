import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/5-hillyer-ln-newtown";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/5-hillyer-ln-newtown/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/5-hillyer-ln-newtown.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "5-hillyer-ln-newtown",
  title: "5 Hillyer Ln, Newtown",
  description:
    "5 Hillyer Ln in Newtown — listing photography for Louise Williamson, September 2023.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "September 2023",
      date: "2023-09-02",
      source: { system: "hdphotohub", siteId: 1100997 },
    },
  ],

  address: "5 Hillyer Ln, Newtown, PA",
  locality: "Newtown, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Louise Williamson",
      role: "Listing Agent",
    },
  ],

  intro: [
    "Photographed for Louise Williamson's listing in September 2023: the outside first, then the main rooms, the kitchen and baths, and the details buyers ask about.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "5 Hillyer Ln, Newtown — photo 1"),
    image("main", "02-photo-02.jpg", "5 Hillyer Ln, Newtown — photo 2"),
    image("main", "03-photo-03.jpg", "5 Hillyer Ln, Newtown — photo 3"),
    image("main", "04-photo-04.jpg", "5 Hillyer Ln, Newtown — photo 4"),
    image("main", "05-photo-05.jpg", "5 Hillyer Ln, Newtown — photo 5"),
    image("main", "06-photo-06.jpg", "5 Hillyer Ln, Newtown — photo 6"),
    image("main", "07-photo-07.jpg", "5 Hillyer Ln, Newtown — photo 7"),
    image("main", "08-photo-08.jpg", "5 Hillyer Ln, Newtown — photo 8"),
  ],
};
