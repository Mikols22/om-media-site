import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/1158-jericho-rd-abington";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/1158-jericho-rd-abington/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/1158-jericho-rd-abington.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "1158-jericho-rd-abington",
  title: "1158 Jericho Rd, Abington",
  description:
    "Real estate photography of 1158 Jericho Rd, a home with a front porch, garden deck and fireplace family room in Abington, PA, listed by Kathy Dirksen and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "September 2022",
      date: "2022-09-09",
      source: { system: "hdphotohub", siteId: 745885 },
    },
  ],

  address: "1158 Jericho Rd, Abington, PA",
  locality: "Abington, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Kathy Dirksen",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 1158 Jericho Rd in September 2022.",
    "The photos show a deck among the garden, a porch with an American flag, a family room with a fireplace, a wood kitchen island and a walk-in closet.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Deck with seating amid garden plantings"),
    image("main", "02-photo-02.jpg", "Front porch with an American flag and flowers"),
    image("main", "03-photo-03.jpg", "Family room with leather sofas and a fireplace"),
    image("main", "04-photo-04.jpg", "Kitchen with a wood island and pendant light"),
    image("main", "05-photo-05.jpg", "Dining room with green walls and a bay window"),
    image("main", "06-photo-06.jpg", "Walk-in closet with wood shelving"),
    image("main", "07-photo-07.jpg", "Bedroom with blue bedding and a ceiling fan"),
    image("main", "08-photo-08.jpg", "White built-in shelves with books and plants"),
  ],
};
