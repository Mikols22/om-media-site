import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/4840-w-blossom-dr-doylestown";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/4840-w-blossom-dr-doylestown/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/4840-w-blossom-dr-doylestown.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "4840-w-blossom-dr-doylestown",
  title: "4840 W Blossom Dr, Doylestown",
  description:
    "Real estate photography of 4840 W Blossom Dr, a stone farmhouse with a stone barn and a gazebo on rolling green acreage in Doylestown, PA, listed by Jay Spaziano and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "July 2025",
      date: "2025-07-12",
      source: { system: "hdphotohub", siteId: 2382998 },
    },
  ],

  address: "4840 W Blossom Dr, Doylestown, PA",
  locality: "Doylestown, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Jay Spaziano",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 4840 W Blossom Dr in Doylestown in July 2025.",
    "The photos show a stone-pillared entrance and long drive, wide aerial views of the grounds, a classic stone farmhouse, a stone bank barn and a timber gazebo.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Stone entrance pillars with bunting at the start of a long tree-lined drive"),
    image("main", "02-photo-02.jpg", "Aerial view of the drive winding to the stone farmhouse across green lawns"),
    image("main", "03-photo-03.jpg", "Aerial view of rolling meadows and tree lines around the property"),
    image("main", "04-photo-04.jpg", "Wide aerial view of open fields, a pond and surrounding woodland"),
    image("main", "05-photo-05.jpg", "Stone farmhouse with a metal roof beside mature trees"),
    image("main", "06-photo-06.jpg", "Stone barn with a wood upper story and garage doors off the drive"),
    image("main", "07-photo-07.jpg", "Aerial view of the farmhouse among lawns and trees"),
    image("main", "08-photo-08.jpg", "Timber-frame gazebo with a metal roof on a green lawn"),
  ],
};
