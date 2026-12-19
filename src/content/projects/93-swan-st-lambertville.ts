import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/93-swan-st-lambertville";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/93-swan-st-lambertville/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/93-swan-st-lambertville.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "93-swan-st-lambertville",
  title: "93 Swan St, Lambertville",
  description:
    "93 Swan St in Lambertville — listing photography for Stefan Dahlmark, April 2022.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "April 2022",
      date: "2022-04-21",
      source: { system: "hdphotohub", siteId: 538249 },
    },
  ],

  address: "93 Swan St, Lambertville, NJ",
  locality: "Lambertville, NJ",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Stefan Dahlmark",
      role: "Listing Agent",
    },
  ],

  intro: [
    "Photographed for Stefan Dahlmark's listing in April 2022: the outside first, then the main rooms, the kitchen and baths, and the details buyers ask about.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "93 Swan St, Lambertville — photo 1"),
    image("main", "02-photo-02.jpg", "93 Swan St, Lambertville — photo 2"),
    image("main", "03-photo-03.jpg", "93 Swan St, Lambertville — photo 3"),
    image("main", "04-photo-04.jpg", "93 Swan St, Lambertville — photo 4"),
    image("main", "05-photo-05.jpg", "93 Swan St, Lambertville — photo 5"),
    image("main", "06-photo-06.jpg", "93 Swan St, Lambertville — photo 6"),
    image("main", "07-photo-07.jpg", "93 Swan St, Lambertville — photo 7"),
    image("main", "08-photo-08.jpg", "93 Swan St, Lambertville — photo 8"),
  ],
};
