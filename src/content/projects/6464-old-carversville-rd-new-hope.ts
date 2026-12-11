import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/6464-old-carversville-rd-new-hope";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/6464-old-carversville-rd-new-hope/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/6464-old-carversville-rd-new-hope.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project cms6jzufv0002jp04qpsh3z0p. */
export const project: Project = {
  slug: "6464-old-carversville-rd-new-hope",
  title: "6464 Old Carversville Rd, New Hope",
  description:
    "A country house in woodland above the Delaware — deep blue panelled rooms, a billiards room and an indoor spa in a stone-walled conservatory.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      date: "2026-08-04",
      source: { system: "crm", projectId: "cms6jzufv0002jp04qpsh3z0p" },
    },
  ],

  address: "6464 Old Carversville Rd, New Hope, PA",
  locality: "New Hope, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography", "Aerial photography", "Floor plans"],

  credits: [
    {
      name: "Douglas Krautheim",
      role: "Listing Agent",
    },
  ],

  intro: [
    "Shingle and stone, set back in woodland with the river valley beyond. The aerials are flown out over the valley because that is the view the house was sited for.",
    "Inside it is dark and clubby in the best sense: panelled rooms in deep blue, a stone fireplace, a bar with red stools, a billiards room.",
    "The spa sits in a stone-walled conservatory with glazing on three sides. Measured plans at the bottom.",
  ],

  images: [
    image("main", "01-aerial-valley.jpg", "Aerial over the Delaware valley from above the property"),
    image("main", "02-house-from-lawn.jpg", "The shingle and stone house across the lawn"),
    image("main", "03-blue-panelled-room.jpg", "Panelled living room in deep blue with a stone fireplace"),
    image("main", "04-great-room.jpg", "Great room with a stone fireplace and exposed beams"),
    image("main", "05-bar-red-stools.jpg", "The bar with red stools below the beams"),
    image("main", "06-kitchen.jpg", "Kitchen with a central island and timber cabinetry"),
    image("main", "07-billiards.jpg", "The billiards room"),
    image("main", "08-indoor-spa.jpg", "The spa in its stone-walled conservatory"),
    image("main", "09-primary-bedroom.jpg", "Primary bedroom with windows to the trees"),
    image("main", "10-stone-terrace.jpg", "The stone terrace with seating"),
  ],

  floorPlans: [
    image("main", "11-floor-plan-1.jpg", "OM Media measured floor plan — ground floor"),
    image("main", "12-floor-plan-2.jpg", "OM Media measured floor plan — first floor"),
    image("main", "13-floor-plan-3.jpg", "OM Media measured floor plan — lower level"),
  ],
};
