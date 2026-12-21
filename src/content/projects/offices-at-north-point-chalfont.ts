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
    "Commercial real estate photography of the Offices at North Point, a professional office building with bright suites in Chalfont, PA, listed by Clinton Polchan and photographed by OM Media.",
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
    "OM Media photographed the Offices at North Point in Chalfont in May 2025.",
    "The photos show the roadside sign and building, a reception area, bright private offices with carpet and windows, accessible restrooms and an elevator lobby.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Roadside sign for the Offices at North Point with the building behind"),
    image("main", "02-photo-02.jpg", "Reception area with a white counter and recessed lighting"),
    image("main", "03-photo-03.jpg", "Office with a reception desk and windows"),
    image("main", "04-photo-04.jpg", "Empty office with grey carpet and a window"),
    image("main", "05-photo-05.jpg", "Bright private office with a window and white walls"),
    image("main", "06-photo-06.jpg", "Accessible restroom with a white sink and grab bar"),
    image("main", "07-photo-07.jpg", "Hallway with white doors and grey carpet"),
    image("main", "08-photo-08.jpg", "Elevator lobby with tan walls and a white door"),
  ],
};
