import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/818-w-callowhill-st-perkasie";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/818-w-callowhill-st-perkasie/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/818-w-callowhill-st-perkasie.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "818-w-callowhill-st-perkasie",
  title: "818 W Callowhill St, Perkasie",
  description:
    "Real estate photography of 818 W Callowhill St, a colonial with a stone fireplace, a stone patio and a wooded yard in Perkasie, PA, listed by Jason Katz and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "April 2025",
      date: "2025-04-30",
      source: { system: "hdphotohub", siteId: 2157017 },
    },
  ],

  address: "818 W Callowhill St, Perkasie, PA",
  locality: "Perkasie, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Jason Katz",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 818 W Callowhill St in Perkasie in April 2025.",
    "The photos show the colonial on a green lawn, a living room with a floor-to-ceiling stone fireplace, a dining room with a wrought-iron chandelier, a stone patio and a covered side porch.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Colonial home on a green lawn with mature trees"),
    image("main", "02-photo-02.jpg", "Living room with a floor-to-ceiling stone fireplace"),
    image("main", "03-photo-03.jpg", "Dining room with a wood table and iron chandelier"),
    image("main", "04-photo-04.jpg", "Stone patio with outdoor seating and trees beyond"),
    image("main", "05-photo-05.jpg", "Room with grey carpet, a ceiling fan and two windows"),
    image("main", "06-photo-06.jpg", "Covered porch with red shutters and a hanging fern"),
    image("main", "07-photo-07.jpg", "Shed in the wooded backyard"),
    image("main", "08-photo-08.jpg", "Bathroom with a soaking tub and red window shade"),
  ],
};
