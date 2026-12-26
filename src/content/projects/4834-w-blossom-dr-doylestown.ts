import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/4834-w-blossom-dr-doylestown";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/4834-w-blossom-dr-doylestown/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/4834-w-blossom-dr-doylestown.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "4834-w-blossom-dr-doylestown",
  title: "4834 W Blossom Dr, Doylestown",
  description:
    "Real estate photography of 4834 W Blossom Dr, a new colonial with a double front porch in Doylestown, PA, listed by Sarah Peters and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "March 2023",
      date: "2023-03-08",
      source: { system: "hdphotohub", siteId: 883649 },
    },
  ],

  address: "4834 W Blossom Dr, Doylestown, PA",
  locality: "Doylestown, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Sarah Peters",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 4834 W Blossom Dr in March 2023.",
    "The listing shows a colonial with a two-storey front porch, crisp white baths, a primary bedroom with a tray ceiling, a kitchen with a stone backsplash and bright rooms with hardwood floors.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Colonial with a two-storey front porch in Doylestown"),
    image("main", "02-photo-02.jpg", "Hallway with grey wood-look floors and a window"),
    image("main", "03-photo-03.jpg", "Bathroom with a white vanity and glass shower"),
    image("main", "04-photo-04.jpg", "Primary bedroom with a tray ceiling and hardwood floors"),
    image("main", "05-photo-05.jpg", "Bathroom with a white vanity and window"),
    image("main", "06-photo-06.jpg", "Kitchen with a stainless hood and stone tile backsplash"),
    image("main", "07-photo-07.jpg", "Living room with hardwood floors and white trim"),
    image("main", "08-photo-08.jpg", "Side and rear view of the home on its lawn"),
  ],
};
