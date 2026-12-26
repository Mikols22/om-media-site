import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/517-w-mermaid-ln-philadelphia";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/517-w-mermaid-ln-philadelphia/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/517-w-mermaid-ln-philadelphia.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "517-w-mermaid-ln-philadelphia",
  title: "517 W Mermaid Ln, Philadelphia",
  description:
    "Real estate photography of 517 W Mermaid Ln, a stone colonial with a spa-like primary bath in Philadelphia, PA, listed by Team Whetzel and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "March 2023",
      date: "2023-03-29",
      source: { system: "hdphotohub", siteId: 914705 },
    },
  ],

  address: "517 W Mermaid Ln, Philadelphia, PA",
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
    "OM Media photographed 517 W Mermaid Ln in March 2023.",
    "The listing shows a stone facade with a copper-toned front door and blooming trees, a white kitchen, sunlit hardwood rooms with a fireplace and a marble bath with a freestanding tub.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Stone colonial with spring blossoms and boxwoods in Philadelphia"),
    image("main", "02-photo-02.jpg", "Front door with stone steps and black shutters"),
    image("main", "03-photo-03.jpg", "White kitchen with hardwood floors and pendant lights"),
    image("main", "04-photo-04.jpg", "Dining room with wainscoting, wallpaper and a chandelier"),
    image("main", "05-photo-05.jpg", "Living room with hardwood floors and a fireplace"),
    image("main", "06-photo-06.jpg", "Bedroom with a vaulted ceiling and skylight"),
    image("main", "07-photo-07.jpg", "Primary bathroom with a white double vanity and glass shower"),
    image("main", "08-photo-08.jpg", "Freestanding tub beside a marble glass-walled shower"),
  ],
};
