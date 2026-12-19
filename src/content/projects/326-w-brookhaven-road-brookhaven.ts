import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/326-w-brookhaven-road-brookhaven";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/326-w-brookhaven-road-brookhaven/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/326-w-brookhaven-road-brookhaven.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "326-w-brookhaven-road-brookhaven",
  title: "326 W. Brookhaven Road, Brookhaven",
  description:
    "326 W. Brookhaven Road in Brookhaven — listing photography for Katerina Dimitriadis, May 2023.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "May 2023",
      date: "2023-05-11",
      source: { system: "hdphotohub", siteId: 961175 },
    },
  ],

  address: "326 W. Brookhaven Road, Brookhaven, PA",
  locality: "Brookhaven, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Katerina Dimitriadis",
      role: "Listing Agent",
    },
  ],

  intro: [
    "Photographed for Katerina Dimitriadis's listing in May 2023: the outside first, then the main rooms, the kitchen and baths, and the details buyers ask about.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "326 W. Brookhaven Road, Brookhaven — photo 1"),
    image("main", "02-photo-02.jpg", "326 W. Brookhaven Road, Brookhaven — photo 2"),
    image("main", "03-photo-03.jpg", "326 W. Brookhaven Road, Brookhaven — photo 3"),
    image("main", "04-photo-04.jpg", "326 W. Brookhaven Road, Brookhaven — photo 4"),
    image("main", "05-photo-05.jpg", "326 W. Brookhaven Road, Brookhaven — photo 5"),
    image("main", "06-photo-06.jpg", "326 W. Brookhaven Road, Brookhaven — photo 6"),
    image("main", "07-photo-07.jpg", "326 W. Brookhaven Road, Brookhaven — photo 7"),
    image("main", "08-photo-08.jpg", "326 W. Brookhaven Road, Brookhaven — photo 8"),
  ],
};
