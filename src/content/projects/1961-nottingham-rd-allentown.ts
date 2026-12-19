import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/1961-nottingham-rd-allentown";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/1961-nottingham-rd-allentown/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/1961-nottingham-rd-allentown.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "1961-nottingham-rd-allentown",
  title: "1961 Nottingham Rd, Allentown",
  description:
    "A renovated house in Allentown with a white kitchen, a family room with a brick fireplace, a tiled primary bath and a gazebo garden.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      date: "2020-12-15",
      source: { system: "hdphotohub", siteId: 187971 },
    },
  ],

  address: "1961 Nottingham Rd, Allentown, PA",
  locality: "Allentown, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Katie Werner",
      role: "Listing Agent",
    },
  ],

  intro: [
    "A comfortable house brought up to date: a long white kitchen with a big island, warm wood floors, a family room around a brick fireplace, and a subway-tiled primary bath. Shot after a light snowfall.",
  ],

  images: [
    image("main", "01-front.jpg", "The house in the snow"),
    image("main", "02-porch.jpg", "The front porch"),
    image("main", "03-dining.jpg", "The dining room"),
    image("main", "04-kitchen.jpg", "The kitchen"),
    image("main", "05-family-room.jpg", "The family room"),
    image("main", "06-fireplace.jpg", "The brick fireplace"),
    image("main", "07-primary-bedroom.jpg", "The primary bedroom"),
    image("main", "08-primary-bath.jpg", "The primary bath"),
    image("main", "09-gazebo.jpg", "The garden gazebo"),
  ],
};
