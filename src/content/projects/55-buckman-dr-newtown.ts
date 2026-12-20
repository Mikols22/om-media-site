import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/55-buckman-dr-newtown";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/55-buckman-dr-newtown/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/55-buckman-dr-newtown.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "55-buckman-dr-newtown",
  title: "55 Buckman Dr, Newtown",
  description:
    "Real estate photography of 55 Buckman Dr, a blue colonial with gardens and a deck in Newtown, PA, listed by Jay Spaziano.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "September 2025",
      date: "2025-09-22",
      source: { system: "hdphotohub", siteId: 2544547 },
    },
  ],

  address: "55 Buckman Dr, Newtown, PA",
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
    "OM Media photographed this Newtown home in September 2025.",
    "A blue colonial with a stone chimney, a large deck and a backyard opening to a natural meadow.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Blue colonial with landscaped front gardens"),
    image("main", "02-photo-02.jpg", "Front of the home and stone walk"),
    image("main", "03-photo-03.jpg", "Deck with an umbrella and dining set"),
    image("main", "04-photo-04.jpg", "Rear of the home and deck"),
    image("main", "05-photo-05.jpg", "Natural meadow behind the home"),
    image("main", "06-photo-06.jpg", "Backyard meadow and trees"),
    image("main", "07-photo-07.jpg", "Colonial with a stone chimney"),
    image("main", "08-photo-08.jpg", "Front garden and driveway"),
  ],
};
