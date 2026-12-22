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
    "Event photography of awards dinners and agent gatherings for Kurfiss Sotheby's International Realty in the Philadelphia area, including Jericho National Golf Club and a Center City high-rise, photographed by OM Media.",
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
    "OM Media photographed Kurfiss Sotheby's International Realty events in 2023, 2024 and 2025.",
    "The photos capture crystal awards, speakers at the podium, honorees posing together, packed presentation rooms, catered spreads and a high-rise venue with city views.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Rows of crystal award trophies on a table"),
    image("main", "02-photo-02.jpg", "Speaker at a podium addressing a seated audience"),
    image("main", "03-photo-03.jpg", "Catered sandwich platter with a printed menu card"),
    image("main", "04-photo-04.jpg", "Guests talking and gesturing in a bright event room"),
    image("main", "05-photo-05.jpg", "Speaker at a podium in front of a projection screen"),
    image("main", "06-photo-06.jpg", "Group of honorees posing together in front of a screen"),
    image("main", "07-photo-07.jpg", "Three honorees standing together at the awards event"),
    image("main", "08-photo-08.jpg", "Award recipients posing with a crystal award"),
    image("s1329515", "01-photo-01.jpg", "Portrait of a guest in a dark suit"),
    image("s1329515", "02-photo-02.jpg", "Guest in a suit standing in a wood-paneled room"),
    image("s1329515", "03-photo-03.jpg", "Award presentation in front of a projection screen"),
    image("s1329515", "04-photo-04.jpg", "Group photo of honorees in a wood-paneled room"),
    image("s1329515", "05-photo-05.jpg", "Catered buffet table with platters of sandwiches"),
    image("s1329515", "06-photo-06.jpg", "Speaker at a lectern in a library-style room"),
    image("s1329515", "07-photo-07.jpg", "Guest seated at a table in a warmly lit room"),
    image("s1329515", "08-photo-08.jpg", "Two guests posing together in a wood-paneled room"),
    image("s949004", "01-photo-01.jpg", "Agents mingling and talking at a standing gathering"),
    image("s949004", "02-photo-02.jpg", "Full room of attendees seated for a presentation"),
    image("s949004", "03-photo-03.jpg", "Crowded audience seated in a bright meeting space"),
    image("s949004", "04-photo-04.jpg", "Presenter in a blue blazer raising a hand while speaking"),
    image("s949004", "05-photo-05.jpg", "Audience watching a presenter beside a screen and plants"),
    image("s949004", "06-photo-06.jpg", "High-rise window view of the city skyline"),
    image("s949004", "07-photo-07.jpg", "Agents touring a staged bedroom in a high-rise residence"),
    image("s949004", "08-photo-08.jpg", "Two guests posing beside a framed artwork and plant"),
  ],
};
