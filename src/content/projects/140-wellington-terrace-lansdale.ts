import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/140-wellington-terrace-lansdale";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/140-wellington-terrace-lansdale/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/140-wellington-terrace-lansdale.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "140-wellington-terrace-lansdale",
  title: "140 Wellington Terrace, Lansdale",
  description:
    "140 Wellington Terrace in Lansdale — listing photography for Ryan Cortez, November 2022.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "November 2022",
      date: "2022-11-22",
      source: { system: "hdphotohub", siteId: 800619 },
    },
  ],

  address: "140 Wellington Terrace, Lansdale, PA",
  locality: "Lansdale, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Ryan Cortez",
      role: "Listing Agent",
    },
  ],

  intro: [
    "Photographed for Ryan Cortez's listing in November 2022: the outside first, then the main rooms, the kitchen and baths, and the details buyers ask about.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "140 Wellington Terrace, Lansdale — photo 1"),
    image("main", "02-photo-02.jpg", "140 Wellington Terrace, Lansdale — photo 2"),
    image("main", "03-photo-03.jpg", "140 Wellington Terrace, Lansdale — photo 3"),
    image("main", "04-photo-04.jpg", "140 Wellington Terrace, Lansdale — photo 4"),
    image("main", "05-photo-05.jpg", "140 Wellington Terrace, Lansdale — photo 5"),
    image("main", "06-photo-06.jpg", "140 Wellington Terrace, Lansdale — photo 6"),
    image("main", "07-photo-07.jpg", "140 Wellington Terrace, Lansdale — photo 7"),
    image("main", "08-photo-08.jpg", "140 Wellington Terrace, Lansdale — photo 8"),
  ],
};
