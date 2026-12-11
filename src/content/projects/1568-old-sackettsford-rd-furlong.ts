import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/1568-old-sackettsford-rd-furlong";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/1568-old-sackettsford-rd-furlong/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/1568-old-sackettsford-rd-furlong.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project cmnomb7m90001l104x3cqwjd4. */
export const project: Project = {
  slug: "1568-old-sackettsford-rd-furlong",
  title: "1568 Old Sackettsford Rd, Furlong",
  description:
    "A large traditional estate in Furlong with a pool, a billiards room and cherry millwork throughout.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      date: "2026-04-08",
      source: { system: "crm", projectId: "cmnomb7m90001l104x3cqwjd4" },
    },
  ],

  address: "1568 Old Sackettsford Rd, Furlong, PA",
  locality: "Furlong, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography", "Aerial photography", "Floor plans"],

  credits: [
    {
      name: "Sarah Peters",
      role: "Listing Agent",
      company: "eXp — Sarah Peters Team",
    },
  ],

  intro: [
    "A big house on open ground with a pool set into the lawn behind it. Two hundred and two frames were taken on the day; ten are here.",
    "The millwork is the through-line — cherry in the library, the kitchen and the billiards room, white elsewhere, with coffered ceilings in the formal rooms.",
    "Measured plans at the bottom of the page.",
  ],

  images: [
    image("main", "01-aerial-pool.jpg", "Aerial of the house with the pool set into the lawn"),
    image("main", "02-aerial-grounds.jpg", "Aerial over the grounds and the drive"),
    image("main", "03-front-elevation.jpg", "The front elevation in spring"),
    image("main", "04-kitchen-cherry.jpg", "Kitchen with cherry cabinetry and a central island"),
    image("main", "05-living-coffered.jpg", "Living room with a coffered ceiling and a fireplace"),
    image("main", "06-panelled-room.jpg", "Panelled room with windows along one wall"),
    image("main", "07-billiards.jpg", "Billiards room with a green-topped table under pendants"),
    image("main", "08-primary-bath.jpg", "Primary bath with a double vanity and a soaking tub"),
    image("main", "09-primary-bedroom.jpg", "Primary bedroom with a tray ceiling"),
    image("main", "10-pool-spring.jpg", "The pool and terrace in spring"),
  ],

  floorPlans: [
    image("main", "11-floor-plan-1.jpg", "OM Media measured floor plan — ground floor"),
    image("main", "12-floor-plan-2.jpg", "OM Media measured floor plan — first floor"),
    image("main", "13-floor-plan-3.jpg", "OM Media measured floor plan — second floor"),
  ],
};
