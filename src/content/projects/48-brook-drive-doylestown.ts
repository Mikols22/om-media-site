import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/48-brook-drive-doylestown";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/48-brook-drive-doylestown/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/48-brook-drive-doylestown.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "48-brook-drive-doylestown",
  title: "48 Brook Drive, Doylestown",
  description:
    "Real estate photography of 48 Brook Drive, a Cape Cod–style home with a brick walk and a backyard deck in Doylestown, PA, listed by Sarah Peters and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "July 2022",
      date: "2022-07-20",
      source: { system: "hdphotohub", siteId: 664333 },
    },
  ],

  address: "48 Brook Drive, Doylestown, PA",
  locality: "Doylestown, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Sarah Peters",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 48 Brook Drive in July 2022.",
    "The photos show a white home with black shutters, a living room with a fireplace, a bright bedroom and a spacious deck with blue cushioned seating.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Driveway and mature trees at the front of the property"),
    image("main", "02-photo-02.jpg", "White home with black shutters and a brick walk"),
    image("main", "03-photo-03.jpg", "White staircase with wood treads"),
    image("main", "04-photo-04.jpg", "Living room with a fireplace and brown sectional"),
    image("main", "05-photo-05.jpg", "Bathroom with a wood-framed mirror and sconces"),
    image("main", "06-photo-06.jpg", "Bedroom with a ceiling fan and wood chest"),
    image("main", "07-photo-07.jpg", "Deck with blue cushioned seating and greenery"),
    image("main", "08-photo-08.jpg", "Rear of the home with an elevated deck"),
  ],
};
