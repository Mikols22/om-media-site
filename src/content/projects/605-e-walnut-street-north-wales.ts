import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/605-e-walnut-street-north-wales";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/605-e-walnut-street-north-wales/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/605-e-walnut-street-north-wales.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "605-e-walnut-street-north-wales",
  title: "605 E Walnut Street, North Wales",
  description:
    "605 E Walnut Street in North Wales — listing photography for Katy Keyes, April 2024.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "April 2024",
      date: "2024-04-01",
      source: { system: "hdphotohub", siteId: 1388700 },
    },
  ],

  address: "605 E Walnut Street, North Wales, PA",
  locality: "North Wales, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Katy Keyes",
      role: "Listing Agent",
    },
  ],

  intro: [
    "Photographed for Katy Keyes's listing in April 2024: the outside first, then the main rooms, the kitchen and baths, and the details buyers ask about.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "605 E Walnut Street, North Wales — photo 1"),
    image("main", "02-photo-02.jpg", "605 E Walnut Street, North Wales — photo 2"),
    image("main", "03-photo-03.jpg", "605 E Walnut Street, North Wales — photo 3"),
    image("main", "04-photo-04.jpg", "605 E Walnut Street, North Wales — photo 4"),
    image("main", "05-photo-05.jpg", "605 E Walnut Street, North Wales — photo 5"),
    image("main", "06-photo-06.jpg", "605 E Walnut Street, North Wales — photo 6"),
    image("main", "07-photo-07.jpg", "605 E Walnut Street, North Wales — photo 7"),
    image("main", "08-photo-08.jpg", "605 E Walnut Street, North Wales — photo 8"),
  ],
};
