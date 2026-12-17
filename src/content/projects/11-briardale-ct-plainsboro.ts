import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/11-briardale-ct-plainsboro";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/11-briardale-ct-plainsboro/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/11-briardale-ct-plainsboro.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project null. */
export const project: Project = {
  slug: "11-briardale-ct-plainsboro",
  title: "11 Briardale Ct, Plainsboro",
  description:
    "A colonial on a Plainsboro cul-de-sac with a two-storey family room and a finished basement theatre under a fibre-optic ceiling.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      date: "2026-03-09",
      source: { system: "hdphotohub", siteId: 2868858 },
    },
  ],

  address: "11 Briardale Ct, Plainsboro, NJ",
  locality: "Plainsboro, NJ",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography", "Aerial photography", "Exterior photography"],

  credits: [
    {
      name: "Yael Zakut",
      role: "Listing Agent",
    },
  ],

  intro: [
    "Every room in this house is a different colour, and most of them are strong — lilac, sage, cornflower, and a basement done in deep red. That is a white balance problem in forty acts: a camera set neutral will push the sage grey and the red orange, and a set shot that way looks like forty different houses.",
    "So each room is balanced on its own and checked against the trim, which is white everywhere and makes a reliable reference. The result keeps the colours as the owners chose them, which is the honest thing to show a buyer who is going to walk in and see exactly that.",
    "The theatre downstairs has a fibre-optic ceiling made to look like a night sky. It only reads with the room lights off and a long exposure, so it was shot that way, on a tripod, with the screen left dark.",
  ],

  images: [
    image("main", "01-front-elevation.jpg", "The house from the cul-de-sac"),
    image("main", "02-aerial.jpg", "The property from above"),
    image("main", "03-kitchen.jpg", "The kitchen and breakfast area"),
    image("main", "04-family-room.jpg", "The two-storey family room"),
    image("main", "05-primary-bedroom.jpg", "The primary bedroom"),
    image("main", "06-primary-bath.jpg", "The primary bath"),
    image("main", "07-theatre.jpg", "The basement theatre under its fibre-optic ceiling"),
    image("main", "08-bar.jpg", "The basement bar"),
    image("main", "09-patio.jpg", "The paver patio"),
    image("main", "10-rear-elevation.jpg", "The back of the house and the lawn"),
  ],
};
