import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/hilltop-site-newtown-zaveta";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/hilltop-site-newtown-zaveta/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/hilltop-site-newtown-zaveta.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "hilltop-site-newtown-zaveta",
  title: "A Hilltop Homesite — Newtown",
  description:
    "Aerial photography of a hilltop homesite with a pond, open meadow and river valley views in Newtown, PA, captured before construction for Zaveta Custom Homes by OM Media.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "January 2021",
      date: "2021-01-20",
      source: { system: "hdphotohub", siteId: 200134 },
    },
  ],

  locality: "Newtown, PA",

  industries: ["commercial"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Zaveta Custom Homes",
      role: "Builder",
    },
  ],

  intro: [
    "OM Media photographed this Newtown homesite for Zaveta Custom Homes in January 2021, before construction began.",
    "Drone views show the outlined parcel, its pond and woodland, the neighbouring golf course and long views over the river valley.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Aerial view of the pond and wooded land on the site"),
    image("main", "02-photo-02.jpg", "Aerial view across the pond toward rolling countryside"),
    image("main", "03-photo-03.jpg", "Wide aerial view over the valley and neighbouring homes"),
    image("main", "04-photo-04.jpg", "Aerial view with the building parcel outlined in red beside a golf course"),
    image("main", "05-photo-05.jpg", "High aerial view of the river winding through the valley"),
    image("main", "06-photo-06.jpg", "Overhead view of meadow and trees on the site"),
    image("main", "07-photo-07.jpg", "Ground-level view across the pond"),
    image("main", "08-photo-08.jpg", "Bare trees and meadow on the homesite"),
  ],
};
