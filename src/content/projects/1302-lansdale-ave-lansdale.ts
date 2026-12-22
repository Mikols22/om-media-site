import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/1302-lansdale-ave-lansdale";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/1302-lansdale-ave-lansdale/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/1302-lansdale-ave-lansdale.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "1302-lansdale-ave-lansdale",
  title: "1302 Lansdale Ave, Lansdale",
  description:
    "Real estate photography of 1302 Lansdale Ave, a ranch home on a broad lawn in Lansdale, PA, listed by Katy Keyes and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "July 2024",
      date: "2024-07-29",
      source: { system: "hdphotohub", siteId: 1599927 },
    },
  ],

  address: "1302 Lansdale Ave, Lansdale, PA",
  locality: "Lansdale, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Katy Keyes",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 1302 Lansdale Ave in July 2024.",
    "The photos show a ranch home on a wide green lot, a living room with exposed beams, comfortable bedrooms with hardwood floors, a home office, an eat-in kitchen and a full basement workshop.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Ranch home on a broad green lawn"),
    image("main", "02-photo-02.jpg", "Living room with exposed ceiling beams and wood floors"),
    image("main", "03-photo-03.jpg", "Bedroom with purple curtains and hardwood floors"),
    image("main", "04-photo-04.jpg", "Home office with a desk and file cabinet"),
    image("main", "05-photo-05.jpg", "Dining area with a wood table and chandelier"),
    image("main", "06-photo-06.jpg", "Room with a rocking chair and hardwood floors"),
    image("main", "07-photo-07.jpg", "Basement workshop with shelving and a staircase"),
    image("main", "08-photo-08.jpg", "Corner view of the home and driveway"),
  ],
};
