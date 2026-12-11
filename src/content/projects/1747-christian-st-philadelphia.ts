import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/1747-christian-st-philadelphia";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/1747-christian-st-philadelphia/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/1747-christian-st-philadelphia.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project cmpcy6ear0003jr04zdtpu79x. */
export const project: Project = {
  slug: "1747-christian-st-philadelphia",
  title: "1747 Christian St, Philadelphia",
  description:
    "A Graduate Hospital condo with arched windows and a spiral stair up to a roof deck with the Philadelphia skyline on it.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      date: "2026-05-21",
      source: { system: "crm", projectId: "cmpcy6ear0003jr04zdtpu79x" },
    },
  ],

  address: "1747 Christian St, Philadelphia, PA",
  locality: "Philadelphia, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Cary Simons",
      role: "Listing Agent",
      company: "Kurfiss Sotheby's International Realty",
    },
  ],

  intro: [
    "An arched opening in a brick and stucco facade, and behind it a tall single-storey volume with the windows to match.",
    "The reason this unit sells is forty feet up: a spiral stair to a roof deck with Center City laid out along the horizon. Shot late in the day so the skyline has some colour in it.",
    "Inside is straightforward and well kept — timber counters, white walls, a gallery hang up the main wall.",
  ],

  images: [
    image("main", "01-skyline.jpg", "The Philadelphia skyline from the roof deck"),
    image("main", "02-roof-deck.jpg", "The roof deck with seating and the skyline beyond"),
    image("main", "03-arched-entrance.jpg", "The arched entrance in the brick facade"),
    image("main", "04-spiral-stair.jpg", "The spiral stair rising to the roof"),
    image("main", "05-living-gallery-wall.jpg", "Living room with a high ceiling and a gallery wall"),
    image("main", "06-kitchen.jpg", "Kitchen with a timber counter open to the living space"),
    image("main", "07-bedroom-arched.jpg", "Bedroom in pale green beneath an arched window"),
    image("main", "08-bath.jpg", "Bath with an arched mirror between sconces"),
    image("main", "09-building-exterior.jpg", "The building exterior with its row of arched windows"),
    image("main", "10-rooftops.jpg", "The roof deck looking out across the rooftops"),
  ],
};
