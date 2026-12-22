import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/17-e-sunset-ave-philadelphia";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/17-e-sunset-ave-philadelphia/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/17-e-sunset-ave-philadelphia.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "17-e-sunset-ave-philadelphia",
  title: "17 E Sunset Ave, Philadelphia",
  description:
    "Real estate photography of 17 E Sunset Ave, a brick home with a pool, patio and landscaped grounds in Philadelphia, PA, listed by Team Whetzel and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "October 2024",
      date: "2024-10-10",
      source: { system: "hdphotohub", siteId: 1780241 },
    },
  ],

  address: "17 E Sunset Ave, Philadelphia, PA",
  locality: "Philadelphia, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Team Whetzel",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 17 E Sunset Ave in October 2024.",
    "The photos show a brick home with a hip roof and circular drive, a long reflecting pool, an outdoor dining terrace, a swimming pool beside an elevated deck and mature, manicured gardens.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Brick home with a hip roof and a manicured front lawn"),
    image("main", "02-photo-02.jpg", "Rear of the home with a long reflecting pool and lawn"),
    image("main", "03-photo-03.jpg", "Wide lawn and gardens behind the brick house"),
    image("main", "04-photo-04.jpg", "Outdoor dining terrace beneath a covered porch"),
    image("main", "05-photo-05.jpg", "Lawn and gardens with a raised deck beside the pool"),
    image("main", "06-photo-06.jpg", "Swimming pool with an elevated deck and lounge area"),
    image("main", "07-photo-07.jpg", "Brick garage and the driveway lined with trees"),
    image("main", "08-photo-08.jpg", "Front of the home with a circular drive and landscaping"),
  ],
};
