import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/53-stagecoach-rd-pipersville";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/53-stagecoach-rd-pipersville/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/53-stagecoach-rd-pipersville.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "53-stagecoach-rd-pipersville",
  title: "53 Stagecoach Rd, Pipersville",
  description:
    "Real estate photography of 53 Stagecoach Rd, a country home with a blue kitchen, clawfoot tub and wooded acreage in Pipersville, PA, listed by Linda Danese and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "May 2023",
      date: "2023-05-18",
      source: { system: "hdphotohub", siteId: 975974 },
    },
    {
      id: "s975968",
      label: "May 2023",
      date: "2023-05-15",
      source: { system: "hdphotohub", siteId: 975968 },
    },
  ],

  address: "53 Stagecoach Rd, Pipersville, PA",
  locality: "Pipersville, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Linda Danese",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed this Pipersville listing in May 2023.",
    "The photos show a cedar-shingled home behind a split-rail fence, a fireplace with a wood stove, a blue-cabinet kitchen, bedrooms under sloped ceilings, a clawfoot tub, a patterned-wallpaper powder room and sweeping aerial views of the surrounding woods.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Aerial view of the home among trees"),
    image("main", "02-photo-02.jpg", "Shingled home behind a split-rail fence"),
    image("main", "03-photo-03.jpg", "Living room with white mantel and wood stove"),
    image("main", "04-photo-04.jpg", "Kitchen with blue cabinets and open shelves"),
    image("main", "05-photo-05.jpg", "Bedroom with iron bed under a sloped ceiling"),
    image("main", "06-photo-06.jpg", "Bathroom with clawfoot tub and framed prints"),
    image("main", "07-photo-07.jpg", "Home on a green lawn with tall trees"),
    image("main", "08-photo-08.jpg", "Aerial view of rolling woodland"),
    image("s975968", "01-photo-01.jpg", "Aerial view of the house in a clearing"),
    image("s975968", "02-photo-02.jpg", "Aerial view over the forest canopy"),
    image("s975968", "03-photo-03.jpg", "Walk-in closet with shelving"),
    image("s975968", "04-photo-04.jpg", "Bedroom with music stand and sloped ceiling"),
    image("s975968", "05-photo-05.jpg", "Dining area with wood table beside the kitchen"),
    image("s975968", "06-photo-06.jpg", "Powder room with patterned wallpaper and pedestal sink"),
    image("s975968", "07-photo-07.jpg", "Home with garage and landscaped front"),
    image("s975968", "08-photo-08.jpg", "Home seen up the driveway among trees"),
  ],
};
