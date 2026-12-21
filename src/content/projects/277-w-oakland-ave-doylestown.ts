import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/277-w-oakland-ave-doylestown";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/277-w-oakland-ave-doylestown/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/277-w-oakland-ave-doylestown.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "277-w-oakland-ave-doylestown",
  title: "277 W Oakland Ave, Doylestown",
  description:
    "Real estate photography of 277 W Oakland Ave, a brick colonial with a wood-beamed den, fireplaces and a game room in Doylestown, PA, listed by Clinton Polchan and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "April 2025",
      date: "2025-04-18",
      source: { system: "hdphotohub", siteId: 2129529 },
    },
  ],

  address: "277 W Oakland Ave, Doylestown, PA",
  locality: "Doylestown, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Clinton Polchan",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 277 W Oakland Ave in Doylestown in April 2025.",
    "The photos show the brick colonial with a long front walk, a sunroom entry with a fanlight door, a living room with a fireplace, a wood-panelled den with a beamed ceiling and a lower-level game room with a pool table.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Brick colonial with green shutters and a long front walk"),
    image("main", "02-photo-02.jpg", "Entry with a fanlight door opening to a sunroom"),
    image("main", "03-photo-03.jpg", "Living room with a fireplace, floral sofa and built-in cabinet"),
    image("main", "04-photo-04.jpg", "Wood-panelled den with a beamed ceiling and fireplace"),
    image("main", "05-photo-05.jpg", "Bedroom with white bedding and a fireplace"),
    image("main", "06-photo-06.jpg", "Lower-level game room with a pool table and wood posts"),
    image("main", "07-photo-07.jpg", "Side yard and covered entry beside the brick house"),
    image("main", "08-photo-08.jpg", "Overhead aerial view of the roof and lawn"),
  ],
};
