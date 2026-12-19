import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/246-n-3rd-st-philadelphia";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/246-n-3rd-st-philadelphia/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/246-n-3rd-st-philadelphia.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "246-n-3rd-st-philadelphia",
  title: "246 N 3rd St, Philadelphia",
  description:
    "246 N 3rd St in Philadelphia — listing photography for Juliana Martell, May 2022.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "May 2022",
      date: "2022-05-18",
      source: { system: "hdphotohub", siteId: 581720 },
    },
    {
      id: "s415884",
      label: "November 2021",
      date: "2021-11-15",
      source: { system: "hdphotohub", siteId: 415884 },
    },
    {
      id: "s402398",
      label: "October 2021",
      date: "2021-10-20",
      source: { system: "hdphotohub", siteId: 402398 },
    },
  ],

  address: "246 N 3rd St, Philadelphia, PA",
  locality: "Philadelphia, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Juliana Martell",
      role: "Listing Agent",
    },
  ],

  intro: [
    "Photographed for Juliana Martell's listing in May 2022: the outside first, then the main rooms, the kitchen and baths, and the details buyers ask about.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "246 N 3rd St, Philadelphia — photo 1"),
    image("main", "02-photo-02.jpg", "246 N 3rd St, Philadelphia — photo 2"),
    image("main", "03-photo-03.jpg", "246 N 3rd St, Philadelphia — photo 3"),
    image("main", "04-photo-04.jpg", "246 N 3rd St, Philadelphia — photo 4"),
    image("main", "05-photo-05.jpg", "246 N 3rd St, Philadelphia — photo 5"),
    image("main", "06-photo-06.jpg", "246 N 3rd St, Philadelphia — photo 6"),
    image("main", "07-photo-07.jpg", "246 N 3rd St, Philadelphia — photo 7"),
    image("main", "08-photo-08.jpg", "246 N 3rd St, Philadelphia — photo 8"),
    image("s415884", "01-photo-01.jpg", "246 N 3rd St, Philadelphia — photo 1"),
    image("s415884", "02-photo-02.jpg", "246 N 3rd St, Philadelphia — photo 2"),
    image("s415884", "03-photo-03.jpg", "246 N 3rd St, Philadelphia — photo 3"),
    image("s415884", "04-photo-04.jpg", "246 N 3rd St, Philadelphia — photo 4"),
    image("s415884", "05-photo-05.jpg", "246 N 3rd St, Philadelphia — photo 5"),
    image("s415884", "06-photo-06.jpg", "246 N 3rd St, Philadelphia — photo 6"),
    image("s415884", "07-photo-07.jpg", "246 N 3rd St, Philadelphia — photo 7"),
    image("s415884", "08-photo-08.jpg", "246 N 3rd St, Philadelphia — photo 8"),
    image("s402398", "01-photo-01.jpg", "246 N 3rd St, Philadelphia — photo 1"),
    image("s402398", "02-photo-02.jpg", "246 N 3rd St, Philadelphia — photo 2"),
    image("s402398", "03-photo-03.jpg", "246 N 3rd St, Philadelphia — photo 3"),
    image("s402398", "04-photo-04.jpg", "246 N 3rd St, Philadelphia — photo 4"),
    image("s402398", "05-photo-05.jpg", "246 N 3rd St, Philadelphia — photo 5"),
    image("s402398", "06-photo-06.jpg", "246 N 3rd St, Philadelphia — photo 6"),
    image("s402398", "07-photo-07.jpg", "246 N 3rd St, Philadelphia — photo 7"),
    image("s402398", "08-photo-08.jpg", "246 N 3rd St, Philadelphia — photo 8"),
  ],
};
