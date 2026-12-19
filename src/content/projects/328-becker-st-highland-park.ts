import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/328-becker-st-highland-park";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/328-becker-st-highland-park/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/328-becker-st-highland-park.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "328-becker-st-highland-park",
  title: "328 Becker St, Highland Park",
  description:
    "328 Becker St in Highland Park — listing photography for Tara DiBianca-Coldwell Banker Hearthside, June 2024.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "June 2024",
      date: "2024-06-05",
      source: { system: "hdphotohub", siteId: 1522426 },
    },
  ],

  address: "328 Becker St, Highland Park, NJ",
  locality: "Highland Park, NJ",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Tara DiBianca-Coldwell Banker Hearthside",
      role: "Listing Agent",
    },
  ],

  intro: [
    "Photographed for Tara DiBianca-Coldwell Banker Hearthside's listing in June 2024: the outside first, then the main rooms, the kitchen and baths, and the details buyers ask about.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "328 Becker St, Highland Park — photo 1"),
    image("main", "02-photo-02.jpg", "328 Becker St, Highland Park — photo 2"),
    image("main", "03-photo-03.jpg", "328 Becker St, Highland Park — photo 3"),
    image("main", "04-photo-04.jpg", "328 Becker St, Highland Park — photo 4"),
    image("main", "05-photo-05.jpg", "328 Becker St, Highland Park — photo 5"),
    image("main", "06-photo-06.jpg", "328 Becker St, Highland Park — photo 6"),
    image("main", "07-photo-07.jpg", "328 Becker St, Highland Park — photo 7"),
    image("main", "08-photo-08.jpg", "328 Becker St, Highland Park — photo 8"),
  ],
};
