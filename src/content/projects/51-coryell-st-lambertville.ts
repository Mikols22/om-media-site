import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/51-coryell-st-lambertville";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/51-coryell-st-lambertville/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/51-coryell-st-lambertville.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "51-coryell-st-lambertville",
  title: "51 Coryell St, Lambertville",
  description:
    "51 Coryell St in Lambertville — listing photography for Dana Lansing, June 2023.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "June 2023",
      date: "2023-06-20",
      source: { system: "hdphotohub", siteId: 1021887 },
    },
  ],

  address: "51 Coryell St, Lambertville, NJ",
  locality: "Lambertville, NJ",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Dana Lansing",
      role: "Listing Agent",
    },
  ],

  intro: [
    "Photographed for Dana Lansing's listing in June 2023: the outside first, then the main rooms, the kitchen and baths, and the details buyers ask about.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "51 Coryell St, Lambertville — photo 1"),
    image("main", "02-photo-02.jpg", "51 Coryell St, Lambertville — photo 2"),
    image("main", "03-photo-03.jpg", "51 Coryell St, Lambertville — photo 3"),
    image("main", "04-photo-04.jpg", "51 Coryell St, Lambertville — photo 4"),
    image("main", "05-photo-05.jpg", "51 Coryell St, Lambertville — photo 5"),
    image("main", "06-photo-06.jpg", "51 Coryell St, Lambertville — photo 6"),
    image("main", "07-photo-07.jpg", "51 Coryell St, Lambertville — photo 7"),
    image("main", "08-photo-08.jpg", "51 Coryell St, Lambertville — photo 8"),
  ],
};
