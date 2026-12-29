import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/386-lincoln-ave-doylestown";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/386-lincoln-ave-doylestown/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/386-lincoln-ave-doylestown.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "386-lincoln-ave-doylestown",
  title: "386 Lincoln Ave, Doylestown",
  description:
    "Real estate photography of 386 Lincoln Ave, a brick and cedar home with a wood kitchen, sage green rooms and a large deck in Doylestown, PA, listed by Jeff Lavine. Photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "April 2022",
      date: "2022-04-12",
      source: { system: "hdphotohub", siteId: 531693 },
    },
  ],

  address: "386 Lincoln Ave, Doylestown, PA",
  locality: "Doylestown, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Jeff Lavine",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 386 Lincoln Ave in April 2022.",
    "The photos show the home framed by spring blossoms, a dining area beside a warm wood kitchen, sage green accent walls, a vaulted bedroom and a bright bathroom.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Brick and cedar home with landscaped beds"),
    image("main", "02-photo-02.jpg", "Rear of the home with a large deck under blossoming trees"),
    image("main", "03-photo-03.jpg", "Hallway with sage green walls and a door"),
    image("main", "04-photo-04.jpg", "Dining area with a wood table beside the kitchen"),
    image("main", "05-photo-05.jpg", "Kitchen sink with a stainless faucet and stone counters"),
    image("main", "06-photo-06.jpg", "Vaulted bedroom with a ceiling fan and armchair"),
    image("main", "07-photo-07.jpg", "Decorative gold mirror and wall sconce"),
    image("main", "08-photo-08.jpg", "Bathroom with a double vanity and glass shower"),
  ],
};
