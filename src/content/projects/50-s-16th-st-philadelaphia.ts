import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/50-s-16th-st-philadelaphia";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/50-s-16th-st-philadelaphia/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/50-s-16th-st-philadelaphia.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "50-s-16th-st-philadelaphia",
  title: "50 S. 16th St., Philadelphia",
  description:
    "Real estate photography of a high-rise condominium at 50 S. 16th St. with skyline views in Center City Philadelphia, PA, listed by Reda Akbil of Compass and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "March 2024",
      date: "2024-03-04",
      source: { system: "hdphotohub", siteId: 1345358 },
    },
  ],

  address: "50 S. 16th St., Philadelaphia, PA",
  locality: "Philadelaphia, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Reda Akbil-Compass",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 50 S. 16th St. in March 2024.",
    "The photos show the tower against the city skyline, an open unit with dark wood floors and floor-to-ceiling windows, a marble bath and the building's polished lobby, lounge and amenity spaces.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "High-rise tower in the Philadelphia skyline"),
    image("main", "02-photo-02.jpg", "Open kitchen and pantry with city-view windows"),
    image("main", "03-photo-03.jpg", "Living area with dark wood floors and floor-to-ceiling windows"),
    image("main", "04-photo-04.jpg", "Laundry closet with a stacked washer and dryer"),
    image("main", "05-photo-05.jpg", "Marble bathroom with a glass shower"),
    image("main", "06-photo-06.jpg", "Building corridor with a decorative ceiling"),
    image("main", "07-photo-07.jpg", "Amenity lounge with a television and modern furnishings"),
    image("main", "08-photo-08.jpg", "Bright studio space with a guitar and desk"),
  ],
};
