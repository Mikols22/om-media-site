import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/103-meadowood-dr-lansdale";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/103-meadowood-dr-lansdale/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/103-meadowood-dr-lansdale.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "103-meadowood-dr-lansdale",
  title: "103 Meadowood Dr, Lansdale",
  description:
    "103 Meadowood Dr in Lansdale — listing photography for Katy Keyes, May 2024.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "May 2024",
      date: "2024-05-14",
      source: { system: "hdphotohub", siteId: 1471145 },
    },
  ],

  address: "103 Meadowood Dr, Lansdale, PA",
  locality: "Lansdale, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Katy Keyes",
      role: "Listing Agent",
    },
  ],

  intro: [
    "Photographed for Katy Keyes's listing in May 2024: the outside first, then the main rooms, the kitchen and baths, and the details buyers ask about.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "103 Meadowood Dr, Lansdale — photo 1"),
    image("main", "02-photo-02.jpg", "103 Meadowood Dr, Lansdale — photo 2"),
    image("main", "03-photo-03.jpg", "103 Meadowood Dr, Lansdale — photo 3"),
    image("main", "04-photo-04.jpg", "103 Meadowood Dr, Lansdale — photo 4"),
    image("main", "05-photo-05.jpg", "103 Meadowood Dr, Lansdale — photo 5"),
    image("main", "06-photo-06.jpg", "103 Meadowood Dr, Lansdale — photo 6"),
    image("main", "07-photo-07.jpg", "103 Meadowood Dr, Lansdale — photo 7"),
    image("main", "08-photo-08.jpg", "103 Meadowood Dr, Lansdale — photo 8"),
  ],
};
