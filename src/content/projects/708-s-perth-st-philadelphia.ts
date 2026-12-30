import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/708-s-perth-st-philadelphia";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/708-s-perth-st-philadelphia/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/708-s-perth-st-philadelphia.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "708-s-perth-st-philadelphia",
  title: "708 S Perth St, Philadelphia",
  description:
    "Real estate photography of 708 S Perth St, a rowhome with a spiral staircase and a brick fireplace near a neighbourhood park in Philadelphia, PA, listed by Sky Kiziltug and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "October 2021",
      date: "2021-10-12",
      source: { system: "hdphotohub", siteId: 394422 },
    },
  ],

  address: "708 S Perth St, Philadelphia, PA",
  locality: "Philadelphia, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Sky Kiziltug",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 708 S Perth St for Sky Kiziltug in October 2021. The listing shows a living room with a black spiral staircase and an exposed-brick fireplace, hardwood floors, a bath with a jetted tub and a leafy brick-paved park nearby.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Living room with a spiral staircase, brick fireplace and hardwood floors"),
    image("main", "02-photo-02.jpg", "Living room with a brick fireplace and a door to the rear"),
    image("main", "03-photo-03.jpg", "Laundry nook with a washer and red tile floor"),
    image("main", "04-photo-04.jpg", "Bedroom with a black iron bed and hardwood floors"),
    image("main", "05-photo-05.jpg", "Bathroom with a jetted tub and white tile"),
    image("main", "06-photo-06.jpg", "Hallway with a glass-paned door and tile floor"),
    image("main", "07-photo-07.jpg", "Tree-lined street and garden nearby"),
    image("main", "08-photo-08.jpg", "Brick-paved park with benches and trees"),
  ],
};
