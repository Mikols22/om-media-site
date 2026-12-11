import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/152-thompson-mill-rd-newtown";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/152-thompson-mill-rd-newtown/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/152-thompson-mill-rd-newtown.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project cmo7quq2e000gk004oj05fbff. */
export const project: Project = {
  slug: "152-thompson-mill-rd-newtown",
  title: "152 Thompson Mill Rd, Newtown",
  description:
    "A new house on open ground at Thompson Mill Road, with the land it sits in flown from several directions.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      date: "2026-05-04",
      source: { system: "crm", projectId: "cmo7quq2e000gk004oj05fbff" },
    },
  ],

  address: "152 Thompson Mill Rd, Newtown, PA",
  locality: "Newtown, PA",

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
    "A large new house, and a lot of land. Twenty-one frames were taken and most of them are the same fields from slightly different altitudes, so this is a short set: two of the house and four of the ground.",
    "Where a property is mostly acreage, four honest aerials say more than fifteen near-identical ones.",
  ],

  images: [
    image("main", "01-house-drive.jpg", "The new house from the drive"),
    image("main", "02-house-lawn.jpg", "The house seen across the lawn"),
    image("main", "03-aerial-fields.jpg", "Aerial over the property and its fields"),
    image("main", "04-aerial-valley.jpg", "Aerial across the valley"),
    image("main", "05-aerial-road.jpg", "Aerial showing the parcel against the road"),
    image("main", "06-meadow.jpg", "The meadow from above"),
  ],
};
