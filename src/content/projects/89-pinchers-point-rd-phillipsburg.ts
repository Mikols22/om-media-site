import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/89-pinchers-point-rd-phillipsburg";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/89-pinchers-point-rd-phillipsburg/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/89-pinchers-point-rd-phillipsburg.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "89-pinchers-point-rd-phillipsburg",
  title: "89 Pinchers Point Rd, Phillipsburg",
  description:
    "89 Pinchers Point Rd in Phillipsburg — listing photography for Dave Marcolla, May 2022.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "May 2022",
      date: "2022-05-22",
      source: { system: "hdphotohub", siteId: 589610 },
    },
  ],

  address: "89 Pinchers Point Rd, Phillipsburg, NJ",
  locality: "Phillipsburg, NJ",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Dave Marcolla",
      role: "Listing Agent",
    },
  ],

  intro: [
    "Photographed for Dave Marcolla's listing in May 2022: the outside first, then the main rooms, the kitchen and baths, and the details buyers ask about.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "89 Pinchers Point Rd, Phillipsburg — photo 1"),
    image("main", "02-photo-02.jpg", "89 Pinchers Point Rd, Phillipsburg — photo 2"),
    image("main", "03-photo-03.jpg", "89 Pinchers Point Rd, Phillipsburg — photo 3"),
    image("main", "04-photo-04.jpg", "89 Pinchers Point Rd, Phillipsburg — photo 4"),
    image("main", "05-photo-05.jpg", "89 Pinchers Point Rd, Phillipsburg — photo 5"),
    image("main", "06-photo-06.jpg", "89 Pinchers Point Rd, Phillipsburg — photo 6"),
    image("main", "07-photo-07.jpg", "89 Pinchers Point Rd, Phillipsburg — photo 7"),
    image("main", "08-photo-08.jpg", "89 Pinchers Point Rd, Phillipsburg — photo 8"),
  ],
};
