import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/1729-wallace-st-philadelphia";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/1729-wallace-st-philadelphia/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/1729-wallace-st-philadelphia.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "1729-wallace-st-philadelphia",
  title: "1729 Wallace St, Philadelphia",
  description:
    "Real estate photography of 1729 Wallace St, a brick home with arched teal doors and a garden courtyard in Philadelphia, PA, listed by Allen Kravitz and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "November 2021",
      date: "2021-11-30",
      source: { system: "hdphotohub", siteId: 427312 },
    },
  ],

  address: "1729 Wallace St, Philadelphia, PA",
  locality: "Philadelphia, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Allen Kravitz",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 1729 Wallace St for Allen Kravitz in November 2021. The listing shows a brick facade with arched teal double doors, a leafy brick-paved courtyard and bright rooms with hardwood floors and a fireplace.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Brick-paved courtyard garden with magnolia trees"),
    image("main", "02-photo-02.jpg", "Room with hardwood floors and white doors"),
    image("main", "03-photo-03.jpg", "Living room with a fireplace and hardwood floors"),
    image("main", "04-photo-04.jpg", "Kitchen with a stainless microwave and range and a quartz counter"),
    image("main", "05-photo-05.jpg", "White fireplace mantel detail"),
    image("main", "06-photo-06.jpg", "Brick building with teal shutters along the street"),
    image("main", "07-photo-07.jpg", "Arched teal double doors with ornate trim"),
    image("main", "08-photo-08.jpg", "Street and parking near the property"),
  ],
};
