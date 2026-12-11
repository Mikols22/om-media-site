import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/1121-swamp-rd-furlong";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/1121-swamp-rd-furlong/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/1121-swamp-rd-furlong.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project cmnxe94p50012l504ajc5f2pg. */
export const project: Project = {
  slug: "1121-swamp-rd-furlong",
  title: "1121 Swamp Rd, Furlong",
  description:
    "A single-storey house on Swamp Road with a columned porch running its length and farmland on three sides.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      date: "2026-05-06",
      source: { system: "crm", projectId: "cmnxe94p50012l504ajc5f2pg" },
    },
  ],

  address: "1121 Swamp Rd, Furlong, PA",
  locality: "Furlong, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography", "Aerial photography", "Floor plans"],

  credits: [
    {
      name: "Mary Ellen O'Brien",
      role: "Listing Agent",
    },
  ],

  intro: [
    "A long low elevation with a red tile roof and a covered porch that runs the full front. The overhead aerial shows why that works: the house sits in the middle of open ground with nothing to crowd it.",
    "Inside, timber beams and granite, and a plan that keeps everything on one floor.",
    "Measured plans at the bottom of the page.",
  ],

  images: [
    image("main", "01-house-porch.jpg", "The house with its columned porch seen from the lawn"),
    image("main", "02-aerial-overhead.jpg", "Overhead aerial of the house and its drive"),
    image("main", "03-aerial-farmland.jpg", "Aerial over the surrounding farmland at the end of the day"),
    image("main", "04-covered-porch.jpg", "The long covered porch with seating along it"),
    image("main", "05-kitchen-beams.jpg", "Kitchen with timber beams and granite counters"),
    image("main", "06-kitchen-island.jpg", "The kitchen island beneath pendant lights"),
    image("main", "07-living-beams.jpg", "Living room with a beamed ceiling and a fireplace"),
    image("main", "08-primary-bedroom.jpg", "Primary bedroom with windows on two walls"),
    image("main", "09-bath.jpg", "Bath with a timber vanity and a soaking tub"),
    image("main", "10-drive.jpg", "The drive running up to the house"),
  ],

  floorPlans: [
    image("main", "11-floor-plan-1.jpg", "OM Media measured floor plan — main floor"),
    image("main", "12-floor-plan-2.jpg", "OM Media measured floor plan — lower level"),
  ],
};
