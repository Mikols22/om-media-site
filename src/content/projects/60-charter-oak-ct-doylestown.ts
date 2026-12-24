import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/60-charter-oak-ct-doylestown";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/60-charter-oak-ct-doylestown/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/60-charter-oak-ct-doylestown.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "60-charter-oak-ct-doylestown",
  title: "60 Charter Oak Ct, Doylestown",
  description:
    "Real estate photography of 60 Charter Oak Ct, a brick-front townhome with a rich wood kitchen and a covered patio in Doylestown, PA, listed by Cary Simons and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "October 2023",
      date: "2023-10-19",
      source: { system: "hdphotohub", siteId: 1162827 },
    },
  ],

  address: "60 Charter Oak Ct, Doylestown, PA",
  locality: "Doylestown, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Cary Simons",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 60 Charter Oak Ct in October 2023.",
    "The photos show a brick-and-siding townhome, a dining room with a tray ceiling and chandelier, a cherry-wood kitchen with a gas range, a pergola-covered patio, a spa-style bath with a freestanding tub and a walking path at the community entrance.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Front of a brick-and-siding townhome with a two-car garage"),
    image("main", "02-photo-02.jpg", "Dining room with a tray ceiling, chandelier and wood table"),
    image("main", "03-photo-03.jpg", "Kitchen with cherry cabinets, granite counters and a stainless gas range"),
    image("main", "04-photo-04.jpg", "Back deck with a dining table beside the home"),
    image("main", "05-photo-05.jpg", "Covered patio under a wooden pergola with wicker seating"),
    image("main", "06-photo-06.jpg", "Bathroom with a freestanding tub, round mirrors and wood vanity"),
    image("main", "07-photo-07.jpg", "Bedroom with deep red walls, a ceiling fan and a white bed"),
    image("main", "08-photo-08.jpg", "Brick community entrance sign beside a tree-lined walking path"),
  ],
};
