import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/10-perry-st-lambertville";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/10-perry-st-lambertville/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/10-perry-st-lambertville.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "10-perry-st-lambertville",
  title: "10 Perry St, Lambertville",
  description:
    "10 Perry St in Lambertville — listing photography for Revi Haviv, February 2026.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "February 2026",
      date: "2026-02-20",
      source: { system: "hdphotohub", siteId: 2823114 },
    },
  ],

  address: "10 Perry St, Lambertville, NJ",
  locality: "Lambertville, NJ",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Revi Haviv",
      role: "Listing Agent",
    },
  ],

  intro: [
    "Photographed for Revi Haviv's listing in February 2026: the outside first, then the main rooms, the kitchen and baths, and the details buyers ask about.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "10 Perry St, Lambertville — photo 1"),
    image("main", "02-photo-02.jpg", "10 Perry St, Lambertville — photo 2"),
    image("main", "03-photo-03.jpg", "10 Perry St, Lambertville — photo 3"),
    image("main", "04-photo-04.jpg", "10 Perry St, Lambertville — photo 4"),
    image("main", "05-photo-05.jpg", "10 Perry St, Lambertville — photo 5"),
    image("main", "06-photo-06.jpg", "10 Perry St, Lambertville — photo 6"),
    image("main", "07-photo-07.jpg", "10 Perry St, Lambertville — photo 7"),
    image("main", "08-photo-08.jpg", "10 Perry St, Lambertville — photo 8"),
  ],
};
