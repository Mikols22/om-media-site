import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/village-handcrafted-cabinetry-lansdale";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/village-handcrafted-cabinetry-lansdale/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/village-handcrafted-cabinetry-lansdale.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "village-handcrafted-cabinetry-lansdale",
  title: "Village Handcrafted Cabinetry — Lansdale",
  description:
    "A cabinetmaker's brand shoot in two parts — the showroom where kitchens are sold, and the shop floor in Lansdale where they are built.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "The shop",
      date: "2025-10-23",
      source: { system: "hdphotohub", siteId: 2424734 },
    },
    {
      id: "shoot-2",
      label: "The showroom",
      date: "2024-12-20",
      source: { system: "hdphotohub", siteId: 1887151 },
    },
  ],

  locality: "Lansdale, PA",

  industries: ["commercial"],
  services: ["Brand photography", "Headshots", "Showroom photography", "Detail photography"],

  credits: [
    {
      name: "Village Handcrafted Cabinetry",
      role: "Client",
    },
  ],

  intro: [
    "Cabinetry is bought in a showroom and made in a factory, and most cabinet companies only ever show the first. This set shows both, because the shop is the argument: the CNC router, the edge-bander, the spray booth and the people sanding a drawer box by hand are why the drawer in the showroom closes the way it does.",
    "The showroom half was shot a year earlier and is lit like a finished kitchen — marble, brass, a bar finished in black. The shop half is shot like reportage, with the team at work rather than posed, and the owners and staff photographed in front of the showroom lights so the portraits and the product share a look.",
  ],

  images: [
    image("main", "01-owners.jpg", "The owners in front of the showroom lights"),
    image("main", "02-showroom-meeting.jpg", "Talking a client through finishes at the showroom table"),
    image("main", "03-door-samples.jpg", "Going through door samples with clients"),
    image("main", "04-crafted-to-last.jpg", "The Crafted to Last sign painted on the shop wall"),
    image("main", "05-table-saw.jpg", "Two cabinetmakers working at the table saw"),
    image("main", "06-cnc-router.jpg", "The CNC router on the shop floor"),
    image("main", "07-edge-bander.jpg", "Setting up the edge-bander"),
    image("main", "08-bench-work.jpg", "Assembling panels at the bench"),
    image("main", "09-sanding.jpg", "Sanding a cabinet box by hand"),
    image("main", "10-spray-booth.jpg", "Spraying finish onto a cabinet panel"),
    image("shoot-2", "01-showroom-kitchen.jpg", "White showroom kitchen with brass pendants and a dark island"),
    image("shoot-2", "02-showroom-bar.jpg", "A bar display finished in black with leather stools"),
    image("shoot-2", "03-drawer-detail.jpg", "Fluted drawer fronts and a brass pull, the drawer open"),
    image("shoot-2", "04-sample-wall.jpg", "The wall of door samples under timber beams"),
    image("shoot-2", "05-hardware-wall.jpg", "Boards of cabinet hardware"),
    image("shoot-2", "06-vanity-display.jpg", "An arched oak cabinet beside a vanity display"),
  ],
};
