import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/apartments-reading-larken";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/apartments-reading-larken/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/apartments-reading-larken.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "apartments-reading-larken",
  title: "A Renovated Apartment Building — Reading",
  description:
    "Multifamily photography of a renovated Larken Associates apartment building in Reading, PA — a modern lobby lounge, co-working space, package room and aerial views.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "November 2023",
      date: "2023-11-14",
      source: { system: "hdphotohub", siteId: 1193641 },
    },
  ],

  locality: "Reading, PA",

  industries: ["commercial", "communities-multi-family"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Larken Associates",
      role: "Developer",
    },
  ],

  intro: [
    "OM Media photographed this Reading community for Larken Associates.",
    "A smart package locker, a leather-and-wood lobby lounge, a game lounge with orange accents and a bright co-working room show the amenities residents come for.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Smart package locker in the lobby"),
    image("main", "02-photo-02.jpg", "Lobby lounge with leather sofas and art"),
    image("main", "03-photo-03.jpg", "Resident lounge with orange chairs and a TV wall"),
    image("main", "04-photo-04.jpg", "Glass-walled office off the lobby"),
    image("main", "05-photo-05.jpg", "Coffee bar with a window counter"),
    image("main", "06-photo-06.jpg", "Brick apartment building on a sunny day"),
    image("main", "07-photo-07.jpg", "Co-working room with teal chairs"),
    image("main", "08-photo-08.jpg", "Aerial view of the apartments among autumn trees"),
  ],
};
