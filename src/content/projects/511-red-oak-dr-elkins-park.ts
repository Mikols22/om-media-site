import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/511-red-oak-dr-elkins-park";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/511-red-oak-dr-elkins-park/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/511-red-oak-dr-elkins-park.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "511-red-oak-dr-elkins-park",
  title: "511 Red Oak Dr, Elkins Park",
  description:
    "Real estate photography of 511 Red Oak Dr, a large home with a stone fireplace, rear deck and a lower-level bar in Elkins Park, PA, listed by Ali Jankowski. Photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "December 2020",
      date: "2020-12-15",
      source: { system: "hdphotohub", siteId: 188227 },
    },
  ],

  address: "511 Red Oak Dr, Elkins Park, PA",
  locality: "Elkins Park, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Ali Jankowski",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 511 Red Oak Dr for Ali Jankowski in December 2020.",
    "The photos show open living spaces with light hardwood floors, a stone fireplace, a deck overlooking woods and a home bar with red stools.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Home with a two-car garage and long driveway"),
    image("main", "02-photo-02.jpg", "Open living space with light hardwood floors and a china cabinet"),
    image("main", "03-photo-03.jpg", "Living room with a stone fireplace and white sofas"),
    image("main", "04-photo-04.jpg", "Rear deck with a table overlooking trees"),
    image("main", "05-photo-05.jpg", "Bathroom with a jetted tub and double vanity"),
    image("main", "06-photo-06.jpg", "Home office with wood cabinetry"),
    image("main", "07-photo-07.jpg", "Home bar with red stools"),
    image("main", "08-photo-08.jpg", "Rear of the home with a deck above the lawn"),
  ],
};
