import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/1105-parson-curry-rd-malvern";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/1105-parson-curry-rd-malvern/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/1105-parson-curry-rd-malvern.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "1105-parson-curry-rd-malvern",
  title: "1105 Parson Curry Rd, Malvern",
  description:
    "1105 Parson Curry Rd in Malvern — listing photography for Mark Hildebrand, August 2021.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "August 2021",
      date: "2021-08-12",
      source: { system: "hdphotohub", siteId: 344437 },
    },
  ],

  address: "1105 Parson Curry Rd, Malvern, PA",
  locality: "Malvern, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Mark Hildebrand",
      role: "Listing Agent",
    },
  ],

  intro: [
    "Photographed for Mark Hildebrand's listing in August 2021: the outside first, then the main rooms, the kitchen and baths, and the details buyers ask about.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "1105 Parson Curry Rd, Malvern — photo 1"),
    image("main", "02-photo-02.jpg", "1105 Parson Curry Rd, Malvern — photo 2"),
    image("main", "03-photo-03.jpg", "1105 Parson Curry Rd, Malvern — photo 3"),
    image("main", "04-photo-04.jpg", "1105 Parson Curry Rd, Malvern — photo 4"),
    image("main", "05-photo-05.jpg", "1105 Parson Curry Rd, Malvern — photo 5"),
    image("main", "06-photo-06.jpg", "1105 Parson Curry Rd, Malvern — photo 6"),
    image("main", "07-photo-07.jpg", "1105 Parson Curry Rd, Malvern — photo 7"),
    image("main", "08-photo-08.jpg", "1105 Parson Curry Rd, Malvern — photo 8"),
  ],
};
