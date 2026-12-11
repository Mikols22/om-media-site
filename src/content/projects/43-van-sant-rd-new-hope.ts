import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/43-van-sant-rd-new-hope";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/43-van-sant-rd-new-hope/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/43-van-sant-rd-new-hope.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project cmo7q2pl60001k104fe42lpcy. */
export const project: Project = {
  slug: "43-van-sant-rd-new-hope",
  title: "43 Van Sant Rd, New Hope",
  description:
    "An equestrian farm in New Hope — stables, an indoor arena and the horses in them, photographed across a working day.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      date: "2026-05-06",
      source: { system: "crm", projectId: "cmo7q2pl60001k104fe42lpcy" },
    },
  ],

  address: "43 Van Sant Rd, New Hope, PA",
  locality: "New Hope, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography", "Aerial photography"],

  credits: [
    {
      name: "Ali Jankowski",
      role: "Listing Agent",
      company: "Kurfiss Sotheby's International Realty",
    },
  ],

  intro: [
    "Black board fence, white farmhouse, stable blocks and an indoor riding arena, on open pasture above the Delaware.",
    "Horses are the hardest subject on a property shoot. They do not hold still, the stables are dark, and the moment you set up a light you have an animal that wants nothing to do with you. These were shot on available light, waiting rather than arranging.",
    "The farmhouse itself was mid-renovation, so it gets one frame — the stone fireplace — and the working buildings get the rest.",
  ],

  images: [
    image("main", "01-aerial-farm.jpg", "Aerial over the farm, barns and fenced paddocks"),
    image("main", "02-farmhouse.jpg", "The white farmhouse behind black board fencing"),
    image("main", "03-stable-block.jpg", "The stable block seen from the paddock"),
    image("main", "04-stable-aisle.jpg", "The aisle between stalls inside the stable"),
    image("main", "05-indoor-arena.jpg", "The indoor riding arena under its timber roof"),
    image("main", "06-horse-in-stall.jpg", "A horse standing in its stall against the timber boarding"),
    image("main", "07-horse-at-door.jpg", "A horse looking out over the stall door"),
    image("main", "08-outdoor-arena.jpg", "The outdoor sand arena with the fence line beyond"),
    image("main", "09-stone-fireplace.jpg", "The stone fireplace in the farmhouse, mid-renovation"),
    image("main", "10-horse-grazing.jpg", "A horse grazing in the paddock"),
  ],
};
