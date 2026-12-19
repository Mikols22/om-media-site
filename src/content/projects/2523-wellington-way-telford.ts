import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/2523-wellington-way-telford";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/2523-wellington-way-telford/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/2523-wellington-way-telford.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "2523-wellington-way-telford",
  title: "2523 Wellington Way, Telford",
  description:
    "2523 Wellington Way in Telford — listing photography for Clinton Polchan, May 2023.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "May 2023",
      date: "2023-05-10",
      source: { system: "hdphotohub", siteId: 955859 },
    },
  ],

  address: "2523 Wellington Way, Telford, PA",
  locality: "Telford, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Clinton Polchan",
      role: "Listing Agent",
    },
  ],

  intro: [
    "Photographed for Clinton Polchan's listing in May 2023: the outside first, then the main rooms, the kitchen and baths, and the details buyers ask about.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "2523 Wellington Way, Telford — photo 1"),
    image("main", "02-photo-02.jpg", "2523 Wellington Way, Telford — photo 2"),
    image("main", "03-photo-03.jpg", "2523 Wellington Way, Telford — photo 3"),
    image("main", "04-photo-04.jpg", "2523 Wellington Way, Telford — photo 4"),
    image("main", "05-photo-05.jpg", "2523 Wellington Way, Telford — photo 5"),
    image("main", "06-photo-06.jpg", "2523 Wellington Way, Telford — photo 6"),
    image("main", "07-photo-07.jpg", "2523 Wellington Way, Telford — photo 7"),
    image("main", "08-photo-08.jpg", "2523 Wellington Way, Telford — photo 8"),
  ],
};
