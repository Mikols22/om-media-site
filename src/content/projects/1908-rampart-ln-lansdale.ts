import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/1908-rampart-ln-lansdale";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/1908-rampart-ln-lansdale/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/1908-rampart-ln-lansdale.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project cmsgsd7gh0001jv040d7sia31. */
export const project: Project = {
  slug: "1908-rampart-ln-lansdale",
  title: "1908 Rampart Ln, Lansdale",
  description:
    "A colonial on open ground in Lansdale with a detached barn and a brick-walled sunroom across the back.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      date: "2026-08-13",
      source: { system: "crm", projectId: "cmsgsd7gh0001jv040d7sia31" },
    },
  ],

  address: "1908 Rampart Ln, Lansdale, PA",
  locality: "Lansdale, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Ali Jankowski",
      role: "Listing Agent",
      company: "Kurfiss Sotheby's International Realty",
    },
  ],

  intro: [
    "A straightforward colonial, well kept, on a big open lot with a detached barn that doubles as a workshop and gym.",
    "The sunroom is the room that makes it: exposed brick on two walls and a bank of windows looking out over the lawn.",
    "Photographed as the house actually is, lived in.",
  ],

  images: [
    image("main", "01-house-from-garden.jpg", "The house seen from the garden"),
    image("main", "02-front-elevation.jpg", "The front elevation from the drive"),
    image("main", "03-barn.jpg", "The detached barn across the lawn"),
    image("main", "04-white-kitchen.jpg", "White kitchen with a central island"),
    image("main", "05-family-brick-fireplace.jpg", "Family room with an exposed brick fireplace"),
    image("main", "06-sunroom-brick.jpg", "The brick-walled sunroom"),
    image("main", "07-sunroom-windows.jpg", "The sunroom's bank of windows onto the lawn"),
    image("main", "08-primary-bedroom.jpg", "Primary bedroom with windows on two walls"),
    image("main", "09-gym.jpg", "The gym set up in the barn"),
    image("main", "10-terrace.jpg", "The rear terrace with chairs"),
  ],
};
