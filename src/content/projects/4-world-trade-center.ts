import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/4-world-trade-center";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/4-world-trade-center/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/4-world-trade-center.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "4-world-trade-center",
  title: "4 World Trade Center",
  description:
    "Amenity and office floors at 4 World Trade Center for Silverstein Properties — lounges, work spaces and the views over the harbour.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "February 2023",
      date: "2023-02-14",
      source: { system: "hdphotohub", siteId: 864528 },
    },
  ],

  locality: "New York, NY",

  industries: ["commercial"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Courtney Squicciarini",
      role: "Client",
      company: "Silverstein Properties",
    },
  ],

  intro: [
    "A tenant-marketing shoot high in the tower: furnished lounges, a timber-lined work room and open offices, with Lower Manhattan beyond the glass.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "4 World Trade Center — photo 1"),
    image("main", "02-photo-02.jpg", "4 World Trade Center — photo 2"),
    image("main", "03-photo-03.jpg", "4 World Trade Center — photo 3"),
    image("main", "04-photo-04.jpg", "4 World Trade Center — photo 4"),
    image("main", "05-photo-05.jpg", "4 World Trade Center — photo 5"),
    image("main", "06-photo-06.jpg", "4 World Trade Center — photo 6"),
    image("main", "07-photo-07.jpg", "4 World Trade Center — photo 7"),
    image("main", "08-photo-08.jpg", "4 World Trade Center — photo 8"),
  ],
};
