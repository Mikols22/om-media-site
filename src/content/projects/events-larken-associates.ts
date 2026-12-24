import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/events-larken-associates";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/events-larken-associates/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/events-larken-associates.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "events-larken-associates",
  title: "Events — Larken Associates",
  description:
    "Event photography for Larken Associates by OM Media — holiday parties in Bethlehem, PA with live music, giveaways and dancing, plus the summer company picnic, from 2024 to 2026.",
  type: "Commercial",

  shoots: [
    {
      id: "crm-2026-12",
      label: "December 2026",
      date: "2026-12-17",
      source: { system: "crm", projectId: "cmtuicuq70001jz04ez9wqob5" },
    },
    {
      id: "main",
      label: "December 2025",
      date: "2025-12-18",
      source: { system: "hdphotohub", siteId: 2696909 },
    },
    {
      id: "s2397374",
      label: "July 2025",
      date: "2025-07-24",
      source: { system: "hdphotohub", siteId: 2397374 },
    },
    {
      id: "s1890508",
      label: "December 2024",
      date: "2024-12-12",
      source: { system: "hdphotohub", siteId: 1890508 },
    },
  ],

  locality: "Bethlehem, PA",

  industries: ["events", "commercial"],
  services: ["Event photography"],

  credits: [
    {
      name: "Larken Associates",
      role: "Client",
    },
  ],

  intro: [
    "OM Media has covered Larken Associates’ company events since 2024, most recently the December 2026 holiday party in the Blast Furnace Room at SteelStacks in Bethlehem.",
    "The sets move from the decorated hall, live band and gift giveaways to a packed dance floor, and from festive holiday parties to the summer picnic under the tent.",
  ],

  images: [
    image("crm-2026-12", "01-photo-01.jpg", "Entrance to the Blast Furnace Room with a lit Christmas tree, poinsettias and gold balloons"),
    image("crm-2026-12", "02-photo-02.jpg", "The decorated event hall with orange steel beams, hanging ornaments and cocktail tables before guests arrive"),
    image("crm-2026-12", "03-photo-03.jpg", "A singer and guitarists from the live band performing at the holiday party"),
    image("crm-2026-12", "04-photo-04.jpg", "Guests mingling with drinks beneath a green and gold balloon garland"),
    image("crm-2026-12", "05-photo-05.jpg", "Stacks of wrapped holiday gifts in red and festive paper"),
    image("crm-2026-12", "06-photo-06.jpg", "Plated hors d'oeuvres of steak over golden fries on a wooden buffet"),
    image("crm-2026-12", "07-photo-07.jpg", "A group of colleagues in holiday attire posing together with drinks"),
    image("crm-2026-12", "08-photo-08.jpg", "The whole Larken Associates team gathered for a group photo in the hall"),
    image("crm-2026-12", "09-photo-09.jpg", "A guest receives a wrapped gift on stage during the holiday giveaway"),
    image("crm-2026-12", "10-photo-10.jpg", "A crowded dance floor of guests dancing under the hanging ornaments"),
    image("main", "01-photo-01.jpg", "Holiday party in a warm venue with a stage"),
    image("main", "02-photo-02.jpg", "Guests chatting at a table"),
    image("main", "03-photo-03.jpg", "Guest dancing at the holiday party"),
    image("main", "04-photo-04.jpg", "Party guests at a festive table"),
    image("main", "05-photo-05.jpg", "Guests dancing to the band"),
    image("main", "06-photo-06.jpg", "Guests in party dresses celebrating"),
    image("main", "07-photo-07.jpg", "Group of guests laughing together"),
    image("main", "08-photo-08.jpg", "Dance floor at the holiday party"),
    image("s2397374", "01-photo-01.jpg", "Guests under the picnic tent"),
    image("s2397374", "02-photo-02.jpg", "Band playing at the summer picnic"),
    image("s2397374", "03-photo-03.jpg", "Guests by the stage"),
    image("s2397374", "04-photo-04.jpg", "Guest at the picnic"),
    image("s2397374", "05-photo-05.jpg", "Families under the tent"),
    image("s2397374", "06-photo-06.jpg", "Coworkers smiling at the picnic"),
    image("s2397374", "07-photo-07.jpg", "Open field and hills beyond the picnic"),
    image("s2397374", "08-photo-08.jpg", "Group photo outside the tent"),
    image("s1890508", "01-photo-01.jpg", "Couple posing at the holiday party"),
    image("s1890508", "02-photo-02.jpg", "Guest on the dance floor"),
    image("s1890508", "03-photo-03.jpg", "Party under string lights"),
    image("s1890508", "04-photo-04.jpg", "Guests celebrating in red and black"),
    image("s1890508", "05-photo-05.jpg", "Coworkers posing for a group photo"),
    image("s1890508", "06-photo-06.jpg", "Dance floor full of guests"),
    image("s1890508", "07-photo-07.jpg", "Team group photo at the party"),
    image("s1890508", "08-photo-08.jpg", "Speaker addressing the room"),
  ],
};
