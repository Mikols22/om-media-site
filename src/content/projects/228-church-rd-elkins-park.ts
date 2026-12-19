import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/228-church-rd-elkins-park";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/228-church-rd-elkins-park/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/228-church-rd-elkins-park.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "228-church-rd-elkins-park",
  title: "228 Church Rd, Elkins Park",
  description:
    "A modern house on a hill in Elkins Park, with a recording studio, a gallery room, and the Philadelphia skyline from the roof.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      date: "2025-05-20",
      source: { system: "hdphotohub", siteId: 2183259 },
    },
  ],

  address: "228 Church Rd, Elkins Park, PA",
  locality: "Elkins Park, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography", "Aerial photography"],

  credits: [
    {
      name: "Rob Lamb and Associates",
      role: "Listing Agent",
    },
  ],

  intro: [
    "This house is unusual and the listing should say so up front: bold colour, a stair that floats through a double-height living room, a gallery room hung like a show, and a fully treated recording studio. The set leads with those rather than trying to make it look like every other house on the market.",
    "The aerial earns its place too. From above the hill the whole of the city's skyline sits on the horizon, which is not something a buyer would guess from the street.",
  ],

  images: [
    image("main", "01-front.jpg", "The house from the drive, yellow front doors"),
    image("main", "02-entrance.jpg", "The entrance and its yellow double doors"),
    image("main", "03-foyer.jpg", "The foyer, a yellow sofa and a colour-block door"),
    image("main", "04-living-room.jpg", "Double-height living room under the open stair"),
    image("main", "05-kitchen.jpg", "The long stainless kitchen"),
    image("main", "06-dining.jpg", "Dining table in the open plan"),
    image("main", "07-bedroom.jpg", "A bedroom with lounge chairs by the window"),
    image("main", "08-gallery.jpg", "A gallery room hung with paintings"),
    image("main", "09-studio.jpg", "The recording studio"),
    image("main", "10-patio.jpg", "The patio under umbrellas"),
    image("main", "11-skyline.jpg", "The Philadelphia skyline from above the house"),
  ],
};
