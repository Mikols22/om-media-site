import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/events-kurfiss-sothebys";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/events-kurfiss-sothebys/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/events-kurfiss-sothebys.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "events-kurfiss-sothebys",
  title: "Agent Events — Kurfiss Sotheby's International Realty",
  description:
    "Awards dinners and agent events for Kurfiss Sotheby's — at Jericho National Golf Club, in Newtown Square and in a Center City high-rise.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "February 2025",
      date: "2025-02-05",
      source: { system: "hdphotohub", siteId: 1940088 },
    },
    {
      id: "s1329515",
      label: "March 2024",
      date: "2024-03-05",
      source: { system: "hdphotohub", siteId: 1329515 },
    },
    {
      id: "s949004",
      label: "May 2023",
      date: "2023-05-02",
      source: { system: "hdphotohub", siteId: 949004 },
    },
  ],

  locality: "Philadelphia, PA",

  industries: ["events", "real-estate"],
  services: ["Event photography"],

  credits: [
    {
      name: "Kurfiss Sotheby's International Realty",
      role: "Client",
    },
  ],

  intro: [
    "Brokerage events are as much about the people as the venue: the award winners on stage, the presenters, the table settings and the crowd. These cover three of Kurfiss's agent gatherings over two years.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Agent Events — Kurfiss Sotheby's International Realty — photo 1"),
    image("main", "02-photo-02.jpg", "Agent Events — Kurfiss Sotheby's International Realty — photo 2"),
    image("main", "03-photo-03.jpg", "Agent Events — Kurfiss Sotheby's International Realty — photo 3"),
    image("main", "04-photo-04.jpg", "Agent Events — Kurfiss Sotheby's International Realty — photo 4"),
    image("main", "05-photo-05.jpg", "Agent Events — Kurfiss Sotheby's International Realty — photo 5"),
    image("main", "06-photo-06.jpg", "Agent Events — Kurfiss Sotheby's International Realty — photo 6"),
    image("main", "07-photo-07.jpg", "Agent Events — Kurfiss Sotheby's International Realty — photo 7"),
    image("main", "08-photo-08.jpg", "Agent Events — Kurfiss Sotheby's International Realty — photo 8"),
    image("s1329515", "01-photo-01.jpg", "Agent Events — Kurfiss Sotheby's International Realty — photo 1"),
    image("s1329515", "02-photo-02.jpg", "Agent Events — Kurfiss Sotheby's International Realty — photo 2"),
    image("s1329515", "03-photo-03.jpg", "Agent Events — Kurfiss Sotheby's International Realty — photo 3"),
    image("s1329515", "04-photo-04.jpg", "Agent Events — Kurfiss Sotheby's International Realty — photo 4"),
    image("s1329515", "05-photo-05.jpg", "Agent Events — Kurfiss Sotheby's International Realty — photo 5"),
    image("s1329515", "06-photo-06.jpg", "Agent Events — Kurfiss Sotheby's International Realty — photo 6"),
    image("s1329515", "07-photo-07.jpg", "Agent Events — Kurfiss Sotheby's International Realty — photo 7"),
    image("s1329515", "08-photo-08.jpg", "Agent Events — Kurfiss Sotheby's International Realty — photo 8"),
    image("s949004", "01-photo-01.jpg", "Agent Events — Kurfiss Sotheby's International Realty — photo 1"),
    image("s949004", "02-photo-02.jpg", "Agent Events — Kurfiss Sotheby's International Realty — photo 2"),
    image("s949004", "03-photo-03.jpg", "Agent Events — Kurfiss Sotheby's International Realty — photo 3"),
    image("s949004", "04-photo-04.jpg", "Agent Events — Kurfiss Sotheby's International Realty — photo 4"),
    image("s949004", "05-photo-05.jpg", "Agent Events — Kurfiss Sotheby's International Realty — photo 5"),
    image("s949004", "06-photo-06.jpg", "Agent Events — Kurfiss Sotheby's International Realty — photo 6"),
    image("s949004", "07-photo-07.jpg", "Agent Events — Kurfiss Sotheby's International Realty — photo 7"),
    image("s949004", "08-photo-08.jpg", "Agent Events — Kurfiss Sotheby's International Realty — photo 8"),
  ],
};
