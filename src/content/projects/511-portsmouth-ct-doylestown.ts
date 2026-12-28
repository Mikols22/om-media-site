import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/511-portsmouth-ct-doylestown";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/511-portsmouth-ct-doylestown/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/511-portsmouth-ct-doylestown.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "511-portsmouth-ct-doylestown",
  title: "511 Portsmouth Ct, Doylestown",
  description:
    "Real estate photography of 511 Portsmouth Ct, a townhome with a fenced patio in Doylestown, PA, listed by Jeff Lavine and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "June 2022",
      date: "2022-06-10",
      source: { system: "hdphotohub", siteId: 612582 },
    },
  ],

  address: "511 Portsmouth Ct, Doylestown, PA",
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
    "OM Media photographed 511 Portsmouth Ct in June 2022.",
    "The photos show a sided townhome among trees, a bright entry, a dining room with a slatted divider, a wood kitchen with a breakfast bar, a fenced patio with an umbrella and the home's green surroundings.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Townhome with landscaped beds and trees"),
    image("main", "02-photo-02.jpg", "Entry hall with a staircase and white door"),
    image("main", "03-photo-03.jpg", "Dining room with a slatted wood divider"),
    image("main", "04-photo-04.jpg", "Kitchen with wood cabinets and a breakfast bar"),
    image("main", "05-photo-05.jpg", "Laundry room with a washer and dryer"),
    image("main", "06-photo-06.jpg", "Bathroom with a glass shower and vanity"),
    image("main", "07-photo-07.jpg", "Fenced patio with a red umbrella"),
    image("main", "08-photo-08.jpg", "Townhome and lawn among trees"),
  ],
};
