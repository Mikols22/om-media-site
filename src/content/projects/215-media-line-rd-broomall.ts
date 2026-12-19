import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/215-media-line-rd-broomall";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/215-media-line-rd-broomall/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/215-media-line-rd-broomall.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "215-media-line-rd-broomall",
  title: "215 Media Line Rd, Broomall",
  description:
    "215 Media Line Rd in Broomall — listing photography for Jason Katz, September 2022.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "September 2022",
      date: "2022-09-01",
      source: { system: "hdphotohub", siteId: 745851 },
    },
  ],

  address: "215 Media Line Rd, Broomall, PA",
  locality: "Broomall, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Jason Katz",
      role: "Listing Agent",
    },
  ],

  intro: [
    "Photographed for Jason Katz's listing in September 2022: the outside first, then the main rooms, the kitchen and baths, and the details buyers ask about.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "215 Media Line Rd, Broomall — photo 1"),
    image("main", "02-photo-02.jpg", "215 Media Line Rd, Broomall — photo 2"),
    image("main", "03-photo-03.jpg", "215 Media Line Rd, Broomall — photo 3"),
    image("main", "04-photo-04.jpg", "215 Media Line Rd, Broomall — photo 4"),
    image("main", "05-photo-05.jpg", "215 Media Line Rd, Broomall — photo 5"),
    image("main", "06-photo-06.jpg", "215 Media Line Rd, Broomall — photo 6"),
    image("main", "07-photo-07.jpg", "215 Media Line Rd, Broomall — photo 7"),
    image("main", "08-photo-08.jpg", "215 Media Line Rd, Broomall — photo 8"),
  ],
};
