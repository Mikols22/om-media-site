import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/2707-river-rd-new-hope";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/2707-river-rd-new-hope/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/2707-river-rd-new-hope.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "2707-river-rd-new-hope",
  title: "2707 River Rd, New Hope",
  description:
    "2707 River Rd in New Hope — listing photography for Beth Danese, May 2023.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "May 2023",
      date: "2023-05-30",
      source: { system: "hdphotohub", siteId: 989579 },
    },
    {
      id: "s764083",
      label: "October 2022",
      date: "2022-10-28",
      source: { system: "hdphotohub", siteId: 764083 },
    },
  ],

  address: "2707 River Rd, New Hope, PA",
  locality: "New Hope, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Beth Danese",
      role: "Listing Agent",
    },
  ],

  intro: [
    "Photographed for Beth Danese's listing in May 2023: the outside first, then the main rooms, the kitchen and baths, and the details buyers ask about.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "2707 River Rd, New Hope — photo 1"),
    image("main", "02-photo-02.jpg", "2707 River Rd, New Hope — photo 2"),
    image("main", "03-photo-03.jpg", "2707 River Rd, New Hope — photo 3"),
    image("main", "04-photo-04.jpg", "2707 River Rd, New Hope — photo 4"),
    image("main", "05-photo-05.jpg", "2707 River Rd, New Hope — photo 5"),
    image("main", "06-photo-06.jpg", "2707 River Rd, New Hope — photo 6"),
    image("main", "07-photo-07.jpg", "2707 River Rd, New Hope — photo 7"),
    image("main", "08-photo-08.jpg", "2707 River Rd, New Hope — photo 8"),
    image("s764083", "01-photo-01.jpg", "2707 River Rd, New Hope — photo 1"),
    image("s764083", "02-photo-02.jpg", "2707 River Rd, New Hope — photo 2"),
    image("s764083", "03-photo-03.jpg", "2707 River Rd, New Hope — photo 3"),
    image("s764083", "04-photo-04.jpg", "2707 River Rd, New Hope — photo 4"),
    image("s764083", "05-photo-05.jpg", "2707 River Rd, New Hope — photo 5"),
    image("s764083", "06-photo-06.jpg", "2707 River Rd, New Hope — photo 6"),
    image("s764083", "07-photo-07.jpg", "2707 River Rd, New Hope — photo 7"),
    image("s764083", "08-photo-08.jpg", "2707 River Rd, New Hope — photo 8"),
  ],
};
