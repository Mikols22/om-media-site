import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/1810-supplee-rd-lansdale";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/1810-supplee-rd-lansdale/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/1810-supplee-rd-lansdale.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "1810-supplee-rd-lansdale",
  title: "1810 Supplee Rd, Lansdale",
  description:
    "1810 Supplee Rd in Lansdale — listing photography for Cary Simons, April 2022.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "April 2022",
      date: "2022-04-14",
      source: { system: "hdphotohub", siteId: 525462 },
    },
  ],

  address: "1810 Supplee Rd, Lansdale, PA",
  locality: "Lansdale, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Cary Simons",
      role: "Listing Agent",
    },
  ],

  intro: [
    "Photographed for Cary Simons's listing in April 2022: the outside first, then the main rooms, the kitchen and baths, and the details buyers ask about.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "1810 Supplee Rd, Lansdale — photo 1"),
    image("main", "02-photo-02.jpg", "1810 Supplee Rd, Lansdale — photo 2"),
    image("main", "03-photo-03.jpg", "1810 Supplee Rd, Lansdale — photo 3"),
    image("main", "04-photo-04.jpg", "1810 Supplee Rd, Lansdale — photo 4"),
    image("main", "05-photo-05.jpg", "1810 Supplee Rd, Lansdale — photo 5"),
    image("main", "06-photo-06.jpg", "1810 Supplee Rd, Lansdale — photo 6"),
    image("main", "07-photo-07.jpg", "1810 Supplee Rd, Lansdale — photo 7"),
    image("main", "08-photo-08.jpg", "1810 Supplee Rd, Lansdale — photo 8"),
  ],
};
