import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/a-home-in-philadelphia-september-2024";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/a-home-in-philadelphia-september-2024/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/a-home-in-philadelphia-september-2024.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "a-home-in-philadelphia-september-2024",
  title: "A Warm Fireside Condo — Philadelphia",
  description:
    "Real estate photography of a bright condominium in a brick building in Philadelphia, PA, with a fireplace living room and wood floors, photographed by OM Media.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "September 2024",
      date: "2024-09-30",
      source: { system: "hdphotohub", siteId: 1749484 },
    },
  ],

  locality: "Philadelphia, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],


  intro: [
    "OM Media photographed this Philadelphia condo in September 2024.",
    "The photos show a cozy living room with a fireplace, a bedroom with tall windows, a kitchen with cherry cabinets and granite counters, refreshed baths and the handsome brick building outside.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Living room with a fireplace, leather chairs and wood floors"),
    image("main", "02-photo-02.jpg", "Bedroom with gray bedding and tall white windows"),
    image("main", "03-photo-03.jpg", "Powder room with an oval mirror and pedestal sink"),
    image("main", "04-photo-04.jpg", "Kitchen with cherry cabinets, granite counters and a double sink"),
    image("main", "05-photo-05.jpg", "Dining area with a dark wood table and wood floors"),
    image("main", "06-photo-06.jpg", "Bathroom with a white vanity and towels"),
    image("main", "07-photo-07.jpg", "Entry with a white door and stair railing"),
    image("main", "08-photo-08.jpg", "Brick multi-story building on a city corner"),
  ],
};
