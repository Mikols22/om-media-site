import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/76-turkey-ln-furlong";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/76-turkey-ln-furlong/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/76-turkey-ln-furlong.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "76-turkey-ln-furlong",
  title: "76 Turkey Ln, Furlong",
  description:
    "Real estate photography of 76 Turkey Ln, a home with a modern kitchen, spa-style bath and wooded yard in Furlong, PA, listed by Clinton Polchan and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "July 2025",
      date: "2025-07-07",
      source: { system: "hdphotohub", siteId: 2347325 },
    },
  ],

  address: "76 Turkey Ln, Furlong, PA",
  locality: "Furlong, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Clinton Polchan",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 76 Turkey Ln in Furlong in July 2025.",
    "The photos show a wooded driveway approach, a bright living room, a white kitchen with a gas cooktop and island, a bath with a freestanding tub, and a finished lower level with a ping-pong table.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Driveway winding through tall trees to the home"),
    image("main", "02-photo-02.jpg", "Living room with a grey sectional, mounted television and large windows"),
    image("main", "03-photo-03.jpg", "White kitchen with a gas cooktop, stainless hood and dark island"),
    image("main", "04-photo-04.jpg", "Bathroom with a white vanity and frosted-glass door"),
    image("main", "05-photo-05.jpg", "Spa-style bathroom with a freestanding tub and glass shower"),
    image("main", "06-photo-06.jpg", "Side entrance with sage siding, a stone path and potted plants"),
    image("main", "07-photo-07.jpg", "Backyard with a wooden shed and sunlit lawn among trees"),
    image("main", "08-photo-08.jpg", "Lower level with a ping-pong table and exposed ceiling beams"),
  ],
};
