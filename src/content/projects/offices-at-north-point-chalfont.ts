import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/offices-at-north-point-chalfont";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/offices-at-north-point-chalfont/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/offices-at-north-point-chalfont.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "offices-at-north-point-chalfont",
  title: "Offices at North Point, Chalfont",
  description:
    "Offices at North Point in Chalfont — listing photography for Clinton Polchan, May 2025.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "May 2025",
      date: "2025-05-21",
      source: { system: "hdphotohub", siteId: 2222310 },
    },
  ],

  address: "Offices at North Point, Chalfont, PA",
  locality: "Chalfont, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Clinton Polchan",
      role: "Listing Agent",
    },
  ],

  intro: [
    "Photographed for Clinton Polchan's listing in May 2025: the outside first, then the main rooms, the kitchen and baths, and the details buyers ask about.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Offices at North Point, Chalfont — photo 1"),
    image("main", "02-photo-02.jpg", "Offices at North Point, Chalfont — photo 2"),
    image("main", "03-photo-03.jpg", "Offices at North Point, Chalfont — photo 3"),
    image("main", "04-photo-04.jpg", "Offices at North Point, Chalfont — photo 4"),
    image("main", "05-photo-05.jpg", "Offices at North Point, Chalfont — photo 5"),
    image("main", "06-photo-06.jpg", "Offices at North Point, Chalfont — photo 6"),
    image("main", "07-photo-07.jpg", "Offices at North Point, Chalfont — photo 7"),
    image("main", "08-photo-08.jpg", "Offices at North Point, Chalfont — photo 8"),
  ],
};
