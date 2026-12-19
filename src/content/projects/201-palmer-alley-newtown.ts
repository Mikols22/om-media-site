import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/201-palmer-alley-newtown";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/201-palmer-alley-newtown/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/201-palmer-alley-newtown.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "201-palmer-alley-newtown",
  title: "201 Palmer Alley, Newtown",
  description:
    "201 Palmer Alley in Newtown — listing photography for Dave Marcolla, August 2023.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "August 2023",
      date: "2023-08-29",
      source: { system: "hdphotohub", siteId: 1099841 },
    },
  ],

  address: "201 Palmer Alley, Newtown, PA",
  locality: "Newtown, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Dave Marcolla",
      role: "Listing Agent",
    },
  ],

  intro: [
    "Photographed for Dave Marcolla's listing in August 2023: the outside first, then the main rooms, the kitchen and baths, and the details buyers ask about.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "201 Palmer Alley, Newtown — photo 1"),
    image("main", "02-photo-02.jpg", "201 Palmer Alley, Newtown — photo 2"),
    image("main", "03-photo-03.jpg", "201 Palmer Alley, Newtown — photo 3"),
    image("main", "04-photo-04.jpg", "201 Palmer Alley, Newtown — photo 4"),
    image("main", "05-photo-05.jpg", "201 Palmer Alley, Newtown — photo 5"),
    image("main", "06-photo-06.jpg", "201 Palmer Alley, Newtown — photo 6"),
    image("main", "07-photo-07.jpg", "201 Palmer Alley, Newtown — photo 7"),
    image("main", "08-photo-08.jpg", "201 Palmer Alley, Newtown — photo 8"),
  ],
};
