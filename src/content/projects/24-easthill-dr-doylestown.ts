import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/24-easthill-dr-doylestown";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/24-easthill-dr-doylestown/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/24-easthill-dr-doylestown.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "24-easthill-dr-doylestown",
  title: "24 Easthill Dr, Doylestown",
  description:
    "Real estate photography of 24 Easthill Dr, a stone-accented home with a copper-sink kitchen, a fireplace sunroom and a garden water feature in Doylestown, PA, listed by Amy Emery. Photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "April 2022",
      date: "2022-04-14",
      source: { system: "hdphotohub", siteId: 526259 },
    },
  ],

  address: "24 Easthill Dr, Doylestown, PA",
  locality: "Doylestown, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Amy Emery",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 24 Easthill Dr in April 2022.",
    "The photos show a kitchen with a copper farmhouse sink and blue island, a screened porch with a beamed ceiling and stone fireplace, and a rock-lined stream garden.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Home with a stone pathway and mature trees"),
    image("main", "02-photo-02.jpg", "Laundry room with white cabinets and front-loading machines"),
    image("main", "03-photo-03.jpg", "Bedroom seen through a doorway under a star pendant"),
    image("main", "04-photo-04.jpg", "Powder room with a wood mirror and pendant light"),
    image("main", "05-photo-05.jpg", "Kitchen with a copper farmhouse sink, blue island and wood counters"),
    image("main", "06-photo-06.jpg", "Screened porch with a beamed wood ceiling and stone fireplace"),
    image("main", "07-photo-07.jpg", "Screened porch exterior with a stone chimney"),
    image("main", "08-photo-08.jpg", "Rock-lined stream and stone path in the garden"),
  ],
};
