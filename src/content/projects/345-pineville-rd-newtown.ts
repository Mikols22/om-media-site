import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/345-pineville-rd-newtown";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/345-pineville-rd-newtown/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/345-pineville-rd-newtown.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "345-pineville-rd-newtown",
  title: "345 Pineville Rd, Newtown",
  description:
    "Real estate photography of 345 Pineville Rd, a farmhouse with a red barn on rolling lawns in Newtown, PA, listed by Jay Spaziano and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "July 2025",
      date: "2025-07-21",
      source: { system: "hdphotohub", siteId: 2397191 },
    },
  ],

  address: "345 Pineville Rd, Newtown, PA",
  locality: "Newtown, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Jay Spaziano",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 345 Pineville Rd in Newtown in July 2025.",
    "The photos show a long driveway through open lawns, a red gambrel barn, a navy-walled room with a fireplace and chandelier, and an updated kitchen with stainless appliances.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Long gravel driveway leading to a farmhouse and red barn among mature trees"),
    image("main", "02-photo-02.jpg", "Aerial view of the farmhouse, barn and wide green lawns"),
    image("main", "03-photo-03.jpg", "White farmhouse with landscaped beds on a broad lawn"),
    image("main", "04-photo-04.jpg", "Red gambrel-roof barn with white trim beside the lawn"),
    image("main", "05-photo-05.jpg", "Flower garden and patio with an umbrella beside white porch railings"),
    image("main", "06-photo-06.jpg", "Navy-walled room with a white brick fireplace, chandelier and French doors to the yard"),
    image("main", "07-photo-07.jpg", "Upstairs hallway with a dark wood banister and white spindles"),
    image("main", "08-photo-08.jpg", "Kitchen with stainless French-door refrigerator, white cabinets and granite counters"),
  ],
};
