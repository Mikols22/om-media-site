import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/8-poplar-rd-hillsborough-township";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/8-poplar-rd-hillsborough-township/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/8-poplar-rd-hillsborough-township.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "8-poplar-rd-hillsborough-township",
  title: "8 Poplar Rd, Hillsborough Township",
  description:
    "8 Poplar Rd in Hillsborough Township — listing photography for Devon LeCompte, June 2022.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "June 2022",
      date: "2022-06-14",
      source: { system: "hdphotohub", siteId: 603625 },
    },
  ],

  address: "8 Poplar Rd, Hillsborough Township, NJ",
  locality: "Hillsborough Township, NJ",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Devon LeCompte",
      role: "Listing Agent",
    },
  ],

  intro: [
    "Photographed for Devon LeCompte's listing in June 2022: the outside first, then the main rooms, the kitchen and baths, and the details buyers ask about.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "8 Poplar Rd, Hillsborough Township — photo 1"),
    image("main", "02-photo-02.jpg", "8 Poplar Rd, Hillsborough Township — photo 2"),
    image("main", "03-photo-03.jpg", "8 Poplar Rd, Hillsborough Township — photo 3"),
    image("main", "04-photo-04.jpg", "8 Poplar Rd, Hillsborough Township — photo 4"),
    image("main", "05-photo-05.jpg", "8 Poplar Rd, Hillsborough Township — photo 5"),
    image("main", "06-photo-06.jpg", "8 Poplar Rd, Hillsborough Township — photo 6"),
    image("main", "07-photo-07.jpg", "8 Poplar Rd, Hillsborough Township — photo 7"),
    image("main", "08-photo-08.jpg", "8 Poplar Rd, Hillsborough Township — photo 8"),
  ],
};
