import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/6764-paxson-rd-new-hope";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/6764-paxson-rd-new-hope/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/6764-paxson-rd-new-hope.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project cmp2t5dlt0003l504qy6k3bny. */
export const project: Project = {
  slug: "6764-paxson-rd-new-hope",
  title: "6764 Paxson Rd, New Hope",
  description:
    "Paxson Hill Farm — thirty acres in New Hope with a hedge maze, a great glasshouse and ponds, photographed from the air and on foot.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      date: "2026-05-28",
      source: { system: "crm", projectId: "cmp2t5dlt0003l504qy6k3bny" },
    },
  ],

  address: "6764 Paxson Rd, New Hope, PA",
  locality: "New Hope, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography", "Aerial photography"],

  credits: [
    {
      name: "Nick Esser",
      role: "Listing Agent",
    },
  ],

  videos: [
    {
      title: "Paxson Hill Farm — a 30-acre New Hope estate",
      youTubeId: "80_srl-pDjU",
      orientation: "portrait",
    },
  ],

  intro: [
    "Thirty acres of made landscape: a hedge maze, a sequence of ponds, a great glasshouse, woodland walks and a red barn.",
    "The maze is the frame worth flying for. It reads as nothing much at ground level and as a drawing from above, which is the whole argument for putting a drone up on a garden property.",
    "The house is here in two frames. The garden is here in eight, because that is the proportion in which this property is actually experienced.",
  ],

  images: [
    image("main", "01-maze-overhead.jpg", "The hedge maze from directly overhead, its paths reading as a pattern"),
    image("main", "02-aerial-estate.jpg", "Aerial over the estate, ponds and woodland"),
    image("main", "03-glasshouse-interior.jpg", "Inside the great glasshouse, benches running its length"),
    image("main", "04-glasshouse-exterior.jpg", "The glasshouse from outside among the planting"),
    image("main", "05-willow-water.jpg", "A weeping willow leaning over the water"),
    image("main", "06-red-barn.jpg", "The red barn standing at the edge of the field"),
    image("main", "07-garden-allee.jpg", "A mown walk running between deep borders"),
    image("main", "08-pond.jpg", "One of the ponds with planting banked around it"),
    image("main", "09-stone-fireplace.jpg", "A stone fireplace in the house with timber beams above"),
    image("main", "10-kitchen.jpg", "Kitchen with timber cabinetry and a window to the garden"),
  ],
};
