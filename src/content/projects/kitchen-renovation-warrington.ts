import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/kitchen-renovation-warrington";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/kitchen-renovation-warrington/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/kitchen-renovation-warrington.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project cmnnbtl3801283mnpujnklhe2. */
export const project: Project = {
  slug: "kitchen-renovation-warrington",
  title: "A Renovated Kitchen — Total Pro Contracting",
  description:
    "A kitchen renovation photographed for the contractor, with the crew still in it — granite, white cabinetry and matte black fittings.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      date: "2025-11-13",
      source: { system: "crm", projectId: "cmnnbtl3801283mnpujnklhe2" },
    },
  ],

  locality: "Warrington, PA",

  industries: ["commercial"],
  services: ["Construction photography", "Interior photography"],

  credits: [
    {
      name: "Total Pro Contracting",
      role: "General Contractor",
    },
  ],

  intro: [
    "A straightforward kitchen, photographed properly. White shaker cabinetry, granite, a subway splashback and matte black taps.",
    "Several frames have the crew still working in them, which is deliberate. The finished-and-empty frame is what every contractor already has; the one with someone wiping down the counter at the end of the job is the one that reads as real.",
  ],

  images: [
    image("main", "01-island-finished.jpg", "The finished dark island with granite top on new timber floors"),
    image("main", "02-range-wall.jpg", "Range wall with white cabinetry and a subway tile splashback"),
    image("main", "03-black-tap-window.jpg", "Matte black tap over granite with the window behind"),
    image("main", "04-undermount-sink.jpg", "Undermount sink with a matte black gooseneck tap"),
    image("main", "05-cabinetry-fridge.jpg", "White cabinetry running to a panelled refrigerator"),
    image("main", "06-kitchen-granite.jpg", "Kitchen with granite counters and tiled splashback"),
    image("main", "07-under-cabinet-light.jpg", "The run below the microwave with under-cabinet lighting on"),
    image("main", "08-crew-finishing.jpg", "The crew finishing up in the completed kitchen"),
    image("main", "09-contractor-at-range.jpg", "A contractor at the range, the kitchen complete around him"),
    image("main", "10-panelled-fridge.jpg", "The panelled refrigerator surround in white cabinetry"),
  ],
};
