import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/a-home-in-skillman-september-2024";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/a-home-in-skillman-september-2024/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/a-home-in-skillman-september-2024.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "a-home-in-skillman-september-2024",
  title: "A Grand Colonial with a Pool and Game Room — Skillman",
  description:
    "Real estate photography of a white colonial estate with a pool, sport court and game room in Skillman, NJ, photographed by OM Media.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "September 2024",
      date: "2024-09-04",
      source: { system: "hdphotohub", siteId: 1698254 },
    },
  ],

  locality: "Skillman, NJ",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],


  intro: [
    "OM Media photographed this Skillman home in September 2024.",
    "The photos show a white colonial reached by a long drive, a sport court and in-ground pool, a white kitchen, a game room with a pool table, a two-story family room and a marble shower.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Aerial view of a white colonial with a long tree-lined drive"),
    image("main", "02-photo-02.jpg", "Sport court beside a lawn and trees"),
    image("main", "03-photo-03.jpg", "Kitchen and breakfast area with white cabinets"),
    image("main", "04-photo-04.jpg", "Aerial view of an in-ground pool and patio"),
    image("main", "05-photo-05.jpg", "Game room with a pool table and arched windows"),
    image("main", "06-photo-06.jpg", "Bedroom with red pillows and white bedding"),
    image("main", "07-photo-07.jpg", "Two-story family room with a fireplace and white sofas"),
    image("main", "08-photo-08.jpg", "Bathroom with a glass shower and marble tile"),
  ],
};
