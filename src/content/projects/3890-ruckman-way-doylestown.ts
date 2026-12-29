import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/3890-ruckman-way-doylestown";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/3890-ruckman-way-doylestown/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/3890-ruckman-way-doylestown.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "3890-ruckman-way-doylestown",
  title: "3890 Ruckman Way, Doylestown",
  description:
    "Real estate photography of 3890 Ruckman Way, a colonial with a fireplace family room, a sunny dining room and a patio in Doylestown, PA, listed by Robyn O'Hara. Photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "February 2022",
      date: "2022-02-16",
      source: { system: "hdphotohub", siteId: 480333 },
    },
  ],

  address: "3890 Ruckman Way, Doylestown, PA",
  locality: "Doylestown, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Robyn O'Hara",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 3890 Ruckman Way in February 2022.",
    "The photos show a winter view of the home, a patio with outdoor dining, a family room with a fireplace, a dining room with a chandelier, a kitchen with a painted tile mural and a two-story foyer.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Colonial home on a winter lawn with mature trees"),
    image("main", "02-photo-02.jpg", "Rear patio with an outdoor dining set"),
    image("main", "03-photo-03.jpg", "Family room with a fireplace and wood floors"),
    image("main", "04-photo-04.jpg", "Dining room with a chandelier and white chairs"),
    image("main", "05-photo-05.jpg", "Kitchen cooktop with a painted floral tile mural"),
    image("main", "06-photo-06.jpg", "Two-story foyer with a staircase and chandelier"),
    image("main", "07-photo-07.jpg", "Bedroom with blue plaid bedding and warm walls"),
    image("main", "08-photo-08.jpg", "Bathroom with a wood vanity and hallway beyond"),
  ],
};
