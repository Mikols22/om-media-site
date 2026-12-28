import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/135-saddlebrook-dr-dublin";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/135-saddlebrook-dr-dublin/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/135-saddlebrook-dr-dublin.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "135-saddlebrook-dr-dublin",
  title: "135 Saddlebrook Dr, Dublin",
  description:
    "Real estate photography of 135 Saddlebrook Dr, a colonial with a backyard hot tub and covered pavilion in Dublin, PA, listed by Robyn O'Hara and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "July 2022",
      date: "2022-07-28",
      source: { system: "hdphotohub", siteId: 668679 },
    },
  ],

  address: "135 Saddlebrook Dr, Dublin, PA",
  locality: "Dublin, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Robyn O'Hara",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 135 Saddlebrook Dr in July 2022.",
    "Highlights include a hot tub beside a covered outdoor kitchen, a kitchen with a sunburst-shuttered window, a two-story foyer and an aerial view of the neighbourhood.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Colonial home with a two-car garage and front lawn"),
    image("main", "02-photo-02.jpg", "Backyard hot tub beside a covered pavilion"),
    image("main", "03-photo-03.jpg", "Round mirror reflecting the bright breakfast area"),
    image("main", "04-photo-04.jpg", "Kitchen with a sunburst-shuttered window over the sink"),
    image("main", "05-photo-05.jpg", "Family room with a wood entertainment center"),
    image("main", "06-photo-06.jpg", "Two-story foyer with a chandelier and staircase"),
    image("main", "07-photo-07.jpg", "Bathroom with a granite vanity and glass shower"),
    image("main", "08-photo-08.jpg", "Aerial view of the home and surrounding neighbourhood"),
  ],
};
