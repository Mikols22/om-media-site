import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/562-brownsville-rd-sinking-spring";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/562-brownsville-rd-sinking-spring/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/562-brownsville-rd-sinking-spring.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project cmtlk8jxi0009l904ms3zu0fz. */
export const project: Project = {
  slug: "562-brownsville-rd-sinking-spring",
  title: "562 Brownsville Rd, Sinking Spring",
  description:
    "A ten-thousand-square-foot manor in the Berks County hills, photographed from the air and the ground to show the house against its land.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      date: "2026-09-21",
      source: { system: "crm", projectId: "cmtlk8jxi0009l904ms3zu0fz" },
    },
  ],

  address: "562 Brownsville Rd, Sinking Spring, PA",
  locality: "Sinking Spring, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Aerial photography"],

  credits: [
    {
      name: "Kim Whetzel",
      role: "Listing Agent",
      company: "Team Whetzel",
    },
  ],

  intro: [
    "A house this size cannot be photographed from the driveway. At nearly eleven thousand square feet it runs further than a ground-level lens can hold, so the selection is built around the drone.",
    "The straight-down frame is the one that explains it — the full roofline, the wings, the circular drive and the way the whole thing is set into the hillside. The oblique aerials put it back in the landscape: rolling Berks farmland in every direction.",
    "At ground level the frames are about the approach and the view out. The columned terrace looking across the valley is the argument for the whole property.",
  ],

  images: [
    image("main", "01-house-from-lawn.jpg", "The manor from the lawn, pale elevations running the length of the ridge"),
    image("main", "02-aerial-overhead.jpg", "Straight-down aerial showing the full roofline and the circular drive"),
    image("main", "03-aerial-valley.jpg", "Aerial from above the valley with the house set among fields and treelines"),
    image("main", "04-aerial-rear.jpg", "Aerial of the rear elevation and lawns running down toward the fields"),
    image("main", "05-drive-approach.jpg", "The approach from the drive, the house opening up beyond the curve"),
    image("main", "06-fields.jpg", "Open fields and hedgerows running out to the ridge under a cloud-stacked sky"),
    image("main", "07-terrace-columns.jpg", "Columned terrace looking out over clipped hedging to the valley beyond"),
    image("main", "08-terrace-fire-table.jpg", "Stone terrace with a fire table under a specimen tree, hills behind"),
    image("main", "09-house-through-trees.jpg", "The house seen from the lawn through tall trees"),
  ],
};
