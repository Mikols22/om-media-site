import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/none-such-farm-market-doylestown";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/none-such-farm-market-doylestown/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/none-such-farm-market-doylestown.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project null. */
export const project: Project = {
  slug: "none-such-farm-market-doylestown",
  title: "None Such Farm Market",
  description:
    "The retail market on York Road — the produce wall, the butcher case, the bakery boxes and the merch. A second shoot for None Such Farms, after the farmhouse in Buckingham.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      date: "2026-02-26",
      source: { system: "hdphotohub", siteId: 2841071 },
    },
  ],

  locality: "Doylestown, PA",

  industries: ["commercial"],
  services: ["Brand photography", "Detail photography", "Interior photography"],

  credits: [
    {
      name: "None Such Farms",
      role: "Client",
    },
  ],

  intro: [
    "A food market is a colour problem before it is anything else. The floors are terracotta, the overhead light is fluorescent and every case throws its own cast — warm over the bakery, cold over the meat, green off the produce misters. Shot flat it all goes muddy and the vegetables stop looking fresh, which is the only thing the pictures have to do.",
    "So the wides are balanced to the floor and the detail frames are balanced to the food, and the two sets are never asked to match. Tomatoes read red, beef reads red, and they are not the same red.",
    "The rest is inventory: carrots in a bunch, pies in their boxes, honey on a wooden counter, a hoodie with the farm's mark on it. Those are the frames a market actually uses, week after week, long after the wides have been seen.",
  ],

  images: [
    image("main", "01-produce-wall.jpg", "The produce wall running the length of the market"),
    image("main", "02-aisle.jpg", "Down the aisle past the refrigerated cases"),
    image("main", "03-deli-case.jpg", "The deli case"),
    image("main", "04-butcher-case.jpg", "Cuts laid out in the butcher case"),
    image("main", "05-bakery-boxes.jpg", "Pies boxed on the bakery shelf"),
    image("main", "06-tomatoes.jpg", "Heirloom tomatoes in the tray"),
    image("main", "07-carrots.jpg", "Carrots bunched beside the greens"),
    image("main", "08-merch.jpg", "The farm's mark on a hoodie"),
    image("main", "09-honey.jpg", "A jar of honey on the counter"),
    image("main", "10-eggs.jpg", "Eggs in the cooler"),
  ],
};
