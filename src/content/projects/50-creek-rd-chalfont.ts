import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/50-creek-rd-chalfont";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/50-creek-rd-chalfont/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/50-creek-rd-chalfont.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "50-creek-rd-chalfont",
  title: "50 Creek Rd, Chalfont",
  description:
    "50 Creek Rd in Chalfont — listing photography for Clinton Polchan, April 2022.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "April 2022",
      date: "2022-04-28",
      source: { system: "hdphotohub", siteId: 548540 },
    },
  ],

  address: "50 Creek Rd, Chalfont, PA",
  locality: "Chalfont, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Clinton Polchan",
      role: "Listing Agent",
    },
  ],

  intro: [
    "Photographed for Clinton Polchan's listing in April 2022: the outside first, then the main rooms, the kitchen and baths, and the details buyers ask about.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "50 Creek Rd, Chalfont — photo 1"),
    image("main", "02-photo-02.jpg", "50 Creek Rd, Chalfont — photo 2"),
    image("main", "03-photo-03.jpg", "50 Creek Rd, Chalfont — photo 3"),
    image("main", "04-photo-04.jpg", "50 Creek Rd, Chalfont — photo 4"),
    image("main", "05-photo-05.jpg", "50 Creek Rd, Chalfont — photo 5"),
    image("main", "06-photo-06.jpg", "50 Creek Rd, Chalfont — photo 6"),
    image("main", "07-photo-07.jpg", "50 Creek Rd, Chalfont — photo 7"),
    image("main", "08-photo-08.jpg", "50 Creek Rd, Chalfont — photo 8"),
  ],
};
