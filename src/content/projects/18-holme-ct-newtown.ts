import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/18-holme-ct-newtown";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/18-holme-ct-newtown/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/18-holme-ct-newtown.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "18-holme-ct-newtown",
  title: "18 Holme Ct, Newtown",
  description:
    "Real estate photography of 18 Holme Ct, a home with a grand double staircase in Newtown, PA, listed by Mesina Rutstein and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "January 2025",
      date: "2025-01-29",
      source: { system: "hdphotohub", siteId: 1951234 },
    },
  ],

  address: "18 Holme Ct, Newtown, PA",
  locality: "Newtown, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Mesina Rutstein",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 18 Holme Ct in January 2025.",
    "The photos show a sweeping double staircase in a two-story foyer, a formal living room, a dining room with a chandelier, an open kitchen with an island and a wood-paneled home office.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Two-story foyer with a curved staircase and a grand piano"),
    image("main", "02-photo-02.jpg", "Grand double staircase rising from a bright entry hall"),
    image("main", "03-photo-03.jpg", "Formal living room with sofas, a coffee table and tall windows"),
    image("main", "04-photo-04.jpg", "Kitchen and breakfast area with wood cabinets and a chandelier"),
    image("main", "05-photo-05.jpg", "Dining room with a chandelier, wood table and upholstered chairs"),
    image("main", "06-photo-06.jpg", "Formal dining room with dark walls, wainscoting and a chandelier"),
    image("main", "07-photo-07.jpg", "Open kitchen with a large island and bar seating"),
    image("main", "08-photo-08.jpg", "Home office with dark wood built-in bookshelves and a desk"),
  ],
};
