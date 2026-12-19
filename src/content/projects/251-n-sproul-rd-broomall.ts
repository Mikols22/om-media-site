import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/251-n-sproul-rd-broomall";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/251-n-sproul-rd-broomall/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/251-n-sproul-rd-broomall.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "251-n-sproul-rd-broomall",
  title: "251 N Sproul Rd, Broomall",
  description:
    "251 N Sproul Rd in Broomall — listing photography for Mark Hildebrand, October 2021.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "October 2021",
      date: "2021-10-19",
      source: { system: "hdphotohub", siteId: 400260 },
    },
  ],

  address: "251 N Sproul Rd, Broomall, PA",
  locality: "Broomall, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Mark Hildebrand",
      role: "Listing Agent",
    },
  ],

  intro: [
    "Photographed for Mark Hildebrand's listing in October 2021: the outside first, then the main rooms, the kitchen and baths, and the details buyers ask about.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "251 N Sproul Rd, Broomall — photo 1"),
    image("main", "02-photo-02.jpg", "251 N Sproul Rd, Broomall — photo 2"),
    image("main", "03-photo-03.jpg", "251 N Sproul Rd, Broomall — photo 3"),
    image("main", "04-photo-04.jpg", "251 N Sproul Rd, Broomall — photo 4"),
    image("main", "05-photo-05.jpg", "251 N Sproul Rd, Broomall — photo 5"),
    image("main", "06-photo-06.jpg", "251 N Sproul Rd, Broomall — photo 6"),
    image("main", "07-photo-07.jpg", "251 N Sproul Rd, Broomall — photo 7"),
    image("main", "08-photo-08.jpg", "251 N Sproul Rd, Broomall — photo 8"),
  ],
};
