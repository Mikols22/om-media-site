import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/marble-kitchen-yardley-color-crown";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/marble-kitchen-yardley-color-crown/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/marble-kitchen-yardley-color-crown.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "marble-kitchen-yardley-color-crown",
  title: "A Marble Kitchen — Yardley",
  description:
    "Interior design photography of a marble kitchen in Yardley, PA by Color and Crown — patterned tile, brass hardware and timber beams.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "November 2025",
      date: "2025-11-18",
      source: { system: "hdphotohub", siteId: 2675100 },
    },
    {
      id: "s2116774",
      label: "April 2025",
      date: "2025-04-10",
      source: { system: "hdphotohub", siteId: 2116774 },
    },
  ],

  locality: "Yardley, PA",

  industries: ["interior-design", "commercial"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Color & Crown Interior Design",
      role: "Interior Designer",
    },
    {
      name: "Lesser Builder",
      role: "Builder",
    },
  ],

  intro: [
    "OM Media photographed this kitchen in April and November 2025.",
    "White cabinetry, a marble island, a pro range, timber beams and a patterned marble backsplash create an elegant, warm kitchen.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Marble backsplash and patterned tile detail"),
    image("main", "02-photo-02.jpg", "Brass cabinet knob detail"),
    image("main", "03-photo-03.jpg", "Pro range with stainless finish"),
    image("main", "04-photo-04.jpg", "White cabinetry and a brass faucet"),
    image("main", "05-photo-05.jpg", "Breakfast area by a window"),
    image("main", "06-photo-06.jpg", "Range wall with marble backsplash"),
    image("main", "07-photo-07.jpg", "Runner rug through the galley"),
    image("main", "08-photo-08.jpg", "Marble island with bar seating under beams"),
    image("s2116774", "01-photo-01.jpg", "Island seating with brass pendants"),
    image("s2116774", "02-photo-02.jpg", "Kitchen walkway with a runner"),
    image("s2116774", "03-photo-03.jpg", "Range and timber beam"),
    image("s2116774", "04-photo-04.jpg", "Brass faucet below the window"),
    image("s2116774", "05-photo-05.jpg", "Marble island and range hood wall"),
    image("s2116774", "06-photo-06.jpg", "Stainless range detail"),
    image("s2116774", "07-photo-07.jpg", "Butler’s pantry with a window"),
    image("s2116774", "08-photo-08.jpg", "Patterned marble tile detail"),
  ],
};
