import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/100-s-state-st-newtown";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/100-s-state-st-newtown/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/100-s-state-st-newtown.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "100-s-state-st-newtown",
  title: "100 S State St, Newtown",
  description:
    "100 S State St in Newtown — listing photography for Madeline Jones, September 2024.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "September 2024",
      date: "2024-09-27",
      source: { system: "hdphotohub", siteId: 1754008 },
    },
  ],

  address: "100 S State St, Newtown, PA",
  locality: "Newtown, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Madeline Jones",
      role: "Listing Agent",
    },
  ],

  intro: [
    "Photographed for Madeline Jones's listing in September 2024: the outside first, then the main rooms, the kitchen and baths, and the details buyers ask about.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "100 S State St, Newtown — photo 1"),
    image("main", "02-photo-02.jpg", "100 S State St, Newtown — photo 2"),
    image("main", "03-photo-03.jpg", "100 S State St, Newtown — photo 3"),
    image("main", "04-photo-04.jpg", "100 S State St, Newtown — photo 4"),
    image("main", "05-photo-05.jpg", "100 S State St, Newtown — photo 5"),
    image("main", "06-photo-06.jpg", "100 S State St, Newtown — photo 6"),
    image("main", "07-photo-07.jpg", "100 S State St, Newtown — photo 7"),
    image("main", "08-photo-08.jpg", "100 S State St, Newtown — photo 8"),
  ],
};
