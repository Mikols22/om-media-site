import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/465-e-state-st-doylestown";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/465-e-state-st-doylestown/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/465-e-state-st-doylestown.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project cmo041is20008l204fu687rgb. */
export const project: Project = {
  slug: "465-e-state-st-doylestown",
  title: "465 E State St, Doylestown",
  description:
    "A restored stone farmhouse on East State Street — Morris papers, brass bridge taps, a walled kitchen garden and a pool behind the stone.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      date: "2026-05-02",
      source: { system: "crm", projectId: "cmo041is20008l204fu687rgb" },
    },
  ],

  address: "465 E State St, Doylestown, PA",
  locality: "Doylestown, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Caryn Black",
      role: "Listing Agent",
      company: "B&B Luxury Properties",
    },
  ],

  intro: [
    "Stone, lime render and a standing-seam roof, restored rather than modernised. Inside, the original walls are left exposed where they should be and papered where they shouldn't — William Morris in the places that take it, white everywhere else.",
    "The fittings are the giveaway that this was done properly: a farmhouse sink with a brass bridge tap, a floor-standing tap at the tub, latches rather than handles.",
    "Outside there is a pool set behind the stone and a walled kitchen garden in full growth. Shot in early May.",
  ],

  images: [
    image("main", "01-house-from-drive.jpg", "The stone farmhouse seen from the gravel drive"),
    image("main", "02-pool.jpg", "The pool set behind the stone with the house beyond"),
    image("main", "03-kitchen-beams.jpg", "White kitchen with reclaimed beams and rattan stools at the island"),
    image("main", "04-kitchen-shelving.jpg", "The kitchen range wall with open timber shelving above"),
    image("main", "05-living-stone.jpg", "Living room with exposed stone and a beamed ceiling"),
    image("main", "06-stone-wall-console.jpg", "A console and candles against the bare stone wall"),
    image("main", "07-farmhouse-sink.jpg", "Farmhouse sink and brass bridge tap against a patterned Morris paper"),
    image("main", "08-freestanding-tub.jpg", "Freestanding tub with a brass floor-standing tap"),
    image("main", "09-stone-archway.jpg", "A stone archway through to a green-painted room"),
    image("main", "10-kitchen-garden.jpg", "The walled kitchen garden in full growth"),
  ],
};
