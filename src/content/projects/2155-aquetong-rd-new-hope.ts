import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/2155-aquetong-rd-new-hope";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/2155-aquetong-rd-new-hope/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/2155-aquetong-rd-new-hope.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "2155-aquetong-rd-new-hope",
  title: "2155 Aquetong Rd, New Hope",
  description:
    "Real estate photography of 2155 Aquetong Rd, a stone-accented estate with a pool and a grand staircase in New Hope, PA, listed by Louise Williamson and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "September 2023",
      date: "2023-09-11",
      source: { system: "hdphotohub", siteId: 1111013 },
    },
  ],

  address: "2155 Aquetong Rd, New Hope, PA",
  locality: "New Hope, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Louise Williamson",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 2155 Aquetong Rd in September 2023.",
    "The photos show a grand entry with a curved staircase and French doors, a white kitchen, a bedroom with plantation shutters, a wood-vanity bath and aerial views of the home and pool among trees.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Entry with a curved staircase and arched French doors"),
    image("main", "02-photo-02.jpg", "White kitchen with dark accents"),
    image("main", "03-photo-03.jpg", "White staircase with wood railings"),
    image("main", "04-photo-04.jpg", "Bedroom with plantation shutters and a television"),
    image("main", "05-photo-05.jpg", "Bathroom with a wood vanity and framed mirror"),
    image("main", "06-photo-06.jpg", "Aerial view of the estate, pool and grounds"),
    image("main", "07-photo-07.jpg", "Stone-accented home with a curving driveway"),
    image("main", "08-photo-08.jpg", "Home with landscaped grounds at golden hour"),
  ],
};
