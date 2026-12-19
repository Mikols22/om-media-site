import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/100-w-bridge-st-new-hope";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/100-w-bridge-st-new-hope/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/100-w-bridge-st-new-hope.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "100-w-bridge-st-new-hope",
  title: "100 W Bridge St, New Hope",
  description:
    "A renovated brick house in New Hope a few blocks from the river — a white kitchen with a black island, a sunroom, and sunset over the Delaware.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      date: "2025-10-13",
      source: { system: "hdphotohub", siteId: 2586190 },
    },
    {
      id: "s1857700",
      label: "November 2024",
      date: "2024-11-27",
      source: { system: "hdphotohub", siteId: 1857700 },
    },
  ],

  address: "100 W Bridge St, New Hope, PA",
  locality: "New Hope, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Denise Edelblut",
      role: "Listing Agent",
    },
  ],

  intro: [
    "The location is a big part of the value, so the aerials at sunset show the town, the river and the bridge to Lambertville. The house itself is newly renovated — a bright kitchen with a black island, a sunroom, and white baths — and shot to match its fresh finish.",
  ],

  images: [
    image("main", "01-dusk.jpg", "The house at dusk"),
    image("main", "02-front.jpg", "The brick and shingle front"),
    image("main", "03-river.jpg", "The Delaware and the bridge at sunset"),
    image("main", "04-living-room.jpg", "The living room and fireplace"),
    image("main", "05-sunroom.jpg", "The sunroom"),
    image("main", "06-kitchen.jpg", "The kitchen and island"),
    image("main", "07-primary-bedroom.jpg", "The primary bedroom"),
    image("main", "08-bath.jpg", "The primary bath"),
    image("main", "09-garage.jpg", "The brick garage"),
    image("s1857700", "01-photo-01.jpg", "100 W Bridge St, New Hope — photo 1"),
    image("s1857700", "02-photo-02.jpg", "100 W Bridge St, New Hope — photo 2"),
    image("s1857700", "03-photo-03.jpg", "100 W Bridge St, New Hope — photo 3"),
    image("s1857700", "04-photo-04.jpg", "100 W Bridge St, New Hope — photo 4"),
    image("s1857700", "05-photo-05.jpg", "100 W Bridge St, New Hope — photo 5"),
    image("s1857700", "06-photo-06.jpg", "100 W Bridge St, New Hope — photo 6"),
    image("s1857700", "07-photo-07.jpg", "100 W Bridge St, New Hope — photo 7"),
    image("s1857700", "08-photo-08.jpg", "100 W Bridge St, New Hope — photo 8"),
  ],
};
