import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/2236-bellflower-ln-new-hope";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/2236-bellflower-ln-new-hope/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/2236-bellflower-ln-new-hope.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "2236-bellflower-ln-new-hope",
  title: "2236 Bellflower Ln, New Hope",
  description:
    "Real estate photography of 2236 Bellflower Ln, a brick-front colonial with a library study and a soaking tub in New Hope, PA, listed by Sarah Peters and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "September 2023",
      date: "2023-09-12",
      source: { system: "hdphotohub", siteId: 1127467 },
    },
  ],

  address: "2236 Bellflower Ln, New Hope, PA",
  locality: "New Hope, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Sarah Peters",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 2236 Bellflower Ln in September 2023.",
    "The photos show a study with floor-to-ceiling wood bookshelves, a two-storey foyer, a cream kitchen with granite counters, a sweeping staircase, a bedroom with a four-poster bed, a jetted tub and the brick-front exterior.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Study with floor-to-ceiling wood bookshelves and a desk"),
    image("main", "02-photo-02.jpg", "Foyer with columns, a staircase and hardwood floors"),
    image("main", "03-photo-03.jpg", "Cream kitchen with granite counters and double ovens"),
    image("main", "04-photo-04.jpg", "Staircase with wood railings seen from above"),
    image("main", "05-photo-05.jpg", "Bedroom with a ceiling fan and carved four-poster bed"),
    image("main", "06-photo-06.jpg", "Jetted tub beneath a window"),
    image("main", "07-photo-07.jpg", "Brick-front colonial with landscaped beds"),
    image("main", "08-photo-08.jpg", "Side and rear of the home with a stone chimney"),
  ],
};
