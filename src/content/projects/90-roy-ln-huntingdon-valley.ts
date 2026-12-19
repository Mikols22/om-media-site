import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/90-roy-ln-huntingdon-valley";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/90-roy-ln-huntingdon-valley/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/90-roy-ln-huntingdon-valley.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "90-roy-ln-huntingdon-valley",
  title: "90 Roy Ln, Huntingdon Valley",
  description:
    "90 Roy Ln in Huntingdon Valley — listing photography for Cary Simons, March 2022.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "March 2022",
      date: "2022-03-04",
      source: { system: "hdphotohub", siteId: 489686 },
    },
  ],

  address: "90 Roy Ln, Huntingdon Valley, PA",
  locality: "Huntingdon Valley, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Cary Simons",
      role: "Listing Agent",
    },
  ],

  intro: [
    "Photographed for Cary Simons's listing in March 2022: the outside first, then the main rooms, the kitchen and baths, and the details buyers ask about.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "90 Roy Ln, Huntingdon Valley — photo 1"),
    image("main", "02-photo-02.jpg", "90 Roy Ln, Huntingdon Valley — photo 2"),
    image("main", "03-photo-03.jpg", "90 Roy Ln, Huntingdon Valley — photo 3"),
    image("main", "04-photo-04.jpg", "90 Roy Ln, Huntingdon Valley — photo 4"),
    image("main", "05-photo-05.jpg", "90 Roy Ln, Huntingdon Valley — photo 5"),
    image("main", "06-photo-06.jpg", "90 Roy Ln, Huntingdon Valley — photo 6"),
    image("main", "07-photo-07.jpg", "90 Roy Ln, Huntingdon Valley — photo 7"),
    image("main", "08-photo-08.jpg", "90 Roy Ln, Huntingdon Valley — photo 8"),
  ],
};
