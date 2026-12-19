import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/2025-freeh-ln-quakertown";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/2025-freeh-ln-quakertown/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/2025-freeh-ln-quakertown.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "2025-freeh-ln-quakertown",
  title: "2025 Freeh Ln, Quakertown",
  description:
    "A brick modernist house in the woods in Quakertown — a stream with a stone terrace, a pond, a curved kitchen and terracotta floors.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      date: "2023-06-07",
      source: { system: "hdphotohub", siteId: 996715 },
    },
    {
      id: "s771989",
      label: "October 2022",
      date: "2022-10-20",
      source: { system: "hdphotohub", siteId: 771989 },
    },
  ],

  address: "2025 Freeh Ln, Quakertown, PA",
  locality: "Quakertown, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography", "Aerial photography"],

  credits: [
    {
      name: "Caryn Black",
      role: "Listing Agent",
    },
  ],

  intro: [
    "A one-of-a-kind house, built in brick with tall narrow windows and arches, set in woods with a stream, a pond and a fire pit. Inside, terracotta floors, fireplaces, a curved white kitchen and a black steel stair. The set covers the grounds first, because they're half the appeal.",
  ],

  images: [
    image("main", "01-drive.jpg", "The drive through the woods"),
    image("main", "02-stream-terrace.jpg", "The stone terrace by the stream"),
    image("main", "03-fire-pit.jpg", "The fire pit in the woods"),
    image("main", "04-brick-house.jpg", "The brick house and its tall windows"),
    image("main", "05-arch.jpg", "The brick arch"),
    image("main", "06-pond.jpg", "The house by the pond"),
    image("main", "07-aerial.jpg", "The house in the woods from above"),
    image("main", "08-den.jpg", "The den in charcoal"),
    image("main", "09-kitchen.jpg", "The kitchen and its curved island"),
    image("main", "10-dining.jpg", "The dining room and fireplace"),
    image("s771989", "01-photo-01.jpg", "2025 Freeh Ln, Quakertown — photo 1"),
    image("s771989", "02-photo-02.jpg", "2025 Freeh Ln, Quakertown — photo 2"),
    image("s771989", "03-photo-03.jpg", "2025 Freeh Ln, Quakertown — photo 3"),
    image("s771989", "04-photo-04.jpg", "2025 Freeh Ln, Quakertown — photo 4"),
    image("s771989", "05-photo-05.jpg", "2025 Freeh Ln, Quakertown — photo 5"),
    image("s771989", "06-photo-06.jpg", "2025 Freeh Ln, Quakertown — photo 6"),
    image("s771989", "07-photo-07.jpg", "2025 Freeh Ln, Quakertown — photo 7"),
    image("s771989", "08-photo-08.jpg", "2025 Freeh Ln, Quakertown — photo 8"),
  ],
};
