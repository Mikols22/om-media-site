import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/kitchen-newtown-239-ridge";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/kitchen-newtown-239-ridge/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/kitchen-newtown-239-ridge.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "kitchen-newtown-239-ridge",
  title: "A Statement Kitchen — Newtown",
  description:
    "Interior photography of a statement kitchen and spa-style baths in Newtown, PA, built by Zaveta Custom Homes with cabinetry by Bucks County Cabinetry, photographed by OM Media.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "February 2024",
      date: "2024-02-28",
      source: { system: "hdphotohub", siteId: 1336673 },
    },
    {
      id: "s1275438",
      label: "January 2024",
      date: "2024-01-23",
      source: { system: "hdphotohub", siteId: 1275438 },
    },
    {
      id: "s1146382",
      label: "September 2023",
      date: "2023-09-25",
      source: { system: "hdphotohub", siteId: 1146382 },
    },
  ],

  locality: "Newtown, PA",

  industries: ["commercial", "interior-design"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Zaveta Custom Homes",
      role: "Builder",
    },
    {
      name: "Bucks County Cabinetry & Design",
      role: "Cabinetmaker",
    },
  ],

  intro: [
    "OM Media photographed this Newtown home in September 2023, January 2024 and February 2024.",
    "The photos show a marble waterfall island framed by black and natural wood cabinetry, tall windows, a professional range, a vaulted great room with a fireplace, a walk-in closet and baths with freestanding tubs and gold fixtures.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Bathroom with a freestanding tub, wood vanity and gold fixtures"),
    image("main", "02-photo-02.jpg", "Wood vanity with an arched mirror"),
    image("main", "03-photo-03.jpg", "Bath with a freestanding tub beside a glass shower"),
    image("main", "04-photo-04.jpg", "Makeup vanity with a mirror and chair"),
    image("main", "05-photo-05.jpg", "Glass shower with gold fixtures"),
    image("main", "06-photo-06.jpg", "Floating vanity with a lit mirror"),
    image("main", "07-photo-07.jpg", "Dark tiled shower with a niche"),
    image("main", "08-photo-08.jpg", "Powder room with dark stone walls"),
    image("s1275438", "01-photo-01.jpg", "Kitchen with a long island and seating beneath tall windows"),
    image("s1275438", "02-photo-02.jpg", "Marble waterfall island framed by black cabinetry"),
    image("s1275438", "03-photo-03.jpg", "Marble island and black built-ins with open shelving"),
    image("s1275438", "04-photo-04.jpg", "Built-in refrigerator beside dark cabinets"),
    image("s1275438", "05-photo-05.jpg", "Professional range beneath a dark hood"),
    image("s1275438", "06-photo-06.jpg", "Dining table beneath a chandelier beside the kitchen"),
    image("s1275438", "07-photo-07.jpg", "Black cabinetry with a built-in wine fridge"),
    image("s1275438", "08-photo-08.jpg", "Kitchen with a wood hood and marble counters"),
    image("s1146382", "01-photo-01.jpg", "Home office with a dark wood desk"),
    image("s1146382", "02-photo-02.jpg", "Lounge with a round table and mural wall"),
    image("s1146382", "03-photo-03.jpg", "Vaulted great room with a fireplace and arched windows"),
    image("s1146382", "04-photo-04.jpg", "Built-in cabinet beside a window"),
    image("s1146382", "05-photo-05.jpg", "Paneled wood double doors"),
    image("s1146382", "06-photo-06.jpg", "Close-up of marble countertop and drawer pulls"),
    image("s1146382", "07-photo-07.jpg", "Walk-in closet with shoe shelving and glass doors"),
    image("s1146382", "08-photo-08.jpg", "Kitchen with dark lower cabinets and a view to the dining room"),
  ],
};
