import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/shore-house-stone-harbor-outside-interiors";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/shore-house-stone-harbor-outside-interiors/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/shore-house-stone-harbor-outside-interiors.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "shore-house-stone-harbor-outside-interiors",
  title: "A Shore House in Blue — Stone Harbor",
  description:
    "Interiors by Outside Interiors in a Stone Harbor shore house — blue and white pattern, woven pendants, and a covered porch over the town.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      date: "2023-04-28",
      source: { system: "hdphotohub", siteId: 883836 },
    },
  ],

  locality: "Stone Harbor, NJ",

  industries: ["interior-design"],
  services: ["Interior photography", "Styling photography", "Detail photography"],

  credits: [
    {
      name: "Allison Morgan",
      role: "Interior Designer",
      company: "Outside Interiors",
    },
  ],

  intro: [
    "The scheme is blue and white with a lot of pattern — ikat wallpaper in the den, a tile fireplace wall, a printed vanity — kept from getting busy by plain white architecture and natural wood. The frames hold the pattern sharp and let the white rooms stay bright.",
    "A few small styling touches come up close — a sunburst mirror against the wallpaper, a woven pendant, a bowl of lemons on the counter — because those are the decisions a designer wants credit for.",
  ],

  images: [
    image("main", "01-great-room.jpg", "The great room under its vaulted ceiling"),
    image("main", "02-dining.jpg", "The dining table under woven pendants"),
    image("main", "03-den.jpg", "A den in grasscloth with a deep sofa"),
    image("main", "04-sunburst-mirror.jpg", "A sunburst mirror on blue wallpaper"),
    image("main", "05-fireplace.jpg", "A fireplace in blue patterned tile"),
    image("main", "06-vanity.jpg", "A printed navy vanity"),
    image("main", "07-pendant.jpg", "A woven pendant from below"),
    image("main", "08-porch.jpg", "The covered porch over the town"),
    image("main", "09-bedroom.jpg", "A bedroom in soft blue"),
    image("main", "10-tile-detail.jpg", "Blue pebble tile meeting white oak"),
  ],
};
