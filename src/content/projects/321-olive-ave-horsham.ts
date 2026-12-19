import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/321-olive-ave-horsham";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/321-olive-ave-horsham/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/321-olive-ave-horsham.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "321-olive-ave-horsham",
  title: "321 Olive Ave, Horsham",
  description:
    "321 Olive Ave in Horsham — listing photography for Ali Jankowski, October 2024.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "October 2024",
      date: "2024-10-23",
      source: { system: "hdphotohub", siteId: 1780856 },
    },
  ],

  address: "321 Olive Ave, Horsham, PA",
  locality: "Horsham, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Ali Jankowski",
      role: "Listing Agent",
    },
  ],

  intro: [
    "Photographed for Ali Jankowski's listing in October 2024: the outside first, then the main rooms, the kitchen and baths, and the details buyers ask about.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "321 Olive Ave, Horsham — photo 1"),
    image("main", "02-photo-02.jpg", "321 Olive Ave, Horsham — photo 2"),
    image("main", "03-photo-03.jpg", "321 Olive Ave, Horsham — photo 3"),
    image("main", "04-photo-04.jpg", "321 Olive Ave, Horsham — photo 4"),
    image("main", "05-photo-05.jpg", "321 Olive Ave, Horsham — photo 5"),
    image("main", "06-photo-06.jpg", "321 Olive Ave, Horsham — photo 6"),
    image("main", "07-photo-07.jpg", "321 Olive Ave, Horsham — photo 7"),
    image("main", "08-photo-08.jpg", "321 Olive Ave, Horsham — photo 8"),
  ],
};
