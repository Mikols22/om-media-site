import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/521-championship-dr-harleysville";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/521-championship-dr-harleysville/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/521-championship-dr-harleysville.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "521-championship-dr-harleysville",
  title: "521 Championship Dr, Harleysville",
  description:
    "Real estate photography of 521 Championship Dr, a stone-and-siding home with a blue front door and golf course views in Harleysville, PA, listed by Cary Simons and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "August 2022",
      date: "2022-08-02",
      source: { system: "hdphotohub", siteId: 679460 },
    },
  ],

  address: "521 Championship Dr, Harleysville, PA",
  locality: "Harleysville, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Cary Simons",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 521 Championship Dr in August 2022.",
    "The photos show a white kitchen with a granite island, a deck overlooking open greens, a finished lower level and an aerial view of the home beside the fairways.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Stone-and-siding home with a blue front door behind a tree"),
    image("main", "02-photo-02.jpg", "Dining room with a chandelier and hardwood floors"),
    image("main", "03-photo-03.jpg", "White kitchen with a granite island and stainless appliances"),
    image("main", "04-photo-04.jpg", "Deck with lime-green seating overlooking open greens"),
    image("main", "05-photo-05.jpg", "Bathroom vanity with a wood cabinet and wide mirror"),
    image("main", "06-photo-06.jpg", "Bright hallway with white trim and grey walls"),
    image("main", "07-photo-07.jpg", "Finished lower level with a sectional and wall-mounted TV"),
    image("main", "08-photo-08.jpg", "Aerial view of the home beside a golf course"),
  ],
};
