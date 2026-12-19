import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/apartment-whitehouse-station-larken";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/apartment-whitehouse-station-larken/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/apartment-whitehouse-station-larken.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "apartment-whitehouse-station-larken",
  title: "An Apartment — Whitehouse Station",
  description:
    "Model apartment interiors at a Larken Associates community in Whitehouse Station.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "October 2022",
      date: "2022-10-13",
      source: { system: "hdphotohub", siteId: 764386 },
    },
  ],

  locality: "Whitehouse Station, NJ",

  industries: ["commercial"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Larken Associates",
      role: "Developer",
    },
  ],

  intro: [
    "A clean set of leasing photographs: the open kitchen, living area and bath.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "An Apartment — Whitehouse Station — photo 1"),
    image("main", "02-photo-02.jpg", "An Apartment — Whitehouse Station — photo 2"),
    image("main", "03-photo-03.jpg", "An Apartment — Whitehouse Station — photo 3"),
    image("main", "04-photo-04.jpg", "An Apartment — Whitehouse Station — photo 4"),
    image("main", "05-photo-05.jpg", "An Apartment — Whitehouse Station — photo 5"),
    image("main", "06-photo-06.jpg", "An Apartment — Whitehouse Station — photo 6"),
  ],
};
