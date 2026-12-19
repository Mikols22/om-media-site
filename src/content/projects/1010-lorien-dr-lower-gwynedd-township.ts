import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/1010-lorien-dr-lower-gwynedd-township";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/1010-lorien-dr-lower-gwynedd-township/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/1010-lorien-dr-lower-gwynedd-township.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "1010-lorien-dr-lower-gwynedd-township",
  title: "1010 Lorien Dr, Lower Gwynedd Township",
  description:
    "A large colonial in Lower Gwynedd on landscaped grounds — a two-storey great room with a stone fireplace, a kitchen with a brick hearth, and a pool terrace.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      date: "2022-08-22",
      source: { system: "hdphotohub", siteId: 743616 },
    },
  ],

  address: "1010 Lorien Dr, Lower Gwynedd Township, PA",
  locality: "Lower Gwynedd Township, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography", "Aerial photography"],

  credits: [
    {
      name: "Wendie Steffens",
      role: "Listing Agent",
    },
  ],

  intro: [
    "A big family house on mature grounds, with a pool and a broad terrace out back. Inside, the two-storey great room with its arched windows and stone fireplace opens onto a kitchen built around an old brick hearth.",
  ],

  images: [
    image("main", "01-front.jpg", "The house across its lawn"),
    image("main", "02-aerial.jpg", "The house and its grounds from the air"),
    image("main", "03-dining.jpg", "The dining room"),
    image("main", "04-family-room.jpg", "The family room"),
    image("main", "05-great-room.jpg", "The two-storey great room"),
    image("main", "06-kitchen.jpg", "The kitchen and brick hearth"),
    image("main", "07-breakfast.jpg", "The breakfast room"),
    image("main", "08-foyer.jpg", "The foyer and stair"),
    image("main", "09-primary-bedroom.jpg", "The primary bedroom"),
    image("main", "10-terrace.jpg", "The terrace"),
  ],
};
