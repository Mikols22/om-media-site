import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/bath-gym-and-sauna-doylestown-zaveta";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/bath-gym-and-sauna-doylestown-zaveta/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/bath-gym-and-sauna-doylestown-zaveta.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "bath-gym-and-sauna-doylestown-zaveta",
  title: "Bath, Gym & Sauna — Doylestown",
  description:
    "A Zaveta Custom Homes wellness wing in Doylestown — a black and brass bath, a vaulted home gym under a painted ceiling, and a cedar sauna.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      date: "2023-09-25",
      source: { system: "hdphotohub", siteId: 1152983 },
    },
  ],

  locality: "Doylestown, PA",

  industries: ["commercial"],
  services: ["Interior photography", "Detail photography"],

  credits: [
    {
      name: "Travis Hutchison",
      role: "Builder",
      company: "Zaveta Custom Homes",
    },
  ],

  intro: [
    "This is a renovation built around looking after yourself: a dark bath with a line-drawing wallpaper and brushed brass fittings, a gym in a vaulted room with exposed beams, and a cedar sauna beside a steam shower.",
    "Each space has one strong idea, and the set follows it — the brass against black tile, the bold painted ceiling in the hall, the warm cedar against the white shower — with the gym shot wide to show the height.",
  ],

  images: [
    image("main", "01-bath.jpg", "The bath in black tile and line-drawing wallpaper"),
    image("main", "02-faucet.jpg", "A brushed brass faucet on black tile"),
    image("main", "03-shower.jpg", "The shower fittings in brushed brass"),
    image("main", "04-sconce.jpg", "A brass sconce on the wallpaper"),
    image("main", "05-hall.jpg", "The hall under a painted geometric ceiling"),
    image("main", "06-painted-ceiling.jpg", "The painted ceiling and its orange pendant"),
    image("main", "07-gym.jpg", "The home gym under exposed beams"),
    image("main", "08-gym-wide.jpg", "The gym from the far end"),
    image("main", "09-sauna.jpg", "The cedar sauna beside the steam shower"),
    image("main", "10-sauna-interior.jpg", "Inside the cedar sauna"),
  ],
};
