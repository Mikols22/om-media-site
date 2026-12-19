import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/105-ballek-rd-riegelsville";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/105-ballek-rd-riegelsville/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/105-ballek-rd-riegelsville.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "105-ballek-rd-riegelsville",
  title: "105 Ballek Rd, Riegelsville",
  description:
    "105 Ballek Rd in Riegelsville — listing photography for Katie Werner, March 2022.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "March 2022",
      date: "2022-03-26",
      source: { system: "hdphotohub", siteId: 517427 },
    },
  ],

  address: "105 Ballek Rd, Riegelsville, PA",
  locality: "Riegelsville, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Katie Werner",
      role: "Listing Agent",
    },
  ],

  intro: [
    "Photographed for Katie Werner's listing in March 2022: the outside first, then the main rooms, the kitchen and baths, and the details buyers ask about.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "105 Ballek Rd, Riegelsville — photo 1"),
    image("main", "02-photo-02.jpg", "105 Ballek Rd, Riegelsville — photo 2"),
    image("main", "03-photo-03.jpg", "105 Ballek Rd, Riegelsville — photo 3"),
    image("main", "04-photo-04.jpg", "105 Ballek Rd, Riegelsville — photo 4"),
    image("main", "05-photo-05.jpg", "105 Ballek Rd, Riegelsville — photo 5"),
    image("main", "06-photo-06.jpg", "105 Ballek Rd, Riegelsville — photo 6"),
    image("main", "07-photo-07.jpg", "105 Ballek Rd, Riegelsville — photo 7"),
    image("main", "08-photo-08.jpg", "105 Ballek Rd, Riegelsville — photo 8"),
  ],
};
