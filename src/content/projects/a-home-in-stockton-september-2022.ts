import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/a-home-in-stockton-september-2022";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/a-home-in-stockton-september-2022/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/a-home-in-stockton-september-2022.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "a-home-in-stockton-september-2022",
  title: "A Graceful Country Colonial — Stockton",
  description:
    "Real estate photography of a country colonial with a spa-like bath, sunroom and mature grounds in Stockton, NJ, photographed by OM Media.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "September 2022",
      date: "2022-09-29",
      source: { system: "hdphotohub", siteId: 747623 },
    },
  ],

  locality: "Stockton, NJ",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],


  intro: [
    "OM Media photographed this Stockton, NJ home in September 2022.",
    "Highlights include a sage-green colonial with a front porch, a glass-enclosed shower beside a freestanding tub, built-in bookshelves, a sunroom and leafy aerial views.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Colonial home with dormers and a picket fence"),
    image("main", "02-photo-02.jpg", "Front porch with white columns and plantings"),
    image("main", "03-photo-03.jpg", "Bathroom with a glass shower and freestanding tub"),
    image("main", "04-photo-04.jpg", "Built-in white bookshelves and cabinets"),
    image("main", "05-photo-05.jpg", "Sunroom with orange armchairs and windows"),
    image("main", "06-photo-06.jpg", "Hallway with hardwood floors and a bedroom beyond"),
    image("main", "07-photo-07.jpg", "Rear lawn and the home framed by trees"),
    image("main", "08-photo-08.jpg", "Aerial view of the home among mature trees"),
  ],
};
