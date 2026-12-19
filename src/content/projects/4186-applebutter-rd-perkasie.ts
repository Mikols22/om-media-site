import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/4186-applebutter-rd-perkasie";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/4186-applebutter-rd-perkasie/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/4186-applebutter-rd-perkasie.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "4186-applebutter-rd-perkasie",
  title: "4186 Applebutter Rd, Perkasie",
  description:
    "4186 Applebutter Rd in Perkasie — listing photography for Clinton Polchan, July 2023.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "July 2023",
      date: "2023-07-08",
      source: { system: "hdphotohub", siteId: 1041470 },
    },
  ],

  address: "4186 Applebutter Rd, Perkasie, PA",
  locality: "Perkasie, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Clinton Polchan",
      role: "Listing Agent",
    },
  ],

  intro: [
    "Photographed for Clinton Polchan's listing in July 2023: the outside first, then the main rooms, the kitchen and baths, and the details buyers ask about.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "4186 Applebutter Rd, Perkasie — photo 1"),
    image("main", "02-photo-02.jpg", "4186 Applebutter Rd, Perkasie — photo 2"),
    image("main", "03-photo-03.jpg", "4186 Applebutter Rd, Perkasie — photo 3"),
    image("main", "04-photo-04.jpg", "4186 Applebutter Rd, Perkasie — photo 4"),
    image("main", "05-photo-05.jpg", "4186 Applebutter Rd, Perkasie — photo 5"),
    image("main", "06-photo-06.jpg", "4186 Applebutter Rd, Perkasie — photo 6"),
    image("main", "07-photo-07.jpg", "4186 Applebutter Rd, Perkasie — photo 7"),
    image("main", "08-photo-08.jpg", "4186 Applebutter Rd, Perkasie — photo 8"),
  ],
};
