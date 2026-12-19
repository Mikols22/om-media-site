import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/4224-wismer-rd-doylestown";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/4224-wismer-rd-doylestown/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/4224-wismer-rd-doylestown.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "4224-wismer-rd-doylestown",
  title: "4224 Wismer Rd, Doylestown",
  description:
    "4224 Wismer Rd in Doylestown — listing photography for Valerie Patterson, May 2022.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "May 2022",
      date: "2022-05-17",
      source: { system: "hdphotohub", siteId: 579940 },
    },
  ],

  address: "4224 Wismer Rd, Doylestown, PA",
  locality: "Doylestown, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Valerie Patterson",
      role: "Listing Agent",
    },
  ],

  intro: [
    "Photographed for Valerie Patterson's listing in May 2022: the outside first, then the main rooms, the kitchen and baths, and the details buyers ask about.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "4224 Wismer Rd, Doylestown — photo 1"),
    image("main", "02-photo-02.jpg", "4224 Wismer Rd, Doylestown — photo 2"),
    image("main", "03-photo-03.jpg", "4224 Wismer Rd, Doylestown — photo 3"),
    image("main", "04-photo-04.jpg", "4224 Wismer Rd, Doylestown — photo 4"),
    image("main", "05-photo-05.jpg", "4224 Wismer Rd, Doylestown — photo 5"),
    image("main", "06-photo-06.jpg", "4224 Wismer Rd, Doylestown — photo 6"),
    image("main", "07-photo-07.jpg", "4224 Wismer Rd, Doylestown — photo 7"),
    image("main", "08-photo-08.jpg", "4224 Wismer Rd, Doylestown — photo 8"),
  ],
};
