import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/an-apartment-community-hillsborough";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/an-apartment-community-hillsborough/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/an-apartment-community-hillsborough.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project cmnnbun1n02pp3mnpgnhjogcm. */
export const project: Project = {
  slug: "an-apartment-community-hillsborough",
  title: "An Apartment Community at Twilight — Hillsborough",
  description:
    "Twilight drone and architectural photography of a luxury apartment community in Hillsborough Township, NJ — lit pool courtyard, townhome rows and resident amenities.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "July 2026",
      date: "2026-07-14",
      source: { system: "crm", projectId: "cmnnbun1n02pp3mnpgnhjogcm" },
    },
  ],

  locality: "Hillsborough Township, NJ",

  industries: ["commercial", "architecture", "communities-multi-family"],
  services: ["Twilight photography", "Drone photography"],

  credits: [
    {
      name: "Larken Associates",
      role: "Developer",
    },
  ],

  intro: [
    "OM Media photographed this Hillsborough community at dusk in July 2026, timing the flight to the few minutes when the sky and the lit windows balance.",
    "The set covers the resort-style pool, the clubhouse terrace and the neighbourhood from above, made for the property’s leasing and marketing.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Aerial twilight view of the apartment community and lit pool"),
    image("main", "02-photo-02.jpg", "Drone view over the pool courtyard at dusk"),
    image("main", "03-photo-03.jpg", "Clubhouse terrace glowing at twilight"),
    image("main", "04-photo-04.jpg", "Wide aerial of the community at sunset"),
    image("main", "05-photo-05.jpg", "Pool deck and townhomes lit at dusk from above"),
    image("main", "06-photo-06.jpg", "Balcony view over the courtyard at twilight"),
    image("main", "07-photo-07.jpg", "Pool courtyard with lounge chairs at dusk"),
    image("main", "08-photo-08.jpg", "Resident pool surrounded by townhomes at twilight"),
    image("main", "09-photo-09.jpg", "Ground-level view of the pool and buildings"),
    image("main", "10-photo-10.jpg", "Covered patio with dining tables beside the pool"),
  ],
};
