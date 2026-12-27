import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/a-home-in-pennington-august-2022";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/a-home-in-pennington-august-2022/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/a-home-in-pennington-august-2022.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "a-home-in-pennington-august-2022",
  title: "A Blue Colonial with a Pool Terrace — Pennington",
  description:
    "Real estate photography of a blue colonial with a library-style living room, white kitchen and pool terrace in Pennington, NJ, photographed by OM Media.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "August 2022",
      date: "2022-08-26",
      source: { system: "hdphotohub", siteId: 744686 },
    },
  ],

  locality: "Pennington, NJ",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],


  intro: [
    "OM Media photographed this Pennington, NJ home in August 2022.",
    "Highlights include a blue colonial on a wide lawn, a living room with built-in bookshelves and a fireplace, a white kitchen with an island and a pool with a pergola terrace.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Blue colonial on a wide lawn"),
    image("main", "02-photo-02.jpg", "Living room with built-in bookshelves and a fireplace"),
    image("main", "03-photo-03.jpg", "White kitchen with a granite island and stools"),
    image("main", "04-photo-04.jpg", "Sitting room with a daybed and plaid pillows"),
    image("main", "05-photo-05.jpg", "Bedroom with a metal bed and dresser"),
    image("main", "06-photo-06.jpg", "Bathroom with a glass shower and blue walls"),
    image("main", "07-photo-07.jpg", "Pool and terrace with a pergola and umbrellas"),
    image("main", "08-photo-08.jpg", "Driveway and garage with a basketball hoop"),
  ],
};
