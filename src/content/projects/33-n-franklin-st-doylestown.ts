import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/33-n-franklin-st-doylestown";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/33-n-franklin-st-doylestown/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/33-n-franklin-st-doylestown.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "33-n-franklin-st-doylestown",
  title: "33 N Franklin St, Doylestown",
  description:
    "33 N Franklin St in Doylestown — listing photography for Clinton Polchan, June 2024.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "June 2024",
      date: "2024-06-29",
      source: { system: "hdphotohub", siteId: 1521611 },
    },
  ],

  address: "33 N Franklin St, Doylestown, PA",
  locality: "Doylestown, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Clinton Polchan",
      role: "Listing Agent",
    },
  ],

  intro: [
    "Photographed for Clinton Polchan's listing in June 2024: the outside first, then the main rooms, the kitchen and baths, and the details buyers ask about.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "33 N Franklin St, Doylestown — photo 1"),
    image("main", "02-photo-02.jpg", "33 N Franklin St, Doylestown — photo 2"),
    image("main", "03-photo-03.jpg", "33 N Franklin St, Doylestown — photo 3"),
    image("main", "04-photo-04.jpg", "33 N Franklin St, Doylestown — photo 4"),
    image("main", "05-photo-05.jpg", "33 N Franklin St, Doylestown — photo 5"),
    image("main", "06-photo-06.jpg", "33 N Franklin St, Doylestown — photo 6"),
    image("main", "07-photo-07.jpg", "33 N Franklin St, Doylestown — photo 7"),
    image("main", "08-photo-08.jpg", "33 N Franklin St, Doylestown — photo 8"),
  ],
};
