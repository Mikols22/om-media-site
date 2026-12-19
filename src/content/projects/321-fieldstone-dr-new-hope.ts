import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/321-fieldstone-dr-new-hope";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/321-fieldstone-dr-new-hope/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/321-fieldstone-dr-new-hope.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "321-fieldstone-dr-new-hope",
  title: "321 Fieldstone Dr, New Hope",
  description:
    "321 Fieldstone Dr in New Hope — listing photography for Stefan Dahlmark, February 2023.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "February 2023",
      date: "2023-02-10",
      source: { system: "hdphotohub", siteId: 858670 },
    },
  ],

  address: "321 Fieldstone Dr, New Hope, PA",
  locality: "New Hope, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Stefan Dahlmark",
      role: "Listing Agent",
    },
  ],

  intro: [
    "Photographed for Stefan Dahlmark's listing in February 2023: the outside first, then the main rooms, the kitchen and baths, and the details buyers ask about.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "321 Fieldstone Dr, New Hope — photo 1"),
    image("main", "02-photo-02.jpg", "321 Fieldstone Dr, New Hope — photo 2"),
    image("main", "03-photo-03.jpg", "321 Fieldstone Dr, New Hope — photo 3"),
    image("main", "04-photo-04.jpg", "321 Fieldstone Dr, New Hope — photo 4"),
    image("main", "05-photo-05.jpg", "321 Fieldstone Dr, New Hope — photo 5"),
    image("main", "06-photo-06.jpg", "321 Fieldstone Dr, New Hope — photo 6"),
    image("main", "07-photo-07.jpg", "321 Fieldstone Dr, New Hope — photo 7"),
    image("main", "08-photo-08.jpg", "321 Fieldstone Dr, New Hope — photo 8"),
  ],
};
