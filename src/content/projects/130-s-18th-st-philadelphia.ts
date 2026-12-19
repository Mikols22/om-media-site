import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/130-s-18th-st-philadelphia";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/130-s-18th-st-philadelphia/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/130-s-18th-st-philadelphia.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "130-s-18th-st-philadelphia",
  title: "130 S 18th St, Philadelphia",
  description:
    "A high-floor residence on Rittenhouse Square — a white kitchen, formal living and dining rooms, and views across the skyline by day and by night.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "May 2025",
      date: "2025-05-29",
      source: { system: "hdphotohub", siteId: 2246620 },
    },
    {
      id: "s584241",
      label: "May 2022",
      date: "2022-05-19",
      source: { system: "hdphotohub", siteId: 584241 },
    },
    {
      id: "s537704",
      label: "April 2022",
      date: "2022-04-20",
      source: { system: "hdphotohub", siteId: 537704 },
    },
    {
      id: "s504909",
      label: "March 2022",
      date: "2022-03-16",
      source: { system: "hdphotohub", siteId: 504909 },
    },
    {
      id: "s452682",
      date: "2022-02-28",
      source: { system: "hdphotohub", siteId: 452682 },
    },
  ],

  address: "130 S 18th St, Philadelphia, PA",
  locality: "Philadelphia, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Alon Seltzer",
      role: "Listing Agent",
    },
  ],

  intro: [
    "A condominium high above Rittenhouse Square, shot as much for the view as the rooms: towers by day, the square lit at night, and inside, a classic white kitchen and formal rooms in soft grey.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "130 S 18th St, Philadelphia — photo 1"),
    image("main", "02-photo-02.jpg", "130 S 18th St, Philadelphia — photo 2"),
    image("main", "03-photo-03.jpg", "130 S 18th St, Philadelphia — photo 3"),
    image("main", "04-photo-04.jpg", "130 S 18th St, Philadelphia — photo 4"),
    image("main", "05-photo-05.jpg", "130 S 18th St, Philadelphia — photo 5"),
    image("main", "06-photo-06.jpg", "130 S 18th St, Philadelphia — photo 6"),
    image("main", "07-photo-07.jpg", "130 S 18th St, Philadelphia — photo 7"),
    image("main", "08-photo-08.jpg", "130 S 18th St, Philadelphia — photo 8"),
    image("s584241", "01-photo-01.jpg", "130 S 18th St, Philadelphia — photo 1"),
    image("s584241", "02-photo-02.jpg", "130 S 18th St, Philadelphia — photo 2"),
    image("s584241", "03-photo-03.jpg", "130 S 18th St, Philadelphia — photo 3"),
    image("s584241", "04-photo-04.jpg", "130 S 18th St, Philadelphia — photo 4"),
    image("s584241", "05-photo-05.jpg", "130 S 18th St, Philadelphia — photo 5"),
    image("s584241", "06-photo-06.jpg", "130 S 18th St, Philadelphia — photo 6"),
    image("s584241", "07-photo-07.jpg", "130 S 18th St, Philadelphia — photo 7"),
    image("s584241", "08-photo-08.jpg", "130 S 18th St, Philadelphia — photo 8"),
    image("s537704", "01-photo-01.jpg", "130 S 18th St, Philadelphia — photo 1"),
    image("s537704", "02-photo-02.jpg", "130 S 18th St, Philadelphia — photo 2"),
    image("s537704", "03-photo-03.jpg", "130 S 18th St, Philadelphia — photo 3"),
    image("s537704", "04-photo-04.jpg", "130 S 18th St, Philadelphia — photo 4"),
    image("s537704", "05-photo-05.jpg", "130 S 18th St, Philadelphia — photo 5"),
    image("s537704", "06-photo-06.jpg", "130 S 18th St, Philadelphia — photo 6"),
    image("s537704", "07-photo-07.jpg", "130 S 18th St, Philadelphia — photo 7"),
    image("s537704", "08-photo-08.jpg", "130 S 18th St, Philadelphia — photo 8"),
    image("s504909", "01-photo-01.jpg", "130 S 18th St, Philadelphia — photo 1"),
    image("s504909", "02-photo-02.jpg", "130 S 18th St, Philadelphia — photo 2"),
    image("s504909", "03-photo-03.jpg", "130 S 18th St, Philadelphia — photo 3"),
    image("s504909", "04-photo-04.jpg", "130 S 18th St, Philadelphia — photo 4"),
    image("s504909", "05-photo-05.jpg", "130 S 18th St, Philadelphia — photo 5"),
    image("s504909", "06-photo-06.jpg", "130 S 18th St, Philadelphia — photo 6"),
    image("s504909", "07-photo-07.jpg", "130 S 18th St, Philadelphia — photo 7"),
    image("s504909", "08-photo-08.jpg", "130 S 18th St, Philadelphia — photo 8"),
    image("s452682", "01-view.jpg", "The skyline from the residence"),
    image("s452682", "02-dusk.jpg", "The city at dusk"),
    image("s452682", "03-square.jpg", "Rittenhouse Square at night"),
    image("s452682", "04-living-room.jpg", "The living room"),
    image("s452682", "05-living-room-view.jpg", "The living room and its windows"),
    image("s452682", "06-sitting-room.jpg", "The sitting room"),
    image("s452682", "07-dining.jpg", "The dining room"),
    image("s452682", "08-kitchen.jpg", "The kitchen"),
    image("s452682", "09-kitchen-island.jpg", "The kitchen island"),
    image("s452682", "10-square-day.jpg", "The square from above"),
  ],
};
