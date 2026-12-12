import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/soapstone-kitchen-new-hope";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/soapstone-kitchen-new-hope/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/soapstone-kitchen-new-hope.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project cmo7zm9r60001l804z4n61zbm. */
export const project: Project = {
  slug: "soapstone-kitchen-new-hope",
  title: "A Soapstone Kitchen — New Hope",
  description:
    "A kitchen in oak, soapstone and unlacquered brass in New Hope, photographed for Salem Point Designs — the room, the details, and the designers working in it.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      date: "2026-05-22",
      source: { system: "crm", projectId: "cmo7zm9r60001l804z4n61zbm" },
    },
  ],

  locality: "New Hope, PA",

  industries: ["interior-design", "lifestyle"],
  services: ["Interior photography", "Detail photography", "Brand photography"],

  credits: [
    {
      name: "Brittany Higgins",
      role: "Interior Designer",
      company: "Salem Point Designs",
    },
  ],

  intro: [
    "Three shoots in one day, which is what a designer's brand shoot actually is. The room has to be photographed clean, the details have to be photographed close, and the designers have to be photographed in it without the whole thing turning into a stock photograph.",
    "Soapstone is the reason for the close frames. It reads as flat grey in a wide shot and only shows its figure at arm's length, against brass, so the pot filler and the tap get frames of their own.",
    "The powder room is the opposite argument — dark floral paper, a brass sconce, a green glass pendant. A small room is where a designer can commit to something, and it photographs better than any amount of white.",
    "The frames with the designers in them come last on the page deliberately. The work earns the attention first; then you meet the people who did it.",
  ],

  images: [
    image("main", "01-island-stools.jpg", "The island and its stools"),
    image("main", "02-range-hood.jpg", "The range under its hood"),
    image("main", "03-kitchen-wide.jpg", "The kitchen, wide"),
    image("main", "04-farmhouse-sink.jpg", "The farmhouse sink set into oak"),
    image("main", "05-pot-filler.jpg", "The brass pot filler on soapstone"),
    image("main", "06-brass-tap.jpg", "The brass tap"),
    image("main", "07-butlers-pantry.jpg", "The butler's pantry"),
    image("main", "08-powder-room.jpg", "The powder room in floral paper"),
    image("main", "09-brass-sconce.jpg", "A brass sconce against the wallpaper"),
    image("main", "10-green-pendant.jpg", "The green glass pendant"),
    image("main", "11-drawer-pull.jpg", "A drawer pull"),
    image("main", "12-white-against-green.jpg", "White cabinetry against green"),
    image("main", "13-designers-at-work.jpg", "The designers in the finished kitchen"),
    image("main", "14-designers-island.jpg", "At the island"),
  ],
};
