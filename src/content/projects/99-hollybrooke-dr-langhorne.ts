import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/99-hollybrooke-dr-langhorne";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/99-hollybrooke-dr-langhorne/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/99-hollybrooke-dr-langhorne.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "99-hollybrooke-dr-langhorne",
  title: "99 Hollybrooke Dr, Langhorne",
  description:
    "99 Hollybrooke Dr in Langhorne — listing photography for Robyn O'Hara, May 2022.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "May 2022",
      date: "2022-05-05",
      source: { system: "hdphotohub", siteId: 562429 },
    },
  ],

  address: "99 Hollybrooke Dr, Langhorne, PA",
  locality: "Langhorne, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Robyn O'Hara",
      role: "Listing Agent",
    },
  ],

  intro: [
    "Photographed for Robyn O'Hara's listing in May 2022: the outside first, then the main rooms, the kitchen and baths, and the details buyers ask about.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "99 Hollybrooke Dr, Langhorne — photo 1"),
    image("main", "02-photo-02.jpg", "99 Hollybrooke Dr, Langhorne — photo 2"),
    image("main", "03-photo-03.jpg", "99 Hollybrooke Dr, Langhorne — photo 3"),
    image("main", "04-photo-04.jpg", "99 Hollybrooke Dr, Langhorne — photo 4"),
    image("main", "05-photo-05.jpg", "99 Hollybrooke Dr, Langhorne — photo 5"),
    image("main", "06-photo-06.jpg", "99 Hollybrooke Dr, Langhorne — photo 6"),
    image("main", "07-photo-07.jpg", "99 Hollybrooke Dr, Langhorne — photo 7"),
    image("main", "08-photo-08.jpg", "99 Hollybrooke Dr, Langhorne — photo 8"),
  ],
};
