import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/6417-irving-ave-pennsauken-township";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/6417-irving-ave-pennsauken-township/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/6417-irving-ave-pennsauken-township.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "6417-irving-ave-pennsauken-township",
  title: "6417 Irving Ave, Pennsauken Township",
  description:
    "Real estate photography of 6417 Irving Ave, a two-story home on a corner lot in Pennsauken Township, NJ, listed by Charlie Rushing and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "February 2025",
      date: "2025-02-16",
      source: { system: "hdphotohub", siteId: 1980219 },
    },
  ],

  address: "6417 Irving Ave, Pennsauken Township, NJ",
  locality: "Pennsauken Township, NJ",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Charlie Rushing",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 6417 Irving Ave in February 2025.",
    "The photos show the home's front and corner-lot views, a sitting room with built-in shelving, comfortable bedrooms, two bathrooms and an eat-in kitchen.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Front of a two-story home with mature trees under a blue sky"),
    image("main", "02-photo-02.jpg", "Street-corner view of the home and its front yard"),
    image("main", "03-photo-03.jpg", "Bathroom with a pedestal sink and a patterned shower curtain"),
    image("main", "04-photo-04.jpg", "Sitting room with wood built-in shelving and a rug"),
    image("main", "05-photo-05.jpg", "Bedroom with a ceiling fan and soft bedding"),
    image("main", "06-photo-06.jpg", "Room with blue curtains and a wood dresser"),
    image("main", "07-photo-07.jpg", "Bathroom with green walls, a vanity and shelving"),
    image("main", "08-photo-08.jpg", "Dining area with a table and chairs near the kitchen"),
  ],
};
