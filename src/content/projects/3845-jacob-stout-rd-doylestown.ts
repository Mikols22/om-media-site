import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/3845-jacob-stout-rd-doylestown";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/3845-jacob-stout-rd-doylestown/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/3845-jacob-stout-rd-doylestown.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "3845-jacob-stout-rd-doylestown",
  title: "3845 Jacob Stout Rd, Doylestown",
  description:
    "3845 Jacob Stout Rd in Doylestown — listing photography for Robyn O'Hara, November 2022.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "November 2022",
      date: "2022-11-17",
      source: { system: "hdphotohub", siteId: 791445 },
    },
  ],

  address: "3845 Jacob Stout Rd, Doylestown, PA",
  locality: "Doylestown, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Robyn O'Hara",
      role: "Listing Agent",
    },
  ],

  intro: [
    "Photographed for Robyn O'Hara's listing in November 2022: the outside first, then the main rooms, the kitchen and baths, and the details buyers ask about.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "3845 Jacob Stout Rd, Doylestown — photo 1"),
    image("main", "02-photo-02.jpg", "3845 Jacob Stout Rd, Doylestown — photo 2"),
    image("main", "03-photo-03.jpg", "3845 Jacob Stout Rd, Doylestown — photo 3"),
    image("main", "04-photo-04.jpg", "3845 Jacob Stout Rd, Doylestown — photo 4"),
    image("main", "05-photo-05.jpg", "3845 Jacob Stout Rd, Doylestown — photo 5"),
    image("main", "06-photo-06.jpg", "3845 Jacob Stout Rd, Doylestown — photo 6"),
    image("main", "07-photo-07.jpg", "3845 Jacob Stout Rd, Doylestown — photo 7"),
    image("main", "08-photo-08.jpg", "3845 Jacob Stout Rd, Doylestown — photo 8"),
  ],
};
