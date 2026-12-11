import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/apartment-rittenhouse-square";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/apartment-rittenhouse-square/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/apartment-rittenhouse-square.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project cmnnbw5kw04vs3mnpd589eb1z. */
export const project: Project = {
  slug: "apartment-rittenhouse-square",
  title: "An Apartment on Rittenhouse Square",
  description:
    "A modern apartment above Rittenhouse Square — walnut joinery, slatted screens and black steel, photographed for the designer.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      date: "2023-06-14",
      source: { system: "crm", projectId: "cmnnbw5kw04vs3mnpd589eb1z" },
    },
  ],

  locality: "Philadelphia, PA",

  industries: ["interior-design"],
  services: ["Interior photography", "Detail photography"],


  intro: [
    "Fitted almost entirely in walnut: slatted screens dividing the plan, a bar built into the joinery, a dressing room, and black steel where the wood stops.",
    "Rooms this dark need the city to do the lighting. These are shot with the blinds up and the interior brought back rather than lit flat.",
    "The keypad on the walnut is in the set deliberately. On a fit-out at this level the control gear is part of the specification, and it is usually the one thing nobody photographs.",
  ],

  images: [
    image("main", "01-living-through-screen.jpg", "The living room seen through the walnut slat screen"),
    image("main", "02-living-blue-velvet.jpg", "Living room with blue velvet seating and city windows"),
    image("main", "03-kitchen-walnut.jpg", "Kitchen with a walnut island and integrated appliances"),
    image("main", "04-kitchen-dining.jpg", "Kitchen and dining in one view"),
    image("main", "05-bar-joinery.jpg", "A bar built into the walnut joinery"),
    image("main", "06-dressing-room.jpg", "The fitted dressing room"),
    image("main", "07-bath-backlit.jpg", "Bathroom with a backlit mirror above the vanity"),
    image("main", "08-study-guitars.jpg", "A study with guitars hung on the wall"),
    image("main", "09-screen-raking-light.jpg", "The slatted screen in raking light"),
    image("main", "10-keypad.jpg", "A lighting keypad set into the walnut"),
  ],
};
