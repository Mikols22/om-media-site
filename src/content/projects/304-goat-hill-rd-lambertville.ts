import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/304-goat-hill-rd-lambertville";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/304-goat-hill-rd-lambertville/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/304-goat-hill-rd-lambertville.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "304-goat-hill-rd-lambertville",
  title: "304 Goat Hill Rd, Lambertville",
  description:
    "Aerial land photography of 304 Goat Hill Rd, a wooded parcel among rolling green hills in Lambertville, NJ, listed by Laurie Madaus and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "May 2025",
      date: "2025-05-19",
      source: { system: "hdphotohub", siteId: 2222134 },
    },
  ],

  address: "304 Goat Hill Rd, Lambertville, NJ",
  locality: "Lambertville, NJ",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Laurie Madaus",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 304 Goat Hill Rd in Lambertville in May 2025.",
    "The drone photos show the parcel outlined on the hillside and the surrounding patchwork of forest, meadows and countryside.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Aerial view with the parcel boundary outlined on a green hillside"),
    image("main", "02-photo-02.jpg", "Aerial view of rolling wooded hills and fields"),
    image("main", "03-photo-03.jpg", "Aerial view of mixed forest and open meadows"),
    image("main", "04-photo-04.jpg", "Aerial view of woodland and clearings across the countryside"),
    image("main", "05-photo-05.jpg", "Close aerial view of dense tree canopy on the parcel"),
    image("main", "06-photo-06.jpg", "Wide aerial view of rolling green countryside to the horizon"),
    image("main", "07-photo-07.jpg", "Aerial panorama of woods and farmland"),
    image("main", "08-photo-08.jpg", "Aerial view of the hillside and surrounding fields"),
  ],
};
