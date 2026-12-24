import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/6832-chapel-rd-new-hope";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/6832-chapel-rd-new-hope/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/6832-chapel-rd-new-hope.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "6832-chapel-rd-new-hope",
  title: "6832 Chapel Rd, New Hope",
  description:
    "Real estate photography of 6832 Chapel Rd, a cape-style home with a custom walk-in closet and an in-ground pool in New Hope, PA, listed by Stefan Dahlmark and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "October 2023",
      date: "2023-10-16",
      source: { system: "hdphotohub", siteId: 1167142 },
    },
  ],

  address: "6832 Chapel Rd, New Hope, PA",
  locality: "New Hope, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Stefan Dahlmark",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 6832 Chapel Rd in October 2023.",
    "The photos show a cape-style home on a manicured lawn, French doors into a study, a wood-fitted walk-in closet, a white kitchen with a professional range, a vaulted bedroom and a backyard pool with a stone patio.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Cape-style home with dormers beside a curving driveway and lawn"),
    image("main", "02-photo-02.jpg", "Entry hall with French doors, a white staircase and hardwood floors"),
    image("main", "03-photo-03.jpg", "Walk-in closet with floor-to-ceiling wood shelving and drawers"),
    image("main", "04-photo-04.jpg", "Living room with a white sofa, colourful art and a balcony above"),
    image("main", "05-photo-05.jpg", "Kitchen with dark wood cabinets, a stainless range and a tiled backsplash"),
    image("main", "06-photo-06.jpg", "Bedroom with a vaulted ceiling, ceiling fan and wooden bed"),
    image("main", "07-photo-07.jpg", "Staircase with white railings and a large dark artwork"),
    image("main", "08-photo-08.jpg", "In-ground swimming pool and patio behind the home"),
  ],
};
