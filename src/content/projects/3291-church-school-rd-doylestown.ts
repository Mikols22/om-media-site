import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/3291-church-school-rd-doylestown";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/3291-church-school-rd-doylestown/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/3291-church-school-rd-doylestown.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "3291-church-school-rd-doylestown",
  title: "3291 Church School Rd, Doylestown",
  description:
    "3291 Church School Rd in Doylestown — listing photography for Lisa Povlow, September 2021.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "September 2021",
      date: "2021-09-10",
      source: { system: "hdphotohub", siteId: 363773 },
    },
  ],

  address: "3291 Church School Rd, Doylestown, PA",
  locality: "Doylestown, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Lisa Povlow",
      role: "Listing Agent",
    },
  ],

  intro: [
    "Photographed for Lisa Povlow's listing in September 2021: the outside first, then the main rooms, the kitchen and baths, and the details buyers ask about.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "3291 Church School Rd, Doylestown — photo 1"),
    image("main", "02-photo-02.jpg", "3291 Church School Rd, Doylestown — photo 2"),
    image("main", "03-photo-03.jpg", "3291 Church School Rd, Doylestown — photo 3"),
    image("main", "04-photo-04.jpg", "3291 Church School Rd, Doylestown — photo 4"),
    image("main", "05-photo-05.jpg", "3291 Church School Rd, Doylestown — photo 5"),
    image("main", "06-photo-06.jpg", "3291 Church School Rd, Doylestown — photo 6"),
    image("main", "07-photo-07.jpg", "3291 Church School Rd, Doylestown — photo 7"),
    image("main", "08-photo-08.jpg", "3291 Church School Rd, Doylestown — photo 8"),
  ],
};
